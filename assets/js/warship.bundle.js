(()=>{var al="187",Xi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sd=0,oh=1,wd=2;var cs=1,Ed=2,or=3,si=0,rn=1,Ln=2,hs=0,$i=1,wi=2,lh=3,ch=4,Td=5;var us=100,Ad=101,Rd=102,Cd=103,Pd=104,Id=200,Ld=201,Dd=202,Nd=203,hh=204,uh=205,Ud=206,Fd=207,Od=208,Bd=209,kd=210,zd=211,Hd=212,Gd=213,Vd=214,Mo=0,bo=1,So=2,Hs=3,wo=4,Eo=5,To=6,Ao=7,dh=0,Wd=1,Xd=2,ri=0,fh=1,ph=2,mh=3,ga=4,gh=5,xh=6,_h=7;var vh=300,ds=301,lr=302,ol=303,ll=304,_i=1e3,ni=1001,Ro=1002,Je=1003,qd=1004;var xa=1005;var mn=1006,cl=1007;var Ei=1008;var yn=1009,yh=1010,Mh=1011,cr=1012,hl=1013,$n=1014,Yn=1015,Dn=1016,ul=1017,dl=1018,fs=1020,bh=35902,Sh=35899,wh=1021,Eh=1022,Zn=1023,vi=1026,Ti=1027,Th=1028,fl=1029,Yi=1030,pl=1031;var ml=1033,_a=33776,va=33777,ya=33778,Ma=33779,gl=35840,xl=35841,_l=35842,vl=35843,yl=36196,Ml=37492,bl=37496,Sl=37488,wl=37489,ba=37490,El=37491,Tl=37808,Al=37809,Rl=37810,Cl=37811,Pl=37812,Il=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,kl=37821,zl=36492,Hl=36494,Gl=36495,Vl=36283,Wl=36284,Sa=36285,Xl=36286;var kr=2300,Co=2301,_o=2302,Zc=2303,Jc=2400,Kc=2401,jc=2402;var $d=3200;var ql=0,Yd=1,Jn="",We="srgb",zr="srgb-linear",Hr="linear",we="srgb";var vo=7680;var Zd=519,Jd=512,Kd=513,jd=514,Ah=515,Qd=516,tf=517,Rh=518,Ch=519,Ph=35044;var Ih="300 es",Un=2e3,Gs=2001;function vm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ym(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Vs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ef(){let n=Vs("canvas");return n.style.display="block",n}var Ou={},Ws=null;function Gr(...n){let t="THREE."+n.shift();Ws?Ws("log",t,...n):console.log(t,...n)}function nf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Kt(...n){n=nf(n);let t="THREE."+n.shift();if(Ws)Ws("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ee(...n){n=nf(n);let t="THREE."+n.shift();if(Ws)Ws("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Nr(...n){let t=n.join(" ");t in Ou||(Ou[t]=!0,Kt(...n))}function sf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var rf={[Mo]:Mo,[So]:To,[wo]:wo,[Hs]:Eo,[bo]:bo,[To]:So,[Ao]:Ao,[Eo]:Hs},Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bu=1234567,Ur=Math.PI/180,Xs=180/Math.PI;function Ai(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function Lh(n,t){return(n%t+t)%t}function Mm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function bm(n,t,e){return n!==t?(e-n)/(t-n):0}function Fr(n,t,e){return(1-e)*n+e*t}function Sm(n,t,e,i){return Fr(n,t,1-Math.exp(-e*i))}function wm(n,t=1){return t-Math.abs(Lh(n,t*2)-t)}function Em(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Tm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Am(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Rm(n,t){return n+Math.random()*(t-n)}function Cm(n){return n*(.5-Math.random())}function Pm(n){n!==void 0&&(Bu=n);let t=Bu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Im(n){return n*Ur}function Lm(n){return n*Xs}function Dm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Nm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Dh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Um(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*p,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*p,o*l);break;case"ZYZ":n.set(c*p,c*f,o*h,o*l);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $l(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nh(n,t){if(t.constructor===Float32Array)return n;let e=$l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Uh(n,t){if(t.constructor===Float32Array)return n;let e=$l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ge={DEG2RAD:Ur,RAD2DEG:Xs,generateUUID:Ai,clamp:le,euclideanModulo:Lh,mapLinear:Mm,inverseLerp:bm,lerp:Fr,damp:Sm,pingpong:wm,smoothstep:Em,smootherstep:Tm,randInt:Am,randFloat:Rm,randFloatSpread:Cm,seededRandom:Pm,degToRad:Im,radToDeg:Lm,isPowerOfTwo:Dm,ceilPowerOfTwo:Nm,floorPowerOfTwo:Dh,setQuaternionFromProperEuler:Um,normalize:Uh,denormalize:Nh},Hh=class Hh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hh.prototype.isVector2=!0;var Et=Hh,Cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==f||h!==p){let g=c*d+l*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let S=Math.acos(g),C=Math.sin(S);m=Math.sin(m*S)/C,o=Math.sin(o*S)/C,c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+x*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+x*o;let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-o*f,t[e+2]=l*p+h*f+o*d-c*u,t[e+3]=h*p-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gh=class Gh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wc.copy(this).projectOnVector(t),this.sub(wc)}reflect(t){return this.sub(wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gh.prototype.isVector3=!0;var z=Gh,wc=new z,ku=new Cn,Vh=class Vh{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],S=s[1],C=s[4],y=s[7],w=s[2],P=s[5],_=s[8];return r[0]=a*x+o*S+c*w,r[3]=a*g+o*C+c*P,r[6]=a*m+o*y+c*_,r[1]=l*x+h*S+u*w,r[4]=l*g+h*C+u*P,r[7]=l*m+h*y+u*_,r[2]=d*x+f*S+p*w,r[5]=d*g+f*C+p*P,r[8]=d*m+f*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ec.makeScale(t,e)),this}rotate(t){return Nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ec.makeRotation(-t)),this}translate(t,e){return Nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vh.prototype.isMatrix3=!0;var se=Vh,Ec=new se,zu=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fm(){let n={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[zr]:{primaries:t,whitePoint:i,transfer:Hr,toXYZ:zu,fromXYZ:Hu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:i,transfer:we,toXYZ:zu,fromXYZ:Hu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),n}var fe=Fm();function xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var bs,Po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{bs===void 0&&(bs=Vs("canvas")),bs.width=t.width,bs.height=t.height;let s=bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Vs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xi(e[i]/255)*255):e[i]=xi(e[i]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Om=0,qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tc(s[a].image)):r.push(Tc(s[a]))}else r=Tc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Tc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Po.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Bm=0,Ac=new z,un=class n extends Wn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ni,s=ni,r=mn,a=Ei,o=Zn,c=yn,l=n.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Ai(),this.name="",this.source=new qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _i:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _i:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=vh;un.DEFAULT_ANISOTROPY=1;var Wh=class Wh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(l+1)/2,y=(f+1)/2,w=(m+1)/2,P=(h+d)/4,_=(u+x)/4,T=(p+g)/4;return C>y&&C>w?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=P/i,r=_/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=P/s,r=T/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=_/r,s=T/r),this.set(i,s,r,e),this}let S=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wh.prototype.isVector4=!0;var Re=Wh,Io=class extends Wn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Io{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Vr=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var rl=class rl{constructor(t,e,i,s,r,a,o,c,l,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,d,f,p,x,g)}set(t,e,i,s,r,a,o,c,l,h,u,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),a=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(km,t,zm)}lookAt(t,e,i){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ni.crossVectors(i,Tn),Ni.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ni.crossVectors(i,Tn)),Ni.normalize(),Wa.crossVectors(Tn,Ni),s[0]=Ni.x,s[4]=Wa.x,s[8]=Tn.x,s[1]=Ni.y,s[5]=Wa.y,s[9]=Tn.y,s[2]=Ni.z,s[6]=Wa.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],S=i[3],C=i[7],y=i[11],w=i[15],P=s[0],_=s[4],T=s[8],B=s[12],U=s[1],D=s[5],H=s[9],M=s[13],v=s[2],b=s[6],I=s[10],L=s[14],N=s[3],O=s[7],k=s[11],V=s[15];return r[0]=a*P+o*U+c*v+l*N,r[4]=a*_+o*D+c*b+l*O,r[8]=a*T+o*H+c*I+l*k,r[12]=a*B+o*M+c*L+l*V,r[1]=h*P+u*U+d*v+f*N,r[5]=h*_+u*D+d*b+f*O,r[9]=h*T+u*H+d*I+f*k,r[13]=h*B+u*M+d*L+f*V,r[2]=p*P+x*U+g*v+m*N,r[6]=p*_+x*D+g*b+m*O,r[10]=p*T+x*H+g*I+m*k,r[14]=p*B+x*M+g*L+m*V,r[3]=S*P+C*U+y*v+w*N,r[7]=S*_+C*D+y*b+w*O,r[11]=S*T+C*H+y*I+w*k,r[15]=S*B+C*M+y*L+w*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],S=c*f-l*d,C=o*f-l*u,y=o*d-c*u,w=a*f-l*h,P=a*d-c*h,_=a*u-o*h;return e*(x*S-g*C+m*y)-i*(p*S-g*w+m*P)+s*(p*C-x*w+m*_)-r*(p*y-x*P+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],S=e*o-i*a,C=e*c-s*a,y=e*l-r*a,w=i*c-s*o,P=i*l-r*o,_=s*l-r*c,T=h*x-u*p,B=h*g-d*p,U=h*m-f*p,D=u*g-d*x,H=u*m-f*x,M=d*m-f*g,v=S*M-C*H+y*D+w*U-P*B+_*T;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/v;return t[0]=(o*M-c*H+l*D)*b,t[1]=(s*H-i*M-r*D)*b,t[2]=(x*_-g*P+m*w)*b,t[3]=(d*P-u*_-f*w)*b,t[4]=(c*U-a*M-l*B)*b,t[5]=(e*M-s*U+r*B)*b,t[6]=(g*y-p*_-m*C)*b,t[7]=(h*_-d*y+f*C)*b,t[8]=(a*H-o*U+l*T)*b,t[9]=(i*U-e*H-r*T)*b,t[10]=(p*P-x*y+m*S)*b,t[11]=(u*y-h*P-f*S)*b,t[12]=(o*B-a*D-c*T)*b,t[13]=(e*D-i*B+s*T)*b,t[14]=(x*C-p*w-g*S)*b,t[15]=(h*w-u*C+d*S)*b,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,x=a*h,g=a*u,m=o*u,S=c*l,C=c*h,y=c*u,w=i.x,P=i.y,_=i.z;return s[0]=(1-(x+m))*w,s[1]=(f+y)*w,s[2]=(p-C)*w,s[3]=0,s[4]=(f-y)*P,s[5]=(1-(d+m))*P,s[6]=(g+S)*P,s[7]=0,s[8]=(p+C)*_,s[9]=(g-S)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ss.set(s[0],s[1],s[2]).length(),o=Ss.set(s[4],s[5],s[6]).length(),c=Ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let l=1/a,h=1/o,u=1/c;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=Un,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===Un)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Gs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Un,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===Un)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Gs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};rl.prototype.isMatrix4=!0;var ye=rl,Ss=new z,Hn=new ye,km=new z(0,0,0),zm=new z(1,1,1),Ni=new z,Wa=new z,Tn=new z,Gu=new ye,Vu=new Cn,yi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hm=0,Wu=new z,ws=new Cn,ui=new ye,Xa=new z,Er=new z,Gm=new z,Vm=new Cn,Xu=new z(1,0,0),qu=new z(0,1,0),$u=new z(0,0,1),Yu={type:"added"},Wm={type:"removed"},Es={type:"childadded",child:null},Rc={type:"childremoved",child:null},Ke=class n extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new yi,i=new Cn,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new se}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(Xu,t)}rotateY(t){return this.rotateOnAxis(qu,t)}rotateZ(t){return this.rotateOnAxis($u,t)}translateOnAxis(t,e){return Wu.copy(t).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xu,t)}translateY(t){return this.translateOnAxis(qu,t)}translateZ(t){return this.translateOnAxis($u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xa.copy(t):Xa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Er,Xa,this.up):ui.lookAt(Xa,Er,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(ui),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yu),Es.child=t,this.dispatchEvent(Es),Es.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wm),Rc.child=t,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yu),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,Gm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Vm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ke.DEFAULT_UP=new z(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xm={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new jt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},qa={h:0,s:0,l:0};function Cc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=Lh(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Cc(a,r,t+1/3),this.g=Cc(a,r,t),this.b=Cc(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function i(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let i=af[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return fe.workingToColorSpace(hn.copy(this),t),Math.round(le(hn.r*255,0,255))*65536+Math.round(le(hn.g*255,0,255))*256+Math.round(le(hn.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(hn.copy(this),e);let i=hn.r,s=hn.g,r=hn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=We){fe.workingToColorSpace(hn.copy(this),t);let e=hn.r,i=hn.g,s=hn.b;return t!==We?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(qa);let i=Fr(Ui.h,qa.h,e),s=Fr(Ui.s,qa.s,e),r=Fr(Ui.l,qa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new te;te.NAMES=af;var Zs=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new z,di=new z,Pc=new z,fi=new z,Ts=new z,As=new z,Zu=new z,Ic=new z,Lc=new z,Dc=new z,Nc=new Re,Uc=new Re,Fc=new Re,gi=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Gn.subVectors(s,e),di.subVectors(i,e),Pc.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(di),c=Gn.dot(Pc),l=di.dot(di),h=di.dot(Pc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(a,fi.y),c.addScaledVector(o,fi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Nc.setScalar(0),Uc.setScalar(0),Fc.setScalar(0),Nc.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,i),Fc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Nc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Fc,r.z),a}static isFrontFacing(t,e,i,s){return Gn.subVectors(i,e),di.subVectors(t,e),Gn.cross(di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Gn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ts.subVectors(s,i),As.subVectors(r,i),Ic.subVectors(t,i);let c=Ts.dot(Ic),l=As.dot(Ic);if(c<=0&&l<=0)return e.copy(i);Lc.subVectors(t,s);let h=Ts.dot(Lc),u=As.dot(Lc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(Ts,a);Dc.subVectors(t,r);let f=Ts.dot(Dc),p=As.dot(Dc);if(p>=0&&f<=p)return e.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(As,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Zu.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Zu,o);let m=1/(g+x+d);return a=x*m,o=d*m,e.copy(i).addScaledVector(Ts,a).addScaledVector(As,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$a.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$a.copy(i.boundingBox)),$a.applyMatrix4(t.matrixWorld),this.union($a)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tr),Ya.subVectors(this.max,Tr),Rs.subVectors(t.a,Tr),Cs.subVectors(t.b,Tr),Ps.subVectors(t.c,Tr),Fi.subVectors(Cs,Rs),Oi.subVectors(Ps,Cs),es.subVectors(Rs,Ps);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-es.z,es.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,es.z,0,-es.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-es.y,es.x,0];return!Oc(e,Rs,Cs,Ps,Ya)||(e=[1,0,0,0,1,0,0,0,1],!Oc(e,Rs,Cs,Ps,Ya))?!1:(Za.crossVectors(Fi,Oi),e=[Za.x,Za.y,Za.z],Oc(e,Rs,Cs,Ps,Ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pi=[new z,new z,new z,new z,new z,new z,new z,new z],Vn=new z,$a=new Xn,Rs=new z,Cs=new z,Ps=new z,Fi=new z,Oi=new z,es=new z,Tr=new z,Ya=new z,Za=new z,ns=new z;function Oc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ns.fromArray(n,r);let o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=t.dot(ns),l=e.dot(ns),h=i.dot(ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ge=new z,Ja=new Et,qm=0,Rn=class extends Wn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ph,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=t!==void 0?$l(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uh(t,this.array)}};var Wr=class extends Rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xr=class extends Rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var pe=class extends Rn{constructor(t,e,i){super(new Float32Array(t),e,i)}},$m=new Xn,Ar=new z,Bc=new z,as=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$m.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ar,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Bc)),this.expandByPoint(Ar.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ym=0,Nn=new ye,kc=new Ke,Is=new z,An=new Xn,Rr=new Xn,Ze=new z,Le=class n extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vm(t)?Xr:Wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,i){return Nn.makeTranslation(t,e,i),this.applyMatrix4(Nn),this}scale(t,e,i){return Nn.makeScale(t,e,i),this.applyMatrix4(Nn),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(An.min,Rr.min),An.expandByPoint(Ze),Ze.addVectors(An.max,Rr.max),An.expandByPoint(Ze)):(An.expandByPoint(Rr.min),An.expandByPoint(Rr.max))}An.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ze));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ze.fromBufferAttribute(o,l),c&&(Is.fromBufferAttribute(t,l),Ze.add(Is)),s=Math.max(s,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Rn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new z,c[B]=new z;let h=new z,u=new z,d=new z,f=new Et,p=new Et,x=new Et,g=new z,m=new z;function S(B,U,D){l[B]=l[U]=l[D]=1,h.fromBufferAttribute(i,B),u.fromBufferAttribute(i,U),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,B),p.fromBufferAttribute(r,U),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let H=1/(p.x*x.y-x.x*p.y);isFinite(H)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(H),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(H),o[B].add(g),o[U].add(g),o[D].add(g),c[B].add(m),c[U].add(m),c[D].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let B=0,U=C.length;B<U;++B){let D=C[B],H=D.start,M=D.count;for(let v=H,b=H+M;v<b;v+=3)S(t.getX(v+0),t.getX(v+1),t.getX(v+2))}let y=new z,w=new z,P=new z,_=new z;function T(B){P.fromBufferAttribute(s,B),_.copy(P);let U=o[B];y.copy(U),y.sub(P.multiplyScalar(P.dot(U))).normalize(),w.crossVectors(_,U);let H=w.dot(c[B])<0?-1:1;a.setXYZW(B,y.x,y.y,y.z,H)}for(let B=0,U=i.count;B<U;++B)l[B]&&T(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new Rn(d,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ph,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ju(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ju(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ju(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ai()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var pn=new z,Js=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?$l(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uh(t,this.data.array)}},zc=new z,Zm=new z,Jm=new se,nn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=zc.subVectors(i,e).cross(Zm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jm.getNormalMatrix(t),s=this.coplanarPoint(zc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Km=0,ii=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=$i,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=uh,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new nn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Et().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},os=class extends ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ls,Cr=new z,Ds=new z,Ns=new z,Us=new Et,Pr=new Et,of=new ye,Ka=new z,Ir=new z,ja=new z,Ku=new Et,Hc=new Et,ju=new Et,Ks=class extends Ke{constructor(t=new os){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new Le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new qr(e,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new Js(i,3,0,!1)),Ls.setAttribute("uv",new Js(i,2,3,!1))}this.geometry=Ls,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),of.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Ns.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Qa(Ka.set(-.5,-.5,0),Ns,a,Ds,s,r),Qa(Ir.set(.5,-.5,0),Ns,a,Ds,s,r),Qa(ja.set(.5,.5,0),Ns,a,Ds,s,r),Ku.set(0,0),Hc.set(1,0),ju.set(1,1);let o=t.ray.intersectTriangle(Ka,Ir,ja,!1,Cr);if(o===null&&(Qa(Ir.set(-.5,.5,0),Ns,a,Ds,s,r),Hc.set(0,1),o=t.ray.intersectTriangle(Ka,ja,Ir,!1,Cr),o===null))return;let c=t.ray.origin.distanceTo(Cr);c<t.near||c>t.far||e.push({distance:c,point:Cr.clone(),uv:gi.getInterpolation(Cr,Ka,Ir,ja,Ku,Hc,ju,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Qa(n,t,e,i,s,r){Us.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Pr.x=r*Us.x-s*Us.y,Pr.y=s*Us.x+r*Us.y):Pr.copy(Us),n.copy(t),n.x+=Pr.x,n.y+=Pr.y,n.applyMatrix4(of)}var mi=new z,Gc=new z,to=new z,eo=new z,ki=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Gc.copy(t).add(e).multiplyScalar(.5),to.copy(e).sub(t).normalize(),eo.copy(this.origin).sub(Gc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(to),o=eo.dot(this.direction),c=-eo.dot(to),l=eo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gc).addScaledVector(to,d),f}intersectSphere(t,e){if(t.radius<0)return null;mi.subVectors(t.center,this.origin);let i=mi.dot(this.direction),s=mi.dot(mi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,S=i.y-a.y,C=i.z-a.z,y=Math.abs(c),w=Math.abs(l),P=Math.abs(h),_,T,B,U,D,H,M,v,b,I,L,N;if(y>=w&&y>=P?(B=c,H=u,b=p,N=m,c>=0?(_=l,T=h,U=d,D=f,M=x,v=g,I=S,L=C):(_=h,T=l,U=f,D=d,M=g,v=x,I=C,L=S)):w>=P?(B=l,H=d,b=x,N=S,l>=0?(_=h,T=c,U=f,D=u,M=g,v=p,I=C,L=m):(_=c,T=h,U=u,D=f,M=p,v=g,I=m,L=C)):(B=h,H=f,b=g,N=C,h>=0?(_=c,T=l,U=u,D=d,M=p,v=x,I=m,L=S):(_=l,T=c,U=d,D=u,M=x,v=p,I=S,L=m)),B===0)return null;let O=_/B,k=T/B,V=1/B,X=U-O*H,Q=D-k*H,W=M-O*b,it=v-k*b,at=I-O*N,vt=L-k*N,yt=at*it-vt*W,rt=X*vt-Q*at,xt=W*Q-it*X;if(s){if(yt<0||rt<0||xt<0)return null}else if((yt<0||rt<0||xt<0)&&(yt>0||rt>0||xt>0))return null;let St=yt+rt+xt;if(St===0)return null;let K=V*(yt*H+rt*b+xt*N);return(St>0?K<0:K>0)?null:this.at(K/St,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mi=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qu=new ye,is=new ki,no=new as,td=new z,io=new z,so=new z,ro=new z,Vc=new z,ao=new z,ed=new z,oo=new z,be=class extends Ke{constructor(t=new Le,e=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ao.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Vc.fromBufferAttribute(u,t),a?ao.addScaledVector(Vc,h):ao.addScaledVector(Vc.sub(e),h))}e.add(ao)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),no.copy(i.boundingSphere),no.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(no.containsPoint(is.origin)===!1&&(is.intersectSphere(no,td)===null||is.origin.distanceToSquared(td)>(t.far-t.near)**2))&&(Qu.copy(r).invert(),is.copy(t.ray).applyMatrix4(Qu),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),C=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=S,w=C;y<w;y+=3){let P=o.getX(y),_=o.getX(y+1),T=o.getX(y+2);s=lo(this,m,t,i,l,h,u,P,_,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=o.getX(g),C=o.getX(g+1),y=o.getX(g+2);s=lo(this,a,t,i,l,h,u,S,C,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),C=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=S,w=C;y<w;y+=3){let P=y,_=y+1,T=y+2;s=lo(this,m,t,i,l,h,u,P,_,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=g,C=g+1,y=g+2;s=lo(this,a,t,i,l,h,u,S,C,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function jm(n,t,e,i,s,r,a,o){let c;if(t.side===rn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===si,o),c===null)return null;oo.copy(o),oo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(oo);return l<e.near||l>e.far?null:{distance:l,point:oo.clone(),object:n}}function lo(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,io),n.getVertexPosition(c,so),n.getVertexPosition(l,ro);let h=jm(n,t,e,i,io,so,ro,ed);if(h){let u=new z;gi.getBarycoord(ed,io,so,ro,u),s&&(h.uv=gi.getInterpolatedAttribute(s,o,c,l,u,new Et)),r&&(h.uv1=gi.getInterpolatedAttribute(r,o,c,l,u,new Et)),a&&(h.normal=gi.getInterpolatedAttribute(a,o,c,l,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new z,materialIndex:0};gi.getNormal(io,so,ro,d.normal),h.face=d,h.barycoord=u}return h}var Do=class extends un{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Je,h=Je,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=new as,Qm=new Et(.5,.5),co=new z,zi=class{constructor(t=new nn,e=new nn,i=new nn,s=new nn,r=new nn,a=new nn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Un,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],S=r[12],C=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-a,f-h,m-p,w-S).normalize(),s[1].setComponents(l+a,f+h,m+p,w+S).normalize(),s[2].setComponents(l+o,f+u,m+x,w+C).normalize(),s[3].setComponents(l-o,f-u,m-x,w-C).normalize(),i)s[4].setComponents(c,d,g,y).normalize(),s[5].setComponents(l-c,f-d,m-g,w-y).normalize();else if(s[4].setComponents(l-c,f-d,m-g,w-y).normalize(),e===Un)s[5].setComponents(l+c,f+d,m+g,w+y).normalize();else if(e===Gs)s[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);let e=Qm.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(co.x=s.normal.x>0?t.max.x:t.min.x,co.y=s.normal.y>0?t.max.y:t.min.y,co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nd=new ye,No=class n{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new zi),i[s].setFromProjectionMatrix(nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new zi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var js=class extends ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Uo=new z,Fo=new z,id=new ye,Lr=new ki,ho=new as,Wc=new z,sd=new z,Oo=class extends Ke{constructor(t=new Le,e=new js){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Uo.fromBufferAttribute(e,s-1),Fo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Uo.distanceTo(Fo);t.setAttribute("lineDistance",new pe(i,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;id.copy(s).invert(),Lr.copy(t.ray).applyMatrix4(id);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=l){let m=h.getX(x),S=h.getX(x+1),C=uo(this,t,Lr,c,m,S,x);C&&e.push(C)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=uo(this,t,Lr,c,x,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=l){let m=uo(this,t,Lr,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=uo(this,t,Lr,c,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function uo(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Uo.fromBufferAttribute(o,s),Fo.fromBufferAttribute(o,r),e.distanceSqToSegment(Uo,Fo,Wc,sd)>i)return;Wc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Wc);if(!(l<t.near||l>t.far))return{distance:l,point:sd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var rd=new z,ad=new z,$r=class extends Oo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)rd.fromBufferAttribute(e,s),ad.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rd.distanceTo(ad);t.setAttribute("lineDistance",new pe(i,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Yr=class extends un{constructor(t=[],e=ds,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bi=class extends un{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends un{constructor(t,e,i=$n,s,r,a,o=Je,c=Je,l,h=vi,u=1){if(h!==vi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zr=class extends Si{constructor(t,e=$n,i=ds,s,r,a=Je,o=Je,c,l=vi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jr=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Oe=class n extends Le{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function p(x,g,m,S,C,y,w,P,_,T,B){let U=y/_,D=w/T,H=y/2,M=w/2,v=P/2,b=_+1,I=T+1,L=0,N=0,O=new z;for(let k=0;k<I;k++){let V=k*D-M;for(let X=0;X<b;X++){let Q=X*U-H;O[x]=Q*S,O[g]=V*C,O[m]=v,l.push(O.x,O.y,O.z),O[x]=0,O[g]=0,O[m]=P>0?1:-1,h.push(O.x,O.y,O.z),u.push(X/_),u.push(1-k/T),L+=1}}for(let k=0;k<T;k++)for(let V=0;V<_;V++){let X=d+V+b*k,Q=d+V+b*(k+1),W=d+(V+1)+b*(k+1),it=d+(V+1)+b*k;c.push(X,Q,it),c.push(Q,W,it),N+=6}o.addGroup(f,N,B),f+=N,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qs=class n extends Le{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new z,h=new Et;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hi=class n extends Le{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=i/2,m=0;S(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(f,2));function S(){let y=new z,w=new z,P=0,_=(e-t)/i;for(let T=0;T<=r;T++){let B=[],U=T/r,D=U*(e-t)+t;for(let H=0;H<=s;H++){let M=H/s,v=M*c+o,b=Math.sin(v),I=Math.cos(v);w.x=D*b,w.y=-U*i+g,w.z=D*I,u.push(w.x,w.y,w.z),y.set(b,_,I).normalize(),d.push(y.x,y.y,y.z),f.push(M,1-U),B.push(p++)}x.push(B)}for(let T=0;T<s;T++)for(let B=0;B<r;B++){let U=x[B][T],D=x[B+1][T],H=x[B+1][T+1],M=x[B][T+1];(t>0||B!==0)&&(h.push(U,D,M),P+=3),(e>0||B!==r-1)&&(h.push(D,H,M),P+=3)}l.addGroup(m,P,0),m+=P}function C(y){let w=p,P=new Et,_=new z,T=0,B=y===!0?t:e,U=y===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,g*U,0),d.push(0,U,0),f.push(.5,.5),p++;let D=p;for(let H=0;H<=s;H++){let v=H/s*c+o,b=Math.cos(v),I=Math.sin(v);_.x=B*I,_.y=g*U,_.z=B*b,u.push(_.x,_.y,_.z),d.push(0,U,0),P.x=b*.5+.5,P.y=I*.5*U+.5,f.push(P.x,P.y),p++}for(let H=0;H<s;H++){let M=w+H,v=D+H;y===!0?h.push(v,v+1,M):h.push(v+1,v,M),T+=3}l.addGroup(m,T,y===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kr=class n extends Hi{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Et:new z);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],a=[],o=new z,c=new ye;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},tr=class extends Pn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Et){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bo=class extends tr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fh(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var od=new z,ld=new z,Xc=new Fh,qc=new Fh,$c=new Fh,ko=class extends Pn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ld.subVectors(s[0],s[1]).add(s[0]),l=ld);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(od.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=od),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Xc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,x,g),qc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,x,g),$c.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),qc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),$c.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Xc.calc(c),qc.calc(c),$c.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function t0(n,t){let e=1-n;return e*e*t}function e0(n,t){return 2*(1-n)*n*t}function n0(n,t){return n*n*t}function Or(n,t,e,i){return t0(n,t)+e0(n,e)+n0(n,i)}function i0(n,t){let e=1-n;return e*e*e*t}function s0(n,t){let e=1-n;return 3*e*e*n*t}function r0(n,t){return 3*(1-n)*n*n*t}function a0(n,t){return n*n*n*t}function Br(n,t,e,i,s){return i0(n,t)+s0(n,e)+r0(n,i)+a0(n,s)}var jr=class extends Pn{constructor(t=new Et,e=new Et,i=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zo=class extends Pn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y),Br(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qr=class extends Pn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends Pn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Pn{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends Pn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y),Or(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(cd(o,c.x,l.x,h.x,u.x),cd(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},Qc=Object.freeze({__proto__:null,ArcCurve:Bo,CatmullRomCurve3:ko,CubicBezierCurve:jr,CubicBezierCurve3:zo,EllipseCurve:tr,LineCurve:Qr,LineCurve3:Ho,QuadraticBezierCurve:ta,QuadraticBezierCurve3:Go,SplineCurve:ea}),Vo=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Qc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},na=class extends Vo{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Qr(this.currentPoint.clone(),new Et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ta(this.currentPoint.clone(),new Et(t,e),new Et(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new jr(this.currentPoint.clone(),new Et(t,e),new Et(i,s),new Et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ea(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){let l=new tr(t,e,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},er=class extends na{constructor(t){super(t),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new na().fromJSON(s))}return this}};function o0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=lf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=d0(n,t,r,e)),n.length>80*e){o=n[0],c=n[1];let h=o,u=c;for(let d=e;d<s;d+=e){let f=n[d],p=n[d+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return ia(r,a,e,o,c,l,0),a}function lf(n,t,e,i,s){let r;if(s===S0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=hd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=hd(a/i|0,n[a],n[a+1],r);return r&&nr(r,r.next)&&(ra(r),r=r.next),r}function ls(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(nr(e,e.next)||Fe(e.prev,e,e.next)===0)){if(ra(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ia(n,t,e,i,s,r,a){if(!n)return;!a&&r&&x0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?c0(n,i,s,r):l0(n)){t.push(c.i,n.i,l.i),ra(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=h0(ls(n),t),ia(n,t,e,i,s,r,2)):a===2&&u0(n,t,e,i,s,r):ia(ls(n),t,e,i,s,r,1);break}}}function l0(n){let t=n.prev,e=n,i=n.next;if(Fe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Dr(s,o,r,c,a,l,p.x,p.y)&&Fe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function c0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Fe(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(h,u,d),x=Math.max(o,c,l),g=Math.max(h,u,d),m=th(f,p,t,e,i),S=th(x,g,t,e,i),C=n.prevZ,y=n.nextZ;for(;C&&C.z>=m&&y&&y.z<=S;){if(C.x>=f&&C.x<=x&&C.y>=p&&C.y<=g&&C!==s&&C!==a&&Dr(o,h,c,u,l,d,C.x,C.y)&&Fe(C.prev,C,C.next)>=0||(C=C.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Dr(o,h,c,u,l,d,y.x,y.y)&&Fe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;C&&C.z>=m;){if(C.x>=f&&C.x<=x&&C.y>=p&&C.y<=g&&C!==s&&C!==a&&Dr(o,h,c,u,l,d,C.x,C.y)&&Fe(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Dr(o,h,c,u,l,d,y.x,y.y)&&Fe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function h0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!nr(i,s)&&hf(i,e,e.next,s)&&sa(i,s)&&sa(s,i)&&(t.push(i.i,e.i,s.i),ra(e),ra(e.next),e=n=s),e=e.next}while(e!==n);return ls(e)}function u0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&y0(a,o)){let c=uf(a,o);a=ls(a,a.next),c=ls(c,c.next),ia(a,t,e,i,s,r,0),ia(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function d0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=lf(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(v0(l))}s.sort(f0);for(let r=0;r<s.length;r++)e=p0(s[r],e);return e}function f0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function p0(n,t){let e=m0(n,t);if(!e)return t;let i=uf(e,n);return ls(i,i.next),ls(e,e.next)}function m0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(nr(n,e))return e;do{if(nr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&cf(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);sa(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&g0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function g0(n,t){return Fe(n.prev,n,t.prev)<0&&Fe(t.next,n,n.next)<0}function x0(n,t,e,i){let s=n;do s.z===0&&(s.z=th(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_0(s)}function _0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function th(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function v0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function cf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Dr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&cf(n,t,e,i,s,r,a,o)}function y0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!M0(n,t)&&(sa(n,t)&&sa(t,n)&&b0(n,t)&&(Fe(n.prev,n,t.prev)||Fe(n,t.prev,t))||nr(n,t)&&Fe(n.prev,n,n.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function nr(n,t){return n.x===t.x&&n.y===t.y}function hf(n,t,e,i){let s=po(Fe(n,t,e)),r=po(Fe(n,t,i)),a=po(Fe(e,i,n)),o=po(Fe(e,i,t));return!!(s!==r&&a!==o||s===0&&fo(n,e,t)||r===0&&fo(n,i,t)||a===0&&fo(e,n,i)||o===0&&fo(e,t,i))}function fo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function po(n){return n>0?1:n<0?-1:0}function M0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&hf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function sa(n,t){return Fe(n.prev,n,n.next)<0?Fe(n,t,n.next)>=0&&Fe(n,n.prev,t)>=0:Fe(n,t,n.prev)<0||Fe(n,n.next,t)<0}function b0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function uf(n,t){let e=eh(n.i,n.x,n.y),i=eh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function hd(n,t,e,i){let s=eh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ra(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function eh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var nh=class{static triangulate(t,e,i=2){return o0(t,e,i)}},rs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ud(t),dd(i,t);let a=t.length;e.forEach(ud);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,dd(i,e[c]);let o=nh.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ud(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function dd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var aa=class n extends Le{constructor(t=new er([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:w0,C,y=!1,w,P,_,T;if(m){C=m.getSpacedPoints(h),y=!0,d=!1;let Z=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,Z),P=new z,_=new z,T=new z}d||(g=0,f=0,p=0,x=0);let B=o.extractPoints(l),U=B.shape,D=B.holes;if(!rs.isClockWise(U)){U=U.reverse();for(let Z=0,lt=D.length;Z<lt;Z++){let ht=D[Z];rs.isClockWise(ht)&&(D[Z]=ht.reverse())}}function M(Z){let ht=10000000000000001e-36,At=Z[0];for(let _t=1;_t<=Z.length;_t++){let Bt=_t%Z.length,kt=Z[Bt],qt=kt.x-At.x,zt=kt.y-At.y,ie=qt*qt+zt*zt,q=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(At.x),Math.abs(At.y)),ve=ht*q*q;if(ie<=ve){Z.splice(Bt,1),_t--;continue}At=kt}}M(U),D.forEach(M);let v=D.length,b=U;for(let Z=0;Z<v;Z++){let lt=D[Z];U=U.concat(lt)}function I(Z,lt,ht){return lt||ee("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(lt,ht)}let L=U.length;function N(Z,lt,ht){let At,_t,Bt,kt=Z.x-lt.x,qt=Z.y-lt.y,zt=ht.x-Z.x,ie=ht.y-Z.y,q=kt*kt+qt*qt,ve=kt*ie-qt*zt;if(Math.abs(ve)>Number.EPSILON){let ae=Math.sqrt(q),xe=Math.sqrt(zt*zt+ie*ie),Pt=lt.x-qt/ae,Te=lt.y+kt/ae,Zt=ht.x-ie/xe,Qt=ht.y+zt/xe,F=((Zt-Pt)*ie-(Qt-Te)*zt)/(kt*ie-qt*zt);At=Pt+kt*F-Z.x,_t=Te+qt*F-Z.y;let E=At*At+_t*_t;if(E<=2)return new Et(At,_t);Bt=Math.sqrt(E/2)}else{let ae=!1;kt>Number.EPSILON?zt>Number.EPSILON&&(ae=!0):kt<-Number.EPSILON?zt<-Number.EPSILON&&(ae=!0):Math.sign(qt)===Math.sign(ie)&&(ae=!0),ae?(At=-qt,_t=kt,Bt=Math.sqrt(q)):(At=kt,_t=qt,Bt=Math.sqrt(q/2))}return new Et(At/Bt,_t/Bt)}let O=[];for(let Z=0,lt=b.length,ht=lt-1,At=Z+1;Z<lt;Z++,ht++,At++)ht===lt&&(ht=0),At===lt&&(At=0),O[Z]=N(b[Z],b[ht],b[At]);let k=[],V,X=O.concat();for(let Z=0,lt=v;Z<lt;Z++){let ht=D[Z];V=[];for(let At=0,_t=ht.length,Bt=_t-1,kt=At+1;At<_t;At++,Bt++,kt++)Bt===_t&&(Bt=0),kt===_t&&(kt=0),V[At]=N(ht[At],ht[Bt],ht[kt]);k.push(V),X=X.concat(V)}let Q;if(g===0)Q=rs.triangulateShape(b,D);else{let Z=[],lt=[];for(let ht=0;ht<g;ht++){let At=ht/g,_t=f*Math.cos(At*Math.PI/2),Bt=p*Math.sin(At*Math.PI/2)+x;for(let kt=0,qt=b.length;kt<qt;kt++){let zt=I(b[kt],O[kt],Bt);rt(zt.x,zt.y,-_t),At===0&&Z.push(zt)}for(let kt=0,qt=v;kt<qt;kt++){let zt=D[kt];V=k[kt];let ie=[];for(let q=0,ve=zt.length;q<ve;q++){let ae=I(zt[q],V[q],Bt);rt(ae.x,ae.y,-_t),At===0&&ie.push(ae)}At===0&&lt.push(ie)}}Q=rs.triangulateShape(Z,lt)}let W=Q.length,it=p+x;for(let Z=0;Z<L;Z++){let lt=d?I(U[Z],X[Z],it):U[Z];y?(_.copy(w.normals[0]).multiplyScalar(lt.x),P.copy(w.binormals[0]).multiplyScalar(lt.y),T.copy(C[0]).add(_).add(P),rt(T.x,T.y,T.z)):rt(lt.x,lt.y,0)}for(let Z=1;Z<=h;Z++)for(let lt=0;lt<L;lt++){let ht=d?I(U[lt],X[lt],it):U[lt];y?(_.copy(w.normals[Z]).multiplyScalar(ht.x),P.copy(w.binormals[Z]).multiplyScalar(ht.y),T.copy(C[Z]).add(_).add(P),rt(T.x,T.y,T.z)):rt(ht.x,ht.y,u/h*Z)}for(let Z=g-1;Z>=0;Z--){let lt=Z/g,ht=f*Math.cos(lt*Math.PI/2),At=p*Math.sin(lt*Math.PI/2)+x;for(let _t=0,Bt=b.length;_t<Bt;_t++){let kt=I(b[_t],O[_t],At);rt(kt.x,kt.y,u+ht)}for(let _t=0,Bt=D.length;_t<Bt;_t++){let kt=D[_t];V=k[_t];for(let qt=0,zt=kt.length;qt<zt;qt++){let ie=I(kt[qt],V[qt],At);y?rt(ie.x,ie.y+C[h-1].y,C[h-1].x+ht):rt(ie.x,ie.y,u+ht)}}}at(),vt();function at(){let Z=s.length/3;if(d){let lt=0,ht=L*lt;for(let At=0;At<W;At++){let _t=Q[At];xt(_t[2]+ht,_t[1]+ht,_t[0]+ht)}lt=h+g*2,ht=L*lt;for(let At=0;At<W;At++){let _t=Q[At];xt(_t[0]+ht,_t[1]+ht,_t[2]+ht)}}else{for(let lt=0;lt<W;lt++){let ht=Q[lt];xt(ht[2],ht[1],ht[0])}for(let lt=0;lt<W;lt++){let ht=Q[lt];xt(ht[0]+L*h,ht[1]+L*h,ht[2]+L*h)}}i.addGroup(Z,s.length/3-Z,0)}function vt(){let Z=s.length/3,lt=0;yt(b,lt),lt+=b.length;for(let ht=0,At=D.length;ht<At;ht++){let _t=D[ht];yt(_t,lt),lt+=_t.length}i.addGroup(Z,s.length/3-Z,1)}function yt(Z,lt){let ht=Z.length;for(;--ht>=0;){let At=ht,_t=ht-1;_t<0&&(_t=Z.length-1);for(let Bt=0,kt=h+g*2;Bt<kt;Bt++){let qt=L*Bt,zt=L*(Bt+1),ie=lt+At+qt,q=lt+_t+qt,ve=lt+_t+zt,ae=lt+At+zt;St(ie,q,ve,ae)}}}function rt(Z,lt,ht){c.push(Z),c.push(lt),c.push(ht)}function xt(Z,lt,ht){K(Z),K(lt),K(ht);let At=s.length/3,_t=S.generateTopUV(i,s,At-3,At-2,At-1);j(_t[0]),j(_t[1]),j(_t[2])}function St(Z,lt,ht,At){K(Z),K(lt),K(At),K(lt),K(ht),K(At);let _t=s.length/3,Bt=S.generateSideWallUV(i,s,_t-6,_t-3,_t-2,_t-1);j(Bt[0]),j(Bt[1]),j(Bt[3]),j(Bt[1]),j(Bt[2]),j(Bt[3])}function K(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function j(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return E0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qc[s.type]().fromJSON(s)),new n(i,t.options)}},w0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new Et(r,a),new Et(o,c),new Et(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Et(a,1-c),new Et(l,1-u),new Et(d,1-p),new Et(x,1-m)]:[new Et(o,1-c),new Et(h,1-u),new Et(f,1-p),new Et(g,1-m)]}};function E0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ke=class n extends Le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let S=m*d-a;for(let C=0;C<l;C++){let y=C*u-r;p.push(y,-S,0),x.push(0,0,1),g.push(C/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<o;S++){let C=S+l*m,y=S+l*(m+1),w=S+1+l*(m+1),P=S+1+l*m;f.push(C,y,P),f.push(y,w,P)}this.setIndex(f),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var qn=class n extends Le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new z,d=new z,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let S=[],C=m/i,y=a+C*o,w=t*Math.cos(y),P=Math.sqrt(t*t-w*w),_=0;m===0&&a===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let B=T/e,U=s+B*r;u.x=-P*Math.cos(U),u.y=w,u.z=P*Math.sin(U),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(B+_,1-C),S.push(l++)}h.push(S)}for(let m=0;m<i;m++)for(let S=0;S<e;S++){let C=h[m][S+1],y=h[m][S],w=h[m+1][S],P=h[m+1][S+1];(m!==0||a>0)&&f.push(C,y,P),(m!==i-1||c<Math.PI)&&f.push(y,w,P)}this.setIndex(f),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ps(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(fd(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(fd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function dn(n){let t={};for(let e=0;e<n.length;e++){let i=ps(n[e]);for(let s in i)t[s]=i[s]}return t}function fd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function T0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Oh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var ms={clone:ps,merge:dn},A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=T0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[i].value=new se().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ye().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wo=class extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vn=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xo=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qo=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function mo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Gi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends Gi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kc:r=t,o=2*e-i;break;case jc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Kc:a=t,c=2*i-e;break;case jc:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,S=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,C=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+S*a[l+w]+C*a[c+w]+y*a[u+w];return r}},Yo=class extends Gi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Zo=class extends Gi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jo=class extends Gi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[l+p],g=a[c+p],m=f*d+p*2,S=u[m],C=u[m+1],y=t*d+p*2,w=h[y],P=h[y+1],_=P0(i,e,S,w,s);r[p]=df(_,x,C,P,g)}return r}};function df(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function C0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function P0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=df(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=C0(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var In=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),mo(t.settings)&&(i.settings={inTangents:Fs(t.settings.inTangents,Array),outTangents:Fs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case Co:e=this.InterpolantFactoryMethodLinear;break;case _o:e=this.InterpolantFactoryMethodSmooth;break;case Zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return _o;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;mo(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;mo(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ee("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){ee("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ym(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ee("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_o,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function md(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Co;var Vi=class extends In{constructor(t,e,i){super(t,e,i)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=kr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};Ko.prototype.ValueTypeName="color";var jo=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};jo.prototype.ValueTypeName="number";var Qo=class extends Gi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Cn.slerpFlat(r,0,a,l-o,a,l,c);return r}},oa=class extends In{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends In{constructor(t,e,i){super(t,e,i)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=kr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};tl.prototype.ValueTypeName="vector";var yo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(gd(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!gd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function gd(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var el=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new el,ir=class{constructor(t){this.manager=t!==void 0?t:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ir.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=new WeakMap,nl=class extends ir{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=yo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Os.get(a);u===void 0&&(u=[],Os.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Vs("img");function c(){h(),e&&e(this);let u=Os.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Os.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),yo.remove(`image:${t}`);let d=Os.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Os.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var la=class extends ir{constructor(t){super(t)}load(t,e,i,s){let r=new un,a=new nl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},ca=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ha=class extends ca{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yc=new ye,xd=new z,_d=new z,il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(xd),_d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_d),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Yc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Gs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},go=new z,xo=new Cn,ei=new z,ua=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(go,xo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(go,xo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bi=new z,vd=new Et,yd=new Et,sn=class extends ua{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,vd,yd),e.subVectors(yd,vd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ur*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var da=class extends ua{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ih=class extends il{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Bs=-90,ks=1,rr=class extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Bs,ks,t,e);s.layers=this.layers,this.add(s);let r=new sn(Bs,ks,t,e);r.layers=this.layers,this.add(r);let a=new sn(Bs,ks,t,e);a.layers=this.layers,this.add(a);let o=new sn(Bs,ks,t,e);o.layers=this.layers,this.add(o);let c=new sn(Bs,ks,t,e);c.layers=this.layers,this.add(c);let l=new sn(Bs,ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},sl=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},fa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=I0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function I0(){this._document.hidden===!1&&this.reset()}var Bh="\\[\\]\\.:\\/",L0=new RegExp("["+Bh+"]","g"),kh="[^"+Bh+"]",D0="[^"+Bh.replace("\\.","")+"]",N0=/((?:WC+[\/:])*)/.source.replace("WC",kh),U0=/(WCOD+)?/.source.replace("WCOD",D0),F0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),O0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),B0=new RegExp("^"+N0+U0+F0+O0+"$"),k0=["material","materials","bones","map"],sh=class{constructor(t,e,i){let s=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L0,"")}static parseTrackName(t){let e=B0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);k0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=sh;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $M=new Float32Array(1);var Md=new ye,pa=class{constructor(t,e,i=0,s=1/0){this.ray=new ki(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new $s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Md.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Md),this}intersectObject(t,e=!0,i=[]){return rh(t,this,i,e),i.sort(bd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)rh(t[s],this,i,e);return i.sort(bd),i}};function bd(n,t){return n.distance-t.distance}function rh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)rh(r[a],t,e,!0)}}var ar=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xh=class Xh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Xh.prototype.isMatrix2=!0;var ah=Xh;var ma=class extends Wn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function zh(n,t,e,i){let s=z0(i);switch(e){case wh:return n*t;case Th:return n*t/s.components*s.byteLength;case fl:return n*t/s.components*s.byteLength;case Yi:return n*t*2/s.components*s.byteLength;case pl:return n*t*2/s.components*s.byteLength;case Eh:return n*t*3/s.components*s.byteLength;case Zn:return n*t*4/s.components*s.byteLength;case ml:return n*t*4/s.components*s.byteLength;case _a:case va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ya:case Ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xl:case vl:return Math.max(n,16)*Math.max(t,8)/4;case gl:case _l:return Math.max(n,8)*Math.max(t,8)/2;case yl:case Ml:case Sl:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bl:case ba:case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case zl:case Hl:case Gl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vl:case Wl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Sa:case Xl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z0(n){switch(n){case yn:case yh:return{byteLength:1,components:1};case cr:case Mh:case Dn:return{byteLength:2,components:1};case ul:case dl:return{byteLength:2,components:4};case $n:case hl:case Yn:return{byteLength:4,components:1};case bh:case Sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:al}}));typeof window!="undefined"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=al);function Uf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function X0(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$0=`#ifdef USE_ALPHAHASH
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
#endif`,Y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tg=`#ifdef USE_BATCHING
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
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rg=`#ifdef USE_IRIDESCENCE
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
#endif`,ag=`#ifdef USE_BUMPMAP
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mg=`#define PI 3.141592653589793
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
} // validated`,gg=`vec3 transformedNormal = objectNormal;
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
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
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
#endif`,Vg=`uniform sampler2D dfgLUT;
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
}`,Wg=`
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$g=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ex=`#if defined( USE_POINTS_UV )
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
#endif`,nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`#ifdef USE_MORPHTARGETS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,px=`#ifdef USE_NORMALMAP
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
#endif`,mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Px=`float getShadowMask() {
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
}`,Ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lx=`#ifdef USE_SKINNING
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
#endif`,Dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`uniform float backgroundBlurriness;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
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
}`,jx=`#if DEPTH_PACKING == 3200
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
}`,Qx=`#define DISTANCE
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
}`,t_=`#define DISTANCE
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`uniform float scale;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,a_=`uniform vec3 diffuse;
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
}`,o_=`#define LAMBERT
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
}`,l_=`#define LAMBERT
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
}`,c_=`#define MATCAP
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
}`,h_=`#define MATCAP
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
}`,u_=`#define NORMAL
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
}`,d_=`#define NORMAL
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
}`,f_=`#define PHONG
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
}`,p_=`#define PHONG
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
}`,m_=`#define STANDARD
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
}`,g_=`#define STANDARD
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
}`,x_=`#define TOON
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
}`,__=`#define TOON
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
}`,v_=`uniform float size;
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
}`,y_=`uniform vec3 diffuse;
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
}`,M_=`#include <common>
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
}`,b_=`uniform vec3 color;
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
}`,S_=`uniform float rotation;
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
}`,w_=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:q0,alphahash_pars_fragment:$0,alphamap_fragment:Y0,alphamap_pars_fragment:Z0,alphatest_fragment:J0,alphatest_pars_fragment:K0,aomap_fragment:j0,aomap_pars_fragment:Q0,batching_pars_vertex:tg,batching_vertex:eg,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:sg,iridescence_fragment:rg,bumpmap_pars_fragment:ag,clipping_planes_fragment:og,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:cg,clipping_planes_vertex:hg,color_fragment:ug,color_pars_fragment:dg,color_pars_vertex:fg,color_vertex:pg,common:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:xg,displacementmap_vertex:_g,emissivemap_fragment:vg,emissivemap_pars_fragment:yg,colorspace_fragment:Mg,colorspace_pars_fragment:bg,envmap_fragment:Sg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Eg,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Og,envmap_vertex:Ag,fog_vertex:Rg,fog_pars_vertex:Cg,fog_fragment:Pg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Dg,lights_lambert_fragment:Ng,lights_lambert_pars_fragment:Ug,lights_pars_begin:Fg,lights_toon_fragment:Bg,lights_toon_pars_fragment:kg,lights_phong_fragment:zg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Wg,lights_fragment_maps:Xg,lights_fragment_end:qg,lightprobes_pars_fragment:$g,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:Zg,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:Kg,map_fragment:jg,map_pars_fragment:Qg,map_particle_fragment:tx,map_particle_pars_fragment:ex,metalnessmap_fragment:nx,metalnessmap_pars_fragment:ix,morphinstance_vertex:sx,morphcolor_vertex:rx,morphnormal_vertex:ax,morphtarget_pars_vertex:ox,morphtarget_vertex:lx,normal_fragment_begin:cx,normal_fragment_maps:hx,normal_pars_fragment:ux,normal_pars_vertex:dx,normal_vertex:fx,normalmap_pars_fragment:px,clearcoat_normal_fragment_begin:mx,clearcoat_normal_fragment_maps:gx,clearcoat_pars_fragment:xx,iridescence_pars_fragment:_x,opaque_fragment:vx,packing:yx,premultiplied_alpha_fragment:Mx,project_vertex:bx,dithering_fragment:Sx,dithering_pars_fragment:wx,roughnessmap_fragment:Ex,roughnessmap_pars_fragment:Tx,shadowmap_pars_fragment:Ax,shadowmap_pars_vertex:Rx,shadowmap_vertex:Cx,shadowmask_pars_fragment:Px,skinbase_vertex:Ix,skinning_pars_vertex:Lx,skinning_vertex:Dx,skinnormal_vertex:Nx,specularmap_fragment:Ux,specularmap_pars_fragment:Fx,tonemapping_fragment:Ox,tonemapping_pars_fragment:Bx,transmission_fragment:kx,transmission_pars_fragment:zx,uv_pars_fragment:Hx,uv_pars_vertex:Gx,uv_vertex:Vx,worldpos_vertex:Wx,background_vert:Xx,background_frag:qx,backgroundCube_vert:$x,backgroundCube_frag:Yx,cube_vert:Zx,cube_frag:Jx,depth_vert:Kx,depth_frag:jx,distance_vert:Qx,distance_frag:t_,equirect_vert:e_,equirect_frag:n_,linedashed_vert:i_,linedashed_frag:s_,meshbasic_vert:r_,meshbasic_frag:a_,meshlambert_vert:o_,meshlambert_frag:l_,meshmatcap_vert:c_,meshmatcap_frag:h_,meshnormal_vert:u_,meshnormal_frag:d_,meshphong_vert:f_,meshphong_frag:p_,meshphysical_vert:m_,meshphysical_frag:g_,meshtoon_vert:x_,meshtoon_frag:__,points_vert:v_,points_frag:y_,shadow_vert:M_,shadow_frag:b_,sprite_vert:S_,sprite_frag:w_},Ot={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},oi={basic:{uniforms:dn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:dn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:dn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:dn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:dn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new te(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:dn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:dn([Ot.points,Ot.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:dn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:dn([Ot.common,Ot.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:dn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:dn([Ot.sprite,Ot.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:dn([Ot.common,Ot.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:dn([Ot.lights,Ot.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};oi.physical={uniforms:dn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Yl={r:0,b:0,g:0},E_=new ye,Ff=new se;Ff.set(-1,0,0,0,1,0,0,0,1);function T_(n,t,e,i,s,r){let a=new te(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(S){let C=S.isScene===!0?S.background:null;if(C&&C.isTexture){let y=S.backgroundBlurriness>0;C=t.get(C,y)}return C}function p(S){let C=!1,y=f(S);y===null?g(a,o):y&&y.isColor&&(g(y,1),C=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(S,C){let y=f(C);y&&y.isCubeTexture?(l===void 0&&(l=new be(new Oe(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:ps(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,P,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(C.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ff),l.material.toneMapped=fe.getTransfer(y.colorSpace)!==we,(h!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new be(new ke(2,2),new _n({name:"BackgroundMaterial",uniforms:ps(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=fe.getTransfer(y.colorSpace)!==we,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function g(S,C){S.getRGB(Yl,Oh(n)),e.buffers.color.setClear(Yl.r,Yl.g,Yl.b,C,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,C=1){a.set(S),o=C,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,g(a,o)},render:p,addToRenderList:x,dispose:m}}function A_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(D,H,M,v,b){let I=!1,L=u(D,v,M,H);r!==L&&(r=L,l(r.object)),I=f(D,v,M,b),I&&p(D,v,M,b),b!==null&&t.update(b,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,y(D,H,M,v),b!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(b).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,H,M,v){let b=v.wireframe===!0,I=i[H.id];I===void 0&&(I={},i[H.id]=I);let L=D.isInstancedMesh===!0?D.id:0,N=I[L];N===void 0&&(N={},I[L]=N);let O=N[M.id];O===void 0&&(O={},N[M.id]=O);let k=O[b];return k===void 0&&(k=d(c()),O[b]=k),k}function d(D){let H=[],M=[],v=[];for(let b=0;b<e;b++)H[b]=0,M[b]=0,v[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:M,attributeDivisors:v,object:D,attributes:{},index:null}}function f(D,H,M,v){let b=r.attributes,I=H.attributes,L=0,N=M.getAttributes();for(let O in N)if(N[O].location>=0){let V=b[O],X=I[O];if(X===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),V===void 0||V.attribute!==X||X&&V.data!==X.data)return!0;L++}return r.attributesNum!==L||r.index!==v}function p(D,H,M,v){let b={},I=H.attributes,L=0,N=M.getAttributes();for(let O in N)if(N[O].location>=0){let V=I[O];V===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(V=D.instanceColor));let X={};X.attribute=V,V&&V.data&&(X.data=V.data),b[O]=X,L++}r.attributes=b,r.attributesNum=L,r.index=v}function x(){let D=r.newAttributes;for(let H=0,M=D.length;H<M;H++)D[H]=0}function g(D){m(D,0)}function m(D,H){let M=r.newAttributes,v=r.enabledAttributes,b=r.attributeDivisors;M[D]=1,v[D]===0&&(n.enableVertexAttribArray(D),v[D]=1),b[D]!==H&&(n.vertexAttribDivisor(D,H),b[D]=H)}function S(){let D=r.newAttributes,H=r.enabledAttributes;for(let M=0,v=H.length;M<v;M++)H[M]!==D[M]&&(n.disableVertexAttribArray(M),H[M]=0)}function C(D,H,M,v,b,I,L){L===!0?n.vertexAttribIPointer(D,H,M,b,I):n.vertexAttribPointer(D,H,M,v,b,I)}function y(D,H,M,v){x();let b=v.attributes,I=M.getAttributes(),L=H.defaultAttributeValues;for(let N in I){let O=I[N];if(O.location>=0){let k=b[N];if(k===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(k=D.instanceColor)),k!==void 0){let V=k.normalized,X=k.itemSize,Q=t.get(k);if(Q===void 0)continue;let W=Q.buffer,it=Q.type,at=Q.bytesPerElement,vt=it===n.INT||it===n.UNSIGNED_INT||k.gpuType===hl;if(k.isInterleavedBufferAttribute){let yt=k.data,rt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,xt=k.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let St=0;St<O.locationSize;St++)m(O.location+St,yt.meshPerAttribute);D.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let St=0;St<O.locationSize;St++)g(O.location+St);n.bindBuffer(n.ARRAY_BUFFER,W);for(let St=0;St<O.locationSize;St++)C(O.location+St,X/O.locationSize,it,V,rt*at,(xt+X/O.locationSize*St)*at,vt)}else{if(k.isInstancedBufferAttribute){for(let yt=0;yt<O.locationSize;yt++)m(O.location+yt,k.meshPerAttribute);D.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let yt=0;yt<O.locationSize;yt++)g(O.location+yt);n.bindBuffer(n.ARRAY_BUFFER,W);for(let yt=0;yt<O.locationSize;yt++)C(O.location+yt,X/O.locationSize,it,V,X*at,X/O.locationSize*yt*at,vt)}}else if(L!==void 0){let V=L[N];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(O.location,V);break;case 3:n.vertexAttrib3fv(O.location,V);break;case 4:n.vertexAttrib4fv(O.location,V);break;default:n.vertexAttrib1fv(O.location,V)}}}}S()}function w(){B();for(let D in i){let H=i[D];for(let M in H){let v=H[M];for(let b in v){let I=v[b];for(let L in I)h(I[L].object),delete I[L];delete v[b]}}delete i[D]}}function P(D){if(i[D.id]===void 0)return;let H=i[D.id];for(let M in H){let v=H[M];for(let b in v){let I=v[b];for(let L in I)h(I[L].object),delete I[L];delete v[b]}}delete i[D.id]}function _(D){for(let H in i){let M=i[H];for(let v in M){let b=M[v];if(b[D.id]===void 0)continue;let I=b[D.id];for(let L in I)h(I[L].object),delete I[L];delete b[D.id]}}}function T(D){for(let H in i){let M=i[H],v=D.isInstancedMesh===!0?D.id:0,b=M[v];if(b!==void 0){for(let I in b){let L=b[I];for(let N in L)h(L[N].object),delete L[N];delete b[I]}delete M[v],Object.keys(M).length===0&&delete i[H]}}}function B(){U(),a=!0,r!==s&&(r=s,l(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:U,dispose:w,releaseStatesOfGeometry:P,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function R_(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function C_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Zn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==yn&&_!==Yn&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Kt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:y,maxSamples:w,samples:P}}function P_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new nn,o=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let S=r?0:i,C=S*4,y=m.clippingState||null;c.value=y,y=h(p,d,C,f);for(let w=0;w!==C;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let C=0,y=f;C!==x;++C,y+=4)a.copy(u[C]).applyMatrix4(S,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Ta=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Yr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oe(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:hs});r.uniforms.tEquirect.value=e;let a=new be(s,r),o=e.minFilter;return e.minFilter===Ei&&(e.minFilter=mn),new rr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},pf=256,I_=3,L_=20,Of=256,Bf=16,D_=3,N_=new z,U_=new te,ur=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rr(1,10,null),this._boxMesh=new be(new Oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=N_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(U_));let g=new rr(i,s,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pf,Dh(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===lr?this._setSize(t.image.length===0?pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=mf(t,!1,!1),i=Math.log2(t)-I_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ds||t.mapping===lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=F_(),this._integrationMaterial=O_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-D_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Of*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=B_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function mf(n,t,e){return new Ta(n,{minFilter:Ei,generateMipmaps:t,type:Dn,colorSpace:zr,depthBuffer:e})}function Aa(n,t,e){return new _n({name:n,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:rn,blending:hs,depthTest:!1,depthWrite:!1})}function F_(){return Aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Of}u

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
	`)}function O_(){return Aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bf}},`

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
	`)}function B_(){return Aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L_}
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
	`)}function gf(){return Aa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xf(){return Aa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function k_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ol||f===ll)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ta(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ol||f===ll,x=f===ds||f===lr;if(p||x){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new ur(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let S=d.image;return p&&S&&S.height>0||x&&S&&c(S)?(i===null&&(i=new ur(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===ol?d.mapping=ds:f===ll&&(d.mapping=lr),d}function c(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function z_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Nr("WebGLRenderer: "+i+" extension not supported."),s}}}function H_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let S=x!==null?x.array.length:g.array.length/3-1,C=g.count>=65535?Xr:Wr,y=new C(Math.ceil(S/3)*6,1),w=y.array;if(x!==null){let _=x.array;m=x.version;for(let T=0,B=0;T<S;T+=3){let U=_[T+0],D=_[T+1],H=_[T+2];w[B++]=U,w[B++]=D,w[B++]=D,w[B++]=H,w[B++]=H,w[B++]=U}}else{m=g.version;for(let _=0,T=0;_<S;_+=3){let B=_+0,U=_+1,D=_+2;w[T++]=B,w[T++]=U,w[T++]=U,w[T++]=D,w[T++]=D,w[T++]=B}}y.version=m;let P=r.get(p);P&&t.remove(P),r.set(p,y)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function G_(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function V_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function W_(n,t,e){let i=new WeakMap,s=new Re;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let B=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",B)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;f===!0&&(C=1),p===!0&&(C=2),x===!0&&(C=3);let y=o.attributes.position.count*C,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let P=new Float32Array(y*w*4*u),_=new Vr(P,y,w,u);_.type=Yn,_.needsUpdate=!0;let T=C*4;for(let U=0;U<u;U++){let D=g[U],H=m[U],M=S[U],v=y*w*4*U;for(let b=0;b<D.count;b++){let I=b*T;f===!0&&(s.fromBufferAttribute(D,b),P[v+I+0]=s.x,P[v+I+1]=s.y,P[v+I+2]=s.z,P[v+I+3]=0),p===!0&&(s.fromBufferAttribute(H,b),P[v+I+4]=s.x,P[v+I+5]=s.y,P[v+I+6]=s.z,P[v+I+7]=0),x===!0&&(s.fromBufferAttribute(M,b),P[v+I+8]=s.x,P[v+I+9]=s.y,P[v+I+10]=s.z,P[v+I+11]=M.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Et(y,w)},i.set(o,d),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function X_(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var q_={[fh]:"LINEAR_TONE_MAPPING",[ph]:"REINHARD_TONE_MAPPING",[mh]:"CINEON_TONE_MAPPING",[ga]:"ACES_FILMIC_TONE_MAPPING",[xh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[gh]:"CUSTOM_TONE_MAPPING"};function $_(n,t,e,i,s,r){let a=new gn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Le;h.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pe([0,2,0,0,2,0],2));let u=new Wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new be(h,u),f=new da(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,S=null,C=[],y=!1;this.setSize=function(w,P){a.setSize(w,P),o!==null&&o.setSize(w,P),c!==null&&c.setSize(w,P);for(let _=0;_<C.length;_++){let T=C[_];T.setSize&&T.setSize(w,P)}},this.setEffects=function(w){C=w,y=C.length>0&&C[0].isRenderPass===!0;let P=a.width,_=a.height;C.length>0&&o===null&&(o=new gn(P,_,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),c=new gn(P,_,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&C.some(B=>B.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new Si(P,_),r===!0&&(l.format=Ti,l.type=fs)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let B=0;B<C.length;B++){let U=C[B];U.setSize&&U.setSize(P,_),T&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(w,P){if(g||w.toneMapping===ri&&C.length===0)return!1;if(S=P,P!==null){let _=P.width,T=P.height;(a.width!==_||a.height!==T)&&this.setSize(_,T)}return y===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=ri,!0},this.hasRenderPass=function(){return y},this.end=function(w,P){w.toneMapping=m,g=!0;let _=a,T=o;for(let B=0;B<C.length;B++){let U=C[B];U.enabled!==!1&&(U.render(w,T,_,P),U.needsSwap!==!1&&(_=T,T=T===o?c:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},fe.getTransfer(p)===we&&(u.defines.SRGB_TRANSFER="");let B=q_[x];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(S),w.render(d,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var kf=new un,zf=new Si(1,1),Hf=new Zr(1),Gf=new Vr,Vf=new Lo,Wf=new Yr,_f=[],vf=[],yf=new Float32Array(16),Mf=new Float32Array(9),bf=new Float32Array(4);function dr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Kl(n,t){let e=vf[t];e===void 0&&(e=new Int32Array(t),vf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Y_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function J_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function K_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function j_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;bf.set(i),n.uniformMatrix2fv(this.addr,!1,bf),qe(e,i)}}function Q_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Mf.set(i),n.uniformMatrix3fv(this.addr,!1,Mf),qe(e,i)}}function tv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;yf.set(i),n.uniformMatrix4fv(this.addr,!1,yf),qe(e,i)}}function ev(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function rv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function jl(n){return n.version===0&&(n.compareFunction=Ch,n.needsUpdate=!0),n}function cv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=jl(zf):r=kf,e.setTexture2D(t||r,s)}function hv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Vf,s)}function uv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=jl(Hf):r=Wf,e.setTextureCube(t||r,s)}function dv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Gf,s)}function fv(n){switch(n){case 5126:return Y_;case 35664:return Z_;case 35665:return J_;case 35666:return K_;case 35674:return j_;case 35675:return Q_;case 35676:return tv;case 5124:case 35670:return ev;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return av;case 36295:return ov;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return dv}}function pv(n,t){n.uniform1fv(this.addr,t)}function mv(n,t){let e=dr(t,this.size,2);n.uniform2fv(this.addr,e)}function gv(n,t){let e=dr(t,this.size,3);n.uniform3fv(this.addr,e)}function xv(n,t){let e=dr(t,this.size,4);n.uniform4fv(this.addr,e)}function _v(n,t){let e=dr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function vv(n,t){let e=dr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function yv(n,t){let e=dr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Mv(n,t){n.uniform1iv(this.addr,t)}function bv(n,t){n.uniform2iv(this.addr,t)}function Sv(n,t){n.uniform3iv(this.addr,t)}function wv(n,t){n.uniform4iv(this.addr,t)}function Ev(n,t){n.uniform1uiv(this.addr,t)}function Tv(n,t){n.uniform2uiv(this.addr,t)}function Av(n,t){n.uniform3uiv(this.addr,t)}function Rv(n,t){n.uniform4uiv(this.addr,t)}function Cv(n,t,e){let i=this.cache,s=t.length,r=Kl(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=jl(zf):a=kf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Pv(n,t,e){let i=this.cache,s=t.length,r=Kl(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vf,r[a])}function Iv(n,t,e){let i=this.cache,s=t.length,r=Kl(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=jl(Hf):a=Wf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Lv(n,t,e){let i=this.cache,s=t.length,r=Kl(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gf,r[a])}function Dv(n){switch(n){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return xv;case 35674:return _v;case 35675:return vv;case 35676:return yv;case 5124:case 35670:return Mv;case 35667:case 35671:return bv;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return Ev;case 36294:return Tv;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Lv}}var Yh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fv(e.type)}},Zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dv(e.type)}},Jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},qh=/(\w+)(\])?(\[|\.)?/g;function Sf(n,t){n.seq.push(t),n.map[t.id]=t}function Nv(n,t,e){let i=n.name,s=i.length;for(qh.lastIndex=0;;){let r=qh.exec(i),a=qh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Sf(e,l===void 0?new Yh(o,n,t):new Zh(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Jh(o),Sf(e,u)),e=u}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Nv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function wf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Uv=37297,Fv=0;function Ov(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ef=new se;function Bv(n){fe._getMatrix(Ef,fe.workingColorSpace,n);let t=`mat3( ${Ef.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case Hr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ov(n.getShaderSource(t),o)}else return r}function kv(n,t){let e=Bv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zv={[fh]:"Linear",[ph]:"Reinhard",[mh]:"Cineon",[ga]:"ACESFilmic",[xh]:"AgX",[_h]:"Neutral",[gh]:"Custom"};function Hv(n,t){let e=zv[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zl=new z;function Gv(){fe.getLuminanceCoefficients(Zl);let n=Zl.x.toFixed(4),t=Zl.y.toFixed(4),e=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function Wv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Xv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ea(n){return n!==""}function Af(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(n){return n.replace(qv,$v)}function $v(n,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kh(e)}var Yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(n){return n.replace(Yv,Zv)}function Zv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Jv={[cs]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function Kv(n){return Jv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jv={[lr]:"ENVMAP_MODE_REFRACTION"};function Qv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":jv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ty={[dh]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function ey(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ty[n.combine]||"ENVMAP_BLENDING_NONE"}function ny(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Kv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qv(e),u=ey(e),d=Vv(e),f=Wv(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ea).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ea).join(`
`),g.length>0&&(g+=`
`)):(x=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),g=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?ce.tonemapping_pars_fragment:"",e.toneMapping!==ri?Hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,kv("linearToOutputTexel",e.outputColorSpace),Gv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Kh(a),a=Af(a,e),a=Rf(a,e),o=Kh(o),o=Af(o,e),o=Rf(o,e),a=Cf(a),o=Cf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=m+x+a,C=m+g+o,y=wf(s,s.VERTEX_SHADER,S),w=wf(s,s.FRAGMENT_SHADER,C);s.attachShader(p,y),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function P(U){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",H=s.getShaderInfoLog(y)||"",M=s.getShaderInfoLog(w)||"",v=D.trim(),b=H.trim(),I=M.trim(),L=!0,N=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,w);else{let O=Tf(s,y,"vertex"),k=Tf(s,w,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+v+`
`+O+`
`+k)}else v!==""?Kt("WebGLProgram: Program Info Log:",v):(b===""||I==="")&&(N=!1);N&&(U.diagnostics={runnable:L,programLog:v,vertexShader:{log:b,prefix:x},fragmentShader:{log:I,prefix:g}})}s.deleteShader(y),s.deleteShader(w),_=new hr(s,p),T=Xv(s,p)}let _;this.getUniforms=function(){return _===void 0&&P(this),_};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,Uv)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var iy=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qh(t),e.set(t,i)),i}},Qh=class{constructor(t){this.id=iy++,this.code=t,this.usedTimes=0}};function sy(n){return n===Yi||n===ba||n===Sa}function ry(n,t,e,i,s,r){let a=new $s,o=new jh,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,T,B,U,D,H){let M=U.fog,v=D.geometry,b=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,L=t.get(_.envMap||b,I),N=d[_.type],O=i.precision;_.precision!==null&&(O=i.getMaxPrecision(_.precision),O!==_.precision&&Kt("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));let k=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,V=k!==void 0?k.length:0,X=0;v.morphAttributes.position!==void 0&&(X=1),v.morphAttributes.normal!==void 0&&(X=2),v.morphAttributes.color!==void 0&&(X=3);let Q,W,it,at;if(N){let Tt=oi[N];Q=Tt.vertexShader,W=Tt.fragmentShader}else{Q=_.vertexShader,W=_.fragmentShader;let Tt=o.getVertexShaderStage(_),ne=o.getFragmentShaderStage(_);o.update(_,Tt,ne),it=Tt.id,at=ne.id}let vt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),rt=D.isInstancedMesh===!0,xt=D.isBatchedMesh===!0,St=!!_.map,K=!!_.matcap,j=!!L,Z=j&&L.isPMREMTexture===!0,lt=!!_.aoMap,ht=!!_.lightMap,At=!!_.bumpMap&&_.wireframe===!1,_t=!!_.normalMap,Bt=!!_.displacementMap,kt=!!_.emissiveMap,qt=!!_.metalnessMap,zt=!!_.roughnessMap,ie=_.anisotropy>0,q=_.clearcoat>0,ve=_.diffuseRoughness>0,ae=_.dispersion>0,xe=_.retroreflectivity>0,Pt=_.iridescence>0,Te=_.sheen>0,Zt=_.transmission>0,Qt=ie&&!!_.anisotropyMap,F=q&&!!_.clearcoatMap,E=q&&!!_.clearcoatNormalMap,tt=q&&!!_.clearcoatRoughnessMap,wt=ve&&!!_.diffuseRoughnessMap,Mt=Pt&&!!_.iridescenceMap,Rt=Pt&&!!_.iridescenceThicknessMap,It=Te&&!!_.sheenColorMap,ft=Te&&!!_.sheenRoughnessMap,gt=!!_.specularMap,G=!!_.specularColorMap,R=!!_.specularIntensityMap,J=Zt&&!!_.transmissionMap,$=Zt&&!!_.thicknessMap,pt=!!_.gradientMap,ut=!!_.alphaMap,bt=_.alphaTest>0,Lt=!!_.alphaHash,Gt=!!_.extensions,mt=ri;_.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(mt=n.toneMapping);let Ft=Z?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,$t={shaderID:N,shaderType:_.type,shaderName:_.name,vertexShader:Q,fragmentShader:W,defines:_.defines,customVertexShaderID:it,customFragmentShaderID:at,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:xt,batchingColor:xt&&D._colorsTexture!==null,instancing:rt,instancingColor:rt&&D.instanceColor!==null,instancingMorph:rt&&D.morphTexture!==null,outputColorSpace:vt===null?n.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:St,matcap:K,envMap:j,envMapMode:j&&L.mapping,envMapPMREM:Z,envMapMaxLod:Z?Ft.length-1:null,envMapSize:Z?Ft[0].width:null,aoMap:lt,lightMap:ht,bumpMap:At,normalMap:_t,displacementMap:Bt,emissiveMap:kt,normalMapObjectSpace:_t&&_.normalMapType===Yd,normalMapTangentSpace:_t&&_.normalMapType===ql,packedNormalMap:_t&&_.normalMapType===ql&&sy(_.normalMap.format),metalnessMap:qt,roughnessMap:zt,anisotropy:ie,anisotropyMap:Qt,clearcoat:q,clearcoatMap:F,clearcoatNormalMap:E,clearcoatRoughnessMap:tt,diffuseRoughness:ve,diffuseRoughnessMap:wt,dispersion:ae,retroreflection:xe,iridescence:Pt,iridescenceMap:Mt,iridescenceThicknessMap:Rt,sheen:Te,sheenColorMap:It,sheenRoughnessMap:ft,specularMap:gt,specularColorMap:G,specularIntensityMap:R,transmission:Zt,transmissionMap:J,thicknessMap:$,gradientMap:pt,opaque:_.transparent===!1&&_.blending===$i&&_.alphaToCoverage===!1,alphaMap:ut,alphaTest:bt,alphaHash:Lt,combine:_.combine,mapUv:St&&f(_.map.channel),aoMapUv:lt&&f(_.aoMap.channel),lightMapUv:ht&&f(_.lightMap.channel),bumpMapUv:At&&f(_.bumpMap.channel),normalMapUv:_t&&f(_.normalMap.channel),displacementMapUv:Bt&&f(_.displacementMap.channel),emissiveMapUv:kt&&f(_.emissiveMap.channel),metalnessMapUv:qt&&f(_.metalnessMap.channel),roughnessMapUv:zt&&f(_.roughnessMap.channel),anisotropyMapUv:Qt&&f(_.anisotropyMap.channel),clearcoatMapUv:F&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Mt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:It&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ft&&f(_.sheenRoughnessMap.channel),specularMapUv:gt&&f(_.specularMap.channel),specularColorMapUv:G&&f(_.specularColorMap.channel),specularIntensityMapUv:R&&f(_.specularIntensityMap.channel),transmissionMapUv:J&&f(_.transmissionMap.channel),thicknessMapUv:$&&f(_.thicknessMap.channel),alphaMapUv:ut&&f(_.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(_t||ie),vertexNormals:!!v.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!v.attributes.uv&&(St||ut),fog:!!M,useFog:_.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||v.attributes.normal===void 0&&_t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:X,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:H.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,decodeVideoTexture:St&&_.map.isVideoTexture===!0&&fe.getTransfer(_.map.colorSpace)===we,decodeVideoTextureEmissive:kt&&_.emissiveMap.isVideoTexture===!0&&fe.getTransfer(_.emissiveMap.colorSpace)===we,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ln,flipSided:_.side===rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Gt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&_.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let B in _.defines)T.push(B),T.push(_.defines[B]);return _.isRawShaderMaterial===!1&&(g(T,_),m(T,_),T.push(n.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let T=d[_.type],B;if(T){let U=oi[T];B=ms.clone(U.uniforms)}else B=_.uniforms;return B}function C(_,T){let B=h.get(T);return B!==void 0?++B.usedTimes:(B=new ny(n,T,_,s),l.push(B),h.set(T,B)),B}function y(_){if(--_.usedTimes===0){let T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function P(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:S,acquireProgram:C,releaseProgram:y,releaseShaderCache:w,programs:l,dispose:P}}function ay(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function oy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function If(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Lf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let S=n[t];return S===void 0?(S={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},n[t]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=p,S.materialVariant=a(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=g,S.group=m),t++,S}function c(d,f,p,x,g,m,S){S.reversedDepth===!0&&(g=-g);let C=o(d,f,p,x,g,m);p.transmission>0?i.push(C):p.transparent===!0?s.push(C):e.push(C)}function l(d,f,p,x,g,m){let S=o(d,f,p,x,g,m);p.transmission>0?i.unshift(S):p.transparent===!0?s.unshift(S):e.unshift(S)}function h(d,f){e.length>1&&e.sort(d||oy),i.length>1&&i.sort(f||If),s.length>1&&s.sort(f||If)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function ly(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Lf,n.set(i,[a])):s>=r.length?(a=new Lf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function cy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new te};break;case"SpotLight":e={position:new z,direction:new z,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function hy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var uy=0;function dy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fy(n){let t=new cy,e=hy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let s=new z,r=new ye,a=new ye;function o(l){let h=0,u=0,d=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,S=0,C=0,y=0,w=0,P=0,_=0,T=0,B=0,U=0;l.sort(dy);for(let H=0,M=l.length;H<M;H++){let v=l[H],b=v.color,I=v.intensity,L=v.distance,N=null;if(v.shadow&&v.shadow.map&&(v.shadow.map.texture.format===Yi?N=v.shadow.map.texture:N=v.shadow.map.depthTexture||v.shadow.map.texture),v.isAmbientLight)h+=b.r*I,u+=b.g*I,d+=b.b*I;else if(v.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(v.sh.coefficients[O],I);U++}else if(v.isSunLight){let O=t.get(v);if(O.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let k=v.shadow,V=e.get(v);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[p]=V,i.sunShadowMap[p]=N;let X=k.getViewportCount();for(let Q=0;Q<X;Q++)i.sunShadowMatrix[x+Q]=k.getMatrix(Q),i.sunShadowCascade[x+Q]=k._cascadeData[Q];x+=X,p++}i.sun[f]=O,f++}else if(v.isDirectionalLight){let O=t.get(v);if(O.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let k=v.shadow,V=e.get(v);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize=k.mapSize,i.directionalShadow[g]=V,i.directionalShadowMap[g]=N,i.directionalShadowMatrix[g]=v.shadow.matrix,w++}i.directional[g]=O,g++}else if(v.isSpotLight){let O=t.get(v);O.position.setFromMatrixPosition(v.matrixWorld),O.color.copy(b).multiplyScalar(I),O.distance=L,O.coneCos=Math.cos(v.angle),O.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),O.decay=v.decay,i.spot[S]=O;let k=v.shadow;if(v.map&&(i.spotLightMap[T]=v.map,T++,k.updateMatrices(v),v.castShadow&&B++),i.spotLightMatrix[S]=k.matrix,v.castShadow){let V=e.get(v);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize=k.mapSize,i.spotShadow[S]=V,i.spotShadowMap[S]=N,_++}S++}else if(v.isRectAreaLight){let O=t.get(v);O.color.copy(b).multiplyScalar(I),O.halfWidth.set(v.width*.5,0,0),O.halfHeight.set(0,v.height*.5,0),i.rectArea[C]=O,C++}else if(v.isPointLight){let O=t.get(v);if(O.color.copy(v.color).multiplyScalar(v.intensity),O.distance=v.distance,O.decay=v.decay,v.castShadow){let k=v.shadow,V=e.get(v);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize=k.mapSize,V.shadowCameraNear=k.camera.near,V.shadowCameraFar=k.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=N,i.pointShadowMatrix[m]=v.shadow.matrix,P++}i.point[m]=O,m++}else if(v.isHemisphereLight){let O=t.get(v);O.skyColor.copy(v.color).multiplyScalar(I),O.groundColor.copy(v.groundColor).multiplyScalar(I),i.hemi[y]=O,y++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ot.LTC_FLOAT_1,i.rectAreaLTC2=Ot.LTC_FLOAT_2):(i.rectAreaLTC1=Ot.LTC_HALF_1,i.rectAreaLTC2=Ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==S||D.rectAreaLength!==C||D.hemiLength!==y||D.numSunShadows!==p||D.numDirectionalShadows!==w||D.numPointShadows!==P||D.numSpotShadows!==_||D.numSpotMaps!==T||D.numLightProbes!==U)&&(i.sun.length=f,i.directional.length=g,i.spot.length=S,i.rectArea.length=C,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-B,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=U,D.sunLength=f,D.directionalLength=g,D.pointLength=m,D.spotLength=S,D.rectAreaLength=C,D.hemiLength=y,D.numSunShadows=p,D.numDirectionalShadows=w,D.numPointShadows=P,D.numSpotShadows=_,D.numSpotMaps=T,D.numLightProbes=U,i.version=uy++)}function c(l,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let S=0,C=l.length;S<C;S++){let y=l[S];if(y.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(y.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function Df(n){let t=new fy(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function py(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Df(n),t.set(s,[o])):r>=a.length?(o=new Df(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var my=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gy=`uniform sampler2D shadow_pass;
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
}`,xy=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],_y=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Nf=new ye,wa=new z,$h=new z;function vy(n,t,e){let i=new zi,s=new Et,r=new Et,a=new Re,o=new Xo,c=new qo,l={},h=e.maxTextureSize,u={[si]:rn,[rn]:si,[Ln]:Ln},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:my,fragmentShader:gy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Le;p.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new be(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cs;let m=this.type;this.render=function(P,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;this.type===Ed&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cs);let B=n.getRenderTarget(),U=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),H=n.state;H.setBlending(hs),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let M=m!==this.type;M&&_.traverse(function(v){v.material&&(Array.isArray(v.material)?v.material.forEach(b=>b.needsUpdate=!0):v.material.needsUpdate=!0)});for(let v=0,b=P.length;v<b;v++){let I=P[v],L=I.shadow;if(L===void 0){Kt("WebGLShadowMap:",I,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let N=L.getFrameExtents();s.multiply(N),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,L.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=O,L.map===null||M===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===or){if(I.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new gn(s.x,s.y,{format:Yi,type:Dn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),L.map.texture.name=I.name+".shadowMap",L.map.depthTexture=new Si(s.x,s.y,Yn),L.map.depthTexture.name=I.name+".shadowMapDepth",L.map.depthTexture.format=vi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Je,L.map.depthTexture.magFilter=Je}else I.isPointLight?(L.map=new Ta(s.x),L.map.depthTexture=new Zr(s.x,$n)):(L.map=new gn(s.x,s.y),L.map.depthTexture=new Si(s.x,s.y,$n)),L.map.depthTexture.name=I.name+".shadowMap",L.map.depthTexture.format=vi,this.type===cs?(L.map.depthTexture.compareFunction=O?Rh:Ah,L.map.depthTexture.minFilter=mn,L.map.depthTexture.magFilter=mn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Je,L.map.depthTexture.magFilter=Je);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let k=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();I.isPointLight!==!0&&L.updateMatrices(I,T);let V=L.camera.layers.mask&4294967294?L.camera.layers:T.layers;for(let X=0;X<k;X++){let Q=L.getCamera(X);if(I.isPointLight){let W=L.camera,it=L.matrix,at=I.distance||W.far;at!==W.far&&(W.far=at,W.updateProjectionMatrix()),wa.setFromMatrixPosition(I.matrixWorld),W.position.copy(wa),$h.copy(W.position),$h.add(xy[X]),W.up.copy(_y[X]),W.lookAt($h),W.updateMatrixWorld(),it.makeTranslation(-wa.x,-wa.y,-wa.z),Nf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Nf,W.coordinateSystem,W.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,X),n.clear();else{X===0&&(n.setRenderTarget(L.map),n.clear());let W=L.getViewport(X);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),H.viewport(a)}i=L.getFrustum(X),y(_,T,Q,I,V,this.type)}L.isPointLightShadow!==!0&&this.type===or&&S(L,T),L.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(B,U,D)};function S(P,_){let T=t.update(x);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null?P.mapPass=new gn(s.x,s.y,{format:Yi,type:Dn}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),d.uniforms.shadow_pass.value=P.map.depthTexture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(_,null,T,d,x,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(_,null,T,f,x,null)}function C(P,_,T,B){let U=null,D=T.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(D!==void 0)U=D;else if(U=T.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=U.uuid,M=_.uuid,v=l[H];v===void 0&&(v={},l[H]=v);let b=v[M];b===void 0&&(b=U.clone(),v[M]=b,_.addEventListener("dispose",w)),U=b}if(U.visible=_.visible,U.wireframe=_.wireframe,B===or?U.side=_.shadowSide!==null?_.shadowSide:_.side:U.side=_.shadowSide!==null?_.shadowSide:u[_.side],U.alphaMap=_.alphaMap,U.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,U.map=_.map,U.clipShadows=_.clipShadows,U.clippingPlanes=_.clippingPlanes,U.clipIntersection=_.clipIntersection,U.displacementMap=_.displacementMap,U.displacementScale=_.displacementScale,U.displacementBias=_.displacementBias,U.wireframeLinewidth=_.wireframeLinewidth,U.linewidth=_.linewidth,T.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let H=n.properties.get(U);H.light=T}return U}function y(P,_,T,B,U,D){if(P.visible===!1)return;if(P.layers.test(U)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&D===or)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,P.matrixWorld);let v=t.update(P),b=P.material;if(Array.isArray(b)){let I=v.groups;for(let L=0,N=I.length;L<N;L++){let O=I[L],k=b[O.materialIndex];if(k&&k.visible){let V=C(P,k,B,D);P.onBeforeShadow(n,P,_,T,v,V,O),n.renderBufferDirect(T,null,v,V,P,O),P.onAfterShadow(n,P,_,T,v,V,O)}}}else if(b.visible){let I=C(P,b,B,D);P.onBeforeShadow(n,P,_,T,v,I,null),n.renderBufferDirect(T,null,v,I,P,null),P.onAfterShadow(n,P,_,T,v,I,null)}}let M=P.children;for(let v=0,b=M.length;v<b;v++)y(M[v],_,T,B,U,D)}function w(P){P.target.removeEventListener("dispose",w);for(let T in l){let B=l[T],U=P.target.uuid;U in B&&(B[U].dispose(),delete B[U])}}}function yy(n,t){function e(){let R=!1,J=new Re,$=null,pt=new Re(0,0,0,0);return{setMask:function(ut){$!==ut&&!R&&(n.colorMask(ut,ut,ut,ut),$=ut)},setLocked:function(ut){R=ut},setClear:function(ut,bt,Lt,Gt,mt){mt===!0&&(ut*=Gt,bt*=Gt,Lt*=Gt),J.set(ut,bt,Lt,Gt),pt.equals(J)===!1&&(n.clearColor(ut,bt,Lt,Gt),pt.copy(J))},reset:function(){R=!1,$=null,pt.set(-1,0,0,0)}}}function i(){let R=!1,J=!1,$=null,pt=null,ut=null;return{setReversed:function(bt){if(J!==bt){let Lt=t.get("EXT_clip_control");bt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),J=bt;let Gt=ut;ut=null,this.setClear(Gt)}},getReversed:function(){return J},setTest:function(bt){bt?yt(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(bt){$!==bt&&!R&&(n.depthMask(bt),$=bt)},setFunc:function(bt){if(J&&(bt=rf[bt]),pt!==bt){switch(bt){case Mo:n.depthFunc(n.NEVER);break;case bo:n.depthFunc(n.ALWAYS);break;case So:n.depthFunc(n.LESS);break;case Hs:n.depthFunc(n.LEQUAL);break;case wo:n.depthFunc(n.EQUAL);break;case Eo:n.depthFunc(n.GEQUAL);break;case To:n.depthFunc(n.GREATER);break;case Ao:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=bt}},setLocked:function(bt){R=bt},setClear:function(bt){ut!==bt&&(ut=bt,J&&(bt=1-bt),n.clearDepth(bt))},reset:function(){R=!1,$=null,pt=null,ut=null,J=!1}}}function s(){let R=!1,J=null,$=null,pt=null,ut=null,bt=null,Lt=null,Gt=null,mt=null;return{setTest:function(Ft){R||(Ft?yt(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(Ft){J!==Ft&&!R&&(n.stencilMask(Ft),J=Ft)},setFunc:function(Ft,$t,Tt){($!==Ft||pt!==$t||ut!==Tt)&&(n.stencilFunc(Ft,$t,Tt),$=Ft,pt=$t,ut=Tt)},setOp:function(Ft,$t,Tt){(bt!==Ft||Lt!==$t||Gt!==Tt)&&(n.stencilOp(Ft,$t,Tt),bt=Ft,Lt=$t,Gt=Tt)},setLocked:function(Ft){R=Ft},setClear:function(Ft){mt!==Ft&&(n.clearStencil(Ft),mt=Ft)},reset:function(){R=!1,J=null,$=null,pt=null,ut=null,bt=null,Lt=null,Gt=null,mt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,S=null,C=null,y=null,w=null,P=null,_=null,T=new te(0,0,0),B=0,U=!1,D=null,H=null,M=null,v=null,b=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,N=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=N>=1):O.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=N>=2);let k=null,V={},X=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),W=new Re().fromArray(X),it=new Re().fromArray(Q);function at(R,J,$,pt){let ut=new Uint8Array(4),bt=n.createTexture();n.bindTexture(R,bt),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<$;Lt++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(J+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return bt}let vt={};vt[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),vt[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),vt[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),a.setFunc(Hs),At(!1),_t(oh),yt(n.CULL_FACE),lt(hs);function yt(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function rt(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function xt(R,J){return d[R]!==J?(n.bindFramebuffer(R,J),d[R]=J,R===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=J),R===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=J),!0):!1}function St(R,J){let $=p,pt=!1;if(R){$=f.get(J),$===void 0&&($=[],f.set(J,$));let ut=R.textures;if($.length!==ut.length||$[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,Lt=ut.length;bt<Lt;bt++)$[bt]=n.COLOR_ATTACHMENT0+bt;$.length=ut.length,pt=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,pt=!0);pt&&n.drawBuffers($)}function K(R){return x!==R?(n.useProgram(R),x=R,!0):!1}let j={[us]:n.FUNC_ADD,[Ad]:n.FUNC_SUBTRACT,[Rd]:n.FUNC_REVERSE_SUBTRACT};j[Cd]=n.MIN,j[Pd]=n.MAX;let Z={[Id]:n.ZERO,[Ld]:n.ONE,[Dd]:n.SRC_COLOR,[hh]:n.SRC_ALPHA,[kd]:n.SRC_ALPHA_SATURATE,[Od]:n.DST_COLOR,[Ud]:n.DST_ALPHA,[Nd]:n.ONE_MINUS_SRC_COLOR,[uh]:n.ONE_MINUS_SRC_ALPHA,[Bd]:n.ONE_MINUS_DST_COLOR,[Fd]:n.ONE_MINUS_DST_ALPHA,[zd]:n.CONSTANT_COLOR,[Hd]:n.ONE_MINUS_CONSTANT_COLOR,[Gd]:n.CONSTANT_ALPHA,[Vd]:n.ONE_MINUS_CONSTANT_ALPHA};function lt(R,J,$,pt,ut,bt,Lt,Gt,mt,Ft){if(R===hs){g===!0&&(rt(n.BLEND),g=!1);return}if(g===!1&&(yt(n.BLEND),g=!0),R!==Td){if(R!==m||Ft!==U){if((S!==us||w!==us)&&(n.blendEquation(n.FUNC_ADD),S=us,w=us),Ft)switch(R){case $i:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wi:n.blendFunc(n.ONE,n.ONE);break;case lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ee("WebGLState: Invalid blending: ",R);break}else switch(R){case $i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case lh:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",R);break}C=null,y=null,P=null,_=null,T.set(0,0,0),B=0,m=R,U=Ft}return}ut=ut||J,bt=bt||$,Lt=Lt||pt,(J!==S||ut!==w)&&(n.blendEquationSeparate(j[J],j[ut]),S=J,w=ut),($!==C||pt!==y||bt!==P||Lt!==_)&&(n.blendFuncSeparate(Z[$],Z[pt],Z[bt],Z[Lt]),C=$,y=pt,P=bt,_=Lt),(Gt.equals(T)===!1||mt!==B)&&(n.blendColor(Gt.r,Gt.g,Gt.b,mt),T.copy(Gt),B=mt),m=R,U=!1}function ht(R,J){R.side===Ln?rt(n.CULL_FACE):yt(n.CULL_FACE);let $=R.side===rn;J&&($=!$),At($),R.blending===$i&&R.transparent===!1?lt(hs):lt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let pt=R.stencilWrite;o.setTest(pt),pt&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),kt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(R){D!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),D=R)}function _t(R){R!==Sd?(yt(n.CULL_FACE),R!==H&&(R===oh?n.cullFace(n.BACK):R===wd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),H=R}function Bt(R){R!==M&&(L&&n.lineWidth(R),M=R)}function kt(R,J,$){R?(yt(n.POLYGON_OFFSET_FILL),(v!==J||b!==$)&&(v=J,b=$,a.getReversed()&&(J=-J,$=-$),n.polygonOffset(J,$))):rt(n.POLYGON_OFFSET_FILL)}function qt(R){R?yt(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function zt(R){R===void 0&&(R=n.TEXTURE0+I-1),k!==R&&(n.activeTexture(R),k=R)}function ie(R,J,$){$===void 0&&(k===null?$=n.TEXTURE0+I-1:$=k);let pt=V[$];pt===void 0&&(pt={type:void 0,texture:void 0},V[$]=pt),(pt.type!==R||pt.texture!==J)&&(k!==$&&(n.activeTexture($),k=$),n.bindTexture(R,J||vt[R]),pt.type=R,pt.texture=J)}function q(){let R=V[k];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ve(){try{n.compressedTexImage2D(...arguments)}catch(R){ee("WebGLState:",R)}}function ae(){try{n.compressedTexImage3D(...arguments)}catch(R){ee("WebGLState:",R)}}function xe(){try{n.texSubImage2D(...arguments)}catch(R){ee("WebGLState:",R)}}function Pt(){try{n.texSubImage3D(...arguments)}catch(R){ee("WebGLState:",R)}}function Te(){try{n.compressedTexSubImage2D(...arguments)}catch(R){ee("WebGLState:",R)}}function Zt(){try{n.compressedTexSubImage3D(...arguments)}catch(R){ee("WebGLState:",R)}}function Qt(){try{n.texStorage2D(...arguments)}catch(R){ee("WebGLState:",R)}}function F(){try{n.texStorage3D(...arguments)}catch(R){ee("WebGLState:",R)}}function E(){try{n.texImage2D(...arguments)}catch(R){ee("WebGLState:",R)}}function tt(){try{n.texImage3D(...arguments)}catch(R){ee("WebGLState:",R)}}function wt(R){return u[R]!==void 0?u[R]:n.getParameter(R)}function Mt(R,J){u[R]!==J&&(n.pixelStorei(R,J),u[R]=J)}function Rt(R){W.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),W.copy(R))}function It(R){it.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),it.copy(R))}function ft(R,J){let $=l.get(J);$===void 0&&($=new WeakMap,l.set(J,$));let pt=$.get(R);pt===void 0&&(pt=n.getUniformBlockIndex(J,R.name),n.uniformBlockBinding(J,pt,pt),$.set(R,pt))}function gt(R,J,$){let ut=l.get(J).get(R);c[ut]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,ut,$),c[ut]=$)}function G(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},k=null,V={},d={},c={},f=new WeakMap,p=[],x=null,g=!1,m=null,S=null,C=null,y=null,w=null,P=null,_=null,T=new te(0,0,0),B=0,U=!1,D=null,H=null,M=null,v=null,b=null,W.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:rt,bindFramebuffer:xt,drawBuffers:St,useProgram:K,setBlending:lt,setMaterial:ht,setFlipSided:At,setCullFace:_t,setLineWidth:Bt,setPolygonOffset:kt,setScissorTest:qt,activeTexture:zt,bindTexture:ie,unbindTexture:q,compressedTexImage2D:ve,compressedTexImage3D:ae,texImage2D:E,texImage3D:tt,pixelStorei:Mt,getParameter:wt,updateUBOMapping:ft,uniformBlockBinding:gt,texStorage2D:Qt,texStorage3D:F,texSubImage2D:xe,texSubImage3D:Pt,compressedTexSubImage2D:Te,compressedTexSubImage3D:Zt,scissor:Rt,viewport:It,reset:G}}function My(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(F=>p.delete(F)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,E){return g?new OffscreenCanvas(F,E):Vs("canvas")}function S(F,E,tt){let wt=1,Mt=Qt(F);if((Mt.width>tt||Mt.height>tt)&&(wt=tt/Math.max(Mt.width,Mt.height)),wt<1)if(typeof HTMLImageElement!="undefined"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&F instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&F instanceof ImageBitmap||typeof VideoFrame!="undefined"&&F instanceof VideoFrame){let Rt=Math.floor(wt*Mt.width),It=Math.floor(wt*Mt.height);d===void 0&&(d=m(Rt,It));let ft=E?m(Rt,It):d;return ft.width=Rt,ft.height=It,ft.getContext("2d").drawImage(F,0,0,Rt,It),Kt("WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+Rt+"x"+It+")."),ft}else return"data"in F&&Kt("WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),F;return F}function C(F){return F.generateMipmaps}function y(F){n.generateMipmap(F)}function w(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(F,E,tt,wt,Mt,Rt=!1){if(F!==null){if(n[F]!==void 0)return n[F];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let It;wt&&(It=t.get("EXT_texture_norm16"),It||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=E;if(E===n.RED&&(tt===n.FLOAT&&(ft=n.R32F),tt===n.HALF_FLOAT&&(ft=n.R16F),tt===n.UNSIGNED_BYTE&&(ft=n.R8),tt===n.UNSIGNED_SHORT&&It&&(ft=It.R16_EXT),tt===n.SHORT&&It&&(ft=It.R16_SNORM_EXT)),E===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ft=n.R8UI),tt===n.UNSIGNED_SHORT&&(ft=n.R16UI),tt===n.UNSIGNED_INT&&(ft=n.R32UI),tt===n.BYTE&&(ft=n.R8I),tt===n.SHORT&&(ft=n.R16I),tt===n.INT&&(ft=n.R32I)),E===n.RG&&(tt===n.FLOAT&&(ft=n.RG32F),tt===n.HALF_FLOAT&&(ft=n.RG16F),tt===n.UNSIGNED_BYTE&&(ft=n.RG8),tt===n.UNSIGNED_SHORT&&It&&(ft=It.RG16_EXT),tt===n.SHORT&&It&&(ft=It.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ft=n.RG8UI),tt===n.UNSIGNED_SHORT&&(ft=n.RG16UI),tt===n.UNSIGNED_INT&&(ft=n.RG32UI),tt===n.BYTE&&(ft=n.RG8I),tt===n.SHORT&&(ft=n.RG16I),tt===n.INT&&(ft=n.RG32I)),E===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ft=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(ft=n.RGB16UI),tt===n.UNSIGNED_INT&&(ft=n.RGB32UI),tt===n.BYTE&&(ft=n.RGB8I),tt===n.SHORT&&(ft=n.RGB16I),tt===n.INT&&(ft=n.RGB32I)),E===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(ft=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(ft=n.RGBA16UI),tt===n.UNSIGNED_INT&&(ft=n.RGBA32UI),tt===n.BYTE&&(ft=n.RGBA8I),tt===n.SHORT&&(ft=n.RGBA16I),tt===n.INT&&(ft=n.RGBA32I)),E===n.RGB&&(tt===n.UNSIGNED_SHORT&&It&&(ft=It.RGB16_EXT),tt===n.SHORT&&It&&(ft=It.RGB16_SNORM_EXT),tt===n.UNSIGNED_INT_5_9_9_9_REV&&(ft=n.RGB9_E5),tt===n.UNSIGNED_INT_10F_11F_11F_REV&&(ft=n.R11F_G11F_B10F)),E===n.RGBA){let gt=Rt?Hr:fe.getTransfer(Mt);tt===n.FLOAT&&(ft=n.RGBA32F),tt===n.HALF_FLOAT&&(ft=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(ft=gt===we?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT&&It&&(ft=It.RGBA16_EXT),tt===n.SHORT&&It&&(ft=It.RGBA16_SNORM_EXT),tt===n.UNSIGNED_SHORT_4_4_4_4&&(ft=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(ft=n.RGB5_A1)}return(ft===n.R16F||ft===n.R32F||ft===n.RG16F||ft===n.RG32F||ft===n.RGBA16F||ft===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function _(F,E){let tt;return F?E===null||E===$n||E===fs?tt=n.DEPTH24_STENCIL8:E===Yn?tt=n.DEPTH32F_STENCIL8:E===cr&&(tt=n.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$n||E===fs?tt=n.DEPTH_COMPONENT24:E===Yn?tt=n.DEPTH_COMPONENT32F:E===cr&&(tt=n.DEPTH_COMPONENT16),tt}function T(F,E){return C(F)===!0||F.isFramebufferTexture&&F.minFilter!==Je&&F.minFilter!==mn?Math.log2(Math.max(E.width,E.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?E.mipmaps.length:1}function B(F){let E=new WeakRef(F);i.get(F).__ref=E,p.add(E),x.register(F,E,E)}function U(F){let E=i.get(F).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function D(F){M(F.target)}function H(F){v(F.target)}function M(F){F.removeEventListener("dispose",D),U(F),I(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function v(F){F.removeEventListener("dispose",H),U(F),N(F)}function b(){for(let F of p){let E=F.deref();E!==void 0&&(E.isRenderTarget===!0?v(E):M(E))}p.clear(),u.clear()}function I(F){let E=i.get(F);if(E.__webglInit===void 0)return;let tt=F.source,wt=f.get(tt);if(wt){let Mt=wt[E.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&L(F),Object.keys(wt).length===0&&f.delete(tt)}i.remove(F)}function L(F){let E=i.get(F);n.deleteTexture(E.__webglTexture);let tt=F.source,wt=f.get(tt);delete wt[E.__cacheKey],a.memory.textures--}function N(F){let E=i.get(F);E.__depthDisposeCallback&&E.__depthDisposeCallback();let tt=F.depthTexture;if(tt&&tt.renderTarget===F&&M(tt),F.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(E.__webglFramebuffer[Mt]))for(let Rt=0;Rt<E.__webglFramebuffer[Mt].length;Rt++)n.deleteFramebuffer(E.__webglFramebuffer[Mt][Rt]);else n.deleteFramebuffer(E.__webglFramebuffer[Mt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Mt])}else{if(Array.isArray(E.__webglFramebuffer))for(let Mt=0;Mt<E.__webglFramebuffer.length;Mt++)n.deleteFramebuffer(E.__webglFramebuffer[Mt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Mt=0;Mt<E.__webglColorRenderbuffer.length;Mt++)E.__webglColorRenderbuffer[Mt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Mt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let wt=F.textures;for(let Mt=0,Rt=wt.length;Mt<Rt;Mt++){let It=i.get(wt[Mt]);It.__webglTexture&&(n.deleteTexture(It.__webglTexture),a.memory.textures--),i.remove(wt[Mt])}i.remove(F)}let O=0;function k(){O=0}function V(){return O}function X(F){O=F}function Q(){let F=O;return F>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,F}function W(F){let E=[];return E.push(F.wrapS),E.push(F.wrapT),E.push(F.wrapR||0),E.push(F.magFilter),E.push(F.minFilter),E.push(F.anisotropy),E.push(F.internalFormat),E.push(F.format),E.push(F.type),E.push(F.generateMipmaps),E.push(F.mipmapsAutoUpdate),E.push(F.premultiplyAlpha),E.push(F.flipY),E.push(F.unpackAlignment),E.push(F.colorSpace),E.join()}function it(F,E){let tt=i.get(F);if(F.isVideoTexture&&Te(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&tt.__version!==F.version){let wt=F.image;if(wt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(tt,F,E);return}}else F.isExternalTexture&&(tt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+E)}function at(F,E){let tt=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&tt.__version!==F.version){ht(tt,F,E);return}else F.isExternalTexture&&(tt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+E)}function vt(F,E){let tt=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&tt.__version!==F.version){ht(tt,F,E);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+E)}function yt(F,E){let tt=i.get(F);if(F.version>0&&tt.__version!==F.version){At(tt,F,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+E)}let rt={[_i]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[Ro]:n.MIRRORED_REPEAT},xt={[Je]:n.NEAREST,[qd]:n.NEAREST_MIPMAP_NEAREST,[xa]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[cl]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},St={[Jd]:n.NEVER,[Ch]:n.ALWAYS,[Kd]:n.LESS,[Ah]:n.LEQUAL,[jd]:n.EQUAL,[Rh]:n.GEQUAL,[Qd]:n.GREATER,[tf]:n.NOTEQUAL};function K(F,E){if(E.type===Yn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===mn||E.magFilter===cl||E.magFilter===xa||E.magFilter===Ei||E.minFilter===mn||E.minFilter===cl||E.minFilter===xa||E.minFilter===Ei)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,rt[E.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,rt[E.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,rt[E.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,xt[E.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,xt[E.minFilter]),E.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,St[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Je||E.minFilter!==xa&&E.minFilter!==Ei||E.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function j(F,E){let tt=!1;F.__webglInit===void 0&&(F.__webglInit=!0,E.addEventListener("dispose",D),B(E));let wt=E.source,Mt=f.get(wt);Mt===void 0&&(Mt={},f.set(wt,Mt));let Rt=W(E);if(Rt!==F.__cacheKey){Mt[Rt]===void 0&&(Mt[Rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,tt=!0),Mt[Rt].usedTimes++;let It=Mt[F.__cacheKey];It!==void 0&&(Mt[F.__cacheKey].usedTimes--,It.usedTimes===0&&L(E)),F.__cacheKey=Rt,F.__webglTexture=Mt[Rt].texture}return tt}function Z(F,E,tt){return Math.floor(Math.floor(F/tt)/E)}function lt(F,E,tt,wt){let Rt=F.updateRanges;if(Rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,tt,wt,E.data);else{Rt.sort((R,J)=>R.start-J.start);let It=0;for(let R=1;R<Rt.length;R++){let J=Rt[It],$=Rt[R],pt=J.start+J.count,ut=Z($.start,E.width,4),bt=Z(J.start,E.width,4);$.start<=pt+1&&ut===bt&&Z($.start+$.count-1,E.width,4)===ut?J.count=Math.max(J.count,$.start+$.count-J.start):(++It,Rt[It]=$)}Rt.length=It+1;let ft=e.getParameter(n.UNPACK_ROW_LENGTH),gt=e.getParameter(n.UNPACK_SKIP_PIXELS),G=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let R=0,J=Rt.length;R<J;R++){let $=Rt[R],pt=Math.floor($.start/4),ut=Math.ceil($.count/4),bt=pt%E.width,Lt=Math.floor(pt/E.width),Gt=ut,mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(n.TEXTURE_2D,0,bt,Lt,Gt,mt,tt,wt,E.data)}F.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ft),e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,G)}}function ht(F,E,tt){let wt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(wt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(wt=n.TEXTURE_3D);let Mt=j(F,E),Rt=E.source;e.bindTexture(wt,F.__webglTexture,n.TEXTURE0+tt);let It=i.get(Rt);if(Rt.version!==It.__version||Mt===!0){if(e.activeTexture(n.TEXTURE0+tt),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){let mt=fe.getPrimaries(fe.workingColorSpace),Ft=E.colorSpace===Jn?null:fe.getPrimaries(E.colorSpace),$t=E.colorSpace===Jn||mt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let gt=S(E.image,!1,s.maxTextureSize);gt=Zt(E,gt);let G=r.convert(E.format,E.colorSpace),R=r.convert(E.type),J=P(E.internalFormat,G,R,E.normalized,E.colorSpace,E.isVideoTexture);K(wt,E);let $,pt=E.mipmaps,ut=E.isVideoTexture!==!0,bt=It.__version===void 0||Mt===!0,Lt=Rt.dataReady,Gt=T(E,gt);if(E.isDepthTexture)J=_(E.format===Ti,E.type),bt&&(ut?e.texStorage2D(n.TEXTURE_2D,1,J,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,J,gt.width,gt.height,0,G,R,null));else if(E.isDataTexture)if(pt.length>0){ut&&bt&&e.texStorage2D(n.TEXTURE_2D,Gt,J,pt[0].width,pt[0].height);for(let mt=0,Ft=pt.length;mt<Ft;mt++)$=pt[mt],ut?Lt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,$.width,$.height,G,R,$.data):e.texImage2D(n.TEXTURE_2D,mt,J,$.width,$.height,0,G,R,$.data);E.generateMipmaps=!1}else ut?(bt&&e.texStorage2D(n.TEXTURE_2D,Gt,J,gt.width,gt.height),Lt&&lt(E,gt,G,R)):e.texImage2D(n.TEXTURE_2D,0,J,gt.width,gt.height,0,G,R,gt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ut&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,J,pt[0].width,pt[0].height,gt.depth);for(let mt=0,Ft=pt.length;mt<Ft;mt++)if($=pt[mt],E.format!==Zn)if(G!==null)if(ut){if(Lt)if(E.layerUpdates.size>0){let $t=zh($.width,$.height,E.format,E.type);for(let Tt of E.layerUpdates){let ne=$.data.subarray(Tt*$t/$.data.BYTES_PER_ELEMENT,(Tt+1)*$t/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,Tt,$.width,$.height,1,G,ne)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,$.width,$.height,gt.depth,G,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,J,$.width,$.height,gt.depth,0,$.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Lt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,$.width,$.height,gt.depth,G,R,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,J,$.width,$.height,gt.depth,0,G,R,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ut&&bt&&e.texStorage2D(n.TEXTURE_2D,Gt,J,pt[0].width,pt[0].height);for(let mt=0,Ft=pt.length;mt<Ft;mt++)$=pt[mt],E.format!==Zn?G!==null?ut?Lt&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,$.width,$.height,G,$.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,J,$.width,$.height,0,$.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Lt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,$.width,$.height,G,R,$.data):e.texImage2D(n.TEXTURE_2D,mt,J,$.width,$.height,0,G,R,$.data)}else if(E.isDataArrayTexture)if(ut){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,J,gt.width,gt.height,gt.depth),Lt)if(E.layerUpdates.size>0){let mt=zh(gt.width,gt.height,E.format,E.type);for(let Ft of E.layerUpdates){let $t=gt.data.subarray(Ft*mt/gt.data.BYTES_PER_ELEMENT,(Ft+1)*mt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ft,gt.width,gt.height,1,G,R,$t)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,G,R,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,J,gt.width,gt.height,gt.depth,0,G,R,gt.data);else if(E.isData3DTexture)ut?(bt&&e.texStorage3D(n.TEXTURE_3D,Gt,J,gt.width,gt.height,gt.depth),Lt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,G,R,gt.data)):e.texImage3D(n.TEXTURE_3D,0,J,gt.width,gt.height,gt.depth,0,G,R,gt.data);else if(E.isFramebufferTexture){if(bt)if(ut)e.texStorage2D(n.TEXTURE_2D,Gt,J,gt.width,gt.height);else{let mt=gt.width,Ft=gt.height;for(let $t=0;$t<Gt;$t++)e.texImage2D(n.TEXTURE_2D,$t,J,mt,Ft,0,G,R,null),mt>>=1,Ft>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let mt=n.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),gt.parentNode!==mt){mt.appendChild(gt),u.add(E),mt.onpaint=Ft=>{let $t=Ft.changedElements;for(let Tt of u)$t.includes(Tt.image)&&(Tt.needsUpdate=!0)},mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,gt);else{let $t=n.RGBA,Tt=n.RGBA,ne=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$t,Tt,ne,gt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ut&&bt){let mt=Qt(pt[0]);e.texStorage2D(n.TEXTURE_2D,Gt,J,mt.width,mt.height)}for(let mt=0,Ft=pt.length;mt<Ft;mt++)$=pt[mt],ut?Lt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,G,R,$):e.texImage2D(n.TEXTURE_2D,mt,J,G,R,$);E.generateMipmaps=!1}else if(ut){if(bt){let mt=Qt(gt);e.texStorage2D(n.TEXTURE_2D,Gt,J,mt.width,mt.height)}Lt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,G,R,gt)}else e.texImage2D(n.TEXTURE_2D,0,J,G,R,gt);C(E)&&E.mipmapsAutoUpdate===!0&&y(wt),It.__version=Rt.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function At(F,E,tt){if(E.image.length!==6)return;let wt=j(F,E),Mt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+tt);let Rt=i.get(Mt);if(Mt.version!==Rt.__version||wt===!0){e.activeTexture(n.TEXTURE0+tt);let It=fe.getPrimaries(fe.workingColorSpace),ft=E.colorSpace===Jn?null:fe.getPrimaries(E.colorSpace),gt=E.colorSpace===Jn||It===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let G=E.isCompressedTexture||E.image[0].isCompressedTexture,R=E.image[0]&&E.image[0].isDataTexture,J=[];for(let Tt=0;Tt<6;Tt++)!G&&!R?J[Tt]=S(E.image[Tt],!0,s.maxCubemapSize):J[Tt]=R?E.image[Tt].image:E.image[Tt],J[Tt]=Zt(E,J[Tt]);let $=J[0],pt=r.convert(E.format,E.colorSpace),ut=r.convert(E.type),bt=P(E.internalFormat,pt,ut,E.normalized,E.colorSpace),Lt=E.isVideoTexture!==!0,Gt=Rt.__version===void 0||wt===!0,mt=Mt.dataReady,Ft=T(E,$);K(n.TEXTURE_CUBE_MAP,E);let $t;if(E.isDepthTexture){if(bt=_(E.format===Ti,E.type),Gt)if(Lt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,bt,$.width,$.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,$.width,$.height,0,pt,ut,null)}else if(G){Lt&&Gt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,bt,$.width,$.height);for(let Tt=0;Tt<6;Tt++){$t=J[Tt].mipmaps;for(let ne=0;ne<$t.length;ne++){let oe=$t[ne];E.format!==Zn?pt!==null?Lt?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,0,0,oe.width,oe.height,pt,oe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,bt,oe.width,oe.height,0,oe.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,0,0,oe.width,oe.height,pt,ut,oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,bt,oe.width,oe.height,0,pt,ut,oe.data)}}}else{if($t=E.mipmaps,Lt&&Gt){$t.length>0&&Ft++;let Tt=Qt(J[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,bt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(R){Lt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,J[Tt].width,J[Tt].height,pt,ut,J[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,J[Tt].width,J[Tt].height,0,pt,ut,J[Tt].data);for(let ne=0;ne<$t.length;ne++){let Ve=$t[ne].image[Tt].image;Lt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,0,0,Ve.width,Ve.height,pt,ut,Ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,bt,Ve.width,Ve.height,0,pt,ut,Ve.data)}}else{Lt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,pt,ut,J[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,pt,ut,J[Tt]);for(let ne=0;ne<$t.length;ne++){let oe=$t[ne];Lt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,0,0,pt,ut,oe.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,bt,pt,ut,oe.image[Tt])}}}C(E)&&E.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Rt.__version=Mt.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function _t(F,E,tt,wt,Mt,Rt){let It=r.convert(tt.format,tt.colorSpace),ft=r.convert(tt.type),gt=P(tt.internalFormat,It,ft,tt.normalized,tt.colorSpace),G=i.get(E),R=i.get(tt);if(R.__renderTarget=E,!G.__hasExternalTextures){let J=Math.max(1,E.width>>Rt),$=Math.max(1,E.height>>Rt);Mt===n.TEXTURE_3D||Mt===n.TEXTURE_2D_ARRAY?e.texImage3D(Mt,Rt,gt,J,$,E.depth,0,It,ft,null):e.texImage2D(Mt,Rt,gt,J,$,0,It,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),Pt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,Mt,R.__webglTexture,0,xe(E)):(Mt===n.TEXTURE_2D||Mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,wt,Mt,R.__webglTexture,Rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(F,E,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,F),E.depthBuffer){let wt=E.depthTexture,Mt=wt&&wt.isDepthTexture?wt.type:null,Rt=_(E.stencilBuffer,Mt),It=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Pt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe(E),Rt,E.width,E.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe(E),Rt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,F)}else{let wt=E.textures;for(let Mt=0;Mt<wt.length;Mt++){let Rt=wt[Mt],It=r.convert(Rt.format,Rt.colorSpace),ft=r.convert(Rt.type),gt=P(Rt.internalFormat,It,ft,Rt.normalized,Rt.colorSpace);Pt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe(E),gt,E.width,E.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe(E),gt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,gt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(F,E,tt){let wt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Mt=i.get(E.depthTexture);Mt.__renderTarget=E;let Rt=wt?E.depthTexture.image[0]:E.depthTexture.image;(!Mt.__webglTexture||Rt.width!==E.width||Rt.height!==E.height)&&(Rt.width=E.width,Rt.height=E.height,E.depthTexture.needsUpdate=!0),wt?yt(E.depthTexture,0):it(E.depthTexture,0);let It=Mt.__webglTexture,ft=xe(E),gt=wt?n.TEXTURE_CUBE_MAP_POSITIVE_X+tt:n.TEXTURE_2D,G=E.depthTexture.format===Ti?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===vi)Pt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,gt,It,0,ft):n.framebufferTexture2D(n.FRAMEBUFFER,G,gt,It,0);else if(E.depthTexture.format===Ti)Pt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,gt,It,0,ft):n.framebufferTexture2D(n.FRAMEBUFFER,G,gt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(F){let E=i.get(F),tt=F.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==F.depthTexture){let wt=F.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),wt){let Mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,wt.removeEventListener("dispose",Mt)};wt.addEventListener("dispose",Mt),E.__depthDisposeCallback=Mt}E.__boundDepthTexture=wt}if(F.depthTexture&&!E.__autoAllocateDepthBuffer)if(tt)for(let wt=0;wt<6;wt++)kt(E.__webglFramebuffer[wt],F,wt);else F.texture.mipmaps.length>0?kt(E.__webglFramebuffer[0],F,0):kt(E.__webglFramebuffer,F,0);else if(tt){E.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[wt]),E.__webglDepthbuffer[wt]===void 0)E.__webglDepthbuffer[wt]=n.createRenderbuffer(),Bt(E.__webglDepthbuffer[wt],F,!1);else{let Mt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=E.__webglDepthbuffer[wt];n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,Rt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Bt(E.__webglDepthbuffer,F,!1);else{let Mt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,Rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(F,E,tt){let wt=i.get(F);E!==void 0&&_t(wt.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&qt(F)}function ie(F){let E=F.texture,tt=i.get(F),wt=i.get(E);F.addEventListener("dispose",H),B(F);let Mt=F.textures,Rt=F.isWebGLCubeRenderTarget===!0,It=Mt.length>1;if(It||(wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture()),wt.__version=E.version,a.memory.textures++),Rt){tt.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(E.mipmaps.length>0){tt.__webglFramebuffer[ft]=[];for(let gt=0;gt<E.mipmaps.length;gt++)tt.__webglFramebuffer[ft][gt]=n.createFramebuffer()}else tt.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(E.mipmaps.length>0){tt.__webglFramebuffer=[];for(let ft=0;ft<E.mipmaps.length;ft++)tt.__webglFramebuffer[ft]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(It)for(let ft=0,gt=Mt.length;ft<gt;ft++){let G=i.get(Mt[ft]);G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&Pt(F)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let ft=0;ft<Mt.length;ft++){let gt=Mt[ft];tt.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[ft]);let G=r.convert(gt.format,gt.colorSpace),R=r.convert(gt.type),J=P(gt.internalFormat,G,R,gt.normalized,gt.colorSpace,F.isXRRenderTarget===!0),$=xe(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,J,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,tt.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),Bt(tt.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(n.TEXTURE_CUBE_MAP,wt.__webglTexture),K(n.TEXTURE_CUBE_MAP,E);for(let ft=0;ft<6;ft++)if(E.mipmaps.length>0)for(let gt=0;gt<E.mipmaps.length;gt++)_t(tt.__webglFramebuffer[ft][gt],F,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,gt);else _t(tt.__webglFramebuffer[ft],F,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);C(E)?y(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(It){for(let ft=0,gt=Mt.length;ft<gt;ft++){let G=Mt[ft],R=i.get(G),J=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(J=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,R.__webglTexture),K(J,G),_t(tt.__webglFramebuffer,F,G,n.COLOR_ATTACHMENT0+ft,J,0),C(G)&&y(J)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ft=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,wt.__webglTexture),K(ft,E),E.mipmaps.length>0)for(let gt=0;gt<E.mipmaps.length;gt++)_t(tt.__webglFramebuffer[gt],F,E,n.COLOR_ATTACHMENT0,ft,gt);else _t(tt.__webglFramebuffer,F,E,n.COLOR_ATTACHMENT0,ft,0);C(E)?y(ft):E.mipmaps.length>0&&n.texParameteri(ft,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&qt(F)}function q(F){let E=F.textures;for(let tt=0,wt=E.length;tt<wt;tt++){let Mt=E[tt];if(C(Mt)&&Mt.mipmapsAutoUpdate===!0){let Rt=w(F),It=i.get(Mt).__webglTexture;e.bindTexture(Rt,It),y(Rt),e.unbindTexture()}}}let ve=[];function ae(F){if(F.samples>0){if(Pt(F)===!1){let E=F.textures,tt=F.width,wt=F.height,Mt=n.COLOR_BUFFER_BIT,Rt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(F),ft=E.length>1;if(ft)for(let G=0;G<E.length;G++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let G=0;G<E.length;G++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Mt|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Mt|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[G]);let R=i.get(E[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0)}n.blitFramebuffer(0,0,tt,wt,0,0,tt,wt,Mt,n.NEAREST),c===!0&&(ve.length=0,ve.push(n.COLOR_ATTACHMENT0+G),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ve.push(Rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let G=0;G<E.length;G++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,It.__webglColorRenderbuffer[G]);let R=i.get(E[G]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,R,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){let E=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function xe(F){return Math.min(s.maxSamples,F.samples)}function Pt(F){let E=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Te(F){let E=a.render.frame;h.get(F)!==E&&(h.set(F,E),F.update())}function Zt(F,E){let tt=F.colorSpace,wt=F.format,Mt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||tt!==zr&&tt!==Jn&&(fe.getTransfer(tt)===we?(wt!==Zn||Mt!==yn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",tt)),E}function Qt(F){return typeof HTMLImageElement!="undefined"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame!="undefined"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=Q,this.resetTextureUnits=k,this.getTextureUnits=V,this.setTextureUnits=X,this.setTexture2D=it,this.setTexture2DArray=at,this.setTexture3D=vt,this.setTextureCube=yt,this.rebindTextures=zt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Pt,this.dispose=b}function by(n,t){function e(i,s=Jn){let r,a=fe.getTransfer(s);if(i===yn)return n.UNSIGNED_BYTE;if(i===ul)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yh)return n.BYTE;if(i===Mh)return n.SHORT;if(i===cr)return n.UNSIGNED_SHORT;if(i===hl)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===Yn)return n.FLOAT;if(i===Dn)return n.HALF_FLOAT;if(i===wh)return n.ALPHA;if(i===Eh)return n.RGB;if(i===Zn)return n.RGBA;if(i===vi)return n.DEPTH_COMPONENT;if(i===Ti)return n.DEPTH_STENCIL;if(i===Th)return n.RED;if(i===fl)return n.RED_INTEGER;if(i===Yi)return n.RG;if(i===pl)return n.RG_INTEGER;if(i===ml)return n.RGBA_INTEGER;if(i===_a||i===va||i===ya||i===Ma)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gl||i===xl||i===_l||i===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yl||i===Ml||i===bl||i===Sl||i===wl||i===ba||i===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yl||i===Ml)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sl)return r.COMPRESSED_R11_EAC;if(i===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ba)return r.COMPRESSED_RG11_EAC;if(i===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Al)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Il)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ll)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ul)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ol)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zl||i===Hl||i===Gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zl)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vl||i===Wl||i===Sa||i===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wy=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new _n({vertexShader:Sy,fragmentShader:wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new ke(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends Wn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding!="undefined",g=new tu,m={},S=e.getContextAttributes(),C=null,y=null,w=[],P=[],_=new Et,T=null,B=null,U=new sn;U.viewport=new Re;let D=new sn;D.viewport=new Re;let H=[U,D],M=new sl,v=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let it=w[W];return it===void 0&&(it=new Ys,w[W]=it),it.getTargetRaySpace()},this.getControllerGrip=function(W){let it=w[W];return it===void 0&&(it=new Ys,w[W]=it),it.getGripSpace()},this.getHand=function(W){let it=w[W];return it===void 0&&(it=new Ys,w[W]=it),it.getHandSpace()};function I(W){let it=P.indexOf(W.inputSource);if(it===-1)return;let at=w[it];at!==void 0&&(at.update(W.inputSource,W.frame,l||a),at.dispatchEvent({type:W.type,data:W.inputSource}))}function L(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",N);for(let W=0;W<w.length;W++){let it=P[W];it!==null&&(P[W]=null,w[W].disconnect(it))}v=null,b=null,g.reset();for(let W in m)delete m[W];if(t.setRenderTarget(C),f=null,d=null,u=null,s=null,y=null,Q.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),B!==null){let W=B.camera;W.fov=B.fov,W.zoom=B.zoom,W.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",L),s.addEventListener("inputsourceschange",N),S.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,vt=null,yt=null;S.depth&&(yt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=S.stencil?Ti:vi,vt=S.stencil?fs:$n);let rt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new gn(d.textureWidth,d.textureHeight,{format:Zn,type:yn,depthTexture:new Si(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let at={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gn(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(W){for(let it=0;it<W.removed.length;it++){let at=W.removed[it],vt=P.indexOf(at);vt>=0&&(P[vt]=null,w[vt].disconnect(at))}for(let it=0;it<W.added.length;it++){let at=W.added[it],vt=P.indexOf(at);if(vt===-1){for(let rt=0;rt<w.length;rt++)if(rt>=P.length){P.push(at),vt=rt;break}else if(P[rt]===null){P[rt]=at,vt=rt;break}if(vt===-1)break}let yt=w[vt];yt&&yt.connect(at)}}function O(W,it){it===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(it.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let it=W.near,at=W.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(at=g.depthFar)),M.near=D.near=U.near=it,M.far=D.far=U.far=at,(v!==M.near||b!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),v=M.near,b=M.far),M.layers.mask=W.layers.mask|6,U.layers.mask=M.layers.mask&-5,D.layers.mask=M.layers.mask&-3;let vt=W.parent,yt=M.cameras;O(M,vt);for(let rt=0;rt<yt.length;rt++)O(yt[rt],vt);M.projectionMatrix.copy(U.projectionMatrix),M.projectionMatrixInverse.copy(U.projectionMatrixInverse),B===null&&W.isPerspectiveCamera&&(B={camera:W,fov:W.fov,zoom:W.zoom}),k(W,M,vt)};function k(W,it,at){at===null?W.matrix.copy(it.matrixWorld):(W.matrix.copy(at.matrixWorld),W.matrix.invert(),W.matrix.multiply(it.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(it.projectionMatrix),W.projectionMatrixInverse.copy(it.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Xs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(W){return m[W]};let V=null;function X(W,it){if(h=it.getViewerPose(l||a),p=it,h!==null){let at=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let vt=!1;at.length!==M.cameras.length&&(M.cameras.length=0,vt=!0);for(let St=0;St<at.length;St++){let K=at[St],j=null;if(f!==null)j=f.getViewport(K);else{let lt=u.getViewSubImage(d,K);j=lt.viewport,St===0&&(t.setRenderTargetTextures(y,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(y))}let Z=H[St];Z===void 0&&(Z=new sn,Z.layers.enable(St),Z.viewport=new Re,H[St]=Z),Z.matrix.fromArray(K.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(K.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(j.x,j.y,j.width,j.height),St===0&&(M.matrix.copy(Z.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),vt===!0&&M.cameras.push(Z)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let St=u.getDepthInformation(at[0]);St&&St.isValid&&St.texture&&g.init(St,s.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let St=0;St<at.length;St++){let K=at[St].camera;if(K){let j=m[K];j||(j=new Jr,m[K]=j);let Z=u.getCameraImage(K);j.sourceTexture=Z}}}}for(let at=0;at<w.length;at++){let vt=P[at],yt=w[at];vt!==null&&yt!==void 0&&yt.update(vt,it,l||a)}V&&V(W,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),p=null}let Q=new Uf;Q.setAnimationLoop(X),this.setAnimationLoop=function(W){V=W},this.dispose=function(){}}},Ey=new ye,Xf=new se;Xf.set(-1,0,0,0,1,0,0,0,1);function Ty(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Oh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,C,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,S,C):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=t.get(m),C=S.envMap,y=S.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(y)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,S,C){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=C*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let S=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ay(n,t,e,i){let s={},r={};function a(S,C){let y=C.program;i.uniformBlockBinding(S,y,s[S.id])}function o(S,C){let y=s[S.id];y===void 0&&(p(S),y=c(S),s[S.id]=y,S.addEventListener("dispose",g));let w=C.program;i.updateUBOMapping(S,w);let P=t.render.frame;r[S.id]!==P&&(l(S),r[S.id]=P)}function c(S){let C=n.createBuffer(),y=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function l(S){let C=s[S.id],y=S.uniforms,w=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let P=0,_=y.length;P<_;P++){let T=y[P];if(Array.isArray(T))for(let B=0,U=T.length;B<U;B++)h(T[B],P,B,w);else h(T,P,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,C,y,w){if(d(S,C,y,w)===!0){let P=S.__offset,_=S.value;if(Array.isArray(_)){let T=0;for(let B=0;B<_.length;B++){let U=_[B],D=x(U,!0);u(U,S.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,P,S.__data)}}function u(S,C,y){typeof S=="number"||typeof S=="boolean"?C[y]=S:S.isMatrix3?(C[y]=S.elements[0],C[y+1]=S.elements[1],C[y+2]=S.elements[2],C[y+3]=0,C[y+4]=S.elements[3],C[y+5]=S.elements[4],C[y+6]=S.elements[5],C[y+7]=0,C[y+8]=S.elements[6],C[y+9]=S.elements[7],C[y+10]=S.elements[8],C[y+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-y),y):S.toArray(C,y)}function d(S,C,y,w){let P=S.value,_=C+"_"+y;if(Array.isArray(P)){w[_]===void 0&&(w[_]=[]);let T=w[_],B=!1;for(let U=0;U<P.length;U++)f(P[U],T,U)===!0&&(B=!0);return B}return f(P,w,_)}function f(S,C,y){if(C[y]===void 0)return typeof S=="number"||typeof S=="boolean"?C[y]=S:ArrayBuffer.isView(S)?C[y]=S.slice():C[y]=S.clone(),!0;{let w=C[y];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return C[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function p(S){let C=S.uniforms,y=0,w=16;for(let _=0,T=C.length;_<T;_++){let B=Array.isArray(C[_])?C[_]:[C[_]];for(let U=0,D=B.length;U<D;U++){let H=B[U],M=Array.isArray(H.value)?H.value:[H.value],v=Array.isArray(C[_])||Array.isArray(H.value),b=y;for(let L=0,N=M.length;L<N;L++){let O=M[L],k=x(O,v),V=y%w,X=V%k.boundary,Q=V+X;y+=X,Q!==0&&w-Q<k.storage&&(y+=w-Q),L===0&&(b=y),y+=k.storage}let I=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new I((y-b)/Float32Array.BYTES_PER_ELEMENT),H.__offset=b}}let P=y%w;return P>0&&(y+=w-P),S.__size=y,S.__cache={},this}function x(S,C){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(S){let C=S.target;C.removeEventListener("dispose",g),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var Ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function Cy(){return ai===null&&(ai=new Do(Ry,16,16,Yi,Dn),ai.name="DFG_LUT",ai.minFilter=mn,ai.magFilter=mn,ai.wrapS=ni,ai.wrapT=ni,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var Jl=class{constructor(t={}){let{canvas:e=ef(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=yn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,g=new Set([ml,pl,fl]),m=new Set([yn,$n,cr,fs,ul,dl]),S=new Uint32Array(4),C=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,P=null,_=[],T=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,D=!1,H=null,M=null,v=null,b=null;this._outputColorSpace=We;let I=0,L=0,N=null,O=-1,k=null,V=new Re,X=new Re,Q=null,W=new te(0),it=0,at=e.width,vt=e.height,yt=1,rt=null,xt=null,St=new Re(0,0,at,vt),K=new Re(0,0,at,vt),j=!1,Z=new zi,lt=new No,ht=!1,At=!1,_t=new ye,Bt=new z,kt=new Re,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function ie(){return N===null?yt:1}let q=i;function ve(A,Y){return e.getContext(A,Y)}let ae,xe,Pt,Te,Zt,Qt,F,E,tt,wt,Mt,Rt,It,ft,gt,G,R,J,$,pt,ut,bt,Lt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${al}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),q===null){let Y="webgl2";if(q=ve(Y,A),q===null)throw ve(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(A){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),ee("WebGLRenderer: "+A.message),A}function Gt(){ae=new z_(q),ae.init(),ut=new by(q,ae),xe=new C_(q,ae,t,ut),Pt=new yy(q,ae),xe.reversedDepthBuffer&&d&&Pt.buffers.depth.setReversed(!0),M=q.createFramebuffer(),v=q.createFramebuffer(),b=q.createFramebuffer(),Te=new V_(q),Zt=new ay,Qt=new My(q,ae,Pt,Zt,xe,ut,Te),F=new k_(U),E=new X0(q),bt=new A_(q,E),tt=new H_(q,E,Te,bt),wt=new X_(q,tt,E,bt,Te),J=new W_(q,xe,Qt),gt=new P_(Zt),Mt=new ry(U,F,ae,xe,bt,gt),Rt=new Ty(U,Zt),It=new ly,ft=new py(ae),R=new T_(U,F,Pt,wt,p,c),G=new vy(U,wt,xe),Lt=new Ay(q,Te,xe,Pt),$=new R_(q,ae,Te),pt=new G_(q,ae,Te),Te.programs=Mt.programs,U.capabilities=xe,U.extensions=ae,U.properties=Zt,U.renderLists=It,U.shadowMap=G,U.state=Pt,U.info=Te}x!==yn&&(B=new $_(x,e.width,e.height,o,s,r));let mt=new eu(U,q);this.xr=mt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let A=ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(A){A!==void 0&&(yt=A,this.setSize(at,vt,!1))},this.getSize=function(A){return A.set(at,vt)},this.setSize=function(A,Y,ot=!0){if(mt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=A,vt=Y,e.width=Math.floor(A*yt),e.height=Math.floor(Y*yt),ot===!0&&(e.style.width=A+"px",e.style.height=Y+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(at*yt,vt*yt).floor()},this.setDrawingBufferSize=function(A,Y,ot){at=A,vt=Y,yt=ot,e.width=Math.floor(A*ot),e.height=Math.floor(Y*ot),this.setViewport(0,0,A,Y)},this.setEffects=function(A){if(x===yn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let Y=0;Y<A.length;Y++)if(A[Y].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(St)},this.setViewport=function(A,Y,ot,et){A.isVector4?St.set(A.x,A.y,A.z,A.w):St.set(A,Y,ot,et),Pt.viewport(V.copy(St).multiplyScalar(ie()).round())},this.getScissor=function(A){return A.copy(K)},this.setScissor=function(A,Y,ot,et){A.isVector4?K.set(A.x,A.y,A.z,A.w):K.set(A,Y,ot,et),Pt.scissor(X.copy(K).multiplyScalar(ie()).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(A){Pt.setScissorTest(j=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){xt=A},this.getClearColor=function(A){return A.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(A=!0,Y=!0,ot=!0){let et=0;if(A){let nt=!1;if(N!==null){let Ut=N.texture.format;nt=g.has(Ut)}if(nt){let Ut=N.texture.type,Vt=m.has(Ut),Nt=R.getClearColor(),Ht=R.getClearAlpha(),Yt=Nt.r,re=Nt.g,ue=Nt.b;Vt?(S[0]=Yt,S[1]=re,S[2]=ue,S[3]=Ht,q.clearBufferuiv(q.COLOR,0,S)):(C[0]=Yt,C[1]=re,C[2]=ue,C[3]=Ht,q.clearBufferiv(q.COLOR,0,C))}else et|=q.COLOR_BUFFER_BIT}Y&&(et|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(et|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&q.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),H=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),R.dispose(),It.dispose(),ft.dispose(),Qt.dispose(),Zt.dispose(),F.dispose(),wt.dispose(),tt.dispose(),bt.dispose(),Lt.dispose(),Mt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Au),mt.removeEventListener("sessionend",Ru),ji.stop()};function Ft(A){A.preventDefault(),Gr("WebGLRenderer: Context Lost."),D=!0}function $t(){Gr("WebGLRenderer: Context Restored."),D=!1;let A=Te.autoReset,Y=G.enabled,ot=G.autoUpdate,et=G.needsUpdate,nt=G.type;Gt(),Te.autoReset=A,G.enabled=Y,G.autoUpdate=ot,G.needsUpdate=et,G.type=nt}function Tt(A){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ne(A){let Y=A.target;Y.removeEventListener("dispose",ne),oe(Y)}function oe(A){Ve(A),Zt.remove(A)}function Ve(A){let Y=Zt.get(A).programs;Y!==void 0&&(Y.forEach(function(ot){Mt.releaseProgram(ot)}),A.isShaderMaterial&&Mt.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,ot,et,nt,Ut){Y===null&&(Y=qt);let Vt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Nt=gm(A,Y,ot,et,nt);Pt.setMaterial(et,Vt);let Ht=ot.index,Yt=1;if(et.wireframe===!0){if(Ht=tt.getWireframeAttribute(ot),Ht===void 0)return;Yt=2}let re=ot.drawRange,ue=ot.attributes.position,Wt=re.start*Yt,de=(re.start+re.count)*Yt;Ut!==null&&(Wt=Math.max(Wt,Ut.start*Yt),de=Math.min(de,(Ut.start+Ut.count)*Yt)),Ht!==null?(Wt=Math.max(Wt,0),de=Math.min(de,Ht.count)):ue!=null&&(Wt=Math.max(Wt,0),de=Math.min(de,ue.count));let He=de-Wt;if(He<0||He===1/0)return;bt.setup(nt,et,Nt,ot,Ht);let Ce,Ae=$;if(Ht!==null&&(Ce=E.get(Ht),Ae=pt,Ae.setIndex(Ce)),nt.isMesh)et.wireframe===!0?(Pt.setLineWidth(et.wireframeLinewidth*ie()),Ae.setMode(q.LINES)):Ae.setMode(q.TRIANGLES);else if(nt.isLine){let on=et.linewidth;on===void 0&&(on=1),Pt.setLineWidth(on*ie()),nt.isLineSegments?Ae.setMode(q.LINES):nt.isLineLoop?Ae.setMode(q.LINE_LOOP):Ae.setMode(q.LINE_STRIP)}else nt.isPoints?Ae.setMode(q.POINTS):nt.isSprite&&Ae.setMode(q.TRIANGLES);if(nt.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Ae.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let on=nt._multiDrawStarts,Xt=nt._multiDrawCounts,fn=nt._multiDrawCount,Me=Ht?E.get(Ht).bytesPerElement:1,Qi=Zt.get(et).currentProgram.getUniforms();for(let ln=0;ln<fn;ln++)Qi.setValue(q,"_gl_DrawID",ln),Ae.render(on[ln]/Me,Xt[ln])}else if(nt.isInstancedMesh)Ae.renderInstances(Wt,He,nt.count);else if(ot.isInstancedBufferGeometry){let on=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Xt=Math.min(ot.instanceCount,on);Ae.renderInstances(Wt,He,Xt)}else Ae.render(Wt,He)};function En(A,Y,ot,et){H!==null&&A.isNodeMaterial&&H.setObject(et,A),ht===!0&&gt.setState(A,ot,!1),A.transparent===!0&&A.side===Ln&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,wr(A,Y,et),A.side=si,A.needsUpdate=!0,wr(A,Y,et),A.side=Ln):wr(A,Y,et)}this.compile=function(A,Y,ot=null){ot===null&&(ot=A),H!==null&&H.renderStart(A,Y,ot),P=ft.get(ot),P.init(Y),T.push(P),ot.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Y.layers)&&(P.pushLight(nt),nt.castShadow&&P.pushShadow(nt))}),A!==ot&&A.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Y.layers)&&(P.pushLight(nt),nt.castShadow&&P.pushShadow(nt))}),P.setupLights(),H!==null&&H.updateLights(P.state.lightsArray),At=this.localClippingEnabled,ht=gt.init(this.clippingPlanes,At),ht===!0&&gt.setGlobalState(this.clippingPlanes,Y),H!==null&&G.render(P.state.shadowsArray,ot,Y);let et=new Set;return A.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Ut=nt.material;if(Ut)if(Array.isArray(Ut))for(let Vt=0;Vt<Ut.length;Vt++){let Nt=Ut[Vt];En(Nt,ot,Y,nt),et.add(Nt)}else En(Ut,ot,Y,nt),et.add(Ut)}),P=T.pop(),H!==null&&H.renderEnd(),et},this.compileAsync=function(A,Y,ot=null){let et=this.compile(A,Y,ot);return new Promise(nt=>{function Ut(){if(et.forEach(function(Vt){let Ht=Zt.get(Vt).currentProgram;(Ht===void 0||Ht.isReady())&&et.delete(Vt)}),et.size===0){nt(A);return}setTimeout(Ut,10)}ae.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let ti=null;function Ha(A){ti&&ti(A)}function Au(){ji.stop()}function Ru(){ji.start()}let ji=new Uf;ji.setAnimationLoop(Ha),typeof self!="undefined"&&ji.setContext(self),this.setAnimationLoop=function(A){ti=A,mt.setAnimationLoop(A),A===null?ji.stop():ji.start()},mt.addEventListener("sessionstart",Au),mt.addEventListener("sessionend",Ru),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;H!==null&&H.renderStart(A,Y);let ot=mt.enabled===!0&&mt.isPresenting===!0,et=B!==null&&(N===null||ot)&&B.begin(U,N);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(Y),Y=mt.getCamera()),A.isScene===!0&&A.onBeforeRender(U,A,Y,N),P=ft.get(A,T.length),P.init(Y),P.state.textureUnits=Qt.getTextureUnits(),T.push(P),_t.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?lt.setFromArrayCamera(Y):Z.setFromProjectionMatrix(_t,Un,Y.reversedDepth),At=this.localClippingEnabled,ht=gt.init(this.clippingPlanes,At),w=It.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Vt=U.xr.getDepthSensingMesh();Vt!==null&&Sc(Vt,Y,-1/0,U.sortObjects)}Sc(A,Y,0,U.sortObjects),w.finish(),H!==null&&H.updateLights(P.state.lightsArray),U.sortObjects===!0&&w.sort(rt,xt),zt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,zt&&R.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ht===!0&&gt.beginShadows();let nt=P.state.shadowsArray;if(G.render(nt,A,Y),ht===!0&&gt.endShadows(),(et&&B.hasRenderPass())===!1){let Vt=w.opaque,Nt=w.transmissive;if(P.setupLights(),Y.isArrayCamera){let Ht=Y.cameras;if(Nt.length>0)for(let Yt=0,re=Ht.length;Yt<re;Yt++){let ue=Ht[Yt];Pu(Vt,Nt,A,ue)}zt&&R.render(A);for(let Yt=0,re=Ht.length;Yt<re;Yt++){let ue=Ht[Yt];Cu(w,A,ue,ue.viewport)}}else Nt.length>0&&Pu(Vt,Nt,A,Y),zt&&R.render(A),Cu(w,A,Y)}N!==null&&L===0&&(Qt.updateMultisampleRenderTarget(N),Qt.updateRenderTargetMipmap(N)),et&&B.end(U),A.isScene===!0&&A.onAfterRender(U,A,Y),bt.resetDefaultState(),O=-1,k=null,T.pop(),T.length>0?(P=T[T.length-1],Qt.setTextureUnits(P.state.textureUnits),ht===!0&&gt.setGlobalState(U.clippingPlanes,P.state.camera)):P=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,H!==null&&H.renderEnd()};function Sc(A,Y,ot,et){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)ot=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)P.pushLight(A),A.castShadow&&P.pushShadow(A);else if(A.isSprite){let Vt=Y.isArrayCamera?lt:Z;if(!A.frustumCulled||A.intersectsFrustum(Vt)){et&&kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_t);let Nt=wt.update(A),Ht=A.material;Ht.visible&&w.push(A,Nt,Ht,ot,kt.z,null,Y)}}else if(A.isMesh||A.isLine||A.isPoints){let Vt=Y.isArrayCamera?lt:Z;if(!A.frustumCulled||A.intersectsFrustum(Vt)){let Nt=wt.update(A),Ht=A.material;if(et&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),kt.copy(A.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),kt.copy(Nt.boundingSphere.center)),kt.applyMatrix4(A.matrixWorld).applyMatrix4(_t)),Array.isArray(Ht)){let Yt=Nt.groups;for(let re=0,ue=Yt.length;re<ue;re++){let Wt=Yt[re],de=Ht[Wt.materialIndex];de&&de.visible&&w.push(A,Nt,de,ot,kt.z,Wt,Y)}}else Ht.visible&&w.push(A,Nt,Ht,ot,kt.z,null,Y)}}}let Ut=A.children;for(let Vt=0,Nt=Ut.length;Vt<Nt;Vt++)Sc(Ut[Vt],Y,ot,et)}function Cu(A,Y,ot,et){let{opaque:nt,transmissive:Ut,transparent:Vt}=A;P.setupLightsView(ot),ht===!0&&gt.setGlobalState(U.clippingPlanes,ot),et&&Pt.viewport(V.copy(et)),nt.length>0&&Ga(nt,Y,ot),Ut.length>0&&Ga(Ut,Y,ot),Vt.length>0&&Ga(Vt,Y,ot),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Pu(A,Y,ot,et){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[et.id]===void 0){let Wt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[et.id]=new gn(1,1,{generateMipmaps:!0,type:Wt?Dn:yn,minFilter:Ei,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Ut=P.state.transmissionRenderTarget[et.id],Vt=et.viewport||V;Ut.setSize(Vt.z*U.transmissionResolutionScale,Vt.w*U.transmissionResolutionScale);let Nt=U.getRenderTarget(),Ht=U.getActiveCubeFace(),Yt=U.getActiveMipmapLevel();U.setRenderTarget(Ut),U.getClearColor(W),it=U.getClearAlpha(),it<1&&U.setClearColor(16777215,.5),U.clear(),zt&&R.render(ot);let re=U.toneMapping;U.toneMapping=ri;let ue=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),P.setupLightsView(et),ht===!0&&gt.setGlobalState(U.clippingPlanes,et),Ga(A,ot,et),Qt.updateMultisampleRenderTarget(Ut),Qt.updateRenderTargetMipmap(Ut),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let de=0,He=Y.length;de<He;de++){let Ce=Y[de],{object:Ae,geometry:on,material:Xt,group:fn}=Ce;if(Xt.side===Ln&&Ae.layers.test(et.layers)){let Me=Xt.side;Xt.side=rn,Xt.needsUpdate=!0,Iu(Ae,ot,et,on,Xt,fn),Xt.side=Me,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(Qt.updateMultisampleRenderTarget(Ut),Qt.updateRenderTargetMipmap(Ut))}U.setRenderTarget(Nt,Ht,Yt),U.setClearColor(W,it),ue!==void 0&&(et.viewport=ue),U.toneMapping=re}function Ga(A,Y,ot){let et=Y.isScene===!0?Y.overrideMaterial:null;for(let nt=0,Ut=A.length;nt<Ut;nt++){let Vt=A[nt],{object:Nt,geometry:Ht,group:Yt}=Vt,re=Vt.material;re.allowOverride===!0&&et!==null&&(re=et),Nt.layers.test(ot.layers)&&Iu(Nt,Y,ot,Ht,re,Yt)}}function Iu(A,Y,ot,et,nt,Ut){H!==null&&nt.isNodeMaterial&&H.setObject(A,nt),A.onBeforeRender(U,Y,ot,et,nt,Ut),A.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),nt.onBeforeRender(U,Y,ot,et,A,Ut),nt.transparent===!0&&nt.side===Ln&&nt.forceSinglePass===!1?(nt.side=rn,nt.needsUpdate=!0,U.renderBufferDirect(ot,Y,et,nt,A,Ut),nt.side=si,nt.needsUpdate=!0,U.renderBufferDirect(ot,Y,et,nt,A,Ut),nt.side=Ln):U.renderBufferDirect(ot,Y,et,nt,A,Ut),A.onAfterRender(U,Y,ot,et,nt,Ut)}function Lu(A){let Y=0;for(let ot of A)ot.texture!==null&&Y++;return Y}function wr(A,Y,ot){Y.isScene!==!0&&(Y=qt);let et=Zt.get(A),nt=P.state.lights,Ut=P.state.shadowsArray,Vt=nt.state.version,Nt=Mt.getParameters(A,nt.state,Ut,Y,ot,P.state.lightProbeGridArray),Ht=Mt.getProgramCacheKey(Nt),Yt=et.programs;et.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?Y.environment:null,et.fog=Y.fog;let re=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;et.envMap=F.get(A.envMap||et.environment,re),et.envMapRotation=et.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,Yt===void 0&&(A.addEventListener("dispose",ne),Yt=new Map,et.programs=Yt,et.programVariants=new Map);let ue=Yt.get(Ht);if(ue!==void 0){if(et.currentProgram===ue&&et.lightsStateVersion===Vt)return Nu(A,Nt),ue}else Nt.uniforms=Mt.getUniforms(A),H!==null&&A.isNodeMaterial&&H.build(A,ot,Nt),A.onBeforeCompile(Nt,U),ue=Mt.acquireProgram(Nt,Ht),Yt.set(Ht,ue),et.uniforms=Nt.uniforms;let Wt=et.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Wt.clippingPlanes=gt.uniform),Nu(A,Nt),et.needsLights=_m(A),et.lightsStateVersion=Vt,et.needsLights&&(Wt.ambientLightColor.value=nt.state.ambient,Wt.lightProbe.value=nt.state.probe,Wt.sunLights.value=nt.state.sun,Wt.sunLightShadows.value=nt.state.sunShadow,Wt.directionalLights.value=nt.state.directional,Wt.directionalLightShadows.value=nt.state.directionalShadow,Wt.spotLights.value=nt.state.spot,Wt.spotLightShadows.value=nt.state.spotShadow,Wt.rectAreaLights.value=nt.state.rectArea,Wt.ltc_1.value=nt.state.rectAreaLTC1,Wt.ltc_2.value=nt.state.rectAreaLTC2,Wt.pointLights.value=nt.state.point,Wt.pointLightShadows.value=nt.state.pointShadow,Wt.hemisphereLights.value=nt.state.hemi,Wt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Wt.sunShadowCascade.value=nt.state.sunShadowCascade,Wt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Wt.spotLightMatrix.value=nt.state.spotLightMatrix,Wt.spotLightMap.value=nt.state.spotLightMap,Wt.pointShadowMatrix.value=nt.state.pointShadowMatrix),et.numLightProbeGrids=Lu(P.state.lightProbeGridArray),et.currentProgram=ue,et.uniformsList=null,ue}function mm(A,Y,ot,et,nt){let Ut=Zt.get(A),Vt=Ut.currentProgram.id+","+et+","+nt,Nt=Ut.programVariants.get(Vt);return Nt===void 0?(Nt=wr(A,Y,ot),Ut.programVariants.set(Vt,Nt)):(Ut.currentProgram=Nt,Ut.uniformsList=null,Ut.outputColorSpace=et,Ut.toneMapping=nt),Nt}function Du(A){if(A.uniformsList===null){let Y=A.currentProgram.getUniforms();A.uniformsList=hr.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function Nu(A,Y){let ot=Zt.get(A);ot.outputColorSpace=Y.outputColorSpace,ot.batching=Y.batching,ot.batchingColor=Y.batchingColor,ot.instancing=Y.instancing,ot.instancingColor=Y.instancingColor,ot.instancingMorph=Y.instancingMorph,ot.skinning=Y.skinning,ot.morphTargets=Y.morphTargets,ot.morphNormals=Y.morphNormals,ot.morphColors=Y.morphColors,ot.morphTargetsCount=Y.morphTargetsCount,ot.numClippingPlanes=Y.numClippingPlanes,ot.numIntersection=Y.numClipIntersection,ot.vertexAlphas=Y.vertexAlphas,ot.vertexTangents=Y.vertexTangents,ot.toneMapping=Y.toneMapping}function gm(A,Y,ot,et,nt){Y.isScene!==!0&&(Y=qt),Qt.resetTextureUnits();let Ut=Y.fog,Vt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?Y.environment:null,Nt=N===null?U.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:fe.workingColorSpace,Ht=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Yt=F.get(et.envMap||Vt,Ht),re=et.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ue=!!ot.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Wt=!!ot.morphAttributes.position,de=!!ot.morphAttributes.normal,He=!!ot.morphAttributes.color,Ce=ri;et.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ce=U.toneMapping);let Ae=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,on=Ae!==void 0?Ae.length:0,Xt=Zt.get(et),fn=P.state.lights;if(ht===!0&&(At===!0||A!==k)){let Ue=A===k&&et.id===O;gt.setState(et,A,Ue)}let Me=!1,Qi=!1;et.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==fn.state.version||nt.isBatchedMesh&&Xt.batching===!1||!nt.isBatchedMesh&&Xt.batching===!0||nt.isBatchedMesh&&Xt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Xt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Xt.instancing===!1||!nt.isInstancedMesh&&Xt.instancing===!0||nt.isSkinnedMesh&&Xt.skinning===!1||!nt.isSkinnedMesh&&Xt.skinning===!0||nt.isInstancedMesh&&Xt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Xt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Xt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Xt.instancingMorph===!1&&nt.morphTexture!==null||Xt.envMap!==Yt||et.fog===!0&&Xt.fog!==Ut||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==gt.numPlanes||Xt.numIntersection!==gt.numIntersection)||Xt.vertexAlphas!==re||Xt.vertexTangents!==ue||Xt.morphTargets!==Wt||Xt.morphNormals!==de||Xt.morphColors!==He||Xt.morphTargetsCount!==on||Xt.numLightProbeGrids!==Lu(P.state.lightProbeGridArray)?Me=!0:(Xt.outputColorSpace!==Nt||Xt.toneMapping!==Ce)&&(Qi=!0):(Me=!0,Xt.__version=et.version);let ln=Xt.currentProgram;(Me===!0||Qi===!0)&&(ln=Qi===!0?mm(et,Y,nt,Nt,Ce):wr(et,Y,nt),H&&et.isNodeMaterial&&H.onUpdateProgram(et,ln,Xt));let Va=!1,Di=!1,ts=!1,_e=ln.getUniforms(),en=Xt.uniforms;if(Pt.useProgram(ln.program)&&(Va=!0,Di=!0,ts=!0),et.id!==O&&(O=et.id,Di=!0),Va||k!==A){Pt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_e.setValue(q,"projectionMatrix",A.projectionMatrix),_e.setValue(q,"viewMatrix",A.matrixWorldInverse);let Ye=_e.map.cameraPosition;Ye!==void 0&&Ye.setValue(q,Bt.setFromMatrixPosition(A.matrixWorld)),xe.logarithmicDepthBuffer&&_e.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&_e.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,Di=!0,ts=!0)}if(Xt.needsLights&&(fn.state.sunShadowMap.length>0&&_e.setValue(q,"sunShadowMap",fn.state.sunShadowMap,Qt),fn.state.directionalShadowMap.length>0&&_e.setValue(q,"directionalShadowMap",fn.state.directionalShadowMap,Qt),fn.state.spotShadowMap.length>0&&_e.setValue(q,"spotShadowMap",fn.state.spotShadowMap,Qt),fn.state.pointShadowMap.length>0&&_e.setValue(q,"pointShadowMap",fn.state.pointShadowMap,Qt)),nt.isSkinnedMesh){_e.setOptional(q,nt,"bindMatrix"),_e.setOptional(q,nt,"bindMatrixInverse");let Ue=nt.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),_e.setValue(q,"boneTexture",Ue.boneTexture,Qt))}nt.isBatchedMesh&&(_e.setOptional(q,nt,"batchingTexture"),_e.setValue(q,"batchingTexture",nt._matricesTexture,Qt),_e.setOptional(q,nt,"batchingIdTexture"),_e.setValue(q,"batchingIdTexture",nt._indirectTexture,Qt),_e.setOptional(q,nt,"batchingColorTexture"),nt._colorsTexture!==null&&_e.setValue(q,"batchingColorTexture",nt._colorsTexture,Qt));let zn=ot.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&J.update(nt,ot,ln),(Di||Xt.receiveShadow!==nt.receiveShadow)&&(Xt.receiveShadow=nt.receiveShadow,_e.setValue(q,"receiveShadow",nt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&Y.environment!==null&&(en.envMapIntensity.value=Y.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Cy()),Di){if(_e.setValue(q,"toneMappingExposure",U.toneMappingExposure),Xt.needsLights&&xm(en,ts),Ut&&et.fog===!0&&Rt.refreshFogUniforms(en,Ut),Rt.refreshMaterialUniforms(en,et,yt,vt,P.state.transmissionRenderTarget[A.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Ue=y,Ye=0;for(let hi of P.state.lightProbeGridArray)hi.texture!==null&&(Ue.textures[Ye]=hi.texture,Ue.min[Ye]=hi.boundingBox.min,Ue.max[Ye]=hi.boundingBox.max,Ue.resolution[Ye]=hi.resolution,Ye++);for(let hi in Ue)Ue[hi].length=Ye;en.probesSH.value=Ue.textures,en.probesMin.value=Ue.min,en.probesMax.value=Ue.max,en.probesResolution.value=Ue.resolution}hr.upload(q,Du(Xt),en,Qt)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(hr.upload(q,Du(Xt),en,Qt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&_e.setValue(q,"center",nt.center),_e.setValue(q,"modelViewMatrix",nt.modelViewMatrix),_e.setValue(q,"normalMatrix",nt.normalMatrix),_e.setValue(q,"modelMatrix",nt.matrixWorld),et.uniformsGroups!==void 0){let Ue=et.uniformsGroups;for(let Ye=0,hi=Ue.length;Ye<hi;Ye++){let Fu=Ue[Ye];Lt.update(Fu,ln),Lt.bind(Fu,ln)}}return ln}function xm(A,Y){A.ambientLightColor.needsUpdate=Y,A.lightProbe.needsUpdate=Y,A.sunLights.needsUpdate=Y,A.sunLightShadows.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function _m(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(A,Y,ot){let et=Zt.get(A);et.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Zt.get(A.texture).__webglTexture=Y,Zt.get(A.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:ot,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Y){let ot=Zt.get(A);ot.__webglFramebuffer=Y,ot.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(A,Y=0,ot=0){N=A,I=Y,L=ot;let et=null,nt=!1,Ut=!1;if(A){let Nt=Zt.get(A);if(Nt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(q.FRAMEBUFFER,Nt.__webglFramebuffer),V.copy(A.viewport),X.copy(A.scissor),Q=A.scissorTest,Pt.viewport(V),Pt.scissor(X),Pt.setScissorTest(Q),O=-1;return}else if(Nt.__webglFramebuffer===void 0)Qt.setupRenderTarget(A);else if(Nt.__hasExternalTextures)Qt.rebindTextures(A,Zt.get(A.texture).__webglTexture,Zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let re=A.depthTexture;if(Nt.__boundDepthTexture!==re){if(re!==null&&Zt.has(re)&&(A.width!==re.image.width||A.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(A)}}let Ht=A.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Ut=!0);let Yt=Zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Yt[Y])?et=Yt[Y][ot]:et=Yt[Y],nt=!0):A.samples>0&&Qt.useMultisampledRTT(A)===!1?et=Zt.get(A).__webglMultisampledFramebuffer:Array.isArray(Yt)?et=Yt[ot]:et=Yt,V.copy(A.viewport),X.copy(A.scissor),Q=A.scissorTest}else V.copy(St).multiplyScalar(yt).floor(),X.copy(K).multiplyScalar(yt).floor(),Q=j;if(ot!==0&&(et=M),Pt.bindFramebuffer(q.FRAMEBUFFER,et)&&Pt.drawBuffers(A,et),Pt.viewport(V),Pt.scissor(X),Pt.setScissorTest(Q),nt){let Nt=Zt.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Nt.__webglTexture,ot)}else if(Ut){let Nt=Y;for(let Ht=0;Ht<A.textures.length;Ht++){let Yt=Zt.get(A.textures[Ht]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ht,Yt.__webglTexture,ot,Nt)}}else if(A!==null&&ot!==0){let Nt=Zt.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Nt.__webglTexture,ot)}O=-1};function Uu(A){let Y=Zt.get(A);return(Y.__readFormat!==A.format||Y.__readType!==A.type)&&(Y.__readFormat=A.format,Y.__readType=A.type,Y.__formatReadable=xe.textureFormatReadable(A.format),Y.__typeReadable=xe.textureTypeReadable(A.type)),Y}this.readRenderTargetPixels=function(A,Y,ot,et,nt,Ut,Vt,Nt=0){if(!(A&&A.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ht=Ht[Vt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){Pt.bindFramebuffer(q.FRAMEBUFFER,Ht);try{let Yt=A.textures[Nt],re=Yt.format,ue=Yt.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Nt);let Wt=Uu(Yt);if(Wt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-et&&ot>=0&&ot<=A.height-nt&&q.readPixels(Y,ot,et,nt,ut.convert(re),ut.convert(ue),Ut)}finally{let Yt=N!==null?Zt.get(N).__webglFramebuffer:null;Pt.bindFramebuffer(q.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(A,Y,ot,et,nt,Ut,Vt,Nt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ht=Ht[Vt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(Y>=0&&Y<=A.width-et&&ot>=0&&ot<=A.height-nt){Pt.bindFramebuffer(q.FRAMEBUFFER,Ht);let Yt=A.textures[Nt],re=Yt.format,ue=Yt.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Nt);let Wt=Uu(Yt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,de),q.bufferData(q.PIXEL_PACK_BUFFER,Ut.byteLength,q.STREAM_READ),q.readPixels(Y,ot,et,nt,ut.convert(re),ut.convert(ue),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let He=N!==null?Zt.get(N).__webglFramebuffer:null;Pt.bindFramebuffer(q.FRAMEBUFFER,He);let Ce=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await sf(q,Ce,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,de),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ut),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(de),q.deleteSync(Ce),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Y=null,ot=0){let et=Math.pow(2,-ot),nt=Math.floor(A.image.width*et),Ut=Math.floor(A.image.height*et),Vt=Y!==null?Y.x:0,Nt=Y!==null?Y.y:0;Qt.setTexture2D(A,0),q.copyTexSubImage2D(q.TEXTURE_2D,ot,0,0,Vt,Nt,nt,Ut),Pt.unbindTexture()},this.copyTextureToTexture=function(A,Y,ot=null,et=null,nt=0,Ut=0){let Vt,Nt,Ht,Yt,re,ue,Wt,de,He,Ce=A.isCompressedTexture?A.mipmaps[Ut]:A.image;if(ot!==null)Vt=ot.max.x-ot.min.x,Nt=ot.max.y-ot.min.y,Ht=ot.isBox3?ot.max.z-ot.min.z:1,Yt=ot.min.x,re=ot.min.y,ue=ot.isBox3?ot.min.z:0;else{let _e=Math.pow(2,-nt);Vt=Math.floor(Ce.width*_e),Nt=Math.floor(Ce.height*_e),A.isDataArrayTexture?Ht=Ce.depth:A.isData3DTexture?Ht=Math.floor(Ce.depth*_e):Ht=1,Yt=0,re=0,ue=0}et!==null?(Wt=et.x,de=et.y,He=et.z):(Wt=0,de=0,He=0);let Ae=ut.convert(Y.format),on=ut.convert(Y.type),Xt;Y.isData3DTexture?(Qt.setTexture3D(Y,0),Xt=q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Qt.setTexture2DArray(Y,0),Xt=q.TEXTURE_2D_ARRAY):(Qt.setTexture2D(Y,0),Xt=q.TEXTURE_2D),Pt.activeTexture(q.TEXTURE0),Pt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Y.flipY),Pt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Pt.pixelStorei(q.UNPACK_ALIGNMENT,Y.unpackAlignment);let fn=Pt.getParameter(q.UNPACK_ROW_LENGTH),Me=Pt.getParameter(q.UNPACK_IMAGE_HEIGHT),Qi=Pt.getParameter(q.UNPACK_SKIP_PIXELS),ln=Pt.getParameter(q.UNPACK_SKIP_ROWS),Va=Pt.getParameter(q.UNPACK_SKIP_IMAGES);Pt.pixelStorei(q.UNPACK_ROW_LENGTH,Ce.width),Pt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ce.height),Pt.pixelStorei(q.UNPACK_SKIP_PIXELS,Yt),Pt.pixelStorei(q.UNPACK_SKIP_ROWS,re),Pt.pixelStorei(q.UNPACK_SKIP_IMAGES,ue);let Di=A.isDataArrayTexture||A.isData3DTexture,ts=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isDepthTexture){let _e=Zt.get(A),en=Zt.get(Y),zn=Zt.get(_e.__renderTarget),Ue=Zt.get(en.__renderTarget);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,zn.__webglFramebuffer),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ye=0;Ye<Ht;Ye++)Di&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Zt.get(A).__webglTexture,nt,ue+Ye),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Zt.get(Y).__webglTexture,Ut,He+Ye)),q.blitFramebuffer(Yt,re,Yt+Vt,re+Nt,Wt,de,Wt+Vt,de+Nt,q.DEPTH_BUFFER_BIT,q.NEAREST);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(nt!==0||A.isRenderTargetTexture||Zt.has(A)){let _e=Zt.get(A),en=Zt.get(Y);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,v),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,b);for(let zn=0;zn<Ht;zn++)Di?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,_e.__webglTexture,nt,ue+zn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,_e.__webglTexture,nt),ts?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,en.__webglTexture,Ut,He+zn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,en.__webglTexture,Ut),nt!==0?q.blitFramebuffer(Yt,re,Yt+Vt,re+Nt,Wt,de,Wt+Vt,de+Nt,q.COLOR_BUFFER_BIT,q.NEAREST):ts?q.copyTexSubImage3D(Xt,Ut,Wt,de,He+zn,Yt,re,Vt,Nt):q.copyTexSubImage2D(Xt,Ut,Wt,de,Yt,re,Vt,Nt);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ts?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(Xt,Ut,Wt,de,He,Vt,Nt,Ht,Ae,on,Ce.data):Y.isCompressedArrayTexture?q.compressedTexSubImage3D(Xt,Ut,Wt,de,He,Vt,Nt,Ht,Ae,Ce.data):q.texSubImage3D(Xt,Ut,Wt,de,He,Vt,Nt,Ht,Ae,on,Ce):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ut,Wt,de,Vt,Nt,Ae,on,Ce.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ut,Wt,de,Ce.width,Ce.height,Ae,Ce.data):q.texSubImage2D(q.TEXTURE_2D,Ut,Wt,de,Vt,Nt,Ae,on,Ce);Pt.pixelStorei(q.UNPACK_ROW_LENGTH,fn),Pt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Me),Pt.pixelStorei(q.UNPACK_SKIP_PIXELS,Qi),Pt.pixelStorei(q.UNPACK_SKIP_ROWS,ln),Pt.pixelStorei(q.UNPACK_SKIP_IMAGES,Va),Ut===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&q.generateMipmap(Xt),Pt.unbindTexture()},this.initRenderTarget=function(A){Zt.get(A).__webglFramebuffer===void 0&&Qt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Qt.setTextureCube(A,0):A.isData3DTexture?Qt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Qt.setTexture2DArray(A,0):Qt.setTexture2D(A,0),Pt.unbindTexture()},this.resetState=function(){I=0,L=0,N=null,Pt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var je={none:{en:"Empty",ko:"\uBE44\uC6C0",w:0,kw:0,crew:0,len:0,h:0},gun127:{en:"Main gun, 127 mm class",ko:"\uC8FC\uD3EC 127 mm\uAE09",w:38,kw:60,crew:4,len:9,h:2,kind:"gun",cal:127},gun76:{en:"Gun, 76 mm class",ko:"\uD568\uD3EC 76 mm\uAE09",w:8,kw:30,crew:3,len:6,h:1.6,kind:"gun",cal:76},gun57:{en:"Gun, 57 mm class",ko:"\uD568\uD3EC 57 mm\uAE09",w:7,kw:25,crew:2,len:5,h:1.4,kind:"gun",cal:57},gun40:{en:"Gun, 40 mm class",ko:"\uD568\uD3EC 40 mm\uAE09",w:3.5,kw:12,crew:2,len:4,h:1.1,kind:"gun",cal:40},rws30:{en:"Remote weapon station, 30 mm",ko:"\uC6D0\uACA9 \uBB34\uC7A5, 30 mm",w:1.5,kw:6,crew:1,len:2.5,h:.8,kind:"rws"},rws12:{en:"Remote weapon station, 12.7 mm",ko:"\uC6D0\uACA9 \uBB34\uC7A5, 12.7 mm",w:.4,kw:2,crew:0,len:1.5,h:.5,kind:"rws",small:!0},ciws:{en:"Close-in weapon system",ko:"\uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30",w:6,kw:40,crew:1,len:4,h:1.6,kind:"ciws"},ram:{en:"Short-range SAM launcher",ko:"\uB2E8\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C \uBC1C\uC0AC\uB300",w:6,kw:20,crew:1,len:4,h:1.5,kind:"sam"},vls16:{en:"Vertical launcher, 16 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 16\uC140",w:45,kw:40,crew:2,len:6,h:-1.5,kind:"vls",cells:16},vls32:{en:"Vertical launcher, 32 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 32\uC140",w:90,kw:70,crew:3,len:10,h:-1.5,kind:"vls",cells:32},vls64:{en:"Vertical launcher, 64 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 64\uC140",w:180,kw:120,crew:4,len:18,h:-1.5,kind:"vls",cells:64},ssm4:{en:"Anti-ship missiles, 4 canisters",ko:"\uB300\uD568 \uBBF8\uC0AC\uC77C 4\uBC1C",w:7,kw:8,crew:0,len:6,h:1.2,kind:"ssm",n:4},ssm8:{en:"Anti-ship missiles, 8 canisters",ko:"\uB300\uD568 \uBBF8\uC0AC\uC77C 8\uBC1C",w:14,kw:12,crew:1,len:7,h:1.2,kind:"ssm",n:8},radar2d:{en:"Rotating search radar",ko:"\uD68C\uC804\uC2DD \uD0D0\uC0C9 \uB808\uC774\uB354",w:4,kw:60,crew:2,len:0,h:1.2,kind:"radar"},aesa:{en:"Fixed 4-face AESA radar",ko:"\uACE0\uC815\uC2DD 4\uBA74 AESA \uB808\uC774\uB354",w:28,kw:650,crew:6,len:0,h:2.5,kind:"aesa"},navrad:{en:"Navigation radar only",ko:"\uD56D\uD574 \uB808\uC774\uB354\uB9CC",w:.4,kw:4,crew:0,len:0,h:.6,kind:"nav",small:!0},eoir:{en:"Electro-optical director",ko:"\uC804\uC790\uAD11\uD559 \uCD94\uC801 \uC7A5\uBE44",w:.6,kw:3,crew:1,len:1.5,h:.6,kind:"eoir",small:!0},sonarH:{en:"Hull-mounted sonar",ko:"\uC120\uCCB4 \uACE0\uC815 \uC18C\uB098",w:22,kw:110,crew:3,len:0,h:0,kind:"sonar"},sonarT:{en:"Towed array sonar",ko:"\uC608\uC778 \uC18C\uB098",w:26,kw:90,crew:3,len:6,h:.8,kind:"towed"},sonarHT:{en:"Hull + towed sonar",ko:"\uC120\uCCB4 + \uC608\uC778 \uC18C\uB098",w:48,kw:200,crew:5,len:6,h:.5,kind:"sonarboth"},heli:{en:"Helicopter deck + hangar",ko:"\uD5EC\uAE30 \uAC11\uD310 + \uACA9\uB0A9\uACE0",w:130,kw:80,crew:18,len:34,h:3,kind:"heli"},helideck:{en:"Helicopter deck only",ko:"\uD5EC\uAE30 \uAC11\uD310\uB9CC",w:40,kw:20,crew:4,len:20,h:.5,kind:"helideck"},uav:{en:"UAV deck + small hangar",ko:"\uBB34\uC778\uAE30 \uAC11\uD310 + \uC18C\uD615 \uACA9\uB0A9\uACE0",w:25,kw:25,crew:4,len:14,h:1.8,kind:"uav"},rhib:{en:"Boats (RHIB) \xD72",ko:"\uACE0\uC18D \uB2E8\uC815 \xD72",w:7,kw:10,crew:0,len:9,h:2,kind:"rhib"},tt3:{en:"Torpedo tubes \xD72 triple",ko:"\uC5B4\uB8B0 \uBC1C\uC0AC\uAD00 3\uC5F0\uC7A5 \xD72",w:5,kw:6,crew:1,len:3,h:.8,kind:"tt"},decoy:{en:"Decoy launchers \xD74",ko:"\uAE30\uB9CC\uCCB4 \uBC1C\uC0AC\uB300 \xD74",w:2,kw:3,crew:0,len:2,h:.5,kind:"decoy"},bay:{en:"Mission bay (2 containers)",ko:"\uC784\uBB34 \uBAA8\uB4C8 \uACF5\uAC04 (\uCEE8\uD14C\uC774\uB108 2\uAC1C)",w:40,kw:50,crew:4,len:14,h:1.3,kind:"bay"}},gs=[{id:"A",en:"Fore deck (A)",ko:"\uC55E\uAC11\uD310 (A)",opts:["none","gun127","gun76","gun57","gun40","rws30","rws12","ram","vls16","vls32"]},{id:"B",en:"Raised deck before bridge (B)",ko:"\uD568\uAD50 \uC55E \uC0C1\uAC11\uD310 (B)",opts:["none","vls16","vls32","vls64","ciws","ram","gun40","rws30","ssm4","ssm8"]},{id:"BR",en:"Bridge roof",ko:"\uD568\uAD50 \uC9C0\uBD95",opts:["none","eoir","ciws","rws30","rws12"]},{id:"M",en:"Mast",ko:"\uB9C8\uC2A4\uD2B8",opts:["navrad","radar2d","aesa"]},{id:"M1",en:"Midships, forward",ko:"\uC911\uC559\uBD80 \uC55E",opts:["none","ssm4","ssm8","vls16","vls32","ciws","ram","bay"]},{id:"M2",en:"Midships, aft",ko:"\uC911\uC559\uBD80 \uB4A4",opts:["none","ssm4","ssm8","vls16","vls32","ram","bay"]},{id:"SD",en:"Ship sides",ko:"\uC120\uCE21",opts:["none","rhib","tt3","decoy"],multi:!0},{id:"H",en:"Hangar roof",ko:"\uACA9\uB0A9\uACE0 \uC9C0\uBD95",opts:["none","ciws","ram","gun40","rws30"]},{id:"AF",en:"Aft deck",ko:"\uB4B7\uAC11\uD310",opts:["none","heli","helideck","uav","bay","gun76","gun57","rws30","vls16"]},{id:"SN",en:"Sonar",ko:"\uC18C\uB098",opts:["none","sonarH","sonarT","sonarHT"]}],pr={codad:{en:"Diesel (CODAD)",ko:"\uB514\uC824 (CODAD)",tPerMW:14,sfc:205,eta:.62},codag:{en:"Diesel + gas turbine (CODAG)",ko:"\uB514\uC824 + \uAC00\uC2A4\uD130\uBE48 (CODAG)",tPerMW:9,sfc:215,eta:.62},cogag:{en:"Gas turbines (COGAG)",ko:"\uAC00\uC2A4\uD130\uBE48 (COGAG)",tPerMW:7,sfc:260,eta:.62},iep:{en:"Integrated electric",ko:"\uD1B5\uD569 \uC804\uAE30 \uCD94\uC9C4",tPerMW:13,sfc:210,eta:.6},jet:{en:"Diesel + waterjets",ko:"\uB514\uC824 + \uC6CC\uD130\uC81C\uD2B8",tPerMW:10,sfc:210,eta:.62}},qf={mono:{en:"Monohull",ko:"\uB2E8\uB3D9\uC120"},cat:{en:"Catamaran",ko:"\uC30D\uB3D9\uC120"},tri:{en:"Trimaran",ko:"\uC0BC\uB3D9\uC120"}},nu={haze:{en:"Haze grey",ko:"\uD5E4\uC774\uC988 \uADF8\uB808\uC774",hull:"#8e979f",deck:"#5b636b"},dark:{en:"Dark grey",ko:"\uB2E4\uD06C \uADF8\uB808\uC774",hull:"#5f676e",deck:"#3d4349"},blue:{en:"Blue grey",ko:"\uBE14\uB8E8 \uADF8\uB808\uC774",hull:"#71808f",deck:"#4a5561"},light:{en:"Light grey",ko:"\uB77C\uC774\uD2B8 \uADF8\uB808\uC774",hull:"#b5bcc2",deck:"#6b737a"},black:{en:"Stealth black",ko:"\uC2A4\uD154\uC2A4 \uBE14\uB799",hull:"#2f3439",deck:"#25292d"}},xs={usv:{en:"Unmanned surface vessel",ko:"\uBB34\uC778 \uC218\uC0C1\uC815",hull:"mono",L:16,B:4.4,D:2.3,vmax:35,vcr:15,range:600,prop:"jet",crewless:!0,paint:"dark",eq:{A:"rws12",BR:"eoir",M:"navrad",SD:[]}},patrol:{en:"Coastal patrol boat",ko:"\uC5F0\uC548 \uACBD\uBE44\uC815",hull:"mono",L:45,B:8,D:4.6,vmax:30,vcr:15,range:1500,prop:"jet",paint:"haze",eq:{A:"gun40",BR:"eoir",M:"radar2d",M2:"rws12",SD:["rhib"]}},corvette:{en:"Corvette",ko:"\uCD08\uACC4\uD568",hull:"mono",L:90,B:12,D:7.4,vmax:28,vcr:15,range:4e3,prop:"codad",paint:"haze",eq:{A:"gun76",B:"ram",BR:"eoir",M:"radar2d",M1:"ssm8",SD:["rhib","tt3","decoy"],AF:"uav",SN:"sonarH"}},frigate:{en:"Frigate",ko:"\uD638\uC704\uD568",hull:"mono",L:130,B:16,D:10,vmax:28,vcr:16,range:4500,prop:"codag",paint:"haze",eq:{A:"gun127",B:"vls16",BR:"eoir",M:"aesa",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}},destroyer:{en:"Destroyer",ko:"\uAD6C\uCD95\uD568",hull:"mono",L:165,B:20,D:12.5,vmax:30,vcr:18,range:6e3,prop:"cogag",paint:"blue",eq:{A:"gun127",B:"vls64",BR:"ciws",M:"aesa",M1:"ssm8",M2:"vls32",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}},trimaran:{en:"Littoral trimaran",ko:"\uC5F0\uC548 \uC804\uD22C \uC0BC\uB3D9\uC120",hull:"tri",L:120,B:30,D:9,vmax:40,vcr:18,range:3500,prop:"jet",paint:"light",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"bay",H:"ram",AF:"heli",SD:["rhib","decoy"]}},cat:{en:"Fast attack catamaran",ko:"\uACE0\uC18D \uC30D\uB3D9 \uBBF8\uC0AC\uC77C\uC815",hull:"cat",L:40,B:12,D:4.5,vmax:38,vcr:18,range:1200,prop:"jet",paint:"black",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"ssm4",SD:["decoy"]}}};var an=[.1,.22,.36,.5,.64,.78,.9],tc=an.length,Fn=(n,t,e)=>Math.max(t,Math.min(e,n)),Py=.42,Iy=.96,On={Cp:[.52,.74],Cm:[.62,.94],lcb:[-6,2],cwp:[0,.86],wT:[.3,.98],tT:[0,.6],iE:[0,30],rake:[0,2.5],sheer:[0,.5],flare:[0,.6],fore:[.04,.3],bump:[-.7,1.5]};function nc(n,t){let e={Cp:.62,Cm:.8,lcb:-2,cwp:0,iE:0,wT:.72,tT:.22,rake:.9,sheer:.16,flare:.22,fore:.12};return t<50&&(e={...e,Cp:.66,Cm:.76,lcb:-4,wT:.84,tT:.42,rake:.7,sheer:.12,flare:.15,fore:.16}),n==="cat"&&(e={...e,Cp:.64,Cm:.74,lcb:-3,wT:.7,tT:.36}),n==="tri"&&(e={...e,Cp:.6,Cm:.76,lcb:-2.5,wT:.62,tT:.28,rake:.4}),e.sac=new Array(tc).fill(0),e.wl=new Array(tc).fill(0),e.lock=!0,e}function Zf(n){let t=[[.18,.54],[.25,.56],[.3,.59],[.35,.615],[.4,.635],[.45,.645],[.5,.65],[.8,.65]],e=t[t.length-1][1];for(let s=1;s<t.length;s++)if(n<=t[s][0]){let[r,a]=t[s-1],[o,c]=t[s];e=a+(c-a)*Fn((n-r)/(o-r),0,1);break}let i=Fn(-(n-.2)*12,-5,.5);return{Cp:Math.round(e*1e3)/1e3,lcb:Math.round(i*10)/10}}var Ly=1;function Dy(n,t,e,i,s,r,a){let o=i*s*n*t*e,c=n*(1-i+.06*i*a/(4*i-1)),l=Math.exp(-Math.pow(n/t,.80856)*Math.pow(1-r,.30484)*Math.pow(Math.max(.01,1-i-.0225*a),.6367)*Math.pow(c/t,.34574)*Math.pow(100*o/(n*n*n),.16302));return Fn(1+89*l,4,30)}var Ny=n=>Fn((n-.62)*2.2,0,.26),Ra=(n,t)=>n<=0?1:n>=1?0:Math.pow(Math.cos(Math.PI/2*n),2*t),Uy=.14;function Ca(n){return!n||!n.some(t=>t)?null:t=>{let e=0;for(let i=0;i<tc;i++)if(n[i]){let s=(t-an[i])/Uy;e+=n[i]*Math.exp(-s*s)}return e*(1-Math.exp(-((t/.07)**2)))}}var Ql=.03,Fy=n=>n<=1-Ql?n:n>=1+Ql?1:n-(n-(1-Ql))**2/(4*Ql),Oy=(n,t,e)=>(n>e-.03&&(n=n>=e+.03?e:n-(n-(e-.03))**2/(4*.03)),n<t+.03&&(n=n<=t-.03?t:n+(t+.03-n)**2/(4*.03)),n),mr=.5,ec=.8,Jf=n=>n<=0?0:n>=1?1:n*n*(3-2*n),$f=(n,t)=>1-Math.pow(1-n,t/(1-t)),Yf=(n,t)=>{if(t>=.5){let e=(t-.5)*6;return e*n*(2-n)+(1-e)*n}return Math.pow(n,1/t-1)},By=n=>n>=.5?1-(n-.5)*6:1/n-1;function iu(n,t){if(n<=0)return 0;if(n>=1)return 1;if(t>=ec)return $f(n,t);if(t<=mr)return Yf(n,t);let e=Jf((t-mr)/(ec-mr));return e*$f(n,t)+(1-e)*Yf(n,t)}function ky(n){if(n>=ec)return 0;let t=By(n);return n<=mr?t:(1-Jf((n-mr)/(ec-mr)))*t}function zy(n){let t=n.F,e=n.L,i=n.D,s=Fn(n.Td,.05*i,.95*i),r=t.sheer,a=t.rake,o=i*(1+r),c=Math.max(.6*e,e-a*(o-s)),l=c,h=t.Cm,u=Ny(t.Cp),d=.5-u/2,f=.5+u/2,p=Math.min(.5,u+.1),x=.5-p/2,g=.5+p/2,m=t.wT,S=t.tT,C=Fn(S*m,0,.9),y=t.sac||[],w=t.wl||[],P=1-a*s/l,_=Math.min(1-t.fore,P-.02),T=_-2*P+1,B=2*(P-_),U=rt=>{if(rt<=_)return 1;if(rt>=1)return 0;let xt;return Math.abs(T)<1e-9?xt=(rt-_)/B:xt=(-B+Math.sqrt(Math.max(0,B*B-4*T*(_-rt))))/(2*T),1-xt*xt},D=null,H=null,M=(rt,xt,St)=>rt>=d&&rt<=f?1:rt>f?Ra((rt-f)/(1-f),xt):C+(1-C)*Ra((d-rt)/d,St),v=t.iE>0?t.iE:Dy(l,n.b,s,t.Cp,h,t.cwp>0?t.cwp:.74,t.lcb),b=Fn(Math.tan(v*Math.PI/180)*(1-g)*l/(n.b/2*(Math.PI/2)),0,1),I=(rt,xt,St)=>{if(rt>=x&&rt<=g)return 1;if(rt>g){let K=(rt-g)/(1-g);return(1-b)*Ra(K,Math.max(.5,xt))+b*Ra(K,.5)}return m+(1-m)*Ra((x-rt)/x,St)};function L(rt,xt){let St=Math.max(0,I(rt,xt.qf,xt.qa)*(H?1+H(rt):1)/(xt.nW||1)),K=Math.max(0,M(rt,xt.pf,xt.pa)*(D?1+D(rt):1)/(xt.nA||1));if(St<1e-5||K<1e-6)return{a:0,w:St,t:rt>.5?U(rt):0,sg:.5};let j;if(rt<=.5?j=Fy(K/St):j=U(rt),j<1e-5)return{a:0,w:St,t:j,sg:.5};let Z=Oy(K*h/(St*j),Py,Iy);return{a:Z*St*j/h,w:St,t:j,sg:Z}}let N=160;function O(rt){let xt=0,St=0,K=0;for(let j=0;j<=N;j++){let Z=j/N,lt=j===0||j===N?1:j%2?4:2,ht=L(Z,rt);xt+=lt*ht.a,St+=lt*ht.a*Z,K+=lt*ht.w}return xt/=3*N,St/=3*N,K/=3*N,{Cp:xt,lcb:(St/Math.max(1e-9,xt)-.5)*100,Cwp:K}}let k={Cp:t.Cp,lcb:t.lcb,Cwp:t.cwp>0?t.cwp:null},V=rt=>{if(rt.nA=1,rt.nW=1,!D&&!H)return rt;let xt=0,St=0;for(let K=0;K<=120;K++){let j=K/120;D&&(xt=Math.max(xt,M(j,rt.pf,rt.pa)*(1+D(j)))),H&&(St=Math.max(St,I(j,rt.qf,rt.qa)*(1+H(j))))}return rt.nA=Math.max(1,xt),rt.nW=Math.max(1,St),rt},X=rt=>{let xt={pf:rt?rt.pf:1,pa:rt?rt.pa:1,k:rt?rt.k:.6};xt.qf=xt.k*xt.pf,xt.qa=xt.k*xt.pa;let St=(j,Z,lt)=>{let ht=V({pf:j,pa:Z,k:lt,qf:lt*j,qa:lt*Z});return Object.assign(ht,O(ht))},K=()=>{if(k.Cwp==null){xt.k=Ly;return}let j=Math.log(.05),Z=Math.log(4);for(let lt=0;lt<28;lt++){let ht=(j+Z)/2;St(xt.pf,xt.pa,Math.exp(ht)).Cwp>k.Cwp?j=ht:Z=ht}xt.k=Math.exp((j+Z)/2)};for(let j=0;j<5;j++){K();let Z=[Math.log(xt.pf),Math.log(xt.pa)];for(let lt=0;lt<12;lt++){let ht=St(Math.exp(Z[0]),Math.exp(Z[1]),xt.k),At=[ht.Cp-k.Cp,(ht.lcb-k.lcb)/100];if(Math.abs(At[0])<2e-5&&Math.abs(At[1])<2e-5)break;let _t=.001,Bt=St(Math.exp(Z[0]+_t),Math.exp(Z[1]),xt.k),kt=St(Math.exp(Z[0]),Math.exp(Z[1]+_t),xt.k),qt=[[(Bt.Cp-ht.Cp)/_t,(kt.Cp-ht.Cp)/_t],[(Bt.lcb-ht.lcb)/100/_t,(kt.lcb-ht.lcb)/100/_t]],zt=qt[0][0]*qt[1][1]-qt[0][1]*qt[1][0];if(Math.abs(zt)<1e-12)break;let ie=(qt[1][1]*At[0]-qt[0][1]*At[1])/zt,q=(-qt[1][0]*At[0]+qt[0][0]*At[1])/zt,ve=Math.max(Math.abs(ie),Math.abs(q));ve>.6&&(ie*=.6/ve,q*=.6/ve),Z=[Fn(Z[0]-ie,Math.log(.25),Math.log(6)),Fn(Z[1]-q,Math.log(.25),Math.log(6))]}xt.pf=Math.exp(Z[0]),xt.pa=Math.exp(Z[1])}return K(),xt.qf=xt.k*xt.pf,xt.qa=xt.k*xt.pa,V(xt)},Q=X(),W=y.some(rt=>rt),it=w.some(rt=>rt),at=null,vt=null;if(W||it)if(t.lock===!1)D=W?Ca(y):null,H=it?Ca(w):null,Q=V(Q);else{let rt=(j,Z)=>{let lt=j.some(ht=>ht)?Ca(j):null;return ht=>{let At=Math.sin(2*Math.PI*ht);return(lt?lt(ht):0)+Z[0]*At*At+(Z[1]||0)*At*Math.abs(At)}},xt=(j,Z,lt)=>{let ht=new Array(j).fill(0);for(let At=0;At<10;At++){Z(ht);let _t=lt();if(_t.every(zt=>Math.abs(zt)<1e-6))break;let Bt=_t.map(()=>new Array(j).fill(0)),kt=.01;for(let zt=0;zt<j;zt++){let ie=ht.slice();ie[zt]+=kt,Z(ie),lt().forEach((q,ve)=>{Bt[ve][zt]=(q-_t[ve])/kt})}let qt;if(j===1)qt=[_t[0]/(Bt[0][0]||1e-12)];else{let zt=Bt[0][0]*Bt[1][1]-Bt[0][1]*Bt[1][0]||1e-12;qt=[(Bt[1][1]*_t[0]-Bt[0][1]*_t[1])/zt,(-Bt[1][0]*_t[0]+Bt[0][0]*_t[1])/zt]}for(let zt=0;zt<j;zt++)ht[zt]=Fn(ht[zt]-qt[zt],-.8,.8)}return Z(ht),ht},St=W?y:new Array(tc).fill(0);it&&(k.Cwp!=null?vt=xt(1,j=>{H=rt(w,j),Q=V(Q)},()=>[O(Q).Cwp-k.Cwp]):(H=Ca(w),Q=V(Q))),D=W?Ca(y):null,at=xt(2,j=>{D=rt(St,j),Q=V(Q)},()=>{let j=O(Q);return[j.Cp-k.Cp,(j.lcb-k.lcb)/100]});let K=O(Q);(Math.abs(K.Cp-k.Cp)>2e-5||Math.abs(K.lcb-k.lcb)>.002||k.Cwp!=null&&Math.abs(K.Cwp-k.Cwp)>2e-5)&&(Q=X(Q))}let yt=O(Q);return{iE:v,beta:b,L:e,D:i,Td:s,xs:c,Lwl:l,Cm:h,rake:a,sheer:r,Dbow:o,uff:_,uc:P,aT:C,wT:m,tT:S,S:Q,got:yt,tgt:k,compA:at,compW:vt,station:rt=>L(rt,Q),tF:U,flare:t.flare}}function ic(n){let t=Object.assign({x0:0,y0:0,z0:0},n),e=zy({L:t.L,b:t.b,D:t.D,Td:t.Td,F:t.F}),i=t.L,s=t.D,r=t.b/2,a=e.Td,o=e.xs,c=e.rake,l=Fn(1-1.2*e.flare,.25,1),h=321,u=i/(h-1),d=new Float64Array(h),f=new Float64Array(h),p=new Float64Array(h),x=new Float64Array(h),g=new Float64Array(h),m=D=>e.station(D).w,S=(D,H,M)=>(D+H+Math.sqrt((D-H)*(D-H)+M*M))/2;for(let D=0;D<h;D++){let H=D*u;if(H<=o){let I=e.station(H/o);f[D]=r*I.w,d[D]=a*(1-I.t),p[D]=I.sg}else f[D]=0,d[D]=c>1e-6?a+(H-o)/c:1e9,p[D]=.5;let M=H/i,v=r*Math.pow(Math.max(0,m(Math.min(1,M*1))),l),b=.02*r*Math.min(1,5*(1-Math.max(v,f[D])/r))+1e-9;x[D]=Math.min(r,S(v,f[D],b)),g[D]=s*(1+e.sheer*Math.pow(Math.max(0,(M-.5)/.5),2))}let C=(D,H)=>{let M=Fn(H/u,0,h-1),v=Math.min(h-2,Math.floor(M)),b=M-v;return D[v]+(D[v+1]-D[v])*b},y=D=>s*(1+e.sheer*Math.pow(Math.max(0,(D-.5)/.5),2)),w=D=>{if(D>=a)return Math.min(i,o+c*(D-a));let H=Math.sqrt(Math.max(0,D/a));return o*((1-H)*(1-H)*e.uff+2*H*(1-H)*e.uc+H*H)};function P(D,H){if(D<0||D>i)return 0;let M=C(d,D);if(H<M)return 0;let v=C(g,D);if(H>v+1e-9||D>o&&D>w(H)+1e-9)return 0;let b=C(f,D);if(H<=a){if(b<=0)return 0;let at=a-M;return at<=1e-9?b:b*iu((H-M)/at,C(p,D))}let I=Math.max(a,M),L=C(x,D),N=v-I;if(N<=1e-9)return b;let O=a-M,k=H-I,V=b>0&&O>1e-9?b*ky(C(p,D))/O:0,X=1.2*Math.max(0,L-b)/N,Q=.15*X+1e-6;V=(V+X-Math.sqrt((V-X)*(V-X)+Q*Q))/2;let W=k/N,it=1-W;return b+(L-b)*W*W+V*N*W*it*it*it*it}let _=D=>Math.min(C(d,D*i),y(D)),T=Math.atan(r*m(.98)/(.02*o))*180/Math.PI,B={iEset:e.iE,beta:e.beta,Td:a,Lwl:o,xs:o,target:e.tgt,got:e.got,Cm:e.Cm,iE:T,aT:e.aT,solver:e.S,uff:e.uff};return Object.assign(t,{hb:P,deckH:y,keel:_,stemX:w,lwlAt:D=>{let H=0;if(D<C(d,0)){let M=0,v=o*.5;for(let b=0;b<30;b++){let I=(M+v)/2;C(d,I)>D?M=I:v=I}H=v}return[H,w(D)]},form:B,curves:{station:e.station,xs:o}})}var _s=[0,.15,.3,.45,.6,.75,.9],Hy=["rake","cut","sheer","flare","qAft","qMid","qFwd"];function Gy(n,t){let e=n.length,i=[],s=new Array(e);for(let r=0;r<e-1;r++)i.push((t[r+1]-t[r])/(n[r+1]-n[r]));s[0]=i[0],s[e-1]=i[e-2];for(let r=1;r<e-1;r++)s[r]=i[r-1]*i[r]<=0?0:(i[r-1]+i[r])/2;for(let r=0;r<e-1;r++){if(i[r]===0){s[r]=s[r+1]=0;continue}let a=s[r]/i[r],o=s[r+1]/i[r],c=a*a+o*o;if(c>9){let l=3/Math.sqrt(c);s[r]=l*a*i[r],s[r+1]=l*o*i[r]}}return r=>{if(r<=n[0])return t[0];if(r>=n[e-1])return t[e-1];let a=0;for(;r>n[a+1];)a++;let o=n[a+1]-n[a],c=(r-n[a])/o,l=c*c,h=l*c;return(2*h-3*l+1)*t[a]+(h-2*l+c)*o*s[a]+(-2*h+3*l)*t[a+1]+(h-l)*o*s[a+1]}}function Vy(n){return _s.map(t=>t<.4?n+(1-n)*Math.sin(Math.PI/2*(t/.4)):t<.56?1:Math.pow(Math.cos(Math.PI/2*((t-.56)/.44)),.95))}function Ri(n){let t=Object.assign({x0:0,y0:0,z0:0,tw:.78,rake:.9,sheer:.16,flare:.22,qMid:6,qFwd:1.3,qAft:3,cut:.45},n),e=t.D,i=t.L,s=t.b/2,r=u=>e*(1+t.sheer*Math.pow(Math.max(0,(u-.5)/.5),2)),a=u=>u<.14?e*.4*t.cut*Math.pow(1-u/.14,1.6):0,o=r(1),c=Array.isArray(t.plan)&&t.plan.length===_s.length?Gy([..._s,1],[...t.plan.map(u=>Math.min(1,Math.max(0,u))),0]):null,l=u=>i-t.rake*o*Math.max(0,1-u/o);function h(u,d){if(u<0||u>i)return 0;let f=u/i,p=a(f),x=r(f);if(d<p||d>x+1e-9)return 0;let g=l(d);if(u>g)return 0;let m=u/g,S=a(0),C=t.tw*Math.sqrt(Math.min(1,Math.max(0,(d-S)/(.35*e)))),y;c?y=Math.max(0,c(m)-(t.tw-C)*Math.max(0,1-m/.4)):m<.4?y=C+(1-C)*Math.sin(Math.PI/2*(m/.4)):m<.56?y=1:y=Math.pow(Math.cos(Math.PI/2*((m-.56)/.44)),.95);let w=Math.min(1,Math.max(0,(d-p)/(x-p))),P=f>.5?t.qMid+(t.qFwd-t.qMid)*Math.min(1,(f-.5)/.4):t.qAft+(t.qMid-t.qAft)*Math.min(1,f/.45),_=1-Math.pow(1-w,P),T=Math.max(0,(f-.45)/.55);return _*=1+t.flare*T*Math.max(0,w-.45),Math.max(0,s*y*_)}return Object.assign(t,{hb:h,deckH:r,keel:a,stemX:l})}function Kf(n,t){let e=Object.assign({tw:.78,rake:.9,sheer:.16,flare:.22,qMid:6,qFwd:1.3,qAft:3,cut:.45},t<50?{tw:.9,rake:.7,sheer:.12,flare:.15,qMid:4,qFwd:1.5,qAft:2.2,cut:.2}:{},n==="cat"?{qMid:3,qAft:2,tw:.75}:n==="tri"?{qMid:3.2,qAft:2.2,tw:.7,rake:.4}:{});return{plan:Vy(e.tw),rake:e.rake,cut:e.cut,sheer:e.sheer,flare:e.flare,qAft:e.qAft,qMid:e.qMid,qFwd:e.qFwd}}function Zi(n,t,e,i,s,r){if(r&&r.F){let l=h=>ic({L:t,D:i,Td:r.Td,F:r.F,...h});if(n==="cat"){let h=e*.3,u=e/2-h/2;return[l({b:h,y0:-u}),l({b:h,y0:u})]}if(n==="tri"){let h=Zi(n,t,e,i);return h[0]=l({b:Math.min(e*.4,t/8)}),h}return[l({b:e})]}let o=t<50?{tw:.9,rake:.7,sheer:.12,flare:.15,qMid:4,qFwd:1.5,qAft:2.2,cut:.2}:{},c=s&&Array.isArray(s.plan)?Object.assign({plan:s.plan,tw:s.plan[0]},...Hy.filter(l=>isFinite(s[l])).map(l=>({[l]:+s[l]}))):{};if(s&&Array.isArray(s.plan)){if(n==="cat"){let l=e*.3,h=e/2-l/2;return[-1,1].map(u=>Ri({...o,L:t,b:l,D:i,y0:u*h,qMid:3,qAft:2,tw:.75,...c}))}if(n==="tri"){let l=Zi(n,t,e,i);return l[0]=Ri({...o,L:t,b:Math.min(e*.4,t/8),D:i,qMid:3.2,qAft:2.2,tw:.7,rake:.4,...c}),l}return[Ri({...o,L:t,b:e,D:i,...c})]}if(n==="cat"){let l=e*.3,h=e/2-l/2;return[Ri({...o,L:t,b:l,D:i,y0:-h,qMid:3,qAft:2,tw:.75}),Ri({...o,L:t,b:l,D:i,y0:h,qMid:3,qAft:2,tw:.75})]}if(n==="tri"){let l=Math.min(e*.4,t/8),h=t*.38,u=Math.max(1,e*.07),d=e/2-u/2,f=i*.62,p=i-f;return[Ri({...o,L:t,b:l,D:i,qMid:3.2,qAft:2.2,tw:.7,rake:.4}),Ri({L:h,b:u,D:f,x0:t*.06,y0:-d,z0:p,qMid:2,qFwd:1.2,qAft:1.6,tw:.6,sheer:.05,flare:0,rake:.6,cut:0}),Ri({L:h,b:u,D:f,x0:t*.06,y0:d,z0:p,qMid:2,qFwd:1.2,qAft:1.6,tw:.6,sheer:.05,flare:0,rake:.6,cut:0})]}return[Ri({...o,L:t,b:e,D:i})]}function su(n,t,e=70,i=36){let s=0,r=0,a=0,o=0,c=0,l=0,h=0,u=0,d=0,f=1e9,p=-1e9;for(let S of n){let C=e,y=i,w=S.L/C,P=t-S.z0;if(P<=0)continue;let _=0,T=0,B=0,U=0,D=1e9,H=-1e9,M=0;for(let v=0;v<C;v++){let b=(v+.5)*w,I=P/y,L=0,N=0,O=0,k=null,V=0;for(let Q=0;Q<=y;Q++){let W=Math.min(P,Q*I),it=S.hb(b,W);if(Q<y){let at=(Q+.5)*I,vt=S.hb(b,at);L+=2*vt*I,N+=2*vt*I*at}k!==null&&(it>0||k>0)&&(O+=2*Math.hypot(it-k,W-V)),k===null&&it>0&&(O+=2*it),k=it,V=W}s+=L*w,r+=(N+L*S.z0)*w,a+=L*w*(S.x0+b),h+=O*w;let X=S.hb(b,Math.min(P,S.deckH(b/S.L))*.999);X>0&&(D=Math.min(D,b),H=Math.max(H,b),M=Math.max(M,2*X)),_+=2*X*w,T+=2*X*w*(S.x0+b),B+=(2/3*Math.pow(X,3)+2*X*S.y0*S.y0)*w,U+=2*X*w*Math.pow(S.x0+b,2)}if(o+=_,c+=B,l+=U,a+=0,S.lwlAt){let[v,b]=S.lwlAt(P);u=Math.max(u,b-v),f=Math.min(f,S.x0+v),p=Math.max(p,S.x0+b)}else H>D&&(u=Math.max(u,H-D+w),f=Math.min(f,S.x0+D),p=Math.max(p,S.x0+H));d+=M,a+=0,S._mxw=T}if(s<=0)return{V:0,disp:0};let x=r/s,g=c/s,m=a/s;return{V:s,disp:s*1.025,KB:x,BM:g,LCB:m,Awp:o,S:h*1.02,Lwl:u,Bwl:d,T:t,xa:f}}function Wy(n,t,e){return n<t-.02?e.anti:n<t+e.bt?e.boot:e.hull}function jf(n,t,e,i){let s=new jt,r=new te(e.hull),a=new te("#1d2024"),o=new te("#7a2b23"),c={hull:r,boot:a,anti:o,bt:ge.clamp(.25+n[0].L*.004,.35,.95)};for(let l of n){let d=[],f=[],p=[],x=b=>{let I=b/g,L=I*l.L,N=l.keel(I),O=l.deckH(I),k=[];for(let X=0;X<=30;X++){let Q=N+(O-N)*(X/30);k.push({z:Q,c:Wy(l.z0+Q,t,c),o:1})}let V=X=>Math.min(O,Math.max(N,X-l.z0));return k.push({z:V(t-.02),c:c.anti,o:0},{z:V(t-.02),c:c.boot,o:2},{z:V(t+c.bt),c:c.boot,o:0},{z:V(t+c.bt),c:c.hull,o:2}),k.sort((X,Q)=>X.z-Q.z||X.o-Q.o),k.map(({z:X,c:Q})=>[L,l.hb(L,Math.min(O,X)),X,Q])},g=96,m=[];for(let b=0;b<=96;b++)m.push(x(b));let S=35*2;m.forEach(b=>{for(let I of[1,-1])for(let[L,N,O,k]of b)d.push(l.x0+L,l.z0+O,l.y0+I*N),f.push(k.r,k.g,k.b)});for(let b=0;b<96;b++)for(let I=0;I<2;I++)for(let L=0;L<34;L++){let N=b*S+I*35+L,O=N+S,k=N+1,V=O+1;I===0?p.push(N,O,k,O,V,k):p.push(N,k,O,O,k,V)}let C=new Le;C.setAttribute("position",new pe(d,3)),C.setAttribute("color",new pe(f,3)),C.setIndex(p),C.computeVertexNormals();let y=new be(C,i.hull);y.castShadow=!0,y.receiveShadow=!0,s.add(y);let w=m[0],P=[],_=[],T=[];w.forEach(([b,I,L,N])=>{for(let O of[1,-1])P.push(l.x0,l.z0+L,l.y0+O*I),_.push(N.r,N.g,N.b)});for(let b=0;b<34;b++){let I=b*2,L=I+1,N=I+2,O=I+3;T.push(I,N,L,L,N,O)}let B=new Le;B.setAttribute("position",new pe(P,3)),B.setAttribute("color",new pe(_,3)),B.setIndex(T),B.computeVertexNormals();let U=new be(B,i.hull);U.castShadow=!0,s.add(U);let D=[],H=[];m.forEach(b=>{let[I,L,N]=b[34];D.push(l.x0+I,l.z0+N,l.y0+L,l.x0+I,l.z0+N,l.y0-L)});for(let b=0;b<96;b++){let I=b*2;H.push(I,I+2,I+1,I+1,I+2,I+3)}let M=new Le;M.setAttribute("position",new pe(D,3)),M.setIndex(H),M.computeVertexNormals();let v=new be(M,i.deck);v.receiveShadow=!0,v.castShadow=!0,s.add(v)}return s}function ru(n,t,e=44,i=70,s=36){let r=[];for(let a=1;a<=e;a++)r.push(su(n,t*a/e,i,s));return r}function au(n,t){if(t<=n[0].disp)return{...n[0]};for(let e=1;e<n.length;e++){let i=n[e-1],s=n[e];if(s.disp>=t){let r=(t-i.disp)/Math.max(1e-9,s.disp-i.disp),a={};for(let o in s)a[o]=typeof s[o]=="number"?i[o]+(s[o]-i[o])*r:s[o];return a}}return{...n[n.length-1],sunk:!0}}var sc=1025,Xy=119e-8,ou=9.81,qy=n=>.075/Math.pow(Math.log10(n)-2,2);function Qf(n,t,e,i=24){let s=e-n.z0;if(s<=0)return 0;let r=0,a=s/i;for(let o=0;o<i;o++)r+=2*n.hb(t,(o+.5)*a)*a;return r}function Pa(n,t){if(n.length>1&&n[0].y0===0&&n[0].form)return Pa([n[0]],su([n[0]],t.T));let e=n[0],i=n[0].y0!==0?n.length:1,s=0;for(let x=1;x<40;x++)s=Math.max(s,Qf(e,e.L*x/40,t.T));let r=Qf(e,.001,t.T),a=t.V/i,o=t.Lwl,c=n.length>1&&i===1?Math.min(t.Bwl,e.b):t.Bwl/i,l=s/Math.max(1e-6,c*t.T),h=a/Math.max(1e-6,s*o),u=a/Math.max(1e-6,o*c*t.T),d=Math.min(.95,t.Awp/i/Math.max(1e-6,o*c)),f=e.lwlAt?e.x0+e.lwlAt(t.T-e.z0)[0]:e.x0+Math.max(0,(e.L-o)*.02),p=(t.LCB-(f+o/2))/o*100;return{L:o,B:c,T:t.T,vol:a,Am:s,AT:r,Cm:l,Cp:h,Cb:u,Cwp:d,lcb:p,S:t.S/i}}function tp(n,t){let{L:e,B:i,T:s,vol:r,Cm:a,Cwp:o,lcb:c,S:l}=t,h=Math.min(.85,Math.max(.5,t.Cp)),u=n/Math.sqrt(ou*e),d=r/(e*i*s),f=e*(1-h+.06*h*c/(4*h-1)),p=.93+.487118*Math.pow(i/e,1.06806)*Math.pow(s/e,.46106)*Math.pow(e/f,.121563)*Math.pow(e*e*e/r,.36486)*Math.pow(1-h,-.604247),x=.5*sc*n*n*l*qy(n*e/Xy),g=1+89*Math.exp(-Math.pow(e/i,.80856)*Math.pow(1-o,.30484)*Math.pow(Math.max(.01,1-h-.0225*c),.6367)*Math.pow(f/i,.34574)*Math.pow(100*r/(e*e*e),.16302)),m=i/e,S=m<.11?.229577*Math.pow(m,.33333):m<.25?m:.5-.0625*e/i,C=2223105*Math.pow(S,3.78613)*Math.pow(s/i,1.07961)*Math.pow(Math.max(1,90-g),-1.37565),y=t.AT||0,w=1,P=1-.8*y/(i*s*a),_=h<.8?8.07981*h-13.8673*h*h+6.984388*h*h*h:1.73014-.7067*h,T=.0140407*e/s-1.75254*Math.cbrt(r)/e-4.79323*m-_,B=e*e*e/r,U=B<512?-1.69385:B>1726.91?0:-1.69385+(e/Math.cbrt(r)-8)/2.36,D=e/i<12?1.446*h-.03*e/i:1.446*h-.36,H=W=>U*.4*Math.exp(-.034*Math.pow(W,-3.29)),M=6919.3*Math.pow(a,-1.3346)*Math.pow(r/(e*e*e),2.00977)*Math.pow(Math.max(.1,e/i-2),1.40692),v=-7.2035*Math.pow(m,.326869)*Math.pow(s/i,.605375),b=r*sc*ou,I=W=>C*w*P*b*Math.exp(T*Math.pow(W,-.9)+H(W)*Math.cos(D/(W*W))),L=W=>M*w*P*b*Math.exp(v*Math.pow(W,-.9)+H(W)*Math.cos(D/(W*W))),N;u<.4?N=I(u):u>.55?N=L(u):N=I(.4)+(10*u-4)*(L(.55)-I(.4))/1.5;let O=0;if(y>0){let W=n/Math.sqrt(2*ou*y/(i+i*o));O=.5*sc*n*n*y*(W<5?.2*(1-.2*W):0)}let k=Math.min(s/e,.04),V=.006*Math.pow(e+100,-.16)-.00205+.003*Math.sqrt(e/7.5)*Math.pow(d,4)*w*(.04-k),X=.5*sc*n*n*l*V,Q=.04*x;return{Fn:u,k1:p,iE:g,RF:x,RW:N,RTR:O,RA:X,R:x*p+N+O+X+Q}}var $y=1025,Yy=119e-8,Zy=9.81;function Jy(n,t,e){let i=t*.5144,s=Math.max(n.Lwl,1),r=i/Math.sqrt(Zy*s),a=i*s/Yy,o=.075/Math.pow(Math.log10(a)-2,2),c=e==="cat"?.25:e==="tri"?.2:.15,l=e==="cat"?2:1,h=e==="tri"?n.V*.85:n.V/l,u=Math.cbrt(h)/s,d=r<.5?.0042*Math.pow(r/.5,3):.0042*Math.pow(.5/r,2),f=Math.pow(u/.125,2),p=r<=.5?f:1+(f-1)*Math.max(0,(1-r)/.5);d*=p*(e==="mono"||r>.7?1:1.1);let x=r>.9&&e==="mono"?5e-4:0,g=o*(1+c)+4e-4+d+x,m=.5*$y*n.S*i*i*g;return{Fn:r,Cf:o,Cw:d,Ct:g,R:m,PE:m*i/1e3}}function rc(n,t,e,i){let s=Jy(t,e,i);if(i!=="mono")return Object.assign(s,{method:"emp"});let r=e*.5144,a=tp(r,Pa(n,t)),o=a.R*r/1e3,c=Math.min(1,Math.max(0,(s.Fn-.55)/.15));return Object.assign(s,{PE:o*(1-c)+s.PE*c,R:a.R*(1-c)+s.R*c,method:c===0?"holtrop":c===1?"emp":"blend"})}function Ky(n){if(n.hv!==2)return null;let t=nc(n.hull,n.L),e=n.form||{};for(let i in e)t[i]=Array.isArray(e[i])?e[i].slice():e[i];return t}function Ci(n){let t=Ky(n);if(!t)return ep(n,Zi(n.hull,n.L,n.B,n.D,n.lines));let e=(a,o)=>ep(o?Object.assign({},n,{_fast:!0}):n,Zi(n.hull,n.L,n.B,n.D,null,{F:t,Td:a})),i=n._Td||n.D*(n.hull==="mono"?.45:.55);if(n._fast){n._Td||(i=e(i,!0).h.T);let a=e(i,!0);return a.Td=i,a.form=a.parts[0].form,a.F=t,a}n._Td||(i=e(i,!0).h.T);let s=e(i,!1),r=null;for(let a=0;a<5&&Math.abs(s.h.T-i)>.001*i;a++){let o=s.h.T-i,c=s.h.T;r&&Math.abs(o-r.g)>1e-9&&(c=i-o*(i-r.Td)/(o-r.g)),r={Td:i,g:o},i=Math.min(n.D*.95,Math.max(n.D*.05,c)),s=e(i,!1)}return s.Td=i,s.form=s.parts[0].form,s.F=t,s}function ep(n,t){let e=pr[n.prop],i=n.hull==="cat"?.72*n.B:n.hull==="tri"?.45*n.B:n.B,s=n.L*i*n.D,r=n.L>=55&&n.hull==="mono",a=r?.075:.05,o=.4+.6*Math.min(1,n.L/80),c=[];for(let y in n.eq){let w=n.eq[y];(Array.isArray(w)?w:[w]).forEach(P=>{P&&P!=="none"&&je[P]&&c.push({slot:y,id:P,...je[P]})})}let l=c.reduce((y,w)=>y+w.w,0),h=c.reduce((y,w)=>y+w.kw,0),u=c.reduce((y,w)=>y+w.crew,0),d=n._fast?ru(t,n.D*1.25,18,28,14):ru(t,n.D*1.25),f=Math.max(5,.42*s*1.025*.5),p=null,x=null;for(let y=0;y<9;y++){p=au(d,f);let w=rc(t,p,n.vmax,n.hull),P=rc(t,p,n.vcr,n.hull),_=w.PE/e.eta*1.15,T=P.PE/e.eta*1.15,B=n.crewless?0:Math.round(6+.018*f),U=n.crewless?0:B+u,D=40+.22*f+U*2.5,H=(D+h)*1.2,M=Math.max(20,Math.ceil(H/2/10)*10),v=n.L<30?2:3,b=n.range/n.vcr,I=(T+.6*(D+h*.5))*e.sfc*b/1e6*1.1,L={struct:a*s,outfit:(r?.042:.032)*s,mach:e.tPerMW*o*_/1e3+1,elec:.045*M*v+1,equip:l,accom:U*1.3};L.margin=.08*(L.struct+L.outfit+L.mach+L.elec+L.equip+L.accom);let N=L.struct+L.outfit+L.mach+L.elec+L.equip+L.accom+L.margin,O={fuel:I,crew:U*.3+U*.03*Math.min(45,b/24),water:U*.15*10,misc:.01*N},k=O.fuel+O.crew+O.water+O.misc,V=N+k;if(x={W:L,dwt:O,light:N,dw:k,disp:V,Pinst:_,Pcr:T,rMax:w,rCr:P,crew:U,hotel:D,elecPeak:H,genEach:M,nGen:v,fuel:I,hours:b},Math.abs(V-f)<.2){f=V;break}f=.5*f+.5*V}p=au(d,x.disp),x.h=p,x.parts=t,x.eq=c;let g=n.D,m=n.L<50?2.6:n.L<100?5.4:8,S=[[x.W.struct,.6*g+.08*m],[x.W.outfit,.62*g],[x.W.mach,.33*g],[x.W.elec,.45*g],[x.W.accom,.8*g],[x.W.margin,.62*g],[x.dwt.fuel,.22*g],[x.dwt.crew+x.dwt.water+x.dwt.misc,.5*g]];c.forEach(y=>{let w=g+y.h;y.slot==="M"&&(w=g+m+Math.min(18,.07*n.L)*.8+y.h),(y.slot==="BR"||y.slot==="H")&&(w=g+m*.8+y.h),y.kind==="sonar"&&(w=.1*g),S.push([y.w,w])});let C=S.reduce((y,[w])=>y+w,0);return x.KG=S.reduce((y,[w,P])=>y+w*P,0)/C+.25,x.GM=p.KB+p.BM-x.KG-.1,x.Cb=p.V/Math.max(1e-6,p.Lwl*p.Bwl*p.T),x.freeboard=g-p.T,x.Fn=x.rMax.Fn,x.kwPerT=x.Pinst/x.disp,x.endurance=x.hours/24,x.checks=jy(n,x),x}function jy(n,t){let e=[],i=(u,d,f,p)=>e.push({id:u,ok:d,val:f,warn:!!p}),s=Math.max(.5,.012*n.L+.4);i("sink",!t.h.sunk&&t.h.T<n.D*.8,t.h.T),i("freeboard",t.freeboard>=s,s);let r=Math.max(.35,.045*(n.hull==="mono"?n.B:n.B*.3));i("gm",t.GM>=r,r,n.hull==="mono"&&t.GM>.16*n.B),i("power",t.kwPerT<45,t.kwPerT,t.kwPerT>30);let a=n.hull==="mono"&&n.L>60&&t.Fn>.6;i("speed",!a,t.Fn,t.Fn>.45&&t.Fn<.6&&n.L>60);let o=n.eq.AF,c=o==="heli"?n.L>=90&&n.B>=12.5:o==="helideck"?n.L>=70:o==="uav"?n.L>=38:!0;i("aviation",c,o),i("fuel",t.fuel/t.disp<.25,t.fuel/t.disp,t.fuel/t.disp>.18);let l=t.eq.filter(u=>["A","B","M1","M2","AF"].includes(u.slot)).reduce((u,d)=>u+d.len+2,0),h=.62*n.L*(n.hull==="mono"?1:1.1);return i("space",l<=h,{need:l,avail:h},l>.9*h),e}function vs(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Le;c.morphTargetsRelative=o;let l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=np(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=np(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function np(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Rn(a,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Mn=ge.clamp;function dt(n,t,e=0,i=0,s=0){let r=new be(n,t);return r.position.set(e,i,s),r.castShadow=!0,r.receiveShadow=!0,r}var me=(n,t,e,i=16)=>new Hi(n,t,e,i),Jt=(n,t,e)=>new Oe(n,t,e);function Bn(n,t=0,e=0,i=0,s=0,r=0,a=0){return s&&n.rotateX(s),a&&n.rotateZ(a),r&&n.rotateY(r),n.translate(t,e,i),n}function Kn(n,t){return dt(vs(n.map(e=>e.index?e.toNonIndexed():e)),t)}function Ia(n,t=!0){let e=[],i=n[0].length,s=new z,r=new z,a=new z,o=u=>u.reduce((d,f)=>d.add(f),new z).multiplyScalar(1/i),c=n.map(o),l=(u,d,f,p)=>{if(a.crossVectors(s.subVectors(d,u),r.subVectors(f,u)),a.dot(p)<0){let x=d;d=f,f=x}e.push(u.x,u.y,u.z,d.x,d.y,d.z,f.x,f.y,f.z)};for(let u=0;u<n.length-1;u++){let d=n[u],f=n[u+1],p=c[u].clone().add(c[u+1]).multiplyScalar(.5);for(let x=0;x<i;x++){let g=(x+1)%i,m=d[x].clone().add(d[g]).add(f[x]).add(f[g]).multiplyScalar(.25).sub(p);l(d[x],f[x],f[g],m),l(d[x],f[g],d[g],m)}}if(t&&n.length>1){let u=(f,p,x)=>{let g=p.clone().sub(x);for(let m=0;m<i;m++)l(p,f[m],f[(m+1)%i],g)},d=n.length-1;u(n[0],c[0],c[1]),u(n[d],c[d],c[d-1])}let h=new Le;return h.setAttribute("position",new pe(e,3)),h.computeVertexNormals(),h}function Qy(n,t,e,i,s=0){let r=(a,o)=>new z(a,n,o);return s=Math.min(s,(e-t)*.49,i*.98),[r(e,-i+s),r(e,i-s),r(e-s,i),r(t+s,i),r(t,i-s),r(t,-i+s),r(t+s,-i),r(e-s,-i)]}function sp(n,t,e,i,s=0){let r=(a,o)=>new z(n,t+a,o);return s=Math.min(s,e*.98,i*.98),[r(i,-e+s),r(i,e-s),r(i-s,e),r(-i+s,e),r(-i,e-s),r(-i,-e+s),r(-i+s,-e),r(i-s,-e)]}function De(n){return Ia(n.map(t=>Qy(t.y,t.x0,t.x1,t.hz,t.c||0)))}function ip(n,t,e,i=.03){return n.position.copy(t).addScaledVector(e,i),n.lookAt(t.clone().add(e)),n}function lu(n,t,e,i=.5){let s=(u,d)=>u+(d-u)*i,r=s(n.y,t.y),a=s(n.x0,t.x0),o=s(n.x1,t.x1),c=s(n.hz,t.hz),l,h;if(e==="f")l=new z(o,r,0),h=new z(t.y-n.y,-(t.x1-n.x1),0);else if(e==="a")l=new z(a,r,0),h=new z(-(t.y-n.y),t.x0-n.x0,0);else{let u=e==="s"?1:-1;l=new z((a+o)/2,r,u*c),h=new z(0,-u*(t.hz-n.hz),u*(t.y-n.y))}return{p:l,n:h.normalize(),x0:a,x1:o,hz:c}}function ac(n,t,e){let i=new jt,s=e*.42;i.add(dt(me(e*.07,e*.1,e*.16,12),n.sup,0,e*.08,0));let r=new jt;r.position.y=e*.16,r.add(dt(me(e*.1,e*.1,e*.08,12),n.metal,0,e*.04,0));let a=new jt;return a.position.y=e*.08+s*.5,a.rotation.z=-.26,a.add(dt(Jt(e*.07,s,e),n.white,e*.05,0,0)),a.add(dt(Jt(e*.1,s*.7,e*.86),n.metal,-e*.04,-s*.05,0)),a.add(dt(Jt(e*.05,s*.16,e*1.04),n.dark,e*.05,s*.62,0)),r.add(a),i.add(r),t.push({o:r,s:1.6}),i}function La(n,t,e=2.2){let i=new jt;i.add(dt(Jt(e*.16,e*.12,e*.16),n.sup,0,e*.06,0));let s=new jt;return s.position.y=e*.12,s.add(dt(me(e*.03,e*.03,e*.05,8),n.metal,0,e*.025,0)),s.add(dt(Jt(e*.07,e*.09,e),n.white,e*.02,e*.09,0)),i.add(s),t.push({o:s,s:2.6}),i}function cu(n,t){let e=new jt;return e.add(dt(me(t*.35,t*.45,t*.6,10),n.sup,0,t*.3,0)),e.add(dt(new qn(t,14,10),n.white,0,t*1.45,0)),e}function Ji(n,t,e,i,s){return dt(me(.025,.05,t,5),n.metal,e,i+t/2,s)}function tM(n,t){let e=new jt;e.add(dt(me(t*.45,t*.6,t*.8,12),n.sup,0,t*.4,0)),e.add(dt(Jt(t*.9,t*.5,t*1.2),n.sup,0,t*1.05,0));let i=dt(new qn(t,16,12),n.white,t*.15,t*1.9,0);return i.scale.set(.8,1,1),e.add(i),e}function rp(n){let t=new jt;t.add(dt(me(.18,.26,.55,10),n.sup,0,.27,0)),t.add(dt(Jt(.35,.12,.85),n.sup,0,.6,0));for(let s of[-.38,.38])t.add(dt(Jt(.3,.5,.08),n.sup,0,.85,s));t.add(dt(new qn(.33,16,12),n.white,0,.95,0));let e=dt(new Qs(.13,12),n.glass,.33,1,-.1);e.rotation.y=Math.PI/2,t.add(e);let i=dt(new Qs(.08,10),n.glass,.33,.97,.13);return i.rotation.y=Math.PI/2,t.add(i),t}function ap(n,t,e){let i=new jt,{mh:s,L:r}=e,a=(e.x0+e.x1)/2,o=(e.x1-e.x0)/2,c=e.hz,l=(T,B,U)=>({y:T,x0:a-o*B,x1:a+o*B,hz:c*B,c:Math.min(o,c)*B*U}),h=l(0,1,.16),u=l(s*.66,.8,.16),d=l(s*.66,.68,.16),f=l(s*.86,.58,.16);i.add(dt(De([h,u]),n.sup),dt(De([d,f]),n.sup)),i.add(dt(De([{...u,y:u.y-.05},{...u,y:u.y+.12,hz:u.hz+.05,x0:u.x0-.05,x1:u.x1+.05}]),n.sup));for(let T of["f","a","s","p"]){let B=lu(h,u,T,.62),U=T==="f"||T==="a"?B.hz:(B.x1-B.x0)/2,D=Math.min(U*2*.8,s*.44,Mn(r*.03,1.8,4.6)),H=new jt;H.add(dt(Jt(D*1.1,D*1.1,.14),n.sup,0,0,.04),dt(Jt(D,D,.1),n.panel,0,0,.13)),i.add(ip(H,B.p,B.n,.02));let M=lu(d,f,T,.5),v=T==="f"||T==="a"?M.hz:(M.x1-M.x0)/2,b=Math.min(v*2*.6,(f.y-d.y)*.7),I=new jt;I.add(dt(Jt(b*1.12,b*.8,.1),n.sup,0,0,.03),dt(Jt(b,b*.68,.08),n.panel,0,0,.09)),i.add(ip(I,M.p,M.n,.02))}let p=lu(h,u,"f",.2),x=Math.min(c*.9,2.2);i.add(dt(Jt(1.4,.16,x*2),n.sup,p.p.x+.6,p.p.y,0));let g=La(n,t,Mn(r*.018,1.6,2.8));g.position.set(p.p.x+.75,p.p.y+.08,0),i.add(g);let m=Math.min(o,c)*.42,S=f.y;i.add(dt(De([{...f,y:S-.02},{...f,y:S+.2,x0:f.x0+.2,x1:f.x1-.2,hz:f.hz-.2}]),n.sup)),i.add(dt(me(m,m,s*.07,16),n.panel,a,S+.2+s*.035,0));let C=S+.2+s*.07;i.add(dt(me(m*.85,m,.18,16),n.sup,a,C+.09,0)),i.add(dt(me(m*.7,m*.7,s*.05,16),n.white,a,C+.18+s*.025,0));let y=C+.18+s*.05,w=Mn(s*.18,1.4,3.8);i.add(dt(me(.07,m*.18,w,8),n.metal,a,y+w/2,0));let P=y+w*.4;i.add(dt(Jt(.14,.12,m*3),n.metal,a,P,0)),i.add(Ji(n,w*.5,a,P,m*1.4),Ji(n,w*.5,a,P,-m*1.4));let _=La(n,t,Mn(r*.013,1.1,2));return _.position.set(a,y+w*.68,0),i.add(_),i.add(dt(new qn(.2,10,8),n.white,a,y+w+.1,0)),i.userData.top=y+w+.3,i}function op(n,t,e,i){let s=new jt,r=e*.28,a={y:0,x0:-t/2,x1:t/2,hz:e,c:r},o={y:i,x0:-t/2-t*.1,x1:t/2-t*.32,hz:e*.8,c:r*.8};s.add(dt(De([a,o]),n.sup)),s.add(dt(De([{...o,y:i-.02},{...o,y:i+.18,x0:o.x0-.08,x1:o.x1+.08,hz:o.hz+.08}]),n.sup));let c=(o.x0+o.x1)/2,l=o.x1-o.x0;for(let u of[-.22,.2])s.add(dt(Jt(l*.3,.12,o.hz*1.2),n.black,c+u*l,i+.15,0));let h=[];for(let u of[1,-1]){let d=i*.35,f=i*.8,p=6,x=(e-o.hz)/i;for(let g=0;g<p;g++){let m=d+(f-d)*(g+.5)/p,S=e-x*m,C=-t*.32-t*.1*(m/i),y=t*.42,w=new Oe(y,(f-d)/p*.55,.05);w.rotateX(-u*Math.atan(x)),w.translate(C+y/2,m,u*(S+.02)),h.push(w)}}return s.add(dt(vs(h),n.black)),s}function lp(n,t,e){let i=new jt,{mh:s,L:r}=e,a=(e.x0+e.x1)/2,o=(e.x1-e.x0)/2,c=e.hz,l=(y,w,P=.25)=>({y,x0:a-o*w,x1:a+o*w,hz:c*w,c:Math.min(o,c)*w*P}),h=l(0,1),u=l(s*.55,.62),d=l(s*.55,.5),f=l(s*.92,.34);i.add(dt(De([h,u]),n.sup),dt(De([d,f]),n.sup));let p=l(s*.55,.78,.3);i.add(dt(De([{...p,y:s*.55-.18},p]),n.sup));let x=La(n,t,Mn(r*.02,1.4,2.6));x.position.set(p.x1-.6,p.y,0),i.add(x);let g=tM(n,Mn(r*.008,.45,.9));g.position.set(p.x0+.9,p.y,0),i.add(g);let m=l(s*.92,.48,.3);i.add(dt(De([{...m,y:m.y},{...m,y:m.y+.2}]),n.sup));let S=Mn(r*.032,1.6,4.4),C=ac(n,t,S);return C.position.set(a,m.y+.2,0),i.add(C),i.add(dt(Jt(.14,.12,c*2.6),n.metal,a+o*.2,s*.8,0)),i.add(Ji(n,s*.3,a+o*.2,s*.8,c*1.2),Ji(n,s*.3,a+o*.2,s*.8,-c*1.2)),i.userData.top=m.y+.2+S*.65,i}function cp(n,t,e){let i=new jt,{mh:s,L:r,radar:a}=e,o=e.x,c=Mn(r*.008,.12,.45);i.add(dt(De([{y:0,x0:o-c*1.6,x1:o+c*1.6,hz:c*1.4,c:c*.6},{y:s,x0:o-c*.7,x1:o+c*.7,hz:c*.6,c:c*.25}]),n.sup));let l=s*.72,h=Mn(r*.045,.8,3.2);i.add(dt(Jt(c*.8,c*.6,h*2),n.sup,o,l,0)),i.add(Ji(n,s*.45,o,l,h*.95),Ji(n,s*.45,o,l,-h*.95));let u=cu(n,Mn(r*.009,.18,.5));u.position.set(o-c*2.2,l,h*.55),i.add(u),i.add(dt(Jt(c*4.4,c*.4,c*2),n.sup,o-c*1.4,l,h*.55));let d=s;if(a){let f=Mn(r*.045,1.1,2.6),p=ac(n,t,f);p.position.set(o,s,0),i.add(p),d+=f*.65;let x=La(n,t,Mn(r*.035,.8,1.8));x.position.set(o+c*1.2,l+.05,0),i.add(x),i.add(dt(Jt(c*4,c*.4,c*2.4),n.sup,o+c*1.6,l-.02,0))}else{let f=Mn(r*.08,.9,2.4),p=La(n,t,f);p.position.set(o,s,0),i.add(p),d+=f*.2}return i.userData.top=d,i}function hp(n,t,e){let i=new jt,s=1.5+t*.037,r=1.1+t*.018,a=.9+t*.0118,o=t>=100?.35:.25,c=t>=70&&t<100,l=r*(c?.3:.14);i.add(dt(me(r*.56,r*.6,o,20),n.sup,-s*.05,o/2,0)),i.add(dt(De([{y:o,x0:-s*.5,x1:s*.5,hz:r/2,c:l},{y:o+a*.5,x0:-s*.5,x1:s*(c?.36:.32),hz:r/2*.94,c:l*1.1},{y:o+a,x0:-s*.44,x1:s*(c?.02:.08),hz:r/2*(c?.62:.78),c:l*(c?1.3:1)}]),n.sup));let h=t*(t>=70?.062:.07),u=Mn(t*85e-5,.03,.12),d=s*.36,f=o+a*.44,p=new jt;p.position.set(d,f,0),p.rotation.z=.06,i.add(p);let x=(g,m,S,C,y)=>{let w=dt(me(m,g,S,12),y);return w.rotation.z=-Math.PI/2,w.position.x=C+S/2,w};return p.add(dt(Jt(.3,a*.3,r*.22),n.dark,-.05,0,0)),p.add(x(u*3.2,u*2.6,h*.13,0,n.sup)),p.add(x(u*1.35,u,h,0,n.metal)),c?(p.add(x(u*1.7,u*1.7,h*.12,h*.42,n.metal)),p.add(x(u*1.5,u*1.5,h*.06,h*.94,n.metal))):t<70?p.add(x(u*1.9,u*1.9,h*.55,h*.12,n.metal)):p.add(x(u*1.6,u*1.6,h*.07,h*.2,n.metal)),e&&(i.rotation.y=Math.PI),i.userData.fx={kind:"gun",pv:p,muzzle:h,cal:t,base:i.rotation.y,px:d},i}function up(n,t,e){let i=new jt,s=t?1:.6;i.add(dt(me(.35*s,.45*s,.4*s,12),n.sup,0,.2*s,0)),i.add(dt(De([{y:.4*s,x0:-.6*s,x1:.6*s,hz:.45*s,c:.1*s},{y:1*s,x0:-.55*s,x1:.3*s,hz:.36*s,c:.1*s}]),n.sup));let r=dt(me(.045*s,.06*s,2*s,8),n.metal,1.35*s,.72*s,-.08*s);if(r.rotation.z=-Math.PI/2+.05,i.add(r),t){let o=dt(me(.09,.09,.6,8),n.metal,.75,.72,-.08);o.rotation.z=-Math.PI/2,i.add(o)}i.add(dt(Jt(.4*s,.32*s,.3*s),n.sup,.05*s,1.12*s,.32*s));let a=dt(new ke(.22*s,.18*s),n.glass,.26*s,1.12*s,.32*s);return a.rotation.y=Math.PI/2,i.add(a),e&&(i.rotation.y=Math.PI),i}function dp(n){let t=new jt;t.add(dt(me(.62,.72,.9,16),n.sup,0,.45,0)),t.add(dt(me(.7,.7,.15,16),n.metal,0,.97,0));for(let a of[-.5,.5])t.add(dt(Jt(.7,1.1,.16),n.white,.05,1.6,a));t.add(dt(me(.38,.38,.95,12).rotateX(Math.PI/2),n.white,-.15,1.65,0)),t.add(dt(me(.55,.55,1.25,16),n.white,-.2,2.75,0)),t.add(dt(new qn(.55,16,8,0,Math.PI*2,0,Math.PI/2),n.white,-.2,3.37,0)),t.add(dt(Jt(.5,.45,.62),n.white,.3,2.55,0));let e=new jt;e.position.set(.25,1.75,0),e.rotation.z=.12,t.add(e);let i=dt(me(.15,.15,1.9,10),n.metal,1.05,0,0);i.rotation.z=-Math.PI/2,e.add(i);let s=dt(me(.19,.19,.12,10),n.metal,1.9,0,0);s.rotation.z=-Math.PI/2,e.add(s);let r=dt(me(.28,.28,.9,12),n.white,-.55,-.25,0);return r.rotation.z=-Math.PI/2,e.add(r),t}function fp(n){let t=new jt;t.add(dt(me(.72,.85,.9,16),n.sup,0,.45,0));for(let s of[-.78,.78])t.add(dt(Jt(.8,1.2,.18),n.sup,0,1.45,s));let e=new jt;e.add(dt(Jt(2.2,1.15,1.3),n.sup));let i=dt(new ke(1.2,1.05),n.cells,1.101,0,0);return i.rotation.y=Math.PI/2,e.add(i),e.add(dt(Jt(.7,.35,.35),n.dark,.6,.72,.35),dt(Jt(.7,.35,.35),n.dark,.6,.72,-.35)),e.position.set(0,1.75,0),e.rotation.z=.3,t.add(e),t}function pp(n,t,e=5){let i=new jt,s=.72,r=.42,a=.3,o=Math.max(1,Math.round(t/8)),c=Math.max(1,Math.floor((e+a)/(2*s+r+a))),l=Math.min(o>=4?4:o>=2?2:1,c),h=Math.ceil(o/l),u=4*s+.3,d=2*s+r,f=h*u+(h-1)*a+.6,p=l*d+(l-1)*a+.6;i.add(dt(De([{y:-.05,x0:-f/2,x1:f/2,hz:p/2,c:.3},{y:.16,x0:-f/2+.12,x1:f/2-.12,hz:p/2-.12,c:.25}]),n.deckDark));let x=[],g=[],m=[];for(let y=0;y<h;y++)for(let w=0;w<l;w++){if(y*l+w>=o)continue;let P=-f/2+.3+u/2+y*(u+a),_=-p/2+.3+d/2+w*(d+a);for(let T=0;T<4;T++)for(let B of[-1,1])x.push(Bn(Jt(s*.88,.07,s*.88),P-1.5*s+T*s,.19,_+B*(r/2+s/2))),m.push([P-1.5*s+T*s,_+B*(r/2+s/2)]);g.push(Bn(Jt(4*s-.1,.09,r*.6),P,.2,_))}let S=Kn(x,n.hatch);S.castShadow=!1,i.add(S);let C=Kn(g,n.dark);return C.castShadow=!1,i.add(C),i.userData.fx={kind:"vls",cells:m,top:.24},i}function mp(n,t){let e=new jt,i=Math.max(1,t/2),s=Math.min(2,i),r=Math.ceil(i/s),a=.74,o=4.6,c=[];for(let l of[1,-1]){let h=new jt,u=new jt,d=[],f=[];for(let p=0;p<i;p++){let x=(p%s-(s-1)/2)*(a+.06),g=Math.floor(p/s)*(a+.06)+a/2;d.push(Bn(Jt(a,a,o),x,g,0)),f.push(Bn(Jt(a*.86,a*.86,.05),x,g,o/2+.02))}u.add(Kn(d,n.canister),Kn(f,n.dark)),u.add(dt(Jt(s*(a+.06)+.2,.12,o*.9),n.metal,0,-.06,0)),u.rotation.x=-.6,u.position.set(0,.7+r*.2,0),h.add(u),c.push({rack:u,x:(s-1)/2*(a+.06),y:a/2,z:o/2}),h.add(dt(Jt(s*(a+.06)+.25,.7,.2),n.sup,0,.35,-o*.32),dt(Jt(s*(a+.06)+.25,1.8+r*.5,.2),n.sup,0,(1.8+r*.5)/2,o*.05)),h.add(dt(Jt(s*(a+.06)+.4,.15,o*.75),n.sup,0,.07,-o*.1)),h.position.x=l*(s*(a+.06)/2+.25),l<0&&(h.rotation.y=Math.PI),e.add(h)}return e.userData.fx={kind:"ssm",racks:c},e}function gp(n){let t=new jt;t.add(dt(me(.32,.45,.55,12),n.sup,0,.27,0));let e=[],i=[];[[-.31,.78],[.31,.78],[0,1.3]].forEach(([s,r])=>{e.push(Bn(me(.27,.27,3.3,12),.2,r,s,0,0,Math.PI/2)),i.push(Bn(me(.3,.3,.12,12),1.86,r,s,0,0,Math.PI/2))}),t.add(Kn(e,n.canister),Kn(i,n.sup));for(let s of[-.7,.9])t.add(dt(Jt(.14,1.15,1.25),n.sup,s,1,0));return t}function xp(n){let t=new jt;t.add(dt(me(.3,.38,.45,10),n.sup,0,.22,0));let e=new jt;e.position.set(0,.75,0),e.rotation.z=.7,e.add(dt(Jt(.9,.55,.9),n.sup));let i=[];for(let s=0;s<3;s++)for(let r=0;r<3;r++)i.push(Bn(me(.1,.1,.06,8),.46,-.17+s*.17,-.27+r*.27,0,0,Math.PI/2));return e.add(Kn(i,n.dark)),t.add(e),t}function Da(n){let t=new jt;t.add(dt(Jt(6.06,2.59,2.44),n.container,0,1.3,0));let e=[];for(let i=-5;i<=5;i++)e.push(Bn(Jt(.06,2.3,.04),i*.52,1.3,1.23)),e.push(Bn(Jt(.06,2.3,.04),i*.52,1.3,-1.23));return t.add(Kn(e,n.containerDark)),t}function _p(n,t=7){let e=new jt,i=t*.18,s=t*.12,r=9,a=[],o=[];for(let l=0;l<=r;l++){let h=l/r,u=h<.6?1:Math.cos((h-.6)/.4*Math.PI/2)*.92+.08,d=(h-.5)*t,f=-s*(h<.7?1:1-(h-.7)/.3*.75),p=i*u;a.push([new z(d,f,0),new z(d,f*.45,p*.85),new z(d,0,p),new z(d,.05,0),new z(d,0,-p),new z(d,f*.45,-p*.85)]),o.push({x:d,z:p,r:t*.042*(h>.85?.85:1)})}e.add(dt(Ia(a),n.boat));for(let l of[1,-1]){let h=o.map(u=>{let d=[];for(let f=0;f<8;f++){let p=f/8*Math.PI*2;d.push(new z(u.x,.08+Math.sin(p)*u.r,l*u.z+Math.cos(p)*u.r))}return d});e.add(dt(Ia(h),n.black))}e.add(dt(Jt(t*.14,t*.12,i*.8),n.boat,0,.1+t*.06,0));let c=dt(Jt(.04,t*.06,i*.7),n.glass,t*.07,.15+t*.12,0);return c.rotation.z=.4,e.add(c),e.add(dt(Jt(t*.1,.3,i*.5),n.dark,-t*.48,.15,0)),e}function vp(n){let t=new jt,e=[];[[5.2,1.35,.15,.2],[4.6,1.45,.55,.55],[3.6,1.6,.9,.85],[2.2,1.7,1,.95],[-1.2,1.7,1,.95],[-2.4,1.85,.6,.6],[-3.4,2.05,.38,.38],[-8.4,2.35,.22,.25]].forEach(([l,h,u,d])=>e.push(sp(l,h,u,d,Math.min(u,d)*.45))),t.add(dt(Ia(e),n.heli)),t.add(dt(De([{y:2.6,x0:-1.6,x1:1.6,hz:.75,c:.3},{y:3.35,x0:-1.3,x1:.9,hz:.55,c:.25}]),n.heli));let s=dt(Jt(1.1,.42,1.5),n.glass,4.2,1.92,0);s.rotation.z=-.6,t.add(s),t.add(dt(De([{y:2.3,x0:-9.1,x1:-7.9,hz:.1},{y:4.1,x0:-9.7,x1:-9,hz:.08}]),n.heli)),t.add(dt(Jt(.7,.08,2.8),n.heli,-7.6,2.4,0));let r=new jt;r.position.set(-9.3,3.4,-.2),t.add(r);let a=[];for(let l=0;l<2;l++)a.push(Bn(Jt(2.7,.18,.04),0,0,0,0,0,l*Math.PI/2+.5));r.add(Kn(a,n.black)),t.add(dt(me(.15,.15,.5,8),n.metal,0,3.55,0));let o=new jt;o.position.set(0,3.82,0),t.add(o);let c=[];for(let l=0;l<4;l++)c.push(Bn(Jt(7.6,.05,.5).translate(3.8,0,0),0,0,0,0,l*Math.PI/2+.45,0));o.add(Kn(c,n.black)),o.add(dt(me(.3,.3,.2,10),n.metal,0,0,0)),t.userData.fx={kind:"heli",rotor:o,tail:r,alt:17};for(let l of[-1.25,1.25])t.add(dt(Jt(1.2,.35,.6),n.heli,-.6,.9,l*.85)),t.add(dt(me(.32,.32,.22,12).rotateX(Math.PI/2),n.black,-.6,.32,l));return t.add(dt(me(.18,.18,.14,10).rotateX(Math.PI/2),n.black,-6.2,.18,0)),t.add(dt(Jt(.12,1.6,.1),n.heli,-6.2,1.1,0)),t}function yp(n){let t=new jt,e=[];[[1.6,.85,.05,.08],[1.2,.9,.3,.35],[-.6,.95,.35,.4],[-1.2,1,.12,.12],[-3.2,1.05,.06,.08]].forEach(([r,a,o,c])=>e.push(sp(r,a,o,c,Math.min(o,c)*.4))),t.add(dt(Ia(e),n.heli)),t.add(dt(me(.06,.06,.45,8),n.metal,0,1.55,0));let i=new jt;i.position.set(0,1.78,0),t.add(i);let s=[];for(let r=0;r<4;r++)s.push(Bn(Jt(2.8,.04,.14).translate(1.4,0,0),0,0,0,0,r*Math.PI/2+.3,0));i.add(Kn(s,n.black)),t.userData.fx={kind:"heli",rotor:i,tail:null,alt:11},t.add(dt(Jt(.06,.6,.04),n.heli,-3.1,1.3,0));for(let r of[-.45,.45])t.add(dt(Jt(1.8,.05,.05),n.metal,-.1,.05,r)),t.add(dt(Jt(.05,.6,.05),n.metal,.4,.35,r*.8),dt(Jt(.05,.6,.05),n.metal,-.6,.35,r*.8));return t}function Mp(n){let{x0:t,x1:e,yb:i,yt:s=i,z0:r,z1:a,fx:o=0,ax:c=0,ybf:l=i,ytf:h=s}=n,u=new Oe(1,1,1),d=u.attributes.position;for(let f=0;f<d.count;f++){let p=d.getX(f),x=d.getY(f),g=d.getZ(f),m=x>0,S=p>0,C=S?m?e-o:e:m?t+c:t,y=S?m?h:l:m?s:i;d.setXYZ(f,C,m?a:r,Math.sign(g)*y)}return u.computeVertexNormals(),u}function Na(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new bi(i);return s.colorSpace=We,s.anisotropy=8,s}function eM(n){return Na(512,256,(t,e,i)=>{t.clearRect(0,0,e,i),t.font='900 200px "Arial Black", Impact, Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=14,t.strokeStyle="rgba(10,12,14,.9)",t.strokeText(n,e/2,i/2+6),t.fillStyle="#f2f2ee",t.fillText(n,e/2,i/2+6)})}function nM(n){return Na(1024,128,(t,e,i)=>{t.clearRect(0,0,e,i),t.font="700 84px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ecebe6",t.fillText(n.toUpperCase(),e/2,i/2+4)})}function iM(n,t){return Na(1024,Math.round(1024*t/n),(e,i,s)=>{e.fillStyle="#3b4046",e.fillRect(0,0,i,s);for(let r=0;r<4e3;r++)e.fillStyle=`rgba(255,255,255,${Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*s,3,3);e.strokeStyle="#f1f1ec",e.lineWidth=8,e.strokeRect(14,14,i-28,s-28),e.beginPath(),e.moveTo(14,s/2),e.lineTo(i-14,s/2),e.setLineDash([40,30]),e.stroke(),e.setLineDash([]),e.strokeStyle="#f2c230",e.lineWidth=10,e.beginPath(),e.arc(i*.52,s/2,Math.min(s*.36,i*.3),0,Math.PI*2),e.stroke(),e.strokeStyle="#f1f1ec",e.lineWidth=8,e.beginPath(),e.moveTo(i*.52-30,s/2-40),e.lineTo(i*.52-30,s/2+40),e.moveTo(i*.52+30,s/2-40),e.lineTo(i*.52+30,s/2+40),e.moveTo(i*.52-30,s/2),e.lineTo(i*.52+30,s/2),e.stroke()})}function bp(n,t,e){let i=new jt,s=[],r=t.parts,a=t.h.T,o=n.L,c=n.D,l=n.hull==="mono",h=o<50;i.add(jf(r,a,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let u=r[0],d=G=>{let R=G/o;return n.hull==="cat"?R<.72?n.B/2:n.B/2*(1-.55*Math.pow((R-.72)/.28,1.4)):R<.5?n.B/2*.98:R<.72?ge.lerp(n.B/2*.98,u.hb(G,c*.999),(R-.5)/.22):u.hb(G,u.deckH(R)-.001)},f=G=>l?u.deckH(Math.min(1,Math.max(0,G/o))):Math.max(c,n.hull==="tri"?u.deckH(G/o):0),p=G=>l?u.hb(G,u.deckH(G/o)-.001):d(G);if(!l){let G=new er,R=40,J=[];for(let ut=0;ut<=R;ut++)J.push(ut/R*o*(n.hull==="cat"?.97:.86));G.moveTo(0,-d(0)),J.forEach(ut=>G.lineTo(ut,-d(ut))),[...J].reverse().forEach(ut=>G.lineTo(ut,d(ut)));let $=n.hull==="cat"?c*.62:c*.66,pt=new aa(G,{depth:c-$,bevelEnabled:!1});pt.rotateX(Math.PI/2),pt.translate(0,c,0),i.add(dt(pt,e.sup))}if(o>=14&&!n.crewless){let G=[],R=h?.75:1,J=l?u.stemX(c*.98)-.6:o*(n.hull==="cat"?.95:.84),$=.25,pt=Math.max(12,Math.round((J-$)/1.5));for(let Lt of[1,-1]){let Gt=null;for(let mt=0;mt<=pt;mt++){let Ft=$+(J-$)*mt/pt,$t=f(Ft),Tt=Lt*Math.max(.2,p(Ft)-.12),ne=[Ft,$t,Tt];if(G.push(Ft,$t,Tt,Ft,$t+R,Tt),Gt)for(let oe of[R,R*.5])G.push(Gt[0],Gt[1]+oe,Gt[2],Ft,$t+oe,Tt);Gt=ne}if(Lt===1){let mt=f($),Ft=Math.max(.2,p($)-.12);for(let $t of[R,R*.5])G.push($,mt+$t,Ft,$,mt+$t,-Ft)}}let ut=new Le;ut.setAttribute("position",new pe(G,3));let bt=new $r(ut,e.rail);i.add(bt)}let x=(G,R,J=0,$=0)=>(G.position.set(R,f(R)+$,J),i.add(G),G),g=n.off||{},m=[],S=(G,R)=>(G.traverse(J=>{J.userData.slot=R}),G),C=(G,R,J)=>{R.forEach($=>S($,G)),m.push({slot:G,objs:R,base:J})},y=n.eq.AF||"none",w=y==="heli"?Math.min(26,o*.2):y==="helideck"?Math.min(20,o*.2):y==="uav"?Math.min(13,o*.16):y==="bay"?15:Math.max(5,o*.1),P=y==="heli"?Math.min(15,o*.11):y==="uav"?Math.min(8,o*.08):0,_=o*.01,T=_+w,B=T+P,U=h?o*.6:o*.64,D=["M1","M2"].map(G=>je[n.eq[G]||"none"]),H=Math.max(D[0].len+D[1].len+4,o*.1),M=B+H;U-M<o*.16&&(M=U-o*.16,H=Math.max(2,M-B)),h&&(M=Math.min(M,o*.38));let v=U-M,b=G=>Math.max(.6,p(G)-(h?.35:.6)),I=f(M),L=f(U),N=o<30?0:o<50?1:o<100?2:o<145?3:4,O=[1,1,2,2,3][N],k=N<=1?2.2:N===2?2.5:2.7,V=O*k,X=Math.min(b(M),b(U))*(l?1:.55),Q=Math.min(I,L),W=Q-.3,it=X*.1/(V+.3),at=G=>X-it*(G-W),vt=N===0?1.2:V*.27,yt=Math.min(X*.14,1.2),rt=Q+V,xt=at(rt);i.add(dt(De([{y:W,x0:M,x1:U,hz:at(W),c:yt},{y:rt,x0:M+.3,x1:U-vt,hz:xt,c:yt*.9}]),e.sup));let St=k*1.05,K=N===0?U:U-vt-.5,j=N===0?v*.75:ge.clamp(v*(N===1?.45:.3),4,Math.min(10,K-M-1)),Z=K-j,lt=rt+(N===0?0:St),ht=rt-.05,At=N===0?vt:St*.28,_t=xt*.99,Bt=ge.clamp(j*.4,2.2,3.6);N>0&&(i.add(dt(De([{y:ht,x0:K-Bt,x1:K,hz:_t,c:.3},{y:lt,x0:K-Bt+.1,x1:K-At,hz:_t*.95,c:.25}]),e.sup)),i.add(dt(De([{y:ht,x0:Z,x1:K-Bt+.3,hz:xt*.72,c:.4},{y:lt,x0:Z+.25,x1:K-Bt+.3,hz:xt*.66,c:.35}]),e.sup)),i.add(dt(De([{y:lt-.02,x0:K-Bt,x1:K-At+.45,hz:_t*.97,c:.3},{y:lt+.14,x0:K-Bt,x1:K-At+.45,hz:_t*.97,c:.3}]),e.sup)));{let G=N===0?W:ht,R=lt-G,J=N===0?.8:N===1?.95:1.2,$=lt-.22-J/2,pt=($-G)/R,ut=K-At*pt,bt=N===0?it:_t*.05/R,Lt=(N===0?at($)-yt*.5:_t-_t*.05*pt)-.25,Gt=Math.atan2(At,R),mt=dt(new ke(Lt*2,J),e.win,ut+.03,$,0);mt.castShadow=!1,mt.rotation.y=Math.PI/2,mt.rotateX(-Gt),i.add(mt);let Ft=[],$t=Math.max(3,Math.round(Lt*2/1.15));for(let ne=1;ne<$t;ne++)Ft.push(new Oe(.06,J,.09).rotateZ(Gt).translate(ut+.06,$,-Lt+2*Lt*ne/$t));let Tt=N===0?Math.min(v*.35,4):Bt-.5;for(let ne of[1,-1]){let oe=N===0?at($):_t-_t*.05*pt,Ve=ut-At*.2-Tt/2-.2,En=dt(new ke(Tt,J),e.win,Ve,$,ne*(oe+.03));En.castShadow=!1,En.rotation.y=ne>0?0:Math.PI,En.rotateX(-Math.atan(bt)),i.add(En);for(let ti=1;ti<Math.max(2,Math.round(Tt/1.15));ti++)Ft.push(new Oe(.09,J,.06).translate(Ve-Tt/2+Tt*ti/Math.max(2,Math.round(Tt/1.15)),$,ne*(oe+.05)))}i.add(dt(vs(Ft),e.sup))}if(N>0){let G=[];for(let J of[.22,.55])for(let $=0;$<Math.min(O,2);$++){let pt=M+v*J+$*2.2,ut=Q+$*k+.95;for(let bt of[1,-1]){let Lt=new ke(.75,1.75);Lt.rotateX(-bt*Math.atan(it)),bt<0&&Lt.rotateY(Math.PI),Lt.translate(pt,ut,bt*(at(ut)+.02)),G.push(Lt)}}let R=dt(vs(G),e.door);R.castShadow=!1,i.add(R)}let kt=n.eq.M||"navrad",qt=lt,zt=N===0?U-v*.45:Z+j*.35,ie=Z,q=0;if(kt==="aesa"&&N>0){let G=ge.clamp(v*.17,2,N>=4?5.8:5),R=Math.min(xt*.86,N>=4?6:5.2),J=ge.clamp(o*(N>=4?.1:.09),h?4.5:6,17)+St;zt=Z+.4-G,ie=zt-G,q=R;let $=ap(e,s,{x0:zt-G,x1:zt+G,hz:R,mh:J,L:o});$.position.y=rt-.05,i.add($),qt=rt+$.userData.top}else if(kt==="radar2d"&&!h){let G=Math.min(v*.12,3.2),R=Math.min(xt*.55,3),J=ge.clamp(o*.075,4,10)+St;zt=Z+.4-G,ie=zt-G,q=R;let $=lp(e,s,{x0:zt-G,x1:zt+G,hz:R,mh:J,L:o});$.position.y=rt-.05,i.add($),qt=rt+$.userData.top}else{let G=kt==="radar2d",R=G?ge.clamp(o*.085,2.2,5):ge.clamp(o*.07,1.4,6),J=cp(e,s,{x:zt,mh:R,L:o,radar:G});J.position.y=lt-.05,i.add(J),qt=lt+J.userData.top}if(!h){let G=ge.clamp(o*.006,.4,.8),R=q>0&&xt-q>G*2.2;for(let J of[1,-1]){let $=cu(e,G);$.position.set(R?zt:Z+.9,R?rt:lt,J*(R?(q+xt)/2:xt*.5)),i.add($),i.add(Ji(e,ge.clamp(o*.05,3,7),Z+.4,lt,J*xt*.55))}}if(!h){let G=ie-.8,R=N>=4?2:1,J=xt*(N>=4?.4:.46),$=ge.clamp(o*.04,2.5,7),pt=ge.clamp(v*(R===2?.16:.24),3,10),ut=G-(M+1);R*pt+(R-1)*1.2>ut&&(pt=Math.max(2.4,(ut-(R-1)*1.2)/R));for(let bt=0;bt<R;bt++){let Lt=G-pt/2-bt*(pt+1.2),Gt=op(e,pt,J,$*(bt?.9:1));Gt.position.set(Lt,rt-.05,0),i.add(Gt)}}let ve=0;if(P>0){let G=y==="heli",R=f(T),J=G?6:3.8,$=Math.min(b(T)*(l?.94:.62),G?7.4:4.6),pt=Math.min($*.14,1.1);i.add(dt(De([{y:R-.25,x0:T,x1:B+.5,hz:$,c:pt},{y:R+J,x0:T+.25,x1:B+.2,hz:$*.9,c:pt*.8}]),e.sup));let ut=$*1.45,bt=J*.8,Lt=dt(new ke(ut,bt),e.door,T+.06,R+bt/2-.05,0);Lt.rotation.y=-Math.PI/2,Lt.rotateX(-.04),Lt.castShadow=!1,i.add(Lt);let Gt=[];for(let mt=1;mt<7;mt++)Gt.push(new Oe(.04,.05,ut*.98).translate(T+.03,R+bt*mt/7-.05,0));if(Gt.push(new Oe(.12,.25,ut+.4).translate(T+.02,R+bt+.08,0)),i.add(dt(vs(Gt),e.sup)),ve=R+J,n.eq.H&&n.eq.H!=="none"){let mt=T+P*.55,Ft=gr(n.eq.H,e,s,b(B));i.add(dt(De([{y:ve-.05,x0:mt-2.2,x1:mt+2.2,hz:2.1,c:.6},{y:ve+.55,x0:mt-2,x1:mt+2,hz:1.9,c:.5}]),e.sup)),Ft&&(Ft.position.set(mt,ve+.55,0),i.add(Ft))}}let ae=["M1","M2"].some(G=>n.eq[G]==="bay"),xe=P>0&&!ae&&M-B>3,Pt=xe?Math.max(f(B),f(M))+k:0,Te=xe?Math.min(X,b(B)*(l?.94:.62)):0;if(xe){let G=Math.min(f(B),f(M))-.3,R=Te*.1/(V+.3);i.add(dt(De([{y:G,x0:B+.3,x1:M+.3,hz:Te,c:.3},{y:Pt,x0:B+.3,x1:M+.3,hz:Te-R*(Pt-G),c:.3}]),e.sup)),i.add(dt(new Oe(M-B,.04,(Te-R*(Pt-G))*1.9).translate((M+B)/2+.3,Pt+.01,0),e.deckDark))}let Zt=G=>xe&&G>B-1&&G<M+1?Pt-f(G):0;if(y==="heli"||y==="helideck"||y==="uav"){let G=b(_+w/2)*2*.98,R=dt(new ke(w,G),new vn({map:iM(w,G),roughness:.85,metalness:.05}));R.rotation.x=-Math.PI/2,R.position.set(_+w/2,f(_+w/2)+.04,0),R.castShadow=!1,i.add(R),x(y!=="uav"?vp(e):yp(e),_+w*.5)}else if(y!=="none"){let G=_+w*.55,R=G+(g.AF||0),J=gr(y,e,s,b(R),!0);J&&(x(J,R),C("AF",[J],G))}let Qt=U+(o-U)*(h?.42:.4),F=U+Math.max(2.5,(o-U)*.11);if(n.eq.A&&n.eq.A!=="none"){let G=Qt+(g.A||0),R=gr(n.eq.A,e,s,b(G));R&&(x(R,G),C("A",[R],Qt))}if(n.eq.B&&n.eq.B!=="none"){let G=F+(g.B||0),R=gr(n.eq.B,e,s,b(G)),J=je[n.eq.B];if(R)if(J.kind!=="vls"){let $=Math.max(2.5,J.len*.7),pt=dt(Mp({x0:G-$/2,x1:G+$/2,yb:Math.min(b(G),2.6),z0:f(G)-.2,z1:f(G)+1.6,fx:.5}),e.sup);i.add(pt),x(R,G,0,1.6),C("B",[R,pt],F)}else x(R,G+J.len*.25),C("B",[R],F)}if(!h&&o>=60&&n.eq.A&&n.eq.A!=="none"&&je[n.eq.A].kind!=="vls"){let G=je[n.eq.A],R=Qt+(g.A||0)+Math.max(G.len*.45,2.5)+1.2;if(R<o*.9){let $=Math.min(p(R)*.85,6),pt=$/Math.sin(1),ut=ge.clamp(o*.008,.7,1.3),bt=f(R)+ut/2-.05;for(let Lt of[1,-1]){let Gt=dt(new Oe(pt,ut,.14).translate(-pt/2,0,0),e.sup,R,bt,0);Gt.rotation.y=Lt*1,i.add(Gt)}}}if(n.eq.BR&&n.eq.BR!=="none"){let G=gr(n.eq.BR,e,s,X);G&&(G.position.set(K-(N===0?1.2:1.9),lt,0),i.add(G))}let E=M-1;["M1","M2"].forEach(G=>{let R=n.eq[G];if(!R||R==="none")return;let J=je[R],$=Math.max(J.len,3),pt=E-$/2,ut=pt+(g[G]||0);if(E-=$+1.5,R==="bay"){let Lt=x(Da(e),ut,-1.4),Gt=x(Da(e),ut,1.4);C(G,[Lt,Gt],pt);return}let bt=gr(R,e,s,b(ut));bt&&(x(bt,ut,0,Zt(ut)),C(G,[bt],pt))});let tt=Array.isArray(n.eq.SD)?n.eq.SD:[];if(tt.includes("rhib")){let G=h?ge.clamp(o*.12,3.8,5.5):ge.clamp(o*.055,6,9.5),R=G*.18,J=M+v*(h?.3:.35),$=Q+(h?.35:k*.5),pt=Q-.3,ut=Q+V,bt=(X-X*.9)/(ut-pt),Lt=mt=>X-(X-X*.9)*(mt-pt)/(ut-pt),Gt=Math.min(V-($-Q)-.25,G*.22+.9);for(let mt of[-1,1]){let Ft=Lt($+Gt/2),$t=_p(e,G);$t.position.set(J,$+G*.12,mt*(Ft+R*.45)),i.add($t),$t.userData.fx={kind:"boat",side:mt,len:G,out:R*2.4};let Tt=dt(new ke(G*1.18,Gt),e.door,J,$+Gt/2-.2,mt*(Ft+.03));Tt.castShadow=!1,Tt.rotation.y=mt>0?0:Math.PI,Tt.rotateX(-Math.atan(bt)),i.add(Tt);let ne=$+Gt-.1;for(let oe of[-.3,.3])i.add(dt(new Oe(.22,.22,R*2.1),e.sup,J+oe*G,ne,mt*(Lt(ne)+R*.9))),i.add(dt(me(.025,.025,ne-$-G*.15,4),e.metal,J+oe*G,(ne+$+G*.15)/2,mt*(Ft+R*.45)));if(h)break}}if(tt.includes("tt3"))for(let G of[-1,1]){let R=gp(e),J=M-2.2;R.position.set(J,f(J)+Zt(J),G*((xe?Te*.9:b(M))-1.2)),R.rotation.y=G*.5,i.add(R)}if(tt.includes("decoy"))for(let G of[-1,1]){let R=xp(e);R.position.set(N===0?M+.8:Z-.9,Q+V,G*(at(Q+V)-.7)),i.add(R)}let wt=n.eq.SN||"none";if(wt==="sonarH"||wt==="sonarHT"){let G=dt(new qn(1,20,12),e.hull,o*.83,-.35,0);G.scale.set(Math.min(6,o*.05),Math.min(1.6,o*.011),Math.min(1.6,o*.011)),i.add(G)}if(wt==="sonarT"||wt==="sonarHT"){let G=dt(Mp({x0:.4,x1:4.6,yb:1.2,yt:1,z0:f(2.5)-.1,z1:f(2.5)+1.6,fx:.4}),e.sup);(y==="none"||y==="bay")&&i.add(G)}if(n.num){let G=eM(String(n.num).slice(0,4)),R=o*(h?.78:.82),J=f(R),$=J-a,pt=Math.max(.5,Math.min($*.62,h?1.2:4.5)),ut=a+$*.55,bt=new vn({map:G,transparent:!0,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),Lt=n.hull==="cat"?c*.62:c*.66;for(let Gt of[1,-1]){let mt=n.hull==="cat"?r.reduce((oe,Ve)=>Gt*Ve.y0>Gt*oe.y0?Ve:oe):u,Ft=(oe,Ve)=>{let En=mt.y0*Gt+mt.hb(oe-mt.x0,Ve-mt.z0);return!l&&Ve>Lt&&oe<o*(n.hull==="cat"?.97:.86)&&(En=Math.max(En,d(oe))),En};if(Ft(R,ut)<=.1)continue;let $t=new ke(pt*2,pt,16,6),Tt=$t.attributes.position;for(let oe=0;oe<Tt.count;oe++){let Ve=Tt.getX(oe),En=Tt.getY(oe),ti=R+Ve*Gt,Ha=ut+En;Tt.setXYZ(oe,ti,Ha,Gt*(Ft(ti,Ha)+.06))}$t.computeVertexNormals();let ne=new be($t,bt);ne.renderOrder=2,i.add(ne)}}if(n.name&&l){let G=nM(n.name.slice(0,24)),R=Math.min(u.hb(.05,c*.95)*1.6,14),J=R/8,$=new be(new ke(R,J),new vn({map:G,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));$.position.set(-.03,Math.min(c*.86,a+(c-a)*.6),0),$.rotation.y=-Math.PI/2,i.add($)}let Mt=[{id:"house",a:M,b:U}];P>0&&Mt.push({id:"hangar",a:T,b:B}),(y==="heli"||y==="helideck"||y==="uav")&&Mt.push({id:"flight",a:_,b:T});let Rt=new Xn,It=m.map(G=>(Rt.makeEmpty(),G.objs.forEach(R=>Rt.expandByObject(R)),{slot:G.slot,base:G.base,a:Rt.min.x,b:Rt.max.x,z:Rt.min.y,w:Math.max(Math.abs(Rt.min.z),Math.abs(Rt.max.z)),objs:G.objs,bad:[]}));It.forEach((G,R)=>{Mt.forEach($=>{!(G.slot==="AF"&&$.id==="flight")&&G.a<$.b-.3&&G.b>$.a+.3&&G.bad.push($.id)}),It.forEach(($,pt)=>{pt!==R&&G.a<$.b-.2&&G.b>$.a+.2&&G.bad.push("item:"+$.slot)});let J=(G.a+G.b)/2;(G.b>u.stemX(f(Math.min(o,G.b)))-.3||G.w>p(Math.min(o*.999,G.b))+.4||G.a<.2)&&G.bad.push("edge")});let ft=It.filter(G=>G.bad.length);ft.forEach(G=>{let R=new Xn;G.objs.forEach(ut=>R.expandByObject(ut));let J=R.getSize(new z),$=R.getCenter(new z),pt=new be(new Oe(J.x+.4,J.y+.4,J.z+.4),new Mi({color:16726832,transparent:!0,opacity:.32,depthWrite:!1}));pt.position.copy($),pt.userData.slot=G.slot,pt.userData.warn=!0,i.add(pt)});let gt=[];return i.traverse(G=>{G.userData&&G.userData.fx&&gt.push(Object.assign({o:G,home:G.position.clone(),rot:G.rotation.y},G.userData.fx))}),i.userData={fx:gt,anim:s,mastTop:qt,xa:M,xb:U,length:o,items:It.map(({objs:G,...R})=>R),conflicts:ft.map(G=>({slot:G.slot,bad:G.bad})),deckZ:f},i}function gr(n,t,e,i,s){let r=je[n];if(!r)return null;switch(r.kind){case"gun":return hp(t,r.cal,s);case"rws":return up(t,!r.small,s);case"ciws":return dp(t);case"sam":return fp(t);case"vls":return pp(t,r.cells,i*1.4);case"ssm":return mp(t,r.n);case"eoir":return rp(t);case"radar":return ac(t,e,2.4);case"bay":{let a=new jt,o=Da(t);o.position.z=-1.4;let c=Da(t);return c.position.z=1.4,a.add(o,c),a}default:return null}}function Sp(n,t,e){let i=t[n]||t.haze,s=Na(256,256,(o,c,l)=>{let h=o.createImageData(c,l);for(let u=0;u<h.data.length;u+=4){let d=200+Math.random()*55;h.data[u]=h.data[u+1]=h.data[u+2]=d,h.data[u+3]=255}o.putImageData(h,0,0)});s.colorSpace=Jn,s.wrapS=s.wrapT=_i,s.repeat.set(6,6);let r=o=>new vn(Object.assign({roughness:.62,metalness:.18,roughnessMap:s,envMapIntensity:.7},o)),a=Na(256,256,(o,c,l)=>{o.fillStyle="#4b5258",o.fillRect(0,0,c,l),o.fillStyle="#1b1e21";for(let h=0;h<4;h++)for(let u=0;u<5;u++)o.beginPath(),o.arc(30+u*49,40+h*58,18,0,7),o.fill()});return{paint:i,hull:r({vertexColors:!0,color:"#ffffff"}),deck:r({color:new te(i.deck).multiplyScalar(.78),roughness:.9,metalness:.02,side:Ln}),deckDark:r({color:"#3a3f44",roughness:.8}),hatch:r({color:"#5d656c",roughness:.7}),sup:r({color:new te(i.hull).offsetHSL(0,-.02,.03)}),metal:r({color:"#3f454a",roughness:.45,metalness:.6}),dark:r({color:"#121417",roughness:.3,metalness:.4}),glass:new vn({color:"#0b1219",roughness:.08,metalness:.9,envMapIntensity:1.2}),win:new vn({color:"#22313f",roughness:.12,metalness:.55,envMapIntensity:1.5}),panel:r({color:"#2b3036",roughness:.5,metalness:.3,side:Ln}),white:r({color:"#e9ebe8",roughness:.5,metalness:.05}),rail:new js({color:"#c3c9ce",transparent:!0,opacity:.85}),black:r({color:"#1a1c1e",roughness:.7,metalness:.1}),door:r({color:"#4c5359",roughness:.7}),canister:r({color:"#7b8389",roughness:.55}),container:r({color:"#6b7768",roughness:.7}),containerDark:r({color:"#566152",roughness:.75}),boat:r({color:"#7d858b",roughness:.6}),heli:r({color:"#6f777e",roughness:.55}),cells:new vn({map:a,roughness:.7})}}var wp={type:"change"},uu={type:"start"},Tp={type:"end"},oc=new ki,Ep=new nn,sM=Math.cos(70*ge.DEG2RAD),$e=new z,bn=2*Math.PI,Se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hu=1e-6,lc=class extends ma{constructor(t,e=null){super(t,e),this.state=Se.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xi.ROTATE,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},this.touches={ONE:qi.ROTATE,TWO:qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Cn,this._lastTargetPosition=new z,this._quat=new Cn().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ar,this._sphericalDelta=new ar,this._scale=1,this._panOffset=new z,this._rotateStart=new Et,this._rotateEnd=new Et,this._rotateDelta=new Et,this._panStart=new Et,this._panEnd=new Et,this._panDelta=new Et,this._dollyStart=new Et,this._dollyEnd=new Et,this._dollyDelta=new Et,this._dollyDirection=new z,this._mouse=new Et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=aM.bind(this),this._onPointerDown=rM.bind(this),this._onPointerUp=oM.bind(this),this._onContextMenu=pM.bind(this),this._onMouseWheel=hM.bind(this),this._onKeyDown=uM.bind(this),this._onTouchStart=dM.bind(this),this._onTouchMove=fM.bind(this),this._onMouseDown=lM.bind(this),this._onMouseMove=cM.bind(this),this._interceptControlDown=mM.bind(this),this._interceptControlUp=gM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Se.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(wp),this.update(),this.state=Se.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;$e.copy(e).sub(this.target),$e.applyQuaternion(this._quat),this._spherical.setFromVector3($e),this.autoRotate&&this.state===Se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=bn:i>Math.PI&&(i-=bn),s<-Math.PI?s+=bn:s>Math.PI&&(s-=bn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if($e.setFromSpherical(this._spherical),$e.applyQuaternion(this._quatInverse),e.copy(this.target).add($e),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=$e.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=$e.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(oc.origin.copy(this.object.position),oc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(oc.direction))<sM?this.object.lookAt(this.target):(Ep.setFromNormalAndCoplanarPoint(this.object.up,this.target),oc.intersectPlane(Ep,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>hu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hu||this._lastTargetPosition.distanceToSquared(this.target)>hu?(this.dispatchEvent(wp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?bn/60*this.autoRotateSpeed*t:bn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){$e.setFromMatrixColumn(e,0),$e.multiplyScalar(-t),this._panOffset.add($e)}_panUp(t,e){this.screenSpacePanning===!0?$e.setFromMatrixColumn(e,1):($e.setFromMatrixColumn(e,0),$e.crossVectors(this.object.up,$e)),$e.multiplyScalar(t),this._panOffset.add($e)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;$e.copy(s).sub(this.target);let r=$e.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function rM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function aM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function oM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Tp),this.state=Se.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function lM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Se.DOLLY;break;case Xi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Se.ROTATE}break;case Xi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Se.PAN}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(uu)}function cM(n){switch(this.state){case Se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function hM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Se.NONE||(n.preventDefault(),this.dispatchEvent(uu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Tp))}function uM(n){this.enabled!==!1&&this._handleKeyDown(n)}function dM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case qi.ROTATE:if(this.enableRotate===!1){this.state=Se.NONE;break}this._handleTouchStartRotate(n),this.state=Se.TOUCH_ROTATE;break;case qi.PAN:if(this.enablePan===!1){this.state=Se.NONE;break}this._handleTouchStartPan(n),this.state=Se.TOUCH_PAN;break;default:this.state=Se.NONE}break;case 2:switch(this.touches.TWO){case qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Se.TOUCH_DOLLY_PAN;break;case qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Se.TOUCH_DOLLY_ROTATE;break;default:this.state=Se.NONE}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(uu)}function fM(n){switch(this._trackPointer(n),this.state){case Se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Se.NONE}}function pM(n){this.enabled!==!1&&n.preventDefault()}function mM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var cc=class extends be{constructor(t,e={}){super(t),this.isWater=!0;let i=this,s=e.textureWidth!==void 0?e.textureWidth:512,r=e.textureHeight!==void 0?e.textureHeight:512,a=e.clipBias!==void 0?e.clipBias:0,o=e.alpha!==void 0?e.alpha:1,c=e.time!==void 0?e.time:0,l=e.waterNormals!==void 0?e.waterNormals:null,h=e.sunDirection!==void 0?e.sunDirection:new z(.70707,.70707,0),u=new te(e.sunColor!==void 0?e.sunColor:16777215),d=new te(e.waterColor!==void 0?e.waterColor:8355711),f=e.eye!==void 0?e.eye:new z(0,0,0),p=e.distortionScale!==void 0?e.distortionScale:20,x=e.side!==void 0?e.side:si,g=e.fog!==void 0?e.fog:!1,m=new nn,S=new z,C=new z,y=new z,w=new ye,P=new z(0,0,-1),_=new Re,T=new z,B=new z,U=new Re,D=new ye,H=new sn,M=new gn(s,r,{type:Dn}),v={name:"MirrorShader",uniforms:ms.merge([Ot.fog,Ot.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new ye},sunColor:{value:new te(8355711)},sunDirection:{value:new z(.70707,.70707,0)},eye:{value:new z},waterColor:{value:new te(5592405)}}]),vertexShader:`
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
				}`},b=new _n({name:v.name,uniforms:ms.clone(v.uniforms),vertexShader:v.vertexShader,fragmentShader:v.fragmentShader,lights:!0,side:x,fog:g});b.uniforms.mirrorSampler.value=M.texture,b.uniforms.textureMatrix.value=D,b.uniforms.alpha.value=o,b.uniforms.time.value=c,b.uniforms.normalSampler.value=l,b.uniforms.sunColor.value=u,b.uniforms.waterColor.value=d,b.uniforms.sunDirection.value=h,b.uniforms.distortionScale.value=p,b.uniforms.eye.value=f,i.material=b,i.onBeforeRender=function(I,L,N){if(C.setFromMatrixPosition(i.matrixWorld),y.setFromMatrixPosition(N.matrixWorld),w.extractRotation(i.matrixWorld),S.set(0,0,1),S.applyMatrix4(w),T.subVectors(C,y),T.dot(S)>0)return;T.reflect(S).negate(),T.add(C),w.extractRotation(N.matrixWorld),P.set(0,0,-1),P.applyMatrix4(w),P.add(y),B.subVectors(C,P),B.reflect(S).negate(),B.add(C),H.position.copy(T),H.up.set(0,1,0),H.up.applyMatrix4(w),H.up.reflect(S),H.lookAt(B),H.far=N.far,H.updateMatrixWorld(),H.projectionMatrix.copy(N.projectionMatrix),D.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),D.multiply(H.projectionMatrix),D.multiply(H.matrixWorldInverse),m.setFromNormalAndCoplanarPoint(S,C),m.applyMatrix4(H.matrixWorldInverse),_.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let O=H.projectionMatrix;U.x=(Math.sign(_.x)+O.elements[8])/O.elements[0],U.y=(Math.sign(_.y)+O.elements[9])/O.elements[5],U.z=-1,U.w=(1+O.elements[10])/O.elements[14],_.multiplyScalar(2/_.dot(U)),O.elements[2]=_.x,O.elements[6]=_.y,O.elements[10]=_.z+1-a,O.elements[14]=_.w,f.setFromMatrixPosition(N.matrixWorld);let k=I.getRenderTarget(),V=I.xr.enabled,X=I.shadowMap.autoUpdate;i.visible=!1,I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(M),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(L,H),i.visible=!0,I.xr.enabled=V,I.shadowMap.autoUpdate=X,I.setRenderTarget(k);let Q=N.viewport;Q!==void 0&&I.state.viewport(Q)}}};var Ua=class n extends be{constructor(){let t=n.SkyShader,e=new _n({name:t.name,uniforms:ms.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:rn,depthWrite:!1});super(new Oe(1,1,1),e),this.isSky=!0}};Ua.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new z},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var xM=n=>n<=0?0:n>=1?1:n*n*(3-2*n),jn=(n,t,e)=>xM((n-t)/(e-t));function Ap(n){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createRadialGradient(64,64,0,64,64,64);if(n==="flash"?(i.addColorStop(0,"rgba(255,255,235,1)"),i.addColorStop(.25,"rgba(255,214,120,.95)"),i.addColorStop(.6,"rgba(255,120,30,.35)"),i.addColorStop(1,"rgba(255,80,0,0)")):(i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.45,"rgba(255,255,255,.45)"),i.addColorStop(1,"rgba(255,255,255,0)")),e.fillStyle=i,e.fillRect(0,0,128,128),n==="smoke")for(let r=0;r<26;r++)e.fillStyle=`rgba(0,0,0,${Math.random()*.08})`,e.beginPath(),e.arc(30+Math.random()*68,30+Math.random()*68,6+Math.random()*14,0,7),e.fill();let s=new bi(t);return s.colorSpace=We,s}function Rp(n){let t=Ap("smoke"),e=Ap("flash"),i=[],s=[];function r(M){let v=s.pop(),b=M.kind==="flash";v||(v=new Ks(new os({transparent:!0,depthWrite:!1})));let I=v.material;I.map=b?e:t,I.blending=b?wi:$i,I.color.set(M.color||(b?16777215:14672870)),I.opacity=M.alpha==null?.8:M.alpha,I.toneMapped=!b,I.needsUpdate=!0,I.rotation=Math.random()*6.3,v.position.copy(M.p),v.scale.setScalar(M.s||1),v.renderOrder=b?5:4,n.add(v),i.push({sp:v,v:(M.v||new z).clone(),age:0,life:M.life||2,s0:M.s||1,grow:M.grow==null?2:M.grow,a0:I.opacity,drag:M.drag==null?.6:M.drag,rise:M.rise||0})}function a(M){for(let v=i.length-1;v>=0;v--){let b=i[v];b.age+=M;let I=b.age/b.life;if(I>=1){n.remove(b.sp),s.push(b.sp),i.splice(v,1);continue}b.v.multiplyScalar(Math.max(0,1-b.drag*M)),b.v.y+=b.rise*M,b.sp.position.addScaledVector(b.v,M),b.sp.scale.setScalar(b.s0*(1+b.grow*I)),b.sp.material.opacity=b.a0*(1-I)*(I<.08?I/.08:1)}}let o=null,c=null,l=[],h=[],u=!1,d=!1,f=new z,p=new z;function x(){h=[],u=!1,d=!1,l.forEach(M=>{M.o.position.copy(M.home),M.o.rotation.set(0,M.rot,0),M.kind==="gun"&&(M.pv.rotation.z=.06,M.pv.position.x=M.px)}),i.forEach(M=>{n.remove(M.sp),s.push(M.sp)}),i.length=0,y.forEach(M=>n.remove(M)),y.length=0}function g(M,v){x(),o=M,c=v,l=M&&M.userData.fx||[]}let m=M=>l.filter(v=>v.kind===M);function S(M){let v=m("heli")[0];if(!v)return;let b=v.o.position.clone(),I=c.B||c.L/7,L=v.alt,N=new z(v.home.x+c.L*.1,v.home.y+L,I/2+Math.max(9,c.L*.07)),O=0;u=M,h=h.filter(k=>k.tag!=="heli"),h.push({tag:"heli",it:v,step(k){O+=k;let V=M?Math.min(1,O/2.2):1-jn(O,9,12);if(v.rotor.rotation.y+=k*22*V,v.tail&&(v.tail.rotation.z+=k*60*V),M){let at=jn(O,2.5,5),vt=jn(O,5,11),yt=v.home.clone();return yt.y+=6*at,yt.lerp(N,vt),yt.y=v.home.y+6*at+(N.y-v.home.y-6)*vt,yt.y+=Math.sin(O*1.3)*.25*vt,v.o.position.copy(yt),v.o.rotation.z=-.12*Math.sin(Math.PI*vt),v.o.rotation.x=.1*Math.sin(Math.PI*vt),O>2&&O<5.5&&Math.random()<k*22&&(v.o.getWorldPosition(f),f.y=.4,r({p:f.add(p.set((Math.random()-.5)*10,0,(Math.random()-.5)*10)),v:p.set((Math.random()-.5)*6,.6,(Math.random()-.5)*6),s:3,life:1.6,alpha:.25,grow:1.5})),!1}let X=jn(O,0,6),Q=jn(O,6,9),W=v.home.clone();W.y+=6;let it=b.clone().lerp(W,X);return it.y=b.y+(W.y-b.y)*X-6*Q,v.o.position.copy(it),v.o.rotation.z=.1*Math.sin(Math.PI*X),v.o.rotation.x=-.08*Math.sin(Math.PI*X),O>12.5}})}function C(){let M=m("gun").sort((k,V)=>V.cal-k.cal)[0];if(!M)return;h=h.filter(k=>k.tag!=="gun"),M.o.rotation.y=M.rot,M.pv.rotation.z=.06;let v=M.rot===0?-.5:.5,b=ge.clamp(M.cal/76,.4,2),I=[1.6,2.5,3.4],L=0,N=0;h.push({tag:"gun",step(k){L+=k;let V=jn(L,0,1.4)*(1-jn(L,4.6,6));M.o.rotation.y=M.rot+v*V,M.pv.rotation.z=.06+.16*V;let X=0;return I.forEach((Q,W)=>{let it=L-Q;it>=0&&it<.45&&(X=Math.max(X,it<.05?it/.05:1-(it-.05)/.4)),it>=0&&N<=W&&(N=W+1,O())}),M.pv.position.x=M.px-X*.3*b,L>6.2}});function O(){M.pv.updateWorldMatrix(!0,!1);let k=M.pv.localToWorld(new z(M.muzzle+.2,0,0)),V=M.pv.localToWorld(new z(M.muzzle+1.2,0,0)).sub(k).normalize();r({kind:"flash",p:k.clone().addScaledVector(V,1.5*b),s:7*b,life:.18,grow:.5,alpha:1}),r({kind:"flash",p:k.clone().addScaledVector(V,4.5*b),s:5*b,life:.12,grow:.3,alpha:1}),r({kind:"flash",p:k.clone(),s:3*b,life:.1,grow:.2,alpha:.9});for(let X=0;X<14;X++)r({p:k.clone().addScaledVector(V,(1+X*.55)*b),v:V.clone().multiplyScalar((8-X*.6)*b).add(p.set((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2)),s:(1.4+X*.25)*b,life:2.6+Math.random(),alpha:.55,grow:2.4,drag:1.1,rise:.4,color:13948630})}}let y=[],w=0;function P(M){let v=new jt,b=M*.045,I=new vn({color:15264488,roughness:.5}),L=new vn({color:2764080,roughness:.6}),N=new be(new Hi(b,b,M*.82,10),I);N.position.y=M*.41,v.add(N);let O=new be(new Kr(b,M*.18,10),L);O.position.y=M*.91,v.add(O);for(let V=0;V<4;V++){let X=new be(new Oe(b*2.6,M*.1,.04),I);X.position.y=M*.06,X.rotation.y=V*Math.PI/2,X.position.x=Math.cos(V*Math.PI/2)*b,X.position.z=-Math.sin(V*Math.PI/2)*b,v.add(X)}let k=new Ks(new os({map:e,blending:wi,transparent:!0,depthWrite:!1,toneMapped:!1}));return k.scale.set(b*9,b*16,1),k.position.y=-b*5,v.add(k),v.userData.flame=k,v}function _(){let M=m("vls")[0],v=o.localToWorld(new z(1,0,0)).sub(o.localToWorld(new z(0,0,0))).normalize();if(M){let O=M.cells[w++*5%M.cells.length];M.o.updateWorldMatrix(!0,!1);let k=M.o.localToWorld(new z(O[0],M.top,O[1]));return T(k,new z(0,1,0),p.copy(v).setY(.35).normalize().clone(),!0)}let b=m("ssm")[0];if(!b)return;let I=b.racks[w++%b.racks.length];I.rack.updateWorldMatrix(!0,!1);let L=I.rack.localToWorld(new z(I.x,I.y,I.z)),N=I.rack.localToWorld(new z(I.x,I.y,I.z+1)).sub(L).normalize();T(L,N,N.clone().setY(.06).normalize(),!1)}function T(M,v,b,I){let L=I?5.6:5,N=P(L);N.position.copy(M).addScaledVector(v,I?-L*.6:-L*.5),n.add(N),y.push(N);for(let at=0;at<4;at++)r({kind:"flash",p:M.clone().addScaledVector(v,.6+at*.4),s:4-at*.6,life:.35,grow:.8,alpha:1});for(let at=0;at<(I?22:14);at++){let vt=Math.random()*6.3,yt=3+Math.random()*7;r({p:M.clone().addScaledVector(v,I?.5:-1),v:p.set(Math.cos(vt)*yt,1+Math.random()*5,Math.sin(vt)*yt).addScaledVector(v,I?0:-6),s:2.4+Math.random()*1.6,life:3+Math.random()*2,alpha:.7,grow:2.6,drag:.9,rise:.5,color:14869731})}let O=0,k=I?0:25,V=0,X=N.position,Q=v.clone(),W=new z(0,1,0),it=I?1.1:.5;h.push({tag:"msl"+w,step(at){if(O+=at,N.parent){for(k=Math.min(320,k+at*(O<1.3?30:140)),O>it&&Q.copy(v).lerp(b,Math.min(1,(O-it)/1.8)).normalize(),X.addScaledVector(Q,k*at),N.quaternion.setFromUnitVectors(W,Q),N.userData.flame.scale.y=L*.045*(14+Math.random()*6),V+=at;V>.022;)V-=.022,r({p:X.clone().addScaledVector(Q,-L*.1),v:p.set((Math.random()-.5)*1.5,Math.random(),(Math.random()-.5)*1.5),s:1.6+Math.min(2,O*.6),life:3.5+Math.random()*1.5,alpha:.6,grow:3,drag:.4,rise:.25,color:15527662});(X.length()>2600||O>9)&&(n.remove(N),y.splice(y.indexOf(N),1))}return!N.parent&&O>9}})}function B(){let M=m("boat");if(!M.length)return;let v=M.find(V=>V.side>0)||M[0];if(d)return;d=!0;let b=c.T,I=v.side,L=v.home.clone(),N=0,O=0,k=L.clone();k.z+=I*v.out,h.push({tag:"boat",step(V){N+=V;let X=v.o.position;if(N<6)return X.copy(L).lerp(k,jn(N,0,1.5)),X.y=L.y+(b+.15-L.y)*jn(N,1.6,5.5),v.o.rotation.x=.04*Math.sin(N*3)*jn(N,1.6,2.2)*(1-jn(N,5,5.5)),!1;let Q=N-6,W=Math.min(1,Q/14),it=6*Q+2.2*Q*Q,at=I*Math.min(.9,Q*.12);for(X.x=k.x+Math.cos(at)*it*.9,X.z=k.z+I*Math.sin(Math.abs(at))*it*.8,X.y=b+.15+Math.sin(N*2.2)*.08,v.o.rotation.y=v.rot-at*.9,v.o.rotation.z=.08*Math.min(1,Q/2),O+=V;O>.06;)O-=.06,v.o.getWorldPosition(f),r({p:f.setY(.25),v:p.set((Math.random()-.5)*1.4,.2,(Math.random()-.5)*1.4),s:1.2*v.len/7,life:2.4,alpha:.5,grow:2.2,drag:.5,color:16777215});return W>=1}})}function U(M){for(let v=h.length-1;v>=0;v--)h[v].step(M)&&h.splice(v,1);a(M)}function D(M){o&&(M==="heli"?S(!u):M==="gun"?C():M==="vls"?_():M==="boat"?B():M==="reset"&&x())}function H(){let M=new Set(l.map(b=>b.kind)),v=m("heli")[0];return{heli:M.has("heli"),drone:!!(v&&v.alt<14),gun:M.has("gun"),vls:M.has("vls")||M.has("ssm"),boat:M.has("boat")}}return{setShip:g,update:U,play:D,reset:x,avail:H,get air(){return u},get boatOut(){return d},get busy(){return h.length>0}}}function Cp(n,t){let e=new Jl({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.toneMapping=ga,e.toneMappingExposure=.5,e.shadowMap.enabled=!0,e.shadowMap.type=cs,n.prepend(e.domElement),e.domElement.className="wb-canvas";let i=new Zs,s=new sn(38,16/9,.3,3e4),r=new lc(s,e.domElement);r.enableDamping=!0,r.dampingFactor=.08,r.maxPolarAngle=Math.PI*.492,r.autoRotateSpeed=.6;let a=new Ua;a.scale.setScalar(2e4);let o=a.material.uniforms;o.turbidity.value=3,o.rayleigh.value=1.2,o.mieCoefficient.value=.004,o.mieDirectionalG.value=.82,o.cloudCoverage&&(o.cloudCoverage.value=.14,o.cloudDensity.value=.3);let c=new ur(e),l=new Zs,h=null,u=new la().load(t+"assets/img/waternormals.jpg",K=>{K.wrapS=K.wrapT=_i});u.wrapS=u.wrapT=_i;let d=null,f=0;function p(K){d&&(i.remove(d),d.geometry.dispose(),d.material.dispose()),d=new cc(new ke(24e3,24e3),{textureWidth:K,textureHeight:K,waterNormals:u,sunDirection:new z,sunColor:16777215,waterColor:940678,distortionScale:3.2,fog:!1,alpha:1}),d.material.fragmentShader=d.material.fragmentShader.replace("reflectionSample + specularLight, reflectance","reflectionSample * 0.6 + specularLight, reflectance * 0.8"),d.rotation.x=-Math.PI/2,d.material.uniforms.size.value=4,i.add(d),f=K}p(512);let x=new sr(16777215,3);x.castShadow=!0,x.shadow.mapSize.set(2048,2048),x.shadow.bias=-4e-4,x.shadow.normalBias=.04,i.add(x,x.target);let g=new ha(14543348,5597562,1.1);i.add(g);let m=new sr(14083314,.9);i.add(m,m.target);let S=new jt;i.add(S);let C=Rp(i),y=null,w=100,P=4,_=10;function T(K){let j=document.createElement("canvas");j.width=512,j.height=256;let Z=j.getContext("2d");Z.fillStyle="#000",Z.fillRect(0,0,512,256);for(let _t=0;_t<2600;_t++){let Bt=Math.random(),kt=K==="wake"?.08+Bt*.92:.25+Bt*.75,qt=.5+(Math.random()-.5)*kt*(K==="wake"?1:.9),zt=(K==="wake"?(1-Bt)*.5:(1-Bt)*.6)*Math.random();Z.fillStyle=`rgba(255,255,255,${zt})`,!(K==="bow"&&Bt<.04)&&(Z.beginPath(),Z.ellipse(Bt*512,qt*256,3+Math.random()*10,1+Math.random()*3,0,0,7),Z.fill())}let lt=Z.createLinearGradient(0,0,512,0),ht=Z.createLinearGradient(0,0,0,256);for(let[_t,Bt,kt]of[[lt,.12,.88],[ht,.25,.75]])_t.addColorStop(0,"rgba(0,0,0,1)"),_t.addColorStop(Bt,"rgba(0,0,0,0)"),_t.addColorStop(kt,"rgba(0,0,0,0)"),_t.addColorStop(1,"rgba(0,0,0,1)");if(Z.fillStyle=ht,Z.fillRect(0,0,512,256),K==="bow")Z.fillStyle=lt,Z.fillRect(0,0,512,256);else{let _t=Z.createLinearGradient(0,0,512,0);_t.addColorStop(0,"rgba(0,0,0,0.6)"),_t.addColorStop(.04,"rgba(0,0,0,0)"),_t.addColorStop(.75,"rgba(0,0,0,0)"),_t.addColorStop(1,"rgba(0,0,0,1)"),Z.fillStyle=_t,Z.fillRect(0,0,512,256)}let At=new bi(j);return At.colorSpace=We,At}let B=new Mi({map:T("wake"),transparent:!0,depthWrite:!1,opacity:0,blending:wi,toneMapped:!1}),U=new Mi({map:T("bow"),transparent:!0,depthWrite:!1,opacity:0,blending:wi,toneMapped:!1}),D=new be(new ke(1,1),B);D.rotation.x=-Math.PI/2,D.position.y=.06,i.add(D);let H=new be(new ke(1,1),U),M=H.clone();[H,M].forEach(K=>{K.rotation.x=-Math.PI/2,K.position.y=.07,i.add(K)});let v={elev:38,azim:42,sea:2,speed:.5,quality:"high",running:!0},b=new z;function I(){let K=ge.degToRad(90-v.elev),j=ge.degToRad(v.azim);b.setFromSphericalCoords(1,K,j),o.sunPosition.value.copy(b),d.material.uniforms.sunDirection.value.copy(b).normalize();let Z=ge.clamp(v.elev/25,0,1);x.color.setRGB(1,.72+.28*Z,.5+.5*Z),x.intensity=.6+2.6*ge.clamp(v.elev/20,0,1),g.intensity=.55+.6*ge.clamp(v.elev/30,0,1),m.intensity=.35+.55*ge.clamp(v.elev/30,0,1),e.toneMappingExposure=.5+.12*ge.clamp(v.elev/30,0,1),a.removeFromParent(),l.add(a),h&&h.dispose(),h=c.fromScene(l),i.environment=h.texture,l.remove(a),i.add(a),L()}function L(){let K=Math.max(60,w*1.2);x.position.copy(b).multiplyScalar(K*2).add(new z(0,0,0)),x.target.position.set(0,_*.5,0),m.position.set(-b.x*K,K*.6,-b.z*K),m.target.position.set(0,_*.5,0);let j=x.shadow.camera,Z=w*.62+8;j.left=-Z,j.right=Z,j.top=Z,j.bottom=-Z,j.near=1,j.far=K*4,j.updateProjectionMatrix()}function N(K){v.sea=K,d.material.uniforms.distortionScale.value=1.2+K*1.1,d.material.uniforms.size.value=5-K*.5}function O(K){v.speed=K}function k(K,j){y&&(S.remove(y),V(y)),y=K,w=j.L,P=j.T,_=j.D,y.position.set(-w/2,-P,0),S.add(y),C.setShip(y,j);let Z=(j.B||w/7)/2;D.scale.set(w*2.6,Z*7,1),D.position.x=-w/2-w*1.25,H.scale.set(w*.26,Z*1.1,1),M.scale.copy(H.scale),H.position.set(w*.3,.07,Z*.95),M.position.set(w*.3,.07,-Z*.95),H.rotation.z=.12,M.rotation.z=-.12,r.minDistance=Math.max(6,w*.35),r.maxDistance=Math.max(80,w*7),L()}function V(K){K.traverse(j=>{j.geometry&&j.geometry.dispose(),j.material&&j.material.map&&j.material.map.isCanvasTexture&&j.material.map.dispose()})}let X={hero:[.95,.5,.8],side:[.02,.12,1.25],bow:[1.25,.18,.35],stern:[-1.1,.3,.65],top:[.01,1.35,.02],low:[.85,.035,.7]};function Q(K){let j=s.aspect<.85&&(K==="hero"||!K),Z=j?[.82,.78,.4]:X[K]||X.hero,lt=Math.max(14,w*.78)*Math.max(1,(j?.95:1.5)/Math.max(.3,s.aspect));s.position.set(Z[0]*lt,Math.max(1.2,Z[1]*lt),Z[2]*lt),r.target.set(w*.02,_*.35+(K==="top"?0:w*.02),0),r.update()}function W(){let K=n.clientWidth,j=n.clientHeight;!K||!j||(e.setSize(K,j,!1),s.aspect=K/j,s.updateProjectionMatrix())}new ResizeObserver(W).observe(n);function it(K){v.quality=K,e.setPixelRatio(K==="high"?Math.min(window.devicePixelRatio||1,2):1),e.shadowMap.enabled=K==="high",x.castShadow=K==="high",i.traverse(j=>{j.material&&(j.material.needsUpdate=!0)}),(K==="high"?512:256)!==f&&(p(K==="high"?512:256),N(v.sea),I()),W()}let at=new fa,vt=0,yt=!0;new IntersectionObserver(K=>{yt=K[0].isIntersecting}).observe(n);function rt(){requestAnimationFrame(rt),at.update(),!(!yt||document.hidden)&&(xt(Math.min(.05,at.getDelta())),r.update(),e.render(i,s))}function xt(K){vt+=K,d.material.uniforms.time.value+=K*(.35+v.sea*.12);let j=v.sea/5,Z=Math.min(1,40/Math.max(10,w));S.rotation.x=Math.sin(vt*.55)*.05*j*(.4+Z)+Math.sin(vt*.21)*.01*j,S.rotation.z=Math.sin(vt*.43+1)*.02*j*(.3+Z),S.position.y=Math.sin(vt*.5)*.25*j*(.5+Z);let lt=v.speed;B.opacity=Math.min(.7,lt*1),U.opacity=Math.min(.5,lt*.75),B.map.offset.x=Math.sin(vt*.7)*.004*lt,U.map.offset.y=Math.sin(vt*2.1)*.01*lt,y&&y.userData.anim.forEach(ht=>{ht.o.rotation.y+=K*ht.s}),S.updateMatrixWorld(!0),C.update(K)}function St(K=2){let j=e.getPixelRatio(),Z=n.clientWidth,lt=n.clientHeight;e.setPixelRatio(Math.min(4,j*K)),e.setSize(Z,lt,!1),e.render(i,s);let ht=e.domElement.toDataURL("image/png");return e.setPixelRatio(j),e.setSize(Z,lt,!1),e.render(i,s),ht}return I(),N(v.sea),W(),rt(),{renderer:e,scene:i,camera:s,controls:r,setShip:k,view:Q,snapshot:St,setQuality:it,setSea:N,setSpeed:O,tick:xt,play:K=>C.play(K),fxAvail:()=>C.avail(),get fx(){return C},setSun(K,j){v.elev=K,j!=null&&(v.azim=j),I()},autoRotate(K){r.autoRotate=K},get state(){return v}}}function _M(n,t,e){let i=t/n.L,s=n.keel(i),r=n.deckH(i),a=[];for(let c=0;c<=e;c++){let l=s+(r-s)*c/e;a.push([n.hb(t,Math.min(r-1e-6,l)),l])}let o=[];a.forEach(([c,l])=>o.push([n.y0+c,n.z0+l]));for(let c=a.length-1;c>=0;c--)o.push([n.y0-a[c][0],n.z0+a[c][1]]);return o}function vM(n,t,e,i){let s=[],r=n.length,a=h=>t*h[0]+e*h[1]-i;for(let h=0;h<r;h++){let u=n[h],d=n[(h+1)%r],f=a(u),p=a(d);if(f<=0&&s.push(u),f<=0!=p<=0){let x=f/(f-p);s.push([u[0]+(d[0]-u[0])*x,u[1]+(d[1]-u[1])*x])}}let o=0,c=0,l=0;for(let h=0,u=s.length;h<u;h++){let d=s[h],f=s[(h+1)%u],p=d[0]*f[1]-f[0]*d[1];o+=p,c+=(d[0]+f[0])*p,l+=(d[1]+f[1])*p}return o/=2,Math.abs(o)<1e-9?{A:0,y:0,z:0}:{A:Math.abs(o),y:c/(6*o),z:l/(6*o)}}function yM(n,t=30,e=20){let i=[];for(let s of n){let r=s.L/t;for(let a=0;a<t;a++)i.push({dx:r,poly:_M(s,(a+.5)*r,e)})}return i}function du(n,t,e,i){let s=0,r=0,a=0;for(let o of n){let c=vM(o.poly,t,e,i);s+=c.A*o.dx,r+=c.A*c.y*o.dx,a+=c.A*c.z*o.dx}return{V:s,y:s?r/s:0,z:s?a/s:0}}function hc(n,t,e,i=2.5,s=80){let r=yM(n),a=du(r,0,1,t).V,o=0,c=0;r.forEach(h=>h.poly.forEach(([u,d])=>{o=Math.max(o,d),c=Math.max(c,Math.abs(u))}));let l=[];for(let h=0;h<=s+1e-9;h+=i){let u=h*Math.PI/180,d=-Math.sin(u),f=Math.cos(u),p=-c-1,x=o+c+1,g=null;for(let m=0;m<28;m++){let S=(p+x)/2;g=du(r,d,f,S),g.V<a?p=S:x=S}g=du(r,d,f,(p+x)/2),l.push({deg:h,gz:g.y*Math.cos(u)+(g.z-e)*Math.sin(u)})}return l}function uc(n,t,e){let i=Math.PI/180,s=(l,h)=>{let u=0;for(let d=0;d<n.length-1;d++){let f=n[d],p=n[d+1];if(p.deg<=l||f.deg>=h)continue;let x=Math.max(l,f.deg),g=Math.min(h,p.deg),m=S=>f.gz+(p.gz-f.gz)*(S-f.deg)/(p.deg-f.deg);u+=.5*(m(x)+m(g))*(g-x)*i}return u},r=n[0];n.forEach(l=>{l.gz>r.gz&&(r=l)});let a=Math.max(...n.filter(l=>l.deg>=30).map(l=>l.gz)),o=null;for(let l=1;l<n.length;l++)if(n[l].gz<0&&n[l-1].gz>=0&&n[l].deg>5){o=n[l-1].deg+(n[l].deg-n[l-1].deg)*n[l-1].gz/(n[l-1].gz-n[l].gz);break}let c=[{id:"a30",val:s(0,30),min:.055,unit:"m\xB7rad",d:2},{id:"a40",val:s(0,40),min:.09,unit:"m\xB7rad",d:3},{id:"a3040",val:s(30,40),min:.03,unit:"m\xB7rad",d:3},{id:"gz30",val:a,min:.2,unit:"m",d:2},{id:"amax",val:r.deg,min:e?10:25,unit:"\xB0",d:0},{id:"gm",val:t,min:.15,unit:"m",d:2}];return c.forEach(l=>{l.ok=l.val>=l.min}),{items:c,pass:c.every(l=>l.ok),maxGz:r.gz,maxDeg:r.deg,vanish:o}}var fu=(n,t,e)=>rc(n.parts,n.h,e,t.hull).PE/pr[t.prop].eta*1.15;function pu(n,t,e){let i=[];for(let s=4;s<=e+1e-9;s+=Math.max(.5,e/40))i.push({v:s,P:fu(t,n,s)});return i}function Pp(n,t,e){let i=2,s=70;if(fu(t,n,s)<=e)return s;for(let r=0;r<40;r++){let a=(i+s)/2;fu(t,n,a)<=e?i=a:s=a}return i}function MM(n,t){return n.GM>0?2*(.373+.023*(t/n.h.T)-.043*(n.h.Lwl/100))*t/Math.sqrt(n.GM):NaN}function bM(n,t){let e=hc(t.parts,t.h.T,t.KG+.1);return{gz:e,imo:uc(e,t.GM,n.hull!=="mono")}}function mu(n,t){let e=bM(n,t);return{r:t,st:e,coefs:Pa(t.parts,t.h),roll:MM(t,n.hull==="mono"?n.B:t.h.Bwl)}}function Ip(n){let t=JSON.parse(JSON.stringify(n));return delete t.lines,delete t.form,delete t._Td,Ci(t)}var Lp={mono:[{id:"slender",LB:8.6,BD:1.6,LBs:4.6,BDs:1.9},{id:"balanced",LB:7.4,BD:1.62,LBs:3.9,BDs:1.9},{id:"stable",LB:6.2,BD:1.7,LBs:3.4,BDs:2}],cat:[{id:"slender",LB:3.9,BD:2.6,LBs:3.9,BDs:2.6},{id:"balanced",LB:3.3,BD:2.7,LBs:3.3,BDs:2.7},{id:"stable",LB:2.8,BD:2.8,LBs:2.8,BDs:2.8}],tri:[{id:"slender",LB:4.6,BD:3.2,LBs:4.6,BDs:3.2},{id:"balanced",LB:4,BD:3.3,LBs:4,BDs:3.3},{id:"stable",LB:3.4,BD:3.4,LBs:3.4,BDs:3.4}]},SM=n=>n.eq.AF==="heli"?90:n.eq.AF==="helideck"?70:n.eq.AF==="uav"?38:12,Dp=n=>Math.round(n*10)/10;function wM(n,t,e){let i=n.hull==="mono"?Math.min(1,Math.max(0,(e-18)/52)):1,s=t.LBs+(t.LB-t.LBs)*i,r=t.BDs+(t.BD-t.BDs)*i,a=Dp(Math.min(40,Math.max(3,e/s))),o=Dp(Math.min(20,Math.max(1.5,a/r)));return Object.assign(JSON.parse(JSON.stringify(n)),{L:Math.round(e),B:a,D:o})}var Np=n=>n.checks.every(t=>t.ok);function dc(n,t){let i=(Lp[n.hull]||Lp.mono).map(r=>({s:r,L:Math.max(SM(n),n._minL||0,n.hull==="mono"?12:14),done:!1,hit:null})),s=220;return new Promise(r=>{function a(){let o=performance.now();for(;performance.now()-o<30;){let l=i.find(d=>!d.done);if(!l)break;let h=wM(n,l.s,l.L);h._fast=!0;let u=Ci(h);if(Np(u)){delete h._fast;let d=Ci(h),f=uc(hc(d.parts,d.h.T,d.KG+.1,5,60),d.GM,h.hull!=="mono");if(Np(d)&&f.pass){l.hit={d:h,r:d,shape:l.s.id},l.done=!0;continue}}l.L=l.L<40?l.L+1:l.L*1.03,l.L>s&&(l.done=!0)}let c=i.reduce((l,h)=>l+(h.done?1:Math.min(.95,(h.L-12)/(s-12))),0)/i.length;t&&t(c),i.every(l=>l.done)?r(i.map(l=>l.hit).filter(Boolean)):setTimeout(a,0)}a()})}var xr={patrol:{ko:"\uC5F0\uC548 \uACBD\uBE44",en:"Coastal patrol",icon:"\u2693",kd:"\uD574\uC548 \uAC00\uAE4C\uC774 \uC21C\uCC30\xB7\uAC80\uBB38",ed:"Patrol and inspect near the coast",eq:{A:"gun40",BR:"eoir",M:"radar2d",M2:"rws12",SD:["rhib"]},air:"none",airs:["none","uav","helideck"],speeds:[24,28,32],ranges:[800,1500,2500],small:!0},asw:{ko:"\uB300\uC7A0 \uD638\uC704",en:"Anti-submarine escort",icon:"\u25CE",kd:"\uC7A0\uC218\uD568 \uCC3E\uAE30, \uD5EC\uAE30\xB7\uC5B4\uB8B0\xB7\uC18C\uB098",ed:"Hunt submarines: helicopter, torpedoes, sonar",eq:{A:"gun76",B:"vls16",BR:"eoir",M:"radar2d",SD:["rhib","tt3","decoy"],H:"ciws",SN:"sonarHT"},air:"heli",airs:["none","helideck","heli"],speeds:[26,28,30],ranges:[3e3,4500,7e3],minL:90},aaw:{ko:"\uD568\uB300 \uBC29\uACF5",en:"Fleet air defence",icon:"\u2726",kd:"\uD070 \uB808\uC774\uB354\uC640 \uBBF8\uC0AC\uC77C\uB85C \uD568\uB300 \uC9C0\uD0A4\uAE30",ed:"Big radar and missiles to guard a fleet",eq:{A:"gun127",B:"vls64",BR:"ciws",M:"aesa",M1:"ssm8",SD:["rhib","decoy"],H:"ciws",SN:"sonarH"},air:"heli",airs:["none","helideck","heli"],speeds:[28,30,32],ranges:[4e3,5500,7e3],minL:120},multi:{ko:"\uB2E4\uBAA9\uC801 \uD638\uC704",en:"General-purpose frigate",icon:"\u25C6",kd:"\uB300\uACF5\xB7\uB300\uD568\xB7\uB300\uC7A0\uC744 \uACE0\uB974\uAC8C",ed:"A bit of everything: air, surface, submarine",eq:{A:"gun76",B:"vls32",BR:"eoir",M:"aesa",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ram",SN:"sonarH"},air:"heli",airs:["none","helideck","heli"],speeds:[26,28,30],ranges:[3500,4500,6e3],minL:95},module:{ko:"\uC784\uBB34 \uBAA8\uB4C8 \uC9C0\uC6D0",en:"Mission-module ship",icon:"\u25A3",kd:"\uCEE8\uD14C\uC774\uB108 \uC784\uBB34 \uC7A5\uBE44\uB85C \uAE30\uB8B0\xB7\uD2B9\uC218\uC804\xB7\uAD6C\uC870",ed:"Container modules for mines, special forces, rescue",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"bay",SD:["rhib","decoy"]},air:"uav",airs:["none","uav","helideck","heli"],speeds:[22,26,30],ranges:[2e3,3500,5e3],minL:50},usv:{ko:"\uBB34\uC778 \uAC10\uC2DC",en:"Unmanned patrol",icon:"\u25C7",kd:"\uC0AC\uB78C \uC5C6\uC774 \uC624\uB798 \uAC10\uC2DC",ed:"Watch the sea with no crew aboard",eq:{A:"rws12",BR:"eoir",M:"navrad",SD:[]},air:"none",airs:["none"],speeds:[28,34,40],ranges:[300,600,1e3],crewless:!0,small:!0}};function EM(n,t){return n.small?"jet":t<=27?"codad":t<=30?"codag":"cogag"}function TM(n,t){let e=xr[n.mission],i=e.speeds[n.speed],s=e.ranges[n.range],r=JSON.parse(JSON.stringify(e.eq));return n.air&&n.air!=="none"?r.AF=n.air:delete r.AF,r.AF!=="heli"&&r.AF!=="uav"&&delete r.H,Object.assign({hull:"mono",L:60,B:9,D:5,paint:"haze"},t,{hull:"mono",vmax:i,vcr:Math.min(20,Math.max(12,Math.round(i*.55))),range:s,prop:EM(e,i),crewless:!!e.crewless,eq:r,off:{},hv:2,_minL:e.minL||0})}async function Up(n,t,e){let i=TM(n,t),s=["mono","tri"].concat(i.eq.AF==="heli"?[]:["cat"]);for(let r=0;r<s.length;r++){let a=Object.assign(JSON.parse(JSON.stringify(i)),{hull:s[r]}),o=await dc(a,c=>e&&e((r+c)/s.length));if(o.length)return e&&e(1),o.forEach(c=>delete c.d._minL),{hull:s[r],res:o,base:a,minL:i._minL}}return e&&e(1),{hull:null,res:[],base:i}}var AM="http://www.w3.org/2000/svg",vr=(n,t,e)=>Math.max(t,Math.min(e,n)),RM=n=>Math.round(n*1e3)/1e3,Ki={plan:[.05,1],rake:[0,2.5],cut:[0,1],sheer:[0,.5],flare:[0,.6],qAft:[.7,10],qMid:[.7,10],qFwd:[.7,10]};function Fp(n){return n?[...n.plan,n.rake,n.cut,n.sheer,n.flare,n.qAft,n.qMid,n.qFwd].map(t=>RM(t)).join("_"):""}function Op(n){let t=String(n||"").split("_").map(Number);if(t.length!==_s.length+7||t.some(s=>!isFinite(s)))return null;let e=_s.length,i={plan:t.slice(0,e).map(s=>vr(s,...Ki.plan))};return["rake","cut","sheer","flare","qAft","qMid","qFwd"].forEach((s,r)=>{i[s]=vr(t[e+r],...Ki[s])}),i}function ze(n,t,e){let i=document.createElementNS(AM,n);for(let s in t)i.setAttribute(s,t[s]);return e&&e.appendChild(i),i}var _r=n=>n.map((t,e)=>(e?"L":"M")+t[0].toFixed(1)+" "+t[1].toFixed(1)).join("");function Bp(n,t,e,i){n.innerHTML="";let s=360,r={},a=(f,p,x,g)=>{let m=document.createElement("div");m.className="wb-ln",m.innerHTML=`<div class="wb-ln-h"><b>${x}</b><span>${g}</span></div>`;let S=ze("svg",{viewBox:`0 0 ${s} ${p}`,class:"wb-ln-svg",role:"img","aria-label":x});m.appendChild(S),n.appendChild(m),r[f]={svg:S,h:p}};a("plan",120,i.lnPlan,i.lnPlanHint),a("prof",120,i.lnProf,i.lnProfHint),a("body",150,i.lnBody,i.lnBodyHint);let o=document.createElement("div");o.className="wb-ln-coef",n.appendChild(o);let c=null,l=null,h=()=>{let f=t();return f.lines?JSON.parse(JSON.stringify(f.lines)):Kf(f.hull,f.L)};function u(){let f=t();c=h();let p=Zi(f.hull,f.L,f.B,f.D,c),x=p[0],g=x.L,m=x.D,S=x.b/2,C=x.deckH(1),y=f._T||m*.5;{let{svg:w,h:P}=r.plan;w.innerHTML="";let _=14,T=(s-2*_)/g,B=P/2,U=Math.min((P/2-12)/S,T*3.2),D=L=>Math.min(x.deckH(L/g),m)*.999,H=Math.min(y,m*.99),M=[],v=[];for(let L=0;L<=80;L++){let N=g*L/80;M.push([_+N*T,B-x.hb(N,D(N))*U]),v.push([_+N*T,B-x.hb(N,H)*U])}let b=M.map(([L,N])=>[L,2*B-N]).reverse();ze("path",{d:_r(M.concat(b))+"Z",class:"ln-fill"},w),ze("path",{d:_r(v),class:"ln-wl"},w),ze("path",{d:_r(v.map(([L,N])=>[L,2*B-N])),class:"ln-wl"},w),ze("line",{x1:_,x2:s-_,y1:B,y2:B,class:"ln-cl"},w);let I=x.stemX(m);_s.forEach((L,N)=>{let O=L*I,k=B-c.plan[N]*S*U;ze("line",{x1:_+O*T,x2:_+O*T,y1:B,y2:B-S*U,class:"ln-st"},w);let V=ze("circle",{cx:_+O*T,cy:k,r:7,class:"ln-h"},w);V.dataset.k="plan",V.dataset.i=N,V._map=(X,Q)=>{c.plan[N]=vr((B-Q)/(S*U),...Ki.plan)}}),ze("text",{x:_,y:P-4,class:"ln-t"},w).textContent=y.lnAft,ze("text",{x:s-_,y:P-4,class:"ln-t","text-anchor":"end"},w).textContent=y.lnFwd}{let{svg:w,h:P}=r.prof;w.innerHTML="";let _=14,T=(s-2*_)/g,B=Math.min((P-26)/(C*1.05),T*3.2),U=P-14,D=(L,N)=>[_+L*T,U-N*B],H=[],M=[];for(let L=0;L<=80;L++){let N=L/80;H.push(D(Math.min(N*g,x.stemX(x.keel(N)+.001)),x.keel(N))),M.push(D(N*g,x.deckH(N)))}let v=[];for(let L=0;L<=20;L++){let N=C*L/20;v.push(D(x.stemX(N),N))}let b=[D(0,x.deckH(0)),D(0,x.keel(0)),...H.filter(([L])=>L<D(x.stemX(0),0)[0]),...v,...M.slice().reverse()];ze("path",{d:_r(b)+"Z",class:"ln-fill"},w),ze("line",{x1:_-6,x2:s-_+6,y1:U-y*B,y2:U-y*B,class:"ln-wl"},w),[{k:"rake",x:x.stemX(C),z:C,map:L=>{c.rake=vr((g-(L-_)/T)/C,...Ki.rake)}},{k:"sheer",x:g*.82,z:x.deckH(.82),map:(L,N)=>{c.sheer=vr(((U-N)/B/m-1)/.4096,...Ki.sheer)}},{k:"cut",x:0,z:x.keel(0),map:(L,N)=>{c.cut=vr((U-N)/B/(.4*m),...Ki.cut)}}].forEach(L=>{let[N,O]=D(L.x,L.z),k=ze("circle",{cx:N,cy:O,r:7,class:"ln-h"},w);k.dataset.k=L.k,k._map=L.map}),ze("text",{x:_,y:12,class:"ln-t"},w).textContent=y.lnStern,ze("text",{x:s-_,y:12,class:"ln-t","text-anchor":"end"},w).textContent=y.lnBow}{let{svg:w,h:P}=r.body;w.innerHTML="";let _=s/2,T=P-12,B=Math.min((s/2-16)/(S*1.15),(P-22)/(C*1.02)),U=(v,b)=>[_+v*B,T-b*B];ze("line",{x1:_,x2:_,y1:6,y2:P-4,class:"ln-cl"},w),ze("line",{x1:8,x2:s-8,y1:T-y*B,y2:T-y*B,class:"ln-wl"},w);let D=(v,b)=>{let I=v*g,L=x.keel(v),N=x.deckH(v),O=[];for(let k=0;k<=30;k++){let V=L+(N-L)*k/30,X=x.hb(I,Math.min(N-1e-6,V));O.push(U(b*X,V))}return O};[.02,.1,.2,.3,.4,.5].forEach(v=>ze("path",{d:_r(D(v,-1)),class:v===.5?"ln-mid":"ln-sec"},w)),[.5,.6,.7,.8,.9,.95].forEach(v=>ze("path",{d:_r(D(v,1)),class:v===.5?"ln-mid":"ln-sec"},w));let H=(v,b,I)=>{let L=Ki[v][0],N=Ki[v][1],O=V=>b(Zi(f.hull,f.L,f.B,f.D,Object.assign({},c,{[v]:V}))[0]),k=O(N)>O(L);for(let V=0;V<24;V++){let X=(L+N)/2;O(X)<I===k?L=X:N=X}c[v]=(L+N)/2},M=(v,b,I,L)=>{let N=it=>{let at=it.keel(b),vt=it.deckH(b);return it.hb(b*g,L<1?at+(vt-at)*L:vt-1e-6)},O=x.keel(b),k=x.deckH(b),V=L<1?O+(k-O)*L:k,[X,Q]=U(I*N(x),V),W=ze("circle",{cx:X,cy:Q,r:7,class:"ln-h"},w);W.dataset.k=v,W._map=it=>H(v,N,Math.abs(it-_)/B)};M("qAft",.2,-1,.5),M("qMid",.5,1,.5),M("qFwd",.8,1,.5),M("flare",.9,1,1),ze("text",{x:10,y:14,class:"ln-t"},w).textContent=y.lnAftSt,ze("text",{x:s-10,y:14,class:"ln-t","text-anchor":"end"},w).textContent=y.lnFwdSt}}function d(f,p){let x=f.createSVGPoint();return x.x=p.clientX,x.y=p.clientY,x.matrixTransform(f.getScreenCTM().inverse())}return Object.values(r).forEach(({svg:f})=>{f.addEventListener("pointerdown",x=>{let g=x.target.closest(".ln-h");g&&(x.preventDefault(),f.setPointerCapture(x.pointerId),l={svg:f,k:g.dataset.k,i:g.dataset.i,map:g._map},g.classList.add("on"))}),f.addEventListener("pointermove",x=>{if(!l||l.svg!==f)return;let g=d(f,x);l.map(g.x,g.y),e(JSON.parse(JSON.stringify(c))),u();let m=[...f.querySelectorAll(".ln-h")].find(S=>S.dataset.k===l.k&&S.dataset.i===l.i);m&&(m.classList.add("on"),l.map=m._map)});let p=()=>{l&&(l=null,e(JSON.parse(JSON.stringify(c)),!0))};f.addEventListener("pointerup",p),f.addEventListener("pointercancel",p)}),{draw:u,setCoefs(f){o.innerHTML=f}}}var CM="http://www.w3.org/2000/svg",xn=(n,t,e)=>Math.max(t,Math.min(e,n)),Oa=n=>Math.round(n*1e4)/1e4,Fa=["Cp","Cm","lcb","cwp","iE","wT","tT","rake","sheer","flare","fore"];function kp(n){return n?[...Fa.map(t=>Oa(n[t])),n.lock===!1?0:1,...an.map((t,e)=>Oa((n.sac||[])[e]||0)),...an.map((t,e)=>Oa((n.wl||[])[e]||0))].join("_"):""}function zp(n){let t=String(n||"").split("_").map(Number),e=Fa.length+1+2*an.length;if(t.length!==e||t.some(r=>!isFinite(r)))return null;let i={};Fa.forEach((r,a)=>{i[r]=xn(t[a],...On[r])}),i.lock=t[Fa.length]!==0;let s=Fa.length+1;return i.sac=an.map((r,a)=>xn(t[s+a],...On.bump)),i.wl=an.map((r,a)=>xn(t[s+an.length+a],...On.bump)),i}function Ee(n,t,e){let i=document.createElementNS(CM,n);for(let s in t)i.setAttribute(s,t[s]);return e&&e.appendChild(i),i}var Pi=n=>n.map((t,e)=>(e?"L":"M")+t[0].toFixed(1)+" "+t[1].toFixed(1)).join(""),PM=n=>n.hull==="cat"?n.B*.3:n.hull==="tri"?Math.min(n.B*.4,n.L/8):n.B;function IM(n){let t=n.form.Td,e=[];for(let i of[.25,.5,.75,1,1.25,1.5]){let s=t*i,r=Math.max(0,n.lwlAt?n.lwlAt(Math.min(s,t))[0]:0)+.02*n.L,a=n.stemX(s)-.02*n.L;if(a<=r)continue;let o=null,c=0,l=0,h=2e-4*n.b;for(let u=0;u<=300;u++){let d=r+(a-r)*u/300,f=n.hb(d,Math.min(s,n.deckH(d/n.L)-1e-6));if(o!==null&&Math.abs(f-o)>h){let p=Math.sign(f-o);c&&p!==c&&l++,c=p,o=f}else o===null&&(o=f)}l>1&&e.push({f:i,n:l-1})}return e}function Hp(n,t){let{T:e,f:i}=t;n.innerHTML="";let s=360,r=(M,v,b,I,L,N)=>`<div class="wb-fm"><label for="fm_${M}">${L} <b id="fm_${M}O"></b>${N?`<span class="tip" tabindex="0" data-tip="${N}">?</span>`:""}</label><input type="range" id="fm_${M}" data-k="${M}" min="${v}" max="${b}" step="${I}"></div>`,a=(M,v)=>`<label class="ck wb-fmck"><input type="checkbox" id="fm_${M}A" data-auto="${M}"> ${v}</label>`,o=document.createElement("div");o.className="wb-fmbox",o.innerHTML=`<div class="wb-fmgrid">
${r("Cp",.52,.74,.005,e.fm.Cp,e.fm.CpTip)}${r("Cm",.62,.94,.01,e.fm.Cm,e.fm.CmTip)}
${r("lcb",-6,2,.1,e.fm.lcb,e.fm.lcbTip)}
<div class="wb-fm">${a("cwp",e.fm.auto)}${r("cwp",.66,.86,.005,e.fm.cwp,e.fm.cwpTip)}</div>
<div class="wb-fm">${a("iE",e.fm.auto)}${r("iE",4,30,.5,e.fm.iE,e.fm.iETip)}</div>
${r("wT",.3,.98,.01,e.fm.wT,e.fm.wTTip)}${r("tT",0,.6,.01,e.fm.tT,e.fm.tTTip)}
${r("flare",0,.6,.01,e.fm.flare,"")}</div>
<label class="ck wb-fmlock"><input type="checkbox" id="fm_lock"> ${e.fm.lock}</label>
<div class="actions wb-fmacts"><button type="button" class="ghost" id="fm_fit">${e.fm.fit}</button><button type="button" class="ghost" id="fm_clear">${e.fm.clear}</button><button type="button" class="ghost" id="fm_reset">${e.fm.reset}</button><button type="button" class="ghost" id="fm_csv">${e.fm.csv}</button><button type="button" class="ghost" id="fm_obj">${e.fm.obj}</button></div>
<p class="hint" id="fm_msg"></p>`,n.appendChild(o);let c={},l=(M,v,b,I)=>{let L=document.createElement("div");L.className="wb-ln",L.innerHTML=`<div class="wb-ln-h"><b>${b}</b><span>${I}</span></div>`;let N=Ee("svg",{viewBox:`0 0 ${s} ${v}`,class:"wb-ln-svg",role:"img","aria-label":b});L.appendChild(N),n.appendChild(L),c[M]={svg:N,h:v}};l("sac",116,e.fm.pSac,e.fm.pSacHint),l("plan",120,e.lnPlan,e.fm.pPlanHint),l("prof",120,e.lnProf,e.fm.pProfHint),l("body",150,e.lnBody,e.fm.pBodyHint);let h=document.createElement("div");h.className="wb-ln-coef",n.appendChild(h);let u=null,d=null,f=null,p=null,x="",g=M=>o.querySelector("#"+M),m=()=>{let M=t.getD(),v=nc(M.hull,M.L),b=M.form||{};for(let I in b)v[I]=Array.isArray(b[I])?b[I].slice():b[I];return v},S=M=>{let v=t.getD();return ic({L:v.L,b:PM(v),D:v.D,Td:v._Td||v._T||v.D*.45,F:M})},C={Cp:3,Cm:2,lcb:1,cwp:3,iE:1,wT:2,tT:2,flare:2};function y(){o.querySelectorAll("input[type=range][data-k]").forEach(v=>{let b=v.dataset.k,I=u[b];b==="cwp"&&!(I>0)&&(I=d.form.got.Cwp),b==="iE"&&!(I>0)&&(I=d.form.iEset),v.value=I,v.disabled=(b==="cwp"||b==="iE")&&!(u[b]>0);let L=g("fm_"+b+"O");L&&(L.textContent=i(I,C[b])+(b==="lcb"?" %":b==="iE"?"\xB0":""))}),g("fm_cwpA").checked=!(u.cwp>0),g("fm_iEA").checked=!(u.iE>0),g("fm_lock").checked=u.lock!==!1;let M=u.cwp>0&&Math.abs(d.form.got.Cwp-u.cwp)>.004;g("fm_msg").textContent=x||(M?e.fm.cwpMiss(i(d.form.got.Cwp,3)):"")}function w(){u=m(),d=S(u),f=(u.sac||[]).some(k=>k)||(u.wl||[]).some(k=>k)?S(Object.assign({},u,{sac:[],wl:[]})):null,y();let M=d,v=M.L,b=M.b/2,I=M.form.Td,L=M.form.xs,N=M.deckH(1),O=M.curves.station;{let{svg:k,h:V}=c.sac;k.innerHTML="";let X=14,Q=(s-2*X)/v,W=V-16,it=V-32,at=(K,j)=>[X+K*L*Q,W-j*it],vt=[],yt=[];for(let K=0;K<=120;K++){let j=K/120;vt.push(at(j,O(j).a)),f&&yt.push(at(j,f.curves.station(j).a))}Ee("path",{d:Pi([at(0,0),...vt,at(1,0)])+"Z",class:"ln-fill"},k),f&&Ee("path",{d:Pi(yt),class:"ln-base"},k),Ee("line",{x1:X,x2:X+L*Q,y1:W,y2:W,class:"ln-cl"},k);let rt=.5+M.form.got.lcb/100,[xt,St]=at(rt,0);Ee("path",{d:`M${xt} ${St}l-5 8h10z`,class:"ln-lcb"},k),an.forEach((K,j)=>{if(j===3)return;let[Z,lt]=at(K,O(K).a),ht=Ee("circle",{cx:Z,cy:lt,r:7,class:"ln-h"},k);ht.dataset.k="sac",ht.dataset.i=j,ht._map=(At,_t)=>_("sac",j,xn((W-_t)/it,.02,1))}),Ee("text",{x:X,y:11,class:"ln-t"},k).textContent=`Cp ${i(M.form.got.Cp,3)} \xB7 LCB ${i(M.form.got.lcb,1)} %`,Ee("text",{x:s-X,y:11,class:"ln-t","text-anchor":"end"},k).textContent=f?e.fm.dashed:"",Ee("text",{x:X,y:V-3,class:"ln-t"},k).textContent=e.lnAft,Ee("text",{x:s-X,y:V-3,class:"ln-t","text-anchor":"end"},k).textContent=e.lnFwd}{let{svg:k,h:V}=c.plan;k.innerHTML="";let X=14,Q=(s-2*X)/v,W=V/2,it=Math.min((V/2-10)/b,Q*3.2),at=[],vt=[],yt=[];for(let rt=0;rt<=120;rt++){let xt=v*rt/120;at.push([X+xt*Q,W-M.hb(xt,M.deckH(xt/v)-1e-6)*it]),xt<=L&&(vt.push([X+xt*Q,W-b*O(xt/L).w*it]),f&&yt.push([X+xt*Q,W-b*f.curves.station(xt/L).w*it]))}Ee("path",{d:Pi(at.concat(at.map(([rt,xt])=>[rt,2*W-xt]).reverse()))+"Z",class:"ln-fill"},k),Ee("path",{d:Pi(vt),class:"ln-dwl"},k),Ee("path",{d:Pi(vt.map(([rt,xt])=>[rt,2*W-xt])),class:"ln-dwl"},k),f&&Ee("path",{d:Pi(yt),class:"ln-base"},k),Ee("line",{x1:X,x2:s-X,y1:W,y2:W,class:"ln-cl"},k),an.forEach((rt,xt)=>{if(xt===3)return;let St=X+rt*L*Q,K=W-b*O(rt).w*it,j=Ee("circle",{cx:St,cy:K,r:7,class:"ln-h"},k);j.dataset.k="wl",j.dataset.i=xt,j._map=(Z,lt)=>_("wl",xt,xn((W-lt)/(b*it),.02,1))}),Ee("text",{x:X,y:V-3,class:"ln-t"},k).textContent=`Cwp ${i(M.form.got.Cwp,3)} \xB7 ${e.fm.iEs} ${i(M.form.iE,1)}\xB0`,Ee("text",{x:s-X,y:V-3,class:"ln-t","text-anchor":"end"},k).textContent=e.lnFwd}{let{svg:k,h:V}=c.prof;k.innerHTML="";let X=14,Q=(s-2*X)/v,W=Math.min((V-26)/(N*1.05),Q*3.2),it=V-14,at=(K,j)=>[X+K*Q,it-j*W],vt=[],yt=[];for(let K=0;K<=120;K++){let j=v*K/120;(j<=M.stemX(0)+1e-6||M.keel(j/v)<I)&&vt.push(at(j,Math.max(0,M.keel(j/v)))),yt.push(at(j,M.deckH(j/v)))}let rt=[];for(let K=0;K<=30;K++){let j=N*K/30;rt.push(at(M.stemX(j),j))}let xt=vt.filter(([K])=>K<=at(M.stemX(0),0)[0]+.5);Ee("path",{d:Pi([at(0,M.deckH(0)),...xt,...rt,...yt.slice().reverse()])+"Z",class:"ln-fill"},k),Ee("line",{x1:X-6,x2:s-X+6,y1:it-I*W,y2:it-I*W,class:"ln-wl"},k),[{k:"rake",x:L,z:I,map:K=>{let j=(K-X)/Q;T("rake",xn((v-j)/Math.max(.1,N-I),...On.rake))}},{k:"sheer",x:v*.82,z:M.deckH(.82),map:(K,j)=>{T("sheer",xn(((it-j)/W/M.D-1)/.4096,...On.sheer))}},{k:"tT",x:0,z:M.keel(0),map:(K,j)=>{T("tT",xn(1-(it-j)/W/I,...On.tT))}},{k:"fore",x:M.form.uff*L,z:0,map:K=>{T("fore",xn(1-(K-X)/Q/L,...On.fore))}}].forEach(K=>{let[j,Z]=at(K.x,K.z),lt=Ee("circle",{cx:j,cy:Z,r:7,class:"ln-h"},k);lt.dataset.k=K.k,lt._map=K.map}),Ee("text",{x:X,y:12,class:"ln-t"},k).textContent=e.lnStern,Ee("text",{x:s-X,y:12,class:"ln-t","text-anchor":"end"},k).textContent=e.lnBow}{let{svg:k,h:V}=c.body;k.innerHTML="";let X=s/2,Q=V-12,W=Math.min((s/2-16)/(b*1.12),(V-22)/(N*1.02)),it=(vt,yt)=>[X+vt*W,Q-yt*W];Ee("line",{x1:X,x2:X,y1:6,y2:V-4,class:"ln-cl"},k),Ee("line",{x1:8,x2:s-8,y1:Q-I*W,y2:Q-I*W,class:"ln-wl"},k);let at=(vt,yt)=>{let rt=Math.min(vt*L,v-.001),xt=M.keel(rt/v),St=M.deckH(rt/v),K=[];for(let j=0;j<=40;j++){let Z=xt+(St-xt)*j/40,lt=M.hb(rt,Math.min(St-1e-6,Z));K.push(it(yt*lt,Z))}return K};for(let vt=0;vt<=10;vt++){let yt=vt/20;Ee("path",{d:Pi(at(Math.max(.005,yt),-1)),class:vt===10?"ln-mid":"ln-sec"},k)}for(let vt=10;vt<=20;vt++){let yt=vt/20;Ee("path",{d:Pi(at(Math.min(.995,yt),1)),class:vt===10?"ln-mid":"ln-sec"},k)}an.forEach((vt,yt)=>{if(yt===3)return;let rt=vt<.5?-1:1,xt=O(vt),St=vt*L,K=I*(1-xt.t),j=K+.5*(I-K),[Z,lt]=it(rt*M.hb(St,j),j),ht=Ee("circle",{cx:Z,cy:lt,r:7,class:"ln-h"},k);ht.dataset.k="body",ht.dataset.i=yt,ht._map=At=>{let _t=d.curves.station(vt),Bt=b*_t.w;if(Bt<=0)return;let kt=xn(Math.abs(At-X)/W/Bt,.3,.995),qt=.42,zt=.96;for(let ie=0;ie<30;ie++){let q=(qt+zt)/2;iu(.5,q)<kt?qt=q:zt=q}_("sac",yt,xn((qt+zt)/2*_t.w*_t.t/u.Cm,.02,1))}}),Ee("text",{x:10,y:14,class:"ln-t"},k).textContent=e.lnAftSt,Ee("text",{x:s-10,y:14,class:"ln-t","text-anchor":"end"},k).textContent=e.lnFwdSt}}let P=M=>{if(u.lock===!1)return!0;let v=M.form.got,b=M.form.target;return Math.abs(v.Cp-b.Cp)<.002&&Math.abs(v.lcb-b.lcb)<.08&&(!b.Cwp||Math.abs(v.Cwp-b.Cwp)<.004||Math.abs(v.Cwp-b.Cwp)<=Math.abs(d.form.got.Cwp-b.Cwp)+1e-4)};function _(M,v,b){let I=(u[M]||an.map(()=>0)).slice(),L=I.slice(),N=V=>{let X=L.slice();return X[v]=V,S(Object.assign({},u,{[M]:X}))},O=V=>M==="wl"?V.curves.station(an[v]).w:V.curves.station(an[v]).a;{let V=W=>O(N(W))-b,X=L[v],Q=V(X);if(Math.abs(Q)>=.002){let W=Q+b,it=xn((1+X)*(b/Math.max(.001,W))-1,...On.bump),at=V(it),vt=Math.abs(Q)<Math.abs(at)?X:it,yt=Math.min(Math.abs(Q),Math.abs(at));for(let rt=0;rt<4&&Q*at>0;rt++){let xt=xn(it+2*(it-X),...On.bump);if(xt===it)break;X=it,Q=at,it=xt,at=V(it),Math.abs(at)<yt&&(yt=Math.abs(at),vt=it)}if(Q*at<0){let rt=0;for(let xt=0;xt<10&&yt>=.002;xt++){let St=(X*at-it*Q)/(at-Q),K=V(St);Math.abs(K)<yt&&(yt=Math.abs(K),vt=St),K*at>0?(it=St,at=K,rt===-1&&(Q/=2),rt=-1):(X=St,Q=K,rt===1&&(at/=2),rt=1)}}L[v]=vt}}let k=!1;if(!P(N(L[v]))){let V=I[v],X=L[v];for(let Q=0;Q<10;Q++){let W=(V+X)/2;P(N(W))?V=W:X=W}L[v]=V,k=!0}x=k?e.fm.limit:"",u[M]=L,B()}function T(M,v){u[M]=v,B()}function B(M){t.onChange(JSON.parse(JSON.stringify(u)),M)}o.addEventListener("input",M=>{let v=M.target.dataset.k;v&&(u[v]=+M.target.value,x="",B(),w())}),o.addEventListener("change",M=>{let v=M.target;if(v.dataset.k){u[v.dataset.k]=+v.value,B(!0);return}if(v.dataset.auto){let b=v.dataset.auto;u[b]=v.checked?0:+Oa(b==="cwp"?d.form.got.Cwp:d.form.iEset),B(!0);return}v.id==="fm_lock"&&(u.lock=v.checked,B(!0))}),g("fm_clear").addEventListener("click",()=>{u.sac=an.map(()=>0),u.wl=an.map(()=>0),x="",B(!0)}),g("fm_reset").addEventListener("click",()=>{x="",t.onChange(null,!0)}),g("fm_fit").addEventListener("click",()=>{let M=t.getD(),v=M.vmax*.5144/Math.sqrt(9.81*Math.max(1,d.form.Lwl)),b=Zf(v);u.Cp=xn(b.Cp,...On.Cp),u.lcb=xn(b.lcb,...On.lcb),x=e.fm.fitDone(i(v,2),i(u.Cp,3),i(u.lcb,1)),B(!0),window.ntTrack&&window.ntTrack("wb_form_fit")});let U=(M,v,b)=>{let I=document.createElement("a");I.href=URL.createObjectURL(new Blob([v],{type:b})),I.download=M,I.click(),setTimeout(()=>URL.revokeObjectURL(I.href),2e3)},D=M=>(t.getD().name||"hull").replace(/[^\w\-가-힣]+/g,"_")+"-lines."+M;g("fm_csv").addEventListener("click",()=>{let M=d,v=M.form.Td,b=[.1,.25,.5,.75,1,1.25,1.5,2].map(N=>N*v).filter(N=>N<M.deckH(1)),I=[["station","x_m","keel_z_m","deck_z_m",...b.map(N=>"y@z="+N.toFixed(2)),"y_deck"].join(",")];for(let N=0;N<=20;N++){let O=Math.min(M.L*N/20,M.L-.001),k=O/M.L,V=M.deckH(k);I.push([N,O.toFixed(3),Math.max(0,M.keel(k)).toFixed(3),V.toFixed(3),...b.map(X=>M.hb(O,Math.min(X,V-1e-6)).toFixed(3)),M.hb(O,V-1e-6).toFixed(3)].join(","))}let L=M.form.got;I.push("",`# L ${M.L} m, B ${M.b} m, D ${M.D} m, design draught ${v.toFixed(3)} m, Cp ${L.Cp.toFixed(4)}, Cm ${M.form.Cm}, LCB ${L.lcb.toFixed(2)} %, Cwp ${L.Cwp.toFixed(4)}`,"# x from the transom, y half-breadth, z from the baseline. navaltool.com/warship-builder (concept-stage estimate)"),U(D("csv"),I.join(`
`),"text/csv"),window.ntTrack&&window.ntTrack("wb_form_csv")}),g("fm_obj").addEventListener("click",()=>{let M=d,v=120,b=32,I=[],L=[];for(let V=0;V<=v;V++){let X=Math.min(M.L*V/v,M.L-1e-4),Q=X/M.L,W=Math.max(0,M.keel(Q)),it=M.deckH(Q);for(let at=0;at<=b;at++){let vt=W+(it-W)*at/b;I.push([X,M.hb(X,Math.min(it-1e-6,vt)),vt])}}let N=I.length,O=(V,X,Q)=>Q*N+V*(b+1)+X+1,k=["# navaltool.com Warship Builder hull (metres, x forward from transom, z up)"];for(let V of[1,-1])I.forEach(([X,Q,W])=>k.push(`v ${X.toFixed(4)} ${(V*Q).toFixed(4)} ${W.toFixed(4)}`));for(let V=0;V<2;V++)for(let X=0;X<v;X++)for(let Q=0;Q<b;Q++){let W=O(X,Q,V),it=O(X+1,Q,V),at=O(X+1,Q+1,V),vt=O(X,Q+1,V);L.push(V===0?`f ${W} ${it} ${at} ${vt}`:`f ${W} ${vt} ${at} ${it}`)}U(D("obj"),k.concat(L).join(`
`),"text/plain"),window.ntTrack&&window.ntTrack("wb_form_obj")});function H(M,v){let b=M.createSVGPoint();return b.x=v.clientX,b.y=v.clientY,b.matrixTransform(M.getScreenCTM().inverse())}return Object.values(c).forEach(({svg:M})=>{M.addEventListener("pointerdown",b=>{let I=b.target.closest(".ln-h");I&&(b.preventDefault(),M.setPointerCapture(b.pointerId),p={svg:M,k:I.dataset.k,i:I.dataset.i,map:I._map,raf:0,q:null},I.classList.add("on"))}),M.addEventListener("pointermove",b=>{!p||p.svg!==M||(p.q=H(M,b),!p.raf&&(p.raf=requestAnimationFrame(()=>{if(!p)return;p.raf=0,p.map(p.q.x,p.q.y),w();let I=[...M.querySelectorAll(".ln-h")].find(L=>L.dataset.k===p.k&&L.dataset.i===p.i);I&&(I.classList.add("on"),p.map=I._map)})))});let v=()=>{p&&(p.raf&&cancelAnimationFrame(p.raf),p=null,B(!0),window.ntTrack&&window.ntTrack("wb_form_edit"))};M.addEventListener("pointerup",v),M.addEventListener("pointercancel",v)}),{draw:w,setResult(M,v){let b=d.form.got,I=d.form.target,L=IM(d),N=(k,V,X,Q)=>`<tr><th>${k}</th><td>${V}</td><td>${X}</td><td><b>${Q}</b></td></tr>`,O=`<table class="wb-perf wb-fmtab"><thead><tr><th></th><th>${e.fm.colT}</th><th>${e.fm.colD}</th><th>${e.fm.colL}</th></tr></thead><tbody>`;O+=N("Cp",i(I.Cp,3),i(b.Cp,3),i(v.Cp,3)),O+=N("Cm",i(u.Cm,2),i(u.Cm,3),i(v.Cm,3)),O+=N("Cb","\u2013",i(b.Cp*u.Cm,3),i(v.Cb,3)),O+=N("Cwp",I.Cwp?i(I.Cwp,3):e.fm.auto,i(b.Cwp,3),i(v.Cwp,3)),O+=N("LCB %",i(I.lcb,1),i(b.lcb,1),i(v.lcb,1)),O+=N(e.fm.iEs,u.iE>0?i(u.iE,1)+"\xB0":e.fm.auto,i(d.form.iE,1)+"\xB0","\u2013"),O+=N(e.fm.Tcol,"\u2013",i(d.form.Td,2)+" m",i(M.h.T,2)+" m"),O+="</tbody></table>",O+=`<p class="hint">${L.length?'<span class="wb-bad">\u2715</span> '+e.fm.fairBad(L.map(k=>i(k.f,2)+"T").join(", ")):'<span class="wb-ok">\u2713</span> '+e.fm.fairOk}</p>`,h.innerHTML=O}}}var LM=n=>n.eq.reduce((t,e)=>t+e.w,0),DM=n=>n.checks.every(t=>t.ok),yr={drag:{en:"Low-drag frigate",ko:"\uC800\uD56D \uC801\uC740 \uD638\uC704\uD568",goal:{en:"Reach 30 knots with the least installed power. Length 130 m or less, helicopter deck kept.",ko:"\uCD5C\uC18C \uCD9C\uB825\uC73C\uB85C 30\uB178\uD2B8 \uB0B4\uAE30. \uAE38\uC774 130 m \uC774\uD558, \uD5EC\uAE30 \uAC11\uD310 \uC720\uC9C0."},tip:{en:"Draw a finer bow and a slimmer waterline in the Hull tab, then try a longer, narrower hull.",ko:"\uC120\uCCB4 \uD0ED\uC5D0\uC11C \uC120\uC218\uB97C \uB0A0\uCE74\uB86D\uAC8C, \uC218\uC120\uC744 \uB0A0\uC52C\uD558\uAC8C \uADF8\uB9B0 \uB4A4 \uAE38\uACE0 \uC881\uC740 \uC120\uCCB4\uB97C \uC2DC\uB3C4\uD574 \uBCF4\uC138\uC694."},start:"frigate",fix:{vmax:30},unit:"MW",d:2,better:"low",rules:[{en:"Top speed 30 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 30\uB178\uD2B8",ok:n=>n.vmax>=30},{en:"Length \u2264 130 m",ko:"\uAE38\uC774 130 m \uC774\uD558",ok:n=>n.L<=130},{en:"Helicopter deck + hangar",ko:"\uD5EC\uAE30 \uAC11\uD310 + \uACA9\uB0A9\uACE0",ok:n=>n.eq.AF==="heli"}],score:(n,t)=>t.Pinst/1e3},sprint:{en:"Speed record under 500 t",ko:"500 t \uC774\uD558 \uC18D\uB825 \uAE30\uB85D",goal:{en:"Highest top speed with a crewed ship of 500 t or less and a gun of 40 mm or larger.",ko:"\uC720\uC778, 500 t \uC774\uD558, 40 mm \uC774\uC0C1 \uD568\uD3EC\uB97C \uB2E8 \uBC30\uB85C \uCD5C\uACE0 \uC18D\uB825 \uB0B4\uAE30."},tip:{en:"Power density and fuel load limit you: shorten the range and keep weight low.",ko:"\uCD9C\uB825 \uBC00\uB3C4\uC640 \uC5F0\uB8CC\uAC00 \uD55C\uACC4\uC785\uB2C8\uB2E4. \uD56D\uC18D \uAC70\uB9AC\uB97C \uC904\uC774\uACE0 \uBB34\uAC8C\uB97C \uB0AE\uCD94\uC138\uC694."},start:"patrol",unit:"kn",d:0,better:"high",rules:[{en:"Displacement \u2264 500 t",ko:"\uBC30\uC218\uB7C9 500 t \uC774\uD558",ok:(n,t)=>t.disp<=500},{en:"Crewed",ko:"\uC720\uC778",ok:n=>!n.crewless},{en:"Gun 40 mm or larger",ko:"40 mm \uC774\uC0C1 \uD568\uD3EC",ok:n=>Object.values(n.eq).flat().some(t=>je[t]&&je[t].kind==="gun")}],score:n=>n.vmax},range:{en:"Longest range under 2,000 t",ko:"2,000 t \uC774\uD558 \uCD5C\uC7A5 \uD56D\uC18D",goal:{en:"Go as far as you can at 16 knots cruise with a ship of 2,000 t or less, top speed 25 kn or more.",ko:"2,000 t \uC774\uD558, \uCD5C\uACE0 25\uB178\uD2B8 \uC774\uC0C1\uC778 \uBC30\uB85C \uC21C\uD56D 16\uB178\uD2B8\uC5D0\uC11C \uAC00\uC7A5 \uBA40\uB9AC \uAC00\uAE30."},tip:{en:"A fine hull needs less fuel per mile. Diesel uses less fuel than gas turbines.",ko:"\uB0A0\uC52C\uD55C \uC120\uCCB4\uB294 \uB9C8\uC77C\uB2F9 \uC5F0\uB8CC\uAC00 \uC801\uC2B5\uB2C8\uB2E4. \uB514\uC824\uC774 \uAC00\uC2A4\uD130\uBE48\uBCF4\uB2E4 \uC5F0\uB8CC\uB97C \uB35C \uC501\uB2C8\uB2E4."},start:"corvette",fix:{vcr:16},unit:"nm",d:0,better:"high",rules:[{en:"Displacement \u2264 2,000 t",ko:"\uBC30\uC218\uB7C9 2,000 t \uC774\uD558",ok:(n,t)=>t.disp<=2e3},{en:"Cruise 16 kn",ko:"\uC21C\uD56D 16\uB178\uD2B8",ok:n=>n.vcr>=16},{en:"Top speed \u2265 25 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 25\uB178\uD2B8 \uC774\uC0C1",ok:n=>n.vmax>=25}],score:n=>n.range},payload:{en:"Most payload under 1,500 t",ko:"1,500 t \uC774\uD558 \uCD5C\uB300 \uD0D1\uC7AC\uB7C9",goal:{en:"Carry the heaviest equipment fit on a ship of 1,500 t or less that still makes 26 knots.",ko:"1,500 t \uC774\uD558\uC774\uBA74\uC11C 26\uB178\uD2B8\uB97C \uB0B4\uB294 \uBC30\uC5D0 \uAC00\uC7A5 \uBB34\uAC70\uC6B4 \uC7A5\uBE44 \uC2E3\uAE30."},tip:{en:"Heavy items low and amidships keep GM up. Deck space is the other limit.",ko:"\uBB34\uAC70\uC6B4 \uC7A5\uBE44\uB97C \uB0AE\uACE0 \uAC00\uC6B4\uB370\uC5D0 \uB450\uBA74 GM\uC774 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uAC11\uD310 \uACF5\uAC04\uB3C4 \uD55C\uACC4\uC785\uB2C8\uB2E4."},start:"corvette",unit:"t",d:0,better:"high",rules:[{en:"Displacement \u2264 1,500 t",ko:"\uBC30\uC218\uB7C9 1,500 t \uC774\uD558",ok:(n,t)=>t.disp<=1500},{en:"Top speed \u2265 26 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 26\uB178\uD2B8 \uC774\uC0C1",ok:n=>n.vmax>=26}],score:(n,t)=>LM(t)}};function Gp(n,t,e){let i=yr[n],s=i.rules.map(o=>({q:o,ok:!!o.ok(t,e)})),r=DM(e),a=r&&s.every(o=>o.ok);return{c:i,rules:s,checksOk:r,valid:a,score:i.score(t,e)}}var Vp="nt_wb_best";function gu(){try{return JSON.parse(localStorage.getItem(Vp)||"{}")}catch{return{}}}function Wp(n,t,e,i){let s=gu(),r=yr[n],a=s[n],o=!a||(r.better==="high"?t>a.score:t<a.score);if(o){s[n]={score:t,hash:e,name:i,at:Date.now()};try{localStorage.setItem(Vp,JSON.stringify(s))}catch{}}return o}var Ne={l:40,r:10,t:12,b:28},Xp=n=>{let t=Math.pow(10,Math.floor(Math.log10(n))),e=n/t;return(e<=1?1:e<=2?2:e<=5?5:10)*t},xu=(n,t,e)=>n.map((i,s)=>(s?"L":"M")+t(i[0]).toFixed(1)+" "+e(i[1]).toFixed(1)).join("");function qp(n,t,e,i,s,r,a){let o=h=>Ne.l+h/n*(360-Ne.l-Ne.r),c=h=>200-Ne.b-h/t*(200-Ne.t-Ne.b),l="";for(let h=0;h<=n+1e-9;h+=e)l+=`<line x1="${o(h)}" x2="${o(h)}" y1="${Ne.t}" y2="${200-Ne.b}" class="c-grid"/><text x="${o(h)}" y="${200-Ne.b+13}" class="c-ax" text-anchor="middle">${Math.round(h)}</text>`;for(let h=0;h<=t+1e-9;h+=i)l+=`<line x1="${Ne.l}" x2="${360-Ne.r}" y1="${c(h)}" y2="${c(h)}" class="c-grid"/><text x="${Ne.l-5}" y="${c(h)+3}" class="c-ax" text-anchor="end">${a(h)}</text>`;return l+=`<text x="${360-Ne.r}" y="198" class="c-lab" text-anchor="end">${s}</text><text x="${Ne.l-34}" y="${Ne.t-2}" class="c-lab">${r}</text>`,{X:o,Y:c,g:l}}function _u(n,t,e){let i=Math.max(...n.map(d=>d.pts[d.pts.length-1].v)),s=Math.max(t.inst,...n.map(d=>Math.max(...d.pts.map(f=>f.P))))/1e3*1.08,r=Xp(s/5),a=Math.ceil(s/r)*r,o=i>30?10:5,{X:c,Y:l,g:h}=qp(i,a,o,r,e.x,e.y,d=>r<1?d.toFixed(1):Math.round(d)),u=`<svg viewBox="0 0 360 200" class="wb-chart" role="img" aria-label="${e.title}">${h}`;return u+=`<line x1="${Ne.l}" x2="${360-Ne.r}" y1="${l(t.inst/1e3)}" y2="${l(t.inst/1e3)}" class="c-inst"/><text x="${360-Ne.r-2}" y="${l(t.inst/1e3)-4}" class="c-ax c-inst-t" text-anchor="end">${e.inst}</text>`,[t.vcr,t.vmax].forEach(d=>{d<=i&&(u+=`<line x1="${c(d)}" x2="${c(d)}" y1="${Ne.t}" y2="${200-Ne.b}" class="c-mark"/>`)}),n.forEach(d=>{u+=`<path d="${xu(d.pts.map(f=>[f.v,f.P/1e3]),c,l)}" class="${d.cls}"/>`}),u+='<circle class="c-dot" r="4" cx="-9" cy="-9"/><circle class="c-dot2" r="4" cx="-9" cy="-9"/></svg>',{svg:u,X:c,Y:l}}function $p(n,t,e,i){let s=n[n.length-1].deg,r=Math.max(.1,...n.map(x=>x.gz),Math.min(t,3))*1.12,a=Xp(r/4),o=Math.ceil(r/a)*a,c=Math.min(0,...n.map(x=>x.gz)),{X:l,Y:h,g:u}=qp(s,o,10,a,i.x,i.y,x=>x.toFixed(a<.1?2:a<1?1:0)),d=`<svg viewBox="0 0 360 200" class="wb-chart" role="img" aria-label="${i.title}">${u}`,f=n.filter(x=>x.deg<=40);d+=`<path d="${xu([[0,0],...f.map(x=>[x.deg,Math.max(0,x.gz)]),[40,0]],l,h)}Z" class="c-area"/>`,[30,40].forEach(x=>{d+=`<line x1="${l(x)}" x2="${l(x)}" y1="${Ne.t}" y2="${200-Ne.b}" class="c-mark"/>`});let p=Math.min(s,57.3*Math.min(1,o/Math.max(1e-6,t)));return d+=`<line x1="${l(0)}" y1="${h(0)}" x2="${l(p)}" y2="${h(t*p/57.3)}" class="c-gm"/>`,d+=`<line x1="${Ne.l}" x2="${360-Ne.r}" y1="${h(.2)}" y2="${h(.2)}" class="c-min"/>`,d+=`<path d="${xu(n.map(x=>[x.deg,Math.max(c,x.gz)]),l,h)}" class="c-you"/>`,d+=`<circle cx="${l(e.maxDeg)}" cy="${h(e.maxGz)}" r="4" class="c-pk"/></svg>`,d}var tn=document.documentElement.lang==="ko",Qe=n=>tn?n.ko:n.en,Dt=n=>document.getElementById(n),NM=tn?"ko-KR":"en-US",ct=(n,t=0)=>isFinite(n)?n.toLocaleString(NM,{minimumFractionDigits:t,maximumFractionDigits:t}):"\u2013",Ct=tn?{disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",light:"\uACBD\uD558 \uC911\uB7C9",draught:"\uD758\uC218",power:"\uC124\uCE58 \uCD9C\uB825",crew:"\uC2B9\uC870\uC6D0",gm:"\uBA54\uD0C0\uC13C\uD130 \uB192\uC774 GM",fuel:"\uC5F0\uB8CC",endur:"\uD56D\uC18D \uC77C\uC218",fn:"\uD504\uB8E8\uB4DC \uC218",cb:"\uBC29\uD615\uACC4\uC218",lwl:"\uC218\uC120 \uAE38\uC774",cruise:"\uC21C\uD56D \uCD9C\uB825",elec:"\uBC1C\uC804\uAE30",unmanned:"\uBB34\uC778",checks:"\uC810\uAC80 7\uAC1C",wb:"\uC911\uB7C9 \uAD6C\uC131",groups:{struct:"\uC120\uCCB4 \uAD6C\uC870",outfit:"\uC758\uC7A5\xB7\uBCF4\uAE30",mach:"\uCD94\uC9C4 \uAE30\uAD00",elec:"\uC804\uAE30",equip:"\uBB34\uC7A5\xB7\uC13C\uC11C",accom:"\uAC70\uC8FC",margin:"\uC5EC\uC720",fuel:"\uC5F0\uB8CC",other:"\uAE30\uD0C0 \uC7AC\uD654"},ck:{sink:[n=>`\uD758\uC218 ${ct(n.h.T,2)} m, \uAC11\uD310\uAE4C\uC9C0 \uC5EC\uC720\uAC00 \uCDA9\uBD84\uD569\uB2C8\uB2E4.`,n=>`\uACFC\uC801: \uD758\uC218 ${ct(n.h.T,2)} m\uAC00 \uAC11\uD310\uC5D0 \uB108\uBB34 \uAC00\uAE5D\uC2B5\uB2C8\uB2E4. \uC120\uCCB4\uB97C \uD0A4\uC6B0\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],freeboard:[(n,t)=>`\uAC74\uD604 ${ct(n.freeboard,2)} m (\uCD5C\uC18C ${ct(t.val,2)} m)`,(n,t)=>`\uAC74\uD604 ${ct(n.freeboard,2)} m\uAC00 \uCD5C\uC18C ${ct(t.val,2)} m\uBCF4\uB2E4 \uB0AE\uC2B5\uB2C8\uB2E4. \uAE4A\uC774(D)\uB97C \uB298\uB9AC\uC138\uC694.`],gm:[(n,t)=>t.warn?`GM ${ct(n.GM,2)} m: \uB108\uBB34 \uCEE4\uC11C \uD6A1\uB3D9\uC694\uAC00 \uBE60\uB974\uACE0 \uAC70\uCE60 \uC218 \uC788\uC2B5\uB2C8\uB2E4.`:`GM ${ct(n.GM,2)} m (\uCD5C\uC18C ${ct(t.val,2)} m)`,(n,t)=>`GM ${ct(n.GM,2)} m\uAC00 \uCD5C\uC18C ${ct(t.val,2)} m\uBCF4\uB2E4 \uC791\uC2B5\uB2C8\uB2E4. \uD3ED\uC744 \uB298\uB9AC\uAC70\uB098 \uB192\uC740 \uACF3\uC758 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],power:[(n,t)=>t.warn?`\uCD9C\uB825 \uBC00\uB3C4 ${ct(n.kwPerT,1)} kW/t: \uB192\uC74C, \uD070 \uAE30\uAD00\uC2E4\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.`:`\uCD9C\uB825 \uBC00\uB3C4 ${ct(n.kwPerT,1)} kW/t`,n=>`\uCD9C\uB825 \uBC00\uB3C4 ${ct(n.kwPerT,1)} kW/t: \uBE44\uD604\uC2E4\uC801\uC73C\uB85C \uB192\uC2B5\uB2C8\uB2E4. \uCD5C\uACE0 \uC18D\uB825\uC744 \uB0AE\uCD94\uC138\uC694.`],speed:[(n,t)=>t.warn?`\uD504\uB8E8\uB4DC \uC218 ${ct(n.Fn,2)}: \uC800\uD56D \uD639(hump) \uAD6C\uAC04\uC774\uB77C \uCD9C\uB825\uC774 \uAE09\uC99D\uD569\uB2C8\uB2E4.`:`\uD504\uB8E8\uB4DC \uC218 ${ct(n.Fn,2)}`,n=>`\uD504\uB8E8\uB4DC \uC218 ${ct(n.Fn,2)}: \uC774 \uAE38\uC774\uC758 \uBC30\uC218\uB7C9\uD615 \uB2E8\uB3D9\uC120\uC5D0\uB294 \uB108\uBB34 \uBE60\uB985\uB2C8\uB2E4. \uB2E4\uB3D9\uC120\uC774\uB098 \uD65C\uC8FC\uD615\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.`],aviation:[(n,t)=>t.val&&t.val!=="none"?"\uD56D\uACF5 \uC2DC\uC124 \uD06C\uAE30\uAC00 \uC120\uCCB4\uC5D0 \uB9DE\uC2B5\uB2C8\uB2E4.":"\uD56D\uACF5 \uC2DC\uC124 \uC5C6\uC74C",(n,t)=>t.val==="heli"?"\uD5EC\uAE30 \uAC11\uD310\uACFC \uACA9\uB0A9\uACE0\uB294 \uAE38\uC774 90 m, \uD3ED 12.5 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.":t.val==="helideck"?"\uD5EC\uAE30 \uAC11\uD310\uC740 \uAE38\uC774 70 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.":"\uBB34\uC778\uAE30 \uAC11\uD310\uC740 \uAE38\uC774 38 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."],fuel:[(n,t)=>`\uC5F0\uB8CC\uAC00 \uBC30\uC218\uB7C9\uC758 ${ct(t.val*100,1)}%${t.warn?" (\uB9CE\uC740 \uD3B8)":""}`,(n,t)=>`\uC5F0\uB8CC\uAC00 \uBC30\uC218\uB7C9\uC758 ${ct(t.val*100,1)}%: \uB108\uBB34 \uB9CE\uC2B5\uB2C8\uB2E4. \uD56D\uC18D \uAC70\uB9AC\uB098 \uC21C\uD56D \uC18D\uB825\uC744 \uC904\uC774\uC138\uC694.`]},X:{space:[(n,t)=>`\uAC11\uD310 \uACF5\uAC04: ${ct(t.val.need)} m / \uC57D ${ct(t.val.avail)} m \uC0AC\uC6A9`,(n,t)=>`\uAC11\uD310 \uACF5\uAC04 \uBD80\uC871: \uC7A5\uBE44\uC5D0 ${ct(t.val.need)} m\uAC00 \uD544\uC694\uD55C\uB370 \uC57D ${ct(t.val.avail)} m\uBFD0\uC785\uB2C8\uB2E4. \uBC30\uB97C \uB298\uB9AC\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],layout:[()=>"\uAC11\uD310 \uBC30\uCE58: \uACB9\uCE58\uB294 \uC7A5\uBE44 \uC5C6\uC74C",(n,t)=>`${t.val} 3D\uC5D0\uC11C \uB04C\uC5B4\uC11C \uC62E\uAE30\uAC70\uB098 "\uC790\uB3D9 \uBC30\uCE58"\uB97C \uB204\uB974\uC138\uC694.`],imo:[()=>"\uD070 \uAC01\uB3C4 \uBCF5\uC6D0\uC131(GZ)\uC774 IMO \uAE30\uC900 6\uAC1C\uB97C \uBAA8\uB450 \uB9CC\uC871\uD569\uB2C8\uB2E4.",(n,t)=>`\uD070 \uAC01\uB3C4 \uBCF5\uC6D0\uC131\uC774 IMO \uAE30\uC900\uC744 \uBABB \uB9DE\uCDA5\uB2C8\uB2E4: ${t.val}. \uD3ED\uC774\uB098 \uAE4A\uC774\uB97C \uB298\uB9AC\uC138\uC694.`]},shortX:{space:"\uAC11\uD310 \uACF5\uAC04 \uBD80\uC871",layout:"\uC7A5\uBE44 \uACB9\uCE68",imo:"IMO \uBCF5\uC6D0\uC131 \uBBF8\uB2EC"},where:{house:"\uC0C1\uBD80\uAD6C\uC870",hangar:"\uACA9\uB0A9\uACE0",flight:"\uBE44\uD589\uAC11\uD310",edge:"\uAC11\uD310 \uBC16"},imoN:{a30:"0~30\xB0 \uBA74\uC801",a40:"0~40\xB0 \uBA74\uC801",a3040:"30~40\xB0 \uBA74\uC801",gz30:"30\xB0 \uC774\uC0C1\uC5D0\uC11C GZ",amax:"\uCD5C\uB300 GZ \uAC01\uB3C4",gm:"\uCD08\uAE30 GM"},lnPlan:"\uC218\uC120 \uBAA8\uC591 (\uC704\uC5D0\uC11C)",lnPlanHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C \uB04C\uAE30",lnProf:"\uC606\uBAA8\uC2B5",lnProfHint:"\uC120\uC218 \uACBD\uC0AC\xB7\uC120\uC218 \uD604\uD638\xB7\uC120\uBBF8 \uB4E4\uB9BC",lnBody:"\uC815\uBA74 \uC120\uB3C4 (\uB2E8\uBA74)",lnBodyHint:"\uC810\uC744 \uC88C\uC6B0\uB85C \uB04C\uAE30: \uB2E8\uBA74 \uBE44\uB300\uB3C4\xB7\uD50C\uB808\uC5B4",fm:{Cp:"\uC8FC\uD615\uACC4\uC218 Cp",CpTip:"\uBC30\uC218 \uBD80\uD53C \xF7 (\uC911\uC559\uB2E8\uBA74 \uBA74\uC801 \xD7 \uC218\uC120 \uAE38\uC774). \uB0AE\uC744\uC218\uB85D \uC591 \uB05D\uC774 \uAC00\uB298\uC5B4\uC838 \uACE0\uC18D\uC5D0 \uC720\uB9AC\uD558\uC9C0\uB9CC \uBC30\uC218\uB7C9\uC774 \uC904\uC5B4\uB4ED\uB2C8\uB2E4.",Cm:"\uC911\uC559\uB2E8\uBA74\uACC4\uC218 Cm",CmTip:"\uC911\uC559\uB2E8\uBA74 \uBA74\uC801 \xF7 (\uD3ED \xD7 \uD758\uC218). \uD074\uC218\uB85D \uBE4C\uC9C0\uAC00 \uAC01\uC9C0\uACE0 \uBC14\uB2E5\uC774 \uD3C9\uD3C9\uD574\uC9D1\uB2C8\uB2E4.",lcb:"\uBD80\uC2EC \uC704\uCE58 LCB",lcbTip:"\uC218\uC120 \uAE38\uC774 \uC911\uC559\uC5D0\uC11C \uBD80\uB825 \uC911\uC2EC\uAE4C\uC9C0\uC758 \uAC70\uB9AC, \uC218\uC120 \uAE38\uC774\uC758 %. \uC55E\uCABD\uC774 +\uC785\uB2C8\uB2E4. \uACE0\uC18D\uC120\uC77C\uC218\uB85D \uB4A4\uCABD(\u2212)\uC774 \uC720\uB9AC\uD569\uB2C8\uB2E4.",cwp:"\uC218\uC120\uBA74\uC801\uACC4\uC218 Cwp",cwpTip:"\uC218\uC120\uBA74 \uBA74\uC801 \xF7 (\uC218\uC120 \uAE38\uC774 \xD7 \uD3ED). \uD074\uC218\uB85D \uCD08\uAE30 \uBCF5\uC6D0\uC131(BM)\uC774 \uCEE4\uC9D1\uB2C8\uB2E4. \uC790\uB3D9\uC774\uBA74 \uB2E8\uBA74\uC801 \uACE1\uC120\uC5D0 \uB9DE\uCDB0 \uC815\uD574\uC9D1\uB2C8\uB2E4.",iE:"\uC120\uC218 \uC785\uC0AC\uAC01",iETip:"\uC120\uC218\uC5D0\uC11C \uC124\uACC4 \uC218\uC120\uC774 \uC911\uC2EC\uC120\uACFC \uC774\uB8E8\uB294 \uBC18\uAC01. \uC790\uB3D9\uC774\uBA74 Holtrop\uC758 \uCD94\uC815\uC2DD\uC73C\uB85C \uC815\uD569\uB2C8\uB2E4.",wT:"\uD2B8\uB79C\uC12C \uD3ED (\uC218\uC120, \xD7\uD3ED)",wTTip:"\uC120\uBBF8 \uB05D \uC124\uACC4 \uC218\uC120\uC758 \uD3ED\uC744 \uCD5C\uB300 \uD3ED\uC5D0 \uB300\uD55C \uBE44\uB85C \uB098\uD0C0\uB0B8 \uAC12\uC785\uB2C8\uB2E4.",tT:"\uD2B8\uB79C\uC12C \uC7A0\uAE40 (\xD7\uD758\uC218)",tTTip:"\uD2B8\uB79C\uC12C \uC544\uB798 \uB05D\uC774 \uC218\uBA74 \uC544\uB798\uB85C \uC7A0\uAE34 \uAE4A\uC774\uB97C \uD758\uC218\uC5D0 \uB300\uD55C \uBE44\uB85C \uB098\uD0C0\uB0B8 \uAC12\uC785\uB2C8\uB2E4. \uACE0\uC18D\uC120\uC77C\uC218\uB85D \uD07D\uB2C8\uB2E4.",flare:"\uD50C\uB808\uC5B4",auto:"\uC790\uB3D9",lock:"\uACC4\uC218 \uC720\uC9C0 (\uC810\uC744 \uB04C\uBA74 \uB098\uBA38\uC9C0\uAC00 \uB9DE\uCDB0 \uBC14\uB01C)",fit:"\uC18D\uB825\uC5D0 \uB9DE\uCD94\uAE30",clear:"\uB048 \uC810 \uC9C0\uC6B0\uAE30",reset:"\uCC98\uC74C \uAC12\uC73C\uB85C",csv:"\uC624\uD504\uC14B \uD45C CSV",obj:"3D \uC120\uCCB4 OBJ (\uB77C\uC774\uB178\uC6A9)",pSac:"\uB2E8\uBA74\uC801 \uACE1\uC120",pSacHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C: \uADF8 \uC790\uB9AC \uBD80\uD53C",pPlanHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C: \uC218\uC120 \uD3ED",pProfHint:"\uC120\uC218 \uACBD\uC0AC\xB7\uD604\uD638\xB7\uD2B8\uB79C\uC12C\xB7\uC120\uC218 \uBC11",pBodyHint:"\uC810\uC744 \uC88C\uC6B0\uB85C: \uB2E8\uBA74 \uBE44\uB300\uB3C4",dashed:"\uC810\uC120\uC740 \uC790\uB3D9 \uC120\uD615",iEs:"\uC785\uC0AC\uAC01",colT:"\uBAA9\uD45C",colD:"\uC124\uACC4 \uC218\uC120",colL:"\uB9CC\uC7AC \uD758\uC218",Tcol:"\uD758\uC218",cwpMiss:n=>`\uC774 Cp\uC640 \uD2B8\uB79C\uC12C\uC73C\uB85C\uB294 Cwp\uB97C \uC815\uD55C \uAC12\uC73C\uB85C \uB9CC\uB4E4 \uC218 \uC5C6\uC5B4 ${n}\uB85C \uB450\uC5C8\uC2B5\uB2C8\uB2E4. \uC785\uC0AC\uAC01\uC744 \uC904\uC774\uAC70\uB098 \uD2B8\uB79C\uC12C \uD3ED\uC744 \uC904\uC5EC \uBCF4\uC138\uC694.`,fitDone:(n,t,e)=>`\uD504\uB8E8\uB4DC \uC218 ${n}\uC5D0 \uB9DE\uCDB0 Cp ${t}, LCB ${e}%\uB85C \uBC14\uAFE8\uC2B5\uB2C8\uB2E4. \uACF5\uAC1C\uB41C \uC124\uACC4 \uC9C0\uCE68\uC758 \uC77C\uBC18\uC801\uC778 \uACBD\uD5A5\uC774\uB77C \uCD9C\uBC1C\uC810\uC73C\uB85C \uC4F0\uC138\uC694.`,limit:'\uACC4\uC218\uB97C \uC9C0\uD0A4\uBA74\uC11C \uBC14\uAFC0 \uC218 \uC788\uB294 \uACF3\uAE4C\uC9C0\uB9CC \uC6C0\uC9C1\uC600\uC5B4\uC694. \uB354 \uBC14\uAFB8\uB824\uBA74 \uC704\uC758 Cp\uB098 LCB\uB97C \uC9C1\uC811 \uBC14\uAFB8\uAC70\uB098 "\uACC4\uC218 \uC720\uC9C0"\uB97C \uB044\uC138\uC694.',fairOk:"\uB9E4\uB048\uD568 \uC810\uAC80: \uC218\uC120 6\uAC1C \uBAA8\uB450 \uAD74\uACE1 \uC5C6\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",fairBad:n=>`\uB9E4\uB048\uD568 \uC810\uAC80: ${n} \uB192\uC774\uC758 \uC218\uC120\uC5D0 \uAD74\uACE1\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB048 \uC810\uC744 \uC870\uAE08 \uB418\uB3CC\uB824 \uBCF4\uC138\uC694.`},spStd2:"\uC790\uB3D9 \uC120\uD615",perfStd2:"\uC790\uB3D9 \uC120\uD615",legacy:"\uC608\uC804 \uBC29\uC2DD",lnAft:"\uC120\uBBF8",lnFwd:"\uC120\uC218",lnStern:"\uC120\uBBF8",lnBow:"\uC120\uC218",lnAftSt:"\uC120\uBBF8 \uCABD \uB2E8\uBA74",lnFwdSt:"\uC120\uC218 \uCABD \uB2E8\uBA74",sp:"\uC18D\uB825\u2013\uB9C8\uB825 \uACE1\uC120",spYou:"\uB0B4 \uD568\uD615",spStd:"\uD45C\uC900 \uD568\uD615",spInst:"\uC124\uCE58 \uCD9C\uB825",spAt:"\uC18D\uB825",spNeed:"\uD544\uC694 \uCD9C\uB825",perfT:"\uAE30\uBCF8 \uC131\uB2A5",perfStd:"\uD45C\uC900 \uD568\uD615",perfYou:"\uB0B4 \uD568\uD615",pf:{disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",T:"\uD758\uC218",cb:"\uBC29\uD615\uACC4\uC218 Cb",cp:"\uC8FC\uD615\uACC4\uC218 Cp",cm:"\uC911\uC559\uB2E8\uBA74\uACC4\uC218 Cm",S:"\uCE68\uC218 \uD45C\uBA74\uC801",Pt:"\uCD5C\uACE0 \uC18D\uB825 \uD544\uC694 \uCD9C\uB825",vSame:"\uAC19\uC740 \uC5D4\uC9C4\uC73C\uB85C \uB0BC \uC218 \uC788\uB294 \uC18D\uB825",fuel:"\uD56D\uC18D\uC5D0 \uD544\uC694\uD55C \uC5F0\uB8CC",gm:"GM",gz:"\uCD5C\uB300 GZ (\uAC01\uB3C4)",roll:"\uD6A1\uB3D9\uC694 \uC8FC\uAE30",imo:"IMO \uBCF5\uC6D0\uC131",pass:"\uD1B5\uACFC",fail:"\uBBF8\uB2EC"},gzT:"\uBCF5\uC6D0\uB825 \uACE1\uC120 (GZ)",gzNote:"\uC0C1\uBD80\uAD6C\uC870\uC640 \uCE68\uC218\uAC01\uC740 \uB123\uC9C0 \uC54A\uC740 \uBCF4\uC218\uC801 \uCD94\uC815\uC785\uB2C8\uB2E4. \uAD70\uD568\uC740 \uD574\uAD70\uBCC4 \uAE30\uC900\uC744 \uB530\uB974\uBA70, \uC5EC\uAE30\uC11C\uB294 IMO 2008 IS Code \uC77C\uBC18 \uAE30\uC900\uC73C\uB85C \uBE44\uAD50\uD569\uB2C8\uB2E4.",gzVan:"\uBCF5\uC6D0\uB825 \uC18C\uC2E4\uAC01",method:{holtrop:"Holtrop\u2013Mennen \uC800\uD56D \uCD94\uC815",blend:"Holtrop\u2013Mennen \u2192 \uACE0\uC18D \uACBD\uD5D8\uC2DD\uC73C\uB85C \uC774\uC5B4 \uBD99\uC784",emp:"\uACBD\uD5D8\uC2DD \uC800\uD56D \uCD94\uC815 (\uB2E4\uB3D9\uC120\xB7\uACE0\uC18D)"},sz:{btn:"\uD06C\uAE30 \uCC3E\uAE30",run:"\uCC3E\uB294 \uC911\u2026",none:"\uC870\uAC74\uC744 \uBAA8\uB450 \uB9CC\uC871\uD558\uB294 \uD06C\uAE30\uB97C 220 m \uC548\uC5D0\uC11C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC18D\uB825\uC774\uB098 \uD56D\uC18D \uAC70\uB9AC\uB97C \uB0AE\uCD94\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC5EC \uBCF4\uC138\uC694.",use:"\uC774 \uD06C\uAE30\uB85C",slender:"\uB0A0\uC52C\uD615",balanced:"\uADE0\uD615\uD615",stable:"\uC548\uC815\uD615",uses:n=>`\uAE30\uC900: \uCD5C\uACE0 ${n.vmax}\uB178\uD2B8, \uD56D\uC18D ${ct(n.range)} nm, \uC9C0\uAE08 \uACE0\uB978 \uC7A5\uBE44 (\uB2E4\uB978 \uD0ED\uC5D0\uC11C \uBC14\uAFC0 \uC218 \uC788\uC74C)`},ch:{pick:"\uB3C4\uC804 \uACFC\uC81C\uB97C \uACE0\uB974\uC138\uC694",on:"\uB3C4\uC804 \uC911",rules:"\uADDC\uCE59",checks:"\uC810\uAC80 \uBAA8\uB450 \uD1B5\uACFC",score:"\uC810\uC218",best:"\uB0B4 \uCD5C\uACE0 \uAE30\uB85D",none:"\uAE30\uB85D \uC5C6\uC74C",save:"\uAE30\uB85D \uC800\uC7A5",saved:"\uC0C8 \uCD5C\uACE0 \uAE30\uB85D \uC800\uC7A5\uB428!",notBest:"\uAE30\uC874 \uCD5C\uACE0 \uAE30\uB85D\uC774 \uB354 \uC88B\uC2B5\uB2C8\uB2E4",share:"\uB3C4\uC804\uC7A5 \uB9C1\uD06C \uBCF5\uC0AC",card:"\uC810\uC218 \uCE74\uB4DC PNG",quit:"\uB3C4\uC804 \uADF8\uB9CC\uD558\uAE30",invalid:"\uC544\uC9C1 \uADDC\uCE59\uC774\uB098 \uC810\uAC80\uC744 \uBABB \uB9DE\uCDC4\uC2B5\uB2C8\uB2E4",copied:"\uB9C1\uD06C \uBCF5\uC0AC\uB428 \u2713",shareText:(n,t)=>`NavalTool \uD568\uC815 \uB9CC\uB4E4\uAE30 \uB3C4\uC804 "${n}"\uC5D0\uC11C ${t}\uB97C \uAE30\uB85D\uD588\uC5B4\uC694. \uC774\uACA8 \uBCF4\uC138\uC694:`},dg:{tip:"3D \uD654\uBA74\uC5D0\uC11C \uC7A5\uBE44\uB97C \uB04C\uC5B4 \uC55E\uB4A4\uB85C \uC62E\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBE68\uAC04 \uC0C1\uC790\uB294 \uACB9\uCE5C \uACF3\uC785\uB2C8\uB2E4.",auto:"\uC790\uB3D9 \uBC30\uCE58",sel:"\uC120\uD0DD\uD55C \uC7A5\uBE44",reset:"\uC6D0\uB798 \uC790\uB9AC",fwd:"\uC55E\uC73C\uB85C",aft:"\uB4A4\uB85C",done:"\uB2EB\uAE30"},note:"\uAC1C\uB150 \uC124\uACC4 \uC218\uC900\uC758 \uCD94\uC815\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uD568\uC815 \uC124\uACC4\uB098 \uD2B9\uC815 \uD568\uC815\uC758 \uC131\uB2A5\uC774 \uC544\uB2D9\uB2C8\uB2E4.",photoOn:"\uC0AC\uC9C4 \uBAA8\uB4DC \uB044\uAE30",photoOff:"\uC0AC\uC9C4 \uBAA8\uB4DC",saved:"PNG \uC800\uC7A5\uB428",slotsTitle:"\uBB34\uC7A5\xB7\uC13C\uC11C",sideHint:"\uC5EC\uB7EC \uAC1C \uC120\uD0DD",short:{sink:"\uACFC\uC801",freeboard:"\uAC74\uD604 \uBD80\uC871",gm:"\uBCF5\uC6D0\uC131(GM) \uBD80\uC871",power:"\uCD9C\uB825 \uACFC\uB2E4",speed:"\uC18D\uB825 \uACFC\uB2E4",aviation:"\uD5EC\uAE30 \uAC11\uD310 \uACF5\uAC04 \uBD80\uC871",fuel:"\uC5F0\uB8CC \uACFC\uB2E4"},k:{disp:"\uBC30\uC218\uB7C9",T:"\uD758\uC218",P:"\uCD9C\uB825",allOk:"\uC810\uAC80 7\uAC1C \uBAA8\uB450 \uD1B5\uACFC. \uACB0\uACFC \uD0ED\uC5D0\uC11C \uC790\uC138\uD788 \uBCF4\uAE30"}}:{disp:"Full-load displacement",light:"Lightship",draught:"Draught",power:"Installed power",crew:"Crew",gm:"Metacentric height GM",fuel:"Fuel",endur:"Endurance",fn:"Froude number",cb:"Block coefficient",lwl:"Waterline length",cruise:"Cruise power",elec:"Generators",unmanned:"Unmanned",checks:"7 checks",wb:"Weight breakdown",groups:{struct:"Hull structure",outfit:"Outfit & systems",mach:"Propulsion",elec:"Electrical",equip:"Weapons & sensors",accom:"Accommodation",margin:"Margin",fuel:"Fuel",other:"Other deadweight"},ck:{sink:[n=>`Draught ${ct(n.h.T,2)} m leaves a safe margin to the deck.`,n=>`Overloaded: draught ${ct(n.h.T,2)} m is too close to the deck. Make the hull bigger or remove equipment.`],freeboard:[(n,t)=>`Freeboard ${ct(n.freeboard,2)} m (min. ${ct(t.val,2)} m)`,(n,t)=>`Freeboard ${ct(n.freeboard,2)} m is below ${ct(t.val,2)} m. Increase the depth D.`],gm:[(n,t)=>t.warn?`GM ${ct(n.GM,2)} m: very stiff, rolling will be quick and violent.`:`GM ${ct(n.GM,2)} m (min. ${ct(t.val,2)} m)`,(n,t)=>`GM ${ct(n.GM,2)} m is below ${ct(t.val,2)} m. Widen the hull or move weight lower.`],power:[(n,t)=>t.warn?`Power density ${ct(n.kwPerT,1)} kW/t: high, needs a big machinery space.`:`Power density ${ct(n.kwPerT,1)} kW/t`,n=>`Power density ${ct(n.kwPerT,1)} kW/t is unrealistic. Lower the top speed.`],speed:[(n,t)=>t.warn?`Froude number ${ct(n.Fn,2)}: hump region, power climbs steeply.`:`Froude number ${ct(n.Fn,2)}`,n=>`Froude number ${ct(n.Fn,2)} is too fast for a displacement monohull this long. Use a multihull or a planing form.`],aviation:[(n,t)=>t.val&&t.val!=="none"?"Aviation facilities fit the hull.":"No aviation facilities",(n,t)=>t.val==="heli"?"A helicopter deck with hangar needs at least 90 m length and 12.5 m beam.":t.val==="helideck"?"A helicopter deck needs at least 70 m length.":"A UAV deck needs at least 38 m length."],fuel:[(n,t)=>`Fuel is ${ct(t.val*100,1)}% of displacement${t.warn?" (on the heavy side)":""}`,(n,t)=>`Fuel is ${ct(t.val*100,1)}% of displacement, too much. Reduce range or cruise speed.`]},X:{space:[(n,t)=>`Deck space: ${ct(t.val.need)} of about ${ct(t.val.avail)} m used`,(n,t)=>`Not enough deck: the equipment needs ${ct(t.val.need)} m but only about ${ct(t.val.avail)} m is free. Lengthen the ship or remove items.`],layout:[()=>"Deck layout: nothing overlaps",(n,t)=>`${t.val} Drag it on the 3D ship or press "Auto-arrange".`],imo:[()=>"Large-angle stability (GZ) meets all 6 IMO criteria.",(n,t)=>`Large-angle stability fails the IMO criteria: ${t.val}. Add beam or depth.`]},shortX:{space:"not enough deck",layout:"items overlap",imo:"fails IMO stability"},where:{house:"the deckhouse",hangar:"the hangar",flight:"the flight deck",edge:"the deck edge"},imoN:{a30:"area 0\u201330\xB0",a40:"area 0\u201340\xB0",a3040:"area 30\u201340\xB0",gz30:"GZ at 30\xB0 or more",amax:"angle of max. GZ",gm:"initial GM"},lnPlan:"Waterline (top view)",lnPlanHint:"drag the dots up or down",lnProf:"Profile (side view)",lnProfHint:"bow rake, sheer, stern rise",lnBody:"Body plan (sections)",lnBodyHint:"drag sideways: section fullness and flare",fm:{Cp:"Prismatic coefficient Cp",CpTip:"Displaced volume \xF7 (midship area \xD7 waterline length). Lower means finer ends, better at high speed, but less displacement.",Cm:"Midship coefficient Cm",CmTip:"Midship section area \xF7 (beam \xD7 draught). Higher means a harder bilge and a flatter bottom.",lcb:"Centre of buoyancy LCB",lcbTip:"Distance from mid-waterline to the centre of buoyancy, % of waterline length, forward positive. Fast ships favour aft (\u2212).",cwp:"Waterplane coefficient Cwp",cwpTip:"Waterplane area \xF7 (waterline length \xD7 beam). Higher gives more initial stability (BM). On automatic it follows the sectional-area curve.",iE:"Entrance half-angle",iETip:"Half-angle of the design waterline at the stem. On automatic it uses the Holtrop estimate.",wT:"Transom width (waterline, \xD7 beam)",wTTip:"Width of the design waterline at the transom, as a fraction of the beam.",tT:"Transom immersion (\xD7 draught)",tTTip:"How deep the bottom of the transom sits below the waterline, as a fraction of the draught. Faster ships have more.",flare:"Flare",auto:"auto",lock:"Keep coefficients (dragging a dot re-solves the rest)",fit:"Fit to speed",clear:"Clear dragged dots",reset:"Start values",csv:"Offset table CSV",obj:"3D hull OBJ (for Rhino)",pSac:"Sectional-area curve",pSacHint:"drag up or down: volume there",pPlanHint:"drag up or down: waterline width",pProfHint:"bow rake, sheer, transom, forefoot",pBodyHint:"drag sideways: section fullness",dashed:"dashed: automatic hull",iEs:"Entrance",colT:"Target",colD:"Design WL",colL:"Loaded",Tcol:"Draught",cwpMiss:n=>`This Cp and transom cannot reach the Cwp you set, so it is ${n}. Try a smaller entrance angle or a narrower transom.`,fitDone:(n,t,e)=>`Set Cp ${t} and LCB ${e}% for Froude number ${n}. These follow general trends in published design guidance; use them as a starting point.`,limit:'The dot stopped where the rest of the hull can still keep the coefficients. To go further, change Cp or LCB above, or turn off "Keep coefficients".',fairOk:"Fairness check: all 6 waterlines run without a wiggle.",fairBad:n=>`Fairness check: the waterline at ${n} wiggles. Move a dragged dot back a little.`},spStd2:"Automatic hull",perfStd2:"Automatic hull",legacy:"older hull",lnAft:"Stern",lnFwd:"Bow",lnStern:"Stern",lnBow:"Bow",lnAftSt:"aft sections",lnFwdSt:"forward sections",sp:"Speed\u2013power curve",spYou:"Your lines",spStd:"Standard lines",spInst:"Installed power",spAt:"Speed",spNeed:"Power needed",perfT:"Basic performance",perfStd:"Standard",perfYou:"Your lines",pf:{disp:"Full-load displacement",T:"Draught",cb:"Block coefficient Cb",cp:"Prismatic coefficient Cp",cm:"Midship coefficient Cm",S:"Wetted surface",Pt:"Power for top speed",vSame:"Speed with the same engines",fuel:"Fuel for the range",gm:"GM",gz:"Max. GZ (angle)",roll:"Roll period",imo:"IMO stability",pass:"pass",fail:"fail"},gzT:"Righting-arm curve (GZ)",gzNote:"Conservative: superstructure and downflooding are not included. Navies use their own standards; this compares against the IMO 2008 IS Code general criteria.",gzVan:"vanishing angle",method:{holtrop:"Holtrop\u2013Mennen resistance",blend:"Holtrop\u2013Mennen blended into a high-speed empirical model",emp:"empirical resistance (multihull / high speed)"},sz:{btn:"Find sizes",run:"Searching\u2026",none:"No size up to 220 m meets everything. Lower the speed or range, or remove some equipment.",use:"Use this size",slender:"Slender",balanced:"Balanced",stable:"Stable",uses:n=>`Uses: top speed ${n.vmax} kn, range ${ct(n.range)} nm and the equipment you picked (change them in the other tabs)`},ch:{pick:"Pick a challenge",on:"Challenge on",rules:"Rules",checks:"All design checks pass",score:"Score",best:"My best",none:"no record yet",save:"Save my score",saved:"New best saved!",notBest:"Your earlier best is better",share:"Copy challenge link",card:"Score card PNG",quit:"Leave challenge",invalid:"Rules or checks not met yet",copied:"Link copied \u2713",shareText:(n,t)=>`I scored ${t} in the "${n}" challenge on NavalTool Warship Builder. Beat it:`},dg:{tip:"Drag equipment on the 3D ship to move it fore and aft. Red boxes show clashes.",auto:"Auto-arrange",sel:"Selected",reset:"Standard spot",fwd:"Forward",aft:"Aft",done:"Close"},note:"Concept-stage estimate. Not the design or performance of any real ship.",photoOn:"Exit photo mode",photoOff:"Photo mode",saved:"PNG saved",slotsTitle:"Weapons & sensors",sideHint:"pick any",short:{sink:"overloaded",freeboard:"low freeboard",gm:"low stability (GM)",power:"too much power",speed:"too fast",aviation:"no room for aviation",fuel:"too much fuel"},k:{disp:"displacement",T:"draught",P:"power",allOk:"All 7 checks pass. See Results for details"}},lm=["A","B","M1","M2","AF"],kn=null,vc=["hull","L","B","D","vmax","vcr","range","prop","paint","name","num"],st=JSON.parse(JSON.stringify(xs.frigate));st.name=tn?"\uD55C\uBC14\uB2E4":"Sea Guardian";st.num="151";st.hv=2;function UM(){if(location.hash.length<3)return!1;let n=new URLSearchParams(location.hash.slice(1));n.has("p")&&xs[n.get("p")]&&(st=JSON.parse(JSON.stringify(xs[n.get("p")]))),vc.forEach(s=>{if(!n.has(s))return;let r=["hull","prop","paint","name","num"].includes(s)?n.get(s):+n.get(s);(typeof r=="string"||isFinite(r))&&(st[s]=r)}),st.crewless=n.get("u")==="1",n.has("name")||(st.name=tn?"\uD55C\uBC14\uB2E4":"Sea Guardian"),n.has("num")||(st.num="151"),st.eq={};let t=s=>s==="B"?"sB":s;gs.forEach(s=>{let r=n.has(t(s.id))?t(s.id):s.id;n.has(r)&&!(s.id==="B"&&r==="B"&&isFinite(+n.get(r)))&&(st.eq[s.id]=s.multi?n.get(r).split(".").filter(Boolean):n.get(r))});let e=Op(n.get("ln"));e?st.lines=e:delete st.lines,st.hv=n.get("hv")==="2"?2:1;let i=zp(n.get("hf"));return i&&st.hv===2?st.form=i:delete st.form,st.hv===2&&delete st.lines,st.off={},(n.get("o")||"").split("_").forEach(s=>{let r=s.match(/^([A-Z0-9]+)(-?\d+(?:\.\d+)?)$/);r&&lm.includes(r[1])&&(st.off[r[1]]=+r[2])}),n.has("ch")&&yr[n.get("ch")]&&(kn=n.get("ch")),!0}function cm(){let n=new URLSearchParams;vc.forEach(e=>{var i;return n.set(e,(i=st[e])!=null?i:"")}),st.crewless&&n.set("u","1"),gs.forEach(e=>{let i=st.eq[e.id];i&&(!Array.isArray(i)||i.length)&&n.set(e.id==="B"?"sB":e.id,Array.isArray(i)?i.join("."):i)}),st.hv===2?(n.set("hv","2"),st.form&&n.set("hf",kp(st.form))):st.lines&&n.set("ln",Fp(st.lines));let t=Object.entries(st.off||{}).filter(([,e])=>Math.abs(e)>.05).map(([e,i])=>e+Math.round(i*10)/10).join("_");t&&n.set("o",t),kn&&n.set("ch",kn),history.replaceState(null,"","#"+n.toString())}function Eu(n,t){n.innerHTML=Object.entries(t).map(([e,i])=>`<option value="${e}">${Qe(i)}</option>`).join("")}Eu(Dt("hull"),qf);Eu(Dt("prop"),pr);Eu(Dt("paint"),nu);Dt("presets").innerHTML=Object.entries(xs).map(([n,t])=>`<button type="button" data-p="${n}">${Qe(t)}</button>`).join("");Dt("slots").innerHTML=gs.map(n=>n.multi?`<div class="wb-slot"><label>${Qe(n)} <span class="hint">\xB7 ${Ct.sideHint}</span></label><div class="wb-checks">${n.opts.filter(t=>t!=="none").map(t=>`<label class="ck"><input type="checkbox" data-slot="${n.id}" value="${t}"> ${Qe(je[t])}</label>`).join("")}</div></div>`:`<div class="wb-slot"><label for="s_${n.id}">${Qe(n)}</label><select id="s_${n.id}" data-slot="${n.id}">${n.opts.map(t=>`<option value="${t}">${Qe(je[t])}</option>`).join("")}</select></div>`).join("");var gc={L:[12,220,1],B:[3,40,.1],D:[1.5,20,.1],vmax:[10,50,1],vcr:[6,30,1],range:[200,1e4,100]};function za(){vc.forEach(t=>{var s;let e=Dt(t);e&&(e.value=(s=st[t])!=null?s:"");let i=Dt(t+"Out");i&&(i.textContent=ct(+st[t],gc[t]&&gc[t][2]<1?1:0))}),Dt("crewless").checked=!!st.crewless,gs.forEach(t=>{if(t.multi)document.querySelectorAll(`[data-slot="${t.id}"]`).forEach(e=>{e.checked=(st.eq[t.id]||[]).includes(e.value)});else{let e=Dt("s_"+t.id);e.value=st.eq[t.id]||t.opts[0]}});let n=Dt("s_H").closest(".wb-slot");n.hidden=!["heli","uav"].includes(st.eq.AF)}function hm(){vc.forEach(n=>{let t=Dt(n);if(!t)return;st[n]=["hull","prop","paint","name","num"].includes(n)?t.value:+t.value;let e=Dt(n+"Out");e&&(e.textContent=ct(+st[n],gc[n]&&gc[n][2]<1?1:0))}),st.vcr>st.vmax&&(st.vcr=st.vmax,Dt("vcr").value=st.vcr),st.crewless=Dt("crewless").checked,st.eq={},gs.forEach(n=>{n.multi?st.eq[n.id]=[...document.querySelectorAll(`[data-slot="${n.id}"]:checked`)].map(t=>t.value):st.eq[n.id]=Dt("s_"+n.id).value}),Dt("s_H").closest(".wb-slot").hidden=!["heli","uav"].includes(st.eq.AF)}var Yp={struct:"#1d4e89",outfit:"#5b8fc7",mach:"#0e9aa7",elec:"#7cc6cc",equip:"#c2410c",accom:"#f4b942",margin:"#94a3b8",fuel:"#334155",other:"#cbd5e1"},fc=n=>{let t=gs.find(e=>e.id===n);return t?Qe(t):n},Zp=(n,t)=>(Ct.ck[n.id]||Ct.X[n.id])[n.ok?0:1](t,n),FM=n=>Ct.short[n.id]||Ct.shortX[n.id],OM=null,BM=null,ci=null;function kM(n,t,e){let i={x:"kn",y:"MW",title:Ct.sp,inst:Ct.spInst+" "+ct(n.Pinst/1e3,1)+" MW"},s=Math.max(st.vmax*1.2,st.vmax+4);ci=[{pts:pu(st,n,s),cls:"c-you"}],e&&ci.unshift({pts:pu(st,e.r,s),cls:"c-std"});let r=_u(ci,{inst:n.Pinst,vcr:st.vcr,vmax:st.vmax},i),a=st.hv===2?Ct.spStd2:Ct.spStd,o=`<h3>${Ct.sp}</h3><div class="wb-legend">${e?`<span><i style="background:#94a3b8"></i>${a}</span>`:""}<span><i style="background:#0e9aa7"></i>${Ct.spYou}</span><span><i style="background:#c2410c"></i>${Ct.spInst}</span></div>`;o+=`<div class="wb-chartbox" id="spBox">${r.svg}</div>`,o+=`<label class="wb-read">${Ct.spAt} <b id="spV">${ct(st.vmax)}</b> kn <input type="range" id="spR" min="4" max="${Math.round(s)}" step="0.5" value="${st.vmax}"> <span id="spOut"></span></label>`,o+=`<p class="hint">${Ct.method[n.rMax.method]||""}</p>`;let c=(u,d,f)=>`<tr><th>${u}</th>${e?`<td>${f}</td>`:""}<td><b>${d}</b></td></tr>`,l=e,h=u=>u.imo.pass?`<span class="wb-ok">\u2713 ${Ct.pf.pass}</span>`:`<span class="wb-bad">\u2715 ${Ct.pf.fail}</span>`;return o+=`<h3>${Ct.perfT}</h3><table class="wb-perf"><thead><tr><th></th>${l?`<th>${st.hv===2?Ct.perfStd2:Ct.perfStd}</th>`:""}<th>${l?Ct.perfYou:""}</th></tr></thead><tbody>`,o+=c(Ct.pf.disp,ct(n.disp)+" t",l&&ct(l.r.disp)+" t"),o+=c(Ct.pf.T,ct(n.h.T,2)+" m",l&&ct(l.r.h.T,2)+" m"),o+=c(Ct.pf.cb,ct(t.coefs.Cb,3),l&&ct(l.coefs.Cb,3)),o+=c(Ct.pf.cp,ct(t.coefs.Cp,3),l&&ct(l.coefs.Cp,3)),o+=c(Ct.pf.cm,ct(t.coefs.Cm,3),l&&ct(l.coefs.Cm,3)),o+=c(Ct.pf.S,ct(n.h.S)+" m\xB2",l&&ct(l.r.h.S)+" m\xB2"),o+=c(Ct.pf.Pt,ct(n.Pinst/1e3,1)+" MW",l&&ct(l.r.Pinst/1e3,1)+" MW"),l&&(o+=c(Ct.pf.vSame,ct(Pp(st,n,l.r.Pinst),1)+" kn",ct(st.vmax,1)+" kn")),o+=c(Ct.pf.fuel,ct(n.fuel)+" t",l&&ct(l.r.fuel)+" t"),o+=c(Ct.pf.gm,ct(n.GM,2)+" m",l&&ct(l.r.GM,2)+" m"),o+=c(Ct.pf.gz,`${ct(t.st.imo.maxGz,2)} m (${ct(t.st.imo.maxDeg)}\xB0)`,l&&`${ct(l.st.imo.maxGz,2)} m (${ct(l.st.imo.maxDeg)}\xB0)`),o+=c(Ct.pf.roll,ct(t.roll,1)+" s",l&&ct(l.roll,1)+" s"),o+=c(Ct.pf.imo,h(t.st),l&&h(l.st)),o+="</tbody></table>",o}function zM(n,t){let e=t.st.imo,i=`<h3>${Ct.gzT} ${e.pass?'<span class="wb-ok">\u2713</span>':'<span class="wb-bad">\u2715</span>'}</h3>`;return i+='<div class="wb-legend"><span><i style="background:#0e9aa7"></i>GZ</span><span><i style="background:#c2410c"></i>GM</span><span><i style="background:#94a3b8"></i>0.2 m</span></div>',i+=`<div class="wb-chartbox">${$p(t.st.gz,n.GM,e,{x:"\xB0",y:"GZ m",title:Ct.gzT})}</div><ul class="wb-checklist wb-imo">`,e.items.forEach(s=>{i+=`<li class="${s.ok?"ok":"bad"}">${Ct.imoN[s.id]}: <b>${ct(s.val,s.d)} ${s.unit}</b> (\u2265 ${ct(s.min,s.d)})</li>`}),i+=`</ul><p class="hint">${e.vanish?Ct.gzVan+" "+ct(e.vanish)+"\xB0 \xB7 ":""}${Ct.gzNote}</p>`,i}function HM(n,t,e){let i=(p,x,g)=>`<div class="stat${g?" hl":""}"><b>${p}</b><span>${x}</span></div>`,s=n.checks.length,r='<div class="grid kpis">'+i(ct(n.disp)+" t",Ct.disp,!0)+i(ct(n.h.T,2)+" m",Ct.draught)+i(ct(n.Pinst/1e3,1)+" MW",Ct.power)+i(st.crewless?Ct.unmanned:ct(n.crew),Ct.crew)+i(ct(n.GM,2)+" m",Ct.gm)+i(ct(n.fuel)+" t",Ct.fuel)+"</div>";r+=`<p class="hint" style="margin-top:8px">${Ct.light} ${ct(n.light)} t \xB7 ${Ct.cb} ${ct(n.Cb,3)} \xB7 ${Ct.lwl} ${ct(n.h.Lwl,1)} m \xB7 ${Ct.fn} ${ct(n.Fn,2)} \xB7 ${Ct.cruise} ${ct(n.Pcr/1e3,2)} MW \xB7 ${Ct.elec} ${n.nGen} \xD7 ${ct(n.genEach)} kW \xB7 ${Ct.endur} ${ct(n.endurance,1)}</p>`;let a=n.checks.filter(p=>!p.ok).length,o=tn?`\uC810\uAC80 ${s}\uAC1C`:`${s} checks`;r+=`<h3>${o} ${a?`<span class="wb-bad">\u2715 ${a}</span>`:'<span class="wb-ok">\u2713</span>'}</h3><ul class="wb-checklist">`,n.checks.forEach(p=>{r+=`<li class="${p.ok?p.warn?"warn":"ok":"bad"}">${Zp(p,n)}</li>`}),r+="</ul>",t&&(r+=kM(n,t,e)+zM(n,t));let c={struct:n.W.struct,outfit:n.W.outfit,mach:n.W.mach,elec:n.W.elec,equip:n.W.equip,accom:n.W.accom,margin:n.W.margin,fuel:n.dwt.fuel,other:n.dw-n.dwt.fuel},l=Object.values(c).reduce((p,x)=>p+x,0);r+=`<h3>${Ct.wb}</h3><div class="wb-bar">`+Object.entries(c).map(([p,x])=>`<span style="width:${x/l*100}%;background:${Yp[p]}" title="${Ct.groups[p]}: ${ct(x)} t"></span>`).join("")+"</div>",r+='<div class="wb-legend">'+Object.entries(c).map(([p,x])=>`<span><i style="background:${Yp[p]}"></i>${Ct.groups[p]} <b>${ct(x)} t</b></span>`).join("")+"</div>",r+=`<p class="hint">${Ct.note}</p>`,Dt("out").innerHTML=r,GM(n,e);let h=n.checks.find(p=>!p.ok),u=(p,x)=>`<span><b>${p}</b>${x}</span>`,d=tn?`\uC810\uAC80 ${s}\uAC1C \uBAA8\uB450 \uD1B5\uACFC. \uACB0\uACFC \uD0ED\uC5D0\uC11C \uC790\uC138\uD788 \uBCF4\uAE30`:`All ${s} checks pass. See Results for details`;Dt("kpi").innerHTML='<div class="wb-kpis">'+u(ct(n.disp)+" t",Ct.k.disp)+u(ct(n.h.T,2)+" m",Ct.k.T)+u(ct(n.Pinst/1e3,1)+" MW",Ct.k.P)+u(ct(n.GM,2)+" m","GM")+"</div>"+(h?`<div class="wb-fix bad">\u2715 ${Zp(h,n)}</div>`:`<div class="wb-fix ok">\u2713 ${d}</div>`);let f=n.checks.filter(p=>p.ok).length;Dt("badge").innerHTML=`<b>${Jp(st.name||"")}${st.num?" \xB7 "+Jp(st.num):""}</b><span>${ct(n.disp)} t \xB7 ${ct(st.L)} m \xB7 ${ct(st.vmax)} kn \xB7 <em class="${f===s?"ok":"bad"}">${f===s?"\u2713":"\u2715"} ${f}/${s}</em></span>`+(h?`<i class="wb-bfix">\u2715 ${FM(h)}</i>`:""),wu(n)}function GM(n,t){let e=Dt("spR");if(!e||!ci)return;let i=Dt("spBox"),s=i.querySelector("svg"),r=ci[0].pts[ci[0].pts.length-1].v,a=(c,l)=>{let h=0;for(;h<c.length-2&&c[h+1].v<l;)h++;let u=c[h],d=c[h+1];return u.P+(d.P-u.P)*(l-u.v)/(d.v-u.v)},o=()=>{let c=+e.value;Dt("spV").textContent=ct(c,1);let l=a(ci[ci.length-1].pts,c),h=t?a(ci[0].pts,c):null;Dt("spOut").innerHTML=`${Ct.spNeed} <b>${ct(l/1e3,1)} MW</b>`+(h!=null?` \xB7 ${st.hv===2?Ct.spStd2:Ct.spStd} ${ct(h/1e3,1)} MW`:"");let u=_u(ci,{inst:n.Pinst,vcr:st.vcr,vmax:st.vmax},{x:"",y:"",title:"",inst:""}),d=s.querySelector(".c-dot"),f=s.querySelector(".c-dot2");d.setAttribute("cx",u.X(Math.min(c,r))),d.setAttribute("cy",u.Y(l/1e3)),h!=null&&(f.setAttribute("cx",u.X(Math.min(c,r))),f.setAttribute("cy",u.Y(h/1e3)))};e.addEventListener("input",o),o()}function Jp(n){return String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}var Ms=Dt("view"),he=null,Kp=null,jp="",Li=null,Mr=null;try{he=Cp(Ms,Ms.dataset.root||"../")}catch{Ms.classList.add("nogl")}function yc(n){return he?(jp!==st.paint&&(Kp=Sp(st.paint,nu),jp=st.paint),Li=bp(st,n,Kp),he.setShip(Li,{L:st.L,B:st.B,D:st.D,T:n.h.T}),Sn&&Mc(),um(),Li):null}var Ii=tn?{title:"\uCCB4\uD5D8",heliUp:"\uD5EC\uAE30 \uC774\uD568",heliDown:"\uD5EC\uAE30 \uCC29\uD568",droneUp:"\uB4DC\uB860 \uC774\uB959",droneDown:"\uB4DC\uB860 \uCC29\uB959",gun:"\uD568\uD3EC \uC0AC\uACA9",vls:"\uBBF8\uC0AC\uC77C \uBC1C\uC0AC",boat:"\uB2E8\uC815 \uC9C4\uC218",reset:"\uCC98\uC74C\uC73C\uB85C"}:{title:"Try it",heliUp:"Helicopter take-off",heliDown:"Land helicopter",droneUp:"Drone take-off",droneDown:"Land drone",gun:"Fire gun",vls:"Launch missile",boat:"Launch boat",reset:"Reset"},ys=Dt("fxBar");function um(){if(!ys||!he)return;let n=he.fxAvail(),t=he.fx,e=[];if(n.heli&&e.push(["heli",n.drone?t.air?Ii.droneDown:Ii.droneUp:t.air?Ii.heliDown:Ii.heliUp]),n.gun&&e.push(["gun",Ii.gun]),n.vls&&e.push(["vls",Ii.vls]),n.boat&&e.push(["boat",Ii.boat,t.boatOut]),!e.length){ys.hidden=!0,ys.innerHTML="";return}e.push(["reset",Ii.reset]),ys.hidden=!1,ys.innerHTML=`<span>${Ii.title}</span>`+e.map(([i,s,r])=>`<button type="button" data-fx="${i}"${r?" disabled":""}>${s}</button>`).join("")}ys&&ys.addEventListener("click",n=>{let t=n.target.closest("[data-fx]");!t||!he||(he.play(t.dataset.fx),um(),window.ntTrack&&window.ntTrack("wb_fx_"+t.dataset.fx))});function dm(n,t){if(n.checks=n.checks.filter(r=>r.id!=="layout"),!t)return;let e=t.userData.conflicts||[],i=r=>r.startsWith("item:")?fc(r.slice(5)):Ct.where[r]||r,s=e.length?e.slice(0,1).map(r=>tn?`${fc(r.slot)} \u2194 ${r.bad.map(i).join(", ")} \uACB9\uCE68.`:`${fc(r.slot)} clashes with ${r.bad.map(i).join(", ")}.`).join(" "):"";n.checks.push({id:"layout",ok:!e.length,val:s,warn:!1})}var br=!0;function wn(){let n=Ci(st);Mr=n,st._T=n.h.T;let t=mu(st,n),e=t.st.imo.items.filter(a=>!a.ok).map(a=>Ct.imoN[a.id]).join(", ");n.checks.push({id:"imo",ok:t.st.imo.pass,val:e,warn:!1}),st._Td=n.Td;let i=null;if(st.hv===2?!!st.form:!!st.lines){let a=Ip(st);i=mu(Object.assign({},st,{lines:void 0,form:void 0}),a)}OM=t,BM=i;let r=yc(n);dm(n,r),HM(n,t,i),cm(),WM(),st.hv===2?mc&&(mc.draw(),mc.setResult(n,t.coefs)):pc&&(pc.draw(),pc.setCoefs(VM(t,i))),he&&br&&(he.view("hero"),br=!1)}function VM(n,t){let e=n.coefs,i=`Cb ${ct(e.Cb,3)} \xB7 Cp ${ct(e.Cp,3)} \xB7 Cm ${ct(e.Cm,3)} \xB7 ${tn?"\uD544\uC694 \uCD9C\uB825":"power"} <b>${ct(n.r.Pinst/1e3,1)} MW</b>`;if(!t)return i;let s=(n.r.Pinst/t.r.Pinst-1)*100;return i+` <span class="${s<=0?"wb-ok":"wb-bad"}">(${s<=0?"":"+"}${ct(s,1)}% ${tn?"\uD45C\uC900 \uB300\uBE44":"vs standard"})</span>`}var Qp,fm=()=>{clearTimeout(Qp),Qp=setTimeout(wn,120)};Dt("form").addEventListener("input",n=>{n.target.closest("#quick, #sizer, #chal, #lines, #hullform")||(hm(),fm())});Dt("form").addEventListener("change",n=>{n.target.closest("#quick, #sizer, #chal, #lines, #hullform")||(n.target.id==="hull"&&(delete st.lines,delete st.form),hm(),fm())});Dt("presets").addEventListener("click",n=>{let t=n.target.closest("button[data-p]");if(!t)return;let e={name:st.name,num:st.num};st=JSON.parse(JSON.stringify(xs[t.dataset.p])),Object.assign(st,e),st.off={},st.hv=2,document.querySelectorAll("#presets button").forEach(i=>i.classList.toggle("on",i===t)),za(),br=!0,wn()});var pc=null;Dt("lines")&&(pc=Bp(Dt("lines"),()=>st,(n,t)=>{if(st.lines=n,t){wn();return}if(Mr&&he){let e=Ci(Object.assign({},st,{_fast:!0}));yc(e)}},Ct));var mc=null;Dt("hullform")&&(mc=Hp(Dt("hullform"),{getD:()=>st,T:Ct,f:ct,onChange:(n,t)=>{if(n?st.form=n:delete st.form,t){wn();return}if(Mr&&he){let e=Ci(Object.assign({},st,{_fast:!0}));yc(e)}}}));function WM(){let n=st.hv!==2;Dt("hullform")&&(Dt("hullform").hidden=n),Dt("lines")&&(Dt("lines").hidden=!n),Dt("legacyNote")&&(Dt("legacyNote").hidden=!n),Dt("formHint")&&(Dt("formHint").hidden=n)}var tm=Dt("linesReset");tm&&tm.addEventListener("click",()=>{delete st.lines,delete st.form,wn()});var em=Dt("toForm");em&&em.addEventListener("click",()=>{st.hv=2,delete st.lines,delete st.form,wn()});var Sn=null,li=null,xc=new pa,_c=new Et;function nm(n){let t=he.renderer.domElement.getBoundingClientRect();_c.set((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1),xc.setFromCamera(_c,he.camera);let i=(Li?xc.intersectObject(Li,!0):[]).find(s=>s.object.userData.slot&&lm.includes(s.object.userData.slot));return i?i.object.userData.slot:null}function im(n,t){let e=he.renderer.domElement.getBoundingClientRect();_c.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),xc.setFromCamera(_c,he.camera);let i=new nn(new z(0,1,0),-t),s=new z;return xc.ray.intersectPlane(i,s)?s.x+st.L/2:null}function Mc(){let n=Dt("sel");if(!n)return;if(!Sn||!Li||!(Li.userData.items||[]).some(e=>e.slot===Sn)){n.hidden=!0,Sn=null;return}let t=st.eq[Sn];n.hidden=!1,n.querySelector("b").textContent=`${fc(Sn)} \xB7 ${Qe(je[t]||je.none)}`}if(he){let n=he.renderer.domElement;n.addEventListener("pointerdown",i=>{let s=nm(i);if(!s)return;let r=Li.userData.items.find(c=>c.slot===s),a=(r.z!=null?r.z:Li.userData.deckZ((r.a+r.b)/2))-(st._T||0),o=im(i,a);o!=null&&(li={slot:s,y:a,x0:o,off0:(st.off||{})[s]||0,moved:!1,id:i.pointerId},Sn=s,Mc(),he.controls.enabled=!1,n.setPointerCapture(i.pointerId),i.preventDefault())});let t=0;n.addEventListener("pointermove",i=>{if(!li){n.style.cursor=nm(i)?"move":"";return}let s=im(i,li.y);s!=null&&(st.off=st.off||{},st.off[li.slot]=Math.max(-st.L,Math.min(st.L,li.off0+(s-li.x0))),li.moved=!0,t||(t=requestAnimationFrame(()=>{t=0;let r=yc(Mr);dm(Mr,r)})))});let e=()=>{if(!li)return;let i=li.moved;li=null,he.controls.enabled=!0,i&&wn()};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e)}var sm=n=>{Sn&&(st.off=st.off||{},st.off[Sn]=(st.off[Sn]||0)+n,wn())};Dt("sel")&&(Dt("selFwd").addEventListener("click",()=>sm(1)),Dt("selAft").addEventListener("click",()=>sm(-1)),Dt("selReset").addEventListener("click",()=>{Sn&&st.off&&delete st.off[Sn],wn()}),Dt("selClose").addEventListener("click",()=>{Sn=null,Mc()}));var rm=Dt("autoArr");rm&&rm.addEventListener("click",()=>{st.off={},Sn=null,Mc(),wn()});function XM(){let n=Dt("szInfo");n&&(n.textContent=Ct.sz.uses(st))}Dt("szGo")&&Dt("szGo").addEventListener("click",async()=>{let n=Dt("szGo"),t=Dt("szOut");n.disabled=!0,n.textContent=Ct.sz.run,t.innerHTML='<div class="wb-prog"><i id="szBar"></i></div>';let e=JSON.parse(JSON.stringify(st));delete e.off;let i=await dc(e,s=>{let r=Dt("szBar");r&&(r.style.width=Math.round(s*100)+"%")});if(n.disabled=!1,n.textContent=Ct.sz.btn,!i.length){t.innerHTML=`<p class="wb-bad">${Ct.sz.none}</p>`;return}t.innerHTML='<div class="wb-sizes">'+i.map((s,r)=>`<div class="wb-size"><b>${Ct.sz[s.shape]}</b><span>${ct(s.d.L)} \xD7 ${ct(s.d.B,1)} \xD7 ${ct(s.d.D,1)} m</span><span>${ct(s.r.disp)} t \xB7 ${ct(s.r.Pinst/1e3,1)} MW \xB7 GM ${ct(s.r.GM,2)} m</span><button type="button" class="ghost" data-sz="${r}">${Ct.sz.use}</button></div>`).join("")+"</div>",t.querySelectorAll("[data-sz]").forEach(s=>s.addEventListener("click",()=>{let r=i[+s.dataset.sz];Object.assign(st,{L:r.d.L,B:r.d.B,D:r.d.D}),st.off={},za(),br=!0,wn(),window.ntTrack&&window.ntTrack("wb_size_use")})),window.ntTrack&&window.ntTrack("wb_size_find")});var Ie=tn?{q1:"\uC5B4\uB5A4 \uC77C\uC744 \uD558\uB294 \uBC30\uC778\uAC00\uC694?",q2:"\uCD5C\uACE0 \uC18D\uB825",q3:"\uD56D\uC18D \uAC70\uB9AC",q4:"\uB4B7\uAC11\uD310 \uD56D\uACF5\uAE30",sp:["\uBCF4\uD1B5","\uBE60\uB974\uAC8C","\uC544\uC8FC \uBE60\uB974\uAC8C"],rg:["\uAC00\uAE5D\uAC8C","\uBCF4\uD1B5","\uBA40\uB9AC"],kn:"\uB178\uD2B8",nm:"\uD574\uB9AC",air:{none:"\uC5C6\uC74C",uav:"\uBB34\uC778\uAE30",helideck:"\uD5EC\uAE30 \uAC11\uD310",heli:"\uD5EC\uAE30 + \uACA9\uB0A9\uACE0"},run:"\uC54C\uB9DE\uC740 \uD06C\uAE30\uB97C \uCC3E\uB294 \uC911\u2026",ready:"\uCD08\uC548\uC774 \uB098\uC654\uC5B4\uC694",other:"\uB2E4\uB978 \uBE44\uC728\uB85C \uBCF4\uAE30",pass:"\uC774 \uD06C\uAE30\uC5D0\uC11C \uBCF5\uC6D0\uC131\xB7\uAC74\uD604\xB7\uB9C8\uB825\xB7\uAC11\uD310 \uACF5\uAC04\xB7\uD56D\uACF5\uAE30 \uC810\uAC80\uC744 \uBAA8\uB450 \uD1B5\uACFC\uD574\uC694.",floor:n=>`\uB300\uC591\uC5D0\uC11C \uD30C\uB3C4\uB97C \uACAC\uB514\uBA70 \uC791\uC804\uD558\uB3C4\uB85D ${n} m\uBD80\uD130 \uCC3E\uC558\uC5B4\uC694.`,hullNote:{tri:"\uB2E8\uB3D9\uC120\uC73C\uB85C\uB294 220 m \uC548\uC5D0\uC11C \uB9DE\uCD9C \uC218 \uC5C6\uC5B4 \uC0BC\uB3D9\uC120\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uC5B4\uC694.",cat:"\uB2E8\uB3D9\uC120\uACFC \uC0BC\uB3D9\uC120\uC73C\uB85C\uB294 \uB9DE\uCD9C \uC218 \uC5C6\uC5B4 \uC30D\uB3D9\uC120\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uC5B4\uC694."},none:"220 m \uC548\uC5D0\uC11C \uC774 \uC870\uAC74\uC744 \uBAA8\uB450 \uB9DE\uCD94\uB294 \uBC30\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC18D\uB825\uC774\uB098 \uD56D\uC18D \uAC70\uB9AC\uB97C \uD55C \uB2E8\uACC4 \uB0AE\uCDB0 \uBCF4\uC138\uC694.",slower:"\uC18D\uB825 \uD55C \uB2E8\uACC4 \uB0AE\uCD94\uAE30",shorter:"\uD56D\uC18D \uD55C \uB2E8\uACC4 \uC904\uC774\uAE30",next:"3D \uD654\uBA74\uC5D0 \uBC14\uB85C \uB098\uC640\uC694. \uC544\uB798 \uD0ED\uC5D0\uC11C \uD558\uB098\uC529 \uACE0\uCE60 \uC218 \uC788\uC5B4\uC694.",toHull:"\uC120\uCCB4 \uB2E4\uB4EC\uAE30",toEq:"\uBB34\uC7A5 \uBC14\uAFB8\uAE30",toRes:"\uACB0\uACFC \uBCF4\uAE30",facts:(n,t)=>`\uAE38\uC774 ${ct(n.d.L)} m \xB7 \uD3ED ${ct(n.d.B,1)} m \xB7 \uBC30\uC218\uB7C9 ${ct(t.disp)} t \xB7 \uCD9C\uB825 ${ct(t.Pinst/1e3,1)} MW \xB7 ${n.d.crewless?"\uBB34\uC778":"\uC2B9\uC870\uC6D0 "+ct(t.crew)+"\uBA85"}`,presets:"\uC644\uC131\uB41C \uAE30\uBCF8 \uC124\uACC4\uB85C \uC2DC\uC791\uD558\uAE30"}:{q1:"What is the ship for?",q2:"Top speed",q3:"Range",q4:"Aircraft on the aft deck",sp:["Normal","Fast","Very fast"],rg:["Short","Normal","Long"],kn:"kn",nm:"nm",air:{none:"None",uav:"Drone",helideck:"Helicopter deck",heli:"Helicopter + hangar"},run:"Finding the right size\u2026",ready:"Your draft is ready",other:"Other proportions",pass:"At this size it passes every check: stability, freeboard, power, deck space and aviation.",floor:n=>`For open-ocean work in waves the search starts at ${n} m.`,hullNote:{tri:"No monohull up to 220 m meets this, so it is a trimaran.",cat:"No monohull or trimaran meets this, so it is a catamaran."},none:"No ship up to 220 m meets all of this. Try one step less speed or range.",slower:"One step slower",shorter:"One step less range",next:"It is on the 3D view now. Fine-tune it in the tabs below.",toHull:"Refine the hull",toEq:"Change weapons",toRes:"See results",facts:(n,t)=>`${ct(n.d.L)} m long \xB7 ${ct(n.d.B,1)} m beam \xB7 ${ct(t.disp)} t \xB7 ${ct(t.Pinst/1e3,1)} MW \xB7 ${n.d.crewless?"no crew":ct(t.crew)+" crew"}`,presets:"Or start from a finished design"},Be={mission:null,speed:1,range:1,air:"none"},vu=0,Qn=null;function yu(){let n=Dt("quick");if(!n)return;let t=Be.mission&&xr[Be.mission],e=(s,r,a,o)=>`<button type="button" data-q="${s}" data-v="${r}" class="${o?"on":""}">${a}</button>`,i=`<p class="wb-qh">${Ie.q1}</p><div class="wb-qm">`+Object.entries(xr).map(([s,r])=>`<button type="button" data-q="mission" data-v="${s}" class="${Be.mission===s?"on":""}"><i>${r.icon}</i><b>${Qe(r)}</b><span>${tn?r.kd:r.ed}</span></button>`).join("")+"</div>";t&&(i+=`<div class="wb-qrow"><p class="wb-qh">${Ie.q2}</p><div class="chips">${t.speeds.map((s,r)=>e("speed",r,`${Ie.sp[r]} <small>${s}${tn?"":" "}${Ie.kn}</small>`,Be.speed===r)).join("")}</div></div>`,i+=`<div class="wb-qrow"><p class="wb-qh">${Ie.q3}</p><div class="chips">${t.ranges.map((s,r)=>e("range",r,`${Ie.rg[r]} <small>${ct(s)}${tn?"":" "}${Ie.nm}</small>`,Be.range===r)).join("")}</div></div>`,t.airs.length>1&&(i+=`<div class="wb-qrow"><p class="wb-qh">${Ie.q4}</p><div class="chips">${t.airs.map(s=>e("air",s,Ie.air[s],Be.air===s)).join("")}</div></div>`),i+='<div id="qOut" class="wb-qout"></div>'),n.innerHTML=i,t&&Qn&&Tu(Qn)}function pm(n){let t={name:st.name,num:st.num,paint:st.paint};st=JSON.parse(JSON.stringify(n.d)),Object.assign(st,t),delete st._fast,delete st.form,delete st.lines,st.off={},st.hv=2,document.querySelectorAll("#presets button").forEach(e=>e.classList.remove("on")),za(),br=!0,wn()}function Tu(n){let t=Dt("qOut");if(!t)return;if(!n.res.length){let s=xr[Be.mission];t.innerHTML=`<p class="wb-bad">${Ie.none}</p><div class="chips">${Be.speed>0?`<button type="button" data-qfix="speed">${Ie.slower} (${s.speeds[Be.speed-1]}${tn?"":" "}${Ie.kn})</button>`:""}${Be.range>0?`<button type="button" data-qfix="range">${Ie.shorter} (${ct(s.ranges[Be.range-1])}${tn?"":" "}${Ie.nm})</button>`:""}</div>`;return}let e=n.pick,i=n.res[e];t.innerHTML=`<div class="wb-qres"><b class="wb-qok">\u2713 ${Ie.ready}</b><p class="wb-qfacts">${Ie.facts(i,i.r)}</p><p class="hint">${n.hull!=="mono"?Ie.hullNote[n.hull]+" ":""}${Ie.pass}${n.minL?" "+Ie.floor(n.minL):""}</p>`+(n.res.length>1?`<p class="wb-qh">${Ie.other}</p><div class="chips">${n.res.map((s,r)=>`<button type="button" data-qpick="${r}" class="${r===e?"on":""}">${Ct.sz[s.shape]} <small>${ct(s.d.L)} m \xB7 ${ct(s.r.disp)} t</small></button>`).join("")}</div>`:"")+`<p class="hint">${Ie.next}</p><div class="chips"><button type="button" data-qtab="2">${Ie.toHull}</button><button type="button" data-qtab="4">${Ie.toEq}</button><button type="button" data-qtab="5">${Ie.toRes}</button></div></div>`}async function am(){let n=Dt("qOut");if(!n||!Be.mission)return;let t=++vu;Qn=null,n.innerHTML=`<p class="hint">${Ie.run}</p><div class="wb-prog"><i id="qBar"></i></div>`;let e=await Up({mission:Be.mission,speed:Be.speed,range:Be.range,air:Be.air},{name:st.name,num:st.num,paint:st.paint},i=>{let s=Dt("qBar");s&&t===vu&&(s.style.width=Math.round(i*100)+"%")});t===vu&&(e.pick=Math.max(0,e.res.findIndex(i=>i.shape==="balanced")),Qn=e,Tu(e),e.res.length&&pm(e.res[e.pick]),window.ntTrack&&window.ntTrack(e.res.length?"wb_quick_draft":"wb_quick_none"))}Dt("quick")&&(Dt("quick").addEventListener("click",n=>{let t=n.target.closest("button");if(t){if(t.dataset.q){let e=t.dataset.q,i=t.dataset.v;e==="mission"?(Be.mission=i,Be.speed=1,Be.range=1,Be.air=xr[i].air):Be[e]=e==="air"?i:+i,Qn=null,yu(),am();return}if(t.dataset.qfix){Be[t.dataset.qfix]=Math.max(0,Be[t.dataset.qfix]-1),Qn=null,yu(),am();return}if(t.dataset.qpick&&Qn){Qn.pick=+t.dataset.qpick,Tu(Qn),pm(Qn.res[Qn.pick]);return}t.dataset.qtab&&Sr(+t.dataset.qtab)}}),yu());function wu(n){XM();let t=Dt("chal");if(!t)return;let e=gu();if(!kn){t.innerHTML=`<p class="hint">${Ct.ch.pick}</p><div class="wb-chlist">`+Object.entries(yr).map(([c,l])=>{let h=e[c];return`<button type="button" class="wb-chbtn" data-ch="${c}"><b>${Qe(l)}</b><span>${Qe(l.goal)}</span><em>${Ct.ch.best}: ${h?ct(h.score,l.d)+" "+l.unit:Ct.ch.none}</em></button>`}).join("")+"</div>",Dt("chalBar").hidden=!0;return}let i=Gp(kn,st,n),s=i.c,r=e[kn],a=ct(i.score,s.d)+" "+s.unit;t.innerHTML=`<div class="wb-chhead"><b>${Qe(s)}</b><span>${Qe(s.goal)}</span></div><ul class="wb-checklist">`+i.rules.map(c=>`<li class="${c.ok?"ok":"bad"}">${Qe(c.q)}</li>`).join("")+`<li class="${i.checksOk?"ok":"bad"}">${Ct.ch.checks}</li></ul><div class="wb-chscore"><span>${Ct.ch.score}</span><b class="${i.valid?"":"off"}">${a}</b><em>${Ct.ch.best}: ${r?ct(r.score,s.d)+" "+s.unit:Ct.ch.none}</em></div><p class="hint">\u{1F4A1} ${Qe(s.tip)}</p><div class="actions"><button type="button" id="chSave"${i.valid?"":" disabled"}>${Ct.ch.save}</button><button type="button" class="ghost" id="chShare">${Ct.ch.share}</button><button type="button" class="ghost" id="chCard"${i.valid?"":" disabled"}>${Ct.ch.card}</button><button type="button" class="ghost" id="chQuit">${Ct.ch.quit}</button></div><p class="hint" id="chMsg">${i.valid?"":Ct.ch.invalid}</p>`;let o=Dt("chalBar");o.hidden=!1,o.innerHTML=`<b>${Qe(s)}</b> <span class="${i.valid?"ok":"bad"}">${i.valid?"\u2713":"\u2715"} ${a}</span>`,Dt("chSave").addEventListener("click",()=>{let c=Wp(kn,i.score,location.hash,st.name);c&&wu(n),Dt("chMsg").textContent=c?"\u{1F3C6} "+Ct.ch.saved:Ct.ch.notBest,window.ntTrack&&window.ntTrack("wb_challenge_save",{challenge:kn})}),Dt("chShare").addEventListener("click",()=>{let c=Ct.ch.shareText(Qe(s),a)+" "+location.href;navigator.share?navigator.share({text:c}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText(c),Dt("chMsg").textContent=Ct.ch.copied}),Dt("chCard").addEventListener("click",()=>qM(Qe(s),a)),Dt("chQuit").addEventListener("click",()=>{kn=null,cm(),wu(n)})}Dt("chal")&&Dt("chal").addEventListener("click",n=>{let t=n.target.closest("[data-ch]");if(!t)return;kn=t.dataset.ch;let e=yr[kn],i={name:st.name,num:st.num};st=JSON.parse(JSON.stringify(xs[e.start])),Object.assign(st,i,e.fix||{}),st.off={},st.hv=2,za(),br=!0,wn(),window.ntTrack&&window.ntTrack("wb_challenge_start",{challenge:kn})});Dt("chalBar")&&Dt("chalBar").addEventListener("click",()=>Sr(1));function qM(n,t){if(!he)return;let e=new Image;e.onload=()=>{let r=document.createElement("canvas");r.width=1200,r.height=630;let a=r.getContext("2d"),o=Math.max(1200/e.width,630/e.height);a.drawImage(e,(1200-e.width*o)/2,(630-e.height*o)/2,e.width*o,e.height*o);let c=a.createLinearGradient(0,0,0,630);c.addColorStop(0,"rgba(11,37,69,.85)"),c.addColorStop(.45,"rgba(11,37,69,0)"),a.fillStyle=c,a.fillRect(0,0,1200,630),a.fillStyle="#fff",a.font="700 34px system-ui,sans-serif",a.fillText(n,48,70),a.font="800 78px system-ui,sans-serif",a.fillText(t,48,160),a.font="600 28px system-ui,sans-serif",a.fillText(`${st.name||""} ${st.num?"\xB7 "+st.num:""}  ${ct(Mr.disp)} t \xB7 ${ct(st.L)} m \xB7 ${ct(st.vmax)} kn`,48,205),a.font="600 24px system-ui,sans-serif",a.fillStyle="rgba(255,255,255,.85)",a.fillText("navaltool.com/warship-builder",48,594);let l=document.createElement("a");l.href=r.toDataURL("image/png"),l.download="warship-challenge.png",l.click()},e.src=he.snapshot(1.5)}function Sr(n){document.querySelectorAll(".wb-tabs [data-tab]").forEach(s=>{let r=s.dataset.tab===String(n);s.classList.toggle("on",r),s.setAttribute("aria-selected",r?"true":"false")}),document.querySelectorAll(".wb-pane").forEach(s=>s.classList.toggle("on",s.dataset.pane===String(n))),Dt("form").hidden=String(n)==="5";let t=document.querySelector(".wb-panel");t&&t.scrollHeight>t.clientHeight&&(t.scrollTop=0);let e=document.querySelector(".wb-tabs"),i=document.querySelector(".wb-pane.on");if(e&&i&&getComputedStyle(e).position==="sticky"&&window.innerWidth<=900){let s=i.getBoundingClientRect().top-e.getBoundingClientRect().bottom;(s<0||i.getBoundingClientRect().top>window.innerHeight)&&window.scrollBy(0,s-8)}}document.querySelector(".wb-tabs").addEventListener("click",n=>{let t=n.target.closest("[data-tab]");t&&Sr(t.dataset.tab)});Dt("kpi").addEventListener("click",()=>Sr(5));Dt("badge").addEventListener("click",()=>Sr(5));Dt("kpi").addEventListener("keydown",n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),Sr(5))});var bc=(n,t)=>{let e=Dt(n);e&&e.addEventListener("click",t)};document.querySelectorAll("[data-view]").forEach(n=>n.addEventListener("click",()=>he&&he.view(n.dataset.view)));bc("photo",()=>{let n=Ms.classList.toggle("photo");Dt("photo").textContent=n?Ct.photoOn:Ct.photoOff,he&&he.autoRotate(n)});bc("png",()=>{if(!he)return;let n=he.snapshot(2),t=document.createElement("a");t.href=n,t.download=(st.name||"warship").replace(/[^\w\-가-힣]+/g,"_")+".png",t.click(),window.ntTrack&&window.ntTrack("export_png")});bc("opts",()=>Ms.classList.toggle("opts"));bc("full",()=>{document.fullscreenElement?document.exitFullscreen():Ms.requestFullscreen&&Ms.requestFullscreen()});var Mu=Dt("sun"),bu=Dt("sea"),Su=Dt("spd"),ka=Dt("quality"),om;Mu&&Mu.addEventListener("input",()=>{clearTimeout(om),om=setTimeout(()=>he&&he.setSun(+Mu.value),60)});bu&&bu.addEventListener("input",()=>he&&he.setSea(+bu.value));Su&&Su.addEventListener("input",()=>he&&he.setSpeed(+Su.value));ka&&ka.addEventListener("change",()=>he&&he.setQuality(ka.value));var Ba=Dt("share");Ba&&Ba.addEventListener("click",()=>{let n=Ba.textContent;navigator.clipboard&&navigator.clipboard.writeText(location.href),Ba.textContent=tn?"\uB9C1\uD06C \uBCF5\uC0AC\uB428 \u2713":"Link copied \u2713",setTimeout(()=>Ba.textContent=n,1800)});window.matchMedia("(max-width:700px)").matches&&he&&(he.setQuality("low"),ka&&(ka.value="low"));UM();za();wn();})();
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
