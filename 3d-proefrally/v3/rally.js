(()=>{var gh=0,Sl=1,_h=2;var Pi=1,xh=2,As=3,Ii=0,gn=1,Te=2,Ki=0,Rs=1,xr=2,bl=3,El=4,yh=5;var ji=100,vh=101,Mh=102,Sh=103,bh=104,Eh=200,Th=201,wh=202,Ah=203,Tl=204,wl=205,Rh=206,Ch=207,Ph=208,Ih=209,Lh=210,Dh=211,Nh=212,Uh=213,Fh=214,oa=0,la=1,ca=2,_s=3,ha=4,ua=5,da=6,fa=7,Va=0,Oh=1,Bh=2,Rn=0,Al=1,Rl=2,Cl=3,Pl=4,Il=5,Ll=6,Cs=7;var Dl=300,Qi=301,Ps=302,Wa=303,Xa=304,sn=1e3,Hn=1001,pa=1002,Je=1003,zh=1004;var yr=1005;var dn=1006,qa=1007;var ui=1008;var vn=1009,Nl=1010,Ul=1011,Is=1012,Ya=1013,Fn=1014,Cn=1015,On=1016,Za=1017,Ja=1018,ts=1020,Fl=35902,Ol=35899,Bl=1021,zl=1022,Bn=1023,oi=1026,di=1027,$a=1028,Ka=1029,Li=1030,ja=1031;var Qa=1033,vr=33776,Mr=33777,Sr=33778,br=33779,to=35840,eo=35841,no=35842,io=35843,so=36196,ro=37492,ao=37496,oo=37488,lo=37489,Er=37490,co=37491,ho=37808,uo=37809,fo=37810,po=37811,mo=37812,go=37813,_o=37814,xo=37815,yo=37816,vo=37817,Mo=37818,So=37819,bo=37820,Eo=37821,To=36492,wo=36494,Ao=36495,Ro=36283,Co=36284,Tr=36285,Po=36286;var Zs=2300,ma=2301,ra=2302,pl=2303,ml=2400,gl=2401,_l=2402;var kh=3200;var wr=0,Hh=1,fi="",un="srgb",Js="srgb-linear",$s="linear",Me="srgb";var aa=7680;var Gh=519,Vh=512,Wh=513,Xh=514,kl=515,qh=516,Yh=517,Hl=518,Gl=519,Zh=35044;var Vl="300 es",wn=2e3,xs=2001;function od(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ld(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jh(){let i=Ks("canvas");return i.style.display="block",i}var kc={},ys=null;function Wl(...i){let t="THREE."+i.shift();ys?ys("log",t,...i):console.log(t,...i)}function $h(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=$h(i);let t="THREE."+i.shift();if(ys)ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=$h(i);let t="THREE."+i.shift();if(ys)ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qi(...i){let t=i.join(" ");t in kc||(kc[t]=!0,qt(...i))}function Kh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var jh={[oa]:oa,[ca]:da,[ha]:ha,[_s]:ua,[la]:la,[da]:ca,[fa]:fa,[ua]:_s},Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vo=Math.PI/180,ga=180/Math.PI;function Ar(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function cd(i,t){return(i%t+t)%t}function Wo(i,t,e){return(1-e)*i+e*t}function Qh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hd(i,t){if(t.constructor===Float32Array)return i;let e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ud(i,t){if(t.constructor===Float32Array)return i;let e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Kl=class Kl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kl.prototype.isVector2=!0;var Dt=Kl,Ge=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],m=r[a+0],d=r[a+1],_=r[a+2],x=r[a+3];if(p!==x||c!==m||l!==d||h!==_){let g=c*m+l*d+h*_+p*x;g<0&&(m=-m,d=-d,_=-_,x=-x,g=-g);let u=1-o;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);u=Math.sin(u*v)/E,o=Math.sin(o*v)/E,c=c*u+m*o,l=l*u+d*o,h=h*u+_*o,p=p*u+x*o}else{c=c*u+m*o,l=l*u+d*o,h=h*u+_*o,p=p*u+x*o;let v=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=v,l*=v,h*=v,p*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[a],m=r[a+1],d=r[a+2],_=r[a+3];return t[e]=o*_+h*p+c*d-l*m,t[e+1]=c*_+h*m+l*p-o*d,t[e+2]=l*_+h*d+o*m-c*p,t[e+3]=h*_-o*p-c*m-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),p=o(r/2),m=c(n/2),d=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=m*h*p+l*d*_,this._y=l*d*p-m*h*_,this._z=l*h*_+m*d*p,this._w=l*h*p-m*d*_;break;case"YXZ":this._x=m*h*p+l*d*_,this._y=l*d*p-m*h*_,this._z=l*h*_-m*d*p,this._w=l*h*p+m*d*_;break;case"ZXY":this._x=m*h*p-l*d*_,this._y=l*d*p+m*h*_,this._z=l*h*_+m*d*p,this._w=l*h*p-m*d*_;break;case"ZYX":this._x=m*h*p-l*d*_,this._y=l*d*p+m*h*_,this._z=l*h*_-m*d*p,this._w=l*h*p+m*d*_;break;case"YZX":this._x=m*h*p+l*d*_,this._y=l*d*p+m*h*_,this._z=l*h*_-m*d*p,this._w=l*h*p-m*d*_;break;case"XZY":this._x=m*h*p-l*d*_,this._y=l*d*p-m*h*_,this._z=l*h*_+m*d*p,this._w=l*h*p+m*d*_;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],p=e[10],m=n+o+p;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>p){let d=2*Math.sqrt(1+n-o-p);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jl=class jl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+c*l+a*p-o*h,this.y=n+c*h+o*l-r*p,this.z=s+c*p+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xo.copy(this).projectOnVector(t),this.sub(Xo)}reflect(t){return this.sub(Xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jl.prototype.isVector3=!0;var V=jl,Xo=new V,Hc=new Ge,Ql=class Ql{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],p=n[7],m=n[2],d=n[5],_=n[8],x=s[0],g=s[3],u=s[6],v=s[1],E=s[4],y=s[7],M=s[2],S=s[5],f=s[8];return r[0]=a*x+o*v+c*M,r[3]=a*g+o*E+c*S,r[6]=a*u+o*y+c*f,r[1]=l*x+h*v+p*M,r[4]=l*g+h*E+p*S,r[7]=l*u+h*y+p*f,r[2]=m*x+d*v+_*M,r[5]=m*g+d*E+_*S,r[8]=m*u+d*y+_*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],p=h*a-o*l,m=o*c-h*r,d=l*r-a*c,_=e*p+n*m+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=p*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=m*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qo.makeScale(t,e)),this}rotate(t){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qo.makeRotation(-t)),this}translate(t,e){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ql.prototype.isMatrix3=!0;var Kt=Ql,qo=new Kt,Gc=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dd(){let i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:t,whitePoint:n,transfer:$s,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var de=dd();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,_a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ns===void 0&&(ns=Ks("canvas")),ns.width=t.width,ns.height=t.height;let s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fd=0,vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yo(s[a].image)):r.push(Yo(s[a]))}else r=Yo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var pd=0,Zo=new V,fn=class i extends Gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=dn,a=ui,o=Bn,c=vn,l=i.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Ar(),this.name="",this.source=new vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zo).x}get height(){return this.source.getSize(Zo).y}get depth(){return this.source.getSize(Zo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sn:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sn:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Dl;fn.DEFAULT_ANISOTROPY=1;var tc=class tc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],p=c[8],m=c[1],d=c[5],_=c[9],x=c[2],g=c[6],u=c[10];if(Math.abs(h-m)<.01&&Math.abs(p-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+m)<.1&&Math.abs(p+x)<.1&&Math.abs(_+g)<.1&&Math.abs(l+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,y=(d+1)/2,M=(u+1)/2,S=(h+m)/4,f=(p+x)/4,b=(_+g)/4;return E>y&&E>M?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=f/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=b/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=f/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-_)*(g-_)+(p-x)*(p-x)+(m-h)*(m-h));return Math.abs(v)<.001&&(v=1),this.x=(g-_)/v,this.y=(p-x)/v,this.z=(m-h)/v,this.w=Math.acos((l+d+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};tc.prototype.isVector4=!0;var Le=tc,xa=class extends Gn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},js=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ga=class Ga{constructor(t,e,n,s,r,a,o,c,l,h,p,m,d,_,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,p,m,d,_,x,g)}set(t,e,n,s,r,a,o,c,l,h,p,m,d,_,x,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=p,u[14]=m,u[3]=d,u[7]=_,u[11]=x,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ga().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),a=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let m=a*h,d=a*p,_=o*h,x=o*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=d+_*l,e[5]=m-x*l,e[9]=-o*c,e[2]=x-m*l,e[6]=_+d*l,e[10]=a*c}else if(t.order==="YXZ"){let m=c*h,d=c*p,_=l*h,x=l*p;e[0]=m+x*o,e[4]=_*o-d,e[8]=a*l,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=d*o-_,e[6]=x+m*o,e[10]=a*c}else if(t.order==="ZXY"){let m=c*h,d=c*p,_=l*h,x=l*p;e[0]=m-x*o,e[4]=-a*p,e[8]=_+d*o,e[1]=d+_*o,e[5]=a*h,e[9]=x-m*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let m=a*h,d=a*p,_=o*h,x=o*p;e[0]=c*h,e[4]=_*l-d,e[8]=m*l+x,e[1]=c*p,e[5]=x*l+m,e[9]=d*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let m=a*c,d=a*l,_=o*c,x=o*l;e[0]=c*h,e[4]=x-m*p,e[8]=_*p+d,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*p+_,e[10]=m-x*p}else if(t.order==="XZY"){let m=a*c,d=a*l,_=o*c,x=o*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=m*p+x,e[5]=a*h,e[9]=d*p-_,e[2]=_*p-d,e[6]=o*h,e[10]=x*p+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(md,t,gd)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),gi.crossVectors(n,Mn),gi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),gi.crossVectors(n,Mn)),gi.normalize(),Br.crossVectors(Mn,gi),s[0]=gi.x,s[4]=Br.x,s[8]=Mn.x,s[1]=gi.y,s[5]=Br.y,s[9]=Mn.y,s[2]=gi.z,s[6]=Br.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],p=n[5],m=n[9],d=n[13],_=n[2],x=n[6],g=n[10],u=n[14],v=n[3],E=n[7],y=n[11],M=n[15],S=s[0],f=s[4],b=s[8],w=s[12],R=s[1],I=s[5],L=s[9],N=s[13],P=s[2],D=s[6],z=s[10],G=s[14],$=s[3],W=s[7],nt=s[11],rt=s[15];return r[0]=a*S+o*R+c*P+l*$,r[4]=a*f+o*I+c*D+l*W,r[8]=a*b+o*L+c*z+l*nt,r[12]=a*w+o*N+c*G+l*rt,r[1]=h*S+p*R+m*P+d*$,r[5]=h*f+p*I+m*D+d*W,r[9]=h*b+p*L+m*z+d*nt,r[13]=h*w+p*N+m*G+d*rt,r[2]=_*S+x*R+g*P+u*$,r[6]=_*f+x*I+g*D+u*W,r[10]=_*b+x*L+g*z+u*nt,r[14]=_*w+x*N+g*G+u*rt,r[3]=v*S+E*R+y*P+M*$,r[7]=v*f+E*I+y*D+M*W,r[11]=v*b+E*L+y*z+M*nt,r[15]=v*w+E*N+y*G+M*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],p=t[6],m=t[10],d=t[14],_=t[3],x=t[7],g=t[11],u=t[15],v=c*d-l*m,E=o*d-l*p,y=o*m-c*p,M=a*d-l*h,S=a*m-c*h,f=a*p-o*h;return e*(x*v-g*E+u*y)-n*(_*v-g*M+u*S)+s*(_*E-x*M+u*f)-r*(_*y-x*S+g*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],p=t[9],m=t[10],d=t[11],_=t[12],x=t[13],g=t[14],u=t[15],v=e*o-n*a,E=e*c-s*a,y=e*l-r*a,M=n*c-s*o,S=n*l-r*o,f=s*l-r*c,b=h*x-p*_,w=h*g-m*_,R=h*u-d*_,I=p*g-m*x,L=p*u-d*x,N=m*u-d*g,P=v*N-E*L+y*I+M*R-S*w+f*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return t[0]=(o*N-c*L+l*I)*D,t[1]=(s*L-n*N-r*I)*D,t[2]=(x*f-g*S+u*M)*D,t[3]=(m*S-p*f-d*M)*D,t[4]=(c*R-a*N-l*w)*D,t[5]=(e*N-s*R+r*w)*D,t[6]=(g*y-_*f-u*E)*D,t[7]=(h*f-m*y+d*E)*D,t[8]=(a*L-o*R+l*b)*D,t[9]=(n*R-e*L-r*b)*D,t[10]=(_*S-x*y+u*v)*D,t[11]=(p*y-h*S-d*v)*D,t[12]=(o*w-a*I-c*b)*D,t[13]=(e*I-n*w+s*b)*D,t[14]=(x*E-_*M-g*v)*D,t[15]=(h*M-p*E+m*v)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,p=o+o,m=r*l,d=r*h,_=r*p,x=a*h,g=a*p,u=o*p,v=c*l,E=c*h,y=c*p,M=n.x,S=n.y,f=n.z;return s[0]=(1-(x+u))*M,s[1]=(d+y)*M,s[2]=(_-E)*M,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(m+u))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(_+E)*f,s[9]=(g-v)*f,s[10]=(1-(m+x))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=is.set(s[0],s[1],s[2]).length(),o=is.set(s[4],s[5],s[6]).length(),c=is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let l=1/a,h=1/o,p=1/c;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=p,Ln.elements[9]*=p,Ln.elements[10]*=p,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=wn,c=!1){let l=this.elements,h=2*r/(e-t),p=2*r/(n-s),m=(e+t)/(e-t),d=(n+s)/(n-s),_,x;if(c)_=r/(a-r),x=a*r/(a-r);else if(o===wn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===xs)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=p,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn,c=!1){let l=this.elements,h=2/(e-t),p=2/(n-s),m=-(e+t)/(e-t),d=-(n+s)/(n-s),_,x;if(c)_=1/(a-r),x=a/(a-r);else if(o===wn)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===xs)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=p,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ga.prototype.isMatrix4=!0;var le=Ga,is=new V,Ln=new le,md=new V(0,0,0),gd=new V(1,1,1),gi=new V,Br=new V,Mn=new V,Wc=new le,Xc=new Ge,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],p=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_d=0,qc=new V,ss=new Ge,ei=new le,zr=new V,ks=new V,xd=new V,yd=new Ge,Yc=new V(1,0,0),Zc=new V(0,1,0),Jc=new V(0,0,1),$c={type:"added"},vd={type:"removed"},rs={type:"childadded",child:null},Jo={type:"childremoved",child:null},rn=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new yn,n=new Ge,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Kt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(Yc,t)}rotateY(t){return this.rotateOnAxis(Zc,t)}rotateZ(t){return this.rotateOnAxis(Jc,t)}translateOnAxis(t,e){return qc.copy(t).applyQuaternion(this.quaternion),this.position.add(qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yc,t)}translateY(t){return this.translateOnAxis(Zc,t)}translateZ(t){return this.translateOnAxis(Jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ks,zr,this.up):ei.lookAt(zr,ks,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(ei),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($c),rs.child=t,this.dispatchEvent(rs),rs.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vd),Jo.child=t,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($c),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),p=a(t.shapes),m=a(t.skeletons),d=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};rn.DEFAULT_UP=new V(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xe=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Md={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),u=this._getHandJoint(l,x);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],m=h.position.distanceTo(p.position),d=.02,_=.005;l.inputState.pinching&&m>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&m<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Md)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},kr={h:0,s:0,l:0};function $o(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=cd(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$o(a,r,t+1/3),this.g=$o(a,r,t),this.b=$o(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return de.workingToColorSpace(nn.copy(this),t),Math.round(re(nn.r*255,0,255))*65536+Math.round(re(nn.g*255,0,255))*256+Math.round(re(nn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let p=a-o;switch(l=h<=.5?p/(a+o):p/(2-a-o),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=un){de.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(kr);let n=Wo(_i.h,kr.h,e),s=Wo(_i.s,kr.s,e),r=Wo(_i.l,kr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Yt;Yt.NAMES=tu;var Qs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yi=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new V,ni=new V,Ko=new V,ii=new V,as=new V,os=new V,Kc=new V,jo=new V,Qo=new V,tl=new V,el=new Le,nl=new Le,il=new Le,Mi=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),ni.subVectors(n,e),Ko.subVectors(t,e);let a=Dn.dot(Dn),o=Dn.dot(ni),c=Dn.dot(Ko),l=ni.dot(ni),h=ni.dot(Ko),p=a*l-o*o;if(p===0)return r.set(0,0,0),null;let m=1/p,d=(l*c-o*h)*m,_=(a*h-o*c)*m;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(a,ii.y),c.addScaledVector(o,ii.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return el.setScalar(0),nl.setScalar(0),il.setScalar(0),el.fromBufferAttribute(t,e),nl.fromBufferAttribute(t,n),il.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(el,r.x),a.addScaledVector(nl,r.y),a.addScaledVector(il,r.z),a}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),ni.subVectors(t,e),Dn.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Dn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;as.subVectors(s,n),os.subVectors(r,n),jo.subVectors(t,n);let c=as.dot(jo),l=os.dot(jo);if(c<=0&&l<=0)return e.copy(n);Qo.subVectors(t,s);let h=as.dot(Qo),p=os.dot(Qo);if(h>=0&&p<=h)return e.copy(s);let m=c*p-h*l;if(m<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(as,a);tl.subVectors(t,r);let d=as.dot(tl),_=os.dot(tl);if(_>=0&&d<=_)return e.copy(r);let x=d*l-c*_;if(x<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(os,o);let g=h*_-d*p;if(g<=0&&p-h>=0&&d-_>=0)return Kc.subVectors(r,s),o=(p-h)/(p-h+(d-_)),e.copy(s).addScaledVector(Kc,o);let u=1/(g+x+m);return a=x*u,o=m*u,e.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(t.matrixWorld),this.union(Hr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Gr.subVectors(this.max,Hs),ls.subVectors(t.a,Hs),cs.subVectors(t.b,Hs),hs.subVectors(t.c,Hs),xi.subVectors(cs,ls),yi.subVectors(hs,cs),Gi.subVectors(ls,hs);let e=[0,-xi.z,xi.y,0,-yi.z,yi.y,0,-Gi.z,Gi.y,xi.z,0,-xi.x,yi.z,0,-yi.x,Gi.z,0,-Gi.x,-xi.y,xi.x,0,-yi.y,yi.x,0,-Gi.y,Gi.x,0];return!sl(e,ls,cs,hs,Gr)||(e=[1,0,0,0,1,0,0,0,1],!sl(e,ls,cs,hs,Gr))?!1:(Vr.crossVectors(xi,yi),e=[Vr.x,Vr.y,Vr.z],sl(e,ls,cs,hs,Gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},si=[new V,new V,new V,new V,new V,new V,new V,new V],Nn=new V,Hr=new Vn,ls=new V,cs=new V,hs=new V,xi=new V,yi=new V,Gi=new V,Hs=new V,Gr=new V,Vr=new V,Vi=new V;function sl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vi.fromArray(i,r);let o=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),c=t.dot(Vi),l=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ke=new V,Wr=new Dt,Sd=0,Fe=class extends Gn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zh,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?Xl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ud(t,this.array)}};var tr=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var er=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},bd=new Vn,Gs=new V,rl=new V,Si=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(rl)),this.expandByPoint(Gs.copy(t.center).sub(rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ed=0,Tn=new le,al=new rn,us=new V,Sn=new Vn,Vs=new Vn,Ze=new V,Ee=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(od(t)?er:tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return al.lookAt(t),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(Sn.min,Vs.min),Sn.expandByPoint(Ze),Ze.addVectors(Sn.max,Vs.max),Sn.expandByPoint(Ze)):(Sn.expandByPoint(Vs.min),Sn.expandByPoint(Vs.max))}Sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ze.fromBufferAttribute(o,l),c&&(us.fromBufferAttribute(t,l),Ze.add(us)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new V,c[w]=new V;let h=new V,p=new V,m=new V,d=new Dt,_=new Dt,x=new Dt,g=new V,u=new V;function v(w,R,I){l[w]=l[R]=l[I]=1,h.fromBufferAttribute(n,w),p.fromBufferAttribute(n,R),m.fromBufferAttribute(n,I),d.fromBufferAttribute(r,w),_.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),p.sub(h),m.sub(h),_.sub(d),x.sub(d);let L=1/(_.x*x.y-x.x*_.y);isFinite(L)&&(g.copy(p).multiplyScalar(x.y).addScaledVector(m,-_.y).multiplyScalar(L),u.copy(m).multiplyScalar(_.x).addScaledVector(p,-x.x).multiplyScalar(L),o[w].add(g),o[R].add(g),o[I].add(g),c[w].add(u),c[R].add(u),c[I].add(u))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let w=0,R=E.length;w<R;++w){let I=E[w],L=I.start,N=I.count;for(let P=L,D=L+N;P<D;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new V,M=new V,S=new V,f=new V;function b(w){S.fromBufferAttribute(s,w),f.copy(S);let R=o[w];y.copy(R),y.sub(S.multiplyScalar(S.dot(R))).normalize(),M.crossVectors(f,R);let L=M.dot(c[w])<0?-1:1;a.setXYZW(w,y.x,y.y,y.z,L)}for(let w=0,R=n.count;w<R;++w)l[w]&&b(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,h=new V,p=new V;if(t)for(let m=0,d=t.count;m<d;m+=3){let _=t.getX(m+0),x=t.getX(m+1),g=t.getX(m+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,p=o.normalized,m=new l.constructor(c.length*h),d=0,_=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let u=0;u<h;u++)m[_++]=l[d++]}return new Fe(m,h,p)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,p=l.length;h<p;h++){let m=l[h],d=t(m,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,m=l.length;p<m;p++){let d=l[p];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],p=r[l];for(let m=0,d=p.length;m<d;m++)h.push(p[m].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ol=new V,Td=new V,wd=new Kt,bn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ol.subVectors(n,e).cross(Td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ol),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wd.getNormalMatrix(t),s=this.coplanarPoint(ol).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ad=0,li=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Rs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=wl,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ri=new V,ll=new V,Xr=new V,qr=new V,nr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ll.copy(t).add(e).multiplyScalar(.5),Xr.copy(e).sub(t).normalize(),qr.copy(this.origin).sub(ll);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xr),o=qr.dot(this.direction),c=-qr.dot(Xr),l=qr.lengthSq(),h=Math.abs(1-a*a),p,m,d,_;if(h>0)if(p=a*c-o,m=a*o-c,_=r*h,p>=0)if(m>=-_)if(m<=_){let x=1/h;p*=x,m*=x,d=p*(p+a*m+2*o)+m*(a*p+m+2*c)+l}else m=r,p=Math.max(0,-(a*m+o)),d=-p*p+m*(m+2*c)+l;else m=-r,p=Math.max(0,-(a*m+o)),d=-p*p+m*(m+2*c)+l;else m<=-_?(p=Math.max(0,-(-a*r+o)),m=p>0?-r:Math.min(Math.max(-r,-c),r),d=-p*p+m*(m+2*c)+l):m<=_?(p=0,m=Math.min(Math.max(-r,-c),r),d=m*(m+2*c)+l):(p=Math.max(0,-(a*r+o)),m=p>0?r:Math.min(Math.max(-r,-c),r),d=-p*p+m*(m+2*c)+l);else m=a>0?-r:r,p=Math.max(0,-(a*m+o)),d=-p*p+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ll).addScaledVector(Xr,m),d}intersectSphere(t,e){if(t.radius<0)return null;ri.subVectors(t.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,m=this.origin;return l>=0?(n=(t.min.x-m.x)*l,s=(t.max.x-m.x)*l):(n=(t.max.x-m.x)*l,s=(t.min.x-m.x)*l),h>=0?(r=(t.min.y-m.y)*h,a=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,a=(t.min.y-m.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-m.z)*p,c=(t.max.z-m.z)*p):(o=(t.max.z-m.z)*p,c=(t.min.z-m.z)*p),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,p=t.x-a.x,m=t.y-a.y,d=t.z-a.z,_=e.x-a.x,x=e.y-a.y,g=e.z-a.z,u=n.x-a.x,v=n.y-a.y,E=n.z-a.z,y=Math.abs(c),M=Math.abs(l),S=Math.abs(h),f,b,w,R,I,L,N,P,D,z,G,$;if(y>=M&&y>=S?(w=c,L=p,D=_,$=u,c>=0?(f=l,b=h,R=m,I=d,N=x,P=g,z=v,G=E):(f=h,b=l,R=d,I=m,N=g,P=x,z=E,G=v)):M>=S?(w=l,L=m,D=x,$=v,l>=0?(f=h,b=c,R=d,I=p,N=g,P=_,z=E,G=u):(f=c,b=h,R=p,I=d,N=_,P=g,z=u,G=E)):(w=h,L=d,D=g,$=E,h>=0?(f=c,b=l,R=p,I=m,N=_,P=x,z=u,G=v):(f=l,b=c,R=m,I=p,N=x,P=_,z=v,G=u)),w===0)return null;let W=f/w,nt=b/w,rt=1/w,_t=R-W*L,yt=I-nt*L,et=N-W*D,bt=P-nt*D,Lt=z-W*$,kt=G-nt*$,wt=Lt*bt-kt*et,Gt=_t*kt-yt*Lt,oe=et*yt-bt*_t;if(s){if(wt<0||Gt<0||oe<0)return null}else if((wt<0||Gt<0||oe<0)&&(wt>0||Gt>0||oe>0))return null;let Wt=wt+Gt+oe;if(Wt===0)return null;let me=rt*(wt*L+Gt*D+oe*$);return(Wt>0?me<0:me>0)?null:this.at(me/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jc=new le,Wi=new nr,Yr=new Si,Qc=new V,Zr=new V,Jr=new V,$r=new V,cl=new V,Kr=new V,th=new V,jr=new V,ce=class extends rn{constructor(t=new Ee,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Kr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],p=r[c];h!==0&&(cl.fromBufferAttribute(p,t),a?Kr.addScaledVector(cl,h):Kr.addScaledVector(cl.sub(e),h))}e.add(Kr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Yr.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Yr,Qc)===null||Wi.origin.distanceToSquared(Qc)>(t.far-t.near)**2))&&(jc.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(jc),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,m=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=m.length;_<x;_++){let g=m[_],u=a[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,M=E;y<M;y+=3){let S=o.getX(y),f=o.getX(y+1),b=o.getX(y+2);s=Qr(this,u,t,n,l,h,p,S,f,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=_,u=x;g<u;g+=3){let v=o.getX(g),E=o.getX(g+1),y=o.getX(g+2);s=Qr(this,a,t,n,l,h,p,v,E,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,x=m.length;_<x;_++){let g=m[_],u=a[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,M=E;y<M;y+=3){let S=y,f=y+1,b=y+2;s=Qr(this,u,t,n,l,h,p,S,f,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=_,u=x;g<u;g+=3){let v=g,E=g+1,y=g+2;s=Qr(this,a,t,n,l,h,p,v,E,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Rd(i,t,e,n,s,r,a,o){let c;if(t.side===gn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ii,o),c===null)return null;jr.copy(o),jr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(jr);return l<e.near||l>e.far?null:{distance:l,point:jr.clone(),object:i}}function Qr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Zr),i.getVertexPosition(c,Jr),i.getVertexPosition(l,$r);let h=Rd(i,t,e,n,Zr,Jr,$r,th);if(h){let p=new V;Mi.getBarycoord(th,Zr,Jr,$r,p),s&&(h.uv=Mi.getInterpolatedAttribute(s,o,c,l,p,new Dt)),r&&(h.uv1=Mi.getInterpolatedAttribute(r,o,c,l,p,new Dt)),a&&(h.normal=Mi.getInterpolatedAttribute(a,o,c,l,p,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:c,c:l,normal:new V,materialIndex:0};Mi.getNormal(Zr,Jr,$r,m.normal),h.face=m,h.barycoord=p}return h}var ir=class extends fn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Je,h=Je,p,m){super(null,a,o,c,l,h,s,r,p,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sr=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ds=new le,eh=new le,ta=[],nh=new Vn,Cd=new le,Ws=new ce,Xs=new Si,rr=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),nh.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(nh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Xs.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),t.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),eh.multiplyMatrices(n,ds),Ws.matrixWorld=eh,Ws.raycast(t,ta);for(let a=0,o=ta.length;a<o;a++){let c=ta[a];c.instanceId=r,c.object=this,e.push(c)}ta.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ir(new Float32Array(s*this.count),s,this.count,$a,Cn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xi=new Si,Pd=new Dt(.5,.5),ea=new V,bi=class{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,a=new bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],p=r[5],m=r[6],d=r[7],_=r[8],x=r[9],g=r[10],u=r[11],v=r[12],E=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-a,d-h,u-_,M-v).normalize(),s[1].setComponents(l+a,d+h,u+_,M+v).normalize(),s[2].setComponents(l+o,d+p,u+x,M+E).normalize(),s[3].setComponents(l-o,d-p,u-x,M-E).normalize(),n)s[4].setComponents(c,m,g,y).normalize(),s[5].setComponents(l-c,d-m,u-g,M-y).normalize();else if(s[4].setComponents(l-c,d-m,u-g,M-y).normalize(),e===wn)s[5].setComponents(l+c,d+m,u+g,M+y).normalize();else if(e===xs)s[5].setComponents(c,m,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);let e=Pd.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ih=new le,va=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ih.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bi),n[s].setFromProjectionMatrix(ih,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ar=class extends fn{constructor(t=[],e=Qi,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Un=class extends fn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class extends fn{constructor(t,e,n=Fn,s,r,a,o=Je,c=Je,l,h=oi,p=1){if(h!==oi&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:p};super(m,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},or=class extends ci{constructor(t,e=Fn,n=Qi,s,r,a=Je,o=Je,c,l=oi){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},lr=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},He=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],p=[],m=0,d=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(p,2));function _(x,g,u,v,E,y,M,S,f,b,w){let R=y/f,I=M/b,L=y/2,N=M/2,P=S/2,D=f+1,z=b+1,G=0,$=0,W=new V;for(let nt=0;nt<z;nt++){let rt=nt*I-N;for(let _t=0;_t<D;_t++){let yt=_t*R-L;W[x]=yt*v,W[g]=rt*E,W[u]=P,l.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[u]=S>0?1:-1,h.push(W.x,W.y,W.z),p.push(_t/f),p.push(1-nt/b),G+=1}}for(let nt=0;nt<b;nt++)for(let rt=0;rt<f;rt++){let _t=m+rt+D*nt,yt=m+rt+D*(nt+1),et=m+(rt+1)+D*(nt+1),bt=m+(rt+1)+D*nt;c.push(_t,yt,bt),c.push(yt,et,bt),$+=6}o.addGroup(d,$,w),d+=$,m+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bs=class i extends Ee{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,p=Math.PI/2*t,m=e,d=2*p+m,_=n*2+r,x=s+1,g=new V,u=new V;for(let v=0;v<=_;v++){let E=0,y=0,M=0,S=0;if(v<=n){let w=v/n,R=w*Math.PI/2;y=-h-t*Math.cos(R),M=t*Math.sin(R),S=-t*Math.cos(R),E=w*p}else if(v<=n+r){let w=(v-n)/r;y=-h+w*e,M=t,S=0,E=p+w*m}else{let w=(v-n-r)/n,R=w*Math.PI/2;y=h+t*Math.sin(R),M=t*Math.cos(R),S=t*Math.sin(R),E=p+m+w*p}let f=Math.max(0,Math.min(1,E/d)),b=0;v===0?b=.5/s:v===_&&(b=-.5/s);for(let w=0;w<=s;w++){let R=w/s,I=R*Math.PI*2,L=Math.sin(I),N=Math.cos(I);u.x=-M*N,u.y=y,u.z=M*L,o.push(u.x,u.y,u.z),g.set(-M*N,S,M*L),g.normalize(),c.push(g.x,g.y,g.z),l.push(R+b,f)}if(v>0){let w=(v-1)*x;for(let R=0;R<s;R++){let I=w+R,L=w+R+1,N=v*x+R,P=v*x+R+1;a.push(I,L,N),a.push(L,P,N)}}}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Zi=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new V,h=new Dt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,m=3;p<=e;p++,m+=3){let d=n+p/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[m]/t+1)/2,h.y=(a[m+1]/t+1)/2,c.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ve=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],m=[],d=[],_=0,x=[],g=n/2,u=0;v(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(m,3)),this.setAttribute("uv",new $t(d,2));function v(){let y=new V,M=new V,S=0,f=(e-t)/n;for(let b=0;b<=r;b++){let w=[],R=b/r,I=R*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,P=N*c+o,D=Math.sin(P),z=Math.cos(P);M.x=I*D,M.y=-R*n+g,M.z=I*z,p.push(M.x,M.y,M.z),y.set(D,f,z).normalize(),m.push(y.x,y.y,y.z),d.push(N,1-R),w.push(_++)}x.push(w)}for(let b=0;b<s;b++)for(let w=0;w<r;w++){let R=x[w][b],I=x[w+1][b],L=x[w+1][b+1],N=x[w][b+1];(t>0||w!==0)&&(h.push(R,I,N),S+=3),(e>0||w!==r-1)&&(h.push(I,L,N),S+=3)}l.addGroup(u,S,0),u+=S}function E(y){let M=_,S=new Dt,f=new V,b=0,w=y===!0?t:e,R=y===!0?1:-1;for(let L=1;L<=s;L++)p.push(0,g*R,0),m.push(0,R,0),d.push(.5,.5),_++;let I=_;for(let L=0;L<=s;L++){let P=L/s*c+o,D=Math.cos(P),z=Math.sin(P);f.x=w*z,f.y=g*R,f.z=w*D,p.push(f.x,f.y,f.z),m.push(0,R,0),S.x=D*.5+.5,S.y=z*.5*R+.5,d.push(S.x,S.y),_++}for(let L=0;L<s;L++){let N=M+L,P=I+L;y===!0?h.push(P,P+1,N):h.push(P+1,P,N),b+=3}l.addGroup(u,b,y===!0?1:2),u+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Es=class i extends Ve{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],m=n[s+1]-h,d=(a-h)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Dt:new V);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],a=[],o=new V,c=new le;for(let d=0;d<=t;d++){let _=d/t;s[d]=this.getTangentAt(_,new V)}r[0]=new V,a[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),m<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},cr=class extends An{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=c-this.aX,d=l-this.aY;c=m*h-d*p+this.aX,l=m*p+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ma=class extends cr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ql(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,p){let m=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+p)+(c-o)/p;m*=h,d*=h,s(a,o,m,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var sh=new V,rh=new V,hl=new ql,ul=new ql,dl=new ql,Ei=class extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(rh.subVectors(s[0],s[1]).add(s[0]),l=rh);let p=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(p),d),x=Math.pow(p.distanceToSquared(m),d),g=Math.pow(m.distanceToSquared(h),d);x<1e-4&&(x=1),_<1e-4&&(_=x),g<1e-4&&(g=x),hl.initNonuniformCatmullRom(l.x,p.x,m.x,h.x,_,x,g),ul.initNonuniformCatmullRom(l.y,p.y,m.y,h.y,_,x,g),dl.initNonuniformCatmullRom(l.z,p.z,m.z,h.z,_,x,g)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(l.x,p.x,m.x,h.x,this.tension),ul.initCatmullRom(l.y,p.y,m.y,h.y,this.tension),dl.initCatmullRom(l.z,p.z,m.z,h.z,this.tension));return n.set(hl.calc(c),ul.calc(c),dl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ah(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Id(i,t){let e=1-i;return e*e*t}function Ld(i,t){return 2*(1-i)*i*t}function Dd(i,t){return i*i*t}function qs(i,t,e,n){return Id(i,t)+Ld(i,e)+Dd(i,n)}function Nd(i,t){let e=1-i;return e*e*e*t}function Ud(i,t){let e=1-i;return 3*e*e*i*t}function Fd(i,t){return 3*(1-i)*i*i*t}function Od(i,t){return i*i*i*t}function Ys(i,t,e,n,s){return Nd(i,t)+Ud(i,e)+Fd(i,n)+Od(i,s)}var Sa=class extends An{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(t,s.x,r.x,a.x,o.x),Ys(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends An{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(t,s.x,r.x,a.x,o.x),Ys(t,s.y,r.y,a.y,o.y),Ys(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends An{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ji=class extends An{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends An{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qs(t,s.x,r.x,a.x),qs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hr=class extends An{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qs(t,s.x,r.x,a.x),qs(t,s.y,r.y,a.y),qs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(ah(o,c.x,l.x,h.x,p.x),ah(o,c.y,l.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},Bd=Object.freeze({__proto__:null,ArcCurve:Ma,CatmullRomCurve3:Ei,CubicBezierCurve:Sa,CubicBezierCurve3:ba,EllipseCurve:cr,LineCurve:Ea,LineCurve3:Ji,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:hr,SplineCurve:wa});var Wn=class i extends Ee{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,p=new V,m=new Dt,d=new V,_=new V,x=new V,g=0,u=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,d.x=u*1,d.y=-g,d.z=u*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,d.x=u*1,d.y=-g,d.z=u*0,_.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(_)}for(let v=0;v<=e;v++){let E=n+v*h*s,y=Math.sin(E),M=Math.cos(E);for(let S=0;S<=t.length-1;S++){p.x=t[S].x*y,p.y=t[S].y,p.z=t[S].x*M,a.push(p.x,p.y,p.z),m.x=v/e,m.y=S/(t.length-1),o.push(m.x,m.y);let f=c[3*S+0]*y,b=c[3*S+1],w=c[3*S+0]*M;l.push(f,b,w)}}for(let v=0;v<e;v++)for(let E=0;E<t.length-1;E++){let y=E+v*t.length,M=y,S=y+t.length,f=y+t.length+1,b=y+1;r.push(M,S,b),r.push(f,b,S)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var be=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,p=t/o,m=e/c,d=[],_=[],x=[],g=[];for(let u=0;u<h;u++){let v=u*m-a;for(let E=0;E<l;E++){let y=E*p-r;_.push(y,-v,0),x.push(0,0,1),g.push(E/o),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let v=0;v<o;v++){let E=v+l*u,y=v+l*(u+1),M=v+1+l*(u+1),S=v+1+l*u;d.push(E,y,S),d.push(y,M,S)}this.setIndex(d),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},$i=class i extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],p=t,m=(e-t)/s,d=new V,_=new Dt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let u=r+g/n*a;d.x=p*Math.cos(u),d.y=p*Math.sin(u),c.push(d.x,d.y,d.z),l.push(0,0,1),_.x=(d.x/e+1)/2,_.y=(d.y/e+1)/2,h.push(_.x,_.y)}p+=m}for(let x=0;x<s;x++){let g=x*(n+1);for(let u=0;u<n;u++){let v=u+g,E=v,y=v+n+1,M=v+n+2,S=v+1;o.push(E,y,S),o.push(y,M,S)}}this.setIndex(o),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ti=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],p=new V,m=new V,d=[],_=[],x=[],g=[];for(let u=0;u<=n;u++){let v=[],E=u/n,y=a+E*o,M=t*Math.cos(y),S=Math.sqrt(t*t-M*M),f=0;u===0&&a===0?f=.5/e:u===n&&c===Math.PI&&(f=-.5/e);for(let b=0;b<=e;b++){let w=b/e,R=s+w*r;p.x=-S*Math.cos(R),p.y=M,p.z=S*Math.sin(R),_.push(p.x,p.y,p.z),m.copy(p).normalize(),x.push(m.x,m.y,m.z),g.push(w+f,1-E),v.push(l++)}h.push(v)}for(let u=0;u<n;u++)for(let v=0;v<e;v++){let E=h[u][v+1],y=h[u][v],M=h[u+1][v],S=h[u+1][v+1];(u!==0||a>0)&&d.push(E,y,S),(u!==n-1||c<Math.PI)&&d.push(y,M,S)}this.setIndex(d),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mn=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],p=[],m=new V,d=new V,_=new V;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let u=0;u<=s;u++){let v=u/s*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),m.x=t*Math.cos(v),m.y=t*Math.sin(v),_.subVectors(d,m).normalize(),h.push(_.x,_.y,_.z),p.push(u/s),p.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let u=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,E=(s+1)*(x-1)+g,y=(s+1)*x+g;c.push(u,v,y),c.push(v,E,y)}this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var hi=class i extends Ee{constructor(t=new hr(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,c=new V,l=new Dt,h=new V,p=[],m=[],d=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(m,3)),this.setAttribute("uv",new $t(d,2));function x(){for(let E=0;E<e;E++)g(E);g(r===!1?e:0),v(),u()}function g(E){h=t.getPointAt(E/e,h);let y=a.normals[E],M=a.binormals[E];for(let S=0;S<=s;S++){let f=S/s*Math.PI*2,b=Math.sin(f),w=-Math.cos(f);c.x=w*y.x+b*M.x,c.y=w*y.y+b*M.y,c.z=w*y.z+b*M.z,c.normalize(),m.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,p.push(o.x,o.y,o.z)}}function u(){for(let E=1;E<=e;E++)for(let y=1;y<=s;y++){let M=(s+1)*(E-1)+(y-1),S=(s+1)*E+(y-1),f=(s+1)*E+y,b=(s+1)*(E-1)+y;_.push(M,S,b),_.push(S,f,b)}}function v(){for(let E=0;E<=e;E++)for(let y=0;y<=s;y++)l.x=E/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Bd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(oh(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(oh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=es(i[e]);for(let s in n)t[s]=n[s]}return t}function oh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var eu={clone:es,merge:an},kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kd,this.fragmentShader=Hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Aa=class extends Xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},We=class extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wr,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wi=class extends We{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ur=class extends li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wr,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Va,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ra=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ca=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pa=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gl:r=t,o=2*e-n;break;case _l:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gl:a=t,c=2*n-e;break;case _l:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,d=this._weightNext,_=(n-e)/(s-e),x=_*_,g=x*_,u=-m*g+2*m*x-m*_,v=(1+m)*g+(-1.5-2*m)*x+(-.5+m)*_+1,E=(-1-d)*g+(1.5+d)*x+.5*_,y=d*g-d*x;for(let M=0;M!==o;++M)r[M]=u*a[h+M]+v*a[l+M]+E*a[c+M]+y*a[p+M];return r}},Ia=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),p=1-h;for(let m=0;m!==o;++m)r[m]=a[l+m]*p+a[c+m]*h;return r}},La=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Da=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let _=(n-e)/(s-e),x=1-_;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*_;return r}let m=o*2,d=t-1;for(let _=0;_!==o;++_){let x=a[l+_],g=a[c+_],u=d*m+_*2,v=p[u],E=p[u+1],y=t*m+_*2,M=h[y],S=h[y+1],f=Vd(n,e,v,M,s);r[_]=nu(f,x,E,S,g)}return r}};function nu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Gd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Vd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=nu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Gd(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fs(e,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fs(t.times,Array),values:fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),na(t.settings)&&(n.settings={inTangents:fs(t.settings.inTangents,Array),outTangents:fs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Da(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zs:e=this.InterpolantFactoryMethodDiscrete;break;case ma:e=this.InterpolantFactoryMethodLinear;break;case ra:e=this.InterpolantFactoryMethodSmooth;break;case pl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return ra;case this.InterpolantFactoryMethodBezier:return pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;na(this.settings)&&(lh(this.settings.inTangents,t),lh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;na(this.settings)&&(ch(this.settings.inTangents,t),ch(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Jt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Jt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ld(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Jt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ra,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let p=o*n,m=p-n,d=p+n;for(let _=0;_!==n;++_){let x=e[p+_];if(x!==e[m+_]||x!==e[d+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let p=o*n,m=a*n;for(let d=0;d!==n;++d)e[m+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ch(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=ma;var Ri=class extends En{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Zs;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="color";var Ua=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Ua.prototype.ValueTypeName="number";var Fa=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ge.slerpFlat(r,0,a,l-o,a,l,c);return r}},dr=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends En{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Zs;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Oa.prototype.ValueTypeName="vector";var Ba=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,m=l.length;p<m;p+=2){let d=l[p],_=l[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},iu=new Ba,za=class{constructor(t){this.manager=t!==void 0?t:iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},pr=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fl=new le,hh=new V,uh=new V,ka=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hh.setFromMatrixPosition(t.matrixWorld),e.position.copy(hh),uh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(fl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ia=new V,sa=new Ge,kn=new V,mr=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ia,sa,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ia,sa,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vi=new V,dh=new Dt,fh=new Dt,Ke=class extends mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,dh,fh),e.subVectors(fh,dh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gr=class extends mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xl=class extends ka{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new xl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ps=-90,ms=1,ws=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(ps,ms,t,e);s.layers=this.layers,this.add(s);let r=new Ke(ps,ms,t,e);r.layers=this.layers,this.add(r);let a=new Ke(ps,ms,t,e);a.layers=this.layers,this.add(a);let o=new Ke(ps,ms,t,e);o.layers=this.layers,this.add(o);let c=new Ke(ps,ms,t,e);c.layers=this.layers,this.add(c);let l=new Ke(ps,ms,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,m,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ha=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zl="\\[\\]\\.:\\/",Wd=new RegExp("["+Zl+"]","g"),Jl="[^"+Zl+"]",Xd="[^"+Zl.replace("\\.","")+"]",qd=/((?:WC+[\/:])*)/.source.replace("WC",Jl),Yd=/(WCOD+)?/.source.replace("WCOD",Xd),Zd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl),Jd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl),$d=new RegExp("^"+qd+Yd+Zd+Jd+"$"),Kd=["material","materials","bones","map"],yl=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wd,"")}static parseTrackName(t){let e=$d.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=yl;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qg=new Float32Array(1);var ph=new le,_r=class{constructor(t,e,n=0,s=1/0){this.ray=new nr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ph.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ph),this}intersectObject(t,e=!0,n=[]){return vl(t,this,n,e),n.sort(mh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)vl(t[s],this,n,e);return n.sort(mh),n}};function mh(i,t){return i.distance-t.distance}function vl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)vl(r[a],t,e,!0)}}var ec=class ec{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ec.prototype.isMatrix2=!0;var Ml=ec;function $l(i,t,e,n){let s=jd(n);switch(e){case Bl:return i*t;case $a:return i*t/s.components*s.byteLength;case Ka:return i*t/s.components*s.byteLength;case Li:return i*t*2/s.components*s.byteLength;case ja:return i*t*2/s.components*s.byteLength;case zl:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case Qa:return i*t*4/s.components*s.byteLength;case vr:case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:case io:return Math.max(i,16)*Math.max(t,8)/4;case to:case no:return Math.max(i,8)*Math.max(t,8)/2;case so:case ro:case oo:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case Er:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case To:case wo:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ro:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Tr:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jd(i){switch(i){case vn:case Nl:return{byteLength:1,components:1};case Is:case Ul:case On:return{byteLength:2,components:1};case Za:case Ja:return{byteLength:2,components:4};case Fn:case Ya:case Cn:return{byteLength:4,components:1};case Fl:case Ol:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Tu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tf(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,p=l.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,c,l){let h=c.array,p=c.updateRanges;if(i.bindBuffer(l,o),p.length===0)i.bufferSubData(l,0,h);else{p.sort((d,_)=>d.start-_.start);let m=0;for(let d=1;d<p.length;d++){let _=p[m],x=p[d];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++m,p[m]=x)}p.length=m+1;for(let d=0,_=p.length;d<_;d++){let x=p[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nf=`#ifdef USE_ALPHAHASH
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
#endif`,sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lf=`#ifdef USE_AOMAP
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
#endif`,cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hf=`#ifdef USE_BATCHING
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
#endif`,uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mf=`#ifdef USE_IRIDESCENCE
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
#endif`,gf=`#ifdef USE_BUMPMAP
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
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tf=`#define PI 3.141592653589793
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
} // validated`,wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,If="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Df=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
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
}`,Vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jf=`PhysicalMaterial material;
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
#endif`,Qf=`uniform sampler2D dfgLUT;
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
}`,tp=`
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ip=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,up=`#if defined( USE_POINTS_UV )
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
#endif`,dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mp=`#if defined( USE_MORPHCOLORS )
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
#endif`,gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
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
#endif`,xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kp=`float getShadowMask() {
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
}`,Hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nm=`uniform sampler2D t2D;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform float backgroundBlurriness;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`#include <common>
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
}`,lm=`#if DEPTH_PACKING == 3200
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
}`,cm=`#define DISTANCE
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
}`,hm=`#define DISTANCE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`uniform float scale;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 diffuse;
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
}`,_m=`#define LAMBERT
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
}`,xm=`#define LAMBERT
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
}`,ym=`#define MATCAP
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
}`,vm=`#define MATCAP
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
}`,Mm=`#define NORMAL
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
}`,Sm=`#define NORMAL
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
}`,bm=`#define PHONG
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
}`,Em=`#define PHONG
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
}`,Tm=`#define STANDARD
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
}`,wm=`#define STANDARD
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
}`,Am=`#define TOON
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
}`,Rm=`#define TOON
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
}`,Cm=`uniform float size;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Lm=`uniform vec3 color;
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
}`,Dm=`uniform float rotation;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:ef,alphahash_pars_fragment:nf,alphamap_fragment:sf,alphamap_pars_fragment:rf,alphatest_fragment:af,alphatest_pars_fragment:of,aomap_fragment:lf,aomap_pars_fragment:cf,batching_pars_vertex:hf,batching_vertex:uf,begin_vertex:df,beginnormal_vertex:ff,bsdfs:pf,iridescence_fragment:mf,bumpmap_pars_fragment:gf,clipping_planes_fragment:_f,clipping_planes_pars_fragment:xf,clipping_planes_pars_vertex:yf,clipping_planes_vertex:vf,color_fragment:Mf,color_pars_fragment:Sf,color_pars_vertex:bf,color_vertex:Ef,common:Tf,defaultnormal_vertex:wf,displacementmap_pars_vertex:Af,displacementmap_vertex:Rf,emissivemap_fragment:Cf,emissivemap_pars_fragment:Pf,colorspace_fragment:If,colorspace_pars_fragment:Lf,envmap_fragment:Df,envmap_common_pars_fragment:Nf,envmap_pars_fragment:Uf,envmap_pars_vertex:Ff,envmap_physical_pars_fragment:Yf,envmap_vertex:Of,fog_vertex:Bf,fog_pars_vertex:zf,fog_fragment:kf,fog_pars_fragment:Hf,gradientmap_pars_fragment:Gf,lightmap_pars_fragment:Vf,lights_lambert_fragment:Wf,lights_lambert_pars_fragment:Xf,lights_pars_begin:qf,lights_toon_fragment:Zf,lights_toon_pars_fragment:Jf,lights_phong_fragment:$f,lights_phong_pars_fragment:Kf,lights_physical_fragment:jf,lights_physical_pars_fragment:Qf,lights_fragment_begin:tp,lights_fragment_maps:ep,lights_fragment_end:np,lightprobes_pars_fragment:ip,logdepthbuf_fragment:sp,logdepthbuf_pars_fragment:rp,logdepthbuf_pars_vertex:ap,logdepthbuf_vertex:op,map_fragment:lp,map_pars_fragment:cp,map_particle_fragment:hp,map_particle_pars_fragment:up,metalnessmap_fragment:dp,metalnessmap_pars_fragment:fp,morphinstance_vertex:pp,morphcolor_vertex:mp,morphnormal_vertex:gp,morphtarget_pars_vertex:_p,morphtarget_vertex:xp,normal_fragment_begin:yp,normal_fragment_maps:vp,normal_pars_fragment:Mp,normal_pars_vertex:Sp,normal_vertex:bp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:wp,clearcoat_pars_fragment:Ap,iridescence_pars_fragment:Rp,opaque_fragment:Cp,packing:Pp,premultiplied_alpha_fragment:Ip,project_vertex:Lp,dithering_fragment:Dp,dithering_pars_fragment:Np,roughnessmap_fragment:Up,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:Op,shadowmap_pars_vertex:Bp,shadowmap_vertex:zp,shadowmask_pars_fragment:kp,skinbase_vertex:Hp,skinning_pars_vertex:Gp,skinning_vertex:Vp,skinnormal_vertex:Wp,specularmap_fragment:Xp,specularmap_pars_fragment:qp,tonemapping_fragment:Yp,tonemapping_pars_fragment:Zp,transmission_fragment:Jp,transmission_pars_fragment:$p,uv_pars_fragment:Kp,uv_pars_vertex:jp,uv_vertex:Qp,worldpos_vertex:tm,background_vert:em,background_frag:nm,backgroundCube_vert:im,backgroundCube_frag:sm,cube_vert:rm,cube_frag:am,depth_vert:om,depth_frag:lm,distance_vert:cm,distance_frag:hm,equirect_vert:um,equirect_frag:dm,linedashed_vert:fm,linedashed_frag:pm,meshbasic_vert:mm,meshbasic_frag:gm,meshlambert_vert:_m,meshlambert_frag:xm,meshmatcap_vert:ym,meshmatcap_frag:vm,meshnormal_vert:Mm,meshnormal_frag:Sm,meshphong_vert:bm,meshphong_frag:Em,meshphysical_vert:Tm,meshphysical_frag:wm,meshtoon_vert:Am,meshtoon_frag:Rm,points_vert:Cm,points_frag:Pm,shadow_vert:Im,shadow_frag:Lm,sprite_vert:Dm,sprite_frag:Nm},Pt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Yn={basic:{uniforms:an([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:an([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:an([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:an([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:an([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:an([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:an([Pt.points,Pt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:an([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:an([Pt.common,Pt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:an([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:an([Pt.sprite,Pt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:an([Pt.common,Pt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:an([Pt.lights,Pt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Yn.physical={uniforms:an([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Io={r:0,b:0,g:0},Um=new le,wu=new Kt;wu.set(-1,0,0,0,1,0,0,0,1);function Fm(i,t,e,n,s,r){let a=new Yt(0),o=s===!0?0:1,c,l,h=null,p=0,m=null;function d(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let y=v.backgroundBlurriness>0;E=t.get(E,y)}return E}function _(v){let E=!1,y=d(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,E){let y=d(E);y&&y.isCubeTexture?(l===void 0&&(l=new ce(new He(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:es(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,S,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Um.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wu),l.material.toneMapped=de.getTransfer(y.colorSpace)!==Me,(h!==y||p!==y.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,p=y.version,m=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ce(new be(2,2),new Xn({name:"BackgroundMaterial",uniforms:es(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=de.getTransfer(y.colorSpace)!==Me,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||p!==y.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,p=y.version,m=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,E){v.getRGB(Io,Yl(i)),e.buffers.color.setClear(Io.r,Io.g,Io.b,E,r)}function u(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:_,addToRenderList:x,dispose:u}}function Om(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(I,L,N,P,D){let z=!1,G=p(I,P,N,L);r!==G&&(r=G,l(r.object)),z=d(I,P,N,D),z&&_(I,P,N,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(I,L,N,P),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function p(I,L,N,P){let D=P.wireframe===!0,z=n[L.id];z===void 0&&(z={},n[L.id]=z);let G=I.isInstancedMesh===!0?I.id:0,$=z[G];$===void 0&&($={},z[G]=$);let W=$[N.id];W===void 0&&(W={},$[N.id]=W);let nt=W[D];return nt===void 0&&(nt=m(c()),W[D]=nt),nt}function m(I){let L=[],N=[],P=[];for(let D=0;D<e;D++)L[D]=0,N[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:P,object:I,attributes:{},index:null}}function d(I,L,N,P){let D=r.attributes,z=L.attributes,G=0,$=N.getAttributes();for(let W in $)if($[W].location>=0){let rt=D[W],_t=z[W];if(_t===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(_t=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(_t=I.instanceColor)),rt===void 0||rt.attribute!==_t||_t&&rt.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function _(I,L,N,P){let D={},z=L.attributes,G=0,$=N.getAttributes();for(let W in $)if($[W].location>=0){let rt=z[W];rt===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(rt=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(rt=I.instanceColor));let _t={};_t.attribute=rt,rt&&rt.data&&(_t.data=rt.data),D[W]=_t,G++}r.attributes=D,r.attributesNum=G,r.index=P}function x(){let I=r.newAttributes;for(let L=0,N=I.length;L<N;L++)I[L]=0}function g(I){u(I,0)}function u(I,L){let N=r.newAttributes,P=r.enabledAttributes,D=r.attributeDivisors;N[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),D[I]!==L&&(i.vertexAttribDivisor(I,L),D[I]=L)}function v(){let I=r.newAttributes,L=r.enabledAttributes;for(let N=0,P=L.length;N<P;N++)L[N]!==I[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function E(I,L,N,P,D,z,G){G===!0?i.vertexAttribIPointer(I,L,N,D,z):i.vertexAttribPointer(I,L,N,P,D,z)}function y(I,L,N,P){x();let D=P.attributes,z=N.getAttributes(),G=L.defaultAttributeValues;for(let $ in z){let W=z[$];if(W.location>=0){let nt=D[$];if(nt===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor)),nt!==void 0){let rt=nt.normalized,_t=nt.itemSize,yt=t.get(nt);if(yt===void 0)continue;let et=yt.buffer,bt=yt.type,Lt=yt.bytesPerElement,kt=bt===i.INT||bt===i.UNSIGNED_INT||nt.gpuType===Ya;if(nt.isInterleavedBufferAttribute){let wt=nt.data,Gt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,oe=nt.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Wt=0;Wt<W.locationSize;Wt++)u(W.location+Wt,wt.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Wt=0;Wt<W.locationSize;Wt++)g(W.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Wt=0;Wt<W.locationSize;Wt++)E(W.location+Wt,_t/W.locationSize,bt,rt,Gt*Lt,(oe+_t/W.locationSize*Wt)*Lt,kt)}else{if(nt.isInstancedBufferAttribute){for(let wt=0;wt<W.locationSize;wt++)u(W.location+wt,nt.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let wt=0;wt<W.locationSize;wt++)g(W.location+wt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let wt=0;wt<W.locationSize;wt++)E(W.location+wt,_t/W.locationSize,bt,rt,_t*Lt,_t/W.locationSize*wt*Lt,kt)}}else if(G!==void 0){let rt=G[$];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(W.location,rt);break;case 3:i.vertexAttrib3fv(W.location,rt);break;case 4:i.vertexAttrib4fv(W.location,rt);break;default:i.vertexAttrib1fv(W.location,rt)}}}}v()}function M(){w();for(let I in n){let L=n[I];for(let N in L){let P=L[N];for(let D in P){let z=P[D];for(let G in z)h(z[G].object),delete z[G];delete P[D]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let N in L){let P=L[N];for(let D in P){let z=P[D];for(let G in z)h(z[G].object),delete z[G];delete P[D]}}delete n[I.id]}function f(I){for(let L in n){let N=n[L];for(let P in N){let D=N[P];if(D[I.id]===void 0)continue;let z=D[I.id];for(let G in z)h(z[G].object),delete z[G];delete D[I.id]}}}function b(I){for(let L in n){let N=n[L],P=I.isInstancedMesh===!0?I.id:0,D=N[P];if(D!==void 0){for(let z in D){let G=D[z];for(let $ in G)h(G[$].object),delete G[$];delete D[z]}delete N[P],Object.keys(N).length===0&&delete n[L]}}}function w(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:f,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Bm(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let m=0;for(let d=0;d<h;d++)m+=l[d];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Bn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let b=f===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==vn&&f!==Cn&&!b&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(qt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:M,samples:S}}function km(i){let t=this,e=null,n=0,s=!1,r=!1,a=new bn,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let d=p.length!==0||m||n!==0||s;return s=m,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){e=h(p,m,0)},this.setState=function(p,m,d){let _=p.clippingPlanes,x=p.clipIntersection,g=p.clipShadows,u=i.get(p);if(!s||_===null||_.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,E=v*4,y=u.clippingState||null;c.value=y,y=h(_,m,E,d);for(let M=0;M!==E;++M)y[M]=e[M];u.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,m,d,_){let x=p!==null?p.length:0,g=null;if(x!==0){if(g=c.value,_!==!0||g===null){let u=d+x*4,v=m.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<u)&&(g=new Float32Array(u));for(let E=0,y=d;E!==x;++E,y+=4)a.copy(p[E]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Pr=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Ki});r.uniforms.tEquirect.value=e;let a=new ce(s,r),o=e.minFilter;return e.minFilter===ui&&(e.minFilter=dn),new ws(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},su=256,Hm=3,Gm=20,Au=256,Ru=16,Vm=3,Wm=new V,Xm=new Yt,Ds=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ws(1,10,null),this._boxMesh=new ce(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Wm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,m=c.autoClearColor,d=c.autoClearDepth,_=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Xm));let g=new ws(n,s,h);return g.position.copy(o),g.update(c,t),c.autoClear=p,c.autoClearColor=m,c.autoClearDepth=d,c.autoClearStencil=_,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(su,Qh(t))}_fromTexture(t,e){t.mapping===Qi||t.mapping===Ps?this._setSize(t.image.length===0?su:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ru(t,!1,!1),n=Math.log2(t)-Hm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ru(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Qi||t.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=au()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qm(),this._integrationMaterial=Ym());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ru);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Vm)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Au*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function ru(i,t,e){return new Pr(i,{minFilter:ui,generateMipmaps:t,type:On,colorSpace:Js,depthBuffer:e})}function Ir(i,t,e){return new Xn({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:gn,blending:Ki,depthTest:!1,depthWrite:!1})}function qm(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Au}u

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
	`)}function Ym(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ru}},`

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
	`)}function Zm(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gm}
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
	`)}function au(){return Ir("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ou(){return Ir("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,d=!1){return m==null?null:d?a(m):r(m)}function r(m){if(m&&m.isTexture){let d=m.mapping;if(d===Wa||d===Xa)if(t.has(m)){let _=t.get(m).texture;return o(_,m.mapping)}else{let _=m.image;if(_&&_.height>0){let x=new Pr(_.height);return x.fromEquirectangularTexture(i,m),t.set(m,x),m.addEventListener("dispose",l),o(x.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let d=m.mapping,_=d===Wa||d===Xa,x=d===Qi||d===Ps;if(_||x){let g=e.get(m),u=g!==void 0?g.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==u)return n===null&&(n=new Ds(i)),g=_?n.fromEquirectangular(m,g):n.fromCubemap(m,g),g.texture.pmremVersion=m.pmremVersion,e.set(m,g),g.texture;if(g!==void 0)return g.texture;{let v=m.image;return _&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new Ds(i)),g=_?n.fromEquirectangular(m):n.fromCubemap(m),g.texture.pmremVersion=m.pmremVersion,e.set(m,g),m.addEventListener("dispose",h),g.texture):null}}}return m}function o(m,d){return d===Wa?m.mapping=Qi:d===Xa&&(m.mapping=Ps),m}function c(m){let d=0,_=6;for(let x=0;x<_;x++)m[x]!==void 0&&d++;return d===_}function l(m){let d=m.target;d.removeEventListener("dispose",l);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function h(m){let d=m.target;d.removeEventListener("dispose",h);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function $m(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qi("WebGLRenderer: "+n+" extension not supported."),s}}}function Km(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let x=r.get(_);x&&(t.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(_){let x=_.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function p(_){let x=_.index,g=_.attributes.position,u=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,E=g.count>=65535?er:tr,y=new E(Math.ceil(v/3)*6,1),M=y.array;if(x!==null){let f=x.array;u=x.version;for(let b=0,w=0;b<v;b+=3){let R=f[b+0],I=f[b+1],L=f[b+2];M[w++]=R,M[w++]=I,M[w++]=I,M[w++]=L,M[w++]=L,M[w++]=R}}else{u=g.version;for(let f=0,b=0;f<v;f+=3){let w=f+0,R=f+1,I=f+2;M[b++]=w,M[b++]=R,M[b++]=R,M[b++]=I,M[b++]=I,M[b++]=w}}y.version=u;let S=r.get(_);S&&t.remove(S),r.set(_,y)}function m(_){let x=r.get(_);if(x){let g=_.index;g!==null&&x.version<g.version&&p(_)}else p(_);return r.get(_)}function d(){for(let _ in s){let x=s[_].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:m,dispose:d}}function jm(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,m){i.drawElements(n,m,r,p*a),e.update(m,n,1)}function l(p,m,d){d!==0&&(i.drawElementsInstanced(n,m,r,p*a,d),e.update(m,n,d))}function h(p,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,d);let x=0;for(let g=0;g<d;g++)x+=m[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Qm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t0(i,t,e){let n=new WeakMap,s=new Le;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,m=n.get(o);if(m===void 0||m.count!==p){let w=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",w)};m!==void 0&&m.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;d===!0&&(E=1),_===!0&&(E=2),x===!0&&(E=3);let y=o.attributes.position.count*E,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*M*4*p),f=new js(S,y,M,p);f.type=Cn,f.needsUpdate=!0;let b=E*4;for(let R=0;R<p;R++){let I=g[R],L=u[R],N=v[R],P=y*M*4*R;for(let D=0;D<I.count;D++){let z=D*b;d===!0&&(s.fromBufferAttribute(I,D),S[P+z+0]=s.x,S[P+z+1]=s.y,S[P+z+2]=s.z,S[P+z+3]=0),_===!0&&(s.fromBufferAttribute(L,D),S[P+z+4]=s.x,S[P+z+5]=s.y,S[P+z+6]=s.z,S[P+z+7]=0),x===!0&&(s.fromBufferAttribute(N,D),S[P+z+8]=s.x,S[P+z+9]=s.y,S[P+z+10]=s.z,S[P+z+11]=N.itemSize===4?s.w:1)}}m={count:p,texture:f,size:new Dt(y,M)},n.set(o,m),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let _=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function e0(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,p=l.geometry,m=t.get(l,p);if(r.get(m)!==h&&(t.update(m),r.set(m,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return m}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var n0={[Al]:"LINEAR_TONE_MAPPING",[Rl]:"REINHARD_TONE_MAPPING",[Cl]:"CINEON_TONE_MAPPING",[Pl]:"ACES_FILMIC_TONE_MAPPING",[Ll]:"AGX_TONE_MAPPING",[Cs]:"NEUTRAL_TONE_MAPPING",[Il]:"CUSTOM_TONE_MAPPING"};function i0(i,t,e,n,s,r){let a=new pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ee;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let p=new Aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ce(h,p),d=new gr(-1,1,1,-1,0,1),_=null,x=null,g=!1,u,v=null,E=[],y=!1;this.setSize=function(M,S){a.setSize(M,S),o!==null&&o.setSize(M,S),c!==null&&c.setSize(M,S);for(let f=0;f<E.length;f++){let b=E[f];b.setSize&&b.setSize(M,S)}},this.setEffects=function(M){E=M,y=E.length>0&&E[0].isRenderPass===!0;let S=a.width,f=a.height;E.length>0&&o===null&&(o=new pn(S,f,{type:On,depthBuffer:!1,stencilBuffer:!1}),c=new pn(S,f,{type:On,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(w=>w.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new ci(S,f),r===!0&&(l.format=di,l.type=ts)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let w=0;w<E.length;w++){let R=E[w];R.setSize&&R.setSize(S,f),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(M,S){if(g||M.toneMapping===Rn&&E.length===0)return!1;if(v=S,S!==null){let f=S.width,b=S.height;(a.width!==f||a.height!==b)&&this.setSize(f,b)}return y===!1&&M.setRenderTarget(a),u=M.toneMapping,M.toneMapping=Rn,!0},this.hasRenderPass=function(){return y},this.end=function(M,S){M.toneMapping=u,g=!0;let f=a,b=o;for(let w=0;w<E.length;w++){let R=E[w];R.enabled!==!1&&(R.render(M,b,f,S),R.needsSwap!==!1&&(f=b,b=b===o?c:o))}if(_!==M.outputColorSpace||x!==M.toneMapping){_=M.outputColorSpace,x=M.toneMapping,p.defines={},de.getTransfer(_)===Me&&(p.defines.SRGB_TRANSFER="");let w=n0[x];w&&(p.defines[w]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=f.texture,M.setRenderTarget(v),M.render(m,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var Cu=new fn,Pu=new ci(1,1),Iu=new or(1),Lu=new js,Du=new ya,Nu=new ar,lu=[],cu=[],hu=new Float32Array(16),uu=new Float32Array(9),du=new Float32Array(4);function Ns(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lu[s];if(r===void 0&&(r=new Float32Array(s),lu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function No(i,t){let e=cu[t];e===void 0&&(e=new Int32Array(t),cu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function a0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function l0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;du.set(n),i.uniformMatrix2fv(this.addr,!1,du),qe(e,n)}}function c0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;uu.set(n),i.uniformMatrix3fv(this.addr,!1,uu),qe(e,n)}}function h0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;hu.set(n),i.uniformMatrix4fv(this.addr,!1,hu),qe(e,n)}}function u0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function p0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function m0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function Uo(i){return i.version===0&&(i.compareFunction=Gl,i.needsUpdate=!0),i}function y0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Uo(Pu):r=Cu,e.setTexture2D(t||r,s)}function v0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Du,s)}function M0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Uo(Iu):r=Nu,e.setTextureCube(t||r,s)}function S0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lu,s)}function b0(i){switch(i){case 5126:return s0;case 35664:return r0;case 35665:return a0;case 35666:return o0;case 35674:return l0;case 35675:return c0;case 35676:return h0;case 5124:case 35670:return u0;case 35667:case 35671:return d0;case 35668:case 35672:return f0;case 35669:case 35673:return p0;case 5125:return m0;case 36294:return g0;case 36295:return _0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return M0;case 36289:case 36303:case 36311:case 36292:return S0}}function E0(i,t){i.uniform1fv(this.addr,t)}function T0(i,t){let e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function w0(i,t){let e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function A0(i,t){let e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function R0(i,t){let e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function C0(i,t){let e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function P0(i,t){let e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function I0(i,t){i.uniform1iv(this.addr,t)}function L0(i,t){i.uniform2iv(this.addr,t)}function D0(i,t){i.uniform3iv(this.addr,t)}function N0(i,t){i.uniform4iv(this.addr,t)}function U0(i,t){i.uniform1uiv(this.addr,t)}function F0(i,t){i.uniform2uiv(this.addr,t)}function O0(i,t){i.uniform3uiv(this.addr,t)}function B0(i,t){i.uniform4uiv(this.addr,t)}function z0(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Uo(Pu):a=Cu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function k0(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Du,r[a])}function H0(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Uo(Iu):a=Nu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function G0(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Lu,r[a])}function V0(i){switch(i){case 5126:return E0;case 35664:return T0;case 35665:return w0;case 35666:return A0;case 35674:return R0;case 35675:return C0;case 35676:return P0;case 5124:case 35670:return I0;case 35667:case 35671:return L0;case 35668:case 35672:return D0;case 35669:case 35673:return N0;case 5125:return U0;case 36294:return F0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return z0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return G0}}var sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b0(e.type)}},rc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V0(e.type)}},ac=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},nc=/(\w+)(\])?(\[|\.)?/g;function fu(i,t){i.seq.push(t),i.map[t.id]=t}function W0(i,t,e){let n=i.name,s=n.length;for(nc.lastIndex=0;;){let r=nc.exec(n),a=nc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){fu(e,l===void 0?new sc(o,i,t):new rc(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new ac(o),fu(e,p)),e=p}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);W0(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function pu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var X0=37297,q0=0;function Y0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var mu=new Kt;function Z0(i){de._getMatrix(mu,de.workingColorSpace,i);let t=`mat3( ${mu.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case $s:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Y0(i.getShaderSource(t),o)}else return r}function J0(i,t){let e=Z0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $0={[Al]:"Linear",[Rl]:"Reinhard",[Cl]:"Cineon",[Pl]:"ACESFilmic",[Ll]:"AgX",[Cs]:"Neutral",[Il]:"Custom"};function K0(i,t){let e=$0[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lo=new V;function j0(){de.getLuminanceCoefficients(Lo);let i=Lo.x.toFixed(4),t=Lo.y.toFixed(4),e=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function tg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function eg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Cr(i){return i!==""}function _u(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(ng,ig)}function ig(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return oc(e)}var sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(i){return i.replace(sg,rg)}function rg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ag={[Pi]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function og(i){return ag[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lg={[Ps]:"ENVMAP_MODE_REFRACTION"};function cg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hg={[Va]:"ENVMAP_BLENDING_MULTIPLY",[Oh]:"ENVMAP_BLENDING_MIX",[Bh]:"ENVMAP_BLENDING_ADD"};function ug(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hg[i.combine]||"ENVMAP_BLENDING_NONE"}function dg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=og(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cg(e),p=ug(e),m=Q0(e),d=tg(r),_=s.createProgram(),x,g,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Cr).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Cr).join(`
`),g.length>0&&(g+=`
`)):(x=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),g=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?se.tonemapping_pars_fragment:"",e.toneMapping!==Rn?K0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,J0("linearToOutputTexel",e.outputColorSpace),j0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),a=oc(a),a=_u(a,e),a=xu(a,e),o=oc(o),o=_u(o,e),o=xu(o,e),a=yu(a),o=yu(o),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=u+x+a,E=u+g+o,y=pu(s,s.VERTEX_SHADER,v),M=pu(s,s.FRAGMENT_SHADER,E);s.attachShader(_,y),s.attachShader(_,M),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(M)||"",P=I.trim(),D=L.trim(),z=N.trim(),G=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,y,M);else{let W=gu(s,y,"vertex"),nt=gu(s,M,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+W+`
`+nt)}else P!==""?qt("WebGLProgram: Program Info Log:",P):(D===""||z==="")&&($=!1);$&&(R.diagnostics={runnable:G,programLog:P,vertexShader:{log:D,prefix:x},fragmentShader:{log:z,prefix:g}})}s.deleteShader(y),s.deleteShader(M),f=new Ls(s,_),b=eg(s,_)}let f;this.getUniforms=function(){return f===void 0&&S(this),f};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,X0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=M,this}var fg=0,lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cc(t),e.set(t,n)),n}},cc=class{constructor(t){this.id=fg++,this.code=t,this.usedTimes=0}};function pg(i){return i===Li||i===Er||i===Tr}function mg(i,t,e,n,s,r){let a=new Ms,o=new lc,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(f){return c.add(f),f===0?"uv":`uv${f}`}function _(f,b,w,R,I,L){let N=R.fog,P=I.geometry,D=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,z=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,G=t.get(f.envMap||D,z),$=m[f.type],W=n.precision;f.precision!==null&&(W=n.getMaxPrecision(f.precision),W!==f.precision&&qt("WebGLProgram.getParameters:",f.precision,"not supported, using",W,"instead."));let nt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,rt=nt!==void 0?nt.length:0,_t=0;P.morphAttributes.position!==void 0&&(_t=1),P.morphAttributes.normal!==void 0&&(_t=2),P.morphAttributes.color!==void 0&&(_t=3);let yt,et,bt,Lt;if($){let Ct=Yn[$];yt=Ct.vertexShader,et=Ct.fragmentShader}else{yt=f.vertexShader,et=f.fragmentShader;let Ct=o.getVertexShaderStage(f),pe=o.getFragmentShaderStage(f);o.update(f,Ct,pe),bt=Ct.id,Lt=pe.id}let kt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Gt=I.isInstancedMesh===!0,oe=I.isBatchedMesh===!0,Wt=!!f.map,me=!!f.matcap,fe=!!G,ie=fe&&G.isPMREMTexture===!0,H=!!f.aoMap,k=!!f.lightMap,J=!!f.bumpMap&&f.wireframe===!1,ut=!!f.normalMap,ct=!!f.displacementMap,Et=!!f.emissiveMap,Ft=!!f.metalnessMap,Xt=!!f.roughnessMap,mt=f.anisotropy>0,F=f.clearcoat>0,ge=f.diffuseRoughness>0,Zt=f.dispersion>0,O=f.retroreflectivity>0,q=f.iridescence>0,dt=f.sheen>0,st=f.transmission>0,Mt=mt&&!!f.anisotropyMap,C=F&&!!f.clearcoatMap,T=F&&!!f.clearcoatNormalMap,X=F&&!!f.clearcoatRoughnessMap,ht=ge&&!!f.diffuseRoughnessMap,at=q&&!!f.iridescenceMap,xt=q&&!!f.iridescenceThicknessMap,vt=dt&&!!f.sheenColorMap,it=dt&&!!f.sheenRoughnessMap,ot=!!f.specularMap,St=!!f.specularColorMap,U=!!f.specularIntensityMap,K=st&&!!f.transmissionMap,j=st&&!!f.thicknessMap,tt=!!f.gradientMap,ft=!!f.alphaMap,pt=f.alphaTest>0,Ut=!!f.alphaHash,te=!!f.extensions,gt=Rn;f.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(gt=i.toneMapping);let Vt=ie?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ee={shaderID:$,shaderType:f.type,shaderName:f.name,vertexShader:yt,fragmentShader:et,defines:f.defines,customVertexShaderID:bt,customFragmentShaderID:Lt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:W,batching:oe,batchingColor:oe&&I._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&I.instanceColor!==null,instancingMorph:Gt&&I.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Wt,matcap:me,envMap:fe,envMapMode:fe&&G.mapping,envMapPMREM:ie,envMapMaxLod:ie?Vt.length-1:null,envMapSize:ie?Vt[0].width:null,aoMap:H,lightMap:k,bumpMap:J,normalMap:ut,displacementMap:ct,emissiveMap:Et,normalMapObjectSpace:ut&&f.normalMapType===Hh,normalMapTangentSpace:ut&&f.normalMapType===wr,packedNormalMap:ut&&f.normalMapType===wr&&pg(f.normalMap.format),metalnessMap:Ft,roughnessMap:Xt,anisotropy:mt,anisotropyMap:Mt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:ge,diffuseRoughnessMap:ht,dispersion:Zt,retroreflection:O,iridescence:q,iridescenceMap:at,iridescenceThicknessMap:xt,sheen:dt,sheenColorMap:vt,sheenRoughnessMap:it,specularMap:ot,specularColorMap:St,specularIntensityMap:U,transmission:st,transmissionMap:K,thicknessMap:j,gradientMap:tt,opaque:f.transparent===!1&&f.blending===Rs&&f.alphaToCoverage===!1,alphaMap:ft,alphaTest:pt,alphaHash:Ut,combine:f.combine,mapUv:Wt&&d(f.map.channel),aoMapUv:H&&d(f.aoMap.channel),lightMapUv:k&&d(f.lightMap.channel),bumpMapUv:J&&d(f.bumpMap.channel),normalMapUv:ut&&d(f.normalMap.channel),displacementMapUv:ct&&d(f.displacementMap.channel),emissiveMapUv:Et&&d(f.emissiveMap.channel),metalnessMapUv:Ft&&d(f.metalnessMap.channel),roughnessMapUv:Xt&&d(f.roughnessMap.channel),anisotropyMapUv:Mt&&d(f.anisotropyMap.channel),clearcoatMapUv:C&&d(f.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(f.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(f.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(f.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&d(f.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(f.sheenRoughnessMap.channel),specularMapUv:ot&&d(f.specularMap.channel),specularColorMapUv:St&&d(f.specularColorMap.channel),specularIntensityMapUv:U&&d(f.specularIntensityMap.channel),transmissionMapUv:K&&d(f.transmissionMap.channel),thicknessMapUv:j&&d(f.thicknessMap.channel),alphaMapUv:ft&&d(f.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ut||mt),vertexNormals:!!P.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Wt||ft),fog:!!N,useFog:f.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||P.attributes.normal===void 0&&ut===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:wt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:_t,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:L.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:Wt&&f.map.isVideoTexture===!0&&de.getTransfer(f.map.colorSpace)===Me,decodeVideoTextureEmissive:Et&&f.emissiveMap.isVideoTexture===!0&&de.getTransfer(f.emissiveMap.colorSpace)===Me,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Te,flipSided:f.side===gn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:te&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&f.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return ee.vertexUv1s=c.has(1),ee.vertexUv2s=c.has(2),ee.vertexUv3s=c.has(3),c.clear(),ee}function x(f){let b=[];if(f.shaderID?b.push(f.shaderID):(b.push(f.customVertexShaderID),b.push(f.customFragmentShaderID)),f.defines!==void 0)for(let w in f.defines)b.push(w),b.push(f.defines[w]);return f.isRawShaderMaterial===!1&&(g(b,f),u(b,f),b.push(i.outputColorSpace)),b.push(f.customProgramCacheKey),b.join()}function g(f,b){f.push(b.precision),f.push(b.outputColorSpace),f.push(b.envMapMode),f.push(b.envMapPMREM),f.push(b.envMapMaxLod),f.push(b.envMapSize),f.push(b.mapUv),f.push(b.alphaMapUv),f.push(b.lightMapUv),f.push(b.aoMapUv),f.push(b.bumpMapUv),f.push(b.normalMapUv),f.push(b.displacementMapUv),f.push(b.emissiveMapUv),f.push(b.metalnessMapUv),f.push(b.roughnessMapUv),f.push(b.anisotropyMapUv),f.push(b.clearcoatMapUv),f.push(b.clearcoatNormalMapUv),f.push(b.clearcoatRoughnessMapUv),f.push(b.diffuseRoughnessMapUv),f.push(b.iridescenceMapUv),f.push(b.iridescenceThicknessMapUv),f.push(b.sheenColorMapUv),f.push(b.sheenRoughnessMapUv),f.push(b.specularMapUv),f.push(b.specularColorMapUv),f.push(b.specularIntensityMapUv),f.push(b.transmissionMapUv),f.push(b.thicknessMapUv),f.push(b.combine),f.push(b.fogExp2),f.push(b.sizeAttenuation),f.push(b.morphTargetsCount),f.push(b.numSunLights),f.push(b.numDirLights),f.push(b.numPointLights),f.push(b.numSpotLights),f.push(b.numSpotLightMaps),f.push(b.numHemiLights),f.push(b.numRectAreaLights),f.push(b.numSunLightShadows),f.push(b.numDirLightShadows),f.push(b.numPointLightShadows),f.push(b.numSpotLightShadows),f.push(b.numSpotLightShadowsWithMaps),f.push(b.numLightProbes),f.push(b.numLightProbeGrids),f.push(b.shadowMapType),f.push(b.toneMapping),f.push(b.numClippingPlanes),f.push(b.numClipIntersection),f.push(b.depthPacking)}function u(f,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function v(f){let b=m[f.type],w;if(b){let R=Yn[b];w=eu.clone(R.uniforms)}else w=f.uniforms;return w}function E(f,b){let w=h.get(b);return w!==void 0?++w.usedTimes:(w=new dg(i,b,f,s),l.push(w),h.set(b,w)),w}function y(f){if(--f.usedTimes===0){let b=l.indexOf(f);l[b]=l[l.length-1],l.pop(),h.delete(f.cacheKey),f.destroy()}}function M(f){o.remove(f)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:M,programs:l,dispose:S}}function gg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _g(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Su(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(m){let d=0;return m.isInstancedMesh&&(d+=2),m.isSkinnedMesh&&(d+=1),d}function o(m,d,_,x,g,u){let v=i[t];return v===void 0?(v={id:m.id,object:m,geometry:d,material:_,materialVariant:a(m),groupOrder:x,renderOrder:m.renderOrder,z:g,group:u},i[t]=v):(v.id=m.id,v.object=m,v.geometry=d,v.material=_,v.materialVariant=a(m),v.groupOrder=x,v.renderOrder=m.renderOrder,v.z=g,v.group=u),t++,v}function c(m,d,_,x,g,u,v){v.reversedDepth===!0&&(g=-g);let E=o(m,d,_,x,g,u);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function l(m,d,_,x,g,u){let v=o(m,d,_,x,g,u);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):e.unshift(v)}function h(m,d){e.length>1&&e.sort(m||_g),n.length>1&&n.sort(d||Mu),s.length>1&&s.sort(d||Mu)}function p(){for(let m=t,d=i.length;m<d;m++){let _=i[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:h}}function xg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Su,i.set(n,[a])):s>=r.length?(a=new Su,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function yg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Yt};break;case"SpotLight":e={position:new V,direction:new V,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function vg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mg=0;function Sg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bg(i){let t=new yg,e=vg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new le,a=new le;function o(l){let h=0,p=0,m=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,_=0,x=0,g=0,u=0,v=0,E=0,y=0,M=0,S=0,f=0,b=0,w=0,R=0;l.sort(Sg);for(let L=0,N=l.length;L<N;L++){let P=l[L],D=P.color,z=P.intensity,G=P.distance,$=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Li?$=P.shadow.map.texture:$=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*z,p+=D.g*z,m+=D.b*z;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],z);R++}else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let nt=P.shadow,rt=e.get(P);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[_]=rt,n.sunShadowMap[_]=$;let _t=nt.getViewportCount();for(let yt=0;yt<_t;yt++)n.sunShadowMatrix[x+yt]=nt.getMatrix(yt),n.sunShadowCascade[x+yt]=nt._cascadeData[yt];x+=_t,_++}n.sun[d]=W,d++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let nt=P.shadow,rt=e.get(P);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,n.directionalShadow[g]=rt,n.directionalShadowMap[g]=$,n.directionalShadowMatrix[g]=P.shadow.matrix,M++}n.directional[g]=W,g++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(D).multiplyScalar(z),W.distance=G,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[v]=W;let nt=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,nt.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[v]=nt.matrix,P.castShadow){let rt=e.get(P);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,n.spotShadow[v]=rt,n.spotShadowMap[v]=$,f++}v++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(D).multiplyScalar(z),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[E]=W,E++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let nt=P.shadow,rt=e.get(P);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,rt.shadowCameraNear=nt.camera.near,rt.shadowCameraFar=nt.camera.far,n.pointShadow[u]=rt,n.pointShadowMap[u]=$,n.pointShadowMatrix[u]=P.shadow.matrix,S++}n.point[u]=W,u++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(z),W.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[y]=W,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=m;let I=n.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==u||I.spotLength!==v||I.rectAreaLength!==E||I.hemiLength!==y||I.numSunShadows!==_||I.numDirectionalShadows!==M||I.numPointShadows!==S||I.numSpotShadows!==f||I.numSpotMaps!==b||I.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=E,n.point.length=u,n.hemi.length=y,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,I.sunLength=d,I.directionalLength=g,I.pointLength=u,I.spotLength=v,I.rectAreaLength=E,I.hemiLength=y,I.numSunShadows=_,I.numDirectionalShadows=M,I.numPointShadows=S,I.numSpotShadows=f,I.numSpotMaps=b,I.numLightProbes=R,n.version=Mg++)}function c(l,h){let p=0,m=0,d=0,_=0,x=0,g=0,u=h.matrixWorldInverse;for(let v=0,E=l.length;v<E;v++){let y=l[v];if(y.isSunLight){let M=n.sun[p];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(u),p++}else if(y.isDirectionalLight){let M=n.directional[m];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(u),m++}else if(y.isSpotLight){let M=n.spot[_];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(u),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(u),_++}else if(y.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(u),a.identity(),r.copy(y.matrixWorld),r.premultiply(u),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(u),d++}else if(y.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(u),g++}}}return{setup:o,setupView:c,state:n}}function bu(i){let t=new bg(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function c(){t.setup(e),s.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function l(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Eg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new bu(i),t.set(s,[o])):r>=a.length?(o=new bu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wg=`uniform sampler2D shadow_pass;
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
}`,Ag=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Rg=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Eu=new le,Rr=new V,ic=new V;function Cg(i,t,e){let n=new bi,s=new Dt,r=new Dt,a=new Le,o=new Ra,c=new Ca,l={},h=e.maxTextureSize,p={[Ii]:gn,[gn]:Ii,[Te]:Te},m=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Tg,fragmentShader:wg}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let _=new Ee;_.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(_,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pi;let u=this.type;this.render=function(S,f,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===xh&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pi);let w=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ki),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=u!==this.type;N&&f.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=S.length;P<D;P++){let z=S[P],G=z.shadow;if(G===void 0){qt("WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let $=G.getFrameExtents();s.multiply($),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,G.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===As){if(z.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new pn(s.x,s.y,{format:Li,type:On,minFilter:dn,magFilter:dn,generateMipmaps:!1}),G.map.texture.name=z.name+".shadowMap",G.map.depthTexture=new ci(s.x,s.y,Cn),G.map.depthTexture.name=z.name+".shadowMapDepth",G.map.depthTexture.format=oi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Je,G.map.depthTexture.magFilter=Je}else z.isPointLight?(G.map=new Pr(s.x),G.map.depthTexture=new or(s.x,Fn)):(G.map=new pn(s.x,s.y),G.map.depthTexture=new ci(s.x,s.y,Fn)),G.map.depthTexture.name=z.name+".shadowMap",G.map.depthTexture.format=oi,this.type===Pi?(G.map.depthTexture.compareFunction=W?Hl:kl,G.map.depthTexture.minFilter=dn,G.map.depthTexture.magFilter=dn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Je,G.map.depthTexture.magFilter=Je);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let nt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();z.isPointLight!==!0&&G.updateMatrices(z,b);let rt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let _t=0;_t<nt;_t++){let yt=G.getCamera(_t);if(z.isPointLight){let et=G.camera,bt=G.matrix,Lt=z.distance||et.far;Lt!==et.far&&(et.far=Lt,et.updateProjectionMatrix()),Rr.setFromMatrixPosition(z.matrixWorld),et.position.copy(Rr),ic.copy(et.position),ic.add(Ag[_t]),et.up.copy(Rg[_t]),et.lookAt(ic),et.updateMatrixWorld(),bt.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Eu.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Eu,et.coordinateSystem,et.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(G.map),i.clear());let et=G.getViewport(_t);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),L.viewport(a)}n=G.getFrustum(_t),y(f,b,yt,z,rt,this.type)}G.isPointLightShadow!==!0&&this.type===As&&v(G,b),G.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(w,R,I)};function v(S,f){let b=t.update(x);m.defines.VSM_SAMPLES!==S.blurSamples&&(m.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new pn(s.x,s.y,{format:Li,type:On}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),m.uniforms.shadow_pass.value=S.map.depthTexture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(f,null,b,m,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(f,null,b,d,x,null)}function E(S,f,b,w){let R=null,I=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)R=I;else if(R=b.isPointLight===!0?c:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let L=R.uuid,N=f.uuid,P=l[L];P===void 0&&(P={},l[L]=P);let D=P[N];D===void 0&&(D=R.clone(),P[N]=D,f.addEventListener("dispose",M)),R=D}if(R.visible=f.visible,R.wireframe=f.wireframe,w===As?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:p[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=b}return R}function y(S,f,b,w,R,I){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===As)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let P=t.update(S),D=S.material;if(Array.isArray(D)){let z=P.groups;for(let G=0,$=z.length;G<$;G++){let W=z[G],nt=D[W.materialIndex];if(nt&&nt.visible){let rt=E(S,nt,w,I);S.onBeforeShadow(i,S,f,b,P,rt,W),i.renderBufferDirect(b,null,P,rt,S,W),S.onAfterShadow(i,S,f,b,P,rt,W)}}}else if(D.visible){let z=E(S,D,w,I);S.onBeforeShadow(i,S,f,b,P,z,null),i.renderBufferDirect(b,null,P,z,S,null),S.onAfterShadow(i,S,f,b,P,z,null)}}let N=S.children;for(let P=0,D=N.length;P<D;P++)y(N[P],f,b,w,R,I)}function M(S){S.target.removeEventListener("dispose",M);for(let b in l){let w=l[b],R=S.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function Pg(i,t){function e(){let U=!1,K=new Le,j=null,tt=new Le(0,0,0,0);return{setMask:function(ft){j!==ft&&!U&&(i.colorMask(ft,ft,ft,ft),j=ft)},setLocked:function(ft){U=ft},setClear:function(ft,pt,Ut,te,gt){gt===!0&&(ft*=te,pt*=te,Ut*=te),K.set(ft,pt,Ut,te),tt.equals(K)===!1&&(i.clearColor(ft,pt,Ut,te),tt.copy(K))},reset:function(){U=!1,j=null,tt.set(-1,0,0,0)}}}function n(){let U=!1,K=!1,j=null,tt=null,ft=null;return{setReversed:function(pt){if(K!==pt){let Ut=t.get("EXT_clip_control");pt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),K=pt;let te=ft;ft=null,this.setClear(te)}},getReversed:function(){return K},setTest:function(pt){pt?wt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(pt){j!==pt&&!U&&(i.depthMask(pt),j=pt)},setFunc:function(pt){if(K&&(pt=jh[pt]),tt!==pt){switch(pt){case oa:i.depthFunc(i.NEVER);break;case la:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case ha:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=pt}},setLocked:function(pt){U=pt},setClear:function(pt){ft!==pt&&(ft=pt,K&&(pt=1-pt),i.clearDepth(pt))},reset:function(){U=!1,j=null,tt=null,ft=null,K=!1}}}function s(){let U=!1,K=null,j=null,tt=null,ft=null,pt=null,Ut=null,te=null,gt=null;return{setTest:function(Vt){U||(Vt?wt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(Vt){K!==Vt&&!U&&(i.stencilMask(Vt),K=Vt)},setFunc:function(Vt,ee,Ct){(j!==Vt||tt!==ee||ft!==Ct)&&(i.stencilFunc(Vt,ee,Ct),j=Vt,tt=ee,ft=Ct)},setOp:function(Vt,ee,Ct){(pt!==Vt||Ut!==ee||te!==Ct)&&(i.stencilOp(Vt,ee,Ct),pt=Vt,Ut=ee,te=Ct)},setLocked:function(Vt){U=Vt},setClear:function(Vt){gt!==Vt&&(i.clearStencil(Vt),gt=Vt)},reset:function(){U=!1,K=null,j=null,tt=null,ft=null,pt=null,Ut=null,te=null,gt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},p={},m={},d=new WeakMap,_=[],x=null,g=!1,u=null,v=null,E=null,y=null,M=null,S=null,f=null,b=new Yt(0,0,0),w=0,R=!1,I=null,L=null,N=null,P=null,D=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,$=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=$>=2);let nt=null,rt={},_t=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),et=new Le().fromArray(_t),bt=new Le().fromArray(yt);function Lt(U,K,j,tt){let ft=new Uint8Array(4),pt=i.createTexture();i.bindTexture(U,pt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<j;Ut++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(K+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return pt}let kt={};kt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(i.DEPTH_TEST),a.setFunc(_s),J(!1),ut(Sl),wt(i.CULL_FACE),H(Ki);function wt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Gt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function oe(U,K){return m[U]!==K?(i.bindFramebuffer(U,K),m[U]=K,U===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=K),U===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Wt(U,K){let j=_,tt=!1;if(U){j=d.get(K),j===void 0&&(j=[],d.set(K,j));let ft=U.textures;if(j.length!==ft.length||j[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Ut=ft.length;pt<Ut;pt++)j[pt]=i.COLOR_ATTACHMENT0+pt;j.length=ft.length,tt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,tt=!0);tt&&i.drawBuffers(j)}function me(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let fe={[ji]:i.FUNC_ADD,[vh]:i.FUNC_SUBTRACT,[Mh]:i.FUNC_REVERSE_SUBTRACT};fe[Sh]=i.MIN,fe[bh]=i.MAX;let ie={[Eh]:i.ZERO,[Th]:i.ONE,[wh]:i.SRC_COLOR,[Tl]:i.SRC_ALPHA,[Lh]:i.SRC_ALPHA_SATURATE,[Ph]:i.DST_COLOR,[Rh]:i.DST_ALPHA,[Ah]:i.ONE_MINUS_SRC_COLOR,[wl]:i.ONE_MINUS_SRC_ALPHA,[Ih]:i.ONE_MINUS_DST_COLOR,[Ch]:i.ONE_MINUS_DST_ALPHA,[Dh]:i.CONSTANT_COLOR,[Nh]:i.ONE_MINUS_CONSTANT_COLOR,[Uh]:i.CONSTANT_ALPHA,[Fh]:i.ONE_MINUS_CONSTANT_ALPHA};function H(U,K,j,tt,ft,pt,Ut,te,gt,Vt){if(U===Ki){g===!0&&(Gt(i.BLEND),g=!1);return}if(g===!1&&(wt(i.BLEND),g=!0),U!==yh){if(U!==u||Vt!==R){if((v!==ji||M!==ji)&&(i.blendEquation(i.FUNC_ADD),v=ji,M=ji),Vt)switch(U){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xr:i.blendFunc(i.ONE,i.ONE);break;case bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case El:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",U);break}else switch(U){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bl:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case El:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",U);break}E=null,y=null,S=null,f=null,b.set(0,0,0),w=0,u=U,R=Vt}return}ft=ft||K,pt=pt||j,Ut=Ut||tt,(K!==v||ft!==M)&&(i.blendEquationSeparate(fe[K],fe[ft]),v=K,M=ft),(j!==E||tt!==y||pt!==S||Ut!==f)&&(i.blendFuncSeparate(ie[j],ie[tt],ie[pt],ie[Ut]),E=j,y=tt,S=pt,f=Ut),(te.equals(b)===!1||gt!==w)&&(i.blendColor(te.r,te.g,te.b,gt),b.copy(te),w=gt),u=U,R=!1}function k(U,K){U.side===Te?Gt(i.CULL_FACE):wt(i.CULL_FACE);let j=U.side===gn;K&&(j=!j),J(j),U.blending===Rs&&U.transparent===!1?H(Ki):H(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let tt=U.stencilWrite;o.setTest(tt),tt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Et(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function ut(U){U!==gh?(wt(i.CULL_FACE),U!==L&&(U===Sl?i.cullFace(i.BACK):U===_h?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),L=U}function ct(U){U!==N&&(G&&i.lineWidth(U),N=U)}function Et(U,K,j){U?(wt(i.POLYGON_OFFSET_FILL),(P!==K||D!==j)&&(P=K,D=j,a.getReversed()&&(K=-K,j=-j),i.polygonOffset(K,j))):Gt(i.POLYGON_OFFSET_FILL)}function Ft(U){U?wt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function Xt(U){U===void 0&&(U=i.TEXTURE0+z-1),nt!==U&&(i.activeTexture(U),nt=U)}function mt(U,K,j){j===void 0&&(nt===null?j=i.TEXTURE0+z-1:j=nt);let tt=rt[j];tt===void 0&&(tt={type:void 0,texture:void 0},rt[j]=tt),(tt.type!==U||tt.texture!==K)&&(nt!==j&&(i.activeTexture(j),nt=j),i.bindTexture(U,K||kt[U]),tt.type=U,tt.texture=K)}function F(){let U=rt[nt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ge(){try{i.compressedTexImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function Zt(){try{i.compressedTexImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function O(){try{i.texSubImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function q(){try{i.texSubImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function dt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function Mt(){try{i.texStorage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function C(){try{i.texStorage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function T(){try{i.texImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function X(){try{i.texImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function ht(U){return p[U]!==void 0?p[U]:i.getParameter(U)}function at(U,K){p[U]!==K&&(i.pixelStorei(U,K),p[U]=K)}function xt(U){et.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),et.copy(U))}function vt(U){bt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),bt.copy(U))}function it(U,K){let j=l.get(K);j===void 0&&(j=new WeakMap,l.set(K,j));let tt=j.get(U);tt===void 0&&(tt=i.getUniformBlockIndex(K,U.name),i.uniformBlockBinding(K,tt,tt),j.set(U,tt))}function ot(U,K,j){let ft=l.get(K).get(U);c[ft]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,j),c[ft]=j)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},nt=null,rt={},m={},c={},d=new WeakMap,_=[],x=null,g=!1,u=null,v=null,E=null,y=null,M=null,S=null,f=null,b=new Yt(0,0,0),w=0,R=!1,I=null,L=null,N=null,P=null,D=null,et.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Gt,bindFramebuffer:oe,drawBuffers:Wt,useProgram:me,setBlending:H,setMaterial:k,setFlipSided:J,setCullFace:ut,setLineWidth:ct,setPolygonOffset:Et,setScissorTest:Ft,activeTexture:Xt,bindTexture:mt,unbindTexture:F,compressedTexImage2D:ge,compressedTexImage3D:Zt,texImage2D:T,texImage3D:X,pixelStorei:at,getParameter:ht,updateUBOMapping:it,uniformBlockBinding:ot,texStorage2D:Mt,texStorage3D:C,texSubImage2D:O,texSubImage3D:q,compressedTexSubImage2D:dt,compressedTexSubImage3D:st,scissor:xt,viewport:vt,reset:St}}function Ig(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,h=new WeakMap,p=new Set,m,d=new WeakMap,_=new Set,x=new FinalizationRegistry(C=>_.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(C,T){return g?new OffscreenCanvas(C,T):Ks("canvas")}function v(C,T,X){let ht=1,at=Mt(C);if((at.width>X||at.height>X)&&(ht=X/Math.max(at.width,at.height)),ht<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let xt=Math.floor(ht*at.width),vt=Math.floor(ht*at.height);m===void 0&&(m=u(xt,vt));let it=T?u(xt,vt):m;return it.width=xt,it.height=vt,it.getContext("2d").drawImage(C,0,0,xt,vt),qt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+xt+"x"+vt+")."),it}else return"data"in C&&qt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),C;return C}function E(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,T,X,ht,at,xt=!1){if(C!==null){if(i[C]!==void 0)return i[C];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let vt;ht&&(vt=t.get("EXT_texture_norm16"),vt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=T;if(T===i.RED&&(X===i.FLOAT&&(it=i.R32F),X===i.HALF_FLOAT&&(it=i.R16F),X===i.UNSIGNED_BYTE&&(it=i.R8),X===i.UNSIGNED_SHORT&&vt&&(it=vt.R16_EXT),X===i.SHORT&&vt&&(it=vt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.R8UI),X===i.UNSIGNED_SHORT&&(it=i.R16UI),X===i.UNSIGNED_INT&&(it=i.R32UI),X===i.BYTE&&(it=i.R8I),X===i.SHORT&&(it=i.R16I),X===i.INT&&(it=i.R32I)),T===i.RG&&(X===i.FLOAT&&(it=i.RG32F),X===i.HALF_FLOAT&&(it=i.RG16F),X===i.UNSIGNED_BYTE&&(it=i.RG8),X===i.UNSIGNED_SHORT&&vt&&(it=vt.RG16_EXT),X===i.SHORT&&vt&&(it=vt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RG8UI),X===i.UNSIGNED_SHORT&&(it=i.RG16UI),X===i.UNSIGNED_INT&&(it=i.RG32UI),X===i.BYTE&&(it=i.RG8I),X===i.SHORT&&(it=i.RG16I),X===i.INT&&(it=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGB8UI),X===i.UNSIGNED_SHORT&&(it=i.RGB16UI),X===i.UNSIGNED_INT&&(it=i.RGB32UI),X===i.BYTE&&(it=i.RGB8I),X===i.SHORT&&(it=i.RGB16I),X===i.INT&&(it=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),X===i.UNSIGNED_INT&&(it=i.RGBA32UI),X===i.BYTE&&(it=i.RGBA8I),X===i.SHORT&&(it=i.RGBA16I),X===i.INT&&(it=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&vt&&(it=vt.RGB16_EXT),X===i.SHORT&&vt&&(it=vt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),T===i.RGBA){let ot=xt?$s:de.getTransfer(at);X===i.FLOAT&&(it=i.RGBA32F),X===i.HALF_FLOAT&&(it=i.RGBA16F),X===i.UNSIGNED_BYTE&&(it=ot===Me?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&vt&&(it=vt.RGBA16_EXT),X===i.SHORT&&vt&&(it=vt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function f(C,T){let X;return C?T===null||T===Fn||T===ts?X=i.DEPTH24_STENCIL8:T===Cn?X=i.DEPTH32F_STENCIL8:T===Is&&(X=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Fn||T===ts?X=i.DEPTH_COMPONENT24:T===Cn?X=i.DEPTH_COMPONENT32F:T===Is&&(X=i.DEPTH_COMPONENT16),X}function b(C,T){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Je&&C.minFilter!==dn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function w(C){let T=new WeakRef(C);n.get(C).__ref=T,_.add(T),x.register(C,T,T)}function R(C){let T=n.get(C).__ref;T!==void 0&&(_.delete(T),x.unregister(T))}function I(C){N(C.target)}function L(C){P(C.target)}function N(C){C.removeEventListener("dispose",I),R(C),z(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&p.delete(C)}function P(C){C.removeEventListener("dispose",L),R(C),$(C)}function D(){for(let C of _){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):N(T))}_.clear(),p.clear()}function z(C){let T=n.get(C);if(T.__webglInit===void 0)return;let X=C.source,ht=d.get(X);if(ht){let at=ht[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&G(C),Object.keys(ht).length===0&&d.delete(X)}n.remove(C)}function G(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let X=C.source,ht=d.get(X);delete ht[T.__cacheKey],a.memory.textures--}function $(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&N(X),C.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let xt=0;xt<T.__webglFramebuffer[at].length;xt++)i.deleteFramebuffer(T.__webglFramebuffer[at][xt]);else i.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)i.deleteFramebuffer(T.__webglFramebuffer[at]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ht=C.textures;for(let at=0,xt=ht.length;at<xt;at++){let vt=n.get(ht[at]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(ht[at])}n.remove(C)}let W=0;function nt(){W=0}function rt(){return W}function _t(C){W=C}function yt(){let C=W;return C>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function et(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function bt(C,T){let X=n.get(C);if(C.isVideoTexture&&dt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let ht=C.image;if(ht===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{k(X,C,T);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function Lt(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){k(X,C,T);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function kt(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){k(X,C,T);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function wt(C,T){let X=n.get(C);if(C.version>0&&X.__version!==C.version){J(X,C,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let Gt={[sn]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},oe={[Je]:i.NEAREST,[zh]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[qa]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},Wt={[Vh]:i.NEVER,[Gl]:i.ALWAYS,[Wh]:i.LESS,[kl]:i.LEQUAL,[Xh]:i.EQUAL,[Hl]:i.GEQUAL,[qh]:i.GREATER,[Yh]:i.NOTEQUAL};function me(C,T){if(T.type===Cn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===dn||T.magFilter===qa||T.magFilter===yr||T.magFilter===ui||T.minFilter===dn||T.minFilter===qa||T.minFilter===yr||T.minFilter===ui)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Gt[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Gt[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Gt[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,oe[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,oe[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Je||T.minFilter!==yr&&T.minFilter!==ui||T.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function fe(C,T){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),w(T));let ht=T.source,at=d.get(ht);at===void 0&&(at={},d.set(ht,at));let xt=et(T);if(xt!==C.__cacheKey){at[xt]===void 0&&(at[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),at[xt].usedTimes++;let vt=at[C.__cacheKey];vt!==void 0&&(at[C.__cacheKey].usedTimes--,vt.usedTimes===0&&G(T)),C.__cacheKey=xt,C.__webglTexture=at[xt].texture}return X}function ie(C,T,X){return Math.floor(Math.floor(C/X)/T)}function H(C,T,X,ht){let xt=C.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,ht,T.data);else{xt.sort((U,K)=>U.start-K.start);let vt=0;for(let U=1;U<xt.length;U++){let K=xt[vt],j=xt[U],tt=K.start+K.count,ft=ie(j.start,T.width,4),pt=ie(K.start,T.width,4);j.start<=tt+1&&ft===pt&&ie(j.start+j.count-1,T.width,4)===ft?K.count=Math.max(K.count,j.start+j.count-K.start):(++vt,xt[vt]=j)}xt.length=vt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let U=0,K=xt.length;U<K;U++){let j=xt[U],tt=Math.floor(j.start/4),ft=Math.ceil(j.count/4),pt=tt%T.width,Ut=Math.floor(tt/T.width),te=ft,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,pt,Ut,te,gt,X,ht,T.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function k(C,T,X){let ht=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ht=i.TEXTURE_3D);let at=fe(C,T),xt=T.source;e.bindTexture(ht,C.__webglTexture,i.TEXTURE0+X);let vt=n.get(xt);if(xt.version!==vt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let gt=de.getPrimaries(de.workingColorSpace),Vt=T.colorSpace===fi?null:de.getPrimaries(T.colorSpace),ee=T.colorSpace===fi||gt===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ot=v(T.image,!1,s.maxTextureSize);ot=st(T,ot);let St=r.convert(T.format,T.colorSpace),U=r.convert(T.type),K=S(T.internalFormat,St,U,T.normalized,T.colorSpace,T.isVideoTexture);me(ht,T);let j,tt=T.mipmaps,ft=T.isVideoTexture!==!0,pt=vt.__version===void 0||at===!0,Ut=xt.dataReady,te=b(T,ot);if(T.isDepthTexture)K=f(T.format===di,T.type),pt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,K,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,K,ot.width,ot.height,0,St,U,null));else if(T.isDataTexture)if(tt.length>0){ft&&pt&&e.texStorage2D(i.TEXTURE_2D,te,K,tt[0].width,tt[0].height);for(let gt=0,Vt=tt.length;gt<Vt;gt++)j=tt[gt],ft?Ut&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,St,U,j.data):e.texImage2D(i.TEXTURE_2D,gt,K,j.width,j.height,0,St,U,j.data);T.generateMipmaps=!1}else ft?(pt&&e.texStorage2D(i.TEXTURE_2D,te,K,ot.width,ot.height),Ut&&H(T,ot,St,U)):e.texImage2D(i.TEXTURE_2D,0,K,ot.width,ot.height,0,St,U,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ft&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,K,tt[0].width,tt[0].height,ot.depth);for(let gt=0,Vt=tt.length;gt<Vt;gt++)if(j=tt[gt],T.format!==Bn)if(St!==null)if(ft){if(Ut)if(T.layerUpdates.size>0){let ee=$l(j.width,j.height,T.format,T.type);for(let Ct of T.layerUpdates){let pe=j.data.subarray(Ct*ee/j.data.BYTES_PER_ELEMENT,(Ct+1)*ee/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Ct,j.width,j.height,1,St,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,ot.depth,St,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,K,j.width,j.height,ot.depth,0,j.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,ot.depth,St,U,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,K,j.width,j.height,ot.depth,0,St,U,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ft&&pt&&e.texStorage2D(i.TEXTURE_2D,te,K,tt[0].width,tt[0].height);for(let gt=0,Vt=tt.length;gt<Vt;gt++)j=tt[gt],T.format!==Bn?St!==null?ft?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,St,j.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,K,j.width,j.height,0,j.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Ut&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,St,U,j.data):e.texImage2D(i.TEXTURE_2D,gt,K,j.width,j.height,0,St,U,j.data)}else if(T.isDataArrayTexture)if(ft){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,K,ot.width,ot.height,ot.depth),Ut)if(T.layerUpdates.size>0){let gt=$l(ot.width,ot.height,T.format,T.type);for(let Vt of T.layerUpdates){let ee=ot.data.subarray(Vt*gt/ot.data.BYTES_PER_ELEMENT,(Vt+1)*gt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,ot.width,ot.height,1,St,U,ee)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,St,U,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,ot.width,ot.height,ot.depth,0,St,U,ot.data);else if(T.isData3DTexture)ft?(pt&&e.texStorage3D(i.TEXTURE_3D,te,K,ot.width,ot.height,ot.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,St,U,ot.data)):e.texImage3D(i.TEXTURE_3D,0,K,ot.width,ot.height,ot.depth,0,St,U,ot.data);else if(T.isFramebufferTexture){if(pt)if(ft)e.texStorage2D(i.TEXTURE_2D,te,K,ot.width,ot.height);else{let gt=ot.width,Vt=ot.height;for(let ee=0;ee<te;ee++)e.texImage2D(i.TEXTURE_2D,ee,K,gt,Vt,0,St,U,null),gt>>=1,Vt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let gt=i.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),ot.parentNode!==gt){gt.appendChild(ot),p.add(T),gt.onpaint=Vt=>{let ee=Vt.changedElements;for(let Ct of p)ee.includes(Ct.image)&&(Ct.needsUpdate=!0)},gt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ot);else{let ee=i.RGBA,Ct=i.RGBA,pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ee,Ct,pe,ot)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(ft&&pt){let gt=Mt(tt[0]);e.texStorage2D(i.TEXTURE_2D,te,K,gt.width,gt.height)}for(let gt=0,Vt=tt.length;gt<Vt;gt++)j=tt[gt],ft?Ut&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,St,U,j):e.texImage2D(i.TEXTURE_2D,gt,K,St,U,j);T.generateMipmaps=!1}else if(ft){if(pt){let gt=Mt(ot);e.texStorage2D(i.TEXTURE_2D,te,K,gt.width,gt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,U,ot)}else e.texImage2D(i.TEXTURE_2D,0,K,St,U,ot);E(T)&&T.mipmapsAutoUpdate===!0&&y(ht),vt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function J(C,T,X){if(T.image.length!==6)return;let ht=fe(C,T),at=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let xt=n.get(at);if(at.version!==xt.__version||ht===!0){e.activeTexture(i.TEXTURE0+X);let vt=de.getPrimaries(de.workingColorSpace),it=T.colorSpace===fi?null:de.getPrimaries(T.colorSpace),ot=T.colorSpace===fi||vt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let St=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,K=[];for(let Ct=0;Ct<6;Ct++)!St&&!U?K[Ct]=v(T.image[Ct],!0,s.maxCubemapSize):K[Ct]=U?T.image[Ct].image:T.image[Ct],K[Ct]=st(T,K[Ct]);let j=K[0],tt=r.convert(T.format,T.colorSpace),ft=r.convert(T.type),pt=S(T.internalFormat,tt,ft,T.normalized,T.colorSpace),Ut=T.isVideoTexture!==!0,te=xt.__version===void 0||ht===!0,gt=at.dataReady,Vt=b(T,j);me(i.TEXTURE_CUBE_MAP,T);let ee;if(T.isDepthTexture){if(pt=f(T.format===di,T.type),te)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,j.width,j.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,pt,j.width,j.height,0,tt,ft,null)}else if(St){Ut&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,pt,j.width,j.height);for(let Ct=0;Ct<6;Ct++){ee=K[Ct].mipmaps;for(let pe=0;pe<ee.length;pe++){let Be=ee[pe];T.format!==Bn?tt!==null?Ut?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,0,0,Be.width,Be.height,tt,Be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,pt,Be.width,Be.height,0,Be.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,0,0,Be.width,Be.height,tt,ft,Be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,pt,Be.width,Be.height,0,tt,ft,Be.data)}}}else{if(ee=T.mipmaps,Ut&&te){ee.length>0&&Vt++;let Ct=Mt(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,pt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(U){Ut?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,K[Ct].width,K[Ct].height,tt,ft,K[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,pt,K[Ct].width,K[Ct].height,0,tt,ft,K[Ct].data);for(let pe=0;pe<ee.length;pe++){let Pn=ee[pe].image[Ct].image;Ut?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,0,0,Pn.width,Pn.height,tt,ft,Pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,pt,Pn.width,Pn.height,0,tt,ft,Pn.data)}}else{Ut?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,tt,ft,K[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,pt,tt,ft,K[Ct]);for(let pe=0;pe<ee.length;pe++){let Be=ee[pe];Ut?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,0,0,tt,ft,Be.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,pt,tt,ft,Be.image[Ct])}}}E(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),xt.__version=at.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ut(C,T,X,ht,at,xt){let vt=r.convert(X.format,X.colorSpace),it=r.convert(X.type),ot=S(X.internalFormat,vt,it,X.normalized,X.colorSpace),St=n.get(T),U=n.get(X);if(U.__renderTarget=T,!St.__hasExternalTextures){let K=Math.max(1,T.width>>xt),j=Math.max(1,T.height>>xt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,xt,ot,K,j,T.depth,0,vt,it,null):e.texImage2D(at,xt,ot,K,j,0,vt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),q(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,at,U.__webglTexture,0,O(T)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,at,U.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(C,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let ht=T.depthTexture,at=ht&&ht.isDepthTexture?ht.type:null,xt=f(T.stencilBuffer,at),vt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;q(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O(T),xt,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,O(T),xt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,xt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,C)}else{let ht=T.textures;for(let at=0;at<ht.length;at++){let xt=ht[at],vt=r.convert(xt.format,xt.colorSpace),it=r.convert(xt.type),ot=S(xt.internalFormat,vt,it,xt.normalized,xt.colorSpace);q(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O(T),ot,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,O(T),ot,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ot,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(C,T,X){let ht=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(T.depthTexture);at.__renderTarget=T;let xt=ht?T.depthTexture.image[0]:T.depthTexture.image;(!at.__webglTexture||xt.width!==T.width||xt.height!==T.height)&&(xt.width=T.width,xt.height=T.height,T.depthTexture.needsUpdate=!0),ht?wt(T.depthTexture,0):bt(T.depthTexture,0);let vt=at.__webglTexture,it=O(T),ot=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,St=T.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===oi)q(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,ot,vt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,St,ot,vt,0);else if(T.depthTexture.format===di)q(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,ot,vt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,St,ot,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(C){let T=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ht=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ht){let at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ht.removeEventListener("dispose",at)};ht.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=ht}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let ht=0;ht<6;ht++)Et(T.__webglFramebuffer[ht],C,ht);else C.texture.mipmaps.length>0?Et(T.__webglFramebuffer[0],C,0):Et(T.__webglFramebuffer,C,0);else if(X){T.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ht]),T.__webglDepthbuffer[ht]===void 0)T.__webglDepthbuffer[ht]=i.createRenderbuffer(),ct(T.__webglDepthbuffer[ht],C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,xt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ct(T.__webglDepthbuffer,C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(C,T,X){let ht=n.get(C);T!==void 0&&ut(ht.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ft(C)}function mt(C){let T=C.texture,X=n.get(C),ht=n.get(T);C.addEventListener("dispose",L),w(C);let at=C.textures,xt=C.isWebGLCubeRenderTarget===!0,vt=at.length>1;if(vt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=T.version,a.memory.textures++),xt){X.__webglFramebuffer=[];for(let it=0;it<6;it++)if(T.mipmaps.length>0){X.__webglFramebuffer[it]=[];for(let ot=0;ot<T.mipmaps.length;ot++)X.__webglFramebuffer[it][ot]=i.createFramebuffer()}else X.__webglFramebuffer[it]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let it=0;it<T.mipmaps.length;it++)X.__webglFramebuffer[it]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(vt)for(let it=0,ot=at.length;it<ot;it++){let St=n.get(at[it]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&q(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let it=0;it<at.length;it++){let ot=at[it];X.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[it]);let St=r.convert(ot.format,ot.colorSpace),U=r.convert(ot.type),K=S(ot.internalFormat,St,U,ot.normalized,ot.colorSpace,C.isXRRenderTarget===!0),j=O(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,K,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,X.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),me(i.TEXTURE_CUBE_MAP,T);for(let it=0;it<6;it++)if(T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)ut(X.__webglFramebuffer[it][ot],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ot);else ut(X.__webglFramebuffer[it],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);E(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let it=0,ot=at.length;it<ot;it++){let St=at[it],U=n.get(St),K=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,U.__webglTexture),me(K,St),ut(X.__webglFramebuffer,C,St,i.COLOR_ATTACHMENT0+it,K,0),E(St)&&y(K)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(it=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ht.__webglTexture),me(it,T),T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)ut(X.__webglFramebuffer[ot],C,T,i.COLOR_ATTACHMENT0,it,ot);else ut(X.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,it,0);E(T)?y(it):T.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ft(C)}function F(C){let T=C.textures;for(let X=0,ht=T.length;X<ht;X++){let at=T[X];if(E(at)&&at.mipmapsAutoUpdate===!0){let xt=M(C),vt=n.get(at).__webglTexture;e.bindTexture(xt,vt),y(xt),e.unbindTexture()}}}let ge=[];function Zt(C){if(C.samples>0){if(q(C)===!1){let T=C.textures,X=C.width,ht=C.height,at=i.COLOR_BUFFER_BIT,xt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(C),it=T.length>1;if(it)for(let St=0;St<T.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let St=0;St<T.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[St]);let U=n.get(T[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,X,ht,0,0,X,ht,at,i.NEAREST),c===!0&&(ge.length=0,ge.push(i.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ge.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let St=0;St<T.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,vt.__webglColorRenderbuffer[St]);let U=n.get(T[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function O(C){return Math.min(s.maxSamples,C.samples)}function q(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function dt(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function st(C,T){let X=C.colorSpace,ht=C.format,at=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Js&&X!==fi&&(de.getTransfer(X)===Me?(ht!==Bn||at!==vn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",X)),T}function Mt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=yt,this.resetTextureUnits=nt,this.getTextureUnits=rt,this.setTextureUnits=_t,this.setTexture2D=bt,this.setTexture2DArray=Lt,this.setTexture3D=kt,this.setTextureCube=wt,this.rebindTextures=Xt,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=q,this.dispose=D}function Lg(i,t){function e(n,s=fi){let r,a=de.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===Za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ol)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nl)return i.BYTE;if(n===Ul)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Bl)return i.ALPHA;if(n===zl)return i.RGB;if(n===Bn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===$a)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===Qa)return i.RGBA_INTEGER;if(n===vr||n===Mr||n===Sr||n===br)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===to||n===eo||n===no||n===io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===so||n===ro||n===ao||n===oo||n===lo||n===Er||n===co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===so||n===ro)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ao)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oo)return r.COMPRESSED_R11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Er)return r.COMPRESSED_RG11_EAC;if(n===co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===yo||n===vo||n===Mo||n===So||n===bo||n===Eo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ho)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===po)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===go)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===So)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===To||n===wo||n===Ao)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===To)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ro||n===Co||n===Tr||n===Po)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ng=`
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

}`,hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xn({vertexShader:Dg,fragmentShader:Ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uc=class extends Gn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,p=null,m=null,d=null,_=null,x=typeof XRWebGLBinding<"u",g=new hc,u={},v=e.getContextAttributes(),E=null,y=null,M=[],S=[],f=new Dt,b=null,w=null,R=new Ke;R.viewport=new Le;let I=new Ke;I.viewport=new Le;let L=[R,I],N=new Ha,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let bt=M[et];return bt===void 0&&(bt=new Ss,M[et]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(et){let bt=M[et];return bt===void 0&&(bt=new Ss,M[et]=bt),bt.getGripSpace()},this.getHand=function(et){let bt=M[et];return bt===void 0&&(bt=new Ss,M[et]=bt),bt.getHandSpace()};function z(et){let bt=S.indexOf(et.inputSource);if(bt===-1)return;let Lt=M[bt];Lt!==void 0&&(Lt.update(et.inputSource,et.frame,l||a),Lt.dispatchEvent({type:et.type,data:et.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",$);for(let et=0;et<M.length;et++){let bt=S[et];bt!==null&&(S[et]=null,M[et].disconnect(bt))}P=null,D=null,g.reset();for(let et in u)delete u[et];if(t.setRenderTarget(E),d=null,m=null,p=null,s=null,y=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(f.width,f.height,!1),w!==null){let et=w.camera;et.fov=w.fov,et.zoom=w.zoom,et.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(f),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,kt=null,wt=null;v.depth&&(wt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=v.stencil?di:oi,kt=v.stencil?ts:Fn);let Gt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};p=this.getBinding(),m=p.createProjectionLayer(Gt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),y=new pn(m.textureWidth,m.textureHeight,{format:Bn,type:vn,depthTexture:new ci(m.textureWidth,m.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Lt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new pn(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(et){for(let bt=0;bt<et.removed.length;bt++){let Lt=et.removed[bt],kt=S.indexOf(Lt);kt>=0&&(S[kt]=null,M[kt].disconnect(Lt))}for(let bt=0;bt<et.added.length;bt++){let Lt=et.added[bt],kt=S.indexOf(Lt);if(kt===-1){for(let Gt=0;Gt<M.length;Gt++)if(Gt>=S.length){S.push(Lt),kt=Gt;break}else if(S[Gt]===null){S[Gt]=Lt,kt=Gt;break}if(kt===-1)break}let wt=M[kt];wt&&wt.connect(Lt)}}function W(et,bt){bt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(bt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let bt=et.near,Lt=et.far;g.texture!==null&&(g.depthNear>0&&(bt=g.depthNear),g.depthFar>0&&(Lt=g.depthFar)),N.near=I.near=R.near=bt,N.far=I.far=R.far=Lt,(P!==N.near||D!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,D=N.far),N.layers.mask=et.layers.mask|6,R.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let kt=et.parent,wt=N.cameras;W(N,kt);for(let Gt=0;Gt<wt.length;Gt++)W(wt[Gt],kt);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),w===null&&et.isPerspectiveCamera&&(w={camera:et,fov:et.fov,zoom:et.zoom}),nt(et,N,kt)};function nt(et,bt,Lt){Lt===null?et.matrix.copy(bt.matrixWorld):(et.matrix.copy(Lt.matrixWorld),et.matrix.invert(),et.matrix.multiply(bt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(bt.projectionMatrix),et.projectionMatrixInverse.copy(bt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=ga*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(m===null&&d===null))return c},this.setFoveation=function(et){c=et,m!==null&&(m.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(et){return u[et]};let rt=null;function _t(et,bt){if(h=bt.getViewerPose(l||a),_=bt,h!==null){let Lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let kt=!1;Lt.length!==N.cameras.length&&(N.cameras.length=0,kt=!0);for(let Wt=0;Wt<Lt.length;Wt++){let me=Lt[Wt],fe=null;if(d!==null)fe=d.getViewport(me);else{let H=p.getViewSubImage(m,me);fe=H.viewport,Wt===0&&(t.setRenderTargetTextures(y,H.colorTexture,H.depthStencilTexture),t.setRenderTarget(y))}let ie=L[Wt];ie===void 0&&(ie=new Ke,ie.layers.enable(Wt),ie.viewport=new Le,L[Wt]=ie),ie.matrix.fromArray(me.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(me.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(fe.x,fe.y,fe.width,fe.height),Wt===0&&(N.matrix.copy(ie.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),kt===!0&&N.cameras.push(ie)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let Wt=p.getDepthInformation(Lt[0]);Wt&&Wt.isValid&&Wt.texture&&g.init(Wt,s.renderState)}if(wt&&wt.includes("camera-access")&&x){t.state.unbindTexture(),p=n.getBinding();for(let Wt=0;Wt<Lt.length;Wt++){let me=Lt[Wt].camera;if(me){let fe=u[me];fe||(fe=new lr,u[me]=fe);let ie=p.getCameraImage(me);fe.sourceTexture=ie}}}}for(let Lt=0;Lt<M.length;Lt++){let kt=S[Lt],wt=M[Lt];kt!==null&&wt!==void 0&&wt.update(kt,bt,l||a)}rt&&rt(et,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),_=null}let yt=new Tu;yt.setAnimationLoop(_t),this.setAnimationLoop=function(et){rt=et},this.dispose=function(){}}},Ug=new le,Uu=new Kt;Uu.set(-1,0,0,0,1,0,0,0,1);function Fg(i,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,Yl(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,v,E,y){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(g,u):u.isMeshLambertMaterial?(r(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(g,u),p(g,u)):u.isMeshPhongMaterial?(r(g,u),h(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(g,u),m(g,u),u.isMeshPhysicalMaterial&&d(g,u,y)):u.isMeshMatcapMaterial?(r(g,u),_(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),x(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(a(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?c(g,u,v,E):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===gn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===gn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let v=t.get(u),E=v.envMap,y=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Uu),g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function a(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,v,E){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*v,g.scale.value=E*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function p(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function m(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function d(g,u,v){g.ior.value=u.ior,u.diffuseRoughness>0&&(g.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===gn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.retroreflectivity>0&&(g.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,u){u.matcap&&(g.matcap.value=u.matcap)}function x(g,u){let v=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Og(i,t,e,n){let s={},r={};function a(v,E){let y=E.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,E){let y=s[v.id];y===void 0&&(_(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",g));let M=E.program;n.updateUBOMapping(v,M);let S=t.render.frame;r[v.id]!==S&&(l(v),r[v.id]=S)}function c(v){let E=i.createBuffer(),y=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(v){let E=s[v.id],y=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,f=y.length;S<f;S++){let b=y[S];if(Array.isArray(b))for(let w=0,R=b.length;w<R;w++)h(b[w],S,w,M);else h(b,S,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,y,M){if(m(v,E,y,M)===!0){let S=v.__offset,f=v.value;if(Array.isArray(f)){let b=0;for(let w=0;w<f.length;w++){let R=f[w],I=x(R,!0);p(R,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(f,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function p(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function m(v,E,y,M){let S=v.value,f=E+"_"+y;if(Array.isArray(S)){M[f]===void 0&&(M[f]=[]);let b=M[f],w=!1;for(let R=0;R<S.length;R++)d(S[R],b,R)===!0&&(w=!0);return w}return d(S,M,f)}function d(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{let M=E[y];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function _(v){let E=v.uniforms,y=0,M=16;for(let f=0,b=E.length;f<b;f++){let w=Array.isArray(E[f])?E[f]:[E[f]];for(let R=0,I=w.length;R<I;R++){let L=w[R],N=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(E[f])||Array.isArray(L.value),D=y;for(let G=0,$=N.length;G<$;G++){let W=N[G],nt=x(W,P),rt=y%M,_t=rt%nt.boundary,yt=rt+_t;y+=_t,yt!==0&&M-yt<nt.storage&&(y+=M-yt),G===0&&(D=y),y+=nt.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((y-D)/Float32Array.BYTES_PER_ELEMENT),L.__offset=D}}let S=y%M;return S>0&&(y+=M-S),v.__size=y,v.__cache={},this}function x(v,E){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let E=v.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:u}}var Bg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function zg(){return qn===null&&(qn=new ir(Bg,16,16,Li,On),qn.name="DFG_LUT",qn.minFilter=dn,qn.magFilter=dn,qn.wrapS=Hn,qn.wrapT=Hn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var Do=class{constructor(t={}){let{canvas:e=Jh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:d=vn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let x=d,g=new Set([Qa,ja,Ka]),u=new Set([vn,Fn,Is,ts,Za,Ja]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,S=null,f=[],b=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,L=null,N=null,P=null,D=null;this._outputColorSpace=un;let z=0,G=0,$=null,W=-1,nt=null,rt=new Le,_t=new Le,yt=null,et=new Yt(0),bt=0,Lt=e.width,kt=e.height,wt=1,Gt=null,oe=null,Wt=new Le(0,0,Lt,kt),me=new Le(0,0,Lt,kt),fe=!1,ie=new bi,H=new va,k=!1,J=!1,ut=new le,ct=new V,Et=new Le,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function mt(){return $===null?wt:1}let F=n;function ge(A,B){return e.getContext(A,B)}let Zt,O,q,dt,st,Mt,C,T,X,ht,at,xt,vt,it,ot,St,U,K,j,tt,ft,pt,Ut;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),F===null){let B="webgl2";if(F=ge(B,A),F===null)throw ge(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(A){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Jt("WebGLRenderer: "+A.message),A}function te(){Zt=new $m(F),Zt.init(),ft=new Lg(F,Zt),O=new zm(F,Zt,t,ft),q=new Pg(F,Zt),O.reversedDepthBuffer&&m&&q.buffers.depth.setReversed(!0),N=F.createFramebuffer(),P=F.createFramebuffer(),D=F.createFramebuffer(),dt=new Qm(F),st=new gg,Mt=new Ig(F,Zt,q,st,O,ft,dt),C=new Jm(R),T=new tf(F),pt=new Om(F,T),X=new Km(F,T,dt,pt),ht=new e0(F,X,T,pt,dt),K=new t0(F,O,Mt),ot=new km(st),at=new mg(R,C,Zt,O,pt,ot),xt=new Fg(R,st),vt=new xg,it=new Eg(Zt),U=new Fm(R,C,q,ht,_,c),St=new Cg(R,ht,O),Ut=new Og(F,dt,O,q),j=new Bm(F,Zt,dt),tt=new jm(F,Zt,dt),dt.programs=at.programs,R.capabilities=O,R.extensions=Zt,R.properties=st,R.renderLists=vt,R.shadowMap=St,R.state=q,R.info=dt}x!==vn&&(w=new i0(x,e.width,e.height,o,s,r));let gt=new uc(R,F);this.xr=gt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=Zt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Zt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(A){A!==void 0&&(wt=A,this.setSize(Lt,kt,!1))},this.getSize=function(A){return A.set(Lt,kt)},this.setSize=function(A,B,Q=!0){if(gt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=A,kt=B,e.width=Math.floor(A*wt),e.height=Math.floor(B*wt),Q===!0&&(e.style.width=A+"px",e.style.height=B+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Lt*wt,kt*wt).floor()},this.setDrawingBufferSize=function(A,B,Q){Lt=A,kt=B,wt=Q,e.width=Math.floor(A*Q),e.height=Math.floor(B*Q),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(x===vn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(rt)},this.getViewport=function(A){return A.copy(Wt)},this.setViewport=function(A,B,Q,Y){A.isVector4?Wt.set(A.x,A.y,A.z,A.w):Wt.set(A,B,Q,Y),q.viewport(rt.copy(Wt).multiplyScalar(mt()).round())},this.getScissor=function(A){return A.copy(me)},this.setScissor=function(A,B,Q,Y){A.isVector4?me.set(A.x,A.y,A.z,A.w):me.set(A,B,Q,Y),q.scissor(_t.copy(me).multiplyScalar(mt()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(A){q.setScissorTest(fe=A)},this.setOpaqueSort=function(A){Gt=A},this.setTransparentSort=function(A){oe=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Q=!0){let Y=0;if(A){let Z=!1;if($!==null){let Rt=$.texture.format;Z=g.has(Rt)}if(Z){let Rt=$.texture.type,Ot=u.has(Rt),At=U.getClearColor(),It=U.getClearAlpha(),Ht=At.r,ne=At.g,he=At.b;Ot?(v[0]=Ht,v[1]=ne,v[2]=he,v[3]=It,F.clearBufferuiv(F.COLOR,0,v)):(E[0]=Ht,E[1]=ne,E[2]=he,E[3]=It,F.clearBufferiv(F.COLOR,0,E))}else Y|=F.COLOR_BUFFER_BIT}B&&(Y|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),U.dispose(),vt.dispose(),it.dispose(),Mt.dispose(),st.dispose(),C.dispose(),ht.dispose(),X.dispose(),pt.dispose(),Ut.dispose(),at.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Pc),gt.removeEventListener("sessionend",Ic),zi.stop()};function Vt(A){A.preventDefault(),Wl("WebGLRenderer: Context Lost."),I=!0}function ee(){Wl("WebGLRenderer: Context Restored."),I=!1;let A=dt.autoReset,B=St.enabled,Q=St.autoUpdate,Y=St.needsUpdate,Z=St.type;te(),dt.autoReset=A,St.enabled=B,St.autoUpdate=Q,St.needsUpdate=Y,St.type=Z}function Ct(A){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function pe(A){let B=A.target;B.removeEventListener("dispose",pe),Be(B)}function Be(A){Pn(A),st.remove(A)}function Pn(A){let B=st.get(A).programs;B!==void 0&&(B.forEach(function(Q){at.releaseProgram(Q)}),A.isShaderMaterial&&at.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Q,Y,Z,Rt){B===null&&(B=Ft);let Ot=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,At=sd(A,B,Q,Y,Z);q.setMaterial(Y,Ot);let It=Q.index,Ht=1;if(Y.wireframe===!0){if(It=X.getWireframeAttribute(Q),It===void 0)return;Ht=2}let ne=Q.drawRange,he=Q.attributes.position,Bt=ne.start*Ht,ue=(ne.start+ne.count)*Ht;Rt!==null&&(Bt=Math.max(Bt,Rt.start*Ht),ue=Math.min(ue,(Rt.start+Rt.count)*Ht)),It!==null?(Bt=Math.max(Bt,0),ue=Math.min(ue,It.count)):he!=null&&(Bt=Math.max(Bt,0),ue=Math.min(ue,he.count));let ze=ue-Bt;if(ze<0||ze===1/0)return;pt.setup(Z,Y,At,Q,It);let Ce,Ae=j;if(It!==null&&(Ce=T.get(It),Ae=tt,Ae.setIndex(Ce)),Z.isMesh)Y.wireframe===!0?(q.setLineWidth(Y.wireframeLinewidth*mt()),Ae.setMode(F.LINES)):Ae.setMode(F.TRIANGLES);else if(Z.isLine){let Qe=Y.linewidth;Qe===void 0&&(Qe=1),q.setLineWidth(Qe*mt()),Z.isLineSegments?Ae.setMode(F.LINES):Z.isLineLoop?Ae.setMode(F.LINE_LOOP):Ae.setMode(F.LINE_STRIP)}else Z.isPoints?Ae.setMode(F.POINTS):Z.isSprite&&Ae.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Qe=Z._multiDrawStarts,zt=Z._multiDrawCounts,hn=Z._multiDrawCount,ye=It?T.get(It).bytesPerElement:1,ki=st.get(Y).currentProgram.getUniforms();for(let tn=0;tn<hn;tn++)ki.setValue(F,"_gl_DrawID",tn),Ae.render(Qe[tn]/ye,zt[tn])}else if(Z.isInstancedMesh)Ae.renderInstances(Bt,ze,Z.count);else if(Q.isInstancedBufferGeometry){let Qe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,zt=Math.min(Q.instanceCount,Qe);Ae.renderInstances(Bt,ze,zt)}else Ae.render(Bt,ze)};function Cc(A,B,Q,Y){L!==null&&A.isNodeMaterial&&L.setObject(Y,A),k===!0&&ot.setState(A,Q,!1),A.transparent===!0&&A.side===Te&&A.forceSinglePass===!1?(A.side=gn,A.needsUpdate=!0,zs(A,B,Y),A.side=Ii,A.needsUpdate=!0,zs(A,B,Y),A.side=Te):zs(A,B,Y)}this.compile=function(A,B,Q=null){Q===null&&(Q=A),L!==null&&L.renderStart(A,B,Q),S=it.get(Q),S.init(B),b.push(S),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),A!==Q&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),J=this.localClippingEnabled,k=ot.init(this.clippingPlanes,J),k===!0&&ot.setGlobalState(this.clippingPlanes,B),L!==null&&St.render(S.state.shadowsArray,Q,B);let Y=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Rt=Z.material;if(Rt)if(Array.isArray(Rt))for(let Ot=0;Ot<Rt.length;Ot++){let At=Rt[Ot];Cc(At,Q,B,Z),Y.add(At)}else Cc(Rt,Q,B,Z),Y.add(Rt)}),S=b.pop(),L!==null&&L.renderEnd(),Y},this.compileAsync=function(A,B,Q=null){let Y=this.compile(A,B,Q);return new Promise(Z=>{function Rt(){if(Y.forEach(function(Ot){let It=st.get(Ot).currentProgram;(It===void 0||It.isReady())&&Y.delete(Ot)}),Y.size===0){Z(A);return}setTimeout(Rt,10)}Zt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Ho=null;function nd(A){Ho&&Ho(A)}function Pc(){zi.stop()}function Ic(){zi.start()}let zi=new Tu;zi.setAnimationLoop(nd),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(A){Ho=A,gt.setAnimationLoop(A),A===null?zi.stop():zi.start()},gt.addEventListener("sessionstart",Pc),gt.addEventListener("sessionend",Ic),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(A,B);let Q=gt.enabled===!0&&gt.isPresenting===!0,Y=w!==null&&($===null||Q)&&w.begin(R,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(B),B=gt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,B,$),S=it.get(A,b.length),S.init(B),S.state.textureUnits=Mt.getTextureUnits(),b.push(S),ut.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?H.setFromArrayCamera(B):ie.setFromProjectionMatrix(ut,wn,B.reversedDepth),J=this.localClippingEnabled,k=ot.init(this.clippingPlanes,J),M=vt.get(A,f.length),M.init(),f.push(M),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Ot=R.xr.getDepthSensingMesh();Ot!==null&&Go(Ot,B,-1/0,R.sortObjects)}Go(A,B,0,R.sortObjects),M.finish(),L!==null&&L.updateLights(S.state.lightsArray),R.sortObjects===!0&&M.sort(Gt,oe),Xt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Xt&&U.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),k===!0&&ot.beginShadows();let Z=S.state.shadowsArray;if(St.render(Z,A,B),k===!0&&ot.endShadows(),(Y&&w.hasRenderPass())===!1){let Ot=M.opaque,At=M.transmissive;if(S.setupLights(),B.isArrayCamera){let It=B.cameras;if(At.length>0)for(let Ht=0,ne=It.length;Ht<ne;Ht++){let he=It[Ht];Dc(Ot,At,A,he)}Xt&&U.render(A);for(let Ht=0,ne=It.length;Ht<ne;Ht++){let he=It[Ht];Lc(M,A,he,he.viewport)}}else At.length>0&&Dc(Ot,At,A,B),Xt&&U.render(A),Lc(M,A,B)}$!==null&&G===0&&(Mt.updateMultisampleRenderTarget($),Mt.updateRenderTargetMipmap($)),Y&&w.end(R),A.isScene===!0&&A.onAfterRender(R,A,B),pt.resetDefaultState(),W=-1,nt=null,b.pop(),b.length>0?(S=b[b.length-1],Mt.setTextureUnits(S.state.textureUnits),k===!0&&ot.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,f.pop(),f.length>0?M=f[f.length-1]:M=null,L!==null&&L.renderEnd()};function Go(A,B,Q,Y){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Ot=B.isArrayCamera?H:ie;if(!A.frustumCulled||A.intersectsFrustum(Ot)){Y&&Et.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ut);let At=ht.update(A),It=A.material;It.visible&&M.push(A,At,It,Q,Et.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Ot=B.isArrayCamera?H:ie;if(!A.frustumCulled||A.intersectsFrustum(Ot)){let At=ht.update(A),It=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Et.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Et.copy(At.boundingSphere.center)),Et.applyMatrix4(A.matrixWorld).applyMatrix4(ut)),Array.isArray(It)){let Ht=At.groups;for(let ne=0,he=Ht.length;ne<he;ne++){let Bt=Ht[ne],ue=It[Bt.materialIndex];ue&&ue.visible&&M.push(A,At,ue,Q,Et.z,Bt,B)}}else It.visible&&M.push(A,At,It,Q,Et.z,null,B)}}}let Rt=A.children;for(let Ot=0,At=Rt.length;Ot<At;Ot++)Go(Rt[Ot],B,Q,Y)}function Lc(A,B,Q,Y){let{opaque:Z,transmissive:Rt,transparent:Ot}=A;S.setupLightsView(Q),k===!0&&ot.setGlobalState(R.clippingPlanes,Q),Y&&q.viewport(rt.copy(Y)),Z.length>0&&Fr(Z,B,Q),Rt.length>0&&Fr(Rt,B,Q),Ot.length>0&&Fr(Ot,B,Q),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Dc(A,B,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){let Bt=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new pn(1,1,{generateMipmaps:!0,type:Bt?On:vn,minFilter:ui,samples:Math.max(4,O.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let Rt=S.state.transmissionRenderTarget[Y.id],Ot=Y.viewport||rt;Rt.setSize(Ot.z*R.transmissionResolutionScale,Ot.w*R.transmissionResolutionScale);let At=R.getRenderTarget(),It=R.getActiveCubeFace(),Ht=R.getActiveMipmapLevel();R.setRenderTarget(Rt),R.getClearColor(et),bt=R.getClearAlpha(),bt<1&&R.setClearColor(16777215,.5),R.clear(),Xt&&U.render(Q);let ne=R.toneMapping;R.toneMapping=Rn;let he=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),k===!0&&ot.setGlobalState(R.clippingPlanes,Y),Fr(A,Q,Y),Mt.updateMultisampleRenderTarget(Rt),Mt.updateRenderTargetMipmap(Rt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let ue=0,ze=B.length;ue<ze;ue++){let Ce=B[ue],{object:Ae,geometry:Qe,material:zt,group:hn}=Ce;if(zt.side===Te&&Ae.layers.test(Y.layers)){let ye=zt.side;zt.side=gn,zt.needsUpdate=!0,Nc(Ae,Q,Y,Qe,zt,hn),zt.side=ye,zt.needsUpdate=!0,Bt=!0}}Bt===!0&&(Mt.updateMultisampleRenderTarget(Rt),Mt.updateRenderTargetMipmap(Rt))}R.setRenderTarget(At,It,Ht),R.setClearColor(et,bt),he!==void 0&&(Y.viewport=he),R.toneMapping=ne}function Fr(A,B,Q){let Y=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,Rt=A.length;Z<Rt;Z++){let Ot=A[Z],{object:At,geometry:It,group:Ht}=Ot,ne=Ot.material;ne.allowOverride===!0&&Y!==null&&(ne=Y),At.layers.test(Q.layers)&&Nc(At,B,Q,It,ne,Ht)}}function Nc(A,B,Q,Y,Z,Rt){L!==null&&Z.isNodeMaterial&&L.setObject(A,Z),A.onBeforeRender(R,B,Q,Y,Z,Rt),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(R,B,Q,Y,A,Rt),Z.transparent===!0&&Z.side===Te&&Z.forceSinglePass===!1?(Z.side=gn,Z.needsUpdate=!0,R.renderBufferDirect(Q,B,Y,Z,A,Rt),Z.side=Ii,Z.needsUpdate=!0,R.renderBufferDirect(Q,B,Y,Z,A,Rt),Z.side=Te):R.renderBufferDirect(Q,B,Y,Z,A,Rt),A.onAfterRender(R,B,Q,Y,Z,Rt)}function Uc(A){let B=0;for(let Q of A)Q.texture!==null&&B++;return B}function zs(A,B,Q){B.isScene!==!0&&(B=Ft);let Y=st.get(A),Z=S.state.lights,Rt=S.state.shadowsArray,Ot=Z.state.version,At=at.getParameters(A,Z.state,Rt,B,Q,S.state.lightProbeGridArray),It=at.getProgramCacheKey(At),Ht=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let ne=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=C.get(A.envMap||Y.environment,ne),Y.envMapRotation=Y.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",pe),Ht=new Map,Y.programs=Ht,Y.programVariants=new Map);let he=Ht.get(It);if(he!==void 0){if(Y.currentProgram===he&&Y.lightsStateVersion===Ot)return Oc(A,At),he}else At.uniforms=at.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,Q,At),A.onBeforeCompile(At,R),he=at.acquireProgram(At,It),Ht.set(It,he),Y.uniforms=At.uniforms;let Bt=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Bt.clippingPlanes=ot.uniform),Oc(A,At),Y.needsLights=ad(A),Y.lightsStateVersion=Ot,Y.needsLights&&(Bt.ambientLightColor.value=Z.state.ambient,Bt.lightProbe.value=Z.state.probe,Bt.sunLights.value=Z.state.sun,Bt.sunLightShadows.value=Z.state.sunShadow,Bt.directionalLights.value=Z.state.directional,Bt.directionalLightShadows.value=Z.state.directionalShadow,Bt.spotLights.value=Z.state.spot,Bt.spotLightShadows.value=Z.state.spotShadow,Bt.rectAreaLights.value=Z.state.rectArea,Bt.ltc_1.value=Z.state.rectAreaLTC1,Bt.ltc_2.value=Z.state.rectAreaLTC2,Bt.pointLights.value=Z.state.point,Bt.pointLightShadows.value=Z.state.pointShadow,Bt.hemisphereLights.value=Z.state.hemi,Bt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Bt.sunShadowCascade.value=Z.state.sunShadowCascade,Bt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Bt.spotLightMatrix.value=Z.state.spotLightMatrix,Bt.spotLightMap.value=Z.state.spotLightMap,Bt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Uc(S.state.lightProbeGridArray),Y.currentProgram=he,Y.uniformsList=null,he}function id(A,B,Q,Y,Z){let Rt=st.get(A),Ot=Rt.currentProgram.id+","+Y+","+Z,At=Rt.programVariants.get(Ot);return At===void 0?(At=zs(A,B,Q),Rt.programVariants.set(Ot,At)):(Rt.currentProgram=At,Rt.uniformsList=null,Rt.outputColorSpace=Y,Rt.toneMapping=Z),At}function Fc(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Ls.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Oc(A,B){let Q=st.get(A);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function sd(A,B,Q,Y,Z){B.isScene!==!0&&(B=Ft),Mt.resetTextureUnits();let Rt=B.fog,Ot=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,At=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:de.workingColorSpace,It=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ht=C.get(Y.envMap||Ot,It),ne=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,he=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Bt=!!Q.morphAttributes.position,ue=!!Q.morphAttributes.normal,ze=!!Q.morphAttributes.color,Ce=Rn;Y.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ce=R.toneMapping);let Ae=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Qe=Ae!==void 0?Ae.length:0,zt=st.get(Y),hn=S.state.lights;if(k===!0&&(J===!0||A!==nt)){let Ue=A===nt&&Y.id===W;ot.setState(Y,A,Ue)}let ye=!1,ki=!1;Y.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==hn.state.version||Z.isBatchedMesh&&zt.batching===!1||!Z.isBatchedMesh&&zt.batching===!0||Z.isBatchedMesh&&zt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&zt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&zt.instancing===!1||!Z.isInstancedMesh&&zt.instancing===!0||Z.isSkinnedMesh&&zt.skinning===!1||!Z.isSkinnedMesh&&zt.skinning===!0||Z.isInstancedMesh&&zt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&zt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&zt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&zt.instancingMorph===!1&&Z.morphTexture!==null||zt.envMap!==Ht||Y.fog===!0&&zt.fog!==Rt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ot.numPlanes||zt.numIntersection!==ot.numIntersection)||zt.vertexAlphas!==ne||zt.vertexTangents!==he||zt.morphTargets!==Bt||zt.morphNormals!==ue||zt.morphColors!==ze||zt.morphTargetsCount!==Qe||zt.numLightProbeGrids!==Uc(S.state.lightProbeGridArray)?ye=!0:(zt.outputColorSpace!==At||zt.toneMapping!==Ce)&&(ki=!0):(ye=!0,zt.__version=Y.version);let tn=zt.currentProgram;(ye===!0||ki===!0)&&(tn=ki===!0?id(Y,B,Z,At,Ce):zs(Y,B,Z),L&&Y.isNodeMaterial&&L.onUpdateProgram(Y,tn,zt));let Or=!1,mi=!1,Hi=!1,_e=tn.getUniforms(),$e=zt.uniforms;if(q.useProgram(tn.program)&&(Or=!0,mi=!0,Hi=!0),Y.id!==W&&(W=Y.id,mi=!0),Or||nt!==A){q.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_e.setValue(F,"projectionMatrix",A.projectionMatrix),_e.setValue(F,"viewMatrix",A.matrixWorldInverse);let Ye=_e.map.cameraPosition;Ye!==void 0&&Ye.setValue(F,ct.setFromMatrixPosition(A.matrixWorld)),O.logarithmicDepthBuffer&&_e.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&_e.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),nt!==A&&(nt=A,mi=!0,Hi=!0)}if(zt.needsLights&&(hn.state.sunShadowMap.length>0&&_e.setValue(F,"sunShadowMap",hn.state.sunShadowMap,Mt),hn.state.directionalShadowMap.length>0&&_e.setValue(F,"directionalShadowMap",hn.state.directionalShadowMap,Mt),hn.state.spotShadowMap.length>0&&_e.setValue(F,"spotShadowMap",hn.state.spotShadowMap,Mt),hn.state.pointShadowMap.length>0&&_e.setValue(F,"pointShadowMap",hn.state.pointShadowMap,Mt)),Z.isSkinnedMesh){_e.setOptional(F,Z,"bindMatrix"),_e.setOptional(F,Z,"bindMatrixInverse");let Ue=Z.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),_e.setValue(F,"boneTexture",Ue.boneTexture,Mt))}Z.isBatchedMesh&&(_e.setOptional(F,Z,"batchingTexture"),_e.setValue(F,"batchingTexture",Z._matricesTexture,Mt),_e.setOptional(F,Z,"batchingIdTexture"),_e.setValue(F,"batchingIdTexture",Z._indirectTexture,Mt),_e.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&_e.setValue(F,"batchingColorTexture",Z._colorsTexture,Mt));let In=Q.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&K.update(Z,Q,tn),(mi||zt.receiveShadow!==Z.receiveShadow)&&(zt.receiveShadow=Z.receiveShadow,_e.setValue(F,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&($e.envMapIntensity.value=B.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=zg()),mi){if(_e.setValue(F,"toneMappingExposure",R.toneMappingExposure),zt.needsLights&&rd($e,Hi),Rt&&Y.fog===!0&&xt.refreshFogUniforms($e,Rt),xt.refreshMaterialUniforms($e,Y,wt,kt,S.state.transmissionRenderTarget[A.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Ue=y,Ye=0;for(let ti of S.state.lightProbeGridArray)ti.texture!==null&&(Ue.textures[Ye]=ti.texture,Ue.min[Ye]=ti.boundingBox.min,Ue.max[Ye]=ti.boundingBox.max,Ue.resolution[Ye]=ti.resolution,Ye++);for(let ti in Ue)Ue[ti].length=Ye;$e.probesSH.value=Ue.textures,$e.probesMin.value=Ue.min,$e.probesMax.value=Ue.max,$e.probesResolution.value=Ue.resolution}Ls.upload(F,Fc(zt),$e,Mt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ls.upload(F,Fc(zt),$e,Mt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&_e.setValue(F,"center",Z.center),_e.setValue(F,"modelViewMatrix",Z.modelViewMatrix),_e.setValue(F,"normalMatrix",Z.normalMatrix),_e.setValue(F,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Ue=Y.uniformsGroups;for(let Ye=0,ti=Ue.length;Ye<ti;Ye++){let zc=Ue[Ye];Ut.update(zc,tn),Ut.bind(zc,tn)}}return tn}function rd(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function ad(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,B,Q){let Y=st.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),st.get(A.texture).__webglTexture=B,st.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let Q=st.get(A);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Q=0){$=A,z=B,G=Q;let Y=null,Z=!1,Rt=!1;if(A){let At=st.get(A);if(At.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(F.FRAMEBUFFER,At.__webglFramebuffer),rt.copy(A.viewport),_t.copy(A.scissor),yt=A.scissorTest,q.viewport(rt),q.scissor(_t),q.setScissorTest(yt),W=-1;return}else if(At.__webglFramebuffer===void 0)Mt.setupRenderTarget(A);else if(At.__hasExternalTextures)Mt.rebindTextures(A,st.get(A.texture).__webglTexture,st.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ne=A.depthTexture;if(At.__boundDepthTexture!==ne){if(ne!==null&&st.has(ne)&&(A.width!==ne.image.width||A.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(A)}}let It=A.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Rt=!0);let Ht=st.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ht[B])?Y=Ht[B][Q]:Y=Ht[B],Z=!0):A.samples>0&&Mt.useMultisampledRTT(A)===!1?Y=st.get(A).__webglMultisampledFramebuffer:Array.isArray(Ht)?Y=Ht[Q]:Y=Ht,rt.copy(A.viewport),_t.copy(A.scissor),yt=A.scissorTest}else rt.copy(Wt).multiplyScalar(wt).floor(),_t.copy(me).multiplyScalar(wt).floor(),yt=fe;if(Q!==0&&(Y=N),q.bindFramebuffer(F.FRAMEBUFFER,Y)&&q.drawBuffers(A,Y),q.viewport(rt),q.scissor(_t),q.setScissorTest(yt),Z){let At=st.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,At.__webglTexture,Q)}else if(Rt){let At=B;for(let It=0;It<A.textures.length;It++){let Ht=st.get(A.textures[It]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+It,Ht.__webglTexture,Q,At)}}else if(A!==null&&Q!==0){let At=st.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,At.__webglTexture,Q)}W=-1};function Bc(A){let B=st.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=O.textureFormatReadable(A.format),B.__typeReadable=O.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,Q,Y,Z,Rt,Ot,At=0){if(!(A&&A.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=st.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ot!==void 0&&(It=It[Ot],Array.isArray(It)&&(It=It[0])),It){q.bindFramebuffer(F.FRAMEBUFFER,It);try{let Ht=A.textures[At],ne=Ht.format,he=Ht.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+At);let Bt=Bc(Ht);if(Bt.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-Y&&Q>=0&&Q<=A.height-Z&&F.readPixels(B,Q,Y,Z,ft.convert(ne),ft.convert(he),Rt)}finally{let Ht=$!==null?st.get($).__webglFramebuffer:null;q.bindFramebuffer(F.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(A,B,Q,Y,Z,Rt,Ot,At=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=st.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ot!==void 0&&(It=It[Ot],Array.isArray(It)&&(It=It[0])),It)if(B>=0&&B<=A.width-Y&&Q>=0&&Q<=A.height-Z){q.bindFramebuffer(F.FRAMEBUFFER,It);let Ht=A.textures[At],ne=Ht.format,he=Ht.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+At);let Bt=Bc(Ht);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ue),F.bufferData(F.PIXEL_PACK_BUFFER,Rt.byteLength,F.STREAM_READ),F.readPixels(B,Q,Y,Z,ft.convert(ne),ft.convert(he),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let ze=$!==null?st.get($).__webglFramebuffer:null;q.bindFramebuffer(F.FRAMEBUFFER,ze);let Ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Kh(F,Ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ue),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Rt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ue),F.deleteSync(Ce),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Q=0){let Y=Math.pow(2,-Q),Z=Math.floor(A.image.width*Y),Rt=Math.floor(A.image.height*Y),Ot=B!==null?B.x:0,At=B!==null?B.y:0;Mt.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,Ot,At,Z,Rt),q.unbindTexture()},this.copyTextureToTexture=function(A,B,Q=null,Y=null,Z=0,Rt=0){let Ot,At,It,Ht,ne,he,Bt,ue,ze,Ce=A.isCompressedTexture?A.mipmaps[Rt]:A.image;if(Q!==null)Ot=Q.max.x-Q.min.x,At=Q.max.y-Q.min.y,It=Q.isBox3?Q.max.z-Q.min.z:1,Ht=Q.min.x,ne=Q.min.y,he=Q.isBox3?Q.min.z:0;else{let _e=Math.pow(2,-Z);Ot=Math.floor(Ce.width*_e),At=Math.floor(Ce.height*_e),A.isDataArrayTexture?It=Ce.depth:A.isData3DTexture?It=Math.floor(Ce.depth*_e):It=1,Ht=0,ne=0,he=0}Y!==null?(Bt=Y.x,ue=Y.y,ze=Y.z):(Bt=0,ue=0,ze=0);let Ae=ft.convert(B.format),Qe=ft.convert(B.type),zt;B.isData3DTexture?(Mt.setTexture3D(B,0),zt=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Mt.setTexture2DArray(B,0),zt=F.TEXTURE_2D_ARRAY):(Mt.setTexture2D(B,0),zt=F.TEXTURE_2D),q.activeTexture(F.TEXTURE0),q.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),q.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),q.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let hn=q.getParameter(F.UNPACK_ROW_LENGTH),ye=q.getParameter(F.UNPACK_IMAGE_HEIGHT),ki=q.getParameter(F.UNPACK_SKIP_PIXELS),tn=q.getParameter(F.UNPACK_SKIP_ROWS),Or=q.getParameter(F.UNPACK_SKIP_IMAGES);q.pixelStorei(F.UNPACK_ROW_LENGTH,Ce.width),q.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce.height),q.pixelStorei(F.UNPACK_SKIP_PIXELS,Ht),q.pixelStorei(F.UNPACK_SKIP_ROWS,ne),q.pixelStorei(F.UNPACK_SKIP_IMAGES,he);let mi=A.isDataArrayTexture||A.isData3DTexture,Hi=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let _e=st.get(A),$e=st.get(B),In=st.get(_e.__renderTarget),Ue=st.get($e.__renderTarget);q.bindFramebuffer(F.READ_FRAMEBUFFER,In.__webglFramebuffer),q.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ye=0;Ye<It;Ye++)mi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,st.get(A).__webglTexture,Z,he+Ye),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,st.get(B).__webglTexture,Rt,ze+Ye)),F.blitFramebuffer(Ht,ne,Ht+Ot,ne+At,Bt,ue,Bt+Ot,ue+At,F.DEPTH_BUFFER_BIT,F.NEAREST);q.bindFramebuffer(F.READ_FRAMEBUFFER,null),q.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||st.has(A)){let _e=st.get(A),$e=st.get(B);q.bindFramebuffer(F.READ_FRAMEBUFFER,P),q.bindFramebuffer(F.DRAW_FRAMEBUFFER,D);for(let In=0;In<It;In++)mi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_e.__webglTexture,Z,he+In):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,Z),Hi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.__webglTexture,Rt,ze+In):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$e.__webglTexture,Rt),Z!==0?F.blitFramebuffer(Ht,ne,Ht+Ot,ne+At,Bt,ue,Bt+Ot,ue+At,F.COLOR_BUFFER_BIT,F.NEAREST):Hi?F.copyTexSubImage3D(zt,Rt,Bt,ue,ze+In,Ht,ne,Ot,At):F.copyTexSubImage2D(zt,Rt,Bt,ue,Ht,ne,Ot,At);q.bindFramebuffer(F.READ_FRAMEBUFFER,null),q.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Hi?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(zt,Rt,Bt,ue,ze,Ot,At,It,Ae,Qe,Ce.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(zt,Rt,Bt,ue,ze,Ot,At,It,Ae,Ce.data):F.texSubImage3D(zt,Rt,Bt,ue,ze,Ot,At,It,Ae,Qe,Ce):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Rt,Bt,ue,Ot,At,Ae,Qe,Ce.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Rt,Bt,ue,Ce.width,Ce.height,Ae,Ce.data):F.texSubImage2D(F.TEXTURE_2D,Rt,Bt,ue,Ot,At,Ae,Qe,Ce);q.pixelStorei(F.UNPACK_ROW_LENGTH,hn),q.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ye),q.pixelStorei(F.UNPACK_SKIP_PIXELS,ki),q.pixelStorei(F.UNPACK_SKIP_ROWS,tn),q.pixelStorei(F.UNPACK_SKIP_IMAGES,Or),Rt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&F.generateMipmap(zt),q.unbindTexture()},this.initRenderTarget=function(A){st.get(A).__webglFramebuffer===void 0&&Mt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Mt.setTextureCube(A,0):A.isData3DTexture?Mt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Mt.setTexture2DArray(A,0):Mt.setTexture2D(A,0),q.unbindTexture()},this.resetState=function(){z=0,G=0,$=null,q.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var lt=(i=0,t=0,e=0)=>new V(i,t,e),ae=(i,t,e)=>Math.max(t,Math.min(e,i)),De=i=>(i=ae(i,0,1),i*i*(3-2*i)),Di=(i,t)=>Math.exp(-(i*i)/(t*t)),jt=Math.PI,Se=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},Pe=(i,t={})=>{let e=new Un(i);return e.colorSpace=un,e.anisotropy=8,Object.assign(e,t)},Jn=(i,t,e)=>{let n=new Un(i);return n.wrapS=n.wrapT=sn,n.repeat.set(t,e),n.anisotropy=4,n};function Qt(i,t=.25,e=0){let n=new We(Object.assign({roughness:.75,metalness:0},i));return n.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
      float rnd = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 2.6);
      float op = 0.45 + 0.55 * clamp((vec4(normal, 0.0) * viewMatrix).y * 0.6 + 0.5, 0.0, 1.0);
      outgoingLight += (mix(diffuseColor.rgb, vec3(1.0), 0.35)) * rnd * op * ${t.toFixed(3)};
      ${e?`float sch = 1.0 - clamp(length(reflectedLight.directDiffuse) * 0.9, 0.0, 1.0); outgoingLight += diffuseColor.rgb * vec3(1.0, 0.34, 0.2) * sch * ${e.toFixed(3)};`:""}
      #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"stof"+t+"_"+e,n}var ln=class{constructor(){this.p=[],this.c=[],this.i=[]}raster(t,e,n){let s=this.p.length/3,r=this.i.length;for(let a=0;a<=t;a++)for(let o=0;o<=e;o++){let c=n(a/t,o/e);this.p.push(c[0],c[1],c[2]),this.c.push(c[3],c[4],c[5])}for(let a=0;a<t;a++)for(let o=0;o<e;o++){let c=s+a*(e+1)+o,l=c+e+1;this.i.push(c,c+1,l,l,c+1,l+1)}return this.keer(s,r),this}keer(t,e){let n=this.p,s=this.i,r=[0,0,0],a=n.length/3-t;for(let c=t*3;c<n.length;c++)r[c%3]+=n[c]/a;let o=0;for(let c=e;c<s.length;c+=3){let[l,h,p]=[s[c],s[c+1],s[c+2]].map(m=>[n[m*3]-r[0],n[m*3+1]-r[1],n[m*3+2]-r[2]]);o+=l[0]*(h[1]*p[2]-h[2]*p[1])-l[1]*(h[0]*p[2]-h[2]*p[0])+l[2]*(h[0]*p[1]-h[1]*p[0])}if(o<0)for(let c=e;c<s.length;c+=3){let l=s[c];s[c]=s[c+1],s[c+1]=l}}lok(t,e,n,s,r,a,o=0,c=10){let l=t.length-1;return this.raster(l,c,(h,p)=>{let m=Math.round(h*l),d=t[Math.min(l,m+1)].clone().sub(t[Math.max(0,m-1)]).normalize(),_=s[m].clone().addScaledVector(d,-s[m].dot(d)).normalize(),x=d.clone().cross(_),g=p*jt*2,u=1+o*Math.cos(g*5+1),v=t[m].clone().addScaledVector(x,Math.cos(g)*e[m]*u).addScaledVector(_,Math.sin(g)*n[m]*u),E=De(h)*.8+.2*Math.max(0,Math.sin(g))-Math.max(0,-o*Math.cos(g*5+1))*2.2;return[v.x,v.y,v.z,...[0,1,2].map(y=>Math.max(0,r[y]+(a[y]-r[y])*E))]})}klaar(){let t=new Ee;return t.setAttribute("position",new $t(this.p,3)),t.setAttribute("color",new $t(this.c,3)),t.setIndex(this.i),t.computeVertexNormals(),kg(t),t}};function kg(i){let t=i.attributes.position,e=i.attributes.normal,n=new Map;for(let s=0;s<t.count;s++){let r=Math.round(t.getX(s)*2e4)+","+Math.round(t.getY(s)*2e4)+","+Math.round(t.getZ(s)*2e4);(n.get(r)||n.set(r,[]).get(r)).push(s)}for(let s of n.values()){if(s.length<2)continue;let r=lt();for(let a of s)r.add(lt(e.getX(a),e.getY(a),e.getZ(a)));r.normalize();for(let a of s)e.setXYZ(a,r.x,r.y,r.z)}}var Ne=i=>{let t=new Yt(i);return[t.r,t.g,t.b]},Zn=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function Tt(i,t,e,n,s,r){let a=new ce(t,e);return n&&a.position.set(...n),s&&a.scale.set(...s),r&&a.rotation.set(...r),a.castShadow=a.receiveShadow=!0,i.add(a),a}var Ni=new Ti(1,24,18),Fo={x:.735,y:.015,z:.335,r:.222};function Bo(i,t,e){let n=De((.12-t)/1.1),s=De((i+.1)/1),r=Math.abs(e),a=i*(.98-.06*n),o=t*1.06,c=e*(.955-.27*n*De(1-r*.35));a+=.075*n*s;let l=(p,m,d,_)=>Di(t-p,d)*Di(e-m,_)*s;a+=.19*l(-.215,0,.085,.085)+.075*l(-.08,0,.15,.07),a+=.055*(l(-.245,.085,.05,.05)+l(-.245,-.085,.05,.05)),a-=.085*(l(.03,.335,.17,.17)+l(.03,-.335,.17,.17))+.03*l(.06,0,.1,.12),a+=.035*l(.27,0,.12,.5);let h=l(-.3,.5,.2,.2)+l(-.3,-.5,.2,.2);return a+=.05*h,c+=Math.sign(e)*.04*h,a+=.05*l(-.5,0,.14,.22)+.075*l(-.86,0,.13,.2),a-=.02*l(-.68,0,.05,.16),[a,o,c]}function Dr(i,t){let e=i/1.06,n=t;for(let s=0;s<7;s++){let r=Math.sqrt(Math.max(.02,1-e*e-n*n)),a=Bo(r,e,n);e+=(i-a[1])*.9,n+=(t-a[2])*.9}return Bo(Math.sqrt(Math.max(.02,1-e*e-n*n)),e,n)[0]}function Hg(i){return Pe(Se(1024,512,(t,e,n)=>{t.fillStyle="#fbfaf6",t.fillRect(0,0,e,n);let s=118,r=e/2,a=n/2,o=t.createRadialGradient(r,a,s,r,a,300);o.addColorStop(0,"rgba(214,190,184,.5)"),o.addColorStop(.35,"rgba(230,214,208,.15)"),o.addColorStop(1,"rgba(235,170,160,.55)"),t.fillStyle=o,t.fillRect(0,0,e,n);let[c,l,h]=Ne(i).map(m=>Math.round(Math.pow(m,1/2.2)*255)),p=(m,d=1)=>`rgba(${[c,l,h].map(_=>ae(Math.round(_*m),0,255)).join()},${d})`;o=t.createRadialGradient(r,a+25,20,r,a,s),o.addColorStop(0,p(1.7)),o.addColorStop(.55,p(1.15)),o.addColorStop(.85,p(.72)),o.addColorStop(1,p(.3)),t.fillStyle=o,t.beginPath(),t.arc(r,a,s,0,7),t.fill();for(let m=0;m<90;m++){let d=m/90*jt*2+Math.sin(m*7)*.03,_=.62+.3*Math.abs(Math.sin(m*3.7));t.strokeStyle=m%2?p(1.9,.3):p(.5,.3),t.lineWidth=2.5,t.beginPath(),t.moveTo(r+Math.cos(d)*55,a+Math.sin(d)*55),t.lineTo(r+Math.cos(d)*s*_,a+Math.sin(d)*s*_),t.stroke()}t.strokeStyle=p(.22,.9),t.lineWidth=9,t.beginPath(),t.arc(r,a,s-3,0,7),t.stroke(),t.fillStyle="#0b0a12",t.beginPath(),t.arc(r,a,56,0,7),t.fill(),o=t.createLinearGradient(0,a-s,0,a),o.addColorStop(0,"rgba(0,0,0,.5)"),o.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=o,t.beginPath(),t.arc(r,a,s,jt,0),t.fill()}))}var Gg=()=>Pe(Se(256,256,i=>{let t=i.createLinearGradient(0,0,0,256);t.addColorStop(0,"#4a0d18"),t.addColorStop(1,"#7c1f2c"),i.fillStyle=t,i.fillRect(0,0,256,256),i.fillStyle="#e8737c",i.beginPath(),i.ellipse(128,250,82,92,0,0,7),i.fill(),i.fillStyle="rgba(160,40,54,.5)",i.fillRect(125,180,6,70),i.fillStyle="#fffdf6",i.beginPath(),i.roundRect(22,-20,212,88,22),i.fill(),i.strokeStyle="rgba(150,140,150,.35)",i.lineWidth=2;for(let e of[-60,-30,0,30,60])i.beginPath(),i.moveTo(128+e,0),i.lineTo(128+e,64),i.stroke()}));function Ou(i,t,e){let n=new xe,s={g:n},r=Ne(i.skin),a=Ne(i.blush),o=new ln;if(o.raster(84,64,(u,v)=>{let E=(u*2-1)*jt,y=v*jt,M=Math.sin(y)*Math.cos(E),S=Math.cos(y),f=Math.sin(y)*Math.sin(E),b=Bo(M,S,f),R=(M>0?1:0)*(Di(S+.28,.17)*(Di(f-.52,.19)+Di(f+.52,.19))*.62+Di(S+.22,.08)*Di(f,.1)*.42)+De((-S-.55)/.5)*.14;return[b[0]*t,b[1]*t,b[2]*t,...Zn(r,a,ae(R,0,1))]}),i.sproeten){let u=Ne(i.sproeten);[[-.2,.3],[-.27,.37],[-.2,.43],[-.29,.27],[-.33,.44],[-.25,.52],[-.15,.06],[-.19,-.05]].forEach(([v,E],y)=>{for(let M of y<6?[-1,1]:[1]){let S=E*M+(M<0?.015:0),f=Dr(v,S);o.raster(6,8,(b,w)=>{let R=w*jt*2,I=.017*b,L=v+Math.sin(R)*I,N=S+Math.cos(R)*I;return[(Dr(L,N)+.004)*t,L*t,N*t,...Zn(r,u,.75)]})}})}Tt(n,o.klaar(),e.huidKleur).castShadow=!1,Tt(n,new Ti(t*.9,16,12),new Re({colorWrite:!1,depthWrite:!1})).receiveShadow=!1;for(let u of[-1,1]){let v=new xe;v.position.set(-.06*t,-.09*t,u*.9*t),v.rotation.set(0,-u*.42,0),n.add(v),Tt(v,Ni,e.huid,[0,0,0],[.135*t,.215*t,.06*t]);let E=[],y=18;for(let M=0;M<=y;M++){let S=-1.9+M/y*4.6;E.push(lt(-Math.cos(S)*-.105*t,Math.sin(S)*.175*t*(S<0?.95:1),u*.045*t))}Tt(v,new hi(new Ei(E),30,.027*t,8),e.huid),Tt(v,Ni,e.blos,[0,-.01*t,u*.038*t],[.062*t,.105*t,.026*t])}let c=Qt({map:Hg(i.iris),roughness:.12,envMapIntensity:1.1},.05);s.ogen=[];for(let u of[-1,1]){let v=new xe;v.position.set(Fo.x*t,Fo.y*t,u*Fo.z*t),v.rotation.y=-u*.2,n.add(v);let E=Fo.r*t,y=Tt(v,new Ti(E,40,28),c);y.castShadow=!1;let M=new Re({color:"#fff"});Tt(v,Ni,M,[E*.945,E*.36,-E*.2],[E*.04,E*.125,E*.115],[0,.2,.36]).castShadow=!1,Tt(v,Ni,new Re({color:"#fff",transparent:!0,opacity:.65}),[E*.97,-E*.2,E*.22],[E*.03,E*.06,E*.055]).castShadow=!1;let S=new Ti(E*1.07,36,14,0,jt*2,0,jt/2),f=($,W,nt,rt,_t)=>{let yt=[];for(let et=0;et<=24;et++){let bt=nt+(rt-nt)*et/24;yt.push(lt(Math.cos(bt)*$,0,Math.sin(bt)*$))}return new hi(new Ei(yt),36,W,8)},b=new xe;if(v.add(b),Tt(b,S,e.lid),Tt(b,f(E*1.075,E*.062,-1.25,1.25),e.wimper,[0,-E*.01,0]).castShadow=!1,i.wimpers)for(let $ of[.62,.86,1.08]){let W=u*$;Tt(b,new Es(E*.045,E*.3,6),e.wimper,[Math.cos(W)*E*1.16,E*.07,Math.sin(W)*E*1.16],null,[Math.sin(W)*1.15,0,-Math.cos(W)*1.15]).castShadow=!1}let w=new xe;v.add(w),w.rotation.z=-.64;let R=Tt(w,S,e.lid);R.scale.y=-1,R.castShadow=!1,w.children[0].material=e.lidOm;let I=new ln,L=[],N=[],P=[],D=[];for(let $=0;$<=12;$++){let W=$/12,nt=u*(.14+W*.42),rt=.365+.05*Math.sin(W*jt*.8)-.045*W*W;L.push(lt((Dr(rt,nt)+.012)*t,rt*t,nt*t)),N.push(t*.043*Math.pow(Math.sin(jt*(.12+W*.86)),.7)*(1-W*.45)+1e-4),P.push(t*.026),D.push(lt(1,0,nt*.6))}let z=Ne(i.hair),G=Tt(n,I.lok(L,N,P,D,Zn(z,[0,0,0],.35),z,.06).klaar(),e.haar);G.castShadow=!1,s.ogen.push({kijk:y,lid:b,onder:w,br:G,s:u})}let l=20,h=6,p=new be(1,1,l,h);s.mond=Tt(n,p,Qt({map:Gg(),roughness:.45,side:Te},0)),s.mond.castShadow=!1;let m=[];for(let u=0;u<=44;u++)m.push(lt(u*.001,0,0));let d=new Ee,_=45,x=7;{let u=[];for(let v=0;v<_-1;v++)for(let E=0;E<x;E++){let y=v*(x+1)+E,M=y+x+1;u.push(y,y+1,M,M,y+1,M+1)}d.setIndex(u),d.setAttribute("position",new Fe(new Float32Array(_*(x+1)*3),3)),d.setAttribute("normal",new Fe(new Float32Array(_*(x+1)*3),3))}s.lip=Tt(n,d,e.lip),s.lip.castShadow=!1;let g="";return s.zetMond=(u,v)=>{let E=u.toFixed(2)+v.toFixed(2);if(E===g)return;g=E;let y=.255+.03*Math.max(0,u)-.06*v*(1-Math.max(0,u)*.6),M=-.475-v*.02,S=N=>u*.085*(N*N-.35),f=N=>M+S(N)+v*.045*(1-N*N),b=N=>M+S(N)-v*.23*Math.pow(Math.max(0,1-N*N),.62)-.004,w=p.attributes.position;for(let N=0,P=0;N<=h;N++)for(let D=0;D<=l;D++,P++){let z=D/l*2-1,G=N/h,$=f(z)+(b(z)-f(z))*G,W=z*y;w.setXYZ(P,(Dr($,W)+.019)*t,$*t,W*t)}w.needsUpdate=!0,p.computeVertexNormals();let R=d.attributes.position,I=d.attributes.normal,L=N=>{let P=N*jt*2,D=Math.cos(P),z=Math.sin(P)>0,G=z?f(D):b(D),$=D*y;return lt((Dr(G,$)+.02)*t,G*t,$*t)};for(let N=0,P=0;N<_;N++){let D=N/(_-1),z=L(D),G=L(D+.012).sub(L(D-.012)).normalize(),$=lt(1,0,z.z/t*.5).normalize(),W=G.clone().cross($).normalize(),nt=t*(.015+.012*v)*(Math.abs(Math.cos(D*jt*2))>.97?.75:1);for(let rt=0;rt<=x;rt++,P++){let _t=rt/x*jt*2,yt=W.clone().multiplyScalar(Math.cos(_t)).addScaledVector($,Math.sin(_t));R.setXYZ(P,z.x+yt.x*nt,z.y+yt.y*nt,z.z+yt.z*nt),I.setXYZ(P,yt.x,yt.y,yt.z)}}R.needsUpdate=I.needsUpdate=!0},Vg(n,i,t,e),s}function Vg(i,t,e,n){if(t.style==="kaal")return;let s=Ne(t.hairLicht),r=Ne(t.hair),a=Zn(r,[0,0,0],.45),o=new ln,c=7,l=()=>(c=c*16807%2147483647)/2147483647,h=(d,_)=>{let x=Bo(d.x,d.y,d.z);return lt(x[0],x[1],x[2]).multiplyScalar(e).addScaledVector(d,_*e)},p=d=>d.y>(d.x>0?.36+.2*De(d.x)-.1*De((Math.abs(d.z)-.3)/.5)*De(d.x*2):.36+d.x*1.15)-(Math.abs(d.z)>.8&&d.x>-.05&&d.x<.3?.42:0);o.raster(48,28,(d,_)=>{let x=(d*2-1)*jt,g=t.style==="kort"?0:-.02,u=_*jt,v=lt(Math.sin(u)*Math.cos(x),Math.cos(u),Math.sin(u)*Math.sin(x)),E=0;for(;!p(lt(v.x,v.y-.05+g,v.z).normalize())&&E++<60&&u>.02;)u-=.035,v=lt(Math.sin(u)*Math.cos(x),Math.cos(u),Math.sin(u)*Math.sin(x));let y=h(v,.028);return[y.x,y.y,y.z,...a]});let m=(d,_,x,g,u=7,v=.06,E=0)=>{let y=[],M=[],S=[],f=[];for(let w=0;w<=u;w++){let R=w/u,I=d.clone().lerp(_,R).normalize(),L=x(R),N=h(I,L);E&&N.add(lt(0,Math.sin(R*jt)*E*e,0)),y.push(N);let P=g*e*Math.min(1,.55+R*2.4)*Math.pow(1-R,.55)+v*g*e*(1-R)+1e-4;M.push(P),S.push(P*.5),f.push(I)}let b=.82+l()*.36;o.lok(y,M,S,f,r.map(w=>w*b),s.map(w=>w*b),.07,10)};if(t.style==="kort"){let d=lt(-.42,.9,.12).normalize(),_=230;for(let x=0;x<_;x++){let g=1-(x+.5)/_*1.75,u=x*2.39996,v=Math.sqrt(1-g*g),E=lt(v*Math.cos(u),g,v*Math.sin(u));if(!p(E))continue;let y=De((E.y-.45)/.4),M=E.clone().sub(d);M.addScaledVector(E,-M.dot(E)).normalize();let S=M.multiplyScalar(1-y*.35).add(lt(.35*y,0,.5*y+(l()-.5)*.5)).add(lt(0,-.55*(1-y),0));S.addScaledVector(E,-S.dot(E)).normalize();let f=(.3+.28*y)*(.8+l()*.45),b=De((E.x-.35)/.4)*y,w=E.clone().addScaledVector(S,f*(1-b*.25)),R=.05+y*(.13+l()*.1)+b*.12;m(E.clone().addScaledVector(S,-.08),w,I=>.015+R*Math.sin(Math.min(1,I*1.15)*jt*.62)+(1-y)*.02,.1+.05*y,7)}}else{let d=lt(-.86,.5,0).normalize();for(let _=0;_<54;_++){let x=(_+.5)/54*jt*2,g=.02,u,v=lt(-d.y,d.x,0),E=lt(0,0,1),y=v.multiplyScalar(-Math.cos(x)).addScaledVector(E,Math.sin(x));do g+=.03,u=d.clone().multiplyScalar(Math.cos(g)).addScaledVector(y,Math.sin(g));while(p(u)&&g<2.6);if(u=d.clone().multiplyScalar(Math.cos(g+.03)).addScaledVector(y,Math.sin(g+.03)),g<.25)continue;let M=I=>d.clone().multiplyScalar(Math.sin(I*g)).addScaledVector(u,Math.sin((1-I)*g)).normalize(),S=[],f=[],b=[],w=[];for(let I=0;I<=12;I++){let L=I/12*.97,N=M(L);S.push(h(N,.022+.035*Math.sin(L*jt)+.03*L+l()*.003));let P=e*(.105*Math.sin(ae(g*(1-L),0,1.5))+.03)*(L<.06?.4+L*10:1);f.push(P),b.push(P*.42),w.push(N)}let R=.85+l()*.3;o.lok(S,f,b,w,r.map(I=>I*R),s.map(I=>I*R),.06,10)}}if(Tt(i,o.klaar(),n.haar),t.band){let d=new ln,_=Ne(t.band),x=Ne(t.shirt);d.raster(80,14,(g,u)=>{let v=g*jt*2,E=u*jt*2,y=lt(Math.cos(v),.57-.06*Math.cos(v),Math.sin(v)*.97).normalize(),M=h(y,.078),S=Math.sign(Math.sin(E))*Math.pow(Math.abs(Math.sin(E)),.6)*.085,f=Math.sign(Math.cos(E))*Math.pow(Math.abs(Math.cos(E)),.6)*.026+Math.sin(u*90)*.0015;return M.addScaledVector(y,f*e),M.y+=S*e,M.x-=S*e*.12,[M.x,M.y,M.z,...Math.abs(S)<.022?x:_]}),Tt(i,d.klaar(),n.badstof)}}function pi(i,t,e,n,s){let r=new Ei(t),a=12,o=[],c=[],l=[];for(let h=0;h<=a;h++){let p=h/a;o.push(r.getPoint(p)),c.push(e*(1-.22*p)*(p>.9?Math.sqrt(Math.max(.02,1-((p-.9)/.1)**2)):1)*(1+.06*Di(p-.45,.08))),l.push(lt(.2,.3,1))}i.lok(o,c,c,l,n,s,0,10)}var dc=null;function Wg(){if(dc)return dc;let i=Fs[0],t=M=>M.slice(1).map((S,f)=>[...M[f],...S]),[e,n]=Ui,s=[[[e,n,0,21.6],[e-9,n+9,1,19]],[[e-5,n+7,9,15],[-3,48,21,11.8]],[[e-6,n+6,3,15.5],[-7,50,6,12.2]],[[e-6,n+6,-5,15.5],[-5,47,-9,11.8]],[[e-5,n+6,-11,14],[0,41,-23,10.2]],[[-7,50,6,11.8],[-8,62,7,10.4],[-3,75,7.5,9.6],[9,82,7,9.2],[21,77,6.5,8.6],[29,65,6,8]],[[-5,47,-9,11.4],[-5,60,-8.5,9.9],[1,71,-8.5,9.2],[12,76,-9,8.8],[22,70,-9.5,8.2],[28,58,-10,7.6]],[[0,41,-23,9.8],[-7,55,-31,8.4],[-11,71,-37,7.6],[-10,85,-41,6.7]]].flatMap(t),r=t([[-3,48,21,11.6],[-6,60,22.5,10.6],[-3,74,23,9.9],[5,86,21.8,9.2],[13,95,20.6,8.6],[19.2,102,20,8]]),a=t([[e-3,n+12,16,14.5],[46,36,28,12],[48.5,54,29.5,11.2],[47,71,26.5,10.7],[42,87,23,10],[35.6,102,20,9.2]]),o=(M,S,f,b)=>{let w=b[4]-b[0],R=b[5]-b[1],I=b[6]-b[2],L=M-b[0],N=S-b[1],P=f-b[2],D=ae((L*w+N*R+P*I)/(w*w+R*R+I*I),0,1);return Math.hypot(L-w*D,N-R*D,P-I*D)-b[3]-(b[7]-b[3])*D},c=(M,S,f)=>{let b=Math.max(f-Math.abs(M-S),0)/f;return Math.min(M,S)-b*b*f*.25},l=(M,S,f)=>-c(-M,-S,f),h=(M,S,f)=>{let b=11-9.6*De((S-34)/20),w=1e3,R=1e3,I=1e3;for(let L of s)w=c(w,o(M,S,f,L),b);for(let L of r)R=c(R,o(M,S,f,L),.5);for(let L of a)I=c(I,o(M,S,f,L),.5);return S>84&&(R=l(R,M-(i-.9),2.5),I=l(I,i+.9-M,2.5)),c(c(w,R,b),I,16-15.5*De((S-40)/25))},p=[-31,-30,-56],m=2.1,d=[48,73,53],_=(M,S,f)=>M+d[0]*(S+d[1]*f),x=new Float32Array(d[0]*d[1]*d[2]);for(let M=0;M<d[2];M++)for(let S=0;S<d[1];S++)for(let f=0;f<d[0];f++)x[_(f,S,M)]=h(p[0]+f*m,p[1]+S*m,p[2]+M*m);let g=[],u=[],v=[],E=new Int32Array(x.length).fill(-1);for(let M=0;M<d[2]-1;M++)for(let S=0;S<d[1]-1;S++)for(let f=0;f<d[0]-1;f++){let b=0,w=0,R=0,I=0,L=(_t,yt,et)=>x[_(f+_t,S+yt,M+et)],N=(_t,yt,et,bt,Lt,kt)=>{let wt=L(_t,yt,et),Gt=L(bt,Lt,kt);if(wt<0==Gt<0)return;let oe=wt/(wt-Gt);b+=_t+(bt-_t)*oe,w+=yt+(Lt-yt)*oe,R+=et+(kt-et)*oe,I++};for(let _t=0;_t<2;_t++)for(let yt=0;yt<2;yt++)N(0,_t,yt,1,_t,yt),N(_t,0,yt,_t,1,yt),N(_t,yt,0,_t,yt,1);if(!I)continue;let P=p[0]+(f+b/I)*m,D=p[1]+(S+w/I)*m,z=p[2]+(M+R/I)*m,G=.4,$,W,nt,rt;for(let _t=0;_t<2;_t++){$=h(P+G,D,z)-h(P-G,D,z),W=h(P,D+G,z)-h(P,D-G,z),nt=h(P,D,z+G)-h(P,D,z-G),rt=Math.hypot($,W,nt)||1;let yt=h(P,D,z);P-=$/rt*yt,D-=W/rt*yt,z-=nt/rt*yt}E[_(f,S,M)]=g.length/3,g.push(P,D,z),u.push($/rt,W/rt,nt/rt)}let y=(M,S,f,b,w)=>{M<0||S<0||f<0||b<0||(w?v.push(M,S,f,M,f,b):v.push(M,f,S,M,b,f))};for(let M=1;M<d[2]-1;M++)for(let S=1;S<d[1]-1;S++)for(let f=1;f<d[0]-1;f++){let b=x[_(f,S,M)]<0;b!==x[_(f+1,S,M)]<0&&y(E[_(f,S-1,M-1)],E[_(f,S,M-1)],E[_(f,S,M)],E[_(f,S-1,M)],b),b!==x[_(f,S+1,M)]<0&&y(E[_(f-1,S,M-1)],E[_(f-1,S,M)],E[_(f,S,M)],E[_(f,S,M-1)],b),b!==x[_(f,S,M+1)]<0&&y(E[_(f-1,S-1,M)],E[_(f,S-1,M)],E[_(f,S,M)],E[_(f-1,S,M)],b)}return dc={P:g,N:u,X:v}}function Xg(i,t){let{P:e,N:n,X:s}=Wg(),r=.001*t,a=[],o=[...n],c=[],l=[...s],h=Ne(i.skin),p=Zn(h,Ne(i.blush),.42),m=Zn(Zn(h,Ne(i.blush),.3),[1,1,1],.42),[d,_,x]=Fs;for(let u=0;u<e.length;u+=3){a.push((e[u]-Ui[0])*r,(e[u+1]-Ui[1])*r,e[u+2]*r);let v=Math.exp(-((e[u]-d)**2+(e[u+1]-_-5)**2+(e[u+2]-x)**2)/380),E=.45*Math.exp(-((e[u]+12)**2+(e[u+1]-74)**2+(e[u+2]-23)**2)/70),y=Math.min(1,v+E);c.push(...[0,1,2].map(M=>h[M]+(p[M]-h[M])*y))}for(let[u,v,E,y,M,S,f]of[[d-14.6,_+1.5,x+.6,2.1,7,5.4,-.62],[d+16.4,_,x+1,2.3,8,6.2,.3]]){let b=a.length/3,w=14,R=18;for(let I=0;I<=w;I++)for(let L=0;L<=R;L++){let N=I/w*jt,P=L/R*jt*2,D=Math.sin(N)*Math.cos(P),z=Math.cos(N),G=Math.sin(N)*Math.sin(P),$=Math.cos(f),W=Math.sin(f),nt=D*y,rt=z*M,_t=D/y,yt=z/M,et=Math.hypot(_t,yt,G/S);a.push((u-Ui[0]+nt*$-rt*W)*r,(v-Ui[1]+nt*W+rt*$)*r,(E+G*S)*r),o.push((_t*$-yt*W)/et,(_t*W+yt*$)/et,G/S/et),c.push(...m)}for(let I=0;I<w;I++)for(let L=0;L<R;L++){let N=b+I*(R+1)+L,P=N+R+1;l.push(N,N+1,P,P,N+1,P+1)}}let g=new Ee;return g.setAttribute("position",new $t(a,3)),g.setAttribute("normal",new $t(o,3)),g.setAttribute("color",new $t(c,3)),g.setIndex(l),g}var Fs=[27,96,20],Ui=[41,3];function Nr(i,t,e){if(e==="knijp")return Xg(i,t);let n=new ln,s=Ne(i.skin),r=Zn(s,Ne(i.blush),.35),a=.001*t,o=(c,l,h,p,m,d)=>n.raster(16,20,(_,x)=>{let g=_*jt,u=x*jt*2,v=.8,E=Math.sin(g),y=M=>Math.sign(M)*Math.abs(M)**v;return[(p+y(E*Math.cos(u))*c)*a,(m-y(Math.cos(g))*l)*a,(d+y(E*Math.sin(u))*h)*a,...s]});return e==="greep"?(o(15,41,30,-22,0,-4),[[-27,0],[-9,.08],[9,.1],[27,.16]].forEach(([c,l],h)=>{let p=[],m=[26,27,27,26][h];for(let d=0;d<=6;d++){let _=2.55-d/6*(3.55-l);p.push(lt(Math.cos(_)*m*a,(c+d*1.2)*a,Math.sin(_)*m*a))}pi(n,p,[9.2,10.3,10.6,9.8][h]*a,s,r)}),pi(n,[lt(-24*a,18*a,-24*a),lt(-8*a,33*a,-29*a),lt(12*a,42*a,-23*a),lt(25*a,45*a,-8*a)],11.5*a,s,r)):e==="boks"?(o(25,35,34,10,19,0),[[-25,.92],[-8.5,1],[8.5,1.02],[25,.96]].forEach(([c,l])=>pi(n,[lt(-4*a,36*a,c*a),lt(4*a,47*l*a,c*a),lt(24*a,49*l*a,c*a),lt(38*a,42*l*a,c*a),lt(40*a,27*a,c*a),lt(30*a,17*a,c*a),lt(18*a,18*a,c*a)],10.6*a,s,r)),pi(n,[lt(4*a,0,26*a),lt(20*a,10*a,36*a),lt(38*a,22*a,35*a),lt(50*a,30*a,20*a),lt(52*a,31*a,2*a)],11*a,s,r)):e==="wijs"?(o(15,38,33,0,22,0),pi(n,[lt(0,44*a,-24*a),lt(2*a,70*a,-26*a),lt(3*a,94*a,-27*a),lt(3*a,112*a,-27*a)],10.4*a,s,r),[[-7,1],[9,.96],[24,.86]].forEach(([c,l])=>pi(n,[lt(0,44*a,c*a),lt(12*a,64*l*a,c*a),lt(32*a,60*l*a,c*a),lt(34*a,40*a,c*a),lt(20*a,30*a,c*a)],9.8*a,s,r)),pi(n,[lt(4*a,8*a,-26*a),lt(20*a,22*a,-32*a),lt(35*a,36*a,-18*a),lt(40*a,44*a,-2*a)],11*a,s,r)):(o(15,38,33,0,22,0),[[-24,.86],[-8,1],[9,.96],[24,.78]].forEach(([c,l])=>pi(n,[lt(0,44*a,c*a),lt(4*a,(44+22*l)*a,c*1.08*a),lt(17*a,(44+38*l)*a,c*1.04*a),lt(34*a,(44+43*l)*a,c*.96*a)],9.6*a,s,r)),pi(n,[lt(4*a,8*a,-26*a),lt(16*a,24*a,-40*a),lt(28*a,42*a,-38*a),lt(36*a,54*a,-30*a)],11*a,s,r)),n.klaar()}function fc(i,t,e){let n=new xe,s=.225*t,r=-.072*t,a=E=>.0385*t*(.74+.36*Math.sin(ae((E-.12)/.9,0,1)*jt*.8))*Math.pow(Math.sin(jt*ae(.075+E*.86,0,1)),.36),o=E=>.012*t*Math.max(0,E-.7)**2*6,c=Ne("#ffffff"),l=Ne(i.shoe),h=Zn(l,[0,0,.02],.45),p=Ne(i.zool),m=new ln,d=E=>t*(.03+.056*De(1-(E-.02)/.62)+.012*Math.sin(E*jt))*Math.pow(Math.sin(jt*ae(.06+E*.91,0,1)),.42),_=(E,y)=>(M,S)=>{let f=M*jt*2,b=(1-Math.cos(f))/2;return[b,Math.sign(Math.sin(f))*(a(b)+y)]};m.raster(56,10,(E,y)=>{let[M,S]=_(0,.0035*t)(E),f=[[0,0],[.9,0],[1,.1],[1.03,.3],[1,.33],[1.02,.45],[1.05,.75],[1,1],[.93,1.06],[.5,1.06],[0,1.06]][Math.round(y*10)],b=r+((M-.5)*(f[0]>.9,f[0])+.5)*s,w=-.072*t+f[1]*.024*t+o(M),R=y<.35?p:y<.5?l:c;return[b,w,S*f[0],...R]});let x=new ln;x.raster(40,26,(E,y)=>{let M=E,S=y*jt,f=d(M),b=a(M)*1,w=.72,R=Math.cos(S),I=Math.sin(S),L=Math.pow(I,w)*f,N=Math.sign(R)*Math.pow(Math.abs(R),w)*b*(1-.16*I*I),P=l,D=Math.abs(R)>.3&&I>.25;return M>.83?P=Zn(l,c,.92):M<.13?P=h:(D&&(M-I*.16>.3&&M-I*.16<.36||M-I*.16>.41&&M-I*.16<.47)||M>.42&&M<.8&&I>.93)&&(P=c),[r+(.012+M*.976)*s,-.049*t+L+o(M),N,...P]}),Tt(n,m.klaar(),e.zool),Tt(n,x.klaar(),e.schoen);let g=new ln,u=Ne(i.veter);for(let E=0;E<5;E++){let y=.45+E*.067,M=-.049*t+d(y)+o(y)+.0025*t,S=a(y)*.46,f=[],b=[],w=[];for(let R=0;R<=8;R++){let I=R/8*2-1;f.push(lt(r+(y+I*.012*(E%2?1:-1))*s,M-Math.abs(I)**2.4*.0085*t,I*S)),b.push(.0034*t),w.push(lt(0,1,0))}g.lok(f,b,b,w,u,u,0,8)}for(let E of[-1,1]){let y=[],M=[],S=[];for(let f=0;f<=14;f++){let b=f/14*jt*2;y.push(lt(r+.45*s+Math.sin(b)*.006*t,.012*t+Math.sin(b)*.008*t,E*(.013-.013*Math.cos(b))*t)),M.push(.0024*t),S.push(lt(1,.3,0))}g.lok(y,M,M,S,u,u,0,6)}Tt(n,g.klaar(),e.badstof);let v=Tt(n,new mn(.036*t,.0105*t,10,28),e.kraag,[-.003*t,.012*t,0],[1.12,.98,1.1],[jt/2,.16,0]);return v.castShadow=!1,n}function Bu(i,t,e,n){let s=new xe,r=new ln,a=Ne(i.racket),o=Ne("#ffffff"),c=Ne("#15163c"),l=t,h=.105*l,p=.13*l;r.raster(80,8,(u,v)=>{let E=u*jt*2,y=v*jt*2,M=Math.sin(E)*p*(Math.sin(E)<0?1.03:1),S=Math.cos(E)*h,f=lt(0,Math.sin(E)/p,Math.cos(E)/h).normalize(),b=.0068*l,w=Math.sin(y)*.0098*l,R=Math.cos(y)*b,I=Math.abs(Math.cos(E)),L=I>.86&&Math.sin(E)>-.2?o:Math.sin(E)<-.75?c:a;return[w,e+M+f.y*R,S+f.z*R,...L]});let m=(u,v,E,y,M,S=8)=>r.raster(S,14,(f,b)=>{let w=b*jt*2,R=(E+(y-E)*f)*l;return[Math.cos(w)*R,(u+(v-u)*f)*l,-Math.sin(w)*R,...M(f)]});m(.095,.335,.0055,.0055,u=>u<.2?c:u>.55&&u<.72?a:o,24),m(.335,.368,.0055,.0095,()=>c),m(.075,.1,.0165,.0075,()=>a),Tt(s,r.klaar(),n.lak),Tt(s,new Ve(.0165*l,.0185*l,.165*l,18,40),n.grip,[0,-.006*l,0]),Tt(s,new Ve(.021*l,.0205*l,.012*l,18),n.lakDonker,[0,-.092*l,0]);let d=Pe(Se(512,640,(u,v,E)=>{u.clearRect(0,0,v,E),u.strokeStyle="rgba(255,255,255,1)",u.lineWidth=4.2;let y=21,M=22;for(let S=1;S<y;S++){let f=S/y*v;u.beginPath(),u.moveTo(f,0),u.lineTo(f,E),u.stroke()}for(let S=1;S<M;S++){let f=S/M*E;u.beginPath(),u.moveTo(0,f),u.lineTo(v,f),u.stroke()}u.globalAlpha=.5,u.fillStyle=i.racket,u.font='900 190px "Lilita One",Arial',u.textAlign="center",u.fillText("LR",v/2,E/2+66)})),_=Tt(s,new Zi(1,48),new We({map:d,transparent:!0,side:Te,depthWrite:!1,roughness:.4,emissive:"#fff",emissiveMap:d,emissiveIntensity:.25}),[0,e,0],[h*.99,p*.99,1],[0,jt/2,0]);_.castShadow=!1;let x=[];for(let u=-4;u<=4;u++){let v=u/5*h,E=p*Math.sqrt(1-(v/h)**2);x.push(v,E)}let g=new ln;for(let u=0;u<x.length;u+=2)g.raster(1,4,(v,E)=>{let y=E*jt*2;return[Math.cos(y)*.001*l,e+(v*2-1)*x[u+1],x[u]+Math.sin(y)*.001*l,1,1,1]});return Tt(s,g.klaar(),n.snaar),s}var on={onder:.0135,rand:.0768,r:i=>.0126+.0206*(.72*i+.28*i*i)},Us=16;function qg(i){let t=[],e=[],n=[],{onder:s,rand:r,r:a}=on,o=r-s,c=.0011,l=(_,x)=>{let g=_/(jt*2)*Us%1,u=Math.sin(jt*((g+1)%1)),v=Math.max(0,x-.4)/.6,E=a(x)+c*u*v;return lt(Math.cos(_)*E,s+o*x+.0017*(u-.6)*v**3,Math.sin(_)*E)},h=(_,x,g,u,v)=>{let E=t.length/3,y=6;for(let M=0;M<=x;M++){let S=M/x,f=_(S),b=_(Math.min(1,S+.004)).sub(_(Math.max(0,S-.004))).normalize(),w=lt(f.x,0,f.z).normalize();w.addScaledVector(b,-w.dot(b)).normalize();let R=b.clone().cross(w),I=typeof g=="function"?g(S):g,L=typeof u=="function"?u(S):u;for(let N=0;N<=y;N++){let P=N/y*jt*2,D=Math.cos(P),z=Math.sin(P);t.push((f.x+R.x*D*I+w.x*z*L)*i,(f.y+R.y*D*I+w.y*z*L)*i,(f.z+R.z*D*I+w.z*z*L)*i);let G=R.clone().multiplyScalar(D/I).addScaledVector(w,z/L).normalize();e.push(G.x,G.y,G.z)}}for(let M=0;M<x;M++)for(let S=0;S<y;S++){let f=E+M*(y+1)+S,b=f+y+1;n.push(f,b,f+1,b,b+1,f+1)}},p=jt*2/Us;for(let _=0;_<Us;_++){h(x=>l(_*p,x),22,x=>.00115-5e-4*x,x=>.00105-4e-4*x);for(let x of[.2,.4,.6,.8])h(g=>l((_+x)*p,.435+.565*g),9,34e-5,36e-5)}let m=(_,x,g)=>h(u=>l(u*jt*2,_),Us*7,x,g);for(let _ of[.13,.235,.335])m(_,55e-5,5e-4);m(.03,.0016,.0011),m(.43,.0011,8e-4);for(let _=1;_<=13;_++)m(.43+_*.0405,4e-4,36e-5);m(1,85e-5,75e-5);let d=new Ee;return d.setAttribute("position",new $t(t,3)),d.setAttribute("normal",new $t(e,3)),d.setIndex(n),d}var zn={g:5.3,lang:.62,rx:i=>.158+.43*i-.15*i*i,rz:i=>.187+.4*i-.17*i*i};function Fu(i,t){let e=i.attributes.position,n=new Float32Array(e.count*3);for(let s=0;s<e.count;s++){let r=e.getX(s),a=e.getY(s),o=e.getZ(s),c=(a/t-on.onder)/(on.rand-on.onder),l=ae(c,0,1),h=l*zn.lang,p=on.r(l)*t*zn.g;n[s*3]=r*(zn.rx(h)/p-1),n[s*3+1]=on.onder*t+c*zn.lang/zn.g-a,n[s*3+2]=o*(zn.rz(h)/p-1)}return i.morphTargetsRelative=!0,i.morphAttributes.position=[new $t(n,3)],i}var Oo=null;function Os(i){let t=new xe,e=[];for(let x=0;x<=18;x++){let g=x/18;e.push(new Dt(on.r(g)*i,(on.onder+(on.rand-on.onder)*g)*i))}let n=Pe(Se(1024,512,(x,g,u)=>{x.clearRect(0,0,g,u),x.fillStyle="rgba(255,255,255,.62)",x.fillRect(0,0,g,u*.57),x.fillStyle="rgba(255,255,255,.16)",x.fillRect(0,u*.57,g,u*.43),x.fillStyle="#fff";for(let v=0;v<Us;v++){let E=(v+.5)/Us*g;x.beginPath(),x.moveTo(E-6,0),x.lineTo(E+6,0),x.lineTo(E+13,u),x.lineTo(E-13,u),x.fill()}for(let[v,E]of[[1,16],[.43,16],[.335,9],[.235,9],[.13,9],[.03,22]])x.fillRect(0,(1-v)*u-(v<1?E/2:0),g,E);x.globalAlpha=.8;for(let v=1;v<13;v+=2)x.fillRect(0,(.57-v*.0405)*u,g,5)})),s=Tt(t,new Wn(e,40),new We({map:n,transparent:!0,side:Te,roughness:.35,emissive:"#fff",emissiveMap:n,emissiveIntensity:.2}));s.renderOrder=3;let r=new xe;t.add(r),Oo=Oo||{};let a=new wi({color:"#ffffff",roughness:.34,sheen:.3,sheenColor:"#ffffff",emissive:"#f4f6ff",emissiveIntensity:.13,envMapIntensity:1.1}),o=Tt(r,Oo[i]=Oo[i]||Fu(qg(i),i),a),c=new ce(Fu(new Wn(e.slice(8).map(x=>new Dt(x.x+3e-4*i,x.y)),48),i),new We({color:"#ffffff",transparent:!0,opacity:.2,side:Te,depthWrite:!1,roughness:.3}));c.renderOrder=3,r.add(c);let l=new xe;t.add(l);let h=[[0,-.0118]];for(let x=1;x<=16;x++){let g=x/16*jt/2;h.push([Math.sin(g)**.92*.01315,.0012-Math.cos(g)*.013])}h.push([.0132,.0045],[.01315,.0082],[.013,.0096]);let p=Jn(Se(128,128,x=>{x.fillStyle="#808080",x.fillRect(0,0,128,128);let g=11,u=()=>(g=g*16807%2147483647)/2147483647;for(let v=0;v<900;v++){let E=105+u()*60|0;x.fillStyle=`rgba(${E},${E},${E},.6)`,x.beginPath(),x.arc(u()*128,u()*128,.8+u()*1.6,0,7),x.fill()}}));p.wrapS=p.wrapT=sn,p.repeat.set(5,2),Tt(l,new Wn(h.map(x=>new Dt(x[0]*i,x[1]*i)),48),new wi({color:"#f7f1e2",roughness:.52,bumpMap:p,bumpScale:.35,clearcoat:.22,clearcoatRoughness:.45}));let m=[[.0129,.008],[.0137,.0083],[.01385,.0088],[.01385,.0131],[.0137,.0136],[.0127,.0139],[.0108,.0141],[0,.0141]];Tt(l,new Wn(m.map(x=>new Dt(x[0]*i,x[1]*i)),48),new wi({color:"#0f8f45",roughness:.4,clearcoat:.4,clearcoatRoughness:.3}));let d=new mn(1,.075,10,56);d.rotateX(jt/2);let _=Tt(t,d,new wi({color:"#0f8f45",roughness:.4,clearcoat:.4,clearcoatRoughness:.3}),[0,(on.onder+.001)*i,0],[(zn.rx(0)+.004)/zn.g,.32/zn.g,(zn.rz(0)+.004)/zn.g]);return _.visible=!1,r.visible=!1,t.userData={dans:x=>{o.morphTargetInfluences[0]=c.morphTargetInfluences[0]=x,_.visible=x>.85},lod:x=>{s.visible=!x,r.visible=x},dop:l},t}var zu=Se(64,64,i=>{i.fillStyle="#808080",i.fillRect(0,0,64,64);for(let t=0;t<64;t+=8)for(let e=0;e<64;e+=8)i.fillStyle=(t+e)/8%2?"#5c5c5c":"#a8a8a8",i.beginPath(),i.arc(t+4,e+4,2.6,0,7),i.fill()}),zo=Se(64,16,i=>{let t=i.createLinearGradient(0,0,64,0);for(let e=0;e<=8;e++)t.addColorStop(e/8,e%2?"#fff":"#444");i.fillStyle=t,i.fillRect(0,0,64,16)}),ku=Se(64,256,i=>{i.fillStyle="#999",i.fillRect(0,0,64,256);for(let t=-64;t<300;t+=32){let e=i.createLinearGradient(0,t,0,t+12);e.addColorStop(0,"#111"),e.addColorStop(1,"#bbb"),i.fillStyle=e,i.beginPath(),i.moveTo(0,t),i.lineTo(64,t+32),i.lineTo(64,t+42),i.lineTo(0,t+10),i.fill()}});function Hu(i,t){return Pe(Se(2048,1024,(e,n,s)=>{let r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,i.shirt),r.addColorStop(.6,i.shirt),r.addColorStop(1,i.shirt2),e.fillStyle=r,e.fillRect(0,0,n,s),e.globalAlpha=.55,e.fillStyle=i.shirt2;for(let a of[512,1536])for(let o of[-1,1])for(let c=0;c<4;c++){e.beginPath();let l=560+c*105,h=330-c*36;e.moveTo(a+o*520,l-190),e.lineTo(a+o*(520-h),l+10),e.lineTo(a+o*(520-h),l+40),e.lineTo(a+o*520,l-120),e.fill()}e.globalAlpha=1;for(let a of[0,1024,2048]){e.fillStyle=i.shirt2,e.beginPath(),e.moveTo(a-70,0),e.quadraticCurveTo(a-40,500,a-96,s),e.lineTo(a+96,s),e.quadraticCurveTo(a+40,500,a+70,0),e.fill(),e.strokeStyle="#fff",e.lineWidth=12;for(let o of[-1,1])e.beginPath(),e.moveTo(a+o*72,0),e.quadraticCurveTo(a+o*42,500,a+o*98,s),e.stroke()}if(e.fillStyle="#fff",e.fillRect(0,s-26,n,9),e.textAlign="center",t){let o=330*t.height/t.width;e.drawImage(t,1536-330/2,262,330,o),e.drawImage(t,322,215,380,380*t.height/t.width)}e.font='900 330px "Lilita One",Arial',e.lineWidth=26,e.lineJoin="round",e.strokeStyle=i.shirt2,e.strokeText(i.num,512,740),e.fillText(i.num,512,740)}))}var Gu=i=>Pe(Se(512,256,(t,e,n)=>{t.fillStyle=i.broek,t.fillRect(0,0,e,n);for(let s of[0,512])t.fillStyle=i.shirt,t.fillRect(s-34,0,68,n),t.fillStyle="#fff",t.fillRect(s-42,0,9,n),t.fillRect(s+33,0,9,n);t.fillStyle="rgba(255,255,255,.16)",t.fillRect(0,n-26,e,4),t.fillStyle="rgba(0,0,0,.25)",t.fillRect(0,n-9,e,9)})),Vu=i=>Pe(Se(64,256,(t,e,n)=>{t.fillStyle="#fff",t.fillRect(0,0,e,n),t.fillStyle=i.shirt,t.fillRect(0,34,e,22),t.fillRect(0,68,e,10)}));function Wu(i){let t=new xe,e=Qt({color:"#5cc0ff",roughness:.8},.35),n=Qt({color:"#2b8fe0",roughness:.8,side:Te},.3),s=Qt({color:"#eaf6ff",roughness:.85},.3),r=Qt({color:"#f5a623",roughness:.5},.15),a=Qt({color:"#1d1d55",roughness:.2},.1),o=(l,h,p,m=t)=>Tt(m,Ni,l,h.map(d=>d*i),p.map(d=>d*i));o(e,[0,0,0],[.95,.68,.64]),o(s,[.12,-.16,0],[.76,.56,.56]),o(e,[.78,.5,0],[.54,.52,.52]);for(let l of[-1,1]){o(a,[1.13,.62,l*.3],[.12,.14,.1]);let h=o(s,[1.22,.67,l*.33],[.04,.045,.035]);h.castShadow=!1}Tt(t,new Es(.17*i,.5*i,12),r,[1.45*i,.42*i,0],null,[0,0,-jt/2]);for(let l of[-1,0,1])Tt(t,Ni,n,[-1.12*i,.14*i,l*.13*i],[.5*i,.07*i,.16*i],[0,l*.3,-.22]);let c=[-1,1].map(l=>{let h=new xe;return h.position.set(-.05*i,.3*i,l*.42*i),t.add(h),o(n,[-.08,0,l*.62],[.5,.09,.74],h),o(e,[.02,.05,l*.4],[.36,.08,.45],h),{o:h,s:l}});return{g:t,vleugels:c}}var ko=Math.PI,_n=ko/180,Nt=1.22;function Zu(i,t=0,e=2){let n=.42+t,s=i.voor.clone().multiplyScalar(Math.sin(n)).add(lt(0,Math.cos(n),0)),r=i.voor.clone().multiplyScalar(-Math.cos(n)).add(lt(0,Math.sin(n),0));return{p:i.tip.clone().addScaledVector(r,-on.r(.93)*e).addScaledVector(s,-(on.onder+(on.rand-on.onder)*.93)*e-.02),dir:s.negate()}}var pc=.34*Nt,mc=.335*Nt,gc=.225*Nt,_c=.215*Nt,Yg=.075*Nt,Zg=.71*Nt,Xu=.078*Nt,qu=.142*Nt,Jg=.36*Nt,$n=.172*Nt,xc=.49*Nt,yc=.034*Nt;function Ju(i){let t=i.length,e=i[0][1].length,n=i.map(r=>r[0]),s=[];for(let r=0;r<e;r++){let a=i.map(l=>l[1][r]),o=[],c=[];for(let l=0;l<t-1;l++)o.push((a[l+1]-a[l])/(n[l+1]-n[l]));for(let l=0;l<t;l++){if(l===0||l===t-1||o[l-1]*o[l]<=0){c.push(0);continue}let h=n[l]-n[l-1],p=n[l+1]-n[l],m=2*p+h,d=p+2*h;c.push((m+d)/(m/o[l-1]+d/o[l]))}s.push({y:a,s:c})}return r=>{if(r<=n[0])return s.map(p=>p.y[0]);if(r>=n[t-1])return s.map(p=>p.y[t-1]);let a=0;for(;r>n[a+1];)a++;let o=n[a+1]-n[a],c=(r-n[a])/o,l=c*c,h=l*c;return s.map(({y:p,s:m})=>(2*h-3*l+1)*p[a]+(h-2*l+c)*o*m[a]+(3*l-2*h)*p[a+1]+(h-l)*o*m[a+1])}}function vc(i,t,e,n,s){let r=t.clone().sub(i),a=r.length();r.normalize(),a=ae(a,Math.abs(e-n)+.02,(e+n)*.995);let o=i.clone().addScaledVector(r,a),c=(e*e-n*n+a*a)/(2*a),l=Math.sqrt(Math.max(0,e*e-c*c)),h=s.clone().addScaledVector(r,-s.dot(r)).normalize();return{mid:i.clone().addScaledVector(r,c).addScaledVector(h,l),end:o}}var Mc=class{constructor(t,e,n=0,s=3,r=16){this.plat=n,this.n=e+s*2,this.r=e,this.cap=s,this.seg=r;let a=this.g=new Ee,o=this.n*(r+1),c=[];a.setAttribute("position",this.p=new Fe(new Float32Array(o*3),3)),a.setAttribute("normal",this.q=new Fe(new Float32Array(o*3),3));let l=new Float32Array(o*2);for(let h=0;h<this.n;h++)for(let p=0;p<=r;p++){let m=(h*(r+1)+p)*2;l[m]=p/r,l[m+1]=1-ae((h-s)/(e-1),0,1)}a.setAttribute("uv",new Fe(l,2));for(let h=0;h<this.n-1;h++)for(let p=0;p<r;p++){let m=h*(r+1)+p,d=m+r+1;c.push(m,m+1,d,d,m+1,d+1)}a.setIndex(c),this.mesh=new ce(a,t),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1}update(t,e,n,s){let{cap:r,seg:a,r:o}=this,c=[],l=[],h=[],p=t[1].clone().sub(t[0]).normalize(),m=t[o-1].clone().sub(t[o-2]).normalize();for(let x=0;x<r;x++){let g=x/r*Math.PI/2;c.push(t[0].clone().addScaledVector(p,-Math.cos(g)*e[0]*(this.plat>1?.04:1))),l.push(Math.sin(g)*e[0]),h.push(-Math.cos(g))}for(let x=0;x<o;x++)c.push(t[x]),l.push(e[x]),h.push(0);for(let x=r-1;x>=0;x--){let g=x/r*Math.PI/2;c.push(t[o-1].clone().addScaledVector(m,Math.cos(g)*e[o-1]*(this.plat?.04:1))),l.push(Math.sin(g)*e[o-1]),h.push(Math.cos(g))}let d=n?n.clone():Math.abs(p.y)<.9?lt(0,1,0):lt(1,0,0),_=0;for(let x=0;x<c.length;x++){let g=x<r?p:x>=r+o?m:c[Math.min(x+1,r+o-1)].clone().sub(c[Math.max(x-1,r)]).normalize();d=d.clone().addScaledVector(g,-d.dot(g)).normalize();let u=g.clone().cross(d),v=Math.sqrt(1-h[x]*h[x]);for(let E=0;E<=a;E++){let y=E/a*Math.PI*2,M=Math.cos(y),S=Math.sin(y),f=d.x*M+u.x*S,b=d.y*M+u.y*S,w=d.z*M+u.z*S,R=l[x]+(s?s(ae((x-r)/(o-1),0,1),y)*(l[x]/(e[ae(x-r,0,o-1)]||1)):0);this.p.setXYZ(_,c[x].x+f*R,c[x].y+b*R,c[x].z+w*R),this.q.setXYZ(_++,f*v+g.x*h[x],b*v+g.y*h[x],w*v+g.z*h[x])}}this.p.needsUpdate=this.q.needsUpdate=!0,s&&this.vouw()}vouw(){let t=this.g,e=t.attributes.normal,n=this.seg+1;t.computeVertexNormals();for(let s=0;s<this.n;s++){let r=s*n,a=r+this.seg,o=e.getX(r)+e.getX(a),c=e.getY(r)+e.getY(a),l=e.getZ(r)+e.getZ(a),h=Math.hypot(o,c,l)||1;e.setXYZ(r,o/h,c/h,l/h),e.setXYZ(a,o/h,c/h,l/h)}}};function Fi(i,t,e,n,s=0,r=1){let a=i.distanceTo(t),o=t.distanceTo(e),c=a+o,l=.055*Nt,h=[],p=m=>m<a?i.clone().lerp(t,m/a):t.clone().lerp(e,(m-a)/o);for(let m=0;m<n;m++){let d=(s+(r-s)*m/(n-1))*c;if(Math.abs(d-a)<l){let _=(d-a+l)/(2*l),x=p(a-l),g=p(a+l);h.push(x.multiplyScalar((1-_)**2).addScaledVector(t,2*_*(1-_)).addScaledVector(g,_*_))}else h.push(p(d))}return h}var Kn=(i,t)=>Array.from({length:t},(e,n)=>{let s=n/(t-1)*(i.length-1),r=Math.min(i.length-2,Math.floor(s));return(i[r]+(i[r+1]-i[r])*De(s-r))*Nt}),Sc=class{constructor(t){let e=this.n=26,n=this.s=44,s=e*(n+1),r=new Float32Array(s*2),a=[],o=this.g=new Ee;o.setAttribute("position",this.p=new Fe(new Float32Array(s*3),3));for(let c=0;c<e;c++)for(let l=0;l<=n;l++){let h=c*(n+1)+l;r[h*2]=1-l/n,r[h*2+1]=c/(e-1)}for(let c=0;c<e-1;c++)for(let l=0;l<n;l++){let h=c*(n+1)+l,p=h+n+1;a.push(h,p,h+1,p,p+1,h+1)}o.setAttribute("uv",new Fe(r,2)),o.setIndex(a),this.mesh=new ce(o,t),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.W=Ju([[0,[.146,.124]],[.02,[.157,.134]],[.08,[.153,.13]],[.34,[.129,.108]],[.68,[.143,.107]],[.82,[.147,.097]],[.9,[.122,.08]],[.955,[.08,.062]],[1,[.05,.048]]])}update(t,e,n,s,r,a,o){let c=lt(),l=lt(),h=new Ge,p=lt(0,1,0).applyQuaternion(e),m=lt(0,1,0).applyQuaternion(s),d=0,_=t.distanceTo(n),x=t.clone().addScaledVector(p,_*.4),g=n.clone().addScaledVector(m,-_*.4);for(let E=0;E<this.n;E++){let y=E/(this.n-1),M=1-y,[S,f]=this.W(y),b=t.clone().multiplyScalar(M*M*M).addScaledVector(x,3*M*M*y).addScaledVector(g,3*M*y*y).addScaledVector(n,y*y*y);h.slerpQuaternions(e,s,De(y*1.15)),c.set(1,0,0).applyQuaternion(h),l.set(0,0,1).applyQuaternion(h);for(let w=0;w<=this.s;w++){let R=w/this.s*Math.PI*2-Math.PI/2,I=Math.cos(R),L=Math.sin(R),N=.86,P=Math.exp(-((y-.3)**2)/.035),D=P*(.0022+.011*Math.abs(r))*Math.sin(R*5+y*24*(r>=0?1:-1))+P*.012*Math.max(0,a)*Math.max(0,I)*Math.sin(y*46)+Math.exp(-y*16)*.0055*Math.sin(R*6+.7)*(1+o)+Math.exp(-((y-.77)**2)/.006)*.0035*Math.sin(R*4+y*40),z=f+D,G=S+D,$=Math.sign(I)*Math.abs(I)**N*z*Nt,W=Math.sign(L)*Math.abs(L)**N*G*Nt;this.p.setXYZ(d++,b.x+c.x*$+l.x*W,b.y+c.y*$+l.y*W,b.z+c.z*$+l.z*W)}}this.p.needsUpdate=!0,this.g.computeVertexNormals();let u=this.g.attributes.normal,v=this.s+1;for(let E=0;E<this.n;E++){let y=E*v,M=y+this.s,S=u.getX(y)+u.getX(M),f=u.getY(y)+u.getY(M),b=u.getZ(y)+u.getZ(M),w=Math.hypot(S,f,b)||1;u.setXYZ(y,S/w,f/w,b/w),u.setXYZ(M,S/w,f/w,b/w)}}},Yu={hip:-8,chest:-10,lean:13,side:0,cr:.07,air:0,rh:[.24,-.12,.02],rd:[.62,.75,-.2],rn:[1,0,0],lh:[.24,-.1,-.03],el:[-.35,-.8,.5],face:0},$g=i=>[i.hip,i.chest,i.lean,i.side,i.cr,i.air,...i.rh,...i.rd,...i.rn,...i.lh,...i.el,i.face];function bc(i){let t=Yu,e=i.map(([n,s])=>(t=Object.assign({},s.van==="vorige"?t:Yu,s),[n,$g(t)]));return Ju(e)}function Ec(i,t){let e=[[-99,i.x,i.z]],n={R:[],L:[]},s=(c,l,h,p)=>[c+h*p[0]*Nt,l+h*p[1]*Nt,p[2]||0],r=i.stance;for(let c of"RL")n[c].push({t0:-99,t1:-98,p:s(i.x,i.z,i.dir,r[c])});let a=c=>{let l=e.length-1;for(;l>0&&c<e[l][0];)l--;let h=e[l];if(h.length<6)return[h[1],h[2]];let p=De((c-h[0])/(h[5]-h[0]));return[h[1]+(h[3]-h[1])*p,h[2]+(h[4]-h[2])*p]};for(let c of t){let[l,h]=a(c.t0);if(e.push([c.t0,l,h,c.x,c.z,c.t1]),c.jump){for(let _ of"RL")n[_].push({t0:c.t0+.03,t1:c.t1+(_===c.last?.05:0),p:s(c.x,c.z,i.dir,c.stance[_]),h:.02});continue}let p=c.n,m=(c.t1-c.t0)/p,d=p%2?c.last:c.last==="R"?"L":"R";for(let _=0;_<p;_++){let x=c.t0+(_+1)*m,g=_>=p-2,u;if(g)u=s(c.x,c.z,i.dir,c.stance[d]);else{let[v,E]=a(Math.min(c.t1,x+m*.75));u=s(v,E,i.dir,[0,d==="R"?.1:-.1,c.yaw||0])}n[d].push({t0:x-m*.98,t1:x,p:u,h:c.h||.07}),d=d==="R"?"L":"R"}}return{rootAt:a,foot:(c,l)=>{let h=n[c],p=h.length-1;for(;p>0&&l<h[p].t0;)p--;let m=h[p];if(l>=m.t1||!p)return{x:m.p[0],z:m.p[1],yaw:m.p[2],y:0,sw:0};let d=h[p-1].p,_=(l-m.t0)/(m.t1-m.t0),x=De(_);return{x:d[0]+(m.p[0]-d[0])*x,z:d[1]+(m.p[1]-d[1])*x,yaw:d[2]+(m.p[2]-d[2])*x,y:Math.sin(_*Math.PI)*m.h*Nt,sw:Math.sin(_*Math.PI)}}}}var Oi=class{constructor(t,e,n,s,r){let a=this.sc=e.schaal||1;Object.assign(this,{c:e,dir:n,pose:s,feet:r});let o=m=>Qt(Object.assign({color:e.skin,roughness:.52,envMapIntensity:.7},m),.3,.13),c=(m,d)=>({bumpMap:Jn(zu,m,d),bumpScale:.55}),l=this.M={huid:o(),huidKleur:o({color:"#fff",vertexColors:!0}),lid:o({color:e.lid}),lidOm:o({side:Te}),blos:o({color:e.blush}),lip:o({color:e.lip,roughness:.42}),wimper:Qt({color:e.wimper,roughness:.5},0),haar:Qt({color:"#fff",vertexColors:!0,roughness:.46,envMapIntensity:.8},.22),badstof:Qt({color:"#fff",vertexColors:!0,roughness:.95},.3),zool:Qt({color:"#fff",vertexColors:!0,roughness:.6},.1),schoen:Qt({color:"#fff",vertexColors:!0,roughness:.42},.15),kraag:Qt({color:e.shirt2,roughness:.9},.2),lak:Qt({color:"#fff",vertexColors:!0,roughness:.2,metalness:.15},.12),lakDonker:Qt({color:"#15163c",roughness:.4},.1),snaar:new We({color:"#fff"}),grip:Qt({color:e.grip,roughness:.85,bumpMap:Jn(ku,1,1),bumpScale:2},.15),shirt:Qt(Object.assign({map:Hu(e,e.logo),roughness:.78},c(46,26)),.22),mouw:Qt(Object.assign({color:e.shirt,roughness:.78},c(16,8)),.22),boord:Qt({color:"#fff",roughness:.85},.2),broek:Qt(Object.assign({map:Gu(e),roughness:.85},c(20,10)),.3),zit:Qt({color:e.broek,roughness:.85},.3),binnen:Qt({color:"#0a0b2c"},0),sok:Qt({map:Vu(e),roughness:.95,bumpMap:Jn(zo,5,1),bumpScale:1.4},.3),polsband:Qt({color:"#fff",roughness:1,bumpMap:Jn(zo,1,8),bumpScale:1},.35)},h=this.root=new xe;h.scale.setScalar(a),t.add(h);let p=(m,d,_)=>{let x=new Mc(m,d,_);return h.add(x.mesh),x};this.torso=new Sc(l.shirt),h.add(this.torso.mesh),this.arm={R:p(l.huid,20),L:p(l.huid,20)},this.slv={R:p(l.mouw,10,1),L:p(l.mouw,10,1)},this.cuf={R:p(l.boord,5,2),L:p(l.boord,5,2)},this.leg={R:p(l.huid,24),L:p(l.huid,24)},this.shr={R:p(l.broek,14,1),L:p(l.broek,14,1)},this.sock={R:p(l.sok,10,2),L:p(l.sok,10,2)},this.wrist=p(l.polsband,4,2),this.neck=p(l.huid,5),this.kraag=Tt(h,new mn(.054*Nt,.0125*Nt,12,44),l.boord,null,[.98,1.08,1.15]),this.seat=Tt(h,Ni,l.zit,null,[.1*Nt,.105*Nt,.128*Nt]),this.shoe={R:fc(e,Nt,l),L:fc(e,Nt,l)},h.add(this.shoe.R,this.shoe.L),this.hand={R:new xe,L:new xe};for(let m of"RL"){h.add(this.hand[m]);let d=Tt(this.hand[m],Nr(e,Nt,m==="R"?"greep":"los"),l.huidKleur);m==="L"&&(this.los=d,this.knijp=Tt(this.hand[m],Nr(e,Nt,"knijp"),l.huidKleur),this.knijp.visible=!1,this.vuist=Tt(this.hand[m],Nr(e,Nt,"greep"),l.huidKleur),this.vuist.visible=!1,this.boks=Tt(this.hand[m],Nr(e,Nt,"boks"),l.huidKleur),this.boks.visible=!1)}if(this.racket=Bu(e,Nt,xc,l),h.add(this.racket),this.head=Ou(e,$n,l),h.add(this.head.g),this.head.g.scale.setScalar(e.hoofd||1),e.brace&&(this.brace=p(Qt({color:"#17171c",roughness:.92,bumpMap:Jn(zo,3,1),bumpScale:1.2},.3),14,1),this.knieschijf=Tt(h,new mn(.021*Nt,.0055*Nt,10,28),Qt({color:"#5a5a62",roughness:.6},.2))),e.vogel&&(this.vogel=Wu($n*.4),h.add(this.vogel.g)),e.style==="pony"){let m=Qt({color:e.hair,roughness:.46,envMapIntensity:.8},.22);this.tail=p(m,14),this.tp=null,this.strik=Tt(h,new mn(.024*Nt,.0105*Nt,12,24),Qt({color:e.shirt,roughness:.8},.25))}}solve(t){return this.wereld(this.lokaal(t))}wereld(t){let e=this.sc;if(e===1)return t;let n=r=>r.clone().multiplyScalar(e),s={};for(let r of"RL")s[r]={...t.F[r],x:t.F[r].x*e,y:t.F[r].y*e,z:t.F[r].z*e};return{...t,F:s,air:t.air*e,hipC:n(t.hipC),blade:n(t.blade),lhand:n(t.lhand),tip:n(t.tip)}}voet(t,e){let n=this.feet.foot(t,e);return this.sc===1?n:{...n,x:n.x/this.sc,z:n.z/this.sc}}lokaal(t){let e=this.pose(t),n=this.dir,s=new Ge().setFromAxisAngle(lt(0,1,0),n>0?0:Math.PI),r=(L,N,P)=>lt(L,N,P).multiplyScalar(Nt),[a,o,c,l,h,p]=e,[m,d]=this.feet.rootAt(t).map(L=>L/this.sc),_={R:this.voet("R",t),L:this.voet("L",t)},x=(_.L.x-_.R.x)*n,g=ae(x*9,-10,10)*Math.max(_.L.sw,_.R.sw),u=s.clone().multiply(new Ge().setFromEuler(new yn(l*_n*.4,a*_n,-c*_n*.35,"YXZ"))),v=s.clone().multiply(new Ge().setFromEuler(new yn(l*_n,(o+g)*_n,-c*_n,"YXZ"))),E=Zg-h*Nt,y=(pc+mc)*.985,M={};for(let L of"RL"){let N=_[L],P=L==="R"?1:-1,D=Math.max(0,(m-N.x)*n-.2*Nt),z=Math.max(0,(N.x-m)*n-.3*Nt);N.pitch=ae(D*1.9,0,1)*(1-N.sw*.3)+N.sw*.35+(p>.02?.5*ae(p/.12,0,1):0)-(N.sw>0?z*.8:0),M[L]=lt(N.x,Yg+N.y+p*Nt+Math.max(0,Math.sin(N.pitch))*.1*Nt,N.z);let G=lt(0,0,P*Xu).applyQuaternion(u),$=Math.hypot(N.x-m-G.x,N.z-d-G.z);E=Math.min(E,Math.sqrt(Math.max(.05,y*y-$*$))+M[L].y-p*Nt)}let S=lt(m,E+p*Nt,d),f={hipC:S,qh:u,qc:v,F:_,ank:M,leg:{},air:p};for(let L of"RL"){let N=lt(0,-.015*Nt,(L==="R"?1:-1)*Xu).applyQuaternion(u).add(S),P=lt(1,.1,L==="R"?.22:-.22).applyQuaternion(u.clone().slerp(s,.5)),D=vc(N,M[L],pc,mc,P);f.leg[L]=[N,D.mid,D.end]}let b=new Ge().slerpQuaternions(u,v,.6);f.top=S.clone().add(lt(0,Jg,0).applyQuaternion(b));let w=L=>lt(e[L],e[L+1],e[L+2]);f.draai=(o+g-a)*_n,f.buig=c*_n,f.shR=lt(-.005*Nt,-.055*Nt,qu).applyQuaternion(v).add(f.top),f.shL=lt(-.005*Nt,-.055*Nt,-qu).applyQuaternion(v).add(f.top);let R=vc(f.shR,w(6).multiplyScalar(Nt).applyQuaternion(v).add(f.shR),gc,_c,w(18).applyQuaternion(v)),I=vc(f.shL,w(15).multiplyScalar(Nt).applyQuaternion(v).add(f.shL),gc,_c,lt(-.3,-.8,-.45).applyQuaternion(v));f.armR=[f.shR,R.mid,R.end],f.armL=[f.shL,I.mid,I.end],f.rd=w(9).normalize().applyQuaternion(v);{let L=f.onder=R.end.clone().sub(R.mid).normalize(),N=Math.acos(ae(f.rd.dot(L),-1,1)),P=1.48,D=1.885;if(f.HOEK=N*57.3,N>P){let z=P+(D-P)*(1-Math.exp(-(N-P)/(D-P))),G=f.rd.clone().addScaledVector(L,-f.rd.dot(L));G.length()<.02&&G.set(0,0,1).applyQuaternion(v).addScaledVector(L,-L.z),G.normalize(),f.rd.copy(L).multiplyScalar(Math.cos(z)).addScaledVector(G,Math.sin(z))}}f.rn=w(12).applyQuaternion(v),f.rn.addScaledVector(f.rd,-f.rn.dot(f.rd)).normalize(),f.rack=R.end.clone().addScaledVector(R.end.clone().sub(R.mid).normalize(),.02*Nt);{let L=xc+yc,N=f.rd.clone(),P=f.rn.clone(),D=lt(N.x,0,N.z),z=lt();D.length()<.05&&D.set(0,0,.05).applyQuaternion(v).setY(0),D.normalize();let G=W=>{f.rd.copy(D).multiplyScalar(Math.sqrt(1-W*W)).y=W,f.rn.copy(P).addScaledVector(f.rd,-P.dot(f.rd)).normalize()},$=()=>(z.copy(f.rd).cross(f.rn),f.rack.y+L*f.rd.y-Math.hypot(.142*Nt*f.rd.y,.115*Nt*z.y));if($()<.03){let W=N.y,nt=.6;for(let rt=0;rt<16;rt++){let _t=(W+nt)/2;G(_t),$()<.03?W=_t:nt=_t}G(nt)}}f.blade=f.rack.clone().addScaledVector(f.rd,xc+yc),f.face=e[21],f.voor=lt(1,0,0).applyQuaternion(v),f.voor.y=0,f.voor.normalize();{let L=f.voor.clone().multiplyScalar(-.03).add(lt(0,-1,0)).normalize(),N=f.voor.clone().negate();N.addScaledVector(L,-N.dot(L)).normalize(),f.knijpQ=new Ge().setFromRotationMatrix(new le().makeBasis(N,L,N.clone().cross(L)))}return f.tip=I.end.clone().add(lt(Fs[0]-Ui[0],Fs[1]-Ui[1],Fs[2]).multiplyScalar(.001*Nt).applyQuaternion(f.knijpQ)),f.lhand=I.end.clone().addScaledVector(I.end.clone().sub(I.mid).normalize(),.055*Nt),f}apply(t,e,n){e=e.clone().divideScalar(this.sc);let s=this.lokaal(t),r=(y,M)=>{let S=y.clone().normalize(),f=M.clone().addScaledVector(S,-M.dot(S)).normalize();return new Ge().setFromRotationMatrix(new le().makeBasis(f,S,f.clone().cross(S)))};this.torso.update(s.hipC.clone().add(lt(0,-.055*Nt,0).applyQuaternion(s.qh)),s.qh,s.top,s.qc,s.draai,s.buig,ae((n>0?s.hipC.distanceTo(this.vh||s.hipC)/n:0)*.4,0,1.6)),this.vh=s.hipC.clone(),this.seat.position.copy(s.hipC).add(lt(0,-.035*Nt,0).applyQuaternion(s.qh)),this.seat.quaternion.copy(s.qh);for(let y of"RL"){let M=s["arm"+y],S=s.leg[y],f=lt(0,0,y==="R"?1:-1).applyQuaternion(s.qh),b=ae(1-M[0].distanceTo(M[2])/(gc+_c),0,1),w=ae(1-S[0].distanceTo(S[2])/(pc+mc),0,1);this.arm[y].update(Fi(...M,20),Kn(y==="L"&&this.doe&&this.doe.knijp&&this.doe.knijp(t)?[.043,.046,.0415,.036,.0395,.0365,.0285,.0215]:[.043,.046,.0415,.036,.0405,.0385,.031,.026],20)),this.slv[y].update(Fi(...M,10,0,.315),Kn([.048,.057,.062,.066],10),null,(D,z)=>(D*.0016+.0018*b)*Nt*Math.sin(z*5+D*9)*Math.min(1,D*2)),this.cuf[y].update(Fi(...M,5,.285,.323),Kn([.0655,.069,.0695,.069,.066],5));let R=Fi(...S,24,.1),I=lt(-1,0,0).applyQuaternion(s.qh);R.forEach((D,z)=>D.addScaledVector(I,.013*Nt*Math.exp(-((.1+z/23*.9-.67)**2)/.012))),this.leg[y].update(R,Kn([.07,.069,.062,.052,.0485,.0535,.0555,.045,.034,.031],24)),this.shr[y].update(Fi(...S,14,.01,.36),Kn([.078,.088,.093,.097],14),f,(D,z)=>(.0012+D*.0042+w*.004*(1-D))*Nt*Math.sin(z*4+1+D*5)),this.sock[y].update(R.slice(15).length?Fi(...S,10,.72,1).map((D,z)=>D.addScaledVector(I,.013*Nt*Math.exp(-((.72+z/9*.28-.67)**2)/.012))):[],Kn([.0555,.054,.046,.0385,.037,.037],10),f);let L=this.shoe[y],N=s.F[y];L.position.copy(S[2]).add(lt(0,-.012*Nt,0)),L.rotation.set(0,(this.dir>0?0:Math.PI)-N.yaw*_n,0,"YXZ"),L.rotateZ(-N.pitch);let P=this.hand[y];if(P.position.copy(M[2]),y==="R"){P.position.copy(s.rack);let D=s.onder.clone().addScaledVector(s.rd,-s.onder.dot(s.rd)),z=s.rn.clone().cross(s.rd);D.addScaledVector(z,.12*(D.dot(z)<0?-1:1)).normalize(),P.quaternion.copy(r(s.rd,s.rd.clone().cross(D)))}else P.quaternion.copy(r(M[2].clone().sub(M[1]),lt(1,0,0).applyQuaternion(s.qc)))}if((this.knijpt=!!(this.doe&&this.doe.knijp&&this.doe.knijp(t)))&&this.hand.L.quaternion.copy(s.knijpQ),this.brace){let y=s.leg.R,M=lt(-1,0,0).applyQuaternion(s.qh),S=Fi(...y,14,.385,.61).map((w,R)=>w.addScaledVector(M,.013*Nt*Math.exp(-((.385+R/13*.225-.67)**2)/.012)));this.brace.update(S,Kn([.0625,.061,.0575,.056,.057,.0605,.0625],14),lt(0,0,1).applyQuaternion(s.qh));let f=y[2].clone().sub(y[0]).normalize(),b=lt(1,0,0).applyQuaternion(s.qh);b.addScaledVector(f,-b.dot(f)).normalize(),this.knieschijf.position.copy(S[7]).addScaledVector(b,.0565*Nt),this.knieschijf.quaternion.setFromUnitVectors(lt(0,0,1),b)}if(this.kraag.position.copy(s.top).add(lt(.004*Nt,-.012*Nt,0).applyQuaternion(s.qc)),this.kraag.quaternion.copy(s.qc).multiply(new Ge().setFromEuler(new yn(ko/2,-.2,0))),this.racket.position.copy(s.rack).addScaledVector(s.rd,this.schuif?-this.schuif:yc),this.los.visible=!(this.doe&&this.doe.knijp&&this.doe.knijp(t)),this.knijp.visible=!this.los.visible,this.vuist.visible=!!(this.doe&&this.doe.vuist),this.vuist.visible&&(this.los.visible=this.knijp.visible=!1,this.hand.L.position.copy(s.lhand),this.hand.L.quaternion.copy(r(lt(0,1,0),s.voor))),this.boks.visible=!!(this.doe&&this.doe.boks&&this.doe.boks(t)),this.boks.visible){this.los.visible=this.knijp.visible=!1;let y=s.armL[2].clone().sub(s.armL[1]).normalize();this.hand.L.position.copy(s.armL[2]),this.hand.L.quaternion.copy(r(y,y.clone().cross(lt(0,1,0))))}this.racket.quaternion.copy(r(s.rd,s.rn)),this.wrist.update(Fi(...s.armR,4,.85,.94),Kn([.034,.036,.034],4));let a=this.head,o=s.top.clone().add(lt(.012*Nt,$n*1.06*(this.c.hoofd||1),0).applyQuaternion(s.qc)),c=this.dir>0?0:Math.PI,l=e.clone().sub(o).applyAxisAngle(lt(0,1,0),-c),h=ae(Math.atan2(-l.z,l.x)/_n,-58,58),p=ae(Math.atan2(l.y,Math.hypot(l.x,l.z))/_n,-32,42),m=this.hy==null||n<0?1:1-Math.exp(-n*14);this.hy=(this.hy||0)+(h-(this.hy||0))*m,this.hpi=(this.hpi||0)+(p-(this.hpi||0))*m,a.g.position.copy(o),a.g.rotation.set(0,c+this.hy*.8*_n,0,"YXZ"),a.g.rotateZ(this.hpi*.75*_n),this.neck.update([...[-.05,-.02,.01,.035,.06].map(y=>s.top.clone().add(lt(.004*Nt,y*Nt,0).applyQuaternion(s.qc)))],Kn([.052,.046,.043],5));let d=(t*1e3+(this.dir>0?0:1300))%3100/140,_=this.doe&&this.doe.slaap&&this.doe.slaap(t)?.02:d<1?1-Math.sin(d*Math.PI)*.92:1,x=s.face,g=ae(x,0,1),u=x<0?ae(-x,0,1):0,v=ae((p-this.hpi*.75)*.75,-15,13)*_n,E=ae((h-this.hy*.8)*.8,-19,19)*_n;if(a.ogen.forEach(y=>{y.kijk.rotation.set(0,E+y.s*.2,v,"YXZ");let M=.7+g*.1-u*.2+v*.35,S=-.5;y.lid.rotation.z=S+(M-S)*_,y.lid.rotation.x=y.s*(-.06+u*.22),y.br.position.y=$n*(g*.05+(1-_)*-.02-u*.01),y.br.rotation.x=y.s*(u*.2-g*.05)}),a.zetMond(u?-.9*u:1-g*.35,g<.1?0:g),this.vogel){let y=t/2.6*ko*2,M=De((Math.max(s.armR[2].y,s.armL[2].y)-o.y)/($n*1.4)),S=$n*(1.5+M*1.1),f=this.vogel;f.g.position.set(o.x+Math.cos(y)*S,o.y+$n*(1.12+M*.3+.07*Math.sin(y*3)),o.z+Math.sin(y)*S),f.g.rotation.set(0,-y-ko/2,0,"YXZ"),f.g.rotateX(.22),f.vleugels.forEach(b=>{b.o.rotation.x=-b.s*(.25+.75*Math.sin(t*28))})}if(this.tail){let y=lt(-$n*1.02,$n*.42,0).applyQuaternion(a.g.quaternion).add(o),M=lt(-1,-.15,0).applyQuaternion(a.g.quaternion),S=14,f=.0235*Nt;(!this.tp||n<0)&&(this.tp=Array.from({length:S},(R,I)=>y.clone().addScaledVector(M,Math.min(I,3)*f).add(lt(0,-Math.max(0,I-3)*f,0))),this.tv=this.tp.map(R=>R.clone()));let b=2,w=ae(n,0,.04)/b;for(let R=0;R<b;R++){for(let I=2;I<S;I++){let L=this.tp[I].clone().sub(this.tv[I]).multiplyScalar(.93);this.tv[I].copy(this.tp[I]),this.tp[I].add(L).add(lt(0,-9*w*w,0))}this.tp[0].copy(y),this.tp[1].copy(y).addScaledVector(M,f);for(let I=0;I<4;I++)for(let L=2;L<S;L++){let N=this.tp[L].clone().sub(this.tp[L-1]);N.setLength(f),this.tp[L].copy(this.tp[L-1]).add(N);let P=this.tp[L].clone().sub(o),D=$n*1.2;P.length()<D&&this.tp[L].copy(o).add(P.setLength(D))}}this.tail.update(this.tp.map(R=>R.clone()),Kn([.02,.036,.049,.052,.047,.037,.024,.006],S),lt(0,0,1),(R,I)=>.0042*Nt*Math.sin(I*7+R*5)*(1-R*.5)),this.strik.position.copy(this.tp[1]),this.strik.quaternion.setFromUnitVectors(lt(0,0,1),this.tp[2].clone().sub(this.tp[0]).normalize())}return this.wereld(s)}};var Oe=Math.PI,$u=11,we=()=>($u=$u*16807%2147483647)/2147483647;function Tc(i){let t=new Yi,e=(r,a,o,c,l,h,p,m,d)=>{let _=new ce(new be(o,c),new Re({color:new Yt(r).multiplyScalar(a),side:Te}));_.position.set(l,h,p),_.rotation.set(m||0,d||0,0),t.add(_)};t.background=new Yt("#a9b3cc").multiplyScalar(.75),e("#3d8a62",.55,40,40,0,-3,0,-Oe/2);for(let r of[-6,0,6])e("#fff6e6",9,1.6,9,r,7,0,Oe/2);for(let r of[-7,-3.5,0,3.5,7])e("#dcebff",4,2.6,1.8,r,3.6,-9);e("#ffe9cc",1.6,16,5,0,4,11);let n=new Ds(i),s=n.fromScene(t,.03).texture;return n.dispose(),s}function Ku(i,t,e){let n=new Map,s=(H,k,J=.08)=>{let ut=JSON.stringify([H,k,J]);return n.has(ut)||n.set(ut,Qt(Object.assign({color:H,roughness:.8,envMapIntensity:.6},k),J)),n.get(ut)},r=new Set(i.children),a=(H,k,J,ut,ct,Et,Ft,Xt,mt=!0)=>{let F=Tt(i,new He(H,k,J),ut,[ct,Et,Ft],null,Xt?[0,Xt,0]:null);return F.castShadow=mt,F},o=(H,k,J,ut,ct,Et)=>{let Ft=Tt(i,new be(H,k),J,[ut,ct,Et],null,[-Oe/2,0,0]);return Ft.castShadow=!1,Ft};function c(){return l}let l=Se(256,64,H=>{H.fillStyle="#e2ae70",H.fillRect(0,0,256,64);for(let k=0;k<70;k++){H.strokeStyle=`rgba(${we()>.5?"150,92,40":"255,214,150"},${.12+we()*.2})`,H.lineWidth=.6+we()*1.6,H.beginPath();let J=we()*64;H.moveTo(0,J),H.bezierCurveTo(80,J+we()*8-4,170,J+we()*8-4,256,J),H.stroke()}}),h=Se(512,512,H=>{H.fillStyle="#8c8c8c",H.fillRect(0,0,512,512);for(let k=0;k<9e3;k++){let J=90+we()*110|0;H.fillStyle=`rgba(${J},${J},${J},.35)`,H.fillRect(we()*512,we()*512,1+we()*2,1+we()*2)}}),p=Se(512,512,H=>{H.fillStyle="#fff",H.fillRect(0,0,512,512);for(let k=0;k<60;k++){let J=we()*512,ut=we()*512,ct=40+we()*90,Et=H.createRadialGradient(J,ut,0,J,ut,ct),Ft=we()>.5;Et.addColorStop(0,Ft?"rgba(205,220,212,.25)":"rgba(255,255,240,.3)"),Et.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=Et,H.fillRect(0,0,512,512)}for(let k=0;k<2600;k++)H.fillStyle=`rgba(${we()>.5?"255,255,255":"150,180,165"},.35)`,H.fillRect(we()*512,we()*512,1.3,1.3)}),m=(H,k,J,ut)=>{let ct=new We({color:H,map:Pe(p,{wrapS:sn,wrapT:sn}),roughness:.5,roughnessMap:Jn(h,k*2,J*2),envMapIntensity:.22});return ct.map.repeat.set(k,J),e(ct,ut)},d={vloer:[]};d.vloer.push(o(44,30,m("#156b41",14,10,.15),0,0,0),o(14.4,7.1,m("#1e8a55",5,2.5,.17),0,.002,0));let _=e(new We({color:"#2a63f5",roughness:.45,emissive:"#1c4be0",emissiveIntensity:.22,envMapIntensity:.3}),.1),x=.068;_.polygonOffset=!0,_.polygonOffsetFactor=-2;let g=(H,k,J,ut)=>d.vloer.push(o(H,k,_,J,.005,ut));for(let H of[-6.7,-5.94,-1.98,1.98,5.94,6.7])g(x,6.1,H-Math.sign(H)*x/2,0);for(let H of[-3.05,-2.59,2.59,3.05])g(13.4,x,0,H-Math.sign(H)*x/2);for(let H of[-1,1])g(4.72,x,H*4.34,0);let u=7.7,v=d.buur=new xe;d.voor=[],i.add(v),v.visible=!1;{let H=(k,J,ut,ct,Et,Ft)=>{let Xt=o(k,J,ut,ct,Et,Ft);v.add(Xt),d.vloer.push(Xt)};H(14.4,7.1,d.vloer[1].material,0,.002,u);for(let k of[-6.7,-5.94,-1.98,1.98,5.94,6.7])H(x,6.1,_,k-Math.sign(k)*x/2,.005,u);for(let k of[-3.05,-2.59,2.59,3.05])H(13.4,x,_,0,.005,u+k-Math.sign(k)*x/2);for(let k of[-1,1])H(4.72,x,_,k*4.34,.005,u)}let E=s("#20245e",{roughness:.28,metalness:.5,envMapIntensity:1.1}),y=s("#15161f",{roughness:.9}),M=s("#c9cfdd",{roughness:.22,metalness:.9,envMapIntensity:1.2});for(let H of[-1,1]){let k=H*3.05;Tt(i,new Ve(.021,.025,1.5,24),E,[0,.79,k]),Tt(i,new Ve(.027,.027,.05,24),M,[0,1.535,k]),Tt(i,new Ve(.034,.04,.16,24),M,[0,.15,k]),a(.36,.05,.5,E,0,.055,k+H*.16),a(.3,.075,.2,s("#f07f1a",{roughness:.5}),0,.115,k+H*.28);for(let J of[-.15,.15])Tt(i,new Ve(.034,.034,.03,18),y,[J,.034,k+H*.41],null,[0,0,Oe/2])}let S=H=>1.55-.026*(1-(H/3.05)**2)*1,f=new Un(Se(128,128,H=>{H.clearRect(0,0,128,128),H.strokeStyle="#1c1a40",H.lineWidth=11,H.strokeRect(0,0,128,128),H.fillStyle="#1c1a40";for(let[k,J]of[[0,0],[128,0],[0,128],[128,128]])H.beginPath(),H.arc(k,J,13,0,7),H.fill()}));f.wrapS=f.wrapT=sn,f.repeat.set(140,17),f.anisotropy=16;let b=new be(6.06,.74,60,6),w=b.attributes.position;for(let H=0;H<w.count;H++){let k=w.getX(H),J=w.getY(H)/.74+.5;w.setXYZ(H,k,S(k)-.76+J*.74,Math.sin(k*2.1)*.012*(1-J))}b.computeVertexNormals();let R=Tt(i,b,new We({map:f,transparent:!0,opacity:.82,side:Te,depthWrite:!1,roughness:.9}),null,null,[0,Oe/2,0]);R.castShadow=!1,R.renderOrder=2;let I=Float32Array.from(w.array);d.schud=(H,k,J)=>{for(let ut=0;ut<w.count;ut++){let ct=I[ut*3];w.setZ(ut,I[ut*3+2]+H*Math.sin(k*34-Math.abs(ct+J)*5)*Math.exp(-((ct+J)**2)/.9))}w.needsUpdate=!0};{let H=new ln;H.raster(60,10,(J,ut)=>{let ct=(J*2-1)*3.04,Et=ut*Oe*2,Ft=Math.sin(Et),Xt=Math.cos(Et);return[Math.sign(Xt)*Math.abs(Xt)**.5*.008,S(ct)-.0375+Math.sign(Ft)*Math.abs(Ft)**.4*.0375,ct,1,1,1]}),Tt(i,H.klaar(),Qt({color:"#ffffff",roughness:.85},.2));let k=new ln;k.raster(60,6,(J,ut)=>{let ct=(J*2-1)*3.05,Et=ut*Oe*2;return[Math.cos(Et)*.004,S(ct)-.765+Math.sin(Et)*.004,ct,.05,.05,.14]}),Tt(i,k.klaar(),Qt({color:"#fff",vertexColors:!0},0)).castShadow=!1}let L=Se(1024,512,H=>{H.fillStyle="#b4b4b4",H.fillRect(0,0,1024,512);for(let k=0;k<8;k++)for(let J=-1;J<8;J++){let ut=J*128+k%2*64,ct=k*64;H.fillStyle=`rgb(${[0,0,0].fill(172+we()*26|0)})`,H.fillRect(ut+2,ct+2,124,60)}for(let k=0;k<9e3;k++)H.fillStyle=we()>.5?"rgba(255,255,255,.12)":"rgba(0,0,0,.12)",H.fillRect(we()*1024,we()*512,2,2);H.strokeStyle="#5a5a5a",H.lineWidth=3;for(let k=0;k<=8;k++){H.beginPath(),H.moveTo(0,k*64),H.lineTo(1024,k*64),H.stroke();for(let J=0;J<9;J++){let ut=J*128+k%2*64;H.beginPath(),H.moveTo(ut,k*64),H.lineTo(ut,k*64+64),H.stroke()}}}),N=H=>Se(64,512,k=>{let J=k.createLinearGradient(0,0,0,512);J.addColorStop(0,"#dfe6f4"),J.addColorStop(.45,"#f6f5f0"),J.addColorStop(.86,"#efeee9"),J.addColorStop(1,"#cfd3de"),k.fillStyle=J,k.fillRect(0,0,64,512)}),P=(H,k,J,ut)=>{let ct=Tt(i,new be(H,8),new ur({map:Pe(N()),bumpMap:Jn(L,H/4,4),bumpScale:1.6,emissive:"#fff8ea",emissiveIntensity:.13}),[k,4,J],null,[0,ut,0]);ct.castShadow=!1;let Et=Math.round(H/1.5),Ft=Pe(Se(256,256,ge=>{let Zt=ge.createLinearGradient(0,0,0,256);Zt.addColorStop(0,"#3a4cf0"),Zt.addColorStop(.12,"#2b3bd8"),Zt.addColorStop(.85,"#2331bd"),Zt.addColorStop(1,"#161f86"),ge.fillStyle=Zt,ge.fillRect(0,0,256,256);let O=ge.createLinearGradient(0,0,256,0);O.addColorStop(0,"rgba(5,8,50,.75)"),O.addColorStop(.035,"rgba(255,255,255,.12)"),O.addColorStop(.1,"rgba(255,255,255,0)"),O.addColorStop(.92,"rgba(0,0,30,0)"),O.addColorStop(1,"rgba(5,8,50,.6)"),ge.fillStyle=O,ge.fillRect(0,0,256,256)}),{wrapS:sn});Ft.repeat.set(Et,1);let Xt=Tt(i,new be(H,1.35),Qt({map:Ft,roughness:.42,envMapIntensity:.7},0),[k+Math.sin(ut)*.06,.72,J+Math.cos(ut)*.06],null,[0,ut,0]);if(Xt.castShadow=!1,J>5){d.voor.push(ct,Xt);return}let mt=Tt(i,new He(H,.05,.1),s("#d9a25f",{roughness:.4}),[k+Math.sin(ut)*.04,1.42,J+Math.cos(ut)*.04],null,[0,ut,0]),F=Tt(i,new He(H,.1,.1),s("#141a55"),[k+Math.sin(ut)*.03,.05,J+Math.cos(ut)*.03],null,[0,ut,0])};P(23,0,-5.8,0),P(23,0,5.8,Oe),P(12,11,0,-Oe/2),P(12,-11,0,Oe/2);let D=Pe(Se(8,128,H=>{let k=H.createLinearGradient(0,0,0,128);k.addColorStop(0,"rgba(0,20,14,.55)"),k.addColorStop(.35,"rgba(0,20,14,.18)"),k.addColorStop(1,"rgba(0,20,14,0)"),H.fillStyle=k,H.fillRect(0,0,8,128)})),z=new Re({map:D,transparent:!0,depthWrite:!1});for(let[H,k,J,ut]of[[23,0,-5.05,0],[12,10.3,0,-Oe/2],[12,-10.3,0,Oe/2]]){let ct=new ce(new be(H,1.4),z);ct.rotation.set(-Oe/2,0,ut),ct.position.set(k,.009,J),i.add(ct)}let G=Pe(Se(1024,512,(H,k,J)=>{let ut=H.createLinearGradient(0,0,0,J);ut.addColorStop(0,"#8fc4ff"),ut.addColorStop(.7,"#dff0ff"),ut.addColorStop(1,"#f7fbff"),H.fillStyle=ut,H.fillRect(0,0,k,J),H.filter="blur(14px)",H.fillStyle="rgba(255,255,255,.9)";for(let ct=0;ct<26;ct++)H.beginPath(),H.ellipse(we()*k,90+we()*190,60+we()*90,18+we()*22,0,0,7),H.fill();H.filter="blur(6px)";for(let ct=0;ct<46;ct++)H.fillStyle=["#7fb98a","#5fa474","#94c79a"][ct%3],H.beginPath(),H.arc(ct/45*k,J-10+we()*26,34+we()*42,0,7),H.fill()}),{wrapS:sn}),$=s("#f3f5fa",{roughness:.4}),W=Pe(Se(256,256,H=>{let k=H.createRadialGradient(128,128,20,128,128,128);k.addColorStop(0,"rgba(255,255,255,.55)"),k.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=k,H.fillRect(0,0,256,256)}));[-7.2,-3.6,0,3.6,7.2].forEach((H,k)=>{let J=G.clone();J.needsUpdate=!0,J.repeat.set(.24,1),J.offset.set(k*.2,0);let ut=new ce(new be(2.9,1.5),new Re({map:J}));ut.position.set(H,4.85,-5.79),i.add(ut);let ct=-5.72;for(let[Ft,Xt,mt,F]of[[3.06,.1,0,.77],[3.2,.09,0,-.79],[.09,1.6,-1.48,0],[.09,1.6,1.48,0],[.05,1.5,-.48,0],[.05,1.5,.48,0]])a(Ft,Xt,F<-.5?.26:.14,$,H+mt,4.85+F,ct);let Et=new ce(new be(5,3.4),new Re({map:W,transparent:!0,depthWrite:!1,blending:xr,opacity:.28}));Et.position.set(H,4.8,-5.45),i.add(Et)});let nt=new Re({color:"#fffaf0"}),rt=s("#c3cbdc",{roughness:.5}),_t=d.dak=new xe;i.add(_t);{let H=Pe(Se(256,256,J=>{J.fillStyle="#dfe6f6",J.fillRect(0,0,256,256),J.strokeStyle="#c3cde4",J.lineWidth=5,J.strokeRect(0,0,256,256)}),{wrapS:sn,wrapT:sn});H.repeat.set(15,8);let k=new ce(new be(23,12),new Re({map:H,fog:!1}));k.rotation.x=Oe/2,k.position.y=7.57,_t.add(k)}for(let H of[-7.5,-2.5,2.5,7.5]){Tt(_t,new He(.18,.3,11.6),rt,[H,7.4,0]).castShadow=!1;for(let k of[-3.4,0,3.4]){Tt(_t,new He(.5,.07,1.7),$,[H+1.2,6.85,k]).castShadow=!1;let J=new ce(new be(.42,1.6),nt);J.rotation.x=Oe/2,J.position.set(H+1.2,6.81,k),_t.add(J)}}for(let H of[-1,1]){let k=new xe;k.position.set(H*10.95,0,0),k.rotation.y=-H*Oe/2,i.add(k),H<0&&(d.wandB=k);let J=Pe(Se(512,320,(mt,F,ge)=>{mt.fillStyle="#fdfdfb",mt.fillRect(0,0,F,ge),mt.strokeStyle="#e2661a",mt.lineWidth=14,mt.strokeRect(12,12,F-24,ge-24),mt.lineWidth=10,mt.strokeRect(186,150,140,108)}));Tt(k,new He(1.7,1.06,.05),$,[0,3.35,.75]),Tt(k,new be(1.66,1.02),Qt({map:J,roughness:.4},.05),[0,3.35,.777]).castShadow=!1;for(let mt of[-.4,.4])Tt(k,new He(.06,.06,.74),E,[mt,3.35,.37]);Tt(k,new mn(.225,.014,10,40),s("#f0701c",{roughness:.35}),[0,3,1.06],null,[Oe/2,0,0]);let ut=new Un(Se(128,64,mt=>{mt.strokeStyle="#fff",mt.lineWidth=5;for(let F=-4;F<12;F++)mt.beginPath(),mt.moveTo(F*16,0),mt.lineTo(F*16+64,64),mt.moveTo(F*16,0),mt.lineTo(F*16-64,64),mt.stroke()}));ut.wrapS=sn,ut.repeat.set(2,1),Tt(k,new Ve(.225,.14,.4,24,1,!0),new We({map:ut,transparent:!0,side:Te,roughness:.9}),[0,2.8,1.06]);let ct=-H*3.4,Et=Qt({map:Pe(c()),roughness:.4,envMapIntensity:.8},.06);Tt(k,new He(2,2.25,.1),$,[ct,1.12,.06]);for(let mt of[-1,1])Tt(k,new He(.88,2.08,.06),Et,[ct+mt*.45,1.05,.1]),Tt(k,new He(.2,.62,.07),new We({color:"#bcd9ee",roughness:.1,envMapIntensity:1.3}),[ct+mt*.3,1.45,.105]),Tt(k,new bs(.014,.26,4,10),M,[ct+mt*.1,1.02,.17]);let Ft=Pe(Se(256,96,mt=>{mt.fillStyle="#0f9a52",mt.fillRect(0,0,256,96),mt.fillStyle="#fff",mt.font='900 58px "Lilita One",Arial',mt.textAlign="center",mt.fillText("UIT",88,68),mt.beginPath(),mt.moveTo(160,36),mt.lineTo(196,36),mt.lineTo(196,20),mt.lineTo(232,48),mt.lineTo(196,76),mt.lineTo(196,60),mt.lineTo(160,60),mt.fill()}));Tt(k,new be(.5,.19),new Re({map:Ft}),[ct,2.44,.06]).castShadow=!1;let Xt=Pe(Se(256,256,mt=>{mt.fillStyle="#fff",mt.fillRect(0,0,256,256),mt.translate(128,128),mt.strokeStyle="#17194d";for(let F=0;F<12;F++)mt.rotate(Oe/6),mt.lineWidth=F%3===2?11:5,mt.beginPath(),mt.moveTo(0,-112),mt.lineTo(0,-92),mt.stroke();mt.lineCap="round",mt.lineWidth=13,mt.beginPath(),mt.moveTo(0,0),mt.lineTo(-44,-30),mt.stroke(),mt.lineWidth=8,mt.beginPath(),mt.moveTo(0,0),mt.lineTo(52,-68),mt.stroke()}));Tt(k,new Zi(.3,40),Qt({map:Xt,roughness:.4},0),[H*2.6,4.1,.05]),Tt(k,new mn(.31,.03,10,44),E,[H*2.6,4.1,.05])}let yt=Qt({map:Pe(l),roughness:.38,envMapIntensity:.8},.08),et=Qt({map:Pe(l),color:"#d99f62",roughness:.42,envMapIntensity:.8},.08),bt=[],Lt=[];for(let H of[-8.5,-7.45,7.45,8.5]){for(let k of[-.5,.5])bt.push([H+k,1.5,-5.52]);for(let k=0;k<13;k++)Lt.push([H,.2+k*.215,k>10?-5.43:-5.5])}let kt=(H,k,J,ut)=>{let ct=new rr(H,k,J.length),Et=new le,Ft=new le().makeRotationZ(ut||0);J.forEach((Xt,mt)=>ct.setMatrixAt(mt,Et.makeTranslation(...Xt).multiply(Ft))),ct.castShadow=ct.receiveShadow=!0,i.add(ct)};kt(new He(.055,3,.2),et,bt),kt(new bs(.021,.92,2,7),yt,Lt,Oe/2);{let H=Pe(Se(2048,512,(Et,Ft,Xt)=>{let mt=Et.createLinearGradient(0,0,0,Xt);mt.addColorStop(0,"#f98d28"),mt.addColorStop(1,"#ea7510"),Et.fillStyle=mt,Et.fillRect(0,0,Ft,Xt),Et.fillStyle="rgba(255,255,255,.95)",Et.fillRect(0,26,Ft,7),Et.fillRect(0,Xt-33,Ft,7),Et.fillStyle="#fff",t&&Et.drawImage(t,Ft/2-400*t.width/t.height/2,56,400*t.width/t.height,400),Et.fillStyle="rgba(255,255,255,.13)";for(let F=0;F<5;F++)for(let ge of[0,1]){Et.beginPath();let Zt=ge?Ft-60-F*95:60+F*95,O=ge?-1:1;Et.moveTo(Zt,33),Et.lineTo(Zt+44*O,33),Et.lineTo(Zt-66*O,Xt-33),Et.lineTo(Zt-110*O,Xt-33),Et.fill()}})),k=new be(6.2,1.55,90,14),J=k.attributes.position;for(let Et=0;Et<J.count;Et++){let Ft=J.getX(Et),Xt=J.getY(Et),mt=Math.abs(Ft)/3.1;J.setY(Et,Xt-.2*(1-mt*mt)),J.setZ(Et,.1+.055*Math.sin(Ft*3.1+Xt*.6)*(1-mt*.5)+.03*Math.sin(Ft*7.3+1)*(.5-Xt/1.55))}k.computeVertexNormals();let ut=Tt(i,k,Qt({map:H,side:Te,roughness:.7,envMapIntensity:.6},.1),[0,3.02,-5.62]),ct=s("#eef1f8");for(let Et of[-1,1])for(let[Ft,Xt]of[[.72,.5],[-.72,-.35]]){let mt=new hi(new Ji(lt(Et*3.05,3.02+Ft,-5.5),lt(Et*3.62,3.02+Ft+Xt*.5,-5.74)),2,.011,6);Tt(i,mt,ct),Tt(i,new mn(.035,.011,8,18),M,[Et*3.04,3.02+Ft,-5.5])}}let wt=H=>{a(2.7,.045,.27,yt,H,.43,-4.95);for(let k of[-1.05,1.05])a(.06,.4,.24,et,H+k,.2,-4.95);a(2.2,.05,.05,et,H,.16,-4.95)};wt(-4.7),wt(4.7);let Gt=(H,k,J,ut=.4525)=>{Tt(i,new Wn([[0,0],[.033,0],[.036,.01],[.036,.07],[.031,.085],[.036,.1],[.036,.15],[.028,.172],[.016,.18]].map(ct=>new Dt(...ct)),24),Qt({color:J,roughness:.18,transparent:!0,opacity:.9,envMapIntensity:1.2},.2),[H,ut,k]),Tt(i,new Ve(.017,.019,.03,16),s("#ffffff",{roughness:.4}),[H,ut+.193,k]),Tt(i,new Ve(.007,.009,.022,12),s("#1d1d55"),[H,ut+.216,k])};Gt(-3.75,-4.93,"#3f86ff"),Gt(3.85,-4.98,"#ff9b3d"),Gt(4.02,-4.9,"#eaf1ff");{let H=new be(.42,1,12,40),k=H.attributes.position;for(let J=0;J<k.count;J++){let ut=k.getY(J)+.5,ct=k.getX(J),Et,Ft;ut<.36?(Et=.455-(.36-ut),Ft=.15+.012*Math.sin(ct*22)):ut<.64?(Et=.462+.004*Math.sin(ct*25),Ft=.15-(ut-.36)/.28*.3):(Et=.455-(ut-.64),Ft=-.15),k.setXYZ(J,ct,Et,Ft)}H.computeVertexNormals(),Tt(i,H,Qt({map:Pe(Se(128,256,J=>{J.fillStyle="#f6f7fb",J.fillRect(0,0,128,256),J.fillStyle="#2b3bd8";for(let ut of[14,30,226,242])J.fillRect(0,ut,128,ut===30||ut===226?5:11)})),side:Te,roughness:1},.3),[-5.45,0,-4.95])}{let H=new xe;H.position.set(5.5,.455,-4.95),i.add(H);let k=new ln;k.raster(30,24,(J,ut)=>{let ct=J*2-1,Et=ut*Oe*2,Ft=Math.pow(Math.max(0,1-Math.pow(Math.abs(ct),6)),.3),Xt=Math.sin(Et),mt=Math.cos(Et),F=Math.abs(ct)>.72?Ne("#f07f1a"):Ne("#20307f");return[ct*.36,.125+Math.sign(Xt)*Math.abs(Xt)**.7*.125*Ft*(1+.04*Math.sin(J*20)),Math.sign(mt)*Math.abs(mt)**.75*.13*Ft,...F]}),Tt(H,k.klaar(),Qt({color:"#fff",vertexColors:!0,roughness:.7},.2));for(let J of[-.07,.07])Tt(H,new mn(.12,.011,8,24,Oe),s("#f3f4fa"),[0,.22,J]);t&&(Tt(H,new be(.24,.106),new Re({map:Pe(t),transparent:!0}),[0,.13,.134]).castShadow=!1)}{let H=Pe(Se(256,256,k=>{if(k.fillStyle="#fff",k.fillRect(0,0,256,256),k.fillStyle="#2b3bd8",k.fillRect(0,60,256,136),k.fillStyle="#ffd34d",k.fillRect(0,196,256,14),t)for(let J of[0,128])k.drawImage(t,J+12,95,104,46)}));Tt(i,new Ve(.036,.036,.4,28),Qt({map:H,roughness:.4},.15),[-4.25,.655,-4.97]),Tt(i,new Ve(.0375,.0375,.018,28),s("#ffffff"),[-4.25,.86,-4.97]),[[-4.08,.1],[-4,1.4]].forEach(([k,J])=>{let ut=Os(1.15);ut.position.set(k,.487,-4.88-J*.04),ut.rotation.set(0,J,Oe/2+.1),i.add(ut)})}let oe=document.createElement("canvas");oe.width=1024,oe.height=512;let Wt=Pe(oe),me=oe.getContext("2d");d.score=(H,k,J,ut)=>{let ct=me;ct.fillStyle="#12143a",ct.fillRect(0,0,1024,512),[[H,"#2b3bd8","BLAUW",40],[k,"#f07f1a","ORANJE",532]].forEach(([Et,Ft,Xt,mt])=>{ct.fillStyle=Ft,ct.beginPath(),ct.roundRect(mt,36,452,440,26),ct.fill(),ct.fillStyle="#fdfdf8",ct.beginPath(),ct.roundRect(mt+40,116,372,326,18),ct.fill(),ct.fillStyle="rgba(20,20,60,.12)",ct.fillRect(mt+40,276,372,5),ct.fillStyle="#17194d",ct.textAlign="center",ct.font='900 300px "Lilita One",Arial',ct.fillText(Et,mt+226,386),ct.fillStyle="#fff",ct.font='900 60px "Lilita One",Arial',J&&(Xt=J[mt<100?0:1]),ct.fillText(Xt,mt+226,98),ut===(mt<100?0:1)&&(ct.save(),ct.translate(mt+392,74),ct.rotate(.45),ct.scale(1.35,1.35),ct.beginPath(),ct.moveTo(-20,-26),ct.lineTo(20,-26),ct.lineTo(10,12),ct.lineTo(-10,12),ct.fill(),ct.fillStyle="#35cf7c",ct.fillRect(-10,10,20,6),ct.fillStyle="#fff",ct.beginPath(),ct.arc(0,16,10,0,Math.PI),ct.fill(),ct.restore())}),Wt.needsUpdate=!0};{a(1,.54,.05,s("#12143a",{roughness:.4}),0,1.12,-4.35);let k=Tt(i,new be(.94,.47),Qt({map:Wt,roughness:.5,emissive:"#fff",emissiveMap:Wt,emissiveIntensity:.12},.05),[0,1.12,-4.35+.027]);k.castShadow=!1;for(let[J,ut]of[[-.36,-.14],[.36,-.14],[-.36,.22],[.36,.22]])Tt(i,new hi(new Ji(lt(J*.75,.95,-4.35-.03),lt(J,.01,-4.35+ut)),2,.014,10),E)}i.updateMatrixWorld(!0);let fe=new Map,ie=[];for(let H of i.children)r.has(H)||H.traverse(k=>{let J=!1;for(let ct=k;ct;ct=ct.parent)(ct===_t||ct===v||ct===d.wandB)&&(J=!0);if(!k.isMesh||k.isInstancedMesh||J||k.material.transparent||d.vloer.includes(k)||Array.isArray(k.material))return;let ut=k.material.uuid+k.castShadow+!!k.geometry.attributes.color;(fe.get(ut)||fe.set(ut,[]).get(ut)).push(k)});for(let H of fe.values()){if(H.length<2)continue;let k=[],J=[],ut=[],ct=[],Et=[],Ft=0;for(let ge of H){let Zt=ge.geometry.clone().applyMatrix4(ge.matrixWorld),O=Zt.attributes.position.count;k.push(...Zt.attributes.position.array),J.push(...Zt.attributes.normal.array),ut.push(...Zt.attributes.uv?Zt.attributes.uv.array:new Float32Array(O*2)),Zt.attributes.color&&ct.push(...Zt.attributes.color.array);let q=Zt.index?Zt.index.array:Array.from({length:O},(dt,st)=>st);for(let dt of q)Et.push(dt+Ft);Ft+=O,ie.push(ge)}let Xt=new Ee,mt=(ge,Zt,O)=>Xt.setAttribute(ge,new $t(Zt,O));mt("position",k,3),mt("normal",J,3),mt("uv",ut,2),ct.length&&mt("color",ct,3),Xt.setIndex(Et);let F=new ce(Xt,H[0].material);F.castShadow=H[0].castShadow,F.receiveShadow=!0,i.add(F)}return ie.forEach(H=>H.removeFromParent()),d}var ve=(i,t,e)=>new V(i,t,e),Kg=matchMedia("(prefers-reduced-motion: reduce)").matches;async function ju(i,t){let e,n=0,s=()=>{let O=new Do({antialias:!0,powerPreference:"high-performance"});return O.shadowMap.enabled=!0,O.shadowMap.type=Pi,O.toneMapping=Cs,O.toneMappingExposure=1,O.domElement.addEventListener("webglcontextrestored",()=>{O===e&&dispatchEvent(new Event("beeldterug"))}),O};e=s(),e.shadowMap.enabled=!0,e.shadowMap.type=Pi,e.toneMapping=Cs,e.toneMappingExposure=1;let r=Math.min(devicePixelRatio||1,2);e.setPixelRatio(r),i.prepend(e.domElement);let a=new Yi;a.background=new Yt("#cfdcf5"),a.fog=new Qs("#cfdcf5",22,50),a.environment=Tc(e),a.environmentIntensity=.42,a.add(new pr("#eef3ff","#a7a08c",.4));let o=new Ts("#fff0d8",3.3);o.position.set(-4,9,6.5),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.radius=4,o.shadow.bias=-3e-4,o.shadow.normalBias=.014,Object.assign(o.shadow.camera,{left:-8.5,right:8.5,top:7,bottom:-5.5,near:1,far:24}),a.add(o);let c=new Ts("#c4d8ff",1.35);c.position.set(4,5,-7),a.add(c);let l={aan:!0,rt:new pn(512,512,{samples:0}),cam:new Ke,u:{spT:{value:null},spM:{value:new le},spA:{value:1}}};l.u.spT.value=l.rt.texture,l.cam.matrixAutoUpdate=!1;let p=Ku(a,t,(O,q)=>(O.onBeforeCompile=dt=>{Object.assign(dt.uniforms,l.u),dt.vertexShader=dt.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 spM; varying vec4 vSp; varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 wpS = modelMatrix * vec4(transformed, 1.0); vWp = wpS.xyz; vSp = spM * wpS;`),dt.fragmentShader=dt.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D spT; uniform float spA; varying vec4 vSp; varying vec3 vWp;`).replace("#include <opaque_fragment>",`
      vec2 su = vSp.xy / vSp.w * 0.5 + 0.5; vec3 sp = vec3(0.0); float fr = pow(1.0 - clamp(normalize(cameraPosition - vWp).y, 0.0, 1.0), 2.0);
      for (int i = 0; i < 6; i++) { float a = float(i) * 2.4, q = sqrt(float(i)) * 0.0042; sp += texture2D(spT, su + vec2(cos(a) * q, sin(a) * q * 1.7)).rgb; } sp /= 6.0;
      outgoingLight -= reflectedLight.directSpecular * 0.85; outgoingLight = mix(outgoingLight, sp, spA * ${q.toFixed(2)} * (0.22 + 1.1 * fr));
      #include <opaque_fragment>`)},O.customProgramCacheKey=()=>"sp"+q,O)),m=new Un((()=>{let O=document.createElement("canvas");O.width=O.height=128;let q=O.getContext("2d"),dt=q.createRadialGradient(64,64,4,64,64,64);return dt.addColorStop(0,"rgba(0,18,12,.95)"),dt.addColorStop(.45,"rgba(0,18,12,.42)"),dt.addColorStop(1,"rgba(0,18,12,0)"),q.fillStyle=dt,q.fillRect(0,0,128,128),O})()),d=Array.from({length:7},()=>{let O=new ce(new be(1,1),new Re({map:m,transparent:!0,depthWrite:!1}));return O.rotation.order="YXZ",O.rotation.x=-Math.PI/2,O.position.y=.011,O.renderOrder=1,a.add(O),O});function _(O,q,dt){for(let Mt of"RL"){let C=O.F[Mt],T=d[dt++],X=ae(1-(C.y+O.air)/.22,0,1),ht=-C.yaw*Math.PI/180+(q<0?Math.PI:0);T.position.x=C.x+Math.cos(ht)*.05,T.position.z=C.z-Math.sin(ht)*.05,T.rotation.y=ht,T.scale.set(.46,.24,1),T.material.opacity=.8*X}let st=d[dt];st.position.x=O.hipC.x,st.position.z=O.hipC.z,st.scale.set(1.15,.85,1),st.material.opacity=.34*ae(1.5-O.hipC.y,.2,1)}function x(){let O=l.cam;O.projectionMatrix.copy(f.projectionMatrix),O.projectionMatrixInverse.copy(f.projectionMatrixInverse),f.updateMatrixWorld();let q=ve(0,0,0).setFromMatrixPosition(f.matrixWorld),dt=ve(0,0,-1).transformDirection(f.matrixWorld),st=ve(0,1,0).transformDirection(f.matrixWorld);q.y*=-1,dt.y*=-1,st.y*=-1;let Mt=dt.clone().negate(),C=st.clone().cross(Mt).negate();O.matrixWorld.makeBasis(C.negate(),st,Mt).setPosition(q),O.matrixWorldInverse.copy(O.matrixWorld).invert(),O.matrix.copy(O.matrixWorld),O.matrixWorldAutoUpdate=!1,l.u.spM.value.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse);let T=[...p.vloer,...d,E,y].filter(ht=>ht.visible);T.forEach(ht=>ht.visible=!1);let X=e.toneMapping;e.shadowMap.autoUpdate=!1,e.toneMapping=Rn,e.setRenderTarget(l.rt),e.clear(),e.render(a,O),e.setRenderTarget(null),e.toneMapping=X,e.shadowMap.autoUpdate=!0,T.forEach(ht=>ht.visible=!0)}let g=Os(2);a.add(g);let u=22,v=new Ee;v.setAttribute("position",new Fe(new Float32Array(u*6),3)),v.setAttribute("color",new Fe(new Float32Array(u*8),4));{let O=[];for(let q=0;q<u-1;q++){let dt=q*2;O.push(dt,dt+1,dt+2,dt+1,dt+3,dt+2)}v.setIndex(O)}let E=new ce(v,new Re({vertexColors:!0,transparent:!0,side:Te,depthWrite:!1}));E.frustumCulled=!1,a.add(E);let y=new ce(new $i(.8,1,32),new Re({color:"#fff",transparent:!0,side:Te,depthWrite:!1}));a.add(y);let M={},S={blauw:{schaal:1.1,hoofd:.92,brace:1,vogel:1,skin:"#eab68e",blush:"#de8068",lid:"#dfa77d",lip:"#b0584c",hair:"#5a3a28",hairLicht:"#8a5c3c",wimper:"#3a2113",iris:"#3b8fd9",shirt:"#2b3bd8",shirt2:"#1a2391",broek:"#15184f",shoe:"#2f55f0",zool:"#f0a050",veter:"#ffffff",racket:"#2f55f0",grip:"#f4f5fa",num:"7",style:"kaal",logo:t},oranje:{skin:"#a96b43",blush:"#a8452f",lid:"#95592f",lip:"#8a3a33",hair:"#24140e",hairLicht:"#5d3622",wimper:"#140a07",wimpers:1,iris:"#7a4a22",shirt:"#f07f1a",shirt2:"#c4560a",broek:"#15184f",band:"#ffffff",shoe:"#f58a24",zool:"#ffffff",veter:"#ffffff",racket:"#f07f1a",grip:"#22245e",num:"21",style:"pony",logo:t}};{let O={rootAt:()=>[0,0],foot:()=>({x:0,z:0,yaw:0,y:0,sw:0})};M.blauw=new Oi(a,S.blauw,1,null,O),M.oranje=new Oi(a,S.oranje,-1,null,O)}let f=new Ke(34,1,.1,80),b=null,w=null,R=new Ke;function I(O,q,dt,st,Mt,C,T,X,ht){R.fov=st,R.aspect=f.aspect,R.updateProjectionMatrix(),R.up.copy(dt);for(let at=X;at<ht;at+=.2)if(R.position.copy(O).addScaledVector(q,at),R.lookAt(O),R.updateMatrixWorld(),Mt.every(xt=>{let vt=xt.clone().project(R);return Math.abs(vt.x)<C&&Math.abs(vt.y)<T&&vt.z<1}))return at;return ht}let L=!1,N=a.fog,P=new xe;{let O=new Re({color:"#5f86ff"}),q=(st,Mt,C,T)=>{let X=new ce(new be(Math.max(.09,Mt-st),Math.max(.09,T-C)),O);X.rotation.x=-Math.PI/2,X.position.set((st+Mt)/2,.011,(C+T)/2),P.add(X)};for(let st of[-1,1]){for(let Mt of[3.03,2.57])q(-6.7,6.7,st*Mt,st*Mt);for(let Mt of[6.68,5.92,2])q(st*Mt,st*Mt,-3.05,3.05);q(Math.min(st*2,st*6.7),Math.max(st*2,st*6.7),0,0)}let dt=new ce(new be(.12,6.1),new Re({color:"#ffffff"}));dt.rotation.x=-Math.PI/2,dt.position.y=1.57,P.add(dt)}P.visible=!1,a.add(P);let D=[-7.3,7.3].flatMap(O=>[-3.5,3.5].map(q=>ve(O,0,q)));function z(O,q){let dt=ve(0,1,0),st=ve(0,1,.16).normalize();if(w.land&&O>w.land.t+.3&&w.cam&&w.cam(O,q,f.aspect)){let T=w.land.p,X=ve(T.x-Math.sign(T.x)*.7,0,T.z*.75),ht=2.7;return{p:X.clone().addScaledVector(st,I(X,st,dt,30,[ve(X.x-ht,0,X.z),ve(X.x+ht,0,X.z)],.96,.9,4,30)),d:X,up:dt,fov:30}}let C=ve(0,0,0);return{p:C.clone().addScaledVector(st,I(C,st,dt,30,D,.99,.9,12,60)),d:C,up:dt,fov:30}}function G(O,q){if(L)return z(O,q);let dt=f.aspect,st=ve(0,1,0),Mt=w.cam&&w.cam(O,q,dt);if(Mt)return Mt;let C=w.voetB.rootAt(O),T=w.voetO.rootAt(O),X=ae((1.7-dt)/.8,0,1),ht=-X*.84,at=ve(Math.sin(ht),.22,Math.cos(ht)).normalize(),xt=[];for(let[K,j,tt]of[[...C,1.95*M.blauw.sc+.25],[...T,1.95]])xt.push(ve(K-.6,0,j),ve(K+.6,0,j),ve(K,tt,j));let vt=M.blauw.solve(O).blade,it=M.oranje.solve(O).blade;for(let K of[vt,it])xt.push(ve(K.x-.12,K.y,K.z),ve(K.x+.12,K.y,K.z));xt.push(ve(ae(q.p.x,-7.4,7.4),Math.min(q.p.y,2.9),q.p.z),...w.extra||[],...Object.values(w.extra4||{}).flatMap(K=>{let[j,tt]=K.feet.rootAt(O);return[ve(j-.7,0,tt),ve(j+.7,0,tt),ve(j,1.95,tt)]}));let ot=xt.map(K=>K.x),St=(Math.min(...ot)+Math.max(...ot))/2,U=ve(St-X*.2,1.18,0);return{p:U.clone().addScaledVector(at,I(U,at,st,32,xt,.95,.93,4.6,26)),d:U,up:st,fov:32}}function $(O,q,dt){let st=G(O,q);N.near=L?300:22,N.far=L?400:50,P.visible=L&&st.d.x===0;let Mt=!b||dt<0?1:1-Math.exp(-dt*2.8);b||(b={p:st.p.clone(),d:st.d.clone()}),b.p.lerp(st.p,Mt),b.d.lerp(st.d,Mt),f.position.copy(b.p),f.fov=st.fov||32,f.up.copy(st.up);let C=w.smash?O-w.smash:-1;C>0&&C<.22&&!Kg&&(f.position.y+=Math.sin(C*90)*.03*(1-C/.22)),f.lookAt(b.d),f.updateProjectionMatrix(),f.updateMatrixWorld()}let W=new ce(new $i(.2,.25,48),new Re({color:"#fff",transparent:!0,depthWrite:!1}));W.rotation.x=-Math.PI/2,W.position.y=.02,W.visible=!1,W.renderOrder=-3,a.add(W);let nt=Array.from({length:6},()=>{let O=new ce(new be(1,1),new Re({transparent:!0,depthWrite:!1,toneMapped:!1}));return O.rotation.x=-Math.PI/2,O.visible=!1,a.add(O),O});nt.forEach((O,q)=>{O.renderOrder=q-10});let rt=Os(2);rt.visible=!1,a.add(rt);let _t=new xe;{let O=(q,dt,st,Mt)=>{let C=new ce(new $i(dt,st,56),new Re({color:q,depthTest:!1,transparent:!0}));C.renderOrder=9+Mt,_t.add(C)};O("#ffffff",.8,1.08,0),O("#e3262f",.86,1.02,1)}_t.visible=!1,a.add(_t);let yt={};function et(O){if(O.includes("coach")&&!yt.coach){let Mt={rootAt:()=>[0,0],foot:()=>({x:0,z:0,yaw:0,y:0,sw:0})},C=yt.coach=new Oi(a,{...S.blauw,skin:"#e9b792",sproeten:null,hair:"#3b3230",hairLicht:"#8d8078",wimper:"#241c1a",iris:"#5b7f5a",shirt:"#1f7a55",shirt2:"#12523a",broek:"#23262f",shoe:"#e8ebf2",zool:"#2b2f3a",veter:"#2b2f3a",num:" "},1,null,Mt);C.racket.visible=!1;let T=C.hand.R.children[0];T.geometry=C.los.geometry}if(yt.b2||!O.some(Mt=>Mt!=="coach"))return;let{oranje:q,blauw:dt}=S,st={rootAt:()=>[0,0],foot:()=>({x:0,z:0,yaw:0,y:0,sw:0})};yt.b2=new Oi(a,{...q,skin:"#f0c09c",blush:"#e88a76",lid:"#e5ab87",lip:"#b8574f",hair:"#c98a3c",hairLicht:"#f2cf84",wimper:"#5a3a1c",iris:"#4f9a6a",shirt:dt.shirt,shirt2:dt.shirt2,shoe:dt.shoe,zool:"#ffffff",racket:"#8fb0ff",num:"12"},1,null,st),yt.o2=new Oi(a,{...dt,skin:"#d9a075",blush:"#cf7258",lid:"#c98f66",lip:"#a4524a",sproeten:null,hair:"#17110e",hairLicht:"#3b2c24",wimper:"#0d0908",iris:"#5b3b20",shirt:q.shirt,shirt2:q.shirt2,shoe:q.shoe,racket:"#ffb45e",num:"9"},-1,null,st)}let bt=!0,Lt=!1,kt="",wt=null,Gt=Os(2);Gt.children.forEach(O=>{O!==Gt.userData.dop&&(O.visible=!1)}),Gt.visible=!1,a.add(Gt);let oe=new xe;{let O=new We({color:"#ffffff",roughness:.4,side:Te,emissive:"#fff",emissiveIntensity:.15}),q=(dt,st,Mt,C)=>{let T=new ce(new He(dt,st,.004),O);T.position.set(Mt,C,0),oe.add(T)};for(let dt of[-.018,0,.018])q(.005,.05,dt,0);for(let dt of[-.018,-.004,.01,.023])q(.04,.004,0,dt)}oe.visible=!1,oe.scale.setScalar(1.7),a.add(oe);let Wt=Array.from({length:8},()=>{let O=new ce(new Ve(1,1,1,10),new Re({color:"#fff",toneMapped:!1}));return O.visible=!1,a.add(O),O});function me(O){Wt.forEach((q,dt)=>{let st=O&&O[dt];if(q.visible=!!st,!st)return;let Mt=ve(st[0],st[1],st[2]),C=ve(st[3],st[4],st[5]),T=C.clone().sub(Mt),X=T.length();q.position.copy(Mt).add(C).multiplyScalar(.5),q.quaternion.setFromUnitVectors(ve(0,1,0),T.normalize()),q.scale.set(st[7]||.014,X,st[7]||.014),q.material.color.set(st[6]||"#e3262f")})}let fe=-1;function ie(O,q){if(w.deel){let tt=w.deel(O);if(tt!==fe){fe=tt,b=null;for(let ft of["blauw","oranje"])Object.assign(M[ft],{tp:null,hy:null})}}o.position.set(...w.zon||[-4,9,6.5]);let dt=w.shuttle(O),st=w.verberg||"";if(w.stand){let tt=w.stand(O),ft=tt.join()+(w.namenBord||"");ft!==kt&&(kt=ft,p.score(tt[0],tt[1],w.namenBord,tt[2]),q>0&&wt&&wt())}M.blauw.root.visible=!st.includes("b"),M.oranje.root.visible=!st.includes("o"),p.dak.visible=!w.geenDak&&!L,p.buur.visible=!!w.buur,p.voor.forEach(tt=>{tt.visible=!w.buur}),g.visible=dt.zicht!==!1,g.scale.setScalar(L?1.9:w.groot||1),g.position.copy(dt.p),g.quaternion.setFromUnitVectors(ve(0,-1,0),dt.dir),g.position.addScaledVector(dt.dir,-.02);let Mt=w.kijkB&&w.kijkB(O),C=w.kijkO&&w.kijkO(O),T=M.blauw.apply(O,Mt||dt.p,q),X=M.oranje.apply(O,C||dt.p,q);_(T,1,0),_(X,-1,3);for(let tt=0;tt<3;tt++)st.includes("b")&&(d[tt].material.opacity=0),st.includes("o")&&(d[tt+3].material.opacity=0);for(let tt in yt){let ft=yt[tt],pt=w.extra4&&w.extra4[tt];ft.root.visible=!!pt,pt&&ft.apply(O,pt.kijk&&pt.kijk(O)||dt.p,q)}for(let[tt,ft]of[...Object.entries(M),...Object.entries(yt)]){let pt=w.loop&&w.loop[tt];if(!pt){w.loop&&(ft.root.position.set(0,0,0),ft.root.rotation.y=0),tt==="coach"&&ft.root.scale.setScalar(1.2);continue}let[Ut,te,gt]=pt(O),Vt=tt==="coach"?1.2:1,ee=tt==="blauw"?0:tt==="oranje"?3:-1;if(ft.root.scale.setScalar(Vt),ft.root.rotation.y=gt,ft.root.position.set(Ut,0,te),ee>=0)for(let Ct=ee;Ct<ee+3;Ct++){let pe=d[Ct].position,Be=pe.x,Pn=pe.z;pe.x=Ut+Be*Math.cos(gt)+Pn*Math.sin(gt),pe.z=te-Be*Math.sin(gt)+Pn*Math.cos(gt),d[Ct].rotation.y+=gt}}me(typeof w.staven=="function"?w.staven(O):w.staven),dt.rol&&g.rotateY(dt.rol),dt.plet&&g.scale.multiply(dt.plet);let ht=w.dopLos&&w.dopLos(O);Gt.visible=!!ht,w.dopLos&&(g.userData.dop.visible=!ht),ht&&(Gt.position.copy(ht.p),Gt.scale.copy(g.scale),Gt.quaternion.setFromUnitVectors(ve(0,-1,0),ht.dir));let at=w.stuk&&w.stuk(O);if(oe.visible=!!at,at&&(oe.position.copy(at.p),oe.rotation.set(at.a,at.a*.7,at.a*1.3)),rt.visible=!!w.shuttle2,rt.scale.setScalar(L?1.9:1.45),w.shuttle2){let tt=w.shuttle2(O);rt.position.copy(tt.p),rt.quaternion.setFromUnitVectors(ve(0,-1,0),tt.dir),tt.rol&&rt.rotateY(tt.rol)}p.schud(w.net&&O>w.net.t&&O<w.net.t+1.6?.11*Math.exp(-(O-w.net.t)*3):0,O,w.net?w.net.z:0);let xt=typeof w.vlakken=="function"?w.vlakken(O):w.vlakken;nt.forEach((tt,ft)=>{let pt=xt&&xt[ft];tt.visible=!!pt,pt&&(tt.position.set((pt[0]+pt[1])/2,.013,(pt[2]+pt[3])/2),tt.scale.set(pt[1]-pt[0],pt[3]-pt[2],1),tt.material.color.set(pt[4]||"#ffd34d"),tt.material.opacity=(pt[5]||.55)*(.86+.14*Math.sin(O*3.4)))}),w.haak&&w.haak(O,{sh:g,spelers:M,dt:q});let vt=d[6];vt.position.x=dt.p.x,vt.position.z=dt.p.z,vt.scale.set(.2,.2,1),vt.material.opacity=dt.zicht!==!1?.75*ae(1-dt.p.y/1.6,0,1):0,$(O,dt,q),p.wandB.visible=f.position.x>-9.6;{let tt=Math.max(g.scale.x,1)*.18/(f.position.distanceTo(g.position)*2*Math.tan(f.fov*Math.PI/360));g.userData.lod(tt>.085)}let it=dt.f,ot=v.attributes.position,St=v.attributes.color;if(E.visible=!!it,it){let tt=it.snel?.2:.26;for(let ft=0;ft<u;ft++){let pt=ft/(u-1),Ut=w.pos(it,Math.max(it.t0,O-tt*(1-pt))),te=w.pos(it,Math.max(it.t0,O-tt*(1-pt)-.01)),gt=Ut.clone().sub(te).cross(f.position.clone().sub(Ut));gt.lengthSq()>1e-12?gt.setLength((it.snel?.055:.034)*(L?2.2:1)*pt):gt.set(0,0,0),ot.setXYZ(ft*2,Ut.x+gt.x,Ut.y+gt.y,Ut.z+gt.z),ot.setXYZ(ft*2+1,Ut.x-gt.x,Ut.y-gt.y,Ut.z-gt.z);let Vt=pt*pt*(it.snel?.85:.55);St.setXYZW(ft*2,1,1,1,Vt),St.setXYZW(ft*2+1,1,1,1,Vt)}ot.needsUpdate=St.needsUpdate=!0}let U=w.raak.find(tt=>O>=tt.t&&O<tt.t+.2);if(y.visible=!!U,U){let tt=(O-U.t)/.2;y.position.copy(U.p),y.scale.setScalar(.06+tt*(U.t===w.smash?.42:.24)),y.material.opacity=(1-tt)*.9,y.quaternion.copy(f.quaternion)}let K=(w.merk||[]).find(tt=>O>=tt.t0&&O<tt.t1);if(_t.visible=!!K,K){let tt=typeof K.p=="function"?K.p(O):K.p,ft=De((O-K.t0)*5);_t.position.copy(tt),_t.quaternion.copy(f.quaternion),_t.scale.setScalar((K.r||.3)*(L?1.7:1)*(1.5-ft*.5)*(1+Math.sin(O*7)*.04))}let j=w.land&&O-w.land.t;if(W.visible=!!w.land&&j>.12,W.visible){W.position.x=w.land.p.x,W.position.z=w.land.p.z;let tt=De(j*2.2);W.scale.setScalar(.5+tt*.75+Math.sin(j*4)*.05),W.material.opacity=tt*.95}l.u.spA.value=bt?1:0,l.u.spA.value=bt&&!L?1:0,bt&&!L&&(q<=0||(Lt=!Lt))&&x(),e.render(a,f)}function H(O,q){if(w=O,fe=-1,O.extra4){et(Object.keys(O.extra4));for(let dt in O.extra4)Object.assign(yt[dt],O.extra4[dt],{tp:null,hy:null,doe:O.doe&&O.doe[dt]})}for(let dt in yt)yt[dt].root.rotation.set(0,0,0),yt[dt].root.position.set(0,0,0);for(let dt of["blauw","oranje"]){let st=M[dt];st.doe=O.doe&&O.doe[dt],st.schuif=0,st.root.rotation.set(0,0,0),st.root.position.set(0,0,0),st.root.scale.setScalar(st.sc)}g.userData.dop.visible=!0,g.userData.dans(0),g.renderOrder=0,Object.assign(M.blauw,{pose:O.poseB,feet:O.voetB,tp:null,hy:null}),Object.assign(M.oranje,{pose:O.poseO,feet:O.voetO,tp:null,hy:null}),b=null,ie(q||0,-1)}let k=0,J=0;function ut(){let O=i.getBoundingClientRect();if(O.width<2||O.height<2||O.width===k&&O.height===J)return!1;k=O.width,J=O.height,Ft&&(e.setPixelRatio(Ft),Ft=0),e.setSize(k,J,!1),f.aspect=k/J;let q=380/Math.sqrt(k*J);return l.rt.setSize(Math.round(k*q),Math.round(J*q)),b=null,!0}function ct(){try{let O=e.getContext(),q=new Uint8Array(4),dt=O.drawingBufferWidth,st=O.drawingBufferHeight;O.bindFramebuffer(O.FRAMEBUFFER,null);for(let Mt=1;Mt<4;Mt++)for(let C=1;C<4;C++)if(q.fill(0),O.readPixels(Math.floor(dt*Mt/4),Math.floor(st*C/4),1,1,O.RGBA,O.UNSIGNED_BYTE,q),q[0]+q[1]+q[2]>6)return!1;return!0}catch{return!0}}function Et(O,q){if(q)n=O;else if(!e.getContext().isContextLost())return n=0,!1;if(!n)return n=O+250,!1;if(O<n)return!1;n=O+1500;let dt;try{if(dt=s(),dt.getContext().isContextLost())throw 0}catch{return!1}let st=e,Mt=Ft||st.getPixelRatio();e=dt,Ft=0,e.setPixelRatio(Mt),st.domElement.replaceWith(e.domElement);try{st.dispose()}catch{}try{st.forceContextLoss()}catch{}return a.environment=Tc(e),k=J=0,n=0,ut(),!0}let Ft=0;function Xt(O,q,dt,st){let Mt=L;L=!1,Ft||(Ft=e.getPixelRatio(),e.setPixelRatio(1),e.setSize(dt,st,!1),k=J=0),f.aspect=dt/st,H(O,q);for(let T=0;T<3;T++)ie(q,-1);let C=e.domElement.toDataURL("image/jpeg",.9);return L=Mt,e.getContext().isContextLost()?"":C}let mt=O=>{let q=O.clone().project(f);return{x:(q.x*.5+.5)*k,y:(-q.y*.5+.5)*J,zicht:q.z<1&&Math.abs(q.x)<1&&Math.abs(q.y)<1}},F=new _r,ge=new bn(ve(0,1,0),0);return{get R(){return e},herstel:Et,leeg:ct,opVloer:(O,q)=>(F.setFromCamera(new Dt(O/k*2-1,1-q/J*2),f),F.ray.intersectPlane(ge,ve(0,0,0))),spelers:M,boven:O=>{L=O,b=null},teken:ie,kies:H,maat:ut,foto:Xt,opScherm:mt,score:(O,q)=>{kt="",p.score(O,q)},spiegel:O=>{bt=O},dpr:r,zetBord:O=>{wt=O},hoofd:O=>(M[O]||yt[O]).head.g.getWorldPosition(ve(0,0,0)),warm:()=>e.compileAsync(a,f).catch(()=>{})}}var jn=(i,t,e)=>new V(i,t,e),Bi=10.4,Qn={serve:1.1,clear:2.85,smash:4.6,blok:5.05,netdrop:6.2},je=7,cn={klaar:{R:[.06,.19,14],L:[-.04,-.19,-14]},serve:{R:[-.17,.1,40],L:[.17,-.06,0]},zij:{R:[-.27,.12,70],L:[.2,-.04,15]},schaar:{R:[.2,.12,5],L:[-.2,-.08,-20]},uitval:{R:[.5,.06,0],L:[-.42,-.1,-45]},blok:{R:[.2,.32,25],L:[-.08,-.2,-10]},rust:{R:[0,.11,10],L:[0,-.11,-10]}},Qu=(i,t={})=>[[i-.62,{hip:-58,chest:-72,lean:0,side:6,cr:.1,rh:[-.02,.02,.2],rd:[.1,1,-.1],lh:[.16,.3,-.08],el:[-.6,-.3,.6]}],[i-.3,{hip:-56,chest:-76,lean:-12,side:10,cr:t.jump?.16:.09,rh:[-.08,.14,.17],rd:[-.25,.95,-.2],lh:[.14,.36,-.06],el:[-.75,.1,.6]}],[i-.15,{hip:-34,chest:-52,lean:-14,side:12,cr:.02,air:t.jump?.24:.05,rh:[-.05,.2,.1],rd:[-.72,-.65,.1],lh:[.24,.16,-.1],el:[-.2,.8,.6],face:.3}],[i-.06,{hip:-12,chest:-22,lean:-4,side:13,cr:0,air:t.jump?.3:.08,rh:[.05,.33,.06],rd:[-.8,.55,.1],lh:[.24,0,-.08],el:[.3,.6,.6],face:.8}],[i,{hip:2,chest:2,lean:t.jump?12:5,side:14,cr:0,air:t.jump?.3:.08,rh:t.jump?[.16,.4,.02]:[.08,.43,.02],rd:t.jump?[.36,.93,0]:[.14,.99,0],lh:[.14,-.12,-.12],el:[.2,.2,.9],face:1}],[i+.09,{hip:12,chest:26,lean:t.jump?26:16,side:8,cr:0,air:t.jump?.24:.05,rh:[.36,.14,-.06],rd:[.86,-.45,-.1],lh:[0,-.22,-.14],el:[.1,-.3,.9],face:.8}],[i+.24,{hip:22,chest:40,lean:t.jump?32:20,side:2,cr:.13,air:0,rh:[.24,-.22,-.24],rd:[.15,-.85,-.5],lh:[-.1,-.2,-.18],el:[.2,-.3,.9],face:.3}],[i+.5,{hip:6,chest:8,lean:16,cr:.1,rh:[.26,-.2,-.08],rd:[.7,.1,-.55]}],[i+.75,{cr:.06}]],Ur={hip:-8},wc=i=>[[i-.12,{cr:.06}],[i+.02,{cr:.03,air:.045}],[i+.14,{cr:.14}]],jg=i=>[0,1,2].flatMap(t=>[[i+t*.42,{hip:0,chest:0,lean:6,cr:.12,rh:[.14,.1,.14],rd:[.1,1,.15],lh:[.18,.06,-.12],face:.8}],[i+t*.42+.2,{hip:0,chest:0,lean:-7,cr:0,air:.15,rh:[.04,.4,.1],rd:[-.05,1,.15],lh:[.05,.4,-.1],face:1}]]),Ac={hip:-30,chest:-36,lean:4,side:0,cr:.04,rh:[-.01,-.21,.25],rd:[-.32,.82,.46],lh:[.34,-.07,.06],el:[-.5,-.7,.05]};function td(i){let t=Qn,e=bc([[0,Ac],[t.serve-.5,Ac],[t.serve-.24,{hip:-34,chest:-44,lean:4,cr:.07,rh:[-.17,-.23,.26],rd:[-.6,-.08,.8],lh:[.34,-.08,.06],el:[-.3,-.85,0]}],[t.serve-.165,{hip:-26,chest:-33,lean:5,cr:.07,rh:[-.1,-.35,.22],rd:[-.55,-.52,.62],lh:[.32,-.03,.03],el:[-.5,-.45,.3]}],[t.serve-.08,{hip:-14,chest:-18,lean:6,cr:.06,rh:[.06,-.33,.12],rd:[-.45,-.85,.2],lh:[.3,.03,-.02],el:[-.6,-.2,.6]}],[t.serve,{hip:-2,chest:-4,lean:6,cr:.04,rh:[.27,-.3,.04],rd:[.55,-.83,0],lh:[.2,.1,-.1],el:[-.5,-.4,.7],face:.3}],[t.serve+.13,{hip:10,chest:16,lean:0,cr:.02,rh:[.33,.12,-.1],rd:[.62,.77,-.1],lh:[.1,.05,-.18],el:[.1,-.6,.8],face:.2}],[t.serve+.3,{hip:14,chest:24,lean:0,cr:.02,rh:[.17,.27,-.2],rd:[-.3,.85,-.4],lh:[.08,-.05,-.18],el:[.4,-.5,.7]}],[t.serve+.7,Ur],...wc(t.clear),[t.clear+.5,{hip:-45,chest:-52,lean:6,cr:.1,rh:[.08,-.02,.14],rd:[.3,.93,0],lh:[.24,.12,-.05]}],...Qu(t.smash,{jump:1}),[t.netdrop-.42,{hip:-14,chest:-22,lean:17,cr:.08,rh:[.24,-.02,.08],rd:[.7,.7,0]}],[t.netdrop-.12,{hip:-22,chest:-34,lean:15,cr:.05,rh:[.38,.05,.06],rd:[.88,.42,.05],rn:[.3,.95,0],lh:[-.24,-.06,-.26],el:[-.2,-.9,.3]}],[t.netdrop,{hip:-22,chest:-34,lean:18,cr:.05,rh:[.41,.07,.05],rd:[.9,.4,.1],rn:[.35,.94,0],lh:[-.3,-.02,-.28],el:[-.2,-.9,.3],face:.25}],[t.netdrop+.16,{hip:-22,chest:-32,lean:19,cr:.05,rh:[.42,.12,.04],rd:[.88,.5,.1],rn:[.35,.94,0],lh:[-.3,-.02,-.28],el:[-.2,-.9,.3],face:.2}],[t.netdrop+.6,{hip:-16,chest:-20,lean:14,cr:.05,rh:[.34,0,.05],rd:[.75,.66,0],lh:[-.1,-.12,-.22]}],[je+.3,Ur],...jg(je+.55),[je+2.1,{hip:0,chest:0,lean:4,cr:.03,rh:[.12,-.28,.08],rd:[.85,-.3,0],lh:[.06,-.36,-.06]}],[Bi-.15,Ac]]),n=Ec({x:-2.55,z:.6,dir:1,stance:cn.serve},[{t0:1.4,t1:1.95,x:-3.1,z:.1,n:3,last:"R",stance:cn.klaar},{t0:2.98,t1:4.12,x:-5.05,z:-.35,n:5,last:"R",stance:cn.zij,yaw:45},{t0:4.33,t1:4.8,x:-4.55,z:-.3,jump:1,last:"L",stance:cn.schaar},{t0:4.95,t1:6.14,x:-1.52,z:.1,n:5,last:"R",stance:cn.uitval,h:.1},{t0:6.75,t1:7.4,x:-2.1,z:.2,n:3,last:"R",stance:cn.rust},{t0:9.05,t1:10.1,x:-2.55,z:.6,n:4,last:"L",stance:cn.serve}]),s=bc([[0,Ur],[t.serve-.3,{cr:.1}],...wc(t.serve),[t.serve+.55,{hip:-45,chest:-52,lean:4,cr:.09,rh:[.08,-.02,.14],rd:[.3,.93,0],lh:[.24,.12,-.05]}],...Qu(t.clear),...wc(t.smash-.02).slice(0,2),[t.smash+.18,{hip:-10,chest:-16,lean:18,cr:.19,rh:[.12,-.2,.2],rd:[.35,.1,.9],rn:[1,.2,0]}],[t.blok,{hip:-14,chest:-22,lean:20,cr:.22,rh:[.27,-.22,.2],rd:[.6,-.38,.68],rn:[.9,.4,0],lh:[.05,-.12,-.3],el:[-.5,-.6,.5],face:.7}],[t.blok+.18,{hip:-8,chest:-12,lean:18,cr:.18,rh:[.33,-.14,.12],rd:[.72,.1,.55],rn:[.9,.4,0],lh:[.05,-.12,-.3],face:.2}],[t.blok+.6,Ur],[t.netdrop-.1,{cr:.07}],[t.netdrop+.25,{cr:.15,lean:20,face:.5}],[je-.28,{hip:-12,chest:-20,lean:26,cr:.1,rh:[.3,-.05,.08],rd:[.85,.3,0],lh:[-.1,-.1,-.24],face:.8}],[je+.06,{hip:-22,chest:-34,lean:40,cr:.05,rh:[.38,-.12,.05],rd:[.93,.1,0],rn:[.3,.95,0],lh:[-.3,.02,-.26],el:[-.2,-.9,.3],face:1}],[je+.5,{hip:-20,chest:-30,lean:36,cr:.05,rh:[.33,-.2,.05],rd:[.9,.1,0],lh:[-.2,-.1,-.26],el:[-.2,-.9,.3],face:-1}],[je+1.2,{hip:0,chest:0,lean:17,cr:.05,rh:[.12,-.34,.06],rd:[.92,-.12,.1],lh:[.06,-.38,-.04],face:-1}],[je+1.8,{hip:0,chest:0,lean:13,cr:.03,rh:[.1,-.35,.06],rd:[.93,-.12,.1],lh:[.06,-.38,-.04],face:-1}],[je+2.3,{hip:0,chest:0,lean:4,cr:.03,rh:[.12,-.3,.06],rd:[.85,-.2,0],lh:[.08,-.34,-.05]}],[Bi-.1,Ur]]),r=Ec({x:2.7,z:-.6,dir:-1,stance:cn.klaar},[{t0:1.24,t1:2.4,x:5.1,z:-.5,n:5,last:"R",stance:cn.zij,yaw:45},{t0:2.62,t1:3.05,x:4.85,z:-.5,jump:1,last:"L",stance:cn.schaar},{t0:3.2,t1:4.2,x:3,z:-.1,n:4,last:"R",stance:cn.klaar},{t0:4.68,t1:4.98,x:2.92,z:-.16,n:1,last:"R",stance:cn.blok},{t0:5.3,t1:5.75,x:3,z:-.1,n:2,last:"R",stance:cn.klaar},{t0:6.36,t1:7.06,x:1.72,z:0,n:3,last:"R",stance:cn.uitval,h:.1},{t0:7.6,t1:8.2,x:2.05,z:0,n:2,last:"L",stance:cn.rust},{t0:8.95,t1:10.1,x:2.7,z:-.6,n:4,last:"R",stance:cn.klaar}]),{blauw:a,oranje:o}=i;Object.assign(a,{pose:e,feet:n}),Object.assign(o,{pose:s,feet:r});let c={serve:a.solve(t.serve).blade,clear:o.solve(t.clear).blade,smash:a.solve(t.smash).blade,blok:o.solve(t.blok).blade,netdrop:a.solve(t.netdrop).blade},l=jn(.62,.05,.22),h=(x,g,u,v,E,y)=>[x,jn(x.x+(g.x-x.x)*v,x.y+u,x.z+(g.z-x.z)*v),jn(x.x+(g.x-x.x)*y,g.y+E,x.z+(g.z-x.z)*y),g],p=[{t0:t.serve,t1:t.clear,p:h(c.serve,c.clear,4.6,.42,2.5,.95),e:1.25},{t0:t.clear,t1:t.smash,p:h(c.clear,c.smash,2.3,.4,2.6,.97),e:1.35},{t0:t.smash,t1:t.blok,p:[c.smash,jn(-1.9,2.18,c.smash.z*.67+c.blok.z*.33),jn(.75,1.72,c.smash.z*.3+c.blok.z*.7),c.blok],e:1.15,snel:1},{t0:t.blok,t1:t.netdrop,p:h(c.blok,c.netdrop,1.95,.45,1.05,.88),e:1.3},{t0:t.netdrop,t1:je,p:[c.netdrop,jn(c.netdrop.x+.2,2.02,.14),jn(.42,2.12,.2),l],e:1}],m=(x,g)=>{let u=1-g;return x[0].clone().multiplyScalar(u*u*u).addScaledVector(x[1],3*u*u*g).addScaledVector(x[2],3*u*g*g).addScaledVector(x[3],g*g*g)},d=(x,g)=>m(x.p,1-(1-ae((g-x.t0)/(x.t1-x.t0),0,1))**x.e);function _(x){if(x<t.serve){let y=ae((x-t.serve+.2)/.2,0,1),M=Zu(a.solve(Math.min(x,t.serve-.2)));return y>0&&(M.p.lerp(c.serve,y*y),M.dir.lerp(jn(.1,-1,0),y).normalize()),{p:M.p,dir:M.dir,zicht:x>.02}}let g=p.find(y=>x<y.t1);if(g){let y=d(g,x),M=d(g,Math.min(g.t1,x+.012)),S=d(g,Math.max(g.t0,x-.012));return{p:y,dir:M.sub(S).normalize(),zicht:!0,f:g}}let u=ae((x-je)/.5,0,1),v=l.clone().add(jn(u*.13,Math.abs(Math.sin(u*Math.PI*2))*.09*(1-u),u*.04)),E=De(u*1.4);return{p:v,dir:jn(E*.97,-1+E*.82,0).normalize(),zicht:x<Bi-.3,ligt:1}}return{poseB:e,voetB:n,poseO:s,voetO:r,shuttle:_,raak:c,vlucht:p,pos:d}}var xn=i=>document.getElementById(i),Rc=xn("podium"),ed=matchMedia("(prefers-reduced-motion: reduce)").matches,Bs=i=>new Promise(t=>setTimeout(t,i));window.startRally=async function(i){i("letters"),await Promise.race([document.fonts.load('40px "Lilita One"'),Bs(1500)]).catch(()=>{}),i("logo");let t=await Promise.race([new Promise(D=>{let z=new Image;z.onload=()=>D(z),z.onerror=()=>D(null),z.src="v3/logo.png"}),Bs(4e3).then(()=>null)]),e;for(let D=1;!e;D++){i("zaal en spelers"+(D>1?`, poging ${D}`:"")),await Bs(30);try{if(e=await ju(Rc,t),e.R.getContext().isContextLost())throw new Error("3D-beeld losgelaten")}catch(z){if(e=null,Rc.querySelectorAll("canvas").forEach(G=>G.remove()),D>2)throw z;await Bs(700)}}i("rally"),await Bs(20);let n=td(e.spelers),s={poseB:n.poseB,voetB:n.voetB,poseO:n.poseO,voetO:n.voetO,pos:n.pos,shuttle:n.shuttle,smash:Qn.smash,raak:Object.entries(n.raak).map(([D,z])=>({t:Qn[D],p:z})),land:{t:je,p:lt(.72,0,.24)},doe:{blauw:{knijp:D=>D<Qn.serve-.16}},kijkB:D=>D>je+.45&&D<9.3?lt(2.5,1.5,7):null,namenBord:["MIK","ORANJE"],stand:D=>D>je+.5?[5,2,0]:[4,2,0]},r=[[0,"Service","Mik slaat onderhands en hoog."],[Qn.clear-.45,"Clear","Oranje slaat hoog en ver naar achteren."],[Qn.smash-.4,"Smash","Mik springt en slaat hard naar beneden."],[Qn.blok-.02,"Verdedigen","Oranje houdt de shuttle nog net in het spel."],[Qn.netdrop-.35,"Netdrop","Mik tikt de shuttle zacht over het net."],[je,"Punt voor Mik!","De shuttle ligt bij Oranje op de grond."]],a=ed?Qn.smash:.3,o=!ed,c=!1,l=!1,h=0,p=-1;function m(D,z){let G=e.hoofd(z);G.y+=z==="blauw"?.72:.36;let $=e.opScherm(G),W=D.offsetWidth,nt=Rc.clientWidth;D.style.opacity=$.zicht?1:0,D.style.transform=`translate(${Math.max(4,Math.min(nt-W-4,$.x-W/2))}px,${Math.max(4,$.y-(l?44:27))}px)`}function d(){m(xn("nb"),"blauw"),m(xn("no"),"oranje"),xn("punt").classList.toggle("aan",a>je+.5&&a<9.6),xn("tijd").value=a/Bi*1e3;let D=r.length-1;for(;a<r[D][0];)D--;D!==p&&(p=D,xn("slag").textContent=r[D][1],xn("uitleg").textContent=r[D][2])}let _=D=>{e.teken(a,D),d()},x=()=>{xn("speel").textContent=o?"Pauze":"Afspelen"};xn("speel").onclick=()=>{o=!o,x()},xn("traag").onclick=()=>{c=!c,xn("traag").setAttribute("aria-pressed",c)},xn("tijd").oninput=D=>{a=D.target.value/1e3*Bi,o=!1,x(),_(-1)},xn("hoog").onclick=()=>{l=!l,xn("hoog").setAttribute("aria-pressed",l),e.boven(l),_(-1)};let g=[],u=40,v=0,E=0,y=new Uint8Array(4);function M(){let D=e.R.getContext(),z=performance.now();for(let G=0;G<4;G++)e.teken(a,0),D.readPixels(0,0,1,1,D.RGBA,D.UNSIGNED_BYTE,y);return(performance.now()-z)/4}function S(D){e.R.setPixelRatio(D)}function f(D){if(!(D>0)||D>.25){g=[],u=Math.max(u,20);return}if(u>0){u--;return}if(g.push(D),g.length<90)return;let z=g.sort((G,$)=>G-$)[45];if(g=[],z<1/48||v>2){E=0;return}if(++E<2||M()<14){u=10;return}E=0,u=40,v++,v===1?e.spiegel(!1):S(v===2?Math.min(e.dpr,1.4):1)}let b=0,w=!1,R=[],I=()=>{w=!0,h=0;let D=performance.now();R=[D+600,D+2e3,D+5e3]},L=()=>{b=b||Date.now()},N=()=>{document.hidden||(b&&Date.now()-b>900&&I(),b=0)};document.addEventListener("visibilitychange",()=>document.hidden?L():N()),addEventListener("pagehide",L),addEventListener("pageshow",N),addEventListener("beeldterug",I);function P(D){requestAnimationFrame(P);let z=h?(D-h)/1e3:0,G=performance.now();h=D,R.length&&G>R[0]&&(R.shift(),e.teken(a,0),e.leeg()&&(w=!0)),e.herstel(G,w)&&_(-1),w=!1;let $=e.maat();if(!o){g=[],u=20,$&&_(-1);return}a+=Math.min(z,.05)*(c?.25:1),a>=Bi&&(a-=Bi),_($?-1:Math.min(z,.05)*(c?.25:1)),f(z)}i("eerste beeld"),await Bs(20),e.maat(),e.kies(s,a),d(),x(),i(""),xn("laden").remove();for(let D of document.querySelectorAll("button,input"))D.disabled=!1;window.SCENE={pod:e,scene:s,zet(D){o=!1,x(),a=D,_(-1)},get staat(){return{t:a,loopt:o,trap:v}}},requestAnimationFrame(P)};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
