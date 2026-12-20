(()=>{var wo="187",Li={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ru=0,bc=1,Pu=2;var Zi=1,Iu=2,ks=3,Jn=0,Je=1,bn=2,Ji=0,zs=1,Hs=2,wc=3,Ec=4,Lu=5;var Ki=100,Du=101,Nu=102,Uu=103,Fu=104,Ou=200,Bu=201,ku=202,zu=203,Tc=204,Ac=205,Hu=206,Gu=207,Vu=208,Wu=209,Xu=210,qu=211,$u=212,Yu=213,Zu=214,Ha=0,Ga=1,Va=2,Ss=3,Wa=4,Xa=5,qa=6,$a=7,Cc=0,Ju=1,Ku=2,Kn=0,Rc=1,Pc=2,Ic=3,zr=4,Lc=5,Dc=6,Nc=7;var Uc=300,ji=301,Gs=302,Eo=303,To=304,Yn=1e3,$n=1001,Ya=1002,Xe=1003,ju=1004;var Hr=1005;var cn=1006,Ao=1007;var fi=1008;var fn=1009,Fc=1010,Oc=1011,Vs=1012,Co=1013,zn=1014,Hn=1015,wn=1016,Ro=1017,Po=1018,Qi=1020,Bc=35902,kc=35899,zc=1021,Hc=1022,Gn=1023,ci=1026,pi=1027,Gc=1028,Io=1029,Ni=1030,Lo=1031;var Do=1033,Gr=33776,Vr=33777,Wr=33778,Xr=33779,No=35840,Uo=35841,Fo=35842,Oo=35843,Bo=36196,ko=37492,zo=37496,Ho=37488,Go=37489,qr=37490,Vo=37491,Wo=37808,Xo=37809,qo=37810,$o=37811,Yo=37812,Zo=37813,Jo=37814,Ko=37815,jo=37816,Qo=37817,tl=37818,el=37819,nl=37820,il=37821,sl=36492,rl=36494,al=36495,ol=36283,ll=36284,$r=36285,cl=36286;var ur=2300,Za=2301,Ba=2302,uc=2303,dc=2400,fc=2401,pc=2402;var Qu=3200;var hl=0,td=1,Vn="",$e="srgb",dr="srgb-linear",fr="linear",ye="srgb";var ka=7680;var ed=519,nd=512,id=513,sd=514,Vc=515,rd=516,ad=517,Wc=518,Xc=519,od=35044;var qc="300 es",An=2e3,bs=2001;function wp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ep(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ws(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ld(){let n=ws("canvas");return n.style.display="block",n}var Jh={},Es=null;function $c(...n){let t="THREE."+n.shift();Es?Es("log",t,...n):console.log(t,...n)}function cd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Jt(...n){n=cd(n);let t="THREE."+n.shift();if(Es)Es("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Qt(...n){n=cd(n);let t="THREE."+n.shift();if(Es)Es("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ar(...n){let t=n.join(" ");t in Jh||(Jh[t]=!0,Jt(...n))}function hd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ud={[Ha]:Ha,[Va]:qa,[Wa]:Wa,[Ss]:Xa,[Ga]:Ga,[qa]:Va,[$a]:$a,[Xa]:Ss},On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kh=1234567,or=Math.PI/180,Ts=180/Math.PI;function ts(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function Yc(n,t){return(n%t+t)%t}function Tp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Ap(n,t,e){return n!==t?(e-n)/(t-n):0}function lr(n,t,e){return(1-e)*n+e*t}function Cp(n,t,e,i){return lr(n,t,1-Math.exp(-e*i))}function Rp(n,t=1){return t-Math.abs(Yc(n,t*2)-t)}function Pp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ip(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Lp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Dp(n,t){return n+Math.random()*(t-n)}function Np(n){return n*(.5-Math.random())}function Up(n){n!==void 0&&(Kh=n);let t=Kh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fp(n){return n*or}function Op(n){return n*Ts}function Bp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function kp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Zc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zp(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*p,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*p,o*l);break;case"ZYZ":n.set(c*p,c*f,o*h,o*l);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dd(n,t){if(t.constructor===Float32Array)return n;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function fd(n,t){if(t.constructor===Float32Array)return n;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Re={DEG2RAD:or,RAD2DEG:Ts,generateUUID:ts,clamp:le,euclideanModulo:Yc,mapLinear:Tp,inverseLerp:Ap,lerp:lr,damp:Cp,pingpong:Rp,smoothstep:Pp,smootherstep:Ip,randInt:Lp,randFloat:Dp,randFloatSpread:Np,seededRandom:Up,degToRad:Fp,radToDeg:Op,isPowerOfTwo:Bp,ceilPowerOfTwo:kp,floorPowerOfTwo:Zc,setQuaternionFromProperEuler:zp,normalize:fd,denormalize:dd},nh=class nh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nh.prototype.isVector2=!0;var At=nh,yn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||c!==d||l!==f||h!==p){let g=c*d+l*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let S=Math.acos(g),T=Math.sin(S);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T,c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+_*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+_*o;let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-o*f,t[e+2]=l*p+h*f+o*d-c*u,t[e+3]=h*p-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ih=class ih{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gl.copy(this).projectOnVector(t),this.sub(Gl)}reflect(t){return this.sub(Gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ih.prototype.isVector3=!0;var H=ih,Gl=new H,jh=new yn,sh=class sh{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=s[0],g=s[3],m=s[6],S=s[1],T=s[4],v=s[7],w=s[2],C=s[5],x=s[8];return r[0]=a*_+o*S+c*w,r[3]=a*g+o*T+c*C,r[6]=a*m+o*v+c*x,r[1]=l*_+h*S+u*w,r[4]=l*g+h*T+u*C,r[7]=l*m+h*v+u*x,r[2]=d*_+f*S+p*w,r[5]=d*g+f*T+p*C,r[8]=d*m+f*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vl.makeScale(t,e)),this}rotate(t){return ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vl.makeRotation(-t)),this}translate(t,e){return ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sh.prototype.isMatrix3=!0;var ne=sh,Vl=new ne,Qh=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hp(){let n={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dr]:{primaries:t,whitePoint:i,transfer:fr,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}var fe=Hp();function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var os,Ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{os===void 0&&(os=ws("canvas")),os.width=t.width,os.height=t.height;let s=os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=os}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ws("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(li(e[i]/255)*255):e[i]=li(e[i]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gp=0,As=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wl(s[a].image)):r.push(Wl(s[a]))}else r=Wl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Wl(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ja.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var Vp=0,Xl=new H,sn=class n extends On{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=$n,s=$n,r=cn,a=fi,o=Gn,c=fn,l=n.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ts(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yn:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yn:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Uc;sn.DEFAULT_ANISOTROPY=1;var rh=class rh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,v=(f+1)/2,w=(m+1)/2,C=(h+d)/4,x=(u+_)/4,b=(p+g)/4;return T>v&&T>w?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=C/i,r=x/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=C/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=x/r,s=b/r),this.set(i,s,r,e),this}let S=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rh.prototype.isVector4=!0;var Ee=rh,Ka=class extends On{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new As(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Ka{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},pr=class extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var bo=class bo{constructor(t,e,i,s,r,a,o,c,l,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,d,f,p,_,g)}set(t,e,i,s,r,a,o,c,l,h,u,d,f,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),a=1/ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,_=l*u;e[0]=d+_*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,_=l*u;e[0]=d-_*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*c,f=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wp,t,Xp)}lookAt(t,e,i){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Mi.crossVectors(i,xn),Mi.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Mi.crossVectors(i,xn)),Mi.normalize(),ga.crossVectors(xn,Mi),s[0]=Mi.x,s[4]=ga.x,s[8]=xn.x,s[1]=Mi.y,s[5]=ga.y,s[9]=xn.y,s[2]=Mi.z,s[6]=ga.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],g=i[10],m=i[14],S=i[3],T=i[7],v=i[11],w=i[15],C=s[0],x=s[4],b=s[8],O=s[12],D=s[1],P=s[5],U=s[9],R=s[13],y=s[2],A=s[6],N=s[10],I=s[14],G=s[3],B=s[7],k=s[11],z=s[15];return r[0]=a*C+o*D+c*y+l*G,r[4]=a*x+o*P+c*A+l*B,r[8]=a*b+o*U+c*N+l*k,r[12]=a*O+o*R+c*I+l*z,r[1]=h*C+u*D+d*y+f*G,r[5]=h*x+u*P+d*A+f*B,r[9]=h*b+u*U+d*N+f*k,r[13]=h*O+u*R+d*I+f*z,r[2]=p*C+_*D+g*y+m*G,r[6]=p*x+_*P+g*A+m*B,r[10]=p*b+_*U+g*N+m*k,r[14]=p*O+_*R+g*I+m*z,r[3]=S*C+T*D+v*y+w*G,r[7]=S*x+T*P+v*A+w*B,r[11]=S*b+T*U+v*N+w*k,r[15]=S*O+T*R+v*I+w*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],g=t[11],m=t[15],S=c*f-l*d,T=o*f-l*u,v=o*d-c*u,w=a*f-l*h,C=a*d-c*h,x=a*u-o*h;return e*(_*S-g*T+m*v)-i*(p*S-g*w+m*C)+s*(p*T-_*w+m*x)-r*(p*v-_*C+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],g=t[14],m=t[15],S=e*o-i*a,T=e*c-s*a,v=e*l-r*a,w=i*c-s*o,C=i*l-r*o,x=s*l-r*c,b=h*_-u*p,O=h*g-d*p,D=h*m-f*p,P=u*g-d*_,U=u*m-f*_,R=d*m-f*g,y=S*R-T*U+v*P+w*D-C*O+x*b;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/y;return t[0]=(o*R-c*U+l*P)*A,t[1]=(s*U-i*R-r*P)*A,t[2]=(_*x-g*C+m*w)*A,t[3]=(d*C-u*x-f*w)*A,t[4]=(c*D-a*R-l*O)*A,t[5]=(e*R-s*D+r*O)*A,t[6]=(g*v-p*x-m*T)*A,t[7]=(h*x-d*v+f*T)*A,t[8]=(a*U-o*D+l*b)*A,t[9]=(i*D-e*U-r*b)*A,t[10]=(p*C-_*v+m*S)*A,t[11]=(u*v-h*C-f*S)*A,t[12]=(o*O-a*P-c*b)*A,t[13]=(e*P-i*O+s*b)*A,t[14]=(_*T-p*w-g*S)*A,t[15]=(h*w-u*T+d*S)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,_=a*h,g=a*u,m=o*u,S=c*l,T=c*h,v=c*u,w=i.x,C=i.y,x=i.z;return s[0]=(1-(_+m))*w,s[1]=(f+v)*w,s[2]=(p-T)*w,s[3]=0,s[4]=(f-v)*C,s[5]=(1-(d+m))*C,s[6]=(g+S)*C,s[7]=0,s[8]=(p+T)*x,s[9]=(g-S)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ls.set(s[0],s[1],s[2]).length(),o=ls.set(s[4],s[5],s[6]).length(),c=ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let l=1/a,h=1/o,u=1/c;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,e.setFromRotationMatrix(Nn),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=An,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===An)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===bs)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=An,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===An)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===bs)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};bo.prototype.isMatrix4=!0;var Me=bo,ls=new H,Nn=new Me,Wp=new H(0,0,0),Xp=new H(1,1,1),Mi=new H,ga=new H,xn=new H,eu=new Me,nu=new yn,hi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nu.setFromEuler(this),this.setFromQuaternion(nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qp=0,iu=new H,cs=new yn,ii=new Me,_a=new H,er=new H,$p=new H,Yp=new yn,su=new H(1,0,0),ru=new H(0,1,0),au=new H(0,0,1),ou={type:"added"},Zp={type:"removed"},hs={type:"childadded",child:null},ql={type:"childremoved",child:null},rn=class n extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new hi,i=new yn,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new ne}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(su,t)}rotateY(t){return this.rotateOnAxis(ru,t)}rotateZ(t){return this.rotateOnAxis(au,t)}translateOnAxis(t,e){return iu.copy(t).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(su,t)}translateY(t){return this.translateOnAxis(ru,t)}translateZ(t){return this.translateOnAxis(au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_a.copy(t):_a.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(er,_a,this.up):ii.lookAt(_a,er,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ii),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),hs.child=t,this.dispatchEvent(hs),hs.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zp),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,$p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};rn.DEFAULT_UP=new H(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ee=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jp={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},xa={h:0,s:0,l:0};function $l(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=Yc(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=$l(a,r,t+1/3),this.g=$l(a,r,t),this.b=$l(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=pd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return fe.workingToColorSpace(nn.copy(this),t),Math.round(le(nn.r*255,0,255))*65536+Math.round(le(nn.g*255,0,255))*256+Math.round(le(nn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(nn.copy(this),e);let i=nn.r,s=nn.g,r=nn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=$e){fe.workingToColorSpace(nn.copy(this),t);let e=nn.r,i=nn.g,s=nn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(xa);let i=lr(Si.h,xa.h,e),s=lr(Si.s,xa.s,e),r=lr(Si.l,xa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new te;te.NAMES=pd;var Ps=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Un=new H,si=new H,Yl=new H,ri=new H,us=new H,ds=new H,lu=new H,Zl=new H,Jl=new H,Kl=new H,jl=new Ee,Ql=new Ee,tc=new Ee,Ti=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Un.subVectors(s,e),si.subVectors(i,e),Yl.subVectors(t,e);let a=Un.dot(Un),o=Un.dot(si),c=Un.dot(Yl),l=si.dot(si),h=si.dot(Yl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ri.x),c.addScaledVector(a,ri.y),c.addScaledVector(o,ri.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return jl.setScalar(0),Ql.setScalar(0),tc.setScalar(0),jl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,i),tc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jl,r.x),a.addScaledVector(Ql,r.y),a.addScaledVector(tc,r.z),a}static isFrontFacing(t,e,i,s){return Un.subVectors(i,e),si.subVectors(t,e),Un.cross(si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Un.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;us.subVectors(s,i),ds.subVectors(r,i),Zl.subVectors(t,i);let c=us.dot(Zl),l=ds.dot(Zl);if(c<=0&&l<=0)return e.copy(i);Jl.subVectors(t,s);let h=us.dot(Jl),u=ds.dot(Jl);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(us,a);Kl.subVectors(t,r);let f=us.dot(Kl),p=ds.dot(Kl);if(p>=0&&f<=p)return e.copy(r);let _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(ds,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return lu.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(lu,o);let m=1/(g+_+d);return a=_*m,o=d*m,e.copy(i).addScaledVector(us,a).addScaledVector(ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),ya.subVectors(this.max,nr),fs.subVectors(t.a,nr),ps.subVectors(t.b,nr),ms.subVectors(t.c,nr),bi.subVectors(ps,fs),wi.subVectors(ms,ps),Hi.subVectors(fs,ms);let e=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-Hi.z,Hi.y,bi.z,0,-bi.x,wi.z,0,-wi.x,Hi.z,0,-Hi.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-Hi.y,Hi.x,0];return!ec(e,fs,ps,ms,ya)||(e=[1,0,0,0,1,0,0,0,1],!ec(e,fs,ps,ms,ya))?!1:(Ma.crossVectors(bi,wi),e=[Ma.x,Ma.y,Ma.z],ec(e,fs,ps,ms,ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new H,new H,new H,new H,new H,new H,new H,new H],Fn=new H,va=new Bn,fs=new H,ps=new H,ms=new H,bi=new H,wi=new H,Hi=new H,nr=new H,ya=new H,Ma=new H,Gi=new H;function ec(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Gi.fromArray(n,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=t.dot(Gi),l=e.dot(Gi),h=i.dot(Gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ue=new H,Sa=new At,Kp=0,Cn=class extends On{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=od,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?Jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):dd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fd(t,this.array)}};var mr=class extends Cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var gr=class extends Cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _e=class extends Cn{constructor(t,e,i){super(new Float32Array(t),e,i)}},jp=new Bn,ir=new H,nc=new H,Is=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):jp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ir,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(nc)),this.expandByPoint(ir.copy(t.center).sub(nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qp=0,Tn=new Me,ic=new rn,gs=new H,vn=new Bn,sr=new Bn,We=new H,Fe=class n extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wp(t)?gr:mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,i){return Tn.makeTranslation(t,e,i),this.applyMatrix4(Tn),this}scale(t,e,i){return Tn.makeScale(t,e,i),this.applyMatrix4(Tn),this}lookAt(t){return ic.lookAt(t),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(vn.min,sr.min),vn.expandByPoint(We),We.addVectors(vn.max,sr.max),vn.expandByPoint(We)):(vn.expandByPoint(sr.min),vn.expandByPoint(sr.max))}vn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)We.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(We));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)We.fromBufferAttribute(o,l),c&&(gs.fromBufferAttribute(t,l),We.add(gs)),s=Math.max(s,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new H,c[O]=new H;let h=new H,u=new H,d=new H,f=new At,p=new At,_=new At,g=new H,m=new H;function S(O,D,P){l[O]=l[D]=l[P]=1,h.fromBufferAttribute(i,O),u.fromBufferAttribute(i,D),d.fromBufferAttribute(i,P),f.fromBufferAttribute(r,O),p.fromBufferAttribute(r,D),_.fromBufferAttribute(r,P),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(U),o[O].add(g),o[D].add(g),o[P].add(g),c[O].add(m),c[D].add(m),c[P].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let O=0,D=T.length;O<D;++O){let P=T[O],U=P.start,R=P.count;for(let y=U,A=U+R;y<A;y+=3)S(t.getX(y+0),t.getX(y+1),t.getX(y+2))}let v=new H,w=new H,C=new H,x=new H;function b(O){C.fromBufferAttribute(s,O),x.copy(C);let D=o[O];v.copy(D),v.sub(C.multiplyScalar(C.dot(D))).normalize(),w.crossVectors(x,D);let U=w.dot(c[O])<0?-1:1;a.setXYZW(O,v.x,v.y,v.z,U)}for(let O=0,D=i.count;O<D;++O)l[O]&&b(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new Cn(d,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sc=new H,tm=new H,em=new ne,Ye=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=sc.subVectors(i,e).cross(tm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||em.getNormalMatrix(t),s=this.coplanarPoint(sc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},nm=0,Ai=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=zs,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Ac,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ye().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new At().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var oi=new H,rc=new H,ba=new H,wa=new H,qi=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rc.copy(t).add(e).multiplyScalar(.5),ba.copy(e).sub(t).normalize(),wa.copy(this.origin).sub(rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ba),o=wa.dot(this.direction),c=-wa.dot(ba),l=wa.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rc).addScaledVector(ba,d),f}intersectSphere(t,e){if(t.radius<0)return null;oi.subVectors(t.center,this.origin);let i=oi.dot(this.direction),s=oi.dot(oi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=i.x-a.x,S=i.y-a.y,T=i.z-a.z,v=Math.abs(c),w=Math.abs(l),C=Math.abs(h),x,b,O,D,P,U,R,y,A,N,I,G;if(v>=w&&v>=C?(O=c,U=u,A=p,G=m,c>=0?(x=l,b=h,D=d,P=f,R=_,y=g,N=S,I=T):(x=h,b=l,D=f,P=d,R=g,y=_,N=T,I=S)):w>=C?(O=l,U=d,A=_,G=S,l>=0?(x=h,b=c,D=f,P=u,R=g,y=p,N=T,I=m):(x=c,b=h,D=u,P=f,R=p,y=g,N=m,I=T)):(O=h,U=f,A=g,G=T,h>=0?(x=c,b=l,D=u,P=d,R=p,y=_,N=m,I=S):(x=l,b=c,D=d,P=u,R=_,y=p,N=S,I=m)),O===0)return null;let B=x/O,k=b/O,z=1/O,Y=D-B*U,it=P-k*U,W=R-B*A,et=y-k*A,ht=N-B*G,yt=I-k*G,Mt=ht*et-yt*W,q=Y*yt-it*ht,j=W*it-et*Y;if(s){if(Mt<0||q<0||j<0)return null}else if((Mt<0||q<0||j<0)&&(Mt>0||q>0||j>0))return null;let lt=Mt+q+j;if(lt===0)return null;let pt=z*(Mt*U+q*A+j*G);return(lt>0?pt<0:pt>0)?null:this.at(pt/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ui=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cu=new Me,Vi=new qi,Ea=new Is,hu=new H,Ta=new H,Aa=new H,Ca=new H,ac=new H,Ra=new H,uu=new H,Pa=new H,Te=class extends rn{constructor(t=new Fe,e=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(ac.fromBufferAttribute(u,t),a?Ra.addScaledVector(ac,h):Ra.addScaledVector(ac.sub(e),h))}e.add(Ra)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(Ea.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Ea,hu)===null||Vi.origin.distanceToSquared(hu)>(t.far-t.near)**2))&&(cu.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(cu),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=S,w=T;v<w;v+=3){let C=o.getX(v),x=o.getX(v+1),b=o.getX(v+2);s=Ia(this,m,t,i,l,h,u,C,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let S=o.getX(g),T=o.getX(g+1),v=o.getX(g+2);s=Ia(this,a,t,i,l,h,u,S,T,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),T=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=S,w=T;v<w;v+=3){let C=v,x=v+1,b=v+2;s=Ia(this,m,t,i,l,h,u,C,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let S=g,T=g+1,v=g+2;s=Ia(this,a,t,i,l,h,u,S,T,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function im(n,t,e,i,s,r,a,o){let c;if(t.side===Je?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Jn,o),c===null)return null;Pa.copy(o),Pa.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Pa);return l<e.near||l>e.far?null:{distance:l,point:Pa.clone(),object:n}}function Ia(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Ta),n.getVertexPosition(c,Aa),n.getVertexPosition(l,Ca);let h=im(n,t,e,i,Ta,Aa,Ca,uu);if(h){let u=new H;Ti.getBarycoord(uu,Ta,Aa,Ca,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,o,c,l,u,new At)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,o,c,l,u,new At)),a&&(h.normal=Ti.getInterpolatedAttribute(a,o,c,l,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new H,materialIndex:0};Ti.getNormal(Ta,Aa,Ca,d.normal),h.face=d,h.barycoord=u}return h}var Qa=class extends sn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Xe,h=Xe,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wi=new Is,sm=new At(.5,.5),La=new H,Ci=class{constructor(t=new Ye,e=new Ye,i=new Ye,s=new Ye,r=new Ye,a=new Ye){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=An,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],S=r[12],T=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-a,f-h,m-p,w-S).normalize(),s[1].setComponents(l+a,f+h,m+p,w+S).normalize(),s[2].setComponents(l+o,f+u,m+_,w+T).normalize(),s[3].setComponents(l-o,f-u,m-_,w-T).normalize(),i)s[4].setComponents(c,d,g,v).normalize(),s[5].setComponents(l-c,f-d,m-g,w-v).normalize();else if(s[4].setComponents(l-c,f-d,m-g,w-v).normalize(),e===An)s[5].setComponents(l+c,f+d,m+g,w+v).normalize();else if(e===bs)s[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);let e=sm.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(La.x=s.normal.x>0?t.max.x:t.min.x,La.y=s.normal.y>0?t.max.y:t.min.y,La.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},du=new Me,to=class n{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];du.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ci),i[s].setFromProjectionMatrix(du,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ci),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var _r=class extends sn{constructor(t=[],e=ji,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$i=class extends sn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends sn{constructor(t,e,i=zn,s,r,a,o=Xe,c=Xe,l,h=ci,u=1){if(h!==ci&&h!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new As(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xr=class extends di{constructor(t,e=zn,i=ji,s,r,a=Xe,o=Xe,c,l=ci){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vr=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},an=class n extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function p(_,g,m,S,T,v,w,C,x,b,O){let D=v/x,P=w/b,U=v/2,R=w/2,y=C/2,A=x+1,N=b+1,I=0,G=0,B=new H;for(let k=0;k<N;k++){let z=k*P-R;for(let Y=0;Y<A;Y++){let it=Y*D-U;B[_]=it*S,B[g]=z*T,B[m]=y,l.push(B.x,B.y,B.z),B[_]=0,B[g]=0,B[m]=C>0?1:-1,h.push(B.x,B.y,B.z),u.push(Y/x),u.push(1-k/b),I+=1}}for(let k=0;k<b;k++)for(let z=0;z<x;z++){let Y=d+z+A*k,it=d+z+A*(k+1),W=d+(z+1)+A*(k+1),et=d+(z+1)+A*k;c.push(Y,it,et),c.push(it,W,et),G+=6}o.addGroup(f,G,O),f+=G,d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ls=class n extends Fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new H,h=new At;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yr=class n extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=i/2,m=0;S(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(f,2));function S(){let v=new H,w=new H,C=0,x=(e-t)/i;for(let b=0;b<=r;b++){let O=[],D=b/r,P=D*(e-t)+t;for(let U=0;U<=s;U++){let R=U/s,y=R*c+o,A=Math.sin(y),N=Math.cos(y);w.x=P*A,w.y=-D*i+g,w.z=P*N,u.push(w.x,w.y,w.z),v.set(A,x,N).normalize(),d.push(v.x,v.y,v.z),f.push(R,1-D),O.push(p++)}_.push(O)}for(let b=0;b<s;b++)for(let O=0;O<r;O++){let D=_[O][b],P=_[O+1][b],U=_[O+1][b+1],R=_[O][b+1];(t>0||O!==0)&&(h.push(D,P,R),C+=3),(e>0||O!==r-1)&&(h.push(P,U,R),C+=3)}l.addGroup(m,C,0),m+=C}function T(v){let w=p,C=new At,x=new H,b=0,O=v===!0?t:e,D=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*D,0),d.push(0,D,0),f.push(.5,.5),p++;let P=p;for(let U=0;U<=s;U++){let y=U/s*c+o,A=Math.cos(y),N=Math.sin(y);x.x=O*N,x.y=g*D,x.z=O*A,u.push(x.x,x.y,x.z),d.push(0,D,0),C.x=A*.5+.5,C.y=N*.5*D+.5,f.push(C.x,C.y),p++}for(let U=0;U<s;U++){let R=w+U,y=P+U;v===!0?h.push(y,y+1,R):h.push(y+1,y,R),b+=3}l.addGroup(m,b,v===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new At:new H);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new H,s=[],r=[],a=[],o=new H,c=new Me;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new H)}r[0]=new H,a[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ds=class extends Mn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new At){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},eo=class extends Ds{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kc(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var fu=new H,pu=new H,oc=new Kc,lc=new Kc,cc=new Kc,no=class extends Mn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new H){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(pu.subVectors(s[0],s[1]).add(s[0]),l=pu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(fu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),oc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,_,g),lc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,_,g),cc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),lc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),cc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(oc.calc(c),lc.calc(c),cc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function rm(n,t){let e=1-n;return e*e*t}function am(n,t){return 2*(1-n)*n*t}function om(n,t){return n*n*t}function cr(n,t,e,i){return rm(n,t)+am(n,e)+om(n,i)}function lm(n,t){let e=1-n;return e*e*e*t}function cm(n,t){let e=1-n;return 3*e*e*n*t}function hm(n,t){return 3*(1-n)*n*n*t}function um(n,t){return n*n*n*t}function hr(n,t,e,i,s){return lm(n,t)+cm(n,e)+hm(n,i)+um(n,s)}var Mr=class extends Mn{constructor(t=new At,e=new At,i=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new At){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(hr(t,s.x,r.x,a.x,o.x),hr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},io=class extends Mn{constructor(t=new H,e=new H,i=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new H){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(hr(t,s.x,r.x,a.x,o.x),hr(t,s.y,r.y,a.y,o.y),hr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sr=class extends Mn{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends Mn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends Mn{constructor(t=new At,e=new At,i=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new At){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(cr(t,s.x,r.x,a.x),cr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends Mn{constructor(t=new H,e=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new H){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(cr(t,s.x,r.x,a.x),cr(t,s.y,r.y,a.y),cr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wr=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(mu(o,c.x,l.x,h.x,u.x),mu(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},mc=Object.freeze({__proto__:null,ArcCurve:eo,CatmullRomCurve3:no,CubicBezierCurve:Mr,CubicBezierCurve3:io,EllipseCurve:Ds,LineCurve:Sr,LineCurve3:so,QuadraticBezierCurve:br,QuadraticBezierCurve3:ro,SplineCurve:wr}),ao=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new mc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Er=class extends ao{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Sr(this.currentPoint.clone(),new At(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new br(this.currentPoint.clone(),new At(t,e),new At(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Mr(this.currentPoint.clone(),new At(t,e),new At(i,s),new At(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new wr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){let l=new Ds(t,e,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ns=class extends Er{constructor(t){super(t),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Er().fromJSON(s))}return this}};function dm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=md(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=_m(n,t,r,e)),n.length>80*e){o=n[0],c=n[1];let h=o,u=c;for(let d=e;d<s;d+=e){let f=n[d],p=n[d+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Tr(r,a,e,o,c,l,0),a}function md(n,t,e,i,s){let r;if(s===Cm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=gu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=gu(a/i|0,n[a],n[a+1],r);return r&&Us(r,r.next)&&(Cr(r),r=r.next),r}function Yi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Us(e,e.next)||Le(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Tr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Sm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?pm(n,i,s,r):fm(n)){t.push(c.i,n.i,l.i),Cr(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=mm(Yi(n),t),Tr(n,t,e,i,s,r,2)):a===2&&gm(n,t,e,i,s,r):Tr(Yi(n),t,e,i,s,r,1);break}}}function fm(n){let t=n.prev,e=n,i=n.next;if(Le(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&rr(s,o,r,c,a,l,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function pm(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Le(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(h,u,d),_=Math.max(o,c,l),g=Math.max(h,u,d),m=gc(f,p,t,e,i),S=gc(_,g,t,e,i),T=n.prevZ,v=n.nextZ;for(;T&&T.z>=m&&v&&v.z<=S;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&rr(o,h,c,u,l,d,T.x,T.y)&&Le(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&rr(o,h,c,u,l,d,v.x,v.y)&&Le(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&rr(o,h,c,u,l,d,T.x,T.y)&&Le(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&rr(o,h,c,u,l,d,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function mm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Us(i,s)&&_d(i,e,e.next,s)&&Ar(i,s)&&Ar(s,i)&&(t.push(i.i,e.i,s.i),Cr(e),Cr(e.next),e=n=s),e=e.next}while(e!==n);return Yi(e)}function gm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Em(a,o)){let c=xd(a,o);a=Yi(a,a.next),c=Yi(c,c.next),Tr(a,t,e,i,s,r,0),Tr(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function _m(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=md(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(wm(l))}s.sort(xm);for(let r=0;r<s.length;r++)e=vm(s[r],e);return e}function xm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function vm(n,t){let e=ym(n,t);if(!e)return t;let i=xd(e,n);return Yi(i,i.next),Yi(e,e.next)}function ym(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Us(n,e))return e;do{if(Us(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&gd(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Ar(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Mm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Mm(n,t){return Le(n.prev,n,t.prev)<0&&Le(t.next,n,n.next)<0}function Sm(n,t,e,i){let s=n;do s.z===0&&(s.z=gc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,bm(s)}function bm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function gc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function wm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function gd(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function rr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&gd(n,t,e,i,s,r,a,o)}function Em(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Tm(n,t)&&(Ar(n,t)&&Ar(t,n)&&Am(n,t)&&(Le(n.prev,n,t.prev)||Le(n,t.prev,t))||Us(n,t)&&Le(n.prev,n,n.next)>0&&Le(t.prev,t,t.next)>0)}function Le(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Us(n,t){return n.x===t.x&&n.y===t.y}function _d(n,t,e,i){let s=Na(Le(n,t,e)),r=Na(Le(n,t,i)),a=Na(Le(e,i,n)),o=Na(Le(e,i,t));return!!(s!==r&&a!==o||s===0&&Da(n,e,t)||r===0&&Da(n,i,t)||a===0&&Da(e,n,i)||o===0&&Da(e,t,i))}function Da(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Na(n){return n>0?1:n<0?-1:0}function Tm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&_d(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ar(n,t){return Le(n.prev,n,n.next)<0?Le(n,t,n.next)>=0&&Le(n,n.prev,t)>=0:Le(n,t,n.prev)<0||Le(n,n.next,t)<0}function Am(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function xd(n,t){let e=_c(n.i,n.x,n.y),i=_c(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function gu(n,t,e,i){let s=_c(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Cr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _c(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var xc=class{static triangulate(t,e,i=2){return dm(t,e,i)}},Xi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];_u(t),xu(i,t);let a=t.length;e.forEach(_u);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,xu(i,e[c]);let o=xc.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function _u(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function xu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Rr=class n extends Fe{constructor(t=new Ns([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Rm,T,v=!1,w,C,x,b;if(m){T=m.getSpacedPoints(h),v=!0,d=!1;let J=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,J),C=new H,x=new H,b=new H}d||(g=0,f=0,p=0,_=0);let O=o.extractPoints(l),D=O.shape,P=O.holes;if(!Xi.isClockWise(D)){D=D.reverse();for(let J=0,gt=P.length;J<gt;J++){let ot=P[J];Xi.isClockWise(ot)&&(P[J]=ot.reverse())}}function R(J){let ot=10000000000000001e-36,Et=J[0];for(let St=1;St<=J.length;St++){let $=St%J.length,K=J[$],vt=K.x-Et.x,ut=K.y-Et.y,Ot=vt*vt+ut*ut,F=Math.max(Math.abs(K.x),Math.abs(K.y),Math.abs(Et.x),Math.abs(Et.y)),re=ot*F*F;if(Ot<=re){J.splice($,1),St--;continue}Et=K}}R(D),P.forEach(R);let y=P.length,A=D;for(let J=0;J<y;J++){let gt=P[J];D=D.concat(gt)}function N(J,gt,ot){return gt||Qt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(gt,ot)}let I=D.length;function G(J,gt,ot){let Et,St,$,K=J.x-gt.x,vt=J.y-gt.y,ut=ot.x-J.x,Ot=ot.y-J.y,F=K*K+vt*vt,re=K*Ot-vt*ut;if(Math.abs(re)>Number.EPSILON){let Kt=Math.sqrt(F),ie=Math.sqrt(ut*ut+Ot*Ot),wt=gt.x-vt/Kt,pe=gt.y+K/Kt,Xt=ot.x-Ot/ie,$t=ot.y+ut/ie,L=((Xt-wt)*Ot-($t-pe)*ut)/(K*Ot-vt*ut);Et=wt+K*L-J.x,St=pe+vt*L-J.y;let M=Et*Et+St*St;if(M<=2)return new At(Et,St);$=Math.sqrt(M/2)}else{let Kt=!1;K>Number.EPSILON?ut>Number.EPSILON&&(Kt=!0):K<-Number.EPSILON?ut<-Number.EPSILON&&(Kt=!0):Math.sign(vt)===Math.sign(Ot)&&(Kt=!0),Kt?(Et=-vt,St=K,$=Math.sqrt(F)):(Et=K,St=vt,$=Math.sqrt(F/2))}return new At(Et/$,St/$)}let B=[];for(let J=0,gt=A.length,ot=gt-1,Et=J+1;J<gt;J++,ot++,Et++)ot===gt&&(ot=0),Et===gt&&(Et=0),B[J]=G(A[J],A[ot],A[Et]);let k=[],z,Y=B.concat();for(let J=0,gt=y;J<gt;J++){let ot=P[J];z=[];for(let Et=0,St=ot.length,$=St-1,K=Et+1;Et<St;Et++,$++,K++)$===St&&($=0),K===St&&(K=0),z[Et]=G(ot[Et],ot[$],ot[K]);k.push(z),Y=Y.concat(z)}let it;if(g===0)it=Xi.triangulateShape(A,P);else{let J=[],gt=[];for(let ot=0;ot<g;ot++){let Et=ot/g,St=f*Math.cos(Et*Math.PI/2),$=p*Math.sin(Et*Math.PI/2)+_;for(let K=0,vt=A.length;K<vt;K++){let ut=N(A[K],B[K],$);q(ut.x,ut.y,-St),Et===0&&J.push(ut)}for(let K=0,vt=y;K<vt;K++){let ut=P[K];z=k[K];let Ot=[];for(let F=0,re=ut.length;F<re;F++){let Kt=N(ut[F],z[F],$);q(Kt.x,Kt.y,-St),Et===0&&Ot.push(Kt)}Et===0&&gt.push(Ot)}}it=Xi.triangulateShape(J,gt)}let W=it.length,et=p+_;for(let J=0;J<I;J++){let gt=d?N(D[J],Y[J],et):D[J];v?(x.copy(w.normals[0]).multiplyScalar(gt.x),C.copy(w.binormals[0]).multiplyScalar(gt.y),b.copy(T[0]).add(x).add(C),q(b.x,b.y,b.z)):q(gt.x,gt.y,0)}for(let J=1;J<=h;J++)for(let gt=0;gt<I;gt++){let ot=d?N(D[gt],Y[gt],et):D[gt];v?(x.copy(w.normals[J]).multiplyScalar(ot.x),C.copy(w.binormals[J]).multiplyScalar(ot.y),b.copy(T[J]).add(x).add(C),q(b.x,b.y,b.z)):q(ot.x,ot.y,u/h*J)}for(let J=g-1;J>=0;J--){let gt=J/g,ot=f*Math.cos(gt*Math.PI/2),Et=p*Math.sin(gt*Math.PI/2)+_;for(let St=0,$=A.length;St<$;St++){let K=N(A[St],B[St],Et);q(K.x,K.y,u+ot)}for(let St=0,$=P.length;St<$;St++){let K=P[St];z=k[St];for(let vt=0,ut=K.length;vt<ut;vt++){let Ot=N(K[vt],z[vt],Et);v?q(Ot.x,Ot.y+T[h-1].y,T[h-1].x+ot):q(Ot.x,Ot.y,u+ot)}}}ht(),yt();function ht(){let J=s.length/3;if(d){let gt=0,ot=I*gt;for(let Et=0;Et<W;Et++){let St=it[Et];j(St[2]+ot,St[1]+ot,St[0]+ot)}gt=h+g*2,ot=I*gt;for(let Et=0;Et<W;Et++){let St=it[Et];j(St[0]+ot,St[1]+ot,St[2]+ot)}}else{for(let gt=0;gt<W;gt++){let ot=it[gt];j(ot[2],ot[1],ot[0])}for(let gt=0;gt<W;gt++){let ot=it[gt];j(ot[0]+I*h,ot[1]+I*h,ot[2]+I*h)}}i.addGroup(J,s.length/3-J,0)}function yt(){let J=s.length/3,gt=0;Mt(A,gt),gt+=A.length;for(let ot=0,Et=P.length;ot<Et;ot++){let St=P[ot];Mt(St,gt),gt+=St.length}i.addGroup(J,s.length/3-J,1)}function Mt(J,gt){let ot=J.length;for(;--ot>=0;){let Et=ot,St=ot-1;St<0&&(St=J.length-1);for(let $=0,K=h+g*2;$<K;$++){let vt=I*$,ut=I*($+1),Ot=gt+Et+vt,F=gt+St+vt,re=gt+St+ut,Kt=gt+Et+ut;lt(Ot,F,re,Kt)}}}function q(J,gt,ot){c.push(J),c.push(gt),c.push(ot)}function j(J,gt,ot){pt(J),pt(gt),pt(ot);let Et=s.length/3,St=S.generateTopUV(i,s,Et-3,Et-2,Et-1);rt(St[0]),rt(St[1]),rt(St[2])}function lt(J,gt,ot,Et){pt(J),pt(gt),pt(Et),pt(gt),pt(ot),pt(Et);let St=s.length/3,$=S.generateSideWallUV(i,s,St-6,St-3,St-2,St-1);rt($[0]),rt($[1]),rt($[3]),rt($[1]),rt($[2]),rt($[3])}function pt(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function rt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Pm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new mc[s.type]().fromJSON(s)),new n(i,t.options)}},Rm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new At(r,a),new At(o,c),new At(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new At(a,1-c),new At(l,1-u),new At(d,1-p),new At(_,1-m)]:[new At(o,1-c),new At(h,1-u),new At(f,1-p),new At(g,1-m)]}};function Pm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Oe=class n extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let S=m*d-a;for(let T=0;T<l;T++){let v=T*u-r;p.push(v,-S,0),_.push(0,0,1),g.push(T/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<o;S++){let T=S+l*m,v=S+l*(m+1),w=S+1+l*(m+1),C=S+1+l*m;f.push(T,v,C),f.push(v,w,C)}this.setIndex(f),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var kn=class n extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new H,d=new H,f=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){let S=[],T=m/i,v=a+T*o,w=t*Math.cos(v),C=Math.sqrt(t*t-w*w),x=0;m===0&&a===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let O=b/e,D=s+O*r;u.x=-C*Math.cos(D),u.y=w,u.z=C*Math.sin(D),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(O+x,1-T),S.push(l++)}h.push(S)}for(let m=0;m<i;m++)for(let S=0;S<e;S++){let T=h[m][S+1],v=h[m][S],w=h[m+1][S],C=h[m+1][S+1];(m!==0||a>0)&&f.push(T,v,C),(m!==i-1||c<Math.PI)&&f.push(v,w,C)}this.setIndex(f),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function es(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(vu(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(vu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function on(n){let t={};for(let e=0;e<n.length;e++){let i=es(n[e]);for(let s in i)t[s]=i[s]}return t}function vu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Im(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function jc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var ns={clone:es,merge:on},Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new At().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},oo=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zn=class extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var lo=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},co=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _s(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ua(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ri=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ho=class extends Ri{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fc:r=t,o=2*e-i;break;case pc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case fc:a=t,c=2*i-e;break;case pc:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,S=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*_+.5*p,v=f*g-f*_;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+S*a[l+w]+T*a[c+w]+v*a[u+w];return r}},uo=class extends Ri{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},fo=class extends Ri{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},po=class extends Ri{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*_+a[c+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[l+p],g=a[c+p],m=f*d+p*2,S=u[m],T=u[m+1],v=t*d+p*2,w=h[v],C=h[v+1],x=Um(i,e,S,w,s);r[p]=vd(x,_,T,C,g)}return r}};function vd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Nm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Um(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=vd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Nm(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Sn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_s(e,this.TimeBufferType),this.values=_s(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:_s(t.times,Array),values:_s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ua(t.settings)&&(i.settings={inTangents:_s(t.settings.inTangents,Array),outTangents:_s(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new po(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ur:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break;case uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Ba;case this.InterpolantFactoryMethodBezier:return uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ua(this.settings)&&(yu(this.settings.inTangents,t),yu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ua(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Qt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Ep(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ba,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Mu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Za;var Pi=class extends Sn{constructor(t,e,i){super(t,e,i)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=ur;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};mo.prototype.ValueTypeName="color";var go=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};go.prototype.ValueTypeName="number";var _o=class extends Ri{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)yn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Pr=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _o(this.times,this.values,this.getValueSize(),t)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Sn{constructor(t,e,i){super(t,e,i)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=ur;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};xo.prototype.ValueTypeName="vector";var za={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Su(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Su(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Su(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var vo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yd=new vo,Fs=class{constructor(t){this.manager=t!==void 0?t:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=new WeakMap,yo=class extends Fs{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=za.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=xs.get(a);u===void 0&&(u=[],xs.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=ws("img");function c(){h(),e&&e(this);let u=xs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}xs.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),za.remove(`image:${t}`);let d=xs.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}xs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),za.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ir=class extends Fs{constructor(t){super(t)}load(t,e,i,s){let r=new sn,a=new yo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Lr=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Dr=class extends Lr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hc=new Me,bu=new H,wu=new H,Mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(bu),wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(hc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===bs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fa=new H,Oa=new yn,qn=new H,Nr=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fa,Oa,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Fa,Oa,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ei=new H,Eu=new At,Tu=new At,Ze=class extends Nr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Eu,Tu),e.subVectors(Tu,Eu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(or*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ur=class extends Nr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vc=class extends Mo{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var vs=-90,ys=1,Os=class extends rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(vs,ys,t,e);s.layers=this.layers,this.add(s);let r=new Ze(vs,ys,t,e);r.layers=this.layers,this.add(r);let a=new Ze(vs,ys,t,e);a.layers=this.layers,this.add(a);let o=new Ze(vs,ys,t,e);o.layers=this.layers,this.add(o);let c=new Ze(vs,ys,t,e);c.layers=this.layers,this.add(c);let l=new Ze(vs,ys,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===An)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===bs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},So=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Or=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Fm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Fm(){this._document.hidden===!1&&this.reset()}var Qc="\\[\\]\\.:\\/",Om=new RegExp("["+Qc+"]","g"),th="[^"+Qc+"]",Bm="[^"+Qc.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",th),zm=/(WCOD+)?/.source.replace("WCOD",Bm),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),Gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),Vm=new RegExp("^"+km+zm+Hm+Gm+"$"),Wm=["material","materials","bones","map"],yc=class{constructor(t,e,i){let s=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Om,"")}static parseTrackName(t){let e=Vm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Wm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=yc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jy=new Float32Array(1);var Au=new Me,Br=class{constructor(t,e,i=0,s=1/0){this.ray=new qi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Au.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Au),this}intersectObject(t,e=!0,i=[]){return Mc(t,this,i,e),i.sort(Cu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Mc(t[s],this,i,e);return i.sort(Cu),i}};function Cu(n,t){return n.distance-t.distance}function Mc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Mc(r[a],t,e,!0)}}var Bs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ah=class ah{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};ah.prototype.isMatrix2=!0;var Sc=ah;var kr=class extends On{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function eh(n,t,e,i){let s=Xm(i);switch(e){case zc:return n*t;case Gc:return n*t/s.components*s.byteLength;case Io:return n*t/s.components*s.byteLength;case Ni:return n*t*2/s.components*s.byteLength;case Lo:return n*t*2/s.components*s.byteLength;case Hc:return n*t*3/s.components*s.byteLength;case Gn:return n*t*4/s.components*s.byteLength;case Do:return n*t*4/s.components*s.byteLength;case Gr:case Vr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uo:case Oo:return Math.max(n,16)*Math.max(t,8)/4;case No:case Fo:return Math.max(n,8)*Math.max(t,8)/2;case Bo:case ko:case Ho:case Go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zo:case qr:case Vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case qo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case $o:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case jo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case tl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case sl:case rl:case al:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ol:case ll:return Math.ceil(n/4)*Math.ceil(t/4)*8;case $r:case cl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xm(n){switch(n){case fn:case Fc:return{byteLength:1,components:1};case Vs:case Oc:case wn:return{byteLength:2,components:1};case Ro:case Po:return{byteLength:2,components:4};case zn:case Co:case Hn:return{byteLength:4,components:1};case Bc:case kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wo}}));typeof window!="undefined"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wo);function Gd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function jm(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t0=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r0=`#ifdef USE_AOMAP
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
#endif`,a0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d0=`#ifdef USE_IRIDESCENCE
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
#endif`,f0=`#ifdef USE_BUMPMAP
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S0=`#define PI 3.141592653589793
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
} // validated`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k0=`#ifdef USE_GRADIENTMAP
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
}`,z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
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
#endif`,J0=`uniform sampler2D dfgLUT;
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
}`,K0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lg=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dg=`#if defined( USE_MORPHCOLORS )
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
#endif`,fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Og=`float getShadowMask() {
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
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform float backgroundBlurriness;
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`#include <common>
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
}`,r_=`#if DEPTH_PACKING == 3200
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
}`,a_=`#define DISTANCE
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
}`,o_=`#define DISTANCE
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`uniform float scale;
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
}`,u_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define MATCAP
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
}`,__=`#define MATCAP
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
}`,x_=`#define NORMAL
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
}`,v_=`#define NORMAL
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
}`,y_=`#define PHONG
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
}`,M_=`#define PHONG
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
}`,S_=`#define STANDARD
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
}`,b_=`#define STANDARD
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
}`,w_=`#define TOON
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
}`,E_=`#define TOON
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
}`,T_=`uniform float size;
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
}`,A_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,R_=`uniform vec3 color;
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
}`,P_=`uniform float rotation;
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
}`,I_=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Qm,alphahash_pars_fragment:t0,alphamap_fragment:e0,alphamap_pars_fragment:n0,alphatest_fragment:i0,alphatest_pars_fragment:s0,aomap_fragment:r0,aomap_pars_fragment:a0,batching_pars_vertex:o0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:h0,bsdfs:u0,iridescence_fragment:d0,bumpmap_pars_fragment:f0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:_0,color_fragment:x0,color_pars_fragment:v0,color_pars_vertex:y0,color_vertex:M0,common:S0,defaultnormal_vertex:b0,displacementmap_pars_vertex:w0,displacementmap_vertex:E0,emissivemap_fragment:T0,emissivemap_pars_fragment:A0,colorspace_fragment:C0,colorspace_pars_fragment:R0,envmap_fragment:P0,envmap_common_pars_fragment:I0,envmap_pars_fragment:L0,envmap_pars_vertex:D0,envmap_physical_pars_fragment:W0,envmap_vertex:N0,fog_vertex:U0,fog_pars_vertex:F0,fog_fragment:O0,fog_pars_fragment:B0,gradientmap_pars_fragment:k0,lightmap_pars_fragment:z0,lights_lambert_fragment:H0,lights_lambert_pars_fragment:G0,lights_pars_begin:V0,lights_toon_fragment:X0,lights_toon_pars_fragment:q0,lights_phong_fragment:$0,lights_phong_pars_fragment:Y0,lights_physical_fragment:Z0,lights_physical_pars_fragment:J0,lights_fragment_begin:K0,lights_fragment_maps:j0,lights_fragment_end:Q0,lightprobes_pars_fragment:tg,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:sg,map_fragment:rg,map_pars_fragment:ag,map_particle_fragment:og,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:hg,morphinstance_vertex:ug,morphcolor_vertex:dg,morphnormal_vertex:fg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:_g,normal_pars_fragment:xg,normal_pars_vertex:vg,normal_vertex:yg,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:bg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Eg,opaque_fragment:Tg,packing:Ag,premultiplied_alpha_fragment:Cg,project_vertex:Rg,dithering_fragment:Pg,dithering_pars_fragment:Ig,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Dg,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:Ug,shadowmap_vertex:Fg,shadowmask_pars_fragment:Og,skinbase_vertex:Bg,skinning_pars_vertex:kg,skinning_vertex:zg,skinnormal_vertex:Hg,specularmap_fragment:Gg,specularmap_pars_fragment:Vg,tonemapping_fragment:Wg,tonemapping_pars_fragment:Xg,transmission_fragment:qg,transmission_pars_fragment:$g,uv_pars_fragment:Yg,uv_pars_vertex:Zg,uv_vertex:Jg,worldpos_vertex:Kg,background_vert:jg,background_frag:Qg,backgroundCube_vert:t_,backgroundCube_frag:e_,cube_vert:n_,cube_frag:i_,depth_vert:s_,depth_frag:r_,distance_vert:a_,distance_frag:o_,equirect_vert:l_,equirect_frag:c_,linedashed_vert:h_,linedashed_frag:u_,meshbasic_vert:d_,meshbasic_frag:f_,meshlambert_vert:p_,meshlambert_frag:m_,meshmatcap_vert:g_,meshmatcap_frag:__,meshnormal_vert:x_,meshnormal_frag:v_,meshphong_vert:y_,meshphong_frag:M_,meshphysical_vert:S_,meshphysical_frag:b_,meshtoon_vert:w_,meshtoon_frag:E_,points_vert:T_,points_frag:A_,shadow_vert:C_,shadow_frag:R_,sprite_vert:P_,sprite_frag:I_},Bt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Qn={basic:{uniforms:on([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:on([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:on([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:on([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:on([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new te(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:on([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:on([Bt.points,Bt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:on([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:on([Bt.common,Bt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:on([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:on([Bt.sprite,Bt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:on([Bt.common,Bt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:on([Bt.lights,Bt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Qn.physical={uniforms:on([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var ul={r:0,b:0,g:0},L_=new Me,Vd=new ne;Vd.set(-1,0,0,0,1,0,0,0,1);function D_(n,t,e,i,s,r){let a=new te(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){let v=S.backgroundBlurriness>0;T=t.get(T,v)}return T}function p(S){let T=!1,v=f(S);v===null?g(a,o):v&&v.isColor&&(g(v,1),T=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(S,T){let v=f(T);v&&v.isCubeTexture?(l===void 0&&(l=new Te(new an(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:es(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,C,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L_.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vd),l.material.toneMapped=fe.getTransfer(v.colorSpace)!==ye,(h!==v||u!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Te(new Oe(2,2),new dn({name:"BackgroundMaterial",uniforms:es(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=fe.getTransfer(v.colorSpace)!==ye,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function g(S,T){S.getRGB(ul,jc(n)),e.buffers.color.setClear(ul.r,ul.g,ul.b,T,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,g(a,o)},render:p,addToRenderList:_,dispose:m}}function N_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(P,U,R,y,A){let N=!1,I=u(P,y,R,U);r!==I&&(r=I,l(r.object)),N=f(P,y,R,A),N&&p(P,y,R,A),A!==null&&t.update(A,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,v(P,U,R,y),A!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function u(P,U,R,y){let A=y.wireframe===!0,N=i[U.id];N===void 0&&(N={},i[U.id]=N);let I=P.isInstancedMesh===!0?P.id:0,G=N[I];G===void 0&&(G={},N[I]=G);let B=G[R.id];B===void 0&&(B={},G[R.id]=B);let k=B[A];return k===void 0&&(k=d(c()),B[A]=k),k}function d(P){let U=[],R=[],y=[];for(let A=0;A<e;A++)U[A]=0,R[A]=0,y[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:R,attributeDivisors:y,object:P,attributes:{},index:null}}function f(P,U,R,y){let A=r.attributes,N=U.attributes,I=0,G=R.getAttributes();for(let B in G)if(G[B].location>=0){let z=A[B],Y=N[B];if(Y===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),z===void 0||z.attribute!==Y||Y&&z.data!==Y.data)return!0;I++}return r.attributesNum!==I||r.index!==y}function p(P,U,R,y){let A={},N=U.attributes,I=0,G=R.getAttributes();for(let B in G)if(G[B].location>=0){let z=N[B];z===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(z=P.instanceColor));let Y={};Y.attribute=z,z&&z.data&&(Y.data=z.data),A[B]=Y,I++}r.attributes=A,r.attributesNum=I,r.index=y}function _(){let P=r.newAttributes;for(let U=0,R=P.length;U<R;U++)P[U]=0}function g(P){m(P,0)}function m(P,U){let R=r.newAttributes,y=r.enabledAttributes,A=r.attributeDivisors;R[P]=1,y[P]===0&&(n.enableVertexAttribArray(P),y[P]=1),A[P]!==U&&(n.vertexAttribDivisor(P,U),A[P]=U)}function S(){let P=r.newAttributes,U=r.enabledAttributes;for(let R=0,y=U.length;R<y;R++)U[R]!==P[R]&&(n.disableVertexAttribArray(R),U[R]=0)}function T(P,U,R,y,A,N,I){I===!0?n.vertexAttribIPointer(P,U,R,A,N):n.vertexAttribPointer(P,U,R,y,A,N)}function v(P,U,R,y){_();let A=y.attributes,N=R.getAttributes(),I=U.defaultAttributeValues;for(let G in N){let B=N[G];if(B.location>=0){let k=A[G];if(k===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(k=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(k=P.instanceColor)),k!==void 0){let z=k.normalized,Y=k.itemSize,it=t.get(k);if(it===void 0)continue;let W=it.buffer,et=it.type,ht=it.bytesPerElement,yt=et===n.INT||et===n.UNSIGNED_INT||k.gpuType===Co;if(k.isInterleavedBufferAttribute){let Mt=k.data,q=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,j=k.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let lt=0;lt<B.locationSize;lt++)m(B.location+lt,Mt.meshPerAttribute);P.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let lt=0;lt<B.locationSize;lt++)g(B.location+lt);n.bindBuffer(n.ARRAY_BUFFER,W);for(let lt=0;lt<B.locationSize;lt++)T(B.location+lt,Y/B.locationSize,et,z,q*ht,(j+Y/B.locationSize*lt)*ht,yt)}else{if(k.isInstancedBufferAttribute){for(let Mt=0;Mt<B.locationSize;Mt++)m(B.location+Mt,k.meshPerAttribute);P.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Mt=0;Mt<B.locationSize;Mt++)g(B.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,W);for(let Mt=0;Mt<B.locationSize;Mt++)T(B.location+Mt,Y/B.locationSize,et,z,Y*ht,Y/B.locationSize*Mt*ht,yt)}}else if(I!==void 0){let z=I[G];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(B.location,z);break;case 3:n.vertexAttrib3fv(B.location,z);break;case 4:n.vertexAttrib4fv(B.location,z);break;default:n.vertexAttrib1fv(B.location,z)}}}}S()}function w(){O();for(let P in i){let U=i[P];for(let R in U){let y=U[R];for(let A in y){let N=y[A];for(let I in N)h(N[I].object),delete N[I];delete y[A]}}delete i[P]}}function C(P){if(i[P.id]===void 0)return;let U=i[P.id];for(let R in U){let y=U[R];for(let A in y){let N=y[A];for(let I in N)h(N[I].object),delete N[I];delete y[A]}}delete i[P.id]}function x(P){for(let U in i){let R=i[U];for(let y in R){let A=R[y];if(A[P.id]===void 0)continue;let N=A[P.id];for(let I in N)h(N[I].object),delete N[I];delete A[P.id]}}}function b(P){for(let U in i){let R=i[U],y=P.isInstancedMesh===!0?P.id:0,A=R[y];if(A!==void 0){for(let N in A){let I=A[N];for(let G in I)h(I[G].object),delete I[G];delete A[N]}delete R[y],Object.keys(R).length===0&&delete i[U]}}}function O(){D(),a=!0,r!==s&&(r=s,l(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:D,dispose:w,releaseStatesOfGeometry:C,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function U_(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function F_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Gn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==fn&&x!==Hn&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Jt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:v,maxSamples:w,samples:C}}function O_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ye,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let S=r?0:i,T=S*4,v=m.clippingState||null;c.value=v,v=h(p,d,T,f);for(let w=0;w!==T;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=f+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,v=f;T!==_;++T,v+=4)a.copy(u[T]).applyMatrix4(S,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Jr=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new _r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:Ji});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===fi&&(e.minFilter=cn),new Os(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Md=256,B_=3,k_=20,Wd=256,Xd=16,z_=3,H_=new H,G_=new te,Xs=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Os(1,10,null),this._boxMesh=new Te(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=H_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(G_));let g=new Os(i,s,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Md,Zc(t))}_fromTexture(t,e){t.mapping===ji||t.mapping===Gs?this._setSize(t.image.length===0?Md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Sd(t,!1,!1),i=Math.log2(t)-B_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Sd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ji||t.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=V_(),this._integrationMaterial=W_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-z_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Wd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=X_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Sd(n,t,e){return new Jr(n,{minFilter:fi,generateMipmaps:t,type:wn,colorSpace:dr,depthBuffer:e})}function Kr(n,t,e){return new dn({name:n,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Je,blending:Ji,depthTest:!1,depthWrite:!1})}function V_(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wd}u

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
	`)}function W_(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xd}},`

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
	`)}function X_(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${k_}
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
	`)}function bd(){return Kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wd(){return Kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function q_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Eo||f===To)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Jr(p.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Eo||f===To,_=f===ji||f===Gs;if(p||_){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Xs(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let S=d.image;return p&&S&&S.height>0||_&&S&&c(S)?(i===null&&(i=new Xs(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Eo?d.mapping=ji:f===To&&(d.mapping=Gs),d}function c(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function $_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ar("WebGLRenderer: "+i+" extension not supported."),s}}}function Y_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],n.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let S=_!==null?_.array.length:g.array.length/3-1,T=g.count>=65535?gr:mr,v=new T(Math.ceil(S/3)*6,1),w=v.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,O=0;b<S;b+=3){let D=x[b+0],P=x[b+1],U=x[b+2];w[O++]=D,w[O++]=P,w[O++]=P,w[O++]=U,w[O++]=U,w[O++]=D}}else{m=g.version;for(let x=0,b=0;x<S;x+=3){let O=x+0,D=x+1,P=x+2;w[b++]=O,w[b++]=D,w[b++]=D,w[b++]=P,w[b++]=P,w[b++]=O}}v.version=m;let C=r.get(p);C&&t.remove(C),r.set(p,v)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Z_(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function J_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function K_(n,t,e){let i=new WeakMap,s=new Ee;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let O=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let v=o.attributes.position.count*T,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let C=new Float32Array(v*w*4*u),x=new pr(C,v,w,u);x.type=Hn,x.needsUpdate=!0;let b=T*4;for(let D=0;D<u;D++){let P=g[D],U=m[D],R=S[D],y=v*w*4*D;for(let A=0;A<P.count;A++){let N=A*b;f===!0&&(s.fromBufferAttribute(P,A),C[y+N+0]=s.x,C[y+N+1]=s.y,C[y+N+2]=s.z,C[y+N+3]=0),p===!0&&(s.fromBufferAttribute(U,A),C[y+N+4]=s.x,C[y+N+5]=s.y,C[y+N+6]=s.z,C[y+N+7]=0),_===!0&&(s.fromBufferAttribute(R,A),C[y+N+8]=s.x,C[y+N+9]=s.y,C[y+N+10]=s.z,C[y+N+11]=R.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new At(v,w)},i.set(o,d),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function j_(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Q_={[Rc]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[Ic]:"CINEON_TONE_MAPPING",[zr]:"ACES_FILMIC_TONE_MAPPING",[Dc]:"AGX_TONE_MAPPING",[Nc]:"NEUTRAL_TONE_MAPPING",[Lc]:"CUSTOM_TONE_MAPPING"};function tx(n,t,e,i,s,r){let a=new hn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Fe;h.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _e([0,2,0,0,2,0],2));let u=new oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Te(h,u),f=new Ur(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,S=null,T=[],v=!1;this.setSize=function(w,C){a.setSize(w,C),o!==null&&o.setSize(w,C),c!==null&&c.setSize(w,C);for(let x=0;x<T.length;x++){let b=T[x];b.setSize&&b.setSize(w,C)}},this.setEffects=function(w){T=w,v=T.length>0&&T[0].isRenderPass===!0;let C=a.width,x=a.height;T.length>0&&o===null&&(o=new hn(C,x,{type:wn,depthBuffer:!1,stencilBuffer:!1}),c=new hn(C,x,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&T.some(O=>O.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new di(C,x),r===!0&&(l.format=pi,l.type=Qi)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let O=0;O<T.length;O++){let D=T[O];D.setSize&&D.setSize(C,x),b&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(w,C){if(g||w.toneMapping===Kn&&T.length===0)return!1;if(S=C,C!==null){let x=C.width,b=C.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return v===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Kn,!0},this.hasRenderPass=function(){return v},this.end=function(w,C){w.toneMapping=m,g=!0;let x=a,b=o;for(let O=0;O<T.length;O++){let D=T[O];D.enabled!==!1&&(D.render(w,b,x,C),D.needsSwap!==!1&&(x=b,b=b===o?c:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,u.defines={},fe.getTransfer(p)===ye&&(u.defines.SRGB_TRANSFER="");let O=Q_[_];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(S),w.render(d,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var qd=new sn,$d=new di(1,1),Yd=new xr(1),Zd=new pr,Jd=new ja,Kd=new _r,Ed=[],Td=[],Ad=new Float32Array(16),Cd=new Float32Array(9),Rd=new Float32Array(4);function qs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ed[s];if(r===void 0&&(r=new Float32Array(s),Ed[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function pl(n,t){let e=Td[t];e===void 0&&(e=new Int32Array(t),Td[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ex(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),ke(e,t)}}function ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),ke(e,t)}}function sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),ke(e,t)}}function rx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Rd.set(i),n.uniformMatrix2fv(this.addr,!1,Rd),ke(e,i)}}function ax(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Cd.set(i),n.uniformMatrix3fv(this.addr,!1,Cd),ke(e,i)}}function ox(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Ad.set(i),n.uniformMatrix4fv(this.addr,!1,Ad),ke(e,i)}}function lx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),ke(e,t)}}function hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),ke(e,t)}}function ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),ke(e,t)}}function dx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),ke(e,t)}}function px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),ke(e,t)}}function mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),ke(e,t)}}function ml(n){return n.version===0&&(n.compareFunction=Xc,n.needsUpdate=!0),n}function gx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ml($d):r=qd,e.setTexture2D(t||r,s)}function _x(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Jd,s)}function xx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ml(Yd):r=Kd,e.setTextureCube(t||r,s)}function vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Zd,s)}function yx(n){switch(n){case 5126:return ex;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ax;case 35676:return ox;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return dx;case 36294:return fx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return vx}}function Mx(n,t){n.uniform1fv(this.addr,t)}function Sx(n,t){let e=qs(t,this.size,2);n.uniform2fv(this.addr,e)}function bx(n,t){let e=qs(t,this.size,3);n.uniform3fv(this.addr,e)}function wx(n,t){let e=qs(t,this.size,4);n.uniform4fv(this.addr,e)}function Ex(n,t){let e=qs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Tx(n,t){let e=qs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ax(n,t){let e=qs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Cx(n,t){n.uniform1iv(this.addr,t)}function Rx(n,t){n.uniform2iv(this.addr,t)}function Px(n,t){n.uniform3iv(this.addr,t)}function Ix(n,t){n.uniform4iv(this.addr,t)}function Lx(n,t){n.uniform1uiv(this.addr,t)}function Dx(n,t){n.uniform2uiv(this.addr,t)}function Nx(n,t){n.uniform3uiv(this.addr,t)}function Ux(n,t){n.uniform4uiv(this.addr,t)}function Fx(n,t,e){let i=this.cache,s=t.length,r=pl(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ml($d):a=qd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ox(n,t,e){let i=this.cache,s=t.length,r=pl(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jd,r[a])}function Bx(n,t,e){let i=this.cache,s=t.length,r=pl(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ml(Yd):a=Kd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function kx(n,t,e){let i=this.cache,s=t.length,r=pl(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zd,r[a])}function zx(n){switch(n){case 5126:return Mx;case 35664:return Sx;case 35665:return bx;case 35666:return wx;case 35674:return Ex;case 35675:return Tx;case 35676:return Ax;case 5124:case 35670:return Cx;case 35667:case 35671:return Rx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Lx;case 36294:return Dx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return kx}}var ch=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=yx(e.type)}},hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zx(e.type)}},uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Pd(n,t){n.seq.push(t),n.map[t.id]=t}function Hx(n,t,e){let i=n.name,s=i.length;for(oh.lastIndex=0;;){let r=oh.exec(i),a=oh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Pd(e,l===void 0?new ch(o,n,t):new hh(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new uh(o),Pd(e,u)),e=u}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Hx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Id(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Gx=37297,Vx=0;function Wx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ld=new ne;function Xx(n){fe._getMatrix(Ld,fe.workingColorSpace,n);let t=`mat3( ${Ld.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case fr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Dd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Wx(n.getShaderSource(t),o)}else return r}function qx(n,t){let e=Xx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $x={[Rc]:"Linear",[Pc]:"Reinhard",[Ic]:"Cineon",[zr]:"ACESFilmic",[Dc]:"AgX",[Nc]:"Neutral",[Lc]:"Custom"};function Yx(n,t){let e=$x[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dl=new H;function Zx(){fe.getLuminanceCoefficients(dl);let n=dl.x.toFixed(4),t=dl.y.toFixed(4),e=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function Kx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function jx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Zr(n){return n!==""}function Nd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ud(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(n){return n.replace(Qx,tv)}function tv(n,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dh(e)}var ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(n){return n.replace(ev,nv)}function nv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var iv={[Zi]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function sv(n){return iv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rv={[Gs]:"ENVMAP_MODE_REFRACTION"};function av(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ov={[Cc]:"ENVMAP_BLENDING_MULTIPLY",[Ju]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function lv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ov[n.combine]||"ENVMAP_BLENDING_NONE"}function cv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=sv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=av(e),u=lv(e),d=Jx(e),f=Kx(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Zr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Zr).join(`
`),g.length>0&&(g+=`
`)):(_=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),g=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?ce.tonemapping_pars_fragment:"",e.toneMapping!==Kn?Yx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,qx("linearToOutputTexel",e.outputColorSpace),Zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zr).join(`
`)),a=dh(a),a=Nd(a,e),a=Ud(a,e),o=dh(o),o=Nd(o,e),o=Ud(o,e),a=Fd(a),o=Fd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=m+_+a,T=m+g+o,v=Id(s,s.VERTEX_SHADER,S),w=Id(s,s.FRAGMENT_SHADER,T);s.attachShader(p,v),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function C(D){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(v)||"",R=s.getShaderInfoLog(w)||"",y=P.trim(),A=U.trim(),N=R.trim(),I=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,w);else{let B=Dd(s,v,"vertex"),k=Dd(s,w,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+y+`
`+B+`
`+k)}else y!==""?Jt("WebGLProgram: Program Info Log:",y):(A===""||N==="")&&(G=!1);G&&(D.diagnostics={runnable:I,programLog:y,vertexShader:{log:A,prefix:_},fragmentShader:{log:N,prefix:g}})}s.deleteShader(v),s.deleteShader(w),x=new Ws(s,p),b=jx(s,p)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(p,Gx)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}var hv=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ph(t),e.set(t,i)),i}},ph=class{constructor(t){this.id=hv++,this.code=t,this.usedTimes=0}};function uv(n){return n===Ni||n===qr||n===$r}function dv(n,t,e,i,s,r){let a=new Cs,o=new fh,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,b,O,D,P,U){let R=D.fog,y=P.geometry,A=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,I=t.get(x.envMap||A,N),G=d[x.type],B=i.precision;x.precision!==null&&(B=i.getMaxPrecision(x.precision),B!==x.precision&&Jt("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let k=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,z=k!==void 0?k.length:0,Y=0;y.morphAttributes.position!==void 0&&(Y=1),y.morphAttributes.normal!==void 0&&(Y=2),y.morphAttributes.color!==void 0&&(Y=3);let it,W,et,ht;if(G){let zt=Qn[G];it=zt.vertexShader,W=zt.fragmentShader}else{it=x.vertexShader,W=x.fragmentShader;let zt=o.getVertexShaderStage(x),be=o.getFragmentShaderStage(x);o.update(x,zt,be),et=zt.id,ht=be.id}let yt=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),q=P.isInstancedMesh===!0,j=P.isBatchedMesh===!0,lt=!!x.map,pt=!!x.matcap,rt=!!I,J=rt&&I.isPMREMTexture===!0,gt=!!x.aoMap,ot=!!x.lightMap,Et=!!x.bumpMap&&x.wireframe===!1,St=!!x.normalMap,$=!!x.displacementMap,K=!!x.emissiveMap,vt=!!x.metalnessMap,ut=!!x.roughnessMap,Ot=x.anisotropy>0,F=x.clearcoat>0,re=x.diffuseRoughness>0,Kt=x.dispersion>0,ie=x.retroreflectivity>0,wt=x.iridescence>0,pe=x.sheen>0,Xt=x.transmission>0,$t=Ot&&!!x.anisotropyMap,L=F&&!!x.clearcoatMap,M=F&&!!x.clearcoatNormalMap,Z=F&&!!x.clearcoatRoughnessMap,bt=re&&!!x.diffuseRoughnessMap,_t=wt&&!!x.iridescenceMap,Pt=wt&&!!x.iridescenceThicknessMap,Ut=pe&&!!x.sheenColorMap,ct=pe&&!!x.sheenRoughnessMap,dt=!!x.specularMap,Lt=!!x.specularColorMap,V=!!x.specularIntensityMap,mt=Xt&&!!x.transmissionMap,at=Xt&&!!x.thicknessMap,Dt=!!x.gradientMap,Rt=!!x.alphaMap,It=x.alphaTest>0,Yt=!!x.alphaHash,oe=!!x.extensions,Tt=Kn;x.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Tt=n.toneMapping);let Zt=J?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,ae={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:it,fragmentShader:W,defines:x.defines,customVertexShaderID:et,customFragmentShaderID:ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:j,batchingColor:j&&P._colorsTexture!==null,instancing:q,instancingColor:q&&P.instanceColor!==null,instancingMorph:q&&P.morphTexture!==null,outputColorSpace:yt===null?n.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:lt,matcap:pt,envMap:rt,envMapMode:rt&&I.mapping,envMapPMREM:J,envMapMaxLod:J?Zt.length-1:null,envMapSize:J?Zt[0].width:null,aoMap:gt,lightMap:ot,bumpMap:Et,normalMap:St,displacementMap:$,emissiveMap:K,normalMapObjectSpace:St&&x.normalMapType===td,normalMapTangentSpace:St&&x.normalMapType===hl,packedNormalMap:St&&x.normalMapType===hl&&uv(x.normalMap.format),metalnessMap:vt,roughnessMap:ut,anisotropy:Ot,anisotropyMap:$t,clearcoat:F,clearcoatMap:L,clearcoatNormalMap:M,clearcoatRoughnessMap:Z,diffuseRoughness:re,diffuseRoughnessMap:bt,dispersion:Kt,retroreflection:ie,iridescence:wt,iridescenceMap:_t,iridescenceThicknessMap:Pt,sheen:pe,sheenColorMap:Ut,sheenRoughnessMap:ct,specularMap:dt,specularColorMap:Lt,specularIntensityMap:V,transmission:Xt,transmissionMap:mt,thicknessMap:at,gradientMap:Dt,opaque:x.transparent===!1&&x.blending===zs&&x.alphaToCoverage===!1,alphaMap:Rt,alphaTest:It,alphaHash:Yt,combine:x.combine,mapUv:lt&&f(x.map.channel),aoMapUv:gt&&f(x.aoMap.channel),lightMapUv:ot&&f(x.lightMap.channel),bumpMapUv:Et&&f(x.bumpMap.channel),normalMapUv:St&&f(x.normalMap.channel),displacementMapUv:$&&f(x.displacementMap.channel),emissiveMapUv:K&&f(x.emissiveMap.channel),metalnessMapUv:vt&&f(x.metalnessMap.channel),roughnessMapUv:ut&&f(x.roughnessMap.channel),anisotropyMapUv:$t&&f(x.anisotropyMap.channel),clearcoatMapUv:L&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:_t&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ct&&f(x.sheenRoughnessMap.channel),specularMapUv:dt&&f(x.specularMap.channel),specularColorMapUv:Lt&&f(x.specularColorMap.channel),specularIntensityMapUv:V&&f(x.specularIntensityMap.channel),transmissionMapUv:mt&&f(x.transmissionMap.channel),thicknessMapUv:at&&f(x.thicknessMap.channel),alphaMapUv:Rt&&f(x.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(St||Ot),vertexNormals:!!y.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!y.attributes.uv&&(lt||Rt),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||y.attributes.normal===void 0&&St===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:Y,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:Tt,decodeVideoTexture:lt&&x.map.isVideoTexture===!0&&fe.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:K&&x.emissiveMap.isVideoTexture===!0&&fe.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===bn,flipSided:x.side===Je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:oe&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&x.extensions.multiDraw===!0||j)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)b.push(O),b.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let b=d[x.type],O;if(b){let D=Qn[b];O=ns.clone(D.uniforms)}else O=x.uniforms;return O}function T(x,b){let O=h.get(b);return O!==void 0?++O.usedTimes:(O=new cv(n,b,x,s),l.push(O),h.set(b,O)),O}function v(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function C(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:S,acquireProgram:T,releaseProgram:v,releaseShaderCache:w,programs:l,dispose:C}}function fv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function pv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Bd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function kd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let S=n[t];return S===void 0?(S={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},n[t]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=p,S.materialVariant=a(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=g,S.group=m),t++,S}function c(d,f,p,_,g,m,S){S.reversedDepth===!0&&(g=-g);let T=o(d,f,p,_,g,m);p.transmission>0?i.push(T):p.transparent===!0?s.push(T):e.push(T)}function l(d,f,p,_,g,m){let S=o(d,f,p,_,g,m);p.transmission>0?i.unshift(S):p.transparent===!0?s.unshift(S):e.unshift(S)}function h(d,f){e.length>1&&e.sort(d||pv),i.length>1&&i.sort(f||Bd),s.length>1&&s.sort(f||Bd)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function mv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new kd,n.set(i,[a])):s>=r.length?(a=new kd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function gv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new te};break;case"SpotLight":e={position:new H,direction:new H,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function _v(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var xv=0;function vv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function yv(n){let t=new gv,e=_v(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let s=new H,r=new Me,a=new Me;function o(l){let h=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,S=0,T=0,v=0,w=0,C=0,x=0,b=0,O=0,D=0;l.sort(vv);for(let U=0,R=l.length;U<R;U++){let y=l[U],A=y.color,N=y.intensity,I=y.distance,G=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===Ni?G=y.shadow.map.texture:G=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)h+=A.r*N,u+=A.g*N,d+=A.b*N;else if(y.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(y.sh.coefficients[B],N);D++}else if(y.isSunLight){let B=t.get(y);if(B.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let k=y.shadow,z=e.get(y);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[p]=z,i.sunShadowMap[p]=G;let Y=k.getViewportCount();for(let it=0;it<Y;it++)i.sunShadowMatrix[_+it]=k.getMatrix(it),i.sunShadowCascade[_+it]=k._cascadeData[it];_+=Y,p++}i.sun[f]=B,f++}else if(y.isDirectionalLight){let B=t.get(y);if(B.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let k=y.shadow,z=e.get(y);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,i.directionalShadow[g]=z,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=y.shadow.matrix,w++}i.directional[g]=B,g++}else if(y.isSpotLight){let B=t.get(y);B.position.setFromMatrixPosition(y.matrixWorld),B.color.copy(A).multiplyScalar(N),B.distance=I,B.coneCos=Math.cos(y.angle),B.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),B.decay=y.decay,i.spot[S]=B;let k=y.shadow;if(y.map&&(i.spotLightMap[b]=y.map,b++,k.updateMatrices(y),y.castShadow&&O++),i.spotLightMatrix[S]=k.matrix,y.castShadow){let z=e.get(y);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,i.spotShadow[S]=z,i.spotShadowMap[S]=G,x++}S++}else if(y.isRectAreaLight){let B=t.get(y);B.color.copy(A).multiplyScalar(N),B.halfWidth.set(y.width*.5,0,0),B.halfHeight.set(0,y.height*.5,0),i.rectArea[T]=B,T++}else if(y.isPointLight){let B=t.get(y);if(B.color.copy(y.color).multiplyScalar(y.intensity),B.distance=y.distance,B.decay=y.decay,y.castShadow){let k=y.shadow,z=e.get(y);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,z.shadowCameraNear=k.camera.near,z.shadowCameraFar=k.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=y.shadow.matrix,C++}i.point[m]=B,m++}else if(y.isHemisphereLight){let B=t.get(y);B.skyColor.copy(y.color).multiplyScalar(N),B.groundColor.copy(y.groundColor).multiplyScalar(N),i.hemi[v]=B,v++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Bt.LTC_FLOAT_1,i.rectAreaLTC2=Bt.LTC_FLOAT_2):(i.rectAreaLTC1=Bt.LTC_HALF_1,i.rectAreaLTC2=Bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==S||P.rectAreaLength!==T||P.hemiLength!==v||P.numSunShadows!==p||P.numDirectionalShadows!==w||P.numPointShadows!==C||P.numSpotShadows!==x||P.numSpotMaps!==b||P.numLightProbes!==D)&&(i.sun.length=f,i.directional.length=g,i.spot.length=S,i.rectArea.length=T,i.point.length=m,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-O,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=D,P.sunLength=f,P.directionalLength=g,P.pointLength=m,P.spotLength=S,P.rectAreaLength=T,P.hemiLength=v,P.numSunShadows=p,P.numDirectionalShadows=w,P.numPointShadows=C,P.numSpotShadows=x,P.numSpotMaps=b,P.numLightProbes=D,i.version=xv++)}function c(l,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let S=0,T=l.length;S<T;S++){let v=l[S];if(v.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(v.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function zd(n){let t=new yv(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Mv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zd(n),t.set(s,[o])):r>=a.length?(o=new zd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
}`,wv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Ev=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Hd=new Me,Yr=new H,lh=new H;function Tv(n,t,e){let i=new Ci,s=new At,r=new At,a=new Ee,o=new lo,c=new co,l={},h=e.maxTextureSize,u={[Jn]:Je,[Je]:Jn,[bn]:bn},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Sv,fragmentShader:bv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Fe;p.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Te(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zi;let m=this.type;this.render=function(C,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;this.type===Iu&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zi);let O=n.getRenderTarget(),D=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ji),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let R=m!==this.type;R&&x.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(A=>A.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,A=C.length;y<A;y++){let N=C[y],I=N.shadow;if(I===void 0){Jt("WebGLShadowMap:",N,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let G=I.getFrameExtents();s.multiply(G),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,I.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=B,I.map===null||R===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===ks){if(N.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new hn(s.x,s.y,{format:Ni,type:wn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),I.map.texture.name=N.name+".shadowMap",I.map.depthTexture=new di(s.x,s.y,Hn),I.map.depthTexture.name=N.name+".shadowMapDepth",I.map.depthTexture.format=ci,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Xe,I.map.depthTexture.magFilter=Xe}else N.isPointLight?(I.map=new Jr(s.x),I.map.depthTexture=new xr(s.x,zn)):(I.map=new hn(s.x,s.y),I.map.depthTexture=new di(s.x,s.y,zn)),I.map.depthTexture.name=N.name+".shadowMap",I.map.depthTexture.format=ci,this.type===Zi?(I.map.depthTexture.compareFunction=B?Wc:Vc,I.map.depthTexture.minFilter=cn,I.map.depthTexture.magFilter=cn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Xe,I.map.depthTexture.magFilter=Xe);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let k=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();N.isPointLight!==!0&&I.updateMatrices(N,b);let z=I.camera.layers.mask&4294967294?I.camera.layers:b.layers;for(let Y=0;Y<k;Y++){let it=I.getCamera(Y);if(N.isPointLight){let W=I.camera,et=I.matrix,ht=N.distance||W.far;ht!==W.far&&(W.far=ht,W.updateProjectionMatrix()),Yr.setFromMatrixPosition(N.matrixWorld),W.position.copy(Yr),lh.copy(W.position),lh.add(wv[Y]),W.up.copy(Ev[Y]),W.lookAt(lh),W.updateMatrixWorld(),et.makeTranslation(-Yr.x,-Yr.y,-Yr.z),Hd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Hd,W.coordinateSystem,W.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(I.map),n.clear());let W=I.getViewport(Y);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),U.viewport(a)}i=I.getFrustum(Y),v(x,b,it,N,z,this.type)}I.isPointLightShadow!==!0&&this.type===ks&&S(I,b),I.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(O,D,P)};function S(C,x){let b=t.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null?C.mapPass=new hn(s.x,s.y,{format:Ni,type:wn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(x,null,b,d,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(x,null,b,f,_,null)}function T(C,x,b,O){let D=null,P=b.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)D=P;else if(D=b.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=D.uuid,R=x.uuid,y=l[U];y===void 0&&(y={},l[U]=y);let A=y[R];A===void 0&&(A=D.clone(),y[R]=A,x.addEventListener("dispose",w)),D=A}if(D.visible=x.visible,D.wireframe=x.wireframe,O===ks?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:u[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,b.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let U=n.properties.get(D);U.light=b}return D}function v(C,x,b,O,D,P){if(C.visible===!1)return;if(C.layers.test(D)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&P===ks)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,C.matrixWorld);let y=t.update(C),A=C.material;if(Array.isArray(A)){let N=y.groups;for(let I=0,G=N.length;I<G;I++){let B=N[I],k=A[B.materialIndex];if(k&&k.visible){let z=T(C,k,O,P);C.onBeforeShadow(n,C,x,b,y,z,B),n.renderBufferDirect(b,null,y,z,C,B),C.onAfterShadow(n,C,x,b,y,z,B)}}}else if(A.visible){let N=T(C,A,O,P);C.onBeforeShadow(n,C,x,b,y,N,null),n.renderBufferDirect(b,null,y,N,C,null),C.onAfterShadow(n,C,x,b,y,N,null)}}let R=C.children;for(let y=0,A=R.length;y<A;y++)v(R[y],x,b,O,D,P)}function w(C){C.target.removeEventListener("dispose",w);for(let b in l){let O=l[b],D=C.target.uuid;D in O&&(O[D].dispose(),delete O[D])}}}function Av(n,t){function e(){let V=!1,mt=new Ee,at=null,Dt=new Ee(0,0,0,0);return{setMask:function(Rt){at!==Rt&&!V&&(n.colorMask(Rt,Rt,Rt,Rt),at=Rt)},setLocked:function(Rt){V=Rt},setClear:function(Rt,It,Yt,oe,Tt){Tt===!0&&(Rt*=oe,It*=oe,Yt*=oe),mt.set(Rt,It,Yt,oe),Dt.equals(mt)===!1&&(n.clearColor(Rt,It,Yt,oe),Dt.copy(mt))},reset:function(){V=!1,at=null,Dt.set(-1,0,0,0)}}}function i(){let V=!1,mt=!1,at=null,Dt=null,Rt=null;return{setReversed:function(It){if(mt!==It){let Yt=t.get("EXT_clip_control");It?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),mt=It;let oe=Rt;Rt=null,this.setClear(oe)}},getReversed:function(){return mt},setTest:function(It){It?Mt(n.DEPTH_TEST):q(n.DEPTH_TEST)},setMask:function(It){at!==It&&!V&&(n.depthMask(It),at=It)},setFunc:function(It){if(mt&&(It=ud[It]),Dt!==It){switch(It){case Ha:n.depthFunc(n.NEVER);break;case Ga:n.depthFunc(n.ALWAYS);break;case Va:n.depthFunc(n.LESS);break;case Ss:n.depthFunc(n.LEQUAL);break;case Wa:n.depthFunc(n.EQUAL);break;case Xa:n.depthFunc(n.GEQUAL);break;case qa:n.depthFunc(n.GREATER);break;case $a:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Dt=It}},setLocked:function(It){V=It},setClear:function(It){Rt!==It&&(Rt=It,mt&&(It=1-It),n.clearDepth(It))},reset:function(){V=!1,at=null,Dt=null,Rt=null,mt=!1}}}function s(){let V=!1,mt=null,at=null,Dt=null,Rt=null,It=null,Yt=null,oe=null,Tt=null;return{setTest:function(Zt){V||(Zt?Mt(n.STENCIL_TEST):q(n.STENCIL_TEST))},setMask:function(Zt){mt!==Zt&&!V&&(n.stencilMask(Zt),mt=Zt)},setFunc:function(Zt,ae,zt){(at!==Zt||Dt!==ae||Rt!==zt)&&(n.stencilFunc(Zt,ae,zt),at=Zt,Dt=ae,Rt=zt)},setOp:function(Zt,ae,zt){(It!==Zt||Yt!==ae||oe!==zt)&&(n.stencilOp(Zt,ae,zt),It=Zt,Yt=ae,oe=zt)},setLocked:function(Zt){V=Zt},setClear:function(Zt){Tt!==Zt&&(n.clearStencil(Zt),Tt=Zt)},reset:function(){V=!1,mt=null,at=null,Dt=null,Rt=null,It=null,Yt=null,oe=null,Tt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,S=null,T=null,v=null,w=null,C=null,x=null,b=new te(0,0,0),O=0,D=!1,P=null,U=null,R=null,y=null,A=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,G=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),I=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),I=G>=2);let k=null,z={},Y=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),W=new Ee().fromArray(Y),et=new Ee().fromArray(it);function ht(V,mt,at,Dt){let Rt=new Uint8Array(4),It=n.createTexture();n.bindTexture(V,It),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<at;Yt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,Dt,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(mt+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return It}let yt={};yt[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(n.DEPTH_TEST),a.setFunc(Ss),Et(!1),St(bc),Mt(n.CULL_FACE),gt(Ji);function Mt(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function q(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function j(V,mt){return d[V]!==mt?(n.bindFramebuffer(V,mt),d[V]=mt,V===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=mt),V===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function lt(V,mt){let at=p,Dt=!1;if(V){at=f.get(mt),at===void 0&&(at=[],f.set(mt,at));let Rt=V.textures;if(at.length!==Rt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let It=0,Yt=Rt.length;It<Yt;It++)at[It]=n.COLOR_ATTACHMENT0+It;at.length=Rt.length,Dt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,Dt=!0);Dt&&n.drawBuffers(at)}function pt(V){return _!==V?(n.useProgram(V),_=V,!0):!1}let rt={[Ki]:n.FUNC_ADD,[Du]:n.FUNC_SUBTRACT,[Nu]:n.FUNC_REVERSE_SUBTRACT};rt[Uu]=n.MIN,rt[Fu]=n.MAX;let J={[Ou]:n.ZERO,[Bu]:n.ONE,[ku]:n.SRC_COLOR,[Tc]:n.SRC_ALPHA,[Xu]:n.SRC_ALPHA_SATURATE,[Vu]:n.DST_COLOR,[Hu]:n.DST_ALPHA,[zu]:n.ONE_MINUS_SRC_COLOR,[Ac]:n.ONE_MINUS_SRC_ALPHA,[Wu]:n.ONE_MINUS_DST_COLOR,[Gu]:n.ONE_MINUS_DST_ALPHA,[qu]:n.CONSTANT_COLOR,[$u]:n.ONE_MINUS_CONSTANT_COLOR,[Yu]:n.CONSTANT_ALPHA,[Zu]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(V,mt,at,Dt,Rt,It,Yt,oe,Tt,Zt){if(V===Ji){g===!0&&(q(n.BLEND),g=!1);return}if(g===!1&&(Mt(n.BLEND),g=!0),V!==Lu){if(V!==m||Zt!==D){if((S!==Ki||w!==Ki)&&(n.blendEquation(n.FUNC_ADD),S=Ki,w=Ki),Zt)switch(V){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hs:n.blendFunc(n.ONE,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ec:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qt("WebGLState: Invalid blending: ",V);break}else switch(V){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wc:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",V);break}T=null,v=null,C=null,x=null,b.set(0,0,0),O=0,m=V,D=Zt}return}Rt=Rt||mt,It=It||at,Yt=Yt||Dt,(mt!==S||Rt!==w)&&(n.blendEquationSeparate(rt[mt],rt[Rt]),S=mt,w=Rt),(at!==T||Dt!==v||It!==C||Yt!==x)&&(n.blendFuncSeparate(J[at],J[Dt],J[It],J[Yt]),T=at,v=Dt,C=It,x=Yt),(oe.equals(b)===!1||Tt!==O)&&(n.blendColor(oe.r,oe.g,oe.b,Tt),b.copy(oe),O=Tt),m=V,D=!1}function ot(V,mt){V.side===bn?q(n.CULL_FACE):Mt(n.CULL_FACE);let at=V.side===Je;mt&&(at=!at),Et(at),V.blending===zs&&V.transparent===!1?gt(Ji):gt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Dt=V.stencilWrite;o.setTest(Dt),Dt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),K(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):q(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(V){P!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),P=V)}function St(V){V!==Ru?(Mt(n.CULL_FACE),V!==U&&(V===bc?n.cullFace(n.BACK):V===Pu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):q(n.CULL_FACE),U=V}function $(V){V!==R&&(I&&n.lineWidth(V),R=V)}function K(V,mt,at){V?(Mt(n.POLYGON_OFFSET_FILL),(y!==mt||A!==at)&&(y=mt,A=at,a.getReversed()&&(mt=-mt,at=-at),n.polygonOffset(mt,at))):q(n.POLYGON_OFFSET_FILL)}function vt(V){V?Mt(n.SCISSOR_TEST):q(n.SCISSOR_TEST)}function ut(V){V===void 0&&(V=n.TEXTURE0+N-1),k!==V&&(n.activeTexture(V),k=V)}function Ot(V,mt,at){at===void 0&&(k===null?at=n.TEXTURE0+N-1:at=k);let Dt=z[at];Dt===void 0&&(Dt={type:void 0,texture:void 0},z[at]=Dt),(Dt.type!==V||Dt.texture!==mt)&&(k!==at&&(n.activeTexture(at),k=at),n.bindTexture(V,mt||yt[V]),Dt.type=V,Dt.texture=mt)}function F(){let V=z[k];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function re(){try{n.compressedTexImage2D(...arguments)}catch(V){Qt("WebGLState:",V)}}function Kt(){try{n.compressedTexImage3D(...arguments)}catch(V){Qt("WebGLState:",V)}}function ie(){try{n.texSubImage2D(...arguments)}catch(V){Qt("WebGLState:",V)}}function wt(){try{n.texSubImage3D(...arguments)}catch(V){Qt("WebGLState:",V)}}function pe(){try{n.compressedTexSubImage2D(...arguments)}catch(V){Qt("WebGLState:",V)}}function Xt(){try{n.compressedTexSubImage3D(...arguments)}catch(V){Qt("WebGLState:",V)}}function $t(){try{n.texStorage2D(...arguments)}catch(V){Qt("WebGLState:",V)}}function L(){try{n.texStorage3D(...arguments)}catch(V){Qt("WebGLState:",V)}}function M(){try{n.texImage2D(...arguments)}catch(V){Qt("WebGLState:",V)}}function Z(){try{n.texImage3D(...arguments)}catch(V){Qt("WebGLState:",V)}}function bt(V){return u[V]!==void 0?u[V]:n.getParameter(V)}function _t(V,mt){u[V]!==mt&&(n.pixelStorei(V,mt),u[V]=mt)}function Pt(V){W.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),W.copy(V))}function Ut(V){et.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),et.copy(V))}function ct(V,mt){let at=l.get(mt);at===void 0&&(at=new WeakMap,l.set(mt,at));let Dt=at.get(V);Dt===void 0&&(Dt=n.getUniformBlockIndex(mt,V.name),n.uniformBlockBinding(mt,Dt,Dt),at.set(V,Dt))}function dt(V,mt,at){let Rt=l.get(mt).get(V);c[Rt]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,Rt,at),c[Rt]=at)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},k=null,z={},d={},c={},f=new WeakMap,p=[],_=null,g=!1,m=null,S=null,T=null,v=null,w=null,C=null,x=null,b=new te(0,0,0),O=0,D=!1,P=null,U=null,R=null,y=null,A=null,W.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:q,bindFramebuffer:j,drawBuffers:lt,useProgram:pt,setBlending:gt,setMaterial:ot,setFlipSided:Et,setCullFace:St,setLineWidth:$,setPolygonOffset:K,setScissorTest:vt,activeTexture:ut,bindTexture:Ot,unbindTexture:F,compressedTexImage2D:re,compressedTexImage3D:Kt,texImage2D:M,texImage3D:Z,pixelStorei:_t,getParameter:bt,updateUBOMapping:ct,uniformBlockBinding:dt,texStorage2D:$t,texStorage3D:L,texSubImage2D:ie,texSubImage3D:wt,compressedTexSubImage2D:pe,compressedTexSubImage3D:Xt,scissor:Pt,viewport:Ut,reset:Lt}}function Cv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,M){return g?new OffscreenCanvas(L,M):ws("canvas")}function S(L,M,Z){let bt=1,_t=$t(L);if((_t.width>Z||_t.height>Z)&&(bt=Z/Math.max(_t.width,_t.height)),bt<1)if(typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&L instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&L instanceof ImageBitmap||typeof VideoFrame!="undefined"&&L instanceof VideoFrame){let Pt=Math.floor(bt*_t.width),Ut=Math.floor(bt*_t.height);d===void 0&&(d=m(Pt,Ut));let ct=M?m(Pt,Ut):d;return ct.width=Pt,ct.height=Ut,ct.getContext("2d").drawImage(L,0,0,Pt,Ut),Jt("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+Pt+"x"+Ut+")."),ct}else return"data"in L&&Jt("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),L;return L}function T(L){return L.generateMipmaps}function v(L){n.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(L,M,Z,bt,_t,Pt=!1){if(L!==null){if(n[L]!==void 0)return n[L];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ut;bt&&(Ut=t.get("EXT_texture_norm16"),Ut||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=M;if(M===n.RED&&(Z===n.FLOAT&&(ct=n.R32F),Z===n.HALF_FLOAT&&(ct=n.R16F),Z===n.UNSIGNED_BYTE&&(ct=n.R8),Z===n.UNSIGNED_SHORT&&Ut&&(ct=Ut.R16_EXT),Z===n.SHORT&&Ut&&(ct=Ut.R16_SNORM_EXT)),M===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ct=n.R8UI),Z===n.UNSIGNED_SHORT&&(ct=n.R16UI),Z===n.UNSIGNED_INT&&(ct=n.R32UI),Z===n.BYTE&&(ct=n.R8I),Z===n.SHORT&&(ct=n.R16I),Z===n.INT&&(ct=n.R32I)),M===n.RG&&(Z===n.FLOAT&&(ct=n.RG32F),Z===n.HALF_FLOAT&&(ct=n.RG16F),Z===n.UNSIGNED_BYTE&&(ct=n.RG8),Z===n.UNSIGNED_SHORT&&Ut&&(ct=Ut.RG16_EXT),Z===n.SHORT&&Ut&&(ct=Ut.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ct=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ct=n.RG16UI),Z===n.UNSIGNED_INT&&(ct=n.RG32UI),Z===n.BYTE&&(ct=n.RG8I),Z===n.SHORT&&(ct=n.RG16I),Z===n.INT&&(ct=n.RG32I)),M===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ct=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ct=n.RGB16UI),Z===n.UNSIGNED_INT&&(ct=n.RGB32UI),Z===n.BYTE&&(ct=n.RGB8I),Z===n.SHORT&&(ct=n.RGB16I),Z===n.INT&&(ct=n.RGB32I)),M===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ct=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ct=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ct=n.RGBA32UI),Z===n.BYTE&&(ct=n.RGBA8I),Z===n.SHORT&&(ct=n.RGBA16I),Z===n.INT&&(ct=n.RGBA32I)),M===n.RGB&&(Z===n.UNSIGNED_SHORT&&Ut&&(ct=Ut.RGB16_EXT),Z===n.SHORT&&Ut&&(ct=Ut.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ct=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ct=n.R11F_G11F_B10F)),M===n.RGBA){let dt=Pt?fr:fe.getTransfer(_t);Z===n.FLOAT&&(ct=n.RGBA32F),Z===n.HALF_FLOAT&&(ct=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ct=dt===ye?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Ut&&(ct=Ut.RGBA16_EXT),Z===n.SHORT&&Ut&&(ct=Ut.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ct=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ct=n.RGB5_A1)}return(ct===n.R16F||ct===n.R32F||ct===n.RG16F||ct===n.RG32F||ct===n.RGBA16F||ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function x(L,M){let Z;return L?M===null||M===zn||M===Qi?Z=n.DEPTH24_STENCIL8:M===Hn?Z=n.DEPTH32F_STENCIL8:M===Vs&&(Z=n.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===zn||M===Qi?Z=n.DEPTH_COMPONENT24:M===Hn?Z=n.DEPTH_COMPONENT32F:M===Vs&&(Z=n.DEPTH_COMPONENT16),Z}function b(L,M){return T(L)===!0||L.isFramebufferTexture&&L.minFilter!==Xe&&L.minFilter!==cn?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function O(L){let M=new WeakRef(L);i.get(L).__ref=M,p.add(M),_.register(L,M,M)}function D(L){let M=i.get(L).__ref;M!==void 0&&(p.delete(M),_.unregister(M))}function P(L){R(L.target)}function U(L){y(L.target)}function R(L){L.removeEventListener("dispose",P),D(L),N(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function y(L){L.removeEventListener("dispose",U),D(L),G(L)}function A(){for(let L of p){let M=L.deref();M!==void 0&&(M.isRenderTarget===!0?y(M):R(M))}p.clear(),u.clear()}function N(L){let M=i.get(L);if(M.__webglInit===void 0)return;let Z=L.source,bt=f.get(Z);if(bt){let _t=bt[M.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&I(L),Object.keys(bt).length===0&&f.delete(Z)}i.remove(L)}function I(L){let M=i.get(L);n.deleteTexture(M.__webglTexture);let Z=L.source,bt=f.get(Z);delete bt[M.__cacheKey],a.memory.textures--}function G(L){let M=i.get(L);M.__depthDisposeCallback&&M.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&R(Z),L.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(M.__webglFramebuffer[_t]))for(let Pt=0;Pt<M.__webglFramebuffer[_t].length;Pt++)n.deleteFramebuffer(M.__webglFramebuffer[_t][Pt]);else n.deleteFramebuffer(M.__webglFramebuffer[_t]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[_t])}else{if(Array.isArray(M.__webglFramebuffer))for(let _t=0;_t<M.__webglFramebuffer.length;_t++)n.deleteFramebuffer(M.__webglFramebuffer[_t]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let _t=0;_t<M.__webglColorRenderbuffer.length;_t++)M.__webglColorRenderbuffer[_t]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[_t]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let bt=L.textures;for(let _t=0,Pt=bt.length;_t<Pt;_t++){let Ut=i.get(bt[_t]);Ut.__webglTexture&&(n.deleteTexture(Ut.__webglTexture),a.memory.textures--),i.remove(bt[_t])}i.remove(L)}let B=0;function k(){B=0}function z(){return B}function Y(L){B=L}function it(){let L=B;return L>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,L}function W(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.mipmapsAutoUpdate),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function et(L,M){let Z=i.get(L);if(L.isVideoTexture&&pe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let bt=L.image;if(bt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(Z,L,M);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+M)}function ht(L,M){let Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){ot(Z,L,M);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+M)}function yt(L,M){let Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){ot(Z,L,M);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+M)}function Mt(L,M){let Z=i.get(L);if(L.version>0&&Z.__version!==L.version){Et(Z,L,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+M)}let q={[Yn]:n.REPEAT,[$n]:n.CLAMP_TO_EDGE,[Ya]:n.MIRRORED_REPEAT},j={[Xe]:n.NEAREST,[ju]:n.NEAREST_MIPMAP_NEAREST,[Hr]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[Ao]:n.LINEAR_MIPMAP_NEAREST,[fi]:n.LINEAR_MIPMAP_LINEAR},lt={[nd]:n.NEVER,[Xc]:n.ALWAYS,[id]:n.LESS,[Vc]:n.LEQUAL,[sd]:n.EQUAL,[Wc]:n.GEQUAL,[rd]:n.GREATER,[ad]:n.NOTEQUAL};function pt(L,M){if(M.type===Hn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===cn||M.magFilter===Ao||M.magFilter===Hr||M.magFilter===fi||M.minFilter===cn||M.minFilter===Ao||M.minFilter===Hr||M.minFilter===fi)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,q[M.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,q[M.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,q[M.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,j[M.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,j[M.minFilter]),M.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,lt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Xe||M.minFilter!==Hr&&M.minFilter!==fi||M.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function rt(L,M){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",P),O(M));let bt=M.source,_t=f.get(bt);_t===void 0&&(_t={},f.set(bt,_t));let Pt=W(M);if(Pt!==L.__cacheKey){_t[Pt]===void 0&&(_t[Pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),_t[Pt].usedTimes++;let Ut=_t[L.__cacheKey];Ut!==void 0&&(_t[L.__cacheKey].usedTimes--,Ut.usedTimes===0&&I(M)),L.__cacheKey=Pt,L.__webglTexture=_t[Pt].texture}return Z}function J(L,M,Z){return Math.floor(Math.floor(L/Z)/M)}function gt(L,M,Z,bt){let Pt=L.updateRanges;if(Pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,Z,bt,M.data);else{Pt.sort((V,mt)=>V.start-mt.start);let Ut=0;for(let V=1;V<Pt.length;V++){let mt=Pt[Ut],at=Pt[V],Dt=mt.start+mt.count,Rt=J(at.start,M.width,4),It=J(mt.start,M.width,4);at.start<=Dt+1&&Rt===It&&J(at.start+at.count-1,M.width,4)===Rt?mt.count=Math.max(mt.count,at.start+at.count-mt.start):(++Ut,Pt[Ut]=at)}Pt.length=Ut+1;let ct=e.getParameter(n.UNPACK_ROW_LENGTH),dt=e.getParameter(n.UNPACK_SKIP_PIXELS),Lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let V=0,mt=Pt.length;V<mt;V++){let at=Pt[V],Dt=Math.floor(at.start/4),Rt=Math.ceil(at.count/4),It=Dt%M.width,Yt=Math.floor(Dt/M.width),oe=Rt,Tt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,It),e.pixelStorei(n.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(n.TEXTURE_2D,0,It,Yt,oe,Tt,Z,bt,M.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ct),e.pixelStorei(n.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function ot(L,M,Z){let bt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(bt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(bt=n.TEXTURE_3D);let _t=rt(L,M),Pt=M.source;e.bindTexture(bt,L.__webglTexture,n.TEXTURE0+Z);let Ut=i.get(Pt);if(Pt.version!==Ut.__version||_t===!0){if(e.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap!="undefined"&&M.image instanceof ImageBitmap)===!1){let Tt=fe.getPrimaries(fe.workingColorSpace),Zt=M.colorSpace===Vn?null:fe.getPrimaries(M.colorSpace),ae=M.colorSpace===Vn||Tt===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let dt=S(M.image,!1,s.maxTextureSize);dt=Xt(M,dt);let Lt=r.convert(M.format,M.colorSpace),V=r.convert(M.type),mt=C(M.internalFormat,Lt,V,M.normalized,M.colorSpace,M.isVideoTexture);pt(bt,M);let at,Dt=M.mipmaps,Rt=M.isVideoTexture!==!0,It=Ut.__version===void 0||_t===!0,Yt=Pt.dataReady,oe=b(M,dt);if(M.isDepthTexture)mt=x(M.format===pi,M.type),It&&(Rt?e.texStorage2D(n.TEXTURE_2D,1,mt,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,mt,dt.width,dt.height,0,Lt,V,null));else if(M.isDataTexture)if(Dt.length>0){Rt&&It&&e.texStorage2D(n.TEXTURE_2D,oe,mt,Dt[0].width,Dt[0].height);for(let Tt=0,Zt=Dt.length;Tt<Zt;Tt++)at=Dt[Tt],Rt?Yt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,at.width,at.height,Lt,V,at.data):e.texImage2D(n.TEXTURE_2D,Tt,mt,at.width,at.height,0,Lt,V,at.data);M.generateMipmaps=!1}else Rt?(It&&e.texStorage2D(n.TEXTURE_2D,oe,mt,dt.width,dt.height),Yt&&gt(M,dt,Lt,V)):e.texImage2D(n.TEXTURE_2D,0,mt,dt.width,dt.height,0,Lt,V,dt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Rt&&It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,oe,mt,Dt[0].width,Dt[0].height,dt.depth);for(let Tt=0,Zt=Dt.length;Tt<Zt;Tt++)if(at=Dt[Tt],M.format!==Gn)if(Lt!==null)if(Rt){if(Yt)if(M.layerUpdates.size>0){let ae=eh(at.width,at.height,M.format,M.type);for(let zt of M.layerUpdates){let be=at.data.subarray(zt*ae/at.data.BYTES_PER_ELEMENT,(zt+1)*ae/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,zt,at.width,at.height,1,Lt,be)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,at.width,at.height,dt.depth,Lt,at.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Tt,mt,at.width,at.height,dt.depth,0,at.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?Yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,at.width,at.height,dt.depth,Lt,V,at.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Tt,mt,at.width,at.height,dt.depth,0,Lt,V,at.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Rt&&It&&e.texStorage2D(n.TEXTURE_2D,oe,mt,Dt[0].width,Dt[0].height);for(let Tt=0,Zt=Dt.length;Tt<Zt;Tt++)at=Dt[Tt],M.format!==Gn?Lt!==null?Rt?Yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Tt,0,0,at.width,at.height,Lt,at.data):e.compressedTexImage2D(n.TEXTURE_2D,Tt,mt,at.width,at.height,0,at.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?Yt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,at.width,at.height,Lt,V,at.data):e.texImage2D(n.TEXTURE_2D,Tt,mt,at.width,at.height,0,Lt,V,at.data)}else if(M.isDataArrayTexture)if(Rt){if(It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,oe,mt,dt.width,dt.height,dt.depth),Yt)if(M.layerUpdates.size>0){let Tt=eh(dt.width,dt.height,M.format,M.type);for(let Zt of M.layerUpdates){let ae=dt.data.subarray(Zt*Tt/dt.data.BYTES_PER_ELEMENT,(Zt+1)*Tt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,dt.width,dt.height,1,Lt,V,ae)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Lt,V,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,mt,dt.width,dt.height,dt.depth,0,Lt,V,dt.data);else if(M.isData3DTexture)Rt?(It&&e.texStorage3D(n.TEXTURE_3D,oe,mt,dt.width,dt.height,dt.depth),Yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Lt,V,dt.data)):e.texImage3D(n.TEXTURE_3D,0,mt,dt.width,dt.height,dt.depth,0,Lt,V,dt.data);else if(M.isFramebufferTexture){if(It)if(Rt)e.texStorage2D(n.TEXTURE_2D,oe,mt,dt.width,dt.height);else{let Tt=dt.width,Zt=dt.height;for(let ae=0;ae<oe;ae++)e.texImage2D(n.TEXTURE_2D,ae,mt,Tt,Zt,0,Lt,V,null),Tt>>=1,Zt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let Tt=n.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),dt.parentNode!==Tt){Tt.appendChild(dt),u.add(M),Tt.onpaint=Zt=>{let ae=Zt.changedElements;for(let zt of u)ae.includes(zt.image)&&(zt.needsUpdate=!0)},Tt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,dt);else{let ae=n.RGBA,zt=n.RGBA,be=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ae,zt,be,dt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Dt.length>0){if(Rt&&It){let Tt=$t(Dt[0]);e.texStorage2D(n.TEXTURE_2D,oe,mt,Tt.width,Tt.height)}for(let Tt=0,Zt=Dt.length;Tt<Zt;Tt++)at=Dt[Tt],Rt?Yt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Lt,V,at):e.texImage2D(n.TEXTURE_2D,Tt,mt,Lt,V,at);M.generateMipmaps=!1}else if(Rt){if(It){let Tt=$t(dt);e.texStorage2D(n.TEXTURE_2D,oe,mt,Tt.width,Tt.height)}Yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,V,dt)}else e.texImage2D(n.TEXTURE_2D,0,mt,Lt,V,dt);T(M)&&M.mipmapsAutoUpdate===!0&&v(bt),Ut.__version=Pt.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Et(L,M,Z){if(M.image.length!==6)return;let bt=rt(L,M),_t=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Z);let Pt=i.get(_t);if(_t.version!==Pt.__version||bt===!0){e.activeTexture(n.TEXTURE0+Z);let Ut=fe.getPrimaries(fe.workingColorSpace),ct=M.colorSpace===Vn?null:fe.getPrimaries(M.colorSpace),dt=M.colorSpace===Vn||Ut===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Lt=M.isCompressedTexture||M.image[0].isCompressedTexture,V=M.image[0]&&M.image[0].isDataTexture,mt=[];for(let zt=0;zt<6;zt++)!Lt&&!V?mt[zt]=S(M.image[zt],!0,s.maxCubemapSize):mt[zt]=V?M.image[zt].image:M.image[zt],mt[zt]=Xt(M,mt[zt]);let at=mt[0],Dt=r.convert(M.format,M.colorSpace),Rt=r.convert(M.type),It=C(M.internalFormat,Dt,Rt,M.normalized,M.colorSpace),Yt=M.isVideoTexture!==!0,oe=Pt.__version===void 0||bt===!0,Tt=_t.dataReady,Zt=b(M,at);pt(n.TEXTURE_CUBE_MAP,M);let ae;if(M.isDepthTexture){if(It=x(M.format===pi,M.type),oe)if(Yt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,It,at.width,at.height);else for(let zt=0;zt<6;zt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,It,at.width,at.height,0,Dt,Rt,null)}else if(Lt){Yt&&oe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,It,at.width,at.height);for(let zt=0;zt<6;zt++){ae=mt[zt].mipmaps;for(let be=0;be<ae.length;be++){let Ge=ae[be];M.format!==Gn?Dt!==null?Yt?Tt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be,0,0,Ge.width,Ge.height,Dt,Ge.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be,It,Ge.width,Ge.height,0,Ge.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be,0,0,Ge.width,Ge.height,Dt,Rt,Ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be,It,Ge.width,Ge.height,0,Dt,Rt,Ge.data)}}}else{if(ae=M.mipmaps,Yt&&oe){ae.length>0&&Zt++;let zt=$t(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,It,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(V){Yt?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,mt[zt].width,mt[zt].height,Dt,Rt,mt[zt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,It,mt[zt].width,mt[zt].height,0,Dt,Rt,mt[zt].data);for(let be=0;be<ae.length;be++){let vi=ae[be].image[zt].image;Yt?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be+1,0,0,vi.width,vi.height,Dt,Rt,vi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be+1,It,vi.width,vi.height,0,Dt,Rt,vi.data)}}else{Yt?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Dt,Rt,mt[zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,It,Dt,Rt,mt[zt]);for(let be=0;be<ae.length;be++){let Ge=ae[be];Yt?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be+1,0,0,Dt,Rt,Ge.image[zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,be+1,It,Dt,Rt,Ge.image[zt])}}}T(M)&&M.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Pt.__version=_t.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function St(L,M,Z,bt,_t,Pt){let Ut=r.convert(Z.format,Z.colorSpace),ct=r.convert(Z.type),dt=C(Z.internalFormat,Ut,ct,Z.normalized,Z.colorSpace),Lt=i.get(M),V=i.get(Z);if(V.__renderTarget=M,!Lt.__hasExternalTextures){let mt=Math.max(1,M.width>>Pt),at=Math.max(1,M.height>>Pt);_t===n.TEXTURE_3D||_t===n.TEXTURE_2D_ARRAY?e.texImage3D(_t,Pt,dt,mt,at,M.depth,0,Ut,ct,null):e.texImage2D(_t,Pt,dt,mt,at,0,Ut,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),wt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,_t,V.__webglTexture,0,ie(M)):(_t===n.TEXTURE_2D||_t>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,bt,_t,V.__webglTexture,Pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $(L,M,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,L),M.depthBuffer){let bt=M.depthTexture,_t=bt&&bt.isDepthTexture?bt.type:null,Pt=x(M.stencilBuffer,_t),Ut=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;wt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie(M),Pt,M.width,M.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie(M),Pt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,L)}else{let bt=M.textures;for(let _t=0;_t<bt.length;_t++){let Pt=bt[_t],Ut=r.convert(Pt.format,Pt.colorSpace),ct=r.convert(Pt.type),dt=C(Pt.internalFormat,Ut,ct,Pt.normalized,Pt.colorSpace);wt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie(M),dt,M.width,M.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie(M),dt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,dt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function K(L,M,Z){let bt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _t=i.get(M.depthTexture);_t.__renderTarget=M;let Pt=bt?M.depthTexture.image[0]:M.depthTexture.image;(!_t.__webglTexture||Pt.width!==M.width||Pt.height!==M.height)&&(Pt.width=M.width,Pt.height=M.height,M.depthTexture.needsUpdate=!0),bt?Mt(M.depthTexture,0):et(M.depthTexture,0);let Ut=_t.__webglTexture,ct=ie(M),dt=bt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,Lt=M.depthTexture.format===pi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ci)wt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,dt,Ut,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,dt,Ut,0);else if(M.depthTexture.format===pi)wt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,dt,Ut,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,dt,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(L){let M=i.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let bt=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),bt){let _t=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,bt.removeEventListener("dispose",_t)};bt.addEventListener("dispose",_t),M.__depthDisposeCallback=_t}M.__boundDepthTexture=bt}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(Z)for(let bt=0;bt<6;bt++)K(M.__webglFramebuffer[bt],L,bt);else L.texture.mipmaps.length>0?K(M.__webglFramebuffer[0],L,0):K(M.__webglFramebuffer,L,0);else if(Z){M.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[bt]),M.__webglDepthbuffer[bt]===void 0)M.__webglDepthbuffer[bt]=n.createRenderbuffer(),$(M.__webglDepthbuffer[bt],L,!1);else{let _t=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=M.__webglDepthbuffer[bt];n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,Pt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),$(M.__webglDepthbuffer,L,!1);else{let _t=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,Pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(L,M,Z){let bt=i.get(L);M!==void 0&&St(bt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&vt(L)}function Ot(L){let M=L.texture,Z=i.get(L),bt=i.get(M);L.addEventListener("dispose",U),O(L);let _t=L.textures,Pt=L.isWebGLCubeRenderTarget===!0,Ut=_t.length>1;if(Ut||(bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture()),bt.__version=M.version,a.memory.textures++),Pt){Z.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(M.mipmaps.length>0){Z.__webglFramebuffer[ct]=[];for(let dt=0;dt<M.mipmaps.length;dt++)Z.__webglFramebuffer[ct][dt]=n.createFramebuffer()}else Z.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(M.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ct=0;ct<M.mipmaps.length;ct++)Z.__webglFramebuffer[ct]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let ct=0,dt=_t.length;ct<dt;ct++){let Lt=i.get(_t[ct]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&wt(L)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ct=0;ct<_t.length;ct++){let dt=_t[ct];Z.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[ct]);let Lt=r.convert(dt.format,dt.colorSpace),V=r.convert(dt.type),mt=C(dt.internalFormat,Lt,V,dt.normalized,dt.colorSpace,L.isXRRenderTarget===!0),at=ie(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,mt,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,Z.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),$(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(n.TEXTURE_CUBE_MAP,bt.__webglTexture),pt(n.TEXTURE_CUBE_MAP,M);for(let ct=0;ct<6;ct++)if(M.mipmaps.length>0)for(let dt=0;dt<M.mipmaps.length;dt++)St(Z.__webglFramebuffer[ct][dt],L,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,dt);else St(Z.__webglFramebuffer[ct],L,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);T(M)?v(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let ct=0,dt=_t.length;ct<dt;ct++){let Lt=_t[ct],V=i.get(Lt),mt=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,V.__webglTexture),pt(mt,Lt),St(Z.__webglFramebuffer,L,Lt,n.COLOR_ATTACHMENT0+ct,mt,0),T(Lt)&&v(mt)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ct=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,bt.__webglTexture),pt(ct,M),M.mipmaps.length>0)for(let dt=0;dt<M.mipmaps.length;dt++)St(Z.__webglFramebuffer[dt],L,M,n.COLOR_ATTACHMENT0,ct,dt);else St(Z.__webglFramebuffer,L,M,n.COLOR_ATTACHMENT0,ct,0);T(M)?v(ct):M.mipmaps.length>0&&n.texParameteri(ct,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&vt(L)}function F(L){let M=L.textures;for(let Z=0,bt=M.length;Z<bt;Z++){let _t=M[Z];if(T(_t)&&_t.mipmapsAutoUpdate===!0){let Pt=w(L),Ut=i.get(_t).__webglTexture;e.bindTexture(Pt,Ut),v(Pt),e.unbindTexture()}}}let re=[];function Kt(L){if(L.samples>0){if(wt(L)===!1){let M=L.textures,Z=L.width,bt=L.height,_t=n.COLOR_BUFFER_BIT,Pt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(L),ct=M.length>1;if(ct)for(let Lt=0;Lt<M.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Lt=0;Lt<M.length;Lt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(_t|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(_t|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);let V=i.get(M[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,V,0)}n.blitFramebuffer(0,0,Z,bt,0,0,Z,bt,_t,n.NEAREST),c===!0&&(re.length=0,re.push(n.COLOR_ATTACHMENT0+Lt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&re.push(Pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let Lt=0;Lt<M.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);let V=i.get(M[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,V,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let M=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ie(L){return Math.min(s.maxSamples,L.samples)}function wt(L){let M=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function pe(L){let M=a.render.frame;h.get(L)!==M&&(h.set(L,M),L.update())}function Xt(L,M){let Z=L.colorSpace,bt=L.format,_t=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==dr&&Z!==Vn&&(fe.getTransfer(Z)===ye?(bt!==Gn||_t!==fn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",Z)),M}function $t(L){return typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame!="undefined"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=it,this.resetTextureUnits=k,this.getTextureUnits=z,this.setTextureUnits=Y,this.setTexture2D=et,this.setTexture2DArray=ht,this.setTexture3D=yt,this.setTextureCube=Mt,this.rebindTextures=ut,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=wt,this.dispose=A}function Rv(n,t){function e(i,s=Vn){let r,a=fe.getTransfer(s);if(i===fn)return n.UNSIGNED_BYTE;if(i===Ro)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Po)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fc)return n.BYTE;if(i===Oc)return n.SHORT;if(i===Vs)return n.UNSIGNED_SHORT;if(i===Co)return n.INT;if(i===zn)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===wn)return n.HALF_FLOAT;if(i===zc)return n.ALPHA;if(i===Hc)return n.RGB;if(i===Gn)return n.RGBA;if(i===ci)return n.DEPTH_COMPONENT;if(i===pi)return n.DEPTH_STENCIL;if(i===Gc)return n.RED;if(i===Io)return n.RED_INTEGER;if(i===Ni)return n.RG;if(i===Lo)return n.RG_INTEGER;if(i===Do)return n.RGBA_INTEGER;if(i===Gr||i===Vr||i===Wr||i===Xr)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===No||i===Uo||i===Fo||i===Oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===No)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bo||i===ko||i===zo||i===Ho||i===Go||i===qr||i===Vo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bo||i===ko)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ho)return r.COMPRESSED_R11_EAC;if(i===Go)return r.COMPRESSED_SIGNED_R11_EAC;if(i===qr)return r.COMPRESSED_RG11_EAC;if(i===Vo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wo||i===Xo||i===qo||i===$o||i===Yo||i===Zo||i===Jo||i===Ko||i===jo||i===Qo||i===tl||i===el||i===nl||i===il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$o)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ko)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===el)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===il)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sl||i===rl||i===al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===sl)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ol||i===ll||i===$r||i===cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ol)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new dn({vertexShader:Pv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Oe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends On{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding!="undefined",g=new mh,m={},S=e.getContextAttributes(),T=null,v=null,w=[],C=[],x=new At,b=null,O=null,D=new Ze;D.viewport=new Ee;let P=new Ze;P.viewport=new Ee;let U=[D,P],R=new So,y=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let et=w[W];return et===void 0&&(et=new Rs,w[W]=et),et.getTargetRaySpace()},this.getControllerGrip=function(W){let et=w[W];return et===void 0&&(et=new Rs,w[W]=et),et.getGripSpace()},this.getHand=function(W){let et=w[W];return et===void 0&&(et=new Rs,w[W]=et),et.getHandSpace()};function N(W){let et=C.indexOf(W.inputSource);if(et===-1)return;let ht=w[et];ht!==void 0&&(ht.update(W.inputSource,W.frame,l||a),ht.dispatchEvent({type:W.type,data:W.inputSource}))}function I(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",G);for(let W=0;W<w.length;W++){let et=C[W];et!==null&&(C[W]=null,w[W].disconnect(et))}y=null,A=null,g.reset();for(let W in m)delete m[W];if(t.setRenderTarget(T),f=null,d=null,u=null,s=null,v=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),O!==null){let W=O.camera;W.fov=O.fov,W.zoom=O.zoom,W.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",I),s.addEventListener("inputsourceschange",G),S.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,yt=null,Mt=null;S.depth&&(Mt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=S.stencil?pi:ci,yt=S.stencil?Qi:zn);let q={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(q),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new hn(d.textureWidth,d.textureHeight,{format:Gn,type:fn,depthTexture:new di(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new hn(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(W){for(let et=0;et<W.removed.length;et++){let ht=W.removed[et],yt=C.indexOf(ht);yt>=0&&(C[yt]=null,w[yt].disconnect(ht))}for(let et=0;et<W.added.length;et++){let ht=W.added[et],yt=C.indexOf(ht);if(yt===-1){for(let q=0;q<w.length;q++)if(q>=C.length){C.push(ht),yt=q;break}else if(C[q]===null){C[q]=ht,yt=q;break}if(yt===-1)break}let Mt=w[yt];Mt&&Mt.connect(ht)}}function B(W,et){et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let et=W.near,ht=W.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),R.near=P.near=D.near=et,R.far=P.far=D.far=ht,(y!==R.near||A!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),y=R.near,A=R.far),R.layers.mask=W.layers.mask|6,D.layers.mask=R.layers.mask&-5,P.layers.mask=R.layers.mask&-3;let yt=W.parent,Mt=R.cameras;B(R,yt);for(let q=0;q<Mt.length;q++)B(Mt[q],yt);R.projectionMatrix.copy(D.projectionMatrix),R.projectionMatrixInverse.copy(D.projectionMatrixInverse),O===null&&W.isPerspectiveCamera&&(O={camera:W,fov:W.fov,zoom:W.zoom}),k(W,R,yt)};function k(W,et,ht){ht===null?W.matrix.copy(et.matrixWorld):(W.matrix.copy(ht.matrixWorld),W.matrix.invert(),W.matrix.multiply(et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ts*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(W){return m[W]};let z=null;function Y(W,et){if(h=et.getViewerPose(l||a),p=et,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let yt=!1;ht.length!==R.cameras.length&&(R.cameras.length=0,yt=!0);for(let lt=0;lt<ht.length;lt++){let pt=ht[lt],rt=null;if(f!==null)rt=f.getViewport(pt);else{let gt=u.getViewSubImage(d,pt);rt=gt.viewport,lt===0&&(t.setRenderTargetTextures(v,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(v))}let J=U[lt];J===void 0&&(J=new Ze,J.layers.enable(lt),J.viewport=new Ee,U[lt]=J),J.matrix.fromArray(pt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(pt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(rt.x,rt.y,rt.width,rt.height),lt===0&&(R.matrix.copy(J.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),yt===!0&&R.cameras.push(J)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let lt=u.getDepthInformation(ht[0]);lt&&lt.isValid&&lt.texture&&g.init(lt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let lt=0;lt<ht.length;lt++){let pt=ht[lt].camera;if(pt){let rt=m[pt];rt||(rt=new vr,m[pt]=rt);let J=u.getCameraImage(pt);rt.sourceTexture=J}}}}for(let ht=0;ht<w.length;ht++){let yt=C[ht],Mt=w[ht];yt!==null&&Mt!==void 0&&Mt.update(yt,et,l||a)}z&&z(W,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),p=null}let it=new Gd;it.setAnimationLoop(Y),this.setAnimationLoop=function(W){z=W},this.dispose=function(){}}},Lv=new Me,jd=new ne;jd.set(-1,0,0,0,1,0,0,0,1);function Dv(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,jc(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,T,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,S,T):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=t.get(m),T=S.envMap,v=S.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(jd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,S,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let S=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Nv(n,t,e,i){let s={},r={};function a(S,T){let v=T.program;i.uniformBlockBinding(S,v,s[S.id])}function o(S,T){let v=s[S.id];v===void 0&&(p(S),v=c(S),s[S.id]=v,S.addEventListener("dispose",g));let w=T.program;i.updateUBOMapping(S,w);let C=t.render.frame;r[S.id]!==C&&(l(S),r[S.id]=C)}function c(S){let T=n.createBuffer(),v=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(S){let T=s[S.id],v=S.uniforms,w=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let C=0,x=v.length;C<x;C++){let b=v[C];if(Array.isArray(b))for(let O=0,D=b.length;O<D;O++)h(b[O],C,O,w);else h(b,C,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,T,v,w){if(d(S,T,v,w)===!0){let C=S.__offset,x=S.value;if(Array.isArray(x)){let b=0;for(let O=0;O<x.length;O++){let D=x[O],P=_(D,!0);u(D,S.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,S.__data)}}function u(S,T,v){typeof S=="number"||typeof S=="boolean"?T[v]=S:S.isMatrix3?(T[v]=S.elements[0],T[v+1]=S.elements[1],T[v+2]=S.elements[2],T[v+3]=0,T[v+4]=S.elements[3],T[v+5]=S.elements[4],T[v+6]=S.elements[5],T[v+7]=0,T[v+8]=S.elements[6],T[v+9]=S.elements[7],T[v+10]=S.elements[8],T[v+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-v),v):S.toArray(T,v)}function d(S,T,v,w){let C=S.value,x=T+"_"+v;if(Array.isArray(C)){w[x]===void 0&&(w[x]=[]);let b=w[x],O=!1;for(let D=0;D<C.length;D++)f(C[D],b,D)===!0&&(O=!0);return O}return f(C,w,x)}function f(S,T,v){if(T[v]===void 0)return typeof S=="number"||typeof S=="boolean"?T[v]=S:ArrayBuffer.isView(S)?T[v]=S.slice():T[v]=S.clone(),!0;{let w=T[v];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return T[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function p(S){let T=S.uniforms,v=0,w=16;for(let x=0,b=T.length;x<b;x++){let O=Array.isArray(T[x])?T[x]:[T[x]];for(let D=0,P=O.length;D<P;D++){let U=O[D],R=Array.isArray(U.value)?U.value:[U.value],y=Array.isArray(T[x])||Array.isArray(U.value),A=v;for(let I=0,G=R.length;I<G;I++){let B=R[I],k=_(B,y),z=v%w,Y=z%k.boundary,it=z+Y;v+=Y,it!==0&&w-it<k.storage&&(v+=w-it),I===0&&(A=v),v+=k.storage}let N=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new N((v-A)/Float32Array.BYTES_PER_ELEMENT),U.__offset=A}}let C=v%w;return C>0&&(v+=w-C),S.__size=v,S.__cache={},this}function _(S,T){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(S){let T=S.target;T.removeEventListener("dispose",g),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var Uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function Fv(){return jn===null&&(jn=new Qa(Uv,16,16,Ni,wn),jn.name="DFG_LUT",jn.minFilter=cn,jn.magFilter=cn,jn.wrapS=$n,jn.wrapT=$n,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var fl=class{constructor(t={}){let{canvas:e=ld(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=fn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=f,g=new Set([Do,Lo,Io]),m=new Set([fn,zn,Vs,Qi,Ro,Po]),S=new Uint32Array(4),T=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,C=null,x=[],b=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,P=!1,U=null,R=null,y=null,A=null;this._outputColorSpace=$e;let N=0,I=0,G=null,B=-1,k=null,z=new Ee,Y=new Ee,it=null,W=new te(0),et=0,ht=e.width,yt=e.height,Mt=1,q=null,j=null,lt=new Ee(0,0,ht,yt),pt=new Ee(0,0,ht,yt),rt=!1,J=new Ci,gt=new to,ot=!1,Et=!1,St=new Me,$=new H,K=new Ee,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function Ot(){return G===null?Mt:1}let F=i;function re(E,X){return e.getContext(E,X)}let Kt,ie,wt,pe,Xt,$t,L,M,Z,bt,_t,Pt,Ut,ct,dt,Lt,V,mt,at,Dt,Rt,It,Yt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wo}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",zt,!1),F===null){let X="webgl2";if(F=re(X,E),F===null)throw re(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(E){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),Qt("WebGLRenderer: "+E.message),E}function oe(){Kt=new $_(F),Kt.init(),Rt=new Rv(F,Kt),ie=new F_(F,Kt,t,Rt),wt=new Av(F,Kt),ie.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),R=F.createFramebuffer(),y=F.createFramebuffer(),A=F.createFramebuffer(),pe=new J_(F),Xt=new fv,$t=new Cv(F,Kt,wt,Xt,ie,Rt,pe),L=new q_(D),M=new jm(F),It=new N_(F,M),Z=new Y_(F,M,pe,It),bt=new j_(F,Z,M,It,pe),mt=new K_(F,ie,$t),dt=new O_(Xt),_t=new dv(D,L,Kt,ie,It,dt),Pt=new Dv(D,Xt),Ut=new mv,ct=new Mv(Kt),V=new D_(D,L,wt,bt,p,c),Lt=new Tv(D,bt,ie),Yt=new Nv(F,pe,ie,wt),at=new U_(F,Kt,pe),Dt=new Z_(F,Kt,pe),pe.programs=_t.programs,D.capabilities=ie,D.extensions=Kt,D.properties=Xt,D.renderLists=Ut,D.shadowMap=Lt,D.state=wt,D.info=pe}_!==fn&&(O=new tx(_,e.width,e.height,o,s,r));let Tt=new gh(D,F);this.xr=Tt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=Kt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Kt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(E){E!==void 0&&(Mt=E,this.setSize(ht,yt,!1))},this.getSize=function(E){return E.set(ht,yt)},this.setSize=function(E,X,nt=!0){if(Tt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=E,yt=X,e.width=Math.floor(E*Mt),e.height=Math.floor(X*Mt),nt===!0&&(e.style.width=E+"px",e.style.height=X+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(ht*Mt,yt*Mt).floor()},this.setDrawingBufferSize=function(E,X,nt){ht=E,yt=X,Mt=nt,e.width=Math.floor(E*nt),e.height=Math.floor(X*nt),this.setViewport(0,0,E,X)},this.setEffects=function(E){if(_===fn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let X=0;X<E.length;X++)if(E[X].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(z)},this.getViewport=function(E){return E.copy(lt)},this.setViewport=function(E,X,nt,Q){E.isVector4?lt.set(E.x,E.y,E.z,E.w):lt.set(E,X,nt,Q),wt.viewport(z.copy(lt).multiplyScalar(Ot()).round())},this.getScissor=function(E){return E.copy(pt)},this.setScissor=function(E,X,nt,Q){E.isVector4?pt.set(E.x,E.y,E.z,E.w):pt.set(E,X,nt,Q),wt.scissor(Y.copy(pt).multiplyScalar(Ot()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(E){wt.setScissorTest(rt=E)},this.setOpaqueSort=function(E){q=E},this.setTransparentSort=function(E){j=E},this.getClearColor=function(E){return E.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(E=!0,X=!0,nt=!0){let Q=0;if(E){let tt=!1;if(G!==null){let Ft=G.texture.format;tt=g.has(Ft)}if(tt){let Ft=G.texture.type,Gt=m.has(Ft),Nt=V.getClearColor(),Ht=V.getClearAlpha(),qt=Nt.r,se=Nt.g,ue=Nt.b;Gt?(S[0]=qt,S[1]=se,S[2]=ue,S[3]=Ht,F.clearBufferuiv(F.COLOR,0,S)):(T[0]=qt,T[1]=se,T[2]=ue,T[3]=Ht,F.clearBufferiv(F.COLOR,0,T))}else Q|=F.COLOR_BUFFER_BIT}X&&(Q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(Q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&F.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),V.dispose(),Ut.dispose(),ct.dispose(),$t.dispose(),Xt.dispose(),L.dispose(),bt.dispose(),Z.dispose(),It.dispose(),Yt.dispose(),_t.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",zh),Tt.removeEventListener("sessionend",Hh),Bi.stop()};function Zt(E){E.preventDefault(),$c("WebGLRenderer: Context Lost."),P=!0}function ae(){$c("WebGLRenderer: Context Restored."),P=!1;let E=pe.autoReset,X=Lt.enabled,nt=Lt.autoUpdate,Q=Lt.needsUpdate,tt=Lt.type;oe(),pe.autoReset=E,Lt.enabled=X,Lt.autoUpdate=nt,Lt.needsUpdate=Q,Lt.type=tt}function zt(E){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function be(E){let X=E.target;X.removeEventListener("dispose",be),Ge(X)}function Ge(E){vi(E),Xt.remove(E)}function vi(E){let X=Xt.get(E).programs;X!==void 0&&(X.forEach(function(nt){_t.releaseProgram(nt)}),E.isShaderMaterial&&_t.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,nt,Q,tt,Ft){X===null&&(X=vt);let Gt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Nt=Mp(E,X,nt,Q,tt);wt.setMaterial(Q,Gt);let Ht=nt.index,qt=1;if(Q.wireframe===!0){if(Ht=Z.getWireframeAttribute(nt),Ht===void 0)return;qt=2}let se=nt.drawRange,ue=nt.attributes.position,Vt=se.start*qt,de=(se.start+se.count)*qt;Ft!==null&&(Vt=Math.max(Vt,Ft.start*qt),de=Math.min(de,(Ft.start+Ft.count)*qt)),Ht!==null?(Vt=Math.max(Vt,0),de=Math.min(de,Ht.count)):ue!=null&&(Vt=Math.max(Vt,0),de=Math.min(de,ue.count));let Ne=de-Vt;if(Ne<0||Ne===1/0)return;It.setup(tt,Q,Nt,nt,Ht);let Ae,we=at;if(Ht!==null&&(Ae=M.get(Ht),we=Dt,we.setIndex(Ae)),tt.isMesh)Q.wireframe===!0?(wt.setLineWidth(Q.wireframeLinewidth*Ot()),we.setMode(F.LINES)):we.setMode(F.TRIANGLES);else if(tt.isLine){let Qe=Q.linewidth;Qe===void 0&&(Qe=1),wt.setLineWidth(Qe*Ot()),tt.isLineSegments?we.setMode(F.LINES):tt.isLineLoop?we.setMode(F.LINE_LOOP):we.setMode(F.LINE_STRIP)}else tt.isPoints?we.setMode(F.POINTS):tt.isSprite&&we.setMode(F.TRIANGLES);if(tt.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))we.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Qe=tt._multiDrawStarts,Wt=tt._multiDrawCounts,ln=tt._multiDrawCount,xe=Ht?M.get(Ht).bytesPerElement:1,ki=Xt.get(Q).currentProgram.getUniforms();for(let tn=0;tn<ln;tn++)ki.setValue(F,"_gl_DrawID",tn),we.render(Qe[tn]/xe,Wt[tn])}else if(tt.isInstancedMesh)we.renderInstances(Vt,Ne,tt.count);else if(nt.isInstancedBufferGeometry){let Qe=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Wt=Math.min(nt.instanceCount,Qe);we.renderInstances(Vt,Ne,Wt)}else we.render(Vt,Ne)};function kh(E,X,nt,Q){U!==null&&E.isNodeMaterial&&U.setObject(Q,E),ot===!0&&dt.setState(E,nt,!1),E.transparent===!0&&E.side===bn&&E.forceSinglePass===!1?(E.side=Je,E.needsUpdate=!0,tr(E,X,Q),E.side=Jn,E.needsUpdate=!0,tr(E,X,Q),E.side=bn):tr(E,X,Q)}this.compile=function(E,X,nt=null){nt===null&&(nt=E),U!==null&&U.renderStart(E,X,nt),C=ct.get(nt),C.init(X),b.push(C),nt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(X.layers)&&(C.pushLight(tt),tt.castShadow&&C.pushShadow(tt))}),E!==nt&&E.traverseVisible(function(tt){tt.isLight&&tt.layers.test(X.layers)&&(C.pushLight(tt),tt.castShadow&&C.pushShadow(tt))}),C.setupLights(),U!==null&&U.updateLights(C.state.lightsArray),Et=this.localClippingEnabled,ot=dt.init(this.clippingPlanes,Et),ot===!0&&dt.setGlobalState(this.clippingPlanes,X),U!==null&&Lt.render(C.state.shadowsArray,nt,X);let Q=new Set;return E.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Ft=tt.material;if(Ft)if(Array.isArray(Ft))for(let Gt=0;Gt<Ft.length;Gt++){let Nt=Ft[Gt];kh(Nt,nt,X,tt),Q.add(Nt)}else kh(Ft,nt,X,tt),Q.add(Ft)}),C=b.pop(),U!==null&&U.renderEnd(),Q},this.compileAsync=function(E,X,nt=null){let Q=this.compile(E,X,nt);return new Promise(tt=>{function Ft(){if(Q.forEach(function(Gt){let Ht=Xt.get(Gt).currentProgram;(Ht===void 0||Ht.isReady())&&Q.delete(Gt)}),Q.size===0){tt(E);return}setTimeout(Ft,10)}Kt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let zl=null;function vp(E){zl&&zl(E)}function zh(){Bi.stop()}function Hh(){Bi.start()}let Bi=new Gd;Bi.setAnimationLoop(vp),typeof self!="undefined"&&Bi.setContext(self),this.setAnimationLoop=function(E){zl=E,Tt.setAnimationLoop(E),E===null?Bi.stop():Bi.start()},Tt.addEventListener("sessionstart",zh),Tt.addEventListener("sessionend",Hh),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(E,X);let nt=Tt.enabled===!0&&Tt.isPresenting===!0,Q=O!==null&&(G===null||nt)&&O.begin(D,G);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(X),X=Tt.getCamera()),E.isScene===!0&&E.onBeforeRender(D,E,X,G),C=ct.get(E,b.length),C.init(X),C.state.textureUnits=$t.getTextureUnits(),b.push(C),St.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?gt.setFromArrayCamera(X):J.setFromProjectionMatrix(St,An,X.reversedDepth),Et=this.localClippingEnabled,ot=dt.init(this.clippingPlanes,Et),w=Ut.get(E,x.length),w.init(),x.push(w),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let Gt=D.xr.getDepthSensingMesh();Gt!==null&&Hl(Gt,X,-1/0,D.sortObjects)}Hl(E,X,0,D.sortObjects),w.finish(),U!==null&&U.updateLights(C.state.lightsArray),D.sortObjects===!0&&w.sort(q,j),ut=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,ut&&V.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),ot===!0&&dt.beginShadows();let tt=C.state.shadowsArray;if(Lt.render(tt,E,X),ot===!0&&dt.endShadows(),(Q&&O.hasRenderPass())===!1){let Gt=w.opaque,Nt=w.transmissive;if(C.setupLights(),X.isArrayCamera){let Ht=X.cameras;if(Nt.length>0)for(let qt=0,se=Ht.length;qt<se;qt++){let ue=Ht[qt];Vh(Gt,Nt,E,ue)}ut&&V.render(E);for(let qt=0,se=Ht.length;qt<se;qt++){let ue=Ht[qt];Gh(w,E,ue,ue.viewport)}}else Nt.length>0&&Vh(Gt,Nt,E,X),ut&&V.render(E),Gh(w,E,X)}G!==null&&I===0&&($t.updateMultisampleRenderTarget(G),$t.updateRenderTargetMipmap(G)),Q&&O.end(D),E.isScene===!0&&E.onAfterRender(D,E,X),It.resetDefaultState(),B=-1,k=null,b.pop(),b.length>0?(C=b[b.length-1],$t.setTextureUnits(C.state.textureUnits),ot===!0&&dt.setGlobalState(D.clippingPlanes,C.state.camera)):C=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,U!==null&&U.renderEnd()};function Hl(E,X,nt,Q){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)nt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)C.pushLight(E),E.castShadow&&C.pushShadow(E);else if(E.isSprite){let Gt=X.isArrayCamera?gt:J;if(!E.frustumCulled||E.intersectsFrustum(Gt)){Q&&K.setFromMatrixPosition(E.matrixWorld).applyMatrix4(St);let Nt=bt.update(E),Ht=E.material;Ht.visible&&w.push(E,Nt,Ht,nt,K.z,null,X)}}else if(E.isMesh||E.isLine||E.isPoints){let Gt=X.isArrayCamera?gt:J;if(!E.frustumCulled||E.intersectsFrustum(Gt)){let Nt=bt.update(E),Ht=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),K.copy(E.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),K.copy(Nt.boundingSphere.center)),K.applyMatrix4(E.matrixWorld).applyMatrix4(St)),Array.isArray(Ht)){let qt=Nt.groups;for(let se=0,ue=qt.length;se<ue;se++){let Vt=qt[se],de=Ht[Vt.materialIndex];de&&de.visible&&w.push(E,Nt,de,nt,K.z,Vt,X)}}else Ht.visible&&w.push(E,Nt,Ht,nt,K.z,null,X)}}}let Ft=E.children;for(let Gt=0,Nt=Ft.length;Gt<Nt;Gt++)Hl(Ft[Gt],X,nt,Q)}function Gh(E,X,nt,Q){let{opaque:tt,transmissive:Ft,transparent:Gt}=E;C.setupLightsView(nt),ot===!0&&dt.setGlobalState(D.clippingPlanes,nt),Q&&wt.viewport(z.copy(Q)),tt.length>0&&pa(tt,X,nt),Ft.length>0&&pa(Ft,X,nt),Gt.length>0&&pa(Gt,X,nt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Vh(E,X,nt,Q){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[Q.id]===void 0){let Vt=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[Q.id]=new hn(1,1,{generateMipmaps:!0,type:Vt?wn:fn,minFilter:fi,samples:Math.max(4,ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Ft=C.state.transmissionRenderTarget[Q.id],Gt=Q.viewport||z;Ft.setSize(Gt.z*D.transmissionResolutionScale,Gt.w*D.transmissionResolutionScale);let Nt=D.getRenderTarget(),Ht=D.getActiveCubeFace(),qt=D.getActiveMipmapLevel();D.setRenderTarget(Ft),D.getClearColor(W),et=D.getClearAlpha(),et<1&&D.setClearColor(16777215,.5),D.clear(),ut&&V.render(nt);let se=D.toneMapping;D.toneMapping=Kn;let ue=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),C.setupLightsView(Q),ot===!0&&dt.setGlobalState(D.clippingPlanes,Q),pa(E,nt,Q),$t.updateMultisampleRenderTarget(Ft),$t.updateRenderTargetMipmap(Ft),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let de=0,Ne=X.length;de<Ne;de++){let Ae=X[de],{object:we,geometry:Qe,material:Wt,group:ln}=Ae;if(Wt.side===bn&&we.layers.test(Q.layers)){let xe=Wt.side;Wt.side=Je,Wt.needsUpdate=!0,Wh(we,nt,Q,Qe,Wt,ln),Wt.side=xe,Wt.needsUpdate=!0,Vt=!0}}Vt===!0&&($t.updateMultisampleRenderTarget(Ft),$t.updateRenderTargetMipmap(Ft))}D.setRenderTarget(Nt,Ht,qt),D.setClearColor(W,et),ue!==void 0&&(Q.viewport=ue),D.toneMapping=se}function pa(E,X,nt){let Q=X.isScene===!0?X.overrideMaterial:null;for(let tt=0,Ft=E.length;tt<Ft;tt++){let Gt=E[tt],{object:Nt,geometry:Ht,group:qt}=Gt,se=Gt.material;se.allowOverride===!0&&Q!==null&&(se=Q),Nt.layers.test(nt.layers)&&Wh(Nt,X,nt,Ht,se,qt)}}function Wh(E,X,nt,Q,tt,Ft){U!==null&&tt.isNodeMaterial&&U.setObject(E,tt),E.onBeforeRender(D,X,nt,Q,tt,Ft),E.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),tt.onBeforeRender(D,X,nt,Q,E,Ft),tt.transparent===!0&&tt.side===bn&&tt.forceSinglePass===!1?(tt.side=Je,tt.needsUpdate=!0,D.renderBufferDirect(nt,X,Q,tt,E,Ft),tt.side=Jn,tt.needsUpdate=!0,D.renderBufferDirect(nt,X,Q,tt,E,Ft),tt.side=bn):D.renderBufferDirect(nt,X,Q,tt,E,Ft),E.onAfterRender(D,X,nt,Q,tt,Ft)}function Xh(E){let X=0;for(let nt of E)nt.texture!==null&&X++;return X}function tr(E,X,nt){X.isScene!==!0&&(X=vt);let Q=Xt.get(E),tt=C.state.lights,Ft=C.state.shadowsArray,Gt=tt.state.version,Nt=_t.getParameters(E,tt.state,Ft,X,nt,C.state.lightProbeGridArray),Ht=_t.getProgramCacheKey(Nt),qt=Q.programs;Q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?X.environment:null,Q.fog=X.fog;let se=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Q.envMap=L.get(E.envMap||Q.environment,se),Q.envMapRotation=Q.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",be),qt=new Map,Q.programs=qt,Q.programVariants=new Map);let ue=qt.get(Ht);if(ue!==void 0){if(Q.currentProgram===ue&&Q.lightsStateVersion===Gt)return $h(E,Nt),ue}else Nt.uniforms=_t.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,nt,Nt),E.onBeforeCompile(Nt,D),ue=_t.acquireProgram(Nt,Ht),qt.set(Ht,ue),Q.uniforms=Nt.uniforms;let Vt=Q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Vt.clippingPlanes=dt.uniform),$h(E,Nt),Q.needsLights=bp(E),Q.lightsStateVersion=Gt,Q.needsLights&&(Vt.ambientLightColor.value=tt.state.ambient,Vt.lightProbe.value=tt.state.probe,Vt.sunLights.value=tt.state.sun,Vt.sunLightShadows.value=tt.state.sunShadow,Vt.directionalLights.value=tt.state.directional,Vt.directionalLightShadows.value=tt.state.directionalShadow,Vt.spotLights.value=tt.state.spot,Vt.spotLightShadows.value=tt.state.spotShadow,Vt.rectAreaLights.value=tt.state.rectArea,Vt.ltc_1.value=tt.state.rectAreaLTC1,Vt.ltc_2.value=tt.state.rectAreaLTC2,Vt.pointLights.value=tt.state.point,Vt.pointLightShadows.value=tt.state.pointShadow,Vt.hemisphereLights.value=tt.state.hemi,Vt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Vt.sunShadowCascade.value=tt.state.sunShadowCascade,Vt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Vt.spotLightMatrix.value=tt.state.spotLightMatrix,Vt.spotLightMap.value=tt.state.spotLightMap,Vt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=Xh(C.state.lightProbeGridArray),Q.currentProgram=ue,Q.uniformsList=null,ue}function yp(E,X,nt,Q,tt){let Ft=Xt.get(E),Gt=Ft.currentProgram.id+","+Q+","+tt,Nt=Ft.programVariants.get(Gt);return Nt===void 0?(Nt=tr(E,X,nt),Ft.programVariants.set(Gt,Nt)):(Ft.currentProgram=Nt,Ft.uniformsList=null,Ft.outputColorSpace=Q,Ft.toneMapping=tt),Nt}function qh(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=Ws.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function $h(E,X){let nt=Xt.get(E);nt.outputColorSpace=X.outputColorSpace,nt.batching=X.batching,nt.batchingColor=X.batchingColor,nt.instancing=X.instancing,nt.instancingColor=X.instancingColor,nt.instancingMorph=X.instancingMorph,nt.skinning=X.skinning,nt.morphTargets=X.morphTargets,nt.morphNormals=X.morphNormals,nt.morphColors=X.morphColors,nt.morphTargetsCount=X.morphTargetsCount,nt.numClippingPlanes=X.numClippingPlanes,nt.numIntersection=X.numClipIntersection,nt.vertexAlphas=X.vertexAlphas,nt.vertexTangents=X.vertexTangents,nt.toneMapping=X.toneMapping}function Mp(E,X,nt,Q,tt){X.isScene!==!0&&(X=vt),$t.resetTextureUnits();let Ft=X.fog,Gt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?X.environment:null,Nt=G===null?D.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:fe.workingColorSpace,Ht=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,qt=L.get(Q.envMap||Gt,Ht),se=Q.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ue=!!nt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Vt=!!nt.morphAttributes.position,de=!!nt.morphAttributes.normal,Ne=!!nt.morphAttributes.color,Ae=Kn;Q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ae=D.toneMapping);let we=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Qe=we!==void 0?we.length:0,Wt=Xt.get(Q),ln=C.state.lights;if(ot===!0&&(Et===!0||E!==k)){let Ie=E===k&&Q.id===B;dt.setState(Q,E,Ie)}let xe=!1,ki=!1;Q.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==ln.state.version||tt.isBatchedMesh&&Wt.batching===!1||!tt.isBatchedMesh&&Wt.batching===!0||tt.isBatchedMesh&&Wt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Wt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Wt.instancing===!1||!tt.isInstancedMesh&&Wt.instancing===!0||tt.isSkinnedMesh&&Wt.skinning===!1||!tt.isSkinnedMesh&&Wt.skinning===!0||tt.isInstancedMesh&&Wt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Wt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Wt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Wt.instancingMorph===!1&&tt.morphTexture!==null||Wt.envMap!==qt||Q.fog===!0&&Wt.fog!==Ft||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==dt.numPlanes||Wt.numIntersection!==dt.numIntersection)||Wt.vertexAlphas!==se||Wt.vertexTangents!==ue||Wt.morphTargets!==Vt||Wt.morphNormals!==de||Wt.morphColors!==Ne||Wt.morphTargetsCount!==Qe||Wt.numLightProbeGrids!==Xh(C.state.lightProbeGridArray)?xe=!0:(Wt.outputColorSpace!==Nt||Wt.toneMapping!==Ae)&&(ki=!0):(xe=!0,Wt.__version=Q.version);let tn=Wt.currentProgram;(xe===!0||ki===!0)&&(tn=ki===!0?yp(Q,X,tt,Nt,Ae):tr(Q,X,tt),U&&Q.isNodeMaterial&&U.onUpdateProgram(Q,tn,Wt));let ma=!1,yi=!1,zi=!1,me=tn.getUniforms(),qe=Wt.uniforms;if(wt.useProgram(tn.program)&&(ma=!0,yi=!0,zi=!0),Q.id!==B&&(B=Q.id,yi=!0),ma||k!==E){wt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),me.setValue(F,"projectionMatrix",E.projectionMatrix),me.setValue(F,"viewMatrix",E.matrixWorldInverse);let Ve=me.map.cameraPosition;Ve!==void 0&&Ve.setValue(F,$.setFromMatrixPosition(E.matrixWorld)),ie.logarithmicDepthBuffer&&me.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&me.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),k!==E&&(k=E,yi=!0,zi=!0)}if(Wt.needsLights&&(ln.state.sunShadowMap.length>0&&me.setValue(F,"sunShadowMap",ln.state.sunShadowMap,$t),ln.state.directionalShadowMap.length>0&&me.setValue(F,"directionalShadowMap",ln.state.directionalShadowMap,$t),ln.state.spotShadowMap.length>0&&me.setValue(F,"spotShadowMap",ln.state.spotShadowMap,$t),ln.state.pointShadowMap.length>0&&me.setValue(F,"pointShadowMap",ln.state.pointShadowMap,$t)),tt.isSkinnedMesh){me.setOptional(F,tt,"bindMatrix"),me.setOptional(F,tt,"bindMatrixInverse");let Ie=tt.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),me.setValue(F,"boneTexture",Ie.boneTexture,$t))}tt.isBatchedMesh&&(me.setOptional(F,tt,"batchingTexture"),me.setValue(F,"batchingTexture",tt._matricesTexture,$t),me.setOptional(F,tt,"batchingIdTexture"),me.setValue(F,"batchingIdTexture",tt._indirectTexture,$t),me.setOptional(F,tt,"batchingColorTexture"),tt._colorsTexture!==null&&me.setValue(F,"batchingColorTexture",tt._colorsTexture,$t));let Dn=nt.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&mt.update(tt,nt,tn),(yi||Wt.receiveShadow!==tt.receiveShadow)&&(Wt.receiveShadow=tt.receiveShadow,me.setValue(F,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&X.environment!==null&&(qe.envMapIntensity.value=X.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=Fv()),yi){if(me.setValue(F,"toneMappingExposure",D.toneMappingExposure),Wt.needsLights&&Sp(qe,zi),Ft&&Q.fog===!0&&Pt.refreshFogUniforms(qe,Ft),Pt.refreshMaterialUniforms(qe,Q,Mt,yt,C.state.transmissionRenderTarget[E.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ie=v,Ve=0;for(let ni of C.state.lightProbeGridArray)ni.texture!==null&&(Ie.textures[Ve]=ni.texture,Ie.min[Ve]=ni.boundingBox.min,Ie.max[Ve]=ni.boundingBox.max,Ie.resolution[Ve]=ni.resolution,Ve++);for(let ni in Ie)Ie[ni].length=Ve;qe.probesSH.value=Ie.textures,qe.probesMin.value=Ie.min,qe.probesMax.value=Ie.max,qe.probesResolution.value=Ie.resolution}Ws.upload(F,qh(Wt),qe,$t)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ws.upload(F,qh(Wt),qe,$t),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&me.setValue(F,"center",tt.center),me.setValue(F,"modelViewMatrix",tt.modelViewMatrix),me.setValue(F,"normalMatrix",tt.normalMatrix),me.setValue(F,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let Ie=Q.uniformsGroups;for(let Ve=0,ni=Ie.length;Ve<ni;Ve++){let Zh=Ie[Ve];Yt.update(Zh,tn),Yt.bind(Zh,tn)}}return tn}function Sp(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.sunLights.needsUpdate=X,E.sunLightShadows.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function bp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,X,nt){let Q=Xt.get(E);Q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Xt.get(E.texture).__webglTexture=X,Xt.get(E.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:nt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,X){let nt=Xt.get(E);nt.__webglFramebuffer=X,nt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,nt=0){G=E,N=X,I=nt;let Q=null,tt=!1,Ft=!1;if(E){let Nt=Xt.get(E);if(Nt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(F.FRAMEBUFFER,Nt.__webglFramebuffer),z.copy(E.viewport),Y.copy(E.scissor),it=E.scissorTest,wt.viewport(z),wt.scissor(Y),wt.setScissorTest(it),B=-1;return}else if(Nt.__webglFramebuffer===void 0)$t.setupRenderTarget(E);else if(Nt.__hasExternalTextures)$t.rebindTextures(E,Xt.get(E.texture).__webglTexture,Xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let se=E.depthTexture;if(Nt.__boundDepthTexture!==se){if(se!==null&&Xt.has(se)&&(E.width!==se.image.width||E.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(E)}}let Ht=E.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Ft=!0);let qt=Xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[X])?Q=qt[X][nt]:Q=qt[X],tt=!0):E.samples>0&&$t.useMultisampledRTT(E)===!1?Q=Xt.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?Q=qt[nt]:Q=qt,z.copy(E.viewport),Y.copy(E.scissor),it=E.scissorTest}else z.copy(lt).multiplyScalar(Mt).floor(),Y.copy(pt).multiplyScalar(Mt).floor(),it=rt;if(nt!==0&&(Q=R),wt.bindFramebuffer(F.FRAMEBUFFER,Q)&&wt.drawBuffers(E,Q),wt.viewport(z),wt.scissor(Y),wt.setScissorTest(it),tt){let Nt=Xt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+X,Nt.__webglTexture,nt)}else if(Ft){let Nt=X;for(let Ht=0;Ht<E.textures.length;Ht++){let qt=Xt.get(E.textures[Ht]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ht,qt.__webglTexture,nt,Nt)}}else if(E!==null&&nt!==0){let Nt=Xt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nt.__webglTexture,nt)}B=-1};function Yh(E){let X=Xt.get(E);return(X.__readFormat!==E.format||X.__readType!==E.type)&&(X.__readFormat=E.format,X.__readType=E.type,X.__formatReadable=ie.textureFormatReadable(E.format),X.__typeReadable=ie.textureTypeReadable(E.type)),X}this.readRenderTargetPixels=function(E,X,nt,Q,tt,Ft,Gt,Nt=0){if(!(E&&E.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ht=Ht[Gt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){wt.bindFramebuffer(F.FRAMEBUFFER,Ht);try{let qt=E.textures[Nt],se=qt.format,ue=qt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Nt);let Vt=Yh(qt);if(Vt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-Q&&nt>=0&&nt<=E.height-tt&&F.readPixels(X,nt,Q,tt,Rt.convert(se),Rt.convert(ue),Ft)}finally{let qt=G!==null?Xt.get(G).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(E,X,nt,Q,tt,Ft,Gt,Nt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ht=Ht[Gt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(X>=0&&X<=E.width-Q&&nt>=0&&nt<=E.height-tt){wt.bindFramebuffer(F.FRAMEBUFFER,Ht);let qt=E.textures[Nt],se=qt.format,ue=qt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Nt);let Vt=Yh(qt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,de),F.bufferData(F.PIXEL_PACK_BUFFER,Ft.byteLength,F.STREAM_READ),F.readPixels(X,nt,Q,tt,Rt.convert(se),Rt.convert(ue),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ne=G!==null?Xt.get(G).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,Ne);let Ae=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await hd(F,Ae,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,de),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ft),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(de),F.deleteSync(Ae),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,X=null,nt=0){let Q=Math.pow(2,-nt),tt=Math.floor(E.image.width*Q),Ft=Math.floor(E.image.height*Q),Gt=X!==null?X.x:0,Nt=X!==null?X.y:0;$t.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,nt,0,0,Gt,Nt,tt,Ft),wt.unbindTexture()},this.copyTextureToTexture=function(E,X,nt=null,Q=null,tt=0,Ft=0){let Gt,Nt,Ht,qt,se,ue,Vt,de,Ne,Ae=E.isCompressedTexture?E.mipmaps[Ft]:E.image;if(nt!==null)Gt=nt.max.x-nt.min.x,Nt=nt.max.y-nt.min.y,Ht=nt.isBox3?nt.max.z-nt.min.z:1,qt=nt.min.x,se=nt.min.y,ue=nt.isBox3?nt.min.z:0;else{let me=Math.pow(2,-tt);Gt=Math.floor(Ae.width*me),Nt=Math.floor(Ae.height*me),E.isDataArrayTexture?Ht=Ae.depth:E.isData3DTexture?Ht=Math.floor(Ae.depth*me):Ht=1,qt=0,se=0,ue=0}Q!==null?(Vt=Q.x,de=Q.y,Ne=Q.z):(Vt=0,de=0,Ne=0);let we=Rt.convert(X.format),Qe=Rt.convert(X.type),Wt;X.isData3DTexture?($t.setTexture3D(X,0),Wt=F.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?($t.setTexture2DArray(X,0),Wt=F.TEXTURE_2D_ARRAY):($t.setTexture2D(X,0),Wt=F.TEXTURE_2D),wt.activeTexture(F.TEXTURE0),wt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,X.flipY),wt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),wt.pixelStorei(F.UNPACK_ALIGNMENT,X.unpackAlignment);let ln=wt.getParameter(F.UNPACK_ROW_LENGTH),xe=wt.getParameter(F.UNPACK_IMAGE_HEIGHT),ki=wt.getParameter(F.UNPACK_SKIP_PIXELS),tn=wt.getParameter(F.UNPACK_SKIP_ROWS),ma=wt.getParameter(F.UNPACK_SKIP_IMAGES);wt.pixelStorei(F.UNPACK_ROW_LENGTH,Ae.width),wt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ae.height),wt.pixelStorei(F.UNPACK_SKIP_PIXELS,qt),wt.pixelStorei(F.UNPACK_SKIP_ROWS,se),wt.pixelStorei(F.UNPACK_SKIP_IMAGES,ue);let yi=E.isDataArrayTexture||E.isData3DTexture,zi=X.isDataArrayTexture||X.isData3DTexture;if(E.isDepthTexture){let me=Xt.get(E),qe=Xt.get(X),Dn=Xt.get(me.__renderTarget),Ie=Xt.get(qe.__renderTarget);wt.bindFramebuffer(F.READ_FRAMEBUFFER,Dn.__webglFramebuffer),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ve=0;Ve<Ht;Ve++)yi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(E).__webglTexture,tt,ue+Ve),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(X).__webglTexture,Ft,Ne+Ve)),F.blitFramebuffer(qt,se,qt+Gt,se+Nt,Vt,de,Vt+Gt,de+Nt,F.DEPTH_BUFFER_BIT,F.NEAREST);wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(tt!==0||E.isRenderTargetTexture||Xt.has(E)){let me=Xt.get(E),qe=Xt.get(X);wt.bindFramebuffer(F.READ_FRAMEBUFFER,y),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let Dn=0;Dn<Ht;Dn++)yi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,me.__webglTexture,tt,ue+Dn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,me.__webglTexture,tt),zi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.__webglTexture,Ft,Ne+Dn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,qe.__webglTexture,Ft),tt!==0?F.blitFramebuffer(qt,se,qt+Gt,se+Nt,Vt,de,Vt+Gt,de+Nt,F.COLOR_BUFFER_BIT,F.NEAREST):zi?F.copyTexSubImage3D(Wt,Ft,Vt,de,Ne+Dn,qt,se,Gt,Nt):F.copyTexSubImage2D(Wt,Ft,Vt,de,qt,se,Gt,Nt);wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else zi?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Wt,Ft,Vt,de,Ne,Gt,Nt,Ht,we,Qe,Ae.data):X.isCompressedArrayTexture?F.compressedTexSubImage3D(Wt,Ft,Vt,de,Ne,Gt,Nt,Ht,we,Ae.data):F.texSubImage3D(Wt,Ft,Vt,de,Ne,Gt,Nt,Ht,we,Qe,Ae):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ft,Vt,de,Gt,Nt,we,Qe,Ae.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ft,Vt,de,Ae.width,Ae.height,we,Ae.data):F.texSubImage2D(F.TEXTURE_2D,Ft,Vt,de,Gt,Nt,we,Qe,Ae);wt.pixelStorei(F.UNPACK_ROW_LENGTH,ln),wt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe),wt.pixelStorei(F.UNPACK_SKIP_PIXELS,ki),wt.pixelStorei(F.UNPACK_SKIP_ROWS,tn),wt.pixelStorei(F.UNPACK_SKIP_IMAGES,ma),Ft===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&F.generateMipmap(Wt),wt.unbindTexture()},this.initRenderTarget=function(E){Xt.get(E).__webglFramebuffer===void 0&&$t.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?$t.setTextureCube(E,0):E.isData3DTexture?$t.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?$t.setTexture2DArray(E,0):$t.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){N=0,I=0,G=null,wt.reset(),It.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var ze={none:{en:"Empty",ko:"\uBE44\uC6C0",w:0,kw:0,crew:0,len:0,h:0},gun127:{en:"Main gun, 127 mm class",ko:"\uC8FC\uD3EC 127 mm\uAE09",w:38,kw:60,crew:4,len:9,h:2,kind:"gun",cal:127},gun76:{en:"Gun, 76 mm class",ko:"\uD568\uD3EC 76 mm\uAE09",w:8,kw:30,crew:3,len:6,h:1.6,kind:"gun",cal:76},gun57:{en:"Gun, 57 mm class",ko:"\uD568\uD3EC 57 mm\uAE09",w:7,kw:25,crew:2,len:5,h:1.4,kind:"gun",cal:57},gun40:{en:"Gun, 40 mm class",ko:"\uD568\uD3EC 40 mm\uAE09",w:3.5,kw:12,crew:2,len:4,h:1.1,kind:"gun",cal:40},rws30:{en:"Remote weapon station, 30 mm",ko:"\uC6D0\uACA9 \uBB34\uC7A5, 30 mm",w:1.5,kw:6,crew:1,len:2.5,h:.8,kind:"rws"},rws12:{en:"Remote weapon station, 12.7 mm",ko:"\uC6D0\uACA9 \uBB34\uC7A5, 12.7 mm",w:.4,kw:2,crew:0,len:1.5,h:.5,kind:"rws",small:!0},ciws:{en:"Close-in weapon system",ko:"\uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30",w:6,kw:40,crew:1,len:4,h:1.6,kind:"ciws"},ram:{en:"Short-range SAM launcher",ko:"\uB2E8\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C \uBC1C\uC0AC\uB300",w:6,kw:20,crew:1,len:4,h:1.5,kind:"sam"},vls16:{en:"Vertical launcher, 16 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 16\uC140",w:45,kw:40,crew:2,len:6,h:-1.5,kind:"vls",cells:16},vls32:{en:"Vertical launcher, 32 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 32\uC140",w:90,kw:70,crew:3,len:10,h:-1.5,kind:"vls",cells:32},vls64:{en:"Vertical launcher, 64 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 64\uC140",w:180,kw:120,crew:4,len:18,h:-1.5,kind:"vls",cells:64},ssm4:{en:"Anti-ship missiles, 4 canisters",ko:"\uB300\uD568 \uBBF8\uC0AC\uC77C 4\uBC1C",w:7,kw:8,crew:0,len:6,h:1.2,kind:"ssm",n:4},ssm8:{en:"Anti-ship missiles, 8 canisters",ko:"\uB300\uD568 \uBBF8\uC0AC\uC77C 8\uBC1C",w:14,kw:12,crew:1,len:7,h:1.2,kind:"ssm",n:8},radar2d:{en:"Rotating search radar",ko:"\uD68C\uC804\uC2DD \uD0D0\uC0C9 \uB808\uC774\uB354",w:4,kw:60,crew:2,len:0,h:1.2,kind:"radar"},aesa:{en:"Fixed 4-face AESA radar",ko:"\uACE0\uC815\uC2DD 4\uBA74 AESA \uB808\uC774\uB354",w:28,kw:650,crew:6,len:0,h:2.5,kind:"aesa"},navrad:{en:"Navigation radar only",ko:"\uD56D\uD574 \uB808\uC774\uB354\uB9CC",w:.4,kw:4,crew:0,len:0,h:.6,kind:"nav",small:!0},eoir:{en:"Electro-optical director",ko:"\uC804\uC790\uAD11\uD559 \uCD94\uC801 \uC7A5\uBE44",w:.6,kw:3,crew:1,len:1.5,h:.6,kind:"eoir",small:!0},sonarH:{en:"Hull-mounted sonar",ko:"\uC120\uCCB4 \uACE0\uC815 \uC18C\uB098",w:22,kw:110,crew:3,len:0,h:0,kind:"sonar"},sonarT:{en:"Towed array sonar",ko:"\uC608\uC778 \uC18C\uB098",w:26,kw:90,crew:3,len:6,h:.8,kind:"towed"},sonarHT:{en:"Hull + towed sonar",ko:"\uC120\uCCB4 + \uC608\uC778 \uC18C\uB098",w:48,kw:200,crew:5,len:6,h:.5,kind:"sonarboth"},heli:{en:"Helicopter deck + hangar",ko:"\uD5EC\uAE30 \uAC11\uD310 + \uACA9\uB0A9\uACE0",w:130,kw:80,crew:18,len:34,h:3,kind:"heli"},helideck:{en:"Helicopter deck only",ko:"\uD5EC\uAE30 \uAC11\uD310\uB9CC",w:40,kw:20,crew:4,len:20,h:.5,kind:"helideck"},uav:{en:"UAV deck + small hangar",ko:"\uBB34\uC778\uAE30 \uAC11\uD310 + \uC18C\uD615 \uACA9\uB0A9\uACE0",w:25,kw:25,crew:4,len:14,h:1.8,kind:"uav"},rhib:{en:"Boats (RHIB) \xD72",ko:"\uACE0\uC18D \uB2E8\uC815 \xD72",w:7,kw:10,crew:0,len:9,h:2,kind:"rhib"},tt3:{en:"Torpedo tubes \xD72 triple",ko:"\uC5B4\uB8B0 \uBC1C\uC0AC\uAD00 3\uC5F0\uC7A5 \xD72",w:5,kw:6,crew:1,len:3,h:.8,kind:"tt"},decoy:{en:"Decoy launchers \xD74",ko:"\uAE30\uB9CC\uCCB4 \uBC1C\uC0AC\uB300 \xD74",w:2,kw:3,crew:0,len:2,h:.5,kind:"decoy"},bay:{en:"Mission bay (2 containers)",ko:"\uC784\uBB34 \uBAA8\uB4C8 \uACF5\uAC04 (\uCEE8\uD14C\uC774\uB108 2\uAC1C)",w:40,kw:50,crew:4,len:14,h:1.3,kind:"bay"}},is=[{id:"A",en:"Fore deck (A)",ko:"\uC55E\uAC11\uD310 (A)",opts:["none","gun127","gun76","gun57","gun40","rws30","rws12","ram","vls16","vls32"]},{id:"B",en:"Raised deck before bridge (B)",ko:"\uD568\uAD50 \uC55E \uC0C1\uAC11\uD310 (B)",opts:["none","vls16","vls32","vls64","ciws","ram","gun40","rws30","ssm4","ssm8"]},{id:"BR",en:"Bridge roof",ko:"\uD568\uAD50 \uC9C0\uBD95",opts:["none","eoir","ciws","rws30","rws12"]},{id:"M",en:"Mast",ko:"\uB9C8\uC2A4\uD2B8",opts:["navrad","radar2d","aesa"]},{id:"M1",en:"Midships, forward",ko:"\uC911\uC559\uBD80 \uC55E",opts:["none","ssm4","ssm8","vls16","vls32","ciws","ram","bay"]},{id:"M2",en:"Midships, aft",ko:"\uC911\uC559\uBD80 \uB4A4",opts:["none","ssm4","ssm8","vls16","vls32","ram","bay"]},{id:"SD",en:"Ship sides",ko:"\uC120\uCE21",opts:["none","rhib","tt3","decoy"],multi:!0},{id:"H",en:"Hangar roof",ko:"\uACA9\uB0A9\uACE0 \uC9C0\uBD95",opts:["none","ciws","ram","gun40","rws30"]},{id:"AF",en:"Aft deck",ko:"\uB4B7\uAC11\uD310",opts:["none","heli","helideck","uav","bay","gun76","gun57","rws30","vls16"]},{id:"SN",en:"Sonar",ko:"\uC18C\uB098",opts:["none","sonarH","sonarT","sonarHT"]}],$s={codad:{en:"Diesel (CODAD)",ko:"\uB514\uC824 (CODAD)",tPerMW:14,sfc:205,eta:.62},codag:{en:"Diesel + gas turbine (CODAG)",ko:"\uB514\uC824 + \uAC00\uC2A4\uD130\uBE48 (CODAG)",tPerMW:9,sfc:215,eta:.62},cogag:{en:"Gas turbines (COGAG)",ko:"\uAC00\uC2A4\uD130\uBE48 (COGAG)",tPerMW:7,sfc:260,eta:.62},iep:{en:"Integrated electric",ko:"\uD1B5\uD569 \uC804\uAE30 \uCD94\uC9C4",tPerMW:13,sfc:210,eta:.6},jet:{en:"Diesel + waterjets",ko:"\uB514\uC824 + \uC6CC\uD130\uC81C\uD2B8",tPerMW:10,sfc:210,eta:.62}},Qd={mono:{en:"Monohull",ko:"\uB2E8\uB3D9\uC120"},cat:{en:"Catamaran",ko:"\uC30D\uB3D9\uC120"},tri:{en:"Trimaran",ko:"\uC0BC\uB3D9\uC120"}},_h={haze:{en:"Haze grey",ko:"\uD5E4\uC774\uC988 \uADF8\uB808\uC774",hull:"#8e979f",deck:"#5b636b"},dark:{en:"Dark grey",ko:"\uB2E4\uD06C \uADF8\uB808\uC774",hull:"#5f676e",deck:"#3d4349"},blue:{en:"Blue grey",ko:"\uBE14\uB8E8 \uADF8\uB808\uC774",hull:"#71808f",deck:"#4a5561"},light:{en:"Light grey",ko:"\uB77C\uC774\uD2B8 \uADF8\uB808\uC774",hull:"#b5bcc2",deck:"#6b737a"},black:{en:"Stealth black",ko:"\uC2A4\uD154\uC2A4 \uBE14\uB799",hull:"#2f3439",deck:"#25292d"}},ss={usv:{en:"Unmanned surface vessel",ko:"\uBB34\uC778 \uC218\uC0C1\uC815",hull:"mono",L:16,B:4.4,D:2.3,vmax:35,vcr:15,range:600,prop:"jet",crewless:!0,paint:"dark",eq:{A:"rws12",BR:"eoir",M:"navrad",SD:[]}},patrol:{en:"Coastal patrol boat",ko:"\uC5F0\uC548 \uACBD\uBE44\uC815",hull:"mono",L:45,B:8,D:4.6,vmax:30,vcr:15,range:1500,prop:"jet",paint:"haze",eq:{A:"gun40",BR:"eoir",M:"radar2d",M2:"rws12",SD:["rhib"]}},corvette:{en:"Corvette",ko:"\uCD08\uACC4\uD568",hull:"mono",L:90,B:12,D:7.4,vmax:28,vcr:15,range:4e3,prop:"codad",paint:"haze",eq:{A:"gun76",B:"ram",BR:"eoir",M:"radar2d",M1:"ssm8",SD:["rhib","tt3","decoy"],AF:"uav",SN:"sonarH"}},frigate:{en:"Frigate",ko:"\uD638\uC704\uD568",hull:"mono",L:130,B:16,D:10,vmax:28,vcr:16,range:4500,prop:"codag",paint:"haze",eq:{A:"gun127",B:"vls16",BR:"eoir",M:"aesa",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}},destroyer:{en:"Destroyer",ko:"\uAD6C\uCD95\uD568",hull:"mono",L:165,B:20,D:12.5,vmax:30,vcr:18,range:6e3,prop:"cogag",paint:"blue",eq:{A:"gun127",B:"vls64",BR:"ciws",M:"aesa",M1:"ssm8",M2:"vls32",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}},trimaran:{en:"Littoral trimaran",ko:"\uC5F0\uC548 \uC804\uD22C \uC0BC\uB3D9\uC120",hull:"tri",L:120,B:30,D:9,vmax:40,vcr:18,range:3500,prop:"jet",paint:"light",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"bay",H:"ram",AF:"heli",SD:["rhib","decoy"]}},cat:{en:"Fast attack catamaran",ko:"\uACE0\uC18D \uC30D\uB3D9 \uBBF8\uC0AC\uC77C\uC815",hull:"cat",L:40,B:12,D:4.5,vmax:38,vcr:18,range:1200,prop:"jet",paint:"black",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"ssm4",SD:["decoy"]}}};var Ke=[.1,.22,.36,.5,.64,.78,.9],_l=Ke.length,Rn=(n,t,e)=>Math.max(t,Math.min(e,n)),Ov=.42,Bv=.96,Pn={Cp:[.52,.74],Cm:[.62,.94],lcb:[-6,2],cwp:[0,.86],wT:[.3,.98],tT:[0,.6],iE:[0,30],rake:[0,2.5],sheer:[0,.5],flare:[0,.6],fore:[.04,.3],bump:[-.7,1.5]};function vl(n,t){let e={Cp:.62,Cm:.8,lcb:-2,cwp:0,iE:0,wT:.72,tT:.22,rake:.9,sheer:.16,flare:.22,fore:.12};return t<50&&(e={...e,Cp:.66,Cm:.76,lcb:-4,wT:.84,tT:.42,rake:.7,sheer:.12,flare:.15,fore:.16}),n==="cat"&&(e={...e,Cp:.64,Cm:.74,lcb:-3,wT:.7,tT:.36}),n==="tri"&&(e={...e,Cp:.6,Cm:.76,lcb:-2.5,wT:.62,tT:.28,rake:.4}),e.sac=new Array(_l).fill(0),e.wl=new Array(_l).fill(0),e.lock=!0,e}function nf(n){let t=[[.18,.54],[.25,.56],[.3,.59],[.35,.615],[.4,.635],[.45,.645],[.5,.65],[.8,.65]],e=t[t.length-1][1];for(let s=1;s<t.length;s++)if(n<=t[s][0]){let[r,a]=t[s-1],[o,c]=t[s];e=a+(c-a)*Rn((n-r)/(o-r),0,1);break}let i=Rn(-(n-.2)*12,-5,.5);return{Cp:Math.round(e*1e3)/1e3,lcb:Math.round(i*10)/10}}var kv=1;function zv(n,t,e,i,s,r,a){let o=i*s*n*t*e,c=n*(1-i+.06*i*a/(4*i-1)),l=Math.exp(-Math.pow(n/t,.80856)*Math.pow(1-r,.30484)*Math.pow(Math.max(.01,1-i-.0225*a),.6367)*Math.pow(c/t,.34574)*Math.pow(100*o/(n*n*n),.16302));return Rn(1+89*l,4,30)}var Hv=n=>Rn((n-.62)*2.2,0,.26),Qr=(n,t)=>n<=0?1:n>=1?0:Math.pow(Math.cos(Math.PI/2*n),2*t),Gv=.14;function ta(n){return!n||!n.some(t=>t)?null:t=>{let e=0;for(let i=0;i<_l;i++)if(n[i]){let s=(t-Ke[i])/Gv;e+=n[i]*Math.exp(-s*s)}return e*(1-Math.exp(-((t/.07)**2)))}}var gl=.03,Vv=n=>n<=1-gl?n:n>=1+gl?1:n-(n-(1-gl))**2/(4*gl),Wv=(n,t,e)=>(n>e-.03&&(n=n>=e+.03?e:n-(n-(e-.03))**2/(4*.03)),n<t+.03&&(n=n<=t-.03?t:n+(t+.03-n)**2/(4*.03)),n),Ys=.5,xl=.8,sf=n=>n<=0?0:n>=1?1:n*n*(3-2*n),tf=(n,t)=>1-Math.pow(1-n,t/(1-t)),ef=(n,t)=>{if(t>=.5){let e=(t-.5)*6;return e*n*(2-n)+(1-e)*n}return Math.pow(n,1/t-1)},Xv=n=>n>=.5?1-(n-.5)*6:1/n-1;function xh(n,t){if(n<=0)return 0;if(n>=1)return 1;if(t>=xl)return tf(n,t);if(t<=Ys)return ef(n,t);let e=sf((t-Ys)/(xl-Ys));return e*tf(n,t)+(1-e)*ef(n,t)}function qv(n){if(n>=xl)return 0;let t=Xv(n);return n<=Ys?t:(1-sf((n-Ys)/(xl-Ys)))*t}function $v(n){let t=n.F,e=n.L,i=n.D,s=Rn(n.Td,.05*i,.95*i),r=t.sheer,a=t.rake,o=i*(1+r),c=Math.max(.6*e,e-a*(o-s)),l=c,h=t.Cm,u=Hv(t.Cp),d=.5-u/2,f=.5+u/2,p=Math.min(.5,u+.1),_=.5-p/2,g=.5+p/2,m=t.wT,S=t.tT,T=Rn(S*m,0,.9),v=t.sac||[],w=t.wl||[],C=1-a*s/l,x=Math.min(1-t.fore,C-.02),b=x-2*C+1,O=2*(C-x),D=q=>{if(q<=x)return 1;if(q>=1)return 0;let j;return Math.abs(b)<1e-9?j=(q-x)/O:j=(-O+Math.sqrt(Math.max(0,O*O-4*b*(x-q))))/(2*b),1-j*j},P=null,U=null,R=(q,j,lt)=>q>=d&&q<=f?1:q>f?Qr((q-f)/(1-f),j):T+(1-T)*Qr((d-q)/d,lt),y=t.iE>0?t.iE:zv(l,n.b,s,t.Cp,h,t.cwp>0?t.cwp:.74,t.lcb),A=Rn(Math.tan(y*Math.PI/180)*(1-g)*l/(n.b/2*(Math.PI/2)),0,1),N=(q,j,lt)=>{if(q>=_&&q<=g)return 1;if(q>g){let pt=(q-g)/(1-g);return(1-A)*Qr(pt,Math.max(.5,j))+A*Qr(pt,.5)}return m+(1-m)*Qr((_-q)/_,lt)};function I(q,j){let lt=Math.max(0,N(q,j.qf,j.qa)*(U?1+U(q):1)/(j.nW||1)),pt=Math.max(0,R(q,j.pf,j.pa)*(P?1+P(q):1)/(j.nA||1));if(lt<1e-5||pt<1e-6)return{a:0,w:lt,t:q>.5?D(q):0,sg:.5};let rt;if(q<=.5?rt=Vv(pt/lt):rt=D(q),rt<1e-5)return{a:0,w:lt,t:rt,sg:.5};let J=Wv(pt*h/(lt*rt),Ov,Bv);return{a:J*lt*rt/h,w:lt,t:rt,sg:J}}let G=160;function B(q){let j=0,lt=0,pt=0;for(let rt=0;rt<=G;rt++){let J=rt/G,gt=rt===0||rt===G?1:rt%2?4:2,ot=I(J,q);j+=gt*ot.a,lt+=gt*ot.a*J,pt+=gt*ot.w}return j/=3*G,lt/=3*G,pt/=3*G,{Cp:j,lcb:(lt/Math.max(1e-9,j)-.5)*100,Cwp:pt}}let k={Cp:t.Cp,lcb:t.lcb,Cwp:t.cwp>0?t.cwp:null},z=q=>{if(q.nA=1,q.nW=1,!P&&!U)return q;let j=0,lt=0;for(let pt=0;pt<=120;pt++){let rt=pt/120;P&&(j=Math.max(j,R(rt,q.pf,q.pa)*(1+P(rt)))),U&&(lt=Math.max(lt,N(rt,q.qf,q.qa)*(1+U(rt))))}return q.nA=Math.max(1,j),q.nW=Math.max(1,lt),q},Y=q=>{let j={pf:q?q.pf:1,pa:q?q.pa:1,k:q?q.k:.6};j.qf=j.k*j.pf,j.qa=j.k*j.pa;let lt=(rt,J,gt)=>{let ot=z({pf:rt,pa:J,k:gt,qf:gt*rt,qa:gt*J});return Object.assign(ot,B(ot))},pt=()=>{if(k.Cwp==null){j.k=kv;return}let rt=Math.log(.05),J=Math.log(4);for(let gt=0;gt<28;gt++){let ot=(rt+J)/2;lt(j.pf,j.pa,Math.exp(ot)).Cwp>k.Cwp?rt=ot:J=ot}j.k=Math.exp((rt+J)/2)};for(let rt=0;rt<5;rt++){pt();let J=[Math.log(j.pf),Math.log(j.pa)];for(let gt=0;gt<12;gt++){let ot=lt(Math.exp(J[0]),Math.exp(J[1]),j.k),Et=[ot.Cp-k.Cp,(ot.lcb-k.lcb)/100];if(Math.abs(Et[0])<2e-5&&Math.abs(Et[1])<2e-5)break;let St=.001,$=lt(Math.exp(J[0]+St),Math.exp(J[1]),j.k),K=lt(Math.exp(J[0]),Math.exp(J[1]+St),j.k),vt=[[($.Cp-ot.Cp)/St,(K.Cp-ot.Cp)/St],[($.lcb-ot.lcb)/100/St,(K.lcb-ot.lcb)/100/St]],ut=vt[0][0]*vt[1][1]-vt[0][1]*vt[1][0];if(Math.abs(ut)<1e-12)break;let Ot=(vt[1][1]*Et[0]-vt[0][1]*Et[1])/ut,F=(-vt[1][0]*Et[0]+vt[0][0]*Et[1])/ut,re=Math.max(Math.abs(Ot),Math.abs(F));re>.6&&(Ot*=.6/re,F*=.6/re),J=[Rn(J[0]-Ot,Math.log(.25),Math.log(6)),Rn(J[1]-F,Math.log(.25),Math.log(6))]}j.pf=Math.exp(J[0]),j.pa=Math.exp(J[1])}return pt(),j.qf=j.k*j.pf,j.qa=j.k*j.pa,z(j)},it=Y(),W=v.some(q=>q),et=w.some(q=>q),ht=null,yt=null;if(W||et)if(t.lock===!1)P=W?ta(v):null,U=et?ta(w):null,it=z(it);else{let q=(rt,J)=>{let gt=rt.some(ot=>ot)?ta(rt):null;return ot=>{let Et=Math.sin(2*Math.PI*ot);return(gt?gt(ot):0)+J[0]*Et*Et+(J[1]||0)*Et*Math.abs(Et)}},j=(rt,J,gt)=>{let ot=new Array(rt).fill(0);for(let Et=0;Et<10;Et++){J(ot);let St=gt();if(St.every(ut=>Math.abs(ut)<1e-6))break;let $=St.map(()=>new Array(rt).fill(0)),K=.01;for(let ut=0;ut<rt;ut++){let Ot=ot.slice();Ot[ut]+=K,J(Ot),gt().forEach((F,re)=>{$[re][ut]=(F-St[re])/K})}let vt;if(rt===1)vt=[St[0]/($[0][0]||1e-12)];else{let ut=$[0][0]*$[1][1]-$[0][1]*$[1][0]||1e-12;vt=[($[1][1]*St[0]-$[0][1]*St[1])/ut,(-$[1][0]*St[0]+$[0][0]*St[1])/ut]}for(let ut=0;ut<rt;ut++)ot[ut]=Rn(ot[ut]-vt[ut],-.8,.8)}return J(ot),ot},lt=W?v:new Array(_l).fill(0);et&&(k.Cwp!=null?yt=j(1,rt=>{U=q(w,rt),it=z(it)},()=>[B(it).Cwp-k.Cwp]):(U=ta(w),it=z(it))),P=W?ta(v):null,ht=j(2,rt=>{P=q(lt,rt),it=z(it)},()=>{let rt=B(it);return[rt.Cp-k.Cp,(rt.lcb-k.lcb)/100]});let pt=B(it);(Math.abs(pt.Cp-k.Cp)>2e-5||Math.abs(pt.lcb-k.lcb)>.002||k.Cwp!=null&&Math.abs(pt.Cwp-k.Cwp)>2e-5)&&(it=Y(it))}let Mt=B(it);return{iE:y,beta:A,L:e,D:i,Td:s,xs:c,Lwl:l,Cm:h,rake:a,sheer:r,Dbow:o,uff:x,uc:C,aT:T,wT:m,tT:S,S:it,got:Mt,tgt:k,compA:ht,compW:yt,station:q=>I(q,it),tF:D,flare:t.flare}}function yl(n){let t=Object.assign({x0:0,y0:0,z0:0},n),e=$v({L:t.L,b:t.b,D:t.D,Td:t.Td,F:t.F}),i=t.L,s=t.D,r=t.b/2,a=e.Td,o=e.xs,c=e.rake,l=Rn(1-1.2*e.flare,.25,1),h=321,u=i/(h-1),d=new Float64Array(h),f=new Float64Array(h),p=new Float64Array(h),_=new Float64Array(h),g=new Float64Array(h),m=P=>e.station(P).w,S=(P,U,R)=>(P+U+Math.sqrt((P-U)*(P-U)+R*R))/2;for(let P=0;P<h;P++){let U=P*u;if(U<=o){let N=e.station(U/o);f[P]=r*N.w,d[P]=a*(1-N.t),p[P]=N.sg}else f[P]=0,d[P]=c>1e-6?a+(U-o)/c:1e9,p[P]=.5;let R=U/i,y=r*Math.pow(Math.max(0,m(Math.min(1,R*1))),l),A=.02*r*Math.min(1,5*(1-Math.max(y,f[P])/r))+1e-9;_[P]=Math.min(r,S(y,f[P],A)),g[P]=s*(1+e.sheer*Math.pow(Math.max(0,(R-.5)/.5),2))}let T=(P,U)=>{let R=Rn(U/u,0,h-1),y=Math.min(h-2,Math.floor(R)),A=R-y;return P[y]+(P[y+1]-P[y])*A},v=P=>s*(1+e.sheer*Math.pow(Math.max(0,(P-.5)/.5),2)),w=P=>{if(P>=a)return Math.min(i,o+c*(P-a));let U=Math.sqrt(Math.max(0,P/a));return o*((1-U)*(1-U)*e.uff+2*U*(1-U)*e.uc+U*U)};function C(P,U){if(P<0||P>i)return 0;let R=T(d,P);if(U<R)return 0;let y=T(g,P);if(U>y+1e-9||P>o&&P>w(U)+1e-9)return 0;let A=T(f,P);if(U<=a){if(A<=0)return 0;let ht=a-R;return ht<=1e-9?A:A*xh((U-R)/ht,T(p,P))}let N=Math.max(a,R),I=T(_,P),G=y-N;if(G<=1e-9)return A;let B=a-R,k=U-N,z=A>0&&B>1e-9?A*qv(T(p,P))/B:0,Y=1.2*Math.max(0,I-A)/G,it=.15*Y+1e-6;z=(z+Y-Math.sqrt((z-Y)*(z-Y)+it*it))/2;let W=k/G,et=1-W;return A+(I-A)*W*W+z*G*W*et*et*et*et}let x=P=>Math.min(T(d,P*i),v(P)),b=Math.atan(r*m(.98)/(.02*o))*180/Math.PI,O={iEset:e.iE,beta:e.beta,Td:a,Lwl:o,xs:o,target:e.tgt,got:e.got,Cm:e.Cm,iE:b,aT:e.aT,solver:e.S,uff:e.uff};return Object.assign(t,{hb:C,deckH:v,keel:x,stemX:w,lwlAt:P=>{let U=0;if(P<T(d,0)){let R=0,y=o*.5;for(let A=0;A<30;A++){let N=(R+y)/2;T(d,N)>P?R=N:y=N}U=y}return[U,w(P)]},form:O,curves:{station:e.station,xs:o}})}var rs=[0,.15,.3,.45,.6,.75,.9],Yv=["rake","cut","sheer","flare","qAft","qMid","qFwd"];function Zv(n,t){let e=n.length,i=[],s=new Array(e);for(let r=0;r<e-1;r++)i.push((t[r+1]-t[r])/(n[r+1]-n[r]));s[0]=i[0],s[e-1]=i[e-2];for(let r=1;r<e-1;r++)s[r]=i[r-1]*i[r]<=0?0:(i[r-1]+i[r])/2;for(let r=0;r<e-1;r++){if(i[r]===0){s[r]=s[r+1]=0;continue}let a=s[r]/i[r],o=s[r+1]/i[r],c=a*a+o*o;if(c>9){let l=3/Math.sqrt(c);s[r]=l*a*i[r],s[r+1]=l*o*i[r]}}return r=>{if(r<=n[0])return t[0];if(r>=n[e-1])return t[e-1];let a=0;for(;r>n[a+1];)a++;let o=n[a+1]-n[a],c=(r-n[a])/o,l=c*c,h=l*c;return(2*h-3*l+1)*t[a]+(h-2*l+c)*o*s[a]+(-2*h+3*l)*t[a+1]+(h-l)*o*s[a+1]}}function Jv(n){return rs.map(t=>t<.4?n+(1-n)*Math.sin(Math.PI/2*(t/.4)):t<.56?1:Math.pow(Math.cos(Math.PI/2*((t-.56)/.44)),.95))}function mi(n){let t=Object.assign({x0:0,y0:0,z0:0,tw:.78,rake:.9,sheer:.16,flare:.22,qMid:6,qFwd:1.3,qAft:3,cut:.45},n),e=t.D,i=t.L,s=t.b/2,r=u=>e*(1+t.sheer*Math.pow(Math.max(0,(u-.5)/.5),2)),a=u=>u<.14?e*.4*t.cut*Math.pow(1-u/.14,1.6):0,o=r(1),c=Array.isArray(t.plan)&&t.plan.length===rs.length?Zv([...rs,1],[...t.plan.map(u=>Math.min(1,Math.max(0,u))),0]):null,l=u=>i-t.rake*o*Math.max(0,1-u/o);function h(u,d){if(u<0||u>i)return 0;let f=u/i,p=a(f),_=r(f);if(d<p||d>_+1e-9)return 0;let g=l(d);if(u>g)return 0;let m=u/g,S=a(0),T=t.tw*Math.sqrt(Math.min(1,Math.max(0,(d-S)/(.35*e)))),v;c?v=Math.max(0,c(m)-(t.tw-T)*Math.max(0,1-m/.4)):m<.4?v=T+(1-T)*Math.sin(Math.PI/2*(m/.4)):m<.56?v=1:v=Math.pow(Math.cos(Math.PI/2*((m-.56)/.44)),.95);let w=Math.min(1,Math.max(0,(d-p)/(_-p))),C=f>.5?t.qMid+(t.qFwd-t.qMid)*Math.min(1,(f-.5)/.4):t.qAft+(t.qMid-t.qAft)*Math.min(1,f/.45),x=1-Math.pow(1-w,C),b=Math.max(0,(f-.45)/.55);return x*=1+t.flare*b*Math.max(0,w-.45),Math.max(0,s*v*x)}return Object.assign(t,{hb:h,deckH:r,keel:a,stemX:l})}function af(n,t){let e=Object.assign({tw:.78,rake:.9,sheer:.16,flare:.22,qMid:6,qFwd:1.3,qAft:3,cut:.45},t<50?{tw:.9,rake:.7,sheer:.12,flare:.15,qMid:4,qFwd:1.5,qAft:2.2,cut:.2}:{},n==="cat"?{qMid:3,qAft:2,tw:.75}:n==="tri"?{qMid:3.2,qAft:2.2,tw:.7,rake:.4}:{});return{plan:Jv(e.tw),rake:e.rake,cut:e.cut,sheer:e.sheer,flare:e.flare,qAft:e.qAft,qMid:e.qMid,qFwd:e.qFwd}}function Ui(n,t,e,i,s,r){if(r&&r.F){let l=h=>yl({L:t,D:i,Td:r.Td,F:r.F,...h});if(n==="cat"){let h=e*.3,u=e/2-h/2;return[l({b:h,y0:-u}),l({b:h,y0:u})]}if(n==="tri"){let h=Ui(n,t,e,i);return h[0]=l({b:Math.min(e*.4,t/8)}),h}return[l({b:e})]}let o=t<50?{tw:.9,rake:.7,sheer:.12,flare:.15,qMid:4,qFwd:1.5,qAft:2.2,cut:.2}:{},c=s&&Array.isArray(s.plan)?Object.assign({plan:s.plan,tw:s.plan[0]},...Yv.filter(l=>isFinite(s[l])).map(l=>({[l]:+s[l]}))):{};if(s&&Array.isArray(s.plan)){if(n==="cat"){let l=e*.3,h=e/2-l/2;return[-1,1].map(u=>mi({...o,L:t,b:l,D:i,y0:u*h,qMid:3,qAft:2,tw:.75,...c}))}if(n==="tri"){let l=Ui(n,t,e,i);return l[0]=mi({...o,L:t,b:Math.min(e*.4,t/8),D:i,qMid:3.2,qAft:2.2,tw:.7,rake:.4,...c}),l}return[mi({...o,L:t,b:e,D:i,...c})]}if(n==="cat"){let l=e*.3,h=e/2-l/2;return[mi({...o,L:t,b:l,D:i,y0:-h,qMid:3,qAft:2,tw:.75}),mi({...o,L:t,b:l,D:i,y0:h,qMid:3,qAft:2,tw:.75})]}if(n==="tri"){let l=Math.min(e*.4,t/8),h=t*.38,u=Math.max(1,e*.07),d=e/2-u/2,f=i*.62,p=i-f;return[mi({...o,L:t,b:l,D:i,qMid:3.2,qAft:2.2,tw:.7,rake:.4}),mi({L:h,b:u,D:f,x0:t*.06,y0:-d,z0:p,qMid:2,qFwd:1.2,qAft:1.6,tw:.6,sheer:.05,flare:0,rake:.6,cut:0}),mi({L:h,b:u,D:f,x0:t*.06,y0:d,z0:p,qMid:2,qFwd:1.2,qAft:1.6,tw:.6,sheer:.05,flare:0,rake:.6,cut:0})]}return[mi({...o,L:t,b:e,D:i})]}function vh(n,t,e=70,i=36){let s=0,r=0,a=0,o=0,c=0,l=0,h=0,u=0,d=0,f=1e9,p=-1e9;for(let S of n){let T=e,v=i,w=S.L/T,C=t-S.z0;if(C<=0)continue;let x=0,b=0,O=0,D=0,P=1e9,U=-1e9,R=0;for(let y=0;y<T;y++){let A=(y+.5)*w,N=C/v,I=0,G=0,B=0,k=null,z=0;for(let it=0;it<=v;it++){let W=Math.min(C,it*N),et=S.hb(A,W);if(it<v){let ht=(it+.5)*N,yt=S.hb(A,ht);I+=2*yt*N,G+=2*yt*N*ht}k!==null&&(et>0||k>0)&&(B+=2*Math.hypot(et-k,W-z)),k===null&&et>0&&(B+=2*et),k=et,z=W}s+=I*w,r+=(G+I*S.z0)*w,a+=I*w*(S.x0+A),h+=B*w;let Y=S.hb(A,Math.min(C,S.deckH(A/S.L))*.999);Y>0&&(P=Math.min(P,A),U=Math.max(U,A),R=Math.max(R,2*Y)),x+=2*Y*w,b+=2*Y*w*(S.x0+A),O+=(2/3*Math.pow(Y,3)+2*Y*S.y0*S.y0)*w,D+=2*Y*w*Math.pow(S.x0+A,2)}if(o+=x,c+=O,l+=D,a+=0,S.lwlAt){let[y,A]=S.lwlAt(C);u=Math.max(u,A-y),f=Math.min(f,S.x0+y),p=Math.max(p,S.x0+A)}else U>P&&(u=Math.max(u,U-P+w),f=Math.min(f,S.x0+P),p=Math.max(p,S.x0+U));d+=R,a+=0,S._mxw=b}if(s<=0)return{V:0,disp:0};let _=r/s,g=c/s,m=a/s;return{V:s,disp:s*1.025,KB:_,BM:g,LCB:m,Awp:o,S:h*1.02,Lwl:u,Bwl:d,T:t,xa:f}}function rf(n,t,e){return n<t-.02?e.anti:n<t+.35?e.boot:e.hull}function of(n,t,e,i){let s=new ee,r=new te(e.hull),a=new te("#1d2024"),o=new te("#6e2a22"),c={hull:r,boot:a,anti:o};for(let l of n){let d=[],f=[],p=[],_=y=>{let A=y/96,N=A*l.L,I=l.keel(A),G=l.deckH(A),B=[];for(let k=0;k<=30;k++){let z=k/30,Y=I+(G-I)*z;B.push([N,l.hb(N,Math.min(G,Y)),Y])}return B},g=[];for(let y=0;y<=96;y++)g.push(_(y));let m=31*2;g.forEach(y=>{for(let A of[1,-1])for(let[N,I,G]of y){d.push(l.x0+N,l.z0+G,l.y0+A*I);let B=rf(l.z0+G,t,c);f.push(B.r,B.g,B.b)}});for(let y=0;y<96;y++)for(let A=0;A<2;A++)for(let N=0;N<30;N++){let I=y*m+A*31+N,G=I+m,B=I+1,k=G+1;A===0?p.push(I,G,B,G,k,B):p.push(I,B,G,G,B,k)}let S=new Fe;S.setAttribute("position",new _e(d,3)),S.setAttribute("color",new _e(f,3)),S.setIndex(p),S.computeVertexNormals();let T=new Te(S,i.hull);T.castShadow=!0,T.receiveShadow=!0,s.add(T);let v=g[0],w=[],C=[],x=[];v.forEach(([y,A,N])=>{for(let I of[1,-1]){w.push(l.x0,l.z0+N,l.y0+I*A);let G=rf(l.z0+N,t,c);C.push(G.r,G.g,G.b)}});for(let y=0;y<30;y++){let A=y*2,N=A+1,I=A+2,G=A+3;x.push(A,I,N,N,I,G)}let b=new Fe;b.setAttribute("position",new _e(w,3)),b.setAttribute("color",new _e(C,3)),b.setIndex(x),b.computeVertexNormals();let O=new Te(b,i.hull);O.castShadow=!0,s.add(O);let D=[],P=[];g.forEach(y=>{let[A,N,I]=y[30];D.push(l.x0+A,l.z0+I,l.y0+N,l.x0+A,l.z0+I,l.y0-N)});for(let y=0;y<96;y++){let A=y*2;P.push(A,A+2,A+1,A+1,A+2,A+3)}let U=new Fe;U.setAttribute("position",new _e(D,3)),U.setIndex(P),U.computeVertexNormals();let R=new Te(U,i.deck);R.receiveShadow=!0,R.castShadow=!0,s.add(R)}return s}function yh(n,t,e=44,i=70,s=36){let r=[];for(let a=1;a<=e;a++)r.push(vh(n,t*a/e,i,s));return r}function Mh(n,t){if(t<=n[0].disp)return{...n[0]};for(let e=1;e<n.length;e++){let i=n[e-1],s=n[e];if(s.disp>=t){let r=(t-i.disp)/Math.max(1e-9,s.disp-i.disp),a={};for(let o in s)a[o]=typeof s[o]=="number"?i[o]+(s[o]-i[o])*r:s[o];return a}}return{...n[n.length-1],sunk:!0}}var Ml=1025,Kv=119e-8,Sh=9.81,jv=n=>.075/Math.pow(Math.log10(n)-2,2);function lf(n,t,e,i=24){let s=e-n.z0;if(s<=0)return 0;let r=0,a=s/i;for(let o=0;o<i;o++)r+=2*n.hb(t,(o+.5)*a)*a;return r}function ea(n,t){if(n.length>1&&n[0].y0===0&&n[0].form)return ea([n[0]],vh([n[0]],t.T));let e=n[0],i=n[0].y0!==0?n.length:1,s=0;for(let _=1;_<40;_++)s=Math.max(s,lf(e,e.L*_/40,t.T));let r=lf(e,.001,t.T),a=t.V/i,o=t.Lwl,c=n.length>1&&i===1?Math.min(t.Bwl,e.b):t.Bwl/i,l=s/Math.max(1e-6,c*t.T),h=a/Math.max(1e-6,s*o),u=a/Math.max(1e-6,o*c*t.T),d=Math.min(.95,t.Awp/i/Math.max(1e-6,o*c)),f=e.lwlAt?e.x0+e.lwlAt(t.T-e.z0)[0]:e.x0+Math.max(0,(e.L-o)*.02),p=(t.LCB-(f+o/2))/o*100;return{L:o,B:c,T:t.T,vol:a,Am:s,AT:r,Cm:l,Cp:h,Cb:u,Cwp:d,lcb:p,S:t.S/i}}function cf(n,t){let{L:e,B:i,T:s,vol:r,Cm:a,Cwp:o,lcb:c,S:l}=t,h=Math.min(.85,Math.max(.5,t.Cp)),u=n/Math.sqrt(Sh*e),d=r/(e*i*s),f=e*(1-h+.06*h*c/(4*h-1)),p=.93+.487118*Math.pow(i/e,1.06806)*Math.pow(s/e,.46106)*Math.pow(e/f,.121563)*Math.pow(e*e*e/r,.36486)*Math.pow(1-h,-.604247),_=.5*Ml*n*n*l*jv(n*e/Kv),g=1+89*Math.exp(-Math.pow(e/i,.80856)*Math.pow(1-o,.30484)*Math.pow(Math.max(.01,1-h-.0225*c),.6367)*Math.pow(f/i,.34574)*Math.pow(100*r/(e*e*e),.16302)),m=i/e,S=m<.11?.229577*Math.pow(m,.33333):m<.25?m:.5-.0625*e/i,T=2223105*Math.pow(S,3.78613)*Math.pow(s/i,1.07961)*Math.pow(Math.max(1,90-g),-1.37565),v=t.AT||0,w=1,C=1-.8*v/(i*s*a),x=h<.8?8.07981*h-13.8673*h*h+6.984388*h*h*h:1.73014-.7067*h,b=.0140407*e/s-1.75254*Math.cbrt(r)/e-4.79323*m-x,O=e*e*e/r,D=O<512?-1.69385:O>1726.91?0:-1.69385+(e/Math.cbrt(r)-8)/2.36,P=e/i<12?1.446*h-.03*e/i:1.446*h-.36,U=W=>D*.4*Math.exp(-.034*Math.pow(W,-3.29)),R=6919.3*Math.pow(a,-1.3346)*Math.pow(r/(e*e*e),2.00977)*Math.pow(Math.max(.1,e/i-2),1.40692),y=-7.2035*Math.pow(m,.326869)*Math.pow(s/i,.605375),A=r*Ml*Sh,N=W=>T*w*C*A*Math.exp(b*Math.pow(W,-.9)+U(W)*Math.cos(P/(W*W))),I=W=>R*w*C*A*Math.exp(y*Math.pow(W,-.9)+U(W)*Math.cos(P/(W*W))),G;u<.4?G=N(u):u>.55?G=I(u):G=N(.4)+(10*u-4)*(I(.55)-N(.4))/1.5;let B=0;if(v>0){let W=n/Math.sqrt(2*Sh*v/(i+i*o));B=.5*Ml*n*n*v*(W<5?.2*(1-.2*W):0)}let k=Math.min(s/e,.04),z=.006*Math.pow(e+100,-.16)-.00205+.003*Math.sqrt(e/7.5)*Math.pow(d,4)*w*(.04-k),Y=.5*Ml*n*n*l*z,it=.04*_;return{Fn:u,k1:p,iE:g,RF:_,RW:G,RTR:B,RA:Y,R:_*p+G+B+Y+it}}var Qv=1025,ty=119e-8,ey=9.81;function ny(n,t,e){let i=t*.5144,s=Math.max(n.Lwl,1),r=i/Math.sqrt(ey*s),a=i*s/ty,o=.075/Math.pow(Math.log10(a)-2,2),c=e==="cat"?.25:e==="tri"?.2:.15,l=e==="cat"?2:1,h=e==="tri"?n.V*.85:n.V/l,u=Math.cbrt(h)/s,d=r<.5?.0042*Math.pow(r/.5,3):.0042*Math.pow(.5/r,2),f=Math.pow(u/.125,2),p=r<=.5?f:1+(f-1)*Math.max(0,(1-r)/.5);d*=p*(e==="mono"||r>.7?1:1.1);let _=r>.9&&e==="mono"?5e-4:0,g=o*(1+c)+4e-4+d+_,m=.5*Qv*n.S*i*i*g;return{Fn:r,Cf:o,Cw:d,Ct:g,R:m,PE:m*i/1e3}}function Sl(n,t,e,i){let s=ny(t,e,i);if(i!=="mono")return Object.assign(s,{method:"emp"});let r=e*.5144,a=cf(r,ea(n,t)),o=a.R*r/1e3,c=Math.min(1,Math.max(0,(s.Fn-.55)/.15));return Object.assign(s,{PE:o*(1-c)+s.PE*c,R:a.R*(1-c)+s.R*c,method:c===0?"holtrop":c===1?"emp":"blend"})}function iy(n){if(n.hv!==2)return null;let t=vl(n.hull,n.L),e=n.form||{};for(let i in e)t[i]=Array.isArray(e[i])?e[i].slice():e[i];return t}function gi(n){let t=iy(n);if(!t)return hf(n,Ui(n.hull,n.L,n.B,n.D,n.lines));let e=(a,o)=>hf(o?Object.assign({},n,{_fast:!0}):n,Ui(n.hull,n.L,n.B,n.D,null,{F:t,Td:a})),i=n._Td||n.D*(n.hull==="mono"?.45:.55);if(n._fast){n._Td||(i=e(i,!0).h.T);let a=e(i,!0);return a.Td=i,a.form=a.parts[0].form,a.F=t,a}n._Td||(i=e(i,!0).h.T);let s=e(i,!1),r=null;for(let a=0;a<5&&Math.abs(s.h.T-i)>.001*i;a++){let o=s.h.T-i,c=s.h.T;r&&Math.abs(o-r.g)>1e-9&&(c=i-o*(i-r.Td)/(o-r.g)),r={Td:i,g:o},i=Math.min(n.D*.95,Math.max(n.D*.05,c)),s=e(i,!1)}return s.Td=i,s.form=s.parts[0].form,s.F=t,s}function hf(n,t){let e=$s[n.prop],i=n.hull==="cat"?.72*n.B:n.hull==="tri"?.45*n.B:n.B,s=n.L*i*n.D,r=n.L>=55&&n.hull==="mono",a=r?.075:.05,o=.4+.6*Math.min(1,n.L/80),c=[];for(let v in n.eq){let w=n.eq[v];(Array.isArray(w)?w:[w]).forEach(C=>{C&&C!=="none"&&ze[C]&&c.push({slot:v,id:C,...ze[C]})})}let l=c.reduce((v,w)=>v+w.w,0),h=c.reduce((v,w)=>v+w.kw,0),u=c.reduce((v,w)=>v+w.crew,0),d=n._fast?yh(t,n.D*1.25,18,28,14):yh(t,n.D*1.25),f=Math.max(5,.42*s*1.025*.5),p=null,_=null;for(let v=0;v<9;v++){p=Mh(d,f);let w=Sl(t,p,n.vmax,n.hull),C=Sl(t,p,n.vcr,n.hull),x=w.PE/e.eta*1.15,b=C.PE/e.eta*1.15,O=n.crewless?0:Math.round(6+.018*f),D=n.crewless?0:O+u,P=40+.22*f+D*2.5,U=(P+h)*1.2,R=Math.max(20,Math.ceil(U/2/10)*10),y=n.L<30?2:3,A=n.range/n.vcr,N=(b+.6*(P+h*.5))*e.sfc*A/1e6*1.1,I={struct:a*s,outfit:(r?.042:.032)*s,mach:e.tPerMW*o*x/1e3+1,elec:.045*R*y+1,equip:l,accom:D*1.3};I.margin=.08*(I.struct+I.outfit+I.mach+I.elec+I.equip+I.accom);let G=I.struct+I.outfit+I.mach+I.elec+I.equip+I.accom+I.margin,B={fuel:N,crew:D*.3+D*.03*Math.min(45,A/24),water:D*.15*10,misc:.01*G},k=B.fuel+B.crew+B.water+B.misc,z=G+k;if(_={W:I,dwt:B,light:G,dw:k,disp:z,Pinst:x,Pcr:b,rMax:w,rCr:C,crew:D,hotel:P,elecPeak:U,genEach:R,nGen:y,fuel:N,hours:A},Math.abs(z-f)<.2){f=z;break}f=.5*f+.5*z}p=Mh(d,_.disp),_.h=p,_.parts=t,_.eq=c;let g=n.D,m=n.L<50?2.6:n.L<100?5.4:8,S=[[_.W.struct,.6*g+.08*m],[_.W.outfit,.62*g],[_.W.mach,.33*g],[_.W.elec,.45*g],[_.W.accom,.8*g],[_.W.margin,.62*g],[_.dwt.fuel,.22*g],[_.dwt.crew+_.dwt.water+_.dwt.misc,.5*g]];c.forEach(v=>{let w=g+v.h;v.slot==="M"&&(w=g+m+Math.min(18,.07*n.L)*.8+v.h),(v.slot==="BR"||v.slot==="H")&&(w=g+m*.8+v.h),v.kind==="sonar"&&(w=.1*g),S.push([v.w,w])});let T=S.reduce((v,[w])=>v+w,0);return _.KG=S.reduce((v,[w,C])=>v+w*C,0)/T+.25,_.GM=p.KB+p.BM-_.KG-.1,_.Cb=p.V/Math.max(1e-6,p.Lwl*p.Bwl*p.T),_.freeboard=g-p.T,_.Fn=_.rMax.Fn,_.kwPerT=_.Pinst/_.disp,_.endurance=_.hours/24,_.checks=sy(n,_),_}function sy(n,t){let e=[],i=(u,d,f,p)=>e.push({id:u,ok:d,val:f,warn:!!p}),s=Math.max(.5,.012*n.L+.4);i("sink",!t.h.sunk&&t.h.T<n.D*.8,t.h.T),i("freeboard",t.freeboard>=s,s);let r=Math.max(.35,.045*(n.hull==="mono"?n.B:n.B*.3));i("gm",t.GM>=r,r,n.hull==="mono"&&t.GM>.16*n.B),i("power",t.kwPerT<45,t.kwPerT,t.kwPerT>30);let a=n.hull==="mono"&&n.L>60&&t.Fn>.6;i("speed",!a,t.Fn,t.Fn>.45&&t.Fn<.6&&n.L>60);let o=n.eq.AF,c=o==="heli"?n.L>=90&&n.B>=12.5:o==="helideck"?n.L>=70:o==="uav"?n.L>=38:!0;i("aviation",c,o),i("fuel",t.fuel/t.disp<.25,t.fuel/t.disp,t.fuel/t.disp>.18);let l=t.eq.filter(u=>["A","B","M1","M2","AF"].includes(u.slot)).reduce((u,d)=>u+d.len+2,0),h=.62*n.L*(n.hull==="mono"?1:1.1);return i("space",l<=h,{need:l,avail:h},l>.9*h),e}function df(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Fe;c.morphTargetsRelative=o;let l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=uf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let p=uf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function uf(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Cn(a,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var pn=Re.clamp;function xt(n,t,e=0,i=0,s=0){let r=new Te(n,t);return r.position.set(e,i,s),r.castShadow=!0,r.receiveShadow=!0,r}var he=(n,t,e,i=16)=>new yr(n,t,e,i),jt=(n,t,e)=>new an(n,t,e);function In(n,t=0,e=0,i=0,s=0,r=0,a=0){return s&&n.rotateX(s),a&&n.rotateZ(a),r&&n.rotateY(r),n.translate(t,e,i),n}function Wn(n,t){return xt(df(n.map(e=>e.index?e.toNonIndexed():e)),t)}function na(n,t=!0){let e=[],i=n[0].length,s=new H,r=new H,a=new H,o=u=>u.reduce((d,f)=>d.add(f),new H).multiplyScalar(1/i),c=n.map(o),l=(u,d,f,p)=>{if(a.crossVectors(s.subVectors(d,u),r.subVectors(f,u)),a.dot(p)<0){let _=d;d=f,f=_}e.push(u.x,u.y,u.z,d.x,d.y,d.z,f.x,f.y,f.z)};for(let u=0;u<n.length-1;u++){let d=n[u],f=n[u+1],p=c[u].clone().add(c[u+1]).multiplyScalar(.5);for(let _=0;_<i;_++){let g=(_+1)%i,m=d[_].clone().add(d[g]).add(f[_]).add(f[g]).multiplyScalar(.25).sub(p);l(d[_],f[_],f[g],m),l(d[_],f[g],d[g],m)}}if(t&&n.length>1){let u=(f,p,_)=>{let g=p.clone().sub(_);for(let m=0;m<i;m++)l(p,f[m],f[(m+1)%i],g)},d=n.length-1;u(n[0],c[0],c[1]),u(n[d],c[d],c[d-1])}let h=new Fe;return h.setAttribute("position",new _e(e,3)),h.computeVertexNormals(),h}function ry(n,t,e,i,s=0){let r=(a,o)=>new H(a,n,o);return s=Math.min(s,(e-t)*.49,i*.98),[r(e,-i+s),r(e,i-s),r(e-s,i),r(t+s,i),r(t,i-s),r(t,-i+s),r(t+s,-i),r(e-s,-i)]}function mf(n,t,e,i,s=0){let r=(a,o)=>new H(n,t+a,o);return s=Math.min(s,e*.98,i*.98),[r(i,-e+s),r(i,e-s),r(i-s,e),r(-i+s,e),r(-i,e-s),r(-i,-e+s),r(-i+s,-e),r(i-s,-e)]}function mn(n){return na(n.map(t=>ry(t.y,t.x0,t.x1,t.hz,t.c||0)))}function ff(n,t,e,i=.03){return n.position.copy(t).addScaledVector(e,i),n.lookAt(t.clone().add(e)),n}function bh(n,t,e,i=.5){let s=(u,d)=>u+(d-u)*i,r=s(n.y,t.y),a=s(n.x0,t.x0),o=s(n.x1,t.x1),c=s(n.hz,t.hz),l,h;if(e==="f")l=new H(o,r,0),h=new H(t.y-n.y,-(t.x1-n.x1),0);else if(e==="a")l=new H(a,r,0),h=new H(-(t.y-n.y),t.x0-n.x0,0);else{let u=e==="s"?1:-1;l=new H((a+o)/2,r,u*c),h=new H(0,-u*(t.hz-n.hz),u*(t.y-n.y))}return{p:l,n:h.normalize(),x0:a,x1:o,hz:c}}function pf(n,t){let e=he(n,n,t,8);return e.rotateY(Math.PI/8),e.rotateX(Math.PI/2),e}function bl(n,t,e){let i=new ee,s=e*.42;i.add(xt(he(e*.07,e*.1,e*.16,12),n.sup,0,e*.08,0));let r=new ee;r.position.y=e*.16,r.add(xt(he(e*.1,e*.1,e*.08,12),n.metal,0,e*.04,0));let a=new ee;return a.position.y=e*.08+s*.5,a.rotation.z=-.26,a.add(xt(jt(e*.07,s,e),n.white,e*.05,0,0)),a.add(xt(jt(e*.1,s*.7,e*.86),n.metal,-e*.04,-s*.05,0)),a.add(xt(jt(e*.05,s*.16,e*1.04),n.dark,e*.05,s*.62,0)),r.add(a),i.add(r),t.push({o:r,s:1.6}),i}function ia(n,t,e=2.2){let i=new ee;i.add(xt(jt(e*.16,e*.12,e*.16),n.sup,0,e*.06,0));let s=new ee;return s.position.y=e*.12,s.add(xt(he(e*.03,e*.03,e*.05,8),n.metal,0,e*.025,0)),s.add(xt(jt(e*.07,e*.09,e),n.white,e*.02,e*.09,0)),i.add(s),t.push({o:s,s:2.6}),i}function wh(n,t){let e=new ee;return e.add(xt(he(t*.35,t*.45,t*.6,10),n.sup,0,t*.3,0)),e.add(xt(new kn(t,14,10),n.white,0,t*1.45,0)),e}function Fi(n,t,e,i,s){return xt(he(.025,.05,t,5),n.metal,e,i+t/2,s)}function ay(n,t){let e=new ee;e.add(xt(he(t*.45,t*.6,t*.8,12),n.sup,0,t*.4,0)),e.add(xt(jt(t*.9,t*.5,t*1.2),n.sup,0,t*1.05,0));let i=xt(new kn(t,16,12),n.white,t*.15,t*1.9,0);return i.scale.set(.8,1,1),e.add(i),e}function gf(n){let t=new ee;t.add(xt(he(.18,.26,.55,10),n.sup,0,.27,0)),t.add(xt(jt(.35,.12,.85),n.sup,0,.6,0));for(let s of[-.38,.38])t.add(xt(jt(.3,.5,.08),n.sup,0,.85,s));t.add(xt(new kn(.33,16,12),n.white,0,.95,0));let e=xt(new Ls(.13,12),n.glass,.33,1,-.1);e.rotation.y=Math.PI/2,t.add(e);let i=xt(new Ls(.08,10),n.glass,.33,.97,.13);return i.rotation.y=Math.PI/2,t.add(i),t}function _f(n,t,e){let i=new ee,{mh:s,L:r}=e,a=(e.x0+e.x1)/2,o=(e.x1-e.x0)/2,c=e.hz,l=(P,U,R)=>({y:P,x0:a-o*U,x1:a+o*U,hz:c*U,c:Math.min(o,c)*U*R}),h=l(0,1,.3),u=l(s*.64,.66,.34),d=l(s*.64,.6,.34),f=l(s*.86,.46,.34),p=l(s*.86,.36,.5);i.add(xt(mn([h,u]),n.sup),xt(mn([d,f]),n.sup));let _=Math.min(o,c)*2*.8*.78,g=Math.min(_,pn(r*.027,1.6,4.4));for(let P of["f","a","s","p"]){let U=bh(h,u,P,.68),R=new ee;R.add(xt(pf(g*.56,.16),n.sup,0,0,.02),xt(pf(g*.5,.12),n.panel,0,0,.12)),i.add(ff(R,U.p,U.n,.04));let y=bh(d,f,P,.5),A=Math.min(y.hz,(y.x1-y.x0)/2)*.9,N=new ee;N.add(xt(jt(A,A,.12),n.panel,0,0,.06)),i.add(ff(N,y.p,y.n,.03))}let m=bh(h,u,"f",.28),S=Math.min(c*1.1,2.4);i.add(xt(jt(1.3,.14,S*2),n.sup,m.p.x+.55,m.p.y,0));let T=ia(n,t,pn(r*.018,1.6,2.8));T.position.set(m.p.x+.7,m.p.y+.07,0),i.add(T);let v=Math.min(o,c)*.34,w=p.y;i.add(xt(he(v*1.05,v*1.05,.25,16),n.sup,a,w+.12,0)),i.add(xt(he(v,v,s*.06,16),n.panel,a,w+.25+s*.03,0));let C=w+.25+s*.06;i.add(xt(he(v*.8,v,.2,16),n.sup,a,C+.1,0)),i.add(xt(he(v*.75,v*.75,s*.05,16),n.white,a,C+.2+s*.025,0));let x=C+.2+s*.05,b=pn(s*.22,1.5,4.5);i.add(xt(he(v*.25,v*.75,.4,12),n.sup,a,x+.2,0)),i.add(xt(he(.08,v*.22,b,8),n.metal,a,x+.4+b/2,0));let O=x+.4+b*.45;i.add(xt(jt(.15,.12,v*3.2),n.metal,a,O,0)),i.add(Fi(n,b*.5,a,O,v*1.5),Fi(n,b*.5,a,O,-v*1.5));let D=ia(n,t,pn(r*.014,1.2,2.2));return D.position.set(a,x+.4+b*.7,0),i.add(D),i.add(xt(new kn(.22,10,8),n.white,a,x+.4+b+.1,0)),i.userData.top=x+.6+b,i}function xf(n,t,e){let i=new ee,{mh:s,L:r}=e,a=(e.x0+e.x1)/2,o=(e.x1-e.x0)/2,c=e.hz,l=(v,w,C=.25)=>({y:v,x0:a-o*w,x1:a+o*w,hz:c*w,c:Math.min(o,c)*w*C}),h=l(0,1),u=l(s*.55,.62),d=l(s*.55,.5),f=l(s*.92,.34);i.add(xt(mn([h,u]),n.sup),xt(mn([d,f]),n.sup));let p=l(s*.55,.78,.3);i.add(xt(mn([{...p,y:s*.55-.18},p]),n.sup));let _=ia(n,t,pn(r*.02,1.4,2.6));_.position.set(p.x1-.6,p.y,0),i.add(_);let g=ay(n,pn(r*.008,.45,.9));g.position.set(p.x0+.9,p.y,0),i.add(g);let m=l(s*.92,.48,.3);i.add(xt(mn([{...m,y:m.y},{...m,y:m.y+.2}]),n.sup));let S=pn(r*.032,1.6,4.4),T=bl(n,t,S);return T.position.set(a,m.y+.2,0),i.add(T),i.add(xt(jt(.14,.12,c*2.6),n.metal,a+o*.2,s*.8,0)),i.add(Fi(n,s*.3,a+o*.2,s*.8,c*1.2),Fi(n,s*.3,a+o*.2,s*.8,-c*1.2)),i.userData.top=m.y+.2+S*.65,i}function vf(n,t,e){let i=new ee,{mh:s,L:r,radar:a}=e,o=e.x,c=pn(r*.008,.12,.45);i.add(xt(mn([{y:0,x0:o-c*1.6,x1:o+c*1.6,hz:c*1.4,c:c*.6},{y:s,x0:o-c*.7,x1:o+c*.7,hz:c*.6,c:c*.25}]),n.sup));let l=s*.72,h=pn(r*.045,.8,3.2);i.add(xt(jt(c*.8,c*.6,h*2),n.sup,o,l,0)),i.add(Fi(n,s*.45,o,l,h*.95),Fi(n,s*.45,o,l,-h*.95));let u=wh(n,pn(r*.009,.18,.5));u.position.set(o-c*2.2,l,h*.55),i.add(u),i.add(xt(jt(c*4.4,c*.4,c*2),n.sup,o-c*1.4,l,h*.55));let d=s;if(a){let f=pn(r*.045,1.1,2.6),p=bl(n,t,f);p.position.set(o,s,0),i.add(p),d+=f*.65;let _=ia(n,t,pn(r*.035,.8,1.8));_.position.set(o+c*1.2,l+.05,0),i.add(_),i.add(xt(jt(c*4,c*.4,c*2.4),n.sup,o+c*1.6,l-.02,0))}else{let f=pn(r*.08,.9,2.4),p=ia(n,t,f);p.position.set(o,s,0),i.add(p),d+=f*.2}return i.userData.top=d,i}function yf(n,t,e){let i=new ee,s=1.5+t*.037,r=1.1+t*.018,a=.9+t*.0118,o=t>=100?.35:.25,c=t>=70&&t<100,l=r*(c?.3:.14);i.add(xt(he(r*.56,r*.6,o,20),n.sup,-s*.05,o/2,0)),i.add(xt(mn([{y:o,x0:-s*.5,x1:s*.5,hz:r/2,c:l},{y:o+a*.5,x0:-s*.5,x1:s*(c?.36:.32),hz:r/2*.94,c:l*1.1},{y:o+a,x0:-s*.44,x1:s*(c?.02:.08),hz:r/2*(c?.62:.78),c:l*(c?1.3:1)}]),n.sup));let h=t*(t>=70?.062:.07),u=pn(t*85e-5,.03,.12),d=s*.36,f=o+a*.44,p=new ee;p.position.set(d,f,0),p.rotation.z=.06,i.add(p);let _=(g,m,S,T,v)=>{let w=xt(he(m,g,S,12),v);return w.rotation.z=-Math.PI/2,w.position.x=T+S/2,w};return p.add(xt(jt(.3,a*.3,r*.22),n.dark,-.05,0,0)),p.add(_(u*3.2,u*2.6,h*.13,0,n.sup)),p.add(_(u*1.35,u,h,0,n.metal)),c?(p.add(_(u*1.7,u*1.7,h*.12,h*.42,n.metal)),p.add(_(u*1.5,u*1.5,h*.06,h*.94,n.metal))):t<70?p.add(_(u*1.9,u*1.9,h*.55,h*.12,n.metal)):p.add(_(u*1.6,u*1.6,h*.07,h*.2,n.metal)),e&&(i.rotation.y=Math.PI),i}function Mf(n,t,e){let i=new ee,s=t?1:.6;i.add(xt(he(.35*s,.45*s,.4*s,12),n.sup,0,.2*s,0)),i.add(xt(mn([{y:.4*s,x0:-.6*s,x1:.6*s,hz:.45*s,c:.1*s},{y:1*s,x0:-.55*s,x1:.3*s,hz:.36*s,c:.1*s}]),n.sup));let r=xt(he(.045*s,.06*s,2*s,8),n.metal,1.35*s,.72*s,-.08*s);if(r.rotation.z=-Math.PI/2+.05,i.add(r),t){let o=xt(he(.09,.09,.6,8),n.metal,.75,.72,-.08);o.rotation.z=-Math.PI/2,i.add(o)}i.add(xt(jt(.4*s,.32*s,.3*s),n.sup,.05*s,1.12*s,.32*s));let a=xt(new Oe(.22*s,.18*s),n.glass,.26*s,1.12*s,.32*s);return a.rotation.y=Math.PI/2,i.add(a),e&&(i.rotation.y=Math.PI),i}function Sf(n){let t=new ee;t.add(xt(he(.62,.72,.9,16),n.sup,0,.45,0)),t.add(xt(he(.7,.7,.15,16),n.metal,0,.97,0));for(let a of[-.5,.5])t.add(xt(jt(.7,1.1,.16),n.white,.05,1.6,a));t.add(xt(he(.38,.38,.95,12).rotateX(Math.PI/2),n.white,-.15,1.65,0)),t.add(xt(he(.55,.55,1.25,16),n.white,-.2,2.75,0)),t.add(xt(new kn(.55,16,8,0,Math.PI*2,0,Math.PI/2),n.white,-.2,3.37,0)),t.add(xt(jt(.5,.45,.62),n.white,.3,2.55,0));let e=new ee;e.position.set(.25,1.75,0),e.rotation.z=.12,t.add(e);let i=xt(he(.15,.15,1.9,10),n.metal,1.05,0,0);i.rotation.z=-Math.PI/2,e.add(i);let s=xt(he(.19,.19,.12,10),n.metal,1.9,0,0);s.rotation.z=-Math.PI/2,e.add(s);let r=xt(he(.28,.28,.9,12),n.white,-.55,-.25,0);return r.rotation.z=-Math.PI/2,e.add(r),t}function bf(n){let t=new ee;t.add(xt(he(.72,.85,.9,16),n.sup,0,.45,0));for(let s of[-.78,.78])t.add(xt(jt(.8,1.2,.18),n.sup,0,1.45,s));let e=new ee;e.add(xt(jt(2.2,1.15,1.3),n.sup));let i=xt(new Oe(1.2,1.05),n.cells,1.101,0,0);return i.rotation.y=Math.PI/2,e.add(i),e.add(xt(jt(.7,.35,.35),n.dark,.6,.72,.35),xt(jt(.7,.35,.35),n.dark,.6,.72,-.35)),e.position.set(0,1.75,0),e.rotation.z=.3,t.add(e),t}function wf(n,t){let e=new ee,i=.72,s=.42,r=.3,a=Math.max(1,Math.round(t/8)),o=a>=2?2:1,c=Math.ceil(a/o),l=4*i+.3,h=2*i+s,u=c*l+(c-1)*r+.6,d=o*h+(o-1)*r+.6;e.add(xt(mn([{y:-.05,x0:-u/2,x1:u/2,hz:d/2,c:.3},{y:.16,x0:-u/2+.12,x1:u/2-.12,hz:d/2-.12,c:.25}]),n.deckDark));let f=[],p=[];for(let m=0;m<c;m++)for(let S=0;S<o;S++){if(m*o+S>=a)continue;let T=-u/2+.3+l/2+m*(l+r),v=-d/2+.3+h/2+S*(h+r);for(let w=0;w<4;w++)for(let C of[-1,1])f.push(In(jt(i*.88,.07,i*.88),T-1.5*i+w*i,.19,v+C*(s/2+i/2)));p.push(In(jt(4*i-.1,.09,s*.6),T,.2,v))}let _=Wn(f,n.hatch);_.castShadow=!1,e.add(_);let g=Wn(p,n.dark);return g.castShadow=!1,e.add(g),e}function Ef(n,t){let e=new ee,i=Math.max(1,t/2),s=Math.min(2,i),r=Math.ceil(i/s),a=.74,o=4.6;for(let c of[1,-1]){let l=new ee,h=new ee,u=[],d=[];for(let f=0;f<i;f++){let p=(f%s-(s-1)/2)*(a+.06),_=Math.floor(f/s)*(a+.06)+a/2;u.push(In(jt(a,a,o),p,_,0)),d.push(In(jt(a*.86,a*.86,.05),p,_,o/2+.02))}h.add(Wn(u,n.canister),Wn(d,n.dark)),h.add(xt(jt(s*(a+.06)+.2,.12,o*.9),n.metal,0,-.06,0)),h.rotation.x=-.6,h.position.set(0,.7+r*.2,0),l.add(h),l.add(xt(jt(s*(a+.06)+.25,.7,.2),n.sup,0,.35,-o*.32),xt(jt(s*(a+.06)+.25,1.8+r*.5,.2),n.sup,0,(1.8+r*.5)/2,o*.05)),l.add(xt(jt(s*(a+.06)+.4,.15,o*.75),n.sup,0,.07,-o*.1)),l.position.x=c*(s*(a+.06)/2+.25),c<0&&(l.rotation.y=Math.PI),e.add(l)}return e}function Tf(n){let t=new ee;t.add(xt(he(.32,.45,.55,12),n.sup,0,.27,0));let e=[],i=[];[[-.31,.78],[.31,.78],[0,1.3]].forEach(([s,r])=>{e.push(In(he(.27,.27,3.3,12),.2,r,s,0,0,Math.PI/2)),i.push(In(he(.3,.3,.12,12),1.86,r,s,0,0,Math.PI/2))}),t.add(Wn(e,n.canister),Wn(i,n.sup));for(let s of[-.7,.9])t.add(xt(jt(.14,1.15,1.25),n.sup,s,1,0));return t}function Af(n){let t=new ee;t.add(xt(he(.3,.38,.45,10),n.sup,0,.22,0));let e=new ee;e.position.set(0,.75,0),e.rotation.z=.7,e.add(xt(jt(.9,.55,.9),n.sup));let i=[];for(let s=0;s<3;s++)for(let r=0;r<3;r++)i.push(In(he(.1,.1,.06,8),.46,-.17+s*.17,-.27+r*.27,0,0,Math.PI/2));return e.add(Wn(i,n.dark)),t.add(e),t}function sa(n){let t=new ee;t.add(xt(jt(6.06,2.59,2.44),n.container,0,1.3,0));let e=[];for(let i=-5;i<=5;i++)e.push(In(jt(.06,2.3,.04),i*.52,1.3,1.23)),e.push(In(jt(.06,2.3,.04),i*.52,1.3,-1.23));return t.add(Wn(e,n.containerDark)),t}function Cf(n,t=7){let e=new ee,i=t*.18,s=t*.12,r=9,a=[],o=[];for(let l=0;l<=r;l++){let h=l/r,u=h<.6?1:Math.cos((h-.6)/.4*Math.PI/2)*.92+.08,d=(h-.5)*t,f=-s*(h<.7?1:1-(h-.7)/.3*.75),p=i*u;a.push([new H(d,f,0),new H(d,f*.45,p*.85),new H(d,0,p),new H(d,.05,0),new H(d,0,-p),new H(d,f*.45,-p*.85)]),o.push({x:d,z:p,r:t*.042*(h>.85?.85:1)})}e.add(xt(na(a),n.boat));for(let l of[1,-1]){let h=o.map(u=>{let d=[];for(let f=0;f<8;f++){let p=f/8*Math.PI*2;d.push(new H(u.x,.08+Math.sin(p)*u.r,l*u.z+Math.cos(p)*u.r))}return d});e.add(xt(na(h),n.black))}e.add(xt(jt(t*.14,t*.12,i*.8),n.boat,0,.1+t*.06,0));let c=xt(jt(.04,t*.06,i*.7),n.glass,t*.07,.15+t*.12,0);return c.rotation.z=.4,e.add(c),e.add(xt(jt(t*.1,.3,i*.5),n.dark,-t*.48,.15,0)),e}function Rf(n){let t=new ee,e=[];[[5.2,1.35,.15,.2],[4.6,1.45,.55,.55],[3.6,1.6,.9,.85],[2.2,1.7,1,.95],[-1.2,1.7,1,.95],[-2.4,1.85,.6,.6],[-3.4,2.05,.38,.38],[-8.4,2.35,.22,.25]].forEach(([o,c,l,h])=>e.push(mf(o,c,l,h,Math.min(l,h)*.45))),t.add(xt(na(e),n.heli)),t.add(xt(mn([{y:2.6,x0:-1.6,x1:1.6,hz:.75,c:.3},{y:3.35,x0:-1.3,x1:.9,hz:.55,c:.25}]),n.heli));let s=xt(jt(1.1,.42,1.5),n.glass,4.2,1.92,0);s.rotation.z=-.6,t.add(s),t.add(xt(mn([{y:2.3,x0:-9.1,x1:-7.9,hz:.1},{y:4.1,x0:-9.7,x1:-9,hz:.08}]),n.heli)),t.add(xt(jt(.7,.08,2.8),n.heli,-7.6,2.4,0));let r=[];for(let o=0;o<2;o++)r.push(In(jt(2.7,.18,.04),-9.3,3.4,-.2,0,0,o*Math.PI/2+.5));t.add(Wn(r,n.black)),t.add(xt(he(.15,.15,.5,8),n.metal,0,3.55,0));let a=[];for(let o=0;o<4;o++)a.push(In(jt(7.6,.05,.5).translate(3.8,0,0),0,3.82,0,0,o*Math.PI/2+.45,0));t.add(Wn(a,n.black)),t.add(xt(he(.3,.3,.2,10),n.metal,0,3.82,0));for(let o of[-1.25,1.25])t.add(xt(jt(1.2,.35,.6),n.heli,-.6,.9,o*.85)),t.add(xt(he(.32,.32,.22,12).rotateX(Math.PI/2),n.black,-.6,.32,o));return t.add(xt(he(.18,.18,.14,10).rotateX(Math.PI/2),n.black,-6.2,.18,0)),t.add(xt(jt(.12,1.6,.1),n.heli,-6.2,1.1,0)),t}function Pf(n){let t=new ee,e=[];[[1.6,.85,.05,.08],[1.2,.9,.3,.35],[-.6,.95,.35,.4],[-1.2,1,.12,.12],[-3.2,1.05,.06,.08]].forEach(([s,r,a,o])=>e.push(mf(s,r,a,o,Math.min(a,o)*.4))),t.add(xt(na(e),n.heli)),t.add(xt(he(.06,.06,.45,8),n.metal,0,1.55,0));let i=[];for(let s=0;s<4;s++)i.push(In(jt(2.8,.04,.14).translate(1.4,0,0),0,1.78,0,0,s*Math.PI/2+.3,0));t.add(Wn(i,n.black)),t.add(xt(jt(.06,.6,.04),n.heli,-3.1,1.3,0));for(let s of[-.45,.45])t.add(xt(jt(1.8,.05,.05),n.metal,-.1,.05,s)),t.add(xt(jt(.05,.6,.05),n.metal,.4,.35,s*.8),xt(jt(.05,.6,.05),n.metal,-.6,.35,s*.8));return t}function ra(n){let{x0:t,x1:e,yb:i,yt:s=i,z0:r,z1:a,fx:o=0,ax:c=0,ybf:l=i,ytf:h=s}=n,u=new an(1,1,1),d=u.attributes.position;for(let f=0;f<d.count;f++){let p=d.getX(f),_=d.getY(f),g=d.getZ(f),m=_>0,S=p>0,T=S?m?e-o:e:m?t+c:t,v=S?m?h:l:m?s:i;d.setXYZ(f,T,m?a:r,Math.sign(g)*v)}return u.computeVertexNormals(),u}function aa(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new $i(i);return s.colorSpace=$e,s.anisotropy=8,s}function oy(n){return aa(512,256,(t,e,i)=>{t.clearRect(0,0,e,i),t.font='900 200px "Arial Black", Impact, Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=14,t.strokeStyle="rgba(10,12,14,.9)",t.strokeText(n,e/2,i/2+6),t.fillStyle="#f2f2ee",t.fillText(n,e/2,i/2+6)})}function ly(n){return aa(1024,128,(t,e,i)=>{t.clearRect(0,0,e,i),t.font="700 84px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ecebe6",t.fillText(n.toUpperCase(),e/2,i/2+4)})}function cy(n,t){return aa(1024,Math.round(1024*t/n),(e,i,s)=>{e.fillStyle="#3b4046",e.fillRect(0,0,i,s);for(let r=0;r<4e3;r++)e.fillStyle=`rgba(255,255,255,${Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*s,3,3);e.strokeStyle="#f1f1ec",e.lineWidth=8,e.strokeRect(14,14,i-28,s-28),e.beginPath(),e.moveTo(14,s/2),e.lineTo(i-14,s/2),e.setLineDash([40,30]),e.stroke(),e.setLineDash([]),e.strokeStyle="#f2c230",e.lineWidth=10,e.beginPath(),e.arc(i*.52,s/2,Math.min(s*.36,i*.3),0,Math.PI*2),e.stroke(),e.strokeStyle="#f1f1ec",e.lineWidth=8,e.beginPath(),e.moveTo(i*.52-30,s/2-40),e.lineTo(i*.52-30,s/2+40),e.moveTo(i*.52+30,s/2-40),e.lineTo(i*.52+30,s/2+40),e.moveTo(i*.52-30,s/2),e.lineTo(i*.52+30,s/2),e.stroke()})}function If(n,t,e){let i=new ee,s=[],r=t.parts,a=t.h.T,o=n.L,c=n.D,l=n.hull==="mono",h=o<50;i.add(of(r,a,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let u=r[0],d=$=>{let K=$/o;return n.hull==="cat"?K<.72?n.B/2:n.B/2*(1-.55*Math.pow((K-.72)/.28,1.4)):K<.5?n.B/2*.98:K<.72?Re.lerp(n.B/2*.98,u.hb($,c*.999),(K-.5)/.22):u.hb($,u.deckH(K)-.001)},f=$=>l?u.deckH(Math.min(1,Math.max(0,$/o))):Math.max(c,n.hull==="tri"?u.deckH($/o):0),p=$=>l?u.hb($,u.deckH($/o)-.001):d($);if(!l){let $=new Ns,K=40,vt=[];for(let F=0;F<=K;F++)vt.push(F/K*o*(n.hull==="cat"?.97:.86));$.moveTo(0,-d(0)),vt.forEach(F=>$.lineTo(F,-d(F))),[...vt].reverse().forEach(F=>$.lineTo(F,d(F)));let ut=n.hull==="cat"?c*.62:c*.66,Ot=new Rr($,{depth:c-ut,bevelEnabled:!1});Ot.rotateX(Math.PI/2),Ot.translate(0,c,0),i.add(xt(Ot,e.sup))}let _=($,K,vt=0,ut=0)=>($.position.set(K,f(K)+ut,vt),i.add($),$),g=n.off||{},m=[],S=($,K)=>($.traverse(vt=>{vt.userData.slot=K}),$),T=($,K,vt)=>{K.forEach(ut=>S(ut,$)),m.push({slot:$,objs:K,base:vt})},v=n.eq.AF||"none",w=v==="heli"?Math.min(26,o*.2):v==="helideck"?Math.min(20,o*.2):v==="uav"?Math.min(13,o*.16):v==="bay"?15:Math.max(5,o*.1),C=v==="heli"?Math.min(15,o*.11):v==="uav"?Math.min(8,o*.08):0,x=o*.01,b=x+w,O=b+C,D=h?o*.6:o*.64,P=["M1","M2"].map($=>ze[n.eq[$]||"none"]),U=Math.max(P[0].len+P[1].len+4,o*.1),R=O+U;D-R<o*.16&&(R=D-o*.16,U=Math.max(2,R-O)),h&&(R=Math.min(R,o*.38));let y=D-R,A=$=>Math.max(.6,p($)-(h?.35:.6)),N=f(R),I=f(D),G=h?1:(o<100,2),B=h?2.2:2.7,k=G*B,z=Math.min(A(R),A(D))*(l?1:.55),Y=Math.min(N,I);i.add(xt(ra({x0:R,x1:D,yb:z,yt:z*.9,z0:Y-.3,z1:Y+k,fx:h?1.2:1.6,ax:.6}),e.sup));let it=Math.max(h?y*.75:y*.42,4),W=D-it-(h?.4:1.2),et=Y+k+(h?0:B*1.05);h||i.add(xt(ra({x0:W,x1:D-1.2,yb:z*.92,yt:z*.8,z0:Y+k-.05,z1:et,fx:1.4,ax:.4}),e.sup));{let $=et,K=h?D:D-1.2,vt=h?1.2:1.4,ut=h?k:B*1.05,Ot=(h?z*.9:z*.8)*.98,F=h?.75:.9,re=xt(new Oe(Ot*2,F),e.glass);re.castShadow=!1,re.position.set(K-vt*.42+.03,$-(h?.62:.72),0),re.rotation.y=Math.PI/2,re.rotateX(-Math.atan2(vt,ut)),i.add(re);let Kt=Math.min(h?y*.35:it*.45,7),ie=h?.1:(z*.92-z*.8)/ut;for(let wt of[1,-1]){let pe=xt(new Oe(Kt,F*.85),e.glass);pe.castShadow=!1;let Xt=$-(h?.62:.72),$t=K-vt*.42-Kt/2-.25,L=h?z*.9+(z-z*.9)*.3:z*.8+(z*.92-z*.8)*(.72/ut);pe.position.set($t,Xt,wt*(L+.03)),pe.rotation.y=wt>0?0:Math.PI,pe.rotateX(-Math.atan(ie)),i.add(pe)}}let ht=n.eq.M||"navrad",yt=et,Mt=yt,q=h?D-y*.45:W+it*.35;if(ht==="aesa"){let $=Re.clamp(o*.12,h?5:8,20),K=Math.min(z*.82,$*.27,5.2),vt=Math.min(it*.48,$*.27,5.2);q=Math.min(W+vt+.3,D-1.6-vt);let ut=_f(e,s,{x0:q-vt,x1:q+vt,hz:K,mh:$,L:o});ut.position.y=yt-.05,i.add(ut),Mt=yt+ut.userData.top}else if(ht==="radar2d"&&!h){let $=Re.clamp(o*.075,4,10),K=Math.min(z*.55,$*.26,2.8),vt=Math.min(it*.4,$*.3,3),ut=xf(e,s,{x0:q-vt,x1:q+vt,hz:K,mh:$,L:o});ut.position.y=yt-.05,i.add(ut),Mt=yt+ut.userData.top}else{let $=ht==="radar2d",K=$?Re.clamp(o*.085,2.2,5):Re.clamp(o*.07,1.4,6),vt=vf(e,s,{x:q,mh:K,L:o,radar:$});vt.position.y=yt-.05,i.add(vt),Mt=yt+vt.userData.top}if(!h){let $=Re.clamp(o*.006,.4,.8),K=et;for(let vt of[1,-1]){let ut=wh(e,$);ut.position.set(W+.9,K,vt*z*.55),i.add(ut),i.add(Fi(e,Re.clamp(o*.05,3,7),W+.3,K,vt*z*.72))}}if(!h){let $=Math.min(y*.22,9),K=z*.45,vt=Math.min(5,1.5+o*.025),ut=R+y*.12,Ot=Y+k-.1;i.add(xt(mn([{y:Ot,x0:ut,x1:ut+$,hz:K,c:K*.25},{y:Ot+vt,x0:ut+$*.12,x1:ut+$*.78,hz:K*.74,c:K*.2}]),e.sup));for(let F of[.32,.6])i.add(xt(new an($*.22,.1,K*1.1),e.black,ut+$*F,Ot+vt+.03,0))}if(C>0){let $=Math.min(A(b)*.85,v==="heli"?7:4.5),K=v==="heli"?6:3.8,vt=f(b);i.add(xt(ra({x0:b,x1:O+.5,yb:$,yt:$*.88,z0:vt-.2,z1:vt+K,ax:.3}),e.sup));let ut=xt(new Oe($*1.3,K*.82),e.door,b-.01,vt+K*.41,0);ut.rotation.y=-Math.PI/2,ut.castShadow=!1,i.add(ut);let Ot=ze[n.eq.H||"none"];if(n.eq.H&&n.eq.H!=="none"){let F=Zs(n.eq.H,e,s,A(O));F&&(F.position.set(b+C*.55,vt+K,0),i.add(F))}}if(v==="heli"||v==="helideck"||v==="uav"){let $=A(x+w/2)*2*.98,K=xt(new Oe(w,$),new Zn({map:cy(w,$),roughness:.85,metalness:.05}));K.rotation.x=-Math.PI/2,K.position.set(x+w/2,f(x+w/2)+.04,0),K.castShadow=!1,i.add(K),_(v!=="uav"?Rf(e):Pf(e),x+w*.5)}else if(v!=="none"){let $=x+w*.55,K=$+(g.AF||0),vt=Zs(v,e,s,A(K),!0);vt&&(_(vt,K),T("AF",[vt],$))}let j=D+(o-D)*(h?.42:.4),lt=D+Math.max(2.5,(o-D)*.11);if(n.eq.A&&n.eq.A!=="none"){let $=j+(g.A||0),K=Zs(n.eq.A,e,s,A($));K&&(_(K,$),T("A",[K],j))}if(n.eq.B&&n.eq.B!=="none"){let $=lt+(g.B||0),K=Zs(n.eq.B,e,s,A($)),vt=ze[n.eq.B];if(K)if(vt.kind!=="vls"){let ut=Math.max(2.5,vt.len*.7),Ot=xt(ra({x0:$-ut/2,x1:$+ut/2,yb:Math.min(A($),2.6),z0:f($)-.2,z1:f($)+1.6,fx:.5}),e.sup);i.add(Ot),_(K,$,0,1.6),T("B",[K,Ot],lt)}else _(K,$+vt.len*.25),T("B",[K],lt)}if(!h&&o>=60&&n.eq.A&&n.eq.A!=="none"&&ze[n.eq.A].kind!=="vls"){let $=ze[n.eq.A],K=j+(g.A||0)+Math.max($.len*.45,2.5)+1.2;if(K<o*.9){let ut=Math.min(p(K)*.85,6),Ot=ut/Math.sin(1),F=Re.clamp(o*.008,.7,1.3),re=f(K)+F/2-.05;for(let Kt of[1,-1]){let ie=xt(new an(Ot,F,.14).translate(-Ot/2,0,0),e.sup,K,re,0);ie.rotation.y=Kt*1,i.add(ie)}}}if(n.eq.BR&&n.eq.BR!=="none"){let $=Zs(n.eq.BR,e,s,z);$&&($.position.set(h?D-1.2:D-2.6,et,0),i.add($))}let pt=R-1;["M1","M2"].forEach($=>{let K=n.eq[$];if(!K||K==="none")return;let vt=ze[K],ut=Math.max(vt.len,3),Ot=pt-ut/2,F=Ot+(g[$]||0);if(pt-=ut+1.5,K==="bay"){let Kt=_(sa(e),F,-1.4),ie=_(sa(e),F,1.4);T($,[Kt,ie],Ot);return}let re=Zs(K,e,s,A(F));re&&(_(re,F),T($,[re],Ot))});let rt=Array.isArray(n.eq.SD)?n.eq.SD:[];if(rt.includes("rhib")){let $=h?Re.clamp(o*.12,3.8,5.5):Re.clamp(o*.055,6,9.5),K=$*.18,vt=R+y*(h?.3:.35),ut=Y+(h?.35:B*.5),Ot=Y-.3,F=Y+k,re=(z-z*.9)/(F-Ot),Kt=wt=>z-(z-z*.9)*(wt-Ot)/(F-Ot),ie=Math.min(k-(ut-Y)-.25,$*.22+.9);for(let wt of[-1,1]){let pe=Kt(ut+ie/2),Xt=Cf(e,$);Xt.position.set(vt,ut+$*.12,wt*(pe+K*.45)),i.add(Xt);let $t=xt(new Oe($*1.18,ie),e.door,vt,ut+ie/2-.2,wt*(pe+.03));$t.castShadow=!1,$t.rotation.y=wt>0?0:Math.PI,$t.rotateX(-Math.atan(re)),i.add($t);let L=ut+ie-.1;for(let M of[-.3,.3])i.add(xt(new an(.22,.22,K*2.1),e.sup,vt+M*$,L,wt*(Kt(L)+K*.9))),i.add(xt(he(.025,.025,L-ut-$*.15,4),e.metal,vt+M*$,(L+ut+$*.15)/2,wt*(pe+K*.45)));if(h)break}}if(rt.includes("tt3"))for(let $ of[-1,1]){let K=Tf(e);K.position.set(R-1.5,f(R-1.5),$*(A(R)-1.2)),K.rotation.y=$*.5,i.add(K)}if(rt.includes("decoy"))for(let $ of[-1,1]){let K=Af(e);K.position.set(h?R+.8:W+1,Y+k,$*(z-.6)),i.add(K)}let J=n.eq.SN||"none";if(J==="sonarH"||J==="sonarHT"){let $=xt(new kn(1,20,12),e.hull,o*.83,-.35,0);$.scale.set(Math.min(6,o*.05),Math.min(1.6,o*.011),Math.min(1.6,o*.011)),i.add($)}if(J==="sonarT"||J==="sonarHT"){let $=xt(ra({x0:.4,x1:4.6,yb:1.2,yt:1,z0:f(2.5)-.1,z1:f(2.5)+1.6,fx:.4}),e.sup);(v==="none"||v==="bay")&&i.add($)}if(n.num){let $=oy(String(n.num).slice(0,4)),K=o*(h?.78:.82),vt=f(K),ut=vt-a,Ot=Math.max(.5,Math.min(ut*.62,h?1.2:4.5)),F=a+ut*.55,re=new Zn({map:$,transparent:!0,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),Kt=n.hull==="cat"?c*.62:c*.66;for(let ie of[1,-1]){let wt=n.hull==="cat"?r.reduce((M,Z)=>ie*Z.y0>ie*M.y0?Z:M):u,pe=(M,Z)=>{let bt=wt.y0*ie+wt.hb(M-wt.x0,Z-wt.z0);return!l&&Z>Kt&&M<o*(n.hull==="cat"?.97:.86)&&(bt=Math.max(bt,d(M))),bt};if(pe(K,F)<=.1)continue;let Xt=new Oe(Ot*2,Ot,16,6),$t=Xt.attributes.position;for(let M=0;M<$t.count;M++){let Z=$t.getX(M),bt=$t.getY(M),_t=K+Z*ie,Pt=F+bt;$t.setXYZ(M,_t,Pt,ie*(pe(_t,Pt)+.06))}Xt.computeVertexNormals();let L=new Te(Xt,re);L.renderOrder=2,i.add(L)}}if(n.name&&l){let $=ly(n.name.slice(0,24)),K=Math.min(u.hb(.05,c*.95)*1.6,14),vt=K/8,ut=new Te(new Oe(K,vt),new Zn({map:$,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));ut.position.set(-.03,Math.min(c*.86,a+(c-a)*.6),0),ut.rotation.y=-Math.PI/2,i.add(ut)}let gt=[{id:"house",a:R,b:D}];C>0&&gt.push({id:"hangar",a:b,b:O}),(v==="heli"||v==="helideck"||v==="uav")&&gt.push({id:"flight",a:x,b});let ot=new Bn,Et=m.map($=>(ot.makeEmpty(),$.objs.forEach(K=>ot.expandByObject(K)),{slot:$.slot,base:$.base,a:ot.min.x,b:ot.max.x,w:Math.max(Math.abs(ot.min.z),Math.abs(ot.max.z)),objs:$.objs,bad:[]}));Et.forEach(($,K)=>{gt.forEach(ut=>{!($.slot==="AF"&&ut.id==="flight")&&$.a<ut.b-.3&&$.b>ut.a+.3&&$.bad.push(ut.id)}),Et.forEach((ut,Ot)=>{Ot!==K&&$.a<ut.b-.2&&$.b>ut.a+.2&&$.bad.push("item:"+ut.slot)});let vt=($.a+$.b)/2;($.b>u.stemX(f(Math.min(o,$.b)))-.3||$.w>p(Math.min(o*.999,$.b))+.4||$.a<.2)&&$.bad.push("edge")});let St=Et.filter($=>$.bad.length);return St.forEach($=>{let K=new Bn;$.objs.forEach(F=>K.expandByObject(F));let vt=K.getSize(new H),ut=K.getCenter(new H),Ot=new Te(new an(vt.x+.4,vt.y+.4,vt.z+.4),new ui({color:16726832,transparent:!0,opacity:.32,depthWrite:!1}));Ot.position.copy(ut),Ot.userData.slot=$.slot,Ot.userData.warn=!0,i.add(Ot)}),i.userData={anim:s,mastTop:Mt,xa:R,xb:D,length:o,items:Et.map(({objs:$,...K})=>K),conflicts:St.map($=>({slot:$.slot,bad:$.bad})),deckZ:f},i}function Zs(n,t,e,i,s){let r=ze[n];if(!r)return null;switch(r.kind){case"gun":return yf(t,r.cal,s);case"rws":return Mf(t,!r.small,s);case"ciws":return Sf(t);case"sam":return bf(t);case"vls":return wf(t,r.cells);case"ssm":return Ef(t,r.n);case"eoir":return gf(t);case"radar":return bl(t,e,2.4);case"bay":{let a=new ee,o=sa(t);o.position.z=-1.4;let c=sa(t);return c.position.z=1.4,a.add(o,c),a}default:return null}}function Lf(n,t,e){let i=t[n]||t.haze,s=aa(256,256,(o,c,l)=>{let h=o.createImageData(c,l);for(let u=0;u<h.data.length;u+=4){let d=200+Math.random()*55;h.data[u]=h.data[u+1]=h.data[u+2]=d,h.data[u+3]=255}o.putImageData(h,0,0)});s.colorSpace=Vn,s.wrapS=s.wrapT=Yn,s.repeat.set(6,6);let r=o=>new Zn(Object.assign({roughness:.62,metalness:.18,roughnessMap:s,envMapIntensity:.7},o)),a=aa(256,256,(o,c,l)=>{o.fillStyle="#4b5258",o.fillRect(0,0,c,l),o.fillStyle="#1b1e21";for(let h=0;h<4;h++)for(let u=0;u<5;u++)o.beginPath(),o.arc(30+u*49,40+h*58,18,0,7),o.fill()});return{paint:i,hull:r({vertexColors:!0,color:"#ffffff"}),deck:r({color:i.deck,roughness:.85,metalness:.05,side:bn}),deckDark:r({color:"#3a3f44",roughness:.8}),hatch:r({color:"#5d656c",roughness:.7}),sup:r({color:new te(i.hull).offsetHSL(0,-.02,.03)}),metal:r({color:"#3f454a",roughness:.45,metalness:.6}),dark:r({color:"#121417",roughness:.3,metalness:.4}),glass:new Zn({color:"#0b1219",roughness:.08,metalness:.9,envMapIntensity:1.2}),panel:r({color:"#2b3036",roughness:.5,metalness:.3,side:bn}),white:r({color:"#e9ebe8",roughness:.5,metalness:.05}),black:r({color:"#1a1c1e",roughness:.7,metalness:.1}),door:r({color:"#4c5359",roughness:.7}),canister:r({color:"#7b8389",roughness:.55}),container:r({color:"#6b7768",roughness:.7}),containerDark:r({color:"#566152",roughness:.75}),boat:r({color:"#7d858b",roughness:.6}),heli:r({color:"#6f777e",roughness:.55}),cells:new Zn({map:a,roughness:.7})}}var Df={type:"change"},Th={type:"start"},Uf={type:"end"},wl=new qi,Nf=new Ye,hy=Math.cos(70*Re.DEG2RAD),He=new H,gn=2*Math.PI,ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Eh=1e-6,El=class extends kr{constructor(t,e=null){super(t,e),this.state=ve.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Li.ROTATE,MIDDLE:Li.DOLLY,RIGHT:Li.PAN},this.touches={ONE:Di.ROTATE,TWO:Di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new yn,this._lastTargetPosition=new H,this._quat=new yn().setFromUnitVectors(t.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Bs,this._sphericalDelta=new Bs,this._scale=1,this._panOffset=new H,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new H,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=dy.bind(this),this._onPointerDown=uy.bind(this),this._onPointerUp=fy.bind(this),this._onContextMenu=yy.bind(this),this._onMouseWheel=gy.bind(this),this._onKeyDown=_y.bind(this),this._onTouchStart=xy.bind(this),this._onTouchMove=vy.bind(this),this._onMouseDown=py.bind(this),this._onMouseMove=my.bind(this),this._interceptControlDown=My.bind(this),this._interceptControlUp=Sy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ve.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Df),this.update(),this.state=ve.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;He.copy(e).sub(this.target),He.applyQuaternion(this._quat),this._spherical.setFromVector3(He),this.autoRotate&&this.state===ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=gn:i>Math.PI&&(i-=gn),s<-Math.PI?s+=gn:s>Math.PI&&(s-=gn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(He.setFromSpherical(this._spherical),He.applyQuaternion(this._quatInverse),e.copy(this.target).add(He),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=He.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new H(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new H(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=He.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(wl.origin.copy(this.object.position),wl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wl.direction))<hy?this.object.lookAt(this.target):(Nf.setFromNormalAndCoplanarPoint(this.object.up,this.target),wl.intersectPlane(Nf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Eh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Eh||this._lastTargetPosition.distanceToSquared(this.target)>Eh?(this.dispatchEvent(Df),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?gn/60*this.autoRotateSpeed*t:gn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){He.setFromMatrixColumn(e,0),He.multiplyScalar(-t),this._panOffset.add(He)}_panUp(t,e){this.screenSpacePanning===!0?He.setFromMatrixColumn(e,1):(He.setFromMatrixColumn(e,0),He.crossVectors(this.object.up,He)),He.multiplyScalar(t),this._panOffset.add(He)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;He.copy(s).sub(this.target);let r=He.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new At,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function uy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function dy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function fy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Uf),this.state=ve.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function py(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Li.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ve.DOLLY;break;case Li.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ve.ROTATE}break;case Li.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ve.PAN}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Th)}function my(n){switch(this.state){case ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function gy(n){this.enabled===!1||this.enableZoom===!1||this.state!==ve.NONE||(n.preventDefault(),this.dispatchEvent(Th),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Uf))}function _y(n){this.enabled!==!1&&this._handleKeyDown(n)}function xy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Di.ROTATE:if(this.enableRotate===!1){this.state=ve.NONE;break}this._handleTouchStartRotate(n),this.state=ve.TOUCH_ROTATE;break;case Di.PAN:if(this.enablePan===!1){this.state=ve.NONE;break}this._handleTouchStartPan(n),this.state=ve.TOUCH_PAN;break;default:this.state=ve.NONE}break;case 2:switch(this.touches.TWO){case Di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ve.TOUCH_DOLLY_PAN;break;case Di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ve.TOUCH_DOLLY_ROTATE;break;default:this.state=ve.NONE}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Th)}function vy(n){switch(this._trackPointer(n),this.state){case ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ve.NONE}}function yy(n){this.enabled!==!1&&n.preventDefault()}function My(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Sy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Tl=class extends Te{constructor(t,e={}){super(t),this.isWater=!0;let i=this,s=e.textureWidth!==void 0?e.textureWidth:512,r=e.textureHeight!==void 0?e.textureHeight:512,a=e.clipBias!==void 0?e.clipBias:0,o=e.alpha!==void 0?e.alpha:1,c=e.time!==void 0?e.time:0,l=e.waterNormals!==void 0?e.waterNormals:null,h=e.sunDirection!==void 0?e.sunDirection:new H(.70707,.70707,0),u=new te(e.sunColor!==void 0?e.sunColor:16777215),d=new te(e.waterColor!==void 0?e.waterColor:8355711),f=e.eye!==void 0?e.eye:new H(0,0,0),p=e.distortionScale!==void 0?e.distortionScale:20,_=e.side!==void 0?e.side:Jn,g=e.fog!==void 0?e.fog:!1,m=new Ye,S=new H,T=new H,v=new H,w=new Me,C=new H(0,0,-1),x=new Ee,b=new H,O=new H,D=new Ee,P=new Me,U=new Ze,R=new hn(s,r,{type:wn}),y={name:"MirrorShader",uniforms:ns.merge([Bt.fog,Bt.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new Me},sunColor:{value:new te(8355711)},sunDirection:{value:new H(.70707,.70707,0)},eye:{value:new H},waterColor:{value:new te(5592405)}}]),vertexShader:`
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
				}`},A=new dn({name:y.name,uniforms:ns.clone(y.uniforms),vertexShader:y.vertexShader,fragmentShader:y.fragmentShader,lights:!0,side:_,fog:g});A.uniforms.mirrorSampler.value=R.texture,A.uniforms.textureMatrix.value=P,A.uniforms.alpha.value=o,A.uniforms.time.value=c,A.uniforms.normalSampler.value=l,A.uniforms.sunColor.value=u,A.uniforms.waterColor.value=d,A.uniforms.sunDirection.value=h,A.uniforms.distortionScale.value=p,A.uniforms.eye.value=f,i.material=A,i.onBeforeRender=function(N,I,G){if(T.setFromMatrixPosition(i.matrixWorld),v.setFromMatrixPosition(G.matrixWorld),w.extractRotation(i.matrixWorld),S.set(0,0,1),S.applyMatrix4(w),b.subVectors(T,v),b.dot(S)>0)return;b.reflect(S).negate(),b.add(T),w.extractRotation(G.matrixWorld),C.set(0,0,-1),C.applyMatrix4(w),C.add(v),O.subVectors(T,C),O.reflect(S).negate(),O.add(T),U.position.copy(b),U.up.set(0,1,0),U.up.applyMatrix4(w),U.up.reflect(S),U.lookAt(O),U.far=G.far,U.updateMatrixWorld(),U.projectionMatrix.copy(G.projectionMatrix),P.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),P.multiply(U.projectionMatrix),P.multiply(U.matrixWorldInverse),m.setFromNormalAndCoplanarPoint(S,T),m.applyMatrix4(U.matrixWorldInverse),x.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let B=U.projectionMatrix;D.x=(Math.sign(x.x)+B.elements[8])/B.elements[0],D.y=(Math.sign(x.y)+B.elements[9])/B.elements[5],D.z=-1,D.w=(1+B.elements[10])/B.elements[14],x.multiplyScalar(2/x.dot(D)),B.elements[2]=x.x,B.elements[6]=x.y,B.elements[10]=x.z+1-a,B.elements[14]=x.w,f.setFromMatrixPosition(G.matrixWorld);let k=N.getRenderTarget(),z=N.xr.enabled,Y=N.shadowMap.autoUpdate;i.visible=!1,N.xr.enabled=!1,N.shadowMap.autoUpdate=!1,N.setRenderTarget(R),N.state.buffers.depth.setMask(!0),N.autoClear===!1&&N.clear(),N.render(I,U),i.visible=!0,N.xr.enabled=z,N.shadowMap.autoUpdate=Y,N.setRenderTarget(k);let it=G.viewport;it!==void 0&&N.state.viewport(it)}}};var oa=class n extends Te{constructor(){let t=n.SkyShader,e=new dn({name:t.name,uniforms:ns.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Je,depthWrite:!1});super(new an(1,1,1),e),this.isSky=!0}};oa.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new H},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};function Ff(n,t){let e=new fl({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.toneMapping=zr,e.toneMappingExposure=.5,e.shadowMap.enabled=!0,e.shadowMap.type=Zi,n.prepend(e.domElement),e.domElement.className="wb-canvas";let i=new Ps,s=new Ze(38,16/9,.3,3e4),r=new El(s,e.domElement);r.enableDamping=!0,r.dampingFactor=.08,r.maxPolarAngle=Math.PI*.492,r.autoRotateSpeed=.6;let a=new oa;a.scale.setScalar(2e4);let o=a.material.uniforms;o.turbidity.value=3.5,o.rayleigh.value=1.1,o.mieCoefficient.value=.004,o.mieDirectionalG.value=.82;let c=new Xs(e),l=new Ps,h=null,u=new Ir().load(t+"assets/img/waternormals.jpg",q=>{q.wrapS=q.wrapT=Yn});u.wrapS=u.wrapT=Yn;let d=null,f=0;function p(q){d&&(i.remove(d),d.geometry.dispose(),d.material.dispose()),d=new Tl(new Oe(24e3,24e3),{textureWidth:q,textureHeight:q,waterNormals:u,sunDirection:new H,sunColor:16777215,waterColor:337462,distortionScale:3.2,fog:!1,alpha:1}),d.rotation.x=-Math.PI/2,d.material.uniforms.size.value=2.2,i.add(d),f=q}p(512);let _=new Fr(16777215,3);_.castShadow=!0,_.shadow.mapSize.set(2048,2048),_.shadow.bias=-4e-4,_.shadow.normalBias=.04,i.add(_,_.target);let g=new Dr(12572394,1911347,.35);i.add(g);let m=new ee;i.add(m);let S=null,T=100,v=4,w=10;function C(q){let j=document.createElement("canvas");j.width=512,j.height=256;let lt=j.getContext("2d");lt.fillStyle="#000",lt.fillRect(0,0,512,256);for(let rt=0;rt<2600;rt++){let J=Math.random(),gt=q==="wake"?.08+J*.92:.25+J*.75,ot=.5+(Math.random()-.5)*gt*(q==="wake"?1:.9),Et=(q==="wake"?(1-J)*.5:(1-J)*.6)*Math.random();lt.fillStyle=`rgba(255,255,255,${Et})`,!(q==="bow"&&J<.04)&&(lt.beginPath(),lt.ellipse(J*512,ot*256,3+Math.random()*10,1+Math.random()*3,0,0,7),lt.fill())}let pt=new $i(j);return pt.wrapS=Yn,pt.colorSpace=$e,pt}let x=new ui({map:C("wake"),transparent:!0,depthWrite:!1,opacity:0,blending:Hs,toneMapped:!1}),b=new ui({map:C("bow"),transparent:!0,depthWrite:!1,opacity:0,blending:Hs,toneMapped:!1}),O=new Te(new Oe(1,1),x);O.rotation.x=-Math.PI/2,O.position.y=.06,i.add(O);let D=new Te(new Oe(1,1),b),P=D.clone();[D,P].forEach(q=>{q.rotation.x=-Math.PI/2,q.position.y=.07,i.add(q)});let U={elev:18,azim:200,sea:2,speed:.5,quality:"high",running:!0},R=new H;function y(){let q=Re.degToRad(90-U.elev),j=Re.degToRad(U.azim);R.setFromSphericalCoords(1,q,j),o.sunPosition.value.copy(R),d.material.uniforms.sunDirection.value.copy(R).normalize();let lt=Re.clamp(U.elev/25,0,1);_.color.setRGB(1,.72+.28*lt,.5+.5*lt),_.intensity=.6+2.6*Re.clamp(U.elev/20,0,1),g.intensity=.3+.15*Re.clamp(U.elev/30,0,1),e.toneMappingExposure=.36+.06*Re.clamp(U.elev/30,0,1),a.removeFromParent(),l.add(a),h&&h.dispose(),h=c.fromScene(l),i.environment=h.texture,l.remove(a),i.add(a),A()}function A(){let q=Math.max(60,T*1.2);_.position.copy(R).multiplyScalar(q*2).add(new H(0,0,0)),_.target.position.set(0,w*.5,0);let j=_.shadow.camera,lt=T*.62+8;j.left=-lt,j.right=lt,j.top=lt,j.bottom=-lt,j.near=1,j.far=q*4,j.updateProjectionMatrix()}function N(q){U.sea=q,d.material.uniforms.distortionScale.value=1.2+q*1.1,d.material.uniforms.size.value=3.2-q*.35}function I(q){U.speed=q}function G(q,j){S&&(m.remove(S),B(S)),S=q,T=j.L,v=j.T,w=j.D,S.position.set(-T/2,-v,0),m.add(S);let lt=(j.B||T/7)/2;O.scale.set(T*2.6,lt*7,1),O.position.x=-T/2-T*1.25,D.scale.set(T*.42,lt*1.5,1),P.scale.copy(D.scale),D.position.set(T*.22,.07,lt*.95),P.position.set(T*.22,.07,-lt*.95),D.rotation.z=.12,P.rotation.z=-.12,r.minDistance=Math.max(6,T*.35),r.maxDistance=Math.max(80,T*7),A()}function B(q){q.traverse(j=>{j.geometry&&j.geometry.dispose(),j.material&&j.material.map&&j.material.map.isCanvasTexture&&j.material.map.dispose()})}let k={hero:[1.05,.22,.85],side:[.02,.12,1.25],bow:[1.25,.18,.35],stern:[-1.1,.3,.65],top:[.01,1.35,.02],low:[.85,.035,.7]};function z(q){let j=k[q]||k.hero,lt=Math.max(14,T*.78)*Math.max(1,1.5/Math.max(.3,s.aspect));s.position.set(j[0]*lt,Math.max(1.2,j[1]*lt),j[2]*lt),r.target.set(T*.02,w*.35+(q==="top"?0:T*.02),0),r.update()}function Y(){let q=n.clientWidth,j=n.clientHeight;!q||!j||(e.setSize(q,j,!1),s.aspect=q/j,s.updateProjectionMatrix())}new ResizeObserver(Y).observe(n);function it(q){U.quality=q,e.setPixelRatio(q==="high"?Math.min(window.devicePixelRatio||1,2):1),e.shadowMap.enabled=q==="high",_.castShadow=q==="high",i.traverse(j=>{j.material&&(j.material.needsUpdate=!0)}),(q==="high"?512:256)!==f&&(p(q==="high"?512:256),N(U.sea),y()),Y()}let W=new Or,et=0,ht=!0;new IntersectionObserver(q=>{ht=q[0].isIntersecting}).observe(n);function yt(){if(requestAnimationFrame(yt),W.update(),!ht||document.hidden)return;let q=Math.min(.05,W.getDelta());et+=q,d.material.uniforms.time.value+=q*(.35+U.sea*.12);let j=U.sea/5,lt=Math.min(1,40/Math.max(10,T));m.rotation.x=Math.sin(et*.55)*.05*j*(.4+lt)+Math.sin(et*.21)*.01*j,m.rotation.z=Math.sin(et*.43+1)*.02*j*(.3+lt),m.position.y=Math.sin(et*.5)*.25*j*(.5+lt);let pt=U.speed;x.opacity=Math.min(.9,pt*1.2),b.opacity=Math.min(.85,pt*1.1),x.map.offset.x+=q*.05*pt,b.map.offset.x-=q*.25*pt,S&&S.userData.anim.forEach(rt=>{rt.o.rotation.y+=q*rt.s}),r.update(),e.render(i,s)}function Mt(q=2){let j=e.getPixelRatio(),lt=n.clientWidth,pt=n.clientHeight;e.setPixelRatio(Math.min(4,j*q)),e.setSize(lt,pt,!1),e.render(i,s);let rt=e.domElement.toDataURL("image/png");return e.setPixelRatio(j),e.setSize(lt,pt,!1),e.render(i,s),rt}return y(),N(U.sea),Y(),yt(),{renderer:e,scene:i,camera:s,controls:r,setShip:G,view:z,snapshot:Mt,setQuality:it,setSea:N,setSpeed:I,setSun(q,j){U.elev=q,j!=null&&(U.azim=j),y()},autoRotate(q){r.autoRotate=q},get state(){return U}}}function by(n,t,e){let i=t/n.L,s=n.keel(i),r=n.deckH(i),a=[];for(let c=0;c<=e;c++){let l=s+(r-s)*c/e;a.push([n.hb(t,Math.min(r-1e-6,l)),l])}let o=[];a.forEach(([c,l])=>o.push([n.y0+c,n.z0+l]));for(let c=a.length-1;c>=0;c--)o.push([n.y0-a[c][0],n.z0+a[c][1]]);return o}function wy(n,t,e,i){let s=[],r=n.length,a=h=>t*h[0]+e*h[1]-i;for(let h=0;h<r;h++){let u=n[h],d=n[(h+1)%r],f=a(u),p=a(d);if(f<=0&&s.push(u),f<=0!=p<=0){let _=f/(f-p);s.push([u[0]+(d[0]-u[0])*_,u[1]+(d[1]-u[1])*_])}}let o=0,c=0,l=0;for(let h=0,u=s.length;h<u;h++){let d=s[h],f=s[(h+1)%u],p=d[0]*f[1]-f[0]*d[1];o+=p,c+=(d[0]+f[0])*p,l+=(d[1]+f[1])*p}return o/=2,Math.abs(o)<1e-9?{A:0,y:0,z:0}:{A:Math.abs(o),y:c/(6*o),z:l/(6*o)}}function Ey(n,t=30,e=20){let i=[];for(let s of n){let r=s.L/t;for(let a=0;a<t;a++)i.push({dx:r,poly:by(s,(a+.5)*r,e)})}return i}function Ah(n,t,e,i){let s=0,r=0,a=0;for(let o of n){let c=wy(o.poly,t,e,i);s+=c.A*o.dx,r+=c.A*c.y*o.dx,a+=c.A*c.z*o.dx}return{V:s,y:s?r/s:0,z:s?a/s:0}}function Al(n,t,e,i=2.5,s=80){let r=Ey(n),a=Ah(r,0,1,t).V,o=0,c=0;r.forEach(h=>h.poly.forEach(([u,d])=>{o=Math.max(o,d),c=Math.max(c,Math.abs(u))}));let l=[];for(let h=0;h<=s+1e-9;h+=i){let u=h*Math.PI/180,d=-Math.sin(u),f=Math.cos(u),p=-c-1,_=o+c+1,g=null;for(let m=0;m<28;m++){let S=(p+_)/2;g=Ah(r,d,f,S),g.V<a?p=S:_=S}g=Ah(r,d,f,(p+_)/2),l.push({deg:h,gz:g.y*Math.cos(u)+(g.z-e)*Math.sin(u)})}return l}function Cl(n,t,e){let i=Math.PI/180,s=(l,h)=>{let u=0;for(let d=0;d<n.length-1;d++){let f=n[d],p=n[d+1];if(p.deg<=l||f.deg>=h)continue;let _=Math.max(l,f.deg),g=Math.min(h,p.deg),m=S=>f.gz+(p.gz-f.gz)*(S-f.deg)/(p.deg-f.deg);u+=.5*(m(_)+m(g))*(g-_)*i}return u},r=n[0];n.forEach(l=>{l.gz>r.gz&&(r=l)});let a=Math.max(...n.filter(l=>l.deg>=30).map(l=>l.gz)),o=null;for(let l=1;l<n.length;l++)if(n[l].gz<0&&n[l-1].gz>=0&&n[l].deg>5){o=n[l-1].deg+(n[l].deg-n[l-1].deg)*n[l-1].gz/(n[l-1].gz-n[l].gz);break}let c=[{id:"a30",val:s(0,30),min:.055,unit:"m\xB7rad",d:2},{id:"a40",val:s(0,40),min:.09,unit:"m\xB7rad",d:3},{id:"a3040",val:s(30,40),min:.03,unit:"m\xB7rad",d:3},{id:"gz30",val:a,min:.2,unit:"m",d:2},{id:"amax",val:r.deg,min:e?10:25,unit:"\xB0",d:0},{id:"gm",val:t,min:.15,unit:"m",d:2}];return c.forEach(l=>{l.ok=l.val>=l.min}),{items:c,pass:c.every(l=>l.ok),maxGz:r.gz,maxDeg:r.deg,vanish:o}}var Ch=(n,t,e)=>Sl(n.parts,n.h,e,t.hull).PE/$s[t.prop].eta*1.15;function Rh(n,t,e){let i=[];for(let s=4;s<=e+1e-9;s+=Math.max(.5,e/40))i.push({v:s,P:Ch(t,n,s)});return i}function Of(n,t,e){let i=2,s=70;if(Ch(t,n,s)<=e)return s;for(let r=0;r<40;r++){let a=(i+s)/2;Ch(t,n,a)<=e?i=a:s=a}return i}function Ty(n,t){return n.GM>0?2*(.373+.023*(t/n.h.T)-.043*(n.h.Lwl/100))*t/Math.sqrt(n.GM):NaN}function Ay(n,t){let e=Al(t.parts,t.h.T,t.KG+.1);return{gz:e,imo:Cl(e,t.GM,n.hull!=="mono")}}function Ph(n,t){let e=Ay(n,t);return{r:t,st:e,coefs:ea(t.parts,t.h),roll:Ty(t,n.hull==="mono"?n.B:t.h.Bwl)}}function Bf(n){let t=JSON.parse(JSON.stringify(n));return delete t.lines,delete t.form,delete t._Td,gi(t)}var kf={mono:[{id:"slender",LB:8.6,BD:1.6,LBs:4.6,BDs:1.9},{id:"balanced",LB:7.4,BD:1.62,LBs:3.9,BDs:1.9},{id:"stable",LB:6.2,BD:1.7,LBs:3.4,BDs:2}],cat:[{id:"slender",LB:3.9,BD:2.6,LBs:3.9,BDs:2.6},{id:"balanced",LB:3.3,BD:2.7,LBs:3.3,BDs:2.7},{id:"stable",LB:2.8,BD:2.8,LBs:2.8,BDs:2.8}],tri:[{id:"slender",LB:4.6,BD:3.2,LBs:4.6,BDs:3.2},{id:"balanced",LB:4,BD:3.3,LBs:4,BDs:3.3},{id:"stable",LB:3.4,BD:3.4,LBs:3.4,BDs:3.4}]},Cy=n=>n.eq.AF==="heli"?90:n.eq.AF==="helideck"?70:n.eq.AF==="uav"?38:12,zf=n=>Math.round(n*10)/10;function Ry(n,t,e){let i=n.hull==="mono"?Math.min(1,Math.max(0,(e-18)/52)):1,s=t.LBs+(t.LB-t.LBs)*i,r=t.BDs+(t.BD-t.BDs)*i,a=zf(Math.min(40,Math.max(3,e/s))),o=zf(Math.min(20,Math.max(1.5,a/r)));return Object.assign(JSON.parse(JSON.stringify(n)),{L:Math.round(e),B:a,D:o})}var Hf=n=>n.checks.every(t=>t.ok);function Gf(n,t){let i=(kf[n.hull]||kf.mono).map(r=>({s:r,L:Math.max(Cy(n),n.hull==="mono"?12:14),done:!1,hit:null})),s=220;return new Promise(r=>{function a(){let o=performance.now();for(;performance.now()-o<30;){let l=i.find(d=>!d.done);if(!l)break;let h=Ry(n,l.s,l.L);h._fast=!0;let u=gi(h);if(Hf(u)){delete h._fast;let d=gi(h),f=Cl(Al(d.parts,d.h.T,d.KG+.1,5,60),d.GM,h.hull!=="mono");if(Hf(d)&&f.pass){l.hit={d:h,r:d,shape:l.s.id},l.done=!0;continue}}l.L=l.L<40?l.L+1:l.L*1.03,l.L>s&&(l.done=!0)}let c=i.reduce((l,h)=>l+(h.done?1:Math.min(.95,(h.L-12)/(s-12))),0)/i.length;t&&t(c),i.every(l=>l.done)?r(i.map(l=>l.hit).filter(Boolean)):setTimeout(a,0)}a()})}var Py="http://www.w3.org/2000/svg",Ks=(n,t,e)=>Math.max(t,Math.min(e,n)),Iy=n=>Math.round(n*1e3)/1e3,Oi={plan:[.05,1],rake:[0,2.5],cut:[0,1],sheer:[0,.5],flare:[0,.6],qAft:[.7,10],qMid:[.7,10],qFwd:[.7,10]};function Vf(n){return n?[...n.plan,n.rake,n.cut,n.sheer,n.flare,n.qAft,n.qMid,n.qFwd].map(t=>Iy(t)).join("_"):""}function Wf(n){let t=String(n||"").split("_").map(Number);if(t.length!==rs.length+7||t.some(s=>!isFinite(s)))return null;let e=rs.length,i={plan:t.slice(0,e).map(s=>Ks(s,...Oi.plan))};return["rake","cut","sheer","flare","qAft","qMid","qFwd"].forEach((s,r)=>{i[s]=Ks(t[e+r],...Oi[s])}),i}function De(n,t,e){let i=document.createElementNS(Py,n);for(let s in t)i.setAttribute(s,t[s]);return e&&e.appendChild(i),i}var Js=n=>n.map((t,e)=>(e?"L":"M")+t[0].toFixed(1)+" "+t[1].toFixed(1)).join("");function Xf(n,t,e,i){n.innerHTML="";let s=360,r={},a=(f,p,_,g)=>{let m=document.createElement("div");m.className="wb-ln",m.innerHTML=`<div class="wb-ln-h"><b>${_}</b><span>${g}</span></div>`;let S=De("svg",{viewBox:`0 0 ${s} ${p}`,class:"wb-ln-svg",role:"img","aria-label":_});m.appendChild(S),n.appendChild(m),r[f]={svg:S,h:p}};a("plan",120,i.lnPlan,i.lnPlanHint),a("prof",120,i.lnProf,i.lnProfHint),a("body",150,i.lnBody,i.lnBodyHint);let o=document.createElement("div");o.className="wb-ln-coef",n.appendChild(o);let c=null,l=null,h=()=>{let f=t();return f.lines?JSON.parse(JSON.stringify(f.lines)):af(f.hull,f.L)};function u(){let f=t();c=h();let p=Ui(f.hull,f.L,f.B,f.D,c),_=p[0],g=_.L,m=_.D,S=_.b/2,T=_.deckH(1),v=f._T||m*.5;{let{svg:w,h:C}=r.plan;w.innerHTML="";let x=14,b=(s-2*x)/g,O=C/2,D=Math.min((C/2-12)/S,b*3.2),P=I=>Math.min(_.deckH(I/g),m)*.999,U=Math.min(v,m*.99),R=[],y=[];for(let I=0;I<=80;I++){let G=g*I/80;R.push([x+G*b,O-_.hb(G,P(G))*D]),y.push([x+G*b,O-_.hb(G,U)*D])}let A=R.map(([I,G])=>[I,2*O-G]).reverse();De("path",{d:Js(R.concat(A))+"Z",class:"ln-fill"},w),De("path",{d:Js(y),class:"ln-wl"},w),De("path",{d:Js(y.map(([I,G])=>[I,2*O-G])),class:"ln-wl"},w),De("line",{x1:x,x2:s-x,y1:O,y2:O,class:"ln-cl"},w);let N=_.stemX(m);rs.forEach((I,G)=>{let B=I*N,k=O-c.plan[G]*S*D;De("line",{x1:x+B*b,x2:x+B*b,y1:O,y2:O-S*D,class:"ln-st"},w);let z=De("circle",{cx:x+B*b,cy:k,r:7,class:"ln-h"},w);z.dataset.k="plan",z.dataset.i=G,z._map=(Y,it)=>{c.plan[G]=Ks((O-it)/(S*D),...Oi.plan)}}),De("text",{x,y:C-4,class:"ln-t"},w).textContent=v.lnAft,De("text",{x:s-x,y:C-4,class:"ln-t","text-anchor":"end"},w).textContent=v.lnFwd}{let{svg:w,h:C}=r.prof;w.innerHTML="";let x=14,b=(s-2*x)/g,O=Math.min((C-26)/(T*1.05),b*3.2),D=C-14,P=(I,G)=>[x+I*b,D-G*O],U=[],R=[];for(let I=0;I<=80;I++){let G=I/80;U.push(P(Math.min(G*g,_.stemX(_.keel(G)+.001)),_.keel(G))),R.push(P(G*g,_.deckH(G)))}let y=[];for(let I=0;I<=20;I++){let G=T*I/20;y.push(P(_.stemX(G),G))}let A=[P(0,_.deckH(0)),P(0,_.keel(0)),...U.filter(([I])=>I<P(_.stemX(0),0)[0]),...y,...R.slice().reverse()];De("path",{d:Js(A)+"Z",class:"ln-fill"},w),De("line",{x1:x-6,x2:s-x+6,y1:D-v*O,y2:D-v*O,class:"ln-wl"},w),[{k:"rake",x:_.stemX(T),z:T,map:I=>{c.rake=Ks((g-(I-x)/b)/T,...Oi.rake)}},{k:"sheer",x:g*.82,z:_.deckH(.82),map:(I,G)=>{c.sheer=Ks(((D-G)/O/m-1)/.4096,...Oi.sheer)}},{k:"cut",x:0,z:_.keel(0),map:(I,G)=>{c.cut=Ks((D-G)/O/(.4*m),...Oi.cut)}}].forEach(I=>{let[G,B]=P(I.x,I.z),k=De("circle",{cx:G,cy:B,r:7,class:"ln-h"},w);k.dataset.k=I.k,k._map=I.map}),De("text",{x,y:12,class:"ln-t"},w).textContent=v.lnStern,De("text",{x:s-x,y:12,class:"ln-t","text-anchor":"end"},w).textContent=v.lnBow}{let{svg:w,h:C}=r.body;w.innerHTML="";let x=s/2,b=C-12,O=Math.min((s/2-16)/(S*1.15),(C-22)/(T*1.02)),D=(y,A)=>[x+y*O,b-A*O];De("line",{x1:x,x2:x,y1:6,y2:C-4,class:"ln-cl"},w),De("line",{x1:8,x2:s-8,y1:b-v*O,y2:b-v*O,class:"ln-wl"},w);let P=(y,A)=>{let N=y*g,I=_.keel(y),G=_.deckH(y),B=[];for(let k=0;k<=30;k++){let z=I+(G-I)*k/30,Y=_.hb(N,Math.min(G-1e-6,z));B.push(D(A*Y,z))}return B};[.02,.1,.2,.3,.4,.5].forEach(y=>De("path",{d:Js(P(y,-1)),class:y===.5?"ln-mid":"ln-sec"},w)),[.5,.6,.7,.8,.9,.95].forEach(y=>De("path",{d:Js(P(y,1)),class:y===.5?"ln-mid":"ln-sec"},w));let U=(y,A,N)=>{let I=Oi[y][0],G=Oi[y][1],B=z=>A(Ui(f.hull,f.L,f.B,f.D,Object.assign({},c,{[y]:z}))[0]),k=B(G)>B(I);for(let z=0;z<24;z++){let Y=(I+G)/2;B(Y)<N===k?I=Y:G=Y}c[y]=(I+G)/2},R=(y,A,N,I)=>{let G=et=>{let ht=et.keel(A),yt=et.deckH(A);return et.hb(A*g,I<1?ht+(yt-ht)*I:yt-1e-6)},B=_.keel(A),k=_.deckH(A),z=I<1?B+(k-B)*I:k,[Y,it]=D(N*G(_),z),W=De("circle",{cx:Y,cy:it,r:7,class:"ln-h"},w);W.dataset.k=y,W._map=et=>U(y,G,Math.abs(et-x)/O)};R("qAft",.2,-1,.5),R("qMid",.5,1,.5),R("qFwd",.8,1,.5),R("flare",.9,1,1),De("text",{x:10,y:14,class:"ln-t"},w).textContent=v.lnAftSt,De("text",{x:s-10,y:14,class:"ln-t","text-anchor":"end"},w).textContent=v.lnFwdSt}}function d(f,p){let _=f.createSVGPoint();return _.x=p.clientX,_.y=p.clientY,_.matrixTransform(f.getScreenCTM().inverse())}return Object.values(r).forEach(({svg:f})=>{f.addEventListener("pointerdown",_=>{let g=_.target.closest(".ln-h");g&&(_.preventDefault(),f.setPointerCapture(_.pointerId),l={svg:f,k:g.dataset.k,i:g.dataset.i,map:g._map},g.classList.add("on"))}),f.addEventListener("pointermove",_=>{if(!l||l.svg!==f)return;let g=d(f,_);l.map(g.x,g.y),e(JSON.parse(JSON.stringify(c))),u();let m=[...f.querySelectorAll(".ln-h")].find(S=>S.dataset.k===l.k&&S.dataset.i===l.i);m&&(m.classList.add("on"),l.map=m._map)});let p=()=>{l&&(l=null,e(JSON.parse(JSON.stringify(c)),!0))};f.addEventListener("pointerup",p),f.addEventListener("pointercancel",p)}),{draw:u,setCoefs(f){o.innerHTML=f}}}var Ly="http://www.w3.org/2000/svg",un=(n,t,e)=>Math.max(t,Math.min(e,n)),ca=n=>Math.round(n*1e4)/1e4,la=["Cp","Cm","lcb","cwp","iE","wT","tT","rake","sheer","flare","fore"];function qf(n){return n?[...la.map(t=>ca(n[t])),n.lock===!1?0:1,...Ke.map((t,e)=>ca((n.sac||[])[e]||0)),...Ke.map((t,e)=>ca((n.wl||[])[e]||0))].join("_"):""}function $f(n){let t=String(n||"").split("_").map(Number),e=la.length+1+2*Ke.length;if(t.length!==e||t.some(r=>!isFinite(r)))return null;let i={};la.forEach((r,a)=>{i[r]=un(t[a],...Pn[r])}),i.lock=t[la.length]!==0;let s=la.length+1;return i.sac=Ke.map((r,a)=>un(t[s+a],...Pn.bump)),i.wl=Ke.map((r,a)=>un(t[s+Ke.length+a],...Pn.bump)),i}function Se(n,t,e){let i=document.createElementNS(Ly,n);for(let s in t)i.setAttribute(s,t[s]);return e&&e.appendChild(i),i}var _i=n=>n.map((t,e)=>(e?"L":"M")+t[0].toFixed(1)+" "+t[1].toFixed(1)).join(""),Dy=n=>n.hull==="cat"?n.B*.3:n.hull==="tri"?Math.min(n.B*.4,n.L/8):n.B;function Ny(n){let t=n.form.Td,e=[];for(let i of[.25,.5,.75,1,1.25,1.5]){let s=t*i,r=Math.max(0,n.lwlAt?n.lwlAt(Math.min(s,t))[0]:0)+.02*n.L,a=n.stemX(s)-.02*n.L;if(a<=r)continue;let o=null,c=0,l=0,h=2e-4*n.b;for(let u=0;u<=300;u++){let d=r+(a-r)*u/300,f=n.hb(d,Math.min(s,n.deckH(d/n.L)-1e-6));if(o!==null&&Math.abs(f-o)>h){let p=Math.sign(f-o);c&&p!==c&&l++,c=p,o=f}else o===null&&(o=f)}l>1&&e.push({f:i,n:l-1})}return e}function Yf(n,t){let{T:e,f:i}=t;n.innerHTML="";let s=360,r=(R,y,A,N,I,G)=>`<div class="wb-fm"><label for="fm_${R}">${I} <b id="fm_${R}O"></b>${G?`<span class="tip" tabindex="0" data-tip="${G}">?</span>`:""}</label><input type="range" id="fm_${R}" data-k="${R}" min="${y}" max="${A}" step="${N}"></div>`,a=(R,y)=>`<label class="ck wb-fmck"><input type="checkbox" id="fm_${R}A" data-auto="${R}"> ${y}</label>`,o=document.createElement("div");o.className="wb-fmbox",o.innerHTML=`<div class="wb-fmgrid">
${r("Cp",.52,.74,.005,e.fm.Cp,e.fm.CpTip)}${r("Cm",.62,.94,.01,e.fm.Cm,e.fm.CmTip)}
${r("lcb",-6,2,.1,e.fm.lcb,e.fm.lcbTip)}
<div class="wb-fm">${a("cwp",e.fm.auto)}${r("cwp",.66,.86,.005,e.fm.cwp,e.fm.cwpTip)}</div>
<div class="wb-fm">${a("iE",e.fm.auto)}${r("iE",4,30,.5,e.fm.iE,e.fm.iETip)}</div>
${r("wT",.3,.98,.01,e.fm.wT,e.fm.wTTip)}${r("tT",0,.6,.01,e.fm.tT,e.fm.tTTip)}
${r("flare",0,.6,.01,e.fm.flare,"")}</div>
<label class="ck wb-fmlock"><input type="checkbox" id="fm_lock"> ${e.fm.lock}</label>
<div class="actions wb-fmacts"><button type="button" class="ghost" id="fm_fit">${e.fm.fit}</button><button type="button" class="ghost" id="fm_clear">${e.fm.clear}</button><button type="button" class="ghost" id="fm_reset">${e.fm.reset}</button><button type="button" class="ghost" id="fm_csv">${e.fm.csv}</button><button type="button" class="ghost" id="fm_obj">${e.fm.obj}</button></div>
<p class="hint" id="fm_msg"></p>`,n.appendChild(o);let c={},l=(R,y,A,N)=>{let I=document.createElement("div");I.className="wb-ln",I.innerHTML=`<div class="wb-ln-h"><b>${A}</b><span>${N}</span></div>`;let G=Se("svg",{viewBox:`0 0 ${s} ${y}`,class:"wb-ln-svg",role:"img","aria-label":A});I.appendChild(G),n.appendChild(I),c[R]={svg:G,h:y}};l("sac",116,e.fm.pSac,e.fm.pSacHint),l("plan",120,e.lnPlan,e.fm.pPlanHint),l("prof",120,e.lnProf,e.fm.pProfHint),l("body",150,e.lnBody,e.fm.pBodyHint);let h=document.createElement("div");h.className="wb-ln-coef",n.appendChild(h);let u=null,d=null,f=null,p=null,_="",g=R=>o.querySelector("#"+R),m=()=>{let R=t.getD(),y=vl(R.hull,R.L),A=R.form||{};for(let N in A)y[N]=Array.isArray(A[N])?A[N].slice():A[N];return y},S=R=>{let y=t.getD();return yl({L:y.L,b:Dy(y),D:y.D,Td:y._Td||y._T||y.D*.45,F:R})},T={Cp:3,Cm:2,lcb:1,cwp:3,iE:1,wT:2,tT:2,flare:2};function v(){o.querySelectorAll("input[type=range][data-k]").forEach(y=>{let A=y.dataset.k,N=u[A];A==="cwp"&&!(N>0)&&(N=d.form.got.Cwp),A==="iE"&&!(N>0)&&(N=d.form.iEset),y.value=N,y.disabled=(A==="cwp"||A==="iE")&&!(u[A]>0);let I=g("fm_"+A+"O");I&&(I.textContent=i(N,T[A])+(A==="lcb"?" %":A==="iE"?"\xB0":""))}),g("fm_cwpA").checked=!(u.cwp>0),g("fm_iEA").checked=!(u.iE>0),g("fm_lock").checked=u.lock!==!1;let R=u.cwp>0&&Math.abs(d.form.got.Cwp-u.cwp)>.004;g("fm_msg").textContent=_||(R?e.fm.cwpMiss(i(d.form.got.Cwp,3)):"")}function w(){u=m(),d=S(u),f=(u.sac||[]).some(k=>k)||(u.wl||[]).some(k=>k)?S(Object.assign({},u,{sac:[],wl:[]})):null,v();let R=d,y=R.L,A=R.b/2,N=R.form.Td,I=R.form.xs,G=R.deckH(1),B=R.curves.station;{let{svg:k,h:z}=c.sac;k.innerHTML="";let Y=14,it=(s-2*Y)/y,W=z-16,et=z-32,ht=(pt,rt)=>[Y+pt*I*it,W-rt*et],yt=[],Mt=[];for(let pt=0;pt<=120;pt++){let rt=pt/120;yt.push(ht(rt,B(rt).a)),f&&Mt.push(ht(rt,f.curves.station(rt).a))}Se("path",{d:_i([ht(0,0),...yt,ht(1,0)])+"Z",class:"ln-fill"},k),f&&Se("path",{d:_i(Mt),class:"ln-base"},k),Se("line",{x1:Y,x2:Y+I*it,y1:W,y2:W,class:"ln-cl"},k);let q=.5+R.form.got.lcb/100,[j,lt]=ht(q,0);Se("path",{d:`M${j} ${lt}l-5 8h10z`,class:"ln-lcb"},k),Ke.forEach((pt,rt)=>{if(rt===3)return;let[J,gt]=ht(pt,B(pt).a),ot=Se("circle",{cx:J,cy:gt,r:7,class:"ln-h"},k);ot.dataset.k="sac",ot.dataset.i=rt,ot._map=(Et,St)=>x("sac",rt,un((W-St)/et,.02,1))}),Se("text",{x:Y,y:11,class:"ln-t"},k).textContent=`Cp ${i(R.form.got.Cp,3)} \xB7 LCB ${i(R.form.got.lcb,1)} %`,Se("text",{x:s-Y,y:11,class:"ln-t","text-anchor":"end"},k).textContent=f?e.fm.dashed:"",Se("text",{x:Y,y:z-3,class:"ln-t"},k).textContent=e.lnAft,Se("text",{x:s-Y,y:z-3,class:"ln-t","text-anchor":"end"},k).textContent=e.lnFwd}{let{svg:k,h:z}=c.plan;k.innerHTML="";let Y=14,it=(s-2*Y)/y,W=z/2,et=Math.min((z/2-10)/A,it*3.2),ht=[],yt=[],Mt=[];for(let q=0;q<=120;q++){let j=y*q/120;ht.push([Y+j*it,W-R.hb(j,R.deckH(j/y)-1e-6)*et]),j<=I&&(yt.push([Y+j*it,W-A*B(j/I).w*et]),f&&Mt.push([Y+j*it,W-A*f.curves.station(j/I).w*et]))}Se("path",{d:_i(ht.concat(ht.map(([q,j])=>[q,2*W-j]).reverse()))+"Z",class:"ln-fill"},k),Se("path",{d:_i(yt),class:"ln-dwl"},k),Se("path",{d:_i(yt.map(([q,j])=>[q,2*W-j])),class:"ln-dwl"},k),f&&Se("path",{d:_i(Mt),class:"ln-base"},k),Se("line",{x1:Y,x2:s-Y,y1:W,y2:W,class:"ln-cl"},k),Ke.forEach((q,j)=>{if(j===3)return;let lt=Y+q*I*it,pt=W-A*B(q).w*et,rt=Se("circle",{cx:lt,cy:pt,r:7,class:"ln-h"},k);rt.dataset.k="wl",rt.dataset.i=j,rt._map=(J,gt)=>x("wl",j,un((W-gt)/(A*et),.02,1))}),Se("text",{x:Y,y:z-3,class:"ln-t"},k).textContent=`Cwp ${i(R.form.got.Cwp,3)} \xB7 ${e.fm.iEs} ${i(R.form.iE,1)}\xB0`,Se("text",{x:s-Y,y:z-3,class:"ln-t","text-anchor":"end"},k).textContent=e.lnFwd}{let{svg:k,h:z}=c.prof;k.innerHTML="";let Y=14,it=(s-2*Y)/y,W=Math.min((z-26)/(G*1.05),it*3.2),et=z-14,ht=(pt,rt)=>[Y+pt*it,et-rt*W],yt=[],Mt=[];for(let pt=0;pt<=120;pt++){let rt=y*pt/120;(rt<=R.stemX(0)+1e-6||R.keel(rt/y)<N)&&yt.push(ht(rt,Math.max(0,R.keel(rt/y)))),Mt.push(ht(rt,R.deckH(rt/y)))}let q=[];for(let pt=0;pt<=30;pt++){let rt=G*pt/30;q.push(ht(R.stemX(rt),rt))}let j=yt.filter(([pt])=>pt<=ht(R.stemX(0),0)[0]+.5);Se("path",{d:_i([ht(0,R.deckH(0)),...j,...q,...Mt.slice().reverse()])+"Z",class:"ln-fill"},k),Se("line",{x1:Y-6,x2:s-Y+6,y1:et-N*W,y2:et-N*W,class:"ln-wl"},k),[{k:"rake",x:I,z:N,map:pt=>{let rt=(pt-Y)/it;b("rake",un((y-rt)/Math.max(.1,G-N),...Pn.rake))}},{k:"sheer",x:y*.82,z:R.deckH(.82),map:(pt,rt)=>{b("sheer",un(((et-rt)/W/R.D-1)/.4096,...Pn.sheer))}},{k:"tT",x:0,z:R.keel(0),map:(pt,rt)=>{b("tT",un(1-(et-rt)/W/N,...Pn.tT))}},{k:"fore",x:R.form.uff*I,z:0,map:pt=>{b("fore",un(1-(pt-Y)/it/I,...Pn.fore))}}].forEach(pt=>{let[rt,J]=ht(pt.x,pt.z),gt=Se("circle",{cx:rt,cy:J,r:7,class:"ln-h"},k);gt.dataset.k=pt.k,gt._map=pt.map}),Se("text",{x:Y,y:12,class:"ln-t"},k).textContent=e.lnStern,Se("text",{x:s-Y,y:12,class:"ln-t","text-anchor":"end"},k).textContent=e.lnBow}{let{svg:k,h:z}=c.body;k.innerHTML="";let Y=s/2,it=z-12,W=Math.min((s/2-16)/(A*1.12),(z-22)/(G*1.02)),et=(yt,Mt)=>[Y+yt*W,it-Mt*W];Se("line",{x1:Y,x2:Y,y1:6,y2:z-4,class:"ln-cl"},k),Se("line",{x1:8,x2:s-8,y1:it-N*W,y2:it-N*W,class:"ln-wl"},k);let ht=(yt,Mt)=>{let q=Math.min(yt*I,y-.001),j=R.keel(q/y),lt=R.deckH(q/y),pt=[];for(let rt=0;rt<=40;rt++){let J=j+(lt-j)*rt/40,gt=R.hb(q,Math.min(lt-1e-6,J));pt.push(et(Mt*gt,J))}return pt};for(let yt=0;yt<=10;yt++){let Mt=yt/20;Se("path",{d:_i(ht(Math.max(.005,Mt),-1)),class:yt===10?"ln-mid":"ln-sec"},k)}for(let yt=10;yt<=20;yt++){let Mt=yt/20;Se("path",{d:_i(ht(Math.min(.995,Mt),1)),class:yt===10?"ln-mid":"ln-sec"},k)}Ke.forEach((yt,Mt)=>{if(Mt===3)return;let q=yt<.5?-1:1,j=B(yt),lt=yt*I,pt=N*(1-j.t),rt=pt+.5*(N-pt),[J,gt]=et(q*R.hb(lt,rt),rt),ot=Se("circle",{cx:J,cy:gt,r:7,class:"ln-h"},k);ot.dataset.k="body",ot.dataset.i=Mt,ot._map=Et=>{let St=d.curves.station(yt),$=A*St.w;if($<=0)return;let K=un(Math.abs(Et-Y)/W/$,.3,.995),vt=.42,ut=.96;for(let Ot=0;Ot<30;Ot++){let F=(vt+ut)/2;xh(.5,F)<K?vt=F:ut=F}x("sac",Mt,un((vt+ut)/2*St.w*St.t/u.Cm,.02,1))}}),Se("text",{x:10,y:14,class:"ln-t"},k).textContent=e.lnAftSt,Se("text",{x:s-10,y:14,class:"ln-t","text-anchor":"end"},k).textContent=e.lnFwdSt}}let C=R=>{if(u.lock===!1)return!0;let y=R.form.got,A=R.form.target;return Math.abs(y.Cp-A.Cp)<.002&&Math.abs(y.lcb-A.lcb)<.08&&(!A.Cwp||Math.abs(y.Cwp-A.Cwp)<.004||Math.abs(y.Cwp-A.Cwp)<=Math.abs(d.form.got.Cwp-A.Cwp)+1e-4)};function x(R,y,A){let N=(u[R]||Ke.map(()=>0)).slice(),I=N.slice(),G=z=>{let Y=I.slice();return Y[y]=z,S(Object.assign({},u,{[R]:Y}))},B=z=>R==="wl"?z.curves.station(Ke[y]).w:z.curves.station(Ke[y]).a;{let z=W=>B(G(W))-A,Y=I[y],it=z(Y);if(Math.abs(it)>=.002){let W=it+A,et=un((1+Y)*(A/Math.max(.001,W))-1,...Pn.bump),ht=z(et),yt=Math.abs(it)<Math.abs(ht)?Y:et,Mt=Math.min(Math.abs(it),Math.abs(ht));for(let q=0;q<4&&it*ht>0;q++){let j=un(et+2*(et-Y),...Pn.bump);if(j===et)break;Y=et,it=ht,et=j,ht=z(et),Math.abs(ht)<Mt&&(Mt=Math.abs(ht),yt=et)}if(it*ht<0){let q=0;for(let j=0;j<10&&Mt>=.002;j++){let lt=(Y*ht-et*it)/(ht-it),pt=z(lt);Math.abs(pt)<Mt&&(Mt=Math.abs(pt),yt=lt),pt*ht>0?(et=lt,ht=pt,q===-1&&(it/=2),q=-1):(Y=lt,it=pt,q===1&&(ht/=2),q=1)}}I[y]=yt}}let k=!1;if(!C(G(I[y]))){let z=N[y],Y=I[y];for(let it=0;it<10;it++){let W=(z+Y)/2;C(G(W))?z=W:Y=W}I[y]=z,k=!0}_=k?e.fm.limit:"",u[R]=I,O()}function b(R,y){u[R]=y,O()}function O(R){t.onChange(JSON.parse(JSON.stringify(u)),R)}o.addEventListener("input",R=>{let y=R.target.dataset.k;y&&(u[y]=+R.target.value,_="",O(),w())}),o.addEventListener("change",R=>{let y=R.target;if(y.dataset.k){u[y.dataset.k]=+y.value,O(!0);return}if(y.dataset.auto){let A=y.dataset.auto;u[A]=y.checked?0:+ca(A==="cwp"?d.form.got.Cwp:d.form.iEset),O(!0);return}y.id==="fm_lock"&&(u.lock=y.checked,O(!0))}),g("fm_clear").addEventListener("click",()=>{u.sac=Ke.map(()=>0),u.wl=Ke.map(()=>0),_="",O(!0)}),g("fm_reset").addEventListener("click",()=>{_="",t.onChange(null,!0)}),g("fm_fit").addEventListener("click",()=>{let R=t.getD(),y=R.vmax*.5144/Math.sqrt(9.81*Math.max(1,d.form.Lwl)),A=nf(y);u.Cp=un(A.Cp,...Pn.Cp),u.lcb=un(A.lcb,...Pn.lcb),_=e.fm.fitDone(i(y,2),i(u.Cp,3),i(u.lcb,1)),O(!0),window.ntTrack&&window.ntTrack("wb_form_fit")});let D=(R,y,A)=>{let N=document.createElement("a");N.href=URL.createObjectURL(new Blob([y],{type:A})),N.download=R,N.click(),setTimeout(()=>URL.revokeObjectURL(N.href),2e3)},P=R=>(t.getD().name||"hull").replace(/[^\w\-가-힣]+/g,"_")+"-lines."+R;g("fm_csv").addEventListener("click",()=>{let R=d,y=R.form.Td,A=[.1,.25,.5,.75,1,1.25,1.5,2].map(G=>G*y).filter(G=>G<R.deckH(1)),N=[["station","x_m","keel_z_m","deck_z_m",...A.map(G=>"y@z="+G.toFixed(2)),"y_deck"].join(",")];for(let G=0;G<=20;G++){let B=Math.min(R.L*G/20,R.L-.001),k=B/R.L,z=R.deckH(k);N.push([G,B.toFixed(3),Math.max(0,R.keel(k)).toFixed(3),z.toFixed(3),...A.map(Y=>R.hb(B,Math.min(Y,z-1e-6)).toFixed(3)),R.hb(B,z-1e-6).toFixed(3)].join(","))}let I=R.form.got;N.push("",`# L ${R.L} m, B ${R.b} m, D ${R.D} m, design draught ${y.toFixed(3)} m, Cp ${I.Cp.toFixed(4)}, Cm ${R.form.Cm}, LCB ${I.lcb.toFixed(2)} %, Cwp ${I.Cwp.toFixed(4)}`,"# x from the transom, y half-breadth, z from the baseline. navaltool.com/warship-builder (concept-stage estimate)"),D(P("csv"),N.join(`
`),"text/csv"),window.ntTrack&&window.ntTrack("wb_form_csv")}),g("fm_obj").addEventListener("click",()=>{let R=d,y=120,A=32,N=[],I=[];for(let z=0;z<=y;z++){let Y=Math.min(R.L*z/y,R.L-1e-4),it=Y/R.L,W=Math.max(0,R.keel(it)),et=R.deckH(it);for(let ht=0;ht<=A;ht++){let yt=W+(et-W)*ht/A;N.push([Y,R.hb(Y,Math.min(et-1e-6,yt)),yt])}}let G=N.length,B=(z,Y,it)=>it*G+z*(A+1)+Y+1,k=["# navaltool.com Warship Builder hull (metres, x forward from transom, z up)"];for(let z of[1,-1])N.forEach(([Y,it,W])=>k.push(`v ${Y.toFixed(4)} ${(z*it).toFixed(4)} ${W.toFixed(4)}`));for(let z=0;z<2;z++)for(let Y=0;Y<y;Y++)for(let it=0;it<A;it++){let W=B(Y,it,z),et=B(Y+1,it,z),ht=B(Y+1,it+1,z),yt=B(Y,it+1,z);I.push(z===0?`f ${W} ${et} ${ht} ${yt}`:`f ${W} ${yt} ${ht} ${et}`)}D(P("obj"),k.concat(I).join(`
`),"text/plain"),window.ntTrack&&window.ntTrack("wb_form_obj")});function U(R,y){let A=R.createSVGPoint();return A.x=y.clientX,A.y=y.clientY,A.matrixTransform(R.getScreenCTM().inverse())}return Object.values(c).forEach(({svg:R})=>{R.addEventListener("pointerdown",A=>{let N=A.target.closest(".ln-h");N&&(A.preventDefault(),R.setPointerCapture(A.pointerId),p={svg:R,k:N.dataset.k,i:N.dataset.i,map:N._map,raf:0,q:null},N.classList.add("on"))}),R.addEventListener("pointermove",A=>{!p||p.svg!==R||(p.q=U(R,A),!p.raf&&(p.raf=requestAnimationFrame(()=>{if(!p)return;p.raf=0,p.map(p.q.x,p.q.y),w();let N=[...R.querySelectorAll(".ln-h")].find(I=>I.dataset.k===p.k&&I.dataset.i===p.i);N&&(N.classList.add("on"),p.map=N._map)})))});let y=()=>{p&&(p.raf&&cancelAnimationFrame(p.raf),p=null,O(!0),window.ntTrack&&window.ntTrack("wb_form_edit"))};R.addEventListener("pointerup",y),R.addEventListener("pointercancel",y)}),{draw:w,setResult(R,y){let A=d.form.got,N=d.form.target,I=Ny(d),G=(k,z,Y,it)=>`<tr><th>${k}</th><td>${z}</td><td>${Y}</td><td><b>${it}</b></td></tr>`,B=`<table class="wb-perf wb-fmtab"><thead><tr><th></th><th>${e.fm.colT}</th><th>${e.fm.colD}</th><th>${e.fm.colL}</th></tr></thead><tbody>`;B+=G("Cp",i(N.Cp,3),i(A.Cp,3),i(y.Cp,3)),B+=G("Cm",i(u.Cm,2),i(u.Cm,3),i(y.Cm,3)),B+=G("Cb","\u2013",i(A.Cp*u.Cm,3),i(y.Cb,3)),B+=G("Cwp",N.Cwp?i(N.Cwp,3):e.fm.auto,i(A.Cwp,3),i(y.Cwp,3)),B+=G("LCB %",i(N.lcb,1),i(A.lcb,1),i(y.lcb,1)),B+=G(e.fm.iEs,u.iE>0?i(u.iE,1)+"\xB0":e.fm.auto,i(d.form.iE,1)+"\xB0","\u2013"),B+=G(e.fm.Tcol,"\u2013",i(d.form.Td,2)+" m",i(R.h.T,2)+" m"),B+="</tbody></table>",B+=`<p class="hint">${I.length?'<span class="wb-bad">\u2715</span> '+e.fm.fairBad(I.map(k=>i(k.f,2)+"T").join(", ")):'<span class="wb-ok">\u2713</span> '+e.fm.fairOk}</p>`,h.innerHTML=B}}}var Uy=n=>n.eq.reduce((t,e)=>t+e.w,0),Fy=n=>n.checks.every(t=>t.ok),js={drag:{en:"Low-drag frigate",ko:"\uC800\uD56D \uC801\uC740 \uD638\uC704\uD568",goal:{en:"Reach 30 knots with the least installed power. Length 130 m or less, helicopter deck kept.",ko:"\uCD5C\uC18C \uCD9C\uB825\uC73C\uB85C 30\uB178\uD2B8 \uB0B4\uAE30. \uAE38\uC774 130 m \uC774\uD558, \uD5EC\uAE30 \uAC11\uD310 \uC720\uC9C0."},tip:{en:"Draw a finer bow and a slimmer waterline in the Hull tab, then try a longer, narrower hull.",ko:"\uC120\uCCB4 \uD0ED\uC5D0\uC11C \uC120\uC218\uB97C \uB0A0\uCE74\uB86D\uAC8C, \uC218\uC120\uC744 \uB0A0\uC52C\uD558\uAC8C \uADF8\uB9B0 \uB4A4 \uAE38\uACE0 \uC881\uC740 \uC120\uCCB4\uB97C \uC2DC\uB3C4\uD574 \uBCF4\uC138\uC694."},start:"frigate",fix:{vmax:30},unit:"MW",d:2,better:"low",rules:[{en:"Top speed 30 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 30\uB178\uD2B8",ok:n=>n.vmax>=30},{en:"Length \u2264 130 m",ko:"\uAE38\uC774 130 m \uC774\uD558",ok:n=>n.L<=130},{en:"Helicopter deck + hangar",ko:"\uD5EC\uAE30 \uAC11\uD310 + \uACA9\uB0A9\uACE0",ok:n=>n.eq.AF==="heli"}],score:(n,t)=>t.Pinst/1e3},sprint:{en:"Speed record under 500 t",ko:"500 t \uC774\uD558 \uC18D\uB825 \uAE30\uB85D",goal:{en:"Highest top speed with a crewed ship of 500 t or less and a gun of 40 mm or larger.",ko:"\uC720\uC778, 500 t \uC774\uD558, 40 mm \uC774\uC0C1 \uD568\uD3EC\uB97C \uB2E8 \uBC30\uB85C \uCD5C\uACE0 \uC18D\uB825 \uB0B4\uAE30."},tip:{en:"Power density and fuel load limit you: shorten the range and keep weight low.",ko:"\uCD9C\uB825 \uBC00\uB3C4\uC640 \uC5F0\uB8CC\uAC00 \uD55C\uACC4\uC785\uB2C8\uB2E4. \uD56D\uC18D \uAC70\uB9AC\uB97C \uC904\uC774\uACE0 \uBB34\uAC8C\uB97C \uB0AE\uCD94\uC138\uC694."},start:"patrol",unit:"kn",d:0,better:"high",rules:[{en:"Displacement \u2264 500 t",ko:"\uBC30\uC218\uB7C9 500 t \uC774\uD558",ok:(n,t)=>t.disp<=500},{en:"Crewed",ko:"\uC720\uC778",ok:n=>!n.crewless},{en:"Gun 40 mm or larger",ko:"40 mm \uC774\uC0C1 \uD568\uD3EC",ok:n=>Object.values(n.eq).flat().some(t=>ze[t]&&ze[t].kind==="gun")}],score:n=>n.vmax},range:{en:"Longest range under 2,000 t",ko:"2,000 t \uC774\uD558 \uCD5C\uC7A5 \uD56D\uC18D",goal:{en:"Go as far as you can at 16 knots cruise with a ship of 2,000 t or less, top speed 25 kn or more.",ko:"2,000 t \uC774\uD558, \uCD5C\uACE0 25\uB178\uD2B8 \uC774\uC0C1\uC778 \uBC30\uB85C \uC21C\uD56D 16\uB178\uD2B8\uC5D0\uC11C \uAC00\uC7A5 \uBA40\uB9AC \uAC00\uAE30."},tip:{en:"A fine hull needs less fuel per mile. Diesel uses less fuel than gas turbines.",ko:"\uB0A0\uC52C\uD55C \uC120\uCCB4\uB294 \uB9C8\uC77C\uB2F9 \uC5F0\uB8CC\uAC00 \uC801\uC2B5\uB2C8\uB2E4. \uB514\uC824\uC774 \uAC00\uC2A4\uD130\uBE48\uBCF4\uB2E4 \uC5F0\uB8CC\uB97C \uB35C \uC501\uB2C8\uB2E4."},start:"corvette",fix:{vcr:16},unit:"nm",d:0,better:"high",rules:[{en:"Displacement \u2264 2,000 t",ko:"\uBC30\uC218\uB7C9 2,000 t \uC774\uD558",ok:(n,t)=>t.disp<=2e3},{en:"Cruise 16 kn",ko:"\uC21C\uD56D 16\uB178\uD2B8",ok:n=>n.vcr>=16},{en:"Top speed \u2265 25 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 25\uB178\uD2B8 \uC774\uC0C1",ok:n=>n.vmax>=25}],score:n=>n.range},payload:{en:"Most payload under 1,500 t",ko:"1,500 t \uC774\uD558 \uCD5C\uB300 \uD0D1\uC7AC\uB7C9",goal:{en:"Carry the heaviest equipment fit on a ship of 1,500 t or less that still makes 26 knots.",ko:"1,500 t \uC774\uD558\uC774\uBA74\uC11C 26\uB178\uD2B8\uB97C \uB0B4\uB294 \uBC30\uC5D0 \uAC00\uC7A5 \uBB34\uAC70\uC6B4 \uC7A5\uBE44 \uC2E3\uAE30."},tip:{en:"Heavy items low and amidships keep GM up. Deck space is the other limit.",ko:"\uBB34\uAC70\uC6B4 \uC7A5\uBE44\uB97C \uB0AE\uACE0 \uAC00\uC6B4\uB370\uC5D0 \uB450\uBA74 GM\uC774 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uAC11\uD310 \uACF5\uAC04\uB3C4 \uD55C\uACC4\uC785\uB2C8\uB2E4."},start:"corvette",unit:"t",d:0,better:"high",rules:[{en:"Displacement \u2264 1,500 t",ko:"\uBC30\uC218\uB7C9 1,500 t \uC774\uD558",ok:(n,t)=>t.disp<=1500},{en:"Top speed \u2265 26 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 26\uB178\uD2B8 \uC774\uC0C1",ok:n=>n.vmax>=26}],score:(n,t)=>Uy(t)}};function Zf(n,t,e){let i=js[n],s=i.rules.map(o=>({q:o,ok:!!o.ok(t,e)})),r=Fy(e),a=r&&s.every(o=>o.ok);return{c:i,rules:s,checksOk:r,valid:a,score:i.score(t,e)}}var Jf="nt_wb_best";function Ih(){try{return JSON.parse(localStorage.getItem(Jf)||"{}")}catch{return{}}}function Kf(n,t,e,i){let s=Ih(),r=js[n],a=s[n],o=!a||(r.better==="high"?t>a.score:t<a.score);if(o){s[n]={score:t,hash:e,name:i,at:Date.now()};try{localStorage.setItem(Jf,JSON.stringify(s))}catch{}}return o}var Pe={l:40,r:10,t:12,b:28},jf=n=>{let t=Math.pow(10,Math.floor(Math.log10(n))),e=n/t;return(e<=1?1:e<=2?2:e<=5?5:10)*t},Lh=(n,t,e)=>n.map((i,s)=>(s?"L":"M")+t(i[0]).toFixed(1)+" "+e(i[1]).toFixed(1)).join("");function Qf(n,t,e,i,s,r,a){let o=h=>Pe.l+h/n*(360-Pe.l-Pe.r),c=h=>200-Pe.b-h/t*(200-Pe.t-Pe.b),l="";for(let h=0;h<=n+1e-9;h+=e)l+=`<line x1="${o(h)}" x2="${o(h)}" y1="${Pe.t}" y2="${200-Pe.b}" class="c-grid"/><text x="${o(h)}" y="${200-Pe.b+13}" class="c-ax" text-anchor="middle">${Math.round(h)}</text>`;for(let h=0;h<=t+1e-9;h+=i)l+=`<line x1="${Pe.l}" x2="${360-Pe.r}" y1="${c(h)}" y2="${c(h)}" class="c-grid"/><text x="${Pe.l-5}" y="${c(h)+3}" class="c-ax" text-anchor="end">${a(h)}</text>`;return l+=`<text x="${360-Pe.r}" y="198" class="c-lab" text-anchor="end">${s}</text><text x="${Pe.l-34}" y="${Pe.t-2}" class="c-lab">${r}</text>`,{X:o,Y:c,g:l}}function Dh(n,t,e){let i=Math.max(...n.map(d=>d.pts[d.pts.length-1].v)),s=Math.max(t.inst,...n.map(d=>Math.max(...d.pts.map(f=>f.P))))/1e3*1.08,r=jf(s/5),a=Math.ceil(s/r)*r,o=i>30?10:5,{X:c,Y:l,g:h}=Qf(i,a,o,r,e.x,e.y,d=>r<1?d.toFixed(1):Math.round(d)),u=`<svg viewBox="0 0 360 200" class="wb-chart" role="img" aria-label="${e.title}">${h}`;return u+=`<line x1="${Pe.l}" x2="${360-Pe.r}" y1="${l(t.inst/1e3)}" y2="${l(t.inst/1e3)}" class="c-inst"/><text x="${360-Pe.r-2}" y="${l(t.inst/1e3)-4}" class="c-ax c-inst-t" text-anchor="end">${e.inst}</text>`,[t.vcr,t.vmax].forEach(d=>{d<=i&&(u+=`<line x1="${c(d)}" x2="${c(d)}" y1="${Pe.t}" y2="${200-Pe.b}" class="c-mark"/>`)}),n.forEach(d=>{u+=`<path d="${Lh(d.pts.map(f=>[f.v,f.P/1e3]),c,l)}" class="${d.cls}"/>`}),u+='<circle class="c-dot" r="4" cx="-9" cy="-9"/><circle class="c-dot2" r="4" cx="-9" cy="-9"/></svg>',{svg:u,X:c,Y:l}}function tp(n,t,e,i){let s=n[n.length-1].deg,r=Math.max(.1,...n.map(_=>_.gz),Math.min(t,3))*1.12,a=jf(r/4),o=Math.ceil(r/a)*a,c=Math.min(0,...n.map(_=>_.gz)),{X:l,Y:h,g:u}=Qf(s,o,10,a,i.x,i.y,_=>_.toFixed(a<.1?2:a<1?1:0)),d=`<svg viewBox="0 0 360 200" class="wb-chart" role="img" aria-label="${i.title}">${u}`,f=n.filter(_=>_.deg<=40);d+=`<path d="${Lh([[0,0],...f.map(_=>[_.deg,Math.max(0,_.gz)]),[40,0]],l,h)}Z" class="c-area"/>`,[30,40].forEach(_=>{d+=`<line x1="${l(_)}" x2="${l(_)}" y1="${Pe.t}" y2="${200-Pe.b}" class="c-mark"/>`});let p=Math.min(s,57.3*Math.min(1,o/Math.max(1e-6,t)));return d+=`<line x1="${l(0)}" y1="${h(0)}" x2="${l(p)}" y2="${h(t*p/57.3)}" class="c-gm"/>`,d+=`<line x1="${Pe.l}" x2="${360-Pe.r}" y1="${h(.2)}" y2="${h(.2)}" class="c-min"/>`,d+=`<path d="${Lh(n.map(_=>[_.deg,Math.max(c,_.gz)]),l,h)}" class="c-you"/>`,d+=`<circle cx="${l(e.maxDeg)}" cy="${h(e.maxGz)}" r="4" class="c-pk"/></svg>`,d}var Xn=document.documentElement.lang==="ko",je=n=>Xn?n.ko:n.en,kt=n=>document.getElementById(n),Oy=Xn?"ko-KR":"en-US",ft=(n,t=0)=>isFinite(n)?n.toLocaleString(Oy,{minimumFractionDigits:t,maximumFractionDigits:t}):"\u2013",Ct=Xn?{disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",light:"\uACBD\uD558 \uC911\uB7C9",draught:"\uD758\uC218",power:"\uC124\uCE58 \uCD9C\uB825",crew:"\uC2B9\uC870\uC6D0",gm:"\uBA54\uD0C0\uC13C\uD130 \uB192\uC774 GM",fuel:"\uC5F0\uB8CC",endur:"\uD56D\uC18D \uC77C\uC218",fn:"\uD504\uB8E8\uB4DC \uC218",cb:"\uBC29\uD615\uACC4\uC218",lwl:"\uC218\uC120 \uAE38\uC774",cruise:"\uC21C\uD56D \uCD9C\uB825",elec:"\uBC1C\uC804\uAE30",unmanned:"\uBB34\uC778",checks:"\uC810\uAC80 7\uAC1C",wb:"\uC911\uB7C9 \uAD6C\uC131",groups:{struct:"\uC120\uCCB4 \uAD6C\uC870",outfit:"\uC758\uC7A5\xB7\uBCF4\uAE30",mach:"\uCD94\uC9C4 \uAE30\uAD00",elec:"\uC804\uAE30",equip:"\uBB34\uC7A5\xB7\uC13C\uC11C",accom:"\uAC70\uC8FC",margin:"\uC5EC\uC720",fuel:"\uC5F0\uB8CC",other:"\uAE30\uD0C0 \uC7AC\uD654"},ck:{sink:[n=>`\uD758\uC218 ${ft(n.h.T,2)} m, \uAC11\uD310\uAE4C\uC9C0 \uC5EC\uC720\uAC00 \uCDA9\uBD84\uD569\uB2C8\uB2E4.`,n=>`\uACFC\uC801: \uD758\uC218 ${ft(n.h.T,2)} m\uAC00 \uAC11\uD310\uC5D0 \uB108\uBB34 \uAC00\uAE5D\uC2B5\uB2C8\uB2E4. \uC120\uCCB4\uB97C \uD0A4\uC6B0\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],freeboard:[(n,t)=>`\uAC74\uD604 ${ft(n.freeboard,2)} m (\uCD5C\uC18C ${ft(t.val,2)} m)`,(n,t)=>`\uAC74\uD604 ${ft(n.freeboard,2)} m\uAC00 \uCD5C\uC18C ${ft(t.val,2)} m\uBCF4\uB2E4 \uB0AE\uC2B5\uB2C8\uB2E4. \uAE4A\uC774(D)\uB97C \uB298\uB9AC\uC138\uC694.`],gm:[(n,t)=>t.warn?`GM ${ft(n.GM,2)} m: \uB108\uBB34 \uCEE4\uC11C \uD6A1\uB3D9\uC694\uAC00 \uBE60\uB974\uACE0 \uAC70\uCE60 \uC218 \uC788\uC2B5\uB2C8\uB2E4.`:`GM ${ft(n.GM,2)} m (\uCD5C\uC18C ${ft(t.val,2)} m)`,(n,t)=>`GM ${ft(n.GM,2)} m\uAC00 \uCD5C\uC18C ${ft(t.val,2)} m\uBCF4\uB2E4 \uC791\uC2B5\uB2C8\uB2E4. \uD3ED\uC744 \uB298\uB9AC\uAC70\uB098 \uB192\uC740 \uACF3\uC758 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],power:[(n,t)=>t.warn?`\uCD9C\uB825 \uBC00\uB3C4 ${ft(n.kwPerT,1)} kW/t: \uB192\uC74C, \uD070 \uAE30\uAD00\uC2E4\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.`:`\uCD9C\uB825 \uBC00\uB3C4 ${ft(n.kwPerT,1)} kW/t`,n=>`\uCD9C\uB825 \uBC00\uB3C4 ${ft(n.kwPerT,1)} kW/t: \uBE44\uD604\uC2E4\uC801\uC73C\uB85C \uB192\uC2B5\uB2C8\uB2E4. \uCD5C\uACE0 \uC18D\uB825\uC744 \uB0AE\uCD94\uC138\uC694.`],speed:[(n,t)=>t.warn?`\uD504\uB8E8\uB4DC \uC218 ${ft(n.Fn,2)}: \uC800\uD56D \uD639(hump) \uAD6C\uAC04\uC774\uB77C \uCD9C\uB825\uC774 \uAE09\uC99D\uD569\uB2C8\uB2E4.`:`\uD504\uB8E8\uB4DC \uC218 ${ft(n.Fn,2)}`,n=>`\uD504\uB8E8\uB4DC \uC218 ${ft(n.Fn,2)}: \uC774 \uAE38\uC774\uC758 \uBC30\uC218\uB7C9\uD615 \uB2E8\uB3D9\uC120\uC5D0\uB294 \uB108\uBB34 \uBE60\uB985\uB2C8\uB2E4. \uB2E4\uB3D9\uC120\uC774\uB098 \uD65C\uC8FC\uD615\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.`],aviation:[(n,t)=>t.val&&t.val!=="none"?"\uD56D\uACF5 \uC2DC\uC124 \uD06C\uAE30\uAC00 \uC120\uCCB4\uC5D0 \uB9DE\uC2B5\uB2C8\uB2E4.":"\uD56D\uACF5 \uC2DC\uC124 \uC5C6\uC74C",(n,t)=>t.val==="heli"?"\uD5EC\uAE30 \uAC11\uD310\uACFC \uACA9\uB0A9\uACE0\uB294 \uAE38\uC774 90 m, \uD3ED 12.5 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.":t.val==="helideck"?"\uD5EC\uAE30 \uAC11\uD310\uC740 \uAE38\uC774 70 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.":"\uBB34\uC778\uAE30 \uAC11\uD310\uC740 \uAE38\uC774 38 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."],fuel:[(n,t)=>`\uC5F0\uB8CC\uAC00 \uBC30\uC218\uB7C9\uC758 ${ft(t.val*100,1)}%${t.warn?" (\uB9CE\uC740 \uD3B8)":""}`,(n,t)=>`\uC5F0\uB8CC\uAC00 \uBC30\uC218\uB7C9\uC758 ${ft(t.val*100,1)}%: \uB108\uBB34 \uB9CE\uC2B5\uB2C8\uB2E4. \uD56D\uC18D \uAC70\uB9AC\uB098 \uC21C\uD56D \uC18D\uB825\uC744 \uC904\uC774\uC138\uC694.`]},X:{space:[(n,t)=>`\uAC11\uD310 \uACF5\uAC04: ${ft(t.val.need)} m / \uC57D ${ft(t.val.avail)} m \uC0AC\uC6A9`,(n,t)=>`\uAC11\uD310 \uACF5\uAC04 \uBD80\uC871: \uC7A5\uBE44\uC5D0 ${ft(t.val.need)} m\uAC00 \uD544\uC694\uD55C\uB370 \uC57D ${ft(t.val.avail)} m\uBFD0\uC785\uB2C8\uB2E4. \uBC30\uB97C \uB298\uB9AC\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],layout:[()=>"\uAC11\uD310 \uBC30\uCE58: \uACB9\uCE58\uB294 \uC7A5\uBE44 \uC5C6\uC74C",(n,t)=>`${t.val} 3D\uC5D0\uC11C \uB04C\uC5B4\uC11C \uC62E\uAE30\uAC70\uB098 "\uC790\uB3D9 \uBC30\uCE58"\uB97C \uB204\uB974\uC138\uC694.`],imo:[()=>"\uD070 \uAC01\uB3C4 \uBCF5\uC6D0\uC131(GZ)\uC774 IMO \uAE30\uC900 6\uAC1C\uB97C \uBAA8\uB450 \uB9CC\uC871\uD569\uB2C8\uB2E4.",(n,t)=>`\uD070 \uAC01\uB3C4 \uBCF5\uC6D0\uC131\uC774 IMO \uAE30\uC900\uC744 \uBABB \uB9DE\uCDA5\uB2C8\uB2E4: ${t.val}. \uD3ED\uC774\uB098 \uAE4A\uC774\uB97C \uB298\uB9AC\uC138\uC694.`]},shortX:{space:"\uAC11\uD310 \uACF5\uAC04 \uBD80\uC871",layout:"\uC7A5\uBE44 \uACB9\uCE68",imo:"IMO \uBCF5\uC6D0\uC131 \uBBF8\uB2EC"},where:{house:"\uC0C1\uBD80\uAD6C\uC870",hangar:"\uACA9\uB0A9\uACE0",flight:"\uBE44\uD589\uAC11\uD310",edge:"\uAC11\uD310 \uBC16"},imoN:{a30:"0~30\xB0 \uBA74\uC801",a40:"0~40\xB0 \uBA74\uC801",a3040:"30~40\xB0 \uBA74\uC801",gz30:"30\xB0 \uC774\uC0C1\uC5D0\uC11C GZ",amax:"\uCD5C\uB300 GZ \uAC01\uB3C4",gm:"\uCD08\uAE30 GM"},lnPlan:"\uC218\uC120 \uBAA8\uC591 (\uC704\uC5D0\uC11C)",lnPlanHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C \uB04C\uAE30",lnProf:"\uC606\uBAA8\uC2B5",lnProfHint:"\uC120\uC218 \uACBD\uC0AC\xB7\uC120\uC218 \uD604\uD638\xB7\uC120\uBBF8 \uB4E4\uB9BC",lnBody:"\uC815\uBA74 \uC120\uB3C4 (\uB2E8\uBA74)",lnBodyHint:"\uC810\uC744 \uC88C\uC6B0\uB85C \uB04C\uAE30: \uB2E8\uBA74 \uBE44\uB300\uB3C4\xB7\uD50C\uB808\uC5B4",fm:{Cp:"\uC8FC\uD615\uACC4\uC218 Cp",CpTip:"\uBC30\uC218 \uBD80\uD53C \xF7 (\uC911\uC559\uB2E8\uBA74 \uBA74\uC801 \xD7 \uC218\uC120 \uAE38\uC774). \uB0AE\uC744\uC218\uB85D \uC591 \uB05D\uC774 \uAC00\uB298\uC5B4\uC838 \uACE0\uC18D\uC5D0 \uC720\uB9AC\uD558\uC9C0\uB9CC \uBC30\uC218\uB7C9\uC774 \uC904\uC5B4\uB4ED\uB2C8\uB2E4.",Cm:"\uC911\uC559\uB2E8\uBA74\uACC4\uC218 Cm",CmTip:"\uC911\uC559\uB2E8\uBA74 \uBA74\uC801 \xF7 (\uD3ED \xD7 \uD758\uC218). \uD074\uC218\uB85D \uBE4C\uC9C0\uAC00 \uAC01\uC9C0\uACE0 \uBC14\uB2E5\uC774 \uD3C9\uD3C9\uD574\uC9D1\uB2C8\uB2E4.",lcb:"\uBD80\uC2EC \uC704\uCE58 LCB",lcbTip:"\uC218\uC120 \uAE38\uC774 \uC911\uC559\uC5D0\uC11C \uBD80\uB825 \uC911\uC2EC\uAE4C\uC9C0\uC758 \uAC70\uB9AC, \uC218\uC120 \uAE38\uC774\uC758 %. \uC55E\uCABD\uC774 +\uC785\uB2C8\uB2E4. \uACE0\uC18D\uC120\uC77C\uC218\uB85D \uB4A4\uCABD(\u2212)\uC774 \uC720\uB9AC\uD569\uB2C8\uB2E4.",cwp:"\uC218\uC120\uBA74\uC801\uACC4\uC218 Cwp",cwpTip:"\uC218\uC120\uBA74 \uBA74\uC801 \xF7 (\uC218\uC120 \uAE38\uC774 \xD7 \uD3ED). \uD074\uC218\uB85D \uCD08\uAE30 \uBCF5\uC6D0\uC131(BM)\uC774 \uCEE4\uC9D1\uB2C8\uB2E4. \uC790\uB3D9\uC774\uBA74 \uB2E8\uBA74\uC801 \uACE1\uC120\uC5D0 \uB9DE\uCDB0 \uC815\uD574\uC9D1\uB2C8\uB2E4.",iE:"\uC120\uC218 \uC785\uC0AC\uAC01",iETip:"\uC120\uC218\uC5D0\uC11C \uC124\uACC4 \uC218\uC120\uC774 \uC911\uC2EC\uC120\uACFC \uC774\uB8E8\uB294 \uBC18\uAC01. \uC790\uB3D9\uC774\uBA74 Holtrop\uC758 \uCD94\uC815\uC2DD\uC73C\uB85C \uC815\uD569\uB2C8\uB2E4.",wT:"\uD2B8\uB79C\uC12C \uD3ED (\uC218\uC120, \xD7\uD3ED)",wTTip:"\uC120\uBBF8 \uB05D \uC124\uACC4 \uC218\uC120\uC758 \uD3ED\uC744 \uCD5C\uB300 \uD3ED\uC5D0 \uB300\uD55C \uBE44\uB85C \uB098\uD0C0\uB0B8 \uAC12\uC785\uB2C8\uB2E4.",tT:"\uD2B8\uB79C\uC12C \uC7A0\uAE40 (\xD7\uD758\uC218)",tTTip:"\uD2B8\uB79C\uC12C \uC544\uB798 \uB05D\uC774 \uC218\uBA74 \uC544\uB798\uB85C \uC7A0\uAE34 \uAE4A\uC774\uB97C \uD758\uC218\uC5D0 \uB300\uD55C \uBE44\uB85C \uB098\uD0C0\uB0B8 \uAC12\uC785\uB2C8\uB2E4. \uACE0\uC18D\uC120\uC77C\uC218\uB85D \uD07D\uB2C8\uB2E4.",flare:"\uD50C\uB808\uC5B4",auto:"\uC790\uB3D9",lock:"\uACC4\uC218 \uC720\uC9C0 (\uC810\uC744 \uB04C\uBA74 \uB098\uBA38\uC9C0\uAC00 \uB9DE\uCDB0 \uBC14\uB01C)",fit:"\uC18D\uB825\uC5D0 \uB9DE\uCD94\uAE30",clear:"\uB048 \uC810 \uC9C0\uC6B0\uAE30",reset:"\uCC98\uC74C \uAC12\uC73C\uB85C",csv:"\uC624\uD504\uC14B \uD45C CSV",obj:"3D \uC120\uCCB4 OBJ (\uB77C\uC774\uB178\uC6A9)",pSac:"\uB2E8\uBA74\uC801 \uACE1\uC120",pSacHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C: \uADF8 \uC790\uB9AC \uBD80\uD53C",pPlanHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C: \uC218\uC120 \uD3ED",pProfHint:"\uC120\uC218 \uACBD\uC0AC\xB7\uD604\uD638\xB7\uD2B8\uB79C\uC12C\xB7\uC120\uC218 \uBC11",pBodyHint:"\uC810\uC744 \uC88C\uC6B0\uB85C: \uB2E8\uBA74 \uBE44\uB300\uB3C4",dashed:"\uC810\uC120\uC740 \uC790\uB3D9 \uC120\uD615",iEs:"\uC785\uC0AC\uAC01",colT:"\uBAA9\uD45C",colD:"\uC124\uACC4 \uC218\uC120",colL:"\uB9CC\uC7AC \uD758\uC218",Tcol:"\uD758\uC218",cwpMiss:n=>`\uC774 Cp\uC640 \uD2B8\uB79C\uC12C\uC73C\uB85C\uB294 Cwp\uB97C \uC815\uD55C \uAC12\uC73C\uB85C \uB9CC\uB4E4 \uC218 \uC5C6\uC5B4 ${n}\uB85C \uB450\uC5C8\uC2B5\uB2C8\uB2E4. \uC785\uC0AC\uAC01\uC744 \uC904\uC774\uAC70\uB098 \uD2B8\uB79C\uC12C \uD3ED\uC744 \uC904\uC5EC \uBCF4\uC138\uC694.`,fitDone:(n,t,e)=>`\uD504\uB8E8\uB4DC \uC218 ${n}\uC5D0 \uB9DE\uCDB0 Cp ${t}, LCB ${e}%\uB85C \uBC14\uAFE8\uC2B5\uB2C8\uB2E4. \uACF5\uAC1C\uB41C \uC124\uACC4 \uC9C0\uCE68\uC758 \uC77C\uBC18\uC801\uC778 \uACBD\uD5A5\uC774\uB77C \uCD9C\uBC1C\uC810\uC73C\uB85C \uC4F0\uC138\uC694.`,limit:'\uACC4\uC218\uB97C \uC9C0\uD0A4\uBA74\uC11C \uBC14\uAFC0 \uC218 \uC788\uB294 \uACF3\uAE4C\uC9C0\uB9CC \uC6C0\uC9C1\uC600\uC5B4\uC694. \uB354 \uBC14\uAFB8\uB824\uBA74 \uC704\uC758 Cp\uB098 LCB\uB97C \uC9C1\uC811 \uBC14\uAFB8\uAC70\uB098 "\uACC4\uC218 \uC720\uC9C0"\uB97C \uB044\uC138\uC694.',fairOk:"\uB9E4\uB048\uD568 \uC810\uAC80: \uC218\uC120 6\uAC1C \uBAA8\uB450 \uAD74\uACE1 \uC5C6\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",fairBad:n=>`\uB9E4\uB048\uD568 \uC810\uAC80: ${n} \uB192\uC774\uC758 \uC218\uC120\uC5D0 \uAD74\uACE1\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB048 \uC810\uC744 \uC870\uAE08 \uB418\uB3CC\uB824 \uBCF4\uC138\uC694.`},spStd2:"\uC790\uB3D9 \uC120\uD615",perfStd2:"\uC790\uB3D9 \uC120\uD615",legacy:"\uC608\uC804 \uBC29\uC2DD",lnAft:"\uC120\uBBF8",lnFwd:"\uC120\uC218",lnStern:"\uC120\uBBF8",lnBow:"\uC120\uC218",lnAftSt:"\uC120\uBBF8 \uCABD \uB2E8\uBA74",lnFwdSt:"\uC120\uC218 \uCABD \uB2E8\uBA74",sp:"\uC18D\uB825\u2013\uB9C8\uB825 \uACE1\uC120",spYou:"\uB0B4 \uD568\uD615",spStd:"\uD45C\uC900 \uD568\uD615",spInst:"\uC124\uCE58 \uCD9C\uB825",spAt:"\uC18D\uB825",spNeed:"\uD544\uC694 \uCD9C\uB825",perfT:"\uAE30\uBCF8 \uC131\uB2A5",perfStd:"\uD45C\uC900 \uD568\uD615",perfYou:"\uB0B4 \uD568\uD615",pf:{disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",T:"\uD758\uC218",cb:"\uBC29\uD615\uACC4\uC218 Cb",cp:"\uC8FC\uD615\uACC4\uC218 Cp",cm:"\uC911\uC559\uB2E8\uBA74\uACC4\uC218 Cm",S:"\uCE68\uC218 \uD45C\uBA74\uC801",Pt:"\uCD5C\uACE0 \uC18D\uB825 \uD544\uC694 \uCD9C\uB825",vSame:"\uAC19\uC740 \uC5D4\uC9C4\uC73C\uB85C \uB0BC \uC218 \uC788\uB294 \uC18D\uB825",fuel:"\uD56D\uC18D\uC5D0 \uD544\uC694\uD55C \uC5F0\uB8CC",gm:"GM",gz:"\uCD5C\uB300 GZ (\uAC01\uB3C4)",roll:"\uD6A1\uB3D9\uC694 \uC8FC\uAE30",imo:"IMO \uBCF5\uC6D0\uC131",pass:"\uD1B5\uACFC",fail:"\uBBF8\uB2EC"},gzT:"\uBCF5\uC6D0\uB825 \uACE1\uC120 (GZ)",gzNote:"\uC0C1\uBD80\uAD6C\uC870\uC640 \uCE68\uC218\uAC01\uC740 \uB123\uC9C0 \uC54A\uC740 \uBCF4\uC218\uC801 \uCD94\uC815\uC785\uB2C8\uB2E4. \uAD70\uD568\uC740 \uD574\uAD70\uBCC4 \uAE30\uC900\uC744 \uB530\uB974\uBA70, \uC5EC\uAE30\uC11C\uB294 IMO 2008 IS Code \uC77C\uBC18 \uAE30\uC900\uC73C\uB85C \uBE44\uAD50\uD569\uB2C8\uB2E4.",gzVan:"\uBCF5\uC6D0\uB825 \uC18C\uC2E4\uAC01",method:{holtrop:"Holtrop\u2013Mennen \uC800\uD56D \uCD94\uC815",blend:"Holtrop\u2013Mennen \u2192 \uACE0\uC18D \uACBD\uD5D8\uC2DD\uC73C\uB85C \uC774\uC5B4 \uBD99\uC784",emp:"\uACBD\uD5D8\uC2DD \uC800\uD56D \uCD94\uC815 (\uB2E4\uB3D9\uC120\xB7\uACE0\uC18D)"},sz:{btn:"\uD06C\uAE30 \uCC3E\uAE30",run:"\uCC3E\uB294 \uC911\u2026",none:"\uC870\uAC74\uC744 \uBAA8\uB450 \uB9CC\uC871\uD558\uB294 \uD06C\uAE30\uB97C 220 m \uC548\uC5D0\uC11C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC18D\uB825\uC774\uB098 \uD56D\uC18D \uAC70\uB9AC\uB97C \uB0AE\uCD94\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC5EC \uBCF4\uC138\uC694.",use:"\uC774 \uD06C\uAE30\uB85C",slender:"\uB0A0\uC52C\uD615",balanced:"\uADE0\uD615\uD615",stable:"\uC548\uC815\uD615",uses:n=>`\uAE30\uC900: \uCD5C\uACE0 ${n.vmax}\uB178\uD2B8, \uD56D\uC18D ${ft(n.range)} nm, \uC9C0\uAE08 \uACE0\uB978 \uC7A5\uBE44 (\uB2E4\uB978 \uD0ED\uC5D0\uC11C \uBC14\uAFC0 \uC218 \uC788\uC74C)`},ch:{pick:"\uB3C4\uC804 \uACFC\uC81C\uB97C \uACE0\uB974\uC138\uC694",on:"\uB3C4\uC804 \uC911",rules:"\uADDC\uCE59",checks:"\uC810\uAC80 \uBAA8\uB450 \uD1B5\uACFC",score:"\uC810\uC218",best:"\uB0B4 \uCD5C\uACE0 \uAE30\uB85D",none:"\uAE30\uB85D \uC5C6\uC74C",save:"\uAE30\uB85D \uC800\uC7A5",saved:"\uC0C8 \uCD5C\uACE0 \uAE30\uB85D \uC800\uC7A5\uB428!",notBest:"\uAE30\uC874 \uCD5C\uACE0 \uAE30\uB85D\uC774 \uB354 \uC88B\uC2B5\uB2C8\uB2E4",share:"\uB3C4\uC804\uC7A5 \uB9C1\uD06C \uBCF5\uC0AC",card:"\uC810\uC218 \uCE74\uB4DC PNG",quit:"\uB3C4\uC804 \uADF8\uB9CC\uD558\uAE30",invalid:"\uC544\uC9C1 \uADDC\uCE59\uC774\uB098 \uC810\uAC80\uC744 \uBABB \uB9DE\uCDC4\uC2B5\uB2C8\uB2E4",copied:"\uB9C1\uD06C \uBCF5\uC0AC\uB428 \u2713",shareText:(n,t)=>`NavalTool \uD568\uC815 \uB9CC\uB4E4\uAE30 \uB3C4\uC804 "${n}"\uC5D0\uC11C ${t}\uB97C \uAE30\uB85D\uD588\uC5B4\uC694. \uC774\uACA8 \uBCF4\uC138\uC694:`},dg:{tip:"3D \uD654\uBA74\uC5D0\uC11C \uC7A5\uBE44\uB97C \uB04C\uC5B4 \uC55E\uB4A4\uB85C \uC62E\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBE68\uAC04 \uC0C1\uC790\uB294 \uACB9\uCE5C \uACF3\uC785\uB2C8\uB2E4.",auto:"\uC790\uB3D9 \uBC30\uCE58",sel:"\uC120\uD0DD\uD55C \uC7A5\uBE44",reset:"\uC6D0\uB798 \uC790\uB9AC",fwd:"\uC55E\uC73C\uB85C",aft:"\uB4A4\uB85C",done:"\uB2EB\uAE30"},note:"\uAC1C\uB150 \uC124\uACC4 \uC218\uC900\uC758 \uCD94\uC815\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uD568\uC815 \uC124\uACC4\uB098 \uD2B9\uC815 \uD568\uC815\uC758 \uC131\uB2A5\uC774 \uC544\uB2D9\uB2C8\uB2E4.",photoOn:"\uC0AC\uC9C4 \uBAA8\uB4DC \uB044\uAE30",photoOff:"\uC0AC\uC9C4 \uBAA8\uB4DC",saved:"PNG \uC800\uC7A5\uB428",slotsTitle:"\uBB34\uC7A5\xB7\uC13C\uC11C",sideHint:"\uC5EC\uB7EC \uAC1C \uC120\uD0DD",short:{sink:"\uACFC\uC801",freeboard:"\uAC74\uD604 \uBD80\uC871",gm:"\uBCF5\uC6D0\uC131(GM) \uBD80\uC871",power:"\uCD9C\uB825 \uACFC\uB2E4",speed:"\uC18D\uB825 \uACFC\uB2E4",aviation:"\uD5EC\uAE30 \uAC11\uD310 \uACF5\uAC04 \uBD80\uC871",fuel:"\uC5F0\uB8CC \uACFC\uB2E4"},k:{disp:"\uBC30\uC218\uB7C9",T:"\uD758\uC218",P:"\uCD9C\uB825",allOk:"\uC810\uAC80 7\uAC1C \uBAA8\uB450 \uD1B5\uACFC. \uACB0\uACFC \uD0ED\uC5D0\uC11C \uC790\uC138\uD788 \uBCF4\uAE30"}}:{disp:"Full-load displacement",light:"Lightship",draught:"Draught",power:"Installed power",crew:"Crew",gm:"Metacentric height GM",fuel:"Fuel",endur:"Endurance",fn:"Froude number",cb:"Block coefficient",lwl:"Waterline length",cruise:"Cruise power",elec:"Generators",unmanned:"Unmanned",checks:"7 checks",wb:"Weight breakdown",groups:{struct:"Hull structure",outfit:"Outfit & systems",mach:"Propulsion",elec:"Electrical",equip:"Weapons & sensors",accom:"Accommodation",margin:"Margin",fuel:"Fuel",other:"Other deadweight"},ck:{sink:[n=>`Draught ${ft(n.h.T,2)} m leaves a safe margin to the deck.`,n=>`Overloaded: draught ${ft(n.h.T,2)} m is too close to the deck. Make the hull bigger or remove equipment.`],freeboard:[(n,t)=>`Freeboard ${ft(n.freeboard,2)} m (min. ${ft(t.val,2)} m)`,(n,t)=>`Freeboard ${ft(n.freeboard,2)} m is below ${ft(t.val,2)} m. Increase the depth D.`],gm:[(n,t)=>t.warn?`GM ${ft(n.GM,2)} m: very stiff, rolling will be quick and violent.`:`GM ${ft(n.GM,2)} m (min. ${ft(t.val,2)} m)`,(n,t)=>`GM ${ft(n.GM,2)} m is below ${ft(t.val,2)} m. Widen the hull or move weight lower.`],power:[(n,t)=>t.warn?`Power density ${ft(n.kwPerT,1)} kW/t: high, needs a big machinery space.`:`Power density ${ft(n.kwPerT,1)} kW/t`,n=>`Power density ${ft(n.kwPerT,1)} kW/t is unrealistic. Lower the top speed.`],speed:[(n,t)=>t.warn?`Froude number ${ft(n.Fn,2)}: hump region, power climbs steeply.`:`Froude number ${ft(n.Fn,2)}`,n=>`Froude number ${ft(n.Fn,2)} is too fast for a displacement monohull this long. Use a multihull or a planing form.`],aviation:[(n,t)=>t.val&&t.val!=="none"?"Aviation facilities fit the hull.":"No aviation facilities",(n,t)=>t.val==="heli"?"A helicopter deck with hangar needs at least 90 m length and 12.5 m beam.":t.val==="helideck"?"A helicopter deck needs at least 70 m length.":"A UAV deck needs at least 38 m length."],fuel:[(n,t)=>`Fuel is ${ft(t.val*100,1)}% of displacement${t.warn?" (on the heavy side)":""}`,(n,t)=>`Fuel is ${ft(t.val*100,1)}% of displacement, too much. Reduce range or cruise speed.`]},X:{space:[(n,t)=>`Deck space: ${ft(t.val.need)} of about ${ft(t.val.avail)} m used`,(n,t)=>`Not enough deck: the equipment needs ${ft(t.val.need)} m but only about ${ft(t.val.avail)} m is free. Lengthen the ship or remove items.`],layout:[()=>"Deck layout: nothing overlaps",(n,t)=>`${t.val} Drag it on the 3D ship or press "Auto-arrange".`],imo:[()=>"Large-angle stability (GZ) meets all 6 IMO criteria.",(n,t)=>`Large-angle stability fails the IMO criteria: ${t.val}. Add beam or depth.`]},shortX:{space:"not enough deck",layout:"items overlap",imo:"fails IMO stability"},where:{house:"the deckhouse",hangar:"the hangar",flight:"the flight deck",edge:"the deck edge"},imoN:{a30:"area 0\u201330\xB0",a40:"area 0\u201340\xB0",a3040:"area 30\u201340\xB0",gz30:"GZ at 30\xB0 or more",amax:"angle of max. GZ",gm:"initial GM"},lnPlan:"Waterline (top view)",lnPlanHint:"drag the dots up or down",lnProf:"Profile (side view)",lnProfHint:"bow rake, sheer, stern rise",lnBody:"Body plan (sections)",lnBodyHint:"drag sideways: section fullness and flare",fm:{Cp:"Prismatic coefficient Cp",CpTip:"Displaced volume \xF7 (midship area \xD7 waterline length). Lower means finer ends, better at high speed, but less displacement.",Cm:"Midship coefficient Cm",CmTip:"Midship section area \xF7 (beam \xD7 draught). Higher means a harder bilge and a flatter bottom.",lcb:"Centre of buoyancy LCB",lcbTip:"Distance from mid-waterline to the centre of buoyancy, % of waterline length, forward positive. Fast ships favour aft (\u2212).",cwp:"Waterplane coefficient Cwp",cwpTip:"Waterplane area \xF7 (waterline length \xD7 beam). Higher gives more initial stability (BM). On automatic it follows the sectional-area curve.",iE:"Entrance half-angle",iETip:"Half-angle of the design waterline at the stem. On automatic it uses the Holtrop estimate.",wT:"Transom width (waterline, \xD7 beam)",wTTip:"Width of the design waterline at the transom, as a fraction of the beam.",tT:"Transom immersion (\xD7 draught)",tTTip:"How deep the bottom of the transom sits below the waterline, as a fraction of the draught. Faster ships have more.",flare:"Flare",auto:"auto",lock:"Keep coefficients (dragging a dot re-solves the rest)",fit:"Fit to speed",clear:"Clear dragged dots",reset:"Start values",csv:"Offset table CSV",obj:"3D hull OBJ (for Rhino)",pSac:"Sectional-area curve",pSacHint:"drag up or down: volume there",pPlanHint:"drag up or down: waterline width",pProfHint:"bow rake, sheer, transom, forefoot",pBodyHint:"drag sideways: section fullness",dashed:"dashed: automatic hull",iEs:"Entrance",colT:"Target",colD:"Design WL",colL:"Loaded",Tcol:"Draught",cwpMiss:n=>`This Cp and transom cannot reach the Cwp you set, so it is ${n}. Try a smaller entrance angle or a narrower transom.`,fitDone:(n,t,e)=>`Set Cp ${t} and LCB ${e}% for Froude number ${n}. These follow general trends in published design guidance; use them as a starting point.`,limit:'The dot stopped where the rest of the hull can still keep the coefficients. To go further, change Cp or LCB above, or turn off "Keep coefficients".',fairOk:"Fairness check: all 6 waterlines run without a wiggle.",fairBad:n=>`Fairness check: the waterline at ${n} wiggles. Move a dragged dot back a little.`},spStd2:"Automatic hull",perfStd2:"Automatic hull",legacy:"older hull",lnAft:"Stern",lnFwd:"Bow",lnStern:"Stern",lnBow:"Bow",lnAftSt:"aft sections",lnFwdSt:"forward sections",sp:"Speed\u2013power curve",spYou:"Your lines",spStd:"Standard lines",spInst:"Installed power",spAt:"Speed",spNeed:"Power needed",perfT:"Basic performance",perfStd:"Standard",perfYou:"Your lines",pf:{disp:"Full-load displacement",T:"Draught",cb:"Block coefficient Cb",cp:"Prismatic coefficient Cp",cm:"Midship coefficient Cm",S:"Wetted surface",Pt:"Power for top speed",vSame:"Speed with the same engines",fuel:"Fuel for the range",gm:"GM",gz:"Max. GZ (angle)",roll:"Roll period",imo:"IMO stability",pass:"pass",fail:"fail"},gzT:"Righting-arm curve (GZ)",gzNote:"Conservative: superstructure and downflooding are not included. Navies use their own standards; this compares against the IMO 2008 IS Code general criteria.",gzVan:"vanishing angle",method:{holtrop:"Holtrop\u2013Mennen resistance",blend:"Holtrop\u2013Mennen blended into a high-speed empirical model",emp:"empirical resistance (multihull / high speed)"},sz:{btn:"Find sizes",run:"Searching\u2026",none:"No size up to 220 m meets everything. Lower the speed or range, or remove some equipment.",use:"Use this size",slender:"Slender",balanced:"Balanced",stable:"Stable",uses:n=>`Uses: top speed ${n.vmax} kn, range ${ft(n.range)} nm and the equipment you picked (change them in the other tabs)`},ch:{pick:"Pick a challenge",on:"Challenge on",rules:"Rules",checks:"All design checks pass",score:"Score",best:"My best",none:"no record yet",save:"Save my score",saved:"New best saved!",notBest:"Your earlier best is better",share:"Copy challenge link",card:"Score card PNG",quit:"Leave challenge",invalid:"Rules or checks not met yet",copied:"Link copied \u2713",shareText:(n,t)=>`I scored ${t} in the "${n}" challenge on NavalTool Warship Builder. Beat it:`},dg:{tip:"Drag equipment on the 3D ship to move it fore and aft. Red boxes show clashes.",auto:"Auto-arrange",sel:"Selected",reset:"Standard spot",fwd:"Forward",aft:"Aft",done:"Close"},note:"Concept-stage estimate. Not the design or performance of any real ship.",photoOn:"Exit photo mode",photoOff:"Photo mode",saved:"PNG saved",slotsTitle:"Weapons & sensors",sideHint:"pick any",short:{sink:"overloaded",freeboard:"low freeboard",gm:"low stability (GM)",power:"too much power",speed:"too fast",aviation:"no room for aviation",fuel:"too much fuel"},k:{disp:"displacement",T:"draught",P:"power",allOk:"All 7 checks pass. See Results for details"}},pp=["A","B","M1","M2","AF"],Ln=null,Ul=["hull","L","B","D","vmax","vcr","range","prop","paint","name","num"],st=JSON.parse(JSON.stringify(ss.frigate));st.name=Xn?"\uD55C\uBC14\uB2E4":"Sea Guardian";st.num="151";st.hv=2;function By(){if(location.hash.length<3)return!1;let n=new URLSearchParams(location.hash.slice(1));n.has("p")&&ss[n.get("p")]&&(st=JSON.parse(JSON.stringify(ss[n.get("p")]))),Ul.forEach(s=>{if(!n.has(s))return;let r=["hull","prop","paint","name","num"].includes(s)?n.get(s):+n.get(s);(typeof r=="string"||isFinite(r))&&(st[s]=r)}),st.crewless=n.get("u")==="1",n.has("name")||(st.name=Xn?"\uD55C\uBC14\uB2E4":"Sea Guardian"),n.has("num")||(st.num="151"),st.eq={};let t=s=>s==="B"?"sB":s;is.forEach(s=>{let r=n.has(t(s.id))?t(s.id):s.id;n.has(r)&&!(s.id==="B"&&r==="B"&&isFinite(+n.get(r)))&&(st.eq[s.id]=s.multi?n.get(r).split(".").filter(Boolean):n.get(r))});let e=Wf(n.get("ln"));e?st.lines=e:delete st.lines,st.hv=n.get("hv")==="2"?2:1;let i=$f(n.get("hf"));return i&&st.hv===2?st.form=i:delete st.form,st.hv===2&&delete st.lines,st.off={},(n.get("o")||"").split("_").forEach(s=>{let r=s.match(/^([A-Z0-9]+)(-?\d+(?:\.\d+)?)$/);r&&pp.includes(r[1])&&(st.off[r[1]]=+r[2])}),n.has("ch")&&js[n.get("ch")]&&(Ln=n.get("ch")),!0}function mp(){let n=new URLSearchParams;Ul.forEach(e=>{var i;return n.set(e,(i=st[e])!=null?i:"")}),st.crewless&&n.set("u","1"),is.forEach(e=>{let i=st.eq[e.id];i&&(!Array.isArray(i)||i.length)&&n.set(e.id==="B"?"sB":e.id,Array.isArray(i)?i.join("."):i)}),st.hv===2?(n.set("hv","2"),st.form&&n.set("hf",qf(st.form))):st.lines&&n.set("ln",Vf(st.lines));let t=Object.entries(st.off||{}).filter(([,e])=>Math.abs(e)>.05).map(([e,i])=>e+Math.round(i*10)/10).join("_");t&&n.set("o",t),Ln&&n.set("ch",Ln),history.replaceState(null,"","#"+n.toString())}function Bh(n,t){n.innerHTML=Object.entries(t).map(([e,i])=>`<option value="${e}">${je(i)}</option>`).join("")}Bh(kt("hull"),Qd);Bh(kt("prop"),$s);Bh(kt("paint"),_h);kt("presets").innerHTML=Object.entries(ss).map(([n,t])=>`<button type="button" data-p="${n}">${je(t)}</button>`).join("");kt("slots").innerHTML=is.map(n=>n.multi?`<div class="wb-slot"><label>${je(n)} <span class="hint">\xB7 ${Ct.sideHint}</span></label><div class="wb-checks">${n.opts.filter(t=>t!=="none").map(t=>`<label class="ck"><input type="checkbox" data-slot="${n.id}" value="${t}"> ${je(ze[t])}</label>`).join("")}</div></div>`:`<div class="wb-slot"><label for="s_${n.id}">${je(n)}</label><select id="s_${n.id}" data-slot="${n.id}">${n.opts.map(t=>`<option value="${t}">${je(ze[t])}</option>`).join("")}</select></div>`).join("");var Ll={L:[12,220,1],B:[3,40,.1],D:[1.5,20,.1],vmax:[10,50,1],vcr:[6,30,1],range:[200,1e4,100]};function Fl(){Ul.forEach(t=>{var s;let e=kt(t);e&&(e.value=(s=st[t])!=null?s:"");let i=kt(t+"Out");i&&(i.textContent=ft(+st[t],Ll[t]&&Ll[t][2]<1?1:0))}),kt("crewless").checked=!!st.crewless,is.forEach(t=>{if(t.multi)document.querySelectorAll(`[data-slot="${t.id}"]`).forEach(e=>{e.checked=(st.eq[t.id]||[]).includes(e.value)});else{let e=kt("s_"+t.id);e.value=st.eq[t.id]||t.opts[0]}});let n=kt("s_H").closest(".wb-slot");n.hidden=!["heli","uav"].includes(st.eq.AF)}function gp(){Ul.forEach(n=>{let t=kt(n);if(!t)return;st[n]=["hull","prop","paint","name","num"].includes(n)?t.value:+t.value;let e=kt(n+"Out");e&&(e.textContent=ft(+st[n],Ll[n]&&Ll[n][2]<1?1:0))}),st.vcr>st.vmax&&(st.vcr=st.vmax,kt("vcr").value=st.vcr),st.crewless=kt("crewless").checked,st.eq={},is.forEach(n=>{n.multi?st.eq[n.id]=[...document.querySelectorAll(`[data-slot="${n.id}"]:checked`)].map(t=>t.value):st.eq[n.id]=kt("s_"+n.id).value}),kt("s_H").closest(".wb-slot").hidden=!["heli","uav"].includes(st.eq.AF)}var ep={struct:"#1d4e89",outfit:"#5b8fc7",mach:"#0e9aa7",elec:"#7cc6cc",equip:"#c2410c",accom:"#f4b942",margin:"#94a3b8",fuel:"#334155",other:"#cbd5e1"},Rl=n=>{let t=is.find(e=>e.id===n);return t?je(t):n},np=(n,t)=>(Ct.ck[n.id]||Ct.X[n.id])[n.ok?0:1](t,n),ky=n=>Ct.short[n.id]||Ct.shortX[n.id],zy=null,Hy=null,ei=null;function Gy(n,t,e){let i={x:"kn",y:"MW",title:Ct.sp,inst:Ct.spInst+" "+ft(n.Pinst/1e3,1)+" MW"},s=Math.max(st.vmax*1.2,st.vmax+4);ei=[{pts:Rh(st,n,s),cls:"c-you"}],e&&ei.unshift({pts:Rh(st,e.r,s),cls:"c-std"});let r=Dh(ei,{inst:n.Pinst,vcr:st.vcr,vmax:st.vmax},i),a=st.hv===2?Ct.spStd2:Ct.spStd,o=`<h3>${Ct.sp}</h3><div class="wb-legend">${e?`<span><i style="background:#94a3b8"></i>${a}</span>`:""}<span><i style="background:#0e9aa7"></i>${Ct.spYou}</span><span><i style="background:#c2410c"></i>${Ct.spInst}</span></div>`;o+=`<div class="wb-chartbox" id="spBox">${r.svg}</div>`,o+=`<label class="wb-read">${Ct.spAt} <b id="spV">${ft(st.vmax)}</b> kn <input type="range" id="spR" min="4" max="${Math.round(s)}" step="0.5" value="${st.vmax}"> <span id="spOut"></span></label>`,o+=`<p class="hint">${Ct.method[n.rMax.method]||""}</p>`;let c=(u,d,f)=>`<tr><th>${u}</th>${e?`<td>${f}</td>`:""}<td><b>${d}</b></td></tr>`,l=e,h=u=>u.imo.pass?`<span class="wb-ok">\u2713 ${Ct.pf.pass}</span>`:`<span class="wb-bad">\u2715 ${Ct.pf.fail}</span>`;return o+=`<h3>${Ct.perfT}</h3><table class="wb-perf"><thead><tr><th></th>${l?`<th>${st.hv===2?Ct.perfStd2:Ct.perfStd}</th>`:""}<th>${l?Ct.perfYou:""}</th></tr></thead><tbody>`,o+=c(Ct.pf.disp,ft(n.disp)+" t",l&&ft(l.r.disp)+" t"),o+=c(Ct.pf.T,ft(n.h.T,2)+" m",l&&ft(l.r.h.T,2)+" m"),o+=c(Ct.pf.cb,ft(t.coefs.Cb,3),l&&ft(l.coefs.Cb,3)),o+=c(Ct.pf.cp,ft(t.coefs.Cp,3),l&&ft(l.coefs.Cp,3)),o+=c(Ct.pf.cm,ft(t.coefs.Cm,3),l&&ft(l.coefs.Cm,3)),o+=c(Ct.pf.S,ft(n.h.S)+" m\xB2",l&&ft(l.r.h.S)+" m\xB2"),o+=c(Ct.pf.Pt,ft(n.Pinst/1e3,1)+" MW",l&&ft(l.r.Pinst/1e3,1)+" MW"),l&&(o+=c(Ct.pf.vSame,ft(Of(st,n,l.r.Pinst),1)+" kn",ft(st.vmax,1)+" kn")),o+=c(Ct.pf.fuel,ft(n.fuel)+" t",l&&ft(l.r.fuel)+" t"),o+=c(Ct.pf.gm,ft(n.GM,2)+" m",l&&ft(l.r.GM,2)+" m"),o+=c(Ct.pf.gz,`${ft(t.st.imo.maxGz,2)} m (${ft(t.st.imo.maxDeg)}\xB0)`,l&&`${ft(l.st.imo.maxGz,2)} m (${ft(l.st.imo.maxDeg)}\xB0)`),o+=c(Ct.pf.roll,ft(t.roll,1)+" s",l&&ft(l.roll,1)+" s"),o+=c(Ct.pf.imo,h(t.st),l&&h(l.st)),o+="</tbody></table>",o}function Vy(n,t){let e=t.st.imo,i=`<h3>${Ct.gzT} ${e.pass?'<span class="wb-ok">\u2713</span>':'<span class="wb-bad">\u2715</span>'}</h3>`;return i+='<div class="wb-legend"><span><i style="background:#0e9aa7"></i>GZ</span><span><i style="background:#c2410c"></i>GM</span><span><i style="background:#94a3b8"></i>0.2 m</span></div>',i+=`<div class="wb-chartbox">${tp(t.st.gz,n.GM,e,{x:"\xB0",y:"GZ m",title:Ct.gzT})}</div><ul class="wb-checklist wb-imo">`,e.items.forEach(s=>{i+=`<li class="${s.ok?"ok":"bad"}">${Ct.imoN[s.id]}: <b>${ft(s.val,s.d)} ${s.unit}</b> (\u2265 ${ft(s.min,s.d)})</li>`}),i+=`</ul><p class="hint">${e.vanish?Ct.gzVan+" "+ft(e.vanish)+"\xB0 \xB7 ":""}${Ct.gzNote}</p>`,i}function Wy(n,t,e){let i=(p,_,g)=>`<div class="stat${g?" hl":""}"><b>${p}</b><span>${_}</span></div>`,s=n.checks.length,r='<div class="grid kpis">'+i(ft(n.disp)+" t",Ct.disp,!0)+i(ft(n.h.T,2)+" m",Ct.draught)+i(ft(n.Pinst/1e3,1)+" MW",Ct.power)+i(st.crewless?Ct.unmanned:ft(n.crew),Ct.crew)+i(ft(n.GM,2)+" m",Ct.gm)+i(ft(n.fuel)+" t",Ct.fuel)+"</div>";r+=`<p class="hint" style="margin-top:8px">${Ct.light} ${ft(n.light)} t \xB7 ${Ct.cb} ${ft(n.Cb,3)} \xB7 ${Ct.lwl} ${ft(n.h.Lwl,1)} m \xB7 ${Ct.fn} ${ft(n.Fn,2)} \xB7 ${Ct.cruise} ${ft(n.Pcr/1e3,2)} MW \xB7 ${Ct.elec} ${n.nGen} \xD7 ${ft(n.genEach)} kW \xB7 ${Ct.endur} ${ft(n.endurance,1)}</p>`;let a=n.checks.filter(p=>!p.ok).length,o=Xn?`\uC810\uAC80 ${s}\uAC1C`:`${s} checks`;r+=`<h3>${o} ${a?`<span class="wb-bad">\u2715 ${a}</span>`:'<span class="wb-ok">\u2713</span>'}</h3><ul class="wb-checklist">`,n.checks.forEach(p=>{r+=`<li class="${p.ok?p.warn?"warn":"ok":"bad"}">${np(p,n)}</li>`}),r+="</ul>",t&&(r+=Gy(n,t,e)+Vy(n,t));let c={struct:n.W.struct,outfit:n.W.outfit,mach:n.W.mach,elec:n.W.elec,equip:n.W.equip,accom:n.W.accom,margin:n.W.margin,fuel:n.dwt.fuel,other:n.dw-n.dwt.fuel},l=Object.values(c).reduce((p,_)=>p+_,0);r+=`<h3>${Ct.wb}</h3><div class="wb-bar">`+Object.entries(c).map(([p,_])=>`<span style="width:${_/l*100}%;background:${ep[p]}" title="${Ct.groups[p]}: ${ft(_)} t"></span>`).join("")+"</div>",r+='<div class="wb-legend">'+Object.entries(c).map(([p,_])=>`<span><i style="background:${ep[p]}"></i>${Ct.groups[p]} <b>${ft(_)} t</b></span>`).join("")+"</div>",r+=`<p class="hint">${Ct.note}</p>`,kt("out").innerHTML=r,Xy(n,e);let h=n.checks.find(p=>!p.ok),u=(p,_)=>`<span><b>${p}</b>${_}</span>`,d=Xn?`\uC810\uAC80 ${s}\uAC1C \uBAA8\uB450 \uD1B5\uACFC. \uACB0\uACFC \uD0ED\uC5D0\uC11C \uC790\uC138\uD788 \uBCF4\uAE30`:`All ${s} checks pass. See Results for details`;kt("kpi").innerHTML='<div class="wb-kpis">'+u(ft(n.disp)+" t",Ct.k.disp)+u(ft(n.h.T,2)+" m",Ct.k.T)+u(ft(n.Pinst/1e3,1)+" MW",Ct.k.P)+u(ft(n.GM,2)+" m","GM")+"</div>"+(h?`<div class="wb-fix bad">\u2715 ${np(h,n)}</div>`:`<div class="wb-fix ok">\u2713 ${d}</div>`);let f=n.checks.filter(p=>p.ok).length;kt("badge").innerHTML=`<b>${ip(st.name||"")}${st.num?" \xB7 "+ip(st.num):""}</b><span>${ft(n.disp)} t \xB7 ${ft(st.L)} m \xB7 ${ft(st.vmax)} kn \xB7 <em class="${f===s?"ok":"bad"}">${f===s?"\u2713":"\u2715"} ${f}/${s}</em></span>`+(h?`<i class="wb-bfix">\u2715 ${ky(h)}</i>`:""),Oh(n)}function Xy(n,t){let e=kt("spR");if(!e||!ei)return;let i=kt("spBox"),s=i.querySelector("svg"),r=ei[0].pts[ei[0].pts.length-1].v,a=(c,l)=>{let h=0;for(;h<c.length-2&&c[h+1].v<l;)h++;let u=c[h],d=c[h+1];return u.P+(d.P-u.P)*(l-u.v)/(d.v-u.v)},o=()=>{let c=+e.value;kt("spV").textContent=ft(c,1);let l=a(ei[ei.length-1].pts,c),h=t?a(ei[0].pts,c):null;kt("spOut").innerHTML=`${Ct.spNeed} <b>${ft(l/1e3,1)} MW</b>`+(h!=null?` \xB7 ${st.hv===2?Ct.spStd2:Ct.spStd} ${ft(h/1e3,1)} MW`:"");let u=Dh(ei,{inst:n.Pinst,vcr:st.vcr,vmax:st.vmax},{x:"",y:"",title:"",inst:""}),d=s.querySelector(".c-dot"),f=s.querySelector(".c-dot2");d.setAttribute("cx",u.X(Math.min(c,r))),d.setAttribute("cy",u.Y(l/1e3)),h!=null&&(f.setAttribute("cx",u.X(Math.min(c,r))),f.setAttribute("cy",u.Y(h/1e3)))};e.addEventListener("input",o),o()}function ip(n){return String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}var as=kt("view"),ge=null,sp=null,rp="",xi=null,Qs=null;try{ge=Ff(as,as.dataset.root||"../")}catch{as.classList.add("nogl")}function Ol(n){return ge?(rp!==st.paint&&(sp=Lf(st.paint,_h),rp=st.paint),xi=If(st,n,sp),ge.setShip(xi,{L:st.L,B:st.B,D:st.D,T:n.h.T}),_n&&Bl(),xi):null}function _p(n,t){if(n.checks=n.checks.filter(r=>r.id!=="layout"),!t)return;let e=t.userData.conflicts||[],i=r=>r.startsWith("item:")?Rl(r.slice(5)):Ct.where[r]||r,s=e.length?e.slice(0,1).map(r=>Xn?`${Rl(r.slot)} \u2194 ${r.bad.map(i).join(", ")} \uACB9\uCE68.`:`${Rl(r.slot)} clashes with ${r.bad.map(i).join(", ")}.`).join(" "):"";n.checks.push({id:"layout",ok:!e.length,val:s,warn:!1})}var da=!0;function En(){let n=gi(st);Qs=n,st._T=n.h.T;let t=Ph(st,n),e=t.st.imo.items.filter(a=>!a.ok).map(a=>Ct.imoN[a.id]).join(", ");n.checks.push({id:"imo",ok:t.st.imo.pass,val:e,warn:!1}),st._Td=n.Td;let i=null;if(st.hv===2?!!st.form:!!st.lines){let a=Bf(st);i=Ph(Object.assign({},st,{lines:void 0,form:void 0}),a)}zy=t,Hy=i;let r=Ol(n);_p(n,r),Wy(n,t,i),mp(),$y(),st.hv===2?Il&&(Il.draw(),Il.setResult(n,t.coefs)):Pl&&(Pl.draw(),Pl.setCoefs(qy(t,i))),ge&&da&&(ge.view("hero"),da=!1)}function qy(n,t){let e=n.coefs,i=`Cb ${ft(e.Cb,3)} \xB7 Cp ${ft(e.Cp,3)} \xB7 Cm ${ft(e.Cm,3)} \xB7 ${Xn?"\uD544\uC694 \uCD9C\uB825":"power"} <b>${ft(n.r.Pinst/1e3,1)} MW</b>`;if(!t)return i;let s=(n.r.Pinst/t.r.Pinst-1)*100;return i+` <span class="${s<=0?"wb-ok":"wb-bad"}">(${s<=0?"":"+"}${ft(s,1)}% ${Xn?"\uD45C\uC900 \uB300\uBE44":"vs standard"})</span>`}var ap,xp=()=>{clearTimeout(ap),ap=setTimeout(En,120)};kt("form").addEventListener("input",n=>{n.target.closest("#sizer, #chal, #lines, #hullform")||(gp(),xp())});kt("form").addEventListener("change",n=>{n.target.closest("#sizer, #chal, #lines, #hullform")||(n.target.id==="hull"&&(delete st.lines,delete st.form),gp(),xp())});kt("presets").addEventListener("click",n=>{let t=n.target.closest("button[data-p]");if(!t)return;let e={name:st.name,num:st.num};st=JSON.parse(JSON.stringify(ss[t.dataset.p])),Object.assign(st,e),st.off={},st.hv=2,document.querySelectorAll("#presets button").forEach(i=>i.classList.toggle("on",i===t)),Fl(),da=!0,En()});var Pl=null;kt("lines")&&(Pl=Xf(kt("lines"),()=>st,(n,t)=>{if(st.lines=n,t){En();return}if(Qs&&ge){let e=gi(Object.assign({},st,{_fast:!0}));Ol(e)}},Ct));var Il=null;kt("hullform")&&(Il=Yf(kt("hullform"),{getD:()=>st,T:Ct,f:ft,onChange:(n,t)=>{if(n?st.form=n:delete st.form,t){En();return}if(Qs&&ge){let e=gi(Object.assign({},st,{_fast:!0}));Ol(e)}}}));function $y(){let n=st.hv!==2;kt("hullform")&&(kt("hullform").hidden=n),kt("lines")&&(kt("lines").hidden=!n),kt("legacyNote")&&(kt("legacyNote").hidden=!n),kt("formHint")&&(kt("formHint").hidden=n)}var op=kt("linesReset");op&&op.addEventListener("click",()=>{delete st.lines,delete st.form,En()});var lp=kt("toForm");lp&&lp.addEventListener("click",()=>{st.hv=2,delete st.lines,delete st.form,En()});var _n=null,ti=null,Dl=new Br,Nl=new At;function cp(n){let t=ge.renderer.domElement.getBoundingClientRect();Nl.set((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1),Dl.setFromCamera(Nl,ge.camera);let i=(xi?Dl.intersectObject(xi,!0):[]).find(s=>s.object.userData.slot&&pp.includes(s.object.userData.slot));return i?i.object.userData.slot:null}function hp(n,t){let e=ge.renderer.domElement.getBoundingClientRect();Nl.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),Dl.setFromCamera(Nl,ge.camera);let i=new Ye(new H(0,1,0),-t),s=new H;return Dl.ray.intersectPlane(i,s)?s.x+st.L/2:null}function Bl(){let n=kt("sel");if(!n)return;if(!_n||!xi||!(xi.userData.items||[]).some(e=>e.slot===_n)){n.hidden=!0,_n=null;return}let t=st.eq[_n];n.hidden=!1,n.querySelector("b").textContent=`${Rl(_n)} \xB7 ${je(ze[t]||ze.none)}`}if(ge){let n=ge.renderer.domElement;n.addEventListener("pointerdown",i=>{let s=cp(i);if(!s)return;let r=xi.userData.items.find(c=>c.slot===s),a=xi.userData.deckZ((r.a+r.b)/2)-(st._T||0),o=hp(i,a);o!=null&&(ti={slot:s,y:a,x0:o,off0:(st.off||{})[s]||0,moved:!1,id:i.pointerId},_n=s,Bl(),ge.controls.enabled=!1,n.setPointerCapture(i.pointerId),i.preventDefault())});let t=0;n.addEventListener("pointermove",i=>{if(!ti){n.style.cursor=cp(i)?"move":"";return}let s=hp(i,ti.y);s!=null&&(st.off=st.off||{},st.off[ti.slot]=Math.max(-st.L,Math.min(st.L,ti.off0+(s-ti.x0))),ti.moved=!0,t||(t=requestAnimationFrame(()=>{t=0;let r=Ol(Qs);_p(Qs,r)})))});let e=()=>{if(!ti)return;let i=ti.moved;ti=null,ge.controls.enabled=!0,i&&En()};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e)}var up=n=>{_n&&(st.off=st.off||{},st.off[_n]=(st.off[_n]||0)+n,En())};kt("sel")&&(kt("selFwd").addEventListener("click",()=>up(1)),kt("selAft").addEventListener("click",()=>up(-1)),kt("selReset").addEventListener("click",()=>{_n&&st.off&&delete st.off[_n],En()}),kt("selClose").addEventListener("click",()=>{_n=null,Bl()}));var dp=kt("autoArr");dp&&dp.addEventListener("click",()=>{st.off={},_n=null,Bl(),En()});function Yy(){let n=kt("szInfo");n&&(n.textContent=Ct.sz.uses(st))}kt("szGo")&&kt("szGo").addEventListener("click",async()=>{let n=kt("szGo"),t=kt("szOut");n.disabled=!0,n.textContent=Ct.sz.run,t.innerHTML='<div class="wb-prog"><i id="szBar"></i></div>';let e=JSON.parse(JSON.stringify(st));delete e.off;let i=await Gf(e,s=>{let r=kt("szBar");r&&(r.style.width=Math.round(s*100)+"%")});if(n.disabled=!1,n.textContent=Ct.sz.btn,!i.length){t.innerHTML=`<p class="wb-bad">${Ct.sz.none}</p>`;return}t.innerHTML='<div class="wb-sizes">'+i.map((s,r)=>`<div class="wb-size"><b>${Ct.sz[s.shape]}</b><span>${ft(s.d.L)} \xD7 ${ft(s.d.B,1)} \xD7 ${ft(s.d.D,1)} m</span><span>${ft(s.r.disp)} t \xB7 ${ft(s.r.Pinst/1e3,1)} MW \xB7 GM ${ft(s.r.GM,2)} m</span><button type="button" class="ghost" data-sz="${r}">${Ct.sz.use}</button></div>`).join("")+"</div>",t.querySelectorAll("[data-sz]").forEach(s=>s.addEventListener("click",()=>{let r=i[+s.dataset.sz];Object.assign(st,{L:r.d.L,B:r.d.B,D:r.d.D}),st.off={},Fl(),da=!0,En(),window.ntTrack&&window.ntTrack("wb_size_use")})),window.ntTrack&&window.ntTrack("wb_size_find")});function Oh(n){Yy();let t=kt("chal");if(!t)return;let e=Ih();if(!Ln){t.innerHTML=`<p class="hint">${Ct.ch.pick}</p><div class="wb-chlist">`+Object.entries(js).map(([c,l])=>{let h=e[c];return`<button type="button" class="wb-chbtn" data-ch="${c}"><b>${je(l)}</b><span>${je(l.goal)}</span><em>${Ct.ch.best}: ${h?ft(h.score,l.d)+" "+l.unit:Ct.ch.none}</em></button>`}).join("")+"</div>",kt("chalBar").hidden=!0;return}let i=Zf(Ln,st,n),s=i.c,r=e[Ln],a=ft(i.score,s.d)+" "+s.unit;t.innerHTML=`<div class="wb-chhead"><b>${je(s)}</b><span>${je(s.goal)}</span></div><ul class="wb-checklist">`+i.rules.map(c=>`<li class="${c.ok?"ok":"bad"}">${je(c.q)}</li>`).join("")+`<li class="${i.checksOk?"ok":"bad"}">${Ct.ch.checks}</li></ul><div class="wb-chscore"><span>${Ct.ch.score}</span><b class="${i.valid?"":"off"}">${a}</b><em>${Ct.ch.best}: ${r?ft(r.score,s.d)+" "+s.unit:Ct.ch.none}</em></div><p class="hint">\u{1F4A1} ${je(s.tip)}</p><div class="actions"><button type="button" id="chSave"${i.valid?"":" disabled"}>${Ct.ch.save}</button><button type="button" class="ghost" id="chShare">${Ct.ch.share}</button><button type="button" class="ghost" id="chCard"${i.valid?"":" disabled"}>${Ct.ch.card}</button><button type="button" class="ghost" id="chQuit">${Ct.ch.quit}</button></div><p class="hint" id="chMsg">${i.valid?"":Ct.ch.invalid}</p>`;let o=kt("chalBar");o.hidden=!1,o.innerHTML=`<b>${je(s)}</b> <span class="${i.valid?"ok":"bad"}">${i.valid?"\u2713":"\u2715"} ${a}</span>`,kt("chSave").addEventListener("click",()=>{let c=Kf(Ln,i.score,location.hash,st.name);c&&Oh(n),kt("chMsg").textContent=c?"\u{1F3C6} "+Ct.ch.saved:Ct.ch.notBest,window.ntTrack&&window.ntTrack("wb_challenge_save",{challenge:Ln})}),kt("chShare").addEventListener("click",()=>{let c=Ct.ch.shareText(je(s),a)+" "+location.href;navigator.share?navigator.share({text:c}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText(c),kt("chMsg").textContent=Ct.ch.copied}),kt("chCard").addEventListener("click",()=>Zy(je(s),a)),kt("chQuit").addEventListener("click",()=>{Ln=null,mp(),Oh(n)})}kt("chal")&&kt("chal").addEventListener("click",n=>{let t=n.target.closest("[data-ch]");if(!t)return;Ln=t.dataset.ch;let e=js[Ln],i={name:st.name,num:st.num};st=JSON.parse(JSON.stringify(ss[e.start])),Object.assign(st,i,e.fix||{}),st.off={},st.hv=2,Fl(),da=!0,En(),window.ntTrack&&window.ntTrack("wb_challenge_start",{challenge:Ln})});kt("chalBar")&&kt("chalBar").addEventListener("click",()=>fa(1));function Zy(n,t){if(!ge)return;let e=new Image;e.onload=()=>{let r=document.createElement("canvas");r.width=1200,r.height=630;let a=r.getContext("2d"),o=Math.max(1200/e.width,630/e.height);a.drawImage(e,(1200-e.width*o)/2,(630-e.height*o)/2,e.width*o,e.height*o);let c=a.createLinearGradient(0,0,0,630);c.addColorStop(0,"rgba(11,37,69,.85)"),c.addColorStop(.45,"rgba(11,37,69,0)"),a.fillStyle=c,a.fillRect(0,0,1200,630),a.fillStyle="#fff",a.font="700 34px system-ui,sans-serif",a.fillText(n,48,70),a.font="800 78px system-ui,sans-serif",a.fillText(t,48,160),a.font="600 28px system-ui,sans-serif",a.fillText(`${st.name||""} ${st.num?"\xB7 "+st.num:""}  ${ft(Qs.disp)} t \xB7 ${ft(st.L)} m \xB7 ${ft(st.vmax)} kn`,48,205),a.font="600 24px system-ui,sans-serif",a.fillStyle="rgba(255,255,255,.85)",a.fillText("navaltool.com/warship-builder",48,594);let l=document.createElement("a");l.href=r.toDataURL("image/png"),l.download="warship-challenge.png",l.click()},e.src=ge.snapshot(1.5)}function fa(n){document.querySelectorAll(".wb-tabs [data-tab]").forEach(s=>{let r=s.dataset.tab===String(n);s.classList.toggle("on",r),s.setAttribute("aria-selected",r?"true":"false")}),document.querySelectorAll(".wb-pane").forEach(s=>s.classList.toggle("on",s.dataset.pane===String(n))),kt("form").hidden=String(n)==="5";let t=document.querySelector(".wb-panel");t&&t.scrollHeight>t.clientHeight&&(t.scrollTop=0);let e=document.querySelector(".wb-tabs"),i=document.querySelector(".wb-pane.on");if(e&&i&&getComputedStyle(e).position==="sticky"&&window.innerWidth<=900){let s=i.getBoundingClientRect().top-e.getBoundingClientRect().bottom;(s<0||i.getBoundingClientRect().top>window.innerHeight)&&window.scrollBy(0,s-8)}}document.querySelector(".wb-tabs").addEventListener("click",n=>{let t=n.target.closest("[data-tab]");t&&fa(t.dataset.tab)});kt("kpi").addEventListener("click",()=>fa(5));kt("badge").addEventListener("click",()=>fa(5));kt("kpi").addEventListener("keydown",n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),fa(5))});var kl=(n,t)=>{let e=kt(n);e&&e.addEventListener("click",t)};document.querySelectorAll("[data-view]").forEach(n=>n.addEventListener("click",()=>ge&&ge.view(n.dataset.view)));kl("photo",()=>{let n=as.classList.toggle("photo");kt("photo").textContent=n?Ct.photoOn:Ct.photoOff,ge&&ge.autoRotate(n)});kl("png",()=>{if(!ge)return;let n=ge.snapshot(2),t=document.createElement("a");t.href=n,t.download=(st.name||"warship").replace(/[^\w\-가-힣]+/g,"_")+".png",t.click(),window.ntTrack&&window.ntTrack("export_png")});kl("opts",()=>as.classList.toggle("opts"));kl("full",()=>{document.fullscreenElement?document.exitFullscreen():as.requestFullscreen&&as.requestFullscreen()});var Nh=kt("sun"),Uh=kt("sea"),Fh=kt("spd"),ua=kt("quality"),fp;Nh&&Nh.addEventListener("input",()=>{clearTimeout(fp),fp=setTimeout(()=>ge&&ge.setSun(+Nh.value),60)});Uh&&Uh.addEventListener("input",()=>ge&&ge.setSea(+Uh.value));Fh&&Fh.addEventListener("input",()=>ge&&ge.setSpeed(+Fh.value));ua&&ua.addEventListener("change",()=>ge&&ge.setQuality(ua.value));var ha=kt("share");ha&&ha.addEventListener("click",()=>{let n=ha.textContent;navigator.clipboard&&navigator.clipboard.writeText(location.href),ha.textContent=Xn?"\uB9C1\uD06C \uBCF5\uC0AC\uB428 \u2713":"Link copied \u2713",setTimeout(()=>ha.textContent=n,1800)});window.matchMedia("(max-width:700px)").matches&&ge&&(ge.setQuality("low"),ua&&(ua.value="low"));By();Fl();En();})();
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
