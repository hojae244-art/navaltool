(()=>{var Al="187",ls={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$d=0,Ah=1,Xd=2;var Rs=1,qd=2,Ar=3,_i=0,pn=1,Tn=2,Cs=0,hs=1,ki=2,Rh=3,Ch=4,Yd=5;var Ps=100,Zd=101,Jd=102,Kd=103,jd=104,Qd=200,tf=201,ef=202,nf=203,Ph=204,Ih=205,sf=206,rf=207,of=208,af=209,lf=210,cf=211,hf=212,uf=213,df=214,Ga=0,Va=1,Wa=2,lr=3,$a=4,Xa=5,qa=6,Ya=7,Lh=0,ff=1,pf=2,vi=0,Dh=1,Nh=2,Fh=3,Oo=4,Uh=5,Oh=6,Bh=7;var kh=300,Is=301,Rr=302,Rl=303,Cl=304,Di=1e3,mi=1001,Za=1002,an=1003,mf=1004;var Bo=1005;var wn=1006,Pl=1007;var zi=1008;var In=1009,zh=1010,Hh=1011,Cr=1012,Il=1013,si=1014,ri=1015,Gn=1016,Ll=1017,Dl=1018,Ls=1020,Gh=35902,Vh=35899,Wh=1021,$h=1022,oi=1023,Ni=1026,Hi=1027,Xh=1028,Nl=1029,us=1030,Fl=1031;var Ul=1033,ko=33776,zo=33777,Ho=33778,Go=33779,Ol=35840,Bl=35841,kl=35842,zl=35843,Hl=36196,Gl=37492,Vl=37496,Wl=37488,$l=37489,Vo=37490,Xl=37491,ql=37808,Yl=37809,Zl=37810,Jl=37811,Kl=37812,jl=37813,Ql=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,lc=36494,cc=36495,hc=36283,uc=36284,Wo=36285,dc=36286;var ro=2300,Ja=2301,ka=2302,mh=2303,gh=2400,xh=2401,_h=2402;var gf=3200;var fc=0,xf=1,ai="",Ze="srgb",oo="srgb-linear",ao="linear",Ie="srgb";var za=7680;var _f=519,vf=512,yf=513,bf=514,qh=515,Mf=516,Sf=517,Yh=518,Zh=519,Jh=35044;var Kh="300 es",qn=2e3,cr=2001;function Qm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function t0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wf(){let n=hr("canvas");return n.style.display="block",n}var rd={},ur=null;function lo(...n){let t="THREE."+n.shift();ur?ur("log",t,...n):console.log(t,...n)}function Ef(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function se(...n){n=Ef(n);let t="THREE."+n.shift();if(ur)ur("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function le(...n){n=Ef(n);let t="THREE."+n.shift();if(ur)ur("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function to(...n){let t=n.join(" ");t in rd||(rd[t]=!0,se(...n))}function Tf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Af={[Ga]:Ga,[Wa]:qa,[$a]:$a,[lr]:Xa,[Va]:Va,[qa]:Wa,[Ya]:Ya,[Xa]:lr},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],od=1234567,eo=Math.PI/180,dr=180/Math.PI;function Gi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function jh(n,t){return(n%t+t)%t}function e0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function n0(n,t,e){return n!==t?(e-n)/(t-n):0}function no(n,t,e){return(1-e)*n+e*t}function i0(n,t,e,i){return no(n,t,1-Math.exp(-e*i))}function s0(n,t=1){return t-Math.abs(jh(n,t*2)-t)}function r0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function o0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function a0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function l0(n,t){return n+Math.random()*(t-n)}function c0(n){return n*(.5-Math.random())}function h0(n){n!==void 0&&(od=n);let t=od+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function u0(n){return n*eo}function d0(n){return n*dr}function f0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function p0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function m0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*h,a*c);break;default:se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tu(n,t){if(t.constructor===Float32Array)return n;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function eu(n,t){if(t.constructor===Float32Array)return n;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ge={DEG2RAD:eo,RAD2DEG:dr,generateUUID:Gi,clamp:de,euclideanModulo:jh,mapLinear:e0,inverseLerp:n0,lerp:no,damp:i0,pingpong:s0,smoothstep:r0,smootherstep:o0,randInt:a0,randFloat:l0,randFloatSpread:c0,seededRandom:h0,degToRad:u0,radToDeg:d0,isPowerOfTwo:f0,ceilPowerOfTwo:p0,floorPowerOfTwo:Qh,setQuaternionFromProperEuler:m0,normalize:eu,denormalize:tu},au=class au{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};au.prototype.isVector2=!0;var wt=au,Bn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let b=Math.acos(g),I=Math.sin(b);m=Math.sin(m*b)/I,a=Math.sin(a*b)/I,l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+x*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+x*a;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lu=class lu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wc.copy(this).projectOnVector(t),this.sub(Wc)}reflect(t){return this.sub(Wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lu.prototype.isVector3=!0;var G=lu,Wc=new G,ad=new Bn,cu=class cu{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],b=s[1],I=s[4],y=s[7],w=s[2],T=s[5],_=s[8];return r[0]=o*x+a*b+l*w,r[3]=o*g+a*I+l*T,r[6]=o*m+a*y+l*_,r[1]=c*x+h*b+u*w,r[4]=c*g+h*I+u*T,r[7]=c*m+h*y+u*_,r[2]=d*x+f*b+p*w,r[5]=d*g+f*I+p*T,r[8]=d*m+f*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return to("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($c.makeScale(t,e)),this}rotate(t){return to("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($c.makeRotation(-t)),this}translate(t,e){return to("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cu.prototype.isMatrix3=!0;var he=cu,$c=new he,ld=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g0(){let n={enabled:!0,workingColorSpace:oo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[oo]:{primaries:t,whitePoint:i,transfer:ao,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),n}var ve=g0();function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vs,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vs===void 0&&(Vs=hr("canvas")),Vs.width=t.width,Vs.height=t.height;let s=Vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Vs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=hr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Li(e[i]/255)*255):e[i]=Li(e[i]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},x0=0,fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xc(s[o].image)):r.push(Xc(s[o]))}else r=Xc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Xc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ka.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var _0=0,qc=new G,yn=class n extends ei{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=mi,s=mi,r=wn,o=zi,a=oi,l=In,c=n.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Gi(),this.name="",this.source=new fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Di:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case Za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Di:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case Za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=kh;yn.DEFAULT_ANISOTROPY=1;var hu=class hu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,y=(f+1)/2,w=(m+1)/2,T=(h+d)/4,_=(u+x)/4,E=(p+g)/4;return I>y&&I>w?I<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(I),s=T/i,r=_/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=E/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=_/r,s=E/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hu.prototype.isVector4=!0;var Be=hu,ja=class extends ei{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},co=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Tl=class Tl{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,p,x,g)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),o=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(v0,t,y0)}lookAt(t,e,i){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Ki.crossVectors(i,Fn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Ki.crossVectors(i,Fn)),Ki.normalize(),da.crossVectors(Fn,Ki),s[0]=Ki.x,s[4]=da.x,s[8]=Fn.x,s[1]=Ki.y,s[5]=da.y,s[9]=Fn.y,s[2]=Ki.z,s[6]=da.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],b=i[3],I=i[7],y=i[11],w=i[15],T=s[0],_=s[4],E=s[8],O=s[12],P=s[1],F=s[5],U=s[9],M=s[13],v=s[2],S=s[6],R=s[10],A=s[14],B=s[3],k=s[7],D=s[11],N=s[15];return r[0]=o*T+a*P+l*v+c*B,r[4]=o*_+a*F+l*S+c*k,r[8]=o*E+a*U+l*R+c*D,r[12]=o*O+a*M+l*A+c*N,r[1]=h*T+u*P+d*v+f*B,r[5]=h*_+u*F+d*S+f*k,r[9]=h*E+u*U+d*R+f*D,r[13]=h*O+u*M+d*A+f*N,r[2]=p*T+x*P+g*v+m*B,r[6]=p*_+x*F+g*S+m*k,r[10]=p*E+x*U+g*R+m*D,r[14]=p*O+x*M+g*A+m*N,r[3]=b*T+I*P+y*v+w*B,r[7]=b*_+I*F+y*S+w*k,r[11]=b*E+I*U+y*R+w*D,r[15]=b*O+I*M+y*A+w*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],b=l*f-c*d,I=a*f-c*u,y=a*d-l*u,w=o*f-c*h,T=o*d-l*h,_=o*u-a*h;return e*(x*b-g*I+m*y)-i*(p*b-g*w+m*T)+s*(p*I-x*w+m*_)-r*(p*y-x*T+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],b=e*a-i*o,I=e*l-s*o,y=e*c-r*o,w=i*l-s*a,T=i*c-r*a,_=s*c-r*l,E=h*x-u*p,O=h*g-d*p,P=h*m-f*p,F=u*g-d*x,U=u*m-f*x,M=d*m-f*g,v=b*M-I*U+y*F+w*P-T*O+_*E;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/v;return t[0]=(a*M-l*U+c*F)*S,t[1]=(s*U-i*M-r*F)*S,t[2]=(x*_-g*T+m*w)*S,t[3]=(d*T-u*_-f*w)*S,t[4]=(l*P-o*M-c*O)*S,t[5]=(e*M-s*P+r*O)*S,t[6]=(g*y-p*_-m*I)*S,t[7]=(h*_-d*y+f*I)*S,t[8]=(o*U-a*P+c*E)*S,t[9]=(i*P-e*U-r*E)*S,t[10]=(p*T-x*y+m*b)*S,t[11]=(u*y-h*T-f*b)*S,t[12]=(a*O-o*F-l*E)*S,t[13]=(e*F-i*O+s*E)*S,t[14]=(x*I-p*w-g*b)*S,t[15]=(h*w-u*I+d*b)*S,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,g=o*u,m=a*u,b=l*c,I=l*h,y=l*u,w=i.x,T=i.y,_=i.z;return s[0]=(1-(x+m))*w,s[1]=(f+y)*w,s[2]=(p-I)*w,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(d+m))*T,s[6]=(g+b)*T,s[7]=0,s[8]=(p+I)*_,s[9]=(g-b)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ws.set(s[0],s[1],s[2]).length(),a=Ws.set(s[4],s[5],s[6]).length(),l=Ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,h=1/a,u=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=qn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===qn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===cr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=qn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===qn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===cr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Tl.prototype.isMatrix4=!0;var Ee=Tl,Ws=new G,jn=new Ee,v0=new G(0,0,0),y0=new G(1,1,1),Ki=new G,da=new G,Fn=new G,hd=new Ee,ud=new Bn,Fi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ud.setFromEuler(this),this.setFromQuaternion(ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},b0=0,dd=new G,$s=new Bn,Ti=new Ee,fa=new G,$r=new G,M0=new G,S0=new Bn,fd=new G(1,0,0),pd=new G(0,1,0),md=new G(0,0,1),gd={type:"added"},w0={type:"removed"},Xs={type:"childadded",child:null},Yc={type:"childremoved",child:null},ln=class n extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new Fi,i=new Bn,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new he}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(fd,t)}rotateY(t){return this.rotateOnAxis(pd,t)}rotateZ(t){return this.rotateOnAxis(md,t)}translateOnAxis(t,e){return dd.copy(t).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fd,t)}translateY(t){return this.translateOnAxis(pd,t)}translateZ(t){return this.translateOnAxis(md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fa.copy(t):fa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt($r,fa,this.up):Ti.lookAt(fa,$r,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Ti),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gd),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(w0),Yc.child=t,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gd),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,M0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,S0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new G(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $t=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},E0={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Zc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ne=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=jh(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Zc(o,r,t+1/3),this.g=Zc(o,r,t),this.b=Zc(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function i(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let i=Rf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return ve.workingToColorSpace(vn.copy(this),t),Math.round(de(vn.r*255,0,255))*65536+Math.round(de(vn.g*255,0,255))*256+Math.round(de(vn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(vn.copy(this),e);let i=vn.r,s=vn.g,r=vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Ze){ve.workingToColorSpace(vn.copy(this),t);let e=vn.r,i=vn.g,s=vn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(pa);let i=no(ji.h,pa.h,e),s=no(ji.s,pa.s,e),r=no(ji.l,pa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new ne;ne.NAMES=Rf;var gr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new G,Ai=new G,Jc=new G,Ri=new G,qs=new G,Ys=new G,xd=new G,Kc=new G,jc=new G,Qc=new G,th=new Be,eh=new Be,nh=new Be,Ii=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qn.subVectors(s,e),Ai.subVectors(i,e),Jc.subVectors(t,e);let o=Qn.dot(Qn),a=Qn.dot(Ai),l=Qn.dot(Jc),c=Ai.dot(Ai),h=Ai.dot(Jc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return th.setScalar(0),eh.setScalar(0),nh.setScalar(0),th.fromBufferAttribute(t,e),eh.fromBufferAttribute(t,i),nh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(th,r.x),o.addScaledVector(eh,r.y),o.addScaledVector(nh,r.z),o}static isFrontFacing(t,e,i,s){return Qn.subVectors(i,e),Ai.subVectors(t,e),Qn.cross(Ai).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Qn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,i),Ys.subVectors(r,i),Kc.subVectors(t,i);let l=qs.dot(Kc),c=Ys.dot(Kc);if(l<=0&&c<=0)return e.copy(i);jc.subVectors(t,s);let h=qs.dot(jc),u=Ys.dot(jc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(qs,o);Qc.subVectors(t,r);let f=qs.dot(Qc),p=Ys.dot(Qc);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Ys,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return xd.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(xd,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(i).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ni=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ma.copy(i.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xr),ga.subVectors(this.max,Xr),Zs.subVectors(t.a,Xr),Js.subVectors(t.b,Xr),Ks.subVectors(t.c,Xr),Qi.subVectors(Js,Zs),ts.subVectors(Ks,Js),vs.subVectors(Zs,Ks);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-vs.z,vs.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,vs.z,0,-vs.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-vs.y,vs.x,0];return!ih(e,Zs,Js,Ks,ga)||(e=[1,0,0,0,1,0,0,0,1],!ih(e,Zs,Js,Ks,ga))?!1:(xa.crossVectors(Qi,ts),e=[xa.x,xa.y,xa.z],ih(e,Zs,Js,Ks,ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new G,new G,new G,new G,new G,new G,new G,new G],ti=new G,ma=new ni,Zs=new G,Js=new G,Ks=new G,Qi=new G,ts=new G,vs=new G,Xr=new G,ga=new G,xa=new G,ys=new G;function ih(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ys.fromArray(n,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=t.dot(ys),c=e.dot(ys),h=i.dot(ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qe=new G,_a=new wt,T0=0,On=class extends ei{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jh,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=t!==void 0?pc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):eu(t,this.array)}};var ho=class extends On{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var uo=class extends On{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends On{constructor(t,e,i){super(new Float32Array(t),e,i)}},A0=new ni,qr=new G,sh=new G,Ss=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):A0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qr.subVectors(t,this.center);let e=qr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(qr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qr.copy(t.center).add(sh)),this.expandByPoint(qr.copy(t.center).sub(sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},R0=0,Xn=new Ee,rh=new ln,js=new G,Un=new ni,Yr=new ni,on=new G,Re=class n extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qm(t)?uo:ho)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new he().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,i){return Xn.makeTranslation(t,e,i),this.applyMatrix4(Xn),this}scale(t,e,i){return Xn.makeScale(t,e,i),this.applyMatrix4(Xn),this}lookAt(t){return rh.lookAt(t),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Un.min,Yr.min),Un.expandByPoint(on),on.addVectors(Un.max,Yr.max),Un.expandByPoint(on)):(Un.expandByPoint(Yr.min),Un.expandByPoint(Yr.max))}Un.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)on.fromBufferAttribute(a,c),l&&(js.fromBufferAttribute(t,c),on.add(js)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new On(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)a[O]=new G,l[O]=new G;let h=new G,u=new G,d=new G,f=new wt,p=new wt,x=new wt,g=new G,m=new G;function b(O,P,F){c[O]=c[P]=c[F]=1,h.fromBufferAttribute(i,O),u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,F),f.fromBufferAttribute(r,O),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,F),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(U),a[O].add(g),a[P].add(g),a[F].add(g),l[O].add(m),l[P].add(m),l[F].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let O=0,P=I.length;O<P;++O){let F=I[O],U=F.start,M=F.count;for(let v=U,S=U+M;v<S;v+=3)b(t.getX(v+0),t.getX(v+1),t.getX(v+2))}let y=new G,w=new G,T=new G,_=new G;function E(O){T.fromBufferAttribute(s,O),_.copy(T);let P=a[O];y.copy(P),y.sub(T.multiplyScalar(T.dot(P))).normalize(),w.crossVectors(_,P);let U=w.dot(l[O])<0?-1:1;o.setXYZW(O,y.x,y.y,y.z,U)}for(let O=0,P=i.count;O<P;++O)c[O]&&E(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new On(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new On(d,h,u)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jh,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_d(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_d(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function _d(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Gi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Sn=new G,xr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?pc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){lo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new On(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){lo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):eu(t,this.data.array)}},oh=new G,C0=new G,P0=new he,dn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=oh.subVectors(i,e).cross(C0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||P0.getNormalMatrix(t),s=this.coplanarPoint(oh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},I0=0,xi=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=hs,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Ih,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=za,this.stencilZFail=za,this.stencilZPass=za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new dn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ws=class extends xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qs,Zr=new G,tr=new G,er=new G,nr=new wt,Jr=new wt,Cf=new Ee,va=new G,Kr=new G,ya=new G,vd=new wt,ah=new wt,yd=new wt,_r=class extends ln{constructor(t=new ws){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fo(e,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new xr(i,3,0,!1)),Qs.setAttribute("uv",new xr(i,2,3,!1))}this.geometry=Qs,this.material=t,this.center=new wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&le('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),Cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-er.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ba(va.set(-.5,-.5,0),er,o,tr,s,r),ba(Kr.set(.5,-.5,0),er,o,tr,s,r),ba(ya.set(.5,.5,0),er,o,tr,s,r),vd.set(0,0),ah.set(1,0),yd.set(1,1);let a=t.ray.intersectTriangle(va,Kr,ya,!1,Zr);if(a===null&&(ba(Kr.set(-.5,.5,0),er,o,tr,s,r),ah.set(0,1),a=t.ray.intersectTriangle(va,ya,Kr,!1,Zr),a===null))return;let l=t.ray.origin.distanceTo(Zr);l<t.near||l>t.far||e.push({distance:l,point:Zr.clone(),uv:Ii.getInterpolation(Zr,va,Kr,ya,vd,ah,yd,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ba(n,t,e,i,s,r){nr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Jr.x=r*nr.x-s*nr.y,Jr.y=s*nr.x+r*nr.y):Jr.copy(nr),n.copy(t),n.x+=Jr.x,n.y+=Jr.y,n.applyMatrix4(Cf)}var Pi=new G,lh=new G,Ma=new G,Sa=new G,ns=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){lh.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),Sa.copy(this.origin).sub(lh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ma),a=Sa.dot(this.direction),l=-Sa.dot(Ma),c=Sa.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lh).addScaledVector(Ma,d),f}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=i.x-o.x,b=i.y-o.y,I=i.z-o.z,y=Math.abs(l),w=Math.abs(c),T=Math.abs(h),_,E,O,P,F,U,M,v,S,R,A,B;if(y>=w&&y>=T?(O=l,U=u,S=p,B=m,l>=0?(_=c,E=h,P=d,F=f,M=x,v=g,R=b,A=I):(_=h,E=c,P=f,F=d,M=g,v=x,R=I,A=b)):w>=T?(O=c,U=d,S=x,B=b,c>=0?(_=h,E=l,P=f,F=u,M=g,v=p,R=I,A=m):(_=l,E=h,P=u,F=f,M=p,v=g,R=m,A=I)):(O=h,U=f,S=g,B=I,h>=0?(_=l,E=c,P=u,F=d,M=p,v=x,R=m,A=b):(_=c,E=l,P=d,F=u,M=x,v=p,R=b,A=m)),O===0)return null;let k=_/O,D=E/O,N=1/O,z=P-k*U,$=F-D*U,V=M-k*S,j=v-D*S,tt=R-k*B,ft=A-D*B,ct=tt*j-ft*V,lt=z*ft-$*tt,Mt=V*$-j*z;if(s){if(ct<0||lt<0||Mt<0)return null}else if((ct<0||lt<0||Mt<0)&&(ct>0||lt>0||Mt>0))return null;let Et=ct+lt+Mt;if(Et===0)return null;let nt=N*(ct*U+lt*S+Mt*B);return(Et>0?nt<0:nt>0)?null:this.at(nt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ui=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bd=new Ee,bs=new ns,wa=new Ss,Md=new G,Ea=new G,Ta=new G,Aa=new G,ch=new G,Ra=new G,Sd=new G,Ca=new G,Me=class extends ln{constructor(t=new Re,e=new Ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ch.fromBufferAttribute(u,t),o?Ra.addScaledVector(ch,h):Ra.addScaledVector(ch.sub(e),h))}e.add(Ra)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(wa.containsPoint(bs.origin)===!1&&(bs.intersectSphere(wa,Md)===null||bs.origin.distanceToSquared(Md)>(t.far-t.near)**2))&&(bd.copy(r).invert(),bs.copy(t.ray).applyMatrix4(bd),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],b=Math.max(g.start,f.start),I=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,w=I;y<w;y+=3){let T=a.getX(y),_=a.getX(y+1),E=a.getX(y+2);s=Pa(this,m,t,i,c,h,u,T,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=a.getX(g),I=a.getX(g+1),y=a.getX(g+2);s=Pa(this,o,t,i,c,h,u,b,I,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],b=Math.max(g.start,f.start),I=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,w=I;y<w;y+=3){let T=y,_=y+1,E=y+2;s=Pa(this,m,t,i,c,h,u,T,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=g,I=g+1,y=g+2;s=Pa(this,o,t,i,c,h,u,b,I,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function L0(n,t,e,i,s,r,o,a){let l;if(t.side===pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===_i,a),l===null)return null;Ca.copy(a),Ca.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:n}}function Pa(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ea),n.getVertexPosition(l,Ta),n.getVertexPosition(c,Aa);let h=L0(n,t,e,i,Ea,Ta,Aa,Sd);if(h){let u=new G;Ii.getBarycoord(Sd,Ea,Ta,Aa,u),s&&(h.uv=Ii.getInterpolatedAttribute(s,a,l,c,u,new wt)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,a,l,c,u,new wt)),o&&(h.normal=Ii.getInterpolatedAttribute(o,a,l,c,u,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};Ii.getNormal(Ea,Ta,Aa,d.normal),h.face=d,h.barycoord=u}return h}var tl=class extends yn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=an,h=an,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ms=new Ss,D0=new wt(.5,.5),Ia=new G,is=class{constructor(t=new dn,e=new dn,i=new dn,s=new dn,r=new dn,o=new dn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],b=r[12],I=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,m-p,w-b).normalize(),s[1].setComponents(c+o,f+h,m+p,w+b).normalize(),s[2].setComponents(c+a,f+u,m+x,w+I).normalize(),s[3].setComponents(c-a,f-u,m-x,w-I).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,m-g,w-y).normalize();else if(s[4].setComponents(c-l,f-d,m-g,w-y).normalize(),e===qn)s[5].setComponents(c+l,f+d,m+g,w+y).normalize();else if(e===cr)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=D0.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wd=new Ee,el=class n{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new is),i[s].setFromProjectionMatrix(wd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new is),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var vr=class extends xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},nl=new G,il=new G,Ed=new Ee,jr=new ns,La=new Ss,hh=new G,Td=new G,sl=class extends ln{constructor(t=new Re,e=new vr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)nl.fromBufferAttribute(e,s-1),il.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=nl.distanceTo(il);t.setAttribute("lineDistance",new ce(i,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(s),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;Ed.copy(s).invert(),jr.copy(t.ray).applyMatrix4(Ed);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),b=h.getX(x+1),I=Da(this,t,jr,l,m,b,x);I&&e.push(I)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=Da(this,t,jr,l,x,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=Da(this,t,jr,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Da(this,t,jr,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Da(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(nl.fromBufferAttribute(a,s),il.fromBufferAttribute(a,r),e.distanceSqToSegment(nl,il,hh,Td)>i)return;hh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(hh);if(!(c<t.near||c>t.far))return{distance:c,point:Td.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ad=new G,Rd=new G,Es=class extends sl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ad.fromBufferAttribute(e,s),Rd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ad.distanceTo(Rd);t.setAttribute("lineDistance",new ce(i,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var po=class extends yn{constructor(t=[],e=Is,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ii=class extends yn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends yn{constructor(t,e,i=si,s,r,o,a=an,l=an,c,h=Ni,u=1){if(h!==Ni&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mo=class extends Oi{constructor(t,e=si,i=Is,s,r,o=an,a=an,l,c=Ni){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},go=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qt=class n extends Re{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function p(x,g,m,b,I,y,w,T,_,E,O){let P=y/_,F=w/E,U=y/2,M=w/2,v=T/2,S=_+1,R=E+1,A=0,B=0,k=new G;for(let D=0;D<R;D++){let N=D*F-M;for(let z=0;z<S;z++){let $=z*P-U;k[x]=$*b,k[g]=N*I,k[m]=v,c.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[m]=T>0?1:-1,h.push(k.x,k.y,k.z),u.push(z/_),u.push(1-D/E),A+=1}}for(let D=0;D<E;D++)for(let N=0;N<_;N++){let z=d+N+S*D,$=d+N+S*(D+1),V=d+(N+1)+S*(D+1),j=d+(N+1)+S*D;l.push(z,$,j),l.push($,V,j),B+=6}a.addGroup(f,B,O),f+=B,d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yr=class n extends Re{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new G,h=new wt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ss=class n extends Re{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=i/2,m=0;b(),o===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function b(){let y=new G,w=new G,T=0,_=(e-t)/i;for(let E=0;E<=r;E++){let O=[],P=E/r,F=P*(e-t)+t;for(let U=0;U<=s;U++){let M=U/s,v=M*l+a,S=Math.sin(v),R=Math.cos(v);w.x=F*S,w.y=-P*i+g,w.z=F*R,u.push(w.x,w.y,w.z),y.set(S,_,R).normalize(),d.push(y.x,y.y,y.z),f.push(M,1-P),O.push(p++)}x.push(O)}for(let E=0;E<s;E++)for(let O=0;O<r;O++){let P=x[O][E],F=x[O+1][E],U=x[O+1][E+1],M=x[O][E+1];(t>0||O!==0)&&(h.push(P,F,M),T+=3),(e>0||O!==r-1)&&(h.push(F,U,M),T+=3)}c.addGroup(m,T,0),m+=T}function I(y){let w=p,T=new wt,_=new G,E=0,O=y===!0?t:e,P=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*P,0),d.push(0,P,0),f.push(.5,.5),p++;let F=p;for(let U=0;U<=s;U++){let v=U/s*l+a,S=Math.cos(v),R=Math.sin(v);_.x=O*R,_.y=g*P,_.z=O*S,u.push(_.x,_.y,_.z),d.push(0,P,0),T.x=S*.5+.5,T.y=R*.5*P+.5,f.push(T.x,T.y),p++}for(let U=0;U<s;U++){let M=w+U,v=F+U;y===!0?h.push(v,v+1,M):h.push(v+1,v,M),E+=3}c.addGroup(m,E,y===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xo=class n extends ss{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new wt:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new G,s=[],r=[],o=[],a=new G,l=new Ee;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(de(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},br=class extends kn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new wt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rl=class extends br{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Cd=new G,Pd=new G,uh=new nu,dh=new nu,fh=new nu,ol=class extends kn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new G){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Pd.subVectors(s[0],s[1]).add(s[0]),c=Pd);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Cd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Cd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),uh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),dh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),fh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(uh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),dh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),fh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(uh.calc(l),dh.calc(l),fh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Id(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function N0(n,t){let e=1-n;return e*e*t}function F0(n,t){return 2*(1-n)*n*t}function U0(n,t){return n*n*t}function io(n,t,e,i){return N0(n,t)+F0(n,e)+U0(n,i)}function O0(n,t){let e=1-n;return e*e*e*t}function B0(n,t){let e=1-n;return 3*e*e*n*t}function k0(n,t){return 3*(1-n)*n*n*t}function z0(n,t){return n*n*n*t}function so(n,t,e,i,s){return O0(n,t)+B0(n,e)+k0(n,i)+z0(n,s)}var _o=class extends kn{constructor(t=new wt,e=new wt,i=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new wt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(so(t,s.x,r.x,o.x,a.x),so(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},al=class extends kn{constructor(t=new G,e=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(so(t,s.x,r.x,o.x,a.x),so(t,s.y,r.y,o.y,a.y),so(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vo=class extends kn{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends kn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends kn{constructor(t=new wt,e=new wt,i=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new wt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(io(t,s.x,r.x,o.x),io(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends kn{constructor(t=new G,e=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(io(t,s.x,r.x,o.x),io(t,s.y,r.y,o.y),io(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Id(a,l.x,c.x,h.x,u.x),Id(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},vh=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:ol,CubicBezierCurve:_o,CubicBezierCurve3:al,EllipseCurve:br,LineCurve:vo,LineCurve3:ll,QuadraticBezierCurve:yo,QuadraticBezierCurve3:cl,SplineCurve:bo}),hl=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new vh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Mo=class extends hl{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new vo(this.currentPoint.clone(),new wt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new yo(this.currentPoint.clone(),new wt(t,e),new wt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new _o(this.currentPoint.clone(),new wt(t,e),new wt(i,s),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new bo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new br(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Bi=class extends Mo{constructor(t){super(t),this.uuid=Gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Mo().fromJSON(s))}return this}};function H0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Pf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=X0(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=n[d],p=n[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return So(r,o,e,a,l,c,0),o}function Pf(n,t,e,i,s){let r;if(s===ig(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Ld(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Ld(o/i|0,n[o],n[o+1],r);return r&&Mr(r,r.next)&&(Eo(r),r=r.next),r}function Ts(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Mr(e,e.next)||Xe(e.prev,e,e.next)===0)){if(Eo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function So(n,t,e,i,s,r,o){if(!n)return;!o&&r&&K0(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?V0(n,i,s,r):G0(n)){t.push(l.i,n.i,c.i),Eo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=W0(Ts(n),t),So(n,t,e,i,s,r,2)):o===2&&$0(n,t,e,i,s,r):So(Ts(n),t,e,i,s,r,1);break}}}function G0(n){let t=n.prev,e=n,i=n.next;if(Xe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Qr(s,a,r,l,o,c,p.x,p.y)&&Xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function V0(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Xe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),g=Math.max(h,u,d),m=yh(f,p,t,e,i),b=yh(x,g,t,e,i),I=n.prevZ,y=n.nextZ;for(;I&&I.z>=m&&y&&y.z<=b;){if(I.x>=f&&I.x<=x&&I.y>=p&&I.y<=g&&I!==s&&I!==o&&Qr(a,h,l,u,c,d,I.x,I.y)&&Xe(I.prev,I,I.next)>=0||(I=I.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Qr(a,h,l,u,c,d,y.x,y.y)&&Xe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;I&&I.z>=m;){if(I.x>=f&&I.x<=x&&I.y>=p&&I.y<=g&&I!==s&&I!==o&&Qr(a,h,l,u,c,d,I.x,I.y)&&Xe(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Qr(a,h,l,u,c,d,y.x,y.y)&&Xe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function W0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Mr(i,s)&&Lf(i,e,e.next,s)&&wo(i,s)&&wo(s,i)&&(t.push(i.i,e.i,s.i),Eo(e),Eo(e.next),e=n=s),e=e.next}while(e!==n);return Ts(e)}function $0(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tg(o,a)){let l=Df(o,a);o=Ts(o,o.next),l=Ts(l,l.next),So(o,t,e,i,s,r,0),So(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function X0(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Pf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Q0(c))}s.sort(q0);for(let r=0;r<s.length;r++)e=Y0(s[r],e);return e}function q0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Y0(n,t){let e=Z0(n,t);if(!e)return t;let i=Df(e,n);return Ts(i,i.next),Ts(e,e.next)}function Z0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Mr(n,e))return e;do{if(Mr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&If(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);wo(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&J0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function J0(n,t){return Xe(n.prev,n,t.prev)<0&&Xe(t.next,n,n.next)<0}function K0(n,t,e,i){let s=n;do s.z===0&&(s.z=yh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,j0(s)}function j0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function yh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Q0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function If(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Qr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&If(n,t,e,i,s,r,o,a)}function tg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!eg(n,t)&&(wo(n,t)&&wo(t,n)&&ng(n,t)&&(Xe(n.prev,n,t.prev)||Xe(n,t.prev,t))||Mr(n,t)&&Xe(n.prev,n,n.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Mr(n,t){return n.x===t.x&&n.y===t.y}function Lf(n,t,e,i){let s=Fa(Xe(n,t,e)),r=Fa(Xe(n,t,i)),o=Fa(Xe(e,i,n)),a=Fa(Xe(e,i,t));return!!(s!==r&&o!==a||s===0&&Na(n,e,t)||r===0&&Na(n,i,t)||o===0&&Na(e,n,i)||a===0&&Na(e,t,i))}function Na(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Fa(n){return n>0?1:n<0?-1:0}function eg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Lf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function wo(n,t){return Xe(n.prev,n,n.next)<0?Xe(n,t,n.next)>=0&&Xe(n,n.prev,t)>=0:Xe(n,t,n.prev)<0||Xe(n,n.next,t)<0}function ng(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Df(n,t){let e=bh(n.i,n.x,n.y),i=bh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ld(n,t,e,i){let s=bh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Eo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ig(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Mh=class{static triangulate(t,e,i=2){return H0(t,e,i)}},gi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Dd(t),Nd(i,t);let o=t.length;e.forEach(Dd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Nd(i,e[l]);let a=Mh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Dd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Nd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var As=class n extends Re{constructor(t=new Bi([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:sg,I,y=!1,w,T,_,E;if(m){I=m.getSpacedPoints(h),y=!0,d=!1;let J=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,J),T=new G,_=new G,E=new G}d||(g=0,f=0,p=0,x=0);let O=a.extractPoints(c),P=O.shape,F=O.holes;if(!gi.isClockWise(P)){P=P.reverse();for(let J=0,gt=F.length;J<gt;J++){let ht=F[J];gi.isClockWise(ht)&&(F[J]=ht.reverse())}}function M(J){let ht=10000000000000001e-36,Ct=J[0];for(let vt=1;vt<=J.length;vt++){let Ot=vt%J.length,Gt=J[Ot],Yt=Gt.x-Ct.x,Wt=Gt.y-Ct.y,oe=Yt*Yt+Wt*Wt,Z=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Ct.x),Math.abs(Ct.y)),ye=ht*Z*Z;if(oe<=ye){J.splice(Ot,1),vt--;continue}Ct=Gt}}M(P),F.forEach(M);let v=F.length,S=P;for(let J=0;J<v;J++){let gt=F[J];P=P.concat(gt)}function R(J,gt,ht){return gt||le("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(gt,ht)}let A=P.length;function B(J,gt,ht){let Ct,vt,Ot,Gt=J.x-gt.x,Yt=J.y-gt.y,Wt=ht.x-J.x,oe=ht.y-J.y,Z=Gt*Gt+Yt*Yt,ye=Gt*oe-Yt*Wt;if(Math.abs(ye)>Number.EPSILON){let ae=Math.sqrt(Z),we=Math.sqrt(Wt*Wt+oe*oe),Lt=gt.x-Yt/ae,De=gt.y+Gt/ae,te=ht.x-oe/we,ee=ht.y+Wt/we,H=((te-Lt)*oe-(ee-De)*Wt)/(Gt*oe-Yt*Wt);Ct=Lt+Gt*H-J.x,vt=De+Yt*H-J.y;let C=Ct*Ct+vt*vt;if(C<=2)return new wt(Ct,vt);Ot=Math.sqrt(C/2)}else{let ae=!1;Gt>Number.EPSILON?Wt>Number.EPSILON&&(ae=!0):Gt<-Number.EPSILON?Wt<-Number.EPSILON&&(ae=!0):Math.sign(Yt)===Math.sign(oe)&&(ae=!0),ae?(Ct=-Yt,vt=Gt,Ot=Math.sqrt(Z)):(Ct=Gt,vt=Yt,Ot=Math.sqrt(Z/2))}return new wt(Ct/Ot,vt/Ot)}let k=[];for(let J=0,gt=S.length,ht=gt-1,Ct=J+1;J<gt;J++,ht++,Ct++)ht===gt&&(ht=0),Ct===gt&&(Ct=0),k[J]=B(S[J],S[ht],S[Ct]);let D=[],N,z=k.concat();for(let J=0,gt=v;J<gt;J++){let ht=F[J];N=[];for(let Ct=0,vt=ht.length,Ot=vt-1,Gt=Ct+1;Ct<vt;Ct++,Ot++,Gt++)Ot===vt&&(Ot=0),Gt===vt&&(Gt=0),N[Ct]=B(ht[Ct],ht[Ot],ht[Gt]);D.push(N),z=z.concat(N)}let $;if(g===0)$=gi.triangulateShape(S,F);else{let J=[],gt=[];for(let ht=0;ht<g;ht++){let Ct=ht/g,vt=f*Math.cos(Ct*Math.PI/2),Ot=p*Math.sin(Ct*Math.PI/2)+x;for(let Gt=0,Yt=S.length;Gt<Yt;Gt++){let Wt=R(S[Gt],k[Gt],Ot);lt(Wt.x,Wt.y,-vt),Ct===0&&J.push(Wt)}for(let Gt=0,Yt=v;Gt<Yt;Gt++){let Wt=F[Gt];N=D[Gt];let oe=[];for(let Z=0,ye=Wt.length;Z<ye;Z++){let ae=R(Wt[Z],N[Z],Ot);lt(ae.x,ae.y,-vt),Ct===0&&oe.push(ae)}Ct===0&&gt.push(oe)}}$=gi.triangulateShape(J,gt)}let V=$.length,j=p+x;for(let J=0;J<A;J++){let gt=d?R(P[J],z[J],j):P[J];y?(_.copy(w.normals[0]).multiplyScalar(gt.x),T.copy(w.binormals[0]).multiplyScalar(gt.y),E.copy(I[0]).add(_).add(T),lt(E.x,E.y,E.z)):lt(gt.x,gt.y,0)}for(let J=1;J<=h;J++)for(let gt=0;gt<A;gt++){let ht=d?R(P[gt],z[gt],j):P[gt];y?(_.copy(w.normals[J]).multiplyScalar(ht.x),T.copy(w.binormals[J]).multiplyScalar(ht.y),E.copy(I[J]).add(_).add(T),lt(E.x,E.y,E.z)):lt(ht.x,ht.y,u/h*J)}for(let J=g-1;J>=0;J--){let gt=J/g,ht=f*Math.cos(gt*Math.PI/2),Ct=p*Math.sin(gt*Math.PI/2)+x;for(let vt=0,Ot=S.length;vt<Ot;vt++){let Gt=R(S[vt],k[vt],Ct);lt(Gt.x,Gt.y,u+ht)}for(let vt=0,Ot=F.length;vt<Ot;vt++){let Gt=F[vt];N=D[vt];for(let Yt=0,Wt=Gt.length;Yt<Wt;Yt++){let oe=R(Gt[Yt],N[Yt],Ct);y?lt(oe.x,oe.y+I[h-1].y,I[h-1].x+ht):lt(oe.x,oe.y,u+ht)}}}tt(),ft();function tt(){let J=s.length/3;if(d){let gt=0,ht=A*gt;for(let Ct=0;Ct<V;Ct++){let vt=$[Ct];Mt(vt[2]+ht,vt[1]+ht,vt[0]+ht)}gt=h+g*2,ht=A*gt;for(let Ct=0;Ct<V;Ct++){let vt=$[Ct];Mt(vt[0]+ht,vt[1]+ht,vt[2]+ht)}}else{for(let gt=0;gt<V;gt++){let ht=$[gt];Mt(ht[2],ht[1],ht[0])}for(let gt=0;gt<V;gt++){let ht=$[gt];Mt(ht[0]+A*h,ht[1]+A*h,ht[2]+A*h)}}i.addGroup(J,s.length/3-J,0)}function ft(){let J=s.length/3,gt=0;ct(S,gt),gt+=S.length;for(let ht=0,Ct=F.length;ht<Ct;ht++){let vt=F[ht];ct(vt,gt),gt+=vt.length}i.addGroup(J,s.length/3-J,1)}function ct(J,gt){let ht=J.length;for(;--ht>=0;){let Ct=ht,vt=ht-1;vt<0&&(vt=J.length-1);for(let Ot=0,Gt=h+g*2;Ot<Gt;Ot++){let Yt=A*Ot,Wt=A*(Ot+1),oe=gt+Ct+Yt,Z=gt+vt+Yt,ye=gt+vt+Wt,ae=gt+Ct+Wt;Et(oe,Z,ye,ae)}}}function lt(J,gt,ht){l.push(J),l.push(gt),l.push(ht)}function Mt(J,gt,ht){nt(J),nt(gt),nt(ht);let Ct=s.length/3,vt=b.generateTopUV(i,s,Ct-3,Ct-2,Ct-1);Q(vt[0]),Q(vt[1]),Q(vt[2])}function Et(J,gt,ht,Ct){nt(J),nt(gt),nt(Ct),nt(gt),nt(ht),nt(Ct);let vt=s.length/3,Ot=b.generateSideWallUV(i,s,vt-6,vt-3,vt-2,vt-1);Q(Ot[0]),Q(Ot[1]),Q(Ot[3]),Q(Ot[1]),Q(Ot[2]),Q(Ot[3])}function nt(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Q(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return rg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vh[s.type]().fromJSON(s)),new n(i,t.options)}},sg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new wt(r,o),new wt(a,l),new wt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new wt(o,1-l),new wt(c,1-u),new wt(d,1-p),new wt(x,1-m)]:[new wt(a,1-l),new wt(h,1-u),new wt(f,1-p),new wt(g,1-m)]}};function rg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var To=class n extends Re{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new G,d=new wt,f=new G,p=new G,x=new G,g=0,m=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let b=0;b<=e;b++){let I=i+b*h*s,y=Math.sin(I),w=Math.cos(I);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*y,u.y=t[T].y,u.z=t[T].x*w,o.push(u.x,u.y,u.z),d.x=b/e,d.y=T/(t.length-1),a.push(d.x,d.y);let _=l[3*T+0]*y,E=l[3*T+1],O=l[3*T+0]*w;c.push(_,E,O)}}for(let b=0;b<e;b++)for(let I=0;I<t.length-1;I++){let y=I+b*t.length,w=y,T=y+t.length,_=y+t.length+1,E=y+1;r.push(w,T,E),r.push(_,E,T)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Se=class n extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let b=m*d-o;for(let I=0;I<c;I++){let y=I*u-r;p.push(y,-b,0),x.push(0,0,1),g.push(I/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let I=b+c*m,y=b+c*(m+1),w=b+1+c*(m+1),T=b+1+c*m;f.push(I,y,T),f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ao=class n extends Re{constructor(t=new Bi([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(r,3)),this.setAttribute("uv",new ce(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;gi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];gi.isClockWise(b)===!0&&(p[g]=b.reverse())}let x=gi.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];f=f.concat(b)}for(let g=0,m=f.length;g<m;g++){let b=f[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,m=x.length;g<m;g++){let b=x[g],I=b[0]+u,y=b[1]+u,w=b[2]+u;i.push(I,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return og(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function og(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var zn=class n extends Re{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new G,d=new G,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let b=[],I=m/i,y=o+I*a,w=t*Math.cos(y),T=Math.sqrt(t*t-w*w),_=0;m===0&&o===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let O=E/e,P=s+O*r;u.x=-T*Math.cos(P),u.y=w,u.z=T*Math.sin(P),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(O+_,1-I),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){let I=h[m][b+1],y=h[m][b],w=h[m+1][b],T=h[m+1][b+1];(m!==0||o>0)&&f.push(I,y,T),(m!==i-1||l<Math.PI)&&f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ds(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Fd(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Fd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function bn(n){let t={};for(let e=0;e<n.length;e++){let i=Ds(n[e]);for(let s in i)t[s]=i[s]}return t}function Fd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ag(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function iu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Ns={clone:Ds,merge:bn},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ne().setHex(s.value);break;case"v2":this.uniforms[i].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new he().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ee().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ul=class extends Pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tn=class extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dl=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fl=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ir(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ua(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var rs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends rs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xh:r=t,a=2*e-i;break;case _h:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xh:o=t,l=2*i-e;break;case _h:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,I=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+b*o[c+w]+I*o[l+w]+y*o[u+w];return r}},ml=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},gl=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xl=class extends rs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],m=f*d+p*2,b=u[m],I=u[m+1],y=t*d+p*2,w=h[y],T=h[y+1],_=ug(i,e,b,w,s);r[p]=Nf(_,x,I,T,g)}return r}};function Nf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function hg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ug(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Nf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=hg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Hn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ir(e,this.TimeBufferType),this.values=ir(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ir(t.times,Array),values:ir(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ua(t.settings)&&(i.settings={inTangents:ir(t.settings.inTangents,Array),outTangents:ir(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ro:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case mh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return se("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ua(this.settings)&&(Ud(this.settings.inTangents,t),Ud(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ua(this.settings)&&(Od(this.settings.inTangents,t),Od(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){le("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){le("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&t0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){le("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ud(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Od(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Ja;var os=class extends Hn{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=ro;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}};_l.prototype.ValueTypeName="color";var vl=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}};vl.prototype.ValueTypeName="number";var yl=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ro=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Hn{constructor(t,e,i){super(t,e,i)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ro;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Hn{constructor(t,e,i,s){super(t,e,i,s)}};bl.prototype.ValueTypeName="vector";var Ha={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Bd(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Bd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Bd(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ml=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new Ml,Sr=class{constructor(t){this.manager=t!==void 0?t:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=new WeakMap,Sl=class extends Sr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ha.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=sr.get(o);u===void 0&&(u=[],sr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=hr("img");function l(){h(),e&&e(this);let u=sr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}sr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ha.remove(`image:${t}`);let d=sr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}sr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ha.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Co=class extends Sr{constructor(t){super(t)}load(t,e,i,s){let r=new yn,o=new Sl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Po=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Io=class extends Po{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ph=new Ee,kd=new G,zd=new G,wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(kd),zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ph,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===cr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(ph)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oa=new G,Ba=new Bn,pi=new G,Lo=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oa,Ba,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Oa,Ba,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},es=new G,Hd=new wt,Gd=new wt,fn=class extends Lo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,Hd,Gd),e.subVectors(Gd,Hd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(eo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Do=class extends Lo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sh=class extends wl{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Sh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var rr=-90,or=1,Er=class extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(rr,or,t,e);s.layers=this.layers,this.add(s);let r=new fn(rr,or,t,e);r.layers=this.layers,this.add(r);let o=new fn(rr,or,t,e);o.layers=this.layers,this.add(o);let a=new fn(rr,or,t,e);a.layers=this.layers,this.add(a);let l=new fn(rr,or,t,e);l.layers=this.layers,this.add(l);let c=new fn(rr,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},El=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},No=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=dg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function dg(){this._document.hidden===!1&&this.reset()}var su="\\[\\]\\.:\\/",fg=new RegExp("["+su+"]","g"),ru="[^"+su+"]",pg="[^"+su.replace("\\.","")+"]",mg=/((?:WC+[\/:])*)/.source.replace("WC",ru),gg=/(WCOD+)?/.source.replace("WCOD",pg),xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),_g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),vg=new RegExp("^"+mg+gg+xg+_g+"$"),yg=["material","materials","bones","map"],wh=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(t){let e=vg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);yg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;le("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=wh;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ub=new Float32Array(1);var Vd=new Ee,Fo=class{constructor(t,e,i=0,s=1/0){this.ray=new ns(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):le("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(t,e=!0,i=[]){return Eh(t,this,i,e),i.sort(Wd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Eh(t[s],this,i,e);return i.sort(Wd),i}};function Wd(n,t){return n.distance-t.distance}function Eh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Eh(r[o],t,e,!0)}}var Tr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=de(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(de(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var uu=class uu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};uu.prototype.isMatrix2=!0;var Th=uu;var Uo=class extends ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ou(n,t,e,i){let s=bg(i);switch(e){case Wh:return n*t;case Xh:return n*t/s.components*s.byteLength;case Nl:return n*t/s.components*s.byteLength;case us:return n*t*2/s.components*s.byteLength;case Fl:return n*t*2/s.components*s.byteLength;case $h:return n*t*3/s.components*s.byteLength;case oi:return n*t*4/s.components*s.byteLength;case Ul:return n*t*4/s.components*s.byteLength;case ko:case zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:case zl:return Math.max(n,16)*Math.max(t,8)/4;case Ol:case kl:return Math.max(n,8)*Math.max(t,8)/2;case Hl:case Gl:case Wl:case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vl:case Vo:case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ac:case lc:case cc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case hc:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wo:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bg(n){switch(n){case In:case zh:return{byteLength:1,components:1};case Cr:case Hh:case Gn:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case si:case Il:case ri:return{byteLength:4,components:1};case Gh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Al}}));typeof window!="undefined"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Al);function ip(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Tg(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fg=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,Kg=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fx=`#ifdef USE_GRADIENTMAP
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
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_x=`#ifdef USE_ENVMAP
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
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sx=`PhysicalMaterial material;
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
#endif`,wx=`uniform sampler2D dfgLUT;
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
}`,Ex=`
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ux=`#if defined( USE_POINTS_UV )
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
#endif`,Ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`#ifdef USE_MORPHTARGETS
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
#endif`,Vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u_=`float getShadowMask() {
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
}`,d_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,p_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,__=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform float backgroundBlurriness;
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
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`#include <common>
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
}`,D_=`#if DEPTH_PACKING == 3200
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
}`,N_=`#define DISTANCE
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
}`,F_=`#define DISTANCE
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`uniform float scale;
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
}`,k_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`#define LAMBERT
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
}`,V_=`#define LAMBERT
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
}`,W_=`#define MATCAP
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
}`,$_=`#define MATCAP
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
}`,X_=`#define NORMAL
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
}`,q_=`#define NORMAL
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
}`,Y_=`#define PHONG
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
}`,Z_=`#define PHONG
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
}`,J_=`#define STANDARD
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
}`,K_=`#define STANDARD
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
}`,j_=`#define TOON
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
}`,Q_=`#define TOON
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
}`,tv=`uniform float size;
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
}`,ev=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Ag,alphahash_pars_fragment:Rg,alphamap_fragment:Cg,alphamap_pars_fragment:Pg,alphatest_fragment:Ig,alphatest_pars_fragment:Lg,aomap_fragment:Dg,aomap_pars_fragment:Ng,batching_pars_vertex:Fg,batching_vertex:Ug,begin_vertex:Og,beginnormal_vertex:Bg,bsdfs:kg,iridescence_fragment:zg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Gg,clipping_planes_pars_fragment:Vg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:$g,color_fragment:Xg,color_pars_fragment:qg,color_pars_vertex:Yg,color_vertex:Zg,common:Jg,defaultnormal_vertex:Kg,displacementmap_pars_vertex:jg,displacementmap_vertex:Qg,emissivemap_fragment:tx,emissivemap_pars_fragment:ex,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:sx,envmap_common_pars_fragment:rx,envmap_pars_fragment:ox,envmap_pars_vertex:ax,envmap_physical_pars_fragment:_x,envmap_vertex:lx,fog_vertex:cx,fog_pars_vertex:hx,fog_fragment:ux,fog_pars_fragment:dx,gradientmap_pars_fragment:fx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:xx,lights_toon_fragment:vx,lights_toon_pars_fragment:yx,lights_phong_fragment:bx,lights_phong_pars_fragment:Mx,lights_physical_fragment:Sx,lights_physical_pars_fragment:wx,lights_fragment_begin:Ex,lights_fragment_maps:Tx,lights_fragment_end:Ax,lightprobes_pars_fragment:Rx,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Px,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Lx,map_fragment:Dx,map_pars_fragment:Nx,map_particle_fragment:Fx,map_particle_pars_fragment:Ux,metalnessmap_fragment:Ox,metalnessmap_pars_fragment:Bx,morphinstance_vertex:kx,morphcolor_vertex:zx,morphnormal_vertex:Hx,morphtarget_pars_vertex:Gx,morphtarget_vertex:Vx,normal_fragment_begin:Wx,normal_fragment_maps:$x,normal_pars_fragment:Xx,normal_pars_vertex:qx,normal_vertex:Yx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:Kx,clearcoat_pars_fragment:jx,iridescence_pars_fragment:Qx,opaque_fragment:t_,packing:e_,premultiplied_alpha_fragment:n_,project_vertex:i_,dithering_fragment:s_,dithering_pars_fragment:r_,roughnessmap_fragment:o_,roughnessmap_pars_fragment:a_,shadowmap_pars_fragment:l_,shadowmap_pars_vertex:c_,shadowmap_vertex:h_,shadowmask_pars_fragment:u_,skinbase_vertex:d_,skinning_pars_vertex:f_,skinning_vertex:p_,skinnormal_vertex:m_,specularmap_fragment:g_,specularmap_pars_fragment:x_,tonemapping_fragment:__,tonemapping_pars_fragment:v_,transmission_fragment:y_,transmission_pars_fragment:b_,uv_pars_fragment:M_,uv_pars_vertex:S_,uv_vertex:w_,worldpos_vertex:E_,background_vert:T_,background_frag:A_,backgroundCube_vert:R_,backgroundCube_frag:C_,cube_vert:P_,cube_frag:I_,depth_vert:L_,depth_frag:D_,distance_vert:N_,distance_frag:F_,equirect_vert:U_,equirect_frag:O_,linedashed_vert:B_,linedashed_frag:k_,meshbasic_vert:z_,meshbasic_frag:H_,meshlambert_vert:G_,meshlambert_frag:V_,meshmatcap_vert:W_,meshmatcap_frag:$_,meshnormal_vert:X_,meshnormal_frag:q_,meshphong_vert:Y_,meshphong_frag:Z_,meshphysical_vert:J_,meshphysical_frag:K_,meshtoon_vert:j_,meshtoon_frag:Q_,points_vert:tv,points_frag:ev,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},zt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},bi={basic:{uniforms:bn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:bn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:bn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:bn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:bn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new ne(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:bn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:bn([zt.points,zt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:bn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:bn([zt.common,zt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:bn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:bn([zt.sprite,zt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:bn([zt.common,zt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:bn([zt.lights,zt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};bi.physical={uniforms:bn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var mc={r:0,b:0,g:0},ov=new Ee,sp=new he;sp.set(-1,0,0,0,1,0,0,0,1);function av(n,t,e,i,s,r){let o=new ne(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(b){let I=b.isScene===!0?b.background:null;if(I&&I.isTexture){let y=b.backgroundBlurriness>0;I=t.get(I,y)}return I}function p(b){let I=!1,y=f(b);y===null?g(o,a):y&&y.isColor&&(g(y,1),I=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(b,I){let y=f(I);y&&y.isCubeTexture?(c===void 0&&(c=new Me(new Qt(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Ds(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ov.makeRotationFromEuler(I.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sp),c.material.toneMapped=ve.getTransfer(y.colorSpace)!==Ie,(h!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Me(new Se(2,2),new Pn({name:"BackgroundMaterial",uniforms:Ds(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=ve.getTransfer(y.colorSpace)!==Ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,I){b.getRGB(mc,iu(n)),e.buffers.color.setClear(mc.r,mc.g,mc.b,I,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,I=1){o.set(b),a=I,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,g(o,a)},render:p,addToRenderList:x,dispose:m}}function lv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(F,U,M,v,S){let R=!1,A=u(F,v,M,U);r!==A&&(r=A,c(r.object)),R=f(F,v,M,S),R&&p(F,v,M,S),S!==null&&t.update(S,n.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,y(F,U,M,v),S!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function u(F,U,M,v){let S=v.wireframe===!0,R=i[U.id];R===void 0&&(R={},i[U.id]=R);let A=F.isInstancedMesh===!0?F.id:0,B=R[A];B===void 0&&(B={},R[A]=B);let k=B[M.id];k===void 0&&(k={},B[M.id]=k);let D=k[S];return D===void 0&&(D=d(l()),k[S]=D),D}function d(F){let U=[],M=[],v=[];for(let S=0;S<e;S++)U[S]=0,M[S]=0,v[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:M,attributeDivisors:v,object:F,attributes:{},index:null}}function f(F,U,M,v){let S=r.attributes,R=U.attributes,A=0,B=M.getAttributes();for(let k in B)if(B[k].location>=0){let N=S[k],z=R[k];if(z===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(z=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(z=F.instanceColor)),N===void 0||N.attribute!==z||z&&N.data!==z.data)return!0;A++}return r.attributesNum!==A||r.index!==v}function p(F,U,M,v){let S={},R=U.attributes,A=0,B=M.getAttributes();for(let k in B)if(B[k].location>=0){let N=R[k];N===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(N=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(N=F.instanceColor));let z={};z.attribute=N,N&&N.data&&(z.data=N.data),S[k]=z,A++}r.attributes=S,r.attributesNum=A,r.index=v}function x(){let F=r.newAttributes;for(let U=0,M=F.length;U<M;U++)F[U]=0}function g(F){m(F,0)}function m(F,U){let M=r.newAttributes,v=r.enabledAttributes,S=r.attributeDivisors;M[F]=1,v[F]===0&&(n.enableVertexAttribArray(F),v[F]=1),S[F]!==U&&(n.vertexAttribDivisor(F,U),S[F]=U)}function b(){let F=r.newAttributes,U=r.enabledAttributes;for(let M=0,v=U.length;M<v;M++)U[M]!==F[M]&&(n.disableVertexAttribArray(M),U[M]=0)}function I(F,U,M,v,S,R,A){A===!0?n.vertexAttribIPointer(F,U,M,S,R):n.vertexAttribPointer(F,U,M,v,S,R)}function y(F,U,M,v){x();let S=v.attributes,R=M.getAttributes(),A=U.defaultAttributeValues;for(let B in R){let k=R[B];if(k.location>=0){let D=S[B];if(D===void 0&&(B==="instanceMatrix"&&F.instanceMatrix&&(D=F.instanceMatrix),B==="instanceColor"&&F.instanceColor&&(D=F.instanceColor)),D!==void 0){let N=D.normalized,z=D.itemSize,$=t.get(D);if($===void 0)continue;let V=$.buffer,j=$.type,tt=$.bytesPerElement,ft=j===n.INT||j===n.UNSIGNED_INT||D.gpuType===Il;if(D.isInterleavedBufferAttribute){let ct=D.data,lt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Mt=D.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Et=0;Et<k.locationSize;Et++)m(k.location+Et,ct.meshPerAttribute);F.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Et=0;Et<k.locationSize;Et++)g(k.location+Et);n.bindBuffer(n.ARRAY_BUFFER,V);for(let Et=0;Et<k.locationSize;Et++)I(k.location+Et,z/k.locationSize,j,N,lt*tt,(Mt+z/k.locationSize*Et)*tt,ft)}else{if(D.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)m(k.location+ct,D.meshPerAttribute);F.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let ct=0;ct<k.locationSize;ct++)g(k.location+ct);n.bindBuffer(n.ARRAY_BUFFER,V);for(let ct=0;ct<k.locationSize;ct++)I(k.location+ct,z/k.locationSize,j,N,z*tt,z/k.locationSize*ct*tt,ft)}}else if(A!==void 0){let N=A[B];if(N!==void 0)switch(N.length){case 2:n.vertexAttrib2fv(k.location,N);break;case 3:n.vertexAttrib3fv(k.location,N);break;case 4:n.vertexAttrib4fv(k.location,N);break;default:n.vertexAttrib1fv(k.location,N)}}}}b()}function w(){O();for(let F in i){let U=i[F];for(let M in U){let v=U[M];for(let S in v){let R=v[S];for(let A in R)h(R[A].object),delete R[A];delete v[S]}}delete i[F]}}function T(F){if(i[F.id]===void 0)return;let U=i[F.id];for(let M in U){let v=U[M];for(let S in v){let R=v[S];for(let A in R)h(R[A].object),delete R[A];delete v[S]}}delete i[F.id]}function _(F){for(let U in i){let M=i[U];for(let v in M){let S=M[v];if(S[F.id]===void 0)continue;let R=S[F.id];for(let A in R)h(R[A].object),delete R[A];delete S[F.id]}}}function E(F){for(let U in i){let M=i[U],v=F.isInstancedMesh===!0?F.id:0,S=M[v];if(S!==void 0){for(let R in S){let A=S[R];for(let B in A)h(A[B].object),delete A[B];delete S[R]}delete M[v],Object.keys(M).length===0&&delete i[U]}}}function O(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function cv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==oi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==In&&_!==ri&&!E&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:I,maxFragmentUniforms:y,maxSamples:w,samples:T}}function uv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new dn,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,I=b*4,y=m.clippingState||null;l.value=y,y=h(p,d,I,f);for(let w=0;w!==I;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let I=0,y=f;I!==x;++I,y+=4)o.copy(u[I]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var qo=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new po(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qt(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Cs});r.uniforms.tEquirect.value=e;let o=new Me(s,r),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=wn),new Er(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Uf=256,dv=3,fv=20,rp=256,op=16,pv=3,mv=new G,gv=new ne,Ir=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Er(1,10,null),this._boxMesh=new Me(new Qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=mv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(gv));let g=new Er(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uf,Qh(t))}_fromTexture(t,e){t.mapping===Is||t.mapping===Rr?this._setSize(t.image.length===0?Uf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Of(t,!1,!1),i=Math.log2(t)-dv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Of(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Is||t.mapping===Rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xv(),this._integrationMaterial=_v());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/op);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-pv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(rp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=vv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Of(n,t,e){return new qo(n,{minFilter:zi,generateMipmaps:t,type:Gn,colorSpace:oo,depthBuffer:e})}function Yo(n,t,e){return new Pn({name:n,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:pn,blending:Cs,depthTest:!1,depthWrite:!1})}function xv(){return Yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function _v(){return Yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:op}},`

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
	`)}function vv(){return Yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fv}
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
	`)}function Bf(){return Yo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kf(){return Yo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Rl||f===Cl)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new qo(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Rl||f===Cl,x=f===Is||f===Rr;if(p||x){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Ir(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let b=d.image;return p&&b&&b.height>0||x&&b&&l(b)?(i===null&&(i=new Ir(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===Rl?d.mapping=Is:f===Cl&&(d.mapping=Rr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function bv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&to("WebGLRenderer: "+i+" extension not supported."),s}}}function Mv(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=x!==null?x.array.length:g.array.length/3-1,I=g.count>=65535?uo:ho,y=new I(Math.ceil(b/3)*6,1),w=y.array;if(x!==null){let _=x.array;m=x.version;for(let E=0,O=0;E<b;E+=3){let P=_[E+0],F=_[E+1],U=_[E+2];w[O++]=P,w[O++]=F,w[O++]=F,w[O++]=U,w[O++]=U,w[O++]=P}}else{m=g.version;for(let _=0,E=0;_<b;_+=3){let O=_+0,P=_+1,F=_+2;w[E++]=O,w[E++]=P,w[E++]=P,w[E++]=F,w[E++]=F,w[E++]=O}}y.version=m;let T=r.get(p);T&&t.remove(T),r.set(p,y)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Sv(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*o,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:le("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ev(n,t,e){let i=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let O=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],I=0;f===!0&&(I=1),p===!0&&(I=2),x===!0&&(I=3);let y=a.attributes.position.count*I,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*w*4*u),_=new co(T,y,w,u);_.type=ri,_.needsUpdate=!0;let E=I*4;for(let P=0;P<u;P++){let F=g[P],U=m[P],M=b[P],v=y*w*4*P;for(let S=0;S<F.count;S++){let R=S*E;f===!0&&(s.fromBufferAttribute(F,S),T[v+R+0]=s.x,T[v+R+1]=s.y,T[v+R+2]=s.z,T[v+R+3]=0),p===!0&&(s.fromBufferAttribute(U,S),T[v+R+4]=s.x,T[v+R+5]=s.y,T[v+R+6]=s.z,T[v+R+7]=0),x===!0&&(s.fromBufferAttribute(M,S),T[v+R+8]=s.x,T[v+R+9]=s.y,T[v+R+10]=s.z,T[v+R+11]=M.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new wt(y,w)},i.set(a,d),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Tv(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Av={[Dh]:"LINEAR_TONE_MAPPING",[Nh]:"REINHARD_TONE_MAPPING",[Fh]:"CINEON_TONE_MAPPING",[Oo]:"ACES_FILMIC_TONE_MAPPING",[Oh]:"AGX_TONE_MAPPING",[Bh]:"NEUTRAL_TONE_MAPPING",[Uh]:"CUSTOM_TONE_MAPPING"};function Rv(n,t,e,i,s,r){let o=new En(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Re;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let u=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Me(h,u),f=new Do(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,b=null,I=[],y=!1;this.setSize=function(w,T){o.setSize(w,T),a!==null&&a.setSize(w,T),l!==null&&l.setSize(w,T);for(let _=0;_<I.length;_++){let E=I[_];E.setSize&&E.setSize(w,T)}},this.setEffects=function(w){I=w,y=I.length>0&&I[0].isRenderPass===!0;let T=o.width,_=o.height;I.length>0&&a===null&&(a=new En(T,_,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new En(T,_,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&I.some(O=>O.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Oi(T,_),r===!0&&(c.format=Hi,c.type=Ls)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let O=0;O<I.length;O++){let P=I[O];P.setSize&&P.setSize(T,_),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(w,T){if(g||w.toneMapping===vi&&I.length===0)return!1;if(b=T,T!==null){let _=T.width,E=T.height;(o.width!==_||o.height!==E)&&this.setSize(_,E)}return y===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=vi,!0},this.hasRenderPass=function(){return y},this.end=function(w,T){w.toneMapping=m,g=!0;let _=o,E=a;for(let O=0;O<I.length;O++){let P=I[O];P.enabled!==!1&&(P.render(w,E,_,T),P.needsSwap!==!1&&(_=E,E=E===a?l:a))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},ve.getTransfer(p)===Ie&&(u.defines.SRGB_TRANSFER="");let O=Av[x];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(b),w.render(d,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var ap=new yn,lp=new Oi(1,1),cp=new mo(1),hp=new co,up=new Qa,dp=new po,zf=[],Hf=[],Gf=new Float32Array(16),Vf=new Float32Array(9),Wf=new Float32Array(4);function Lr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _c(n,t){let e=Hf[t];e===void 0&&(e=new Int32Array(t),Hf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Cv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function Iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function Lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function Dv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Wf.set(i),n.uniformMatrix2fv(this.addr,!1,Wf),nn(e,i)}}function Nv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Vf.set(i),n.uniformMatrix3fv(this.addr,!1,Vf),nn(e,i)}}function Fv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Gf.set(i),n.uniformMatrix4fv(this.addr,!1,Gf),nn(e,i)}}function Uv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function zv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function Gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function Vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function vc(n){return n.version===0&&(n.compareFunction=Zh,n.needsUpdate=!0),n}function Wv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=vc(lp):r=ap,e.setTexture2D(t||r,s)}function $v(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||up,s)}function Xv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=vc(cp):r=dp,e.setTextureCube(t||r,s)}function qv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||hp,s)}function Yv(n){switch(n){case 5126:return Cv;case 35664:return Pv;case 35665:return Iv;case 35666:return Lv;case 35674:return Dv;case 35675:return Nv;case 35676:return Fv;case 5124:case 35670:return Uv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return kv;case 5125:return zv;case 36294:return Hv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function Zv(n,t){n.uniform1fv(this.addr,t)}function Jv(n,t){let e=Lr(t,this.size,2);n.uniform2fv(this.addr,e)}function Kv(n,t){let e=Lr(t,this.size,3);n.uniform3fv(this.addr,e)}function jv(n,t){let e=Lr(t,this.size,4);n.uniform4fv(this.addr,e)}function Qv(n,t){let e=Lr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ty(n,t){let e=Lr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ey(n,t){let e=Lr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ny(n,t){n.uniform1iv(this.addr,t)}function iy(n,t){n.uniform2iv(this.addr,t)}function sy(n,t){n.uniform3iv(this.addr,t)}function ry(n,t){n.uniform4iv(this.addr,t)}function oy(n,t){n.uniform1uiv(this.addr,t)}function ay(n,t){n.uniform2uiv(this.addr,t)}function ly(n,t){n.uniform3uiv(this.addr,t)}function cy(n,t){n.uniform4uiv(this.addr,t)}function hy(n,t,e){let i=this.cache,s=t.length,r=_c(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=vc(lp):o=ap;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function uy(n,t,e){let i=this.cache,s=t.length,r=_c(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||up,r[o])}function dy(n,t,e){let i=this.cache,s=t.length,r=_c(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=vc(cp):o=dp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function fy(n,t,e){let i=this.cache,s=t.length,r=_c(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hp,r[o])}function py(n){switch(n){case 5126:return Zv;case 35664:return Jv;case 35665:return Kv;case 35666:return jv;case 35674:return Qv;case 35675:return ty;case 35676:return ey;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return oy;case 36294:return ay;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return fy}}var pu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Yv(e.type)}},mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=py(e.type)}},gu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},du=/(\w+)(\])?(\[|\.)?/g;function $f(n,t){n.seq.push(t),n.map[t.id]=t}function my(n,t,e){let i=n.name,s=i.length;for(du.lastIndex=0;;){let r=du.exec(i),o=du.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$f(e,c===void 0?new pu(a,n,t):new mu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new gu(a),$f(e,u)),e=u}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);my(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Xf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var gy=37297,xy=0;function _y(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var qf=new he;function vy(n){ve._getMatrix(qf,ve.workingColorSpace,n);let t=`mat3( ${qf.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case ao:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Yf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+_y(n.getShaderSource(t),a)}else return r}function yy(n,t){let e=vy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var by={[Dh]:"Linear",[Nh]:"Reinhard",[Fh]:"Cineon",[Oo]:"ACESFilmic",[Oh]:"AgX",[Bh]:"Neutral",[Uh]:"Custom"};function My(n,t){let e=by[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gc=new G;function Sy(){ve.getLuminanceCoefficients(gc);let n=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function Ey(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ty(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Xo(n){return n!==""}function Zf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(n){return n.replace(Ay,Ry)}function Ry(n,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xu(e)}var Cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(n){return n.replace(Cy,Py)}function Py(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Iy={[Rs]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function Ly(n){return Iy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dy={[Rr]:"ENVMAP_MODE_REFRACTION"};function Ny(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Dy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fy={[Lh]:"ENVMAP_BLENDING_MULTIPLY",[ff]:"ENVMAP_BLENDING_MIX",[pf]:"ENVMAP_BLENDING_ADD"};function Uy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Fy[n.combine]||"ENVMAP_BLENDING_NONE"}function Oy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ly(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ny(e),u=Uy(e),d=wy(e),f=Ey(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xo).join(`
`),g.length>0&&(g+=`
`)):(x=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),g=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?pe.tonemapping_pars_fragment:"",e.toneMapping!==vi?My("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,yy("linearToOutputTexel",e.outputColorSpace),Sy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xo).join(`
`)),o=xu(o),o=Zf(o,e),o=Jf(o,e),a=xu(a),a=Zf(a,e),a=Jf(a,e),o=Kf(o),a=Kf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+x+o,I=m+g+a,y=Xf(s,s.VERTEX_SHADER,b),w=Xf(s,s.FRAGMENT_SHADER,I);s.attachShader(p,y),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(P){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(y)||"",M=s.getShaderInfoLog(w)||"",v=F.trim(),S=U.trim(),R=M.trim(),A=!0,B=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(A=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,w);else{let k=Yf(s,y,"vertex"),D=Yf(s,w,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+v+`
`+k+`
`+D)}else v!==""?se("WebGLProgram: Program Info Log:",v):(S===""||R==="")&&(B=!1);B&&(P.diagnostics={runnable:A,programLog:v,vertexShader:{log:S,prefix:x},fragmentShader:{log:R,prefix:g}})}s.deleteShader(y),s.deleteShader(w),_=new Pr(s,p),E=Ty(s,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(p,gy)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var By=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vu(t),e.set(t,i)),i}},vu=class{constructor(t){this.id=By++,this.code=t,this.usedTimes=0}};function ky(n){return n===us||n===Vo||n===Wo}function zy(n,t,e,i,s,r){let o=new pr,a=new _u,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,O,P,F,U){let M=P.fog,v=F.geometry,S=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,R=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,A=t.get(_.envMap||S,R),B=d[_.type],k=i.precision;_.precision!==null&&(k=i.getMaxPrecision(_.precision),k!==_.precision&&se("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));let D=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,N=D!==void 0?D.length:0,z=0;v.morphAttributes.position!==void 0&&(z=1),v.morphAttributes.normal!==void 0&&(z=2),v.morphAttributes.color!==void 0&&(z=3);let $,V,j,tt;if(B){let St=bi[B];$=St.vertexShader,V=St.fragmentShader}else{$=_.vertexShader,V=_.fragmentShader;let St=a.getVertexShaderStage(_),Ht=a.getFragmentShaderStage(_);a.update(_,St,Ht),j=St.id,tt=Ht.id}let ft=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),lt=F.isInstancedMesh===!0,Mt=F.isBatchedMesh===!0,Et=!!_.map,nt=!!_.matcap,Q=!!A,J=Q&&A.isPMREMTexture===!0,gt=!!_.aoMap,ht=!!_.lightMap,Ct=!!_.bumpMap&&_.wireframe===!1,vt=!!_.normalMap,Ot=!!_.displacementMap,Gt=!!_.emissiveMap,Yt=!!_.metalnessMap,Wt=!!_.roughnessMap,oe=_.anisotropy>0,Z=_.clearcoat>0,ye=_.diffuseRoughness>0,ae=_.dispersion>0,we=_.retroreflectivity>0,Lt=_.iridescence>0,De=_.sheen>0,te=_.transmission>0,ee=oe&&!!_.anisotropyMap,H=Z&&!!_.clearcoatMap,C=Z&&!!_.clearcoatNormalMap,st=Z&&!!_.clearcoatRoughnessMap,At=ye&&!!_.diffuseRoughnessMap,bt=Lt&&!!_.iridescenceMap,Dt=Lt&&!!_.iridescenceThicknessMap,Nt=De&&!!_.sheenColorMap,xt=De&&!!_.sheenRoughnessMap,_t=!!_.specularMap,Pt=!!_.specularColorMap,q=!!_.specularIntensityMap,yt=te&&!!_.transmissionMap,mt=te&&!!_.thicknessMap,W=!!_.gradientMap,Y=!!_.alphaMap,rt=_.alphaTest>0,ut=!!_.alphaHash,Tt=!!_.extensions,pt=vi;_.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(pt=n.toneMapping);let Ft=J?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,Ut={shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:$,fragmentShader:V,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:Mt,batchingColor:Mt&&F._colorsTexture!==null,instancing:lt,instancingColor:lt&&F.instanceColor!==null,instancingMorph:lt&&F.morphTexture!==null,outputColorSpace:ft===null?n.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Et,matcap:nt,envMap:Q,envMapMode:Q&&A.mapping,envMapPMREM:J,envMapMaxLod:J?Ft.length-1:null,envMapSize:J?Ft[0].width:null,aoMap:gt,lightMap:ht,bumpMap:Ct,normalMap:vt,displacementMap:Ot,emissiveMap:Gt,normalMapObjectSpace:vt&&_.normalMapType===xf,normalMapTangentSpace:vt&&_.normalMapType===fc,packedNormalMap:vt&&_.normalMapType===fc&&ky(_.normalMap.format),metalnessMap:Yt,roughnessMap:Wt,anisotropy:oe,anisotropyMap:ee,clearcoat:Z,clearcoatMap:H,clearcoatNormalMap:C,clearcoatRoughnessMap:st,diffuseRoughness:ye,diffuseRoughnessMap:At,dispersion:ae,retroreflection:we,iridescence:Lt,iridescenceMap:bt,iridescenceThicknessMap:Dt,sheen:De,sheenColorMap:Nt,sheenRoughnessMap:xt,specularMap:_t,specularColorMap:Pt,specularIntensityMap:q,transmission:te,transmissionMap:yt,thicknessMap:mt,gradientMap:W,opaque:_.transparent===!1&&_.blending===hs&&_.alphaToCoverage===!1,alphaMap:Y,alphaTest:rt,alphaHash:ut,combine:_.combine,mapUv:Et&&f(_.map.channel),aoMapUv:gt&&f(_.aoMap.channel),lightMapUv:ht&&f(_.lightMap.channel),bumpMapUv:Ct&&f(_.bumpMap.channel),normalMapUv:vt&&f(_.normalMap.channel),displacementMapUv:Ot&&f(_.displacementMap.channel),emissiveMapUv:Gt&&f(_.emissiveMap.channel),metalnessMapUv:Yt&&f(_.metalnessMap.channel),roughnessMapUv:Wt&&f(_.roughnessMap.channel),anisotropyMapUv:ee&&f(_.anisotropyMap.channel),clearcoatMapUv:H&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:bt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:xt&&f(_.sheenRoughnessMap.channel),specularMapUv:_t&&f(_.specularMap.channel),specularColorMapUv:Pt&&f(_.specularColorMap.channel),specularIntensityMapUv:q&&f(_.specularIntensityMap.channel),transmissionMapUv:yt&&f(_.transmissionMap.channel),thicknessMapUv:mt&&f(_.thicknessMap.channel),alphaMapUv:Y&&f(_.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(vt||oe),vertexNormals:!!v.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!v.attributes.uv&&(Et||Y),fog:!!M,useFog:_.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||v.attributes.normal===void 0&&vt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:z,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:U.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:Et&&_.map.isVideoTexture===!0&&ve.getTransfer(_.map.colorSpace)===Ie,decodeVideoTextureEmissive:Gt&&_.emissiveMap.isVideoTexture===!0&&ve.getTransfer(_.emissiveMap.colorSpace)===Ie,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Tn,flipSided:_.side===pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Tt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&_.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)E.push(O),E.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(g(E,_),m(E,_),E.push(n.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function m(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function b(_){let E=d[_.type],O;if(E){let P=bi[E];O=Ns.clone(P.uniforms)}else O=_.uniforms;return O}function I(_,E){let O=h.get(E);return O!==void 0?++O.usedTimes:(O=new Oy(n,E,_,s),c.push(O),h.set(E,O)),O}function y(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:I,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:T}}function Hy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Gy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Qf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function tp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,g,m){let b=n[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},n[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=o(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=g,b.group=m),t++,b}function l(d,f,p,x,g,m,b){b.reversedDepth===!0&&(g=-g);let I=a(d,f,p,x,g,m);p.transmission>0?i.push(I):p.transparent===!0?s.push(I):e.push(I)}function c(d,f,p,x,g,m){let b=a(d,f,p,x,g,m);p.transmission>0?i.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function h(d,f){e.length>1&&e.sort(d||Gy),i.length>1&&i.sort(f||Qf),s.length>1&&s.sort(f||Qf)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Vy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new tp,n.set(i,[o])):s>=r.length?(o=new tp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Wy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new ne};break;case"SpotLight":e={position:new G,direction:new G,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function $y(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Xy=0;function qy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Yy(n){let t=new Wy,e=$y(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,r=new Ee,o=new Ee;function a(c){let h=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,b=0,I=0,y=0,w=0,T=0,_=0,E=0,O=0,P=0;c.sort(qy);for(let U=0,M=c.length;U<M;U++){let v=c[U],S=v.color,R=v.intensity,A=v.distance,B=null;if(v.shadow&&v.shadow.map&&(v.shadow.map.texture.format===us?B=v.shadow.map.texture:B=v.shadow.map.depthTexture||v.shadow.map.texture),v.isAmbientLight)h+=S.r*R,u+=S.g*R,d+=S.b*R;else if(v.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(v.sh.coefficients[k],R);P++}else if(v.isSunLight){let k=t.get(v);if(k.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let D=v.shadow,N=e.get(v);N.shadowIntensity=D.intensity,N.shadowBias=D.bias,N.shadowNormalBias=D.normalBias,N.shadowRadius=D.radius,N.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[p]=N,i.sunShadowMap[p]=B;let z=D.getViewportCount();for(let $=0;$<z;$++)i.sunShadowMatrix[x+$]=D.getMatrix($),i.sunShadowCascade[x+$]=D._cascadeData[$];x+=z,p++}i.sun[f]=k,f++}else if(v.isDirectionalLight){let k=t.get(v);if(k.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let D=v.shadow,N=e.get(v);N.shadowIntensity=D.intensity,N.shadowBias=D.bias,N.shadowNormalBias=D.normalBias,N.shadowRadius=D.radius,N.shadowMapSize=D.mapSize,i.directionalShadow[g]=N,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=v.shadow.matrix,w++}i.directional[g]=k,g++}else if(v.isSpotLight){let k=t.get(v);k.position.setFromMatrixPosition(v.matrixWorld),k.color.copy(S).multiplyScalar(R),k.distance=A,k.coneCos=Math.cos(v.angle),k.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),k.decay=v.decay,i.spot[b]=k;let D=v.shadow;if(v.map&&(i.spotLightMap[E]=v.map,E++,D.updateMatrices(v),v.castShadow&&O++),i.spotLightMatrix[b]=D.matrix,v.castShadow){let N=e.get(v);N.shadowIntensity=D.intensity,N.shadowBias=D.bias,N.shadowNormalBias=D.normalBias,N.shadowRadius=D.radius,N.shadowMapSize=D.mapSize,i.spotShadow[b]=N,i.spotShadowMap[b]=B,_++}b++}else if(v.isRectAreaLight){let k=t.get(v);k.color.copy(S).multiplyScalar(R),k.halfWidth.set(v.width*.5,0,0),k.halfHeight.set(0,v.height*.5,0),i.rectArea[I]=k,I++}else if(v.isPointLight){let k=t.get(v);if(k.color.copy(v.color).multiplyScalar(v.intensity),k.distance=v.distance,k.decay=v.decay,v.castShadow){let D=v.shadow,N=e.get(v);N.shadowIntensity=D.intensity,N.shadowBias=D.bias,N.shadowNormalBias=D.normalBias,N.shadowRadius=D.radius,N.shadowMapSize=D.mapSize,N.shadowCameraNear=D.camera.near,N.shadowCameraFar=D.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=v.shadow.matrix,T++}i.point[m]=k,m++}else if(v.isHemisphereLight){let k=t.get(v);k.skyColor.copy(v.color).multiplyScalar(R),k.groundColor.copy(v.groundColor).multiplyScalar(R),i.hemi[y]=k,y++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let F=i.hash;(F.sunLength!==f||F.directionalLength!==g||F.pointLength!==m||F.spotLength!==b||F.rectAreaLength!==I||F.hemiLength!==y||F.numSunShadows!==p||F.numDirectionalShadows!==w||F.numPointShadows!==T||F.numSpotShadows!==_||F.numSpotMaps!==E||F.numLightProbes!==P)&&(i.sun.length=f,i.directional.length=g,i.spot.length=b,i.rectArea.length=I,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-O,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=P,F.sunLength=f,F.directionalLength=g,F.pointLength=m,F.spotLength=b,F.rectAreaLength=I,F.hemiLength=y,F.numSunShadows=p,F.numDirectionalShadows=w,F.numPointShadows=T,F.numSpotShadows=_,F.numSpotMaps=E,F.numLightProbes=P,i.version=Xy++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let b=0,I=c.length;b<I;b++){let y=c[b];if(y.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(y.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function ep(n){let t=new Yy(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Zy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ep(n),t.set(s,[a])):r>=o.length?(a=new ep(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ky=`uniform sampler2D shadow_pass;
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
}`,jy=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Qy=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],np=new Ee,$o=new G,fu=new G;function t1(n,t,e){let i=new is,s=new wt,r=new wt,o=new Be,a=new dl,l=new fl,c={},h=e.maxTextureSize,u={[_i]:pn,[pn]:_i,[Tn]:Tn},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Jy,fragmentShader:Ky}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Re;p.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Me(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let m=this.type;this.render=function(T,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===qd&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let O=n.getRenderTarget(),P=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Cs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let M=m!==this.type;M&&_.traverse(function(v){v.material&&(Array.isArray(v.material)?v.material.forEach(S=>S.needsUpdate=!0):v.material.needsUpdate=!0)});for(let v=0,S=T.length;v<S;v++){let R=T[v],A=R.shadow;if(A===void 0){se("WebGLShadowMap:",R,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let B=A.getFrameExtents();s.multiply(B),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,A.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(A.camera._reversedDepth=k,A.map===null||M===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Ar){if(R.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new En(s.x,s.y,{format:us,type:Gn,minFilter:wn,magFilter:wn,generateMipmaps:!1}),A.map.texture.name=R.name+".shadowMap",A.map.depthTexture=new Oi(s.x,s.y,ri),A.map.depthTexture.name=R.name+".shadowMapDepth",A.map.depthTexture.format=Ni,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=an,A.map.depthTexture.magFilter=an}else R.isPointLight?(A.map=new qo(s.x),A.map.depthTexture=new mo(s.x,si)):(A.map=new En(s.x,s.y),A.map.depthTexture=new Oi(s.x,s.y,si)),A.map.depthTexture.name=R.name+".shadowMap",A.map.depthTexture.format=Ni,this.type===Rs?(A.map.depthTexture.compareFunction=k?Yh:qh,A.map.depthTexture.minFilter=wn,A.map.depthTexture.magFilter=wn):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=an,A.map.depthTexture.magFilter=an);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let D=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();R.isPointLight!==!0&&A.updateMatrices(R,E);let N=A.camera.layers.mask&4294967294?A.camera.layers:E.layers;for(let z=0;z<D;z++){let $=A.getCamera(z);if(R.isPointLight){let V=A.camera,j=A.matrix,tt=R.distance||V.far;tt!==V.far&&(V.far=tt,V.updateProjectionMatrix()),$o.setFromMatrixPosition(R.matrixWorld),V.position.copy($o),fu.copy(V.position),fu.add(jy[z]),V.up.copy(Qy[z]),V.lookAt(fu),V.updateMatrixWorld(),j.makeTranslation(-$o.x,-$o.y,-$o.z),np.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),A._frustum.setFromProjectionMatrix(np,V.coordinateSystem,V.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)n.setRenderTarget(A.map,z),n.clear();else{z===0&&(n.setRenderTarget(A.map),n.clear());let V=A.getViewport(z);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),U.viewport(o)}i=A.getFrustum(z),y(_,E,$,R,N,this.type)}A.isPointLightShadow!==!0&&this.type===Ar&&b(A,E),A.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(O,P,F)};function b(T,_){let E=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new En(s.x,s.y,{format:us,type:Gn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,E,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,E,f,x,null)}function I(T,_,E,O){let P=null,F=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)P=F;else if(P=E.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=P.uuid,M=_.uuid,v=c[U];v===void 0&&(v={},c[U]=v);let S=v[M];S===void 0&&(S=P.clone(),v[M]=S,_.addEventListener("dispose",w)),P=S}if(P.visible=_.visible,P.wireframe=_.wireframe,O===Ar?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:u[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let U=n.properties.get(P);U.light=E}return P}function y(T,_,E,O,P,F){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===Ar)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let v=t.update(T),S=T.material;if(Array.isArray(S)){let R=v.groups;for(let A=0,B=R.length;A<B;A++){let k=R[A],D=S[k.materialIndex];if(D&&D.visible){let N=I(T,D,O,F);T.onBeforeShadow(n,T,_,E,v,N,k),n.renderBufferDirect(E,null,v,N,T,k),T.onAfterShadow(n,T,_,E,v,N,k)}}}else if(S.visible){let R=I(T,S,O,F);T.onBeforeShadow(n,T,_,E,v,R,null),n.renderBufferDirect(E,null,v,R,T,null),T.onAfterShadow(n,T,_,E,v,R,null)}}let M=T.children;for(let v=0,S=M.length;v<S;v++)y(M[v],_,E,O,P,F)}function w(T){T.target.removeEventListener("dispose",w);for(let E in c){let O=c[E],P=T.target.uuid;P in O&&(O[P].dispose(),delete O[P])}}}function e1(n,t){function e(){let q=!1,yt=new Be,mt=null,W=new Be(0,0,0,0);return{setMask:function(Y){mt!==Y&&!q&&(n.colorMask(Y,Y,Y,Y),mt=Y)},setLocked:function(Y){q=Y},setClear:function(Y,rt,ut,Tt,pt){pt===!0&&(Y*=Tt,rt*=Tt,ut*=Tt),yt.set(Y,rt,ut,Tt),W.equals(yt)===!1&&(n.clearColor(Y,rt,ut,Tt),W.copy(yt))},reset:function(){q=!1,mt=null,W.set(-1,0,0,0)}}}function i(){let q=!1,yt=!1,mt=null,W=null,Y=null;return{setReversed:function(rt){if(yt!==rt){let ut=t.get("EXT_clip_control");rt?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),yt=rt;let Tt=Y;Y=null,this.setClear(Tt)}},getReversed:function(){return yt},setTest:function(rt){rt?ct(n.DEPTH_TEST):lt(n.DEPTH_TEST)},setMask:function(rt){mt!==rt&&!q&&(n.depthMask(rt),mt=rt)},setFunc:function(rt){if(yt&&(rt=Af[rt]),W!==rt){switch(rt){case Ga:n.depthFunc(n.NEVER);break;case Va:n.depthFunc(n.ALWAYS);break;case Wa:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case $a:n.depthFunc(n.EQUAL);break;case Xa:n.depthFunc(n.GEQUAL);break;case qa:n.depthFunc(n.GREATER);break;case Ya:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}W=rt}},setLocked:function(rt){q=rt},setClear:function(rt){Y!==rt&&(Y=rt,yt&&(rt=1-rt),n.clearDepth(rt))},reset:function(){q=!1,mt=null,W=null,Y=null,yt=!1}}}function s(){let q=!1,yt=null,mt=null,W=null,Y=null,rt=null,ut=null,Tt=null,pt=null;return{setTest:function(Ft){q||(Ft?ct(n.STENCIL_TEST):lt(n.STENCIL_TEST))},setMask:function(Ft){yt!==Ft&&!q&&(n.stencilMask(Ft),yt=Ft)},setFunc:function(Ft,Ut,St){(mt!==Ft||W!==Ut||Y!==St)&&(n.stencilFunc(Ft,Ut,St),mt=Ft,W=Ut,Y=St)},setOp:function(Ft,Ut,St){(rt!==Ft||ut!==Ut||Tt!==St)&&(n.stencilOp(Ft,Ut,St),rt=Ft,ut=Ut,Tt=St)},setLocked:function(Ft){q=Ft},setClear:function(Ft){pt!==Ft&&(n.clearStencil(Ft),pt=Ft)},reset:function(){q=!1,yt=null,mt=null,W=null,Y=null,rt=null,ut=null,Tt=null,pt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,I=null,y=null,w=null,T=null,_=null,E=new ne(0,0,0),O=0,P=!1,F=null,U=null,M=null,v=null,S=null,R=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,B=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),A=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),A=B>=2);let D=null,N={},z=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),V=new Be().fromArray(z),j=new Be().fromArray($);function tt(q,yt,mt,W){let Y=new Uint8Array(4),rt=n.createTexture();n.bindTexture(q,rt),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ut=0;ut<mt;ut++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(yt,0,n.RGBA,1,1,W,0,n.RGBA,n.UNSIGNED_BYTE,Y):n.texImage2D(yt+ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Y);return rt}let ft={};ft[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),ft[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ft[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(n.DEPTH_TEST),o.setFunc(lr),Ct(!1),vt(Ah),ct(n.CULL_FACE),gt(Cs);function ct(q){h[q]!==!0&&(n.enable(q),h[q]=!0)}function lt(q){h[q]!==!1&&(n.disable(q),h[q]=!1)}function Mt(q,yt){return d[q]!==yt?(n.bindFramebuffer(q,yt),d[q]=yt,q===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=yt),q===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=yt),!0):!1}function Et(q,yt){let mt=p,W=!1;if(q){mt=f.get(yt),mt===void 0&&(mt=[],f.set(yt,mt));let Y=q.textures;if(mt.length!==Y.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,ut=Y.length;rt<ut;rt++)mt[rt]=n.COLOR_ATTACHMENT0+rt;mt.length=Y.length,W=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,W=!0);W&&n.drawBuffers(mt)}function nt(q){return x!==q?(n.useProgram(q),x=q,!0):!1}let Q={[Ps]:n.FUNC_ADD,[Zd]:n.FUNC_SUBTRACT,[Jd]:n.FUNC_REVERSE_SUBTRACT};Q[Kd]=n.MIN,Q[jd]=n.MAX;let J={[Qd]:n.ZERO,[tf]:n.ONE,[ef]:n.SRC_COLOR,[Ph]:n.SRC_ALPHA,[lf]:n.SRC_ALPHA_SATURATE,[of]:n.DST_COLOR,[sf]:n.DST_ALPHA,[nf]:n.ONE_MINUS_SRC_COLOR,[Ih]:n.ONE_MINUS_SRC_ALPHA,[af]:n.ONE_MINUS_DST_COLOR,[rf]:n.ONE_MINUS_DST_ALPHA,[cf]:n.CONSTANT_COLOR,[hf]:n.ONE_MINUS_CONSTANT_COLOR,[uf]:n.CONSTANT_ALPHA,[df]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(q,yt,mt,W,Y,rt,ut,Tt,pt,Ft){if(q===Cs){g===!0&&(lt(n.BLEND),g=!1);return}if(g===!1&&(ct(n.BLEND),g=!0),q!==Yd){if(q!==m||Ft!==P){if((b!==Ps||w!==Ps)&&(n.blendEquation(n.FUNC_ADD),b=Ps,w=Ps),Ft)switch(q){case hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ki:n.blendFunc(n.ONE,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:le("WebGLState: Invalid blending: ",q);break}else switch(q){case hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rh:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",q);break}I=null,y=null,T=null,_=null,E.set(0,0,0),O=0,m=q,P=Ft}return}Y=Y||yt,rt=rt||mt,ut=ut||W,(yt!==b||Y!==w)&&(n.blendEquationSeparate(Q[yt],Q[Y]),b=yt,w=Y),(mt!==I||W!==y||rt!==T||ut!==_)&&(n.blendFuncSeparate(J[mt],J[W],J[rt],J[ut]),I=mt,y=W,T=rt,_=ut),(Tt.equals(E)===!1||pt!==O)&&(n.blendColor(Tt.r,Tt.g,Tt.b,pt),E.copy(Tt),O=pt),m=q,P=!1}function ht(q,yt){q.side===Tn?lt(n.CULL_FACE):ct(n.CULL_FACE);let mt=q.side===pn;yt&&(mt=!mt),Ct(mt),q.blending===hs&&q.transparent===!1?gt(Cs):gt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let W=q.stencilWrite;a.setTest(W),W&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Gt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(q){F!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),F=q)}function vt(q){q!==$d?(ct(n.CULL_FACE),q!==U&&(q===Ah?n.cullFace(n.BACK):q===Xd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):lt(n.CULL_FACE),U=q}function Ot(q){q!==M&&(A&&n.lineWidth(q),M=q)}function Gt(q,yt,mt){q?(ct(n.POLYGON_OFFSET_FILL),(v!==yt||S!==mt)&&(v=yt,S=mt,o.getReversed()&&(yt=-yt,mt=-mt),n.polygonOffset(yt,mt))):lt(n.POLYGON_OFFSET_FILL)}function Yt(q){q?ct(n.SCISSOR_TEST):lt(n.SCISSOR_TEST)}function Wt(q){q===void 0&&(q=n.TEXTURE0+R-1),D!==q&&(n.activeTexture(q),D=q)}function oe(q,yt,mt){mt===void 0&&(D===null?mt=n.TEXTURE0+R-1:mt=D);let W=N[mt];W===void 0&&(W={type:void 0,texture:void 0},N[mt]=W),(W.type!==q||W.texture!==yt)&&(D!==mt&&(n.activeTexture(mt),D=mt),n.bindTexture(q,yt||ft[q]),W.type=q,W.texture=yt)}function Z(){let q=N[D];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ye(){try{n.compressedTexImage2D(...arguments)}catch(q){le("WebGLState:",q)}}function ae(){try{n.compressedTexImage3D(...arguments)}catch(q){le("WebGLState:",q)}}function we(){try{n.texSubImage2D(...arguments)}catch(q){le("WebGLState:",q)}}function Lt(){try{n.texSubImage3D(...arguments)}catch(q){le("WebGLState:",q)}}function De(){try{n.compressedTexSubImage2D(...arguments)}catch(q){le("WebGLState:",q)}}function te(){try{n.compressedTexSubImage3D(...arguments)}catch(q){le("WebGLState:",q)}}function ee(){try{n.texStorage2D(...arguments)}catch(q){le("WebGLState:",q)}}function H(){try{n.texStorage3D(...arguments)}catch(q){le("WebGLState:",q)}}function C(){try{n.texImage2D(...arguments)}catch(q){le("WebGLState:",q)}}function st(){try{n.texImage3D(...arguments)}catch(q){le("WebGLState:",q)}}function At(q){return u[q]!==void 0?u[q]:n.getParameter(q)}function bt(q,yt){u[q]!==yt&&(n.pixelStorei(q,yt),u[q]=yt)}function Dt(q){V.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),V.copy(q))}function Nt(q){j.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),j.copy(q))}function xt(q,yt){let mt=c.get(yt);mt===void 0&&(mt=new WeakMap,c.set(yt,mt));let W=mt.get(q);W===void 0&&(W=n.getUniformBlockIndex(yt,q.name),n.uniformBlockBinding(yt,W,W),mt.set(q,W))}function _t(q,yt,mt){let Y=c.get(yt).get(q);l[Y]!==mt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Y,mt),l[Y]=mt)}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},D=null,N={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,I=null,y=null,w=null,T=null,_=null,E=new ne(0,0,0),O=0,P=!1,F=null,U=null,M=null,v=null,S=null,V.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:lt,bindFramebuffer:Mt,drawBuffers:Et,useProgram:nt,setBlending:gt,setMaterial:ht,setFlipSided:Ct,setCullFace:vt,setLineWidth:Ot,setPolygonOffset:Gt,setScissorTest:Yt,activeTexture:Wt,bindTexture:oe,unbindTexture:Z,compressedTexImage2D:ye,compressedTexImage3D:ae,texImage2D:C,texImage3D:st,pixelStorei:bt,getParameter:At,updateUBOMapping:xt,uniformBlockBinding:_t,texStorage2D:ee,texStorage3D:H,texSubImage2D:we,texSubImage3D:Lt,compressedTexSubImage2D:De,compressedTexSubImage3D:te,scissor:Dt,viewport:Nt,reset:Pt}}function n1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(H=>p.delete(H)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(H,C){return g?new OffscreenCanvas(H,C):hr("canvas")}function b(H,C,st){let At=1,bt=ee(H);if((bt.width>st||bt.height>st)&&(At=st/Math.max(bt.width,bt.height)),At<1)if(typeof HTMLImageElement!="undefined"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&H instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&H instanceof ImageBitmap||typeof VideoFrame!="undefined"&&H instanceof VideoFrame){let Dt=Math.floor(At*bt.width),Nt=Math.floor(At*bt.height);d===void 0&&(d=m(Dt,Nt));let xt=C?m(Dt,Nt):d;return xt.width=Dt,xt.height=Nt,xt.getContext("2d").drawImage(H,0,0,Dt,Nt),se("WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+Dt+"x"+Nt+")."),xt}else return"data"in H&&se("WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),H;return H}function I(H){return H.generateMipmaps}function y(H){n.generateMipmap(H)}function w(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(H,C,st,At,bt,Dt=!1){if(H!==null){if(n[H]!==void 0)return n[H];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Nt;At&&(Nt=t.get("EXT_texture_norm16"),Nt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xt=C;if(C===n.RED&&(st===n.FLOAT&&(xt=n.R32F),st===n.HALF_FLOAT&&(xt=n.R16F),st===n.UNSIGNED_BYTE&&(xt=n.R8),st===n.UNSIGNED_SHORT&&Nt&&(xt=Nt.R16_EXT),st===n.SHORT&&Nt&&(xt=Nt.R16_SNORM_EXT)),C===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(xt=n.R8UI),st===n.UNSIGNED_SHORT&&(xt=n.R16UI),st===n.UNSIGNED_INT&&(xt=n.R32UI),st===n.BYTE&&(xt=n.R8I),st===n.SHORT&&(xt=n.R16I),st===n.INT&&(xt=n.R32I)),C===n.RG&&(st===n.FLOAT&&(xt=n.RG32F),st===n.HALF_FLOAT&&(xt=n.RG16F),st===n.UNSIGNED_BYTE&&(xt=n.RG8),st===n.UNSIGNED_SHORT&&Nt&&(xt=Nt.RG16_EXT),st===n.SHORT&&Nt&&(xt=Nt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(xt=n.RG8UI),st===n.UNSIGNED_SHORT&&(xt=n.RG16UI),st===n.UNSIGNED_INT&&(xt=n.RG32UI),st===n.BYTE&&(xt=n.RG8I),st===n.SHORT&&(xt=n.RG16I),st===n.INT&&(xt=n.RG32I)),C===n.RGB_INTEGER&&(st===n.UNSIGNED_BYTE&&(xt=n.RGB8UI),st===n.UNSIGNED_SHORT&&(xt=n.RGB16UI),st===n.UNSIGNED_INT&&(xt=n.RGB32UI),st===n.BYTE&&(xt=n.RGB8I),st===n.SHORT&&(xt=n.RGB16I),st===n.INT&&(xt=n.RGB32I)),C===n.RGBA_INTEGER&&(st===n.UNSIGNED_BYTE&&(xt=n.RGBA8UI),st===n.UNSIGNED_SHORT&&(xt=n.RGBA16UI),st===n.UNSIGNED_INT&&(xt=n.RGBA32UI),st===n.BYTE&&(xt=n.RGBA8I),st===n.SHORT&&(xt=n.RGBA16I),st===n.INT&&(xt=n.RGBA32I)),C===n.RGB&&(st===n.UNSIGNED_SHORT&&Nt&&(xt=Nt.RGB16_EXT),st===n.SHORT&&Nt&&(xt=Nt.RGB16_SNORM_EXT),st===n.UNSIGNED_INT_5_9_9_9_REV&&(xt=n.RGB9_E5),st===n.UNSIGNED_INT_10F_11F_11F_REV&&(xt=n.R11F_G11F_B10F)),C===n.RGBA){let _t=Dt?ao:ve.getTransfer(bt);st===n.FLOAT&&(xt=n.RGBA32F),st===n.HALF_FLOAT&&(xt=n.RGBA16F),st===n.UNSIGNED_BYTE&&(xt=_t===Ie?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT&&Nt&&(xt=Nt.RGBA16_EXT),st===n.SHORT&&Nt&&(xt=Nt.RGBA16_SNORM_EXT),st===n.UNSIGNED_SHORT_4_4_4_4&&(xt=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(xt=n.RGB5_A1)}return(xt===n.R16F||xt===n.R32F||xt===n.RG16F||xt===n.RG32F||xt===n.RGBA16F||xt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function _(H,C){let st;return H?C===null||C===si||C===Ls?st=n.DEPTH24_STENCIL8:C===ri?st=n.DEPTH32F_STENCIL8:C===Cr&&(st=n.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===si||C===Ls?st=n.DEPTH_COMPONENT24:C===ri?st=n.DEPTH_COMPONENT32F:C===Cr&&(st=n.DEPTH_COMPONENT16),st}function E(H,C){return I(H)===!0||H.isFramebufferTexture&&H.minFilter!==an&&H.minFilter!==wn?Math.log2(Math.max(C.width,C.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?C.mipmaps.length:1}function O(H){let C=new WeakRef(H);i.get(H).__ref=C,p.add(C),x.register(H,C,C)}function P(H){let C=i.get(H).__ref;C!==void 0&&(p.delete(C),x.unregister(C))}function F(H){M(H.target)}function U(H){v(H.target)}function M(H){H.removeEventListener("dispose",F),P(H),R(H),H.isVideoTexture&&h.delete(H),H.isHTMLTexture&&u.delete(H)}function v(H){H.removeEventListener("dispose",U),P(H),B(H)}function S(){for(let H of p){let C=H.deref();C!==void 0&&(C.isRenderTarget===!0?v(C):M(C))}p.clear(),u.clear()}function R(H){let C=i.get(H);if(C.__webglInit===void 0)return;let st=H.source,At=f.get(st);if(At){let bt=At[C.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&A(H),Object.keys(At).length===0&&f.delete(st)}i.remove(H)}function A(H){let C=i.get(H);n.deleteTexture(C.__webglTexture);let st=H.source,At=f.get(st);delete At[C.__cacheKey],o.memory.textures--}function B(H){let C=i.get(H);C.__depthDisposeCallback&&C.__depthDisposeCallback();let st=H.depthTexture;if(st&&st.renderTarget===H&&M(st),H.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(C.__webglFramebuffer[bt]))for(let Dt=0;Dt<C.__webglFramebuffer[bt].length;Dt++)n.deleteFramebuffer(C.__webglFramebuffer[bt][Dt]);else n.deleteFramebuffer(C.__webglFramebuffer[bt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[bt])}else{if(Array.isArray(C.__webglFramebuffer))for(let bt=0;bt<C.__webglFramebuffer.length;bt++)n.deleteFramebuffer(C.__webglFramebuffer[bt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let bt=0;bt<C.__webglColorRenderbuffer.length;bt++)C.__webglColorRenderbuffer[bt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[bt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let At=H.textures;for(let bt=0,Dt=At.length;bt<Dt;bt++){let Nt=i.get(At[bt]);Nt.__webglTexture&&(n.deleteTexture(Nt.__webglTexture),o.memory.textures--),i.remove(At[bt])}i.remove(H)}let k=0;function D(){k=0}function N(){return k}function z(H){k=H}function $(){let H=k;return H>=s.maxTextures&&se("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,H}function V(H){let C=[];return C.push(H.wrapS),C.push(H.wrapT),C.push(H.wrapR||0),C.push(H.magFilter),C.push(H.minFilter),C.push(H.anisotropy),C.push(H.internalFormat),C.push(H.format),C.push(H.type),C.push(H.generateMipmaps),C.push(H.mipmapsAutoUpdate),C.push(H.premultiplyAlpha),C.push(H.flipY),C.push(H.unpackAlignment),C.push(H.colorSpace),C.join()}function j(H,C){let st=i.get(H);if(H.isVideoTexture&&De(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&st.__version!==H.version){let At=H.image;if(At===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(st,H,C);return}}else H.isExternalTexture&&(st.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+C)}function tt(H,C){let st=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&st.__version!==H.version){ht(st,H,C);return}else H.isExternalTexture&&(st.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+C)}function ft(H,C){let st=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&st.__version!==H.version){ht(st,H,C);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+C)}function ct(H,C){let st=i.get(H);if(H.version>0&&st.__version!==H.version){Ct(st,H,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+C)}let lt={[Di]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[Za]:n.MIRRORED_REPEAT},Mt={[an]:n.NEAREST,[mf]:n.NEAREST_MIPMAP_NEAREST,[Bo]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[Pl]:n.LINEAR_MIPMAP_NEAREST,[zi]:n.LINEAR_MIPMAP_LINEAR},Et={[vf]:n.NEVER,[Zh]:n.ALWAYS,[yf]:n.LESS,[qh]:n.LEQUAL,[bf]:n.EQUAL,[Yh]:n.GEQUAL,[Mf]:n.GREATER,[Sf]:n.NOTEQUAL};function nt(H,C){if(C.type===ri&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===wn||C.magFilter===Pl||C.magFilter===Bo||C.magFilter===zi||C.minFilter===wn||C.minFilter===Pl||C.minFilter===Bo||C.minFilter===zi)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,lt[C.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,lt[C.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,lt[C.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,Mt[C.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,Mt[C.minFilter]),C.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,Et[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===an||C.minFilter!==Bo&&C.minFilter!==zi||C.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(H,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Q(H,C){let st=!1;H.__webglInit===void 0&&(H.__webglInit=!0,C.addEventListener("dispose",F),O(C));let At=C.source,bt=f.get(At);bt===void 0&&(bt={},f.set(At,bt));let Dt=V(C);if(Dt!==H.__cacheKey){bt[Dt]===void 0&&(bt[Dt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,st=!0),bt[Dt].usedTimes++;let Nt=bt[H.__cacheKey];Nt!==void 0&&(bt[H.__cacheKey].usedTimes--,Nt.usedTimes===0&&A(C)),H.__cacheKey=Dt,H.__webglTexture=bt[Dt].texture}return st}function J(H,C,st){return Math.floor(Math.floor(H/st)/C)}function gt(H,C,st,At){let Dt=H.updateRanges;if(Dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,st,At,C.data);else{Dt.sort((q,yt)=>q.start-yt.start);let Nt=0;for(let q=1;q<Dt.length;q++){let yt=Dt[Nt],mt=Dt[q],W=yt.start+yt.count,Y=J(mt.start,C.width,4),rt=J(yt.start,C.width,4);mt.start<=W+1&&Y===rt&&J(mt.start+mt.count-1,C.width,4)===Y?yt.count=Math.max(yt.count,mt.start+mt.count-yt.start):(++Nt,Dt[Nt]=mt)}Dt.length=Nt+1;let xt=e.getParameter(n.UNPACK_ROW_LENGTH),_t=e.getParameter(n.UNPACK_SKIP_PIXELS),Pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let q=0,yt=Dt.length;q<yt;q++){let mt=Dt[q],W=Math.floor(mt.start/4),Y=Math.ceil(mt.count/4),rt=W%C.width,ut=Math.floor(W/C.width),Tt=Y,pt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(n.TEXTURE_2D,0,rt,ut,Tt,pt,st,At,C.data)}H.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,xt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function ht(H,C,st){let At=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(At=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(At=n.TEXTURE_3D);let bt=Q(H,C),Dt=C.source;e.bindTexture(At,H.__webglTexture,n.TEXTURE0+st);let Nt=i.get(Dt);if(Dt.version!==Nt.__version||bt===!0){if(e.activeTexture(n.TEXTURE0+st),(typeof ImageBitmap!="undefined"&&C.image instanceof ImageBitmap)===!1){let pt=ve.getPrimaries(ve.workingColorSpace),Ft=C.colorSpace===ai?null:ve.getPrimaries(C.colorSpace),Ut=C.colorSpace===ai||pt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let _t=b(C.image,!1,s.maxTextureSize);_t=te(C,_t);let Pt=r.convert(C.format,C.colorSpace),q=r.convert(C.type),yt=T(C.internalFormat,Pt,q,C.normalized,C.colorSpace,C.isVideoTexture);nt(At,C);let mt,W=C.mipmaps,Y=C.isVideoTexture!==!0,rt=Nt.__version===void 0||bt===!0,ut=Dt.dataReady,Tt=E(C,_t);if(C.isDepthTexture)yt=_(C.format===Hi,C.type),rt&&(Y?e.texStorage2D(n.TEXTURE_2D,1,yt,_t.width,_t.height):e.texImage2D(n.TEXTURE_2D,0,yt,_t.width,_t.height,0,Pt,q,null));else if(C.isDataTexture)if(W.length>0){Y&&rt&&e.texStorage2D(n.TEXTURE_2D,Tt,yt,W[0].width,W[0].height);for(let pt=0,Ft=W.length;pt<Ft;pt++)mt=W[pt],Y?ut&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,mt.width,mt.height,Pt,q,mt.data):e.texImage2D(n.TEXTURE_2D,pt,yt,mt.width,mt.height,0,Pt,q,mt.data);C.generateMipmaps=!1}else Y?(rt&&e.texStorage2D(n.TEXTURE_2D,Tt,yt,_t.width,_t.height),ut&&gt(C,_t,Pt,q)):e.texImage2D(n.TEXTURE_2D,0,yt,_t.width,_t.height,0,Pt,q,_t.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Y&&rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,yt,W[0].width,W[0].height,_t.depth);for(let pt=0,Ft=W.length;pt<Ft;pt++)if(mt=W[pt],C.format!==oi)if(Pt!==null)if(Y){if(ut)if(C.layerUpdates.size>0){let Ut=ou(mt.width,mt.height,C.format,C.type);for(let St of C.layerUpdates){let Ht=mt.data.subarray(St*Ut/mt.data.BYTES_PER_ELEMENT,(St+1)*Ut/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,St,mt.width,mt.height,1,Pt,Ht)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,mt.width,mt.height,_t.depth,Pt,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,yt,mt.width,mt.height,_t.depth,0,mt.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,mt.width,mt.height,_t.depth,Pt,q,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,yt,mt.width,mt.height,_t.depth,0,Pt,q,mt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Y&&rt&&e.texStorage2D(n.TEXTURE_2D,Tt,yt,W[0].width,W[0].height);for(let pt=0,Ft=W.length;pt<Ft;pt++)mt=W[pt],C.format!==oi?Pt!==null?Y?ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,mt.width,mt.height,Pt,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,yt,mt.width,mt.height,0,mt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?ut&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,mt.width,mt.height,Pt,q,mt.data):e.texImage2D(n.TEXTURE_2D,pt,yt,mt.width,mt.height,0,Pt,q,mt.data)}else if(C.isDataArrayTexture)if(Y){if(rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,yt,_t.width,_t.height,_t.depth),ut)if(C.layerUpdates.size>0){let pt=ou(_t.width,_t.height,C.format,C.type);for(let Ft of C.layerUpdates){let Ut=_t.data.subarray(Ft*pt/_t.data.BYTES_PER_ELEMENT,(Ft+1)*pt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ft,_t.width,_t.height,1,Pt,q,Ut)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Pt,q,_t.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,yt,_t.width,_t.height,_t.depth,0,Pt,q,_t.data);else if(C.isData3DTexture)Y?(rt&&e.texStorage3D(n.TEXTURE_3D,Tt,yt,_t.width,_t.height,_t.depth),ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Pt,q,_t.data)):e.texImage3D(n.TEXTURE_3D,0,yt,_t.width,_t.height,_t.depth,0,Pt,q,_t.data);else if(C.isFramebufferTexture){if(rt)if(Y)e.texStorage2D(n.TEXTURE_2D,Tt,yt,_t.width,_t.height);else{let pt=_t.width,Ft=_t.height;for(let Ut=0;Ut<Tt;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,yt,pt,Ft,0,Pt,q,null),pt>>=1,Ft>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){let pt=n.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),_t.parentNode!==pt){pt.appendChild(_t),u.add(C),pt.onpaint=Ft=>{let Ut=Ft.changedElements;for(let St of u)Ut.includes(St.image)&&(St.needsUpdate=!0)},pt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,_t);else{let Ut=n.RGBA,St=n.RGBA,Ht=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ut,St,Ht,_t)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(W.length>0){if(Y&&rt){let pt=ee(W[0]);e.texStorage2D(n.TEXTURE_2D,Tt,yt,pt.width,pt.height)}for(let pt=0,Ft=W.length;pt<Ft;pt++)mt=W[pt],Y?ut&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Pt,q,mt):e.texImage2D(n.TEXTURE_2D,pt,yt,Pt,q,mt);C.generateMipmaps=!1}else if(Y){if(rt){let pt=ee(_t);e.texStorage2D(n.TEXTURE_2D,Tt,yt,pt.width,pt.height)}ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,q,_t)}else e.texImage2D(n.TEXTURE_2D,0,yt,Pt,q,_t);I(C)&&C.mipmapsAutoUpdate===!0&&y(At),Nt.__version=Dt.version,C.onUpdate&&C.onUpdate(C)}H.__version=C.version}function Ct(H,C,st){if(C.image.length!==6)return;let At=Q(H,C),bt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+st);let Dt=i.get(bt);if(bt.version!==Dt.__version||At===!0){e.activeTexture(n.TEXTURE0+st);let Nt=ve.getPrimaries(ve.workingColorSpace),xt=C.colorSpace===ai?null:ve.getPrimaries(C.colorSpace),_t=C.colorSpace===ai||Nt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Pt=C.isCompressedTexture||C.image[0].isCompressedTexture,q=C.image[0]&&C.image[0].isDataTexture,yt=[];for(let St=0;St<6;St++)!Pt&&!q?yt[St]=b(C.image[St],!0,s.maxCubemapSize):yt[St]=q?C.image[St].image:C.image[St],yt[St]=te(C,yt[St]);let mt=yt[0],W=r.convert(C.format,C.colorSpace),Y=r.convert(C.type),rt=T(C.internalFormat,W,Y,C.normalized,C.colorSpace),ut=C.isVideoTexture!==!0,Tt=Dt.__version===void 0||At===!0,pt=bt.dataReady,Ft=E(C,mt);nt(n.TEXTURE_CUBE_MAP,C);let Ut;if(C.isDepthTexture){if(rt=_(C.format===Hi,C.type),Tt)if(ut)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,rt,mt.width,mt.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,rt,mt.width,mt.height,0,W,Y,null)}else if(Pt){ut&&Tt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,rt,mt.width,mt.height);for(let St=0;St<6;St++){Ut=yt[St].mipmaps;for(let Ht=0;Ht<Ut.length;Ht++){let jt=Ut[Ht];C.format!==oi?W!==null?ut?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,0,0,jt.width,jt.height,W,jt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,rt,jt.width,jt.height,0,jt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,0,0,jt.width,jt.height,W,Y,jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,rt,jt.width,jt.height,0,W,Y,jt.data)}}}else{if(Ut=C.mipmaps,ut&&Tt){Ut.length>0&&Ft++;let St=ee(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,rt,St.width,St.height)}for(let St=0;St<6;St++)if(q){ut?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,yt[St].width,yt[St].height,W,Y,yt[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,rt,yt[St].width,yt[St].height,0,W,Y,yt[St].data);for(let Ht=0;Ht<Ut.length;Ht++){let fe=Ut[Ht].image[St].image;ut?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,0,0,fe.width,fe.height,W,Y,fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,rt,fe.width,fe.height,0,W,Y,fe.data)}}else{ut?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,W,Y,yt[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,rt,W,Y,yt[St]);for(let Ht=0;Ht<Ut.length;Ht++){let jt=Ut[Ht];ut?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,0,0,W,Y,jt.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,rt,W,Y,jt.image[St])}}}I(C)&&C.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Dt.__version=bt.version,C.onUpdate&&C.onUpdate(C)}H.__version=C.version}function vt(H,C,st,At,bt,Dt){let Nt=r.convert(st.format,st.colorSpace),xt=r.convert(st.type),_t=T(st.internalFormat,Nt,xt,st.normalized,st.colorSpace),Pt=i.get(C),q=i.get(st);if(q.__renderTarget=C,!Pt.__hasExternalTextures){let yt=Math.max(1,C.width>>Dt),mt=Math.max(1,C.height>>Dt);bt===n.TEXTURE_3D||bt===n.TEXTURE_2D_ARRAY?e.texImage3D(bt,Dt,_t,yt,mt,C.depth,0,Nt,xt,null):e.texImage2D(bt,Dt,_t,yt,mt,0,Nt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,H),Lt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,bt,q.__webglTexture,0,we(C)):(bt===n.TEXTURE_2D||bt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,At,bt,q.__webglTexture,Dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(H,C,st){if(n.bindRenderbuffer(n.RENDERBUFFER,H),C.depthBuffer){let At=C.depthTexture,bt=At&&At.isDepthTexture?At.type:null,Dt=_(C.stencilBuffer,bt),Nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Lt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(C),Dt,C.width,C.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(C),Dt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Dt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,H)}else{let At=C.textures;for(let bt=0;bt<At.length;bt++){let Dt=At[bt],Nt=r.convert(Dt.format,Dt.colorSpace),xt=r.convert(Dt.type),_t=T(Dt.internalFormat,Nt,xt,Dt.normalized,Dt.colorSpace);Lt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(C),_t,C.width,C.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(C),_t,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,_t,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(H,C,st){let At=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,H),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let bt=i.get(C.depthTexture);bt.__renderTarget=C;let Dt=At?C.depthTexture.image[0]:C.depthTexture.image;(!bt.__webglTexture||Dt.width!==C.width||Dt.height!==C.height)&&(Dt.width=C.width,Dt.height=C.height,C.depthTexture.needsUpdate=!0),At?ct(C.depthTexture,0):j(C.depthTexture,0);let Nt=bt.__webglTexture,xt=we(C),_t=At?n.TEXTURE_CUBE_MAP_POSITIVE_X+st:n.TEXTURE_2D,Pt=C.depthTexture.format===Hi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ni)Lt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,_t,Nt,0,xt):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,_t,Nt,0);else if(C.depthTexture.format===Hi)Lt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,_t,Nt,0,xt):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,_t,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(H){let C=i.get(H),st=H.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==H.depthTexture){let At=H.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),At){let bt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,At.removeEventListener("dispose",bt)};At.addEventListener("dispose",bt),C.__depthDisposeCallback=bt}C.__boundDepthTexture=At}if(H.depthTexture&&!C.__autoAllocateDepthBuffer)if(st)for(let At=0;At<6;At++)Gt(C.__webglFramebuffer[At],H,At);else H.texture.mipmaps.length>0?Gt(C.__webglFramebuffer[0],H,0):Gt(C.__webglFramebuffer,H,0);else if(st){C.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[At]),C.__webglDepthbuffer[At]===void 0)C.__webglDepthbuffer[At]=n.createRenderbuffer(),Ot(C.__webglDepthbuffer[At],H,!1);else{let bt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=C.__webglDepthbuffer[At];n.bindRenderbuffer(n.RENDERBUFFER,Dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,Dt)}}else if(H.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Ot(C.__webglDepthbuffer,H,!1);else{let bt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,Dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(H,C,st){let At=i.get(H);C!==void 0&&vt(At.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&Yt(H)}function oe(H){let C=H.texture,st=i.get(H),At=i.get(C);H.addEventListener("dispose",U),O(H);let bt=H.textures,Dt=H.isWebGLCubeRenderTarget===!0,Nt=bt.length>1;if(Nt||(At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture()),At.__version=C.version,o.memory.textures++),Dt){st.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(C.mipmaps.length>0){st.__webglFramebuffer[xt]=[];for(let _t=0;_t<C.mipmaps.length;_t++)st.__webglFramebuffer[xt][_t]=n.createFramebuffer()}else st.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(C.mipmaps.length>0){st.__webglFramebuffer=[];for(let xt=0;xt<C.mipmaps.length;xt++)st.__webglFramebuffer[xt]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let xt=0,_t=bt.length;xt<_t;xt++){let Pt=i.get(bt[xt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(H.samples>0&&Lt(H)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let xt=0;xt<bt.length;xt++){let _t=bt[xt];st.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[xt]);let Pt=r.convert(_t.format,_t.colorSpace),q=r.convert(_t.type),yt=T(_t.internalFormat,Pt,q,_t.normalized,_t.colorSpace,H.isXRRenderTarget===!0),mt=we(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,yt,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,st.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),Ot(st.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(n.TEXTURE_CUBE_MAP,At.__webglTexture),nt(n.TEXTURE_CUBE_MAP,C);for(let xt=0;xt<6;xt++)if(C.mipmaps.length>0)for(let _t=0;_t<C.mipmaps.length;_t++)vt(st.__webglFramebuffer[xt][_t],H,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_t);else vt(st.__webglFramebuffer[xt],H,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);I(C)?y(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let xt=0,_t=bt.length;xt<_t;xt++){let Pt=bt[xt],q=i.get(Pt),yt=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(yt=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,q.__webglTexture),nt(yt,Pt),vt(st.__webglFramebuffer,H,Pt,n.COLOR_ATTACHMENT0+xt,yt,0),I(Pt)&&y(yt)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(xt=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,At.__webglTexture),nt(xt,C),C.mipmaps.length>0)for(let _t=0;_t<C.mipmaps.length;_t++)vt(st.__webglFramebuffer[_t],H,C,n.COLOR_ATTACHMENT0,xt,_t);else vt(st.__webglFramebuffer,H,C,n.COLOR_ATTACHMENT0,xt,0);I(C)?y(xt):C.mipmaps.length>0&&n.texParameteri(xt,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}H.depthBuffer&&Yt(H)}function Z(H){let C=H.textures;for(let st=0,At=C.length;st<At;st++){let bt=C[st];if(I(bt)&&bt.mipmapsAutoUpdate===!0){let Dt=w(H),Nt=i.get(bt).__webglTexture;e.bindTexture(Dt,Nt),y(Dt),e.unbindTexture()}}}let ye=[];function ae(H){if(H.samples>0){if(Lt(H)===!1){let C=H.textures,st=H.width,At=H.height,bt=n.COLOR_BUFFER_BIT,Dt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(H),xt=C.length>1;if(xt)for(let Pt=0;Pt<C.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Pt=0;Pt<C.length;Pt++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(bt|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(bt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Pt]);let q=i.get(C[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,q,0)}n.blitFramebuffer(0,0,st,At,0,0,st,At,bt,n.NEAREST),l===!0&&(ye.length=0,ye.push(n.COLOR_ATTACHMENT0+Pt),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&ye.push(Dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Pt=0;Pt<C.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Pt]);let q=i.get(C[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,q,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&l){let C=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function we(H){return Math.min(s.maxSamples,H.samples)}function Lt(H){let C=i.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function De(H){let C=o.render.frame;h.get(H)!==C&&(h.set(H,C),H.update())}function te(H,C){let st=H.colorSpace,At=H.format,bt=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||st!==oo&&st!==ai&&(ve.getTransfer(st)===Ie?(At!==oi||bt!==In)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",st)),C}function ee(H){return typeof HTMLImageElement!="undefined"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame!="undefined"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=D,this.getTextureUnits=N,this.setTextureUnits=z,this.setTexture2D=j,this.setTexture2DArray=tt,this.setTexture3D=ft,this.setTextureCube=ct,this.rebindTextures=Wt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Lt,this.dispose=S}function i1(n,t){function e(i,s=ai){let r,o=ve.getTransfer(s);if(i===In)return n.UNSIGNED_BYTE;if(i===Ll)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zh)return n.BYTE;if(i===Hh)return n.SHORT;if(i===Cr)return n.UNSIGNED_SHORT;if(i===Il)return n.INT;if(i===si)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===Wh)return n.ALPHA;if(i===$h)return n.RGB;if(i===oi)return n.RGBA;if(i===Ni)return n.DEPTH_COMPONENT;if(i===Hi)return n.DEPTH_STENCIL;if(i===Xh)return n.RED;if(i===Nl)return n.RED_INTEGER;if(i===us)return n.RG;if(i===Fl)return n.RG_INTEGER;if(i===Ul)return n.RGBA_INTEGER;if(i===ko||i===zo||i===Ho||i===Go)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ol||i===Bl||i===kl||i===zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Gl||i===Vl||i===Wl||i===$l||i===Vo||i===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hl||i===Gl)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wl)return r.COMPRESSED_R11_EAC;if(i===$l)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vo)return r.COMPRESSED_RG11_EAC;if(i===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ql||i===Yl||i===Zl||i===Jl||i===Kl||i===jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ql)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ql)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ec)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ic)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ac||i===lc||i===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ac)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hc||i===uc||i===Wo||i===dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var s1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r1=`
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

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Pn({vertexShader:s1,fragmentShader:r1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new Se(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends ei{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding!="undefined",g=new yu,m={},b=e.getContextAttributes(),I=null,y=null,w=[],T=[],_=new wt,E=null,O=null,P=new fn;P.viewport=new Be;let F=new fn;F.viewport=new Be;let U=[P,F],M=new El,v=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let j=w[V];return j===void 0&&(j=new mr,w[V]=j),j.getTargetRaySpace()},this.getControllerGrip=function(V){let j=w[V];return j===void 0&&(j=new mr,w[V]=j),j.getGripSpace()},this.getHand=function(V){let j=w[V];return j===void 0&&(j=new mr,w[V]=j),j.getHandSpace()};function R(V){let j=T.indexOf(V.inputSource);if(j===-1)return;let tt=w[j];tt!==void 0&&(tt.update(V.inputSource,V.frame,c||o),tt.dispatchEvent({type:V.type,data:V.inputSource}))}function A(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",B);for(let V=0;V<w.length;V++){let j=T[V];j!==null&&(T[V]=null,w[V].disconnect(j))}v=null,S=null,g.reset();for(let V in m)delete m[V];if(t.setRenderTarget(I),f=null,d=null,u=null,s=null,y=null,$.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),O!==null){let V=O.camera;V.fov=O.fov,V.zoom=O.zoom,V.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",A),s.addEventListener("inputsourceschange",B),b.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ft=null,ct=null;b.depth&&(ct=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=b.stencil?Hi:Ni,ft=b.stencil?Ls:si);let lt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new En(d.textureWidth,d.textureHeight,{format:oi,type:In,depthTexture:new Oi(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let tt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new En(f.framebufferWidth,f.framebufferHeight,{format:oi,type:In,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(V){for(let j=0;j<V.removed.length;j++){let tt=V.removed[j],ft=T.indexOf(tt);ft>=0&&(T[ft]=null,w[ft].disconnect(tt))}for(let j=0;j<V.added.length;j++){let tt=V.added[j],ft=T.indexOf(tt);if(ft===-1){for(let lt=0;lt<w.length;lt++)if(lt>=T.length){T.push(tt),ft=lt;break}else if(T[lt]===null){T[lt]=tt,ft=lt;break}if(ft===-1)break}let ct=w[ft];ct&&ct.connect(tt)}}function k(V,j){j===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(j.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let j=V.near,tt=V.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(tt=g.depthFar)),M.near=F.near=P.near=j,M.far=F.far=P.far=tt,(v!==M.near||S!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),v=M.near,S=M.far),M.layers.mask=V.layers.mask|6,P.layers.mask=M.layers.mask&-5,F.layers.mask=M.layers.mask&-3;let ft=V.parent,ct=M.cameras;k(M,ft);for(let lt=0;lt<ct.length;lt++)k(ct[lt],ft);M.projectionMatrix.copy(P.projectionMatrix),M.projectionMatrixInverse.copy(P.projectionMatrixInverse),O===null&&V.isPerspectiveCamera&&(O={camera:V,fov:V.fov,zoom:V.zoom}),D(V,M,ft)};function D(V,j,tt){tt===null?V.matrix.copy(j.matrixWorld):(V.matrix.copy(tt.matrixWorld),V.matrix.invert(),V.matrix.multiply(j.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(j.projectionMatrix),V.projectionMatrixInverse.copy(j.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=dr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(V){return m[V]};let N=null;function z(V,j){if(h=j.getViewerPose(c||o),p=j,h!==null){let tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ft=!1;tt.length!==M.cameras.length&&(M.cameras.length=0,ft=!0);for(let Et=0;Et<tt.length;Et++){let nt=tt[Et],Q=null;if(f!==null)Q=f.getViewport(nt);else{let gt=u.getViewSubImage(d,nt);Q=gt.viewport,Et===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let J=U[Et];J===void 0&&(J=new fn,J.layers.enable(Et),J.viewport=new Be,U[Et]=J),J.matrix.fromArray(nt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(nt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Q.x,Q.y,Q.width,Q.height),Et===0&&(M.matrix.copy(J.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ft===!0&&M.cameras.push(J)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Et=u.getDepthInformation(tt[0]);Et&&Et.isValid&&Et.texture&&g.init(Et,s.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Et=0;Et<tt.length;Et++){let nt=tt[Et].camera;if(nt){let Q=m[nt];Q||(Q=new go,m[nt]=Q);let J=u.getCameraImage(nt);Q.sourceTexture=J}}}}for(let tt=0;tt<w.length;tt++){let ft=T[tt],ct=w[tt];ft!==null&&ct!==void 0&&ct.update(ft,j,c||o)}N&&N(V,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),p=null}let $=new ip;$.setAnimationLoop(z),this.setAnimationLoop=function(V){N=V},this.dispose=function(){}}},o1=new Ee,fp=new he;fp.set(-1,0,0,0,1,0,0,0,1);function a1(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,iu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,I,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,b,I):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),I=b.envMap,y=b.envMapRotation;I&&(g.envMap.value=I,g.envMapRotation.value.setFromMatrix4(o1.makeRotationFromEuler(y)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(fp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,I){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=I*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function l1(n,t,e,i){let s={},r={};function o(b,I){let y=I.program;i.uniformBlockBinding(b,y,s[b.id])}function a(b,I){let y=s[b.id];y===void 0&&(p(b),y=l(b),s[b.id]=y,b.addEventListener("dispose",g));let w=I.program;i.updateUBOMapping(b,w);let T=t.render.frame;r[b.id]!==T&&(c(b),r[b.id]=T)}function l(b){let I=n.createBuffer(),y=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function c(b){let I=s[b.id],y=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let T=0,_=y.length;T<_;T++){let E=y[T];if(Array.isArray(E))for(let O=0,P=E.length;O<P;O++)h(E[O],T,O,w);else h(E,T,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,I,y,w){if(d(b,I,y,w)===!0){let T=b.__offset,_=b.value;if(Array.isArray(_)){let E=0;for(let O=0;O<_.length;O++){let P=_[O],F=x(P,!0);u(P,b.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,b.__data)}}function u(b,I,y){typeof b=="number"||typeof b=="boolean"?I[y]=b:b.isMatrix3?(I[y]=b.elements[0],I[y+1]=b.elements[1],I[y+2]=b.elements[2],I[y+3]=0,I[y+4]=b.elements[3],I[y+5]=b.elements[4],I[y+6]=b.elements[5],I[y+7]=0,I[y+8]=b.elements[6],I[y+9]=b.elements[7],I[y+10]=b.elements[8],I[y+11]=0):ArrayBuffer.isView(b)?I.set(b.subarray(0,I.length-y),y):b.toArray(I,y)}function d(b,I,y,w){let T=b.value,_=I+"_"+y;if(Array.isArray(T)){w[_]===void 0&&(w[_]=[]);let E=w[_],O=!1;for(let P=0;P<T.length;P++)f(T[P],E,P)===!0&&(O=!0);return O}return f(T,w,_)}function f(b,I,y){if(I[y]===void 0)return typeof b=="number"||typeof b=="boolean"?I[y]=b:ArrayBuffer.isView(b)?I[y]=b.slice():I[y]=b.clone(),!0;{let w=I[y];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return I[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function p(b){let I=b.uniforms,y=0,w=16;for(let _=0,E=I.length;_<E;_++){let O=Array.isArray(I[_])?I[_]:[I[_]];for(let P=0,F=O.length;P<F;P++){let U=O[P],M=Array.isArray(U.value)?U.value:[U.value],v=Array.isArray(I[_])||Array.isArray(U.value),S=y;for(let A=0,B=M.length;A<B;A++){let k=M[A],D=x(k,v),N=y%w,z=N%D.boundary,$=N+z;y+=z,$!==0&&w-$<D.storage&&(y+=w-$),A===0&&(S=y),y+=D.storage}let R=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new R((y-S)/Float32Array.BYTES_PER_ELEMENT),U.__offset=S}}let T=y%w;return T>0&&(y+=w-T),b.__size=y,b.__cache={},this}function x(b,I){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):se("WebGLRenderer: Unsupported uniform value type.",b),I===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(b){let I=b.target;I.removeEventListener("dispose",g),n.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:m}}var c1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function h1(){return yi===null&&(yi=new tl(c1,16,16,us,Gn),yi.name="DFG_LUT",yi.minFilter=wn,yi.magFilter=wn,yi.wrapS=mi,yi.wrapT=mi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var xc=class{constructor(t={}){let{canvas:e=wf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=In}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=f,g=new Set([Ul,Fl,Nl]),m=new Set([In,si,Cr,Ls,Ll,Dl]),b=new Uint32Array(4),I=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,T=null,_=[],E=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,U=null,M=null,v=null,S=null;this._outputColorSpace=Ze;let R=0,A=0,B=null,k=-1,D=null,N=new Be,z=new Be,$=null,V=new ne(0),j=0,tt=e.width,ft=e.height,ct=1,lt=null,Mt=null,Et=new Be(0,0,tt,ft),nt=new Be(0,0,tt,ft),Q=!1,J=new is,gt=new el,ht=!1,Ct=!1,vt=new Ee,Ot=new G,Gt=new Be,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function oe(){return B===null?ct:1}let Z=i;function ye(L,K){return e.getContext(L,K)}let ae,we,Lt,De,te,ee,H,C,st,At,bt,Dt,Nt,xt,_t,Pt,q,yt,mt,W,Y,rt,ut;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Al}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",St,!1),Z===null){let K="webgl2";if(Z=ye(K,L),Z===null)throw ye(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Tt()}catch(L){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",St,!1),le("WebGLRenderer: "+L.message),L}function Tt(){ae=new bv(Z),ae.init(),Y=new i1(Z,ae),we=new hv(Z,ae,t,Y),Lt=new e1(Z,ae),we.reversedDepthBuffer&&d&&Lt.buffers.depth.setReversed(!0),M=Z.createFramebuffer(),v=Z.createFramebuffer(),S=Z.createFramebuffer(),De=new wv(Z),te=new Hy,ee=new n1(Z,ae,Lt,te,we,Y,De),H=new yv(P),C=new Tg(Z),rt=new lv(Z,C),st=new Mv(Z,C,De,rt),At=new Tv(Z,st,C,rt,De),yt=new Ev(Z,we,ee),_t=new uv(te),bt=new zy(P,H,ae,we,rt,_t),Dt=new a1(P,te),Nt=new Vy,xt=new Zy(ae),q=new av(P,H,Lt,At,p,l),Pt=new t1(P,At,we),ut=new l1(Z,De,we,Lt),mt=new cv(Z,ae,De),W=new Sv(Z,ae,De),De.programs=bt.programs,P.capabilities=we,P.extensions=ae,P.properties=te,P.renderLists=Nt,P.shadowMap=Pt,P.state=Lt,P.info=De}x!==In&&(O=new Rv(x,e.width,e.height,a,s,r));let pt=new bu(P,Z);this.xr=pt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let L=ae.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ae.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(L){L!==void 0&&(ct=L,this.setSize(tt,ft,!1))},this.getSize=function(L){return L.set(tt,ft)},this.setSize=function(L,K,dt=!0){if(pt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=L,ft=K,e.width=Math.floor(L*ct),e.height=Math.floor(K*ct),dt===!0&&(e.style.width=L+"px",e.style.height=K+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,L,K)},this.getDrawingBufferSize=function(L){return L.set(tt*ct,ft*ct).floor()},this.setDrawingBufferSize=function(L,K,dt){tt=L,ft=K,ct=dt,e.width=Math.floor(L*dt),e.height=Math.floor(K*dt),this.setViewport(0,0,L,K)},this.setEffects=function(L){if(x===In){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let K=0;K<L.length;K++)if(L[K].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(N)},this.getViewport=function(L){return L.copy(Et)},this.setViewport=function(L,K,dt,ot){L.isVector4?Et.set(L.x,L.y,L.z,L.w):Et.set(L,K,dt,ot),Lt.viewport(N.copy(Et).multiplyScalar(oe()).round())},this.getScissor=function(L){return L.copy(nt)},this.setScissor=function(L,K,dt,ot){L.isVector4?nt.set(L.x,L.y,L.z,L.w):nt.set(L,K,dt,ot),Lt.scissor(z.copy(nt).multiplyScalar(oe()).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(L){Lt.setScissorTest(Q=L)},this.setOpaqueSort=function(L){lt=L},this.setTransparentSort=function(L){Mt=L},this.getClearColor=function(L){return L.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(L=!0,K=!0,dt=!0){let ot=0;if(L){let at=!1;if(B!==null){let kt=B.texture.format;at=g.has(kt)}if(at){let kt=B.texture.type,qt=m.has(kt),Bt=q.getClearColor(),Vt=q.getClearAlpha(),Kt=Bt.r,ue=Bt.g,xe=Bt.b;qt?(b[0]=Kt,b[1]=ue,b[2]=xe,b[3]=Vt,Z.clearBufferuiv(Z.COLOR,0,b)):(I[0]=Kt,I[1]=ue,I[2]=xe,I[3]=Vt,Z.clearBufferiv(Z.COLOR,0,I))}else ot|=Z.COLOR_BUFFER_BIT}K&&(ot|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(ot|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&Z.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),U=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",St,!1),q.dispose(),Nt.dispose(),xt.dispose(),ee.dispose(),te.dispose(),H.dispose(),At.dispose(),st.dispose(),rt.dispose(),ut.dispose(),bt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Te),pt.removeEventListener("sessionend",Fe),Ke.stop()};function Ft(L){L.preventDefault(),lo("WebGLRenderer: Context Lost."),F=!0}function Ut(){lo("WebGLRenderer: Context Restored."),F=!1;let L=De.autoReset,K=Pt.enabled,dt=Pt.autoUpdate,ot=Pt.needsUpdate,at=Pt.type;Tt(),De.autoReset=L,Pt.enabled=K,Pt.autoUpdate=dt,Pt.needsUpdate=ot,Pt.type=at}function St(L){le("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ht(L){let K=L.target;K.removeEventListener("dispose",Ht),jt(K)}function jt(L){fe(L),te.remove(L)}function fe(L){let K=te.get(L).programs;K!==void 0&&(K.forEach(function(dt){bt.releaseProgram(dt)}),L.isShaderMaterial&&bt.releaseShaderCache(L))}this.renderBufferDirect=function(L,K,dt,ot,at,kt){K===null&&(K=Yt);let qt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Bt=Jm(L,K,dt,ot,at);Lt.setMaterial(ot,qt);let Vt=dt.index,Kt=1;if(ot.wireframe===!0){if(Vt=st.getWireframeAttribute(dt),Vt===void 0)return;Kt=2}let ue=dt.drawRange,xe=dt.attributes.position,Zt=ue.start*Kt,_e=(ue.start+ue.count)*Kt;kt!==null&&(Zt=Math.max(Zt,kt.start*Kt),_e=Math.min(_e,(kt.start+kt.count)*Kt)),Vt!==null?(Zt=Math.max(Zt,0),_e=Math.min(_e,Vt.count)):xe!=null&&(Zt=Math.max(Zt,0),_e=Math.min(_e,xe.count));let je=_e-Zt;if(je<0||je===1/0)return;rt.setup(at,ot,Bt,dt,Vt);let ze,Oe=mt;if(Vt!==null&&(ze=C.get(Vt),Oe=W,Oe.setIndex(ze)),at.isMesh)ot.wireframe===!0?(Lt.setLineWidth(ot.wireframeLinewidth*oe()),Oe.setMode(Z.LINES)):Oe.setMode(Z.TRIANGLES);else if(at.isLine){let gn=ot.linewidth;gn===void 0&&(gn=1),Lt.setLineWidth(gn*oe()),at.isLineSegments?Oe.setMode(Z.LINES):at.isLineLoop?Oe.setMode(Z.LINE_LOOP):Oe.setMode(Z.LINE_STRIP)}else at.isPoints?Oe.setMode(Z.POINTS):at.isSprite&&Oe.setMode(Z.TRIANGLES);if(at.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Oe.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let gn=at._multiDrawStarts,Jt=at._multiDrawCounts,Mn=at._multiDrawCount,Ae=Vt?C.get(Vt).bytesPerElement:1,xs=te.get(ot).currentProgram.getUniforms();for(let xn=0;xn<Mn;xn++)xs.setValue(Z,"_gl_DrawID",xn),Oe.render(gn[xn]/Ae,Jt[xn])}else if(at.isInstancedMesh)Oe.renderInstances(Zt,je,at.count);else if(dt.isInstancedBufferGeometry){let gn=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Jt=Math.min(dt.instanceCount,gn);Oe.renderInstances(Zt,je,Jt)}else Oe.render(Zt,je)};function Ue(L,K,dt,ot){U!==null&&L.isNodeMaterial&&U.setObject(ot,L),ht===!0&&_t.setState(L,dt,!1),L.transparent===!0&&L.side===Tn&&L.forceSinglePass===!1?(L.side=pn,L.needsUpdate=!0,Wr(L,K,ot),L.side=_i,L.needsUpdate=!0,Wr(L,K,ot),L.side=Tn):Wr(L,K,ot)}this.compile=function(L,K,dt=null){dt===null&&(dt=L),U!==null&&U.renderStart(L,K,dt),T=xt.get(dt),T.init(K),E.push(T),dt.traverseVisible(function(at){at.isLight&&at.layers.test(K.layers)&&(T.pushLight(at),at.castShadow&&T.pushShadow(at))}),L!==dt&&L.traverseVisible(function(at){at.isLight&&at.layers.test(K.layers)&&(T.pushLight(at),at.castShadow&&T.pushShadow(at))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Ct=this.localClippingEnabled,ht=_t.init(this.clippingPlanes,Ct),ht===!0&&_t.setGlobalState(this.clippingPlanes,K),U!==null&&Pt.render(T.state.shadowsArray,dt,K);let ot=new Set;return L.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let kt=at.material;if(kt)if(Array.isArray(kt))for(let qt=0;qt<kt.length;qt++){let Bt=kt[qt];Ue(Bt,dt,K,at),ot.add(Bt)}else Ue(kt,dt,K,at),ot.add(kt)}),T=E.pop(),U!==null&&U.renderEnd(),ot},this.compileAsync=function(L,K,dt=null){let ot=this.compile(L,K,dt);return new Promise(at=>{function kt(){if(ot.forEach(function(qt){let Vt=te.get(qt).currentProgram;(Vt===void 0||Vt.isReady())&&ot.delete(qt)}),ot.size===0){at(L);return}setTimeout(kt,10)}ae.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let Ve=null;function ke(L){Ve&&Ve(L)}function Te(){Ke.stop()}function Fe(){Ke.start()}let Ke=new ip;Ke.setAnimationLoop(ke),typeof self!="undefined"&&Ke.setContext(self),this.setAnimationLoop=function(L){Ve=L,pt.setAnimationLoop(L),L===null?Ke.stop():Ke.start()},pt.addEventListener("sessionstart",Te),pt.addEventListener("sessionend",Fe),this.render=function(L,K){if(K!==void 0&&K.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;U!==null&&U.renderStart(L,K);let dt=pt.enabled===!0&&pt.isPresenting===!0,ot=O!==null&&(B===null||dt)&&O.begin(P,B);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(K),K=pt.getCamera()),L.isScene===!0&&L.onBeforeRender(P,L,K,B),T=xt.get(L,E.length),T.init(K),T.state.textureUnits=ee.getTextureUnits(),E.push(T),vt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?gt.setFromArrayCamera(K):J.setFromProjectionMatrix(vt,qn,K.reversedDepth),Ct=this.localClippingEnabled,ht=_t.init(this.clippingPlanes,Ct),w=Nt.get(L,_.length),w.init(),_.push(w),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let qt=P.xr.getDepthSensingMesh();qt!==null&&Cn(qt,K,-1/0,P.sortObjects)}Cn(L,K,0,P.sortObjects),w.finish(),U!==null&&U.updateLights(T.state.lightsArray),P.sortObjects===!0&&w.sort(lt,Mt),Wt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Wt&&q.addToRenderList(w,L),this.info.autoReset===!0&&this.info.reset(),ht===!0&&_t.beginShadows();let at=T.state.shadowsArray;if(Pt.render(at,L,K),ht===!0&&_t.endShadows(),(ot&&O.hasRenderPass())===!1){let qt=w.opaque,Bt=w.transmissive;if(T.setupLights(),K.isArrayCamera){let Vt=K.cameras;if(Bt.length>0)for(let Kt=0,ue=Vt.length;Kt<ue;Kt++){let xe=Vt[Kt];Gs(qt,Bt,L,xe)}Wt&&q.render(L);for(let Kt=0,ue=Vt.length;Kt<ue;Kt++){let xe=Vt[Kt];fi(w,L,xe,xe.viewport)}}else Bt.length>0&&Gs(qt,Bt,L,K),Wt&&q.render(L),fi(w,L,K)}B!==null&&A===0&&(ee.updateMultisampleRenderTarget(B),ee.updateRenderTargetMipmap(B)),ot&&O.end(P),L.isScene===!0&&L.onAfterRender(P,L,K),rt.resetDefaultState(),k=-1,D=null,E.pop(),E.length>0?(T=E[E.length-1],ee.setTextureUnits(T.state.textureUnits),ht===!0&&_t.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,U!==null&&U.renderEnd()};function Cn(L,K,dt,ot){if(L.visible===!1)return;if(L.layers.test(K.layers)){if(L.isGroup)dt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(K);else if(L.isLight)T.pushLight(L),L.castShadow&&T.pushShadow(L);else if(L.isSprite){let qt=K.isArrayCamera?gt:J;if(!L.frustumCulled||L.intersectsFrustum(qt)){ot&&Gt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(vt);let Bt=At.update(L),Vt=L.material;Vt.visible&&w.push(L,Bt,Vt,dt,Gt.z,null,K)}}else if(L.isMesh||L.isLine||L.isPoints){let qt=K.isArrayCamera?gt:J;if(!L.frustumCulled||L.intersectsFrustum(qt)){let Bt=At.update(L),Vt=L.material;if(ot&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Gt.copy(L.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Gt.copy(Bt.boundingSphere.center)),Gt.applyMatrix4(L.matrixWorld).applyMatrix4(vt)),Array.isArray(Vt)){let Kt=Bt.groups;for(let ue=0,xe=Kt.length;ue<xe;ue++){let Zt=Kt[ue],_e=Vt[Zt.materialIndex];_e&&_e.visible&&w.push(L,Bt,_e,dt,Gt.z,Zt,K)}}else Vt.visible&&w.push(L,Bt,Vt,dt,Gt.z,null,K)}}}let kt=L.children;for(let qt=0,Bt=kt.length;qt<Bt;qt++)Cn(kt[qt],K,dt,ot)}function fi(L,K,dt,ot){let{opaque:at,transmissive:kt,transparent:qt}=L;T.setupLightsView(dt),ht===!0&&_t.setGlobalState(P.clippingPlanes,dt),ot&&Lt.viewport(N.copy(ot)),at.length>0&&$n(at,K,dt),kt.length>0&&$n(kt,K,dt),qt.length>0&&$n(qt,K,dt),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Gs(L,K,dt,ot){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ot.id]===void 0){let Zt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ot.id]=new En(1,1,{generateMipmaps:!0,type:Zt?Gn:In,minFilter:zi,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let kt=T.state.transmissionRenderTarget[ot.id],qt=ot.viewport||N;kt.setSize(qt.z*P.transmissionResolutionScale,qt.w*P.transmissionResolutionScale);let Bt=P.getRenderTarget(),Vt=P.getActiveCubeFace(),Kt=P.getActiveMipmapLevel();P.setRenderTarget(kt),P.getClearColor(V),j=P.getClearAlpha(),j<1&&P.setClearColor(16777215,.5),P.clear(),Wt&&q.render(dt);let ue=P.toneMapping;P.toneMapping=vi;let xe=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),T.setupLightsView(ot),ht===!0&&_t.setGlobalState(P.clippingPlanes,ot),$n(L,dt,ot),ee.updateMultisampleRenderTarget(kt),ee.updateRenderTargetMipmap(kt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let _e=0,je=K.length;_e<je;_e++){let ze=K[_e],{object:Oe,geometry:gn,material:Jt,group:Mn}=ze;if(Jt.side===Tn&&Oe.layers.test(ot.layers)){let Ae=Jt.side;Jt.side=pn,Jt.needsUpdate=!0,Qu(Oe,dt,ot,gn,Jt,Mn),Jt.side=Ae,Jt.needsUpdate=!0,Zt=!0}}Zt===!0&&(ee.updateMultisampleRenderTarget(kt),ee.updateRenderTargetMipmap(kt))}P.setRenderTarget(Bt,Vt,Kt),P.setClearColor(V,j),xe!==void 0&&(ot.viewport=xe),P.toneMapping=ue}function $n(L,K,dt){let ot=K.isScene===!0?K.overrideMaterial:null;for(let at=0,kt=L.length;at<kt;at++){let qt=L[at],{object:Bt,geometry:Vt,group:Kt}=qt,ue=qt.material;ue.allowOverride===!0&&ot!==null&&(ue=ot),Bt.layers.test(dt.layers)&&Qu(Bt,K,dt,Vt,ue,Kt)}}function Qu(L,K,dt,ot,at,kt){U!==null&&at.isNodeMaterial&&U.setObject(L,at),L.onBeforeRender(P,K,dt,ot,at,kt),L.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),at.onBeforeRender(P,K,dt,ot,L,kt),at.transparent===!0&&at.side===Tn&&at.forceSinglePass===!1?(at.side=pn,at.needsUpdate=!0,P.renderBufferDirect(dt,K,ot,at,L,kt),at.side=_i,at.needsUpdate=!0,P.renderBufferDirect(dt,K,ot,at,L,kt),at.side=Tn):P.renderBufferDirect(dt,K,ot,at,L,kt),L.onAfterRender(P,K,dt,ot,at,kt)}function td(L){let K=0;for(let dt of L)dt.texture!==null&&K++;return K}function Wr(L,K,dt){K.isScene!==!0&&(K=Yt);let ot=te.get(L),at=T.state.lights,kt=T.state.shadowsArray,qt=at.state.version,Bt=bt.getParameters(L,at.state,kt,K,dt,T.state.lightProbeGridArray),Vt=bt.getProgramCacheKey(Bt),Kt=ot.programs;ot.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?K.environment:null,ot.fog=K.fog;let ue=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ot.envMap=H.get(L.envMap||ot.environment,ue),ot.envMapRotation=ot.environment!==null&&L.envMap===null?K.environmentRotation:L.envMapRotation,Kt===void 0&&(L.addEventListener("dispose",Ht),Kt=new Map,ot.programs=Kt,ot.programVariants=new Map);let xe=Kt.get(Vt);if(xe!==void 0){if(ot.currentProgram===xe&&ot.lightsStateVersion===qt)return nd(L,Bt),xe}else Bt.uniforms=bt.getUniforms(L),U!==null&&L.isNodeMaterial&&U.build(L,dt,Bt),L.onBeforeCompile(Bt,P),xe=bt.acquireProgram(Bt,Vt),Kt.set(Vt,xe),ot.uniforms=Bt.uniforms;let Zt=ot.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Zt.clippingPlanes=_t.uniform),nd(L,Bt),ot.needsLights=jm(L),ot.lightsStateVersion=qt,ot.needsLights&&(Zt.ambientLightColor.value=at.state.ambient,Zt.lightProbe.value=at.state.probe,Zt.sunLights.value=at.state.sun,Zt.sunLightShadows.value=at.state.sunShadow,Zt.directionalLights.value=at.state.directional,Zt.directionalLightShadows.value=at.state.directionalShadow,Zt.spotLights.value=at.state.spot,Zt.spotLightShadows.value=at.state.spotShadow,Zt.rectAreaLights.value=at.state.rectArea,Zt.ltc_1.value=at.state.rectAreaLTC1,Zt.ltc_2.value=at.state.rectAreaLTC2,Zt.pointLights.value=at.state.point,Zt.pointLightShadows.value=at.state.pointShadow,Zt.hemisphereLights.value=at.state.hemi,Zt.sunShadowMatrix.value=at.state.sunShadowMatrix,Zt.sunShadowCascade.value=at.state.sunShadowCascade,Zt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,Zt.spotLightMatrix.value=at.state.spotLightMatrix,Zt.spotLightMap.value=at.state.spotLightMap,Zt.pointShadowMatrix.value=at.state.pointShadowMatrix),ot.numLightProbeGrids=td(T.state.lightProbeGridArray),ot.currentProgram=xe,ot.uniformsList=null,xe}function Zm(L,K,dt,ot,at){let kt=te.get(L),qt=kt.currentProgram.id+","+ot+","+at,Bt=kt.programVariants.get(qt);return Bt===void 0?(Bt=Wr(L,K,dt),kt.programVariants.set(qt,Bt)):(kt.currentProgram=Bt,kt.uniformsList=null,kt.outputColorSpace=ot,kt.toneMapping=at),Bt}function ed(L){if(L.uniformsList===null){let K=L.currentProgram.getUniforms();L.uniformsList=Pr.seqWithValue(K.seq,L.uniforms)}return L.uniformsList}function nd(L,K){let dt=te.get(L);dt.outputColorSpace=K.outputColorSpace,dt.batching=K.batching,dt.batchingColor=K.batchingColor,dt.instancing=K.instancing,dt.instancingColor=K.instancingColor,dt.instancingMorph=K.instancingMorph,dt.skinning=K.skinning,dt.morphTargets=K.morphTargets,dt.morphNormals=K.morphNormals,dt.morphColors=K.morphColors,dt.morphTargetsCount=K.morphTargetsCount,dt.numClippingPlanes=K.numClippingPlanes,dt.numIntersection=K.numClipIntersection,dt.vertexAlphas=K.vertexAlphas,dt.vertexTangents=K.vertexTangents,dt.toneMapping=K.toneMapping}function Jm(L,K,dt,ot,at){K.isScene!==!0&&(K=Yt),ee.resetTextureUnits();let kt=K.fog,qt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?K.environment:null,Bt=B===null?P.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ve.workingColorSpace,Vt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,Kt=H.get(ot.envMap||qt,Vt),ue=ot.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,xe=!!dt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Zt=!!dt.morphAttributes.position,_e=!!dt.morphAttributes.normal,je=!!dt.morphAttributes.color,ze=vi;ot.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ze=P.toneMapping);let Oe=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,gn=Oe!==void 0?Oe.length:0,Jt=te.get(ot),Mn=T.state.lights;if(ht===!0&&(Ct===!0||L!==D)){let $e=L===D&&ot.id===k;_t.setState(ot,L,$e)}let Ae=!1,xs=!1;ot.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==Mn.state.version||at.isBatchedMesh&&Jt.batching===!1||!at.isBatchedMesh&&Jt.batching===!0||at.isBatchedMesh&&Jt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Jt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Jt.instancing===!1||!at.isInstancedMesh&&Jt.instancing===!0||at.isSkinnedMesh&&Jt.skinning===!1||!at.isSkinnedMesh&&Jt.skinning===!0||at.isInstancedMesh&&Jt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Jt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Jt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Jt.instancingMorph===!1&&at.morphTexture!==null||Jt.envMap!==Kt||ot.fog===!0&&Jt.fog!==kt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==_t.numPlanes||Jt.numIntersection!==_t.numIntersection)||Jt.vertexAlphas!==ue||Jt.vertexTangents!==xe||Jt.morphTargets!==Zt||Jt.morphNormals!==_e||Jt.morphColors!==je||Jt.morphTargetsCount!==gn||Jt.numLightProbeGrids!==td(T.state.lightProbeGridArray)?Ae=!0:(Jt.outputColorSpace!==Bt||Jt.toneMapping!==ze)&&(xs=!0):(Ae=!0,Jt.__version=ot.version);let xn=Jt.currentProgram;(Ae===!0||xs===!0)&&(xn=xs===!0?Zm(ot,K,at,Bt,ze):Wr(ot,K,at),U&&ot.isNodeMaterial&&U.onUpdateProgram(ot,xn,Jt));let ua=!1,Ji=!1,_s=!1,be=xn.getUniforms(),un=Jt.uniforms;if(Lt.useProgram(xn.program)&&(ua=!0,Ji=!0,_s=!0),ot.id!==k&&(k=ot.id,Ji=!0),ua||D!==L){Lt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),be.setValue(Z,"projectionMatrix",L.projectionMatrix),be.setValue(Z,"viewMatrix",L.matrixWorldInverse);let rn=be.map.cameraPosition;rn!==void 0&&rn.setValue(Z,Ot.setFromMatrixPosition(L.matrixWorld)),we.logarithmicDepthBuffer&&be.setValue(Z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&be.setValue(Z,"isOrthographic",L.isOrthographicCamera===!0),D!==L&&(D=L,Ji=!0,_s=!0)}if(Jt.needsLights&&(Mn.state.sunShadowMap.length>0&&be.setValue(Z,"sunShadowMap",Mn.state.sunShadowMap,ee),Mn.state.directionalShadowMap.length>0&&be.setValue(Z,"directionalShadowMap",Mn.state.directionalShadowMap,ee),Mn.state.spotShadowMap.length>0&&be.setValue(Z,"spotShadowMap",Mn.state.spotShadowMap,ee),Mn.state.pointShadowMap.length>0&&be.setValue(Z,"pointShadowMap",Mn.state.pointShadowMap,ee)),at.isSkinnedMesh){be.setOptional(Z,at,"bindMatrix"),be.setOptional(Z,at,"bindMatrixInverse");let $e=at.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),be.setValue(Z,"boneTexture",$e.boneTexture,ee))}at.isBatchedMesh&&(be.setOptional(Z,at,"batchingTexture"),be.setValue(Z,"batchingTexture",at._matricesTexture,ee),be.setOptional(Z,at,"batchingIdTexture"),be.setValue(Z,"batchingIdTexture",at._indirectTexture,ee),be.setOptional(Z,at,"batchingColorTexture"),at._colorsTexture!==null&&be.setValue(Z,"batchingColorTexture",at._colorsTexture,ee));let Kn=dt.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&yt.update(at,dt,xn),(Ji||Jt.receiveShadow!==at.receiveShadow)&&(Jt.receiveShadow=at.receiveShadow,be.setValue(Z,"receiveShadow",at.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&K.environment!==null&&(un.envMapIntensity.value=K.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=h1()),Ji){if(be.setValue(Z,"toneMappingExposure",P.toneMappingExposure),Jt.needsLights&&Km(un,_s),kt&&ot.fog===!0&&Dt.refreshFogUniforms(un,kt),Dt.refreshMaterialUniforms(un,ot,ct,ft,T.state.transmissionRenderTarget[L.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let $e=y,rn=0;for(let Ei of T.state.lightProbeGridArray)Ei.texture!==null&&($e.textures[rn]=Ei.texture,$e.min[rn]=Ei.boundingBox.min,$e.max[rn]=Ei.boundingBox.max,$e.resolution[rn]=Ei.resolution,rn++);for(let Ei in $e)$e[Ei].length=rn;un.probesSH.value=$e.textures,un.probesMin.value=$e.min,un.probesMax.value=$e.max,un.probesResolution.value=$e.resolution}Pr.upload(Z,ed(Jt),un,ee)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Pr.upload(Z,ed(Jt),un,ee),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&be.setValue(Z,"center",at.center),be.setValue(Z,"modelViewMatrix",at.modelViewMatrix),be.setValue(Z,"normalMatrix",at.normalMatrix),be.setValue(Z,"modelMatrix",at.matrixWorld),ot.uniformsGroups!==void 0){let $e=ot.uniformsGroups;for(let rn=0,Ei=$e.length;rn<Ei;rn++){let sd=$e[rn];ut.update(sd,xn),ut.bind(sd,xn)}}return xn}function Km(L,K){L.ambientLightColor.needsUpdate=K,L.lightProbe.needsUpdate=K,L.sunLights.needsUpdate=K,L.sunLightShadows.needsUpdate=K,L.directionalLights.needsUpdate=K,L.directionalLightShadows.needsUpdate=K,L.pointLights.needsUpdate=K,L.pointLightShadows.needsUpdate=K,L.spotLights.needsUpdate=K,L.spotLightShadows.needsUpdate=K,L.rectAreaLights.needsUpdate=K,L.hemisphereLights.needsUpdate=K}function jm(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(L,K,dt){let ot=te.get(L);ot.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),te.get(L.texture).__webglTexture=K,te.get(L.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:dt,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,K){let dt=te.get(L);dt.__webglFramebuffer=K,dt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(L,K=0,dt=0){B=L,R=K,A=dt;let ot=null,at=!1,kt=!1;if(L){let Bt=te.get(L);if(Bt.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(Z.FRAMEBUFFER,Bt.__webglFramebuffer),N.copy(L.viewport),z.copy(L.scissor),$=L.scissorTest,Lt.viewport(N),Lt.scissor(z),Lt.setScissorTest($),k=-1;return}else if(Bt.__webglFramebuffer===void 0)ee.setupRenderTarget(L);else if(Bt.__hasExternalTextures)ee.rebindTextures(L,te.get(L.texture).__webglTexture,te.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ue=L.depthTexture;if(Bt.__boundDepthTexture!==ue){if(ue!==null&&te.has(ue)&&(L.width!==ue.image.width||L.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(L)}}let Vt=L.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(kt=!0);let Kt=te.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Kt[K])?ot=Kt[K][dt]:ot=Kt[K],at=!0):L.samples>0&&ee.useMultisampledRTT(L)===!1?ot=te.get(L).__webglMultisampledFramebuffer:Array.isArray(Kt)?ot=Kt[dt]:ot=Kt,N.copy(L.viewport),z.copy(L.scissor),$=L.scissorTest}else N.copy(Et).multiplyScalar(ct).floor(),z.copy(nt).multiplyScalar(ct).floor(),$=Q;if(dt!==0&&(ot=M),Lt.bindFramebuffer(Z.FRAMEBUFFER,ot)&&Lt.drawBuffers(L,ot),Lt.viewport(N),Lt.scissor(z),Lt.setScissorTest($),at){let Bt=te.get(L.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+K,Bt.__webglTexture,dt)}else if(kt){let Bt=K;for(let Vt=0;Vt<L.textures.length;Vt++){let Kt=te.get(L.textures[Vt]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Vt,Kt.__webglTexture,dt,Bt)}}else if(L!==null&&dt!==0){let Bt=te.get(L.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Bt.__webglTexture,dt)}k=-1};function id(L){let K=te.get(L);return(K.__readFormat!==L.format||K.__readType!==L.type)&&(K.__readFormat=L.format,K.__readType=L.type,K.__formatReadable=we.textureFormatReadable(L.format),K.__typeReadable=we.textureTypeReadable(L.type)),K}this.readRenderTargetPixels=function(L,K,dt,ot,at,kt,qt,Bt=0){if(!(L&&L.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&qt!==void 0&&(Vt=Vt[qt],Array.isArray(Vt)&&(Vt=Vt[0])),Vt){Lt.bindFramebuffer(Z.FRAMEBUFFER,Vt);try{let Kt=L.textures[Bt],ue=Kt.format,xe=Kt.type;L.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Bt);let Zt=id(Kt);if(Zt.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=L.width-ot&&dt>=0&&dt<=L.height-at&&Z.readPixels(K,dt,ot,at,Y.convert(ue),Y.convert(xe),kt)}finally{let Kt=B!==null?te.get(B).__webglFramebuffer:null;Lt.bindFramebuffer(Z.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(L,K,dt,ot,at,kt,qt,Bt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&qt!==void 0&&(Vt=Vt[qt],Array.isArray(Vt)&&(Vt=Vt[0])),Vt)if(K>=0&&K<=L.width-ot&&dt>=0&&dt<=L.height-at){Lt.bindFramebuffer(Z.FRAMEBUFFER,Vt);let Kt=L.textures[Bt],ue=Kt.format,xe=Kt.type;L.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Bt);let Zt=id(Kt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,_e),Z.bufferData(Z.PIXEL_PACK_BUFFER,kt.byteLength,Z.STREAM_READ),Z.readPixels(K,dt,ot,at,Y.convert(ue),Y.convert(xe),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let je=B!==null?te.get(B).__webglFramebuffer:null;Lt.bindFramebuffer(Z.FRAMEBUFFER,je);let ze=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Tf(Z,ze,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,_e),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,kt),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(_e),Z.deleteSync(ze),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,K=null,dt=0){let ot=Math.pow(2,-dt),at=Math.floor(L.image.width*ot),kt=Math.floor(L.image.height*ot),qt=K!==null?K.x:0,Bt=K!==null?K.y:0;ee.setTexture2D(L,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,dt,0,0,qt,Bt,at,kt),Lt.unbindTexture()},this.copyTextureToTexture=function(L,K,dt=null,ot=null,at=0,kt=0){let qt,Bt,Vt,Kt,ue,xe,Zt,_e,je,ze=L.isCompressedTexture?L.mipmaps[kt]:L.image;if(dt!==null)qt=dt.max.x-dt.min.x,Bt=dt.max.y-dt.min.y,Vt=dt.isBox3?dt.max.z-dt.min.z:1,Kt=dt.min.x,ue=dt.min.y,xe=dt.isBox3?dt.min.z:0;else{let be=Math.pow(2,-at);qt=Math.floor(ze.width*be),Bt=Math.floor(ze.height*be),L.isDataArrayTexture?Vt=ze.depth:L.isData3DTexture?Vt=Math.floor(ze.depth*be):Vt=1,Kt=0,ue=0,xe=0}ot!==null?(Zt=ot.x,_e=ot.y,je=ot.z):(Zt=0,_e=0,je=0);let Oe=Y.convert(K.format),gn=Y.convert(K.type),Jt;K.isData3DTexture?(ee.setTexture3D(K,0),Jt=Z.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ee.setTexture2DArray(K,0),Jt=Z.TEXTURE_2D_ARRAY):(ee.setTexture2D(K,0),Jt=Z.TEXTURE_2D),Lt.activeTexture(Z.TEXTURE0),Lt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,K.flipY),Lt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Lt.pixelStorei(Z.UNPACK_ALIGNMENT,K.unpackAlignment);let Mn=Lt.getParameter(Z.UNPACK_ROW_LENGTH),Ae=Lt.getParameter(Z.UNPACK_IMAGE_HEIGHT),xs=Lt.getParameter(Z.UNPACK_SKIP_PIXELS),xn=Lt.getParameter(Z.UNPACK_SKIP_ROWS),ua=Lt.getParameter(Z.UNPACK_SKIP_IMAGES);Lt.pixelStorei(Z.UNPACK_ROW_LENGTH,ze.width),Lt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ze.height),Lt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Kt),Lt.pixelStorei(Z.UNPACK_SKIP_ROWS,ue),Lt.pixelStorei(Z.UNPACK_SKIP_IMAGES,xe);let Ji=L.isDataArrayTexture||L.isData3DTexture,_s=K.isDataArrayTexture||K.isData3DTexture;if(L.isDepthTexture){let be=te.get(L),un=te.get(K),Kn=te.get(be.__renderTarget),$e=te.get(un.__renderTarget);Lt.bindFramebuffer(Z.READ_FRAMEBUFFER,Kn.__webglFramebuffer),Lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let rn=0;rn<Vt;rn++)Ji&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,te.get(L).__webglTexture,at,xe+rn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,te.get(K).__webglTexture,kt,je+rn)),Z.blitFramebuffer(Kt,ue,Kt+qt,ue+Bt,Zt,_e,Zt+qt,_e+Bt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Lt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(at!==0||L.isRenderTargetTexture||te.has(L)){let be=te.get(L),un=te.get(K);Lt.bindFramebuffer(Z.READ_FRAMEBUFFER,v),Lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,S);for(let Kn=0;Kn<Vt;Kn++)Ji?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,be.__webglTexture,at,xe+Kn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,be.__webglTexture,at),_s?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,un.__webglTexture,kt,je+Kn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,un.__webglTexture,kt),at!==0?Z.blitFramebuffer(Kt,ue,Kt+qt,ue+Bt,Zt,_e,Zt+qt,_e+Bt,Z.COLOR_BUFFER_BIT,Z.NEAREST):_s?Z.copyTexSubImage3D(Jt,kt,Zt,_e,je+Kn,Kt,ue,qt,Bt):Z.copyTexSubImage2D(Jt,kt,Zt,_e,Kt,ue,qt,Bt);Lt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else _s?L.isDataTexture||L.isData3DTexture?Z.texSubImage3D(Jt,kt,Zt,_e,je,qt,Bt,Vt,Oe,gn,ze.data):K.isCompressedArrayTexture?Z.compressedTexSubImage3D(Jt,kt,Zt,_e,je,qt,Bt,Vt,Oe,ze.data):Z.texSubImage3D(Jt,kt,Zt,_e,je,qt,Bt,Vt,Oe,gn,ze):L.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,kt,Zt,_e,qt,Bt,Oe,gn,ze.data):L.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,kt,Zt,_e,ze.width,ze.height,Oe,ze.data):Z.texSubImage2D(Z.TEXTURE_2D,kt,Zt,_e,qt,Bt,Oe,gn,ze);Lt.pixelStorei(Z.UNPACK_ROW_LENGTH,Mn),Lt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ae),Lt.pixelStorei(Z.UNPACK_SKIP_PIXELS,xs),Lt.pixelStorei(Z.UNPACK_SKIP_ROWS,xn),Lt.pixelStorei(Z.UNPACK_SKIP_IMAGES,ua),kt===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&Z.generateMipmap(Jt),Lt.unbindTexture()},this.initRenderTarget=function(L){te.get(L).__webglFramebuffer===void 0&&ee.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ee.setTextureCube(L,0):L.isData3DTexture?ee.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ee.setTexture2DArray(L,0):ee.setTexture2D(L,0),Lt.unbindTexture()},this.resetState=function(){R=0,A=0,B=null,Lt.reset(),rt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var cn={none:{en:"Empty",ko:"\uBE44\uC6C0",w:0,kw:0,crew:0,len:0,h:0},gun127:{en:"Main gun, 127 mm class",ko:"\uC8FC\uD3EC 127 mm\uAE09",w:38,kw:60,crew:4,len:9,h:2,kind:"gun",cal:127},gun76:{en:"Gun, 76 mm class",ko:"\uD568\uD3EC 76 mm\uAE09",w:8,kw:30,crew:3,len:6,h:1.6,kind:"gun",cal:76},gun57:{en:"Gun, 57 mm class",ko:"\uD568\uD3EC 57 mm\uAE09",w:7,kw:25,crew:2,len:5,h:1.4,kind:"gun",cal:57},gun40:{en:"Gun, 40 mm class",ko:"\uD568\uD3EC 40 mm\uAE09",w:3.5,kw:12,crew:2,len:4,h:1.1,kind:"gun",cal:40},rws30:{en:"Remote weapon station, 30 mm",ko:"\uC6D0\uACA9 \uBB34\uC7A5, 30 mm",w:1.5,kw:6,crew:1,len:2.5,h:.8,kind:"rws"},rws12:{en:"Remote weapon station, 12.7 mm",ko:"\uC6D0\uACA9 \uBB34\uC7A5, 12.7 mm",w:.4,kw:2,crew:0,len:1.5,h:.5,kind:"rws",small:!0},ciws:{en:"Close-in weapon system",ko:"\uADFC\uC811 \uBC29\uC5B4 \uBB34\uAE30",w:6,kw:40,crew:1,len:4,h:1.6,kind:"ciws"},ram:{en:"Short-range SAM launcher",ko:"\uB2E8\uAC70\uB9AC \uB300\uACF5 \uBBF8\uC0AC\uC77C \uBC1C\uC0AC\uB300",w:6,kw:20,crew:1,len:4,h:1.5,kind:"sam"},vls16:{en:"Vertical launcher, 16 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 16\uC140",w:45,kw:40,crew:2,len:6,h:-1.5,kind:"vls",cells:16},vls32:{en:"Vertical launcher, 32 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 32\uC140",w:90,kw:70,crew:3,len:10,h:-1.5,kind:"vls",cells:32},vls64:{en:"Vertical launcher, 64 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 64\uC140",w:180,kw:120,crew:4,len:18,h:-1.5,kind:"vls",cells:64},vls48:{en:"Vertical launcher, 48 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 48\uC140",w:135,kw:95,crew:3,len:14,h:-1.5,kind:"vls",cells:48},vls80:{en:"Vertical launcher, 80 cells",ko:"\uC218\uC9C1 \uBC1C\uC0AC\uB300 80\uC140",w:225,kw:150,crew:5,len:22,h:-1.5,kind:"vls",cells:80},ssm4:{en:"Anti-ship missiles, 4 canisters",ko:"\uB300\uD568 \uBBF8\uC0AC\uC77C 4\uBC1C",w:7,kw:8,crew:0,len:6,h:1.2,kind:"ssm",n:4},ssm8:{en:"Anti-ship missiles, 8 canisters",ko:"\uB300\uD568 \uBBF8\uC0AC\uC77C 8\uBC1C",w:14,kw:12,crew:1,len:7,h:1.2,kind:"ssm",n:8},radar2d:{en:"Rotating search radar",ko:"\uD68C\uC804\uC2DD \uD0D0\uC0C9 \uB808\uC774\uB354",w:4,kw:60,crew:2,len:0,h:1.2,kind:"radar"},aesa:{en:"Fixed 4-face AESA radar",ko:"\uACE0\uC815\uC2DD 4\uBA74 AESA \uB808\uC774\uB354",w:28,kw:650,crew:6,len:0,h:2.5,kind:"aesa"},spy:{en:"4 radar faces on the deckhouse + tripod mast",ko:"\uC0C1\uBD80\uAD6C\uC870 4\uBA74 \uB808\uC774\uB354 + \uC0BC\uAC01 \uB9C8\uC2A4\uD2B8",w:60,kw:900,crew:12,len:0,h:1.5,kind:"spy"},navrad:{en:"Navigation radar only",ko:"\uD56D\uD574 \uB808\uC774\uB354\uB9CC",w:.4,kw:4,crew:0,len:0,h:.6,kind:"nav",small:!0},eoir:{en:"Electro-optical director",ko:"\uC804\uC790\uAD11\uD559 \uCD94\uC801 \uC7A5\uBE44",w:.6,kw:3,crew:1,len:1.5,h:.6,kind:"eoir",small:!0},sonarH:{en:"Hull-mounted sonar",ko:"\uC120\uCCB4 \uACE0\uC815 \uC18C\uB098",w:22,kw:110,crew:3,len:0,h:0,kind:"sonar"},sonarT:{en:"Towed array sonar",ko:"\uC608\uC778 \uC18C\uB098",w:26,kw:90,crew:3,len:6,h:.8,kind:"towed"},sonarHT:{en:"Hull + towed sonar",ko:"\uC120\uCCB4 + \uC608\uC778 \uC18C\uB098",w:48,kw:200,crew:5,len:6,h:.5,kind:"sonarboth"},heli:{en:"Helicopter deck + hangar",ko:"\uD5EC\uAE30 \uAC11\uD310 + \uACA9\uB0A9\uACE0",w:130,kw:80,crew:18,len:34,h:3,kind:"heli"},helideck:{en:"Helicopter deck only",ko:"\uD5EC\uAE30 \uAC11\uD310\uB9CC",w:40,kw:20,crew:4,len:20,h:.5,kind:"helideck"},uav:{en:"UAV deck + small hangar",ko:"\uBB34\uC778\uAE30 \uAC11\uD310 + \uC18C\uD615 \uACA9\uB0A9\uACE0",w:25,kw:25,crew:4,len:14,h:1.8,kind:"uav"},rhib:{en:"Boats (RHIB) \xD72",ko:"\uACE0\uC18D \uB2E8\uC815 \xD72",w:7,kw:10,crew:0,len:9,h:2,kind:"rhib"},tt3:{en:"Torpedo tubes \xD72 triple",ko:"\uC5B4\uB8B0 \uBC1C\uC0AC\uAD00 3\uC5F0\uC7A5 \xD72",w:5,kw:6,crew:1,len:3,h:.8,kind:"tt"},decoy:{en:"Decoy launchers \xD74",ko:"\uAE30\uB9CC\uCCB4 \uBC1C\uC0AC\uB300 \xD74",w:2,kw:3,crew:0,len:2,h:.5,kind:"decoy"},bay:{en:"Mission bay (2 containers)",ko:"\uC784\uBB34 \uBAA8\uB4C8 \uACF5\uAC04 (\uCEE8\uD14C\uC774\uB108 2\uAC1C)",w:40,kw:50,crew:4,len:14,h:1.3,kind:"bay"}},Us=[{id:"A",en:"Fore deck (A)",ko:"\uC55E\uAC11\uD310 (A)",opts:["none","gun127","gun76","gun57","gun40","rws30","rws12","ram","vls16","vls32"]},{id:"B",en:"Raised deck before bridge (B)",ko:"\uD568\uAD50 \uC55E \uC0C1\uAC11\uD310 (B)",opts:["none","vls16","vls32","vls48","vls64","ciws","ram","gun40","rws30","ssm4","ssm8"]},{id:"BR",en:"Bridge roof",ko:"\uD568\uAD50 \uC9C0\uBD95",opts:["none","eoir","ciws","rws30","rws12"]},{id:"M",en:"Mast",ko:"\uB9C8\uC2A4\uD2B8",opts:["navrad","radar2d","aesa","spy"]},{id:"M1",en:"Midships, forward",ko:"\uC911\uC559\uBD80 \uC55E",opts:["none","ssm4","ssm8","vls16","vls32","ciws","ram","bay"]},{id:"M2",en:"Midships, aft",ko:"\uC911\uC559\uBD80 \uB4A4",opts:["none","ssm4","ssm8","vls16","vls32","vls64","vls80","ram","bay"]},{id:"SD",en:"Ship sides",ko:"\uC120\uCE21",opts:["none","rhib","tt3","decoy"],multi:!0},{id:"H",en:"Hangar roof",ko:"\uACA9\uB0A9\uACE0 \uC9C0\uBD95",opts:["none","ciws","ram","gun40","rws30"]},{id:"AF",en:"Aft deck",ko:"\uB4B7\uAC11\uD310",opts:["none","heli","helideck","uav","bay","gun76","gun57","rws30","vls16"]},{id:"SN",en:"Sonar",ko:"\uC18C\uB098",opts:["none","sonarH","sonarT","sonarHT"]}],Dr={codad:{en:"Diesel (CODAD)",ko:"\uB514\uC824 (CODAD)",tPerMW:14,sfc:205,eta:.62},codag:{en:"Diesel + gas turbine (CODAG)",ko:"\uB514\uC824 + \uAC00\uC2A4\uD130\uBE48 (CODAG)",tPerMW:9,sfc:215,eta:.62},cogag:{en:"Gas turbines (COGAG)",ko:"\uAC00\uC2A4\uD130\uBE48 (COGAG)",tPerMW:7,sfc:260,eta:.62},iep:{en:"Integrated electric",ko:"\uD1B5\uD569 \uC804\uAE30 \uCD94\uC9C4",tPerMW:13,sfc:210,eta:.6},jet:{en:"Diesel + waterjets",ko:"\uB514\uC824 + \uC6CC\uD130\uC81C\uD2B8",tPerMW:10,sfc:210,eta:.62},steam:{en:"Steam turbines (oil-fired)",ko:"\uC99D\uAE30 \uD130\uBE48 (\uC911\uC720)",tPerMW:22,sfc:330,eta:.62},nuclear:{en:"Nuclear steam turbines",ko:"\uC6D0\uC790\uB825 \uC99D\uAE30 \uD130\uBE48",tPerMW:55,sfc:0,eta:.62}},pp={mono:{en:"Monohull",ko:"\uB2E8\uB3D9\uC120"},cat:{en:"Catamaran",ko:"\uC30D\uB3D9\uC120"},tri:{en:"Trimaran",ko:"\uC0BC\uB3D9\uC120"}},Mu={haze:{en:"Haze grey",ko:"\uD5E4\uC774\uC988 \uADF8\uB808\uC774",hull:"#8e979f",deck:"#5b636b"},dark:{en:"Dark grey",ko:"\uB2E4\uD06C \uADF8\uB808\uC774",hull:"#5f676e",deck:"#3d4349"},blue:{en:"Blue grey",ko:"\uBE14\uB8E8 \uADF8\uB808\uC774",hull:"#71808f",deck:"#4a5561"},light:{en:"Light grey",ko:"\uB77C\uC774\uD2B8 \uADF8\uB808\uC774",hull:"#b5bcc2",deck:"#6b737a"},black:{en:"Stealth black",ko:"\uC2A4\uD154\uC2A4 \uBE14\uB799",hull:"#2f3439",deck:"#25292d"}},Os={usv:{en:"Unmanned surface vessel",ko:"\uBB34\uC778 \uC218\uC0C1\uC815",hull:"mono",L:16,B:4.4,D:2.3,vmax:35,vcr:15,range:600,prop:"jet",crewless:!0,paint:"dark",eq:{A:"rws12",BR:"eoir",M:"navrad",SD:[]}},patrol:{en:"Coastal patrol boat",ko:"\uC5F0\uC548 \uACBD\uBE44\uC815",hull:"mono",L:45,B:8,D:4.6,vmax:30,vcr:15,range:1500,prop:"jet",paint:"haze",eq:{A:"gun40",BR:"eoir",M:"radar2d",M2:"rws12",SD:["rhib"]}},corvette:{en:"Corvette",ko:"\uCD08\uACC4\uD568",hull:"mono",L:90,B:12,D:7.4,vmax:28,vcr:15,range:4e3,prop:"codad",paint:"haze",eq:{A:"gun76",B:"ram",BR:"eoir",M:"radar2d",M1:"ssm8",SD:["rhib","tt3","decoy"],AF:"uav",SN:"sonarH"}},frigate:{en:"Frigate",ko:"\uD638\uC704\uD568",hull:"mono",L:130,B:16,D:10,vmax:28,vcr:16,range:4500,prop:"codag",paint:"haze",eq:{A:"gun127",B:"vls16",BR:"eoir",M:"aesa",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}},destroyer:{en:"Destroyer",ko:"\uAD6C\uCD95\uD568",hull:"mono",L:165,B:20,D:12.5,vmax:30,vcr:18,range:6e3,prop:"cogag",paint:"blue",eq:{A:"gun127",B:"vls64",BR:"ciws",M:"aesa",M1:"ssm8",M2:"vls32",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}},trimaran:{en:"Littoral trimaran",ko:"\uC5F0\uC548 \uC804\uD22C \uC0BC\uB3D9\uC120",hull:"tri",L:120,B:30,D:9,vmax:40,vcr:18,range:3500,prop:"jet",paint:"light",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"bay",H:"ram",AF:"heli",SD:["rhib","decoy"]}},cat:{en:"Fast attack catamaran",ko:"\uACE0\uC18D \uC30D\uB3D9 \uBBF8\uC0AC\uC77C\uC815",hull:"cat",L:40,B:12,D:4.5,vmax:38,vcr:18,range:1200,prop:"jet",paint:"black",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"ssm4",SD:["decoy"]}}};var mn=[.1,.22,.36,.5,.64,.78,.9],bc=mn.length,Yn=(n,t,e)=>Math.max(t,Math.min(e,n)),u1=.42,d1=.96,Zn={Cp:[.52,.74],Cm:[.62,.94],lcb:[-6,2],cwp:[0,.86],wT:[.3,.98],tT:[0,.6],iE:[0,30],rake:[0,2.5],sheer:[0,.5],flare:[0,.6],fore:[.04,.3],bump:[-.7,1.5]};function Fr(n,t){let e={Cp:.62,Cm:.8,lcb:-2,cwp:0,iE:0,wT:.72,tT:.22,rake:.9,sheer:.16,flare:.22,fore:.12};return t<50&&(e={...e,Cp:.66,Cm:.76,lcb:-4,wT:.84,tT:.42,rake:.7,sheer:.12,flare:.15,fore:.16}),n==="cat"&&(e={...e,Cp:.64,Cm:.74,lcb:-3,wT:.7,tT:.36}),n==="tri"&&(e={...e,Cp:.6,Cm:.76,lcb:-2.5,wT:.62,tT:.28,rake:.4}),e.sac=new Array(bc).fill(0),e.wl=new Array(bc).fill(0),e.lock=!0,e}function xp(n){let t=[[.18,.54],[.25,.56],[.3,.59],[.35,.615],[.4,.635],[.45,.645],[.5,.65],[.8,.65]],e=t[t.length-1][1];for(let s=1;s<t.length;s++)if(n<=t[s][0]){let[r,o]=t[s-1],[a,l]=t[s];e=o+(l-o)*Yn((n-r)/(a-r),0,1);break}let i=Yn(-(n-.2)*12,-5,.5);return{Cp:Math.round(e*1e3)/1e3,lcb:Math.round(i*10)/10}}var f1=1;function p1(n,t,e,i,s,r,o){let a=i*s*n*t*e,l=n*(1-i+.06*i*o/(4*i-1)),c=Math.exp(-Math.pow(n/t,.80856)*Math.pow(1-r,.30484)*Math.pow(Math.max(.01,1-i-.0225*o),.6367)*Math.pow(l/t,.34574)*Math.pow(100*a/(n*n*n),.16302));return Yn(1+89*c,4,30)}var m1=n=>Yn((n-.62)*2.2,0,.26),Zo=(n,t)=>n<=0?1:n>=1?0:Math.pow(Math.cos(Math.PI/2*n),2*t),g1=.14;function Jo(n){return!n||!n.some(t=>t)?null:t=>{let e=0;for(let i=0;i<bc;i++)if(n[i]){let s=(t-mn[i])/g1;e+=n[i]*Math.exp(-s*s)}return e*(1-Math.exp(-((t/.07)**2)))}}var yc=.03,x1=n=>n<=1-yc?n:n>=1+yc?1:n-(n-(1-yc))**2/(4*yc),_1=(n,t,e)=>(n>e-.03&&(n=n>=e+.03?e:n-(n-(e-.03))**2/(4*.03)),n<t+.03&&(n=n<=t-.03?t:n+(t+.03-n)**2/(4*.03)),n),Nr=.5,Mc=.8,_p=n=>n<=0?0:n>=1?1:n*n*(3-2*n),mp=(n,t)=>1-Math.pow(1-n,t/(1-t)),gp=(n,t)=>{if(t>=.5){let e=(t-.5)*6;return e*n*(2-n)+(1-e)*n}return Math.pow(n,1/t-1)},v1=n=>n>=.5?1-(n-.5)*6:1/n-1;function Su(n,t){if(n<=0)return 0;if(n>=1)return 1;if(t>=Mc)return mp(n,t);if(t<=Nr)return gp(n,t);let e=_p((t-Nr)/(Mc-Nr));return e*mp(n,t)+(1-e)*gp(n,t)}function y1(n){if(n>=Mc)return 0;let t=v1(n);return n<=Nr?t:(1-_p((n-Nr)/(Mc-Nr)))*t}function b1(n){let t=n.F,e=n.L,i=n.D,s=Yn(n.Td,.05*i,.95*i),r=t.sheer,o=t.rake,a=i*(1+r),l=Math.max(.6*e,e-o*(a-s)),c=l,h=t.Cm,u=m1(t.Cp),d=.5-u/2,f=.5+u/2,p=Math.min(.5,u+.1),x=.5-p/2,g=.5+p/2,m=t.wT,b=t.tT,I=Yn(b*m,0,.9),y=t.sac||[],w=t.wl||[],T=1-o*s/c,_=Math.min(1-t.fore,T-.02),E=_-2*T+1,O=2*(T-_),P=lt=>{if(lt<=_)return 1;if(lt>=1)return 0;let Mt;return Math.abs(E)<1e-9?Mt=(lt-_)/O:Mt=(-O+Math.sqrt(Math.max(0,O*O-4*E*(_-lt))))/(2*E),1-Mt*Mt},F=null,U=null,M=(lt,Mt,Et)=>lt>=d&&lt<=f?1:lt>f?Zo((lt-f)/(1-f),Mt):I+(1-I)*Zo((d-lt)/d,Et),v=t.iE>0?t.iE:p1(c,n.b,s,t.Cp,h,t.cwp>0?t.cwp:.74,t.lcb),S=Yn(Math.tan(v*Math.PI/180)*(1-g)*c/(n.b/2*(Math.PI/2)),0,1),R=(lt,Mt,Et)=>{if(lt>=x&&lt<=g)return 1;if(lt>g){let nt=(lt-g)/(1-g);return(1-S)*Zo(nt,Math.max(.5,Mt))+S*Zo(nt,.5)}return m+(1-m)*Zo((x-lt)/x,Et)};function A(lt,Mt){let Et=Math.max(0,R(lt,Mt.qf,Mt.qa)*(U?1+U(lt):1)/(Mt.nW||1)),nt=Math.max(0,M(lt,Mt.pf,Mt.pa)*(F?1+F(lt):1)/(Mt.nA||1));if(Et<1e-5||nt<1e-6)return{a:0,w:Et,t:lt>.5?P(lt):0,sg:.5};let Q;if(lt<=.5?Q=x1(nt/Et):Q=P(lt),Q<1e-5)return{a:0,w:Et,t:Q,sg:.5};let J=_1(nt*h/(Et*Q),u1,d1);return{a:J*Et*Q/h,w:Et,t:Q,sg:J}}let B=160;function k(lt){let Mt=0,Et=0,nt=0;for(let Q=0;Q<=B;Q++){let J=Q/B,gt=Q===0||Q===B?1:Q%2?4:2,ht=A(J,lt);Mt+=gt*ht.a,Et+=gt*ht.a*J,nt+=gt*ht.w}return Mt/=3*B,Et/=3*B,nt/=3*B,{Cp:Mt,lcb:(Et/Math.max(1e-9,Mt)-.5)*100,Cwp:nt}}let D={Cp:t.Cp,lcb:t.lcb,Cwp:t.cwp>0?t.cwp:null},N=lt=>{if(lt.nA=1,lt.nW=1,!F&&!U)return lt;let Mt=0,Et=0;for(let nt=0;nt<=120;nt++){let Q=nt/120;F&&(Mt=Math.max(Mt,M(Q,lt.pf,lt.pa)*(1+F(Q)))),U&&(Et=Math.max(Et,R(Q,lt.qf,lt.qa)*(1+U(Q))))}return lt.nA=Math.max(1,Mt),lt.nW=Math.max(1,Et),lt},z=lt=>{let Mt={pf:lt?lt.pf:1,pa:lt?lt.pa:1,k:lt?lt.k:.6};Mt.qf=Mt.k*Mt.pf,Mt.qa=Mt.k*Mt.pa;let Et=(Q,J,gt)=>{let ht=N({pf:Q,pa:J,k:gt,qf:gt*Q,qa:gt*J});return Object.assign(ht,k(ht))},nt=()=>{if(D.Cwp==null){Mt.k=f1;return}let Q=Math.log(.05),J=Math.log(4);for(let gt=0;gt<28;gt++){let ht=(Q+J)/2;Et(Mt.pf,Mt.pa,Math.exp(ht)).Cwp>D.Cwp?Q=ht:J=ht}Mt.k=Math.exp((Q+J)/2)};for(let Q=0;Q<5;Q++){nt();let J=[Math.log(Mt.pf),Math.log(Mt.pa)];for(let gt=0;gt<12;gt++){let ht=Et(Math.exp(J[0]),Math.exp(J[1]),Mt.k),Ct=[ht.Cp-D.Cp,(ht.lcb-D.lcb)/100];if(Math.abs(Ct[0])<2e-5&&Math.abs(Ct[1])<2e-5)break;let vt=.001,Ot=Et(Math.exp(J[0]+vt),Math.exp(J[1]),Mt.k),Gt=Et(Math.exp(J[0]),Math.exp(J[1]+vt),Mt.k),Yt=[[(Ot.Cp-ht.Cp)/vt,(Gt.Cp-ht.Cp)/vt],[(Ot.lcb-ht.lcb)/100/vt,(Gt.lcb-ht.lcb)/100/vt]],Wt=Yt[0][0]*Yt[1][1]-Yt[0][1]*Yt[1][0];if(Math.abs(Wt)<1e-12)break;let oe=(Yt[1][1]*Ct[0]-Yt[0][1]*Ct[1])/Wt,Z=(-Yt[1][0]*Ct[0]+Yt[0][0]*Ct[1])/Wt,ye=Math.max(Math.abs(oe),Math.abs(Z));ye>.6&&(oe*=.6/ye,Z*=.6/ye),J=[Yn(J[0]-oe,Math.log(.25),Math.log(6)),Yn(J[1]-Z,Math.log(.25),Math.log(6))]}Mt.pf=Math.exp(J[0]),Mt.pa=Math.exp(J[1])}return nt(),Mt.qf=Mt.k*Mt.pf,Mt.qa=Mt.k*Mt.pa,N(Mt)},$=z(),V=y.some(lt=>lt),j=w.some(lt=>lt),tt=null,ft=null;if(V||j)if(t.lock===!1)F=V?Jo(y):null,U=j?Jo(w):null,$=N($);else{let lt=(Q,J)=>{let gt=Q.some(ht=>ht)?Jo(Q):null;return ht=>{let Ct=Math.sin(2*Math.PI*ht);return(gt?gt(ht):0)+J[0]*Ct*Ct+(J[1]||0)*Ct*Math.abs(Ct)}},Mt=(Q,J,gt)=>{let ht=new Array(Q).fill(0);for(let Ct=0;Ct<10;Ct++){J(ht);let vt=gt();if(vt.every(Wt=>Math.abs(Wt)<1e-6))break;let Ot=vt.map(()=>new Array(Q).fill(0)),Gt=.01;for(let Wt=0;Wt<Q;Wt++){let oe=ht.slice();oe[Wt]+=Gt,J(oe),gt().forEach((Z,ye)=>{Ot[ye][Wt]=(Z-vt[ye])/Gt})}let Yt;if(Q===1)Yt=[vt[0]/(Ot[0][0]||1e-12)];else{let Wt=Ot[0][0]*Ot[1][1]-Ot[0][1]*Ot[1][0]||1e-12;Yt=[(Ot[1][1]*vt[0]-Ot[0][1]*vt[1])/Wt,(-Ot[1][0]*vt[0]+Ot[0][0]*vt[1])/Wt]}for(let Wt=0;Wt<Q;Wt++)ht[Wt]=Yn(ht[Wt]-Yt[Wt],-.8,.8)}return J(ht),ht},Et=V?y:new Array(bc).fill(0);j&&(D.Cwp!=null?ft=Mt(1,Q=>{U=lt(w,Q),$=N($)},()=>[k($).Cwp-D.Cwp]):(U=Jo(w),$=N($))),F=V?Jo(y):null,tt=Mt(2,Q=>{F=lt(Et,Q),$=N($)},()=>{let Q=k($);return[Q.Cp-D.Cp,(Q.lcb-D.lcb)/100]});let nt=k($);(Math.abs(nt.Cp-D.Cp)>2e-5||Math.abs(nt.lcb-D.lcb)>.002||D.Cwp!=null&&Math.abs(nt.Cwp-D.Cwp)>2e-5)&&($=z($))}let ct=k($);return{iE:v,beta:S,L:e,D:i,Td:s,xs:l,Lwl:c,Cm:h,rake:o,sheer:r,Dbow:a,uff:_,uc:T,aT:I,wT:m,tT:b,S:$,got:ct,tgt:D,compA:tt,compW:ft,station:lt=>A(lt,$),tF:P,flare:t.flare}}function Sc(n){let t=Object.assign({x0:0,y0:0,z0:0},n),e=b1({L:t.L,b:t.b,D:t.D,Td:t.Td,F:t.F}),i=t.L,s=t.D,r=t.b/2,o=e.Td,a=e.xs,l=e.rake,c=Yn(1-1.2*e.flare,.25,1),h=321,u=i/(h-1),d=new Float64Array(h),f=new Float64Array(h),p=new Float64Array(h),x=new Float64Array(h),g=new Float64Array(h),m=F=>e.station(F).w,b=(F,U,M)=>(F+U+Math.sqrt((F-U)*(F-U)+M*M))/2;for(let F=0;F<h;F++){let U=F*u;if(U<=a){let R=e.station(U/a);f[F]=r*R.w,d[F]=o*(1-R.t),p[F]=R.sg}else f[F]=0,d[F]=l>1e-6?o+(U-a)/l:1e9,p[F]=.5;let M=U/i,v=r*Math.pow(Math.max(0,m(Math.min(1,M*1))),c),S=.02*r*Math.min(1,5*(1-Math.max(v,f[F])/r))+1e-9;x[F]=Math.min(r,b(v,f[F],S)),g[F]=s*(1+e.sheer*Math.pow(Math.max(0,(M-.5)/.5),2))}let I=(F,U)=>{let M=Yn(U/u,0,h-1),v=Math.min(h-2,Math.floor(M)),S=M-v;return F[v]+(F[v+1]-F[v])*S},y=F=>s*(1+e.sheer*Math.pow(Math.max(0,(F-.5)/.5),2)),w=F=>{if(F>=o)return Math.min(i,a+l*(F-o));let U=Math.sqrt(Math.max(0,F/o));return a*((1-U)*(1-U)*e.uff+2*U*(1-U)*e.uc+U*U)};function T(F,U){if(F<0||F>i)return 0;let M=I(d,F);if(U<M)return 0;let v=I(g,F);if(U>v+1e-9||F>a&&F>w(U)+1e-9)return 0;let S=I(f,F);if(U<=o){if(S<=0)return 0;let tt=o-M;return tt<=1e-9?S:S*Su((U-M)/tt,I(p,F))}let R=Math.max(o,M),A=I(x,F),B=v-R;if(B<=1e-9)return S;let k=o-M,D=U-R,N=S>0&&k>1e-9?S*y1(I(p,F))/k:0,z=1.2*Math.max(0,A-S)/B,$=.15*z+1e-6;N=(N+z-Math.sqrt((N-z)*(N-z)+$*$))/2;let V=D/B,j=1-V;return S+(A-S)*V*V+N*B*V*j*j*j*j}let _=F=>Math.min(I(d,F*i),y(F)),E=Math.atan(r*m(.98)/(.02*a))*180/Math.PI,O={iEset:e.iE,beta:e.beta,Td:o,Lwl:a,xs:a,target:e.tgt,got:e.got,Cm:e.Cm,iE:E,aT:e.aT,solver:e.S,uff:e.uff};return Object.assign(t,{hb:T,deckH:y,keel:_,stemX:w,lwlAt:F=>{let U=0;if(F<I(d,0)){let M=0,v=a*.5;for(let S=0;S<30;S++){let R=(M+v)/2;I(d,R)>F?M=R:v=R}U=v}return[U,w(F)]},form:O,curves:{station:e.station,xs:a}})}var Bs=[0,.15,.3,.45,.6,.75,.9],M1=["rake","cut","sheer","flare","qAft","qMid","qFwd"];function S1(n,t){let e=n.length,i=[],s=new Array(e);for(let r=0;r<e-1;r++)i.push((t[r+1]-t[r])/(n[r+1]-n[r]));s[0]=i[0],s[e-1]=i[e-2];for(let r=1;r<e-1;r++)s[r]=i[r-1]*i[r]<=0?0:(i[r-1]+i[r])/2;for(let r=0;r<e-1;r++){if(i[r]===0){s[r]=s[r+1]=0;continue}let o=s[r]/i[r],a=s[r+1]/i[r],l=o*o+a*a;if(l>9){let c=3/Math.sqrt(l);s[r]=c*o*i[r],s[r+1]=c*a*i[r]}}return r=>{if(r<=n[0])return t[0];if(r>=n[e-1])return t[e-1];let o=0;for(;r>n[o+1];)o++;let a=n[o+1]-n[o],l=(r-n[o])/a,c=l*l,h=c*l;return(2*h-3*c+1)*t[o]+(h-2*c+l)*a*s[o]+(-2*h+3*c)*t[o+1]+(h-c)*a*s[o+1]}}function w1(n){return Bs.map(t=>t<.4?n+(1-n)*Math.sin(Math.PI/2*(t/.4)):t<.56?1:Math.pow(Math.cos(Math.PI/2*((t-.56)/.44)),.95))}function Vi(n){let t=Object.assign({x0:0,y0:0,z0:0,tw:.78,rake:.9,sheer:.16,flare:.22,qMid:6,qFwd:1.3,qAft:3,cut:.45},n),e=t.D,i=t.L,s=t.b/2,r=u=>e*(1+t.sheer*Math.pow(Math.max(0,(u-.5)/.5),2)),o=u=>u<.14?e*.4*t.cut*Math.pow(1-u/.14,1.6):0,a=r(1),l=Array.isArray(t.plan)&&t.plan.length===Bs.length?S1([...Bs,1],[...t.plan.map(u=>Math.min(1,Math.max(0,u))),0]):null,c=u=>i-t.rake*a*Math.max(0,1-u/a);function h(u,d){if(u<0||u>i)return 0;let f=u/i,p=o(f),x=r(f);if(d<p||d>x+1e-9)return 0;let g=c(d);if(u>g)return 0;let m=u/g,b=o(0),I=t.tw*Math.sqrt(Math.min(1,Math.max(0,(d-b)/(.35*e)))),y;l?y=Math.max(0,l(m)-(t.tw-I)*Math.max(0,1-m/.4)):m<.4?y=I+(1-I)*Math.sin(Math.PI/2*(m/.4)):m<.56?y=1:y=Math.pow(Math.cos(Math.PI/2*((m-.56)/.44)),.95);let w=Math.min(1,Math.max(0,(d-p)/(x-p))),T=f>.5?t.qMid+(t.qFwd-t.qMid)*Math.min(1,(f-.5)/.4):t.qAft+(t.qMid-t.qAft)*Math.min(1,f/.45),_=1-Math.pow(1-w,T),E=Math.max(0,(f-.45)/.55);return _*=1+t.flare*E*Math.max(0,w-.45),Math.max(0,s*y*_)}return Object.assign(t,{hb:h,deckH:r,keel:o,stemX:c})}function vp(n,t){let e=Object.assign({tw:.78,rake:.9,sheer:.16,flare:.22,qMid:6,qFwd:1.3,qAft:3,cut:.45},t<50?{tw:.9,rake:.7,sheer:.12,flare:.15,qMid:4,qFwd:1.5,qAft:2.2,cut:.2}:{},n==="cat"?{qMid:3,qAft:2,tw:.75}:n==="tri"?{qMid:3.2,qAft:2.2,tw:.7,rake:.4}:{});return{plan:w1(e.tw),rake:e.rake,cut:e.cut,sheer:e.sheer,flare:e.flare,qAft:e.qAft,qMid:e.qMid,qFwd:e.qFwd}}function ds(n,t,e,i,s,r){if(r&&r.F){let c=h=>Sc({L:t,D:i,Td:r.Td,F:r.F,...h});if(n==="cat"){let h=e*.3,u=e/2-h/2;return[c({b:h,y0:-u}),c({b:h,y0:u})]}if(n==="tri"){let h=ds(n,t,e,i);return h[0]=c({b:Math.min(e*.4,t/8)}),h}return[c({b:e})]}let a=t<50?{tw:.9,rake:.7,sheer:.12,flare:.15,qMid:4,qFwd:1.5,qAft:2.2,cut:.2}:{},l=s&&Array.isArray(s.plan)?Object.assign({plan:s.plan,tw:s.plan[0]},...M1.filter(c=>isFinite(s[c])).map(c=>({[c]:+s[c]}))):{};if(s&&Array.isArray(s.plan)){if(n==="cat"){let c=e*.3,h=e/2-c/2;return[-1,1].map(u=>Vi({...a,L:t,b:c,D:i,y0:u*h,qMid:3,qAft:2,tw:.75,...l}))}if(n==="tri"){let c=ds(n,t,e,i);return c[0]=Vi({...a,L:t,b:Math.min(e*.4,t/8),D:i,qMid:3.2,qAft:2.2,tw:.7,rake:.4,...l}),c}return[Vi({...a,L:t,b:e,D:i,...l})]}if(n==="cat"){let c=e*.3,h=e/2-c/2;return[Vi({...a,L:t,b:c,D:i,y0:-h,qMid:3,qAft:2,tw:.75}),Vi({...a,L:t,b:c,D:i,y0:h,qMid:3,qAft:2,tw:.75})]}if(n==="tri"){let c=Math.min(e*.4,t/8),h=t*.38,u=Math.max(1,e*.07),d=e/2-u/2,f=i*.62,p=i-f;return[Vi({...a,L:t,b:c,D:i,qMid:3.2,qAft:2.2,tw:.7,rake:.4}),Vi({L:h,b:u,D:f,x0:t*.06,y0:-d,z0:p,qMid:2,qFwd:1.2,qAft:1.6,tw:.6,sheer:.05,flare:0,rake:.6,cut:0}),Vi({L:h,b:u,D:f,x0:t*.06,y0:d,z0:p,qMid:2,qFwd:1.2,qAft:1.6,tw:.6,sheer:.05,flare:0,rake:.6,cut:0})]}return[Vi({...a,L:t,b:e,D:i})]}function wu(n,t,e=70,i=36){let s=0,r=0,o=0,a=0,l=0,c=0,h=0,u=0,d=0,f=1e9,p=-1e9;for(let b of n){let I=e,y=i,w=b.L/I,T=t-b.z0;if(T<=0)continue;let _=0,E=0,O=0,P=0,F=1e9,U=-1e9,M=0;for(let v=0;v<I;v++){let S=(v+.5)*w,R=T/y,A=0,B=0,k=0,D=null,N=0;for(let $=0;$<=y;$++){let V=Math.min(T,$*R),j=b.hb(S,V);if($<y){let tt=($+.5)*R,ft=b.hb(S,tt);A+=2*ft*R,B+=2*ft*R*tt}D!==null&&(j>0||D>0)&&(k+=2*Math.hypot(j-D,V-N)),D===null&&j>0&&(k+=2*j),D=j,N=V}s+=A*w,r+=(B+A*b.z0)*w,o+=A*w*(b.x0+S),h+=k*w;let z=b.hb(S,Math.min(T,b.deckH(S/b.L))*.999);z>0&&(F=Math.min(F,S),U=Math.max(U,S),M=Math.max(M,2*z)),_+=2*z*w,E+=2*z*w*(b.x0+S),O+=(2/3*Math.pow(z,3)+2*z*b.y0*b.y0)*w,P+=2*z*w*Math.pow(b.x0+S,2)}if(a+=_,l+=O,c+=P,o+=0,b.lwlAt){let[v,S]=b.lwlAt(T);u=Math.max(u,S-v),f=Math.min(f,b.x0+v),p=Math.max(p,b.x0+S)}else U>F&&(u=Math.max(u,U-F+w),f=Math.min(f,b.x0+F),p=Math.max(p,b.x0+U));d+=M,o+=0,b._mxw=E}if(s<=0)return{V:0,disp:0};let x=r/s,g=l/s,m=o/s;return{V:s,disp:s*1.025,KB:x,BM:g,LCB:m,Awp:a,S:h*1.02,Lwl:u,Bwl:d,T:t,xa:f}}function E1(n,t,e){return n<t-.02?e.anti:n<t+e.bt?e.boot:e.hull}function Eu(n,t,e,i){let s=new $t,r=new ne(e.hull),o=new ne("#1d2024"),a=new ne("#7a2b23"),l={hull:r,boot:o,anti:a,bt:ge.clamp(.25+n[0].L*.004,.35,.95)};for(let c of n){let d=[],f=[],p=[],x=S=>{let R=S/g,A=R*c.L,B=c.keel(R),k=c.deckH(R),D=[];for(let z=0;z<=30;z++){let $=B+(k-B)*(z/30);D.push({z:$,c:E1(c.z0+$,t,l),o:1})}let N=z=>Math.min(k,Math.max(B,z-c.z0));return D.push({z:N(t-.02),c:l.anti,o:0},{z:N(t-.02),c:l.boot,o:2},{z:N(t+l.bt),c:l.boot,o:0},{z:N(t+l.bt),c:l.hull,o:2}),D.sort((z,$)=>z.z-$.z||z.o-$.o),D.map(({z,c:$})=>[A,c.hb(A,Math.min(k,z)),z,$])},g=96,m=[];for(let S=0;S<=96;S++)m.push(x(S));let b=35*2;m.forEach(S=>{for(let R of[1,-1])for(let[A,B,k,D]of S)d.push(c.x0+A,c.z0+k,c.y0+R*B),f.push(D.r,D.g,D.b)});for(let S=0;S<96;S++)for(let R=0;R<2;R++)for(let A=0;A<34;A++){let B=S*b+R*35+A,k=B+b,D=B+1,N=k+1;R===0?p.push(B,k,D,k,N,D):p.push(B,D,k,k,D,N)}let I=new Re;I.setAttribute("position",new ce(d,3)),I.setAttribute("color",new ce(f,3)),I.setIndex(p),I.computeVertexNormals();let y=new Me(I,i.hull);y.castShadow=!0,y.receiveShadow=!0,s.add(y);let w=m[0],T=[],_=[],E=[];w.forEach(([S,R,A,B])=>{for(let k of[1,-1])T.push(c.x0,c.z0+A,c.y0+k*R),_.push(B.r,B.g,B.b)});for(let S=0;S<34;S++){let R=S*2,A=R+1,B=R+2,k=R+3;E.push(R,B,A,A,B,k)}let O=new Re;O.setAttribute("position",new ce(T,3)),O.setAttribute("color",new ce(_,3)),O.setIndex(E),O.computeVertexNormals();let P=new Me(O,i.hull);P.castShadow=!0,s.add(P);let F=[],U=[];m.forEach(S=>{let[R,A,B]=S[34];F.push(c.x0+R,c.z0+B,c.y0+A,c.x0+R,c.z0+B,c.y0-A)});for(let S=0;S<96;S++){let R=S*2;U.push(R,R+2,R+1,R+1,R+2,R+3)}let M=new Re;M.setAttribute("position",new ce(F,3)),M.setIndex(U),M.computeVertexNormals();let v=new Me(M,i.deck);v.receiveShadow=!0,v.castShadow=!0,s.add(v)}return s}function Tu(n,t,e=44,i=70,s=36){let r=[];for(let o=1;o<=e;o++)r.push(wu(n,t*o/e,i,s));return r}function Au(n,t){if(t<=n[0].disp)return{...n[0]};for(let e=1;e<n.length;e++){let i=n[e-1],s=n[e];if(s.disp>=t){let r=(t-i.disp)/Math.max(1e-9,s.disp-i.disp),o={};for(let a in s)o[a]=typeof s[a]=="number"?i[a]+(s[a]-i[a])*r:s[a];return o}}return{...n[n.length-1],sunk:!0}}var wc=1025,T1=119e-8,Ru=9.81,A1=n=>.075/Math.pow(Math.log10(n)-2,2);function yp(n,t,e,i=24){let s=e-n.z0;if(s<=0)return 0;let r=0,o=s/i;for(let a=0;a<i;a++)r+=2*n.hb(t,(a+.5)*o)*o;return r}function Ko(n,t){if(n.length>1&&n[0].y0===0&&n[0].form)return Ko([n[0]],wu([n[0]],t.T));let e=n[0],i=n[0].y0!==0?n.length:1,s=0;for(let x=1;x<40;x++)s=Math.max(s,yp(e,e.L*x/40,t.T));let r=yp(e,.001,t.T),o=t.V/i,a=t.Lwl,l=n.length>1&&i===1?Math.min(t.Bwl,e.b):t.Bwl/i,c=s/Math.max(1e-6,l*t.T),h=o/Math.max(1e-6,s*a),u=o/Math.max(1e-6,a*l*t.T),d=Math.min(.95,t.Awp/i/Math.max(1e-6,a*l)),f=e.lwlAt?e.x0+e.lwlAt(t.T-e.z0)[0]:e.x0+Math.max(0,(e.L-a)*.02),p=(t.LCB-(f+a/2))/a*100;return{L:a,B:l,T:t.T,vol:o,Am:s,AT:r,Cm:c,Cp:h,Cb:u,Cwp:d,lcb:p,S:t.S/i}}function bp(n,t){let{L:e,B:i,T:s,vol:r,Cm:o,Cwp:a,lcb:l,S:c}=t,h=Math.min(.85,Math.max(.5,t.Cp)),u=n/Math.sqrt(Ru*e),d=r/(e*i*s),f=e*(1-h+.06*h*l/(4*h-1)),p=.93+.487118*Math.pow(i/e,1.06806)*Math.pow(s/e,.46106)*Math.pow(e/f,.121563)*Math.pow(e*e*e/r,.36486)*Math.pow(1-h,-.604247),x=.5*wc*n*n*c*A1(n*e/T1),g=1+89*Math.exp(-Math.pow(e/i,.80856)*Math.pow(1-a,.30484)*Math.pow(Math.max(.01,1-h-.0225*l),.6367)*Math.pow(f/i,.34574)*Math.pow(100*r/(e*e*e),.16302)),m=i/e,b=m<.11?.229577*Math.pow(m,.33333):m<.25?m:.5-.0625*e/i,I=2223105*Math.pow(b,3.78613)*Math.pow(s/i,1.07961)*Math.pow(Math.max(1,90-g),-1.37565),y=t.AT||0,w=1,T=1-.8*y/(i*s*o),_=h<.8?8.07981*h-13.8673*h*h+6.984388*h*h*h:1.73014-.7067*h,E=.0140407*e/s-1.75254*Math.cbrt(r)/e-4.79323*m-_,O=e*e*e/r,P=O<512?-1.69385:O>1726.91?0:-1.69385+(e/Math.cbrt(r)-8)/2.36,F=e/i<12?1.446*h-.03*e/i:1.446*h-.36,U=V=>P*.4*Math.exp(-.034*Math.pow(V,-3.29)),M=6919.3*Math.pow(o,-1.3346)*Math.pow(r/(e*e*e),2.00977)*Math.pow(Math.max(.1,e/i-2),1.40692),v=-7.2035*Math.pow(m,.326869)*Math.pow(s/i,.605375),S=r*wc*Ru,R=V=>I*w*T*S*Math.exp(E*Math.pow(V,-.9)+U(V)*Math.cos(F/(V*V))),A=V=>M*w*T*S*Math.exp(v*Math.pow(V,-.9)+U(V)*Math.cos(F/(V*V))),B;u<.4?B=R(u):u>.55?B=A(u):B=R(.4)+(10*u-4)*(A(.55)-R(.4))/1.5;let k=0;if(y>0){let V=n/Math.sqrt(2*Ru*y/(i+i*a));k=.5*wc*n*n*y*(V<5?.2*(1-.2*V):0)}let D=Math.min(s/e,.04),N=.006*Math.pow(e+100,-.16)-.00205+.003*Math.sqrt(e/7.5)*Math.pow(d,4)*w*(.04-D),z=.5*wc*n*n*c*N,$=.04*x;return{Fn:u,k1:p,iE:g,RF:x,RW:B,RTR:k,RA:z,R:x*p+B+k+z+$}}var R1=1025,C1=119e-8,P1=9.81;function I1(n,t,e){let i=t*.5144,s=Math.max(n.Lwl,1),r=i/Math.sqrt(P1*s),o=i*s/C1,a=.075/Math.pow(Math.log10(o)-2,2),l=e==="cat"?.25:e==="tri"?.2:.15,c=e==="cat"?2:1,h=e==="tri"?n.V*.85:n.V/c,u=Math.cbrt(h)/s,d=r<.5?.0042*Math.pow(r/.5,3):.0042*Math.pow(.5/r,2),f=Math.pow(u/.125,2),p=r<=.5?f:1+(f-1)*Math.max(0,(1-r)/.5);d*=p*(e==="mono"||r>.7?1:1.1);let x=r>.9&&e==="mono"?5e-4:0,g=a*(1+l)+4e-4+d+x,m=.5*R1*n.S*i*i*g;return{Fn:r,Cf:a,Cw:d,Ct:g,R:m,PE:m*i/1e3}}function Ec(n,t,e,i){let s=I1(t,e,i);if(i!=="mono")return Object.assign(s,{method:"emp"});let r=e*.5144,o=bp(r,Ko(n,t)),a=o.R*r/1e3,l=Math.min(1,Math.max(0,(s.Fn-.55)/.15));return Object.assign(s,{PE:a*(1-l)+s.PE*l,R:o.R*(1-l)+s.R*l,method:l===0?"holtrop":l===1?"emp":"blend"})}function L1(n){if(n.hv!==2)return null;let t=Fr(n.hull,n.L),e=n.form||{};for(let i in e)t[i]=Array.isArray(e[i])?e[i].slice():e[i];return t}function Wi(n){let t=L1(n);if(!t)return Mp(n,ds(n.hull,n.L,n.B,n.D,n.lines));let e=(o,a)=>Mp(a?Object.assign({},n,{_fast:!0}):n,ds(n.hull,n.L,n.B,n.D,null,{F:t,Td:o})),i=n._Td||n.D*(n.hull==="mono"?.45:.55);if(n._fast){n._Td||(i=e(i,!0).h.T);let o=e(i,!0);return o.Td=i,o.form=o.parts[0].form,o.F=t,o}n._Td||(i=e(i,!0).h.T);let s=e(i,!1),r=null;for(let o=0;o<5&&Math.abs(s.h.T-i)>.001*i;o++){let a=s.h.T-i,l=s.h.T;r&&Math.abs(a-r.g)>1e-9&&(l=i-a*(i-r.Td)/(a-r.g)),r={Td:i,g:a},i=Math.min(n.D*.95,Math.max(n.D*.05,l)),s=e(i,!1)}return s.Td=i,s.form=s.parts[0].form,s.F=t,s}function Mp(n,t){let e=Dr[n.prop],i=n.hull==="cat"?.72*n.B:n.hull==="tri"?.45*n.B:n.B,s=n.L*i*n.D,r=n.L>=55&&n.hull==="mono",o=(r?.075:.05)*(n.kStruct||1),a=.4+.6*Math.min(1,n.L/80),l=[];for(let O in n.eq){let P=n.eq[O];(Array.isArray(P)?P:[P]).forEach(F=>{F&&F!=="none"&&cn[F]&&l.push({slot:O,id:F,...cn[F]})})}let c=n.extra||[],h=c.filter(O=>!O.dw),u=c.filter(O=>O.dw),d=l.reduce((O,P)=>O+P.w,0),f=h.reduce((O,P)=>O+P.w,0),p=l.reduce((O,P)=>O+P.kw,0)+c.reduce((O,P)=>O+(P.kw||0),0),x=l.reduce((O,P)=>O+P.crew,0)+c.reduce((O,P)=>O+(P.crew||0),0),g=u.reduce((O,P)=>O+P.w,0),m=n._fast?Tu(t,n.D*1.25,18,28,14):Tu(t,n.D*1.25),b=Math.max(5,.42*s*1.025*.5),I=null,y=null;for(let O=0;O<9;O++){I=Au(m,b);let P=Ec(t,I,n.vmax,n.hull),F=Ec(t,I,n.vcr,n.hull),U=P.PE/e.eta*1.15,M=F.PE/e.eta*1.15,v=n.crewless?0:Math.round(6+.018*b),S=n.crewless?0:v+x,R=40+.22*b+S*2.5,A=(R+p)*1.2,B=Math.max(20,Math.ceil(A/2/10)*10),k=n.L<30?2:3,D=n.range/n.vcr,N=(M+.6*(R+p*.5))*e.sfc*D/1e6*1.1,z={struct:o*s,outfit:(r?.042:.032)*s*(n.kStruct||1),mach:e.tPerMW*a*U/1e3+1,elec:.045*B*k+1,equip:d,special:f,accom:S*1.3};z.margin=.08*(z.struct+z.outfit+z.mach+z.elec+z.equip+z.special+z.accom);let $=z.struct+z.outfit+z.mach+z.elec+z.equip+z.special+z.accom+z.margin,V={fuel:N,crew:S*.3+S*.03*Math.min(45,D/24),water:S*.15*10,misc:.01*$+g},j=V.fuel+V.crew+V.water+V.misc,tt=$+j;if(y={W:z,dwt:V,light:$,dw:j,disp:tt,Pinst:U,Pcr:M,rMax:P,rCr:F,crew:S,hotel:R,elecPeak:A,genEach:B,nGen:k,fuel:N,hours:D},Math.abs(tt-b)<.2){b=tt;break}b=.5*b+.5*tt}I=Au(m,y.disp),y.h=I,y.parts=t,y.eq=l,y.extra=c;let w=n.D,T=n.L<50?2.6:n.L<100?5.4:8,_=[[y.W.struct,.6*w+.08*T],[y.W.outfit,.62*w],[y.W.mach,.33*w],[y.W.elec,.45*w],[y.W.accom,.8*w],[y.W.margin,.62*w],[y.dwt.fuel,.22*w],[y.dwt.crew+y.dwt.water+y.dwt.misc,.5*w]];c.forEach(O=>_.push([O.w,O.z])),l.forEach(O=>{let P=w+O.h;O.slot==="M"&&(P=w+T+Math.min(18,.07*n.L)*.8+O.h),(O.slot==="BR"||O.slot==="H")&&(P=w+T*.8+O.h),O.kind==="sonar"&&(P=.1*w),_.push([O.w,P])});let E=_.reduce((O,[P])=>O+P,0);return y.KG=_.reduce((O,[P,F])=>O+P*F,0)/E+.25,y.GM=I.KB+I.BM-y.KG-.1,y.Cb=I.V/Math.max(1e-6,I.Lwl*I.Bwl*I.T),y.freeboard=w-I.T,y.Fn=y.rMax.Fn,y.kwPerT=y.Pinst/y.disp,y.endurance=y.hours/24,y.checks=D1(n,y),y}function D1(n,t){let e=[],i=(u,d,f,p)=>e.push({id:u,ok:d,val:f,warn:!!p}),s=Math.max(.5,.012*n.L+.4);i("sink",!t.h.sunk&&t.h.T<n.D*.8,t.h.T),i("freeboard",t.freeboard>=s,s);let r=Math.max(.35,.045*(n.hull==="mono"?n.B:n.B*.3));i("gm",t.GM>=r,r,n.hull==="mono"&&t.GM>.16*n.B),i("power",t.kwPerT<45,t.kwPerT,t.kwPerT>30);let o=n.hull==="mono"&&n.L>60&&t.Fn>.6;i("speed",!o,t.Fn,t.Fn>.45&&t.Fn<.6&&n.L>60);let a=n.eq.AF,l=a==="heli"?n.L>=90&&n.B>=12.5:a==="helideck"?n.L>=70:a==="uav"?n.L>=38:!0;i("aviation",l,a),i("fuel",t.fuel/t.disp<.25,t.fuel/t.disp,t.fuel/t.disp>.18);let c=t.eq.filter(u=>["A","B","M1","M2","AF"].includes(u.slot)).reduce((u,d)=>u+d.len+2,0),h=.62*n.L*(n.hull==="mono"?1:1.1);return i("space",c<=h,{need:c,avail:h},c>.9*h),e}function $i(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Re;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Sp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=Sp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Sp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new On(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Tc=7.85;function N1(n,t){let e=t.cit*n.L,i=2*e*t.hb*t.tb*Tc,s=e*n.B*.9*t.td*Tc,r=t.nb*Math.PI*t.db*t.hbb*t.tbb*Tc,o=2*n.B*t.hb*t.tb*.9*Tc;return Math.round(i+s+r+o+t.ct)}var Jn={aegis:{ko:"\uC774\uC9C0\uC2A4 \uAD6C\uCD95\uD568",en:"Aegis destroyer",icon:"\u2726",kd:"\uC0C1\uBD80\uAD6C\uC870 4\uBA74 \uB808\uC774\uB354, \uC55E\uB4A4 \uC218\uC9C1\uBC1C\uC0AC\uAD00",ed:"Radar faces on the deckhouse, launchers fore and aft",variants:{sejong:{ko:"\uC138\uC885\uB300\uC655\uAE09 \uB2EE\uC740\uAF34",en:"Sejong the Great-like",type:"combatant",ref:{full:1e4,std:7650,L:166,B:21.4,T:6.25,note:{ko:"1\uCC28\uBD84 \uAE30\uC900. \uAE30\uC900 \uBC30\uC218\uB7C9 7,650 t, \uB9CC\uC7AC 10,000 t",en:"Batch I. 7,650 t standard, 10,000 t full load"},src:"https://en.wikipedia.org/wiki/Sejong_the_Great-class_destroyer"},look:{house:.3,funnelGap:.035,levels:4},d:{hull:"mono",L:162,B:21.4,D:14,vmax:30,vcr:18,range:5500,prop:"cogag",paint:"blue",num:"991",form:{flare:.3,sheer:.2,rake:1.3},eq:{A:"gun127",B:"vls48",BR:"ciws",M:"spy",M1:"ssm8",M2:"vls80",SD:["rhib","tt3","decoy"],H:"ram",AF:"heli",SN:"sonarHT"}}},burke:{ko:"\uC54C\uB808\uC774\uBC84\uD06C\uAE09 \uB2EE\uC740\uAF34",en:"Arleigh Burke-like",type:"combatant",ref:{full:9700,L:155.3,B:20,T:9.4,note:{ko:"Flight IIA \uAE30\uC900, \uB9CC\uC7AC 9,700 t. \uD758\uC218\uB294 \uC18C\uB098 \uB3D4\uAE4C\uC9C0",en:"Flight IIA, 9,700 t full load. Draught to the sonar dome"},src:"https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer"},look:{split:!0,house:.17,funnelGap:.13,aftUp:!0},d:{hull:"mono",L:152,B:20,D:13.2,vmax:31,vcr:20,range:4400,prop:"cogag",paint:"haze",num:"79",form:{flare:.5,sheer:.4,rake:1.8},eq:{A:"gun127",B:"vls32",BR:"none",M:"spy",M2:"vls64",SD:["rhib","tt3","decoy"],H:"ciws",AF:"heli",SN:"sonarHT"}}}}},frigate:{ko:"\uD638\uC704\uD568",en:"Frigate",icon:"\u25C6",kd:"\uD5EC\uAE30\xB7\uC18C\uB098\xB7\uB300\uD568 \uBBF8\uC0AC\uC77C\uC744 \uACE0\uB974\uAC8C",ed:"Helicopter, sonar and missiles in a mid-size hull",variants:{daegu:{ko:"\uB300\uAD6C\uAE09 \uB2EE\uC740\uAF34",en:"Daegu-like",type:"combatant",ref:{full:3600,light:3100,L:122,B:14,T:4,note:{ko:"\uACBD\uD558 3,100 t, \uB9CC\uC7AC 3,600 t",en:"3,100 t light, 3,600 t full load"},src:"https://en.wikipedia.org/wiki/Daegu-class_frigate"},d:{hull:"mono",L:120,B:14.2,D:9.6,vmax:30,vcr:16,range:4500,prop:"iep",paint:"haze",num:"818",form:{flare:.16,sheer:.12,rake:.9},eq:{A:"gun127",B:"vls16",BR:"eoir",M:"radar2d",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ram",AF:"heli",SN:"sonarHT"}}}}},carrier:{ko:"\uD56D\uACF5\uBAA8\uD568",en:"Aircraft carrier",icon:"\u25AD",kd:"\uACBD\uC0AC \uAC11\uD310, \uC544\uC77C\uB79C\uB4DC, \uD568\uC7AC\uAE30",ed:"Angled deck, island, air wing",variants:{nimitz:{ko:"\uB2C8\uBBF8\uCE20\uAE09 \uB2EE\uC740\uAF34",en:"Nimitz-like",type:"carrier",ref:{full:104e3,L:332.8,Lwl:317,B:40.8,Bfd:76.8,T:11.3,note:{ko:"\uB9CC\uC7AC \uC57D 101,600~106,300 t, \uBE44\uD589\uAC11\uD310 \uD3ED 76.8 m",en:"About 101,600 to 106,300 t full load, flight deck 76.8 m wide"},src:"https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier"},look:{island:.57,islandL:.085,ford:!1,elev:[["s",.62],["s",.53],["s",.33],["p",.2]],cats:4,deck:76.8},d:{hull:"mono",L:318,B:40.8,D:30,vmax:30,vcr:20,range:2e4,prop:"nuclear",paint:"haze",num:"68",eq:{},form:{Cp:.7,Cm:.94,lcb:-1,cwp:.84,wT:.92,sheer:.04,flare:.3,rake:1.4}},extra:n=>wp(n,76.8,64)},ford:{ko:"\uD3EC\uB4DC\uAE09 \uB2EE\uC740\uAF34",en:"Gerald R. Ford-like",type:"carrier",ref:{full:101600,L:333,B:41,Bfd:78,T:12,note:{ko:"\uB9CC\uC7AC \uC57D 100,000 LT(101,600 t), \uBE44\uD589\uAC11\uD310 \uD3ED 78 m",en:"About 100,000 long tons (101,600 t) full load, flight deck 78 m wide"},src:"https://en.wikipedia.org/wiki/Gerald_R._Ford-class_aircraft_carrier"},look:{island:.68,islandL:.06,ford:!0,elev:[["s",.6],["s",.5],["p",.2]],cats:4,deck:78},d:{hull:"mono",L:318,B:41,D:30,vmax:30,vcr:20,range:2e4,prop:"nuclear",paint:"haze",num:"78",eq:{},form:{Cp:.7,Cm:.94,lcb:-1,cwp:.84,wT:.92,sheer:.04,flare:.3,rake:1.4}},extra:n=>wp(n,78,70)}}},lhd:{ko:"\uAC15\uC2B5\uC0C1\uB959\uD568",en:"Amphibious assault ship",icon:"\u25AC",kd:"\uACE7\uC740 \uBE44\uD589\uAC11\uD310, \uD5EC\uAE30, \uC6F0 \uB3C5",ed:"Straight flight deck, helicopters, well deck",variants:{dokdo:{ko:"\uB3C5\uB3C4\uAE09 \uB2EE\uC740\uAF34",en:"Dokdo-like",type:"lhd",ref:{full:19500,light:14300,L:199,B:31,T:7,note:{ko:"\uACBD\uD558 14,300 t, \uB9CC\uC7AC 19,500 t (\uBCF8\uBB38\uC5D0\uB294 14,000 / 18,000 t\uC73C\uB85C\uB3C4 \uB098\uC640\uC694)",en:"14,300 t light, 19,500 t full load (the article text also gives 14,000 / 18,000 t)"},src:"https://en.wikipedia.org/wiki/Dokdo-class_amphibious_assault_ship"},look:{island:.52,islandL:.2,spots:5,elev:[["c",.12],["c",.7]],funnels:2,deck:31},d:{hull:"mono",L:194,B:31,D:21,vmax:23,vcr:18,range:1e4,prop:"codad",paint:"haze",num:"6111",eq:{},kStruct:.62,form:{Cp:.64,Cm:.92,lcb:-1.5,sheer:.03,flare:.12,rake:1}},extra:n=>Ep(n,31,10,1500,720)},wasp:{ko:"\uC640\uC2A4\uD504\uAE09 \uB2EE\uC740\uAF34",en:"Wasp-like",type:"lhd",ref:{full:41150,L:257,B:31.8,Bfd:42.7,T:8.1,note:{ko:"\uB9CC\uC7AC 40,500 LT(41,150 t), \uBE44\uD589\uAC11\uD310 \uD3ED \uC57D 42.7 m",en:"40,500 long tons (41,150 t) full load, flight deck about 42.7 m wide"},src:"https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship"},look:{island:.5,islandL:.14,spots:9,elev:[["p",.48],["s",.3]],funnels:2,deck:42.7,jets:!0},d:{hull:"mono",L:250,B:31.8,D:23,vmax:22,vcr:18,range:9500,prop:"steam",paint:"haze",num:"1",eq:{},kStruct:.72,form:{Cp:.66,Cm:.94,lcb:-1.5,cwp:.82,wT:.9,sheer:.03,flare:.25,rake:1}},extra:n=>Ep(n,42.7,30,2500,1690)}}},sub:{ko:"\uC7A0\uC218\uD568",en:"Submarine",icon:"\u25CF",kd:"\uD568\uAD50\uD0D1, \uC2ED\uC790\uD615 \uAF2C\uB9AC, \uC218\uC9C1\uBC1C\uC0AC\uAD00",ed:"Sail, cross-shaped tail, vertical launchers",variants:{kss3:{ko:"\uB3C4\uC0B0\uC548\uCC3D\uD638\uAE09 \uB2EE\uC740\uAF34",en:"Dosan Ahn Changho-like",type:"sub",ref:{surf:3358,sub:3750,L:83.5,B:9.6,T:7.62,vs:12,vd:20,note:{ko:"1\uCC28\uBD84 \uAE30\uC900. \uC218\uC0C1 3,358 t, \uC218\uC911 3,750 t, \uC218\uC911 20\uB178\uD2B8",en:"Batch I. 3,358 t surfaced, 3,750 t submerged, 20 kn submerged"},src:"https://en.wikipedia.org/wiki/Dosan_Ahn_Changho-class_submarine"},look:{sail:.66,vls:6},d:{hull:"mono",L:83.5,B:9.6,D:9.6,vmax:20,vcr:8,range:1e4,prop:"iep",paint:"black",num:"083",eq:{}}}}},bb:{ko:"\uC804\uD568",en:"Battleship",icon:"\u25B2",kd:"3\uC5F0\uC7A5 \uAC70\uD3EC 3\uAE30, \uD568\uAD50\uD0D1, \uB450\uAEBC\uC6B4 \uC7A5\uAC11",ed:"Three triple big-gun turrets, tower, heavy armour",variants:{iowa:{ko:"\uC544\uC774\uC624\uC640\uAE09 \uB2EE\uC740\uAF34",en:"Iowa-like",type:"bb",ref:{full:58460,std:48590,L:270.4,Lwl:262.1,B:33,T:11.3,note:{ko:"\uC644\uACF5 \uB54C \uAE30\uC900 47,825 LT, \uB9CC\uC7AC 57,540 LT(58,460 t)",en:"47,825 long tons standard as built, 57,540 long tons (58,460 t) full load"},src:"https://en.wikipedia.org/wiki/Iowa-class_battleship"},look:{style:"iowa",turrets:[.71,.635,.25],funnels:[.5,.42],sec:10},d:{hull:"mono",L:264,B:33,D:18,vmax:33,vcr:15,range:15e3,prop:"steam",paint:"blue",num:"61",eq:{},form:{Cp:.6,Cm:.94,lcb:-1,sheer:.3,flare:.4,rake:1.6,fore:.18,wT:.3,tT:0}},extra:n=>Tp(n,{turret:1700,nTur:3,sec:10*80,aa:350,arm:{cit:.52,hb:9.6,tb:.23,td:.2,nb:3,db:12.6,hbb:9,tbb:.34,ct:500}})},yamato:{ko:"\uC57C\uB9C8\uD1A0\uAE09 \uB2EE\uC740\uAF34",en:"Yamato-like",type:"bb",ref:{full:72809,std:65e3,L:263,Lwl:256,B:38.9,T:10.4,note:{ko:"\uC124\uACC4 \uAE30\uC900 65,000 t, \uB9CC\uC7AC 72,809 t",en:"65,000 t standard design, 72,809 t full load"},src:"https://en.wikipedia.org/wiki/Yamato-class_battleship"},look:{style:"yamato",turrets:[.7,.625,.27],funnels:[.47],sec:4},d:{hull:"mono",L:256,B:38.9,D:18.5,vmax:27,vcr:16,range:7200,prop:"steam",paint:"dark",num:"",eq:{},form:{Cp:.62,Cm:.94,lcb:-.5,sheer:.42,flare:.55,rake:2,fore:.14,wT:.34,tT:0}},extra:n=>Tp(n,{turret:2510,nTur:3,sec:4*180,aa:450,arm:{cit:.54,hb:11,tb:.3,td:.215,nb:3,db:14.7,hbb:10,tbb:.56,ct:900}})}}}};function wp(n,t,e){let i=Math.max(0,t-n.B)*n.L*.55;return[{id:"deck",ko:"\uBE44\uD589\uAC11\uD310\xB7\uD68C\uB791 \uAC11\uD310 (\uC120\uCCB4 \uBC16 \uB3CC\uCD9C\uBD80)",en:"Flight deck and galleries outboard of the hull",w:Math.round(i*1.6),z:n.D-2},{id:"air",ko:`\uD568\uC7AC\uAE30 \uC57D ${e}\uB300`,en:`Air wing, about ${e} aircraft`,w:e*20,z:n.D+1},{id:"jp5",ko:"\uD56D\uACF5\uC720",en:"Aviation fuel",w:Math.round(28*n.L),z:.25*n.D,dw:!0},{id:"ord",ko:"\uD0C4\uC57D\xB7\uBB34\uC7A5",en:"Ordnance",w:Math.round(6.5*n.L),z:.3*n.D,dw:!0},{id:"people",ko:"\uBE44\uD589\uB2E8 \uC778\uC6D0",en:"Air wing people",w:0,z:.6*n.D,crew:2400}]}function Ep(n,t,e,i,s){let r=Math.max(0,t-n.B)*n.L*.6;return[{id:"deck",ko:"\uBE44\uD589\uAC11\uD310 \uB3CC\uCD9C\uBD80",en:"Flight deck outboard of the hull",w:Math.round(r*1.4),z:n.D-2},{id:"well",ko:"\uC6F0 \uB3C5\xB7\uCC28\uB7C9 \uAC11\uD310 \uAD6C\uC870",en:"Well deck and vehicle deck structure",w:Math.round(.012*n.L*n.B*n.D),z:.3*n.D},{id:"air",ko:`\uD5EC\uAE30\xB7\uD56D\uACF5\uAE30 \uC57D ${e}\uB300`,en:`About ${e} aircraft`,w:e*14,z:n.D+1},{id:"cargo",ko:"\uC0C1\uB959\uAD70 \uCC28\uB7C9\xB7\uC7A5\uBE44\xB7\uBCF4\uAE09",en:"Landing force vehicles, kit and stores",w:i,z:.35*n.D,dw:!0},{id:"troops",ko:`\uC0C1\uB959\uAD70 \uC57D ${s}\uBA85`,en:`About ${s} embarked troops`,w:Math.round(s*.25),z:.55*n.D,crew:s,dw:!0}]}function Tp(n,t){return[{id:"armour",ko:"\uC7A5\uAC11 (\uD604\uCE21 \uB760\xB7\uC7A5\uAC11 \uAC11\uD310\xB7\uBC14\uBCB3\xB7\uACA9\uBCBD)",en:"Armour (belt, armour deck, barbettes, bulkheads)",w:N1(n,t.arm),z:.45*n.D},{id:"turrets",ko:`3\uC5F0\uC7A5 \uC8FC\uD3EC\uD0D1 ${t.nTur}\uAE30`,en:`${t.nTur} triple main turrets`,w:t.turret*t.nTur,z:n.D+2.5},{id:"sec",ko:"\uBD80\uD3EC",en:"Secondary guns",w:t.sec,z:n.D+4},{id:"aa",ko:"\uB300\uACF5\uD3EC\xB7\uC0AC\uACA9 \uC9C0\uD718 \uC7A5\uCE58",en:"Anti-aircraft guns and directors",w:t.aa,z:n.D+8}]}var Ur=n=>n&&n.cls&&Jn[n.cls]&&Jn[n.cls].variants[n.cv]?{c:Jn[n.cls],v:Jn[n.cls].variants[n.cv]}:null;function Cu(n,t,e={}){let i=Jn[n].variants[t],s=JSON.parse(JSON.stringify(i.d));return Object.assign(s,{cls:n,cv:t,hv:2,off:{},crewless:!1,name:e.name||s.name||""}),s.num||(s.num=""),s.form&&(s.form=Object.assign(Fr(s.hull,s.L),s.form)),Pu(s),s}function Pu(n){let t=Ur(n);t&&t.v.extra?n.extra=t.v.extra(n):delete n.extra}var Iu=.865;function Lu(n,t){let e=.13*n,i=.27*n;return s=>{if(s>n-e){let r=(s-(n-e))/e;return t/2*Math.sqrt(Math.max(0,1-r*r))}if(s<i){let r=1-s/i;return t/2*Math.max(.05,1-Math.pow(r,1.45))}return t/2}}function Ap(n,t){let e=n.L,i=Iu*n.B,s=Lu(e,i),r=240,o=0,a=0;for(let b=0;b<r;b++){let I=b/r*e,y=(b+1)/r*e,w=s(I),T=s(y);o+=Math.PI*((w+T)/2)**2*(y-I),a+=Math.PI*(w+T)*Math.hypot(y-I,T-w)}let l=o*1.025,c=l/1.117,h=119e-8,u=(n.vmax||20)*.5144,d=u*e/h,f=.075/(Math.log10(d)-2)**2,p=i/e,x=1.5*p**1.5+7*p**3,g=.5*1025*u*u*a*f*(1+x)*1.3,m=g*u/.7/1e6;return{sub:l,surf:c,V:o,S:a,Cf:f,k:x,P:m,LD:e/i,T:t&&t.T||i*.79,ref:t}}var Ln=ge.clamp;function X(n,t,e=0,i=0,s=0){let r=new Me(n,t);return r.position.set(e,i,s),r.castShadow=!0,r.receiveShadow=!0,r}var Xt=(n,t,e,i=16)=>new ss(n,t,e,i),ie=(n,t,e)=>new Qt(n,t,e);function hn(n,t=0,e=0,i=0,s=0,r=0,o=0){return s&&n.rotateX(s),o&&n.rotateZ(o),r&&n.rotateY(r),n.translate(t,e,i),n}function li(n,t){return X($i(n.map(e=>e.index?e.toNonIndexed():e)),t)}function fs(n,t=!0){let e=[],i=n[0].length,s=new G,r=new G,o=new G,a=u=>u.reduce((d,f)=>d.add(f),new G).multiplyScalar(1/i),l=n.map(a),c=(u,d,f,p)=>{if(o.crossVectors(s.subVectors(d,u),r.subVectors(f,u)),o.dot(p)<0){let x=d;d=f,f=x}e.push(u.x,u.y,u.z,d.x,d.y,d.z,f.x,f.y,f.z)};for(let u=0;u<n.length-1;u++){let d=n[u],f=n[u+1],p=l[u].clone().add(l[u+1]).multiplyScalar(.5);for(let x=0;x<i;x++){let g=(x+1)%i,m=d[x].clone().add(d[g]).add(f[x]).add(f[g]).multiplyScalar(.25).sub(p);c(d[x],f[x],f[g],m),c(d[x],f[g],d[g],m)}}if(t&&n.length>1){let u=(f,p,x)=>{let g=p.clone().sub(x);for(let m=0;m<i;m++)c(p,f[m],f[(m+1)%i],g)},d=n.length-1;u(n[0],l[0],l[1]),u(n[d],l[d],l[d-1])}let h=new Re;return h.setAttribute("position",new ce(e,3)),h.computeVertexNormals(),h}function F1(n,t,e,i,s=0){let r=(o,a)=>new G(o,n,a);return s=Math.min(s,(e-t)*.49,i*.98),[r(e,-i+s),r(e,i-s),r(e-s,i),r(t+s,i),r(t,i-s),r(t,-i+s),r(t+s,-i),r(e-s,-i)]}function Cp(n,t,e,i,s=0){let r=(o,a)=>new G(n,t+o,a);return s=Math.min(s,e*.98,i*.98),[r(i,-e+s),r(i,e-s),r(i-s,e),r(-i+s,e),r(-i,e-s),r(-i,-e+s),r(-i+s,-e),r(i-s,-e)]}function re(n){return fs(n.map(t=>F1(t.y,t.x0,t.x1,t.hz,t.c||0)))}function Rp(n,t,e,i=.03){return n.position.copy(t).addScaledVector(e,i),n.lookAt(t.clone().add(e)),n}function Du(n,t,e,i=.5){let s=(u,d)=>u+(d-u)*i,r=s(n.y,t.y),o=s(n.x0,t.x0),a=s(n.x1,t.x1),l=s(n.hz,t.hz),c,h;if(e==="f")c=new G(a,r,0),h=new G(t.y-n.y,-(t.x1-n.x1),0);else if(e==="a")c=new G(o,r,0),h=new G(-(t.y-n.y),t.x0-n.x0,0);else{let u=e==="s"?1:-1;c=new G((o+a)/2,r,u*l),h=new G(0,-u*(t.hz-n.hz),u*(t.y-n.y))}return{p:c,n:h.normalize(),x0:o,x1:a,hz:l}}function Mi(n,t,e){let i=new $t,s=e*.42;i.add(X(Xt(e*.07,e*.1,e*.16,12),n.sup,0,e*.08,0));let r=new $t;r.position.y=e*.16,r.add(X(Xt(e*.1,e*.1,e*.08,12),n.metal,0,e*.04,0));let o=new $t;return o.position.y=e*.08+s*.5,o.rotation.z=-.26,o.add(X(ie(e*.07,s,e),n.white,e*.05,0,0)),o.add(X(ie(e*.1,s*.7,e*.86),n.metal,-e*.04,-s*.05,0)),o.add(X(ie(e*.05,s*.16,e*1.04),n.dark,e*.05,s*.62,0)),r.add(o),i.add(r),t.push({o:r,s:1.6}),i}function jo(n,t,e=2.2){let i=new $t;i.add(X(ie(e*.16,e*.12,e*.16),n.sup,0,e*.06,0));let s=new $t;return s.position.y=e*.12,s.add(X(Xt(e*.03,e*.03,e*.05,8),n.metal,0,e*.025,0)),s.add(X(ie(e*.07,e*.09,e),n.white,e*.02,e*.09,0)),i.add(s),t.push({o:s,s:2.6}),i}function ps(n,t){let e=new $t;return e.add(X(Xt(t*.35,t*.45,t*.6,10),n.sup,0,t*.3,0)),e.add(X(new zn(t,14,10),n.white,0,t*1.45,0)),e}function Vn(n,t,e,i,s){return X(Xt(.025,.05,t,5),n.metal,e,i+t/2,s)}function Qo(n,t){let e=new $t;e.add(X(Xt(t*.45,t*.6,t*.8,12),n.sup,0,t*.4,0)),e.add(X(ie(t*.9,t*.5,t*1.2),n.sup,0,t*1.05,0));let i=X(new zn(t,16,12),n.white,t*.15,t*1.9,0);return i.scale.set(.8,1,1),e.add(i),e}function Pp(n){let t=new $t;t.add(X(Xt(.18,.26,.55,10),n.sup,0,.27,0)),t.add(X(ie(.35,.12,.85),n.sup,0,.6,0));for(let s of[-.38,.38])t.add(X(ie(.3,.5,.08),n.sup,0,.85,s));t.add(X(new zn(.33,16,12),n.white,0,.95,0));let e=X(new yr(.13,12),n.glass,.33,1,-.1);e.rotation.y=Math.PI/2,t.add(e);let i=X(new yr(.08,10),n.glass,.33,.97,.13);return i.rotation.y=Math.PI/2,t.add(i),t}function Ip(n,t,e){let i=new $t,{mh:s,L:r}=e,o=(e.x0+e.x1)/2,a=(e.x1-e.x0)/2,l=e.hz,c=(E,O,P)=>({y:E,x0:o-a*O,x1:o+a*O,hz:l*O,c:Math.min(a,l)*O*P}),h=c(0,1,.16),u=c(s*.66,.8,.16),d=c(s*.66,.68,.16),f=c(s*.86,.58,.16);i.add(X(re([h,u]),n.sup),X(re([d,f]),n.sup)),i.add(X(re([{...u,y:u.y-.05},{...u,y:u.y+.12,hz:u.hz+.05,x0:u.x0-.05,x1:u.x1+.05}]),n.sup));for(let E of["f","a","s","p"]){let O=Du(h,u,E,.62),P=E==="f"||E==="a"?O.hz:(O.x1-O.x0)/2,F=Math.min(P*2*.8,s*.44,Ln(r*.03,1.8,4.6)),U=new $t;U.add(X(ie(F*1.1,F*1.1,.14),n.sup,0,0,.04),X(ie(F,F,.1),n.panel,0,0,.13)),i.add(Rp(U,O.p,O.n,.02));let M=Du(d,f,E,.5),v=E==="f"||E==="a"?M.hz:(M.x1-M.x0)/2,S=Math.min(v*2*.6,(f.y-d.y)*.7),R=new $t;R.add(X(ie(S*1.12,S*.8,.1),n.sup,0,0,.03),X(ie(S,S*.68,.08),n.panel,0,0,.09)),i.add(Rp(R,M.p,M.n,.02))}let p=Du(h,u,"f",.2),x=Math.min(l*.9,2.2);i.add(X(ie(1.4,.16,x*2),n.sup,p.p.x+.6,p.p.y,0));let g=jo(n,t,Ln(r*.018,1.6,2.8));g.position.set(p.p.x+.75,p.p.y+.08,0),i.add(g);let m=Math.min(a,l)*.42,b=f.y;i.add(X(re([{...f,y:b-.02},{...f,y:b+.2,x0:f.x0+.2,x1:f.x1-.2,hz:f.hz-.2}]),n.sup)),i.add(X(Xt(m,m,s*.07,16),n.panel,o,b+.2+s*.035,0));let I=b+.2+s*.07;i.add(X(Xt(m*.85,m,.18,16),n.sup,o,I+.09,0)),i.add(X(Xt(m*.7,m*.7,s*.05,16),n.white,o,I+.18+s*.025,0));let y=I+.18+s*.05,w=Ln(s*.18,1.4,3.8);i.add(X(Xt(.07,m*.18,w,8),n.metal,o,y+w/2,0));let T=y+w*.4;i.add(X(ie(.14,.12,m*3),n.metal,o,T,0)),i.add(Vn(n,w*.5,o,T,m*1.4),Vn(n,w*.5,o,T,-m*1.4));let _=jo(n,t,Ln(r*.013,1.1,2));return _.position.set(o,y+w*.68,0),i.add(_),i.add(X(new zn(.2,10,8),n.white,o,y+w+.1,0)),i.userData.top=y+w+.3,i}function Lp(n,t,e,i){let s=new $t,r=e*.28,o={y:0,x0:-t/2,x1:t/2,hz:e,c:r},a={y:i,x0:-t/2-t*.1,x1:t/2-t*.32,hz:e*.8,c:r*.8};s.add(X(re([o,a]),n.sup)),s.add(X(re([{...a,y:i-.02},{...a,y:i+.18,x0:a.x0-.08,x1:a.x1+.08,hz:a.hz+.08}]),n.sup));let l=(a.x0+a.x1)/2,c=a.x1-a.x0;for(let u of[-.22,.2])s.add(X(ie(c*.3,.12,a.hz*1.2),n.black,l+u*c,i+.15,0));let h=[];for(let u of[1,-1]){let d=i*.35,f=i*.8,p=6,x=(e-a.hz)/i;for(let g=0;g<p;g++){let m=d+(f-d)*(g+.5)/p,b=e-x*m,I=-t*.32-t*.1*(m/i),y=t*.42,w=new Qt(y,(f-d)/p*.55,.05);w.rotateX(-u*Math.atan(x)),w.translate(I+y/2,m,u*(b+.02)),h.push(w)}}return s.add(X($i(h),n.black)),s}function Dp(n,t,e){let i=new $t,{mh:s,L:r}=e,o=(e.x0+e.x1)/2,a=(e.x1-e.x0)/2,l=e.hz,c=(y,w,T=.25)=>({y,x0:o-a*w,x1:o+a*w,hz:l*w,c:Math.min(a,l)*w*T}),h=c(0,1),u=c(s*.55,.62),d=c(s*.55,.5),f=c(s*.92,.34);i.add(X(re([h,u]),n.sup),X(re([d,f]),n.sup));let p=c(s*.55,.78,.3);i.add(X(re([{...p,y:s*.55-.18},p]),n.sup));let x=jo(n,t,Ln(r*.02,1.4,2.6));x.position.set(p.x1-.6,p.y,0),i.add(x);let g=Qo(n,Ln(r*.008,.45,.9));g.position.set(p.x0+.9,p.y,0),i.add(g);let m=c(s*.92,.48,.3);i.add(X(re([{...m,y:m.y},{...m,y:m.y+.2}]),n.sup));let b=Ln(r*.032,1.6,4.4),I=Mi(n,t,b);return I.position.set(o,m.y+.2,0),i.add(I),i.add(X(ie(.14,.12,l*2.6),n.metal,o+a*.2,s*.8,0)),i.add(Vn(n,s*.3,o+a*.2,s*.8,l*1.2),Vn(n,s*.3,o+a*.2,s*.8,-l*1.2)),i.userData.top=m.y+.2+b*.65,i}function Np(n,t,e){let i=new $t,{mh:s,L:r,radar:o}=e,a=e.x,l=Ln(r*.008,.12,.45);i.add(X(re([{y:0,x0:a-l*1.6,x1:a+l*1.6,hz:l*1.4,c:l*.6},{y:s,x0:a-l*.7,x1:a+l*.7,hz:l*.6,c:l*.25}]),n.sup));let c=s*.72,h=Ln(r*.045,.8,3.2);i.add(X(ie(l*.8,l*.6,h*2),n.sup,a,c,0)),i.add(Vn(n,s*.45,a,c,h*.95),Vn(n,s*.45,a,c,-h*.95));let u=ps(n,Ln(r*.009,.18,.5));u.position.set(a-l*2.2,c,h*.55),i.add(u),i.add(X(ie(l*4.4,l*.4,l*2),n.sup,a-l*1.4,c,h*.55));let d=s;if(o){let f=Ln(r*.045,1.1,2.6),p=Mi(n,t,f);p.position.set(a,s,0),i.add(p),d+=f*.65;let x=jo(n,t,Ln(r*.035,.8,1.8));x.position.set(a+l*1.2,c+.05,0),i.add(x),i.add(X(ie(l*4,l*.4,l*2.4),n.sup,a+l*1.6,c-.02,0))}else{let f=Ln(r*.08,.9,2.4),p=jo(n,t,f);p.position.set(a,s,0),i.add(p),d+=f*.2}return i.userData.top=d,i}function Fp(n,t,e){let i=new $t,s=1.5+t*.037,r=1.1+t*.018,o=.9+t*.0118,a=t>=100?.35:.25,l=t>=70&&t<100,c=r*(l?.3:.14);i.add(X(Xt(r*.56,r*.6,a,20),n.sup,-s*.05,a/2,0)),i.add(X(re([{y:a,x0:-s*.5,x1:s*.5,hz:r/2,c},{y:a+o*.5,x0:-s*.5,x1:s*(l?.36:.32),hz:r/2*.94,c:c*1.1},{y:a+o,x0:-s*.44,x1:s*(l?.02:.08),hz:r/2*(l?.62:.78),c:c*(l?1.3:1)}]),n.sup));let h=t*(t>=70?.062:.07),u=Ln(t*85e-5,.03,.12),d=s*.36,f=a+o*.44,p=new $t;p.position.set(d,f,0),p.rotation.z=.06,i.add(p);let x=(g,m,b,I,y)=>{let w=X(Xt(m,g,b,12),y);return w.rotation.z=-Math.PI/2,w.position.x=I+b/2,w};return p.add(X(ie(.3,o*.3,r*.22),n.dark,-.05,0,0)),p.add(x(u*3.2,u*2.6,h*.13,0,n.sup)),p.add(x(u*1.35,u,h,0,n.metal)),l?(p.add(x(u*1.7,u*1.7,h*.12,h*.42,n.metal)),p.add(x(u*1.5,u*1.5,h*.06,h*.94,n.metal))):t<70?p.add(x(u*1.9,u*1.9,h*.55,h*.12,n.metal)):p.add(x(u*1.6,u*1.6,h*.07,h*.2,n.metal)),e&&(i.rotation.y=Math.PI),i.userData.fx={kind:"gun",pv:p,muzzle:h,cal:t,base:i.rotation.y,px:d},i}function Up(n,t,e){let i=new $t,s=t?1:.6;i.add(X(Xt(.35*s,.45*s,.4*s,12),n.sup,0,.2*s,0)),i.add(X(re([{y:.4*s,x0:-.6*s,x1:.6*s,hz:.45*s,c:.1*s},{y:1*s,x0:-.55*s,x1:.3*s,hz:.36*s,c:.1*s}]),n.sup));let r=X(Xt(.045*s,.06*s,2*s,8),n.metal,1.35*s,.72*s,-.08*s);if(r.rotation.z=-Math.PI/2+.05,i.add(r),t){let a=X(Xt(.09,.09,.6,8),n.metal,.75,.72,-.08);a.rotation.z=-Math.PI/2,i.add(a)}i.add(X(ie(.4*s,.32*s,.3*s),n.sup,.05*s,1.12*s,.32*s));let o=X(new Se(.22*s,.18*s),n.glass,.26*s,1.12*s,.32*s);return o.rotation.y=Math.PI/2,i.add(o),e&&(i.rotation.y=Math.PI),i}function ta(n){let t=new $t;t.add(X(Xt(.62,.72,.9,16),n.sup,0,.45,0)),t.add(X(Xt(.7,.7,.15,16),n.metal,0,.97,0));for(let o of[-.5,.5])t.add(X(ie(.7,1.1,.16),n.white,.05,1.6,o));t.add(X(Xt(.38,.38,.95,12).rotateX(Math.PI/2),n.white,-.15,1.65,0)),t.add(X(Xt(.55,.55,1.25,16),n.white,-.2,2.75,0)),t.add(X(new zn(.55,16,8,0,Math.PI*2,0,Math.PI/2),n.white,-.2,3.37,0)),t.add(X(ie(.5,.45,.62),n.white,.3,2.55,0));let e=new $t;e.position.set(.25,1.75,0),e.rotation.z=.12,t.add(e);let i=X(Xt(.15,.15,1.9,10),n.metal,1.05,0,0);i.rotation.z=-Math.PI/2,e.add(i);let s=X(Xt(.19,.19,.12,10),n.metal,1.9,0,0);s.rotation.z=-Math.PI/2,e.add(s);let r=X(Xt(.28,.28,.9,12),n.white,-.55,-.25,0);return r.rotation.z=-Math.PI/2,e.add(r),t}function ea(n){let t=new $t;t.add(X(Xt(.72,.85,.9,16),n.sup,0,.45,0));for(let s of[-.78,.78])t.add(X(ie(.8,1.2,.18),n.sup,0,1.45,s));let e=new $t;e.add(X(ie(2.2,1.15,1.3),n.sup));let i=X(new Se(1.2,1.05),n.cells,1.101,0,0);return i.rotation.y=Math.PI/2,e.add(i),e.add(X(ie(.7,.35,.35),n.dark,.6,.72,.35),X(ie(.7,.35,.35),n.dark,.6,.72,-.35)),e.position.set(0,1.75,0),e.rotation.z=.3,t.add(e),t}function Op(n,t,e=5){let i=new $t,s=.72,r=.42,o=.3,a=Math.max(1,Math.round(t/8)),l=Math.max(1,Math.floor((e+o)/(2*s+r+o))),c=Math.min(a>=4?4:a>=2?2:1,l),h=Math.ceil(a/c),u=4*s+.3,d=2*s+r,f=h*u+(h-1)*o+.6,p=c*d+(c-1)*o+.6;i.add(X(re([{y:-.05,x0:-f/2,x1:f/2,hz:p/2,c:.3},{y:.16,x0:-f/2+.12,x1:f/2-.12,hz:p/2-.12,c:.25}]),n.deckDark));let x=[],g=[],m=[];for(let y=0;y<h;y++)for(let w=0;w<c;w++){if(y*c+w>=a)continue;let T=-f/2+.3+u/2+y*(u+o),_=-p/2+.3+d/2+w*(d+o);for(let E=0;E<4;E++)for(let O of[-1,1])x.push(hn(ie(s*.88,.07,s*.88),T-1.5*s+E*s,.19,_+O*(r/2+s/2))),m.push([T-1.5*s+E*s,_+O*(r/2+s/2)]);g.push(hn(ie(4*s-.1,.09,r*.6),T,.2,_))}let b=li(x,n.hatch);b.castShadow=!1,i.add(b);let I=li(g,n.dark);return I.castShadow=!1,i.add(I),i.userData.fx={kind:"vls",cells:m,top:.24},i}function Bp(n,t){let e=new $t,i=Math.max(1,t/2),s=Math.min(2,i),r=Math.ceil(i/s),o=.74,a=4.6,l=[];for(let c of[1,-1]){let h=new $t,u=new $t,d=[],f=[];for(let p=0;p<i;p++){let x=(p%s-(s-1)/2)*(o+.06),g=Math.floor(p/s)*(o+.06)+o/2;d.push(hn(ie(o,o,a),x,g,0)),f.push(hn(ie(o*.86,o*.86,.05),x,g,a/2+.02))}u.add(li(d,n.canister),li(f,n.dark)),u.add(X(ie(s*(o+.06)+.2,.12,a*.9),n.metal,0,-.06,0)),u.rotation.x=-.6,u.position.set(0,.7+r*.2,0),h.add(u),l.push({rack:u,x:(s-1)/2*(o+.06),y:o/2,z:a/2}),h.add(X(ie(s*(o+.06)+.25,.7,.2),n.sup,0,.35,-a*.32),X(ie(s*(o+.06)+.25,1.8+r*.5,.2),n.sup,0,(1.8+r*.5)/2,a*.05)),h.add(X(ie(s*(o+.06)+.4,.15,a*.75),n.sup,0,.07,-a*.1)),h.position.x=c*(s*(o+.06)/2+.25),c<0&&(h.rotation.y=Math.PI),e.add(h)}return e.userData.fx={kind:"ssm",racks:l},e}function kp(n){let t=new $t;t.add(X(Xt(.32,.45,.55,12),n.sup,0,.27,0));let e=[],i=[];[[-.31,.78],[.31,.78],[0,1.3]].forEach(([s,r])=>{e.push(hn(Xt(.27,.27,3.3,12),.2,r,s,0,0,Math.PI/2)),i.push(hn(Xt(.3,.3,.12,12),1.86,r,s,0,0,Math.PI/2))}),t.add(li(e,n.canister),li(i,n.sup));for(let s of[-.7,.9])t.add(X(ie(.14,1.15,1.25),n.sup,s,1,0));return t}function zp(n){let t=new $t;t.add(X(Xt(.3,.38,.45,10),n.sup,0,.22,0));let e=new $t;e.position.set(0,.75,0),e.rotation.z=.7,e.add(X(ie(.9,.55,.9),n.sup));let i=[];for(let s=0;s<3;s++)for(let r=0;r<3;r++)i.push(hn(Xt(.1,.1,.06,8),.46,-.17+s*.17,-.27+r*.27,0,0,Math.PI/2));return e.add(li(i,n.dark)),t.add(e),t}function na(n){let t=new $t;t.add(X(ie(6.06,2.59,2.44),n.container,0,1.3,0));let e=[];for(let i=-5;i<=5;i++)e.push(hn(ie(.06,2.3,.04),i*.52,1.3,1.23)),e.push(hn(ie(.06,2.3,.04),i*.52,1.3,-1.23));return t.add(li(e,n.containerDark)),t}function Hp(n,t=7){let e=new $t,i=t*.18,s=t*.12,r=9,o=[],a=[];for(let c=0;c<=r;c++){let h=c/r,u=h<.6?1:Math.cos((h-.6)/.4*Math.PI/2)*.92+.08,d=(h-.5)*t,f=-s*(h<.7?1:1-(h-.7)/.3*.75),p=i*u;o.push([new G(d,f,0),new G(d,f*.45,p*.85),new G(d,0,p),new G(d,.05,0),new G(d,0,-p),new G(d,f*.45,-p*.85)]),a.push({x:d,z:p,r:t*.042*(h>.85?.85:1)})}e.add(X(fs(o),n.boat));for(let c of[1,-1]){let h=a.map(u=>{let d=[];for(let f=0;f<8;f++){let p=f/8*Math.PI*2;d.push(new G(u.x,.08+Math.sin(p)*u.r,c*u.z+Math.cos(p)*u.r))}return d});e.add(X(fs(h),n.black))}e.add(X(ie(t*.14,t*.12,i*.8),n.boat,0,.1+t*.06,0));let l=X(ie(.04,t*.06,i*.7),n.glass,t*.07,.15+t*.12,0);return l.rotation.z=.4,e.add(l),e.add(X(ie(t*.1,.3,i*.5),n.dark,-t*.48,.15,0)),e}function Or(n){let t=new $t,e=[];[[5.2,1.35,.15,.2],[4.6,1.45,.55,.55],[3.6,1.6,.9,.85],[2.2,1.7,1,.95],[-1.2,1.7,1,.95],[-2.4,1.85,.6,.6],[-3.4,2.05,.38,.38],[-8.4,2.35,.22,.25]].forEach(([c,h,u,d])=>e.push(Cp(c,h,u,d,Math.min(u,d)*.45))),t.add(X(fs(e),n.heli)),t.add(X(re([{y:2.6,x0:-1.6,x1:1.6,hz:.75,c:.3},{y:3.35,x0:-1.3,x1:.9,hz:.55,c:.25}]),n.heli));let s=X(ie(1.1,.42,1.5),n.glass,4.2,1.92,0);s.rotation.z=-.6,t.add(s),t.add(X(re([{y:2.3,x0:-9.1,x1:-7.9,hz:.1},{y:4.1,x0:-9.7,x1:-9,hz:.08}]),n.heli)),t.add(X(ie(.7,.08,2.8),n.heli,-7.6,2.4,0));let r=new $t;r.position.set(-9.3,3.4,-.2),t.add(r);let o=[];for(let c=0;c<2;c++)o.push(hn(ie(2.7,.18,.04),0,0,0,0,0,c*Math.PI/2+.5));r.add(li(o,n.black)),t.add(X(Xt(.15,.15,.5,8),n.metal,0,3.55,0));let a=new $t;a.position.set(0,3.82,0),t.add(a);let l=[];for(let c=0;c<4;c++)l.push(hn(ie(7.6,.05,.5).translate(3.8,0,0),0,0,0,0,c*Math.PI/2+.45,0));a.add(li(l,n.black)),a.add(X(Xt(.3,.3,.2,10),n.metal,0,0,0)),t.userData.fx={kind:"heli",rotor:a,tail:r,alt:17};for(let c of[-1.25,1.25])t.add(X(ie(1.2,.35,.6),n.heli,-.6,.9,c*.85)),t.add(X(Xt(.32,.32,.22,12).rotateX(Math.PI/2),n.black,-.6,.32,c));return t.add(X(Xt(.18,.18,.14,10).rotateX(Math.PI/2),n.black,-6.2,.18,0)),t.add(X(ie(.12,1.6,.1),n.heli,-6.2,1.1,0)),t}function Gp(n){let t=new $t,e=[];[[1.6,.85,.05,.08],[1.2,.9,.3,.35],[-.6,.95,.35,.4],[-1.2,1,.12,.12],[-3.2,1.05,.06,.08]].forEach(([r,o,a,l])=>e.push(Cp(r,o,a,l,Math.min(a,l)*.4))),t.add(X(fs(e),n.heli)),t.add(X(Xt(.06,.06,.45,8),n.metal,0,1.55,0));let i=new $t;i.position.set(0,1.78,0),t.add(i);let s=[];for(let r=0;r<4;r++)s.push(hn(ie(2.8,.04,.14).translate(1.4,0,0),0,0,0,0,r*Math.PI/2+.3,0));i.add(li(s,n.black)),t.userData.fx={kind:"heli",rotor:i,tail:null,alt:11},t.add(X(ie(.06,.6,.04),n.heli,-3.1,1.3,0));for(let r of[-.45,.45])t.add(X(ie(1.8,.05,.05),n.metal,-.1,.05,r)),t.add(X(ie(.05,.6,.05),n.metal,.4,.35,r*.8),X(ie(.05,.6,.05),n.metal,-.6,.35,r*.8));return t}var Ac=ge.clamp;function Wp(n,t,e,i,s){let r=new $t,o=new Bi(n.map(([b,I])=>new wt(b,-I))),a=new Ao(o,2);a.rotateX(-Math.PI/2);let l=a.attributes.position,c=[],h=n.map(b=>b[0]),u=n.map(b=>b[1]),d=Math.min(...h),f=Math.max(...h),p=Math.min(...u),x=Math.max(...u);for(let b=0;b<l.count;b++)c.push((l.getX(b)-d)/(f-d),1-(l.getZ(b)-p)/(x-p));a.setAttribute("uv",new ce(c,2)),a.translate(0,t,0);let g=X(a,i);g.castShadow=!1,r.add(g);let m=new As(o,{depth:e,bevelEnabled:!1,curveSegments:2});return m.rotateX(-Math.PI/2),m.translate(0,t-e-.02,0),r.add(X(m,s)),{g:r,box:{x0:d,x1:f,z0:p,z1:x}}}function $p(n){let t=0;for(let e=0;e<=40;e++)t=Math.max(t,n.deckH(e/40));return t}function Xp(n,t,e,i,s,r,o){let a=n.map(([c,h])=>new G(c,t,h)),l=n.map(([c,h])=>new G(Ac(c,s,r),e,Ac(h,-i,i)));return X(fs([a,l],!1),o)}function qp(n,t,e,i){let s=t,r=Math.round(t*(n.z1-n.z0)/(n.x1-n.x0)),o=(typeof document!="undefined"?document:null).createElement("canvas");o.width=s,o.height=r;let a=o.getContext("2d"),l=s/(n.x1-n.x0);e(a,(u,d)=>[(u-n.x0)*l,(d-n.z0)*l],l,s,r);let h=new ii(o);return h.colorSpace=Ze,h.anisotropy=8,h}function ci(n,t,e,i,s,r){n.strokeStyle=s,n.lineWidth=i,n.setLineDash(r||[]),n.beginPath(),e.forEach(([o,a],l)=>{let[c,h]=t(o,a);l?n.lineTo(c,h):n.moveTo(c,h)}),n.stroke(),n.setLineDash([])}function Yp(n,t,e,i=9e3){for(let s=0;s<i;s++)n.fillStyle=`rgba(255,255,255,${Math.random()*.035})`,n.fillRect(Math.random()*t,Math.random()*e,3,3)}var ia=null;function Nu(n,t=!1){let e=t?"s":"f";if(ia=ia||{},!ia[e]){let o=[],a=(g,m,b,I)=>{let w=[];for(let T=0;T<8;T++){let _=T/8*Math.PI*2;w.push(new G(g,m+Math.sin(_)*I,Math.cos(_)*b))}return w};[[8.6,1.9,.04,.04],[7.4,1.95,.35,.35],[5,2.05,.7,.62],[1,2,1.15,.6],[-4.5,1.95,1.1,.55],[-7.8,1.9,.55,.45]].forEach(g=>o.push(a(...g)));let l=fs(o),c=new Re,h=t?6.2:3.8,u=[];for(let g of[1,-1])u.push(2.2,2,0,-3.6,2,g*h,-4.6,2,g*h,2.2,2,0,-4.6,2,g*h,-4.8,2,0);c.setAttribute("position",new ce(u,3)),c.computeVertexNormals();let d=[];for(let g of[1,-1])d.push(hn(new Qt(2.6,2.6,.08),-6.2,3.2,g*.9,g*.35,0,-.2));let f=[];for(let g of[1,-1])f.push(hn(new Qt(2.2,.06,2.2),-7.4,2,g*1.6,0,0,0));let p=[hn(new Qt(.15,1.5,.15),6,1.1,0),hn(new Qt(.2,1.6,.2),-1.5,1.1,1.2),hn(new Qt(.2,1.6,.2),-1.5,1.1,-1.2)],x=g=>{let m=$i(g.map(b=>{let I=b.index?b.toNonIndexed():b.clone(),y=new Re;return y.setAttribute("position",I.attributes.position),y}));return m.computeVertexNormals(),m};ia[e]={body:l,wing:x([c,...f]),fin:x(d),gear:x(p)}}let i=new $t,s=ia[e];i.add(X(s.body,n.jet),X(s.wing,n.jet),X(s.fin,n.jet),X(s.gear,n.dark));let r=X(new zn(.55,10,6),n.glass,4.8,2.5,0);return r.scale.set(2.2,.8,.9),i.add(r),i}function U1(n){let t=new $t;t.add(X(Xt(.9,1,17,10).rotateZ(Math.PI/2),n.jet,0,2.2,0)),t.add(X(new Qt(3,.25,12.6),n.jet,.8,2.7,0)),t.add(X(Xt(3.6,3.6,.6,24),n.white,-1,4.6,0)),t.add(X(new Qt(.4,1.6,.4),n.jet,-1,3.6,0));for(let e of[-2.6,-.9,.9,2.6])t.add(X(new Qt(1.6,2.4,.1),n.jet,-8,3,e));return t}function O1(n){let t=Nu(n,!0);return t.scale.setScalar(.82),t}function B1(n){let t=new $t;t.add(X(Xt(1,1.2,15,10).rotateZ(Math.PI/2),n.heli,0,2.2,0)),t.add(X(new Qt(2.4,.3,9),n.heli,.5,3.4,0)),t.add(X(new Qt(2.6,2.6,.12),n.heli,-7,3.4,0));for(let e of[-4.5,4.5])t.add(X(Xt(.6,.6,3,8).rotateZ(Math.PI/2),n.heli,.8,3.4,e));return t}function k1(n,t){let e=Xt(t,t,.3,8);return e.rotateY(Math.PI/8),e.rotateX(Math.PI/2),X(e,n.panel)}function Zp(n,t,e,i,s){let r=new $t,o=[],a=[],l=n.L,c=s.deck,h=t.parts[0];r.add(i.hullMesh(t.parts,t.h.T,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let u=$p(h)+.4,d=Math.max(n.B/2+2,c*.33),f=-(c-d),p=9*Math.PI/180,x=l*.02,g=l*.62,m=[[-l*.012,d*.86],[-l*.012,-d*.7],[l*.1,f*.62],[l*.38,f],[l*.5,f*.97],[l*.6,f*.55],[l*.75,-d*.86],[l*.95,-d*.62],[l*1.035,-d*.28],[l*1.045,d*.08],[l*1.03,d*.46],[l*.88,d*.92],[l*.7,d],[l*.3,d],[l*.05,d*.95]],b=s.elev.map(([D,N])=>({s:D,x:l*N,l:21,w:16})),I=Wp(m,u,3.2,null,e.sup),y=I.box,w=qp(y,2048,(D,N,z,$,V)=>{D.fillStyle="#41464c",D.fillRect(0,0,$,V),Yp(D,$,V,14e3);let j=ct=>[ct,d*.1-(ct-x)*Math.tan(p)-c*.12],tt=26,ft=(ct,lt)=>{let[Mt,Et]=j(ct);return[Mt-lt*Math.sin(p),Et-lt*Math.cos(p)]};ci(D,N,[ft(x,0),ft(g,0)],.5*z,"#f2f2ee",[6*z,4*z]);for(let ct of[-tt/2,tt/2])ci(D,N,[ft(x,ct),ft(g,ct)],.45*z,"#f2f2ee");ci(D,N,[ft(x,-tt/2-2),ft(x,tt/2+2)],.6*z,"#f2f2ee");for(let ct=0;ct<3;ct++)ci(D,N,[ft(l*.11+ct*13,-tt/2),ft(l*.11+ct*13,tt/2)],.25*z,"#bfc3c7");for(let ct of[d*.36,-d*.24])ci(D,N,[[l*.74,ct],[l*1,ct*.86]],.55*z,"#202326");for(let ct of[-6,8])ci(D,N,[ft(l*.36,ct),ft(l*.6,ct)],.55*z,"#202326");if(ci(D,N,[ft(x,-tt/2-3),ft(g,-tt/2-3)],.35*z,"#c9302c",[3*z,3*z]),ci(D,N,[[l*.06,d*.62],[l*.94,d*.62]],.3*z,"#e3b52b"),b.forEach(ct=>{let lt=ct.s==="s"?d-ct.w:ct.s==="p"?f*.92:-ct.w/2,[Mt,Et]=N(ct.x-ct.l/2,lt);D.strokeStyle="#d7d9db",D.lineWidth=.3*z,D.strokeRect(Mt,Et,ct.l*z,ct.w*z)}),n.num){D.save();let[ct,lt]=N(l*.93,d*.12);D.translate(ct,lt),D.rotate(Math.PI/2),D.font=`900 ${Math.round(17*z)}px Arial, sans-serif`,D.fillStyle="#f2f2ee",D.textAlign="center",D.textBaseline="middle",D.fillText(String(n.num).slice(0,3),0,0),D.restore()}});I.g.children[0].material=new tn({map:w,roughness:.88,metalness:.04}),r.add(I.g),r.add(Xp(m,u-3.2,u-11,n.B/2-.5,l*.03,h.stemX(u-11)-2,e.sup)),b.forEach(D=>{if(D.s==="c")return;let N=D.s==="s"?1:-1,z=N*(n.B/2+.6),$=X(new Se(D.l*.9,7),e.door,D.x,u-7.5,z);$.rotation.y=N>0?0:Math.PI,$.castShadow=!1,r.add($)});let T=l*(1-s.island),_=l*s.islandL,E=s.ford?8.5:10,O=d-E/2-1.5,P=s.ford?22:26,F=re([{y:u,x0:T-_/2,x1:T+_/2,hz:E/2,c:.8},{y:u+P*.55,x0:T-_/2,x1:T+_/2-1,hz:E/2,c:.8}]),U=new $t;U.position.z=O,r.add(U),U.add(X(F,e.sup)),U.add(X(re([{y:u+P*.55,x0:T-_*.42,x1:T+_*.35,hz:E/2*.9,c:.6},{y:u+P*.85,x0:T-_*.4,x1:T+_*.3,hz:E/2*.86,c:.6}]),e.sup)),U.add(X(re([{y:u+P*.85,x0:T-_*.15,x1:T+_*.38,hz:E/2*1.02,c:.5},{y:u+P,x0:T-_*.12,x1:T+_*.34,hz:E/2*.98,c:.5}]),e.sup));for(let[D,N,z]of[[u+P*.93,T-_*.12,T+_*.36],[u+P*.72,T-_*.4,T+_*.33]]){for(let V of[1,-1]){let j=X(new Se(z-N,1.3),e.win,(N+z)/2,D,V*(E/2*.98+.05));j.rotation.y=V>0?0:Math.PI,j.castShadow=!1,U.add(j)}let $=X(new Se(E*.9,1.3),e.win,z+.1,D,0);$.rotation.y=Math.PI/2,$.castShadow=!1,U.add($)}if(n.num)for(let D of[1,-1]){let N=X(new Se(9,4.5),new tn({map:i.hullNumberTex(String(n.num).slice(0,3)),transparent:!0,depthWrite:!1}),T-_*.15,u+P*.33,D*(E/2+.08));N.rotation.y=D>0?0:Math.PI,N.castShadow=!1,U.add(N)}let M=T+_*.05,v;if(s.ford){U.add(X(re([{y:u+P,x0:T-_*.3,x1:T+_*.34,hz:E/2*.95,c:.6},{y:u+P+6.5,x0:T-_*.26,x1:T+_*.28,hz:E/2*.85,c:.6}]),e.sup));let D=u+P+3.4,N=_*.31,z=E/2*.9;for(let[$,V]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let j=k1(e,2.6),tt=new G(T+$*N-($<0?_*.02:0),D,V*z*.55),ft=new G($,.2,V).normalize();j.position.copy(tt).addScaledVector(ft,.3),j.lookAt(tt.clone().addScaledVector(ft,10)),U.add(j)}v=6.5+7,U.add(X(Xt(.3,.45,7,8),e.metal,M,u+P+6.5+3.5,0)),U.add(X(new Qt(.3,.25,6),e.metal,M,u+P+6.5+4.5,0))}else{v=17,U.add(X(re([{y:u+P,x0:M-1.6,x1:M+1.6,hz:1.4,c:.4},{y:u+P+v,x0:M-.35,x1:M+.35,hz:.3,c:.1}]),e.metal));for(let z of[.45,.75])U.add(X(new Qt(.3,.25,9-z*4),e.metal,M,u+P+v*z,0));let D=Mi(e,o,5.6);D.position.set(M,u+P+v,0),U.add(D);let N=Mi(e,o,4.4);N.position.set(T-_*.38,u+P*.85,0),U.add(N);for(let[z,$,V]of[[.3,.86,1.2],[-.1,.92,.9],[.15,1,.8]]){let j=ps(e,V);j.position.set(T+_*z,u+P*$,-E*.3),U.add(j)}}let S=ps(e,1.1);S.position.set(T-_*.3,u+P*.85,E*.25),U.add(S),U.add(Vn(e,6,M,u+P+v*.75,3.5),Vn(e,6,M,u+P+v*.75,-3.5));let R=[];for(let D=0;D<7;D++)R.push([l*(.97-D*.055),d-9,-2.3]);for(let D=0;D<6;D++)R.push([l*(.45-D*.05),d-9,-2.3]);for(let D=0;D<4;D++)R.push([l*(.98-D*.05),-d*.5,2.4]);R.forEach(([D,N,z])=>{if(Math.abs(D-T)<_*.7&&N>0)return;let $=Nu(e);$.position.set(D,u,N),$.rotation.y=z,r.add($)});for(let D of[d*.36,-d*.24]){let N=Nu(e,!0);N.position.set(l*.8,u,D),r.add(N)}let A=U1(e);A.position.set(l*.66,u,d-10),A.rotation.y=-2.2,r.add(A);let B=Or(e);B.position.set(l*.18,u,d-9),B.rotation.y=-1.6,r.add(B);let k=Or(e);k.position.set(l*.12,u,d-9),k.rotation.y=-1.6,k.userData.fx=null,r.add(k);for(let[D,N,z]of[[.98,1,"c"],[.95,-1,"s"],[.03,1,"s"],[.05,-1,"c"]]){let $=l*D,V=N*(Math.abs(N>0?d:f)*(D>.5?.55:.85)+2);r.add(X(new Qt(7,1,7),e.sup,$,u-4.5,V));let j=z==="c"?ta(e):ea(e);j.position.set($,u-4,V),r.add(j)}return r.traverse(D=>{D.userData&&D.userData.fx&&a.push(Object.assign({o:D,home:D.position.clone(),rot:D.rotation.y},D.userData.fx))}),r.userData={fx:a,anim:o,mastTop:u+P+v,xa:T-_/2,xb:T+_/2,length:l,items:[],conflicts:[],deckZ:()=>u},r}function Jp(n,t,e,i,s){let r=new $t,o=[],a=[],l=n.L,c=s.deck,h=t.parts[0];r.add(i.hullMesh(t.parts,t.h.T,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let u=$p(h)+.3,d=Math.max(n.B/2,c*.52),f=-(c-d),p=[[-l*.005,d*.96],[-l*.005,f*.96],[l*.8,f],[l*.94,f*.82],[l*1.01,f*.5],[l*1.012,d*.5],[l*.94,d*.82],[l*.8,d]],x=Wp(p,u,2.4,null,e.sup),g=x.box,m=s.elev.map(([A,B])=>({s:A,x:l*B,l:A==="c"?20:15,w:A==="c"?14:13})),b=f*.42,I=qp(g,2048,(A,B,k,D,N)=>{A.fillStyle="#464b51",A.fillRect(0,0,D,N),Yp(A,D,N,11e3),ci(A,B,[[l*.02,b],[l*.98,b]],.5*k,"#f2f2ee",[5*k,4*k]),ci(A,B,[[l*.02,b-11],[l*.98,b-11]],.3*k,"#f2f2ee"),ci(A,B,[[l*.02,d-4],[l*.98,d-4]],.3*k,"#e3b52b");let z=s.spots;for(let $=0;$<z;$++){let V=l*(.1+.8*($+.5)/z),[j,tt]=B(V,b),ft=7.5*k;A.strokeStyle="#f2f2ee",A.lineWidth=.35*k,A.beginPath(),A.arc(j,tt,ft,0,7),A.stroke(),A.font=`700 ${Math.round(5*k)}px Arial`,A.fillStyle="#f2f2ee",A.textAlign="center",A.textBaseline="middle",A.save(),A.translate(j,tt),A.rotate(Math.PI/2),A.fillText(String($+1),0,0),A.restore()}if(m.forEach($=>{let V=$.s==="c"?-$.w/2+b*.2:$.s==="s"?d-$.w:f,[j,tt]=B($.x-$.l/2,V);A.strokeStyle="#d7d9db",A.lineWidth=.3*k,A.strokeRect(j,tt,$.l*k,$.w*k)}),n.num){A.save();let[$,V]=B(l*.9,d*.12);A.translate($,V),A.font=`900 ${Math.round(Math.min(7.5,c*.22)*k)}px Arial`,A.fillStyle="#f2f2ee",A.textAlign="center",A.textBaseline="middle",A.fillText(String(n.num).slice(0,4),0,0),A.restore()}});x.g.children[0].material=new tn({map:I,roughness:.88,metalness:.04}),r.add(x.g),c>n.B+2&&r.add(Xp(p,u-2.4,u-8,n.B/2-.4,l*.02,h.stemX(u-8)-1,e.sup));let y=l*s.island,w=l*s.islandL,T=8.5,_=d-T/2-1,E=l>220?19:16,O=new $t;O.position.z=_,r.add(O),O.add(X(re([{y:u,x0:y-w/2,x1:y+w/2,hz:T/2,c:.8},{y:u+E*.5,x0:y-w/2+.5,x1:y+w/2-1.2,hz:T/2*.95,c:.7}]),e.sup)),O.add(X(re([{y:u+E*.5,x0:y+w*.05,x1:y+w*.44,hz:T/2*.92,c:.6},{y:u+E,x0:y+w*.08,x1:y+w*.4,hz:T/2*.88,c:.6}]),e.sup));for(let A of[1,-1]){let B=X(new Se(w*.3,1.2),e.win,y+w*.24,u+E*.88,A*(T/2*.88+.05));B.rotation.y=A>0?0:Math.PI,B.castShadow=!1,O.add(B)}let P=X(new Se(T*.8,1.2),e.win,y+w*.4+.08,u+E*.88,0);P.rotation.y=Math.PI/2,P.castShadow=!1,O.add(P);for(let A=0;A<s.funnels;A++){let B=y-w*(.12+A*.26);O.add(X(re([{y:u+E*.5,x0:B-3,x1:B+3,hz:T/2*.8,c:.8},{y:u+E*.95,x0:B-3.4,x1:B+1.8,hz:T/2*.7,c:.7}]),e.sup)),O.add(X(new Qt(3,.2,T*.5),e.black,B-.8,u+E*.95+.05,0))}let F=y+w*.18,U=12;O.add(X(re([{y:u+E,x0:F-1.3,x1:F+1.3,hz:1.2,c:.3},{y:u+E+U,x0:F-.3,x1:F+.3,hz:.25,c:.1}]),e.metal)),O.add(X(new Qt(.3,.25,7),e.metal,F,u+E+U*.6,0));let M=Mi(e,o,4.2);M.position.set(F,u+E+U,0),O.add(M);let v=ps(e,.9);if(v.position.set(y-w*.42,u+E*.5,1.5),O.add(v),n.num)for(let A of[1,-1]){let B=X(new Se(8,4),new tn({map:i.hullNumberTex(String(n.num).slice(0,4)),transparent:!0,depthWrite:!1}),y+w*.25,u+E*.3,A*(T/2+.08));B.rotation.y=A>0?0:Math.PI,B.castShadow=!1,O.add(B)}let S=X(new Se(n.B*.62,u*.42),e.door,-.06,t.h.T+u*.21,0);S.rotation.y=-Math.PI/2,S.castShadow=!1,r.add(S),r.add(X(new Qt(.3,.5,n.B*.66),e.metal,-.1,t.h.T+u*.42+.2,0));let R=s.spots;for(let A=0;A<R;A++){let B=l*(.1+.8*(A+.5)/R),k;s.jets&&A%3===1?k=O1(e):s.jets&&A%3===2?k=B1(e):k=Or(e),A>0&&k.userData.fx&&(k.userData.fx=null),k.position.set(B,u,b),k.rotation.y=Math.PI/2+.6,r.add(k)}for(let[A,B,k]of[[.99,-1,"c"],[.97,1,"s"],[.01,1,"c"],[.01,-1,"s"]]){let D=l*A,N=B*(d*.55);r.add(X(new Qt(6,1,6),e.sup,D,u-3.6,N));let z=k==="c"?ta(e):ea(e);z.position.set(D,u-3.1,N),r.add(z)}return r.traverse(A=>{A.userData&&A.userData.fx&&a.push(Object.assign({o:A,home:A.position.clone(),rot:A.rotation.y},A.userData.fx))}),r.userData={fx:a,anim:o,mastTop:u+E+U,xa:y-w/2,xb:y+w/2,length:l,items:[],conflicts:[],deckZ:()=>u},r}function sa(n,t,e=1){let i=new $t,s=(t>=450?14.7:12.6)*e,r=s*1.2,o=s*.27,a=t/1e3*(t>=450?45:50)*.95;i.add(X(Xt(s*.47,s*.47,1.6,28),n.sup,0,-.6,0)),i.add(X(re([{y:0,x0:-r*.5,x1:r*.42,hz:s/2,c:s*.1},{y:o,x0:-r*.48,x1:r*.2,hz:s/2*.93,c:s*.08}]),n.sup));for(let h of[1,-1])i.add(X(Xt(.45*e,.45*e,2.2*e,10).rotateX(Math.PI/2),n.sup,-r*.28,o*.7,h*(s/2+.8)));let l=new $t;l.position.set(r*.34,o*.45,0),i.add(l);let c=t/1e3*1.1;for(let h of[-s*.27,0,s*.27]){let u=X(Xt(c*.75,c*1.25,a,14),n.metal);u.rotation.z=-Math.PI/2,u.position.set(a/2,0,h),l.add(u),l.add(X(new Qt(1.4*e,1.8*e,1.4*e),n.dark,0,0,h))}return l.rotation.z=.035,i.userData.fx={kind:"gun",pv:l,muzzle:a,cal:t,base:0,px:r*.34},i}function Vp(n){let t=new $t;t.add(X(re([{y:0,x0:-2.4,x1:2.2,hz:1.7,c:.5},{y:2.4,x0:-2.3,x1:1.2,hz:1.5,c:.5}]),n.sup));for(let e of[-.6,.6]){let i=X(Xt(.09,.13,6.2,8),n.metal,4.2,1.2,e);i.rotation.z=-Math.PI/2,t.add(i)}return t}function z1(n){let t=new $t;t.scale.setScalar(1.35),t.add(X(Xt(1.1,1.2,.9,10),n.sup,0,.45,0));for(let e of[-.45,-.15,.15,.45]){let i=X(Xt(.05,.05,2.8,6),n.metal,1.4,1.2,e);i.rotation.z=-Math.PI/2+.4,t.add(i)}return t}function Kp(n,t,e,i,s){let r=new $t,o=[],a=[],l=n.L,c=t.parts[0],h=s.style==="yamato"?460:406,u=Object.assign({},e,{deck:e.teak});r.add(i.hullMesh(t.parts,t.h.T,{hull:e.paint.hull},{hull:e.hull,deck:e.teak}));let d=U=>c.deckH(Ac(U/l,0,1)),f=U=>c.hb(U,c.deckH(Ac(U/l,0,1))-.001);{let U=[],v=c.stemX(n.D*.98)-1;for(let R of[1,-1]){let A=null;for(let B=0;B<=160;B++){let k=.5+(v-.5)*B/160,D=d(k),N=R*Math.max(.2,f(k)-.15);U.push(k,D,N,k,D+1,N),A&&U.push(A[0],A[1]+1,A[2],k,D+1,N,A[0],A[1]+.5,A[2],k,D+.5,N),A=[k,D,N]}}let S=new Re;S.setAttribute("position",new ce(U,3)),r.add(new Es(S,e.rail))}let[p,x,g]=s.turrets,m=h>=450?1.1:1,b=sa(e,h,m);b.position.set(l*p,d(l*p)+1.6,0),r.add(b);let I=d(l*x)+1.6+3.4;r.add(X(Xt(6.6*m,6.9*m,4,28),e.sup,l*x,I-2.2,0));let y=sa(e,h,m);y.position.set(l*x,I,0),r.add(y);let w=sa(e,h,m);w.position.set(l*g,d(l*g)+1.6,0),w.rotation.y=Math.PI,w.userData.fx.base=Math.PI,r.add(w);let T=l*(g+.07),_=l*(x-.07),E=d(l*.45),O=f(l*.45)*(s.style==="yamato"?.62:.55);r.add(X(re([{y:E-.3,x0:T,x1:_,hz:O,c:2},{y:E+3,x0:T+.5,x1:_-.5,hz:O*.96,c:2}]),e.sup));let P=E+3,F=P;if(s.style==="iowa"){let U=l*.585;r.add(X(re([{y:P,x0:U-4,x1:U+4,hz:4.5,c:2.4},{y:P+5,x0:U-4,x1:U+4,hz:4.5,c:2.4}]),e.sup));let M=l*.555,v=[[0,15,9],[5,12,8],[10,10,7],[14.5,8,5.6],[18.5,6,4.4],[22,4.4,3.2]];v.forEach(([N,z,$],V)=>{let j=v[V+1];if(j&&(r.add(X(re([{y:P+N,x0:M-z/2,x1:M+z/2,hz:$/2,c:$*.18},{y:P+j[0],x0:M-z/2,x1:M+z/2-.4,hz:$/2*.98,c:$*.18}]),e.sup)),r.add(X(new Qt(z+1.6,.25,$+1.6),e.sup,M,P+j[0],0)),V>=2)){let tt=X(new Se($*.9,1.1),e.win,M+z/2+.03,P+j[0]-1.1,0);tt.rotation.y=Math.PI/2,tt.castShadow=!1,r.add(tt)}});let S=Qo(e,1.6);S.position.set(M+1,P+22,0),r.add(S),r.add(X(new Qt(1.4,1.2,11),e.sup,M+1,P+23.6,0));let R=M-5,A=34;for(let[N,z]of[[1.5,0],[-2,2.4],[-2,-2.4]]){let $=X(Xt(.3,.45,A-3,8),e.sup);$.position.set(R+N*.5,P+(A-3)/2,z*.5),$.rotation.set(z*.025,0,-N*.02),r.add($)}r.add(X(new Qt(.35,.3,10),e.sup,R,P+A-6,0));let B=Mi(e,o,4.6);B.position.set(R,P+A-3,0),r.add(B),F=P+A+2,s.funnels.forEach((N,z)=>{let $=l*N,V=z?11:13;r.add(X(re([{y:P,x0:$-5,x1:$+5,hz:3.6,c:2},{y:P+V,x0:$-5.2,x1:$+3.8,hz:3.4,c:1.9}]),e.sup)),r.add(X(re([{y:P+V,x0:$-5.4,x1:$+3.6,hz:3.5,c:1.9},{y:P+V+.8,x0:$-5.6,x1:$+2.6,hz:3.3,c:1.8}]),e.black))});let k=l*.36;r.add(X(re([{y:P,x0:k-7,x1:k+7,hz:O*.6,c:1.5},{y:P+6,x0:k-5,x1:k+6,hz:O*.5,c:1.5}]),e.sup));let D=Qo(e,1.4);D.position.set(k-2,P+6,0),r.add(D),r.add(X(Xt(.35,.5,20,8),e.sup,k+3,P+6+10,0)),r.add(X(new Qt(.3,.3,8),e.sup,k+3,P+22,0));for(let N of[1,-1])for(let z=0;z<5;z++){let $=l*(.4+z*.045),V=Vp(e);V.scale.setScalar(1.35),V.position.set($,z===2?P+3:P,N*(O-2.2)),V.rotation.y=N*(z<2?-.9:-1.2)*(z<3?1:-1)*0+(N>0?-Math.PI/2.4:Math.PI/2.4),r.add(V)}}else{let U=l*.545,M=[[0,18,14],[6,14,11.5],[12,11,9.5],[18,9,8],[24,7.4,6.8],[29,6,5.6],[33,4.6,4.4]];M.forEach(([N,z,$],V)=>{let j=M[V+1];if(j&&(r.add(X(re([{y:P+N,x0:U-z/2,x1:U+z/2,hz:$/2,c:$*.32},{y:P+j[0],x0:U-j[1]/2-.4,x1:U+j[1]/2+.4,hz:j[2]/2+.3,c:$*.3}]),e.sup)),V%2===1&&r.add(X(re([{y:P+j[0]-.2,x0:U-z/2-.8,x1:U+z/2+.8,hz:$/2+.8,c:$*.3},{y:P+j[0],x0:U-z/2-.8,x1:U+z/2+.8,hz:$/2+.8,c:$*.3}]),e.sup)),V>=3)){let tt=X(new Se($*.7,.9),e.win,U+z/2+.05,P+N+2.2,0);tt.rotation.y=Math.PI/2,tt.castShadow=!1,r.add(tt)}});let v=P+33;r.add(X(new Qt(3,2.4,4),e.sup,U,v+1.2,0)),r.add(X(Xt(.7,.7,15,10).rotateX(Math.PI/2),e.sup,U-.6,v+2.8,0));let S=Qo(e,1.6);S.position.set(U+1.6,v+2.4,0),r.add(S),r.add(X(Xt(.25,.3,8,6),e.sup,U-1.6,v+6,0)),F=v+10;let R=l*s.funnels[0],A=(N,z,$,V)=>({y:P+N,x0:R-$/2-z,x1:R+$/2-z,hz:V/2,c:V*.42});r.add(X(re([A(0,0,14,10.5),A(9,3.2,11.5,8.6),A(16,6.4,9,7)]),e.sup)),r.add(X(re([A(16,6.4,9.2,7.2),A(17,6.8,9.2,7.2)]),e.black));let B=l*.4;r.add(X(re([{y:P,x0:B-5,x1:B+5,hz:4,c:1.5},{y:P+8,x0:B-3.5,x1:B+3.5,hz:3,c:1.2}]),e.sup)),r.add(X(Xt(.4,.6,22,8),e.sup,B-6,P+11,0)),r.add(X(new Qt(.3,.3,10),e.sup,B-6,P+18,0));let k=sa(e,155,.56);k.position.set(l*.6,P+1.2,0),r.add(k),k.userData.fx=null;let D=sa(e,155,.56);D.position.set(l*.335,P+1.2,0),D.rotation.y=Math.PI,r.add(D),D.userData.fx=null;for(let N of[1,-1]){let z=l*.06,$=X(new Qt(19,.8,1.1),e.metal,z,d(z)+1,N*f(z)*.55);$.rotation.y=N*.35,r.add($)}r.add(X(Xt(.5,.7,6,8),e.sup,1.5,d(1.5)+3,0));{let N=X(new Qt(14,.5,.5),e.sup,7.5,d(1.5)+6.5,0);N.rotation.z=.35,r.add(N)}for(let[N,z]of[[l*.1,3.5],[l*.1,-3.5]]){let $=new $t;$.add(X(Xt(.6,.6,9,8).rotateZ(Math.PI/2),e.heli,0,2.2,0),X(new Qt(2,.15,11),e.heli,.6,3,0),X(new Qt(6,.5,.5),e.heli,0,.6,1.6),X(new Qt(6,.5,.5),e.heli,0,.6,-1.6)),$.position.set(N,d(N),z),$.rotation.y=.2,r.add($)}for(let N of[1,-1])for(let z=0;z<3;z++){let $=Vp(e);$.scale.setScalar(1.15),$.position.set(l*(.44+z*.04),P,N*(O-2.4)),$.rotation.y=N>0?-Math.PI/2.3:Math.PI/2.3,r.add($)}}for(let U of[1,-1])for(let M=0;M<8;M++){let v=z1(e);v.position.set(l*(.36+M*.03),E+3.05,U*(O-.9)),v.rotation.y=U>0?-Math.PI/2:Math.PI/2,r.add(v)}return r.add(X(Xt(.08,.1,6,6),e.metal,l*.995,d(l*.99)+3,0),X(Xt(.08,.1,6,6),e.metal,1,d(1)+3,0)),r.traverse(U=>{U.userData&&U.userData.fx&&a.push(Object.assign({o:U,home:U.position.clone(),rot:U.rotation.y},U.userData.fx))}),r.userData={fx:a,anim:o,mastTop:F,xa:T,xb:_,length:l,items:[],conflicts:[],deckZ:d},r}function jp(n,t,e,i){let s=new $t,r=[],o=[],a=n.L,l=Iu*n.B,c=Lu(a,l),h=90,u=[];for(let S=0;S<=h;S++){let R=S/h*a;u.push(new wt(Math.max(.001,c(R)),R))}let d=new To(u,56);d.rotateZ(-Math.PI/2),d.translate(0,l/2,0);let f=d.attributes.position,p=[],x=t.T,g=new ne("#1c1f22"),m=new ne("#2a2e31");for(let S=0;S<f.count;S++){let R=f.getY(S)<x-.1?m:g;p.push(R.r,R.g,R.b)}d.setAttribute("color",new ce(p,3)),d.computeVertexNormals(),s.add(X(d,e.subBody));let b=a*.22,I=a*.86;s.add(X(re([{y:l-.35,x0:b,x1:I,hz:l*.16,c:.5},{y:l+.12,x0:b+5,x1:I-4,hz:l*.13,c:.45}]),e.subHull));let y=a*i.sail,w=a*.105,T=5.2,_=1.05,E=new $t;s.add(E);let O=(S,R)=>({y:S,x0:y-w/2*R,x1:y+w/2*R,hz:_*(.92+.08*R),c:_*.95});E.add(X(re([O(l-.3,1.04),O(l+T*.5,1),O(l+T,.94)]),e.subHull)),E.add(X(re([O(l+T,.94),{...O(l+T+.25,.9),hz:_*.7}]),e.subHull));for(let S of[1,-1]){let B=X(new Qt(2.4,.22,2.8),e.subHull,y+w*.18,l+T*.6,S*(_+1.4));s.add(B)}for(let[S,R,A]of[[.28,3.2,.22],[.12,2.4,.3],[-.05,2,.18],[-.2,1.5,.26]])s.add(X(Xt(A*.8,A,R,8),e.subHull,y+w*S,l+T+R/2,0));for(let S=0;S<3;S++)for(let R of[-.95,.95]){let A=X(Xt(.85,.85,.08,18),e.hatch,y-w*.62-S*2.3,l+.16,R);A.castShadow=!1,s.add(A)}let P=a*.05,F=a*.08,U=c(P+F*.3);for(let[S,R]of[[0,3.1],[Math.PI/2,3.6],[Math.PI,3.6],[-Math.PI/2,3.6]]){let A=new Re,B=U*.6,k=U+R,D=[0,B,0,F,B,0,F*.55,k,0,0,B,0,F*.55,k,0,-F*.1,k,0];A.setAttribute("position",new ce(D,3)),A.computeVertexNormals();let N=new Me(A,e.subFin);N.position.set(P,l/2,0),N.rotation.x=S,N.castShadow=!0,s.add(N)}let M=new $t;M.position.set(-.3,l/2,0),M.rotation.z=Math.PI/2,s.add(M);let v=new $t;M.add(v),v.add(X(Xt(.55,.05,2.2,14),e.bronze,0,1,0));for(let S=0;S<7;S++){let R=X(new Qt(1.9,.1,.7).translate(1.15,0,0),e.bronze,0,.3,0);R.rotation.set(.5,S/7*Math.PI*2,0,"YXZ"),v.add(R)}return r.push({o:v,s:1.4}),s.traverse(S=>{S.userData&&S.userData.fx&&o.push(Object.assign({o:S,home:S.position.clone(),rot:S.rotation.y},S.userData.fx))}),s.userData={fx:o,anim:r,mastTop:l+T+3.2,xa:y-w/2,xb:y+w/2,length:a,items:[],conflicts:[],deckZ:()=>l+.35},s}function Qp(n){let{x0:t,x1:e,yb:i,yt:s=i,z0:r,z1:o,fx:a=0,ax:l=0,ybf:c=i,ytf:h=s}=n,u=new Qt(1,1,1),d=u.attributes.position;for(let f=0;f<d.count;f++){let p=d.getX(f),x=d.getY(f),g=d.getZ(f),m=x>0,b=p>0,I=b?m?e-a:e:m?t+l:t,y=b?m?h:c:m?s:i;d.setXYZ(f,I,m?o:r,Math.sign(g)*y)}return u.computeVertexNormals(),u}function Br(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new ii(i);return s.colorSpace=Ze,s.anisotropy=8,s}function tm(n){return Br(512,256,(t,e,i)=>{t.clearRect(0,0,e,i),t.font='900 200px "Arial Black", Impact, Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=14,t.strokeStyle="rgba(10,12,14,.9)",t.strokeText(n,e/2,i/2+6),t.fillStyle="#f2f2ee",t.fillText(n,e/2,i/2+6)})}function H1(n){return Br(1024,128,(t,e,i)=>{t.clearRect(0,0,e,i),t.font="700 84px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ecebe6",t.fillText(n.toUpperCase(),e/2,i/2+4)})}function G1(n,t){return Br(1024,Math.round(1024*t/n),(e,i,s)=>{e.fillStyle="#3b4046",e.fillRect(0,0,i,s);for(let r=0;r<4e3;r++)e.fillStyle=`rgba(255,255,255,${Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*s,3,3);e.strokeStyle="#f1f1ec",e.lineWidth=8,e.strokeRect(14,14,i-28,s-28),e.beginPath(),e.moveTo(14,s/2),e.lineTo(i-14,s/2),e.setLineDash([40,30]),e.stroke(),e.setLineDash([]),e.strokeStyle="#f2c230",e.lineWidth=10,e.beginPath(),e.arc(i*.52,s/2,Math.min(s*.36,i*.3),0,Math.PI*2),e.stroke(),e.strokeStyle="#f1f1ec",e.lineWidth=8,e.beginPath(),e.moveTo(i*.52-30,s/2-40),e.lineTo(i*.52-30,s/2+40),e.moveTo(i*.52+30,s/2-40),e.lineTo(i*.52+30,s/2+40),e.moveTo(i*.52-30,s/2),e.lineTo(i*.52+30,s/2),e.stroke()})}function em(n,t,e){let i=Ur(n);if(i&&i.v.type!=="combatant"){let W={hullMesh:Eu,hullNumberTex:tm,canvasTex:Br},Y=i.v.look||{};if(i.v.type==="sub")return jp(n,t,e,Y);if(i.v.type==="carrier")return Zp(n,t,e,W,Y);if(i.v.type==="lhd")return Jp(n,t,e,W,Y);if(i.v.type==="bb")return Kp(n,t,e,W,Y)}let s=i&&i.v.look||{},r=new $t,o=[],a=t.parts,l=t.h.T,c=n.L,h=n.D,u=n.hull==="mono",d=c<50;r.add(Eu(a,l,{hull:e.paint.hull},{hull:e.hull,deck:e.deck}));let f=a[0],p=W=>{let Y=W/c;return n.hull==="cat"?Y<.72?n.B/2:n.B/2*(1-.55*Math.pow((Y-.72)/.28,1.4)):Y<.5?n.B/2*.98:Y<.72?ge.lerp(n.B/2*.98,f.hb(W,h*.999),(Y-.5)/.22):f.hb(W,f.deckH(Y)-.001)},x=W=>u?f.deckH(Math.min(1,Math.max(0,W/c))):Math.max(h,n.hull==="tri"?f.deckH(W/c):0),g=W=>u?f.hb(W,f.deckH(W/c)-.001):p(W);if(!u){let W=new Bi,Y=40,rt=[];for(let pt=0;pt<=Y;pt++)rt.push(pt/Y*c*(n.hull==="cat"?.97:.86));W.moveTo(0,-p(0)),rt.forEach(pt=>W.lineTo(pt,-p(pt))),[...rt].reverse().forEach(pt=>W.lineTo(pt,p(pt)));let ut=n.hull==="cat"?h*.62:h*.66,Tt=new As(W,{depth:h-ut,bevelEnabled:!1});Tt.rotateX(Math.PI/2),Tt.translate(0,h,0),r.add(X(Tt,e.sup))}if(c>=14&&!n.crewless){let W=[],Y=d?.75:1,rt=u?f.stemX(h*.98)-.6:c*(n.hull==="cat"?.95:.84),ut=.25,Tt=Math.max(12,Math.round((rt-ut)/1.5));for(let Ut of[1,-1]){let St=null;for(let Ht=0;Ht<=Tt;Ht++){let jt=ut+(rt-ut)*Ht/Tt,fe=x(jt),Ue=Ut*Math.max(.2,g(jt)-.12),Ve=[jt,fe,Ue];if(W.push(jt,fe,Ue,jt,fe+Y,Ue),St)for(let ke of[Y,Y*.5])W.push(St[0],St[1]+ke,St[2],jt,fe+ke,Ue);St=Ve}if(Ut===1){let Ht=x(ut),jt=Math.max(.2,g(ut)-.12);for(let fe of[Y,Y*.5])W.push(ut,Ht+fe,jt,ut,Ht+fe,-jt)}}let pt=new Re;pt.setAttribute("position",new ce(W,3));let Ft=new Es(pt,e.rail);r.add(Ft)}let m=(W,Y,rt=0,ut=0)=>(W.position.set(Y,x(Y)+ut,rt),r.add(W),W),b=n.off||{},I=[],y=(W,Y)=>(W.traverse(rt=>{rt.userData.slot=Y}),W),w=(W,Y,rt)=>{Y.forEach(ut=>y(ut,W)),I.push({slot:W,objs:Y,base:rt})},T=n.eq.AF||"none",_=T==="heli"?Math.min(26,c*.2):T==="helideck"?Math.min(20,c*.2):T==="uav"?Math.min(13,c*.16):T==="bay"?15:Math.max(5,c*.1),E=T==="heli"?Math.min(15,c*.11):T==="uav"?Math.min(8,c*.08):0,O=c*.01,P=O+_,F=P+E,U=d?c*.6:c*.64,M=s.split?["M1"]:["M1","M2"],v=["M1","M2"].map(W=>cn[M.includes(W)&&n.eq[W]||"none"]),S=Math.max(v[0].len+v[1].len+4,c*.1),R=F+S;U-R<c*.16&&(R=U-c*.16,S=Math.max(2,R-F)),d&&(R=Math.min(R,c*.38)),s.house&&(R=Math.min(R,U-c*s.house));let A=U-R,B=W=>Math.max(.6,g(W)-(d?.35:.6)),k=x(R),D=x(U),N=c<30?0:c<50?1:c<100?2:c<145?3:4,z=s.levels||[1,1,2,2,3][N],$=N<=1?2.2:N===2?2.5:2.7,V=z*$,j=Math.min(B(R),B(U))*(u?1:.55),tt=Math.min(k,D),ft=tt-.3,ct=j*.1/(V+.3),lt=W=>j-ct*(W-ft),Mt=n.eq.M==="spy"&&N>0,Et=N===0?1.2:V*.27,nt=Mt?Math.min(j*.42,3.8):Math.min(j*.14,1.2),Q=tt+V,J=lt(Q);r.add(X(re([{y:ft,x0:R,x1:U,hz:lt(ft),c:nt},{y:Q,x0:R+.3,x1:U-Et,hz:J,c:nt*.9}]),e.sup));let gt=$*1.05,ht=N===0?U:U-Et-.5,Ct=N===0?A*.75:ge.clamp(A*(N===1?.45:.3),4,Math.min(10,ht-R-1)),vt=ht-Ct,Ot=Q+(N===0?0:gt),Gt=Q-.05,Yt=N===0?Et:gt*.28,Wt=J*.99,oe=ge.clamp(Ct*.4,2.2,3.6);N>0&&(r.add(X(re([{y:Gt,x0:ht-oe,x1:ht,hz:Wt,c:.3},{y:Ot,x0:ht-oe+.1,x1:ht-Yt,hz:Wt*.95,c:.25}]),e.sup)),r.add(X(re([{y:Gt,x0:vt,x1:ht-oe+.3,hz:J*.72,c:.4},{y:Ot,x0:vt+.25,x1:ht-oe+.3,hz:J*.66,c:.35}]),e.sup)),r.add(X(re([{y:Ot-.02,x0:ht-oe,x1:ht-Yt+.45,hz:Wt*.97,c:.3},{y:Ot+.14,x0:ht-oe,x1:ht-Yt+.45,hz:Wt*.97,c:.3}]),e.sup)));{let W=N===0?ft:Gt,Y=Ot-W,rt=N===0?.8:N===1?.95:1.2,ut=Ot-.22-rt/2,Tt=(ut-W)/Y,pt=ht-Yt*Tt,Ft=N===0?ct:Wt*.05/Y,Ut=(N===0?lt(ut)-nt*.5:Wt-Wt*.05*Tt)-.25,St=Math.atan2(Yt,Y),Ht=X(new Se(Ut*2,rt),e.win,pt+.03,ut,0);Ht.castShadow=!1,Ht.rotation.y=Math.PI/2,Ht.rotateX(-St),r.add(Ht);let jt=[],fe=Math.max(3,Math.round(Ut*2/1.15));for(let Ve=1;Ve<fe;Ve++)jt.push(new Qt(.06,rt,.09).rotateZ(St).translate(pt+.06,ut,-Ut+2*Ut*Ve/fe));let Ue=N===0?Math.min(A*.35,4):oe-.5;for(let Ve of[1,-1]){let ke=N===0?lt(ut):Wt-Wt*.05*Tt,Te=pt-Yt*.2-Ue/2-.2,Fe=X(new Se(Ue,rt),e.win,Te,ut,Ve*(ke+.03));Fe.castShadow=!1,Fe.rotation.y=Ve>0?0:Math.PI,Fe.rotateX(-Math.atan(Ft)),r.add(Fe);for(let Ke=1;Ke<Math.max(2,Math.round(Ue/1.15));Ke++)jt.push(new Qt(.09,rt,.06).translate(Te-Ue/2+Ue*Ke/Math.max(2,Math.round(Ue/1.15)),ut,Ve*(ke+.05)))}r.add(X($i(jt),e.sup))}if(N>0){let W=[];for(let rt of[.22,.55])for(let ut=0;ut<Math.min(z,2);ut++){let Tt=R+A*rt+ut*2.2,pt=tt+ut*$+.95;for(let Ft of[1,-1]){let Ut=new Se(.75,1.75);Ut.rotateX(-Ft*Math.atan(ct)),Ft<0&&Ut.rotateY(Math.PI),Ut.translate(Tt,pt,Ft*(lt(pt)+.02)),W.push(Ut)}}let Y=X($i(W),e.door);Y.castShadow=!1,r.add(Y)}let Z=n.eq.M||"navrad",ye=Ot,ae=N===0?U-A*.45:vt+Ct*.35,we=vt,Lt=0;if(Z==="aesa"&&N>0){let W=ge.clamp(A*.17,2,N>=4?5.8:5),Y=Math.min(J*.86,N>=4?6:5.2),rt=ge.clamp(c*(N>=4?.1:.09),d?4.5:6,17)+gt;ae=vt+.4-W,we=ae-W,Lt=Y;let ut=Ip(e,o,{x0:ae-W,x1:ae+W,hz:Y,mh:rt,L:c});ut.position.y=Q-.05,r.add(ut),ye=Q+ut.userData.top}else if(Z==="spy"&&N>0){let W=tt+V*.55,Y=(W-ft)/(Q-ft),rt=nt*(1-.1*Y),ut=lt(W),Tt=Math.min(rt*.6,2.1),pt=U-Et*Y,Ft=R+.3*Y,Ut=new G,St=s.aftUp?$:0;if(St){let Te=R+.3,Fe=R+Math.min(A*.32,9);r.add(X(re([{y:Q-.1,x0:Te,x1:Fe,hz:J*.98,c:nt*.85},{y:Q+St,x0:Te+.3,x1:Fe,hz:J*.94,c:nt*.8}]),e.sup))}for(let[Te,Fe]of[[pt-rt/2,1],[Ft+rt/2,-1]])for(let Ke of[1,-1]){let Cn=new G(Te,W+(Fe<0?St:0),Ke*(ut-rt/2-(Fe<0&&St?ct*St:0)));Ut.set(Fe,Fe>0?Et/(Q-ft)*.7+.05:.05,Ke).normalize();let fi=X((()=>{let $n=Xt(Tt,Tt,.3,8);return $n.rotateY(Math.PI/8),$n.rotateX(Math.PI/2),$n})(),e.panel);fi.position.copy(Cn).addScaledVector(Ut,.12),fi.lookAt(Cn.clone().addScaledVector(Ut,10)),r.add(fi);let Gs=X((()=>{let $n=Xt(Tt*1.08,Tt*1.08,.18,8);return $n.rotateY(Math.PI/8),$n.rotateX(Math.PI/2),$n})(),e.sup);Gs.position.copy(Cn).addScaledVector(Ut,.02),Gs.lookAt(Cn.clone().addScaledVector(Ut,10)),r.add(Gs)}let Ht=ge.clamp(c*.105,10,18),jt=vt-.5,fe=new G(jt-Ht*.22,Q+Ht,0),Ue=(Te,Fe,Ke)=>{let Cn=Fe.clone().sub(Te),fi=X(Xt(Ke*.7,Ke,Cn.length(),8),e.sup);fi.position.copy(Te).add(Fe).multiplyScalar(.5),fi.quaternion.setFromUnitVectors(new G(0,1,0),Cn.normalize()),r.add(fi)};Ue(new G(jt+1.2,Q,0),fe,.45);for(let Te of[1,-1])Ue(new G(jt-3.4,Q,Te*Math.min(J*.6,2.6)),fe,.4);for(let Te of[.55,.82]){let Fe=jt+1.2-(jt+1.2-fe.x)*Te;r.add(X(new Qt(.3,.25,Te>.6?6:8),e.sup,Fe,Q+Ht*Te,0)),r.add(Vn(e,3.5,Fe,Q+Ht*Te,Te>.6?2.8:3.8),Vn(e,3.5,Fe,Q+Ht*Te,Te>.6?-2.8:-3.8))}let Ve=Mi(e,o,1.8);Ve.position.set(jt+1.2-(jt+1.2-fe.x)*.55+1,Q+Ht*.55+.15,0),r.add(Ve),r.add(X(Xt(.14,.2,4.5,6),e.sup,fe.x,fe.y+2.2,0));let ke=ps(e,.55);ke.position.set(fe.x,fe.y+.1,0),r.add(ke),ae=jt,we=jt-3.6,Lt=0,ye=fe.y+4.5}else if(Z==="radar2d"&&!d){let W=Math.min(A*.12,3.2),Y=Math.min(J*.55,3),rt=ge.clamp(c*.075,4,10)+gt;ae=vt+.4-W,we=ae-W,Lt=Y;let ut=Dp(e,o,{x0:ae-W,x1:ae+W,hz:Y,mh:rt,L:c});ut.position.y=Q-.05,r.add(ut),ye=Q+ut.userData.top}else{let W=Z==="radar2d",Y=W?ge.clamp(c*.085,2.2,5):ge.clamp(c*.07,1.4,6),rt=Np(e,o,{x:ae,mh:Y,L:c,radar:W});rt.position.y=Ot-.05,r.add(rt),ye=Ot+rt.userData.top}if(!d){let W=ge.clamp(c*.006,.4,.8),Y=Lt>0&&J-Lt>W*2.2;for(let rt of[1,-1]){let ut=ps(e,W);ut.position.set(Y?ae:vt+.9,Y?Q:Ot,rt*(Y?(Lt+J)/2:J*.5)),r.add(ut),r.add(Vn(e,ge.clamp(c*.05,3,7),vt+.4,Ot,rt*J*.55))}}let De=0;if(E>0&&s.split){let W=x(P),Y=6,rt=B(P)*.94,ut=rt*.3;for(let Tt of[1,-1]){let pt=Tt*(rt-ut),Ft=re([{y:W-.25,x0:P,x1:F+.5,hz:ut,c:.4},{y:W+Y,x0:P+.25,x1:F+.2,hz:ut*.9,c:.35}]);Ft.translate(0,0,pt),r.add(X(Ft,e.sup));let Ut=X(new Se(ut*1.5,Y*.8),e.door,P+.06,W+Y*.4-.05,pt);Ut.rotation.y=-Math.PI/2,Ut.castShadow=!1,r.add(Ut)}if(De=W+Y,n.eq.M2&&n.eq.M2!=="none"){let Tt=P+E*.5,pt=ms(n.eq.M2,e,o,rt-2*ut);pt&&(pt.position.set(Tt,W,0),r.add(pt))}if(n.eq.H&&n.eq.H!=="none"){let Tt=ms(n.eq.H,e,o,3);Tt&&(Tt.position.set(P+E*.6,De,rt-ut),r.add(Tt))}}else if(E>0){let W=T==="heli",Y=x(P),rt=W?6:3.8,ut=Math.min(B(P)*(u?.94:.62),W?7.4:4.6),Tt=Math.min(ut*.14,1.1);r.add(X(re([{y:Y-.25,x0:P,x1:F+.5,hz:ut,c:Tt},{y:Y+rt,x0:P+.25,x1:F+.2,hz:ut*.9,c:Tt*.8}]),e.sup));let pt=ut*1.45,Ft=rt*.8,Ut=X(new Se(pt,Ft),e.door,P+.06,Y+Ft/2-.05,0);Ut.rotation.y=-Math.PI/2,Ut.rotateX(-.04),Ut.castShadow=!1,r.add(Ut);let St=[];for(let Ht=1;Ht<7;Ht++)St.push(new Qt(.04,.05,pt*.98).translate(P+.03,Y+Ft*Ht/7-.05,0));if(St.push(new Qt(.12,.25,pt+.4).translate(P+.02,Y+Ft+.08,0)),r.add(X($i(St),e.sup)),De=Y+rt,n.eq.H&&n.eq.H!=="none"){let Ht=P+E*.55,jt=ms(n.eq.H,e,o,B(F));r.add(X(re([{y:De-.05,x0:Ht-2.2,x1:Ht+2.2,hz:2.1,c:.6},{y:De+.55,x0:Ht-2,x1:Ht+2,hz:1.9,c:.5}]),e.sup)),jt&&(jt.position.set(Ht,De+.55,0),r.add(jt))}}let te=["M1","M2"].some(W=>n.eq[W]==="bay"),ee=E>0&&!te&&R-F>3,H=ee?Math.max(x(F),x(R))+$*(s.house?2:1):0,C=ee?Math.min(j,B(F)*(u?.94:.62)):0;if(ee){let W=Math.min(x(F),x(R))-.3,Y=C*.1/(V+.3);r.add(X(re([{y:W,x0:F+.3,x1:R+.3,hz:C,c:.3},{y:H,x0:F+.3,x1:R+.3,hz:C-Y*(H-W),c:.3}]),e.sup)),r.add(X(new Qt(R-F,.04,(C-Y*(H-W))*1.9).translate((R+F)/2+.3,H+.01,0),e.deckDark))}let st=W=>ee&&W>F-1&&W<R+1?H-x(W):0;if(!d){let W=we-.8,Y=N>=4?2:1,rt=J*(N>=4?.4:.46),ut=ge.clamp(c*.04,2.5,7),Tt=ge.clamp(A*(Y===2?.16:.24),3,10),pt=s.funnelGap?s.funnelGap*c:1.2,Ft=W-(R+1);!s.funnelGap&&Y*Tt+(Y-1)*1.2>Ft&&(Tt=Math.max(2.4,(Ft-(Y-1)*1.2)/Y)),s.funnelGap&&(Tt=Math.min(Tt,7));for(let Ut=0;Ut<Y;Ut++){let St=W-Tt/2-Ut*(Tt+pt),Ht=St-Tt/2>R-.5,jt=Ht?Q-.05:ee&&St>F?H-.05:x(St),fe=Lp(e,Tt,Ht?rt:Math.min(rt,C*.75||rt),ut*(Ut?.92:1)+(Ht?0:Q-jt)*.55);fe.position.set(St,jt,0),r.add(fe)}}if(T==="heli"||T==="helideck"||T==="uav"){let W=B(O+_/2)*2*.98,Y=X(new Se(_,W),new tn({map:G1(_,W),roughness:.85,metalness:.05}));Y.rotation.x=-Math.PI/2,Y.position.set(O+_/2,x(O+_/2)+.04,0),Y.castShadow=!1,r.add(Y),m(T!=="uav"?Or(e):Gp(e),O+_*.5)}else if(T!=="none"){let W=O+_*.55,Y=W+(b.AF||0),rt=ms(T,e,o,B(Y),!0);rt&&(m(rt,Y),w("AF",[rt],W))}let At=U+(c-U)*(d?.42:.4),bt=U+Math.max(2.5,(c-U)*.11);if(n.eq.A&&n.eq.A!=="none"){let W=At+(b.A||0),Y=ms(n.eq.A,e,o,B(W));Y&&(m(Y,W),w("A",[Y],At))}if(n.eq.B&&n.eq.B!=="none"){let W=bt+(b.B||0),Y=ms(n.eq.B,e,o,B(W)),rt=cn[n.eq.B];if(Y)if(rt.kind!=="vls"){let ut=Math.max(2.5,rt.len*.7),Tt=X(Qp({x0:W-ut/2,x1:W+ut/2,yb:Math.min(B(W),2.6),z0:x(W)-.2,z1:x(W)+1.6,fx:.5}),e.sup);r.add(Tt),m(Y,W,0,1.6),w("B",[Y,Tt],bt)}else m(Y,W+rt.len*.25),w("B",[Y],bt)}if(!d&&c>=60&&n.eq.A&&n.eq.A!=="none"&&cn[n.eq.A].kind!=="vls"){let W=cn[n.eq.A],Y=At+(b.A||0)+Math.max(W.len*.45,2.5)+1.2;if(Y<c*.9){let ut=Math.min(g(Y)*.85,6),Tt=ut/Math.sin(1),pt=ge.clamp(c*.008,.7,1.3),Ft=x(Y)+pt/2-.05;for(let Ut of[1,-1]){let St=X(new Qt(Tt,pt,.14).translate(-Tt/2,0,0),e.sup,Y,Ft,0);St.rotation.y=Ut*1,r.add(St)}}}if(n.eq.BR&&n.eq.BR!=="none"){let W=ms(n.eq.BR,e,o,j);W&&(W.position.set(ht-(N===0?1.2:1.9),Ot,0),r.add(W))}let Dt=R-1;M.forEach(W=>{let Y=n.eq[W];if(!Y||Y==="none")return;let rt=cn[Y],ut=Math.max(rt.len,3),Tt=Dt-ut/2,pt=Tt+(b[W]||0);if(Dt-=ut+1.5,Y==="bay"){let Ut=m(na(e),pt,-1.4),St=m(na(e),pt,1.4);w(W,[Ut,St],Tt);return}let Ft=ms(Y,e,o,B(pt));Ft&&(m(Ft,pt,0,st(pt)),w(W,[Ft],Tt))});let Nt=Array.isArray(n.eq.SD)?n.eq.SD:[];if(Nt.includes("rhib")){let W=d?ge.clamp(c*.12,3.8,5.5):ge.clamp(c*.055,6,9.5),Y=W*.18,rt=R+A*(d?.3:.35),ut=tt+(d?.35:$*.5),Tt=tt-.3,pt=tt+V,Ft=(j-j*.9)/(pt-Tt),Ut=Ht=>j-(j-j*.9)*(Ht-Tt)/(pt-Tt),St=Math.min(V-(ut-tt)-.25,W*.22+.9);for(let Ht of[-1,1]){let jt=Ut(ut+St/2),fe=Hp(e,W);fe.position.set(rt,ut+W*.12,Ht*(jt+Y*.45)),r.add(fe),fe.userData.fx={kind:"boat",side:Ht,len:W,out:Y*2.4};let Ue=X(new Se(W*1.18,St),e.door,rt,ut+St/2-.2,Ht*(jt+.03));Ue.castShadow=!1,Ue.rotation.y=Ht>0?0:Math.PI,Ue.rotateX(-Math.atan(Ft)),r.add(Ue);let Ve=ut+St-.1;for(let ke of[-.3,.3])r.add(X(new Qt(.22,.22,Y*2.1),e.sup,rt+ke*W,Ve,Ht*(Ut(Ve)+Y*.9))),r.add(X(Xt(.025,.025,Ve-ut-W*.15,4),e.metal,rt+ke*W,(Ve+ut+W*.15)/2,Ht*(jt+Y*.45)));if(d)break}}if(Nt.includes("tt3"))for(let W of[-1,1]){let Y=kp(e),rt=R-2.2;Y.position.set(rt,x(rt)+st(rt),W*((ee?C*.9:B(R))-1.2)),Y.rotation.y=W*.5,r.add(Y)}if(Nt.includes("decoy"))for(let W of[-1,1]){let Y=zp(e);Y.position.set(N===0?R+.8:vt-.9,tt+V,W*(lt(tt+V)-.7)),r.add(Y)}let xt=n.eq.SN||"none";if(xt==="sonarH"||xt==="sonarHT"){let W=X(new zn(1,20,12),e.hull,c*.83,-.35,0);W.scale.set(Math.min(6,c*.05),Math.min(1.6,c*.011),Math.min(1.6,c*.011)),r.add(W)}if(xt==="sonarT"||xt==="sonarHT"){let W=X(Qp({x0:.4,x1:4.6,yb:1.2,yt:1,z0:x(2.5)-.1,z1:x(2.5)+1.6,fx:.4}),e.sup);(T==="none"||T==="bay")&&r.add(W)}if(n.num){let W=tm(String(n.num).slice(0,4)),Y=c*(d?.78:.82),rt=x(Y),ut=rt-l,Tt=Math.max(.5,Math.min(ut*.62,d?1.2:4.5)),pt=l+ut*.55,Ft=new tn({map:W,transparent:!0,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),Ut=n.hull==="cat"?h*.62:h*.66;for(let St of[1,-1]){let Ht=n.hull==="cat"?a.reduce((ke,Te)=>St*Te.y0>St*ke.y0?Te:ke):f,jt=(ke,Te)=>{let Fe=Ht.y0*St+Ht.hb(ke-Ht.x0,Te-Ht.z0);return!u&&Te>Ut&&ke<c*(n.hull==="cat"?.97:.86)&&(Fe=Math.max(Fe,p(ke))),Fe};if(jt(Y,pt)<=.1)continue;let fe=new Se(Tt*2,Tt,16,6),Ue=fe.attributes.position;for(let ke=0;ke<Ue.count;ke++){let Te=Ue.getX(ke),Fe=Ue.getY(ke),Ke=Y+Te*St,Cn=pt+Fe;Ue.setXYZ(ke,Ke,Cn,St*(jt(Ke,Cn)+.06))}fe.computeVertexNormals();let Ve=new Me(fe,Ft);Ve.renderOrder=2,r.add(Ve)}}if(n.name&&u){let W=H1(n.name.slice(0,24)),Y=Math.min(f.hb(.05,h*.95)*1.6,14),rt=Y/8,ut=new Me(new Se(Y,rt),new tn({map:W,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));ut.position.set(-.03,Math.min(h*.86,l+(h-l)*.6),0),ut.rotation.y=-Math.PI/2,r.add(ut)}let _t=[{id:"house",a:R,b:U}];E>0&&_t.push({id:"hangar",a:P,b:F}),(T==="heli"||T==="helideck"||T==="uav")&&_t.push({id:"flight",a:O,b:P});let Pt=new ni,q=I.map(W=>(Pt.makeEmpty(),W.objs.forEach(Y=>Pt.expandByObject(Y)),{slot:W.slot,base:W.base,a:Pt.min.x,b:Pt.max.x,z:Pt.min.y,w:Math.max(Math.abs(Pt.min.z),Math.abs(Pt.max.z)),objs:W.objs,bad:[]}));q.forEach((W,Y)=>{_t.forEach(ut=>{!(W.slot==="AF"&&ut.id==="flight")&&W.a<ut.b-.3&&W.b>ut.a+.3&&W.bad.push(ut.id)}),q.forEach((ut,Tt)=>{Tt!==Y&&W.a<ut.b-.2&&W.b>ut.a+.2&&W.bad.push("item:"+ut.slot)});let rt=(W.a+W.b)/2;(W.b>f.stemX(x(Math.min(c,W.b)))-.3||W.w>g(Math.min(c*.999,W.b))+.4||W.a<.2)&&W.bad.push("edge")});let yt=q.filter(W=>W.bad.length);yt.forEach(W=>{let Y=new ni;W.objs.forEach(pt=>Y.expandByObject(pt));let rt=Y.getSize(new G),ut=Y.getCenter(new G),Tt=new Me(new Qt(rt.x+.4,rt.y+.4,rt.z+.4),new Ui({color:16726832,transparent:!0,opacity:.32,depthWrite:!1}));Tt.position.copy(ut),Tt.userData.slot=W.slot,Tt.userData.warn=!0,r.add(Tt)});let mt=[];return r.traverse(W=>{W.userData&&W.userData.fx&&mt.push(Object.assign({o:W,home:W.position.clone(),rot:W.rotation.y},W.userData.fx))}),r.userData={fx:mt,anim:o,mastTop:ye,xa:R,xb:U,length:c,items:q.map(({objs:W,...Y})=>Y),conflicts:yt.map(W=>({slot:W.slot,bad:W.bad})),deckZ:x},r}function ms(n,t,e,i,s){let r=cn[n];if(!r)return null;switch(r.kind){case"gun":return Fp(t,r.cal,s);case"rws":return Up(t,!r.small,s);case"ciws":return ta(t);case"sam":return ea(t);case"vls":return Op(t,r.cells,i*1.4);case"ssm":return Bp(t,r.n);case"eoir":return Pp(t);case"radar":return Mi(t,e,2.4);case"bay":{let o=new $t,a=na(t);a.position.z=-1.4;let l=na(t);return l.position.z=1.4,o.add(a,l),o}default:return null}}function nm(n,t,e){let i=t[n]||t.haze,s=Br(256,256,(a,l,c)=>{let h=a.createImageData(l,c);for(let u=0;u<h.data.length;u+=4){let d=200+Math.random()*55;h.data[u]=h.data[u+1]=h.data[u+2]=d,h.data[u+3]=255}a.putImageData(h,0,0)});s.colorSpace=ai,s.wrapS=s.wrapT=Di,s.repeat.set(6,6);let r=a=>new tn(Object.assign({roughness:.62,metalness:.18,roughnessMap:s,envMapIntensity:.7},a)),o=Br(256,256,(a,l,c)=>{a.fillStyle="#4b5258",a.fillRect(0,0,l,c),a.fillStyle="#1b1e21";for(let h=0;h<4;h++)for(let u=0;u<5;u++)a.beginPath(),a.arc(30+u*49,40+h*58,18,0,7),a.fill()});return{paint:i,hull:r({vertexColors:!0,color:"#ffffff"}),deck:r({color:new ne(i.deck).multiplyScalar(.78),roughness:.9,metalness:.02,side:Tn}),deckDark:r({color:"#3a3f44",roughness:.8}),hatch:r({color:"#5d656c",roughness:.7}),sup:r({color:new ne(i.hull).offsetHSL(0,-.02,.03)}),metal:r({color:"#3f454a",roughness:.45,metalness:.6}),dark:r({color:"#121417",roughness:.3,metalness:.4}),glass:new tn({color:"#0b1219",roughness:.08,metalness:.9,envMapIntensity:1.2}),win:new tn({color:"#22313f",roughness:.12,metalness:.55,envMapIntensity:1.5}),panel:r({color:"#2b3036",roughness:.5,metalness:.3,side:Tn}),white:r({color:"#e9ebe8",roughness:.5,metalness:.05}),rail:new vr({color:"#c3c9ce",transparent:!0,opacity:.85}),black:r({color:"#1a1c1e",roughness:.7,metalness:.1}),door:r({color:"#4c5359",roughness:.7}),canister:r({color:"#7b8389",roughness:.55}),container:r({color:"#6b7768",roughness:.7}),containerDark:r({color:"#566152",roughness:.75}),boat:r({color:"#7d858b",roughness:.6}),heli:r({color:"#6f777e",roughness:.55}),cells:new tn({map:o,roughness:.7}),jet:r({color:"#8b939a",roughness:.5}),teak:r({color:"#6e6149",roughness:.88,metalness:0,side:Tn}),subBody:r({vertexColors:!0,color:"#ffffff",roughness:.75,metalness:.05}),subHull:r({color:"#1c1f22",roughness:.75,metalness:.05}),subFin:r({color:"#1c1f22",roughness:.75,metalness:.05,side:Tn}),bronze:r({color:"#9c7a45",roughness:.35,metalness:.8})}}var im={type:"change"},Uu={type:"start"},rm={type:"end"},Rc=new ns,sm=new dn,V1=Math.cos(70*ge.DEG2RAD),sn=new G,Dn=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fu=1e-6,Cc=class extends Uo{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ls.ROTATE,MIDDLE:ls.DOLLY,RIGHT:ls.PAN},this.touches={ONE:cs.ROTATE,TWO:cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new Bn,this._lastTargetPosition=new G,this._quat=new Bn().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Tr,this._sphericalDelta=new Tr,this._scale=1,this._panOffset=new G,this._rotateStart=new wt,this._rotateEnd=new wt,this._rotateDelta=new wt,this._panStart=new wt,this._panEnd=new wt,this._panDelta=new wt,this._dollyStart=new wt,this._dollyEnd=new wt,this._dollyDelta=new wt,this._dollyDirection=new G,this._mouse=new wt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$1.bind(this),this._onPointerDown=W1.bind(this),this._onPointerUp=X1.bind(this),this._onContextMenu=Q1.bind(this),this._onMouseWheel=Z1.bind(this),this._onKeyDown=J1.bind(this),this._onTouchStart=K1.bind(this),this._onTouchMove=j1.bind(this),this._onMouseDown=q1.bind(this),this._onMouseMove=Y1.bind(this),this._interceptControlDown=tb.bind(this),this._interceptControlUp=eb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ce.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(im),this.update(),this.state=Ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;sn.copy(e).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Dn:i>Math.PI&&(i-=Dn),s<-Math.PI?s+=Dn:s>Math.PI&&(s-=Dn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),e.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=sn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new G(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Rc.origin.copy(this.object.position),Rc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rc.direction))<V1?this.object.lookAt(this.target):(sm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rc.intersectPlane(sm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fu||this._lastTargetPosition.distanceToSquared(this.target)>Fu?(this.dispatchEvent(im),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Dn/60*this.autoRotateSpeed*t:Dn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){sn.setFromMatrixColumn(e,0),sn.multiplyScalar(-t),this._panOffset.add(sn)}_panUp(t,e){this.screenSpacePanning===!0?sn.setFromMatrixColumn(e,1):(sn.setFromMatrixColumn(e,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(t),this._panOffset.add(sn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;sn.copy(s).sub(this.target);let r=sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new wt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function W1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function X1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rm),this.state=Ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function q1(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ce.DOLLY;break;case ls.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}break;case ls.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Uu)}function Y1(n){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Z1(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(n.preventDefault(),this.dispatchEvent(Uu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(rm))}function J1(n){this.enabled!==!1&&this._handleKeyDown(n)}function K1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case cs.ROTATE:if(this.enableRotate===!1){this.state=Ce.NONE;break}this._handleTouchStartRotate(n),this.state=Ce.TOUCH_ROTATE;break;case cs.PAN:if(this.enablePan===!1){this.state=Ce.NONE;break}this._handleTouchStartPan(n),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case cs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ce.TOUCH_DOLLY_PAN;break;case cs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Uu)}function j1(n){switch(this._trackPointer(n),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ce.NONE}}function Q1(n){this.enabled!==!1&&n.preventDefault()}function tb(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function eb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Pc=class extends Me{constructor(t,e={}){super(t),this.isWater=!0;let i=this,s=e.textureWidth!==void 0?e.textureWidth:512,r=e.textureHeight!==void 0?e.textureHeight:512,o=e.clipBias!==void 0?e.clipBias:0,a=e.alpha!==void 0?e.alpha:1,l=e.time!==void 0?e.time:0,c=e.waterNormals!==void 0?e.waterNormals:null,h=e.sunDirection!==void 0?e.sunDirection:new G(.70707,.70707,0),u=new ne(e.sunColor!==void 0?e.sunColor:16777215),d=new ne(e.waterColor!==void 0?e.waterColor:8355711),f=e.eye!==void 0?e.eye:new G(0,0,0),p=e.distortionScale!==void 0?e.distortionScale:20,x=e.side!==void 0?e.side:_i,g=e.fog!==void 0?e.fog:!1,m=new dn,b=new G,I=new G,y=new G,w=new Ee,T=new G(0,0,-1),_=new Be,E=new G,O=new G,P=new Be,F=new Ee,U=new fn,M=new En(s,r,{type:Gn}),v={name:"MirrorShader",uniforms:Ns.merge([zt.fog,zt.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new Ee},sunColor:{value:new ne(8355711)},sunDirection:{value:new G(.70707,.70707,0)},eye:{value:new G},waterColor:{value:new ne(5592405)}}]),vertexShader:`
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
				}`},S=new Pn({name:v.name,uniforms:Ns.clone(v.uniforms),vertexShader:v.vertexShader,fragmentShader:v.fragmentShader,lights:!0,side:x,fog:g});S.uniforms.mirrorSampler.value=M.texture,S.uniforms.textureMatrix.value=F,S.uniforms.alpha.value=a,S.uniforms.time.value=l,S.uniforms.normalSampler.value=c,S.uniforms.sunColor.value=u,S.uniforms.waterColor.value=d,S.uniforms.sunDirection.value=h,S.uniforms.distortionScale.value=p,S.uniforms.eye.value=f,i.material=S,i.onBeforeRender=function(R,A,B){if(I.setFromMatrixPosition(i.matrixWorld),y.setFromMatrixPosition(B.matrixWorld),w.extractRotation(i.matrixWorld),b.set(0,0,1),b.applyMatrix4(w),E.subVectors(I,y),E.dot(b)>0)return;E.reflect(b).negate(),E.add(I),w.extractRotation(B.matrixWorld),T.set(0,0,-1),T.applyMatrix4(w),T.add(y),O.subVectors(I,T),O.reflect(b).negate(),O.add(I),U.position.copy(E),U.up.set(0,1,0),U.up.applyMatrix4(w),U.up.reflect(b),U.lookAt(O),U.far=B.far,U.updateMatrixWorld(),U.projectionMatrix.copy(B.projectionMatrix),F.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),F.multiply(U.projectionMatrix),F.multiply(U.matrixWorldInverse),m.setFromNormalAndCoplanarPoint(b,I),m.applyMatrix4(U.matrixWorldInverse),_.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let k=U.projectionMatrix;P.x=(Math.sign(_.x)+k.elements[8])/k.elements[0],P.y=(Math.sign(_.y)+k.elements[9])/k.elements[5],P.z=-1,P.w=(1+k.elements[10])/k.elements[14],_.multiplyScalar(2/_.dot(P)),k.elements[2]=_.x,k.elements[6]=_.y,k.elements[10]=_.z+1-o,k.elements[14]=_.w,f.setFromMatrixPosition(B.matrixWorld);let D=R.getRenderTarget(),N=R.xr.enabled,z=R.shadowMap.autoUpdate;i.visible=!1,R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(M),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(A,U),i.visible=!0,R.xr.enabled=N,R.shadowMap.autoUpdate=z,R.setRenderTarget(D);let $=B.viewport;$!==void 0&&R.state.viewport($)}}};var ra=class n extends Me{constructor(){let t=n.SkyShader,e=new Pn({name:t.name,uniforms:Ns.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:pn,depthWrite:!1});super(new Qt(1,1,1),e),this.isSky=!0}};ra.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new G},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var nb=n=>n<=0?0:n>=1?1:n*n*(3-2*n),hi=(n,t,e)=>nb((n-t)/(e-t));function om(n){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createRadialGradient(64,64,0,64,64,64);if(n==="flash"?(i.addColorStop(0,"rgba(255,255,235,1)"),i.addColorStop(.25,"rgba(255,214,120,.95)"),i.addColorStop(.6,"rgba(255,120,30,.35)"),i.addColorStop(1,"rgba(255,80,0,0)")):(i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.45,"rgba(255,255,255,.45)"),i.addColorStop(1,"rgba(255,255,255,0)")),e.fillStyle=i,e.fillRect(0,0,128,128),n==="smoke")for(let r=0;r<26;r++)e.fillStyle=`rgba(0,0,0,${Math.random()*.08})`,e.beginPath(),e.arc(30+Math.random()*68,30+Math.random()*68,6+Math.random()*14,0,7),e.fill();let s=new ii(t);return s.colorSpace=Ze,s}function am(n){let t=om("smoke"),e=om("flash"),i=[],s=[];function r(M){let v=s.pop(),S=M.kind==="flash";v||(v=new _r(new ws({transparent:!0,depthWrite:!1})));let R=v.material;R.map=S?e:t,R.blending=S?ki:hs,R.color.set(M.color||(S?16777215:14672870)),R.opacity=M.alpha==null?.8:M.alpha,R.toneMapped=!S,R.needsUpdate=!0,R.rotation=Math.random()*6.3,v.position.copy(M.p),v.scale.setScalar(M.s||1),v.renderOrder=S?5:4,n.add(v),i.push({sp:v,v:(M.v||new G).clone(),age:0,life:M.life||2,s0:M.s||1,grow:M.grow==null?2:M.grow,a0:R.opacity,drag:M.drag==null?.6:M.drag,rise:M.rise||0})}function o(M){for(let v=i.length-1;v>=0;v--){let S=i[v];S.age+=M;let R=S.age/S.life;if(R>=1){n.remove(S.sp),s.push(S.sp),i.splice(v,1);continue}S.v.multiplyScalar(Math.max(0,1-S.drag*M)),S.v.y+=S.rise*M,S.sp.position.addScaledVector(S.v,M),S.sp.scale.setScalar(S.s0*(1+S.grow*R)),S.sp.material.opacity=S.a0*(1-R)*(R<.08?R/.08:1)}}let a=null,l=null,c=[],h=[],u=!1,d=!1,f=new G,p=new G;function x(){h=[],u=!1,d=!1,c.forEach(M=>{M.o.position.copy(M.home),M.o.rotation.set(0,M.rot,0),M.kind==="gun"&&(M.pv.rotation.z=.06,M.pv.position.x=M.px)}),i.forEach(M=>{n.remove(M.sp),s.push(M.sp)}),i.length=0,y.forEach(M=>n.remove(M)),y.length=0}function g(M,v){x(),a=M,l=v,c=M&&M.userData.fx||[]}let m=M=>c.filter(v=>v.kind===M);function b(M){let v=m("heli")[0];if(!v)return;let S=v.o.position.clone(),R=l.B||l.L/7,A=v.alt,B=new G(v.home.x+l.L*.1,v.home.y+A,R/2+Math.max(9,l.L*.07)),k=0;u=M,h=h.filter(D=>D.tag!=="heli"),h.push({tag:"heli",it:v,step(D){k+=D;let N=M?Math.min(1,k/2.2):1-hi(k,9,12);if(v.rotor.rotation.y+=D*22*N,v.tail&&(v.tail.rotation.z+=D*60*N),M){let tt=hi(k,2.5,5),ft=hi(k,5,11),ct=v.home.clone();return ct.y+=6*tt,ct.lerp(B,ft),ct.y=v.home.y+6*tt+(B.y-v.home.y-6)*ft,ct.y+=Math.sin(k*1.3)*.25*ft,v.o.position.copy(ct),v.o.rotation.z=-.12*Math.sin(Math.PI*ft),v.o.rotation.x=.1*Math.sin(Math.PI*ft),k>2&&k<5.5&&Math.random()<D*22&&(v.o.getWorldPosition(f),f.y=.4,r({p:f.add(p.set((Math.random()-.5)*10,0,(Math.random()-.5)*10)),v:p.set((Math.random()-.5)*6,.6,(Math.random()-.5)*6),s:3,life:1.6,alpha:.25,grow:1.5})),!1}let z=hi(k,0,6),$=hi(k,6,9),V=v.home.clone();V.y+=6;let j=S.clone().lerp(V,z);return j.y=S.y+(V.y-S.y)*z-6*$,v.o.position.copy(j),v.o.rotation.z=.1*Math.sin(Math.PI*z),v.o.rotation.x=-.08*Math.sin(Math.PI*z),k>12.5}})}function I(){let M=m("gun").sort((D,N)=>N.cal-D.cal)[0];if(!M)return;h=h.filter(D=>D.tag!=="gun"),M.o.rotation.y=M.rot,M.pv.rotation.z=.06;let v=M.rot===0?-.5:.5,S=ge.clamp(M.cal/76,.4,2),R=[1.6,2.5,3.4],A=0,B=0;h.push({tag:"gun",step(D){A+=D;let N=hi(A,0,1.4)*(1-hi(A,4.6,6));M.o.rotation.y=M.rot+v*N,M.pv.rotation.z=.06+.16*N;let z=0;return R.forEach(($,V)=>{let j=A-$;j>=0&&j<.45&&(z=Math.max(z,j<.05?j/.05:1-(j-.05)/.4)),j>=0&&B<=V&&(B=V+1,k())}),M.pv.position.x=M.px-z*.3*S,A>6.2}});function k(){M.pv.updateWorldMatrix(!0,!1);let D=M.pv.localToWorld(new G(M.muzzle+.2,0,0)),N=M.pv.localToWorld(new G(M.muzzle+1.2,0,0)).sub(D).normalize();r({kind:"flash",p:D.clone().addScaledVector(N,1.5*S),s:7*S,life:.18,grow:.5,alpha:1}),r({kind:"flash",p:D.clone().addScaledVector(N,4.5*S),s:5*S,life:.12,grow:.3,alpha:1}),r({kind:"flash",p:D.clone(),s:3*S,life:.1,grow:.2,alpha:.9});for(let z=0;z<14;z++)r({p:D.clone().addScaledVector(N,(1+z*.55)*S),v:N.clone().multiplyScalar((8-z*.6)*S).add(p.set((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2)),s:(1.4+z*.25)*S,life:2.6+Math.random(),alpha:.55,grow:2.4,drag:1.1,rise:.4,color:13948630})}}let y=[],w=0;function T(M){let v=new $t,S=M*.045,R=new tn({color:15264488,roughness:.5}),A=new tn({color:2764080,roughness:.6}),B=new Me(new ss(S,S,M*.82,10),R);B.position.y=M*.41,v.add(B);let k=new Me(new xo(S,M*.18,10),A);k.position.y=M*.91,v.add(k);for(let N=0;N<4;N++){let z=new Me(new Qt(S*2.6,M*.1,.04),R);z.position.y=M*.06,z.rotation.y=N*Math.PI/2,z.position.x=Math.cos(N*Math.PI/2)*S,z.position.z=-Math.sin(N*Math.PI/2)*S,v.add(z)}let D=new _r(new ws({map:e,blending:ki,transparent:!0,depthWrite:!1,toneMapped:!1}));return D.scale.set(S*9,S*16,1),D.position.y=-S*5,v.add(D),v.userData.flame=D,v}function _(){let M=m("vls")[0],v=a.localToWorld(new G(1,0,0)).sub(a.localToWorld(new G(0,0,0))).normalize();if(M){let k=M.cells[w++*5%M.cells.length];M.o.updateWorldMatrix(!0,!1);let D=M.o.localToWorld(new G(k[0],M.top,k[1]));return E(D,new G(0,1,0),p.copy(v).setY(.35).normalize().clone(),!0)}let S=m("ssm")[0];if(!S)return;let R=S.racks[w++%S.racks.length];R.rack.updateWorldMatrix(!0,!1);let A=R.rack.localToWorld(new G(R.x,R.y,R.z)),B=R.rack.localToWorld(new G(R.x,R.y,R.z+1)).sub(A).normalize();E(A,B,B.clone().setY(.06).normalize(),!1)}function E(M,v,S,R){let A=R?5.6:5,B=T(A);B.position.copy(M).addScaledVector(v,R?-A*.6:-A*.5),n.add(B),y.push(B);for(let tt=0;tt<4;tt++)r({kind:"flash",p:M.clone().addScaledVector(v,.6+tt*.4),s:4-tt*.6,life:.35,grow:.8,alpha:1});for(let tt=0;tt<(R?22:14);tt++){let ft=Math.random()*6.3,ct=3+Math.random()*7;r({p:M.clone().addScaledVector(v,R?.5:-1),v:p.set(Math.cos(ft)*ct,1+Math.random()*5,Math.sin(ft)*ct).addScaledVector(v,R?0:-6),s:2.4+Math.random()*1.6,life:3+Math.random()*2,alpha:.7,grow:2.6,drag:.9,rise:.5,color:14869731})}let k=0,D=R?0:25,N=0,z=B.position,$=v.clone(),V=new G(0,1,0),j=R?1.1:.5;h.push({tag:"msl"+w,step(tt){if(k+=tt,B.parent){for(D=Math.min(320,D+tt*(k<1.3?30:140)),k>j&&$.copy(v).lerp(S,Math.min(1,(k-j)/1.8)).normalize(),z.addScaledVector($,D*tt),B.quaternion.setFromUnitVectors(V,$),B.userData.flame.scale.y=A*.045*(14+Math.random()*6),N+=tt;N>.022;)N-=.022,r({p:z.clone().addScaledVector($,-A*.1),v:p.set((Math.random()-.5)*1.5,Math.random(),(Math.random()-.5)*1.5),s:1.6+Math.min(2,k*.6),life:3.5+Math.random()*1.5,alpha:.6,grow:3,drag:.4,rise:.25,color:15527662});(z.length()>2600||k>9)&&(n.remove(B),y.splice(y.indexOf(B),1))}return!B.parent&&k>9}})}function O(){let M=m("boat");if(!M.length)return;let v=M.find(N=>N.side>0)||M[0];if(d)return;d=!0;let S=l.T,R=v.side,A=v.home.clone(),B=0,k=0,D=A.clone();D.z+=R*v.out,h.push({tag:"boat",step(N){B+=N;let z=v.o.position;if(B<6)return z.copy(A).lerp(D,hi(B,0,1.5)),z.y=A.y+(S+.15-A.y)*hi(B,1.6,5.5),v.o.rotation.x=.04*Math.sin(B*3)*hi(B,1.6,2.2)*(1-hi(B,5,5.5)),!1;let $=B-6,V=Math.min(1,$/14),j=6*$+2.2*$*$,tt=R*Math.min(.9,$*.12);for(z.x=D.x+Math.cos(tt)*j*.9,z.z=D.z+R*Math.sin(Math.abs(tt))*j*.8,z.y=S+.15+Math.sin(B*2.2)*.08,v.o.rotation.y=v.rot-tt*.9,v.o.rotation.z=.08*Math.min(1,$/2),k+=N;k>.06;)k-=.06,v.o.getWorldPosition(f),r({p:f.setY(.25),v:p.set((Math.random()-.5)*1.4,.2,(Math.random()-.5)*1.4),s:1.2*v.len/7,life:2.4,alpha:.5,grow:2.2,drag:.5,color:16777215});return V>=1}})}function P(M){for(let v=h.length-1;v>=0;v--)h[v].step(M)&&h.splice(v,1);o(M)}function F(M){a&&(M==="heli"?b(!u):M==="gun"?I():M==="vls"?_():M==="boat"?O():M==="reset"&&x())}function U(){let M=new Set(c.map(S=>S.kind)),v=m("heli")[0];return{heli:M.has("heli"),drone:!!(v&&v.alt<14),gun:M.has("gun"),vls:M.has("vls")||M.has("ssm"),boat:M.has("boat")}}return{setShip:g,update:P,play:F,reset:x,avail:U,get air(){return u},get boatOut(){return d},get busy(){return h.length>0}}}function lm(n,t){let e=new xc({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.toneMapping=Oo,e.toneMappingExposure=.5,e.shadowMap.enabled=!0,e.shadowMap.type=Rs,n.prepend(e.domElement),e.domElement.className="wb-canvas";let i=new gr,s=new fn(38,16/9,.3,3e4),r=new Cc(s,e.domElement);r.enableDamping=!0,r.dampingFactor=.08,r.maxPolarAngle=Math.PI*.492,r.autoRotateSpeed=.6;let o=new ra;o.scale.setScalar(2e4);let a=o.material.uniforms;a.turbidity.value=3,a.rayleigh.value=1.2,a.mieCoefficient.value=.004,a.mieDirectionalG.value=.82,a.cloudCoverage&&(a.cloudCoverage.value=.14,a.cloudDensity.value=.3);let l=new Ir(e),c=new gr,h=null,u=new Co().load(t+"assets/img/waternormals.jpg",nt=>{nt.wrapS=nt.wrapT=Di});u.wrapS=u.wrapT=Di;let d=null,f=0;function p(nt){d&&(i.remove(d),d.geometry.dispose(),d.material.dispose()),d=new Pc(new Se(24e3,24e3),{textureWidth:nt,textureHeight:nt,waterNormals:u,sunDirection:new G,sunColor:16777215,waterColor:940678,distortionScale:3.2,fog:!1,alpha:1}),d.material.fragmentShader=d.material.fragmentShader.replace("reflectionSample + specularLight, reflectance","reflectionSample * 0.6 + specularLight, reflectance * 0.8"),d.rotation.x=-Math.PI/2,d.material.uniforms.size.value=4,i.add(d),f=nt}p(512);let x=new wr(16777215,3);x.castShadow=!0,x.shadow.mapSize.set(2048,2048),x.shadow.bias=-4e-4,x.shadow.normalBias=.04,i.add(x,x.target);let g=new Io(14543348,5597562,1.1);i.add(g);let m=new wr(14083314,.9);i.add(m,m.target);let b=new $t;i.add(b);let I=am(i),y=null,w=100,T=4,_=10;function E(nt){let Q=document.createElement("canvas");Q.width=512,Q.height=256;let J=Q.getContext("2d");J.fillStyle="#000",J.fillRect(0,0,512,256);for(let vt=0;vt<2600;vt++){let Ot=Math.random(),Gt=nt==="wake"?.08+Ot*.92:.25+Ot*.75,Yt=.5+(Math.random()-.5)*Gt*(nt==="wake"?1:.9),Wt=(nt==="wake"?(1-Ot)*.5:(1-Ot)*.6)*Math.random();J.fillStyle=`rgba(255,255,255,${Wt})`,!(nt==="bow"&&Ot<.04)&&(J.beginPath(),J.ellipse(Ot*512,Yt*256,3+Math.random()*10,1+Math.random()*3,0,0,7),J.fill())}let gt=J.createLinearGradient(0,0,512,0),ht=J.createLinearGradient(0,0,0,256);for(let[vt,Ot,Gt]of[[gt,.12,.88],[ht,.25,.75]])vt.addColorStop(0,"rgba(0,0,0,1)"),vt.addColorStop(Ot,"rgba(0,0,0,0)"),vt.addColorStop(Gt,"rgba(0,0,0,0)"),vt.addColorStop(1,"rgba(0,0,0,1)");if(J.fillStyle=ht,J.fillRect(0,0,512,256),nt==="bow")J.fillStyle=gt,J.fillRect(0,0,512,256);else{let vt=J.createLinearGradient(0,0,512,0);vt.addColorStop(0,"rgba(0,0,0,0.6)"),vt.addColorStop(.04,"rgba(0,0,0,0)"),vt.addColorStop(.75,"rgba(0,0,0,0)"),vt.addColorStop(1,"rgba(0,0,0,1)"),J.fillStyle=vt,J.fillRect(0,0,512,256)}let Ct=new ii(Q);return Ct.colorSpace=Ze,Ct}let O=new Ui({map:E("wake"),transparent:!0,depthWrite:!1,opacity:0,blending:ki,toneMapped:!1}),P=new Ui({map:E("bow"),transparent:!0,depthWrite:!1,opacity:0,blending:ki,toneMapped:!1}),F=new Me(new Se(1,1),O);F.rotation.x=-Math.PI/2,F.position.y=.06,i.add(F);let U=new Me(new Se(1,1),P),M=U.clone();[U,M].forEach(nt=>{nt.rotation.x=-Math.PI/2,nt.position.y=.07,i.add(nt)});let v={elev:38,azim:42,sea:2,speed:.5,quality:"high",running:!0},S=new G;function R(){let nt=ge.degToRad(90-v.elev),Q=ge.degToRad(v.azim);S.setFromSphericalCoords(1,nt,Q),a.sunPosition.value.copy(S),d.material.uniforms.sunDirection.value.copy(S).normalize();let J=ge.clamp(v.elev/25,0,1);x.color.setRGB(1,.72+.28*J,.5+.5*J),x.intensity=.6+2.6*ge.clamp(v.elev/20,0,1),g.intensity=.55+.6*ge.clamp(v.elev/30,0,1),m.intensity=.35+.55*ge.clamp(v.elev/30,0,1),e.toneMappingExposure=.5+.12*ge.clamp(v.elev/30,0,1),o.removeFromParent(),c.add(o),h&&h.dispose(),h=l.fromScene(c),i.environment=h.texture,c.remove(o),i.add(o),A()}function A(){let nt=Math.max(60,w*1.2);x.position.copy(S).multiplyScalar(nt*2).add(new G(0,0,0)),x.target.position.set(0,_*.5,0),m.position.set(-S.x*nt,nt*.6,-S.z*nt),m.target.position.set(0,_*.5,0);let Q=x.shadow.camera,J=w*.62+8;Q.left=-J,Q.right=J,Q.top=J,Q.bottom=-J,Q.near=1,Q.far=nt*4,Q.updateProjectionMatrix()}function B(nt){v.sea=nt,d.material.uniforms.distortionScale.value=1.2+nt*1.1,d.material.uniforms.size.value=5-nt*.5}function k(nt){v.speed=nt}function D(nt,Q){y&&(b.remove(y),N(y)),y=nt,w=Q.L,T=Q.T,_=Q.D,y.position.set(-w/2,-T,0),b.add(y),I.setShip(y,Q);let J=(Q.B||w/7)/2;F.scale.set(w*2.6,J*7,1),F.position.x=-w/2-w*1.25,U.scale.set(w*.26,J*1.1,1),M.scale.copy(U.scale),U.position.set(w*.3,.07,J*.95),M.position.set(w*.3,.07,-J*.95),U.rotation.z=.12,M.rotation.z=-.12,r.minDistance=Math.max(6,w*.35),r.maxDistance=Math.max(80,w*7),A()}function N(nt){nt.traverse(Q=>{Q.geometry&&Q.geometry.dispose(),Q.material&&Q.material.map&&Q.material.map.isCanvasTexture&&Q.material.map.dispose()})}let z={hero:[.95,.5,.8],side:[.02,.12,1.25],bow:[1.25,.18,.35],stern:[-1.1,.3,.65],top:[.01,1.35,.02],low:[.85,.035,.7]};function $(nt){let Q=s.aspect<.85&&(nt==="hero"||!nt),J=Q?[.82,.78,.4]:z[nt]||z.hero,gt=Math.max(14,w*.78)*Math.max(1,(Q?.95:1.5)/Math.max(.3,s.aspect));s.position.set(J[0]*gt,Math.max(1.2,J[1]*gt),J[2]*gt),r.target.set(w*.02,_*.35+(nt==="top"?0:w*.02),0),r.update()}function V(){let nt=n.clientWidth,Q=n.clientHeight;!nt||!Q||(e.setSize(nt,Q,!1),s.aspect=nt/Q,s.updateProjectionMatrix())}new ResizeObserver(V).observe(n);function j(nt){v.quality=nt,e.setPixelRatio(nt==="high"?Math.min(window.devicePixelRatio||1,2):1),e.shadowMap.enabled=nt==="high",x.castShadow=nt==="high",i.traverse(Q=>{Q.material&&(Q.material.needsUpdate=!0)}),(nt==="high"?512:256)!==f&&(p(nt==="high"?512:256),B(v.sea),R()),V()}let tt=new No,ft=0,ct=!0;new IntersectionObserver(nt=>{ct=nt[0].isIntersecting}).observe(n);function lt(){requestAnimationFrame(lt),tt.update(),!(!ct||document.hidden)&&(Mt(Math.min(.05,tt.getDelta())),r.update(),e.render(i,s))}function Mt(nt){ft+=nt,d.material.uniforms.time.value+=nt*(.35+v.sea*.12);let Q=v.sea/5,J=Math.min(1,40/Math.max(10,w));b.rotation.x=Math.sin(ft*.55)*.05*Q*(.4+J)+Math.sin(ft*.21)*.01*Q,b.rotation.z=Math.sin(ft*.43+1)*.02*Q*(.3+J),b.position.y=Math.sin(ft*.5)*.25*Q*(.5+J);let gt=v.speed;O.opacity=Math.min(.7,gt*1),P.opacity=Math.min(.5,gt*.75),O.map.offset.x=Math.sin(ft*.7)*.004*gt,P.map.offset.y=Math.sin(ft*2.1)*.01*gt,y&&y.userData.anim.forEach(ht=>{ht.o.rotation.y+=nt*ht.s}),b.updateMatrixWorld(!0),I.update(nt)}function Et(nt=2){let Q=e.getPixelRatio(),J=n.clientWidth,gt=n.clientHeight;e.setPixelRatio(Math.min(4,Q*nt)),e.setSize(J,gt,!1),e.render(i,s);let ht=e.domElement.toDataURL("image/png");return e.setPixelRatio(Q),e.setSize(J,gt,!1),e.render(i,s),ht}return R(),B(v.sea),V(),lt(),{renderer:e,scene:i,camera:s,controls:r,setShip:D,view:$,snapshot:Et,setQuality:j,setSea:B,setSpeed:k,tick:Mt,play:nt=>I.play(nt),fxAvail:()=>I.avail(),get fx(){return I},setSun(nt,Q){v.elev=nt,Q!=null&&(v.azim=Q),R()},autoRotate(nt){r.autoRotate=nt},get state(){return v}}}function ib(n,t,e){let i=t/n.L,s=n.keel(i),r=n.deckH(i),o=[];for(let l=0;l<=e;l++){let c=s+(r-s)*l/e;o.push([n.hb(t,Math.min(r-1e-6,c)),c])}let a=[];o.forEach(([l,c])=>a.push([n.y0+l,n.z0+c]));for(let l=o.length-1;l>=0;l--)a.push([n.y0-o[l][0],n.z0+o[l][1]]);return a}function sb(n,t,e,i){let s=[],r=n.length,o=h=>t*h[0]+e*h[1]-i;for(let h=0;h<r;h++){let u=n[h],d=n[(h+1)%r],f=o(u),p=o(d);if(f<=0&&s.push(u),f<=0!=p<=0){let x=f/(f-p);s.push([u[0]+(d[0]-u[0])*x,u[1]+(d[1]-u[1])*x])}}let a=0,l=0,c=0;for(let h=0,u=s.length;h<u;h++){let d=s[h],f=s[(h+1)%u],p=d[0]*f[1]-f[0]*d[1];a+=p,l+=(d[0]+f[0])*p,c+=(d[1]+f[1])*p}return a/=2,Math.abs(a)<1e-9?{A:0,y:0,z:0}:{A:Math.abs(a),y:l/(6*a),z:c/(6*a)}}function rb(n,t=30,e=20){let i=[];for(let s of n){let r=s.L/t;for(let o=0;o<t;o++)i.push({dx:r,poly:ib(s,(o+.5)*r,e)})}return i}function Ou(n,t,e,i){let s=0,r=0,o=0;for(let a of n){let l=sb(a.poly,t,e,i);s+=l.A*a.dx,r+=l.A*l.y*a.dx,o+=l.A*l.z*a.dx}return{V:s,y:s?r/s:0,z:s?o/s:0}}function Ic(n,t,e,i=2.5,s=80){let r=rb(n),o=Ou(r,0,1,t).V,a=0,l=0;r.forEach(h=>h.poly.forEach(([u,d])=>{a=Math.max(a,d),l=Math.max(l,Math.abs(u))}));let c=[];for(let h=0;h<=s+1e-9;h+=i){let u=h*Math.PI/180,d=-Math.sin(u),f=Math.cos(u),p=-l-1,x=a+l+1,g=null;for(let m=0;m<28;m++){let b=(p+x)/2;g=Ou(r,d,f,b),g.V<o?p=b:x=b}g=Ou(r,d,f,(p+x)/2),c.push({deg:h,gz:g.y*Math.cos(u)+(g.z-e)*Math.sin(u)})}return c}function Lc(n,t,e){let i=Math.PI/180,s=(c,h)=>{let u=0;for(let d=0;d<n.length-1;d++){let f=n[d],p=n[d+1];if(p.deg<=c||f.deg>=h)continue;let x=Math.max(c,f.deg),g=Math.min(h,p.deg),m=b=>f.gz+(p.gz-f.gz)*(b-f.deg)/(p.deg-f.deg);u+=.5*(m(x)+m(g))*(g-x)*i}return u},r=n[0];n.forEach(c=>{c.gz>r.gz&&(r=c)});let o=Math.max(...n.filter(c=>c.deg>=30).map(c=>c.gz)),a=null;for(let c=1;c<n.length;c++)if(n[c].gz<0&&n[c-1].gz>=0&&n[c].deg>5){a=n[c-1].deg+(n[c].deg-n[c-1].deg)*n[c-1].gz/(n[c-1].gz-n[c].gz);break}let l=[{id:"a30",val:s(0,30),min:.055,unit:"m\xB7rad",d:2},{id:"a40",val:s(0,40),min:.09,unit:"m\xB7rad",d:3},{id:"a3040",val:s(30,40),min:.03,unit:"m\xB7rad",d:3},{id:"gz30",val:o,min:.2,unit:"m",d:2},{id:"amax",val:r.deg,min:e?10:25,unit:"\xB0",d:0},{id:"gm",val:t,min:.15,unit:"m",d:2}];return l.forEach(c=>{c.ok=c.val>=c.min}),{items:l,pass:l.every(c=>c.ok),maxGz:r.gz,maxDeg:r.deg,vanish:a}}var Bu=(n,t,e)=>Ec(n.parts,n.h,e,t.hull).PE/Dr[t.prop].eta*1.15;function ku(n,t,e){let i=[];for(let s=4;s<=e+1e-9;s+=Math.max(.5,e/40))i.push({v:s,P:Bu(t,n,s)});return i}function cm(n,t,e){let i=2,s=70;if(Bu(t,n,s)<=e)return s;for(let r=0;r<40;r++){let o=(i+s)/2;Bu(t,n,o)<=e?i=o:s=o}return i}function ob(n,t){return n.GM>0?2*(.373+.023*(t/n.h.T)-.043*(n.h.Lwl/100))*t/Math.sqrt(n.GM):NaN}function ab(n,t){let e=Ic(t.parts,t.h.T,t.KG+.1);return{gz:e,imo:Lc(e,t.GM,n.hull!=="mono")}}function zu(n,t){let e=ab(n,t);return{r:t,st:e,coefs:Ko(t.parts,t.h),roll:ob(t,n.hull==="mono"?n.B:t.h.Bwl)}}function hm(n){let t=JSON.parse(JSON.stringify(n));return delete t.lines,delete t.form,delete t._Td,Wi(t)}var um={mono:[{id:"slender",LB:8.6,BD:1.6,LBs:4.6,BDs:1.9},{id:"balanced",LB:7.4,BD:1.62,LBs:3.9,BDs:1.9},{id:"stable",LB:6.2,BD:1.7,LBs:3.4,BDs:2}],cat:[{id:"slender",LB:3.9,BD:2.6,LBs:3.9,BDs:2.6},{id:"balanced",LB:3.3,BD:2.7,LBs:3.3,BDs:2.7},{id:"stable",LB:2.8,BD:2.8,LBs:2.8,BDs:2.8}],tri:[{id:"slender",LB:4.6,BD:3.2,LBs:4.6,BDs:3.2},{id:"balanced",LB:4,BD:3.3,LBs:4,BDs:3.3},{id:"stable",LB:3.4,BD:3.4,LBs:3.4,BDs:3.4}]},lb=n=>n.eq.AF==="heli"?90:n.eq.AF==="helideck"?70:n.eq.AF==="uav"?38:12,dm=n=>Math.round(n*10)/10;function cb(n,t,e){let i=n.hull==="mono"?Math.min(1,Math.max(0,(e-18)/52)):1,s=t.LBs+(t.LB-t.LBs)*i,r=t.BDs+(t.BD-t.BDs)*i,o=dm(Math.min(40,Math.max(3,e/s))),a=dm(Math.min(20,Math.max(1.5,o/r)));return Object.assign(JSON.parse(JSON.stringify(n)),{L:Math.round(e),B:o,D:a})}var hb=n=>n.checks.every(t=>t.ok);function Dc(n,t){let e=um[n.hull]||um.mono,i=n._minT||0,s=a=>hb(a)&&a.disp>=i,r=e.map(a=>({s:a,L:Math.max(lb(n),n.hull==="mono"?12:14),done:!1,hit:null})),o=220;return new Promise(a=>{function l(){let c=performance.now();for(;performance.now()-c<30;){let u=r.find(p=>!p.done);if(!u)break;let d=cb(n,u.s,u.L);d._fast=!0;let f=Wi(d);if(s(f)){delete d._fast;let p=Wi(d),x=Lc(Ic(p.parts,p.h.T,p.KG+.1,5,60),p.GM,d.hull!=="mono");if(s(p)&&x.pass){u.hit={d,r:p,shape:u.s.id},u.done=!0;continue}}u.L=u.L<40?u.L+1:u.L*1.03,u.L>o&&(u.done=!0)}let h=r.reduce((u,d)=>u+(d.done?1:Math.min(.95,(d.L-12)/(o-12))),0)/r.length;t&&t(h),r.every(u=>u.done)?a(r.map(u=>u.hit).filter(Boolean)):setTimeout(l,0)}l()})}var ks={patrol:{ko:"\uC5F0\uC548 \uACBD\uBE44",en:"Coastal patrol",icon:"\u2693",kd:"\uD574\uC548 \uAC00\uAE4C\uC774 \uC21C\uCC30\xB7\uAC80\uBB38",ed:"Patrol and inspect near the coast",eq:{A:"gun40",BR:"eoir",M:"radar2d",M2:"rws12",SD:["rhib"]},air:"none",airs:["none","uav","helideck"],speeds:[24,28,32],ranges:[800,1500,2500],small:!0,minT:200,ref:{ko:"\uAC80\uB3C5\uC218\uB9AC\uAE09 \uACE0\uC18D\uD568 570 t, \uCC38\uC218\uB9AC\uAE09 200 t\uAE09",en:"Gumdoksuri-class 570 t, Chamsuri-class about 200 t"}},asw:{ko:"\uB300\uC7A0 \uD638\uC704",en:"Anti-submarine escort",icon:"\u25CE",kd:"\uC7A0\uC218\uD568 \uCC3E\uAE30, \uD5EC\uAE30\xB7\uC5B4\uB8B0\xB7\uC18C\uB098",ed:"Hunt submarines: helicopter, torpedoes, sonar",eq:{A:"gun76",B:"vls16",BR:"eoir",M:"radar2d",SD:["rhib","tt3","decoy"],H:"ciws",SN:"sonarHT"},air:"heli",airs:["none","helideck","heli"],speeds:[26,28,30],ranges:[3e3,4500,7e3],minT:3e3,ref:{ko:"\uB300\uAD6C\uAE09 \uD638\uC704\uD568 \uB9CC\uC7AC 3,600 t (122 m)",en:"Daegu-class frigate 3,600 t full load (122 m)"}},aaw:{ko:"\uD568\uB300 \uBC29\uACF5",en:"Fleet air defence",icon:"\u2726",kd:"\uD070 \uB808\uC774\uB354\uC640 \uBBF8\uC0AC\uC77C\uB85C \uD568\uB300 \uC9C0\uD0A4\uAE30",ed:"Big radar and missiles to guard a fleet",eq:{A:"gun127",B:"vls64",BR:"ciws",M:"aesa",M1:"ssm8",M2:"vls32",SD:["rhib","tt3","decoy"],H:"ciws",SN:"sonarHT"},air:"heli",airs:["none","helideck","heli"],speeds:[28,30,32],ranges:[4e3,5500,7e3],minT:7e3,ref:{ko:"45\uD615 \uAD6C\uCD95\uD568 7,350~8,500 t (152 m), \uC138\uC885\uB300\uC655\uAE09 \uB9CC\uC7AC 10,000 t (166 m)",en:"Type 45 destroyer 7,350 to 8,500 t (152 m), Sejong the Great-class 10,000 t full load (166 m)"}},multi:{ko:"\uB2E4\uBAA9\uC801 \uD638\uC704",en:"General-purpose frigate",icon:"\u25C6",kd:"\uB300\uACF5\xB7\uB300\uD568\xB7\uB300\uC7A0\uC744 \uACE0\uB974\uAC8C",ed:"A bit of everything: air, surface, submarine",eq:{A:"gun76",B:"vls32",BR:"eoir",M:"aesa",M1:"ssm8",SD:["rhib","tt3","decoy"],H:"ram",SN:"sonarH"},air:"heli",airs:["none","helideck","heli"],speeds:[26,28,30],ranges:[3500,4500,6e3],minT:4e3,ref:{ko:"FREMM \uD638\uC704\uD568 6,000~6,700 t (142 m), \uB300\uAD6C\uAE09 \uB9CC\uC7AC 3,600 t",en:"FREMM frigate 6,000 to 6,700 t (142 m), Daegu-class 3,600 t full load"}},module:{ko:"\uC784\uBB34 \uBAA8\uB4C8 \uC9C0\uC6D0",en:"Mission-module ship",icon:"\u25A3",kd:"\uCEE8\uD14C\uC774\uB108 \uC784\uBB34 \uC7A5\uBE44\uB85C \uAE30\uB8B0\xB7\uD2B9\uC218\uC804\xB7\uAD6C\uC870",ed:"Container modules for mines, special forces, rescue",eq:{A:"gun57",BR:"eoir",M:"radar2d",M1:"bay",SD:["rhib","decoy"]},air:"uav",airs:["none","uav","helideck","heli"],speeds:[22,26,30],ranges:[2e3,3500,5e3],minT:2500,ref:{ko:"\uC778\uB514\uD39C\uB358\uC2A4\uAE09 \uC5F0\uC548\uC804\uD22C\uD568 \uB9CC\uC7AC 3,104 t (127 m, \uC0BC\uB3D9\uC120)",en:"Independence-class LCS 3,104 t full load (127 m, trimaran)"}},usv:{ko:"\uBB34\uC778 \uAC10\uC2DC",en:"Unmanned patrol",icon:"\u25C7",kd:"\uC0AC\uB78C \uC5C6\uC774 \uC624\uB798 \uAC10\uC2DC",ed:"Watch the sea with no crew aboard",eq:{A:"rws12",BR:"eoir",M:"navrad",SD:[]},air:"none",airs:["none"],speeds:[28,34,40],ranges:[300,600,1e3],crewless:!0,small:!0,ref:{ko:"\uBB34\uC778 \uC218\uC0C1\uC815\uC740 \uBCF4\uD1B5 10~40 m, \uC218\uC2ED~\uBC31\uC5EC t",en:"Unmanned surface vessels are usually 10 to 40 m and tens to a hundred-odd tonnes"}}};function ub(n,t){return n.small?"jet":t<=27?"codad":t<=30?"codag":"cogag"}function db(n,t){let e=ks[n.mission],i=e.speeds[n.speed],s=e.ranges[n.range],r=JSON.parse(JSON.stringify(e.eq));return n.air&&n.air!=="none"?r.AF=n.air:delete r.AF,r.AF!=="heli"&&r.AF!=="uav"&&delete r.H,Object.assign({hull:"mono",L:60,B:9,D:5,paint:"haze"},t,{hull:"mono",vmax:i,vcr:Math.min(20,Math.max(12,Math.round(i*.55))),range:s,prop:ub(e,i),crewless:!!e.crewless,eq:r,off:{},hv:2,_minT:e.minT||0})}async function fm(n,t,e){let i=db(n,t),s=["mono","tri"].concat(i.eq.AF==="heli"?[]:["cat"]);for(let r=0;r<s.length;r++){let o=Object.assign(JSON.parse(JSON.stringify(i)),{hull:s[r]}),a=await Dc(o,l=>e&&e((r+l)/s.length));if(a.length)return e&&e(1),a.forEach(l=>delete l.d._minT),{hull:s[r],res:a,base:o,minT:i._minT,ref:ks[n.mission].ref}}return e&&e(1),{hull:null,res:[],base:i}}var fb="http://www.w3.org/2000/svg",zr=(n,t,e)=>Math.max(t,Math.min(e,n)),pb=n=>Math.round(n*1e3)/1e3,gs={plan:[.05,1],rake:[0,2.5],cut:[0,1],sheer:[0,.5],flare:[0,.6],qAft:[.7,10],qMid:[.7,10],qFwd:[.7,10]};function pm(n){return n?[...n.plan,n.rake,n.cut,n.sheer,n.flare,n.qAft,n.qMid,n.qFwd].map(t=>pb(t)).join("_"):""}function mm(n){let t=String(n||"").split("_").map(Number);if(t.length!==Bs.length+7||t.some(s=>!isFinite(s)))return null;let e=Bs.length,i={plan:t.slice(0,e).map(s=>zr(s,...gs.plan))};return["rake","cut","sheer","flare","qAft","qMid","qFwd"].forEach((s,r)=>{i[s]=zr(t[e+r],...gs[s])}),i}function Je(n,t,e){let i=document.createElementNS(fb,n);for(let s in t)i.setAttribute(s,t[s]);return e&&e.appendChild(i),i}var kr=n=>n.map((t,e)=>(e?"L":"M")+t[0].toFixed(1)+" "+t[1].toFixed(1)).join("");function gm(n,t,e,i){n.innerHTML="";let s=360,r={},o=(f,p,x,g)=>{let m=document.createElement("div");m.className="wb-ln",m.innerHTML=`<div class="wb-ln-h"><b>${x}</b><span>${g}</span></div>`;let b=Je("svg",{viewBox:`0 0 ${s} ${p}`,class:"wb-ln-svg",role:"img","aria-label":x});m.appendChild(b),n.appendChild(m),r[f]={svg:b,h:p}};o("plan",120,i.lnPlan,i.lnPlanHint),o("prof",120,i.lnProf,i.lnProfHint),o("body",150,i.lnBody,i.lnBodyHint);let a=document.createElement("div");a.className="wb-ln-coef",n.appendChild(a);let l=null,c=null,h=()=>{let f=t();return f.lines?JSON.parse(JSON.stringify(f.lines)):vp(f.hull,f.L)};function u(){let f=t();l=h();let p=ds(f.hull,f.L,f.B,f.D,l),x=p[0],g=x.L,m=x.D,b=x.b/2,I=x.deckH(1),y=f._T||m*.5;{let{svg:w,h:T}=r.plan;w.innerHTML="";let _=14,E=(s-2*_)/g,O=T/2,P=Math.min((T/2-12)/b,E*3.2),F=A=>Math.min(x.deckH(A/g),m)*.999,U=Math.min(y,m*.99),M=[],v=[];for(let A=0;A<=80;A++){let B=g*A/80;M.push([_+B*E,O-x.hb(B,F(B))*P]),v.push([_+B*E,O-x.hb(B,U)*P])}let S=M.map(([A,B])=>[A,2*O-B]).reverse();Je("path",{d:kr(M.concat(S))+"Z",class:"ln-fill"},w),Je("path",{d:kr(v),class:"ln-wl"},w),Je("path",{d:kr(v.map(([A,B])=>[A,2*O-B])),class:"ln-wl"},w),Je("line",{x1:_,x2:s-_,y1:O,y2:O,class:"ln-cl"},w);let R=x.stemX(m);Bs.forEach((A,B)=>{let k=A*R,D=O-l.plan[B]*b*P;Je("line",{x1:_+k*E,x2:_+k*E,y1:O,y2:O-b*P,class:"ln-st"},w);let N=Je("circle",{cx:_+k*E,cy:D,r:7,class:"ln-h"},w);N.dataset.k="plan",N.dataset.i=B,N._map=(z,$)=>{l.plan[B]=zr((O-$)/(b*P),...gs.plan)}}),Je("text",{x:_,y:T-4,class:"ln-t"},w).textContent=y.lnAft,Je("text",{x:s-_,y:T-4,class:"ln-t","text-anchor":"end"},w).textContent=y.lnFwd}{let{svg:w,h:T}=r.prof;w.innerHTML="";let _=14,E=(s-2*_)/g,O=Math.min((T-26)/(I*1.05),E*3.2),P=T-14,F=(A,B)=>[_+A*E,P-B*O],U=[],M=[];for(let A=0;A<=80;A++){let B=A/80;U.push(F(Math.min(B*g,x.stemX(x.keel(B)+.001)),x.keel(B))),M.push(F(B*g,x.deckH(B)))}let v=[];for(let A=0;A<=20;A++){let B=I*A/20;v.push(F(x.stemX(B),B))}let S=[F(0,x.deckH(0)),F(0,x.keel(0)),...U.filter(([A])=>A<F(x.stemX(0),0)[0]),...v,...M.slice().reverse()];Je("path",{d:kr(S)+"Z",class:"ln-fill"},w),Je("line",{x1:_-6,x2:s-_+6,y1:P-y*O,y2:P-y*O,class:"ln-wl"},w),[{k:"rake",x:x.stemX(I),z:I,map:A=>{l.rake=zr((g-(A-_)/E)/I,...gs.rake)}},{k:"sheer",x:g*.82,z:x.deckH(.82),map:(A,B)=>{l.sheer=zr(((P-B)/O/m-1)/.4096,...gs.sheer)}},{k:"cut",x:0,z:x.keel(0),map:(A,B)=>{l.cut=zr((P-B)/O/(.4*m),...gs.cut)}}].forEach(A=>{let[B,k]=F(A.x,A.z),D=Je("circle",{cx:B,cy:k,r:7,class:"ln-h"},w);D.dataset.k=A.k,D._map=A.map}),Je("text",{x:_,y:12,class:"ln-t"},w).textContent=y.lnStern,Je("text",{x:s-_,y:12,class:"ln-t","text-anchor":"end"},w).textContent=y.lnBow}{let{svg:w,h:T}=r.body;w.innerHTML="";let _=s/2,E=T-12,O=Math.min((s/2-16)/(b*1.15),(T-22)/(I*1.02)),P=(v,S)=>[_+v*O,E-S*O];Je("line",{x1:_,x2:_,y1:6,y2:T-4,class:"ln-cl"},w),Je("line",{x1:8,x2:s-8,y1:E-y*O,y2:E-y*O,class:"ln-wl"},w);let F=(v,S)=>{let R=v*g,A=x.keel(v),B=x.deckH(v),k=[];for(let D=0;D<=30;D++){let N=A+(B-A)*D/30,z=x.hb(R,Math.min(B-1e-6,N));k.push(P(S*z,N))}return k};[.02,.1,.2,.3,.4,.5].forEach(v=>Je("path",{d:kr(F(v,-1)),class:v===.5?"ln-mid":"ln-sec"},w)),[.5,.6,.7,.8,.9,.95].forEach(v=>Je("path",{d:kr(F(v,1)),class:v===.5?"ln-mid":"ln-sec"},w));let U=(v,S,R)=>{let A=gs[v][0],B=gs[v][1],k=N=>S(ds(f.hull,f.L,f.B,f.D,Object.assign({},l,{[v]:N}))[0]),D=k(B)>k(A);for(let N=0;N<24;N++){let z=(A+B)/2;k(z)<R===D?A=z:B=z}l[v]=(A+B)/2},M=(v,S,R,A)=>{let B=j=>{let tt=j.keel(S),ft=j.deckH(S);return j.hb(S*g,A<1?tt+(ft-tt)*A:ft-1e-6)},k=x.keel(S),D=x.deckH(S),N=A<1?k+(D-k)*A:D,[z,$]=P(R*B(x),N),V=Je("circle",{cx:z,cy:$,r:7,class:"ln-h"},w);V.dataset.k=v,V._map=j=>U(v,B,Math.abs(j-_)/O)};M("qAft",.2,-1,.5),M("qMid",.5,1,.5),M("qFwd",.8,1,.5),M("flare",.9,1,1),Je("text",{x:10,y:14,class:"ln-t"},w).textContent=y.lnAftSt,Je("text",{x:s-10,y:14,class:"ln-t","text-anchor":"end"},w).textContent=y.lnFwdSt}}function d(f,p){let x=f.createSVGPoint();return x.x=p.clientX,x.y=p.clientY,x.matrixTransform(f.getScreenCTM().inverse())}return Object.values(r).forEach(({svg:f})=>{f.addEventListener("pointerdown",x=>{let g=x.target.closest(".ln-h");g&&(x.preventDefault(),f.setPointerCapture(x.pointerId),c={svg:f,k:g.dataset.k,i:g.dataset.i,map:g._map},g.classList.add("on"))}),f.addEventListener("pointermove",x=>{if(!c||c.svg!==f)return;let g=d(f,x);c.map(g.x,g.y),e(JSON.parse(JSON.stringify(l))),u();let m=[...f.querySelectorAll(".ln-h")].find(b=>b.dataset.k===c.k&&b.dataset.i===c.i);m&&(m.classList.add("on"),c.map=m._map)});let p=()=>{c&&(c=null,e(JSON.parse(JSON.stringify(l)),!0))};f.addEventListener("pointerup",p),f.addEventListener("pointercancel",p)}),{draw:u,setCoefs(f){a.innerHTML=f}}}var mb="http://www.w3.org/2000/svg",An=(n,t,e)=>Math.max(t,Math.min(e,n)),aa=n=>Math.round(n*1e4)/1e4,oa=["Cp","Cm","lcb","cwp","iE","wT","tT","rake","sheer","flare","fore"];function xm(n){return n?[...oa.map(t=>aa(n[t])),n.lock===!1?0:1,...mn.map((t,e)=>aa((n.sac||[])[e]||0)),...mn.map((t,e)=>aa((n.wl||[])[e]||0))].join("_"):""}function _m(n){let t=String(n||"").split("_").map(Number),e=oa.length+1+2*mn.length;if(t.length!==e||t.some(r=>!isFinite(r)))return null;let i={};oa.forEach((r,o)=>{i[r]=An(t[o],...Zn[r])}),i.lock=t[oa.length]!==0;let s=oa.length+1;return i.sac=mn.map((r,o)=>An(t[s+o],...Zn.bump)),i.wl=mn.map((r,o)=>An(t[s+mn.length+o],...Zn.bump)),i}function Le(n,t,e){let i=document.createElementNS(mb,n);for(let s in t)i.setAttribute(s,t[s]);return e&&e.appendChild(i),i}var Xi=n=>n.map((t,e)=>(e?"L":"M")+t[0].toFixed(1)+" "+t[1].toFixed(1)).join(""),gb=n=>n.hull==="cat"?n.B*.3:n.hull==="tri"?Math.min(n.B*.4,n.L/8):n.B;function xb(n){let t=n.form.Td,e=[];for(let i of[.25,.5,.75,1,1.25,1.5]){let s=t*i,r=Math.max(0,n.lwlAt?n.lwlAt(Math.min(s,t))[0]:0)+.02*n.L,o=n.stemX(s)-.02*n.L;if(o<=r)continue;let a=null,l=0,c=0,h=2e-4*n.b;for(let u=0;u<=300;u++){let d=r+(o-r)*u/300,f=n.hb(d,Math.min(s,n.deckH(d/n.L)-1e-6));if(a!==null&&Math.abs(f-a)>h){let p=Math.sign(f-a);l&&p!==l&&c++,l=p,a=f}else a===null&&(a=f)}c>1&&e.push({f:i,n:c-1})}return e}function vm(n,t){let{T:e,f:i}=t;n.innerHTML="";let s=360,r=(M,v,S,R,A,B)=>`<div class="wb-fm"><label for="fm_${M}">${A} <b id="fm_${M}O"></b>${B?`<span class="tip" tabindex="0" data-tip="${B}">?</span>`:""}</label><input type="range" id="fm_${M}" data-k="${M}" min="${v}" max="${S}" step="${R}"></div>`,o=(M,v)=>`<label class="ck wb-fmck"><input type="checkbox" id="fm_${M}A" data-auto="${M}"> ${v}</label>`,a=document.createElement("div");a.className="wb-fmbox",a.innerHTML=`<div class="wb-fmgrid">
${r("Cp",.52,.74,.005,e.fm.Cp,e.fm.CpTip)}${r("Cm",.62,.94,.01,e.fm.Cm,e.fm.CmTip)}
${r("lcb",-6,2,.1,e.fm.lcb,e.fm.lcbTip)}
<div class="wb-fm">${o("cwp",e.fm.auto)}${r("cwp",.66,.86,.005,e.fm.cwp,e.fm.cwpTip)}</div>
<div class="wb-fm">${o("iE",e.fm.auto)}${r("iE",4,30,.5,e.fm.iE,e.fm.iETip)}</div>
${r("wT",.3,.98,.01,e.fm.wT,e.fm.wTTip)}${r("tT",0,.6,.01,e.fm.tT,e.fm.tTTip)}
${r("flare",0,.6,.01,e.fm.flare,"")}</div>
<label class="ck wb-fmlock"><input type="checkbox" id="fm_lock"> ${e.fm.lock}</label>
<div class="actions wb-fmacts"><button type="button" class="ghost" id="fm_fit">${e.fm.fit}</button><button type="button" class="ghost" id="fm_clear">${e.fm.clear}</button><button type="button" class="ghost" id="fm_reset">${e.fm.reset}</button><button type="button" class="ghost" id="fm_csv">${e.fm.csv}</button><button type="button" class="ghost" id="fm_obj">${e.fm.obj}</button></div>
<p class="hint" id="fm_msg"></p>`,n.appendChild(a);let l={},c=(M,v,S,R)=>{let A=document.createElement("div");A.className="wb-ln",A.innerHTML=`<div class="wb-ln-h"><b>${S}</b><span>${R}</span></div>`;let B=Le("svg",{viewBox:`0 0 ${s} ${v}`,class:"wb-ln-svg",role:"img","aria-label":S});A.appendChild(B),n.appendChild(A),l[M]={svg:B,h:v}};c("sac",116,e.fm.pSac,e.fm.pSacHint),c("plan",120,e.lnPlan,e.fm.pPlanHint),c("prof",120,e.lnProf,e.fm.pProfHint),c("body",150,e.lnBody,e.fm.pBodyHint);let h=document.createElement("div");h.className="wb-ln-coef",n.appendChild(h);let u=null,d=null,f=null,p=null,x="",g=M=>a.querySelector("#"+M),m=()=>{let M=t.getD(),v=Fr(M.hull,M.L),S=M.form||{};for(let R in S)v[R]=Array.isArray(S[R])?S[R].slice():S[R];return v},b=M=>{let v=t.getD();return Sc({L:v.L,b:gb(v),D:v.D,Td:v._Td||v._T||v.D*.45,F:M})},I={Cp:3,Cm:2,lcb:1,cwp:3,iE:1,wT:2,tT:2,flare:2};function y(){a.querySelectorAll("input[type=range][data-k]").forEach(v=>{let S=v.dataset.k,R=u[S];S==="cwp"&&!(R>0)&&(R=d.form.got.Cwp),S==="iE"&&!(R>0)&&(R=d.form.iEset),v.value=R,v.disabled=(S==="cwp"||S==="iE")&&!(u[S]>0);let A=g("fm_"+S+"O");A&&(A.textContent=i(R,I[S])+(S==="lcb"?" %":S==="iE"?"\xB0":""))}),g("fm_cwpA").checked=!(u.cwp>0),g("fm_iEA").checked=!(u.iE>0),g("fm_lock").checked=u.lock!==!1;let M=u.cwp>0&&Math.abs(d.form.got.Cwp-u.cwp)>.004;g("fm_msg").textContent=x||(M?e.fm.cwpMiss(i(d.form.got.Cwp,3)):"")}function w(){u=m(),d=b(u),f=(u.sac||[]).some(D=>D)||(u.wl||[]).some(D=>D)?b(Object.assign({},u,{sac:[],wl:[]})):null,y();let M=d,v=M.L,S=M.b/2,R=M.form.Td,A=M.form.xs,B=M.deckH(1),k=M.curves.station;{let{svg:D,h:N}=l.sac;D.innerHTML="";let z=14,$=(s-2*z)/v,V=N-16,j=N-32,tt=(nt,Q)=>[z+nt*A*$,V-Q*j],ft=[],ct=[];for(let nt=0;nt<=120;nt++){let Q=nt/120;ft.push(tt(Q,k(Q).a)),f&&ct.push(tt(Q,f.curves.station(Q).a))}Le("path",{d:Xi([tt(0,0),...ft,tt(1,0)])+"Z",class:"ln-fill"},D),f&&Le("path",{d:Xi(ct),class:"ln-base"},D),Le("line",{x1:z,x2:z+A*$,y1:V,y2:V,class:"ln-cl"},D);let lt=.5+M.form.got.lcb/100,[Mt,Et]=tt(lt,0);Le("path",{d:`M${Mt} ${Et}l-5 8h10z`,class:"ln-lcb"},D),mn.forEach((nt,Q)=>{if(Q===3)return;let[J,gt]=tt(nt,k(nt).a),ht=Le("circle",{cx:J,cy:gt,r:7,class:"ln-h"},D);ht.dataset.k="sac",ht.dataset.i=Q,ht._map=(Ct,vt)=>_("sac",Q,An((V-vt)/j,.02,1))}),Le("text",{x:z,y:11,class:"ln-t"},D).textContent=`Cp ${i(M.form.got.Cp,3)} \xB7 LCB ${i(M.form.got.lcb,1)} %`,Le("text",{x:s-z,y:11,class:"ln-t","text-anchor":"end"},D).textContent=f?e.fm.dashed:"",Le("text",{x:z,y:N-3,class:"ln-t"},D).textContent=e.lnAft,Le("text",{x:s-z,y:N-3,class:"ln-t","text-anchor":"end"},D).textContent=e.lnFwd}{let{svg:D,h:N}=l.plan;D.innerHTML="";let z=14,$=(s-2*z)/v,V=N/2,j=Math.min((N/2-10)/S,$*3.2),tt=[],ft=[],ct=[];for(let lt=0;lt<=120;lt++){let Mt=v*lt/120;tt.push([z+Mt*$,V-M.hb(Mt,M.deckH(Mt/v)-1e-6)*j]),Mt<=A&&(ft.push([z+Mt*$,V-S*k(Mt/A).w*j]),f&&ct.push([z+Mt*$,V-S*f.curves.station(Mt/A).w*j]))}Le("path",{d:Xi(tt.concat(tt.map(([lt,Mt])=>[lt,2*V-Mt]).reverse()))+"Z",class:"ln-fill"},D),Le("path",{d:Xi(ft),class:"ln-dwl"},D),Le("path",{d:Xi(ft.map(([lt,Mt])=>[lt,2*V-Mt])),class:"ln-dwl"},D),f&&Le("path",{d:Xi(ct),class:"ln-base"},D),Le("line",{x1:z,x2:s-z,y1:V,y2:V,class:"ln-cl"},D),mn.forEach((lt,Mt)=>{if(Mt===3)return;let Et=z+lt*A*$,nt=V-S*k(lt).w*j,Q=Le("circle",{cx:Et,cy:nt,r:7,class:"ln-h"},D);Q.dataset.k="wl",Q.dataset.i=Mt,Q._map=(J,gt)=>_("wl",Mt,An((V-gt)/(S*j),.02,1))}),Le("text",{x:z,y:N-3,class:"ln-t"},D).textContent=`Cwp ${i(M.form.got.Cwp,3)} \xB7 ${e.fm.iEs} ${i(M.form.iE,1)}\xB0`,Le("text",{x:s-z,y:N-3,class:"ln-t","text-anchor":"end"},D).textContent=e.lnFwd}{let{svg:D,h:N}=l.prof;D.innerHTML="";let z=14,$=(s-2*z)/v,V=Math.min((N-26)/(B*1.05),$*3.2),j=N-14,tt=(nt,Q)=>[z+nt*$,j-Q*V],ft=[],ct=[];for(let nt=0;nt<=120;nt++){let Q=v*nt/120;(Q<=M.stemX(0)+1e-6||M.keel(Q/v)<R)&&ft.push(tt(Q,Math.max(0,M.keel(Q/v)))),ct.push(tt(Q,M.deckH(Q/v)))}let lt=[];for(let nt=0;nt<=30;nt++){let Q=B*nt/30;lt.push(tt(M.stemX(Q),Q))}let Mt=ft.filter(([nt])=>nt<=tt(M.stemX(0),0)[0]+.5);Le("path",{d:Xi([tt(0,M.deckH(0)),...Mt,...lt,...ct.slice().reverse()])+"Z",class:"ln-fill"},D),Le("line",{x1:z-6,x2:s-z+6,y1:j-R*V,y2:j-R*V,class:"ln-wl"},D),[{k:"rake",x:A,z:R,map:nt=>{let Q=(nt-z)/$;E("rake",An((v-Q)/Math.max(.1,B-R),...Zn.rake))}},{k:"sheer",x:v*.82,z:M.deckH(.82),map:(nt,Q)=>{E("sheer",An(((j-Q)/V/M.D-1)/.4096,...Zn.sheer))}},{k:"tT",x:0,z:M.keel(0),map:(nt,Q)=>{E("tT",An(1-(j-Q)/V/R,...Zn.tT))}},{k:"fore",x:M.form.uff*A,z:0,map:nt=>{E("fore",An(1-(nt-z)/$/A,...Zn.fore))}}].forEach(nt=>{let[Q,J]=tt(nt.x,nt.z),gt=Le("circle",{cx:Q,cy:J,r:7,class:"ln-h"},D);gt.dataset.k=nt.k,gt._map=nt.map}),Le("text",{x:z,y:12,class:"ln-t"},D).textContent=e.lnStern,Le("text",{x:s-z,y:12,class:"ln-t","text-anchor":"end"},D).textContent=e.lnBow}{let{svg:D,h:N}=l.body;D.innerHTML="";let z=s/2,$=N-12,V=Math.min((s/2-16)/(S*1.12),(N-22)/(B*1.02)),j=(ft,ct)=>[z+ft*V,$-ct*V];Le("line",{x1:z,x2:z,y1:6,y2:N-4,class:"ln-cl"},D),Le("line",{x1:8,x2:s-8,y1:$-R*V,y2:$-R*V,class:"ln-wl"},D);let tt=(ft,ct)=>{let lt=Math.min(ft*A,v-.001),Mt=M.keel(lt/v),Et=M.deckH(lt/v),nt=[];for(let Q=0;Q<=40;Q++){let J=Mt+(Et-Mt)*Q/40,gt=M.hb(lt,Math.min(Et-1e-6,J));nt.push(j(ct*gt,J))}return nt};for(let ft=0;ft<=10;ft++){let ct=ft/20;Le("path",{d:Xi(tt(Math.max(.005,ct),-1)),class:ft===10?"ln-mid":"ln-sec"},D)}for(let ft=10;ft<=20;ft++){let ct=ft/20;Le("path",{d:Xi(tt(Math.min(.995,ct),1)),class:ft===10?"ln-mid":"ln-sec"},D)}mn.forEach((ft,ct)=>{if(ct===3)return;let lt=ft<.5?-1:1,Mt=k(ft),Et=ft*A,nt=R*(1-Mt.t),Q=nt+.5*(R-nt),[J,gt]=j(lt*M.hb(Et,Q),Q),ht=Le("circle",{cx:J,cy:gt,r:7,class:"ln-h"},D);ht.dataset.k="body",ht.dataset.i=ct,ht._map=Ct=>{let vt=d.curves.station(ft),Ot=S*vt.w;if(Ot<=0)return;let Gt=An(Math.abs(Ct-z)/V/Ot,.3,.995),Yt=.42,Wt=.96;for(let oe=0;oe<30;oe++){let Z=(Yt+Wt)/2;Su(.5,Z)<Gt?Yt=Z:Wt=Z}_("sac",ct,An((Yt+Wt)/2*vt.w*vt.t/u.Cm,.02,1))}}),Le("text",{x:10,y:14,class:"ln-t"},D).textContent=e.lnAftSt,Le("text",{x:s-10,y:14,class:"ln-t","text-anchor":"end"},D).textContent=e.lnFwdSt}}let T=M=>{if(u.lock===!1)return!0;let v=M.form.got,S=M.form.target;return Math.abs(v.Cp-S.Cp)<.002&&Math.abs(v.lcb-S.lcb)<.08&&(!S.Cwp||Math.abs(v.Cwp-S.Cwp)<.004||Math.abs(v.Cwp-S.Cwp)<=Math.abs(d.form.got.Cwp-S.Cwp)+1e-4)};function _(M,v,S){let R=(u[M]||mn.map(()=>0)).slice(),A=R.slice(),B=N=>{let z=A.slice();return z[v]=N,b(Object.assign({},u,{[M]:z}))},k=N=>M==="wl"?N.curves.station(mn[v]).w:N.curves.station(mn[v]).a;{let N=V=>k(B(V))-S,z=A[v],$=N(z);if(Math.abs($)>=.002){let V=$+S,j=An((1+z)*(S/Math.max(.001,V))-1,...Zn.bump),tt=N(j),ft=Math.abs($)<Math.abs(tt)?z:j,ct=Math.min(Math.abs($),Math.abs(tt));for(let lt=0;lt<4&&$*tt>0;lt++){let Mt=An(j+2*(j-z),...Zn.bump);if(Mt===j)break;z=j,$=tt,j=Mt,tt=N(j),Math.abs(tt)<ct&&(ct=Math.abs(tt),ft=j)}if($*tt<0){let lt=0;for(let Mt=0;Mt<10&&ct>=.002;Mt++){let Et=(z*tt-j*$)/(tt-$),nt=N(Et);Math.abs(nt)<ct&&(ct=Math.abs(nt),ft=Et),nt*tt>0?(j=Et,tt=nt,lt===-1&&($/=2),lt=-1):(z=Et,$=nt,lt===1&&(tt/=2),lt=1)}}A[v]=ft}}let D=!1;if(!T(B(A[v]))){let N=R[v],z=A[v];for(let $=0;$<10;$++){let V=(N+z)/2;T(B(V))?N=V:z=V}A[v]=N,D=!0}x=D?e.fm.limit:"",u[M]=A,O()}function E(M,v){u[M]=v,O()}function O(M){t.onChange(JSON.parse(JSON.stringify(u)),M)}a.addEventListener("input",M=>{let v=M.target.dataset.k;v&&(u[v]=+M.target.value,x="",O(),w())}),a.addEventListener("change",M=>{let v=M.target;if(v.dataset.k){u[v.dataset.k]=+v.value,O(!0);return}if(v.dataset.auto){let S=v.dataset.auto;u[S]=v.checked?0:+aa(S==="cwp"?d.form.got.Cwp:d.form.iEset),O(!0);return}v.id==="fm_lock"&&(u.lock=v.checked,O(!0))}),g("fm_clear").addEventListener("click",()=>{u.sac=mn.map(()=>0),u.wl=mn.map(()=>0),x="",O(!0)}),g("fm_reset").addEventListener("click",()=>{x="",t.onChange(null,!0)}),g("fm_fit").addEventListener("click",()=>{let M=t.getD(),v=M.vmax*.5144/Math.sqrt(9.81*Math.max(1,d.form.Lwl)),S=xp(v);u.Cp=An(S.Cp,...Zn.Cp),u.lcb=An(S.lcb,...Zn.lcb),x=e.fm.fitDone(i(v,2),i(u.Cp,3),i(u.lcb,1)),O(!0),window.ntTrack&&window.ntTrack("wb_form_fit")});let P=(M,v,S)=>{let R=document.createElement("a");R.href=URL.createObjectURL(new Blob([v],{type:S})),R.download=M,R.click(),setTimeout(()=>URL.revokeObjectURL(R.href),2e3)},F=M=>(t.getD().name||"hull").replace(/[^\w\-가-힣]+/g,"_")+"-lines."+M;g("fm_csv").addEventListener("click",()=>{let M=d,v=M.form.Td,S=[.1,.25,.5,.75,1,1.25,1.5,2].map(B=>B*v).filter(B=>B<M.deckH(1)),R=[["station","x_m","keel_z_m","deck_z_m",...S.map(B=>"y@z="+B.toFixed(2)),"y_deck"].join(",")];for(let B=0;B<=20;B++){let k=Math.min(M.L*B/20,M.L-.001),D=k/M.L,N=M.deckH(D);R.push([B,k.toFixed(3),Math.max(0,M.keel(D)).toFixed(3),N.toFixed(3),...S.map(z=>M.hb(k,Math.min(z,N-1e-6)).toFixed(3)),M.hb(k,N-1e-6).toFixed(3)].join(","))}let A=M.form.got;R.push("",`# L ${M.L} m, B ${M.b} m, D ${M.D} m, design draught ${v.toFixed(3)} m, Cp ${A.Cp.toFixed(4)}, Cm ${M.form.Cm}, LCB ${A.lcb.toFixed(2)} %, Cwp ${A.Cwp.toFixed(4)}`,"# x from the transom, y half-breadth, z from the baseline. navaltool.com/warship-builder (concept-stage estimate)"),P(F("csv"),R.join(`
`),"text/csv"),window.ntTrack&&window.ntTrack("wb_form_csv")}),g("fm_obj").addEventListener("click",()=>{let M=d,v=120,S=32,R=[],A=[];for(let N=0;N<=v;N++){let z=Math.min(M.L*N/v,M.L-1e-4),$=z/M.L,V=Math.max(0,M.keel($)),j=M.deckH($);for(let tt=0;tt<=S;tt++){let ft=V+(j-V)*tt/S;R.push([z,M.hb(z,Math.min(j-1e-6,ft)),ft])}}let B=R.length,k=(N,z,$)=>$*B+N*(S+1)+z+1,D=["# navaltool.com Warship Builder hull (metres, x forward from transom, z up)"];for(let N of[1,-1])R.forEach(([z,$,V])=>D.push(`v ${z.toFixed(4)} ${(N*$).toFixed(4)} ${V.toFixed(4)}`));for(let N=0;N<2;N++)for(let z=0;z<v;z++)for(let $=0;$<S;$++){let V=k(z,$,N),j=k(z+1,$,N),tt=k(z+1,$+1,N),ft=k(z,$+1,N);A.push(N===0?`f ${V} ${j} ${tt} ${ft}`:`f ${V} ${ft} ${tt} ${j}`)}P(F("obj"),D.concat(A).join(`
`),"text/plain"),window.ntTrack&&window.ntTrack("wb_form_obj")});function U(M,v){let S=M.createSVGPoint();return S.x=v.clientX,S.y=v.clientY,S.matrixTransform(M.getScreenCTM().inverse())}return Object.values(l).forEach(({svg:M})=>{M.addEventListener("pointerdown",S=>{let R=S.target.closest(".ln-h");R&&(S.preventDefault(),M.setPointerCapture(S.pointerId),p={svg:M,k:R.dataset.k,i:R.dataset.i,map:R._map,raf:0,q:null},R.classList.add("on"))}),M.addEventListener("pointermove",S=>{!p||p.svg!==M||(p.q=U(M,S),!p.raf&&(p.raf=requestAnimationFrame(()=>{if(!p)return;p.raf=0,p.map(p.q.x,p.q.y),w();let R=[...M.querySelectorAll(".ln-h")].find(A=>A.dataset.k===p.k&&A.dataset.i===p.i);R&&(R.classList.add("on"),p.map=R._map)})))});let v=()=>{p&&(p.raf&&cancelAnimationFrame(p.raf),p=null,O(!0),window.ntTrack&&window.ntTrack("wb_form_edit"))};M.addEventListener("pointerup",v),M.addEventListener("pointercancel",v)}),{draw:w,setResult(M,v){let S=d.form.got,R=d.form.target,A=xb(d),B=(D,N,z,$)=>`<tr><th>${D}</th><td>${N}</td><td>${z}</td><td><b>${$}</b></td></tr>`,k=`<table class="wb-perf wb-fmtab"><thead><tr><th></th><th>${e.fm.colT}</th><th>${e.fm.colD}</th><th>${e.fm.colL}</th></tr></thead><tbody>`;k+=B("Cp",i(R.Cp,3),i(S.Cp,3),i(v.Cp,3)),k+=B("Cm",i(u.Cm,2),i(u.Cm,3),i(v.Cm,3)),k+=B("Cb","\u2013",i(S.Cp*u.Cm,3),i(v.Cb,3)),k+=B("Cwp",R.Cwp?i(R.Cwp,3):e.fm.auto,i(S.Cwp,3),i(v.Cwp,3)),k+=B("LCB %",i(R.lcb,1),i(S.lcb,1),i(v.lcb,1)),k+=B(e.fm.iEs,u.iE>0?i(u.iE,1)+"\xB0":e.fm.auto,i(d.form.iE,1)+"\xB0","\u2013"),k+=B(e.fm.Tcol,"\u2013",i(d.form.Td,2)+" m",i(M.h.T,2)+" m"),k+="</tbody></table>",k+=`<p class="hint">${A.length?'<span class="wb-bad">\u2715</span> '+e.fm.fairBad(A.map(D=>i(D.f,2)+"T").join(", ")):'<span class="wb-ok">\u2713</span> '+e.fm.fairOk}</p>`,h.innerHTML=k}}}var _b=n=>n.eq.reduce((t,e)=>t+e.w,0),vb=n=>n.checks.every(t=>t.ok),Hr={drag:{en:"Low-drag frigate",ko:"\uC800\uD56D \uC801\uC740 \uD638\uC704\uD568",goal:{en:"Reach 30 knots with the least installed power. Length 130 m or less, helicopter deck kept.",ko:"\uCD5C\uC18C \uCD9C\uB825\uC73C\uB85C 30\uB178\uD2B8 \uB0B4\uAE30. \uAE38\uC774 130 m \uC774\uD558, \uD5EC\uAE30 \uAC11\uD310 \uC720\uC9C0."},tip:{en:"Draw a finer bow and a slimmer waterline in the Hull tab, then try a longer, narrower hull.",ko:"\uC120\uCCB4 \uD0ED\uC5D0\uC11C \uC120\uC218\uB97C \uB0A0\uCE74\uB86D\uAC8C, \uC218\uC120\uC744 \uB0A0\uC52C\uD558\uAC8C \uADF8\uB9B0 \uB4A4 \uAE38\uACE0 \uC881\uC740 \uC120\uCCB4\uB97C \uC2DC\uB3C4\uD574 \uBCF4\uC138\uC694."},start:"frigate",fix:{vmax:30},unit:"MW",d:2,better:"low",rules:[{en:"Top speed 30 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 30\uB178\uD2B8",ok:n=>n.vmax>=30},{en:"Length \u2264 130 m",ko:"\uAE38\uC774 130 m \uC774\uD558",ok:n=>n.L<=130},{en:"Helicopter deck + hangar",ko:"\uD5EC\uAE30 \uAC11\uD310 + \uACA9\uB0A9\uACE0",ok:n=>n.eq.AF==="heli"}],score:(n,t)=>t.Pinst/1e3},sprint:{en:"Speed record under 500 t",ko:"500 t \uC774\uD558 \uC18D\uB825 \uAE30\uB85D",goal:{en:"Highest top speed with a crewed ship of 500 t or less and a gun of 40 mm or larger.",ko:"\uC720\uC778, 500 t \uC774\uD558, 40 mm \uC774\uC0C1 \uD568\uD3EC\uB97C \uB2E8 \uBC30\uB85C \uCD5C\uACE0 \uC18D\uB825 \uB0B4\uAE30."},tip:{en:"Power density and fuel load limit you: shorten the range and keep weight low.",ko:"\uCD9C\uB825 \uBC00\uB3C4\uC640 \uC5F0\uB8CC\uAC00 \uD55C\uACC4\uC785\uB2C8\uB2E4. \uD56D\uC18D \uAC70\uB9AC\uB97C \uC904\uC774\uACE0 \uBB34\uAC8C\uB97C \uB0AE\uCD94\uC138\uC694."},start:"patrol",unit:"kn",d:0,better:"high",rules:[{en:"Displacement \u2264 500 t",ko:"\uBC30\uC218\uB7C9 500 t \uC774\uD558",ok:(n,t)=>t.disp<=500},{en:"Crewed",ko:"\uC720\uC778",ok:n=>!n.crewless},{en:"Gun 40 mm or larger",ko:"40 mm \uC774\uC0C1 \uD568\uD3EC",ok:n=>Object.values(n.eq).flat().some(t=>cn[t]&&cn[t].kind==="gun")}],score:n=>n.vmax},range:{en:"Longest range under 2,000 t",ko:"2,000 t \uC774\uD558 \uCD5C\uC7A5 \uD56D\uC18D",goal:{en:"Go as far as you can at 16 knots cruise with a ship of 2,000 t or less, top speed 25 kn or more.",ko:"2,000 t \uC774\uD558, \uCD5C\uACE0 25\uB178\uD2B8 \uC774\uC0C1\uC778 \uBC30\uB85C \uC21C\uD56D 16\uB178\uD2B8\uC5D0\uC11C \uAC00\uC7A5 \uBA40\uB9AC \uAC00\uAE30."},tip:{en:"A fine hull needs less fuel per mile. Diesel uses less fuel than gas turbines.",ko:"\uB0A0\uC52C\uD55C \uC120\uCCB4\uB294 \uB9C8\uC77C\uB2F9 \uC5F0\uB8CC\uAC00 \uC801\uC2B5\uB2C8\uB2E4. \uB514\uC824\uC774 \uAC00\uC2A4\uD130\uBE48\uBCF4\uB2E4 \uC5F0\uB8CC\uB97C \uB35C \uC501\uB2C8\uB2E4."},start:"corvette",fix:{vcr:16},unit:"nm",d:0,better:"high",rules:[{en:"Displacement \u2264 2,000 t",ko:"\uBC30\uC218\uB7C9 2,000 t \uC774\uD558",ok:(n,t)=>t.disp<=2e3},{en:"Cruise 16 kn",ko:"\uC21C\uD56D 16\uB178\uD2B8",ok:n=>n.vcr>=16},{en:"Top speed \u2265 25 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 25\uB178\uD2B8 \uC774\uC0C1",ok:n=>n.vmax>=25}],score:n=>n.range},payload:{en:"Most payload under 1,500 t",ko:"1,500 t \uC774\uD558 \uCD5C\uB300 \uD0D1\uC7AC\uB7C9",goal:{en:"Carry the heaviest equipment fit on a ship of 1,500 t or less that still makes 26 knots.",ko:"1,500 t \uC774\uD558\uC774\uBA74\uC11C 26\uB178\uD2B8\uB97C \uB0B4\uB294 \uBC30\uC5D0 \uAC00\uC7A5 \uBB34\uAC70\uC6B4 \uC7A5\uBE44 \uC2E3\uAE30."},tip:{en:"Heavy items low and amidships keep GM up. Deck space is the other limit.",ko:"\uBB34\uAC70\uC6B4 \uC7A5\uBE44\uB97C \uB0AE\uACE0 \uAC00\uC6B4\uB370\uC5D0 \uB450\uBA74 GM\uC774 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uAC11\uD310 \uACF5\uAC04\uB3C4 \uD55C\uACC4\uC785\uB2C8\uB2E4."},start:"corvette",unit:"t",d:0,better:"high",rules:[{en:"Displacement \u2264 1,500 t",ko:"\uBC30\uC218\uB7C9 1,500 t \uC774\uD558",ok:(n,t)=>t.disp<=1500},{en:"Top speed \u2265 26 kn",ko:"\uCD5C\uACE0 \uC18D\uB825 26\uB178\uD2B8 \uC774\uC0C1",ok:n=>n.vmax>=26}],score:(n,t)=>_b(t)}};function ym(n,t,e){let i=Hr[n],s=i.rules.map(a=>({q:a,ok:!!a.ok(t,e)})),r=vb(e),o=r&&s.every(a=>a.ok);return{c:i,rules:s,checksOk:r,valid:o,score:i.score(t,e)}}var bm="nt_wb_best";function Hu(){try{return JSON.parse(localStorage.getItem(bm)||"{}")}catch{return{}}}function Mm(n,t,e,i){let s=Hu(),r=Hr[n],o=s[n],a=!o||(r.better==="high"?t>o.score:t<o.score);if(a){s[n]={score:t,hash:e,name:i,at:Date.now()};try{localStorage.setItem(bm,JSON.stringify(s))}catch{}}return a}var We={l:40,r:10,t:12,b:28},Sm=n=>{let t=Math.pow(10,Math.floor(Math.log10(n))),e=n/t;return(e<=1?1:e<=2?2:e<=5?5:10)*t},Gu=(n,t,e)=>n.map((i,s)=>(s?"L":"M")+t(i[0]).toFixed(1)+" "+e(i[1]).toFixed(1)).join("");function wm(n,t,e,i,s,r,o){let a=h=>We.l+h/n*(360-We.l-We.r),l=h=>200-We.b-h/t*(200-We.t-We.b),c="";for(let h=0;h<=n+1e-9;h+=e)c+=`<line x1="${a(h)}" x2="${a(h)}" y1="${We.t}" y2="${200-We.b}" class="c-grid"/><text x="${a(h)}" y="${200-We.b+13}" class="c-ax" text-anchor="middle">${Math.round(h)}</text>`;for(let h=0;h<=t+1e-9;h+=i)c+=`<line x1="${We.l}" x2="${360-We.r}" y1="${l(h)}" y2="${l(h)}" class="c-grid"/><text x="${We.l-5}" y="${l(h)+3}" class="c-ax" text-anchor="end">${o(h)}</text>`;return c+=`<text x="${360-We.r}" y="198" class="c-lab" text-anchor="end">${s}</text><text x="${We.l-34}" y="${We.t-2}" class="c-lab">${r}</text>`,{X:a,Y:l,g:c}}function Vu(n,t,e){let i=Math.max(...n.map(d=>d.pts[d.pts.length-1].v)),s=Math.max(t.inst,...n.map(d=>Math.max(...d.pts.map(f=>f.P))))/1e3*1.08,r=Sm(s/5),o=Math.ceil(s/r)*r,a=i>30?10:5,{X:l,Y:c,g:h}=wm(i,o,a,r,e.x,e.y,d=>r<1?d.toFixed(1):Math.round(d)),u=`<svg viewBox="0 0 360 200" class="wb-chart" role="img" aria-label="${e.title}">${h}`;return u+=`<line x1="${We.l}" x2="${360-We.r}" y1="${c(t.inst/1e3)}" y2="${c(t.inst/1e3)}" class="c-inst"/><text x="${360-We.r-2}" y="${c(t.inst/1e3)-4}" class="c-ax c-inst-t" text-anchor="end">${e.inst}</text>`,[t.vcr,t.vmax].forEach(d=>{d<=i&&(u+=`<line x1="${l(d)}" x2="${l(d)}" y1="${We.t}" y2="${200-We.b}" class="c-mark"/>`)}),n.forEach(d=>{u+=`<path d="${Gu(d.pts.map(f=>[f.v,f.P/1e3]),l,c)}" class="${d.cls}"/>`}),u+='<circle class="c-dot" r="4" cx="-9" cy="-9"/><circle class="c-dot2" r="4" cx="-9" cy="-9"/></svg>',{svg:u,X:l,Y:c}}function Em(n,t,e,i){let s=n[n.length-1].deg,r=Math.max(.1,...n.map(x=>x.gz),Math.min(t,3))*1.12,o=Sm(r/4),a=Math.ceil(r/o)*o,l=Math.min(0,...n.map(x=>x.gz)),{X:c,Y:h,g:u}=wm(s,a,10,o,i.x,i.y,x=>x.toFixed(o<.1?2:o<1?1:0)),d=`<svg viewBox="0 0 360 200" class="wb-chart" role="img" aria-label="${i.title}">${u}`,f=n.filter(x=>x.deg<=40);d+=`<path d="${Gu([[0,0],...f.map(x=>[x.deg,Math.max(0,x.gz)]),[40,0]],c,h)}Z" class="c-area"/>`,[30,40].forEach(x=>{d+=`<line x1="${c(x)}" x2="${c(x)}" y1="${We.t}" y2="${200-We.b}" class="c-mark"/>`});let p=Math.min(s,57.3*Math.min(1,a/Math.max(1e-6,t)));return d+=`<line x1="${c(0)}" y1="${h(0)}" x2="${c(p)}" y2="${h(t*p/57.3)}" class="c-gm"/>`,d+=`<line x1="${We.l}" x2="${360-We.r}" y1="${h(.2)}" y2="${h(.2)}" class="c-min"/>`,d+=`<path d="${Gu(n.map(x=>[x.deg,Math.max(l,x.gz)]),c,h)}" class="c-you"/>`,d+=`<circle cx="${c(e.maxDeg)}" cy="${h(e.maxGz)}" r="4" class="c-pk"/></svg>`,d}var Ne=document.documentElement.lang==="ko",Ye=n=>Ne?n.ko:n.en,Rt=n=>document.getElementById(n),yb=Ne?"ko-KR":"en-US",it=(n,t=0)=>isFinite(n)?n.toLocaleString(yb,{minimumFractionDigits:t,maximumFractionDigits:t}):"\u2013",It=Ne?{disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",light:"\uACBD\uD558 \uC911\uB7C9",draught:"\uD758\uC218",power:"\uC124\uCE58 \uCD9C\uB825",crew:"\uC2B9\uC870\uC6D0",gm:"\uBA54\uD0C0\uC13C\uD130 \uB192\uC774 GM",fuel:"\uC5F0\uB8CC",endur:"\uD56D\uC18D \uC77C\uC218",fn:"\uD504\uB8E8\uB4DC \uC218",cb:"\uBC29\uD615\uACC4\uC218",lwl:"\uC218\uC120 \uAE38\uC774",cruise:"\uC21C\uD56D \uCD9C\uB825",elec:"\uBC1C\uC804\uAE30",unmanned:"\uBB34\uC778",checks:"\uC810\uAC80 7\uAC1C",wb:"\uC911\uB7C9 \uAD6C\uC131",groups:{struct:"\uC120\uCCB4 \uAD6C\uC870",outfit:"\uC758\uC7A5\xB7\uBCF4\uAE30",mach:"\uCD94\uC9C4 \uAE30\uAD00",elec:"\uC804\uAE30",equip:"\uBB34\uC7A5\xB7\uC13C\uC11C",special:"\uD568\uC885 \uD2B9\uC218 \uC911\uB7C9",accom:"\uAC70\uC8FC",margin:"\uC5EC\uC720",fuel:"\uC5F0\uB8CC",other:"\uAE30\uD0C0 \uC7AC\uD654"},ck:{sink:[n=>`\uD758\uC218 ${it(n.h.T,2)} m, \uAC11\uD310\uAE4C\uC9C0 \uC5EC\uC720\uAC00 \uCDA9\uBD84\uD569\uB2C8\uB2E4.`,n=>`\uACFC\uC801: \uD758\uC218 ${it(n.h.T,2)} m\uAC00 \uAC11\uD310\uC5D0 \uB108\uBB34 \uAC00\uAE5D\uC2B5\uB2C8\uB2E4. \uC120\uCCB4\uB97C \uD0A4\uC6B0\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],freeboard:[(n,t)=>`\uAC74\uD604 ${it(n.freeboard,2)} m (\uCD5C\uC18C ${it(t.val,2)} m)`,(n,t)=>`\uAC74\uD604 ${it(n.freeboard,2)} m\uAC00 \uCD5C\uC18C ${it(t.val,2)} m\uBCF4\uB2E4 \uB0AE\uC2B5\uB2C8\uB2E4. \uAE4A\uC774(D)\uB97C \uB298\uB9AC\uC138\uC694.`],gm:[(n,t)=>t.warn?`GM ${it(n.GM,2)} m: \uB108\uBB34 \uCEE4\uC11C \uD6A1\uB3D9\uC694\uAC00 \uBE60\uB974\uACE0 \uAC70\uCE60 \uC218 \uC788\uC2B5\uB2C8\uB2E4.`:`GM ${it(n.GM,2)} m (\uCD5C\uC18C ${it(t.val,2)} m)`,(n,t)=>`GM ${it(n.GM,2)} m\uAC00 \uCD5C\uC18C ${it(t.val,2)} m\uBCF4\uB2E4 \uC791\uC2B5\uB2C8\uB2E4. \uD3ED\uC744 \uB298\uB9AC\uAC70\uB098 \uB192\uC740 \uACF3\uC758 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],power:[(n,t)=>t.warn?`\uCD9C\uB825 \uBC00\uB3C4 ${it(n.kwPerT,1)} kW/t: \uB192\uC74C, \uD070 \uAE30\uAD00\uC2E4\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.`:`\uCD9C\uB825 \uBC00\uB3C4 ${it(n.kwPerT,1)} kW/t`,n=>`\uCD9C\uB825 \uBC00\uB3C4 ${it(n.kwPerT,1)} kW/t: \uBE44\uD604\uC2E4\uC801\uC73C\uB85C \uB192\uC2B5\uB2C8\uB2E4. \uCD5C\uACE0 \uC18D\uB825\uC744 \uB0AE\uCD94\uC138\uC694.`],speed:[(n,t)=>t.warn?`\uD504\uB8E8\uB4DC \uC218 ${it(n.Fn,2)}: \uC800\uD56D \uD639(hump) \uAD6C\uAC04\uC774\uB77C \uCD9C\uB825\uC774 \uAE09\uC99D\uD569\uB2C8\uB2E4.`:`\uD504\uB8E8\uB4DC \uC218 ${it(n.Fn,2)}`,n=>`\uD504\uB8E8\uB4DC \uC218 ${it(n.Fn,2)}: \uC774 \uAE38\uC774\uC758 \uBC30\uC218\uB7C9\uD615 \uB2E8\uB3D9\uC120\uC5D0\uB294 \uB108\uBB34 \uBE60\uB985\uB2C8\uB2E4. \uB2E4\uB3D9\uC120\uC774\uB098 \uD65C\uC8FC\uD615\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.`],aviation:[(n,t)=>t.val&&t.val!=="none"?"\uD56D\uACF5 \uC2DC\uC124 \uD06C\uAE30\uAC00 \uC120\uCCB4\uC5D0 \uB9DE\uC2B5\uB2C8\uB2E4.":"\uD56D\uACF5 \uC2DC\uC124 \uC5C6\uC74C",(n,t)=>t.val==="heli"?"\uD5EC\uAE30 \uAC11\uD310\uACFC \uACA9\uB0A9\uACE0\uB294 \uAE38\uC774 90 m, \uD3ED 12.5 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.":t.val==="helideck"?"\uD5EC\uAE30 \uAC11\uD310\uC740 \uAE38\uC774 70 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.":"\uBB34\uC778\uAE30 \uAC11\uD310\uC740 \uAE38\uC774 38 m \uC774\uC0C1\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."],fuel:[(n,t)=>`\uC5F0\uB8CC\uAC00 \uBC30\uC218\uB7C9\uC758 ${it(t.val*100,1)}%${t.warn?" (\uB9CE\uC740 \uD3B8)":""}`,(n,t)=>`\uC5F0\uB8CC\uAC00 \uBC30\uC218\uB7C9\uC758 ${it(t.val*100,1)}%: \uB108\uBB34 \uB9CE\uC2B5\uB2C8\uB2E4. \uD56D\uC18D \uAC70\uB9AC\uB098 \uC21C\uD56D \uC18D\uB825\uC744 \uC904\uC774\uC138\uC694.`]},X:{space:[(n,t)=>`\uAC11\uD310 \uACF5\uAC04: ${it(t.val.need)} m / \uC57D ${it(t.val.avail)} m \uC0AC\uC6A9`,(n,t)=>`\uAC11\uD310 \uACF5\uAC04 \uBD80\uC871: \uC7A5\uBE44\uC5D0 ${it(t.val.need)} m\uAC00 \uD544\uC694\uD55C\uB370 \uC57D ${it(t.val.avail)} m\uBFD0\uC785\uB2C8\uB2E4. \uBC30\uB97C \uB298\uB9AC\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC774\uC138\uC694.`],layout:[()=>"\uAC11\uD310 \uBC30\uCE58: \uACB9\uCE58\uB294 \uC7A5\uBE44 \uC5C6\uC74C",(n,t)=>`${t.val} 3D\uC5D0\uC11C \uB04C\uC5B4\uC11C \uC62E\uAE30\uAC70\uB098 "\uC790\uB3D9 \uBC30\uCE58"\uB97C \uB204\uB974\uC138\uC694.`],imo:[()=>"\uD070 \uAC01\uB3C4 \uBCF5\uC6D0\uC131(GZ)\uC774 IMO \uAE30\uC900 6\uAC1C\uB97C \uBAA8\uB450 \uB9CC\uC871\uD569\uB2C8\uB2E4.",(n,t)=>`\uD070 \uAC01\uB3C4 \uBCF5\uC6D0\uC131\uC774 IMO \uAE30\uC900\uC744 \uBABB \uB9DE\uCDA5\uB2C8\uB2E4: ${t.val}. \uD3ED\uC774\uB098 \uAE4A\uC774\uB97C \uB298\uB9AC\uC138\uC694.`]},shortX:{space:"\uAC11\uD310 \uACF5\uAC04 \uBD80\uC871",layout:"\uC7A5\uBE44 \uACB9\uCE68",imo:"IMO \uBCF5\uC6D0\uC131 \uBBF8\uB2EC"},where:{house:"\uC0C1\uBD80\uAD6C\uC870",hangar:"\uACA9\uB0A9\uACE0",flight:"\uBE44\uD589\uAC11\uD310",edge:"\uAC11\uD310 \uBC16"},imoN:{a30:"0~30\xB0 \uBA74\uC801",a40:"0~40\xB0 \uBA74\uC801",a3040:"30~40\xB0 \uBA74\uC801",gz30:"30\xB0 \uC774\uC0C1\uC5D0\uC11C GZ",amax:"\uCD5C\uB300 GZ \uAC01\uB3C4",gm:"\uCD08\uAE30 GM"},lnPlan:"\uC218\uC120 \uBAA8\uC591 (\uC704\uC5D0\uC11C)",lnPlanHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C \uB04C\uAE30",lnProf:"\uC606\uBAA8\uC2B5",lnProfHint:"\uC120\uC218 \uACBD\uC0AC\xB7\uC120\uC218 \uD604\uD638\xB7\uC120\uBBF8 \uB4E4\uB9BC",lnBody:"\uC815\uBA74 \uC120\uB3C4 (\uB2E8\uBA74)",lnBodyHint:"\uC810\uC744 \uC88C\uC6B0\uB85C \uB04C\uAE30: \uB2E8\uBA74 \uBE44\uB300\uB3C4\xB7\uD50C\uB808\uC5B4",fm:{Cp:"\uC8FC\uD615\uACC4\uC218 Cp",CpTip:"\uBC30\uC218 \uBD80\uD53C \xF7 (\uC911\uC559\uB2E8\uBA74 \uBA74\uC801 \xD7 \uC218\uC120 \uAE38\uC774). \uB0AE\uC744\uC218\uB85D \uC591 \uB05D\uC774 \uAC00\uB298\uC5B4\uC838 \uACE0\uC18D\uC5D0 \uC720\uB9AC\uD558\uC9C0\uB9CC \uBC30\uC218\uB7C9\uC774 \uC904\uC5B4\uB4ED\uB2C8\uB2E4.",Cm:"\uC911\uC559\uB2E8\uBA74\uACC4\uC218 Cm",CmTip:"\uC911\uC559\uB2E8\uBA74 \uBA74\uC801 \xF7 (\uD3ED \xD7 \uD758\uC218). \uD074\uC218\uB85D \uBE4C\uC9C0\uAC00 \uAC01\uC9C0\uACE0 \uBC14\uB2E5\uC774 \uD3C9\uD3C9\uD574\uC9D1\uB2C8\uB2E4.",lcb:"\uBD80\uC2EC \uC704\uCE58 LCB",lcbTip:"\uC218\uC120 \uAE38\uC774 \uC911\uC559\uC5D0\uC11C \uBD80\uB825 \uC911\uC2EC\uAE4C\uC9C0\uC758 \uAC70\uB9AC, \uC218\uC120 \uAE38\uC774\uC758 %. \uC55E\uCABD\uC774 +\uC785\uB2C8\uB2E4. \uACE0\uC18D\uC120\uC77C\uC218\uB85D \uB4A4\uCABD(\u2212)\uC774 \uC720\uB9AC\uD569\uB2C8\uB2E4.",cwp:"\uC218\uC120\uBA74\uC801\uACC4\uC218 Cwp",cwpTip:"\uC218\uC120\uBA74 \uBA74\uC801 \xF7 (\uC218\uC120 \uAE38\uC774 \xD7 \uD3ED). \uD074\uC218\uB85D \uCD08\uAE30 \uBCF5\uC6D0\uC131(BM)\uC774 \uCEE4\uC9D1\uB2C8\uB2E4. \uC790\uB3D9\uC774\uBA74 \uB2E8\uBA74\uC801 \uACE1\uC120\uC5D0 \uB9DE\uCDB0 \uC815\uD574\uC9D1\uB2C8\uB2E4.",iE:"\uC120\uC218 \uC785\uC0AC\uAC01",iETip:"\uC120\uC218\uC5D0\uC11C \uC124\uACC4 \uC218\uC120\uC774 \uC911\uC2EC\uC120\uACFC \uC774\uB8E8\uB294 \uBC18\uAC01. \uC790\uB3D9\uC774\uBA74 Holtrop\uC758 \uCD94\uC815\uC2DD\uC73C\uB85C \uC815\uD569\uB2C8\uB2E4.",wT:"\uD2B8\uB79C\uC12C \uD3ED (\uC218\uC120, \xD7\uD3ED)",wTTip:"\uC120\uBBF8 \uB05D \uC124\uACC4 \uC218\uC120\uC758 \uD3ED\uC744 \uCD5C\uB300 \uD3ED\uC5D0 \uB300\uD55C \uBE44\uB85C \uB098\uD0C0\uB0B8 \uAC12\uC785\uB2C8\uB2E4.",tT:"\uD2B8\uB79C\uC12C \uC7A0\uAE40 (\xD7\uD758\uC218)",tTTip:"\uD2B8\uB79C\uC12C \uC544\uB798 \uB05D\uC774 \uC218\uBA74 \uC544\uB798\uB85C \uC7A0\uAE34 \uAE4A\uC774\uB97C \uD758\uC218\uC5D0 \uB300\uD55C \uBE44\uB85C \uB098\uD0C0\uB0B8 \uAC12\uC785\uB2C8\uB2E4. \uACE0\uC18D\uC120\uC77C\uC218\uB85D \uD07D\uB2C8\uB2E4.",flare:"\uD50C\uB808\uC5B4",auto:"\uC790\uB3D9",lock:"\uACC4\uC218 \uC720\uC9C0 (\uC810\uC744 \uB04C\uBA74 \uB098\uBA38\uC9C0\uAC00 \uB9DE\uCDB0 \uBC14\uB01C)",fit:"\uC18D\uB825\uC5D0 \uB9DE\uCD94\uAE30",clear:"\uB048 \uC810 \uC9C0\uC6B0\uAE30",reset:"\uCC98\uC74C \uAC12\uC73C\uB85C",csv:"\uC624\uD504\uC14B \uD45C CSV",obj:"3D \uC120\uCCB4 OBJ (\uB77C\uC774\uB178\uC6A9)",pSac:"\uB2E8\uBA74\uC801 \uACE1\uC120",pSacHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C: \uADF8 \uC790\uB9AC \uBD80\uD53C",pPlanHint:"\uC810\uC744 \uC704\uC544\uB798\uB85C: \uC218\uC120 \uD3ED",pProfHint:"\uC120\uC218 \uACBD\uC0AC\xB7\uD604\uD638\xB7\uD2B8\uB79C\uC12C\xB7\uC120\uC218 \uBC11",pBodyHint:"\uC810\uC744 \uC88C\uC6B0\uB85C: \uB2E8\uBA74 \uBE44\uB300\uB3C4",dashed:"\uC810\uC120\uC740 \uC790\uB3D9 \uC120\uD615",iEs:"\uC785\uC0AC\uAC01",colT:"\uBAA9\uD45C",colD:"\uC124\uACC4 \uC218\uC120",colL:"\uB9CC\uC7AC \uD758\uC218",Tcol:"\uD758\uC218",cwpMiss:n=>`\uC774 Cp\uC640 \uD2B8\uB79C\uC12C\uC73C\uB85C\uB294 Cwp\uB97C \uC815\uD55C \uAC12\uC73C\uB85C \uB9CC\uB4E4 \uC218 \uC5C6\uC5B4 ${n}\uB85C \uB450\uC5C8\uC2B5\uB2C8\uB2E4. \uC785\uC0AC\uAC01\uC744 \uC904\uC774\uAC70\uB098 \uD2B8\uB79C\uC12C \uD3ED\uC744 \uC904\uC5EC \uBCF4\uC138\uC694.`,fitDone:(n,t,e)=>`\uD504\uB8E8\uB4DC \uC218 ${n}\uC5D0 \uB9DE\uCDB0 Cp ${t}, LCB ${e}%\uB85C \uBC14\uAFE8\uC2B5\uB2C8\uB2E4. \uACF5\uAC1C\uB41C \uC124\uACC4 \uC9C0\uCE68\uC758 \uC77C\uBC18\uC801\uC778 \uACBD\uD5A5\uC774\uB77C \uCD9C\uBC1C\uC810\uC73C\uB85C \uC4F0\uC138\uC694.`,limit:'\uACC4\uC218\uB97C \uC9C0\uD0A4\uBA74\uC11C \uBC14\uAFC0 \uC218 \uC788\uB294 \uACF3\uAE4C\uC9C0\uB9CC \uC6C0\uC9C1\uC600\uC5B4\uC694. \uB354 \uBC14\uAFB8\uB824\uBA74 \uC704\uC758 Cp\uB098 LCB\uB97C \uC9C1\uC811 \uBC14\uAFB8\uAC70\uB098 "\uACC4\uC218 \uC720\uC9C0"\uB97C \uB044\uC138\uC694.',fairOk:"\uB9E4\uB048\uD568 \uC810\uAC80: \uC218\uC120 6\uAC1C \uBAA8\uB450 \uAD74\uACE1 \uC5C6\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",fairBad:n=>`\uB9E4\uB048\uD568 \uC810\uAC80: ${n} \uB192\uC774\uC758 \uC218\uC120\uC5D0 \uAD74\uACE1\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB048 \uC810\uC744 \uC870\uAE08 \uB418\uB3CC\uB824 \uBCF4\uC138\uC694.`},spStd2:"\uC790\uB3D9 \uC120\uD615",perfStd2:"\uC790\uB3D9 \uC120\uD615",legacy:"\uC608\uC804 \uBC29\uC2DD",lnAft:"\uC120\uBBF8",lnFwd:"\uC120\uC218",lnStern:"\uC120\uBBF8",lnBow:"\uC120\uC218",lnAftSt:"\uC120\uBBF8 \uCABD \uB2E8\uBA74",lnFwdSt:"\uC120\uC218 \uCABD \uB2E8\uBA74",sp:"\uC18D\uB825\u2013\uB9C8\uB825 \uACE1\uC120",spYou:"\uB0B4 \uD568\uD615",spStd:"\uD45C\uC900 \uD568\uD615",spInst:"\uC124\uCE58 \uCD9C\uB825",spAt:"\uC18D\uB825",spNeed:"\uD544\uC694 \uCD9C\uB825",perfT:"\uAE30\uBCF8 \uC131\uB2A5",perfStd:"\uD45C\uC900 \uD568\uD615",perfYou:"\uB0B4 \uD568\uD615",pf:{disp:"\uB9CC\uC7AC \uBC30\uC218\uB7C9",T:"\uD758\uC218",cb:"\uBC29\uD615\uACC4\uC218 Cb",cp:"\uC8FC\uD615\uACC4\uC218 Cp",cm:"\uC911\uC559\uB2E8\uBA74\uACC4\uC218 Cm",S:"\uCE68\uC218 \uD45C\uBA74\uC801",Pt:"\uCD5C\uACE0 \uC18D\uB825 \uD544\uC694 \uCD9C\uB825",vSame:"\uAC19\uC740 \uC5D4\uC9C4\uC73C\uB85C \uB0BC \uC218 \uC788\uB294 \uC18D\uB825",fuel:"\uD56D\uC18D\uC5D0 \uD544\uC694\uD55C \uC5F0\uB8CC",gm:"GM",gz:"\uCD5C\uB300 GZ (\uAC01\uB3C4)",roll:"\uD6A1\uB3D9\uC694 \uC8FC\uAE30",imo:"IMO \uBCF5\uC6D0\uC131",pass:"\uD1B5\uACFC",fail:"\uBBF8\uB2EC"},gzT:"\uBCF5\uC6D0\uB825 \uACE1\uC120 (GZ)",gzNote:"\uC0C1\uBD80\uAD6C\uC870\uC640 \uCE68\uC218\uAC01\uC740 \uB123\uC9C0 \uC54A\uC740 \uBCF4\uC218\uC801 \uCD94\uC815\uC785\uB2C8\uB2E4. \uAD70\uD568\uC740 \uD574\uAD70\uBCC4 \uAE30\uC900\uC744 \uB530\uB974\uBA70, \uC5EC\uAE30\uC11C\uB294 IMO 2008 IS Code \uC77C\uBC18 \uAE30\uC900\uC73C\uB85C \uBE44\uAD50\uD569\uB2C8\uB2E4.",gzVan:"\uBCF5\uC6D0\uB825 \uC18C\uC2E4\uAC01",method:{holtrop:"Holtrop\u2013Mennen \uC800\uD56D \uCD94\uC815",blend:"Holtrop\u2013Mennen \u2192 \uACE0\uC18D \uACBD\uD5D8\uC2DD\uC73C\uB85C \uC774\uC5B4 \uBD99\uC784",emp:"\uACBD\uD5D8\uC2DD \uC800\uD56D \uCD94\uC815 (\uB2E4\uB3D9\uC120\xB7\uACE0\uC18D)"},sz:{btn:"\uD06C\uAE30 \uCC3E\uAE30",run:"\uCC3E\uB294 \uC911\u2026",none:"\uC870\uAC74\uC744 \uBAA8\uB450 \uB9CC\uC871\uD558\uB294 \uD06C\uAE30\uB97C 220 m \uC548\uC5D0\uC11C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC18D\uB825\uC774\uB098 \uD56D\uC18D \uAC70\uB9AC\uB97C \uB0AE\uCD94\uAC70\uB098 \uC7A5\uBE44\uB97C \uC904\uC5EC \uBCF4\uC138\uC694.",use:"\uC774 \uD06C\uAE30\uB85C",slender:"\uB0A0\uC52C\uD615",balanced:"\uADE0\uD615\uD615",stable:"\uC548\uC815\uD615",uses:n=>`\uAE30\uC900: \uCD5C\uACE0 ${n.vmax}\uB178\uD2B8, \uD56D\uC18D ${it(n.range)} nm, \uC9C0\uAE08 \uACE0\uB978 \uC7A5\uBE44 (\uB2E4\uB978 \uD0ED\uC5D0\uC11C \uBC14\uAFC0 \uC218 \uC788\uC74C)`},ch:{pick:"\uB3C4\uC804 \uACFC\uC81C\uB97C \uACE0\uB974\uC138\uC694",on:"\uB3C4\uC804 \uC911",rules:"\uADDC\uCE59",checks:"\uC810\uAC80 \uBAA8\uB450 \uD1B5\uACFC",score:"\uC810\uC218",best:"\uB0B4 \uCD5C\uACE0 \uAE30\uB85D",none:"\uAE30\uB85D \uC5C6\uC74C",save:"\uAE30\uB85D \uC800\uC7A5",saved:"\uC0C8 \uCD5C\uACE0 \uAE30\uB85D \uC800\uC7A5\uB428!",notBest:"\uAE30\uC874 \uCD5C\uACE0 \uAE30\uB85D\uC774 \uB354 \uC88B\uC2B5\uB2C8\uB2E4",share:"\uB3C4\uC804\uC7A5 \uB9C1\uD06C \uBCF5\uC0AC",card:"\uC810\uC218 \uCE74\uB4DC PNG",quit:"\uB3C4\uC804 \uADF8\uB9CC\uD558\uAE30",invalid:"\uC544\uC9C1 \uADDC\uCE59\uC774\uB098 \uC810\uAC80\uC744 \uBABB \uB9DE\uCDC4\uC2B5\uB2C8\uB2E4",copied:"\uB9C1\uD06C \uBCF5\uC0AC\uB428 \u2713",shareText:(n,t)=>`NavalTool \uD568\uC815 \uB9CC\uB4E4\uAE30 \uB3C4\uC804 "${n}"\uC5D0\uC11C ${t}\uB97C \uAE30\uB85D\uD588\uC5B4\uC694. \uC774\uACA8 \uBCF4\uC138\uC694:`},dg:{tip:"3D \uD654\uBA74\uC5D0\uC11C \uC7A5\uBE44\uB97C \uB04C\uC5B4 \uC55E\uB4A4\uB85C \uC62E\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBE68\uAC04 \uC0C1\uC790\uB294 \uACB9\uCE5C \uACF3\uC785\uB2C8\uB2E4.",auto:"\uC790\uB3D9 \uBC30\uCE58",sel:"\uC120\uD0DD\uD55C \uC7A5\uBE44",reset:"\uC6D0\uB798 \uC790\uB9AC",fwd:"\uC55E\uC73C\uB85C",aft:"\uB4A4\uB85C",done:"\uB2EB\uAE30"},note:"\uAC1C\uB150 \uC124\uACC4 \uC218\uC900\uC758 \uCD94\uC815\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uD568\uC815 \uC124\uACC4\uB098 \uD2B9\uC815 \uD568\uC815\uC758 \uC131\uB2A5\uC774 \uC544\uB2D9\uB2C8\uB2E4.",photoOn:"\uC0AC\uC9C4 \uBAA8\uB4DC \uB044\uAE30",photoOff:"\uC0AC\uC9C4 \uBAA8\uB4DC",saved:"PNG \uC800\uC7A5\uB428",slotsTitle:"\uBB34\uC7A5\xB7\uC13C\uC11C",sideHint:"\uC5EC\uB7EC \uAC1C \uC120\uD0DD",short:{sink:"\uACFC\uC801",freeboard:"\uAC74\uD604 \uBD80\uC871",gm:"\uBCF5\uC6D0\uC131(GM) \uBD80\uC871",power:"\uCD9C\uB825 \uACFC\uB2E4",speed:"\uC18D\uB825 \uACFC\uB2E4",aviation:"\uD5EC\uAE30 \uAC11\uD310 \uACF5\uAC04 \uBD80\uC871",fuel:"\uC5F0\uB8CC \uACFC\uB2E4"},k:{disp:"\uBC30\uC218\uB7C9",T:"\uD758\uC218",P:"\uCD9C\uB825",allOk:"\uC810\uAC80 7\uAC1C \uBAA8\uB450 \uD1B5\uACFC. \uACB0\uACFC \uD0ED\uC5D0\uC11C \uC790\uC138\uD788 \uBCF4\uAE30"}}:{disp:"Full-load displacement",light:"Lightship",draught:"Draught",power:"Installed power",crew:"Crew",gm:"Metacentric height GM",fuel:"Fuel",endur:"Endurance",fn:"Froude number",cb:"Block coefficient",lwl:"Waterline length",cruise:"Cruise power",elec:"Generators",unmanned:"Unmanned",checks:"7 checks",wb:"Weight breakdown",groups:{struct:"Hull structure",outfit:"Outfit & systems",mach:"Propulsion",elec:"Electrical",equip:"Weapons & sensors",special:"Type-specific weight",accom:"Accommodation",margin:"Margin",fuel:"Fuel",other:"Other deadweight"},ck:{sink:[n=>`Draught ${it(n.h.T,2)} m leaves a safe margin to the deck.`,n=>`Overloaded: draught ${it(n.h.T,2)} m is too close to the deck. Make the hull bigger or remove equipment.`],freeboard:[(n,t)=>`Freeboard ${it(n.freeboard,2)} m (min. ${it(t.val,2)} m)`,(n,t)=>`Freeboard ${it(n.freeboard,2)} m is below ${it(t.val,2)} m. Increase the depth D.`],gm:[(n,t)=>t.warn?`GM ${it(n.GM,2)} m: very stiff, rolling will be quick and violent.`:`GM ${it(n.GM,2)} m (min. ${it(t.val,2)} m)`,(n,t)=>`GM ${it(n.GM,2)} m is below ${it(t.val,2)} m. Widen the hull or move weight lower.`],power:[(n,t)=>t.warn?`Power density ${it(n.kwPerT,1)} kW/t: high, needs a big machinery space.`:`Power density ${it(n.kwPerT,1)} kW/t`,n=>`Power density ${it(n.kwPerT,1)} kW/t is unrealistic. Lower the top speed.`],speed:[(n,t)=>t.warn?`Froude number ${it(n.Fn,2)}: hump region, power climbs steeply.`:`Froude number ${it(n.Fn,2)}`,n=>`Froude number ${it(n.Fn,2)} is too fast for a displacement monohull this long. Use a multihull or a planing form.`],aviation:[(n,t)=>t.val&&t.val!=="none"?"Aviation facilities fit the hull.":"No aviation facilities",(n,t)=>t.val==="heli"?"A helicopter deck with hangar needs at least 90 m length and 12.5 m beam.":t.val==="helideck"?"A helicopter deck needs at least 70 m length.":"A UAV deck needs at least 38 m length."],fuel:[(n,t)=>`Fuel is ${it(t.val*100,1)}% of displacement${t.warn?" (on the heavy side)":""}`,(n,t)=>`Fuel is ${it(t.val*100,1)}% of displacement, too much. Reduce range or cruise speed.`]},X:{space:[(n,t)=>`Deck space: ${it(t.val.need)} of about ${it(t.val.avail)} m used`,(n,t)=>`Not enough deck: the equipment needs ${it(t.val.need)} m but only about ${it(t.val.avail)} m is free. Lengthen the ship or remove items.`],layout:[()=>"Deck layout: nothing overlaps",(n,t)=>`${t.val} Drag it on the 3D ship or press "Auto-arrange".`],imo:[()=>"Large-angle stability (GZ) meets all 6 IMO criteria.",(n,t)=>`Large-angle stability fails the IMO criteria: ${t.val}. Add beam or depth.`]},shortX:{space:"not enough deck",layout:"items overlap",imo:"fails IMO stability"},where:{house:"the deckhouse",hangar:"the hangar",flight:"the flight deck",edge:"the deck edge"},imoN:{a30:"area 0\u201330\xB0",a40:"area 0\u201340\xB0",a3040:"area 30\u201340\xB0",gz30:"GZ at 30\xB0 or more",amax:"angle of max. GZ",gm:"initial GM"},lnPlan:"Waterline (top view)",lnPlanHint:"drag the dots up or down",lnProf:"Profile (side view)",lnProfHint:"bow rake, sheer, stern rise",lnBody:"Body plan (sections)",lnBodyHint:"drag sideways: section fullness and flare",fm:{Cp:"Prismatic coefficient Cp",CpTip:"Displaced volume \xF7 (midship area \xD7 waterline length). Lower means finer ends, better at high speed, but less displacement.",Cm:"Midship coefficient Cm",CmTip:"Midship section area \xF7 (beam \xD7 draught). Higher means a harder bilge and a flatter bottom.",lcb:"Centre of buoyancy LCB",lcbTip:"Distance from mid-waterline to the centre of buoyancy, % of waterline length, forward positive. Fast ships favour aft (\u2212).",cwp:"Waterplane coefficient Cwp",cwpTip:"Waterplane area \xF7 (waterline length \xD7 beam). Higher gives more initial stability (BM). On automatic it follows the sectional-area curve.",iE:"Entrance half-angle",iETip:"Half-angle of the design waterline at the stem. On automatic it uses the Holtrop estimate.",wT:"Transom width (waterline, \xD7 beam)",wTTip:"Width of the design waterline at the transom, as a fraction of the beam.",tT:"Transom immersion (\xD7 draught)",tTTip:"How deep the bottom of the transom sits below the waterline, as a fraction of the draught. Faster ships have more.",flare:"Flare",auto:"auto",lock:"Keep coefficients (dragging a dot re-solves the rest)",fit:"Fit to speed",clear:"Clear dragged dots",reset:"Start values",csv:"Offset table CSV",obj:"3D hull OBJ (for Rhino)",pSac:"Sectional-area curve",pSacHint:"drag up or down: volume there",pPlanHint:"drag up or down: waterline width",pProfHint:"bow rake, sheer, transom, forefoot",pBodyHint:"drag sideways: section fullness",dashed:"dashed: automatic hull",iEs:"Entrance",colT:"Target",colD:"Design WL",colL:"Loaded",Tcol:"Draught",cwpMiss:n=>`This Cp and transom cannot reach the Cwp you set, so it is ${n}. Try a smaller entrance angle or a narrower transom.`,fitDone:(n,t,e)=>`Set Cp ${t} and LCB ${e}% for Froude number ${n}. These follow general trends in published design guidance; use them as a starting point.`,limit:'The dot stopped where the rest of the hull can still keep the coefficients. To go further, change Cp or LCB above, or turn off "Keep coefficients".',fairOk:"Fairness check: all 6 waterlines run without a wiggle.",fairBad:n=>`Fairness check: the waterline at ${n} wiggles. Move a dragged dot back a little.`},spStd2:"Automatic hull",perfStd2:"Automatic hull",legacy:"older hull",lnAft:"Stern",lnFwd:"Bow",lnStern:"Stern",lnBow:"Bow",lnAftSt:"aft sections",lnFwdSt:"forward sections",sp:"Speed\u2013power curve",spYou:"Your lines",spStd:"Standard lines",spInst:"Installed power",spAt:"Speed",spNeed:"Power needed",perfT:"Basic performance",perfStd:"Standard",perfYou:"Your lines",pf:{disp:"Full-load displacement",T:"Draught",cb:"Block coefficient Cb",cp:"Prismatic coefficient Cp",cm:"Midship coefficient Cm",S:"Wetted surface",Pt:"Power for top speed",vSame:"Speed with the same engines",fuel:"Fuel for the range",gm:"GM",gz:"Max. GZ (angle)",roll:"Roll period",imo:"IMO stability",pass:"pass",fail:"fail"},gzT:"Righting-arm curve (GZ)",gzNote:"Conservative: superstructure and downflooding are not included. Navies use their own standards; this compares against the IMO 2008 IS Code general criteria.",gzVan:"vanishing angle",method:{holtrop:"Holtrop\u2013Mennen resistance",blend:"Holtrop\u2013Mennen blended into a high-speed empirical model",emp:"empirical resistance (multihull / high speed)"},sz:{btn:"Find sizes",run:"Searching\u2026",none:"No size up to 220 m meets everything. Lower the speed or range, or remove some equipment.",use:"Use this size",slender:"Slender",balanced:"Balanced",stable:"Stable",uses:n=>`Uses: top speed ${n.vmax} kn, range ${it(n.range)} nm and the equipment you picked (change them in the other tabs)`},ch:{pick:"Pick a challenge",on:"Challenge on",rules:"Rules",checks:"All design checks pass",score:"Score",best:"My best",none:"no record yet",save:"Save my score",saved:"New best saved!",notBest:"Your earlier best is better",share:"Copy challenge link",card:"Score card PNG",quit:"Leave challenge",invalid:"Rules or checks not met yet",copied:"Link copied \u2713",shareText:(n,t)=>`I scored ${t} in the "${n}" challenge on NavalTool Warship Builder. Beat it:`},dg:{tip:"Drag equipment on the 3D ship to move it fore and aft. Red boxes show clashes.",auto:"Auto-arrange",sel:"Selected",reset:"Standard spot",fwd:"Forward",aft:"Aft",done:"Close"},note:"Concept-stage estimate. Not the design or performance of any real ship.",photoOn:"Exit photo mode",photoOff:"Photo mode",saved:"PNG saved",slotsTitle:"Weapons & sensors",sideHint:"pick any",short:{sink:"overloaded",freeboard:"low freeboard",gm:"low stability (GM)",power:"too much power",speed:"too fast",aviation:"no room for aviation",fuel:"too much fuel"},k:{disp:"displacement",T:"draught",P:"power",allOk:"All 7 checks pass. See Results for details"}},zm=["A","B","M1","M2","AF"],Wn=null,Hc=["hull","L","B","D","vmax","vcr","range","prop","paint","name","num"],et=JSON.parse(JSON.stringify(Os.frigate));et.name=Ne?"\uD55C\uBC14\uB2E4":"Sea Guardian";et.num="151";et.hv=2;function bb(){if(location.hash.length<3)return!1;let n=new URLSearchParams(location.hash.slice(1));n.has("p")&&Os[n.get("p")]&&(et=JSON.parse(JSON.stringify(Os[n.get("p")])));let t=n.get("cls"),e=n.get("cv");t&&Jn[t]&&Jn[t].variants[e]&&(et=Cu(t,e)),Hc.forEach(o=>{if(!n.has(o))return;let a=["hull","prop","paint","name","num"].includes(o)?n.get(o):+n.get(o);(typeof a=="string"||isFinite(a))&&(et[o]=a)}),et.crewless=n.get("u")==="1",n.has("name")||(et.name=Ne?"\uD55C\uBC14\uB2E4":"Sea Guardian"),n.has("num")||(et.num="151"),et.eq={};let i=o=>o==="B"?"sB":o;Us.forEach(o=>{let a=n.has(i(o.id))?i(o.id):o.id;n.has(a)&&!(o.id==="B"&&a==="B"&&isFinite(+n.get(a)))&&(et.eq[o.id]=o.multi?n.get(a).split(".").filter(Boolean):n.get(a))});let s=mm(n.get("ln"));s?et.lines=s:delete et.lines,et.hv=n.get("hv")==="2"?2:1;let r=_m(n.get("hf"));return r&&et.hv===2?et.form=r:et.cls||delete et.form,et.hv===2&&delete et.lines,et.off={},(n.get("o")||"").split("_").forEach(o=>{let a=o.match(/^([A-Z0-9]+)(-?\d+(?:\.\d+)?)$/);a&&zm.includes(a[1])&&(et.off[a[1]]=+a[2])}),n.has("ch")&&Hr[n.get("ch")]&&(Wn=n.get("ch")),!0}function Ju(){let n=new URLSearchParams;Hc.forEach(e=>{var i;return n.set(e,(i=et[e])!=null?i:"")}),et.crewless&&n.set("u","1"),Us.forEach(e=>{let i=et.eq[e.id];i&&(!Array.isArray(i)||i.length)&&n.set(e.id==="B"?"sB":e.id,Array.isArray(i)?i.join("."):i)}),et.hv===2?(n.set("hv","2"),et.form&&n.set("hf",xm(et.form))):et.lines&&n.set("ln",pm(et.lines));let t=Object.entries(et.off||{}).filter(([,e])=>Math.abs(e)>.05).map(([e,i])=>e+Math.round(i*10)/10).join("_");t&&n.set("o",t),Wn&&n.set("ch",Wn),et.cls&&(n.set("cls",et.cls),n.set("cv",et.cv)),history.replaceState(null,"","#"+n.toString())}function Ku(n,t){n.innerHTML=Object.entries(t).map(([e,i])=>`<option value="${e}">${Ye(i)}</option>`).join("")}Ku(Rt("hull"),pp);Ku(Rt("prop"),Dr);Ku(Rt("paint"),Mu);Rt("presets").innerHTML=Object.entries(Os).map(([n,t])=>`<button type="button" data-p="${n}">${Ye(t)}</button>`).join("");Rt("slots").innerHTML=Us.map(n=>n.multi?`<div class="wb-slot"><label>${Ye(n)} <span class="hint">\xB7 ${It.sideHint}</span></label><div class="wb-checks">${n.opts.filter(t=>t!=="none").map(t=>`<label class="ck"><input type="checkbox" data-slot="${n.id}" value="${t}"> ${Ye(cn[t])}</label>`).join("")}</div></div>`:`<div class="wb-slot"><label for="s_${n.id}">${Ye(n)}</label><select id="s_${n.id}" data-slot="${n.id}">${n.opts.map(t=>`<option value="${t}">${Ye(cn[t])}</option>`).join("")}</select></div>`).join("");var Oc={L:[12,340,1],B:[3,45,.1],D:[1.5,32,.1],vmax:[10,50,1],vcr:[6,30,1],range:[200,1e4,100]};function Gr(){Hc.forEach(t=>{var s;let e=Rt(t);e&&(e.value=(s=et[t])!=null?s:"");let i=Rt(t+"Out");i&&(i.textContent=it(+et[t],Oc[t]&&Oc[t][2]<1?1:0))}),Rt("crewless").checked=!!et.crewless,Us.forEach(t=>{if(t.multi)document.querySelectorAll(`[data-slot="${t.id}"]`).forEach(e=>{e.checked=(et.eq[t.id]||[]).includes(e.value)});else{let e=Rt("s_"+t.id);e.value=et.eq[t.id]||t.opts[0]}});let n=Rt("s_H").closest(".wb-slot");n.hidden=!["heli","uav"].includes(et.eq.AF)}function Hm(){Hc.forEach(n=>{let t=Rt(n);if(!t)return;et[n]=["hull","prop","paint","name","num"].includes(n)?t.value:+t.value;let e=Rt(n+"Out");e&&(e.textContent=it(+et[n],Oc[n]&&Oc[n][2]<1?1:0))}),et.vcr>et.vmax&&(et.vcr=et.vmax,Rt("vcr").value=et.vcr),et.crewless=Rt("crewless").checked,et.eq={},Us.forEach(n=>{n.multi?et.eq[n.id]=[...document.querySelectorAll(`[data-slot="${n.id}"]:checked`)].map(t=>t.value):et.eq[n.id]=Rt("s_"+n.id).value}),Rt("s_H").closest(".wb-slot").hidden=!["heli","uav"].includes(et.eq.AF)}var Tm={struct:"#1d4e89",outfit:"#5b8fc7",mach:"#0e9aa7",elec:"#7cc6cc",equip:"#c2410c",special:"#7c3aed",accom:"#f4b942",margin:"#94a3b8",fuel:"#334155",other:"#cbd5e1"},Nc=n=>{let t=Us.find(e=>e.id===n);return t?Ye(t):n},Am=(n,t)=>(It.ck[n.id]||It.X[n.id])[n.ok?0:1](t,n),Mb=n=>It.short[n.id]||It.shortX[n.id],Sb=null,wb=null,wi=null;function Eb(n,t,e){let i={x:"kn",y:"MW",title:It.sp,inst:It.spInst+" "+it(n.Pinst/1e3,1)+" MW"},s=Math.max(et.vmax*1.2,et.vmax+4);wi=[{pts:ku(et,n,s),cls:"c-you"}],e&&wi.unshift({pts:ku(et,e.r,s),cls:"c-std"});let r=Vu(wi,{inst:n.Pinst,vcr:et.vcr,vmax:et.vmax},i),o=et.hv===2?It.spStd2:It.spStd,a=`<h3>${It.sp}</h3><div class="wb-legend">${e?`<span><i style="background:#94a3b8"></i>${o}</span>`:""}<span><i style="background:#0e9aa7"></i>${It.spYou}</span><span><i style="background:#c2410c"></i>${It.spInst}</span></div>`;a+=`<div class="wb-chartbox" id="spBox">${r.svg}</div>`,a+=`<label class="wb-read">${It.spAt} <b id="spV">${it(et.vmax)}</b> kn <input type="range" id="spR" min="4" max="${Math.round(s)}" step="0.5" value="${et.vmax}"> <span id="spOut"></span></label>`,a+=`<p class="hint">${It.method[n.rMax.method]||""}</p>`;let l=(u,d,f)=>`<tr><th>${u}</th>${e?`<td>${f}</td>`:""}<td><b>${d}</b></td></tr>`,c=e,h=u=>u.imo.pass?`<span class="wb-ok">\u2713 ${It.pf.pass}</span>`:`<span class="wb-bad">\u2715 ${It.pf.fail}</span>`;return a+=`<h3>${It.perfT}</h3><table class="wb-perf"><thead><tr><th></th>${c?`<th>${et.hv===2?It.perfStd2:It.perfStd}</th>`:""}<th>${c?It.perfYou:""}</th></tr></thead><tbody>`,a+=l(It.pf.disp,it(n.disp)+" t",c&&it(c.r.disp)+" t"),a+=l(It.pf.T,it(n.h.T,2)+" m",c&&it(c.r.h.T,2)+" m"),a+=l(It.pf.cb,it(t.coefs.Cb,3),c&&it(c.coefs.Cb,3)),a+=l(It.pf.cp,it(t.coefs.Cp,3),c&&it(c.coefs.Cp,3)),a+=l(It.pf.cm,it(t.coefs.Cm,3),c&&it(c.coefs.Cm,3)),a+=l(It.pf.S,it(n.h.S)+" m\xB2",c&&it(c.r.h.S)+" m\xB2"),a+=l(It.pf.Pt,it(n.Pinst/1e3,1)+" MW",c&&it(c.r.Pinst/1e3,1)+" MW"),c&&(a+=l(It.pf.vSame,it(cm(et,n,c.r.Pinst),1)+" kn",it(et.vmax,1)+" kn")),a+=l(It.pf.fuel,it(n.fuel)+" t",c&&it(c.r.fuel)+" t"),a+=l(It.pf.gm,it(n.GM,2)+" m",c&&it(c.r.GM,2)+" m"),a+=l(It.pf.gz,`${it(t.st.imo.maxGz,2)} m (${it(t.st.imo.maxDeg)}\xB0)`,c&&`${it(c.st.imo.maxGz,2)} m (${it(c.st.imo.maxDeg)}\xB0)`),a+=l(It.pf.roll,it(t.roll,1)+" s",c&&it(c.roll,1)+" s"),a+=l(It.pf.imo,h(t.st),c&&h(c.st)),a+="</tbody></table>",a}function Tb(n,t){let e=t.st.imo,i=`<h3>${It.gzT} ${e.pass?'<span class="wb-ok">\u2713</span>':'<span class="wb-bad">\u2715</span>'}</h3>`;return i+='<div class="wb-legend"><span><i style="background:#0e9aa7"></i>GZ</span><span><i style="background:#c2410c"></i>GM</span><span><i style="background:#94a3b8"></i>0.2 m</span></div>',i+=`<div class="wb-chartbox">${Em(t.st.gz,n.GM,e,{x:"\xB0",y:"GZ m",title:It.gzT})}</div><ul class="wb-checklist wb-imo">`,e.items.forEach(s=>{i+=`<li class="${s.ok?"ok":"bad"}">${It.imoN[s.id]}: <b>${it(s.val,s.d)} ${s.unit}</b> (\u2265 ${it(s.min,s.d)})</li>`}),i+=`</ul><p class="hint">${e.vanish?It.gzVan+" "+it(e.vanish)+"\xB0 \xB7 ":""}${It.gzNote}</p>`,i}function Ab(n,t,e){let i=(p,x,g)=>`<div class="stat${g?" hl":""}"><b>${p}</b><span>${x}</span></div>`,s=n.checks.length,r='<div class="grid kpis">'+i(it(n.disp)+" t",It.disp,!0)+i(it(n.h.T,2)+" m",It.draught)+i(it(n.Pinst/1e3,1)+" MW",It.power)+i(et.crewless?It.unmanned:it(n.crew),It.crew)+i(it(n.GM,2)+" m",It.gm)+i(it(n.fuel)+" t",It.fuel)+"</div>";r+=`<p class="hint" style="margin-top:8px">${It.light} ${it(n.light)} t \xB7 ${It.cb} ${it(n.Cb,3)} \xB7 ${It.lwl} ${it(n.h.Lwl,1)} m \xB7 ${It.fn} ${it(n.Fn,2)} \xB7 ${It.cruise} ${it(n.Pcr/1e3,2)} MW \xB7 ${It.elec} ${n.nGen} \xD7 ${it(n.genEach)} kW \xB7 ${It.endur} ${it(n.endurance,1)}</p>`;let o=n.checks.filter(p=>!p.ok).length,a=Ne?`\uC810\uAC80 ${s}\uAC1C`:`${s} checks`;r+=`<h3>${a} ${o?`<span class="wb-bad">\u2715 ${o}</span>`:'<span class="wb-ok">\u2713</span>'}</h3><ul class="wb-checklist">`,n.checks.forEach(p=>{r+=`<li class="${p.ok?p.warn?"warn":"ok":"bad"}">${Am(p,n)}</li>`}),r+="</ul>",t&&(r+=Eb(n,t,e)+Tb(n,t));let l={struct:n.W.struct,outfit:n.W.outfit,mach:n.W.mach,elec:n.W.elec,equip:n.W.equip,special:n.W.special||0,accom:n.W.accom,margin:n.W.margin,fuel:n.dwt.fuel,other:n.dw-n.dwt.fuel};l.special||delete l.special;let c=Object.values(l).reduce((p,x)=>p+x,0);r+=`<h3>${It.wb}</h3><div class="wb-bar">`+Object.entries(l).map(([p,x])=>`<span style="width:${x/c*100}%;background:${Tm[p]}" title="${It.groups[p]}: ${it(x)} t"></span>`).join("")+"</div>",r+='<div class="wb-legend">'+Object.entries(l).map(([p,x])=>`<span><i style="background:${Tm[p]}"></i>${It.groups[p]} <b>${it(x)} t</b></span>`).join("")+"</div>",r+=`<p class="hint">${It.note}</p>`,Rt("out").innerHTML=r,Rb(n,e);let h=n.checks.find(p=>!p.ok),u=(p,x)=>`<span><b>${p}</b>${x}</span>`,d=Ne?`\uC810\uAC80 ${s}\uAC1C \uBAA8\uB450 \uD1B5\uACFC. \uACB0\uACFC \uD0ED\uC5D0\uC11C \uC790\uC138\uD788 \uBCF4\uAE30`:`All ${s} checks pass. See Results for details`;Rt("kpi").innerHTML='<div class="wb-kpis">'+u(it(n.disp)+" t",It.k.disp)+u(it(n.h.T,2)+" m",It.k.T)+u(it(n.Pinst/1e3,1)+" MW",It.k.P)+u(it(n.GM,2)+" m","GM")+"</div>"+(h?`<div class="wb-fix bad">\u2715 ${Am(h,n)}</div>`:`<div class="wb-fix ok">\u2713 ${d}</div>`);let f=n.checks.filter(p=>p.ok).length;Rt("badge").innerHTML=`<b>${Bc(et.name||"")}${et.num?" \xB7 "+Bc(et.num):""}</b><span>${it(n.disp)} t \xB7 ${it(et.L)} m \xB7 ${it(et.vmax)} kn \xB7 <em class="${f===s?"ok":"bad"}">${f===s?"\u2713":"\u2715"} ${f}/${s}</em></span>`+(h?`<i class="wb-bfix">\u2715 ${Mb(h)}</i>`:""),Zu(n)}function Rb(n,t){let e=Rt("spR");if(!e||!wi)return;let i=Rt("spBox"),s=i.querySelector("svg"),r=wi[0].pts[wi[0].pts.length-1].v,o=(l,c)=>{let h=0;for(;h<l.length-2&&l[h+1].v<c;)h++;let u=l[h],d=l[h+1];return u.P+(d.P-u.P)*(c-u.v)/(d.v-u.v)},a=()=>{let l=+e.value;Rt("spV").textContent=it(l,1);let c=o(wi[wi.length-1].pts,l),h=t?o(wi[0].pts,l):null;Rt("spOut").innerHTML=`${It.spNeed} <b>${it(c/1e3,1)} MW</b>`+(h!=null?` \xB7 ${et.hv===2?It.spStd2:It.spStd} ${it(h/1e3,1)} MW`:"");let u=Vu(wi,{inst:n.Pinst,vcr:et.vcr,vmax:et.vmax},{x:"",y:"",title:"",inst:""}),d=s.querySelector(".c-dot"),f=s.querySelector(".c-dot2");d.setAttribute("cx",u.X(Math.min(l,r))),d.setAttribute("cy",u.Y(c/1e3)),h!=null&&(f.setAttribute("cx",u.X(Math.min(l,r))),f.setAttribute("cy",u.Y(h/1e3)))};e.addEventListener("input",a),a()}function Bc(n){return String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}var Hs=Rt("view"),me=null,Rm=null,Cm="",Yi=null,di=null;try{me=lm(Hs,Hs.dataset.root||"../")}catch{Hs.classList.add("nogl")}function ha(n){return me?(Cm!==et.paint&&(Rm=nm(et.paint,Mu),Cm=et.paint),Yi=em(et,n,Rm),me.setShip(Yi,{L:et.L,B:et.B,D:et.D,T:n.h.T}),Nn&&Gc(),Gm(),Yi):null}var qi=Ne?{title:"\uCCB4\uD5D8",heliUp:"\uD5EC\uAE30 \uC774\uD568",heliDown:"\uD5EC\uAE30 \uCC29\uD568",droneUp:"\uB4DC\uB860 \uC774\uB959",droneDown:"\uB4DC\uB860 \uCC29\uB959",gun:"\uD568\uD3EC \uC0AC\uACA9",vls:"\uBBF8\uC0AC\uC77C \uBC1C\uC0AC",boat:"\uB2E8\uC815 \uC9C4\uC218",reset:"\uCC98\uC74C\uC73C\uB85C"}:{title:"Try it",heliUp:"Helicopter take-off",heliDown:"Land helicopter",droneUp:"Drone take-off",droneDown:"Land drone",gun:"Fire gun",vls:"Launch missile",boat:"Launch boat",reset:"Reset"},zs=Rt("fxBar");function Gm(){if(!zs||!me)return;let n=me.fxAvail(),t=me.fx,e=[];if(n.heli&&e.push(["heli",n.drone?t.air?qi.droneDown:qi.droneUp:t.air?qi.heliDown:qi.heliUp]),n.gun&&e.push(["gun",qi.gun]),n.vls&&e.push(["vls",qi.vls]),n.boat&&e.push(["boat",qi.boat,t.boatOut]),!e.length){zs.hidden=!0,zs.innerHTML="";return}e.push(["reset",qi.reset]),zs.hidden=!1,zs.innerHTML=`<span>${qi.title}</span>`+e.map(([i,s,r])=>`<button type="button" data-fx="${i}"${r?" disabled":""}>${s}</button>`).join("")}zs&&zs.addEventListener("click",n=>{let t=n.target.closest("[data-fx]");!t||!me||(me.play(t.dataset.fx),Gm(),window.ntTrack&&window.ntTrack("wb_fx_"+t.dataset.fx))});function Vm(n,t){if(n.checks=n.checks.filter(r=>r.id!=="layout"),!t)return;let e=t.userData.conflicts||[],i=r=>r.startsWith("item:")?Nc(r.slice(5)):It.where[r]||r,s=e.length?e.slice(0,1).map(r=>Ne?`${Nc(r.slot)} \u2194 ${r.bad.map(i).join(", ")} \uACB9\uCE68.`:`${Nc(r.slot)} clashes with ${r.bad.map(i).join(", ")}.`).join(" "):"";n.checks.push({id:"layout",ok:!e.length,val:s,warn:!1})}var Zi=!0;function Rn(){let n=Ur(et);if(n&&Pu(et),Db(n),n&&n.v.type==="sub"){Nb(n);return}let t=Wi(et);di=t,et._T=t.h.T;let e=zu(et,t),i=e.st.imo.items.filter(a=>!a.ok).map(a=>It.imoN[a.id]).join(", ");t.checks.push({id:"imo",ok:e.st.imo.pass,val:i,warn:!1}),et._Td=t.Td;let s=null;if(et.hv===2?!!et.form:!!et.lines){let a=hm(et);s=zu(Object.assign({},et,{lines:void 0,form:void 0}),a)}Sb=e,wb=s;let o=ha(t);Vm(t,o),Ab(t,e,s),Ju(),Pb(),et.hv===2?Uc&&(Uc.draw(),Uc.setResult(t,e.coefs)):Fc&&(Fc.draw(),Fc.setCoefs(Cb(e,s))),me&&Zi&&(me.view("hero"),Zi=!1),qm()}function Cb(n,t){let e=n.coefs,i=`Cb ${it(e.Cb,3)} \xB7 Cp ${it(e.Cp,3)} \xB7 Cm ${it(e.Cm,3)} \xB7 ${Ne?"\uD544\uC694 \uCD9C\uB825":"power"} <b>${it(n.r.Pinst/1e3,1)} MW</b>`;if(!t)return i;let s=(n.r.Pinst/t.r.Pinst-1)*100;return i+` <span class="${s<=0?"wb-ok":"wb-bad"}">(${s<=0?"":"+"}${it(s,1)}% ${Ne?"\uD45C\uC900 \uB300\uBE44":"vs standard"})</span>`}var Pm,Wm=()=>{clearTimeout(Pm),Pm=setTimeout(Rn,120)};Rt("form").addEventListener("input",n=>{n.target.closest("#classes, #quick, #sizer, #chal, #lines, #hullform")||(Hm(),Wm())});Rt("form").addEventListener("change",n=>{n.target.closest("#classes, #quick, #sizer, #chal, #lines, #hullform")||(n.target.id==="hull"&&(delete et.lines,delete et.form,et.cls&&(delete et.cls,delete et.cv,delete et.extra,delete et.kStruct)),Hm(),Wm())});Rt("presets").addEventListener("click",n=>{let t=n.target.closest("button[data-p]");if(!t)return;let e={name:et.name,num:et.num};et=JSON.parse(JSON.stringify(Os[t.dataset.p])),Object.assign(et,e),et.off={},et.hv=2,e.num||(et.num="151"),document.querySelectorAll("#presets button").forEach(i=>i.classList.toggle("on",i===t)),Gr(),Zi=!0,Rn()});var Fc=null;Rt("lines")&&(Fc=gm(Rt("lines"),()=>et,(n,t)=>{if(et.lines=n,t){Rn();return}if(di&&me){let e=Wi(Object.assign({},et,{_fast:!0}));ha(e)}},It));var Uc=null;Rt("hullform")&&(Uc=vm(Rt("hullform"),{getD:()=>et,T:It,f:it,onChange:(n,t)=>{if(n?et.form=n:delete et.form,t){Rn();return}if(di&&me){let e=Wi(Object.assign({},et,{_fast:!0}));ha(e)}}}));function Pb(){let n=et.hv!==2;Rt("hullform")&&(Rt("hullform").hidden=n),Rt("lines")&&(Rt("lines").hidden=!n),Rt("legacyNote")&&(Rt("legacyNote").hidden=!n),Rt("formHint")&&(Rt("formHint").hidden=n)}var Im=Rt("linesReset");Im&&Im.addEventListener("click",()=>{delete et.lines,delete et.form,Rn()});var Lm=Rt("toForm");Lm&&Lm.addEventListener("click",()=>{et.hv=2,delete et.lines,delete et.form,Rn()});var Nn=null,Si=null,kc=new Fo,zc=new wt;function Dm(n){let t=me.renderer.domElement.getBoundingClientRect();zc.set((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1),kc.setFromCamera(zc,me.camera);let i=(Yi?kc.intersectObject(Yi,!0):[]).find(s=>s.object.userData.slot&&zm.includes(s.object.userData.slot));return i?i.object.userData.slot:null}function Nm(n,t){let e=me.renderer.domElement.getBoundingClientRect();zc.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),kc.setFromCamera(zc,me.camera);let i=new dn(new G(0,1,0),-t),s=new G;return kc.ray.intersectPlane(i,s)?s.x+et.L/2:null}function Gc(){let n=Rt("sel");if(!n)return;if(!Nn||!Yi||!(Yi.userData.items||[]).some(e=>e.slot===Nn)){n.hidden=!0,Nn=null;return}let t=et.eq[Nn];n.hidden=!1,n.querySelector("b").textContent=`${Nc(Nn)} \xB7 ${Ye(cn[t]||cn.none)}`}if(me){let n=me.renderer.domElement;n.addEventListener("pointerdown",i=>{let s=Dm(i);if(!s)return;let r=Yi.userData.items.find(l=>l.slot===s),o=(r.z!=null?r.z:Yi.userData.deckZ((r.a+r.b)/2))-(et._T||0),a=Nm(i,o);a!=null&&(Si={slot:s,y:o,x0:a,off0:(et.off||{})[s]||0,moved:!1,id:i.pointerId},Nn=s,Gc(),me.controls.enabled=!1,n.setPointerCapture(i.pointerId),i.preventDefault())});let t=0;n.addEventListener("pointermove",i=>{if(!Si){n.style.cursor=Dm(i)?"move":"";return}let s=Nm(i,Si.y);s!=null&&(et.off=et.off||{},et.off[Si.slot]=Math.max(-et.L,Math.min(et.L,Si.off0+(s-Si.x0))),Si.moved=!0,t||(t=requestAnimationFrame(()=>{t=0;let r=ha(di);Vm(di,r)})))});let e=()=>{if(!Si)return;let i=Si.moved;Si=null,me.controls.enabled=!0,i&&Rn()};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e)}var Fm=n=>{Nn&&(et.off=et.off||{},et.off[Nn]=(et.off[Nn]||0)+n,Rn())};Rt("sel")&&(Rt("selFwd").addEventListener("click",()=>Fm(1)),Rt("selAft").addEventListener("click",()=>Fm(-1)),Rt("selReset").addEventListener("click",()=>{Nn&&et.off&&delete et.off[Nn],Rn()}),Rt("selClose").addEventListener("click",()=>{Nn=null,Gc()}));var Um=Rt("autoArr");Um&&Um.addEventListener("click",()=>{et.off={},Nn=null,Gc(),Rn()});function Ib(){let n=Rt("szInfo");n&&(n.textContent=It.sz.uses(et))}Rt("szGo")&&Rt("szGo").addEventListener("click",async()=>{let n=Rt("szGo"),t=Rt("szOut");n.disabled=!0,n.textContent=It.sz.run,t.innerHTML='<div class="wb-prog"><i id="szBar"></i></div>';let e=JSON.parse(JSON.stringify(et));delete e.off;let i=await Dc(e,s=>{let r=Rt("szBar");r&&(r.style.width=Math.round(s*100)+"%")});if(n.disabled=!1,n.textContent=It.sz.btn,!i.length){t.innerHTML=`<p class="wb-bad">${It.sz.none}</p>`;return}t.innerHTML='<div class="wb-sizes">'+i.map((s,r)=>`<div class="wb-size"><b>${It.sz[s.shape]}</b><span>${it(s.d.L)} \xD7 ${it(s.d.B,1)} \xD7 ${it(s.d.D,1)} m</span><span>${it(s.r.disp)} t \xB7 ${it(s.r.Pinst/1e3,1)} MW \xB7 GM ${it(s.r.GM,2)} m</span><button type="button" class="ghost" data-sz="${r}">${It.sz.use}</button></div>`).join("")+"</div>",t.querySelectorAll("[data-sz]").forEach(s=>s.addEventListener("click",()=>{let r=i[+s.dataset.sz];Object.assign(et,{L:r.d.L,B:r.d.B,D:r.d.D}),et.off={},Gr(),Zi=!0,Rn(),window.ntTrack&&window.ntTrack("wb_size_use")})),window.ntTrack&&window.ntTrack("wb_size_find")});var Pe=Ne?{title:"\uC5B4\uB5A4 \uBC30\uB97C \uB9CC\uB4E4\uAE4C\uC694?",pick:"\uB2EE\uC740 \uD568\uC815 \uACE0\uB974\uAE30",warn:"\uC2E4\uC81C \uD568\uC815\uC744 \uB2EE\uAC8C \uB9CC\uB4E0 \uCD08\uC548\uC774\uC5D0\uC694. \uC2E4\uC81C \uC124\uACC4 \uC790\uB8CC\uAC00 \uC544\uB2C8\uC5D0\uC694. \uBAA8\uC2B5\uACFC \uD06C\uAE30\uB9CC \uACF5\uAC1C \uC790\uB8CC\uB97C \uCC38\uACE0\uD588\uC5B4\uC694.",pub:"\uACF5\uAC1C \uC790\uB8CC",calc:"\uC774 \uB3C4\uAD6C \uACC4\uC0B0",ratio:n=>`\uACF5\uAC1C \uAC12\uC758 ${it(n*100)}%`,src:"\uCD9C\uCC98: \uC704\uD0A4\uBC31\uACFC(\uC601\uBB38)",big:"\uC774 \uB3C4\uAD6C\uC758 \uC911\uB7C9\xB7\uC800\uD56D \uC2DD\uC740 \uD638\uC704\uD568\xB7\uAD6C\uCD95\uD568 \uD06C\uAE30\uC5D0 \uB9DE\uCD98 \uAC83\uC774\uB77C, \uC774 \uD568\uC885\uC758 \uAC12\uC740 \uCC38\uACE0\uC6A9\uC774\uC5D0\uC694. \uC7A5\uAC11\xB7\uC8FC\uD3EC\uD0D1\xB7\uD568\uC7AC\uAE30\xB7\uD56D\uACF5\uC720\uCC98\uB7FC \uC2DD\uC5D0 \uC5C6\uB294 \uBB34\uAC8C\uB97C \uACF5\uAC1C \uC790\uB8CC \uD06C\uAE30\uB85C \uB354\uD588\uC5B4\uC694.",aegis:"\uC911\uB7C9 \uC2DD\uC740 \uAD6C\uCD95\uD568 \uD06C\uAE30\uC5D0\uC11C \uB9DE\uCD98 \uAC83\uC774\uB77C \uACF5\uAC1C \uAC12\uBCF4\uB2E4 10~20% \uAC00\uBCCD\uAC8C \uB098\uC62C \uC218 \uC788\uC5B4\uC694.",sub:"\uC7A0\uC218\uD568\uC740 \uC218\uC0C1\uD568 \uC800\uD56D\xB7\uBCF5\uC6D0\uC131 \uC2DD\uC744 \uC4F0\uC9C0 \uC54A\uC544\uC694. \uC120\uCCB4\uB97C \uD68C\uC804\uCCB4\uB85C \uBCF4\uACE0 \uBD80\uD53C\uB85C \uBC30\uC218\uB7C9\uC744, \uC7A0\uD56D \uB9C8\uCC30 \uC800\uD56D\uC73C\uB85C \uCD9C\uB825\uC744 \uB530\uB85C \uACC4\uC0B0\uD574\uC694.",fixed:"\uC774 \uD568\uC885\uC740 \uC7A5\uBE44\uAC00 \uC2E4\uC81C \uBC30\uCC98\uB7FC \uC815\uD574\uC838 \uC788\uC5B4\uC694. \uC120\uCCB4 \uD0ED\uC5D0\uC11C \uAE38\uC774\xB7\uD3ED\xB7\uAE4A\uC774\uB97C \uBC14\uAFB8\uBA74 \uBB34\uAC8C\uC640 \uD758\uC218\uAC00 \uB530\uB77C \uBC14\uB00C\uC5B4\uC694.",surf:"\uC218\uC0C1 \uBC30\uC218\uB7C9",subm:"\uC218\uC911 \uBC30\uC218\uB7C9",dia:"\uC9C0\uB984(\uD3ED)",len:"\uAE38\uC774",vs:"\uC7A0\uD56D \uCD5C\uACE0 \uC18D\uB825",pw:"\uC7A0\uD56D\uC5D0 \uD544\uC694\uD55C \uCD9C\uB825",ff:"\uD615\uC0C1 \uACC4\uC218 k",cf:"\uB9C8\uCC30 \uACC4\uC218 Cf",subNote:"\uC218\uC0C1 \uBC30\uC218\uB7C9\uC740 \uC608\uBE44 \uBD80\uB825 11.7%(\uACF5\uAC1C\uB41C \uC218\uC0C1\xB7\uC218\uC911 \uBC30\uC218\uB7C9\uC758 \uCC28\uC774)\uB85C \uC7A1\uC558\uC5B4\uC694. \uCD9C\uB825\uC740 \uC120\uCCB4\uC640 \uD568\uAD50\uD0D1\xB7\uAF2C\uB9AC\uB0A0\uAC1C 30%\uB97C \uB354\uD55C \uB9C8\uCC30 \uC800\uD56D\uC5D0\uC11C \uB098\uC640\uC694.",kn:"\uB178\uD2B8",full:"\uB9CC\uC7AC",light:"\uACBD\uD558",std:"\uAE30\uC900",mission:"\uC784\uBB34\uB85C \uC9C1\uC811 \uD06C\uAE30 \uCC3E\uAE30"}:{title:"What kind of ship?",pick:"Pick a look-alike",warn:"A draft made to look like the real class. It is not real design data: only the look and the size follow public sources.",pub:"Published",calc:"This tool",ratio:n=>`${it(n*100)}% of the published figure`,src:"Source: Wikipedia (English)",big:"The weight and resistance formulas here are tuned to frigates and destroyers, so for this type the numbers are a rough guide. Weights the formulas do not know (armour, turrets, aircraft, aviation fuel) are added from public sizes.",aegis:"The weight formulas are tuned to destroyers and can come out 10 to 20% lighter than the published figure.",sub:"Submarines do not use the surface-ship resistance or stability formulas. The hull is treated as a body of revolution: displacement from its volume, power from submerged friction drag.",fixed:"This type keeps its equipment like the real ship. Change length, beam and depth on the Hull tab and the weight and draught follow.",surf:"Surfaced",subm:"Submerged",dia:"Diameter (beam)",len:"Length",vs:"Top speed submerged",pw:"Power needed submerged",ff:"Form factor k",cf:"Friction coefficient Cf",subNote:"Surfaced displacement uses a reserve buoyancy of 11.7% (the gap between the published surfaced and submerged figures). Power comes from friction drag plus 30% for the sail and fins.",kn:"kn",full:"full load",light:"light",std:"standard",mission:"Or size a ship for a mission"},$m=null,Xm=null;function qm(){let n=Rt("classes");if(!n)return;let t=Ur(et),e=t&&et.cls||$m,i=`<p class="wb-qh">${Pe.title}</p><div class="wb-qm wb-cm">`+Object.entries(Jn).map(([s,r])=>`<button type="button" data-cls="${s}" class="${e===s?"on":""}"><i>${r.icon}</i><b>${Ye(r)}</b><span>${Ne?r.kd:r.ed}</span></button>`).join("")+"</div>";e&&(i+=`<p class="wb-qh">${Pe.pick}</p><div class="chips">`+Object.entries(Jn[e].variants).map(([s,r])=>`<button type="button" data-cv="${e}/${s}" class="${t&&et.cv===s?"on":""}">${Ye(r)}</button>`).join("")+"</div>"),t&&(i+=Lb(t)),n.innerHTML=i}function Lb(n){let t=n.v.ref,e=n.v.type,i=(o,a)=>`<span><b>${o}</b> ${a}</span>`,s="";if(e==="sub"){let o=Xm;s=o?i(Pe.surf,`${it(o.surf)} t \xB7 ${Pe.pub} ${it(t.surf)} t`)+i(Pe.subm,`${it(o.sub)} t \xB7 ${Pe.pub} ${it(t.sub)} t (${Pe.ratio(o.sub/t.sub)})`):""}else di&&(s=i(Pe.calc,`${Ne?"\uB9CC\uC7AC \uC57D ":"about "}${it(di.disp)} t${Ne?"":" full load"} \xB7 ${it(et.L)} \xD7 ${it(et.B,1)} m \xB7 ${Ne?"\uD758\uC218":"draught"} ${it(di.h.T,1)} m`)+i(Pe.pub,`${Pe.full} ${it(t.full)} t${t.light?` \xB7 ${Pe.light} ${it(t.light)} t`:""}${t.std?` \xB7 ${Pe.std} ${it(t.std)} t`:""} \xB7 ${it(t.L,1)} \xD7 ${it(t.B,1)} m${t.Bfd?` (${Ne?"\uBE44\uD589\uAC11\uD310":"flight deck"} ${it(t.Bfd,1)} m)`:""} \xB7 ${Ne?"\uD758\uC218":"draught"} ${it(t.T,1)} m`)+`<span class="hint">${Pe.ratio(di.disp/t.full)}</span>`);let r=e==="sub"?Pe.sub:e==="combatant"?n.c===Jn.aegis?Pe.aegis:"":Pe.big;return`<div class="wb-qres wb-cres"><p class="wb-cwarn">${Pe.warn}</p><div class="wb-cnums">${s}</div><p class="hint">${Ye(t.note)}. <a href="${t.src}" target="_blank" rel="noopener">${Pe.src}</a></p>${r?`<p class="hint">${r}</p>`:""}</div>`}function Db(n){let t=!!(n&&n.v.type!=="combatant"),e=Rt("typeNote");e&&(e.hidden=!t,e.textContent=Pe.fixed),Rt("slots")&&(Rt("slots").hidden=t),Rt("autoArr")&&(Rt("autoArr").hidden=t);let i=!!(n&&n.v.type==="sub");["hullform","formHint","linesReset"].forEach(s=>{let r=Rt(s);r&&i&&(r.hidden=!0)})}function Nb(n){let t=Ap(et,n.v.ref);Xm=t,di=null,ha(Object.assign({},t,{h:{T:Math.min(t.T,.6*et.B)}}));let e=(r,o,a)=>`<div class="stat${a?" hl":""}"><b>${r}</b><span>${o}</span></div>`,i='<div class="grid kpis">'+e(it(t.sub)+" t",Pe.subm,!0)+e(it(t.surf)+" t",Pe.surf)+e(it(et.L,1)+" m",Pe.len)+e(it(et.B,1)+" m",Pe.dia)+e(it(et.vmax)+" "+Pe.kn,Pe.vs)+e(it(t.P,1)+" MW",Pe.pw)+"</div>";i+=`<p class="hint" style="margin-top:8px">L/D ${it(t.LD,1)} \xB7 ${Pe.ff} ${it(t.k,3)} \xB7 ${Pe.cf} ${it(t.Cf*1e3,2)}\xD710\u207B\xB3 \xB7 ${Ne?"\uC816\uC740 \uBA74\uC801":"wetted area"} ${it(t.S)} m\xB2</p>`,i+=`<p class="hint">${Pe.subNote}</p><p class="hint">${Pe.sub}</p>`,Rt("out").innerHTML=i;let s=(r,o)=>`<span><b>${r}</b>${o}</span>`;Rt("kpi").innerHTML='<div class="wb-kpis">'+s(it(t.sub)+" t",Ne?"\uC218\uC911":"submerged")+s(it(t.surf)+" t",Ne?"\uC218\uC0C1":"surfaced")+s(it(t.P,1)+" MW",Ne?"\uC7A0\uD56D \uCD9C\uB825":"power")+s(it(t.LD,1),"L/D")+`</div><div class="wb-fix ok">${Pe.warn}</div>`,Rt("badge").innerHTML=`<b>${Bc(et.name||"")}${et.num?" \xB7 "+Bc(et.num):""}</b><span>${it(t.sub)} t \xB7 ${it(et.L)} m \xB7 ${it(et.vmax)} kn</span>`,Ju(),me&&Zi&&(me.view("hero"),Zi=!1),qm()}Rt("classes")&&Rt("classes").addEventListener("click",n=>{let t=n.target.closest("button[data-cls]"),e=n.target.closest("button[data-cv]");if(t){let i=t.dataset.cls;$m=i;let s=Object.keys(Jn[i].variants)[0];Om(i,s);return}if(e){let[i,s]=e.dataset.cv.split("/");Om(i,s)}});function Om(n,t){let e={name:et.name};et=Cu(n,t,e),Wn=null,document.querySelectorAll("#presets button").forEach(i=>i.classList.remove("on")),window.ntTrack&&window.ntTrack("wb_class_"+t),Gr(),Zi=!0,Rn()}var He=Ne?{q1:"\uC5B4\uB5A4 \uC77C\uC744 \uD558\uB294 \uBC30\uC778\uAC00\uC694?",q2:"\uCD5C\uACE0 \uC18D\uB825",q3:"\uD56D\uC18D \uAC70\uB9AC",q4:"\uB4B7\uAC11\uD310 \uD56D\uACF5\uAE30",sp:["\uBCF4\uD1B5","\uBE60\uB974\uAC8C","\uC544\uC8FC \uBE60\uB974\uAC8C"],rg:["\uAC00\uAE5D\uAC8C","\uBCF4\uD1B5","\uBA40\uB9AC"],kn:"\uB178\uD2B8",nm:"\uD574\uB9AC",air:{none:"\uC5C6\uC74C",uav:"\uBB34\uC778\uAE30",helideck:"\uD5EC\uAE30 \uAC11\uD310",heli:"\uD5EC\uAE30 + \uACA9\uB0A9\uACE0"},run:"\uC54C\uB9DE\uC740 \uD06C\uAE30\uB97C \uCC3E\uB294 \uC911\u2026",ready:"\uCD08\uC548\uC774 \uB098\uC654\uC5B4\uC694",other:"\uB2E4\uB978 \uBE44\uC728\uB85C \uBCF4\uAE30",pass:"\uC774 \uD06C\uAE30\uC5D0\uC11C \uBCF5\uC6D0\uC131\xB7\uAC74\uD604\xB7\uB9C8\uB825\xB7\uAC11\uD310 \uACF5\uAC04\xB7\uD56D\uACF5\uAE30 \uC810\uAC80\uC744 \uBAA8\uB450 \uD1B5\uACFC\uD574\uC694.",floor:n=>`\uC2E4\uC81C \uAC19\uC740 \uC784\uBB34 \uD568\uC815\uC758 \uD06C\uAE30\uC5D0 \uB9DE\uCDB0 ${it(n)} t \uC774\uC0C1\uC73C\uB85C \uCC3E\uC558\uC5B4\uC694.`,ref:"\uAC19\uC740 \uC784\uBB34\uC758 \uC2E4\uC81C \uD568\uC815",hullNote:{tri:"\uB2E8\uB3D9\uC120\uC73C\uB85C\uB294 220 m \uC548\uC5D0\uC11C \uB9DE\uCD9C \uC218 \uC5C6\uC5B4 \uC0BC\uB3D9\uC120\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uC5B4\uC694.",cat:"\uB2E8\uB3D9\uC120\uACFC \uC0BC\uB3D9\uC120\uC73C\uB85C\uB294 \uB9DE\uCD9C \uC218 \uC5C6\uC5B4 \uC30D\uB3D9\uC120\uC73C\uB85C \uB9CC\uB4E4\uC5C8\uC5B4\uC694."},none:"220 m \uC548\uC5D0\uC11C \uC774 \uC870\uAC74\uC744 \uBAA8\uB450 \uB9DE\uCD94\uB294 \uBC30\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC18D\uB825\uC774\uB098 \uD56D\uC18D \uAC70\uB9AC\uB97C \uD55C \uB2E8\uACC4 \uB0AE\uCDB0 \uBCF4\uC138\uC694.",slower:"\uC18D\uB825 \uD55C \uB2E8\uACC4 \uB0AE\uCD94\uAE30",shorter:"\uD56D\uC18D \uD55C \uB2E8\uACC4 \uC904\uC774\uAE30",next:"3D \uD654\uBA74\uC5D0 \uBC14\uB85C \uB098\uC640\uC694. \uC544\uB798 \uD0ED\uC5D0\uC11C \uD558\uB098\uC529 \uACE0\uCE60 \uC218 \uC788\uC5B4\uC694.",toHull:"\uC120\uCCB4 \uB2E4\uB4EC\uAE30",toEq:"\uBB34\uC7A5 \uBC14\uAFB8\uAE30",toRes:"\uACB0\uACFC \uBCF4\uAE30",facts:(n,t)=>`\uAE38\uC774 ${it(n.d.L)} m \xB7 \uD3ED ${it(n.d.B,1)} m \xB7 \uD758\uC218 ${it(t.h.T,1)} m \xB7 \uB9CC\uC7AC \uBC30\uC218\uB7C9 \uC57D ${it(t.disp)} t \xB7 \uCD9C\uB825 ${it(t.Pinst/1e3,1)} MW \xB7 ${n.d.crewless?"\uBB34\uC778":"\uC2B9\uC870\uC6D0 "+it(t.crew)+"\uBA85"}`,presets:"\uC644\uC131\uB41C \uAE30\uBCF8 \uC124\uACC4\uB85C \uC2DC\uC791\uD558\uAE30"}:{q1:"What is the ship for?",q2:"Top speed",q3:"Range",q4:"Aircraft on the aft deck",sp:["Normal","Fast","Very fast"],rg:["Short","Normal","Long"],kn:"kn",nm:"nm",air:{none:"None",uav:"Drone",helideck:"Helicopter deck",heli:"Helicopter + hangar"},run:"Finding the right size\u2026",ready:"Your draft is ready",other:"Other proportions",pass:"At this size it passes every check: stability, freeboard, power, deck space and aviation.",floor:n=>`To match real ships with this mission it looks for ${it(n)} t or more.`,ref:"Real ships with this mission",hullNote:{tri:"No monohull up to 220 m meets this, so it is a trimaran.",cat:"No monohull or trimaran meets this, so it is a catamaran."},none:"No ship up to 220 m meets all of this. Try one step less speed or range.",slower:"One step slower",shorter:"One step less range",next:"It is on the 3D view now. Fine-tune it in the tabs below.",toHull:"Refine the hull",toEq:"Change weapons",toRes:"See results",facts:(n,t)=>`${it(n.d.L)} m long \xB7 ${it(n.d.B,1)} m beam \xB7 ${it(t.h.T,1)} m draught \xB7 about ${it(t.disp)} t full load \xB7 ${it(t.Pinst/1e3,1)} MW \xB7 ${n.d.crewless?"no crew":it(t.crew)+" crew"}`,presets:"Or start from a finished design"},qe={mission:null,speed:1,range:1,air:"none"},Wu=0,ui=null;function $u(){let n=Rt("quick");if(!n)return;let t=qe.mission&&ks[qe.mission],e=(s,r,o,a)=>`<button type="button" data-q="${s}" data-v="${r}" class="${a?"on":""}">${o}</button>`,i=`<p class="wb-qh">${He.q1}</p><div class="wb-qm">`+Object.entries(ks).map(([s,r])=>`<button type="button" data-q="mission" data-v="${s}" class="${qe.mission===s?"on":""}"><i>${r.icon}</i><b>${Ye(r)}</b><span>${Ne?r.kd:r.ed}</span></button>`).join("")+"</div>";t&&(i+=`<div class="wb-qrow"><p class="wb-qh">${He.q2}</p><div class="chips">${t.speeds.map((s,r)=>e("speed",r,`${He.sp[r]} <small>${s}${Ne?"":" "}${He.kn}</small>`,qe.speed===r)).join("")}</div></div>`,i+=`<div class="wb-qrow"><p class="wb-qh">${He.q3}</p><div class="chips">${t.ranges.map((s,r)=>e("range",r,`${He.rg[r]} <small>${it(s)}${Ne?"":" "}${He.nm}</small>`,qe.range===r)).join("")}</div></div>`,t.airs.length>1&&(i+=`<div class="wb-qrow"><p class="wb-qh">${He.q4}</p><div class="chips">${t.airs.map(s=>e("air",s,He.air[s],qe.air===s)).join("")}</div></div>`),i+='<div id="qOut" class="wb-qout"></div>'),n.innerHTML=i,t&&ui&&ju(ui)}function Ym(n){let t={name:et.name,num:et.num,paint:et.paint};et=JSON.parse(JSON.stringify(n.d)),Object.assign(et,t),delete et._fast,delete et.form,delete et.lines,et.off={},et.hv=2,document.querySelectorAll("#presets button").forEach(e=>e.classList.remove("on")),Gr(),Zi=!0,Rn()}function ju(n){let t=Rt("qOut");if(!t)return;if(!n.res.length){let s=ks[qe.mission];t.innerHTML=`<p class="wb-bad">${He.none}</p><div class="chips">${qe.speed>0?`<button type="button" data-qfix="speed">${He.slower} (${s.speeds[qe.speed-1]}${Ne?"":" "}${He.kn})</button>`:""}${qe.range>0?`<button type="button" data-qfix="range">${He.shorter} (${it(s.ranges[qe.range-1])}${Ne?"":" "}${He.nm})</button>`:""}</div>`;return}let e=n.pick,i=n.res[e];t.innerHTML=`<div class="wb-qres"><b class="wb-qok">\u2713 ${He.ready}</b><p class="wb-qfacts">${He.facts(i,i.r)}</p><p class="hint">${n.hull!=="mono"?He.hullNote[n.hull]+" ":""}${He.pass}${n.minT?" "+He.floor(n.minT):""}</p>${n.ref?`<p class="hint">${He.ref}: ${Ye(n.ref)}</p>`:""}`+(n.res.length>1?`<p class="wb-qh">${He.other}</p><div class="chips">${n.res.map((s,r)=>`<button type="button" data-qpick="${r}" class="${r===e?"on":""}">${It.sz[s.shape]} <small>${it(s.d.L)} m \xB7 ${it(s.r.disp)} t</small></button>`).join("")}</div>`:"")+`<p class="hint">${He.next}</p><div class="chips"><button type="button" data-qtab="2">${He.toHull}</button><button type="button" data-qtab="4">${He.toEq}</button><button type="button" data-qtab="5">${He.toRes}</button></div></div>`}async function Bm(){let n=Rt("qOut");if(!n||!qe.mission)return;let t=++Wu;ui=null,n.innerHTML=`<p class="hint">${He.run}</p><div class="wb-prog"><i id="qBar"></i></div>`;let e=await fm({mission:qe.mission,speed:qe.speed,range:qe.range,air:qe.air},{name:et.name,num:et.num,paint:et.paint},i=>{let s=Rt("qBar");s&&t===Wu&&(s.style.width=Math.round(i*100)+"%")});t===Wu&&(e.pick=Math.max(0,e.res.findIndex(i=>i.shape==="balanced")),ui=e,ju(e),e.res.length&&Ym(e.res[e.pick]),window.ntTrack&&window.ntTrack(e.res.length?"wb_quick_draft":"wb_quick_none"))}Rt("quick")&&(Rt("quick").addEventListener("click",n=>{let t=n.target.closest("button");if(t){if(t.dataset.q){let e=t.dataset.q,i=t.dataset.v;e==="mission"?(qe.mission=i,qe.speed=1,qe.range=1,qe.air=ks[i].air):qe[e]=e==="air"?i:+i,ui=null,$u(),Bm();return}if(t.dataset.qfix){qe[t.dataset.qfix]=Math.max(0,qe[t.dataset.qfix]-1),ui=null,$u(),Bm();return}if(t.dataset.qpick&&ui){ui.pick=+t.dataset.qpick,ju(ui),Ym(ui.res[ui.pick]);return}t.dataset.qtab&&Vr(+t.dataset.qtab)}}),$u());function Zu(n){Ib();let t=Rt("chal");if(!t)return;let e=Hu();if(!Wn){t.innerHTML=`<p class="hint">${It.ch.pick}</p><div class="wb-chlist">`+Object.entries(Hr).map(([l,c])=>{let h=e[l];return`<button type="button" class="wb-chbtn" data-ch="${l}"><b>${Ye(c)}</b><span>${Ye(c.goal)}</span><em>${It.ch.best}: ${h?it(h.score,c.d)+" "+c.unit:It.ch.none}</em></button>`}).join("")+"</div>",Rt("chalBar").hidden=!0;return}let i=ym(Wn,et,n),s=i.c,r=e[Wn],o=it(i.score,s.d)+" "+s.unit;t.innerHTML=`<div class="wb-chhead"><b>${Ye(s)}</b><span>${Ye(s.goal)}</span></div><ul class="wb-checklist">`+i.rules.map(l=>`<li class="${l.ok?"ok":"bad"}">${Ye(l.q)}</li>`).join("")+`<li class="${i.checksOk?"ok":"bad"}">${It.ch.checks}</li></ul><div class="wb-chscore"><span>${It.ch.score}</span><b class="${i.valid?"":"off"}">${o}</b><em>${It.ch.best}: ${r?it(r.score,s.d)+" "+s.unit:It.ch.none}</em></div><p class="hint">\u{1F4A1} ${Ye(s.tip)}</p><div class="actions"><button type="button" id="chSave"${i.valid?"":" disabled"}>${It.ch.save}</button><button type="button" class="ghost" id="chShare">${It.ch.share}</button><button type="button" class="ghost" id="chCard"${i.valid?"":" disabled"}>${It.ch.card}</button><button type="button" class="ghost" id="chQuit">${It.ch.quit}</button></div><p class="hint" id="chMsg">${i.valid?"":It.ch.invalid}</p>`;let a=Rt("chalBar");a.hidden=!1,a.innerHTML=`<b>${Ye(s)}</b> <span class="${i.valid?"ok":"bad"}">${i.valid?"\u2713":"\u2715"} ${o}</span>`,Rt("chSave").addEventListener("click",()=>{let l=Mm(Wn,i.score,location.hash,et.name);l&&Zu(n),Rt("chMsg").textContent=l?"\u{1F3C6} "+It.ch.saved:It.ch.notBest,window.ntTrack&&window.ntTrack("wb_challenge_save",{challenge:Wn})}),Rt("chShare").addEventListener("click",()=>{let l=It.ch.shareText(Ye(s),o)+" "+location.href;navigator.share?navigator.share({text:l}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText(l),Rt("chMsg").textContent=It.ch.copied}),Rt("chCard").addEventListener("click",()=>Fb(Ye(s),o)),Rt("chQuit").addEventListener("click",()=>{Wn=null,Ju(),Zu(n)})}Rt("chal")&&Rt("chal").addEventListener("click",n=>{let t=n.target.closest("[data-ch]");if(!t)return;Wn=t.dataset.ch;let e=Hr[Wn],i={name:et.name,num:et.num};et=JSON.parse(JSON.stringify(Os[e.start])),Object.assign(et,i,e.fix||{}),et.off={},et.hv=2,Gr(),Zi=!0,Rn(),window.ntTrack&&window.ntTrack("wb_challenge_start",{challenge:Wn})});Rt("chalBar")&&Rt("chalBar").addEventListener("click",()=>Vr(1));function Fb(n,t){if(!me)return;let e=new Image;e.onload=()=>{let r=document.createElement("canvas");r.width=1200,r.height=630;let o=r.getContext("2d"),a=Math.max(1200/e.width,630/e.height);o.drawImage(e,(1200-e.width*a)/2,(630-e.height*a)/2,e.width*a,e.height*a);let l=o.createLinearGradient(0,0,0,630);l.addColorStop(0,"rgba(11,37,69,.85)"),l.addColorStop(.45,"rgba(11,37,69,0)"),o.fillStyle=l,o.fillRect(0,0,1200,630),o.fillStyle="#fff",o.font="700 34px system-ui,sans-serif",o.fillText(n,48,70),o.font="800 78px system-ui,sans-serif",o.fillText(t,48,160),o.font="600 28px system-ui,sans-serif",o.fillText(`${et.name||""} ${et.num?"\xB7 "+et.num:""}  ${it(di.disp)} t \xB7 ${it(et.L)} m \xB7 ${it(et.vmax)} kn`,48,205),o.font="600 24px system-ui,sans-serif",o.fillStyle="rgba(255,255,255,.85)",o.fillText("navaltool.com/warship-builder",48,594);let c=document.createElement("a");c.href=r.toDataURL("image/png"),c.download="warship-challenge.png",c.click()},e.src=me.snapshot(1.5)}function Vr(n){document.querySelectorAll(".wb-tabs [data-tab]").forEach(s=>{let r=s.dataset.tab===String(n);s.classList.toggle("on",r),s.setAttribute("aria-selected",r?"true":"false")}),document.querySelectorAll(".wb-pane").forEach(s=>s.classList.toggle("on",s.dataset.pane===String(n))),Rt("form").hidden=String(n)==="5";let t=document.querySelector(".wb-panel");t&&t.scrollHeight>t.clientHeight&&(t.scrollTop=0);let e=document.querySelector(".wb-tabs"),i=document.querySelector(".wb-pane.on");if(e&&i&&getComputedStyle(e).position==="sticky"&&window.innerWidth<=900){let s=i.getBoundingClientRect().top-e.getBoundingClientRect().bottom;(s<0||i.getBoundingClientRect().top>window.innerHeight)&&window.scrollBy(0,s-8)}}document.querySelector(".wb-tabs").addEventListener("click",n=>{let t=n.target.closest("[data-tab]");t&&Vr(t.dataset.tab)});Rt("kpi").addEventListener("click",()=>Vr(5));Rt("badge").addEventListener("click",()=>Vr(5));Rt("kpi").addEventListener("keydown",n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),Vr(5))});var Vc=(n,t)=>{let e=Rt(n);e&&e.addEventListener("click",t)};document.querySelectorAll("[data-view]").forEach(n=>n.addEventListener("click",()=>me&&me.view(n.dataset.view)));Vc("photo",()=>{let n=Hs.classList.toggle("photo");Rt("photo").textContent=n?It.photoOn:It.photoOff,me&&me.autoRotate(n)});Vc("png",()=>{if(!me)return;let n=me.snapshot(2),t=document.createElement("a");t.href=n,t.download=(et.name||"warship").replace(/[^\w\-가-힣]+/g,"_")+".png",t.click(),window.ntTrack&&window.ntTrack("export_png")});Vc("opts",()=>Hs.classList.toggle("opts"));Vc("full",()=>{document.fullscreenElement?document.exitFullscreen():Hs.requestFullscreen&&Hs.requestFullscreen()});var Xu=Rt("sun"),qu=Rt("sea"),Yu=Rt("spd"),ca=Rt("quality"),km;Xu&&Xu.addEventListener("input",()=>{clearTimeout(km),km=setTimeout(()=>me&&me.setSun(+Xu.value),60)});qu&&qu.addEventListener("input",()=>me&&me.setSea(+qu.value));Yu&&Yu.addEventListener("input",()=>me&&me.setSpeed(+Yu.value));ca&&ca.addEventListener("change",()=>me&&me.setQuality(ca.value));var la=Rt("share");la&&la.addEventListener("click",()=>{let n=la.textContent;navigator.clipboard&&navigator.clipboard.writeText(location.href),la.textContent=Ne?"\uB9C1\uD06C \uBCF5\uC0AC\uB428 \u2713":"Link copied \u2713",setTimeout(()=>la.textContent=n,1800)});window.matchMedia("(max-width:700px)").matches&&me&&(me.setQuality("low"),ca&&(ca.value="low"));bb();Gr();Rn();})();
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
