(()=>{var tl=1;var nl=3,il=0,Ci=1,ke=2;var sl=1,rl=2;var ol=100;var al=204,cl=205;var Oc=0,Bc=1,Vc=2,Io=3,zc=4,kc=5,Gc=6,Hc=7,ll=0,ad=1,cd=2,Mr=0,ul=1,hl=2,dl=3,fl=4,pl=5,ml=6,gl=7,Wc="attached",ld="detached",ta=300,na=301,ia=302;var At=1e3,Ki=1001,Xc=1002,En=1003;var fn=1006;var fi=1008;var ud=1009;var sa=1013,br=1014,ra=1015;var xl=1021,yl=1022,_l=1023,Ys=1026,oa=1027,ls=1028,vl=1029,aa=1030,Ml=1031,bl=1032;var Sl=37490;var Tl=36285;var $s=2300,Lo=2301,No=2302,qc=2303,Yc=2400,$c=2401,Zc=2402;var us=0,wl=1,jn="",Re="srgb",Do="srgb-linear",jc="linear",Ti="srgb",Sr="",ca="rg",Al="ga";var Ro=7680;var hd=519;var El=513;var Cl=515,la=516;var ua=518;var hs=35044,ds=35048;var Xn=2e3,es=2001;var Nl={TEXTURE_COMPARE:"depthTextureCompare"};function hm(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function dm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Fo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var Ch={},ts=null;function Zs(...r){let e="THREE."+r.shift();ts?ts("log",e,...r):console.log(e,...r)}function dd(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ye(...r){r=dd(r);let e="THREE."+r.shift();if(ts)ts("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function fe(...r){r=dd(r);let e="THREE."+r.shift();if(ts)ts("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function li(...r){let e=r.join(" ");e in Ch||(Ch[e]=!0,ye(...r))}var fm={[Oc]:Oc,[Vc]:Gc,[zc]:zc,[Io]:kc,[Bc]:Bc,[Gc]:Vc,[Hc]:Hc,[kc]:Io},Jt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=1234567,fd=Math.PI/180,Rl=180/Math.PI;function _n(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yt[r&255]+yt[r>>8&255]+yt[r>>16&255]+yt[r>>24&255]+"-"+yt[e&255]+yt[e>>8&255]+"-"+yt[e>>16&15|64]+yt[e>>24&255]+"-"+yt[t&63|128]+yt[t>>8&255]+"-"+yt[t>>16&255]+yt[t>>24&255]+yt[n&255]+yt[n>>8&255]+yt[n>>16&255]+yt[n>>24&255]).toLowerCase()}function Me(r,e,t){return Math.max(e,Math.min(t,r))}function Pl(r,e){return(r%e+e)%e}function pm(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function mm(r,e,t){return r!==e?(t-r)/(e-r):0}function Ws(r,e,t){return(1-t)*r+t*e}function gm(r,e,t,n){return Ws(r,e,1-Math.exp(-t*n))}function xm(r,e=1){return e-Math.abs(Pl(r,e*2)-e)}function ym(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function _m(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function vm(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Mm(r,e){return r+Math.random()*(e-r)}function bm(r){return r*(.5-Math.random())}function Sm(r){r!==void 0&&(Nh=r);let e=Nh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tm(r){return r*fd}function wm(r){return r*Rl}function Am(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Em(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Il(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Cm(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":r.set(a*u,c*h,c*d,a*l);break;case"YZY":r.set(c*d,a*u,c*h,a*l);break;case"ZXZ":r.set(c*h,c*d,a*u,a*l);break;case"XZX":r.set(a*u,c*p,c*f,a*l);break;case"YXY":r.set(c*f,a*u,c*p,a*l);break;case"ZYZ":r.set(c*p,c*f,a*u,a*l);break;default:ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ha(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ll(r,e){if(e.constructor===Float32Array)return r;let t=ha(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Dl(r,e){if(e.constructor===Float32Array)return r;let t=ha(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var qt={DEG2RAD:fd,RAD2DEG:Rl,generateUUID:_n,clamp:Me,euclideanModulo:Pl,mapLinear:pm,inverseLerp:mm,lerp:Ws,damp:gm,pingpong:xm,smoothstep:ym,smootherstep:_m,randInt:vm,randFloat:Mm,randFloatSpread:bm,seededRandom:Sm,degToRad:Tm,radToDeg:wm,isPowerOfTwo:Am,ceilPowerOfTwo:Em,floorPowerOfTwo:Il,setQuaternionFromProperEuler:Cm,normalize:Dl,denormalize:Ll},Bl=class Bl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Me(this.x,e.x,t.x),this.y=Me(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Me(this.x,e,t),this.y=Me(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Me(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bl.prototype.isVector2=!0;var Y=Bl,Yn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=s[o+0],f=s[o+1],p=s[o+2],g=s[o+3];if(h!==g||c!==d||l!==f||u!==p){let x=c*d+l*f+u*p+h*g;x<0&&(d=-d,f=-f,p=-p,g=-g,x=-x);let _=1-a;if(x<.9995){let M=Math.acos(x),y=Math.sin(M);_=Math.sin(_*M)/y,a=Math.sin(a*M)/y,c=c*_+d*a,l=l*_+f*a,u=u*_+p*a,h=h*_+g*a}else{c=c*_+d*a,l=l*_+f*a,u=u*_+p*a,h=h*_+g*a;let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*h+c*f-l*d,e[t+1]=c*p+u*d+l*h-a*f,e[t+2]=l*p+u*f+a*d-c*h,e[t+3]=u*p-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(s/2),d=c(n/2),f=c(i/2),p=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Me(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-s*c,this._y=i*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vl=class Vl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-s*i),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=i+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Me(this.x,e.x,t.x),this.y=Me(this.y,e.y,t.y),this.z=Me(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Me(this.x,e,t),this.y=Me(this.y,e,t),this.z=Me(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fc.copy(this).projectOnVector(e),this.sub(fc)}reflect(e){return this.sub(fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Me(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vl.prototype.isVector3=!0;var T=Vl,fc=new T,Rh=new Yn,zl=class zl{constructor(e,t,n,i,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l)}set(e,t,n,i,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],g=i[0],x=i[3],_=i[6],M=i[1],y=i[4],v=i[7],b=i[2],S=i[5],I=i[8];return s[0]=o*g+a*M+c*b,s[3]=o*x+a*y+c*S,s[6]=o*_+a*v+c*I,s[1]=l*g+u*M+h*b,s[4]=l*x+u*y+h*S,s[7]=l*_+u*v+h*I,s[2]=d*g+f*M+p*b,s[5]=d*x+f*y+p*S,s[8]=d*_+f*v+p*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+i*s*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,f=l*s-o*c,p=t*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=h*g,e[1]=(i*l-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(u*t-i*c)*g,e[5]=(i*s-a*t)*g,e[6]=f*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pc.makeScale(e,t)),this}rotate(e){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pc.makeRotation(-e)),this}translate(e,t){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zl.prototype.isMatrix3=!0;var le=zl,pc=new le,Ph=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ih=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let r={enabled:!0,workingColorSpace:Do,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ti&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ti&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?jc:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Do]:{primaries:e,whitePoint:n,transfer:jc,toXYZ:Ph,fromXYZ:Ih,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:e,whitePoint:n,transfer:Ti,toXYZ:Ph,fromXYZ:Ih,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),r}var Je=Nm();function qn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Qi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Vi,Uo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vi===void 0&&(Vi=Fo("canvas")),Vi.width=e.width,Vi.height=e.height;let i=Vi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Vi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=qn(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qn(t[n]/255)*255):t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}else return ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rm=0,wi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=_n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(mc(i[o].image)):s.push(mc(i[o]))}else s=mc(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function mc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Uo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ye("Texture: Unable to serialize Texture."),{})}var Pm=0,gc=new T,ft=class r extends Jt{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Ki,i=Ki,s=fn,o=fi,a=_l,c=ud,l=r.DEFAULT_ANISOTROPY,u=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=_n(),this.name="",this.source=new wi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ye(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ta)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case At:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case Xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case At:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case Xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ft.DEFAULT_IMAGE=null;ft.DEFAULT_MAPPING=ta;ft.DEFAULT_ANISOTROPY=1;var kl=class kl{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],p=c[9],g=c[2],x=c[6],_=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(p+x)<.1&&Math.abs(l+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(f+1)/2,b=(_+1)/2,S=(u+d)/4,I=(h+g)/4,N=(p+x)/4;return y>v&&y>b?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=S/n,s=I/n):v>b?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=S/i,s=N/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=I/s,i=N/s),this.set(n,i,s,t),this}let M=Math.sqrt((x-p)*(x-p)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(x-p)/M,this.y=(h-g)/M,this.z=(d-u)/M,this.w=Math.acos((l+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Me(this.x,e.x,t.x),this.y=Me(this.y,e.y,t.y),this.z=Me(this.z,e.z,t.z),this.w=Me(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Me(this.x,e,t),this.y=Me(this.y,e,t),this.z=Me(this.z,e,t),this.w=Me(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kl.prototype.isVector4=!0;var ut=kl,js=class extends Jt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new ft({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new wi(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ea=class ea{constructor(e,t,n,i,s,o,a,c,l,u,h,d,f,p,g,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l,u,h,d,f,p,g,x)}set(e,t,n,i,s,o,a,c,l,u,h,d,f,p,g,x){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=a,_[13]=c,_[2]=l,_[6]=u,_[10]=h,_[14]=d,_[3]=f,_[7]=p,_[11]=g,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ea().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/zi.setFromMatrixColumn(e,0).length(),s=1/zi.setFromMatrixColumn(e,1).length(),o=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,g=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+p*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,p=l*u,g=l*h;t[0]=d+g*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=g+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,p=l*u,g=l*h;t[0]=d-g*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,g=a*h;t[0]=c*u,t[4]=p*l-f,t[8]=d*l+g,t[1]=c*h,t[5]=g*l+d,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,p=a*c,g=a*l;t[0]=c*u,t[4]=g-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+p,t[10]=d-g*h}else if(e.order==="XZY"){let d=o*c,f=o*l,p=a*c,g=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+g,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Im,e,Lm)}lookAt(e,t,n){let i=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),si.crossVectors(n,Gt),si.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),si.crossVectors(n,Gt)),si.normalize(),ao.crossVectors(Gt,si),i[0]=si.x,i[4]=ao.x,i[8]=Gt.x,i[1]=si.y,i[5]=ao.y,i[9]=Gt.y,i[2]=si.z,i[6]=ao.z,i[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],g=n[6],x=n[10],_=n[14],M=n[3],y=n[7],v=n[11],b=n[15],S=i[0],I=i[4],N=i[8],L=i[12],D=i[1],C=i[5],R=i[9],F=i[13],E=i[2],O=i[6],z=i[10],B=i[14],G=i[3],X=i[7],q=i[11],$=i[15];return s[0]=o*S+a*D+c*E+l*G,s[4]=o*I+a*C+c*O+l*X,s[8]=o*N+a*R+c*z+l*q,s[12]=o*L+a*F+c*B+l*$,s[1]=u*S+h*D+d*E+f*G,s[5]=u*I+h*C+d*O+f*X,s[9]=u*N+h*R+d*z+f*q,s[13]=u*L+h*F+d*B+f*$,s[2]=p*S+g*D+x*E+_*G,s[6]=p*I+g*C+x*O+_*X,s[10]=p*N+g*R+x*z+_*q,s[14]=p*L+g*F+x*B+_*$,s[3]=M*S+y*D+v*E+b*G,s[7]=M*I+y*C+v*O+b*X,s[11]=M*N+y*R+v*z+b*q,s[15]=M*L+y*F+v*B+b*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],g=e[7],x=e[11],_=e[15],M=c*f-l*d,y=a*f-l*h,v=a*d-c*h,b=o*f-l*u,S=o*d-c*u,I=o*h-a*u;return t*(g*M-x*y+_*v)-n*(p*M-x*b+_*S)+i*(p*y-g*b+_*I)-s*(p*v-g*S+x*I)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(s*u-a*c)+i*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],g=e[13],x=e[14],_=e[15],M=t*a-n*o,y=t*c-i*o,v=t*l-s*o,b=n*c-i*a,S=n*l-s*a,I=i*l-s*c,N=u*g-h*p,L=u*x-d*p,D=u*_-f*p,C=h*x-d*g,R=h*_-f*g,F=d*_-f*x,E=M*F-y*R+v*C+b*D-S*L+I*N;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/E;return e[0]=(a*F-c*R+l*C)*O,e[1]=(i*R-n*F-s*C)*O,e[2]=(g*I-x*S+_*b)*O,e[3]=(d*S-h*I-f*b)*O,e[4]=(c*D-o*F-l*L)*O,e[5]=(t*F-i*D+s*L)*O,e[6]=(x*v-p*I-_*y)*O,e[7]=(u*I-d*v+f*y)*O,e[8]=(o*R-a*D+l*N)*O,e[9]=(n*D-t*R-s*N)*O,e[10]=(p*S-g*v+_*M)*O,e[11]=(h*v-u*S-f*M)*O,e[12]=(a*L-o*C-c*N)*O,e[13]=(t*C-n*L+i*N)*O,e[14]=(g*y-p*b-x*M)*O,e[15]=(u*b-h*y+d*M)*O,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,f=s*u,p=s*h,g=o*u,x=o*h,_=a*h,M=c*l,y=c*u,v=c*h,b=n.x,S=n.y,I=n.z;return i[0]=(1-(g+_))*b,i[1]=(f+v)*b,i[2]=(p-y)*b,i[3]=0,i[4]=(f-v)*S,i[5]=(1-(d+_))*S,i[6]=(x+M)*S,i[7]=0,i[8]=(p+y)*I,i[9]=(x-M)*I,i[10]=(1-(d+g))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=zi.set(i[0],i[1],i[2]).length(),a=zi.set(i[4],i[5],i[6]).length(),c=zi.set(i[8],i[9],i[10]).length();s<0&&(o=-o),un.copy(this);let l=1/o,u=1/a,h=1/c;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=u,un.elements[5]*=u,un.elements[6]*=u,un.elements[8]*=h,un.elements[9]*=h,un.elements[10]*=h,t.setFromRotationMatrix(un),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,i,s,o,a=Xn,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,g;if(c)p=s/(o-s),g=o*s/(o-s);else if(a===Xn)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===es)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Xn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,g;if(c)p=1/(o-s),g=o/(o-s);else if(a===Xn)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===es)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ea.prototype.isMatrix4=!0;var Fe=ea,zi=new T,un=new Fe,Im=new T(0,0,0),Lm=new T(1,1,1),si=new T,ao=new T,Gt=new T,Lh=new Fe,Dh=new Yn,$n=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dm=0,Fh=new T,ki=new Yn,zn=new Fe,co=new T,Us=new T,Fm=new T,Um=new Yn,Uh=new T(1,0,0),Oh=new T(0,1,0),Bh=new T(0,0,1),Vh={type:"added"},Om={type:"removed"},Gi={type:"childadded",child:null},xc={type:"childremoved",child:null},Et=class r extends Jt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=_n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new T,t=new $n,n=new Yn,i=new T(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new le}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(Uh,e)}rotateY(e){return this.rotateOnAxis(Oh,e)}rotateZ(e){return this.rotateOnAxis(Bh,e)}translateOnAxis(e,t){return Fh.copy(e).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uh,e)}translateY(e){return this.translateOnAxis(Oh,e)}translateZ(e){return this.translateOnAxis(Bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?co.copy(e):co.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Us,co,this.up):zn.lookAt(co,Us,this.up),this.quaternion.setFromRotationMatrix(zn),i&&(zn.extractRotation(i.matrixWorld),ki.setFromRotationMatrix(zn),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vh),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Om),xc.child=e,this.dispatchEvent(xc),xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vh),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,Fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Et.DEFAULT_UP=new T(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _e=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}};var pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},lo={h:0,s:0,l:0};function yc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=Pl(e,1),t=Me(t,0,1),n=Me(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=yc(o,s,e+1/3),this.g=yc(o,s,e),this.b=yc(o,s,e-1/3)}return Je.colorSpaceToWorking(this,i),this}setStyle(e,t=Re){function n(s){s!==void 0&&parseFloat(s)<1&&ye("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ye("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return Je.workingToColorSpace(_t.copy(this),e),Math.round(Me(_t.r*255,0,255))*65536+Math.round(Me(_t.g*255,0,255))*256+Math.round(Me(_t.b*255,0,255))}getHexString(e=Re){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(_t.copy(this),t);let n=_t.r,i=_t.g,s=_t.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-s)/h+(i<s?6:0);break;case i:c=(s-n)/h+2;break;case s:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(_t.copy(this),t),e.r=_t.r,e.g=_t.g,e.b=_t.b,e}getStyle(e=Re){Je.workingToColorSpace(_t.copy(this),e);let t=_t.r,n=_t.g,i=_t.b;return e!==Re?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(lo);let n=Ws(ri.h,lo.h,t),i=Ws(ri.s,lo.s,t),s=Ws(ri.l,lo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_t=new pe;pe.NAMES=pd;var ns=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hn=new T,kn=new T,_c=new T,Gn=new T,Hi=new T,Wi=new T,zh=new T,vc=new T,Mc=new T,bc=new T,Sc=new ut,Tc=new ut,wc=new ut,ci=class r{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),hn.subVectors(e,t),i.cross(hn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){hn.subVectors(i,t),kn.subVectors(n,t),_c.subVectors(e,t);let o=hn.dot(hn),a=hn.dot(kn),c=hn.dot(_c),l=kn.dot(kn),u=kn.dot(_c),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,p=(o*u-a*c)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Gn.x),c.addScaledVector(o,Gn.y),c.addScaledVector(a,Gn.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return Sc.setScalar(0),Tc.setScalar(0),wc.setScalar(0),Sc.fromBufferAttribute(e,t),Tc.fromBufferAttribute(e,n),wc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Sc,s.x),o.addScaledVector(Tc,s.y),o.addScaledVector(wc,s.z),o}static isFrontFacing(e,t,n,i){return hn.subVectors(n,t),kn.subVectors(e,t),hn.cross(kn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),hn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Hi.subVectors(i,n),Wi.subVectors(s,n),vc.subVectors(e,n);let c=Hi.dot(vc),l=Wi.dot(vc);if(c<=0&&l<=0)return t.copy(n);Mc.subVectors(e,i);let u=Hi.dot(Mc),h=Wi.dot(Mc);if(u>=0&&h<=u)return t.copy(i);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Hi,o);bc.subVectors(e,s);let f=Hi.dot(bc),p=Wi.dot(bc);if(p>=0&&f<=p)return t.copy(s);let g=f*l-c*p;if(g<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Wi,a);let x=u*p-f*h;if(x<=0&&h-u>=0&&f-p>=0)return zh.subVectors(s,i),a=(h-u)/(h-u+(f-p)),t.copy(i).addScaledVector(zh,a);let _=1/(x+g+d);return o=g*_,a=d*_,t.copy(n).addScaledVector(Hi,o).addScaledVector(Wi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pn=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,dn):dn.fromBufferAttribute(s,o),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),ho.subVectors(this.max,Os),Xi.subVectors(e.a,Os),qi.subVectors(e.b,Os),Yi.subVectors(e.c,Os),oi.subVectors(qi,Xi),ai.subVectors(Yi,qi),Mi.subVectors(Xi,Yi);let t=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Mi.z,Mi.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Mi.z,0,-Mi.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Mi.y,Mi.x,0];return!Ac(t,Xi,qi,Yi,ho)||(t=[1,0,0,0,1,0,0,0,1],!Ac(t,Xi,qi,Yi,ho))?!1:(fo.crossVectors(oi,ai),t=[fo.x,fo.y,fo.z],Ac(t,Xi,qi,Yi,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new T,new T,new T,new T,new T,new T,new T,new T],dn=new T,uo=new pn,Xi=new T,qi=new T,Yi=new T,oi=new T,ai=new T,Mi=new T,Os=new T,ho=new T,fo=new T,bi=new T;function Ac(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){bi.fromArray(r,s);let a=i.x*Math.abs(bi.x)+i.y*Math.abs(bi.y)+i.z*Math.abs(bi.z),c=e.dot(bi),l=t.dot(bi),u=n.dot(bi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var et=new T,po=new Y,Bm=0,ot=class extends Jt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hs,this.updateRanges=[],this.gpuType=ra,this.version=0,this._normalizationScale=e!==void 0?ha(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix3(e),this.setXY(t,po.x,po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)et.fromBufferAttribute(this,t),et.applyMatrix3(e),this.setXYZ(t,et.x,et.y,et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)et.fromBufferAttribute(this,t),et.applyMatrix4(e),this.setXYZ(t,et.x,et.y,et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)et.fromBufferAttribute(this,t),et.applyNormalMatrix(e),this.setXYZ(t,et.x,et.y,et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)et.fromBufferAttribute(this,t),et.transformDirection(e),this.setXYZ(t,et.x,et.y,et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ll(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dl(e,this.array)}};var Bo=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vo=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var te=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vm=new pn,Bs=new T,Ec=new T,mn=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Bs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(Ec)),this.expandByPoint(Bs.copy(e.center).sub(Ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zm=0,Zt=new Fe,Cc=new Et,$i=new T,Ht=new pn,Vs=new pn,lt=new T,Se=class r extends Jt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=_n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hm(e)?Vo:Bo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new le().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return Cc.lookAt(e),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Ht.setFromBufferAttribute(s),this.morphTargetsRelative?(lt.addVectors(this.boundingBox.min,Ht.min),this.boundingBox.expandByPoint(lt),lt.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(lt)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let n=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Vs.setFromBufferAttribute(a),this.morphTargetsRelative?(lt.addVectors(Ht.min,Vs.min),Ht.expandByPoint(lt),lt.addVectors(Ht.max,Vs.max),Ht.expandByPoint(lt)):(Ht.expandByPoint(Vs.min),Ht.expandByPoint(Vs.max))}Ht.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)lt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(lt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)lt.fromBufferAttribute(a,l),c&&($i.fromBufferAttribute(e,l),lt.add($i)),i=Math.max(i,n.distanceToSquared(lt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new T,c[L]=new T;let u=new T,h=new T,d=new T,f=new Y,p=new Y,g=new Y,x=new T,_=new T;function M(L,D,C){l[L]=l[D]=l[C]=1,u.fromBufferAttribute(n,L),h.fromBufferAttribute(n,D),d.fromBufferAttribute(n,C),f.fromBufferAttribute(s,L),p.fromBufferAttribute(s,D),g.fromBufferAttribute(s,C),h.sub(u),d.sub(u),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),_.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),a[L].add(x),a[D].add(x),a[C].add(x),c[L].add(_),c[D].add(_),c[C].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,D=y.length;L<D;++L){let C=y[L],R=C.start,F=C.count;for(let E=R,O=R+F;E<O;E+=3)M(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let v=new T,b=new T,S=new T,I=new T;function N(L){S.fromBufferAttribute(i,L),I.copy(S);let D=a[L];v.copy(D),v.sub(S.multiplyScalar(S.dot(D))).normalize(),b.crossVectors(I,D);let R=b.dot(c[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,R)}for(let L=0,D=n.count;L<D;++L)l[L]&&N(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new T,s=new T,o=new T,a=new T,c=new T,l=new T,u=new T,h=new T;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),g=e.getX(d+1),x=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lt.fromBufferAttribute(e,t),lt.normalize(),e.setXYZ(t,lt.x,lt.y,lt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,p=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*u;for(let _=0;_<u;_++)d[p++]=l[f++]}return new ot(d,u,h)}if(this.index===null)return ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(i[c]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hs,this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=kh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=kh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function kh(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=_n()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var wt=new T,Ks=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ha(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Zs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Zs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ll(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dl(e,this.data.array)}},Nc=new T,km=new T,Gm=new le,is=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Nc.subVectors(n,t).cross(km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Nc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gm.getNormalMatrix(e),i=this.coplanarPoint(Nc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hm=0,ss=class extends Jt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=_n(),this.name="",this.type="Material",this.blending=sl,this.side=il,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=cl,this.blendEquation=ol,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ye(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new is().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Y().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Y().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wn=new T,Rc=new T,mo=new T,go=new T,Qs=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Rc.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),go.copy(this.origin).sub(Rc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(mo),a=go.dot(this.direction),c=-go.dot(mo),l=go.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*c-a,d=o*a-c,p=s*u,h>=0)if(d>=-p)if(d<=p){let g=1/u;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Rc).addScaledVector(mo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),i=Wn.dot(Wn)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,i,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,g=t.y-o.y,x=t.z-o.z,_=n.x-o.x,M=n.y-o.y,y=n.z-o.z,v=Math.abs(c),b=Math.abs(l),S=Math.abs(u),I,N,L,D,C,R,F,E,O,z,B,G;if(v>=b&&v>=S?(L=c,R=h,O=p,G=_,c>=0?(I=l,N=u,D=d,C=f,F=g,E=x,z=M,B=y):(I=u,N=l,D=f,C=d,F=x,E=g,z=y,B=M)):b>=S?(L=l,R=d,O=g,G=M,l>=0?(I=u,N=c,D=f,C=h,F=x,E=p,z=y,B=_):(I=c,N=u,D=h,C=f,F=p,E=x,z=_,B=y)):(L=u,R=f,O=x,G=y,u>=0?(I=c,N=l,D=h,C=d,F=p,E=g,z=_,B=M):(I=l,N=c,D=d,C=h,F=g,E=p,z=M,B=_)),L===0)return null;let X=I/L,q=N/L,$=1/L,me=D-X*R,j=C-q*R,ht=F-X*O,Tt=E-q*O,Vt=z-X*G,Oe=B-q*G,Ve=Vt*Tt-Oe*ht,st=me*Oe-j*Vt,je=ht*j-Tt*me;if(i){if(Ve<0||st<0||je<0)return null}else if((Ve<0||st<0||je<0)&&(Ve>0||st>0||je>0))return null;let ct=Ve+st+je;if(ct===0)return null;let De=$*(Ve*R+st*O+je*G);return(ct>0?De<0:De>0)?null:this.at(De/ct,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ai=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gh=new Fe,Si=new Qs,xo=new mn,Hh=new T,yo=new T,_o=new T,vo=new T,Pc=new T,Mo=new T,Wh=new T,bo=new T,H=class extends Et{constructor(e=new Se,t=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Mo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Pc.fromBufferAttribute(h,e),o?Mo.addScaledVector(Pc,u):Mo.addScaledVector(Pc.sub(t),u))}t.add(Mo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(s),Si.copy(e.ray).recast(e.near),!(xo.containsPoint(Si.origin)===!1&&(Si.intersectSphere(xo,Hh)===null||Si.origin.distanceToSquared(Hh)>(e.far-e.near)**2))&&(Gh.copy(s).invert(),Si.copy(e.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let x=d[p],_=o[x.materialIndex],M=Math.max(x.start,f.start),y=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let v=M,b=y;v<b;v+=3){let S=a.getX(v),I=a.getX(v+1),N=a.getX(v+2);i=So(this,_,e,n,l,u,h,S,I,N),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let x=p,_=g;x<_;x+=3){let M=a.getX(x),y=a.getX(x+1),v=a.getX(x+2);i=So(this,o,e,n,l,u,h,M,y,v),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let x=d[p],_=o[x.materialIndex],M=Math.max(x.start,f.start),y=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let v=M,b=y;v<b;v+=3){let S=v,I=v+1,N=v+2;i=So(this,_,e,n,l,u,h,S,I,N),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let x=p,_=g;x<_;x+=3){let M=x,y=x+1,v=x+2;i=So(this,o,e,n,l,u,h,M,y,v),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}};function Wm(r,e,t,n,i,s,o,a){let c;if(e.side===Ci?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===il,a),c===null)return null;bo.copy(a),bo.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(bo);return l<t.near||l>t.far?null:{distance:l,point:bo.clone(),object:r}}function So(r,e,t,n,i,s,o,a,c,l){r.getVertexPosition(a,yo),r.getVertexPosition(c,_o),r.getVertexPosition(l,vo);let u=Wm(r,e,t,n,yo,_o,vo,Wh);if(u){let h=new T;ci.getBarycoord(Wh,yo,_o,vo,h),i&&(u.uv=ci.getInterpolatedAttribute(i,a,c,l,h,new Y)),s&&(u.uv1=ci.getInterpolatedAttribute(s,a,c,l,h,new Y)),o&&(u.normal=ci.getInterpolatedAttribute(o,a,c,l,h,new T),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new T,materialIndex:0};ci.getNormal(yo,_o,vo,d.normal),u.face=d,u.barycoord=h}return u}var zs=new ut,Xh=new ut,qh=new ut,Xm=new ut,Yh=new Fe,To=new T,Ic=new mn,$h=new Fe,Lc=new Qs,er=class extends H{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wc,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingSphere.expandByPoint(To)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ic.copy(this.boundingSphere),Ic.applyMatrix4(i),e.ray.intersectsSphere(Ic)!==!1&&($h.copy(i).invert(),Lc.copy(e.ray).applyMatrix4($h),!(this.boundingBox!==null&&Lc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Lc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ld?this.bindMatrixInverse.copy(this.bindMatrix).invert():ye("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Xh.fromBufferAttribute(i.attributes.skinIndex,e),qh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(zs.copy(t),t.set(0,0,0,0)):(zs.set(t.x,t.y,t.z,1),t.set(0,0,0)),zs.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=qh.getComponent(s);if(o!==0){let a=Xh.getComponent(s);Yh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Xm.copy(zs).applyMatrix4(Yh),o)}}return t.isVector4&&(t.w=zs.w),t.applyMatrix4(this.bindMatrixInverse)}};var gn=class extends ft{constructor(e=null,t=1,n=1,i,s,o,a,c,l=En,u=En,h,d){super(null,o,a,c,l,u,i,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rs=class extends ot{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zi=new Fe,Zh=new Fe,wo=[],jh=new pn,qm=new Fe,ks=new H,Gs=new mn,Lt=class extends H{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,qm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),jh.copy(e.boundingBox).applyMatrix4(Zi),this.boundingBox.union(jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),Gs.copy(e.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),e.ray.intersectsSphere(Gs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Zi),Zh.multiplyMatrices(n,Zi),ks.matrixWorld=Zh,ks.raycast(e,wo);for(let o=0,a=wo.length;o<a;o++){let c=wo[o];c.instanceId=s,c.object=this,t.push(c)}wo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new gn(new Float32Array(i*this.count),i,this.count,ls,ra));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;return s[c]=a,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var tr=class extends ft{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=En,this.minFilter=En,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new wi(Object.assign({},e.image)),this}};var nr=class extends ft{constructor(e=[],t=na,n,i,s,o,a,c,l,u){super(e,t,n,i,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vt=class extends ft{constructor(e,t,n,i,s,o,a,c,l){super(e,t,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var os=class extends ft{constructor(e,t,n=br,i,s,o,a=En,c=En,l,u=Ys,h=1){if(u!==Ys&&u!==oa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}};var Cn=class r extends Se{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(h,2));function p(g,x,_,M,y,v,b,S,I,N,L){let D=v/I,C=b/N,R=v/2,F=b/2,E=S/2,O=I+1,z=N+1,B=0,G=0,X=new T;for(let q=0;q<z;q++){let $=q*C-F;for(let me=0;me<O;me++){let j=me*D-R;X[g]=j*M,X[x]=$*y,X[_]=E,l.push(X.x,X.y,X.z),X[g]=0,X[x]=0,X[_]=S>0?1:-1,u.push(X.x,X.y,X.z),h.push(me/I),h.push(1-q/N),B+=1}}for(let q=0;q<N;q++)for(let $=0;$<I;$++){let me=d+$+O*q,j=d+$+O*(q+1),ht=d+($+1)+O*(q+1),Tt=d+($+1)+O*q;c.push(me,j,Tt),c.push(j,ht,Tt),G+=6}a.addGroup(f,G,L),f+=G,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var xn=class r extends Se{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],d=[],f=[],p=0,g=[],x=n/2,_=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function M(){let v=new T,b=new T,S=0,I=(t-e)/n;for(let N=0;N<=s;N++){let L=[],D=N/s,C=D*(t-e)+e;for(let R=0;R<=i;R++){let F=R/i,E=F*c+a,O=Math.sin(E),z=Math.cos(E);b.x=C*O,b.y=-D*n+x,b.z=C*z,h.push(b.x,b.y,b.z),v.set(O,I,z).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-D),L.push(p++)}g.push(L)}for(let N=0;N<i;N++)for(let L=0;L<s;L++){let D=g[L][N],C=g[L+1][N],R=g[L+1][N+1],F=g[L][N+1];(e>0||L!==0)&&(u.push(D,C,F),S+=3),(t>0||L!==s-1)&&(u.push(C,R,F),S+=3)}l.addGroup(_,S,0),_+=S}function y(v){let b=p,S=new Y,I=new T,N=0,L=v===!0?e:t,D=v===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,x*D,0),d.push(0,D,0),f.push(.5,.5),p++;let C=p;for(let R=0;R<=i;R++){let E=R/i*c+a,O=Math.cos(E),z=Math.sin(E);I.x=L*z,I.y=x*D,I.z=L*O,h.push(I.x,I.y,I.z),d.push(0,D,0),S.x=O*.5+.5,S.y=z*.5*D+.5,f.push(S.x,S.y),p++}for(let R=0;R<i;R++){let F=b+R,E=C+R;v===!0?u.push(E,E+1,F):u.push(E+1,E,F),N+=3}l.addGroup(_,N,v===!0?1:2),_+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ir=class r extends Se{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),l(n),u(),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(s.slice(),3)),this.setAttribute("uv",new te(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new T,v=new T,b=new T;for(let S=0;S<t.length;S+=3)f(t[S+0],y),f(t[S+1],v),f(t[S+2],b),c(y,v,b,M)}function c(M,y,v,b){let S=b+1,I=[];for(let N=0;N<=S;N++){I[N]=[];let L=M.clone().lerp(v,N/S),D=y.clone().lerp(v,N/S),C=S-N;for(let R=0;R<=C;R++)R===0&&N===S?I[N][R]=L:I[N][R]=L.clone().lerp(D,R/C)}for(let N=0;N<S;N++)for(let L=0;L<2*(S-N)-1;L++){let D=Math.floor(L/2);L%2===0?(d(I[N][D+1]),d(I[N+1][D]),d(I[N][D])):(d(I[N][D+1]),d(I[N+1][D+1]),d(I[N+1][D]))}}function l(M){let y=new T;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(M),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function u(){let M=new T;for(let y=0;y<s.length;y+=3){M.x=s[y+0],M.y=s[y+1],M.z=s[y+2];let v=x(M)/2/Math.PI+.5,b=_(M)/Math.PI+.5;o.push(v,1-b)}p(),h()}function h(){for(let M=0;M<o.length;M+=6){let y=o[M+0],v=o[M+2],b=o[M+4],S=Math.max(y,v,b),I=Math.min(y,v,b);S>.9&&I<.1&&(y<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),b<.2&&(o[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,y){let v=M*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function p(){let M=new T,y=new T,v=new T,b=new T,S=new Y,I=new Y,N=new Y;for(let L=0,D=0;L<s.length;L+=9,D+=6){M.set(s[L+0],s[L+1],s[L+2]),y.set(s[L+3],s[L+4],s[L+5]),v.set(s[L+6],s[L+7],s[L+8]),S.set(o[D+0],o[D+1]),I.set(o[D+2],o[D+3]),N.set(o[D+4],o[D+5]),b.copy(M).add(y).add(v).divideScalar(3);let C=x(b);g(S,D+0,M,C),g(I,D+2,y,C),g(N,D+4,v,C)}}function g(M,y,v,b){b<0&&M.x===1&&(o[y]=M.x-1),v.x===0&&v.z===0&&(o[y]=b/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},sr=class r extends ir{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var Wt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),c=t||(o.isVector2?new Y:new T);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new T,i=[],s=[],o=[],a=new T,c=new Fe;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new T)}s[0]=new T,o[0]=new T;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Me(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(Me(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},as=class extends Wt{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Y){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zo=class extends as{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fl(){let r=0,e=0,t=0,n=0;function i(s,o,a,c){r=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var Jh=new T,Kh=new T,Dc=new Fl,Fc=new Fl,Uc=new Fl,Kt=class extends Wt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new T){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%s]:(Kh.subVectors(i[0],i[1]).add(i[0]),l=Kh);let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(Jh.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Jh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f);g<1e-4&&(g=1),p<1e-4&&(p=g),x<1e-4&&(x=g),Dc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,g,x),Fc.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,g,x),Uc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,g,x)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Fc.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Uc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Dc.calc(c),Fc.calc(c),Uc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new T().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qh(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,c=r*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*r+t}function Ym(r,e){let t=1-r;return t*t*e}function $m(r,e){return 2*(1-r)*r*e}function Zm(r,e){return r*r*e}function Xs(r,e,t,n){return Ym(r,e)+$m(r,t)+Zm(r,n)}function jm(r,e){let t=1-r;return t*t*t*e}function Jm(r,e){let t=1-r;return 3*t*t*r*e}function Km(r,e){return 3*(1-r)*r*r*e}function Qm(r,e){return r*r*r*e}function qs(r,e,t,n,i){return jm(r,e)+Jm(r,t)+Km(r,n)+Qm(r,i)}var rr=class extends Wt{constructor(e=new Y,t=new Y,n=new Y,i=new Y){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Y){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(qs(e,i.x,s.x,o.x,a.x),qs(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ko=class extends Wt{constructor(e=new T,t=new T,n=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new T){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(qs(e,i.x,s.x,o.x,a.x),qs(e,i.y,s.y,o.y,a.y),qs(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},or=class extends Wt{constructor(e=new Y,t=new Y){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends Wt{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ar=class extends Wt{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Xs(e,i.x,s.x,o.x),Xs(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cr=class extends Wt{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Xs(e,i.x,s.x,o.x),Xs(e,i.y,s.y,o.y),Xs(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lr=class extends Wt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Y){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Qh(a,c.x,l.x,u.x,h.x),Qh(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Y().fromArray(i))}return this}},Ho=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:Kt,CubicBezierCurve:rr,CubicBezierCurve3:ko,EllipseCurve:as,LineCurve:or,LineCurve3:Go,QuadraticBezierCurve:ar,QuadraticBezierCurve3:cr,SplineCurve:lr}),Wo=class extends Wt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ho[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ur=class extends Wo{constructor(e){super(),this.type="Path",this.currentPoint=new Y,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new or(this.currentPoint.clone(),new Y(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ar(this.currentPoint.clone(),new Y(e,t),new Y(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new rr(this.currentPoint.clone(),new Y(e,t),new Y(n,i),new Y(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new lr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,s,o,a,c),this}absellipse(e,t,n,i,s,o,a,c){let l=new as(e,t,n,i,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},at=class extends ur{constructor(e){super(e),this.uuid=_n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ur().fromJSON(i))}return this}};function e0(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=md(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=r0(r,e,s,t)),r.length>80*t){a=r[0],c=r[1];let u=a,h=c;for(let d=t;d<i;d+=t){let f=r[d],p=r[d+1];f<a&&(a=f),p<c&&(c=p),f>u&&(u=f),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return hr(s,o,t,a,c,l,0),o}function md(r,e,t,n,i){let s;if(i===g0(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=ed(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=ed(o/n|0,r[o],r[o+1],s);return s&&cs(s,s.next)&&(fr(s),s=s.next),s}function Ei(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(cs(t,t.next)||We(t.prev,t,t.next)===0)){if(fr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function hr(r,e,t,n,i,s,o){if(!r)return;!o&&s&&u0(r,n,i,s);let a=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?n0(r,n,i,s):t0(r)){e.push(c.i,r.i,l.i),fr(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=i0(Ei(r),e),hr(r,e,t,n,i,s,2)):o===2&&s0(r,e,t,n,i,s):hr(Ei(r),e,t,n,i,s,1);break}}}function t0(r){let e=r.prev,t=r,n=r.next;if(We(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(i,s,o),h=Math.min(a,c,l),d=Math.max(i,s,o),f=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Hs(i,a,s,c,o,l,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function n0(r,e,t,n){let i=r.prev,s=r,o=r.next;if(We(i,s,o)>=0)return!1;let a=i.x,c=s.x,l=o.x,u=i.y,h=s.y,d=o.y,f=Math.min(a,c,l),p=Math.min(u,h,d),g=Math.max(a,c,l),x=Math.max(u,h,d),_=Jc(f,p,e,t,n),M=Jc(g,x,e,t,n),y=r.prevZ,v=r.nextZ;for(;y&&y.z>=_&&v&&v.z<=M;){if(y.x>=f&&y.x<=g&&y.y>=p&&y.y<=x&&y!==i&&y!==o&&Hs(a,u,c,h,l,d,y.x,y.y)&&We(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=g&&v.y>=p&&v.y<=x&&v!==i&&v!==o&&Hs(a,u,c,h,l,d,v.x,v.y)&&We(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=_;){if(y.x>=f&&y.x<=g&&y.y>=p&&y.y<=x&&y!==i&&y!==o&&Hs(a,u,c,h,l,d,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=g&&v.y>=p&&v.y<=x&&v!==i&&v!==o&&Hs(a,u,c,h,l,d,v.x,v.y)&&We(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function i0(r,e){let t=r;do{let n=t.prev,i=t.next.next;!cs(n,i)&&xd(n,t,t.next,i)&&dr(n,i)&&dr(i,n)&&(e.push(n.i,t.i,i.i),fr(t),fr(t.next),t=r=i),t=t.next}while(t!==r);return Ei(t)}function s0(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&f0(o,a)){let c=yd(o,a);o=Ei(o,o.next),c=Ei(c,c.next),hr(o,e,t,n,i,s,0),hr(c,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function r0(r,e,t,n){let i=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,c=s<o-1?e[s+1]*n:r.length,l=md(r,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(d0(l))}i.sort(o0);for(let s=0;s<i.length;s++)t=a0(i[s],t);return t}function o0(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function a0(r,e){let t=c0(r,e);if(!t)return e;let n=yd(t,r);return Ei(n,n.next),Ei(t,t.next)}function c0(r,e){let t=e,n=r.x,i=r.y,s=-1/0,o;if(cs(r,t))return t;do{if(cs(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&gd(i<l?n:s,i,c,l,i<l?s:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);dr(t,r)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&l0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function l0(r,e){return We(r.prev,r,e.prev)<0&&We(e.next,r,r.next)<0}function u0(r,e,t,n){let i=r;do i.z===0&&(i.z=Jc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,h0(i)}function h0(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function Jc(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function d0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function gd(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function Hs(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&gd(r,e,t,n,i,s,o,a)}function f0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!p0(r,e)&&(dr(r,e)&&dr(e,r)&&m0(r,e)&&(We(r.prev,r,e.prev)||We(r,e.prev,e))||cs(r,e)&&We(r.prev,r,r.next)>0&&We(e.prev,e,e.next)>0)}function We(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function cs(r,e){return r.x===e.x&&r.y===e.y}function xd(r,e,t,n){let i=Eo(We(r,e,t)),s=Eo(We(r,e,n)),o=Eo(We(t,n,r)),a=Eo(We(t,n,e));return!!(i!==s&&o!==a||i===0&&Ao(r,t,e)||s===0&&Ao(r,n,e)||o===0&&Ao(t,r,n)||a===0&&Ao(t,e,n))}function Ao(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Eo(r){return r>0?1:r<0?-1:0}function p0(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&xd(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function dr(r,e){return We(r.prev,r,r.next)<0?We(r,e,r.next)>=0&&We(r,r.prev,e)>=0:We(r,e,r.prev)<0||We(r,r.next,e)<0}function m0(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function yd(r,e){let t=Kc(r.i,r.x,r.y),n=Kc(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ed(r,e,t,n){let i=Kc(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function fr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Kc(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function g0(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Qc=class{static triangulate(e,t,n=2){return e0(e,t,n)}},jt=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];td(e),nd(n,e);let o=e.length;t.forEach(td);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,nd(n,t[c]);let a=Qc.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function td(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function nd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Qt=class r extends Se{constructor(e=new at([new Y(.5,.5),new Y(-.5,.5),new Y(-.5,-.5),new Y(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new te(i,3)),this.setAttribute("uv",new te(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:x0,y,v=!1,b,S,I,N;if(_){y=_.getSpacedPoints(u),v=!0,d=!1;let Z=_.isCatmullRomCurve3?_.closed:!1;b=_.computeFrenetFrames(u,Z),S=new T,I=new T,N=new T}d||(x=0,f=0,p=0,g=0);let L=a.extractPoints(l),D=L.shape,C=L.holes;if(!jt.isClockWise(D)){D=D.reverse();for(let Z=0,Q=C.length;Z<Q;Z++){let ee=C[Z];jt.isClockWise(ee)&&(C[Z]=ee.reverse())}}function F(Z){let ee=10000000000000001e-36,ae=Z[0];for(let oe=1;oe<=Z.length;oe++){let Ee=oe%Z.length,ve=Z[Ee],ze=ve.x-ae.x,He=ve.y-ae.y,rt=ze*ze+He*He,zt=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(ae.x),Math.abs(ae.y)),vi=ee*zt*zt;if(rt<=vi){Z.splice(Ee,1),oe--;continue}ae=ve}}F(D),C.forEach(F);let E=C.length,O=D;for(let Z=0;Z<E;Z++){let Q=C[Z];D=D.concat(Q)}function z(Z,Q,ee){return Q||fe("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(Q,ee)}let B=D.length;function G(Z,Q,ee){let ae,oe,Ee,ve=Z.x-Q.x,ze=Z.y-Q.y,He=ee.x-Z.x,rt=ee.y-Z.y,zt=ve*ve+ze*ze,vi=ve*rt-ze*He;if(Math.abs(vi)>Number.EPSILON){let kt=Math.sqrt(zt),Sh=Math.sqrt(He*He+rt*rt),Th=Q.x-ze/kt,wh=Q.y+ve/kt,lm=ee.x-rt/Sh,um=ee.y+He/Sh,Ah=((lm-Th)*rt-(um-wh)*He)/(ve*rt-ze*He);ae=Th+ve*Ah-Z.x,oe=wh+ze*Ah-Z.y;let Eh=ae*ae+oe*oe;if(Eh<=2)return new Y(ae,oe);Ee=Math.sqrt(Eh/2)}else{let kt=!1;ve>Number.EPSILON?He>Number.EPSILON&&(kt=!0):ve<-Number.EPSILON?He<-Number.EPSILON&&(kt=!0):Math.sign(ze)===Math.sign(rt)&&(kt=!0),kt?(ae=-ze,oe=ve,Ee=Math.sqrt(zt)):(ae=ve,oe=ze,Ee=Math.sqrt(zt/2))}return new Y(ae/Ee,oe/Ee)}let X=[];for(let Z=0,Q=O.length,ee=Q-1,ae=Z+1;Z<Q;Z++,ee++,ae++)ee===Q&&(ee=0),ae===Q&&(ae=0),X[Z]=G(O[Z],O[ee],O[ae]);let q=[],$,me=X.concat();for(let Z=0,Q=E;Z<Q;Z++){let ee=C[Z];$=[];for(let ae=0,oe=ee.length,Ee=oe-1,ve=ae+1;ae<oe;ae++,Ee++,ve++)Ee===oe&&(Ee=0),ve===oe&&(ve=0),$[ae]=G(ee[ae],ee[Ee],ee[ve]);q.push($),me=me.concat($)}let j;if(x===0)j=jt.triangulateShape(O,C);else{let Z=[],Q=[];for(let ee=0;ee<x;ee++){let ae=ee/x,oe=f*Math.cos(ae*Math.PI/2),Ee=p*Math.sin(ae*Math.PI/2)+g;for(let ve=0,ze=O.length;ve<ze;ve++){let He=z(O[ve],X[ve],Ee);st(He.x,He.y,-oe),ae===0&&Z.push(He)}for(let ve=0,ze=E;ve<ze;ve++){let He=C[ve];$=q[ve];let rt=[];for(let zt=0,vi=He.length;zt<vi;zt++){let kt=z(He[zt],$[zt],Ee);st(kt.x,kt.y,-oe),ae===0&&rt.push(kt)}ae===0&&Q.push(rt)}}j=jt.triangulateShape(Z,Q)}let ht=j.length,Tt=p+g;for(let Z=0;Z<B;Z++){let Q=d?z(D[Z],me[Z],Tt):D[Z];v?(I.copy(b.normals[0]).multiplyScalar(Q.x),S.copy(b.binormals[0]).multiplyScalar(Q.y),N.copy(y[0]).add(I).add(S),st(N.x,N.y,N.z)):st(Q.x,Q.y,0)}for(let Z=1;Z<=u;Z++)for(let Q=0;Q<B;Q++){let ee=d?z(D[Q],me[Q],Tt):D[Q];v?(I.copy(b.normals[Z]).multiplyScalar(ee.x),S.copy(b.binormals[Z]).multiplyScalar(ee.y),N.copy(y[Z]).add(I).add(S),st(N.x,N.y,N.z)):st(ee.x,ee.y,h/u*Z)}for(let Z=x-1;Z>=0;Z--){let Q=Z/x,ee=f*Math.cos(Q*Math.PI/2),ae=p*Math.sin(Q*Math.PI/2)+g;for(let oe=0,Ee=O.length;oe<Ee;oe++){let ve=z(O[oe],X[oe],ae);st(ve.x,ve.y,h+ee)}for(let oe=0,Ee=C.length;oe<Ee;oe++){let ve=C[oe];$=q[oe];for(let ze=0,He=ve.length;ze<He;ze++){let rt=z(ve[ze],$[ze],ae);v?st(rt.x,rt.y+y[u-1].y,y[u-1].x+ee):st(rt.x,rt.y,h+ee)}}}Vt(),Oe();function Vt(){let Z=i.length/3;if(d){let Q=0,ee=B*Q;for(let ae=0;ae<ht;ae++){let oe=j[ae];je(oe[2]+ee,oe[1]+ee,oe[0]+ee)}Q=u+x*2,ee=B*Q;for(let ae=0;ae<ht;ae++){let oe=j[ae];je(oe[0]+ee,oe[1]+ee,oe[2]+ee)}}else{for(let Q=0;Q<ht;Q++){let ee=j[Q];je(ee[2],ee[1],ee[0])}for(let Q=0;Q<ht;Q++){let ee=j[Q];je(ee[0]+B*u,ee[1]+B*u,ee[2]+B*u)}}n.addGroup(Z,i.length/3-Z,0)}function Oe(){let Z=i.length/3,Q=0;Ve(O,Q),Q+=O.length;for(let ee=0,ae=C.length;ee<ae;ee++){let oe=C[ee];Ve(oe,Q),Q+=oe.length}n.addGroup(Z,i.length/3-Z,1)}function Ve(Z,Q){let ee=Z.length;for(;--ee>=0;){let ae=ee,oe=ee-1;oe<0&&(oe=Z.length-1);for(let Ee=0,ve=u+x*2;Ee<ve;Ee++){let ze=B*Ee,He=B*(Ee+1),rt=Q+ae+ze,zt=Q+oe+ze,vi=Q+oe+He,kt=Q+ae+He;ct(rt,zt,vi,kt)}}}function st(Z,Q,ee){c.push(Z),c.push(Q),c.push(ee)}function je(Z,Q,ee){De(Z),De(Q),De(ee);let ae=i.length/3,oe=M.generateTopUV(n,i,ae-3,ae-2,ae-1);dt(oe[0]),dt(oe[1]),dt(oe[2])}function ct(Z,Q,ee,ae){De(Z),De(Q),De(ae),De(Q),De(ee),De(ae);let oe=i.length/3,Ee=M.generateSideWallUV(n,i,oe-6,oe-3,oe-2,oe-1);dt(Ee[0]),dt(Ee[1]),dt(Ee[3]),dt(Ee[1]),dt(Ee[2]),dt(Ee[3])}function De(Z){i.push(c[Z*3+0]),i.push(c[Z*3+1]),i.push(c[Z*3+2])}function dt(Z){s.push(Z.x),s.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return y0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ho[i.type]().fromJSON(i)),new r(n,e.options)}},x0={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new Y(s,o),new Y(a,c),new Y(l,u)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],g=e[s*3],x=e[s*3+1],_=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Y(o,1-c),new Y(l,1-h),new Y(d,1-p),new Y(g,1-_)]:[new Y(a,1-c),new Y(u,1-h),new Y(f,1-p),new Y(x,1-_)]}};function y0(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var pr=class r extends ir{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ne=class r extends Se{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,d=t/c,f=[],p=[],g=[],x=[];for(let _=0;_<u;_++){let M=_*d-o;for(let y=0;y<l;y++){let v=y*h-s;p.push(v,-M,0),g.push(0,0,1),x.push(y/a),x.push(1-_/c)}}for(let _=0;_<c;_++)for(let M=0;M<a;M++){let y=M+l*_,v=M+l*(_+1),b=M+1+l*(_+1),S=M+1+l*_;f.push(y,v,S),f.push(v,b,S)}this.setIndex(f),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(g,3)),this.setAttribute("uv",new te(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zn=class r extends Se{constructor(e=new at([new Y(0,.5),new Y(-.5,-.5),new Y(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new te(i,3)),this.setAttribute("normal",new te(s,3)),this.setAttribute("uv",new te(o,2));function l(u){let h=i.length/3,d=u.extractPoints(t),f=d.shape,p=d.holes;jt.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,_=p.length;x<_;x++){let M=p[x];jt.isClockWise(M)===!0&&(p[x]=M.reverse())}let g=jt.triangulateShape(f,p);for(let x=0,_=p.length;x<_;x++){let M=p[x];f=f.concat(M)}for(let x=0,_=f.length;x<_;x++){let M=f[x];i.push(M.x,M.y,0),s.push(0,0,1),o.push(M.x,M.y)}for(let x=0,_=g.length;x<_;x++){let M=g[x],y=M[0]+h,v=M[1]+h,b=M[2]+h;n.push(y,v,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return _0(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let o=t[e.shapes[i]];n.push(o)}return new r(n,e.curveSegments)}};function _0(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var mr=class r extends Se{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new T,d=new T,f=[],p=[],g=[],x=[];for(let _=0;_<=n;_++){let M=[],y=_/n,v=o+y*a,b=e*Math.cos(v),S=Math.sqrt(e*e-b*b),I=0;_===0&&o===0?I=.5/t:_===n&&c===Math.PI&&(I=-.5/t);for(let N=0;N<=t;N++){let L=N/t,D=i+L*s;h.x=-S*Math.cos(D),h.y=b,h.z=S*Math.sin(D),p.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),x.push(L+I,1-y),M.push(l++)}u.push(M)}for(let _=0;_<n;_++)for(let M=0;M<t;M++){let y=u[_][M+1],v=u[_][M],b=u[_+1][M],S=u[_+1][M+1];(_!==0||o>0)&&f.push(y,v,S),(_!==n-1||c<Math.PI)&&f.push(v,b,S)}this.setIndex(f),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(g,3)),this.setAttribute("uv",new te(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gr=class r extends Se{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],u=[],h=[],d=new T,f=new T,p=new T;for(let g=0;g<=n;g++){let x=o+g/n*a;for(let _=0;_<=i;_++){let M=_/i*s;f.x=(e+t*Math.cos(x))*Math.cos(M),f.y=(e+t*Math.cos(x))*Math.sin(M),f.z=t*Math.sin(x),l.push(f.x,f.y,f.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(_/i),h.push(g/n)}}for(let g=1;g<=n;g++)for(let x=1;x<=i;x++){let _=(i+1)*g+x-1,M=(i+1)*(g-1)+x-1,y=(i+1)*(g-1)+x,v=(i+1)*g+x;c.push(_,M,v),c.push(M,y,v)}this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var yn=class r extends Se{constructor(e=new cr(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new T,c=new T,l=new Y,u=new T,h=[],d=[],f=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function g(){for(let y=0;y<t;y++)x(y);x(s===!1?t:0),M(),_()}function x(y){u=e.getPointAt(y/t,u);let v=o.normals[y],b=o.binormals[y];for(let S=0;S<=i;S++){let I=S/i*Math.PI*2,N=Math.sin(I),L=-Math.cos(I);c.x=L*v.x+N*b.x,c.y=L*v.y+N*b.y,c.z=L*v.z+N*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function _(){for(let y=1;y<=t;y++)for(let v=1;v<=i;v++){let b=(i+1)*(y-1)+(v-1),S=(i+1)*y+(v-1),I=(i+1)*y+v,N=(i+1)*(y-1)+v;p.push(b,S,N),p.push(S,I,N)}}function M(){for(let y=0;y<=t;y++)for(let v=0;v<=i;v++)l.x=y/t,l.y=v/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Ho[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function _d(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(id(i))i.isRenderTargetTexture?(ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(id(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Ct(r){let e={};for(let t=0;t<r.length;t++){let n=_d(r[t]);for(let i in n)e[i]=n[i]}return e}function id(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}var ce=class extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=us,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ji(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Co(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var ui=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xo=class extends ui{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $c:s=e,a=2*t-n;break;case Zc:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $c:o=e,c=2*n-t;break;case Zc:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),g=p*p,x=g*p,_=-d*x+2*d*g-d*p,M=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*p+1,y=(-1-f)*x+(1.5+f)*g+.5*p,v=f*x-f*g;for(let b=0;b!==a;++b)s[b]=_*o[u+b]+M*o[l+b]+y*o[c+b]+v*o[h+b];return s}},qo=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*h+o[c+d]*u;return s}},Yo=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},$o=class extends ui{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(i-t),g=1-p;for(let x=0;x!==a;++x)s[x]=o[l+x]*g+o[c+x]*p;return s}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let g=o[l+p],x=o[c+p],_=f*d+p*2,M=h[_],y=h[_+1],v=e*d+p*2,b=u[v],S=u[v+1],I=M0(n,t,M,b,i);s[p]=vd(I,g,y,S,x)}return s}};function vd(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function v0(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function M0(r,e,t,n,i){let s=(r-e)/(i-e);for(let o=0;o<8;o++){let a=vd(s,e,t,n,i)-r;if(Math.abs(a)<1e-10)break;let c=v0(s,e,t,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Xt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ji(t,this.TimeBufferType),this.values=ji(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ji(e.times,Array),values:ji(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Co(e.settings)&&(n.settings={inTangents:ji(e.settings.inTangents,Array),outTangents:ji(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $o(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case Lo:t=this.InterpolantFactoryMethodLinear;break;case No:t=this.InterpolantFactoryMethodSmooth;break;case qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return No;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Co(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Co(this.settings)&&(rd(this.settings.inTangents,e),rd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(fe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){fe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){fe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&dm(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){fe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===No,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let g=t[h+p];if(g!==t[d+p]||g!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Co(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function sd(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function rd(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}Xt.prototype.ValueTypeName="";Xt.prototype.TimeBufferType=Float32Array;Xt.prototype.ValueBufferType=Float32Array;Xt.prototype.DefaultInterpolation=Lo;var hi=class extends Xt{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=$s;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends Xt{constructor(e,t,n,i){super(e,t,n,i)}};Zo.prototype.ValueTypeName="color";var jo=class extends Xt{constructor(e,t,n,i){super(e,t,n,i)}};jo.prototype.ValueTypeName="number";var Jo=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)Yn.slerpFlat(s,0,o,l-a,o,l,c);return s}},xr=class extends Xt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends Xt{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=$s;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends Xt{constructor(e,t,n,i){super(e,t,n,i)}};Ko.prototype.ValueTypeName="vector";var Po={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(od(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!od(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function od(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Qo=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Md=new Qo,yr=class{constructor(e){this.manager=e!==void 0?e:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji=new WeakMap,_r=class extends yr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Po.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=Ji.get(o);h===void 0&&(h=[],Ji.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=Fo("img");function c(){u(),t&&t(this);let h=Ji.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Ji.delete(this),s.manager.itemEnd(e)}function l(h){u(),i&&i(h),Po.remove(`image:${e}`);let d=Ji.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Ji.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Po.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ul="\\[\\]\\.:\\/",b0=new RegExp("["+Ul+"]","g"),Ol="[^"+Ul+"]",S0="[^"+Ul.replace("\\.","")+"]",T0=/((?:WC+[\/:])*)/.source.replace("WC",Ol),w0=/(WCOD+)?/.source.replace("WCOD",S0),A0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),E0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),C0=new RegExp("^"+T0+w0+A0+E0+"$"),N0=["material","materials","bones","map"],el=class{constructor(e,t,n){let i=n||Be.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Be=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b0,"")}static parseTrackName(e){let t=C0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);N0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;fe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=el;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QM=new Float32Array(1);var Gl=class Gl{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};Gl.prototype.isMatrix2=!0;var vr=Gl;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var k0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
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
#endif`,$0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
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
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eg=`#ifdef USE_IRIDESCENCE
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
#endif`,tg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ug=`#define PI 3.141592653589793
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
} // validated`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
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
#endif`,Bg=`uniform sampler2D dfgLUT;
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
}`,Vg=`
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e1=`#if defined( USE_MORPHCOLORS )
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
#endif`,t1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n1=`#ifdef USE_MORPHTARGETS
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
#endif`,i1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l1=`#ifdef USE_NORMALMAP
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
#endif`,u1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w1=`float getShadowMask() {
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
}`,A1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,C1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,R1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,F1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k1=`uniform sampler2D t2D;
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform float backgroundBlurriness;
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`#include <common>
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
}`,Y1=`#if DEPTH_PACKING == 3200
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
}`,$1=`#define DISTANCE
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
}`,Z1=`#define DISTANCE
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`uniform float scale;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,tx=`uniform vec3 diffuse;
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define MATCAP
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
}`,rx=`#define MATCAP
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
}`,ox=`#define NORMAL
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
}`,ax=`#define NORMAL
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
}`,cx=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,ux=`#define STANDARD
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
}`,hx=`#define STANDARD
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
}`,dx=`#define TOON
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
}`,fx=`#define TOON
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
}`,px=`uniform float size;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 color;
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
}`,yx=`uniform float rotation;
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
}`,_x=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:k0,alphahash_pars_fragment:G0,alphamap_fragment:H0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:Y0,aomap_pars_fragment:$0,batching_pars_vertex:Z0,batching_vertex:j0,begin_vertex:J0,beginnormal_vertex:K0,bsdfs:Q0,iridescence_fragment:eg,bumpmap_pars_fragment:tg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:sg,clipping_planes_vertex:rg,color_fragment:og,color_pars_fragment:ag,color_pars_vertex:cg,color_vertex:lg,common:ug,defaultnormal_vertex:hg,displacementmap_pars_vertex:dg,displacementmap_vertex:fg,emissivemap_fragment:pg,emissivemap_pars_fragment:mg,colorspace_fragment:gg,colorspace_pars_fragment:xg,envmap_fragment:yg,envmap_common_pars_fragment:_g,envmap_pars_fragment:vg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Ig,envmap_vertex:bg,fog_vertex:Sg,fog_pars_vertex:Tg,fog_fragment:wg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Ng,lights_lambert_pars_fragment:Rg,lights_pars_begin:Pg,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Fg,lights_phong_pars_fragment:Ug,lights_physical_fragment:Og,lights_physical_pars_fragment:Bg,lights_fragment_begin:Vg,lights_fragment_maps:zg,lights_fragment_end:kg,lightprobes_pars_fragment:Gg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Wg,logdepthbuf_pars_vertex:Xg,logdepthbuf_vertex:qg,map_fragment:Yg,map_pars_fragment:$g,map_particle_fragment:Zg,map_particle_pars_fragment:jg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:Kg,morphinstance_vertex:Qg,morphcolor_vertex:e1,morphnormal_vertex:t1,morphtarget_pars_vertex:n1,morphtarget_vertex:i1,normal_fragment_begin:s1,normal_fragment_maps:r1,normal_pars_fragment:o1,normal_pars_vertex:a1,normal_vertex:c1,normalmap_pars_fragment:l1,clearcoat_normal_fragment_begin:u1,clearcoat_normal_fragment_maps:h1,clearcoat_pars_fragment:d1,iridescence_pars_fragment:f1,opaque_fragment:p1,packing:m1,premultiplied_alpha_fragment:g1,project_vertex:x1,dithering_fragment:y1,dithering_pars_fragment:_1,roughnessmap_fragment:v1,roughnessmap_pars_fragment:M1,shadowmap_pars_fragment:b1,shadowmap_pars_vertex:S1,shadowmap_vertex:T1,shadowmask_pars_fragment:w1,skinbase_vertex:A1,skinning_pars_vertex:E1,skinning_vertex:C1,skinnormal_vertex:N1,specularmap_fragment:R1,specularmap_pars_fragment:P1,tonemapping_fragment:I1,tonemapping_pars_fragment:L1,transmission_fragment:D1,transmission_pars_fragment:F1,uv_pars_fragment:U1,uv_pars_vertex:O1,uv_vertex:B1,worldpos_vertex:V1,background_vert:z1,background_frag:k1,backgroundCube_vert:G1,backgroundCube_frag:H1,cube_vert:W1,cube_frag:X1,depth_vert:q1,depth_frag:Y1,distance_vert:$1,distance_frag:Z1,equirect_vert:j1,equirect_frag:J1,linedashed_vert:K1,linedashed_frag:Q1,meshbasic_vert:ex,meshbasic_frag:tx,meshlambert_vert:nx,meshlambert_frag:ix,meshmatcap_vert:sx,meshmatcap_frag:rx,meshnormal_vert:ox,meshnormal_frag:ax,meshphong_vert:cx,meshphong_frag:lx,meshphysical_vert:ux,meshphysical_frag:hx,meshtoon_vert:dx,meshtoon_frag:fx,points_vert:px,points_frag:mx,shadow_vert:gx,shadow_frag:xx,sprite_vert:yx,sprite_frag:_x},K={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},bd={basic:{uniforms:Ct([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Ct([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Ct([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Ct([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Ct([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new pe(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Ct([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Ct([K.points,K.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Ct([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Ct([K.common,K.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Ct([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Ct([K.sprite,K.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:Ct([K.common,K.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:Ct([K.lights,K.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};bd.physical={uniforms:Ct([bd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var vx=new le;vx.set(-1,0,0,0,1,0,0,0,1);var Ow={[ul]:"LINEAR_TONE_MAPPING",[hl]:"REINHARD_TONE_MAPPING",[dl]:"CINEON_TONE_MAPPING",[fl]:"ACES_FILMIC_TONE_MAPPING",[ml]:"AGX_TONE_MAPPING",[gl]:"NEUTRAL_TONE_MAPPING",[pl]:"CUSTOM_TONE_MAPPING"};var Bw=new Float32Array(16),Vw=new Float32Array(9),zw=new Float32Array(4);var kw={[ul]:"Linear",[hl]:"Reinhard",[dl]:"Cineon",[fl]:"ACESFilmic",[ml]:"AgX",[gl]:"Neutral",[pl]:"Custom"};var Gw={[tl]:"SHADOWMAP_TYPE_PCF",[nl]:"SHADOWMAP_TYPE_VSM"};var Hw={[ia]:"ENVMAP_MODE_REFRACTION"};var Ww={[ll]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};var Mx=new le;Mx.set(-1,0,0,0,1,0,0,0,1);var Xw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var Tr=new T;function en(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),c=Math.PI/4;Tr.copy(e),Tr[n]=0,Tr.normalize();let l=.5*o/(o+a),u=1-Tr.angleTo(r)/c;return Math.sign(Tr[t])===1?u*l:a/(o+a)+l+l*(1-u)}var da=class r extends Cn{constructor(e=1,t=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new T,l=new T,u=new T(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new T,x=.5/o;for(let _=0,M=0;_<h.length;_+=3,M+=2)switch(c.fromArray(h,_),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[_+0]=u.x*Math.sign(c.x)+l.x*s,h[_+1]=u.y*Math.sign(c.y)+l.y*s,h[_+2]=u.z*Math.sign(c.z)+l.z*s,d[_+0]=l.x,d[_+1]=l.y,d[_+2]=l.z,Math.floor(_/p)){case 0:g.set(1,0,0),f[M+0]=en(g,l,"z","y",s,n),f[M+1]=1-en(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),f[M+0]=1-en(g,l,"z","y",s,n),f[M+1]=1-en(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),f[M+0]=1-en(g,l,"x","z",s,e),f[M+1]=en(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[M+0]=1-en(g,l,"x","z",s,e),f[M+1]=1-en(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[M+0]=1-en(g,l,"x","y",s,e),f[M+1]=1-en(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),f[M+0]=en(g,l,"x","y",s,e),f[M+1]=1-en(g,l,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var bx=new Cn,Sx=new mr(1,12,8),fs=new Map,Hl=new Map,Tx=new T(0,1,0),Wl=new T,wr={polygonOffset:!0,polygonOffsetUnits:-4};function m(r,e,t,n,i,s,o,a,c=0,l=0,u=0){let h=new H(bx,e);return h.position.set(t,n,i),h.scale.set(s,o,a),h.rotation.set(c,l,u),r.add(h),h}function ue(r,e,t,n,i,s,o,a,c,l=0,u=0,h=0){let d=[s,o,a,c].join("/");fs.has(d)||fs.set(d,new da(s,o,a,1,c));let f=new H(fs.get(d),e);return f.position.set(t,n,i),f.rotation.set(l,u,h),r.add(f),f}function w(r,e,t,n,i,s,o,a,c,l=8){let u="r"+l;fs.has(u)||fs.set(u,new xn(1,1,1,l));let h=new H(fs.get(u),e);return Wl.set(s-t,o-n,a-i),h.position.set((t+s)/2,(n+o)/2,(i+a)/2),h.scale.set(c,Wl.length(),c),h.quaternion.setFromUnitVectors(Tx,Wl.normalize()),r.add(h),h}function Sd(r,e,t,n,i,s,o,a){let c=new H(Sx,e);return c.position.set(t,n,i),c.scale.set(s,o,a),r.add(c),c}function P(r,e=.65,t=.1,n=0){let i=[new pe(r).getHex(),e,t,n].join("/");return Hl.has(i)||Hl.set(i,new ce({color:r,roughness:e,metalness:t,emissive:r,emissiveIntensity:n})),Hl.get(i)}function ie(r,e,t,n=0){let i=document.createElement("canvas");i.width=r,i.height=e,t(i.getContext("2d"));let s=new vt(i);return s.colorSpace=Re,s.anisotropy=8,new ce({map:s,emissiveMap:n?s:null,emissive:16777215,emissiveIntensity:n,roughness:.53})}var Xl=[];function Nn(r,e,t,n){Xl.push({x:r,z:e,w:t/2,d:n/2})}function se(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}var Td=new Map;async function wd(r){let e=["asphalt_02","concrete_floor","concrete_floor_worn_001","corrugated_iron","ballast"],t=[...e,...e.map(n=>n+"-normal"),"concrete_moss","forest_floor","rusty_metal_04"];await Promise.all(t.map(async n=>Td.set(n,await r(n))))}function Rn(r){let e=Td.get(r);if(!e)throw Error("\u672A\u8AAD\u8FBC\u306E\u30C6\u30AF\u30B9\u30C1\u30E3 "+r);return e}function Pn(r,e,t,n,i=""){let s=new ce({color:e,roughness:t,map:Rn(r),roughnessMap:Rn(r),normalMap:Rn(r+"-normal"),normalScale:new Y(n,n)});return s.userData.finish=i,s}function Ni(r,e,t,n,i,s,o,a=0){let c=new Ne(i,s),l=c.attributes.uv;for(let h=0;h<l.count;h++)l.setXY(h,(t+(l.getX(h)-.5)*i)/o,(-n+(l.getY(h)-.5)*s)/o);let u=new H(c,e);return u.rotation.x=-Math.PI/2,u.position.set(t,a,n),r.add(u),u}var tt="#121820",Jn="#f06415",he="#fafbf3",pt='"Yu Mincho", "Hiragino Mincho ProN", "MS Mincho", serif';function W(r,e,t,n,i,s,o=0){r.fillStyle=e,o===0?r.fillRect(t,n,i,s):(r.beginPath(),r.roundRect(t,n,i,s,o),r.fill())}function k(r,e,t,n,i,s=tt,o=700,a='Arial, "BIZ UDGothic", Meiryo, sans-serif'){r.fillStyle=s,r.textAlign="center",r.textBaseline="middle",r.font=o+" "+i+"px "+a,r.fillText(e,t,n)}function de(r,e,t,n,i=0){let s=new _e;return s.position.set(e,t,n),s.rotation.y=i,r.add(s),s}function Ue(r,e,t,n,i,s,o,a=0,c=0,l=0){let u=new H(new Ne(s,o),e);return u.position.set(t,n,i),u.rotation.set(c,a,l,"YXZ"),r.add(u),u}var Ar=P(11120299,.41,.65),pa=P(4803918,.49,.46),ps=P(1646110,.47),Ed=P(14736850,.44,.28);function ma(r,e,t,n,i){let s=i/2;W(r,Jn,t-s,n-s,i,i,.15*i),W(r,he,t-.78*s,n-.78*s,i*.78,i*.78,.06*i),k(r,"JC",t,n-.175*i,i*.26),k(r,e,t,n+.155*i,i*.405)}function Ad(r){let e=ie(1840,572,t=>{W(t,"#f0f4ef",0,0,1840,572);let n="#208238";ma(t,"07",466,149,173),k(t,"\u9AD8 \u5186 \u5BFA",913,129,174),k(t,"\u3053\u3046\u3048\u3093\u3058",915,252,61),k(t,"\u9AD8\u5706\u5BFA",1326,119,44,tt,400),k(t,"\uACE0\uC5D4\uC9C0",1325,179,40,tt,400,'"Malgun Gothic",sans-serif'),t.save(),r||(t.translate(1840,0),t.scale(-1,1)),t.fillStyle=n,t.beginPath(),t.moveTo(0,310),t.lineTo(1717,310),t.lineTo(1835,354),t.lineTo(1717,398),t.lineTo(0,398),t.fill(),t.restore(),W(t,Jn,874,310,92,88),k(t,"K\u014Denji",920,476,102);for(let s of[!1,!0]){let o=r===s,a=s?1477:363;ma(t,o?"08":"06",s?1712:128,477,113),k(t,o?"\u3042\u3055\u304C\u3084":"\u306A\u304B\u306E",a,447,63),k(t,o?"Asagaya":"Nakano",a,521,52)}let i=t.createLinearGradient(0,0,0,572);i.addColorStop(0,"#4c534f58"),i.addColorStop(.08,"#ffffff00"),i.addColorStop(.85,"#ffffff00"),i.addColorStop(1,"#63604d42"),t.fillStyle=i,t.fillRect(0,0,1840,572)},.9);return e.userData.finish="enamel",e}function wx(r){return ie(1536,430,e=>{W(e,he,0,0,1536,430),W(e,tt,0,0,354,430),W(e,Jn,354,0,57,430),k(e,r?"4":"3",176,238,396,he),k(e,"\u4E2D\u592E\u7DDA\uFF08\u5FEB\u901F\uFF09",795,97,85),k(e,"Ch\u016B\u014D Line (Rapid)",796,177,46),ma(e,"07",1376,110,152),W(e,"#acb0b2",452,216,1036,3),k(e,r?"\u7ACB\u5DDD\u30FB\u516B\u738B\u5B50\u30FB\u9AD8\u5C3E \u65B9\u9762":"\u4E2D\u91CE\u30FB\u65B0\u5BBF\u30FB\u6771\u4EAC \u65B9\u9762",964,293,82),k(e,r?"for Tachikawa, Hachi\u014Dji & Takao":"for Nakano, Shinjuku & T\u014Dky\u014D",968,383,49)},.65)}function Ax(r){return ie(1536,428,e=>{W(e,"#12171a",0,0,1536,428),W(e,Jn,4,4,1528,10),k(e,r?"\uFF14   \u4E2D\u592E\u7DDA   \u7ACB\u5DDD\u30FB\u9AD8\u5C3E\u65B9\u9762":"\uFF13   \u4E2D\u592E\u7DDA   \u65B0\u5BBF\u30FB\u6771\u4EAC\u65B9\u9762",412,61,47,he),k(e,"\u6B21\u306E\u96FB\u8ECA  NEXT TRAINS",1211,63,38,he);for(let t of[0,1]){let n=178+152*t,i="#87ff80",s="#ff8c24";W(e,"#050807",12,n-64,1512,141),W(e,"#ff661e",36,n-50,254,111),k(e,"\u5FEB \u901F",163,n+7,88,tt),k(e,r?["17:26","17:32"][t]:["17:25","17:30"][t],485,n+12,115,s),k(e,r?["\u9AD8\u3000\u5C3E","\u9752\u3000\u6885"][t]:"\u6771\u3000\u4EAC",925,n+8,108,s),k(e,"12 \u4E21",1343,n+9,89,i)}for(let t=0;t<1536;t+=6)W(e,"#00000077",t,103,1.8,325);for(let t=104;t<428;t+=6)W(e,"#00000088",0,t,1536,2)},2.1)}function Ex(){return ie(1280,357,r=>{W(r,"#ffda13",0,0,1280,357),W(r,tt,37,37,275,275,24),k(r,"\u2193",174,152,249,"#ffda13"),k(r,"\u51FA\u53E3",563,116,134),k(r,"Exit",562,253,83),W(r,tt,786,38,5,277),k(r,"\u5317\u53E3 \u30FB \u5357\u53E3",1028,124,61),k(r,"North / South",1028,226,52),k(r,"\u6539\u672D\u30FB\u306E\u308A\u304B\u3048",1028,291,38)},.81)}function fa(r,e,t,n,i,s,o=s,{casing:a=pa,y:c=2.42,yaw:l=0,roof:u=4.03}={}){let h=de(r,e,c+i/2,t,l),d=p=>u+.051*Math.abs(e+p*Math.cos(l))-h.position.y;ue(h,a,0,0,0,n,i,.17,.015);for(let p of[-1,1]){let g=p*n*.35,x=d(g);w(h,Ar,g,i/2,0,g,x,0,.017),w(h,pa,g,i/2,0,g,i/2+.074,0,.03),m(h,a,g,x-.046,0,.17,.096,.21),m(h,ps,0,0,p*.087,n-.043,i-.044,.008);let _=p===1?s:o;_.setValues(wr),Ue(h,_,0,0,p*.092,n-.063,i-.062,p===1?0:Math.PI);for(let M of[-1,1])for(let y of[-1,1]){let v=M*(n/2-.016),b=y*(i/2-.016);w(h,Ar,v,b,p*.082,v,b,p*.089,.005)}for(let M=0;M<5;M++)m(h,ps,p*(n/2+.001),M*.021-i*.33,0,.003,.008,.103)}let f=d(n*.35);w(h,ps,n*.35-.032,i/2,0,n*.35-.032,f,0,.008)}function ql(r,e,t,n,i=n){fa(r,0,e,2.32,.767,n,i,{casing:Ed,y:2.38,yaw:Math.PI/2,roof:t})}function Cx(r,e,t){let n=de(r,0,2.78,e);w(n,Ar,0,.24,0,0,1.21,0,.023),w(n,pa,0,0,-.104,0,0,.104,.284,48);for(let i of[-1,1]){w(n,Ed,0,0,i*.092,0,0,i*.123,.27,48);let s=de(n,0,0,i*.124,i>0?0:Math.PI);Ue(s,t,0,0,0,.52,.52);for(let[o,a,c]of[[5.4/12,.152,.011],[24/60,.218,.008],[46/60,.23,.003]]){let l=c<.005?P(15618346):ps;w(s,l,0,0,.008,a*Math.sin(o*2*Math.PI),a*Math.cos(o*2*Math.PI),.008,c)}w(s,ps,0,0,.003,0,0,.024,.018)}}function Nx(r){let e=ie(192,1024,n=>{W(n,he,0,0,192,1024),W(n,Jn,0,0,192,84),ma(n,"07",96,189,153),[..."\u3053\u3046\u3048\u3093\u3058"].forEach((i,s)=>k(n,i,96,358+118*s,112)),W(n,"#43972c",0,901,192,123),k(n,"\u9AD8\u5186\u5BFA",96,941,47,he),k(n,"K\u014Denji",96,992,35,he)},.08),t=ie(400,257,n=>{W(n,he,0,0,400,257),W(n,"#d4060b",8,8,384,156),k(n,"\uFF33\uFF34\uFF2F\uFF30",200,86,85,he),k(n,"\u975E\u5E38\u505C\u6B62\u30DC\u30BF\u30F3",200,197,45),k(n,"EMERGENCY STOP BUTTON",200,237,23)});for(let n=-6;n<=6;n++)if(n!==-2)for(let i of[-1,1]){let s=de(r,.201*i,0,n*8,Math.PI*.5*i);n%3!==0||i<0?(m(s,pa,0,1.745,0,.218,1.141,.032),Ue(s,e,0,1.745,.017,.211,1.127)):(m(s,Ar,0,2.12,.025,.027,1.94,.039),ue(s,P(13848595),0,1.29,.09,.247,.377,.21,.015),m(s,ps,0,1.29,.192,.202,.285,.014),w(s,P(15841826),0,1.31,.195,0,1.31,.219,.084,24),w(s,P(14358807,.25,.13,.27),0,1.31,.219,0,1.31,.253,.054,20),m(s,Ar,0,1.66,.042,.368,.248,.023),Ue(s,t,0,1.66,.055,.36,.231))}}function Cd(r){let e=Ad(!1),t=Ad(!0),n=Ex(),i=ie(512,512,s=>{s.beginPath(),s.arc(256,256,255,0,Math.PI*2),s.fillStyle="#ade8b3",s.fill(),s.translate(256,256);for(let o=0;o<60;o++)W(s,tt,-3,-250,o%5===0?11:5,o%5===0?35:10),s.rotate(Math.PI/30);for(let o=1;o<=12;o++)k(s,String(o),175*Math.sin(o*Math.PI/6),-175*Math.cos(o*Math.PI/6),54);k(s,"TOKYO",0,-100,20)},.47);i.alphaTest=.5;for(let s of[-37.7,-21.7,-5.7,5.7,21.7,37.7])ql(r,s,3.96,t,e);for(let s of[-1,1]){let o=wx(s>0),a=Ax(s>0);for(let c of[-26.4,13.7,45.7])fa(r,s*1.83,c,2.19,.655,o);for(let c of[-9.3,25.9])fa(r,s*1.66,c,2.34,.7,a)}fa(r,0,-19.82,1.78,.54,n);for(let s of[-9.3,25.9])Cx(r,s,i);Nx(r)}var Pe=P(7829099,.63,.42),Er=P(9212304,.37,.69),Cr=P(7379092,.53,.21),tn=P(13224377,.6,.24),Nt=P(11119264,.68,.29),gs=P(6836287,.89,.24),ms=P(2631463,.66,.09),Nd=P(14738397,.53,.02),Rd=P(15138047,.29,.07,6.7),Rx=P(9523242,.81,.18),Yl=2.97;function Px(r,e,t,n){Nn(0,e,.71,.72),ue(r,Nt,0,.047,e,.668,.117,.66,.022),m(r,gs,0,.132,e,.536,.054,.54),ue(r,tn,0,1.92,e,.38,3.61,.38,.017),m(r,Cr,0,1.679,e,.383,1.54,.383),m(r,P(11782853),0,1.684,e,.386,1.346,.386),m(r,Pe,0,.29,e,.399,.27,.397);for(let s of[-1,1]){m(r,Pe,s*.208,.27,e,.026,.234,.384),m(r,Pe,s*.222,.187,e,.074,.058,.29);for(let o of[-1,1]){let a=.226*s,c=.227*o;w(r,Pe,a,.149,e+c,a,.197,e+c,.026,6),w(r,Er,a,.188,e+c,a,.209,e+c,.014,8)}}m(r,t,0,2.565,e,.389,.177,.39),m(r,n,0,2.229,e,.14,.184,.392),m(r,Nt,0,3.385,e,.44,.163,.464),m(r,Pe,0,3.383,e,.56,.044,.56);let i=-.123;for(let s=0;s<2;s++){let o=i+.06*s;w(r,s?Pe:tn,o,.05,e-.222,o,3.37,e-.222,s?.017:.024,10);for(let a of[.46,1.32,2.78])m(r,Er,o,a,e-.219,.066,.025,.07),w(r,Pe,o,a,e-.254,o,a,e-.263,.009,6)}e%16===0&&(ue(r,Nt,0,.83,e-.274,.309,.422,.148,.021),m(r,ms,0,.83,e-.349,.298,.411,.006),ue(r,tn,0,.83,e-.359,.297,.408,.022,.01),m(r,Pe,-.111,.82,e-.383,.023,.125,.026),m(r,Er,0,.926,e-.373,.075,.029,.007))}function Ix(r,e,t,n){for(let i of[-1,1])w(r,Pe,e,3.325,t+i*1.045,e,4.04,t+i*1.045,.013),m(r,Nt,e,3.292,t+i*1.045,.19,.1,.033);m(r,Pe,e,3.291,t,.131,.098,2.717),m(r,Nd,e,3.237,t,.206,.032,2.73);for(let i of[-1,1]){m(r,tn,e+i*.102,3.213,t,.014,.064,2.734,0,0,.32*i);for(let s of[-1,1]){let o=e+s*.045;w(r,n&&s<0?Nd:Rd,o,3.198,t+i*.043,o,3.198,t+i*1.313,.021,10);for(let a of[.029,1.327])m(r,tn,o,3.201,t+i*a,.058,.071,.038)}}}function Lx(r,e,t){for(let n of[-1,1]){let i=.051*n,s=n*2.064;m(r,Nt,s,3.735,e,4.15,.38,.039,0,0,i);for(let o of[3.56,3.91])m(r,tn,s,o,e,4.162,.037,.177,0,0,i);for(let o=0;o<6;o++){let a=.25+.668*o;m(r,Nt,a*n,3.632+a*.051,e,.027,.328,.158,0,0,i)}if(t){for(let o of[-1,1]){let a=e+o*.112;m(r,Pe,n*.248,3.633,e+.044*o,.438,.298,.021);for(let c=0;c<3;c++)for(let l of[3.533,3.722])w(r,Er,n*(.109+c*.124),l,e+.05*o,n*(.109+c*.124),l,e+.083*o,.021,6);e!==-16&&(m(r,Nt,n*.689,3.23,a,1.35,.084,.027,0,0,n*.44),m(r,tn,n*.697,3.206,a,1.36,.016,.084,0,0,n*.44))}m(r,Cr,4.058*n,3.842,e,.18,.275,.2),m(r,Pe,4.148*n,3.844,e,.035,.319,.27);for(let o of[3.768,3.887])w(r,gs,4.149*n,o,e,4.189*n,o,e,.023,6)}}}function Dx(r){let e=se(46863);for(let t of[-1,1]){let n=t*1.307;for(let i of[-1,1])m(r,Pe,n+.181*i,3.321,0,.022,.112,99.98);for(let i=0;i<5;i++)w(r,i===3?gs:ms,n+.064*(i-2),3.315,-50,n+.064*(i-2),3.315,50,.029);for(let i=-138;i<=138;i++)m(r,Nt,n,3.277,i*.36,.385,.022,.036);w(r,tn,t*.741,3.331,-50,t*.741,3.331,50,.051,12),w(r,Pe,t*.603,3.337,-50,t*.603,3.337,50,.032),w(r,ms,t*3.133,3.416,-50,t*3.133,3.416,50,.015,7),w(r,Pe,t*Yl,3.391,-50,t*Yl,3.391,50,.027);for(let i=-48;i<=48;i+=2){m(r,Er,t*.998,3.249,i,1.225,.033,.045);for(let s of[.47,1.565])w(r,Pe,t*s,3.235,i,t*s,3.966,i,.011);w(r,Pe,t*.741,3.331,i-.044,t*.741,3.331,i+.046,.065)}for(let i=-12;i<12;i++){let s=i*4;if(Ix(r,t*Yl,s+2,i===5||i===-5),i%2!==0)continue;let o=.32+e()*.13;for(let a=0;a<2;a++){let c=new Kt([new T(n,3.341,s+.45),new T(n+t*.366,3.45,s+.52),new T(t*2.41,3.69-o,s+.71+a*.09),new T(t*3.139,3.446,s+.7)]);r.add(new H(new yn(c,11,.01+a*.004,5,!1),a?ms:gs))}}}}function Pd(r){let e=ie(512,256,i=>{i.fillStyle="#e0e3dc",i.fillRect(0,0,512,256),i.fillStyle="#b9382a",i.transform(1,0,-.84,1,0,0);for(let s=0;s<740;s+=155)i.fillRect(s,0,73,256)}),t=Pn("corrugated_iron",9606537,1,.72);t.metalness=.24;let n=ie(128,168,i=>{i.fillStyle="#36444a",i.fillRect(0,0,128,168),i.fillStyle="#fff",i.font="bold 31px sans-serif",i.fillText("\u6749  \u4E26",20,43),i.font="bold 72px sans-serif",i.fillText("07",23,130)});for(let i=-48;i<=48;i+=8)if(Lx(r,i,!0),i!==-16)Px(r,i,e,n);else for(let s of[-1,1])m(r,tn,s*1.002,2.167,i,.226,2.829,.25);m(r,Pe,0,4.019,0,.46,.151,100);for(let i of[-1,1]){for(let s of[.28,1.21,2.24,3.27,4.078]){let o=3.907+s*.054;m(r,Pe,s*i,o,0,.064,.144,100),m(r,Nt,s*i,o-.08,0,.138,.024,100)}for(let s=-25;s<25;s++){let o=(s+24)%8===0,a=s*2+1,c=m(r,t,i*2.084,4.131,a,4.199,.053,o?.913:1.995,0,0,.051*i);o&&(c.position.z+=.54),m(r,Nt,i*2.08,4.054,a+1,4.212,.131,.053,0,0,.051*i),o&&m(r,Pe,i*2.08,4.054,a+.08,4.212,.131,.054,0,0,.051*i),m(r,gs,i*4.124,4.087,a,.156,.055,.054)}m(r,Cr,i*4.153,4.061,0,.096,.39,100),m(r,tn,i*4.163,3.878,0,.14,.05,100),m(r,Rx,i*4.111,3.906,0,.018,.012,100);for(let s=-48;s<48;s+=8)for(let o of[-1,1])w(r,Pe,i*(o===1?.38:3.95),3.876,s,i*(o===1?3.95:.38),3.892,s+8,.017)}Dx(r)}function Id(r){let e=new _e;e.position.set(-12.075,0,0),r.add(e);let t=Pn("concrete_floor_worn_001",15000276,.98,.74,"edge");Ni(e,t,0,0,7.45,112,2.94),m(e,Pe,0,-.902,0,7.45,1.791,112);for(let s=-28;s<28;s++){let o=s*2+.99;m(e,s%4===0?Nt:Pe,3.708,-.119,o,.066,.229,1.99),m(e,gs,3.718,-.416,o,.091,.042,1.99),m(e,P(12542504),3.648,.003,o,.075,.007,1.995);for(let a=0;a<6;a++)m(e,ms,3.271,.003,o-.84+a*.329,.009,.005,.286),m(e,tn,3.548,.006,o-.842+a*.329,.137,.008,.048);s%2===0&&m(e,Nt,3.667,-.804,o,.185,1.33,.326)}for(let s of[-.33,-.405,-.504])w(e,ms,3.812,s,-56,3.812,s,56,.033);m(e,Pe,0,3.895,0,7.38,.169,99);let n=ie(768,260,s=>{s.fillStyle="#eff4ed",s.fillRect(0,0,768,260),s.fillStyle="#242729",s.font="bold 92px sans-serif",s.fillText("\u9AD8 \u5186 \u5BFA",208,94),s.fillStyle="#3c9339",s.fillRect(0,115,768,46),s.fillStyle="#ffcc24",s.fillRect(349,115,72,46),s.fillStyle="#292b28",s.font="bold 60px Arial",s.fillText("K\u014Denji",286,226)},.52);for(let s of[-1,1]){m(e,Fx,s*3.04,0,0,.354,.018,112);for(let o of[.634,1.9,3.2])m(e,Nt,s*o,3.755,0,.126,.193,99);m(e,Cr,s*3.65,3.734,0,.134,.418,99)}let i=ie(1088,350,s=>{s.fillStyle="#eee8dc",s.fillRect(0,0,1088,350),s.fillStyle="#323939",s.fillRect(0,0,268,350),s.fillStyle="#f9ca13",s.fillRect(268,0,55,350),s.fillStyle="white",s.font="bold 324px Arial",s.fillText("2",46,291),s.fillStyle="#262823",s.font='bold 98px "Yu Gothic",sans-serif',s.fillText("\u4E2D\u592E\u30FB\u7DCF\u6B66\u7DDA",374,139),s.font='bold 65px "Yu Gothic",sans-serif',s.fillText("\u4E2D\u91CE\u30FB\u65B0\u5BBF\u30FB\u5343\u8449\u65B9\u9762",371,268)},.29);for(let s of[-44,-28,-12,4,12,28,44])ql(e,s,3.83,n);for(let s=-48;s<=48;s+=8){m(e,tn,0,1.814,s,.411,3.625,.411),m(e,Cr,0,1.563,s,.426,1.182,.426),m(e,Nt,0,3.46,s,7.156,.317,.2),m(e,Pe,0,.193,s,.521,.386,.524);for(let o of[-1,1])m(e,Nt,o*.664,3.155,s,1.339,.114,.163,0,0,o*.449);for(let o of[-1,1])m(e,Pe,2.61,3.42,s+o*2,.162,.215,3.4),m(e,Rd,2.61,3.309,s+o*2,.106,.042,3.4);if(s%16!==0){m(e,Pe,1.7,2.74,s,.23,.739,2.24),m(e,i,1.823,2.74,s,2.17,.678,.014,0,Math.PI/2);for(let o of[-1,1])w(e,Pe,1.7,2.98,s+o*.908,1.7,3.906,s+o*.908,.024)}}return e}var Fx=P(13540911);var Mt=P(10066327,.3,.78),$l=P(14539467),ga=P(2369320),xa=P(5129788,.84,.21),Ux=P(15315497,.61,.08),Ox=Math.PI*2;function Bx(r){let e=se(121),t=[14723878,13736475,14328856,15118117,15381300].map(h=>P(h,.5,.08)),n=new xn(.0105,.013,.0055,10),i=P(16236086,.41,.12),s=()=>new Lt(n,i,1e3),o=s(),a=0,c=()=>{o.count=a,o.userData.studs=!0,r.add(o),o=s(),a=0},l=new Fe,u=(h,d)=>{a===o.instanceMatrix.count&&c(),m(r,t[Math.floor(e()*5)],h,.002,d,.298,.01,.298);for(let f=-2;f<=2;f++)for(let p=-2;p<=2;p++)o.setMatrixAt(a++,l.makeTranslation(h+f*.054,.0097,d+p*.054))};for(let h of[-1,1]){for(let d=0;d<360;d++){let f=-53.85+d*.3;u(3.18*h,f),m(r,t[d%4],2.997*h,.002,f,.062,.01,.298),m(r,t[d%4],2.992*h,.009,f,.028,.005,.278)}for(let d=0;d<7;d++){let f=h*(1.047+.295*d);m(r,t[0],f,.002,-11.25,.293,.01,.298);for(let p=-2;p<2;p++)m(r,t[4],f,.009,-11.217+p*.069,.271,.005,.034)}for(let d of[-11.25,-11.55])for(let f of[.15,.45,.75])u(h*f,d);c()}}function Vx(r){let e=se(3978);function t(s){return ie(768,224,o=>{o.fillStyle="#ddd8be",o.fillRect(0,0,768,224),o.fillStyle="#c05018",o.fillRect(7,7,754,210),o.fillStyle="#f1e7d5",o.textAlign="center",o.font='900 87px "Yu Gothic", sans-serif',o.fillText(s,384,111),o.font="bold 54px Arial",o.fillText("Boarding Point",384,183),o.globalCompositeOperation="destination-out";for(let a=0;a<12500;a++)o.fillRect(e()*768,e()*224,e()**4*5,e()*3);for(let a=0;a<140;a++)o.fillRect(e()*768,e()*224,e()*47,e()*2)})}let n=ie(128,128,s=>{s.fillStyle="#fff5da",s.beginPath(),s.moveTo(64,6),s.lineTo(125,67),s.lineTo(91,67),s.lineTo(91,120),s.lineTo(37,120),s.lineTo(37,67),s.lineTo(3,67),s.closePath(),s.fill(),s.globalCompositeOperation="destination-out";for(let o=0;o<2400;o++)s.fillRect(e()*128,e()*128,e()*3,e()*2)}),i=t("\u4E57 \u8ECA \u53E3");for(let s of[i,n])s.transparent=!0,s.depthWrite=!1,s.opacity=.8,s.roughness=.82;for(let s of[-1,1])for(let o=-50;o<=50;o+=5){for(let[a,c,l,u]of[[i,0,.62,.18],[n,-.54,.17,.17],[n,.54,.17,.17]]){let h=new H(new Ne(l,u),a);h.position.set(s*2.766,.002,o+c),h.rotation.set(-Math.PI/2,0,-s*Math.PI/2),r.add(h)}for(let a of[-.74,.74])m(r,$l,s*2.49,.001,o+a,.72,.001,.035),m(r,$l,s*2.05,.001,o+a,.078,.001,.035)}}function zx(r){let e=P(10462371,.45,.38);for(let i=0;i<24;i++){let s=-.157*(i+1),o=-12-.304*(i+.5);m(r,P(7960172),0,s-.097,o,2,.194,.304),m(r,Mt,0,s,o-.125,1.994,.009,.048),m(r,Ux,0,s+.004,o-.08,1.994,.008,.033),m(r,ga,0,s+.003,o-.044,1.994,.006,.031)}let t=ie(512,1024,i=>{i.fillStyle="#827c71",i.fillRect(0,0,512,1024);for(let s=0;s<16;s++)for(let o=0;o<4;o++)i.fillStyle=[6,7].includes(s)?"#ae5421":"#d3cfc1",i.fillRect(o*128+1,s*64+1,126,62)},.25);m(r,t,0,-1.94,-19.5,2,3.8,.25),m(r,xa,0,-.676,-19.274,1.99,.148,.245),m(r,P(15986118,.5,0,3),0,-.761,-19.224,1.8,.075,.125);for(let i=0;i<5;i++)m(r,Mt,0,-3.448+i*.068,-19.299,1.91,.027,.16);for(let i of[-1,1]){m(r,e,i*1,-1.31,-15.82,.1,4.38,7.72);for(let s=0;s<13;s++){let o=-12.25-.596*s;m(r,$l,i*1.052,.501,o,.026,.815,.586),m(r,Mt,i*1.05,.075,o,.05,.15,.596)}for(let s of[.87,1.04])w(r,Mt,i*1.02,s,-11.97,i*1.02,s,-19.69,.044,12);w(r,Mt,i*.852,.91,-11.8,i*.852,-2.95,-19.3,.035,14),w(r,Mt,i*.852,.91,-11.8,i*1.022,.91,-11.996,.035,14);for(let s=0;s<6;s++){let o=-12.03-s*1.52;w(r,Mt,i*1.02,.04,o,i*1.02,1.04,o,.031);let a=.91+(o+11.8)*.5147;w(r,Mt,i*.852,a,o,i*.852,a-.104,o,.018),w(r,Mt,i*.852,a-.104,o,i*.977,a-.104,o,.018)}}m(r,e,0,.49,-19.72,2.12,1,.12),m(r,Mt,0,1,-19.72,2.19,.068,.157),Nn(0,-15.85,2.12,7.95);let n=ie(1024,256,i=>{i.fillStyle="#fbbd00",i.fillRect(0,0,1024,256),i.fillStyle="#181815",i.font='bold 145px "Yu Gothic",sans-serif',i.fillText("\u2193  \u51FA\u53E3",35,155),i.font="bold 45px Arial",i.fillText("Exit",280,215),i.font='bold 62px "Yu Gothic",sans-serif',i.fillText("\u5317\u53E3 \u30FB \u5357\u53E3",545,122),i.font="bold 36px Arial",i.fillText("North & South Gates",559,190)},.38);m(r,ga,0,2.68,-11.79,2.1,.55,.16),m(r,n,0,2.68,-11.701,2.05,.515,.012),m(r,n,0,-1.456,-19.315,1.821,.466,.067);for(let i of[-1,1])w(r,Mt,.72*i,2.9,-11.79,.72*i,4,-11.79,.021)}function kx(r){let e=ie(512,256,t=>{t.fillStyle="#e8e6d9",t.fillRect(0,0,512,256),t.fillStyle="#b42e17",t.fillRect(6,6,500,156),t.fillStyle="white",t.font='bold 100px "Yu Gothic",sans-serif',t.fillText("\u7ACB\u5165\u7981\u6B62",52,124),t.fillStyle="#252525",t.font="bold 49px Arial",t.fillText("NO ENTRY",123,225)});for(let t of[-1,1]){let n=t*53.72;for(let i=-4;i<=4;i++)w(r,Mt,i,0,n,i,1.25,n,.043,12),m(r,xa,i,.04,n,.21,.08,.19);for(let i=0;i<=3;i++)w(r,Mt,-4,.163+i*.36,n,4,.163+i*.36,n,.036,12);for(let i=-31;i<=31;i++)w(r,Mt,i*.125,.14,n,i*.125,1.22,n,.012,6);for(let i of[-2.5,.5,2.5])m(r,e,i,.858,n,.68,.34,.12)}}function Gx(r){let e=se(7530),t=[9724726,11370037,7166002,9929800].map(o=>P(o,.78,0)),n=new at;n.moveTo(-.03,0),n.lineTo(-.011,.012),n.lineTo(.014,.01),n.lineTo(.045,-.001),n.lineTo(0,-.013),n.closePath();let i=new Zn(n);for(let o=0;o<285;o++){let a=(e()<.5?-1:1)*(e()<.75?3.47+e()*.16:.32+e()*2.5),c=new H(i,t[o%4]);c.rotation.set(-1.54,0,e()*Ox),c.position.set(a,.003,e()*105-52),c.scale.setScalar(.32+e()*.95),r.add(c)}let s=ie(320,170,o=>{o.fillStyle="#e2c3a7",o.fillRect(0,0,320,170),o.fillStyle="#484039",o.font="bold 34px sans-serif",o.fillText("\u9AD8\u5186\u5BFA \u2192 180\u5186",26,71),o.font="20px sans-serif",o.fillText("\u5F53\u65E5\u9650\u308A\u6709\u52B9   \u4E0B\u8ECA\u524D\u9014\u7121\u52B9",17,119)});for(let[o,a]of[[.51,6.78],[-1.196,-14.6],[2.81,25.6]])m(r,s,o,.002,a,.086,.046,.001,-Math.PI/2,0,-.57),Sd(r,ga,o+.019,.003,a+.002,.0016,7e-4,.0016)}function Ld(r){let e=Pn("concrete_floor",7633796,.92,.8),t=Pn("concrete_floor",12376319,.68,.6,"floor"),n=Pn("concrete_floor_worn_001",16777215,1.18,.74,"edge");n.color.multiplyScalar(2.35);for(let[i,s,o,a]of[[0,8.5,21,66],[0,8.5,-36.84,34.32],[2.625,3.25,-15.84,7.68],[-2.625,3.25,-15.84,7.68]]){m(r,e,i,-.892,o,s,1.754,a);let c=Math.sign(i);Ni(r,t,i?c*1.985:0,o,i?1.97:5.94,a,3.54)}for(let i of[-1,1]){Ni(r,n,i*3.61,0,1.28,108,2.32);for(let s of[-41.25,-28,-11.97,3.8,18.01,38.4,49])m(r,xa,i*2.01,8e-4,s,1.91,.001,.013);m(r,ga,i*3.58,.001,0,.052,.002,108),m(r,P(12874036),i*4.127,.003,0,.077,.005,108),m(r,Mt,i*4.22,.002,0,.047,.005,108);for(let s=-53;s<54;s++){for(let o of[-.017,.017])m(r,Mt,i*3.58+o,.003,s+.5,.009,.007,.998);for(let o=0;o<16;o++)m(r,xa,i*3.58,.004,s+o/16,.046,.006,.01)}}Bx(r),Vx(r),zx(r),kx(r),Gx(r)}function Dd(){return ie(680,816,r=>{let e=r.createRadialGradient(390,242,43,523,291,810);e.addColorStop(0,"#d95123"),e.addColorStop(.69,"#801a11"),e.addColorStop(1,"#310f10"),r.fillStyle=e,r.fillRect(0,0,680,816);let t=se(321);for(let s=0;s<270;s++){let o=t()*680,a=t()*790,c=1+t()**5*25;W(r,"#ffd3771a",o,a,c,c,c/2)}r.save(),r.translate(431,396),r.rotate(.205);function n(s,o,a,c){let l=r.createLinearGradient(-o*.5,0,o*.5,0);c.forEach((u,h)=>l.addColorStop(h/(c.length-1),u)),r.fillStyle=l,r.beginPath(),r.roundRect(-o/2,s,o,a,13),r.fill()}let i=["#55382c","#f0d5a7","#fff4d7","#ddb571","#c99853","#ffdfa9","#755433"];n(-234,247,479,i),n(-207,274,439,["#100e14","#3c3936","#211e1f","#11101a","#0b0b0d","#2b2825","#111015"]),n(-221,262,27,i),n(202,264,24,i),k(r,"\u73C8 \u7432",0,-89,82,"#eae4d3",900,pt),k(r,"\u6771   \u4EAC   \u7119   \u714E",0,-13,31,"#f3ba65"),k(r,"BLACK",0,60,66,he,900,"Georgia"),k(r,"\u7121  \u7CD6",0,132,44,"#ead39c");for(let s=0;s<430;s++){let o=t()*250-125,a=t()*402-200,c=t()**3*6+.6;W(r,"#00000073",o,a,c,c,c*.5),W(r,"#ffffff92",o+1,a-.5,c*.6,c*.4,c*.2)}r.restore(),Array.from("\u4E00\u606F\u3001\u3064\u3053\u3046\u3002").forEach((s,o)=>k(r,s,108,78+o*88,83,he,700,pt)),W(r,"#110e11",0,698,680,118),k(r,"K\u014CENJI  COFFEE",340,763,62,"#e9d8ba",700,"Georgia")},.063)}function Fd(){return ie(400,410,r=>{W(r,"#f3f5e9",0,0,400,410),W(r,"#226854",10,10,380,390),k(r,"\u30EA\u30B5\u30A4\u30AF\u30EB",200,72,58,he);for(let e=0;e<3;e++){r.save(),r.translate(200,205),r.rotate(2.094395*e),r.translate(0,-57),r.fillStyle=he,r.beginPath();for(let[t,n]of[[-62,-14],[25,-14],[25,-34],[64,0],[25,34],[25,14],[-80,14]])r.lineTo(t,n);r.fill(),r.restore()}k(r,"\u98F2\u6599\u5BB9\u5668\u5C02\u7528",200,349,48,he)},.058)}var Nr=P(14868952,.37,.25),bt=P(11712695,.28,.7),vn=P(5593432,.45,.56),Rt=P(2040868,.4,.18),Bd=P(1214373,.32,.28),Zl=P(16750614,.28,.12,.34),Jl=P(14875134,.5,.08,1.42),Hx=new ce({color:10339271,transparent:!0,depthWrite:!1,opacity:.079,roughness:.081,metalness:.26}),Ud=[["\u5929\u7136\u6C34","ALPS","#daebfb","#077597",11787245],["\u7DD1\u8336","\u82E5 \u8449","#6cb122","#f8ffdc",11641134],["\u6FC3\u3044\u8336","\u6DF1 \u3080 \u3057","#165e32","#f3de79",10390301],["SODA","POP","#0849c4","#f2f7ff",10347007],["BLACK","\u73C8 \u7432","#14171c","#dca865",1775121],["LATTE","MILK","#ded9bb","#3b2117",12549432],["\u6797\u6A8E","\u9752 \u68EE","#da2b16","#ffffff",16750869],["LEMON","SQUASH","#f4d929","#186346",16767033],["\u73C8\u7432","\u5FAE \u7CD6","#a8511d","#ffdb7c",3219731],["Cola","CLASSIC","#be071e","#ffeee7",2757905],["SWEAT","SPORT","#79d5de","#0949a7",11721951],["\u7D05\u8336","\u5348\u5F8C\u306E\u65C5","#f5cda9","#932718",14187299]];function Wx(){let r=ie(2048,1536,e=>{Ud.forEach(([t,n,i,s],o)=>{if(e.save(),e.translate(o%4*512,Math.floor(o/4)*512),W(e,i,0,0,512,512),W(e,s,0,14,512,8),W(e,s,0,473,512,21),k(e,n,256,81,42,s),e.save(),e.translate(256,239),e.rotate(-.14),/^[^A-Z]/.test(t))for(let l=0;l<t.length;l++)k(e,t[l],0,(l-(t.length-1)*.5)*91,101,s,700,pt);else e.scale(1,1.87),k(e,t,0,0,284/t.length,s,900);e.restore(),W(e,s,175,401,162,47,6),k(e,o===4||o===8?"185 g":"500 ml",256,426,35,i);for(let l=0;l<21;l++)W(e,s,12+l*4,97,1+l%4,233);let c=e.createLinearGradient(86,0,421,0);for(let[l,u]of[[0,.6],[.22,0],[.27,.25],[.55,0],[.61,.43],[.74,0],[1,.62]])c.addColorStop(l,"rgba(255,255,255,"+u+")");e.fillStyle=c,e.fillRect(0,0,512,512),e.restore()})},.42);return r.roughness=.28,Ud.map(([,,,,e],t)=>{let n=new xn(.032,.032,.11,12,1,!0,-Math.PI),i=n.getAttribute("uv");for(let s=0;s<i.count;s++)i.setXY(s,(t%4+.004+i.getX(s)*.992)/4,(2-Math.floor(t/4)+.004+i.getY(s)*.992)/3);return{bottle:n,print:r,liquid:P(e,.145,.21,.45),can:t===4||t===8}})}function Xx(){let r=[!1,!0].map(s=>ie(1550,51,o=>{W(o,s?"#bd1e16":"#1177ce",0,0,1550,51);for(let a=0;a<12;a++){let c=(a+.5)*1550/12;W(o,he,c-53,15,106,34,5),k(o,s?"\u3042\u3063\u305F\u304B\uFF5E\u3044":"\u3064\u3081\u305F\uFF5E\u3044",c,8,13,he),k(o,["\xA5 140","\xA5 160","\xA5 150","\xA5 130"][a%4],c,33,30,tt,900)}},.48)),e=ie(288,381,s=>{W(s,tt,0,0,288,381),W(s,"#93dfcd",18,21,252,89,6),k(s,"\u3054\u5229\u7528\u3067\u304D\u307E\u3059",144,52,29),k(s,"\xA5 0",222,86,28),W(s,"#27a4d2",26,133,236,159,30),k(s,"IC",144,196,92,he),k(s,"\u30BF\u30C3\u30C1\u3057\u3066\u304F\u3060\u3055\u3044",144,264,21,he),k(s,"\u4EA4\u901A\u7CFB\u96FB\u5B50\u30DE\u30CD\u30FC",144,335,23,he)},.64),t=ie(731,105,s=>{W(s,"#f3faf7",0,0,731,105),k(s,"aqua+",158,45,91,"#00a3bc",900),k(s,"\u99C5\u3067\u3001\u3072\u3068\u3044\u304D\u3002",492,51,35,"#045672"),W(s,"#0885b0",652,0,79,105),k(s,"24h",690,59,31,he)},.78),n=ie(850,300,s=>{let o=s.createLinearGradient(0,0,830,300);o.addColorStop(0,"#01558d"),o.addColorStop(1,"#73c9db"),s.fillStyle=o,s.fillRect(0,0,850,300);let a=se(51);for(let c=0;c<70;c++){let l=a()*850,u=a()*300,h=a()**3*28+3;W(s,"#ffffff20",l-h,u-h,h*2,h*2,h),W(s,"#ffffff50",l-h*.58,u-h*.46,h*.37,h*.32,h)}k(s,"\u6C34\u306E\u3075\u308B\u3055\u3068\u3078\u3002",318,112,70,he,600,pt),k(s,"\u4FE1 \u5DDE \u306E \u5929 \u7136 \u6C34",315,225,36,he),s.translate(734,141),s.rotate(.25),W(s,"#a1deff",-51,-92,102,219,24),W(s,he,-26,-117,52,29,6),W(s,"#f4fcff",-52,-42,104,122,3),k(s,"\u5929\u7136\u6C34",0,15,30,"#116887")}),i=ie(412,400,s=>{W(s,he,0,0,412,400),W(s,"#156287",0,0,412,61),k(s,"\u81EA\u52D5\u8CA9\u58F2\u6A5F  \u7BA1\u7406\u756A\u53F7",207,32,35,he),k(s,"T K \u2013 0 8 3 4",206,113,53),k(s,"\u5546\u54C1\u304C\u51FA\u306A\u3044\u5834\u5408\u30FB\u304A\u3064\u308A\u306E\u4E0D\u8DB3",206,181,23),k(s,"\u91D1\u984D\u3068\u5546\u54C1\u540D\u3092\u304A\u77E5\u3089\u305B\u304F\u3060\u3055\u3044",206,221,23),W(s,"#fbe53a",16,260,380,66),k(s,"\u99C5\u4FC2\u54E1\u306B\u304A\u7533\u3057\u51FA\u304F\u3060\u3055\u3044",206,296,28),k(s,"\u98F2\u6599\u30B5\u30FC\u30D3\u30B9\u30BB\u30F3\u30BF\u30FC",206,362,31)});return{prices:r,ic:e,logo:t,advert:n,info:i,stock:Wx()}}function qx(r,e,t){m(r,Jl,0,1.36,.241,1.113,.88,.03),m(r,Jl,0,1.737,.345,1.105,.015,.155);for(let n=0;n<3;n++){let i=.953+n*.268,s=n===0&&t,o=s?P(16728078,.27,.12,1.75):P(3717375,.25,.1,1.8);m(r,Nr,0,i-.026,.349,1.109,.065,.193),Ue(r,e.prices[+s],0,i-.012,.447,1.1,.036),m(r,vn,0,i-.047,.445,1.102,.025,.012);for(let a=0;a<12;a++){let c=(a-5.5)*1.1/12,l=s?[4,8,5][a%3]:(a+n*3+(t?1:0))%12,{bottle:u,print:h,liquid:d,can:f}=e.stock[l],p=new H(u,h);p.position.set(c,i+.079,.367),p.rotation.y=.085*Math.sin(31*a+n),r.add(p),w(r,f?bt:d,c,i+.006,.367,c,i+.025,.367,.031,12),w(r,f?bt:d,c,i+.133,.367,c,i+(f?.14:.168),.367,.031,12),f||(w(r,d,c,i+.167,.367,c,i+.18,.367,.023),w(r,l===1?Bd:Nr,c,i+.18,.367,c,i+.201,.367,.015)),w(r,bt,c,i-.047,.449,c,i-.047,.463,.011,10).scale.x*=2.42,w(r,o,c,i-.047,.463,c,i-.047,.466,.008,10).scale.x*=2.41}}m(r,Hx,0,1.319,.433,1.105,.847,.002);for(let n of[-1,1])m(r,Nr,.585*n,1.374,.359,.061,.973,.187),m(r,bt,.553*n,1.374,.445,.009,.964,.01)}function jl(r,e,t,n,i){Nn(.28*n,t,.928,1.237);let s=de(r,.28*n,0,t,n*Math.PI*.5),o=i?Bd:Nr;ue(s,o,0,.973,-.05,1.224,1.804,.643,.031),ue(s,o,0,.481,.336,1.225,.819,.219,.019),m(s,vn,0,.892,.35,1.198,.009,.194),ue(s,Nr,0,1.793,.356,1.224,.139,.207,.013),Ue(s,e.logo,0,1.794,.46,.895,.124);for(let a of[-1,1]){m(s,vn,0,.057,a*.284,1.225,.077,.136),m(s,Rt,a*.606,.975,.255,.009,1.762,.024),w(s,bt,.505*a,.027,.36,.505*a,.127,.36,.021),m(s,Rt,.49*a,.014,.1,.105,.027,.72),Ue(s,e.logo,.613*a,1.498,-.049,.58,.092,a*Math.PI*.5),Ue(s,e.info,.614*a,.609,.088,.18,.173,a*Math.PI*.5);for(let c=0;c<9;c++)m(s,vn,a*.6125,.153+c*.019,-.068,.002,.008,.357);for(let c=0;c<2;c++)m(s,bt,.614*a,.353+c*.994,.255,.017,.115,.037)}qx(s,e,i),ue(s,bt,.352,.68,.455,.415,.356,.031,.013),ue(s,Rt,.266,.69,.495,.182,.261,.076,.019),Ue(s,e.ic,.266,.692,.534,.155,.211),w(s,bt,.464,.762,.461,.464,.762,.502,.06,16),m(s,Rt,.464,.761,.505,.009,.067,.007),w(s,Zl,.465,.619,.479,.465,.619,.509,.029,12),ue(s,Zl,.487,.617,.516,.084,.021,.025,.007,0,0,-.34),m(s,Rt,.339,.45,.459,.222,.061,.039),m(s,Zl,.339,.451,.482,.175,.006,.008),ue(s,bt,.353,.303,.455,.197,.129,.028,.009),m(s,Rt,.353,.302,.474,.175,.106,.009),m(s,bt,.353,.325,.481,.163,.052,.009,-.18),w(s,vn,.553,.424,.438,.553,.424,.462,.016),m(s,Rt,.553,.424,.463,.004,.019,.006),ue(s,bt,-.223,.392,.461,.689,.223,.043,.016),ue(s,Rt,-.223,.392,.482,.641,.192,.026,.009),m(s,vn,-.223,.421,.497,.612,.121,.014,-.11),m(s,bt,-.223,.337,.495,.619,.014,.036),m(s,Jl,-.223,.472,.507,.556,.006,.006),Ue(s,e.advert,-.219,.687,.447,.653,.227);for(let a=0;a<6;a++)m(s,vn,-.079,.128+a*.019,.447,.918,.006,.004);for(let a=0;a<12;a++)m(s,o,-.546+a*.083,.167,.45,.008,.122,.005);m(s,vn,0,.94,-.376,1.135,1.652,.014),m(s,o,0,.94,-.384,1.106,1.634,.016);for(let a=0;a<10;a++)m(s,vn,0,.233+a*.02,-.394,.68,.009,.005);w(s,Rt,-.5,.049,-.411,-.5,.45,-.39,.019),w(s,Rt,-.5,.049,-.411,.59,.033,-.415,.019)}function Od(r,e,t){Nn(.258*t,e,.577,.655);let n=de(r,.258*t,0,e,t*Math.PI/2);ue(n,vn,0,.552,0,.65,1.043,.554,.028),ue(n,Rt,0,.58,.275,.605,.968,.023,.011),m(n,vn,0,.376,.298,.567,.512,.018),m(n,Rt,0,.041,0,.629,.082,.486),m(n,bt,0,.651,.313,.58,.015,.012);let i=ie(620,107,s=>{W(s,he,0,0,620,107),W(s,"#0684b2",0,0,310,34),W(s,"#19824c",310,0,310,34),k(s,"CANS / BOTTLES",156,18,25,he),k(s,"PET BOTTLES",465,18,25,he),k(s,"\u3042\u304D\u30AB\u30F3\u30FB\u3073\u3093",156,75,34),k(s,"\u30DA\u30C3\u30C8\u30DC\u30C8\u30EB",465,75,34)});Ue(n,i,0,.744,.288,.57,.098),Ue(n,Fd(),-.326,.711,.03,.241,.248,-Math.PI*.5);for(let s of[-.326,.326]){m(n,Rt,s,.153,0,.004,.006,.496),m(n,Rt,s,.99,0,.004,.007,.496);for(let o=-1;o<=1;o++)m(n,Rt,s,.231+o*.022,0,.004,.007,.28)}for(let s of[-1,1])w(n,bt,.141*s,.909,.285,.141*s,.909,.306,.099,24),w(n,P(461066),.141*s,.909,.305,.141*s,.909,.312,.081,24),w(n,bt,.256*s,.598,.307,.256*s,.598,.316,.011)}function Vd(r){let e=Xx();jl(r,e,4.55,1,!1),Ue(r,Dd(),.24,1.43,5.166,.568,.681),jl(r,e,3.21,1,!0),jl(r,e,-28.36,-1,!1),Od(r,5.57,1),Od(r,-29.38,-1);let t=new H(e.stock[9].bottle,e.stock[9].print);t.rotation.set(.17,.4,1.58),t.position.set(.501,.029,5.17),t.scale.set(.89,.72,.92),r.add(t),w(r,bt,.464,.029,5.187,.539,.029,5.154,.026,12)}function ya(r){let e=se(207),t=r.createLinearGradient(0,40,792,0);for(let n=0;n<=31;n++)t.addColorStop(n/31,n%7===0?"#ffffff1b":"#2818050c");r.fillStyle=t,r.fillRect(0,0,800,1100);for(let n=0;n<7e3;n++)W(r,n%3===0?"#ffffff35":"#301a1018",e()*790,e()*1100,e()*2+1,1)}function zd(r,e,t,n,i,s){Array.from(e).forEach((o,a)=>k(r,o,t,n+a*i*1.12,i,s,700,pt))}function Yx(){return ie(800,1100,r=>{let e="#172f54";W(r,he,0,0,800,1100),W(r,e,0,0,800,94),k(r,"\u9996\u90FD\u570F  \u9244\u9053\u8DEF\u7DDA\u56F3",238,49,44,he),k(r,"Tokyo Railway Network",615,48,26,he);let t=[[Jn,0,380,420,380,492,452,642,452,687,407,687,256],["#f8bf04",0,394,412,394,484,466,760,466,800,426],["#569ecb",555,100,555,194,662,301,662,716,780,834,780,931],["#57a347",368,370,368,602,461,695,648,695,648,306,539,197,442,197,368,271,368,370],["#e34842",800,250,734,250,585,399,505,399,473,367,301,367,280,388,280,597],["#19549d",0,725,155,725,326,554,504,554,615,443,615,223,727,111],["#be5199",0,809,138,809,301,646,457,646,740,363,800,363],["#8856b3",260,922,260,867,557,570,675,570,769,664,800,664],["#066961",162,94,162,155,700,693,700,926],["#ec8121",0,288,260,288,443,105],["#66ac96",0,553,211,553,531,233,800,233],["#9e493b",112,96,112,505,0,617],["#ddba83",56,925,220,761,493,761,619,887,800,887],["#2486a5",0,199,268,199,382,313,610,313,800,123]];for(let[i,...s]of t){r.beginPath(),r.moveTo(s[0],s[1]);for(let o=2;o<s.length;o+=2)r.lineTo(s[o],s[o+1]);r.strokeStyle=i,r.lineWidth=8,r.stroke();for(let o=2;o<s.length;o+=2){let a=s[o-2],c=s[o-1],l=s[o]-a,u=s[o+1]-c,h=Math.ceil(Math.hypot(l,u)/50);for(let d=0;d<h;d++){let f=a+l*d/h,p=c+u*d/h;W(r,tt,f-6,p-6,12,12,5),W(r,he,f-4,p-4,8,8,4)}}}let n=[["\u65B0\u5BBF",368,393],["\u6E0B\u8C37",395,642],["\u4E2D\u91CE",268,379],["\u5409\u7965\u5BFA",84,378],["\u79CB\u8449\u539F",665,451],["\u6771\u4EAC",662,576],["\u6C60\u888B",404,236],["\u4E0A\u91CE",650,288],["\u54C1\u5DDD",611,697],["\u539F\u5BBF",367,569],["\u6A2A\u6D5C",292,826],["\u5927\u5D0E",497,696],["\u98EF\u7530\u6A4B",541,397],["\u5927\u585A",474,195],["\u963F\u4F50\u30B1\u8C37",144,381]];for(let[i,s,o]of n)W(r,he,s-37,o-16,74,30,3),k(r,i,s,o,18);W(r,"#d1212c",158,302,118,49,9),k(r,"\u9AD8\u5186\u5BFA",217,326,31,he),W(r,"#d1212c",211,339,12,45),W(r,e,0,935,800,165),k(r,"\u4E2D\u592E\u7DDA  \u5FEB\u901F",173,991,36,he),k(r,"\u306E\u308A\u304B\u3048\u6848\u5185    Transfer Guide",536,989,28,he),k(r,"\u4E2D\u592E\u30FB\u7DCF\u6B66\u7DDA\uFF08\u5404\u99C5\u505C\u8ECA\uFF09\u306F\uFF11\u30FB\uFF12\u756A\u7DDA\u3067\u3059",387,1052,24,he),ya(r)},.16)}function $x(){return ie(800,1100,r=>{let e="#113462",t="#eb4417";W(r,"#f9e9ce",0,0,800,1100);for(let n of[87,226,350,462,591,735]){let i=230+70*Math.sin(n*2);W(r,e,n-6,0,12,i),W(r,tt,n-48,i-137,96,279),W(r,t,n-61,i-116,122,234,53);for(let s=-8;s<=8;s++)W(r,"#712a224c",n-51,i+s*13,102,3);zd(r,"\u9AD8\u5186\u5BFA",n,i-52,45,"#ffebc5")}k(r,"TOKYO  KOENJI  AWA-ODORI",400,442,38,e),k(r,"\u6771\u4EAC \u9AD8\u5186\u5BFA",400,565,121,e,700,pt),k(r,"\u963F\u6CE2\u304A\u3069\u308A",400,731,141,t,700,pt),W(r,e,0,843,800,257),k(r,"8.29 \u571F  \u2012  30 \u65E5",400,931,85,he),k(r,"\u5348\u5F8C\uFF15\u6642\u304B\u3089\uFF18\u6642\u3000\u9AD8\u5186\u5BFA\u99C5\u5468\u8FBA",400,1028,34,he),ya(r)},.11)}async function kd(){let r=new _r().setPath("./station/"),[e,t]=await Promise.all([r.loadAsync("train.webp"),r.loadAsync("ramen.webp")]),n=ie(800,1100,s=>{W(s,"#f9f4e9",0,0,800,1100),s.drawImage(e,0,0,800,544),k(s,"\u65C5\u306F\u3001\u3064\u3065\u304F\u3002",342,102,74,he,600,pt),k(s,"\u3042\u306E\u9803\u306E\u3001\u3042\u306E\u5217\u8ECA\u3002",351,655,62,"#142444",700,pt),k(s,"\u5199\u771F\u3067\u3081\u3050\u308B   0 \u7CFB\u65B0\u5E79\u7DDA\u306E\u8A18\u61B6",339,754,38,"#112243"),W(s,Jn,67,804,665,4),k(s,"\u9244\u9053\u5199\u771F\u5C55",200,880,48),k(s,"\u4E2D\u592E\u30AE\u30E3\u30E9\u30EA\u30FC  \u4F01\u753B\u5C55\u793A\u5BA4",563,875,26),k(s,"10:00\u201318:00   \u6708\u66DC\u4F11\u9928   \u5165\u5834\u7121\u6599",396,956,34),k(s,"R A I L W A Y   P H O T O   E X H I B I T I O N",396,1040,26,"#1c5889"),ya(s)},.14),i=ie(800,1100,s=>{W(s,"#241c1b",0,0,800,1100),s.drawImage(t,-237,229,1333,751);let o=s.createLinearGradient(0,90,0,1e3);o.addColorStop(.14,"#241c1b"),o.addColorStop(.36,"#241c1b00"),o.addColorStop(.77,"#241c1b00"),o.addColorStop(.98,"#241c1b"),s.fillStyle=o,s.fillRect(0,90,800,910),k(s,"\u6700\u5F8C\u306E\u4E00\u6EF4\u307E\u3067\u3002",402,153,88,he,700,pt),W(s,"#c32815",639,323,98,435),zd(s,"\u65E8\u8F9B\u5473\u564C",687,425,64,he),k(s,"\u9EBA\u51E6\u3000\u6749\u306E\u5BB6",329,924,78,he,700,pt),k(s,"\u9AD8\u5186\u5BFA\u99C5\u5357\u53E3\u3088\u308A\u5F92\u6B69\uFF11\u5206",311,1028,34,he),k(s,"\u5E74\u4E2D\u7121\u4F11",670,1028,30,"#ffc756"),ya(s)},.13);return[n,i,$x(),Yx()]}function Te(){return new Promise(r=>setTimeout(r,0))}var Dt=P(10001562,.34,.72),In=P(5725017,.55,.53),Zx=P(12105385,.52,.31),_a=P(2631976,.6,.12),jx=P(12875570,.34,.055),qd=P(13864771,.35,.05),Gd=P(13544825,.4,.055);function Hd(r,e,t,n){r.position.x===0&&Nn(0,e,.55,1.997);let i=de(r,0,0,e,Math.PI/2);m(i,In,0,1.434,0,1.978,1.462,.125),ue(i,Dt,0,2.167,0,2.023,.063,.192,.011),m(i,In,0,.688,0,1.976,.039,.156);for(let s of[-1,1]){let o=.941*s;m(i,Dt,o,1.076,0,.069,2.152,.16),m(i,In,o,.023,0,.139,.045,.505),m(i,Dt,o,.108,0,.084,.143,.197);for(let c of[-1,1])w(i,Dt,o,.045,.19*c,o,.063,.19*c,.019,6);let a=de(i,0,1.436,.067*s,s===1?0:Math.PI);m(a,_a,0,0,0,1.814,1.395,.024),m(a,Zx,0,0,.012,1.793,1.366,.018),m(a,Dt,0,0,.032,.024,1.371,.023),m(a,Dt,0,-.661,.027,1.82,.033,.031),m(a,Dt,0,.661,.027,1.82,.033,.031);for(let c of[-1,1]){let l=(n+(s>0?0:2)+(c<0?0:1))%t.length,u=c*.449;Ue(a,t[l],u,.006,.024,.856,1.205,0,0,.003*s*c);for(let h of[-1,1])w(a,Dt,u+h*.375,.578,.024,u+h*.375,.578,.03,.009,6);m(a,In,u,.636,.043,.121,.018,.011)}}}function Jx(){let r=[[.337,.537],[.37,.552],[.427,.547],[.447,.514],[.451,.447],[.422,.244],[.43,.171],[.469,.13],[.525,.128],[.613,.105],[.729,.068],[.783,.052],[.799,.031],[.793,.008],[.77,.002],[.686,.024],[.568,.065],[.46,.082],[.411,.106],[.384,.179],[.39,.373],[.407,.478],[.387,.504],[.328,.508]],e=[-1,-.962,-.82,-.5,0,.5,.82,.962,1],t=[],n=[],i=[];for(let o=0;o<r.length;o++){let[a,c]=r[o],l=Math.min(1,Math.max(0,(a-.43)/.13));for(let u=0;u<e.length;u++){let h=e[u],d=h**2,f=(l*.057+(1-l)*.029)*d,p=Math.abs(h)===1?-.012:0,g=.239-.022*l-.015*(Math.max(.75,a)-.75)/.05;if(t.push(g*h,a+(f+p)*(1-l)-.028*d**4*l,c+(f+p)*l-.019*d**3*(1-l)),n.push(h*.5+.5,o/r.length),u===0)continue;let x=o*e.length+u-1,_=(o+1)%r.length*e.length+u-1;i.push(x,x+1,_,_,x+1,_+1)}}for(let o of[0,e.length-1]){let a=t.length/3,c=[];for(let l=0;l<r.length;l++){let u=(l*e.length+o)*3;t.push(t[u],t[u+1],t[u+2]),n.push(t[u+2],t[u+1]),c.push(new Y(t[u+1],t[u+2]))}for(let[l,u,h]of jt.triangulateShape(c,[]))o===0?i.push(a+l,a+h,a+u):i.push(a+l,a+u,a+h)}let s=new Se;return s.setAttribute("position",new te(t,3)),s.setAttribute("uv",new te(n,2)),s.setIndex(i),s.computeVertexNormals(),s}function Wd(r,e,t,n,i){let s=t*.53;r.position.x===0&&Nn(0,e,1.28,s+.11);let o=de(r,0,0,e,Math.PI/2);for(let a of[s*.382,-s*.382]){ue(o,In,a,.052,0,.104,.098,.955,.024);for(let c of[-1,1])m(o,_a,a,.016,c*.425,.126,.031,.169),w(o,Dt,a,.086,c*.421,a,.112,c*.421,.015,6),m(o,In,a,.211,c*.232,.069,.322,.126,-.225*c);m(o,In,a,.302,0,.067,.072,.988)}for(let a of[-1,1]){let c=de(o,0,0,a*.041,a<0?Math.PI:0);m(c,In,0,.34,.266,s+.047,.079,.193),m(c,Dt,0,.342,.373,s+.038,.019,.025);for(let l=0;l<t;l++){let u=(l-(t-1)*.5)*.53,h=new H(n,l===0||l===t-1?i:(l+a)%2?jx:qd);h.position.set(u,0,0),c.add(h),m(c,In,u,.386,.245,.285,.044,.199);for(let d of[-1,1])w(c,Dt,u+.135*d,.68,.056,u+.135*d,.68,.108,.009)}for(let l=0;l<=t;l++){if(l!==0&&l!==t&&l%2===1)continue;let u=(l-t*.5)*.53;m(c,In,u,.403,.271,.039,.124,.138),w(c,Dt,u,.401,.24,u,.608,.129,.019),w(c,Dt,u,.421,.309,u,.614,.405,.019),ue(c,_a,u,.618,.266,.05,.045,.355,.02)}}}function Kx(r){let e=ie(480,680,t=>{W(t,"#cec7b3",0,0,480,680),k(t,"\u4E2D \u592E \u65E5 \u5831",242,64,73,tt,700,pt),W(t,tt,18,119,444,3),k(t,"\u5915\u520A   \u6587\u5316\u30FB\u82B8\u80FD      \u6771\u4EAC\u7248",239,148,23),W(t,tt,18,172,444,6),W(t,"#75838a",32,195,197,133),W(t,"#333837",32,275,197,53);let n=se(275);for(let i=0;i<32;i++){let s=n()*80;W(t,i%2?"#323736":"#656560",33+i*6,289-s,8,s)}Array.from("\u5546\u5E97\u8857\u306B\u590F\u306E\u8DB3\u97F3").forEach((i,s)=>k(t,i,398,234+s*53,51,tt,700,pt));for(let i=24;i<338;i+=20)for(let s=i<230?356:204;s<645;s+=15)n()>.1&&W(t,"#504a40",i,s,12,n()*6+4)});m(r,P(11509118),.374,.449,-3.97,.22,.012,.165,0,.17,.142),Ue(r,e,.374,.458,-3.97,.165,.22,Math.PI/2+.17,-Math.PI/2-.142)}function Xd(r,e,t,n){let i=de(r,e,.016,t,n);i.rotation.z=.216;let s=P(2437713,.71,0),o=P(6838342,.48,.12);w(i,Dt,0,0,0,0,.761,0,.006),w(i,_a,0,-.012,0,0,.038,0,.008);for(let c=0;c<9;c++){let l=c*2*Math.PI/9,u=.034*Math.cos(l),h=.034*Math.sin(l);w(i,s,u*.17,.077,h*.17,u*.84,.626,h*.84,.014,6),w(i,s,u*.84,.626,h*.84,u,.718+Math.cos(l*7)*.013,h,.017,6)}w(i,o,0,.59,0,0,.617,0,.047);let a=new Kt([new T(0,.744,0),new T(0,.84,0),new T(.012,.871,0),new T(.057,.88,0),new T(.081,.863,0),new T(.081,.834,0)]);i.add(new H(new yn(a,16,.012,8,!1),o))}async function Yd(r,e){let t=await kd();await Te();let n=de(r,0,0,0);n.name="\u9AD8\u5186\u5BFA\u30FB\u99C5\u8A2D\u5099",Cd(n),await Te(),Vd(n),await Te();let i=Jx();for(let o of[-44,-20,-4,28,44])Wd(e,o,6,i,Gd);for(let[o,a]of[-35,-28,-11,5,12,20,35].entries())Hd(e,a,t,o%4);for(let o of[-43.84,-34.8,-4,20.33,35.7,45.6])Wd(n,o,5,i,o<0?Gd:qd);Kx(n),Xd(n,.394,7.917,-.3),Xd(n,-.171,-2.483,-Math.PI/2),[-38.12,-21.67,-6.56,1.52,12.68,27.4,42.41].forEach((o,a)=>Hd(n,o,t,(a*3+2)%4))}function mt(r,e,t,n,i,s="#202528"){r.font="bold "+t+'px Arial, "Yu Gothic", Meiryo, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillStyle=s,r.fillText(e,n,i)}function va(r,e,t,n){let i=se(n),s=r.createLinearGradient(0,0,0,t);s.addColorStop(0,"rgba(48,34,16,0.38)"),s.addColorStop(.04,"rgba(70,57,19,.04)"),s.addColorStop(.64,"rgba(70,57,19,0)"),s.addColorStop(.94,"rgba(50,36,19,.12)"),s.addColorStop(1,"rgba(36,27,21,.45)"),r.fillStyle=s,r.fillRect(0,0,e,t);for(let o=0;o<280;o++){let a=i()*e,c=.5+i()**3*12,l=r.createLinearGradient(0,0,0,t*(.06+i()**2));l.addColorStop(0,"rgba(76,46,21,"+(.02+i()**2*.17)+")"),l.addColorStop(1,"rgba(120,65,28,0)"),r.fillStyle=l,r.fillRect(a,0,c,t)}for(let o=0;o<8e3;o++)r.fillStyle=o%4?"#26170e22":"#dad5bd24",r.fillRect(i()*e,t*(1-i()**2),i()*1.8,i()*2);for(let o=0;o<80;o++){let a=i()*e,c=t*(1-i()**3);r.strokeStyle=o%3?"#150e0c29":"#faf4da65",r.lineWidth=i()*2,r.beginPath(),r.moveTo(a,c),r.lineTo(a+(i()-.5)*150,c+(i()-.5)*30),r.stroke()}}function $d(){let r=ie(768,576,a=>{a.fillStyle="rgba(97,159,152,.105)",a.fillRect(0,0,768,576),a.fillStyle="#b7c7c6ce";for(let c of[102,115,128])for(let l=0;l<768;l+=16)a.beginPath(),a.arc(l+8,c,c===115?3:1.5,0,2*Math.PI),a.fill();mt(a,"TEMPERED   JIS   R3206    \u25CF    12",8,104,556,"#9daba9cf"),va(a,768,576,56)});r.transparent=!0,r.depthWrite=!1,r.side=ke,r.forceSinglePass=!0,r.roughness=.17,r.metalness=.24;let e=ie(1536,1344,a=>{for(let c=0;c<21;c++){let l=c%3*512,u=Math.floor(c/3)*192;a.save(),a.translate(l,u),a.fillStyle="#332e29",a.fillRect(0,0,512,192),a.fillStyle="#f6f5ed",a.fillRect(4,4,504,184),a.fillStyle="#e6580a",a.fillRect(4,4,504,12),mt(a,String(3+Math.floor(c/4)),132,78,92),mt(a,"\u53F7\u8ECA",46,191,103),mt(a,String(c%4+1),124,329,96),mt(a,"\u756A\u30C9\u30A2",39,432,106),mt(a,"Car No.",24,184,153),mt(a,"Door",24,420,153),a.fillStyle="#585955",a.fillRect(255,29,2,142),a.restore()}}),t=ie(768,200,a=>{a.fillStyle="#eee9db",a.fillRect(0,0,768,200),a.fillStyle="#fac500",a.fillRect(3,3,762,72),a.fillStyle="#1f2426",a.beginPath(),a.moveTo(94,14),a.lineTo(177,159),a.lineTo(11,159),a.fill(),mt(a,"!",100,94,112,"#ffce24"),mt(a,"\u30DB\u30FC\u30E0\u30C9\u30A2\u306B\u3054\u6CE8\u610F\u304F\u3060\u3055\u3044",41,470,41),mt(a,"\u30C9\u30A2\u304B\u3089\u96E2\u308C\u3066\u304A\u5F85\u3061\u304F\u3060\u3055\u3044",34,469,113),mt(a,"Please stand clear of the platform doors.",24,466,166),va(a,768,200,82)}),n=ie(384,432,a=>{a.fillStyle="#c22518",a.fillRect(0,0,384,432),a.fillStyle="#fffefa",a.fillRect(7,7,370,321),a.fillStyle="#1c1c1a",a.fillRect(82,104,33,149),a.fillRect(116,143,42,77),a.fillRect(153,147,116,24);for(let c=0;c<4;c++)a.fillRect(118+c*20,170,15,49-c*3);a.strokeStyle="#d12317",a.lineWidth=24,a.beginPath(),a.arc(192,168,132,0,Math.PI*2),a.moveTo(92,75),a.lineTo(280,264),a.stroke(),mt(a,"\u3055\u308F\u3089\u306A\u3044\u3067",49,192,367,"#fffcf5"),mt(a,"Keep hands clear",24,192,409,"#fffcf5")}),i=[24,573,4612].map(a=>{let c=ie(320,640,l=>{l.fillStyle="#dbdcd5",l.fillRect(0,0,320,640),l.fillStyle="#ec600d",l.fillRect(0,62,320,52),l.fillStyle="#d34009",l.fillRect(0,119,320,9),l.fillStyle="#232426",l.fillRect(19,510,65,31),mt(l,"\u88FD\u9020\u756A\u53F7",8,52,518,"#bdbdb1"),mt(l,"FD-21-"+(7e3+a),8,52,530,"#bdbdb1");for(let u=0;u<10;u++)l.fillStyle="#a3a29a",l.fillRect(168,481+u*9,120,5),l.fillStyle="#35342e",l.fillRect(170,482+u*9,116,2);va(l,320,640,a)});return c.roughness=.5,c.metalness=.18,c}),s=ie(320,304,a=>{a.fillStyle="#b61a12",a.fillRect(0,0,320,304),mt(a,"\u975E \u5E38 \u958B \u653E",40,160,43,"#fffaec"),mt(a,"EMERGENCY",24,160,272,"#fffaec")}),o=ie(768,384,a=>{let c=se(48792);a.fillStyle="#c5c8c4",a.fillRect(0,0,768,384);for(let l=0;l<5400;l++)a.fillStyle=l%3?"#eae5d831":"#3830292a",a.fillRect(c()*900-132,c()*384,15+c()*117,.65);va(a,768,384,17);for(let l of[33,735])for(let u of[35,349])a.fillStyle="#3d3c37",a.beginPath(),a.arc(l,u,10,0,Math.PI*2),a.fill(),a.fillStyle="#bab9b2",a.beginPath(),a.arc(l,u,8.4,0,Math.PI*2),a.fill(),a.fillStyle="#342e27",a.fillRect(l-6,u-1.5,12,3),a.fillRect(l-1.5,u-6,3,12)});return o.metalness=.73,o.roughness=.35,o.bumpMap=o.map,o.bumpScale=35e-5,{glass:r,boards:e,notice:t,red:n,panels:i,stop:s,brushed:o}}function Yt(r,e,t,n,i,s,o,a,c=3,l=7){let u=new Ne(s,o);if(a!==void 0){let d=u.attributes.uv;for(let f=0;f<d.count;f++){let p=(a%c+.003+d.getX(f)*.994)/c,g=(l-1-Math.floor(a/c)+.006+d.getY(f)*.988)/l;d.setXY(f,p,g)}}let h=new H(u,e);return h.position.set(t,n,i),r.add(h),h}var Ln=P(13028294,.32,.69),Qx=P(14277846,.21,.77),pi=P(9013633,.56,.56),$t=P(2106146,.75),Rr=P(3422262,.81),Ma=P(15162896,.48),Jd=P(16430624,.47),Pr=P(14080209,.47,.18),Zd=P(10616246,.18,.15,1.4);function ey(r,e,t){let n=e*.55;Yt(r,t.glass,n,.614,0,1.048,.815);for(let[i,s]of[[.171,.104],[1.05,.126]])ue(r,Ln,n,i,0,1.089,s,.069,.008),m(r,$t,n,i>.5?.984:.226,.003,1.08,.014,.043),m(r,Qx,n,i+s/2-.006,.035,1.076,.008,.004);m(r,Rr,e*.009,.618,0,.017,.966,.054),m(r,$t,e*.065,.604,0,.017,.762,.037),m(r,Ln,e*.041,.611,0,.049,.819,.061),m(r,Jd,e*.04,.611,.031,.036,.81,.003),m(r,$t,e*1.079,.601,0,.025,.8,.069),m(r,Ma,n,1.038,.0356,1.054,.049,.003),m(r,Ma,n,.154,.035,1.048,.011,.003);for(let i of[0,1])for(let s of[-1,1])m(r,Pr,e*(.124+i*.033),1.038+s*.01,.038,.01,.03,.002,0,0,e*s*.78);e===1&&Yt(r,t.red,.906,.775,.004,.106,.12)}function ty(r,e,t,n){let i=e*1.39;m(r,Rr,i,.026,0,.61,.05,.348),m(r,pi,i,.089,0,.555,.095,.29),ue(r,Pr,i,.646,0,.58,1.111,.307,.02),m(r,$t,i,.654,.151,.534,1.064,.012),Yt(r,n.panels[(t+e+3)%3],i,.654,.159,.527,1.056),ue(r,pi,i,1.209,0,.574,.038,.307,.009),ue(r,Ln,i,1.229,0,.582,.033,.315,.013),Yt(r,n.brushed,i,1.246,0,.555,.287).rotation.x=-Math.PI/2,e>0&&t%4!==0?Yt(r,n.notice,i,1.247,.008,.312,.081).rotation.x=-Math.PI/2:(m(r,$t,i,1.248,.044,.202,.004,.049),m(r,Rr,i,1.251,.044,.177,.003,.029),m(r,Zd,i,1.253,.044,.118,.002,.013)),m(r,Rr,e*1.096,.657,0,.017,1.067,.217),m(r,$t,e*1.112,1.061,.073,.034,.244,.085),m(r,Jd,e*1.12,.615,.146,.012,1.013,.016);for(let s of[-1,1]){for(let o of[.166,1.142]){let a=i+.229*s;w(r,pi,a,o,.159,a,o,.164,.009,6),m(r,$t,a,o,.1645,.009,.0026,.001,0,0,s*.69)}w(r,Ln,i+s*.172,.046,.156,i+s*.172,.062,.156,.018,6)}w(r,pi,i,.866,.159,i,.866,.174,.021,10),m(r,$t,i,.866,.175,.006,.022,.002),m(r,$t,i,1.196,.155,.243,.026,.012),m(r,Zd,i,1.196,.162,.149,.012,.005),e===1?(Yt(r,n.boards,i,1.047,.162,.313,.118,t),t%4===0?(Yt(r,n.stop,i,.656,.162,.192,.184),w(r,$t,i,.656,.163,i,.656,.187,.054,12),w(r,ny,i,.656,.187,i,.656,.219,.042,12),m(r,Ln,i,.745,.213,.206,.008,.104)):Yt(r,n.notice,i,.693,.161,.359,.094)):Yt(r,n.red,i,1.046,.161,.091,.102)}var ny=P(12526356,.45);function iy(r,e,t){if(m(r,$t,2.5,1.186,0,1.646,.045,.242),ue(r,Ln,2.5,1.213,0,1.636,.05,.258,.012),ue(r,Pr,2.5,1.061,0,1.637,.242,.217,.014),m(r,Ma,2.5,1.037,.109,1.63,.086,.004),m(r,Ma,2.5,.972,.109,1.63,.015,.004),m(r,pi,2.5,.925,0,1.64,.037,.151),m(r,pi,2.5,.105,0,1.64,.133,.182),m(r,Pr,2.5,.195,0,1.64,.083,.2),e%4===3){m(r,Rr,2.5,.566,0,1.641,.69,.158);for(let n of[-1,1]){let i=2.5+n*.407;ue(r,Pr,i,.57,.054,.808,.667,.093,.01);for(let s of[.34,.81])w(r,Ln,i+n*.39,s-.045,.113,i+n*.39,s+.045,.113,.014,8);m(r,$t,i-n*.317,.622,.104,.069,.108,.01),m(r,Ln,i-n*.317,.617,.115,.024,.077,.012)}Yt(r,t.notice,2.5,1.058,.117,.434,.113)}else for(let n=-5;n<=5;n++)m(r,Ln,2.5+n*.14,.57,-.003,n?.025:.049,.69,.052)}function Kd(r){let e=$d();for(let t of[1,-1])for(let n=0;n<=20;n++){let i=new _e;i.rotation.y=-t*Math.PI/2,i.position.set(t*3.9,0,(n-10)*5*t),r.add(i);for(let s of[-1,1])ey(i,s,e),ty(i,s,n,e);n<20?iy(i,n,e):jd(i,1),n===0&&jd(i,-1)}}function jd(r,e){for(let t=0;t<12;t++){let n=e*(1.77+t*.164);w(r,pi,n,.159,0,n,1.121,0,.013)}for(let t of[2.68,3.65])m(r,pi,e*t,.566,0,.077,1.132,.077),m(r,$t,e*t,.022,0,.161,.044,.193);for(let t of[.159,1.121])w(r,Ln,e*1.68,t,0,e*3.72,t,0,.034)}var xs=P(6314834,.92,.015),ba=P(7226155,.83,.31),_s=P(3155233,.75,.25),tf=P(13157816,.22,.86),Kn=P(6510409,.49,.53),Sa=P(2170653,.83,.05),ys=P(8486769,.73,.32),Qd=P(13144629,.61,.17);function sy(){let r=Rn("ballast");return new ce({map:r,normalMap:Rn("ballast-normal"),normalScale:new Y(1.23,1.23),roughness:.92,aoMap:r,aoMapIntensity:.82})}function ef(r,e,t,n,i,s,o,a){let c=se(a),l=new Ne(i,s,9,Math.ceil(s*1.6)),{position:u,uv:h}=l.attributes;for(let f=0;f<h.count;f++){let p=u.getX(f),g=u.getY(f),x=Math.min(0,i/2-.68-Math.abs(p));u.setZ(f,x*.3+(c()-.5)*.04),h.setXY(f,(t+p)/3,(g-n)/3)}l.computeVertexNormals();let d=new H(l,e);d.rotation.x=-Math.PI/2,d.position.set(t,o,n),r.add(d)}function ry(r,e){for(let n of[-1,1]){let i=e+n*.5675;m(r,Kn,i,-1.109,0,.069,.018,360),m(r,tf,i,-1.099,0,.063,.004,360),m(r,ba,i,-1.131,0,.064,.026,360),m(r,ba,i,-1.194,0,.018,.104,360),m(r,_s,i,-1.247,0,.095,.019,360),m(r,ba,i,-1.258,0,.144,.016,360);for(let s=-5;s<=5;s++){let o=12.5*s+4.5;m(r,Kn,i,-1.194,o,.047,.079,.67);for(let a=-2;a<=2;a++)w(r,_s,i-.036,-1.19,o+a*.128,i+.036,-1.19,o+a*.128,.019,6)}}}function oy(r,e){let t=[xs,P(7169623,.91,.04),P(5525575,.95,.02)],n=se(43299);for(let i=-288;i<288;i++){let s=(i+.5)*.625;if(m(r,t[Math.floor(n()*3)],e,-1.365,s,2.08,.16,.246,0,(n()-.5)*.019),!(Math.abs(s)>61))for(let o of[-1,1]){let a=e+o*.5675;m(r,_s,a,-1.274,s,.325,.024,.187);for(let c of[-1,1]){let l=a+c*.112;m(r,Kn,l-.025*c,-1.236,s,.093,.023,.097,0,0,-.29*c),w(r,ba,l,-1.244,s,l,-1.207,s,.024,6)}}}}function ay(r,e){let t=se(52642),n=[7103062,4801090,8946042],i=new pr,s=i.attributes.position;for(let o of n){let a=i.clone(),c=[],l=[];for(let u=0;u<1050;u++){let h=e+(t()-.5)*2.86,d=(t()-.5)*112;if(Math.abs(d-Math.round(d/.625)*.625)>.21&&Math.abs(h-e)<1.06)continue;let f=t()*6.283,p=.017+t()*.037,g=.02+t()*.042,x=.014+t()*.035,_=(t()-.5)*.025,M=-1.372+t()*.022;for(let y=0;y<s.count;y++){let v=p*s.getX(y)+_*s.getY(y),b=g*s.getZ(y);c.push(h+v*Math.cos(f)-b*Math.sin(f),M+x*s.getY(y),d+b*Math.cos(f)+v*Math.sin(f)),l.push(v,b)}}a.setAttribute("position",new te(c,3)),a.setAttribute("uv",new te(l,2)),a.deleteAttribute("normal"),a.computeVertexNormals(),r.add(new H(a,P(o,.91,.025)))}}function cy(r,e){let t=7.58*e;m(r,xs,t,-1.382,0,.391,.32,360),m(r,ys,t,-1.202,0,.397,.042,360);for(let n of[-.13,-.04,.037])w(r,Sa,t+n,-1.142,-180,t+n,-1.142,180,.04,7);for(let n=-25;n<=25;n++){let i=n*2.5;if(m(r,Kn,t,-1.092,i,.354,.016,.038),m(r,_s,t,-1.179,i+.05,.391,.009,.018),n%3===0){let s=7.166*e;m(r,xs,s,-1.267,i,.314,.216,.516),m(r,ys,s,-1.11,i,.274,.164,.429),m(r,Kn,s,-1.028,i,.309,.031,.459),m(r,Qd,s,-1.009,i,.144,.009,.257);for(let o of[-1,1])w(r,Sa,s,-1.113,i+o*.191,t,-1.133,i+o*.854,.022)}}for(let n=-3;n<=3;n++){let i=5.99*e,s=n*15+2;m(r,_s,i,-1.242,s,.51,.082,.451),m(r,Qd,i,-1.189,s,.483,.049,.414),m(r,ys,i,-1.161,s,.202,.012,.158);for(let o of[-1,1])w(r,Sa,i+.123*o,-1.24,s,i+.267*o,-1.296,s+.416,.018)}}function nf(r){let e=sy();for(let t of[-1,1]){let n=5.99*t;m(r,xs,6.285*t,-1.965,0,4.13,.57,360),ef(r,e,6.285*t,0,4.13,360,-1.351,t+142),m(r,xs,0,-1.965,t*117,8.44,.57,126),ef(r,e,0,t*117,8.44,126,-1.36,839+t),m(r,xs,0,-1.297,t*117.36,1.45,.34,125.23);for(let i of[-1,1]){m(r,ys,i*1.08,-1.267,t*117.36,.44,.29,125.23);for(let s=0;s<3;s++)w(r,Sa,i*(1.01+.106*s),-1.095,t*54.72,i*(1.01+.106*s),-1.095,t*179.98,.05)}for(let i=0;i<79;i++){let s=t*(55.58+i*1.58);if(m(r,ys,0,-1.096,s,1.385,.077,1.549),i%8===1&&(m(r,Kn,1.125,-1.03,s,.511,.046,.078),m(r,Kn,-1.125,-1.03,s,.511,.046,.078)),i%19===2){m(r,Kn,-2.81,-1.177,s,1.341,.499,.91),m(r,ys,-2.81,-.38,s,1.168,1.143,.735),m(r,Kn,-2.81,.229,s,1.26,.086,.847),m(r,_s,-2.81,-.38,s+t*.37,.018,1.048,.021);for(let o of[-.047,.047])m(r,tf,-2.81+o,-.417,s+t*.385,.021,.137,.051)}}ry(r,n),oy(r,n),ay(r,n),cy(r,t)}}var vs=P(9013889,.65,.36),Mn=P(5854541,.72,.44),mi=P(8750718,.42,.64),Ql=P(8749431,.84,.05),Kl=P(3156003,.46,.53),sf=P(2237473,.82,.14),Ir=P(13289646,.29,.04),ly=P(8078640,.88,.25),Ri=P(2039839,.72,.29);function uy(r,e,t){for(let n of[5.62,6.21])if(m(r,Mn,0,n,e,16.12,.106,.292),!!t)for(let i of[-1,1])m(r,vs,0,n,e+i*.132,16.12,.135,.034);for(let n=0;n<26;n++){let i=(n-12.5)*.61;m(r,mi,i,5.916,e,.058,.847,.22,0,0,n%2?.802:-.802),n%2===0&&m(r,vs,i-.305,5.916,e,.069,.602,.252)}for(let n of[-1,1]){let i=8.03*n;w(r,Ql,i,-1.55,e,i,6.82,e,.147,12),m(r,Ql,i,-1.17,e,.438,.613,.484),m(r,Mn,i,5.924,e,.408,.723,.459),w(r,Mn,i,4.32,e,6.87*n,5.62,e,.054);for(let s of[5.15,6.52])w(r,mi,i,s,e,i,s+.062,e,.17,12);m(r,vs,7.341*n,6.562,e,1.624,.108,.098),w(r,mi,i,5.914,e,6.651*n,6.562,e,.021);for(let s of[6.723,7.58]){let o=s*n;if(w(r,Ir,o,6.6,e,o,6.843,e,.046),t)for(let a of[6.664,6.75,6.8])w(r,Ir,o,a,e,o,a+.033,e,.089,9)}if(t){m(r,ly,i,-.845,e,.342,.07,.344);for(let s of[-.62,1.82,3.45,4.31])w(r,Mn,i,s,e,i,s+.052,e,.166,12);w(r,Ri,i-n*.164,-.86,e,i-n*.164,4.312,e,.026);for(let s=0;s<15;s++){let o=.853+s*.303,a=i+(s%2?.284:-.284);w(r,Mn,i,o,e,a,o,e,.014),w(r,Mn,a,o-.026,e,a,o+.031,e,.022)}m(r,Ri,i-n*.151,.198,e,.067,.831,.319),m(r,vs,i-n*.206,.205,e,.094,.807,.284),m(r,mi,i-n*.228,.607,e,.183,.034,.376)}}}function hy(r,e,t,n,i){let s=8.03*t;if(w(r,mi,e,5.028,n,e,5.631,n,.028),w(r,Ir,e,5.152,n,e,5.484,n,.054),i)for(let o=0;o<5;o++){let a=5.172+o*.065;w(r,Ir,e,a,n,e,a+.026,n,.105,10)}if(w(r,mi,s,4.42,n,e+t*.385,4.13,n,.038),w(r,mi,s,3.3,n,e+t*.785,4.2,n,.027),w(r,Mn,e+t*.422,4.139,n,e,4,n,.023),m(r,Mn,e,4.021,n,.074,.049,.116),i)for(let o=0;o<4;o++){let a=.244+o*.073;w(r,Ir,s-t*a,4.42-a*.171,n,s-t*(a+.04),4.42-(a+.04)*.171,n,.089)}}function dy(r,e,t,n,i){w(r,Kl,e,4,i,t,4,i+30,.012,6);let s=o=>4*o*(1-o);for(let o=0;o<6;o++){let a=o/6,c=(o+1)/6,l=e+(t-e)*a,u=e+(t-e)*c,h=5.04-.53*s(a),d=5.04-.53*s(c),f=i+o*5,p=f+5;w(r,Kl,l,h,f,u,d,p,.018,6),o&&w(r,Kl,l,4,f,l,h,f,.008,4);for(let x of[6.723,7.58])w(r,sf,n*x,6.85-.417*s(a),f,n*x,6.85-.417*s(c),p,.023,6);let g=8.178*n;w(r,sf,g,3.473-.369*s(a),f,g,3.473-.369*s(c),p,.019,6)}}var Ms=[[4.086,-57,1,2,4],[-4.086,57,-1,0,3],[7.901,75,-1,0,12],[-7.901,-75,1,0,10],[4.086,-142,1,0,9],[-4.086,142,-1,0,7]];function fy(r,e,t){let[n,i,s,o]=Ms[t],a=new _e;r.add(a),a.position.set(n,0,i),a.rotation.y=s>0?0:Math.PI;let c=[P(16720913,.2,.08,10),P(16755735,.2,.08,8),P(3142307,.2,.08,6)],l=P(1383453,.17,.36);m(a,Ql,0,-1.147,0,.528,.672,.537),w(a,vs,0,-.992,0,0,2.702,0,.084,12),w(a,Ri,-.09,-1.24,0,-.09,2.417,0,.025);for(let u of[-.62,.521,1.42,2.491])w(a,Mn,0,u,0,0,u+.065,0,.143);for(let u of[-1,1]){m(a,mi,.204*u,.751,-.297,.052,3.339,.053);for(let h of[.362,1.937])w(a,Mn,0,h,0,.204*u,h,-.297,.026)}for(let u=0;u<12;u++){let h=-.756+u*.279;w(a,Mn,-.204,h,-.297,.204,h,-.297,.017)}ue(a,Ri,0,2.235,.239,.566,1.256,.361,.18);for(let u=0;u<3;u++){let h=1.878+u*.356;w(a,vs,0,h,.405,0,h,.452,.161,20),w(a,Ri,0,h,.446,0,h,.478,.146,20),w(a,u===o?c[u]:l,0,h,.469,0,h,.487,.109,20);for(let d=-3;d<=3;d++){let f=d*.368;m(a,Ri,Math.sin(f)*.161,h+Math.cos(f)*.156,.569,.064,.013,.28,0,0,-f)}}m(a,Ri,0,1.416,.101,.309,.251,.053),Yt(a,e,0,1.416,.129,.303,.247,t,Ms.length,1)}function rf(r){Kd(r),nf(r);for(let t=-6;t<=6;t++){let n=30*t,i=Math.abs(n)<80;uy(r,n,i);for(let s of[-1,1]){let o=t%2?.152:-.152,a=5.99*s+o;hy(r,a,s,n,i),t<6&&dy(r,a,a-2*o,s,n)}}let e=ie(192*Ms.length,156,t=>{t.fillStyle="#21231f",t.fillRect(0,0,192*Ms.length,156),t.fillStyle="#e5e3d3",t.font="bold 112px Arial",t.textAlign="center",Ms.forEach((n,i)=>t.fillText(String(n[4]),96+192*i,120))});Ms.forEach((t,n)=>fy(r,e,n))}var bs=["#c6b9a8","#b0afa7","#927965","#d6d1c7","#814f42","#bdbdb2","#8c9592","#d2bf9f"];function Lr(r,e){let t=document.createElement("canvas");return t.width=r,t.height=e,t.getContext("2d")}function Qn(r,e=!0){let t=new vt(r.canvas);return e&&(t.colorSpace=Re),t.anisotropy=4,t}function xe(r,e,t,n,i,s){r.fillStyle=e,r.fillRect(t,n,i,s)}function py(r,e,t){let n=[13,32,9,64,9,16,32,8][t],i=[6,24,6,64,6,16,32,7][t];xe(r,bs[t],0,0,256,256);for(let o=0;o<256;o+=i){xe(r,"#2422224b",0,o,256,1),xe(r,"#ffffff35",0,o+1,256,1);for(let a=t===4&&o%12?-n/2:0;a<256;a+=n)xe(r,"#21191b3f",a,o,1,i),r.globalAlpha=e()*.052,xe(r,e()<.52?"black":"white",a+1,o,n-1,i),r.globalAlpha=1}let s=r.createLinearGradient(0,0,0,256);s.addColorStop(0,"#140f0c8f"),s.addColorStop(.19,"#120f0c09"),s.addColorStop(.76,"#180d0b00"),s.addColorStop(1,"#25130031"),xe(r,s,0,0,256,256);for(let o=0;o<45;o++){let a=e()*256,c=e()**3*102,l=r.createLinearGradient(a,0,a,c);l.addColorStop(0,"#27201542"),l.addColorStop(1,"#261b1300"),xe(r,l,a,0,e()*12+1,c)}}function my(r,e,t,n,i,s){if(s===7)return;let o=s===6,a=i===1||i===3||i===6,c=o?84:a?1:39,l=o?60:a?37:42,u=256-2*c,h=o?62:a?145:i===4?132:184,d=i===2||i===4?"#705646":"#969996",f=o||!a?2:3,p=(u-6)/f,g=!o&&n()<.14,x=Math.floor(n()*7),_=r.createLinearGradient(0,l,0,l+h);_.addColorStop(0,"#39474e"),_.addColorStop(.42,g?"#af8966":"#6a7b7e"),_.addColorStop(.46,g?"#907651":"#5a6769"),_.addColorStop(1,g?"#66513b":"#232b2f"),xe(r,"#33251c36",c-1,l+h+2,u+2,10),xe(r,"#322820",c-1,l-1,u+2,h+4),xe(r,d,c+1,l+1,u-2,h),xe(r,"#161919",c+2,l+2,u-4,h-4);for(let M=0;M<f;M++){let y=c+5+p*M,v=p-4;if(xe(r,_,y,l+4,v,h-9),xe(e,"#ff3474",y,l+4,v,h-9),g&&xe(t,"#b37239",y,l+4,v,h-9),x<4&&!o){let b=(x===0?n()*.75:.9)*(h-9);if(xe(r,g?"#ebd9b67d":"#b7b3ac78",y,l+4,v,b),a)for(let S=0;S<b;S+=3)xe(r,"#181b184d",y,l+4+S,v,.85);else for(let S=0;S<v;S+=5)xe(r,n()<.42?"#151c1942":"#eee8e22e",y+S,l+4,n()*4,b)}for(let b=0;b<v;b+=14){let S=(.14+n()*.28)*(h-9);xe(r,"#16212444",y+b,l+h-5-S,Math.min(14,v-b),S)}g&&a&&xe(t,"#fff5de",y+4,l+17,v-8,3),xe(r,d,y-4,l+3,3,h-6),xe(r,"#d4d2c6",y-3,l+3,1,h-6),xe(r,"#1118176c",y,l+3,2,h-7)}if(!o&&i!==3){let M=l+h*(a?.22:.63);xe(r,"#1b1c1d",c,M,u,4),xe(r,d,c,M,u,2.7)}if(s===5&&!a){xe(r,"#665f58",c+3,l+3,u-6,h-6);for(let M=4;M<h-3;M+=5)xe(r,"#c3b9a8",c+3,l+M,u-6,3);xe(e,"#ffae32",c+3,l+3,u-6,h-6),xe(t,"#000000",c+3,l+3,u-6,h-6)}xe(r,"#1016166e",c+3,l+2,u-6,6),xe(r,"#cecfc7",c-2,l+h-1,u+4,2);for(let M of[c,c+u-4]){let y=r.createLinearGradient(0,l+h+3,0,256);y.addColorStop(0,"#291f1588"),y.addColorStop(1,"#291f1500"),xe(r,y,M,l+h+3,4,256-l-h)}}function gy(r,e){return Array.from({length:r*e},(t,n)=>{let i=new Ne,s=i.attributes.uv;for(let o=0;o<4;o++)s.setXY(o,(n%r+.006+.988*s.getX(o))/r,1-(Math.floor(n/r)+.006+.988*(1-s.getY(o)))/e);return i})}function eu(r,e,t){let n=gy(e,t);return(i,s,o,a,c,l,u,h=0)=>{let d=new H(n[s],r);d.scale.set(l,u,1),d.position.set(o,a,c),d.rotation.y=h,i.add(d)}}function xy(r){let e=Lr(2048,2048),t=Lr(1024,1024),n=Lr(1024,1024);xe(t,"#ffdf08",0,0,1024,1024),xe(n,"#000000",0,0,1024,1024),t.scale(.5,.5),n.scale(.5,.5);for(let s=0;s<bs.length;s++)for(let o=0;o<8;o++){for(let a of[e,t,n])a.save(),a.translate(o*256,s*256),a.beginPath(),a.rect(0,0,256,256),a.clip();py(e,r,s),my(e,t,n,r,s,o);for(let a of[e,t,n])a.restore()}let i=Qn(t,!1);return eu(new ce({map:Qn(e),roughnessMap:i,metalnessMap:i,metalness:1,emissive:16777215,emissiveMap:Qn(n),emissiveIntensity:.86}),8,8)}var of=[["\u4E2D\u592E\u30BC\u30DF","\u53D7\u9A13\u3068\u9032\u5B66\u306E\u500B\u5225\u6307\u5C0E","\u9AD8\u5186\u5BFA\u6821","#00589d","#ffffff"],["\u304A\u90E8\u5C4B\u63A2\u3057","\u9AD8 \u5186 \u5BFA \u4E0D \u52D5 \u7523","\u8CC3 \u8CB8","#087768","#fbf6d9"],["\u5BCC\u58EB\u85AC\u5C40","\u304F\u3059\u308A \u30FB \u5316\u7CA7\u54C1","\u51E6\u65B9\u305B\u3093","#fcf6e6","#ae181c"],["\u9AD8\u5186\u5BFA\u6B6F\u79D1","\u571F\u66DC\u30FB\u65E5\u66DC\u8A3A\u7642","\u99C5 \u5F92\u6B69\uFF11\u5206","#f4f6f3","#18538f"],["\u30AB\u30E9\u30AA\u30B1","\u6B4C\u306E\u3072\u308D\u3070","\uFF12\uFF14\u6642\u9593","#a00e19","#f9f3e5"],["\u73C8\u7432 \u8336\u623F","C O F F E E    &    T E A","\u55AB \u8336","#443024","#f8e6ca"],["\u6749\u4E26\u4FE1\u7528\u91D1\u5EAB","S U G I N A M I   B A N K","\u9AD8\u5186\u5BFA\u652F\u5E97","#f7f5ea","#175182"],["\u5317\u53E3\u5546\u5E97\u8857","\u304A\u8CB7\u7269\u306F\u5730\u5143\u3067","\u7D14 \u60C5","#c03821","#ffefce"],["\u9B5A\u5E02\u5834","\u7523\u5730\u76F4\u9001\u30FB\u65EC\u306E\u80B4","\u5927 \u8846 \u9152 \u5834","#f1e8cd","#24252b"],["\u500B\u5225\u6307\u5C0E\u587E","\u5C0F\u5B66\u751F\u30FB\u4E2D\u5B66\u751F\u30FB\u9AD8\u6821\u751F","\u7121\u6599\u4F53\u9A13","#214d80","#ffffed"],["\u53E4\u7740\u5009\u5EAB","USED CLOTHING","\u9AD8\u5186\u5BFA\u5E97","#d7aa39","#20252a"],["\u6771\u4EAC\u30DB\u30FC\u30E0","\u3042\u306A\u305F\u306E\u4F4F\u307E\u3044\u3092\u8003\u3048\u308B","\u58F2 \u8CB7","#ffefe1","#077278"]];function yy(){let r=Lr(2048,1536);of.forEach(([t,n,i,s,o],a)=>{if(r.save(),r.translate(a%2*1024,Math.floor(a/2)*256),xe(r,s,0,0,1024,256),r.textAlign="center",[2,3,6].includes(a)){if(a===6){r.strokeStyle=o,r.lineWidth=20;for(let l of[112,180])r.beginPath(),r.arc(l,125,61,0,2*Math.PI),r.stroke()}else xe(r,o,102,32,71,189),xe(r,o,42,91,191,71);r.fillStyle=o,r.font='900 144px "Yu Gothic", Meiryo, sans-serif',r.fillText(t,635,154,676),r.font='bold 44px "Yu Gothic", Meiryo, sans-serif',r.fillText(n+"    "+i,635,219,670)}else[5,7,8,10].includes(a)?(r.strokeStyle=o,r.lineWidth=3,r.strokeRect(17,15,990,226),r.fillStyle=o,r.font='bold 137px "Yu Mincho", serif',r.fillText(t,512,156,880),r.font='38px "Yu Mincho", serif',r.fillText(n+"    /    "+i,512,217,840)):(xe(r,o,741,36,251,165),r.fillStyle=o,r.font='900 157px "Yu Gothic", Meiryo, sans-serif',r.fillText(t,378,158,675),r.font='bold 43px "Yu Gothic", Meiryo, sans-serif',r.fillText(n,378,225,640),r.fillStyle=s,r.font='bold 62px "Yu Gothic", Meiryo, sans-serif',r.fillText(i,866,139,233));for(let l=0;l<1024;l+=256)xe(r,"#18121630",l,0,2,256),xe(r,"#ffffff42",l+2,0,2,256);let c=r.createLinearGradient(0,0,0,256);c.addColorStop(0,"#25100045"),c.addColorStop(.09,"#25100000"),c.addColorStop(.84,"#25100000"),c.addColorStop(1,"#2510001a"),xe(r,c,0,0,1024,256),r.restore()});let e=Qn(r);return eu(new ce({...wr,map:e,roughness:.62,emissive:16777215,emissiveMap:e,emissiveIntensity:.19}),2,6)}function _y(){let r=Lr(1536,512);of.forEach(([t,,n,i,s],o)=>{r.save(),r.translate(o*128,0),xe(r,i,0,0,128,512),xe(r,s,5,5,118,70),r.textAlign="center",r.fillStyle=i,r.font='bold 30px "Yu Gothic", Meiryo, sans-serif',r.fillText(n,64,51,109),r.fillStyle=s;let a=Array.from(t.replace(" ","")),c=413/a.length;r.font=`bold ${Math.min(98,c)}px "Yu Gothic", Meiryo, sans-serif`,a.forEach((l,u)=>r.fillText(l,64,77+(u+.86)*c)),r.restore()});let e=Qn(r);return eu(new ce({...wr,map:e,emissive:16777215,emissiveMap:e,emissiveIntensity:.42}),12,1)}function af(r){return{facade:xy(r),sign:yy(),projectingSign:_y()}}function vy(r){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=["#72833a","#51672d","#44572a","#687e38","#8e9241","#39472b"];function i(a,c,l,u,h){let d=a+Math.sin(u)*l,f=c-Math.cos(u)*l;if(t.beginPath(),t.strokeStyle="#423927",t.lineWidth=h*1.3,t.moveTo(a,c),t.lineTo(d,f),t.stroke(),h>1){for(let p of[-1,0,1])i(d,f,l*.64,u+(p+r()-.5)*.7,h-1);return}for(let p=0;p<83;p++){let g=Math.sqrt(r())*62,x=r()*Math.PI*2;t.fillStyle=n[Math.floor(r()*n.length)],t.beginPath(),t.ellipse(d+g*Math.sin(x),f+g*Math.cos(x),1+r()*4,4+r()*8,r()*Math.PI,0,Math.PI*2),t.fill()}}for(let a of[-1,0,1])i(256,443,118,a*.55,4);let s=Qn(t),o=new ce({map:s,alphaTest:.48,roughness:.82,side:ke});return o.userData={organic:!0,finish:"crown"},o}function My(r,e){let t=P(4536106,.82),n=vy(e),i=new Ne;return(s,o,a,c)=>{w(r,t,s,o,a,s,o+.81*c,a,.18,7);for(let l=0;l<12;l++){let u=2.4*l,h=(1-l/15)*c*(.175+.107*e()),d=s+h*Math.cos(u),f=a+h*Math.sin(u),p=o+c*(.5+.032*l);w(r,t,s,p-.17*c,a,d,p,f,.069,5);for(let g=0;g<5;g++){let x=new H(i,n),_=(.19+e()*.23)*c;x.position.set(d,p+.074*c,f),x.rotation.set(e()*1.6-.8,g*.79+u,e()*2-1),x.scale.set(_,_,1),r.add(x)}}}}function by(r,e,t){let n=P(9801601,.89),i=P(12698287,.4),s=P(7763829,.45,.45),o=P(2237477,.55),a=P(8685704,.56,.5),c=[.1,-.1],l=[[-1.24,.19,.014],[.12,.19,.013],[1.24,.19,.014],[-.82,-2.49,.035],[-.54,-2.5,.019],[.92,-2.53,.025],[.52,-3.58,.029],[.32,-4.18,.031],[.48,-4.46,.017]],u;for(let h=-108;h<130;h+=22+t()*6){let d=5.4+t()*1.7,f=Math.abs(h)<82;w(r,n,e,-7.5,h,e,d+.4,h,.148,9),m(r,s,e,d,h+.16,2.84,.12,.09),m(r,s,e,d-2.69,h+.17,2.17,.1,.1),m(r,s,e+.29,d-4.18,h+.19,1.15,.1,.09);for(let p of[-1,1]){if(w(r,s,e,d-1,h+.16,e+p*1.16,d,h+.16,.035,5),!f||t()<.27)continue;let g=e+p*.63;w(r,a,g,d-2.61,h,g,d-1.54,h,.36,10),w(r,s,g,d-1.55,h,g,d-1.45,h,.39,10);for(let x of[-1,1]){let _=x*.16;w(r,i,g+_,d-1.5,h,g+_,d-1.27,h,.061,6),w(r,o,g+_,d-1.27,h,g+_*2,d,h+.16,.017,5)}}if(f){m(r,a,e,d-3.48,h+.27,.57,.53,.29);for(let p=0;p<13;p++)m(r,s,e+c[p%2]*2,d-5.2+.36*p,h,.29,.033,.034);for(let p=0;p<8;p++)w(r,s,e,d-p*.76,h,e,d-p*.76+.07,h,.17)}for(let[p,g,x]of l){let _=e+p;if(g>-3&&w(r,i,_,d+g-.23,h+.16,_,d+g,h+.16,.062),!u)continue;let M=.28+x*11+t()*.18,y=f?7:4,v=S=>u.h+(d-u.h)*S+g-M*4*S*(1-S),b=h-u.z;for(let S=0;S<y;S++){let I=S/y,N=(S+1)/y;w(r,o,_,v(I),u.z+I*b+.16,_,v(N),u.z+N*b+.16,x,4)}}u={z:h,h:d}}}function Sy(r,e){let t=Pn("concrete_floor_worn_001",10920864,.84,.4),n=P(6513502,.55,.32),i=P(4670269,.88),s=P(11315617,.82),o=ie(256,128,l=>{l.fillStyle="#d7d4c0",l.fillRect(0,0,256,128),l.fillStyle="#292624",l.font="800 101px sans-serif",l.fillText("1 5",81,96),l.fillRect(14,22,17,81),l.fillRect(41,22,11,81)}),a=Math.sign(e),c=e-a*.18;m(r,i,e,-1.14,0,.24,2.2,360),m(r,t,e-a*.28,-1.965,0,.39,.57,360);for(let l=-178.5;l<180;l+=3)if(m(r,t,e,-1.13,l,.3,2.24,2.983),m(r,s,e,0,l,.346,.099,2.985),!(Math.abs(l)>84)){for(let u of[-.8,-.98])w(r,i,c,u,l-1.5,c,u,l+1.5,.04);m(r,n,e-a*.22,-.88,l,.09,.42,.088),(l-1.5)%24===0&&(m(r,n,e-a*.2,-.49,l,.09,.38,.55),m(r,o,e-a*.252,-.49,l,.51,.31,.01,0,-a*Math.PI/2))}}function Ty(r){let e=new _e;r.add(e),e.position.set(29,.12,-3.18),e.rotation.y=-Math.PI/2;let t=P(11881256,.63,.23),n=P(5650994,.61,.45),i=P(15194810,.73),s=P(16772033,.46,.06,.88),o=new at;o.moveTo(-3.46,.01),o.quadraticCurveTo(-2.84,1.93,0,3.05),o.quadraticCurveTo(2.84,1.93,3.46,.01),o.lineTo(3,.01),o.quadraticCurveTo(2.26,1.73,0,2.67),o.quadraticCurveTo(-2.26,1.73,-3,.01),o.closePath();let a=new H(new Qt(o,{bevelSize:.033,bevelThickness:.03,bevelSegments:1,depth:.75}),t);e.add(a);let c=new at;c.moveTo(-3.1,.29),c.lineTo(-2.91,.6),c.quadraticCurveTo(-1.17,2.24,0,2.58),c.quadraticCurveTo(1.17,2.24,2.91,.6),c.lineTo(3.1,.29),c.closePath();let l=new H(new Qt(c,{depth:.42,bevelEnabled:!1}),i);l.position.z=.15,e.add(l);for(let h of[-1,1]){w(e,n,h*3.92,-7.62,.29,h*3.92,.72,.29,.158,12),m(e,t,h*3.92,.71,.33,.72,2.15,.82),m(e,t,h*3.44,.82,.29,.64,.88,.57);for(let d of[h*.57,h*1.77])m(e,n,d,.252,.34,.42,.09,.39),m(e,s,d,.146,.34,.31,.22,.31)}w(e,n,-3.92,-.74,.28,3.92,-.74,.28,.041);function u(h,d,f,p,g){let x=ie(1024,224,M=>{M.font='900 200px "Yu Mincho", "Meiryo", serif',M.textAlign="center",M.textBaseline="middle";let y=1024/h.length;for(let v=0;v<h.length;v++)M.fillStyle="#564739",M.fillText(h[v],y*(v+.5)+6,135,y*.9),M.fillStyle=d,M.fillText(h[v],y*(v+.5),119,y*.9)},.13);x.alphaTest=.42;let _=new H(new Ne(f,p),x);_.position.set(0,g,.62),e.add(_)}u("\u9AD8\u5186\u5BFA","#cb501f",2.14,.76,1.67),u("\u7D14\u60C5\u5546\u5E97\u8857","#0085a8",4.57,.82,.82)}function cf(r,e){let t=Pn("asphalt_02",9144452,.86,.4),n=P(12039342,.81),i=P(14210499,.8),s=P(10264221,.45,.52),o=P(16772309,.47,0,1.21),a=My(r,e);Ni(r,t,0,0,516,530,5,-7.5);for(let c of[1,-1]){let l=c===1?8.5:-16,u=l+c*5.45;Sy(r,l),by(r,l+c*2,e);for(let h of[-1,1])m(r,n,u+h*4.1,-7.443,0,1.44,.14,278),m(r,i,u+h*3.05,-7.485,0,.132,.02,278);for(let h=-117;h<120;h+=9)m(r,i,u,-7.48,h,.14,.025,4.43);for(let h of[-50,-11,39])for(let d=-4;d<=4;d++)m(r,i,u+d*.7,-7.463,h,.37,.019,2.94);for(let h=-85;h<96;h+=16.5){let d=u+c*3.76;w(r,s,d,-7.5,h,d,-.41,h,.081),w(r,s,d,-.53,h,d-c*1.46,-.04,h,.055),m(r,s,d-c*1.49,-.08,h,.74,.16,.37),m(r,o,d-c*1.49,-.17,h,.625,.068,.33),a(d,-7.36,h+5.4,6.61+e()*3.14)}}Ty(r);for(let[c,l]of[[21,4.35],[22,-9.83],[25,-10.4],[26,3.95]])a(c,-7.5,l,8.9+e()*2.34)}var Ss=-7.5,nn=Math.PI*.5;function wy(r,e){let t=document.createElement("canvas");t.width=768,t.height=1024;let n=t.getContext("2d");n.fillStyle=bs[e],n.fillRect(0,0,t.width,t.height);let i=e===6?12:6,s=t.width/i,o=e===4?22:e===6?2:12;for(let a=0;a<12;a++){let c=Math.floor(a*1024/12);for(let l=0;l<i;l++){let u=l*s,h=44+r()*78;n.fillStyle=r()<.06?"#ce9e62":`rgb(${h},${h+12},${h+17})`,n.fillRect(u+o,c+8,s-2*o,59),n.fillStyle="#121f239b",n.fillRect(u+o,c+8,s-2*o,6),n.fillStyle="#ccccbe",n.fillRect(u+s/2-2,c+8,3,59)}n.fillStyle="#0b0d1055",n.fillRect(0,c,768,e===4?20:5),n.fillStyle="#f0efdb",n.fillRect(0,c-5,768,4)}return new ce({map:Qn(n),roughness:.48,metalness:.24})}function Ay(){return ie(240,164,r=>{r.fillStyle="#bcbaaf",r.fillRect(0,0,240,164),r.fillStyle="#464742",r.beginPath(),r.arc(86,82,76,0,Math.PI*2),r.fill(),r.strokeStyle="#adaea3",r.lineWidth=2;for(let e=8;e<80;e+=6)r.beginPath(),r.arc(86,82,e,0,2*Math.PI),r.stroke();r.fillStyle="#727573",r.fillRect(174,0,2,164),r.fillStyle="#467793",r.fillRect(190,20,40,8),r.fillStyle="#efe6cf",r.fillRect(190,34,40,22)})}async function lf(r){let e=se(8715),t=(C,R)=>C+(R-C)*e(),n=C=>Math.floor(e()*C),{facade:i,sign:s,projectingSign:o}=af(se(322)),a=P(6908262,.48,.6),c=P(13815744,.7,.21),l=P(4670013,.82),u=P(12105904,.35,.67),h=P(9212304,.73,.15),d=P(4280411,.3,.42),f=P(5592920,.47,.47),p=bs.map(C=>P(C,.85,.04)),g=Ay(),x=new Cn,_=[1,4,5,6].map(C=>wy(e,C));function M(C,R,F,E){let O=Math.min(9,R*.92),z=O*.25;for(let B of[-.43,0,.43]){let G=B*O;m(C,a,G,F+z*.5+.42,-.6,.095,z+.92,.11),w(C,a,G,F+z+.68,-.6,G,F,-2.4,.048,4),w(C,f,G,F+z+.79,-.56,G,F+z+1.14,.12,.032,5),m(C,l,G,F+z+1.07,.16,.44,.1,.18,-.35)}m(C,a,0,F+z*.5+.78,-.46,O+.09,z+.09,.2),s(C,E,0,F+z*.5+.78,-.349,O,z)}function y(C,R,F,E,O){let z=(e()<.5?1:-1)*R*.24;if(e()<.72){let B=t(1.85,2.65);if(m(C,p[O],z,E+B/2,-.62*F,R*.32,B,3.25),m(C,h,z,E+B,-.62*F,R*.32+.22,.12,3.46),m(C,a,z,E+.93,-.62*F+1.67,.88,1.86,.09),e()<.44){let G=E+B,X=-.62*F,q=.2;for(let $ of[.25,1.05,1.85])w(C,c,z,G+q,X,z,G+$,X,.93,12),q=$+.08,w(C,u,z,G+$,X,z,G+q,X,.97,12);w(C,c,z,G+q,X,z,G+2,X,.93,12)}}if(e()<.65){w(C,a,-z,E,-F*.53,-z,E+2.8,-F*.53,.04);for(let B of[E+1.9,E+2.5]){let G=-.53*F;w(C,a,-z-.81,B,G,-z+.59,B,G,.026,4);for(let X=0;X<6;X++)w(C,a,-z-.75+X*.24,B,G-.43,-z-.75+X*.24,B,G+.43,.014,4)}}for(let B=0;B<3;B++)m(C,h,-z,E+.44,-1.6-1.15*B,1.5,.9,.88),m(C,l,-z,E+.9,-1.6-1.15*B,1.32,.06,.71)}function v(C,R,F,E,O,z){m(C,p[z],0,E+.05,1.155/2,R,.21,1.155),m(C,z===0||z===2?d:p[z],0,E+.68,1.105,R,.84,.115),m(C,u,0,E+1.24,1.1,R+.06,.06,.07);for(let G=0;G<=F;G++){let X=(G/F-.5)*R;if(m(C,f,X,E+.72,1.165,.06,1.09,.059),G===0||G===F?m(C,p[z],X,E+O/2,.54,.15,O,1.14):m(C,c,X,E+O*.4,.56,.04,O*.77,.95),!(G===F||e()>.26)){m(C,u,X+1.2,E+1.79,.74,1.82,.05,.05);for(let q=0;q<3;q++)m(C,[c,d,p[7]][n(3)],X+.67+.53*q,E+1.44,.77,.45,.74,.055,t(-.15,.15))}}}let b=0;function S(C,R,F,E,O,z){let B=new _e;r.add(B),B.position.set(C*R,Ss,F),B.rotation.y=-C*nn;let G=n(bs.length),X=[1,3,6].includes(G),q=X?t(3.2,3.48):t(2.84,3.14),$=O*q,me=t(8,13),j=Math.max(2,Math.round(E/t(2.45,3.46))),ht=Math.round(me/3.43),Tt=!X&&e()<.72,Vt=!Tt&&e()<.8;if(i(B,G*8+7,0,$/2,-me,E,$,Math.PI),m(B,h,0,$+.045,-.5*me,E+.45,.21,me+.38),z){if(m(B,p[G],0,$+.33,.02,E+.1,.54,.17),m(B,a,0,$+.59,.02,E+.17,.079,.22),e()<.91&&y(B,E,me,$,G),w(B,a,-.48*E,.14,.11,-.48*E,$+.37,.11,.078),w(B,u,.478*E,.14,.1,.478*E,$+.4,.1,.05),X)for(let Oe=0;Oe<=j;Oe++){let Ve=E*(Oe/j-.5);m(B,G===6?u:p[G],Ve,$/2,.094,.153,$+.12,.32)}}else m(B,h,.21*E,$+.98,-.61*me,.37*E,1.96,4);for(let Oe=0;Oe<O;Oe++){let Ve=q*Oe,st=Ve+q/2;for(let je=0;je<j;je++){let ct=E*((je+.5)/j-.5),De=!X&&e()<.12?5:n(5);if(i(B,G*8+De,ct,st,0,E/j,q),z&&!Tt&&Oe>0&&!X&&e()<.27){let dt=ct+E/j*.2;m(B,c,dt,Ve+.39,.21,.83,.58,.41),m(B,g,dt,Ve+.39,.421,.78,.54,.02),w(B,c,dt+.4,Ve+.36,.22,dt+.62,Ve+1.55,.08,.047)}}for(let je of[-1,1])for(let ct=0;ct<ht;ct++){let De=X||ct===0?n(5):ct%2===0?6:7;i(B,G*8+De,je*E/2,st,-me*(ct+.5)/ht,me/ht,q,je*nn)}z&&(Tt&&Oe>0?v(B,E,j,Ve,q,G):(m(B,G===4?p[4]:h,0,Ve+.17,.12,E+.2,.25,.31),m(B,u,0,Ve+q-.38,.11,E+.12,.08,.28)))}if(z&&Vt){let Oe=b++%12;if($<14&&e()<.62&&!(C>0&&F<-8&&F>-45)||C>0&&F>-20&&F<-12)M(B,E,$,Oe);else{let De=Math.min(E-.32,6),dt=Math.min((3+Oe%2)*q,$-1.04);m(B,a,0,dt,.46,De+.1,De*.25+.1,.28),s(B,Oe,0,dt,.612,De,De*.25)}let je=(e()<.5?1:-1)*(E*.5-.23),ct=Math.min($-1.05,8.5+.41*(Oe%4));for(let De of[-1.7,1.7])m(B,a,je,ct+De,.23,.11,.1,.56);m(B,a,je,ct,.82,.28,4.67,1.14);for(let De of[1,-1])o(B,Oe,je+De*.149,ct,.82,1.08,4.52,De*nn)}}for(let C of[1,-1]){await Te();for(let R=0;R<2;R++){let F=-139;for(;F<129;){let E=R?t(10,18):t(6.84,13.92);if(!(C>0&&!R&&F<3&&F+E>-11)){let z=(C>0?19:26.3)+t(.2,3.6)+R*23,G=C>0&&F<6&&F>-122?R?4+n(3):3+n(2):R?4+n(6):3+n(C>0?4:5);S(C,z,F+E/2,E,G,!R&&Math.abs(F)<85)}F+=E+(e()<.31?t(5.35,9.62):t(.36,1.65))}}for(let R=0;R<3;R++)for(let F=-196;F<196;F+=t(18,27)){let E=(C>0?76:85)+R*38+t(0,9),O=C>0?t(12,.397*E):t(17,46+13*R),z=new H(x,_[n(_.length)]);z.position.set(C*E,Ss+O/2,F),z.scale.set(t(14,24),O,t(11,17)),r.add(z),m(r,h,C*(E+3),O+Ss+2,F+1,7.3,4,9)}}for(let C of[-1,1])for(let R=-3;R<=3;R++){let F=t(18,46),E=new H(x,_[n(_.length)]);E.position.set(R*18,Ss+F/2,C*t(201,246)),E.scale.set(t(12,16),F,t(11,19)),r.add(E)}for(let C of[-1,1]){let R=new _e;r.add(R),R.position.set(C===-1?30.1:31.7,Ss,-2.88+C*6.03),R.rotation.y=-nn;let F=C===-1?3:4,E=C===-1?5:4,O=E*3.1;i(R,F*8+7,0,O/2,-9,5.24,O,Math.PI),i(R,F*8+7,C*2.62,O/2,-4.5,9,O,C*nn),m(R,h,0,O,-4.51,5.52,.25,9.34),m(R,p[F],1,O+1.14,-5.2,2.41,2.28,3.1),m(R,a,-2.45,O/2,.06,.12,O+.1,.24);for(let z=0;z<E;z++){let B=z*3.1+1.55;for(let G of[-1,1])i(R,F*8+n(5),1.31*G,B,0,2.62,3.1);for(let G=0;G<3;G++)i(R,F*8+n(5),-C*2.62,B,-1.5-3*G,3,3.1,-C*nn);m(R,p[F],0,B-1.37,.16,5.28,.28,.54)}m(R,a,0,6.8,.42,5.13,1.31,.14),s(R,C===-1?3:10,0,6.8,.5,5.01,1.23),m(R,a,-C*2.36,9,.64,1.02,4.12,.37),o(R,C===-1?3:10,-C*2.36,9,.848,.94,4.02)}let I=P(4673621,.54,.43),N=new Zn(new at().moveTo(-3.25,0).lineTo(3.25,0).lineTo(0,1.14)),L=new at().moveTo(-3.88,6.38).lineTo(0,7.74).lineTo(3.88,6.38).lineTo(3.88,6.58).lineTo(0,7.94).lineTo(-3.88,6.58),D=new Qt(L,{depth:6.03,bevelEnabled:!1});for(let C of[-65.58,16.37]){let R=new _e;r.add(R),R.position.set(23.7,Ss,C),R.rotation.y=-nn;let F=C<0?2:7;i(R,F*8+7,0,3.32,-6.5,5.56,6.64,Math.PI);let E=new H(D,I);E.position.set(3.015,0,-3.25),E.rotation.y=-nn,R.add(E);for(let O of[-1,1]){for(let B=-5;B<=5;B++)m(R,a,.54*B,7.26,-3.25+O*1.94,.047,.11,4.02,O*.337);let z=new H(N,p[F]);z.position.set(O*2.78,6.64,-3.25),z.rotation.y=O*nn,R.add(z);for(let B=0;B<2;B++){let G=1.66+B*3.32;i(R,F*8+n(5),1.39*O,G,0,2.78,3.32),i(R,F*8+7,O*2.78,G,-1.27,2.54,3.32,O*nn),i(R,F*8+6,O*2.78,G,-3.9,2.72,3.32,O*nn),i(R,F*8+7,O*2.78,G,-5.88,1.24,3.32,O*nn)}}w(R,a,-3,7.87,-3.25,3,7.87,-3.25,.11),w(R,a,-2.9,6.43,.68,2.9,6.43,.68,.082),w(R,a,-1.5,7.7,-3.25,-1.5,10.07,-3.25,.037),w(R,a,-2.45,9.91,-3.25,-.65,9.91,-3.25,.019);for(let O=0;O<8;O++)w(R,a,-2.43+O*.24,9.91,-3.74,-2.43+O*.24,9.91,-2.76,.017,5)}await Te(),cf(r,se(2966))}var Pi=4,Ts=4160;var tu=new WeakMap,Ey=1;function Cy(r){let e=[...r].sort((i,s)=>s.w*s.h-i.w*i.h||Math.max(s.w,s.h)-Math.max(i.w,i.h)),t=[],n=(i,s)=>{let o=[];for(let c of i){if(s.x>=c.x+c.w||s.x+s.w<=c.x||s.y>=c.y+c.h||s.y+s.h<=c.y){o.push(c);continue}s.x>c.x&&o.push({x:c.x,y:c.y,w:s.x-c.x,h:c.h}),s.x+s.w<c.x+c.w&&o.push({x:s.x+s.w,y:c.y,w:c.x+c.w-(s.x+s.w),h:c.h}),s.y>c.y&&o.push({x:c.x,y:c.y,w:c.w,h:s.y-c.y}),s.y+s.h<c.y+c.h&&o.push({x:c.x,y:s.y+s.h,w:c.w,h:c.y+c.h-(s.y+s.h)})}let a=[];for(let c=0;c<o.length;c++){let l=o[c],u=!1;for(let h=0;h<o.length;h++){if(c===h)continue;let d=o[h];if(l.x>=d.x&&l.y>=d.y&&l.x+l.w<=d.x+d.w&&l.y+l.h<=d.y+d.h){u=!0;break}}u||a.push(l)}return a};for(let i of e){let s=i.w+Pi*2,o=i.h+Pi*2,a=null,c=null,l=1/0,u=1/0;for(let d of t)for(let f of d.free)if(s<=f.w&&o<=f.h){let p=f.y+o;(p<l||p===l&&f.x<u)&&(l=p,u=f.x,a=d,c=f)}a||(a={free:[{x:0,y:0,w:Ts,h:Ts}],placements:[],maxX:0,maxY:0},t.push(a),c=a.free[0]);let h={x:c.x,y:c.y,w:s,h:o};a.placements.push({tex:i.tex,x:h.x+Pi,y:h.y+Pi,w:i.w,h:i.h}),h.x+s>a.maxX&&(a.maxX=h.x+s),h.y+o>a.maxY&&(a.maxY=h.y+o),a.free=n(a.free,h)}return t.map(i=>({placements:i.placements,width:Math.min(Ts,Math.max(16,Math.ceil(i.maxX/16)*16)),height:Math.min(Ts,Math.max(16,Math.ceil(i.maxY/16)*16))}))}function Ny(r){let e=r.filter(n=>!tu.has(n));if(!e.length)return;let t=Cy(e.map(n=>{let i=n.image;return{tex:n,w:i.width,h:i.height}}));for(let n of t){let i=document.createElement("canvas");i.width=n.width,i.height=n.height;let s=i.getContext("2d"),o=new vt(i);o.colorSpace=Re,o.anisotropy=8;let a=Ey++;for(let{tex:c,x:l,y:u,w:h,h:d}of n.placements){let f=c.image,p=Pi;s.drawImage(f,0,0,h,d,l,u,h,d),s.drawImage(f,0,0,h,1,l,u-p,h,p),s.drawImage(f,0,d-1,h,1,l,u+d,h,p),s.drawImage(f,0,0,1,d,l-p,u,p,d),s.drawImage(f,h-1,0,1,d,l+h,u,p,d),s.drawImage(f,0,0,1,1,l-p,u-p,p,p),s.drawImage(f,h-1,0,1,1,l+h,u-p,p,p),s.drawImage(f,0,d-1,1,1,l-p,u+d,p,p),s.drawImage(f,h-1,d-1,1,1,l+h,u+d,p,p),tu.set(c,{atlas:o,id:a,x:l,y:u,w:h,h:d,aw:n.width,ah:n.height})}}}function uf(r){if(!(r instanceof ce))return!1;let e=r.map;if(!(e instanceof vt)||e.colorSpace!==Re||!e.flipY)return!1;let t=e.image;return!(!t||t.width+Pi*2>Ts||t.height+Pi*2>Ts||r.normalMap||r.roughnessMap||r.aoMap||r.alphaMap||r.metalnessMap||r.transparent||r.alphaTest||r.vertexColors||r.userData.organic||r.emissiveMap&&(r.emissiveMap!==e||r.emissive.getHex()!==16777215)||!r.emissiveMap&&r.emissiveIntensity>0&&r.emissive.getHex()!==0)}function Ry(r){let e=r.attributes.uv;if(!e)return!1;for(let t=0;t<e.count;t++){let n=e.getX(t),i=e.getY(t);if(n<-.001||n>1.001||i<-.001||i>1.001)return!1}return!0}async function Py(r){let{meshes:e,material:t,tint:n,atlasSlots:i,emissiveAttr:s}=r,o=0,a=0;for(let{geometry:v}of e)o+=v.attributes.position.count,a+=v.index?.count??v.attributes.position.count;let c=new Float32Array(o*3),l=new Int16Array(o*3),u=n?new Uint8Array(o*2):new Float32Array(o*2),h=n?new Uint16Array(o*3):t.vertexColors?new Float32Array(o*3):null,d=s?new Float32Array(o):null,f=o>65535?new Uint32Array(a):new Uint16Array(a),p=new T,g=new le,x=0,_=0,M=1e5;for(let{geometry:v,matrixWorld:b,material:S}of e){x>=M&&(await Te(),M=x+1e5),v.attributes.normal||v.computeVertexNormals();let{position:I,normal:N,uv:L,color:D}=v.attributes,C=S,{color:R,roughness:F,metalness:E}=C,O=i?.get(C.map),z=Math.round(F*10),B=Math.round(E*10);g.getNormalMatrix(b);for(let q=0;q<I.count;q++){let $=(x+q)*3;if(p.fromBufferAttribute(I,q).applyMatrix4(b).toArray(c,$),p.fromBufferAttribute(N,q).applyNormalMatrix(g),l[$]=Math.round(p.x*32767),l[$+1]=Math.round(p.y*32767),l[$+2]=Math.round(p.z*32767),n)s?(u[(x+q)*2]=Math.round(F*255),u[(x+q)*2+1]=Math.round(E*255)):(u[(x+q)*2]=Math.round(z*25.5),u[(x+q)*2+1]=Math.round(B*25.5));else if(L&&O){let me=Math.max(0,Math.min(1,L.getX(q))),j=Math.max(0,Math.min(1,L.getY(q)));u[(x+q)*2]=(O.x+me*O.w)/O.aw,u[(x+q)*2+1]=(O.ah-O.y-O.h+j*O.h)/O.ah}else L&&(u[(x+q)*2]=L.getX(q),u[(x+q)*2+1]=L.getY(q));d&&(d[x+q]=C.emissiveIntensity),h&&(n?(h[$]=Math.round(R.r*65535),h[$+1]=Math.round(R.g*65535),h[$+2]=Math.round(R.b*65535)):D?p.fromBufferAttribute(D,q).toArray(h,$):h.fill(1,$,$+3))}let G=v.index?.count??I.count,X=b.determinant()<0;for(let q=0;q<G;q+=3){f[_++]=x+(v.index?.getX(q)??q);let $=x+(v.index?.getX(q+1)??q+1),me=x+(v.index?.getX(q+2)??q+2);f[_++]=X?me:$,f[_++]=X?$:me}x+=I.count}let y=new Se;return y.setIndex(new ot(f,1)),y.setAttribute("position",new ot(c,3)),y.setAttribute("normal",new ot(l,3,!0)),y.setAttribute("uv",new ot(u,2,n)),h&&y.setAttribute("color",new ot(h,3,n)),d&&y.setAttribute("emissiveGain",new ot(d,1)),new H(y,t)}async function ws(r){let e=new Map,t=new _e,n=[],i=new Set,s=new Set;r.updateMatrixWorld(!0),r.traverseVisible(a=>{if(!(a instanceof H))return;let c=a.material;if(a instanceof Lt||Array.isArray(c)){let l=a.clone(!1);l.matrix.copy(a.matrixWorld),l.matrixAutoUpdate=!1,t.add(l);return}if(n.push(a),uf(c)){let l=c.map;Ry(a.geometry)?i.add(l):s.add(l)}});for(let a of s)i.delete(a);Ny([...i]);for(let a of n){let c=a.material,l=c instanceof ce&&!c.map&&!c.emissiveIntensity&&!c.transparent&&!c.vertexColors&&!c.normalMap&&!c.alphaMap&&!c.userData.finish&&!c.userData.organic,u=uf(c)&&i.has(c.map)?tu.get(c.map):void 0;if(u){let f=c,p=!!(f.emissiveMap&&f.emissiveIntensity>0),g=["atlas",u.id,f.userData.finish||"",f.side,f.polygonOffset,f.polygonOffsetUnits,f.roughness,f.metalness,f.color.getHex(),p?1:0].join("/");if(!e.has(g)){let _=new ce({map:u.atlas,color:f.color.clone(),roughness:f.roughness,metalness:f.metalness,side:f.side,polygonOffset:f.polygonOffset,polygonOffsetFactor:f.polygonOffsetFactor,polygonOffsetUnits:f.polygonOffsetUnits,emissiveMap:p?u.atlas:null,emissive:p?16777215:0,emissiveIntensity:p?1:0});_.userData={...f.userData,atlasEmissive:p},e.set(g,{meshes:[],material:_,tint:!1,atlasSlots:new Map,emissiveAttr:p})}let x=e.get(g);x.atlasSlots.set(f.map,u),x.meshes.push(a);continue}if(c instanceof ce&&!c.map&&c.emissiveIntensity>0&&c.emissive.getHex()===c.color.getHex()&&!c.emissiveMap&&!c.transparent&&!c.vertexColors&&!c.normalMap&&!c.alphaMap&&!c.userData.finish&&!c.userData.organic){let f="paintEm/"+c.side;if(!e.has(f)){let p=new ce({side:c.side,vertexColors:!0,emissive:16777215,emissiveIntensity:1});p.userData={finish:"paint",paintEmissive:!0},e.set(f,{meshes:[],material:p,tint:!0,emissiveAttr:!0})}e.get(f).meshes.push(a);continue}let d=l?"paint/"+c.side:c.uuid;if(!e.has(d)){let f=l?new ce({side:c.side,vertexColors:!0}):c;l&&(f.userData.finish="paint"),e.set(d,{meshes:[],material:f,tint:l})}e.get(d).meshes.push(a)}await Te();let o=performance.now();for(let a of e.values())t.add(await Py(a)),performance.now()-o>16&&(await Te(),o=performance.now());return t.traverse(a=>{a instanceof H&&(a.castShadow=!a.material.transparent,a.receiveShadow=!0,a.matrixAutoUpdate=!1)}),t}var Ii=Math.PI*2;function hf(r){let e=document.createElement("canvas");return e.width=e.height=r,e.getContext("2d")}function Iy(){let r=hf(512),e=se(4432);r.fillStyle="#534538",r.fillRect(0,0,512,512);for(let i=0;i<440;i++){let s=e()*512,o=e()*Ii,a=1+22*e()**3,c=12+e()*145,l=e()*512,u=e()<.48?"#231d13":"#9e9071";r.globalAlpha=.14+e()*.39;for(let h=0;h<c;h+=2){let d=(l+h)%512,f=s+Math.sin(d*Ii/128+o)*4+7*Math.sin(d*Ii/512),p=a*Math.sin(h*Math.PI/c)*.5+e()*2;r.fillStyle=u,r.fillRect(f-p,d,2*p,3),r.fillStyle="#271e13",r.fillRect(f-p,d,1.1,2.2)}}for(let i=0;i<570;i++){let s=e()*512,o=e()*512;r.globalAlpha=e()*.43+.1,r.fillStyle=e()<.66?"#838554":"#bbbd9b";for(let a=0;a<16;a++)r.fillRect(s+e()*10,o+e()*13,1+e()*3,2)}let t=new vt(r.canvas);t.colorSpace=Re,t.wrapS=t.wrapT=At,t.anisotropy=4;let n=new ce({map:t,roughness:.91});return n.userData.organic=!0,n}function Ly(r,e,t){let n=[85,77,97,81][t];function i(o,a,c,l){let u=l*(.135+.24*e()),h=e()*.67-.33,d=22+21*e()+7*(1-a/768),f=n+e()*19-8;r.save(),r.translate(o,a),r.rotate(c),r.strokeStyle="#524a21",r.lineWidth=1.5,r.beginPath(),r.moveTo(0,0),r.lineTo(u*h,-.24*l),r.stroke(),r.translate(u*h,-.21*l);for(let p of[-1,1])r.fillStyle=`hsl(${f+p*3},${42+e()*23}%,${d+p*4}%)`,r.beginPath(),r.moveTo(-p*.65,0),r.bezierCurveTo(p*u,-.13*l,p*u+h*u,-.55*l,h*u,-l),r.quadraticCurveTo(u*h*.18-p,-.6*l,-p*.65,0),r.fill();r.restore()}function s(o,a,c,l,u){r.strokeStyle=u>1?"#443620":"#66552b",r.lineWidth=1.2+u*u*.64;let h=Math.sin(c)*l,d=-Math.cos(c)*l,f=(e()-.5)*.17;if(r.beginPath(),r.moveTo(o,a),r.quadraticCurveTo(o+.5*h+f*d,a+.5*d-f*h,o+h,a+d),r.stroke(),u===0){for(let g=0;g<7;g++){let x=.14+.134*g,_=2*(1-x)*x*f,M=o+h*x+_*d,y=a+d*x-_*h;i(M,y,c+(g%2?-1:1)*(.48+e()*.98),19+e()*23)}i(o+h,a+d,c,25+e()*23);return}let p=u===1?5:3;for(let g=0;g<p;g++){let x=(g+1.7)/(p+.7),_=g===p-1?e()*.47-.235:(g%2?-1:1)*(.46+e()*.68),M=2*(1-x)*x*f;s(o+h*x+M*d,a+d*x-M*h,c*.87+_,l*(.55+e()*.21),u-1)}}r.lineCap="round";for(let o of[-1,1,0])s(384,760,o*(.61+e()*.26)+(t-1.5)*.084,o===0?239:192,3)}function Dy(){let r=hf(1536),e=se(21621);for(let i=0;i<4;i++)r.save(),r.translate(i%2*768,(i>>1)*768),r.beginPath(),r.rect(5,5,758,758),r.clip(),Ly(r,e,i),r.restore();let t=new vt(r.canvas);t.colorSpace=Re,t.anisotropy=4;let n=new ce({map:t,vertexColors:!0,side:ke,alphaTest:.31,roughness:.83});return n.userData={organic:!0,sway:!0,finish:"crown"},n}function Dr(r,e,t,n=3){r.setAttribute(e,new te(t,n))}function Fy(r,e){let t=new Se,n=[],i=[],s=[],o=[],a=e?2:1;for(let c=0;c<=a;c++)for(let l=0;l<=a;l++){let u=l/a,h=c/a,d=u-.5;n.push(d,h,e?d*d*.44-h*h*.21:0),i.push((u+r%2)/2,(h+1-(r>>1))/2);let f=.37+.63*h;s.push(f,f,f);let p=c*(a+1)+l;l&&c&&o.push(p-a-2,p-a-1,p,p-a-2,p,p-1)}return Dr(t,"position",n),Dr(t,"uv",i,2),Dr(t,"color",s),t.setIndex(o),t.computeVertexNormals(),t}function Uy(r,e,t,n){let i=new Se,s=[],o=[],a=[],c=0,l=new T,u=new T,h=new T,d=new T(1,0,0);Math.abs(r[1].clone().sub(r[0]).normalize().x)>.85&&d.set(0,0,1);for(let f=0;f<r.length;f++){let p=f/(r.length-1),g=t+(e-t)*Math.pow(1-p,1.3);f>0&&(c+=r[f].distanceTo(r[f-1])),l.subVectors(r[Math.min(f+1,r.length-1)],r[Math.max(f-1,0)]).normalize(),h.crossVectors(l,d).normalize(),d.crossVectors(h,l).normalize();for(let x=0;x<=n;x++){let _=Ii*x/n,M=g*(1+.105*Math.cos(5*_+p*1.86)+.087*Math.sin(3*_+p));if(u.copy(r[f]).addScaledVector(d,M*Math.cos(_)).addScaledVector(h,M*Math.sin(_)),s.push(u.x,u.y,u.z),o.push(x/n,c/(e*4+.75)),x&&f){let y=f*(n+1)+x;a.push(y-n-2,y-n-1,y,y-n-2,y,y-1)}}}return Dr(i,"position",s),Dr(i,"uv",o,2),i.setIndex(a),i.computeVertexNormals(),i}function df(r){let e=se(62631),t=Iy(),n=Dy(),i=Array.from({length:8},(_,M)=>Fy(M%4,M>=4)),s=new T(0,1,0),o=new T,a=new T,c=(_,M)=>_+e()*(M-_);function l(_,M,y,v){r.add(new H(Uy(_,M,y,v),t))}function u(_){if(Math.abs(_.position.x)>4.3+1.6*_.scale.y)return!1;_.updateMatrix();let M=_.geometry.attributes.position;for(let y=0;y<M.count;y++)if(a.fromBufferAttribute(M,y).applyMatrix4(_.matrix),Math.abs(a.x)<4.3&&a.y<4.34)return!0;return!1}function h(_,M,y,v,b=0){let S=e()*Ii;for(let I=0;I<v;I++){let N=S+I*2.4,L=c(.14,1.65)+b,D=c(.69,1.2)*M,C=i[(y?4:0)+Math.floor(e()*4)],R=new H(C,n);o.set(Math.sin(L)*Math.cos(N),Math.cos(L),Math.sin(L)*Math.sin(N)),R.quaternion.setFromUnitVectors(s,o),R.rotateY(c(-1.6,1.6)),R.position.copy(_),R.scale.set(D*c(.73,1.31),D,D),u(R)||r.add(R)}}function d(_,M){for(let y=0;y<9;y++){let v=y*Ii/9+e()*.24,b=[_.clone().addScaledVector(s,.82*M)];for(let S=1;S<=4;S++){let I=S*.51*M,N=v+e()*.29;b.push(new T(_.x+I*Math.cos(N),_.y+(.76/S-S*.069)*M,_.z+I*Math.sin(N)))}l(b,.185*M,.01,7)}}function f(_,M,y){let v=_.map(S=>new T(...S));l(v,M,.025,8);let b=v[v.length-1];h(b,y,!0,7);for(let S=0;S<8;S++){let I=S*2.4+e()*.48,N=v[1+S%(v.length-1)],L=c(.35,.96)*y,D=N.clone().add(new T(.51*L*Math.sin(I),L*c(-.19,.25),.51*L*Math.cos(I))),C=N.clone().add(new T(L*Math.sin(I),L*c(.19,.78),L*Math.cos(I)));l([N,D,C],M*.285,.008,5),e()<.94&&h(C,y*c(.53,.9),!0,4)}}function p(_,M,y,v){let b=(N,L,D)=>[_+N*y,-1.52+L*y,M+D*y*v],S=[b(0,-.12,0),b(.05,.19,.05),b(.16,.78,.06),b(-.03,1.49,-.16),b(-.49,2.6,-.81),b(-.61,3.44,-1.24),b(-.43,4.22,-1.53),b(-.27,4.94,-1.57),b(-.34,5.52,-1.14),b(-.78,6.44,-.81),b(-.66,7.44,-.67),b(-.16,8.21,-.93),b(-.47,9.03,-.55)],I=S.map(N=>new T(...N));l(I,.485*y,.07,15),d(I[0],y),f([S[5],b(-1.32,4.15,-1.1),b(-2.02,4.55,-.71),b(-2.28,4.73,-.15),b(-2.39,5.21,.32)],.206*y,1.15*y),f([S[6],b(.19,4.52,-2.27),b(.64,4.75,-3.37),b(.75,5.53,-4.24)],.17*y,1.7*y),f([S[7],b(.46,5.2,-1.93),b(1.29,5.09,-2.66),b(2.29,5.81,-3.27)],.149*y,1.42*y),f([S[7],b(-1.14,5.45,-2.36),b(-1.88,5.61,-3.47),b(-2.42,6.45,-3.82)],.163*y,1.68*y),f([S[8],b(-1.05,5.73,-.04),b(-1.84,5.32,.72),b(-2.06,5.52,1.63)],.143*y,1.35*y);for(let N=0;N<6;N++){let L=2.4*N,D=I[8+N%4],C=new T(Math.cos(L)*y,c(.18,.54)*y,Math.sin(L)*y),R=D.clone().addScaledVector(C,1.39),F=D.clone().addScaledVector(C,2.69).addScaledVector(s,y);f([D.toArray(),R.toArray(),F.toArray()],.14*y,1.85*y)}h(I[12],1.91*y,!0,11);for(let N=1;N<5;N++)h(I[N],.56*y,!0,5)}function g(_,M,y,v,b=!1){let S=[],I=c(-.133,.133),N=e()*Ii,L=v*c(.017,.041);for(let R=0;R<=6;R++){let F=R/6;S.push(new T(_+v*F*(I+.053*Math.sin(N+R*1.45)),M+v*F*.86,y+F*v*.079*Math.cos(N+R)))}l(S,L,L*.115,b?5:8);let D=b?7:13,C=c(.18,.33)*v;for(let R=0;R<D;R++){let F=R/D,E=S[2+Math.floor(F*4)],O=N+R*2.4,z=C*c(.71,1.21)*(1-F*.56),B=E.clone().add(new T(z*Math.cos(O),v*c(.115,.235),z*Math.sin(O))),G=E.clone().lerp(B,.55);G.y-=.065*v,l([E,G,B],L*(.51-F*.23),L*.053,b?4:5),h(B,v*c(.19,.29),!1,b?5:7),!b&&R%2===0&&h(G,v*.19,!1,4)}h(S[6],v*.257,!1,7)}function x(_){l(_,.051,.018,5)}return{tree:g,trackTree:p,cluster:h,vine:x}}var As=P(7433054,.91,.06),Fr=P(4928550,.76,.52),ff=P(2697249,.93,.03);function pf(r,e,t){let n=r.scale.x,i=r.scale.y,s=new _e;s.position.copy(r.position),s.quaternion.copy(r.quaternion),r.parent.add(s),r.visible=!1,m(s,ff,0,0,-1.61,n,i,.17),m(s,As,0,-i/2+.11,-.78,n,.22,1.72);for(let u of[-1,1])m(s,ff,u*(n*.5-.09),0,-.88,.16,i,1.48),(!t||e()<.58)&&m(s,As,u*(n*.5-.09),0,-.09,.18,i,.26);let o=t?.12:.38,a=[],c=[];for(let u=0;u<=10;u++){let h=(u/10-.5)*n,d=i*(-.42+e()*o+.064*Math.abs(u-5));a.push(h,-.49*i,0,h,d,-.08*e()),u&&c.push(u*2-2,u*2,u*2+1,u*2-2,u*2+1,u*2-1)}let l=new Se;l.setAttribute("position",new te(a,3)),l.setIndex(c),l.computeVertexNormals(),s.add(new H(l,As)),t||(m(s,Fr,0,i*.31,-.05,n,.094,.11),m(s,Fr,e()-.5,.12,-.06,.08,i*.68,.08,-.19,0,e()*.27));for(let u=0;u<3;u++){let h=(e()-.5)*n;w(s,Fr,h,-.38*i,-.072,h+e()*.37,-.51+e()*1.16,.33*e(),.019,4)}}function Oy(r,e,t,n,i,s,o,a){let c=e*.5,l=(c-s)*i,u=new at().moveTo(-c*i,0).lineTo(l,0);for(let d=1;d<=12;d++){let f=d/12,p=l+i*(s*f+(a()-.5)*.51),g=o*(.53*Math.sqrt(f)+.47*f)+a()*.37;u.lineTo(p,g),d%2===1&&w(r,Fr,p,n,-g-.42,p+.04,n+a()*.5-.3,-g+.54,.022,4)}u.lineTo(c*i,o+.41).lineTo(c*i,t).lineTo(-c*i,t).closePath();let h=new H(new Qt(u,{depth:.24,bevelEnabled:!1}),As);h.rotation.x=-Math.PI/2,h.position.y=n-.13,r.add(h),m(r,As,l,n-1.38,-.066,.22,2.79,.28),m(r,As,c*i,n-1.35,-o,.29,2.84,.33);for(let d=0;d<4;d++){let f=l+a()*.15;w(r,Fr,f,n-.05,-.04,f+a()*.28,n+.32+a()*.75,-.16,.02,4)}}function By(r,e,t){let n=r.children[0];if(!(n instanceof H)||!n.material.metalnessMap||Math.abs(n.rotation.y-Math.PI)>.01)return;let i=n.scale.x,s=n.scale.y,o=-n.position.z,a=Math.abs(r.position.x)<38,c=[...r.children].filter(v=>v instanceof H),l=c.find(v=>v.material===n.material&&Math.abs(v.position.z)<.001&&v!==n);if(!l||o<7)return;let u=l.scale.y,h=t()<.5?-1:1,d=l.scale.x*(i>9&&t()<.4?2:1),f=o/Math.round(o/3.43),p=t()<.46,g=r.position.z,x=r.position.x>0&&g>-55&&g<-9,_=t()<.76;for(let v of c){let{x:b,y:S,z:I}=v.position;if(v===n)continue;let N=h*b>i/2-d-.04&&I>-f-.02;if(v.material===n.material){p&&N&&S>s-u?pf(v,t,!0):a&&S>4&&Math.abs(b)<=i/2&&t()<.13&&pf(v,t,!1);continue}if(p&&(S>=s||S>s-u&&N)){v.visible=!1;continue}if(_&&v.material instanceof ce&&v.material.polygonOffset&&v.material.map&&v.geometry.type==="PlaneGeometry"&&(v.visible=!1),p&&S+v.scale.y/2>=s&&N&&v.scale.y>u+.2){let L=Math.min(u,v.scale.y-.13);v.scale.y-=L,v.position.y-=L*.5}}p&&Oy(r,i,o,s,h,d,f,t);let M=s+r.position.y,y=(v,b,S)=>new T(v,b,S).applyQuaternion(r.quaternion).add(r.position);if(t()<(a?.73:.42)){let v=y(-h*i*.27,s+.07,-o*.39),b=x?1.1+t()*1.2:2.2+t()*4.35;e.tree(v.x,v.y,v.z,b,!0)}if(a)for(let v=0;v<8;v++){let b=(t()-.5)*(i-.36),I=p&&h*b>i/2-d?s-u+.15:s+.34,N=.72+t()*1.29,L=y(b,I,-.17);if(e.cluster(L,N,!1,6),v%2===0)continue;let D=Math.floor(3+6*t()),C=y(b,I,.35),R=[L,C.clone()];for(let F=0;F<D;F++)C.x-=Math.sign(r.position.x)*.071,C.y=Math.min(M+.33,C.y)-.52,C.z+=t()*.37-.185,R.push(C.clone()),e.cluster(C,N*(1-.69*F/D),!1,4,1.72);e.vine(R)}}function Vy(r,e){for(let t of[1,-1]){let n=t>0?8.51:-16;for(let i=0;i<2;i++)for(let s=-86;s<92;s+=4.3+e()*6.7){let o=1.57+i*3.95+e()*1.93,c=t>0&&s<3.5&&s>-13?9.82+e()*2.93:11.75+e()*7.53;r.tree(n+t*o,-7.5,s,c,i>0||Math.abs(s)>56)}for(let i=-66;i<66;i+=1.43+e()*3.89){let s=e()<.21&&!(t>0&&i>-7&&i<9),o=new T(n,.04,i);s&&r.tree(o.x,o.y,o.z,1.86+e()*2.89,!0);for(let a=0;a<3;a++)r.cluster(o,.56+e()*1.1,!0,6),o.z+=.33+e()*.49;(s||e()<.37)&&(o.x-=.21*t,r.cluster(o,1.27,!0,5,1.65))}}}function mf(r){let e=new _e,t=df(e),n=se(991877);t.trackTree(7.84,-.85,1,1),t.trackTree(7.91,-12.84,1.15,-1);for(let i of r.children)i instanceof _e&&i.position.y===-7.5&&Math.abs(i.position.x)>17&&By(i,t,n);Vy(t,n);for(let[i,s,o]of[[7.5,-47.25,8.56],[7.72,-28.08,5.6],[7.89,24.63,8.92],[7.14,41.45,6.45],[-7.47,11.52,7.82],[-7.11,34.05,8.04],[2.6,-60.3,12.04],[-3.27,-62.6,9.34],[.35,-73,15.5],[3.87,58,9.58],[-4.63,63.2,11.32],[.08,70.1,14.5]])t.tree(i,-1.47,s,o);r.add(e)}var It=P(2039838,.89,.09),Xe=P(8601893,.87,.24),Ae=P(6705989,.69,.49),xf=P(11447190,.73,.24),Ta=P(9531471,.66,.43),sn=P(2697512,.68,.38),gf=P(7374980,.27,.46),wa=[It,Xe,Ta,sn,P(2638144,.81,.14)];function Pt(r,e,t,...n){let i=new Kt(n.map(s=>new T(...s)));r.add(new H(new yn(i,n.length*3,t,5),e))}function gi(r,e,t,n,i=.016){if(!(r.geometry instanceof Ne))return;let{width:s,height:o}=r.geometry.parameters,a=Math.max(8,Math.round(33*s)),c=[],l=[],u=[],h=n()*6;for(let f=0;f<=a;f++){let p=f/a,g=(p-.5)*s,x=qt.lerp(e,t,p),_=(.43*Math.sin(h+p*11)+n()-.52)*Math.min(.14,x*.65),M=Math.min(1,Math.max(.006,x+_));for(let y=0;y<3;y++){let v=M*y*.5,b=i*(.22+.35*Math.cos(p*17+h)+n()*.44);if(c.push(g,(.5-v)*o,Math.max(0,b)*(y*.5)**3),l.push(p,1-v),!f||!y)continue;let S=f*3+y;u.push(S-4,S-3,S-1,S-3,S,S-1)}}let d=new Se;d.setAttribute("position",new te(c,3)),d.setAttribute("uv",new te(l,2)),d.setIndex(u),d.computeVertexNormals(),r.geometry=d}function Aa(r,e,t,n,i){let s=new at(t.map(([c,l])=>new Y(c,l))),o=new Qt(s,{depth:i,bevelEnabled:!1}),a=new H(o,e);return a.position.z=n,r.add(a),a}function zy(r,e){for(let t of[-1,1]){let n=.554*t;for(let i=0;i<7;i++){if(e()<.32)continue;let s=.887+i*.118;Aa(r,gf,[[n,s],[n,s+.117],[n-t*.017,s+.104],[n-t*(.026+e()*.083),s+.026+e()*.081],[n-t*.017,s+.023]],.429,.004)}}for(let t=0;t<28;t++){let n=.009+e()**2*.061,i=Aa(r,t%3===0?Ae:gf,[[0,0],[n,n*.21],[n*.76,n*.47],[-n*.4,n*.83]],0,.003);i.position.set((e()-.5)*1.28,.004+e()*.004,.491+e()**3*.43),i.rotation.set(-Math.PI/2,.03*e(),e()*6)}}function ky(r,e,t,n){let i=e.filter(s=>s.position.y>.895&&s.position.y<1.75&&s.position.z>.305);for(let s of i)s instanceof H&&s.material.transparent&&(s.visible=!1);for(let s=0;s<3;s++){let o=.953+.268*s,a=de(r,-.548,o,.349),c=t&&s===1?-.19:-.028*n(),l=Array.from({length:12},()=>n()<(t?.82:.52));for(let u of i){let h=u.position;if(!(h.y<o-.066||h.y>o+.202||Math.abs(h.x)>.548||!u.visible)){if(Math.abs(h.z-.367)<.001){let d=Math.round(h.x/1.1*12+5.5);(l[d]||c<-.1)&&(u.visible=!1)}else h.z>.45&&n()<.62?u.visible=!1:u instanceof H&&u.geometry instanceof Ne&&(t&&s!==2?u.visible=!1:s===1&&gi(u,1,.1,n,.005));h.sub(a.position),a.add(u)}}a.rotation.set(c*1.46,0,c);for(let u=0;u<5;u++){let h=.017+n()*.032;m(a,Ae,n()*1.03+.026,.011,.037,h,.008,.06,0,n()*.41)}}m(r,sn,0,1.322,.276,1.112,.856,.009);for(let s=-5;s<=5;s++){let o=s*.102;m(r,Ae,o,1.307,.288,.009,.788,.018);for(let a of[1.07,1.36,1.612])m(r,It,o+.021,a,.282,.014,.057,.004)}for(let s=0;s<(t?6:2);s++){let o=n()*.931-.47,a=1.63-n()*.59;Pt(r,wa[s%5],.004+n()*.004,[o,1.738,.386],[o+.013,1.662,.379],[o+.042,a+.01,.449],[o+.008,a-.065,.469],[o-.029,a-.043,.489]),w(r,Ta,o-.029,a-.043,.489,o-.041,a-.04,.493,.003)}zy(r,n)}function Gy(r,e){m(r,It,0,.496,.278,1.192,.807,.011);for(let n of[-1,1]){m(r,Ae,.596*n,.478,.349,.028,.805,.185),m(r,Xe,.579*n,.478,.437,.048,.819,.021);for(let i=0;i<6;i++)m(r,It,.58*n,.146+i*.126,.448,.018,.048,.006)}m(r,Ae,0,.105,.351,1.18,.037,.152),m(r,Ae,0,.858,.408,1.164,.042,.038);for(let n=0;n<17;n++){let i=-.504+n*.026;m(r,sn,i,.536,.307,.017,.477,.04)}for(let n=0;n<10;n++){let i=.339+n*.044;w(r,Ae,-.521,i,.342,-.075,i,.342,.012);let s=n%2?.448:0;n!==9&&Pt(r,Ta,.009,[s-.521,i,.342],[s-.541+n%2*.04,i+.023,.342],[s-.521,i+.044,.342])}let t=de(r,.257,.554,.309);w(t,sn,0,0,-.015,0,0,.007,.214,32);for(let n=0;n<7;n++){if(n===5)continue;let i=de(t,0,0,.022);i.rotation.z=n*Math.PI*2/7,m(i,Ae,.098,.014,0,.167,.055,.012,.41,0,.17)}w(t,Xe,0,0,0,0,0,.061,.051,14);for(let n=1;n<=6;n++){let i=new H(new gr(n*.035,.0036,5,28,n===6?Math.PI*1.63:Math.PI*2),Ae);i.position.z=.064+n*.001,t.add(i)}for(let n=0;n<5;n++){let i=n*2*Math.PI/5;w(t,Ae,0,0,.071,.21*Math.cos(i),.21*Math.sin(i),.071,.005)}m(r,sn,.048,.216,.31,.846,.128,.048);for(let n=0;n<5;n++){let i=.453-n*.037;m(r,Ta,i,.217,.347,.013,.041,.026),Pt(r,wa[n],.007,[i,.22,.348],[i,.186,.39],[i-.044,.125,.414],[i-.108,.137,.391],[i-.112,.211+e()*.12,.369])}for(let n=0;n<7;n++){let i=.539-n*.013;Pt(r,wa[n%5],.005,[i,.84,.329],[i-.033,.795,.389],[i-.19,.789-e()*.07,.445],[i-.41,.45+e()*.24,.499],[i-.467,.434+e()*.19,.475])}}function Hy(r,e,t){let n=de(r,-.602,.087,.45,-.103);n.rotation.z=-.064,Aa(n,e,[[0,0],[1.181,0],[1.175,.064],[.9,.079],[.885,.055],[.821,.116],[.786,.082],[.69,.093],[.603,.1],[.52,.119],[.434,.226],[.423,.163],[.336,.275],[.343,.231],[.243,.352],[.24,.498],[.201,.524],[.214,.598],[.174,.611],[.15,.78],[0,.78]],0,.021);for(let s of[.14,.684])w(n,Xe,0,s-.052,.015,0,s+.05,.015,.016),m(n,Xe,.038,s,.027,.071,.041,.01),w(n,sn,.055,s,.029,.055,s,.04,.008);for(let s=0;s<9;s++){let o=.132+s*.083;m(n,It,o,.046,.023,.062,.009,.003)}for(let s=0;s<10;s++){let o=.2+t()*.37,a=.005+t()*.017;m(n,Xe,.053+t()*.112,o,.022,a,.011,.006,0,0,t()*1.6)}let i=de(r,.231,.099,.543);i.rotation.set(-.51,-.13,-.105);for(let s=-3;s<=3;s++)m(i,Ae,0,s*.018,0,.578,.006,.012,0,t()*.04);for(let s=-2;s<=2;s++)m(i,Xe,s*.131,0,.004,.013,.134,.018)}function yf(r,e){let t=r.position.z===4.55,n=r.children.slice(),i=xf;for(let s of n){if(!(s instanceof H))continue;let{x:o,y:a,z:c}=s.position;s.geometry instanceof Ne&&Math.abs(o)>.6&&(a<1||t?s.visible=!1:gi(s,.32,.85,e,.004)),a===.481&&(i=s.material),a>.112&&a<.89&&c>.3&&((t||s.geometry instanceof Ne&&a>.665)&&(s.visible=!1),!t&&a===.421&&(s.rotation.x=.89),!t&&Math.abs(a-.619)<.008&&(s.visible=!1)),a===1.794&&(t?s.visible=!1:gi(s,.92,.39,e,.005))}if(ky(r,n,t,e),t){Gy(r,e),Hy(r,i,e),m(r,Ae,0,1.793,.462,1.165,.101,.012),m(r,It,0,1.793,.471,.924,.059,.008);for(let s=0;s<22;s++)m(r,Xe,s*.039-.417,1.793,.478,.006,.062,.007,0,0,e()-.5)}else{m(r,sn,.266,.692,.534,.155,.209,.005);for(let s=0;s<3;s++)Pt(r,wa[s],.005,[.437,.626,.501],[.438,.564,.551],[.45-s*.024,.425,.559],[.442-s*.029,.36+e()*.12,.512]);m(r,Ae,-.214,.709,.447,.645,.208,.011);for(let s=0;s<7;s++)m(r,sn,-.212,.631+s*.024,.454,.505,.009,.007)}}function _f(r,e){let t=r.position.z>0,n=de(r,-.309,.127,.302,t?-.145:-.074);for(let i of r.children.slice()){if(!(i instanceof H))continue;let{x:s,y:o,z:a}=i.position;i.geometry instanceof Ne?gi(i,t?.78:.24,.12,e,.009):o===.376||o===.598?(i.position.sub(n.position),n.add(i)):o===.909&&s>0||o===.552?i.visible=!1:o===.58&&(i.scale.y=.43,i.position.y=.852),o===.651&&(i.rotation.z=.098),Math.abs(s)>.324&&o<.69&&t&&s<0&&(i.visible=!1)}if(m(r,sn,0,1.042,0,.64,.058,.553),m(r,sn,0,.533,-.266,.64,1.005,.028),m(r,sn,.307,.527,0,.031,.994,.542),m(r,Ae,-.307,.83,0,.034,.39,.552),m(r,Xe,-.311,.526,.25,.022,.986,.039),m(r,Ae,-.31,.52,-.239,.026,.958,.068),m(r,sn,0,.542,.014,.53,.197,.477),w(r,It,.141,.908,.284,.141,.908,.289,.084,24),Pt(r,Xe,.012,[.219,.956,.299],[.125,.999,.319],[.052,.904,.336],[.102,.836,.345],[.181,.842,.358]),!t)m(r,Ae,-.307,.361,0,.032,.557,.547);else{let i=de(r,-.318,.077,-.217,-.15);Aa(i,Ae,[[0,0],[.436,0],[.436,.067],[.32,.144],[.296,.112],[.166,.23],[.128,.216],[.04,.329],[0,.293]],0,.008).rotation.y=-Math.PI/2}for(let i=0;i<10;i++){let s=e()*.335-.216,o=e()*.265-.149,a=.132+Math.floor(i/4)*.071,c=de(r,s,a,o,e()*2);w(c,i%2?Xe:Ae,-.052,0,0,.047,0,0,.034,10),w(c,xf,-.057,0,0,-.052,0,0,.032,10),w(c,It,-.059,.014,0,-.057,.014,0,.009,8)}n.rotation.z=-.1,n.rotation.x=.06}var Wy=P(2435625,.57,.22),Xy=P(1448215,.78,.04),qy=P(13023649,.58,.19);function Yy(r,e,t){e.visible=!1;let n=de(r,0,0,e.position.z,e.rotation.y);for(let i=0;i<8;i++){let s=(i-3.5)*.279;for(let o of[-.143,.086])if(t()<.17){for(let a of[-1,1]){m(n,Ae,s+a*.116,o,.006,.012,.182,.009);for(let c=0;c<3;c++)m(n,Xe,s+a*.071,o-.062+c*.053,.004,.017,.028,.008)}Pt(n,It,.006,[s-.087,o+.086,.01],[s-.08,o-.12,.062],[s+.068,o-.154,.105],[s+.09,o+.05,.009])}else{m(n,t()<.31?Xy:Wy,s,o,.006,.269,.216,.012);for(let a=-3;a<=3;a++)m(n,It,s,o+a*.029,.013,.261,.003,.003)}m(n,Ae,s,.265,.005,.273,.028,.011)}}function $y(r,e,t,n){let{width:i,height:s}=e.geometry.parameters,o=i*.5,a=s*.5,c=de(r,0,0,e.position.z,e.rotation.y),l=e.position.z>0?1:-1,u=l*(o-.135),h=-a+.092;for(let[d,f]of[[l*o,h-.046],[u-l*.2,-a],[u-.26*l,h+.27]]){let p=u,g=h;for(let x=1;x<=7;x++){let _=u+(d-u)*x/7+(t()-.5)*.017,M=h+(f-h)*x/7+(t()-.5)*.017;w(c,It,p,g,.003,_,M,.003,.003,4),x%3===0&&w(c,Ae,_,M,.003,_-.053*l,M+.011,.003,.002,4),p=_,g=M}}for(let d=0;d<12;d++){let f=.008+.03*t();m(c,d%4?Ae:qy,u+(t()-.5)*.085,h+(t()-.5)*.048,.003,f,.009,.008,0,0,t()*2)}!n&&t()<.4&&gi(e,1,.34+t()*.34,t,.004)}function Zy(r,e,t){let n=r.children.slice(),i=n.find(_=>_ instanceof H&&_.geometry instanceof Ne);if(!(i instanceof H))return;let s=i.geometry.parameters.width+.063,o=i.geometry.parameters.height+.062,a=!t&&r.position.z===5.7,c=Math.abs(r.position.x)===1.66,l=s*.35,u=a?.18:.016+e()*(t?.101:.13),h=de(r,0,0,0),d=0;for(let _ of n)if(_ instanceof H){if(_.position.y>o/2+.095){_.geometry.type==="BoxGeometry"?_.position.x>0&&(d=_.position.y):_.position.x>0&&(_.visible=!1);continue}h.add(_),_.geometry instanceof Ne&&(c?Yy(h,_,e):$y(h,_,e,a))}h.rotation.set(a?.042:e()*.053,a?-.48:(e()-.5)*.183,-u,"YXZ");let f=new T(-l,o/2+.036,0);h.position.copy(f).sub(f.clone().applyQuaternion(h.quaternion)),h.updateMatrix();let p=new T(l,o/2+.051,0).applyMatrix4(h.matrix),g=d-.195;w(r,Xe,l,d,0,l+.041,g,.024,.02),w(r,Ae,l+.041,g,.024,l+.051,g-.073,.036,.012),Pt(r,It,.014,[l-.032,d,0],[l-.025,g-.026,.076],[p.x+.019,p.y+.289,p.z*.91],p.toArray());let x=p.clone().add(new T(-.036,-.076,.057));if(Pt(r,Xe,.007,[l,g,.032],[l-.12,g-.24,.099],[p.x-.158,p.y+.191,p.z+.014],x.toArray()),m(h,Xe,l,o/2+.019,0,.202,.033,.128,0,0,.062),a){Pt(r,It,.005,[l+.048,g,.029],[l+.108,g-.192,.022],[l+.118,g-.304,.006],[l+.067,g-.354,.02]);for(let _ of[-.012,.01])w(r,Ae,l+.067,g-.354,.02,l+.056+_,g-.398,.04+.5*_,.002);m(h,Xe,l-.023,-o/2-.033,.104,.645,.014,.02,0,0,-.107);for(let _=0;_<3;_++){let M=.531+.138*_;w(h,Ae,M,-o/2-.012,.08,M,-o/2-.033,.109,.009)}}}function jy(r,e){let t=r.children.find(i=>i.position.y>.36);if(!(t instanceof H))return;let n=de(r,0,0,0);for(let i of r.children.slice())if(!(i===n||i===t)&&(n.add(i),i instanceof _e)){for(let o of i.children)if(o.position.z===.008)if(o.scale.x<.005)o.visible=!1;else{let a=e()<.5?.11:-.19,c=o.scale.y;o.position.set(Math.sin(a)*c/2,-Math.cos(a)*c/2,.009),o.rotation.set(0,0,a)}let s=de(i,0,0,.012);Pt(s,It,.003,[.007,.256,0],[.046,.199,.001],[.051,.132,0],[.092,.103,0],[.083,.079,0])}n.rotation.z=.135+e()*.22,n.position.x=.25*Math.sin(n.rotation.z),n.position.y=.25*(1-Math.cos(n.rotation.z))}function Jy(r,e){for(let t of r.children){if(!(t instanceof _e))continue;let n=t.children.filter(s=>s instanceof H),i=n.filter(s=>s.geometry.type==="BufferGeometry"&&s.position.y===0);for(let s of i){let o=s.position.x,a=n.filter(l=>l.position.y===.68&&Math.abs(l.position.x-o)<.16),c=e();if(c<.34){s.visible=!1;for(let l of a)l.visible=!1;for(let l of[-1,1])m(t,Ae,o+l*.133,.412,.243,.031,.017,.196,e()*.33,0,0),w(t,Xe,o+l*.079,.404,.22,o+l*.079,.441,.22,.012,6);if(e()<.52){let l=s.clone();l.visible=!0,l.rotation.set(.031,e()*.5,0),l.scale.set(.79,.11,.56),l.position.set(o,-.018,.086),t.add(l)}}else if(c<.81){let l=s.geometry.clone(),u=l.attributes.position,h=e()*7;for(let d=0;d<u.count;d++){let f=u.getX(d),p=u.getY(d),g=u.getZ(d),x=.508+.037*Math.sin(51*f+h)+f*.181;p>x&&u.setXYZ(d,f,x+.067*(p-x),.084+.024*Math.cos(15*f+h)+.08*g)}l.computeVertexNormals(),s.geometry=l;for(let d of a)d.visible=!1;s.rotation.y=(e()-.5)*.193}}for(let s of n)if(s.position.y===.618&&e()<.55){s.visible=!1;let o=s.position.x;for(let a of n)a.position.x!==o||a.position.y<.49||a.position.y>.56||(a.material=Xe,e()<.4&&(a.visible=!1))}}}function Ky(r,e,t){let n=de(r,0,.684,0),i=e()<(t?.43:.18);for(let s of r.children.slice())if(s!==n&&!(s instanceof H&&(Math.abs(s.position.x)>.915||s.position.y<.64))){if(s.position.y-=.684,n.add(s),i){s.visible=!1;continue}if(s instanceof _e){for(let o of s.children.slice())if(o instanceof H)if(o.geometry instanceof Ne){let a=e()<.21?.32:.035;gi(o,.018+e()*a,.037+e()*a,e,.033);let c=o.position.x;for(let l=0;l<6;l++){let u=.01+e()*.047;m(s,l%2?Xe:Ae,c+(e()-.5)*.73,.43-e()*.923,.023,u,.1*e()+.017,.003,0,0,e()*.21)}}else o.position.z===.012&&(o.material=e()<.5?Ae:P(9011819,.82,.21))}}if(i){m(r,Ae,0,.717,0,1.893,.053,.094);let s=e()<.5?-.923:.923;m(r,Xe,s*.51,1.927,0,.995,.054,.101,0,0,.458*Math.sign(s)),Pt(r,Ae,.009,[s,1.91,.036],[s*.88,1.55,.063],[s*.77,.991,.013],[s*.87,.741,.02])}else n.rotation.set((e()-.5)*.172,0,-.014-e()*.079),n.position.y-=.014}function Qy(r,e){r.clear(),r.position.set(r.position.z>0?.405:-.184,.017,r.position.z>0?7.5:-2.337),r.rotation.set(0,r.position.z>0?.094:Math.PI*.5,0),w(r,Ae,0,0,0,0,0,.771,.007);for(let t=0;t<6;t++){let n=(e()-.5)*.224;Pt(r,t%2?Xe:Ae,.003,[0,0,.081],[n*.34,e()*.039,.316],[n*.84,e()*.011,.52],[n,0,.624+e()*.076])}Pt(r,Xe,.012,[0,0,.745],[0,.002,.819],[.036,0,.849],[.067,0,.83],[.071,0,.795])}function vf(r,e){let t=se(e?5793:5109);for(let n of r.children.slice()){let{x:i,y:s,z:o}=n.position;n instanceof _e?s>2.3?s===2.78?jy(n,t):Zy(n,t,e):Math.abs(i)===.28?yf(n,t):Math.abs(i)===.258?_f(n,t):s===.016?Qy(n,t):i===0&&s===0&&n.rotation.y===Math.PI/2&&(n.children.some(a=>a instanceof _e&&a.position.y===1.436)?Ky(n,t,e):Jy(n,t)):!e&&n instanceof H&&((o===-3.97||s===.029)&&(n.visible=!1),o===5.166&&gi(n,.083,.51,t,.012))}}function Mf(r){let e=r.getObjectByName("\u9AD8\u5186\u5BFA\u30FB\u99C5\u8A2D\u5099");e instanceof _e&&vf(e,!1);for(let t of r.children)t instanceof _e&&t.position.x===-12.075&&vf(t,!0),t instanceof H&&(t.position.y===.002&&t.scale.x===.086&&t.scale.z===.001&&(t.visible=!1),t.position.y===.003&&t.scale.x===.0016&&(t.visible=!1))}var qe=P(6108198,.83,.2),Ce=P(3417121,.83,.2),Li=P(9128747,.83,.2),Ke=P(2301725,.83,.2),Sf=P(11838086,.83,.2),rn=P(8878180,.65,.38),Ea=P(6178107,.91,0),e_=new ce({color:4743514,roughness:.23,metalness:.32,side:ke,transparent:!0,opacity:.67,depthWrite:!1,forceSinglePass:!0}),t_=new ce({roughness:.83,metalness:.27,side:ke,vertexColors:!0});function Ft(r,e,t,n,i,s,o,a,c=!1){let l=Math.max(3,Math.ceil(s*10)),u=Math.max(3,Math.ceil(o*12)),h=new Ne(s,o,l,u),d=h.attributes.position,f=new Float32Array(d.count),p=new Float32Array(d.count*3),g=Array.from({length:Math.ceil(s*o*2.5+a)},()=>({x:s*(e()-.5),y:o*(e()-.5),width:.06+e()**2*.48,height:.11+e()*.39})),x=new pe;for(let v=0;v<d.count;v++){let b=d.getX(v),S=d.getY(v),I=v%(l+1),N=Math.floor(v/(l+1)),L=.065+.18*a+e()*.19;for(let O of g){let z=(b-O.x)/O.width,B=(S-O.y)/O.height;L+=Math.max(0,1-z*z-B*B)*(.5+a*.59)}let D=I===0||N===0||I===l||N===u;D&&(L+=e()*.24),f[v]=L;let C=c?.206*(1-(b/1.42)**6):0,R=Math.min(.13,.013+L**4*.05),F=D?.009:.051;d.setXYZ(v,b+(e()-.5)*F,S+(e()-.5)*F,C+(e()-.52)*R);let E=!c&&(Math.abs(n+S-.445)<.13||Math.abs(n+S-2.323)<.039);x.set(E?15173416:c?11909291:15591113),x.lerp(Li.color,Math.min(1,L**2.2*1.29)),x.lerp(Ce.color,Math.min(1,Math.max(0,L-.71)*2.25)),x.multiplyScalar(.74+e()*.36).toArray(p,v*3)}let _=h.index,M=[];for(let v=0;v<_.count;v+=3){let b=_.getX(v),S=_.getX(v+1),I=_.getX(v+2);f[b]+f[S]+f[I]<3.28-.77*a&&M.push(b,S,I)}h.setIndex(M),h.setAttribute("color",new te(p,3)),h.computeVertexNormals();let y=new H(h,t_);return y.position.set(t,n,i),c&&(y.rotation.x=-Math.PI/2),r.add(y),y}function Ca(r,e,t,n,i,s,o,a){for(let c of[-1,1]){if(e()>.41+a)continue;let l=new at;l.moveTo(-s/2,0),l.lineTo(s/2,0);let u=Math.ceil(s*14);for(let d=u;d>=0;d--){let f=d/u,p=a*(.13+(f-.5)**2*2.2)+.22*e()**3;l.lineTo((f-.5)*s,-c*o*Math.min(.463,p))}l.closePath();let h=new H(new Zn(l),e_);h.position.set(t,n+c*o/2,i),r.add(h)}}function n_(r,e,t){for(let n of[-1,1])m(r,Ce,n*1.31,-.115,0,.148,.229,19.45),m(r,qe,n*1.407,-.049,0,.056,.074,19.5),w(r,Ke,n*.937,-.202,-9.6,n*.937,-.202,9.6,.053);for(let n=-9;n<=9;n++)m(r,qe,0,-.143,n,2.623,.126,.117),(t<2||e()>.38)&&m(r,P(4340784,.91,0),0,-.052,n,2.62,.092,.992);for(let n of[-6.65,6.65]){for(let i of[-1,1]){let s=n+i*.978;w(r,Ce,-.883,-.695,s,.883,-.695,s,.096,10);for(let o of[-1,1])w(r,qe,o*.498,-.695,s,o*.631,-.695,s,.41,18),w(r,Ce,o*.632,-.695,s,o*.677,-.695,s,.303,16),w(r,Li,o*.79,-.695,s,o*.926,-.695,s,.137,10),m(r,Ce,o*.849,-.584,s,.197,.269,.351)}for(let i of[-1,1])m(r,qe,i*.878,-.531,n,.22,.238,2.72),w(r,Ce,i*.78,-.54,n,i*.78,-.192,n,.233)}for(let n=-3;n<=3;n++){let i=e()*.138;m(r,n%2?Ce:qe,0,-.413-i,n,2.21,.405,.974,0,0,i-.05);for(let s=0;s<6;s++)m(r,Ke,1.102,-.456+s*.043-i,n,.023,.024,.766)}}function i_(r,e,t){for(let i=-9;i<=9;i++){let s=t===2&&i<-1;if(s&&e()<.47)continue;let o=de(r,0,s?.22+e()*.74:2.38,i);s&&(o.rotation.z=e()*.48-.24);for(let a of[-1,1])w(o,qe,a*1.411,0,0,a*1.135,.145,0,.044,6),w(o,Ce,a*1.135,.145,0,a*.758,.201,0,.042,6);m(o,qe,0,.202,0,1.558,.073,.078)}for(let i of[-1,1])t<2&&m(r,Ce,i*.792,2.526,0,.085,.108,19.5),w(r,Li,i*1.383,2.381,t<2?-9.7:-.94,i*1.383,2.381,9.732,.045);for(let i=-6;i<=6;i++)t===2&&i<0||(t>0||i<0)&&e()<.23+.146*t||Ft(r,e,0,2.412,i*1.5,2.844,1.498,.45+.2*t,!0);if(t===2)return;let n=de(r,0,2.582,0);m(n,Ce,0,.044,0,1.794,.123,4.364);for(let i=-13;i<=13;i++)e()>.79||m(n,qe,0,.158,i*.155,1.822,.128,.046,e()*.46);if(t===1){m(r,Ke,0,2.648,5.34,1.657,.092,1.917);for(let i of[-1,1])w(r,Ce,i*.246,2.699,5,i*.246,3.06,6.242,.041),w(r,Li,i*.246,3.06,6.242,.426+i*.246,2.89,5.088,.034);w(r,Ke,-.271,2.967,5.04,1.215,2.785,5.091,.034)}}function s_(r,e,t,n,i){let s=n?.94:2.34;for(let o=-3;o<=3;o++){let a=t+o*.439;if(e()>.78)continue;let c=e()<.13+i*.4,l=de(r,a,c?.119:.386,c?-.8:-.367);c&&l.rotation.set(-.31,.14,e()-.52),m(l,qe,0,0,0,.425,.062,.526),e()>.34&&ue(l,Ea,0,.071,0,.409,.103,.479,.039),m(l,Ea,0,.298,.213,.414,.536,.091,.11),o%2===0&&!c&&m(r,Ce,a,.174,-.49,.054,.351,.044)}m(r,Ce,t,.321,-.387,3.201,.116,.203),m(r,qe,t,.692,0,3.11,.068,.077);for(let o of[-1,1]){let a=t+o*1.487;w(r,rn,a,.323,-.571,a+(e()-.5)*.182,s,-.556,.023),m(r,Ce,a,s/2,0,.058,s,.071)}if(!n){if(m(r,Ke,t,1.886,0,3.039,.061,.067),e()>.19){m(r,Ce,t,1.288,0,.043,1.149,.044,0,0,(e()-.5)*.076);for(let o of[-1,1])Ca(r,e,t+o*.746,1.289,.003,1.46,1.149,e()*.79)}if(e()>.4){let o=e()**3*.43;w(r,rn,t-1.51,1.016,.026,t+1.51,1.016-o,.026,.013)}w(r,qe,t-1.63,2.233,-.69,t+1.63,2.233,-.69,.027);for(let o of[-1,1])w(r,Ce,t+o*1.51,2.225,-.69,t+o*1.51,2.392,-.048,.023);for(let o=-3;o<=3;o++){if(e()>.61)continue;let a=t+o*.416,c=1.845+.095*e();if(m(r,Sf,a,(c+2.24)*.5,-.69,.024,2.24-c,.012),!(e()>.71)){for(let l of[-1,1])w(r,rn,a,c,-.69,a+.065*l,c-.109,-.69,.012,5);m(r,rn,a,c-.109,-.69,.132,.022,.019)}}}}function r_(r,e,t,n,i){for(let s of[-1,1]){if(m(r,qe,t+s*.686,1.024,0,.054,2.043,.079),n||e()<i*.66)continue;let o=e(),a=o<.31?.463:o<.48?.166:0,c=de(r,t+s*(.33+a),.016,a?-.078:.012);o>.66&&i>.37&&(c.rotation.x=-.14-.39*e(),c.rotation.z=s*.027),Ft(c,e,0,.424,0,.638,.808,i),Ft(c,e,0,1.899,0,.638,.189,i);for(let l of[-1,1]){let u=l*.268;m(c,l===s?qe:Ce,u,1.01,0,.099,2.008,.048),m(c,Ke,l*.315,1.01,.018,.017,2.008,.039)}for(let l of[.822,1.81])m(c,Ke,0,l,.006,.447,.057,.065);Ca(c,e,0,1.31,.007,.446,.983,.27+e()*.48),m(c,rn,s*.28,.898,.039,.023,.138,.012),m(c,Ce,0,.036,0,.628,.061,.042)}m(r,Ce,t,2.045,0,1.442,.065,.09),m(r,rn,t,.011,.019,1.418,.037,.116),n||Ft(r,e,t,2.214,.043,1.334,.321,i)}function o_(r,e,t){let n=[.35,.59,.85][t];for(let i of[-1,1]){let s=de(r,i*1.421,0,0,i*Math.PI/2);for(let o of[-5,0,5]){let a=t===2&&o*i>0;if(s_(s,e,o,a,n),Ft(s,e,o,.338,.042,3.596,.663,n),!a){Ft(s,e,o,2.136,.042,3.592,.467,n);for(let c of[-1,1])Ft(s,e,o+c*1.642,1.294,.041,.287,1.211,n)}e()<.72&&Ft(s,e,o-.44,.297,.064,1.422,.098,n).rotation.set(.144,.066,-.225)}for(let o of[-7.5,-2.5,2.5,7.5]){let a=t===2&&o*i>0;r_(s,e,o,a,n)}for(let o of[-1,1]){let a=o===-i&&t===0,c=o*8.977;if(Ft(s,e,c,.361,.042,1.538,.711,n),!(t===2&&o===i)){for(let l of[-1,1]){let u=c+l*.592;m(s,Ce,u,1.194,0,.088,2.358,.068),Ft(s,e,u,1.347,.045,.325,1.277,n)}Ft(s,e,c,2.168,.041,1.536,.442,n),Ca(s,e,c,1.335,.003,.857,1.251,a?.67:.23);for(let l of[.718,1.956])m(s,Ke,c,l,0,.937,.061,.094);a&&m(s,rn,c+o*.542,1.044,.073,.043,.23,.041)}}for(let o=-9;o<=9;o++){let a=-o*i,c=t===2&&a<-1,l=c?.474+.893*e():2.284;if(Math.abs(o)%5===2&&!c||o%5===0&&!c)continue;let u=c?.36*(e()-.5):0;m(s,qe,o,.327,-.047,.049,.651,.091),c?m(s,qe,o,l*.5,-.047,.061,l,.084,u):m(s,qe,o,2.11,-.047,.049,.443,.091)}}}function a_(r,e){let t=de(r,0,0,9.748);ue(t,Ce,0,2.329,.017,2.855,.493,.343,.131),ue(t,Ke,0,2.303,.127,2.662,.372,.185,.089),ue(t,qe,0,.132,.037,2.745,.25,.37,.108),ue(t,Ce,0,.755,.048,2.677,.189,.341,.076),Ft(t,e,0,.424,.223,2.726,.653,.273),m(t,Ke,0,.817,.227,2.609,.104,.057),m(t,Li,0,1.482,.159,.064,1.272,.086,0,0,-.027),m(t,rn,0,1.482,.213,.032,1.278,.018,0,0,-.027);let n=ie(640,118,s=>{s.fillStyle="#242320",s.fillRect(0,0,640,118),k(s,"\u30AF\u30CF E233 - 27",320,58,78,"#c3b692");for(let o=0;o<1772;o++)s.fillStyle=o%2?"#271d1b98":"#73402279",s.fillRect(e()*640,e()*118,e()**4*18,e()*9)});Ue(t,n,-.718,.723,.263,.683,.126,0,0,-.046),ue(t,Ke,0,2.348,.231,1.455,.263,.049,.018);for(let s=0;s<5;s++)m(t,Ce,0,2.25+s*.046,.258,1.384,.017,.006);for(let s of[-1,1]){ue(t,qe,s*1.35,1.28,.017,.187,2.391,.328,.083),m(t,Ke,s*1.255,1.484,.164,.061,1.398,.083),m(t,rn,s*1.389,1.401,.146,.056,1.744,.042,0,0,s*.035);let o=s*1.007;ue(t,rn,o,2.319,.221,.431,.201,.079,.038),m(t,Ke,o,2.319,.262,.38,.167,.024);for(let a of[-1,1])w(t,Li,o+a*.091,2.319,.268,o+a*.091,2.319,.306,.073,14),w(t,Ke,o+a*.091,2.319,.304,o+a*.091,2.319,.309,.058,14),s>0&&w(t,rn,o+a*.091,2.319,.308,o+a*.091,2.319,.315,.027,10);Ca(t,e,s*.633,1.491,.164,1.209,1.277,s>0?.86:.45),w(t,Ce,s*.746,.832,.249,s*.41,s>0?1.226:.891,.278,.018),m(t,Ke,s*.489,s>0?1.172:.938,.287,.702,.034,.027,0,0,s>0?.151:-.073),m(t,qe,s*.863,-.314,.056,.876,.447,.225,.193,0,-.147*s),w(t,Ce,s*.682,-.139,.11,s*.476,-.546,-.03,.042),w(t,Ke,s*.51,-.55,0,s*.281,-.326,.088,.024)}let i=[1.252,1.926,.203];for(let s=1;s<=12;s++){let o=s/12,a=[1.252-.176*Math.sin(o*4.14),1.926-o*1.123,.203+.23*o*o];w(t,Ke,i[0],i[1],i[2],a[0],a[1],a[2],.015,6),i=a}for(let[s,o]of[[-.983,2.31],[-1.056,2.274]])w(t,qe,s,o,.285,s+.052,o-.11,.383,.009,5),w(t,Ke,s+.052,o-.11,.383,s+.061,o-.412,.341,.009,5);m(t,Ce,0,-.175,.203,.563,.354,.632),m(t,qe,0,-.194,.536,.686,.329,.197,.034,0,-.102),m(t,Ke,0,-.171,.635,.39,.082,.024),m(t,Ce,0,.777,-.281,2.422,.116,.646),m(t,Ke,.43,.897,-.351,1.283,.207,.289,-.263);for(let s=0;s<4;s++)w(t,rn,.086+.202*s,.961,-.415,.086+.202*s,1.048,-.426,.055,10);w(t,qe,.648,0,-1.07,.648,.66,-1.07,.062),ue(t,Ea,.648,.638,-1.07,.571,.157,.527,.057),ue(t,Ea,.648,1.022,-1.32,.507,.773,.153,.059,-.256);for(let s of[-1,1])Ft(t,e,s*.881,.569,-1.578,.982,1.123,.53),m(t,Ce,s*.415,1.145,-1.574,.084,2.284,.084)}function bf(r,e,t){let n=de(r,0,0,9.682*t);for(let i of[-1,1]){Ft(n,e,i*.951,1.171,0,.913,2.321,.72),m(n,Ce,i*.508,1.102,0,.123,2.21,.119);for(let s=0;s<3;s++)m(n,Ke,i*.628,1.09,(.072+s*.094)*t,.098,2.239,.051)}m(n,Ce,0,2.217,0,1.281,.171,.166),m(n,qe,0,-.143,0,.565,.312,.688)}function Tf(r){let e=se(217033),t=de(r,-5.99,0,-12.25);for(let n=0;n<3;n++){let i=de(t,0,-.06*n,-20*n);i.rotation.z=[0,-.017,.042][n],n_(i,e,n),i_(i,e,n),o_(i,e,n),n===0?a_(i,e):bf(i,e,1),n!==2&&bf(i,e,-1);for(let s=0;s<166;s++){let o=(e()-.5)*2.586,a=(e()-.5)*18.4,c=s%4===0?Sf:s%3?Li:Ce;m(i,c,o,e()*.04,a,.027+e()**3*.21,.024,.082+e()**4*.41,.016,e()*Math.PI,e()*.123)}}}var nu=P(3483680,.84,.21),Ur=P(8931622,.84,.21),wf=P(2502705,.63,.36);function c_(r,e){let t=r.position.x<0&&r.position.z<=0,n=Math.abs(r.position.z)>=50,i=e(),s=!n&&i<.22,o=s?t?.24:1.14+e()*.38:e()**2*.14,a=r.children.slice();for(let l of[-1,1]){let u=e(),h=s?u<.61:u<.27,d=de(r,l*1.087,.124,0),f=de(r,l*1.385,.041,0),p=!s&&u<.64,g=h&&e()<.36,x=h||p||e()<.74;for(let M of a){let y=l*M.position.x;if(M.parent!==r||y<=0||y>1.69||!(M instanceof H))continue;let v=y<1.091;M.material.emissiveIntensity>0&&(M.material=wf),v&&x&&(M.material.transparent||M.geometry.type==="PlaneGeometry")&&(M.visible=!1),!v&&g&&M.position.y>.092&&(M.visible=!1);let b=v?d:f;M.position.sub(b.position),b.add(M)}f.rotation.x=-o;let _=.142*Math.sin(o);if(f.position.y+=_,d.visible=!h,h){m(r,Ur,l*1.062,.159,0,.155,.087,.063);for(let M=0;M<3;M++){let y=l*(1.09-.63*e());w(r,Ur,l*1.1,.171,0,y,.046+.173*e(),-.157*e(),.013,5)}}else{let M=p?e()*(t?.22:1.32):0;d.position.y+=_-.083*(1-Math.cos(o)),d.position.z-=Math.sin(o)*.083,d.rotation.set(-o-M,-l*(p?.12*e():0),l*(.007+(p?.093:.008)*e()),"YXZ")}if(g)for(let M=0;M<5;M++){let y=l*(1.158+e()*.45);w(r,Ur,y,.066,.054,y+.081*e(),.14+.25*e(),-.095,.017,6)}else if(h||p){let M=new T(l*1.12,.041+_+.478*Math.cos(o),-.478*Math.sin(o)),y=new T(l*(1.1-.23*e()),.16,-.113),v=new T(l*(1-.74*e()),.035,-.23);w(r,nu,M.x,M.y,M.z,y.x,y.y,y.z,.012),w(r,nu,y.x,y.y,y.z,v.x,v.y,v.z,.012)}}if(n)return;let c=de(r,2.5,.085,0);for(let l of a)l.position.x<=1.69||l.parent!==r||(l.position.sub(c.position),c.add(l),l.scale.y===.69&&l.scale.x<.05&&e()<.32&&(l.visible=e()>.52,l.rotation.z=(e()-.5)*.58));c.rotation.x=-Math.min(1.5,o+e()**3*(t?.094:.56)),s&&(c.position.y+=.06),i>.91&&(c.visible=!1)}function l_(r,e,t){let n=e<0&&t<0,i=t%60?.152:-.152,s=5.99*e;function o(c,l){let u=4*c*(1-c),h=Math.sin(t*.41+e)*.51,d=l?5.04-(n?1.42:2.24)*u:4-(n?1.21:2.06)*u;return new T(s+i*(1-2*c)+h*u,d,t+c*30)}function a(c,l,u){w(r,nu,c.x,c.y,c.z,l.x,l.y,l.z,u,6)}for(let c=0;c<24;c++){let l=c/24,u=l+1/24;if(a(o(l,!0),o(u,!0),.022),c%4===0&&c>0){let h=o(l,!1);c===12&&!n&&(h.y+=.46),a(o(l,!0),h,.011),m(r,Ur,h.x,h.y,h.z,.055,.066,.095)}(n||c<8||c>=16)&&a(o(l,!1),o(u,!1),.017)}if(!n)for(let c of[-1,1]){let l=o(.5-c/6,!1);for(let u=0;u<2;u++){let h=l,d=c===1?3.26:2.29;for(let f=1;f<=14;f++){let p=f/14,g=new T(l.x+Math.sin(p*(u?8:4))*p*.214,l.y-d*p**1.49+u*p*.39,l.z+c*(1-Math.exp(-4*p))*(1.42-u*.31));a(h,g,u?.009:.017),h=g}}}}function Af(r){let e=se(49166),t=new Set;for(let n of r.children){let{x:i,y:s,z:o}=n.position;if(n instanceof _e&&Math.abs(i)===3.9&&s===0&&o%5===0&&Math.abs(n.rotation.y)===Math.PI/2&&(c_(n,e),(i>0?[-40,-35,-20,0,5,10,25,30,35]:[-35,-15,0,5,10,25,30,45]).includes(o))){n.visible=!1;for(let u of[-1,1])m(r,Ur,i,.027,o+u*1.39,.224,.053,.281),w(r,wf,i,.05,o+u*1.39,i,.102,o+u*1.39,.021)}if(!(n instanceof H)||!(n.geometry instanceof xn)||Math.abs(Math.abs(i)-5.99)>.16||s<4||s>5.04||![.008,.012,.018].includes(n.scale.x))continue;let a=Math.sign(i),c=30*Math.floor(o/30);c<-60||c>30||a<0&&c===30||(n.visible=!1,t.add(a+"/"+c))}for(let n of t){let[i,s]=n.split("/").map(Number);l_(r,i,s)}Tf(r)}var Ra=[[1,-44,-32],[1,-25,-15],[1,-12,10.8],[1,14,24],[1,29,45],[-1,-39,-33],[-1,-30,-21],[-1,-8,6],[-1,9,16],[-1,23,36],[-1,42,50]];function Na(r,e){return Ra.some(([t,n,i])=>t*r>0&&e>n&&e<i)}function Ef(r){let e=se(823),t=P(5850163,.81,.41),n=P(2565152,.82,.07),i=P(9520678,.8,.32);for(let s of[...r.children]){if(!(s instanceof H))continue;let{x:o,y:a,z:c}=s.position;if(a<3.12||a>4.36||Math.abs(o)>4.24)continue;let l=s.scale;a>4.1&&s.geometry.type==="BoxGeometry"&&l.x>4.19&&l.y<.06&&(Na(o,c)||e()<.19?s.visible=!1:e()<.31&&(s.rotation.x=(e()-.5)*.36,s.position.y+=.045));let u=Math.sign(o);if((Math.abs(o)>4.1||Math.abs(Math.abs(o)-2.24)<.001)&&l.z>90&&s.geometry.type==="BoxGeometry"){s.visible=!1;for(let d=-49;d<50;d+=2)Na(o,d)||m(r,s.material,o,a,d,l.x,l.y,1.998)}if(Math.abs(o)>2.77&&Math.abs(o)<3.15&&a<3.76&&l.z<5&&l.y<3){let d=Math.floor(c/4)*4+2;(Na(o,d)||Math.sin(d*19+u*63)>.35)&&(s.visible=!1)}a>3.94&&l.x>4&&l.z<.06&&Na(o,c)&&e()<.89&&(s.visible=!1)}for(let[s,o,a]of Ra){let c=s*3.27,l=a-o;for(let f=0;f<5;f++){let p=o+.15+e()*.8,g=s*(.7+f*.72),x=.24+e()*.89,_=.36+e()*.89,M=x/Math.sin(_),y=p+M*Math.cos(_);m(r,f===3?i:t,g,4.01-x/2,(p+y)/2,.45+e()*.23,.031,M,_,0,s*.053);for(let v=-2;v<=2;v++)w(r,t,g+v*.102,4.032,p,g+v*.102,4.032-x,y,.016,5)}let u=o+l*.56,h=s*(.16+e()*.3),d=new _e;d.position.set(s*2.96,3.03,u),d.rotation.x=h,d.rotation.y=s*.22,r.add(d),m(d,t,0,0,0,.19,.085,2.51),w(d,P(11447189,.72),-.055,-.065,-1.206,-.055,-.065,1.206,.022);for(let f of[-1,1]){let p=new T(0,.025,f*1.12).applyEuler(d.rotation).add(d.position);w(r,n,p.x,p.y,p.z,c,4.067,p.z+.18,.014),m(d,i,0,-.051,1.218*f,.19,.089,.046)}for(let f=0;f<4;f++){let p=1.53+e()*(l*.63),g=o+.35+e()*(l-p-.4),x=(f<2?4.078:1.3)*s,_=.46+e()*(f<2?2.09:.72),M=Array.from({length:8},(y,v)=>{let b=v/7;return new T(x+.35*Math.sin(b*3.1+f)*4*b*(1-b),(f<2?4.06:3.31)-_*b*(1-b)*4,g+p*b)});r.add(new H(new yn(new Kt(M),14,.009+.009*e(),5),n))}}}function Cf(){let r=document.createElement("canvas");r.width=r.height=1024;let e=r.getContext("2d"),t=se(2618),n=(a,c,l,u,h,d)=>{e.lineWidth=h,e.strokeStyle=d,e.beginPath(),e.moveTo(a,c),e.quadraticCurveTo(.62*a+.38*l,.38*c+.62*u,l,u),e.stroke()};function i(a){e.fillStyle="#ebedc8",e.beginPath(),e.moveTo(256,457);for(let c of[-1,1])e.moveTo(256,457),a?(e.bezierCurveTo(256+c*57,493,256+c*137,439,256+c*232,430),e.quadraticCurveTo(256+c*205,356,256+c*155,289),e.quadraticCurveTo(256+c*150,254,256+c*221,241),e.quadraticCurveTo(256+c*150,193,256+c*95,191),e.quadraticCurveTo(256+c*53,180,256,9)):e.bezierCurveTo(256+c*295,392,256+c*241,176,256,9),e.closePath();e.fill(),e.save(),e.clip();for(let c of[1,-1]){let l=e.createLinearGradient(256,0,256+c*226,0);l.addColorStop(0,"#232d2188"),l.addColorStop(.31,c===1?"#66755561":"#52603c27"),l.addColorStop(1,"#78835112"),e.fillStyle=l,e.fillRect(256,0,c*247,512);for(let u=0;u<19;u++){let h=454-u*22,d=256+c*(50+Math.sin(u*.19)*192);n(256,h,d,h-114,1.77,"#f6edbb6e");for(let f=1;f<7;f++){let p=256+(d-256)*f/7;n(p,h-114*f/7,p+c*41,h-114*f/7-14,.88,"#f4e9a957")}}if(a)for(let[u,h]of[[219,429],[218,239],[145,282]])n(256,453,256+c*u,h,5,"#fafadfbb")}for(let c=0;c<22e3;c++)e.fillStyle=t()<.56?"#1d311025":"#fdfcb930",e.fillRect(t()*512,t()*512,1+t()**5*8,2+t()**5*6);e.restore(),n(256,510,256,20,5,"#fffecc"),n(259,450,259,21,2,"#4a582964")}i(!0),e.save(),e.translate(512,0),i(!1),e.restore(),e.save(),e.translate(0,512);for(let a=0;a<27;a++){let c=443-a*15.6,l=(.46+.54*Math.sin((a+1)/28*Math.PI))*(1-a/33)*234;for(let u of[-1,1]){e.save(),e.translate(256,c+t()*6),e.scale(u,1),e.rotate(-.32-a*.02);let h=l*(.84+t()*.22);for(let d=0;d<19;d++){let f=h*d/20,p=(1-d/23)*(.7+t()*.5);n(f,0,f+h*.09,-13*p,7*p,"#c9d5a3"),n(f,0,f+h*.09,12*p,6*p,"#acb483")}n(0,0,h,0,2,"#e6e8ae"),e.restore()}}n(256,510,256,8,5,"#b4ab6d"),e.restore(),e.translate(512,512);for(let a=0;a<66;a++){let c=130+t()*252,l=17+t()**1.23*300,u=(c-256)*.64+t()*154-77,h=2+t()*6,d=e.createLinearGradient(0,l,0,510);d.addColorStop(0,t()<.22?"#fffac0":"#e8f2cf"),d.addColorStop(.51,"#bec691"),d.addColorStop(1,"#393924"),e.fillStyle=d,e.beginPath(),e.moveTo(c,510),e.quadraticCurveTo(c+u*.18,l+44,c+u,l),e.quadraticCurveTo(c+u*.18+h,l+48,c+h,510),e.fill()}let s=new vt(r);s.colorSpace=Re,s.anisotropy=4;let o=new ce({map:s,roughness:.8,vertexColors:!0,alphaTest:.34,side:ke});return o.userData={organic:!0,sway:!0,finish:"groundcover"},o}function Nf(r){let e=se(2416),t=(o,a)=>o+e()*(a-o),n=[5657418,8747885,5789513,9602677].map(o=>P(o,.96,.01)),i=P(6110502,.94,.43),s=Array.from({length:9},()=>{let o=new sr(1),a=o.attributes.position;for(let c=0;c<a.count;c++){let l=a.getX(c),u=a.getY(c),h=a.getZ(c),d=.84+.27*Math.sin((l+u*29+h*53)*12);a.setXYZ(c,l*d,u*d,h*d)}return o.computeVertexNormals(),o});for(let o=0;o<315;o++){let a=t(-4.02,4.02),c=t(-53,53);if(Math.abs(a)<1.6&&c>-21&&c<-11)continue;let l=Math.abs(a)>3||Math.abs(a)<.62,u=l?t(.12,.34):t(.034,.12);for(let h=0;h<13;h++){let d=u*t(.12,1)*(1-h/16),f=e()*6.283,p=h*.055,g=new H(s[Math.floor(e()*s.length)],n[Math.floor(e()*4)]);g.rotation.set(t(-.41,.41),f,t(-.6,.6)),g.position.set(a+Math.cos(f)*p,.003+d*.17,c+Math.sin(f)*p),g.scale.set(d,d*t(.28,.73),d*t(.46,1.54)),r.add(g)}if(l&&e()<.46){let h=t(.48,1.57),d=t(-.7,.7);for(let f=0;f<4;f++)m(r,i,a+f*.058,.053+f*.005,c,.061,.017,h,t(-.056,.086),d,f%2?.43:-.43)}}for(let o of[-45,-26,-6.82,2.08,18,37]){let a=o%2?1:-1;m(r,i,a*3.06,.12,o,.11,.14,2.45,.036,.28),w(r,i,a*3.29,.03,o-1.05,a*2.53,.24,o+.83,.018);for(let c=0;c<4;c++)m(r,n[1],a*3.03,.106,o+.216*c,.773,.024,.213,0,.45,.22)}}var Es={VERTEX:"vertex",FRAGMENT:"fragment"},Ie={NONE:"none",FRAME:"frame",RENDER:"render",OBJECT:"object"};var u_=["fragment","vertex"];var XE=[...u_,"compute"],jr=["x","y","z","w"],h_=[/^StackTrace\.js$/,/^TSLCore\.js$/,/^.*Node\.js$/,/^three\.webgpu.*\.js$/];function d_(r){let e=/(?:at\s+(.+?)\s+\()?(?:(.+?)@)?([^@\s()]+):(\d+):(\d+)/;return r.split(`
`).map(t=>{let n=t.match(e);if(!n)return null;let i=n[1]||n[2]||"",s=n[3].split("?")[0],o=parseInt(n[4],10),a=parseInt(n[5],10),c=s.split("/").pop();return{fn:i,file:c,line:o,column:a}}).filter(t=>t&&!h_.some(n=>n.test(t.file)))}var an=class{constructor(e=null){this.isStackTrace=!0,this.stack=d_(e||new Error().stack)}getLocation(){if(this.stack.length===0)return"[Unknown location]";let e=this.stack[0],t=e.fn;return`${t?`"${t}()" at `:""}"${e.file}:${e.line}"`}getError(e){if(this.stack.length===0)return e;let t=this.stack.map(n=>{let i=`${n.file}:${n.line}:${n.column}`;return n.fn?`    at ${n.fn} (${i})`:`    at ${i}`}).join(`
`);return`${e}
${t}`}};function Qu(r,e=0){let t=3735928559^e,n=1103547991^e;if(Array.isArray(r))for(let i=0,s;i<r.length;i++)s=r[i],t=Math.imul(t^s,2654435761),n=Math.imul(n^s,1597334677);else for(let i=0,s;i<r.length;i++)s=r.charCodeAt(i),t=Math.imul(t^s,2654435761),n=Math.imul(n^s,1597334677);return t=Math.imul(t^t>>>16,2246822507),t^=Math.imul(n^n>>>13,3266489909),n=Math.imul(n^n>>>16,2246822507),n^=Math.imul(t^t>>>13,3266489909),4294967296*(2097151&n)+(t>>>0)}var Yf=r=>Qu(r),f_=r=>Qu(r),eh=(...r)=>Qu(r),p_=new Map([[1,"float"],[2,"vec2"],[3,"vec3"],[4,"vec4"],[9,"mat3"],[16,"mat4"]]);function m_(r){return p_.get(r)}function Ia(r){if(r==null)return null;let e=typeof r;return r.isNode===!0?"node":e==="number"?"float":e==="boolean"?"bool":e==="string"?"string":e==="function"?"shader":r.isVector2===!0?"vec2":r.isVector3===!0?"vec3":r.isVector4===!0?"vec4":r.isMatrix2===!0?"mat2":r.isMatrix3===!0?"mat3":r.isMatrix4===!0?"mat4":r.isColor===!0?"color":r instanceof ArrayBuffer?"ArrayBuffer":null}function g_(r){if(r.isDepthTexture===!0)return"float";let e=r.format,t;e===ls||e===vl||e===Ys||e===oa||e===xl?t=1:e===aa||e===Ml?t=2:e===yl||e===bl?t=3:t=4;let n;if(r.type===br?n="uint":r.type===sa?n="int":n="float",t===1)return n;let i=m_(t);return n!=="float"&&(i=n[0]+i),i}function th(r,...e){let t=r?r.slice(-4):void 0;return e.length===1&&(t==="vec2"?e=[e[0],e[0]]:t==="vec3"?e=[e[0],e[0],e[0]]:t==="vec4"&&(e=[e[0],e[0],e[0],e[0]])),r==="color"?new pe(...e):t==="vec2"?new Y(...e):t==="vec3"?new T(...e):t==="vec4"?new ut(...e):t==="mat2"?new vr(...e):t==="mat3"?new le(...e):t==="mat4"?new Fe(...e):r==="bool"?e[0]||!1:r==="float"||r==="int"||r==="uint"?e[0]||0:r==="string"?e[0]||"":r==="ArrayBuffer"?__(e[0]):null}function x_(r){let e="",t=new Uint8Array(r);for(let n=0;n<t.length;n++)e+=String.fromCharCode(t[n]);return btoa(e)}function y_(r,e){let t={...r,...e};return r.overrideNodes!==void 0&&e.overrideNodes!==void 0&&r.overrideNodes!==e.overrideNodes&&(t.overrideNodes=new Map([...r.overrideNodes,...e.overrideNodes])),t}function __(r){return Uint8Array.from(atob(r),e=>e.charCodeAt(0)).buffer}function $f(r){return r[0]!==void 0&&r[0]!==null&&(r[0].isNode||Object.getPrototypeOf(r[0])!==Object.prototype)}var v_={analyze:"setup",generate:"analyze"},M_=0,ne=class r extends Jt{static get type(){return"Node"}constructor(e=null){super(),this.nodeType=e,this.updateType=Ie.NONE,this.updateBeforeType=Ie.NONE,this.updateAfterType=Ie.NONE,this.version=0,this.name="",this.global=!1,this.parents=!1,this.assignable=!1,this.isNode=!0,this._inspectorNode=null,this._cacheKey=null,this._uuid=null,this._cacheKeyVersion=0,this.id=M_++,this.stackTrace=null,r.captureStackTrace===!0&&(this.stackTrace=new an)}isCacheable(){return!0}toAssignable(){return this.assignable=!0,this.toStack()}isAssignable(e){return e.getDataFromNode(this).forceDeclaration===!0?!1:this.assignable}isAssign(e){return e.getDataFromNode(this).assign}_updateAssignable(e,t,n=this){let i=e.context.nodeLoop;if(t.stack===void 0&&e.buildStage==="setup")t.stack=e.declareBeforeBlock(this);else if(this.assignable===!0&&i&&e.buildStage==="analyze"&&n.isCacheable(e)===!1&&e.isDeterministic(n)===!1){let s=e.activeStacks.indexOf(t.stack),o=e.activeStacks.indexOf(e.getDataFromNode(i).stack);s!==-1&&o>=s&&(t.forceDeclaration=!0)}}_declaresAssignable(){return!0}_declareVariable(e,t,n,i,s){let o=e.getVarFromNode(this,null,n,void 0,i,!0,s),a=e.getPropertyName(o),c=i?e.generateLetStatement(o.type,a,o.count):e.generateVarStatement(o.type,a,o.count);return e.addLineFlowCode(`${c} = ${t}`,this),a}_isVariable(e,t){return(t.assign===!0||t.forceDeclaration===!0)&&this.getNodeType(e)!=="void"}_buildVariable(e,t,n){let i=this.getNodeType(e),s=e.getVectorType(i);if(t.propertyName===void 0){let o=this.generate.length<2?e.format(this.generate(e)||"",i,s):this.generate(e,s)||"";t.propertyName=this._declareVariable(e,o,s,!1,"variable")}return e.format(t.propertyName,s,n)}_isFunctionScope(){return!1}_checkFlowBlock(e,t){if(t.flowBlock!==void 0){let{guard:n,parent:i}=t.flowBlock,s=n!==void 0&&this._isFunctionScope(),o=e.flowBlock;for(;o!==null&&o!==t.flowBlock&&!(s&&o.guard===n&&o.parent===i);)o=o.parent;o===null&&(t.flowBlock=void 0,t.propertyName=void 0,t.snippet=void 0,t.generated=void 0)}}_setFlowBlock(e,t,n,i){let s=this.isGlobal(e)===!1||e.flow.code.length!==i;n===!1&&(t.propertyName!==void 0||t.snippet!==void 0)&&s&&e.flowBlock!==null&&(t.flowBlock=e.flowBlock)}set needsUpdate(e){e===!0&&this.version++}get uuid(){return this._uuid===null&&(this._uuid=_n()),this._uuid}get type(){return this.constructor.type}onUpdate(e,t){return this.updateType=t,this.update=e.bind(this),this}onFrameUpdate(e){return this.onUpdate(e,Ie.FRAME)}onRenderUpdate(e){return this.onUpdate(e,Ie.RENDER)}onObjectUpdate(e){return this.onUpdate(e,Ie.OBJECT)}onReference(e){return this.updateReference=e.bind(this),this}updateReference(){return this}isGlobal(){return this.global}getChildren(){let e=this._getChildren(),t=[];for(let n=0;n<e.length;n++)t.push(e[n].childNode);return t}dispose(){this.dispatchEvent({type:"dispose"})}traverse(e){e(this);for(let t of this.getChildren())t.traverse(e)}_getChildren(e=new Set){let t=[];e.add(this);let n=Object.getOwnPropertyNames(this);for(let i=0;i<n.length;i++){let s=n[i];if(s.charCodeAt(0)===95)continue;let o=this[s];if(!(o===null||typeof o!="object"&&typeof o!="function"||e.has(o))){if(Array.isArray(o)===!0)for(let a=0;a<o.length;a++){let c=o[a];c&&c.isNode===!0&&t.push({property:s,index:a,childNode:c})}else if(o&&o.isNode===!0)t.push({property:s,childNode:o});else if(o&&Object.getPrototypeOf(o)===Object.prototype)for(let a in o){if(a.startsWith("_")===!0)continue;let c=o[a];c&&c.isNode===!0&&t.push({property:s,index:a,childNode:c})}}}return t}getCacheKey(e=!1,t=null){if(e=e||this.version!==this._cacheKeyVersion,e===!0||this._cacheKey===null){t===null&&(t=new Set);let n=[];for(let{property:i,childNode:s}of this._getChildren(t))n.push(Yf(i.slice(0,-4)),s.getCacheKey(e,t));this._cacheKey=eh(f_(n),this.customCacheKey()),this._cacheKeyVersion=this.version}return this._cacheKey}customCacheKey(){return this.id}getScope(){return this}getHash(){return String(this.id)}getUpdateType(){return this.updateType}getUpdateBeforeType(){return this.updateBeforeType}getUpdateAfterType(){return this.updateAfterType}getElementType(e){let t=this.getNodeType(e);return e.getElementType(t)}getMemberType(){return"void"}getNodeType(e,t=null){let n=e.getDataFromNode(this),i;return t!==null?(n.typeFromOutput=n.typeFromOutput||{},i=n.typeFromOutput[t],i===void 0&&(i=this.generateNodeType(e,t),n.typeFromOutput[t]=i)):(i=n.type,i===void 0&&(i=this.generateNodeType(e),n.type=i)),i}generateNodeType(e,t=null){let n=e.getNodeProperties(this);return n.outputNode?n.outputNode.getNodeType(e,t):this.nodeType}getShared(e){let t=this.getHash(e),n=e.getNodeFromHash(t),i=null;if(n&&n!==this)i=n;else if(e.context.overrideNodes){let s=e.context.overrideNodes.get(this);if(s){let o=e.getDataFromNode(this),a=o.overrides||(o.overrides=new Map);a.has(s)===!1?(a.set(s,null),i=s(e).overrideNode(this,null),a.set(s,i)):i=a.get(s)}}return i||this}getArrayCount(){return null}setup(e){let t=e.getNodeProperties(this),n=0;for(let i of this.getChildren())t["node"+n++]=i;return t.outputNode||null}analyze(e,t=null){let n=e.increaseUsage(this);if(this.parents===!0){let i=e.getDataFromNode(this,"any");i.stages=i.stages||{},i.stages[e.shaderStage]=i.stages[e.shaderStage]||[],i.stages[e.shaderStage].push(t)}if(n===1){let i=e.getNodeProperties(this);for(let s of Object.values(i))s&&s.isNode===!0&&s.build(e,this)}}generate(e,t){let{outputNode:n}=e.getNodeProperties(this);if(n&&n.isNode===!0)return n.build(e,t)}updateBefore(){ye("Abstract function.")}updateAfter(){ye("Abstract function.")}update(){ye("Abstract function.")}_setupInspector(e){this._inspectorNode!==null&&e.buildStage==="setup"&&e.addNode(this._inspectorNode)}build(e,t=null){this._setupInspector(e);let n=this.getShared(e);if(this!==n)return n.build(e,t);let i=e.getDataFromNode(this);this.assignable===!0&&this._declaresAssignable()&&this._updateAssignable(e,i),i.buildStages=i.buildStages||{setup:!1,analyze:!1,generate:!1},i.buildStages[e.buildStage]=!0;let s=v_[e.buildStage];if(s&&i.buildStages[s]!==!0){let c=e.getBuildStage();e.setBuildStage(s),this.build(e),e.setBuildStage(c)}e.addChain(this);let o=null,a=e.getBuildStage();if(a==="setup"){e.addNode(this),this.updateReference(e);let c=e.getNodeProperties(this);if(c.initialized!==!0){c.initialized=!0,c.outputNode=this.setup(e)||c.outputNode||null;for(let l of Object.values(c))if(l&&l.isNode===!0){if(l.parents===!0){let u=e.getNodeProperties(l);u.parents=u.parents||[],u.parents.push(this)}l.build(e)}e.addSequentialNode(this)}o=c.outputNode}else if(a==="analyze")this.analyze(e,t);else if(a==="generate"){this._checkFlowBlock(e,i);let c=i.propertyName!==void 0||i.snippet!==void 0,l=e.flow.code.length,u=this.isCacheable(e)&&e.isReference(t)===!1,h=u?e.getVectorType(this.getNodeType(e,t)):null,d=u&&h!=="void"&&t!=="void"&&i.usageCount>1,f=d?h:t;if(this.assignable===!0&&this._declaresAssignable()&&this._isVariable(e,i))o=this._buildVariable(e,i,t);else if(u&&i.propertyName!==void 0)o=e.format(i.propertyName,h,t);else{if(this.generate.length<2){let g=this.getNodeType(e);o=i.snippet,o===void 0&&(i.generated===void 0?(i.generated=!0,o=this.generate(e)||"",i.snippet=o):(ye("Node: Recursion detected.",this),o="/* Recursion detected. */")),o=e.format(o,g,f)}else o=this.generate(e,f)||"";if(o===""&&f!==null&&f!=="void"&&f!=="OutputType"&&(fe(`TSL: Invalid generated code, expected a "${f}".`),o=e.generateConst(f)),d){let g=this._declareVariable(e,o,h,i.assign!==!0,"cacheVariable");i.snippet=o,i.propertyName=g,o=e.format(g,h,t)}}this._setFlowBlock(e,i,c,l)}return e.removeChain(this),o}getSerializeChildren(){return this._getChildren()}serialize(e){let t=this.getSerializeChildren(),n={};for(let{property:i,index:s,childNode:o}of t)s!==void 0?(n[i]===void 0&&(n[i]=Number.isInteger(s)?[]:{}),n[i][s]=o.toJSON(e.meta).uuid):n[i]=o.toJSON(e.meta).uuid;Object.keys(n).length>0&&(e.inputNodes=n)}deserialize(e){if(e.inputNodes!==void 0){let t=e.meta.nodes;for(let n in e.inputNodes)if(Array.isArray(e.inputNodes[n])){let i=[];for(let s of e.inputNodes[n])i.push(t[s]);this[n]=i}else if(typeof e.inputNodes[n]=="object"){let i={};for(let s in e.inputNodes[n]){let o=e.inputNodes[n][s];i[s]=t[o]}this[n]=i}else{let i=e.inputNodes[n];this[n]=t[i]}}}toJSON(e){let{uuid:t,type:n}=this,i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{},nodes:{}});let s=e.nodes[t];s===void 0&&(s={uuid:t,type:n,meta:e,metadata:{version:4.7,type:"Node",generator:"Node.toJSON"}},i!==!0&&(e.nodes[s.uuid]=s),this.serialize(s),delete s.meta);function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}if(i){let a=o(e.textures),c=o(e.images),l=o(e.nodes);a.length>0&&(s.textures=a),c.length>0&&(s.images=c),l.length>0&&(s.nodes=l)}return s}};ne.captureStackTrace=!1;var Ns=class extends ne{static get type(){return"ArrayElementNode"}constructor(e,t){super(),this.node=e,this.indexNode=t,this.isArrayElementNode=!0}isCacheable(){return!1}getScope(){return this.node.getScope()}generateNodeType(e){return this.node.getElementType(e)}getMemberType(e,t){return this.node.getMemberType(e,t)}generate(e){let t=this.indexNode.getNodeType(e),n=this.node.build(e),i=this.indexNode.build(e,!e.isVector(t)&&e.isInteger(t)?t:"uint");return`${n}[ ${i} ]`}},Wr=class extends ne{static get type(){return"ConvertNode"}constructor(e,t){super(),this.node=e,this.convertTo=t}generateNodeType(e){let t=this.node.getNodeType(e),n=null;for(let i of this.convertTo.split("|"))(n===null||e.getTypeLength(t)===e.getTypeLength(i))&&(n=i);return n}serialize(e){super.serialize(e),e.convertTo=this.convertTo}deserialize(e){super.deserialize(e),this.convertTo=e.convertTo}generate(e,t){let n=this.node,i=this.getNodeType(e),s=n.build(e,i);return e.format(s,i,t)}},cu=class extends ne{static get type(){return"JoinNode"}constructor(e=[],t=null){super(t),this.nodes=e}generateNodeType(e){return this.nodeType!==null?e.getVectorType(this.nodeType):e.getTypeFromLength(this.nodes.reduce((t,n)=>t+e.getTypeLength(n.getNodeType(e)),0))}generate(e,t){let n=this.getNodeType(e),i=e.getTypeLength(n),s=this.nodes,o=e.getComponentType(n),a=[],c=0;for(let u of s){if(c>=i){fe(`TSL: Length of parameters exceeds maximum length of function '${n}()' type.`,this.stackTrace);break}let h=u.getNodeType(e),d=e.getTypeLength(h),f;if(c+d>i&&(fe(`TSL: Length of '${n}()' data exceeds maximum length of output type.`,this.stackTrace),d=i-c,h=e.getTypeFromLength(d)),c+=d,f=u.build(e,h),e.getComponentType(h)!==o){let g=e.getTypeFromLength(d,o);f=e.format(f,h,g)}a.push(f)}let l=`${e.getType(n)}( ${a.join(", ")} )`;return e.format(l,n,t)}},b_=jr.join(""),lu=class extends ne{static get type(){return"SplitNode"}constructor(e,t="x"){super(),this.node=e,this.components=t,this.isSplitNode=!0}isCacheable(){return!1}getVectorLength(){let e=this.components.length;for(let t of this.components)e=Math.max(jr.indexOf(t)+1,e);return e}getComponentType(e){return e.getComponentType(this.node.getNodeType(e))}generateNodeType(e){return e.getTypeFromLength(this.components.length,this.getComponentType(e))}getScope(){return this.node.getScope()}generate(e,t){let n=this.node,i=e.getTypeLength(n.getNodeType(e)),s=null;if(i>1){let o=null;this.getVectorLength()>=i&&(o=e.getTypeFromLength(this.getVectorLength(),this.getComponentType(e)));let c=n.build(e,o);this.components.length===i&&this.components===b_.slice(0,this.components.length)?s=e.format(c,o,t):s=e.format(`${c}.${this.components}`,this.getNodeType(e),t)}else s=n.build(e,t);return s}serialize(e){super.serialize(e),e.components=this.components}deserialize(e){super.deserialize(e),this.components=e.components}},uu=class extends ne{static get type(){return"SetNode"}constructor(e,t,n){super(),this.sourceNode=e,this.components=t,this.targetNode=n}generateNodeType(e){return this.sourceNode.getNodeType(e)}generate(e){let{sourceNode:t,components:n,targetNode:i}=this,s=this.getNodeType(e),o=e.getComponentType(i.getNodeType(e)),a=e.getTypeFromLength(n.length,o),c=i.build(e,a),l=t.build(e,s),u=e.getTypeLength(s),h=[];for(let d=0;d<u;d++){let f=jr[d];f===n[0]?(h.push(c),d+=n.length-1):h.push(l+"."+f)}return`${e.getType(s)}( ${h.join(", ")} )`}},hu=class extends ne{static get type(){return"FlipNode"}constructor(e,t){super(),this.sourceNode=e,this.components=t}generateNodeType(e){return this.sourceNode.getNodeType(e)}generate(e){let{components:t,sourceNode:n}=this,i=this.getNodeType(e),s=n.build(e),o=e.getVarFromNode(this),a=e.getPropertyName(o);e.addLineFlowCode(a+" = "+s,this);let c=e.getTypeLength(i),l=[],u=0;for(let h=0;h<c;h++){let d=jr[h];d===t[u]?(l.push("1.0 - "+(a+"."+d)),u++):l.push(a+"."+d)}return`${e.getType(i)}( ${l.join(", ")} )`}},Xr=class extends ne{static get type(){return"InputNode"}constructor(e,t=null){super(t),this.isInputNode=!0,this.value=e,this.precision=null}isCacheable(){return!1}generateNodeType(){return this.nodeType===null?Ia(this.value):this.nodeType}getInputType(e){return this.getNodeType(e)}setPrecision(e){return this.precision=e,this}serialize(e){super.serialize(e),e.value=this.value,this.value&&this.value.toArray&&(e.value=this.value.toArray()),e.valueType=Ia(this.value),e.nodeType=this.nodeType,e.valueType==="ArrayBuffer"&&(e.value=x_(e.value)),e.precision=this.precision}deserialize(e){super.deserialize(e),this.nodeType=e.nodeType,this.value=Array.isArray(e.value)?th(e.valueType,...e.value):e.value,this.precision=e.precision||null,this.value&&this.value.fromArray&&(this.value=this.value.fromArray(e.value))}generate(){ye("Abstract function.")}},Rf=/float|u?int/,Ut=class extends Xr{static get type(){return"ConstNode"}constructor(e,t=null){super(e,t),this.isConstNode=!0,this.isWeak=!1}generateConst(e){return e.generateConst(this.getNodeType(e),this.value)}generate(e,t){let n=this.getNodeType(e);if(Rf.test(n)&&Rf.test(t)){let i=this.value;return n==="int"?i=Math.trunc(i):n==="uint"&&(i=i>=0?Math.trunc(i):0),e.generateConst(t,i)}return e.format(this.generateConst(e),n,t)}serialize(e){super.serialize(e),e.isWeak=this.isWeak}deserialize(e){super.deserialize(e),this.isWeak=e.isWeak===!0}},du=class extends ne{static get type(){return"MemberNode"}constructor(e,t){super(),this.structNode=e,this.property=t,this.isMemberNode=!0}isCacheable(){return!1}getScope(){return this.structNode.getScope()}hasMember(e){return this.structNode.isMemberNode&&this.structNode.hasMember(e)===!1?!1:this.structNode.getMemberType(e,this.property)!=="void"}generateNodeType(e){return this.hasMember(e)===!1?"float":this.structNode.getMemberType(e,this.property)}getMemberType(e,t){if(this.hasMember(e)===!1)return"float";let n=this.getNodeType(e);return e.getStructTypeNode(n).getMemberType(e,t)}generate(e){if(this.hasMember(e)===!1){ye(`TSL: Member "${this.property}" does not exist in struct.`,this.stackTrace);let n=this.getNodeType(e);return e.generateConst(n)}return this.structNode.build(e)+"."+this.property}},La=null,Pf=new WeakMap,fu=new Map;function U(r,e){if(fu.has(r)){ye(`TSL: Redefinition of method chaining '${r}'.`);return}if(typeof e!="function")throw new Error(`THREE.TSL: Node element ${r} is not a function`);fu.set(r,e),r!=="assign"&&(ne.prototype[r]=function(...t){return this.isStackNode?this.addToStack(e(...t)):e(this,...t)},ne.prototype[r+"Assign"]=function(...t){return this.isStackNode?this.assign(t[0],e(...t)):this.assign(e(this,...t))})}var S_=r=>r.replace(/r|s/g,"x").replace(/g|t/g,"y").replace(/b|p/g,"z").replace(/a|q/g,"w"),If=r=>S_(r).split("").sort().join("");ne.prototype.assign=function(...r){if(this.isStackNode!==!0)return La!==null?La.assign(this,...r):fe("TSL: No stack defined for assign operation. Make sure the assign is inside a Fn().",new an),this;{let e=fu.get("assign");return this.addToStack(e(...r))}};ne.prototype.get=function(r){return new du(this,r)};var Hr={},Lf=new WeakMap;function Zf(r){let e=Lf.get(r);return e===void 0&&(e={},Lf.set(r,e)),e}function Pa(r,e,t){Hr[r]=Hr[e]=Hr[t]={get(){let o=Zf(this),a=o[r];return a===void 0&&(a=new lu(this,r),o[r]=a),a},set(o){this[r].assign(ge(o))}};let n=r.toUpperCase(),i=e.toUpperCase(),s=t.toUpperCase();ne.prototype["set"+n]=ne.prototype["set"+i]=ne.prototype["set"+s]=function(o){let a=If(r);return new uu(this,a,ge(o))},ne.prototype["flip"+n]=ne.prototype["flip"+i]=ne.prototype["flip"+s]=function(){let o=If(r);return new hu(this,o)}}var Dn=["x","y","z","w"],Fn=["r","g","b","a"],Un=["s","t","p","q"];for(let r=0;r<4;r++){let e=Dn[r],t=Fn[r],n=Un[r];Pa(e,t,n);for(let i=0;i<4;i++){e=Dn[r]+Dn[i],t=Fn[r]+Fn[i],n=Un[r]+Un[i],Pa(e,t,n);for(let s=0;s<4;s++){e=Dn[r]+Dn[i]+Dn[s],t=Fn[r]+Fn[i]+Fn[s],n=Un[r]+Un[i]+Un[s],Pa(e,t,n);for(let o=0;o<4;o++)e=Dn[r]+Dn[i]+Dn[s]+Dn[o],t=Fn[r]+Fn[i]+Fn[s]+Fn[o],n=Un[r]+Un[i]+Un[s]+Un[o],Pa(e,t,n)}}}for(let r=0;r<32;r++)Hr[r]={get(){let e=Zf(this),t=e[r];return t===void 0&&(t=new Ns(this,new Ut(r,"uint")),e[r]=t),t},set(e){this[r].assign(ge(e))}};Object.defineProperties(ne.prototype,Hr);var T_=function(r,e=null){let t=Ia(r);return t==="node"?r:e===null&&(t==="float"||t==="boolean")||t&&t!=="shader"&&t!=="string"?Fa(r,e):t==="shader"?r.isFn?r:we(r):r},w_=function(r,e=null){for(let t in r)r[t]=ge(r[t],e);return r},A_=function(r,e=null){let t=r.length;for(let n=0;n<t;n++)r[n]=ge(r[n],e);return r},jf=function(r,e=null,t=null,n=null){function i(u){return n!==null&&(Object.assign(u,n),n.assignable===!0&&(u=u.toAssignable())),u}let s,o=e,a,c;function l(u){let h;return o?h=/[a-z]/i.test(o)?o+"()":o:h=r.type,a!==void 0&&u.length<a?(fe(`TSL: "${h}" parameter length is less than minimum required.`,new an),u.concat(new Array(a-u.length).fill(0))):c!==void 0&&u.length>c?(fe(`TSL: "${h}" parameter length exceeds limit.`,new an),u.slice(0,c)):u}return e===null?s=(...u)=>i(new r(...Cs(l(u)))):t!==null?(t=ge(t),s=(...u)=>i(new r(e,...Cs(l(u)),t))):s=(...u)=>i(new r(e,...Cs(l(u)))),s.setParameterLength=(...u)=>(u.length===1?a=c=u[0]:u.length===2&&([a,c]=u),s),s.setName=u=>(o=u,s),s},E_=function(r,...e){return new r(...Cs(e))},pu=class extends ne{constructor(e,t){super(),this.shaderNode=e,this.rawInputs=t,this.isShaderCallNodeInternal=!0}isCacheable(e){return this.getOutputNode(e).nodes.length===0}generateNodeType(e){return this.shaderNode.nodeType||this.getOutputNode(e).getNodeType(e)}getElementType(e){return this.getOutputNode(e).getElementType(e)}getMemberType(e,t){return this.getOutputNode(e).getMemberType(e,t)}call(e){let{shaderNode:t,rawInputs:n}=this,i=e.getNodeProperties(t),s=e.getClosestSubBuild(t.subBuilds)||"",o=s||"default";if(i[o])return i[o];let a=e.subBuildFn,c=e.fnCall;e.subBuildFn=s,e.fnCall=this;let l=null,u=t.layout?e._getLayoutInputs(t,n):null;if(u!==null){let h=t.layout.inputs;if($f(u)){let p=u;for(let g=0;g<h.length;g++){let x=p[g];x&&x.isNode&&x.build(e)}}else{let p=u[0];for(let g of h){let x=p[g.name];x&&x.isNode&&x.build(e)}}let d=e.buildFunctionNode(t);e.addInclude(d);let f=C_(u);l=d.call(f)}else{let h=Pf.get(e);h===void 0&&(h=new Proxy(e,{get:(x,_,M)=>{let y;return Symbol.iterator===_?y=function*(){yield void 0}:y=Reflect.get(x,_,M),y}}),Pf.set(e,h));let d=n?N_(n):null,f=Array.isArray(n)?n.length>0:n!==null,p=t.jsFunc,g=f||p.length>1?p(d,h):p(h);l=ge(g)}return e.subBuildFn=a,e.fnCall=c,t.once&&(i[o]=l),l}setupOutput(e){return e.addStack(),e.stack.outputNode=this.call(e),e.removeStack()}getOutputNode(e){let t=e.getNodeProperties(this),n=e.getSubBuildOutput(this);return t[n]=t[n]||this.setupOutput(e),t[n].subBuild=e.getClosestSubBuild(this),t[n]}generate(e,t){return this.getOutputNode(e).build(e,t)||""}build(e,t=null){this._setupInspector(e);let n=this.getShared(e);if(this!==n)return n.build(e,t);let i=null,s=e.getBuildStage(),o=e.getNodeProperties(this),a=this.assignable===!0?e.getDataFromNode(this):null;a!==null&&this._updateAssignable(e,a);let c=e.getSubBuildOutput(this),l=this.getOutputNode(e),u=e.fnCall;if(e.fnCall=this,s==="setup"){let h=e.getSubBuildProperty("initialized",this);if(o[h]!==!0&&(o[h]=!0,o[c]=this.getOutputNode(e),o[c].build(e),this.shaderNode.subBuilds))for(let d of e.chaining){let f=e.getDataFromNode(d,"any");f.subBuilds=f.subBuilds||new Set;for(let p of this.shaderNode.subBuilds)f.subBuilds.add(p)}i=o[c]}else if(s==="analyze")(a===null||this._isVariable(e,a)===!1||e.increaseUsage(this)===1)&&l.build(e,t);else if(s==="generate")if(a!==null&&this._isVariable(e,a)){this._checkFlowBlock(e,a);let h=a.propertyName!==void 0,d=e.flow.code.length;i=this._buildVariable(e,a,t),this._setFlowBlock(e,a,h,d)}else i=l.build(e,t)||"";return e.fnCall=u,i}};function C_(r){let e;return sh(r),$f(r)?e=[...r]:e=r[0],e}function N_(r){let e=0;return sh(r),new Proxy(r,{get:(t,n,i)=>{let s;if(n==="length")return s=r.length,s;if(Symbol.iterator===n)s=function*(){for(let o of r)yield o};else{if(r.length>0)if(Object.getPrototypeOf(r[0])===Object.prototype){let o=r[0];o[n]===void 0?s=o[e++]:s=Reflect.get(o,n,i)}else r[0]instanceof ne&&(r[n]===void 0?s=r[e++]:s=Reflect.get(r,n,i));else s=Reflect.get(t,n,i);s=ge(s)}return s}})}var mu=class extends ne{constructor(e,t){super(t),this.jsFunc=e,this.layout=null,this.global=!0,this.once=!1}isCacheable(){return!1}setLayout(e){return this.layout=e,this}getLayout(){return this.layout}call(e=null){return new pu(this,e)}setup(){return this.call()}},R_=[!1,!0],P_=[0,1,2,3],I_=[-1,-2],Jf=[.5,1.5,1/3,1e-6,1e6,Math.PI,Math.PI*2,1/Math.PI,2/Math.PI,1/(Math.PI*2),Math.PI/2],nh=new Map;for(let r of R_)nh.set(r,new Ut(r));var ih=new Map;for(let r of P_)ih.set(r,new Ut(r,"uint"));var qa=new Map;for(let r of ih.keys())qa.set(r,new Ut(r,"int"));for(let r of I_)qa.set(r,new Ut(r,"int"));var Jr=new Map;for(let r of qa.keys())Jr.set(r,new Ut(r));for(let r of Jf)Jr.set(r,new Ut(r));for(let r of Jf)Jr.set(-r,new Ut(-r));var Ya={bool:nh,uint:ih,ints:qa,float:Jr},Da=new Map(nh),Fa=(r,e)=>{if(Da.has(r))return Da.get(r);if(r.isNode===!0)return r;{let t=new Ut(r,e);return t.isWeak=!e&&typeof r=="number",t}};for(let r of Jr.keys())Da.set(r,Fa(r));var it=function(r,e=null){return(...t)=>{for(let i of t)if(i===void 0)return fe(`TSL: Invalid parameter for the type "${r}".`,new an),new Ut(0,r);if((t.length===0||!["bool","float","int","uint"].includes(r)&&t.every(i=>{let s=typeof i;return s!=="object"&&s!=="function"}))&&(t=[th(r,...t)]),t.length===1&&e!==null&&e.has(t[0])){let i=e.get(t[0]);return new Ut(i.value,i.nodeType).toAssignable()}if(t.length===1){let i=t[0],s=Fa(i,r);return s.nodeType===r?s===i?new Wr(s,r).toAssignable():Da.get(i)===s?new Ut(s.value,s.nodeType).toAssignable():s.toAssignable():new Wr(s,r).toAssignable()}let n=t.map(i=>Fa(i));return new cu(n,r).toAssignable()}};function L_(r){return r&&r.isNode&&r.traverse(e=>{e.isConstNode&&(r=e.value)}),!!r}var D_=r=>r!=null?r.nodeType||r.convertTo||(typeof r=="string"?r:null):null;function F_(r,e){return new mu(r,e)}var ge=(r,e=null)=>T_(r,e);var sh=(r,e=null)=>new w_(r,e),Cs=(r,e=null)=>new A_(r,e),gt=(r,e=null,t=null,n=null)=>new jf(r,e,t,n),re=(r,...e)=>new E_(r,...e),J=(r,e=null,t=null,n={})=>new jf(r,e,t,{...n,assignable:!0});var U_=0,gu=class extends ne{constructor(e,t=null){super();let n=null;t!==null&&(typeof t=="object"?n=t.return:(typeof t=="string"?n=t:fe("TSL: Invalid layout type.",new an),t=null)),this.shaderNode=new F_(e,n),t!==null&&this.setLayout(t),this.isFn=!0}isCacheable(){return!1}setLayout(e){let t=this.shaderNode.nodeType;if(typeof e.inputs!="object"){let n={name:"fn"+U_++,type:t,inputs:[]};for(let i in e)i!=="return"&&n.inputs.push({name:i,type:e[i]});e=n}return this.shaderNode.setLayout(e),this}generateNodeType(e){return this.shaderNode.getNodeType(e)||"float"}call(...e){let t=this.shaderNode.call(e);return this.shaderNode.nodeType==="void"?t.toStack():t.toAssignable()}once(e=null){return this.shaderNode.once=!0,this.shaderNode.subBuilds=e,this}generate(e){let t=this.getNodeType(e);return fe('TSL: "Fn()" was declared but not invoked. Try calling it like "Fn()( ...params )".',this.stackTrace),e.generateConst(t)}};function we(r,e=null){let t=new gu(r,e);return new Proxy(()=>{},{apply(n,i,s){return t.call(...s)},get(n,i,s){return Reflect.get(t,i,s)},set(n,i,s,o){return Reflect.set(t,i,s,o)}})}function O_(r){return La&&La.addToStack(r),r}U("toStack",O_);var B_=new it("color"),Le=new it("float",Ya.float),qr=new it("int",Ya.ints),V_=new it("uint",Ya.uint),$a=new it("bool",Ya.bool),yi=new it("vec2"),z_=new it("ivec2"),k_=new it("uvec2"),G_=new it("bvec2"),Qe=new it("vec3"),H_=new it("ivec3"),W_=new it("uvec3"),X_=new it("bvec3"),St=new it("vec4"),q_=new it("ivec4"),Y_=new it("uvec4"),$_=new it("bvec4"),Kf=new it("mat2"),Ui=new it("mat3"),Qf=new it("mat4");U("toColor",B_);U("toFloat",Le);U("toInt",qr);U("toUint",V_);U("toBool",$a);U("toVec2",yi);U("toIVec2",z_);U("toUVec2",k_);U("toBVec2",G_);U("toVec3",Qe);U("toIVec3",H_);U("toUVec3",W_);U("toBVec3",X_);U("toVec4",St);U("toIVec4",q_);U("toUVec4",Y_);U("toBVec4",$_);U("toMat2",Kf);U("toMat3",Ui);U("toMat4",Qf);var Z_=gt(Ns).setParameterLength(2),j_=(r,e)=>new Wr(ge(r),e);U("element",Z_);U("convert",j_);var xu=class extends ne{static get type(){return"AssignNode"}constructor(e,t){super(),this.targetNode=e,this.sourceNode=t,this.isAssignNode=!0}isCacheable(){return!1}generateNodeType(e,t){return t!=="void"?this.targetNode.getNodeType(e):"void"}needsSplitAssign(e){let{targetNode:t}=this;if(e.isAvailable("swizzleAssign")===!1&&t.isSplitNode&&t.components.length>1){let n=e.getTypeLength(t.node.getNodeType(e));return jr.join("").slice(0,n)!==t.components}return!1}setup(e){let{targetNode:t,sourceNode:n}=this,i=t.getScope(),s=e.getDataFromNode(i);s.assign=!0;let o=e.getNodeProperties(this);o.sourceNode=n,o.targetNode=t.context({assign:!0})}generate(e,t){let{targetNode:n,sourceNode:i}=e.getNodeProperties(this),s=this.needsSplitAssign(e),o=n.build(e),a=n.getNodeType(e),c=i.build(e,a),l=i.getNodeType(e),u=e.getDataFromNode(this),h;if(u.propertyName!==void 0)t!=="void"&&(h=o);else if(s){let d=e.getVarFromNode(this,null,a),f=e.getPropertyName(d);e.addLineFlowCode(`${f} = ${c}`,this);let p=n.node,x=p.node.context({assign:!0}).build(e);for(let _=0;_<p.components.length;_++){let M=p.components[_];e.addLineFlowCode(`${x}.${M} = ${f}[ ${_} ]`,this)}t!=="void"&&(h=o)}else h=`${o} = ${c}`,(t==="void"||l==="void")&&(e.addLineFlowCode(h,this),t!=="void"&&(h=o));return u.propertyName=o,e.format(h,a,t)}},J_=gt(xu).setParameterLength(2);U("assign",J_);var Ua=class extends ne{static get type(){return"ArrayNode"}constructor(e,t,n=null){super(e),this.count=t,this.values=n,this.isArrayNode=!0}getArrayCount(){return this.count}generateNodeType(e){return this.nodeType===null?this.values[0].getNodeType(e):this.nodeType}getElementType(e){return this.getNodeType(e)}getMemberType(e,t){return this.nodeType===null?this.values[0].getMemberType(e,t):super.getMemberType(e,t)}generate(e){let t=this.getNodeType(e);return e.generateArray(t,this.count,this.values)}},yu=(...r)=>{let e;if(r.length===1){let t=r[0].map(n=>ge(n));e=new Ua(null,t.length,t)}else{let t=r[0],n=r[1];e=new Ua(t,n)}return e};U("toArray",(r,e)=>yu(Array(e).fill(r)));var Oa=class extends ne{static get type(){return"UniformGroupNode"}constructor(e,t=!1,n=1,i=null){super("string"),this.name=e,this.shared=t,this.order=n,this.updateType=i,this.isUniformGroup=!0}isCacheable(){return!1}update(){this.needsUpdate=!0}serialize(e){super.serialize(e),e.name=this.name,e.version=this.version,e.shared=this.shared}deserialize(e){super.deserialize(e),this.name=e.name,this.version=e.version,this.shared=e.shared}},K_=(r,e=1,t=null)=>new Oa(r,!1,e,t),rh=(r,e=0,t=null)=>new Oa(r,!0,e,t),qE=rh("frame",0,Ie.FRAME),Ze=rh("render",0,Ie.RENDER),Q_=K_("object",1,Ie.OBJECT),Fi=class extends Xr{static get type(){return"UniformNode"}constructor(e,t=null){super(e,t),this.isUniformNode=!0,this.name="",this.groupNode=Q_}setName(e){return this.name=e,this}label(e){return ye('TSL: "label()" has been deprecated. Use "setName()" instead.',new an),this.setName(e)}setGroup(e){return this.groupNode=e,this}getGroup(){return this.groupNode}getUniformHash(e){return this.getHash(e)}getSharedNode(e){let t=this.getUniformHash(e),n=e.getNodeFromHash(t);return n===void 0&&(e.setHashNode(this,t),n=this),n}onUpdate(e,t){return e=e.bind(this),super.onUpdate(n=>{let i=e(n,this);i!==void 0&&(this.value=i)},t)}getInputType(e){let t=super.getInputType(e);return t==="bool"&&(t="uint"),t}generate(e,t){let n=this.getNodeType(e),i=this.getSharedNode(e),s=i.getInputType(e),o=e.getUniformFromNode(i,s,e.shaderStage,this.name||e.context.nodeName),a=e.getPropertyName(o);e.context.nodeName!==void 0&&delete e.context.nodeName;let c=a;if(n==="bool"){let l=e.getDataFromNode(this),u=l.propertyName;if(u===void 0){let h=e.getVarFromNode(this,null,"bool");u=e.getPropertyName(h),l.propertyName=u,c=e.format(a,s,n),e.addLineFlowCode(`${u} = ${c}`,this)}c=u}return e.format(c,n,t)}},Ye=(r,e)=>{let t=D_(e||r);if(t===r&&(r=th(t)),r&&r.isNode===!0){let n=r.value;r.traverse(i=>{i.isConstNode===!0&&(n=i.value)}),r=n}return new Fi(r,t)},Ba=class extends ne{static get type(){return"PropertyNode"}constructor(e,t=null,n=!1,i=null){super(e),this.name=t,this.varying=n,this.placeholderNode=ge(i),this.isPropertyNode=!0,this.global=!0}isCacheable(){return!1}getNodeType(e){let t=super.getNodeType(e);return t==="output"?e.getOutputType():t}customCacheKey(){return Yf(this.type+":"+(this.name||"")+":"+(this.varying?"1":"0"))}getHash(e){return this.name||super.getHash(e)}generate(e){let t;if(this.varying===!0)t=e.getVaryingFromNode(this,this.name),t.needsInterpolation=!0;else if(t=e.getVarFromNode(this,this.name),this.placeholderNode!==null&&e.hasWriteUsage(this)===!1){let n=this.placeholderNode.build(e,this.getNodeType(e));e.addLineFlowCode(`${e.getPropertyName(t)} = ${n}`,this)}return e.getPropertyName(t)}},Za=(r,e,t=null)=>new Ba(r,e,!1,t);var Df=re(Ba,"vec4","DiffuseColor");var _u=class extends ne{static get type(){return"FunctionCallNode"}constructor(e=null,t={}){super(),this.functionNode=e,this.parameters=t}setParameters(e){return this.parameters=e,this}getParameters(){return this.parameters}generateNodeType(e){return this.functionNode.getNodeType(e)}getMemberType(e,t){return this.functionNode.getMemberType(e,t)}generate(e){let t=[],n=this.functionNode,i=n.getInputs(e),s=this.parameters,o=(c,l)=>{let u=l.type,h=u==="pointer",d;return h?d="&"+c.build(e):d=c.build(e,u),d};if(Array.isArray(s)){if(s.length>i.length)fe("TSL: The number of provided parameters exceeds the expected number of inputs in 'Fn()'."),s.length=i.length;else if(s.length<i.length)for(fe("TSL: The number of provided parameters is less than the expected number of inputs in 'Fn()'.");s.length<i.length;)s.push(Le(0));for(let c=0;c<s.length;c++)t.push(o(s[c],i[c]))}else for(let c of i){let l=s[c.name];l!==void 0?t.push(o(l,c)):(fe(`TSL: Input '${c.name}' not found in 'Fn()'.`),t.push(o(Le(0),c)))}return`${n.build(e,"property")}( ${t.join(", ")} )`}},ev=(r,...e)=>(e=e.length>1||e[0]&&e[0].isNode===!0?Cs(e):sh(e[0]),new _u(ge(r),e));U("call",ev);var tv={"==":"equal","!=":"notEqual","<":"lessThan",">":"greaterThan","<=":"lessThanEqual",">=":"greaterThanEqual","%":"mod"},$e=class r extends ne{static get type(){return"OperatorNode"}constructor(e,t,n,...i){if(super(),i.length>0){let s=new r(e,t,n);for(let o=0;o<i.length-1;o++)s=new r(e,s,i[o]);t=s,n=i[i.length-1]}this.op=e,this.aNode=t,this.bNode=n,this.isOperatorNode=!0}getOperatorMethod(e,t){return e.getMethod(tv[this.op],t)}generateNodeType(e,t=null){let n=this.op,i=this.aNode,s=this.bNode,o=i.getNodeType(e),a=s?s.getNodeType(e):null;if(o==="void"||a==="void")return t||"void";if(n==="~"||n==="&"||n==="|"||n==="^"||n===">>"||n==="<<")return e.getIntegerType(o);if(n==="&&"||n==="||"||n==="^^")return"bool";if(n==="!"){let c=e.getTypeLength(o);return c>1?`bvec${c}`:"bool"}else if(n==="=="||n==="!="||n==="<"||n===">"||n==="<="||n===">="){let c=Math.max(e.getTypeLength(o),e.getTypeLength(a));return c>1?`bvec${c}`:"bool"}else{if(a===null)return o;{if(e.isMatrix(o)){if(e.isScalar(a))return o;if(e.isVector(a))return e.getVectorFromMatrix(o);if(e.isMatrix(a))return o}else if(e.isMatrix(a)){if(e.isScalar(o))return a;if(e.isVector(o))return e.getVectorFromMatrix(a)}let c=e.getTypeLength(a)>e.getTypeLength(o)?a:o,l=e.getPromotedComponentType(i,s);return e.changeComponentType(c,l)}}}generate(e,t){let n=this.op,{aNode:i,bNode:s}=this,o=this.getNodeType(e,t),a=null,c=null;if(o!=="void")if(a=i.getNodeType(e),c=s?s.getNodeType(e):null,n==="<"||n===">"||n==="<="||n===">="||n==="=="||n==="!="){let d=Math.max(e.getTypeLength(a),e.getTypeLength(c));a=c=e.getTypeFromLength(d,e.getPromotedComponentType(i,s))}else n===">>"||n==="<<"?(a=o,c=e.changeComponentType(c,"uint")):e.isMatrix(a)?e.isScalar(c)?c="float":e.isVector(c)?c=e.getVectorFromMatrix(a):e.isMatrix(c)||(a=c=o):e.isMatrix(c)?e.isScalar(a)?a="float":e.isVector(a)?a=e.getVectorFromMatrix(c):a=c=o:a=c=o;else a=c=o;let l=i.build(e,a),u=s?s.build(e,c):null,h=e.getFunctionOperator(n);if(t!=="void"){let d=e.renderer.coordinateSystem===Xn;if(n==="=="||n==="!="||n==="<"||n===">"||n==="<="||n===">=")return d?e.isVector(a)?e.format(`${this.getOperatorMethod(e,t)}( ${l}, ${u} )`,o,t):e.format(`( ${l} ${n} ${u} )`,o,t):e.format(`( ${l} ${n} ${u} )`,o,t);if(n==="%")return e.isInteger(c)?e.format(`( ${l} % ${u} )`,o,t):e.format(`${this.getOperatorMethod(e,o)}( ${l}, ${u} )`,o,t);if(n==="!")return d&&e.isVector(a)?e.format(`not( ${l} )`,t):e.format(`( ${n} ${l} )`,a,t);if(n==="~")return e.format(`( ${n} ${l} )`,a,t);if(h)return e.format(`${h}( ${l}, ${u} )`,o,t);if(e.isMatrix(a)&&e.isScalar(c))return e.format(`( ${u} ${n} ${l} )`,o,t);if(e.isScalar(a)&&e.isMatrix(c))return e.format(`${l} ${n} ${u}`,o,t);{let f=`( ${l} ${n} ${u} )`;return!d&&o==="bool"&&e.isVector(a)&&e.isVector(c)&&(f=`all${f}`),e.format(f,o,t)}}else if(a!=="void")return h?e.format(`${h}( ${l}, ${u} )`,o,t):e.isMatrix(a)&&e.isScalar(c)?e.format(`${u} ${n} ${l}`,o,t):e.format(`${l} ${n} ${u}`,o,t)}serialize(e){super.serialize(e),e.op=this.op}deserialize(e){super.deserialize(e),this.op=e.op}},nv=J($e,"+").setParameterLength(2,1/0).setName("add"),vu=J($e,"-").setParameterLength(2,1/0).setName("sub"),Oi=J($e,"*").setParameterLength(2,1/0).setName("mul"),ep=J($e,"/").setParameterLength(2,1/0).setName("div"),tp=J($e,"%").setParameterLength(2).setName("mod"),iv=J($e,"==").setParameterLength(2).setName("equal"),sv=J($e,"!=").setParameterLength(2).setName("notEqual"),rv=J($e,"<").setParameterLength(2).setName("lessThan"),ov=J($e,">").setParameterLength(2).setName("greaterThan"),av=J($e,"<=").setParameterLength(2).setName("lessThanEqual"),cv=J($e,">=").setParameterLength(2).setName("greaterThanEqual"),lv=J($e,"&&").setParameterLength(2,1/0).setName("and"),uv=J($e,"||").setParameterLength(2,1/0).setName("or"),hv=J($e,"!").setParameterLength(1).setName("not"),dv=J($e,"^^").setParameterLength(2).setName("xor"),fv=J($e,"&").setParameterLength(2).setName("bitAnd"),pv=J($e,"~").setParameterLength(1).setName("bitNot"),mv=J($e,"|").setParameterLength(2).setName("bitOr"),gv=J($e,"^").setParameterLength(2).setName("bitXor"),xv=J($e,"<<").setParameterLength(2).setName("shiftLeft"),yv=J($e,">>").setParameterLength(2).setName("shiftRight"),_v=we(([r])=>(r.addAssign(1),r)),vv=we(([r])=>(r.subAssign(1),r)),Mv=we(([r])=>{let e=qr(r).toConst();return r.addAssign(1),e}),bv=we(([r])=>{let e=qr(r).toConst();return r.subAssign(1),e});U("add",nv);U("sub",vu);U("mul",Oi);U("div",ep);U("mod",tp);U("equal",iv);U("notEqual",sv);U("lessThan",rv);U("greaterThan",ov);U("lessThanEqual",av);U("greaterThanEqual",cv);U("and",lv);U("or",uv);U("not",hv);U("xor",dv);U("bitAnd",fv);U("bitNot",pv);U("bitOr",mv);U("bitXor",gv);U("shiftLeft",xv);U("shiftRight",yv);U("incrementBefore",_v);U("decrementBefore",vv);U("increment",Mv);U("decrement",bv);var A=class r extends ne{static get type(){return"MathNode"}constructor(e,t,n=null,i=null){if(super(),(e===r.MAX||e===r.MIN)&&arguments.length>3){let s=new r(e,t,n);for(let o=3;o<arguments.length-1;o++)s=new r(e,s,arguments[o]);t=s,n=arguments[arguments.length-1],i=null}this.method=e,this.aNode=t,this.bNode=n,this.cNode=i,this.isMathNode=!0}getInputType(e){let t=this.aNode.getNodeType(e),n=this.bNode?this.bNode.getNodeType(e):null,i=this.cNode?this.cNode.getNodeType(e):null,s=e.isMatrix(t)?0:e.getTypeLength(t),o=e.isMatrix(n)?0:e.getTypeLength(n),a=e.isMatrix(i)?0:e.getTypeLength(i),c;if(s>o&&s>a?c=t:o>a?c=n:a>s?c=i:c=t,e.isMatrix(c))return c;let l=Sv.has(this.method)?"float":e.getPromotedComponentType(this.aNode,this.bNode,this.cNode);return e.changeComponentType(c,l)}generateNodeType(e){let t=this.method;return t===r.LENGTH||t===r.DISTANCE||t===r.DOT||t===r.DETERMINANT?"float":t===r.CROSS?"vec3":t===r.ALL||t===r.ANY?"bool":t===r.EQUALS?e.changeComponentType(this.aNode.getNodeType(e),"bool"):this.getInputType(e)}setup(e){let{aNode:t,bNode:n,method:i}=this,s=null;if(i===r.ONE_MINUS)s=vu(1,t);else if(i===r.RECIPROCAL)s=ep(Le(1),t);else if(i===r.DIFFERENCE)s=Qr(vu(t,n));else if(i===r.TRANSFORM_DIRECTION){let o,a;e.isMatrix(t.getNodeType(e))?(o=t,a=n):(o=n,a=t),s=Kr(Oi(o,St(Qe(a),0)).xyz)}return s!==null?s:super.setup(e)}generate(e,t){if(e.getNodeProperties(this).outputNode)return super.generate(e,t);let i=this.method,s=this.getNodeType(e),o=this.getInputType(e),a=this.aNode,c=this.bNode,l=this.cNode,u=e.renderer.coordinateSystem;if(i===r.NEGATE)return e.format("( - "+a.build(e,o)+" )",s,t);{let h=[];return i===r.CROSS?h.push(a.build(e,s),c.build(e,s)):u===Xn&&i===r.STEP?h.push(a.build(e,e.getTypeLength(a.getNodeType(e))===1?"float":o),c.build(e,o)):u===Xn&&(i===r.MIN||i===r.MAX)?h.push(a.build(e,o),c.build(e,e.getTypeLength(c.getNodeType(e))===1?e.getComponentType(o):o)):i===r.REFRACT?h.push(a.build(e,o),c.build(e,o),l.build(e,"float")):i===r.MIX?h.push(a.build(e,o),c.build(e,o),l.build(e,e.getTypeLength(l.getNodeType(e))===1?"float":o)):(u===es&&i===r.ATAN&&c!==null&&(i="atan2"),e.shaderStage!=="fragment"&&(i===r.DFDX||i===r.DFDY)&&(fe(`TSL: '${i}' is not supported in the ${e.shaderStage} stage.`,this.stackTrace),i="/*"+i+"*/"),h.push(a.build(e,o)),c!==null&&h.push(c.build(e,o)),l!==null&&h.push(l.build(e,o))),e.format(`${e.getMethod(i,s)}( ${h.join(", ")} )`,s,t)}}serialize(e){super.serialize(e),e.method=this.method}deserialize(e){super.deserialize(e),this.method=e.method}};A.ALL="all";A.ANY="any";A.RADIANS="radians";A.DEGREES="degrees";A.EXP="exp";A.EXP2="exp2";A.LOG="log";A.LOG2="log2";A.SQRT="sqrt";A.INVERSE_SQRT="inversesqrt";A.FLOOR="floor";A.CEIL="ceil";A.NORMALIZE="normalize";A.FRACT="fract";A.SIN="sin";A.SINH="sinh";A.COS="cos";A.COSH="cosh";A.TAN="tan";A.TANH="tanh";A.ASIN="asin";A.ASINH="asinh";A.ACOS="acos";A.ACOSH="acosh";A.ATAN="atan";A.ATANH="atanh";A.ABS="abs";A.SIGN="sign";A.LENGTH="length";A.NEGATE="negate";A.ONE_MINUS="oneMinus";A.DFDX="dFdx";A.DFDY="dFdy";A.ROUND="round";A.RECIPROCAL="reciprocal";A.TRUNC="trunc";A.FWIDTH="fwidth";A.TRANSPOSE="transpose";A.DETERMINANT="determinant";A.INVERSE="inverse";A.EQUALS="equals";A.MIN="min";A.MAX="max";A.STEP="step";A.REFLECT="reflect";A.DISTANCE="distance";A.DIFFERENCE="difference";A.DOT="dot";A.CROSS="cross";A.POW="pow";A.TRANSFORM_DIRECTION="transformDirection";A.MIX="mix";A.CLAMP="clamp";A.REFRACT="refract";A.SMOOTHSTEP="smoothstep";A.FACEFORWARD="faceforward";var Sv=new Set([A.RADIANS,A.DEGREES,A.EXP,A.EXP2,A.LOG,A.LOG2,A.SQRT,A.INVERSE_SQRT,A.FLOOR,A.CEIL,A.NORMALIZE,A.FRACT,A.SIN,A.SINH,A.COS,A.COSH,A.TAN,A.TANH,A.ASIN,A.ASINH,A.ACOS,A.ACOSH,A.ATAN,A.ATANH,A.LENGTH,A.DFDX,A.DFDY,A.ROUND,A.TRUNC,A.FWIDTH,A.RECIPROCAL,A.STEP,A.REFLECT,A.DISTANCE,A.DOT,A.CROSS,A.POW,A.MIX,A.REFRACT,A.SMOOTHSTEP,A.FACEFORWARD]);var Tv=Le(Math.PI),YE=Le(Math.PI*2),$E=Le(Math.PI*2),ZE=Le(Math.PI*.5),wv=J(A,A.ALL).setParameterLength(1),Av=J(A,A.ANY).setParameterLength(1),Ev=J(A,A.RADIANS).setParameterLength(1),Cv=J(A,A.DEGREES).setParameterLength(1),Nv=J(A,A.EXP).setParameterLength(1),Rv=J(A,A.EXP2).setParameterLength(1),Pv=J(A,A.LOG).setParameterLength(1),Iv=J(A,A.LOG2).setParameterLength(1),np=J(A,A.SQRT).setParameterLength(1),Lv=J(A,A.INVERSE_SQRT).setParameterLength(1),Dv=J(A,A.FLOOR).setParameterLength(1),Fv=J(A,A.CEIL).setParameterLength(1),Kr=J(A,A.NORMALIZE).setParameterLength(1),oh=J(A,A.FRACT).setParameterLength(1),ah=J(A,A.SIN).setParameterLength(1),Uv=J(A,A.SINH).setParameterLength(1),ip=J(A,A.COS).setParameterLength(1),Ov=J(A,A.COSH).setParameterLength(1),Bv=J(A,A.TAN).setParameterLength(1),Vv=J(A,A.TANH).setParameterLength(1),sp=J(A,A.ASIN).setParameterLength(1),zv=J(A,A.ASINH).setParameterLength(1),kv=J(A,A.ACOS).setParameterLength(1),Gv=J(A,A.ACOSH).setParameterLength(1),rp=J(A,A.ATAN).setParameterLength(1,2),Hv=J(A,A.ATANH).setParameterLength(1),Qr=J(A,A.ABS).setParameterLength(1),ch=J(A,A.SIGN).setParameterLength(1),Wv=J(A,A.LENGTH).setParameterLength(1),Xv=J(A,A.NEGATE).setParameterLength(1),qv=J(A,A.ONE_MINUS).setParameterLength(1),op=J(A,A.DFDX).setParameterLength(1),ap=J(A,A.DFDY).setParameterLength(1),Yv=J(A,A.ROUND).setParameterLength(1),$v=J(A,A.RECIPROCAL).setParameterLength(1),Zv=J(A,A.TRUNC).setParameterLength(1),jv=J(A,A.FWIDTH).setParameterLength(1),Jv=J(A,A.TRANSPOSE).setParameterLength(1),Kv=J(A,A.DETERMINANT).setParameterLength(1),Qv=J(A,A.INVERSE).setParameterLength(1),cp=J(A,A.MIN).setParameterLength(2,1/0),lp=J(A,A.MAX).setParameterLength(2,1/0),Va=J(A,A.STEP).setParameterLength(2),e2=J(A,A.REFLECT).setParameterLength(2),t2=J(A,A.DISTANCE).setParameterLength(2),n2=J(A,A.DIFFERENCE).setParameterLength(2),eo=J(A,A.DOT).setParameterLength(2),up=J(A,A.CROSS).setParameterLength(2),lh=J(A,A.POW).setParameterLength(2),i2=r=>Oi(r,r),s2=r=>Oi(r,r,r),r2=r=>Oi(r,r,r,r),o2=J(A,A.TRANSFORM_DIRECTION).setParameterLength(2),a2=(r,e)=>Kr(Oi(e,St(Qe(r),0)).xyz),c2=(r,e)=>Kr(St(Qe(r),0).mul(e).xyz),l2=r=>Oi(ch(r),lh(Qr(r),1/3)),u2=r=>eo(r,r),ja=J(A,A.MIX).setParameterLength(3),Ja=(r,e=0,t=1)=>new A(A.CLAMP,ge(r),ge(e),ge(t)),hp=r=>Ja(r),h2=J(A,A.REFRACT).setParameterLength(3),Yr=J(A,A.SMOOTHSTEP).setParameterLength(3),d2=J(A,A.FACEFORWARD).setParameterLength(3),f2=we(([r])=>{let n=43758.5453,i=eo(r.xy,yi(12.9898,78.233)),s=tp(i,Tv);return oh(ah(s).mul(n))},{uv:"vec2",return:"float"}),p2=(r,e,t)=>ja(e,t,r),m2=(r,e,t)=>Yr(e,t,r),g2=(r,e)=>Va(e,r);U("all",wv);U("any",Av);U("radians",Ev);U("degrees",Cv);U("exp",Nv);U("exp2",Rv);U("log",Pv);U("log2",Iv);U("sqrt",np);U("inverseSqrt",Lv);U("floor",Dv);U("ceil",Fv);U("normalize",Kr);U("fract",oh);U("sin",ah);U("sinh",Uv);U("cos",ip);U("cosh",Ov);U("tan",Bv);U("tanh",Vv);U("asin",sp);U("asinh",zv);U("acos",kv);U("acosh",Gv);U("atan",rp);U("atanh",Hv);U("abs",Qr);U("sign",ch);U("length",Wv);U("lengthSq",u2);U("negate",Xv);U("oneMinus",qv);U("dFdx",op);U("dFdy",ap);U("round",Yv);U("reciprocal",$v);U("trunc",Zv);U("fwidth",jv);U("min",cp);U("max",lp);U("step",g2);U("reflect",e2);U("distance",t2);U("dot",eo);U("cross",up);U("pow",lh);U("pow2",i2);U("pow3",s2);U("pow4",r2);U("transformDirection",o2);U("transformNormalByViewMatrix",a2);U("transformNormalByInverseViewMatrix",c2);U("mix",p2);U("clamp",Ja);U("refract",h2);U("smoothstep",m2);U("faceForward",d2);U("difference",n2);U("saturate",hp);U("cbrt",l2);U("transpose",Jv);U("determinant",Kv);U("inverse",Qv);U("rand",f2);var za=class extends Error{constructor(e,t=null){super(e),this.name="NodeError",this.stackTrace=t}},Mu=class extends ne{static get type(){return"ConditionalNode"}constructor(e,t,n=null){super(),this.condNode=e,this.ifNode=t,this.elseNode=n}isCacheable(){return!1}generateNodeType(e){let{condNode:t,ifNode:n,elseNode:i}=e.getNodeProperties(this);if(n===void 0)return e.flowBuildStage(this,"setup"),this.getNodeType(e);let s=n.getNodeType(e);if(i!==null){let a=i.getNodeType(e);e.getTypeLength(a)>e.getTypeLength(s)&&(s=a)}let o=e.getTypeLength(t.getNodeType(e));return o>1&&!e.isReference(s)&&(e.getTypeLength(s)===1||e.isVector(e.getVectorType(s)))&&(s=e.getTypeFromLength(Math.max(o,e.getTypeLength(s)),e.getComponentType(s))),s}setup(e){let{condNode:t,ifNode:n,elseNode:i}=this,s=e.getNodeProperties(this);s.condNode=t,s.ifNode=n,s.elseNode=i}generate(e,t){let n=this.getNodeType(e),i=e.getDataFromNode(this);if(i.propertyName!==void 0)return e.format(i.propertyName,n,t);let{condNode:s,ifNode:o,elseNode:a}=e.getNodeProperties(this),c=e.currentFunctionNode,l=t!=="void",u=l?Za(n).build(e):"";i.propertyName=u;let h=s.getNodeType(e);if(e.getTypeLength(h)>1){let y=e.getVectorType(n);if(e.isReference(n)||!e.isVector(y))throw new za(`TSL: select() with a vector condition ("${h}") requires scalar or vector values, received "${n}".`,this.stackTrace);let v;a!==null?v=a.build(e,n):v=e.generateConst(n);let b=e.changeComponentType(n,"bool"),S=s.build(e,b),I=o.build(e,n),N=e.getVectorSelect(S,I,v,n);return l?(e.addFlowCode(`
${e.tab}${u} = ${N};

`),e.format(u,n,t)):""}let f=s.build(e,"bool");if(e.context.uniformFlow&&a!==null){let y=o.build(e,n),v=a.build(e,n),b=e.getTernary(f,y,v);return e.format(b,n,t)}e.addFlowCode(`
${e.tab}if ( ${f} ) {

`).addFlowTab();let g=e.getDataFromNode(s),x=g.propertyName===f&&g.assign!==!0?f:void 0,_=e.flowBlock;e.flowBlock={parent:_,guard:x};let M=o.build(e,n);if(e.flowBlock=_,M&&(l?M=u+" = "+M+";":(M="return "+M+";",c===null&&(ye("TSL: Return statement used in an inline 'Fn()'. Define a layout struct to allow return values.",this.stackTrace),M="// "+M))),e.removeFlowTab().addFlowCode(e.tab+"	"+M+`

`+e.tab+"}"),a!==null){e.addFlowCode(` else {

`).addFlowTab(),e.flowBlock={parent:_,guard:x!==void 0?"!"+x:void 0};let y=a.build(e,n);e.flowBlock=_,y&&(l?y=u+" = "+y+";":(y="return "+y+";",c===null&&(ye("TSL: Return statement used in an inline 'Fn()'. Define a layout struct to allow return values.",this.stackTrace),y="// "+y))),e.removeFlowTab().addFlowCode(e.tab+"	"+y+`

`+e.tab+`}

`)}else e.addFlowCode(`

`);return e.format(u,n,t)}},Ka=gt(Mu).setParameterLength(2,3);U("select",Ka);var ka=class extends ne{static get type(){return"ContextNode"}constructor(e=null,t={}){super(),this.isContextNode=!0,this.node=e,this.value=t}isCacheable(){return!1}getScope(){return this.node.getScope()}generateNodeType(e){return this.node.getNodeType(e)}getFlowContextData(){let e={};return this.traverse(t=>{t.isContextNode===!0&&(e=y_(e,t.value))}),e}getMemberType(e,t){return this.node.getMemberType(e,t)}analyze(e){if(e.increaseUsage(this)===1){let n=e.addContext(this.value);this.node.build(e,this),e.setContext(n)}}setup(e){let t=e.addContext(this.value);this.node.build(e),e.setContext(t)}generate(e,t){let n=e.addContext(this.value),i=this.node.build(e,t);return e.setContext(n),i}},Rs=(r=null,e={})=>{let t=r;return(t===null||t.isNode!==!0)&&(e=t||e,t=null),new ka(t,e)},x2=r=>Rs(r,{uniformFlow:!0}),dp=(r,e)=>Rs(r,{nodeName:e});function y2(r,e,t=null){return Rs(t,{getShadow:({light:n,shadowColorNode:i})=>e===n?i.mul(r):i})}function _2(r,e=null){return Rs(e,{getAO:(t,{material:n})=>n.transparent===!0?t:t!==null?t.mul(r):r})}function v2(r,e,t=null){let n=r.max(.001);return Rs(t,{getAO:(i,{material:s})=>s.transparent===!0?i:i!==null?i.mul(n):n,getGI:(i,{material:s})=>{if(s.transparent===!0)return i;let o=e.div(n);return i!==null?i.add(o):o}})}function M2(r,e){return ye('TSL: "label()" has been deprecated. Use "setName()" instead.'),dp(r,e)}U("context",Rs);U("label",M2);U("uniformFlow",x2);U("setName",dp);U("builtinShadowContext",(r,e,t)=>y2(e,t,r));U("builtinAOContext",(r,e)=>_2(e,r));U("builtinGIContext",(r,e,t)=>v2(e,t,r));var bu=class extends ne{static get type(){return"VarNode"}constructor(e,t=null,n=!1){super(),this.node=e,this.name=t,this.global=!0,this.isVarNode=!0,this.readOnly=n,this.parents=!0,this.assignable=!1}isCacheable(){return!1}setAssignable(e){return this.assignable=e,this}getAssignable(){return this.assignable}getMemberType(e,t){return this.node.getMemberType(e,t)}getElementType(e){return this.node.getElementType(e)}generateNodeType(e){return this.node.getNodeType(e)}getArrayCount(e){return this.node.getArrayCount(e)}_declaresAssignable(){return!1}_isFunctionScope(){return this.readOnly===!1&&this.assignable===!1}build(e,t=null){this._setupInspector(e);let n=this.getShared(e);if(this!==n)return n.build(e,t);let i=e.getDataFromNode(this);return this._updateAssignable(e,i,this.node),this.assignable&&i.forceDeclaration!==!0&&i.assign!==!0?this.node.build(e,t):super.build(e,t)}generate(e){let{node:t,name:n,readOnly:i}=this,s=this.getNodeType(e);if(s=="void")return this.isAssignable(e)!==!0&&fe('TSL: ".toVar()" can not be used with void type.',this.stackTrace),t.build(e);let o=e.getVectorType(s),a=t.build(e,o),c=e.getVarFromNode(this,n,o,void 0,i,this.assignable),l=e.getPropertyName(c),u=l;if(c.readOnly){let h=t.getArrayCount(e);u=e.isDeterministic(t)?e.generateConstStatement(c.type,l,h):e.generateLetStatement(c.type,l,h)}else c.local&&(u=e.generateVarStatement(c.type,l,c.count));return e.addLineFlowCode(`${u} = ${a}`,this),l}},fp=gt(bu),b2=(r,e=null)=>fp(r,e).toStack(),S2=(r,e=null)=>fp(r,e,!0).toStack();U("toVar",b2);U("toConst",S2);var Su=class extends ne{static get type(){return"SubBuild"}constructor(e,t,n=null){super(n),this.node=e,this.name=t,this.isSubBuildNode=!0}isCacheable(){return!1}generateNodeType(e){if(this.nodeType!==null)return this.nodeType;e.addSubBuild(this.name);let t=this.node.getNodeType(e);return e.removeSubBuild(),t}build(e,...t){this._setupInspector(e),e.addSubBuild(this.name);let n=this.node.build(e,...t);return e.removeSubBuild(),n}},Ff=(r,e,t=null)=>new Su(ge(r),e,t),Tu=class extends ne{static get type(){return"VaryingNode"}constructor(e,t=null){super(),this.node=Ff(e,"VERTEX"),this.name=t,this.isVaryingNode=!0,this.interpolationType=null,this.interpolationSampling=null,this.global=!0}isCacheable(){return!1}setInterpolation(e,t=null){return this.interpolationType=e,this.interpolationSampling=t,this}getHash(e){return this.name||super.getHash(e)}generateNodeType(e){return this.node.getNodeType(e)}setupVarying(e){let t=e.getNodeProperties(this),n=t.varying;if(n===void 0){let i=this.name,s=this.getNodeType(e),o=this.interpolationType,a=this.interpolationSampling;t.varying=n=e.getVaryingFromNode(this,i,s,o,a),t.node=Ff(this.node,"VERTEX")}return n.needsInterpolation||(n.needsInterpolation=e.shaderStage==="fragment"),n}setup(e){if(e.context.inlineVaryings===!0&&e.shaderStage==="fragment"){let t=this.node;for(;t.isSubBuildNode===!0;)t=t.node;if(t.isIndexNode!==!0&&(t.isAttributeNode!==!0||t.getContextAttribute(e)))return this.node}this.setupVarying(e),e.flowNodeFromShaderStage(Es.VERTEX,this.node)}analyze(e){if(e.getNodeProperties(this).outputNode)return super.analyze(e);this.setupVarying(e),e.flowNodeFromShaderStage(Es.VERTEX,this.node)}generate(e){let{outputNode:t}=e.getNodeProperties(this);if(t)return t.build(e,this.getNodeType(e));let n=e.getSubBuildProperty("property",e.currentStack),i=e.getNodeProperties(this),s=this.setupVarying(e),o=e.shaderStage===Es.VERTEX?e.flowBlock:null;if(i[n]!==o){let a=this.getNodeType(e),c=e.getPropertyName(s,Es.VERTEX);if(e.shaderStage===Es.VERTEX){let l=i.node.build(e,a);e.addLineFlowCode(`${c} = ${l}`,this)}else e.flowNodeFromShaderStage(Es.VERTEX,i.node,a,c);i[n]=o}return e.getPropertyName(s)}},to=gt(Tu).setParameterLength(1,2),T2=r=>to(r);U("toVarying",to);U("toVertexStage",T2);var w2=we(([r])=>{let e=r.mul(.9478672986).add(.0521327014).pow(2.4),t=r.mul(.0773993808),n=r.lessThanEqual(.04045);return ja(e,t,n)},{color:"vec3",return:"vec3"}),A2=we(([r])=>{let e=r.pow(.41666).mul(1.055).sub(.055),t=r.mul(12.92),n=r.lessThanEqual(.0031308);return ja(e,t,n)},{color:"vec3",return:"vec3"}),uh="WorkingColorSpace",E2="OutputColorSpace",Ga=class extends ne{static get type(){return"ColorSpaceNode"}constructor(e,t,n){super("vec4"),this.colorNode=e,this.source=t,this.target=n}resolveColorSpace(e,t){return t===uh?Je.workingColorSpace:t===E2?e.context.outputColorSpace||e.renderer.outputColorSpace:t}setup(e){let{colorNode:t}=this,n=this.resolveColorSpace(e,this.source),i=this.resolveColorSpace(e,this.target),s=t;return Je.enabled===!1||n===i||!n||!i||(Je.getTransfer(n)===Ti&&(s=St(w2(s.rgb),s.a)),Je.getPrimaries(n)!==Je.getPrimaries(i)&&(s=St(Ui(Je._getMatrix(new le,n,i)).mul(s.rgb),s.a)),Je.getTransfer(i)===Ti&&(s=St(A2(s.rgb),s.a))),s}},C2=(r,e)=>new Ga(ge(r),uh,e),pp=(r,e)=>new Ga(ge(r),e,uh);U("workingToColorSpace",C2);U("colorSpaceToWorking",pp);var Ha=class extends Ns{static get type(){return"ReferenceElementNode"}constructor(e,t){super(e,t),this.referenceNode=e,this.isReferenceElementNode=!0}generateNodeType(){return this.referenceNode.uniformType}generate(e){let t=super.generate(e),n=this.referenceNode.getNodeType(e),i=this.getNodeType(e);return e.format(t,n,i)}},wu=class extends ne{static get type(){return"ReferenceBaseNode"}constructor(e,t,n=null,i=null){super(),this.property=e,this.uniformType=t,this.object=n,this.count=i,this.properties=e.split("."),this.reference=n,this.node=null,this.group=null,this.updateType=Ie.OBJECT}isCacheable(){return!1}setGroup(e){return this.group=e,this}element(e){return new Ha(this,ge(e))}setNodeType(e){let t=Ye(null,e);this.group!==null&&t.setGroup(this.group),this.node=t}generateNodeType(e){return this.node===null&&(this.updateReference(e),this.updateValue()),this.node.getNodeType(e)}getValueFromReference(e=this.reference){let{properties:t}=this,n=e[t[0]];for(let i=1;i<t.length;i++)n=n[t[i]];return n}updateReference(e){return this.reference=this.object!==null?this.object:e.object,this.reference}setup(){return this.updateValue(),this.node}update(){this.updateValue()}updateValue(){this.node===null&&this.setNodeType(this.uniformType);let e=this.getValueFromReference();Array.isArray(e)?this.node.array=e:this.node.value=e}};var Au=class extends wu{static get type(){return"RendererReferenceNode"}constructor(e,t,n=null){super(e,t,n),this.renderer=n,this.setGroup(Ze)}updateReference(e){return this.reference=this.renderer!==null?this.renderer:e.renderer,this.reference}},N2=(r,e,t=null)=>new Au(r,e,t),Eu=class extends ne{static get type(){return"ToneMappingNode"}constructor(e,t=P2,n=null){super("vec3"),this._toneMapping=e,this.exposureNode=t,this.colorNode=n}customCacheKey(){return eh(this._toneMapping)}setToneMapping(e){return this._toneMapping=e,this}getToneMapping(){return this._toneMapping}setup(e){let t=this.colorNode||e.context.color,n=this._toneMapping;if(n===Mr)return t;let i=null,s=e.renderer.library.getToneMappingFunction(n);return s!==null?i=St(s(t.rgb,this.exposureNode),t.a):(fe("ToneMappingNode: Unsupported Tone Mapping configuration.",n),i=t),i}},R2=(r,e,t)=>new Eu(r,ge(e),ge(t)),P2=N2("toneMappingExposure","float");U("toneMapping",(r,e,t)=>R2(e,t,r));var Uf=new WeakMap;function Of(r,e){let t=Uf.get(r);return t===void 0&&(t=new Js(r,e),Uf.set(r,t)),t}var On=class extends Xr{static get type(){return"BufferAttributeNode"}constructor(e,t=null,n=0,i=0){super(e,t),this.isBufferNode=!0,this.bufferType=t,this.bufferStride=n,this.bufferOffset=i,this.usage=hs,this.instanced=!1,this.attribute=null,this.global=!0,e&&e.isBufferAttribute===!0&&e.itemSize<=4?(this.attribute=e,this.usage=e.usage,this.instanced=e.isInstancedBufferAttribute):e&&e.isInterleavedBufferAttribute===!0&&(this.attribute=e,this.usage=e.data.usage)}getHash(e){let t;if(this.bufferStride===0&&this.bufferOffset===0){let n=e.globalCache.getData(this.value);n===void 0&&(n={node:this},e.globalCache.setData(this.value,n)),t=n.node.id}else t=this.id;return String(t)}generateNodeType(e){return this.bufferType===null&&(this.bufferType=e.getTypeFromAttribute(this.attribute)),this.bufferType}setup(e){if(this.attribute!==null)return;let t=this.getNodeType(e),n=e.getTypeLength(t),i=this.value,s=this.bufferStride||n,o=this.bufferOffset,a;i.isInterleavedBuffer===!0?a=i:i.isBufferAttribute===!0?a=Of(i.array,s):a=Of(i,s);let c=new Ks(a,n,o);a.setUsage(this.usage),this.attribute=c,this.attribute.isInstancedBufferAttribute=this.instanced}generate(e){let t=this.getNodeType(e),n=e.context.nodeName;n!==void 0&&delete e.context.nodeName;let i=e.getBufferAttributeFromNode(this,t,n),s=e.getPropertyName(i),o=null;if(e.shaderStage==="vertex"||e.shaderStage==="compute")this.name=s,o=s;else{let a;n&&(a=n+"Varying"),o=to(this,a).build(e,t)}return o}getInputType(){return"bufferAttribute"}setUsage(e){return this.usage=e,this.attribute&&this.attribute.isBufferAttribute===!0&&(this.attribute.usage=e),this}setInstanced(e){return this.instanced=e,this}getObjectAttribute(){return this.attribute}};function I2(r,e=null,t=0,n=0,i=hs,s=!1){return e==="mat3"||e===null&&r.itemSize===9?Ui(new On(r,"vec3",9,0).setUsage(i).setInstanced(s),new On(r,"vec3",9,3).setUsage(i).setInstanced(s),new On(r,"vec3",9,6).setUsage(i).setInstanced(s)):e==="mat4"||e===null&&r.itemSize===16?Qf(new On(r,"vec4",16,0).setUsage(i).setInstanced(s),new On(r,"vec4",16,4).setUsage(i).setInstanced(s),new On(r,"vec4",16,8).setUsage(i).setInstanced(s),new On(r,"vec4",16,12).setUsage(i).setInstanced(s)):new On(r,e,t,n).setUsage(i)}var L2=(r,e=null,t=0,n=0)=>I2(r,e,t,n);U("toAttribute",r=>L2(r.value,r.bufferType));var nt=class r extends ne{static get type(){return"IndexNode"}constructor(e){super("uint"),this.scope=e,this.isIndexNode=!0}isCacheable(){return!1}generate(e){let t=this.getNodeType(e),n=this.scope,i;if(n===r.VERTEX)i=e.getVertexIndex();else if(n===r.INSTANCE)i=e.getInstanceIndex();else if(n===r.DRAW)i=e.getDrawIndex();else if(n===r.INVOCATION_LOCAL)i=e.getInvocationLocalIndex();else if(n===r.INVOCATION_SUBGROUP)i=e.getInvocationSubgroupIndex();else if(n===r.SUBGROUP)i=e.getSubgroupIndex();else throw new Error("THREE.IndexNode: Unknown scope: "+n);let s;return e.shaderStage==="vertex"||e.shaderStage==="compute"?s=i:s=to(this).build(e,t),s}};nt.VERTEX="vertex";nt.INSTANCE="instance";nt.SUBGROUP="subgroup";nt.INVOCATION_LOCAL="invocationLocal";nt.INVOCATION_SUBGROUP="invocationSubgroup";nt.DRAW="draw";var Bf=re(nt,nt.VERTEX),D2=re(nt,nt.INSTANCE),jE=re(nt,nt.SUBGROUP),JE=re(nt,nt.INVOCATION_SUBGROUP),KE=re(nt,nt.INVOCATION_LOCAL),QE=re(nt,nt.DRAW),Cu=class extends ne{static get type(){return"ComputeNode"}constructor(e,t){super("void"),this.isComputeNode=!0,this.computeNode=e,this.workgroupSize=t,this.count=null,this.dispatchSize=null,this.version=1,this.name="",this.onInitFunction=null,this.countNode=null,this.updateBeforeType=Ie.FRAME}isCacheable(){return!1}setName(e){return this.name=e,this}label(e){return ye('TSL: "label()" has been deprecated. Use "setName()" instead.',new an),this.setName(e)}onInit(e){return this.onInitFunction=e,this}getUpdateBeforeType(e){return e.compute!==this?this.updateBeforeType:Ie.NONE}updateBefore({renderer:e}){e.compute(this)}setup(e){this.count!==null&&this.countNode===null&&(this.countNode=Ye(this.count,"uint").onObjectUpdate(()=>this.count));let t=this.computeNode.build(e);if(t){let n=e.getNodeProperties(this);n.outputComputeNode=t.outputNode,t.outputNode=null}return t}generate(e,t){let{shaderStage:n}=e;if(n==="compute"){let i=this.computeNode.build(e,"void");if(i!==""&&e.addLineFlowCode(i,this),this.count!==null&&e.allowEarlyReturns===!0){let s=this.countNode.build(e,"uint"),o=D2.build(e,"uint");e.flow.code=`${e.tab}if ( ${o} >= ${s} ) { return; }

${e.flow.code}`}}else{let s=e.getNodeProperties(this).outputComputeNode;if(s)return s.build(e,t)}}},mp=(r,e=[64])=>{(e.length===0||e.length>3)&&fe("TSL: compute() workgroupSize must have 1, 2, or 3 elements",new an);for(let t=0;t<e.length;t++){let n=e[t];(typeof n!="number"||n<=0||!Number.isInteger(n))&&fe(`TSL: compute() workgroupSize element at index [ ${t} ] must be a positive integer`,new an)}for(;e.length<3;)e.push(1);return new Cu(ge(r),e)},F2=(r,e,t)=>{let n=mp(r,t);return typeof e=="number"?n.count=e:n.dispatchSize=e,n};U("compute",F2);U("computeKernel",mp);var Nu=class extends ne{static get type(){return"IsolateNode"}constructor(e,t=!0){super(),this.node=e,this.parent=t,this.isIsolateNode=!0}isCacheable(){return!1}generateNodeType(e){let t=e.getCache(),n=e.getCacheFromNode(this,this.parent);e.setCache(n);let i=this.node.getNodeType(e);return e.setCache(t),i}build(e,...t){this._setupInspector(e);let n=e.getCache(),i=e.getCacheFromNode(this,this.parent);e.setCache(i);let s=this.node.build(e,...t);return e.setCache(n),s}setParent(e){return this.parent=e,this}getParent(){return this.parent}},gp=r=>new Nu(ge(r));function U2(r,e=!0){return ye('TSL: "cache()" has been deprecated. Use "isolate()" instead.'),gp(r).setParent(e)}U("cache",U2);U("isolate",gp);var Ru=class extends ne{static get type(){return"BypassNode"}constructor(e,t){super(),this.isBypassNode=!0,this.outputNode=e,this.callNode=t}isCacheable(){return!1}generateNodeType(e){return this.outputNode.getNodeType(e)}generate(e){let t=this.callNode.build(e,"void");return t!==""&&e.addLineFlowCode(t,this),this.outputNode.build(e)}},O2=gt(Ru).setParameterLength(2);U("bypass",O2);var xp=we(([r,e,t,n=Le(0),i=Le(1),s=$a(!1)])=>{let o=r.sub(e).div(t.sub(e));return L_(s)&&(o=o.clamp()),o.mul(i.sub(n)).add(n)});function B2(r,e,t,n=Le(0),i=Le(1)){return xp(r,e,t,n,i,!0)}U("remap",xp);U("remapClamp",B2);var Pu=class extends ne{static get type(){return"ExpressionNode"}constructor(e="",t="void"){super(t),this.snippet=e}isCacheable(){return!1}generate(e,t){let n=this.getNodeType(e),i=this.snippet;if(n==="void")e.addLineFlowCode(i,this);else return e.format(i,n,t)}},xi=gt(Pu).setParameterLength(1,2),V2=r=>(r?Ka(r,xi("discard")):xi("discard")).toStack();U("discard",V2);var z2=we(([r])=>St(r.rgb.mul(r.a),r.a),{color:"vec4",return:"vec4"}),k2=we(([r])=>r.a.equal(0).select(St(0),St(r.rgb.div(r.a),r.a)),{color:"vec4",return:"vec4"}),Iu=class extends ne{static get type(){return"RenderOutputNode"}constructor(e,t,n){super("vec4"),this.colorNode=e,this._toneMapping=t,this.outputColorSpace=n,this.premultipliedAlpha=!0,this.isRenderOutputNode=!0}setToneMapping(e){return this._toneMapping=e,this}getToneMapping(){return this._toneMapping}setup({context:e}){let t=this.colorNode||e.color;t=St(t.rgb,t.a.clamp(0,1)),this.premultipliedAlpha===!0&&(t=k2(t));let n=(this._toneMapping!==null?this._toneMapping:e.toneMapping)||Mr,i=(this.outputColorSpace!==null?this.outputColorSpace:e.outputColorSpace)||jn;return n!==Mr&&(t=t.toneMapping(n)),i!==jn&&i!==Je.workingColorSpace&&(t=t.workingToColorSpace(i)),this.premultipliedAlpha===!0&&(t=z2(t)),t}},G2=(r,e=null,t=null)=>new Iu(ge(r),e,t);U("renderOutput",G2);var Lu=class extends ne{static get type(){return"DebugNode"}constructor(e,t=null){super(),this.node=e,this.callback=t}generateNodeType(e){return this.node.getNodeType(e)}setup(e){return this.node.build(e)}analyze(e){return this.node.build(e)}generate(e){let t=this.callback,n=this.node.build(e);if(t!==null)t(e,n);else{let i="--- TSL debug - "+e.shaderStage+" shader ---",s="-".repeat(i.length),o="";o+="// #"+i+`#
`,o+=e.flow.code.replace(/^\t/mg,"")+`
`,o+="/* ... */ "+n+` /* ... */
`,o+="// #"+s+`#
`,Zs(o)}return n}},H2=(r,e=null)=>new Lu(ge(r),e).toStack();U("debug",H2);var Du=class extends Jt{constructor(){super(),this._renderer=null,this.currentFrame=null,this.isRunning=!1,this.enabled=!0}get nodeFrame(){return this._renderer._nodes.nodeFrame}setRenderer(e){return this._renderer=e,this}getRenderer(){return this._renderer}begin(){this.isRunning=!0}finish(){this.isRunning=!1}inspect(){}computeAsync(){}beginCompute(){}finishCompute(){}beginRender(){}finishRender(){}copyTextureToTexture(){}copyFramebufferToTexture(){}dispose(){this.isRunning===!0&&this.finish(),this.dispatchEvent({type:"dispose"})}},Fu=class extends ne{static get type(){return"InspectorNode"}constructor(e,t="",n=null){super(),this.node=e,this.name=t,this.callback=n,this.updateType=Ie.FRAME,this.isInspectorNode=!0}getName(){return this.name||this.node.name}update(e){let{renderer:t}=e;t.backend.isWebGPUBackend!==!0&&t.inspector.constructor!==Du&&li('TSL: ".toInspector()" is only available with WebGPU.'),t.inspector.inspect(this)}generateNodeType(e){return this.node.getNodeType(e)}};function W2(r,e="",t=null){return r=ge(r),r._inspectorNode=new Fu(r,e,t),r}U("toInspector",W2);var Uu=class extends ne{static get type(){return"AttributeNode"}constructor(e,t=null){super(t),this.global=!0,this._attributeName=e}isCacheable(){return!1}getHash(e){return this.getAttributeName(e)}getContextAttribute(e){let t=e.context.getAttribute;return t?t(this.getAttributeName(e),e):null}getShared(e){return this.getContextAttribute(e)||super.getShared(e)}generateNodeType(e){let t=this.getContextAttribute(e);if(t)return t.getNodeType(e);let n=this.nodeType;if(n===null){let i=this.getAttributeName(e);if(e.hasGeometryAttribute(i)){let s=e.geometry.getAttribute(i);n=e.getTypeFromAttribute(s)}else n="float"}return n}setAttributeName(e){return this._attributeName=e,this}getAttributeName(){return this._attributeName}generate(e){let t=this.getAttributeName(e),n=this.getNodeType(e);if(e.hasGeometryAttribute(t)===!0){let s=e.geometry.getAttribute(t),o=e.getTypeFromAttribute(s),a=e.getAttribute(t,o);return e.shaderStage==="vertex"?e.format(a.name,o,n):to(this).build(e,n)}else return ye(`AttributeNode: Vertex attribute "${t}" not found on geometry.`),e.generateConst(n)}serialize(e){super.serialize(e),e.global=this.global,e._attributeName=this._attributeName}deserialize(e){super.deserialize(e),this.global=e.global,this._attributeName=e._attributeName}},hh=(r,e=null)=>new Uu(r,e),Wa=class extends ka{static get type(){return"OverrideContextNode"}constructor(e,t=null,n=null){let i={overrideNodes:e};n==="fragment"&&(i.inlineVaryings=!0),super(t,i),this.isOverrideContextNode=!0}};function X2(r,e=null,t=null){if(e&&e.isNode){let n=e;e=()=>n}return new Wa(new Map([[r,e]]),t)}U("overrideNode",(r,e,t)=>X2(e,t,r));function q2(r,e=null,t=null){let n=new Map;for(let[i,s]of r){let o=null;s!==null&&(o=typeof s=="function"?s:()=>s,t!==null&&(o=Y2(i,o,t))),n.set(i,o)}return new Wa(n,e,t)}U("overrideNodes",(r,e,t)=>q2(e,r,t));function Y2(r,e,t){return n=>n.shaderStage===t?e(n):r}var Ou=class extends ne{static get type(){return"LoopNode"}constructor(e=[]){super("void"),this.params=e}isCacheable(){return!1}getVarName(e){return String.fromCharCode(105+e)}getProperties(e){let t=e.getNodeProperties(this);if(t.stackNode!==void 0)return t;let n={},i=this._getInternalParams();for(let c=0,l=i.length-1;c<l;c++){let u=i[c],h=u.isNode!==!0&&u.name||this.getVarName(c),d=u.isNode!==!0&&u.type||"int";n[h]=xi(h,d)}let s=e.addStack(),o=i[i.length-1](n);t.returnsNode=o.context({nodeLoop:this,nodeBlock:e.createBlock()}),t.stackNode=s;let a=i[0];if(a.isNode!==!0&&typeof a.update=="function"){let c=we(a.update)(n);t.updateNode=c.context({nodeLoop:this})}return e.removeStack(),t}_getInternalParams(){let e=this.params;return typeof e[0]=="function"?[$a(!0),e[0]]:e}setup(e){this.getProperties(e)}generate(e){let t=this.getProperties(e),n=this._getInternalParams(),i=t.stackNode;for(let a=0,c=n.length-1;a<c;a++){let l=n[a],u=!1,h=null,d=null,f=null,p=null,g=null,x=null;l.isNode?l.getNodeType(e)==="bool"?(u=!0,p="bool",d=l.build(e,p)):(p="int",f=this.getVarName(a),h="0",d=l.build(e,p),g="<"):(p=l.type||"int",f=l.name||this.getVarName(a),h=l.start,d=l.end,g=l.condition,x=l.update,typeof h=="number"?h=e.generateConst(p,h):h&&h.isNode&&(h=h.build(e,p)),typeof d=="number"?d=e.generateConst(p,d):d&&d.isNode&&(d=d.build(e,p)),h!==void 0&&d===void 0?(h=h+" - 1",d="0",g=">="):d!==void 0&&h===void 0&&(h="0",g="<"),g===void 0&&(Number(h)>Number(d)?g=">=":g="<"));let _;if(u)_=`while ( ${d} )`;else{let M={start:h,end:d},y=M.start,v=M.end,b,S=()=>g.includes("<")?"+=":"-=";if(x!=null)switch(typeof x){case"function":b=e.flowStagesNode(t.updateNode,"void").code.replace(/\t|;/g,"");break;case"number":b=f+" "+S()+" "+e.generateConst(p,x);break;case"string":b=f+" "+x;break;default:x.isNode?b=f+" "+S()+" "+x.build(e):(fe("TSL: 'Loop( { update: ... } )' is not a function, string or number.",this.stackTrace),b="break /* invalid update */")}else p==="int"||p==="uint"?x=g.includes("<")?"++":"--":x=S()+" 1.",b=f+" "+x;let I=e.getVar(p,f)+" = "+y,N=f+" "+g+" "+v;_=`for ( ${I}; ${N}; ${b} )`}e.addFlowCode((a===0?`
`:"")+e.tab+_+` {

`).addFlowTab()}let s=e.flowBlock;e.flowBlock={parent:s};let o=i.build(e,"void");t.returnsNode.build(e,"void"),e.flowBlock=s,e.removeFlowTab().addFlowCode(`
`+e.tab+o);for(let a=0,c=n.length-1;a<c;a++)e.addFlowCode((a===0?"":e.tab)+`}

`).removeFlowTab();e.addFlowTab()}},Or=(...r)=>new Ou(Cs(r,"int")).toStack();var Vf=new mn,ti=class r extends ne{static get type(){return"Object3DNode"}constructor(e,t=null){super(),this.scope=e,this.object3d=t,this.updateType=Ie.OBJECT,this.uniformNode=new Fi(null)}isCacheable(){return!1}generateNodeType(){let e=this.scope;if(e===r.WORLD_MATRIX)return"mat4";if(e===r.POSITION||e===r.VIEW_POSITION||e===r.DIRECTION||e===r.SCALE)return"vec3";if(e===r.RADIUS)return"float"}update(e){let t=this.object3d,n=this.uniformNode,i=this.scope;if(i===r.WORLD_MATRIX)n.value=t.matrixWorld;else if(i===r.POSITION)n.value=n.value||new T,n.value.setFromMatrixPosition(t.matrixWorld);else if(i===r.SCALE)n.value=n.value||new T,n.value.setFromMatrixScale(t.matrixWorld);else if(i===r.DIRECTION)n.value=n.value||new T,t.getWorldDirection(n.value);else if(i===r.VIEW_POSITION){let s=e.camera;n.value=n.value||new T,n.value.setFromMatrixPosition(t.matrixWorld),n.value.applyMatrix4(s.matrixWorldInverse)}else if(i===r.RADIUS){let s=e.object.geometry;s.boundingSphere===null&&s.computeBoundingSphere(),Vf.copy(s.boundingSphere).applyMatrix4(t.matrixWorld),n.value=Vf.radius}}generate(e){let t=this.scope;return t===r.WORLD_MATRIX?this.uniformNode.nodeType="mat4":t===r.POSITION||t===r.VIEW_POSITION||t===r.DIRECTION||t===r.SCALE?this.uniformNode.nodeType="vec3":t===r.RADIUS&&(this.uniformNode.nodeType="float"),this.uniformNode.build(e)}serialize(e){super.serialize(e),e.scope=this.scope}deserialize(e){super.deserialize(e),this.scope=e.scope}};ti.WORLD_MATRIX="worldMatrix";ti.POSITION="position";ti.SCALE="scale";ti.VIEW_POSITION="viewPosition";ti.DIRECTION="direction";ti.RADIUS="radius";var Bu=class extends ne{constructor(e){super("float"),this.name=e,this.isBuiltinNode=!0}isCacheable(){return!1}generate(){return this.name}},Qa=gt(Bu).setParameterLength(1),Xa=class extends Fi{static get type(){return"BufferNode"}constructor(e,t,n=0){super(e,t),this.isBufferNode=!0,this.bufferType=t,this.bufferCount=n,this.updateRanges=[]}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}getElementType(e){return this.getNodeType(e)}getInputType(){return"buffer"}},$2=(r,e,t)=>new Xa(r,e,t),Vu=class extends Ns{static get type(){return"UniformArrayElementNode"}constructor(e,t){super(e,t),this.isArrayBufferElementNode=!0}generate(e){let t=super.generate(e),n=this.getNodeType(e),i=this.node.getPaddedType(e);return e.format(t,i,n)}},zu=class extends Xa{static get type(){return"UniformArrayNode"}constructor(e,t=null){super(null),this.array=e,this.elementType=t===null?Ia(e[0]):t,this.updateType=Ie.RENDER,this.isArrayBufferNode=!0}generateNodeType(e){return this.getPaddedType(e)}getElementType(){return this.elementType}getPaddedType(e){let t=this.elementType,n="vec4";return t==="mat2"?n=e.renderer.backend.isWebGLBackend===!0?"vec4":"mat2":/mat/.test(t)===!0?n="mat4":t.charAt(0)==="i"?n="ivec4":t.charAt(0)==="u"&&(n="uvec4"),n}update(){this.updateBuffer()}onUpdate(e,t){return e=e.bind(this),super.onUpdate((n,i)=>{e(n,i),this.updateBuffer()},t)}updateBuffer(){let{array:e,value:t}=this,n=this.elementType;if(n==="float"||n==="int"||n==="uint")for(let i=0;i<e.length;i++){let s=i*4;t[s]=e[i]}else if(n==="color")for(let i=0;i<e.length;i++){let s=i*4,o=e[i];t[s]=o.r,t[s+1]=o.g,t[s+2]=o.b||0}else if(n==="mat2")for(let i=0;i<e.length;i++){let s=i*4,o=e[i];t[s]=o.elements[0],t[s+1]=o.elements[1],t[s+2]=o.elements[2],t[s+3]=o.elements[3]}else if(n==="mat3")for(let i=0;i<e.length;i++){let s=i*16,o=e[i];t[s]=o.elements[0],t[s+1]=o.elements[1],t[s+2]=o.elements[2],t[s+4]=o.elements[3],t[s+5]=o.elements[4],t[s+6]=o.elements[5],t[s+8]=o.elements[6],t[s+9]=o.elements[7],t[s+10]=o.elements[8],t[s+15]=1}else if(n==="mat4")for(let i=0;i<e.length;i++){let s=i*16,o=e[i];for(let a=0;a<o.elements.length;a++)t[s+a]=o.elements[a]}else for(let i=0;i<e.length;i++){let s=i*4,o=e[i];t[s]=o.x,t[s+1]=o.y,t[s+2]=o.z||0,t[s+3]=o.w||0}}setup(e){let t=this.array.length,n=this.elementType,i=Float32Array,s=this.getPaddedType(e),o=e.getTypeLength(s);return n.charAt(0)==="i"&&(i=Int32Array),n.charAt(0)==="u"&&(i=Uint32Array),this.value=new i(t*o),this.bufferCount=t,this.bufferType=s,this.updateBuffer(),super.setup(e)}element(e){return new Vu(this,ge(e))}},ei=(r,e)=>new zu(r,e),Br,Vr,Ot=class r extends ne{static get type(){return"ScreenNode"}constructor(e){super(),this.scope=e,this.isViewportNode=!0}isCacheable(){return!1}generateNodeType(){return this.scope===r.VIEWPORT?"vec4":"vec2"}update({renderer:e}){let t=e.getRenderTarget();this.scope===r.VIEWPORT?t!==null?Vr.copy(t.viewport):(e.getViewport(Vr),Vr.multiplyScalar(e.getPixelRatio())):t!==null?(Br.width=t.width,Br.height=t.height):e.getDrawingBufferSize(Br)}setup(){let e=this.scope,t=null;e===r.SIZE?t=Ye(Br||(Br=new Y)).setGroup(Ze):e===r.VIEWPORT?t=Ye(Vr||(Vr=new ut)).setGroup(Ze):t=yi(yp.div(zf));let n=Ie.NONE;return(this.scope===r.SIZE||this.scope===r.VIEWPORT)&&(n=Ie.RENDER),this.updateType=n,t}generate(e){if(this.scope===r.COORDINATE){let t=e.getFragCoord();if(e.isFlipY()){let n=e.getNodeProperties(zf).outputNode.build(e);t=`${e.getType("vec2")}( ${t}.x, ${n}.y - ${t}.y )`}return t}return super.generate(e)}};Ot.COORDINATE="coordinate";Ot.VIEWPORT="viewport";Ot.SIZE="size";Ot.UV="uv";var dh=re(Ot,Ot.UV),zf=re(Ot,Ot.SIZE),yp=re(Ot,Ot.COORDINATE),_p=re(Ot,Ot.VIEWPORT),e4=_p.zw,t4=yp.sub(_p.xy);var kf=new WeakMap;function fh(r,e,t,n){let i=kf.get(r);i===void 0&&(i=new Map,kf.set(r,i));let s=t+":"+e.cameras.length,o=i.get(s);return o===void 0&&(o=n(e),i.set(s,o)),o}var iu=null,su=null,ru=null;var ph=Ye(0,"uint").setName("u_cameraIndex").setGroup(rh("cameraIndex")).toVarying("v_cameraIndex"),zr=Ye("float").setName("cameraNear").setGroup(Ze).onRenderUpdate(({camera:r})=>r.near),kr=Ye("float").setName("cameraFar").setGroup(Ze).onRenderUpdate(({camera:r})=>r.far);var Z2=we(({camera:r,renderer:e})=>{let t;return r.isArrayCamera&&r.cameras.length>0?t=fh(e,r,"cameraProjectionMatricesInverse",i=>{let s=i.cameras.map(o=>o.projectionMatrixInverse);return ei(s).setGroup(Ze).setName("cameraProjectionMatricesInverse").onRenderUpdate(({camera:o},a)=>{for(let c=0;c<o.cameras.length;c++)a.array[c]=o.cameras[c].projectionMatrixInverse})}).element(r.isMultiViewCamera?Qa("gl_ViewID_OVR"):ph):(iu===null&&(iu=Ye(r.projectionMatrixInverse).setName("cameraProjectionMatrixInverse").setGroup(Ze).onRenderUpdate(({camera:n})=>n.projectionMatrixInverse)),t=iu),t}).once()(),vp=we(({camera:r,renderer:e})=>{let t;return r.isArrayCamera&&r.cameras.length>0?t=fh(e,r,"cameraViewMatrices",i=>{let s=i.cameras.map(o=>o.matrixWorldInverse);return ei(s).setGroup(Ze).setName("cameraViewMatrices").onRenderUpdate(({camera:o},a)=>{for(let c=0;c<o.cameras.length;c++)a.array[c]=o.cameras[c].matrixWorldInverse})}).element(r.isMultiViewCamera?Qa("gl_ViewID_OVR"):ph):(su===null&&(su=Ye(r.matrixWorldInverse).setName("cameraViewMatrix").setGroup(Ze).onRenderUpdate(({camera:n})=>n.matrixWorldInverse)),t=su),t}).once()(),mh=we(({camera:r,renderer:e})=>{let t;return r.isArrayCamera&&r.cameras.length>0?t=fh(e,r,"cameraWorldMatrices",i=>{let s=i.cameras.map(o=>o.matrixWorld);return ei(s).setGroup(Ze).setName("cameraWorldMatrices").onRenderUpdate(({camera:o},a)=>{for(let c=0;c<o.cameras.length;c++)a.array[c]=o.cameras[c].matrixWorld})}).element(r.isMultiViewCamera?Qa("gl_ViewID_OVR"):ph):(ru===null&&(ru=Ye(r.matrixWorld).setName("cameraWorldMatrix").setGroup(Ze).onRenderUpdate(({camera:n})=>n.matrixWorld)),t=ru),t}).once()();var Bt=class extends ti{static get type(){return"ModelNode"}constructor(e){super(e)}update(e){this.object3d=e.object,super.update(e)}},n4=re(Bt,Bt.DIRECTION),Mp=re(Bt,Bt.WORLD_MATRIX),i4=re(Bt,Bt.POSITION),s4=re(Bt,Bt.SCALE),r4=re(Bt,Bt.VIEW_POSITION),o4=re(Bt,Bt.RADIUS),j2=Ye(new le).onObjectUpdate(({object:r},e)=>e.value.getNormalMatrix(r.matrixWorld));var J2=we(r=>r.context.modelViewMatrix||K2).once()().toVar("modelViewMatrix"),K2=vp.mul(Mp);var Q2=we(r=>r.shaderStage!=="fragment"?(li("TSL: `clipSpace` is only available in fragment stage."),St()):r.context.clipSpace.toVarying("v_clipSpace")).once()();var on=we(r=>{if(r.shaderStage==="fragment"&&r.material.vertexNode){let e=Z2.mul(Q2);return e.xyz.div(e.w).toVar("positionView")}return r.context.setupPositionView().toVarying("v_positionView")},"vec3").once(["POSITION","VERTEX"])(),bp=we(r=>{let e;return r.camera.isOrthographicCamera?e=Qe(0,0,1):e=on.negate().toVarying("v_positionViewDirection").normalize(),e.toVar("positionViewDirection")},"vec3").once(["POSITION"])(),ec=(r=0)=>hh("uv"+(r>0?r:""),"vec2");var ku=class extends ne{static get type(){return"FrontFacingNode"}constructor(){super("bool"),this.isFrontFacingNode=!0}isCacheable(){return!1}generate(e){if(e.shaderStage!=="fragment")return"true";let{material:t}=e;return t.side===Ci?"false":e.getFrontFacing()}},eM=re(ku),Sp=Le(eM).mul(2).sub(1),tc=we(([r],{material:e})=>{let t=e.side;return t===Ci?r=r.mul(-1):t===ke&&(r=r.mul(Sp)),r});var tM=hh("normal","vec3"),nM=we(r=>r.geometry.hasAttribute("normal")===!1?(ye('TSL: Vertex attribute "normal" not found on geometry.'),Qe(0,1,0)):tM,"vec3").once()().toVar("normalLocal"),iM=on.dFdx().cross(on.dFdy()).normalize().toVar("normalFlat"),sM=we(r=>{let e;return r.isFlatShading()?e=iM:e=Tp(nM).toVarying("v_normalViewGeometry").normalize(),e},"vec3").once()().toVar("normalViewGeometry");var ni=we(r=>{let e;return r.subBuildFn==="NORMAL"||r.subBuildFn==="VERTEX"?(e=sM,r.isFlatShading()!==!0&&(e=tc(e))):e=r.context.setupNormal().context({getUV:null,getTextureLevel:null}),e},"vec3").once(["NORMAL","VERTEX"])().toVar("normalView");var rM=we(([r,e=Mp])=>Ui(e).inverse().transpose().mul(r).normalize());U("transformNormal",rM);var Tp=we(([r],e)=>{let t=e.context.modelNormalViewMatrix;return t?r.transformNormalByViewMatrix(t):j2.mul(r).transformNormalByViewMatrix(vp)});var Gu=class extends Fi{static get type(){return"MaxMipLevelNode"}constructor(e){super(0),this._textureNode=e,this.updateType=Ie.FRAME}get textureNode(){return this._textureNode}get texture(){return this._textureNode.value}update(){let e=this.texture,t=e.images,n=t&&t.length>0?t[0]&&t[0].image||t[0]:e.image;if(n&&n.width!==void 0){let{width:i,height:s}=n;this.value=Math.log2(Math.max(i,s))}}},oM=gt(Gu).setParameterLength(1);var Gf=r=>Qe(r,np(hp(Le(1).sub(eo(r,r)))));var Hu=class extends ne{static get type(){return"TextureSizeNode"}constructor(e,t=null){super("uvec2"),this.isTextureSizeNode=!0,this.textureNode=e,this.levelNode=t}isCacheable(){return!1}generate(e){let t=this.textureNode.build(e,"property"),n=this.levelNode===null?"0":this.levelNode.build(e,"int"),i=e.generateTextureSize(this.textureNode.value,t,n);return e.format(i,this.getNodeType(e))}},Hf=gt(Hu).setParameterLength(1,2),wp=new ft,$r=class extends Fi{static get type(){return"TextureNode"}constructor(e=wp,t=null,n=null,i=null){super(e),this.isTextureNode=!0,this.uvNode=t,this.levelNode=n,this.biasNode=i,this.compareNode=null,this.depthNode=null,this.gradNode=null,this.gatherNode=null,this.offsetNode=null,this.sampler=!0,this.updateMatrix=!1,this.referenceNode=null,this._mergeable=!0,this._value=e,this._matrixUniform=null,this._flipYUniform=null,this._samplerComparison=!1,this.setUpdateMatrix(t===null)}set mergeable(e){this.referenceNode?this.referenceNode.mergeable=e:this._mergeable=e}get mergeable(){return this.referenceNode?this.referenceNode.mergeable:this._mergeable}set value(e){this.referenceNode?this.referenceNode.value=e:this._value=e}get value(){return this.referenceNode?this.referenceNode.value:this._value}getUniformHash(e){return this.referenceNode&&!this.referenceNode.mergeable?this.referenceNode.getHash(e):this._mergeable?this.value.uuid:this.getHash(e)}customCacheKey(){let{type:e,minFilter:t,magFilter:n}=this.value;return eh(this.id,e,t,n)}generateNodeType(){return this.gatherNode!==null?"vec4":g_(this.value)}getInputType(){return"texture"}getDefaultUV(){return ec(this.value.channel)}updateReference(){return this.value}getTransformedUV(e){return this._getMatrixUniform().mul(Qe(e,1)).xy}_getTransformedGradient(e){return this._getMatrixUniform().mul(Qe(e,0)).xy}_getMatrixUniform(){let e=this.getBase();return e._matrixUniform===null&&(e._matrixUniform=Ye(e.value.matrix).onObjectUpdate(()=>{let t=e.value;return t.matrixAutoUpdate===!0&&t.updateMatrix(),t.matrix})),e._matrixUniform}setUpdateMatrix(e){return this.updateMatrix=e,this}setupUV(e,t){if(e.isFlipY()){let n=this.getBase();n._flipYUniform===null&&(n._flipYUniform=Ye(!1).onObjectUpdate(()=>{let i=n.value;return i.image instanceof ImageBitmap&&i.flipY===!0||i.isRenderTargetTexture===!0||i.isFramebufferTexture===!0||i.isDepthTexture===!0})),t=t.toVar(),this.sampler?t=n._flipYUniform.select(t.flipY(),t):t=n._flipYUniform.select(t.setY(qr(Hf(this,this.levelNode).y).sub(qr(t.y)).sub(1)),t)}return t}setup(e){let t=e.getNodeProperties(this);t.referenceNode=this.referenceNode;let n=this.value;if(!n||n.isTexture!==!0)throw new za("THREE.TSL: `texture( value )` function expects a valid instance of THREE.Texture().",this.stackTrace);let i=we(()=>{let l=this.uvNode;return(l===null||e.context.forceUVContext===!0)&&e.context.getUV&&(l=e.context.getUV(this,e)),l||(l=this.getDefaultUV()),this.updateMatrix===!0&&(l=this.getTransformedUV(l)),l=this.setupUV(e,l),l})(),s=this.levelNode;s===null&&e.context.getTextureLevel&&(s=e.context.getTextureLevel(this));let o=null,a=null;if(this.compareNode!==null)if(e.renderer.hasCompatibility(Nl.TEXTURE_COMPARE))o=this.compareNode;else{let l=n.compareFunction;l===null||l===El||l===Cl||l===la||l===ua?a=this.compareNode:(o=this.compareNode,li('TSL: Only "LessCompare", "LessEqualCompare", "GreaterCompare" and "GreaterEqualCompare" are supported for depth texture comparison fallback.'))}let c=this.gradNode;if(c===null&&this.uvNode===null&&s===null&&this.biasNode===null&&this.sampler===!0&&e.context.getTextureGradient){let l=e.context.getTextureGradient(this,e);l&&(c=this.updateMatrix===!0?l.map(u=>this._getTransformedGradient(u)):l)}t.uvNode=i,t.levelNode=s,t.biasNode=this.biasNode,t.compareNode=o,t.compareStepNode=a,t.gradNode=c,t.gatherNode=this.gatherNode,t.depthNode=this.depthNode,t.offsetNode=this.offsetNode}generateUV(e,t){return t.build(e,this.sampler===!0?"vec2":"ivec2")}generateOffset(e,t){return t.build(e,"ivec2")}generateSnippet(e,t,n,i,s,o,a,c,l,u,h){let d=this.value,f;return s?f=e.generateTextureBias(d,t,n,s,o,u):c?f=e.generateTextureGrad(d,t,n,c,o,u):l?a?f=e.generateTextureGatherCompare(d,t,n,a,o,u,h):f=e.generateTextureGather(d,t,n,l,o,u,h):a?f=e.generateTextureCompare(d,t,n,a,o,u):this.sampler===!1?f=e.generateTextureLoad(d,t,n,i,o,u):i?f=e.generateTextureLevel(d,t,n,i,o,u):f=e.generateTexture(d,t,n,o,u),f}generate(e,t){let n=this.value,i=e.getNodeProperties(this),s=super.generate(e,"property");if((t==="samplerComparison"||i.compareNode!==null)&&(this.getSharedNode(e)._samplerComparison=!0),/^sampler/.test(t))return s+"_sampler";if(e.isReference(t))return s;{let o=e.getDataFromNode(this),a=this.getNodeType(e),c=o.propertyName;if(c===void 0){let{uvNode:u,levelNode:h,biasNode:d,compareNode:f,compareStepNode:p,depthNode:g,gradNode:x,gatherNode:_,offsetNode:M}=i,y=this.generateUV(e,u),v=h?h.build(e,"float"):null,b=d?d.build(e,"float"):null,S=g?g.build(e,"int"):null,I=f?f.build(e,"float"):null,N=p?p.build(e,"float"):null,L=x?[x[0].build(e,"vec2"),x[1].build(e,"vec2")]:null,D=_?_.build(e,"int"):null,C=M?this.generateOffset(e,M):null,R=this.getBase()._flipYUniform,F=R?R.build(e,"bool"):null,E=S;E===null&&n.isArrayTexture&&this.isTexture3DNode!==!0&&(E="0");let O=e.getVarFromNode(this);c=e.getPropertyName(O);let z=this.generateSnippet(e,s,y,v,b,E,I,L,D,C,F),B;if(n.isDepthTexture===!0&&D===null?B="float":B=n.type===br?"uvec4":n.type===sa?"ivec4":"vec4",z=e.format(z,B,a),N!==null){let G=n.compareFunction;G===la||G===ua?z=Va(xi(z,a),xi(N,"float")).build(e,a):z=Va(xi(N,"float"),xi(z,a)).build(e,a)}e.addLineFlowCode(`${c} = ${z}`,this),o.snippet=z,o.propertyName=c}let l=c;return e.needsToWorkingColorSpace(n)&&(l=pp(xi(l,a),n.colorSpace).setup(e).build(e,a)),e.format(l,a,t)}}setSampler(e){return this.sampler=e,this}getSampler(){return this.sampler}sample(e){let t=this.clone();return t.uvNode=ge(e),t.referenceNode=this.getBase(),t}load(e){return this.sample(e).setSampler(!1)}blur(e){let t=this.clone();t.biasNode=ge(e).mul(oM(t)),t.referenceNode=this.getBase();let n=t.value;return t.generateMipmaps===!1&&(n&&n.generateMipmaps===!1||n.minFilter===En||n.magFilter===En)&&(ye("TSL: texture().blur() requires mipmaps and sampling. Use .generateMipmaps=true and .minFilter/.magFilter=THREE.LinearFilter in the Texture."),t.biasNode=null),t}level(e){let t=this.clone();return t.levelNode=ge(e),t.referenceNode=this.getBase(),t}size(e){return Hf(this,e)}bias(e){let t=this.clone();return t.biasNode=ge(e),t.referenceNode=this.getBase(),t}getBase(){return this.referenceNode?this.referenceNode.getBase():this}compare(e){let t=this.clone();return t.compareNode=ge(e),t.referenceNode=this.getBase(),t}grad(e,t){let n=this.clone();return n.gradNode=[ge(e),ge(t)],n.referenceNode=this.getBase(),n}gather(e=0){let t=this.clone();return t.gatherNode=ge(e),t.referenceNode=this.getBase(),t}isSampleCompare(){return this.compareNode!==null||this._samplerComparison===!0}depth(e){let t=this.clone();return t.depthNode=ge(e),t.referenceNode=this.getBase(),t}offset(e){let t=this.clone();return t.offsetNode=ge(e),t.referenceNode=this.getBase(),t}serialize(e){super.serialize(e),e.value=this.value.toJSON(e.meta).uuid,e.sampler=this.sampler,e.updateMatrix=this.updateMatrix}deserialize(e){super.deserialize(e),this.value=e.meta.textures[e.value],this.sampler=e.sampler,this.updateMatrix=e.updateMatrix}clone(){let e=new this.constructor(this.value,this.uvNode,this.levelNode,this.biasNode);return e.sampler=this.sampler,e.depthNode=this.depthNode,e.compareNode=this.compareNode,e.gradNode=this.gradNode,e.gatherNode=this.gatherNode,e.offsetNode=this.offsetNode,e}},aM=gt($r).setParameterLength(1,4).setName("texture"),nc=(r=wp,e=null,t=null,n=null)=>{let i;return r&&r.isTextureNode===!0?(i=r.clone(),i.referenceNode=r.getBase(),e!==null&&(i.uvNode=ge(e)),t!==null&&(i.levelNode=ge(t)),n!==null&&(i.biasNode=ge(n))):i=aM(r,e,t,n),i};var Di=new Y,Wu=class extends $r{static get type(){return"ViewportTextureNode"}constructor(e=dh,t=null,n=null){let i=null;n===null?(i=new tr,i.minFilter=fi,n=i):i=n,super(n,e,t),this.generateMipmaps=!1,this.defaultFramebuffer=i,this.isOutputTextureNode=!0,this.updateBeforeType=Ie.RENDER,this._cacheTextures=new WeakMap}getTextureForReference(e=null){let t,n;if(this.referenceNode?(t=this.referenceNode.defaultFramebuffer,n=this.referenceNode._cacheTextures):(t=this.defaultFramebuffer,n=this._cacheTextures),e===null)return t;if(n.has(e)===!1){let i=t.clone();n.set(e,i)}return n.get(e)}updateReference(e){let t=e.renderer,n=t.getRenderTarget(),i=t.getCanvasTarget(),s=n||i;return this.value=this.getTextureForReference(s),this.value}updateBefore(e){let t=e.renderer,n=t.getRenderTarget(),i=t.getCanvasTarget(),s=n||i;s===null?t.getDrawingBufferSize(Di):s.getDrawingBufferSize?s.getDrawingBufferSize(Di):Di.set(s.width,s.height);let o=this.getTextureForReference(s);(o.image.width!==Di.width||o.image.height!==Di.height)&&(o.image.width=Di.width,o.image.height=Di.height,o.needsUpdate=!0);let a=o.generateMipmaps;o.generateMipmaps=this.generateMipmaps,t.copyFramebufferToTexture(o),o.generateMipmaps=a}clone(){let e=new this.constructor(this.uvNode,this.levelNode,this.value);return e.generateMipmaps=this.generateMipmaps,e}};var ou=null,Xu=class extends Wu{static get type(){return"ViewportDepthTextureNode"}constructor(e=dh,t=null,n=null){n===null&&(ou===null&&(ou=new os),n=ou),super(e,t,n)}},cM=gt(Xu).setParameterLength(0,3),bn=class r extends ne{static get type(){return"ViewportDepthNode"}constructor(e,t=null){super("float"),this.scope=e,this.valueNode=t,this.isViewportDepthNode=!0}isCacheable(){return!1}generate(e){let{scope:t}=this;return t===r.DEPTH_BASE?e.getFragDepth():super.generate(e)}setup({camera:e}){let{scope:t}=this,n=this.valueNode,i=null;if(t===r.DEPTH_BASE)n!==null&&(i=Ap().assign(n));else if(t===r.DEPTH)e.isOrthographicCamera!==!0?i=lM(on.z,zr,kr):i=au(on.z,zr,kr);else if(t===r.LINEAR_DEPTH)if(n!==null)if(e.isOrthographicCamera!==!0){let s=uM(n,zr,kr);i=au(s,zr,kr)}else i=n;else i=au(on.z,zr,kr);return i}};bn.DEPTH_BASE="depthBase";bn.DEPTH="depth";bn.LINEAR_DEPTH="linearDepth";var au=(r,e,t)=>r.add(e).div(e.sub(t));var lM=(r,e,t)=>e.add(r).mul(t).div(t.sub(e).mul(r));var uM=we(([r,e,t],n)=>n.renderer.reversedDepthBuffer===!0?e.mul(t).div(e.sub(t).mul(r).sub(e)):e.mul(t).div(t.sub(e).mul(r).sub(t)));var Ap=gt(bn,bn.DEPTH_BASE),hM=re(bn,bn.DEPTH),dM=gt(bn,bn.LINEAR_DEPTH).setParameterLength(0,1),a4=dM(cM());hM.assign=r=>Ap(r);var c4=new is,l4=new T,u4=new T,h4=new T,d4=new Fe,f4=new T(0,0,-1),p4=new ut,m4=new T,g4=new T,x4=new ut,y4=new Y,fM=new js,_4=dh.flipX();fM.depthTexture=new os(1,1);var pM=Ye(0).onReference(({material:r})=>r).onObjectUpdate(({material:r})=>r.refractionRatio);var mM=bp.negate().reflect(ni),gM=bp.negate().refract(ni,pM),xM=mM.transformDirection(mh).toVar("reflectVector"),yM=gM.transformDirection(mh).toVar("refractVector"),_M=new nr,qu=class extends $r{static get type(){return"CubeTextureNode"}constructor(e,t=null,n=null,i=null){super(e,t,n,i),this.isCubeTextureNode=!0}getInputType(){return this.value.isDepthTexture===!0?"cubeDepthTexture":"cubeTexture"}getDefaultUV(){let e=this.value;return e.mapping===na?xM:e.mapping===ia?yM:(fe('CubeTextureNode: Mapping "%s" not supported.',e.mapping),Qe(0,0,0))}setUpdateMatrix(){}setupUV(e,t){let n=this.value;return(e.renderer.coordinateSystem===es||!n.isRenderTargetTexture&&!n.isDepthTexture)&&(t=Qe(t.x.negate(),t.yz)),t}generateUV(e,t){return t.build(e,this.sampler===!0?"vec3":"ivec3")}},vM=gt(qu).setParameterLength(1,4).setName("cubeTexture"),MM=(r=_M,e=null,t=null,n=null)=>{let i;return r&&r.isCubeTextureNode===!0?(i=r.clone(),i.referenceNode=r,e!==null&&(i.uvNode=ge(e)),t!==null&&(i.levelNode=ge(t)),n!==null&&(i.biasNode=ge(n))):i=vM(r,e,t,n),i};var Yu=class extends ne{static get type(){return"ReferenceNode"}constructor(e,t,n=null,i=null){super(),this.property=e,this.uniformType=t,this.object=n,this.count=i,this.properties=e.split("."),this.reference=n,this.node=null,this.group=null,this.name=null,this.updateType=Ie.OBJECT}isCacheable(){return!1}element(e){return new Ha(this,ge(e))}setGroup(e){return this.group=e,this}setName(e){return this.name=e,this}label(e){return ye('TSL: "label()" has been deprecated. Use "setName()" instead.'),this.setName(e)}setNodeType(e){let t=null;this.count!==null?t=$2(null,e,this.count):Array.isArray(this.getValueFromReference())?(t=ei(null,e),t.updateType=Ie.OBJECT):e==="texture"?t=nc(null):e==="cubeTexture"?t=MM(null):t=Ye(null,e),this.group!==null&&t.setGroup(this.group),this.name!==null&&t.setName(this.name),this.node=t}generateNodeType(e){return this.node===null&&(this.updateReference(e),this.updateValue()),this.node.getNodeType(e)}getValueFromReference(e=this.reference){let{properties:t}=this,n=e[t[0]];for(let i=1;i<t.length;i++)n=n[t[i]];return n}updateReference(e){return this.reference=this.object!==null?this.object:e.object,this.reference}setup(){return this.updateValue(),this.node}update(){this.updateValue()}updateValue(){this.node===null&&this.setNodeType(this.uniformType);let e=this.getValueFromReference();Array.isArray(e)?this.node.array=e:this.node.value=e}};var $u=class extends Yu{static get type(){return"MaterialReferenceNode"}constructor(e,t,n=null){super(e,t,n),this.material=n,this.isMaterialReferenceNode=!0}updateReference(e){return this.reference=this.material!==null?this.material:e.material,this.reference}},bM=(r,e,t=null)=>new $u(r,e,t),Ep=ec(),SM=on.dFdx(),TM=on.dFdy(),Cp=Ep.dFdx(),Np=Ep.dFdy(),Rp=ni,Pp=TM.cross(Rp),Ip=Rp.cross(SM),Zu=Pp.mul(Cp.x).add(Ip.mul(Np.x)),ju=Pp.mul(Cp.y).add(Ip.mul(Np.y)),Wf=Zu.dot(Zu).max(ju.dot(ju)),Lp=Wf.equal(0).select(0,Wf.inverseSqrt()),wM=Zu.mul(Lp).toVar("tangentViewFrame"),AM=ju.mul(Lp).toVar("bitangentViewFrame"),Dp=hh("tangent","vec4"),EM=Dp.xyz.toVar("tangentLocal"),Fp=we(r=>{let e;return r.subBuildFn==="VERTEX"||r.geometry.hasAttribute("tangent")?e=J2.mul(St(EM,0)).xyz.toVarying("v_tangentView").normalize():e=wM,r.isFlatShading()!==!0&&(e=tc(e)),e},"vec3").once(["NORMAL","VERTEX"])().toVar("tangentView");var CM=we(([r,e],t)=>{let n=r.mul(Dp.w).xyz;return t.subBuildFn==="NORMAL"&&t.isFlatShading()!==!0&&(n=n.toVarying(e)),n}).once(["NORMAL"]);var NM=we(r=>{let e;return r.subBuildFn==="VERTEX"||r.geometry.hasAttribute("tangent")?e=CM(ni.cross(Fp),"v_bitangentView").normalize():e=AM,r.isFlatShading()!==!0&&(e=tc(e)),e},"vec3").once(["NORMAL","VERTEX"])().toVar("bitangentView");var RM=Ui(Fp,NM,ni).toVar("TBNViewMatrix");var Ju=class extends ne{static get type(){return"NormalMapNode"}constructor(e,t=null){super("vec3"),this.node=e,this.scaleNode=t,this.normalMapType=us,this.unpackNormalMode=Sr}setup(e){let{normalMapType:t,scaleNode:n,unpackNormalMode:i}=this,s=this.node.mul(2).sub(1);if(t===us?i===ca?s=Gf(s.xy):i===Al?s=Gf(s.yw):i!==Sr&&fe(`THREE.NodeMaterial: Unexpected unpack normal mode: ${i}`):i!==Sr&&fe(`THREE.NodeMaterial: Normal map type '${t}' is not compatible with unpack normal mode '${i}'`),n!==null){let a=n;e.isFlatShading()===!0&&(a=tc(a)),s=Qe(s.xy.mul(a),s.z)}let o=null;return t===wl?o=Tp(s):t===us?o=RM.mul(s).normalize():(fe(`NodeMaterial: Unsupported normal map type: ${t}`),o=ni),o}},Xf=gt(Ju).setParameterLength(1,2),PM=we(({textureNode:r,bumpScale:e})=>{let t=i=>r.isolate().context({getUV:s=>i(s.uvNode||ec()),forceUVContext:!0}),n=Le(t(i=>i));return yi(Le(t(i=>i.add(i.dFdx()))).sub(n),Le(t(i=>i.add(i.dFdy()))).sub(n)).mul(e)}),IM=we(r=>{let{surf_pos:e,surf_norm:t,dHdxy:n}=r,i=e.dFdx().normalize(),s=e.dFdy().normalize(),o=t,a=s.cross(o),c=o.cross(i),l=i.dot(a).mul(Sp),u=l.sign().mul(n.x.mul(a).add(n.y.mul(c)));return l.abs().mul(t).sub(u).normalize()}),Ku=class extends ne{static get type(){return"BumpMapNode"}constructor(e,t=null,n=ni){super("vec3"),this.textureNode=e,this.scaleNode=t,this.normalNode=n}setup(e){if(e.material.wireframe===!0)return this.normalNode;let t=this.scaleNode!==null?this.scaleNode:1,n=PM({textureNode:this.textureNode,bumpScale:t});return IM({surf_pos:on,surf_norm:this.normalNode,dHdxy:n})}},LM=gt(Ku).setParameterLength(1,3),qf=new Map,V=class r extends ne{static get type(){return"MaterialNode"}constructor(e){super(),this.scope=e}isCacheable(){return!1}getCache(e,t){let n=qf.get(e);return n===void 0&&(n=bM(e,t),qf.set(e,n)),n}getFloat(e){return this.getCache(e,"float")}getColor(e){return this.getCache(e,"color")}getTexture(e){return this.getCache(e==="map"?"map":e+"Map","texture")}setup(e){let t=e.context.material,n=this.scope,i=null;if(n===r.COLOR){let s=t.color!==void 0?this.getColor(n):Qe();t.map&&t.map.isTexture===!0?i=s.mul(this.getTexture("map")):i=s}else if(n===r.OPACITY){let s=this.getFloat(n);t.alphaMap&&t.alphaMap.isTexture===!0?i=s.mul(this.getTexture("alpha")):i=s}else if(n===r.SPECULAR_STRENGTH)t.specularMap&&t.specularMap.isTexture===!0?i=this.getTexture("specular").r:i=Le(1);else if(n===r.SPECULAR_INTENSITY){let s=this.getFloat(n);t.specularIntensityMap&&t.specularIntensityMap.isTexture===!0?i=s.mul(this.getTexture(n).a):i=s}else if(n===r.SPECULAR_COLOR){let s=this.getColor(n);t.specularColorMap&&t.specularColorMap.isTexture===!0?i=s.mul(this.getTexture(n).rgb):i=s}else if(n===r.ROUGHNESS){let s=this.getFloat(n);t.roughnessMap&&t.roughnessMap.isTexture===!0?i=s.mul(this.getTexture(n).g):i=s}else if(n===r.DIFFUSE_ROUGHNESS){let s=this.getFloat(n);t.diffuseRoughnessMap&&t.diffuseRoughnessMap.isTexture===!0?i=s.mul(this.getTexture(n).r):i=s}else if(n===r.METALNESS){let s=this.getFloat(n);t.metalnessMap&&t.metalnessMap.isTexture===!0?i=s.mul(this.getTexture(n).b):i=s}else if(n===r.EMISSIVE){let s=this.getFloat("emissiveIntensity"),o=this.getColor(n).mul(s);t.emissiveMap&&t.emissiveMap.isTexture===!0?i=o.mul(this.getTexture(n)):i=o}else if(n===r.NORMAL)t.normalMap?(i=Xf(this.getTexture("normal"),this.getCache("normalScale","vec2")),i.normalMapType=t.normalMapType,(t.normalMap.format==aa||t.normalMap.format==Tl||t.normalMap.format==Sl)&&(i.unpackNormalMode=ca)):t.bumpMap?i=LM(this.getTexture("bump").r,this.getFloat("bumpScale")):i=ni;else if(n===r.CLEARCOAT){let s=this.getFloat(n);t.clearcoatMap&&t.clearcoatMap.isTexture===!0?i=s.mul(this.getTexture(n).r):i=s}else if(n===r.CLEARCOAT_ROUGHNESS){let s=this.getFloat(n);t.clearcoatRoughnessMap&&t.clearcoatRoughnessMap.isTexture===!0?i=s.mul(this.getTexture(n).g):i=s}else if(n===r.CLEARCOAT_NORMAL)t.clearcoatNormalMap?i=Xf(this.getTexture(n),this.getCache(n+"Scale","vec2")):i=ni;else if(n===r.SHEEN){let s=this.getColor("sheenColor").mul(this.getFloat("sheen"));t.sheenColorMap&&t.sheenColorMap.isTexture===!0?i=s.mul(this.getTexture("sheenColor").rgb):i=s}else if(n===r.SHEEN_ROUGHNESS){let s=this.getFloat(n);t.sheenRoughnessMap&&t.sheenRoughnessMap.isTexture===!0?i=s.mul(this.getTexture(n).a):i=s,i=i.clamp(1e-4,1)}else if(n===r.ANISOTROPY)if(t.anisotropyMap&&t.anisotropyMap.isTexture===!0){let s=this.getTexture(n);i=Kf(Gr.x,Gr.y,Gr.y.negate(),Gr.x).mul(s.rg.mul(2).sub(yi(1)).normalize().mul(s.b))}else i=Gr;else if(n===r.IRIDESCENCE_THICKNESS){let s=this.getFloat("iridescenceThicknessMaximum");if(t.iridescenceThicknessMap){let o=this.getFloat("iridescenceThicknessMinimum");i=s.sub(o).mul(this.getTexture(n).g).add(o)}else i=s}else if(n===r.TRANSMISSION){let s=this.getFloat(n);t.transmissionMap?i=s.mul(this.getTexture(n).r):i=s}else if(n===r.THICKNESS){let s=this.getFloat(n);t.thicknessMap?i=s.mul(this.getTexture(n).g):i=s}else if(n===r.IOR)i=this.getFloat(n);else if(n===r.LIGHT_MAP)t.lightMap?i=this.getTexture(n).rgb.mul(this.getFloat("lightMapIntensity")):i=Qe(0);else if(n===r.AO)t.aoMap?i=this.getTexture(n).r.sub(1).mul(this.getFloat("aoMapIntensity")).add(1):i=Le(1);else if(n===r.LINE_DASH_OFFSET)i=t.dashOffset?this.getFloat(n):Le(0);else{let s=this.getNodeType(e);i=this.getCache(n,s)}return i}};V.ALPHA_TEST="alphaTest";V.COLOR="color";V.OPACITY="opacity";V.SHININESS="shininess";V.SPECULAR="specular";V.SPECULAR_STRENGTH="specularStrength";V.SPECULAR_INTENSITY="specularIntensity";V.SPECULAR_COLOR="specularColor";V.REFLECTIVITY="reflectivity";V.ROUGHNESS="roughness";V.DIFFUSE_ROUGHNESS="diffuseRoughness";V.METALNESS="metalness";V.NORMAL="normal";V.CLEARCOAT="clearcoat";V.CLEARCOAT_ROUGHNESS="clearcoatRoughness";V.CLEARCOAT_NORMAL="clearcoatNormal";V.EMISSIVE="emissive";V.ROTATION="rotation";V.SHEEN="sheen";V.SHEEN_ROUGHNESS="sheenRoughness";V.ANISOTROPY="anisotropy";V.IRIDESCENCE="iridescence";V.IRIDESCENCE_IOR="iridescenceIOR";V.IRIDESCENCE_THICKNESS="iridescenceThickness";V.IOR="ior";V.TRANSMISSION="transmission";V.THICKNESS="thickness";V.ATTENUATION_DISTANCE="attenuationDistance";V.ATTENUATION_COLOR="attenuationColor";V.LINE_SCALE="scale";V.LINE_DASH_SIZE="dashSize";V.LINE_GAP_SIZE="gapSize";V.LINE_WIDTH="linewidth";V.LINE_DASH_OFFSET="dashOffset";V.POINT_SIZE="size";V.DISPERSION="dispersion";V.RETROREFLECTIVITY="retroreflectivity";V.LIGHT_MAP="light";V.AO="ao";var v4=re(V,V.ALPHA_TEST),M4=re(V,V.COLOR),b4=re(V,V.SHININESS),S4=re(V,V.EMISSIVE),T4=re(V,V.OPACITY),w4=re(V,V.SPECULAR),A4=re(V,V.SPECULAR_INTENSITY),E4=re(V,V.SPECULAR_COLOR),C4=re(V,V.SPECULAR_STRENGTH),N4=re(V,V.REFLECTIVITY),R4=re(V,V.ROUGHNESS),P4=re(V,V.DIFFUSE_ROUGHNESS),I4=re(V,V.METALNESS),L4=re(V,V.NORMAL),D4=re(V,V.CLEARCOAT),F4=re(V,V.CLEARCOAT_ROUGHNESS),U4=re(V,V.CLEARCOAT_NORMAL),O4=re(V,V.ROTATION),B4=re(V,V.SHEEN),V4=re(V,V.SHEEN_ROUGHNESS),z4=re(V,V.ANISOTROPY),k4=re(V,V.IRIDESCENCE),G4=re(V,V.IRIDESCENCE_IOR),H4=re(V,V.IRIDESCENCE_THICKNESS),W4=re(V,V.TRANSMISSION),X4=re(V,V.THICKNESS),q4=re(V,V.IOR),Y4=re(V,V.ATTENUATION_DISTANCE),$4=re(V,V.ATTENUATION_COLOR),Z4=re(V,V.LINE_SCALE),j4=re(V,V.LINE_DASH_SIZE),J4=re(V,V.LINE_GAP_SIZE),K4=re(V,V.LINE_WIDTH),Q4=re(V,V.LINE_DASH_OFFSET),eC=re(V,V.POINT_SIZE),tC=re(V,V.DISPERSION),nC=re(V,V.RETROREFLECTIVITY),iC=re(V,V.LIGHT_MAP),sC=re(V,V.AO),Gr=Ye(new Y).onReference(function(r){return r.material}).onRenderUpdate(function({material:r}){this.value.set(r.anisotropy*Math.cos(r.anisotropyRotation),r.anisotropy*Math.sin(r.anisotropyRotation))});var Sn=class r extends ne{static get type(){return"EventNode"}constructor(e,t){super("void"),this.eventType=e,this.callback=t,e===r.OBJECT?this.updateType=Ie.OBJECT:e===r.MATERIAL?this.updateType=Ie.RENDER:e===r.FRAME?this.updateType=Ie.FRAME:e===r.AFTER_OBJECT?this.updateAfterType=Ie.OBJECT:e===r.BEFORE_OBJECT?this.updateBeforeType=Ie.OBJECT:e===r.BEFORE_MATERIAL?this.updateBeforeType=Ie.RENDER:e===r.BEFORE_FRAME&&(this.updateBeforeType=Ie.FRAME)}isCacheable(){return!1}setup(e){let{eventType:t,callback:n}=this;if(t===r.BEFORE_RENDER_PIPELINE){let i=e.context.onBeforePipelineCallbacks;i&&i.push(n)}else if(t===r.AFTER_RENDER_PIPELINE){let i=e.context.onAfterPipelineCallbacks;i&&i.push(n)}return super.setup(e)}update(e){this.callback(e)}updateBefore(e){this.callback(e)}updateAfter(e){this.callback(e)}};Sn.OBJECT="object";Sn.MATERIAL="material";Sn.FRAME="frame";Sn.AFTER_OBJECT="afterObject";Sn.BEFORE_OBJECT="beforeObject";Sn.BEFORE_MATERIAL="beforeMaterial";Sn.BEFORE_FRAME="beforeFrame";Sn.BEFORE_RENDER_PIPELINE="beforeRenderPipeline";Sn.AFTER_RENDER_PIPELINE="afterRenderPipeline";var Zr=class r extends ne{static get type(){return"ClippingNode"}constructor(e=r.DEFAULT){super(),this.scope=e}isCacheable(){return!1}setup(e){super.setup(e);let t=e.clippingContext,{intersectionPlanes:n,unionPlanes:i}=t;return this.hardwareClipping=e.hardwareClipping,this.position=e.camera.isArrayCamera===!0?mh.mul(St(on,1)).xyz:on,this.scope===r.ALPHA_TO_COVERAGE?this.setupAlphaToCoverage(n,i):this.scope===r.HARDWARE?this.setupHardwareClipping(i,e):this.setupDefault(n,i)}setupAlphaToCoverage(e,t){return we(()=>{let n=Le().toVar("distanceToPlane"),i=Le().toVar("distanceToGradient"),s=Le(1).toVar("clipOpacity"),o=t.length;if(this.hardwareClipping===!1&&o>0){let c=ei(t).setGroup(Ze);Or(o,({i:l})=>{let u=c.element(l);n.assign(this.position.dot(u.xyz).negate().add(u.w)),i.assign(n.fwidth().div(2)),s.mulAssign(Yr(i.negate(),i,n))})}let a=e.length;if(a>0){let c=ei(e).setGroup(Ze),l=Le(1).toVar("intersectionClipOpacity");Or(a,({i:u})=>{let h=c.element(u);n.assign(this.position.dot(h.xyz).negate().add(h.w)),i.assign(n.fwidth().div(2)),l.mulAssign(Yr(i.negate(),i,n).oneMinus())}),s.mulAssign(l.oneMinus())}Df.a.mulAssign(s),Df.a.equal(0).discard()})()}setupDefault(e,t){return we(()=>{let n=t.length;if(this.hardwareClipping===!1&&n>0){let s=ei(t).setGroup(Ze);Or(n,({i:o})=>{let a=s.element(o);this.position.dot(a.xyz).greaterThan(a.w).discard()})}let i=e.length;if(i>0){let s=ei(e).setGroup(Ze),o=$a(!0).toVar("clipped");Or(i,({i:a})=>{let c=s.element(a);o.assign(this.position.dot(c.xyz).greaterThan(c.w).and(o))}),o.discard()}})()}setupHardwareClipping(e,t){let n=e.length;return t.enableHardwareClipping(n),we(()=>{let i=ei(e).setGroup(Ze),s=Qa(t.getClipDistance());Or(n,({i:o})=>{let a=i.element(o),c=this.position.dot(a.xyz).sub(a.w).negate();s.element(o).assign(c)})})()}};Zr.ALPHA_TO_COVERAGE="alphaToCoverage";Zr.DEFAULT="default";Zr.HARDWARE="hardware";var rC=St(yu([-1,-1,3]).element(Bf),yu([3,-1,-1]).element(Bf),0,1);var oC=1/6;var aC=Ui(Qe(1.6605,-.1246,-.0182),Qe(-.5876,1.1329,-.1006),Qe(-.0728,-.0083,1.1187)),cC=Ui(Qe(.6274,.0691,.0164),Qe(.3293,.9195,.088),Qe(.0433,.0113,.8956));var lC=Za("vec3","totalDiffuse"),uC=Za("vec3","totalSpecular"),hC=Za("vec3","outgoingLight");var dC=.5-2/(3*Math.PI),fC=2/3-28/(15*Math.PI);var pC=Le(1/Math.PI);var mC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var Bn=-.5;var _C=new T(.66,.28,.19),vC=Ye(-1e3).setGroup(Ze),MC=Ye(!0),no=384,ic=4096,{sin:Ps,cos:oc,abs:sc,max:Up,min:DM}=Math,rc=new Map;function cn(r,e,t,n,i){let s=t/n;for(let o=Math.floor(e-n-.7/s);o<=e+n+.7/s;o++)rc.has(o)||rc.set(o,[]),rc.get(o).push([r,e,t,s,i])}for(let r of[-1,1])for(let e=-8;e<=8;e++){let t=e*4.41+r*2.5,n=e*6.32+Ps(t)*.87+(r<0?1.14:0),i=r*(2.13+.54*Ps(t*1.62));if(e===1||e===0)continue;let s=.75+.26*oc(t*1.41);cn(i,n,s,1.63+.48*Ps(t),.2*oc(t)),cn(i-.67*r,n+.82,.34,.83,-.31),cn(i+.44*r,n-2.41,.34,.44,.17)}cn(2.08,5.24,1.06,2.14,-.14);cn(1.29,6.31,.47,.55,.11);cn(2.53,9.17,.61,.68,0);cn(1.78,.1,.72,1.17,.23);cn(2.64,-.43,.33,.58,.09);cn(-2.17,6.44,1.02,1.72,.32);cn(-2.76,8.34,.57,.47,.02);cn(-1.45,3.55,.38,.51,0);cn(-2.53,.15,.91,1.92,-.25);var FM=[];function _i(r,e){let t=-.66;for(let[n,i,s,o,a]of rc.get(Math.floor(e))??FM){let c=r-n-(e-i)*a,l=(e-i)*o;t=Up(t,s-Math.sqrt(c*c+l*l))}return sc(t)<.56&&(t+=.123*Ps(e*4.34+r*3.2)+.081*oc(r*11.53-e*6.48)+.046*Ps(e*13.7+Ps(r*17.9)*2.6)+.033*oc(r*29.4+e*24.6)),DM(t,3.98-sc(r),53.57-sc(e),Up(sc(r)-1.19,e+11.81,-19.93-e))}async function Op(){let r=new Uint8Array(no*ic);for(let t=0;t<ic;t++){t%512===0&&await Te();let n=((t+.5)/ic-.5)*108;for(let i=0;i<no;i++){let s=((i+.5)/no-.5)*8.5;r[i+no*t]=qt.clamp(127.5+_i(s,n)*205,0,255)}}let e=new gn(r,no,ic,ls);return e.magFilter=e.minFilter=fn,e.needsUpdate=!0,e}var bC=Array.from({length:6},()=>new T(0,0,-10));var Vn=T,ac=2*Math.PI,{sin:xt,cos:Tn}=Math;function UM(r,e){let t=[],n=[],i=[],s=[],o=[9022763,3895325,8826406,10929721,5541396,6528298,2650419,12896582,5017379].map(h=>new pe(h)),a=new Vn,c=new Vn,l=new pe;function u(h,d,f,p,g,x,_,M,y=0,v=!1){let b=t.length/3;c.set(Tn(f)*Tn(x),xt(x),xt(f)*Tn(x)),a.set(-xt(f),0,Tn(f)).applyAxisAngle(c,y),v?l.setHex(15255428):l.copy(o[Math.floor(M*o.length)%o.length]),l.multiplyScalar(.59+e()*.72);let S=d===3?1:2;for(let I=0;I<=S;I++){let N=I/S,L=p*_*N*N;for(let D of[-1,1]){let C=D*g*.5;t.push(h.x+c.x*p*N+a.x*C,h.y+c.y*p*N+a.y*C-L,h.z+c.z*p*N+a.z*C);let R=.69+N*.45;n.push(l.r*R,l.g*R,l.b*R),i.push((d%2+.5+.49*D)*.5,1-(Math.floor(d/2)+.994-N*.988)*.5)}if(I){let D=b+(I-1)*2;s.push(D,D+1,D+2,D+1,D+3,D+2)}}}return{blade:u,finish(){let h=new Se;h.setIndex(s),h.setAttribute("position",new te(t,3)),h.setAttribute("color",new te(n,3)),h.setAttribute("uv",new te(i,2)),h.computeVertexNormals(),r.add(new H(h,Cf()))}}}async function Bp(r){let e=se(832177),t=(h,d)=>h+(d-h)*e(),{blade:n,finish:i}=UM(r,e),s=new ce({color:4800805,roughness:.95});s.userData.organic=!0;let o=(h,d,f,p)=>{let g=d*t(.72,1.38);n(h,0,f,g,g*t(.79,1.04),t(-1.1,.12),.27,p,t(-.86,.86))};function a(h,d,f,p,g=.124,x=.07){let _=Math.ceil(p/.066),M=new Vn(h,d,f),y=e()*ac,v=t(-.19,.19),b=e();for(let S=1;S<=_;S++){let I=S/_,N=new Vn(h+v*p*I+x*xt(I*8+y),d-p*I,f+x*Tn(I*9+y));if((S%3===0||S===_)&&(w(r,s,M.x,M.y,M.z,N.x,N.y,N.z,.0045*(1.18-I*.81),4),M=N),e()<.08)continue;let L=y+S*2.32,D=g*(1.25-I*.63);o(N,D,L,b+.28*e()),e()<.43&&o(N,D*.86,L+2.7,b+.33*e())}}function c(h,d,f,p,g,x){for(let _=0;_<x;_++)a(h+t(-.12,.12),d+t(-.04,.06),f+t(-p,p),g*t(.22,1.14),t(.088,.18))}function l(h,d,f,p,g=!1){let x=e(),_=g?10:13,M=new Vn(h,d,f);for(let y=0;y<_;y++){let v=y*2.399+f,b=p*t(.77,1.45);n(M,g?2:1,v,b,b*(g?.47:.34),.59+.94*y/_,t(.18,.38),x+e()*.19,t(-.65,.65))}}function u(h,d,f,p){let g=e()*ac,x=e(),_=e()<.042;for(let M=0;M<3;M++){let y=new Vn(h+t(-.06,.06),d-.034,f+t(-.06,.06));n(y,3,g+M*2.08,p*t(.7,1.31),Math.min(.56,p)*t(.74,1.24),t(.94,1.54),.02,x+M*.04,0,_)}}for(let h of[-1,1]){for(let d=0;d<41;d++){let f=t(-48,48);c(h*t(4.045,4.1),4.066,f,.79,t(.6,2.96),Math.floor(t(3,9)))}for(let d=0;d<22;d++)c(h*1.32,3.35,t(-48,48),.54,t(.48,1.18),4);for(let d of r.children.filter(f=>f instanceof _e&&f.position.x===3.9*h))d.traverseVisible(f=>{if(!(f instanceof H)||f.position.y!==1.246||e()<.2)return;let p=f.getWorldPosition(new Vn);if(!(p.y<.6)){c(p.x-.09*h,p.y,p.z,.24,t(.45,1.18),5);for(let g=0;g<5;g++)l(p.x,p.y-.03,p.z+t(-.22,.22),t(.12,.38))}});await Te();for(let d=0;d<1620;d++){let f=t(-54,54),p=h*t(3.51,4.21),g=_i(p,f);if(g>.23)continue;let x=f>-2&&f<13,_=Math.max(.084,.3+.21*xt(f*1.37)+.17*xt(f*3.6)+.1*xt(f*5.8))*(x?.39:g>-.1?.52:.84);u(p,0,f,_*t(.55,1.4)),d%4===0&&l(p,0,f,_*t(.6,1.45),d%12===0)}for(let d=0;d<1300;d++){let f=t(-77,77),p=h*t(7.57,8.31),g=t(.13,.85)+Math.max(0,xt(f*.91))*.48;u(p,Bn-.1,f,g+.12),d%6===0&&l(p,Bn-.082,f,Math.min(.91,g*.94))}await Te();for(let d=0;d<390;d++){let f=t(-15.4,-8.55),p=t(-53,53),g=.45+.29*xt(p*1.14+Tn(f*1.89))+.21*Tn(f*2.62-p*.42);u(f,0,p,t(.12,1.2)*g)}for(let d=0;d<170;d++){let f=t(-52,52),p=h*(e()<.5?t(.22,.94):t(2.64,3.63));if(_i(p,f)>.06||Math.abs(p)<1.1&&f>-20&&f<-11.7)continue;let g=t(.08,.65);for(let x=0;x<7;x++)u(p+t(-.2,.2),0,f+t(-.56,.56),g*t(.31,1.13));d%2===0&&l(p,0,f,g*t(.51,1.22),d%4===0)}for(let d=0;d<66;d++){let f=h*t(1.01,2.8),p=t(-52.7,52.7);if(!(_i(f,p)>0))for(let g=0;g<6;g++)u(f+.07*g,0,p+t(-.031,.031),t(.06,.21))}}await Te();for(let h of[-7.25,-12.25,-17.25,-27.25,-32.25,-38,-43]){c(-4.53,2.4,h,1.43,2.26,16);for(let d=0;d<17;d++)l(t(-5.9,-4.63),2.41,h+t(-1.52,1.52),t(.23,.73))}for(let h of[-4.98,-6.96])for(let d=0;d<12;d++)a(h+t(-.37,.37),2.36,-2.22,t(.46,2.35));for(let h=0;h<40;h++)l(t(-7.28,-4.71),2.42,t(-3.66,-2.49),t(.23,.62),h%3===0);for(let h=0;h<5400;h++){let d=t(-4.2,4.2),f=t(-53.9,53.9),p=_i(d,f);if(p>.028||p<-.39||Math.abs(d)<1&&f<-11.8&&f>-19.7)continue;let g=t(.088,.226)*(.84+.33*xt(f*4.52));u(d,0,f,g),h%5===0&&l(d,0,f,g*1.12,h%4===0)}await Te();for(let h=-48;h<=48;h+=8)if(h!==-16)for(let d=0;d<6;d++){let f=e()*ac,p=new Vn(0,0,h);for(let _=0;_<50;_++){let M=_/50,y=f+M*5.2+.3*xt(10*M+d),v=.242+.074*xt(M*17+d)**2,b=new Vn(v*Tn(y),M*3.55,h+v*xt(y));w(r,s,p.x,p.y,p.z,b.x,b.y,b.z,.012*(1.7-M),5),e()<.87&&o(b,t(.07,.186),y+t(-1.25,1.25),d*.2+.35*e()),p=b}let g=f,x=t(.48,1.92);p.set(.21*Tn(g),.082,h+.21*xt(g));for(let _=1;_<=15;_++){let M=_/15,y=g+.12*xt(_*.85),v=new Vn((.21+x*M)*Tn(y),.012+.06*(1-M)**4,h+(.21+x*M)*xt(y));w(r,s,p.x,p.y,p.z,v.x,v.y,v.z,.036*(1-M)+.005,6),e()<.58&&u(v.x,0,v.z,t(.12,.32)),p=v}l(t(-.36,.36),0,h+t(-.52,.52),t(.32,.91),d%2===0)}c(.48,1.86,4.33,1.44,1.86,12),c(-.49,1.85,-28.45,.69,1.7,8),c(.05,3.09,6.53,.26,1.1,6);for(let h of[-19.8,-12.18,-11.96])for(let d=0;d<19;d++)a(t(-1.05,1.05),1.06,h,t(.9,2.64));for(let h=0;h<70;h++)u(t(-.9,.9),Bn-.08,t(-19.4,-13),t(.21,.77));for(let h=0;h<92;h++){let d=t(-14.97,-8.83),f=t(-51,51),p=t(.29,1.14);for(let g=0;g<21;g++){let x=g/21,_=e()*ac;u(d+Tn(_)*x*.58,0,f+xt(_)*x*1.85,(1-x*.73)*p*t(.42,1.12))}l(d,0,f,p,h%2===0)}await Te(),i(),await Te(),Nf(r)}async function Vp(){let r=new _e,e=Id(r);return await Te(),Ld(r),Pd(r),await Te(),rf(r),await Te(),await lf(r),await Yd(r,e),r}async function zp(r){Ef(r),Mf(r),await Te(),Af(r),await Te(),mf(r),await Te(),await Bp(r),await Te();let e=new Map;return r.traverse(t=>{if(!(t instanceof H)||!(t.material instanceof ce))return;let n=t.material;if(!e.has(n)){let i=n.clone();i.userData.organic||(n.emissiveIntensity>1.8&&n.emissiveMap&&i.color.multiplyScalar(.038),n.emissiveIntensity>1&&!n.map&&i.color.setHex(9341817),i.emissiveIntensity=0,i.emissiveMap=null),e.set(n,i)}t.material=e.get(n)}),ws(r)}async function kp(){let e=se(51512),t=new Float32Array(384*384),n=new Float32Array(384*384),i=new Float32Array(384*384),s=new Uint8Array(384*384*4),o=(c,l)=>(c+384)%384+(l+384)%384*384;for(let c=0;c<26;c++){c%4===0&&await Te();let l=e()*6.283,u=2+e()**1.55*21,h=Math.round(Math.cos(l)*u),d=Math.round(Math.sin(l)*u),f=e()*6.283,p=.33/(1+u*.025);for(let g=0;g<384;g++)for(let x=0;x<384;x++){let _=p*Math.sin((h*x+d*g)*2*Math.PI/384+f);t[g*384+x]+=_*h/u,n[g*384+x]+=_*d/u}}for(let c=0;c<384;c++)for(let l=0;l<384;l++){let u=c*384+l,h=l-t[u]*6.4,d=c-n[u]*6.4,f=Math.floor(h),p=Math.floor(d),g=h-f,x=d-p;i[o(f,p)]+=(1-g)*(1-x),i[o(f+1,p)]+=g*(1-x),i[o(f,p+1)]+=(1-g)*x,i[o(f+1,p+1)]+=g*x,s[u*4]=qt.clamp(128+t[u]*66,0,255),s[u*4+1]=qt.clamp(128+n[u]*66,0,255),s[u*4+3]=255}for(let c=0;c<384;c++)for(let l=0;l<384;l++){let u=c*384+l,h=i[u]*4+i[o(l-1,c)]+i[o(l+1,c)]+i[o(l,c+1)]+i[o(l,c-1)];s[u*4+2]=Math.min(255,h*5.6)}let a=new gn(s,384,384);return a.wrapS=a.wrapT=At,a.minFilter=fi,a.magFilter=fn,a.generateMipmaps=!0,a.needsUpdate=!0,a}async function OM(){let e=se(101027),t=document.createElement("canvas");t.width=t.height=1024;let n=t.getContext("2d");function i(u,h,d,f,p){for(let g=0;g<f;g++){d+=(e()-.5)*1.18;let x=u+Math.cos(d)*(3+15*e()),_=h+Math.sin(d)*(3+15*e());n.lineWidth=p*(1-g/f)+.36,n.beginPath(),n.moveTo(u,h),n.lineTo(x,_),n.stroke(),p>1.12&&e()<.17&&i(x,_,d+(e()<.5?-1:1),12+e()*8,p*.52),u=x,h=_}}for(let u=0;u<22;u++)i(1024*e(),1024*e(),e()*6.28,17+33*e(),.97+3*e());let s=n.getImageData(0,0,1024,1024).data,o=new Uint8Array(s.length),a=qt.lerp,c=new Float32Array(1024*1024);for(let u=0;u<8;u++){u%2===0&&await Te();let h=4<<u,d=1024/h,f=Float32Array.from({length:h*h},()=>e()-.5),p=158*Math.pow(.694,u);for(let g=0;g<1024;g++){let x=Math.floor(g/d),_=(x+1)%h,M=qt.smoothstep(g/d-x,0,1);for(let y=0;y<1024;y++){let v=Math.floor(y/d),b=(v+1)%h,S=qt.smoothstep(y/d-v,0,1);c[g*1024+y]+=p*a(a(f[x*h+v],f[x*h+b],S),a(f[_*h+v],f[_*h+b],S),M)}}}for(let u=0;u<c.length;u++)o[4*u]=qt.clamp(128+c[u],0,255),o[4*u+1]=s[4*u+3],o[4*u+2]=e()*255,o[4*u+3]=255;let l=new gn(o,1024,1024);return l.minFilter=fi,l.magFilter=fn,l.wrapS=l.wrapT=At,l.generateMipmaps=!0,l.needsUpdate=!0,l}var gh=Ye(0).setGroup(Ze);async function Gp(r){let[e,t,n]=await Promise.all([OM(),Op(),kp(),r]);return{erosion:e,bank:t,waves:n,breeze:gh,oxide:Rn("rusty_metal_04"),moss:Rn("concrete_moss"),litter:Rn("forest_floor")}}var{sin:io,cos:Is,abs:Hp,PI:Wp}=Math;function Xp(r){let e=se(91147),t=(x,_)=>x+(_-x)*e(),n=[],i=[],s=[],o=[],a=new pe;function c(x,_,M,y,v=1,b=0,S=.95){return a.setHex(y),i.push(a.r*v,a.g*v,a.b*v),n.push(x,_,M),o.push(S,b),n.length/3-1}let l=new Map;function u(x,_,M){let y=Math.floor(_*2);for(let C=y-1;C<=y+1;C++){let R=l.get(C);if(R)for(let F of R){let E=Math.hypot(F.x-x,F.z-_)-F.r;M=Math.min(M,E*.97)}}if(M<.033)return 0;l.has(y)||l.set(y,[]),l.get(y).push({x,z:_,r:M});let v=6.28*e(),b=Bn+t(.004,.014),S=[6328360,7973430,3702582,6722098,3439417,10464300][Math.floor(6*e())],I=c(x,b,_,11387988,.86,0,1.65),N=M>.074?42:15,L=t(.015,.07),D=t(.81,.99);for(let C=0;C<=N;C++){let R=v+(L+C/N*(2-2*L))*Wp,F=e()<.026,E=M*(F?.85:t(.966,1.022)),O=b+M*(.047+.025*io(5*R)+.047*Is(3*R)),z=Is(R)*E,B=io(R)*E*D,G=c(x+.62*z,b+M*(C%3?.004:-.021),_+.62*B,S,C%3?.64:1.06);c(x+z,O,_+B,F?9988899:S,t(.83,1.4),0,.56),C>0&&s.push(I,G,G-2,G-2,G,G-1,G-1,G,G+1)}return M}function h(x,_,M,y,v,b){let S=e()>.47,I=v?S?16776172:16751295:S?16776692:16759830,N=v?0:.26;for(let C=0;C<b;C++){let R=C*2.4,F=C/b,E=Is(R)*y,O=io(R)*y,z=v?.21:.41,B=v?1-.49*F:1,G=y*(v?.32+.67*F:.32+.14*Is(R)),X=c(x,_,M,16759056,.82,N);for(let q of[-1,1])c(x+E*B*.53+O*z*q,_+G*.36,M+O*B*.53-E*z*q,I,.85,N);c(x+E*B*.67,_+G*.26,M+O*B*.67,I,.62,N),c(x+E*B,_+G,M+O*B,I,1.48,N,.36),s.push(X,X+1,X+3,X,X+3,X+2,X+1,X+4,X+3,X+3,X+4,X+2)}let L=_+y*(v?.66:.29),D=c(x,L,M,16768801,1.46,N);for(let C=0;C<=7;C++){let R=C*2*Wp/7,F=c(x+.31*y*Is(R),_+.13*y,M+.31*y*io(R),15832841,.95,N);C&&s.push(D,F,F-1)}}function d(x,_,M,y){let v=u(x,_,.101);v>.065&&h(x,Bn+.019,_,v*t(.67,1.02),!0,19);let b=e()*6.28;for(let S=1;S<=M;S++){let I=Math.sqrt(S),N=b+S*2.399+t(-.3,.3),L=x+.153*Is(N)*I*(y?1:.61),D=_+.219*io(N)*I,C=t(.052,.159)*(1-S/M*.57);if(Hp(L)>8.16||Hp(L)<4.29+C)continue;let R=u(L,D,C);R>.052&&S>4&&e()>.927&&h(L,Bn+.016,D,R*.65,!0,14)}}for(let x of[-1,1])for(let _=-53;_<53;_+=t(1.8,4.5))x<0&&_<-1.5||(d(x*t(7.08,7.74),_,21,!0),e()<.53&&d(x*t(4.49,4.95),_+1.36,13,!1));for(let[x,_]of[[-5.16,.2],[-6.96,1.06],[4.75,6.85],[6.94,3.33],[7.27,9.75]])d(x,_,18,!1);for(let x=0;x<1430;x++){let _=t(-4.17,4.17),M=t(-53,53),y=_i(_,M);if(y>.014||y<-.41)continue;let v=t(.47,1.32);for(let b=0;b<7;b++){let S=_+t(-.16,.16),I=M+t(-.23,.23),N=t(.084,.267)*v,L=S+t(-.045,.045),D=c(S,0,I,3634977);c(S+.006,0,I+.003,5869840),c(L,N,I,9026337,.8,.26),c(L+.0025,N,I+.002,6657830,.8,.26),s.push(D,D+1,D+2,D+1,D+2,D+3),h(L,N,I,t(.011,.029)*v,!1,6)}}let f=new Se;f.setIndex(s),f.setAttribute("position",new te(n,3)),f.setAttribute("uv",new te(o,2)),f.setAttribute("color",new te(i,3)),f.computeVertexNormals();let p=new ce({roughness:.56,vertexColors:!0,side:ke});p.userData={organic:!0,sway:!0,finish:"pond"};let g=new H(f,p);g.castShadow=g.receiveShadow=!0,r.add(g)}async function qp(r){let e=se(401238),t=(g,x)=>g+e()*(x-g),{sin:n,cos:i,PI:s}=Math,o=[],a=[],c=[],l=[],u=[7442212,12044625,7311905,10073648,4557620,10009666].map(g=>new pe(g));function h(g,x,_){let M=u[Math.floor(e()*u.length)],y=7+Math.floor(7*e()),v=n(x*1.72)+.52*i(g*2.1),b=t(.14,.58),S=t(.014,.046);for(let I=0;I<y;I++){let N=I*2.4+x,L=i(N),D=n(N),C=_*t(.65,1.17),R=S*t(.57,1.37),F=t(.006,.053),E=t(.22,.87),O=t(-2.74,2.74),z=t(.7,1.3),B=C>.27?6:4;for(let G=0;G<=B;G++){let X=G/B,q=F+E*C*X*(1-.48*X),$=N+O*X,me=g+L*q+.12*v*C*X*X,j=x+D*q-b*C*X*X,ht=-1.391+C*X*(1-.68*E*X*X),Tt=R*(.4+.64*n(s*X))*(1-X**5),Vt=o.length/3;for(let Oe of[-1,1]){o.push(me-n($)*Tt*Oe,ht,j+i($)*Tt*Oe);let Ve=z*(.18+1.21*X)*(.91+.16*Oe);a.push(M.r*Ve,M.g*Ve,M.b*Ve),c.push(Oe,X)}G&&l.push(Vt-2,Vt,Vt-1,Vt-1,Vt,Vt+1)}}}for(let g of[-1,1]){g===1&&await Te();for(let x=0;x<196;x++){let _=t(-57,57);if(g<0&&_<-2.5)continue;let y=e()<.49?t(6.96,7.89):t(4.44,5.06),v=t(.22,.71);for(let b=0;b<8;b++)h(g*(y+t(-.15,.15)),_+t(-.42,.42),v*t(.56,1))}for(let x=-86;x<87;x++){if(g<0&&x<-4||e()<.49)continue;let _=5.99+t(-.35,.35),M=x*.625,y=t(.13,.38);for(let v=0;v<4;v++)h(g*(_+t(-.105,.105)),M+t(-.087,.087),y*t(.58,1))}}await Te();let d=new Se;d.setAttribute("position",new te(o,3)),d.setAttribute("uv",new te(c,2)),d.setAttribute("color",new te(a,3)),d.setIndex(l),d.computeVertexNormals();let f=new ce({side:ke,roughness:.8,vertexColors:!0});f.userData={organic:!0,finish:"riverGrass"};let p=new H(d,f);p.receiveShadow=!0,r.add(p)}function BM(){let r=[],e=[],t=[],n=[[.5,.014],[.44,.071],[.28,.093],[.052,.088],[-.16,.053],[-.314,.022]];for(let[o,a]of n)for(let c=0;c<10;c++){let l=c*Math.PI*.2,u=.76-.37*Math.sin(l),h=r.length/3,d=c===9?h-9:h+1;r.push(a*Math.cos(l),1.13*a*Math.sin(l),o),t.push(u,u,u),h>=10&&e.push(h,h-10,d,d,h-10,d-10)}function i(o){let a=r.length/3;for(let c of o)r.push(...c),t.push(.51,.54,.58);e.push(a,a+1,a+2,a,a+2,a+3)}for(let o of[-1,1])i([[0,0,-.29],[.09*o,.025*o,-.54],[.035*o,0,-.48],[0,0,-.444]]),i([[.07*o,0,.245],[.169*o,-.024,.059],[.134*o,-.031,.04],[.05*o,0,.106]]);i([[0,.058,.17],[0,.157,.021],[0,.077,-.119],[0,.041,-.161]]);let s=new Se;return s.setIndex(e),s.setAttribute("position",new te(r,3)),s.setAttribute("color",new te(t,3)),s.computeVertexNormals(),s}function Yp(r){let e=se(903761),n=[[5.95,4.9,3.15,17],[6.16,-6.65,3.34,13],[-5.9,3.18,3.23,22],[-6.08,15,5,15],[6.19,23,4.33,9],[5.96,-32,5.2,16],[-5.96,34,3.69,16]].flatMap(([a,c,l,u],h)=>Array.from({length:u},(d,f)=>({x:a,z:c,rate:(h%2?-1:1)*(.137+.017*h),phi:h*2+f*.037+e()*.56,rx:.47+e()*.775,rz:l*(.72+e()*.49),depth:.136+.316*e(),size:f===0?.398:.129+.16*e(),tint:f===0?15626790:e()<.18?5473402:1322542}))),i=new ce({side:ke,vertexColors:!0,roughness:.35});i.userData={organic:!0,swim:!0};let s=new Lt(BM(),i,n.length);s.userData.underwater=!0,s.instanceMatrix.setUsage(ds),s.receiveShadow=!0,s.frustumCulled=!1,n.forEach((a,c)=>s.setColorAt(c,new pe(a.tint))),r.add(s);let o=new Et;return a=>{n.forEach(({x:c,z:l,rx:u,rz:h,rate:d,phi:f,size:p,depth:g},x)=>{let _=d*a+f+.093*Math.sin(a*.81+f),M=Math.sign(d);o.position.set(c+u*Math.sin(_),Bn-g+.047*Math.cos(.92*a+x),l+h*Math.cos(_)),o.rotation.y=Math.atan2(M*u*Math.cos(_),-M*h*Math.sin(_))+.048*Math.sin(7*a+x),o.scale.setScalar(p),o.updateMatrix(),s.setMatrixAt(x,o.matrix)}),s.instanceMatrix.needsUpdate=!0}}function $p(r){let e=new Se;e.setAttribute("position",new te([0,0,-.051,-.015,.003,-.023,.015,.004,-.023,-.021,.009,.004,0,0,.004,.021,.008,.004,-.013,.01,.026,.012,.008,.026,0,.018,.042],3)),e.setIndex([0,1,4,0,4,2,1,3,4,2,4,5,3,6,4,4,7,5,6,8,4,4,8,7]),e.computeVertexNormals();let t=new ce({side:ke,roughness:.79});t.userData={organic:!0,finish:"windfall"};let n=se(7884),i=Ra.flatMap(([c,l,u])=>Array.from({length:Math.ceil((u-l)*1.37)},()=>({x:c*(2.58+1.29*n()),z:l+.5+(u-l-1)*n(),phase:n(),speed:.056+n()*.116,span:.82+n()*2.67,size:.38+n()*.57}))),s=new Lt(e,t,i.length);s.instanceMatrix.setUsage(ds),s.frustumCulled=!1,s.receiveShadow=!0;let o=[9598771,9015330,11164439,6190877,11833402].map(c=>new pe(c));i.forEach((c,l)=>s.setColorAt(l,o[l%o.length])),r.add(s);let a=new Et;return c=>{i.forEach(({x:l,z:u,phase:h,speed:d,span:f,size:p},g)=>{let x=(h+d*c)%1,_=x*37+h*100,M=Math.sin(1.48*c+u*.21);a.position.set(l-Math.sign(l)*f*x+.35*Math.cos(_*.76)+M*.34,(1-x)*5.2-.16+.11*Math.cos(_*1.29),u+.5*Math.sin(_*.81)-.76*x),a.rotation.set(_*1.22,.58*_,Math.sin(_)*1.37+M),a.scale.setScalar(p),a.updateMatrix(),s.setMatrixAt(g,a.matrix)}),s.instanceMatrix.needsUpdate=!0}}async function Zp(){}var vN=new T(.55,.245,-.8).normalize(),MN=new pe(15.8,9.18,4.77),bN=new T(.729,1,.534).normalize(),SN=new pe(9.6,9.26,8.12),TN=new T(32,12,224),wN=new T(-7.75,-.75,-55.75);var xh=240,jp=14.85,Jp=Ye(-180).setGroup(Ze);var Ds=P(12698817,.39,.57),wn=P(8291716,.42,.7),so=P(13554639,.29,.76),ii=P(1777954,.49,.2),Ls=P(14934484,.38,.24),Kp=P(8475720,.76,0),cc=P(14636050,.44,.24),ln=P(3421494,.59,.54),VM=P(16774879,.46,.07,1.67),yh=P(2306616,.16,.55),zM=new ce({color:1718075,roughness:.12,metalness:.33,transparent:!0,opacity:.56,depthWrite:!1}),_h=xh/20;function kM(){let r=ie(800,140,n=>{W(n,"#0b1010",0,0,800,140),W(n,"#ce4611",11,10,284,120),k(n,"\u5FEB \u901F",152,62,75,"white"),k(n,"Rapid",151,112,30,"white"),k(n,"\u6771\u3000\u4EAC",550,58,85,"#fff2c9"),k(n,"Tokyo",544,114,38,"#ffedcc");for(let i=0;i<800;i+=4)W(n,"#0403028c",i,0,1,140);for(let i=0;i<140;i+=4)W(n,"#04030277",0,i,800,1)},1.65),e=ie(256,160,n=>{W(n,"#fffaf2",0,0,256,160),W(n,"#2c576d",0,0,256,60),k(n,"\u512A\u5148\u5E2D",128,33,47,"#fffaf2"),k(n,"Priority Seats",128,83,26);for(let i=0;i<4;i++)W(n,"#245470",18+i*57,105,49,49,7),k(n,"\u267F",42+i*57,132,31,"white")}),t=ie(256,88,n=>{W(n,"#111517",0,0,256,88),k(n,"1718 T",128,45,62,"#fc7d32")},1.65);return{destination:r,notice:e,number:t}}function GM(r,e){m(r,ln,0,-.126,0,2.69,.284,19.57),m(r,wn,0,-.352,.42,2.34,.448,7.13);for(let t of[-6.67,6.67]){m(r,ln,0,-.559,t,1.76,.489,3.24);for(let n of[-1,1]){let i=t+n*.99;w(r,ln,-.689,-.68,i,.689,-.68,i,.416,16),w(r,wn,-.821,-.68,i,.821,-.68,i,.18,12)}}ue(r,Ds,0,2.496,0,2.849,.46,19.55,.213),m(r,wn,0,2.785,0,1.84,.204,4.9),m(r,Ds,0,2.897,0,1.789,.042,4.64);for(let t=-12;t<=12;t++)m(r,ln,0,2.801,t*.176,1.848,.107,.081);if(e){m(r,ln,0,2.744,5.72,1.629,.144,1.994);for(let t of[-1,1]){let n=t*.24;w(r,ln,n,2.785,5.34,n,3.43,6.71,.046),w(r,ln,n,3.43,6.71,n,3.935,5.47,.032),w(r,wn,n,3.43,6.71,n,3.924,5.71,.021)}for(let t of[-1,1])w(r,ln,-.786,3.97,5.6+t*.129,.786,3.97,5.6+t*.129,.025)}}function HM(r,e,t){GM(r,e%3===2);let n=e===0||e===_h-1;for(let i of[-1,1]){let s=de(r,i*1.426,0,0,i*Math.PI/2);m(s,Ds,0,.332,0,19.511,.802,.044),m(s,Ds,0,2.141,0,19.501,.531,.054),m(s,cc,0,.462,.025,19.52,.216,.011),m(s,cc,0,2.348,.031,19.52,.044,.008),m(s,so,0,.032,.047,19.53,.049,.054),w(s,VM,-9.653,2.196,-.754,9.653,2.196,-.754,.037);for(let a of[-1,1])m(s,Ds,9.132*a,1.288,0,1.244,1.31,.057);for(let a of[-7.5,-2.5,2.5,7.5]){m(s,Ds,a,1.323,0,2.061,1.22,.058),m(s,ii,a,1.065,.036,1.397,2.075,.038);for(let c of[-1,1]){let l=a+.34*c;m(s,wn,l,1.067,.063,.656,2.034,.029),m(s,so,l,1.062,.08,.638,1.997,.01),ue(s,ii,l,1.362,.095,.463,1.058,.039,.019),m(s,yh,l,1.36,.119,.402,.976,.015),m(s,Ls,l,1.255,.129,.391,.093,.004),m(s,cc,l,1.257,.132,.381,.026,.003),m(s,wn,l+c*.307,1.057,.087,.024,2,.025),m(s,ii,l+c*.374,.89,.079,.026,.26,.012)}m(s,ln,a,2.18,.041,.056,.122,.042),m(s,P(13923141,.26,.32),a,2.188,.066,.04,.064,.021)}for(let a of[-5,0,5]){m(s,Kp,a,.445,-2.383,3.289,.173,.516),m(s,Kp,a,.729,-2.574,3.292,.526,.126);for(let c of[.749,1.858])m(s,ii,a,c,.019,3.005,.066,.053);for(let c of[-1,1])m(s,zM,a+c*.741,1.306,.032,1.47,1.08,.012),m(s,wn,a+c*1.464,1.306,.035,.039,1.124,.051),w(s,so,a+c*1.487,.343,-.457,a+c*1.487,2.201,-.457,.021);m(s,ii,a,1.298,.048,.051,1.092,.041),m(s,so,a+.004,1.29,.069,.023,1.094,.015),m(s,wn,a,1.004,.039,2.93,.024,.022);for(let c=-3;c<=3;c++){let l=a+.386*c;m(s,Ls,l,2.033,-.726,.028,.297,.025),w(s,Ls,l,1.909,-.726,l-.062,1.808,-.726,.014,5),w(s,Ls,l,1.909,-.726,l+.062,1.808,-.726,.014,5),m(s,Ls,l,1.808,-.726,.125,.022,.023)}}Ue(s,t.destination,4.383,2.122,.06,1.39,.244),Ue(s,t.notice,-5.963,1.236,.058,.46,.287);let o=ie(128,128,a=>{W(a,"#383f42",0,0,128,128),k(a,String(e+1),64,66,95,"#fffff8")});if(Ue(s,o,8.435,1.809,.056,.228,.228),n){let a=(e===0?-1:1)*i;m(s,ii,a*9.082,1.406,.04,.692,1.268,.042),m(s,yh,a*9.082,1.418,.067,.642,1.184,.025)}}for(let i of[-1,1])if(m(r,wn,0,1.203,i*9.702,2.815,2.435,.079),!(e===0&&i===1||e===_h-1&&i===-1)){m(r,ii,0,1.028,i*9.862,1.876,2.269,.274);for(let s=0;s<3;s++)m(r,ln,0,1.056,i*(9.775+s*.092),1.972,2.367,.045)}n&&WM(r,e===0,t)}function WM(r,e,t){let n=de(r,0,0,e?9.75:-9.75,e?0:Math.PI);ue(n,Ls,0,1.273,0,2.88,2.758,.449,.204),ue(n,ii,0,1.564,.175,2.694,2.035,.195,.095),ue(n,yh,0,1.532,.25,2.543,1.325,.085,.038),m(n,wn,0,1.532,.302,.042,1.336,.025),m(n,cc,0,.425,.231,2.727,.38,.033),m(n,wn,0,-.187,.01,2.564,.388,.272),m(n,ln,0,-.184,.198,.698,.457,.262),Ue(n,t.destination,.089,2.371,.287,1.428,.246),Ue(n,t.number,-.898,.739,.289,.571,.173);for(let i of[-1,1])m(n,e?P(16773061,.2,.2,6.3):P(13312520,.2,.2,3),i*1.012,2.363,.279,.29,.142,.021),w(n,ii,i*.713,.939,.316,i*.366,1.296,.316,.019),m(n,ln,i*.488,1.171,.339,.734,.032,.026,0,0,i*.211),m(n,so,i*.835,-.485,.026,.689,.352,.257,.34)}async function Qp(r,e){let t=new _e,n=kM();for(let s=0;s<_h;s++)HM(de(t,0,0,-10-s*20),s,n);let i=await ws(t);return r.add(i),i.traverse(s=>{s instanceof H&&(s.castShadow=!1,s.material=s.material.clone())}),await Zp([i]),s=>{let o=(s+7)%58*jp-180;i.position.set(-5.99,0,o),Jp.value=o,i.visible=o<xh+180}}async function em(r,e=()=>{}){await Gp(wd(r)),await e("surfaces");let t=await Vp();await e("present model");let n=await ws(t);await e("present batched");let i=await zp(t);await e("future batched"),Xp(i),await qp(i),Yp(i),$p(i),await e("future plants");let s=new ns;await Qp(s,null);let o=s.children[0];return await e("train"),{eras:{present:n,future:i,train:o},obstacles:Xl}}var XM=Number(globalThis.process?.env?.MAX_TEX??2048);function qM(r,e){let t=document.createElement("canvas");return t.width=r,t.height=e,t}function YM(r){let e=r.image;if(!e)return null;let t=e.width,n=e.height;if(!t||!n)return null;if(e.getContext){let i=1;for(;Math.max(t*i,n*i)>XM;)i/=2;let s=Math.max(1,Math.round(t*i)),o=Math.max(1,Math.round(n*i)),a=e;if(i<1){a=qM(s,o);let l=a.getContext("2d");l.imageSmoothingQuality="high",l.drawImage(e,0,0,s,o)}let c=a.getContext("2d").getImageData(0,0,s,o).data;return{w:s,h:o,data:new Uint8Array(c.buffer,c.byteOffset,c.byteLength)}}if(e.data){let i=e.data,s=t*n,o=i.length/s,a=new Uint8Array(s*4),c=i instanceof Uint8Array||i instanceof Uint8ClampedArray?1:255;for(let u=0;u<s;u++)for(let h=0;h<4;h++){let d=h<o?i[u*o+h]*c:h===3?255:o===1?i[u*o]*c:0;a[u*4+h]=Math.max(0,Math.min(255,Math.round(d)))}let l=new Uint8Array(s*4);for(let u=0;u<n;u++)l.set(a.subarray((n-1-u)*t*4,(n-u)*t*4),u*t*4);return{w:t,h:n,data:l}}return console.warn("unreadable texture",r.name),null}async function tm(r,e,t,n){let i=new Map,s=new Map,o=[],a=Object.keys(r);t.begin(a);let c=0,l=0;function u(y){if(!y)return-1;if(i.has(y))return i.get(y);let v=YM(y);if(!v)return i.set(y,-1),-1;let b=y.image,S=(y.wrapS===At?1:0)|(y.wrapT===At?2:0)|(y.colorSpace===Re?4:0)|(b.getContext?y.flipY?8:0:8);return t.texture(v.w,v.h,S,y.name||y.userData.surface||"",v.data),i.set(y,c),c++}function h(y){if(s.has(y))return s.get(y);let v=y,b=v.color??new pe(1,1,1),S=v.emissive?v.emissive.clone().multiplyScalar(v.emissiveIntensity??1):new pe(0,0,0),I=new Int32Array([u(v.map),u(v.emissiveMap),u(v.alphaMap)]),N=new Float32Array([b.r,b.g,b.b,S.r,S.g,S.b,v.roughness??1,v.metalness??0,v.opacity??1,v.alphaTest??0]),L=(v.transparent?1:0)|(v.side===ke?2:0)|(v.side===Ci?4:0)|(v.vertexColors?8:0)|(y instanceof Ai?16:0)|(v.depthWrite===!1?32:0)|(v.blending===rl?64:0);return t.material(N,I,L,JSON.stringify({type:y.type,name:y.name,...y.userData})),s.set(y,l),l++}let d=new Set;a.forEach((y,v)=>{let b=r[y];b.updateMatrixWorld(!0),b.traverseVisible(S=>{if(!(S instanceof H)||S instanceof er)return;if(Array.isArray(S.material)){d.add("multi-material "+S.name);return}if(!(S.material instanceof ce)&&!(S.material instanceof Ai)&&d.add(S.material.type+" "+(S.material.name||S.name)),S.userData.studs)return;let I=S instanceof Lt?S.count:1;for(let N=0;N<I;N++)o.push({era:v,mesh:S,instance:S instanceof Lt?N:-1})})});for(let y of d)console.warn("material kept as plain colour:",y);let f=new Fe,p=new Fe,g=new le,x=new T,_=new pe,M=0;for(let{era:y,mesh:v,instance:b}of o){let S=v.geometry,I=S.attributes.position;if(!I)continue;S.attributes.normal||S.computeVertexNormals();let N=S.attributes.normal,L=S.attributes.uv,D=S.attributes.color,C=S.attributes.emissiveGain;f.copy(v.matrixWorld);let R=null;if(b>=0){let j=v;j.getMatrixAt(b,p),f.multiply(p),j.instanceColor&&(j.getColorAt(b,_),R=_)}g.getNormalMatrix(f);let F=I.count,E=S.index,O=E?E.count:F,z=h(v.material),B=new Float32Array(F*3),G=new Float32Array(F*3);for(let j=0;j<F;j++)x.fromBufferAttribute(I,j).applyMatrix4(f).toArray(B,j*3),x.fromBufferAttribute(N,j).applyNormalMatrix(g).toArray(G,j*3);let X=null,q=null,$=null;if(L){X=new Float32Array(F*2);for(let j=0;j<F;j++)X[j*2]=L.getX(j),X[j*2+1]=L.getY(j)}if(D||R){q=new Float32Array(F*3);for(let j=0;j<F;j++)q[j*3]=D?D.getX(j):1,q[j*3+1]=D?D.getY(j):1,q[j*3+2]=D?D.getZ(j):1,R&&(q[j*3]*=R.r,q[j*3+1]*=R.g,q[j*3+2]*=R.b)}if(C){$=new Float32Array(F);for(let j=0;j<F;j++)$[j]=C.getX(j)}let me=new Uint32Array(O);for(let j=0;j<O;j++)me[j]=E?E.getX(j):j;if(f.determinant()<0)for(let j=0;j<O;j+=3){let ht=me[j+1];me[j+1]=me[j+2],me[j+2]=ht}await t.mesh({era:y,material:z,pos:B,nrm:G,uv:X,col:q,gain:$,idx:me}),n&&await n(++M,o.length)}for(let y of e)t.obstacle(y.x,y.z,y.w,y.d)}var lc={ballast:["rails/Diffuse.jpg","rails/AO.jpg"],"ballast-normal":["rails/nor_gl.jpg",null]};for(let[r,e]of[["asphalt_02","1k"],["concrete_floor","2k"],["concrete_floor_worn_001","2k"],["corrugated_iron","1k"]])lc[r]=[`surfaces/${r}_diff_${e}.jpg`,`surfaces/${r}_rough_${e}.jpg`],lc[r+"-normal"]=[`surfaces/${r}_nor_gl_${e}.jpg`,null];for(let r of["concrete_moss","forest_floor","rusty_metal_04"])lc[r]=[`surfaces/${r}_diff_2k.jpg`,null];async function nm(r){let e=await fetch("textures/"+r);if(!e.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+r);return createImageBitmap(await e.blob())}async function im(r){let e=lc[r];if(!e)throw Error("no source for "+r);if(r.endsWith("-normal")){let o=new ft(document.createElement("canvas"));return o.name=r,o.colorSpace=jn,o}let t=await nm(e[0]),n=document.createElement("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d",{willReadFrequently:!0});if(i.drawImage(t,0,0),e[1]){let o=await nm(e[1]),a=document.createElement("canvas");a.width=t.width,a.height=t.height;let c=a.getContext("2d",{willReadFrequently:!0});c.drawImage(o,0,0,t.width,t.height);let l=c.getImageData(0,0,t.width,t.height).data,u=i.getImageData(0,0,t.width,t.height);for(let h=0;h<l.length;h+=4)u.data[h+3]=l[h+1];i.putImageData(u,0,0)}let s=new ft(n);return s.name=r,s.colorSpace=r.endsWith("-normal")?jn:Re,s.wrapS=s.wrapT=At,s.userData.surface=r,s}var vh=null;function om(){return vh.wasmMemory?.buffer??vh.HEAPU8.buffer}var uc=null,hc=null;function am(){let r=om();return(!uc||uc.buffer!==r)&&(uc=new Uint8Array(r)),uc}function sm(){let r=om();return(!hc||hc.buffer!==r)&&(hc=new Float32Array(r)),hc}var An=r=>document.getElementById(r),Mh=document.getElementById("stage");function rm(){let r=document,e=Mh;r.fullscreenElement||r.webkitFullscreenElement?(r.exitFullscreen||r.webkitExitFullscreen).call(r):(e.requestFullscreen||e.webkitRequestFullscreen).call(e)}var Fs=new URLSearchParams(location.search),$M=Fs.get("year")==="2126",cm=An("status"),ZM=An("bar");function Bi(r,e){ZM.style.width=Math.round(r)+"%",e&&(cm.textContent=e)}var ro=()=>new Promise(r=>setTimeout(r,0));async function dc(r){let e=await fetch(r);if(!e.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);return new Uint8Array(await e.arrayBuffer())}var bh=class{constructor(e,t){this.M=e;this.extra=t}put(e){if(!e)return 0;let t=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),n=this.M._malloc(Math.max(4,t.length));return am().set(t,n),n}begin(e){this.M.ccall("tp_begin",null,["string"],[e.join(",")]),e.forEach((t,n)=>{let i=this.extra[t==="future"?"future":"present"],s=this.put(i.probes);this.M._tp_probes(n,s,i.probes.length),this.M._free(s);let o=this.put(i.sky);this.M._tp_sky(n,o,i.sky.length),this.M._free(o)})}texture(e,t,n,i,s){let o=this.put(s);this.M.ccall("tp_texture","number",["number","number","number","string","number"],[e,t,n,i,o]),this.M._free(o)}material(e,t,n,i){let s=this.put(e),o=this.put(t);this.M.ccall("tp_material","number",["number","number","number","string"],[s,o,n,i]),this.M._free(s),this.M._free(o)}mesh(e){let t=[e.pos,e.nrm,e.uv,e.col,e.gain,e.idx].map(n=>this.put(n));this.M._tp_mesh(e.era,e.material,e.pos.length/3,e.idx.length,...t);for(let n of t)n&&this.M._free(n)}obstacle(e,t,n,i){this.M._tp_obstacle(e,t,n,i)}};async function jM(){Bi(1,"WASM \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[r,e,t,n,i]=await Promise.all([createTokyo(),dc("daylight.bin"),dc("afterlight.bin"),dc("sky_sunrise.bin"),dc("sky_summer.bin")]);vh=r,r._tp_threads(TOKYO_THREADS),Bi(5,"\u99C5\u3092\u7D44\u307F\u7ACB\u3066\u4E2D\uFF08\u5143\u306E TypeScript \u3092\u305D\u306E\u307E\u307E\u5B9F\u884C\uFF09"),await ro();let s=["surfaces","present model","present batched","future batched","future plants","train"],{eras:o,obstacles:a}=await em(im,async u=>{let h=s.indexOf(u);Bi(5+(h+1)*7,"\u99C5\u3092\u7D44\u307F\u7ACB\u3066\u4E2D: "+u),await ro()});Bi(48,"\u5149\u3092\u5F53\u3066\u3066 WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await ro();let c=new bh(r,{present:{probes:e,sky:n},future:{probes:t,sky:i}}),l=performance.now();await tm(o,a,c,async(u,h)=>{performance.now()-l>60&&(Bi(48+40*u/h),l=performance.now(),await ro())}),Bi(90,"\u5F71\u3092\u8A08\u7B97\u4E2D"),await ro(),r._tp_finish($M?1:0),Bi(100,""),JM(r)}var oo={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9};function JM(r){let e=An("view"),t=e.getContext("2d"),n=document.createElement("canvas"),i=!!(n.getContext("webgl2")||n.getContext("webgl")),s=!1;navigator.gpu?.requestAdapter().then(E=>{s=!!E},()=>{});let o=t instanceof CanvasRenderingContext2D?"Canvas 2D":"?",a=An("engine"),c=0;document.body.classList.add("ready");let l=An("info"),u=[.25,.33,.4,.5,.6,.75,1],h=Number(Fs.get("scale")??0)||.5,d=0,f=!Fs.get("scale"),p=(()=>{try{return localStorage.getItem("tokyo_quality")}catch{return null}})(),g=Fs.has("quality")?Fs.get("quality")!=="0":p!=="0",x=()=>Math.min(2,window.devicePixelRatio||1),_=-1e9,M=.5,y=new Set;function v(E){g=E,h=E?x():M,d=performance.now();try{localStorage.setItem("tokyo_quality",E?"1":"0")}catch{}An("quality").textContent=E?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)"}v(g),An("quality").addEventListener("click",E=>{E.stopPropagation(),v(!g)});let b=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"]);window.addEventListener("keydown",E=>{b.has(E.code)&&!E.metaKey&&!E.ctrlKey&&!E.altKey&&y.add(E.code)}),window.addEventListener("keyup",E=>y.delete(E.code)),window.addEventListener("blur",()=>y.clear()),window.addEventListener("mousemove",()=>{document.pointerLockElement===e&&(_=performance.now())}),window.addEventListener("pointermove",E=>{E.pointerType!=="mouse"&&(_=performance.now())});let S=Fs.get("perf")==="1";l.hidden=!S;let I=()=>{document.body.classList.remove("help"),e.requestPointerLock?.()?.catch?.(()=>{})};e.addEventListener("click",I),An("help").addEventListener("click",I),window.addEventListener("mousemove",E=>{document.pointerLockElement===e&&r._tp_look(E.movementX,E.movementY)}),window.addEventListener("keydown",E=>{if(!(E.metaKey||E.ctrlKey||E.altKey)){if(E.code in oo){E.preventDefault(),r._tp_key(oo[E.code],1);return}E.repeat||(E.code==="KeyT"?r._tp_travel():E.code==="KeyR"?r._tp_restart():E.code==="KeyH"?document.body.classList.toggle("help"):E.code==="KeyF"?rm():E.code==="KeyP"?(S=!S,l.hidden=!S):E.code==="KeyG"?v(!g):E.code==="Escape"&&document.body.classList.add("help"))}}),window.addEventListener("keyup",E=>{E.code in oo&&r._tp_key(oo[E.code],0)}),window.addEventListener("blur",()=>{for(let E of Object.values(oo))r._tp_key(E,0)}),An("cross").addEventListener("click",E=>{E.stopPropagation(),r._tp_travel()}),An("full").addEventListener("click",E=>{E.stopPropagation(),rm()});let N=new Map;e.addEventListener("pointerdown",E=>{E.pointerType!=="mouse"&&(N.set(E.pointerId,{x:E.clientX,y:E.clientY}),document.body.classList.remove("help"),N.size>=2&&r._tp_key(0,1))}),e.addEventListener("pointermove",E=>{let O=N.get(E.pointerId);O&&(r._tp_look((E.clientX-O.x)*1.6,(E.clientY-O.y)*1.6),O.x=E.clientX,O.y=E.clientY)});let L=E=>{N.delete(E.pointerId),N.size<2&&r._tp_key(0,0)};e.addEventListener("pointerup",L),e.addEventListener("pointercancel",L);let D=performance.now(),C=40,R=null;function F(E){let O=Math.min(.072,(E-D)/1e3);D=E,y.size&&(_=E),g&&(h=E-_<400?M:x());let z=Math.max(1,Math.round(Mh.clientWidth*h)),B=Math.max(1,Math.round(Mh.clientHeight*h));(e.width!==z||e.height!==B)&&(e.width=z,e.height=B);let G=performance.now(),X=r._tp_frame(O,z,B);(!R||R.width!==z||R.height!==B)&&(R=new ImageData(z,B)),R.data.set(am().subarray(X,X+z*B*4)),t.putImageData(R,0,0);let q=performance.now()-G;if(C=C*.9+q*.1,f&&!g&&E-d>1500){let $=u.indexOf(h);C>42&&$>0?(h=u[$-1],d=E):C<20&&$<u.length-1&&(h=u[$+1],d=E)}if(S){let $=r._tp_info()>>2,me=sm();l.textContent=`${z}x${B}  ${C.toFixed(1)} ms  ${TOKYO_THREADS} threads  ${me[$+1]} clusters  ${me[$+2]} tris  ${(me[$+3]/1e3).toFixed(0)}k px  x ${me[$+4].toFixed(2)} z ${me[$+5].toFixed(2)}  scene ${me[$+9].toFixed(2)}M tris`}E-c>500&&(c=E,a.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${TOKYO_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 ${o} \u306B\u8EE2\u9001 \xB7 ${g?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${z}\xD7${B} ${C.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${i?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${s?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),An("year").textContent=sm()[(r._tp_info()>>2)+6]?"2126":"2026",requestAnimationFrame(F)}requestAnimationFrame(F)}jM().catch(r=>{console.error(r),cm.textContent="\u30A8\u30E9\u30FC: "+(r?.message??r),document.body.classList.add("failed")});})();
