(()=>{var Tl="187",as={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$d=0,Th=1,Xd=2;var Ss=1,qd=2,Sr=3,gi=0,dn=1,wn=2,ws=0,ls=1,Oi=2,Ah=3,Rh=4,Yd=5;var Es=100,Zd=101,Jd=102,jd=103,Kd=104,Qd=200,tf=201,ef=202,nf=203,Ch=204,Ph=205,sf=206,rf=207,af=208,of=209,lf=210,cf=211,hf=212,uf=213,df=214,Ho=0,Go=1,Vo=2,sr=3,Wo=4,$o=5,Xo=6,qo=7,Ih=0,ff=1,pf=2,xi=0,Lh=1,Dh=2,Nh=3,Na=4,Fh=5,Uh=6,Oh=7;var Bh=300,Ts=301,wr=302,Al=303,Rl=304,Ii=1e3,fi=1001,Yo=1002,sn=1003,mf=1004;var Fa=1005;var Mn=1006,Cl=1007;var Bi=1008;var Rn=1009,kh=1010,zh=1011,Er=1012,Pl=1013,ii=1014,si=1015,zn=1016,Il=1017,Ll=1018,As=1020,Hh=35902,Gh=35899,Vh=1021,Wh=1022,ri=1023,Li=1026,ki=1027,$h=1028,Dl=1029,cs=1030,Nl=1031;var Fl=1033,Ua=33776,Oa=33777,Ba=33778,ka=33779,Ul=35840,Ol=35841,Bl=35842,kl=35843,zl=36196,Hl=37492,Gl=37496,Vl=37488,Wl=37489,za=37490,$l=37491,Xl=37808,ql=37809,Yl=37810,Zl=37811,Jl=37812,jl=37813,Kl=37814,Ql=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,ac=36492,oc=36494,lc=36495,cc=36283,hc=36284,Ha=36285,uc=36286;var ia=2300,Zo=2301,Bo=2302,ph=2303,mh=2400,gh=2401,xh=2402;var gf=3200;var dc=0,xf=1,ai="",Xe="srgb",sa="srgb-linear",ra="linear",Pe="srgb";var ko=7680;var _f=519,vf=512,yf=513,bf=514,Xh=515,Mf=516,Sf=517,qh=518,Yh=519,Zh=35044;var Jh="300 es",Wn=2e3,rr=2001;function Jm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ar(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wf(){let n=ar("canvas");return n.style.display="block",n}var rd={},or=null;function aa(...n){let t="THREE."+n.shift();or?or("log",t,...n):console.log(t,...n)}function Ef(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ee(...n){n=Ef(n);let t="THREE."+n.shift();if(or)or("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function se(...n){n=Ef(n);let t="THREE."+n.shift();if(or)or("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Kr(...n){let t=n.join(" ");t in rd||(rd[t]=!0,ee(...n))}function Tf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Af={[Ho]:Ho,[Vo]:Xo,[Wo]:Wo,[sr]:$o,[Go]:Go,[Xo]:Vo,[qo]:qo,[$o]:sr},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ad=1234567,Qr=Math.PI/180,lr=180/Math.PI;function zi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function jh(n,t){return(n%t+t)%t}function Km(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Qm(n,t,e){return n!==t?(e-n)/(t-n):0}function ta(n,t,e){return(1-e)*n+e*t}function t0(n,t,e,i){return ta(n,t,1-Math.exp(-e*i))}function e0(n,t=1){return t-Math.abs(jh(n,t*2)-t)}function n0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function i0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function s0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function r0(n,t){return n+Math.random()*(t-n)}function a0(n){return n*(.5-Math.random())}function o0(n){n!==void 0&&(ad=n);let t=ad+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function l0(n){return n*Qr}function c0(n){return n*lr}function h0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function u0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Kh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function d0(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),h=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*u,o*c);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qh(n,t){if(t.constructor===Float32Array)return n;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function tu(n,t){if(t.constructor===Float32Array)return n;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ge={DEG2RAD:Qr,RAD2DEG:lr,generateUUID:zi,clamp:de,euclideanModulo:jh,mapLinear:Km,inverseLerp:Qm,lerp:ta,damp:t0,pingpong:e0,smoothstep:n0,smootherstep:i0,randInt:s0,randFloat:r0,randFloatSpread:a0,seededRandom:o0,degToRad:l0,radToDeg:c0,isPowerOfTwo:h0,ceilPowerOfTwo:u0,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:d0,normalize:tu,denormalize:Qh},au=class au{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};au.prototype.isVector2=!0;var wt=au,Un=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),P=Math.sin(b);m=Math.sin(m*b)/P,o=Math.sin(o*b)/P,l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+x*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+x*o;let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-o*f,t[e+2]=c*p+u*f+o*d-l*h,t[e+3]=u*p-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ou=class ou{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(od.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(od.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vc.copy(this).projectOnVector(t),this.sub(Vc)}reflect(t){return this.sub(Vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ou.prototype.isVector3=!0;var W=ou,Vc=new W,od=new Un,lu=class lu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],b=s[1],P=s[4],y=s[7],w=s[2],I=s[5],v=s[8];return r[0]=a*x+o*b+l*w,r[3]=a*g+o*P+l*I,r[6]=a*m+o*y+l*v,r[1]=c*x+u*b+h*w,r[4]=c*g+u*P+h*I,r[7]=c*m+u*y+h*v,r[2]=d*x+f*b+p*w,r[5]=d*g+f*P+p*I,r[8]=d*m+f*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,p=e*h+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(s*c-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return Kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return Kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lu.prototype.isMatrix3=!0;var le=lu,Wc=new le,ld=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f0(){let n={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pe&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pe&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[sa]:{primaries:t,whitePoint:i,transfer:ra,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}var ve=f0();function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ks,Jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ks===void 0&&(ks=ar("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ar("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pi(e[i]/255)*255):e[i]=Pi(e[i]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},p0=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($c(s[a].image)):r.push($c(s[a]))}else r=$c(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function $c(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Jo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var m0=0,Xc=new W,_n=class n extends ti{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=fi,s=fi,r=Mn,a=Bi,o=ri,l=Rn,c=n.DEFAULT_ANISOTROPY,u=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=zi(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ii:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ii:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Bh;_n.DEFAULT_ANISOTROPY=1;var cu=class cu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,y=(f+1)/2,w=(m+1)/2,I=(u+d)/4,v=(h+x)/4,T=(p+g)/4;return P>y&&P>w?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=I/i,r=v/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=I/s,r=T/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=T/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(h-x)/b,this.z=(d-u)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cu.prototype.isVector4=!0;var Ue=cu,jo=class extends ti{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends jo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},oa=class extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var El=class El{constructor(t,e,i,s,r,a,o,l,c,u,h,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,h,d,f,p,x,g)}set(t,e,i,s,r,a,o,l,c,u,h,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new El().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),a=1/zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*h,p=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d-x*o,e[4]=-a*h,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,f=a*h,p=o*u,x=o*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=x-d*h,e[8]=p*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-x*h}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=a*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=o*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(g0,t,x0)}lookAt(t,e,i){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Zi.crossVectors(i,Dn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Zi.crossVectors(i,Dn)),Zi.normalize(),ho.crossVectors(Dn,Zi),s[0]=Zi.x,s[4]=ho.x,s[8]=Dn.x,s[1]=Zi.y,s[5]=ho.y,s[9]=Dn.y,s[2]=Zi.z,s[6]=ho.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],b=i[3],P=i[7],y=i[11],w=i[15],I=s[0],v=s[4],T=s[8],D=s[12],R=s[1],N=s[5],B=s[9],S=s[13],_=s[2],M=s[6],C=s[10],E=s[14],O=s[3],F=s[7],k=s[11],H=s[15];return r[0]=a*I+o*R+l*_+c*O,r[4]=a*v+o*N+l*M+c*F,r[8]=a*T+o*B+l*C+c*k,r[12]=a*D+o*S+l*E+c*H,r[1]=u*I+h*R+d*_+f*O,r[5]=u*v+h*N+d*M+f*F,r[9]=u*T+h*B+d*C+f*k,r[13]=u*D+h*S+d*E+f*H,r[2]=p*I+x*R+g*_+m*O,r[6]=p*v+x*N+g*M+m*F,r[10]=p*T+x*B+g*C+m*k,r[14]=p*D+x*S+g*E+m*H,r[3]=b*I+P*R+y*_+w*O,r[7]=b*v+P*N+y*M+w*F,r[11]=b*T+P*B+y*C+w*k,r[15]=b*D+P*S+y*E+w*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],b=l*f-c*d,P=o*f-c*h,y=o*d-l*h,w=a*f-c*u,I=a*d-l*u,v=a*h-o*u;return e*(x*b-g*P+m*y)-i*(p*b-g*w+m*I)+s*(p*P-x*w+m*v)-r*(p*y-x*I+g*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],b=e*o-i*a,P=e*l-s*a,y=e*c-r*a,w=i*l-s*o,I=i*c-r*o,v=s*c-r*l,T=u*x-h*p,D=u*g-d*p,R=u*m-f*p,N=h*g-d*x,B=h*m-f*x,S=d*m-f*g,_=b*S-P*B+y*N+w*R-I*D+v*T;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=(o*S-l*B+c*N)*M,t[1]=(s*B-i*S-r*N)*M,t[2]=(x*v-g*I+m*w)*M,t[3]=(d*I-h*v-f*w)*M,t[4]=(l*R-a*S-c*D)*M,t[5]=(e*S-s*R+r*D)*M,t[6]=(g*y-p*v-m*P)*M,t[7]=(u*v-d*y+f*P)*M,t[8]=(a*B-o*R+c*T)*M,t[9]=(i*R-e*B-r*T)*M,t[10]=(p*I-x*y+m*b)*M,t[11]=(h*y-u*I-f*b)*M,t[12]=(o*D-a*N-l*T)*M,t[13]=(e*N-i*D+s*T)*M,t[14]=(x*P-p*w-g*b)*M,t[15]=(u*w-h*P+d*b)*M,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,p=r*h,x=a*u,g=a*h,m=o*h,b=l*c,P=l*u,y=l*h,w=i.x,I=i.y,v=i.z;return s[0]=(1-(x+m))*w,s[1]=(f+y)*w,s[2]=(p-P)*w,s[3]=0,s[4]=(f-y)*I,s[5]=(1-(d+m))*I,s[6]=(g+b)*I,s[7]=0,s[8]=(p+P)*v,s[9]=(g-b)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let c=1/a,u=1/o,h=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,e.setFromRotationMatrix(jn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Wn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Wn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===rr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Wn,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Wn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===rr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};El.prototype.isMatrix4=!0;var we=El,zs=new W,jn=new we,g0=new W(0,0,0),x0=new W(1,1,1),Zi=new W,ho=new W,Dn=new W,hd=new we,ud=new Un,Di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ud.setFromEuler(this),this.setFromQuaternion(ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_0=0,dd=new W,Hs=new Un,wi=new we,uo=new W,Vr=new W,v0=new W,y0=new Un,fd=new W(1,0,0),pd=new W(0,1,0),md=new W(0,0,1),gd={type:"added"},b0={type:"removed"},Gs={type:"childadded",child:null},qc={type:"childremoved",child:null},rn=class n extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new Di,i=new Un,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new le}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(fd,t)}rotateY(t){return this.rotateOnAxis(pd,t)}rotateZ(t){return this.rotateOnAxis(md,t)}translateOnAxis(t,e){return dd.copy(t).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fd,t)}translateY(t){return this.translateOnAxis(pd,t)}translateZ(t){return this.translateOnAxis(md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?uo.copy(t):uo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Vr,uo,this.up):wi.lookAt(uo,Vr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(wi),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gd),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(b0),qc.child=t,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gd),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,v0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};rn.DEFAULT_UP=new W(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vt=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},M0={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(M0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Yc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=jh(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Yc(a,r,t+1/3),this.g=Yc(a,r,t),this.b=Yc(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=Rf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ve.workingToColorSpace(xn.copy(this),t),Math.round(de(xn.r*255,0,255))*65536+Math.round(de(xn.g*255,0,255))*256+Math.round(de(xn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(xn.copy(this),e);let i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Xe){ve.workingToColorSpace(xn.copy(this),t);let e=xn.r,i=xn.g,s=xn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(fo);let i=ta(Ji.h,fo.h,e),s=ta(Ji.s,fo.s,e),r=ta(Ji.l,fo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Kt;Kt.NAMES=Rf;var dr=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new W,Ei=new W,Zc=new W,Ti=new W,Vs=new W,Ws=new W,xd=new W,Jc=new W,jc=new W,Kc=new W,Qc=new Ue,th=new Ue,eh=new Ue,Ci=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Kn.subVectors(s,e),Ei.subVectors(i,e),Zc.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(Ei),l=Kn.dot(Zc),c=Ei.dot(Ei),u=Ei.dot(Zc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Qc.setScalar(0),th.setScalar(0),eh.setScalar(0),Qc.fromBufferAttribute(t,e),th.fromBufferAttribute(t,i),eh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qc,r.x),a.addScaledVector(th,r.y),a.addScaledVector(eh,r.z),a}static isFrontFacing(t,e,i,s){return Kn.subVectors(i,e),Ei.subVectors(t,e),Kn.cross(Ei).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Kn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,i),Ws.subVectors(r,i),Jc.subVectors(t,i);let l=Vs.dot(Jc),c=Ws.dot(Jc);if(l<=0&&c<=0)return e.copy(i);jc.subVectors(t,s);let u=Vs.dot(jc),h=Ws.dot(jc);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Vs,a);Kc.subVectors(t,r);let f=Vs.dot(Kc),p=Ws.dot(Kc);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Ws,o);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return xd.subVectors(r,s),o=(h-u)/(h-u+(f-p)),e.copy(s).addScaledVector(xd,o);let m=1/(g+x+d);return a=x*m,o=d*m,e.copy(i).addScaledVector(Vs,a).addScaledVector(Ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ei=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),po.copy(i.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wr),mo.subVectors(this.max,Wr),$s.subVectors(t.a,Wr),Xs.subVectors(t.b,Wr),qs.subVectors(t.c,Wr),ji.subVectors(Xs,$s),Ki.subVectors(qs,Xs),ps.subVectors($s,qs);let e=[0,-ji.z,ji.y,0,-Ki.z,Ki.y,0,-ps.z,ps.y,ji.z,0,-ji.x,Ki.z,0,-Ki.x,ps.z,0,-ps.x,-ji.y,ji.x,0,-Ki.y,Ki.x,0,-ps.y,ps.x,0];return!nh(e,$s,Xs,qs,mo)||(e=[1,0,0,0,1,0,0,0,1],!nh(e,$s,Xs,qs,mo))?!1:(go.crossVectors(ji,Ki),e=[go.x,go.y,go.z],nh(e,$s,Xs,qs,mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new W,new W,new W,new W,new W,new W,new W,new W],Qn=new W,po=new ei,$s=new W,Xs=new W,qs=new W,ji=new W,Ki=new W,ps=new W,Wr=new W,mo=new W,go=new W,ms=new W;function nh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ms.fromArray(n,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),u=i.dot(ms);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ze=new W,xo=new wt,S0=0,Fn=class extends ti{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zh,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?fc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tu(t,this.array)}};var la=class extends Fn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ca=class extends Fn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var re=class extends Fn{constructor(t,e,i){super(new Float32Array(t),e,i)}},w0=new ei,$r=new W,ih=new W,_s=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):w0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$r.subVectors(t,this.center);let e=$r.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($r,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($r.copy(t.center).add(ih)),this.expandByPoint($r.copy(t.center).sub(ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},E0=0,Vn=new we,sh=new rn,Ys=new W,Nn=new ei,Xr=new ei,nn=new W,Ee=class n extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jm(t)?ca:la)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new le().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,i){return Vn.makeTranslation(t,e,i),this.applyMatrix4(Vn),this}scale(t,e,i){return Vn.makeScale(t,e,i),this.applyMatrix4(Vn),this}lookAt(t){return sh.lookAt(t),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Nn.min,Xr.min),Nn.expandByPoint(nn),nn.addVectors(Nn.max,Xr.max),Nn.expandByPoint(nn)):(Nn.expandByPoint(Xr.min),Nn.expandByPoint(Xr.max))}Nn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(nn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)nn.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(t,c),nn.add(Ys)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new W,l[D]=new W;let u=new W,h=new W,d=new W,f=new wt,p=new wt,x=new wt,g=new W,m=new W;function b(D,R,N){c[D]=c[R]=c[N]=1,u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(B),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(B),o[D].add(g),o[R].add(g),o[N].add(g),l[D].add(m),l[R].add(m),l[N].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let D=0,R=P.length;D<R;++D){let N=P[D],B=N.start,S=N.count;for(let _=B,M=B+S;_<M;_+=3)b(t.getX(_+0),t.getX(_+1),t.getX(_+2))}let y=new W,w=new W,I=new W,v=new W;function T(D){I.fromBufferAttribute(s,D),v.copy(I);let R=o[D];y.copy(R),y.sub(I.multiplyScalar(I.dot(R))).normalize(),w.crossVectors(v,R);let B=w.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,B)}for(let D=0,R=i.count;D<R;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Fn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,u=new W,h=new W;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new Fn(d,u,h)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ha=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zh,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_d(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_d(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function _d(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=zi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var bn=new W,fr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?fc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tu(t,this.data.array)}},rh=new W,T0=new W,A0=new le,hn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=rh.subVectors(i,e).cross(T0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||A0.getNormalMatrix(t),s=this.coplanarPoint(rh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},R0=0,mi=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=ls,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ph,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ko,this.stencilZFail=ko,this.stencilZPass=ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new hn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vs=class extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zs,qr=new W,Js=new W,js=new W,Ks=new wt,Yr=new wt,Cf=new we,_o=new W,Zr=new W,vo=new W,vd=new wt,ah=new wt,yd=new wt,pr=class extends rn{constructor(t=new vs){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ha(e,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new fr(i,3,0,!1)),Zs.setAttribute("uv",new fr(i,2,3,!1))}this.geometry=Zs,this.material=t,this.center=new wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),Cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-js.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;yo(_o.set(-.5,-.5,0),js,a,Js,s,r),yo(Zr.set(.5,-.5,0),js,a,Js,s,r),yo(vo.set(.5,.5,0),js,a,Js,s,r),vd.set(0,0),ah.set(1,0),yd.set(1,1);let o=t.ray.intersectTriangle(_o,Zr,vo,!1,qr);if(o===null&&(yo(Zr.set(-.5,.5,0),js,a,Js,s,r),ah.set(0,1),o=t.ray.intersectTriangle(_o,vo,Zr,!1,qr),o===null))return;let l=t.ray.origin.distanceTo(qr);l<t.near||l>t.far||e.push({distance:l,point:qr.clone(),uv:Ci.getInterpolation(qr,_o,Zr,vo,vd,ah,yd,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function yo(n,t,e,i,s,r){Ks.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Yr.x=r*Ks.x-s*Ks.y,Yr.y=s*Ks.x+r*Ks.y):Yr.copy(Ks),n.copy(t),n.x+=Yr.x,n.y+=Yr.y,n.applyMatrix4(Cf)}var Ri=new W,oh=new W,bo=new W,Mo=new W,ts=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){oh.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),Mo.copy(this.origin).sub(oh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(bo),o=Mo.dot(this.direction),l=-Mo.dot(bo),c=Mo.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(oh).addScaledVector(bo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let i=Ri.dot(this.direction),s=Ri.dot(Ri)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,b=i.y-a.y,P=i.z-a.z,y=Math.abs(l),w=Math.abs(c),I=Math.abs(u),v,T,D,R,N,B,S,_,M,C,E,O;if(y>=w&&y>=I?(D=l,B=h,M=p,O=m,l>=0?(v=c,T=u,R=d,N=f,S=x,_=g,C=b,E=P):(v=u,T=c,R=f,N=d,S=g,_=x,C=P,E=b)):w>=I?(D=c,B=d,M=x,O=b,c>=0?(v=u,T=l,R=f,N=h,S=g,_=p,C=P,E=m):(v=l,T=u,R=h,N=f,S=p,_=g,C=m,E=P)):(D=u,B=f,M=g,O=P,u>=0?(v=l,T=c,R=h,N=d,S=p,_=x,C=m,E=b):(v=c,T=l,R=d,N=h,S=x,_=p,C=b,E=m)),D===0)return null;let F=v/D,k=T/D,H=1/D,V=R-F*B,X=N-k*B,U=S-F*M,Y=_-k*M,tt=C-F*O,ht=E-k*O,xt=tt*Y-ht*U,lt=V*ht-X*tt,vt=U*X-Y*V;if(s){if(xt<0||lt<0||vt<0)return null}else if((xt<0||lt<0||vt<0)&&(xt>0||lt>0||vt>0))return null;let _t=xt+lt+vt;if(_t===0)return null;let j=H*(xt*B+lt*M+vt*O);return(_t>0?j<0:j>0)?null:this.at(j/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ni=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bd=new we,gs=new ts,So=new _s,Md=new W,wo=new W,Eo=new W,To=new W,lh=new W,Ao=new W,Sd=new W,Ro=new W,ye=class extends rn{constructor(t=new Ee,e=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ao.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(lh.fromBufferAttribute(h,t),a?Ao.addScaledVector(lh,u):Ao.addScaledVector(lh.sub(e),u))}e.add(Ao)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(So.containsPoint(gs.origin)===!1&&(gs.intersectSphere(So,Md)===null||gs.origin.distanceToSquared(Md)>(t.far-t.near)**2))&&(bd.copy(r).invert(),gs.copy(t.ray).applyMatrix4(bd),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),P=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,w=P;y<w;y+=3){let I=o.getX(y),v=o.getX(y+1),T=o.getX(y+2);s=Co(this,m,t,i,c,u,h,I,v,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=o.getX(g),P=o.getX(g+1),y=o.getX(g+2);s=Co(this,a,t,i,c,u,h,b,P,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),P=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,w=P;y<w;y+=3){let I=y,v=y+1,T=y+2;s=Co(this,m,t,i,c,u,h,I,v,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=g,P=g+1,y=g+2;s=Co(this,a,t,i,c,u,h,b,P,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function C0(n,t,e,i,s,r,a,o){let l;if(t.side===dn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===gi,o),l===null)return null;Ro.copy(o),Ro.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ro);return c<e.near||c>e.far?null:{distance:c,point:Ro.clone(),object:n}}function Co(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,wo),n.getVertexPosition(l,Eo),n.getVertexPosition(c,To);let u=C0(n,t,e,i,wo,Eo,To,Sd);if(u){let h=new W;Ci.getBarycoord(Sd,wo,Eo,To,h),s&&(u.uv=Ci.getInterpolatedAttribute(s,o,l,c,h,new wt)),r&&(u.uv1=Ci.getInterpolatedAttribute(r,o,l,c,h,new wt)),a&&(u.normal=Ci.getInterpolatedAttribute(a,o,l,c,h,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new W,materialIndex:0};Ci.getNormal(wo,Eo,To,d.normal),u.face=d,u.barycoord=h}return u}var Qo=class extends _n{constructor(t=null,e=1,i=1,s,r,a,o,l,c=sn,u=sn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xs=new _s,P0=new wt(.5,.5),Po=new W,es=class{constructor(t=new hn,e=new hn,i=new hn,s=new hn,r=new hn,a=new hn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],b=r[12],P=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,f-u,m-p,w-b).normalize(),s[1].setComponents(c+a,f+u,m+p,w+b).normalize(),s[2].setComponents(c+o,f+h,m+x,w+P).normalize(),s[3].setComponents(c-o,f-h,m-x,w-P).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,m-g,w-y).normalize();else if(s[4].setComponents(c-l,f-d,m-g,w-y).normalize(),e===Wn)s[5].setComponents(c+l,f+d,m+g,w+y).normalize();else if(e===rr)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=P0.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Po.x=s.normal.x>0?t.max.x:t.min.x,Po.y=s.normal.y>0?t.max.y:t.min.y,Po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wd=new we,tl=class n{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new es),i[s].setFromProjectionMatrix(wd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new es),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var mr=class extends mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},el=new W,nl=new W,Ed=new we,Jr=new ts,Io=new _s,ch=new W,Td=new W,il=class extends rn{constructor(t=new Ee,e=new mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)el.fromBufferAttribute(e,s-1),nl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=el.distanceTo(nl);t.setAttribute("lineDistance",new re(i,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,t.ray.intersectsSphere(Io)===!1)return;Ed.copy(s).invert(),Jr.copy(t.ray).applyMatrix4(Ed);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=u.getX(x),b=u.getX(x+1),P=Lo(this,t,Jr,l,m,b,x);P&&e.push(P)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(f),m=Lo(this,t,Jr,l,x,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=Lo(this,t,Jr,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Lo(this,t,Jr,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lo(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(el.fromBufferAttribute(o,s),nl.fromBufferAttribute(o,r),e.distanceSqToSegment(el,nl,ch,Td)>i)return;ch.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ch);if(!(c<t.near||c>t.far))return{distance:c,point:Td.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Ad=new W,Rd=new W,ys=class extends il{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ad.fromBufferAttribute(e,s),Rd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ad.distanceTo(Rd);t.setAttribute("lineDistance",new re(i,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ua=class extends _n{constructor(t=[],e=Ts,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ni=class extends _n{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends _n{constructor(t,e,i=ii,s,r,a,o=sn,l=sn,c,u=Li,h=1){if(u!==Li&&u!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},da=class extends Fi{constructor(t,e=ii,i=Ts,s,r,a=sn,o=sn,l,c=Li){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fa=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ne=class n extends Ee{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(h,2));function p(x,g,m,b,P,y,w,I,v,T,D){let R=y/v,N=w/T,B=y/2,S=w/2,_=I/2,M=v+1,C=T+1,E=0,O=0,F=new W;for(let k=0;k<C;k++){let H=k*N-S;for(let V=0;V<M;V++){let X=V*R-B;F[x]=X*b,F[g]=H*P,F[m]=_,c.push(F.x,F.y,F.z),F[x]=0,F[g]=0,F[m]=I>0?1:-1,u.push(F.x,F.y,F.z),h.push(V/v),h.push(1-k/T),E+=1}}for(let k=0;k<T;k++)for(let H=0;H<v;H++){let V=d+H+M*k,X=d+H+M*(k+1),U=d+(H+1)+M*(k+1),Y=d+(H+1)+M*k;l.push(V,X,Y),l.push(X,U,Y),O+=6}o.addGroup(f,O,D),f+=O,d+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gr=class n extends Ee{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new W,u=new wt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=i+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ns=class n extends Ee{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],g=i/2,m=0;b(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new re(h,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function b(){let y=new W,w=new W,I=0,v=(e-t)/i;for(let T=0;T<=r;T++){let D=[],R=T/r,N=R*(e-t)+t;for(let B=0;B<=s;B++){let S=B/s,_=S*l+o,M=Math.sin(_),C=Math.cos(_);w.x=N*M,w.y=-R*i+g,w.z=N*C,h.push(w.x,w.y,w.z),y.set(M,v,C).normalize(),d.push(y.x,y.y,y.z),f.push(S,1-R),D.push(p++)}x.push(D)}for(let T=0;T<s;T++)for(let D=0;D<r;D++){let R=x[D][T],N=x[D+1][T],B=x[D+1][T+1],S=x[D][T+1];(t>0||D!==0)&&(u.push(R,N,S),I+=3),(e>0||D!==r-1)&&(u.push(N,B,S),I+=3)}c.addGroup(m,I,0),m+=I}function P(y){let w=p,I=new wt,v=new W,T=0,D=y===!0?t:e,R=y===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let N=p;for(let B=0;B<=s;B++){let _=B/s*l+o,M=Math.cos(_),C=Math.sin(_);v.x=D*C,v.y=g*R,v.z=D*M,h.push(v.x,v.y,v.z),d.push(0,R,0),I.x=M*.5+.5,I.y=C*.5*R+.5,f.push(I.x,I.y),p++}for(let B=0;B<s;B++){let S=w+B,_=N+B;y===!0?u.push(_,_+1,S):u.push(_+1,_,S),T+=3}c.addGroup(m,T,y===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pa=class n extends ns{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new wt:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new W,s=[],r=[],a=[],o=new W,l=new we;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(de(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends On{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new wt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sl=class extends xr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Cd=new W,Pd=new W,hh=new eu,uh=new eu,dh=new eu,rl=class extends On{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new W){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Pd.subVectors(s[0],s[1]).add(s[0]),c=Pd);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Cd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Cd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),hh.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,g),uh.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,g),dh.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),uh.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),dh.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(hh.calc(l),uh.calc(l),dh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Id(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function I0(n,t){let e=1-n;return e*e*t}function L0(n,t){return 2*(1-n)*n*t}function D0(n,t){return n*n*t}function ea(n,t,e,i){return I0(n,t)+L0(n,e)+D0(n,i)}function N0(n,t){let e=1-n;return e*e*e*t}function F0(n,t){let e=1-n;return 3*e*e*n*t}function U0(n,t){return 3*(1-n)*n*n*t}function O0(n,t){return n*n*n*t}function na(n,t,e,i,s){return N0(n,t)+F0(n,e)+U0(n,i)+O0(n,s)}var ma=class extends On{constructor(t=new wt,e=new wt,i=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new wt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(na(t,s.x,r.x,a.x,o.x),na(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},al=class extends On{constructor(t=new W,e=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(na(t,s.x,r.x,a.x,o.x),na(t,s.y,r.y,a.y,o.y),na(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends On{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends On{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends On{constructor(t=new wt,e=new wt,i=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new wt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ea(t,s.x,r.x,a.x),ea(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends On{constructor(t=new W,e=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ea(t,s.x,r.x,a.x),ea(t,s.y,r.y,a.y),ea(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Id(o,l.x,c.x,u.x,h.x),Id(o,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},_h=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:rl,CubicBezierCurve:ma,CubicBezierCurve3:al,EllipseCurve:xr,LineCurve:ga,LineCurve3:ol,QuadraticBezierCurve:xa,QuadraticBezierCurve3:ll,SplineCurve:_a}),cl=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _h[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new _h[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},va=class extends cl{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ga(this.currentPoint.clone(),new wt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new xa(this.currentPoint.clone(),new wt(t,e),new wt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new ma(this.currentPoint.clone(),new wt(t,e),new wt(i,s),new wt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new _a(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new xr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ui=class extends va{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new va().fromJSON(s))}return this}};function B0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Pf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=V0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,h=l;for(let d=e;d<s;d+=e){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return ya(r,a,e,o,l,c,0),a}function Pf(n,t,e,i,s){let r;if(s===tg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Ld(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Ld(a/i|0,n[a],n[a+1],r);return r&&_r(r,r.next)&&(Ma(r),r=r.next),r}function bs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(_r(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ya(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Y0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?z0(n,i,s,r):k0(n)){t.push(l.i,n.i,c.i),Ma(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=H0(bs(n),t),ya(n,t,e,i,s,r,2)):a===2&&G0(n,t,e,i,s,r):ya(bs(n),t,e,i,s,r,1);break}}}function k0(n){let t=n.prev,e=n,i=n.next;if(Ve(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&jr(s,o,r,l,a,c,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function z0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(u,h,d),x=Math.max(o,l,c),g=Math.max(u,h,d),m=vh(f,p,t,e,i),b=vh(x,g,t,e,i),P=n.prevZ,y=n.nextZ;for(;P&&P.z>=m&&y&&y.z<=b;){if(P.x>=f&&P.x<=x&&P.y>=p&&P.y<=g&&P!==s&&P!==a&&jr(o,u,l,h,c,d,P.x,P.y)&&Ve(P.prev,P,P.next)>=0||(P=P.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&jr(o,u,l,h,c,d,y.x,y.y)&&Ve(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;P&&P.z>=m;){if(P.x>=f&&P.x<=x&&P.y>=p&&P.y<=g&&P!==s&&P!==a&&jr(o,u,l,h,c,d,P.x,P.y)&&Ve(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&jr(o,u,l,h,c,d,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function H0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!_r(i,s)&&Lf(i,e,e.next,s)&&ba(i,s)&&ba(s,i)&&(t.push(i.i,e.i,s.i),Ma(e),Ma(e.next),e=n=s),e=e.next}while(e!==n);return bs(e)}function G0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&j0(a,o)){let l=Df(a,o);a=bs(a,a.next),l=bs(l,l.next),ya(a,t,e,i,s,r,0),ya(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function V0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Pf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(J0(c))}s.sort(W0);for(let r=0;r<s.length;r++)e=$0(s[r],e);return e}function W0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function $0(n,t){let e=X0(n,t);if(!e)return t;let i=Df(e,n);return bs(i,i.next),bs(e,e.next)}function X0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(_r(n,e))return e;do{if(_r(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&If(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);ba(e,n)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&q0(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function q0(n,t){return Ve(n.prev,n,t.prev)<0&&Ve(t.next,n,n.next)<0}function Y0(n,t,e,i){let s=n;do s.z===0&&(s.z=vh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Z0(s)}function Z0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function vh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function J0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function If(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function jr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&If(n,t,e,i,s,r,a,o)}function j0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!K0(n,t)&&(ba(n,t)&&ba(t,n)&&Q0(n,t)&&(Ve(n.prev,n,t.prev)||Ve(n,t.prev,t))||_r(n,t)&&Ve(n.prev,n,n.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function _r(n,t){return n.x===t.x&&n.y===t.y}function Lf(n,t,e,i){let s=No(Ve(n,t,e)),r=No(Ve(n,t,i)),a=No(Ve(e,i,n)),o=No(Ve(e,i,t));return!!(s!==r&&a!==o||s===0&&Do(n,e,t)||r===0&&Do(n,i,t)||a===0&&Do(e,n,i)||o===0&&Do(e,t,i))}function Do(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function No(n){return n>0?1:n<0?-1:0}function K0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Lf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ba(n,t){return Ve(n.prev,n,n.next)<0?Ve(n,t,n.next)>=0&&Ve(n,n.prev,t)>=0:Ve(n,t,n.prev)<0||Ve(n,n.next,t)<0}function Q0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Df(n,t){let e=yh(n.i,n.x,n.y),i=yh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ld(n,t,e,i){let s=yh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ma(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var bh=class{static triangulate(t,e,i=2){return B0(t,e,i)}},pi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Dd(t),Nd(i,t);let a=t.length;e.forEach(Dd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Nd(i,e[l]);let o=bh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Dd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Nd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ms=class n extends Ee{constructor(t=new Ui([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:eg,P,y=!1,w,I,v,T;if(m){P=m.getSpacedPoints(u),y=!0,d=!1;let K=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(u,K),I=new W,v=new W,T=new W}d||(g=0,f=0,p=0,x=0);let D=o.extractPoints(c),R=D.shape,N=D.holes;if(!pi.isClockWise(R)){R=R.reverse();for(let K=0,ft=N.length;K<ft;K++){let dt=N[K];pi.isClockWise(dt)&&(N[K]=dt.reverse())}}function S(K){let dt=10000000000000001e-36,Tt=K[0];for(let Mt=1;Mt<=K.length;Mt++){let zt=Mt%K.length,Bt=K[zt],$t=Bt.x-Tt.x,Wt=Bt.y-Tt.y,oe=$t*$t+Wt*Wt,Z=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Tt.x),Math.abs(Tt.y)),Me=dt*Z*Z;if(oe<=Me){K.splice(zt,1),Mt--;continue}Tt=Bt}}S(R),N.forEach(S);let _=N.length,M=R;for(let K=0;K<_;K++){let ft=N[K];R=R.concat(ft)}function C(K,ft,dt){return ft||se("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ft,dt)}let E=R.length;function O(K,ft,dt){let Tt,Mt,zt,Bt=K.x-ft.x,$t=K.y-ft.y,Wt=dt.x-K.x,oe=dt.y-K.y,Z=Bt*Bt+$t*$t,Me=Bt*oe-$t*Wt;if(Math.abs(Me)>Number.EPSILON){let ce=Math.sqrt(Z),Se=Math.sqrt(Wt*Wt+oe*oe),Ft=ft.x-$t/ce,Ne=ft.y+Bt/ce,jt=dt.x-oe/Se,te=dt.y+Wt/Se,G=((jt-Ft)*oe-(te-Ne)*Wt)/(Bt*oe-$t*Wt);Tt=Ft+Bt*G-K.x,Mt=Ne+$t*G-K.y;let A=Tt*Tt+Mt*Mt;if(A<=2)return new wt(Tt,Mt);zt=Math.sqrt(A/2)}else{let ce=!1;Bt>Number.EPSILON?Wt>Number.EPSILON&&(ce=!0):Bt<-Number.EPSILON?Wt<-Number.EPSILON&&(ce=!0):Math.sign($t)===Math.sign(oe)&&(ce=!0),ce?(Tt=-$t,Mt=Bt,zt=Math.sqrt(Z)):(Tt=Bt,Mt=$t,zt=Math.sqrt(Z/2))}return new wt(Tt/zt,Mt/zt)}let F=[];for(let K=0,ft=M.length,dt=ft-1,Tt=K+1;K<ft;K++,dt++,Tt++)dt===ft&&(dt=0),Tt===ft&&(Tt=0),F[K]=O(M[K],M[dt],M[Tt]);let k=[],H,V=F.concat();for(let K=0,ft=_;K<ft;K++){let dt=N[K];H=[];for(let Tt=0,Mt=dt.length,zt=Mt-1,Bt=Tt+1;Tt<Mt;Tt++,zt++,Bt++)zt===Mt&&(zt=0),Bt===Mt&&(Bt=0),H[Tt]=O(dt[Tt],dt[zt],dt[Bt]);k.push(H),V=V.concat(H)}let X;if(g===0)X=pi.triangulateShape(M,N);else{let K=[],ft=[];for(let dt=0;dt<g;dt++){let Tt=dt/g,Mt=f*Math.cos(Tt*Math.PI/2),zt=p*Math.sin(Tt*Math.PI/2)+x;for(let Bt=0,$t=M.length;Bt<$t;Bt++){let Wt=C(M[Bt],F[Bt],zt);lt(Wt.x,Wt.y,-Mt),Tt===0&&K.push(Wt)}for(let Bt=0,$t=_;Bt<$t;Bt++){let Wt=N[Bt];H=k[Bt];let oe=[];for(let Z=0,Me=Wt.length;Z<Me;Z++){let ce=C(Wt[Z],H[Z],zt);lt(ce.x,ce.y,-Mt),Tt===0&&oe.push(ce)}Tt===0&&ft.push(oe)}}X=pi.triangulateShape(K,ft)}let U=X.length,Y=p+x;for(let K=0;K<E;K++){let ft=d?C(R[K],V[K],Y):R[K];y?(v.copy(w.normals[0]).multiplyScalar(ft.x),I.copy(w.binormals[0]).multiplyScalar(ft.y),T.copy(P[0]).add(v).add(I),lt(T.x,T.y,T.z)):lt(ft.x,ft.y,0)}for(let K=1;K<=u;K++)for(let ft=0;ft<E;ft++){let dt=d?C(R[ft],V[ft],Y):R[ft];y?(v.copy(w.normals[K]).multiplyScalar(dt.x),I.copy(w.binormals[K]).multiplyScalar(dt.y),T.copy(P[K]).add(v).add(I),lt(T.x,T.y,T.z)):lt(dt.x,dt.y,h/u*K)}for(let K=g-1;K>=0;K--){let ft=K/g,dt=f*Math.cos(ft*Math.PI/2),Tt=p*Math.sin(ft*Math.PI/2)+x;for(let Mt=0,zt=M.length;Mt<zt;Mt++){let Bt=C(M[Mt],F[Mt],Tt);lt(Bt.x,Bt.y,h+dt)}for(let Mt=0,zt=N.length;Mt<zt;Mt++){let Bt=N[Mt];H=k[Mt];for(let $t=0,Wt=Bt.length;$t<Wt;$t++){let oe=C(Bt[$t],H[$t],Tt);y?lt(oe.x,oe.y+P[u-1].y,P[u-1].x+dt):lt(oe.x,oe.y,h+dt)}}}tt(),ht();function tt(){let K=s.length/3;if(d){let ft=0,dt=E*ft;for(let Tt=0;Tt<U;Tt++){let Mt=X[Tt];vt(Mt[2]+dt,Mt[1]+dt,Mt[0]+dt)}ft=u+g*2,dt=E*ft;for(let Tt=0;Tt<U;Tt++){let Mt=X[Tt];vt(Mt[0]+dt,Mt[1]+dt,Mt[2]+dt)}}else{for(let ft=0;ft<U;ft++){let dt=X[ft];vt(dt[2],dt[1],dt[0])}for(let ft=0;ft<U;ft++){let dt=X[ft];vt(dt[0]+E*u,dt[1]+E*u,dt[2]+E*u)}}i.addGroup(K,s.length/3-K,0)}function ht(){let K=s.length/3,ft=0;xt(M,ft),ft+=M.length;for(let dt=0,Tt=N.length;dt<Tt;dt++){let Mt=N[dt];xt(Mt,ft),ft+=Mt.length}i.addGroup(K,s.length/3-K,1)}function xt(K,ft){let dt=K.length;for(;--dt>=0;){let Tt=dt,Mt=dt-1;Mt<0&&(Mt=K.length-1);for(let zt=0,Bt=u+g*2;zt<Bt;zt++){let $t=E*zt,Wt=E*(zt+1),oe=ft+Tt+$t,Z=ft+Mt+$t,Me=ft+Mt+Wt,ce=ft+Tt+Wt;_t(oe,Z,Me,ce)}}}function lt(K,ft,dt){l.push(K),l.push(ft),l.push(dt)}function vt(K,ft,dt){j(K),j(ft),j(dt);let Tt=s.length/3,Mt=b.generateTopUV(i,s,Tt-3,Tt-2,Tt-1);et(Mt[0]),et(Mt[1]),et(Mt[2])}function _t(K,ft,dt,Tt){j(K),j(ft),j(Tt),j(ft),j(dt),j(Tt);let Mt=s.length/3,zt=b.generateSideWallUV(i,s,Mt-6,Mt-3,Mt-2,Mt-1);et(zt[0]),et(zt[1]),et(zt[3]),et(zt[1]),et(zt[2]),et(zt[3])}function j(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function et(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ng(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _h[s.type]().fromJSON(s)),new n(i,t.options)}},eg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new wt(r,a),new wt(o,l),new wt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new wt(a,1-l),new wt(c,1-h),new wt(d,1-p),new wt(x,1-m)]:[new wt(o,1-l),new wt(u,1-h),new wt(f,1-p),new wt(g,1-m)]}};function ng(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Sa=class n extends Ee{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,h=new W,d=new wt,f=new W,p=new W,x=new W,g=0,m=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let b=0;b<=e;b++){let P=i+b*u*s,y=Math.sin(P),w=Math.cos(P);for(let I=0;I<=t.length-1;I++){h.x=t[I].x*y,h.y=t[I].y,h.z=t[I].x*w,a.push(h.x,h.y,h.z),d.x=b/e,d.y=I/(t.length-1),o.push(d.x,d.y);let v=l[3*I+0]*y,T=l[3*I+1],D=l[3*I+0]*w;c.push(v,T,D)}}for(let b=0;b<e;b++)for(let P=0;P<t.length-1;P++){let y=P+b*t.length,w=y,I=y+t.length,v=y+t.length+1,T=y+1;r.push(w,I,T),r.push(v,T,I)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Te=class n extends Ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let b=m*d-a;for(let P=0;P<c;P++){let y=P*h-r;p.push(y,-b,0),x.push(0,0,1),g.push(P/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let P=b+c*m,y=b+c*(m+1),w=b+1+c*(m+1),I=b+1+c*m;f.push(P,y,I),f.push(y,w,I)}this.setIndex(f),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var wa=class n extends Ee{constructor(t=new Ui([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(r,3)),this.setAttribute("uv",new re(a,2));function c(u){let h=s.length/3,d=u.extractPoints(e),f=d.shape,p=d.holes;pi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];pi.isClockWise(b)===!0&&(p[g]=b.reverse())}let x=pi.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];f=f.concat(b)}for(let g=0,m=f.length;g<m;g++){let b=f[g];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let g=0,m=x.length;g<m;g++){let b=x[g],P=b[0]+h,y=b[1]+h,w=b[2]+h;i.push(P,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ig(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function ig(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Bn=class n extends Ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new W,d=new W,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let b=[],P=m/i,y=a+P*o,w=t*Math.cos(y),I=Math.sqrt(t*t-w*w),v=0;m===0&&a===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let D=T/e,R=s+D*r;h.x=-I*Math.cos(R),h.y=w,h.z=I*Math.sin(R),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(D+v,1-P),b.push(c++)}u.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){let P=u[m][b+1],y=u[m][b],w=u[m+1][b],I=u[m+1][b+1];(m!==0||a>0)&&f.push(P,y,I),(m!==i-1||l<Math.PI)&&f.push(y,w,I)}this.setIndex(f),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Rs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Fd(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Fd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=Rs(n[e]);for(let s in i)t[s]=i[s]}return t}function Fd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function sg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function nu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Cs={clone:Rs,merge:vn},rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rg,this.fragmentShader=ag,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=sg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[i].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[i].value=new le().fromArray(s.value);break;case"m4":this.uniforms[i].value=new we().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hl=class extends An{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Je=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ul=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Fo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var is=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends is{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gh:r=t,o=2*e-i;break;case xh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:a=t,l=2*i-e;break;case xh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,P=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let w=0;w!==o;++w)r[w]=m*a[u+w]+b*a[c+w]+P*a[l+w]+y*a[h+w];return r}},pl=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},ml=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gl=class extends is{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*d+p*2,b=h[m],P=h[m+1],y=t*d+p*2,w=u[y],I=u[y+1],v=lg(i,e,b,w,s);r[p]=Nf(v,x,P,I,g)}return r}};function Nf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function og(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function lg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Nf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=og(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var kn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Fo(t.settings)&&(i.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ia:e=this.InterpolantFactoryMethodDiscrete;break;case Zo:e=this.InterpolantFactoryMethodLinear;break;case Bo:e=this.InterpolantFactoryMethodSmooth;break;case ph:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ee("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Fo(this.settings)&&(Ud(this.settings.inTangents,t),Ud(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Fo(this.settings)&&(Od(this.settings.inTangents,t),Od(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&jm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let x=e[h+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ud(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Od(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Zo;var ss=class extends kn{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ia;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends kn{constructor(t,e,i,s){super(t,e,i,s)}};xl.prototype.ValueTypeName="color";var _l=class extends kn{constructor(t,e,i,s){super(t,e,i,s)}};_l.prototype.ValueTypeName="number";var vl=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Un.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ea=class extends kn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends kn{constructor(t,e,i){super(t,e,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ia;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends kn{constructor(t,e,i,s){super(t,e,i,s)}};yl.prototype.ValueTypeName="vector";var zo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Bd(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Bd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Bd(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var bl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new bl,vr=class{constructor(t){this.manager=t!==void 0?t:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=new WeakMap,Ml=class extends vr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=zo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=tr.get(a);h===void 0&&(h=[],tr.set(a,h)),h.push({onLoad:e,onError:s})}return a}let o=ar("img");function l(){u(),e&&e(this);let h=tr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}tr.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),zo.remove(`image:${t}`);let d=tr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}tr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ta=class extends vr{constructor(t){super(t)}load(t,e,i,s){let r=new _n,a=new Ml(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Aa=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ra=class extends Aa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fh=new we,kd=new W,zd=new W,Sl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(kd),zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(fh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Uo=new W,Oo=new Un,di=new W,Ca=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Uo,Oo,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Oo,di.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Uo,Oo,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Oo,di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qi=new W,Hd=new wt,Gd=new wt,un=class extends Ca{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,Hd,Gd),e.subVectors(Gd,Hd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pa=class extends Ca{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mh=class extends Sl{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends Aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Mh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var er=-90,nr=1,br=class extends rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(er,nr,t,e);s.layers=this.layers,this.add(s);let r=new un(er,nr,t,e);r.layers=this.layers,this.add(r);let a=new un(er,nr,t,e);a.layers=this.layers,this.add(a);let o=new un(er,nr,t,e);o.layers=this.layers,this.add(o);let l=new un(er,nr,t,e);l.layers=this.layers,this.add(l);let c=new un(er,nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},wl=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ia=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=cg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function cg(){this._document.hidden===!1&&this.reset()}var iu="\\[\\]\\.:\\/",hg=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",ug="[^"+iu.replace("\\.","")+"]",dg=/((?:WC+[\/:])*)/.source.replace("WC",su),fg=/(WCOD+)?/.source.replace("WCOD",ug),pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),gg=new RegExp("^"+dg+fg+pg+mg+"$"),xg=["material","materials","bones","map"],Sh=class{constructor(t,e,i){let s=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hg,"")}static parseTrackName(t){let e=gg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);xg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Sh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Db=new Float32Array(1);var Vd=new we,La=class{constructor(t,e,i=0,s=1/0){this.ray=new ts(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(t,e=!0,i=[]){return wh(t,this,i,e),i.sort(Wd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)wh(t[s],this,i,e);return i.sort(Wd),i}};function Wd(n,t){return n.distance-t.distance}function wh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)wh(r[a],t,e,!0)}}var Mr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=de(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(de(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var hu=class hu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};hu.prototype.isMatrix2=!0;var Eh=hu;var Da=class extends ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ru(n,t,e,i){let s=_g(i);switch(e){case Vh:return n*t;case $h:return n*t/s.components*s.byteLength;case Dl:return n*t/s.components*s.byteLength;case cs:return n*t*2/s.components*s.byteLength;case Nl:return n*t*2/s.components*s.byteLength;case Wh:return n*t*3/s.components*s.byteLength;case ri:return n*t*4/s.components*s.byteLength;case Fl:return n*t*4/s.components*s.byteLength;case Ua:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ba:case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:case kl:return Math.max(n,16)*Math.max(t,8)/4;case Ul:case Bl:return Math.max(n,8)*Math.max(t,8)/2;case zl:case Hl:case Vl:case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gl:case za:case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ac:case oc:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ha:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _g(n){switch(n){case Rn:case kh:return{byteLength:1,components:1};case Er:case zh:case zn:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case ii:case Pl:case si:return{byteLength:4,components:1};case Hh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window!="undefined"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);function ip(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Sg(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eg=`#ifdef USE_ALPHAHASH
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
#endif`,Tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pg=`#ifdef USE_AOMAP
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
#endif`,Ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lg=`#ifdef USE_BATCHING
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
#endif`,Dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Og=`#ifdef USE_IRIDESCENCE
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
#endif`,Bg=`#ifdef USE_BUMPMAP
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qg=`#define PI 3.141592653589793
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
} // validated`,Yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ex=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hx=`#ifdef USE_GRADIENTMAP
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
}`,ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,px=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yx=`PhysicalMaterial material;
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
#endif`,bx=`uniform sampler2D dfgLUT;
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
}`,Mx=`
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dx=`#if defined( USE_POINTS_UV )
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
#endif`,Nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ox=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`#ifdef USE_MORPHTARGETS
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
#endif`,zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xx=`#ifdef USE_NORMALMAP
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
#endif`,qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l_=`float getShadowMask() {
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
}`,c_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,u_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d_=`#ifdef USE_SKINNING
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
#endif`,f_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w_=`uniform sampler2D t2D;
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform float backgroundBlurriness;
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`#include <common>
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
}`,P_=`#if DEPTH_PACKING == 3200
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
}`,I_=`#define DISTANCE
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
}`,L_=`#define DISTANCE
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`uniform float scale;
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
}`,U_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,B_=`uniform vec3 diffuse;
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
}`,k_=`#define LAMBERT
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
}`,z_=`#define LAMBERT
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
}`,H_=`#define MATCAP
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
}`,G_=`#define MATCAP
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
}`,V_=`#define NORMAL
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
}`,W_=`#define NORMAL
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
}`,$_=`#define PHONG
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
}`,X_=`#define PHONG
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
}`,q_=`#define STANDARD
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
}`,Y_=`#define STANDARD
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
}`,Z_=`#define TOON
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
}`,J_=`#define TOON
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
}`,j_=`uniform float size;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,ev=`uniform float rotation;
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
}`,nv=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:wg,alphahash_pars_fragment:Eg,alphamap_fragment:Tg,alphamap_pars_fragment:Ag,alphatest_fragment:Rg,alphatest_pars_fragment:Cg,aomap_fragment:Pg,aomap_pars_fragment:Ig,batching_pars_vertex:Lg,batching_vertex:Dg,begin_vertex:Ng,beginnormal_vertex:Fg,bsdfs:Ug,iridescence_fragment:Og,bumpmap_pars_fragment:Bg,clipping_planes_fragment:kg,clipping_planes_pars_fragment:zg,clipping_planes_pars_vertex:Hg,clipping_planes_vertex:Gg,color_fragment:Vg,color_pars_fragment:Wg,color_pars_vertex:$g,color_vertex:Xg,common:qg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:Zg,displacementmap_vertex:Jg,emissivemap_fragment:jg,emissivemap_pars_fragment:Kg,colorspace_fragment:Qg,colorspace_pars_fragment:tx,envmap_fragment:ex,envmap_common_pars_fragment:nx,envmap_pars_fragment:ix,envmap_pars_vertex:sx,envmap_physical_pars_fragment:mx,envmap_vertex:rx,fog_vertex:ax,fog_pars_vertex:ox,fog_fragment:lx,fog_pars_fragment:cx,gradientmap_pars_fragment:hx,lightmap_pars_fragment:ux,lights_lambert_fragment:dx,lights_lambert_pars_fragment:fx,lights_pars_begin:px,lights_toon_fragment:gx,lights_toon_pars_fragment:xx,lights_phong_fragment:_x,lights_phong_pars_fragment:vx,lights_physical_fragment:yx,lights_physical_pars_fragment:bx,lights_fragment_begin:Mx,lights_fragment_maps:Sx,lights_fragment_end:wx,lightprobes_pars_fragment:Ex,logdepthbuf_fragment:Tx,logdepthbuf_pars_fragment:Ax,logdepthbuf_pars_vertex:Rx,logdepthbuf_vertex:Cx,map_fragment:Px,map_pars_fragment:Ix,map_particle_fragment:Lx,map_particle_pars_fragment:Dx,metalnessmap_fragment:Nx,metalnessmap_pars_fragment:Fx,morphinstance_vertex:Ux,morphcolor_vertex:Ox,morphnormal_vertex:Bx,morphtarget_pars_vertex:kx,morphtarget_vertex:zx,normal_fragment_begin:Hx,normal_fragment_maps:Gx,normal_pars_fragment:Vx,normal_pars_vertex:Wx,normal_vertex:$x,normalmap_pars_fragment:Xx,clearcoat_normal_fragment_begin:qx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:Zx,iridescence_pars_fragment:Jx,opaque_fragment:jx,packing:Kx,premultiplied_alpha_fragment:Qx,project_vertex:t_,dithering_fragment:e_,dithering_pars_fragment:n_,roughnessmap_fragment:i_,roughnessmap_pars_fragment:s_,shadowmap_pars_fragment:r_,shadowmap_pars_vertex:a_,shadowmap_vertex:o_,shadowmask_pars_fragment:l_,skinbase_vertex:c_,skinning_pars_vertex:h_,skinning_vertex:u_,skinnormal_vertex:d_,specularmap_fragment:f_,specularmap_pars_fragment:p_,tonemapping_fragment:m_,tonemapping_pars_fragment:g_,transmission_fragment:x_,transmission_pars_fragment:__,uv_pars_fragment:v_,uv_pars_vertex:y_,uv_vertex:b_,worldpos_vertex:M_,background_vert:S_,background_frag:w_,backgroundCube_vert:E_,backgroundCube_frag:T_,cube_vert:A_,cube_frag:R_,depth_vert:C_,depth_frag:P_,distance_vert:I_,distance_frag:L_,equirect_vert:D_,equirect_frag:N_,linedashed_vert:F_,linedashed_frag:U_,meshbasic_vert:O_,meshbasic_frag:B_,meshlambert_vert:k_,meshlambert_frag:z_,meshmatcap_vert:H_,meshmatcap_frag:G_,meshnormal_vert:V_,meshnormal_frag:W_,meshphong_vert:$_,meshphong_frag:X_,meshphysical_vert:q_,meshphysical_frag:Y_,meshtoon_vert:Z_,meshtoon_frag:J_,points_vert:j_,points_frag:K_,shadow_vert:Q_,shadow_frag:tv,sprite_vert:ev,sprite_frag:nv},kt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},vi={basic:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:vn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:vn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:vn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:vn([kt.points,kt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:vn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:vn([kt.common,kt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:vn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:vn([kt.sprite,kt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:vn([kt.common,kt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:vn([kt.lights,kt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};vi.physical={uniforms:vn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var pc={r:0,b:0,g:0},iv=new we,sp=new le;sp.set(-1,0,0,0,1,0,0,0,1);function sv(n,t,e,i,s,r){let a=new Kt(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(b){let P=b.isScene===!0?b.background:null;if(P&&P.isTexture){let y=b.backgroundBlurriness>0;P=t.get(P,y)}return P}function p(b){let P=!1,y=f(b);y===null?g(a,o):y&&y.isColor&&(g(y,1),P=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(b,P){let y=f(P);y&&y.isCubeTexture?(c===void 0&&(c=new ye(new ne(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Rs(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(iv.makeRotationFromEuler(P.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sp),c.material.toneMapped=ve.getTransfer(y.colorSpace)!==Pe,(u!==y||h!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ye(new Te(2,2),new An({name:"BackgroundMaterial",uniforms:Rs(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=ve.getTransfer(y.colorSpace)!==Pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,P){b.getRGB(pc,nu(n)),e.buffers.color.setClear(pc.r,pc.g,pc.b,P,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,P=1){a.set(b),o=P,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(a,o)},render:p,addToRenderList:x,dispose:m}}function rv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(N,B,S,_,M){let C=!1,E=h(N,_,S,B);r!==E&&(r=E,c(r.object)),C=f(N,_,S,M),C&&p(N,_,S,M),M!==null&&t.update(M,n.ELEMENT_ARRAY_BUFFER),(C||a)&&(a=!1,y(N,B,S,_),M!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(M).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function h(N,B,S,_){let M=_.wireframe===!0,C=i[B.id];C===void 0&&(C={},i[B.id]=C);let E=N.isInstancedMesh===!0?N.id:0,O=C[E];O===void 0&&(O={},C[E]=O);let F=O[S.id];F===void 0&&(F={},O[S.id]=F);let k=F[M];return k===void 0&&(k=d(l()),F[M]=k),k}function d(N){let B=[],S=[],_=[];for(let M=0;M<e;M++)B[M]=0,S[M]=0,_[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:S,attributeDivisors:_,object:N,attributes:{},index:null}}function f(N,B,S,_){let M=r.attributes,C=B.attributes,E=0,O=S.getAttributes();for(let F in O)if(O[F].location>=0){let H=M[F],V=C[F];if(V===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(V=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(V=N.instanceColor)),H===void 0||H.attribute!==V||V&&H.data!==V.data)return!0;E++}return r.attributesNum!==E||r.index!==_}function p(N,B,S,_){let M={},C=B.attributes,E=0,O=S.getAttributes();for(let F in O)if(O[F].location>=0){let H=C[F];H===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(H=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(H=N.instanceColor));let V={};V.attribute=H,H&&H.data&&(V.data=H.data),M[F]=V,E++}r.attributes=M,r.attributesNum=E,r.index=_}function x(){let N=r.newAttributes;for(let B=0,S=N.length;B<S;B++)N[B]=0}function g(N){m(N,0)}function m(N,B){let S=r.newAttributes,_=r.enabledAttributes,M=r.attributeDivisors;S[N]=1,_[N]===0&&(n.enableVertexAttribArray(N),_[N]=1),M[N]!==B&&(n.vertexAttribDivisor(N,B),M[N]=B)}function b(){let N=r.newAttributes,B=r.enabledAttributes;for(let S=0,_=B.length;S<_;S++)B[S]!==N[S]&&(n.disableVertexAttribArray(S),B[S]=0)}function P(N,B,S,_,M,C,E){E===!0?n.vertexAttribIPointer(N,B,S,M,C):n.vertexAttribPointer(N,B,S,_,M,C)}function y(N,B,S,_){x();let M=_.attributes,C=S.getAttributes(),E=B.defaultAttributeValues;for(let O in C){let F=C[O];if(F.location>=0){let k=M[O];if(k===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(k=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(k=N.instanceColor)),k!==void 0){let H=k.normalized,V=k.itemSize,X=t.get(k);if(X===void 0)continue;let U=X.buffer,Y=X.type,tt=X.bytesPerElement,ht=Y===n.INT||Y===n.UNSIGNED_INT||k.gpuType===Pl;if(k.isInterleavedBufferAttribute){let xt=k.data,lt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,vt=k.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let _t=0;_t<F.locationSize;_t++)m(F.location+_t,xt.meshPerAttribute);N.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let _t=0;_t<F.locationSize;_t++)g(F.location+_t);n.bindBuffer(n.ARRAY_BUFFER,U);for(let _t=0;_t<F.locationSize;_t++)P(F.location+_t,V/F.locationSize,Y,H,lt*tt,(vt+V/F.locationSize*_t)*tt,ht)}else{if(k.isInstancedBufferAttribute){for(let xt=0;xt<F.locationSize;xt++)m(F.location+xt,k.meshPerAttribute);N.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let xt=0;xt<F.locationSize;xt++)g(F.location+xt);n.bindBuffer(n.ARRAY_BUFFER,U);for(let xt=0;xt<F.locationSize;xt++)P(F.location+xt,V/F.locationSize,Y,H,V*tt,V/F.locationSize*xt*tt,ht)}}else if(E!==void 0){let H=E[O];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(F.location,H);break;case 3:n.vertexAttrib3fv(F.location,H);break;case 4:n.vertexAttrib4fv(F.location,H);break;default:n.vertexAttrib1fv(F.location,H)}}}}b()}function w(){D();for(let N in i){let B=i[N];for(let S in B){let _=B[S];for(let M in _){let C=_[M];for(let E in C)u(C[E].object),delete C[E];delete _[M]}}delete i[N]}}function I(N){if(i[N.id]===void 0)return;let B=i[N.id];for(let S in B){let _=B[S];for(let M in _){let C=_[M];for(let E in C)u(C[E].object),delete C[E];delete _[M]}}delete i[N.id]}function v(N){for(let B in i){let S=i[B];for(let _ in S){let M=S[_];if(M[N.id]===void 0)continue;let C=M[N.id];for(let E in C)u(C[E].object),delete C[E];delete M[N.id]}}}function T(N){for(let B in i){let S=i[B],_=N.isInstancedMesh===!0?N.id:0,M=S[_];if(M!==void 0){for(let C in M){let E=M[C];for(let O in E)u(E[O].object),delete E[O];delete M[C]}delete S[_],Object.keys(S).length===0&&delete i[B]}}}function D(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:I,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function av(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ov(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ri&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let T=v===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Rn&&v!==si&&!T&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ee("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),I=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:y,maxSamples:w,samples:I}}function lv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new hn,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let b=r?0:i,P=b*4,y=m.clippingState||null;l.value=y,y=u(p,d,P,f);for(let w=0;w!==P;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let P=0,y=f;P!==x;++P,y+=4)a.copy(h[P]).applyMatrix4(b,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Wa=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ne(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:ws});r.uniforms.tEquirect.value=e;let a=new ye(s,r),o=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Mn),new br(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Uf=256,cv=3,hv=20,rp=256,ap=16,uv=3,dv=new W,fv=new Kt,Ar=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new br(1,10,null),this._boxMesh=new ye(new ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=dv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(fv));let g=new br(i,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uf,Kh(t))}_fromTexture(t,e){t.mapping===Ts||t.mapping===wr?this._setSize(t.image.length===0?Uf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Of(t,!1,!1),i=Math.log2(t)-cv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Of(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ts||t.mapping===wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pv(),this._integrationMaterial=mv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ap);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-uv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(rp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Of(n,t,e){return new Wa(n,{minFilter:Bi,generateMipmaps:t,type:zn,colorSpace:sa,depthBuffer:e})}function $a(n,t,e){return new An({name:n,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:dn,blending:ws,depthTest:!1,depthWrite:!1})}function pv(){return $a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rp}u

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
	`)}function mv(){return $a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ap}},`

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
	`)}function gv(){return $a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hv}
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
	`)}function Bf(){return $a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kf(){return $a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Al||f===Rl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Wa(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Al||f===Rl,x=f===Ts||f===wr;if(p||x){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Ar(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let b=d.image;return p&&b&&b.height>0||x&&b&&l(b)?(i===null&&(i=new Ar(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===Al?d.mapping=Ts:f===Rl&&(d.mapping=wr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function _v(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Kr("WebGLRenderer: "+i+" extension not supported."),s}}}function vv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function h(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=x!==null?x.array.length:g.array.length/3-1,P=g.count>=65535?ca:la,y=new P(Math.ceil(b/3)*6,1),w=y.array;if(x!==null){let v=x.array;m=x.version;for(let T=0,D=0;T<b;T+=3){let R=v[T+0],N=v[T+1],B=v[T+2];w[D++]=R,w[D++]=N,w[D++]=N,w[D++]=B,w[D++]=B,w[D++]=R}}else{m=g.version;for(let v=0,T=0;v<b;v+=3){let D=v+0,R=v+1,N=v+2;w[T++]=D,w[T++]=R,w[T++]=R,w[T++]=N,w[T++]=N,w[T++]=D}}y.version=m;let I=r.get(p);I&&t.remove(I),r.set(p,y)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function yv(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),e.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*a,f),e.update(d,i,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function bv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:se("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Mv(n,t,e){let i=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let D=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],P=0;f===!0&&(P=1),p===!0&&(P=2),x===!0&&(P=3);let y=o.attributes.position.count*P,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let I=new Float32Array(y*w*4*h),v=new oa(I,y,w,h);v.type=si,v.needsUpdate=!0;let T=P*4;for(let R=0;R<h;R++){let N=g[R],B=m[R],S=b[R],_=y*w*4*R;for(let M=0;M<N.count;M++){let C=M*T;f===!0&&(s.fromBufferAttribute(N,M),I[_+C+0]=s.x,I[_+C+1]=s.y,I[_+C+2]=s.z,I[_+C+3]=0),p===!0&&(s.fromBufferAttribute(B,M),I[_+C+4]=s.x,I[_+C+5]=s.y,I[_+C+6]=s.z,I[_+C+7]=0),x===!0&&(s.fromBufferAttribute(S,M),I[_+C+8]=s.x,I[_+C+9]=s.y,I[_+C+10]=s.z,I[_+C+11]=S.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new wt(y,w)},i.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Sv(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var wv={[Lh]:"LINEAR_TONE_MAPPING",[Dh]:"REINHARD_TONE_MAPPING",[Nh]:"CINEON_TONE_MAPPING",[Na]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};function Ev(n,t,e,i,s,r){let a=new Sn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ee;u.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new re([0,2,0,0,2,0],2));let h=new hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ye(u,h),f=new Pa(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,b=null,P=[],y=!1;this.setSize=function(w,I){a.setSize(w,I),o!==null&&o.setSize(w,I),l!==null&&l.setSize(w,I);for(let v=0;v<P.length;v++){let T=P[v];T.setSize&&T.setSize(w,I)}},this.setEffects=function(w){P=w,y=P.length>0&&P[0].isRenderPass===!0;let I=a.width,v=a.height;P.length>0&&o===null&&(o=new Sn(I,v,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(I,v,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&P.some(D=>D.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Fi(I,v),r===!0&&(c.format=ki,c.type=As)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let D=0;D<P.length;D++){let R=P[D];R.setSize&&R.setSize(I,v),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,I){if(g||w.toneMapping===xi&&P.length===0)return!1;if(b=I,I!==null){let v=I.width,T=I.height;(a.width!==v||a.height!==T)&&this.setSize(v,T)}return y===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=xi,!0},this.hasRenderPass=function(){return y},this.end=function(w,I){w.toneMapping=m,g=!0;let v=a,T=o;for(let D=0;D<P.length;D++){let R=P[D];R.enabled!==!1&&(R.render(w,T,v,I),R.needsSwap!==!1&&(v=T,T=T===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,h.defines={},ve.getTransfer(p)===Pe&&(h.defines.SRGB_TRANSFER="");let D=wv[x];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(b),w.render(d,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var op=new _n,lp=new Fi(1,1),cp=new da(1),hp=new oa,up=new Ko,dp=new ua,zf=[],Hf=[],Gf=new Float32Array(16),Vf=new Float32Array(9),Wf=new Float32Array(4);function Rr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function xc(n,t){let e=Hf[t];e===void 0&&(e=new Int32Array(t),Hf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Tv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function Cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function Pv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(je(e,i))return;Wf.set(i),n.uniformMatrix2fv(this.addr,!1,Wf),Ke(e,i)}}function Iv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(je(e,i))return;Vf.set(i),n.uniformMatrix3fv(this.addr,!1,Vf),Ke(e,i)}}function Lv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(je(e,i))return;Gf.set(i),n.uniformMatrix4fv(this.addr,!1,Gf),Ke(e,i)}}function Dv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function Uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function Ov(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function _c(n){return n.version===0&&(n.compareFunction=Yh,n.needsUpdate=!0),n}function Hv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=_c(lp):r=op,e.setTexture2D(t||r,s)}function Gv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||up,s)}function Vv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=_c(cp):r=dp,e.setTextureCube(t||r,s)}function Wv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||hp,s)}function $v(n){switch(n){case 5126:return Tv;case 35664:return Av;case 35665:return Rv;case 35666:return Cv;case 35674:return Pv;case 35675:return Iv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Nv;case 35668:case 35672:return Fv;case 35669:case 35673:return Uv;case 5125:return Ov;case 36294:return Bv;case 36295:return kv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Wv}}function Xv(n,t){n.uniform1fv(this.addr,t)}function qv(n,t){let e=Rr(t,this.size,2);n.uniform2fv(this.addr,e)}function Yv(n,t){let e=Rr(t,this.size,3);n.uniform3fv(this.addr,e)}function Zv(n,t){let e=Rr(t,this.size,4);n.uniform4fv(this.addr,e)}function Jv(n,t){let e=Rr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function jv(n,t){let e=Rr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Kv(n,t){let e=Rr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Qv(n,t){n.uniform1iv(this.addr,t)}function ty(n,t){n.uniform2iv(this.addr,t)}function ey(n,t){n.uniform3iv(this.addr,t)}function ny(n,t){n.uniform4iv(this.addr,t)}function iy(n,t){n.uniform1uiv(this.addr,t)}function sy(n,t){n.uniform2uiv(this.addr,t)}function ry(n,t){n.uniform3uiv(this.addr,t)}function ay(n,t){n.uniform4uiv(this.addr,t)}function oy(n,t,e){let i=this.cache,s=t.length,r=xc(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=_c(lp):a=op;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ly(n,t,e){let i=this.cache,s=t.length,r=xc(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||up,r[a])}function cy(n,t,e){let i=this.cache,s=t.length,r=xc(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=_c(cp):a=dp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function hy(n,t,e){let i=this.cache,s=t.length,r=xc(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hp,r[a])}function uy(n){switch(n){case 5126:return Xv;case 35664:return qv;case 35665:return Yv;case 35666:return Zv;case 35674:return Jv;case 35675:return jv;case 35676:return Kv;case 5124:case 35670:return Qv;case 35667:case 35671:return ty;case 35668:case 35672:return ey;case 35669:case 35673:return ny;case 5125:return iy;case 36294:return sy;case 36295:return ry;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return hy}}var fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$v(e.type)}},pu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uy(e.type)}},mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},uu=/(\w+)(\])?(\[|\.)?/g;function $f(n,t){n.seq.push(t),n.map[t.id]=t}function dy(n,t,e){let i=n.name,s=i.length;for(uu.lastIndex=0;;){let r=uu.exec(i),a=uu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$f(e,c===void 0?new fu(o,n,t):new pu(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new mu(o),$f(e,h)),e=h}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);dy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Xf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var fy=37297,py=0;function my(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var qf=new le;function gy(n){ve._getMatrix(qf,ve.workingColorSpace,n);let t=`mat3( ${qf.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case ra:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Yf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+my(n.getShaderSource(t),o)}else return r}function xy(n,t){let e=gy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _y={[Lh]:"Linear",[Dh]:"Reinhard",[Nh]:"Cineon",[Na]:"ACESFilmic",[Uh]:"AgX",[Oh]:"Neutral",[Fh]:"Custom"};function vy(n,t){let e=_y[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mc=new W;function yy(){ve.getLuminanceCoefficients(mc);let n=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function by(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function My(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Sy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Va(n){return n!==""}function Zf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(n){return n.replace(wy,Ey)}function Ey(n,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gu(e)}var Ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(n){return n.replace(Ty,Ay)}function Ay(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Ry={[Ss]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function Cy(n){return Ry[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Py={[wr]:"ENVMAP_MODE_REFRACTION"};function Iy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Py[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ly={[Ih]:"ENVMAP_BLENDING_MULTIPLY",[ff]:"ENVMAP_BLENDING_MIX",[pf]:"ENVMAP_BLENDING_ADD"};function Dy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ly[n.combine]||"ENVMAP_BLENDING_NONE"}function Ny(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Cy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Iy(e),h=Dy(e),d=by(e),f=My(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Va).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Va).join(`
`),g.length>0&&(g+=`
`)):(x=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),g=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?fe.tonemapping_pars_fragment:"",e.toneMapping!==xi?vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,xy("linearToOutputTexel",e.outputColorSpace),yy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),a=gu(a),a=Zf(a,e),a=Jf(a,e),o=gu(o),o=Zf(o,e),o=Jf(o,e),a=jf(a),o=jf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+x+a,P=m+g+o,y=Xf(s,s.VERTEX_SHADER,b),w=Xf(s,s.FRAGMENT_SHADER,P);s.attachShader(p,y),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function I(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(y)||"",S=s.getShaderInfoLog(w)||"",_=N.trim(),M=B.trim(),C=S.trim(),E=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(E=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,w);else{let F=Yf(s,y,"vertex"),k=Yf(s,w,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+_+`
`+F+`
`+k)}else _!==""?ee("WebGLProgram: Program Info Log:",_):(M===""||C==="")&&(O=!1);O&&(R.diagnostics={runnable:E,programLog:_,vertexShader:{log:M,prefix:x},fragmentShader:{log:C,prefix:g}})}s.deleteShader(y),s.deleteShader(w),v=new Tr(s,p),T=Sy(s,p)}let v;this.getUniforms=function(){return v===void 0&&I(this),v};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,fy)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=py++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var Fy=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new _u(t),e.set(t,i)),i}},_u=class{constructor(t){this.id=Fy++,this.code=t,this.usedTimes=0}};function Uy(n){return n===cs||n===za||n===Ha}function Oy(n,t,e,i,s,r){let a=new hr,o=new xu,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,T,D,R,N,B){let S=R.fog,_=N.geometry,M=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,C=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,E=t.get(v.envMap||M,C),O=d[v.type],F=i.precision;v.precision!==null&&(F=i.getMaxPrecision(v.precision),F!==v.precision&&ee("WebGLProgram.getParameters:",v.precision,"not supported, using",F,"instead."));let k=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,H=k!==void 0?k.length:0,V=0;_.morphAttributes.position!==void 0&&(V=1),_.morphAttributes.normal!==void 0&&(V=2),_.morphAttributes.color!==void 0&&(V=3);let X,U,Y,tt;if(O){let St=vi[O];X=St.vertexShader,U=St.fragmentShader}else{X=v.vertexShader,U=v.fragmentShader;let St=o.getVertexShaderStage(v),ie=o.getFragmentShaderStage(v);o.update(v,St,ie),Y=St.id,tt=ie.id}let ht=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),lt=N.isInstancedMesh===!0,vt=N.isBatchedMesh===!0,_t=!!v.map,j=!!v.matcap,et=!!E,K=et&&E.isPMREMTexture===!0,ft=!!v.aoMap,dt=!!v.lightMap,Tt=!!v.bumpMap&&v.wireframe===!1,Mt=!!v.normalMap,zt=!!v.displacementMap,Bt=!!v.emissiveMap,$t=!!v.metalnessMap,Wt=!!v.roughnessMap,oe=v.anisotropy>0,Z=v.clearcoat>0,Me=v.diffuseRoughness>0,ce=v.dispersion>0,Se=v.retroreflectivity>0,Ft=v.iridescence>0,Ne=v.sheen>0,jt=v.transmission>0,te=oe&&!!v.anisotropyMap,G=Z&&!!v.clearcoatMap,A=Z&&!!v.clearcoatNormalMap,rt=Z&&!!v.clearcoatRoughnessMap,At=Me&&!!v.diffuseRoughnessMap,bt=Ft&&!!v.iridescenceMap,It=Ft&&!!v.iridescenceThicknessMap,Nt=Ne&&!!v.sheenColorMap,pt=Ne&&!!v.sheenRoughnessMap,gt=!!v.specularMap,Dt=!!v.specularColorMap,q=!!v.specularIntensityMap,z=jt&&!!v.transmissionMap,$=jt&&!!v.thicknessMap,ct=!!v.gradientMap,st=!!v.alphaMap,mt=v.alphaTest>0,Et=!!v.alphaHash,Gt=!!v.extensions,yt=xi;v.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(yt=n.toneMapping);let Ct=K?E.isCompressedCubeTexture?E.image[0].mipmaps:E.mipmaps:null,Lt={shaderID:O,shaderType:v.type,shaderName:v.name,vertexShader:X,fragmentShader:U,defines:v.defines,customVertexShaderID:Y,customFragmentShaderID:tt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:F,batching:vt,batchingColor:vt&&N._colorsTexture!==null,instancing:lt,instancingColor:lt&&N.instanceColor!==null,instancingMorph:lt&&N.morphTexture!==null,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:_t,matcap:j,envMap:et,envMapMode:et&&E.mapping,envMapPMREM:K,envMapMaxLod:K?Ct.length-1:null,envMapSize:K?Ct[0].width:null,aoMap:ft,lightMap:dt,bumpMap:Tt,normalMap:Mt,displacementMap:zt,emissiveMap:Bt,normalMapObjectSpace:Mt&&v.normalMapType===xf,normalMapTangentSpace:Mt&&v.normalMapType===dc,packedNormalMap:Mt&&v.normalMapType===dc&&Uy(v.normalMap.format),metalnessMap:$t,roughnessMap:Wt,anisotropy:oe,anisotropyMap:te,clearcoat:Z,clearcoatMap:G,clearcoatNormalMap:A,clearcoatRoughnessMap:rt,diffuseRoughness:Me,diffuseRoughnessMap:At,dispersion:ce,retroreflection:Se,iridescence:Ft,iridescenceMap:bt,iridescenceThicknessMap:It,sheen:Ne,sheenColorMap:Nt,sheenRoughnessMap:pt,specularMap:gt,specularColorMap:Dt,specularIntensityMap:q,transmission:jt,transmissionMap:z,thicknessMap:$,gradientMap:ct,opaque:v.transparent===!1&&v.blending===ls&&v.alphaToCoverage===!1,alphaMap:st,alphaTest:mt,alphaHash:Et,combine:v.combine,mapUv:_t&&f(v.map.channel),aoMapUv:ft&&f(v.aoMap.channel),lightMapUv:dt&&f(v.lightMap.channel),bumpMapUv:Tt&&f(v.bumpMap.channel),normalMapUv:Mt&&f(v.normalMap.channel),displacementMapUv:zt&&f(v.displacementMap.channel),emissiveMapUv:Bt&&f(v.emissiveMap.channel),metalnessMapUv:$t&&f(v.metalnessMap.channel),roughnessMapUv:Wt&&f(v.roughnessMap.channel),anisotropyMapUv:te&&f(v.anisotropyMap.channel),clearcoatMapUv:G&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:bt&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:It&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:pt&&f(v.sheenRoughnessMap.channel),specularMapUv:gt&&f(v.specularMap.channel),specularColorMapUv:Dt&&f(v.specularColorMap.channel),specularIntensityMapUv:q&&f(v.specularIntensityMap.channel),transmissionMapUv:z&&f(v.transmissionMap.channel),thicknessMapUv:$&&f(v.thicknessMap.channel),alphaMapUv:st&&f(v.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(Mt||oe),vertexNormals:!!_.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!_.attributes.uv&&(_t||st),fog:!!S,useFog:v.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||_.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:V,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:B.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:_t&&v.map.isVideoTexture===!0&&ve.getTransfer(v.map.colorSpace)===Pe,decodeVideoTextureEmissive:Bt&&v.emissiveMap.isVideoTexture===!0&&ve.getTransfer(v.emissiveMap.colorSpace)===Pe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===wn,flipSided:v.side===dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Gt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&v.extensions.multiDraw===!0||vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function x(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)T.push(D),T.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(g(T,v),m(T,v),T.push(n.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function g(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function m(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let T=d[v.type],D;if(T){let R=vi[T];D=Cs.clone(R.uniforms)}else D=v.uniforms;return D}function P(v,T){let D=u.get(T);return D!==void 0?++D.usedTimes:(D=new Ny(n,T,v,s),c.push(D),u.set(T,D)),D}function y(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function I(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:P,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:I}}function By(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ky(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Qf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function tp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let b=n[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},n[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=g,b.group=m),t++,b}function l(d,f,p,x,g,m,b){b.reversedDepth===!0&&(g=-g);let P=o(d,f,p,x,g,m);p.transmission>0?i.push(P):p.transparent===!0?s.push(P):e.push(P)}function c(d,f,p,x,g,m){let b=o(d,f,p,x,g,m);p.transmission>0?i.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function u(d,f){e.length>1&&e.sort(d||ky),i.length>1&&i.sort(f||Qf),s.length>1&&s.sort(f||Qf)}function h(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function zy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new tp,n.set(i,[a])):s>=r.length?(a=new tp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Hy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Kt};break;case"SpotLight":e={position:new W,direction:new W,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function Gy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Vy=0;function Wy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $y(n){let t=new Hy,e=Gy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);let s=new W,r=new we,a=new we;function o(c){let u=0,h=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,b=0,P=0,y=0,w=0,I=0,v=0,T=0,D=0,R=0;c.sort(Wy);for(let B=0,S=c.length;B<S;B++){let _=c[B],M=_.color,C=_.intensity,E=_.distance,O=null;if(_.shadow&&_.shadow.map&&(_.shadow.map.texture.format===cs?O=_.shadow.map.texture:O=_.shadow.map.depthTexture||_.shadow.map.texture),_.isAmbientLight)u+=M.r*C,h+=M.g*C,d+=M.b*C;else if(_.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(_.sh.coefficients[F],C);R++}else if(_.isSunLight){let F=t.get(_);if(F.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let k=_.shadow,H=e.get(_);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[p]=H,i.sunShadowMap[p]=O;let V=k.getViewportCount();for(let X=0;X<V;X++)i.sunShadowMatrix[x+X]=k.getMatrix(X),i.sunShadowCascade[x+X]=k._cascadeData[X];x+=V,p++}i.sun[f]=F,f++}else if(_.isDirectionalLight){let F=t.get(_);if(F.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let k=_.shadow,H=e.get(_);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,i.directionalShadow[g]=H,i.directionalShadowMap[g]=O,i.directionalShadowMatrix[g]=_.shadow.matrix,w++}i.directional[g]=F,g++}else if(_.isSpotLight){let F=t.get(_);F.position.setFromMatrixPosition(_.matrixWorld),F.color.copy(M).multiplyScalar(C),F.distance=E,F.coneCos=Math.cos(_.angle),F.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),F.decay=_.decay,i.spot[b]=F;let k=_.shadow;if(_.map&&(i.spotLightMap[T]=_.map,T++,k.updateMatrices(_),_.castShadow&&D++),i.spotLightMatrix[b]=k.matrix,_.castShadow){let H=e.get(_);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,i.spotShadow[b]=H,i.spotShadowMap[b]=O,v++}b++}else if(_.isRectAreaLight){let F=t.get(_);F.color.copy(M).multiplyScalar(C),F.halfWidth.set(_.width*.5,0,0),F.halfHeight.set(0,_.height*.5,0),i.rectArea[P]=F,P++}else if(_.isPointLight){let F=t.get(_);if(F.color.copy(_.color).multiplyScalar(_.intensity),F.distance=_.distance,F.decay=_.decay,_.castShadow){let k=_.shadow,H=e.get(_);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,H.shadowCameraNear=k.camera.near,H.shadowCameraFar=k.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=_.shadow.matrix,I++}i.point[m]=F,m++}else if(_.isHemisphereLight){let F=t.get(_);F.skyColor.copy(_.color).multiplyScalar(C),F.groundColor.copy(_.groundColor).multiplyScalar(C),i.hemi[y]=F,y++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let N=i.hash;(N.sunLength!==f||N.directionalLength!==g||N.pointLength!==m||N.spotLength!==b||N.rectAreaLength!==P||N.hemiLength!==y||N.numSunShadows!==p||N.numDirectionalShadows!==w||N.numPointShadows!==I||N.numSpotShadows!==v||N.numSpotMaps!==T||N.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=b,i.rectArea.length=P,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=I,i.pointShadowMap.length=I,i.pointShadowMatrix.length=I,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+T-D,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=R,N.sunLength=f,N.directionalLength=g,N.pointLength=m,N.spotLength=b,N.rectAreaLength=P,N.hemiLength=y,N.numSunShadows=p,N.numDirectionalShadows=w,N.numPointShadows=I,N.numSpotShadows=v,N.numSpotMaps=T,N.numLightProbes=R,i.version=Vy++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let b=0,P=c.length;b<P;b++){let y=c[b];if(y.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),h++}else if(y.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(y.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function ep(n){let t=new $y(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Xy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ep(n),t.set(s,[o])):r>=a.length?(o=new ep(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yy=`uniform sampler2D shadow_pass;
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
}`,Zy=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Jy=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],np=new we,Ga=new W,du=new W;function jy(n,t,e){let i=new es,s=new wt,r=new wt,a=new Ue,o=new ul,l=new dl,c={},u=e.maxTextureSize,h={[gi]:dn,[dn]:gi,[wn]:wn},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:qy,fragmentShader:Yy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ye(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let m=this.type;this.render=function(I,v,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;this.type===qd&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),B=n.state;B.setBlending(ws),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let S=m!==this.type;S&&v.traverse(function(_){_.material&&(Array.isArray(_.material)?_.material.forEach(M=>M.needsUpdate=!0):_.material.needsUpdate=!0)});for(let _=0,M=I.length;_<M;_++){let C=I[_],E=C.shadow;if(E===void 0){ee("WebGLShadowMap:",C,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let O=E.getFrameExtents();s.multiply(O),r.copy(E.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,E.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,E.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(E.camera._reversedDepth=F,E.map===null||S===!0){if(E.map!==null&&(E.map.depthTexture!==null&&(E.map.depthTexture.dispose(),E.map.depthTexture=null),E.map.dispose()),this.type===Sr){if(C.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new Sn(s.x,s.y,{format:cs,type:zn,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),E.map.texture.name=C.name+".shadowMap",E.map.depthTexture=new Fi(s.x,s.y,si),E.map.depthTexture.name=C.name+".shadowMapDepth",E.map.depthTexture.format=Li,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=sn,E.map.depthTexture.magFilter=sn}else C.isPointLight?(E.map=new Wa(s.x),E.map.depthTexture=new da(s.x,ii)):(E.map=new Sn(s.x,s.y),E.map.depthTexture=new Fi(s.x,s.y,ii)),E.map.depthTexture.name=C.name+".shadowMap",E.map.depthTexture.format=Li,this.type===Ss?(E.map.depthTexture.compareFunction=F?qh:Xh,E.map.depthTexture.minFilter=Mn,E.map.depthTexture.magFilter=Mn):(E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=sn,E.map.depthTexture.magFilter=sn);E.camera.updateProjectionMatrix()}E.map.isWebGLCubeRenderTarget!==!0&&(E.map.width!==s.x||E.map.height!==s.y)&&E.map.setSize(s.x,s.y);let k=E.map.isWebGLCubeRenderTarget?6:E.getViewportCount();C.isPointLight!==!0&&E.updateMatrices(C,T);let H=E.camera.layers.mask&4294967294?E.camera.layers:T.layers;for(let V=0;V<k;V++){let X=E.getCamera(V);if(C.isPointLight){let U=E.camera,Y=E.matrix,tt=C.distance||U.far;tt!==U.far&&(U.far=tt,U.updateProjectionMatrix()),Ga.setFromMatrixPosition(C.matrixWorld),U.position.copy(Ga),du.copy(U.position),du.add(Zy[V]),U.up.copy(Jy[V]),U.lookAt(du),U.updateMatrixWorld(),Y.makeTranslation(-Ga.x,-Ga.y,-Ga.z),np.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),E._frustum.setFromProjectionMatrix(np,U.coordinateSystem,U.reversedDepth)}if(E.map.isWebGLCubeRenderTarget)n.setRenderTarget(E.map,V),n.clear();else{V===0&&(n.setRenderTarget(E.map),n.clear());let U=E.getViewport(V);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),B.viewport(a)}i=E.getFrustum(V),y(v,T,X,C,H,this.type)}E.isPointLightShadow!==!0&&this.type===Sr&&b(E,T),E.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(D,R,N)};function b(I,v){let T=t.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null?I.mapPass=new Sn(s.x,s.y,{format:cs,type:zn}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),d.uniforms.shadow_pass.value=I.map.depthTexture,d.uniforms.resolution.value.set(I.map.width,I.map.height),d.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(v,null,T,d,x,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value.set(I.map.width,I.map.height),f.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(v,null,T,f,x,null)}function P(I,v,T,D){let R=null,N=T.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(N!==void 0)R=N;else if(R=T.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=R.uuid,S=v.uuid,_=c[B];_===void 0&&(_={},c[B]=_);let M=_[S];M===void 0&&(M=R.clone(),_[S]=M,v.addEventListener("dispose",w)),R=M}if(R.visible=v.visible,R.wireframe=v.wireframe,D===Sr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:h[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=n.properties.get(R);B.light=T}return R}function y(I,v,T,D,R,N){if(I.visible===!1)return;if(I.layers.test(R)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&N===Sr)&&(!I.frustumCulled||I.intersectsFrustum(i))){I.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,I.matrixWorld);let _=t.update(I),M=I.material;if(Array.isArray(M)){let C=_.groups;for(let E=0,O=C.length;E<O;E++){let F=C[E],k=M[F.materialIndex];if(k&&k.visible){let H=P(I,k,D,N);I.onBeforeShadow(n,I,v,T,_,H,F),n.renderBufferDirect(T,null,_,H,I,F),I.onAfterShadow(n,I,v,T,_,H,F)}}}else if(M.visible){let C=P(I,M,D,N);I.onBeforeShadow(n,I,v,T,_,C,null),n.renderBufferDirect(T,null,_,C,I,null),I.onAfterShadow(n,I,v,T,_,C,null)}}let S=I.children;for(let _=0,M=S.length;_<M;_++)y(S[_],v,T,D,R,N)}function w(I){I.target.removeEventListener("dispose",w);for(let T in c){let D=c[T],R=I.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function Ky(n,t){function e(){let q=!1,z=new Ue,$=null,ct=new Ue(0,0,0,0);return{setMask:function(st){$!==st&&!q&&(n.colorMask(st,st,st,st),$=st)},setLocked:function(st){q=st},setClear:function(st,mt,Et,Gt,yt){yt===!0&&(st*=Gt,mt*=Gt,Et*=Gt),z.set(st,mt,Et,Gt),ct.equals(z)===!1&&(n.clearColor(st,mt,Et,Gt),ct.copy(z))},reset:function(){q=!1,$=null,ct.set(-1,0,0,0)}}}function i(){let q=!1,z=!1,$=null,ct=null,st=null;return{setReversed:function(mt){if(z!==mt){let Et=t.get("EXT_clip_control");mt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),z=mt;let Gt=st;st=null,this.setClear(Gt)}},getReversed:function(){return z},setTest:function(mt){mt?xt(n.DEPTH_TEST):lt(n.DEPTH_TEST)},setMask:function(mt){$!==mt&&!q&&(n.depthMask(mt),$=mt)},setFunc:function(mt){if(z&&(mt=Af[mt]),ct!==mt){switch(mt){case Ho:n.depthFunc(n.NEVER);break;case Go:n.depthFunc(n.ALWAYS);break;case Vo:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case Wo:n.depthFunc(n.EQUAL);break;case $o:n.depthFunc(n.GEQUAL);break;case Xo:n.depthFunc(n.GREATER);break;case qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=mt}},setLocked:function(mt){q=mt},setClear:function(mt){st!==mt&&(st=mt,z&&(mt=1-mt),n.clearDepth(mt))},reset:function(){q=!1,$=null,ct=null,st=null,z=!1}}}function s(){let q=!1,z=null,$=null,ct=null,st=null,mt=null,Et=null,Gt=null,yt=null;return{setTest:function(Ct){q||(Ct?xt(n.STENCIL_TEST):lt(n.STENCIL_TEST))},setMask:function(Ct){z!==Ct&&!q&&(n.stencilMask(Ct),z=Ct)},setFunc:function(Ct,Lt,St){($!==Ct||ct!==Lt||st!==St)&&(n.stencilFunc(Ct,Lt,St),$=Ct,ct=Lt,st=St)},setOp:function(Ct,Lt,St){(mt!==Ct||Et!==Lt||Gt!==St)&&(n.stencilOp(Ct,Lt,St),mt=Ct,Et=Lt,Gt=St)},setLocked:function(Ct){q=Ct},setClear:function(Ct){yt!==Ct&&(n.clearStencil(Ct),yt=Ct)},reset:function(){q=!1,z=null,$=null,ct=null,st=null,mt=null,Et=null,Gt=null,yt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,P=null,y=null,w=null,I=null,v=null,T=new Kt(0,0,0),D=0,R=!1,N=null,B=null,S=null,_=null,M=null,C=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,O=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),E=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),E=O>=2);let k=null,H={},V=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),U=new Ue().fromArray(V),Y=new Ue().fromArray(X);function tt(q,z,$,ct){let st=new Uint8Array(4),mt=n.createTexture();n.bindTexture(q,mt),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Et=0;Et<$;Et++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(z,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(z+Et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return mt}let ht={};ht[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),ht[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ht[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(n.DEPTH_TEST),a.setFunc(sr),Tt(!1),Mt(Th),xt(n.CULL_FACE),ft(ws);function xt(q){u[q]!==!0&&(n.enable(q),u[q]=!0)}function lt(q){u[q]!==!1&&(n.disable(q),u[q]=!1)}function vt(q,z){return d[q]!==z?(n.bindFramebuffer(q,z),d[q]=z,q===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=z),q===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=z),!0):!1}function _t(q,z){let $=p,ct=!1;if(q){$=f.get(z),$===void 0&&($=[],f.set(z,$));let st=q.textures;if($.length!==st.length||$[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,Et=st.length;mt<Et;mt++)$[mt]=n.COLOR_ATTACHMENT0+mt;$.length=st.length,ct=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,ct=!0);ct&&n.drawBuffers($)}function j(q){return x!==q?(n.useProgram(q),x=q,!0):!1}let et={[Es]:n.FUNC_ADD,[Zd]:n.FUNC_SUBTRACT,[Jd]:n.FUNC_REVERSE_SUBTRACT};et[jd]=n.MIN,et[Kd]=n.MAX;let K={[Qd]:n.ZERO,[tf]:n.ONE,[ef]:n.SRC_COLOR,[Ch]:n.SRC_ALPHA,[lf]:n.SRC_ALPHA_SATURATE,[af]:n.DST_COLOR,[sf]:n.DST_ALPHA,[nf]:n.ONE_MINUS_SRC_COLOR,[Ph]:n.ONE_MINUS_SRC_ALPHA,[of]:n.ONE_MINUS_DST_COLOR,[rf]:n.ONE_MINUS_DST_ALPHA,[cf]:n.CONSTANT_COLOR,[hf]:n.ONE_MINUS_CONSTANT_COLOR,[uf]:n.CONSTANT_ALPHA,[df]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(q,z,$,ct,st,mt,Et,Gt,yt,Ct){if(q===ws){g===!0&&(lt(n.BLEND),g=!1);return}if(g===!1&&(xt(n.BLEND),g=!0),q!==Yd){if(q!==m||Ct!==R){if((b!==Es||w!==Es)&&(n.blendEquation(n.FUNC_ADD),b=Es,w=Es),Ct)switch(q){case ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oi:n.blendFunc(n.ONE,n.ONE);break;case Ah:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:se("WebGLState: Invalid blending: ",q);break}else switch(q){case ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ah:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",q);break}P=null,y=null,I=null,v=null,T.set(0,0,0),D=0,m=q,R=Ct}return}st=st||z,mt=mt||$,Et=Et||ct,(z!==b||st!==w)&&(n.blendEquationSeparate(et[z],et[st]),b=z,w=st),($!==P||ct!==y||mt!==I||Et!==v)&&(n.blendFuncSeparate(K[$],K[ct],K[mt],K[Et]),P=$,y=ct,I=mt,v=Et),(Gt.equals(T)===!1||yt!==D)&&(n.blendColor(Gt.r,Gt.g,Gt.b,yt),T.copy(Gt),D=yt),m=q,R=!1}function dt(q,z){q.side===wn?lt(n.CULL_FACE):xt(n.CULL_FACE);let $=q.side===dn;z&&($=!$),Tt($),q.blending===ls&&q.transparent===!1?ft(ws):ft(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let ct=q.stencilWrite;o.setTest(ct),ct&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Bt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(q){N!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),N=q)}function Mt(q){q!==$d?(xt(n.CULL_FACE),q!==B&&(q===Th?n.cullFace(n.BACK):q===Xd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):lt(n.CULL_FACE),B=q}function zt(q){q!==S&&(E&&n.lineWidth(q),S=q)}function Bt(q,z,$){q?(xt(n.POLYGON_OFFSET_FILL),(_!==z||M!==$)&&(_=z,M=$,a.getReversed()&&(z=-z,$=-$),n.polygonOffset(z,$))):lt(n.POLYGON_OFFSET_FILL)}function $t(q){q?xt(n.SCISSOR_TEST):lt(n.SCISSOR_TEST)}function Wt(q){q===void 0&&(q=n.TEXTURE0+C-1),k!==q&&(n.activeTexture(q),k=q)}function oe(q,z,$){$===void 0&&(k===null?$=n.TEXTURE0+C-1:$=k);let ct=H[$];ct===void 0&&(ct={type:void 0,texture:void 0},H[$]=ct),(ct.type!==q||ct.texture!==z)&&(k!==$&&(n.activeTexture($),k=$),n.bindTexture(q,z||ht[q]),ct.type=q,ct.texture=z)}function Z(){let q=H[k];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Me(){try{n.compressedTexImage2D(...arguments)}catch(q){se("WebGLState:",q)}}function ce(){try{n.compressedTexImage3D(...arguments)}catch(q){se("WebGLState:",q)}}function Se(){try{n.texSubImage2D(...arguments)}catch(q){se("WebGLState:",q)}}function Ft(){try{n.texSubImage3D(...arguments)}catch(q){se("WebGLState:",q)}}function Ne(){try{n.compressedTexSubImage2D(...arguments)}catch(q){se("WebGLState:",q)}}function jt(){try{n.compressedTexSubImage3D(...arguments)}catch(q){se("WebGLState:",q)}}function te(){try{n.texStorage2D(...arguments)}catch(q){se("WebGLState:",q)}}function G(){try{n.texStorage3D(...arguments)}catch(q){se("WebGLState:",q)}}function A(){try{n.texImage2D(...arguments)}catch(q){se("WebGLState:",q)}}function rt(){try{n.texImage3D(...arguments)}catch(q){se("WebGLState:",q)}}function At(q){return h[q]!==void 0?h[q]:n.getParameter(q)}function bt(q,z){h[q]!==z&&(n.pixelStorei(q,z),h[q]=z)}function It(q){U.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),U.copy(q))}function Nt(q){Y.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),Y.copy(q))}function pt(q,z){let $=c.get(z);$===void 0&&($=new WeakMap,c.set(z,$));let ct=$.get(q);ct===void 0&&(ct=n.getUniformBlockIndex(z,q.name),n.uniformBlockBinding(z,ct,ct),$.set(q,ct))}function gt(q,z,$){let st=c.get(z).get(q);l[st]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,st,$),l[st]=$)}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},k=null,H={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,P=null,y=null,w=null,I=null,v=null,T=new Kt(0,0,0),D=0,R=!1,N=null,B=null,S=null,_=null,M=null,U.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:lt,bindFramebuffer:vt,drawBuffers:_t,useProgram:j,setBlending:ft,setMaterial:dt,setFlipSided:Tt,setCullFace:Mt,setLineWidth:zt,setPolygonOffset:Bt,setScissorTest:$t,activeTexture:Wt,bindTexture:oe,unbindTexture:Z,compressedTexImage2D:Me,compressedTexImage3D:ce,texImage2D:A,texImage3D:rt,pixelStorei:bt,getParameter:At,updateUBOMapping:pt,uniformBlockBinding:gt,texStorage2D:te,texStorage3D:G,texSubImage2D:Se,texSubImage3D:Ft,compressedTexSubImage2D:Ne,compressedTexSubImage3D:jt,scissor:It,viewport:Nt,reset:Dt}}function Qy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(G=>p.delete(G)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(G,A){return g?new OffscreenCanvas(G,A):ar("canvas")}function b(G,A,rt){let At=1,bt=te(G);if((bt.width>rt||bt.height>rt)&&(At=rt/Math.max(bt.width,bt.height)),At<1)if(typeof HTMLImageElement!="undefined"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&G instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&G instanceof ImageBitmap||typeof VideoFrame!="undefined"&&G instanceof VideoFrame){let It=Math.floor(At*bt.width),Nt=Math.floor(At*bt.height);d===void 0&&(d=m(It,Nt));let pt=A?m(It,Nt):d;return pt.width=It,pt.height=Nt,pt.getContext("2d").drawImage(G,0,0,It,Nt),ee("WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+It+"x"+Nt+")."),pt}else return"data"in G&&ee("WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),G;return G}function P(G){return G.generateMipmaps}function y(G){n.generateMipmap(G)}function w(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I(G,A,rt,At,bt,It=!1){if(G!==null){if(n[G]!==void 0)return n[G];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Nt;At&&(Nt=t.get("EXT_texture_norm16"),Nt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=A;if(A===n.RED&&(rt===n.FLOAT&&(pt=n.R32F),rt===n.HALF_FLOAT&&(pt=n.R16F),rt===n.UNSIGNED_BYTE&&(pt=n.R8),rt===n.UNSIGNED_SHORT&&Nt&&(pt=Nt.R16_EXT),rt===n.SHORT&&Nt&&(pt=Nt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.R8UI),rt===n.UNSIGNED_SHORT&&(pt=n.R16UI),rt===n.UNSIGNED_INT&&(pt=n.R32UI),rt===n.BYTE&&(pt=n.R8I),rt===n.SHORT&&(pt=n.R16I),rt===n.INT&&(pt=n.R32I)),A===n.RG&&(rt===n.FLOAT&&(pt=n.RG32F),rt===n.HALF_FLOAT&&(pt=n.RG16F),rt===n.UNSIGNED_BYTE&&(pt=n.RG8),rt===n.UNSIGNED_SHORT&&Nt&&(pt=Nt.RG16_EXT),rt===n.SHORT&&Nt&&(pt=Nt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.RG8UI),rt===n.UNSIGNED_SHORT&&(pt=n.RG16UI),rt===n.UNSIGNED_INT&&(pt=n.RG32UI),rt===n.BYTE&&(pt=n.RG8I),rt===n.SHORT&&(pt=n.RG16I),rt===n.INT&&(pt=n.RG32I)),A===n.RGB_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),rt===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),rt===n.UNSIGNED_INT&&(pt=n.RGB32UI),rt===n.BYTE&&(pt=n.RGB8I),rt===n.SHORT&&(pt=n.RGB16I),rt===n.INT&&(pt=n.RGB32I)),A===n.RGBA_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),rt===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),rt===n.UNSIGNED_INT&&(pt=n.RGBA32UI),rt===n.BYTE&&(pt=n.RGBA8I),rt===n.SHORT&&(pt=n.RGBA16I),rt===n.INT&&(pt=n.RGBA32I)),A===n.RGB&&(rt===n.UNSIGNED_SHORT&&Nt&&(pt=Nt.RGB16_EXT),rt===n.SHORT&&Nt&&(pt=Nt.RGB16_SNORM_EXT),rt===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),rt===n.UNSIGNED_INT_10F_11F_11F_REV&&(pt=n.R11F_G11F_B10F)),A===n.RGBA){let gt=It?ra:ve.getTransfer(bt);rt===n.FLOAT&&(pt=n.RGBA32F),rt===n.HALF_FLOAT&&(pt=n.RGBA16F),rt===n.UNSIGNED_BYTE&&(pt=gt===Pe?n.SRGB8_ALPHA8:n.RGBA8),rt===n.UNSIGNED_SHORT&&Nt&&(pt=Nt.RGBA16_EXT),rt===n.SHORT&&Nt&&(pt=Nt.RGBA16_SNORM_EXT),rt===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),rt===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function v(G,A){let rt;return G?A===null||A===ii||A===As?rt=n.DEPTH24_STENCIL8:A===si?rt=n.DEPTH32F_STENCIL8:A===Er&&(rt=n.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ii||A===As?rt=n.DEPTH_COMPONENT24:A===si?rt=n.DEPTH_COMPONENT32F:A===Er&&(rt=n.DEPTH_COMPONENT16),rt}function T(G,A){return P(G)===!0||G.isFramebufferTexture&&G.minFilter!==sn&&G.minFilter!==Mn?Math.log2(Math.max(A.width,A.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?A.mipmaps.length:1}function D(G){let A=new WeakRef(G);i.get(G).__ref=A,p.add(A),x.register(G,A,A)}function R(G){let A=i.get(G).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function N(G){S(G.target)}function B(G){_(G.target)}function S(G){G.removeEventListener("dispose",N),R(G),C(G),G.isVideoTexture&&u.delete(G),G.isHTMLTexture&&h.delete(G)}function _(G){G.removeEventListener("dispose",B),R(G),O(G)}function M(){for(let G of p){let A=G.deref();A!==void 0&&(A.isRenderTarget===!0?_(A):S(A))}p.clear(),h.clear()}function C(G){let A=i.get(G);if(A.__webglInit===void 0)return;let rt=G.source,At=f.get(rt);if(At){let bt=At[A.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&E(G),Object.keys(At).length===0&&f.delete(rt)}i.remove(G)}function E(G){let A=i.get(G);n.deleteTexture(A.__webglTexture);let rt=G.source,At=f.get(rt);delete At[A.__cacheKey],a.memory.textures--}function O(G){let A=i.get(G);A.__depthDisposeCallback&&A.__depthDisposeCallback();let rt=G.depthTexture;if(rt&&rt.renderTarget===G&&S(rt),G.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(A.__webglFramebuffer[bt]))for(let It=0;It<A.__webglFramebuffer[bt].length;It++)n.deleteFramebuffer(A.__webglFramebuffer[bt][It]);else n.deleteFramebuffer(A.__webglFramebuffer[bt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[bt])}else{if(Array.isArray(A.__webglFramebuffer))for(let bt=0;bt<A.__webglFramebuffer.length;bt++)n.deleteFramebuffer(A.__webglFramebuffer[bt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let bt=0;bt<A.__webglColorRenderbuffer.length;bt++)A.__webglColorRenderbuffer[bt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[bt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let At=G.textures;for(let bt=0,It=At.length;bt<It;bt++){let Nt=i.get(At[bt]);Nt.__webglTexture&&(n.deleteTexture(Nt.__webglTexture),a.memory.textures--),i.remove(At[bt])}i.remove(G)}let F=0;function k(){F=0}function H(){return F}function V(G){F=G}function X(){let G=F;return G>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,G}function U(G){let A=[];return A.push(G.wrapS),A.push(G.wrapT),A.push(G.wrapR||0),A.push(G.magFilter),A.push(G.minFilter),A.push(G.anisotropy),A.push(G.internalFormat),A.push(G.format),A.push(G.type),A.push(G.generateMipmaps),A.push(G.mipmapsAutoUpdate),A.push(G.premultiplyAlpha),A.push(G.flipY),A.push(G.unpackAlignment),A.push(G.colorSpace),A.join()}function Y(G,A){let rt=i.get(G);if(G.isVideoTexture&&Ne(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&rt.__version!==G.version){let At=G.image;if(At===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(rt,G,A);return}}else G.isExternalTexture&&(rt.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture,n.TEXTURE0+A)}function tt(G,A){let rt=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&rt.__version!==G.version){dt(rt,G,A);return}else G.isExternalTexture&&(rt.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,rt.__webglTexture,n.TEXTURE0+A)}function ht(G,A){let rt=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&rt.__version!==G.version){dt(rt,G,A);return}e.bindTexture(n.TEXTURE_3D,rt.__webglTexture,n.TEXTURE0+A)}function xt(G,A){let rt=i.get(G);if(G.version>0&&rt.__version!==G.version){Tt(rt,G,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture,n.TEXTURE0+A)}let lt={[Ii]:n.REPEAT,[fi]:n.CLAMP_TO_EDGE,[Yo]:n.MIRRORED_REPEAT},vt={[sn]:n.NEAREST,[mf]:n.NEAREST_MIPMAP_NEAREST,[Fa]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[Cl]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},_t={[vf]:n.NEVER,[Yh]:n.ALWAYS,[yf]:n.LESS,[Xh]:n.LEQUAL,[bf]:n.EQUAL,[qh]:n.GEQUAL,[Mf]:n.GREATER,[Sf]:n.NOTEQUAL};function j(G,A){if(A.type===si&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Mn||A.magFilter===Cl||A.magFilter===Fa||A.magFilter===Bi||A.minFilter===Mn||A.minFilter===Cl||A.minFilter===Fa||A.minFilter===Bi)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,lt[A.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,lt[A.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,lt[A.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,vt[A.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,vt[A.minFilter]),A.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,_t[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===sn||A.minFilter!==Fa&&A.minFilter!==Bi||A.type===si&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(G,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function et(G,A){let rt=!1;G.__webglInit===void 0&&(G.__webglInit=!0,A.addEventListener("dispose",N),D(A));let At=A.source,bt=f.get(At);bt===void 0&&(bt={},f.set(At,bt));let It=U(A);if(It!==G.__cacheKey){bt[It]===void 0&&(bt[It]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,rt=!0),bt[It].usedTimes++;let Nt=bt[G.__cacheKey];Nt!==void 0&&(bt[G.__cacheKey].usedTimes--,Nt.usedTimes===0&&E(A)),G.__cacheKey=It,G.__webglTexture=bt[It].texture}return rt}function K(G,A,rt){return Math.floor(Math.floor(G/rt)/A)}function ft(G,A,rt,At){let It=G.updateRanges;if(It.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,rt,At,A.data);else{It.sort((q,z)=>q.start-z.start);let Nt=0;for(let q=1;q<It.length;q++){let z=It[Nt],$=It[q],ct=z.start+z.count,st=K($.start,A.width,4),mt=K(z.start,A.width,4);$.start<=ct+1&&st===mt&&K($.start+$.count-1,A.width,4)===st?z.count=Math.max(z.count,$.start+$.count-z.start):(++Nt,It[Nt]=$)}It.length=Nt+1;let pt=e.getParameter(n.UNPACK_ROW_LENGTH),gt=e.getParameter(n.UNPACK_SKIP_PIXELS),Dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let q=0,z=It.length;q<z;q++){let $=It[q],ct=Math.floor($.start/4),st=Math.ceil($.count/4),mt=ct%A.width,Et=Math.floor(ct/A.width),Gt=st,yt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(n.TEXTURE_2D,0,mt,Et,Gt,yt,rt,At,A.data)}G.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,pt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function dt(G,A,rt){let At=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(At=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(At=n.TEXTURE_3D);let bt=et(G,A),It=A.source;e.bindTexture(At,G.__webglTexture,n.TEXTURE0+rt);let Nt=i.get(It);if(It.version!==Nt.__version||bt===!0){if(e.activeTexture(n.TEXTURE0+rt),(typeof ImageBitmap!="undefined"&&A.image instanceof ImageBitmap)===!1){let yt=ve.getPrimaries(ve.workingColorSpace),Ct=A.colorSpace===ai?null:ve.getPrimaries(A.colorSpace),Lt=A.colorSpace===ai||yt===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let gt=b(A.image,!1,s.maxTextureSize);gt=jt(A,gt);let Dt=r.convert(A.format,A.colorSpace),q=r.convert(A.type),z=I(A.internalFormat,Dt,q,A.normalized,A.colorSpace,A.isVideoTexture);j(At,A);let $,ct=A.mipmaps,st=A.isVideoTexture!==!0,mt=Nt.__version===void 0||bt===!0,Et=It.dataReady,Gt=T(A,gt);if(A.isDepthTexture)z=v(A.format===ki,A.type),mt&&(st?e.texStorage2D(n.TEXTURE_2D,1,z,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,z,gt.width,gt.height,0,Dt,q,null));else if(A.isDataTexture)if(ct.length>0){st&&mt&&e.texStorage2D(n.TEXTURE_2D,Gt,z,ct[0].width,ct[0].height);for(let yt=0,Ct=ct.length;yt<Ct;yt++)$=ct[yt],st?Et&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,$.width,$.height,Dt,q,$.data):e.texImage2D(n.TEXTURE_2D,yt,z,$.width,$.height,0,Dt,q,$.data);A.generateMipmaps=!1}else st?(mt&&e.texStorage2D(n.TEXTURE_2D,Gt,z,gt.width,gt.height),Et&&ft(A,gt,Dt,q)):e.texImage2D(n.TEXTURE_2D,0,z,gt.width,gt.height,0,Dt,q,gt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){st&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,z,ct[0].width,ct[0].height,gt.depth);for(let yt=0,Ct=ct.length;yt<Ct;yt++)if($=ct[yt],A.format!==ri)if(Dt!==null)if(st){if(Et)if(A.layerUpdates.size>0){let Lt=ru($.width,$.height,A.format,A.type);for(let St of A.layerUpdates){let ie=$.data.subarray(St*Lt/$.data.BYTES_PER_ELEMENT,(St+1)*Lt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,St,$.width,$.height,1,Dt,ie)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,$.width,$.height,gt.depth,Dt,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,z,$.width,$.height,gt.depth,0,$.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,$.width,$.height,gt.depth,Dt,q,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,yt,z,$.width,$.height,gt.depth,0,Dt,q,$.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{st&&mt&&e.texStorage2D(n.TEXTURE_2D,Gt,z,ct[0].width,ct[0].height);for(let yt=0,Ct=ct.length;yt<Ct;yt++)$=ct[yt],A.format!==ri?Dt!==null?st?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,$.width,$.height,Dt,$.data):e.compressedTexImage2D(n.TEXTURE_2D,yt,z,$.width,$.height,0,$.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?Et&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,$.width,$.height,Dt,q,$.data):e.texImage2D(n.TEXTURE_2D,yt,z,$.width,$.height,0,Dt,q,$.data)}else if(A.isDataArrayTexture)if(st){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,z,gt.width,gt.height,gt.depth),Et)if(A.layerUpdates.size>0){let yt=ru(gt.width,gt.height,A.format,A.type);for(let Ct of A.layerUpdates){let Lt=gt.data.subarray(Ct*yt/gt.data.BYTES_PER_ELEMENT,(Ct+1)*yt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ct,gt.width,gt.height,1,Dt,q,Lt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Dt,q,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,z,gt.width,gt.height,gt.depth,0,Dt,q,gt.data);else if(A.isData3DTexture)st?(mt&&e.texStorage3D(n.TEXTURE_3D,Gt,z,gt.width,gt.height,gt.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Dt,q,gt.data)):e.texImage3D(n.TEXTURE_3D,0,z,gt.width,gt.height,gt.depth,0,Dt,q,gt.data);else if(A.isFramebufferTexture){if(mt)if(st)e.texStorage2D(n.TEXTURE_2D,Gt,z,gt.width,gt.height);else{let yt=gt.width,Ct=gt.height;for(let Lt=0;Lt<Gt;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,z,yt,Ct,0,Dt,q,null),yt>>=1,Ct>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let yt=n.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),gt.parentNode!==yt){yt.appendChild(gt),h.add(A),yt.onpaint=Ct=>{let Lt=Ct.changedElements;for(let St of h)Lt.includes(St.image)&&(St.needsUpdate=!0)},yt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,gt);else{let Lt=n.RGBA,St=n.RGBA,ie=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Lt,St,ie,gt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(st&&mt){let yt=te(ct[0]);e.texStorage2D(n.TEXTURE_2D,Gt,z,yt.width,yt.height)}for(let yt=0,Ct=ct.length;yt<Ct;yt++)$=ct[yt],st?Et&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Dt,q,$):e.texImage2D(n.TEXTURE_2D,yt,z,Dt,q,$);A.generateMipmaps=!1}else if(st){if(mt){let yt=te(gt);e.texStorage2D(n.TEXTURE_2D,Gt,z,yt.width,yt.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,q,gt)}else e.texImage2D(n.TEXTURE_2D,0,z,Dt,q,gt);P(A)&&A.mipmapsAutoUpdate===!0&&y(At),Nt.__version=It.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function Tt(G,A,rt){if(A.image.length!==6)return;let At=et(G,A),bt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+rt);let It=i.get(bt);if(bt.version!==It.__version||At===!0){e.activeTexture(n.TEXTURE0+rt);let Nt=ve.getPrimaries(ve.workingColorSpace),pt=A.colorSpace===ai?null:ve.getPrimaries(A.colorSpace),gt=A.colorSpace===ai||Nt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Dt=A.isCompressedTexture||A.image[0].isCompressedTexture,q=A.image[0]&&A.image[0].isDataTexture,z=[];for(let St=0;St<6;St++)!Dt&&!q?z[St]=b(A.image[St],!0,s.maxCubemapSize):z[St]=q?A.image[St].image:A.image[St],z[St]=jt(A,z[St]);let $=z[0],ct=r.convert(A.format,A.colorSpace),st=r.convert(A.type),mt=I(A.internalFormat,ct,st,A.normalized,A.colorSpace),Et=A.isVideoTexture!==!0,Gt=It.__version===void 0||At===!0,yt=bt.dataReady,Ct=T(A,$);j(n.TEXTURE_CUBE_MAP,A);let Lt;if(A.isDepthTexture){if(mt=v(A.format===ki,A.type),Gt)if(Et)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,$.width,$.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,$.width,$.height,0,ct,st,null)}else if(Dt){Et&&Gt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,mt,$.width,$.height);for(let St=0;St<6;St++){Lt=z[St].mipmaps;for(let ie=0;ie<Lt.length;ie++){let ue=Lt[ie];A.format!==ri?ct!==null?Et?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,0,0,ue.width,ue.height,ct,ue.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,mt,ue.width,ue.height,0,ue.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,0,0,ue.width,ue.height,ct,st,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,mt,ue.width,ue.height,0,ct,st,ue.data)}}}else{if(Lt=A.mipmaps,Et&&Gt){Lt.length>0&&Ct++;let St=te(z[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,mt,St.width,St.height)}for(let St=0;St<6;St++)if(q){Et?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,z[St].width,z[St].height,ct,st,z[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,z[St].width,z[St].height,0,ct,st,z[St].data);for(let ie=0;ie<Lt.length;ie++){let Le=Lt[ie].image[St].image;Et?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,0,0,Le.width,Le.height,ct,st,Le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,mt,Le.width,Le.height,0,ct,st,Le.data)}}else{Et?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ct,st,z[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,ct,st,z[St]);for(let ie=0;ie<Lt.length;ie++){let ue=Lt[ie];Et?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,0,0,ct,st,ue.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,mt,ct,st,ue.image[St])}}}P(A)&&A.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),It.__version=bt.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function Mt(G,A,rt,At,bt,It){let Nt=r.convert(rt.format,rt.colorSpace),pt=r.convert(rt.type),gt=I(rt.internalFormat,Nt,pt,rt.normalized,rt.colorSpace),Dt=i.get(A),q=i.get(rt);if(q.__renderTarget=A,!Dt.__hasExternalTextures){let z=Math.max(1,A.width>>It),$=Math.max(1,A.height>>It);bt===n.TEXTURE_3D||bt===n.TEXTURE_2D_ARRAY?e.texImage3D(bt,It,gt,z,$,A.depth,0,Nt,pt,null):e.texImage2D(bt,It,gt,z,$,0,Nt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,G),Ft(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,bt,q.__webglTexture,0,Se(A)):(bt===n.TEXTURE_2D||bt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,At,bt,q.__webglTexture,It),e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(G,A,rt){if(n.bindRenderbuffer(n.RENDERBUFFER,G),A.depthBuffer){let At=A.depthTexture,bt=At&&At.isDepthTexture?At.type:null,It=v(A.stencilBuffer,bt),Nt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ft(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(A),It,A.width,A.height):rt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(A),It,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,It,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,G)}else{let At=A.textures;for(let bt=0;bt<At.length;bt++){let It=At[bt],Nt=r.convert(It.format,It.colorSpace),pt=r.convert(It.type),gt=I(It.internalFormat,Nt,pt,It.normalized,It.colorSpace);Ft(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(A),gt,A.width,A.height):rt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(A),gt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,gt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(G,A,rt){let At=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,G),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let bt=i.get(A.depthTexture);bt.__renderTarget=A;let It=At?A.depthTexture.image[0]:A.depthTexture.image;(!bt.__webglTexture||It.width!==A.width||It.height!==A.height)&&(It.width=A.width,It.height=A.height,A.depthTexture.needsUpdate=!0),At?xt(A.depthTexture,0):Y(A.depthTexture,0);let Nt=bt.__webglTexture,pt=Se(A),gt=At?n.TEXTURE_CUBE_MAP_POSITIVE_X+rt:n.TEXTURE_2D,Dt=A.depthTexture.format===ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Li)Ft(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,gt,Nt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,gt,Nt,0);else if(A.depthTexture.format===ki)Ft(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,gt,Nt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,gt,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(G){let A=i.get(G),rt=G.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==G.depthTexture){let At=G.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),At){let bt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,At.removeEventListener("dispose",bt)};At.addEventListener("dispose",bt),A.__depthDisposeCallback=bt}A.__boundDepthTexture=At}if(G.depthTexture&&!A.__autoAllocateDepthBuffer)if(rt)for(let At=0;At<6;At++)Bt(A.__webglFramebuffer[At],G,At);else G.texture.mipmaps.length>0?Bt(A.__webglFramebuffer[0],G,0):Bt(A.__webglFramebuffer,G,0);else if(rt){A.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[At]),A.__webglDepthbuffer[At]===void 0)A.__webglDepthbuffer[At]=n.createRenderbuffer(),zt(A.__webglDepthbuffer[At],G,!1);else{let bt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=A.__webglDepthbuffer[At];n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,It)}}else if(G.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),zt(A.__webglDepthbuffer,G,!1);else{let bt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,It)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(G,A,rt){let At=i.get(G);A!==void 0&&Mt(At.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),rt!==void 0&&$t(G)}function oe(G){let A=G.texture,rt=i.get(G),At=i.get(A);G.addEventListener("dispose",B),D(G);let bt=G.textures,It=G.isWebGLCubeRenderTarget===!0,Nt=bt.length>1;if(Nt||(At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture()),At.__version=A.version,a.memory.textures++),It){rt.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(A.mipmaps.length>0){rt.__webglFramebuffer[pt]=[];for(let gt=0;gt<A.mipmaps.length;gt++)rt.__webglFramebuffer[pt][gt]=n.createFramebuffer()}else rt.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(A.mipmaps.length>0){rt.__webglFramebuffer=[];for(let pt=0;pt<A.mipmaps.length;pt++)rt.__webglFramebuffer[pt]=n.createFramebuffer()}else rt.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let pt=0,gt=bt.length;pt<gt;pt++){let Dt=i.get(bt[pt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(G.samples>0&&Ft(G)===!1){rt.__webglMultisampledFramebuffer=n.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let pt=0;pt<bt.length;pt++){let gt=bt[pt];rt.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,rt.__webglColorRenderbuffer[pt]);let Dt=r.convert(gt.format,gt.colorSpace),q=r.convert(gt.type),z=I(gt.internalFormat,Dt,q,gt.normalized,gt.colorSpace,G.isXRRenderTarget===!0),$=Se(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,z,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,rt.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(rt.__webglDepthRenderbuffer=n.createRenderbuffer(),zt(rt.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(It){e.bindTexture(n.TEXTURE_CUBE_MAP,At.__webglTexture),j(n.TEXTURE_CUBE_MAP,A);for(let pt=0;pt<6;pt++)if(A.mipmaps.length>0)for(let gt=0;gt<A.mipmaps.length;gt++)Mt(rt.__webglFramebuffer[pt][gt],G,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else Mt(rt.__webglFramebuffer[pt],G,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);P(A)?y(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let pt=0,gt=bt.length;pt<gt;pt++){let Dt=bt[pt],q=i.get(Dt),z=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(z=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(z,q.__webglTexture),j(z,Dt),Mt(rt.__webglFramebuffer,G,Dt,n.COLOR_ATTACHMENT0+pt,z,0),P(Dt)&&y(z)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(pt=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,At.__webglTexture),j(pt,A),A.mipmaps.length>0)for(let gt=0;gt<A.mipmaps.length;gt++)Mt(rt.__webglFramebuffer[gt],G,A,n.COLOR_ATTACHMENT0,pt,gt);else Mt(rt.__webglFramebuffer,G,A,n.COLOR_ATTACHMENT0,pt,0);P(A)?y(pt):A.mipmaps.length>0&&n.texParameteri(pt,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}G.depthBuffer&&$t(G)}function Z(G){let A=G.textures;for(let rt=0,At=A.length;rt<At;rt++){let bt=A[rt];if(P(bt)&&bt.mipmapsAutoUpdate===!0){let It=w(G),Nt=i.get(bt).__webglTexture;e.bindTexture(It,Nt),y(It),e.unbindTexture()}}}let Me=[];function ce(G){if(G.samples>0){if(Ft(G)===!1){let A=G.textures,rt=G.width,At=G.height,bt=n.COLOR_BUFFER_BIT,It=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(G),pt=A.length>1;if(pt)for(let Dt=0;Dt<A.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Dt=0;Dt<A.length;Dt++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(bt|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(bt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let q=i.get(A[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,q,0)}n.blitFramebuffer(0,0,rt,At,0,0,rt,At,bt,n.NEAREST),l===!0&&(Me.length=0,Me.push(n.COLOR_ATTACHMENT0+Dt),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&Me.push(It),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Dt=0;Dt<A.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let q=i.get(A[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,q,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&l){let A=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Se(G){return Math.min(s.maxSamples,G.samples)}function Ft(G){let A=i.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ne(G){let A=a.render.frame;u.get(G)!==A&&(u.set(G,A),G.update())}function jt(G,A){let rt=G.colorSpace,At=G.format,bt=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||rt!==sa&&rt!==ai&&(ve.getTransfer(rt)===Pe?(At!==ri||bt!==Rn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",rt)),A}function te(G){return typeof HTMLImageElement!="undefined"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame!="undefined"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=k,this.getTextureUnits=H,this.setTextureUnits=V,this.setTexture2D=Y,this.setTexture2DArray=tt,this.setTexture3D=ht,this.setTextureCube=xt,this.rebindTextures=Wt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Ft,this.dispose=M}function t1(n,t){function e(i,s=ai){let r,a=ve.getTransfer(s);if(i===Rn)return n.UNSIGNED_BYTE;if(i===Il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kh)return n.BYTE;if(i===zh)return n.SHORT;if(i===Er)return n.UNSIGNED_SHORT;if(i===Pl)return n.INT;if(i===ii)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===Vh)return n.ALPHA;if(i===Wh)return n.RGB;if(i===ri)return n.RGBA;if(i===Li)return n.DEPTH_COMPONENT;if(i===ki)return n.DEPTH_STENCIL;if(i===$h)return n.RED;if(i===Dl)return n.RED_INTEGER;if(i===cs)return n.RG;if(i===Nl)return n.RG_INTEGER;if(i===Fl)return n.RGBA_INTEGER;if(i===Ua||i===Oa||i===Ba||i===ka)if(a===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ul||i===Ol||i===Bl||i===kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===Hl||i===Gl||i===Vl||i===Wl||i===za||i===$l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zl||i===Hl)return a===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vl)return r.COMPRESSED_R11_EAC;if(i===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===za)return r.COMPRESSED_RG11_EAC;if(i===$l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xl||i===ql||i===Yl||i===Zl||i===Jl||i===jl||i===Kl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ql)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ql)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ic)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ac||i===oc||i===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ac)return a===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cc||i===hc||i===Ha||i===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===As?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var e1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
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

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new An({vertexShader:e1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Te(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends ti{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding!="undefined",g=new vu,m={},b=e.getContextAttributes(),P=null,y=null,w=[],I=[],v=new wt,T=null,D=null,R=new un;R.viewport=new Ue;let N=new un;N.viewport=new Ue;let B=[R,N],S=new wl,_=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Y=w[U];return Y===void 0&&(Y=new ur,w[U]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(U){let Y=w[U];return Y===void 0&&(Y=new ur,w[U]=Y),Y.getGripSpace()},this.getHand=function(U){let Y=w[U];return Y===void 0&&(Y=new ur,w[U]=Y),Y.getHandSpace()};function C(U){let Y=I.indexOf(U.inputSource);if(Y===-1)return;let tt=w[Y];tt!==void 0&&(tt.update(U.inputSource,U.frame,c||a),tt.dispatchEvent({type:U.type,data:U.inputSource}))}function E(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",E),s.removeEventListener("inputsourceschange",O);for(let U=0;U<w.length;U++){let Y=I[U];Y!==null&&(I[U]=null,w[U].disconnect(Y))}_=null,M=null,g.reset();for(let U in m)delete m[U];if(t.setRenderTarget(P),f=null,d=null,h=null,s=null,y=null,X.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),D!==null){let U=D.camera;U.fov=D.fov,U.zoom=D.zoom,U.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",E),s.addEventListener("inputsourceschange",O),b.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ht=null,xt=null;b.depth&&(xt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=b.stencil?ki:Li,ht=b.stencil?As:ii);let lt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Sn(d.textureWidth,d.textureHeight,{format:ri,type:Rn,depthTexture:new Fi(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let tt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Sn(f.framebufferWidth,f.framebufferHeight,{format:ri,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),X.setContext(s),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(U){for(let Y=0;Y<U.removed.length;Y++){let tt=U.removed[Y],ht=I.indexOf(tt);ht>=0&&(I[ht]=null,w[ht].disconnect(tt))}for(let Y=0;Y<U.added.length;Y++){let tt=U.added[Y],ht=I.indexOf(tt);if(ht===-1){for(let lt=0;lt<w.length;lt++)if(lt>=I.length){I.push(tt),ht=lt;break}else if(I[lt]===null){I[lt]=tt,ht=lt;break}if(ht===-1)break}let xt=w[ht];xt&&xt.connect(tt)}}function F(U,Y){Y===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(Y.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let Y=U.near,tt=U.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(tt=g.depthFar)),S.near=N.near=R.near=Y,S.far=N.far=R.far=tt,(_!==S.near||M!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),_=S.near,M=S.far),S.layers.mask=U.layers.mask|6,R.layers.mask=S.layers.mask&-5,N.layers.mask=S.layers.mask&-3;let ht=U.parent,xt=S.cameras;F(S,ht);for(let lt=0;lt<xt.length;lt++)F(xt[lt],ht);S.projectionMatrix.copy(R.projectionMatrix),S.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&U.isPerspectiveCamera&&(D={camera:U,fov:U.fov,zoom:U.zoom}),k(U,S,ht)};function k(U,Y,tt){tt===null?U.matrix.copy(Y.matrixWorld):(U.matrix.copy(tt.matrixWorld),U.matrix.invert(),U.matrix.multiply(Y.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(Y.projectionMatrix),U.projectionMatrixInverse.copy(Y.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=lr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)},this.getCameraTexture=function(U){return m[U]};let H=null;function V(U,Y){if(u=Y.getViewerPose(c||a),p=Y,u!==null){let tt=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ht=!1;tt.length!==S.cameras.length&&(S.cameras.length=0,ht=!0);for(let _t=0;_t<tt.length;_t++){let j=tt[_t],et=null;if(f!==null)et=f.getViewport(j);else{let ft=h.getViewSubImage(d,j);et=ft.viewport,_t===0&&(t.setRenderTargetTextures(y,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(y))}let K=B[_t];K===void 0&&(K=new un,K.layers.enable(_t),K.viewport=new Ue,B[_t]=K),K.matrix.fromArray(j.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(j.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(et.x,et.y,et.width,et.height),_t===0&&(S.matrix.copy(K.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ht===!0&&S.cameras.push(K)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let _t=h.getDepthInformation(tt[0]);_t&&_t.isValid&&_t.texture&&g.init(_t,s.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let _t=0;_t<tt.length;_t++){let j=tt[_t].camera;if(j){let et=m[j];et||(et=new fa,m[j]=et);let K=h.getCameraImage(j);et.sourceTexture=K}}}}for(let tt=0;tt<w.length;tt++){let ht=I[tt],xt=w[tt];ht!==null&&xt!==void 0&&xt.update(ht,Y,c||a)}H&&H(U,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),p=null}let X=new ip;X.setAnimationLoop(V),this.setAnimationLoop=function(U){H=U},this.dispose=function(){}}},i1=new we,fp=new le;fp.set(-1,0,0,0,1,0,0,0,1);function s1(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,nu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,P,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,P):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===dn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===dn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),P=b.envMap,y=b.envMapRotation;P&&(g.envMap.value=P,g.envMapRotation.value.setFromMatrix4(i1.makeRotationFromEuler(y)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(fp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,P){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=P*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function r1(n,t,e,i){let s={},r={};function a(b,P){let y=P.program;i.uniformBlockBinding(b,y,s[b.id])}function o(b,P){let y=s[b.id];y===void 0&&(p(b),y=l(b),s[b.id]=y,b.addEventListener("dispose",g));let w=P.program;i.updateUBOMapping(b,w);let I=t.render.frame;r[b.id]!==I&&(c(b),r[b.id]=I)}function l(b){let P=n.createBuffer(),y=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function c(b){let P=s[b.id],y=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let I=0,v=y.length;I<v;I++){let T=y[I];if(Array.isArray(T))for(let D=0,R=T.length;D<R;D++)u(T[D],I,D,w);else u(T,I,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,P,y,w){if(d(b,P,y,w)===!0){let I=b.__offset,v=b.value;if(Array.isArray(v)){let T=0;for(let D=0;D<v.length;D++){let R=v[D],N=x(R,!0);h(R,b.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,I,b.__data)}}function h(b,P,y){typeof b=="number"||typeof b=="boolean"?P[y]=b:b.isMatrix3?(P[y]=b.elements[0],P[y+1]=b.elements[1],P[y+2]=b.elements[2],P[y+3]=0,P[y+4]=b.elements[3],P[y+5]=b.elements[4],P[y+6]=b.elements[5],P[y+7]=0,P[y+8]=b.elements[6],P[y+9]=b.elements[7],P[y+10]=b.elements[8],P[y+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-y),y):b.toArray(P,y)}function d(b,P,y,w){let I=b.value,v=P+"_"+y;if(Array.isArray(I)){w[v]===void 0&&(w[v]=[]);let T=w[v],D=!1;for(let R=0;R<I.length;R++)f(I[R],T,R)===!0&&(D=!0);return D}return f(I,w,v)}function f(b,P,y){if(P[y]===void 0)return typeof b=="number"||typeof b=="boolean"?P[y]=b:ArrayBuffer.isView(b)?P[y]=b.slice():P[y]=b.clone(),!0;{let w=P[y];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return P[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function p(b){let P=b.uniforms,y=0,w=16;for(let v=0,T=P.length;v<T;v++){let D=Array.isArray(P[v])?P[v]:[P[v]];for(let R=0,N=D.length;R<N;R++){let B=D[R],S=Array.isArray(B.value)?B.value:[B.value],_=Array.isArray(P[v])||Array.isArray(B.value),M=y;for(let E=0,O=S.length;E<O;E++){let F=S[E],k=x(F,_),H=y%w,V=H%k.boundary,X=H+V;y+=V,X!==0&&w-X<k.storage&&(y+=w-X),E===0&&(M=y),y+=k.storage}let C=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new C((y-M)/Float32Array.BYTES_PER_ELEMENT),B.__offset=M}}let I=y%w;return I>0&&(y+=w-I),b.__size=y,b.__cache={},this}function x(b,P){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(b){let P=b.target;P.removeEventListener("dispose",g),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var a1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function o1(){return _i===null&&(_i=new Qo(a1,16,16,cs,zn),_i.name="DFG_LUT",_i.minFilter=Mn,_i.magFilter=Mn,_i.wrapS=fi,_i.wrapT=fi,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var gc=class{constructor(t={}){let{canvas:e=wf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Rn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Fl,Nl,Dl]),m=new Set([Rn,ii,Er,As,Il,Ll]),b=new Uint32Array(4),P=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,I=null,v=[],T=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,B=null,S=null,_=null,M=null;this._outputColorSpace=Xe;let C=0,E=0,O=null,F=-1,k=null,H=new Ue,V=new Ue,X=null,U=new Kt(0),Y=0,tt=e.width,ht=e.height,xt=1,lt=null,vt=null,_t=new Ue(0,0,tt,ht),j=new Ue(0,0,tt,ht),et=!1,K=new es,ft=new tl,dt=!1,Tt=!1,Mt=new we,zt=new W,Bt=new Ue,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function oe(){return O===null?xt:1}let Z=i;function Me(L,Q){return e.getContext(L,Q)}let ce,Se,Ft,Ne,jt,te,G,A,rt,At,bt,It,Nt,pt,gt,Dt,q,z,$,ct,st,mt,Et;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tl}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",St,!1),Z===null){let Q="webgl2";if(Z=Me(Q,L),Z===null)throw Me(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(L){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),se("WebGLRenderer: "+L.message),L}function Gt(){ce=new _v(Z),ce.init(),st=new t1(Z,ce),Se=new ov(Z,ce,t,st),Ft=new Ky(Z,ce),Se.reversedDepthBuffer&&d&&Ft.buffers.depth.setReversed(!0),S=Z.createFramebuffer(),_=Z.createFramebuffer(),M=Z.createFramebuffer(),Ne=new bv(Z),jt=new By,te=new Qy(Z,ce,Ft,jt,Se,st,Ne),G=new xv(R),A=new Sg(Z),mt=new rv(Z,A),rt=new vv(Z,A,Ne,mt),At=new Sv(Z,rt,A,mt,Ne),z=new Mv(Z,Se,te),gt=new lv(jt),bt=new Oy(R,G,ce,Se,mt,gt),It=new s1(R,jt),Nt=new zy,pt=new Xy(ce),q=new sv(R,G,Ft,At,p,l),Dt=new jy(R,At,Se),Et=new r1(Z,Ne,Se,Ft),$=new av(Z,ce,Ne),ct=new yv(Z,ce,Ne),Ne.programs=bt.programs,R.capabilities=Se,R.extensions=ce,R.properties=jt,R.renderLists=Nt,R.shadowMap=Dt,R.state=Ft,R.info=Ne}x!==Rn&&(D=new Ev(x,e.width,e.height,o,s,r));let yt=new yu(R,Z);this.xr=yt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let L=ce.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ce.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(L){L!==void 0&&(xt=L,this.setSize(tt,ht,!1))},this.getSize=function(L){return L.set(tt,ht)},this.setSize=function(L,Q,ut=!0){if(yt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=L,ht=Q,e.width=Math.floor(L*xt),e.height=Math.floor(Q*xt),ut===!0&&(e.style.width=L+"px",e.style.height=Q+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,L,Q)},this.getDrawingBufferSize=function(L){return L.set(tt*xt,ht*xt).floor()},this.setDrawingBufferSize=function(L,Q,ut){tt=L,ht=Q,xt=ut,e.width=Math.floor(L*ut),e.height=Math.floor(Q*ut),this.setViewport(0,0,L,Q)},this.setEffects=function(L){if(x===Rn){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let Q=0;Q<L.length;Q++)if(L[Q].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(H)},this.getViewport=function(L){return L.copy(_t)},this.setViewport=function(L,Q,ut,at){L.isVector4?_t.set(L.x,L.y,L.z,L.w):_t.set(L,Q,ut,at),Ft.viewport(H.copy(_t).multiplyScalar(oe()).round())},this.getScissor=function(L){return L.copy(j)},this.setScissor=function(L,Q,ut,at){L.isVector4?j.set(L.x,L.y,L.z,L.w):j.set(L,Q,ut,at),Ft.scissor(V.copy(j).multiplyScalar(oe()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(L){Ft.setScissorTest(et=L)},this.setOpaqueSort=function(L){lt=L},this.setTransparentSort=function(L){vt=L},this.getClearColor=function(L){return L.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(L=!0,Q=!0,ut=!0){let at=0;if(L){let ot=!1;if(O!==null){let Ot=O.texture.format;ot=g.has(Ot)}if(ot){let Ot=O.texture.type,Xt=m.has(Ot),Ut=q.getClearColor(),Ht=q.getClearAlpha(),Jt=Ut.r,he=Ut.g,xe=Ut.b;Xt?(b[0]=Jt,b[1]=he,b[2]=xe,b[3]=Ht,Z.clearBufferuiv(Z.COLOR,0,b)):(P[0]=Jt,P[1]=he,P[2]=xe,P[3]=Ht,Z.clearBufferiv(Z.COLOR,0,P))}else at|=Z.COLOR_BUFFER_BIT}Q&&(at|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(at|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&Z.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),B=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),q.dispose(),Nt.dispose(),pt.dispose(),te.dispose(),jt.dispose(),G.dispose(),At.dispose(),rt.dispose(),mt.dispose(),Et.dispose(),bt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",ln),yt.removeEventListener("sessionend",Ln),Yn.stop()};function Ct(L){L.preventDefault(),aa("WebGLRenderer: Context Lost."),N=!0}function Lt(){aa("WebGLRenderer: Context Restored."),N=!1;let L=Ne.autoReset,Q=Dt.enabled,ut=Dt.autoUpdate,at=Dt.needsUpdate,ot=Dt.type;Gt(),Ne.autoReset=L,Dt.enabled=Q,Dt.autoUpdate=ut,Dt.needsUpdate=at,Dt.type=ot}function St(L){se("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ie(L){let Q=L.target;Q.removeEventListener("dispose",ie),ue(Q)}function ue(L){Le(L),jt.remove(L)}function Le(L){let Q=jt.get(L).programs;Q!==void 0&&(Q.forEach(function(ut){bt.releaseProgram(ut)}),L.isShaderMaterial&&bt.releaseShaderCache(L))}this.renderBufferDirect=function(L,Q,ut,at,ot,Ot){Q===null&&(Q=$t);let Xt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Ut=qm(L,Q,ut,at,ot);Ft.setMaterial(at,Xt);let Ht=ut.index,Jt=1;if(at.wireframe===!0){if(Ht=rt.getWireframeAttribute(ut),Ht===void 0)return;Jt=2}let he=ut.drawRange,xe=ut.attributes.position,qt=he.start*Jt,_e=(he.start+he.count)*Jt;Ot!==null&&(qt=Math.max(qt,Ot.start*Jt),_e=Math.min(_e,(Ot.start+Ot.count)*Jt)),Ht!==null?(qt=Math.max(qt,0),_e=Math.min(_e,Ht.count)):xe!=null&&(qt=Math.max(qt,0),_e=Math.min(_e,xe.count));let Ye=_e-qt;if(Ye<0||Ye===1/0)return;mt.setup(ot,at,Ut,ut,Ht);let Oe,Fe=$;if(Ht!==null&&(Oe=A.get(Ht),Fe=ct,Fe.setIndex(Oe)),ot.isMesh)at.wireframe===!0?(Ft.setLineWidth(at.wireframeLinewidth*oe()),Fe.setMode(Z.LINES)):Fe.setMode(Z.TRIANGLES);else if(ot.isLine){let pn=at.linewidth;pn===void 0&&(pn=1),Ft.setLineWidth(pn*oe()),ot.isLineSegments?Fe.setMode(Z.LINES):ot.isLineLoop?Fe.setMode(Z.LINE_LOOP):Fe.setMode(Z.LINE_STRIP)}else ot.isPoints?Fe.setMode(Z.POINTS):ot.isSprite&&Fe.setMode(Z.TRIANGLES);if(ot.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Fe.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let pn=ot._multiDrawStarts,Yt=ot._multiDrawCounts,yn=ot._multiDrawCount,Ae=Ht?A.get(Ht).bytesPerElement:1,ds=jt.get(at).currentProgram.getUniforms();for(let mn=0;mn<yn;mn++)ds.setValue(Z,"_gl_DrawID",mn),Fe.render(pn[mn]/Ae,Yt[mn])}else if(ot.isInstancedMesh)Fe.renderInstances(qt,Ye,ot.count);else if(ut.isInstancedBufferGeometry){let pn=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Yt=Math.min(ut.instanceCount,pn);Fe.renderInstances(qt,Ye,Yt)}else Fe.render(qt,Ye)};function me(L,Q,ut,at){B!==null&&L.isNodeMaterial&&B.setObject(at,L),dt===!0&&gt.setState(L,ut,!1),L.transparent===!0&&L.side===wn&&L.forceSinglePass===!1?(L.side=dn,L.needsUpdate=!0,Gr(L,Q,at),L.side=gi,L.needsUpdate=!0,Gr(L,Q,at),L.side=wn):Gr(L,Q,at)}this.compile=function(L,Q,ut=null){ut===null&&(ut=L),B!==null&&B.renderStart(L,Q,ut),I=pt.get(ut),I.init(Q),T.push(I),ut.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Q.layers)&&(I.pushLight(ot),ot.castShadow&&I.pushShadow(ot))}),L!==ut&&L.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Q.layers)&&(I.pushLight(ot),ot.castShadow&&I.pushShadow(ot))}),I.setupLights(),B!==null&&B.updateLights(I.state.lightsArray),Tt=this.localClippingEnabled,dt=gt.init(this.clippingPlanes,Tt),dt===!0&&gt.setGlobalState(this.clippingPlanes,Q),B!==null&&Dt.render(I.state.shadowsArray,ut,Q);let at=new Set;return L.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Ot=ot.material;if(Ot)if(Array.isArray(Ot))for(let Xt=0;Xt<Ot.length;Xt++){let Ut=Ot[Xt];me(Ut,ut,Q,ot),at.add(Ut)}else me(Ot,ut,Q,ot),at.add(Ot)}),I=T.pop(),B!==null&&B.renderEnd(),at},this.compileAsync=function(L,Q,ut=null){let at=this.compile(L,Q,ut);return new Promise(ot=>{function Ot(){if(at.forEach(function(Xt){let Ht=jt.get(Xt).currentProgram;(Ht===void 0||Ht.isReady())&&at.delete(Xt)}),at.size===0){ot(L);return}setTimeout(Ot,10)}ce.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let ze=null;function tn(L){ze&&ze(L)}function ln(){Yn.stop()}function Ln(){Yn.start()}let Yn=new ip;Yn.setAnimationLoop(tn),typeof self!="undefined"&&Yn.setContext(self),this.setAnimationLoop=function(L){ze=L,yt.setAnimationLoop(L),L===null?Yn.stop():Yn.start()},yt.addEventListener("sessionstart",ln),yt.addEventListener("sessionend",Ln),this.render=function(L,Q){if(Q!==void 0&&Q.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(L,Q);let ut=yt.enabled===!0&&yt.isPresenting===!0,at=D!==null&&(O===null||ut)&&D.begin(R,O);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(Q),Q=yt.getCamera()),L.isScene===!0&&L.onBeforeRender(R,L,Q,O),I=pt.get(L,T.length),I.init(Q),I.state.textureUnits=te.getTextureUnits(),T.push(I),Mt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?ft.setFromArrayCamera(Q):K.setFromProjectionMatrix(Mt,Wn,Q.reversedDepth),Tt=this.localClippingEnabled,dt=gt.init(this.clippingPlanes,Tt),w=Nt.get(L,v.length),w.init(),v.push(w),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Xt=R.xr.getDepthSensingMesh();Xt!==null&&Zn(Xt,Q,-1/0,R.sortObjects)}Zn(L,Q,0,R.sortObjects),w.finish(),B!==null&&B.updateLights(I.state.lightsArray),R.sortObjects===!0&&w.sort(lt,vt),Wt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Wt&&q.addToRenderList(w,L),this.info.autoReset===!0&&this.info.reset(),dt===!0&&gt.beginShadows();let ot=I.state.shadowsArray;if(Dt.render(ot,L,Q),dt===!0&&gt.endShadows(),(at&&D.hasRenderPass())===!1){let Xt=w.opaque,Ut=w.transmissive;if(I.setupLights(),Q.isArrayCamera){let Ht=Q.cameras;if(Ut.length>0)for(let Jt=0,he=Ht.length;Jt<he;Jt++){let xe=Ht[Jt];Ku(Xt,Ut,L,xe)}Wt&&q.render(L);for(let Jt=0,he=Ht.length;Jt<he;Jt++){let xe=Ht[Jt];ju(w,L,xe,xe.viewport)}}else Ut.length>0&&Ku(Xt,Ut,L,Q),Wt&&q.render(L),ju(w,L,Q)}O!==null&&E===0&&(te.updateMultisampleRenderTarget(O),te.updateRenderTargetMipmap(O)),at&&D.end(R),L.isScene===!0&&L.onAfterRender(R,L,Q),mt.resetDefaultState(),F=-1,k=null,T.pop(),T.length>0?(I=T[T.length-1],te.setTextureUnits(I.state.textureUnits),dt===!0&&gt.setGlobalState(R.clippingPlanes,I.state.camera)):I=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,B!==null&&B.renderEnd()};function Zn(L,Q,ut,at){if(L.visible===!1)return;if(L.layers.test(Q.layers)){if(L.isGroup)ut=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Q);else if(L.isLight)I.pushLight(L),L.castShadow&&I.pushShadow(L);else if(L.isSprite){let Xt=Q.isArrayCamera?ft:K;if(!L.frustumCulled||L.intersectsFrustum(Xt)){at&&Bt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Mt);let Ut=At.update(L),Ht=L.material;Ht.visible&&w.push(L,Ut,Ht,ut,Bt.z,null,Q)}}else if(L.isMesh||L.isLine||L.isPoints){let Xt=Q.isArrayCamera?ft:K;if(!L.frustumCulled||L.intersectsFrustum(Xt)){let Ut=At.update(L),Ht=L.material;if(at&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Bt.copy(L.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Bt.copy(Ut.boundingSphere.center)),Bt.applyMatrix4(L.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ht)){let Jt=Ut.groups;for(let he=0,xe=Jt.length;he<xe;he++){let qt=Jt[he],_e=Ht[qt.materialIndex];_e&&_e.visible&&w.push(L,Ut,_e,ut,Bt.z,qt,Q)}}else Ht.visible&&w.push(L,Ut,Ht,ut,Bt.z,null,Q)}}}let Ot=L.children;for(let Xt=0,Ut=Ot.length;Xt<Ut;Xt++)Zn(Ot[Xt],Q,ut,at)}function ju(L,Q,ut,at){let{opaque:ot,transmissive:Ot,transparent:Xt}=L;I.setupLightsView(ut),dt===!0&&gt.setGlobalState(R.clippingPlanes,ut),at&&Ft.viewport(H.copy(at)),ot.length>0&&lo(ot,Q,ut),Ot.length>0&&lo(Ot,Q,ut),Xt.length>0&&lo(Xt,Q,ut),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function Ku(L,Q,ut,at){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[at.id]===void 0){let qt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[at.id]=new Sn(1,1,{generateMipmaps:!0,type:qt?zn:Rn,minFilter:Bi,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Ot=I.state.transmissionRenderTarget[at.id],Xt=at.viewport||H;Ot.setSize(Xt.z*R.transmissionResolutionScale,Xt.w*R.transmissionResolutionScale);let Ut=R.getRenderTarget(),Ht=R.getActiveCubeFace(),Jt=R.getActiveMipmapLevel();R.setRenderTarget(Ot),R.getClearColor(U),Y=R.getClearAlpha(),Y<1&&R.setClearColor(16777215,.5),R.clear(),Wt&&q.render(ut);let he=R.toneMapping;R.toneMapping=xi;let xe=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),I.setupLightsView(at),dt===!0&&gt.setGlobalState(R.clippingPlanes,at),lo(L,ut,at),te.updateMultisampleRenderTarget(Ot),te.updateRenderTargetMipmap(Ot),ce.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let _e=0,Ye=Q.length;_e<Ye;_e++){let Oe=Q[_e],{object:Fe,geometry:pn,material:Yt,group:yn}=Oe;if(Yt.side===wn&&Fe.layers.test(at.layers)){let Ae=Yt.side;Yt.side=dn,Yt.needsUpdate=!0,Qu(Fe,ut,at,pn,Yt,yn),Yt.side=Ae,Yt.needsUpdate=!0,qt=!0}}qt===!0&&(te.updateMultisampleRenderTarget(Ot),te.updateRenderTargetMipmap(Ot))}R.setRenderTarget(Ut,Ht,Jt),R.setClearColor(U,Y),xe!==void 0&&(at.viewport=xe),R.toneMapping=he}function lo(L,Q,ut){let at=Q.isScene===!0?Q.overrideMaterial:null;for(let ot=0,Ot=L.length;ot<Ot;ot++){let Xt=L[ot],{object:Ut,geometry:Ht,group:Jt}=Xt,he=Xt.material;he.allowOverride===!0&&at!==null&&(he=at),Ut.layers.test(ut.layers)&&Qu(Ut,Q,ut,Ht,he,Jt)}}function Qu(L,Q,ut,at,ot,Ot){B!==null&&ot.isNodeMaterial&&B.setObject(L,ot),L.onBeforeRender(R,Q,ut,at,ot,Ot),L.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ot.onBeforeRender(R,Q,ut,at,L,Ot),ot.transparent===!0&&ot.side===wn&&ot.forceSinglePass===!1?(ot.side=dn,ot.needsUpdate=!0,R.renderBufferDirect(ut,Q,at,ot,L,Ot),ot.side=gi,ot.needsUpdate=!0,R.renderBufferDirect(ut,Q,at,ot,L,Ot),ot.side=wn):R.renderBufferDirect(ut,Q,at,ot,L,Ot),L.onAfterRender(R,Q,ut,at,ot,Ot)}function td(L){let Q=0;for(let ut of L)ut.texture!==null&&Q++;return Q}function Gr(L,Q,ut){Q.isScene!==!0&&(Q=$t);let at=jt.get(L),ot=I.state.lights,Ot=I.state.shadowsArray,Xt=ot.state.version,Ut=bt.getParameters(L,ot.state,Ot,Q,ut,I.state.lightProbeGridArray),Ht=bt.getProgramCacheKey(Ut),Jt=at.programs;at.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?Q.environment:null,at.fog=Q.fog;let he=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;at.envMap=G.get(L.envMap||at.environment,he),at.envMapRotation=at.environment!==null&&L.envMap===null?Q.environmentRotation:L.envMapRotation,Jt===void 0&&(L.addEventListener("dispose",ie),Jt=new Map,at.programs=Jt,at.programVariants=new Map);let xe=Jt.get(Ht);if(xe!==void 0){if(at.currentProgram===xe&&at.lightsStateVersion===Xt)return nd(L,Ut),xe}else Ut.uniforms=bt.getUniforms(L),B!==null&&L.isNodeMaterial&&B.build(L,ut,Ut),L.onBeforeCompile(Ut,R),xe=bt.acquireProgram(Ut,Ht),Jt.set(Ht,xe),at.uniforms=Ut.uniforms;let qt=at.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(qt.clippingPlanes=gt.uniform),nd(L,Ut),at.needsLights=Zm(L),at.lightsStateVersion=Xt,at.needsLights&&(qt.ambientLightColor.value=ot.state.ambient,qt.lightProbe.value=ot.state.probe,qt.sunLights.value=ot.state.sun,qt.sunLightShadows.value=ot.state.sunShadow,qt.directionalLights.value=ot.state.directional,qt.directionalLightShadows.value=ot.state.directionalShadow,qt.spotLights.value=ot.state.spot,qt.spotLightShadows.value=ot.state.spotShadow,qt.rectAreaLights.value=ot.state.rectArea,qt.ltc_1.value=ot.state.rectAreaLTC1,qt.ltc_2.value=ot.state.rectAreaLTC2,qt.pointLights.value=ot.state.point,qt.pointLightShadows.value=ot.state.pointShadow,qt.hemisphereLights.value=ot.state.hemi,qt.sunShadowMatrix.value=ot.state.sunShadowMatrix,qt.sunShadowCascade.value=ot.state.sunShadowCascade,qt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,qt.spotLightMatrix.value=ot.state.spotLightMatrix,qt.spotLightMap.value=ot.state.spotLightMap,qt.pointShadowMatrix.value=ot.state.pointShadowMatrix),at.numLightProbeGrids=td(I.state.lightProbeGridArray),at.currentProgram=xe,at.uniformsList=null,xe}function Xm(L,Q,ut,at,ot){let Ot=jt.get(L),Xt=Ot.currentProgram.id+","+at+","+ot,Ut=Ot.programVariants.get(Xt);return Ut===void 0?(Ut=Gr(L,Q,ut),Ot.programVariants.set(Xt,Ut)):(Ot.currentProgram=Ut,Ot.uniformsList=null,Ot.outputColorSpace=at,Ot.toneMapping=ot),Ut}function ed(L){if(L.uniformsList===null){let Q=L.currentProgram.getUniforms();L.uniformsList=Tr.seqWithValue(Q.seq,L.uniforms)}return L.uniformsList}function nd(L,Q){let ut=jt.get(L);ut.outputColorSpace=Q.outputColorSpace,ut.batching=Q.batching,ut.batchingColor=Q.batchingColor,ut.instancing=Q.instancing,ut.instancingColor=Q.instancingColor,ut.instancingMorph=Q.instancingMorph,ut.skinning=Q.skinning,ut.morphTargets=Q.morphTargets,ut.morphNormals=Q.morphNormals,ut.morphColors=Q.morphColors,ut.morphTargetsCount=Q.morphTargetsCount,ut.numClippingPlanes=Q.numClippingPlanes,ut.numIntersection=Q.numClipIntersection,ut.vertexAlphas=Q.vertexAlphas,ut.vertexTangents=Q.vertexTangents,ut.toneMapping=Q.toneMapping}function qm(L,Q,ut,at,ot){Q.isScene!==!0&&(Q=$t),te.resetTextureUnits();let Ot=Q.fog,Xt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?Q.environment:null,Ut=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ve.workingColorSpace,Ht=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Jt=G.get(at.envMap||Xt,Ht),he=at.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,xe=!!ut.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),qt=!!ut.morphAttributes.position,_e=!!ut.morphAttributes.normal,Ye=!!ut.morphAttributes.color,Oe=xi;at.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Oe=R.toneMapping);let Fe=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,pn=Fe!==void 0?Fe.length:0,Yt=jt.get(at),yn=I.state.lights;if(dt===!0&&(Tt===!0||L!==k)){let Ge=L===k&&at.id===F;gt.setState(at,L,Ge)}let Ae=!1,ds=!1;at.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==yn.state.version||ot.isBatchedMesh&&Yt.batching===!1||!ot.isBatchedMesh&&Yt.batching===!0||ot.isBatchedMesh&&Yt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Yt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Yt.instancing===!1||!ot.isInstancedMesh&&Yt.instancing===!0||ot.isSkinnedMesh&&Yt.skinning===!1||!ot.isSkinnedMesh&&Yt.skinning===!0||ot.isInstancedMesh&&Yt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Yt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Yt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Yt.instancingMorph===!1&&ot.morphTexture!==null||Yt.envMap!==Jt||at.fog===!0&&Yt.fog!==Ot||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==gt.numPlanes||Yt.numIntersection!==gt.numIntersection)||Yt.vertexAlphas!==he||Yt.vertexTangents!==xe||Yt.morphTargets!==qt||Yt.morphNormals!==_e||Yt.morphColors!==Ye||Yt.morphTargetsCount!==pn||Yt.numLightProbeGrids!==td(I.state.lightProbeGridArray)?Ae=!0:(Yt.outputColorSpace!==Ut||Yt.toneMapping!==Oe)&&(ds=!0):(Ae=!0,Yt.__version=at.version);let mn=Yt.currentProgram;(Ae===!0||ds===!0)&&(mn=ds===!0?Xm(at,Q,ot,Ut,Oe):Gr(at,Q,ot),B&&at.isNodeMaterial&&B.onUpdateProgram(at,mn,Yt));let co=!1,Yi=!1,fs=!1,be=mn.getUniforms(),cn=Yt.uniforms;if(Ft.useProgram(mn.program)&&(co=!0,Yi=!0,fs=!0),at.id!==F&&(F=at.id,Yi=!0),co||k!==L){Ft.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),be.setValue(Z,"projectionMatrix",L.projectionMatrix),be.setValue(Z,"viewMatrix",L.matrixWorldInverse);let en=be.map.cameraPosition;en!==void 0&&en.setValue(Z,zt.setFromMatrixPosition(L.matrixWorld)),Se.logarithmicDepthBuffer&&be.setValue(Z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&be.setValue(Z,"isOrthographic",L.isOrthographicCamera===!0),k!==L&&(k=L,Yi=!0,fs=!0)}if(Yt.needsLights&&(yn.state.sunShadowMap.length>0&&be.setValue(Z,"sunShadowMap",yn.state.sunShadowMap,te),yn.state.directionalShadowMap.length>0&&be.setValue(Z,"directionalShadowMap",yn.state.directionalShadowMap,te),yn.state.spotShadowMap.length>0&&be.setValue(Z,"spotShadowMap",yn.state.spotShadowMap,te),yn.state.pointShadowMap.length>0&&be.setValue(Z,"pointShadowMap",yn.state.pointShadowMap,te)),ot.isSkinnedMesh){be.setOptional(Z,ot,"bindMatrix"),be.setOptional(Z,ot,"bindMatrixInverse");let Ge=ot.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),be.setValue(Z,"boneTexture",Ge.boneTexture,te))}ot.isBatchedMesh&&(be.setOptional(Z,ot,"batchingTexture"),be.setValue(Z,"batchingTexture",ot._matricesTexture,te),be.setOptional(Z,ot,"batchingIdTexture"),be.setValue(Z,"batchingIdTexture",ot._indirectTexture,te),be.setOptional(Z,ot,"batchingColorTexture"),ot._colorsTexture!==null&&be.setValue(Z,"batchingColorTexture",ot._colorsTexture,te));let Jn=ut.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&z.update(ot,ut,mn),(Yi||Yt.receiveShadow!==ot.receiveShadow)&&(Yt.receiveShadow=ot.receiveShadow,be.setValue(Z,"receiveShadow",ot.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&Q.environment!==null&&(cn.envMapIntensity.value=Q.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=o1()),Yi){if(be.setValue(Z,"toneMappingExposure",R.toneMappingExposure),Yt.needsLights&&Ym(cn,fs),Ot&&at.fog===!0&&It.refreshFogUniforms(cn,Ot),It.refreshMaterialUniforms(cn,at,xt,ht,I.state.transmissionRenderTarget[L.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let Ge=y,en=0;for(let Si of I.state.lightProbeGridArray)Si.texture!==null&&(Ge.textures[en]=Si.texture,Ge.min[en]=Si.boundingBox.min,Ge.max[en]=Si.boundingBox.max,Ge.resolution[en]=Si.resolution,en++);for(let Si in Ge)Ge[Si].length=en;cn.probesSH.value=Ge.textures,cn.probesMin.value=Ge.min,cn.probesMax.value=Ge.max,cn.probesResolution.value=Ge.resolution}Tr.upload(Z,ed(Yt),cn,te)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Tr.upload(Z,ed(Yt),cn,te),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&be.setValue(Z,"center",ot.center),be.setValue(Z,"modelViewMatrix",ot.modelViewMatrix),be.setValue(Z,"normalMatrix",ot.normalMatrix),be.setValue(Z,"modelMatrix",ot.matrixWorld),at.uniformsGroups!==void 0){let Ge=at.uniformsGroups;for(let en=0,Si=Ge.length;en<Si;en++){let sd=Ge[en];Et.update(sd,mn),Et.bind(sd,mn)}}return mn}function Ym(L,Q){L.ambientLightColor.needsUpdate=Q,L.lightProbe.needsUpdate=Q,L.sunLights.needsUpdate=Q,L.sunLightShadows.needsUpdate=Q,L.directionalLights.needsUpdate=Q,L.directionalLightShadows.needsUpdate=Q,L.pointLights.needsUpdate=Q,L.pointLightShadows.needsUpdate=Q,L.spotLights.needsUpdate=Q,L.spotLightShadows.needsUpdate=Q,L.rectAreaLights.needsUpdate=Q,L.hemisphereLights.needsUpdate=Q}function Zm(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(L,Q,ut){let at=jt.get(L);at.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),jt.get(L.texture).__webglTexture=Q,jt.get(L.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ut,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Q){let ut=jt.get(L);ut.__webglFramebuffer=Q,ut.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(L,Q=0,ut=0){O=L,C=Q,E=ut;let at=null,ot=!1,Ot=!1;if(L){let Ut=jt.get(L);if(Ut.__useDefaultFramebuffer!==void 0){Ft.bindFramebuffer(Z.FRAMEBUFFER,Ut.__webglFramebuffer),H.copy(L.viewport),V.copy(L.scissor),X=L.scissorTest,Ft.viewport(H),Ft.scissor(V),Ft.setScissorTest(X),F=-1;return}else if(Ut.__webglFramebuffer===void 0)te.setupRenderTarget(L);else if(Ut.__hasExternalTextures)te.rebindTextures(L,jt.get(L.texture).__webglTexture,jt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let he=L.depthTexture;if(Ut.__boundDepthTexture!==he){if(he!==null&&jt.has(he)&&(L.width!==he.image.width||L.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(L)}}let Ht=L.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Ot=!0);let Jt=jt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Jt[Q])?at=Jt[Q][ut]:at=Jt[Q],ot=!0):L.samples>0&&te.useMultisampledRTT(L)===!1?at=jt.get(L).__webglMultisampledFramebuffer:Array.isArray(Jt)?at=Jt[ut]:at=Jt,H.copy(L.viewport),V.copy(L.scissor),X=L.scissorTest}else H.copy(_t).multiplyScalar(xt).floor(),V.copy(j).multiplyScalar(xt).floor(),X=et;if(ut!==0&&(at=S),Ft.bindFramebuffer(Z.FRAMEBUFFER,at)&&Ft.drawBuffers(L,at),Ft.viewport(H),Ft.scissor(V),Ft.setScissorTest(X),ot){let Ut=jt.get(L.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ut.__webglTexture,ut)}else if(Ot){let Ut=Q;for(let Ht=0;Ht<L.textures.length;Ht++){let Jt=jt.get(L.textures[Ht]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ht,Jt.__webglTexture,ut,Ut)}}else if(L!==null&&ut!==0){let Ut=jt.get(L.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ut.__webglTexture,ut)}F=-1};function id(L){let Q=jt.get(L);return(Q.__readFormat!==L.format||Q.__readType!==L.type)&&(Q.__readFormat=L.format,Q.__readType=L.type,Q.__formatReadable=Se.textureFormatReadable(L.format),Q.__typeReadable=Se.textureTypeReadable(L.type)),Q}this.readRenderTargetPixels=function(L,Q,ut,at,ot,Ot,Xt,Ut=0){if(!(L&&L.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=jt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ht=Ht[Xt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){Ft.bindFramebuffer(Z.FRAMEBUFFER,Ht);try{let Jt=L.textures[Ut],he=Jt.format,xe=Jt.type;L.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ut);let qt=id(Jt);if(qt.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=L.width-at&&ut>=0&&ut<=L.height-ot&&Z.readPixels(Q,ut,at,ot,st.convert(he),st.convert(xe),Ot)}finally{let Jt=O!==null?jt.get(O).__webglFramebuffer:null;Ft.bindFramebuffer(Z.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(L,Q,ut,at,ot,Ot,Xt,Ut=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=jt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ht=Ht[Xt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(Q>=0&&Q<=L.width-at&&ut>=0&&ut<=L.height-ot){Ft.bindFramebuffer(Z.FRAMEBUFFER,Ht);let Jt=L.textures[Ut],he=Jt.format,xe=Jt.type;L.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ut);let qt=id(Jt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,_e),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ot.byteLength,Z.STREAM_READ),Z.readPixels(Q,ut,at,ot,st.convert(he),st.convert(xe),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Ye=O!==null?jt.get(O).__webglFramebuffer:null;Ft.bindFramebuffer(Z.FRAMEBUFFER,Ye);let Oe=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Tf(Z,Oe,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,_e),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ot),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(_e),Z.deleteSync(Oe),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Q=null,ut=0){let at=Math.pow(2,-ut),ot=Math.floor(L.image.width*at),Ot=Math.floor(L.image.height*at),Xt=Q!==null?Q.x:0,Ut=Q!==null?Q.y:0;te.setTexture2D(L,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ut,0,0,Xt,Ut,ot,Ot),Ft.unbindTexture()},this.copyTextureToTexture=function(L,Q,ut=null,at=null,ot=0,Ot=0){let Xt,Ut,Ht,Jt,he,xe,qt,_e,Ye,Oe=L.isCompressedTexture?L.mipmaps[Ot]:L.image;if(ut!==null)Xt=ut.max.x-ut.min.x,Ut=ut.max.y-ut.min.y,Ht=ut.isBox3?ut.max.z-ut.min.z:1,Jt=ut.min.x,he=ut.min.y,xe=ut.isBox3?ut.min.z:0;else{let be=Math.pow(2,-ot);Xt=Math.floor(Oe.width*be),Ut=Math.floor(Oe.height*be),L.isDataArrayTexture?Ht=Oe.depth:L.isData3DTexture?Ht=Math.floor(Oe.depth*be):Ht=1,Jt=0,he=0,xe=0}at!==null?(qt=at.x,_e=at.y,Ye=at.z):(qt=0,_e=0,Ye=0);let Fe=st.convert(Q.format),pn=st.convert(Q.type),Yt;Q.isData3DTexture?(te.setTexture3D(Q,0),Yt=Z.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(te.setTexture2DArray(Q,0),Yt=Z.TEXTURE_2D_ARRAY):(te.setTexture2D(Q,0),Yt=Z.TEXTURE_2D),Ft.activeTexture(Z.TEXTURE0),Ft.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,Q.flipY),Ft.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),Ft.pixelStorei(Z.UNPACK_ALIGNMENT,Q.unpackAlignment);let yn=Ft.getParameter(Z.UNPACK_ROW_LENGTH),Ae=Ft.getParameter(Z.UNPACK_IMAGE_HEIGHT),ds=Ft.getParameter(Z.UNPACK_SKIP_PIXELS),mn=Ft.getParameter(Z.UNPACK_SKIP_ROWS),co=Ft.getParameter(Z.UNPACK_SKIP_IMAGES);Ft.pixelStorei(Z.UNPACK_ROW_LENGTH,Oe.width),Ft.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Oe.height),Ft.pixelStorei(Z.UNPACK_SKIP_PIXELS,Jt),Ft.pixelStorei(Z.UNPACK_SKIP_ROWS,he),Ft.pixelStorei(Z.UNPACK_SKIP_IMAGES,xe);let Yi=L.isDataArrayTexture||L.isData3DTexture,fs=Q.isDataArrayTexture||Q.isData3DTexture;if(L.isDepthTexture){let be=jt.get(L),cn=jt.get(Q),Jn=jt.get(be.__renderTarget),Ge=jt.get(cn.__renderTarget);Ft.bindFramebuffer(Z.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Ft.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let en=0;en<Ht;en++)Yi&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,jt.get(L).__webglTexture,ot,xe+en),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,jt.get(Q).__webglTexture,Ot,Ye+en)),Z.blitFramebuffer(Jt,he,Jt+Xt,he+Ut,qt,_e,qt+Xt,_e+Ut,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ft.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ot!==0||L.isRenderTargetTexture||jt.has(L)){let be=jt.get(L),cn=jt.get(Q);Ft.bindFramebuffer(Z.READ_FRAMEBUFFER,_),Ft.bindFramebuffer(Z.DRAW_FRAMEBUFFER,M);for(let Jn=0;Jn<Ht;Jn++)Yi?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,be.__webglTexture,ot,xe+Jn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,be.__webglTexture,ot),fs?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,cn.__webglTexture,Ot,Ye+Jn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,cn.__webglTexture,Ot),ot!==0?Z.blitFramebuffer(Jt,he,Jt+Xt,he+Ut,qt,_e,qt+Xt,_e+Ut,Z.COLOR_BUFFER_BIT,Z.NEAREST):fs?Z.copyTexSubImage3D(Yt,Ot,qt,_e,Ye+Jn,Jt,he,Xt,Ut):Z.copyTexSubImage2D(Yt,Ot,qt,_e,Jt,he,Xt,Ut);Ft.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else fs?L.isDataTexture||L.isData3DTexture?Z.texSubImage3D(Yt,Ot,qt,_e,Ye,Xt,Ut,Ht,Fe,pn,Oe.data):Q.isCompressedArrayTexture?Z.compressedTexSubImage3D(Yt,Ot,qt,_e,Ye,Xt,Ut,Ht,Fe,Oe.data):Z.texSubImage3D(Yt,Ot,qt,_e,Ye,Xt,Ut,Ht,Fe,pn,Oe):L.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ot,qt,_e,Xt,Ut,Fe,pn,Oe.data):L.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ot,qt,_e,Oe.width,Oe.height,Fe,Oe.data):Z.texSubImage2D(Z.TEXTURE_2D,Ot,qt,_e,Xt,Ut,Fe,pn,Oe);Ft.pixelStorei(Z.UNPACK_ROW_LENGTH,yn),Ft.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ae),Ft.pixelStorei(Z.UNPACK_SKIP_PIXELS,ds),Ft.pixelStorei(Z.UNPACK_SKIP_ROWS,mn),Ft.pixelStorei(Z.UNPACK_SKIP_IMAGES,co),Ot===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&Z.generateMipmap(Yt),Ft.unbindTexture()},this.initRenderTarget=function(L){jt.get(L).__webglFramebuffer===void 0&&te.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?te.setTextureCube(L,0):L.isData3DTexture?te.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?te.setTexture2DArray(L,0):te.setTexture2D(L,0),Ft.unbindTexture()},this.resetState=function(){C=0,E=0,O=null,Ft.reset(),mt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var an={none:{en:"Empty",ko:"\uBE44\uC6C0",w:0,kw:0,crew:0,len:0,h:0},gun127:{en:"Main gun, 127 mm class",ko:"\uC8FC\uD3EC 127 mm\uAE09",w:38,kw:60,crew:4,len:9,h:2,kind:"gun",cal:127},gun76:{en:"Gun, 76 mm class",ko:"\uD568\uD3EC 76 mm\uAE09",w:8,kw:30,crew:3,len:6,h:1.6,kind:"gun",cal:76},gun57:{en:"Gun, 57 mm class",ko:"\uD568\uD3EC 57 mm\uAE09",w:7,kw:25,crew:2,len:5,h:1.4,kind:"gun",cal:57},gun40:{en:"Gun, 40 mm class",ko:"\uD568\uD3EC 40 mm\uAE09",w:3.5,kw:12,crew:2,len:4,h:1.1,kind:"gun",cal:40},rws30:{en:"Remote weapon station, 30 mm",ko:"\uC6D0\uACA9 \uBB34\uC7A5, 30 mm",w:1.5,kw:6,crew:1,len:2.5,h:.8,kind:"rws"},rws12:{en:"Remote weapon station, 12.7 mm",ko:"\uC6D0\uACA9 \uBB34\uC7A5, 12.7 mm",w:.4,kw:2,crew:0,len:1.5,h:.5,kind:"rws",small:!0},ciws:{en:"Close-in weapon system",ko:"\uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30",w:6,kw:40,crew:1,len:4,h:1.6,kind:"ciws"},ram:{en:"Short-range SAM launcher",ko:"\uB2E8\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C \uBC1C\uC0AC\uB300",w:6,kw:20,crew:1,len:4,h:1.5,kind:"sam"},vls16:{en:"Vertical launcher, 16 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 16\uC140",w:45,kw:40,crew:2,len:6,h:-1.5,kind:"vls",cells:16},vls32:{en:"Vertical launcher, 32 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 32\uC140",w:90,kw:70,crew:3,len:10,h:-1.5,kind:"vls",cells:32},vls64:{en:"Vertical launcher, 64 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 64\uC140",w:180,kw:120,crew:4,len:18,h:-1.5,kind:"vls",cells:64},vls48:{en:"Vertical launcher, 48 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 48\uC140",w:135,kw:95,crew:3,len:14,h:-1.5,kind:"vls",cells:48},vls80:{en:"Vertical launcher, 80 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 80\uC140",w:225,kw:150,crew:5,len:22,h:-1.5,kind:"vls",cells:80},ssm4:{en:"Anti-ship missiles, 4 canisters",ko:"\uB300\uD568 \uBBF8\uC0AC\uC77C 4\uBC1C",w:7,kw:8,crew:0,len:6,h:1.2,kind:"ssm",n:4},ssm8:{en:"Anti-ship missiles, 8 canisters",ko:"\uB300\uD568 \uBBF8\uC0AC\uC77C 8\uBC1C",w:14,kw:12,crew:1,len:7,h:1.2,kind:"ssm",n:8},radar2d:{en:"Rotating search radar",ko:"\uD68C\uC804\uC2DD \uD0D0\uC0C9 \uB808\uC774\uB354",w:4,kw:60,crew:2,len:0,h:1.2,kind:"radar"},aesa:{en:"Fixed 4-face AESA radar",ko:"\uACE0\uC815\uC2DD 4\uBA74 AESA \uB808\uC774\uB354",w:28,kw:650,crew:6,len:0,h:2.5,kind:"aesa"},spy:{en:"4 radar faces on the deckhouse + tripod mast",ko:"\uC0C1\uBD80\uAD6C\uC870 4\uBA74 \uB808\uC774\uB354 + \uC0BC\uAC01 \uB9C8\uC2A4\uD2B8",w:60,kw:900,crew:12,len:0,h:1.5,kind:"spy"},navrad:{en:"Navigation radar only",ko:"\uD56D\uD574 \uB808\uC774\uB354\uB9CC",w:.4,kw:4,crew:0,len:0,h:.6,kind:"nav",small:!0},eoir:{en:"Electro-optical director",ko:"\uC804\uC790\uAD11\uD559 \uCD94\uC801 \uC7A5\uBE44",w:.6,kw:3,crew:1,len:1.5,h:.6,kind:"eoir",small:!0},sonarH:{en:"Hull-mounted sonar",ko:"\uC120\uCCB4 \uACE0\uC815 \uC18C\uB098",w:22,kw:110,crew:3,len:0,h:0,kind:"sonar"},sonarT:{en:"Towed array sonar",ko:"\uC608\uC778 \uC18C\uB098",w:26,kw:90,crew:3,len:6,h:.8,kind:"towed"},sonarHT:{en:"Hull + towed sonar",ko:"\uC120\uCCB4 + \uC608\uC778 \uC18C\uB098",w:48,kw:200,crew:5,len:6,h:.5,kind:"sonarboth"},heli:{en:"Helicopter deck + hangar",ko:"\uD5EC\uAE30 \uAC11\uD310 + \uACA9\uB0A9\uACE0",w:130,kw:80,crew:18,len:34,h:3,kind:"heli"},helideck:{en:"Helicopter deck only",ko:"\uD5EC\uAE30 \uAC11\uD310\uB9CC",w:40,kw:20,crew:4,len:20,h:.5,kind:"helideck"},uav:{en:"UAV deck + small hangar",ko:"\uBB34\uC778\uAE30 \uAC11\uD310 + \uC18C\uD615 \uACA9\uB0A9\uACE0",w:25,kw:25,crew:4,len:14,h:1.8,kind:"uav"},rhib:{en:"Boats (RHIB) \xD72",ko:"\uACE0\uC18D \uB2E8\uC815 \xD72",w:7,kw:10,crew:0,len:9,h:2,kind:"rhib"},tt3:{en:"Torpedo tubes \xD72 triple",ko:"\uC5B4\uB8B0 \uBC1C\uC0AC\uAD00 3\uC5F0\uC7A5 \xD72",w:5,kw:6,crew:1,len:3,h:.8,kind:"tt"},decoy:{en:"Decoy launchers \xD74",ko:"\uAE30\uB9CC\uCCB4 \uBC1C\uC0AC\uB300 \xD74",w:2,kw:3,crew:0,len:2,h:.5,kind:"decoy"},bay:{en:"Mission bay (2 containers)",ko:"\uC784\uBB34 \uBAA8\uB4C8 \uACF5\uAC04 (\uCEE8\uD14C\uC774\uB108 2\uAC1C)",w:40,kw:50,crew:4,len:14,h:1.3,kind:"bay"}},Is=[{id:"A",en:"Fore deck (A)",ko:"\uC55E\uAC11\uD310 (A)",opts:["none","gun127","gun76","gun57","gun40","rws30","rws12","ram","vls16","vls32"]},{id:"B",en:"Raised deck before bridge (B)",ko:"\uD568\uAD50 \uC55E \uC0C1\uAC11\uD310 (B)",opts:["none","vls16","vls32","vls48","vls64","ciws","ram","gun40","rws30","ssm4","ssm8"]},{id:"BR",en:"Bridge roof",ko:"\uD568\uAD50 \uC9C0\uBD95",opts:["none","eoir","ciws","rws30","rws12"]},{id:"M",en:"Mast",ko:"\uB9C8\uC2A4\uD2B8",opts:["navrad","radar2d","aesa","spy"]},{id:"M1",en:"Midships, forward",ko:"\uC911\uC559\uBD80 \uC55E",opts:["none","ssm4","ssm8","vls16","vls32","ciws","ram","bay"]},{id:"M2",en:"Midships, aft",ko:"\uC911\uC559\uBD80 \uB4A4",opts:["none","ssm4","ssm8","vls16","vls32","vls64","vls80","ram","bay"]},{id:"SD",en:"Ship sides",ko:"\uC120\uCE21",opts:["none","rhib","tt3","decoy"],multi:!0},{id:"H",en:"Hangar roof",ko:"\uACA9\uB0A9\uACE0 \uC9C0\uBD95",opts:["none","ciws","ram","gun40","rws30"]},{id:"AF",en:"Aft deck",ko:"\uB4B7\uAC11\uD310",opts:["none","heli","helideck","uav","bay","gun76","gun57","rws30","vls16"]},{id:"SN",en:"Sonar",ko:"\uC18C\uB098",opts:["none","sonarH","sonarT","sonarHT"]}],Cr={codad:{en:"Diesel (CODAD)",ko:"\uB514\uC824 (CODAD)",tPerMW:14,sfc:205,eta:.62},codag:{en:"Diesel + gas turbine (CODAG)",ko:"\uB514\uC824 + \uAC00\uC2A4\uD130\uBE48 (CODAG)",tPerMW:9,sfc:215,eta:.62},cogag:{en:"Gas turbines (COGAG)",ko:"\uAC00\uC2A4\uD130\uBE48 (COGAG)",tPerMW:7,sfc:260,eta:.62},iep:{en:"Integrated electric",ko:"\uD1B5\uD569 \uC804\uAE30 \uCD94\uC9C4",tPerMW:13,sfc:210,eta:.6},jet:{en:"Diesel + waterjets",ko:"\uB514\uC824 + \uC6CC\uD130\uC81C\uD2B8",tPerMW:10,sfc:210,eta:.62},steam:{en:"Steam turbines (oil-fired)",ko:"\uC99D\uAE30 \uD130\uBE48 (\uC911\uC720)",tPerMW:22,sfc:330,eta:.62},nuclear:{en:"Nuclear steam turbines",ko:"\uC6D0\uC790\uB825 \uC99D\uAE30 \uD130\uBE48",tPerMW:55,sfc:0,eta:.62}},pp={mono:{en:"Monohull",ko:"\uB2E8\uB3D9\uC120"},cat:{en:"Catamaran",ko:"\uC30D\uB3D9\uC120"},tri:{en:"Trimaran",ko:"\uC0BC\uB3D9\uC120"}},bu={haze:{en:"Haze grey",ko:"\uD5E4\uC774\uC988 \uADF8\uB808\uC774",hull:"#8e979f",deck:"#5b636b"},dark:{en:"Dark grey",ko:"\uB2E4\uD06C \uADF8\uB808\uC774",hull:"#5f676e",deck:"#3d4349"},blue:{en:"Blue grey",ko:"\uBE14\uB8E8 \uADF8\uB808\uC774",hull:"#71808f",deck:"#4a5561"},light:{en:"Light grey",ko:"\uB77C\uC774\uD2B8 \uADF8\uB808\uC774",hull:"#b5bcc2",deck:"#6b737a"},black:{en:"Stealth black",ko:"\uC2A4\uD154\uC2A4 \uBE14\uB799",hull:"#2f3439",deck:"#25292d"}},Ls={usv:{en:"Unmanned surface vessel",ko:"\uBB34\uC778 \uC218\uC0C1\uC815",hull:"mono",L:16,B:4.4,D:2.3,vmax:35,vcr:15,range:600,prop:"jet",crewless:!0,paint:"dark",eq:{A:"rws12",BR:"eoir",M:"navrad",SD:[]}},patrol:{en:"Coastal patrol boat",ko:"\uC5F0\uC548 \uACBD\uBE44\uC815",hull:"mono",L:45,B:8,D:4.6,vmax:30,vcr:15,range:1500,prop:"jet",paint:"haze",eq:{A:"gun40",BR:"eoir",M:"radar2d",M2:"rws12",SD:["rhib"]}},corvette:{en:"Corvette",ko:"\uCD08\uACC4\uD568",hull:"mono",L:90,B:12,D:7.4,vmax:28,vcr:15,range:4e3,prop:"codad",paint:"haze",eq:{A:"gun76",B:"ram",BR:"eoir",M:"radar2d",M1:"ssm8",SD:["rhib","tt3","decoy"],AF:"uav",SN:"sonarH"}},frigate:{en:"Frigate",ko:"\uD638\uC704\uD568",hull:"mono",L:130,B:16,D:10,vmax:28,vcr:16,range:4500,prop:"codag",paint:"haze",eq:{A:"gun127",B:"vls16",BR:"eoir",M:"aesa",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}},destroyer:{en:"Destroyer",ko:"\uAD6C\uCD95\uD568",hull:"mono",L:165,B:20,D:12.5,vmax:30,vcr:18,range:6e3,prop:"cogag",paint:"blue",eq:{A:"gun127",B:"vls64",BR:"ciws",M:"aesa",M1:"ssm8",M2:"vls32",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}},trimaran:{en:"Littoral trimaran",ko:"\uC5F0\uC548 \uC804\uD22C \uC0BC\uB3D9\uC120",hull:"tri",L:120,B:30,D:9,vmax:40,vcr:18,range:3500,prop:"jet",paint:"light",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"bay",H:"ram",AF:"heli",SD:["rhib","decoy"]}},cat:{en:"Fast attack catamaran",ko:"\uACE0\uC18D \uC30D\uB3D9 \uBBF8\uC0AC\uC77C\uC815",hull:"cat",L:40,B:12,D:4.5,vmax:38,vcr:18,range:1200,prop:"jet",paint:"black",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"ssm4",SD:["decoy"]}}};var fn=[.1,.22,.36,.5,.64,.78,.9],yc=fn.length,$n=(n,t,e)=>Math.max(t,Math.min(e,n)),l1=.42,c1=.96,Xn={Cp:[.52,.74],Cm:[.62,.94],lcb:[-6,2],cwp:[0,.86],wT:[.3,.98],tT:[0,.6],iE:[0,30],rake:[0,2.5],sheer:[0,.5],flare:[0,.6],fore:[.04,.3],bump:[-.7,1.5]};function Ir(n,t){let e={Cp:.62,Cm:.8,lcb:-2,cwp:0,iE:0,wT:.72,tT:.22,rake:.9,sheer:.16,flare:.22,fore:.12};return t<50&&(e={...e,Cp:.66,Cm:.76,lcb:-4,wT:.84,tT:.42,rake:.7,sheer:.12,flare:.15,fore:.16}),n==="cat"&&(e={...e,Cp:.64,Cm:.74,lcb:-3,wT:.7,tT:.36}),n==="tri"&&(e={...e,Cp:.6,Cm:.76,lcb:-2.5,wT:.62,tT:.28,rake:.4}),e.sac=new Array(yc).fill(0),e.wl=new Array(yc).fill(0),e.lock=!0,e}function xp(n){let t=[[.18,.54],[.25,.56],[.3,.59],[.35,.615],[.4,.635],[.45,.645],[.5,.65],[.8,.65]],e=t[t.length-1][1];for(let s=1;s<t.length;s++)if(n<=t[s][0]){let[r,a]=t[s-1],[o,l]=t[s];e=a+(l-a)*$n((n-r)/(o-r),0,1);break}let i=$n(-(n-.2)*12,-5,.5);return{Cp:Math.round(e*1e3)/1e3,lcb:Math.round(i*10)/10}}var h1=1;function u1(n,t,e,i,s,r,a){let o=i*s*n*t*e,l=n*(1-i+.06*i*a/(4*i-1)),c=Math.exp(-Math.pow(n/t,.80856)*Math.pow(1-r,.30484)*Math.pow(Math.max(.01,1-i-.0225*a),.6367)*Math.pow(l/t,.34574)*Math.pow(100*o/(n*n*n),.16302));return $n(1+89*c,4,30)}var d1=n=>$n((n-.62)*2.2,0,.26),Xa=(n,t)=>n<=0?1:n>=1?0:Math.pow(Math.cos(Math.PI/2*n),2*t),f1=.14;function qa(n){return!n||!n.some(t=>t)?null:t=>{let e=0;for(let i=0;i<yc;i++)if(n[i]){let s=(t-fn[i])/f1;e+=n[i]*Math.exp(-s*s)}return e*(1-Math.exp(-((t/.07)**2)))}}var vc=.03,p1=n=>n<=1-vc?n:n>=1+vc?1:n-(n-(1-vc))**2/(4*vc),m1=(n,t,e)=>(n>e-.03&&(n=n>=e+.03?e:n-(n-(e-.03))**2/(4*.03)),n<t+.03&&(n=n<=t-.03?t:n+(t+.03-n)**2/(4*.03)),n),Pr=.5,bc=.8,_p=n=>n<=0?0:n>=1?1:n*n*(3-2*n),mp=(n,t)=>1-Math.pow(1-n,t/(1-t)),gp=(n,t)=>{if(t>=.5){let e=(t-.5)*6;return e*n*(2-n)+(1-e)*n}return Math.pow(n,1/t-1)},g1=n=>n>=.5?1-(n-.5)*6:1/n-1;function Mu(n,t){if(n<=0)return 0;if(n>=1)return 1;if(t>=bc)return mp(n,t);if(t<=Pr)return gp(n,t);let e=_p((t-Pr)/(bc-Pr));return e*mp(n,t)+(1-e)*gp(n,t)}function x1(n){if(n>=bc)return 0;let t=g1(n);return n<=Pr?t:(1-_p((n-Pr)/(bc-Pr)))*t}function _1(n){let t=n.F,e=n.L,i=n.D,s=$n(n.Td,.05*i,.95*i),r=t.sheer,a=t.rake,o=i*(1+r),l=Math.max(.6*e,e-a*(o-s)),c=l,u=t.Cm,h=d1(t.Cp),d=.5-h/2,f=.5+h/2,p=Math.min(.5,h+.1),x=.5-p/2,g=.5+p/2,m=t.wT,b=t.tT,P=$n(b*m,0,.9),y=t.sac||[],w=t.wl||[],I=1-a*s/c,v=Math.min(1-t.fore,I-.02),T=v-2*I+1,D=2*(I-v),R=lt=>{if(lt<=v)return 1;if(lt>=1)return 0;let vt;return Math.abs(T)<1e-9?vt=(lt-v)/D:vt=(-D+Math.sqrt(Math.max(0,D*D-4*T*(v-lt))))/(2*T),1-vt*vt},N=null,B=null,S=(lt,vt,_t)=>lt>=d&&lt<=f?1:lt>f?Xa((lt-f)/(1-f),vt):P+(1-P)*Xa((d-lt)/d,_t),_=t.iE>0?t.iE:u1(c,n.b,s,t.Cp,u,t.cwp>0?t.cwp:.74,t.lcb),M=$n(Math.tan(_*Math.PI/180)*(1-g)*c/(n.b/2*(Math.PI/2)),0,1),C=(lt,vt,_t)=>{if(lt>=x&&lt<=g)return 1;if(lt>g){let j=(lt-g)/(1-g);return(1-M)*Xa(j,Math.max(.5,vt))+M*Xa(j,.5)}return m+(1-m)*Xa((x-lt)/x,_t)};function E(lt,vt){let _t=Math.max(0,C(lt,vt.qf,vt.qa)*(B?1+B(lt):1)/(vt.nW||1)),j=Math.max(0,S(lt,vt.pf,vt.pa)*(N?1+N(lt):1)/(vt.nA||1));if(_t<1e-5||j<1e-6)return{a:0,w:_t,t:lt>.5?R(lt):0,sg:.5};let et;if(lt<=.5?et=p1(j/_t):et=R(lt),et<1e-5)return{a:0,w:_t,t:et,sg:.5};let K=m1(j*u/(_t*et),l1,c1);return{a:K*_t*et/u,w:_t,t:et,sg:K}}let O=160;function F(lt){let vt=0,_t=0,j=0;for(let et=0;et<=O;et++){let K=et/O,ft=et===0||et===O?1:et%2?4:2,dt=E(K,lt);vt+=ft*dt.a,_t+=ft*dt.a*K,j+=ft*dt.w}return vt/=3*O,_t/=3*O,j/=3*O,{Cp:vt,lcb:(_t/Math.max(1e-9,vt)-.5)*100,Cwp:j}}let k={Cp:t.Cp,lcb:t.lcb,Cwp:t.cwp>0?t.cwp:null},H=lt=>{if(lt.nA=1,lt.nW=1,!N&&!B)return lt;let vt=0,_t=0;for(let j=0;j<=120;j++){let et=j/120;N&&(vt=Math.max(vt,S(et,lt.pf,lt.pa)*(1+N(et)))),B&&(_t=Math.max(_t,C(et,lt.qf,lt.qa)*(1+B(et))))}return lt.nA=Math.max(1,vt),lt.nW=Math.max(1,_t),lt},V=lt=>{let vt={pf:lt?lt.pf:1,pa:lt?lt.pa:1,k:lt?lt.k:.6};vt.qf=vt.k*vt.pf,vt.qa=vt.k*vt.pa;let _t=(et,K,ft)=>{let dt=H({pf:et,pa:K,k:ft,qf:ft*et,qa:ft*K});return Object.assign(dt,F(dt))},j=()=>{if(k.Cwp==null){vt.k=h1;return}let et=Math.log(.05),K=Math.log(4);for(let ft=0;ft<28;ft++){let dt=(et+K)/2;_t(vt.pf,vt.pa,Math.exp(dt)).Cwp>k.Cwp?et=dt:K=dt}vt.k=Math.exp((et+K)/2)};for(let et=0;et<5;et++){j();let K=[Math.log(vt.pf),Math.log(vt.pa)];for(let ft=0;ft<12;ft++){let dt=_t(Math.exp(K[0]),Math.exp(K[1]),vt.k),Tt=[dt.Cp-k.Cp,(dt.lcb-k.lcb)/100];if(Math.abs(Tt[0])<2e-5&&Math.abs(Tt[1])<2e-5)break;let Mt=.001,zt=_t(Math.exp(K[0]+Mt),Math.exp(K[1]),vt.k),Bt=_t(Math.exp(K[0]),Math.exp(K[1]+Mt),vt.k),$t=[[(zt.Cp-dt.Cp)/Mt,(Bt.Cp-dt.Cp)/Mt],[(zt.lcb-dt.lcb)/100/Mt,(Bt.lcb-dt.lcb)/100/Mt]],Wt=$t[0][0]*$t[1][1]-$t[0][1]*$t[1][0];if(Math.abs(Wt)<1e-12)break;let oe=($t[1][1]*Tt[0]-$t[0][1]*Tt[1])/Wt,Z=(-$t[1][0]*Tt[0]+$t[0][0]*Tt[1])/Wt,Me=Math.max(Math.abs(oe),Math.abs(Z));Me>.6&&(oe*=.6/Me,Z*=.6/Me),K=[$n(K[0]-oe,Math.log(.25),Math.log(6)),$n(K[1]-Z,Math.log(.25),Math.log(6))]}vt.pf=Math.exp(K[0]),vt.pa=Math.exp(K[1])}return j(),vt.qf=vt.k*vt.pf,vt.qa=vt.k*vt.pa,H(vt)},X=V(),U=y.some(lt=>lt),Y=w.some(lt=>lt),tt=null,ht=null;if(U||Y)if(t.lock===!1)N=U?qa(y):null,B=Y?qa(w):null,X=H(X);else{let lt=(et,K)=>{let ft=et.some(dt=>dt)?qa(et):null;return dt=>{let Tt=Math.sin(2*Math.PI*dt);return(ft?ft(dt):0)+K[0]*Tt*Tt+(K[1]||0)*Tt*Math.abs(Tt)}},vt=(et,K,ft)=>{let dt=new Array(et).fill(0);for(let Tt=0;Tt<10;Tt++){K(dt);let Mt=ft();if(Mt.every(Wt=>Math.abs(Wt)<1e-6))break;let zt=Mt.map(()=>new Array(et).fill(0)),Bt=.01;for(let Wt=0;Wt<et;Wt++){let oe=dt.slice();oe[Wt]+=Bt,K(oe),ft().forEach((Z,Me)=>{zt[Me][Wt]=(Z-Mt[Me])/Bt})}let $t;if(et===1)$t=[Mt[0]/(zt[0][0]||1e-12)];else{let Wt=zt[0][0]*zt[1][1]-zt[0][1]*zt[1][0]||1e-12;$t=[(zt[1][1]*Mt[0]-zt[0][1]*Mt[1])/Wt,(-zt[1][0]*Mt[0]+zt[0][0]*Mt[1])/Wt]}for(let Wt=0;Wt<et;Wt++)dt[Wt]=$n(dt[Wt]-$t[Wt],-.8,.8)}return K(dt),dt},_t=U?y:new Array(yc).fill(0);Y&&(k.Cwp!=null?ht=vt(1,et=>{B=lt(w,et),X=H(X)},()=>[F(X).Cwp-k.Cwp]):(B=qa(w),X=H(X))),N=U?qa(y):null,tt=vt(2,et=>{N=lt(_t,et),X=H(X)},()=>{let et=F(X);return[et.Cp-k.Cp,(et.lcb-k.lcb)/100]});let j=F(X);(Math.abs(j.Cp-k.Cp)>2e-5||Math.abs(j.lcb-k.lcb)>.002||k.Cwp!=null&&Math.abs(j.Cwp-k.Cwp)>2e-5)&&(X=V(X))}let xt=F(X);return{iE:_,beta:M,L:e,D:i,Td:s,xs:l,Lwl:c,Cm:u,rake:a,sheer:r,Dbow:o,uff:v,uc:I,aT:P,wT:m,tT:b,S:X,got:xt,tgt:k,compA:tt,compW:ht,station:lt=>E(lt,X),tF:R,flare:t.flare}}function Mc(n){let t=Object.assign({x0:0,y0:0,z0:0},n),e=_1({L:t.L,b:t.b,D:t.D,Td:t.Td,F:t.F}),i=t.L,s=t.D,r=t.b/2,a=e.Td,o=e.xs,l=e.rake,c=$n(1-1.2*e.flare,.25,1),u=321,h=i/(u-1),d=new Float64Array(u),f=new Float64Array(u),p=new Float64Array(u),x=new Float64Array(u),g=new Float64Array(u),m=N=>e.station(N).w,b=(N,B,S)=>(N+B+Math.sqrt((N-B)*(N-B)+S*S))/2;for(let N=0;N<u;N++){let B=N*h;if(B<=o){let C=e.station(B/o);f[N]=r*C.w,d[N]=a*(1-C.t),p[N]=C.sg}else f[N]=0,d[N]=l>1e-6?a+(B-o)/l:1e9,p[N]=.5;let S=B/i,_=r*Math.pow(Math.max(0,m(Math.min(1,S*1))),c),M=.02*r*Math.min(1,5*(1-Math.max(_,f[N])/r))+1e-9;x[N]=Math.min(r,b(_,f[N],M)),g[N]=s*(1+e.sheer*Math.pow(Math.max(0,(S-.5)/.5),2))}let P=(N,B)=>{let S=$n(B/h,0,u-1),_=Math.min(u-2,Math.floor(S)),M=S-_;return N[_]+(N[_+1]-N[_])*M},y=N=>s*(1+e.sheer*Math.pow(Math.max(0,(N-.5)/.5),2)),w=N=>{if(N>=a)return Math.min(i,o+l*(N-a));let B=Math.sqrt(Math.max(0,N/a));return o*((1-B)*(1-B)*e.uff+2*B*(1-B)*e.uc+B*B)};function I(N,B){if(N<0||N>i)return 0;let S=P(d,N);if(B<S)return 0;let _=P(g,N);if(B>_+1e-9||N>o&&N>w(B)+1e-9)return 0;let M=P(f,N);if(B<=a){if(M<=0)return 0;let tt=a-S;return tt<=1e-9?M:M*Mu((B-S)/tt,P(p,N))}let C=Math.max(a,S),E=P(x,N),O=_-C;if(O<=1e-9)return M;let F=a-S,k=B-C,H=M>0&&F>1e-9?M*x1(P(p,N))/F:0,V=1.2*Math.max(0,E-M)/O,X=.15*V+1e-6;H=(H+V-Math.sqrt((H-V)*(H-V)+X*X))/2;let U=k/O,Y=1-U;return M+(E-M)*U*U+H*O*U*Y*Y*Y*Y}let v=N=>Math.min(P(d,N*i),y(N)),T=Math.atan(r*m(.98)/(.02*o))*180/Math.PI,D={iEset:e.iE,beta:e.beta,Td:a,Lwl:o,xs:o,target:e.tgt,got:e.got,Cm:e.Cm,iE:T,aT:e.aT,solver:e.S,uff:e.uff};return Object.assign(t,{hb:I,deckH:y,keel:v,stemX:w,lwlAt:N=>{let B=0;if(N<P(d,0)){let S=0,_=o*.5;for(let M=0;M<30;M++){let C=(S+_)/2;P(d,C)>N?S=C:_=C}B=_}return[B,w(N)]},form:D,curves:{station:e.station,xs:o}})}var Ds=[0,.15,.3,.45,.6,.75,.9],v1=["rake","cut","sheer","flare","qAft","qMid","qFwd"];function y1(n,t){let e=n.length,i=[],s=new Array(e);for(let r=0;r<e-1;r++)i.push((t[r+1]-t[r])/(n[r+1]-n[r]));s[0]=i[0],s[e-1]=i[e-2];for(let r=1;r<e-1;r++)s[r]=i[r-1]*i[r]<=0?0:(i[r-1]+i[r])/2;for(let r=0;r<e-1;r++){if(i[r]===0){s[r]=s[r+1]=0;continue}let a=s[r]/i[r],o=s[r+1]/i[r],l=a*a+o*o;if(l>9){let c=3/Math.sqrt(l);s[r]=c*a*i[r],s[r+1]=c*o*i[r]}}return r=>{if(r<=n[0])return t[0];if(r>=n[e-1])return t[e-1];let a=0;for(;r>n[a+1];)a++;let o=n[a+1]-n[a],l=(r-n[a])/o,c=l*l,u=c*l;return(2*u-3*c+1)*t[a]+(u-2*c+l)*o*s[a]+(-2*u+3*c)*t[a+1]+(u-c)*o*s[a+1]}}function b1(n){return Ds.map(t=>t<.4?n+(1-n)*Math.sin(Math.PI/2*(t/.4)):t<.56?1:Math.pow(Math.cos(Math.PI/2*((t-.56)/.44)),.95))}function Hi(n){let t=Object.assign({x0:0,y0:0,z0:0,tw:.78,rake:.9,sheer:.16,flare:.22,qMid:6,qFwd:1.3,qAft:3,cut:.45},n),e=t.D,i=t.L,s=t.b/2,r=h=>e*(1+t.sheer*Math.pow(Math.max(0,(h-.5)/.5),2)),a=h=>h<.14?e*.4*t.cut*Math.pow(1-h/.14,1.6):0,o=r(1),l=Array.isArray(t.plan)&&t.plan.length===Ds.length?y1([...Ds,1],[...t.plan.map(h=>Math.min(1,Math.max(0,h))),0]):null,c=h=>i-t.rake*o*Math.max(0,1-h/o);function u(h,d){if(h<0||h>i)return 0;let f=h/i,p=a(f),x=r(f);if(d<p||d>x+1e-9)return 0;let g=c(d);if(h>g)return 0;let m=h/g,b=a(0),P=t.tw*Math.sqrt(Math.min(1,Math.max(0,(d-b)/(.35*e)))),y;l?y=Math.max(0,l(m)-(t.tw-P)*Math.max(0,1-m/.4)):m<.4?y=P+(1-P)*Math.sin(Math.PI/2*(m/.4)):m<.56?y=1:y=Math.pow(Math.cos(Math.PI/2*((m-.56)/.44)),.95);let w=Math.min(1,Math.max(0,(d-p)/(x-p))),I=f>.5?t.qMid+(t.qFwd-t.qMid)*Math.min(1,(f-.5)/.4):t.qAft+(t.qMid-t.qAft)*Math.min(1,f/.45),v=1-Math.pow(1-w,I),T=Math.max(0,(f-.45)/.55);return v*=1+t.flare*T*Math.max(0,w-.45),Math.max(0,s*y*v)}return Object.assign(t,{hb:u,deckH:r,keel:a,stemX:c})}function vp(n,t){let e=Object.assign({tw:.78,rake:.9,sheer:.16,flare:.22,qMid:6,qFwd:1.3,qAft:3,cut:.45},t<50?{tw:.9,rake:.7,sheer:.12,flare:.15,qMid:4,qFwd:1.5,qAft:2.2,cut:.2}:{},n==="cat"?{qMid:3,qAft:2,tw:.75}:n==="tri"?{qMid:3.2,qAft:2.2,tw:.7,rake:.4}:{});return{plan:b1(e.tw),rake:e.rake,cut:e.cut,sheer:e.sheer,flare:e.flare,qAft:e.qAft,qMid:e.qMid,qFwd:e.qFwd}}function hs(n,t,e,i,s,r){if(r&&r.F){let c=u=>Mc({L:t,D:i,Td:r.Td,F:r.F,...u});if(n==="cat"){let u=e*.3,h=e/2-u/2;return[c({b:u,y0:-h}),c({b:u,y0:h})]}if(n==="tri"){let u=hs(n,t,e,i);return u[0]=c({b:Math.min(e*.4,t/8)}),u}return[c({b:e})]}let o=t<50?{tw:.9,rake:.7,sheer:.12,flare:.15,qMid:4,qFwd:1.5,qAft:2.2,cut:.2}:{},l=s&&Array.isArray(s.plan)?Object.assign({plan:s.plan,tw:s.plan[0]},...v1.filter(c=>isFinite(s[c])).map(c=>({[c]:+s[c]}))):{};if(s&&Array.isArray(s.plan)){if(n==="cat"){let c=e*.3,u=e/2-c/2;return[-1,1].map(h=>Hi({...o,L:t,b:c,D:i,y0:h*u,qMid:3,qAft:2,tw:.75,...l}))}if(n==="tri"){let c=hs(n,t,e,i);return c[0]=Hi({...o,L:t,b:Math.min(e*.4,t/8),D:i,qMid:3.2,qAft:2.2,tw:.7,rake:.4,...l}),c}return[Hi({...o,L:t,b:e,D:i,...l})]}if(n==="cat"){let c=e*.3,u=e/2-c/2;return[Hi({...o,L:t,b:c,D:i,y0:-u,qMid:3,qAft:2,tw:.75}),Hi({...o,L:t,b:c,D:i,y0:u,qMid:3,qAft:2,tw:.75})]}if(n==="tri"){let c=Math.min(e*.4,t/8),u=t*.38,h=Math.max(1,e*.07),d=e/2-h/2,f=i*.62,p=i-f;return[Hi({...o,L:t,b:c,D:i,qMid:3.2,qAft:2.2,tw:.7,rake:.4}),Hi({L:u,b:h,D:f,x0:t*.06,y0:-d,z0:p,qMid:2,qFwd:1.2,qAft:1.6,tw:.6,sheer:.05,flare:0,rake:.6,cut:0}),Hi({L:u,b:h,D:f,x0:t*.06,y0:d,z0:p,qMid:2,qFwd:1.2,qAft:1.6,tw:.6,sheer:.05,flare:0,rake:.6,cut:0})]}return[Hi({...o,L:t,b:e,D:i})]}function Su(n,t,e=70,i=36){let s=0,r=0,a=0,o=0,l=0,c=0,u=0,h=0,d=0,f=1e9,p=-1e9;for(let b of n){let P=e,y=i,w=b.L/P,I=t-b.z0;if(I<=0)continue;let v=0,T=0,D=0,R=0,N=1e9,B=-1e9,S=0;for(let _=0;_<P;_++){let M=(_+.5)*w,C=I/y,E=0,O=0,F=0,k=null,H=0;for(let X=0;X<=y;X++){let U=Math.min(I,X*C),Y=b.hb(M,U);if(X<y){let tt=(X+.5)*C,ht=b.hb(M,tt);E+=2*ht*C,O+=2*ht*C*tt}k!==null&&(Y>0||k>0)&&(F+=2*Math.hypot(Y-k,U-H)),k===null&&Y>0&&(F+=2*Y),k=Y,H=U}s+=E*w,r+=(O+E*b.z0)*w,a+=E*w*(b.x0+M),u+=F*w;let V=b.hb(M,Math.min(I,b.deckH(M/b.L))*.999);V>0&&(N=Math.min(N,M),B=Math.max(B,M),S=Math.max(S,2*V)),v+=2*V*w,T+=2*V*w*(b.x0+M),D+=(2/3*Math.pow(V,3)+2*V*b.y0*b.y0)*w,R+=2*V*w*Math.pow(b.x0+M,2)}if(o+=v,l+=D,c+=R,a+=0,b.lwlAt){let[_,M]=b.lwlAt(I);h=Math.max(h,M-_),f=Math.min(f,b.x0+_),p=Math.max(p,b.x0+M)}else B>N&&(h=Math.max(h,B-N+w),f=Math.min(f,b.x0+N),p=Math.max(p,b.x0+B));d+=S,a+=0,b._mxw=T}if(s<=0)return{V:0,disp:0};let x=r/s,g=l/s,m=a/s;return{V:s,disp:s*1.025,KB:x,BM:g,LCB:m,Awp:o,S:u*1.02,Lwl:h,Bwl:d,T:t,xa:f}}function M1(n,t,e){return n<t-.02?e.anti:n<t+e.bt?e.boot:e.hull}function wu(n,t,e,i){let s=new Vt,r=new Kt(e.hull),a=new Kt("#1d2024"),o=new Kt("#7a2b23"),l={hull:r,boot:a,anti:o,bt:ge.clamp(.25+n[0].L*.004,.35,.95)};for(let c of n){let d=[],f=[],p=[],x=M=>{let C=M/g,E=C*c.L,O=c.keel(C),F=c.deckH(C),k=[];for(let V=0;V<=30;V++){let X=O+(F-O)*(V/30);k.push({z:X,c:M1(c.z0+X,t,l),o:1})}let H=V=>Math.min(F,Math.max(O,V-c.z0));return k.push({z:H(t-.02),c:l.anti,o:0},{z:H(t-.02),c:l.boot,o:2},{z:H(t+l.bt),c:l.boot,o:0},{z:H(t+l.bt),c:l.hull,o:2}),k.sort((V,X)=>V.z-X.z||V.o-X.o),k.map(({z:V,c:X})=>[E,c.hb(E,Math.min(F,V)),V,X])},g=96,m=[];for(let M=0;M<=96;M++)m.push(x(M));let b=35*2;m.forEach(M=>{for(let C of[1,-1])for(let[E,O,F,k]of M)d.push(c.x0+E,c.z0+F,c.y0+C*O),f.push(k.r,k.g,k.b)});for(let M=0;M<96;M++)for(let C=0;C<2;C++)for(let E=0;E<34;E++){let O=M*b+C*35+E,F=O+b,k=O+1,H=F+1;C===0?p.push(O,F,k,F,H,k):p.push(O,k,F,F,k,H)}let P=new Ee;P.setAttribute("position",new re(d,3)),P.setAttribute("color",new re(f,3)),P.setIndex(p),P.computeVertexNormals();let y=new ye(P,i.hull);y.castShadow=!0,y.receiveShadow=!0,s.add(y);let w=m[0],I=[],v=[],T=[];w.forEach(([M,C,E,O])=>{for(let F of[1,-1])I.push(c.x0,c.z0+E,c.y0+F*C),v.push(O.r,O.g,O.b)});for(let M=0;M<34;M++){let C=M*2,E=C+1,O=C+2,F=C+3;T.push(C,O,E,E,O,F)}let D=new Ee;D.setAttribute("position",new re(I,3)),D.setAttribute("color",new re(v,3)),D.setIndex(T),D.computeVertexNormals();let R=new ye(D,i.hull);R.castShadow=!0,s.add(R);let N=[],B=[];m.forEach(M=>{let[C,E,O]=M[34];N.push(c.x0+C,c.z0+O,c.y0+E,c.x0+C,c.z0+O,c.y0-E)});for(let M=0;M<96;M++){let C=M*2;B.push(C,C+2,C+1,C+1,C+2,C+3)}let S=new Ee;S.setAttribute("position",new re(N,3)),S.setIndex(B),S.computeVertexNormals();let _=new ye(S,i.deck);_.receiveShadow=!0,_.castShadow=!0,s.add(_)}return s}function Eu(n,t,e=44,i=70,s=36){let r=[];for(let a=1;a<=e;a++)r.push(Su(n,t*a/e,i,s));return r}function Tu(n,t){if(t<=n[0].disp)return{...n[0]};for(let e=1;e<n.length;e++){let i=n[e-1],s=n[e];if(s.disp>=t){let r=(t-i.disp)/Math.max(1e-9,s.disp-i.disp),a={};for(let o in s)a[o]=typeof s[o]=="number"?i[o]+(s[o]-i[o])*r:s[o];return a}}return{...n[n.length-1],sunk:!0}}var Sc=1025,S1=119e-8,Au=9.81,w1=n=>.075/Math.pow(Math.log10(n)-2,2);function yp(n,t,e,i=24){let s=e-n.z0;if(s<=0)return 0;let r=0,a=s/i;for(let o=0;o<i;o++)r+=2*n.hb(t,(o+.5)*a)*a;return r}function Ya(n,t){if(n.length>1&&n[0].y0===0&&n[0].form)return Ya([n[0]],Su([n[0]],t.T));let e=n[0],i=n[0].y0!==0?n.length:1,s=0;for(let x=1;x<40;x++)s=Math.max(s,yp(e,e.L*x/40,t.T));let r=yp(e,.001,t.T),a=t.V/i,o=t.Lwl,l=n.length>1&&i===1?Math.min(t.Bwl,e.b):t.Bwl/i,c=s/Math.max(1e-6,l*t.T),u=a/Math.max(1e-6,s*o),h=a/Math.max(1e-6,o*l*t.T),d=Math.min(.95,t.Awp/i/Math.max(1e-6,o*l)),f=e.lwlAt?e.x0+e.lwlAt(t.T-e.z0)[0]:e.x0+Math.max(0,(e.L-o)*.02),p=(t.LCB-(f+o/2))/o*100;return{L:o,B:l,T:t.T,vol:a,Am:s,AT:r,Cm:c,Cp:u,Cb:h,Cwp:d,lcb:p,S:t.S/i}}function bp(n,t){let{L:e,B:i,T:s,vol:r,Cm:a,Cwp:o,lcb:l,S:c}=t,u=Math.min(.85,Math.max(.5,t.Cp)),h=n/Math.sqrt(Au*e),d=r/(e*i*s),f=e*(1-u+.06*u*l/(4*u-1)),p=.93+.487118*Math.pow(i/e,1.06806)*Math.pow(s/e,.46106)*Math.pow(e/f,.121563)*Math.pow(e*e*e/r,.36486)*Math.pow(1-u,-.604247),x=.5*Sc*n*n*c*w1(n*e/S1),g=1+89*Math.exp(-Math.pow(e/i,.80856)*Math.pow(1-o,.30484)*Math.pow(Math.max(.01,1-u-.0225*l),.6367)*Math.pow(f/i,.34574)*Math.pow(100*r/(e*e*e),.16302)),m=i/e,b=m<.11?.229577*Math.pow(m,.33333):m<.25?m:.5-.0625*e/i,P=2223105*Math.pow(b,3.78613)*Math.pow(s/i,1.07961)*Math.pow(Math.max(1,90-g),-1.37565),y=t.AT||0,w=1,I=1-.8*y/(i*s*a),v=u<.8?8.07981*u-13.8673*u*u+6.984388*u*u*u:1.73014-.7067*u,T=.0140407*e/s-1.75254*Math.cbrt(r)/e-4.79323*m-v,D=e*e*e/r,R=D<512?-1.69385:D>1726.91?0:-1.69385+(e/Math.cbrt(r)-8)/2.36,N=e/i<12?1.446*u-.03*e/i:1.446*u-.36,B=U=>R*.4*Math.exp(-.034*Math.pow(U,-3.29)),S=6919.3*Math.pow(a,-1.3346)*Math.pow(r/(e*e*e),2.00977)*Math.pow(Math.max(.1,e/i-2),1.40692),_=-7.2035*Math.pow(m,.326869)*Math.pow(s/i,.605375),M=r*Sc*Au,C=U=>P*w*I*M*Math.exp(T*Math.pow(U,-.9)+B(U)*Math.cos(N/(U*U))),E=U=>S*w*I*M*Math.exp(_*Math.pow(U,-.9)+B(U)*Math.cos(N/(U*U))),O;h<.4?O=C(h):h>.55?O=E(h):O=C(.4)+(10*h-4)*(E(.55)-C(.4))/1.5;let F=0;if(y>0){let U=n/Math.sqrt(2*Au*y/(i+i*o));F=.5*Sc*n*n*y*(U<5?.2*(1-.2*U):0)}let k=Math.min(s/e,.04),H=.006*Math.pow(e+100,-.16)-.00205+.003*Math.sqrt(e/7.5)*Math.pow(d,4)*w*(.04-k),V=.5*Sc*n*n*c*H,X=.04*x;return{Fn:h,k1:p,iE:g,RF:x,RW:O,RTR:F,RA:V,R:x*p+O+F+V+X}}var E1=1025,T1=119e-8,A1=9.81;function R1(n,t,e){let i=t*.5144,s=Math.max(n.Lwl,1),r=i/Math.sqrt(A1*s),a=i*s/T1,o=.075/Math.pow(Math.log10(a)-2,2),l=e==="cat"?.25:e==="tri"?.2:.15,c=e==="cat"?2:1,u=e==="tri"?n.V*.85:n.V/c,h=Math.cbrt(u)/s,d=r<.5?.0042*Math.pow(r/.5,3):.0042*Math.pow(.5/r,2),f=Math.pow(h/.125,2),p=r<=.5?f:1+(f-1)*Math.max(0,(1-r)/.5);d*=p*(e==="mono"||r>.7?1:1.1);let x=r>.9&&e==="mono"?5e-4:0,g=o*(1+l)+4e-4+d+x,m=.5*E1*n.S*i*i*g;return{Fn:r,Cf:o,Cw:d,Ct:g,R:m,PE:m*i/1e3}}function wc(n,t,e,i){let s=R1(t,e,i);if(i!=="mono")return Object.assign(s,{method:"emp"});let r=e*.5144,a=bp(r,Ya(n,t)),o=a.R*r/1e3,l=Math.min(1,Math.max(0,(s.Fn-.55)/.15));return Object.assign(s,{PE:o*(1-l)+s.PE*l,R:a.R*(1-l)+s.R*l,method:l===0?"holtrop":l===1?"emp":"blend"})}function C1(n){if(n.hv!==2)return null;let t=Ir(n.hull,n.L),e=n.form||{};for(let i in e)t[i]=Array.isArray(e[i])?e[i].slice():e[i];return t}function Gi(n){let t=C1(n);if(!t)return Mp(n,hs(n.hull,n.L,n.B,n.D,n.lines));let e=(a,o)=>Mp(o?Object.assign({},n,{_fast:!0}):n,hs(n.hull,n.L,n.B,n.D,null,{F:t,Td:a})),i=n._Td||n.D*(n.hull==="mono"?.45:.55);if(n._fast){n._Td||(i=e(i,!0).h.T);let a=e(i,!0);return a.Td=i,a.form=a.parts[0].form,a.F=t,a}n._Td||(i=e(i,!0).h.T);let s=e(i,!1),r=null;for(let a=0;a<5&&Math.abs(s.h.T-i)>.001*i;a++){let o=s.h.T-i,l=s.h.T;r&&Math.abs(o-r.g)>1e-9&&(l=i-o*(i-r.Td)/(o-r.g)),r={Td:i,g:o},i=Math.min(n.D*.95,Math.max(n.D*.05,l)),s=e(i,!1)}return s.Td=i,s.form=s.parts[0].form,s.F=t,s}function Mp(n,t){let e=Cr[n.prop],i=n.hull==="cat"?.72*n.B:n.hull==="tri"?.45*n.B:n.B,s=n.L*i*n.D,r=n.L>=55&&n.hull==="mono",a=(r?.075:.05)*(n.kStruct||1),o=.4+.6*Math.min(1,n.L/80),l=[];for(let D in n.eq){let R=n.eq[D];(Array.isArray(R)?R:[R]).forEach(N=>{N&&N!=="none"&&an[N]&&l.push({slot:D,id:N,...an[N]})})}let c=n.extra||[],u=c.filter(D=>!D.dw),h=c.filter(D=>D.dw),d=l.reduce((D,R)=>D+R.w,0),f=u.reduce((D,R)=>D+R.w,0),p=l.reduce((D,R)=>D+R.kw,0)+c.reduce((D,R)=>D+(R.kw||0),0),x=l.reduce((D,R)=>D+R.crew,0)+c.reduce((D,R)=>D+(R.crew||0),0),g=h.reduce((D,R)=>D+R.w,0),m=n._fast?Eu(t,n.D*1.25,18,28,14):Eu(t,n.D*1.25),b=Math.max(5,.42*s*1.025*.5),P=null,y=null;for(let D=0;D<9;D++){P=Tu(m,b);let R=wc(t,P,n.vmax,n.hull),N=wc(t,P,n.vcr,n.hull),B=R.PE/e.eta*1.15,S=N.PE/e.eta*1.15,_=n.crewless?0:Math.round(6+.018*b),M=n.crewless?0:_+x,C=40+.22*b+M*2.5,E=(C+p)*1.2,O=Math.max(20,Math.ceil(E/2/10)*10),F=n.L<30?2:3,k=n.range/n.vcr,H=(S+.6*(C+p*.5))*e.sfc*k/1e6*1.1,V={struct:a*s,outfit:(r?.042:.032)*s*(n.kStruct||1),mach:e.tPerMW*o*B/1e3+1,elec:.045*O*F+1,equip:d,special:f,accom:M*1.3};V.margin=.08*(V.struct+V.outfit+V.mach+V.elec+V.equip+V.special+V.accom);let X=V.struct+V.outfit+V.mach+V.elec+V.equip+V.special+V.accom+V.margin,U={fuel:H,crew:M*.3+M*.03*Math.min(45,k/24),water:M*.15*10,misc:.01*X+g},Y=U.fuel+U.crew+U.water+U.misc,tt=X+Y;if(y={W:V,dwt:U,light:X,dw:Y,disp:tt,Pinst:B,Pcr:S,rMax:R,rCr:N,crew:M,hotel:C,elecPeak:E,genEach:O,nGen:F,fuel:H,hours:k},Math.abs(tt-b)<.2){b=tt;break}b=.5*b+.5*tt}P=Tu(m,y.disp),y.h=P,y.parts=t,y.eq=l,y.extra=c;let w=n.D,I=n.L<50?2.6:n.L<100?5.4:8,v=[[y.W.struct,.6*w+.08*I],[y.W.outfit,.62*w],[y.W.mach,.33*w],[y.W.elec,.45*w],[y.W.accom,.8*w],[y.W.margin,.62*w],[y.dwt.fuel,.22*w],[y.dwt.crew+y.dwt.water+y.dwt.misc,.5*w]];c.forEach(D=>v.push([D.w,D.z])),l.forEach(D=>{let R=w+D.h;D.slot==="M"&&(R=w+I+Math.min(18,.07*n.L)*.8+D.h),(D.slot==="BR"||D.slot==="H")&&(R=w+I*.8+D.h),D.kind==="sonar"&&(R=.1*w),v.push([D.w,R])});let T=v.reduce((D,[R])=>D+R,0);return y.KG=v.reduce((D,[R,N])=>D+R*N,0)/T+.25,y.GM=P.KB+P.BM-y.KG-.1,y.Cb=P.V/Math.max(1e-6,P.Lwl*P.Bwl*P.T),y.freeboard=w-P.T,y.Fn=y.rMax.Fn,y.kwPerT=y.Pinst/y.disp,y.endurance=y.hours/24,y.checks=P1(n,y),y}function P1(n,t){let e=[],i=(h,d,f,p)=>e.push({id:h,ok:d,val:f,warn:!!p}),s=Math.max(.5,.012*n.L+.4);i("sink",!t.h.sunk&&t.h.T<n.D*.8,t.h.T),i("freeboard",t.freeboard>=s,s);let r=Math.max(.35,.045*(n.hull==="mono"?n.B:n.B*.3));i("gm",t.GM>=r,r,n.hull==="mono"&&t.GM>.16*n.B),i("power",t.kwPerT<45,t.kwPerT,t.kwPerT>30);let a=n.hull==="mono"&&n.L>60&&t.Fn>.6;i("speed",!a,t.Fn,t.Fn>.45&&t.Fn<.6&&n.L>60);let o=n.eq.AF,l=o==="heli"?n.L>=90&&n.B>=12.5:o==="helideck"?n.L>=70:o==="uav"?n.L>=38:!0;i("aviation",l,o),i("fuel",t.fuel/t.disp<.25,t.fuel/t.disp,t.fuel/t.disp>.18);let c=t.eq.filter(h=>["A","B","M1","M2","AF"].includes(h.slot)).reduce((h,d)=>h+d.len+2,0),u=.62*n.L*(n.hull==="mono"?1:1.1);return i("space",c<=u,{need:c,avail:u},c>.9*u),e}function Vi(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ee;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let h=n[u],d=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Sp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<a[u].length;++x)f.push(a[u][x][d]);let p=Sp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Sp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Fn(a,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<e;p++){let x=u.getComponent(d,p);o.setComponent(d+h,p,x)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var Ec=7.85;function I1(n,t){let e=t.cit*n.L,i=2*e*t.hb*t.tb*Ec,s=e*n.B*.9*t.td*Ec,r=t.nb*Math.PI*t.db*t.hbb*t.tbb*Ec,a=2*n.B*t.hb*t.tb*.9*Ec;return Math.round(i+s+r+a+t.ct)}var qn={aegis:{ko:"\uC774\uC9C0\uC2A4 \uAD6C\uCD95\uD568",en:"Aegis destroyer",icon:"\u2726",kd:"\uC0C1\uBD80\uAD6C\uC870 4\uBA74 \uB808\uC774\uB354, \uC55E\uB4A4 \uC218\uC9C1\uBC1C\uC0AC\uAD00",ed:"Radar faces on the deckhouse, launchers fore and aft",variants:{sejong:{ko:"\uC138\uC885\uB300\uC655\uAE09 \uB2EE\uC740\uAF34",en:"Sejong the Great-like",type:"combatant",ref:{full:1e4,std:7650,L:166,B:21.4,T:6.25,note:{ko:"1\uCC28\uBD84 \uAE30\uC900. \uAE30\uC900 \uBC30\uC218\uB7C9 7,650 t, \uB9CC\uC7AC 10,000 t",en:"Batch I. 7,650 t standard, 10,000 t full load"},src:"https://en.wikipedia.org/wiki/Sejong_the_Great-class_destroyer"},d:{hull:"mono",L:162,B:21.4,D:14,vmax:30,vcr:18,range:5500,prop:"cogag",paint:"blue",num:"991",eq:{A:"gun127",B:"vls48",BR:"ciws",M:"spy",M1:"ssm8",M2:"vls80",SD:["rhib","tt3","decoy"],H:"ram",AF:"heli",SN:"sonarHT"}}},burke:{ko:"\uC54C\uB808\uC774\uBC84\uD06C\uAE09 \uB2EE\uC740\uAF34",en:"Arleigh Burke-like",type:"combatant",ref:{full:9700,L:155.3,B:20,T:9.4,note:{ko:"Flight IIA \uAE30\uC900, \uB9CC\uC7AC 9,700 t. \uD758\uC218\uB294 \uC18C\uB098 \uB3D4\uAE4C\uC9C0",en:"Flight IIA, 9,700 t full load. Draught to the sonar dome"},src:"https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer"},d:{hull:"mono",L:152,B:20,D:13.2,vmax:31,vcr:20,range:4400,prop:"cogag",paint:"haze",num:"79",eq:{A:"gun127",B:"vls32",BR:"none",M:"spy",M2:"vls64",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}}}}},frigate:{ko:"\uD638\uC704\uD568",en:"Frigate",icon:"\u25C6",kd:"\uD5EC\uAE30\xB7\uC18C\uB098\xB7\uB300\uD568 \uBBF8\uC0AC\uC77C\uC744 \uACE0\uB974\uAC8C",ed:"Helicopter, sonar and missiles in a mid-size hull",variants:{daegu:{ko:"\uB300\uAD6C\uAE09 \uB2EE\uC740\uAF34",en:"Daegu-like",type:"combatant",ref:{full:3600,light:3100,L:122,B:14,T:4,note:{ko:"\uACBD\uD558 3,100 t, \uB9CC\uC7AC 3,600 t",en:"3,100 t light, 3,600 t full load"},src:"https://en.wikipedia.org/wiki/Daegu-class_frigate"},d:{hull:"mono",L:120,B:14.2,D:9.6,vmax:30,vcr:16,range:4500,prop:"iep",paint:"haze",num:"818",eq:{A:"gun127",B:"vls16",BR:"eoir",M:"radar2d",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ram",AF:"heli",SN:"sonarHT"}}}}},carrier:{ko:"\uD56D\uACF5\uBAA8\uD568",en:"Aircraft carrier",icon:"\u25AD",kd:"\uACBD\uC0AC \uAC11\uD310, \uC544\uC77C\uB79C\uB4DC, \uD568\uC7AC\uAE30",ed:"Angled deck, island, air wing",variants:{nimitz:{ko:"\uB2C8\uBBF8\uCE20\uAE09 \uB2EE\uC740\uAF34",en:"Nimitz-like",type:"carrier",ref:{full:104e3,L:332.8,Lwl:317,B:40.8,Bfd:76.8,T:11.3,note:{ko:"\uB9CC\uC7AC \uC57D 101,600~106,300 t, \uBE44\uD589\uAC11\uD310 \uD3ED 76.8 m",en:"About 101,600 to 106,300 t full load, flight deck 76.8 m wide"},src:"https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier"},look:{island:.57,islandL:.085,ford:!1,elev:[["s",.62],["s",.53],["s",.33],["p",.2]],cats:4,deck:76.8},d:{hull:"mono",L:318,B:40.8,D:30,vmax:30,vcr:20,range:2e4,prop:"nuclear",paint:"haze",num:"68",eq:{},form:{Cp:.7,Cm:.94,lcb:-1,cwp:.84,wT:.92,sheer:.04,flare:.3,rake:1.4}},extra:n=>wp(n,76.8,64)},ford:{ko:"\uD3EC\uB4DC\uAE09 \uB2EE\uC740\uAF34",en:"Gerald R. Ford-like",type:"carrier",ref:{full:101600,L:333,B:41,Bfd:78,T:12,note:{ko:"\uB9CC\uC7AC \uC57D 100,000 LT(101,600 t), \uBE44\uD589\uAC11\uD310 \uD3ED 78 m",en:"About 100,000 long tons (101,600 t) full load, flight deck 78 m wide"},src:"https://en.wikipedia.org/wiki/Gerald_R._Ford-class_aircraft_carrier"},look:{island:.68,islandL:.06,ford:!0,elev:[["s",.6],["s",.5],["p",.2]],cats:4,deck:78},d:{hull:"mono",L:318,B:41,D:30,vmax:30,vcr:20,range:2e4,prop:"nuclear",paint:"haze",num:"78",eq:{},form:{Cp:.7,Cm:.94,lcb:-1,cwp:.84,wT:.92,sheer:.04,flare:.3,rake:1.4}},extra:n=>wp(n,78,70)}}},lhd:{ko:"\uAC15\uC2B5\uC0C1\uB959\uD568",en:"Amphibious assault ship",icon:"\u25AC",kd:"\uACE7\uC740 \uBE44\uD589\uAC11\uD310, \uD5EC\uAE30, \uC6F0 \uB3C5",ed:"Straight flight deck, helicopters, well deck",variants:{dokdo:{ko:"\uB3C5\uB3C4\uAE09 \uB2EE\uC740\uAF34",en:"Dokdo-like",type:"lhd",ref:{full:19500,light:14300,L:199,B:31,T:7,note:{ko:"\uACBD\uD558 14,300 t, \uB9CC\uC7AC 19,500 t (\uBCF8\uBB38\uC5D0\uB294 14,000 / 18,000 t\uC73C\uB85C\uB3C4 \uB098\uC640\uC694)",en:"14,300 t light, 19,500 t full load (the article text also gives 14,000 / 18,000 t)"},src:"https://en.wikipedia.org/wiki/Dokdo-class_amphibious_assault_ship"},look:{island:.52,islandL:.2,spots:5,elev:[["c",.12],["c",.7]],funnels:2,deck:31},d:{hull:"mono",L:194,B:31,D:21,vmax:23,vcr:18,range:1e4,prop:"codad",paint:"haze",num:"6111",eq:{},kStruct:.62,form:{Cp:.64,Cm:.92,lcb:-1.5,sheer:.03,flare:.12,rake:1}},extra:n=>Ep(n,31,10,1500,720)},wasp:{ko:"\uC640\uC2A4\uD504\uAE09 \uB2EE\uC740\uAF34",en:"Wasp-like",type:"lhd",ref:{full:41150,L:257,B:31.8,Bfd:42.7,T:8.1,note:{ko:"\uB9CC\uC7AC 40,500 LT(41,150 t), \uBE44\uD589\uAC11\uD310 \uD3ED \uC57D 42.7 m",en:"40,500 long tons (41,150 t) full load, flight deck about 42.7 m wide"},src:"https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship"},look:{island:.5,islandL:.14,spots:9,elev:[["p",.48],["s",.3]],funnels:2,deck:42.7,jets:!0},d:{hull:"mono",L:250,B:31.8,D:23,vmax:22,vcr:18,range:9500,prop:"steam",paint:"haze",num:"1",eq:{},kStruct:.72,form:{Cp:.66,Cm:.94,lcb:-1.5,cwp:.82,wT:.9,sheer:.03,flare:.25,rake:1}},extra:n=>Ep(n,42.7,30,2500,1690)}}},sub:{ko:"\uC7A0\uC218\uD568",en:"Submarine",icon:"\u25CF",kd:"\uD568\uAD50\uD0D1, \uC2ED\uC790\uD615 \uAF2C\uB9AC, \uC218\uC9C1\uBC1C\uC0AC\uAD00",ed:"Sail, cross-shaped tail, vertical launchers",variants:{kss3:{ko:"\uB3C4\uC0B0\uC548\uCC3D\uD638\uAE09 \uB2EE\uC740\uAF34",en:"Dosan Ahn Changho-like",type:"sub",ref:{surf:3358,sub:3750,L:83.5,B:9.6,T:7.62,vs:12,vd:20,note:{ko:"1\uCC28\uBD84 \uAE30\uC900. \uC218\uC0C1 3,358 t, \uC218\uC911 3,750 t, \uC218\uC911 20\uB178\uD2B8",en:"Batch I. 3,358 t surfaced, 3,750 t submerged, 20 kn submerged"},src:"https://en.wikipedia.org/wiki/Dosan_Ahn_Changho-class_submarine"},look:{sail:.66,vls:6},d:{hull:"mono",L:83.5,B:9.6,D:9.6,vmax:20,vcr:8,range:1e4,prop:"iep",paint:"black",num:"083",eq:{}}}}},bb:{ko:"\uC804\uD568",en:"Battleship",icon:"\u25B2",kd:"3\uC5F0\uC7A5 \uAC70\uD3EC 3\uAE30, \uD568\uAD50\uD0D1, \uB450\uAEBC\uC6B4 \uC7A5\uAC11",ed:"Three triple big-gun turrets, tower, heavy armour",variants:{iowa:{ko:"\uC544\uC774\uC624\uC640\uAE09 \uB2EE\uC740\uAF34",en:"Iowa-like",type:"bb",ref:{full:58460,std:48590,L:270.4,Lwl:262.1,B:33,T:11.3,note:{ko:"\uC644\uACF5 \uB54C \uAE30\uC900 47,825 LT, \uB9CC\uC7AC 57,540 LT(58,460 t)",en:"47,825 long tons standard as built, 57,540 long tons (58,460 t) full load"},src:"https://en.wikipedia.org/wiki/Iowa-class_battleship"},look:{style:"iowa",turrets:[.71,.635,.25],funnels:[.5,.42],sec:10},d:{hull:"mono",L:264,B:33,D:18,vmax:33,vcr:15,range:15e3,prop:"steam",paint:"blue",num:"61",eq:{},form:{Cp:.6,Cm:.94,lcb:-1,sheer:.32,flare:.45,rake:1.6,fore:.16}},extra:n=>Tp(n,{turret:1700,nTur:3,sec:10*80,aa:350,arm:{cit:.52,hb:9.6,tb:.23,td:.2,nb:3,db:12.6,hbb:9,tbb:.34,ct:500}})},yamato:{ko:"\uC57C\uB9C8\uD1A0\uAE09 \uB2EE\uC740\uAF34",en:"Yamato-like",type:"bb",ref:{full:72809,std:65e3,L:263,Lwl:256,B:38.9,T:10.4,note:{ko:"\uC124\uACC4 \uAE30\uC900 65,000 t, \uB9CC\uC7AC 72,809 t",en:"65,000 t standard design, 72,809 t full load"},src:"https://en.wikipedia.org/wiki/Yamato-class_battleship"},look:{style:"yamato",turrets:[.7,.625,.27],funnels:[.47],sec:4},d:{hull:"mono",L:256,B:38.9,D:18.5,vmax:27,vcr:16,range:7200,prop:"steam",paint:"dark",num:"",eq:{},form:{Cp:.6,Cm:.94,lcb:-1,sheer:.36,flare:.5,rake:1.8,fore:.18}},extra:n=>Tp(n,{turret:2510,nTur:3,sec:4*180,aa:450,arm:{cit:.54,hb:11,tb:.3,td:.215,nb:3,db:14.7,hbb:10,tbb:.56,ct:900}})}}}};function wp(n,t,e){let i=Math.max(0,t-n.B)*n.L*.55;return[{id:"deck",ko:"\uBE44\uD589\uAC11\uD310\xB7\uD68C\uB791 \uAC11\uD310 (\uC120\uCCB4 \uBC16 \uB3CC\uCD9C\uBD80)",en:"Flight deck and galleries outboard of the hull",w:Math.round(i*1.6),z:n.D-2},{id:"air",ko:`\uD568\uC7AC\uAE30 \uC57D ${e}\uB300`,en:`Air wing, about ${e} aircraft`,w:e*20,z:n.D+1},{id:"jp5",ko:"\uD56D\uACF5\uC720",en:"Aviation fuel",w:Math.round(28*n.L),z:.25*n.D,dw:!0},{id:"ord",ko:"\uD0C4\uC57D\xB7\uBB34\uC7A5",en:"Ordnance",w:Math.round(6.5*n.L),z:.3*n.D,dw:!0},{id:"people",ko:"\uBE44\uD589\uB2E8 \uC778\uC6D0",en:"Air wing people",w:0,z:.6*n.D,crew:2400}]}function Ep(n,t,e,i,s){let r=Math.max(0,t-n.B)*n.L*.6;return[{id:"deck",ko:"\uBE44\uD589\uAC11\uD310 \uB3CC\uCD9C\uBD80",en:"Flight deck outboard of the hull",w:Math.round(r*1.4),z:n.D-2},{id:"well",ko:"\uC6F0 \uB3C5\xB7\uCC28\uB7C9 \uAC11\uD310 \uAD6C\uC870",en:"Well deck and vehicle deck structure",w:Math.round(.012*n.L*n.B*n.D),z:.3*n.D},{id:"air",ko:`\uD5EC\uAE30\xB7\uD56D\uACF5\uAE30 \uC57D ${e}\uB300`,en:`About ${e} aircraft`,w:e*14,z:n.D+1},{id:"cargo",ko:"\uC0C1\uB959\uAD70 \uCC28\uB7C9\xB7\uC7A5\uBE44\xB7\uBCF4\uAE09",en:"Landing force vehicles, kit and stores",w:i,z:.35*n.D,dw:!0},{id:"troops",ko:`\uC0C1\uB959\uAD70 \uC57D ${s}\uBA85`,en:`About ${s} embarked troops`,w:Math.round(s*.25),z:.55*n.D,crew:s,dw:!0}]}function Tp(n,t){return[{id:"armour",ko:"\uC7A5\uAC11 (\uD604\uCE21 \uB760\xB7\uC7A5\uAC11 \uAC11\uD310\xB7\uBC14\uBCB3\xB7\uACA9\uBCBD)",en:"Armour (belt, armour deck, barbettes, bulkheads)",w:I1(n,t.arm),z:.45*n.D},{id:"turrets",ko:`3\uC5F0\uC7A5 \uC8FC\uD3EC\uD0D1 ${t.nTur}\uAE30`,en:`${t.nTur} triple main turrets`,w:t.turret*t.nTur,z:n.D+2.5},{id:"sec",ko:"\uBD80\uD3EC",en:"Secondary guns",w:t.sec,z:n.D+4},{id:"aa",ko:"\uB300\uACF5\uD3EC\xB7\uC0AC\uACA9 \uC9C0\uD718 \uC7A5\uCE58",en:"Anti-aircraft guns and directors",w:t.aa,z:n.D+8}]}var Lr=n=>n&&n.cls&&qn[n.cls]&&qn[n.cls].variants[n.cv]?{c:qn[n.cls],v:qn[n.cls].variants[n.cv]}:null;function Ru(n,t,e={}){let i=qn[n].variants[t],s=JSON.parse(JSON.stringify(i.d));return Object.assign(s,{cls:n,cv:t,hv:2,off:{},crewless:!1,name:e.name||s.name||""}),s.num||(s.num=""),s.form&&(s.form=Object.assign(Ir(s.hull,s.L),s.form)),Cu(s),s}function Cu(n){let t=Lr(n);t&&t.v.extra?n.extra=t.v.extra(n):delete n.extra}function Pu(n,t){let e=.13*n,i=.34*n;return s=>{if(s>n-e){let r=(s-(n-e))/e;return t/2*Math.sqrt(Math.max(0,1-r*r))}if(s<i){let r=1-s/i;return t/2*Math.max(.04,1-Math.pow(r,1.6))}return t/2}}function Ap(n,t){let e=n.L,i=.9*n.B,s=Pu(e,i),r=240,a=0,o=0;for(let b=0;b<r;b++){let P=b/r*e,y=(b+1)/r*e,w=s(P),I=s(y);a+=Math.PI*((w+I)/2)**2*(y-P),o+=Math.PI*(w+I)*Math.hypot(y-P,I-w)}let l=a*1.025,c=l/1.117,u=119e-8,h=(n.vmax||20)*.5144,d=h*e/u,f=.075/(Math.log10(d)-2)**2,p=i/e,x=1.5*p**1.5+7*p**3,g=.5*1025*h*h*o*f*(1+x)*1.3,m=g*h/.7/1e6;return{sub:l,surf:c,V:a,S:o,Cf:f,k:x,P:m,LD:e/i,T:t&&t.T||i*.79,ref:t}}var Cn=ge.clamp;function J(n,t,e=0,i=0,s=0){let r=new ye(n,t);return r.position.set(e,i,s),r.castShadow=!0,r.receiveShadow=!0,r}var Zt=(n,t,e,i=16)=>new ns(n,t,e,i),Qt=(n,t,e)=>new ne(n,t,e);function on(n,t=0,e=0,i=0,s=0,r=0,a=0){return s&&n.rotateX(s),a&&n.rotateZ(a),r&&n.rotateY(r),n.translate(t,e,i),n}function oi(n,t){return J(Vi(n.map(e=>e.index?e.toNonIndexed():e)),t)}function Ns(n,t=!0){let e=[],i=n[0].length,s=new W,r=new W,a=new W,o=h=>h.reduce((d,f)=>d.add(f),new W).multiplyScalar(1/i),l=n.map(o),c=(h,d,f,p)=>{if(a.crossVectors(s.subVectors(d,h),r.subVectors(f,h)),a.dot(p)<0){let x=d;d=f,f=x}e.push(h.x,h.y,h.z,d.x,d.y,d.z,f.x,f.y,f.z)};for(let h=0;h<n.length-1;h++){let d=n[h],f=n[h+1],p=l[h].clone().add(l[h+1]).multiplyScalar(.5);for(let x=0;x<i;x++){let g=(x+1)%i,m=d[x].clone().add(d[g]).add(f[x]).add(f[g]).multiplyScalar(.25).sub(p);c(d[x],f[x],f[g],m),c(d[x],f[g],d[g],m)}}if(t&&n.length>1){let h=(f,p,x)=>{let g=p.clone().sub(x);for(let m=0;m<i;m++)c(p,f[m],f[(m+1)%i],g)},d=n.length-1;h(n[0],l[0],l[1]),h(n[d],l[d],l[d-1])}let u=new Ee;return u.setAttribute("position",new re(e,3)),u.computeVertexNormals(),u}function L1(n,t,e,i,s=0){let r=(a,o)=>new W(a,n,o);return s=Math.min(s,(e-t)*.49,i*.98),[r(e,-i+s),r(e,i-s),r(e-s,i),r(t+s,i),r(t,i-s),r(t,-i+s),r(t+s,-i),r(e-s,-i)]}function Cp(n,t,e,i,s=0){let r=(a,o)=>new W(n,t+a,o);return s=Math.min(s,e*.98,i*.98),[r(i,-e+s),r(i,e-s),r(i-s,e),r(-i+s,e),r(-i,e-s),r(-i,-e+s),r(-i+s,-e),r(i-s,-e)]}function ae(n){return Ns(n.map(t=>L1(t.y,t.x0,t.x1,t.hz,t.c||0)))}function Rp(n,t,e,i=.03){return n.position.copy(t).addScaledVector(e,i),n.lookAt(t.clone().add(e)),n}function Iu(n,t,e,i=.5){let s=(h,d)=>h+(d-h)*i,r=s(n.y,t.y),a=s(n.x0,t.x0),o=s(n.x1,t.x1),l=s(n.hz,t.hz),c,u;if(e==="f")c=new W(o,r,0),u=new W(t.y-n.y,-(t.x1-n.x1),0);else if(e==="a")c=new W(a,r,0),u=new W(-(t.y-n.y),t.x0-n.x0,0);else{let h=e==="s"?1:-1;c=new W((a+o)/2,r,h*l),u=new W(0,-h*(t.hz-n.hz),h*(t.y-n.y))}return{p:c,n:u.normalize(),x0:a,x1:o,hz:l}}function yi(n,t,e){let i=new Vt,s=e*.42;i.add(J(Zt(e*.07,e*.1,e*.16,12),n.sup,0,e*.08,0));let r=new Vt;r.position.y=e*.16,r.add(J(Zt(e*.1,e*.1,e*.08,12),n.metal,0,e*.04,0));let a=new Vt;return a.position.y=e*.08+s*.5,a.rotation.z=-.26,a.add(J(Qt(e*.07,s,e),n.white,e*.05,0,0)),a.add(J(Qt(e*.1,s*.7,e*.86),n.metal,-e*.04,-s*.05,0)),a.add(J(Qt(e*.05,s*.16,e*1.04),n.dark,e*.05,s*.62,0)),r.add(a),i.add(r),t.push({o:r,s:1.6}),i}function Za(n,t,e=2.2){let i=new Vt;i.add(J(Qt(e*.16,e*.12,e*.16),n.sup,0,e*.06,0));let s=new Vt;return s.position.y=e*.12,s.add(J(Zt(e*.03,e*.03,e*.05,8),n.metal,0,e*.025,0)),s.add(J(Qt(e*.07,e*.09,e),n.white,e*.02,e*.09,0)),i.add(s),t.push({o:s,s:2.6}),i}function Fs(n,t){let e=new Vt;return e.add(J(Zt(t*.35,t*.45,t*.6,10),n.sup,0,t*.3,0)),e.add(J(new Bn(t,14,10),n.white,0,t*1.45,0)),e}function Hn(n,t,e,i,s){return J(Zt(.025,.05,t,5),n.metal,e,i+t/2,s)}function Ja(n,t){let e=new Vt;e.add(J(Zt(t*.45,t*.6,t*.8,12),n.sup,0,t*.4,0)),e.add(J(Qt(t*.9,t*.5,t*1.2),n.sup,0,t*1.05,0));let i=J(new Bn(t,16,12),n.white,t*.15,t*1.9,0);return i.scale.set(.8,1,1),e.add(i),e}function Pp(n){let t=new Vt;t.add(J(Zt(.18,.26,.55,10),n.sup,0,.27,0)),t.add(J(Qt(.35,.12,.85),n.sup,0,.6,0));for(let s of[-.38,.38])t.add(J(Qt(.3,.5,.08),n.sup,0,.85,s));t.add(J(new Bn(.33,16,12),n.white,0,.95,0));let e=J(new gr(.13,12),n.glass,.33,1,-.1);e.rotation.y=Math.PI/2,t.add(e);let i=J(new gr(.08,10),n.glass,.33,.97,.13);return i.rotation.y=Math.PI/2,t.add(i),t}function Ip(n,t,e){let i=new Vt,{mh:s,L:r}=e,a=(e.x0+e.x1)/2,o=(e.x1-e.x0)/2,l=e.hz,c=(T,D,R)=>({y:T,x0:a-o*D,x1:a+o*D,hz:l*D,c:Math.min(o,l)*D*R}),u=c(0,1,.16),h=c(s*.66,.8,.16),d=c(s*.66,.68,.16),f=c(s*.86,.58,.16);i.add(J(ae([u,h]),n.sup),J(ae([d,f]),n.sup)),i.add(J(ae([{...h,y:h.y-.05},{...h,y:h.y+.12,hz:h.hz+.05,x0:h.x0-.05,x1:h.x1+.05}]),n.sup));for(let T of["f","a","s","p"]){let D=Iu(u,h,T,.62),R=T==="f"||T==="a"?D.hz:(D.x1-D.x0)/2,N=Math.min(R*2*.8,s*.44,Cn(r*.03,1.8,4.6)),B=new Vt;B.add(J(Qt(N*1.1,N*1.1,.14),n.sup,0,0,.04),J(Qt(N,N,.1),n.panel,0,0,.13)),i.add(Rp(B,D.p,D.n,.02));let S=Iu(d,f,T,.5),_=T==="f"||T==="a"?S.hz:(S.x1-S.x0)/2,M=Math.min(_*2*.6,(f.y-d.y)*.7),C=new Vt;C.add(J(Qt(M*1.12,M*.8,.1),n.sup,0,0,.03),J(Qt(M,M*.68,.08),n.panel,0,0,.09)),i.add(Rp(C,S.p,S.n,.02))}let p=Iu(u,h,"f",.2),x=Math.min(l*.9,2.2);i.add(J(Qt(1.4,.16,x*2),n.sup,p.p.x+.6,p.p.y,0));let g=Za(n,t,Cn(r*.018,1.6,2.8));g.position.set(p.p.x+.75,p.p.y+.08,0),i.add(g);let m=Math.min(o,l)*.42,b=f.y;i.add(J(ae([{...f,y:b-.02},{...f,y:b+.2,x0:f.x0+.2,x1:f.x1-.2,hz:f.hz-.2}]),n.sup)),i.add(J(Zt(m,m,s*.07,16),n.panel,a,b+.2+s*.035,0));let P=b+.2+s*.07;i.add(J(Zt(m*.85,m,.18,16),n.sup,a,P+.09,0)),i.add(J(Zt(m*.7,m*.7,s*.05,16),n.white,a,P+.18+s*.025,0));let y=P+.18+s*.05,w=Cn(s*.18,1.4,3.8);i.add(J(Zt(.07,m*.18,w,8),n.metal,a,y+w/2,0));let I=y+w*.4;i.add(J(Qt(.14,.12,m*3),n.metal,a,I,0)),i.add(Hn(n,w*.5,a,I,m*1.4),Hn(n,w*.5,a,I,-m*1.4));let v=Za(n,t,Cn(r*.013,1.1,2));return v.position.set(a,y+w*.68,0),i.add(v),i.add(J(new Bn(.2,10,8),n.white,a,y+w+.1,0)),i.userData.top=y+w+.3,i}function Lp(n,t,e,i){let s=new Vt,r=e*.28,a={y:0,x0:-t/2,x1:t/2,hz:e,c:r},o={y:i,x0:-t/2-t*.1,x1:t/2-t*.32,hz:e*.8,c:r*.8};s.add(J(ae([a,o]),n.sup)),s.add(J(ae([{...o,y:i-.02},{...o,y:i+.18,x0:o.x0-.08,x1:o.x1+.08,hz:o.hz+.08}]),n.sup));let l=(o.x0+o.x1)/2,c=o.x1-o.x0;for(let h of[-.22,.2])s.add(J(Qt(c*.3,.12,o.hz*1.2),n.black,l+h*c,i+.15,0));let u=[];for(let h of[1,-1]){let d=i*.35,f=i*.8,p=6,x=(e-o.hz)/i;for(let g=0;g<p;g++){let m=d+(f-d)*(g+.5)/p,b=e-x*m,P=-t*.32-t*.1*(m/i),y=t*.42,w=new ne(y,(f-d)/p*.55,.05);w.rotateX(-h*Math.atan(x)),w.translate(P+y/2,m,h*(b+.02)),u.push(w)}}return s.add(J(Vi(u),n.black)),s}function Dp(n,t,e){let i=new Vt,{mh:s,L:r}=e,a=(e.x0+e.x1)/2,o=(e.x1-e.x0)/2,l=e.hz,c=(y,w,I=.25)=>({y,x0:a-o*w,x1:a+o*w,hz:l*w,c:Math.min(o,l)*w*I}),u=c(0,1),h=c(s*.55,.62),d=c(s*.55,.5),f=c(s*.92,.34);i.add(J(ae([u,h]),n.sup),J(ae([d,f]),n.sup));let p=c(s*.55,.78,.3);i.add(J(ae([{...p,y:s*.55-.18},p]),n.sup));let x=Za(n,t,Cn(r*.02,1.4,2.6));x.position.set(p.x1-.6,p.y,0),i.add(x);let g=Ja(n,Cn(r*.008,.45,.9));g.position.set(p.x0+.9,p.y,0),i.add(g);let m=c(s*.92,.48,.3);i.add(J(ae([{...m,y:m.y},{...m,y:m.y+.2}]),n.sup));let b=Cn(r*.032,1.6,4.4),P=yi(n,t,b);return P.position.set(a,m.y+.2,0),i.add(P),i.add(J(Qt(.14,.12,l*2.6),n.metal,a+o*.2,s*.8,0)),i.add(Hn(n,s*.3,a+o*.2,s*.8,l*1.2),Hn(n,s*.3,a+o*.2,s*.8,-l*1.2)),i.userData.top=m.y+.2+b*.65,i}function Np(n,t,e){let i=new Vt,{mh:s,L:r,radar:a}=e,o=e.x,l=Cn(r*.008,.12,.45);i.add(J(ae([{y:0,x0:o-l*1.6,x1:o+l*1.6,hz:l*1.4,c:l*.6},{y:s,x0:o-l*.7,x1:o+l*.7,hz:l*.6,c:l*.25}]),n.sup));let c=s*.72,u=Cn(r*.045,.8,3.2);i.add(J(Qt(l*.8,l*.6,u*2),n.sup,o,c,0)),i.add(Hn(n,s*.45,o,c,u*.95),Hn(n,s*.45,o,c,-u*.95));let h=Fs(n,Cn(r*.009,.18,.5));h.position.set(o-l*2.2,c,u*.55),i.add(h),i.add(J(Qt(l*4.4,l*.4,l*2),n.sup,o-l*1.4,c,u*.55));let d=s;if(a){let f=Cn(r*.045,1.1,2.6),p=yi(n,t,f);p.position.set(o,s,0),i.add(p),d+=f*.65;let x=Za(n,t,Cn(r*.035,.8,1.8));x.position.set(o+l*1.2,c+.05,0),i.add(x),i.add(J(Qt(l*4,l*.4,l*2.4),n.sup,o+l*1.6,c-.02,0))}else{let f=Cn(r*.08,.9,2.4),p=Za(n,t,f);p.position.set(o,s,0),i.add(p),d+=f*.2}return i.userData.top=d,i}function Fp(n,t,e){let i=new Vt,s=1.5+t*.037,r=1.1+t*.018,a=.9+t*.0118,o=t>=100?.35:.25,l=t>=70&&t<100,c=r*(l?.3:.14);i.add(J(Zt(r*.56,r*.6,o,20),n.sup,-s*.05,o/2,0)),i.add(J(ae([{y:o,x0:-s*.5,x1:s*.5,hz:r/2,c},{y:o+a*.5,x0:-s*.5,x1:s*(l?.36:.32),hz:r/2*.94,c:c*1.1},{y:o+a,x0:-s*.44,x1:s*(l?.02:.08),hz:r/2*(l?.62:.78),c:c*(l?1.3:1)}]),n.sup));let u=t*(t>=70?.062:.07),h=Cn(t*85e-5,.03,.12),d=s*.36,f=o+a*.44,p=new Vt;p.position.set(d,f,0),p.rotation.z=.06,i.add(p);let x=(g,m,b,P,y)=>{let w=J(Zt(m,g,b,12),y);return w.rotation.z=-Math.PI/2,w.position.x=P+b/2,w};return p.add(J(Qt(.3,a*.3,r*.22),n.dark,-.05,0,0)),p.add(x(h*3.2,h*2.6,u*.13,0,n.sup)),p.add(x(h*1.35,h,u,0,n.metal)),l?(p.add(x(h*1.7,h*1.7,u*.12,u*.42,n.metal)),p.add(x(h*1.5,h*1.5,u*.06,u*.94,n.metal))):t<70?p.add(x(h*1.9,h*1.9,u*.55,u*.12,n.metal)):p.add(x(h*1.6,h*1.6,u*.07,u*.2,n.metal)),e&&(i.rotation.y=Math.PI),i.userData.fx={kind:"gun",pv:p,muzzle:u,cal:t,base:i.rotation.y,px:d},i}function Up(n,t,e){let i=new Vt,s=t?1:.6;i.add(J(Zt(.35*s,.45*s,.4*s,12),n.sup,0,.2*s,0)),i.add(J(ae([{y:.4*s,x0:-.6*s,x1:.6*s,hz:.45*s,c:.1*s},{y:1*s,x0:-.55*s,x1:.3*s,hz:.36*s,c:.1*s}]),n.sup));let r=J(Zt(.045*s,.06*s,2*s,8),n.metal,1.35*s,.72*s,-.08*s);if(r.rotation.z=-Math.PI/2+.05,i.add(r),t){let o=J(Zt(.09,.09,.6,8),n.metal,.75,.72,-.08);o.rotation.z=-Math.PI/2,i.add(o)}i.add(J(Qt(.4*s,.32*s,.3*s),n.sup,.05*s,1.12*s,.32*s));let a=J(new Te(.22*s,.18*s),n.glass,.26*s,1.12*s,.32*s);return a.rotation.y=Math.PI/2,i.add(a),e&&(i.rotation.y=Math.PI),i}function ja(n){let t=new Vt;t.add(J(Zt(.62,.72,.9,16),n.sup,0,.45,0)),t.add(J(Zt(.7,.7,.15,16),n.metal,0,.97,0));for(let a of[-.5,.5])t.add(J(Qt(.7,1.1,.16),n.white,.05,1.6,a));t.add(J(Zt(.38,.38,.95,12).rotateX(Math.PI/2),n.white,-.15,1.65,0)),t.add(J(Zt(.55,.55,1.25,16),n.white,-.2,2.75,0)),t.add(J(new Bn(.55,16,8,0,Math.PI*2,0,Math.PI/2),n.white,-.2,3.37,0)),t.add(J(Qt(.5,.45,.62),n.white,.3,2.55,0));let e=new Vt;e.position.set(.25,1.75,0),e.rotation.z=.12,t.add(e);let i=J(Zt(.15,.15,1.9,10),n.metal,1.05,0,0);i.rotation.z=-Math.PI/2,e.add(i);let s=J(Zt(.19,.19,.12,10),n.metal,1.9,0,0);s.rotation.z=-Math.PI/2,e.add(s);let r=J(Zt(.28,.28,.9,12),n.white,-.55,-.25,0);return r.rotation.z=-Math.PI/2,e.add(r),t}function Ka(n){let t=new Vt;t.add(J(Zt(.72,.85,.9,16),n.sup,0,.45,0));for(let s of[-.78,.78])t.add(J(Qt(.8,1.2,.18),n.sup,0,1.45,s));let e=new Vt;e.add(J(Qt(2.2,1.15,1.3),n.sup));let i=J(new Te(1.2,1.05),n.cells,1.101,0,0);return i.rotation.y=Math.PI/2,e.add(i),e.add(J(Qt(.7,.35,.35),n.dark,.6,.72,.35),J(Qt(.7,.35,.35),n.dark,.6,.72,-.35)),e.position.set(0,1.75,0),e.rotation.z=.3,t.add(e),t}function Op(n,t,e=5){let i=new Vt,s=.72,r=.42,a=.3,o=Math.max(1,Math.round(t/8)),l=Math.max(1,Math.floor((e+a)/(2*s+r+a))),c=Math.min(o>=4?4:o>=2?2:1,l),u=Math.ceil(o/c),h=4*s+.3,d=2*s+r,f=u*h+(u-1)*a+.6,p=c*d+(c-1)*a+.6;i.add(J(ae([{y:-.05,x0:-f/2,x1:f/2,hz:p/2,c:.3},{y:.16,x0:-f/2+.12,x1:f/2-.12,hz:p/2-.12,c:.25}]),n.deckDark));let x=[],g=[],m=[];for(let y=0;y<u;y++)for(let w=0;w<c;w++){if(y*c+w>=o)continue;let I=-f/2+.3+h/2+y*(h+a),v=-p/2+.3+d/2+w*(d+a);for(let T=0;T<4;T++)for(let D of[-1,1])x.push(on(Qt(s*.88,.07,s*.88),I-1.5*s+T*s,.19,v+D*(r/2+s/2))),m.push([I-1.5*s+T*s,v+D*(r/2+s/2)]);g.push(on(Qt(4*s-.1,.09,r*.6),I,.2,v))}let b=oi(x,n.hatch);b.castShadow=!1,i.add(b);let P=oi(g,n.dark);return P.castShadow=!1,i.add(P),i.userData.fx={kind:"vls",cells:m,top:.24},i}function Bp(n,t){let e=new Vt,i=Math.max(1,t/2),s=Math.min(2,i),r=Math.ceil(i/s),a=.74,o=4.6,l=[];for(let c of[1,-1]){let u=new Vt,h=new Vt,d=[],f=[];for(let p=0;p<i;p++){let x=(p%s-(s-1)/2)*(a+.06),g=Math.floor(p/s)*(a+.06)+a/2;d.push(on(Qt(a,a,o),x,g,0)),f.push(on(Qt(a*.86,a*.86,.05),x,g,o/2+.02))}h.add(oi(d,n.canister),oi(f,n.dark)),h.add(J(Qt(s*(a+.06)+.2,.12,o*.9),n.metal,0,-.06,0)),h.rotation.x=-.6,h.position.set(0,.7+r*.2,0),u.add(h),l.push({rack:h,x:(s-1)/2*(a+.06),y:a/2,z:o/2}),u.add(J(Qt(s*(a+.06)+.25,.7,.2),n.sup,0,.35,-o*.32),J(Qt(s*(a+.06)+.25,1.8+r*.5,.2),n.sup,0,(1.8+r*.5)/2,o*.05)),u.add(J(Qt(s*(a+.06)+.4,.15,o*.75),n.sup,0,.07,-o*.1)),u.position.x=c*(s*(a+.06)/2+.25),c<0&&(u.rotation.y=Math.PI),e.add(u)}return e.userData.fx={kind:"ssm",racks:l},e}function kp(n){let t=new Vt;t.add(J(Zt(.32,.45,.55,12),n.sup,0,.27,0));let e=[],i=[];[[-.31,.78],[.31,.78],[0,1.3]].forEach(([s,r])=>{e.push(on(Zt(.27,.27,3.3,12),.2,r,s,0,0,Math.PI/2)),i.push(on(Zt(.3,.3,.12,12),1.86,r,s,0,0,Math.PI/2))}),t.add(oi(e,n.canister),oi(i,n.sup));for(let s of[-.7,.9])t.add(J(Qt(.14,1.15,1.25),n.sup,s,1,0));return t}function zp(n){let t=new Vt;t.add(J(Zt(.3,.38,.45,10),n.sup,0,.22,0));let e=new Vt;e.position.set(0,.75,0),e.rotation.z=.7,e.add(J(Qt(.9,.55,.9),n.sup));let i=[];for(let s=0;s<3;s++)for(let r=0;r<3;r++)i.push(on(Zt(.1,.1,.06,8),.46,-.17+s*.17,-.27+r*.27,0,0,Math.PI/2));return e.add(oi(i,n.dark)),t.add(e),t}function Qa(n){let t=new Vt;t.add(J(Qt(6.06,2.59,2.44),n.container,0,1.3,0));let e=[];for(let i=-5;i<=5;i++)e.push(on(Qt(.06,2.3,.04),i*.52,1.3,1.23)),e.push(on(Qt(.06,2.3,.04),i*.52,1.3,-1.23));return t.add(oi(e,n.containerDark)),t}function Hp(n,t=7){let e=new Vt,i=t*.18,s=t*.12,r=9,a=[],o=[];for(let c=0;c<=r;c++){let u=c/r,h=u<.6?1:Math.cos((u-.6)/.4*Math.PI/2)*.92+.08,d=(u-.5)*t,f=-s*(u<.7?1:1-(u-.7)/.3*.75),p=i*h;a.push([new W(d,f,0),new W(d,f*.45,p*.85),new W(d,0,p),new W(d,.05,0),new W(d,0,-p),new W(d,f*.45,-p*.85)]),o.push({x:d,z:p,r:t*.042*(u>.85?.85:1)})}e.add(J(Ns(a),n.boat));for(let c of[1,-1]){let u=o.map(h=>{let d=[];for(let f=0;f<8;f++){let p=f/8*Math.PI*2;d.push(new W(h.x,.08+Math.sin(p)*h.r,c*h.z+Math.cos(p)*h.r))}return d});e.add(J(Ns(u),n.black))}e.add(J(Qt(t*.14,t*.12,i*.8),n.boat,0,.1+t*.06,0));let l=J(Qt(.04,t*.06,i*.7),n.glass,t*.07,.15+t*.12,0);return l.rotation.z=.4,e.add(l),e.add(J(Qt(t*.1,.3,i*.5),n.dark,-t*.48,.15,0)),e}function Dr(n){let t=new Vt,e=[];[[5.2,1.35,.15,.2],[4.6,1.45,.55,.55],[3.6,1.6,.9,.85],[2.2,1.7,1,.95],[-1.2,1.7,1,.95],[-2.4,1.85,.6,.6],[-3.4,2.05,.38,.38],[-8.4,2.35,.22,.25]].forEach(([c,u,h,d])=>e.push(Cp(c,u,h,d,Math.min(h,d)*.45))),t.add(J(Ns(e),n.heli)),t.add(J(ae([{y:2.6,x0:-1.6,x1:1.6,hz:.75,c:.3},{y:3.35,x0:-1.3,x1:.9,hz:.55,c:.25}]),n.heli));let s=J(Qt(1.1,.42,1.5),n.glass,4.2,1.92,0);s.rotation.z=-.6,t.add(s),t.add(J(ae([{y:2.3,x0:-9.1,x1:-7.9,hz:.1},{y:4.1,x0:-9.7,x1:-9,hz:.08}]),n.heli)),t.add(J(Qt(.7,.08,2.8),n.heli,-7.6,2.4,0));let r=new Vt;r.position.set(-9.3,3.4,-.2),t.add(r);let a=[];for(let c=0;c<2;c++)a.push(on(Qt(2.7,.18,.04),0,0,0,0,0,c*Math.PI/2+.5));r.add(oi(a,n.black)),t.add(J(Zt(.15,.15,.5,8),n.metal,0,3.55,0));let o=new Vt;o.position.set(0,3.82,0),t.add(o);let l=[];for(let c=0;c<4;c++)l.push(on(Qt(7.6,.05,.5).translate(3.8,0,0),0,0,0,0,c*Math.PI/2+.45,0));o.add(oi(l,n.black)),o.add(J(Zt(.3,.3,.2,10),n.metal,0,0,0)),t.userData.fx={kind:"heli",rotor:o,tail:r,alt:17};for(let c of[-1.25,1.25])t.add(J(Qt(1.2,.35,.6),n.heli,-.6,.9,c*.85)),t.add(J(Zt(.32,.32,.22,12).rotateX(Math.PI/2),n.black,-.6,.32,c));return t.add(J(Zt(.18,.18,.14,10).rotateX(Math.PI/2),n.black,-6.2,.18,0)),t.add(J(Qt(.12,1.6,.1),n.heli,-6.2,1.1,0)),t}function Gp(n){let t=new Vt,e=[];[[1.6,.85,.05,.08],[1.2,.9,.3,.35],[-.6,.95,.35,.4],[-1.2,1,.12,.12],[-3.2,1.05,.06,.08]].forEach(([r,a,o,l])=>e.push(Cp(r,a,o,l,Math.min(o,l)*.4))),t.add(J(Ns(e),n.heli)),t.add(J(Zt(.06,.06,.45,8),n.metal,0,1.55,0));let i=new Vt;i.position.set(0,1.78,0),t.add(i);let s=[];for(let r=0;r<4;r++)s.push(on(Qt(2.8,.04,.14).translate(1.4,0,0),0,0,0,0,r*Math.PI/2+.3,0));i.add(oi(s,n.black)),t.userData.fx={kind:"heli",rotor:i,tail:null,alt:11},t.add(J(Qt(.06,.6,.04),n.heli,-3.1,1.3,0));for(let r of[-.45,.45])t.add(J(Qt(1.8,.05,.05),n.metal,-.1,.05,r)),t.add(J(Qt(.05,.6,.05),n.metal,.4,.35,r*.8),J(Qt(.05,.6,.05),n.metal,-.6,.35,r*.8));return t}var Nr=ge.clamp;function Tc(n,t,e,i,s){let r=new Vt,a=new Ui(n.map(([b,P])=>new wt(b,-P))),o=new wa(a,2);o.rotateX(-Math.PI/2);let l=o.attributes.position,c=[],u=n.map(b=>b[0]),h=n.map(b=>b[1]),d=Math.min(...u),f=Math.max(...u),p=Math.min(...h),x=Math.max(...h);for(let b=0;b<l.count;b++)c.push((l.getX(b)-d)/(f-d),1-(l.getZ(b)-p)/(x-p));o.setAttribute("uv",new re(c,2)),o.translate(0,t,0);let g=J(o,i);g.castShadow=!1,r.add(g);let m=new Ms(a,{depth:e,bevelEnabled:!1,curveSegments:2});return m.rotateX(-Math.PI/2),m.translate(0,t-e-.02,0),r.add(J(m,s)),{g:r,box:{x0:d,x1:f,z0:p,z1:x}}}function Wp(n,t,e,i){let s=t,r=Math.round(t*(n.z1-n.z0)/(n.x1-n.x0)),a=(typeof document!="undefined"?document:null).createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d"),l=s/(n.x1-n.x0);e(o,(h,d)=>[(h-n.x0)*l,(d-n.z0)*l],l,s,r);let u=new ni(a);return u.colorSpace=Xe,u.anisotropy=8,u}function li(n,t,e,i,s,r){n.strokeStyle=s,n.lineWidth=i,n.setLineDash(r||[]),n.beginPath(),e.forEach(([a,o],l)=>{let[c,u]=t(a,o);l?n.lineTo(c,u):n.moveTo(c,u)}),n.stroke(),n.setLineDash([])}function $p(n,t,e,i=9e3){for(let s=0;s<i;s++)n.fillStyle=`rgba(255,255,255,${Math.random()*.035})`,n.fillRect(Math.random()*t,Math.random()*e,3,3)}var to=null;function Lu(n,t=!1){let e=t?"s":"f";if(to=to||{},!to[e]){let a=[],o=(g,m,b,P)=>{let w=[];for(let I=0;I<8;I++){let v=I/8*Math.PI*2;w.push(new W(g,m+Math.sin(v)*P,Math.cos(v)*b))}return w};[[8.6,1.9,.04,.04],[7.4,1.95,.35,.35],[5,2.05,.7,.62],[1,2,1.15,.6],[-4.5,1.95,1.1,.55],[-7.8,1.9,.55,.45]].forEach(g=>a.push(o(...g)));let l=Ns(a),c=new Ee,u=t?6.2:3.8,h=[];for(let g of[1,-1])h.push(2.2,2,0,-3.6,2,g*u,-4.6,2,g*u,2.2,2,0,-4.6,2,g*u,-4.8,2,0);c.setAttribute("position",new re(h,3)),c.computeVertexNormals();let d=[];for(let g of[1,-1])d.push(on(new ne(2.6,2.6,.08),-6.2,3.2,g*.9,g*.35,0,-.2));let f=[];for(let g of[1,-1])f.push(on(new ne(2.2,.06,2.2),-7.4,2,g*1.6,0,0,0));let p=[on(new ne(.15,1.5,.15),6,1.1,0),on(new ne(.2,1.6,.2),-1.5,1.1,1.2),on(new ne(.2,1.6,.2),-1.5,1.1,-1.2)],x=g=>{let m=Vi(g.map(b=>{let P=b.index?b.toNonIndexed():b.clone(),y=new Ee;return y.setAttribute("position",P.attributes.position),y}));return m.computeVertexNormals(),m};to[e]={body:l,wing:x([c,...f]),fin:x(d),gear:x(p)}}let i=new Vt,s=to[e];i.add(J(s.body,n.jet),J(s.wing,n.jet),J(s.fin,n.jet),J(s.gear,n.dark));let r=J(new Bn(.55,10,6),n.glass,4.8,2.5,0);return r.scale.set(2.2,.8,.9),i.add(r),i}function D1(n){let t=new Vt;t.add(J(Zt(.9,1,17,10).rotateZ(Math.PI/2),n.jet,0,2.2,0)),t.add(J(new ne(3,.25,12.6),n.jet,.8,2.7,0)),t.add(J(Zt(3.6,3.6,.6,24),n.white,-1,4.6,0)),t.add(J(new ne(.4,1.6,.4),n.jet,-1,3.6,0));for(let e of[-2.6,-.9,.9,2.6])t.add(J(new ne(1.6,2.4,.1),n.jet,-8,3,e));return t}function N1(n){let t=Lu(n,!0);return t.scale.setScalar(.82),t}function F1(n){let t=new Vt;t.add(J(Zt(1,1.2,15,10).rotateZ(Math.PI/2),n.heli,0,2.2,0)),t.add(J(new ne(2.4,.3,9),n.heli,.5,3.4,0)),t.add(J(new ne(2.6,2.6,.12),n.heli,-7,3.4,0));for(let e of[-4.5,4.5])t.add(J(Zt(.6,.6,3,8).rotateZ(Math.PI/2),n.heli,.8,3.4,e));return t}function U1(n,t){let e=Zt(t,t,.3,8);return e.rotateY(Math.PI/8),e.rotateX(Math.PI/2),J(e,n.panel)}function Xp(n,t,e,i,s){let r=new Vt,a=[],o=[],l=n.L,c=s.deck,u=t.parts[0];r.add(i.hullMesh(t.parts,t.h.T,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let h=u.deckH(.5)+.4,d=Math.max(n.B/2+2,c*.33),f=-(c-d),p=9*Math.PI/180,x=l*.02,g=l*.62,m=[[-l*.012,d*.86],[-l*.012,-d*.7],[l*.1,f*.62],[l*.38,f],[l*.5,f*.97],[l*.6,f*.55],[l*.75,-d*.86],[l*.95,-d*.62],[l*1.035,-d*.28],[l*1.045,d*.08],[l*1.03,d*.46],[l*.88,d*.92],[l*.7,d],[l*.3,d],[l*.05,d*.95]],b=s.elev.map(([U,Y])=>({s:U,x:l*Y,l:21,w:16})),P=Tc(m,h,3.2,null,e.sup),y=P.box,w=Wp(y,2048,(U,Y,tt,ht,xt)=>{U.fillStyle="#41464c",U.fillRect(0,0,ht,xt),$p(U,ht,xt,14e3);let lt=j=>[j,d*.1-(j-x)*Math.tan(p)-c*.12],vt=26,_t=(j,et)=>{let[K,ft]=lt(j);return[K-et*Math.sin(p),ft-et*Math.cos(p)]};li(U,Y,[_t(x,0),_t(g,0)],.5*tt,"#f2f2ee",[6*tt,4*tt]);for(let j of[-vt/2,vt/2])li(U,Y,[_t(x,j),_t(g,j)],.45*tt,"#f2f2ee");li(U,Y,[_t(x,-vt/2-2),_t(x,vt/2+2)],.6*tt,"#f2f2ee");for(let j=0;j<3;j++)li(U,Y,[_t(l*.11+j*13,-vt/2),_t(l*.11+j*13,vt/2)],.25*tt,"#bfc3c7");for(let j of[d*.36,-d*.24])li(U,Y,[[l*.74,j],[l*1,j*.86]],.55*tt,"#202326");for(let j of[-6,8])li(U,Y,[_t(l*.36,j),_t(l*.6,j)],.55*tt,"#202326");if(li(U,Y,[_t(x,-vt/2-3),_t(g,-vt/2-3)],.35*tt,"#c9302c",[3*tt,3*tt]),li(U,Y,[[l*.06,d*.62],[l*.94,d*.62]],.3*tt,"#e3b52b"),b.forEach(j=>{let et=j.s==="s"?d-j.w:j.s==="p"?f*.92:-j.w/2,[K,ft]=Y(j.x-j.l/2,et);U.strokeStyle="#d7d9db",U.lineWidth=.3*tt,U.strokeRect(K,ft,j.l*tt,j.w*tt)}),n.num){U.save();let[j,et]=Y(l*.93,d*.12);U.translate(j,et),U.rotate(Math.PI/2),U.font=`900 ${Math.round(17*tt)}px Arial, sans-serif`,U.fillStyle="#f2f2ee",U.textAlign="center",U.textBaseline="middle",U.fillText(String(n.num).slice(0,3),0,0),U.restore()}});P.g.children[0].material=new Je({map:w,roughness:.88,metalness:.04}),r.add(P.g);let I=[],v=6;for(let[U,Y]of m)I.push([U,Nr(Y*.86,-n.B/2-3,n.B/2+3)]);let T=Tc(m.map(([U,Y])=>[Nr(U,l*.02,l*1),Y*.92]),h-3.2,v,e.sup,e.sup);r.add(T.g);for(let U of[1,-1]){let Y=J(new Te(22,7),e.door,l*(U>0?.24:.56),h-6.5,U*(n.B/2+2.6));Y.rotation.y=U>0?0:Math.PI,Y.castShadow=!1,r.add(Y)}b.forEach((U,Y)=>{if(U.s==="c")return;let tt=U.s==="s"?d+U.w/2-1:f-U.w/2+2,ht=Y===1;r.add(J(new ne(U.l,.8,U.w),e.deckDark,U.x,ht?h-9:h-.4,tt))});let D=l*(1-s.island),R=l*s.islandL,N=s.ford?8.5:10,B=d-N/2-1.5,S=s.ford?22:26,_=ae([{y:h,x0:D-R/2,x1:D+R/2,hz:N/2,c:.8},{y:h+S*.55,x0:D-R/2,x1:D+R/2-1,hz:N/2,c:.8}]),M=new Vt;M.position.z=B,r.add(M),M.add(J(_,e.sup)),M.add(J(ae([{y:h+S*.55,x0:D-R*.42,x1:D+R*.35,hz:N/2*.9,c:.6},{y:h+S*.85,x0:D-R*.4,x1:D+R*.3,hz:N/2*.86,c:.6}]),e.sup)),M.add(J(ae([{y:h+S*.85,x0:D-R*.15,x1:D+R*.38,hz:N/2*1.02,c:.5},{y:h+S,x0:D-R*.12,x1:D+R*.34,hz:N/2*.98,c:.5}]),e.sup));for(let[U,Y,tt]of[[h+S*.93,D-R*.12,D+R*.36],[h+S*.72,D-R*.4,D+R*.33]]){for(let xt of[1,-1]){let lt=J(new Te(tt-Y,1.3),e.win,(Y+tt)/2,U,xt*(N/2*.98+.05));lt.rotation.y=xt>0?0:Math.PI,lt.castShadow=!1,M.add(lt)}let ht=J(new Te(N*.9,1.3),e.win,tt+.1,U,0);ht.rotation.y=Math.PI/2,ht.castShadow=!1,M.add(ht)}if(n.num)for(let U of[1,-1]){let Y=J(new Te(9,4.5),new Je({map:i.hullNumberTex(String(n.num).slice(0,3)),transparent:!0,depthWrite:!1}),D-R*.15,h+S*.33,U*(N/2+.08));Y.rotation.y=U>0?0:Math.PI,Y.castShadow=!1,M.add(Y)}if(s.ford)for(let[U,Y,tt]of[[R*.38,1,.5],[R*.38,-1,-.5],[-R*.14,1,Math.PI-.5],[-R*.14,-1,-Math.PI+.5]]){let ht=U1(e,2.4);ht.position.set(D+U,h+S*.78,Y*(N/2)*.7),ht.rotation.y=tt+Math.PI/2*0,ht.lookAt(new W(D+U+Math.cos(tt)*10,h+S*.78,Y*(N/2)*.7+Math.sin(tt)*10*Y)),M.add(ht)}let C=D+R*.05,E=s.ford?14:17;M.add(J(ae([{y:h+S,x0:C-1.6,x1:C+1.6,hz:1.4,c:.4},{y:h+S+E,x0:C-.35,x1:C+.35,hz:.3,c:.1}]),e.metal));for(let U of[.45,.75])M.add(J(new ne(.3,.25,9-U*4),e.metal,C,h+S+E*U,0));let O=yi(e,a,s.ford?3.6:5.6);if(O.position.set(C,h+S+E,0),M.add(O),!s.ford){let U=yi(e,a,4.4);U.position.set(D-R*.38,h+S*.85,0),M.add(U)}let F=Fs(e,1.1);F.position.set(D-R*.3,h+S*.85,N*.25),M.add(F),M.add(Hn(e,6,C,h+S+E*.75,3.5),Hn(e,6,C,h+S+E*.75,-3.5));let k=[];for(let U=0;U<7;U++)k.push([l*(.97-U*.055),d-9,-2.3]);for(let U=0;U<6;U++)k.push([l*(.45-U*.05),d-9,-2.3]);for(let U=0;U<4;U++)k.push([l*(.98-U*.05),-d*.5,2.4]);k.forEach(([U,Y,tt])=>{if(Math.abs(U-D)<R*.7&&Y>0)return;let ht=Lu(e);ht.position.set(U,h,Y),ht.rotation.y=tt,r.add(ht)});for(let U of[d*.36,-d*.24]){let Y=Lu(e,!0);Y.position.set(l*.8,h,U),r.add(Y)}let H=D1(e);H.position.set(l*.66,h,d-10),H.rotation.y=-2.2,r.add(H);let V=Dr(e);V.position.set(l*.18,h,d-9),V.rotation.y=-1.6,r.add(V);let X=Dr(e);X.position.set(l*.12,h,d-9),X.rotation.y=-1.6,X.userData.fx=null,r.add(X);for(let[U,Y,tt]of[[.98,1,"c"],[.95,-1,"s"],[.03,1,"s"],[.05,-1,"c"]]){let ht=l*U,xt=Y*(Math.abs(Y>0?d:f)*(U>.5?.55:.85)+2);r.add(J(new ne(7,1,7),e.sup,ht,h-4.5,xt));let lt=tt==="c"?ja(e):Ka(e);lt.position.set(ht,h-4,xt),r.add(lt)}return r.traverse(U=>{U.userData&&U.userData.fx&&o.push(Object.assign({o:U,home:U.position.clone(),rot:U.rotation.y},U.userData.fx))}),r.userData={fx:o,anim:a,mastTop:h+S+E,xa:D-R/2,xb:D+R/2,length:l,items:[],conflicts:[],deckZ:()=>h},r}function qp(n,t,e,i,s){let r=new Vt,a=[],o=[],l=n.L,c=s.deck,u=t.parts[0];r.add(i.hullMesh(t.parts,t.h.T,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let h=u.deckH(.5)+.3,d=Math.max(n.B/2,c*.52),f=-(c-d),p=[[-l*.005,d*.96],[-l*.005,f*.96],[l*.8,f],[l*.94,f*.82],[l*1.01,f*.5],[l*1.012,d*.5],[l*.94,d*.82],[l*.8,d]],x=Tc(p,h,2.4,null,e.sup),g=x.box,m=s.elev.map(([E,O])=>({s:E,x:l*O,l:E==="c"?20:15,w:E==="c"?14:13})),b=f*.42,P=Wp(g,2048,(E,O,F,k,H)=>{E.fillStyle="#464b51",E.fillRect(0,0,k,H),$p(E,k,H,11e3),li(E,O,[[l*.02,b],[l*.98,b]],.5*F,"#f2f2ee",[5*F,4*F]),li(E,O,[[l*.02,b-11],[l*.98,b-11]],.3*F,"#f2f2ee"),li(E,O,[[l*.02,d-4],[l*.98,d-4]],.3*F,"#e3b52b");let V=s.spots;for(let X=0;X<V;X++){let U=l*(.1+.8*(X+.5)/V),[Y,tt]=O(U,b),ht=7.5*F;E.strokeStyle="#f2f2ee",E.lineWidth=.35*F,E.beginPath(),E.arc(Y,tt,ht,0,7),E.stroke(),E.font=`700 ${Math.round(5*F)}px Arial`,E.fillStyle="#f2f2ee",E.textAlign="center",E.textBaseline="middle",E.save(),E.translate(Y,tt),E.rotate(Math.PI/2),E.fillText(String(X+1),0,0),E.restore()}if(m.forEach(X=>{let U=X.s==="c"?-X.w/2+b*.2:X.s==="s"?d-X.w:f,[Y,tt]=O(X.x-X.l/2,U);E.strokeStyle="#d7d9db",E.lineWidth=.3*F,E.strokeRect(Y,tt,X.l*F,X.w*F)}),n.num){E.save();let[X,U]=O(l*.9,f*.42);E.translate(X,U),E.rotate(Math.PI/2),E.font=`900 ${Math.round(8*F)}px Arial`,E.fillStyle="#f2f2ee",E.textAlign="center",E.textBaseline="middle",E.fillText(String(n.num).slice(0,4),0,0),E.restore()}});if(x.g.children[0].material=new Je({map:P,roughness:.88,metalness:.04}),r.add(x.g),c>n.B+2){let E=Tc(p.map(([O,F])=>[Nr(O,l*.01,l*.98),Nr(F,-n.B/2-(c-n.B)*.4,n.B/2+(c-n.B)*.4)]),h-2.4,4,e.sup,e.sup);r.add(E.g)}let y=l*s.island,w=l*s.islandL,I=8.5,v=d-I/2-1,T=l>220?19:16,D=new Vt;D.position.z=v,r.add(D),D.add(J(ae([{y:h,x0:y-w/2,x1:y+w/2,hz:I/2,c:.8},{y:h+T*.5,x0:y-w/2+.5,x1:y+w/2-1.2,hz:I/2*.95,c:.7}]),e.sup)),D.add(J(ae([{y:h+T*.5,x0:y+w*.05,x1:y+w*.44,hz:I/2*.92,c:.6},{y:h+T,x0:y+w*.08,x1:y+w*.4,hz:I/2*.88,c:.6}]),e.sup));for(let E of[1,-1]){let O=J(new Te(w*.3,1.2),e.win,y+w*.24,h+T*.88,E*(I/2*.88+.05));O.rotation.y=E>0?0:Math.PI,O.castShadow=!1,D.add(O)}let R=J(new Te(I*.8,1.2),e.win,y+w*.4+.08,h+T*.88,0);R.rotation.y=Math.PI/2,R.castShadow=!1,D.add(R);for(let E=0;E<s.funnels;E++){let O=y-w*(.12+E*.26);D.add(J(ae([{y:h+T*.5,x0:O-3,x1:O+3,hz:I/2*.8,c:.8},{y:h+T*.95,x0:O-3.4,x1:O+1.8,hz:I/2*.7,c:.7}]),e.sup)),D.add(J(new ne(3,.2,I*.5),e.black,O-.8,h+T*.95+.05,0))}let N=y+w*.18,B=12;D.add(J(ae([{y:h+T,x0:N-1.3,x1:N+1.3,hz:1.2,c:.3},{y:h+T+B,x0:N-.3,x1:N+.3,hz:.25,c:.1}]),e.metal)),D.add(J(new ne(.3,.25,7),e.metal,N,h+T+B*.6,0));let S=yi(e,a,4.2);S.position.set(N,h+T+B,0),D.add(S);let _=Fs(e,.9);if(_.position.set(y-w*.42,h+T*.5,1.5),D.add(_),n.num)for(let E of[1,-1]){let O=J(new Te(8,4),new Je({map:i.hullNumberTex(String(n.num).slice(0,4)),transparent:!0,depthWrite:!1}),y+w*.25,h+T*.3,E*(I/2+.08));O.rotation.y=E>0?0:Math.PI,O.castShadow=!1,D.add(O)}m.forEach(E=>{E.s!=="c"&&r.add(J(new ne(E.l,.7,E.w),e.deckDark,E.x,h-.35,E.s==="s"?d+E.w/2-1:f-E.w/2+1))});let M=J(new Te(n.B*.62,h*.42),e.door,-.06,t.h.T+h*.21,0);M.rotation.y=-Math.PI/2,M.castShadow=!1,r.add(M),r.add(J(new ne(.3,.5,n.B*.66),e.metal,-.1,t.h.T+h*.42+.2,0));let C=s.spots;for(let E=0;E<C;E++){let O=l*(.1+.8*(E+.5)/C),F;s.jets&&E%3===1?F=N1(e):s.jets&&E%3===2?F=F1(e):F=Dr(e),E>0&&F.userData.fx&&(F.userData.fx=null),F.position.set(O,h,b),F.rotation.y=Math.PI/2+.6,r.add(F)}for(let[E,O,F]of[[.99,-1,"c"],[.97,1,"s"],[.01,1,"c"],[.01,-1,"s"]]){let k=l*E,H=O*(d*.55);r.add(J(new ne(6,1,6),e.sup,k,h-3.6,H));let V=F==="c"?ja(e):Ka(e);V.position.set(k,h-3.1,H),r.add(V)}return r.traverse(E=>{E.userData&&E.userData.fx&&o.push(Object.assign({o:E,home:E.position.clone(),rot:E.rotation.y},E.userData.fx))}),r.userData={fx:o,anim:a,mastTop:h+T+B,xa:y-w/2,xb:y+w/2,length:l,items:[],conflicts:[],deckZ:()=>h},r}function eo(n,t,e=1){let i=new Vt,s=(t>=450?14.7:12.6)*e,r=s*1.2,a=s*.27,o=t/1e3*(t>=450?45:50)*.95;i.add(J(Zt(s*.47,s*.47,1.6,28),n.sup,0,-.6,0)),i.add(J(ae([{y:0,x0:-r*.5,x1:r*.42,hz:s/2,c:s*.1},{y:a,x0:-r*.48,x1:r*.2,hz:s/2*.93,c:s*.08}]),n.sup));for(let u of[1,-1])i.add(J(Zt(.45*e,.45*e,2.2*e,10).rotateX(Math.PI/2),n.sup,-r*.28,a*.7,u*(s/2+.8)));let l=new Vt;l.position.set(r*.34,a*.45,0),i.add(l);let c=t/1e3*1.1;for(let u of[-s*.27,0,s*.27]){let h=J(Zt(c*.75,c*1.25,o,14),n.metal);h.rotation.z=-Math.PI/2,h.position.set(o/2,0,u),l.add(h),l.add(J(new ne(1.4*e,1.8*e,1.4*e),n.dark,0,0,u))}return l.rotation.z=.035,i.userData.fx={kind:"gun",pv:l,muzzle:o,cal:t,base:0,px:r*.34},i}function Vp(n){let t=new Vt;t.add(J(ae([{y:0,x0:-2.4,x1:2.2,hz:1.7,c:.5},{y:2.4,x0:-2.3,x1:1.2,hz:1.5,c:.5}]),n.sup));for(let e of[-.6,.6]){let i=J(Zt(.09,.13,6.2,8),n.metal,4.2,1.2,e);i.rotation.z=-Math.PI/2,t.add(i)}return t}function O1(n){let t=new Vt;t.add(J(Zt(1.1,1.2,.9,10),n.sup,0,.45,0));for(let e of[-.45,-.15,.15,.45]){let i=J(Zt(.05,.05,2.8,6),n.metal,1.4,1.2,e);i.rotation.z=-Math.PI/2+.4,t.add(i)}return t}function Yp(n,t,e,i,s){let r=new Vt,a=[],o=[],l=n.L,c=t.parts[0],u=s.style==="yamato"?460:406,h=Object.assign({},e,{deck:e.teak});r.add(i.hullMesh(t.parts,t.h.T,{hull:e.paint.hull},{hull:e.hull,deck:e.teak}));let d=B=>c.deckH(Nr(B/l,0,1)),f=B=>c.hb(B,c.deckH(Nr(B/l,0,1))-.001);{let B=[],_=c.stemX(n.D*.98)-1;for(let C of[1,-1]){let E=null;for(let O=0;O<=160;O++){let F=.5+(_-.5)*O/160,k=d(F),H=C*Math.max(.2,f(F)-.15);B.push(F,k,H,F,k+1,H),E&&B.push(E[0],E[1]+1,E[2],F,k+1,H,E[0],E[1]+.5,E[2],F,k+.5,H),E=[F,k,H]}}let M=new Ee;M.setAttribute("position",new re(B,3)),r.add(new ys(M,e.rail))}let[p,x,g]=s.turrets,m=u>=450?1.1:1,b=eo(e,u,m);b.position.set(l*p,d(l*p)+1.6,0),r.add(b);let P=d(l*x)+1.6+3.4;r.add(J(Zt(6.6*m,6.9*m,4,28),e.sup,l*x,P-2.2,0));let y=eo(e,u,m);y.position.set(l*x,P,0),r.add(y);let w=eo(e,u,m);w.position.set(l*g,d(l*g)+1.6,0),w.rotation.y=Math.PI,w.userData.fx.base=Math.PI,r.add(w);let I=l*(g+.07),v=l*(x-.07),T=d(l*.45),D=f(l*.45)*(s.style==="yamato"?.62:.55);r.add(J(ae([{y:T-.3,x0:I,x1:v,hz:D,c:2},{y:T+3,x0:I+.5,x1:v-.5,hz:D*.96,c:2}]),e.sup));let R=T+3,N=R;if(s.style==="iowa"){let B=l*.585;r.add(J(ae([{y:R,x0:B-4,x1:B+4,hz:4.5,c:2.4},{y:R+5,x0:B-4,x1:B+4,hz:4.5,c:2.4}]),e.sup));let S=l*.555,_=[[0,15,9],[5,12,8],[10,10,7],[14.5,8,5.6],[18.5,6,4.4],[22,4.4,3.2]];_.forEach(([H,V,X],U)=>{let Y=_[U+1];if(Y&&(r.add(J(ae([{y:R+H,x0:S-V/2,x1:S+V/2,hz:X/2,c:X*.18},{y:R+Y[0],x0:S-V/2,x1:S+V/2-.4,hz:X/2*.98,c:X*.18}]),e.sup)),r.add(J(new ne(V+1.6,.25,X+1.6),e.sup,S,R+Y[0],0)),U>=2)){let tt=J(new Te(X*.9,1.1),e.win,S+V/2+.03,R+Y[0]-1.1,0);tt.rotation.y=Math.PI/2,tt.castShadow=!1,r.add(tt)}});let M=Ja(e,1.6);M.position.set(S+1,R+22,0),r.add(M),r.add(J(new ne(1.4,1.2,11),e.sup,S+1,R+23.6,0));let C=S-5,E=34;for(let[H,V]of[[1.5,0],[-2,2.4],[-2,-2.4]]){let X=J(Zt(.3,.45,E-3,8),e.sup);X.position.set(C+H*.5,R+(E-3)/2,V*.5),X.rotation.set(V*.025,0,-H*.02),r.add(X)}r.add(J(new ne(.35,.3,10),e.sup,C,R+E-6,0));let O=yi(e,a,4.6);O.position.set(C,R+E-3,0),r.add(O),N=R+E+2,s.funnels.forEach((H,V)=>{let X=l*H,U=V?11:13;r.add(J(ae([{y:R,x0:X-5,x1:X+5,hz:3.6,c:2},{y:R+U,x0:X-5.2,x1:X+3.8,hz:3.4,c:1.9}]),e.sup)),r.add(J(ae([{y:R+U,x0:X-5.4,x1:X+3.6,hz:3.5,c:1.9},{y:R+U+.8,x0:X-5.6,x1:X+2.6,hz:3.3,c:1.8}]),e.black))});let F=l*.36;r.add(J(ae([{y:R,x0:F-7,x1:F+7,hz:D*.6,c:1.5},{y:R+6,x0:F-5,x1:F+6,hz:D*.5,c:1.5}]),e.sup));let k=Ja(e,1.4);k.position.set(F-2,R+6,0),r.add(k),r.add(J(Zt(.35,.5,20,8),e.sup,F+3,R+6+10,0)),r.add(J(new ne(.3,.3,8),e.sup,F+3,R+22,0));for(let H of[1,-1])for(let V=0;V<5;V++){let X=l*(.4+V*.045),U=Vp(e);U.position.set(X,V===2?R+3:R,H*(D-2.6)),U.rotation.y=H*(V<2?-.9:-1.2)*(V<3?1:-1)*0+(H>0?-Math.PI/2.4:Math.PI/2.4),r.add(U)}}else{let B=l*.545,S=[[0,18,14],[6,14,11.5],[12,11,9.5],[18,9,8],[24,7.4,6.8],[29,6,5.6],[33,4.6,4.4]];S.forEach(([H,V,X],U)=>{let Y=S[U+1];if(Y&&(r.add(J(ae([{y:R+H,x0:B-V/2,x1:B+V/2,hz:X/2,c:X*.32},{y:R+Y[0],x0:B-Y[1]/2-.4,x1:B+Y[1]/2+.4,hz:Y[2]/2+.3,c:X*.3}]),e.sup)),U%2===1&&r.add(J(ae([{y:R+Y[0]-.2,x0:B-V/2-.8,x1:B+V/2+.8,hz:X/2+.8,c:X*.3},{y:R+Y[0],x0:B-V/2-.8,x1:B+V/2+.8,hz:X/2+.8,c:X*.3}]),e.sup)),U>=3)){let tt=J(new Te(X*.7,.9),e.win,B+V/2+.05,R+H+2.2,0);tt.rotation.y=Math.PI/2,tt.castShadow=!1,r.add(tt)}});let _=R+33;r.add(J(new ne(3,2.4,4),e.sup,B,_+1.2,0)),r.add(J(Zt(.7,.7,15,10).rotateX(Math.PI/2),e.sup,B-.6,_+2.8,0));let M=Ja(e,1.6);M.position.set(B+1.6,_+2.4,0),r.add(M),r.add(J(Zt(.25,.3,8,6),e.sup,B-1.6,_+6,0)),N=_+10;let C=l*s.funnels[0],E=(H,V,X,U)=>({y:R+H,x0:C-X/2-V,x1:C+X/2-V,hz:U/2,c:U*.42});r.add(J(ae([E(0,0,14,10.5),E(9,3.2,11.5,8.6),E(16,6.4,9,7)]),e.sup)),r.add(J(ae([E(16,6.4,9.2,7.2),E(17,6.8,9.2,7.2)]),e.black));let O=l*.4;r.add(J(ae([{y:R,x0:O-5,x1:O+5,hz:4,c:1.5},{y:R+8,x0:O-3.5,x1:O+3.5,hz:3,c:1.2}]),e.sup)),r.add(J(Zt(.4,.6,22,8),e.sup,O-6,R+11,0)),r.add(J(new ne(.3,.3,10),e.sup,O-6,R+18,0));let F=eo(e,155,.48);F.position.set(l*.6,R+1.2,0),r.add(F),F.userData.fx=null;let k=eo(e,155,.48);k.position.set(l*.335,R+1.2,0),k.rotation.y=Math.PI,r.add(k),k.userData.fx=null;for(let H of[1,-1])for(let V=0;V<3;V++){let X=Vp(e);X.scale.setScalar(.85),X.position.set(l*(.44+V*.04),R,H*(D-2.4)),X.rotation.y=H>0?-Math.PI/2.3:Math.PI/2.3,r.add(X)}}for(let B of[1,-1])for(let S=0;S<8;S++){let _=O1(e);_.position.set(l*(.36+S*.03),T+3.05,B*(D-.9)),_.rotation.y=B>0?-Math.PI/2:Math.PI/2,r.add(_)}return r.add(J(Zt(.08,.1,6,6),e.metal,l*.995,d(l*.99)+3,0),J(Zt(.08,.1,6,6),e.metal,1,d(1)+3,0)),r.traverse(B=>{B.userData&&B.userData.fx&&o.push(Object.assign({o:B,home:B.position.clone(),rot:B.rotation.y},B.userData.fx))}),r.userData={fx:o,anim:a,mastTop:N,xa:I,xb:v,length:l,items:[],conflicts:[],deckZ:d},r}function Zp(n,t,e,i){let s=new Vt,r=[],a=[],o=n.L,l=.9*n.B,c=Pu(o,l),u=90,h=[];for(let M=0;M<=u;M++){let C=M/u*o;h.push(new wt(Math.max(.001,c(C)),C))}let d=new Sa(h,40);d.rotateZ(-Math.PI/2),d.translate(0,l/2,0);let f=d.attributes.position,p=[],x=t.T,g=new Kt("#1c1f22"),m=new Kt("#2a2e31");for(let M=0;M<f.count;M++){let C=f.getY(M)<x-.1?m:g;p.push(C.r,C.g,C.b)}d.setAttribute("color",new re(p,3)),d.computeVertexNormals(),s.add(J(d,e.subBody));let b=o*.22,P=o*.86;s.add(J(ae([{y:l-.5,x0:b,x1:P,hz:l*.2,c:.4},{y:l+.35,x0:b+4,x1:P-3,hz:l*.17,c:.35}]),e.subHull));let y=o*i.sail,w=o*.13,I=6.2,v=1.25,T=new Vt;s.add(T);let D=(M,C)=>({y:M,x0:y-w/2*C,x1:y+w/2*C,hz:v*(.92+.08*C),c:v*.95});T.add(J(ae([D(l-.3,1.04),D(l+I*.5,1),D(l+I,.94)]),e.subHull)),T.add(J(ae([D(l+I,.94),{...D(l+I+.25,.9),hz:v*.7}]),e.subHull));for(let M of[1,-1]){let C=new Ee,E=2.6,O=3,F=[E/2,0,0,-E/2,0,0,-E/2+.5,0,M*O,E/2,0,0,-E/2+.5,0,M*O,E/2-.9,0,M*O];C.setAttribute("position",new re(F,3)),C.computeVertexNormals();let k=new ye(C,e.subFin);k.castShadow=!0,k.position.set(y+w*.18,l+I*.58,M*v),s.add(k);let H=J(new ne(E,.2,.3),e.subHull,y+w*.18,l+I*.58,M*(v+O*.5));H.scale.z=O/.3,s.add(H)}for(let[M,C,E]of[[.28,3.2,.22],[.12,2.4,.3],[-.05,2,.18],[-.2,1.5,.26]])s.add(J(Zt(E*.8,E,C,8),e.subHull,y+w*M,l+I+C/2,0));for(let M=0;M<3;M++)for(let C of[-.95,.95]){let E=J(Zt(.85,.85,.08,18),e.hatch,y-w*.62-M*2.3,l+.4,C);E.castShadow=!1,s.add(E)}let R=o*.05,N=o*.08,B=c(R+N*.3);for(let[M,C]of[[0,3.1],[Math.PI/2,3.6],[Math.PI,3.6],[-Math.PI/2,3.6]]){let E=new Ee,O=B*.6,F=B+C,k=[0,O,0,N,O,0,N*.55,F,0,0,O,0,N*.55,F,0,-N*.1,F,0];E.setAttribute("position",new re(k,3)),E.computeVertexNormals();let H=new ye(E,e.subFin);H.position.set(R,l/2,0),H.rotation.x=M,H.castShadow=!0,s.add(H)}let S=new Vt;S.position.set(-.3,l/2,0),S.rotation.z=Math.PI/2,s.add(S);let _=new Vt;S.add(_),_.add(J(Zt(.55,.05,2.2,14),e.bronze,0,1,0));for(let M=0;M<7;M++){let C=J(new ne(1.9,.1,.7).translate(1.15,0,0),e.bronze,0,.3,0);C.rotation.set(.5,M/7*Math.PI*2,0,"YXZ"),_.add(C)}return r.push({o:_,s:1.4}),s.traverse(M=>{M.userData&&M.userData.fx&&a.push(Object.assign({o:M,home:M.position.clone(),rot:M.rotation.y},M.userData.fx))}),s.userData={fx:a,anim:r,mastTop:l+I+3.2,xa:y-w/2,xb:y+w/2,length:o,items:[],conflicts:[],deckZ:()=>l+.35},s}function Jp(n){let{x0:t,x1:e,yb:i,yt:s=i,z0:r,z1:a,fx:o=0,ax:l=0,ybf:c=i,ytf:u=s}=n,h=new ne(1,1,1),d=h.attributes.position;for(let f=0;f<d.count;f++){let p=d.getX(f),x=d.getY(f),g=d.getZ(f),m=x>0,b=p>0,P=b?m?e-o:e:m?t+l:t,y=b?m?u:c:m?s:i;d.setXYZ(f,P,m?a:r,Math.sign(g)*y)}return h.computeVertexNormals(),h}function Ur(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new ni(i);return s.colorSpace=Xe,s.anisotropy=8,s}function jp(n){return Ur(512,256,(t,e,i)=>{t.clearRect(0,0,e,i),t.font='900 200px "Arial Black", Impact, Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=14,t.strokeStyle="rgba(10,12,14,.9)",t.strokeText(n,e/2,i/2+6),t.fillStyle="#f2f2ee",t.fillText(n,e/2,i/2+6)})}function B1(n){return Ur(1024,128,(t,e,i)=>{t.clearRect(0,0,e,i),t.font="700 84px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ecebe6",t.fillText(n.toUpperCase(),e/2,i/2+4)})}function k1(n,t){return Ur(1024,Math.round(1024*t/n),(e,i,s)=>{e.fillStyle="#3b4046",e.fillRect(0,0,i,s);for(let r=0;r<4e3;r++)e.fillStyle=`rgba(255,255,255,${Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*s,3,3);e.strokeStyle="#f1f1ec",e.lineWidth=8,e.strokeRect(14,14,i-28,s-28),e.beginPath(),e.moveTo(14,s/2),e.lineTo(i-14,s/2),e.setLineDash([40,30]),e.stroke(),e.setLineDash([]),e.strokeStyle="#f2c230",e.lineWidth=10,e.beginPath(),e.arc(i*.52,s/2,Math.min(s*.36,i*.3),0,Math.PI*2),e.stroke(),e.strokeStyle="#f1f1ec",e.lineWidth=8,e.beginPath(),e.moveTo(i*.52-30,s/2-40),e.lineTo(i*.52-30,s/2+40),e.moveTo(i*.52+30,s/2-40),e.lineTo(i*.52+30,s/2+40),e.moveTo(i*.52-30,s/2),e.lineTo(i*.52+30,s/2),e.stroke()})}function Kp(n,t,e){let i=Lr(n);if(i&&i.v.type!=="combatant"){let z={hullMesh:wu,hullNumberTex:jp,canvasTex:Ur},$=i.v.look||{};if(i.v.type==="sub")return Zp(n,t,e,$);if(i.v.type==="carrier")return Xp(n,t,e,z,$);if(i.v.type==="lhd")return qp(n,t,e,z,$);if(i.v.type==="bb")return Yp(n,t,e,z,$)}let s=new Vt,r=[],a=t.parts,o=t.h.T,l=n.L,c=n.D,u=n.hull==="mono",h=l<50;s.add(wu(a,o,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let d=a[0],f=z=>{let $=z/l;return n.hull==="cat"?$<.72?n.B/2:n.B/2*(1-.55*Math.pow(($-.72)/.28,1.4)):$<.5?n.B/2*.98:$<.72?ge.lerp(n.B/2*.98,d.hb(z,c*.999),($-.5)/.22):d.hb(z,d.deckH($)-.001)},p=z=>u?d.deckH(Math.min(1,Math.max(0,z/l))):Math.max(c,n.hull==="tri"?d.deckH(z/l):0),x=z=>u?d.hb(z,d.deckH(z/l)-.001):f(z);if(!u){let z=new Ui,$=40,ct=[];for(let Et=0;Et<=$;Et++)ct.push(Et/$*l*(n.hull==="cat"?.97:.86));z.moveTo(0,-f(0)),ct.forEach(Et=>z.lineTo(Et,-f(Et))),[...ct].reverse().forEach(Et=>z.lineTo(Et,f(Et)));let st=n.hull==="cat"?c*.62:c*.66,mt=new Ms(z,{depth:c-st,bevelEnabled:!1});mt.rotateX(Math.PI/2),mt.translate(0,c,0),s.add(J(mt,e.sup))}if(l>=14&&!n.crewless){let z=[],$=h?.75:1,ct=u?d.stemX(c*.98)-.6:l*(n.hull==="cat"?.95:.84),st=.25,mt=Math.max(12,Math.round((ct-st)/1.5));for(let yt of[1,-1]){let Ct=null;for(let Lt=0;Lt<=mt;Lt++){let St=st+(ct-st)*Lt/mt,ie=p(St),ue=yt*Math.max(.2,x(St)-.12),Le=[St,ie,ue];if(z.push(St,ie,ue,St,ie+$,ue),Ct)for(let me of[$,$*.5])z.push(Ct[0],Ct[1]+me,Ct[2],St,ie+me,ue);Ct=Le}if(yt===1){let Lt=p(st),St=Math.max(.2,x(st)-.12);for(let ie of[$,$*.5])z.push(st,Lt+ie,St,st,Lt+ie,-St)}}let Et=new Ee;Et.setAttribute("position",new re(z,3));let Gt=new ys(Et,e.rail);s.add(Gt)}let g=(z,$,ct=0,st=0)=>(z.position.set($,p($)+st,ct),s.add(z),z),m=n.off||{},b=[],P=(z,$)=>(z.traverse(ct=>{ct.userData.slot=$}),z),y=(z,$,ct)=>{$.forEach(st=>P(st,z)),b.push({slot:z,objs:$,base:ct})},w=n.eq.AF||"none",I=w==="heli"?Math.min(26,l*.2):w==="helideck"?Math.min(20,l*.2):w==="uav"?Math.min(13,l*.16):w==="bay"?15:Math.max(5,l*.1),v=w==="heli"?Math.min(15,l*.11):w==="uav"?Math.min(8,l*.08):0,T=l*.01,D=T+I,R=D+v,N=h?l*.6:l*.64,B=["M1","M2"].map(z=>an[n.eq[z]||"none"]),S=Math.max(B[0].len+B[1].len+4,l*.1),_=R+S;N-_<l*.16&&(_=N-l*.16,S=Math.max(2,_-R)),h&&(_=Math.min(_,l*.38));let M=N-_,C=z=>Math.max(.6,x(z)-(h?.35:.6)),E=p(_),O=p(N),F=l<30?0:l<50?1:l<100?2:l<145?3:4,k=[1,1,2,2,3][F],H=F<=1?2.2:F===2?2.5:2.7,V=k*H,X=Math.min(C(_),C(N))*(u?1:.55),U=Math.min(E,O),Y=U-.3,tt=X*.1/(V+.3),ht=z=>X-tt*(z-Y),xt=n.eq.M==="spy"&&F>0,lt=F===0?1.2:V*.27,vt=xt?Math.min(X*.42,3.8):Math.min(X*.14,1.2),_t=U+V,j=ht(_t);s.add(J(ae([{y:Y,x0:_,x1:N,hz:ht(Y),c:vt},{y:_t,x0:_+.3,x1:N-lt,hz:j,c:vt*.9}]),e.sup));let et=H*1.05,K=F===0?N:N-lt-.5,ft=F===0?M*.75:ge.clamp(M*(F===1?.45:.3),4,Math.min(10,K-_-1)),dt=K-ft,Tt=_t+(F===0?0:et),Mt=_t-.05,zt=F===0?lt:et*.28,Bt=j*.99,$t=ge.clamp(ft*.4,2.2,3.6);F>0&&(s.add(J(ae([{y:Mt,x0:K-$t,x1:K,hz:Bt,c:.3},{y:Tt,x0:K-$t+.1,x1:K-zt,hz:Bt*.95,c:.25}]),e.sup)),s.add(J(ae([{y:Mt,x0:dt,x1:K-$t+.3,hz:j*.72,c:.4},{y:Tt,x0:dt+.25,x1:K-$t+.3,hz:j*.66,c:.35}]),e.sup)),s.add(J(ae([{y:Tt-.02,x0:K-$t,x1:K-zt+.45,hz:Bt*.97,c:.3},{y:Tt+.14,x0:K-$t,x1:K-zt+.45,hz:Bt*.97,c:.3}]),e.sup)));{let z=F===0?Y:Mt,$=Tt-z,ct=F===0?.8:F===1?.95:1.2,st=Tt-.22-ct/2,mt=(st-z)/$,Et=K-zt*mt,Gt=F===0?tt:Bt*.05/$,yt=(F===0?ht(st)-vt*.5:Bt-Bt*.05*mt)-.25,Ct=Math.atan2(zt,$),Lt=J(new Te(yt*2,ct),e.win,Et+.03,st,0);Lt.castShadow=!1,Lt.rotation.y=Math.PI/2,Lt.rotateX(-Ct),s.add(Lt);let St=[],ie=Math.max(3,Math.round(yt*2/1.15));for(let Le=1;Le<ie;Le++)St.push(new ne(.06,ct,.09).rotateZ(Ct).translate(Et+.06,st,-yt+2*yt*Le/ie));let ue=F===0?Math.min(M*.35,4):$t-.5;for(let Le of[1,-1]){let me=F===0?ht(st):Bt-Bt*.05*mt,ze=Et-zt*.2-ue/2-.2,tn=J(new Te(ue,ct),e.win,ze,st,Le*(me+.03));tn.castShadow=!1,tn.rotation.y=Le>0?0:Math.PI,tn.rotateX(-Math.atan(Gt)),s.add(tn);for(let ln=1;ln<Math.max(2,Math.round(ue/1.15));ln++)St.push(new ne(.09,ct,.06).translate(ze-ue/2+ue*ln/Math.max(2,Math.round(ue/1.15)),st,Le*(me+.05)))}s.add(J(Vi(St),e.sup))}if(F>0){let z=[];for(let ct of[.22,.55])for(let st=0;st<Math.min(k,2);st++){let mt=_+M*ct+st*2.2,Et=U+st*H+.95;for(let Gt of[1,-1]){let yt=new Te(.75,1.75);yt.rotateX(-Gt*Math.atan(tt)),Gt<0&&yt.rotateY(Math.PI),yt.translate(mt,Et,Gt*(ht(Et)+.02)),z.push(yt)}}let $=J(Vi(z),e.door);$.castShadow=!1,s.add($)}let Wt=n.eq.M||"navrad",oe=Tt,Z=F===0?N-M*.45:dt+ft*.35,Me=dt,ce=0;if(Wt==="aesa"&&F>0){let z=ge.clamp(M*.17,2,F>=4?5.8:5),$=Math.min(j*.86,F>=4?6:5.2),ct=ge.clamp(l*(F>=4?.1:.09),h?4.5:6,17)+et;Z=dt+.4-z,Me=Z-z,ce=$;let st=Ip(e,r,{x0:Z-z,x1:Z+z,hz:$,mh:ct,L:l});st.position.y=_t-.05,s.add(st),oe=_t+st.userData.top}else if(Wt==="spy"&&F>0){let z=U+V*.55,$=(z-Y)/(_t-Y),ct=vt*(1-.1*$),st=ht(z),mt=Math.min(ct*.6,2.1),Et=N-lt*$,Gt=_+.3*$,yt=new W;for(let[me,ze]of[[Et-ct/2,1],[Gt+ct/2,-1]])for(let tn of[1,-1]){let ln=new W(me,z,tn*(st-ct/2));yt.set(ze,ze>0?lt/(_t-Y)*.7+.05:.05,tn).normalize();let Ln=J((()=>{let Zn=Zt(mt,mt,.3,8);return Zn.rotateY(Math.PI/8),Zn.rotateX(Math.PI/2),Zn})(),e.panel);Ln.position.copy(ln).addScaledVector(yt,.12),Ln.lookAt(ln.clone().addScaledVector(yt,10)),s.add(Ln);let Yn=J((()=>{let Zn=Zt(mt*1.08,mt*1.08,.18,8);return Zn.rotateY(Math.PI/8),Zn.rotateX(Math.PI/2),Zn})(),e.sup);Yn.position.copy(ln).addScaledVector(yt,.02),Yn.lookAt(ln.clone().addScaledVector(yt,10)),s.add(Yn)}let Ct=ge.clamp(l*.105,10,18),Lt=dt-.5,St=new W(Lt-Ct*.22,_t+Ct,0),ie=(me,ze,tn)=>{let ln=ze.clone().sub(me),Ln=J(Zt(tn*.7,tn,ln.length(),8),e.sup);Ln.position.copy(me).add(ze).multiplyScalar(.5),Ln.quaternion.setFromUnitVectors(new W(0,1,0),ln.normalize()),s.add(Ln)};ie(new W(Lt+1.2,_t,0),St,.45);for(let me of[1,-1])ie(new W(Lt-3.4,_t,me*Math.min(j*.6,2.6)),St,.4);for(let me of[.55,.82]){let ze=Lt+1.2-(Lt+1.2-St.x)*me;s.add(J(new ne(.3,.25,me>.6?6:8),e.sup,ze,_t+Ct*me,0)),s.add(Hn(e,3.5,ze,_t+Ct*me,me>.6?2.8:3.8),Hn(e,3.5,ze,_t+Ct*me,me>.6?-2.8:-3.8))}let ue=yi(e,r,1.8);ue.position.set(Lt+1.2-(Lt+1.2-St.x)*.55+1,_t+Ct*.55+.15,0),s.add(ue),s.add(J(Zt(.14,.2,4.5,6),e.sup,St.x,St.y+2.2,0));let Le=Fs(e,.55);Le.position.set(St.x,St.y+.1,0),s.add(Le),Z=Lt,Me=Lt-3.6,ce=0,oe=St.y+4.5}else if(Wt==="radar2d"&&!h){let z=Math.min(M*.12,3.2),$=Math.min(j*.55,3),ct=ge.clamp(l*.075,4,10)+et;Z=dt+.4-z,Me=Z-z,ce=$;let st=Dp(e,r,{x0:Z-z,x1:Z+z,hz:$,mh:ct,L:l});st.position.y=_t-.05,s.add(st),oe=_t+st.userData.top}else{let z=Wt==="radar2d",$=z?ge.clamp(l*.085,2.2,5):ge.clamp(l*.07,1.4,6),ct=Np(e,r,{x:Z,mh:$,L:l,radar:z});ct.position.y=Tt-.05,s.add(ct),oe=Tt+ct.userData.top}if(!h){let z=ge.clamp(l*.006,.4,.8),$=ce>0&&j-ce>z*2.2;for(let ct of[1,-1]){let st=Fs(e,z);st.position.set($?Z:dt+.9,$?_t:Tt,ct*($?(ce+j)/2:j*.5)),s.add(st),s.add(Hn(e,ge.clamp(l*.05,3,7),dt+.4,Tt,ct*j*.55))}}if(!h){let z=Me-.8,$=F>=4?2:1,ct=j*(F>=4?.4:.46),st=ge.clamp(l*.04,2.5,7),mt=ge.clamp(M*($===2?.16:.24),3,10),Et=z-(_+1);$*mt+($-1)*1.2>Et&&(mt=Math.max(2.4,(Et-($-1)*1.2)/$));for(let Gt=0;Gt<$;Gt++){let yt=z-mt/2-Gt*(mt+1.2),Ct=Lp(e,mt,ct,st*(Gt?.9:1));Ct.position.set(yt,_t-.05,0),s.add(Ct)}}let Se=0;if(v>0){let z=w==="heli",$=p(D),ct=z?6:3.8,st=Math.min(C(D)*(u?.94:.62),z?7.4:4.6),mt=Math.min(st*.14,1.1);s.add(J(ae([{y:$-.25,x0:D,x1:R+.5,hz:st,c:mt},{y:$+ct,x0:D+.25,x1:R+.2,hz:st*.9,c:mt*.8}]),e.sup));let Et=st*1.45,Gt=ct*.8,yt=J(new Te(Et,Gt),e.door,D+.06,$+Gt/2-.05,0);yt.rotation.y=-Math.PI/2,yt.rotateX(-.04),yt.castShadow=!1,s.add(yt);let Ct=[];for(let Lt=1;Lt<7;Lt++)Ct.push(new ne(.04,.05,Et*.98).translate(D+.03,$+Gt*Lt/7-.05,0));if(Ct.push(new ne(.12,.25,Et+.4).translate(D+.02,$+Gt+.08,0)),s.add(J(Vi(Ct),e.sup)),Se=$+ct,n.eq.H&&n.eq.H!=="none"){let Lt=D+v*.55,St=Fr(n.eq.H,e,r,C(R));s.add(J(ae([{y:Se-.05,x0:Lt-2.2,x1:Lt+2.2,hz:2.1,c:.6},{y:Se+.55,x0:Lt-2,x1:Lt+2,hz:1.9,c:.5}]),e.sup)),St&&(St.position.set(Lt,Se+.55,0),s.add(St))}}let Ft=["M1","M2"].some(z=>n.eq[z]==="bay"),Ne=v>0&&!Ft&&_-R>3,jt=Ne?Math.max(p(R),p(_))+H:0,te=Ne?Math.min(X,C(R)*(u?.94:.62)):0;if(Ne){let z=Math.min(p(R),p(_))-.3,$=te*.1/(V+.3);s.add(J(ae([{y:z,x0:R+.3,x1:_+.3,hz:te,c:.3},{y:jt,x0:R+.3,x1:_+.3,hz:te-$*(jt-z),c:.3}]),e.sup)),s.add(J(new ne(_-R,.04,(te-$*(jt-z))*1.9).translate((_+R)/2+.3,jt+.01,0),e.deckDark))}let G=z=>Ne&&z>R-1&&z<_+1?jt-p(z):0;if(w==="heli"||w==="helideck"||w==="uav"){let z=C(T+I/2)*2*.98,$=J(new Te(I,z),new Je({map:k1(I,z),roughness:.85,metalness:.05}));$.rotation.x=-Math.PI/2,$.position.set(T+I/2,p(T+I/2)+.04,0),$.castShadow=!1,s.add($),g(w!=="uav"?Dr(e):Gp(e),T+I*.5)}else if(w!=="none"){let z=T+I*.55,$=z+(m.AF||0),ct=Fr(w,e,r,C($),!0);ct&&(g(ct,$),y("AF",[ct],z))}let A=N+(l-N)*(h?.42:.4),rt=N+Math.max(2.5,(l-N)*.11);if(n.eq.A&&n.eq.A!=="none"){let z=A+(m.A||0),$=Fr(n.eq.A,e,r,C(z));$&&(g($,z),y("A",[$],A))}if(n.eq.B&&n.eq.B!=="none"){let z=rt+(m.B||0),$=Fr(n.eq.B,e,r,C(z)),ct=an[n.eq.B];if($)if(ct.kind!=="vls"){let st=Math.max(2.5,ct.len*.7),mt=J(Jp({x0:z-st/2,x1:z+st/2,yb:Math.min(C(z),2.6),z0:p(z)-.2,z1:p(z)+1.6,fx:.5}),e.sup);s.add(mt),g($,z,0,1.6),y("B",[$,mt],rt)}else g($,z+ct.len*.25),y("B",[$],rt)}if(!h&&l>=60&&n.eq.A&&n.eq.A!=="none"&&an[n.eq.A].kind!=="vls"){let z=an[n.eq.A],$=A+(m.A||0)+Math.max(z.len*.45,2.5)+1.2;if($<l*.9){let st=Math.min(x($)*.85,6),mt=st/Math.sin(1),Et=ge.clamp(l*.008,.7,1.3),Gt=p($)+Et/2-.05;for(let yt of[1,-1]){let Ct=J(new ne(mt,Et,.14).translate(-mt/2,0,0),e.sup,$,Gt,0);Ct.rotation.y=yt*1,s.add(Ct)}}}if(n.eq.BR&&n.eq.BR!=="none"){let z=Fr(n.eq.BR,e,r,X);z&&(z.position.set(K-(F===0?1.2:1.9),Tt,0),s.add(z))}let At=_-1;["M1","M2"].forEach(z=>{let $=n.eq[z];if(!$||$==="none")return;let ct=an[$],st=Math.max(ct.len,3),mt=At-st/2,Et=mt+(m[z]||0);if(At-=st+1.5,$==="bay"){let yt=g(Qa(e),Et,-1.4),Ct=g(Qa(e),Et,1.4);y(z,[yt,Ct],mt);return}let Gt=Fr($,e,r,C(Et));Gt&&(g(Gt,Et,0,G(Et)),y(z,[Gt],mt))});let bt=Array.isArray(n.eq.SD)?n.eq.SD:[];if(bt.includes("rhib")){let z=h?ge.clamp(l*.12,3.8,5.5):ge.clamp(l*.055,6,9.5),$=z*.18,ct=_+M*(h?.3:.35),st=U+(h?.35:H*.5),mt=U-.3,Et=U+V,Gt=(X-X*.9)/(Et-mt),yt=Lt=>X-(X-X*.9)*(Lt-mt)/(Et-mt),Ct=Math.min(V-(st-U)-.25,z*.22+.9);for(let Lt of[-1,1]){let St=yt(st+Ct/2),ie=Hp(e,z);ie.position.set(ct,st+z*.12,Lt*(St+$*.45)),s.add(ie),ie.userData.fx={kind:"boat",side:Lt,len:z,out:$*2.4};let ue=J(new Te(z*1.18,Ct),e.door,ct,st+Ct/2-.2,Lt*(St+.03));ue.castShadow=!1,ue.rotation.y=Lt>0?0:Math.PI,ue.rotateX(-Math.atan(Gt)),s.add(ue);let Le=st+Ct-.1;for(let me of[-.3,.3])s.add(J(new ne(.22,.22,$*2.1),e.sup,ct+me*z,Le,Lt*(yt(Le)+$*.9))),s.add(J(Zt(.025,.025,Le-st-z*.15,4),e.metal,ct+me*z,(Le+st+z*.15)/2,Lt*(St+$*.45)));if(h)break}}if(bt.includes("tt3"))for(let z of[-1,1]){let $=kp(e),ct=_-2.2;$.position.set(ct,p(ct)+G(ct),z*((Ne?te*.9:C(_))-1.2)),$.rotation.y=z*.5,s.add($)}if(bt.includes("decoy"))for(let z of[-1,1]){let $=zp(e);$.position.set(F===0?_+.8:dt-.9,U+V,z*(ht(U+V)-.7)),s.add($)}let It=n.eq.SN||"none";if(It==="sonarH"||It==="sonarHT"){let z=J(new Bn(1,20,12),e.hull,l*.83,-.35,0);z.scale.set(Math.min(6,l*.05),Math.min(1.6,l*.011),Math.min(1.6,l*.011)),s.add(z)}if(It==="sonarT"||It==="sonarHT"){let z=J(Jp({x0:.4,x1:4.6,yb:1.2,yt:1,z0:p(2.5)-.1,z1:p(2.5)+1.6,fx:.4}),e.sup);(w==="none"||w==="bay")&&s.add(z)}if(n.num){let z=jp(String(n.num).slice(0,4)),$=l*(h?.78:.82),ct=p($),st=ct-o,mt=Math.max(.5,Math.min(st*.62,h?1.2:4.5)),Et=o+st*.55,Gt=new Je({map:z,transparent:!0,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),yt=n.hull==="cat"?c*.62:c*.66;for(let Ct of[1,-1]){let Lt=n.hull==="cat"?a.reduce((me,ze)=>Ct*ze.y0>Ct*me.y0?ze:me):d,St=(me,ze)=>{let tn=Lt.y0*Ct+Lt.hb(me-Lt.x0,ze-Lt.z0);return!u&&ze>yt&&me<l*(n.hull==="cat"?.97:.86)&&(tn=Math.max(tn,f(me))),tn};if(St($,Et)<=.1)continue;let ie=new Te(mt*2,mt,16,6),ue=ie.attributes.position;for(let me=0;me<ue.count;me++){let ze=ue.getX(me),tn=ue.getY(me),ln=$+ze*Ct,Ln=Et+tn;ue.setXYZ(me,ln,Ln,Ct*(St(ln,Ln)+.06))}ie.computeVertexNormals();let Le=new ye(ie,Gt);Le.renderOrder=2,s.add(Le)}}if(n.name&&u){let z=B1(n.name.slice(0,24)),$=Math.min(d.hb(.05,c*.95)*1.6,14),ct=$/8,st=new ye(new Te($,ct),new Je({map:z,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));st.position.set(-.03,Math.min(c*.86,o+(c-o)*.6),0),st.rotation.y=-Math.PI/2,s.add(st)}let Nt=[{id:"house",a:_,b:N}];v>0&&Nt.push({id:"hangar",a:D,b:R}),(w==="heli"||w==="helideck"||w==="uav")&&Nt.push({id:"flight",a:T,b:D});let pt=new ei,gt=b.map(z=>(pt.makeEmpty(),z.objs.forEach($=>pt.expandByObject($)),{slot:z.slot,base:z.base,a:pt.min.x,b:pt.max.x,z:pt.min.y,w:Math.max(Math.abs(pt.min.z),Math.abs(pt.max.z)),objs:z.objs,bad:[]}));gt.forEach((z,$)=>{Nt.forEach(st=>{!(z.slot==="AF"&&st.id==="flight")&&z.a<st.b-.3&&z.b>st.a+.3&&z.bad.push(st.id)}),gt.forEach((st,mt)=>{mt!==$&&z.a<st.b-.2&&z.b>st.a+.2&&z.bad.push("item:"+st.slot)});let ct=(z.a+z.b)/2;(z.b>d.stemX(p(Math.min(l,z.b)))-.3||z.w>x(Math.min(l*.999,z.b))+.4||z.a<.2)&&z.bad.push("edge")});let Dt=gt.filter(z=>z.bad.length);Dt.forEach(z=>{let $=new ei;z.objs.forEach(Et=>$.expandByObject(Et));let ct=$.getSize(new W),st=$.getCenter(new W),mt=new ye(new ne(ct.x+.4,ct.y+.4,ct.z+.4),new Ni({color:16726832,transparent:!0,opacity:.32,depthWrite:!1}));mt.position.copy(st),mt.userData.slot=z.slot,mt.userData.warn=!0,s.add(mt)});let q=[];return s.traverse(z=>{z.userData&&z.userData.fx&&q.push(Object.assign({o:z,home:z.position.clone(),rot:z.rotation.y},z.userData.fx))}),s.userData={fx:q,anim:r,mastTop:oe,xa:_,xb:N,length:l,items:gt.map(({objs:z,...$})=>$),conflicts:Dt.map(z=>({slot:z.slot,bad:z.bad})),deckZ:p},s}function Fr(n,t,e,i,s){let r=an[n];if(!r)return null;switch(r.kind){case"gun":return Fp(t,r.cal,s);case"rws":return Up(t,!r.small,s);case"ciws":return ja(t);case"sam":return Ka(t);case"vls":return Op(t,r.cells,i*1.4);case"ssm":return Bp(t,r.n);case"eoir":return Pp(t);case"radar":return yi(t,e,2.4);case"bay":{let a=new Vt,o=Qa(t);o.position.z=-1.4;let l=Qa(t);return l.position.z=1.4,a.add(o,l),a}default:return null}}function Qp(n,t,e){let i=t[n]||t.haze,s=Ur(256,256,(o,l,c)=>{let u=o.createImageData(l,c);for(let h=0;h<u.data.length;h+=4){let d=200+Math.random()*55;u.data[h]=u.data[h+1]=u.data[h+2]=d,u.data[h+3]=255}o.putImageData(u,0,0)});s.colorSpace=ai,s.wrapS=s.wrapT=Ii,s.repeat.set(6,6);let r=o=>new Je(Object.assign({roughness:.62,metalness:.18,roughnessMap:s,envMapIntensity:.7},o)),a=Ur(256,256,(o,l,c)=>{o.fillStyle="#4b5258",o.fillRect(0,0,l,c),o.fillStyle="#1b1e21";for(let u=0;u<4;u++)for(let h=0;h<5;h++)o.beginPath(),o.arc(30+h*49,40+u*58,18,0,7),o.fill()});return{paint:i,hull:r({vertexColors:!0,color:"#ffffff"}),deck:r({color:new Kt(i.deck).multiplyScalar(.78),roughness:.9,metalness:.02,side:wn}),deckDark:r({color:"#3a3f44",roughness:.8}),hatch:r({color:"#5d656c",roughness:.7}),sup:r({color:new Kt(i.hull).offsetHSL(0,-.02,.03)}),metal:r({color:"#3f454a",roughness:.45,metalness:.6}),dark:r({color:"#121417",roughness:.3,metalness:.4}),glass:new Je({color:"#0b1219",roughness:.08,metalness:.9,envMapIntensity:1.2}),win:new Je({color:"#22313f",roughness:.12,metalness:.55,envMapIntensity:1.5}),panel:r({color:"#2b3036",roughness:.5,metalness:.3,side:wn}),white:r({color:"#e9ebe8",roughness:.5,metalness:.05}),rail:new mr({color:"#c3c9ce",transparent:!0,opacity:.85}),black:r({color:"#1a1c1e",roughness:.7,metalness:.1}),door:r({color:"#4c5359",roughness:.7}),canister:r({color:"#7b8389",roughness:.55}),container:r({color:"#6b7768",roughness:.7}),containerDark:r({color:"#566152",roughness:.75}),boat:r({color:"#7d858b",roughness:.6}),heli:r({color:"#6f777e",roughness:.55}),cells:new Je({map:a,roughness:.7}),jet:r({color:"#8b939a",roughness:.5}),teak:r({color:"#6e6149",roughness:.88,metalness:0,side:wn}),subBody:r({vertexColors:!0,color:"#ffffff",roughness:.75,metalness:.05}),subHull:r({color:"#1c1f22",roughness:.75,metalness:.05}),subFin:r({color:"#1c1f22",roughness:.75,metalness:.05,side:wn}),bronze:r({color:"#9c7a45",roughness:.35,metalness:.8})}}var tm={type:"change"},Nu={type:"start"},nm={type:"end"},Ac=new ts,em=new hn,z1=Math.cos(70*ge.DEG2RAD),Qe=new W,Pn=2*Math.PI,Re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Du=1e-6,Rc=class extends Da{constructor(t,e=null){super(t,e),this.state=Re.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:as.ROTATE,MIDDLE:as.DOLLY,RIGHT:as.PAN},this.touches={ONE:os.ROTATE,TWO:os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new Un,this._lastTargetPosition=new W,this._quat=new Un().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mr,this._sphericalDelta=new Mr,this._scale=1,this._panOffset=new W,this._rotateStart=new wt,this._rotateEnd=new wt,this._rotateDelta=new wt,this._panStart=new wt,this._panEnd=new wt,this._panDelta=new wt,this._dollyStart=new wt,this._dollyEnd=new wt,this._dollyDelta=new wt,this._dollyDirection=new W,this._mouse=new wt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=G1.bind(this),this._onPointerDown=H1.bind(this),this._onPointerUp=V1.bind(this),this._onContextMenu=J1.bind(this),this._onMouseWheel=X1.bind(this),this._onKeyDown=q1.bind(this),this._onTouchStart=Y1.bind(this),this._onTouchMove=Z1.bind(this),this._onMouseDown=W1.bind(this),this._onMouseMove=$1.bind(this),this._interceptControlDown=j1.bind(this),this._interceptControlUp=K1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Re.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tm),this.update(),this.state=Re.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Qe.copy(e).sub(this.target),Qe.applyQuaternion(this._quat),this._spherical.setFromVector3(Qe),this.autoRotate&&this.state===Re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Pn:i>Math.PI&&(i-=Pn),s<-Math.PI?s+=Pn:s>Math.PI&&(s-=Pn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Qe.setFromSpherical(this._spherical),Qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Qe.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new W(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new W(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ac.origin.copy(this.object.position),Ac.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ac.direction))<z1?this.object.lookAt(this.target):(em.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ac.intersectPlane(em,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Du||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Du||this._lastTargetPosition.distanceToSquared(this.target)>Du?(this.dispatchEvent(tm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Pn/60*this.autoRotateSpeed*t:Pn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Qe.setFromMatrixColumn(e,0),Qe.multiplyScalar(-t),this._panOffset.add(Qe)}_panUp(t,e){this.screenSpacePanning===!0?Qe.setFromMatrixColumn(e,1):(Qe.setFromMatrixColumn(e,0),Qe.crossVectors(this.object.up,Qe)),Qe.multiplyScalar(t),this._panOffset.add(Qe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Qe.copy(s).sub(this.target);let r=Qe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new wt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function H1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function G1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function V1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nm),this.state=Re.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function W1(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case as.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Re.DOLLY;break;case as.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Re.ROTATE}break;case as.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Re.PAN}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Nu)}function $1(n){switch(this.state){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function X1(n){this.enabled===!1||this.enableZoom===!1||this.state!==Re.NONE||(n.preventDefault(),this.dispatchEvent(Nu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(nm))}function q1(n){this.enabled!==!1&&this._handleKeyDown(n)}function Y1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case os.ROTATE:if(this.enableRotate===!1){this.state=Re.NONE;break}this._handleTouchStartRotate(n),this.state=Re.TOUCH_ROTATE;break;case os.PAN:if(this.enablePan===!1){this.state=Re.NONE;break}this._handleTouchStartPan(n),this.state=Re.TOUCH_PAN;break;default:this.state=Re.NONE}break;case 2:switch(this.touches.TWO){case os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Re.TOUCH_DOLLY_PAN;break;case os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Re.TOUCH_DOLLY_ROTATE;break;default:this.state=Re.NONE}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Nu)}function Z1(n){switch(this._trackPointer(n),this.state){case Re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Re.NONE}}function J1(n){this.enabled!==!1&&n.preventDefault()}function j1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function K1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Cc=class extends ye{constructor(t,e={}){super(t),this.isWater=!0;let i=this,s=e.textureWidth!==void 0?e.textureWidth:512,r=e.textureHeight!==void 0?e.textureHeight:512,a=e.clipBias!==void 0?e.clipBias:0,o=e.alpha!==void 0?e.alpha:1,l=e.time!==void 0?e.time:0,c=e.waterNormals!==void 0?e.waterNormals:null,u=e.sunDirection!==void 0?e.sunDirection:new W(.70707,.70707,0),h=new Kt(e.sunColor!==void 0?e.sunColor:16777215),d=new Kt(e.waterColor!==void 0?e.waterColor:8355711),f=e.eye!==void 0?e.eye:new W(0,0,0),p=e.distortionScale!==void 0?e.distortionScale:20,x=e.side!==void 0?e.side:gi,g=e.fog!==void 0?e.fog:!1,m=new hn,b=new W,P=new W,y=new W,w=new we,I=new W(0,0,-1),v=new Ue,T=new W,D=new W,R=new Ue,N=new we,B=new un,S=new Sn(s,r,{type:zn}),_={name:"MirrorShader",uniforms:Cs.merge([kt.fog,kt.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new we},sunColor:{value:new Kt(8355711)},sunDirection:{value:new W(.70707,.70707,0)},eye:{value:new W},waterColor:{value:new Kt(5592405)}}]),vertexShader:`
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
				}`},M=new An({name:_.name,uniforms:Cs.clone(_.uniforms),vertexShader:_.vertexShader,fragmentShader:_.fragmentShader,lights:!0,side:x,fog:g});M.uniforms.mirrorSampler.value=S.texture,M.uniforms.textureMatrix.value=N,M.uniforms.alpha.value=o,M.uniforms.time.value=l,M.uniforms.normalSampler.value=c,M.uniforms.sunColor.value=h,M.uniforms.waterColor.value=d,M.uniforms.sunDirection.value=u,M.uniforms.distortionScale.value=p,M.uniforms.eye.value=f,i.material=M,i.onBeforeRender=function(C,E,O){if(P.setFromMatrixPosition(i.matrixWorld),y.setFromMatrixPosition(O.matrixWorld),w.extractRotation(i.matrixWorld),b.set(0,0,1),b.applyMatrix4(w),T.subVectors(P,y),T.dot(b)>0)return;T.reflect(b).negate(),T.add(P),w.extractRotation(O.matrixWorld),I.set(0,0,-1),I.applyMatrix4(w),I.add(y),D.subVectors(P,I),D.reflect(b).negate(),D.add(P),B.position.copy(T),B.up.set(0,1,0),B.up.applyMatrix4(w),B.up.reflect(b),B.lookAt(D),B.far=O.far,B.updateMatrixWorld(),B.projectionMatrix.copy(O.projectionMatrix),N.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),N.multiply(B.projectionMatrix),N.multiply(B.matrixWorldInverse),m.setFromNormalAndCoplanarPoint(b,P),m.applyMatrix4(B.matrixWorldInverse),v.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let F=B.projectionMatrix;R.x=(Math.sign(v.x)+F.elements[8])/F.elements[0],R.y=(Math.sign(v.y)+F.elements[9])/F.elements[5],R.z=-1,R.w=(1+F.elements[10])/F.elements[14],v.multiplyScalar(2/v.dot(R)),F.elements[2]=v.x,F.elements[6]=v.y,F.elements[10]=v.z+1-a,F.elements[14]=v.w,f.setFromMatrixPosition(O.matrixWorld);let k=C.getRenderTarget(),H=C.xr.enabled,V=C.shadowMap.autoUpdate;i.visible=!1,C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(S),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(E,B),i.visible=!0,C.xr.enabled=H,C.shadowMap.autoUpdate=V,C.setRenderTarget(k);let X=O.viewport;X!==void 0&&C.state.viewport(X)}}};var no=class n extends ye{constructor(){let t=n.SkyShader,e=new An({name:t.name,uniforms:Cs.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:dn,depthWrite:!1});super(new ne(1,1,1),e),this.isSky=!0}};no.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new W},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var Q1=n=>n<=0?0:n>=1?1:n*n*(3-2*n),ci=(n,t,e)=>Q1((n-t)/(e-t));function im(n){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createRadialGradient(64,64,0,64,64,64);if(n==="flash"?(i.addColorStop(0,"rgba(255,255,235,1)"),i.addColorStop(.25,"rgba(255,214,120,.95)"),i.addColorStop(.6,"rgba(255,120,30,.35)"),i.addColorStop(1,"rgba(255,80,0,0)")):(i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.45,"rgba(255,255,255,.45)"),i.addColorStop(1,"rgba(255,255,255,0)")),e.fillStyle=i,e.fillRect(0,0,128,128),n==="smoke")for(let r=0;r<26;r++)e.fillStyle=`rgba(0,0,0,${Math.random()*.08})`,e.beginPath(),e.arc(30+Math.random()*68,30+Math.random()*68,6+Math.random()*14,0,7),e.fill();let s=new ni(t);return s.colorSpace=Xe,s}function sm(n){let t=im("smoke"),e=im("flash"),i=[],s=[];function r(S){let _=s.pop(),M=S.kind==="flash";_||(_=new pr(new vs({transparent:!0,depthWrite:!1})));let C=_.material;C.map=M?e:t,C.blending=M?Oi:ls,C.color.set(S.color||(M?16777215:14672870)),C.opacity=S.alpha==null?.8:S.alpha,C.toneMapped=!M,C.needsUpdate=!0,C.rotation=Math.random()*6.3,_.position.copy(S.p),_.scale.setScalar(S.s||1),_.renderOrder=M?5:4,n.add(_),i.push({sp:_,v:(S.v||new W).clone(),age:0,life:S.life||2,s0:S.s||1,grow:S.grow==null?2:S.grow,a0:C.opacity,drag:S.drag==null?.6:S.drag,rise:S.rise||0})}function a(S){for(let _=i.length-1;_>=0;_--){let M=i[_];M.age+=S;let C=M.age/M.life;if(C>=1){n.remove(M.sp),s.push(M.sp),i.splice(_,1);continue}M.v.multiplyScalar(Math.max(0,1-M.drag*S)),M.v.y+=M.rise*S,M.sp.position.addScaledVector(M.v,S),M.sp.scale.setScalar(M.s0*(1+M.grow*C)),M.sp.material.opacity=M.a0*(1-C)*(C<.08?C/.08:1)}}let o=null,l=null,c=[],u=[],h=!1,d=!1,f=new W,p=new W;function x(){u=[],h=!1,d=!1,c.forEach(S=>{S.o.position.copy(S.home),S.o.rotation.set(0,S.rot,0),S.kind==="gun"&&(S.pv.rotation.z=.06,S.pv.position.x=S.px)}),i.forEach(S=>{n.remove(S.sp),s.push(S.sp)}),i.length=0,y.forEach(S=>n.remove(S)),y.length=0}function g(S,_){x(),o=S,l=_,c=S&&S.userData.fx||[]}let m=S=>c.filter(_=>_.kind===S);function b(S){let _=m("heli")[0];if(!_)return;let M=_.o.position.clone(),C=l.B||l.L/7,E=_.alt,O=new W(_.home.x+l.L*.1,_.home.y+E,C/2+Math.max(9,l.L*.07)),F=0;h=S,u=u.filter(k=>k.tag!=="heli"),u.push({tag:"heli",it:_,step(k){F+=k;let H=S?Math.min(1,F/2.2):1-ci(F,9,12);if(_.rotor.rotation.y+=k*22*H,_.tail&&(_.tail.rotation.z+=k*60*H),S){let tt=ci(F,2.5,5),ht=ci(F,5,11),xt=_.home.clone();return xt.y+=6*tt,xt.lerp(O,ht),xt.y=_.home.y+6*tt+(O.y-_.home.y-6)*ht,xt.y+=Math.sin(F*1.3)*.25*ht,_.o.position.copy(xt),_.o.rotation.z=-.12*Math.sin(Math.PI*ht),_.o.rotation.x=.1*Math.sin(Math.PI*ht),F>2&&F<5.5&&Math.random()<k*22&&(_.o.getWorldPosition(f),f.y=.4,r({p:f.add(p.set((Math.random()-.5)*10,0,(Math.random()-.5)*10)),v:p.set((Math.random()-.5)*6,.6,(Math.random()-.5)*6),s:3,life:1.6,alpha:.25,grow:1.5})),!1}let V=ci(F,0,6),X=ci(F,6,9),U=_.home.clone();U.y+=6;let Y=M.clone().lerp(U,V);return Y.y=M.y+(U.y-M.y)*V-6*X,_.o.position.copy(Y),_.o.rotation.z=.1*Math.sin(Math.PI*V),_.o.rotation.x=-.08*Math.sin(Math.PI*V),F>12.5}})}function P(){let S=m("gun").sort((k,H)=>H.cal-k.cal)[0];if(!S)return;u=u.filter(k=>k.tag!=="gun"),S.o.rotation.y=S.rot,S.pv.rotation.z=.06;let _=S.rot===0?-.5:.5,M=ge.clamp(S.cal/76,.4,2),C=[1.6,2.5,3.4],E=0,O=0;u.push({tag:"gun",step(k){E+=k;let H=ci(E,0,1.4)*(1-ci(E,4.6,6));S.o.rotation.y=S.rot+_*H,S.pv.rotation.z=.06+.16*H;let V=0;return C.forEach((X,U)=>{let Y=E-X;Y>=0&&Y<.45&&(V=Math.max(V,Y<.05?Y/.05:1-(Y-.05)/.4)),Y>=0&&O<=U&&(O=U+1,F())}),S.pv.position.x=S.px-V*.3*M,E>6.2}});function F(){S.pv.updateWorldMatrix(!0,!1);let k=S.pv.localToWorld(new W(S.muzzle+.2,0,0)),H=S.pv.localToWorld(new W(S.muzzle+1.2,0,0)).sub(k).normalize();r({kind:"flash",p:k.clone().addScaledVector(H,1.5*M),s:7*M,life:.18,grow:.5,alpha:1}),r({kind:"flash",p:k.clone().addScaledVector(H,4.5*M),s:5*M,life:.12,grow:.3,alpha:1}),r({kind:"flash",p:k.clone(),s:3*M,life:.1,grow:.2,alpha:.9});for(let V=0;V<14;V++)r({p:k.clone().addScaledVector(H,(1+V*.55)*M),v:H.clone().multiplyScalar((8-V*.6)*M).add(p.set((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2)),s:(1.4+V*.25)*M,life:2.6+Math.random(),alpha:.55,grow:2.4,drag:1.1,rise:.4,color:13948630})}}let y=[],w=0;function I(S){let _=new Vt,M=S*.045,C=new Je({color:15264488,roughness:.5}),E=new Je({color:2764080,roughness:.6}),O=new ye(new ns(M,M,S*.82,10),C);O.position.y=S*.41,_.add(O);let F=new ye(new pa(M,S*.18,10),E);F.position.y=S*.91,_.add(F);for(let H=0;H<4;H++){let V=new ye(new ne(M*2.6,S*.1,.04),C);V.position.y=S*.06,V.rotation.y=H*Math.PI/2,V.position.x=Math.cos(H*Math.PI/2)*M,V.position.z=-Math.sin(H*Math.PI/2)*M,_.add(V)}let k=new pr(new vs({map:e,blending:Oi,transparent:!0,depthWrite:!1,toneMapped:!1}));return k.scale.set(M*9,M*16,1),k.position.y=-M*5,_.add(k),_.userData.flame=k,_}function v(){let S=m("vls")[0],_=o.localToWorld(new W(1,0,0)).sub(o.localToWorld(new W(0,0,0))).normalize();if(S){let F=S.cells[w++*5%S.cells.length];S.o.updateWorldMatrix(!0,!1);let k=S.o.localToWorld(new W(F[0],S.top,F[1]));return T(k,new W(0,1,0),p.copy(_).setY(.35).normalize().clone(),!0)}let M=m("ssm")[0];if(!M)return;let C=M.racks[w++%M.racks.length];C.rack.updateWorldMatrix(!0,!1);let E=C.rack.localToWorld(new W(C.x,C.y,C.z)),O=C.rack.localToWorld(new W(C.x,C.y,C.z+1)).sub(E).normalize();T(E,O,O.clone().setY(.06).normalize(),!1)}function T(S,_,M,C){let E=C?5.6:5,O=I(E);O.position.copy(S).addScaledVector(_,C?-E*.6:-E*.5),n.add(O),y.push(O);for(let tt=0;tt<4;tt++)r({kind:"flash",p:S.clone().addScaledVector(_,.6+tt*.4),s:4-tt*.6,life:.35,grow:.8,alpha:1});for(let tt=0;tt<(C?22:14);tt++){let ht=Math.random()*6.3,xt=3+Math.random()*7;r({p:S.clone().addScaledVector(_,C?.5:-1),v:p.set(Math.cos(ht)*xt,1+Math.random()*5,Math.sin(ht)*xt).addScaledVector(_,C?0:-6),s:2.4+Math.random()*1.6,life:3+Math.random()*2,alpha:.7,grow:2.6,drag:.9,rise:.5,color:14869731})}let F=0,k=C?0:25,H=0,V=O.position,X=_.clone(),U=new W(0,1,0),Y=C?1.1:.5;u.push({tag:"msl"+w,step(tt){if(F+=tt,O.parent){for(k=Math.min(320,k+tt*(F<1.3?30:140)),F>Y&&X.copy(_).lerp(M,Math.min(1,(F-Y)/1.8)).normalize(),V.addScaledVector(X,k*tt),O.quaternion.setFromUnitVectors(U,X),O.userData.flame.scale.y=E*.045*(14+Math.random()*6),H+=tt;H>.022;)H-=.022,r({p:V.clone().addScaledVector(X,-E*.1),v:p.set((Math.random()-.5)*1.5,Math.random(),(Math.random()-.5)*1.5),s:1.6+Math.min(2,F*.6),life:3.5+Math.random()*1.5,alpha:.6,grow:3,drag:.4,rise:.25,color:15527662});(V.length()>2600||F>9)&&(n.remove(O),y.splice(y.indexOf(O),1))}return!O.parent&&F>9}})}function D(){let S=m("boat");if(!S.length)return;let _=S.find(H=>H.side>0)||S[0];if(d)return;d=!0;let M=l.T,C=_.side,E=_.home.clone(),O=0,F=0,k=E.clone();k.z+=C*_.out,u.push({tag:"boat",step(H){O+=H;let V=_.o.position;if(O<6)return V.copy(E).lerp(k,ci(O,0,1.5)),V.y=E.y+(M+.15-E.y)*ci(O,1.6,5.5),_.o.rotation.x=.04*Math.sin(O*3)*ci(O,1.6,2.2)*(1-ci(O,5,5.5)),!1;let X=O-6,U=Math.min(1,X/14),Y=6*X+2.2*X*X,tt=C*Math.min(.9,X*.12);for(V.x=k.x+Math.cos(tt)*Y*.9,V.z=k.z+C*Math.sin(Math.abs(tt))*Y*.8,V.y=M+.15+Math.sin(O*2.2)*.08,_.o.rotation.y=_.rot-tt*.9,_.o.rotation.z=.08*Math.min(1,X/2),F+=H;F>.06;)F-=.06,_.o.getWorldPosition(f),r({p:f.setY(.25),v:p.set((Math.random()-.5)*1.4,.2,(Math.random()-.5)*1.4),s:1.2*_.len/7,life:2.4,alpha:.5,grow:2.2,drag:.5,color:16777215});return U>=1}})}function R(S){for(let _=u.length-1;_>=0;_--)u[_].step(S)&&u.splice(_,1);a(S)}function N(S){o&&(S==="heli"?b(!h):S==="gun"?P():S==="vls"?v():S==="boat"?D():S==="reset"&&x())}function B(){let S=new Set(c.map(M=>M.kind)),_=m("heli")[0];return{heli:S.has("heli"),drone:!!(_&&_.alt<14),gun:S.has("gun"),vls:S.has("vls")||S.has("ssm"),boat:S.has("boat")}}return{setShip:g,update:R,play:N,reset:x,avail:B,get air(){return h},get boatOut(){return d},get busy(){return u.length>0}}}function rm(n,t){let e=new gc({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.toneMapping=Na,e.toneMappingExposure=.5,e.shadowMap.enabled=!0,e.shadowMap.type=Ss,n.prepend(e.domElement),e.domElement.className="wb-canvas";let i=new dr,s=new un(38,16/9,.3,3e4),r=new Rc(s,e.domElement);r.enableDamping=!0,r.dampingFactor=.08,r.maxPolarAngle=Math.PI*.492,r.autoRotateSpeed=.6;let a=new no;a.scale.setScalar(2e4);let o=a.material.uniforms;o.turbidity.value=3,o.rayleigh.value=1.2,o.mieCoefficient.value=.004,o.mieDirectionalG.value=.82,o.cloudCoverage&&(o.cloudCoverage.value=.14,o.cloudDensity.value=.3);let l=new Ar(e),c=new dr,u=null,h=new Ta().load(t+"assets/img/waternormals.jpg",j=>{j.wrapS=j.wrapT=Ii});h.wrapS=h.wrapT=Ii;let d=null,f=0;function p(j){d&&(i.remove(d),d.geometry.dispose(),d.material.dispose()),d=new Cc(new Te(24e3,24e3),{textureWidth:j,textureHeight:j,waterNormals:h,sunDirection:new W,sunColor:16777215,waterColor:940678,distortionScale:3.2,fog:!1,alpha:1}),d.material.fragmentShader=d.material.fragmentShader.replace("reflectionSample + specularLight, reflectance","reflectionSample * 0.6 + specularLight, reflectance * 0.8"),d.rotation.x=-Math.PI/2,d.material.uniforms.size.value=4,i.add(d),f=j}p(512);let x=new yr(16777215,3);x.castShadow=!0,x.shadow.mapSize.set(2048,2048),x.shadow.bias=-4e-4,x.shadow.normalBias=.04,i.add(x,x.target);let g=new Ra(14543348,5597562,1.1);i.add(g);let m=new yr(14083314,.9);i.add(m,m.target);let b=new Vt;i.add(b);let P=sm(i),y=null,w=100,I=4,v=10;function T(j){let et=document.createElement("canvas");et.width=512,et.height=256;let K=et.getContext("2d");K.fillStyle="#000",K.fillRect(0,0,512,256);for(let Mt=0;Mt<2600;Mt++){let zt=Math.random(),Bt=j==="wake"?.08+zt*.92:.25+zt*.75,$t=.5+(Math.random()-.5)*Bt*(j==="wake"?1:.9),Wt=(j==="wake"?(1-zt)*.5:(1-zt)*.6)*Math.random();K.fillStyle=`rgba(255,255,255,${Wt})`,!(j==="bow"&&zt<.04)&&(K.beginPath(),K.ellipse(zt*512,$t*256,3+Math.random()*10,1+Math.random()*3,0,0,7),K.fill())}let ft=K.createLinearGradient(0,0,512,0),dt=K.createLinearGradient(0,0,0,256);for(let[Mt,zt,Bt]of[[ft,.12,.88],[dt,.25,.75]])Mt.addColorStop(0,"rgba(0,0,0,1)"),Mt.addColorStop(zt,"rgba(0,0,0,0)"),Mt.addColorStop(Bt,"rgba(0,0,0,0)"),Mt.addColorStop(1,"rgba(0,0,0,1)");if(K.fillStyle=dt,K.fillRect(0,0,512,256),j==="bow")K.fillStyle=ft,K.fillRect(0,0,512,256);else{let Mt=K.createLinearGradient(0,0,512,0);Mt.addColorStop(0,"rgba(0,0,0,0.6)"),Mt.addColorStop(.04,"rgba(0,0,0,0)"),Mt.addColorStop(.75,"rgba(0,0,0,0)"),Mt.addColorStop(1,"rgba(0,0,0,1)"),K.fillStyle=Mt,K.fillRect(0,0,512,256)}let Tt=new ni(et);return Tt.colorSpace=Xe,Tt}let D=new Ni({map:T("wake"),transparent:!0,depthWrite:!1,opacity:0,blending:Oi,toneMapped:!1}),R=new Ni({map:T("bow"),transparent:!0,depthWrite:!1,opacity:0,blending:Oi,toneMapped:!1}),N=new ye(new Te(1,1),D);N.rotation.x=-Math.PI/2,N.position.y=.06,i.add(N);let B=new ye(new Te(1,1),R),S=B.clone();[B,S].forEach(j=>{j.rotation.x=-Math.PI/2,j.position.y=.07,i.add(j)});let _={elev:38,azim:42,sea:2,speed:.5,quality:"high",running:!0},M=new W;function C(){let j=ge.degToRad(90-_.elev),et=ge.degToRad(_.azim);M.setFromSphericalCoords(1,j,et),o.sunPosition.value.copy(M),d.material.uniforms.sunDirection.value.copy(M).normalize();let K=ge.clamp(_.elev/25,0,1);x.color.setRGB(1,.72+.28*K,.5+.5*K),x.intensity=.6+2.6*ge.clamp(_.elev/20,0,1),g.intensity=.55+.6*ge.clamp(_.elev/30,0,1),m.intensity=.35+.55*ge.clamp(_.elev/30,0,1),e.toneMappingExposure=.5+.12*ge.clamp(_.elev/30,0,1),a.removeFromParent(),c.add(a),u&&u.dispose(),u=l.fromScene(c),i.environment=u.texture,c.remove(a),i.add(a),E()}function E(){let j=Math.max(60,w*1.2);x.position.copy(M).multiplyScalar(j*2).add(new W(0,0,0)),x.target.position.set(0,v*.5,0),m.position.set(-M.x*j,j*.6,-M.z*j),m.target.position.set(0,v*.5,0);let et=x.shadow.camera,K=w*.62+8;et.left=-K,et.right=K,et.top=K,et.bottom=-K,et.near=1,et.far=j*4,et.updateProjectionMatrix()}function O(j){_.sea=j,d.material.uniforms.distortionScale.value=1.2+j*1.1,d.material.uniforms.size.value=5-j*.5}function F(j){_.speed=j}function k(j,et){y&&(b.remove(y),H(y)),y=j,w=et.L,I=et.T,v=et.D,y.position.set(-w/2,-I,0),b.add(y),P.setShip(y,et);let K=(et.B||w/7)/2;N.scale.set(w*2.6,K*7,1),N.position.x=-w/2-w*1.25,B.scale.set(w*.26,K*1.1,1),S.scale.copy(B.scale),B.position.set(w*.3,.07,K*.95),S.position.set(w*.3,.07,-K*.95),B.rotation.z=.12,S.rotation.z=-.12,r.minDistance=Math.max(6,w*.35),r.maxDistance=Math.max(80,w*7),E()}function H(j){j.traverse(et=>{et.geometry&&et.geometry.dispose(),et.material&&et.material.map&&et.material.map.isCanvasTexture&&et.material.map.dispose()})}let V={hero:[.95,.5,.8],side:[.02,.12,1.25],bow:[1.25,.18,.35],stern:[-1.1,.3,.65],top:[.01,1.35,.02],low:[.85,.035,.7]};function X(j){let et=s.aspect<.85&&(j==="hero"||!j),K=et?[.82,.78,.4]:V[j]||V.hero,ft=Math.max(14,w*.78)*Math.max(1,(et?.95:1.5)/Math.max(.3,s.aspect));s.position.set(K[0]*ft,Math.max(1.2,K[1]*ft),K[2]*ft),r.target.set(w*.02,v*.35+(j==="top"?0:w*.02),0),r.update()}function U(){let j=n.clientWidth,et=n.clientHeight;!j||!et||(e.setSize(j,et,!1),s.aspect=j/et,s.updateProjectionMatrix())}new ResizeObserver(U).observe(n);function Y(j){_.quality=j,e.setPixelRatio(j==="high"?Math.min(window.devicePixelRatio||1,2):1),e.shadowMap.enabled=j==="high",x.castShadow=j==="high",i.traverse(et=>{et.material&&(et.material.needsUpdate=!0)}),(j==="high"?512:256)!==f&&(p(j==="high"?512:256),O(_.sea),C()),U()}let tt=new Ia,ht=0,xt=!0;new IntersectionObserver(j=>{xt=j[0].isIntersecting}).observe(n);function lt(){requestAnimationFrame(lt),tt.update(),!(!xt||document.hidden)&&(vt(Math.min(.05,tt.getDelta())),r.update(),e.render(i,s))}function vt(j){ht+=j,d.material.uniforms.time.value+=j*(.35+_.sea*.12);let et=_.sea/5,K=Math.min(1,40/Math.max(10,w));b.rotation.x=Math.sin(ht*.55)*.05*et*(.4+K)+Math.sin(ht*.21)*.01*et,b.rotation.z=Math.sin(ht*.43+1)*.02*et*(.3+K),b.position.y=Math.sin(ht*.5)*.25*et*(.5+K);let ft=_.speed;D.opacity=Math.min(.7,ft*1),R.opacity=Math.min(.5,ft*.75),D.map.offset.x=Math.sin(ht*.7)*.004*ft,R.map.offset.y=Math.sin(ht*2.1)*.01*ft,y&&y.userData.anim.forEach(dt=>{dt.o.rotation.y+=j*dt.s}),b.updateMatrixWorld(!0),P.update(j)}function _t(j=2){let et=e.getPixelRatio(),K=n.clientWidth,ft=n.clientHeight;e.setPixelRatio(Math.min(4,et*j)),e.setSize(K,ft,!1),e.render(i,s);let dt=e.domElement.toDataURL("image/png");return e.setPixelRatio(et),e.setSize(K,ft,!1),e.render(i,s),dt}return C(),O(_.sea),U(),lt(),{renderer:e,scene:i,camera:s,controls:r,setShip:k,view:X,snapshot:_t,setQuality:Y,setSea:O,setSpeed:F,tick:vt,play:j=>P.play(j),fxAvail:()=>P.avail(),get fx(){return P},setSun(j,et){_.elev=j,et!=null&&(_.azim=et),C()},autoRotate(j){r.autoRotate=j},get state(){return _}}}function tb(n,t,e){let i=t/n.L,s=n.keel(i),r=n.deckH(i),a=[];for(let l=0;l<=e;l++){let c=s+(r-s)*l/e;a.push([n.hb(t,Math.min(r-1e-6,c)),c])}let o=[];a.forEach(([l,c])=>o.push([n.y0+l,n.z0+c]));for(let l=a.length-1;l>=0;l--)o.push([n.y0-a[l][0],n.z0+a[l][1]]);return o}function eb(n,t,e,i){let s=[],r=n.length,a=u=>t*u[0]+e*u[1]-i;for(let u=0;u<r;u++){let h=n[u],d=n[(u+1)%r],f=a(h),p=a(d);if(f<=0&&s.push(h),f<=0!=p<=0){let x=f/(f-p);s.push([h[0]+(d[0]-h[0])*x,h[1]+(d[1]-h[1])*x])}}let o=0,l=0,c=0;for(let u=0,h=s.length;u<h;u++){let d=s[u],f=s[(u+1)%h],p=d[0]*f[1]-f[0]*d[1];o+=p,l+=(d[0]+f[0])*p,c+=(d[1]+f[1])*p}return o/=2,Math.abs(o)<1e-9?{A:0,y:0,z:0}:{A:Math.abs(o),y:l/(6*o),z:c/(6*o)}}function nb(n,t=30,e=20){let i=[];for(let s of n){let r=s.L/t;for(let a=0;a<t;a++)i.push({dx:r,poly:tb(s,(a+.5)*r,e)})}return i}function Fu(n,t,e,i){let s=0,r=0,a=0;for(let o of n){let l=eb(o.poly,t,e,i);s+=l.A*o.dx,r+=l.A*l.y*o.dx,a+=l.A*l.z*o.dx}return{V:s,y:s?r/s:0,z:s?a/s:0}}function Pc(n,t,e,i=2.5,s=80){let r=nb(n),a=Fu(r,0,1,t).V,o=0,l=0;r.forEach(u=>u.poly.forEach(([h,d])=>{o=Math.max(o,d),l=Math.max(l,Math.abs(h))}));let c=[];for(let u=0;u<=s+1e-9;u+=i){let h=u*Math.PI/180,d=-Math.sin(h),f=Math.cos(h),p=-l-1,x=o+l+1,g=null;for(let m=0;m<28;m++){let b=(p+x)/2;g=Fu(r,d,f,b),g.V<a?p=b:x=b}g=Fu(r,d,f,(p+x)/2),c.push({deg:u,gz:g.y*Math.cos(h)+(g.z-e)*Math.sin(h)})}return c}function Ic(n,t,e){let i=Math.PI/180,s=(c,u)=>{let h=0;for(let d=0;d<n.length-1;d++){let f=n[d],p=n[d+1];if(p.deg<=c||f.deg>=u)continue;let x=Math.max(c,f.deg),g=Math.min(u,p.deg),m=b=>f.gz+(p.gz-f.gz)*(b-f.deg)/(p.deg-f.deg);h+=.5*(m(x)+m(g))*(g-x)*i}return h},r=n[0];n.forEach(c=>{c.gz>r.gz&&(r=c)});let a=Math.max(...n.filter(c=>c.deg>=30).map(c=>c.gz)),o=null;for(let c=1;c<n.length;c++)if(n[c].gz<0&&n[c-1].gz>=0&&n[c].deg>5){o=n[c-1].deg+(n[c].deg-n[c-1].deg)*n[c-1].gz/(n[c-1].gz-n[c].gz);break}let l=[{id:"a30",val:s(0,30),min:.055,unit:"m\xB7rad",d:2},{id:"a40",val:s(0,40),min:.09,unit:"m\xB7rad",d:3},{id:"a3040",val:s(30,40),min:.03,unit:"m\xB7rad",d:3},{id:"gz30",val:a,min:.2,unit:"m",d:2},{id:"amax",val:r.deg,min:e?10:25,unit:"\xB0",d:0},{id:"gm",val:t,min:.15,unit:"m",d:2}];return l.forEach(c=>{c.ok=c.val>=c.min}),{items:l,pass:l.every(c=>c.ok),maxGz:r.gz,maxDeg:r.deg,vanish:o}}var Uu=(n,t,e)=>wc(n.parts,n.h,e,t.hull).PE/Cr[t.prop].eta*1.15;function Ou(n,t,e){let i=[];for(let s=4;s<=e+1e-9;s+=Math.max(.5,e/40))i.push({v:s,P:Uu(t,n,s)});return i}function am(n,t,e){let i=2,s=70;if(Uu(t,n,s)<=e)return s;for(let r=0;r<40;r++){let a=(i+s)/2;Uu(t,n,a)<=e?i=a:s=a}return i}function ib(n,t){return n.GM>0?2*(.373+.023*(t/n.h.T)-.043*(n.h.Lwl/100))*t/Math.sqrt(n.GM):NaN}function sb(n,t){let e=Pc(t.parts,t.h.T,t.KG+.1);return{gz:e,imo:Ic(e,t.GM,n.hull!=="mono")}}function Bu(n,t){let e=sb(n,t);return{r:t,st:e,coefs:Ya(t.parts,t.h),roll:ib(t,n.hull==="mono"?n.B:t.h.Bwl)}}function om(n){let t=JSON.parse(JSON.stringify(n));return delete t.lines,delete t.form,delete t._Td,Gi(t)}var lm={mono:[{id:"slender",LB:8.6,BD:1.6,LBs:4.6,BDs:1.9},{id:"balanced",LB:7.4,BD:1.62,LBs:3.9,BDs:1.9},{id:"stable",LB:6.2,BD:1.7,LBs:3.4,BDs:2}],cat:[{id:"slender",LB:3.9,BD:2.6,LBs:3.9,BDs:2.6},{id:"balanced",LB:3.3,BD:2.7,LBs:3.3,BDs:2.7},{id:"stable",LB:2.8,BD:2.8,LBs:2.8,BDs:2.8}],tri:[{id:"slender",LB:4.6,BD:3.2,LBs:4.6,BDs:3.2},{id:"balanced",LB:4,BD:3.3,LBs:4,BDs:3.3},{id:"stable",LB:3.4,BD:3.4,LBs:3.4,BDs:3.4}]},rb=n=>n.eq.AF==="heli"?90:n.eq.AF==="helideck"?70:n.eq.AF==="uav"?38:12,cm=n=>Math.round(n*10)/10;function ab(n,t,e){let i=n.hull==="mono"?Math.min(1,Math.max(0,(e-18)/52)):1,s=t.LBs+(t.LB-t.LBs)*i,r=t.BDs+(t.BD-t.BDs)*i,a=cm(Math.min(40,Math.max(3,e/s))),o=cm(Math.min(20,Math.max(1.5,a/r)));return Object.assign(JSON.parse(JSON.stringify(n)),{L:Math.round(e),B:a,D:o})}var ob=n=>n.checks.every(t=>t.ok);function Lc(n,t){let e=lm[n.hull]||lm.mono,i=n._minT||0,s=o=>ob(o)&&o.disp>=i,r=e.map(o=>({s:o,L:Math.max(rb(n),n.hull==="mono"?12:14),done:!1,hit:null})),a=220;return new Promise(o=>{function l(){let c=performance.now();for(;performance.now()-c<30;){let h=r.find(p=>!p.done);if(!h)break;let d=ab(n,h.s,h.L);d._fast=!0;let f=Gi(d);if(s(f)){delete d._fast;let p=Gi(d),x=Ic(Pc(p.parts,p.h.T,p.KG+.1,5,60),p.GM,d.hull!=="mono");if(s(p)&&x.pass){h.hit={d,r:p,shape:h.s.id},h.done=!0;continue}}h.L=h.L<40?h.L+1:h.L*1.03,h.L>a&&(h.done=!0)}let u=r.reduce((h,d)=>h+(d.done?1:Math.min(.95,(d.L-12)/(a-12))),0)/r.length;t&&t(u),r.every(h=>h.done)?o(r.map(h=>h.hit).filter(Boolean)):setTimeout(l,0)}l()})}var Us={patrol:{ko:"\uC5F0\uC548 \uACBD\uBE44",en:"Coastal patrol",icon:"\u2693",kd:"\uD574\uC548 \uAC00\uAE4C\uC774 \uC21C\uCC30\xB7\uAC80\uBB38",ed:"Patrol and inspect near the coast",eq:{A:"gun40",BR:"eoir",M:"radar2d",M2:"rws12",SD:["rhib"]},air:"none",airs:["none","uav","helideck"],speeds:[24,28,32],ranges:[800,1500,2500],small:!0,minT:200,ref:{ko:"\uAC80\uB3C5\uC218\uB9AC\uAE09 \uACE0\uC18D\uD568 570 t, \uCC38\uC218\uB9AC\uAE09 200 t\uAE09",en:"Gumdoksuri-class 570 t, Chamsuri-class about 200 t"}},asw:{ko:"\uB300\uC7A0 \uD638\uC704",en:"Anti-submarine escort",icon:"\u25CE",kd:"\uC7A0\uC218\uD568 \uCC3E\uAE30, \uD5EC\uAE30\xB7\uC5B4\uB8B0\xB7\uC18C\uB098",ed:"Hunt submarines: helicopter, torpedoes, sonar",eq:{A:"gun76",B:"vls16",BR:"eoir",M:"radar2d",SD:["rhib","tt3","decoy"],H:"ciws",SN:"sonarHT"},air:"heli",airs:["none","helideck","heli"],speeds:[26,28,30],ranges:[3e3,4500,7e3],minT:3e3,ref:{ko:"\uB300\uAD6C\uAE09 \uD638\uC704\uD568 \uB9CC\uC7AC 3,600 t (122 m)",en:"Daegu-class frigate 3,600 t full load (122 m)"}},aaw:{ko:"\uD568\uB300 \uBC29\uACF5",en:"Fleet air defence",icon:"\u2726",kd:"\uD070 \uB808\uC774\uB354\uC640 \uBBF8\uC0AC\uC77C\uB85C \uD568\uB300 \uC9C0\uD0A4\uAE30",ed:"Big radar and missiles to guard a fleet",eq:{A:"gun127",B:"vls64",BR:"ciws",M:"aesa",M1:"ssm8",M2:"vls32",SD:["rhib","tt3","decoy"],H:"ciws",SN:"sonarHT"},air:"heli",airs:["none","helideck","heli"],speeds:[28,30,32],ranges:[4e3,5500,7e3],minT:7e3,ref:{ko:"45\uD615 \uAD6C\uCD95\uD568 7,350~8,500 t (152 m), \uC138\uC885\uB300\uC655\uAE09 \uB9CC\uC7AC 10,000 t (166 m)",en:"Type 45 destroyer 7,350 to 8,500 t (152 m), Sejong the Great-class 10,000 t full load (166 m)"}},multi:{ko:"\uB2E4\uBAA9\uC801 \uD638\uC704",en:"General-purpose frigate",icon:"\u25C6",kd:"\uB300\uACF5\xB7\uB300\uD568\xB7\uB300\uC7A0\uC744 \uACE0\uB974\uAC8C",ed:"A bit of everything: air, surface, submarine",eq:{A:"gun76",B:"vls32",BR:"eoir",M:"aesa",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ram",SN:"sonarH"},air:"heli",airs:["none","helideck","heli"],speeds:[26,28,30],ranges:[3500,4500,6e3],minT:4e3,ref:{ko:"FREMM \uD638\uC704\uD568 6,000~6,700 t (142 m), \uB300\uAD6C\uAE09 \uB9CC\uC7AC 3,600 t",en:"FREMM frigate 6,000 to 6,700 t (142 m), Daegu-class 3,600 t full load"}},module:{ko:"\uC784\uBB34 \uBAA8\uB4C8 \uC9C0\uC6D0",en:"Mission-module ship",icon:"\u25A3",kd:"\uCEE8\uD14C\uC774\uB108 \uC784\uBB34 \uC7A5\uBE44\uB85C \uAE30\uB8B0\xB7\uD2B9\uC218\uC804\xB7\uAD6C\uC870",ed:"Container modules for mines, special forces, rescue",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"bay",SD:["rhib","decoy"]},air:"uav",airs:["none","uav","helideck","heli"],speeds:[22,26,30],ranges:[2e3,3500,5e3],minT:2500,ref:{ko:"\uC778\uB514\uD39C\uB358\uC2A4\uAE09 \uC5F0\uC548\uC804\uD22C\uD568 \uB9CC\uC7AC 3,104 t (127 m, \uC0BC\uB3D9\uC120)",en:"Independence-class LCS 3,104 t full load (127 m, trimaran)"}},usv:{ko:"\uBB34\uC778 \uAC10\uC2DC",en:"Unmanned patrol",icon:"\u25C7",kd:"\uC0AC\uB78C \uC5C6\uC774 \uC624\uB798 \uAC10\uC2DC",ed:"Watch the sea with no crew aboard",eq:{A:"rws12",BR:"eoir",M:"navrad",SD:[]},air:"none",airs:["none"],speeds:[28,34,40],ranges:[300,600,1e3],crewless:!0,small:!0,ref:{ko:"\uBB34\uC778 \uC218\uC0C1\uC815\uC740 \uBCF4\uD1B5 10~40 m, \uC218\uC2ED~\uBC31\uC5EC t",en:"Unmanned surface vessels are usually 10 to 40 m and tens to a hundred-odd tonnes"}}};function lb(n,t){return n.small?"jet":t<=27?"codad":t<=30?"codag":"cogag"}function cb(n,t){let e=Us[n.mission],i=e.speeds[n.speed],s=e.ranges[n.range],r=JSON.parse(JSON.stringify(e.eq));return n.air&&n.air!=="none"?r.AF=n.air:delete r.AF,r.AF!=="heli"&&r.AF!=="uav"&&delete r.H,Object.assign({hull:"mono",L:60,B:9,D:5,paint:"haze"},t,{hull:"mono",vmax:i,vcr:Math.min(20,Math.max(12,Math.round(i*.55))),range:s,prop:lb(e,i),crewless:!!e.crewless,eq:r,off:{},hv:2,_minT:e.minT||0})}async function hm(n,t,e){let i=cb(n,t),s=["mono","tri"].concat(i.eq.AF==="heli"?[]:["cat"]);for(let r=0;r<s.length;r++){let a=Object.assign(JSON.parse(JSON.stringify(i)),{hull:s[r]}),o=await Lc(a,l=>e&&e((r+l)/s.length));if(o.length)return e&&e(1),o.forEach(l=>delete l.d._minT),{hull:s[r],res:o,base:a,minT:i._minT,ref:Us[n.mission].ref}}return e&&e(1),{hull:null,res:[],base:i}}var hb="http://www.w3.org/2000/svg",Br=(n,t,e)=>Math.max(t,Math.min(e,n)),ub=n=>Math.round(n*1e3)/1e3,us={plan:[.05,1],rake:[0,2.5],cut:[0,1],sheer:[0,.5],flare:[0,.6],qAft:[.7,10],qMid:[.7,10],qFwd:[.7,10]};function um(n){return n?[...n.plan,n.rake,n.cut,n.sheer,n.flare,n.qAft,n.qMid,n.qFwd].map(t=>ub(t)).join("_"):""}function dm(n){let t=String(n||"").split("_").map(Number);if(t.length!==Ds.length+7||t.some(s=>!isFinite(s)))return null;let e=Ds.length,i={plan:t.slice(0,e).map(s=>Br(s,...us.plan))};return["rake","cut","sheer","flare","qAft","qMid","qFwd"].forEach((s,r)=>{i[s]=Br(t[e+r],...us[s])}),i}function qe(n,t,e){let i=document.createElementNS(hb,n);for(let s in t)i.setAttribute(s,t[s]);return e&&e.appendChild(i),i}var Or=n=>n.map((t,e)=>(e?"L":"M")+t[0].toFixed(1)+" "+t[1].toFixed(1)).join("");function fm(n,t,e,i){n.innerHTML="";let s=360,r={},a=(f,p,x,g)=>{let m=document.createElement("div");m.className="wb-ln",m.innerHTML=`<div class="wb-ln-h"><b>${x}</b><span>${g}</span></div>`;let b=qe("svg",{viewBox:`0 0 ${s} ${p}`,class:"wb-ln-svg",role:"img","aria-label":x});m.appendChild(b),n.appendChild(m),r[f]={svg:b,h:p}};a("plan",120,i.lnPlan,i.lnPlanHint),a("prof",120,i.lnProf,i.lnProfHint),a("body",150,i.lnBody,i.lnBodyHint);let o=document.createElement("div");o.className="wb-ln-coef",n.appendChild(o);let l=null,c=null,u=()=>{let f=t();return f.lines?JSON.parse(JSON.stringify(f.lines)):vp(f.hull,f.L)};function h(){let f=t();l=u();let p=hs(f.hull,f.L,f.B,f.D,l),x=p[0],g=x.L,m=x.D,b=x.b/2,P=x.deckH(1),y=f._T||m*.5;{let{svg:w,h:I}=r.plan;w.innerHTML="";let v=14,T=(s-2*v)/g,D=I/2,R=Math.min((I/2-12)/b,T*3.2),N=E=>Math.min(x.deckH(E/g),m)*.999,B=Math.min(y,m*.99),S=[],_=[];for(let E=0;E<=80;E++){let O=g*E/80;S.push([v+O*T,D-x.hb(O,N(O))*R]),_.push([v+O*T,D-x.hb(O,B)*R])}let M=S.map(([E,O])=>[E,2*D-O]).reverse();qe("path",{d:Or(S.concat(M))+"Z",class:"ln-fill"},w),qe("path",{d:Or(_),class:"ln-wl"},w),qe("path",{d:Or(_.map(([E,O])=>[E,2*D-O])),class:"ln-wl"},w),qe("line",{x1:v,x2:s-v,y1:D,y2:D,class:"ln-cl"},w);let C=x.stemX(m);Ds.forEach((E,O)=>{let F=E*C,k=D-l.plan[O]*b*R;qe("line",{x1:v+F*T,x2:v+F*T,y1:D,y2:D-b*R,class:"ln-st"},w);let H=qe("circle",{cx:v+F*T,cy:k,r:7,class:"ln-h"},w);H.dataset.k="plan",H.dataset.i=O,H._map=(V,X)=>{l.plan[O]=Br((D-X)/(b*R),...us.plan)}}),qe("text",{x:v,y:I-4,class:"ln-t"},w).textContent=y.lnAft,qe("text",{x:s-v,y:I-4,class:"ln-t","text-anchor":"end"},w).textContent=y.lnFwd}{let{svg:w,h:I}=r.prof;w.innerHTML="";let v=14,T=(s-2*v)/g,D=Math.min((I-26)/(P*1.05),T*3.2),R=I-14,N=(E,O)=>[v+E*T,R-O*D],B=[],S=[];for(let E=0;E<=80;E++){let O=E/80;B.push(N(Math.min(O*g,x.stemX(x.keel(O)+.001)),x.keel(O))),S.push(N(O*g,x.deckH(O)))}let _=[];for(let E=0;E<=20;E++){let O=P*E/20;_.push(N(x.stemX(O),O))}let M=[N(0,x.deckH(0)),N(0,x.keel(0)),...B.filter(([E])=>E<N(x.stemX(0),0)[0]),..._,...S.slice().reverse()];qe("path",{d:Or(M)+"Z",class:"ln-fill"},w),qe("line",{x1:v-6,x2:s-v+6,y1:R-y*D,y2:R-y*D,class:"ln-wl"},w),[{k:"rake",x:x.stemX(P),z:P,map:E=>{l.rake=Br((g-(E-v)/T)/P,...us.rake)}},{k:"sheer",x:g*.82,z:x.deckH(.82),map:(E,O)=>{l.sheer=Br(((R-O)/D/m-1)/.4096,...us.sheer)}},{k:"cut",x:0,z:x.keel(0),map:(E,O)=>{l.cut=Br((R-O)/D/(.4*m),...us.cut)}}].forEach(E=>{let[O,F]=N(E.x,E.z),k=qe("circle",{cx:O,cy:F,r:7,class:"ln-h"},w);k.dataset.k=E.k,k._map=E.map}),qe("text",{x:v,y:12,class:"ln-t"},w).textContent=y.lnStern,qe("text",{x:s-v,y:12,class:"ln-t","text-anchor":"end"},w).textContent=y.lnBow}{let{svg:w,h:I}=r.body;w.innerHTML="";let v=s/2,T=I-12,D=Math.min((s/2-16)/(b*1.15),(I-22)/(P*1.02)),R=(_,M)=>[v+_*D,T-M*D];qe("line",{x1:v,x2:v,y1:6,y2:I-4,class:"ln-cl"},w),qe("line",{x1:8,x2:s-8,y1:T-y*D,y2:T-y*D,class:"ln-wl"},w);let N=(_,M)=>{let C=_*g,E=x.keel(_),O=x.deckH(_),F=[];for(let k=0;k<=30;k++){let H=E+(O-E)*k/30,V=x.hb(C,Math.min(O-1e-6,H));F.push(R(M*V,H))}return F};[.02,.1,.2,.3,.4,.5].forEach(_=>qe("path",{d:Or(N(_,-1)),class:_===.5?"ln-mid":"ln-sec"},w)),[.5,.6,.7,.8,.9,.95].forEach(_=>qe("path",{d:Or(N(_,1)),class:_===.5?"ln-mid":"ln-sec"},w));let B=(_,M,C)=>{let E=us[_][0],O=us[_][1],F=H=>M(hs(f.hull,f.L,f.B,f.D,Object.assign({},l,{[_]:H}))[0]),k=F(O)>F(E);for(let H=0;H<24;H++){let V=(E+O)/2;F(V)<C===k?E=V:O=V}l[_]=(E+O)/2},S=(_,M,C,E)=>{let O=Y=>{let tt=Y.keel(M),ht=Y.deckH(M);return Y.hb(M*g,E<1?tt+(ht-tt)*E:ht-1e-6)},F=x.keel(M),k=x.deckH(M),H=E<1?F+(k-F)*E:k,[V,X]=R(C*O(x),H),U=qe("circle",{cx:V,cy:X,r:7,class:"ln-h"},w);U.dataset.k=_,U._map=Y=>B(_,O,Math.abs(Y-v)/D)};S("qAft",.2,-1,.5),S("qMid",.5,1,.5),S("qFwd",.8,1,.5),S("flare",.9,1,1),qe("text",{x:10,y:14,class:"ln-t"},w).textContent=y.lnAftSt,qe("text",{x:s-10,y:14,class:"ln-t","text-anchor":"end"},w).textContent=y.lnFwdSt}}function d(f,p){let x=f.createSVGPoint();return x.x=p.clientX,x.y=p.clientY,x.matrixTransform(f.getScreenCTM().inverse())}return Object.values(r).forEach(({svg:f})=>{f.addEventListener("pointerdown",x=>{let g=x.target.closest(".ln-h");g&&(x.preventDefault(),f.setPointerCapture(x.pointerId),c={svg:f,k:g.dataset.k,i:g.dataset.i,map:g._map},g.classList.add("on"))}),f.addEventListener("pointermove",x=>{if(!c||c.svg!==f)return;let g=d(f,x);c.map(g.x,g.y),e(JSON.parse(JSON.stringify(l))),h();let m=[...f.querySelectorAll(".ln-h")].find(b=>b.dataset.k===c.k&&b.dataset.i===c.i);m&&(m.classList.add("on"),c.map=m._map)});let p=()=>{c&&(c=null,e(JSON.parse(JSON.stringify(l)),!0))};f.addEventListener("pointerup",p),f.addEventListener("pointercancel",p)}),{draw:h,setCoefs(f){o.innerHTML=f}}}var db="http://www.w3.org/2000/svg",En=(n,t,e)=>Math.max(t,Math.min(e,n)),so=n=>Math.round(n*1e4)/1e4,io=["Cp","Cm","lcb","cwp","iE","wT","tT","rake","sheer","flare","fore"];function pm(n){return n?[...io.map(t=>so(n[t])),n.lock===!1?0:1,...fn.map((t,e)=>so((n.sac||[])[e]||0)),...fn.map((t,e)=>so((n.wl||[])[e]||0))].join("_"):""}function mm(n){let t=String(n||"").split("_").map(Number),e=io.length+1+2*fn.length;if(t.length!==e||t.some(r=>!isFinite(r)))return null;let i={};io.forEach((r,a)=>{i[r]=En(t[a],...Xn[r])}),i.lock=t[io.length]!==0;let s=io.length+1;return i.sac=fn.map((r,a)=>En(t[s+a],...Xn.bump)),i.wl=fn.map((r,a)=>En(t[s+fn.length+a],...Xn.bump)),i}function Ie(n,t,e){let i=document.createElementNS(db,n);for(let s in t)i.setAttribute(s,t[s]);return e&&e.appendChild(i),i}var Wi=n=>n.map((t,e)=>(e?"L":"M")+t[0].toFixed(1)+" "+t[1].toFixed(1)).join(""),fb=n=>n.hull==="cat"?n.B*.3:n.hull==="tri"?Math.min(n.B*.4,n.L/8):n.B;function pb(n){let t=n.form.Td,e=[];for(let i of[.25,.5,.75,1,1.25,1.5]){let s=t*i,r=Math.max(0,n.lwlAt?n.lwlAt(Math.min(s,t))[0]:0)+.02*n.L,a=n.stemX(s)-.02*n.L;if(a<=r)continue;let o=null,l=0,c=0,u=2e-4*n.b;for(let h=0;h<=300;h++){let d=r+(a-r)*h/300,f=n.hb(d,Math.min(s,n.deckH(d/n.L)-1e-6));if(o!==null&&Math.abs(f-o)>u){let p=Math.sign(f-o);l&&p!==l&&c++,l=p,o=f}else o===null&&(o=f)}c>1&&e.push({f:i,n:c-1})}return e}function gm(n,t){let{T:e,f:i}=t;n.innerHTML="";let s=360,r=(S,_,M,C,E,O)=>`<div class="wb-fm"><label for="fm_${S}">${E} <b id="fm_${S}O"></b>${O?`<span class="tip" tabindex="0" data-tip="${O}">?</span>`:""}</label><input type="range" id="fm_${S}" data-k="${S}" min="${_}" max="${M}" step="${C}"></div>`,a=(S,_)=>`<label class="ck wb-fmck"><input type="checkbox" id="fm_${S}A" data-auto="${S}"> ${_}</label>`,o=document.createElement("div");o.className="wb-fmbox",o.innerHTML=`<div class="wb-fmgrid">
${r("Cp",.52,.74,.005,e.fm.Cp,e.fm.CpTip)}${r("Cm",.62,.94,.01,e.fm.Cm,e.fm.CmTip)}
${r("lcb",-6,2,.1,e.fm.lcb,e.fm.lcbTip)}
<div class="wb-fm">${a("cwp",e.fm.auto)}${r("cwp",.66,.86,.005,e.fm.cwp,e.fm.cwpTip)}</div>
<div class="wb-fm">${a("iE",e.fm.auto)}${r("iE",4,30,.5,e.fm.iE,e.fm.iETip)}</div>
${r("wT",.3,.98,.01,e.fm.wT,e.fm.wTTip)}${r("tT",0,.6,.01,e.fm.tT,e.fm.tTTip)}
${r("flare",0,.6,.01,e.fm.flare,"")}</div>
<label class="ck wb-fmlock"><input type="checkbox" id="fm_lock"> ${e.fm.lock}</label>
<div class="actions wb-fmacts"><button type="button" class="ghost" id="fm_fit">${e.fm.fit}</button><button type="button" class="ghost" id="fm_clear">${e.fm.clear}</button><button type="button" class="ghost" id="fm_reset">${e.fm.reset}</button><button type="button" class="ghost" id="fm_csv">${e.fm.csv}</button><button type="button" class="ghost" id="fm_obj">${e.fm.obj}</button></div>
<p class="hint" id="fm_msg"></p>`,n.appendChild(o);let l={},c=(S,_,M,C)=>{let E=document.createElement("div");E.className="wb-ln",E.innerHTML=`<div class="wb-ln-h"><b>${M}</b><span>${C}</span></div>`;let O=Ie("svg",{viewBox:`0 0 ${s} ${_}`,class:"wb-ln-svg",role:"img","aria-label":M});E.appendChild(O),n.appendChild(E),l[S]={svg:O,h:_}};c("sac",116,e.fm.pSac,e.fm.pSacHint),c("plan",120,e.lnPlan,e.fm.pPlanHint),c("prof",120,e.lnProf,e.fm.pProfHint),c("body",150,e.lnBody,e.fm.pBodyHint);let u=document.createElement("div");u.className="wb-ln-coef",n.appendChild(u);let h=null,d=null,f=null,p=null,x="",g=S=>o.querySelector("#"+S),m=()=>{let S=t.getD(),_=Ir(S.hull,S.L),M=S.form||{};for(let C in M)_[C]=Array.isArray(M[C])?M[C].slice():M[C];return _},b=S=>{let _=t.getD();return Mc({L:_.L,b:fb(_),D:_.D,Td:_._Td||_._T||_.D*.45,F:S})},P={Cp:3,Cm:2,lcb:1,cwp:3,iE:1,wT:2,tT:2,flare:2};function y(){o.querySelectorAll("input[type=range][data-k]").forEach(_=>{let M=_.dataset.k,C=h[M];M==="cwp"&&!(C>0)&&(C=d.form.got.Cwp),M==="iE"&&!(C>0)&&(C=d.form.iEset),_.value=C,_.disabled=(M==="cwp"||M==="iE")&&!(h[M]>0);let E=g("fm_"+M+"O");E&&(E.textContent=i(C,P[M])+(M==="lcb"?" %":M==="iE"?"\xB0":""))}),g("fm_cwpA").checked=!(h.cwp>0),g("fm_iEA").checked=!(h.iE>0),g("fm_lock").checked=h.lock!==!1;let S=h.cwp>0&&Math.abs(d.form.got.Cwp-h.cwp)>.004;g("fm_msg").textContent=x||(S?e.fm.cwpMiss(i(d.form.got.Cwp,3)):"")}function w(){h=m(),d=b(h),f=(h.sac||[]).some(k=>k)||(h.wl||[]).some(k=>k)?b(Object.assign({},h,{sac:[],wl:[]})):null,y();let S=d,_=S.L,M=S.b/2,C=S.form.Td,E=S.form.xs,O=S.deckH(1),F=S.curves.station;{let{svg:k,h:H}=l.sac;k.innerHTML="";let V=14,X=(s-2*V)/_,U=H-16,Y=H-32,tt=(j,et)=>[V+j*E*X,U-et*Y],ht=[],xt=[];for(let j=0;j<=120;j++){let et=j/120;ht.push(tt(et,F(et).a)),f&&xt.push(tt(et,f.curves.station(et).a))}Ie("path",{d:Wi([tt(0,0),...ht,tt(1,0)])+"Z",class:"ln-fill"},k),f&&Ie("path",{d:Wi(xt),class:"ln-base"},k),Ie("line",{x1:V,x2:V+E*X,y1:U,y2:U,class:"ln-cl"},k);let lt=.5+S.form.got.lcb/100,[vt,_t]=tt(lt,0);Ie("path",{d:`M${vt} ${_t}l-5 8h10z`,class:"ln-lcb"},k),fn.forEach((j,et)=>{if(et===3)return;let[K,ft]=tt(j,F(j).a),dt=Ie("circle",{cx:K,cy:ft,r:7,class:"ln-h"},k);dt.dataset.k="sac",dt.dataset.i=et,dt._map=(Tt,Mt)=>v("sac",et,En((U-Mt)/Y,.02,1))}),Ie("text",{x:V,y:11,class:"ln-t"},k).textContent=`Cp ${i(S.form.got.Cp,3)} \xB7 LCB ${i(S.form.got.lcb,1)} %`,Ie("text",{x:s-V,y:11,class:"ln-t","text-anchor":"end"},k).textContent=f?e.fm.dashed:"",Ie("text",{x:V,y:H-3,class:"ln-t"},k).textContent=e.lnAft,Ie("text",{x:s-V,y:H-3,class:"ln-t","text-anchor":"end"},k).textContent=e.lnFwd}{let{svg:k,h:H}=l.plan;k.innerHTML="";let V=14,X=(s-2*V)/_,U=H/2,Y=Math.min((H/2-10)/M,X*3.2),tt=[],ht=[],xt=[];for(let lt=0;lt<=120;lt++){let vt=_*lt/120;tt.push([V+vt*X,U-S.hb(vt,S.deckH(vt/_)-1e-6)*Y]),vt<=E&&(ht.push([V+vt*X,U-M*F(vt/E).w*Y]),f&&xt.push([V+vt*X,U-M*f.curves.station(vt/E).w*Y]))}Ie("path",{d:Wi(tt.concat(tt.map(([lt,vt])=>[lt,2*U-vt]).reverse()))+"Z",class:"ln-fill"},k),Ie("path",{d:Wi(ht),class:"ln-dwl"},k),Ie("path",{d:Wi(ht.map(([lt,vt])=>[lt,2*U-vt])),class:"ln-dwl"},k),f&&Ie("path",{d:Wi(xt),class:"ln-base"},k),Ie("line",{x1:V,x2:s-V,y1:U,y2:U,class:"ln-cl"},k),fn.forEach((lt,vt)=>{if(vt===3)return;let _t=V+lt*E*X,j=U-M*F(lt).w*Y,et=Ie("circle",{cx:_t,cy:j,r:7,class:"ln-h"},k);et.dataset.k="wl",et.dataset.i=vt,et._map=(K,ft)=>v("wl",vt,En((U-ft)/(M*Y),.02,1))}),Ie("text",{x:V,y:H-3,class:"ln-t"},k).textContent=`Cwp ${i(S.form.got.Cwp,3)} \xB7 ${e.fm.iEs} ${i(S.form.iE,1)}\xB0`,Ie("text",{x:s-V,y:H-3,class:"ln-t","text-anchor":"end"},k).textContent=e.lnFwd}{let{svg:k,h:H}=l.prof;k.innerHTML="";let V=14,X=(s-2*V)/_,U=Math.min((H-26)/(O*1.05),X*3.2),Y=H-14,tt=(j,et)=>[V+j*X,Y-et*U],ht=[],xt=[];for(let j=0;j<=120;j++){let et=_*j/120;(et<=S.stemX(0)+1e-6||S.keel(et/_)<C)&&ht.push(tt(et,Math.max(0,S.keel(et/_)))),xt.push(tt(et,S.deckH(et/_)))}let lt=[];for(let j=0;j<=30;j++){let et=O*j/30;lt.push(tt(S.stemX(et),et))}let vt=ht.filter(([j])=>j<=tt(S.stemX(0),0)[0]+.5);Ie("path",{d:Wi([tt(0,S.deckH(0)),...vt,...lt,...xt.slice().reverse()])+"Z",class:"ln-fill"},k),Ie("line",{x1:V-6,x2:s-V+6,y1:Y-C*U,y2:Y-C*U,class:"ln-wl"},k),[{k:"rake",x:E,z:C,map:j=>{let et=(j-V)/X;T("rake",En((_-et)/Math.max(.1,O-C),...Xn.rake))}},{k:"sheer",x:_*.82,z:S.deckH(.82),map:(j,et)=>{T("sheer",En(((Y-et)/U/S.D-1)/.4096,...Xn.sheer))}},{k:"tT",x:0,z:S.keel(0),map:(j,et)=>{T("tT",En(1-(Y-et)/U/C,...Xn.tT))}},{k:"fore",x:S.form.uff*E,z:0,map:j=>{T("fore",En(1-(j-V)/X/E,...Xn.fore))}}].forEach(j=>{let[et,K]=tt(j.x,j.z),ft=Ie("circle",{cx:et,cy:K,r:7,class:"ln-h"},k);ft.dataset.k=j.k,ft._map=j.map}),Ie("text",{x:V,y:12,class:"ln-t"},k).textContent=e.lnStern,Ie("text",{x:s-V,y:12,class:"ln-t","text-anchor":"end"},k).textContent=e.lnBow}{let{svg:k,h:H}=l.body;k.innerHTML="";let V=s/2,X=H-12,U=Math.min((s/2-16)/(M*1.12),(H-22)/(O*1.02)),Y=(ht,xt)=>[V+ht*U,X-xt*U];Ie("line",{x1:V,x2:V,y1:6,y2:H-4,class:"ln-cl"},k),Ie("line",{x1:8,x2:s-8,y1:X-C*U,y2:X-C*U,class:"ln-wl"},k);let tt=(ht,xt)=>{let lt=Math.min(ht*E,_-.001),vt=S.keel(lt/_),_t=S.deckH(lt/_),j=[];for(let et=0;et<=40;et++){let K=vt+(_t-vt)*et/40,ft=S.hb(lt,Math.min(_t-1e-6,K));j.push(Y(xt*ft,K))}return j};for(let ht=0;ht<=10;ht++){let xt=ht/20;Ie("path",{d:Wi(tt(Math.max(.005,xt),-1)),class:ht===10?"ln-mid":"ln-sec"},k)}for(let ht=10;ht<=20;ht++){let xt=ht/20;Ie("path",{d:Wi(tt(Math.min(.995,xt),1)),class:ht===10?"ln-mid":"ln-sec"},k)}fn.forEach((ht,xt)=>{if(xt===3)return;let lt=ht<.5?-1:1,vt=F(ht),_t=ht*E,j=C*(1-vt.t),et=j+.5*(C-j),[K,ft]=Y(lt*S.hb(_t,et),et),dt=Ie("circle",{cx:K,cy:ft,r:7,class:"ln-h"},k);dt.dataset.k="body",dt.dataset.i=xt,dt._map=Tt=>{let Mt=d.curves.station(ht),zt=M*Mt.w;if(zt<=0)return;let Bt=En(Math.abs(Tt-V)/U/zt,.3,.995),$t=.42,Wt=.96;for(let oe=0;oe<30;oe++){let Z=($t+Wt)/2;Mu(.5,Z)<Bt?$t=Z:Wt=Z}v("sac",xt,En(($t+Wt)/2*Mt.w*Mt.t/h.Cm,.02,1))}}),Ie("text",{x:10,y:14,class:"ln-t"},k).textContent=e.lnAftSt,Ie("text",{x:s-10,y:14,class:"ln-t","text-anchor":"end"},k).textContent=e.lnFwdSt}}let I=S=>{if(h.lock===!1)return!0;let _=S.form.got,M=S.form.target;return Math.abs(_.Cp-M.Cp)<.002&&Math.abs(_.lcb-M.lcb)<.08&&(!M.Cwp||Math.abs(_.Cwp-M.Cwp)<.004||Math.abs(_.Cwp-M.Cwp)<=Math.abs(d.form.got.Cwp-M.Cwp)+1e-4)};function v(S,_,M){let C=(h[S]||fn.map(()=>0)).slice(),E=C.slice(),O=H=>{let V=E.slice();return V[_]=H,b(Object.assign({},h,{[S]:V}))},F=H=>S==="wl"?H.curves.station(fn[_]).w:H.curves.station(fn[_]).a;{let H=U=>F(O(U))-M,V=E[_],X=H(V);if(Math.abs(X)>=.002){let U=X+M,Y=En((1+V)*(M/Math.max(.001,U))-1,...Xn.bump),tt=H(Y),ht=Math.abs(X)<Math.abs(tt)?V:Y,xt=Math.min(Math.abs(X),Math.abs(tt));for(let lt=0;lt<4&&X*tt>0;lt++){let vt=En(Y+2*(Y-V),...Xn.bump);if(vt===Y)break;V=Y,X=tt,Y=vt,tt=H(Y),Math.abs(tt)<xt&&(xt=Math.abs(tt),ht=Y)}if(X*tt<0){let lt=0;for(let vt=0;vt<10&&xt>=.002;vt++){let _t=(V*tt-Y*X)/(tt-X),j=H(_t);Math.abs(j)<xt&&(xt=Math.abs(j),ht=_t),j*tt>0?(Y=_t,tt=j,lt===-1&&(X/=2),lt=-1):(V=_t,X=j,lt===1&&(tt/=2),lt=1)}}E[_]=ht}}let k=!1;if(!I(O(E[_]))){let H=C[_],V=E[_];for(let X=0;X<10;X++){let U=(H+V)/2;I(O(U))?H=U:V=U}E[_]=H,k=!0}x=k?e.fm.limit:"",h[S]=E,D()}function T(S,_){h[S]=_,D()}function D(S){t.onChange(JSON.parse(JSON.stringify(h)),S)}o.addEventListener("input",S=>{let _=S.target.dataset.k;_&&(h[_]=+S.target.value,x="",D(),w())}),o.addEventListener("change",S=>{let _=S.target;if(_.dataset.k){h[_.dataset.k]=+_.value,D(!0);return}if(_.dataset.auto){let M=_.dataset.auto;h[M]=_.checked?0:+so(M==="cwp"?d.form.got.Cwp:d.form.iEset),D(!0);return}_.id==="fm_lock"&&(h.lock=_.checked,D(!0))}),g("fm_clear").addEventListener("click",()=>{h.sac=fn.map(()=>0),h.wl=fn.map(()=>0),x="",D(!0)}),g("fm_reset").addEventListener("click",()=>{x="",t.onChange(null,!0)}),g("fm_fit").addEventListener("click",()=>{let S=t.getD(),_=S.vmax*.5144/Math.sqrt(9.81*Math.max(1,d.form.Lwl)),M=xp(_);h.Cp=En(M.Cp,...Xn.Cp),h.lcb=En(M.lcb,...Xn.lcb),x=e.fm.fitDone(i(_,2),i(h.Cp,3),i(h.lcb,1)),D(!0),window.ntTrack&&window.ntTrack("wb_form_fit")});let R=(S,_,M)=>{let C=document.createElement("a");C.href=URL.createObjectURL(new Blob([_],{type:M})),C.download=S,C.click(),setTimeout(()=>URL.revokeObjectURL(C.href),2e3)},N=S=>(t.getD().name||"hull").replace(/[^\w\-가-힣]+/g,"_")+"-lines."+S;g("fm_csv").addEventListener("click",()=>{let S=d,_=S.form.Td,M=[.1,.25,.5,.75,1,1.25,1.5,2].map(O=>O*_).filter(O=>O<S.deckH(1)),C=[["station","x_m","keel_z_m","deck_z_m",...M.map(O=>"y@z="+O.toFixed(2)),"y_deck"].join(",")];for(let O=0;O<=20;O++){let F=Math.min(S.L*O/20,S.L-.001),k=F/S.L,H=S.deckH(k);C.push([O,F.toFixed(3),Math.max(0,S.keel(k)).toFixed(3),H.toFixed(3),...M.map(V=>S.hb(F,Math.min(V,H-1e-6)).toFixed(3)),S.hb(F,H-1e-6).toFixed(3)].join(","))}let E=S.form.got;C.push("",`# L ${S.L} m, B ${S.b} m, D ${S.D} m, design draught ${_.toFixed(3)} m, Cp ${E.Cp.toFixed(4)}, Cm ${S.form.Cm}, LCB ${E.lcb.toFixed(2)} %, Cwp ${E.Cwp.toFixed(4)}`,"# x from the transom, y half-breadth, z from the baseline. navaltool.com/warship-builder (concept-stage estimate)"),R(N("csv"),C.join(`
`),"text/csv"),window.ntTrack&&window.ntTrack("wb_form_csv")}),g("fm_obj").addEventListener("click",()=>{let S=d,_=120,M=32,C=[],E=[];for(let H=0;H<=_;H++){let V=Math.min(S.L*H/_,S.L-1e-4),X=V/S.L,U=Math.max(0,S.keel(X)),Y=S.deckH(X);for(let tt=0;tt<=M;tt++){let ht=U+(Y-U)*tt/M;C.push([V,S.hb(V,Math.min(Y-1e-6,ht)),ht])}}let O=C.length,F=(H,V,X)=>X*O+H*(M+1)+V+1,k=["# navaltool.com Warship Builder hull (metres, x forward from transom, z up)"];for(let H of[1,-1])C.forEach(([V,X,U])=>k.push(`v ${V.toFixed(4)} ${(H*X).toFixed(4)} ${U.toFixed(4)}`));for(let H=0;H<2;H++)for(let V=0;V<_;V++)for(let X=0;X<M;X++){let U=F(V,X,H),Y=F(V+1,X,H),tt=F(V+1,X+1,H),ht=F(V,X+1,H);E.push(H===0?`f ${U} ${Y} ${tt} ${ht}`:`f ${U} ${ht} ${tt} ${Y}`)}R(N("obj"),k.concat(E).join(`
`),"text/plain"),window.ntTrack&&window.ntTrack("wb_form_obj")});function B(S,_){let M=S.createSVGPoint();return M.x=_.clientX,M.y=_.clientY,M.matrixTransform(S.getScreenCTM().inverse())}return Object.values(l).forEach(({svg:S})=>{S.addEventListener("pointerdown",M=>{let C=M.target.closest(".ln-h");C&&(M.preventDefault(),S.setPointerCapture(M.pointerId),p={svg:S,k:C.dataset.k,i:C.dataset.i,map:C._map,raf:0,q:null},C.classList.add("on"))}),S.addEventListener("pointermove",M=>{!p||p.svg!==S||(p.q=B(S,M),!p.raf&&(p.raf=requestAnimationFrame(()=>{if(!p)return;p.raf=0,p.map(p.q.x,p.q.y),w();let C=[...S.querySelectorAll(".ln-h")].find(E=>E.dataset.k===p.k&&E.dataset.i===p.i);C&&(C.classList.add("on"),p.map=C._map)})))});let _=()=>{p&&(p.raf&&cancelAnimationFrame(p.raf),p=null,D(!0),window.ntTrack&&window.ntTrack("wb_form_edit"))};S.addEventListener("pointerup",_),S.addEventListener("pointercancel",_)}),{draw:w,setResult(S,_){let M=d.form.got,C=d.form.target,E=pb(d),O=(k,H,V,X)=>`<tr><th>${k}</th><td>${H}</td><td>${V}</td><td><b>${X}</b></td></tr>`,F=`<table class="wb-perf wb-fmtab"><thead><tr><th></th><th>${e.fm.colT}</th><th>${e.fm.colD}</th><th>${e.fm.colL}</th></tr></thead><tbody>`;F+=O("Cp",i(C.Cp,3),i(M.Cp,3),i(_.Cp,3)),F+=O("Cm",i(h.Cm,2),i(h.Cm,3),i(_.Cm,3)),F+=O("Cb","\u2013",i(M.Cp*h.Cm,3),i(_.Cb,3)),F+=O("Cwp",C.Cwp?i(C.Cwp,3):e.fm.auto,i(M.Cwp,3),i(_.Cwp,3)),F+=O("LCB %",i(C.lcb,1),i(M.lcb,1),i(_.lcb,1)),F+=O(e.fm.iEs,h.iE>0?i(h.iE,1)+"\xB0":e.fm.auto,i(d.form.iE,1)+"\xB0","\u2013"),F+=O(e.fm.Tcol,"\u2013",i(d.form.Td,2)+" m",i(S.h.T,2)+" m"),F+="</tbody></table>",F+=`<p class="hint">${E.length?'<span class="wb-bad">\u2715</span> '+e.fm.fairBad(E.map(k=>i(k.f,2)+"T").join(", ")):'<span class="wb-ok">\u2713</span> '+e.fm.fairOk}</p>`,u.innerHTML=F}}}var mb=n=>n.eq.reduce((t,e)=>t+e.w,0),gb=n=>n.checks.every(t=>t.ok),kr={drag:{en:"Low-drag frigate",ko:"\uC800\uD56D \uC801\uC740 \uD638\uC704\uD568",goal:{en:"Reach 30 knots with the least installed power. Length 130 m or less, helicopter deck kept.",ko:"\uCD5C\uC18C \uCD9C\uB825\uC73C\uB85C 30\uB178\uD2B8 \uB0B4\uAE30. \uAE38\uC774 130 m \uC774\uD558, \uD5EC\uAE30 \uAC11\uD310 \uC720\uC9C0."},tip:{en:"Draw a finer bow and a slimmer waterline in the Hull tab, then try a longer, narrower hull.",ko:"\uC120\uCCB4 \uD0ED\uC5D0\uC11C \uC120\uC218\uB97C \uB0A0\uCE74\uB86D\uAC8C, \uC218\uC120\uC744 \uB0A0\uC52C\uD558\uAC8C \uADF8\uB9B0 \uB4A4 \uAE38\uACE0 \uC881\uC740 \uC120\uCCB4\uB97C \uC2DC\uB3C4\uD574 \uBCF4\uC138\uC694."},start:"frigate",fix:{vmax:30},unit:"MW",d:2,better:"low",rules:[{en:"Top speed 30 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 30\uB178\uD2B8",ok:n=>n.vmax>=30},{en:"Length \u2264 130 m",ko:"\uAE38\uC774 130 m \uC774\uD558",ok:n=>n.L<=130},{en:"Helicopter deck + hangar",ko:"\uD5EC\uAE30 \uAC11\uD310 + \uACA9\uB0A9\uACE0",ok:n=>n.eq.AF==="heli"}],score:(n,t)=>t.Pinst/1e3},sprint:{en:"Speed record under 500 t",ko:"500 t \uC774\uD558 \uC18D\uB825 \uAE30\uB85D",goal:{en:"Highest top speed with a crewed ship of 500 t or less and a gun of 40 mm or larger.",ko:"\uC720\uC778, 500 t \uC774\uD558, 40 mm \uC774\uC0C1 \uD568\uD3EC\uB97C \uB2E8 \uBC30\uB85C \uCD5C\uACE0 \uC18D\uB825 \uB0B4\uAE30."},tip:{en:"Power density and fuel load limit you: shorten the range and keep weight low.",ko:"\uCD9C\uB825 \uBC00\uB3C4\uC640 \uC5F0\uB8CC\uAC00 \uD55C\uACC4\uC785\uB2C8\uB2E4. \uD56D\uC18D \uAC70\uB9AC\uB97C \uC904\uC774\uACE0 \uBB34\uAC8C\uB97C \uB0AE\uCD94\uC138\uC694."},start:"patrol",unit:"kn",d:0,better:"high",rules:[{en:"Displacement \u2264 500 t",ko:"\uBC30\uC218\uB7C9 500 t \uC774\uD558",ok:(n,t)=>t.disp<=500},{en:"Crewed",ko:"\uC720\uC778",ok:n=>!n.crewless},{en:"Gun 40 mm or larger",ko:"40 mm \uC774\uC0C1 \uD568\uD3EC",ok:n=>Object.values(n.eq).flat().some(t=>an[t]&&an[t].kind==="gun")}],score:n=>n.vmax},range:{en:"Longest range under 2,000 t",ko:"2,000 t \uC774\uD558 \uCD5C\uC7A5 \uD56D\uC18D",goal:{en:"Go as far as you can at 16 knots cruise with a ship of 2,000 t or less, top speed 25 kn or more.",ko:"2,000 t \uC774\uD558, \uCD5C\uACE0 25\uB178\uD2B8 \uC774\uC0C1\uC778 \uBC30\uB85C \uC21C\uD56D 16\uB178\uD2B8\uC5D0\uC11C \uAC00\uC7A5 \uBA40\uB9AC \uAC00\uAE30."},tip:{en:"A fine hull needs less fuel per mile. Diesel uses less fuel than gas turbines.",ko:"\uB0A0\uC52C\uD55C \uC120\uCCB4\uB294 \uB9C8\uC77C\uB2F9 \uC5F0\uB8CC\uAC00 \uC801\uC2B5\uB2C8\uB2E4. \uB514\uC824\uC774 \uAC00\uC2A4\uD130\uBE48\uBCF4\uB2E4 \uC5F0\uB8CC\uB97C \uB35C \uC501\uB2C8\uB2E4."},start:"corvette",fix:{vcr:16},unit:"nm",d:0,better:"high",rules:[{en:"Displacement \u2264 2,000 t",ko:"\uBC30\uC218\uB7C9 2,000 t \uC774\uD558",ok:(n,t)=>t.disp<=2e3},{en:"Cruise 16 kn",ko:"\uC21C\uD56D 16\uB178\uD2B8",ok:n=>n.vcr>=16},{en:"Top speed \u2265 25 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 25\uB178\uD2B8 \uC774\uC0C1",ok:n=>n.vmax>=25}],score:n=>n.range},payload:{en:"Most payload under 1,500 t",ko:"1,500 t \uC774\uD558 \uCD5C\uB300 \uD0D1\uC7AC\uB7C9",goal:{en:"Carry the heaviest equipment fit on a ship of 1,500 t or less that still makes 26 knots.",ko:"1,500 t \uC774\uD558\uC774\uBA74\uC11C 26\uB178\uD2B8\uB97C \uB0B4\uB294 \uBC30\uC5D0 \uAC00\uC7A5 \uBB34\uAC70\uC6B4 \uC7A5\uBE44 \uC2E3\uAE30."},tip:{en:"Heavy items low and amidships keep GM up. Deck space is the other limit.",ko:"\uBB34\uAC70\uC6B4 \uC7A5\uBE44\uB97C \uB0AE\uACE0 \uAC00\uC6B4\uB370\uC5D0 \uB450\uBA74 GM\uC774 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uAC11\uD310 \uACF5\uAC04\uB3C4 \uD55C\uACC4\uC785\uB2C8\uB2E4."},start:"corvette",unit:"t",d:0,better:"high",rules:[{en:"Displacement \u2264 1,500 t",ko:"\uBC30\uC218\uB7C9 1,500 t \uC774\uD558",ok:(n,t)=>t.disp<=1500},{en:"Top speed \u2265 26 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 26\uB178\uD2B8 \uC774\uC0C1",ok:n=>n.vmax>=26}],score:(n,t)=>mb(t)}};function xm(n,t,e){let i=kr[n],s=i.rules.map(o=>({q:o,ok:!!o.ok(t,e)})),r=gb(e),a=r&&s.every(o=>o.ok);return{c:i,rules:s,checksOk:r,valid:a,score:i.score(t,e)}}var _m="nt_wb_best";function ku(){try{return JSON.parse(localStorage.getItem(_m)||"{}")}catch{return{}}}function vm(n,t,e,i){let s=ku(),r=kr[n],a=s[n],o=!a||(r.better==="high"?t>a.score:t<a.score);if(o){s[n]={score:t,hash:e,name:i,at:Date.now()};try{localStorage.setItem(_m,JSON.stringify(s))}catch{}}return o}var He={l:40,r:10,t:12,b:28},ym=n=>{let t=Math.pow(10,Math.floor(Math.log10(n))),e=n/t;return(e<=1?1:e<=2?2:e<=5?5:10)*t},zu=(n,t,e)=>n.map((i,s)=>(s?"L":"M")+t(i[0]).toFixed(1)+" "+e(i[1]).toFixed(1)).join("");function bm(n,t,e,i,s,r,a){let o=u=>He.l+u/n*(360-He.l-He.r),l=u=>200-He.b-u/t*(200-He.t-He.b),c="";for(let u=0;u<=n+1e-9;u+=e)c+=`<line x1="${o(u)}" x2="${o(u)}" y1="${He.t}" y2="${200-He.b}" class="c-grid"/><text x="${o(u)}" y="${200-He.b+13}" class="c-ax" text-anchor="middle">${Math.round(u)}</text>`;for(let u=0;u<=t+1e-9;u+=i)c+=`<line x1="${He.l}" x2="${360-He.r}" y1="${l(u)}" y2="${l(u)}" class="c-grid"/><text x="${He.l-5}" y="${l(u)+3}" class="c-ax" text-anchor="end">${a(u)}</text>`;return c+=`<text x="${360-He.r}" y="198" class="c-lab" text-anchor="end">${s}</text><text x="${He.l-34}" y="${He.t-2}" class="c-lab">${r}</text>`,{X:o,Y:l,g:c}}function Hu(n,t,e){let i=Math.max(...n.map(d=>d.pts[d.pts.length-1].v)),s=Math.max(t.inst,...n.map(d=>Math.max(...d.pts.map(f=>f.P))))/1e3*1.08,r=ym(s/5),a=Math.ceil(s/r)*r,o=i>30?10:5,{X:l,Y:c,g:u}=bm(i,a,o,r,e.x,e.y,d=>r<1?d.toFixed(1):Math.round(d)),h=`<svg viewBox="0 0 360 200" class="wb-chart" role="img" aria-label="${e.title}">${u}`;return h+=`<line x1="${He.l}" x2="${360-He.r}" y1="${c(t.inst/1e3)}" y2="${c(t.inst/1e3)}" class="c-inst"/><text x="${360-He.r-2}" y="${c(t.inst/1e3)-4}" class="c-ax c-inst-t" text-anchor="end">${e.inst}</text>`,[t.vcr,t.vmax].forEach(d=>{d<=i&&(h+=`<line x1="${l(d)}" x2="${l(d)}" y1="${He.t}" y2="${200-He.b}" class="c-mark"/>`)}),n.forEach(d=>{h+=`<path d="${zu(d.pts.map(f=>[f.v,f.P/1e3]),l,c)}" class="${d.cls}"/>`}),h+='<circle class="c-dot" r="4" cx="-9" cy="-9"/><circle class="c-dot2" r="4" cx="-9" cy="-9"/></svg>',{svg:h,X:l,Y:c}}function Mm(n,t,e,i){let s=n[n.length-1].deg,r=Math.max(.1,...n.map(x=>x.gz),Math.min(t,3))*1.12,a=ym(r/4),o=Math.ceil(r/a)*a,l=Math.min(0,...n.map(x=>x.gz)),{X:c,Y:u,g:h}=bm(s,o,10,a,i.x,i.y,x=>x.toFixed(a<.1?2:a<1?1:0)),d=`<svg viewBox="0 0 360 200" class="wb-chart" role="img" aria-label="${i.title}">${h}`,f=n.filter(x=>x.deg<=40);d+=`<path d="${zu([[0,0],...f.map(x=>[x.deg,Math.max(0,x.gz)]),[40,0]],c,u)}Z" class="c-area"/>`,[30,40].forEach(x=>{d+=`<line x1="${c(x)}" x2="${c(x)}" y1="${He.t}" y2="${200-He.b}" class="c-mark"/>`});let p=Math.min(s,57.3*Math.min(1,o/Math.max(1e-6,t)));return d+=`<line x1="${c(0)}" y1="${u(0)}" x2="${c(p)}" y2="${u(t*p/57.3)}" class="c-gm"/>`,d+=`<line x1="${He.l}" x2="${360-He.r}" y1="${u(.2)}" y2="${u(.2)}" class="c-min"/>`,d+=`<path d="${zu(n.map(x=>[x.deg,Math.max(l,x.gz)]),c,u)}" class="c-you"/>`,d+=`<circle cx="${c(e.maxDeg)}" cy="${u(e.maxGz)}" r="4" class="c-pk"/></svg>`,d}var De=document.documentElement.lang==="ko",$e=n=>De?n.ko:n.en,Rt=n=>document.getElementById(n),xb=De?"ko-KR":"en-US",it=(n,t=0)=>isFinite(n)?n.toLocaleString(xb,{minimumFractionDigits:t,maximumFractionDigits:t}):"\u2013",Pt=De?{disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",light:"\uACBD\uD558 \uC911\uB7C9",draught:"\uD758\uC218",power:"\uC124\uCE58 \uCD9C\uB825",crew:"\uC2B9\uC870\uC6D0",gm:"\uBA54\uD0C0\uC13C\uD130 \uB192\uC774 GM",fuel:"\uC5F0\uB8CC",endur:"\uD56D\uC18D \uC77C\uC218",fn:"\uD504\uB8E8\uB4DC \uC218",cb:"\uBC29\uD615\uACC4\uC218",lwl:"\uC218\uC120 \uAE38\uC774",cruise:"\uC21C\uD56D \uCD9C\uB825",elec:"\uBC1C\uC804\uAE30",unmanned:"\uBB34\uC778",checks:"\uC810\uAC80 7\uAC1C",wb:"\uC911\uB7C9 \uAD6C\uC131",groups:{struct:"\uC120\uCCB4 \uAD6C\uC870",outfit:"\uC758\uC7A5\xB7\uBCF4\uAE30",mach:"\uCD94\uC9C4 \uAE30\uAD00",elec:"\uC804\uAE30",equip:"\uBB34\uC7A5\xB7\uC13C\uC11C",special:"\uD568\uC885 \uD2B9\uC218 \uC911\uB7C9",accom:"\uAC70\uC8FC",margin:"\uC5EC\uC720",fuel:"\uC5F0\uB8CC",other:"\uAE30\uD0C0 \uC7AC\uD654"},ck:{sink:[n=>`\uD758\uC218 ${it(n.h.T,2)} m, \uAC11\uD310\uAE4C\uC9C0 \uC5EC\uC720\uAC00 \uCDA9\uBD84\uD569\uB2C8\uB2E4.`,n=>`\uACFC\uC801: \uD758\uC218 ${it(n.h.T,2)} m\uAC00 \uAC11\uD310\uC5D0 \uB108\uBB34 \uAC00\uAE5D\uC2B5\uB2C8\uB2E4. \uC120\uCCB4\uB97C \uD0A4\uC6B0\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],freeboard:[(n,t)=>`\uAC74\uD604 ${it(n.freeboard,2)} m (\uCD5C\uC18C ${it(t.val,2)} m)`,(n,t)=>`\uAC74\uD604 ${it(n.freeboard,2)} m\uAC00 \uCD5C\uC18C ${it(t.val,2)} m\uBCF4\uB2E4 \uB0AE\uC2B5\uB2C8\uB2E4. \uAE4A\uC774(D)\uB97C \uB298\uB9AC\uC138\uC694.`],gm:[(n,t)=>t.warn?`GM ${it(n.GM,2)} m: \uB108\uBB34 \uCEE4\uC11C \uD6A1\uB3D9\uC694\uAC00 \uBE60\uB974\uACE0 \uAC70\uCE60 \uC218 \uC788\uC2B5\uB2C8\uB2E4.`:`GM ${it(n.GM,2)} m (\uCD5C\uC18C ${it(t.val,2)} m)`,(n,t)=>`GM ${it(n.GM,2)} m\uAC00 \uCD5C\uC18C ${it(t.val,2)} m\uBCF4\uB2E4 \uC791\uC2B5\uB2C8\uB2E4. \uD3ED\uC744 \uB298\uB9AC\uAC70\uB098 \uB192\uC740 \uACF3\uC758 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],power:[(n,t)=>t.warn?`\uCD9C\uB825 \uBC00\uB3C4 ${it(n.kwPerT,1)} kW/t: \uB192\uC74C, \uD070 \uAE30\uAD00\uC2E4\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.`:`\uCD9C\uB825 \uBC00\uB3C4 ${it(n.kwPerT,1)} kW/t`,n=>`\uCD9C\uB825 \uBC00\uB3C4 ${it(n.kwPerT,1)} kW/t: \uBE44\uD604\uC2E4\uC801\uC73C\uB85C \uB192\uC2B5\uB2C8\uB2E4. \uCD5C\uACE0 \uC18D\uB825\uC744 \uB0AE\uCD94\uC138\uC694.`],speed:[(n,t)=>t.warn?`\uD504\uB8E8\uB4DC \uC218 ${it(n.Fn,2)}: \uC800\uD56D \uD639(hump) \uAD6C\uAC04\uC774\uB77C \uCD9C\uB825\uC774 \uAE09\uC99D\uD569\uB2C8\uB2E4.`:`\uD504\uB8E8\uB4DC \uC218 ${it(n.Fn,2)}`,n=>`\uD504\uB8E8\uB4DC \uC218 ${it(n.Fn,2)}: \uC774 \uAE38\uC774\uC758 \uBC30\uC218\uB7C9\uD615 \uB2E8\uB3D9\uC120\uC5D0\uB294 \uB108\uBB34 \uBE60\uB985\uB2C8\uB2E4. \uB2E4\uB3D9\uC120\uC774\uB098 \uD65C\uC8FC\uD615\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.`],aviation:[(n,t)=>t.val&&t.val!=="none"?"\uD56D\uACF5 \uC2DC\uC124 \uD06C\uAE30\uAC00 \uC120\uCCB4\uC5D0 \uB9DE\uC2B5\uB2C8\uB2E4.":"\uD56D\uACF5 \uC2DC\uC124 \uC5C6\uC74C",(n,t)=>t.val==="heli"?"\uD5EC\uAE30 \uAC11\uD310\uACFC \uACA9\uB0A9\uACE0\uB294 \uAE38\uC774 90 m, \uD3ED 12.5 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.":t.val==="helideck"?"\uD5EC\uAE30 \uAC11\uD310\uC740 \uAE38\uC774 70 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.":"\uBB34\uC778\uAE30 \uAC11\uD310\uC740 \uAE38\uC774 38 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."],fuel:[(n,t)=>`\uC5F0\uB8CC\uAC00 \uBC30\uC218\uB7C9\uC758 ${it(t.val*100,1)}%${t.warn?" (\uB9CE\uC740 \uD3B8)":""}`,(n,t)=>`\uC5F0\uB8CC\uAC00 \uBC30\uC218\uB7C9\uC758 ${it(t.val*100,1)}%: \uB108\uBB34 \uB9CE\uC2B5\uB2C8\uB2E4. \uD56D\uC18D \uAC70\uB9AC\uB098 \uC21C\uD56D \uC18D\uB825\uC744 \uC904\uC774\uC138\uC694.`]},X:{space:[(n,t)=>`\uAC11\uD310 \uACF5\uAC04: ${it(t.val.need)} m / \uC57D ${it(t.val.avail)} m \uC0AC\uC6A9`,(n,t)=>`\uAC11\uD310 \uACF5\uAC04 \uBD80\uC871: \uC7A5\uBE44\uC5D0 ${it(t.val.need)} m\uAC00 \uD544\uC694\uD55C\uB370 \uC57D ${it(t.val.avail)} m\uBFD0\uC785\uB2C8\uB2E4. \uBC30\uB97C \uB298\uB9AC\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],layout:[()=>"\uAC11\uD310 \uBC30\uCE58: \uACB9\uCE58\uB294 \uC7A5\uBE44 \uC5C6\uC74C",(n,t)=>`${t.val} 3D\uC5D0\uC11C \uB04C\uC5B4\uC11C \uC62E\uAE30\uAC70\uB098 "\uC790\uB3D9 \uBC30\uCE58"\uB97C \uB204\uB974\uC138\uC694.`],imo:[()=>"\uD070 \uAC01\uB3C4 \uBCF5\uC6D0\uC131(GZ)\uC774 IMO \uAE30\uC900 6\uAC1C\uB97C \uBAA8\uB450 \uB9CC\uC871\uD569\uB2C8\uB2E4.",(n,t)=>`\uD070 \uAC01\uB3C4 \uBCF5\uC6D0\uC131\uC774 IMO \uAE30\uC900\uC744 \uBABB \uB9DE\uCDA5\uB2C8\uB2E4: ${t.val}. \uD3ED\uC774\uB098 \uAE4A\uC774\uB97C \uB298\uB9AC\uC138\uC694.`]},shortX:{space:"\uAC11\uD310 \uACF5\uAC04 \uBD80\uC871",layout:"\uC7A5\uBE44 \uACB9\uCE68",imo:"IMO \uBCF5\uC6D0\uC131 \uBBF8\uB2EC"},where:{house:"\uC0C1\uBD80\uAD6C\uC870",hangar:"\uACA9\uB0A9\uACE0",flight:"\uBE44\uD589\uAC11\uD310",edge:"\uAC11\uD310 \uBC16"},imoN:{a30:"0~30\xB0 \uBA74\uC801",a40:"0~40\xB0 \uBA74\uC801",a3040:"30~40\xB0 \uBA74\uC801",gz30:"30\xB0 \uC774\uC0C1\uC5D0\uC11C GZ",amax:"\uCD5C\uB300 GZ \uAC01\uB3C4",gm:"\uCD08\uAE30 GM"},lnPlan:"\uC218\uC120 \uBAA8\uC591 (\uC704\uC5D0\uC11C)",lnPlanHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C \uB04C\uAE30",lnProf:"\uC606\uBAA8\uC2B5",lnProfHint:"\uC120\uC218 \uACBD\uC0AC\xB7\uC120\uC218 \uD604\uD638\xB7\uC120\uBBF8 \uB4E4\uB9BC",lnBody:"\uC815\uBA74 \uC120\uB3C4 (\uB2E8\uBA74)",lnBodyHint:"\uC810\uC744 \uC88C\uC6B0\uB85C \uB04C\uAE30: \uB2E8\uBA74 \uBE44\uB300\uB3C4\xB7\uD50C\uB808\uC5B4",fm:{Cp:"\uC8FC\uD615\uACC4\uC218 Cp",CpTip:"\uBC30\uC218 \uBD80\uD53C \xF7 (\uC911\uC559\uB2E8\uBA74 \uBA74\uC801 \xD7 \uC218\uC120 \uAE38\uC774). \uB0AE\uC744\uC218\uB85D \uC591 \uB05D\uC774 \uAC00\uB298\uC5B4\uC838 \uACE0\uC18D\uC5D0 \uC720\uB9AC\uD558\uC9C0\uB9CC \uBC30\uC218\uB7C9\uC774 \uC904\uC5B4\uB4ED\uB2C8\uB2E4.",Cm:"\uC911\uC559\uB2E8\uBA74\uACC4\uC218 Cm",CmTip:"\uC911\uC559\uB2E8\uBA74 \uBA74\uC801 \xF7 (\uD3ED \xD7 \uD758\uC218). \uD074\uC218\uB85D \uBE4C\uC9C0\uAC00 \uAC01\uC9C0\uACE0 \uBC14\uB2E5\uC774 \uD3C9\uD3C9\uD574\uC9D1\uB2C8\uB2E4.",lcb:"\uBD80\uC2EC \uC704\uCE58 LCB",lcbTip:"\uC218\uC120 \uAE38\uC774 \uC911\uC559\uC5D0\uC11C \uBD80\uB825 \uC911\uC2EC\uAE4C\uC9C0\uC758 \uAC70\uB9AC, \uC218\uC120 \uAE38\uC774\uC758 %. \uC55E\uCABD\uC774 +\uC785\uB2C8\uB2E4. \uACE0\uC18D\uC120\uC77C\uC218\uB85D \uB4A4\uCABD(\u2212)\uC774 \uC720\uB9AC\uD569\uB2C8\uB2E4.",cwp:"\uC218\uC120\uBA74\uC801\uACC4\uC218 Cwp",cwpTip:"\uC218\uC120\uBA74 \uBA74\uC801 \xF7 (\uC218\uC120 \uAE38\uC774 \xD7 \uD3ED). \uD074\uC218\uB85D \uCD08\uAE30 \uBCF5\uC6D0\uC131(BM)\uC774 \uCEE4\uC9D1\uB2C8\uB2E4. \uC790\uB3D9\uC774\uBA74 \uB2E8\uBA74\uC801 \uACE1\uC120\uC5D0 \uB9DE\uCDB0 \uC815\uD574\uC9D1\uB2C8\uB2E4.",iE:"\uC120\uC218 \uC785\uC0AC\uAC01",iETip:"\uC120\uC218\uC5D0\uC11C \uC124\uACC4 \uC218\uC120\uC774 \uC911\uC2EC\uC120\uACFC \uC774\uB8E8\uB294 \uBC18\uAC01. \uC790\uB3D9\uC774\uBA74 Holtrop\uC758 \uCD94\uC815\uC2DD\uC73C\uB85C \uC815\uD569\uB2C8\uB2E4.",wT:"\uD2B8\uB79C\uC12C \uD3ED (\uC218\uC120, \xD7\uD3ED)",wTTip:"\uC120\uBBF8 \uB05D \uC124\uACC4 \uC218\uC120\uC758 \uD3ED\uC744 \uCD5C\uB300 \uD3ED\uC5D0 \uB300\uD55C \uBE44\uB85C \uB098\uD0C0\uB0B8 \uAC12\uC785\uB2C8\uB2E4.",tT:"\uD2B8\uB79C\uC12C \uC7A0\uAE40 (\xD7\uD758\uC218)",tTTip:"\uD2B8\uB79C\uC12C \uC544\uB798 \uB05D\uC774 \uC218\uBA74 \uC544\uB798\uB85C \uC7A0\uAE34 \uAE4A\uC774\uB97C \uD758\uC218\uC5D0 \uB300\uD55C \uBE44\uB85C \uB098\uD0C0\uB0B8 \uAC12\uC785\uB2C8\uB2E4. \uACE0\uC18D\uC120\uC77C\uC218\uB85D \uD07D\uB2C8\uB2E4.",flare:"\uD50C\uB808\uC5B4",auto:"\uC790\uB3D9",lock:"\uACC4\uC218 \uC720\uC9C0 (\uC810\uC744 \uB04C\uBA74 \uB098\uBA38\uC9C0\uAC00 \uB9DE\uCDB0 \uBC14\uB01C)",fit:"\uC18D\uB825\uC5D0 \uB9DE\uCD94\uAE30",clear:"\uB048 \uC810 \uC9C0\uC6B0\uAE30",reset:"\uCC98\uC74C \uAC12\uC73C\uB85C",csv:"\uC624\uD504\uC14B \uD45C CSV",obj:"3D \uC120\uCCB4 OBJ (\uB77C\uC774\uB178\uC6A9)",pSac:"\uB2E8\uBA74\uC801 \uACE1\uC120",pSacHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C: \uADF8 \uC790\uB9AC \uBD80\uD53C",pPlanHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C: \uC218\uC120 \uD3ED",pProfHint:"\uC120\uC218 \uACBD\uC0AC\xB7\uD604\uD638\xB7\uD2B8\uB79C\uC12C\xB7\uC120\uC218 \uBC11",pBodyHint:"\uC810\uC744 \uC88C\uC6B0\uB85C: \uB2E8\uBA74 \uBE44\uB300\uB3C4",dashed:"\uC810\uC120\uC740 \uC790\uB3D9 \uC120\uD615",iEs:"\uC785\uC0AC\uAC01",colT:"\uBAA9\uD45C",colD:"\uC124\uACC4 \uC218\uC120",colL:"\uB9CC\uC7AC \uD758\uC218",Tcol:"\uD758\uC218",cwpMiss:n=>`\uC774 Cp\uC640 \uD2B8\uB79C\uC12C\uC73C\uB85C\uB294 Cwp\uB97C \uC815\uD55C \uAC12\uC73C\uB85C \uB9CC\uB4E4 \uC218 \uC5C6\uC5B4 ${n}\uB85C \uB450\uC5C8\uC2B5\uB2C8\uB2E4. \uC785\uC0AC\uAC01\uC744 \uC904\uC774\uAC70\uB098 \uD2B8\uB79C\uC12C \uD3ED\uC744 \uC904\uC5EC \uBCF4\uC138\uC694.`,fitDone:(n,t,e)=>`\uD504\uB8E8\uB4DC \uC218 ${n}\uC5D0 \uB9DE\uCDB0 Cp ${t}, LCB ${e}%\uB85C \uBC14\uAFE8\uC2B5\uB2C8\uB2E4. \uACF5\uAC1C\uB41C \uC124\uACC4 \uC9C0\uCE68\uC758 \uC77C\uBC18\uC801\uC778 \uACBD\uD5A5\uC774\uB77C \uCD9C\uBC1C\uC810\uC73C\uB85C \uC4F0\uC138\uC694.`,limit:'\uACC4\uC218\uB97C \uC9C0\uD0A4\uBA74\uC11C \uBC14\uAFC0 \uC218 \uC788\uB294 \uACF3\uAE4C\uC9C0\uB9CC \uC6C0\uC9C1\uC600\uC5B4\uC694. \uB354 \uBC14\uAFB8\uB824\uBA74 \uC704\uC758 Cp\uB098 LCB\uB97C \uC9C1\uC811 \uBC14\uAFB8\uAC70\uB098 "\uACC4\uC218 \uC720\uC9C0"\uB97C \uB044\uC138\uC694.',fairOk:"\uB9E4\uB048\uD568 \uC810\uAC80: \uC218\uC120 6\uAC1C \uBAA8\uB450 \uAD74\uACE1 \uC5C6\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",fairBad:n=>`\uB9E4\uB048\uD568 \uC810\uAC80: ${n} \uB192\uC774\uC758 \uC218\uC120\uC5D0 \uAD74\uACE1\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB048 \uC810\uC744 \uC870\uAE08 \uB418\uB3CC\uB824 \uBCF4\uC138\uC694.`},spStd2:"\uC790\uB3D9 \uC120\uD615",perfStd2:"\uC790\uB3D9 \uC120\uD615",legacy:"\uC608\uC804 \uBC29\uC2DD",lnAft:"\uC120\uBBF8",lnFwd:"\uC120\uC218",lnStern:"\uC120\uBBF8",lnBow:"\uC120\uC218",lnAftSt:"\uC120\uBBF8 \uCABD \uB2E8\uBA74",lnFwdSt:"\uC120\uC218 \uCABD \uB2E8\uBA74",sp:"\uC18D\uB825\u2013\uB9C8\uB825 \uACE1\uC120",spYou:"\uB0B4 \uD568\uD615",spStd:"\uD45C\uC900 \uD568\uD615",spInst:"\uC124\uCE58 \uCD9C\uB825",spAt:"\uC18D\uB825",spNeed:"\uD544\uC694 \uCD9C\uB825",perfT:"\uAE30\uBCF8 \uC131\uB2A5",perfStd:"\uD45C\uC900 \uD568\uD615",perfYou:"\uB0B4 \uD568\uD615",pf:{disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",T:"\uD758\uC218",cb:"\uBC29\uD615\uACC4\uC218 Cb",cp:"\uC8FC\uD615\uACC4\uC218 Cp",cm:"\uC911\uC559\uB2E8\uBA74\uACC4\uC218 Cm",S:"\uCE68\uC218 \uD45C\uBA74\uC801",Pt:"\uCD5C\uACE0 \uC18D\uB825 \uD544\uC694 \uCD9C\uB825",vSame:"\uAC19\uC740 \uC5D4\uC9C4\uC73C\uB85C \uB0BC \uC218 \uC788\uB294 \uC18D\uB825",fuel:"\uD56D\uC18D\uC5D0 \uD544\uC694\uD55C \uC5F0\uB8CC",gm:"GM",gz:"\uCD5C\uB300 GZ (\uAC01\uB3C4)",roll:"\uD6A1\uB3D9\uC694 \uC8FC\uAE30",imo:"IMO \uBCF5\uC6D0\uC131",pass:"\uD1B5\uACFC",fail:"\uBBF8\uB2EC"},gzT:"\uBCF5\uC6D0\uB825 \uACE1\uC120 (GZ)",gzNote:"\uC0C1\uBD80\uAD6C\uC870\uC640 \uCE68\uC218\uAC01\uC740 \uB123\uC9C0 \uC54A\uC740 \uBCF4\uC218\uC801 \uCD94\uC815\uC785\uB2C8\uB2E4. \uAD70\uD568\uC740 \uD574\uAD70\uBCC4 \uAE30\uC900\uC744 \uB530\uB974\uBA70, \uC5EC\uAE30\uC11C\uB294 IMO 2008 IS Code \uC77C\uBC18 \uAE30\uC900\uC73C\uB85C \uBE44\uAD50\uD569\uB2C8\uB2E4.",gzVan:"\uBCF5\uC6D0\uB825 \uC18C\uC2E4\uAC01",method:{holtrop:"Holtrop\u2013Mennen \uC800\uD56D \uCD94\uC815",blend:"Holtrop\u2013Mennen \u2192 \uACE0\uC18D \uACBD\uD5D8\uC2DD\uC73C\uB85C \uC774\uC5B4 \uBD99\uC784",emp:"\uACBD\uD5D8\uC2DD \uC800\uD56D \uCD94\uC815 (\uB2E4\uB3D9\uC120\xB7\uACE0\uC18D)"},sz:{btn:"\uD06C\uAE30 \uCC3E\uAE30",run:"\uCC3E\uB294 \uC911\u2026",none:"\uC870\uAC74\uC744 \uBAA8\uB450 \uB9CC\uC871\uD558\uB294 \uD06C\uAE30\uB97C 220 m \uC548\uC5D0\uC11C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC18D\uB825\uC774\uB098 \uD56D\uC18D \uAC70\uB9AC\uB97C \uB0AE\uCD94\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC5EC \uBCF4\uC138\uC694.",use:"\uC774 \uD06C\uAE30\uB85C",slender:"\uB0A0\uC52C\uD615",balanced:"\uADE0\uD615\uD615",stable:"\uC548\uC815\uD615",uses:n=>`\uAE30\uC900: \uCD5C\uACE0 ${n.vmax}\uB178\uD2B8, \uD56D\uC18D ${it(n.range)} nm, \uC9C0\uAE08 \uACE0\uB978 \uC7A5\uBE44 (\uB2E4\uB978 \uD0ED\uC5D0\uC11C \uBC14\uAFC0 \uC218 \uC788\uC74C)`},ch:{pick:"\uB3C4\uC804 \uACFC\uC81C\uB97C \uACE0\uB974\uC138\uC694",on:"\uB3C4\uC804 \uC911",rules:"\uADDC\uCE59",checks:"\uC810\uAC80 \uBAA8\uB450 \uD1B5\uACFC",score:"\uC810\uC218",best:"\uB0B4 \uCD5C\uACE0 \uAE30\uB85D",none:"\uAE30\uB85D \uC5C6\uC74C",save:"\uAE30\uB85D \uC800\uC7A5",saved:"\uC0C8 \uCD5C\uACE0 \uAE30\uB85D \uC800\uC7A5\uB428!",notBest:"\uAE30\uC874 \uCD5C\uACE0 \uAE30\uB85D\uC774 \uB354 \uC88B\uC2B5\uB2C8\uB2E4",share:"\uB3C4\uC804\uC7A5 \uB9C1\uD06C \uBCF5\uC0AC",card:"\uC810\uC218 \uCE74\uB4DC PNG",quit:"\uB3C4\uC804 \uADF8\uB9CC\uD558\uAE30",invalid:"\uC544\uC9C1 \uADDC\uCE59\uC774\uB098 \uC810\uAC80\uC744 \uBABB \uB9DE\uCDC4\uC2B5\uB2C8\uB2E4",copied:"\uB9C1\uD06C \uBCF5\uC0AC\uB428 \u2713",shareText:(n,t)=>`NavalTool \uD568\uC815 \uB9CC\uB4E4\uAE30 \uB3C4\uC804 "${n}"\uC5D0\uC11C ${t}\uB97C \uAE30\uB85D\uD588\uC5B4\uC694. \uC774\uACA8 \uBCF4\uC138\uC694:`},dg:{tip:"3D \uD654\uBA74\uC5D0\uC11C \uC7A5\uBE44\uB97C \uB04C\uC5B4 \uC55E\uB4A4\uB85C \uC62E\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBE68\uAC04 \uC0C1\uC790\uB294 \uACB9\uCE5C \uACF3\uC785\uB2C8\uB2E4.",auto:"\uC790\uB3D9 \uBC30\uCE58",sel:"\uC120\uD0DD\uD55C \uC7A5\uBE44",reset:"\uC6D0\uB798 \uC790\uB9AC",fwd:"\uC55E\uC73C\uB85C",aft:"\uB4A4\uB85C",done:"\uB2EB\uAE30"},note:"\uAC1C\uB150 \uC124\uACC4 \uC218\uC900\uC758 \uCD94\uC815\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uD568\uC815 \uC124\uACC4\uB098 \uD2B9\uC815 \uD568\uC815\uC758 \uC131\uB2A5\uC774 \uC544\uB2D9\uB2C8\uB2E4.",photoOn:"\uC0AC\uC9C4 \uBAA8\uB4DC \uB044\uAE30",photoOff:"\uC0AC\uC9C4 \uBAA8\uB4DC",saved:"PNG \uC800\uC7A5\uB428",slotsTitle:"\uBB34\uC7A5\xB7\uC13C\uC11C",sideHint:"\uC5EC\uB7EC \uAC1C \uC120\uD0DD",short:{sink:"\uACFC\uC801",freeboard:"\uAC74\uD604 \uBD80\uC871",gm:"\uBCF5\uC6D0\uC131(GM) \uBD80\uC871",power:"\uCD9C\uB825 \uACFC\uB2E4",speed:"\uC18D\uB825 \uACFC\uB2E4",aviation:"\uD5EC\uAE30 \uAC11\uD310 \uACF5\uAC04 \uBD80\uC871",fuel:"\uC5F0\uB8CC \uACFC\uB2E4"},k:{disp:"\uBC30\uC218\uB7C9",T:"\uD758\uC218",P:"\uCD9C\uB825",allOk:"\uC810\uAC80 7\uAC1C \uBAA8\uB450 \uD1B5\uACFC. \uACB0\uACFC \uD0ED\uC5D0\uC11C \uC790\uC138\uD788 \uBCF4\uAE30"}}:{disp:"Full-load displacement",light:"Lightship",draught:"Draught",power:"Installed power",crew:"Crew",gm:"Metacentric height GM",fuel:"Fuel",endur:"Endurance",fn:"Froude number",cb:"Block coefficient",lwl:"Waterline length",cruise:"Cruise power",elec:"Generators",unmanned:"Unmanned",checks:"7 checks",wb:"Weight breakdown",groups:{struct:"Hull structure",outfit:"Outfit & systems",mach:"Propulsion",elec:"Electrical",equip:"Weapons & sensors",special:"Type-specific weight",accom:"Accommodation",margin:"Margin",fuel:"Fuel",other:"Other deadweight"},ck:{sink:[n=>`Draught ${it(n.h.T,2)} m leaves a safe margin to the deck.`,n=>`Overloaded: draught ${it(n.h.T,2)} m is too close to the deck. Make the hull bigger or remove equipment.`],freeboard:[(n,t)=>`Freeboard ${it(n.freeboard,2)} m (min. ${it(t.val,2)} m)`,(n,t)=>`Freeboard ${it(n.freeboard,2)} m is below ${it(t.val,2)} m. Increase the depth D.`],gm:[(n,t)=>t.warn?`GM ${it(n.GM,2)} m: very stiff, rolling will be quick and violent.`:`GM ${it(n.GM,2)} m (min. ${it(t.val,2)} m)`,(n,t)=>`GM ${it(n.GM,2)} m is below ${it(t.val,2)} m. Widen the hull or move weight lower.`],power:[(n,t)=>t.warn?`Power density ${it(n.kwPerT,1)} kW/t: high, needs a big machinery space.`:`Power density ${it(n.kwPerT,1)} kW/t`,n=>`Power density ${it(n.kwPerT,1)} kW/t is unrealistic. Lower the top speed.`],speed:[(n,t)=>t.warn?`Froude number ${it(n.Fn,2)}: hump region, power climbs steeply.`:`Froude number ${it(n.Fn,2)}`,n=>`Froude number ${it(n.Fn,2)} is too fast for a displacement monohull this long. Use a multihull or a planing form.`],aviation:[(n,t)=>t.val&&t.val!=="none"?"Aviation facilities fit the hull.":"No aviation facilities",(n,t)=>t.val==="heli"?"A helicopter deck with hangar needs at least 90 m length and 12.5 m beam.":t.val==="helideck"?"A helicopter deck needs at least 70 m length.":"A UAV deck needs at least 38 m length."],fuel:[(n,t)=>`Fuel is ${it(t.val*100,1)}% of displacement${t.warn?" (on the heavy side)":""}`,(n,t)=>`Fuel is ${it(t.val*100,1)}% of displacement, too much. Reduce range or cruise speed.`]},X:{space:[(n,t)=>`Deck space: ${it(t.val.need)} of about ${it(t.val.avail)} m used`,(n,t)=>`Not enough deck: the equipment needs ${it(t.val.need)} m but only about ${it(t.val.avail)} m is free. Lengthen the ship or remove items.`],layout:[()=>"Deck layout: nothing overlaps",(n,t)=>`${t.val} Drag it on the 3D ship or press "Auto-arrange".`],imo:[()=>"Large-angle stability (GZ) meets all 6 IMO criteria.",(n,t)=>`Large-angle stability fails the IMO criteria: ${t.val}. Add beam or depth.`]},shortX:{space:"not enough deck",layout:"items overlap",imo:"fails IMO stability"},where:{house:"the deckhouse",hangar:"the hangar",flight:"the flight deck",edge:"the deck edge"},imoN:{a30:"area 0\u201330\xB0",a40:"area 0\u201340\xB0",a3040:"area 30\u201340\xB0",gz30:"GZ at 30\xB0 or more",amax:"angle of max. GZ",gm:"initial GM"},lnPlan:"Waterline (top view)",lnPlanHint:"drag the dots up or down",lnProf:"Profile (side view)",lnProfHint:"bow rake, sheer, stern rise",lnBody:"Body plan (sections)",lnBodyHint:"drag sideways: section fullness and flare",fm:{Cp:"Prismatic coefficient Cp",CpTip:"Displaced volume \xF7 (midship area \xD7 waterline length). Lower means finer ends, better at high speed, but less displacement.",Cm:"Midship coefficient Cm",CmTip:"Midship section area \xF7 (beam \xD7 draught). Higher means a harder bilge and a flatter bottom.",lcb:"Centre of buoyancy LCB",lcbTip:"Distance from mid-waterline to the centre of buoyancy, % of waterline length, forward positive. Fast ships favour aft (\u2212).",cwp:"Waterplane coefficient Cwp",cwpTip:"Waterplane area \xF7 (waterline length \xD7 beam). Higher gives more initial stability (BM). On automatic it follows the sectional-area curve.",iE:"Entrance half-angle",iETip:"Half-angle of the design waterline at the stem. On automatic it uses the Holtrop estimate.",wT:"Transom width (waterline, \xD7 beam)",wTTip:"Width of the design waterline at the transom, as a fraction of the beam.",tT:"Transom immersion (\xD7 draught)",tTTip:"How deep the bottom of the transom sits below the waterline, as a fraction of the draught. Faster ships have more.",flare:"Flare",auto:"auto",lock:"Keep coefficients (dragging a dot re-solves the rest)",fit:"Fit to speed",clear:"Clear dragged dots",reset:"Start values",csv:"Offset table CSV",obj:"3D hull OBJ (for Rhino)",pSac:"Sectional-area curve",pSacHint:"drag up or down: volume there",pPlanHint:"drag up or down: waterline width",pProfHint:"bow rake, sheer, transom, forefoot",pBodyHint:"drag sideways: section fullness",dashed:"dashed: automatic hull",iEs:"Entrance",colT:"Target",colD:"Design WL",colL:"Loaded",Tcol:"Draught",cwpMiss:n=>`This Cp and transom cannot reach the Cwp you set, so it is ${n}. Try a smaller entrance angle or a narrower transom.`,fitDone:(n,t,e)=>`Set Cp ${t} and LCB ${e}% for Froude number ${n}. These follow general trends in published design guidance; use them as a starting point.`,limit:'The dot stopped where the rest of the hull can still keep the coefficients. To go further, change Cp or LCB above, or turn off "Keep coefficients".',fairOk:"Fairness check: all 6 waterlines run without a wiggle.",fairBad:n=>`Fairness check: the waterline at ${n} wiggles. Move a dragged dot back a little.`},spStd2:"Automatic hull",perfStd2:"Automatic hull",legacy:"older hull",lnAft:"Stern",lnFwd:"Bow",lnStern:"Stern",lnBow:"Bow",lnAftSt:"aft sections",lnFwdSt:"forward sections",sp:"Speed\u2013power curve",spYou:"Your lines",spStd:"Standard lines",spInst:"Installed power",spAt:"Speed",spNeed:"Power needed",perfT:"Basic performance",perfStd:"Standard",perfYou:"Your lines",pf:{disp:"Full-load displacement",T:"Draught",cb:"Block coefficient Cb",cp:"Prismatic coefficient Cp",cm:"Midship coefficient Cm",S:"Wetted surface",Pt:"Power for top speed",vSame:"Speed with the same engines",fuel:"Fuel for the range",gm:"GM",gz:"Max. GZ (angle)",roll:"Roll period",imo:"IMO stability",pass:"pass",fail:"fail"},gzT:"Righting-arm curve (GZ)",gzNote:"Conservative: superstructure and downflooding are not included. Navies use their own standards; this compares against the IMO 2008 IS Code general criteria.",gzVan:"vanishing angle",method:{holtrop:"Holtrop\u2013Mennen resistance",blend:"Holtrop\u2013Mennen blended into a high-speed empirical model",emp:"empirical resistance (multihull / high speed)"},sz:{btn:"Find sizes",run:"Searching\u2026",none:"No size up to 220 m meets everything. Lower the speed or range, or remove some equipment.",use:"Use this size",slender:"Slender",balanced:"Balanced",stable:"Stable",uses:n=>`Uses: top speed ${n.vmax} kn, range ${it(n.range)} nm and the equipment you picked (change them in the other tabs)`},ch:{pick:"Pick a challenge",on:"Challenge on",rules:"Rules",checks:"All design checks pass",score:"Score",best:"My best",none:"no record yet",save:"Save my score",saved:"New best saved!",notBest:"Your earlier best is better",share:"Copy challenge link",card:"Score card PNG",quit:"Leave challenge",invalid:"Rules or checks not met yet",copied:"Link copied \u2713",shareText:(n,t)=>`I scored ${t} in the "${n}" challenge on NavalTool Warship Builder. Beat it:`},dg:{tip:"Drag equipment on the 3D ship to move it fore and aft. Red boxes show clashes.",auto:"Auto-arrange",sel:"Selected",reset:"Standard spot",fwd:"Forward",aft:"Aft",done:"Close"},note:"Concept-stage estimate. Not the design or performance of any real ship.",photoOn:"Exit photo mode",photoOff:"Photo mode",saved:"PNG saved",slotsTitle:"Weapons & sensors",sideHint:"pick any",short:{sink:"overloaded",freeboard:"low freeboard",gm:"low stability (GM)",power:"too much power",speed:"too fast",aviation:"no room for aviation",fuel:"too much fuel"},k:{disp:"displacement",T:"draught",P:"power",allOk:"All 7 checks pass. See Results for details"}},Om=["A","B","M1","M2","AF"],Gn=null,zc=["hull","L","B","D","vmax","vcr","range","prop","paint","name","num"],nt=JSON.parse(JSON.stringify(Ls.frigate));nt.name=De?"\uD55C\uBC14\uB2E4":"Sea Guardian";nt.num="151";nt.hv=2;function _b(){if(location.hash.length<3)return!1;let n=new URLSearchParams(location.hash.slice(1));n.has("p")&&Ls[n.get("p")]&&(nt=JSON.parse(JSON.stringify(Ls[n.get("p")])));let t=n.get("cls"),e=n.get("cv");t&&qn[t]&&qn[t].variants[e]&&(nt=Ru(t,e)),zc.forEach(a=>{if(!n.has(a))return;let o=["hull","prop","paint","name","num"].includes(a)?n.get(a):+n.get(a);(typeof o=="string"||isFinite(o))&&(nt[a]=o)}),nt.crewless=n.get("u")==="1",n.has("name")||(nt.name=De?"\uD55C\uBC14\uB2E4":"Sea Guardian"),n.has("num")||(nt.num="151"),nt.eq={};let i=a=>a==="B"?"sB":a;Is.forEach(a=>{let o=n.has(i(a.id))?i(a.id):a.id;n.has(o)&&!(a.id==="B"&&o==="B"&&isFinite(+n.get(o)))&&(nt.eq[a.id]=a.multi?n.get(o).split(".").filter(Boolean):n.get(o))});let s=dm(n.get("ln"));s?nt.lines=s:delete nt.lines,nt.hv=n.get("hv")==="2"?2:1;let r=mm(n.get("hf"));return r&&nt.hv===2?nt.form=r:nt.cls||delete nt.form,nt.hv===2&&delete nt.lines,nt.off={},(n.get("o")||"").split("_").forEach(a=>{let o=a.match(/^([A-Z0-9]+)(-?\d+(?:\.\d+)?)$/);o&&Om.includes(o[1])&&(nt.off[o[1]]=+o[2])}),n.has("ch")&&kr[n.get("ch")]&&(Gn=n.get("ch")),!0}function Yu(){let n=new URLSearchParams;zc.forEach(e=>{var i;return n.set(e,(i=nt[e])!=null?i:"")}),nt.crewless&&n.set("u","1"),Is.forEach(e=>{let i=nt.eq[e.id];i&&(!Array.isArray(i)||i.length)&&n.set(e.id==="B"?"sB":e.id,Array.isArray(i)?i.join("."):i)}),nt.hv===2?(n.set("hv","2"),nt.form&&n.set("hf",pm(nt.form))):nt.lines&&n.set("ln",um(nt.lines));let t=Object.entries(nt.off||{}).filter(([,e])=>Math.abs(e)>.05).map(([e,i])=>e+Math.round(i*10)/10).join("_");t&&n.set("o",t),Gn&&n.set("ch",Gn),nt.cls&&(n.set("cls",nt.cls),n.set("cv",nt.cv)),history.replaceState(null,"","#"+n.toString())}function Zu(n,t){n.innerHTML=Object.entries(t).map(([e,i])=>`<option value="${e}">${$e(i)}</option>`).join("")}Zu(Rt("hull"),pp);Zu(Rt("prop"),Cr);Zu(Rt("paint"),bu);Rt("presets").innerHTML=Object.entries(Ls).map(([n,t])=>`<button type="button" data-p="${n}">${$e(t)}</button>`).join("");Rt("slots").innerHTML=Is.map(n=>n.multi?`<div class="wb-slot"><label>${$e(n)} <span class="hint">\xB7 ${Pt.sideHint}</span></label><div class="wb-checks">${n.opts.filter(t=>t!=="none").map(t=>`<label class="ck"><input type="checkbox" data-slot="${n.id}" value="${t}"> ${$e(an[t])}</label>`).join("")}</div></div>`:`<div class="wb-slot"><label for="s_${n.id}">${$e(n)}</label><select id="s_${n.id}" data-slot="${n.id}">${n.opts.map(t=>`<option value="${t}">${$e(an[t])}</option>`).join("")}</select></div>`).join("");var Uc={L:[12,340,1],B:[3,45,.1],D:[1.5,32,.1],vmax:[10,50,1],vcr:[6,30,1],range:[200,1e4,100]};function zr(){zc.forEach(t=>{var s;let e=Rt(t);e&&(e.value=(s=nt[t])!=null?s:"");let i=Rt(t+"Out");i&&(i.textContent=it(+nt[t],Uc[t]&&Uc[t][2]<1?1:0))}),Rt("crewless").checked=!!nt.crewless,Is.forEach(t=>{if(t.multi)document.querySelectorAll(`[data-slot="${t.id}"]`).forEach(e=>{e.checked=(nt.eq[t.id]||[]).includes(e.value)});else{let e=Rt("s_"+t.id);e.value=nt.eq[t.id]||t.opts[0]}});let n=Rt("s_H").closest(".wb-slot");n.hidden=!["heli","uav"].includes(nt.eq.AF)}function Bm(){zc.forEach(n=>{let t=Rt(n);if(!t)return;nt[n]=["hull","prop","paint","name","num"].includes(n)?t.value:+t.value;let e=Rt(n+"Out");e&&(e.textContent=it(+nt[n],Uc[n]&&Uc[n][2]<1?1:0))}),nt.vcr>nt.vmax&&(nt.vcr=nt.vmax,Rt("vcr").value=nt.vcr),nt.crewless=Rt("crewless").checked,nt.eq={},Is.forEach(n=>{n.multi?nt.eq[n.id]=[...document.querySelectorAll(`[data-slot="${n.id}"]:checked`)].map(t=>t.value):nt.eq[n.id]=Rt("s_"+n.id).value}),Rt("s_H").closest(".wb-slot").hidden=!["heli","uav"].includes(nt.eq.AF)}var Sm={struct:"#1d4e89",outfit:"#5b8fc7",mach:"#0e9aa7",elec:"#7cc6cc",equip:"#c2410c",special:"#7c3aed",accom:"#f4b942",margin:"#94a3b8",fuel:"#334155",other:"#cbd5e1"},Dc=n=>{let t=Is.find(e=>e.id===n);return t?$e(t):n},wm=(n,t)=>(Pt.ck[n.id]||Pt.X[n.id])[n.ok?0:1](t,n),vb=n=>Pt.short[n.id]||Pt.shortX[n.id],yb=null,bb=null,Mi=null;function Mb(n,t,e){let i={x:"kn",y:"MW",title:Pt.sp,inst:Pt.spInst+" "+it(n.Pinst/1e3,1)+" MW"},s=Math.max(nt.vmax*1.2,nt.vmax+4);Mi=[{pts:Ou(nt,n,s),cls:"c-you"}],e&&Mi.unshift({pts:Ou(nt,e.r,s),cls:"c-std"});let r=Hu(Mi,{inst:n.Pinst,vcr:nt.vcr,vmax:nt.vmax},i),a=nt.hv===2?Pt.spStd2:Pt.spStd,o=`<h3>${Pt.sp}</h3><div class="wb-legend">${e?`<span><i style="background:#94a3b8"></i>${a}</span>`:""}<span><i style="background:#0e9aa7"></i>${Pt.spYou}</span><span><i style="background:#c2410c"></i>${Pt.spInst}</span></div>`;o+=`<div class="wb-chartbox" id="spBox">${r.svg}</div>`,o+=`<label class="wb-read">${Pt.spAt} <b id="spV">${it(nt.vmax)}</b> kn <input type="range" id="spR" min="4" max="${Math.round(s)}" step="0.5" value="${nt.vmax}"> <span id="spOut"></span></label>`,o+=`<p class="hint">${Pt.method[n.rMax.method]||""}</p>`;let l=(h,d,f)=>`<tr><th>${h}</th>${e?`<td>${f}</td>`:""}<td><b>${d}</b></td></tr>`,c=e,u=h=>h.imo.pass?`<span class="wb-ok">\u2713 ${Pt.pf.pass}</span>`:`<span class="wb-bad">\u2715 ${Pt.pf.fail}</span>`;return o+=`<h3>${Pt.perfT}</h3><table class="wb-perf"><thead><tr><th></th>${c?`<th>${nt.hv===2?Pt.perfStd2:Pt.perfStd}</th>`:""}<th>${c?Pt.perfYou:""}</th></tr></thead><tbody>`,o+=l(Pt.pf.disp,it(n.disp)+" t",c&&it(c.r.disp)+" t"),o+=l(Pt.pf.T,it(n.h.T,2)+" m",c&&it(c.r.h.T,2)+" m"),o+=l(Pt.pf.cb,it(t.coefs.Cb,3),c&&it(c.coefs.Cb,3)),o+=l(Pt.pf.cp,it(t.coefs.Cp,3),c&&it(c.coefs.Cp,3)),o+=l(Pt.pf.cm,it(t.coefs.Cm,3),c&&it(c.coefs.Cm,3)),o+=l(Pt.pf.S,it(n.h.S)+" m\xB2",c&&it(c.r.h.S)+" m\xB2"),o+=l(Pt.pf.Pt,it(n.Pinst/1e3,1)+" MW",c&&it(c.r.Pinst/1e3,1)+" MW"),c&&(o+=l(Pt.pf.vSame,it(am(nt,n,c.r.Pinst),1)+" kn",it(nt.vmax,1)+" kn")),o+=l(Pt.pf.fuel,it(n.fuel)+" t",c&&it(c.r.fuel)+" t"),o+=l(Pt.pf.gm,it(n.GM,2)+" m",c&&it(c.r.GM,2)+" m"),o+=l(Pt.pf.gz,`${it(t.st.imo.maxGz,2)} m (${it(t.st.imo.maxDeg)}\xB0)`,c&&`${it(c.st.imo.maxGz,2)} m (${it(c.st.imo.maxDeg)}\xB0)`),o+=l(Pt.pf.roll,it(t.roll,1)+" s",c&&it(c.roll,1)+" s"),o+=l(Pt.pf.imo,u(t.st),c&&u(c.st)),o+="</tbody></table>",o}function Sb(n,t){let e=t.st.imo,i=`<h3>${Pt.gzT} ${e.pass?'<span class="wb-ok">\u2713</span>':'<span class="wb-bad">\u2715</span>'}</h3>`;return i+='<div class="wb-legend"><span><i style="background:#0e9aa7"></i>GZ</span><span><i style="background:#c2410c"></i>GM</span><span><i style="background:#94a3b8"></i>0.2 m</span></div>',i+=`<div class="wb-chartbox">${Mm(t.st.gz,n.GM,e,{x:"\xB0",y:"GZ m",title:Pt.gzT})}</div><ul class="wb-checklist wb-imo">`,e.items.forEach(s=>{i+=`<li class="${s.ok?"ok":"bad"}">${Pt.imoN[s.id]}: <b>${it(s.val,s.d)} ${s.unit}</b> (\u2265 ${it(s.min,s.d)})</li>`}),i+=`</ul><p class="hint">${e.vanish?Pt.gzVan+" "+it(e.vanish)+"\xB0 \xB7 ":""}${Pt.gzNote}</p>`,i}function wb(n,t,e){let i=(p,x,g)=>`<div class="stat${g?" hl":""}"><b>${p}</b><span>${x}</span></div>`,s=n.checks.length,r='<div class="grid kpis">'+i(it(n.disp)+" t",Pt.disp,!0)+i(it(n.h.T,2)+" m",Pt.draught)+i(it(n.Pinst/1e3,1)+" MW",Pt.power)+i(nt.crewless?Pt.unmanned:it(n.crew),Pt.crew)+i(it(n.GM,2)+" m",Pt.gm)+i(it(n.fuel)+" t",Pt.fuel)+"</div>";r+=`<p class="hint" style="margin-top:8px">${Pt.light} ${it(n.light)} t \xB7 ${Pt.cb} ${it(n.Cb,3)} \xB7 ${Pt.lwl} ${it(n.h.Lwl,1)} m \xB7 ${Pt.fn} ${it(n.Fn,2)} \xB7 ${Pt.cruise} ${it(n.Pcr/1e3,2)} MW \xB7 ${Pt.elec} ${n.nGen} \xD7 ${it(n.genEach)} kW \xB7 ${Pt.endur} ${it(n.endurance,1)}</p>`;let a=n.checks.filter(p=>!p.ok).length,o=De?`\uC810\uAC80 ${s}\uAC1C`:`${s} checks`;r+=`<h3>${o} ${a?`<span class="wb-bad">\u2715 ${a}</span>`:'<span class="wb-ok">\u2713</span>'}</h3><ul class="wb-checklist">`,n.checks.forEach(p=>{r+=`<li class="${p.ok?p.warn?"warn":"ok":"bad"}">${wm(p,n)}</li>`}),r+="</ul>",t&&(r+=Mb(n,t,e)+Sb(n,t));let l={struct:n.W.struct,outfit:n.W.outfit,mach:n.W.mach,elec:n.W.elec,equip:n.W.equip,special:n.W.special||0,accom:n.W.accom,margin:n.W.margin,fuel:n.dwt.fuel,other:n.dw-n.dwt.fuel};l.special||delete l.special;let c=Object.values(l).reduce((p,x)=>p+x,0);r+=`<h3>${Pt.wb}</h3><div class="wb-bar">`+Object.entries(l).map(([p,x])=>`<span style="width:${x/c*100}%;background:${Sm[p]}" title="${Pt.groups[p]}: ${it(x)} t"></span>`).join("")+"</div>",r+='<div class="wb-legend">'+Object.entries(l).map(([p,x])=>`<span><i style="background:${Sm[p]}"></i>${Pt.groups[p]} <b>${it(x)} t</b></span>`).join("")+"</div>",r+=`<p class="hint">${Pt.note}</p>`,Rt("out").innerHTML=r,Eb(n,e);let u=n.checks.find(p=>!p.ok),h=(p,x)=>`<span><b>${p}</b>${x}</span>`,d=De?`\uC810\uAC80 ${s}\uAC1C \uBAA8\uB450 \uD1B5\uACFC. \uACB0\uACFC \uD0ED\uC5D0\uC11C \uC790\uC138\uD788 \uBCF4\uAE30`:`All ${s} checks pass. See Results for details`;Rt("kpi").innerHTML='<div class="wb-kpis">'+h(it(n.disp)+" t",Pt.k.disp)+h(it(n.h.T,2)+" m",Pt.k.T)+h(it(n.Pinst/1e3,1)+" MW",Pt.k.P)+h(it(n.GM,2)+" m","GM")+"</div>"+(u?`<div class="wb-fix bad">\u2715 ${wm(u,n)}</div>`:`<div class="wb-fix ok">\u2713 ${d}</div>`);let f=n.checks.filter(p=>p.ok).length;Rt("badge").innerHTML=`<b>${Oc(nt.name||"")}${nt.num?" \xB7 "+Oc(nt.num):""}</b><span>${it(n.disp)} t \xB7 ${it(nt.L)} m \xB7 ${it(nt.vmax)} kn \xB7 <em class="${f===s?"ok":"bad"}">${f===s?"\u2713":"\u2715"} ${f}/${s}</em></span>`+(u?`<i class="wb-bfix">\u2715 ${vb(u)}</i>`:""),qu(n)}function Eb(n,t){let e=Rt("spR");if(!e||!Mi)return;let i=Rt("spBox"),s=i.querySelector("svg"),r=Mi[0].pts[Mi[0].pts.length-1].v,a=(l,c)=>{let u=0;for(;u<l.length-2&&l[u+1].v<c;)u++;let h=l[u],d=l[u+1];return h.P+(d.P-h.P)*(c-h.v)/(d.v-h.v)},o=()=>{let l=+e.value;Rt("spV").textContent=it(l,1);let c=a(Mi[Mi.length-1].pts,l),u=t?a(Mi[0].pts,l):null;Rt("spOut").innerHTML=`${Pt.spNeed} <b>${it(c/1e3,1)} MW</b>`+(u!=null?` \xB7 ${nt.hv===2?Pt.spStd2:Pt.spStd} ${it(u/1e3,1)} MW`:"");let h=Hu(Mi,{inst:n.Pinst,vcr:nt.vcr,vmax:nt.vmax},{x:"",y:"",title:"",inst:""}),d=s.querySelector(".c-dot"),f=s.querySelector(".c-dot2");d.setAttribute("cx",h.X(Math.min(l,r))),d.setAttribute("cy",h.Y(c/1e3)),u!=null&&(f.setAttribute("cx",h.X(Math.min(l,r))),f.setAttribute("cy",h.Y(u/1e3)))};e.addEventListener("input",o),o()}function Oc(n){return String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}var Bs=Rt("view"),pe=null,Em=null,Tm="",Xi=null,ui=null;try{pe=rm(Bs,Bs.dataset.root||"../")}catch{Bs.classList.add("nogl")}function oo(n){return pe?(Tm!==nt.paint&&(Em=Qp(nt.paint,bu),Tm=nt.paint),Xi=Kp(nt,n,Em),pe.setShip(Xi,{L:nt.L,B:nt.B,D:nt.D,T:n.h.T}),In&&Hc(),km(),Xi):null}var $i=De?{title:"\uCCB4\uD5D8",heliUp:"\uD5EC\uAE30 \uC774\uD568",heliDown:"\uD5EC\uAE30 \uCC29\uD568",droneUp:"\uB4DC\uB860 \uC774\uB959",droneDown:"\uB4DC\uB860 \uCC29\uB959",gun:"\uD568\uD3EC \uC0AC\uACA9",vls:"\uBBF8\uC0AC\uC77C \uBC1C\uC0AC",boat:"\uB2E8\uC815 \uC9C4\uC218",reset:"\uCC98\uC74C\uC73C\uB85C"}:{title:"Try it",heliUp:"Helicopter take-off",heliDown:"Land helicopter",droneUp:"Drone take-off",droneDown:"Land drone",gun:"Fire gun",vls:"Launch missile",boat:"Launch boat",reset:"Reset"},Os=Rt("fxBar");function km(){if(!Os||!pe)return;let n=pe.fxAvail(),t=pe.fx,e=[];if(n.heli&&e.push(["heli",n.drone?t.air?$i.droneDown:$i.droneUp:t.air?$i.heliDown:$i.heliUp]),n.gun&&e.push(["gun",$i.gun]),n.vls&&e.push(["vls",$i.vls]),n.boat&&e.push(["boat",$i.boat,t.boatOut]),!e.length){Os.hidden=!0,Os.innerHTML="";return}e.push(["reset",$i.reset]),Os.hidden=!1,Os.innerHTML=`<span>${$i.title}</span>`+e.map(([i,s,r])=>`<button type="button" data-fx="${i}"${r?" disabled":""}>${s}</button>`).join("")}Os&&Os.addEventListener("click",n=>{let t=n.target.closest("[data-fx]");!t||!pe||(pe.play(t.dataset.fx),km(),window.ntTrack&&window.ntTrack("wb_fx_"+t.dataset.fx))});function zm(n,t){if(n.checks=n.checks.filter(r=>r.id!=="layout"),!t)return;let e=t.userData.conflicts||[],i=r=>r.startsWith("item:")?Dc(r.slice(5)):Pt.where[r]||r,s=e.length?e.slice(0,1).map(r=>De?`${Dc(r.slot)} \u2194 ${r.bad.map(i).join(", ")} \uACB9\uCE68.`:`${Dc(r.slot)} clashes with ${r.bad.map(i).join(", ")}.`).join(" "):"";n.checks.push({id:"layout",ok:!e.length,val:s,warn:!1})}var qi=!0;function Tn(){let n=Lr(nt);if(n&&Cu(nt),Pb(n),n&&n.v.type==="sub"){Ib(n);return}let t=Gi(nt);ui=t,nt._T=t.h.T;let e=Bu(nt,t),i=e.st.imo.items.filter(o=>!o.ok).map(o=>Pt.imoN[o.id]).join(", ");t.checks.push({id:"imo",ok:e.st.imo.pass,val:i,warn:!1}),nt._Td=t.Td;let s=null;if(nt.hv===2?!!nt.form:!!nt.lines){let o=om(nt);s=Bu(Object.assign({},nt,{lines:void 0,form:void 0}),o)}yb=e,bb=s;let a=oo(t);zm(t,a),wb(t,e,s),Yu(),Ab(),nt.hv===2?Fc&&(Fc.draw(),Fc.setResult(t,e.coefs)):Nc&&(Nc.draw(),Nc.setCoefs(Tb(e,s))),pe&&qi&&(pe.view("hero"),qi=!1),Wm()}function Tb(n,t){let e=n.coefs,i=`Cb ${it(e.Cb,3)} \xB7 Cp ${it(e.Cp,3)} \xB7 Cm ${it(e.Cm,3)} \xB7 ${De?"\uD544\uC694 \uCD9C\uB825":"power"} <b>${it(n.r.Pinst/1e3,1)} MW</b>`;if(!t)return i;let s=(n.r.Pinst/t.r.Pinst-1)*100;return i+` <span class="${s<=0?"wb-ok":"wb-bad"}">(${s<=0?"":"+"}${it(s,1)}% ${De?"\uD45C\uC900 \uB300\uBE44":"vs standard"})</span>`}var Am,Hm=()=>{clearTimeout(Am),Am=setTimeout(Tn,120)};Rt("form").addEventListener("input",n=>{n.target.closest("#classes, #quick, #sizer, #chal, #lines, #hullform")||(Bm(),Hm())});Rt("form").addEventListener("change",n=>{n.target.closest("#classes, #quick, #sizer, #chal, #lines, #hullform")||(n.target.id==="hull"&&(delete nt.lines,delete nt.form,nt.cls&&(delete nt.cls,delete nt.cv,delete nt.extra,delete nt.kStruct)),Bm(),Hm())});Rt("presets").addEventListener("click",n=>{let t=n.target.closest("button[data-p]");if(!t)return;let e={name:nt.name,num:nt.num};nt=JSON.parse(JSON.stringify(Ls[t.dataset.p])),Object.assign(nt,e),nt.off={},nt.hv=2,e.num||(nt.num="151"),document.querySelectorAll("#presets button").forEach(i=>i.classList.toggle("on",i===t)),zr(),qi=!0,Tn()});var Nc=null;Rt("lines")&&(Nc=fm(Rt("lines"),()=>nt,(n,t)=>{if(nt.lines=n,t){Tn();return}if(ui&&pe){let e=Gi(Object.assign({},nt,{_fast:!0}));oo(e)}},Pt));var Fc=null;Rt("hullform")&&(Fc=gm(Rt("hullform"),{getD:()=>nt,T:Pt,f:it,onChange:(n,t)=>{if(n?nt.form=n:delete nt.form,t){Tn();return}if(ui&&pe){let e=Gi(Object.assign({},nt,{_fast:!0}));oo(e)}}}));function Ab(){let n=nt.hv!==2;Rt("hullform")&&(Rt("hullform").hidden=n),Rt("lines")&&(Rt("lines").hidden=!n),Rt("legacyNote")&&(Rt("legacyNote").hidden=!n),Rt("formHint")&&(Rt("formHint").hidden=n)}var Rm=Rt("linesReset");Rm&&Rm.addEventListener("click",()=>{delete nt.lines,delete nt.form,Tn()});var Cm=Rt("toForm");Cm&&Cm.addEventListener("click",()=>{nt.hv=2,delete nt.lines,delete nt.form,Tn()});var In=null,bi=null,Bc=new La,kc=new wt;function Pm(n){let t=pe.renderer.domElement.getBoundingClientRect();kc.set((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1),Bc.setFromCamera(kc,pe.camera);let i=(Xi?Bc.intersectObject(Xi,!0):[]).find(s=>s.object.userData.slot&&Om.includes(s.object.userData.slot));return i?i.object.userData.slot:null}function Im(n,t){let e=pe.renderer.domElement.getBoundingClientRect();kc.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),Bc.setFromCamera(kc,pe.camera);let i=new hn(new W(0,1,0),-t),s=new W;return Bc.ray.intersectPlane(i,s)?s.x+nt.L/2:null}function Hc(){let n=Rt("sel");if(!n)return;if(!In||!Xi||!(Xi.userData.items||[]).some(e=>e.slot===In)){n.hidden=!0,In=null;return}let t=nt.eq[In];n.hidden=!1,n.querySelector("b").textContent=`${Dc(In)} \xB7 ${$e(an[t]||an.none)}`}if(pe){let n=pe.renderer.domElement;n.addEventListener("pointerdown",i=>{let s=Pm(i);if(!s)return;let r=Xi.userData.items.find(l=>l.slot===s),a=(r.z!=null?r.z:Xi.userData.deckZ((r.a+r.b)/2))-(nt._T||0),o=Im(i,a);o!=null&&(bi={slot:s,y:a,x0:o,off0:(nt.off||{})[s]||0,moved:!1,id:i.pointerId},In=s,Hc(),pe.controls.enabled=!1,n.setPointerCapture(i.pointerId),i.preventDefault())});let t=0;n.addEventListener("pointermove",i=>{if(!bi){n.style.cursor=Pm(i)?"move":"";return}let s=Im(i,bi.y);s!=null&&(nt.off=nt.off||{},nt.off[bi.slot]=Math.max(-nt.L,Math.min(nt.L,bi.off0+(s-bi.x0))),bi.moved=!0,t||(t=requestAnimationFrame(()=>{t=0;let r=oo(ui);zm(ui,r)})))});let e=()=>{if(!bi)return;let i=bi.moved;bi=null,pe.controls.enabled=!0,i&&Tn()};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e)}var Lm=n=>{In&&(nt.off=nt.off||{},nt.off[In]=(nt.off[In]||0)+n,Tn())};Rt("sel")&&(Rt("selFwd").addEventListener("click",()=>Lm(1)),Rt("selAft").addEventListener("click",()=>Lm(-1)),Rt("selReset").addEventListener("click",()=>{In&&nt.off&&delete nt.off[In],Tn()}),Rt("selClose").addEventListener("click",()=>{In=null,Hc()}));var Dm=Rt("autoArr");Dm&&Dm.addEventListener("click",()=>{nt.off={},In=null,Hc(),Tn()});function Rb(){let n=Rt("szInfo");n&&(n.textContent=Pt.sz.uses(nt))}Rt("szGo")&&Rt("szGo").addEventListener("click",async()=>{let n=Rt("szGo"),t=Rt("szOut");n.disabled=!0,n.textContent=Pt.sz.run,t.innerHTML='<div class="wb-prog"><i id="szBar"></i></div>';let e=JSON.parse(JSON.stringify(nt));delete e.off;let i=await Lc(e,s=>{let r=Rt("szBar");r&&(r.style.width=Math.round(s*100)+"%")});if(n.disabled=!1,n.textContent=Pt.sz.btn,!i.length){t.innerHTML=`<p class="wb-bad">${Pt.sz.none}</p>`;return}t.innerHTML='<div class="wb-sizes">'+i.map((s,r)=>`<div class="wb-size"><b>${Pt.sz[s.shape]}</b><span>${it(s.d.L)} \xD7 ${it(s.d.B,1)} \xD7 ${it(s.d.D,1)} m</span><span>${it(s.r.disp)} t \xB7 ${it(s.r.Pinst/1e3,1)} MW \xB7 GM ${it(s.r.GM,2)} m</span><button type="button" class="ghost" data-sz="${r}">${Pt.sz.use}</button></div>`).join("")+"</div>",t.querySelectorAll("[data-sz]").forEach(s=>s.addEventListener("click",()=>{let r=i[+s.dataset.sz];Object.assign(nt,{L:r.d.L,B:r.d.B,D:r.d.D}),nt.off={},zr(),qi=!0,Tn(),window.ntTrack&&window.ntTrack("wb_size_use")})),window.ntTrack&&window.ntTrack("wb_size_find")});var Ce=De?{title:"\uC5B4\uB5A4 \uBC30\uB97C \uB9CC\uB4E4\uAE4C\uC694?",pick:"\uB2EE\uC740 \uD568\uC815 \uACE0\uB974\uAE30",warn:"\uC2E4\uC81C \uD568\uC815\uC744 \uB2EE\uAC8C \uB9CC\uB4E0 \uCD08\uC548\uC774\uC5D0\uC694. \uC2E4\uC81C \uC124\uACC4 \uC790\uB8CC\uAC00 \uC544\uB2C8\uC5D0\uC694. \uBAA8\uC2B5\uACFC \uD06C\uAE30\uB9CC \uACF5\uAC1C \uC790\uB8CC\uB97C \uCC38\uACE0\uD588\uC5B4\uC694.",pub:"\uACF5\uAC1C \uC790\uB8CC",calc:"\uC774 \uB3C4\uAD6C \uACC4\uC0B0",ratio:n=>`\uACF5\uAC1C \uAC12\uC758 ${it(n*100)}%`,src:"\uCD9C\uCC98: \uC704\uD0A4\uBC31\uACFC(\uC601\uBB38)",big:"\uC774 \uB3C4\uAD6C\uC758 \uC911\uB7C9\xB7\uC800\uD56D \uC2DD\uC740 \uD638\uC704\uD568\xB7\uAD6C\uCD95\uD568 \uD06C\uAE30\uC5D0 \uB9DE\uCD98 \uAC83\uC774\uB77C, \uC774 \uD568\uC885\uC758 \uAC12\uC740 \uCC38\uACE0\uC6A9\uC774\uC5D0\uC694. \uC7A5\uAC11\xB7\uC8FC\uD3EC\uD0D1\xB7\uD568\uC7AC\uAE30\xB7\uD56D\uACF5\uC720\uCC98\uB7FC \uC2DD\uC5D0 \uC5C6\uB294 \uBB34\uAC8C\uB97C \uACF5\uAC1C \uC790\uB8CC \uD06C\uAE30\uB85C \uB354\uD588\uC5B4\uC694.",aegis:"\uC911\uB7C9 \uC2DD\uC740 \uAD6C\uCD95\uD568 \uD06C\uAE30\uC5D0\uC11C \uB9DE\uCD98 \uAC83\uC774\uB77C \uACF5\uAC1C \uAC12\uBCF4\uB2E4 10~20% \uAC00\uBCCD\uAC8C \uB098\uC62C \uC218 \uC788\uC5B4\uC694.",sub:"\uC7A0\uC218\uD568\uC740 \uC218\uC0C1\uD568 \uC800\uD56D\xB7\uBCF5\uC6D0\uC131 \uC2DD\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694. \uC120\uCCB4\uB97C \uD68C\uC804\uCCB4\uB85C \uBCF4\uACE0 \uBD80\uD53C\uB85C \uBC30\uC218\uB7C9\uC744, \uC7A0\uD56D \uB9C8\uCC30 \uC800\uD56D\uC73C\uB85C \uCD9C\uB825\uC744 \uB530\uB85C \uACC4\uC0B0\uD574\uC694.",fixed:"\uC774 \uD568\uC885\uC740 \uC7A5\uBE44\uAC00 \uC2E4\uC81C \uBC30\uCC98\uB7FC \uC815\uD574\uC838 \uC788\uC5B4\uC694. \uC120\uCCB4 \uD0ED\uC5D0\uC11C \uAE38\uC774\xB7\uD3ED\xB7\uAE4A\uC774\uB97C \uBC14\uAFB8\uBA74 \uBB34\uAC8C\uC640 \uD758\uC218\uAC00 \uB530\uB77C \uBC14\uB00C\uC5B4\uC694.",surf:"\uC218\uC0C1 \uBC30\uC218\uB7C9",subm:"\uC218\uC911 \uBC30\uC218\uB7C9",dia:"\uC9C0\uB984(\uD3ED)",len:"\uAE38\uC774",vs:"\uC7A0\uD56D \uCD5C\uACE0 \uC18D\uB825",pw:"\uC7A0\uD56D\uC5D0 \uD544\uC694\uD55C \uCD9C\uB825",ff:"\uD615\uC0C1 \uACC4\uC218 k",cf:"\uB9C8\uCC30 \uACC4\uC218 Cf",subNote:"\uC218\uC0C1 \uBC30\uC218\uB7C9\uC740 \uC608\uBE44 \uBD80\uB825 11.7%(\uACF5\uAC1C\uB41C \uC218\uC0C1\xB7\uC218\uC911 \uBC30\uC218\uB7C9\uC758 \uCC28\uC774)\uB85C \uC7A1\uC558\uC5B4\uC694. \uCD9C\uB825\uC740 \uC120\uCCB4\uC640 \uD568\uAD50\uD0D1\xB7\uAF2C\uB9AC\uB0A0\uAC1C 30%\uB97C \uB354\uD55C \uB9C8\uCC30 \uC800\uD56D\uC5D0\uC11C \uB098\uC640\uC694.",kn:"\uB178\uD2B8",full:"\uB9CC\uC7AC",light:"\uACBD\uD558",std:"\uAE30\uC900",mission:"\uC784\uBB34\uB85C \uC9C1\uC811 \uD06C\uAE30 \uCC3E\uAE30"}:{title:"What kind of ship?",pick:"Pick a look-alike",warn:"A draft made to look like the real class. It is not real design data: only the look and the size follow public sources.",pub:"Published",calc:"This tool",ratio:n=>`${it(n*100)}% of the published figure`,src:"Source: Wikipedia (English)",big:"The weight and resistance formulas here are tuned to frigates and destroyers, so for this type the numbers are a rough guide. Weights the formulas do not know (armour, turrets, aircraft, aviation fuel) are added from public sizes.",aegis:"The weight formulas are tuned to destroyers and can come out 10 to 20% lighter than the published figure.",sub:"Submarines do not use the surface-ship resistance or stability formulas. The hull is treated as a body of revolution: displacement from its volume, power from submerged friction drag.",fixed:"This type keeps its equipment like the real ship. Change length, beam and depth on the Hull tab and the weight and draught follow.",surf:"Surfaced",subm:"Submerged",dia:"Diameter (beam)",len:"Length",vs:"Top speed submerged",pw:"Power needed submerged",ff:"Form factor k",cf:"Friction coefficient Cf",subNote:"Surfaced displacement uses a reserve buoyancy of 11.7% (the gap between the published surfaced and submerged figures). Power comes from friction drag plus 30% for the sail and fins.",kn:"kn",full:"full load",light:"light",std:"standard",mission:"Or size a ship for a mission"},Gm=null,Vm=null;function Wm(){let n=Rt("classes");if(!n)return;let t=Lr(nt),e=t&&nt.cls||Gm,i=`<p class="wb-qh">${Ce.title}</p><div class="wb-qm wb-cm">`+Object.entries(qn).map(([s,r])=>`<button type="button" data-cls="${s}" class="${e===s?"on":""}"><i>${r.icon}</i><b>${$e(r)}</b><span>${De?r.kd:r.ed}</span></button>`).join("")+"</div>";e&&(i+=`<p class="wb-qh">${Ce.pick}</p><div class="chips">`+Object.entries(qn[e].variants).map(([s,r])=>`<button type="button" data-cv="${e}/${s}" class="${t&&nt.cv===s?"on":""}">${$e(r)}</button>`).join("")+"</div>"),t&&(i+=Cb(t)),n.innerHTML=i}function Cb(n){let t=n.v.ref,e=n.v.type,i=(a,o)=>`<span><b>${a}</b> ${o}</span>`,s="";if(e==="sub"){let a=Vm;s=a?i(Ce.surf,`${it(a.surf)} t \xB7 ${Ce.pub} ${it(t.surf)} t`)+i(Ce.subm,`${it(a.sub)} t \xB7 ${Ce.pub} ${it(t.sub)} t (${Ce.ratio(a.sub/t.sub)})`):""}else ui&&(s=i(Ce.calc,`${De?"\uB9CC\uC7AC \uC57D ":"about "}${it(ui.disp)} t${De?"":" full load"} \xB7 ${it(nt.L)} \xD7 ${it(nt.B,1)} m \xB7 ${De?"\uD758\uC218":"draught"} ${it(ui.h.T,1)} m`)+i(Ce.pub,`${Ce.full} ${it(t.full)} t${t.light?` \xB7 ${Ce.light} ${it(t.light)} t`:""}${t.std?` \xB7 ${Ce.std} ${it(t.std)} t`:""} \xB7 ${it(t.L,1)} \xD7 ${it(t.B,1)} m${t.Bfd?` (${De?"\uBE44\uD589\uAC11\uD310":"flight deck"} ${it(t.Bfd,1)} m)`:""} \xB7 ${De?"\uD758\uC218":"draught"} ${it(t.T,1)} m`)+`<span class="hint">${Ce.ratio(ui.disp/t.full)}</span>`);let r=e==="sub"?Ce.sub:e==="combatant"?n.c===qn.aegis?Ce.aegis:"":Ce.big;return`<div class="wb-qres wb-cres"><p class="wb-cwarn">${Ce.warn}</p><div class="wb-cnums">${s}</div><p class="hint">${$e(t.note)}. <a href="${t.src}" target="_blank" rel="noopener">${Ce.src}</a></p>${r?`<p class="hint">${r}</p>`:""}</div>`}function Pb(n){let t=!!(n&&n.v.type!=="combatant"),e=Rt("typeNote");e&&(e.hidden=!t,e.textContent=Ce.fixed),Rt("slots")&&(Rt("slots").hidden=t),Rt("autoArr")&&(Rt("autoArr").hidden=t);let i=!!(n&&n.v.type==="sub");["hullform","formHint","linesReset"].forEach(s=>{let r=Rt(s);r&&i&&(r.hidden=!0)})}function Ib(n){let t=Ap(nt,n.v.ref);Vm=t,ui=null,oo(Object.assign({},t,{h:{T:t.T}}));let e=(r,a,o)=>`<div class="stat${o?" hl":""}"><b>${r}</b><span>${a}</span></div>`,i='<div class="grid kpis">'+e(it(t.sub)+" t",Ce.subm,!0)+e(it(t.surf)+" t",Ce.surf)+e(it(nt.L,1)+" m",Ce.len)+e(it(nt.B,1)+" m",Ce.dia)+e(it(nt.vmax)+" "+Ce.kn,Ce.vs)+e(it(t.P,1)+" MW",Ce.pw)+"</div>";i+=`<p class="hint" style="margin-top:8px">L/D ${it(t.LD,1)} \xB7 ${Ce.ff} ${it(t.k,3)} \xB7 ${Ce.cf} ${it(t.Cf*1e3,2)}\xD710\u207B\xB3 \xB7 ${De?"\uC816\uC740 \uBA74\uC801":"wetted area"} ${it(t.S)} m\xB2</p>`,i+=`<p class="hint">${Ce.subNote}</p><p class="hint">${Ce.sub}</p>`,Rt("out").innerHTML=i;let s=(r,a)=>`<span><b>${r}</b>${a}</span>`;Rt("kpi").innerHTML='<div class="wb-kpis">'+s(it(t.sub)+" t",De?"\uC218\uC911":"submerged")+s(it(t.surf)+" t",De?"\uC218\uC0C1":"surfaced")+s(it(t.P,1)+" MW",De?"\uC7A0\uD56D \uCD9C\uB825":"power")+s(it(t.LD,1),"L/D")+`</div><div class="wb-fix ok">${Ce.warn}</div>`,Rt("badge").innerHTML=`<b>${Oc(nt.name||"")}${nt.num?" \xB7 "+Oc(nt.num):""}</b><span>${it(t.sub)} t \xB7 ${it(nt.L)} m \xB7 ${it(nt.vmax)} kn</span>`,Yu(),pe&&qi&&(pe.view("hero"),qi=!1),Wm()}Rt("classes")&&Rt("classes").addEventListener("click",n=>{let t=n.target.closest("button[data-cls]"),e=n.target.closest("button[data-cv]");if(t){let i=t.dataset.cls;Gm=i;let s=Object.keys(qn[i].variants)[0];Nm(i,s);return}if(e){let[i,s]=e.dataset.cv.split("/");Nm(i,s)}});function Nm(n,t){let e={name:nt.name};nt=Ru(n,t,e),Gn=null,document.querySelectorAll("#presets button").forEach(i=>i.classList.remove("on")),window.ntTrack&&window.ntTrack("wb_class_"+t),zr(),qi=!0,Tn()}var Be=De?{q1:"\uC5B4\uB5A4 \uC77C\uC744 \uD558\uB294 \uBC30\uC778\uAC00\uC694?",q2:"\uCD5C\uACE0 \uC18D\uB825",q3:"\uD56D\uC18D \uAC70\uB9AC",q4:"\uB4B7\uAC11\uD310 \uD56D\uACF5\uAE30",sp:["\uBCF4\uD1B5","\uBE60\uB974\uAC8C","\uC544\uC8FC \uBE60\uB974\uAC8C"],rg:["\uAC00\uAE5D\uAC8C","\uBCF4\uD1B5","\uBA40\uB9AC"],kn:"\uB178\uD2B8",nm:"\uD574\uB9AC",air:{none:"\uC5C6\uC74C",uav:"\uBB34\uC778\uAE30",helideck:"\uD5EC\uAE30 \uAC11\uD310",heli:"\uD5EC\uAE30 + \uACA9\uB0A9\uACE0"},run:"\uC54C\uB9DE\uC740 \uD06C\uAE30\uB97C \uCC3E\uB294 \uC911\u2026",ready:"\uCD08\uC548\uC774 \uB098\uC654\uC5B4\uC694",other:"\uB2E4\uB978 \uBE44\uC728\uB85C \uBCF4\uAE30",pass:"\uC774 \uD06C\uAE30\uC5D0\uC11C \uBCF5\uC6D0\uC131\xB7\uAC74\uD604\xB7\uB9C8\uB825\xB7\uAC11\uD310 \uACF5\uAC04\xB7\uD56D\uACF5\uAE30 \uC810\uAC80\uC744 \uBAA8\uB450 \uD1B5\uACFC\uD574\uC694.",floor:n=>`\uC2E4\uC81C \uAC19\uC740 \uC784\uBB34 \uD568\uC815\uC758 \uD06C\uAE30\uC5D0 \uB9DE\uCDB0 ${it(n)} t \uC774\uC0C1\uC73C\uB85C \uCC3E\uC558\uC5B4\uC694.`,ref:"\uAC19\uC740 \uC784\uBB34\uC758 \uC2E4\uC81C \uD568\uC815",hullNote:{tri:"\uB2E8\uB3D9\uC120\uC73C\uB85C\uB294 220 m \uC548\uC5D0\uC11C \uB9DE\uCD9C \uC218 \uC5C6\uC5B4 \uC0BC\uB3D9\uC120\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uC5B4\uC694.",cat:"\uB2E8\uB3D9\uC120\uACFC \uC0BC\uB3D9\uC120\uC73C\uB85C\uB294 \uB9DE\uCD9C \uC218 \uC5C6\uC5B4 \uC30D\uB3D9\uC120\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uC5B4\uC694."},none:"220 m \uC548\uC5D0\uC11C \uC774 \uC870\uAC74\uC744 \uBAA8\uB450 \uB9DE\uCD94\uB294 \uBC30\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC18D\uB825\uC774\uB098 \uD56D\uC18D \uAC70\uB9AC\uB97C \uD55C \uB2E8\uACC4 \uB0AE\uCDB0 \uBCF4\uC138\uC694.",slower:"\uC18D\uB825 \uD55C \uB2E8\uACC4 \uB0AE\uCD94\uAE30",shorter:"\uD56D\uC18D \uD55C \uB2E8\uACC4 \uC904\uC774\uAE30",next:"3D \uD654\uBA74\uC5D0 \uBC14\uB85C \uB098\uC640\uC694. \uC544\uB798 \uD0ED\uC5D0\uC11C \uD558\uB098\uC529 \uACE0\uCE60 \uC218 \uC788\uC5B4\uC694.",toHull:"\uC120\uCCB4 \uB2E4\uB4EC\uAE30",toEq:"\uBB34\uC7A5 \uBC14\uAFB8\uAE30",toRes:"\uACB0\uACFC \uBCF4\uAE30",facts:(n,t)=>`\uAE38\uC774 ${it(n.d.L)} m \xB7 \uD3ED ${it(n.d.B,1)} m \xB7 \uD758\uC218 ${it(t.h.T,1)} m \xB7 \uB9CC\uC7AC \uBC30\uC218\uB7C9 \uC57D ${it(t.disp)} t \xB7 \uCD9C\uB825 ${it(t.Pinst/1e3,1)} MW \xB7 ${n.d.crewless?"\uBB34\uC778":"\uC2B9\uC870\uC6D0 "+it(t.crew)+"\uBA85"}`,presets:"\uC644\uC131\uB41C \uAE30\uBCF8 \uC124\uACC4\uB85C \uC2DC\uC791\uD558\uAE30"}:{q1:"What is the ship for?",q2:"Top speed",q3:"Range",q4:"Aircraft on the aft deck",sp:["Normal","Fast","Very fast"],rg:["Short","Normal","Long"],kn:"kn",nm:"nm",air:{none:"None",uav:"Drone",helideck:"Helicopter deck",heli:"Helicopter + hangar"},run:"Finding the right size\u2026",ready:"Your draft is ready",other:"Other proportions",pass:"At this size it passes every check: stability, freeboard, power, deck space and aviation.",floor:n=>`To match real ships with this mission it looks for ${it(n)} t or more.`,ref:"Real ships with this mission",hullNote:{tri:"No monohull up to 220 m meets this, so it is a trimaran.",cat:"No monohull or trimaran meets this, so it is a catamaran."},none:"No ship up to 220 m meets all of this. Try one step less speed or range.",slower:"One step slower",shorter:"One step less range",next:"It is on the 3D view now. Fine-tune it in the tabs below.",toHull:"Refine the hull",toEq:"Change weapons",toRes:"See results",facts:(n,t)=>`${it(n.d.L)} m long \xB7 ${it(n.d.B,1)} m beam \xB7 ${it(t.h.T,1)} m draught \xB7 about ${it(t.disp)} t full load \xB7 ${it(t.Pinst/1e3,1)} MW \xB7 ${n.d.crewless?"no crew":it(t.crew)+" crew"}`,presets:"Or start from a finished design"},We={mission:null,speed:1,range:1,air:"none"},Gu=0,hi=null;function Vu(){let n=Rt("quick");if(!n)return;let t=We.mission&&Us[We.mission],e=(s,r,a,o)=>`<button type="button" data-q="${s}" data-v="${r}" class="${o?"on":""}">${a}</button>`,i=`<p class="wb-qh">${Be.q1}</p><div class="wb-qm">`+Object.entries(Us).map(([s,r])=>`<button type="button" data-q="mission" data-v="${s}" class="${We.mission===s?"on":""}"><i>${r.icon}</i><b>${$e(r)}</b><span>${De?r.kd:r.ed}</span></button>`).join("")+"</div>";t&&(i+=`<div class="wb-qrow"><p class="wb-qh">${Be.q2}</p><div class="chips">${t.speeds.map((s,r)=>e("speed",r,`${Be.sp[r]} <small>${s}${De?"":" "}${Be.kn}</small>`,We.speed===r)).join("")}</div></div>`,i+=`<div class="wb-qrow"><p class="wb-qh">${Be.q3}</p><div class="chips">${t.ranges.map((s,r)=>e("range",r,`${Be.rg[r]} <small>${it(s)}${De?"":" "}${Be.nm}</small>`,We.range===r)).join("")}</div></div>`,t.airs.length>1&&(i+=`<div class="wb-qrow"><p class="wb-qh">${Be.q4}</p><div class="chips">${t.airs.map(s=>e("air",s,Be.air[s],We.air===s)).join("")}</div></div>`),i+='<div id="qOut" class="wb-qout"></div>'),n.innerHTML=i,t&&hi&&Ju(hi)}function $m(n){let t={name:nt.name,num:nt.num,paint:nt.paint};nt=JSON.parse(JSON.stringify(n.d)),Object.assign(nt,t),delete nt._fast,delete nt.form,delete nt.lines,nt.off={},nt.hv=2,document.querySelectorAll("#presets button").forEach(e=>e.classList.remove("on")),zr(),qi=!0,Tn()}function Ju(n){let t=Rt("qOut");if(!t)return;if(!n.res.length){let s=Us[We.mission];t.innerHTML=`<p class="wb-bad">${Be.none}</p><div class="chips">${We.speed>0?`<button type="button" data-qfix="speed">${Be.slower} (${s.speeds[We.speed-1]}${De?"":" "}${Be.kn})</button>`:""}${We.range>0?`<button type="button" data-qfix="range">${Be.shorter} (${it(s.ranges[We.range-1])}${De?"":" "}${Be.nm})</button>`:""}</div>`;return}let e=n.pick,i=n.res[e];t.innerHTML=`<div class="wb-qres"><b class="wb-qok">\u2713 ${Be.ready}</b><p class="wb-qfacts">${Be.facts(i,i.r)}</p><p class="hint">${n.hull!=="mono"?Be.hullNote[n.hull]+" ":""}${Be.pass}${n.minT?" "+Be.floor(n.minT):""}</p>${n.ref?`<p class="hint">${Be.ref}: ${$e(n.ref)}</p>`:""}`+(n.res.length>1?`<p class="wb-qh">${Be.other}</p><div class="chips">${n.res.map((s,r)=>`<button type="button" data-qpick="${r}" class="${r===e?"on":""}">${Pt.sz[s.shape]} <small>${it(s.d.L)} m \xB7 ${it(s.r.disp)} t</small></button>`).join("")}</div>`:"")+`<p class="hint">${Be.next}</p><div class="chips"><button type="button" data-qtab="2">${Be.toHull}</button><button type="button" data-qtab="4">${Be.toEq}</button><button type="button" data-qtab="5">${Be.toRes}</button></div></div>`}async function Fm(){let n=Rt("qOut");if(!n||!We.mission)return;let t=++Gu;hi=null,n.innerHTML=`<p class="hint">${Be.run}</p><div class="wb-prog"><i id="qBar"></i></div>`;let e=await hm({mission:We.mission,speed:We.speed,range:We.range,air:We.air},{name:nt.name,num:nt.num,paint:nt.paint},i=>{let s=Rt("qBar");s&&t===Gu&&(s.style.width=Math.round(i*100)+"%")});t===Gu&&(e.pick=Math.max(0,e.res.findIndex(i=>i.shape==="balanced")),hi=e,Ju(e),e.res.length&&$m(e.res[e.pick]),window.ntTrack&&window.ntTrack(e.res.length?"wb_quick_draft":"wb_quick_none"))}Rt("quick")&&(Rt("quick").addEventListener("click",n=>{let t=n.target.closest("button");if(t){if(t.dataset.q){let e=t.dataset.q,i=t.dataset.v;e==="mission"?(We.mission=i,We.speed=1,We.range=1,We.air=Us[i].air):We[e]=e==="air"?i:+i,hi=null,Vu(),Fm();return}if(t.dataset.qfix){We[t.dataset.qfix]=Math.max(0,We[t.dataset.qfix]-1),hi=null,Vu(),Fm();return}if(t.dataset.qpick&&hi){hi.pick=+t.dataset.qpick,Ju(hi),$m(hi.res[hi.pick]);return}t.dataset.qtab&&Hr(+t.dataset.qtab)}}),Vu());function qu(n){Rb();let t=Rt("chal");if(!t)return;let e=ku();if(!Gn){t.innerHTML=`<p class="hint">${Pt.ch.pick}</p><div class="wb-chlist">`+Object.entries(kr).map(([l,c])=>{let u=e[l];return`<button type="button" class="wb-chbtn" data-ch="${l}"><b>${$e(c)}</b><span>${$e(c.goal)}</span><em>${Pt.ch.best}: ${u?it(u.score,c.d)+" "+c.unit:Pt.ch.none}</em></button>`}).join("")+"</div>",Rt("chalBar").hidden=!0;return}let i=xm(Gn,nt,n),s=i.c,r=e[Gn],a=it(i.score,s.d)+" "+s.unit;t.innerHTML=`<div class="wb-chhead"><b>${$e(s)}</b><span>${$e(s.goal)}</span></div><ul class="wb-checklist">`+i.rules.map(l=>`<li class="${l.ok?"ok":"bad"}">${$e(l.q)}</li>`).join("")+`<li class="${i.checksOk?"ok":"bad"}">${Pt.ch.checks}</li></ul><div class="wb-chscore"><span>${Pt.ch.score}</span><b class="${i.valid?"":"off"}">${a}</b><em>${Pt.ch.best}: ${r?it(r.score,s.d)+" "+s.unit:Pt.ch.none}</em></div><p class="hint">\u{1F4A1} ${$e(s.tip)}</p><div class="actions"><button type="button" id="chSave"${i.valid?"":" disabled"}>${Pt.ch.save}</button><button type="button" class="ghost" id="chShare">${Pt.ch.share}</button><button type="button" class="ghost" id="chCard"${i.valid?"":" disabled"}>${Pt.ch.card}</button><button type="button" class="ghost" id="chQuit">${Pt.ch.quit}</button></div><p class="hint" id="chMsg">${i.valid?"":Pt.ch.invalid}</p>`;let o=Rt("chalBar");o.hidden=!1,o.innerHTML=`<b>${$e(s)}</b> <span class="${i.valid?"ok":"bad"}">${i.valid?"\u2713":"\u2715"} ${a}</span>`,Rt("chSave").addEventListener("click",()=>{let l=vm(Gn,i.score,location.hash,nt.name);l&&qu(n),Rt("chMsg").textContent=l?"\u{1F3C6} "+Pt.ch.saved:Pt.ch.notBest,window.ntTrack&&window.ntTrack("wb_challenge_save",{challenge:Gn})}),Rt("chShare").addEventListener("click",()=>{let l=Pt.ch.shareText($e(s),a)+" "+location.href;navigator.share?navigator.share({text:l}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText(l),Rt("chMsg").textContent=Pt.ch.copied}),Rt("chCard").addEventListener("click",()=>Lb($e(s),a)),Rt("chQuit").addEventListener("click",()=>{Gn=null,Yu(),qu(n)})}Rt("chal")&&Rt("chal").addEventListener("click",n=>{let t=n.target.closest("[data-ch]");if(!t)return;Gn=t.dataset.ch;let e=kr[Gn],i={name:nt.name,num:nt.num};nt=JSON.parse(JSON.stringify(Ls[e.start])),Object.assign(nt,i,e.fix||{}),nt.off={},nt.hv=2,zr(),qi=!0,Tn(),window.ntTrack&&window.ntTrack("wb_challenge_start",{challenge:Gn})});Rt("chalBar")&&Rt("chalBar").addEventListener("click",()=>Hr(1));function Lb(n,t){if(!pe)return;let e=new Image;e.onload=()=>{let r=document.createElement("canvas");r.width=1200,r.height=630;let a=r.getContext("2d"),o=Math.max(1200/e.width,630/e.height);a.drawImage(e,(1200-e.width*o)/2,(630-e.height*o)/2,e.width*o,e.height*o);let l=a.createLinearGradient(0,0,0,630);l.addColorStop(0,"rgba(11,37,69,.85)"),l.addColorStop(.45,"rgba(11,37,69,0)"),a.fillStyle=l,a.fillRect(0,0,1200,630),a.fillStyle="#fff",a.font="700 34px system-ui,sans-serif",a.fillText(n,48,70),a.font="800 78px system-ui,sans-serif",a.fillText(t,48,160),a.font="600 28px system-ui,sans-serif",a.fillText(`${nt.name||""} ${nt.num?"\xB7 "+nt.num:""}  ${it(ui.disp)} t \xB7 ${it(nt.L)} m \xB7 ${it(nt.vmax)} kn`,48,205),a.font="600 24px system-ui,sans-serif",a.fillStyle="rgba(255,255,255,.85)",a.fillText("navaltool.com/warship-builder",48,594);let c=document.createElement("a");c.href=r.toDataURL("image/png"),c.download="warship-challenge.png",c.click()},e.src=pe.snapshot(1.5)}function Hr(n){document.querySelectorAll(".wb-tabs [data-tab]").forEach(s=>{let r=s.dataset.tab===String(n);s.classList.toggle("on",r),s.setAttribute("aria-selected",r?"true":"false")}),document.querySelectorAll(".wb-pane").forEach(s=>s.classList.toggle("on",s.dataset.pane===String(n))),Rt("form").hidden=String(n)==="5";let t=document.querySelector(".wb-panel");t&&t.scrollHeight>t.clientHeight&&(t.scrollTop=0);let e=document.querySelector(".wb-tabs"),i=document.querySelector(".wb-pane.on");if(e&&i&&getComputedStyle(e).position==="sticky"&&window.innerWidth<=900){let s=i.getBoundingClientRect().top-e.getBoundingClientRect().bottom;(s<0||i.getBoundingClientRect().top>window.innerHeight)&&window.scrollBy(0,s-8)}}document.querySelector(".wb-tabs").addEventListener("click",n=>{let t=n.target.closest("[data-tab]");t&&Hr(t.dataset.tab)});Rt("kpi").addEventListener("click",()=>Hr(5));Rt("badge").addEventListener("click",()=>Hr(5));Rt("kpi").addEventListener("keydown",n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),Hr(5))});var Gc=(n,t)=>{let e=Rt(n);e&&e.addEventListener("click",t)};document.querySelectorAll("[data-view]").forEach(n=>n.addEventListener("click",()=>pe&&pe.view(n.dataset.view)));Gc("photo",()=>{let n=Bs.classList.toggle("photo");Rt("photo").textContent=n?Pt.photoOn:Pt.photoOff,pe&&pe.autoRotate(n)});Gc("png",()=>{if(!pe)return;let n=pe.snapshot(2),t=document.createElement("a");t.href=n,t.download=(nt.name||"warship").replace(/[^\w\-가-힣]+/g,"_")+".png",t.click(),window.ntTrack&&window.ntTrack("export_png")});Gc("opts",()=>Bs.classList.toggle("opts"));Gc("full",()=>{document.fullscreenElement?document.exitFullscreen():Bs.requestFullscreen&&Bs.requestFullscreen()});var Wu=Rt("sun"),$u=Rt("sea"),Xu=Rt("spd"),ao=Rt("quality"),Um;Wu&&Wu.addEventListener("input",()=>{clearTimeout(Um),Um=setTimeout(()=>pe&&pe.setSun(+Wu.value),60)});$u&&$u.addEventListener("input",()=>pe&&pe.setSea(+$u.value));Xu&&Xu.addEventListener("input",()=>pe&&pe.setSpeed(+Xu.value));ao&&ao.addEventListener("change",()=>pe&&pe.setQuality(ao.value));var ro=Rt("share");ro&&ro.addEventListener("click",()=>{let n=ro.textContent;navigator.clipboard&&navigator.clipboard.writeText(location.href),ro.textContent=De?"\uB9C1\uD06C \uBCF5\uC0AC\uB428 \u2713":"Link copied \u2713",setTimeout(()=>ro.textContent=n,1800)});window.matchMedia("(max-width:700px)").matches&&pe&&(pe.setQuality("low"),ao&&(ao.value="low"));_b();zr();Tn();})();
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
