(()=>{var Nl="187",gs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},of=0,Bh=1,af=2;var ks=1,lf=2,Fr=3,wi=0,xn=1,Pn=2,Bs=0,_s=1,Xi=2,Oh=3,zh=4,cf=5;var Os=100,hf=101,uf=102,df=103,ff=104,pf=200,mf=201,gf=202,xf=203,Hh=204,Gh=205,_f=206,vf=207,yf=208,bf=209,Mf=210,Sf=211,wf=212,Ef=213,Tf=214,Za=0,Ja=1,ja=2,gr=3,Ka=4,Qa=5,tl=6,el=7,Vh=0,Af=1,Rf=2,Ei=0,Wh=1,$h=2,qh=3,$o=4,Xh=5,Yh=6,Zh=7;var Jh=300,zs=301,Ur=302,Fl=303,Ul=304,Hi=1e3,bi=1001,nl=1002,hn=1003,Cf=1004;var qo=1005;var Rn=1006,kl=1007;var Yi=1008;var Nn=1009,jh=1010,Kh=1011,kr=1012,Bl=1013,ci=1014,hi=1015,qn=1016,Ol=1017,zl=1018,Hs=1020,Qh=35902,tu=35899,eu=1021,nu=1022,ui=1023,Gi=1026,Zi=1027,iu=1028,Hl=1029,vs=1030,Gl=1031;var Vl=1033,Xo=33776,Yo=33777,Zo=33778,Jo=33779,Wl=35840,$l=35841,ql=35842,Xl=35843,Yl=36196,Zl=37492,Jl=37496,jl=37488,Kl=37489,jo=37490,Ql=37491,tc=37808,ec=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,lc=37816,cc=37817,hc=37818,uc=37819,dc=37820,fc=37821,pc=36492,mc=36494,gc=36495,xc=36283,_c=36284,Ko=36285,vc=36286;var po=2300,il=2301,qa=2302,Th=2303,Ah=2400,Rh=2401,Ch=2402;var Pf=3200;var yc=0,If=1,di="",je="srgb",mo="srgb-linear",go="linear",De="srgb";var Xa=7680;var Lf=519,Df=512,Nf=513,Ff=514,su=515,Uf=516,kf=517,ru=518,ou=519,au=35044;var lu="300 es",Kn=2e3,xr=2001;function v0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function y0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bf(){let n=_r("canvas");return n.style.display="block",n}var vd={},vr=null;function xo(...n){let t="THREE."+n.shift();vr?vr("log",t,...n):console.log(t,...n)}function Of(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function se(...n){n=Of(n);let t="THREE."+n.shift();if(vr)vr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function le(...n){n=Of(n);let t="THREE."+n.shift();if(vr)vr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function lo(...n){let t=n.join(" ");t in vd||(vd[t]=!0,se(...n))}function zf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Hf={[Za]:Za,[ja]:tl,[Ka]:Ka,[gr]:Qa,[Ja]:Ja,[tl]:ja,[el]:el,[Qa]:gr},oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=1234567,co=Math.PI/180,yr=180/Math.PI;function Ji(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function pe(n,t,e){return Math.max(t,Math.min(e,n))}function cu(n,t){return(n%t+t)%t}function b0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function M0(n,t,e){return n!==t?(e-n)/(t-n):0}function ho(n,t,e){return(1-e)*n+e*t}function S0(n,t,e,i){return ho(n,t,1-Math.exp(-e*i))}function w0(n,t=1){return t-Math.abs(cu(n,t*2)-t)}function E0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function T0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function A0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function R0(n,t){return n+Math.random()*(t-n)}function C0(n){return n*(.5-Math.random())}function P0(n){n!==void 0&&(yd=n);let t=yd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function I0(n){return n*co}function L0(n){return n*yr}function D0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function N0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function hu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function F0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*h,a*c);break;default:se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uu(n,t){if(t.constructor===Float32Array)return n;let e=bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function du(n,t){if(t.constructor===Float32Array)return n;let e=bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var xe={DEG2RAD:co,RAD2DEG:yr,generateUUID:Ji,clamp:pe,euclideanModulo:cu,mapLinear:b0,inverseLerp:M0,lerp:ho,damp:S0,pingpong:w0,smoothstep:E0,smootherstep:T0,randInt:A0,randFloat:R0,randFloatSpread:C0,seededRandom:P0,degToRad:I0,radToDeg:L0,isPowerOfTwo:D0,ceilPowerOfTwo:N0,floorPowerOfTwo:hu,setQuaternionFromProperEuler:F0,normalize:du,denormalize:uu},_u=class _u{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_u.prototype.isVector2=!0;var Et=_u,Gn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),C=Math.sin(y);g=Math.sin(g*y)/C,a=Math.sin(a*y)/C,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vu=class vu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return eh.copy(this).projectOnVector(t),this.sub(eh)}reflect(t){return this.sub(eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vu.prototype.isVector3=!0;var V=vu,eh=new V,bd=new Gn,yu=class yu{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=s[0],m=s[3],g=s[6],y=s[1],C=s[4],b=s[7],T=s[2],S=s[5],_=s[8];return r[0]=o*x+a*y+l*T,r[3]=o*m+a*C+l*S,r[6]=o*g+a*b+l*_,r[1]=c*x+h*y+u*T,r[4]=c*m+h*C+u*S,r[7]=c*g+h*b+u*_,r[2]=d*x+f*y+p*T,r[5]=d*m+f*C+p*S,r[8]=d*g+f*b+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return lo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nh.makeScale(t,e)),this}rotate(t){return lo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nh.makeRotation(-t)),this}translate(t,e){return lo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yu.prototype.isMatrix3=!0;var he=yu,nh=new he,Md=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sd=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U0(){let n={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===De&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===De&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mo]:{primaries:t,whitePoint:i,transfer:go,toXYZ:Md,fromXYZ:Sd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:De,toXYZ:Md,fromXYZ:Sd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),n}var ye=U0();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var js,sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{js===void 0&&(js=_r("canvas")),js.width=t.width,js.height=t.height;let s=js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=js}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zi(e[i]/255)*255):e[i]=zi(e[i]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},k0=0,br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ih(s[o].image)):r.push(ih(s[o]))}else r=ih(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ih(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?sl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var B0=0,sh=new V,wn=class n extends oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=bi,s=bi,r=Rn,o=Yi,a=ui,l=Nn,c=n.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Ji(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Jh;wn.DEFAULT_ANISOTROPY=1;var bu=class bu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,b=(f+1)/2,T=(g+1)/2,S=(h+d)/4,_=(u+x)/4,E=(p+m)/4;return C>b&&C>T?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=S/i,r=_/i):b>T?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=E/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=_/r,s=E/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bu.prototype.isVector4=!0;var ze=bu,rl=class extends oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends rl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},_o=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Dl=class Dl{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,p,x,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),o=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(O0,t,z0)}lookAt(t,e,i){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),rs.crossVectors(i,On),rs.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),rs.crossVectors(i,On)),rs.normalize(),va.crossVectors(On,rs),s[0]=rs.x,s[4]=va.x,s[8]=On.x,s[1]=rs.y,s[5]=va.y,s[9]=On.y,s[2]=rs.z,s[6]=va.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],C=i[7],b=i[11],T=i[15],S=s[0],_=s[4],E=s[8],N=s[12],P=s[1],D=s[5],B=s[9],w=s[13],v=s[2],M=s[6],A=s[10],R=s[14],F=s[3],U=s[7],z=s[11],O=s[15];return r[0]=o*S+a*P+l*v+c*F,r[4]=o*_+a*D+l*M+c*U,r[8]=o*E+a*B+l*A+c*z,r[12]=o*N+a*w+l*R+c*O,r[1]=h*S+u*P+d*v+f*F,r[5]=h*_+u*D+d*M+f*U,r[9]=h*E+u*B+d*A+f*z,r[13]=h*N+u*w+d*R+f*O,r[2]=p*S+x*P+m*v+g*F,r[6]=p*_+x*D+m*M+g*U,r[10]=p*E+x*B+m*A+g*z,r[14]=p*N+x*w+m*R+g*O,r[3]=y*S+C*P+b*v+T*F,r[7]=y*_+C*D+b*M+T*U,r[11]=y*E+C*B+b*A+T*z,r[15]=y*N+C*w+b*R+T*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*f-c*d,C=a*f-c*u,b=a*d-l*u,T=o*f-c*h,S=o*d-l*h,_=o*u-a*h;return e*(x*y-m*C+g*b)-i*(p*y-m*T+g*S)+s*(p*C-x*T+g*_)-r*(p*b-x*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-i*o,C=e*l-s*o,b=e*c-r*o,T=i*l-s*a,S=i*c-r*a,_=s*c-r*l,E=h*x-u*p,N=h*m-d*p,P=h*g-f*p,D=u*m-d*x,B=u*g-f*x,w=d*g-f*m,v=y*w-C*B+b*D+T*P-S*N+_*E;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/v;return t[0]=(a*w-l*B+c*D)*M,t[1]=(s*B-i*w-r*D)*M,t[2]=(x*_-m*S+g*T)*M,t[3]=(d*S-u*_-f*T)*M,t[4]=(l*P-o*w-c*N)*M,t[5]=(e*w-s*P+r*N)*M,t[6]=(m*b-p*_-g*C)*M,t[7]=(h*_-d*b+f*C)*M,t[8]=(o*B-a*P+c*E)*M,t[9]=(i*P-e*B-r*E)*M,t[10]=(p*S-x*b+g*y)*M,t[11]=(u*b-h*S-f*y)*M,t[12]=(a*N-o*D-l*E)*M,t[13]=(e*D-i*N+s*E)*M,t[14]=(x*C-p*T-m*y)*M,t[15]=(h*T-u*C+d*y)*M,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,m=o*u,g=a*u,y=l*c,C=l*h,b=l*u,T=i.x,S=i.y,_=i.z;return s[0]=(1-(x+g))*T,s[1]=(f+b)*T,s[2]=(p-C)*T,s[3]=0,s[4]=(f-b)*S,s[5]=(1-(d+g))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(p+C)*_,s[9]=(m-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ks.set(s[0],s[1],s[2]).length(),a=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ii.copy(this);let c=1/o,h=1/a,u=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,e.setFromRotationMatrix(ii),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Kn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Kn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===xr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Kn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Kn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===xr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Dl.prototype.isMatrix4=!0;var Re=Dl,Ks=new V,ii=new Re,O0=new V(0,0,0),z0=new V(1,1,1),rs=new V,va=new V,On=new V,wd=new Re,Ed=new Gn,Vi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},H0=0,Td=new V,Qs=new Gn,Ni=new Re,ya=new V,Qr=new V,G0=new V,V0=new Gn,Ad=new V(1,0,0),Rd=new V(0,1,0),Cd=new V(0,0,1),Pd={type:"added"},W0={type:"removed"},tr={type:"childadded",child:null},rh={type:"childremoved",child:null},un=class n extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Vi,i=new Gn,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new he}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Ad,t)}rotateY(t){return this.rotateOnAxis(Rd,t)}rotateZ(t){return this.rotateOnAxis(Cd,t)}translateOnAxis(t,e){return Td.copy(t).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ad,t)}translateY(t){return this.translateOnAxis(Rd,t)}translateZ(t){return this.translateOnAxis(Cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ya.copy(t):ya.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Qr,ya,this.up):Ni.lookAt(ya,Qr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ni),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pd),tr.child=t,this.dispatchEvent(tr),tr.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(W0),rh.child=t,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pd),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,t,G0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,V0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};un.DEFAULT_UP=new V(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $t=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},ba={h:0,s:0,l:0};function oh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ne=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=cu(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=oh(o,r,t+1/3),this.g=oh(o,r,t),this.b=oh(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=Gf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ye.workingToColorSpace(Sn.copy(this),t),Math.round(pe(Sn.r*255,0,255))*65536+Math.round(pe(Sn.g*255,0,255))*256+Math.round(pe(Sn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(Sn.copy(this),e);let i=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=je){ye.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,i=Sn.g,s=Sn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(ba);let i=ho(os.h,ba.h,e),s=ho(os.s,ba.s,e),r=ho(os.l,ba.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new ne;ne.NAMES=Gf;var wr=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new V,Fi=new V,ah=new V,Ui=new V,er=new V,nr=new V,Id=new V,lh=new V,ch=new V,hh=new V,uh=new ze,dh=new ze,fh=new ze,Oi=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){si.subVectors(s,e),Fi.subVectors(i,e),ah.subVectors(t,e);let o=si.dot(si),a=si.dot(Fi),l=si.dot(ah),c=Fi.dot(Fi),h=Fi.dot(ah),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return uh.setScalar(0),dh.setScalar(0),fh.setScalar(0),uh.fromBufferAttribute(t,e),dh.fromBufferAttribute(t,i),fh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uh,r.x),o.addScaledVector(dh,r.y),o.addScaledVector(fh,r.z),o}static isFrontFacing(t,e,i,s){return si.subVectors(i,e),Fi.subVectors(t,e),si.cross(Fi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),si.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;er.subVectors(s,i),nr.subVectors(r,i),lh.subVectors(t,i);let l=er.dot(lh),c=nr.dot(lh);if(l<=0&&c<=0)return e.copy(i);ch.subVectors(t,s);let h=er.dot(ch),u=nr.dot(ch);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(er,o);hh.subVectors(t,r);let f=er.dot(hh),p=nr.dot(hh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(nr,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Id.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Id,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(i).addScaledVector(er,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ai=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ma.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ma.copy(i.boundingBox)),Ma.applyMatrix4(t.matrixWorld),this.union(Ma)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(to),Sa.subVectors(this.max,to),ir.subVectors(t.a,to),sr.subVectors(t.b,to),rr.subVectors(t.c,to),as.subVectors(sr,ir),ls.subVectors(rr,sr),Rs.subVectors(ir,rr);let e=[0,-as.z,as.y,0,-ls.z,ls.y,0,-Rs.z,Rs.y,as.z,0,-as.x,ls.z,0,-ls.x,Rs.z,0,-Rs.x,-as.y,as.x,0,-ls.y,ls.x,0,-Rs.y,Rs.x,0];return!ph(e,ir,sr,rr,Sa)||(e=[1,0,0,0,1,0,0,0,1],!ph(e,ir,sr,rr,Sa))?!1:(wa.crossVectors(as,ls),e=[wa.x,wa.y,wa.z],ph(e,ir,sr,rr,Sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ki=[new V,new V,new V,new V,new V,new V,new V,new V],ri=new V,Ma=new ai,ir=new V,sr=new V,rr=new V,as=new V,ls=new V,Rs=new V,to=new V,Sa=new V,wa=new V,Cs=new V;function ph(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Cs.fromArray(n,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),h=i.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var en=new V,Ea=new Et,q0=0,Hn=class extends oi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:q0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=au,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):uu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):du(t,this.array)}};var vo=class extends Hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var yo=class extends Hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends Hn{constructor(t,e,i){super(new Float32Array(t),e,i)}},X0=new ai,eo=new V,mh=new V,Ls=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):X0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;eo.subVectors(t,this.center);let e=eo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(eo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(eo.copy(t.center).add(mh)),this.expandByPoint(eo.copy(t.center).sub(mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Y0=0,jn=new Re,gh=new un,or=new V,zn=new ai,no=new ai,cn=new V,Ie=class n extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(v0(t)?yo:vo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new he().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,i){return jn.makeTranslation(t,e,i),this.applyMatrix4(jn),this}scale(t,e,i){return jn.makeScale(t,e,i),this.applyMatrix4(jn),this}lookAt(t){return gh.lookAt(t),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(zn.min,no.min),zn.expandByPoint(cn),cn.addVectors(zn.max,no.max),zn.expandByPoint(cn)):(zn.expandByPoint(no.min),zn.expandByPoint(no.max))}zn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(or.fromBufferAttribute(t,c),cn.add(or)),s=Math.max(s,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)a[N]=new V,l[N]=new V;let h=new V,u=new V,d=new V,f=new Et,p=new Et,x=new Et,m=new V,g=new V;function y(N,P,D){c[N]=c[P]=c[D]=1,h.fromBufferAttribute(i,N),u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(B),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(B),a[N].add(m),a[P].add(m),a[D].add(m),l[N].add(g),l[P].add(g),l[D].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let N=0,P=C.length;N<P;++N){let D=C[N],B=D.start,w=D.count;for(let v=B,M=B+w;v<M;v+=3)y(t.getX(v+0),t.getX(v+1),t.getX(v+2))}let b=new V,T=new V,S=new V,_=new V;function E(N){S.fromBufferAttribute(s,N),_.copy(S);let P=a[N];b.copy(P),b.sub(S.multiplyScalar(S.dot(P))).normalize(),T.crossVectors(_,P);let B=T.dot(l[N])<0?-1:1;o.setXYZW(N,b.x,b.y,b.z,B)}for(let N=0,P=i.count;N<P;++N)c[N]&&E(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Hn(d,h,u)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=au,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ld(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ji()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var An=new V,Er=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?bc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):uu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):du(t,this.data.array)}},xh=new V,Z0=new V,J0=new he,mn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=xh.subVectors(i,e).cross(Z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||J0.getNormalMatrix(t),s=this.coplanarPoint(xh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},j0=0,Si=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=_s,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Gh,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new mn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Et().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ds=class extends Si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ar,io=new V,lr=new V,cr=new V,hr=new Et,so=new Et,Vf=new Re,Ta=new V,ro=new V,Aa=new V,Dd=new Et,_h=new Et,Nd=new Et,Tr=class extends un{constructor(t=new Ds){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new Ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new bo(e,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new Er(i,3,0,!1)),ar.setAttribute("uv",new Er(i,2,3,!1))}this.geometry=ar,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&le('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lr.setFromMatrixScale(this.matrixWorld),Vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lr.multiplyScalar(-cr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ra(Ta.set(-.5,-.5,0),cr,o,lr,s,r),Ra(ro.set(.5,-.5,0),cr,o,lr,s,r),Ra(Aa.set(.5,.5,0),cr,o,lr,s,r),Dd.set(0,0),_h.set(1,0),Nd.set(1,1);let a=t.ray.intersectTriangle(Ta,ro,Aa,!1,io);if(a===null&&(Ra(ro.set(-.5,.5,0),cr,o,lr,s,r),_h.set(0,1),a=t.ray.intersectTriangle(Ta,Aa,ro,!1,io),a===null))return;let l=t.ray.origin.distanceTo(io);l<t.near||l>t.far||e.push({distance:l,point:io.clone(),uv:Oi.getInterpolation(io,Ta,ro,Aa,Dd,_h,Nd,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ra(n,t,e,i,s,r){hr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(so.x=r*hr.x-s*hr.y,so.y=s*hr.x+r*hr.y):so.copy(hr),n.copy(t),n.x+=so.x,n.y+=so.y,n.applyMatrix4(Vf)}var Bi=new V,vh=new V,Ca=new V,Pa=new V,hs=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){vh.copy(t).add(e).multiplyScalar(.5),Ca.copy(e).sub(t).normalize(),Pa.copy(this.origin).sub(vh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ca),a=Pa.dot(this.direction),l=-Pa.dot(Ca),c=Pa.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vh).addScaledVector(Ca,d),f}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,y=i.y-o.y,C=i.z-o.z,b=Math.abs(l),T=Math.abs(c),S=Math.abs(h),_,E,N,P,D,B,w,v,M,A,R,F;if(b>=T&&b>=S?(N=l,B=u,M=p,F=g,l>=0?(_=c,E=h,P=d,D=f,w=x,v=m,A=y,R=C):(_=h,E=c,P=f,D=d,w=m,v=x,A=C,R=y)):T>=S?(N=c,B=d,M=x,F=y,c>=0?(_=h,E=l,P=f,D=u,w=m,v=p,A=C,R=g):(_=l,E=h,P=u,D=f,w=p,v=m,A=g,R=C)):(N=h,B=f,M=m,F=C,h>=0?(_=l,E=c,P=u,D=d,w=p,v=x,A=g,R=y):(_=c,E=l,P=d,D=u,w=x,v=p,A=y,R=g)),N===0)return null;let U=_/N,z=E/N,O=1/N,k=P-U*B,q=D-z*B,H=w-U*M,X=v-z*M,J=A-U*F,st=R-z*F,ht=J*X-st*H,nt=k*st-q*J,dt=H*q-X*k;if(s){if(ht<0||nt<0||dt<0)return null}else if((ht<0||nt<0||dt<0)&&(ht>0||nt>0||dt>0))return null;let wt=ht+nt+dt;if(wt===0)return null;let yt=O*(ht*B+nt*M+dt*F);return(wt>0?yt<0:yt>0)?null:this.at(yt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wi=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fd=new Re,Ps=new hs,Ia=new Ls,Ud=new V,La=new V,Da=new V,Na=new V,yh=new V,Fa=new V,kd=new V,Ua=new V,we=class extends un{constructor(t=new Ie,e=new Wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(yh.fromBufferAttribute(u,t),o?Fa.addScaledVector(yh,h):Fa.addScaledVector(yh.sub(e),h))}e.add(Fa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(r),Ps.copy(t.ray).recast(t.near),!(Ia.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Ia,Ud)===null||Ps.origin.distanceToSquared(Ud)>(t.far-t.near)**2))&&(Fd.copy(r).invert(),Ps.copy(t.ray).applyMatrix4(Fd),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),C=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,T=C;b<T;b+=3){let S=a.getX(b),_=a.getX(b+1),E=a.getX(b+2);s=ka(this,g,t,i,c,h,u,S,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),C=a.getX(m+1),b=a.getX(m+2);s=ka(this,o,t,i,c,h,u,y,C,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),C=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,T=C;b<T;b+=3){let S=b,_=b+1,E=b+2;s=ka(this,g,t,i,c,h,u,S,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,C=m+1,b=m+2;s=ka(this,o,t,i,c,h,u,y,C,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function K0(n,t,e,i,s,r,o,a){let l;if(t.side===xn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===wi,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:n}}function ka(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,La),n.getVertexPosition(l,Da),n.getVertexPosition(c,Na);let h=K0(n,t,e,i,La,Da,Na,kd);if(h){let u=new V;Oi.getBarycoord(kd,La,Da,Na,u),s&&(h.uv=Oi.getInterpolatedAttribute(s,a,l,c,u,new Et)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,a,l,c,u,new Et)),o&&(h.normal=Oi.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};Oi.getNormal(La,Da,Na,d.normal),h.face=d,h.barycoord=u}return h}var al=class extends wn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=hn,h=hn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=new Ls,Q0=new Et(.5,.5),Ba=new V,us=class{constructor(t=new mn,e=new mn,i=new mn,s=new mn,r=new mn,o=new mn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Kn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],C=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,g-p,T-y).normalize(),s[1].setComponents(c+o,f+h,g+p,T+y).normalize(),s[2].setComponents(c+a,f+u,g+x,T+C).normalize(),s[3].setComponents(c-a,f-u,g-x,T-C).normalize(),i)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,f-d,g-m,T-b).normalize();else if(s[4].setComponents(c-l,f-d,g-m,T-b).normalize(),e===Kn)s[5].setComponents(c+l,f+d,g+m,T+b).normalize();else if(e===xr)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=Q0.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ba.x=s.normal.x>0?t.max.x:t.min.x,Ba.y=s.normal.y>0?t.max.y:t.min.y,Ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bd=new Re,ll=class n{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new us),i[s].setFromProjectionMatrix(Bd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new us),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ar=class extends Si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},cl=new V,hl=new V,Od=new Re,oo=new hs,Oa=new Ls,bh=new V,zd=new V,ul=class extends un{constructor(t=new Ie,e=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)cl.fromBufferAttribute(e,s-1),hl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=cl.distanceTo(hl);t.setAttribute("lineDistance",new ce(i,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,t.ray.intersectsSphere(Oa)===!1)return;Od.copy(s).invert(),oo.copy(t.ray).applyMatrix4(Od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),C=za(this,t,oo,l,g,y,x);C&&e.push(C)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=za(this,t,oo,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=za(this,t,oo,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=za(this,t,oo,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function za(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(cl.fromBufferAttribute(a,s),hl.fromBufferAttribute(a,r),e.distanceSqToSegment(cl,hl,bh,zd)>i)return;bh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(bh);if(!(c<t.near||c>t.far))return{distance:c,point:zd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Hd=new V,Gd=new V,Ns=class extends ul{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Hd.fromBufferAttribute(e,s),Gd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Hd.distanceTo(Gd);t.setAttribute("lineDistance",new ce(i,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Mo=class extends wn{constructor(t=[],e=zs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},li=class extends wn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends wn{constructor(t,e,i=ci,s,r,o,a=hn,l=hn,c,h=Gi,u=1){if(h!==Gi&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},So=class extends $i{constructor(t,e=ci,i=zs,s,r,o=hn,a=hn,l,c=Gi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wo=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Kt=class n extends Ie{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function p(x,m,g,y,C,b,T,S,_,E,N){let P=b/_,D=T/E,B=b/2,w=T/2,v=S/2,M=_+1,A=E+1,R=0,F=0,U=new V;for(let z=0;z<A;z++){let O=z*D-w;for(let k=0;k<M;k++){let q=k*P-B;U[x]=q*y,U[m]=O*C,U[g]=v,c.push(U.x,U.y,U.z),U[x]=0,U[m]=0,U[g]=S>0?1:-1,h.push(U.x,U.y,U.z),u.push(k/_),u.push(1-z/E),R+=1}}for(let z=0;z<E;z++)for(let O=0;O<_;O++){let k=d+O+M*z,q=d+O+M*(z+1),H=d+(O+1)+M*(z+1),X=d+(O+1)+M*z;l.push(k,q,X),l.push(q,H,X),F+=6}a.addGroup(f,F,N),f+=F,d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Rr=class n extends Ie{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new V,h=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ds=class n extends Ie{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=i/2,g=0;y(),o===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function y(){let b=new V,T=new V,S=0,_=(e-t)/i;for(let E=0;E<=r;E++){let N=[],P=E/r,D=P*(e-t)+t;for(let B=0;B<=s;B++){let w=B/s,v=w*l+a,M=Math.sin(v),A=Math.cos(v);T.x=D*M,T.y=-P*i+m,T.z=D*A,u.push(T.x,T.y,T.z),b.set(M,_,A).normalize(),d.push(b.x,b.y,b.z),f.push(w,1-P),N.push(p++)}x.push(N)}for(let E=0;E<s;E++)for(let N=0;N<r;N++){let P=x[N][E],D=x[N+1][E],B=x[N+1][E+1],w=x[N][E+1];(t>0||N!==0)&&(h.push(P,D,w),S+=3),(e>0||N!==r-1)&&(h.push(D,B,w),S+=3)}c.addGroup(g,S,0),g+=S}function C(b){let T=p,S=new Et,_=new V,E=0,N=b===!0?t:e,P=b===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*P,0),d.push(0,P,0),f.push(.5,.5),p++;let D=p;for(let B=0;B<=s;B++){let v=B/s*l+a,M=Math.cos(v),A=Math.sin(v);_.x=N*A,_.y=m*P,_.z=N*M,u.push(_.x,_.y,_.z),d.push(0,P,0),S.x=M*.5+.5,S.y=A*.5*P+.5,f.push(S.x,S.y),p++}for(let B=0;B<s;B++){let w=T+B,v=D+B;b===!0?h.push(v,v+1,w):h.push(v+1,v,w),E+=3}c.addGroup(g,E,b===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Eo=class n extends ds{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],o=[],a=new V,l=new Re;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(pe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(pe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends Vn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dl=class extends Cr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Vd=new V,Wd=new V,Mh=new fu,Sh=new fu,wh=new fu,fl=class extends Vn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Wd.subVectors(s[0],s[1]).add(s[0]),c=Wd);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Mh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Sh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),wh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Sh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),wh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Mh.calc(l),Sh.calc(l),wh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $d(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function tg(n,t){let e=1-n;return e*e*t}function eg(n,t){return 2*(1-n)*n*t}function ng(n,t){return n*n*t}function uo(n,t,e,i){return tg(n,t)+eg(n,e)+ng(n,i)}function ig(n,t){let e=1-n;return e*e*e*t}function sg(n,t){let e=1-n;return 3*e*e*n*t}function rg(n,t){return 3*(1-n)*n*n*t}function og(n,t){return n*n*n*t}function fo(n,t,e,i,s){return ig(n,t)+sg(n,e)+rg(n,i)+og(n,s)}var To=class extends Vn{constructor(t=new Et,e=new Et,i=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fo(t,s.x,r.x,o.x,a.x),fo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pl=class extends Vn{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fo(t,s.x,r.x,o.x,a.x),fo(t,s.y,r.y,o.y,a.y),fo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends Vn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends Vn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends Vn{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(uo(t,s.x,r.x,o.x),uo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends Vn{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(uo(t,s.x,r.x,o.x),uo(t,s.y,r.y,o.y),uo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set($d(a,l.x,c.x,h.x,u.x),$d(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},Ph=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:fl,CubicBezierCurve:To,CubicBezierCurve3:pl,EllipseCurve:Cr,LineCurve:Ao,LineCurve3:ml,QuadraticBezierCurve:Ro,QuadraticBezierCurve3:gl,SplineCurve:Co}),xl=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ph[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ph[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Po=class extends xl{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ao(this.currentPoint.clone(),new Et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ro(this.currentPoint.clone(),new Et(t,e),new Et(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new To(this.currentPoint.clone(),new Et(t,e),new Et(i,s),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Co(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Cr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qi=class extends Po{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Po().fromJSON(s))}return this}};function ag(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Wf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=dg(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=n[d],p=n[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Io(r,o,e,a,l,c,0),o}function Wf(n,t,e,i,s){let r;if(s===Sg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=qd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=qd(o/i|0,n[o],n[o+1],r);return r&&Pr(r,r.next)&&(Do(r),r=r.next),r}function Fs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Pr(e,e.next)||Ze(e.prev,e,e.next)===0)){if(Do(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Io(n,t,e,i,s,r,o){if(!n)return;!o&&r&&xg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?cg(n,i,s,r):lg(n)){t.push(l.i,n.i,c.i),Do(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=hg(Fs(n),t),Io(n,t,e,i,s,r,2)):o===2&&ug(n,t,e,i,s,r):Io(Fs(n),t,e,i,s,r,1);break}}}function lg(n){let t=n.prev,e=n,i=n.next;if(Ze(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ao(s,a,r,l,o,c,p.x,p.y)&&Ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ze(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),g=Ih(f,p,t,e,i),y=Ih(x,m,t,e,i),C=n.prevZ,b=n.nextZ;for(;C&&C.z>=g&&b&&b.z<=y;){if(C.x>=f&&C.x<=x&&C.y>=p&&C.y<=m&&C!==s&&C!==o&&ao(a,h,l,u,c,d,C.x,C.y)&&Ze(C.prev,C,C.next)>=0||(C=C.prevZ,b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&ao(a,h,l,u,c,d,b.x,b.y)&&Ze(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;C&&C.z>=g;){if(C.x>=f&&C.x<=x&&C.y>=p&&C.y<=m&&C!==s&&C!==o&&ao(a,h,l,u,c,d,C.x,C.y)&&Ze(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&ao(a,h,l,u,c,d,b.x,b.y)&&Ze(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function hg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Pr(i,s)&&qf(i,e,e.next,s)&&Lo(i,s)&&Lo(s,i)&&(t.push(i.i,e.i,s.i),Do(e),Do(e.next),e=n=s),e=e.next}while(e!==n);return Fs(e)}function ug(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yg(o,a)){let l=Xf(o,a);o=Fs(o,o.next),l=Fs(l,l.next),Io(o,t,e,i,s,r,0),Io(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function dg(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Wf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(vg(c))}s.sort(fg);for(let r=0;r<s.length;r++)e=pg(s[r],e);return e}function fg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function pg(n,t){let e=mg(n,t);if(!e)return t;let i=Xf(e,n);return Fs(i,i.next),Fs(e,e.next)}function mg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Pr(n,e))return e;do{if(Pr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&$f(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Lo(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&gg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function gg(n,t){return Ze(n.prev,n,t.prev)<0&&Ze(t.next,n,n.next)<0}function xg(n,t,e,i){let s=n;do s.z===0&&(s.z=Ih(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_g(s)}function _g(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Ih(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function vg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function $f(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ao(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&$f(n,t,e,i,s,r,o,a)}function yg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!bg(n,t)&&(Lo(n,t)&&Lo(t,n)&&Mg(n,t)&&(Ze(n.prev,n,t.prev)||Ze(n,t.prev,t))||Pr(n,t)&&Ze(n.prev,n,n.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Pr(n,t){return n.x===t.x&&n.y===t.y}function qf(n,t,e,i){let s=Ga(Ze(n,t,e)),r=Ga(Ze(n,t,i)),o=Ga(Ze(e,i,n)),a=Ga(Ze(e,i,t));return!!(s!==r&&o!==a||s===0&&Ha(n,e,t)||r===0&&Ha(n,i,t)||o===0&&Ha(e,n,i)||a===0&&Ha(e,t,i))}function Ha(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ga(n){return n>0?1:n<0?-1:0}function bg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&qf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Lo(n,t){return Ze(n.prev,n,n.next)<0?Ze(n,t,n.next)>=0&&Ze(n,n.prev,t)>=0:Ze(n,t,n.prev)<0||Ze(n,n.next,t)<0}function Mg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Xf(n,t){let e=Lh(n.i,n.x,n.y),i=Lh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function qd(n,t,e,i){let s=Lh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Do(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Dh=class{static triangulate(t,e,i=2){return ag(t,e,i)}},Mi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Xd(t),Yd(i,t);let o=t.length;e.forEach(Xd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Yd(i,e[l]);let a=Dh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Xd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Yd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Us=class n extends Ie{constructor(t=new qi([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:wg,C,b=!1,T,S,_,E;if(g){C=g.getSpacedPoints(h),b=!0,d=!1;let $=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,$),S=new V,_=new V,E=new V}d||(m=0,f=0,p=0,x=0);let N=a.extractPoints(c),P=N.shape,D=N.holes;if(!Mi.isClockWise(P)){P=P.reverse();for(let $=0,rt=D.length;$<rt;$++){let it=D[$];Mi.isClockWise(it)&&(D[$]=it.reverse())}}function w($){let it=10000000000000001e-36,Tt=$[0];for(let Mt=1;Mt<=$.length;Mt++){let Ht=Mt%$.length,Ut=$[Ht],qt=Ut.x-Tt.x,Vt=Ut.y-Tt.y,re=qt*qt+Vt*Vt,K=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Tt.x),Math.abs(Tt.y)),Me=it*K*K;if(re<=Me){$.splice(Ht,1),Mt--;continue}Tt=Ut}}w(P),D.forEach(w);let v=D.length,M=P;for(let $=0;$<v;$++){let rt=D[$];P=P.concat(rt)}function A($,rt,it){return rt||le("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(rt,it)}let R=P.length;function F($,rt,it){let Tt,Mt,Ht,Ut=$.x-rt.x,qt=$.y-rt.y,Vt=it.x-$.x,re=it.y-$.y,K=Ut*Ut+qt*qt,Me=Ut*re-qt*Vt;if(Math.abs(Me)>Number.EPSILON){let ae=Math.sqrt(K),Ae=Math.sqrt(Vt*Vt+re*re),Lt=rt.x-qt/ae,Fe=rt.y+Ut/ae,te=it.x-re/Ae,ee=it.y+Vt/Ae,G=((te-Lt)*re-(ee-Fe)*Vt)/(Ut*re-qt*Vt);Tt=Lt+Ut*G-$.x,Mt=Fe+qt*G-$.y;let I=Tt*Tt+Mt*Mt;if(I<=2)return new Et(Tt,Mt);Ht=Math.sqrt(I/2)}else{let ae=!1;Ut>Number.EPSILON?Vt>Number.EPSILON&&(ae=!0):Ut<-Number.EPSILON?Vt<-Number.EPSILON&&(ae=!0):Math.sign(qt)===Math.sign(re)&&(ae=!0),ae?(Tt=-qt,Mt=Ut,Ht=Math.sqrt(K)):(Tt=Ut,Mt=qt,Ht=Math.sqrt(K/2))}return new Et(Tt/Ht,Mt/Ht)}let U=[];for(let $=0,rt=M.length,it=rt-1,Tt=$+1;$<rt;$++,it++,Tt++)it===rt&&(it=0),Tt===rt&&(Tt=0),U[$]=F(M[$],M[it],M[Tt]);let z=[],O,k=U.concat();for(let $=0,rt=v;$<rt;$++){let it=D[$];O=[];for(let Tt=0,Mt=it.length,Ht=Mt-1,Ut=Tt+1;Tt<Mt;Tt++,Ht++,Ut++)Ht===Mt&&(Ht=0),Ut===Mt&&(Ut=0),O[Tt]=F(it[Tt],it[Ht],it[Ut]);z.push(O),k=k.concat(O)}let q;if(m===0)q=Mi.triangulateShape(M,D);else{let $=[],rt=[];for(let it=0;it<m;it++){let Tt=it/m,Mt=f*Math.cos(Tt*Math.PI/2),Ht=p*Math.sin(Tt*Math.PI/2)+x;for(let Ut=0,qt=M.length;Ut<qt;Ut++){let Vt=A(M[Ut],U[Ut],Ht);nt(Vt.x,Vt.y,-Mt),Tt===0&&$.push(Vt)}for(let Ut=0,qt=v;Ut<qt;Ut++){let Vt=D[Ut];O=z[Ut];let re=[];for(let K=0,Me=Vt.length;K<Me;K++){let ae=A(Vt[K],O[K],Ht);nt(ae.x,ae.y,-Mt),Tt===0&&re.push(ae)}Tt===0&&rt.push(re)}}q=Mi.triangulateShape($,rt)}let H=q.length,X=p+x;for(let $=0;$<R;$++){let rt=d?A(P[$],k[$],X):P[$];b?(_.copy(T.normals[0]).multiplyScalar(rt.x),S.copy(T.binormals[0]).multiplyScalar(rt.y),E.copy(C[0]).add(_).add(S),nt(E.x,E.y,E.z)):nt(rt.x,rt.y,0)}for(let $=1;$<=h;$++)for(let rt=0;rt<R;rt++){let it=d?A(P[rt],k[rt],X):P[rt];b?(_.copy(T.normals[$]).multiplyScalar(it.x),S.copy(T.binormals[$]).multiplyScalar(it.y),E.copy(C[$]).add(_).add(S),nt(E.x,E.y,E.z)):nt(it.x,it.y,u/h*$)}for(let $=m-1;$>=0;$--){let rt=$/m,it=f*Math.cos(rt*Math.PI/2),Tt=p*Math.sin(rt*Math.PI/2)+x;for(let Mt=0,Ht=M.length;Mt<Ht;Mt++){let Ut=A(M[Mt],U[Mt],Tt);nt(Ut.x,Ut.y,u+it)}for(let Mt=0,Ht=D.length;Mt<Ht;Mt++){let Ut=D[Mt];O=z[Mt];for(let qt=0,Vt=Ut.length;qt<Vt;qt++){let re=A(Ut[qt],O[qt],Tt);b?nt(re.x,re.y+C[h-1].y,C[h-1].x+it):nt(re.x,re.y,u+it)}}}J(),st();function J(){let $=s.length/3;if(d){let rt=0,it=R*rt;for(let Tt=0;Tt<H;Tt++){let Mt=q[Tt];dt(Mt[2]+it,Mt[1]+it,Mt[0]+it)}rt=h+m*2,it=R*rt;for(let Tt=0;Tt<H;Tt++){let Mt=q[Tt];dt(Mt[0]+it,Mt[1]+it,Mt[2]+it)}}else{for(let rt=0;rt<H;rt++){let it=q[rt];dt(it[2],it[1],it[0])}for(let rt=0;rt<H;rt++){let it=q[rt];dt(it[0]+R*h,it[1]+R*h,it[2]+R*h)}}i.addGroup($,s.length/3-$,0)}function st(){let $=s.length/3,rt=0;ht(M,rt),rt+=M.length;for(let it=0,Tt=D.length;it<Tt;it++){let Mt=D[it];ht(Mt,rt),rt+=Mt.length}i.addGroup($,s.length/3-$,1)}function ht($,rt){let it=$.length;for(;--it>=0;){let Tt=it,Mt=it-1;Mt<0&&(Mt=$.length-1);for(let Ht=0,Ut=h+m*2;Ht<Ut;Ht++){let qt=R*Ht,Vt=R*(Ht+1),re=rt+Tt+qt,K=rt+Mt+qt,Me=rt+Mt+Vt,ae=rt+Tt+Vt;wt(re,K,Me,ae)}}}function nt($,rt,it){l.push($),l.push(rt),l.push(it)}function dt($,rt,it){yt($),yt(rt),yt(it);let Tt=s.length/3,Mt=y.generateTopUV(i,s,Tt-3,Tt-2,Tt-1);ut(Mt[0]),ut(Mt[1]),ut(Mt[2])}function wt($,rt,it,Tt){yt($),yt(rt),yt(Tt),yt(rt),yt(it),yt(Tt);let Mt=s.length/3,Ht=y.generateSideWallUV(i,s,Mt-6,Mt-3,Mt-2,Mt-1);ut(Ht[0]),ut(Ht[1]),ut(Ht[3]),ut(Ht[1]),ut(Ht[2]),ut(Ht[3])}function yt($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function ut($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Eg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ph[s.type]().fromJSON(s)),new n(i,t.options)}},wg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Et(r,o),new Et(a,l),new Et(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-u),new Et(d,1-p),new Et(x,1-g)]:[new Et(a,1-l),new Et(h,1-u),new Et(f,1-p),new Et(m,1-g)]}};function Eg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var No=class n extends Ie{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=pe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new V,d=new Et,f=new V,p=new V,x=new V,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=e;y++){let C=i+y*h*s,b=Math.sin(C),T=Math.cos(C);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*b,u.y=t[S].y,u.z=t[S].x*T,o.push(u.x,u.y,u.z),d.x=y/e,d.y=S/(t.length-1),a.push(d.x,d.y);let _=l[3*S+0]*b,E=l[3*S+1],N=l[3*S+0]*T;c.push(_,E,N)}}for(let y=0;y<e;y++)for(let C=0;C<t.length-1;C++){let b=C+y*t.length,T=b,S=b+t.length,_=b+t.length+1,E=b+1;r.push(T,S,E),r.push(_,E,S)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ee=class n extends Ie{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-o;for(let C=0;C<c;C++){let b=C*u-r;p.push(b,-y,0),x.push(0,0,1),m.push(C/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let C=y+c*g,b=y+c*(g+1),T=y+1+c*(g+1),S=y+1+c*g;f.push(C,b,S),f.push(b,T,S)}this.setIndex(f),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Fo=class n extends Ie{constructor(t=new qi([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(r,3)),this.setAttribute("uv",new ce(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;Mi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];Mi.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=Mi.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],C=y[0]+u,b=y[1]+u,T=y[2]+u;i.push(C,b,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Tg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Tg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Wn=class n extends Ie{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,d=new V,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],C=g/i,b=o+C*a,T=t*Math.cos(b),S=Math.sqrt(t*t-T*T),_=0;g===0&&o===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let N=E/e,P=s+N*r;u.x=-S*Math.cos(P),u.y=T,u.z=S*Math.sin(P),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(N+_,1-C),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let C=h[g][y+1],b=h[g][y],T=h[g+1][y],S=h[g+1][y+1];(g!==0||o>0)&&f.push(C,b,S),(g!==i-1||l<Math.PI)&&f.push(b,T,S)}this.setIndex(f),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Gs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Zd(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Zd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function En(n){let t={};for(let e=0;e<n.length;e++){let i=Gs(n[e]);for(let s in i)t[s]=i[s]}return t}function Zd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ag(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function pu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Vs={clone:Gs,merge:En},Rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rg,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=Ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ne().setHex(s.value);break;case"v2":this.uniforms[i].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[i].value=new he().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_l=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nn=class extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vl=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yl=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ur(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Va(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bl=class extends fs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,a=2*e-i;break;case Ch:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:o=t,l=2*i-e;break;case Ch:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,C=(-1-f)*m+(1.5+f)*x+.5*p,b=f*m-f*x;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+y*o[c+T]+C*o[l+T]+b*o[u+T];return r}},Ml=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Sl=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wl=class extends fs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,y=u[g],C=u[g+1],b=t*d+p*2,T=h[b],S=h[b+1],_=Ig(i,e,y,T,s);r[p]=Yf(_,x,C,S,m)}return r}};function Yf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Pg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Ig(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Yf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Pg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var $n=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ur(e,this.TimeBufferType),this.values=ur(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ur(t.times,Array),values:ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Va(t.settings)&&(i.settings={inTangents:ur(t.settings.inTangents,Array),outTangents:ur(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case po:e=this.InterpolantFactoryMethodDiscrete;break;case il:e=this.InterpolantFactoryMethodLinear;break;case qa:e=this.InterpolantFactoryMethodSmooth;break;case Th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return se("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return qa;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Va(this.settings)&&(Jd(this.settings.inTangents,t),Jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Va(this.settings)&&(jd(this.settings.inTangents,t),jd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){le("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){le("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&y0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){le("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function jd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=il;var ps=class extends $n{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=po;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="color";var Tl=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};Tl.prototype.ValueTypeName="number";var Al=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Uo=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends $n{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=po;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};Rl.prototype.ValueTypeName="vector";var Ya={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Kd(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Kd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Kd(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Cl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zf=new Cl,Ir=class{constructor(t){this.manager=t!==void 0?t:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ir.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=new WeakMap,Pl=class extends Ir{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ya.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=dr.get(o);u===void 0&&(u=[],dr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=_r("img");function l(){h(),e&&e(this);let u=dr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}dr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ya.remove(`image:${t}`);let d=dr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}dr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ya.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var ko=class extends Ir{constructor(t){super(t)}load(t,e,i,s){let r=new wn,o=new Pl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Bo=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Oo=class extends Bo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Eh=new Re,Qd=new V,tf=new V,Il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Qd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qd),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===xr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wa=new V,$a=new Gn,yi=new V,zo=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wa,$a,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,$a,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Wa,$a,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,$a,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cs=new V,ef=new Et,nf=new Et,gn=class extends zo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,ef,nf),e.subVectors(nf,ef)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(co*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ho=class extends zo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nh=class extends Il{constructor(){super(new Ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lr=class extends Bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Nh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var fr=-90,pr=1,Dr=class extends un{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(fr,pr,t,e);s.layers=this.layers,this.add(s);let r=new gn(fr,pr,t,e);r.layers=this.layers,this.add(r);let o=new gn(fr,pr,t,e);o.layers=this.layers,this.add(o);let a=new gn(fr,pr,t,e);a.layers=this.layers,this.add(a);let l=new gn(fr,pr,t,e);l.layers=this.layers,this.add(l);let c=new gn(fr,pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ll=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Go=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Lg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Lg(){this._document.hidden===!1&&this.reset()}var mu="\\[\\]\\.:\\/",Dg=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",Ng="[^"+mu.replace("\\.","")+"]",Fg=/((?:WC+[\/:])*)/.source.replace("WC",gu),Ug=/(WCOD+)?/.source.replace("WCOD",Ng),kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),Bg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),Og=new RegExp("^"+Fg+Ug+kg+Bg+"$"),zg=["material","materials","bones","map"],Fh=class{constructor(t,e,i){let s=i||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},$e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dg,"")}static parseTrackName(t){let e=Og.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;le("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Fh;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iM=new Float32Array(1);var sf=new Re,Vo=class{constructor(t,e,i=0,s=1/0){this.ray=new hs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):le("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sf),this}intersectObject(t,e=!0,i=[]){return Uh(t,this,i,e),i.sort(rf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Uh(t[s],this,i,e);return i.sort(rf),i}};function rf(n,t){return n.distance-t.distance}function Uh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Uh(r[o],t,e,!0)}}var Nr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=pe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Mu=class Mu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Mu.prototype.isMatrix2=!0;var kh=Mu;var Wo=class extends oi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function xu(n,t,e,i){let s=Hg(i);switch(e){case eu:return n*t;case iu:return n*t/s.components*s.byteLength;case Hl:return n*t/s.components*s.byteLength;case vs:return n*t*2/s.components*s.byteLength;case Gl:return n*t*2/s.components*s.byteLength;case nu:return n*t*3/s.components*s.byteLength;case ui:return n*t*4/s.components*s.byteLength;case Vl:return n*t*4/s.components*s.byteLength;case Xo:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:case Xl:return Math.max(n,16)*Math.max(t,8)/4;case Wl:case ql:return Math.max(n,8)*Math.max(t,8)/2;case Yl:case Zl:case jl:case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jl:case jo:case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case pc:case mc:case gc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ko:case vc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hg(n){switch(n){case Nn:case jh:return{byteLength:1,components:1};case kr:case Kh:case qn:return{byteLength:2,components:1};case Ol:case zl:return{byteLength:2,components:4};case ci:case Bl:case hi:return{byteLength:4,components:1};case Qh:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nl}}));typeof window!="undefined"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nl);function xp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function qg(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,Zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ex=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ox=`#ifdef USE_IRIDESCENCE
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
#endif`,ax=`#ifdef USE_BUMPMAP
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gx=`#define PI 3.141592653589793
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
} // validated`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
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
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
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
#endif`,Wx=`uniform sampler2D dfgLUT;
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
}`,$x=`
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n_=`#if defined( USE_POINTS_UV )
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
#endif`,i_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o_=`#if defined( USE_MORPHCOLORS )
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
#endif`,a_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`#ifdef USE_MORPHTARGETS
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
#endif`,c_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m_=`#ifdef USE_NORMALMAP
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
#endif`,g_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,__=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I_=`float getShadowMask() {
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
}`,L_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,N_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,U_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X_=`uniform sampler2D t2D;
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform float backgroundBlurriness;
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`#include <common>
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
}`,Q_=`#if DEPTH_PACKING == 3200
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
}`,tv=`#define DISTANCE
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
}`,ev=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 diffuse;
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
}`,hv=`#define MATCAP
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
}`,uv=`#define MATCAP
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
}`,dv=`#define NORMAL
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
}`,fv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,xv=`#define STANDARD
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
}`,_v=`#define TOON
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
}`,vv=`#define TOON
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
}`,yv=`uniform float size;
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
}`,bv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,Sv=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Xg,alphahash_pars_fragment:Yg,alphamap_fragment:Zg,alphamap_pars_fragment:Jg,alphatest_fragment:jg,alphatest_pars_fragment:Kg,aomap_fragment:Qg,aomap_pars_fragment:tx,batching_pars_vertex:ex,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:sx,bsdfs:rx,iridescence_fragment:ox,bumpmap_pars_fragment:ax,clipping_planes_fragment:lx,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:ux,color_fragment:dx,color_pars_fragment:fx,color_pars_vertex:px,color_vertex:mx,common:gx,defaultnormal_vertex:xx,displacementmap_pars_vertex:_x,displacementmap_vertex:vx,emissivemap_fragment:yx,emissivemap_pars_fragment:bx,colorspace_fragment:Mx,colorspace_pars_fragment:Sx,envmap_fragment:wx,envmap_common_pars_fragment:Ex,envmap_pars_fragment:Tx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:Bx,envmap_vertex:Rx,fog_vertex:Cx,fog_pars_vertex:Px,fog_fragment:Ix,fog_pars_fragment:Lx,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Nx,lights_lambert_fragment:Fx,lights_lambert_pars_fragment:Ux,lights_pars_begin:kx,lights_toon_fragment:Ox,lights_toon_pars_fragment:zx,lights_phong_fragment:Hx,lights_phong_pars_fragment:Gx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Wx,lights_fragment_begin:$x,lights_fragment_maps:qx,lights_fragment_end:Xx,lightprobes_pars_fragment:Yx,logdepthbuf_fragment:Zx,logdepthbuf_pars_fragment:Jx,logdepthbuf_pars_vertex:jx,logdepthbuf_vertex:Kx,map_fragment:Qx,map_pars_fragment:t_,map_particle_fragment:e_,map_particle_pars_fragment:n_,metalnessmap_fragment:i_,metalnessmap_pars_fragment:s_,morphinstance_vertex:r_,morphcolor_vertex:o_,morphnormal_vertex:a_,morphtarget_pars_vertex:l_,morphtarget_vertex:c_,normal_fragment_begin:h_,normal_fragment_maps:u_,normal_pars_fragment:d_,normal_pars_vertex:f_,normal_vertex:p_,normalmap_pars_fragment:m_,clearcoat_normal_fragment_begin:g_,clearcoat_normal_fragment_maps:x_,clearcoat_pars_fragment:__,iridescence_pars_fragment:v_,opaque_fragment:y_,packing:b_,premultiplied_alpha_fragment:M_,project_vertex:S_,dithering_fragment:w_,dithering_pars_fragment:E_,roughnessmap_fragment:T_,roughnessmap_pars_fragment:A_,shadowmap_pars_fragment:R_,shadowmap_pars_vertex:C_,shadowmap_vertex:P_,shadowmask_pars_fragment:I_,skinbase_vertex:L_,skinning_pars_vertex:D_,skinning_vertex:N_,skinnormal_vertex:F_,specularmap_fragment:U_,specularmap_pars_fragment:k_,tonemapping_fragment:B_,tonemapping_pars_fragment:O_,transmission_fragment:z_,transmission_pars_fragment:H_,uv_pars_fragment:G_,uv_pars_vertex:V_,uv_vertex:W_,worldpos_vertex:$_,background_vert:q_,background_frag:X_,backgroundCube_vert:Y_,backgroundCube_frag:Z_,cube_vert:J_,cube_frag:j_,depth_vert:K_,depth_frag:Q_,distance_vert:tv,distance_frag:ev,equirect_vert:nv,equirect_frag:iv,linedashed_vert:sv,linedashed_frag:rv,meshbasic_vert:ov,meshbasic_frag:av,meshlambert_vert:lv,meshlambert_frag:cv,meshmatcap_vert:hv,meshmatcap_frag:uv,meshnormal_vert:dv,meshnormal_frag:fv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:xv,meshtoon_vert:_v,meshtoon_frag:vv,points_vert:yv,points_frag:bv,shadow_vert:Mv,shadow_frag:Sv,sprite_vert:wv,sprite_frag:Ev},zt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Ai={basic:{uniforms:En([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:En([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:En([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:En([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:En([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new ne(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:En([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:En([zt.points,zt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:En([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:En([zt.common,zt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:En([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:En([zt.sprite,zt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:En([zt.common,zt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:En([zt.lights,zt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Ai.physical={uniforms:En([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var Mc={r:0,b:0,g:0},Tv=new Re,_p=new he;_p.set(-1,0,0,0,1,0,0,0,1);function Av(n,t,e,i,s,r){let o=new ne(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let C=y.isScene===!0?y.background:null;if(C&&C.isTexture){let b=y.backgroundBlurriness>0;C=t.get(C,b)}return C}function p(y){let C=!1,b=f(y);b===null?m(o,a):b&&b.isColor&&(m(b,1),C=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,C){let b=f(C);b&&b.isCubeTexture?(c===void 0&&(c=new we(new Kt(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Gs(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(C.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_p),c.material.toneMapped=ye.getTransfer(b.colorSpace)!==De,(h!==b||u!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new we(new Ee(2,2),new Dn({name:"BackgroundMaterial",uniforms:Gs(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=ye.getTransfer(b.colorSpace)!==De,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,C){y.getRGB(Mc,pu(n)),e.buffers.color.setClear(Mc.r,Mc.g,Mc.b,C,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,C=1){o.set(y),a=C,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function Rv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(D,B,w,v,M){let A=!1,R=u(D,v,w,B);r!==R&&(r=R,c(r.object)),A=f(D,v,w,M),A&&p(D,v,w,M),M!==null&&t.update(M,n.ELEMENT_ARRAY_BUFFER),(A||o)&&(o=!1,b(D,B,w,v),M!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(M).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,B,w,v){let M=v.wireframe===!0,A=i[B.id];A===void 0&&(A={},i[B.id]=A);let R=D.isInstancedMesh===!0?D.id:0,F=A[R];F===void 0&&(F={},A[R]=F);let U=F[w.id];U===void 0&&(U={},F[w.id]=U);let z=U[M];return z===void 0&&(z=d(l()),U[M]=z),z}function d(D){let B=[],w=[],v=[];for(let M=0;M<e;M++)B[M]=0,w[M]=0,v[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:w,attributeDivisors:v,object:D,attributes:{},index:null}}function f(D,B,w,v){let M=r.attributes,A=B.attributes,R=0,F=w.getAttributes();for(let U in F)if(F[U].location>=0){let O=M[U],k=A[U];if(k===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(k=D.instanceColor)),O===void 0||O.attribute!==k||k&&O.data!==k.data)return!0;R++}return r.attributesNum!==R||r.index!==v}function p(D,B,w,v){let M={},A=B.attributes,R=0,F=w.getAttributes();for(let U in F)if(F[U].location>=0){let O=A[U];O===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(O=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(O=D.instanceColor));let k={};k.attribute=O,O&&O.data&&(k.data=O.data),M[U]=k,R++}r.attributes=M,r.attributesNum=R,r.index=v}function x(){let D=r.newAttributes;for(let B=0,w=D.length;B<w;B++)D[B]=0}function m(D){g(D,0)}function g(D,B){let w=r.newAttributes,v=r.enabledAttributes,M=r.attributeDivisors;w[D]=1,v[D]===0&&(n.enableVertexAttribArray(D),v[D]=1),M[D]!==B&&(n.vertexAttribDivisor(D,B),M[D]=B)}function y(){let D=r.newAttributes,B=r.enabledAttributes;for(let w=0,v=B.length;w<v;w++)B[w]!==D[w]&&(n.disableVertexAttribArray(w),B[w]=0)}function C(D,B,w,v,M,A,R){R===!0?n.vertexAttribIPointer(D,B,w,M,A):n.vertexAttribPointer(D,B,w,v,M,A)}function b(D,B,w,v){x();let M=v.attributes,A=w.getAttributes(),R=B.defaultAttributeValues;for(let F in A){let U=A[F];if(U.location>=0){let z=M[F];if(z===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(z=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(z=D.instanceColor)),z!==void 0){let O=z.normalized,k=z.itemSize,q=t.get(z);if(q===void 0)continue;let H=q.buffer,X=q.type,J=q.bytesPerElement,st=X===n.INT||X===n.UNSIGNED_INT||z.gpuType===Bl;if(z.isInterleavedBufferAttribute){let ht=z.data,nt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,dt=z.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let wt=0;wt<U.locationSize;wt++)g(U.location+wt,ht.meshPerAttribute);D.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let wt=0;wt<U.locationSize;wt++)m(U.location+wt);n.bindBuffer(n.ARRAY_BUFFER,H);for(let wt=0;wt<U.locationSize;wt++)C(U.location+wt,k/U.locationSize,X,O,nt*J,(dt+k/U.locationSize*wt)*J,st)}else{if(z.isInstancedBufferAttribute){for(let ht=0;ht<U.locationSize;ht++)g(U.location+ht,z.meshPerAttribute);D.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ht=0;ht<U.locationSize;ht++)m(U.location+ht);n.bindBuffer(n.ARRAY_BUFFER,H);for(let ht=0;ht<U.locationSize;ht++)C(U.location+ht,k/U.locationSize,X,O,k*J,k/U.locationSize*ht*J,st)}}else if(R!==void 0){let O=R[F];if(O!==void 0)switch(O.length){case 2:n.vertexAttrib2fv(U.location,O);break;case 3:n.vertexAttrib3fv(U.location,O);break;case 4:n.vertexAttrib4fv(U.location,O);break;default:n.vertexAttrib1fv(U.location,O)}}}}y()}function T(){N();for(let D in i){let B=i[D];for(let w in B){let v=B[w];for(let M in v){let A=v[M];for(let R in A)h(A[R].object),delete A[R];delete v[M]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let B=i[D.id];for(let w in B){let v=B[w];for(let M in v){let A=v[M];for(let R in A)h(A[R].object),delete A[R];delete v[M]}}delete i[D.id]}function _(D){for(let B in i){let w=i[B];for(let v in w){let M=w[v];if(M[D.id]===void 0)continue;let A=M[D.id];for(let R in A)h(A[R].object),delete A[R];delete M[D.id]}}}function E(D){for(let B in i){let w=i[B],v=D.isInstancedMesh===!0?D.id:0,M=w[v];if(M!==void 0){for(let A in M){let R=M[A];for(let F in R)h(R[F].object),delete R[F];delete M[A]}delete w[v],Object.keys(w).length===0&&delete i[B]}}}function N(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Cv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Pv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ui&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Nn&&_!==hi&&!E&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:C,maxFragmentUniforms:b,maxSamples:T,samples:S}}function Iv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new mn,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,C=y*4,b=g.clippingState||null;l.value=b,b=h(p,d,C,f);for(let T=0;T!==C;++T)b[T]=e[T];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let C=0,b=f;C!==x;++C,b+=4)o.copy(u[C]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ea=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Mo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Bs});r.uniforms.tEquirect.value=e;let o=new we(s,r),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Rn),new Dr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Jf=256,Lv=3,Dv=20,vp=256,yp=16,Nv=3,Fv=new V,Uv=new ne,Or=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new we(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Fv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Uv));let m=new Dr(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jf,hu(t))}_fromTexture(t,e){t.mapping===zs||t.mapping===Ur?this._setSize(t.image.length===0?Jf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=jf(t,!1,!1),i=Math.log2(t)-Lv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===zs||t.mapping===Ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=kv(),this._integrationMaterial=Bv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Nv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(vp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ov());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function jf(n,t,e){return new ea(n,{minFilter:Yi,generateMipmaps:t,type:qn,colorSpace:mo,depthBuffer:e})}function na(n,t,e){return new Dn({name:n,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:xn,blending:Bs,depthTest:!1,depthWrite:!1})}function kv(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vp}u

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
	`)}function Bv(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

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
	`)}function Ov(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dv}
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
	`)}function Kf(){return na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qf(){return na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Fl||f===Ul)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new ea(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Fl||f===Ul,x=f===zs||f===Ur;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Or(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Or(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Fl?d.mapping=zs:f===Ul&&(d.mapping=Ur),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Hv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&lo("WebGLRenderer: "+i+" extension not supported."),s}}}function Gv(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,C=m.count>=65535?yo:vo,b=new C(Math.ceil(y/3)*6,1),T=b.array;if(x!==null){let _=x.array;g=x.version;for(let E=0,N=0;E<y;E+=3){let P=_[E+0],D=_[E+1],B=_[E+2];T[N++]=P,T[N++]=D,T[N++]=D,T[N++]=B,T[N++]=B,T[N++]=P}}else{g=m.version;for(let _=0,E=0;_<y;_+=3){let N=_+0,P=_+1,D=_+2;T[E++]=N,T[E++]=P,T[E++]=P,T[E++]=D,T[E++]=D,T[E++]=N}}b.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,b)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Vv(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*o,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:le("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function $v(n,t,e){let i=new WeakMap,s=new ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let N=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],C=0;f===!0&&(C=1),p===!0&&(C=2),x===!0&&(C=3);let b=a.attributes.position.count*C,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*T*4*u),_=new _o(S,b,T,u);_.type=hi,_.needsUpdate=!0;let E=C*4;for(let P=0;P<u;P++){let D=m[P],B=g[P],w=y[P],v=b*T*4*P;for(let M=0;M<D.count;M++){let A=M*E;f===!0&&(s.fromBufferAttribute(D,M),S[v+A+0]=s.x,S[v+A+1]=s.y,S[v+A+2]=s.z,S[v+A+3]=0),p===!0&&(s.fromBufferAttribute(B,M),S[v+A+4]=s.x,S[v+A+5]=s.y,S[v+A+6]=s.z,S[v+A+7]=0),x===!0&&(s.fromBufferAttribute(w,M),S[v+A+8]=s.x,S[v+A+9]=s.y,S[v+A+10]=s.z,S[v+A+11]=w.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Et(b,T)},i.set(a,d),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function qv(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Xv={[Wh]:"LINEAR_TONE_MAPPING",[$h]:"REINHARD_TONE_MAPPING",[qh]:"CINEON_TONE_MAPPING",[$o]:"ACES_FILMIC_TONE_MAPPING",[Yh]:"AGX_TONE_MAPPING",[Zh]:"NEUTRAL_TONE_MAPPING",[Xh]:"CUSTOM_TONE_MAPPING"};function Yv(n,t,e,i,s,r){let o=new Cn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ie;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let u=new _l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new we(h,u),f=new Ho(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,C=[],b=!1;this.setSize=function(T,S){o.setSize(T,S),a!==null&&a.setSize(T,S),l!==null&&l.setSize(T,S);for(let _=0;_<C.length;_++){let E=C[_];E.setSize&&E.setSize(T,S)}},this.setEffects=function(T){C=T,b=C.length>0&&C[0].isRenderPass===!0;let S=o.width,_=o.height;C.length>0&&a===null&&(a=new Cn(S,_,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(S,_,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&C.some(N=>N.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new $i(S,_),r===!0&&(c.format=Zi,c.type=Hs)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let N=0;N<C.length;N++){let P=C[N];P.setSize&&P.setSize(S,_),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(T,S){if(m||T.toneMapping===Ei&&C.length===0)return!1;if(y=S,S!==null){let _=S.width,E=S.height;(o.width!==_||o.height!==E)&&this.setSize(_,E)}return b===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Ei,!0},this.hasRenderPass=function(){return b},this.end=function(T,S){T.toneMapping=g,m=!0;let _=o,E=a;for(let N=0;N<C.length;N++){let P=C[N];P.enabled!==!1&&(P.render(T,E,_,S),P.needsSwap!==!1&&(_=E,E=E===a?l:a))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,u.defines={},ye.getTransfer(p)===De&&(u.defines.SRGB_TRANSFER="");let N=Xv[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(y),T.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var bp=new wn,Mp=new $i(1,1),Sp=new So(1),wp=new _o,Ep=new ol,Tp=new Mo,tp=[],ep=[],np=new Float32Array(16),ip=new Float32Array(9),sp=new Float32Array(4);function zr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=tp[s];if(r===void 0&&(r=new Float32Array(s),tp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ec(n,t){let e=ep[t];e===void 0&&(e=new Int32Array(t),ep[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Zv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),rn(e,t)}}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),rn(e,t)}}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),rn(e,t)}}function Qv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;sp.set(i),n.uniformMatrix2fv(this.addr,!1,sp),rn(e,i)}}function ty(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;ip.set(i),n.uniformMatrix3fv(this.addr,!1,ip),rn(e,i)}}function ey(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;np.set(i),n.uniformMatrix4fv(this.addr,!1,np),rn(e,i)}}function ny(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),rn(e,t)}}function sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),rn(e,t)}}function ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),rn(e,t)}}function oy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),rn(e,t)}}function ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),rn(e,t)}}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),rn(e,t)}}function Tc(n){return n.version===0&&(n.compareFunction=ou,n.needsUpdate=!0),n}function hy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Tc(Mp):r=bp,e.setTexture2D(t||r,s)}function uy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ep,s)}function dy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Tc(Sp):r=Tp,e.setTextureCube(t||r,s)}function fy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||wp,s)}function py(n){switch(n){case 5126:return Zv;case 35664:return Jv;case 35665:return jv;case 35666:return Kv;case 35674:return Qv;case 35675:return ty;case 35676:return ey;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return oy;case 36294:return ay;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return fy}}function my(n,t){n.uniform1fv(this.addr,t)}function gy(n,t){let e=zr(t,this.size,2);n.uniform2fv(this.addr,e)}function xy(n,t){let e=zr(t,this.size,3);n.uniform3fv(this.addr,e)}function _y(n,t){let e=zr(t,this.size,4);n.uniform4fv(this.addr,e)}function vy(n,t){let e=zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function yy(n,t){let e=zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function by(n,t){let e=zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function My(n,t){n.uniform1iv(this.addr,t)}function Sy(n,t){n.uniform2iv(this.addr,t)}function wy(n,t){n.uniform3iv(this.addr,t)}function Ey(n,t){n.uniform4iv(this.addr,t)}function Ty(n,t){n.uniform1uiv(this.addr,t)}function Ay(n,t){n.uniform2uiv(this.addr,t)}function Ry(n,t){n.uniform3uiv(this.addr,t)}function Cy(n,t){n.uniform4uiv(this.addr,t)}function Py(n,t,e){let i=this.cache,s=t.length,r=Ec(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Tc(Mp):o=bp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Iy(n,t,e){let i=this.cache,s=t.length,r=Ec(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ep,r[o])}function Ly(n,t,e){let i=this.cache,s=t.length,r=Ec(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Tc(Sp):o=Tp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Dy(n,t,e){let i=this.cache,s=t.length,r=Ec(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wp,r[o])}function Ny(n){switch(n){case 5126:return my;case 35664:return gy;case 35665:return xy;case 35666:return _y;case 35674:return vy;case 35675:return yy;case 35676:return by;case 5124:case 35670:return My;case 35667:case 35671:return Sy;case 35668:case 35672:return wy;case 35669:case 35673:return Ey;case 5125:return Ty;case 36294:return Ay;case 36295:return Ry;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Dy}}var Eu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=py(e.type)}},Tu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ny(e.type)}},Au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Su=/(\w+)(\])?(\[|\.)?/g;function rp(n,t){n.seq.push(t),n.map[t.id]=t}function Fy(n,t,e){let i=n.name,s=i.length;for(Su.lastIndex=0;;){let r=Su.exec(i),o=Su.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rp(e,c===void 0?new Eu(a,n,t):new Tu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Au(a),rp(e,u)),e=u}}}var Br=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Fy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function op(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Uy=37297,ky=0;function By(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ap=new he;function Oy(n){ye._getMatrix(ap,ye.workingColorSpace,n);let t=`mat3( ${ap.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(n)){case go:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function lp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+By(n.getShaderSource(t),a)}else return r}function zy(n,t){let e=Oy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hy={[Wh]:"Linear",[$h]:"Reinhard",[qh]:"Cineon",[$o]:"ACESFilmic",[Yh]:"AgX",[Zh]:"Neutral",[Xh]:"Custom"};function Gy(n,t){let e=Hy[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sc=new V;function Vy(){ye.getLuminanceCoefficients(Sc);let n=Sc.x.toFixed(4),t=Sc.y.toFixed(4),e=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function $y(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function qy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ta(n){return n!==""}function cp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(n){return n.replace(Xy,Yy)}function Yy(n,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ru(e)}var Zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function up(n){return n.replace(Zy,Jy)}function Jy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var jy={[ks]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function Ky(n){return jy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qy={[Ur]:"ENVMAP_MODE_REFRACTION"};function t1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Qy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var e1={[Vh]:"ENVMAP_BLENDING_MULTIPLY",[Af]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};function n1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":e1[n.combine]||"ENVMAP_BLENDING_NONE"}function i1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ky(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=t1(e),u=n1(e),d=Wy(e),f=$y(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ta).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ta).join(`
`),m.length>0&&(m+=`
`)):(x=[dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),m=[dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?ge.tonemapping_pars_fragment:"",e.toneMapping!==Ei?Gy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,zy("linearToOutputTexel",e.outputColorSpace),Vy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ta).join(`
`)),o=Ru(o),o=cp(o,e),o=hp(o,e),a=Ru(a),a=cp(a,e),a=hp(a,e),o=up(o),a=up(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,C=g+m+a,b=op(s,s.VERTEX_SHADER,y),T=op(s,s.FRAGMENT_SHADER,C);s.attachShader(p,b),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(P){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(b)||"",w=s.getShaderInfoLog(T)||"",v=D.trim(),M=B.trim(),A=w.trim(),R=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,T);else{let U=lp(s,b,"vertex"),z=lp(s,T,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+v+`
`+U+`
`+z)}else v!==""?se("WebGLProgram: Program Info Log:",v):(M===""||A==="")&&(F=!1);F&&(P.diagnostics={runnable:R,programLog:v,vertexShader:{log:M,prefix:x},fragmentShader:{log:A,prefix:m}})}s.deleteShader(b),s.deleteShader(T),_=new Br(s,p),E=qy(s,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,Uy)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ky++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=T,this}var s1=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Pu(t),e.set(t,i)),i}},Pu=class{constructor(t){this.id=s1++,this.code=t,this.usedTimes=0}};function r1(n){return n===vs||n===jo||n===Ko}function o1(n,t,e,i,s,r){let o=new Mr,a=new Cu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,N,P,D,B){let w=P.fog,v=D.geometry,M=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,A=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,R=t.get(_.envMap||M,A),F=d[_.type],U=i.precision;_.precision!==null&&(U=i.getMaxPrecision(_.precision),U!==_.precision&&se("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let z=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,O=z!==void 0?z.length:0,k=0;v.morphAttributes.position!==void 0&&(k=1),v.morphAttributes.normal!==void 0&&(k=2),v.morphAttributes.color!==void 0&&(k=3);let q,H,X,J;if(F){let St=Ai[F];q=St.vertexShader,H=St.fragmentShader}else{q=_.vertexShader,H=_.fragmentShader;let St=a.getVertexShaderStage(_),Gt=a.getFragmentShaderStage(_);a.update(_,St,Gt),X=St.id,J=Gt.id}let st=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),nt=D.isInstancedMesh===!0,dt=D.isBatchedMesh===!0,wt=!!_.map,yt=!!_.matcap,ut=!!R,$=ut&&R.isPMREMTexture===!0,rt=!!_.aoMap,it=!!_.lightMap,Tt=!!_.bumpMap&&_.wireframe===!1,Mt=!!_.normalMap,Ht=!!_.displacementMap,Ut=!!_.emissiveMap,qt=!!_.metalnessMap,Vt=!!_.roughnessMap,re=_.anisotropy>0,K=_.clearcoat>0,Me=_.diffuseRoughness>0,ae=_.dispersion>0,Ae=_.retroreflectivity>0,Lt=_.iridescence>0,Fe=_.sheen>0,te=_.transmission>0,ee=re&&!!_.anisotropyMap,G=K&&!!_.clearcoatMap,I=K&&!!_.clearcoatNormalMap,ot=K&&!!_.clearcoatRoughnessMap,Ct=Me&&!!_.diffuseRoughnessMap,bt=Lt&&!!_.iridescenceMap,Dt=Lt&&!!_.iridescenceThicknessMap,Nt=Fe&&!!_.sheenColorMap,xt=Fe&&!!_.sheenRoughnessMap,_t=!!_.specularMap,It=!!_.specularColorMap,Z=!!_.specularIntensityMap,vt=te&&!!_.transmissionMap,gt=te&&!!_.thicknessMap,W=!!_.gradientMap,j=!!_.alphaMap,at=_.alphaTest>0,ft=!!_.alphaHash,Rt=!!_.extensions,mt=Ei;_.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(mt=n.toneMapping);let Ft=$?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,kt={shaderID:F,shaderType:_.type,shaderName:_.name,vertexShader:q,fragmentShader:H,defines:_.defines,customVertexShaderID:X,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:dt,batchingColor:dt&&D._colorsTexture!==null,instancing:nt,instancingColor:nt&&D.instanceColor!==null,instancingMorph:nt&&D.morphTexture!==null,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:wt,matcap:yt,envMap:ut,envMapMode:ut&&R.mapping,envMapPMREM:$,envMapMaxLod:$?Ft.length-1:null,envMapSize:$?Ft[0].width:null,aoMap:rt,lightMap:it,bumpMap:Tt,normalMap:Mt,displacementMap:Ht,emissiveMap:Ut,normalMapObjectSpace:Mt&&_.normalMapType===If,normalMapTangentSpace:Mt&&_.normalMapType===yc,packedNormalMap:Mt&&_.normalMapType===yc&&r1(_.normalMap.format),metalnessMap:qt,roughnessMap:Vt,anisotropy:re,anisotropyMap:ee,clearcoat:K,clearcoatMap:G,clearcoatNormalMap:I,clearcoatRoughnessMap:ot,diffuseRoughness:Me,diffuseRoughnessMap:Ct,dispersion:ae,retroreflection:Ae,iridescence:Lt,iridescenceMap:bt,iridescenceThicknessMap:Dt,sheen:Fe,sheenColorMap:Nt,sheenRoughnessMap:xt,specularMap:_t,specularColorMap:It,specularIntensityMap:Z,transmission:te,transmissionMap:vt,thicknessMap:gt,gradientMap:W,opaque:_.transparent===!1&&_.blending===_s&&_.alphaToCoverage===!1,alphaMap:j,alphaTest:at,alphaHash:ft,combine:_.combine,mapUv:wt&&f(_.map.channel),aoMapUv:rt&&f(_.aoMap.channel),lightMapUv:it&&f(_.lightMap.channel),bumpMapUv:Tt&&f(_.bumpMap.channel),normalMapUv:Mt&&f(_.normalMap.channel),displacementMapUv:Ht&&f(_.displacementMap.channel),emissiveMapUv:Ut&&f(_.emissiveMap.channel),metalnessMapUv:qt&&f(_.metalnessMap.channel),roughnessMapUv:Vt&&f(_.roughnessMap.channel),anisotropyMapUv:ee&&f(_.anisotropyMap.channel),clearcoatMapUv:G&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:I&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ct&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:bt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:xt&&f(_.sheenRoughnessMap.channel),specularMapUv:_t&&f(_.specularMap.channel),specularColorMapUv:It&&f(_.specularColorMap.channel),specularIntensityMapUv:Z&&f(_.specularIntensityMap.channel),transmissionMapUv:vt&&f(_.transmissionMap.channel),thicknessMapUv:gt&&f(_.thicknessMap.channel),alphaMapUv:j&&f(_.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(Mt||re),vertexNormals:!!v.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!v.attributes.uv&&(wt||j),fog:!!w,useFog:_.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||v.attributes.normal===void 0&&Mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:k,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:B.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,decodeVideoTexture:wt&&_.map.isVideoTexture===!0&&ye.getTransfer(_.map.colorSpace)===De,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&ye.getTransfer(_.emissiveMap.colorSpace)===De,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pn,flipSided:_.side===xn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Rt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&_.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)E.push(N),E.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(m(E,_),g(E,_),E.push(n.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let E=d[_.type],N;if(E){let P=Ai[E];N=Vs.clone(P.uniforms)}else N=_.uniforms;return N}function C(_,E){let N=h.get(E);return N!==void 0?++N.usedTimes:(N=new i1(n,E,_,s),c.push(N),h.set(E,N)),N}function b(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:C,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:S}}function a1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function l1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function fp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function pp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let C=a(d,f,p,x,m,g);p.transmission>0?i.push(C):p.transparent===!0?s.push(C):e.push(C)}function c(d,f,p,x,m,g){let y=a(d,f,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||l1),i.length>1&&i.sort(f||fp),s.length>1&&s.sort(f||fp)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function c1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new pp,n.set(i,[o])):s>=r.length?(o=new pp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function h1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new ne};break;case"SpotLight":e={position:new V,direction:new V,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function u1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var d1=0;function f1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function p1(n){let t=new h1,e=u1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new Re,o=new Re;function a(c){let h=0,u=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,y=0,C=0,b=0,T=0,S=0,_=0,E=0,N=0,P=0;c.sort(f1);for(let B=0,w=c.length;B<w;B++){let v=c[B],M=v.color,A=v.intensity,R=v.distance,F=null;if(v.shadow&&v.shadow.map&&(v.shadow.map.texture.format===vs?F=v.shadow.map.texture:F=v.shadow.map.depthTexture||v.shadow.map.texture),v.isAmbientLight)h+=M.r*A,u+=M.g*A,d+=M.b*A;else if(v.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(v.sh.coefficients[U],A);P++}else if(v.isSunLight){let U=t.get(v);if(U.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let z=v.shadow,O=e.get(v);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[p]=O,i.sunShadowMap[p]=F;let k=z.getViewportCount();for(let q=0;q<k;q++)i.sunShadowMatrix[x+q]=z.getMatrix(q),i.sunShadowCascade[x+q]=z._cascadeData[q];x+=k,p++}i.sun[f]=U,f++}else if(v.isDirectionalLight){let U=t.get(v);if(U.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let z=v.shadow,O=e.get(v);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.directionalShadow[m]=O,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=v.shadow.matrix,T++}i.directional[m]=U,m++}else if(v.isSpotLight){let U=t.get(v);U.position.setFromMatrixPosition(v.matrixWorld),U.color.copy(M).multiplyScalar(A),U.distance=R,U.coneCos=Math.cos(v.angle),U.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),U.decay=v.decay,i.spot[y]=U;let z=v.shadow;if(v.map&&(i.spotLightMap[E]=v.map,E++,z.updateMatrices(v),v.castShadow&&N++),i.spotLightMatrix[y]=z.matrix,v.castShadow){let O=e.get(v);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.spotShadow[y]=O,i.spotShadowMap[y]=F,_++}y++}else if(v.isRectAreaLight){let U=t.get(v);U.color.copy(M).multiplyScalar(A),U.halfWidth.set(v.width*.5,0,0),U.halfHeight.set(0,v.height*.5,0),i.rectArea[C]=U,C++}else if(v.isPointLight){let U=t.get(v);if(U.color.copy(v.color).multiplyScalar(v.intensity),U.distance=v.distance,U.decay=v.decay,v.castShadow){let z=v.shadow,O=e.get(v);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=v.shadow.matrix,S++}i.point[g]=U,g++}else if(v.isHemisphereLight){let U=t.get(v);U.skyColor.copy(v.color).multiplyScalar(A),U.groundColor.copy(v.groundColor).multiplyScalar(A),i.hemi[b]=U,b++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==C||D.hemiLength!==b||D.numSunShadows!==p||D.numDirectionalShadows!==T||D.numPointShadows!==S||D.numSpotShadows!==_||D.numSpotMaps!==E||D.numLightProbes!==P)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=C,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-N,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=P,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=y,D.rectAreaLength=C,D.hemiLength=b,D.numSunShadows=p,D.numDirectionalShadows=T,D.numPointShadows=S,D.numSpotShadows=_,D.numSpotMaps=E,D.numLightProbes=P,i.version=d1++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,C=c.length;y<C;y++){let b=c[y];if(b.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(b.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function mp(n){let t=new p1(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function m1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new mp(n),t.set(s,[a])):r>=o.length?(a=new mp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var g1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x1=`uniform sampler2D shadow_pass;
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
}`,_1=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],v1=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],gp=new Re,Qo=new V,wu=new V;function y1(n,t,e){let i=new us,s=new Et,r=new Et,o=new ze,a=new vl,l=new yl,c={},h=e.maxTextureSize,u={[wi]:xn,[xn]:wi,[Pn]:Pn},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:g1,fragmentShader:x1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ie;p.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new we(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let g=this.type;this.render=function(S,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===lf&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let N=n.getRenderTarget(),P=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Bs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let w=g!==this.type;w&&_.traverse(function(v){v.material&&(Array.isArray(v.material)?v.material.forEach(M=>M.needsUpdate=!0):v.material.needsUpdate=!0)});for(let v=0,M=S.length;v<M;v++){let A=S[v],R=A.shadow;if(R===void 0){se("WebGLShadowMap:",A,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let F=R.getFrameExtents();s.multiply(F),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,R.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(R.camera._reversedDepth=U,R.map===null||w===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Fr){if(A.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Cn(s.x,s.y,{format:vs,type:qn,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),R.map.texture.name=A.name+".shadowMap",R.map.depthTexture=new $i(s.x,s.y,hi),R.map.depthTexture.name=A.name+".shadowMapDepth",R.map.depthTexture.format=Gi,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=hn,R.map.depthTexture.magFilter=hn}else A.isPointLight?(R.map=new ea(s.x),R.map.depthTexture=new So(s.x,ci)):(R.map=new Cn(s.x,s.y),R.map.depthTexture=new $i(s.x,s.y,ci)),R.map.depthTexture.name=A.name+".shadowMap",R.map.depthTexture.format=Gi,this.type===ks?(R.map.depthTexture.compareFunction=U?ru:su,R.map.depthTexture.minFilter=Rn,R.map.depthTexture.magFilter=Rn):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=hn,R.map.depthTexture.magFilter=hn);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let z=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();A.isPointLight!==!0&&R.updateMatrices(A,E);let O=R.camera.layers.mask&4294967294?R.camera.layers:E.layers;for(let k=0;k<z;k++){let q=R.getCamera(k);if(A.isPointLight){let H=R.camera,X=R.matrix,J=A.distance||H.far;J!==H.far&&(H.far=J,H.updateProjectionMatrix()),Qo.setFromMatrixPosition(A.matrixWorld),H.position.copy(Qo),wu.copy(H.position),wu.add(_1[k]),H.up.copy(v1[k]),H.lookAt(wu),H.updateMatrixWorld(),X.makeTranslation(-Qo.x,-Qo.y,-Qo.z),gp.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),R._frustum.setFromProjectionMatrix(gp,H.coordinateSystem,H.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)n.setRenderTarget(R.map,k),n.clear();else{k===0&&(n.setRenderTarget(R.map),n.clear());let H=R.getViewport(k);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),B.viewport(o)}i=R.getFrustum(k),b(_,E,q,A,O,this.type)}R.isPointLightShadow!==!0&&this.type===Fr&&y(R,E),R.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(N,P,D)};function y(S,_){let E=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Cn(s.x,s.y,{format:vs,type:qn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(_,null,E,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(_,null,E,f,x,null)}function C(S,_,E,N){let P=null,D=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)P=D;else if(P=E.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=P.uuid,w=_.uuid,v=c[B];v===void 0&&(v={},c[B]=v);let M=v[w];M===void 0&&(M=P.clone(),v[w]=M,_.addEventListener("dispose",T)),P=M}if(P.visible=_.visible,P.wireframe=_.wireframe,N===Fr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:u[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=n.properties.get(P);B.light=E}return P}function b(S,_,E,N,P,D){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Fr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let v=t.update(S),M=S.material;if(Array.isArray(M)){let A=v.groups;for(let R=0,F=A.length;R<F;R++){let U=A[R],z=M[U.materialIndex];if(z&&z.visible){let O=C(S,z,N,D);S.onBeforeShadow(n,S,_,E,v,O,U),n.renderBufferDirect(E,null,v,O,S,U),S.onAfterShadow(n,S,_,E,v,O,U)}}}else if(M.visible){let A=C(S,M,N,D);S.onBeforeShadow(n,S,_,E,v,A,null),n.renderBufferDirect(E,null,v,A,S,null),S.onAfterShadow(n,S,_,E,v,A,null)}}let w=S.children;for(let v=0,M=w.length;v<M;v++)b(w[v],_,E,N,P,D)}function T(S){S.target.removeEventListener("dispose",T);for(let E in c){let N=c[E],P=S.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function b1(n,t){function e(){let Z=!1,vt=new ze,gt=null,W=new ze(0,0,0,0);return{setMask:function(j){gt!==j&&!Z&&(n.colorMask(j,j,j,j),gt=j)},setLocked:function(j){Z=j},setClear:function(j,at,ft,Rt,mt){mt===!0&&(j*=Rt,at*=Rt,ft*=Rt),vt.set(j,at,ft,Rt),W.equals(vt)===!1&&(n.clearColor(j,at,ft,Rt),W.copy(vt))},reset:function(){Z=!1,gt=null,W.set(-1,0,0,0)}}}function i(){let Z=!1,vt=!1,gt=null,W=null,j=null;return{setReversed:function(at){if(vt!==at){let ft=t.get("EXT_clip_control");at?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT),vt=at;let Rt=j;j=null,this.setClear(Rt)}},getReversed:function(){return vt},setTest:function(at){at?ht(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(at){gt!==at&&!Z&&(n.depthMask(at),gt=at)},setFunc:function(at){if(vt&&(at=Hf[at]),W!==at){switch(at){case Za:n.depthFunc(n.NEVER);break;case Ja:n.depthFunc(n.ALWAYS);break;case ja:n.depthFunc(n.LESS);break;case gr:n.depthFunc(n.LEQUAL);break;case Ka:n.depthFunc(n.EQUAL);break;case Qa:n.depthFunc(n.GEQUAL);break;case tl:n.depthFunc(n.GREATER);break;case el:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}W=at}},setLocked:function(at){Z=at},setClear:function(at){j!==at&&(j=at,vt&&(at=1-at),n.clearDepth(at))},reset:function(){Z=!1,gt=null,W=null,j=null,vt=!1}}}function s(){let Z=!1,vt=null,gt=null,W=null,j=null,at=null,ft=null,Rt=null,mt=null;return{setTest:function(Ft){Z||(Ft?ht(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(Ft){vt!==Ft&&!Z&&(n.stencilMask(Ft),vt=Ft)},setFunc:function(Ft,kt,St){(gt!==Ft||W!==kt||j!==St)&&(n.stencilFunc(Ft,kt,St),gt=Ft,W=kt,j=St)},setOp:function(Ft,kt,St){(at!==Ft||ft!==kt||Rt!==St)&&(n.stencilOp(Ft,kt,St),at=Ft,ft=kt,Rt=St)},setLocked:function(Ft){Z=Ft},setClear:function(Ft){mt!==Ft&&(n.clearStencil(Ft),mt=Ft)},reset:function(){Z=!1,vt=null,gt=null,W=null,j=null,at=null,ft=null,Rt=null,mt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,C=null,b=null,T=null,S=null,_=null,E=new ne(0,0,0),N=0,P=!1,D=null,B=null,w=null,v=null,M=null,A=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,F=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(U)[1]),R=F>=1):U.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),R=F>=2);let z=null,O={},k=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),H=new ze().fromArray(k),X=new ze().fromArray(q);function J(Z,vt,gt,W){let j=new Uint8Array(4),at=n.createTexture();n.bindTexture(Z,at),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ft=0;ft<gt;ft++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,W,0,n.RGBA,n.UNSIGNED_BYTE,j):n.texImage2D(vt+ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,j);return at}let st={};st[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),st[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),st[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(n.DEPTH_TEST),o.setFunc(gr),Tt(!1),Mt(Bh),ht(n.CULL_FACE),rt(Bs);function ht(Z){h[Z]!==!0&&(n.enable(Z),h[Z]=!0)}function nt(Z){h[Z]!==!1&&(n.disable(Z),h[Z]=!1)}function dt(Z,vt){return d[Z]!==vt?(n.bindFramebuffer(Z,vt),d[Z]=vt,Z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=vt),Z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function wt(Z,vt){let gt=p,W=!1;if(Z){gt=f.get(vt),gt===void 0&&(gt=[],f.set(vt,gt));let j=Z.textures;if(gt.length!==j.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let at=0,ft=j.length;at<ft;at++)gt[at]=n.COLOR_ATTACHMENT0+at;gt.length=j.length,W=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,W=!0);W&&n.drawBuffers(gt)}function yt(Z){return x!==Z?(n.useProgram(Z),x=Z,!0):!1}let ut={[Os]:n.FUNC_ADD,[hf]:n.FUNC_SUBTRACT,[uf]:n.FUNC_REVERSE_SUBTRACT};ut[df]=n.MIN,ut[ff]=n.MAX;let $={[pf]:n.ZERO,[mf]:n.ONE,[gf]:n.SRC_COLOR,[Hh]:n.SRC_ALPHA,[Mf]:n.SRC_ALPHA_SATURATE,[yf]:n.DST_COLOR,[_f]:n.DST_ALPHA,[xf]:n.ONE_MINUS_SRC_COLOR,[Gh]:n.ONE_MINUS_SRC_ALPHA,[bf]:n.ONE_MINUS_DST_COLOR,[vf]:n.ONE_MINUS_DST_ALPHA,[Sf]:n.CONSTANT_COLOR,[wf]:n.ONE_MINUS_CONSTANT_COLOR,[Ef]:n.CONSTANT_ALPHA,[Tf]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(Z,vt,gt,W,j,at,ft,Rt,mt,Ft){if(Z===Bs){m===!0&&(nt(n.BLEND),m=!1);return}if(m===!1&&(ht(n.BLEND),m=!0),Z!==cf){if(Z!==g||Ft!==P){if((y!==Os||T!==Os)&&(n.blendEquation(n.FUNC_ADD),y=Os,T=Os),Ft)switch(Z){case _s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xi:n.blendFunc(n.ONE,n.ONE);break;case Oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:le("WebGLState: Invalid blending: ",Z);break}else switch(Z){case _s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oh:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",Z);break}C=null,b=null,S=null,_=null,E.set(0,0,0),N=0,g=Z,P=Ft}return}j=j||vt,at=at||gt,ft=ft||W,(vt!==y||j!==T)&&(n.blendEquationSeparate(ut[vt],ut[j]),y=vt,T=j),(gt!==C||W!==b||at!==S||ft!==_)&&(n.blendFuncSeparate($[gt],$[W],$[at],$[ft]),C=gt,b=W,S=at,_=ft),(Rt.equals(E)===!1||mt!==N)&&(n.blendColor(Rt.r,Rt.g,Rt.b,mt),E.copy(Rt),N=mt),g=Z,P=!1}function it(Z,vt){Z.side===Pn?nt(n.CULL_FACE):ht(n.CULL_FACE);let gt=Z.side===xn;vt&&(gt=!gt),Tt(gt),Z.blending===_s&&Z.transparent===!1?rt(Bs):rt(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let W=Z.stencilWrite;a.setTest(W),W&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Ut(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(Z){D!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),D=Z)}function Mt(Z){Z!==of?(ht(n.CULL_FACE),Z!==B&&(Z===Bh?n.cullFace(n.BACK):Z===af?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),B=Z}function Ht(Z){Z!==w&&(R&&n.lineWidth(Z),w=Z)}function Ut(Z,vt,gt){Z?(ht(n.POLYGON_OFFSET_FILL),(v!==vt||M!==gt)&&(v=vt,M=gt,o.getReversed()&&(vt=-vt,gt=-gt),n.polygonOffset(vt,gt))):nt(n.POLYGON_OFFSET_FILL)}function qt(Z){Z?ht(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function Vt(Z){Z===void 0&&(Z=n.TEXTURE0+A-1),z!==Z&&(n.activeTexture(Z),z=Z)}function re(Z,vt,gt){gt===void 0&&(z===null?gt=n.TEXTURE0+A-1:gt=z);let W=O[gt];W===void 0&&(W={type:void 0,texture:void 0},O[gt]=W),(W.type!==Z||W.texture!==vt)&&(z!==gt&&(n.activeTexture(gt),z=gt),n.bindTexture(Z,vt||st[Z]),W.type=Z,W.texture=vt)}function K(){let Z=O[z];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function Me(){try{n.compressedTexImage2D(...arguments)}catch(Z){le("WebGLState:",Z)}}function ae(){try{n.compressedTexImage3D(...arguments)}catch(Z){le("WebGLState:",Z)}}function Ae(){try{n.texSubImage2D(...arguments)}catch(Z){le("WebGLState:",Z)}}function Lt(){try{n.texSubImage3D(...arguments)}catch(Z){le("WebGLState:",Z)}}function Fe(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){le("WebGLState:",Z)}}function te(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){le("WebGLState:",Z)}}function ee(){try{n.texStorage2D(...arguments)}catch(Z){le("WebGLState:",Z)}}function G(){try{n.texStorage3D(...arguments)}catch(Z){le("WebGLState:",Z)}}function I(){try{n.texImage2D(...arguments)}catch(Z){le("WebGLState:",Z)}}function ot(){try{n.texImage3D(...arguments)}catch(Z){le("WebGLState:",Z)}}function Ct(Z){return u[Z]!==void 0?u[Z]:n.getParameter(Z)}function bt(Z,vt){u[Z]!==vt&&(n.pixelStorei(Z,vt),u[Z]=vt)}function Dt(Z){H.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),H.copy(Z))}function Nt(Z){X.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),X.copy(Z))}function xt(Z,vt){let gt=c.get(vt);gt===void 0&&(gt=new WeakMap,c.set(vt,gt));let W=gt.get(Z);W===void 0&&(W=n.getUniformBlockIndex(vt,Z.name),n.uniformBlockBinding(vt,W,W),gt.set(Z,W))}function _t(Z,vt,gt){let j=c.get(vt).get(Z);l[j]!==gt&&(n.bindBufferBase(n.UNIFORM_BUFFER,j,gt),l[j]=gt)}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,O={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,C=null,b=null,T=null,S=null,_=null,E=new ne(0,0,0),N=0,P=!1,D=null,B=null,w=null,v=null,M=null,H.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:nt,bindFramebuffer:dt,drawBuffers:wt,useProgram:yt,setBlending:rt,setMaterial:it,setFlipSided:Tt,setCullFace:Mt,setLineWidth:Ht,setPolygonOffset:Ut,setScissorTest:qt,activeTexture:Vt,bindTexture:re,unbindTexture:K,compressedTexImage2D:Me,compressedTexImage3D:ae,texImage2D:I,texImage3D:ot,pixelStorei:bt,getParameter:Ct,updateUBOMapping:xt,uniformBlockBinding:_t,texStorage2D:ee,texStorage3D:G,texSubImage2D:Ae,texSubImage3D:Lt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:te,scissor:Dt,viewport:Nt,reset:It}}function M1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(G=>p.delete(G)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(G,I){return m?new OffscreenCanvas(G,I):_r("canvas")}function y(G,I,ot){let Ct=1,bt=ee(G);if((bt.width>ot||bt.height>ot)&&(Ct=ot/Math.max(bt.width,bt.height)),Ct<1)if(typeof HTMLImageElement!="undefined"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&G instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&G instanceof ImageBitmap||typeof VideoFrame!="undefined"&&G instanceof VideoFrame){let Dt=Math.floor(Ct*bt.width),Nt=Math.floor(Ct*bt.height);d===void 0&&(d=g(Dt,Nt));let xt=I?g(Dt,Nt):d;return xt.width=Dt,xt.height=Nt,xt.getContext("2d").drawImage(G,0,0,Dt,Nt),se("WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+Dt+"x"+Nt+")."),xt}else return"data"in G&&se("WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),G;return G}function C(G){return G.generateMipmaps}function b(G){n.generateMipmap(G)}function T(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(G,I,ot,Ct,bt,Dt=!1){if(G!==null){if(n[G]!==void 0)return n[G];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Nt;Ct&&(Nt=t.get("EXT_texture_norm16"),Nt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xt=I;if(I===n.RED&&(ot===n.FLOAT&&(xt=n.R32F),ot===n.HALF_FLOAT&&(xt=n.R16F),ot===n.UNSIGNED_BYTE&&(xt=n.R8),ot===n.UNSIGNED_SHORT&&Nt&&(xt=Nt.R16_EXT),ot===n.SHORT&&Nt&&(xt=Nt.R16_SNORM_EXT)),I===n.RED_INTEGER&&(ot===n.UNSIGNED_BYTE&&(xt=n.R8UI),ot===n.UNSIGNED_SHORT&&(xt=n.R16UI),ot===n.UNSIGNED_INT&&(xt=n.R32UI),ot===n.BYTE&&(xt=n.R8I),ot===n.SHORT&&(xt=n.R16I),ot===n.INT&&(xt=n.R32I)),I===n.RG&&(ot===n.FLOAT&&(xt=n.RG32F),ot===n.HALF_FLOAT&&(xt=n.RG16F),ot===n.UNSIGNED_BYTE&&(xt=n.RG8),ot===n.UNSIGNED_SHORT&&Nt&&(xt=Nt.RG16_EXT),ot===n.SHORT&&Nt&&(xt=Nt.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(ot===n.UNSIGNED_BYTE&&(xt=n.RG8UI),ot===n.UNSIGNED_SHORT&&(xt=n.RG16UI),ot===n.UNSIGNED_INT&&(xt=n.RG32UI),ot===n.BYTE&&(xt=n.RG8I),ot===n.SHORT&&(xt=n.RG16I),ot===n.INT&&(xt=n.RG32I)),I===n.RGB_INTEGER&&(ot===n.UNSIGNED_BYTE&&(xt=n.RGB8UI),ot===n.UNSIGNED_SHORT&&(xt=n.RGB16UI),ot===n.UNSIGNED_INT&&(xt=n.RGB32UI),ot===n.BYTE&&(xt=n.RGB8I),ot===n.SHORT&&(xt=n.RGB16I),ot===n.INT&&(xt=n.RGB32I)),I===n.RGBA_INTEGER&&(ot===n.UNSIGNED_BYTE&&(xt=n.RGBA8UI),ot===n.UNSIGNED_SHORT&&(xt=n.RGBA16UI),ot===n.UNSIGNED_INT&&(xt=n.RGBA32UI),ot===n.BYTE&&(xt=n.RGBA8I),ot===n.SHORT&&(xt=n.RGBA16I),ot===n.INT&&(xt=n.RGBA32I)),I===n.RGB&&(ot===n.UNSIGNED_SHORT&&Nt&&(xt=Nt.RGB16_EXT),ot===n.SHORT&&Nt&&(xt=Nt.RGB16_SNORM_EXT),ot===n.UNSIGNED_INT_5_9_9_9_REV&&(xt=n.RGB9_E5),ot===n.UNSIGNED_INT_10F_11F_11F_REV&&(xt=n.R11F_G11F_B10F)),I===n.RGBA){let _t=Dt?go:ye.getTransfer(bt);ot===n.FLOAT&&(xt=n.RGBA32F),ot===n.HALF_FLOAT&&(xt=n.RGBA16F),ot===n.UNSIGNED_BYTE&&(xt=_t===De?n.SRGB8_ALPHA8:n.RGBA8),ot===n.UNSIGNED_SHORT&&Nt&&(xt=Nt.RGBA16_EXT),ot===n.SHORT&&Nt&&(xt=Nt.RGBA16_SNORM_EXT),ot===n.UNSIGNED_SHORT_4_4_4_4&&(xt=n.RGBA4),ot===n.UNSIGNED_SHORT_5_5_5_1&&(xt=n.RGB5_A1)}return(xt===n.R16F||xt===n.R32F||xt===n.RG16F||xt===n.RG32F||xt===n.RGBA16F||xt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function _(G,I){let ot;return G?I===null||I===ci||I===Hs?ot=n.DEPTH24_STENCIL8:I===hi?ot=n.DEPTH32F_STENCIL8:I===kr&&(ot=n.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ci||I===Hs?ot=n.DEPTH_COMPONENT24:I===hi?ot=n.DEPTH_COMPONENT32F:I===kr&&(ot=n.DEPTH_COMPONENT16),ot}function E(G,I){return C(G)===!0||G.isFramebufferTexture&&G.minFilter!==hn&&G.minFilter!==Rn?Math.log2(Math.max(I.width,I.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?I.mipmaps.length:1}function N(G){let I=new WeakRef(G);i.get(G).__ref=I,p.add(I),x.register(G,I,I)}function P(G){let I=i.get(G).__ref;I!==void 0&&(p.delete(I),x.unregister(I))}function D(G){w(G.target)}function B(G){v(G.target)}function w(G){G.removeEventListener("dispose",D),P(G),A(G),G.isVideoTexture&&h.delete(G),G.isHTMLTexture&&u.delete(G)}function v(G){G.removeEventListener("dispose",B),P(G),F(G)}function M(){for(let G of p){let I=G.deref();I!==void 0&&(I.isRenderTarget===!0?v(I):w(I))}p.clear(),u.clear()}function A(G){let I=i.get(G);if(I.__webglInit===void 0)return;let ot=G.source,Ct=f.get(ot);if(Ct){let bt=Ct[I.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&R(G),Object.keys(Ct).length===0&&f.delete(ot)}i.remove(G)}function R(G){let I=i.get(G);n.deleteTexture(I.__webglTexture);let ot=G.source,Ct=f.get(ot);delete Ct[I.__cacheKey],o.memory.textures--}function F(G){let I=i.get(G);I.__depthDisposeCallback&&I.__depthDisposeCallback();let ot=G.depthTexture;if(ot&&ot.renderTarget===G&&w(ot),G.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(I.__webglFramebuffer[bt]))for(let Dt=0;Dt<I.__webglFramebuffer[bt].length;Dt++)n.deleteFramebuffer(I.__webglFramebuffer[bt][Dt]);else n.deleteFramebuffer(I.__webglFramebuffer[bt]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[bt])}else{if(Array.isArray(I.__webglFramebuffer))for(let bt=0;bt<I.__webglFramebuffer.length;bt++)n.deleteFramebuffer(I.__webglFramebuffer[bt]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let bt=0;bt<I.__webglColorRenderbuffer.length;bt++)I.__webglColorRenderbuffer[bt]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[bt]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let Ct=G.textures;for(let bt=0,Dt=Ct.length;bt<Dt;bt++){let Nt=i.get(Ct[bt]);Nt.__webglTexture&&(n.deleteTexture(Nt.__webglTexture),o.memory.textures--),i.remove(Ct[bt])}i.remove(G)}let U=0;function z(){U=0}function O(){return U}function k(G){U=G}function q(){let G=U;return G>=s.maxTextures&&se("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,G}function H(G){let I=[];return I.push(G.wrapS),I.push(G.wrapT),I.push(G.wrapR||0),I.push(G.magFilter),I.push(G.minFilter),I.push(G.anisotropy),I.push(G.internalFormat),I.push(G.format),I.push(G.type),I.push(G.generateMipmaps),I.push(G.mipmapsAutoUpdate),I.push(G.premultiplyAlpha),I.push(G.flipY),I.push(G.unpackAlignment),I.push(G.colorSpace),I.join()}function X(G,I){let ot=i.get(G);if(G.isVideoTexture&&Fe(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&ot.__version!==G.version){let Ct=G.image;if(Ct===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(Ct.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{it(ot,G,I);return}}else G.isExternalTexture&&(ot.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture,n.TEXTURE0+I)}function J(G,I){let ot=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ot.__version!==G.version){it(ot,G,I);return}else G.isExternalTexture&&(ot.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,ot.__webglTexture,n.TEXTURE0+I)}function st(G,I){let ot=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ot.__version!==G.version){it(ot,G,I);return}e.bindTexture(n.TEXTURE_3D,ot.__webglTexture,n.TEXTURE0+I)}function ht(G,I){let ot=i.get(G);if(G.version>0&&ot.__version!==G.version){Tt(ot,G,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture,n.TEXTURE0+I)}let nt={[Hi]:n.REPEAT,[bi]:n.CLAMP_TO_EDGE,[nl]:n.MIRRORED_REPEAT},dt={[hn]:n.NEAREST,[Cf]:n.NEAREST_MIPMAP_NEAREST,[qo]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[kl]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},wt={[Df]:n.NEVER,[ou]:n.ALWAYS,[Nf]:n.LESS,[su]:n.LEQUAL,[Ff]:n.EQUAL,[ru]:n.GEQUAL,[Uf]:n.GREATER,[kf]:n.NOTEQUAL};function yt(G,I){if(I.type===hi&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===Rn||I.magFilter===kl||I.magFilter===qo||I.magFilter===Yi||I.minFilter===Rn||I.minFilter===kl||I.minFilter===qo||I.minFilter===Yi)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,nt[I.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,nt[I.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,nt[I.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,dt[I.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,dt[I.minFilter]),I.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,wt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===hn||I.minFilter!==qo&&I.minFilter!==Yi||I.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");n.texParameterf(G,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function ut(G,I){let ot=!1;G.__webglInit===void 0&&(G.__webglInit=!0,I.addEventListener("dispose",D),N(I));let Ct=I.source,bt=f.get(Ct);bt===void 0&&(bt={},f.set(Ct,bt));let Dt=H(I);if(Dt!==G.__cacheKey){bt[Dt]===void 0&&(bt[Dt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),bt[Dt].usedTimes++;let Nt=bt[G.__cacheKey];Nt!==void 0&&(bt[G.__cacheKey].usedTimes--,Nt.usedTimes===0&&R(I)),G.__cacheKey=Dt,G.__webglTexture=bt[Dt].texture}return ot}function $(G,I,ot){return Math.floor(Math.floor(G/ot)/I)}function rt(G,I,ot,Ct){let Dt=G.updateRanges;if(Dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,ot,Ct,I.data);else{Dt.sort((Z,vt)=>Z.start-vt.start);let Nt=0;for(let Z=1;Z<Dt.length;Z++){let vt=Dt[Nt],gt=Dt[Z],W=vt.start+vt.count,j=$(gt.start,I.width,4),at=$(vt.start,I.width,4);gt.start<=W+1&&j===at&&$(gt.start+gt.count-1,I.width,4)===j?vt.count=Math.max(vt.count,gt.start+gt.count-vt.start):(++Nt,Dt[Nt]=gt)}Dt.length=Nt+1;let xt=e.getParameter(n.UNPACK_ROW_LENGTH),_t=e.getParameter(n.UNPACK_SKIP_PIXELS),It=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let Z=0,vt=Dt.length;Z<vt;Z++){let gt=Dt[Z],W=Math.floor(gt.start/4),j=Math.ceil(gt.count/4),at=W%I.width,ft=Math.floor(W/I.width),Rt=j,mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,at),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(n.TEXTURE_2D,0,at,ft,Rt,mt,ot,Ct,I.data)}G.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,xt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function it(G,I,ot){let Ct=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Ct=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Ct=n.TEXTURE_3D);let bt=ut(G,I),Dt=I.source;e.bindTexture(Ct,G.__webglTexture,n.TEXTURE0+ot);let Nt=i.get(Dt);if(Dt.version!==Nt.__version||bt===!0){if(e.activeTexture(n.TEXTURE0+ot),(typeof ImageBitmap!="undefined"&&I.image instanceof ImageBitmap)===!1){let mt=ye.getPrimaries(ye.workingColorSpace),Ft=I.colorSpace===di?null:ye.getPrimaries(I.colorSpace),kt=I.colorSpace===di||mt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let _t=y(I.image,!1,s.maxTextureSize);_t=te(I,_t);let It=r.convert(I.format,I.colorSpace),Z=r.convert(I.type),vt=S(I.internalFormat,It,Z,I.normalized,I.colorSpace,I.isVideoTexture);yt(Ct,I);let gt,W=I.mipmaps,j=I.isVideoTexture!==!0,at=Nt.__version===void 0||bt===!0,ft=Dt.dataReady,Rt=E(I,_t);if(I.isDepthTexture)vt=_(I.format===Zi,I.type),at&&(j?e.texStorage2D(n.TEXTURE_2D,1,vt,_t.width,_t.height):e.texImage2D(n.TEXTURE_2D,0,vt,_t.width,_t.height,0,It,Z,null));else if(I.isDataTexture)if(W.length>0){j&&at&&e.texStorage2D(n.TEXTURE_2D,Rt,vt,W[0].width,W[0].height);for(let mt=0,Ft=W.length;mt<Ft;mt++)gt=W[mt],j?ft&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,gt.width,gt.height,It,Z,gt.data):e.texImage2D(n.TEXTURE_2D,mt,vt,gt.width,gt.height,0,It,Z,gt.data);I.generateMipmaps=!1}else j?(at&&e.texStorage2D(n.TEXTURE_2D,Rt,vt,_t.width,_t.height),ft&&rt(I,_t,It,Z)):e.texImage2D(n.TEXTURE_2D,0,vt,_t.width,_t.height,0,It,Z,_t.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){j&&at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,vt,W[0].width,W[0].height,_t.depth);for(let mt=0,Ft=W.length;mt<Ft;mt++)if(gt=W[mt],I.format!==ui)if(It!==null)if(j){if(ft)if(I.layerUpdates.size>0){let kt=xu(gt.width,gt.height,I.format,I.type);for(let St of I.layerUpdates){let Gt=gt.data.subarray(St*kt/gt.data.BYTES_PER_ELEMENT,(St+1)*kt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,St,gt.width,gt.height,1,It,Gt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,gt.width,gt.height,_t.depth,It,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,vt,gt.width,gt.height,_t.depth,0,gt.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,gt.width,gt.height,_t.depth,It,Z,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,vt,gt.width,gt.height,_t.depth,0,It,Z,gt.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{j&&at&&e.texStorage2D(n.TEXTURE_2D,Rt,vt,W[0].width,W[0].height);for(let mt=0,Ft=W.length;mt<Ft;mt++)gt=W[mt],I.format!==ui?It!==null?j?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,gt.width,gt.height,It,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,vt,gt.width,gt.height,0,gt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?ft&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,gt.width,gt.height,It,Z,gt.data):e.texImage2D(n.TEXTURE_2D,mt,vt,gt.width,gt.height,0,It,Z,gt.data)}else if(I.isDataArrayTexture)if(j){if(at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,vt,_t.width,_t.height,_t.depth),ft)if(I.layerUpdates.size>0){let mt=xu(_t.width,_t.height,I.format,I.type);for(let Ft of I.layerUpdates){let kt=_t.data.subarray(Ft*mt/_t.data.BYTES_PER_ELEMENT,(Ft+1)*mt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ft,_t.width,_t.height,1,It,Z,kt)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,It,Z,_t.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,vt,_t.width,_t.height,_t.depth,0,It,Z,_t.data);else if(I.isData3DTexture)j?(at&&e.texStorage3D(n.TEXTURE_3D,Rt,vt,_t.width,_t.height,_t.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,It,Z,_t.data)):e.texImage3D(n.TEXTURE_3D,0,vt,_t.width,_t.height,_t.depth,0,It,Z,_t.data);else if(I.isFramebufferTexture){if(at)if(j)e.texStorage2D(n.TEXTURE_2D,Rt,vt,_t.width,_t.height);else{let mt=_t.width,Ft=_t.height;for(let kt=0;kt<Rt;kt++)e.texImage2D(n.TEXTURE_2D,kt,vt,mt,Ft,0,It,Z,null),mt>>=1,Ft>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in n){let mt=n.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),_t.parentNode!==mt){mt.appendChild(_t),u.add(I),mt.onpaint=Ft=>{let kt=Ft.changedElements;for(let St of u)kt.includes(St.image)&&(St.needsUpdate=!0)},mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,_t);else{let kt=n.RGBA,St=n.RGBA,Gt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,kt,St,Gt,_t)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(W.length>0){if(j&&at){let mt=ee(W[0]);e.texStorage2D(n.TEXTURE_2D,Rt,vt,mt.width,mt.height)}for(let mt=0,Ft=W.length;mt<Ft;mt++)gt=W[mt],j?ft&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,It,Z,gt):e.texImage2D(n.TEXTURE_2D,mt,vt,It,Z,gt);I.generateMipmaps=!1}else if(j){if(at){let mt=ee(_t);e.texStorage2D(n.TEXTURE_2D,Rt,vt,mt.width,mt.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,Z,_t)}else e.texImage2D(n.TEXTURE_2D,0,vt,It,Z,_t);C(I)&&I.mipmapsAutoUpdate===!0&&b(Ct),Nt.__version=Dt.version,I.onUpdate&&I.onUpdate(I)}G.__version=I.version}function Tt(G,I,ot){if(I.image.length!==6)return;let Ct=ut(G,I),bt=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+ot);let Dt=i.get(bt);if(bt.version!==Dt.__version||Ct===!0){e.activeTexture(n.TEXTURE0+ot);let Nt=ye.getPrimaries(ye.workingColorSpace),xt=I.colorSpace===di?null:ye.getPrimaries(I.colorSpace),_t=I.colorSpace===di||Nt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let It=I.isCompressedTexture||I.image[0].isCompressedTexture,Z=I.image[0]&&I.image[0].isDataTexture,vt=[];for(let St=0;St<6;St++)!It&&!Z?vt[St]=y(I.image[St],!0,s.maxCubemapSize):vt[St]=Z?I.image[St].image:I.image[St],vt[St]=te(I,vt[St]);let gt=vt[0],W=r.convert(I.format,I.colorSpace),j=r.convert(I.type),at=S(I.internalFormat,W,j,I.normalized,I.colorSpace),ft=I.isVideoTexture!==!0,Rt=Dt.__version===void 0||Ct===!0,mt=bt.dataReady,Ft=E(I,gt);yt(n.TEXTURE_CUBE_MAP,I);let kt;if(I.isDepthTexture){if(at=_(I.format===Zi,I.type),Rt)if(ft)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,at,gt.width,gt.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,at,gt.width,gt.height,0,W,j,null)}else if(It){ft&&Rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,at,gt.width,gt.height);for(let St=0;St<6;St++){kt=vt[St].mipmaps;for(let Gt=0;Gt<kt.length;Gt++){let Qt=kt[Gt];I.format!==ui?W!==null?ft?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Gt,0,0,Qt.width,Qt.height,W,Qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Gt,at,Qt.width,Qt.height,0,Qt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Gt,0,0,Qt.width,Qt.height,W,j,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Gt,at,Qt.width,Qt.height,0,W,j,Qt.data)}}}else{if(kt=I.mipmaps,ft&&Rt){kt.length>0&&Ft++;let St=ee(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,at,St.width,St.height)}for(let St=0;St<6;St++)if(Z){ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,vt[St].width,vt[St].height,W,j,vt[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,at,vt[St].width,vt[St].height,0,W,j,vt[St].data);for(let Gt=0;Gt<kt.length;Gt++){let me=kt[Gt].image[St].image;ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Gt+1,0,0,me.width,me.height,W,j,me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Gt+1,at,me.width,me.height,0,W,j,me.data)}}else{ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,W,j,vt[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,at,W,j,vt[St]);for(let Gt=0;Gt<kt.length;Gt++){let Qt=kt[Gt];ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Gt+1,0,0,W,j,Qt.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Gt+1,at,W,j,Qt.image[St])}}}C(I)&&I.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Dt.__version=bt.version,I.onUpdate&&I.onUpdate(I)}G.__version=I.version}function Mt(G,I,ot,Ct,bt,Dt){let Nt=r.convert(ot.format,ot.colorSpace),xt=r.convert(ot.type),_t=S(ot.internalFormat,Nt,xt,ot.normalized,ot.colorSpace),It=i.get(I),Z=i.get(ot);if(Z.__renderTarget=I,!It.__hasExternalTextures){let vt=Math.max(1,I.width>>Dt),gt=Math.max(1,I.height>>Dt);bt===n.TEXTURE_3D||bt===n.TEXTURE_2D_ARRAY?e.texImage3D(bt,Dt,_t,vt,gt,I.depth,0,Nt,xt,null):e.texImage2D(bt,Dt,_t,vt,gt,0,Nt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,G),Lt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,bt,Z.__webglTexture,0,Ae(I)):(bt===n.TEXTURE_2D||bt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ct,bt,Z.__webglTexture,Dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(G,I,ot){if(n.bindRenderbuffer(n.RENDERBUFFER,G),I.depthBuffer){let Ct=I.depthTexture,bt=Ct&&Ct.isDepthTexture?Ct.type:null,Dt=_(I.stencilBuffer,bt),Nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Lt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(I),Dt,I.width,I.height):ot?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(I),Dt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Dt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,G)}else{let Ct=I.textures;for(let bt=0;bt<Ct.length;bt++){let Dt=Ct[bt],Nt=r.convert(Dt.format,Dt.colorSpace),xt=r.convert(Dt.type),_t=S(Dt.internalFormat,Nt,xt,Dt.normalized,Dt.colorSpace);Lt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(I),_t,I.width,I.height):ot?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(I),_t,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,_t,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(G,I,ot){let Ct=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,G),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let bt=i.get(I.depthTexture);bt.__renderTarget=I;let Dt=Ct?I.depthTexture.image[0]:I.depthTexture.image;(!bt.__webglTexture||Dt.width!==I.width||Dt.height!==I.height)&&(Dt.width=I.width,Dt.height=I.height,I.depthTexture.needsUpdate=!0),Ct?ht(I.depthTexture,0):X(I.depthTexture,0);let Nt=bt.__webglTexture,xt=Ae(I),_t=Ct?n.TEXTURE_CUBE_MAP_POSITIVE_X+ot:n.TEXTURE_2D,It=I.depthTexture.format===Zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===Gi)Lt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,It,_t,Nt,0,xt):n.framebufferTexture2D(n.FRAMEBUFFER,It,_t,Nt,0);else if(I.depthTexture.format===Zi)Lt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,It,_t,Nt,0,xt):n.framebufferTexture2D(n.FRAMEBUFFER,It,_t,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(G){let I=i.get(G),ot=G.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==G.depthTexture){let Ct=G.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Ct){let bt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Ct.removeEventListener("dispose",bt)};Ct.addEventListener("dispose",bt),I.__depthDisposeCallback=bt}I.__boundDepthTexture=Ct}if(G.depthTexture&&!I.__autoAllocateDepthBuffer)if(ot)for(let Ct=0;Ct<6;Ct++)Ut(I.__webglFramebuffer[Ct],G,Ct);else G.texture.mipmaps.length>0?Ut(I.__webglFramebuffer[0],G,0):Ut(I.__webglFramebuffer,G,0);else if(ot){I.__webglDepthbuffer=[];for(let Ct=0;Ct<6;Ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Ct]),I.__webglDepthbuffer[Ct]===void 0)I.__webglDepthbuffer[Ct]=n.createRenderbuffer(),Ht(I.__webglDepthbuffer[Ct],G,!1);else{let bt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=I.__webglDepthbuffer[Ct];n.bindRenderbuffer(n.RENDERBUFFER,Dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,Dt)}}else if(G.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),Ht(I.__webglDepthbuffer,G,!1);else{let bt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,Dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(G,I,ot){let Ct=i.get(G);I!==void 0&&Mt(Ct.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ot!==void 0&&qt(G)}function re(G){let I=G.texture,ot=i.get(G),Ct=i.get(I);G.addEventListener("dispose",B),N(G);let bt=G.textures,Dt=G.isWebGLCubeRenderTarget===!0,Nt=bt.length>1;if(Nt||(Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture()),Ct.__version=I.version,o.memory.textures++),Dt){ot.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(I.mipmaps.length>0){ot.__webglFramebuffer[xt]=[];for(let _t=0;_t<I.mipmaps.length;_t++)ot.__webglFramebuffer[xt][_t]=n.createFramebuffer()}else ot.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(I.mipmaps.length>0){ot.__webglFramebuffer=[];for(let xt=0;xt<I.mipmaps.length;xt++)ot.__webglFramebuffer[xt]=n.createFramebuffer()}else ot.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let xt=0,_t=bt.length;xt<_t;xt++){let It=i.get(bt[xt]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),o.memory.textures++)}if(G.samples>0&&Lt(G)===!1){ot.__webglMultisampledFramebuffer=n.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let xt=0;xt<bt.length;xt++){let _t=bt[xt];ot.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ot.__webglColorRenderbuffer[xt]);let It=r.convert(_t.format,_t.colorSpace),Z=r.convert(_t.type),vt=S(_t.internalFormat,It,Z,_t.normalized,_t.colorSpace,G.isXRRenderTarget===!0),gt=Ae(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,vt,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,ot.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(ot.__webglDepthRenderbuffer=n.createRenderbuffer(),Ht(ot.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(n.TEXTURE_CUBE_MAP,Ct.__webglTexture),yt(n.TEXTURE_CUBE_MAP,I);for(let xt=0;xt<6;xt++)if(I.mipmaps.length>0)for(let _t=0;_t<I.mipmaps.length;_t++)Mt(ot.__webglFramebuffer[xt][_t],G,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_t);else Mt(ot.__webglFramebuffer[xt],G,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);C(I)?b(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let xt=0,_t=bt.length;xt<_t;xt++){let It=bt[xt],Z=i.get(It),vt=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(vt=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,Z.__webglTexture),yt(vt,It),Mt(ot.__webglFramebuffer,G,It,n.COLOR_ATTACHMENT0+xt,vt,0),C(It)&&b(vt)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(xt=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,Ct.__webglTexture),yt(xt,I),I.mipmaps.length>0)for(let _t=0;_t<I.mipmaps.length;_t++)Mt(ot.__webglFramebuffer[_t],G,I,n.COLOR_ATTACHMENT0,xt,_t);else Mt(ot.__webglFramebuffer,G,I,n.COLOR_ATTACHMENT0,xt,0);C(I)?b(xt):I.mipmaps.length>0&&n.texParameteri(xt,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}G.depthBuffer&&qt(G)}function K(G){let I=G.textures;for(let ot=0,Ct=I.length;ot<Ct;ot++){let bt=I[ot];if(C(bt)&&bt.mipmapsAutoUpdate===!0){let Dt=T(G),Nt=i.get(bt).__webglTexture;e.bindTexture(Dt,Nt),b(Dt),e.unbindTexture()}}}let Me=[];function ae(G){if(G.samples>0){if(Lt(G)===!1){let I=G.textures,ot=G.width,Ct=G.height,bt=n.COLOR_BUFFER_BIT,Dt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(G),xt=I.length>1;if(xt)for(let It=0;It<I.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let It=0;It<I.length;It++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(bt|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(bt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[It]);let Z=i.get(I[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Z,0)}n.blitFramebuffer(0,0,ot,Ct,0,0,ot,Ct,bt,n.NEAREST),l===!0&&(Me.length=0,Me.push(n.COLOR_ATTACHMENT0+It),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&Me.push(Dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let It=0;It<I.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[It]);let Z=i.get(I[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,Z,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&l){let I=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Ae(G){return Math.min(s.maxSamples,G.samples)}function Lt(G){let I=i.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Fe(G){let I=o.render.frame;h.get(G)!==I&&(h.set(G,I),G.update())}function te(G,I){let ot=G.colorSpace,Ct=G.format,bt=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ot!==mo&&ot!==di&&(ye.getTransfer(ot)===De?(Ct!==ui||bt!==Nn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",ot)),I}function ee(G){return typeof HTMLImageElement!="undefined"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame!="undefined"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=z,this.getTextureUnits=O,this.setTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=J,this.setTexture3D=st,this.setTextureCube=ht,this.rebindTextures=Vt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Lt,this.dispose=M}function S1(n,t){function e(i,s=di){let r,o=ye.getTransfer(s);if(i===Nn)return n.UNSIGNED_BYTE;if(i===Ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jh)return n.BYTE;if(i===Kh)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===Bl)return n.INT;if(i===ci)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===qn)return n.HALF_FLOAT;if(i===eu)return n.ALPHA;if(i===nu)return n.RGB;if(i===ui)return n.RGBA;if(i===Gi)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===iu)return n.RED;if(i===Hl)return n.RED_INTEGER;if(i===vs)return n.RG;if(i===Gl)return n.RG_INTEGER;if(i===Vl)return n.RGBA_INTEGER;if(i===Xo||i===Yo||i===Zo||i===Jo)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wl||i===$l||i===ql||i===Xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yl||i===Zl||i===Jl||i===jl||i===Kl||i===jo||i===Ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yl||i===Zl)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jl)return r.COMPRESSED_R11_EAC;if(i===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===jo)return r.COMPRESSED_RG11_EAC;if(i===Ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ec)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ic)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pc||i===mc||i===gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===pc)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xc||i===_c||i===Ko||i===vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Dn({vertexShader:w1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Ee(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends oi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding!="undefined",m=new Iu,g={},y=e.getContextAttributes(),C=null,b=null,T=[],S=[],_=new Et,E=null,N=null,P=new gn;P.viewport=new ze;let D=new gn;D.viewport=new ze;let B=[P,D],w=new Ll,v=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let X=T[H];return X===void 0&&(X=new Sr,T[H]=X),X.getTargetRaySpace()},this.getControllerGrip=function(H){let X=T[H];return X===void 0&&(X=new Sr,T[H]=X),X.getGripSpace()},this.getHand=function(H){let X=T[H];return X===void 0&&(X=new Sr,T[H]=X),X.getHandSpace()};function A(H){let X=S.indexOf(H.inputSource);if(X===-1)return;let J=T[X];J!==void 0&&(J.update(H.inputSource,H.frame,c||o),J.dispatchEvent({type:H.type,data:H.inputSource}))}function R(){s.removeEventListener("select",A),s.removeEventListener("selectstart",A),s.removeEventListener("selectend",A),s.removeEventListener("squeeze",A),s.removeEventListener("squeezestart",A),s.removeEventListener("squeezeend",A),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",F);for(let H=0;H<T.length;H++){let X=S[H];X!==null&&(S[H]=null,T[H].disconnect(X))}v=null,M=null,m.reset();for(let H in g)delete g[H];if(t.setRenderTarget(C),f=null,d=null,u=null,s=null,b=null,q.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),N!==null){let H=N.camera;H.fov=N.fov,H.zoom=N.zoom,H.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",A),s.addEventListener("selectstart",A),s.addEventListener("selectend",A),s.addEventListener("squeeze",A),s.addEventListener("squeezestart",A),s.addEventListener("squeezeend",A),s.addEventListener("end",R),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,st=null,ht=null;y.depth&&(ht=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=y.stencil?Zi:Gi,st=y.stencil?Hs:ci);let nt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Cn(d.textureWidth,d.textureHeight,{format:ui,type:Nn,depthTexture:new $i(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Cn(f.framebufferWidth,f.framebufferHeight,{format:ui,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(H){for(let X=0;X<H.removed.length;X++){let J=H.removed[X],st=S.indexOf(J);st>=0&&(S[st]=null,T[st].disconnect(J))}for(let X=0;X<H.added.length;X++){let J=H.added[X],st=S.indexOf(J);if(st===-1){for(let nt=0;nt<T.length;nt++)if(nt>=S.length){S.push(J),st=nt;break}else if(S[nt]===null){S[nt]=J,st=nt;break}if(st===-1)break}let ht=T[st];ht&&ht.connect(J)}}function U(H,X){X===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(X.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let X=H.near,J=H.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(J=m.depthFar)),w.near=D.near=P.near=X,w.far=D.far=P.far=J,(v!==w.near||M!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),v=w.near,M=w.far),w.layers.mask=H.layers.mask|6,P.layers.mask=w.layers.mask&-5,D.layers.mask=w.layers.mask&-3;let st=H.parent,ht=w.cameras;U(w,st);for(let nt=0;nt<ht.length;nt++)U(ht[nt],st);w.projectionMatrix.copy(P.projectionMatrix),w.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&H.isPerspectiveCamera&&(N={camera:H,fov:H.fov,zoom:H.zoom}),z(H,w,st)};function z(H,X,J){J===null?H.matrix.copy(X.matrixWorld):(H.matrix.copy(J.matrixWorld),H.matrix.invert(),H.matrix.multiply(X.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(X.projectionMatrix),H.projectionMatrixInverse.copy(X.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=yr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(w)},this.getCameraTexture=function(H){return g[H]};let O=null;function k(H,X){if(h=X.getViewerPose(c||o),p=X,h!==null){let J=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let st=!1;J.length!==w.cameras.length&&(w.cameras.length=0,st=!0);for(let wt=0;wt<J.length;wt++){let yt=J[wt],ut=null;if(f!==null)ut=f.getViewport(yt);else{let rt=u.getViewSubImage(d,yt);ut=rt.viewport,wt===0&&(t.setRenderTargetTextures(b,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(b))}let $=B[wt];$===void 0&&($=new gn,$.layers.enable(wt),$.viewport=new ze,B[wt]=$),$.matrix.fromArray(yt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(yt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(ut.x,ut.y,ut.width,ut.height),wt===0&&(w.matrix.copy($.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),st===!0&&w.cameras.push($)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let wt=u.getDepthInformation(J[0]);wt&&wt.isValid&&wt.texture&&m.init(wt,s.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let wt=0;wt<J.length;wt++){let yt=J[wt].camera;if(yt){let ut=g[yt];ut||(ut=new wo,g[yt]=ut);let $=u.getCameraImage(yt);ut.sourceTexture=$}}}}for(let J=0;J<T.length;J++){let st=S[J],ht=T[J];st!==null&&ht!==void 0&&ht.update(st,X,c||o)}O&&O(H,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),p=null}let q=new xp;q.setAnimationLoop(k),this.setAnimationLoop=function(H){O=H},this.dispose=function(){}}},T1=new Re,Ap=new he;Ap.set(-1,0,0,0,1,0,0,0,1);function A1(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,pu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,C,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,C):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),C=y.envMap,b=y.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(T1.makeRotationFromEuler(b)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ap),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,C){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=C*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function R1(n,t,e,i){let s={},r={};function o(y,C){let b=C.program;i.uniformBlockBinding(y,b,s[y.id])}function a(y,C){let b=s[y.id];b===void 0&&(p(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let T=C.program;i.updateUBOMapping(y,T);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let C=n.createBuffer(),b=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(y){let C=s[y.id],b=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let S=0,_=b.length;S<_;S++){let E=b[S];if(Array.isArray(E))for(let N=0,P=E.length;N<P;N++)h(E[N],S,N,T);else h(E,S,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,C,b,T){if(d(y,C,b,T)===!0){let S=y.__offset,_=y.value;if(Array.isArray(_)){let E=0;for(let N=0;N<_.length;N++){let P=_[N],D=x(P,!0);u(P,y.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function u(y,C,b){typeof y=="number"||typeof y=="boolean"?C[b]=y:y.isMatrix3?(C[b]=y.elements[0],C[b+1]=y.elements[1],C[b+2]=y.elements[2],C[b+3]=0,C[b+4]=y.elements[3],C[b+5]=y.elements[4],C[b+6]=y.elements[5],C[b+7]=0,C[b+8]=y.elements[6],C[b+9]=y.elements[7],C[b+10]=y.elements[8],C[b+11]=0):ArrayBuffer.isView(y)?C.set(y.subarray(0,C.length-b),b):y.toArray(C,b)}function d(y,C,b,T){let S=y.value,_=C+"_"+b;if(Array.isArray(S)){T[_]===void 0&&(T[_]=[]);let E=T[_],N=!1;for(let P=0;P<S.length;P++)f(S[P],E,P)===!0&&(N=!0);return N}return f(S,T,_)}function f(y,C,b){if(C[b]===void 0)return typeof y=="number"||typeof y=="boolean"?C[b]=y:ArrayBuffer.isView(y)?C[b]=y.slice():C[b]=y.clone(),!0;{let T=C[b];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return C[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let C=y.uniforms,b=0,T=16;for(let _=0,E=C.length;_<E;_++){let N=Array.isArray(C[_])?C[_]:[C[_]];for(let P=0,D=N.length;P<D;P++){let B=N[P],w=Array.isArray(B.value)?B.value:[B.value],v=Array.isArray(C[_])||Array.isArray(B.value),M=b;for(let R=0,F=w.length;R<F;R++){let U=w[R],z=x(U,v),O=b%T,k=O%z.boundary,q=O+k;b+=k,q!==0&&T-q<z.storage&&(b+=T-q),R===0&&(M=b),b+=z.storage}let A=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new A((b-M)/Float32Array.BYTES_PER_ELEMENT),B.__offset=M}}let S=b%T;return S>0&&(b+=T-S),y.__size=b,y.__cache={},this}function x(y,C){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):se("WebGLRenderer: Unsupported uniform value type.",y),C===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let C=y.target;C.removeEventListener("dispose",m),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var C1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function P1(){return Ti===null&&(Ti=new al(C1,16,16,vs,qn),Ti.name="DFG_LUT",Ti.minFilter=Rn,Ti.magFilter=Rn,Ti.wrapS=bi,Ti.wrapT=bi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var wc=class{constructor(t={}){let{canvas:e=Bf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Nn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Vl,Gl,Hl]),g=new Set([Nn,ci,kr,Hs,Ol,zl]),y=new Uint32Array(4),C=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},T=null,S=null,_=[],E=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,B=null,w=null,v=null,M=null;this._outputColorSpace=je;let A=0,R=0,F=null,U=-1,z=null,O=new ze,k=new ze,q=null,H=new ne(0),X=0,J=e.width,st=e.height,ht=1,nt=null,dt=null,wt=new ze(0,0,J,st),yt=new ze(0,0,J,st),ut=!1,$=new us,rt=new ll,it=!1,Tt=!1,Mt=new Re,Ht=new V,Ut=new ze,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function re(){return F===null?ht:1}let K=i;function Me(L,et){return e.getContext(L,et)}let ae,Ae,Lt,Fe,te,ee,G,I,ot,Ct,bt,Dt,Nt,xt,_t,It,Z,vt,gt,W,j,at,ft;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Nl}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",St,!1),K===null){let et="webgl2";if(K=Me(et,L),K===null)throw Me(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(L){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),le("WebGLRenderer: "+L.message),L}function Rt(){ae=new Hv(K),ae.init(),j=new S1(K,ae),Ae=new Pv(K,ae,t,j),Lt=new b1(K,ae),Ae.reversedDepthBuffer&&d&&Lt.buffers.depth.setReversed(!0),w=K.createFramebuffer(),v=K.createFramebuffer(),M=K.createFramebuffer(),Fe=new Wv(K),te=new a1,ee=new M1(K,ae,Lt,te,Ae,j,Fe),G=new zv(P),I=new qg(K),at=new Rv(K,I),ot=new Gv(K,I,Fe,at),Ct=new qv(K,ot,I,at,Fe),vt=new $v(K,Ae,ee),_t=new Iv(te),bt=new o1(P,G,ae,Ae,at,_t),Dt=new A1(P,te),Nt=new c1,xt=new m1(ae),Z=new Av(P,G,Lt,Ct,p,l),It=new y1(P,Ct,Ae),ft=new R1(K,Fe,Ae,Lt),gt=new Cv(K,ae,Fe),W=new Vv(K,ae,Fe),Fe.programs=bt.programs,P.capabilities=Ae,P.extensions=ae,P.properties=te,P.renderLists=Nt,P.shadowMap=It,P.state=Lt,P.info=Fe}x!==Nn&&(N=new Yv(x,e.width,e.height,a,s,r));let mt=new Lu(P,K);this.xr=mt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let L=ae.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ae.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(L){L!==void 0&&(ht=L,this.setSize(J,st,!1))},this.getSize=function(L){return L.set(J,st)},this.setSize=function(L,et,pt=!0){if(mt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}J=L,st=et,e.width=Math.floor(L*ht),e.height=Math.floor(et*ht),pt===!0&&(e.style.width=L+"px",e.style.height=et+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,L,et)},this.getDrawingBufferSize=function(L){return L.set(J*ht,st*ht).floor()},this.setDrawingBufferSize=function(L,et,pt){J=L,st=et,ht=pt,e.width=Math.floor(L*pt),e.height=Math.floor(et*pt),this.setViewport(0,0,L,et)},this.setEffects=function(L){if(x===Nn){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let et=0;et<L.length;et++)if(L[et].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(O)},this.getViewport=function(L){return L.copy(wt)},this.setViewport=function(L,et,pt,lt){L.isVector4?wt.set(L.x,L.y,L.z,L.w):wt.set(L,et,pt,lt),Lt.viewport(O.copy(wt).multiplyScalar(re()).round())},this.getScissor=function(L){return L.copy(yt)},this.setScissor=function(L,et,pt,lt){L.isVector4?yt.set(L.x,L.y,L.z,L.w):yt.set(L,et,pt,lt),Lt.scissor(k.copy(yt).multiplyScalar(re()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(L){Lt.setScissorTest(ut=L)},this.setOpaqueSort=function(L){nt=L},this.setTransparentSort=function(L){dt=L},this.getClearColor=function(L){return L.copy(Z.getClearColor())},this.setClearColor=function(){Z.setClearColor(...arguments)},this.getClearAlpha=function(){return Z.getClearAlpha()},this.setClearAlpha=function(){Z.setClearAlpha(...arguments)},this.clear=function(L=!0,et=!0,pt=!0){let lt=0;if(L){let ct=!1;if(F!==null){let Ot=F.texture.format;ct=m.has(Ot)}if(ct){let Ot=F.texture.type,Yt=g.has(Ot),Bt=Z.getClearColor(),Wt=Z.getClearAlpha(),jt=Bt.r,fe=Bt.g,_e=Bt.b;Yt?(y[0]=jt,y[1]=fe,y[2]=_e,y[3]=Wt,K.clearBufferuiv(K.COLOR,0,y)):(C[0]=jt,C[1]=fe,C[2]=_e,C[3]=Wt,K.clearBufferiv(K.COLOR,0,C))}else lt|=K.COLOR_BUFFER_BIT}et&&(lt|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(lt|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&K.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),B=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Z.dispose(),Nt.dispose(),xt.dispose(),ee.dispose(),te.dispose(),G.dispose(),Ct.dispose(),ot.dispose(),at.dispose(),ft.dispose(),bt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Ce),mt.removeEventListener("sessionend",ke),Qe.stop()};function Ft(L){L.preventDefault(),xo("WebGLRenderer: Context Lost."),D=!0}function kt(){xo("WebGLRenderer: Context Restored."),D=!1;let L=Fe.autoReset,et=It.enabled,pt=It.autoUpdate,lt=It.needsUpdate,ct=It.type;Rt(),Fe.autoReset=L,It.enabled=et,It.autoUpdate=pt,It.needsUpdate=lt,It.type=ct}function St(L){le("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Gt(L){let et=L.target;et.removeEventListener("dispose",Gt),Qt(et)}function Qt(L){me(L),te.remove(L)}function me(L){let et=te.get(L).programs;et!==void 0&&(et.forEach(function(pt){bt.releaseProgram(pt)}),L.isShaderMaterial&&bt.releaseShaderCache(L))}this.renderBufferDirect=function(L,et,pt,lt,ct,Ot){et===null&&(et=qt);let Yt=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,Bt=g0(L,et,pt,lt,ct);Lt.setMaterial(lt,Yt);let Wt=pt.index,jt=1;if(lt.wireframe===!0){if(Wt=ot.getWireframeAttribute(pt),Wt===void 0)return;jt=2}let fe=pt.drawRange,_e=pt.attributes.position,Zt=fe.start*jt,ve=(fe.start+fe.count)*jt;Ot!==null&&(Zt=Math.max(Zt,Ot.start*jt),ve=Math.min(ve,(Ot.start+Ot.count)*jt)),Wt!==null?(Zt=Math.max(Zt,0),ve=Math.min(ve,Wt.count)):_e!=null&&(Zt=Math.max(Zt,0),ve=Math.min(ve,_e.count));let tn=ve-Zt;if(tn<0||tn===1/0)return;at.setup(ct,lt,Bt,pt,Wt);let Ge,Oe=gt;if(Wt!==null&&(Ge=I.get(Wt),Oe=W,Oe.setIndex(Ge)),ct.isMesh)lt.wireframe===!0?(Lt.setLineWidth(lt.wireframeLinewidth*re()),Oe.setMode(K.LINES)):Oe.setMode(K.TRIANGLES);else if(ct.isLine){let yn=lt.linewidth;yn===void 0&&(yn=1),Lt.setLineWidth(yn*re()),ct.isLineSegments?Oe.setMode(K.LINES):ct.isLineLoop?Oe.setMode(K.LINE_LOOP):Oe.setMode(K.LINE_STRIP)}else ct.isPoints?Oe.setMode(K.POINTS):ct.isSprite&&Oe.setMode(K.TRIANGLES);if(ct.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Oe.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let yn=ct._multiDrawStarts,Jt=ct._multiDrawCounts,Tn=ct._multiDrawCount,Pe=Wt?I.get(Wt).bytesPerElement:1,Ts=te.get(lt).currentProgram.getUniforms();for(let bn=0;bn<Tn;bn++)Ts.setValue(K,"_gl_DrawID",bn),Oe.render(yn[bn]/Pe,Jt[bn])}else if(ct.isInstancedMesh)Oe.renderInstances(Zt,tn,ct.count);else if(pt.isInstancedBufferGeometry){let yn=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Jt=Math.min(pt.instanceCount,yn);Oe.renderInstances(Zt,tn,Jt)}else Oe.render(Zt,tn)};function Be(L,et,pt,lt){B!==null&&L.isNodeMaterial&&B.setObject(lt,L),it===!0&&_t.setState(L,pt,!1),L.transparent===!0&&L.side===Pn&&L.forceSinglePass===!1?(L.side=xn,L.needsUpdate=!0,Kr(L,et,lt),L.side=wi,L.needsUpdate=!0,Kr(L,et,lt),L.side=Pn):Kr(L,et,lt)}this.compile=function(L,et,pt=null){pt===null&&(pt=L),B!==null&&B.renderStart(L,et,pt),S=xt.get(pt),S.init(et),E.push(S),pt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(et.layers)&&(S.pushLight(ct),ct.castShadow&&S.pushShadow(ct))}),L!==pt&&L.traverseVisible(function(ct){ct.isLight&&ct.layers.test(et.layers)&&(S.pushLight(ct),ct.castShadow&&S.pushShadow(ct))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),Tt=this.localClippingEnabled,it=_t.init(this.clippingPlanes,Tt),it===!0&&_t.setGlobalState(this.clippingPlanes,et),B!==null&&It.render(S.state.shadowsArray,pt,et);let lt=new Set;return L.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let Ot=ct.material;if(Ot)if(Array.isArray(Ot))for(let Yt=0;Yt<Ot.length;Yt++){let Bt=Ot[Yt];Be(Bt,pt,et,ct),lt.add(Bt)}else Be(Ot,pt,et,ct),lt.add(Ot)}),S=E.pop(),B!==null&&B.renderEnd(),lt},this.compileAsync=function(L,et,pt=null){let lt=this.compile(L,et,pt);return new Promise(ct=>{function Ot(){if(lt.forEach(function(Yt){let Wt=te.get(Yt).currentProgram;(Wt===void 0||Wt.isReady())&&lt.delete(Yt)}),lt.size===0){ct(L);return}setTimeout(Ot,10)}ae.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let qe=null;function He(L){qe&&qe(L)}function Ce(){Qe.stop()}function ke(){Qe.start()}let Qe=new xp;Qe.setAnimationLoop(He),typeof self!="undefined"&&Qe.setContext(self),this.setAnimationLoop=function(L){qe=L,mt.setAnimationLoop(L),L===null?Qe.stop():Qe.start()},mt.addEventListener("sessionstart",Ce),mt.addEventListener("sessionend",ke),this.render=function(L,et){if(et!==void 0&&et.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(L,et);let pt=mt.enabled===!0&&mt.isPresenting===!0,lt=N!==null&&(F===null||pt)&&N.begin(P,F);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(et),et=mt.getCamera()),L.isScene===!0&&L.onBeforeRender(P,L,et,F),S=xt.get(L,E.length),S.init(et),S.state.textureUnits=ee.getTextureUnits(),E.push(S),Mt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?rt.setFromArrayCamera(et):$.setFromProjectionMatrix(Mt,Kn,et.reversedDepth),Tt=this.localClippingEnabled,it=_t.init(this.clippingPlanes,Tt),T=Nt.get(L,_.length),T.init(),_.push(T),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Yt=P.xr.getDepthSensingMesh();Yt!==null&&Ln(Yt,et,-1/0,P.sortObjects)}Ln(L,et,0,P.sortObjects),T.finish(),B!==null&&B.updateLights(S.state.lightsArray),P.sortObjects===!0&&T.sort(nt,dt),Vt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Vt&&Z.addToRenderList(T,L),this.info.autoReset===!0&&this.info.reset(),it===!0&&_t.beginShadows();let ct=S.state.shadowsArray;if(It.render(ct,L,et),it===!0&&_t.endShadows(),(lt&&N.hasRenderPass())===!1){let Yt=T.opaque,Bt=T.transmissive;if(S.setupLights(),et.isArrayCamera){let Wt=et.cameras;if(Bt.length>0)for(let jt=0,fe=Wt.length;jt<fe;jt++){let _e=Wt[jt];Js(Yt,Bt,L,_e)}Vt&&Z.render(L);for(let jt=0,fe=Wt.length;jt<fe;jt++){let _e=Wt[jt];vi(T,L,_e,_e.viewport)}}else Bt.length>0&&Js(Yt,Bt,L,et),Vt&&Z.render(L),vi(T,L,et)}F!==null&&R===0&&(ee.updateMultisampleRenderTarget(F),ee.updateRenderTargetMipmap(F)),lt&&N.end(P),L.isScene===!0&&L.onAfterRender(P,L,et),at.resetDefaultState(),U=-1,z=null,E.pop(),E.length>0?(S=E[E.length-1],ee.setTextureUnits(S.state.textureUnits),it===!0&&_t.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,B!==null&&B.renderEnd()};function Ln(L,et,pt,lt){if(L.visible===!1)return;if(L.layers.test(et.layers)){if(L.isGroup)pt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(et);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){let Yt=et.isArrayCamera?rt:$;if(!L.frustumCulled||L.intersectsFrustum(Yt)){lt&&Ut.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Mt);let Bt=Ct.update(L),Wt=L.material;Wt.visible&&T.push(L,Bt,Wt,pt,Ut.z,null,et)}}else if(L.isMesh||L.isLine||L.isPoints){let Yt=et.isArrayCamera?rt:$;if(!L.frustumCulled||L.intersectsFrustum(Yt)){let Bt=Ct.update(L),Wt=L.material;if(lt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ut.copy(L.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Ut.copy(Bt.boundingSphere.center)),Ut.applyMatrix4(L.matrixWorld).applyMatrix4(Mt)),Array.isArray(Wt)){let jt=Bt.groups;for(let fe=0,_e=jt.length;fe<_e;fe++){let Zt=jt[fe],ve=Wt[Zt.materialIndex];ve&&ve.visible&&T.push(L,Bt,ve,pt,Ut.z,Zt,et)}}else Wt.visible&&T.push(L,Bt,Wt,pt,Ut.z,null,et)}}}let Ot=L.children;for(let Yt=0,Bt=Ot.length;Yt<Bt;Yt++)Ln(Ot[Yt],et,pt,lt)}function vi(L,et,pt,lt){let{opaque:ct,transmissive:Ot,transparent:Yt}=L;S.setupLightsView(pt),it===!0&&_t.setGlobalState(P.clippingPlanes,pt),lt&&Lt.viewport(O.copy(lt)),ct.length>0&&Jn(ct,et,pt),Ot.length>0&&Jn(Ot,et,pt),Yt.length>0&&Jn(Yt,et,pt),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Js(L,et,pt,lt){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[lt.id]===void 0){let Zt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[lt.id]=new Cn(1,1,{generateMipmaps:!0,type:Zt?qn:Nn,minFilter:Yi,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Ot=S.state.transmissionRenderTarget[lt.id],Yt=lt.viewport||O;Ot.setSize(Yt.z*P.transmissionResolutionScale,Yt.w*P.transmissionResolutionScale);let Bt=P.getRenderTarget(),Wt=P.getActiveCubeFace(),jt=P.getActiveMipmapLevel();P.setRenderTarget(Ot),P.getClearColor(H),X=P.getClearAlpha(),X<1&&P.setClearColor(16777215,.5),P.clear(),Vt&&Z.render(pt);let fe=P.toneMapping;P.toneMapping=Ei;let _e=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),S.setupLightsView(lt),it===!0&&_t.setGlobalState(P.clippingPlanes,lt),Jn(L,pt,lt),ee.updateMultisampleRenderTarget(Ot),ee.updateRenderTargetMipmap(Ot),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ve=0,tn=et.length;ve<tn;ve++){let Ge=et[ve],{object:Oe,geometry:yn,material:Jt,group:Tn}=Ge;if(Jt.side===Pn&&Oe.layers.test(lt.layers)){let Pe=Jt.side;Jt.side=xn,Jt.needsUpdate=!0,fd(Oe,pt,lt,yn,Jt,Tn),Jt.side=Pe,Jt.needsUpdate=!0,Zt=!0}}Zt===!0&&(ee.updateMultisampleRenderTarget(Ot),ee.updateRenderTargetMipmap(Ot))}P.setRenderTarget(Bt,Wt,jt),P.setClearColor(H,X),_e!==void 0&&(lt.viewport=_e),P.toneMapping=fe}function Jn(L,et,pt){let lt=et.isScene===!0?et.overrideMaterial:null;for(let ct=0,Ot=L.length;ct<Ot;ct++){let Yt=L[ct],{object:Bt,geometry:Wt,group:jt}=Yt,fe=Yt.material;fe.allowOverride===!0&&lt!==null&&(fe=lt),Bt.layers.test(pt.layers)&&fd(Bt,et,pt,Wt,fe,jt)}}function fd(L,et,pt,lt,ct,Ot){B!==null&&ct.isNodeMaterial&&B.setObject(L,ct),L.onBeforeRender(P,et,pt,lt,ct,Ot),L.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ct.onBeforeRender(P,et,pt,lt,L,Ot),ct.transparent===!0&&ct.side===Pn&&ct.forceSinglePass===!1?(ct.side=xn,ct.needsUpdate=!0,P.renderBufferDirect(pt,et,lt,ct,L,Ot),ct.side=wi,ct.needsUpdate=!0,P.renderBufferDirect(pt,et,lt,ct,L,Ot),ct.side=Pn):P.renderBufferDirect(pt,et,lt,ct,L,Ot),L.onAfterRender(P,et,pt,lt,ct,Ot)}function pd(L){let et=0;for(let pt of L)pt.texture!==null&&et++;return et}function Kr(L,et,pt){et.isScene!==!0&&(et=qt);let lt=te.get(L),ct=S.state.lights,Ot=S.state.shadowsArray,Yt=ct.state.version,Bt=bt.getParameters(L,ct.state,Ot,et,pt,S.state.lightProbeGridArray),Wt=bt.getProgramCacheKey(Bt),jt=lt.programs;lt.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?et.environment:null,lt.fog=et.fog;let fe=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;lt.envMap=G.get(L.envMap||lt.environment,fe),lt.envMapRotation=lt.environment!==null&&L.envMap===null?et.environmentRotation:L.envMapRotation,jt===void 0&&(L.addEventListener("dispose",Gt),jt=new Map,lt.programs=jt,lt.programVariants=new Map);let _e=jt.get(Wt);if(_e!==void 0){if(lt.currentProgram===_e&&lt.lightsStateVersion===Yt)return gd(L,Bt),_e}else Bt.uniforms=bt.getUniforms(L),B!==null&&L.isNodeMaterial&&B.build(L,pt,Bt),L.onBeforeCompile(Bt,P),_e=bt.acquireProgram(Bt,Wt),jt.set(Wt,_e),lt.uniforms=Bt.uniforms;let Zt=lt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Zt.clippingPlanes=_t.uniform),gd(L,Bt),lt.needsLights=_0(L),lt.lightsStateVersion=Yt,lt.needsLights&&(Zt.ambientLightColor.value=ct.state.ambient,Zt.lightProbe.value=ct.state.probe,Zt.sunLights.value=ct.state.sun,Zt.sunLightShadows.value=ct.state.sunShadow,Zt.directionalLights.value=ct.state.directional,Zt.directionalLightShadows.value=ct.state.directionalShadow,Zt.spotLights.value=ct.state.spot,Zt.spotLightShadows.value=ct.state.spotShadow,Zt.rectAreaLights.value=ct.state.rectArea,Zt.ltc_1.value=ct.state.rectAreaLTC1,Zt.ltc_2.value=ct.state.rectAreaLTC2,Zt.pointLights.value=ct.state.point,Zt.pointLightShadows.value=ct.state.pointShadow,Zt.hemisphereLights.value=ct.state.hemi,Zt.sunShadowMatrix.value=ct.state.sunShadowMatrix,Zt.sunShadowCascade.value=ct.state.sunShadowCascade,Zt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Zt.spotLightMatrix.value=ct.state.spotLightMatrix,Zt.spotLightMap.value=ct.state.spotLightMap,Zt.pointShadowMatrix.value=ct.state.pointShadowMatrix),lt.numLightProbeGrids=pd(S.state.lightProbeGridArray),lt.currentProgram=_e,lt.uniformsList=null,_e}function m0(L,et,pt,lt,ct){let Ot=te.get(L),Yt=Ot.currentProgram.id+","+lt+","+ct,Bt=Ot.programVariants.get(Yt);return Bt===void 0?(Bt=Kr(L,et,pt),Ot.programVariants.set(Yt,Bt)):(Ot.currentProgram=Bt,Ot.uniformsList=null,Ot.outputColorSpace=lt,Ot.toneMapping=ct),Bt}function md(L){if(L.uniformsList===null){let et=L.currentProgram.getUniforms();L.uniformsList=Br.seqWithValue(et.seq,L.uniforms)}return L.uniformsList}function gd(L,et){let pt=te.get(L);pt.outputColorSpace=et.outputColorSpace,pt.batching=et.batching,pt.batchingColor=et.batchingColor,pt.instancing=et.instancing,pt.instancingColor=et.instancingColor,pt.instancingMorph=et.instancingMorph,pt.skinning=et.skinning,pt.morphTargets=et.morphTargets,pt.morphNormals=et.morphNormals,pt.morphColors=et.morphColors,pt.morphTargetsCount=et.morphTargetsCount,pt.numClippingPlanes=et.numClippingPlanes,pt.numIntersection=et.numClipIntersection,pt.vertexAlphas=et.vertexAlphas,pt.vertexTangents=et.vertexTangents,pt.toneMapping=et.toneMapping}function g0(L,et,pt,lt,ct){et.isScene!==!0&&(et=qt),ee.resetTextureUnits();let Ot=et.fog,Yt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?et.environment:null,Bt=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ye.workingColorSpace,Wt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,jt=G.get(lt.envMap||Yt,Wt),fe=lt.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,_e=!!pt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Zt=!!pt.morphAttributes.position,ve=!!pt.morphAttributes.normal,tn=!!pt.morphAttributes.color,Ge=Ei;lt.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ge=P.toneMapping);let Oe=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,yn=Oe!==void 0?Oe.length:0,Jt=te.get(lt),Tn=S.state.lights;if(it===!0&&(Tt===!0||L!==z)){let Ye=L===z&&lt.id===U;_t.setState(lt,L,Ye)}let Pe=!1,Ts=!1;lt.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==Tn.state.version||ct.isBatchedMesh&&Jt.batching===!1||!ct.isBatchedMesh&&Jt.batching===!0||ct.isBatchedMesh&&Jt.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&Jt.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&Jt.instancing===!1||!ct.isInstancedMesh&&Jt.instancing===!0||ct.isSkinnedMesh&&Jt.skinning===!1||!ct.isSkinnedMesh&&Jt.skinning===!0||ct.isInstancedMesh&&Jt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Jt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Jt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Jt.instancingMorph===!1&&ct.morphTexture!==null||Jt.envMap!==jt||lt.fog===!0&&Jt.fog!==Ot||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==_t.numPlanes||Jt.numIntersection!==_t.numIntersection)||Jt.vertexAlphas!==fe||Jt.vertexTangents!==_e||Jt.morphTargets!==Zt||Jt.morphNormals!==ve||Jt.morphColors!==tn||Jt.morphTargetsCount!==yn||Jt.numLightProbeGrids!==pd(S.state.lightProbeGridArray)?Pe=!0:(Jt.outputColorSpace!==Bt||Jt.toneMapping!==Ge)&&(Ts=!0):(Pe=!0,Jt.__version=lt.version);let bn=Jt.currentProgram;(Pe===!0||Ts===!0)&&(bn=Ts===!0?m0(lt,et,ct,Bt,Ge):Kr(lt,et,ct),B&&lt.isNodeMaterial&&B.onUpdateProgram(lt,bn,Jt));let _a=!1,ss=!1,As=!1,Se=bn.getUniforms(),pn=Jt.uniforms;if(Lt.useProgram(bn.program)&&(_a=!0,ss=!0,As=!0),lt.id!==U&&(U=lt.id,ss=!0),_a||z!==L){Lt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Se.setValue(K,"projectionMatrix",L.projectionMatrix),Se.setValue(K,"viewMatrix",L.matrixWorldInverse);let ln=Se.map.cameraPosition;ln!==void 0&&ln.setValue(K,Ht.setFromMatrixPosition(L.matrixWorld)),Ae.logarithmicDepthBuffer&&Se.setValue(K,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Se.setValue(K,"isOrthographic",L.isOrthographicCamera===!0),z!==L&&(z=L,ss=!0,As=!0)}if(Jt.needsLights&&(Tn.state.sunShadowMap.length>0&&Se.setValue(K,"sunShadowMap",Tn.state.sunShadowMap,ee),Tn.state.directionalShadowMap.length>0&&Se.setValue(K,"directionalShadowMap",Tn.state.directionalShadowMap,ee),Tn.state.spotShadowMap.length>0&&Se.setValue(K,"spotShadowMap",Tn.state.spotShadowMap,ee),Tn.state.pointShadowMap.length>0&&Se.setValue(K,"pointShadowMap",Tn.state.pointShadowMap,ee)),ct.isSkinnedMesh){Se.setOptional(K,ct,"bindMatrix"),Se.setOptional(K,ct,"bindMatrixInverse");let Ye=ct.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Se.setValue(K,"boneTexture",Ye.boneTexture,ee))}ct.isBatchedMesh&&(Se.setOptional(K,ct,"batchingTexture"),Se.setValue(K,"batchingTexture",ct._matricesTexture,ee),Se.setOptional(K,ct,"batchingIdTexture"),Se.setValue(K,"batchingIdTexture",ct._indirectTexture,ee),Se.setOptional(K,ct,"batchingColorTexture"),ct._colorsTexture!==null&&Se.setValue(K,"batchingColorTexture",ct._colorsTexture,ee));let ni=pt.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&vt.update(ct,pt,bn),(ss||Jt.receiveShadow!==ct.receiveShadow)&&(Jt.receiveShadow=ct.receiveShadow,Se.setValue(K,"receiveShadow",ct.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&et.environment!==null&&(pn.envMapIntensity.value=et.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=P1()),ss){if(Se.setValue(K,"toneMappingExposure",P.toneMappingExposure),Jt.needsLights&&x0(pn,As),Ot&&lt.fog===!0&&Dt.refreshFogUniforms(pn,Ot),Dt.refreshMaterialUniforms(pn,lt,ht,st,S.state.transmissionRenderTarget[L.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Ye=b,ln=0;for(let Di of S.state.lightProbeGridArray)Di.texture!==null&&(Ye.textures[ln]=Di.texture,Ye.min[ln]=Di.boundingBox.min,Ye.max[ln]=Di.boundingBox.max,Ye.resolution[ln]=Di.resolution,ln++);for(let Di in Ye)Ye[Di].length=ln;pn.probesSH.value=Ye.textures,pn.probesMin.value=Ye.min,pn.probesMax.value=Ye.max,pn.probesResolution.value=Ye.resolution}Br.upload(K,md(Jt),pn,ee)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Br.upload(K,md(Jt),pn,ee),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Se.setValue(K,"center",ct.center),Se.setValue(K,"modelViewMatrix",ct.modelViewMatrix),Se.setValue(K,"normalMatrix",ct.normalMatrix),Se.setValue(K,"modelMatrix",ct.matrixWorld),lt.uniformsGroups!==void 0){let Ye=lt.uniformsGroups;for(let ln=0,Di=Ye.length;ln<Di;ln++){let _d=Ye[ln];ft.update(_d,bn),ft.bind(_d,bn)}}return bn}function x0(L,et){L.ambientLightColor.needsUpdate=et,L.lightProbe.needsUpdate=et,L.sunLights.needsUpdate=et,L.sunLightShadows.needsUpdate=et,L.directionalLights.needsUpdate=et,L.directionalLightShadows.needsUpdate=et,L.pointLights.needsUpdate=et,L.pointLightShadows.needsUpdate=et,L.spotLights.needsUpdate=et,L.spotLightShadows.needsUpdate=et,L.rectAreaLights.needsUpdate=et,L.hemisphereLights.needsUpdate=et}function _0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(L,et,pt){let lt=te.get(L);lt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),te.get(L.texture).__webglTexture=et,te.get(L.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:pt,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,et){let pt=te.get(L);pt.__webglFramebuffer=et,pt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(L,et=0,pt=0){F=L,A=et,R=pt;let lt=null,ct=!1,Ot=!1;if(L){let Bt=te.get(L);if(Bt.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(K.FRAMEBUFFER,Bt.__webglFramebuffer),O.copy(L.viewport),k.copy(L.scissor),q=L.scissorTest,Lt.viewport(O),Lt.scissor(k),Lt.setScissorTest(q),U=-1;return}else if(Bt.__webglFramebuffer===void 0)ee.setupRenderTarget(L);else if(Bt.__hasExternalTextures)ee.rebindTextures(L,te.get(L.texture).__webglTexture,te.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let fe=L.depthTexture;if(Bt.__boundDepthTexture!==fe){if(fe!==null&&te.has(fe)&&(L.width!==fe.image.width||L.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(L)}}let Wt=L.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ot=!0);let jt=te.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(jt[et])?lt=jt[et][pt]:lt=jt[et],ct=!0):L.samples>0&&ee.useMultisampledRTT(L)===!1?lt=te.get(L).__webglMultisampledFramebuffer:Array.isArray(jt)?lt=jt[pt]:lt=jt,O.copy(L.viewport),k.copy(L.scissor),q=L.scissorTest}else O.copy(wt).multiplyScalar(ht).floor(),k.copy(yt).multiplyScalar(ht).floor(),q=ut;if(pt!==0&&(lt=w),Lt.bindFramebuffer(K.FRAMEBUFFER,lt)&&Lt.drawBuffers(L,lt),Lt.viewport(O),Lt.scissor(k),Lt.setScissorTest(q),ct){let Bt=te.get(L.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+et,Bt.__webglTexture,pt)}else if(Ot){let Bt=et;for(let Wt=0;Wt<L.textures.length;Wt++){let jt=te.get(L.textures[Wt]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Wt,jt.__webglTexture,pt,Bt)}}else if(L!==null&&pt!==0){let Bt=te.get(L.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Bt.__webglTexture,pt)}U=-1};function xd(L){let et=te.get(L);return(et.__readFormat!==L.format||et.__readType!==L.type)&&(et.__readFormat=L.format,et.__readType=L.type,et.__formatReadable=Ae.textureFormatReadable(L.format),et.__typeReadable=Ae.textureTypeReadable(L.type)),et}this.readRenderTargetPixels=function(L,et,pt,lt,ct,Ot,Yt,Bt=0){if(!(L&&L.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt],Array.isArray(Wt)&&(Wt=Wt[0])),Wt){Lt.bindFramebuffer(K.FRAMEBUFFER,Wt);try{let jt=L.textures[Bt],fe=jt.format,_e=jt.type;L.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Bt);let Zt=xd(jt);if(Zt.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=L.width-lt&&pt>=0&&pt<=L.height-ct&&K.readPixels(et,pt,lt,ct,j.convert(fe),j.convert(_e),Ot)}finally{let jt=F!==null?te.get(F).__webglFramebuffer:null;Lt.bindFramebuffer(K.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(L,et,pt,lt,ct,Ot,Yt,Bt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt],Array.isArray(Wt)&&(Wt=Wt[0])),Wt)if(et>=0&&et<=L.width-lt&&pt>=0&&pt<=L.height-ct){Lt.bindFramebuffer(K.FRAMEBUFFER,Wt);let jt=L.textures[Bt],fe=jt.format,_e=jt.type;L.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Bt);let Zt=xd(jt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,ve),K.bufferData(K.PIXEL_PACK_BUFFER,Ot.byteLength,K.STREAM_READ),K.readPixels(et,pt,lt,ct,j.convert(fe),j.convert(_e),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let tn=F!==null?te.get(F).__webglFramebuffer:null;Lt.bindFramebuffer(K.FRAMEBUFFER,tn);let Ge=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await zf(K,Ge,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,ve),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Ot),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(ve),K.deleteSync(Ge),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,et=null,pt=0){let lt=Math.pow(2,-pt),ct=Math.floor(L.image.width*lt),Ot=Math.floor(L.image.height*lt),Yt=et!==null?et.x:0,Bt=et!==null?et.y:0;ee.setTexture2D(L,0),K.copyTexSubImage2D(K.TEXTURE_2D,pt,0,0,Yt,Bt,ct,Ot),Lt.unbindTexture()},this.copyTextureToTexture=function(L,et,pt=null,lt=null,ct=0,Ot=0){let Yt,Bt,Wt,jt,fe,_e,Zt,ve,tn,Ge=L.isCompressedTexture?L.mipmaps[Ot]:L.image;if(pt!==null)Yt=pt.max.x-pt.min.x,Bt=pt.max.y-pt.min.y,Wt=pt.isBox3?pt.max.z-pt.min.z:1,jt=pt.min.x,fe=pt.min.y,_e=pt.isBox3?pt.min.z:0;else{let Se=Math.pow(2,-ct);Yt=Math.floor(Ge.width*Se),Bt=Math.floor(Ge.height*Se),L.isDataArrayTexture?Wt=Ge.depth:L.isData3DTexture?Wt=Math.floor(Ge.depth*Se):Wt=1,jt=0,fe=0,_e=0}lt!==null?(Zt=lt.x,ve=lt.y,tn=lt.z):(Zt=0,ve=0,tn=0);let Oe=j.convert(et.format),yn=j.convert(et.type),Jt;et.isData3DTexture?(ee.setTexture3D(et,0),Jt=K.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(ee.setTexture2DArray(et,0),Jt=K.TEXTURE_2D_ARRAY):(ee.setTexture2D(et,0),Jt=K.TEXTURE_2D),Lt.activeTexture(K.TEXTURE0),Lt.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,et.flipY),Lt.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),Lt.pixelStorei(K.UNPACK_ALIGNMENT,et.unpackAlignment);let Tn=Lt.getParameter(K.UNPACK_ROW_LENGTH),Pe=Lt.getParameter(K.UNPACK_IMAGE_HEIGHT),Ts=Lt.getParameter(K.UNPACK_SKIP_PIXELS),bn=Lt.getParameter(K.UNPACK_SKIP_ROWS),_a=Lt.getParameter(K.UNPACK_SKIP_IMAGES);Lt.pixelStorei(K.UNPACK_ROW_LENGTH,Ge.width),Lt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ge.height),Lt.pixelStorei(K.UNPACK_SKIP_PIXELS,jt),Lt.pixelStorei(K.UNPACK_SKIP_ROWS,fe),Lt.pixelStorei(K.UNPACK_SKIP_IMAGES,_e);let ss=L.isDataArrayTexture||L.isData3DTexture,As=et.isDataArrayTexture||et.isData3DTexture;if(L.isDepthTexture){let Se=te.get(L),pn=te.get(et),ni=te.get(Se.__renderTarget),Ye=te.get(pn.__renderTarget);Lt.bindFramebuffer(K.READ_FRAMEBUFFER,ni.__webglFramebuffer),Lt.bindFramebuffer(K.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let ln=0;ln<Wt;ln++)ss&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,te.get(L).__webglTexture,ct,_e+ln),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,te.get(et).__webglTexture,Ot,tn+ln)),K.blitFramebuffer(jt,fe,jt+Yt,fe+Bt,Zt,ve,Zt+Yt,ve+Bt,K.DEPTH_BUFFER_BIT,K.NEAREST);Lt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(ct!==0||L.isRenderTargetTexture||te.has(L)){let Se=te.get(L),pn=te.get(et);Lt.bindFramebuffer(K.READ_FRAMEBUFFER,v),Lt.bindFramebuffer(K.DRAW_FRAMEBUFFER,M);for(let ni=0;ni<Wt;ni++)ss?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Se.__webglTexture,ct,_e+ni):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Se.__webglTexture,ct),As?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,pn.__webglTexture,Ot,tn+ni):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,pn.__webglTexture,Ot),ct!==0?K.blitFramebuffer(jt,fe,jt+Yt,fe+Bt,Zt,ve,Zt+Yt,ve+Bt,K.COLOR_BUFFER_BIT,K.NEAREST):As?K.copyTexSubImage3D(Jt,Ot,Zt,ve,tn+ni,jt,fe,Yt,Bt):K.copyTexSubImage2D(Jt,Ot,Zt,ve,jt,fe,Yt,Bt);Lt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else As?L.isDataTexture||L.isData3DTexture?K.texSubImage3D(Jt,Ot,Zt,ve,tn,Yt,Bt,Wt,Oe,yn,Ge.data):et.isCompressedArrayTexture?K.compressedTexSubImage3D(Jt,Ot,Zt,ve,tn,Yt,Bt,Wt,Oe,Ge.data):K.texSubImage3D(Jt,Ot,Zt,ve,tn,Yt,Bt,Wt,Oe,yn,Ge):L.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Ot,Zt,ve,Yt,Bt,Oe,yn,Ge.data):L.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Ot,Zt,ve,Ge.width,Ge.height,Oe,Ge.data):K.texSubImage2D(K.TEXTURE_2D,Ot,Zt,ve,Yt,Bt,Oe,yn,Ge);Lt.pixelStorei(K.UNPACK_ROW_LENGTH,Tn),Lt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Pe),Lt.pixelStorei(K.UNPACK_SKIP_PIXELS,Ts),Lt.pixelStorei(K.UNPACK_SKIP_ROWS,bn),Lt.pixelStorei(K.UNPACK_SKIP_IMAGES,_a),Ot===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&K.generateMipmap(Jt),Lt.unbindTexture()},this.initRenderTarget=function(L){te.get(L).__webglFramebuffer===void 0&&ee.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ee.setTextureCube(L,0):L.isData3DTexture?ee.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ee.setTexture2DArray(L,0):ee.setTexture2D(L,0),Lt.unbindTexture()},this.resetState=function(){A=0,R=0,F=null,Lt.reset(),at.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var on={none:{en:"Empty",ko:"\uBE44\uC6C0",w:0,kw:0,crew:0,len:0,h:0},gun127:{en:"Main gun, 127 mm class",ko:"\uC8FC\uD3EC 127 mm\uAE09",w:38,kw:60,crew:4,len:9,h:2,kind:"gun",cal:127},gun76:{en:"Gun, 76 mm class",ko:"\uD568\uD3EC 76 mm\uAE09",w:8,kw:30,crew:3,len:6,h:1.6,kind:"gun",cal:76},gun57:{en:"Gun, 57 mm class",ko:"\uD568\uD3EC 57 mm\uAE09",w:7,kw:25,crew:2,len:5,h:1.4,kind:"gun",cal:57},gun40:{en:"Gun, 40 mm class",ko:"\uD568\uD3EC 40 mm\uAE09",w:3.5,kw:12,crew:2,len:4,h:1.1,kind:"gun",cal:40},rws30:{en:"Remote weapon station, 30 mm",ko:"\uC6D0\uACA9 \uBB34\uC7A5, 30 mm",w:1.5,kw:6,crew:1,len:2.5,h:.8,kind:"rws"},rws12:{en:"Remote weapon station, 12.7 mm",ko:"\uC6D0\uACA9 \uBB34\uC7A5, 12.7 mm",w:.4,kw:2,crew:0,len:1.5,h:.5,kind:"rws",small:!0},ciws:{en:"Close-in weapon system",ko:"\uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30",w:6,kw:40,crew:1,len:4,h:1.6,kind:"ciws"},ram:{en:"Short-range SAM launcher",ko:"\uB2E8\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C \uBC1C\uC0AC\uB300",w:6,kw:20,crew:1,len:4,h:1.5,kind:"sam"},vls16:{en:"Vertical launcher, 16 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 16\uC140",w:45,kw:40,crew:2,len:6,h:-1.5,kind:"vls",cells:16},vls32:{en:"Vertical launcher, 32 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 32\uC140",w:90,kw:70,crew:3,len:10,h:-1.5,kind:"vls",cells:32},vls64:{en:"Vertical launcher, 64 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 64\uC140",w:180,kw:120,crew:4,len:18,h:-1.5,kind:"vls",cells:64},vls48:{en:"Vertical launcher, 48 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 48\uC140",w:135,kw:95,crew:3,len:14,h:-1.5,kind:"vls",cells:48},vls80:{en:"Vertical launcher, 80 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 80\uC140",w:225,kw:150,crew:5,len:22,h:-1.5,kind:"vls",cells:80},ssm4:{en:"Anti-ship missiles, 4 canisters",ko:"\uB300\uD568 \uBBF8\uC0AC\uC77C 4\uBC1C",w:7,kw:8,crew:0,len:6,h:1.2,kind:"ssm",n:4},ssm8:{en:"Anti-ship missiles, 8 canisters",ko:"\uB300\uD568 \uBBF8\uC0AC\uC77C 8\uBC1C",w:14,kw:12,crew:1,len:7,h:1.2,kind:"ssm",n:8},radar2d:{en:"Rotating search radar",ko:"\uD68C\uC804\uC2DD \uD0D0\uC0C9 \uB808\uC774\uB354",w:4,kw:60,crew:2,len:0,h:1.2,kind:"radar"},aesa:{en:"Fixed 4-face AESA radar",ko:"\uACE0\uC815\uC2DD 4\uBA74 AESA \uB808\uC774\uB354",w:28,kw:650,crew:6,len:0,h:2.5,kind:"aesa"},spy:{en:"4 radar faces on the deckhouse + tripod mast",ko:"\uC0C1\uBD80\uAD6C\uC870 4\uBA74 \uB808\uC774\uB354 + \uC0BC\uAC01 \uB9C8\uC2A4\uD2B8",w:60,kw:900,crew:12,len:0,h:1.5,kind:"spy"},navrad:{en:"Navigation radar only",ko:"\uD56D\uD574 \uB808\uC774\uB354\uB9CC",w:.4,kw:4,crew:0,len:0,h:.6,kind:"nav",small:!0},eoir:{en:"Electro-optical director",ko:"\uC804\uC790\uAD11\uD559 \uCD94\uC801 \uC7A5\uBE44",w:.6,kw:3,crew:1,len:1.5,h:.6,kind:"eoir",small:!0},sonarH:{en:"Hull-mounted sonar",ko:"\uC120\uCCB4 \uACE0\uC815 \uC18C\uB098",w:22,kw:110,crew:3,len:0,h:0,kind:"sonar"},sonarT:{en:"Towed array sonar",ko:"\uC608\uC778 \uC18C\uB098",w:26,kw:90,crew:3,len:6,h:.8,kind:"towed"},sonarHT:{en:"Hull + towed sonar",ko:"\uC120\uCCB4 + \uC608\uC778 \uC18C\uB098",w:48,kw:200,crew:5,len:6,h:.5,kind:"sonarboth"},heli:{en:"Helicopter deck + hangar",ko:"\uD5EC\uAE30 \uAC11\uD310 + \uACA9\uB0A9\uACE0",w:130,kw:80,crew:18,len:34,h:3,kind:"heli"},helideck:{en:"Helicopter deck only",ko:"\uD5EC\uAE30 \uAC11\uD310\uB9CC",w:40,kw:20,crew:4,len:20,h:.5,kind:"helideck"},uav:{en:"UAV deck + small hangar",ko:"\uBB34\uC778\uAE30 \uAC11\uD310 + \uC18C\uD615 \uACA9\uB0A9\uACE0",w:25,kw:25,crew:4,len:14,h:1.8,kind:"uav"},rhib:{en:"Boats (RHIB) \xD72",ko:"\uACE0\uC18D \uB2E8\uC815 \xD72",w:7,kw:10,crew:0,len:9,h:2,kind:"rhib"},tt3:{en:"Torpedo tubes \xD72 triple",ko:"\uC5B4\uB8B0 \uBC1C\uC0AC\uAD00 3\uC5F0\uC7A5 \xD72",w:5,kw:6,crew:1,len:3,h:.8,kind:"tt"},decoy:{en:"Decoy launchers \xD74",ko:"\uAE30\uB9CC\uCCB4 \uBC1C\uC0AC\uB300 \xD74",w:2,kw:3,crew:0,len:2,h:.5,kind:"decoy"},bay:{en:"Mission bay (2 containers)",ko:"\uC784\uBB34 \uBAA8\uB4C8 \uACF5\uAC04 (\uCEE8\uD14C\uC774\uB108 2\uAC1C)",w:40,kw:50,crew:4,len:14,h:1.3,kind:"bay"}},ys=[{id:"A",en:"Fore deck (A)",ko:"\uC55E\uAC11\uD310 (A)",opts:["none","gun127","gun76","gun57","gun40","rws30","rws12","ram","vls16","vls32"]},{id:"B",en:"Raised deck before bridge (B)",ko:"\uD568\uAD50 \uC55E \uC0C1\uAC11\uD310 (B)",opts:["none","vls16","vls32","vls48","vls64","ciws","ram","gun40","rws30","ssm4","ssm8"]},{id:"BR",en:"Bridge roof",ko:"\uD568\uAD50 \uC9C0\uBD95",opts:["none","eoir","ciws","rws30","rws12"]},{id:"M",en:"Mast",ko:"\uB9C8\uC2A4\uD2B8",opts:["navrad","radar2d","aesa","spy"]},{id:"M1",en:"Midships, forward",ko:"\uC911\uC559\uBD80 \uC55E",opts:["none","ssm4","ssm8","vls16","vls32","ciws","ram","bay"]},{id:"M2",en:"Midships, aft",ko:"\uC911\uC559\uBD80 \uB4A4",opts:["none","ssm4","ssm8","vls16","vls32","vls64","vls80","ram","bay"]},{id:"SD",en:"Ship sides",ko:"\uC120\uCE21",opts:["none","rhib","tt3","decoy"],multi:!0},{id:"H",en:"Hangar roof",ko:"\uACA9\uB0A9\uACE0 \uC9C0\uBD95",opts:["none","ciws","ram","gun40","rws30"]},{id:"AF",en:"Aft deck",ko:"\uB4B7\uAC11\uD310",opts:["none","heli","helideck","uav","bay","gun76","gun57","rws30","vls16"]},{id:"SN",en:"Sonar",ko:"\uC18C\uB098",opts:["none","sonarH","sonarT","sonarHT"]}],Hr={codad:{en:"Diesel (CODAD)",ko:"\uB514\uC824 (CODAD)",tPerMW:14,sfc:205,eta:.62},codag:{en:"Diesel + gas turbine (CODAG)",ko:"\uB514\uC824 + \uAC00\uC2A4\uD130\uBE48 (CODAG)",tPerMW:9,sfc:215,eta:.62},cogag:{en:"Gas turbines (COGAG)",ko:"\uAC00\uC2A4\uD130\uBE48 (COGAG)",tPerMW:7,sfc:260,eta:.62},iep:{en:"Integrated electric",ko:"\uD1B5\uD569 \uC804\uAE30 \uCD94\uC9C4",tPerMW:13,sfc:210,eta:.6},jet:{en:"Diesel + waterjets",ko:"\uB514\uC824 + \uC6CC\uD130\uC81C\uD2B8",tPerMW:10,sfc:210,eta:.62},steam:{en:"Steam turbines (oil-fired)",ko:"\uC99D\uAE30 \uD130\uBE48 (\uC911\uC720)",tPerMW:22,sfc:330,eta:.62},nuclear:{en:"Nuclear steam turbines",ko:"\uC6D0\uC790\uB825 \uC99D\uAE30 \uD130\uBE48",tPerMW:55,sfc:0,eta:.62}},Rp={mono:{en:"Monohull",ko:"\uB2E8\uB3D9\uC120"},cat:{en:"Catamaran",ko:"\uC30D\uB3D9\uC120"},tri:{en:"Trimaran",ko:"\uC0BC\uB3D9\uC120"}},Du={haze:{en:"Haze grey",ko:"\uD5E4\uC774\uC988 \uADF8\uB808\uC774",hull:"#8e979f",deck:"#5b636b"},dark:{en:"Dark grey",ko:"\uB2E4\uD06C \uADF8\uB808\uC774",hull:"#5f676e",deck:"#3d4349"},blue:{en:"Blue grey",ko:"\uBE14\uB8E8 \uADF8\uB808\uC774",hull:"#71808f",deck:"#4a5561"},light:{en:"Light grey",ko:"\uB77C\uC774\uD2B8 \uADF8\uB808\uC774",hull:"#b5bcc2",deck:"#6b737a"},black:{en:"Stealth black",ko:"\uC2A4\uD154\uC2A4 \uBE14\uB799",hull:"#2f3439",deck:"#25292d"}},$s={usv:{en:"Unmanned surface vessel",ko:"\uBB34\uC778 \uC218\uC0C1\uC815",hull:"mono",L:16,B:4.4,D:2.3,vmax:35,vcr:15,range:600,prop:"jet",crewless:!0,paint:"dark",eq:{A:"rws12",BR:"eoir",M:"navrad",SD:[]}},patrol:{en:"Coastal patrol boat",ko:"\uC5F0\uC548 \uACBD\uBE44\uC815",hull:"mono",L:45,B:8,D:4.6,vmax:30,vcr:15,range:1500,prop:"jet",paint:"haze",eq:{A:"gun40",BR:"eoir",M:"radar2d",M2:"rws12",SD:["rhib"]}},corvette:{en:"Corvette",ko:"\uCD08\uACC4\uD568",hull:"mono",L:90,B:12,D:7.4,vmax:28,vcr:15,range:4e3,prop:"codad",paint:"haze",eq:{A:"gun76",B:"ram",BR:"eoir",M:"radar2d",M1:"ssm8",SD:["rhib","tt3","decoy"],AF:"uav",SN:"sonarH"}},frigate:{en:"Frigate",ko:"\uD638\uC704\uD568",hull:"mono",L:130,B:16,D:10,vmax:28,vcr:16,range:4500,prop:"codag",paint:"haze",eq:{A:"gun127",B:"vls16",BR:"eoir",M:"aesa",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}},destroyer:{en:"Destroyer",ko:"\uAD6C\uCD95\uD568",hull:"mono",L:165,B:20,D:12.5,vmax:30,vcr:18,range:6e3,prop:"cogag",paint:"blue",eq:{A:"gun127",B:"vls64",BR:"ciws",M:"aesa",M1:"ssm8",M2:"vls32",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}},trimaran:{en:"Littoral trimaran",ko:"\uC5F0\uC548 \uC804\uD22C \uC0BC\uB3D9\uC120",hull:"tri",L:120,B:30,D:9,vmax:40,vcr:18,range:3500,prop:"jet",paint:"light",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"bay",H:"ram",AF:"heli",SD:["rhib","decoy"]}},cat:{en:"Fast attack catamaran",ko:"\uACE0\uC18D \uC30D\uB3D9 \uBBF8\uC0AC\uC77C\uC815",hull:"cat",L:40,B:12,D:4.5,vmax:38,vcr:18,range:1200,prop:"jet",paint:"black",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"ssm4",SD:["decoy"]}}};var _n=[.1,.22,.36,.5,.64,.78,.9],Rc=_n.length,Qn=(n,t,e)=>Math.max(t,Math.min(e,n)),I1=.42,L1=.96,ti={Cp:[.52,.74],Cm:[.62,.94],lcb:[-6,2],cwp:[0,.86],wT:[.3,.98],tT:[0,.6],iE:[0,30],rake:[0,2.5],sheer:[0,.5],flare:[0,.6],fore:[.04,.3],bump:[-.7,1.5]};function Vr(n,t){let e={Cp:.62,Cm:.8,lcb:-2,cwp:0,iE:0,wT:.72,tT:.22,rake:.9,sheer:.16,flare:.22,fore:.12};return t<50&&(e={...e,Cp:.66,Cm:.76,lcb:-4,wT:.84,tT:.42,rake:.7,sheer:.12,flare:.15,fore:.16}),n==="cat"&&(e={...e,Cp:.64,Cm:.74,lcb:-3,wT:.7,tT:.36}),n==="tri"&&(e={...e,Cp:.6,Cm:.76,lcb:-2.5,wT:.62,tT:.28,rake:.4}),e.sac=new Array(Rc).fill(0),e.wl=new Array(Rc).fill(0),e.lock=!0,e}function Ip(n){let t=[[.18,.54],[.25,.56],[.3,.59],[.35,.615],[.4,.635],[.45,.645],[.5,.65],[.8,.65]],e=t[t.length-1][1];for(let s=1;s<t.length;s++)if(n<=t[s][0]){let[r,o]=t[s-1],[a,l]=t[s];e=o+(l-o)*Qn((n-r)/(a-r),0,1);break}let i=Qn(-(n-.2)*12,-5,.5);return{Cp:Math.round(e*1e3)/1e3,lcb:Math.round(i*10)/10}}var D1=1;function N1(n,t,e,i,s,r,o){let a=i*s*n*t*e,l=n*(1-i+.06*i*o/(4*i-1)),c=Math.exp(-Math.pow(n/t,.80856)*Math.pow(1-r,.30484)*Math.pow(Math.max(.01,1-i-.0225*o),.6367)*Math.pow(l/t,.34574)*Math.pow(100*a/(n*n*n),.16302));return Qn(1+89*c,4,30)}var F1=n=>Qn((n-.62)*2.2,0,.26),ia=(n,t)=>n<=0?1:n>=1?0:Math.pow(Math.cos(Math.PI/2*n),2*t),U1=.14;function sa(n){return!n||!n.some(t=>t)?null:t=>{let e=0;for(let i=0;i<Rc;i++)if(n[i]){let s=(t-_n[i])/U1;e+=n[i]*Math.exp(-s*s)}return e*(1-Math.exp(-((t/.07)**2)))}}var Ac=.03,k1=n=>n<=1-Ac?n:n>=1+Ac?1:n-(n-(1-Ac))**2/(4*Ac),B1=(n,t,e)=>(n>e-.03&&(n=n>=e+.03?e:n-(n-(e-.03))**2/(4*.03)),n<t+.03&&(n=n<=t-.03?t:n+(t+.03-n)**2/(4*.03)),n),Gr=.5,Cc=.8,Lp=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Cp=(n,t)=>1-Math.pow(1-n,t/(1-t)),Pp=(n,t)=>{if(t>=.5){let e=(t-.5)*6;return e*n*(2-n)+(1-e)*n}return Math.pow(n,1/t-1)},O1=n=>n>=.5?1-(n-.5)*6:1/n-1;function Nu(n,t){if(n<=0)return 0;if(n>=1)return 1;if(t>=Cc)return Cp(n,t);if(t<=Gr)return Pp(n,t);let e=Lp((t-Gr)/(Cc-Gr));return e*Cp(n,t)+(1-e)*Pp(n,t)}function z1(n){if(n>=Cc)return 0;let t=O1(n);return n<=Gr?t:(1-Lp((n-Gr)/(Cc-Gr)))*t}function H1(n){let t=n.F,e=n.L,i=n.D,s=Qn(n.Td,.05*i,.95*i),r=t.sheer,o=t.rake,a=i*(1+r),l=Math.max(.6*e,e-o*(a-s)),c=l,h=t.Cm,u=F1(t.Cp),d=.5-u/2,f=.5+u/2,p=Math.min(.5,u+.1),x=.5-p/2,m=.5+p/2,g=t.wT,y=t.tT,C=Qn(y*g,0,.9),b=t.sac||[],T=t.wl||[],S=1-o*s/c,_=Math.min(1-t.fore,S-.02),E=_-2*S+1,N=2*(S-_),P=nt=>{if(nt<=_)return 1;if(nt>=1)return 0;let dt;return Math.abs(E)<1e-9?dt=(nt-_)/N:dt=(-N+Math.sqrt(Math.max(0,N*N-4*E*(_-nt))))/(2*E),1-dt*dt},D=null,B=null,w=(nt,dt,wt)=>nt>=d&&nt<=f?1:nt>f?ia((nt-f)/(1-f),dt):C+(1-C)*ia((d-nt)/d,wt),v=t.iE>0?t.iE:N1(c,n.b,s,t.Cp,h,t.cwp>0?t.cwp:.74,t.lcb),M=Qn(Math.tan(v*Math.PI/180)*(1-m)*c/(n.b/2*(Math.PI/2)),0,1),A=(nt,dt,wt)=>{if(nt>=x&&nt<=m)return 1;if(nt>m){let yt=(nt-m)/(1-m);return(1-M)*ia(yt,Math.max(.5,dt))+M*ia(yt,.5)}return g+(1-g)*ia((x-nt)/x,wt)};function R(nt,dt){let wt=Math.max(0,A(nt,dt.qf,dt.qa)*(B?1+B(nt):1)/(dt.nW||1)),yt=Math.max(0,w(nt,dt.pf,dt.pa)*(D?1+D(nt):1)/(dt.nA||1));if(wt<1e-5||yt<1e-6)return{a:0,w:wt,t:nt>.5?P(nt):0,sg:.5};let ut;if(nt<=.5?ut=k1(yt/wt):ut=P(nt),ut<1e-5)return{a:0,w:wt,t:ut,sg:.5};let $=B1(yt*h/(wt*ut),I1,L1);return{a:$*wt*ut/h,w:wt,t:ut,sg:$}}let F=160;function U(nt){let dt=0,wt=0,yt=0;for(let ut=0;ut<=F;ut++){let $=ut/F,rt=ut===0||ut===F?1:ut%2?4:2,it=R($,nt);dt+=rt*it.a,wt+=rt*it.a*$,yt+=rt*it.w}return dt/=3*F,wt/=3*F,yt/=3*F,{Cp:dt,lcb:(wt/Math.max(1e-9,dt)-.5)*100,Cwp:yt}}let z={Cp:t.Cp,lcb:t.lcb,Cwp:t.cwp>0?t.cwp:null},O=nt=>{if(nt.nA=1,nt.nW=1,!D&&!B)return nt;let dt=0,wt=0;for(let yt=0;yt<=120;yt++){let ut=yt/120;D&&(dt=Math.max(dt,w(ut,nt.pf,nt.pa)*(1+D(ut)))),B&&(wt=Math.max(wt,A(ut,nt.qf,nt.qa)*(1+B(ut))))}return nt.nA=Math.max(1,dt),nt.nW=Math.max(1,wt),nt},k=nt=>{let dt={pf:nt?nt.pf:1,pa:nt?nt.pa:1,k:nt?nt.k:.6};dt.qf=dt.k*dt.pf,dt.qa=dt.k*dt.pa;let wt=(ut,$,rt)=>{let it=O({pf:ut,pa:$,k:rt,qf:rt*ut,qa:rt*$});return Object.assign(it,U(it))},yt=()=>{if(z.Cwp==null){dt.k=D1;return}let ut=Math.log(.05),$=Math.log(4);for(let rt=0;rt<28;rt++){let it=(ut+$)/2;wt(dt.pf,dt.pa,Math.exp(it)).Cwp>z.Cwp?ut=it:$=it}dt.k=Math.exp((ut+$)/2)};for(let ut=0;ut<5;ut++){yt();let $=[Math.log(dt.pf),Math.log(dt.pa)];for(let rt=0;rt<12;rt++){let it=wt(Math.exp($[0]),Math.exp($[1]),dt.k),Tt=[it.Cp-z.Cp,(it.lcb-z.lcb)/100];if(Math.abs(Tt[0])<2e-5&&Math.abs(Tt[1])<2e-5)break;let Mt=.001,Ht=wt(Math.exp($[0]+Mt),Math.exp($[1]),dt.k),Ut=wt(Math.exp($[0]),Math.exp($[1]+Mt),dt.k),qt=[[(Ht.Cp-it.Cp)/Mt,(Ut.Cp-it.Cp)/Mt],[(Ht.lcb-it.lcb)/100/Mt,(Ut.lcb-it.lcb)/100/Mt]],Vt=qt[0][0]*qt[1][1]-qt[0][1]*qt[1][0];if(Math.abs(Vt)<1e-12)break;let re=(qt[1][1]*Tt[0]-qt[0][1]*Tt[1])/Vt,K=(-qt[1][0]*Tt[0]+qt[0][0]*Tt[1])/Vt,Me=Math.max(Math.abs(re),Math.abs(K));Me>.6&&(re*=.6/Me,K*=.6/Me),$=[Qn($[0]-re,Math.log(.25),Math.log(6)),Qn($[1]-K,Math.log(.25),Math.log(6))]}dt.pf=Math.exp($[0]),dt.pa=Math.exp($[1])}return yt(),dt.qf=dt.k*dt.pf,dt.qa=dt.k*dt.pa,O(dt)},q=k(),H=b.some(nt=>nt),X=T.some(nt=>nt),J=null,st=null;if(H||X)if(t.lock===!1)D=H?sa(b):null,B=X?sa(T):null,q=O(q);else{let nt=(ut,$)=>{let rt=ut.some(it=>it)?sa(ut):null;return it=>{let Tt=Math.sin(2*Math.PI*it);return(rt?rt(it):0)+$[0]*Tt*Tt+($[1]||0)*Tt*Math.abs(Tt)}},dt=(ut,$,rt)=>{let it=new Array(ut).fill(0);for(let Tt=0;Tt<10;Tt++){$(it);let Mt=rt();if(Mt.every(Vt=>Math.abs(Vt)<1e-6))break;let Ht=Mt.map(()=>new Array(ut).fill(0)),Ut=.01;for(let Vt=0;Vt<ut;Vt++){let re=it.slice();re[Vt]+=Ut,$(re),rt().forEach((K,Me)=>{Ht[Me][Vt]=(K-Mt[Me])/Ut})}let qt;if(ut===1)qt=[Mt[0]/(Ht[0][0]||1e-12)];else{let Vt=Ht[0][0]*Ht[1][1]-Ht[0][1]*Ht[1][0]||1e-12;qt=[(Ht[1][1]*Mt[0]-Ht[0][1]*Mt[1])/Vt,(-Ht[1][0]*Mt[0]+Ht[0][0]*Mt[1])/Vt]}for(let Vt=0;Vt<ut;Vt++)it[Vt]=Qn(it[Vt]-qt[Vt],-.8,.8)}return $(it),it},wt=H?b:new Array(Rc).fill(0);X&&(z.Cwp!=null?st=dt(1,ut=>{B=nt(T,ut),q=O(q)},()=>[U(q).Cwp-z.Cwp]):(B=sa(T),q=O(q))),D=H?sa(b):null,J=dt(2,ut=>{D=nt(wt,ut),q=O(q)},()=>{let ut=U(q);return[ut.Cp-z.Cp,(ut.lcb-z.lcb)/100]});let yt=U(q);(Math.abs(yt.Cp-z.Cp)>2e-5||Math.abs(yt.lcb-z.lcb)>.002||z.Cwp!=null&&Math.abs(yt.Cwp-z.Cwp)>2e-5)&&(q=k(q))}let ht=U(q);return{iE:v,beta:M,L:e,D:i,Td:s,xs:l,Lwl:c,Cm:h,rake:o,sheer:r,Dbow:a,uff:_,uc:S,aT:C,wT:g,tT:y,S:q,got:ht,tgt:z,compA:J,compW:st,station:nt=>R(nt,q),tF:P,flare:t.flare}}function Pc(n){let t=Object.assign({x0:0,y0:0,z0:0},n),e=H1({L:t.L,b:t.b,D:t.D,Td:t.Td,F:t.F}),i=t.L,s=t.D,r=t.b/2,o=e.Td,a=e.xs,l=e.rake,c=Qn(1-1.2*e.flare,.25,1),h=321,u=i/(h-1),d=new Float64Array(h),f=new Float64Array(h),p=new Float64Array(h),x=new Float64Array(h),m=new Float64Array(h),g=D=>e.station(D).w,y=(D,B,w)=>(D+B+Math.sqrt((D-B)*(D-B)+w*w))/2;for(let D=0;D<h;D++){let B=D*u;if(B<=a){let A=e.station(B/a);f[D]=r*A.w,d[D]=o*(1-A.t),p[D]=A.sg}else f[D]=0,d[D]=l>1e-6?o+(B-a)/l:1e9,p[D]=.5;let w=B/i,v=r*Math.pow(Math.max(0,g(Math.min(1,w*1))),c),M=.02*r*Math.min(1,5*(1-Math.max(v,f[D])/r))+1e-9;x[D]=Math.min(r,y(v,f[D],M)),m[D]=s*(1+e.sheer*Math.pow(Math.max(0,(w-.5)/.5),2))}let C=(D,B)=>{let w=Qn(B/u,0,h-1),v=Math.min(h-2,Math.floor(w)),M=w-v;return D[v]+(D[v+1]-D[v])*M},b=D=>s*(1+e.sheer*Math.pow(Math.max(0,(D-.5)/.5),2)),T=D=>{if(D>=o)return Math.min(i,a+l*(D-o));let B=Math.sqrt(Math.max(0,D/o));return a*((1-B)*(1-B)*e.uff+2*B*(1-B)*e.uc+B*B)};function S(D,B){if(D<0||D>i)return 0;let w=C(d,D);if(B<w)return 0;let v=C(m,D);if(B>v+1e-9||D>a&&D>T(B)+1e-9)return 0;let M=C(f,D);if(B<=o){if(M<=0)return 0;let J=o-w;return J<=1e-9?M:M*Nu((B-w)/J,C(p,D))}let A=Math.max(o,w),R=C(x,D),F=v-A;if(F<=1e-9)return M;let U=o-w,z=B-A,O=M>0&&U>1e-9?M*z1(C(p,D))/U:0,k=1.2*Math.max(0,R-M)/F,q=.15*k+1e-6;O=(O+k-Math.sqrt((O-k)*(O-k)+q*q))/2;let H=z/F,X=1-H;return M+(R-M)*H*H+O*F*H*X*X*X*X}let _=D=>Math.min(C(d,D*i),b(D)),E=Math.atan(r*g(.98)/(.02*a))*180/Math.PI,N={iEset:e.iE,beta:e.beta,Td:o,Lwl:a,xs:a,target:e.tgt,got:e.got,Cm:e.Cm,iE:E,aT:e.aT,solver:e.S,uff:e.uff};return Object.assign(t,{hb:S,deckH:b,keel:_,stemX:T,lwlAt:D=>{let B=0;if(D<C(d,0)){let w=0,v=a*.5;for(let M=0;M<30;M++){let A=(w+v)/2;C(d,A)>D?w=A:v=A}B=v}return[B,T(D)]},form:N,curves:{station:e.station,xs:a}})}var qs=[0,.15,.3,.45,.6,.75,.9],G1=["rake","cut","sheer","flare","qAft","qMid","qFwd"];function V1(n,t){let e=n.length,i=[],s=new Array(e);for(let r=0;r<e-1;r++)i.push((t[r+1]-t[r])/(n[r+1]-n[r]));s[0]=i[0],s[e-1]=i[e-2];for(let r=1;r<e-1;r++)s[r]=i[r-1]*i[r]<=0?0:(i[r-1]+i[r])/2;for(let r=0;r<e-1;r++){if(i[r]===0){s[r]=s[r+1]=0;continue}let o=s[r]/i[r],a=s[r+1]/i[r],l=o*o+a*a;if(l>9){let c=3/Math.sqrt(l);s[r]=c*o*i[r],s[r+1]=c*a*i[r]}}return r=>{if(r<=n[0])return t[0];if(r>=n[e-1])return t[e-1];let o=0;for(;r>n[o+1];)o++;let a=n[o+1]-n[o],l=(r-n[o])/a,c=l*l,h=c*l;return(2*h-3*c+1)*t[o]+(h-2*c+l)*a*s[o]+(-2*h+3*c)*t[o+1]+(h-c)*a*s[o+1]}}function W1(n){return qs.map(t=>t<.4?n+(1-n)*Math.sin(Math.PI/2*(t/.4)):t<.56?1:Math.pow(Math.cos(Math.PI/2*((t-.56)/.44)),.95))}function ji(n){let t=Object.assign({x0:0,y0:0,z0:0,tw:.78,rake:.9,sheer:.16,flare:.22,qMid:6,qFwd:1.3,qAft:3,cut:.45},n),e=t.D,i=t.L,s=t.b/2,r=u=>e*(1+t.sheer*Math.pow(Math.max(0,(u-.5)/.5),2)),o=u=>u<.14?e*.4*t.cut*Math.pow(1-u/.14,1.6):0,a=r(1),l=Array.isArray(t.plan)&&t.plan.length===qs.length?V1([...qs,1],[...t.plan.map(u=>Math.min(1,Math.max(0,u))),0]):null,c=u=>i-t.rake*a*Math.max(0,1-u/a);function h(u,d){if(u<0||u>i)return 0;let f=u/i,p=o(f),x=r(f);if(d<p||d>x+1e-9)return 0;let m=c(d);if(u>m)return 0;let g=u/m,y=o(0),C=t.tw*Math.sqrt(Math.min(1,Math.max(0,(d-y)/(.35*e)))),b;l?b=Math.max(0,l(g)-(t.tw-C)*Math.max(0,1-g/.4)):g<.4?b=C+(1-C)*Math.sin(Math.PI/2*(g/.4)):g<.56?b=1:b=Math.pow(Math.cos(Math.PI/2*((g-.56)/.44)),.95);let T=Math.min(1,Math.max(0,(d-p)/(x-p))),S=f>.5?t.qMid+(t.qFwd-t.qMid)*Math.min(1,(f-.5)/.4):t.qAft+(t.qMid-t.qAft)*Math.min(1,f/.45),_=1-Math.pow(1-T,S),E=Math.max(0,(f-.45)/.55);return _*=1+t.flare*E*Math.max(0,T-.45),Math.max(0,s*b*_)}return Object.assign(t,{hb:h,deckH:r,keel:o,stemX:c})}function Dp(n,t){let e=Object.assign({tw:.78,rake:.9,sheer:.16,flare:.22,qMid:6,qFwd:1.3,qAft:3,cut:.45},t<50?{tw:.9,rake:.7,sheer:.12,flare:.15,qMid:4,qFwd:1.5,qAft:2.2,cut:.2}:{},n==="cat"?{qMid:3,qAft:2,tw:.75}:n==="tri"?{qMid:3.2,qAft:2.2,tw:.7,rake:.4}:{});return{plan:W1(e.tw),rake:e.rake,cut:e.cut,sheer:e.sheer,flare:e.flare,qAft:e.qAft,qMid:e.qMid,qFwd:e.qFwd}}function bs(n,t,e,i,s,r){if(r&&r.F){let c=h=>Pc({L:t,D:i,Td:r.Td,F:r.F,...h});if(n==="cat"){let h=e*.3,u=e/2-h/2;return[c({b:h,y0:-u}),c({b:h,y0:u})]}if(n==="tri"){let h=bs(n,t,e,i);return h[0]=c({b:Math.min(e*.4,t/8)}),h}return[c({b:e})]}let a=t<50?{tw:.9,rake:.7,sheer:.12,flare:.15,qMid:4,qFwd:1.5,qAft:2.2,cut:.2}:{},l=s&&Array.isArray(s.plan)?Object.assign({plan:s.plan,tw:s.plan[0]},...G1.filter(c=>isFinite(s[c])).map(c=>({[c]:+s[c]}))):{};if(s&&Array.isArray(s.plan)){if(n==="cat"){let c=e*.3,h=e/2-c/2;return[-1,1].map(u=>ji({...a,L:t,b:c,D:i,y0:u*h,qMid:3,qAft:2,tw:.75,...l}))}if(n==="tri"){let c=bs(n,t,e,i);return c[0]=ji({...a,L:t,b:Math.min(e*.4,t/8),D:i,qMid:3.2,qAft:2.2,tw:.7,rake:.4,...l}),c}return[ji({...a,L:t,b:e,D:i,...l})]}if(n==="cat"){let c=e*.3,h=e/2-c/2;return[ji({...a,L:t,b:c,D:i,y0:-h,qMid:3,qAft:2,tw:.75}),ji({...a,L:t,b:c,D:i,y0:h,qMid:3,qAft:2,tw:.75})]}if(n==="tri"){let c=Math.min(e*.4,t/8),h=t*.38,u=Math.max(1,e*.07),d=e/2-u/2,f=i*.62,p=i-f;return[ji({...a,L:t,b:c,D:i,qMid:3.2,qAft:2.2,tw:.7,rake:.4}),ji({L:h,b:u,D:f,x0:t*.06,y0:-d,z0:p,qMid:2,qFwd:1.2,qAft:1.6,tw:.6,sheer:.05,flare:0,rake:.6,cut:0}),ji({L:h,b:u,D:f,x0:t*.06,y0:d,z0:p,qMid:2,qFwd:1.2,qAft:1.6,tw:.6,sheer:.05,flare:0,rake:.6,cut:0})]}return[ji({...a,L:t,b:e,D:i})]}function Fu(n,t,e=70,i=36){let s=0,r=0,o=0,a=0,l=0,c=0,h=0,u=0,d=0,f=1e9,p=-1e9;for(let y of n){let C=e,b=i,T=y.L/C,S=t-y.z0;if(S<=0)continue;let _=0,E=0,N=0,P=0,D=1e9,B=-1e9,w=0;for(let v=0;v<C;v++){let M=(v+.5)*T,A=S/b,R=0,F=0,U=0,z=null,O=0;for(let q=0;q<=b;q++){let H=Math.min(S,q*A),X=y.hb(M,H);if(q<b){let J=(q+.5)*A,st=y.hb(M,J);R+=2*st*A,F+=2*st*A*J}z!==null&&(X>0||z>0)&&(U+=2*Math.hypot(X-z,H-O)),z===null&&X>0&&(U+=2*X),z=X,O=H}s+=R*T,r+=(F+R*y.z0)*T,o+=R*T*(y.x0+M),h+=U*T;let k=y.hb(M,Math.min(S,y.deckH(M/y.L))*.999);k>0&&(D=Math.min(D,M),B=Math.max(B,M),w=Math.max(w,2*k)),_+=2*k*T,E+=2*k*T*(y.x0+M),N+=(2/3*Math.pow(k,3)+2*k*y.y0*y.y0)*T,P+=2*k*T*Math.pow(y.x0+M,2)}if(a+=_,l+=N,c+=P,o+=0,y.lwlAt){let[v,M]=y.lwlAt(S);u=Math.max(u,M-v),f=Math.min(f,y.x0+v),p=Math.max(p,y.x0+M)}else B>D&&(u=Math.max(u,B-D+T),f=Math.min(f,y.x0+D),p=Math.max(p,y.x0+B));d+=w,o+=0,y._mxw=E}if(s<=0)return{V:0,disp:0};let x=r/s,m=l/s,g=o/s;return{V:s,disp:s*1.025,KB:x,BM:m,LCB:g,Awp:a,S:h*1.02,Lwl:u,Bwl:d,T:t,xa:f}}function $1(n,t,e){return n<t-.02?e.anti:n<t+e.bt?e.boot:e.hull}function Uu(n,t,e,i){let s=new $t,r=new ne(e.hull),o=new ne("#1d2024"),a=new ne("#7a2b23"),l={hull:r,boot:o,anti:a,bt:xe.clamp(.25+n[0].L*.004,.35,.95)};for(let c of n){let d=[],f=[],p=[],x=M=>{let A=M/m,R=A*c.L,F=c.keel(A),U=c.deckH(A),z=[];for(let k=0;k<=30;k++){let q=F+(U-F)*(k/30);z.push({z:q,c:$1(c.z0+q,t,l),o:1})}let O=k=>Math.min(U,Math.max(F,k-c.z0));return z.push({z:O(t-.02),c:l.anti,o:0},{z:O(t-.02),c:l.boot,o:2},{z:O(t+l.bt),c:l.boot,o:0},{z:O(t+l.bt),c:l.hull,o:2}),z.sort((k,q)=>k.z-q.z||k.o-q.o),z.map(({z:k,c:q})=>[R,c.hb(R,Math.min(U,k)),k,q])},m=96,g=[];for(let M=0;M<=96;M++)g.push(x(M));let y=35*2;g.forEach(M=>{for(let A of[1,-1])for(let[R,F,U,z]of M)d.push(c.x0+R,c.z0+U,c.y0+A*F),f.push(z.r,z.g,z.b)});for(let M=0;M<96;M++)for(let A=0;A<2;A++)for(let R=0;R<34;R++){let F=M*y+A*35+R,U=F+y,z=F+1,O=U+1;A===0?p.push(F,U,z,U,O,z):p.push(F,z,U,U,z,O)}let C=new Ie;C.setAttribute("position",new ce(d,3)),C.setAttribute("color",new ce(f,3)),C.setIndex(p),C.computeVertexNormals();let b=new we(C,i.hull);b.castShadow=!0,b.receiveShadow=!0,s.add(b);let T=g[0],S=[],_=[],E=[];T.forEach(([M,A,R,F])=>{for(let U of[1,-1])S.push(c.x0,c.z0+R,c.y0+U*A),_.push(F.r,F.g,F.b)});for(let M=0;M<34;M++){let A=M*2,R=A+1,F=A+2,U=A+3;E.push(A,F,R,R,F,U)}let N=new Ie;N.setAttribute("position",new ce(S,3)),N.setAttribute("color",new ce(_,3)),N.setIndex(E),N.computeVertexNormals();let P=new we(N,i.hull);P.castShadow=!0,s.add(P);let D=[],B=[];g.forEach(M=>{let[A,R,F]=M[34];D.push(c.x0+A,c.z0+F,c.y0+R,c.x0+A,c.z0+F,c.y0-R)});for(let M=0;M<96;M++){let A=M*2;B.push(A,A+2,A+1,A+1,A+2,A+3)}let w=new Ie;w.setAttribute("position",new ce(D,3)),w.setIndex(B),w.computeVertexNormals();let v=new we(w,i.deck);v.receiveShadow=!0,v.castShadow=!0,s.add(v)}return s}function ku(n,t,e=44,i=70,s=36){let r=[];for(let o=1;o<=e;o++)r.push(Fu(n,t*o/e,i,s));return r}function Bu(n,t){if(t<=n[0].disp)return{...n[0]};for(let e=1;e<n.length;e++){let i=n[e-1],s=n[e];if(s.disp>=t){let r=(t-i.disp)/Math.max(1e-9,s.disp-i.disp),o={};for(let a in s)o[a]=typeof s[a]=="number"?i[a]+(s[a]-i[a])*r:s[a];return o}}return{...n[n.length-1],sunk:!0}}var Ic=1025,q1=119e-8,Ou=9.81,X1=n=>.075/Math.pow(Math.log10(n)-2,2);function Np(n,t,e,i=24){let s=e-n.z0;if(s<=0)return 0;let r=0,o=s/i;for(let a=0;a<i;a++)r+=2*n.hb(t,(a+.5)*o)*o;return r}function ra(n,t){if(n.length>1&&n[0].y0===0&&n[0].form)return ra([n[0]],Fu([n[0]],t.T));let e=n[0],i=n[0].y0!==0?n.length:1,s=0;for(let x=1;x<40;x++)s=Math.max(s,Np(e,e.L*x/40,t.T));let r=Np(e,.001,t.T),o=t.V/i,a=t.Lwl,l=n.length>1&&i===1?Math.min(t.Bwl,e.b):t.Bwl/i,c=s/Math.max(1e-6,l*t.T),h=o/Math.max(1e-6,s*a),u=o/Math.max(1e-6,a*l*t.T),d=Math.min(.95,t.Awp/i/Math.max(1e-6,a*l)),f=e.lwlAt?e.x0+e.lwlAt(t.T-e.z0)[0]:e.x0+Math.max(0,(e.L-a)*.02),p=(t.LCB-(f+a/2))/a*100;return{L:a,B:l,T:t.T,vol:o,Am:s,AT:r,Cm:c,Cp:h,Cb:u,Cwp:d,lcb:p,S:t.S/i}}function Fp(n,t){let{L:e,B:i,T:s,vol:r,Cm:o,Cwp:a,lcb:l,S:c}=t,h=Math.min(.85,Math.max(.5,t.Cp)),u=n/Math.sqrt(Ou*e),d=r/(e*i*s),f=e*(1-h+.06*h*l/(4*h-1)),p=.93+.487118*Math.pow(i/e,1.06806)*Math.pow(s/e,.46106)*Math.pow(e/f,.121563)*Math.pow(e*e*e/r,.36486)*Math.pow(1-h,-.604247),x=.5*Ic*n*n*c*X1(n*e/q1),m=1+89*Math.exp(-Math.pow(e/i,.80856)*Math.pow(1-a,.30484)*Math.pow(Math.max(.01,1-h-.0225*l),.6367)*Math.pow(f/i,.34574)*Math.pow(100*r/(e*e*e),.16302)),g=i/e,y=g<.11?.229577*Math.pow(g,.33333):g<.25?g:.5-.0625*e/i,C=2223105*Math.pow(y,3.78613)*Math.pow(s/i,1.07961)*Math.pow(Math.max(1,90-m),-1.37565),b=t.AT||0,T=1,S=1-.8*b/(i*s*o),_=h<.8?8.07981*h-13.8673*h*h+6.984388*h*h*h:1.73014-.7067*h,E=.0140407*e/s-1.75254*Math.cbrt(r)/e-4.79323*g-_,N=e*e*e/r,P=N<512?-1.69385:N>1726.91?0:-1.69385+(e/Math.cbrt(r)-8)/2.36,D=e/i<12?1.446*h-.03*e/i:1.446*h-.36,B=H=>P*.4*Math.exp(-.034*Math.pow(H,-3.29)),w=6919.3*Math.pow(o,-1.3346)*Math.pow(r/(e*e*e),2.00977)*Math.pow(Math.max(.1,e/i-2),1.40692),v=-7.2035*Math.pow(g,.326869)*Math.pow(s/i,.605375),M=r*Ic*Ou,A=H=>C*T*S*M*Math.exp(E*Math.pow(H,-.9)+B(H)*Math.cos(D/(H*H))),R=H=>w*T*S*M*Math.exp(v*Math.pow(H,-.9)+B(H)*Math.cos(D/(H*H))),F;u<.4?F=A(u):u>.55?F=R(u):F=A(.4)+(10*u-4)*(R(.55)-A(.4))/1.5;let U=0;if(b>0){let H=n/Math.sqrt(2*Ou*b/(i+i*a));U=.5*Ic*n*n*b*(H<5?.2*(1-.2*H):0)}let z=Math.min(s/e,.04),O=.006*Math.pow(e+100,-.16)-.00205+.003*Math.sqrt(e/7.5)*Math.pow(d,4)*T*(.04-z),k=.5*Ic*n*n*c*O,q=.04*x;return{Fn:u,k1:p,iE:m,RF:x,RW:F,RTR:U,RA:k,R:x*p+F+U+k+q}}var Y1=1025,Z1=119e-8,J1=9.81;function j1(n,t,e){let i=t*.5144,s=Math.max(n.Lwl,1),r=i/Math.sqrt(J1*s),o=i*s/Z1,a=.075/Math.pow(Math.log10(o)-2,2),l=e==="cat"?.25:e==="tri"?.2:.15,c=e==="cat"?2:1,h=e==="tri"?n.V*.85:n.V/c,u=Math.cbrt(h)/s,d=r<.5?.0042*Math.pow(r/.5,3):.0042*Math.pow(.5/r,2),f=Math.pow(u/.125,2),p=r<=.5?f:1+(f-1)*Math.max(0,(1-r)/.5);d*=p*(e==="mono"||r>.7?1:1.1);let x=r>.9&&e==="mono"?5e-4:0,m=a*(1+l)+4e-4+d+x,g=.5*Y1*n.S*i*i*m;return{Fn:r,Cf:a,Cw:d,Ct:m,R:g,PE:g*i/1e3}}function Lc(n,t,e,i){let s=j1(t,e,i);if(i!=="mono")return Object.assign(s,{method:"emp"});let r=e*.5144,o=Fp(r,ra(n,t)),a=o.R*r/1e3,l=Math.min(1,Math.max(0,(s.Fn-.55)/.15));return Object.assign(s,{PE:a*(1-l)+s.PE*l,R:o.R*(1-l)+s.R*l,method:l===0?"holtrop":l===1?"emp":"blend"})}function K1(n){if(n.hv!==2)return null;let t=Vr(n.hull,n.L),e=n.form||{};for(let i in e)t[i]=Array.isArray(e[i])?e[i].slice():e[i];return t}function Ri(n){let t=K1(n);if(!t)return Up(n,bs(n.hull,n.L,n.B,n.D,n.lines));let e=(o,a)=>Up(a?Object.assign({},n,{_fast:!0}):n,bs(n.hull,n.L,n.B,n.D,null,{F:t,Td:o})),i=n._Td||n.D*(n.hull==="mono"?.45:.55);if(n._fast){n._Td||(i=e(i,!0).h.T);let o=e(i,!0);return o.Td=i,o.form=o.parts[0].form,o.F=t,o}n._Td||(i=e(i,!0).h.T);let s=e(i,!1),r=null;for(let o=0;o<5&&Math.abs(s.h.T-i)>.001*i;o++){let a=s.h.T-i,l=s.h.T;r&&Math.abs(a-r.g)>1e-9&&(l=i-a*(i-r.Td)/(a-r.g)),r={Td:i,g:a},i=Math.min(n.D*.95,Math.max(n.D*.05,l)),s=e(i,!1)}return s.Td=i,s.form=s.parts[0].form,s.F=t,s}function Up(n,t){let e=Hr[n.prop],i=n.hull==="cat"?.72*n.B:n.hull==="tri"?.45*n.B:n.B,s=n.L*i*n.D,r=n.L>=55&&n.hull==="mono",o=(r?.075:.05)*(n.kStruct||1),a=.4+.6*Math.min(1,n.L/80),l=[];for(let N in n.eq){let P=n.eq[N];(Array.isArray(P)?P:[P]).forEach(D=>{D&&D!=="none"&&on[D]&&l.push({slot:N,id:D,...on[D]})})}let c=n.extra||[],h=c.filter(N=>!N.dw),u=c.filter(N=>N.dw),d=l.reduce((N,P)=>N+P.w,0),f=h.reduce((N,P)=>N+P.w,0),p=l.reduce((N,P)=>N+P.kw,0)+c.reduce((N,P)=>N+(P.kw||0),0),x=l.reduce((N,P)=>N+P.crew,0)+c.reduce((N,P)=>N+(P.crew||0),0),m=u.reduce((N,P)=>N+P.w,0),g=n._fast?ku(t,n.D*1.25,18,28,14):ku(t,n.D*1.25),y=Math.max(5,.42*s*1.025*.5),C=null,b=null;for(let N=0;N<9;N++){C=Bu(g,y);let P=Lc(t,C,n.vmax,n.hull),D=Lc(t,C,n.vcr,n.hull),B=P.PE/e.eta*1.15,w=D.PE/e.eta*1.15,v=n.crewless?0:Math.round(6+.018*y),M=n.crewless?0:v+x,A=40+.22*y+M*2.5,R=(A+p)*1.2,F=Math.max(20,Math.ceil(R/2/10)*10),U=n.L<30?2:3,z=n.range/n.vcr,O=(w+.6*(A+p*.5))*e.sfc*z/1e6*1.1,k={struct:o*s,outfit:(r?.042:.032)*s*(n.kStruct||1),mach:e.tPerMW*a*B/1e3+1,elec:.045*F*U+1,equip:d,special:f,accom:M*1.3};k.margin=.08*(k.struct+k.outfit+k.mach+k.elec+k.equip+k.special+k.accom);let q=k.struct+k.outfit+k.mach+k.elec+k.equip+k.special+k.accom+k.margin,H={fuel:O,crew:M*.3+M*.03*Math.min(45,z/24),water:M*.15*10,misc:.01*q+m},X=H.fuel+H.crew+H.water+H.misc,J=q+X;if(b={W:k,dwt:H,light:q,dw:X,disp:J,Pinst:B,Pcr:w,rMax:P,rCr:D,crew:M,hotel:A,elecPeak:R,genEach:F,nGen:U,fuel:O,hours:z},Math.abs(J-y)<.2){y=J;break}y=.5*y+.5*J}C=Bu(g,b.disp),b.h=C,b.parts=t,b.eq=l,b.extra=c;let T=n.D,S=n.L<50?2.6:n.L<100?5.4:8,_=[[b.W.struct,.6*T+.08*S],[b.W.outfit,.62*T],[b.W.mach,.33*T],[b.W.elec,.45*T],[b.W.accom,.8*T],[b.W.margin,.62*T],[b.dwt.fuel,.22*T],[b.dwt.crew+b.dwt.water+b.dwt.misc,.5*T]];c.forEach(N=>_.push([N.w,N.z])),l.forEach(N=>{let P=T+N.h;N.slot==="M"&&(P=T+S+Math.min(18,.07*n.L)*.8+N.h),(N.slot==="BR"||N.slot==="H")&&(P=T+S*.8+N.h),N.kind==="sonar"&&(P=.1*T),_.push([N.w,P])});let E=_.reduce((N,[P])=>N+P,0);return b.KG=_.reduce((N,[P,D])=>N+P*D,0)/E+.25,b.GM=C.KB+C.BM-b.KG-.1,b.Cb=C.V/Math.max(1e-6,C.Lwl*C.Bwl*C.T),b.freeboard=T-C.T,b.Fn=b.rMax.Fn,b.kwPerT=b.Pinst/b.disp,b.endurance=b.hours/24,b.checks=Q1(n,b),b}function Q1(n,t){let e=[],i=(u,d,f,p)=>e.push({id:u,ok:d,val:f,warn:!!p}),s=Math.max(.5,.012*n.L+.4);i("sink",!t.h.sunk&&t.h.T<n.D*.8,t.h.T),i("freeboard",t.freeboard>=s,s);let r=Math.max(.35,.045*(n.hull==="mono"?n.B:n.B*.3));i("gm",t.GM>=r,r,n.hull==="mono"&&t.GM>.16*n.B),i("power",t.kwPerT<45,t.kwPerT,t.kwPerT>30);let o=n.hull==="mono"&&n.L>60&&t.Fn>.6;i("speed",!o,t.Fn,t.Fn>.45&&t.Fn<.6&&n.L>60);let a=n.eq.AF,l=a==="heli"?n.L>=90&&n.B>=12.5:a==="helideck"?n.L>=70:a==="uav"?n.L>=38:!0;i("aviation",l,a),i("fuel",t.fuel/t.disp<.25,t.fuel/t.disp,t.fuel/t.disp>.18);let c=t.eq.filter(u=>["A","B","M1","M2","AF"].includes(u.slot)).reduce((u,d)=>u+d.len+2,0),h=.62*n.L*(n.hull==="mono"?1:1.1);return i("space",c<=h,{need:c,avail:h},c>.9*h),e}function Ki(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ie;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=kp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=kp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function kp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Hn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Dc=7.85;function tb(n,t){let e=t.cit*n.L,i=2*e*t.hb*t.tb*Dc,s=e*n.B*.9*t.td*Dc,r=t.nb*Math.PI*t.db*t.hbb*t.tbb*Dc,o=2*n.B*t.hb*t.tb*.9*Dc;return Math.round(i+s+r+o+t.ct)}var Xn={aegis:{ko:"\uC774\uC9C0\uC2A4 \uAD6C\uCD95\uD568",en:"Aegis destroyer",icon:"\u2726",kd:"\uC0C1\uBD80\uAD6C\uC870 4\uBA74 \uB808\uC774\uB354, \uC55E\uB4A4 \uC218\uC9C1\uBC1C\uC0AC\uAD00",ed:"Radar faces on the deckhouse, launchers fore and aft",variants:{sejong:{ko:"\uC138\uC885\uB300\uC655\uAE09 \uB2EE\uC740\uAF34",en:"Sejong the Great-like",type:"combatant",ref:{full:1e4,std:7650,L:166,B:21.4,T:6.25,note:{ko:"1\uCC28\uBD84 \uAE30\uC900. \uAE30\uC900 \uBC30\uC218\uB7C9 7,650 t, \uB9CC\uC7AC 10,000 t",en:"Batch I. 7,650 t standard, 10,000 t full load"},src:"https://en.wikipedia.org/wiki/Sejong_the_Great-class_destroyer"},look:{house:.3,funnelGap:.035,levels:4},d:{hull:"mono",L:162,B:21.4,D:14,vmax:30,vcr:18,range:5500,prop:"cogag",paint:"blue",num:"991",form:{flare:.3,sheer:.2,rake:1.3},eq:{A:"gun127",B:"vls48",BR:"ciws",M:"spy",M1:"ssm8",M2:"vls80",SD:["rhib","tt3","decoy"],H:"ram",AF:"heli",SN:"sonarHT"}}},burke:{ko:"\uC54C\uB808\uC774\uBC84\uD06C\uAE09 \uB2EE\uC740\uAF34",en:"Arleigh Burke-like",type:"combatant",ref:{full:9700,L:155.3,B:20,T:9.4,note:{ko:"Flight IIA \uAE30\uC900, \uB9CC\uC7AC 9,700 t. \uD758\uC218\uB294 \uC18C\uB098 \uB3D4\uAE4C\uC9C0",en:"Flight IIA, 9,700 t full load. Draught to the sonar dome"},src:"https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer"},look:{split:!0,house:.17,funnelGap:.13,aftUp:!0},d:{hull:"mono",L:152,B:20,D:13.2,vmax:31,vcr:20,range:4400,prop:"cogag",paint:"haze",num:"79",form:{flare:.5,sheer:.4,rake:1.2},eq:{A:"gun127",B:"vls32",BR:"none",M:"spy",M2:"vls64",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}}}}},frigate:{ko:"\uD638\uC704\uD568",en:"Frigate",icon:"\u25C6",kd:"\uD5EC\uAE30\xB7\uC18C\uB098\xB7\uB300\uD568 \uBBF8\uC0AC\uC77C\uC744 \uACE0\uB974\uAC8C",ed:"Helicopter, sonar and missiles in a mid-size hull",variants:{daegu:{ko:"\uB300\uAD6C\uAE09 \uB2EE\uC740\uAF34",en:"Daegu-like",type:"combatant",ref:{full:3600,light:3100,L:122,B:14,T:4,note:{ko:"\uACBD\uD558 3,100 t, \uB9CC\uC7AC 3,600 t",en:"3,100 t light, 3,600 t full load"},src:"https://en.wikipedia.org/wiki/Daegu-class_frigate"},d:{hull:"mono",L:120,B:14.2,D:9.6,vmax:30,vcr:16,range:4500,prop:"iep",paint:"haze",num:"818",form:{flare:.16,sheer:.12,rake:.9},eq:{A:"gun127",B:"vls16",BR:"eoir",M:"radar2d",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ram",AF:"heli",SN:"sonarHT"}}}}},carrier:{ko:"\uD56D\uACF5\uBAA8\uD568",en:"Aircraft carrier",icon:"\u25AD",kd:"\uACBD\uC0AC \uAC11\uD310, \uC544\uC77C\uB79C\uB4DC, \uD568\uC7AC\uAE30",ed:"Angled deck, island, air wing",variants:{nimitz:{ko:"\uB2C8\uBBF8\uCE20\uAE09 \uB2EE\uC740\uAF34",en:"Nimitz-like",type:"carrier",ref:{full:104e3,L:332.8,Lwl:317,B:40.8,Bfd:76.8,T:11.3,note:{ko:"\uB9CC\uC7AC \uC57D 101,600~106,300 t, \uBE44\uD589\uAC11\uD310 \uD3ED 76.8 m",en:"About 101,600 to 106,300 t full load, flight deck 76.8 m wide"},src:"https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier"},look:{island:.57,islandL:.085,ford:!1,elev:[["s",.62],["s",.53],["s",.33],["p",.2]],cats:4,deck:76.8},d:{hull:"mono",L:318,B:40.8,D:30,vmax:30,vcr:20,range:2e4,prop:"nuclear",paint:"haze",num:"68",eq:{},form:{Cp:.74,Cm:.94,lcb:-1,cwp:.86,wT:.92,sheer:.04,flare:.3,rake:.5}},kit:Bp(64),extra:n=>zp(n,76.8)},ford:{ko:"\uD3EC\uB4DC\uAE09 \uB2EE\uC740\uAF34",en:"Gerald R. Ford-like",type:"carrier",ref:{full:101600,L:333,B:41,Bfd:78,T:12,note:{ko:"\uB9CC\uC7AC \uC57D 100,000 LT(101,600 t), \uBE44\uD589\uAC11\uD310 \uD3ED 78 m",en:"About 100,000 long tons (101,600 t) full load, flight deck 78 m wide"},src:"https://en.wikipedia.org/wiki/Gerald_R._Ford-class_aircraft_carrier"},look:{island:.68,islandL:.06,ford:!0,elev:[["s",.6],["s",.5],["p",.2]],cats:4,deck:78},d:{hull:"mono",L:318,B:41,D:30,vmax:30,vcr:20,range:2e4,prop:"nuclear",paint:"haze",num:"78",eq:{},form:{Cp:.7,Cm:.94,lcb:-1,cwp:.84,wT:.92,sheer:.04,flare:.3,rake:.5}},kit:Bp(70),extra:n=>zp(n,78)}}},lhd:{ko:"\uAC15\uC2B5\uC0C1\uB959\uD568",en:"Amphibious assault ship",icon:"\u25AC",kd:"\uACE7\uC740 \uBE44\uD589\uAC11\uD310, \uD5EC\uAE30, \uC6F0 \uB3C5",ed:"Straight flight deck, helicopters, well deck",variants:{dokdo:{ko:"\uB3C5\uB3C4\uAE09 \uB2EE\uC740\uAF34",en:"Dokdo-like",type:"lhd",ref:{full:19500,light:14300,L:199,B:31,T:7,note:{ko:"\uACBD\uD558 14,300 t, \uB9CC\uC7AC 19,500 t (\uBCF8\uBB38\uC5D0\uB294 14,000 / 18,000 t\uC73C\uB85C\uB3C4 \uB098\uC640\uC694)",en:"14,300 t light, 19,500 t full load (the article text also gives 14,000 / 18,000 t)"},src:"https://en.wikipedia.org/wiki/Dokdo-class_amphibious_assault_ship"},look:{island:.52,islandL:.2,spots:5,elev:[["c",.12],["c",.7]],funnels:2,deck:31},d:{hull:"mono",L:194,B:31,D:21,vmax:23,vcr:18,range:1e4,prop:"codad",paint:"haze",num:"6111",eq:{},kStruct:.62,form:{Cp:.64,Cm:.92,lcb:-1.5,sheer:.03,flare:.12,rake:.6}},kit:Op("heli",1500,720),extra:n=>Hp(n,31)},wasp:{ko:"\uC640\uC2A4\uD504\uAE09 \uB2EE\uC740\uAF34",en:"Wasp-like",type:"lhd",ref:{full:41150,L:257,B:31.8,Bfd:42.7,T:8.1,note:{ko:"\uB9CC\uC7AC 40,500 LT(41,150 t), \uBE44\uD589\uAC11\uD310 \uD3ED \uC57D 42.7 m",en:"40,500 long tons (41,150 t) full load, flight deck about 42.7 m wide"},src:"https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship"},look:{island:.5,islandL:.14,spots:9,elev:[["p",.48],["s",.3]],funnels:2,deck:42.7,jets:!0},d:{hull:"mono",L:250,B:31.8,D:23,vmax:22,vcr:18,range:9500,prop:"steam",paint:"haze",num:"1",eq:{},kStruct:.86,form:{Cp:.66,Cm:.94,lcb:-1.5,cwp:.82,wT:.9,sheer:.03,flare:.25,rake:.6}},kit:Op("mix",2500,1690),extra:n=>Hp(n,42.7)}}},sub:{ko:"\uC7A0\uC218\uD568",en:"Submarine",icon:"\u25CF",kd:"\uD568\uAD50\uD0D1, \uC2ED\uC790\uD615 \uAF2C\uB9AC, \uC218\uC9C1\uBC1C\uC0AC\uAD00",ed:"Sail, cross-shaped tail, vertical launchers",variants:{kss3:{ko:"\uB3C4\uC0B0\uC548\uCC3D\uD638\uAE09 \uB2EE\uC740\uAF34",en:"Dosan Ahn Changho-like",type:"sub",ref:{surf:3358,sub:3750,L:83.5,B:9.6,T:7.62,vs:12,vd:20,note:{ko:"1\uCC28\uBD84 \uAE30\uC900. \uC218\uC0C1 3,358 t, \uC218\uC911 3,750 t, \uC218\uC911 20\uB178\uD2B8",en:"Batch I. 3,358 t surfaced, 3,750 t submerged, 20 kn submerged"},src:"https://en.wikipedia.org/wiki/Dosan_Ahn_Changho-class_submarine"},look:{sail:.66,vls:6},kit:{vls:{ko:"\uC218\uC9C1\uBC1C\uC0AC\uAD00",en:"Vertical launchers",def:"v6",opts:{v0:{ko:"\uC5C6\uC74C",en:"None",n:0},v6:{ko:"6\uC140",en:"6 cells",n:6},v10:{ko:"10\uC140",en:"10 cells",n:10}}}},d:{hull:"mono",L:83.5,B:9.6,D:9.6,vmax:20,vcr:8,range:1e4,prop:"iep",paint:"black",num:"083",eq:{}}}}},bb:{ko:"\uC804\uD568",en:"Battleship",icon:"\u25B2",kd:"3\uC5F0\uC7A5 \uAC70\uD3EC 3\uAE30, \uD568\uAD50\uD0D1, \uB450\uAEBC\uC6B4 \uC7A5\uAC11",ed:"Three triple big-gun turrets, tower, heavy armour",variants:{iowa:{ko:"\uC544\uC774\uC624\uC640\uAE09 \uB2EE\uC740\uAF34",en:"Iowa-like",type:"bb",ref:{full:58460,std:48590,L:270.4,Lwl:262.1,B:33,T:11.3,note:{ko:"\uC644\uACF5 \uB54C \uAE30\uC900 47,825 LT, \uB9CC\uC7AC 57,540 LT(58,460 t)",en:"47,825 long tons standard as built, 57,540 long tons (58,460 t) full load"},src:"https://en.wikipedia.org/wiki/Iowa-class_battleship"},look:{style:"iowa",turrets:[.71,.635,.25],funnels:[.5,.42],sec:10},d:{hull:"mono",L:264,B:33,D:18,vmax:33,vcr:15,range:15e3,prop:"steam",paint:"blue",num:"61",eq:{},form:{Cp:.6,Cm:.94,lcb:-1,sheer:.3,flare:.4,rake:.7,fore:.18,wT:.3,tT:0}},kit:{refit:{ko:"\uC2DC\uAE30",en:"Period",def:"y44",opts:{y44:{ko:"1944\uB144 \uBAA8\uC2B5",en:"As in 1944",sec:10,aa:350,mis:0},y84:{ko:"1980\uB144\uB300 \uD604\uB300\uD654",en:"1980s modernisation",sec:6,aa:120,mis:1,kd:"\uBD80\uD3EC \uB137\uC744 \uB5BC\uACE0 \uD1A0\uB9C8\uD638\uD06C \uC0C1\uC790 \uBC1C\uC0AC\uB300 8\uAE30, \uD558\uD47C 16\uBC1C, \uADFC\uC811\uBC29\uC5B4\uBB34\uAE30 4\uAE30",ed:"Four 5-inch mounts off for 8 Tomahawk box launchers, 16 Harpoon and 4 close-in guns"}}}},extra:n=>Gp(n,{turret:1700,nTur:3,sec:80,aa:350,arm:{cit:.52,hb:9.6,tb:.23,td:.2,nb:3,db:12.6,hbb:9,tbb:.34,ct:500}})},yamato:{ko:"\uC57C\uB9C8\uD1A0\uAE09 \uB2EE\uC740\uAF34",en:"Yamato-like",type:"bb",ref:{full:72809,std:65e3,L:263,Lwl:256,B:38.9,T:10.4,note:{ko:"\uC124\uACC4 \uAE30\uC900 65,000 t, \uB9CC\uC7AC 72,809 t",en:"65,000 t standard design, 72,809 t full load"},src:"https://en.wikipedia.org/wiki/Yamato-class_battleship"},look:{style:"yamato",turrets:[.7,.625,.27],funnels:[.47],sec:4},d:{hull:"mono",L:256,B:38.9,D:18.5,vmax:27,vcr:16,range:7200,prop:"steam",paint:"dark",num:"",eq:{},form:{Cp:.72,Cm:.94,lcb:-.5,sheer:.42,flare:.55,rake:.8,fore:.14,wT:.34,tT:0}},kit:{refit:{ko:"\uC2DC\uAE30",en:"Period",def:"y41",opts:{y41:{ko:"1941\uB144 \uC644\uACF5 \uB54C",en:"As completed, 1941",sec:4,aa:450,mis:0},y45:{ko:"1945\uB144 \uB300\uACF5 \uAC15\uD654",en:"1945, more anti-aircraft",sec:2,aa:950,mis:0,kd:"\uC591\uC606 \uBD80\uD3EC\uD0D1 \uB458\uC744 \uB5BC\uACE0 \uB300\uACF5\uD3EC\uB97C \uD06C\uAC8C \uB298\uB9BC",ed:"Two wing secondary turrets off, many more anti-aircraft guns"}}}},extra:n=>Gp(n,{turret:2510,nTur:3,sec:180,aa:450,arm:{cit:.54,hb:11,tb:.3,td:.215,nb:3,db:14.7,hbb:10,tbb:.56,ct:900}})}}}};function vn(n,t){let e=fi(n),i=e&&e.v.kit&&e.v.kit[t];if(!i)return null;let s=n.kit&&i.opts[n.kit[t]]?n.kit[t]:i.def;return Object.assign({id:s},i.opts[s])}function Bp(n){return{air:{ko:"\uD568\uC7AC\uAE30",en:"Air wing",def:"std",opts:{light:{ko:`\uAC00\uBCCD\uAC8C \xB7 \uC57D ${Math.round(n*.7)}\uB300`,en:`Light \xB7 about ${Math.round(n*.7)}`,n:Math.round(n*.7)},std:{ko:`\uD3C9\uC18C \xB7 \uC57D ${n}\uB300`,en:`Usual \xB7 about ${n}`,n},max:{ko:`\uAC00\uB4DD \xB7 \uC57D ${Math.round(n*1.3)}\uB300`,en:`Full \xB7 about ${Math.round(n*1.3)}`,n:Math.round(n*1.3)}}},def:{ko:"\uC790\uCCB4 \uBC29\uC5B4",en:"Self-defence",def:"std",opts:{std:{ko:"\uADFC\uC811\uBC29\uC5B4\uBB34\uAE30 2 \xB7 \uB7A8 2",en:"2 close-in guns \xB7 2 RAM",c:2,m:2},heavy:{ko:"\uADFC\uC811\uBC29\uC5B4\uBB34\uAE30 4 \xB7 \uB7A8 4",en:"4 close-in guns \xB7 4 RAM",c:4,m:4}}}}}function Op(n,t,e){return{air:{ko:"\uD56D\uACF5\uAE30",en:"Aircraft",def:n,opts:{heli:{ko:"\uD5EC\uAE30\uB9CC",en:"Helicopters only",h:1,j:0,t:0},mix:{ko:"\uD5EC\uAE30 + \uC218\uC9C1\uC774\uCC29\uB959\uAE30",en:"Helicopters + jump jets",h:.6,j:.25,t:.15},jets:{ko:"\uC218\uC9C1\uC774\uCC29\uB959\uAE30 \uC704\uC8FC",en:"Mostly jump jets",h:.3,j:.7,t:0,kd:"\uACBD\uD56D\uBAA8\uCC98\uB7FC \uC4F0\uB294 \uAC00\uC0C1 \uAD6C\uC131",ed:"A light-carrier style fit, made up"}}},troops:{ko:"\uC0C1\uB959\uAD70",en:"Landing force",def:"full",opts:{none:{ko:"\uC548 \uD0DC\uC6C0",en:"None",f:0},half:{ko:"\uC808\uBC18",en:"Half",f:.5},full:{ko:`\uAC00\uB4DD \xB7 \uC57D ${e}\uBA85`,en:`Full \xB7 about ${e}`,f:1}},cargo:t,troops:e}}}function zp(n,t){let e=Math.max(0,t-n.B)*n.L*.55,i=vn(n,"air").n,s=vn(n,"def"),r=i/64;return[{id:"deck",ko:"\uBE44\uD589\uAC11\uD310\xB7\uD68C\uB791 \uAC11\uD310 (\uC120\uCCB4 \uBC16 \uB3CC\uCD9C\uBD80)",en:"Flight deck and galleries outboard of the hull",w:Math.round(e*1.6),z:n.D-2},{id:"air",ko:`\uD568\uC7AC\uAE30 \uC57D ${i}\uB300`,en:`Air wing, about ${i} aircraft`,w:i*20,z:n.D+1},{id:"jp5",ko:"\uD56D\uACF5\uC720",en:"Aviation fuel",w:Math.round(28*n.L*r),z:.25*n.D,dw:!0},{id:"ord",ko:"\uD0C4\uC57D\xB7\uBB34\uC7A5",en:"Ordnance",w:Math.round(6.5*n.L*r),z:.3*n.D,dw:!0},{id:"def",ko:"\uC790\uCCB4 \uBC29\uC5B4 \uBB34\uAE30",en:"Self-defence weapons",w:s.c*7+s.m*9,z:n.D-3,kw:s.c*25+s.m*10},{id:"people",ko:"\uBE44\uD589\uB2E8 \uC778\uC6D0",en:"Air wing people",w:0,z:.6*n.D,crew:Math.round(2400*r)}]}function Hp(n,t){let e=Math.max(0,t-n.B)*n.L*.6,i=fi(n).v.kit.troops,s=vn(n,"air"),r=vn(n,"troops").f,o=fi(n).v.look.spots,a=Math.round(o*2.2),l=i.cargo*r,c=Math.round(i.troops*r),h=Math.round(a*(s.h*12+s.j*14+s.t*22));return[{id:"deck",ko:"\uBE44\uD589\uAC11\uD310 \uB3CC\uCD9C\uBD80",en:"Flight deck outboard of the hull",w:Math.round(e*1.4),z:n.D-2},{id:"well",ko:"\uC6F0 \uB3C5\xB7\uCC28\uB7C9 \uAC11\uD310 \uAD6C\uC870",en:"Well deck and vehicle deck structure",w:Math.round(.012*n.L*n.B*n.D),z:.3*n.D},{id:"air",ko:`\uD56D\uACF5\uAE30 \uC57D ${a}\uB300`,en:`About ${a} aircraft`,w:h,z:n.D+1},{id:"cargo",ko:"\uC0C1\uB959\uAD70 \uCC28\uB7C9\xB7\uC7A5\uBE44\xB7\uBCF4\uAE09",en:"Landing force vehicles, kit and stores",w:l,z:.35*n.D,dw:!0},{id:"berths",ko:`\uC0C1\uB959\uAD70 \uAC70\uC8FC \uAD6C\uC5ED (${i.troops}\uBA85\uBD84)`,en:`Troop berths (${i.troops})`,w:Math.round(i.troops*1.3),z:.55*n.D},{id:"troops",ko:`\uC0C1\uB959\uAD70 \uC57D ${c}\uBA85`,en:`About ${c} embarked troops`,w:Math.round(c*.35),z:.55*n.D,dw:!0}]}function Gp(n,t){let e=vn(n,"refit");return[...e.mis?[{id:"mis",ko:"\uBBF8\uC0AC\uC77C \uBC1C\uC0AC\uB300\xB7\uADFC\uC811\uBC29\uC5B4\uBB34\uAE30",en:"Missile launchers and close-in guns",w:8*32+16*2+4*6,z:n.D+5}]:[],{id:"armour",ko:"\uC7A5\uAC11 (\uD604\uCE21 \uB760\xB7\uC7A5\uAC11 \uAC11\uD310\xB7\uBC14\uBCB3\xB7\uACA9\uBCBD)",en:"Armour (belt, armour deck, barbettes, bulkheads)",w:tb(n,t.arm),z:.45*n.D},{id:"turrets",ko:`3\uC5F0\uC7A5 \uC8FC\uD3EC\uD0D1 ${t.nTur}\uAE30`,en:`${t.nTur} triple main turrets`,w:t.turret*t.nTur,z:n.D+2.5},{id:"sec",ko:"\uBD80\uD3EC",en:"Secondary guns",w:t.sec*e.sec,z:n.D+4},{id:"aa",ko:"\uB300\uACF5\uD3EC\xB7\uC0AC\uACA9 \uC9C0\uD718 \uC7A5\uCE58",en:"Anti-aircraft guns and directors",w:e.aa,z:n.D+8}]}var fi=n=>n&&n.cls&&Xn[n.cls]&&Xn[n.cls].variants[n.cv]?{c:Xn[n.cls],v:Xn[n.cls].variants[n.cv]}:null;function zu(n,t,e={}){let i=Xn[n].variants[t],s=JSON.parse(JSON.stringify(i.d));return Object.assign(s,{cls:n,cv:t,hv:2,off:{},crewless:!1,name:e.name||s.name||""}),s.num||(s.num=""),s.form&&(s.form=Object.assign(Vr(s.hull,s.L),s.form)),s.kit={},Nc(s),s}function Nc(n){let t=fi(n);t&&t.v.extra?n.extra=t.v.extra(n):delete n.extra}var Hu=.865;function Gu(n,t){let e=.13*n,i=.27*n;return s=>{if(s>n-e){let r=(s-(n-e))/e;return t/2*Math.sqrt(Math.max(0,1-r*r))}if(s<i){let r=1-s/i;return t/2*Math.max(.05,1-Math.pow(r,1.45))}return t/2}}function Fc(n){let t=vn(n,"vls"),e=6;return{n:t?t.n:e,dw:((t?t.n:e)-e)*25}}function Vp(n,t){let e=n.L,i=Hu*n.B,s=Gu(e,i),r=240,o=0,a=0;for(let y=0;y<r;y++){let C=y/r*e,b=(y+1)/r*e,T=s(C),S=s(b);o+=Math.PI*((T+S)/2)**2*(b-C),a+=Math.PI*(T+S)*Math.hypot(b-C,S-T)}let l=o*1.025,c=l/1.117,h=119e-8,u=(n.vmax||20)*.5144,d=u*e/h,f=.075/(Math.log10(d)-2)**2,p=i/e,x=1.5*p**1.5+7*p**3,m=.5*1025*u*u*a*f*(1+x)*1.3,g=m*u/.7/1e6;return{sub:l,surf:c,V:o,S:a,Cf:f,k:x,P:g,LD:e/i,T:t&&t.T||i*.79,ref:t}}var Fn=xe.clamp;function Y(n,t,e=0,i=0,s=0){let r=new we(n,t);return r.position.set(e,i,s),r.castShadow=!0,r.receiveShadow=!0,r}var Xt=(n,t,e,i=16)=>new ds(n,t,e,i),ie=(n,t,e)=>new Kt(n,t,e);function dn(n,t=0,e=0,i=0,s=0,r=0,o=0){return s&&n.rotateX(s),o&&n.rotateZ(o),r&&n.rotateY(r),n.translate(t,e,i),n}function pi(n,t){return Y(Ki(n.map(e=>e.index?e.toNonIndexed():e)),t)}function Qi(n,t=!0){let e=[],i=n[0].length,s=new V,r=new V,o=new V,a=u=>u.reduce((d,f)=>d.add(f),new V).multiplyScalar(1/i),l=n.map(a),c=(u,d,f,p)=>{if(o.crossVectors(s.subVectors(d,u),r.subVectors(f,u)),o.dot(p)<0){let x=d;d=f,f=x}e.push(u.x,u.y,u.z,d.x,d.y,d.z,f.x,f.y,f.z)};for(let u=0;u<n.length-1;u++){let d=n[u],f=n[u+1],p=l[u].clone().add(l[u+1]).multiplyScalar(.5);for(let x=0;x<i;x++){let m=(x+1)%i,g=d[x].clone().add(d[m]).add(f[x]).add(f[m]).multiplyScalar(.25).sub(p);c(d[x],f[x],f[m],g),c(d[x],f[m],d[m],g)}}if(t&&n.length>1){let u=(f,p,x)=>{let m=p.clone().sub(x);for(let g=0;g<i;g++)c(p,f[g],f[(g+1)%i],m)},d=n.length-1;u(n[0],l[0],l[1]),u(n[d],l[d],l[d-1])}let h=new Ie;return h.setAttribute("position",new ce(e,3)),h.computeVertexNormals(),h}function eb(n,t,e,i,s=0){let r=(o,a)=>new V(o,n,a);return s=Math.min(s,(e-t)*.49,i*.98),[r(e,-i+s),r(e,i-s),r(e-s,i),r(t+s,i),r(t,i-s),r(t,-i+s),r(t+s,-i),r(e-s,-i)]}function $p(n,t,e,i,s=0){let r=(o,a)=>new V(n,t+o,a);return s=Math.min(s,e*.98,i*.98),[r(i,-e+s),r(i,e-s),r(i-s,e),r(-i+s,e),r(-i,e-s),r(-i,-e+s),r(-i+s,-e),r(i-s,-e)]}function oe(n){return Qi(n.map(t=>eb(t.y,t.x0,t.x1,t.hz,t.c||0)))}function Wp(n,t,e,i=.03){return n.position.copy(t).addScaledVector(e,i),n.lookAt(t.clone().add(e)),n}function Vu(n,t,e,i=.5){let s=(u,d)=>u+(d-u)*i,r=s(n.y,t.y),o=s(n.x0,t.x0),a=s(n.x1,t.x1),l=s(n.hz,t.hz),c,h;if(e==="f")c=new V(a,r,0),h=new V(t.y-n.y,-(t.x1-n.x1),0);else if(e==="a")c=new V(o,r,0),h=new V(-(t.y-n.y),t.x0-n.x0,0);else{let u=e==="s"?1:-1;c=new V((o+a)/2,r,u*l),h=new V(0,-u*(t.hz-n.hz),u*(t.y-n.y))}return{p:c,n:h.normalize(),x0:o,x1:a,hz:l}}function Ci(n,t,e){let i=new $t,s=e*.42;i.add(Y(Xt(e*.07,e*.1,e*.16,12),n.sup,0,e*.08,0));let r=new $t;r.position.y=e*.16,r.add(Y(Xt(e*.1,e*.1,e*.08,12),n.metal,0,e*.04,0));let o=new $t;return o.position.y=e*.08+s*.5,o.rotation.z=-.26,o.add(Y(ie(e*.07,s,e),n.white,e*.05,0,0)),o.add(Y(ie(e*.1,s*.7,e*.86),n.metal,-e*.04,-s*.05,0)),o.add(Y(ie(e*.05,s*.16,e*1.04),n.dark,e*.05,s*.62,0)),r.add(o),i.add(r),t.push({o:r,s:1.6}),i}function oa(n,t,e=2.2){let i=new $t;i.add(Y(ie(e*.16,e*.12,e*.16),n.sup,0,e*.06,0));let s=new $t;return s.position.y=e*.12,s.add(Y(Xt(e*.03,e*.03,e*.05,8),n.metal,0,e*.025,0)),s.add(Y(ie(e*.07,e*.09,e),n.white,e*.02,e*.09,0)),i.add(s),t.push({o:s,s:2.6}),i}function Ms(n,t){let e=new $t;return e.add(Y(Xt(t*.35,t*.45,t*.6,10),n.sup,0,t*.3,0)),e.add(Y(new Wn(t,14,10),n.white,0,t*1.45,0)),e}function Yn(n,t,e,i,s){return Y(Xt(.025,.05,t,5),n.metal,e,i+t/2,s)}function aa(n,t){let e=new $t;e.add(Y(Xt(t*.45,t*.6,t*.8,12),n.sup,0,t*.4,0)),e.add(Y(ie(t*.9,t*.5,t*1.2),n.sup,0,t*1.05,0));let i=Y(new Wn(t,16,12),n.white,t*.15,t*1.9,0);return i.scale.set(.8,1,1),e.add(i),e}function qp(n){let t=new $t;t.add(Y(Xt(.18,.26,.55,10),n.sup,0,.27,0)),t.add(Y(ie(.35,.12,.85),n.sup,0,.6,0));for(let s of[-.38,.38])t.add(Y(ie(.3,.5,.08),n.sup,0,.85,s));t.add(Y(new Wn(.33,16,12),n.white,0,.95,0));let e=Y(new Rr(.13,12),n.glass,.33,1,-.1);e.rotation.y=Math.PI/2,t.add(e);let i=Y(new Rr(.08,10),n.glass,.33,.97,.13);return i.rotation.y=Math.PI/2,t.add(i),t}function Xp(n,t,e){let i=new $t,{mh:s,L:r}=e,o=(e.x0+e.x1)/2,a=(e.x1-e.x0)/2,l=e.hz,c=(E,N,P)=>({y:E,x0:o-a*N,x1:o+a*N,hz:l*N,c:Math.min(a,l)*N*P}),h=c(0,1,.16),u=c(s*.66,.8,.16),d=c(s*.66,.68,.16),f=c(s*.86,.58,.16);i.add(Y(oe([h,u]),n.sup),Y(oe([d,f]),n.sup)),i.add(Y(oe([{...u,y:u.y-.05},{...u,y:u.y+.12,hz:u.hz+.05,x0:u.x0-.05,x1:u.x1+.05}]),n.sup));for(let E of["f","a","s","p"]){let N=Vu(h,u,E,.62),P=E==="f"||E==="a"?N.hz:(N.x1-N.x0)/2,D=Math.min(P*2*.8,s*.44,Fn(r*.03,1.8,4.6)),B=new $t;B.add(Y(ie(D*1.1,D*1.1,.14),n.sup,0,0,.04),Y(ie(D,D,.1),n.panel,0,0,.13)),i.add(Wp(B,N.p,N.n,.02));let w=Vu(d,f,E,.5),v=E==="f"||E==="a"?w.hz:(w.x1-w.x0)/2,M=Math.min(v*2*.6,(f.y-d.y)*.7),A=new $t;A.add(Y(ie(M*1.12,M*.8,.1),n.sup,0,0,.03),Y(ie(M,M*.68,.08),n.panel,0,0,.09)),i.add(Wp(A,w.p,w.n,.02))}let p=Vu(h,u,"f",.2),x=Math.min(l*.9,2.2);i.add(Y(ie(1.4,.16,x*2),n.sup,p.p.x+.6,p.p.y,0));let m=oa(n,t,Fn(r*.018,1.6,2.8));m.position.set(p.p.x+.75,p.p.y+.08,0),i.add(m);let g=Math.min(a,l)*.42,y=f.y;i.add(Y(oe([{...f,y:y-.02},{...f,y:y+.2,x0:f.x0+.2,x1:f.x1-.2,hz:f.hz-.2}]),n.sup)),i.add(Y(Xt(g,g,s*.07,16),n.panel,o,y+.2+s*.035,0));let C=y+.2+s*.07;i.add(Y(Xt(g*.85,g,.18,16),n.sup,o,C+.09,0)),i.add(Y(Xt(g*.7,g*.7,s*.05,16),n.white,o,C+.18+s*.025,0));let b=C+.18+s*.05,T=Fn(s*.18,1.4,3.8);i.add(Y(Xt(.07,g*.18,T,8),n.metal,o,b+T/2,0));let S=b+T*.4;i.add(Y(ie(.14,.12,g*3),n.metal,o,S,0)),i.add(Yn(n,T*.5,o,S,g*1.4),Yn(n,T*.5,o,S,-g*1.4));let _=oa(n,t,Fn(r*.013,1.1,2));return _.position.set(o,b+T*.68,0),i.add(_),i.add(Y(new Wn(.2,10,8),n.white,o,b+T+.1,0)),i.userData.top=b+T+.3,i}function Yp(n,t,e,i){let s=new $t,r=e*.28,o={y:0,x0:-t/2,x1:t/2,hz:e,c:r},a={y:i,x0:-t/2-t*.1,x1:t/2-t*.32,hz:e*.8,c:r*.8};s.add(Y(oe([o,a]),n.sup)),s.add(Y(oe([{...a,y:i-.02},{...a,y:i+.18,x0:a.x0-.08,x1:a.x1+.08,hz:a.hz+.08}]),n.sup));let l=(a.x0+a.x1)/2,c=a.x1-a.x0;for(let u of[-.22,.2])s.add(Y(ie(c*.3,.12,a.hz*1.2),n.black,l+u*c,i+.15,0));let h=[];for(let u of[1,-1]){let d=i*.35,f=i*.8,p=6,x=(e-a.hz)/i;for(let m=0;m<p;m++){let g=d+(f-d)*(m+.5)/p,y=e-x*g,C=-t*.32-t*.1*(g/i),b=t*.42,T=new Kt(b,(f-d)/p*.55,.05);T.rotateX(-u*Math.atan(x)),T.translate(C+b/2,g,u*(y+.02)),h.push(T)}}return s.add(Y(Ki(h),n.black)),s}function Zp(n,t,e){let i=new $t,{mh:s,L:r}=e,o=(e.x0+e.x1)/2,a=(e.x1-e.x0)/2,l=e.hz,c=(b,T,S=.25)=>({y:b,x0:o-a*T,x1:o+a*T,hz:l*T,c:Math.min(a,l)*T*S}),h=c(0,1),u=c(s*.55,.62),d=c(s*.55,.5),f=c(s*.92,.34);i.add(Y(oe([h,u]),n.sup),Y(oe([d,f]),n.sup));let p=c(s*.55,.78,.3);i.add(Y(oe([{...p,y:s*.55-.18},p]),n.sup));let x=oa(n,t,Fn(r*.02,1.4,2.6));x.position.set(p.x1-.6,p.y,0),i.add(x);let m=aa(n,Fn(r*.008,.45,.9));m.position.set(p.x0+.9,p.y,0),i.add(m);let g=c(s*.92,.48,.3);i.add(Y(oe([{...g,y:g.y},{...g,y:g.y+.2}]),n.sup));let y=Fn(r*.032,1.6,4.4),C=Ci(n,t,y);return C.position.set(o,g.y+.2,0),i.add(C),i.add(Y(ie(.14,.12,l*2.6),n.metal,o+a*.2,s*.8,0)),i.add(Yn(n,s*.3,o+a*.2,s*.8,l*1.2),Yn(n,s*.3,o+a*.2,s*.8,-l*1.2)),i.userData.top=g.y+.2+y*.65,i}function Jp(n,t,e){let i=new $t,{mh:s,L:r,radar:o}=e,a=e.x,l=Fn(r*.008,.12,.45);i.add(Y(oe([{y:0,x0:a-l*1.6,x1:a+l*1.6,hz:l*1.4,c:l*.6},{y:s,x0:a-l*.7,x1:a+l*.7,hz:l*.6,c:l*.25}]),n.sup));let c=s*.72,h=Fn(r*.045,.8,3.2);i.add(Y(ie(l*.8,l*.6,h*2),n.sup,a,c,0)),i.add(Yn(n,s*.45,a,c,h*.95),Yn(n,s*.45,a,c,-h*.95));let u=Ms(n,Fn(r*.009,.18,.5));u.position.set(a-l*2.2,c,h*.55),i.add(u),i.add(Y(ie(l*4.4,l*.4,l*2),n.sup,a-l*1.4,c,h*.55));let d=s;if(o){let f=Fn(r*.045,1.1,2.6),p=Ci(n,t,f);p.position.set(a,s,0),i.add(p),d+=f*.65;let x=oa(n,t,Fn(r*.035,.8,1.8));x.position.set(a+l*1.2,c+.05,0),i.add(x),i.add(Y(ie(l*4,l*.4,l*2.4),n.sup,a+l*1.6,c-.02,0))}else{let f=Fn(r*.08,.9,2.4),p=oa(n,t,f);p.position.set(a,s,0),i.add(p),d+=f*.2}return i.userData.top=d,i}function jp(n,t,e){let i=new $t,s=1.5+t*.037,r=1.1+t*.018,o=.9+t*.0118,a=t>=100?.35:.25,l=t>=70&&t<100,c=r*(l?.3:.14);i.add(Y(Xt(r*.56,r*.6,a,20),n.sup,-s*.05,a/2,0)),i.add(Y(oe([{y:a,x0:-s*.5,x1:s*.5,hz:r/2,c},{y:a+o*.5,x0:-s*.5,x1:s*(l?.36:.32),hz:r/2*.94,c:c*1.1},{y:a+o,x0:-s*.44,x1:s*(l?.02:.08),hz:r/2*(l?.62:.78),c:c*(l?1.3:1)}]),n.sup));let h=t*(t>=70?.062:.07),u=Fn(t*85e-5,.03,.12),d=s*.36,f=a+o*.44,p=new $t;p.position.set(d,f,0),p.rotation.z=.06,i.add(p);let x=(m,g,y,C,b)=>{let T=Y(Xt(g,m,y,12),b);return T.rotation.z=-Math.PI/2,T.position.x=C+y/2,T};return p.add(Y(ie(.3,o*.3,r*.22),n.dark,-.05,0,0)),p.add(x(u*3.2,u*2.6,h*.13,0,n.sup)),p.add(x(u*1.35,u,h,0,n.metal)),l?(p.add(x(u*1.7,u*1.7,h*.12,h*.42,n.metal)),p.add(x(u*1.5,u*1.5,h*.06,h*.94,n.metal))):t<70?p.add(x(u*1.9,u*1.9,h*.55,h*.12,n.metal)):p.add(x(u*1.6,u*1.6,h*.07,h*.2,n.metal)),e&&(i.rotation.y=Math.PI),i.userData.fx={kind:"gun",pv:p,muzzle:h,cal:t,base:i.rotation.y,px:d},i}function Kp(n,t,e){let i=new $t,s=t?1:.6;i.add(Y(Xt(.35*s,.45*s,.4*s,12),n.sup,0,.2*s,0)),i.add(Y(oe([{y:.4*s,x0:-.6*s,x1:.6*s,hz:.45*s,c:.1*s},{y:1*s,x0:-.55*s,x1:.3*s,hz:.36*s,c:.1*s}]),n.sup));let r=Y(Xt(.045*s,.06*s,2*s,8),n.metal,1.35*s,.72*s,-.08*s);if(r.rotation.z=-Math.PI/2+.05,i.add(r),t){let a=Y(Xt(.09,.09,.6,8),n.metal,.75,.72,-.08);a.rotation.z=-Math.PI/2,i.add(a)}i.add(Y(ie(.4*s,.32*s,.3*s),n.sup,.05*s,1.12*s,.32*s));let o=Y(new Ee(.22*s,.18*s),n.glass,.26*s,1.12*s,.32*s);return o.rotation.y=Math.PI/2,i.add(o),e&&(i.rotation.y=Math.PI),i}function la(n){let t=new $t;t.add(Y(Xt(.62,.72,.9,16),n.sup,0,.45,0)),t.add(Y(Xt(.7,.7,.15,16),n.metal,0,.97,0));for(let o of[-.5,.5])t.add(Y(ie(.7,1.1,.16),n.white,.05,1.6,o));t.add(Y(Xt(.38,.38,.95,12).rotateX(Math.PI/2),n.white,-.15,1.65,0)),t.add(Y(Xt(.55,.55,1.25,16),n.white,-.2,2.75,0)),t.add(Y(new Wn(.55,16,8,0,Math.PI*2,0,Math.PI/2),n.white,-.2,3.37,0)),t.add(Y(ie(.5,.45,.62),n.white,.3,2.55,0));let e=new $t;e.position.set(.25,1.75,0),e.rotation.z=.12,t.add(e);let i=Y(Xt(.15,.15,1.9,10),n.metal,1.05,0,0);i.rotation.z=-Math.PI/2,e.add(i);let s=Y(Xt(.19,.19,.12,10),n.metal,1.9,0,0);s.rotation.z=-Math.PI/2,e.add(s);let r=Y(Xt(.28,.28,.9,12),n.white,-.55,-.25,0);return r.rotation.z=-Math.PI/2,e.add(r),t}function Uc(n){let t=new $t;t.add(Y(Xt(.72,.85,.9,16),n.sup,0,.45,0));for(let s of[-.78,.78])t.add(Y(ie(.8,1.2,.18),n.sup,0,1.45,s));let e=new $t;e.add(Y(ie(2.2,1.15,1.3),n.sup));let i=Y(new Ee(1.2,1.05),n.cells,1.101,0,0);return i.rotation.y=Math.PI/2,e.add(i),e.add(Y(ie(.7,.35,.35),n.dark,.6,.72,.35),Y(ie(.7,.35,.35),n.dark,.6,.72,-.35)),e.position.set(0,1.75,0),e.rotation.z=.3,t.add(e),t}function Qp(n,t,e=5){let i=new $t,s=.72,r=.42,o=.3,a=Math.max(1,Math.round(t/8)),l=Math.max(1,Math.floor((e+o)/(2*s+r+o))),c=Math.min(a>=4?4:a>=2?2:1,l),h=Math.ceil(a/c),u=4*s+.3,d=2*s+r,f=h*u+(h-1)*o+.6,p=c*d+(c-1)*o+.6;i.add(Y(oe([{y:-.05,x0:-f/2,x1:f/2,hz:p/2,c:.3},{y:.16,x0:-f/2+.12,x1:f/2-.12,hz:p/2-.12,c:.25}]),n.deckDark));let x=[],m=[],g=[];for(let b=0;b<h;b++)for(let T=0;T<c;T++){if(b*c+T>=a)continue;let S=-f/2+.3+u/2+b*(u+o),_=-p/2+.3+d/2+T*(d+o);for(let E=0;E<4;E++)for(let N of[-1,1])x.push(dn(ie(s*.88,.07,s*.88),S-1.5*s+E*s,.19,_+N*(r/2+s/2))),g.push([S-1.5*s+E*s,_+N*(r/2+s/2)]);m.push(dn(ie(4*s-.1,.09,r*.6),S,.2,_))}let y=pi(x,n.hatch);y.castShadow=!1,i.add(y);let C=pi(m,n.dark);return C.castShadow=!1,i.add(C),i.userData.fx={kind:"vls",cells:g,top:.24},i}function tm(n,t){let e=new $t,i=Math.max(1,t/2),s=Math.min(2,i),r=Math.ceil(i/s),o=.74,a=4.6,l=[];for(let c of[1,-1]){let h=new $t,u=new $t,d=[],f=[];for(let p=0;p<i;p++){let x=(p%s-(s-1)/2)*(o+.06),m=Math.floor(p/s)*(o+.06)+o/2;d.push(dn(ie(o,o,a),x,m,0)),f.push(dn(ie(o*.86,o*.86,.05),x,m,a/2+.02))}u.add(pi(d,n.canister),pi(f,n.dark)),u.add(Y(ie(s*(o+.06)+.2,.12,a*.9),n.metal,0,-.06,0)),u.rotation.x=-.6,u.position.set(0,.7+r*.2,0),h.add(u),l.push({rack:u,x:(s-1)/2*(o+.06),y:o/2,z:a/2}),h.add(Y(ie(s*(o+.06)+.25,.7,.2),n.sup,0,.35,-a*.32),Y(ie(s*(o+.06)+.25,1.8+r*.5,.2),n.sup,0,(1.8+r*.5)/2,a*.05)),h.add(Y(ie(s*(o+.06)+.4,.15,a*.75),n.sup,0,.07,-a*.1)),h.position.x=c*(s*(o+.06)/2+.25),c<0&&(h.rotation.y=Math.PI),e.add(h)}return e.userData.fx={kind:"ssm",racks:l},e}function em(n){let t=new $t;t.add(Y(Xt(.32,.45,.55,12),n.sup,0,.27,0));let e=[],i=[];[[-.31,.78],[.31,.78],[0,1.3]].forEach(([s,r])=>{e.push(dn(Xt(.27,.27,3.3,12),.2,r,s,0,0,Math.PI/2)),i.push(dn(Xt(.3,.3,.12,12),1.86,r,s,0,0,Math.PI/2))}),t.add(pi(e,n.canister),pi(i,n.sup));for(let s of[-.7,.9])t.add(Y(ie(.14,1.15,1.25),n.sup,s,1,0));return t}function nm(n){let t=new $t;t.add(Y(Xt(.3,.38,.45,10),n.sup,0,.22,0));let e=new $t;e.position.set(0,.75,0),e.rotation.z=.7,e.add(Y(ie(.9,.55,.9),n.sup));let i=[];for(let s=0;s<3;s++)for(let r=0;r<3;r++)i.push(dn(Xt(.1,.1,.06,8),.46,-.17+s*.17,-.27+r*.27,0,0,Math.PI/2));return e.add(pi(i,n.dark)),t.add(e),t}function ca(n){let t=new $t;t.add(Y(ie(6.06,2.59,2.44),n.container,0,1.3,0));let e=[];for(let i=-5;i<=5;i++)e.push(dn(ie(.06,2.3,.04),i*.52,1.3,1.23)),e.push(dn(ie(.06,2.3,.04),i*.52,1.3,-1.23));return t.add(pi(e,n.containerDark)),t}function im(n,t=7){let e=new $t,i=t*.18,s=t*.12,r=9,o=[],a=[];for(let c=0;c<=r;c++){let h=c/r,u=h<.6?1:Math.cos((h-.6)/.4*Math.PI/2)*.92+.08,d=(h-.5)*t,f=-s*(h<.7?1:1-(h-.7)/.3*.75),p=i*u;o.push([new V(d,f,0),new V(d,f*.45,p*.85),new V(d,0,p),new V(d,.05,0),new V(d,0,-p),new V(d,f*.45,-p*.85)]),a.push({x:d,z:p,r:t*.042*(h>.85?.85:1)})}e.add(Y(Qi(o),n.boat));for(let c of[1,-1]){let h=a.map(u=>{let d=[];for(let f=0;f<8;f++){let p=f/8*Math.PI*2;d.push(new V(u.x,.08+Math.sin(p)*u.r,c*u.z+Math.cos(p)*u.r))}return d});e.add(Y(Qi(h),n.black))}e.add(Y(ie(t*.14,t*.12,i*.8),n.boat,0,.1+t*.06,0));let l=Y(ie(.04,t*.06,i*.7),n.glass,t*.07,.15+t*.12,0);return l.rotation.z=.4,e.add(l),e.add(Y(ie(t*.1,.3,i*.5),n.dark,-t*.48,.15,0)),e}function Wr(n){let t=new $t,e=[];[[5.2,1.35,.15,.2],[4.6,1.45,.55,.55],[3.6,1.6,.9,.85],[2.2,1.7,1,.95],[-1.2,1.7,1,.95],[-2.4,1.85,.6,.6],[-3.4,2.05,.38,.38],[-8.4,2.35,.22,.25]].forEach(([c,h,u,d])=>e.push($p(c,h,u,d,Math.min(u,d)*.45))),t.add(Y(Qi(e),n.heli)),t.add(Y(oe([{y:2.6,x0:-1.6,x1:1.6,hz:.75,c:.3},{y:3.35,x0:-1.3,x1:.9,hz:.55,c:.25}]),n.heli));let s=Y(ie(1.1,.42,1.5),n.glass,4.2,1.92,0);s.rotation.z=-.6,t.add(s),t.add(Y(oe([{y:2.3,x0:-9.1,x1:-7.9,hz:.1},{y:4.1,x0:-9.7,x1:-9,hz:.08}]),n.heli)),t.add(Y(ie(.7,.08,2.8),n.heli,-7.6,2.4,0));let r=new $t;r.position.set(-9.3,3.4,-.2),t.add(r);let o=[];for(let c=0;c<2;c++)o.push(dn(ie(2.7,.18,.04),0,0,0,0,0,c*Math.PI/2+.5));r.add(pi(o,n.black)),t.add(Y(Xt(.15,.15,.5,8),n.metal,0,3.55,0));let a=new $t;a.position.set(0,3.82,0),t.add(a);let l=[];for(let c=0;c<4;c++)l.push(dn(ie(7.6,.05,.5).translate(3.8,0,0),0,0,0,0,c*Math.PI/2+.45,0));a.add(pi(l,n.black)),a.add(Y(Xt(.3,.3,.2,10),n.metal,0,0,0)),t.userData.fx={kind:"heli",rotor:a,tail:r,alt:17};for(let c of[-1.25,1.25])t.add(Y(ie(1.2,.35,.6),n.heli,-.6,.9,c*.85)),t.add(Y(Xt(.32,.32,.22,12).rotateX(Math.PI/2),n.black,-.6,.32,c));return t.add(Y(Xt(.18,.18,.14,10).rotateX(Math.PI/2),n.black,-6.2,.18,0)),t.add(Y(ie(.12,1.6,.1),n.heli,-6.2,1.1,0)),t}function sm(n){let t=new $t,e=[];[[1.6,.85,.05,.08],[1.2,.9,.3,.35],[-.6,.95,.35,.4],[-1.2,1,.12,.12],[-3.2,1.05,.06,.08]].forEach(([r,o,a,l])=>e.push($p(r,o,a,l,Math.min(a,l)*.4))),t.add(Y(Qi(e),n.heli)),t.add(Y(Xt(.06,.06,.45,8),n.metal,0,1.55,0));let i=new $t;i.position.set(0,1.78,0),t.add(i);let s=[];for(let r=0;r<4;r++)s.push(dn(ie(2.8,.04,.14).translate(1.4,0,0),0,0,0,0,r*Math.PI/2+.3,0));i.add(pi(s,n.black)),t.userData.fx={kind:"heli",rotor:i,tail:null,alt:11},t.add(Y(ie(.06,.6,.04),n.heli,-3.1,1.3,0));for(let r of[-.45,.45])t.add(Y(ie(1.8,.05,.05),n.metal,-.1,.05,r)),t.add(Y(ie(.05,.6,.05),n.metal,.4,.35,r*.8),Y(ie(.05,.6,.05),n.metal,-.6,.35,r*.8));return t}var kc=xe.clamp;function am(n,t,e,i,s){let r=new $t,o=new qi(n.map(([y,C])=>new Et(y,-C))),a=new Fo(o,2);a.rotateX(-Math.PI/2);let l=a.attributes.position,c=[],h=n.map(y=>y[0]),u=n.map(y=>y[1]),d=Math.min(...h),f=Math.max(...h),p=Math.min(...u),x=Math.max(...u);for(let y=0;y<l.count;y++)c.push((l.getX(y)-d)/(f-d),1-(l.getZ(y)-p)/(x-p));a.setAttribute("uv",new ce(c,2)),a.translate(0,t,0);let m=Y(a,i);m.castShadow=!1,r.add(m);let g=new Us(o,{depth:e,bevelEnabled:!1,curveSegments:2});return g.rotateX(-Math.PI/2),g.translate(0,t-e-.02,0),r.add(Y(g,s)),{g:r,box:{x0:d,x1:f,z0:p,z1:x}}}function lm(n){let t=0;for(let e=0;e<=40;e++)t=Math.max(t,n.deckH(e/40));return t}function cm(n,t,e,i,s,r,o){let a=n.map(([c,h])=>new V(c,t,h)),l=n.map(([c,h])=>new V(kc(c,s,r),e,kc(h,-i,i)));return Y(Qi([a,l],!1),o)}function nb(n,t,e){let i=0;for(let s=0;s<n.length;s++){let[r,o]=n[s],[a,l]=n[(s+1)%n.length];if((t-r)*(t-a)>0||r===a)continue;let c=o+(t-r)/(a-r)*(l-o);i=Math.max(i,e*c)}return i}function hm(n,t,e,i,s,r,o,a,l,c,h){let u=nb(i,s,r)+a/2-1.5,d=Math.min(s,e.stemX(l)-1.5),f=Math.max(1,Math.min(c,e.hb(d,l)-.2));n.add(Y(new Kt(a,1,a),t.sup,s,o-.5,r*u));let p=(y,C,b)=>new V(y,C,r*b),x=[p(s-a/2,o-1,u-a/2),p(s+a/2,o-1,u-a/2),p(s+a/2,o-1,u+a/2),p(s-a/2,o-1,u+a/2)],m=[p(d-a*.35,l,f-.3),p(d+a*.35,l,f-.3),p(d+a*.35,l,f+.2),p(d-a*.35,l,f+.2)];n.add(Y(Qi([x,m]),t.sup));let g=h==="c"?la(t):Uc(t);g.position.set(s,o,r*u),n.add(g)}function um(n,t,e,i){let s=t,r=Math.round(t*(n.z1-n.z0)/(n.x1-n.x0)),o=(typeof document!="undefined"?document:null).createElement("canvas");o.width=s,o.height=r;let a=o.getContext("2d"),l=s/(n.x1-n.x0);e(a,(u,d)=>[(u-n.x0)*l,(d-n.z0)*l],l,s,r);let h=new li(o);return h.colorSpace=je,h.anisotropy=8,h}function mi(n,t,e,i,s,r){n.strokeStyle=s,n.lineWidth=i,n.setLineDash(r||[]),n.beginPath(),e.forEach(([o,a],l)=>{let[c,h]=t(o,a);l?n.lineTo(c,h):n.moveTo(c,h)}),n.stroke(),n.setLineDash([])}function dm(n,t,e,i=9e3){for(let s=0;s<i;s++)n.fillStyle=`rgba(255,255,255,${Math.random()*.035})`,n.fillRect(Math.random()*t,Math.random()*e,3,3)}var ha=null;function Wu(n,t=!1){let e=t?"s":"f";if(ha=ha||{},!ha[e]){let o=[],a=(m,g,y,C)=>{let T=[];for(let S=0;S<8;S++){let _=S/8*Math.PI*2;T.push(new V(m,g+Math.sin(_)*C,Math.cos(_)*y))}return T};[[8.6,1.9,.04,.04],[7.4,1.95,.35,.35],[5,2.05,.7,.62],[1,2,1.15,.6],[-4.5,1.95,1.1,.55],[-7.8,1.9,.55,.45]].forEach(m=>o.push(a(...m)));let l=Qi(o),c=new Ie,h=t?6.2:3.8,u=[];for(let m of[1,-1])u.push(2.2,2,0,-3.6,2,m*h,-4.6,2,m*h,2.2,2,0,-4.6,2,m*h,-4.8,2,0);c.setAttribute("position",new ce(u,3)),c.computeVertexNormals();let d=[];for(let m of[1,-1])d.push(dn(new Kt(2.6,2.6,.08),-6.2,3.2,m*.9,m*.35,0,-.2));let f=[];for(let m of[1,-1])f.push(dn(new Kt(2.2,.06,2.2),-7.4,2,m*1.6,0,0,0));let p=[dn(new Kt(.15,1.5,.15),6,1.1,0),dn(new Kt(.2,1.6,.2),-1.5,1.1,1.2),dn(new Kt(.2,1.6,.2),-1.5,1.1,-1.2)],x=m=>{let g=Ki(m.map(y=>{let C=y.index?y.toNonIndexed():y.clone(),b=new Ie;return b.setAttribute("position",C.attributes.position),b}));return g.computeVertexNormals(),g};ha[e]={body:l,wing:x([c,...f]),fin:x(d),gear:x(p)}}let i=new $t,s=ha[e];i.add(Y(s.body,n.jet),Y(s.wing,n.jet),Y(s.fin,n.jet),Y(s.gear,n.dark));let r=Y(new Wn(.55,10,6),n.glass,4.8,2.5,0);return r.scale.set(2.2,.8,.9),i.add(r),i}function ib(n){let t=new $t;t.add(Y(Xt(.9,1,17,10).rotateZ(Math.PI/2),n.jet,0,2.2,0)),t.add(Y(new Kt(3,.25,12.6),n.jet,.8,2.7,0)),t.add(Y(Xt(3.6,3.6,.6,24),n.white,-1,4.6,0)),t.add(Y(new Kt(.4,1.6,.4),n.jet,-1,3.6,0));for(let e of[-2.6,-.9,.9,2.6])t.add(Y(new Kt(1.6,2.4,.1),n.jet,-8,3,e));return t}function sb(n){let t=Wu(n,!0);return t.scale.setScalar(.82),t}function rb(n){let t=new $t;t.add(Y(Xt(1,1.2,15,10).rotateZ(Math.PI/2),n.heli,0,2.2,0)),t.add(Y(new Kt(2.4,.3,9),n.heli,.5,3.4,0)),t.add(Y(new Kt(2.6,2.6,.12),n.heli,-7,3.4,0));for(let e of[-4.5,4.5])t.add(Y(Xt(.6,.6,3,8).rotateZ(Math.PI/2),n.heli,.8,3.4,e));return t}function ob(n,t){let e=Xt(t,t,.3,8);return e.rotateY(Math.PI/8),e.rotateX(Math.PI/2),Y(e,n.panel)}function fm(n,t,e,i,s){let r=new $t,o=[],a=[],l=n.L,c=s.deck,h=t.parts[0];r.add(i.hullMesh(t.parts,t.h.T,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let u=lm(h)+.4,d=Math.max(n.B/2+2,c*.33),f=-(c-d),p=9*Math.PI/180,x=l*.02,m=l*.62,g=[[-l*.012,d*.86],[-l*.012,-d*.7],[l*.1,f*.62],[l*.38,f],[l*.5,f*.97],[l*.6,f*.55],[l*.75,-d*.86],[l*.95,-d*.62],[l*1.035,-d*.28],[l*1.045,d*.08],[l*1.03,d*.46],[l*.88,d*.92],[l*.7,d],[l*.3,d],[l*.05,d*.95]],y=s.elev.map(([k,q])=>({s:k,x:l*q,l:21,w:16})),C=am(g,u,3.2,null,e.sup),b=C.box,T=um(b,2048,(k,q,H,X,J)=>{k.fillStyle="#41464c",k.fillRect(0,0,X,J),dm(k,X,J,14e3);let st=dt=>[dt,d*.1-(dt-x)*Math.tan(p)-c*.12],ht=26,nt=(dt,wt)=>{let[yt,ut]=st(dt);return[yt-wt*Math.sin(p),ut-wt*Math.cos(p)]};mi(k,q,[nt(x,0),nt(m,0)],.5*H,"#f2f2ee",[6*H,4*H]);for(let dt of[-ht/2,ht/2])mi(k,q,[nt(x,dt),nt(m,dt)],.45*H,"#f2f2ee");mi(k,q,[nt(x,-ht/2-2),nt(x,ht/2+2)],.6*H,"#f2f2ee");for(let dt=0;dt<3;dt++)mi(k,q,[nt(l*.11+dt*13,-ht/2),nt(l*.11+dt*13,ht/2)],.25*H,"#bfc3c7");for(let dt of[d*.36,-d*.24])mi(k,q,[[l*.74,dt],[l*1,dt*.86]],.55*H,"#202326");for(let dt of[-6,8])mi(k,q,[nt(l*.36,dt),nt(l*.6,dt)],.55*H,"#202326");if(mi(k,q,[nt(x,-ht/2-3),nt(m,-ht/2-3)],.35*H,"#c9302c",[3*H,3*H]),mi(k,q,[[l*.06,d*.62],[l*.94,d*.62]],.3*H,"#e3b52b"),y.forEach(dt=>{let wt=dt.s==="s"?d-dt.w:dt.s==="p"?f*.92:-dt.w/2,[yt,ut]=q(dt.x-dt.l/2,wt);k.strokeStyle="#d7d9db",k.lineWidth=.3*H,k.strokeRect(yt,ut,dt.l*H,dt.w*H)}),n.num){k.save();let[dt,wt]=q(l*.965,d*.05);k.translate(dt,wt),k.rotate(Math.PI/2),k.font=`900 ${Math.round(11*H)}px Arial, sans-serif`,k.fillStyle="#f2f2ee",k.textAlign="center",k.textBaseline="middle",k.fillText(String(n.num).slice(0,3),0,0),k.restore()}});C.g.children[0].material=new nn({map:T,roughness:.88,metalness:.04}),r.add(C.g),r.add(cm(g,u-3.2,u-11,n.B/2-.5,l*.03,h.stemX(u-11)-2,e.sup)),y.forEach(k=>{if(k.s==="c")return;let q=k.s==="s"?1:-1,H=q*(n.B/2+.6),X=Y(new Ee(k.l*.9,7),e.door,k.x,u-7.5,H);X.rotation.y=q>0?0:Math.PI,X.castShadow=!1,r.add(X)});let S=l*(1-s.island),_=l*s.islandL,E=s.ford?8.5:10,N=d-E/2-1.5,P=s.ford?22:26,D=oe([{y:u,x0:S-_/2,x1:S+_/2,hz:E/2,c:.8},{y:u+P*.55,x0:S-_/2,x1:S+_/2-1,hz:E/2,c:.8}]),B=new $t;B.position.z=N,r.add(B),B.add(Y(D,e.sup)),B.add(Y(oe([{y:u+P*.55,x0:S-_*.42,x1:S+_*.35,hz:E/2*.9,c:.6},{y:u+P*.85,x0:S-_*.4,x1:S+_*.3,hz:E/2*.86,c:.6}]),e.sup)),B.add(Y(oe([{y:u+P*.85,x0:S-_*.15,x1:S+_*.38,hz:E/2*1.02,c:.5},{y:u+P,x0:S-_*.12,x1:S+_*.34,hz:E/2*.98,c:.5}]),e.sup));for(let[k,q,H]of[[u+P*.93,S-_*.12,S+_*.36],[u+P*.72,S-_*.4,S+_*.33]]){for(let J of[1,-1]){let st=Y(new Ee(H-q,1.3),e.win,(q+H)/2,k,J*(E/2*.98+.05));st.rotation.y=J>0?0:Math.PI,st.castShadow=!1,B.add(st)}let X=Y(new Ee(E*.9,1.3),e.win,H+.1,k,0);X.rotation.y=Math.PI/2,X.castShadow=!1,B.add(X)}if(n.num)for(let k of[1,-1]){let q=Y(new Ee(9,4.5),new nn({map:i.hullNumberTex(String(n.num).slice(0,3)),transparent:!0,depthWrite:!1}),S-_*.15,u+P*.33,k*(E/2+.08));q.rotation.y=k>0?0:Math.PI,q.castShadow=!1,B.add(q)}let w=S+_*.05,v;if(s.ford){B.add(Y(oe([{y:u+P,x0:S-_*.3,x1:S+_*.34,hz:E/2*.95,c:.6},{y:u+P+6.5,x0:S-_*.26,x1:S+_*.28,hz:E/2*.85,c:.6}]),e.sup));let k=u+P+3.4,q=_*.31,H=E/2*.9;for(let[X,J]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let st=ob(e,2.6),ht=new V(S+X*q-(X<0?_*.02:0),k,J*H*.55),nt=new V(X,.2,J).normalize();st.position.copy(ht).addScaledVector(nt,.3),st.lookAt(ht.clone().addScaledVector(nt,10)),B.add(st)}v=6.5+7,B.add(Y(Xt(.3,.45,7,8),e.metal,w,u+P+6.5+3.5,0)),B.add(Y(new Kt(.3,.25,6),e.metal,w,u+P+6.5+4.5,0))}else{v=17,B.add(Y(oe([{y:u+P,x0:w-1.6,x1:w+1.6,hz:1.4,c:.4},{y:u+P+v,x0:w-.35,x1:w+.35,hz:.3,c:.1}]),e.metal));for(let H of[.45,.75])B.add(Y(new Kt(.3,.25,9-H*4),e.metal,w,u+P+v*H,0));let k=Ci(e,o,5.6);k.position.set(w,u+P+v,0),B.add(k);let q=Ci(e,o,4.4);q.position.set(S-_*.38,u+P*.85,0),B.add(q);for(let[H,X,J]of[[.3,.86,1.2],[-.1,.92,.9],[.15,1,.8]]){let st=Ms(e,J);st.position.set(S+_*H,u+P*X,-E*.3),B.add(st)}}let M=Ms(e,1.1);M.position.set(S-_*.3,u+P*.85,E*.25),B.add(M),B.add(Yn(e,6,w,u+P+v*.75,3.5),Yn(e,6,w,u+P+v*.75,-3.5));let A=[],R=Math.round(vn(n,"air").n/3.8);for(let k=0;k<9;k++)A.push([l*(.93-k*.05),d-9,-2.3]);for(let k=0;k<8;k++)A.push([l*(.45-k*.045),d-9,-2.3]);for(let k=0;k<6;k++)A.push([l*(.9-k*.05),-d*.5,2.4]);A.slice(0,R).forEach(([k,q,H])=>{if(Math.abs(k-S)<_*.7&&q>0)return;let X=Wu(e);X.position.set(k,u,q),X.rotation.y=H,r.add(X)});for(let k of[d*.36,-d*.24]){let q=Wu(e,!0);q.position.set(l*.8,u,k),r.add(q)}let F=ib(e);F.position.set(l*.66,u,d-10),F.rotation.y=-2.2,r.add(F);let U=Wr(e);U.position.set(l*.18,u,d-9),U.rotation.y=-1.6,r.add(U);let z=Wr(e);z.position.set(l*.12,u,d-9),z.rotation.y=-1.6,z.userData.fx=null,r.add(z);let O=vn(n,"def").c>2?[[.6,1,"c"],[.62,-1,"s"],[.25,1,"s"],[.3,-1,"c"]]:[];for(let[k,q,H]of[[.9,1,"c"],[.88,-1,"s"],[.04,1,"s"],[.06,-1,"c"],...O])hm(r,e,h,g,l*k,q,u-4,7,u-11,n.B/2-.5,H);return r.traverse(k=>{k.userData&&k.userData.fx&&a.push(Object.assign({o:k,home:k.position.clone(),rot:k.rotation.y},k.userData.fx))}),r.userData={fx:a,anim:o,mastTop:u+P+v,xa:S-_/2,xb:S+_/2,length:l,items:[],conflicts:[],deckZ:()=>u},r}function pm(n,t,e,i,s){let r=new $t,o=[],a=[],l=n.L,c=s.deck,h=t.parts[0];r.add(i.hullMesh(t.parts,t.h.T,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let u=lm(h)+.3,d=Math.max(n.B/2,c*.52),f=-(c-d),p=[[-l*.005,d*.96],[-l*.005,f*.96],[l*.8,f],[l*.94,f*.82],[l*1.01,f*.5],[l*1.012,d*.5],[l*.94,d*.82],[l*.8,d]],x=am(p,u,2.4,null,e.sup),m=x.box,g=s.elev.map(([R,F])=>({s:R,x:l*F,l:R==="c"?20:15,w:R==="c"?14:13})),y=f*.42,C=um(m,2048,(R,F,U,z,O)=>{R.fillStyle="#464b51",R.fillRect(0,0,z,O),dm(R,z,O,11e3),mi(R,F,[[l*.02,y],[l*.98,y]],.5*U,"#f2f2ee",[5*U,4*U]),mi(R,F,[[l*.02,y-11],[l*.98,y-11]],.3*U,"#f2f2ee"),mi(R,F,[[l*.02,d-4],[l*.98,d-4]],.3*U,"#e3b52b");let k=s.spots;for(let q=0;q<k;q++){let H=l*(.1+.8*(q+.5)/k),[X,J]=F(H,y),st=7.5*U;R.strokeStyle="#f2f2ee",R.lineWidth=.35*U,R.beginPath(),R.arc(X,J,st,0,7),R.stroke(),R.font=`700 ${Math.round(5*U)}px Arial`,R.fillStyle="#f2f2ee",R.textAlign="center",R.textBaseline="middle",R.save(),R.translate(X,J),R.rotate(Math.PI/2),R.fillText(String(q+1),0,0),R.restore()}if(g.forEach(q=>{let H=q.s==="c"?-q.w/2+y*.2:q.s==="s"?d-q.w:f,[X,J]=F(q.x-q.l/2,H);R.strokeStyle="#d7d9db",R.lineWidth=.3*U,R.strokeRect(X,J,q.l*U,q.w*U)}),n.num){R.save();let[q,H]=F(l*.9,d*.12);R.translate(q,H),R.font=`900 ${Math.round(Math.min(7.5,c*.22)*U)}px Arial`,R.fillStyle="#f2f2ee",R.textAlign="center",R.textBaseline="middle",R.fillText(String(n.num).slice(0,4),0,0),R.restore()}});x.g.children[0].material=new nn({map:C,roughness:.88,metalness:.04}),r.add(x.g),c>n.B+2&&r.add(cm(p,u-2.4,u-8,n.B/2-.4,l*.02,h.stemX(u-8)-1,e.sup));let b=l*s.island,T=l*s.islandL,S=8.5,_=d-S/2-1,E=l>220?19:16,N=new $t;N.position.z=_,r.add(N),N.add(Y(oe([{y:u,x0:b-T/2,x1:b+T/2,hz:S/2,c:.8},{y:u+E*.5,x0:b-T/2+.5,x1:b+T/2-1.2,hz:S/2*.95,c:.7}]),e.sup)),N.add(Y(oe([{y:u+E*.5,x0:b+T*.05,x1:b+T*.44,hz:S/2*.92,c:.6},{y:u+E,x0:b+T*.08,x1:b+T*.4,hz:S/2*.88,c:.6}]),e.sup));for(let R of[1,-1]){let F=Y(new Ee(T*.3,1.2),e.win,b+T*.24,u+E*.88,R*(S/2*.88+.05));F.rotation.y=R>0?0:Math.PI,F.castShadow=!1,N.add(F)}let P=Y(new Ee(S*.8,1.2),e.win,b+T*.4+.08,u+E*.88,0);P.rotation.y=Math.PI/2,P.castShadow=!1,N.add(P);for(let R=0;R<s.funnels;R++){let F=b-T*(.12+R*.26);N.add(Y(oe([{y:u+E*.5,x0:F-3,x1:F+3,hz:S/2*.8,c:.8},{y:u+E*.95,x0:F-3.4,x1:F+1.8,hz:S/2*.7,c:.7}]),e.sup)),N.add(Y(new Kt(3,.2,S*.5),e.black,F-.8,u+E*.95+.05,0))}let D=b+T*.18,B=12;N.add(Y(oe([{y:u+E,x0:D-1.3,x1:D+1.3,hz:1.2,c:.3},{y:u+E+B,x0:D-.3,x1:D+.3,hz:.25,c:.1}]),e.metal)),N.add(Y(new Kt(.3,.25,7),e.metal,D,u+E+B*.6,0));let w=Ci(e,o,4.2);w.position.set(D,u+E+B,0),N.add(w);let v=Ms(e,.9);if(v.position.set(b-T*.42,u+E*.5,1.5),N.add(v),n.num)for(let R of[1,-1]){let F=Y(new Ee(8,4),new nn({map:i.hullNumberTex(String(n.num).slice(0,4)),transparent:!0,depthWrite:!1}),b+T*.25,u+E*.3,R*(S/2+.08));F.rotation.y=R>0?0:Math.PI,F.castShadow=!1,N.add(F)}let M=Y(new Ee(n.B*.62,u*.42),e.door,-.06,t.h.T+u*.21,0);M.rotation.y=-Math.PI/2,M.castShadow=!1,r.add(M),r.add(Y(new Kt(.3,.5,n.B*.66),e.metal,-.1,t.h.T+u*.42+.2,0));let A=s.spots;for(let R=0;R<A;R++){let F=l*(.1+.8*(R+.5)/A),U,z=vn(n,"air"),O=(R+.5)/A;O<z.j?U=sb(e):O<z.j+z.t?U=rb(e):U=Wr(e),R>0&&U.userData.fx&&(U.userData.fx=null),U.position.set(F,u,y),U.rotation.y=Math.PI/2+.6,r.add(U)}for(let[R,F,U]of[[.92,-1,"c"],[.9,1,"s"],[.03,1,"c"],[.03,-1,"s"]])hm(r,e,h,p,l*R,F,u-3.1,6,u-9,n.B/2-.4,U);return r.traverse(R=>{R.userData&&R.userData.fx&&a.push(Object.assign({o:R,home:R.position.clone(),rot:R.rotation.y},R.userData.fx))}),r.userData={fx:a,anim:o,mastTop:u+E+B,xa:b-T/2,xb:b+T/2,length:l,items:[],conflicts:[],deckZ:()=>u},r}function $r(n,t,e=1){let i=new $t,s=(t>=450?14.7:12.6)*e,r=s*1.2,o=s*.27,a=t/1e3*(t>=450?45:50)*.95;i.add(Y(Xt(s*.47,s*.47,1.6,28),n.sup,0,-.6,0)),i.add(Y(oe([{y:0,x0:-r*.5,x1:r*.42,hz:s/2,c:s*.1},{y:o,x0:-r*.48,x1:r*.2,hz:s/2*.93,c:s*.08}]),n.sup));for(let h of[1,-1])i.add(Y(Xt(.45*e,.45*e,2.2*e,10).rotateX(Math.PI/2),n.sup,-r*.28,o*.7,h*(s/2+.8)));let l=new $t;l.position.set(r*.34,o*.45,0),i.add(l);let c=t/1e3*1.1;for(let h of[-s*.27,0,s*.27]){let u=Y(Xt(c*.75,c*1.25,a,14),n.metal);u.rotation.z=-Math.PI/2,u.position.set(a/2,0,h),l.add(u),l.add(Y(new Kt(1.4*e,1.8*e,1.4*e),n.dark,0,0,h))}return l.rotation.z=.035,i.userData.fx={kind:"gun",pv:l,muzzle:a,cal:t,base:0,px:r*.34},i}function rm(n){let t=new $t;t.add(Y(oe([{y:0,x0:-2.4,x1:2.2,hz:1.7,c:.5},{y:2.4,x0:-2.3,x1:1.2,hz:1.5,c:.5}]),n.sup));for(let e of[-.6,.6]){let i=Y(Xt(.09,.13,6.2,8),n.metal,4.2,1.2,e);i.rotation.z=-Math.PI/2,t.add(i)}return t}function om(n){let t=new $t;t.scale.setScalar(1.35),t.add(Y(Xt(1.1,1.2,.9,10),n.sup,0,.45,0));for(let e of[-.45,-.15,.15,.45]){let i=Y(Xt(.05,.05,2.8,6),n.metal,1.4,1.2,e);i.rotation.z=-Math.PI/2+.4,t.add(i)}return t}function mm(n,t,e,i,s){let r=new $t,o=[],a=[],l=n.L,c=t.parts[0],h=s.style==="yamato"?460:406,u=Object.assign({},e,{deck:e.teak});r.add(i.hullMesh(t.parts,t.h.T,{hull:e.paint.hull},{hull:e.hull,deck:e.teak}));let d=v=>c.deckH(kc(v/l,0,1)),f=v=>c.hb(v,c.deckH(kc(v/l,0,1))-.001);{let v=[],A=c.stemX(n.D*.98)-1;for(let F of[1,-1]){let U=null;for(let z=0;z<=160;z++){let O=.5+(A-.5)*z/160,k=d(O),q=F*Math.max(.2,f(O)-.15);v.push(O,k,q,O,k+1,q),U&&v.push(U[0],U[1]+1,U[2],O,k+1,q,U[0],U[1]+.5,U[2],O,k+.5,q),U=[O,k,q]}}let R=new Ie;R.setAttribute("position",new ce(v,3)),r.add(new Ns(R,e.rail))}let[p,x,m]=s.turrets,g=h>=450?1.1:1,y=$r(e,h,g);y.position.set(l*p,d(l*p)+1.6,0),r.add(y);let C=d(l*x)+1.6+3.4;r.add(Y(Xt(6.6*g,6.9*g,4,28),e.sup,l*x,C-2.2,0));let b=$r(e,h,g);b.position.set(l*x,C,0),r.add(b);let T=$r(e,h,g);T.position.set(l*m,d(l*m)+1.6,0),T.rotation.y=Math.PI,T.userData.fx.base=Math.PI,r.add(T);let S=l*(m+.07),_=l*(x-.07),E=d(l*.45),N=f(l*.45)*(s.style==="yamato"?.62:.55);r.add(Y(oe([{y:E-.3,x0:S,x1:_,hz:N,c:2},{y:E+3,x0:S+.5,x1:_-.5,hz:N*.96,c:2}]),e.sup));let P=E+3,D=P;if(s.style==="iowa"){let v=l*.585;r.add(Y(oe([{y:P,x0:v-4,x1:v+4,hz:4.5,c:2.4},{y:P+5,x0:v-4,x1:v+4,hz:4.5,c:2.4}]),e.sup));let M=l*.555,A=[[0,15,9],[5,12,8],[10,10,7],[14.5,8,5.6],[18.5,6,4.4],[22,4.4,3.2]];A.forEach(([X,J,st],ht)=>{let nt=A[ht+1];if(nt&&(r.add(Y(oe([{y:P+X,x0:M-J/2,x1:M+J/2,hz:st/2,c:st*.18},{y:P+nt[0],x0:M-J/2,x1:M+J/2-.4,hz:st/2*.98,c:st*.18}]),e.sup)),r.add(Y(new Kt(J+1.6,.25,st+1.6),e.sup,M,P+nt[0],0)),ht>=2)){let dt=Y(new Ee(st*.9,1.1),e.win,M+J/2+.03,P+nt[0]-1.1,0);dt.rotation.y=Math.PI/2,dt.castShadow=!1,r.add(dt)}});let R=aa(e,1.6);R.position.set(M+1,P+22,0),r.add(R),r.add(Y(new Kt(1.4,1.2,11),e.sup,M+1,P+23.6,0));let F=M-5,U=34;for(let[X,J]of[[1.5,0],[-2,2.4],[-2,-2.4]]){let st=Y(Xt(.3,.45,U-3,8),e.sup);st.position.set(F+X*.5,P+(U-3)/2,J*.5),st.rotation.set(J*.025,0,-X*.02),r.add(st)}r.add(Y(new Kt(.35,.3,10),e.sup,F,P+U-6,0));let z=Ci(e,o,4.6);z.position.set(F,P+U-3,0),r.add(z),D=P+U+2,s.funnels.forEach((X,J)=>{let st=l*X,ht=J?11:13;r.add(Y(oe([{y:P,x0:st-5,x1:st+5,hz:3.6,c:2},{y:P+ht,x0:st-5.2,x1:st+3.8,hz:3.4,c:1.9}]),e.sup)),r.add(Y(oe([{y:P+ht,x0:st-5.4,x1:st+3.6,hz:3.5,c:1.9},{y:P+ht+.8,x0:st-5.6,x1:st+2.6,hz:3.3,c:1.8}]),e.black))});let O=l*.36;r.add(Y(oe([{y:P,x0:O-7,x1:O+7,hz:N*.6,c:1.5},{y:P+6,x0:O-5,x1:O+6,hz:N*.5,c:1.5}]),e.sup));let k=aa(e,1.4);k.position.set(O-2,P+6,0),r.add(k),r.add(Y(Xt(.35,.5,20,8),e.sup,O+3,P+6+10,0)),r.add(Y(new Kt(.3,.3,8),e.sup,O+3,P+22,0));let q=vn(n,"refit"),H=q&&q.mis?3:5;if(q&&q.mis){for(let X of[1,-1])for(let J=0;J<4;J++){let st=Y(new Kt(6.2,2.2,2.6),e.sup,l*(.335+J%2*.03),P+1.1+(J>1?2.3:0),X*(N-3.2));r.add(st)}for(let X of[1,-1]){let J=Y(new Kt(5.2,1.6,2.4),e.canister,l*.47,P+9.5,X*3.3);J.rotation.z=.5,r.add(J)}for(let[X,J,st]of[[.6,1,10],[.6,-1,10],[.37,1,6],[.37,-1,6]]){let ht=la(e);ht.position.set(l*X,P+st,J*4.2),r.add(ht)}}for(let X of[1,-1])for(let J=0;J<H;J++){let st=l*(.4+J*.045)+(H<5?l*.09:0),ht=rm(e);ht.scale.setScalar(1.35),ht.position.set(st,J===2?P+3:P,X*(N-2.2)),ht.rotation.y=X*(J<2?-.9:-1.2)*(J<3?1:-1)*0+(X>0?-Math.PI/2.4:Math.PI/2.4),r.add(ht)}}else{let v=l*.545,M=[[0,18,14],[6,14,11.5],[12,11,9.5],[18,9,8],[24,7.4,6.8],[29,6,5.6],[33,4.6,4.4]];M.forEach(([H,X,J],st)=>{let ht=M[st+1];if(ht&&(r.add(Y(oe([{y:P+H,x0:v-X/2,x1:v+X/2,hz:J/2,c:J*.32},{y:P+ht[0],x0:v-ht[1]/2-.4,x1:v+ht[1]/2+.4,hz:ht[2]/2+.3,c:J*.3}]),e.sup)),st%2===1&&r.add(Y(oe([{y:P+ht[0]-.2,x0:v-X/2-.8,x1:v+X/2+.8,hz:J/2+.8,c:J*.3},{y:P+ht[0],x0:v-X/2-.8,x1:v+X/2+.8,hz:J/2+.8,c:J*.3}]),e.sup)),st>=3)){let nt=Y(new Ee(J*.7,.9),e.win,v+X/2+.05,P+H+2.2,0);nt.rotation.y=Math.PI/2,nt.castShadow=!1,r.add(nt)}});let A=P+33;r.add(Y(new Kt(3,2.4,4),e.sup,v,A+1.2,0)),r.add(Y(Xt(.7,.7,15,10).rotateX(Math.PI/2),e.sup,v-.6,A+2.8,0));let R=aa(e,1.6);R.position.set(v+1.6,A+2.4,0),r.add(R),r.add(Y(Xt(.25,.3,8,6),e.sup,v-1.6,A+6,0)),D=A+10;let F=l*s.funnels[0],U=(H,X,J,st)=>({y:P+H,x0:F-J/2-X,x1:F+J/2-X,hz:st/2,c:st*.42});r.add(Y(oe([U(0,0,14,10.5),U(9,3.2,11.5,8.6),U(16,6.4,9,7)]),e.sup)),r.add(Y(oe([U(16,6.4,9.2,7.2),U(17,6.8,9.2,7.2)]),e.black));let z=l*.4;r.add(Y(oe([{y:P,x0:z-5,x1:z+5,hz:4,c:1.5},{y:P+8,x0:z-3.5,x1:z+3.5,hz:3,c:1.2}]),e.sup)),r.add(Y(Xt(.4,.6,22,8),e.sup,z-6,P+11,0)),r.add(Y(new Kt(.3,.3,10),e.sup,z-6,P+18,0));let O=$r(e,155,.56);O.position.set(l*.6,P+1.2,0),r.add(O),O.userData.fx=null;let k=$r(e,155,.56);k.position.set(l*.335,P+1.2,0),k.rotation.y=Math.PI,r.add(k),k.userData.fx=null;let q=vn(n,"refit");if(q&&q.sec>=4)for(let H of[1,-1]){let X=$r(e,155,.5);X.position.set(l*.47,P+.6,H*(N-4.5)),X.rotation.y=H>0?-Math.PI/2.2:Math.PI/2.2,X.userData.fx=null,r.add(X)}for(let H of[1,-1]){let X=l*.06,J=Y(new Kt(19,.8,1.1),e.metal,X,d(X)+1,H*f(X)*.55);J.rotation.y=H*.35,r.add(J)}r.add(Y(Xt(.5,.7,6,8),e.sup,1.5,d(1.5)+3,0));{let H=Y(new Kt(14,.5,.5),e.sup,7.5,d(1.5)+6.5,0);H.rotation.z=.35,r.add(H)}for(let[H,X]of[[l*.1,3.5],[l*.1,-3.5]]){let J=new $t;J.add(Y(Xt(.6,.6,9,8).rotateZ(Math.PI/2),e.heli,0,2.2,0),Y(new Kt(2,.15,11),e.heli,.6,3,0),Y(new Kt(6,.5,.5),e.heli,0,.6,1.6),Y(new Kt(6,.5,.5),e.heli,0,.6,-1.6)),J.position.set(H,d(H),X),J.rotation.y=.2,r.add(J)}for(let H of[1,-1])for(let X=0;X<3;X++){let J=rm(e);J.scale.setScalar(1.15),J.position.set(l*(.44+X*.04),P,H*(N-2.4)),J.rotation.y=H>0?-Math.PI/2.3:Math.PI/2.3,r.add(J)}}let B=vn(n,"refit"),w=B&&B.aa>600?16:B&&B.mis?4:8;for(let v of[1,-1])for(let M=0;M<w;M++){let A=om(e),R=M>=8;A.position.set(l*(.36+M%8*.03+(R?.015:0)),E+3.05+0,v*(N-.9-(R?2.4:0))),A.rotation.y=v>0?-Math.PI/2:Math.PI/2,r.add(A)}if(B&&B.aa>600)for(let v of[1,-1])for(let M=0;M<10;M++){let A=om(e);A.position.set(l*(.7+M*.022),d(l*(.7+M*.022))+.1,v*(f(l*(.7+M*.022))-1.6)),r.add(A)}return r.add(Y(Xt(.08,.1,6,6),e.metal,l*.995,d(l*.99)+3,0),Y(Xt(.08,.1,6,6),e.metal,1,d(1)+3,0)),r.traverse(v=>{v.userData&&v.userData.fx&&a.push(Object.assign({o:v,home:v.position.clone(),rot:v.rotation.y},v.userData.fx))}),r.userData={fx:a,anim:o,mastTop:D,xa:S,xb:_,length:l,items:[],conflicts:[],deckZ:d},r}function gm(n,t,e,i){let s=new $t,r=[],o=[],a=n.L,l=Hu*n.B,c=Gu(a,l),h=90,u=[];for(let A=0;A<=h;A++){let R=A/h*a;u.push(new Et(Math.max(.001,c(R)),R))}let d=new No(u,56);d.rotateZ(-Math.PI/2),d.translate(0,l/2,0);let f=d.attributes.position,p=[],x=t.T,m=new ne("#1c1f22"),g=new ne("#2a2e31");for(let A=0;A<f.count;A++){let R=f.getY(A)<x-.1?g:m;p.push(R.r,R.g,R.b)}d.setAttribute("color",new ce(p,3)),d.computeVertexNormals(),s.add(Y(d,e.subBody));let y=a*.22,C=a*.86;s.add(Y(oe([{y:l-.35,x0:y,x1:C,hz:l*.16,c:.5},{y:l+.12,x0:y+5,x1:C-4,hz:l*.13,c:.45}]),e.subHull));let b=a*i.sail,T=a*.105,S=5.2,_=1.05,E=new $t;s.add(E);let N=(A,R)=>({y:A,x0:b-T/2*R,x1:b+T/2*R,hz:_*(.92+.08*R),c:_*.95});E.add(Y(oe([N(l-.3,1.04),N(l+S*.5,1),N(l+S,.94)]),e.subHull)),E.add(Y(oe([N(l+S,.94),{...N(l+S+.25,.9),hz:_*.7}]),e.subHull));for(let A of[1,-1]){let U=Y(new Kt(2.4,.22,2.8),e.subHull,b+T*.18,l+S*.6,A*(_+1.4));s.add(U)}for(let[A,R,F]of[[.28,3.2,.22],[.12,2.4,.3],[-.05,2,.18],[-.2,1.5,.26]])s.add(Y(Xt(F*.8,F,R,8),e.subHull,b+T*A,l+S+R/2,0));let P=Fc(n).n;for(let A=0;A<Math.ceil(P/2);A++)for(let R of[-.95,.95]){let F=Y(Xt(.85,.85,.08,18),e.hatch,b-T*.62-A*2.3,l+.16,R);F.castShadow=!1,s.add(F)}let D=a*.05,B=a*.08,w=c(D+B*.3);for(let[A,R]of[[0,3.1],[Math.PI/2,3.6],[Math.PI,3.6],[-Math.PI/2,3.6]]){let F=new Ie,U=w*.6,z=w+R,O=[0,U,0,B,U,0,B*.55,z,0,0,U,0,B*.55,z,0,-B*.1,z,0];F.setAttribute("position",new ce(O,3)),F.computeVertexNormals();let k=new we(F,e.subFin);k.position.set(D,l/2,0),k.rotation.x=A,k.castShadow=!0,s.add(k)}let v=new $t;v.position.set(-.3,l/2,0),v.rotation.z=Math.PI/2,s.add(v);let M=new $t;v.add(M),M.add(Y(Xt(.55,.05,2.2,14),e.bronze,0,1,0));for(let A=0;A<7;A++){let R=Y(new Kt(1.3,.1,.6).translate(.85,0,0),e.bronze,0,.3,0);R.rotation.set(.5,A/7*Math.PI*2,0,"YXZ"),M.add(R)}return r.push({o:M,s:1.4}),s.traverse(A=>{A.userData&&A.userData.fx&&o.push(Object.assign({o:A,home:A.position.clone(),rot:A.rotation.y},A.userData.fx))}),s.userData={fx:o,anim:r,mastTop:l+S+3.2,xa:b-T/2,xb:b+T/2,length:a,items:[],conflicts:[],deckZ:()=>l+.35},s}function xm(n){let{x0:t,x1:e,yb:i,yt:s=i,z0:r,z1:o,fx:a=0,ax:l=0,ybf:c=i,ytf:h=s}=n,u=new Kt(1,1,1),d=u.attributes.position;for(let f=0;f<d.count;f++){let p=d.getX(f),x=d.getY(f),m=d.getZ(f),g=x>0,y=p>0,C=y?g?e-a:e:g?t+l:t,b=y?g?h:c:g?s:i;d.setXYZ(f,C,g?o:r,Math.sign(m)*b)}return u.computeVertexNormals(),u}function qr(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new li(i);return s.colorSpace=je,s.anisotropy=8,s}function _m(n){return qr(512,256,(t,e,i)=>{t.clearRect(0,0,e,i),t.font='900 200px "Arial Black", Impact, Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=14,t.strokeStyle="rgba(10,12,14,.9)",t.strokeText(n,e/2,i/2+6),t.fillStyle="#f2f2ee",t.fillText(n,e/2,i/2+6)})}function ab(n){return qr(1024,128,(t,e,i)=>{t.clearRect(0,0,e,i),t.font="700 84px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ecebe6",t.fillText(n.toUpperCase(),e/2,i/2+4)})}function lb(n,t){return qr(1024,Math.round(1024*t/n),(e,i,s)=>{e.fillStyle="#3b4046",e.fillRect(0,0,i,s);for(let r=0;r<4e3;r++)e.fillStyle=`rgba(255,255,255,${Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*s,3,3);e.strokeStyle="#f1f1ec",e.lineWidth=8,e.strokeRect(14,14,i-28,s-28),e.beginPath(),e.moveTo(14,s/2),e.lineTo(i-14,s/2),e.setLineDash([40,30]),e.stroke(),e.setLineDash([]),e.strokeStyle="#f2c230",e.lineWidth=10,e.beginPath(),e.arc(i*.52,s/2,Math.min(s*.36,i*.3),0,Math.PI*2),e.stroke(),e.strokeStyle="#f1f1ec",e.lineWidth=8,e.beginPath(),e.moveTo(i*.52-30,s/2-40),e.lineTo(i*.52-30,s/2+40),e.moveTo(i*.52+30,s/2-40),e.lineTo(i*.52+30,s/2+40),e.moveTo(i*.52-30,s/2),e.lineTo(i*.52+30,s/2),e.stroke()})}function vm(n,t,e){let i=fi(n);if(i&&i.v.type!=="combatant"){let W={hullMesh:Uu,hullNumberTex:_m,canvasTex:qr},j=i.v.look||{};if(i.v.type==="sub")return gm(n,t,e,j);if(i.v.type==="carrier")return fm(n,t,e,W,j);if(i.v.type==="lhd")return pm(n,t,e,W,j);if(i.v.type==="bb")return mm(n,t,e,W,j)}let s=i&&i.v.look||{},r=new $t,o=[],a=t.parts,l=t.h.T,c=n.L,h=n.D,u=n.hull==="mono",d=c<50;r.add(Uu(a,l,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let f=a[0],p=W=>{let j=W/c;return n.hull==="cat"?j<.72?n.B/2:n.B/2*(1-.55*Math.pow((j-.72)/.28,1.4)):j<.5?n.B/2*.98:j<.72?xe.lerp(n.B/2*.98,f.hb(W,h*.999),(j-.5)/.22):f.hb(W,f.deckH(j)-.001)},x=W=>u?f.deckH(Math.min(1,Math.max(0,W/c))):Math.max(h,n.hull==="tri"?f.deckH(W/c):0),m=W=>u?f.hb(W,f.deckH(W/c)-.001):p(W);if(!u){let W=new qi,j=40,at=[];for(let mt=0;mt<=j;mt++)at.push(mt/j*c*(n.hull==="cat"?.97:.86));W.moveTo(0,-p(0)),at.forEach(mt=>W.lineTo(mt,-p(mt))),[...at].reverse().forEach(mt=>W.lineTo(mt,p(mt)));let ft=n.hull==="cat"?h*.62:h*.66,Rt=new Us(W,{depth:h-ft,bevelEnabled:!1});Rt.rotateX(Math.PI/2),Rt.translate(0,h,0),r.add(Y(Rt,e.sup))}if(c>=14&&!n.crewless){let W=[],j=d?.75:1,at=u?f.stemX(h*.98)-.6:c*(n.hull==="cat"?.95:.84),ft=.25,Rt=Math.max(12,Math.round((at-ft)/1.5));for(let kt of[1,-1]){let St=null;for(let Gt=0;Gt<=Rt;Gt++){let Qt=ft+(at-ft)*Gt/Rt,me=x(Qt),Be=kt*Math.max(.2,m(Qt)-.12),qe=[Qt,me,Be];if(W.push(Qt,me,Be,Qt,me+j,Be),St)for(let He of[j,j*.5])W.push(St[0],St[1]+He,St[2],Qt,me+He,Be);St=qe}if(kt===1){let Gt=x(ft),Qt=Math.max(.2,m(ft)-.12);for(let me of[j,j*.5])W.push(ft,Gt+me,Qt,ft,Gt+me,-Qt)}}let mt=new Ie;mt.setAttribute("position",new ce(W,3));let Ft=new Ns(mt,e.rail);r.add(Ft)}let g=(W,j,at=0,ft=0)=>(W.position.set(j,x(j)+ft,at),r.add(W),W),y=n.off||{},C=[],b=(W,j)=>(W.traverse(at=>{at.userData.slot=j}),W),T=(W,j,at)=>{j.forEach(ft=>b(ft,W)),C.push({slot:W,objs:j,base:at})},S=n.eq.AF||"none",_=S==="heli"?Math.min(26,c*.2):S==="helideck"?Math.min(20,c*.2):S==="uav"?Math.min(13,c*.16):S==="bay"?15:Math.max(5,c*.1),E=S==="heli"?Math.min(15,c*.11):S==="uav"?Math.min(8,c*.08):0,N=c*.01,P=N+_,D=P+E,B=d?c*.6:c*.64,w=s.split?["M1"]:["M1","M2"],v=["M1","M2"].map(W=>on[w.includes(W)&&n.eq[W]||"none"]),M=Math.max(v[0].len+v[1].len+4,c*.1),A=D+M;B-A<c*.16&&(A=B-c*.16,M=Math.max(2,A-D)),d&&(A=Math.min(A,c*.38)),s.house&&(A=Math.min(A,B-c*s.house));let R=B-A,F=W=>Math.max(.6,m(W)-(d?.35:.6)),U=x(A),z=x(B),O=c<30?0:c<50?1:c<100?2:c<145?3:4,k=s.levels||[1,1,2,2,3][O],q=O<=1?2.2:O===2?2.5:2.7,H=k*q,X=Math.min(F(A),F(B))*(u?1:.55),J=Math.min(U,z),st=J-.3,ht=X*.1/(H+.3),nt=W=>X-ht*(W-st),dt=n.eq.M==="spy"&&O>0,wt=O===0?1.2:H*.27,yt=dt?Math.min(X*.42,3.8):Math.min(X*.14,1.2),ut=J+H,$=nt(ut);r.add(Y(oe([{y:st,x0:A,x1:B,hz:nt(st),c:yt},{y:ut,x0:A+.3,x1:B-wt,hz:$,c:yt*.9}]),e.sup));let rt=q*1.05,it=O===0?B:B-wt-.5,Tt=O===0?R*.75:xe.clamp(R*(O===1?.45:.3),4,Math.min(10,it-A-1)),Mt=it-Tt,Ht=ut+(O===0?0:rt),Ut=ut-.05,qt=O===0?wt:rt*.28,Vt=$*.99,re=xe.clamp(Tt*.4,2.2,3.6);O>0&&(r.add(Y(oe([{y:Ut,x0:it-re,x1:it,hz:Vt,c:.3},{y:Ht,x0:it-re+.1,x1:it-qt,hz:Vt*.95,c:.25}]),e.sup)),r.add(Y(oe([{y:Ut,x0:Mt,x1:it-re+.3,hz:$*.72,c:.4},{y:Ht,x0:Mt+.25,x1:it-re+.3,hz:$*.66,c:.35}]),e.sup)),r.add(Y(oe([{y:Ht-.02,x0:it-re,x1:it-qt+.45,hz:Vt*.97,c:.3},{y:Ht+.14,x0:it-re,x1:it-qt+.45,hz:Vt*.97,c:.3}]),e.sup)));{let W=O===0?st:Ut,j=Ht-W,at=O===0?.8:O===1?.95:1.2,ft=Ht-.22-at/2,Rt=(ft-W)/j,mt=it-qt*Rt,Ft=O===0?ht:Vt*.05/j,kt=(O===0?nt(ft)-yt*.5:Vt-Vt*.05*Rt)-.25,St=Math.atan2(qt,j),Gt=Y(new Ee(kt*2,at),e.win,mt+.03,ft,0);Gt.castShadow=!1,Gt.rotation.y=Math.PI/2,Gt.rotateX(-St),r.add(Gt);let Qt=[],me=Math.max(3,Math.round(kt*2/1.15));for(let qe=1;qe<me;qe++)Qt.push(new Kt(.06,at,.09).rotateZ(St).translate(mt+.06,ft,-kt+2*kt*qe/me));let Be=O===0?Math.min(R*.35,4):re-.5;for(let qe of[1,-1]){let He=O===0?nt(ft):Vt-Vt*.05*Rt,Ce=mt-qt*.2-Be/2-.2,ke=Y(new Ee(Be,at),e.win,Ce,ft,qe*(He+.03));ke.castShadow=!1,ke.rotation.y=qe>0?0:Math.PI,ke.rotateX(-Math.atan(Ft)),r.add(ke);for(let Qe=1;Qe<Math.max(2,Math.round(Be/1.15));Qe++)Qt.push(new Kt(.09,at,.06).translate(Ce-Be/2+Be*Qe/Math.max(2,Math.round(Be/1.15)),ft,qe*(He+.05)))}r.add(Y(Ki(Qt),e.sup))}if(O>0){let W=[];for(let at of[.22,.55])for(let ft=0;ft<Math.min(k,2);ft++){let Rt=A+R*at+ft*2.2,mt=J+ft*q+.95;for(let Ft of[1,-1]){let kt=new Ee(.75,1.75);kt.rotateX(-Ft*Math.atan(ht)),Ft<0&&kt.rotateY(Math.PI),kt.translate(Rt,mt,Ft*(nt(mt)+.02)),W.push(kt)}}let j=Y(Ki(W),e.door);j.castShadow=!1,r.add(j)}let K=n.eq.M||"navrad",Me=Ht,ae=O===0?B-R*.45:Mt+Tt*.35,Ae=Mt,Lt=0;if(K==="aesa"&&O>0){let W=xe.clamp(R*.17,2,O>=4?5.8:5),j=Math.min($*.86,O>=4?6:5.2),at=xe.clamp(c*(O>=4?.1:.09),d?4.5:6,17)+rt;ae=Mt+.4-W,Ae=ae-W,Lt=j;let ft=Xp(e,o,{x0:ae-W,x1:ae+W,hz:j,mh:at,L:c});ft.position.y=ut-.05,r.add(ft),Me=ut+ft.userData.top}else if(K==="spy"&&O>0){let W=J+H*.55,j=(W-st)/(ut-st),at=yt*(1-.1*j),ft=nt(W),Rt=Math.min(at*.6,2.1),mt=B-wt*j,Ft=A+.3*j,kt=new V,St=s.aftUp?q:0;if(St){let Ce=A+.3,ke=A+Math.min(R*.32,9);r.add(Y(oe([{y:ut-.1,x0:Ce,x1:ke,hz:$*.98,c:yt*.85},{y:ut+St,x0:Ce+.3,x1:ke,hz:$*.94,c:yt*.8}]),e.sup))}for(let[Ce,ke]of[[mt-at/2,1],[Ft+at/2,-1]])for(let Qe of[1,-1]){let Ln=new V(Ce,W+(ke<0?St:0),Qe*(ft-at/2-(ke<0&&St?ht*St:0)));kt.set(ke,ke>0?wt/(ut-st)*.7+.05:.05,Qe).normalize();let vi=Y((()=>{let Jn=Xt(Rt,Rt,.3,8);return Jn.rotateY(Math.PI/8),Jn.rotateX(Math.PI/2),Jn})(),e.panel);vi.position.copy(Ln).addScaledVector(kt,.12),vi.lookAt(Ln.clone().addScaledVector(kt,10)),r.add(vi);let Js=Y((()=>{let Jn=Xt(Rt*1.08,Rt*1.08,.18,8);return Jn.rotateY(Math.PI/8),Jn.rotateX(Math.PI/2),Jn})(),e.sup);Js.position.copy(Ln).addScaledVector(kt,.02),Js.lookAt(Ln.clone().addScaledVector(kt,10)),r.add(Js)}let Gt=xe.clamp(c*.105,10,18),Qt=Mt-.5,me=new V(Qt-Gt*.22,ut+Gt,0),Be=(Ce,ke,Qe)=>{let Ln=ke.clone().sub(Ce),vi=Y(Xt(Qe*.7,Qe,Ln.length(),8),e.sup);vi.position.copy(Ce).add(ke).multiplyScalar(.5),vi.quaternion.setFromUnitVectors(new V(0,1,0),Ln.normalize()),r.add(vi)};Be(new V(Qt+1.2,ut,0),me,.45);for(let Ce of[1,-1])Be(new V(Qt-3.4,ut,Ce*Math.min($*.6,2.6)),me,.4);for(let Ce of[.55,.82]){let ke=Qt+1.2-(Qt+1.2-me.x)*Ce;r.add(Y(new Kt(.3,.25,Ce>.6?6:8),e.sup,ke,ut+Gt*Ce,0)),r.add(Yn(e,3.5,ke,ut+Gt*Ce,Ce>.6?2.8:3.8),Yn(e,3.5,ke,ut+Gt*Ce,Ce>.6?-2.8:-3.8))}let qe=Ci(e,o,1.8);qe.position.set(Qt+1.2-(Qt+1.2-me.x)*.55+1,ut+Gt*.55+.15,0),r.add(qe),r.add(Y(Xt(.14,.2,4.5,6),e.sup,me.x,me.y+2.2,0));let He=Ms(e,.55);He.position.set(me.x,me.y+.1,0),r.add(He),ae=Qt,Ae=Qt-3.6,Lt=0,Me=me.y+4.5}else if(K==="radar2d"&&!d){let W=Math.min(R*.12,3.2),j=Math.min($*.55,3),at=xe.clamp(c*.075,4,10)+rt;ae=Mt+.4-W,Ae=ae-W,Lt=j;let ft=Zp(e,o,{x0:ae-W,x1:ae+W,hz:j,mh:at,L:c});ft.position.y=ut-.05,r.add(ft),Me=ut+ft.userData.top}else{let W=K==="radar2d",j=W?xe.clamp(c*.085,2.2,5):xe.clamp(c*.07,1.4,6),at=Jp(e,o,{x:ae,mh:j,L:c,radar:W});at.position.y=Ht-.05,r.add(at),Me=Ht+at.userData.top}if(!d){let W=xe.clamp(c*.006,.4,.8),j=Lt>0&&$-Lt>W*2.2;for(let at of[1,-1]){let ft=Ms(e,W);ft.position.set(j?ae:Mt+.9,j?ut:Ht,at*(j?(Lt+$)/2:$*.5)),r.add(ft),r.add(Yn(e,xe.clamp(c*.05,3,7),Mt+.4,Ht,at*$*.55))}}let Fe=0;if(E>0&&s.split){let W=x(P),j=6,at=F(P)*.94,ft=at*.3;for(let Rt of[1,-1]){let mt=Rt*(at-ft),Ft=oe([{y:W-.25,x0:P,x1:D+.5,hz:ft,c:.4},{y:W+j,x0:P+.25,x1:D+.2,hz:ft*.9,c:.35}]);Ft.translate(0,0,mt),r.add(Y(Ft,e.sup));let kt=Y(new Ee(ft*1.5,j*.8),e.door,P+.06,W+j*.4-.05,mt);kt.rotation.y=-Math.PI/2,kt.castShadow=!1,r.add(kt)}if(Fe=W+j,n.eq.M2&&n.eq.M2!=="none"){let Rt=P+E*.5,mt=Ss(n.eq.M2,e,o,at-2*ft);mt&&(mt.position.set(Rt,W,0),r.add(mt))}if(n.eq.H&&n.eq.H!=="none"){let Rt=Ss(n.eq.H,e,o,3);Rt&&(Rt.position.set(P+E*.6,Fe,at-ft),r.add(Rt))}}else if(E>0){let W=S==="heli",j=x(P),at=W?6:3.8,ft=Math.min(F(P)*(u?.94:.62),W?7.4:4.6),Rt=Math.min(ft*.14,1.1);r.add(Y(oe([{y:j-.25,x0:P,x1:D+.5,hz:ft,c:Rt},{y:j+at,x0:P+.25,x1:D+.2,hz:ft*.9,c:Rt*.8}]),e.sup));let mt=ft*1.45,Ft=at*.8,kt=Y(new Ee(mt,Ft),e.door,P+.06,j+Ft/2-.05,0);kt.rotation.y=-Math.PI/2,kt.rotateX(-.04),kt.castShadow=!1,r.add(kt);let St=[];for(let Gt=1;Gt<7;Gt++)St.push(new Kt(.04,.05,mt*.98).translate(P+.03,j+Ft*Gt/7-.05,0));if(St.push(new Kt(.12,.25,mt+.4).translate(P+.02,j+Ft+.08,0)),r.add(Y(Ki(St),e.sup)),Fe=j+at,n.eq.H&&n.eq.H!=="none"){let Gt=P+E*.55,Qt=Ss(n.eq.H,e,o,F(D));r.add(Y(oe([{y:Fe-.05,x0:Gt-2.2,x1:Gt+2.2,hz:2.1,c:.6},{y:Fe+.55,x0:Gt-2,x1:Gt+2,hz:1.9,c:.5}]),e.sup)),Qt&&(Qt.position.set(Gt,Fe+.55,0),r.add(Qt))}}let te=["M1","M2"].some(W=>n.eq[W]==="bay"),ee=E>0&&!te&&A-D>3,G=ee?Math.max(x(D),x(A))+q*(s.house?2:1):0,I=ee?Math.min(X,F(D)*(u?.94:.62)):0;if(ee){let W=Math.min(x(D),x(A))-.3,j=I*.1/(H+.3);r.add(Y(oe([{y:W,x0:D+.3,x1:A+.3,hz:I,c:.3},{y:G,x0:D+.3,x1:A+.3,hz:I-j*(G-W),c:.3}]),e.sup)),r.add(Y(new Kt(A-D,.04,(I-j*(G-W))*1.9).translate((A+D)/2+.3,G+.01,0),e.deckDark))}let ot=W=>ee&&W>D-1&&W<A+1?G-x(W):0;if(!d){let W=Ae-.8,j=O>=4?2:1,at=$*(O>=4?.4:.46),ft=xe.clamp(c*.04,2.5,7),Rt=xe.clamp(R*(j===2?.16:.24),3,10),mt=s.funnelGap?s.funnelGap*c:1.2,Ft=W-(A+1);!s.funnelGap&&j*Rt+(j-1)*1.2>Ft&&(Rt=Math.max(2.4,(Ft-(j-1)*1.2)/j)),s.funnelGap&&(Rt=Math.min(Rt,7));for(let kt=0;kt<j;kt++){let St=W-Rt/2-kt*(Rt+mt),Gt=St-Rt/2>A-.5,Qt=Gt?ut-.05:ee&&St>D?G-.05:x(St),me=Yp(e,Rt,Gt?at:Math.min(at,I*.75||at),ft*(kt?.92:1)+(Gt?0:ut-Qt)*.55);me.position.set(St,Qt,0),r.add(me)}}if(S==="heli"||S==="helideck"||S==="uav"){let W=F(N+_/2)*2*.98,j=Y(new Ee(_,W),new nn({map:lb(_,W),roughness:.85,metalness:.05}));j.rotation.x=-Math.PI/2,j.position.set(N+_/2,x(N+_/2)+.04,0),j.castShadow=!1,r.add(j),g(S!=="uav"?Wr(e):sm(e),N+_*.5)}else if(S!=="none"){let W=N+_*.55,j=W+(y.AF||0),at=Ss(S,e,o,F(j),!0);at&&(g(at,j),T("AF",[at],W))}let Ct=B+(c-B)*(d?.42:.4),bt=B+Math.max(2.5,(c-B)*.11);if(n.eq.A&&n.eq.A!=="none"){let W=Ct+(y.A||0),j=Ss(n.eq.A,e,o,F(W));j&&(g(j,W),T("A",[j],Ct))}if(n.eq.B&&n.eq.B!=="none"){let W=bt+(y.B||0),j=Ss(n.eq.B,e,o,F(W)),at=on[n.eq.B];if(j)if(at.kind!=="vls"){let ft=Math.max(2.5,at.len*.7),Rt=Y(xm({x0:W-ft/2,x1:W+ft/2,yb:Math.min(F(W),2.6),z0:x(W)-.2,z1:x(W)+1.6,fx:.5}),e.sup);r.add(Rt),g(j,W,0,1.6),T("B",[j,Rt],bt)}else g(j,W+at.len*.25),T("B",[j],bt)}if(!d&&c>=60&&n.eq.A&&n.eq.A!=="none"&&on[n.eq.A].kind!=="vls"){let W=on[n.eq.A],j=Ct+(y.A||0)+Math.max(W.len*.45,2.5)+1.2;if(j<c*.9){let ft=Math.min(m(j)*.85,6),Rt=ft/Math.sin(1),mt=xe.clamp(c*.008,.7,1.3),Ft=x(j)+mt/2-.05;for(let kt of[1,-1]){let St=Y(new Kt(Rt,mt,.14).translate(-Rt/2,0,0),e.sup,j,Ft,0);St.rotation.y=kt*1,r.add(St)}}}if(n.eq.BR&&n.eq.BR!=="none"){let W=Ss(n.eq.BR,e,o,X);W&&(W.position.set(it-(O===0?1.2:1.9),Ht,0),r.add(W))}let Dt=A-1;w.forEach(W=>{let j=n.eq[W];if(!j||j==="none")return;let at=on[j],ft=Math.max(at.len,3),Rt=Dt-ft/2,mt=Rt+(y[W]||0);if(Dt-=ft+1.5,j==="bay"){let kt=g(ca(e),mt,-1.4),St=g(ca(e),mt,1.4);T(W,[kt,St],Rt);return}let Ft=Ss(j,e,o,F(mt));Ft&&(g(Ft,mt,0,ot(mt)),T(W,[Ft],Rt))});let Nt=Array.isArray(n.eq.SD)?n.eq.SD:[];if(Nt.includes("rhib")){let W=d?xe.clamp(c*.12,3.8,5.5):xe.clamp(c*.055,6,9.5),j=W*.18,at=A+R*(d?.3:.35),ft=J+(d?.35:q*.5),Rt=J-.3,mt=J+H,Ft=(X-X*.9)/(mt-Rt),kt=Gt=>X-(X-X*.9)*(Gt-Rt)/(mt-Rt),St=Math.min(H-(ft-J)-.25,W*.22+.9);for(let Gt of[-1,1]){let Qt=kt(ft+St/2),me=im(e,W);me.position.set(at,ft+W*.12,Gt*(Qt+j*.45)),r.add(me),me.userData.fx={kind:"boat",side:Gt,len:W,out:j*2.4};let Be=Y(new Ee(W*1.18,St),e.door,at,ft+St/2-.2,Gt*(Qt+.03));Be.castShadow=!1,Be.rotation.y=Gt>0?0:Math.PI,Be.rotateX(-Math.atan(Ft)),r.add(Be);let qe=ft+St-.1;for(let He of[-.3,.3])r.add(Y(new Kt(.22,.22,j*2.1),e.sup,at+He*W,qe,Gt*(kt(qe)+j*.9))),r.add(Y(Xt(.025,.025,qe-ft-W*.15,4),e.metal,at+He*W,(qe+ft+W*.15)/2,Gt*(Qt+j*.45)));if(d)break}}if(Nt.includes("tt3"))for(let W of[-1,1]){let j=em(e),at=A-2.2;j.position.set(at,x(at)+ot(at),W*((ee?I*.9:F(A))-1.2)),j.rotation.y=W*.5,r.add(j)}if(Nt.includes("decoy"))for(let W of[-1,1]){let j=nm(e);j.position.set(O===0?A+.8:Mt-.9,J+H,W*(nt(J+H)-.7)),r.add(j)}let xt=n.eq.SN||"none";if(xt==="sonarH"||xt==="sonarHT"){let W=Y(new Wn(1,20,12),e.hull,c*.83,-.35,0);W.scale.set(Math.min(6,c*.05),Math.min(1.6,c*.011),Math.min(1.6,c*.011)),r.add(W)}if(xt==="sonarT"||xt==="sonarHT"){let W=Y(xm({x0:.4,x1:4.6,yb:1.2,yt:1,z0:x(2.5)-.1,z1:x(2.5)+1.6,fx:.4}),e.sup);(S==="none"||S==="bay")&&r.add(W)}if(n.num){let W=_m(String(n.num).slice(0,4)),j=c*(d?.78:.82),at=x(j),ft=at-l,Rt=Math.max(.5,Math.min(ft*.62,d?1.2:4.5)),mt=l+ft*.55,Ft=new nn({map:W,transparent:!0,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),kt=n.hull==="cat"?h*.62:h*.66;for(let St of[1,-1]){let Gt=n.hull==="cat"?a.reduce((He,Ce)=>St*Ce.y0>St*He.y0?Ce:He):f,Qt=(He,Ce)=>{let ke=Gt.y0*St+Gt.hb(He-Gt.x0,Ce-Gt.z0);return!u&&Ce>kt&&He<c*(n.hull==="cat"?.97:.86)&&(ke=Math.max(ke,p(He))),ke};if(Qt(j,mt)<=.1)continue;let me=new Ee(Rt*2,Rt,16,6),Be=me.attributes.position;for(let He=0;He<Be.count;He++){let Ce=Be.getX(He),ke=Be.getY(He),Qe=j+Ce*St,Ln=mt+ke;Be.setXYZ(He,Qe,Ln,St*(Qt(Qe,Ln)+.06))}me.computeVertexNormals();let qe=new we(me,Ft);qe.renderOrder=2,r.add(qe)}}if(n.name&&u){let W=ab(n.name.slice(0,24)),j=Math.min(f.hb(.05,h*.95)*1.6,14),at=j/8,ft=new we(new Ee(j,at),new nn({map:W,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));ft.position.set(-.03,Math.min(h*.86,l+(h-l)*.6),0),ft.rotation.y=-Math.PI/2,r.add(ft)}let _t=[{id:"house",a:A,b:B}];E>0&&_t.push({id:"hangar",a:P,b:D}),(S==="heli"||S==="helideck"||S==="uav")&&_t.push({id:"flight",a:N,b:P});let It=new ai,Z=C.map(W=>(It.makeEmpty(),W.objs.forEach(j=>It.expandByObject(j)),{slot:W.slot,base:W.base,a:It.min.x,b:It.max.x,z:It.min.y,w:Math.max(Math.abs(It.min.z),Math.abs(It.max.z)),objs:W.objs,bad:[]}));Z.forEach((W,j)=>{_t.forEach(ft=>{!(W.slot==="AF"&&ft.id==="flight")&&W.a<ft.b-.3&&W.b>ft.a+.3&&W.bad.push(ft.id)}),Z.forEach((ft,Rt)=>{Rt!==j&&W.a<ft.b-.2&&W.b>ft.a+.2&&W.bad.push("item:"+ft.slot)});let at=(W.a+W.b)/2;(W.b>f.stemX(x(Math.min(c,W.b)))-.3||W.w>m(Math.min(c*.999,W.b))+.4||W.a<.2)&&W.bad.push("edge")});let vt=Z.filter(W=>W.bad.length);vt.forEach(W=>{let j=new ai;W.objs.forEach(mt=>j.expandByObject(mt));let at=j.getSize(new V),ft=j.getCenter(new V),Rt=new we(new Kt(at.x+.4,at.y+.4,at.z+.4),new Wi({color:16726832,transparent:!0,opacity:.32,depthWrite:!1}));Rt.position.copy(ft),Rt.userData.slot=W.slot,Rt.userData.warn=!0,r.add(Rt)});let gt=[];return r.traverse(W=>{W.userData&&W.userData.fx&&gt.push(Object.assign({o:W,home:W.position.clone(),rot:W.rotation.y},W.userData.fx))}),r.userData={fx:gt,anim:o,mastTop:Me,xa:A,xb:B,length:c,items:Z.map(({objs:W,...j})=>j),conflicts:vt.map(W=>({slot:W.slot,bad:W.bad})),deckZ:x},r}function Ss(n,t,e,i,s){let r=on[n];if(!r)return null;switch(r.kind){case"gun":return jp(t,r.cal,s);case"rws":return Kp(t,!r.small,s);case"ciws":return la(t);case"sam":return Uc(t);case"vls":return Qp(t,r.cells,i*1.4);case"ssm":return tm(t,r.n);case"eoir":return qp(t);case"radar":return Ci(t,e,2.4);case"bay":{let o=new $t,a=ca(t);a.position.z=-1.4;let l=ca(t);return l.position.z=1.4,o.add(a,l),o}default:return null}}function ym(n,t,e){let i=t[n]||t.haze,s=qr(256,256,(a,l,c)=>{let h=a.createImageData(l,c);for(let u=0;u<h.data.length;u+=4){let d=200+Math.random()*55;h.data[u]=h.data[u+1]=h.data[u+2]=d,h.data[u+3]=255}a.putImageData(h,0,0)});s.colorSpace=di,s.wrapS=s.wrapT=Hi,s.repeat.set(6,6);let r=a=>new nn(Object.assign({roughness:.62,metalness:.18,roughnessMap:s,envMapIntensity:.7},a)),o=qr(256,256,(a,l,c)=>{a.fillStyle="#4b5258",a.fillRect(0,0,l,c),a.fillStyle="#1b1e21";for(let h=0;h<4;h++)for(let u=0;u<5;u++)a.beginPath(),a.arc(30+u*49,40+h*58,18,0,7),a.fill()});return{paint:i,hull:r({vertexColors:!0,color:"#ffffff"}),deck:r({color:new ne(i.deck).multiplyScalar(.78),roughness:.9,metalness:.02,side:Pn}),deckDark:r({color:"#3a3f44",roughness:.8}),hatch:r({color:"#5d656c",roughness:.7}),sup:r({color:new ne(i.hull).offsetHSL(0,-.02,.03)}),metal:r({color:"#3f454a",roughness:.45,metalness:.6}),dark:r({color:"#121417",roughness:.3,metalness:.4}),glass:new nn({color:"#0b1219",roughness:.08,metalness:.9,envMapIntensity:1.2}),win:new nn({color:"#22313f",roughness:.12,metalness:.55,envMapIntensity:1.5}),panel:r({color:"#2b3036",roughness:.5,metalness:.3,side:Pn}),white:r({color:"#e9ebe8",roughness:.5,metalness:.05}),rail:new Ar({color:"#c3c9ce",transparent:!0,opacity:.85}),black:r({color:"#1a1c1e",roughness:.7,metalness:.1}),door:r({color:"#4c5359",roughness:.7}),canister:r({color:"#7b8389",roughness:.55}),container:r({color:"#6b7768",roughness:.7}),containerDark:r({color:"#566152",roughness:.75}),boat:r({color:"#7d858b",roughness:.6}),heli:r({color:"#6f777e",roughness:.55}),cells:new nn({map:o,roughness:.7}),jet:r({color:"#8b939a",roughness:.5}),teak:r({color:"#6e6149",roughness:.88,metalness:0,side:Pn}),subBody:r({vertexColors:!0,color:"#ffffff",roughness:.75,metalness:.05}),subHull:r({color:"#1c1f22",roughness:.75,metalness:.05}),subFin:r({color:"#1c1f22",roughness:.75,metalness:.05,side:Pn}),bronze:r({color:"#9c7a45",roughness:.35,metalness:.8})}}var bm={type:"change"},qu={type:"start"},Sm={type:"end"},Bc=new hs,Mm=new mn,cb=Math.cos(70*xe.DEG2RAD),an=new V,Un=2*Math.PI,Le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$u=1e-6,Oc=class extends Wo{constructor(t,e=null){super(t,e),this.state=Le.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gs.ROTATE,MIDDLE:gs.DOLLY,RIGHT:gs.PAN},this.touches={ONE:xs.ROTATE,TWO:xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new Gn,this._lastTargetPosition=new V,this._quat=new Gn().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nr,this._sphericalDelta=new Nr,this._scale=1,this._panOffset=new V,this._rotateStart=new Et,this._rotateEnd=new Et,this._rotateDelta=new Et,this._panStart=new Et,this._panEnd=new Et,this._panDelta=new Et,this._dollyStart=new Et,this._dollyEnd=new Et,this._dollyDelta=new Et,this._dollyDirection=new V,this._mouse=new Et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ub.bind(this),this._onPointerDown=hb.bind(this),this._onPointerUp=db.bind(this),this._onContextMenu=vb.bind(this),this._onMouseWheel=mb.bind(this),this._onKeyDown=gb.bind(this),this._onTouchStart=xb.bind(this),this._onTouchMove=_b.bind(this),this._onMouseDown=fb.bind(this),this._onMouseMove=pb.bind(this),this._interceptControlDown=yb.bind(this),this._interceptControlUp=bb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Le.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bm),this.update(),this.state=Le.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;an.copy(e).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===Le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Un:i>Math.PI&&(i-=Un),s<-Math.PI?s+=Un:s>Math.PI&&(s-=Un),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),e.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=an.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new V(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Bc.origin.copy(this.object.position),Bc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bc.direction))<cb?this.object.lookAt(this.target):(Mm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bc.intersectPlane(Mm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$u||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$u||this._lastTargetPosition.distanceToSquared(this.target)>$u?(this.dispatchEvent(bm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Un/60*this.autoRotateSpeed*t:Un/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){an.setFromMatrixColumn(e,0),an.multiplyScalar(-t),this._panOffset.add(an)}_panUp(t,e){this.screenSpacePanning===!0?an.setFromMatrixColumn(e,1):(an.setFromMatrixColumn(e,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(t),this._panOffset.add(an)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;an.copy(s).sub(this.target);let r=an.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function hb(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ub(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function db(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sm),this.state=Le.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function fb(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Le.DOLLY;break;case gs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Le.ROTATE}break;case gs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Le.PAN}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(qu)}function pb(n){switch(this.state){case Le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function mb(n){this.enabled===!1||this.enableZoom===!1||this.state!==Le.NONE||(n.preventDefault(),this.dispatchEvent(qu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Sm))}function gb(n){this.enabled!==!1&&this._handleKeyDown(n)}function xb(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case xs.ROTATE:if(this.enableRotate===!1){this.state=Le.NONE;break}this._handleTouchStartRotate(n),this.state=Le.TOUCH_ROTATE;break;case xs.PAN:if(this.enablePan===!1){this.state=Le.NONE;break}this._handleTouchStartPan(n),this.state=Le.TOUCH_PAN;break;default:this.state=Le.NONE}break;case 2:switch(this.touches.TWO){case xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Le.TOUCH_DOLLY_PAN;break;case xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Le.TOUCH_DOLLY_ROTATE;break;default:this.state=Le.NONE}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(qu)}function _b(n){switch(this._trackPointer(n),this.state){case Le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Le.NONE}}function vb(n){this.enabled!==!1&&n.preventDefault()}function yb(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var zc=class extends we{constructor(t,e={}){super(t),this.isWater=!0;let i=this,s=e.textureWidth!==void 0?e.textureWidth:512,r=e.textureHeight!==void 0?e.textureHeight:512,o=e.clipBias!==void 0?e.clipBias:0,a=e.alpha!==void 0?e.alpha:1,l=e.time!==void 0?e.time:0,c=e.waterNormals!==void 0?e.waterNormals:null,h=e.sunDirection!==void 0?e.sunDirection:new V(.70707,.70707,0),u=new ne(e.sunColor!==void 0?e.sunColor:16777215),d=new ne(e.waterColor!==void 0?e.waterColor:8355711),f=e.eye!==void 0?e.eye:new V(0,0,0),p=e.distortionScale!==void 0?e.distortionScale:20,x=e.side!==void 0?e.side:wi,m=e.fog!==void 0?e.fog:!1,g=new mn,y=new V,C=new V,b=new V,T=new Re,S=new V(0,0,-1),_=new ze,E=new V,N=new V,P=new ze,D=new Re,B=new gn,w=new Cn(s,r,{type:qn}),v={name:"MirrorShader",uniforms:Vs.merge([zt.fog,zt.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new Re},sunColor:{value:new ne(8355711)},sunDirection:{value:new V(.70707,.70707,0)},eye:{value:new V},waterColor:{value:new ne(5592405)}}]),vertexShader:`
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
				}`},M=new Dn({name:v.name,uniforms:Vs.clone(v.uniforms),vertexShader:v.vertexShader,fragmentShader:v.fragmentShader,lights:!0,side:x,fog:m});M.uniforms.mirrorSampler.value=w.texture,M.uniforms.textureMatrix.value=D,M.uniforms.alpha.value=a,M.uniforms.time.value=l,M.uniforms.normalSampler.value=c,M.uniforms.sunColor.value=u,M.uniforms.waterColor.value=d,M.uniforms.sunDirection.value=h,M.uniforms.distortionScale.value=p,M.uniforms.eye.value=f,i.material=M,i.onBeforeRender=function(A,R,F){if(C.setFromMatrixPosition(i.matrixWorld),b.setFromMatrixPosition(F.matrixWorld),T.extractRotation(i.matrixWorld),y.set(0,0,1),y.applyMatrix4(T),E.subVectors(C,b),E.dot(y)>0)return;E.reflect(y).negate(),E.add(C),T.extractRotation(F.matrixWorld),S.set(0,0,-1),S.applyMatrix4(T),S.add(b),N.subVectors(C,S),N.reflect(y).negate(),N.add(C),B.position.copy(E),B.up.set(0,1,0),B.up.applyMatrix4(T),B.up.reflect(y),B.lookAt(N),B.far=F.far,B.updateMatrixWorld(),B.projectionMatrix.copy(F.projectionMatrix),D.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),D.multiply(B.projectionMatrix),D.multiply(B.matrixWorldInverse),g.setFromNormalAndCoplanarPoint(y,C),g.applyMatrix4(B.matrixWorldInverse),_.set(g.normal.x,g.normal.y,g.normal.z,g.constant);let U=B.projectionMatrix;P.x=(Math.sign(_.x)+U.elements[8])/U.elements[0],P.y=(Math.sign(_.y)+U.elements[9])/U.elements[5],P.z=-1,P.w=(1+U.elements[10])/U.elements[14],_.multiplyScalar(2/_.dot(P)),U.elements[2]=_.x,U.elements[6]=_.y,U.elements[10]=_.z+1-o,U.elements[14]=_.w,f.setFromMatrixPosition(F.matrixWorld);let z=A.getRenderTarget(),O=A.xr.enabled,k=A.shadowMap.autoUpdate;i.visible=!1,A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(w),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(R,B),i.visible=!0,A.xr.enabled=O,A.shadowMap.autoUpdate=k,A.setRenderTarget(z);let q=F.viewport;q!==void 0&&A.state.viewport(q)}}};var ua=class n extends we{constructor(){let t=n.SkyShader,e=new Dn({name:t.name,uniforms:Vs.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:xn,depthWrite:!1});super(new Kt(1,1,1),e),this.isSky=!0}};ua.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new V},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var Mb=n=>n<=0?0:n>=1?1:n*n*(3-2*n),gi=(n,t,e)=>Mb((n-t)/(e-t));function wm(n){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createRadialGradient(64,64,0,64,64,64);if(n==="flash"?(i.addColorStop(0,"rgba(255,255,235,1)"),i.addColorStop(.25,"rgba(255,214,120,.95)"),i.addColorStop(.6,"rgba(255,120,30,.35)"),i.addColorStop(1,"rgba(255,80,0,0)")):(i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.45,"rgba(255,255,255,.45)"),i.addColorStop(1,"rgba(255,255,255,0)")),e.fillStyle=i,e.fillRect(0,0,128,128),n==="smoke")for(let r=0;r<26;r++)e.fillStyle=`rgba(0,0,0,${Math.random()*.08})`,e.beginPath(),e.arc(30+Math.random()*68,30+Math.random()*68,6+Math.random()*14,0,7),e.fill();let s=new li(t);return s.colorSpace=je,s}function Em(n){let t=wm("smoke"),e=wm("flash"),i=[],s=[];function r(w){let v=s.pop(),M=w.kind==="flash";v||(v=new Tr(new Ds({transparent:!0,depthWrite:!1})));let A=v.material;A.map=M?e:t,A.blending=M?Xi:_s,A.color.set(w.color||(M?16777215:14672870)),A.opacity=w.alpha==null?.8:w.alpha,A.toneMapped=!M,A.needsUpdate=!0,A.rotation=Math.random()*6.3,v.position.copy(w.p),v.scale.setScalar(w.s||1),v.renderOrder=M?5:4,n.add(v),i.push({sp:v,v:(w.v||new V).clone(),age:0,life:w.life||2,s0:w.s||1,grow:w.grow==null?2:w.grow,a0:A.opacity,drag:w.drag==null?.6:w.drag,rise:w.rise||0})}function o(w){for(let v=i.length-1;v>=0;v--){let M=i[v];M.age+=w;let A=M.age/M.life;if(A>=1){n.remove(M.sp),s.push(M.sp),i.splice(v,1);continue}M.v.multiplyScalar(Math.max(0,1-M.drag*w)),M.v.y+=M.rise*w,M.sp.position.addScaledVector(M.v,w),M.sp.scale.setScalar(M.s0*(1+M.grow*A)),M.sp.material.opacity=M.a0*(1-A)*(A<.08?A/.08:1)}}let a=null,l=null,c=[],h=[],u=!1,d=!1,f=new V,p=new V;function x(){h=[],u=!1,d=!1,c.forEach(w=>{w.o.position.copy(w.home),w.o.rotation.set(0,w.rot,0),w.kind==="gun"&&(w.pv.rotation.z=.06,w.pv.position.x=w.px)}),i.forEach(w=>{n.remove(w.sp),s.push(w.sp)}),i.length=0,b.forEach(w=>n.remove(w)),b.length=0}function m(w,v){x(),a=w,l=v,c=w&&w.userData.fx||[]}let g=w=>c.filter(v=>v.kind===w);function y(w){let v=g("heli")[0];if(!v)return;let M=v.o.position.clone(),A=l.B||l.L/7,R=v.alt,F=new V(v.home.x+l.L*.1,v.home.y+R,A/2+Math.max(9,l.L*.07)),U=0;u=w,h=h.filter(z=>z.tag!=="heli"),h.push({tag:"heli",it:v,step(z){U+=z;let O=w?Math.min(1,U/2.2):1-gi(U,9,12);if(v.rotor.rotation.y+=z*22*O,v.tail&&(v.tail.rotation.z+=z*60*O),w){let J=gi(U,2.5,5),st=gi(U,5,11),ht=v.home.clone();return ht.y+=6*J,ht.lerp(F,st),ht.y=v.home.y+6*J+(F.y-v.home.y-6)*st,ht.y+=Math.sin(U*1.3)*.25*st,v.o.position.copy(ht),v.o.rotation.z=-.12*Math.sin(Math.PI*st),v.o.rotation.x=.1*Math.sin(Math.PI*st),U>2&&U<5.5&&Math.random()<z*22&&(v.o.getWorldPosition(f),f.y=.4,r({p:f.add(p.set((Math.random()-.5)*10,0,(Math.random()-.5)*10)),v:p.set((Math.random()-.5)*6,.6,(Math.random()-.5)*6),s:3,life:1.6,alpha:.25,grow:1.5})),!1}let k=gi(U,0,6),q=gi(U,6,9),H=v.home.clone();H.y+=6;let X=M.clone().lerp(H,k);return X.y=M.y+(H.y-M.y)*k-6*q,v.o.position.copy(X),v.o.rotation.z=.1*Math.sin(Math.PI*k),v.o.rotation.x=-.08*Math.sin(Math.PI*k),U>12.5}})}function C(){let w=g("gun").sort((z,O)=>O.cal-z.cal)[0];if(!w)return;h=h.filter(z=>z.tag!=="gun"),w.o.rotation.y=w.rot,w.pv.rotation.z=.06;let v=w.rot===0?-.5:.5,M=xe.clamp(w.cal/76,.4,2),A=[1.6,2.5,3.4],R=0,F=0;h.push({tag:"gun",step(z){R+=z;let O=gi(R,0,1.4)*(1-gi(R,4.6,6));w.o.rotation.y=w.rot+v*O,w.pv.rotation.z=.06+.16*O;let k=0;return A.forEach((q,H)=>{let X=R-q;X>=0&&X<.45&&(k=Math.max(k,X<.05?X/.05:1-(X-.05)/.4)),X>=0&&F<=H&&(F=H+1,U())}),w.pv.position.x=w.px-k*.3*M,R>6.2}});function U(){w.pv.updateWorldMatrix(!0,!1);let z=w.pv.localToWorld(new V(w.muzzle+.2,0,0)),O=w.pv.localToWorld(new V(w.muzzle+1.2,0,0)).sub(z).normalize();r({kind:"flash",p:z.clone().addScaledVector(O,1.5*M),s:7*M,life:.18,grow:.5,alpha:1}),r({kind:"flash",p:z.clone().addScaledVector(O,4.5*M),s:5*M,life:.12,grow:.3,alpha:1}),r({kind:"flash",p:z.clone(),s:3*M,life:.1,grow:.2,alpha:.9});for(let k=0;k<14;k++)r({p:z.clone().addScaledVector(O,(1+k*.55)*M),v:O.clone().multiplyScalar((8-k*.6)*M).add(p.set((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2)),s:(1.4+k*.25)*M,life:2.6+Math.random(),alpha:.55,grow:2.4,drag:1.1,rise:.4,color:13948630})}}let b=[],T=0;function S(w){let v=new $t,M=w*.045,A=new nn({color:15264488,roughness:.5}),R=new nn({color:2764080,roughness:.6}),F=new we(new ds(M,M,w*.82,10),A);F.position.y=w*.41,v.add(F);let U=new we(new Eo(M,w*.18,10),R);U.position.y=w*.91,v.add(U);for(let O=0;O<4;O++){let k=new we(new Kt(M*2.6,w*.1,.04),A);k.position.y=w*.06,k.rotation.y=O*Math.PI/2,k.position.x=Math.cos(O*Math.PI/2)*M,k.position.z=-Math.sin(O*Math.PI/2)*M,v.add(k)}let z=new Tr(new Ds({map:e,blending:Xi,transparent:!0,depthWrite:!1,toneMapped:!1}));return z.scale.set(M*9,M*16,1),z.position.y=-M*5,v.add(z),v.userData.flame=z,v}function _(){let w=g("vls")[0],v=a.localToWorld(new V(1,0,0)).sub(a.localToWorld(new V(0,0,0))).normalize();if(w){let U=w.cells[T++*5%w.cells.length];w.o.updateWorldMatrix(!0,!1);let z=w.o.localToWorld(new V(U[0],w.top,U[1]));return E(z,new V(0,1,0),p.copy(v).setY(.35).normalize().clone(),!0)}let M=g("ssm")[0];if(!M)return;let A=M.racks[T++%M.racks.length];A.rack.updateWorldMatrix(!0,!1);let R=A.rack.localToWorld(new V(A.x,A.y,A.z)),F=A.rack.localToWorld(new V(A.x,A.y,A.z+1)).sub(R).normalize();E(R,F,F.clone().setY(.06).normalize(),!1)}function E(w,v,M,A){let R=A?5.6:5,F=S(R);F.position.copy(w).addScaledVector(v,A?-R*.6:-R*.5),n.add(F),b.push(F);for(let J=0;J<4;J++)r({kind:"flash",p:w.clone().addScaledVector(v,.6+J*.4),s:4-J*.6,life:.35,grow:.8,alpha:1});for(let J=0;J<(A?22:14);J++){let st=Math.random()*6.3,ht=3+Math.random()*7;r({p:w.clone().addScaledVector(v,A?.5:-1),v:p.set(Math.cos(st)*ht,1+Math.random()*5,Math.sin(st)*ht).addScaledVector(v,A?0:-6),s:2.4+Math.random()*1.6,life:3+Math.random()*2,alpha:.7,grow:2.6,drag:.9,rise:.5,color:14869731})}let U=0,z=A?0:25,O=0,k=F.position,q=v.clone(),H=new V(0,1,0),X=A?1.1:.5;h.push({tag:"msl"+T,step(J){if(U+=J,F.parent){for(z=Math.min(320,z+J*(U<1.3?30:140)),U>X&&q.copy(v).lerp(M,Math.min(1,(U-X)/1.8)).normalize(),k.addScaledVector(q,z*J),F.quaternion.setFromUnitVectors(H,q),F.userData.flame.scale.y=R*.045*(14+Math.random()*6),O+=J;O>.022;)O-=.022,r({p:k.clone().addScaledVector(q,-R*.1),v:p.set((Math.random()-.5)*1.5,Math.random(),(Math.random()-.5)*1.5),s:1.6+Math.min(2,U*.6),life:3.5+Math.random()*1.5,alpha:.6,grow:3,drag:.4,rise:.25,color:15527662});(k.length()>2600||U>9)&&(n.remove(F),b.splice(b.indexOf(F),1))}return!F.parent&&U>9}})}function N(){let w=g("boat");if(!w.length)return;let v=w.find(O=>O.side>0)||w[0];if(d)return;d=!0;let M=l.T,A=v.side,R=v.home.clone(),F=0,U=0,z=R.clone();z.z+=A*v.out,h.push({tag:"boat",step(O){F+=O;let k=v.o.position;if(F<6)return k.copy(R).lerp(z,gi(F,0,1.5)),k.y=R.y+(M+.15-R.y)*gi(F,1.6,5.5),v.o.rotation.x=.04*Math.sin(F*3)*gi(F,1.6,2.2)*(1-gi(F,5,5.5)),!1;let q=F-6,H=Math.min(1,q/14),X=6*q+2.2*q*q,J=A*Math.min(.9,q*.12);for(k.x=z.x+Math.cos(J)*X*.9,k.z=z.z+A*Math.sin(Math.abs(J))*X*.8,k.y=M+.15+Math.sin(F*2.2)*.08,v.o.rotation.y=v.rot-J*.9,v.o.rotation.z=.08*Math.min(1,q/2),U+=O;U>.06;)U-=.06,v.o.getWorldPosition(f),r({p:f.setY(.25),v:p.set((Math.random()-.5)*1.4,.2,(Math.random()-.5)*1.4),s:1.2*v.len/7,life:2.4,alpha:.5,grow:2.2,drag:.5,color:16777215});return H>=1}})}function P(w){for(let v=h.length-1;v>=0;v--)h[v].step(w)&&h.splice(v,1);o(w)}function D(w){a&&(w==="heli"?y(!u):w==="gun"?C():w==="vls"?_():w==="boat"?N():w==="reset"&&x())}function B(){let w=new Set(c.map(M=>M.kind)),v=g("heli")[0];return{heli:w.has("heli"),drone:!!(v&&v.alt<14),gun:w.has("gun"),vls:w.has("vls")||w.has("ssm"),boat:w.has("boat")}}return{setShip:m,update:P,play:D,reset:x,avail:B,get air(){return u},get boatOut(){return d},get busy(){return h.length>0}}}function Tm(n,t){let e=new wc({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.toneMapping=$o,e.toneMappingExposure=.5,e.shadowMap.enabled=!0,e.shadowMap.type=ks,n.prepend(e.domElement),e.domElement.className="wb-canvas";let i=new wr,s=new gn(38,16/9,.3,3e4),r=new Oc(s,e.domElement);r.enableDamping=!0,r.dampingFactor=.08,r.maxPolarAngle=Math.PI*.492,r.autoRotateSpeed=.6;let o=new ua;o.scale.setScalar(2e4);let a=o.material.uniforms;a.turbidity.value=3,a.rayleigh.value=1.2,a.mieCoefficient.value=.004,a.mieDirectionalG.value=.82,a.cloudCoverage&&(a.cloudCoverage.value=.14,a.cloudDensity.value=.3);let l=new Or(e),c=new wr,h=null,u=new ko().load(t+"assets/img/waternormals.jpg",$=>{$.wrapS=$.wrapT=Hi});u.wrapS=u.wrapT=Hi;let d=null,f=0;function p($){d&&(i.remove(d),d.geometry.dispose(),d.material.dispose()),d=new zc(new Ee(24e3,24e3),{textureWidth:$,textureHeight:$,waterNormals:u,sunDirection:new V,sunColor:16777215,waterColor:940678,distortionScale:3.2,fog:!1,alpha:1}),d.material.fragmentShader=d.material.fragmentShader.replace("reflectionSample + specularLight, reflectance","reflectionSample * 0.6 + specularLight, reflectance * 0.8"),d.rotation.x=-Math.PI/2,d.material.uniforms.size.value=4,i.add(d),f=$}p(512);let x=new Lr(16777215,3);x.castShadow=!0,x.shadow.mapSize.set(2048,2048),x.shadow.bias=-4e-4,x.shadow.normalBias=.04,i.add(x,x.target);let m=new Oo(14543348,5597562,1.1);i.add(m);let g=new Lr(14083314,.9);i.add(g,g.target);let y=new $t;i.add(y);let C=new $t;y.add(C);let b=Em(i),T=null,S=100,_=4,E=10;function N($){let rt=document.createElement("canvas");rt.width=512,rt.height=256;let it=rt.getContext("2d");it.fillStyle="#000",it.fillRect(0,0,512,256);for(let Ut=0;Ut<2600;Ut++){let qt=Math.random(),Vt=$==="wake"?.08+qt*.92:.25+qt*.75,re=.5+(Math.random()-.5)*Vt*($==="wake"?1:.9),K=($==="wake"?(1-qt)*.5:(1-qt)*.6)*Math.random();it.fillStyle=`rgba(255,255,255,${K})`,!($==="bow"&&qt<.04)&&(it.beginPath(),it.ellipse(qt*512,re*256,3+Math.random()*10,1+Math.random()*3,0,0,7),it.fill())}let Tt=it.createLinearGradient(0,0,512,0),Mt=it.createLinearGradient(0,0,0,256);for(let[Ut,qt,Vt]of[[Tt,.12,.88],[Mt,.25,.75]])Ut.addColorStop(0,"rgba(0,0,0,1)"),Ut.addColorStop(qt,"rgba(0,0,0,0)"),Ut.addColorStop(Vt,"rgba(0,0,0,0)"),Ut.addColorStop(1,"rgba(0,0,0,1)");if(it.fillStyle=Mt,it.fillRect(0,0,512,256),$==="bow")it.fillStyle=Tt,it.fillRect(0,0,512,256);else{let Ut=it.createLinearGradient(0,0,512,0);Ut.addColorStop(0,"rgba(0,0,0,0.6)"),Ut.addColorStop(.04,"rgba(0,0,0,0)"),Ut.addColorStop(.75,"rgba(0,0,0,0)"),Ut.addColorStop(1,"rgba(0,0,0,1)"),it.fillStyle=Ut,it.fillRect(0,0,512,256)}let Ht=new li(rt);return Ht.colorSpace=je,Ht}let P=new Wi({map:N("wake"),transparent:!0,depthWrite:!1,opacity:0,blending:Xi,toneMapped:!1}),D=new Wi({map:N("bow"),transparent:!0,depthWrite:!1,opacity:0,blending:Xi,toneMapped:!1}),B=new we(new Ee(1,1),P);B.rotation.x=-Math.PI/2,B.position.y=.06,y.add(B);let w=new we(new Ee(1,1),D),v=w.clone();[w,v].forEach($=>{$.rotation.x=-Math.PI/2,$.position.y=.07,y.add($)});let M={elev:38,azim:42,sea:2,speed:.5,quality:"high",running:!0},A=new V;function R(){let $=xe.degToRad(90-M.elev),rt=xe.degToRad(M.azim);A.setFromSphericalCoords(1,$,rt),a.sunPosition.value.copy(A),d.material.uniforms.sunDirection.value.copy(A).normalize();let it=xe.clamp(M.elev/25,0,1);x.color.setRGB(1,.72+.28*it,.5+.5*it),x.intensity=.6+2.6*xe.clamp(M.elev/20,0,1),m.intensity=.55+.6*xe.clamp(M.elev/30,0,1),g.intensity=.35+.55*xe.clamp(M.elev/30,0,1),e.toneMappingExposure=.5+.12*xe.clamp(M.elev/30,0,1),o.removeFromParent(),c.add(o),h&&h.dispose(),h=l.fromScene(c),i.environment=h.texture,c.remove(o),i.add(o),F()}function F(){let $=Math.max(60,S*1.2);x.position.copy(A).multiplyScalar($*2).add(new V(0,0,0)),x.target.position.set(0,E*.5,0),g.position.set(-A.x*$,$*.6,-A.z*$),g.target.position.set(0,E*.5,0);let rt=x.shadow.camera,it=S*.62+8;rt.left=-it,rt.right=it,rt.top=it,rt.bottom=-it,rt.near=1,rt.far=$*4,rt.updateProjectionMatrix()}function U($){M.sea=$,d.material.uniforms.distortionScale.value=1.2+$*1.1,d.material.uniforms.size.value=5-$*.5}function z($){M.speed=$}function O($,rt){T&&(C.remove(T),k(T)),T=$,S=rt.L,_=rt.T,E=rt.D,T.position.set(-S/2,-_,0),C.add(T),b.setShip(T,rt);let it=(rt.B||S/7)/2;B.scale.set(S*2.6,it*7,1),B.position.x=-S/2-S*1.25,w.scale.set(S*.26,it*1.1,1),v.scale.copy(w.scale),w.position.set(S*.3,.07,it*.95),v.position.set(S*.3,.07,-it*.95),w.rotation.z=.12,v.rotation.z=-.12,r.minDistance=Math.max(6,S*.35),r.maxDistance=Math.max(80,S*7),F()}function k($){$.traverse(rt=>{rt.geometry&&rt.geometry.dispose(),rt.material&&rt.material.map&&rt.material.map.isCanvasTexture&&rt.material.map.dispose()})}let q={hero:[.95,.5,.8],side:[.02,.12,1.25],bow:[1.25,.18,.35],stern:[-1.1,.3,.65],top:[.01,1.35,.02],low:[.85,.035,.7]};function H($){let rt=s.aspect<.85&&($==="hero"||!$),it=rt?[.82,.78,.4]:q[$]||q.hero,Tt=Math.max(14,S*.78)*Math.max(1,(rt?.95:1.5)/Math.max(.3,s.aspect));s.position.set(it[0]*Tt,Math.max(1.2,it[1]*Tt),it[2]*Tt),r.target.set(S*.02,E*.35+($==="top"?0:S*.02),0),r.update()}function X(){let $=n.clientWidth,rt=n.clientHeight;!$||!rt||(e.setSize($,rt,!1),s.aspect=$/rt,s.updateProjectionMatrix())}new ResizeObserver(X).observe(n);function J($){M.quality=$,e.setPixelRatio($==="high"?Math.min(window.devicePixelRatio||1,2):1),e.shadowMap.enabled=$==="high",x.castShadow=$==="high",i.traverse(rt=>{rt.material&&(rt.material.needsUpdate=!0)}),($==="high"?512:256)!==f&&(p($==="high"?512:256),U(M.sea),R()),X()}let st={heel:0,turn:0,cur:0},ht=new Go,nt=0,dt=!0;new IntersectionObserver($=>{dt=$[0].isIntersecting}).observe(n);function wt(){requestAnimationFrame(wt),ht.update(),!(!dt||document.hidden)&&(yt(Math.min(.05,ht.getDelta())),r.update(),e.render(i,s))}function yt($){nt+=$,d.material.uniforms.time.value+=$*(.35+M.sea*.12);let rt=M.sea/5,it=Math.min(1,40/Math.max(10,S));st.cur+=(st.heel-st.cur)*Math.min(1,$*.9),y.rotation.y+=st.turn*$,C.rotation.x=Math.sin(nt*.55)*.05*rt*(.4+it)+Math.sin(nt*.21)*.01*rt+st.cur,C.rotation.z=Math.sin(nt*.43+1)*.02*rt*(.3+it),C.position.y=Math.sin(nt*.5)*.25*rt*(.5+it);let Tt=M.speed;P.opacity=Math.min(.7,Tt*1),D.opacity=Math.min(.5,Tt*.75),P.map.offset.x=Math.sin(nt*.7)*.004*Tt,D.map.offset.y=Math.sin(nt*2.1)*.01*Tt,T&&T.userData.anim.forEach(Mt=>{Mt.o.rotation.y+=$*Mt.s}),C.updateMatrixWorld(!0),b.update($)}function ut($=2){let rt=e.getPixelRatio(),it=n.clientWidth,Tt=n.clientHeight;e.setPixelRatio(Math.min(4,rt*$)),e.setSize(it,Tt,!1),e.render(i,s);let Mt=e.domElement.toDataURL("image/png");return e.setPixelRatio(rt),e.setSize(it,Tt,!1),e.render(i,s),Mt}return R(),U(M.sea),X(),wt(),{renderer:e,scene:i,camera:s,controls:r,setShip:O,view:H,snapshot:ut,setQuality:J,setSea:U,setSpeed:z,tick:yt,sail($={}){st.heel=$.heel||0,st.turn=$.turn||0,$.reset&&(y.rotation.y=0,st.cur=0)},get sailing(){return st},play:$=>b.play($),fxAvail:()=>b.avail(),get fx(){return b},setSun($,rt){M.elev=$,rt!=null&&(M.azim=rt),R()},autoRotate($){r.autoRotate=$},get state(){return M}}}function Sb(n,t,e){let i=t/n.L,s=n.keel(i),r=n.deckH(i),o=[];for(let l=0;l<=e;l++){let c=s+(r-s)*l/e;o.push([n.hb(t,Math.min(r-1e-6,c)),c])}let a=[];o.forEach(([l,c])=>a.push([n.y0+l,n.z0+c]));for(let l=o.length-1;l>=0;l--)a.push([n.y0-o[l][0],n.z0+o[l][1]]);return a}function wb(n,t,e,i){let s=[],r=n.length,o=h=>t*h[0]+e*h[1]-i;for(let h=0;h<r;h++){let u=n[h],d=n[(h+1)%r],f=o(u),p=o(d);if(f<=0&&s.push(u),f<=0!=p<=0){let x=f/(f-p);s.push([u[0]+(d[0]-u[0])*x,u[1]+(d[1]-u[1])*x])}}let a=0,l=0,c=0;for(let h=0,u=s.length;h<u;h++){let d=s[h],f=s[(h+1)%u],p=d[0]*f[1]-f[0]*d[1];a+=p,l+=(d[0]+f[0])*p,c+=(d[1]+f[1])*p}return a/=2,Math.abs(a)<1e-9?{A:0,y:0,z:0}:{A:Math.abs(a),y:l/(6*a),z:c/(6*a)}}function Eb(n,t=30,e=20){let i=[];for(let s of n){let r=s.L/t;for(let o=0;o<t;o++)i.push({dx:r,poly:Sb(s,(o+.5)*r,e)})}return i}function Xu(n,t,e,i){let s=0,r=0,o=0;for(let a of n){let l=wb(a.poly,t,e,i);s+=l.A*a.dx,r+=l.A*l.y*a.dx,o+=l.A*l.z*a.dx}return{V:s,y:s?r/s:0,z:s?o/s:0}}function Hc(n,t,e,i=2.5,s=80){let r=Eb(n),o=Xu(r,0,1,t).V,a=0,l=0;r.forEach(h=>h.poly.forEach(([u,d])=>{a=Math.max(a,d),l=Math.max(l,Math.abs(u))}));let c=[];for(let h=0;h<=s+1e-9;h+=i){let u=h*Math.PI/180,d=-Math.sin(u),f=Math.cos(u),p=-l-1,x=a+l+1,m=null;for(let g=0;g<28;g++){let y=(p+x)/2;m=Xu(r,d,f,y),m.V<o?p=y:x=y}m=Xu(r,d,f,(p+x)/2),c.push({deg:h,gz:m.y*Math.cos(u)+(m.z-e)*Math.sin(u)})}return c}function Gc(n,t,e){let i=Math.PI/180,s=(c,h)=>{let u=0;for(let d=0;d<n.length-1;d++){let f=n[d],p=n[d+1];if(p.deg<=c||f.deg>=h)continue;let x=Math.max(c,f.deg),m=Math.min(h,p.deg),g=y=>f.gz+(p.gz-f.gz)*(y-f.deg)/(p.deg-f.deg);u+=.5*(g(x)+g(m))*(m-x)*i}return u},r=n[0];n.forEach(c=>{c.gz>r.gz&&(r=c)});let o=Math.max(...n.filter(c=>c.deg>=30).map(c=>c.gz)),a=null;for(let c=1;c<n.length;c++)if(n[c].gz<0&&n[c-1].gz>=0&&n[c].deg>5){a=n[c-1].deg+(n[c].deg-n[c-1].deg)*n[c-1].gz/(n[c-1].gz-n[c].gz);break}let l=[{id:"a30",val:s(0,30),min:.055,unit:"m\xB7rad",d:2},{id:"a40",val:s(0,40),min:.09,unit:"m\xB7rad",d:3},{id:"a3040",val:s(30,40),min:.03,unit:"m\xB7rad",d:3},{id:"gz30",val:o,min:.2,unit:"m",d:2},{id:"amax",val:r.deg,min:e?10:25,unit:"\xB0",d:0},{id:"gm",val:t,min:.15,unit:"m",d:2}];return l.forEach(c=>{c.ok=c.val>=c.min}),{items:l,pass:l.every(c=>c.ok),maxGz:r.gz,maxDeg:r.deg,vanish:a}}var Yu=(n,t,e)=>Lc(n.parts,n.h,e,t.hull).PE/Hr[t.prop].eta*1.15;function Zu(n,t,e){let i=[];for(let s=4;s<=e+1e-9;s+=Math.max(.5,e/40))i.push({v:s,P:Yu(t,n,s)});return i}function Vc(n,t,e){let i=2,s=70;if(Yu(t,n,s)<=e)return s;for(let r=0;r<40;r++){let o=(i+s)/2;Yu(t,n,o)<=e?i=o:s=o}return i}function Ju(n,t){return n.GM>0?2*(.373+.023*(t/n.h.T)-.043*(n.h.Lwl/100))*t/Math.sqrt(n.GM):NaN}function ju(n,t){let e=Hc(t.parts,t.h.T,t.KG+.1);return{gz:e,imo:Gc(e,t.GM,n.hull!=="mono")}}function Ku(n,t){let e=ju(n,t);return{r:t,st:e,coefs:ra(t.parts,t.h),roll:Ju(t,n.hull==="mono"?n.B:t.h.Bwl)}}function Am(n){let t=JSON.parse(JSON.stringify(n));return delete t.lines,delete t.form,delete t._Td,Ri(t)}var Rm={mono:[{id:"slender",LB:8.6,BD:1.6,LBs:4.6,BDs:1.9},{id:"balanced",LB:7.4,BD:1.62,LBs:3.9,BDs:1.9},{id:"stable",LB:6.2,BD:1.7,LBs:3.4,BDs:2}],cat:[{id:"slender",LB:3.9,BD:2.6,LBs:3.9,BDs:2.6},{id:"balanced",LB:3.3,BD:2.7,LBs:3.3,BDs:2.7},{id:"stable",LB:2.8,BD:2.8,LBs:2.8,BDs:2.8}],tri:[{id:"slender",LB:4.6,BD:3.2,LBs:4.6,BDs:3.2},{id:"balanced",LB:4,BD:3.3,LBs:4,BDs:3.3},{id:"stable",LB:3.4,BD:3.4,LBs:3.4,BDs:3.4}]},Tb=n=>n.eq.AF==="heli"?90:n.eq.AF==="helideck"?70:n.eq.AF==="uav"?38:12,Cm=n=>Math.round(n*10)/10;function Ab(n,t,e){let i=n.hull==="mono"?Math.min(1,Math.max(0,(e-18)/52)):1,s=t.LBs+(t.LB-t.LBs)*i,r=t.BDs+(t.BD-t.BDs)*i,o=Cm(Math.min(40,Math.max(3,e/s))),a=Cm(Math.min(20,Math.max(1.5,o/r)));return Object.assign(JSON.parse(JSON.stringify(n)),{L:Math.round(e),B:o,D:a})}var Rb=n=>n.checks.every(t=>t.ok);function Wc(n,t){let e=Rm[n.hull]||Rm.mono,i=n._minT||0,s=a=>Rb(a)&&a.disp>=i,r=e.map(a=>({s:a,L:Math.max(Tb(n),n.hull==="mono"?12:14),done:!1,hit:null})),o=220;return new Promise(a=>{function l(){let c=performance.now();for(;performance.now()-c<30;){let u=r.find(p=>!p.done);if(!u)break;let d=Ab(n,u.s,u.L);d._fast=!0;let f=Ri(d);if(s(f)){delete d._fast;let p=Ri(d),x=Gc(Hc(p.parts,p.h.T,p.KG+.1,5,60),p.GM,d.hull!=="mono");if(s(p)&&x.pass){u.hit={d,r:p,shape:u.s.id},u.done=!0;continue}}u.L=u.L<40?u.L+1:u.L*1.03,u.L>o&&(u.done=!0)}let h=r.reduce((u,d)=>u+(d.done?1:Math.min(.95,(d.L-12)/(o-12))),0)/r.length;t&&t(h),r.every(u=>u.done)?a(r.map(u=>u.hit).filter(Boolean)):setTimeout(l,0)}l()})}var Xs={patrol:{ko:"\uC5F0\uC548 \uACBD\uBE44",en:"Coastal patrol",icon:"\u2693",kd:"\uD574\uC548 \uAC00\uAE4C\uC774 \uC21C\uCC30\xB7\uAC80\uBB38",ed:"Patrol and inspect near the coast",eq:{A:"gun40",BR:"eoir",M:"radar2d",M2:"rws12",SD:["rhib"]},air:"none",airs:["none","uav","helideck"],speeds:[24,28,32],ranges:[800,1500,2500],small:!0,minT:200,ref:{ko:"\uAC80\uB3C5\uC218\uB9AC\uAE09 \uACE0\uC18D\uD568 570 t, \uCC38\uC218\uB9AC\uAE09 200 t\uAE09",en:"Gumdoksuri-class 570 t, Chamsuri-class about 200 t"}},asw:{ko:"\uB300\uC7A0 \uD638\uC704",en:"Anti-submarine escort",icon:"\u25CE",kd:"\uC7A0\uC218\uD568 \uCC3E\uAE30, \uD5EC\uAE30\xB7\uC5B4\uB8B0\xB7\uC18C\uB098",ed:"Hunt submarines: helicopter, torpedoes, sonar",eq:{A:"gun76",B:"vls16",BR:"eoir",M:"radar2d",SD:["rhib","tt3","decoy"],H:"ciws",SN:"sonarHT"},air:"heli",airs:["none","helideck","heli"],speeds:[26,28,30],ranges:[3e3,4500,7e3],minT:3e3,ref:{ko:"\uB300\uAD6C\uAE09 \uD638\uC704\uD568 \uB9CC\uC7AC 3,600 t (122 m)",en:"Daegu-class frigate 3,600 t full load (122 m)"}},aaw:{ko:"\uD568\uB300 \uBC29\uACF5",en:"Fleet air defence",icon:"\u2726",kd:"\uD070 \uB808\uC774\uB354\uC640 \uBBF8\uC0AC\uC77C\uB85C \uD568\uB300 \uC9C0\uD0A4\uAE30",ed:"Big radar and missiles to guard a fleet",eq:{A:"gun127",B:"vls64",BR:"ciws",M:"aesa",M1:"ssm8",M2:"vls32",SD:["rhib","tt3","decoy"],H:"ciws",SN:"sonarHT"},air:"heli",airs:["none","helideck","heli"],speeds:[28,30,32],ranges:[4e3,5500,7e3],minT:7e3,ref:{ko:"45\uD615 \uAD6C\uCD95\uD568 7,350~8,500 t (152 m), \uC138\uC885\uB300\uC655\uAE09 \uB9CC\uC7AC 10,000 t (166 m)",en:"Type 45 destroyer 7,350 to 8,500 t (152 m), Sejong the Great-class 10,000 t full load (166 m)"}},multi:{ko:"\uB2E4\uBAA9\uC801 \uD638\uC704",en:"General-purpose frigate",icon:"\u25C6",kd:"\uB300\uACF5\xB7\uB300\uD568\xB7\uB300\uC7A0\uC744 \uACE0\uB974\uAC8C",ed:"A bit of everything: air, surface, submarine",eq:{A:"gun76",B:"vls32",BR:"eoir",M:"aesa",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ram",SN:"sonarH"},air:"heli",airs:["none","helideck","heli"],speeds:[26,28,30],ranges:[3500,4500,6e3],minT:4e3,ref:{ko:"FREMM \uD638\uC704\uD568 6,000~6,700 t (142 m), \uB300\uAD6C\uAE09 \uB9CC\uC7AC 3,600 t",en:"FREMM frigate 6,000 to 6,700 t (142 m), Daegu-class 3,600 t full load"}},module:{ko:"\uC784\uBB34 \uBAA8\uB4C8 \uC9C0\uC6D0",en:"Mission-module ship",icon:"\u25A3",kd:"\uCEE8\uD14C\uC774\uB108 \uC784\uBB34 \uC7A5\uBE44\uB85C \uAE30\uB8B0\xB7\uD2B9\uC218\uC804\xB7\uAD6C\uC870",ed:"Container modules for mines, special forces, rescue",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"bay",SD:["rhib","decoy"]},air:"uav",airs:["none","uav","helideck","heli"],speeds:[22,26,30],ranges:[2e3,3500,5e3],minT:2500,ref:{ko:"\uC778\uB514\uD39C\uB358\uC2A4\uAE09 \uC5F0\uC548\uC804\uD22C\uD568 \uB9CC\uC7AC 3,104 t (127 m, \uC0BC\uB3D9\uC120)",en:"Independence-class LCS 3,104 t full load (127 m, trimaran)"}},usv:{ko:"\uBB34\uC778 \uAC10\uC2DC",en:"Unmanned patrol",icon:"\u25C7",kd:"\uC0AC\uB78C \uC5C6\uC774 \uC624\uB798 \uAC10\uC2DC",ed:"Watch the sea with no crew aboard",eq:{A:"rws12",BR:"eoir",M:"navrad",SD:[]},air:"none",airs:["none"],speeds:[28,34,40],ranges:[300,600,1e3],crewless:!0,small:!0,ref:{ko:"\uBB34\uC778 \uC218\uC0C1\uC815\uC740 \uBCF4\uD1B5 10~40 m, \uC218\uC2ED~\uBC31\uC5EC t",en:"Unmanned surface vessels are usually 10 to 40 m and tens to a hundred-odd tonnes"}}};function Cb(n,t){return n.small?"jet":t<=27?"codad":t<=30?"codag":"cogag"}function Pb(n,t){let e=Xs[n.mission],i=e.speeds[n.speed],s=e.ranges[n.range],r=JSON.parse(JSON.stringify(e.eq));return n.air&&n.air!=="none"?r.AF=n.air:delete r.AF,r.AF!=="heli"&&r.AF!=="uav"&&delete r.H,Object.assign({hull:"mono",L:60,B:9,D:5,paint:"haze"},t,{hull:"mono",vmax:i,vcr:Math.min(20,Math.max(12,Math.round(i*.55))),range:s,prop:Cb(e,i),crewless:!!e.crewless,eq:r,off:{},hv:2,_minT:e.minT||0})}async function Pm(n,t,e){let i=Pb(n,t),s=["mono","tri"].concat(i.eq.AF==="heli"?[]:["cat"]);for(let r=0;r<s.length;r++){let o=Object.assign(JSON.parse(JSON.stringify(i)),{hull:s[r]}),a=await Wc(o,l=>e&&e((r+l)/s.length));if(a.length)return e&&e(1),a.forEach(l=>delete l.d._minT),{hull:s[r],res:a,base:o,minT:i._minT,ref:Xs[n.mission].ref}}return e&&e(1),{hull:null,res:[],base:i}}var Im=9.81,Ib=1.225,Lb=[0,.9,2.4,4.4,6.7,9.3,12.3,15.5,18.9,22.6,26.4,30.5,34];function Lm(n,t){if(!(t>0))return 0;let e=Math.PI/180;for(let i=0;i<n.length-1;i++){let s=n[i],r=n[i+1],o=s.gz-t*Math.cos(s.deg*e),a=r.gz-t*Math.cos(r.deg*e);if(o<=0&&a>0)return s.deg+(r.deg-s.deg)*-o/(a-o);if(i===0&&o>0)return 0}return null}function da(n,t,e={}){var B;let i=e.st||ju(n,t),s=i.gz,r=t.h.T,o=t.h.Lwl,a=t.disp,l=e.Pref||t.Pinst,c=Vc(n,t,l),h=4.5*o,u=h/2,d=(e.vTurn||Math.min(c,n.vmax))*.5144*.8,f=d*d/(Im*u)*Math.max(0,t.KG-r/2),p=Lm(s,f),x=(B=e.bf)!=null?B:8,m=Lb[Math.max(0,Math.min(12,x))],g=Math.max(n.D+2,e.top||n.D+8),y=o*Math.max(.5,n.D-r),C=(n.D+r)/2,b=.3*n.L*(g-n.D),T=n.D+(g-n.D)*.4,S=y+b,_=(y*C+b*T)/S,N=.5*Ib*m*m*1.2*S*(_-r/2)/(a*1e3*Im),P=Lm(s,N),D=s.reduce((w,v)=>v.gz>w.gz?v:w,s[0]);return{top:g,vTop:c,Pref:l,TD:h,vTurnKn:d/.5144,armTurn:f,heelTurn:p,bf:x,Vw:m,A:S,zA:_,armWind:N,heelWind:P,roll:Ju(t,n.hull==="mono"?n.B:t.h.Bwl),GM:t.GM,KG:t.KG,gzMax:D,gz:s}}function Dm(n,t){let e=r=>({struct:r.W.struct,outfit:r.W.outfit,mach:r.W.mach,elec:r.W.elec,equip:r.W.equip,special:r.W.special||0,accom:r.W.accom,fuel:r.dwt.fuel,other:r.dw-r.dwt.fuel}),i=e(n),s=e(t);return Object.keys(i).map(r=>({k:r,dw:s[r]-i[r]})).filter(r=>Math.abs(r.dw)>=Math.max(2,4e-4*t.disp)).sort((r,o)=>Math.abs(o.dw)-Math.abs(r.dw)).slice(0,3)}var Db="http://www.w3.org/2000/svg",Yr=(n,t,e)=>Math.max(t,Math.min(e,n)),Nb=n=>Math.round(n*1e3)/1e3,ws={plan:[.05,1],rake:[0,2.5],cut:[0,1],sheer:[0,.5],flare:[0,.6],qAft:[.7,10],qMid:[.7,10],qFwd:[.7,10]};function Nm(n){return n?[...n.plan,n.rake,n.cut,n.sheer,n.flare,n.qAft,n.qMid,n.qFwd].map(t=>Nb(t)).join("_"):""}function Fm(n){let t=String(n||"").split("_").map(Number);if(t.length!==qs.length+7||t.some(s=>!isFinite(s)))return null;let e=qs.length,i={plan:t.slice(0,e).map(s=>Yr(s,...ws.plan))};return["rake","cut","sheer","flare","qAft","qMid","qFwd"].forEach((s,r)=>{i[s]=Yr(t[e+r],...ws[s])}),i}function Ke(n,t,e){let i=document.createElementNS(Db,n);for(let s in t)i.setAttribute(s,t[s]);return e&&e.appendChild(i),i}var Xr=n=>n.map((t,e)=>(e?"L":"M")+t[0].toFixed(1)+" "+t[1].toFixed(1)).join("");function Um(n,t,e,i){n.innerHTML="";let s=360,r={},o=(f,p,x,m)=>{let g=document.createElement("div");g.className="wb-ln",g.innerHTML=`<div class="wb-ln-h"><b>${x}</b><span>${m}</span></div>`;let y=Ke("svg",{viewBox:`0 0 ${s} ${p}`,class:"wb-ln-svg",role:"img","aria-label":x});g.appendChild(y),n.appendChild(g),r[f]={svg:y,h:p}};o("plan",120,i.lnPlan,i.lnPlanHint),o("prof",120,i.lnProf,i.lnProfHint),o("body",150,i.lnBody,i.lnBodyHint);let a=document.createElement("div");a.className="wb-ln-coef",n.appendChild(a);let l=null,c=null,h=()=>{let f=t();return f.lines?JSON.parse(JSON.stringify(f.lines)):Dp(f.hull,f.L)};function u(){let f=t();l=h();let p=bs(f.hull,f.L,f.B,f.D,l),x=p[0],m=x.L,g=x.D,y=x.b/2,C=x.deckH(1),b=f._T||g*.5;{let{svg:T,h:S}=r.plan;T.innerHTML="";let _=14,E=(s-2*_)/m,N=S/2,P=Math.min((S/2-12)/y,E*3.2),D=R=>Math.min(x.deckH(R/m),g)*.999,B=Math.min(b,g*.99),w=[],v=[];for(let R=0;R<=80;R++){let F=m*R/80;w.push([_+F*E,N-x.hb(F,D(F))*P]),v.push([_+F*E,N-x.hb(F,B)*P])}let M=w.map(([R,F])=>[R,2*N-F]).reverse();Ke("path",{d:Xr(w.concat(M))+"Z",class:"ln-fill"},T),Ke("path",{d:Xr(v),class:"ln-wl"},T),Ke("path",{d:Xr(v.map(([R,F])=>[R,2*N-F])),class:"ln-wl"},T),Ke("line",{x1:_,x2:s-_,y1:N,y2:N,class:"ln-cl"},T);let A=x.stemX(g);qs.forEach((R,F)=>{let U=R*A,z=N-l.plan[F]*y*P;Ke("line",{x1:_+U*E,x2:_+U*E,y1:N,y2:N-y*P,class:"ln-st"},T);let O=Ke("circle",{cx:_+U*E,cy:z,r:7,class:"ln-h"},T);O.dataset.k="plan",O.dataset.i=F,O._map=(k,q)=>{l.plan[F]=Yr((N-q)/(y*P),...ws.plan)}}),Ke("text",{x:_,y:S-4,class:"ln-t"},T).textContent=b.lnAft,Ke("text",{x:s-_,y:S-4,class:"ln-t","text-anchor":"end"},T).textContent=b.lnFwd}{let{svg:T,h:S}=r.prof;T.innerHTML="";let _=14,E=(s-2*_)/m,N=Math.min((S-26)/(C*1.05),E*3.2),P=S-14,D=(R,F)=>[_+R*E,P-F*N],B=[],w=[];for(let R=0;R<=80;R++){let F=R/80;B.push(D(Math.min(F*m,x.stemX(x.keel(F)+.001)),x.keel(F))),w.push(D(F*m,x.deckH(F)))}let v=[];for(let R=0;R<=20;R++){let F=C*R/20;v.push(D(x.stemX(F),F))}let M=[D(0,x.deckH(0)),D(0,x.keel(0)),...B.filter(([R])=>R<D(x.stemX(0),0)[0]),...v,...w.slice().reverse()];Ke("path",{d:Xr(M)+"Z",class:"ln-fill"},T),Ke("line",{x1:_-6,x2:s-_+6,y1:P-b*N,y2:P-b*N,class:"ln-wl"},T),[{k:"rake",x:x.stemX(C),z:C,map:R=>{l.rake=Yr((m-(R-_)/E)/C,...ws.rake)}},{k:"sheer",x:m*.82,z:x.deckH(.82),map:(R,F)=>{l.sheer=Yr(((P-F)/N/g-1)/.4096,...ws.sheer)}},{k:"cut",x:0,z:x.keel(0),map:(R,F)=>{l.cut=Yr((P-F)/N/(.4*g),...ws.cut)}}].forEach(R=>{let[F,U]=D(R.x,R.z),z=Ke("circle",{cx:F,cy:U,r:7,class:"ln-h"},T);z.dataset.k=R.k,z._map=R.map}),Ke("text",{x:_,y:12,class:"ln-t"},T).textContent=b.lnStern,Ke("text",{x:s-_,y:12,class:"ln-t","text-anchor":"end"},T).textContent=b.lnBow}{let{svg:T,h:S}=r.body;T.innerHTML="";let _=s/2,E=S-12,N=Math.min((s/2-16)/(y*1.15),(S-22)/(C*1.02)),P=(v,M)=>[_+v*N,E-M*N];Ke("line",{x1:_,x2:_,y1:6,y2:S-4,class:"ln-cl"},T),Ke("line",{x1:8,x2:s-8,y1:E-b*N,y2:E-b*N,class:"ln-wl"},T);let D=(v,M)=>{let A=v*m,R=x.keel(v),F=x.deckH(v),U=[];for(let z=0;z<=30;z++){let O=R+(F-R)*z/30,k=x.hb(A,Math.min(F-1e-6,O));U.push(P(M*k,O))}return U};[.02,.1,.2,.3,.4,.5].forEach(v=>Ke("path",{d:Xr(D(v,-1)),class:v===.5?"ln-mid":"ln-sec"},T)),[.5,.6,.7,.8,.9,.95].forEach(v=>Ke("path",{d:Xr(D(v,1)),class:v===.5?"ln-mid":"ln-sec"},T));let B=(v,M,A)=>{let R=ws[v][0],F=ws[v][1],U=O=>M(bs(f.hull,f.L,f.B,f.D,Object.assign({},l,{[v]:O}))[0]),z=U(F)>U(R);for(let O=0;O<24;O++){let k=(R+F)/2;U(k)<A===z?R=k:F=k}l[v]=(R+F)/2},w=(v,M,A,R)=>{let F=X=>{let J=X.keel(M),st=X.deckH(M);return X.hb(M*m,R<1?J+(st-J)*R:st-1e-6)},U=x.keel(M),z=x.deckH(M),O=R<1?U+(z-U)*R:z,[k,q]=P(A*F(x),O),H=Ke("circle",{cx:k,cy:q,r:7,class:"ln-h"},T);H.dataset.k=v,H._map=X=>B(v,F,Math.abs(X-_)/N)};w("qAft",.2,-1,.5),w("qMid",.5,1,.5),w("qFwd",.8,1,.5),w("flare",.9,1,1),Ke("text",{x:10,y:14,class:"ln-t"},T).textContent=b.lnAftSt,Ke("text",{x:s-10,y:14,class:"ln-t","text-anchor":"end"},T).textContent=b.lnFwdSt}}function d(f,p){let x=f.createSVGPoint();return x.x=p.clientX,x.y=p.clientY,x.matrixTransform(f.getScreenCTM().inverse())}return Object.values(r).forEach(({svg:f})=>{f.addEventListener("pointerdown",x=>{let m=x.target.closest(".ln-h");m&&(x.preventDefault(),f.setPointerCapture(x.pointerId),c={svg:f,k:m.dataset.k,i:m.dataset.i,map:m._map},m.classList.add("on"))}),f.addEventListener("pointermove",x=>{if(!c||c.svg!==f)return;let m=d(f,x);c.map(m.x,m.y),e(JSON.parse(JSON.stringify(l))),u();let g=[...f.querySelectorAll(".ln-h")].find(y=>y.dataset.k===c.k&&y.dataset.i===c.i);g&&(g.classList.add("on"),c.map=g._map)});let p=()=>{c&&(c=null,e(JSON.parse(JSON.stringify(l)),!0))};f.addEventListener("pointerup",p),f.addEventListener("pointercancel",p)}),{draw:u,setCoefs(f){a.innerHTML=f}}}var Fb="http://www.w3.org/2000/svg",In=(n,t,e)=>Math.max(t,Math.min(e,n)),pa=n=>Math.round(n*1e4)/1e4,fa=["Cp","Cm","lcb","cwp","iE","wT","tT","rake","sheer","flare","fore"];function km(n){return n?[...fa.map(t=>pa(n[t])),n.lock===!1?0:1,..._n.map((t,e)=>pa((n.sac||[])[e]||0)),..._n.map((t,e)=>pa((n.wl||[])[e]||0))].join("_"):""}function Bm(n){let t=String(n||"").split("_").map(Number),e=fa.length+1+2*_n.length;if(t.length!==e||t.some(r=>!isFinite(r)))return null;let i={};fa.forEach((r,o)=>{i[r]=In(t[o],...ti[r])}),i.lock=t[fa.length]!==0;let s=fa.length+1;return i.sac=_n.map((r,o)=>In(t[s+o],...ti.bump)),i.wl=_n.map((r,o)=>In(t[s+_n.length+o],...ti.bump)),i}function Ne(n,t,e){let i=document.createElementNS(Fb,n);for(let s in t)i.setAttribute(s,t[s]);return e&&e.appendChild(i),i}var ts=n=>n.map((t,e)=>(e?"L":"M")+t[0].toFixed(1)+" "+t[1].toFixed(1)).join(""),Ub=n=>n.hull==="cat"?n.B*.3:n.hull==="tri"?Math.min(n.B*.4,n.L/8):n.B;function kb(n){let t=n.form.Td,e=[];for(let i of[.25,.5,.75,1,1.25,1.5]){let s=t*i,r=Math.max(0,n.lwlAt?n.lwlAt(Math.min(s,t))[0]:0)+.02*n.L,o=n.stemX(s)-.02*n.L;if(o<=r)continue;let a=null,l=0,c=0,h=2e-4*n.b;for(let u=0;u<=300;u++){let d=r+(o-r)*u/300,f=n.hb(d,Math.min(s,n.deckH(d/n.L)-1e-6));if(a!==null&&Math.abs(f-a)>h){let p=Math.sign(f-a);l&&p!==l&&c++,l=p,a=f}else a===null&&(a=f)}c>1&&e.push({f:i,n:c-1})}return e}function Om(n,t){let{T:e,f:i}=t;n.innerHTML="";let s=360,r=(w,v,M,A,R,F)=>`<div class="wb-fm"><label for="fm_${w}">${R} <b id="fm_${w}O"></b>${F?`<span class="tip" tabindex="0" data-tip="${F}">?</span>`:""}</label><input type="range" id="fm_${w}" data-k="${w}" min="${v}" max="${M}" step="${A}"></div>`,o=(w,v)=>`<label class="ck wb-fmck"><input type="checkbox" id="fm_${w}A" data-auto="${w}"> ${v}</label>`,a=document.createElement("div");a.className="wb-fmbox",a.innerHTML=`<div class="wb-fmgrid">
${r("Cp",.52,.74,.005,e.fm.Cp,e.fm.CpTip)}${r("Cm",.62,.94,.01,e.fm.Cm,e.fm.CmTip)}
${r("lcb",-6,2,.1,e.fm.lcb,e.fm.lcbTip)}
<div class="wb-fm">${o("cwp",e.fm.auto)}${r("cwp",.66,.86,.005,e.fm.cwp,e.fm.cwpTip)}</div>
<div class="wb-fm">${o("iE",e.fm.auto)}${r("iE",4,30,.5,e.fm.iE,e.fm.iETip)}</div>
${r("wT",.3,.98,.01,e.fm.wT,e.fm.wTTip)}${r("tT",0,.6,.01,e.fm.tT,e.fm.tTTip)}
${r("flare",0,.6,.01,e.fm.flare,"")}</div>
<label class="ck wb-fmlock"><input type="checkbox" id="fm_lock"> ${e.fm.lock}</label>
<div class="actions wb-fmacts"><button type="button" class="ghost" id="fm_fit">${e.fm.fit}</button><button type="button" class="ghost" id="fm_clear">${e.fm.clear}</button><button type="button" class="ghost" id="fm_reset">${e.fm.reset}</button><button type="button" class="ghost" id="fm_csv">${e.fm.csv}</button><button type="button" class="ghost" id="fm_obj">${e.fm.obj}</button></div>
<p class="hint" id="fm_msg"></p>`,n.appendChild(a);let l={},c=(w,v,M,A)=>{let R=document.createElement("div");R.className="wb-ln",R.innerHTML=`<div class="wb-ln-h"><b>${M}</b><span>${A}</span></div>`;let F=Ne("svg",{viewBox:`0 0 ${s} ${v}`,class:"wb-ln-svg",role:"img","aria-label":M});R.appendChild(F),n.appendChild(R),l[w]={svg:F,h:v}};c("sac",116,e.fm.pSac,e.fm.pSacHint),c("plan",120,e.lnPlan,e.fm.pPlanHint),c("prof",120,e.lnProf,e.fm.pProfHint),c("body",150,e.lnBody,e.fm.pBodyHint);let h=document.createElement("div");h.className="wb-ln-coef",n.appendChild(h);let u=null,d=null,f=null,p=null,x="",m=w=>a.querySelector("#"+w),g=()=>{let w=t.getD(),v=Vr(w.hull,w.L),M=w.form||{};for(let A in M)v[A]=Array.isArray(M[A])?M[A].slice():M[A];return v},y=w=>{let v=t.getD();return Pc({L:v.L,b:Ub(v),D:v.D,Td:v._Td||v._T||v.D*.45,F:w})},C={Cp:3,Cm:2,lcb:1,cwp:3,iE:1,wT:2,tT:2,flare:2};function b(){a.querySelectorAll("input[type=range][data-k]").forEach(v=>{let M=v.dataset.k,A=u[M];M==="cwp"&&!(A>0)&&(A=d.form.got.Cwp),M==="iE"&&!(A>0)&&(A=d.form.iEset),v.value=A,v.disabled=(M==="cwp"||M==="iE")&&!(u[M]>0);let R=m("fm_"+M+"O");R&&(R.textContent=i(A,C[M])+(M==="lcb"?" %":M==="iE"?"\xB0":""))}),m("fm_cwpA").checked=!(u.cwp>0),m("fm_iEA").checked=!(u.iE>0),m("fm_lock").checked=u.lock!==!1;let w=u.cwp>0&&Math.abs(d.form.got.Cwp-u.cwp)>.004;m("fm_msg").textContent=x||(w?e.fm.cwpMiss(i(d.form.got.Cwp,3)):"")}function T(){u=g(),d=y(u),f=(u.sac||[]).some(z=>z)||(u.wl||[]).some(z=>z)?y(Object.assign({},u,{sac:[],wl:[]})):null,b();let w=d,v=w.L,M=w.b/2,A=w.form.Td,R=w.form.xs,F=w.deckH(1),U=w.curves.station;{let{svg:z,h:O}=l.sac;z.innerHTML="";let k=14,q=(s-2*k)/v,H=O-16,X=O-32,J=(yt,ut)=>[k+yt*R*q,H-ut*X],st=[],ht=[];for(let yt=0;yt<=120;yt++){let ut=yt/120;st.push(J(ut,U(ut).a)),f&&ht.push(J(ut,f.curves.station(ut).a))}Ne("path",{d:ts([J(0,0),...st,J(1,0)])+"Z",class:"ln-fill"},z),f&&Ne("path",{d:ts(ht),class:"ln-base"},z),Ne("line",{x1:k,x2:k+R*q,y1:H,y2:H,class:"ln-cl"},z);let nt=.5+w.form.got.lcb/100,[dt,wt]=J(nt,0);Ne("path",{d:`M${dt} ${wt}l-5 8h10z`,class:"ln-lcb"},z),_n.forEach((yt,ut)=>{if(ut===3)return;let[$,rt]=J(yt,U(yt).a),it=Ne("circle",{cx:$,cy:rt,r:7,class:"ln-h"},z);it.dataset.k="sac",it.dataset.i=ut,it._map=(Tt,Mt)=>_("sac",ut,In((H-Mt)/X,.02,1))}),Ne("text",{x:k,y:11,class:"ln-t"},z).textContent=`Cp ${i(w.form.got.Cp,3)} \xB7 LCB ${i(w.form.got.lcb,1)} %`,Ne("text",{x:s-k,y:11,class:"ln-t","text-anchor":"end"},z).textContent=f?e.fm.dashed:"",Ne("text",{x:k,y:O-3,class:"ln-t"},z).textContent=e.lnAft,Ne("text",{x:s-k,y:O-3,class:"ln-t","text-anchor":"end"},z).textContent=e.lnFwd}{let{svg:z,h:O}=l.plan;z.innerHTML="";let k=14,q=(s-2*k)/v,H=O/2,X=Math.min((O/2-10)/M,q*3.2),J=[],st=[],ht=[];for(let nt=0;nt<=120;nt++){let dt=v*nt/120;J.push([k+dt*q,H-w.hb(dt,w.deckH(dt/v)-1e-6)*X]),dt<=R&&(st.push([k+dt*q,H-M*U(dt/R).w*X]),f&&ht.push([k+dt*q,H-M*f.curves.station(dt/R).w*X]))}Ne("path",{d:ts(J.concat(J.map(([nt,dt])=>[nt,2*H-dt]).reverse()))+"Z",class:"ln-fill"},z),Ne("path",{d:ts(st),class:"ln-dwl"},z),Ne("path",{d:ts(st.map(([nt,dt])=>[nt,2*H-dt])),class:"ln-dwl"},z),f&&Ne("path",{d:ts(ht),class:"ln-base"},z),Ne("line",{x1:k,x2:s-k,y1:H,y2:H,class:"ln-cl"},z),_n.forEach((nt,dt)=>{if(dt===3)return;let wt=k+nt*R*q,yt=H-M*U(nt).w*X,ut=Ne("circle",{cx:wt,cy:yt,r:7,class:"ln-h"},z);ut.dataset.k="wl",ut.dataset.i=dt,ut._map=($,rt)=>_("wl",dt,In((H-rt)/(M*X),.02,1))}),Ne("text",{x:k,y:O-3,class:"ln-t"},z).textContent=`Cwp ${i(w.form.got.Cwp,3)} \xB7 ${e.fm.iEs} ${i(w.form.iE,1)}\xB0`,Ne("text",{x:s-k,y:O-3,class:"ln-t","text-anchor":"end"},z).textContent=e.lnFwd}{let{svg:z,h:O}=l.prof;z.innerHTML="";let k=14,q=(s-2*k)/v,H=Math.min((O-26)/(F*1.05),q*3.2),X=O-14,J=(yt,ut)=>[k+yt*q,X-ut*H],st=[],ht=[];for(let yt=0;yt<=120;yt++){let ut=v*yt/120;(ut<=w.stemX(0)+1e-6||w.keel(ut/v)<A)&&st.push(J(ut,Math.max(0,w.keel(ut/v)))),ht.push(J(ut,w.deckH(ut/v)))}let nt=[];for(let yt=0;yt<=30;yt++){let ut=F*yt/30;nt.push(J(w.stemX(ut),ut))}let dt=st.filter(([yt])=>yt<=J(w.stemX(0),0)[0]+.5);Ne("path",{d:ts([J(0,w.deckH(0)),...dt,...nt,...ht.slice().reverse()])+"Z",class:"ln-fill"},z),Ne("line",{x1:k-6,x2:s-k+6,y1:X-A*H,y2:X-A*H,class:"ln-wl"},z),[{k:"rake",x:R,z:A,map:yt=>{let ut=(yt-k)/q;E("rake",In((v-ut)/Math.max(.1,F-A),...ti.rake))}},{k:"sheer",x:v*.82,z:w.deckH(.82),map:(yt,ut)=>{E("sheer",In(((X-ut)/H/w.D-1)/.4096,...ti.sheer))}},{k:"tT",x:0,z:w.keel(0),map:(yt,ut)=>{E("tT",In(1-(X-ut)/H/A,...ti.tT))}},{k:"fore",x:w.form.uff*R,z:0,map:yt=>{E("fore",In(1-(yt-k)/q/R,...ti.fore))}}].forEach(yt=>{let[ut,$]=J(yt.x,yt.z),rt=Ne("circle",{cx:ut,cy:$,r:7,class:"ln-h"},z);rt.dataset.k=yt.k,rt._map=yt.map}),Ne("text",{x:k,y:12,class:"ln-t"},z).textContent=e.lnStern,Ne("text",{x:s-k,y:12,class:"ln-t","text-anchor":"end"},z).textContent=e.lnBow}{let{svg:z,h:O}=l.body;z.innerHTML="";let k=s/2,q=O-12,H=Math.min((s/2-16)/(M*1.12),(O-22)/(F*1.02)),X=(st,ht)=>[k+st*H,q-ht*H];Ne("line",{x1:k,x2:k,y1:6,y2:O-4,class:"ln-cl"},z),Ne("line",{x1:8,x2:s-8,y1:q-A*H,y2:q-A*H,class:"ln-wl"},z);let J=(st,ht)=>{let nt=Math.min(st*R,v-.001),dt=w.keel(nt/v),wt=w.deckH(nt/v),yt=[];for(let ut=0;ut<=40;ut++){let $=dt+(wt-dt)*ut/40,rt=w.hb(nt,Math.min(wt-1e-6,$));yt.push(X(ht*rt,$))}return yt};for(let st=0;st<=10;st++){let ht=st/20;Ne("path",{d:ts(J(Math.max(.005,ht),-1)),class:st===10?"ln-mid":"ln-sec"},z)}for(let st=10;st<=20;st++){let ht=st/20;Ne("path",{d:ts(J(Math.min(.995,ht),1)),class:st===10?"ln-mid":"ln-sec"},z)}_n.forEach((st,ht)=>{if(ht===3)return;let nt=st<.5?-1:1,dt=U(st),wt=st*R,yt=A*(1-dt.t),ut=yt+.5*(A-yt),[$,rt]=X(nt*w.hb(wt,ut),ut),it=Ne("circle",{cx:$,cy:rt,r:7,class:"ln-h"},z);it.dataset.k="body",it.dataset.i=ht,it._map=Tt=>{let Mt=d.curves.station(st),Ht=M*Mt.w;if(Ht<=0)return;let Ut=In(Math.abs(Tt-k)/H/Ht,.3,.995),qt=.42,Vt=.96;for(let re=0;re<30;re++){let K=(qt+Vt)/2;Nu(.5,K)<Ut?qt=K:Vt=K}_("sac",ht,In((qt+Vt)/2*Mt.w*Mt.t/u.Cm,.02,1))}}),Ne("text",{x:10,y:14,class:"ln-t"},z).textContent=e.lnAftSt,Ne("text",{x:s-10,y:14,class:"ln-t","text-anchor":"end"},z).textContent=e.lnFwdSt}}let S=w=>{if(u.lock===!1)return!0;let v=w.form.got,M=w.form.target;return Math.abs(v.Cp-M.Cp)<.002&&Math.abs(v.lcb-M.lcb)<.08&&(!M.Cwp||Math.abs(v.Cwp-M.Cwp)<.004||Math.abs(v.Cwp-M.Cwp)<=Math.abs(d.form.got.Cwp-M.Cwp)+1e-4)};function _(w,v,M){let A=(u[w]||_n.map(()=>0)).slice(),R=A.slice(),F=O=>{let k=R.slice();return k[v]=O,y(Object.assign({},u,{[w]:k}))},U=O=>w==="wl"?O.curves.station(_n[v]).w:O.curves.station(_n[v]).a;{let O=H=>U(F(H))-M,k=R[v],q=O(k);if(Math.abs(q)>=.002){let H=q+M,X=In((1+k)*(M/Math.max(.001,H))-1,...ti.bump),J=O(X),st=Math.abs(q)<Math.abs(J)?k:X,ht=Math.min(Math.abs(q),Math.abs(J));for(let nt=0;nt<4&&q*J>0;nt++){let dt=In(X+2*(X-k),...ti.bump);if(dt===X)break;k=X,q=J,X=dt,J=O(X),Math.abs(J)<ht&&(ht=Math.abs(J),st=X)}if(q*J<0){let nt=0;for(let dt=0;dt<10&&ht>=.002;dt++){let wt=(k*J-X*q)/(J-q),yt=O(wt);Math.abs(yt)<ht&&(ht=Math.abs(yt),st=wt),yt*J>0?(X=wt,J=yt,nt===-1&&(q/=2),nt=-1):(k=wt,q=yt,nt===1&&(J/=2),nt=1)}}R[v]=st}}let z=!1;if(!S(F(R[v]))){let O=A[v],k=R[v];for(let q=0;q<10;q++){let H=(O+k)/2;S(F(H))?O=H:k=H}R[v]=O,z=!0}x=z?e.fm.limit:"",u[w]=R,N()}function E(w,v){u[w]=v,N()}function N(w){t.onChange(JSON.parse(JSON.stringify(u)),w)}a.addEventListener("input",w=>{let v=w.target.dataset.k;v&&(u[v]=+w.target.value,x="",N(),T())}),a.addEventListener("change",w=>{let v=w.target;if(v.dataset.k){u[v.dataset.k]=+v.value,N(!0);return}if(v.dataset.auto){let M=v.dataset.auto;u[M]=v.checked?0:+pa(M==="cwp"?d.form.got.Cwp:d.form.iEset),N(!0);return}v.id==="fm_lock"&&(u.lock=v.checked,N(!0))}),m("fm_clear").addEventListener("click",()=>{u.sac=_n.map(()=>0),u.wl=_n.map(()=>0),x="",N(!0)}),m("fm_reset").addEventListener("click",()=>{x="",t.onChange(null,!0)}),m("fm_fit").addEventListener("click",()=>{let w=t.getD(),v=w.vmax*.5144/Math.sqrt(9.81*Math.max(1,d.form.Lwl)),M=Ip(v);u.Cp=In(M.Cp,...ti.Cp),u.lcb=In(M.lcb,...ti.lcb),x=e.fm.fitDone(i(v,2),i(u.Cp,3),i(u.lcb,1)),N(!0),window.ntTrack&&window.ntTrack("wb_form_fit")});let P=(w,v,M)=>{let A=document.createElement("a");A.href=URL.createObjectURL(new Blob([v],{type:M})),A.download=w,A.click(),setTimeout(()=>URL.revokeObjectURL(A.href),2e3)},D=w=>(t.getD().name||"hull").replace(/[^\w\-가-힣]+/g,"_")+"-lines."+w;m("fm_csv").addEventListener("click",()=>{let w=d,v=w.form.Td,M=[.1,.25,.5,.75,1,1.25,1.5,2].map(F=>F*v).filter(F=>F<w.deckH(1)),A=[["station","x_m","keel_z_m","deck_z_m",...M.map(F=>"y@z="+F.toFixed(2)),"y_deck"].join(",")];for(let F=0;F<=20;F++){let U=Math.min(w.L*F/20,w.L-.001),z=U/w.L,O=w.deckH(z);A.push([F,U.toFixed(3),Math.max(0,w.keel(z)).toFixed(3),O.toFixed(3),...M.map(k=>w.hb(U,Math.min(k,O-1e-6)).toFixed(3)),w.hb(U,O-1e-6).toFixed(3)].join(","))}let R=w.form.got;A.push("",`# L ${w.L} m, B ${w.b} m, D ${w.D} m, design draught ${v.toFixed(3)} m, Cp ${R.Cp.toFixed(4)}, Cm ${w.form.Cm}, LCB ${R.lcb.toFixed(2)} %, Cwp ${R.Cwp.toFixed(4)}`,"# x from the transom, y half-breadth, z from the baseline. navaltool.com/warship-builder (concept-stage estimate)"),P(D("csv"),A.join(`
`),"text/csv"),window.ntTrack&&window.ntTrack("wb_form_csv")}),m("fm_obj").addEventListener("click",()=>{let w=d,v=120,M=32,A=[],R=[];for(let O=0;O<=v;O++){let k=Math.min(w.L*O/v,w.L-1e-4),q=k/w.L,H=Math.max(0,w.keel(q)),X=w.deckH(q);for(let J=0;J<=M;J++){let st=H+(X-H)*J/M;A.push([k,w.hb(k,Math.min(X-1e-6,st)),st])}}let F=A.length,U=(O,k,q)=>q*F+O*(M+1)+k+1,z=["# navaltool.com Warship Builder hull (metres, x forward from transom, z up)"];for(let O of[1,-1])A.forEach(([k,q,H])=>z.push(`v ${k.toFixed(4)} ${(O*q).toFixed(4)} ${H.toFixed(4)}`));for(let O=0;O<2;O++)for(let k=0;k<v;k++)for(let q=0;q<M;q++){let H=U(k,q,O),X=U(k+1,q,O),J=U(k+1,q+1,O),st=U(k,q+1,O);R.push(O===0?`f ${H} ${X} ${J} ${st}`:`f ${H} ${st} ${J} ${X}`)}P(D("obj"),z.concat(R).join(`
`),"text/plain"),window.ntTrack&&window.ntTrack("wb_form_obj")});function B(w,v){let M=w.createSVGPoint();return M.x=v.clientX,M.y=v.clientY,M.matrixTransform(w.getScreenCTM().inverse())}return Object.values(l).forEach(({svg:w})=>{w.addEventListener("pointerdown",M=>{let A=M.target.closest(".ln-h");A&&(M.preventDefault(),w.setPointerCapture(M.pointerId),p={svg:w,k:A.dataset.k,i:A.dataset.i,map:A._map,raf:0,q:null},A.classList.add("on"))}),w.addEventListener("pointermove",M=>{!p||p.svg!==w||(p.q=B(w,M),!p.raf&&(p.raf=requestAnimationFrame(()=>{if(!p)return;p.raf=0,p.map(p.q.x,p.q.y),T();let A=[...w.querySelectorAll(".ln-h")].find(R=>R.dataset.k===p.k&&R.dataset.i===p.i);A&&(A.classList.add("on"),p.map=A._map)})))});let v=()=>{p&&(p.raf&&cancelAnimationFrame(p.raf),p=null,N(!0),window.ntTrack&&window.ntTrack("wb_form_edit"))};w.addEventListener("pointerup",v),w.addEventListener("pointercancel",v)}),{draw:T,setResult(w,v){let M=d.form.got,A=d.form.target,R=kb(d),F=(z,O,k,q)=>`<tr><th>${z}</th><td>${O}</td><td>${k}</td><td><b>${q}</b></td></tr>`,U=`<table class="wb-perf wb-fmtab"><thead><tr><th></th><th>${e.fm.colT}</th><th>${e.fm.colD}</th><th>${e.fm.colL}</th></tr></thead><tbody>`;U+=F("Cp",i(A.Cp,3),i(M.Cp,3),i(v.Cp,3)),U+=F("Cm",i(u.Cm,2),i(u.Cm,3),i(v.Cm,3)),U+=F("Cb","\u2013",i(M.Cp*u.Cm,3),i(v.Cb,3)),U+=F("Cwp",A.Cwp?i(A.Cwp,3):e.fm.auto,i(M.Cwp,3),i(v.Cwp,3)),U+=F("LCB %",i(A.lcb,1),i(M.lcb,1),i(v.lcb,1)),U+=F(e.fm.iEs,u.iE>0?i(u.iE,1)+"\xB0":e.fm.auto,i(d.form.iE,1)+"\xB0","\u2013"),U+=F(e.fm.Tcol,"\u2013",i(d.form.Td,2)+" m",i(w.h.T,2)+" m"),U+="</tbody></table>",U+=`<p class="hint">${R.length?'<span class="wb-bad">\u2715</span> '+e.fm.fairBad(R.map(z=>i(z.f,2)+"T").join(", ")):'<span class="wb-ok">\u2713</span> '+e.fm.fairOk}</p>`,h.innerHTML=U}}}var Bb=n=>n.eq.reduce((t,e)=>t+e.w,0),Ob=n=>n.checks.every(t=>t.ok),Zr={drag:{en:"Low-drag frigate",ko:"\uC800\uD56D \uC801\uC740 \uD638\uC704\uD568",goal:{en:"Reach 30 knots with the least installed power. Length 130 m or less, helicopter deck kept.",ko:"\uCD5C\uC18C \uCD9C\uB825\uC73C\uB85C 30\uB178\uD2B8 \uB0B4\uAE30. \uAE38\uC774 130 m \uC774\uD558, \uD5EC\uAE30 \uAC11\uD310 \uC720\uC9C0."},tip:{en:"Draw a finer bow and a slimmer waterline in the Hull tab, then try a longer, narrower hull.",ko:"\uC120\uCCB4 \uD0ED\uC5D0\uC11C \uC120\uC218\uB97C \uB0A0\uCE74\uB86D\uAC8C, \uC218\uC120\uC744 \uB0A0\uC52C\uD558\uAC8C \uADF8\uB9B0 \uB4A4 \uAE38\uACE0 \uC881\uC740 \uC120\uCCB4\uB97C \uC2DC\uB3C4\uD574 \uBCF4\uC138\uC694."},start:"frigate",fix:{vmax:30},unit:"MW",d:2,better:"low",rules:[{en:"Top speed 30 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 30\uB178\uD2B8",ok:n=>n.vmax>=30},{en:"Length \u2264 130 m",ko:"\uAE38\uC774 130 m \uC774\uD558",ok:n=>n.L<=130},{en:"Helicopter deck + hangar",ko:"\uD5EC\uAE30 \uAC11\uD310 + \uACA9\uB0A9\uACE0",ok:n=>n.eq.AF==="heli"}],score:(n,t)=>t.Pinst/1e3},sprint:{en:"Speed record under 500 t",ko:"500 t \uC774\uD558 \uC18D\uB825 \uAE30\uB85D",goal:{en:"Highest top speed with a crewed ship of 500 t or less and a gun of 40 mm or larger.",ko:"\uC720\uC778, 500 t \uC774\uD558, 40 mm \uC774\uC0C1 \uD568\uD3EC\uB97C \uB2E8 \uBC30\uB85C \uCD5C\uACE0 \uC18D\uB825 \uB0B4\uAE30."},tip:{en:"Power density and fuel load limit you: shorten the range and keep weight low.",ko:"\uCD9C\uB825 \uBC00\uB3C4\uC640 \uC5F0\uB8CC\uAC00 \uD55C\uACC4\uC785\uB2C8\uB2E4. \uD56D\uC18D \uAC70\uB9AC\uB97C \uC904\uC774\uACE0 \uBB34\uAC8C\uB97C \uB0AE\uCD94\uC138\uC694."},start:"patrol",unit:"kn",d:0,better:"high",rules:[{en:"Displacement \u2264 500 t",ko:"\uBC30\uC218\uB7C9 500 t \uC774\uD558",ok:(n,t)=>t.disp<=500},{en:"Crewed",ko:"\uC720\uC778",ok:n=>!n.crewless},{en:"Gun 40 mm or larger",ko:"40 mm \uC774\uC0C1 \uD568\uD3EC",ok:n=>Object.values(n.eq).flat().some(t=>on[t]&&on[t].kind==="gun")}],score:n=>n.vmax},range:{en:"Longest range under 2,000 t",ko:"2,000 t \uC774\uD558 \uCD5C\uC7A5 \uD56D\uC18D",goal:{en:"Go as far as you can at 16 knots cruise with a ship of 2,000 t or less, top speed 25 kn or more.",ko:"2,000 t \uC774\uD558, \uCD5C\uACE0 25\uB178\uD2B8 \uC774\uC0C1\uC778 \uBC30\uB85C \uC21C\uD56D 16\uB178\uD2B8\uC5D0\uC11C \uAC00\uC7A5 \uBA40\uB9AC \uAC00\uAE30."},tip:{en:"A fine hull needs less fuel per mile. Diesel uses less fuel than gas turbines.",ko:"\uB0A0\uC52C\uD55C \uC120\uCCB4\uB294 \uB9C8\uC77C\uB2F9 \uC5F0\uB8CC\uAC00 \uC801\uC2B5\uB2C8\uB2E4. \uB514\uC824\uC774 \uAC00\uC2A4\uD130\uBE48\uBCF4\uB2E4 \uC5F0\uB8CC\uB97C \uB35C \uC501\uB2C8\uB2E4."},start:"corvette",fix:{vcr:16},unit:"nm",d:0,better:"high",rules:[{en:"Displacement \u2264 2,000 t",ko:"\uBC30\uC218\uB7C9 2,000 t \uC774\uD558",ok:(n,t)=>t.disp<=2e3},{en:"Cruise 16 kn",ko:"\uC21C\uD56D 16\uB178\uD2B8",ok:n=>n.vcr>=16},{en:"Top speed \u2265 25 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 25\uB178\uD2B8 \uC774\uC0C1",ok:n=>n.vmax>=25}],score:n=>n.range},payload:{en:"Most payload under 1,500 t",ko:"1,500 t \uC774\uD558 \uCD5C\uB300 \uD0D1\uC7AC\uB7C9",goal:{en:"Carry the heaviest equipment fit on a ship of 1,500 t or less that still makes 26 knots.",ko:"1,500 t \uC774\uD558\uC774\uBA74\uC11C 26\uB178\uD2B8\uB97C \uB0B4\uB294 \uBC30\uC5D0 \uAC00\uC7A5 \uBB34\uAC70\uC6B4 \uC7A5\uBE44 \uC2E3\uAE30."},tip:{en:"Heavy items low and amidships keep GM up. Deck space is the other limit.",ko:"\uBB34\uAC70\uC6B4 \uC7A5\uBE44\uB97C \uB0AE\uACE0 \uAC00\uC6B4\uB370\uC5D0 \uB450\uBA74 GM\uC774 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uAC11\uD310 \uACF5\uAC04\uB3C4 \uD55C\uACC4\uC785\uB2C8\uB2E4."},start:"corvette",unit:"t",d:0,better:"high",rules:[{en:"Displacement \u2264 1,500 t",ko:"\uBC30\uC218\uB7C9 1,500 t \uC774\uD558",ok:(n,t)=>t.disp<=1500},{en:"Top speed \u2265 26 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 26\uB178\uD2B8 \uC774\uC0C1",ok:n=>n.vmax>=26}],score:(n,t)=>Bb(t)}};function zm(n,t,e){let i=Zr[n],s=i.rules.map(a=>({q:a,ok:!!a.ok(t,e)})),r=Ob(e),o=r&&s.every(a=>a.ok);return{c:i,rules:s,checksOk:r,valid:o,score:i.score(t,e)}}var Hm="nt_wb_best";function Qu(){try{return JSON.parse(localStorage.getItem(Hm)||"{}")}catch{return{}}}function Gm(n,t,e,i){let s=Qu(),r=Zr[n],o=s[n],a=!o||(r.better==="high"?t>o.score:t<o.score);if(a){s[n]={score:t,hash:e,name:i,at:Date.now()};try{localStorage.setItem(Hm,JSON.stringify(s))}catch{}}return a}var Xe={l:40,r:10,t:12,b:28},Vm=n=>{let t=Math.pow(10,Math.floor(Math.log10(n))),e=n/t;return(e<=1?1:e<=2?2:e<=5?5:10)*t},td=(n,t,e)=>n.map((i,s)=>(s?"L":"M")+t(i[0]).toFixed(1)+" "+e(i[1]).toFixed(1)).join("");function Wm(n,t,e,i,s,r,o){let a=h=>Xe.l+h/n*(360-Xe.l-Xe.r),l=h=>200-Xe.b-h/t*(200-Xe.t-Xe.b),c="";for(let h=0;h<=n+1e-9;h+=e)c+=`<line x1="${a(h)}" x2="${a(h)}" y1="${Xe.t}" y2="${200-Xe.b}" class="c-grid"/><text x="${a(h)}" y="${200-Xe.b+13}" class="c-ax" text-anchor="middle">${Math.round(h)}</text>`;for(let h=0;h<=t+1e-9;h+=i)c+=`<line x1="${Xe.l}" x2="${360-Xe.r}" y1="${l(h)}" y2="${l(h)}" class="c-grid"/><text x="${Xe.l-5}" y="${l(h)+3}" class="c-ax" text-anchor="end">${o(h)}</text>`;return c+=`<text x="${360-Xe.r}" y="198" class="c-lab" text-anchor="end">${s}</text><text x="${Xe.l-34}" y="${Xe.t-2}" class="c-lab">${r}</text>`,{X:a,Y:l,g:c}}function ed(n,t,e){let i=Math.max(...n.map(d=>d.pts[d.pts.length-1].v)),s=Math.max(t.inst,...n.map(d=>Math.max(...d.pts.map(f=>f.P))))/1e3*1.08,r=Vm(s/5),o=Math.ceil(s/r)*r,a=i>30?10:5,{X:l,Y:c,g:h}=Wm(i,o,a,r,e.x,e.y,d=>r<1?d.toFixed(1):Math.round(d)),u=`<svg viewBox="0 0 360 200" class="wb-chart" role="img" aria-label="${e.title}">${h}`;return u+=`<line x1="${Xe.l}" x2="${360-Xe.r}" y1="${c(t.inst/1e3)}" y2="${c(t.inst/1e3)}" class="c-inst"/><text x="${360-Xe.r-2}" y="${c(t.inst/1e3)-4}" class="c-ax c-inst-t" text-anchor="end">${e.inst}</text>`,[t.vcr,t.vmax].forEach(d=>{d<=i&&(u+=`<line x1="${l(d)}" x2="${l(d)}" y1="${Xe.t}" y2="${200-Xe.b}" class="c-mark"/>`)}),n.forEach(d=>{u+=`<path d="${td(d.pts.map(f=>[f.v,f.P/1e3]),l,c)}" class="${d.cls}"/>`}),u+='<circle class="c-dot" r="4" cx="-9" cy="-9"/><circle class="c-dot2" r="4" cx="-9" cy="-9"/></svg>',{svg:u,X:l,Y:c}}function $m(n,t,e,i){let s=n[n.length-1].deg,r=Math.max(.1,...n.map(x=>x.gz),Math.min(t,3))*1.12,o=Vm(r/4),a=Math.ceil(r/o)*o,l=Math.min(0,...n.map(x=>x.gz)),{X:c,Y:h,g:u}=Wm(s,a,10,o,i.x,i.y,x=>x.toFixed(o<.1?2:o<1?1:0)),d=`<svg viewBox="0 0 360 200" class="wb-chart" role="img" aria-label="${i.title}">${u}`,f=n.filter(x=>x.deg<=40);d+=`<path d="${td([[0,0],...f.map(x=>[x.deg,Math.max(0,x.gz)]),[40,0]],c,h)}Z" class="c-area"/>`,[30,40].forEach(x=>{d+=`<line x1="${c(x)}" x2="${c(x)}" y1="${Xe.t}" y2="${200-Xe.b}" class="c-mark"/>`});let p=Math.min(s,57.3*Math.min(1,a/Math.max(1e-6,t)));return d+=`<line x1="${c(0)}" y1="${h(0)}" x2="${c(p)}" y2="${h(t*p/57.3)}" class="c-gm"/>`,d+=`<line x1="${Xe.l}" x2="${360-Xe.r}" y1="${h(.2)}" y2="${h(.2)}" class="c-min"/>`,d+=`<path d="${td(n.map(x=>[x.deg,Math.max(l,x.gz)]),c,h)}" class="c-you"/>`,d+=`<circle cx="${c(e.maxDeg)}" cy="${h(e.maxGz)}" r="4" class="c-pk"/></svg>`,d}var be=document.documentElement.lang==="ko",Ue=n=>be?n.ko:n.en,At=n=>document.getElementById(n),zb=be?"ko-KR":"en-US",tt=(n,t=0)=>isFinite(n)?n.toLocaleString(zb,{minimumFractionDigits:t,maximumFractionDigits:t}):"\u2013",Pt=be?{disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",light:"\uACBD\uD558 \uC911\uB7C9",draught:"\uD758\uC218",power:"\uC124\uCE58 \uCD9C\uB825",crew:"\uC2B9\uC870\uC6D0",gm:"\uBA54\uD0C0\uC13C\uD130 \uB192\uC774 GM",fuel:"\uC5F0\uB8CC",endur:"\uD56D\uC18D \uC77C\uC218",fn:"\uD504\uB8E8\uB4DC \uC218",cb:"\uBC29\uD615\uACC4\uC218",lwl:"\uC218\uC120 \uAE38\uC774",cruise:"\uC21C\uD56D \uCD9C\uB825",elec:"\uBC1C\uC804\uAE30",unmanned:"\uBB34\uC778",checks:"\uC810\uAC80 7\uAC1C",wb:"\uC911\uB7C9 \uAD6C\uC131",groups:{struct:"\uC120\uCCB4 \uAD6C\uC870",outfit:"\uC758\uC7A5\xB7\uBCF4\uAE30",mach:"\uCD94\uC9C4 \uAE30\uAD00",elec:"\uC804\uAE30",equip:"\uBB34\uC7A5\xB7\uC13C\uC11C",special:"\uD568\uC885 \uD2B9\uC218 \uC911\uB7C9",accom:"\uAC70\uC8FC",margin:"\uC5EC\uC720",fuel:"\uC5F0\uB8CC",other:"\uAE30\uD0C0 \uC7AC\uD654"},ck:{sink:[n=>`\uD758\uC218 ${tt(n.h.T,2)} m, \uAC11\uD310\uAE4C\uC9C0 \uC5EC\uC720\uAC00 \uCDA9\uBD84\uD569\uB2C8\uB2E4.`,n=>`\uACFC\uC801: \uD758\uC218 ${tt(n.h.T,2)} m\uAC00 \uAC11\uD310\uC5D0 \uB108\uBB34 \uAC00\uAE5D\uC2B5\uB2C8\uB2E4. \uC120\uCCB4\uB97C \uD0A4\uC6B0\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],freeboard:[(n,t)=>`\uAC74\uD604 ${tt(n.freeboard,2)} m (\uCD5C\uC18C ${tt(t.val,2)} m)`,(n,t)=>`\uAC74\uD604 ${tt(n.freeboard,2)} m\uAC00 \uCD5C\uC18C ${tt(t.val,2)} m\uBCF4\uB2E4 \uB0AE\uC2B5\uB2C8\uB2E4. \uAE4A\uC774(D)\uB97C \uB298\uB9AC\uC138\uC694.`],gm:[(n,t)=>t.warn?`GM ${tt(n.GM,2)} m: \uB108\uBB34 \uCEE4\uC11C \uD6A1\uB3D9\uC694\uAC00 \uBE60\uB974\uACE0 \uAC70\uCE60 \uC218 \uC788\uC2B5\uB2C8\uB2E4.`:`GM ${tt(n.GM,2)} m (\uCD5C\uC18C ${tt(t.val,2)} m)`,(n,t)=>`GM ${tt(n.GM,2)} m\uAC00 \uCD5C\uC18C ${tt(t.val,2)} m\uBCF4\uB2E4 \uC791\uC2B5\uB2C8\uB2E4. \uD3ED\uC744 \uB298\uB9AC\uAC70\uB098 \uB192\uC740 \uACF3\uC758 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],power:[(n,t)=>t.warn?`\uCD9C\uB825 \uBC00\uB3C4 ${tt(n.kwPerT,1)} kW/t: \uB192\uC74C, \uD070 \uAE30\uAD00\uC2E4\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.`:`\uCD9C\uB825 \uBC00\uB3C4 ${tt(n.kwPerT,1)} kW/t`,n=>`\uCD9C\uB825 \uBC00\uB3C4 ${tt(n.kwPerT,1)} kW/t: \uBE44\uD604\uC2E4\uC801\uC73C\uB85C \uB192\uC2B5\uB2C8\uB2E4. \uCD5C\uACE0 \uC18D\uB825\uC744 \uB0AE\uCD94\uC138\uC694.`],speed:[(n,t)=>t.warn?`\uD504\uB8E8\uB4DC \uC218 ${tt(n.Fn,2)}: \uC800\uD56D \uD639(hump) \uAD6C\uAC04\uC774\uB77C \uCD9C\uB825\uC774 \uAE09\uC99D\uD569\uB2C8\uB2E4.`:`\uD504\uB8E8\uB4DC \uC218 ${tt(n.Fn,2)}`,n=>`\uD504\uB8E8\uB4DC \uC218 ${tt(n.Fn,2)}: \uC774 \uAE38\uC774\uC758 \uBC30\uC218\uB7C9\uD615 \uB2E8\uB3D9\uC120\uC5D0\uB294 \uB108\uBB34 \uBE60\uB985\uB2C8\uB2E4. \uB2E4\uB3D9\uC120\uC774\uB098 \uD65C\uC8FC\uD615\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.`],aviation:[(n,t)=>t.val&&t.val!=="none"?"\uD56D\uACF5 \uC2DC\uC124 \uD06C\uAE30\uAC00 \uC120\uCCB4\uC5D0 \uB9DE\uC2B5\uB2C8\uB2E4.":"\uD56D\uACF5 \uC2DC\uC124 \uC5C6\uC74C",(n,t)=>t.val==="heli"?"\uD5EC\uAE30 \uAC11\uD310\uACFC \uACA9\uB0A9\uACE0\uB294 \uAE38\uC774 90 m, \uD3ED 12.5 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.":t.val==="helideck"?"\uD5EC\uAE30 \uAC11\uD310\uC740 \uAE38\uC774 70 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.":"\uBB34\uC778\uAE30 \uAC11\uD310\uC740 \uAE38\uC774 38 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."],fuel:[(n,t)=>`\uC5F0\uB8CC\uAC00 \uBC30\uC218\uB7C9\uC758 ${tt(t.val*100,1)}%${t.warn?" (\uB9CE\uC740 \uD3B8)":""}`,(n,t)=>`\uC5F0\uB8CC\uAC00 \uBC30\uC218\uB7C9\uC758 ${tt(t.val*100,1)}%: \uB108\uBB34 \uB9CE\uC2B5\uB2C8\uB2E4. \uD56D\uC18D \uAC70\uB9AC\uB098 \uC21C\uD56D \uC18D\uB825\uC744 \uC904\uC774\uC138\uC694.`]},X:{space:[(n,t)=>`\uAC11\uD310 \uACF5\uAC04: ${tt(t.val.need)} m / \uC57D ${tt(t.val.avail)} m \uC0AC\uC6A9`,(n,t)=>`\uAC11\uD310 \uACF5\uAC04 \uBD80\uC871: \uC7A5\uBE44\uC5D0 ${tt(t.val.need)} m\uAC00 \uD544\uC694\uD55C\uB370 \uC57D ${tt(t.val.avail)} m\uBFD0\uC785\uB2C8\uB2E4. \uBC30\uB97C \uB298\uB9AC\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],layout:[()=>"\uAC11\uD310 \uBC30\uCE58: \uACB9\uCE58\uB294 \uC7A5\uBE44 \uC5C6\uC74C",(n,t)=>`${t.val} 3D\uC5D0\uC11C \uB04C\uC5B4\uC11C \uC62E\uAE30\uAC70\uB098 "\uC790\uB3D9 \uBC30\uCE58"\uB97C \uB204\uB974\uC138\uC694.`],imo:[()=>"\uD070 \uAC01\uB3C4 \uBCF5\uC6D0\uC131(GZ)\uC774 IMO \uAE30\uC900 6\uAC1C\uB97C \uBAA8\uB450 \uB9CC\uC871\uD569\uB2C8\uB2E4.",(n,t)=>`\uD070 \uAC01\uB3C4 \uBCF5\uC6D0\uC131\uC774 IMO \uAE30\uC900\uC744 \uBABB \uB9DE\uCDA5\uB2C8\uB2E4: ${t.val}. \uD3ED\uC774\uB098 \uAE4A\uC774\uB97C \uB298\uB9AC\uC138\uC694.`]},shortX:{space:"\uAC11\uD310 \uACF5\uAC04 \uBD80\uC871",layout:"\uC7A5\uBE44 \uACB9\uCE68",imo:"IMO \uBCF5\uC6D0\uC131 \uBBF8\uB2EC"},where:{house:"\uC0C1\uBD80\uAD6C\uC870",hangar:"\uACA9\uB0A9\uACE0",flight:"\uBE44\uD589\uAC11\uD310",edge:"\uAC11\uD310 \uBC16"},imoN:{a30:"0~30\xB0 \uBA74\uC801",a40:"0~40\xB0 \uBA74\uC801",a3040:"30~40\xB0 \uBA74\uC801",gz30:"30\xB0 \uC774\uC0C1\uC5D0\uC11C GZ",amax:"\uCD5C\uB300 GZ \uAC01\uB3C4",gm:"\uCD08\uAE30 GM"},lnPlan:"\uC218\uC120 \uBAA8\uC591 (\uC704\uC5D0\uC11C)",lnPlanHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C \uB04C\uAE30",lnProf:"\uC606\uBAA8\uC2B5",lnProfHint:"\uC120\uC218 \uACBD\uC0AC\xB7\uC120\uC218 \uD604\uD638\xB7\uC120\uBBF8 \uB4E4\uB9BC",lnBody:"\uC815\uBA74 \uC120\uB3C4 (\uB2E8\uBA74)",lnBodyHint:"\uC810\uC744 \uC88C\uC6B0\uB85C \uB04C\uAE30: \uB2E8\uBA74 \uBE44\uB300\uB3C4\xB7\uD50C\uB808\uC5B4",fm:{Cp:"\uC8FC\uD615\uACC4\uC218 Cp",CpTip:"\uBC30\uC218 \uBD80\uD53C \xF7 (\uC911\uC559\uB2E8\uBA74 \uBA74\uC801 \xD7 \uC218\uC120 \uAE38\uC774). \uB0AE\uC744\uC218\uB85D \uC591 \uB05D\uC774 \uAC00\uB298\uC5B4\uC838 \uACE0\uC18D\uC5D0 \uC720\uB9AC\uD558\uC9C0\uB9CC \uBC30\uC218\uB7C9\uC774 \uC904\uC5B4\uB4ED\uB2C8\uB2E4.",Cm:"\uC911\uC559\uB2E8\uBA74\uACC4\uC218 Cm",CmTip:"\uC911\uC559\uB2E8\uBA74 \uBA74\uC801 \xF7 (\uD3ED \xD7 \uD758\uC218). \uD074\uC218\uB85D \uBE4C\uC9C0\uAC00 \uAC01\uC9C0\uACE0 \uBC14\uB2E5\uC774 \uD3C9\uD3C9\uD574\uC9D1\uB2C8\uB2E4.",lcb:"\uBD80\uC2EC \uC704\uCE58 LCB",lcbTip:"\uC218\uC120 \uAE38\uC774 \uC911\uC559\uC5D0\uC11C \uBD80\uB825 \uC911\uC2EC\uAE4C\uC9C0\uC758 \uAC70\uB9AC, \uC218\uC120 \uAE38\uC774\uC758 %. \uC55E\uCABD\uC774 +\uC785\uB2C8\uB2E4. \uACE0\uC18D\uC120\uC77C\uC218\uB85D \uB4A4\uCABD(\u2212)\uC774 \uC720\uB9AC\uD569\uB2C8\uB2E4.",cwp:"\uC218\uC120\uBA74\uC801\uACC4\uC218 Cwp",cwpTip:"\uC218\uC120\uBA74 \uBA74\uC801 \xF7 (\uC218\uC120 \uAE38\uC774 \xD7 \uD3ED). \uD074\uC218\uB85D \uCD08\uAE30 \uBCF5\uC6D0\uC131(BM)\uC774 \uCEE4\uC9D1\uB2C8\uB2E4. \uC790\uB3D9\uC774\uBA74 \uB2E8\uBA74\uC801 \uACE1\uC120\uC5D0 \uB9DE\uCDB0 \uC815\uD574\uC9D1\uB2C8\uB2E4.",iE:"\uC120\uC218 \uC785\uC0AC\uAC01",iETip:"\uC120\uC218\uC5D0\uC11C \uC124\uACC4 \uC218\uC120\uC774 \uC911\uC2EC\uC120\uACFC \uC774\uB8E8\uB294 \uBC18\uAC01. \uC790\uB3D9\uC774\uBA74 Holtrop\uC758 \uCD94\uC815\uC2DD\uC73C\uB85C \uC815\uD569\uB2C8\uB2E4.",wT:"\uD2B8\uB79C\uC12C \uD3ED (\uC218\uC120, \xD7\uD3ED)",wTTip:"\uC120\uBBF8 \uB05D \uC124\uACC4 \uC218\uC120\uC758 \uD3ED\uC744 \uCD5C\uB300 \uD3ED\uC5D0 \uB300\uD55C \uBE44\uB85C \uB098\uD0C0\uB0B8 \uAC12\uC785\uB2C8\uB2E4.",tT:"\uD2B8\uB79C\uC12C \uC7A0\uAE40 (\xD7\uD758\uC218)",tTTip:"\uD2B8\uB79C\uC12C \uC544\uB798 \uB05D\uC774 \uC218\uBA74 \uC544\uB798\uB85C \uC7A0\uAE34 \uAE4A\uC774\uB97C \uD758\uC218\uC5D0 \uB300\uD55C \uBE44\uB85C \uB098\uD0C0\uB0B8 \uAC12\uC785\uB2C8\uB2E4. \uACE0\uC18D\uC120\uC77C\uC218\uB85D \uD07D\uB2C8\uB2E4.",flare:"\uD50C\uB808\uC5B4",auto:"\uC790\uB3D9",lock:"\uACC4\uC218 \uC720\uC9C0 (\uC810\uC744 \uB04C\uBA74 \uB098\uBA38\uC9C0\uAC00 \uB9DE\uCDB0 \uBC14\uB01C)",fit:"\uC18D\uB825\uC5D0 \uB9DE\uCD94\uAE30",clear:"\uB048 \uC810 \uC9C0\uC6B0\uAE30",reset:"\uCC98\uC74C \uAC12\uC73C\uB85C",csv:"\uC624\uD504\uC14B \uD45C CSV",obj:"3D \uC120\uCCB4 OBJ (\uB77C\uC774\uB178\uC6A9)",pSac:"\uB2E8\uBA74\uC801 \uACE1\uC120",pSacHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C: \uADF8 \uC790\uB9AC \uBD80\uD53C",pPlanHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C: \uC218\uC120 \uD3ED",pProfHint:"\uC120\uC218 \uACBD\uC0AC\xB7\uD604\uD638\xB7\uD2B8\uB79C\uC12C\xB7\uC120\uC218 \uBC11",pBodyHint:"\uC810\uC744 \uC88C\uC6B0\uB85C: \uB2E8\uBA74 \uBE44\uB300\uB3C4",dashed:"\uC810\uC120\uC740 \uC790\uB3D9 \uC120\uD615",iEs:"\uC785\uC0AC\uAC01",colT:"\uBAA9\uD45C",colD:"\uC124\uACC4 \uC218\uC120",colL:"\uB9CC\uC7AC \uD758\uC218",Tcol:"\uD758\uC218",cwpMiss:n=>`\uC774 Cp\uC640 \uD2B8\uB79C\uC12C\uC73C\uB85C\uB294 Cwp\uB97C \uC815\uD55C \uAC12\uC73C\uB85C \uB9CC\uB4E4 \uC218 \uC5C6\uC5B4 ${n}\uB85C \uB450\uC5C8\uC2B5\uB2C8\uB2E4. \uC785\uC0AC\uAC01\uC744 \uC904\uC774\uAC70\uB098 \uD2B8\uB79C\uC12C \uD3ED\uC744 \uC904\uC5EC \uBCF4\uC138\uC694.`,fitDone:(n,t,e)=>`\uD504\uB8E8\uB4DC \uC218 ${n}\uC5D0 \uB9DE\uCDB0 Cp ${t}, LCB ${e}%\uB85C \uBC14\uAFE8\uC2B5\uB2C8\uB2E4. \uACF5\uAC1C\uB41C \uC124\uACC4 \uC9C0\uCE68\uC758 \uC77C\uBC18\uC801\uC778 \uACBD\uD5A5\uC774\uB77C \uCD9C\uBC1C\uC810\uC73C\uB85C \uC4F0\uC138\uC694.`,limit:'\uACC4\uC218\uB97C \uC9C0\uD0A4\uBA74\uC11C \uBC14\uAFC0 \uC218 \uC788\uB294 \uACF3\uAE4C\uC9C0\uB9CC \uC6C0\uC9C1\uC600\uC5B4\uC694. \uB354 \uBC14\uAFB8\uB824\uBA74 \uC704\uC758 Cp\uB098 LCB\uB97C \uC9C1\uC811 \uBC14\uAFB8\uAC70\uB098 "\uACC4\uC218 \uC720\uC9C0"\uB97C \uB044\uC138\uC694.',fairOk:"\uB9E4\uB048\uD568 \uC810\uAC80: \uC218\uC120 6\uAC1C \uBAA8\uB450 \uAD74\uACE1 \uC5C6\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",fairBad:n=>`\uB9E4\uB048\uD568 \uC810\uAC80: ${n} \uB192\uC774\uC758 \uC218\uC120\uC5D0 \uAD74\uACE1\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB048 \uC810\uC744 \uC870\uAE08 \uB418\uB3CC\uB824 \uBCF4\uC138\uC694.`},spStd2:"\uC790\uB3D9 \uC120\uD615",perfStd2:"\uC790\uB3D9 \uC120\uD615",legacy:"\uC608\uC804 \uBC29\uC2DD",lnAft:"\uC120\uBBF8",lnFwd:"\uC120\uC218",lnStern:"\uC120\uBBF8",lnBow:"\uC120\uC218",lnAftSt:"\uC120\uBBF8 \uCABD \uB2E8\uBA74",lnFwdSt:"\uC120\uC218 \uCABD \uB2E8\uBA74",sp:"\uC18D\uB825\u2013\uB9C8\uB825 \uACE1\uC120",spYou:"\uB0B4 \uD568\uD615",spStd:"\uD45C\uC900 \uD568\uD615",spInst:"\uC124\uCE58 \uCD9C\uB825",spAt:"\uC18D\uB825",spNeed:"\uD544\uC694 \uCD9C\uB825",perfT:"\uAE30\uBCF8 \uC131\uB2A5",perfStd:"\uD45C\uC900 \uD568\uD615",perfYou:"\uB0B4 \uD568\uD615",pf:{disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",T:"\uD758\uC218",cb:"\uBC29\uD615\uACC4\uC218 Cb",cp:"\uC8FC\uD615\uACC4\uC218 Cp",cm:"\uC911\uC559\uB2E8\uBA74\uACC4\uC218 Cm",S:"\uCE68\uC218 \uD45C\uBA74\uC801",Pt:"\uCD5C\uACE0 \uC18D\uB825 \uD544\uC694 \uCD9C\uB825",vSame:"\uAC19\uC740 \uC5D4\uC9C4\uC73C\uB85C \uB0BC \uC218 \uC788\uB294 \uC18D\uB825",fuel:"\uD56D\uC18D\uC5D0 \uD544\uC694\uD55C \uC5F0\uB8CC",gm:"GM",gz:"\uCD5C\uB300 GZ (\uAC01\uB3C4)",roll:"\uD6A1\uB3D9\uC694 \uC8FC\uAE30",imo:"IMO \uBCF5\uC6D0\uC131",pass:"\uD1B5\uACFC",fail:"\uBBF8\uB2EC"},gzT:"\uBCF5\uC6D0\uB825 \uACE1\uC120 (GZ)",gzNote:"\uC0C1\uBD80\uAD6C\uC870\uC640 \uCE68\uC218\uAC01\uC740 \uB123\uC9C0 \uC54A\uC740 \uBCF4\uC218\uC801 \uCD94\uC815\uC785\uB2C8\uB2E4. \uAD70\uD568\uC740 \uD574\uAD70\uBCC4 \uAE30\uC900\uC744 \uB530\uB974\uBA70, \uC5EC\uAE30\uC11C\uB294 IMO 2008 IS Code \uC77C\uBC18 \uAE30\uC900\uC73C\uB85C \uBE44\uAD50\uD569\uB2C8\uB2E4.",gzVan:"\uBCF5\uC6D0\uB825 \uC18C\uC2E4\uAC01",method:{holtrop:"Holtrop\u2013Mennen \uC800\uD56D \uCD94\uC815",blend:"Holtrop\u2013Mennen \u2192 \uACE0\uC18D \uACBD\uD5D8\uC2DD\uC73C\uB85C \uC774\uC5B4 \uBD99\uC784",emp:"\uACBD\uD5D8\uC2DD \uC800\uD56D \uCD94\uC815 (\uB2E4\uB3D9\uC120\xB7\uACE0\uC18D)"},sz:{btn:"\uD06C\uAE30 \uCC3E\uAE30",run:"\uCC3E\uB294 \uC911\u2026",none:"\uC870\uAC74\uC744 \uBAA8\uB450 \uB9CC\uC871\uD558\uB294 \uD06C\uAE30\uB97C 220 m \uC548\uC5D0\uC11C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC18D\uB825\uC774\uB098 \uD56D\uC18D \uAC70\uB9AC\uB97C \uB0AE\uCD94\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC5EC \uBCF4\uC138\uC694.",use:"\uC774 \uD06C\uAE30\uB85C",slender:"\uB0A0\uC52C\uD615",balanced:"\uADE0\uD615\uD615",stable:"\uC548\uC815\uD615",uses:n=>`\uAE30\uC900: \uCD5C\uACE0 ${n.vmax}\uB178\uD2B8, \uD56D\uC18D ${tt(n.range)} nm, \uC9C0\uAE08 \uACE0\uB978 \uC7A5\uBE44 (\uB2E4\uB978 \uD0ED\uC5D0\uC11C \uBC14\uAFC0 \uC218 \uC788\uC74C)`},ch:{pick:"\uB3C4\uC804 \uACFC\uC81C\uB97C \uACE0\uB974\uC138\uC694",on:"\uB3C4\uC804 \uC911",rules:"\uADDC\uCE59",checks:"\uC810\uAC80 \uBAA8\uB450 \uD1B5\uACFC",score:"\uC810\uC218",best:"\uB0B4 \uCD5C\uACE0 \uAE30\uB85D",none:"\uAE30\uB85D \uC5C6\uC74C",save:"\uAE30\uB85D \uC800\uC7A5",saved:"\uC0C8 \uCD5C\uACE0 \uAE30\uB85D \uC800\uC7A5\uB428!",notBest:"\uAE30\uC874 \uCD5C\uACE0 \uAE30\uB85D\uC774 \uB354 \uC88B\uC2B5\uB2C8\uB2E4",share:"\uB3C4\uC804\uC7A5 \uB9C1\uD06C \uBCF5\uC0AC",card:"\uC810\uC218 \uCE74\uB4DC PNG",quit:"\uB3C4\uC804 \uADF8\uB9CC\uD558\uAE30",invalid:"\uC544\uC9C1 \uADDC\uCE59\uC774\uB098 \uC810\uAC80\uC744 \uBABB \uB9DE\uCDC4\uC2B5\uB2C8\uB2E4",copied:"\uB9C1\uD06C \uBCF5\uC0AC\uB428 \u2713",shareText:(n,t)=>`NavalTool \uD568\uC815 \uB9CC\uB4E4\uAE30 \uB3C4\uC804 "${n}"\uC5D0\uC11C ${t}\uB97C \uAE30\uB85D\uD588\uC5B4\uC694. \uC774\uACA8 \uBCF4\uC138\uC694:`},dg:{tip:"3D \uD654\uBA74\uC5D0\uC11C \uC7A5\uBE44\uB97C \uB04C\uC5B4 \uC55E\uB4A4\uB85C \uC62E\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBE68\uAC04 \uC0C1\uC790\uB294 \uACB9\uCE5C \uACF3\uC785\uB2C8\uB2E4.",auto:"\uC790\uB3D9 \uBC30\uCE58",sel:"\uC120\uD0DD\uD55C \uC7A5\uBE44",reset:"\uC6D0\uB798 \uC790\uB9AC",fwd:"\uC55E\uC73C\uB85C",aft:"\uB4A4\uB85C",done:"\uB2EB\uAE30"},note:"\uAC1C\uB150 \uC124\uACC4 \uC218\uC900\uC758 \uCD94\uC815\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uD568\uC815 \uC124\uACC4\uB098 \uD2B9\uC815 \uD568\uC815\uC758 \uC131\uB2A5\uC774 \uC544\uB2D9\uB2C8\uB2E4.",photoOn:"\uC0AC\uC9C4 \uBAA8\uB4DC \uB044\uAE30",photoOff:"\uC0AC\uC9C4 \uBAA8\uB4DC",saved:"PNG \uC800\uC7A5\uB428",slotsTitle:"\uBB34\uC7A5\xB7\uC13C\uC11C",sideHint:"\uC5EC\uB7EC \uAC1C \uC120\uD0DD",short:{sink:"\uACFC\uC801",freeboard:"\uAC74\uD604 \uBD80\uC871",gm:"\uBCF5\uC6D0\uC131(GM) \uBD80\uC871",power:"\uCD9C\uB825 \uACFC\uB2E4",speed:"\uC18D\uB825 \uACFC\uB2E4",aviation:"\uD5EC\uAE30 \uAC11\uD310 \uACF5\uAC04 \uBD80\uC871",fuel:"\uC5F0\uB8CC \uACFC\uB2E4"},k:{disp:"\uBC30\uC218\uB7C9",T:"\uD758\uC218",P:"\uCD9C\uB825",allOk:"\uC810\uAC80 7\uAC1C \uBAA8\uB450 \uD1B5\uACFC. \uACB0\uACFC \uD0ED\uC5D0\uC11C \uC790\uC138\uD788 \uBCF4\uAE30"}}:{disp:"Full-load displacement",light:"Lightship",draught:"Draught",power:"Installed power",crew:"Crew",gm:"Metacentric height GM",fuel:"Fuel",endur:"Endurance",fn:"Froude number",cb:"Block coefficient",lwl:"Waterline length",cruise:"Cruise power",elec:"Generators",unmanned:"Unmanned",checks:"7 checks",wb:"Weight breakdown",groups:{struct:"Hull structure",outfit:"Outfit & systems",mach:"Propulsion",elec:"Electrical",equip:"Weapons & sensors",special:"Type-specific weight",accom:"Accommodation",margin:"Margin",fuel:"Fuel",other:"Other deadweight"},ck:{sink:[n=>`Draught ${tt(n.h.T,2)} m leaves a safe margin to the deck.`,n=>`Overloaded: draught ${tt(n.h.T,2)} m is too close to the deck. Make the hull bigger or remove equipment.`],freeboard:[(n,t)=>`Freeboard ${tt(n.freeboard,2)} m (min. ${tt(t.val,2)} m)`,(n,t)=>`Freeboard ${tt(n.freeboard,2)} m is below ${tt(t.val,2)} m. Increase the depth D.`],gm:[(n,t)=>t.warn?`GM ${tt(n.GM,2)} m: very stiff, rolling will be quick and violent.`:`GM ${tt(n.GM,2)} m (min. ${tt(t.val,2)} m)`,(n,t)=>`GM ${tt(n.GM,2)} m is below ${tt(t.val,2)} m. Widen the hull or move weight lower.`],power:[(n,t)=>t.warn?`Power density ${tt(n.kwPerT,1)} kW/t: high, needs a big machinery space.`:`Power density ${tt(n.kwPerT,1)} kW/t`,n=>`Power density ${tt(n.kwPerT,1)} kW/t is unrealistic. Lower the top speed.`],speed:[(n,t)=>t.warn?`Froude number ${tt(n.Fn,2)}: hump region, power climbs steeply.`:`Froude number ${tt(n.Fn,2)}`,n=>`Froude number ${tt(n.Fn,2)} is too fast for a displacement monohull this long. Use a multihull or a planing form.`],aviation:[(n,t)=>t.val&&t.val!=="none"?"Aviation facilities fit the hull.":"No aviation facilities",(n,t)=>t.val==="heli"?"A helicopter deck with hangar needs at least 90 m length and 12.5 m beam.":t.val==="helideck"?"A helicopter deck needs at least 70 m length.":"A UAV deck needs at least 38 m length."],fuel:[(n,t)=>`Fuel is ${tt(t.val*100,1)}% of displacement${t.warn?" (on the heavy side)":""}`,(n,t)=>`Fuel is ${tt(t.val*100,1)}% of displacement, too much. Reduce range or cruise speed.`]},X:{space:[(n,t)=>`Deck space: ${tt(t.val.need)} of about ${tt(t.val.avail)} m used`,(n,t)=>`Not enough deck: the equipment needs ${tt(t.val.need)} m but only about ${tt(t.val.avail)} m is free. Lengthen the ship or remove items.`],layout:[()=>"Deck layout: nothing overlaps",(n,t)=>`${t.val} Drag it on the 3D ship or press "Auto-arrange".`],imo:[()=>"Large-angle stability (GZ) meets all 6 IMO criteria.",(n,t)=>`Large-angle stability fails the IMO criteria: ${t.val}. Add beam or depth.`]},shortX:{space:"not enough deck",layout:"items overlap",imo:"fails IMO stability"},where:{house:"the deckhouse",hangar:"the hangar",flight:"the flight deck",edge:"the deck edge"},imoN:{a30:"area 0\u201330\xB0",a40:"area 0\u201340\xB0",a3040:"area 30\u201340\xB0",gz30:"GZ at 30\xB0 or more",amax:"angle of max. GZ",gm:"initial GM"},lnPlan:"Waterline (top view)",lnPlanHint:"drag the dots up or down",lnProf:"Profile (side view)",lnProfHint:"bow rake, sheer, stern rise",lnBody:"Body plan (sections)",lnBodyHint:"drag sideways: section fullness and flare",fm:{Cp:"Prismatic coefficient Cp",CpTip:"Displaced volume \xF7 (midship area \xD7 waterline length). Lower means finer ends, better at high speed, but less displacement.",Cm:"Midship coefficient Cm",CmTip:"Midship section area \xF7 (beam \xD7 draught). Higher means a harder bilge and a flatter bottom.",lcb:"Centre of buoyancy LCB",lcbTip:"Distance from mid-waterline to the centre of buoyancy, % of waterline length, forward positive. Fast ships favour aft (\u2212).",cwp:"Waterplane coefficient Cwp",cwpTip:"Waterplane area \xF7 (waterline length \xD7 beam). Higher gives more initial stability (BM). On automatic it follows the sectional-area curve.",iE:"Entrance half-angle",iETip:"Half-angle of the design waterline at the stem. On automatic it uses the Holtrop estimate.",wT:"Transom width (waterline, \xD7 beam)",wTTip:"Width of the design waterline at the transom, as a fraction of the beam.",tT:"Transom immersion (\xD7 draught)",tTTip:"How deep the bottom of the transom sits below the waterline, as a fraction of the draught. Faster ships have more.",flare:"Flare",auto:"auto",lock:"Keep coefficients (dragging a dot re-solves the rest)",fit:"Fit to speed",clear:"Clear dragged dots",reset:"Start values",csv:"Offset table CSV",obj:"3D hull OBJ (for Rhino)",pSac:"Sectional-area curve",pSacHint:"drag up or down: volume there",pPlanHint:"drag up or down: waterline width",pProfHint:"bow rake, sheer, transom, forefoot",pBodyHint:"drag sideways: section fullness",dashed:"dashed: automatic hull",iEs:"Entrance",colT:"Target",colD:"Design WL",colL:"Loaded",Tcol:"Draught",cwpMiss:n=>`This Cp and transom cannot reach the Cwp you set, so it is ${n}. Try a smaller entrance angle or a narrower transom.`,fitDone:(n,t,e)=>`Set Cp ${t} and LCB ${e}% for Froude number ${n}. These follow general trends in published design guidance; use them as a starting point.`,limit:'The dot stopped where the rest of the hull can still keep the coefficients. To go further, change Cp or LCB above, or turn off "Keep coefficients".',fairOk:"Fairness check: all 6 waterlines run without a wiggle.",fairBad:n=>`Fairness check: the waterline at ${n} wiggles. Move a dragged dot back a little.`},spStd2:"Automatic hull",perfStd2:"Automatic hull",legacy:"older hull",lnAft:"Stern",lnFwd:"Bow",lnStern:"Stern",lnBow:"Bow",lnAftSt:"aft sections",lnFwdSt:"forward sections",sp:"Speed\u2013power curve",spYou:"Your lines",spStd:"Standard lines",spInst:"Installed power",spAt:"Speed",spNeed:"Power needed",perfT:"Basic performance",perfStd:"Standard",perfYou:"Your lines",pf:{disp:"Full-load displacement",T:"Draught",cb:"Block coefficient Cb",cp:"Prismatic coefficient Cp",cm:"Midship coefficient Cm",S:"Wetted surface",Pt:"Power for top speed",vSame:"Speed with the same engines",fuel:"Fuel for the range",gm:"GM",gz:"Max. GZ (angle)",roll:"Roll period",imo:"IMO stability",pass:"pass",fail:"fail"},gzT:"Righting-arm curve (GZ)",gzNote:"Conservative: superstructure and downflooding are not included. Navies use their own standards; this compares against the IMO 2008 IS Code general criteria.",gzVan:"vanishing angle",method:{holtrop:"Holtrop\u2013Mennen resistance",blend:"Holtrop\u2013Mennen blended into a high-speed empirical model",emp:"empirical resistance (multihull / high speed)"},sz:{btn:"Find sizes",run:"Searching\u2026",none:"No size up to 220 m meets everything. Lower the speed or range, or remove some equipment.",use:"Use this size",slender:"Slender",balanced:"Balanced",stable:"Stable",uses:n=>`Uses: top speed ${n.vmax} kn, range ${tt(n.range)} nm and the equipment you picked (change them in the other tabs)`},ch:{pick:"Pick a challenge",on:"Challenge on",rules:"Rules",checks:"All design checks pass",score:"Score",best:"My best",none:"no record yet",save:"Save my score",saved:"New best saved!",notBest:"Your earlier best is better",share:"Copy challenge link",card:"Score card PNG",quit:"Leave challenge",invalid:"Rules or checks not met yet",copied:"Link copied \u2713",shareText:(n,t)=>`I scored ${t} in the "${n}" challenge on NavalTool Warship Builder. Beat it:`},dg:{tip:"Drag equipment on the 3D ship to move it fore and aft. Red boxes show clashes.",auto:"Auto-arrange",sel:"Selected",reset:"Standard spot",fwd:"Forward",aft:"Aft",done:"Close"},note:"Concept-stage estimate. Not the design or performance of any real ship.",photoOn:"Exit photo mode",photoOff:"Photo mode",saved:"PNG saved",slotsTitle:"Weapons & sensors",sideHint:"pick any",short:{sink:"overloaded",freeboard:"low freeboard",gm:"low stability (GM)",power:"too much power",speed:"too fast",aviation:"no room for aviation",fuel:"too much fuel"},k:{disp:"displacement",T:"draught",P:"power",allOk:"All 7 checks pass. See Results for details"}},o0=["A","B","M1","M2","AF"],Zn=null,Kc=["hull","L","B","D","vmax","vcr","range","prop","paint","name","num"],Q=JSON.parse(JSON.stringify($s.frigate));Q.name=be?"\uD55C\uBC14\uB2E4":"Sea Guardian";Q.num="151";Q.hv=2;function Hb(){if(location.hash.length<3)return!1;let n=new URLSearchParams(location.hash.slice(1));n.has("p")&&$s[n.get("p")]&&(Q=JSON.parse(JSON.stringify($s[n.get("p")])));let t=n.get("cls"),e=n.get("cv");if(t&&Xn[t]&&Xn[t].variants[e]){Q=zu(t,e);let o=Xn[t].variants[e].kit||{};(n.get("kt")||"").split(".").forEach(a=>{let[l,c]=a.split("-");o[l]&&o[l].opts[c]&&(Q.kit[l]=c)})}Kc.forEach(o=>{if(!n.has(o))return;let a=["hull","prop","paint","name","num"].includes(o)?n.get(o):+n.get(o);(typeof a=="string"||isFinite(a))&&(Q[o]=a)}),Q.crewless=n.get("u")==="1",n.has("name")||(Q.name=be?"\uD55C\uBC14\uB2E4":"Sea Guardian"),n.has("num")||(Q.num="151"),Q.eq={};let i=o=>o==="B"?"sB":o;ys.forEach(o=>{let a=n.has(i(o.id))?i(o.id):o.id;n.has(a)&&!(o.id==="B"&&a==="B"&&isFinite(+n.get(a)))&&(Q.eq[o.id]=o.multi?n.get(a).split(".").filter(Boolean):n.get(a))});let s=Fm(n.get("ln"));s?Q.lines=s:delete Q.lines,Q.hv=n.get("hv")==="2"?2:1;let r=Bm(n.get("hf"));return r&&Q.hv===2?Q.form=r:Q.cls||delete Q.form,Q.hv===2&&delete Q.lines,Q.off={},(n.get("o")||"").split("_").forEach(o=>{let a=o.match(/^([A-Z0-9]+)(-?\d+(?:\.\d+)?)$/);a&&o0.includes(a[1])&&(Q.off[a[1]]=+a[2])}),n.has("ch")&&Zr[n.get("ch")]&&(Zn=n.get("ch")),!0}function cd(){let n=new URLSearchParams;Kc.forEach(e=>{var i;return n.set(e,(i=Q[e])!=null?i:"")}),Q.crewless&&n.set("u","1"),ys.forEach(e=>{let i=Q.eq[e.id];i&&(!Array.isArray(i)||i.length)&&n.set(e.id==="B"?"sB":e.id,Array.isArray(i)?i.join("."):i)}),Q.hv===2?(n.set("hv","2"),Q.form&&n.set("hf",km(Q.form))):Q.lines&&n.set("ln",Nm(Q.lines));let t=Object.entries(Q.off||{}).filter(([,e])=>Math.abs(e)>.05).map(([e,i])=>e+Math.round(i*10)/10).join("_");if(t&&n.set("o",t),Zn&&n.set("ch",Zn),Q.cls){n.set("cls",Q.cls),n.set("cv",Q.cv);let e=Object.entries(Q.kit||{}).map(([i,s])=>i+"-"+s).join(".");e&&n.set("kt",e)}history.replaceState(null,"","#"+n.toString())}function hd(n,t){n.innerHTML=Object.entries(t).map(([e,i])=>`<option value="${e}">${Ue(i)}</option>`).join("")}hd(At("hull"),Rp);hd(At("prop"),Hr);hd(At("paint"),Du);At("presets").innerHTML=Object.entries($s).map(([n,t])=>`<button type="button" data-p="${n}">${Ue(t)}</button>`).join("");At("slots").innerHTML=ys.map(n=>n.multi?`<div class="wb-slot"><label>${Ue(n)} <span class="hint">\xB7 ${Pt.sideHint}</span></label><div class="wb-checks">${n.opts.filter(t=>t!=="none").map(t=>`<label class="ck"><input type="checkbox" data-slot="${n.id}" value="${t}"> ${Ue(on[t])}</label>`).join("")}</div></div>`:`<div class="wb-slot"><label for="s_${n.id}">${Ue(n)}</label><select id="s_${n.id}" data-slot="${n.id}">${n.opts.map(t=>`<option value="${t}">${Ue(on[t])}</option>`).join("")}</select></div>`).join("");var Yc={L:[12,340,1],B:[3,45,.1],D:[1.5,32,.1],vmax:[10,50,1],vcr:[6,30,1],range:[200,1e4,100]};function Es(){Kc.forEach(t=>{var s;let e=At(t);e&&(e.value=(s=Q[t])!=null?s:"");let i=At(t+"Out");i&&(i.textContent=tt(+Q[t],Yc[t]&&Yc[t][2]<1?1:0))}),At("crewless").checked=!!Q.crewless,ys.forEach(t=>{if(t.multi)document.querySelectorAll(`[data-slot="${t.id}"]`).forEach(e=>{e.checked=(Q.eq[t.id]||[]).includes(e.value)});else{let e=At("s_"+t.id);e.value=Q.eq[t.id]||t.opts[0]}});let n=At("s_H").closest(".wb-slot");n.hidden=!["heli","uav"].includes(Q.eq.AF)}function a0(){Kc.forEach(n=>{let t=At(n);if(!t)return;Q[n]=["hull","prop","paint","name","num"].includes(n)?t.value:+t.value;let e=At(n+"Out");e&&(e.textContent=tt(+Q[n],Yc[n]&&Yc[n][2]<1?1:0))}),Q.vcr>Q.vmax&&(Q.vcr=Q.vmax,At("vcr").value=Q.vcr),Q.crewless=At("crewless").checked,Q.eq={},ys.forEach(n=>{n.multi?Q.eq[n.id]=[...document.querySelectorAll(`[data-slot="${n.id}"]:checked`)].map(t=>t.value):Q.eq[n.id]=At("s_"+n.id).value}),At("s_H").closest(".wb-slot").hidden=!["heli","uav"].includes(Q.eq.AF)}var qm={struct:"#1d4e89",outfit:"#5b8fc7",mach:"#0e9aa7",elec:"#7cc6cc",equip:"#c2410c",special:"#7c3aed",accom:"#f4b942",margin:"#94a3b8",fuel:"#334155",other:"#cbd5e1"},$c=n=>{let t=ys.find(e=>e.id===n);return t?Ue(t):n},Xm=(n,t)=>(Pt.ck[n.id]||Pt.X[n.id])[n.ok?0:1](t,n),Gb=n=>Pt.short[n.id]||Pt.shortX[n.id],ad=null,Vb=null,Ii=null;function Wb(n,t,e){let i={x:"kn",y:"MW",title:Pt.sp,inst:Pt.spInst+" "+tt(n.Pinst/1e3,1)+" MW"},s=Math.max(Q.vmax*1.2,Q.vmax+4);Ii=[{pts:Zu(Q,n,s),cls:"c-you"}],e&&Ii.unshift({pts:Zu(Q,e.r,s),cls:"c-std"});let r=ed(Ii,{inst:n.Pinst,vcr:Q.vcr,vmax:Q.vmax},i),o=Q.hv===2?Pt.spStd2:Pt.spStd,a=`<h3>${Pt.sp}</h3><div class="wb-legend">${e?`<span><i style="background:#94a3b8"></i>${o}</span>`:""}<span><i style="background:#0e9aa7"></i>${Pt.spYou}</span><span><i style="background:#c2410c"></i>${Pt.spInst}</span></div>`;a+=`<div class="wb-chartbox" id="spBox">${r.svg}</div>`,a+=`<label class="wb-read">${Pt.spAt} <b id="spV">${tt(Q.vmax)}</b> kn <input type="range" id="spR" min="4" max="${Math.round(s)}" step="0.5" value="${Q.vmax}"> <span id="spOut"></span></label>`,a+=`<p class="hint">${Pt.method[n.rMax.method]||""}</p>`;let l=(u,d,f)=>`<tr><th>${u}</th>${e?`<td>${f}</td>`:""}<td><b>${d}</b></td></tr>`,c=e,h=u=>u.imo.pass?`<span class="wb-ok">\u2713 ${Pt.pf.pass}</span>`:`<span class="wb-bad">\u2715 ${Pt.pf.fail}</span>`;return a+=`<h3>${Pt.perfT}</h3><table class="wb-perf"><thead><tr><th></th>${c?`<th>${Q.hv===2?Pt.perfStd2:Pt.perfStd}</th>`:""}<th>${c?Pt.perfYou:""}</th></tr></thead><tbody>`,a+=l(Pt.pf.disp,tt(n.disp)+" t",c&&tt(c.r.disp)+" t"),a+=l(Pt.pf.T,tt(n.h.T,2)+" m",c&&tt(c.r.h.T,2)+" m"),a+=l(Pt.pf.cb,tt(t.coefs.Cb,3),c&&tt(c.coefs.Cb,3)),a+=l(Pt.pf.cp,tt(t.coefs.Cp,3),c&&tt(c.coefs.Cp,3)),a+=l(Pt.pf.cm,tt(t.coefs.Cm,3),c&&tt(c.coefs.Cm,3)),a+=l(Pt.pf.S,tt(n.h.S)+" m\xB2",c&&tt(c.r.h.S)+" m\xB2"),a+=l(Pt.pf.Pt,tt(n.Pinst/1e3,1)+" MW",c&&tt(c.r.Pinst/1e3,1)+" MW"),c&&(a+=l(Pt.pf.vSame,tt(Vc(Q,n,c.r.Pinst),1)+" kn",tt(Q.vmax,1)+" kn")),a+=l(Pt.pf.fuel,tt(n.fuel)+" t",c&&tt(c.r.fuel)+" t"),a+=l(Pt.pf.gm,tt(n.GM,2)+" m",c&&tt(c.r.GM,2)+" m"),a+=l(Pt.pf.gz,`${tt(t.st.imo.maxGz,2)} m (${tt(t.st.imo.maxDeg)}\xB0)`,c&&`${tt(c.st.imo.maxGz,2)} m (${tt(c.st.imo.maxDeg)}\xB0)`),a+=l(Pt.pf.roll,tt(t.roll,1)+" s",c&&tt(c.roll,1)+" s"),a+=l(Pt.pf.imo,h(t.st),c&&h(c.st)),a+="</tbody></table>",a}function $b(n,t){let e=t.st.imo,i=`<h3>${Pt.gzT} ${e.pass?'<span class="wb-ok">\u2713</span>':'<span class="wb-bad">\u2715</span>'}</h3>`;return i+='<div class="wb-legend"><span><i style="background:#0e9aa7"></i>GZ</span><span><i style="background:#c2410c"></i>GM</span><span><i style="background:#94a3b8"></i>0.2 m</span></div>',i+=`<div class="wb-chartbox">${$m(t.st.gz,n.GM,e,{x:"\xB0",y:"GZ m",title:Pt.gzT})}</div><ul class="wb-checklist wb-imo">`,e.items.forEach(s=>{i+=`<li class="${s.ok?"ok":"bad"}">${Pt.imoN[s.id]}: <b>${tt(s.val,s.d)} ${s.unit}</b> (\u2265 ${tt(s.min,s.d)})</li>`}),i+=`</ul><p class="hint">${e.vanish?Pt.gzVan+" "+tt(e.vanish)+"\xB0 \xB7 ":""}${Pt.gzNote}</p>`,i}function qb(n,t,e){let i=(p,x,m)=>`<div class="stat${m?" hl":""}"><b>${p}</b><span>${x}</span></div>`,s=n.checks.length,r='<div class="grid kpis">'+i(tt(n.disp)+" t",Pt.disp,!0)+i(tt(n.h.T,2)+" m",Pt.draught)+i(tt(n.Pinst/1e3,1)+" MW",Pt.power)+i(Q.crewless?Pt.unmanned:tt(n.crew),Pt.crew)+i(tt(n.GM,2)+" m",Pt.gm)+i(tt(n.fuel)+" t",Pt.fuel)+"</div>";r+=`<p class="hint" style="margin-top:8px">${Pt.light} ${tt(n.light)} t \xB7 ${Pt.cb} ${tt(n.Cb,3)} \xB7 ${Pt.lwl} ${tt(n.h.Lwl,1)} m \xB7 ${Pt.fn} ${tt(n.Fn,2)} \xB7 ${Pt.cruise} ${tt(n.Pcr/1e3,2)} MW \xB7 ${Pt.elec} ${n.nGen} \xD7 ${tt(n.genEach)} kW \xB7 ${Pt.endur} ${tt(n.endurance,1)}</p>`;let o=n.checks.filter(p=>!p.ok).length,a=be?`\uC810\uAC80 ${s}\uAC1C`:`${s} checks`;r+=`<h3>${a} ${o?`<span class="wb-bad">\u2715 ${o}</span>`:'<span class="wb-ok">\u2713</span>'}</h3><ul class="wb-checklist">`,n.checks.forEach(p=>{r+=`<li class="${p.ok?p.warn?"warn":"ok":"bad"}">${Xm(p,n)}</li>`}),r+="</ul>",t&&(r+=Wb(n,t,e)+$b(n,t));let l={struct:n.W.struct,outfit:n.W.outfit,mach:n.W.mach,elec:n.W.elec,equip:n.W.equip,special:n.W.special||0,accom:n.W.accom,margin:n.W.margin,fuel:n.dwt.fuel,other:n.dw-n.dwt.fuel};l.special||delete l.special;let c=Object.values(l).reduce((p,x)=>p+x,0);r+=`<h3>${Pt.wb}</h3><div class="wb-bar">`+Object.entries(l).map(([p,x])=>`<span style="width:${x/c*100}%;background:${qm[p]}" title="${Pt.groups[p]}: ${tt(x)} t"></span>`).join("")+"</div>",r+='<div class="wb-legend">'+Object.entries(l).map(([p,x])=>`<span><i style="background:${qm[p]}"></i>${Pt.groups[p]} <b>${tt(x)} t</b></span>`).join("")+"</div>",r+=`<p class="hint">${Pt.note}</p>`,At("out").innerHTML=r,Xb(n,e);let h=n.checks.find(p=>!p.ok),u=(p,x)=>`<span><b>${p}</b>${x}</span>`,d=be?`\uC810\uAC80 ${s}\uAC1C \uBAA8\uB450 \uD1B5\uACFC. \uACB0\uACFC \uD0ED\uC5D0\uC11C \uC790\uC138\uD788 \uBCF4\uAE30`:`All ${s} checks pass. See Results for details`;At("kpi").innerHTML='<div class="wb-kpis">'+u(tt(n.disp)+" t",Pt.k.disp)+u(tt(n.h.T,2)+" m",Pt.k.T)+u(tt(n.Pinst/1e3,1)+" MW",Pt.k.P)+u(tt(n.GM,2)+" m","GM")+"</div>"+(h?`<div class="wb-fix bad">\u2715 ${Xm(h,n)}</div>`:`<div class="wb-fix ok">\u2713 ${d}</div>`);let f=n.checks.filter(p=>p.ok).length;At("badge").innerHTML=`<b>${Zc(Q.name||"")}${Q.num?" \xB7 "+Zc(Q.num):""}</b><span>${tt(n.disp)} t \xB7 ${tt(Q.L)} m \xB7 ${tt(Q.vmax)} kn \xB7 <em class="${f===s?"ok":"bad"}">${f===s?"\u2713":"\u2715"} ${f}/${s}</em></span>`+(h?`<i class="wb-bfix">\u2715 ${Gb(h)}</i>`:""),ld(n)}function Xb(n,t){let e=At("spR");if(!e||!Ii)return;let i=At("spBox"),s=i.querySelector("svg"),r=Ii[0].pts[Ii[0].pts.length-1].v,o=(l,c)=>{let h=0;for(;h<l.length-2&&l[h+1].v<c;)h++;let u=l[h],d=l[h+1];return u.P+(d.P-u.P)*(c-u.v)/(d.v-u.v)},a=()=>{let l=+e.value;At("spV").textContent=tt(l,1);let c=o(Ii[Ii.length-1].pts,l),h=t?o(Ii[0].pts,l):null;At("spOut").innerHTML=`${Pt.spNeed} <b>${tt(c/1e3,1)} MW</b>`+(h!=null?` \xB7 ${Q.hv===2?Pt.spStd2:Pt.spStd} ${tt(h/1e3,1)} MW`:"");let u=ed(Ii,{inst:n.Pinst,vcr:Q.vcr,vmax:Q.vmax},{x:"",y:"",title:"",inst:""}),d=s.querySelector(".c-dot"),f=s.querySelector(".c-dot2");d.setAttribute("cx",u.X(Math.min(l,r))),d.setAttribute("cy",u.Y(c/1e3)),h!=null&&(f.setAttribute("cx",u.X(Math.min(l,r))),f.setAttribute("cy",u.Y(h/1e3)))};e.addEventListener("input",a),a()}function Zc(n){return String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}var Zs=At("view"),de=null,Ym=null,Zm="",ns=null,Bn=null;try{de=Tm(Zs,Zs.dataset.root||"../")}catch{Zs.classList.add("nogl")}function xa(n){return de?(Zm!==Q.paint&&(Ym=ym(Q.paint,Du),Zm=Q.paint),ns=vm(Q,n,Ym),de.setShip(ns,{L:Q.L,B:Q.B,D:Q.D,T:n.h.T}),kn&&Qc(),l0(),ns):null}var es=be?{title:"\uCCB4\uD5D8",heliUp:"\uD5EC\uAE30 \uC774\uD568",heliDown:"\uD5EC\uAE30 \uCC29\uD568",droneUp:"\uB4DC\uB860 \uC774\uB959",droneDown:"\uB4DC\uB860 \uCC29\uB959",gun:"\uD568\uD3EC \uC0AC\uACA9",vls:"\uBBF8\uC0AC\uC77C \uBC1C\uC0AC",boat:"\uB2E8\uC815 \uC9C4\uC218",reset:"\uCC98\uC74C\uC73C\uB85C"}:{title:"Try it",heliUp:"Helicopter take-off",heliDown:"Land helicopter",droneUp:"Drone take-off",droneDown:"Land drone",gun:"Fire gun",vls:"Launch missile",boat:"Launch boat",reset:"Reset"},Ys=At("fxBar");function l0(){if(!Ys||!de)return;let n=de.fxAvail(),t=de.fx,e=[];if(n.heli&&e.push(["heli",n.drone?t.air?es.droneDown:es.droneUp:t.air?es.heliDown:es.heliUp]),n.gun&&e.push(["gun",es.gun]),n.vls&&e.push(["vls",es.vls]),n.boat&&e.push(["boat",es.boat,t.boatOut]),!e.length){Ys.hidden=!0,Ys.innerHTML="";return}e.push(["reset",es.reset]),Ys.hidden=!1,Ys.innerHTML=`<span>${es.title}</span>`+e.map(([i,s,r])=>`<button type="button" data-fx="${i}"${r?" disabled":""}>${s}</button>`).join("")}Ys&&Ys.addEventListener("click",n=>{let t=n.target.closest("[data-fx]");!t||!de||(de.play(t.dataset.fx),l0(),window.ntTrack&&window.ntTrack("wb_fx_"+t.dataset.fx))});function c0(n,t){if(n.checks=n.checks.filter(r=>r.id!=="layout"),!t)return;let e=t.userData.conflicts||[],i=r=>r.startsWith("item:")?$c(r.slice(5)):Pt.where[r]||r,s=e.length?e.slice(0,1).map(r=>be?`${$c(r.slot)} \u2194 ${r.bad.map(i).join(", ")} \uACB9\uCE68.`:`${$c(r.slot)} clashes with ${r.bad.map(i).join(", ")}.`).join(" "):"";n.checks.push({id:"layout",ok:!e.length,val:s,warn:!1})}var is=!0;function fn(){let n=fi(Q);if(n&&Nc(Q),Kb(n),n&&n.v.type==="sub"){Qb(n);return}let t=Ri(Q);Bn=t,Q._T=t.h.T;let e=Ku(Q,t),i=e.st.imo.items.filter(a=>!a.ok).map(a=>Pt.imoN[a.id]).join(", ");t.checks.push({id:"imo",ok:e.st.imo.pass,val:i,warn:!1}),Q._Td=t.Td;let s=null;if(Q.hv===2?!!Q.form:!!Q.lines){let a=Am(Q);s=Ku(Object.assign({},Q,{lines:void 0,form:void 0}),a)}ad=e,Vb=s;let o=xa(t);c0(t,o),ei=da(Q,t,{Pref:We?We.r.Pinst:t.Pinst,bf:_i.bf,top:o?o.userData.mastTop:Q.D+10,st:e.st}),We||(We={d:JSON.parse(JSON.stringify(Q)),r:t,s:ei,wind:{bf:_i.bf,h:ei.heelWind}}),f0(),Jr(),qb(t,e,s),cd(),Zb(),Q.hv===2?Xc&&(Xc.draw(),Xc.setResult(t,e.coefs)):qc&&(qc.draw(),qc.setCoefs(Yb(e,s))),de&&is&&(de.view("hero"),is=!1),d0()}function Yb(n,t){let e=n.coefs,i=`Cb ${tt(e.Cb,3)} \xB7 Cp ${tt(e.Cp,3)} \xB7 Cm ${tt(e.Cm,3)} \xB7 ${be?"\uD544\uC694 \uCD9C\uB825":"power"} <b>${tt(n.r.Pinst/1e3,1)} MW</b>`;if(!t)return i;let s=(n.r.Pinst/t.r.Pinst-1)*100;return i+` <span class="${s<=0?"wb-ok":"wb-bad"}">(${s<=0?"":"+"}${tt(s,1)}% ${be?"\uD45C\uC900 \uB300\uBE44":"vs standard"})</span>`}var Jm,h0=()=>{clearTimeout(Jm),Jm=setTimeout(fn,120)};At("form").addEventListener("input",n=>{n.target.closest("#classes, #quick, #sizer, #chal, #lines, #hullform")||(a0(),h0())});At("form").addEventListener("change",n=>{n.target.closest("#classes, #quick, #sizer, #chal, #lines, #hullform")||(n.target.id==="hull"&&(delete Q.lines,delete Q.form,Q.cls&&(delete Q.cls,delete Q.cv,delete Q.extra,delete Q.kStruct)),a0(),h0())});At("presets").addEventListener("click",n=>{let t=n.target.closest("button[data-p]");if(!t)return;let e={name:Q.name,num:Q.num};Q=JSON.parse(JSON.stringify($s[t.dataset.p])),Object.assign(Q,e),Q.off={},Q.hv=2,e.num||(Q.num="151"),document.querySelectorAll("#presets button").forEach(i=>i.classList.toggle("on",i===t)),We=null,Es(),is=!0,fn()});var qc=null;At("lines")&&(qc=Um(At("lines"),()=>Q,(n,t)=>{if(Q.lines=n,t){fn();return}if(Bn&&de){let e=Ri(Object.assign({},Q,{_fast:!0}));xa(e)}},Pt));var Xc=null;At("hullform")&&(Xc=Om(At("hullform"),{getD:()=>Q,T:Pt,f:tt,onChange:(n,t)=>{if(n?Q.form=n:delete Q.form,t){fn();return}if(Bn&&de){let e=Ri(Object.assign({},Q,{_fast:!0}));xa(e)}}}));function Zb(){let n=Q.hv!==2;At("hullform")&&(At("hullform").hidden=n),At("lines")&&(At("lines").hidden=!n),At("legacyNote")&&(At("legacyNote").hidden=!n),At("formHint")&&(At("formHint").hidden=n)}var jm=At("linesReset");jm&&jm.addEventListener("click",()=>{delete Q.lines,delete Q.form,fn()});var Km=At("toForm");Km&&Km.addEventListener("click",()=>{Q.hv=2,delete Q.lines,delete Q.form,fn()});var kn=null,Pi=null,Jc=new Vo,jc=new Et;function Qm(n){let t=de.renderer.domElement.getBoundingClientRect();jc.set((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1),Jc.setFromCamera(jc,de.camera);let i=(ns?Jc.intersectObject(ns,!0):[]).find(s=>s.object.userData.slot&&o0.includes(s.object.userData.slot));return i?i.object.userData.slot:null}function t0(n,t){let e=de.renderer.domElement.getBoundingClientRect();jc.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),Jc.setFromCamera(jc,de.camera);let i=new mn(new V(0,1,0),-t),s=new V;return Jc.ray.intersectPlane(i,s)?s.x+Q.L/2:null}function Qc(){let n=At("sel");if(!n)return;if(!kn||!ns||!(ns.userData.items||[]).some(e=>e.slot===kn)){n.hidden=!0,kn=null;return}let t=Q.eq[kn];n.hidden=!1,n.querySelector("b").textContent=`${$c(kn)} \xB7 ${Ue(on[t]||on.none)}`}if(de){let n=de.renderer.domElement;n.addEventListener("pointerdown",i=>{let s=Qm(i);if(!s)return;let r=ns.userData.items.find(l=>l.slot===s),o=(r.z!=null?r.z:ns.userData.deckZ((r.a+r.b)/2))-(Q._T||0),a=t0(i,o);a!=null&&(Pi={slot:s,y:o,x0:a,off0:(Q.off||{})[s]||0,moved:!1,id:i.pointerId},kn=s,Qc(),de.controls.enabled=!1,n.setPointerCapture(i.pointerId),i.preventDefault())});let t=0;n.addEventListener("pointermove",i=>{if(!Pi){n.style.cursor=Qm(i)?"move":"";return}let s=t0(i,Pi.y);s!=null&&(Q.off=Q.off||{},Q.off[Pi.slot]=Math.max(-Q.L,Math.min(Q.L,Pi.off0+(s-Pi.x0))),Pi.moved=!0,t||(t=requestAnimationFrame(()=>{t=0;let r=xa(Bn);c0(Bn,r)})))});let e=()=>{if(!Pi)return;let i=Pi.moved;Pi=null,de.controls.enabled=!0,i&&fn()};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e)}var e0=n=>{kn&&(Q.off=Q.off||{},Q.off[kn]=(Q.off[kn]||0)+n,fn())};At("sel")&&(At("selFwd").addEventListener("click",()=>e0(1)),At("selAft").addEventListener("click",()=>e0(-1)),At("selReset").addEventListener("click",()=>{kn&&Q.off&&delete Q.off[kn],fn()}),At("selClose").addEventListener("click",()=>{kn=null,Qc()}));var n0=At("autoArr");n0&&n0.addEventListener("click",()=>{Q.off={},kn=null,Qc(),fn()});function Jb(){let n=At("szInfo");n&&(n.textContent=Pt.sz.uses(Q))}At("szGo")&&At("szGo").addEventListener("click",async()=>{let n=At("szGo"),t=At("szOut");n.disabled=!0,n.textContent=Pt.sz.run,t.innerHTML='<div class="wb-prog"><i id="szBar"></i></div>';let e=JSON.parse(JSON.stringify(Q));delete e.off;let i=await Wc(e,s=>{let r=At("szBar");r&&(r.style.width=Math.round(s*100)+"%")});if(n.disabled=!1,n.textContent=Pt.sz.btn,!i.length){t.innerHTML=`<p class="wb-bad">${Pt.sz.none}</p>`;return}t.innerHTML='<div class="wb-sizes">'+i.map((s,r)=>`<div class="wb-size"><b>${Pt.sz[s.shape]}</b><span>${tt(s.d.L)} \xD7 ${tt(s.d.B,1)} \xD7 ${tt(s.d.D,1)} m</span><span>${tt(s.r.disp)} t \xB7 ${tt(s.r.Pinst/1e3,1)} MW \xB7 GM ${tt(s.r.GM,2)} m</span><button type="button" class="ghost" data-sz="${r}">${Pt.sz.use}</button></div>`).join("")+"</div>",t.querySelectorAll("[data-sz]").forEach(s=>s.addEventListener("click",()=>{let r=i[+s.dataset.sz];Object.assign(Q,{L:r.d.L,B:r.d.B,D:r.d.D}),Q.off={},Es(),is=!0,fn(),window.ntTrack&&window.ntTrack("wb_size_use")})),window.ntTrack&&window.ntTrack("wb_size_find")});var Te=be?{title:"\uC5B4\uB5A4 \uBC30\uB97C \uB9CC\uB4E4\uAE4C\uC694?",pick:"\uB2EE\uC740 \uD568\uC815 \uACE0\uB974\uAE30",warn:"\uC2E4\uC81C \uD568\uC815\uC744 \uB2EE\uAC8C \uB9CC\uB4E0 \uCD08\uC548\uC774\uC5D0\uC694. \uC2E4\uC81C \uC124\uACC4 \uC790\uB8CC\uAC00 \uC544\uB2C8\uC5D0\uC694. \uBAA8\uC2B5\uACFC \uD06C\uAE30\uB9CC \uACF5\uAC1C \uC790\uB8CC\uB97C \uCC38\uACE0\uD588\uC5B4\uC694.",pub:"\uACF5\uAC1C \uC790\uB8CC",calc:"\uC774 \uB3C4\uAD6C \uACC4\uC0B0",ratio:n=>`\uACF5\uAC1C \uAC12\uC758 ${tt(n*100)}%`,src:"\uCD9C\uCC98: \uC704\uD0A4\uBC31\uACFC(\uC601\uBB38)",big:"\uC774 \uB3C4\uAD6C\uC758 \uC911\uB7C9\xB7\uC800\uD56D \uC2DD\uC740 \uD638\uC704\uD568\xB7\uAD6C\uCD95\uD568 \uD06C\uAE30\uC5D0 \uB9DE\uCD98 \uAC83\uC774\uB77C, \uC774 \uD568\uC885\uC758 \uAC12\uC740 \uCC38\uACE0\uC6A9\uC774\uC5D0\uC694. \uC7A5\uAC11\xB7\uC8FC\uD3EC\uD0D1\xB7\uD568\uC7AC\uAE30\xB7\uD56D\uACF5\uC720\uCC98\uB7FC \uC2DD\uC5D0 \uC5C6\uB294 \uBB34\uAC8C\uB97C \uACF5\uAC1C \uC790\uB8CC \uD06C\uAE30\uB85C \uB354\uD588\uC5B4\uC694.",aegis:"\uC911\uB7C9 \uC2DD\uC740 \uAD6C\uCD95\uD568 \uD06C\uAE30\uC5D0\uC11C \uB9DE\uCD98 \uAC83\uC774\uB77C \uACF5\uAC1C \uAC12\uBCF4\uB2E4 10~20% \uAC00\uBCCD\uAC8C \uB098\uC62C \uC218 \uC788\uC5B4\uC694.",sub:"\uC7A0\uC218\uD568\uC740 \uC218\uC0C1\uD568 \uC800\uD56D\xB7\uBCF5\uC6D0\uC131 \uC2DD\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694. \uC120\uCCB4\uB97C \uD68C\uC804\uCCB4\uB85C \uBCF4\uACE0 \uBD80\uD53C\uB85C \uBC30\uC218\uB7C9\uC744, \uC7A0\uD56D \uB9C8\uCC30 \uC800\uD56D\uC73C\uB85C \uCD9C\uB825\uC744 \uB530\uB85C \uACC4\uC0B0\uD574\uC694.",fixed:"\uC774 \uD568\uC885\uC740 \uC7A5\uBE44\uAC00 \uC2E4\uC81C \uBC30\uCC98\uB7FC \uC815\uD574\uC838 \uC788\uC5B4\uC694. \uC120\uCCB4 \uD0ED\uC5D0\uC11C \uAE38\uC774\xB7\uD3ED\xB7\uAE4A\uC774\uB97C \uBC14\uAFB8\uBA74 \uBB34\uAC8C\uC640 \uD758\uC218\uAC00 \uB530\uB77C \uBC14\uB00C\uC5B4\uC694.",surf:"\uC218\uC0C1 \uBC30\uC218\uB7C9",subm:"\uC218\uC911 \uBC30\uC218\uB7C9",dia:"\uC9C0\uB984(\uD3ED)",len:"\uAE38\uC774",vs:"\uC7A0\uD56D \uCD5C\uACE0 \uC18D\uB825",pw:"\uC7A0\uD56D\uC5D0 \uD544\uC694\uD55C \uCD9C\uB825",ff:"\uD615\uC0C1 \uACC4\uC218 k",cf:"\uB9C8\uCC30 \uACC4\uC218 Cf",subNote:"\uC218\uC0C1 \uBC30\uC218\uB7C9\uC740 \uC608\uBE44 \uBD80\uB825 11.7%(\uACF5\uAC1C\uB41C \uC218\uC0C1\xB7\uC218\uC911 \uBC30\uC218\uB7C9\uC758 \uCC28\uC774)\uB85C \uC7A1\uC558\uC5B4\uC694. \uCD9C\uB825\uC740 \uC120\uCCB4\uC640 \uD568\uAD50\uD0D1\xB7\uAF2C\uB9AC\uB0A0\uAC1C 30%\uB97C \uB354\uD55C \uB9C8\uCC30 \uC800\uD56D\uC5D0\uC11C \uB098\uC640\uC694.",kn:"\uB178\uD2B8",full:"\uB9CC\uC7AC",light:"\uACBD\uD558",std:"\uAE30\uC900",mission:"\uC784\uBB34\uB85C \uC9C1\uC811 \uD06C\uAE30 \uCC3E\uAE30"}:{title:"What kind of ship?",pick:"Pick a look-alike",warn:"A draft made to look like the real class. It is not real design data: only the look and the size follow public sources.",pub:"Published",calc:"This tool",ratio:n=>`${tt(n*100)}% of the published figure`,src:"Source: Wikipedia (English)",big:"The weight and resistance formulas here are tuned to frigates and destroyers, so for this type the numbers are a rough guide. Weights the formulas do not know (armour, turrets, aircraft, aviation fuel) are added from public sizes.",aegis:"The weight formulas are tuned to destroyers and can come out 10 to 20% lighter than the published figure.",sub:"Submarines do not use the surface-ship resistance or stability formulas. The hull is treated as a body of revolution: displacement from its volume, power from submerged friction drag.",fixed:"This type keeps its equipment like the real ship. Change length, beam and depth on the Hull tab and the weight and draught follow.",surf:"Surfaced",subm:"Submerged",dia:"Diameter (beam)",len:"Length",vs:"Top speed submerged",pw:"Power needed submerged",ff:"Form factor k",cf:"Friction coefficient Cf",subNote:"Surfaced displacement uses a reserve buoyancy of 11.7% (the gap between the published surfaced and submerged figures). Power comes from friction drag plus 30% for the sail and fins.",kn:"kn",full:"full load",light:"light",std:"standard",mission:"Or size a ship for a mission"},u0=null,ud=null;function d0(){let n=At("classes");if(!n)return;let t=fi(Q),e=t&&Q.cls||u0,i=`<p class="wb-qh">${Te.title}</p><div class="wb-qm wb-cm">`+Object.entries(Xn).map(([s,r])=>`<button type="button" data-cls="${s}" class="${e===s?"on":""}"><i>${r.icon}</i><b>${Ue(r)}</b><span>${be?r.kd:r.ed}</span></button>`).join("")+"</div>";e&&(i+=`<p class="wb-qh">${Te.pick}</p><div class="chips">`+Object.entries(Xn[e].variants).map(([s,r])=>`<button type="button" data-cv="${e}/${s}" class="${t&&Q.cv===s?"on":""}">${Ue(r)}</button>`).join("")+"</div>"),t&&(i+=jb(t)),n.innerHTML=i}function jb(n){let t=n.v.ref,e=n.v.type,i=(o,a)=>`<span><b>${o}</b> ${a}</span>`,s="";if(e==="sub"){let o=ud;s=o?i(Te.surf,`${tt(o.surf)} t \xB7 ${Te.pub} ${tt(t.surf)} t`)+i(Te.subm,`${tt(o.sub)} t \xB7 ${Te.pub} ${tt(t.sub)} t (${Te.ratio(o.sub/t.sub)})`):""}else Bn&&(s=i(Te.calc,`${be?"\uB9CC\uC7AC \uC57D ":"about "}${tt(Bn.disp)} t${be?"":" full load"} \xB7 ${tt(Q.L)} \xD7 ${tt(Q.B,1)} m \xB7 ${be?"\uD758\uC218":"draught"} ${tt(Bn.h.T,1)} m`)+i(Te.pub,`${Te.full} ${tt(t.full)} t${t.light?` \xB7 ${Te.light} ${tt(t.light)} t`:""}${t.std?` \xB7 ${Te.std} ${tt(t.std)} t`:""} \xB7 ${tt(t.L,1)} \xD7 ${tt(t.B,1)} m${t.Bfd?` (${be?"\uBE44\uD589\uAC11\uD310":"flight deck"} ${tt(t.Bfd,1)} m)`:""} \xB7 ${be?"\uD758\uC218":"draught"} ${tt(t.T,1)} m`)+`<span class="hint">${Te.ratio(Bn.disp/t.full)}</span>`);let r=e==="sub"?Te.sub:e==="combatant"?n.c===Xn.aegis?Te.aegis:"":Te.big;return`<div class="wb-qres wb-cres"><p class="wb-cwarn">${Te.warn}</p><div class="wb-cnums">${s}</div><p class="hint">${Ue(t.note)}. <a href="${t.src}" target="_blank" rel="noopener">${Te.src}</a></p>${r?`<p class="hint">${r}</p>`:""}</div>`}function Kb(n){let t=!!(n&&n.v.type!=="combatant"),e=At("typeNote");e&&(e.hidden=!t,e.textContent=Te.fixed),At("slots")&&(At("slots").hidden=t),At("autoArr")&&(At("autoArr").hidden=t);let i=!!(n&&n.v.type==="sub");["hullform","formHint","linesReset"].forEach(s=>{let r=At(s);r&&i&&(r.hidden=!0)})}function Qb(n){let t=Vp(Q,n.v.ref);ud=t,Bn=null,xa(Object.assign({},t,{h:{T:Math.min(t.T,.6*Q.B)}}));let e=(r,o,a)=>`<div class="stat${a?" hl":""}"><b>${r}</b><span>${o}</span></div>`,i='<div class="grid kpis">'+e(tt(t.sub)+" t",Te.subm,!0)+e(tt(t.surf)+" t",Te.surf)+e(tt(Q.L,1)+" m",Te.len)+e(tt(Q.B,1)+" m",Te.dia)+e(tt(Q.vmax)+" "+Te.kn,Te.vs)+e(tt(t.P,1)+" MW",Te.pw)+"</div>";i+=`<p class="hint" style="margin-top:8px">L/D ${tt(t.LD,1)} \xB7 ${Te.ff} ${tt(t.k,3)} \xB7 ${Te.cf} ${tt(t.Cf*1e3,2)}\xD710\u207B\xB3 \xB7 ${be?"\uC816\uC740 \uBA74\uC801":"wetted area"} ${tt(t.S)} m\xB2</p>`,i+=`<p class="hint">${Te.subNote}</p><p class="hint">${Te.sub}</p>`,At("out").innerHTML=i;let s=(r,o)=>`<span><b>${r}</b>${o}</span>`;At("kpi").innerHTML='<div class="wb-kpis">'+s(tt(t.sub)+" t",be?"\uC218\uC911":"submerged")+s(tt(t.surf)+" t",be?"\uC218\uC0C1":"surfaced")+s(tt(t.P,1)+" MW",be?"\uC7A0\uD56D \uCD9C\uB825":"power")+s(tt(t.LD,1),"L/D")+`</div><div class="wb-fix ok">${Te.warn}</div>`,At("badge").innerHTML=`<b>${Zc(Q.name||"")}${Q.num?" \xB7 "+Zc(Q.num):""}</b><span>${tt(t.sub)} t \xB7 ${tt(Q.L)} m \xB7 ${tt(Q.vmax)} kn</span>`,We||(We={d:JSON.parse(JSON.stringify(Q)),sub:t}),f0(),Jr(),cd(),de&&is&&(de.view("hero"),is=!1),d0()}At("classes")&&At("classes").addEventListener("click",n=>{let t=n.target.closest("button[data-cls]"),e=n.target.closest("button[data-cv]");if(t){let i=t.dataset.cls;u0=i;let s=Object.keys(Xn[i].variants)[0];i0(i,s);return}if(e){let[i,s]=e.dataset.cv.split("/");i0(i,s)}});function i0(n,t){let e={name:Q.name};Q=zu(n,t,e),Zn=null,document.querySelectorAll("#presets button").forEach(i=>i.classList.remove("on")),window.ntTrack&&window.ntTrack("wb_class_"+t),We=null,Es(),is=!0,fn()}var ue=be?{kitT:"\uC774 \uD568\uC885\uC758 \uC7A5\uBE44",kitHint:"\uACE0\uB974\uBA74 \uBB34\uAC8C\uC640 \uBB34\uAC8C\uC911\uC2EC\uC774 \uBC14\uB00C\uACE0, 3D\uC640 \uD56D\uD574 \uACB0\uACFC\uC5D0 \uBC14\uB85C \uBC18\uC601\uB3FC\uC694.",title:"\uBC14\uB2E4\uC5D0 \uB098\uAC00 \uBCF4\uBA74",intro:"\uCC98\uC74C \uACE0\uB978 \uCD08\uC548\uACFC \uC9C0\uAE08 \uBC30\uB97C \uAC19\uC740 \uBC14\uB2E4\uC5D0\uC11C \uBE44\uAD50\uD574\uC694. \uC7A5\uBE44\uB098 \uD06C\uAE30\uB97C \uBC14\uAFB8\uBA74 \uBB34\uC5C7\uC774 \uC65C \uB2EC\uB77C\uC84C\uB294\uC9C0 \uC544\uB798\uC5D0 \uB098\uC640\uC694.",wind:"\uC606\uBC14\uB78C",bfN:n=>`\uBCF4\uD37C\uD2B8 ${n}`,vTop:"\uCD5C\uACE0 \uC18D\uB825",vTopS:"\uCC98\uC74C \uAE30\uAD00 \uADF8\uB300\uB85C",turn:"\uC804\uD0C0 \uC120\uD68C \uB54C \uAE30\uC6B8\uAE30",turnS:(n,t)=>`${tt(n,0)}\uB178\uD2B8\uB85C \uC9C0\uB984 \uC57D ${tt(t)} m \uC120\uD68C`,windH:"\uC606\uBC14\uB78C\uC5D0 \uAE30\uC6B8\uAE30",windS:(n,t)=>`\uBCF4\uD37C\uD2B8 ${n}, \uCD08\uC18D ${tt(t,1)} m`,roll:"\uD6A1\uB3D9\uC694 \uC8FC\uAE30",rollS:"\uD55C \uBC88 \uC88C\uC6B0\uB85C \uD754\uB4E4\uB9AC\uB294 \uC2DC\uAC04",gm:"\uBA54\uD0C0\uC13C\uD130 \uB192\uC774 GM",disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",draught:"\uD758\uC218",cap:"\uB4A4\uC9D1\uD600\uC694",base:"\uCC98\uC74C",now:"\uC9C0\uAE08",why:"\uC65C \uB2EC\uB77C\uC84C\uB098\uC694",same:"\uCC98\uC74C \uCD08\uC548\uACFC \uAC19\uC544\uC694. \uC7A5\uBE44 \uD0ED\uC5D0\uC11C \uC7A5\uBE44\uB97C, \uC120\uCCB4 \uD0ED\uC5D0\uC11C \uAE38\uC774\xB7\uD3ED\uC744 \uBC14\uAFD4 \uBCF4\uC138\uC694.",wgt:(n,t)=>`${n} ${t>0?"+":""}${tt(t)} t`,kg:n=>`\uBB34\uAC8C\uC911\uC2EC(KG)\uC774 ${tt(Math.abs(n),2)} m ${n>0?"\uB192\uC544\uC84C\uC5B4\uC694. \uB192\uC740 \uACF3\uC758 \uBB34\uAC8C\uAC00 \uB298\uBA74 \uBC30\uAC00 \uB354 \uC798 \uAE30\uC6B8\uC5B4\uC694":"\uB0AE\uC544\uC84C\uC5B4\uC694. \uBC30\uAC00 \uB35C \uAE30\uC6B8\uC5B4\uC694"}.`,bm:n=>`\uD3ED\uACFC \uC120\uD615\uC774 \uBC14\uB00C\uC5B4 \uBCF5\uC6D0 \uC9C0\uB808(KB+BM)\uAC00 ${tt(Math.abs(n),2)} m ${n>0?"\uCEE4\uC84C\uC5B4\uC694. \uD3ED\uC774 \uB113\uC744\uC218\uB85D BM\uC740 \uD3ED\uC758 \uC81C\uACF1\uC5D0 \uBE44\uB840\uD574 \uCEE4\uC838\uC694":"\uC791\uC544\uC84C\uC5B4\uC694"}.`,eng:(n,t)=>`\uAE30\uAD00\uC740 \uCC98\uC74C \uADF8\uB300\uB85C(${tt(t/1e3,1)} MW)\uB77C\uC11C \uBB34\uAC70\uC6CC\uC9C0\uAC70\uB098 \uC800\uD56D\uC774 \uB298\uBA74 \uADF8\uB9CC\uD07C \uB290\uB824\uC838\uC694. \uCD5C\uACE0 \uC18D\uB825 ${n>0?"+":""}${tt(n,1)}\uB178\uD2B8.`,dims:(n,t)=>`\uD06C\uAE30: ${n} \u2192 ${t}`,fixT:"\uD06C\uAE30 \uACE0\uCCD0 \uBCF4\uAE30",fixHint:"\uB204\uB974\uBA74 \uBC14\uB85C \uC801\uC6A9\uB3FC\uC694. \uC606 \uC22B\uC790\uB294 \uC801\uC6A9\uD588\uC744 \uB54C\uC758 \uC608\uC0C1\uC774\uC5D0\uC694.",fixes:{Bp:"\uD3ED +1 m",Bm:"\uD3ED \u22121 m",Lp:"\uAE38\uC774 +5%",Lm:"\uAE38\uC774 \u22125%",Dp:"\uAE4A\uC774 +0.5 m"},prev:(n,t,e)=>`GM ${tt(n,2)} m \xB7 ${tt(t,1)}\uB178\uD2B8 \xB7 \uC120\uD68C ${e==null?"\uB4A4\uC9D1\uD798":tt(e,1)+"\xB0"}`,show:"3D\uC5D0\uC11C \uBCF4\uAE30",showTurn:"\uC120\uD68C\uD574 \uBCF4\uAE30",showWind:"\uC606\uBC14\uB78C \uB9DE\uAE30",showStop:"\uB611\uBC14\uB85C",scope:"\uC120\uD68C \uC9C0\uB984\uC740 \uBCF4\uD1B5 \uAD70\uD568\uCC98\uB7FC \uAE38\uC774\uC758 4.5\uBC30, \uC120\uD68C \uC911 \uC18D\uB825\uC740 80%\uB85C \uC7A1\uC740 \uCCAB \uCD94\uC815\uC774\uC5D0\uC694. \uBC14\uB78C \uAE30\uC6B8\uAE30\uB294 \uC120\uCCB4 \uC606\uBA74\uACFC \uC0C1\uBD80\uAD6C\uC870 \uB113\uC774\uB85C \uAD6C\uD574\uC694. \uB2E8\uB3D9 \uBC30\uC218\uB7C9\uD615 \uC218\uC0C1\uD568\uC5D0 \uB9DE\uB294 \uC2DD\uC774\uC5D0\uC694.",multi:"\uB2E4\uB3D9\uC120\uC740 \uC774 \uC2DD\uC774 \uC798 \uB9DE\uC9C0 \uC54A\uC544 \uCC38\uACE0\uC6A9\uC774\uC5D0\uC694.",big:"\uD56D\uACF5\uBAA8\uD568\xB7\uAC15\uC2B5\uC0C1\uB959\uD568\xB7\uC804\uD568\uC740 \uC2DD\uC744 \uB9DE\uCD98 \uD06C\uAE30\uBCF4\uB2E4 \uCEE4\uC11C \uCC38\uACE0\uC6A9\uC774\uC5D0\uC694.",subT:"\uC7A0\uD56D\uD574 \uBCF4\uBA74",subIntro:"\uC7A0\uC218\uD568\uC740 \uC218\uC0C1\uD568 \uAE30\uC6B8\uAE30 \uC2DD\uC774 \uB9DE\uC9C0 \uC54A\uC544, \uC7A0\uD56D \uC18D\uB825\uACFC \uD0D1\uC7AC \uBB34\uAC8C\uB9CC \uBE44\uAD50\uD574\uC694.",subV:"\uC7A0\uD56D \uCD5C\uACE0 \uC18D\uB825",subP:"\uC7A0\uD56D\uC5D0 \uD544\uC694\uD55C \uCD9C\uB825",subPay:"\uD0D1\uC7AC \uBB34\uAC8C \uBCC0\uD654",subTrim:n=>`\uBCF4\uC870 \uD0F1\uD06C\uB85C \uB9DE\uCD9C \uC218 \uC788\uB294 \uBC94\uC704(\uC57D ${tt(n)} t) \uC548\uC774\uC5D0\uC694.`,subOver:(n,t)=>`\uD0D1\uC7AC \uBB34\uAC8C\uAC00 ${tt(n)} t \uB298\uC5B4 \uBCF4\uC870 \uD0F1\uD06C\uB85C \uB9DE\uCD94\uAE30 \uC5B4\uB824\uC6CC\uC694. \uAC19\uC740 \uC9C0\uB984\uC774\uBA74 \uAE38\uC774\uB97C \uC57D ${tt(t,1)} m \uB298\uB824\uC57C \uADF8\uB9CC\uD07C \uBD80\uB825\uC774 \uC0DD\uACA8\uC694.`,subFix:n=>`\uAE38\uC774 +${tt(n,1)} m`,subNote:"\uBC1C\uC0AC\uAD00 \uD55C \uC140\uC758 \uBB34\uAC8C(\uAD6C\uC870 \uD3EC\uD568 \uC57D 25 t)\uB294 \uACF5\uAC1C \uC790\uB8CC\uAC00 \uC5C6\uC5B4 \uCD94\uC815\uD55C \uAC12\uC774\uC5D0\uC694. \uBC30\uD130\uB9AC \uC6A9\uB7C9\uC774 \uACF5\uAC1C\uB418\uC9C0 \uC54A\uC544 \uC7A0\uD56D \uC2DC\uAC04\uC740 \uACC4\uC0B0\uD558\uC9C0 \uC54A\uC544\uC694."}:{kitT:"Equipment of this type",kitHint:"Each choice changes the weight and the centre of gravity, and shows at once in 3D and in the sailing results.",title:"Out at sea",intro:"Your ship against the draft you started from, in the same sea. Change equipment or size and the reasons show below.",wind:"Beam wind",bfN:n=>`Beaufort ${n}`,vTop:"Top speed",vTopS:"with the original engine",turn:"Heel in a hard turn",turnS:(n,t)=>`at ${tt(n,0)} kn, about ${tt(t)} m across`,windH:"Heel in a beam wind",windS:(n,t)=>`Beaufort ${n}, ${tt(t,1)} m/s`,roll:"Roll period",rollS:"one roll, side to side",gm:"Metacentric height GM",disp:"Full load displacement",draught:"Draught",cap:"capsizes",base:"Start",now:"Now",why:"Why it changed",same:"Same as the draft you started from. Change equipment on the Equipment tab, or length and beam on the Hull tab.",wgt:(n,t)=>`${n} ${t>0?"+":""}${tt(t)} t`,kg:n=>`The centre of gravity (KG) is ${tt(Math.abs(n),2)} m ${n>0?"higher. More weight up high makes the ship heel more":"lower. The ship heels less"}.`,bm:n=>`Beam and hull form changed the righting lever (KB+BM) by ${n>0?"+":"\u2212"}${tt(Math.abs(n),2)} m${n>0?": BM grows with the square of the beam":""}.`,eng:(n,t)=>`The engine stays as it was (${tt(t/1e3,1)} MW), so more weight or drag costs speed: ${n>0?"+":""}${tt(n,1)} kn at the top.`,dims:(n,t)=>`Size: ${n} \u2192 ${t}`,fixT:"Try a size change",fixHint:"A tap applies it. The figures beside it are what to expect.",fixes:{Bp:"Beam +1 m",Bm:"Beam \u22121 m",Lp:"Length +5%",Lm:"Length \u22125%",Dp:"Depth +0.5 m"},prev:(n,t,e)=>`GM ${tt(n,2)} m \xB7 ${tt(t,1)} kn \xB7 turn ${e==null?"capsizes":tt(e,1)+"\xB0"}`,show:"See it in 3D",showTurn:"Hard turn",showWind:"Beam wind",showStop:"Straight",scope:"A first estimate: the turning circle is 4.5 ship lengths across, as for a usual warship, at 80% speed. Wind heel comes from the area of the hull side and superstructure. The formulas suit displacement monohulls.",multi:"For multihulls the formulas fit poorly, so take these as a rough guide.",big:"Carriers, assault ships and battleships are bigger than the formulas were tuned for, so take these as a rough guide.",subT:"Submerged",subIntro:"The surface-ship heel formulas do not suit a submarine, so this compares submerged speed and payload weight only.",subV:"Top speed submerged",subP:"Power needed submerged",subPay:"Payload weight change",subTrim:n=>`Within what the trim tanks can absorb (about ${tt(n)} t).`,subOver:(n,t)=>`The payload is ${tt(n)} t heavier, more than the trim tanks can absorb. At the same diameter about ${tt(t,1)} m more length gives that much buoyancy.`,subFix:n=>`Length +${tt(n,1)} m`,subNote:"The weight of one launcher cell (about 25 t with its structure) is an estimate: there is no public figure. Battery capacity is not public, so submerged endurance is not worked out."},_i={bf:8},We=null,ei=null;function f0(){let n=At("kitBox");if(!n)return;let t=fi(Q),e=t&&t.v.kit;if(!e){n.hidden=!0,n.innerHTML="";return}n.hidden=!1,n.innerHTML=`<h3 class="wb-sub">${ue.kitT}</h3><p class="hint">${ue.kitHint}</p>`+Object.entries(e).map(([i,s])=>{let r=vn(Q,i);return`<div class="wb-qrow"><p class="wb-qh">${Ue(s)}</p><div class="chips">${Object.entries(s.opts).map(([o,a])=>`<button type="button" data-kit="${i}" data-v="${o}" class="${r.id===o?"on":""}">${Ue(a)}</button>`).join("")}</div>${r.kd?`<p class="hint">${be?r.kd:r.ed}</p>`:""}</div>`}).join("")}At("kitBox")&&At("kitBox").addEventListener("click",n=>{let t=n.target.closest("button[data-kit]");t&&(Q.kit=Object.assign({},Q.kit,{[t.dataset.kit]:t.dataset.v}),window.ntTrack&&window.ntTrack("wb_kit_"+t.dataset.v),fn())});function Li(n,t,e,i,s,r,o){let a=e!=null&&i!=null?e-i:null,l=a!=null&&Math.abs(a)>=Math.pow(10,-r)/2,c=l?a>0==o>0?"wb-ok":"wb-bad":"",h=u=>u==null?ue.cap:tt(u,r)+s;return`<div class="stat"><b>${h(e)}</b><span>${n}</span><small>${t}</small><small>${ue.base} ${h(i)}${l?` \xB7 <em class="${c}">${a>0?"+":""}${tt(a,r)}${s}</em>`:""}</small></div>`}function Jr(n){let t=At("sailBox");if(!t)return;let e=t.closest(".wb-pane"),i=e&&e.classList.contains("on");if(!i&&!n){t.dataset.stale="1";return}let s=fi(Q);if(s&&s.v.type==="sub"){t.innerHTML=tM(s);return}let r=ei,o=Bn;if(!r||!o||!We)return;let a=We.s,l=We.r,c=`<h3 class="wb-sub">${ue.title}</h3><p class="hint">${ue.intro}</p>`;c+=`<div class="wb-qrow"><p class="wb-qh">${ue.wind}</p><div class="chips">${[5,8,10,12].map(m=>`<button type="button" data-bf="${m}" class="${_i.bf===m?"on":""}">${ue.bfN(m)}</button>`).join("")}</div></div>`,c+='<div class="grid kpis wb-sail">'+Li(ue.vTop,ue.vTopS,r.vTop,a.vTop,be?"\uB178\uD2B8":" kn",1,1)+Li(ue.turn,ue.turnS(r.vTurnKn,r.TD),r.heelTurn,a.heelTurn,"\xB0",1,-1)+Li(ue.windH,ue.windS(_i.bf,r.Vw),r.heelWind,We.wind&&We.wind.bf===_i.bf?We.wind.h:a.heelWind,"\xB0",1,-1)+Li(ue.roll,ue.rollS,r.roll,a.roll,be?"\uCD08":" s",1,1)+Li(ue.gm,"",o.GM,l.GM," m",2,1)+Li(ue.disp,"",o.disp,l.disp," t",0,-1)+"</div>";let h=[],u=We.d,d=m=>`${tt(m.L)} \xD7 ${tt(m.B,1)} \xD7 ${tt(m.D,1)} m`;(u.L!==Q.L||u.B!==Q.B||u.D!==Q.D)&&h.push(ue.dims(d(u),d(Q))),s&&s.v.kit&&Object.entries(s.v.kit).forEach(([m,g])=>{let y=vn(u,m),C=vn(Q,m);y&&C&&y.id!==C.id&&h.push(`${Ue(g)}: ${Ue(y)} \u2192 ${Ue(C)}`)});let f=m=>(Array.isArray(m)?m:[m]).filter(g=>g&&g!=="none").map(g=>Ue(on[g])).join(", ")||(be?"\uC5C6\uC74C":"none");(!s||s.v.type==="combatant")&&ys.forEach(m=>{let g=(u.eq||{})[m.id],y=(Q.eq||{})[m.id];JSON.stringify(g||(m.multi?[]:"none"))!==JSON.stringify(y||(m.multi?[]:"none"))&&h.push(`${Ue(m)}: ${f(g)} \u2192 ${f(y)}`)}),Dm(l,o).forEach(m=>h.push(ue.wgt(Pt.groups[m.k],m.dw))),Math.abs(o.KG-l.KG)>=.02&&h.push(ue.kg(o.KG-l.KG));let p=m=>m.h.KB+m.h.BM;Math.abs(p(o)-p(l))>=.02&&h.push(ue.bm(p(o)-p(l))),Math.abs(r.vTop-a.vTop)>=.05&&h.push(ue.eng(r.vTop-a.vTop,r.Pref)),c+=`<h3 class="wb-sub">${ue.why}</h3>`+(h.length?`<ul class="wb-why">${h.map(m=>`<li>${m}</li>`).join("")}</ul>`:`<p class="hint">${ue.same}</p>`),c+=`<h3 class="wb-sub">${ue.fixT}</h3><p class="hint">${ue.fixHint}</p><div class="wb-fixes">`;let x={Bp:{B:Q.B+1},Bm:{B:Q.B-1},Lp:{L:Math.round(Q.L*1.05)},Lm:{L:Math.round(Q.L*.95)},Dp:{D:+(Q.D+.5).toFixed(1)}};Object.entries(x).forEach(([m,g])=>{let y="";if(n||i){let C=Object.assign(JSON.parse(JSON.stringify(Q)),g);C.cls&&Nc(C);let b=Ri(Object.assign(C,{_fast:!0})),T={gm:b.GM,v:0,h:null};try{let S=da(C,b,{Pref:r.Pref,bf:_i.bf,top:r.top});T.v=S.vTop,T.h=S.heelTurn}catch{}y=ue.prev(T.gm,T.v,T.h)}c+=`<button type="button" data-fix="${m}"><b>${ue.fixes[m]}</b><small>${y}</small></button>`}),c+="</div>",c+=`<h3 class="wb-sub">${ue.show}</h3><div class="chips"><button type="button" data-show="turn">${ue.showTurn}</button><button type="button" data-show="wind">${ue.showWind}</button><button type="button" data-show="stop">${ue.showStop}</button></div>`,c+=`<p class="hint">${ue.scope}${Q.hull!=="mono"?" "+ue.multi:""}${s&&s.v.type!=="combatant"?" "+ue.big:""}</p>`,t.innerHTML=c,t.dataset.stale="",t._fixes=x}function tM(n){let t=ud,e=We&&We.sub;if(!t||!e)return"";let i=e.P,s=Q.vmax*Math.pow(i/t.P,1/3),r=Fc(Q),o=.015*t.sub,a=r.dw-(t.sub-e.sub),l=a>o,c=eM()/2,h=l?a/(Math.PI*c*c*1.025):0,u=`<h3 class="wb-sub">${ue.subT}</h3><p class="hint">${ue.subIntro}</p><div class="grid kpis wb-sail">`+Li(ue.subV,ue.vTopS,s,We.d.vmax,be?"\uB178\uD2B8":" kn",1,1)+Li(ue.subP,`${tt(Q.vmax)}${be?"\uB178\uD2B8":" kn"}`,t.P,e.P," MW",1,-1)+Li(Te.subm,"",t.sub,e.sub," t",0,1)+Li(ue.subPay,"",r.dw,0," t",0,-1)+"</div>";return u+=`<p class="hint">${l?ue.subOver(a,h):ue.subTrim(o)}</p>`,l&&(u+=`<div class="wb-fixes"><button type="button" data-subfix="${h.toFixed(1)}"><b>${ue.subFix(h)}</b></button></div>`),u+=`<p class="hint">${ue.subNote} ${Te.sub}</p>`,u}var eM=()=>.865*Q.B;At("sailBox")&&At("sailBox").addEventListener("click",n=>{var r,o;let t=n.target.closest("[data-bf]"),e=n.target.closest("[data-fix]"),i=n.target.closest("[data-show]"),s=n.target.closest("[data-subfix]");if(t){if(_i.bf=+t.dataset.bf,Bn&&(ei=da(Q,Bn,{Pref:We.r.Pinst,bf:_i.bf,top:ei.top,st:ad&&ad.st}),!We.wind||We.wind.bf!==_i.bf)){let a=da(We.d,We.r,{Pref:We.r.Pinst,bf:_i.bf,top:ei.top});We.wind={bf:_i.bf,h:a.heelWind}}Jr(!0);return}if(e){Object.assign(Q,At("sailBox")._fixes[e.dataset.fix]),window.ntTrack&&window.ntTrack("wb_fix_"+e.dataset.fix),Es(),fn(),Jr(!0);return}if(s){Q.L=Math.round((Q.L+ +s.dataset.subfix)*10)/10,Es(),fn(),Jr(!0);return}if(i&&de&&ei){let a=i.dataset.show,l=Math.PI/180;a==="turn"?de.sail({heel:((r=ei.heelTurn)!=null?r:30)*l,turn:2*ei.vTurnKn*.5144/ei.TD}):a==="wind"?de.sail({heel:((o=ei.heelWind)!=null?o:30)*l,turn:0}):de.sail({reset:!0}),de.setSpeed&&de.setSpeed(a==="stop"?.5:.8)}});var Ve=be?{q1:"\uC5B4\uB5A4 \uC77C\uC744 \uD558\uB294 \uBC30\uC778\uAC00\uC694?",q2:"\uCD5C\uACE0 \uC18D\uB825",q3:"\uD56D\uC18D \uAC70\uB9AC",q4:"\uB4B7\uAC11\uD310 \uD56D\uACF5\uAE30",sp:["\uBCF4\uD1B5","\uBE60\uB974\uAC8C","\uC544\uC8FC \uBE60\uB974\uAC8C"],rg:["\uAC00\uAE5D\uAC8C","\uBCF4\uD1B5","\uBA40\uB9AC"],kn:"\uB178\uD2B8",nm:"\uD574\uB9AC",air:{none:"\uC5C6\uC74C",uav:"\uBB34\uC778\uAE30",helideck:"\uD5EC\uAE30 \uAC11\uD310",heli:"\uD5EC\uAE30 + \uACA9\uB0A9\uACE0"},run:"\uC54C\uB9DE\uC740 \uD06C\uAE30\uB97C \uCC3E\uB294 \uC911\u2026",ready:"\uCD08\uC548\uC774 \uB098\uC654\uC5B4\uC694",other:"\uB2E4\uB978 \uBE44\uC728\uB85C \uBCF4\uAE30",pass:"\uC774 \uD06C\uAE30\uC5D0\uC11C \uBCF5\uC6D0\uC131\xB7\uAC74\uD604\xB7\uB9C8\uB825\xB7\uAC11\uD310 \uACF5\uAC04\xB7\uD56D\uACF5\uAE30 \uC810\uAC80\uC744 \uBAA8\uB450 \uD1B5\uACFC\uD574\uC694.",floor:n=>`\uC2E4\uC81C \uAC19\uC740 \uC784\uBB34 \uD568\uC815\uC758 \uD06C\uAE30\uC5D0 \uB9DE\uCDB0 ${tt(n)} t \uC774\uC0C1\uC73C\uB85C \uCC3E\uC558\uC5B4\uC694.`,ref:"\uAC19\uC740 \uC784\uBB34\uC758 \uC2E4\uC81C \uD568\uC815",hullNote:{tri:"\uB2E8\uB3D9\uC120\uC73C\uB85C\uB294 220 m \uC548\uC5D0\uC11C \uB9DE\uCD9C \uC218 \uC5C6\uC5B4 \uC0BC\uB3D9\uC120\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uC5B4\uC694.",cat:"\uB2E8\uB3D9\uC120\uACFC \uC0BC\uB3D9\uC120\uC73C\uB85C\uB294 \uB9DE\uCD9C \uC218 \uC5C6\uC5B4 \uC30D\uB3D9\uC120\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uC5B4\uC694."},none:"220 m \uC548\uC5D0\uC11C \uC774 \uC870\uAC74\uC744 \uBAA8\uB450 \uB9DE\uCD94\uB294 \uBC30\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC18D\uB825\uC774\uB098 \uD56D\uC18D \uAC70\uB9AC\uB97C \uD55C \uB2E8\uACC4 \uB0AE\uCDB0 \uBCF4\uC138\uC694.",slower:"\uC18D\uB825 \uD55C \uB2E8\uACC4 \uB0AE\uCD94\uAE30",shorter:"\uD56D\uC18D \uD55C \uB2E8\uACC4 \uC904\uC774\uAE30",next:"3D \uD654\uBA74\uC5D0 \uBC14\uB85C \uB098\uC640\uC694. \uC544\uB798 \uD0ED\uC5D0\uC11C \uD558\uB098\uC529 \uACE0\uCE60 \uC218 \uC788\uC5B4\uC694.",toHull:"\uC120\uCCB4 \uB2E4\uB4EC\uAE30",toEq:"\uBB34\uC7A5 \uBC14\uAFB8\uAE30",toRes:"\uACB0\uACFC \uBCF4\uAE30",facts:(n,t)=>`\uAE38\uC774 ${tt(n.d.L)} m \xB7 \uD3ED ${tt(n.d.B,1)} m \xB7 \uD758\uC218 ${tt(t.h.T,1)} m \xB7 \uB9CC\uC7AC \uBC30\uC218\uB7C9 \uC57D ${tt(t.disp)} t \xB7 \uCD9C\uB825 ${tt(t.Pinst/1e3,1)} MW \xB7 ${n.d.crewless?"\uBB34\uC778":"\uC2B9\uC870\uC6D0 "+tt(t.crew)+"\uBA85"}`,presets:"\uC644\uC131\uB41C \uAE30\uBCF8 \uC124\uACC4\uB85C \uC2DC\uC791\uD558\uAE30"}:{q1:"What is the ship for?",q2:"Top speed",q3:"Range",q4:"Aircraft on the aft deck",sp:["Normal","Fast","Very fast"],rg:["Short","Normal","Long"],kn:"kn",nm:"nm",air:{none:"None",uav:"Drone",helideck:"Helicopter deck",heli:"Helicopter + hangar"},run:"Finding the right size\u2026",ready:"Your draft is ready",other:"Other proportions",pass:"At this size it passes every check: stability, freeboard, power, deck space and aviation.",floor:n=>`To match real ships with this mission it looks for ${tt(n)} t or more.`,ref:"Real ships with this mission",hullNote:{tri:"No monohull up to 220 m meets this, so it is a trimaran.",cat:"No monohull or trimaran meets this, so it is a catamaran."},none:"No ship up to 220 m meets all of this. Try one step less speed or range.",slower:"One step slower",shorter:"One step less range",next:"It is on the 3D view now. Fine-tune it in the tabs below.",toHull:"Refine the hull",toEq:"Change weapons",toRes:"See results",facts:(n,t)=>`${tt(n.d.L)} m long \xB7 ${tt(n.d.B,1)} m beam \xB7 ${tt(t.h.T,1)} m draught \xB7 about ${tt(t.disp)} t full load \xB7 ${tt(t.Pinst/1e3,1)} MW \xB7 ${n.d.crewless?"no crew":tt(t.crew)+" crew"}`,presets:"Or start from a finished design"},Je={mission:null,speed:1,range:1,air:"none"},nd=0,xi=null;function id(){let n=At("quick");if(!n)return;let t=Je.mission&&Xs[Je.mission],e=(s,r,o,a)=>`<button type="button" data-q="${s}" data-v="${r}" class="${a?"on":""}">${o}</button>`,i=`<p class="wb-qh">${Ve.q1}</p><div class="wb-qm">`+Object.entries(Xs).map(([s,r])=>`<button type="button" data-q="mission" data-v="${s}" class="${Je.mission===s?"on":""}"><i>${r.icon}</i><b>${Ue(r)}</b><span>${be?r.kd:r.ed}</span></button>`).join("")+"</div>";t&&(i+=`<div class="wb-qrow"><p class="wb-qh">${Ve.q2}</p><div class="chips">${t.speeds.map((s,r)=>e("speed",r,`${Ve.sp[r]} <small>${s}${be?"":" "}${Ve.kn}</small>`,Je.speed===r)).join("")}</div></div>`,i+=`<div class="wb-qrow"><p class="wb-qh">${Ve.q3}</p><div class="chips">${t.ranges.map((s,r)=>e("range",r,`${Ve.rg[r]} <small>${tt(s)}${be?"":" "}${Ve.nm}</small>`,Je.range===r)).join("")}</div></div>`,t.airs.length>1&&(i+=`<div class="wb-qrow"><p class="wb-qh">${Ve.q4}</p><div class="chips">${t.airs.map(s=>e("air",s,Ve.air[s],Je.air===s)).join("")}</div></div>`),i+='<div id="qOut" class="wb-qout"></div>'),n.innerHTML=i,t&&xi&&dd(xi)}function p0(n){let t={name:Q.name,num:Q.num,paint:Q.paint};Q=JSON.parse(JSON.stringify(n.d)),Object.assign(Q,t),delete Q._fast,delete Q.form,delete Q.lines,Q.off={},Q.hv=2,document.querySelectorAll("#presets button").forEach(e=>e.classList.remove("on")),We=null,Es(),is=!0,fn()}function dd(n){let t=At("qOut");if(!t)return;if(!n.res.length){let s=Xs[Je.mission];t.innerHTML=`<p class="wb-bad">${Ve.none}</p><div class="chips">${Je.speed>0?`<button type="button" data-qfix="speed">${Ve.slower} (${s.speeds[Je.speed-1]}${be?"":" "}${Ve.kn})</button>`:""}${Je.range>0?`<button type="button" data-qfix="range">${Ve.shorter} (${tt(s.ranges[Je.range-1])}${be?"":" "}${Ve.nm})</button>`:""}</div>`;return}let e=n.pick,i=n.res[e];t.innerHTML=`<div class="wb-qres"><b class="wb-qok">\u2713 ${Ve.ready}</b><p class="wb-qfacts">${Ve.facts(i,i.r)}</p><p class="hint">${n.hull!=="mono"?Ve.hullNote[n.hull]+" ":""}${Ve.pass}${n.minT?" "+Ve.floor(n.minT):""}</p>${n.ref?`<p class="hint">${Ve.ref}: ${Ue(n.ref)}</p>`:""}`+(n.res.length>1?`<p class="wb-qh">${Ve.other}</p><div class="chips">${n.res.map((s,r)=>`<button type="button" data-qpick="${r}" class="${r===e?"on":""}">${Pt.sz[s.shape]} <small>${tt(s.d.L)} m \xB7 ${tt(s.r.disp)} t</small></button>`).join("")}</div>`:"")+`<p class="hint">${Ve.next}</p><div class="chips"><button type="button" data-qtab="2">${Ve.toHull}</button><button type="button" data-qtab="4">${Ve.toEq}</button><button type="button" data-qtab="5">${Ve.toRes}</button></div></div>`}async function s0(){let n=At("qOut");if(!n||!Je.mission)return;let t=++nd;xi=null,n.innerHTML=`<p class="hint">${Ve.run}</p><div class="wb-prog"><i id="qBar"></i></div>`;let e=await Pm({mission:Je.mission,speed:Je.speed,range:Je.range,air:Je.air},{name:Q.name,num:Q.num,paint:Q.paint},i=>{let s=At("qBar");s&&t===nd&&(s.style.width=Math.round(i*100)+"%")});t===nd&&(e.pick=Math.max(0,e.res.findIndex(i=>i.shape==="balanced")),xi=e,dd(e),e.res.length&&p0(e.res[e.pick]),window.ntTrack&&window.ntTrack(e.res.length?"wb_quick_draft":"wb_quick_none"))}At("quick")&&(At("quick").addEventListener("click",n=>{let t=n.target.closest("button");if(t){if(t.dataset.q){let e=t.dataset.q,i=t.dataset.v;e==="mission"?(Je.mission=i,Je.speed=1,Je.range=1,Je.air=Xs[i].air):Je[e]=e==="air"?i:+i,xi=null,id(),s0();return}if(t.dataset.qfix){Je[t.dataset.qfix]=Math.max(0,Je[t.dataset.qfix]-1),xi=null,id(),s0();return}if(t.dataset.qpick&&xi){xi.pick=+t.dataset.qpick,dd(xi),p0(xi.res[xi.pick]);return}t.dataset.qtab&&jr(+t.dataset.qtab)}}),id());function ld(n){Jb();let t=At("chal");if(!t)return;let e=Qu();if(!Zn){t.innerHTML=`<p class="hint">${Pt.ch.pick}</p><div class="wb-chlist">`+Object.entries(Zr).map(([l,c])=>{let h=e[l];return`<button type="button" class="wb-chbtn" data-ch="${l}"><b>${Ue(c)}</b><span>${Ue(c.goal)}</span><em>${Pt.ch.best}: ${h?tt(h.score,c.d)+" "+c.unit:Pt.ch.none}</em></button>`}).join("")+"</div>",At("chalBar").hidden=!0;return}let i=zm(Zn,Q,n),s=i.c,r=e[Zn],o=tt(i.score,s.d)+" "+s.unit;t.innerHTML=`<div class="wb-chhead"><b>${Ue(s)}</b><span>${Ue(s.goal)}</span></div><ul class="wb-checklist">`+i.rules.map(l=>`<li class="${l.ok?"ok":"bad"}">${Ue(l.q)}</li>`).join("")+`<li class="${i.checksOk?"ok":"bad"}">${Pt.ch.checks}</li></ul><div class="wb-chscore"><span>${Pt.ch.score}</span><b class="${i.valid?"":"off"}">${o}</b><em>${Pt.ch.best}: ${r?tt(r.score,s.d)+" "+s.unit:Pt.ch.none}</em></div><p class="hint">\u{1F4A1} ${Ue(s.tip)}</p><div class="actions"><button type="button" id="chSave"${i.valid?"":" disabled"}>${Pt.ch.save}</button><button type="button" class="ghost" id="chShare">${Pt.ch.share}</button><button type="button" class="ghost" id="chCard"${i.valid?"":" disabled"}>${Pt.ch.card}</button><button type="button" class="ghost" id="chQuit">${Pt.ch.quit}</button></div><p class="hint" id="chMsg">${i.valid?"":Pt.ch.invalid}</p>`;let a=At("chalBar");a.hidden=!1,a.innerHTML=`<b>${Ue(s)}</b> <span class="${i.valid?"ok":"bad"}">${i.valid?"\u2713":"\u2715"} ${o}</span>`,At("chSave").addEventListener("click",()=>{let l=Gm(Zn,i.score,location.hash,Q.name);l&&ld(n),At("chMsg").textContent=l?"\u{1F3C6} "+Pt.ch.saved:Pt.ch.notBest,window.ntTrack&&window.ntTrack("wb_challenge_save",{challenge:Zn})}),At("chShare").addEventListener("click",()=>{let l=Pt.ch.shareText(Ue(s),o)+" "+location.href;navigator.share?navigator.share({text:l}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText(l),At("chMsg").textContent=Pt.ch.copied}),At("chCard").addEventListener("click",()=>nM(Ue(s),o)),At("chQuit").addEventListener("click",()=>{Zn=null,cd(),ld(n)})}At("chal")&&At("chal").addEventListener("click",n=>{let t=n.target.closest("[data-ch]");if(!t)return;Zn=t.dataset.ch;let e=Zr[Zn],i={name:Q.name,num:Q.num};Q=JSON.parse(JSON.stringify($s[e.start])),Object.assign(Q,i,e.fix||{}),Q.off={},Q.hv=2,Es(),is=!0,fn(),window.ntTrack&&window.ntTrack("wb_challenge_start",{challenge:Zn})});At("chalBar")&&At("chalBar").addEventListener("click",()=>jr(1));function nM(n,t){if(!de)return;let e=new Image;e.onload=()=>{let r=document.createElement("canvas");r.width=1200,r.height=630;let o=r.getContext("2d"),a=Math.max(1200/e.width,630/e.height);o.drawImage(e,(1200-e.width*a)/2,(630-e.height*a)/2,e.width*a,e.height*a);let l=o.createLinearGradient(0,0,0,630);l.addColorStop(0,"rgba(11,37,69,.85)"),l.addColorStop(.45,"rgba(11,37,69,0)"),o.fillStyle=l,o.fillRect(0,0,1200,630),o.fillStyle="#fff",o.font="700 34px system-ui,sans-serif",o.fillText(n,48,70),o.font="800 78px system-ui,sans-serif",o.fillText(t,48,160),o.font="600 28px system-ui,sans-serif",o.fillText(`${Q.name||""} ${Q.num?"\xB7 "+Q.num:""}  ${tt(Bn.disp)} t \xB7 ${tt(Q.L)} m \xB7 ${tt(Q.vmax)} kn`,48,205),o.font="600 24px system-ui,sans-serif",o.fillStyle="rgba(255,255,255,.85)",o.fillText("navaltool.com/warship-builder",48,594);let c=document.createElement("a");c.href=r.toDataURL("image/png"),c.download="warship-challenge.png",c.click()},e.src=de.snapshot(1.5)}function jr(n){document.querySelectorAll(".wb-tabs [data-tab]").forEach(s=>{let r=s.dataset.tab===String(n);s.classList.toggle("on",r),s.setAttribute("aria-selected",r?"true":"false")}),document.querySelectorAll(".wb-pane").forEach(s=>s.classList.toggle("on",s.dataset.pane===String(n))),At("form").hidden=String(n)==="5"||String(n)==="6",String(n)==="6"&&Jr(!0);let t=document.querySelector(".wb-panel");t&&t.scrollHeight>t.clientHeight&&(t.scrollTop=0);let e=document.querySelector(".wb-tabs"),i=document.querySelector(".wb-pane.on");if(e&&i&&getComputedStyle(e).position==="sticky"&&window.innerWidth<=900){let s=i.getBoundingClientRect().top-e.getBoundingClientRect().bottom;(s<0||i.getBoundingClientRect().top>window.innerHeight)&&window.scrollBy(0,s-8)}}document.querySelector(".wb-tabs").addEventListener("click",n=>{let t=n.target.closest("[data-tab]");t&&jr(t.dataset.tab)});At("kpi").addEventListener("click",()=>jr(5));At("badge").addEventListener("click",()=>jr(5));At("kpi").addEventListener("keydown",n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),jr(5))});var th=(n,t)=>{let e=At(n);e&&e.addEventListener("click",t)};document.querySelectorAll("[data-view]").forEach(n=>n.addEventListener("click",()=>de&&de.view(n.dataset.view)));th("photo",()=>{let n=Zs.classList.toggle("photo");At("photo").textContent=n?Pt.photoOn:Pt.photoOff,de&&de.autoRotate(n)});th("png",()=>{if(!de)return;let n=de.snapshot(2),t=document.createElement("a");t.href=n,t.download=(Q.name||"warship").replace(/[^\w\-가-힣]+/g,"_")+".png",t.click(),window.ntTrack&&window.ntTrack("export_png")});th("opts",()=>Zs.classList.toggle("opts"));th("full",()=>{document.fullscreenElement?document.exitFullscreen():Zs.requestFullscreen&&Zs.requestFullscreen()});var sd=At("sun"),rd=At("sea"),od=At("spd"),ga=At("quality"),r0;sd&&sd.addEventListener("input",()=>{clearTimeout(r0),r0=setTimeout(()=>de&&de.setSun(+sd.value),60)});rd&&rd.addEventListener("input",()=>de&&de.setSea(+rd.value));od&&od.addEventListener("input",()=>de&&de.setSpeed(+od.value));ga&&ga.addEventListener("change",()=>de&&de.setQuality(ga.value));var ma=At("share");ma&&ma.addEventListener("click",()=>{let n=ma.textContent;navigator.clipboard&&navigator.clipboard.writeText(location.href),ma.textContent=be?"\uB9C1\uD06C \uBCF5\uC0AC\uB428 \u2713":"Link copied \u2713",setTimeout(()=>ma.textContent=n,1800)});window.matchMedia("(max-width:700px)").matches&&de&&(de.setQuality("low"),ga&&(ga.value="low"));Hb();Es();fn();})();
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
