(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const el="180",ff=0,Pl=1,uf=2,eh=1,nh=2,On=3,oi=0,qe=1,We=2,ri=0,hs=1,Ll=2,Il=3,Dl=4,df=5,yi=100,pf=101,mf=102,gf=103,_f=104,xf=200,vf=201,Mf=202,yf=203,$a=204,ja=205,bf=206,Sf=207,Ef=208,wf=209,Tf=210,Af=211,Rf=212,Cf=213,Pf=214,Za=0,Ka=1,Ja=2,ms=3,Qa=4,to=5,eo=6,no=7,ia=0,Lf=1,If=2,ai=0,Df=1,Uf=2,Nf=3,Ff=4,zf=5,Of=6,ih=7,sh=300,gs=301,_s=302,io=303,so=304,sa=306,jr=1e3,Ti=1001,ro=1002,ln=1003,Bf=1004,fr=1005,An=1006,ua=1007,Ai=1008,Ln=1009,rh=1010,ah=1011,Gs=1012,nl=1013,Fi=1014,Rn=1015,ir=1016,il=1017,sl=1018,Vs=1020,oh=35902,lh=35899,ch=1021,hh=1022,Sn=1023,Ws=1026,Xs=1027,rl=1028,al=1029,fh=1030,ol=1031,ll=1033,kr=33776,Hr=33777,Gr=33778,Vr=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,fo=37492,uo=37496,po=37808,mo=37809,go=37810,_o=37811,xo=37812,vo=37813,Mo=37814,yo=37815,bo=37816,So=37817,Eo=37818,wo=37819,To=37820,Ao=37821,Ro=36492,Co=36494,Po=36495,Lo=36283,Io=36284,Do=36285,Uo=36286,kf=3200,Hf=3201,cl=0,Gf=1,kn="",je="srgb",xs="srgb-linear",Zr="linear",ue="srgb",Xi=7680,Ul=519,Vf=512,Wf=513,Xf=514,uh=515,qf=516,Yf=517,$f=518,jf=519,Nl=35044,Fl="300 es",Cn=2e3,Kr=2001;class bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zl=1234567;const Bs=Math.PI/180,qs=180/Math.PI;function Ss(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function hl(i,t){return(i%t+t)%t}function Zf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Kf(i,t,e){return i!==t?(e-i)/(t-i):0}function ks(i,t,e){return(1-e)*i+e*t}function Jf(i,t,e,n){return ks(i,t,1-Math.exp(-e*n))}function Qf(i,t=1){return t-Math.abs(hl(i,t*2)-t)}function tu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function eu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function nu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function iu(i,t){return i+Math.random()*(t-i)}function su(i){return i*(.5-Math.random())}function ru(i){i!==void 0&&(zl=i);let t=zl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function au(i){return i*Bs}function ou(i){return i*qs}function lu(i){return(i&i-1)===0&&i!==0}function cu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fu(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function os(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function He(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const uu={DEG2RAD:Bs,RAD2DEG:qs,generateUUID:Ss,clamp:ne,euclideanModulo:hl,mapLinear:Zf,inverseLerp:Kf,lerp:ks,damp:Jf,pingpong:Qf,smoothstep:tu,smootherstep:eu,randInt:nu,randFloat:iu,randFloatSpread:su,seededRandom:ru,degToRad:au,radToDeg:ou,isPowerOfTwo:lu,ceilPowerOfTwo:cu,floorPowerOfTwo:hu,setQuaternionFromProperEuler:fu,normalize:He,denormalize:os};class Kt{constructor(t=0,e=0){Kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],M=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=M;return}if(u!==M||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*M,S=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const L=Math.sqrt(w),I=Math.atan2(L,p*S);m=Math.sin(m*I)/L,o=Math.sin(o*I)/L}const b=o*S;if(l=l*m+f*b,c=c*m+d*b,h=h*m+g*b,u=u*m+M*b,m===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return da.copy(this).projectOnVector(t),this.sub(da)}reflect(t){return this.sub(da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const da=new W,Ol=new hi;class jt{constructor(t,e,n,s,r,a,o,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],M=s[0],m=s[3],p=s[6],S=s[1],w=s[4],b=s[7],L=s[2],I=s[5],N=s[8];return r[0]=a*M+o*S+l*L,r[3]=a*m+o*w+l*I,r[6]=a*p+o*b+l*N,r[1]=c*M+h*S+u*L,r[4]=c*m+h*w+u*I,r[7]=c*p+h*b+u*N,r[2]=f*M+d*S+g*L,r[5]=f*m+d*w+g*I,r[8]=f*p+d*b+g*N,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return t[0]=u*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=f*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=d*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(pa.makeScale(t,e)),this}rotate(t){return this.premultiply(pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const pa=new jt;function dh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function du(){const i=Ys("canvas");return i.style.display="block",i}const Bl={};function $s(i){i in Bl||(Bl[i]=!0,console.warn(i))}function pu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const kl=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mu(){const i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?Zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $s("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $s("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:t,whitePoint:n,transfer:Zr,toXYZ:kl,fromXYZ:Hl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:kl,fromXYZ:Hl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}const re=mu();function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let qi;class gu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qi===void 0&&(qi=Ys("canvas")),qi.width=t.width,qi.height=t.height;const s=qi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ys("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let _u=0;class fl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ma(s[a].image)):r.push(ma(s[a]))}else r=ma(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xu=0;const ga=new W;class Fe extends bs{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=Ti,s=Ti,r=An,a=Ai,o=Sn,l=Ln,c=Fe.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Ss(),this.name="",this.source=new fl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ga).x}get height(){return this.source.getSize(ga).y}get depth(){return this.source.getSize(ga).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jr:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jr:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=sh;Fe.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,n=0,s=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,b=(d+1)/2,L=(p+1)/2,I=(h+f)/4,N=(u+M)/4,B=(g+m)/4;return w>b&&w>L?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=I/n,r=N/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=I/s,r=B/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=N/r,s=B/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-M)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vu extends bs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Fe(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new fl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends vu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ph extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mu extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ki{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(t.matrixWorld),this.union(ur)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),dr.subVectors(this.max,Cs),Yi.subVectors(t.a,Cs),$i.subVectors(t.b,Cs),ji.subVectors(t.c,Cs),$n.subVectors($i,Yi),jn.subVectors(ji,$i),di.subVectors(Yi,ji);let e=[0,-$n.z,$n.y,0,-jn.z,jn.y,0,-di.z,di.y,$n.z,0,-$n.x,jn.z,0,-jn.x,di.z,0,-di.x,-$n.y,$n.x,0,-jn.y,jn.x,0,-di.y,di.x,0];return!_a(e,Yi,$i,ji,dr)||(e=[1,0,0,0,1,0,0,0,1],!_a(e,Yi,$i,ji,dr))?!1:(pr.crossVectors($n,jn),e=[pr.x,pr.y,pr.z],_a(e,Yi,$i,ji,dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Dn=[new W,new W,new W,new W,new W,new W,new W,new W],xn=new W,ur=new ki,Yi=new W,$i=new W,ji=new W,$n=new W,jn=new W,di=new W,Cs=new W,dr=new W,pr=new W,pi=new W;function _a(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pi.fromArray(i,r);const o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const yu=new ki,Ps=new W,xa=new W;class Es{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):yu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);const e=Ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(xa)),this.expandByPoint(Ps.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Un=new W,va=new W,mr=new W,Zn=new W,Ma=new W,gr=new W,ya=new W;class mh{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){va.copy(t).add(e).multiplyScalar(.5),mr.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(va);const r=t.distanceTo(e)*.5,a=-this.direction.dot(mr),o=Zn.dot(this.direction),l=-Zn.dot(mr),c=Zn.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const M=1/h;u*=M,f*=M,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(va).addScaledVector(mr,f),d}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){Ma.subVectors(e,t),gr.subVectors(n,t),ya.crossVectors(Ma,gr);let a=this.direction.dot(ya),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zn.subVectors(this.origin,t);const l=o*this.direction.dot(gr.crossVectors(Zn,gr));if(l<0)return null;const c=o*this.direction.dot(Ma.cross(Zn));if(c<0||l+c>a)return null;const h=-o*Zn.dot(ya);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,M,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,M,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,M,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),a=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,M=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-M*c,e[9]=-o*l,e[2]=M-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,M=c*u;e[0]=f+M*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=M+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,M=c*u;e[0]=f-M*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=M-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,M=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+M,e[1]=l*u,e[5]=M*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=M-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-M*u}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+M,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=M*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bu,t,Su)}lookAt(t,e,n){const s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Kn.crossVectors(n,en),Kn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Kn.crossVectors(n,en)),Kn.normalize(),_r.crossVectors(en,Kn),s[0]=Kn.x,s[4]=_r.x,s[8]=en.x,s[1]=Kn.y,s[5]=_r.y,s[9]=en.y,s[2]=Kn.z,s[6]=_r.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],M=n[6],m=n[10],p=n[14],S=n[3],w=n[7],b=n[11],L=n[15],I=s[0],N=s[4],B=s[8],A=s[12],T=s[1],_=s[5],v=s[9],x=s[13],E=s[2],P=s[6],D=s[10],G=s[14],k=s[3],V=s[7],Z=s[11],_t=s[15];return r[0]=a*I+o*T+l*E+c*k,r[4]=a*N+o*_+l*P+c*V,r[8]=a*B+o*v+l*D+c*Z,r[12]=a*A+o*x+l*G+c*_t,r[1]=h*I+u*T+f*E+d*k,r[5]=h*N+u*_+f*P+d*V,r[9]=h*B+u*v+f*D+d*Z,r[13]=h*A+u*x+f*G+d*_t,r[2]=g*I+M*T+m*E+p*k,r[6]=g*N+M*_+m*P+p*V,r[10]=g*B+M*v+m*D+p*Z,r[14]=g*A+M*x+m*G+p*_t,r[3]=S*I+w*T+b*E+L*k,r[7]=S*N+w*_+b*P+L*V,r[11]=S*B+w*v+b*D+L*Z,r[15]=S*A+w*x+b*G+L*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],M=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+M*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],M=t[13],m=t[14],p=t[15],S=u*m*c-M*f*c+M*l*d-o*m*d-u*l*p+o*f*p,w=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,b=h*M*c-g*u*c+g*o*d-a*M*d-h*o*p+a*u*p,L=g*u*l-h*M*l-g*o*f+a*M*f+h*o*m-a*u*m,I=e*S+n*w+s*b+r*L;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/I;return t[0]=S*N,t[1]=(M*f*r-u*m*r-M*s*d+n*m*d+u*s*p-n*f*p)*N,t[2]=(o*m*r-M*l*r+M*s*c-n*m*c-o*s*p+n*l*p)*N,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*N,t[4]=w*N,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*N,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*N,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*N,t[8]=b*N,t[9]=(g*u*r-h*M*r-g*n*d+e*M*d+h*n*p-e*u*p)*N,t[10]=(a*M*r-g*o*r+g*n*c-e*M*c-a*n*p+e*o*p)*N,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*N,t[12]=L*N,t[13]=(h*M*s-g*u*s+g*n*f-e*M*f-h*n*m+e*u*m)*N,t[14]=(g*o*s-a*M*s-g*n*l+e*M*l+a*n*m-e*o*m)*N,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*N,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,M=a*h,m=a*u,p=o*u,S=l*c,w=l*h,b=l*u,L=n.x,I=n.y,N=n.z;return s[0]=(1-(M+p))*L,s[1]=(d+b)*L,s[2]=(g-w)*L,s[3]=0,s[4]=(d-b)*I,s[5]=(1-(f+p))*I,s[6]=(m+S)*I,s[7]=0,s[8]=(g+w)*N,s[9]=(m-S)*N,s[10]=(1-(f+M))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Zi.set(s[0],s[1],s[2]).length();const a=Zi.set(s[4],s[5],s[6]).length(),o=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);const c=1/r,h=1/a,u=1/o;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,e.setFromRotationMatrix(vn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Cn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,M;if(l)g=r/(a-r),M=a*r/(a-r);else if(o===Cn)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Kr)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Cn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,M;if(l)g=1/(a-r),M=a/(a-r);else if(o===Cn)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===Kr)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Zi=new W,vn=new ce,bu=new W(0,0,0),Su=new W(1,1,1),Kn=new W,_r=new W,en=new W,Gl=new ce,Vl=new hi;class Je{constructor(t=0,e=0,n=0,s=Je.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Je.DEFAULT_ORDER="XYZ";class gh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Eu=0;const Wl=new W,Ki=new hi,Nn=new ce,xr=new W,Ls=new W,wu=new W,Tu=new hi,Xl=new W(1,0,0),ql=new W(0,1,0),Yl=new W(0,0,1),$l={type:"added"},Au={type:"removed"},Ji={type:"childadded",child:null},ba={type:"childremoved",child:null};class Ce extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new W,e=new Je,n=new hi,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new jt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(Xl,t)}rotateY(t){return this.rotateOnAxis(ql,t)}rotateZ(t){return this.rotateOnAxis(Yl,t)}translateOnAxis(t,e){return Wl.copy(t).applyQuaternion(this.quaternion),this.position.add(Wl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xl,t)}translateY(t){return this.translateOnAxis(ql,t)}translateZ(t){return this.translateOnAxis(Yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xr.copy(t):xr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Ls,xr,this.up):Nn.lookAt(xr,Ls,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Nn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($l),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Au),ba.child=t,this.dispatchEvent(ba),ba.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($l),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,wu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,Tu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ce.DEFAULT_UP=new W(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new W,Fn=new W,Sa=new W,zn=new W,Qi=new W,ts=new W,jl=new W,Ea=new W,wa=new W,Ta=new W,Aa=new Te,Ra=new Te,Ca=new Te;class yn{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mn.subVectors(s,e),Fn.subVectors(n,e),Sa.subVectors(t,e);const a=Mn.dot(Mn),o=Mn.dot(Fn),l=Mn.dot(Sa),c=Fn.dot(Fn),h=Fn.dot(Sa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Aa.setScalar(0),Ra.setScalar(0),Ca.setScalar(0),Aa.fromBufferAttribute(t,e),Ra.fromBufferAttribute(t,n),Ca.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Aa,r.x),a.addScaledVector(Ra,r.y),a.addScaledVector(Ca,r.z),a}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),Fn.subVectors(t,e),Mn.cross(Fn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),Mn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return yn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Qi.subVectors(s,n),ts.subVectors(r,n),Ea.subVectors(t,n);const l=Qi.dot(Ea),c=ts.dot(Ea);if(l<=0&&c<=0)return e.copy(n);wa.subVectors(t,s);const h=Qi.dot(wa),u=ts.dot(wa);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Qi,a);Ta.subVectors(t,r);const d=Qi.dot(Ta),g=ts.dot(Ta);if(g>=0&&d<=g)return e.copy(r);const M=d*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ts,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return jl.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(jl,o);const p=1/(m+M+f);return a=M*p,o=f*p,e.copy(n).addScaledVector(Qi,a).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Pa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=hl(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Pa(a,r,t+1/3),this.g=Pa(a,r,t),this.b=Pa(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const n=_h[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return re.workingToColorSpace(Oe.copy(this),t),Math.round(ne(Oe.r*255,0,255))*65536+Math.round(ne(Oe.g*255,0,255))*256+Math.round(ne(Oe.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Oe.copy(this),e);const n=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=je){re.workingToColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,s=Oe.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(vr);const n=ks(Jn.h,vr.h,e),s=ks(Jn.s,vr.s,e),r=ks(Jn.l,vr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Ft;Ft.NAMES=_h;let Ru=0;class Hi extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=hs,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=ja,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$a&&(n.blendSrc=this.blendSrc),this.blendDst!==ja&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ul&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ke extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new W,Mr=new Kt;let Cu=0;class be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nl,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mr.fromBufferAttribute(this,e),Mr.applyMatrix3(t),this.setXY(e,Mr.x,Mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=os(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=os(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=os(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=os(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nl&&(t.usage=this.usage),t}}class xh extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vh extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Pu=0;const un=new ce,La=new Ce,es=new W,nn=new ki,Is=new ki,De=new W;class Se extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dh(t)?vh:xh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return La.lookAt(t),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(nn.min,Is.min),nn.expandByPoint(De),De.addVectors(nn.max,Is.max),nn.expandByPoint(De)):(nn.expandByPoint(Is.min),nn.expandByPoint(Is.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)De.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(t,c),De.add(es)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let B=0;B<n.count;B++)o[B]=new W,l[B]=new W;const c=new W,h=new W,u=new W,f=new Kt,d=new Kt,g=new Kt,M=new W,m=new W;function p(B,A,T){c.fromBufferAttribute(n,B),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,T),f.fromBufferAttribute(r,B),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,T),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const _=1/(d.x*g.y-g.x*d.y);isFinite(_)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(_),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(_),o[B].add(M),o[A].add(M),o[T].add(M),l[B].add(m),l[A].add(m),l[T].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let B=0,A=S.length;B<A;++B){const T=S[B],_=T.start,v=T.count;for(let x=_,E=_+v;x<E;x+=3)p(t.getX(x+0),t.getX(x+1),t.getX(x+2))}const w=new W,b=new W,L=new W,I=new W;function N(B){L.fromBufferAttribute(s,B),I.copy(L);const A=o[B];w.copy(A),w.sub(L.multiplyScalar(L.dot(A))).normalize(),b.crossVectors(I,A);const _=b.dot(l[B])<0?-1:1;a.setXYZW(B,w.x,w.y,w.z,_)}for(let B=0,A=S.length;B<A;++B){const T=S[B],_=T.start,v=T.count;for(let x=_,E=_+v;x<E;x+=3)N(t.getX(x+0)),N(t.getX(x+1)),N(t.getX(x+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),M=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new be(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zl=new ce,mi=new mh,yr=new Es,Kl=new W,br=new W,Sr=new W,Er=new W,Ia=new W,wr=new W,Jl=new W,Tr=new W;class ie extends Ce{constructor(t=new Se,e=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){wr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Ia.fromBufferAttribute(u,t),a?wr.addScaledVector(Ia,h):wr.addScaledVector(Ia.sub(e),h))}e.add(wr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(yr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(yr,Kl)===null||mi.origin.distanceToSquared(Kl)>(t.far-t.near)**2))&&(Zl.copy(r).invert(),mi.copy(t.ray).applyMatrix4(Zl),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=f.length;g<M;g++){const m=f[g],p=a[m.materialIndex],S=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=S,L=w;b<L;b+=3){const I=o.getX(b),N=o.getX(b+1),B=o.getX(b+2);s=Ar(this,p,t,n,c,h,u,I,N,B),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let m=g,p=M;m<p;m+=3){const S=o.getX(m),w=o.getX(m+1),b=o.getX(m+2);s=Ar(this,a,t,n,c,h,u,S,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=f.length;g<M;g++){const m=f[g],p=a[m.materialIndex],S=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=S,L=w;b<L;b+=3){const I=b,N=b+1,B=b+2;s=Ar(this,p,t,n,c,h,u,I,N,B),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let m=g,p=M;m<p;m+=3){const S=m,w=m+1,b=m+2;s=Ar(this,a,t,n,c,h,u,S,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Lu(i,t,e,n,s,r,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===oi,o),l===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Tr);return c<e.near||c>e.far?null:{distance:c,point:Tr.clone(),object:i}}function Ar(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,br),i.getVertexPosition(l,Sr),i.getVertexPosition(c,Er);const h=Lu(i,t,e,n,br,Sr,Er,Jl);if(h){const u=new W;yn.getBarycoord(Jl,br,Sr,Er,u),s&&(h.uv=yn.getInterpolatedAttribute(s,o,l,c,u,new Kt)),r&&(h.uv1=yn.getInterpolatedAttribute(r,o,l,c,u,new Kt)),a&&(h.normal=yn.getInterpolatedAttribute(a,o,l,c,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new W,materialIndex:0};yn.getNormal(br,Sr,Er,f.normal),h.face=f,h.barycoord=u}return h}class qn extends Se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(M,m,p,S,w,b,L,I,N,B,A){const T=b/N,_=L/B,v=b/2,x=L/2,E=I/2,P=N+1,D=B+1;let G=0,k=0;const V=new W;for(let Z=0;Z<D;Z++){const _t=Z*_-x;for(let It=0;It<P;It++){const Wt=It*T-v;V[M]=Wt*S,V[m]=_t*w,V[p]=E,c.push(V.x,V.y,V.z),V[M]=0,V[m]=0,V[p]=I>0?1:-1,h.push(V.x,V.y,V.z),u.push(It/N),u.push(1-Z/B),G+=1}}for(let Z=0;Z<B;Z++)for(let _t=0;_t<N;_t++){const It=f+_t+P*Z,Wt=f+_t+P*(Z+1),Qt=f+(_t+1)+P*(Z+1),Jt=f+(_t+1)+P*Z;l.push(It,Wt,Jt),l.push(Wt,Qt,Jt),k+=6}o.addGroup(d,k,A),d+=k,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function vs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){const t={};for(let e=0;e<i.length;e++){const n=vs(i[e]);for(const s in n)t[s]=n[s]}return t}function Iu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Du={clone:vs,merge:Ge};var Uu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uu,this.fragmentShader=Nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Iu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class yh extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new W,Ql=new Kt,tc=new Kt;class dn extends yh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,Ql,tc),e.subVectors(tc,Ql)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Bs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ns=-90,is=1;class Fu extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(ns,is,t,e);s.layers=this.layers,this.add(s);const r=new dn(ns,is,t,e);r.layers=this.layers,this.add(r);const a=new dn(ns,is,t,e);a.layers=this.layers,this.add(a);const o=new dn(ns,is,t,e);o.layers=this.layers,this.add(o);const l=new dn(ns,is,t,e);l.layers=this.layers,this.add(l);const c=new dn(ns,is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class bh extends Fe{constructor(t=[],e=gs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zu extends zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:ri});r.uniforms.tEquirect.value=e;const a=new ie(s,r),o=e.minFilter;return e.minFilter===Ai&&(e.minFilter=An),new Fu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class _e extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ou={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const M of t.hand.values()){const m=e.getJointPose(M,n),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ou)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ul{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new ul(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Bu extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ku extends Fe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ln,h=ln,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ec extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ss=new ce,nc=new ce,Rr=[],ic=new ki,Hu=new ce,Ds=new ie,Us=new Es;class Pi extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ec(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),ic.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(ic)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Us.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),t.ray.intersectsSphere(Us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),nc.multiplyMatrices(n,ss),Ds.matrixWorld=nc,Ds.raycast(t,Rr);for(let a=0,o=Rr.length;a<o;a++){const l=Rr[a];l.instanceId=r,l.object=this,e.push(l)}Rr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ec(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ku(new Float32Array(s*this.count),s,this.count,rl,Rn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ua=new W,Gu=new W,Vu=new jt;class vi{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ua.subVectors(n,e).cross(Gu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ua),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Vu.getNormalMatrix(t),s=this.coplanarPoint(Ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new Es,Wu=new Kt(.5,.5),Cr=new W;class dl{constructor(t=new vi,e=new vi,n=new vi,s=new vi,r=new vi,a=new vi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],M=r[9],m=r[10],p=r[11],S=r[12],w=r[13],b=r[14],L=r[15];if(s[0].setComponents(c-a,d-h,p-g,L-S).normalize(),s[1].setComponents(c+a,d+h,p+g,L+S).normalize(),s[2].setComponents(c+o,d+u,p+M,L+w).normalize(),s[3].setComponents(c-o,d-u,p-M,L-w).normalize(),n)s[4].setComponents(l,f,m,b).normalize(),s[5].setComponents(c-l,d-f,p-m,L-b).normalize();else if(s[4].setComponents(c-l,d-f,p-m,L-b).normalize(),e===Cn)s[5].setComponents(c+l,d+f,p+m,L+b).normalize();else if(e===Kr)s[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){gi.center.set(0,0,0);const e=Wu.distanceTo(t.center);return gi.radius=.7071067811865476+e,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Cr.x=s.normal.x>0?t.max.x:t.min.x,Cr.y=s.normal.y>0?t.max.y:t.min.y,Cr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xu extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const sc=new ce,No=new mh,Pr=new Es,Lr=new W;class Sh extends Ce{constructor(t=new Se,e=new Xu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(s),Pr.radius+=r,t.ray.intersectsSphere(Pr)===!1)return;sc.copy(s).invert(),No.copy(t.ray).applyMatrix4(sc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,M=d;g<M;g++){const m=c.getX(g);Lr.fromBufferAttribute(u,m),rc(Lr,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,M=d;g<M;g++)Lr.fromBufferAttribute(u,g),rc(Lr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function rc(i,t,e,n,s,r,a){const o=No.distanceSqToPoint(i);if(o<e){const l=new W;No.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class qu extends Fe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Eh extends Fe{constructor(t,e,n=Fi,s,r,a,o=ln,l=ln,c,h=Ws,u=1){if(h!==Ws&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class wh extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class pl extends Se{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+r,M=s+1,m=new W,p=new W;for(let S=0;S<=g;S++){let w=0,b=0,L=0,I=0;if(S<=n){const A=S/n,T=A*Math.PI/2;b=-h-t*Math.cos(T),L=t*Math.sin(T),I=-t*Math.cos(T),w=A*u}else if(S<=n+r){const A=(S-n)/r;b=-h+A*e,L=t,I=0,w=u+A*f}else{const A=(S-n-r)/n,T=A*Math.PI/2;b=h+t*Math.sin(T),L=t*Math.cos(T),I=t*Math.sin(T),w=u+f+A*u}const N=Math.max(0,Math.min(1,w/d));let B=0;S===0?B=.5/s:S===g&&(B=-.5/s);for(let A=0;A<=s;A++){const T=A/s,_=T*Math.PI*2,v=Math.sin(_),x=Math.cos(_);p.x=-L*x,p.y=b,p.z=L*v,o.push(p.x,p.y,p.z),m.set(-L*x,I,L*v),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+B,N)}if(S>0){const A=(S-1)*M;for(let T=0;T<s;T++){const _=A+T,v=A+T+1,x=S*M+T,E=S*M+T+1;a.push(_,v,x),a.push(v,E,x)}}}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ml extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new W,h=new Kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ml(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class me extends Se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const M=[],m=n/2;let p=0;S(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function S(){const b=new W,L=new W;let I=0;const N=(e-t)/n;for(let B=0;B<=r;B++){const A=[],T=B/r,_=T*(e-t)+t;for(let v=0;v<=s;v++){const x=v/s,E=x*l+o,P=Math.sin(E),D=Math.cos(E);L.x=_*P,L.y=-T*n+m,L.z=_*D,u.push(L.x,L.y,L.z),b.set(P,N,D).normalize(),f.push(b.x,b.y,b.z),d.push(x,1-T),A.push(g++)}M.push(A)}for(let B=0;B<s;B++)for(let A=0;A<r;A++){const T=M[A][B],_=M[A+1][B],v=M[A+1][B+1],x=M[A][B+1];(t>0||A!==0)&&(h.push(T,_,x),I+=3),(e>0||A!==r-1)&&(h.push(_,v,x),I+=3)}c.addGroup(p,I,0),p+=I}function w(b){const L=g,I=new Kt,N=new W;let B=0;const A=b===!0?t:e,T=b===!0?1:-1;for(let v=1;v<=s;v++)u.push(0,m*T,0),f.push(0,T,0),d.push(.5,.5),g++;const _=g;for(let v=0;v<=s;v++){const E=v/s*l+o,P=Math.cos(E),D=Math.sin(E);N.x=A*D,N.y=m*T,N.z=A*P,u.push(N.x,N.y,N.z),f.push(0,T,0),I.x=P*.5+.5,I.y=D*.5*T+.5,d.push(I.x,I.y),g++}for(let v=0;v<s;v++){const x=L+v,E=_+v;b===!0?h.push(E,E+1,x):h.push(E+1,E,x),B+=3}c.addGroup(p,B,b===!0?1:2),p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gi extends me{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Gi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ra extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const w=new W,b=new W,L=new W;for(let I=0;I<e.length;I+=3)d(e[I+0],w),d(e[I+1],b),d(e[I+2],L),l(w,b,L,S)}function l(S,w,b,L){const I=L+1,N=[];for(let B=0;B<=I;B++){N[B]=[];const A=S.clone().lerp(b,B/I),T=w.clone().lerp(b,B/I),_=I-B;for(let v=0;v<=_;v++)v===0&&B===I?N[B][v]=A:N[B][v]=A.clone().lerp(T,v/_)}for(let B=0;B<I;B++)for(let A=0;A<2*(I-B)-1;A++){const T=Math.floor(A/2);A%2===0?(f(N[B][T+1]),f(N[B+1][T]),f(N[B][T])):(f(N[B][T+1]),f(N[B+1][T+1]),f(N[B+1][T]))}}function c(S){const w=new W;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(S),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){const S=new W;for(let w=0;w<r.length;w+=3){S.x=r[w+0],S.y=r[w+1],S.z=r[w+2];const b=m(S)/2/Math.PI+.5,L=p(S)/Math.PI+.5;a.push(b,1-L)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){const w=a[S+0],b=a[S+2],L=a[S+4],I=Math.max(w,b,L),N=Math.min(w,b,L);I>.9&&N<.1&&(w<.2&&(a[S+0]+=1),b<.2&&(a[S+2]+=1),L<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,w){const b=S*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function g(){const S=new W,w=new W,b=new W,L=new W,I=new Kt,N=new Kt,B=new Kt;for(let A=0,T=0;A<r.length;A+=9,T+=6){S.set(r[A+0],r[A+1],r[A+2]),w.set(r[A+3],r[A+4],r[A+5]),b.set(r[A+6],r[A+7],r[A+8]),I.set(a[T+0],a[T+1]),N.set(a[T+2],a[T+3]),B.set(a[T+4],a[T+5]),L.copy(S).add(w).add(b).divideScalar(3);const _=m(L);M(I,T+0,S,_),M(N,T+2,w,_),M(B,T+4,b,_)}}function M(S,w,b,L){L<0&&S.x===1&&(a[w]=S.x-1),b.x===0&&b.z===0&&(a[w]=L/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ra(t.vertices,t.indices,t.radius,t.details)}}function Yu(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Th(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ju(i,t,r,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],g=i[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return js(r,a,e,o,l,c,0),a}function Th(i,t,e,n,s){let r;if(s===cd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=ac(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=ac(a/n|0,i[a],i[a+1],r);return r&&Ms(r,r.next)&&(Ks(r),r=r.next),r}function Oi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ms(e,e.next)||ye(e.prev,e,e.next)===0)){if(Ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function js(i,t,e,n,s,r,a){if(!i)return;!a&&r&&id(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?ju(i,n,s,r):$u(i)){t.push(l.i,i.i,c.i),Ks(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Zu(Oi(i),t),js(i,t,e,n,s,r,2)):a===2&&Ku(i,t,e,n,s,r):js(Oi(i),t,e,n,s,r,1);break}}}function $u(i){const t=i.prev,e=i,n=i.next;if(ye(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Fs(s,o,r,l,a,c,g.x,g.y)&&ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ju(i,t,e,n){const s=i.prev,r=i,a=i.next;if(ye(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),M=Math.max(o,l,c),m=Math.max(h,u,f),p=Fo(d,g,t,e,n),S=Fo(M,m,t,e,n);let w=i.prevZ,b=i.nextZ;for(;w&&w.z>=p&&b&&b.z<=S;){if(w.x>=d&&w.x<=M&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&Fs(o,h,l,u,c,f,w.x,w.y)&&ye(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=d&&b.x<=M&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Fs(o,h,l,u,c,f,b.x,b.y)&&ye(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=M&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&Fs(o,h,l,u,c,f,w.x,w.y)&&ye(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=S;){if(b.x>=d&&b.x<=M&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Fs(o,h,l,u,c,f,b.x,b.y)&&ye(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Zu(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ms(n,s)&&Rh(n,e,e.next,s)&&Zs(n,s)&&Zs(s,n)&&(t.push(n.i,e.i,s.i),Ks(e),Ks(e.next),e=i=s),e=e.next}while(e!==i);return Oi(e)}function Ku(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ad(a,o)){let l=Ch(a,o);a=Oi(a,a.next),l=Oi(l,l.next),js(a,t,e,n,s,r,0),js(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ju(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Th(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(rd(c))}s.sort(Qu);for(let r=0;r<s.length;r++)e=td(s[r],e);return e}function Qu(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function td(i,t){const e=ed(i,t);if(!e)return t;const n=Ch(e,i);return Oi(n,n.next),Oi(e,e.next)}function ed(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Ms(i,e))return e;do{if(Ms(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ah(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Zs(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&nd(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function nd(i,t){return ye(i.prev,i,t.prev)<0&&ye(t.next,i,i.next)<0}function id(i,t,e,n){let s=i;do s.z===0&&(s.z=Fo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sd(s)}function sd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Fo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function rd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ah(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Fs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ah(i,t,e,n,s,r,a,o)}function ad(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!od(i,t)&&(Zs(i,t)&&Zs(t,i)&&ld(i,t)&&(ye(i.prev,i,t.prev)||ye(i,t.prev,t))||Ms(i,t)&&ye(i.prev,i,i.next)>0&&ye(t.prev,t,t.next)>0)}function ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ms(i,t){return i.x===t.x&&i.y===t.y}function Rh(i,t,e,n){const s=Dr(ye(i,t,e)),r=Dr(ye(i,t,n)),a=Dr(ye(e,n,i)),o=Dr(ye(e,n,t));return!!(s!==r&&a!==o||s===0&&Ir(i,e,t)||r===0&&Ir(i,n,t)||a===0&&Ir(e,i,n)||o===0&&Ir(e,t,n))}function Ir(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Dr(i){return i>0?1:i<0?-1:0}function od(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Rh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zs(i,t){return ye(i.prev,i,i.next)<0?ye(i,t,i.next)>=0&&ye(i,i.prev,t)>=0:ye(i,t,i.prev)<0||ye(i,i.next,t)<0}function ld(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ch(i,t){const e=zo(i.i,i.x,i.y),n=zo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ac(i,t,e,n){const s=zo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zo(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class hd{static triangulate(t,e,n=2){return Yu(t,e,n)}}class Jr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Jr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];oc(t),lc(n,t);let a=t.length;e.forEach(oc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,lc(n,e[l]);const o=hd.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function oc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function lc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class aa extends ra{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new aa(t.radius,t.detail)}}class gl extends ra{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gl(t.radius,t.detail)}}class Yn extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],M=[],m=[];for(let p=0;p<h;p++){const S=p*f-a;for(let w=0;w<c;w++){const b=w*u-r;g.push(b,-S,0),M.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const w=S+c*p,b=S+c*(p+1),L=S+1+c*(p+1),I=S+1+c*p;d.push(w,b,I),d.push(b,L,I)}this.setIndex(d),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(M,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ze extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new W,f=new W,d=[],g=[],M=[],m=[];for(let p=0;p<=n;p++){const S=[],w=p/n;let b=0;p===0&&a===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let L=0;L<=e;L++){const I=L/e;u.x=-t*Math.cos(s+I*r)*Math.sin(a+w*o),u.y=t*Math.cos(a+w*o),u.z=t*Math.sin(s+I*r)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),m.push(I+b,1-w),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const w=h[p][S+1],b=h[p][S],L=h[p+1][S],I=h[p+1][S+1];(p!==0||a>0)&&d.push(w,b,I),(p!==n-1||l<Math.PI)&&d.push(b,L,I)}this.setIndex(d),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(M,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class gn extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new W,u=new W,f=new W;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const M=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(M),u.y=(t+e*Math.cos(m))*Math.sin(M),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const M=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,S=(s+1)*d+g;a.push(M,m,S),a.push(m,p,S)}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ph extends Hi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ft(16777215),this.specular=new Ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class an extends Hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fd extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ud extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Na={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class dd{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const pd=new dd;class _l{constructor(t){this.manager=t!==void 0?t:pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}_l.DEFAULT_MATERIAL_NAME="__DEFAULT";const rs=new WeakMap;class md extends _l{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Na.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=rs.get(a);u===void 0&&(u=[],rs.set(a,u)),u.push({onLoad:e,onError:s})}return a}const o=Ys("img");function l(){h(),e&&e(this);const u=rs.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}rs.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Na.remove(`image:${t}`);const f=rs.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}rs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Na.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class gd extends _l{constructor(t){super(t)}load(t,e,n,s){const r=new Fe,a=new md(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Lh extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class _d extends Lh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Fa=new ce,cc=new W,hc=new W;class xd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(cc),hc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hc),e.updateMatrixWorld(),Fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ih extends yh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class vd extends xd{constructor(){super(new Ih(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Md extends Lh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new vd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yd extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function fc(i,t,e,n){const s=bd(n);switch(e){case ch:return i*t;case rl:return i*t/s.components*s.byteLength;case al:return i*t/s.components*s.byteLength;case fh:return i*t*2/s.components*s.byteLength;case ol:return i*t*2/s.components*s.byteLength;case hh:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case ll:return i*t*4/s.components*s.byteLength;case kr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gr:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:case co:return Math.max(i,16)*Math.max(t,8)/4;case ao:case lo:return Math.max(i,8)*Math.max(t,8)/2;case ho:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ro:case Co:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lo:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Do:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bd(i){switch(i){case Ln:case rh:return{byteLength:1,components:1};case Gs:case ah:case ir:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case Fi:case nl:case Rn:return{byteLength:4,components:1};case oh:case lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:el}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=el);function Dh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sd(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],M=u[d];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++f,u[f]=M)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const M=u[d];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wd=`#ifdef USE_ALPHAHASH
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
#endif`,Td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pd=`#ifdef USE_AOMAP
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
#endif`,Ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zd=`#ifdef USE_IRIDESCENCE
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
#endif`,Od=`#ifdef USE_BUMPMAP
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Yd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,$d=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,gp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,_p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,bp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dp=`#if defined( USE_POINTS_UV )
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
#endif`,Up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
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
#endif`,kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qp=`#ifdef USE_NORMALMAP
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
#endif`,Yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,lm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_m=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Em=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Pm=`#if DEPTH_PACKING == 3200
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
}`,Lm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#define LAMBERT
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
}`,km=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Hm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xm=`#define PHONG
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
}`,qm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ym=`#define STANDARD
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
}`,$m=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,jm=`#define TOON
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
}`,Zm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Km=`uniform float size;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,t0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,e0=`uniform float rotation;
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
}`,n0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Ed,alphahash_pars_fragment:wd,alphamap_fragment:Td,alphamap_pars_fragment:Ad,alphatest_fragment:Rd,alphatest_pars_fragment:Cd,aomap_fragment:Pd,aomap_pars_fragment:Ld,batching_pars_vertex:Id,batching_vertex:Dd,begin_vertex:Ud,beginnormal_vertex:Nd,bsdfs:Fd,iridescence_fragment:zd,bumpmap_pars_fragment:Od,clipping_planes_fragment:Bd,clipping_planes_pars_fragment:kd,clipping_planes_pars_vertex:Hd,clipping_planes_vertex:Gd,color_fragment:Vd,color_pars_fragment:Wd,color_pars_vertex:Xd,color_vertex:qd,common:Yd,cube_uv_reflection_fragment:$d,defaultnormal_vertex:jd,displacementmap_pars_vertex:Zd,displacementmap_vertex:Kd,emissivemap_fragment:Jd,emissivemap_pars_fragment:Qd,colorspace_fragment:tp,colorspace_pars_fragment:ep,envmap_fragment:np,envmap_common_pars_fragment:ip,envmap_pars_fragment:sp,envmap_pars_vertex:rp,envmap_physical_pars_fragment:gp,envmap_vertex:ap,fog_vertex:op,fog_pars_vertex:lp,fog_fragment:cp,fog_pars_fragment:hp,gradientmap_pars_fragment:fp,lightmap_pars_fragment:up,lights_lambert_fragment:dp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:_p,lights_toon_pars_fragment:xp,lights_phong_fragment:vp,lights_phong_pars_fragment:Mp,lights_physical_fragment:yp,lights_physical_pars_fragment:bp,lights_fragment_begin:Sp,lights_fragment_maps:Ep,lights_fragment_end:wp,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ap,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Cp,map_fragment:Pp,map_pars_fragment:Lp,map_particle_fragment:Ip,map_particle_pars_fragment:Dp,metalnessmap_fragment:Up,metalnessmap_pars_fragment:Np,morphinstance_vertex:Fp,morphcolor_vertex:zp,morphnormal_vertex:Op,morphtarget_pars_vertex:Bp,morphtarget_vertex:kp,normal_fragment_begin:Hp,normal_fragment_maps:Gp,normal_pars_fragment:Vp,normal_pars_vertex:Wp,normal_vertex:Xp,normalmap_pars_fragment:qp,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:$p,clearcoat_pars_fragment:jp,iridescence_pars_fragment:Zp,opaque_fragment:Kp,packing:Jp,premultiplied_alpha_fragment:Qp,project_vertex:tm,dithering_fragment:em,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:am,shadowmap_vertex:om,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:hm,skinning_vertex:fm,skinnormal_vertex:um,specularmap_fragment:dm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:_m,transmission_pars_fragment:xm,uv_pars_fragment:vm,uv_pars_vertex:Mm,uv_vertex:ym,worldpos_vertex:bm,background_vert:Sm,background_frag:Em,backgroundCube_vert:wm,backgroundCube_frag:Tm,cube_vert:Am,cube_frag:Rm,depth_vert:Cm,depth_frag:Pm,distanceRGBA_vert:Lm,distanceRGBA_frag:Im,equirect_vert:Dm,equirect_frag:Um,linedashed_vert:Nm,linedashed_frag:Fm,meshbasic_vert:zm,meshbasic_frag:Om,meshlambert_vert:Bm,meshlambert_frag:km,meshmatcap_vert:Hm,meshmatcap_frag:Gm,meshnormal_vert:Vm,meshnormal_frag:Wm,meshphong_vert:Xm,meshphong_frag:qm,meshphysical_vert:Ym,meshphysical_frag:$m,meshtoon_vert:jm,meshtoon_frag:Zm,points_vert:Km,points_frag:Jm,shadow_vert:Qm,shadow_frag:t0,sprite_vert:e0,sprite_frag:n0},Et={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},wn={basic:{uniforms:Ge([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ge([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ge([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ge([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ge([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ge([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ge([Et.points,Et.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ge([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ge([Et.common,Et.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ge([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ge([Et.sprite,Et.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ge([Et.common,Et.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ge([Et.lights,Et.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};wn.physical={uniforms:Ge([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Ur={r:0,b:0,g:0},_i=new Je,i0=new ce;function s0(i,t,e,n,s,r,a){const o=new Ft(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function M(w){let b=!1;const L=g(w);L===null?p(o,l):L&&L.isColor&&(p(L,1),b=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,b){const L=g(b);L&&(L.isCubeTexture||L.mapping===sa)?(h===void 0&&(h=new ie(new qn(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:vs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,N,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_i.copy(b.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(_i)),h.material.toneMapped=re.getTransfer(L.colorSpace)!==ue,(u!==L||f!==L.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=L,f=L.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new ie(new Yn(2,2),new _n({name:"BackgroundMaterial",uniforms:vs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=re.getTransfer(L.colorSpace)!==ue,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||f!==L.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=L,f=L.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,b){w.getRGB(Ur,Mh(i)),n.buffers.color.setClear(Ur.r,Ur.g,Ur.b,b,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:M,addToRenderList:m,dispose:S}}function r0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(T,_,v,x,E){let P=!1;const D=u(x,v,_);r!==D&&(r=D,c(r.object)),P=d(T,x,v,E),P&&g(T,x,v,E),E!==null&&t.update(E,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,b(T,_,v,x),E!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(E).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,_,v){const x=v.wireframe===!0;let E=n[T.id];E===void 0&&(E={},n[T.id]=E);let P=E[_.id];P===void 0&&(P={},E[_.id]=P);let D=P[x];return D===void 0&&(D=f(l()),P[x]=D),D}function f(T){const _=[],v=[],x=[];for(let E=0;E<e;E++)_[E]=0,v[E]=0,x[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:v,attributeDivisors:x,object:T,attributes:{},index:null}}function d(T,_,v,x){const E=r.attributes,P=_.attributes;let D=0;const G=v.getAttributes();for(const k in G)if(G[k].location>=0){const Z=E[k];let _t=P[k];if(_t===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(_t=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(_t=T.instanceColor)),Z===void 0||Z.attribute!==_t||_t&&Z.data!==_t.data)return!0;D++}return r.attributesNum!==D||r.index!==x}function g(T,_,v,x){const E={},P=_.attributes;let D=0;const G=v.getAttributes();for(const k in G)if(G[k].location>=0){let Z=P[k];Z===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor));const _t={};_t.attribute=Z,Z&&Z.data&&(_t.data=Z.data),E[k]=_t,D++}r.attributes=E,r.attributesNum=D,r.index=x}function M(){const T=r.newAttributes;for(let _=0,v=T.length;_<v;_++)T[_]=0}function m(T){p(T,0)}function p(T,_){const v=r.newAttributes,x=r.enabledAttributes,E=r.attributeDivisors;v[T]=1,x[T]===0&&(i.enableVertexAttribArray(T),x[T]=1),E[T]!==_&&(i.vertexAttribDivisor(T,_),E[T]=_)}function S(){const T=r.newAttributes,_=r.enabledAttributes;for(let v=0,x=_.length;v<x;v++)_[v]!==T[v]&&(i.disableVertexAttribArray(v),_[v]=0)}function w(T,_,v,x,E,P,D){D===!0?i.vertexAttribIPointer(T,_,v,E,P):i.vertexAttribPointer(T,_,v,x,E,P)}function b(T,_,v,x){M();const E=x.attributes,P=v.getAttributes(),D=_.defaultAttributeValues;for(const G in P){const k=P[G];if(k.location>=0){let V=E[G];if(V===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(V=T.instanceColor)),V!==void 0){const Z=V.normalized,_t=V.itemSize,It=t.get(V);if(It===void 0)continue;const Wt=It.buffer,Qt=It.type,Jt=It.bytesPerElement,it=Qt===i.INT||Qt===i.UNSIGNED_INT||V.gpuType===nl;if(V.isInterleavedBufferAttribute){const ht=V.data,ut=ht.stride,bt=V.offset;if(ht.isInstancedInterleavedBuffer){for(let St=0;St<k.locationSize;St++)p(k.location+St,ht.meshPerAttribute);T.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let St=0;St<k.locationSize;St++)m(k.location+St);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let St=0;St<k.locationSize;St++)w(k.location+St,_t/k.locationSize,Qt,Z,ut*Jt,(bt+_t/k.locationSize*St)*Jt,it)}else{if(V.isInstancedBufferAttribute){for(let ht=0;ht<k.locationSize;ht++)p(k.location+ht,V.meshPerAttribute);T.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ht=0;ht<k.locationSize;ht++)m(k.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let ht=0;ht<k.locationSize;ht++)w(k.location+ht,_t/k.locationSize,Qt,Z,_t*Jt,_t/k.locationSize*ht*Jt,it)}}else if(D!==void 0){const Z=D[G];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(k.location,Z);break;case 3:i.vertexAttrib3fv(k.location,Z);break;case 4:i.vertexAttrib4fv(k.location,Z);break;default:i.vertexAttrib1fv(k.location,Z)}}}}S()}function L(){B();for(const T in n){const _=n[T];for(const v in _){const x=_[v];for(const E in x)h(x[E].object),delete x[E];delete _[v]}delete n[T]}}function I(T){if(n[T.id]===void 0)return;const _=n[T.id];for(const v in _){const x=_[v];for(const E in x)h(x[E].object),delete x[E];delete _[v]}delete n[T.id]}function N(T){for(const _ in n){const v=n[_];if(v[T.id]===void 0)continue;const x=v[T.id];for(const E in x)h(x[E].object),delete x[E];delete v[T.id]}}function B(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:I,releaseStatesOfProgram:N,initAttributes:M,enableAttribute:m,disableUnusedAttributes:S}}function a0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let M=0;M<u;M++)g+=h[M]*f[M];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function o0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const N=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(N){return!(N!==Sn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){const B=N===ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==Ln&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Rn&&!B)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:L,maxSamples:I}}function l0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new vi,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const S=r?0:n,w=S*4;let b=p.clippingState||null;l.value=b,b=h(g,f,w,d);for(let L=0;L!==w;++L)b[L]=e[L];p.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const M=u!==null?u.length:0;let m=null;if(M!==0){if(m=l.value,g!==!0||m===null){const p=d+M*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,b=d;w!==M;++w,b+=4)a.copy(u[w]).applyMatrix4(S,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}function c0(i){let t=new WeakMap;function e(a,o){return o===io?a.mapping=gs:o===so&&(a.mapping=_s),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===io||o===so)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new zu(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ls=4,uc=[.125,.215,.35,.446,.526,.582],bi=20,za=new Ih,dc=new Ft;let Oa=null,Ba=0,ka=0,Ha=!1;const Mi=(1+Math.sqrt(5))/2,as=1/Mi,pc=[new W(-Mi,as,0),new W(Mi,as,0),new W(-as,0,Mi),new W(as,0,Mi),new W(0,Mi,-as),new W(0,Mi,as),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],h0=new W;class mc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=h0}=r;Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oa,Ba,ka),this._renderer.xr.enabled=Ha,t.scissorTest=!1,Nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:ir,format:Sn,colorSpace:xs,depthBuffer:!1},s=gc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f0(r)),this._blurMaterial=u0(r,t,e)}return s}_compileMaterial(t){const e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,za)}_sceneToCubeUV(t,e,n,s,r){const l=new dn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(dc),u.toneMapping=ai,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const M=new Ke({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),m=new ie(new qn,M);let p=!1;const S=t.background;S?S.isColor&&(M.color.copy(S),t.background=null,p=!0):(M.color.copy(dc),p=!0);for(let w=0;w<6;w++){const b=w%3;b===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):b===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));const L=this._cubeSize;Nr(s,b*L,w>2?L:0,L,L),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=S}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===gs||t.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_c());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Nr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,za)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=pc[(s-r-1)%pc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ie(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*bi-1),M=r/g,m=isFinite(r)?1+Math.floor(h*M):bi;m>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const p=[];let S=0;for(let N=0;N<bi;++N){const B=N/M,A=Math.exp(-B*B/2);p.push(A),N===0?S+=A:N<m&&(S+=2*A)}for(let N=0;N<p.length;N++)p[N]=p[N]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;const b=this._sizeLods[s],L=3*b*(s>w-ls?s-w+ls:0),I=4*(this._cubeSize-b);Nr(e,L,I,3*b,2*b),l.setRenderTarget(e),l.render(u,za)}}function f0(i){const t=[],e=[],n=[];let s=i;const r=i-ls+1+uc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ls?l=uc[a-i+ls-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,M=3,m=2,p=1,S=new Float32Array(M*g*d),w=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let I=0;I<d;I++){const N=I%3*2/3-1,B=I>2?0:-1,A=[N,B,0,N+2/3,B,0,N+2/3,B+1,0,N,B,0,N+2/3,B+1,0,N,B+1,0];S.set(A,M*g*I),w.set(f,m*g*I);const T=[I,I,I,I,I,I];b.set(T,p*g*I)}const L=new Se;L.setAttribute("position",new be(S,M)),L.setAttribute("uv",new be(w,m)),L.setAttribute("faceIndex",new be(b,p)),t.push(L),s>ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gc(i,t,e){const n=new zi(i,t,e);return n.texture.mapping=sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function u0(i,t,e){const n=new Float32Array(bi),s=new W(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function _c(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function xc(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function xl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function d0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===io||l===so,h=l===gs||l===_s;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new mc(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new mc(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function p0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&$s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function m0(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let M=0;if(d!==null){const S=d.array;M=d.version;for(let w=0,b=S.length;w<b;w+=3){const L=S[w+0],I=S[w+1],N=S[w+2];f.push(L,I,I,N,N,L)}}else if(g!==void 0){const S=g.array;M=g.version;for(let w=0,b=S.length/3-1;w<b;w+=3){const L=w+0,I=w+1,N=w+2;f.push(L,I,I,N,N,L)}}else return;const m=new(dh(f)?vh:xh)(f,1);m.version=M;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function g0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,M){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],M[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,M,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*M[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function x0(i,t,e){const n=new WeakMap,s=new Te;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let T=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",T)};var d=T;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let b=0;g===!0&&(b=1),M===!0&&(b=2),m===!0&&(b=3);let L=o.attributes.position.count*b,I=1;L>t.maxTextureSize&&(I=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const N=new Float32Array(L*I*4*u),B=new ph(N,L,I,u);B.type=Rn,B.needsUpdate=!0;const A=b*4;for(let _=0;_<u;_++){const v=p[_],x=S[_],E=w[_],P=L*I*4*_;for(let D=0;D<v.count;D++){const G=D*A;g===!0&&(s.fromBufferAttribute(v,D),N[P+G+0]=s.x,N[P+G+1]=s.y,N[P+G+2]=s.z,N[P+G+3]=0),M===!0&&(s.fromBufferAttribute(x,D),N[P+G+4]=s.x,N[P+G+5]=s.y,N[P+G+6]=s.z,N[P+G+7]=0),m===!0&&(s.fromBufferAttribute(E,D),N[P+G+8]=s.x,N[P+G+9]=s.y,N[P+G+10]=s.z,N[P+G+11]=E.itemSize===4?s.w:1)}}f={count:u,texture:B,size:new Kt(L,I)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const M=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function v0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Uh=new Fe,vc=new Eh(1,1),Nh=new ph,Fh=new Mu,zh=new bh,Mc=[],yc=[],bc=new Float32Array(16),Sc=new Float32Array(9),Ec=new Float32Array(4);function ws(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Mc[s];if(r===void 0&&(r=new Float32Array(s),Mc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oa(i,t){let e=yc[t];e===void 0&&(e=new Int32Array(t),yc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function M0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function b0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function S0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function E0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Ec.set(n),i.uniformMatrix2fv(this.addr,!1,Ec),Ie(e,n)}}function w0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Sc.set(n),i.uniformMatrix3fv(this.addr,!1,Sc),Ie(e,n)}}function T0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;bc.set(n),i.uniformMatrix4fv(this.addr,!1,bc),Ie(e,n)}}function A0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function C0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function P0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function L0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function D0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function U0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function N0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vc.compareFunction=uh,r=vc):r=Uh,e.setTexture2D(t||r,s)}function F0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fh,s)}function z0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zh,s)}function O0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nh,s)}function B0(i){switch(i){case 5126:return M0;case 35664:return y0;case 35665:return b0;case 35666:return S0;case 35674:return E0;case 35675:return w0;case 35676:return T0;case 5124:case 35670:return A0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return P0;case 5125:return L0;case 36294:return I0;case 36295:return D0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return O0}}function k0(i,t){i.uniform1fv(this.addr,t)}function H0(i,t){const e=ws(t,this.size,2);i.uniform2fv(this.addr,e)}function G0(i,t){const e=ws(t,this.size,3);i.uniform3fv(this.addr,e)}function V0(i,t){const e=ws(t,this.size,4);i.uniform4fv(this.addr,e)}function W0(i,t){const e=ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X0(i,t){const e=ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q0(i,t){const e=ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y0(i,t){i.uniform1iv(this.addr,t)}function $0(i,t){i.uniform2iv(this.addr,t)}function j0(i,t){i.uniform3iv(this.addr,t)}function Z0(i,t){i.uniform4iv(this.addr,t)}function K0(i,t){i.uniform1uiv(this.addr,t)}function J0(i,t){i.uniform2uiv(this.addr,t)}function Q0(i,t){i.uniform3uiv(this.addr,t)}function tg(i,t){i.uniform4uiv(this.addr,t)}function eg(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Uh,r[a])}function ng(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Fh,r[a])}function ig(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||zh,r[a])}function sg(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nh,r[a])}function rg(i){switch(i){case 5126:return k0;case 35664:return H0;case 35665:return G0;case 35666:return V0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return $0;case 35668:case 35672:return j0;case 35669:case 35673:return Z0;case 5125:return K0;case 36294:return J0;case 36295:return Q0;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}class ag{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B0(e.type)}}class og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rg(e.type)}}class lg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ga=/(\w+)(\])?(\[|\.)?/g;function wc(i,t){i.seq.push(t),i.map[t.id]=t}function cg(i,t,e){const n=i.name,s=n.length;for(Ga.lastIndex=0;;){const r=Ga.exec(n),a=Ga.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wc(e,c===void 0?new ag(o,i,t):new og(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new lg(o),wc(e,u)),e=u}}}class Wr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);cg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Tc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const hg=37297;let fg=0;function ug(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Ac=new jt;function dg(i){re._getMatrix(Ac,re.workingColorSpace,i);const t=`mat3( ${Ac.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Zr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ug(i.getShaderSource(t),o)}else return r}function pg(i,t){const e=dg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mg(i,t){let e;switch(t){case Df:e="Linear";break;case Uf:e="Reinhard";break;case Nf:e="Cineon";break;case Ff:e="ACESFilmic";break;case Of:e="AgX";break;case ih:e="Neutral";break;case zf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fr=new W;function gg(){re.getLuminanceCoefficients(Fr);const i=Fr.x.toFixed(4),t=Fr.y.toFixed(4),e=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function xg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function zs(i){return i!==""}function Cc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oo(i){return i.replace(Mg,bg)}const yg=new Map;function bg(i,t){let e=Zt[t];if(e===void 0){const n=yg.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Oo(e)}const Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lc(i){return i.replace(Sg,Eg)}function Eg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ic(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function wg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===eh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===nh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function Tg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case _s:t="ENVMAP_TYPE_CUBE";break;case sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ag(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===_s&&(t="ENVMAP_MODE_REFRACTION"),t}function Rg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ia:t="ENVMAP_BLENDING_MULTIPLY";break;case Lf:t="ENVMAP_BLENDING_MIX";break;case If:t="ENVMAP_BLENDING_ADD";break}return t}function Cg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Pg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=wg(e),c=Tg(e),h=Ag(e),u=Rg(e),f=Cg(e),d=_g(e),g=xg(r),M=s.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zs).join(`
`),p.length>0&&(p+=`
`)):(m=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),p=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?Zt.tonemapping_pars_fragment:"",e.toneMapping!==ai?mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,pg("linearToOutputTexel",e.outputColorSpace),gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zs).join(`
`)),a=Oo(a),a=Cc(a,e),a=Pc(a,e),o=Oo(o),o=Cc(o,e),o=Pc(o,e),a=Lc(a),o=Lc(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=S+m+a,b=S+p+o,L=Tc(s,s.VERTEX_SHADER,w),I=Tc(s,s.FRAGMENT_SHADER,b);s.attachShader(M,L),s.attachShader(M,I),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function N(_){if(i.debug.checkShaderErrors){const v=s.getProgramInfoLog(M)||"",x=s.getShaderInfoLog(L)||"",E=s.getShaderInfoLog(I)||"",P=v.trim(),D=x.trim(),G=E.trim();let k=!0,V=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,L,I);else{const Z=Rc(s,L,"vertex"),_t=Rc(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+P+`
`+Z+`
`+_t)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(D===""||G==="")&&(V=!1);V&&(_.diagnostics={runnable:k,programLog:P,vertexShader:{log:D,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(L),s.deleteShader(I),B=new Wr(s,M),A=vg(s,M)}let B;this.getUniforms=function(){return B===void 0&&N(this),B};let A;this.getAttributes=function(){return A===void 0&&N(this),A};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(M,hg)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=L,this.fragmentShader=I,this}let Lg=0;class Ig{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Dg(t),e.set(t,n)),n}}class Dg{constructor(t){this.id=Lg++,this.code=t,this.usedTimes=0}}function Ug(i,t,e,n,s,r,a){const o=new gh,l=new Ig,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(A){return c.add(A),A===0?"uv":`uv${A}`}function m(A,T,_,v,x){const E=v.fog,P=x.geometry,D=A.isMeshStandardMaterial?v.environment:null,G=(A.isMeshStandardMaterial?e:t).get(A.envMap||D),k=G&&G.mapping===sa?G.image.height:null,V=g[A.type];A.precision!==null&&(d=s.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));const Z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,_t=Z!==void 0?Z.length:0;let It=0;P.morphAttributes.position!==void 0&&(It=1),P.morphAttributes.normal!==void 0&&(It=2),P.morphAttributes.color!==void 0&&(It=3);let Wt,Qt,Jt,it;if(V){const $t=wn[V];Wt=$t.vertexShader,Qt=$t.fragmentShader}else Wt=A.vertexShader,Qt=A.fragmentShader,l.update(A),Jt=l.getVertexShaderID(A),it=l.getFragmentShaderID(A);const ht=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),bt=x.isInstancedMesh===!0,St=x.isBatchedMesh===!0,Bt=!!A.map,le=!!A.matcap,z=!!G,te=!!A.aoMap,zt=!!A.lightMap,F=!!A.bumpMap,Q=!!A.normalMap,rt=!!A.displacementMap,j=!!A.emissiveMap,ct=!!A.metalnessMap,Lt=!!A.roughnessMap,Dt=A.anisotropy>0,C=A.clearcoat>0,y=A.dispersion>0,H=A.iridescence>0,$=A.sheen>0,tt=A.transmission>0,q=Dt&&!!A.anisotropyMap,J=C&&!!A.clearcoatMap,K=C&&!!A.clearcoatNormalMap,ot=C&&!!A.clearcoatRoughnessMap,ft=H&&!!A.iridescenceMap,st=H&&!!A.iridescenceThicknessMap,pt=$&&!!A.sheenColorMap,At=$&&!!A.sheenRoughnessMap,lt=!!A.specularMap,xt=!!A.specularColorMap,Rt=!!A.specularIntensityMap,O=tt&&!!A.transmissionMap,dt=tt&&!!A.thicknessMap,gt=!!A.gradientMap,Mt=!!A.alphaMap,mt=A.alphaTest>0,at=!!A.alphaHash,Ct=!!A.extensions;let Ht=ai;A.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ht=i.toneMapping);const he={shaderID:V,shaderType:A.type,shaderName:A.name,vertexShader:Wt,fragmentShader:Qt,defines:A.defines,customVertexShaderID:Jt,customFragmentShaderID:it,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:St,batchingColor:St&&x._colorsTexture!==null,instancing:bt,instancingColor:bt&&x.instanceColor!==null,instancingMorph:bt&&x.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:xs,alphaToCoverage:!!A.alphaToCoverage,map:Bt,matcap:le,envMap:z,envMapMode:z&&G.mapping,envMapCubeUVHeight:k,aoMap:te,lightMap:zt,bumpMap:F,normalMap:Q,displacementMap:f&&rt,emissiveMap:j,normalMapObjectSpace:Q&&A.normalMapType===Gf,normalMapTangentSpace:Q&&A.normalMapType===cl,metalnessMap:ct,roughnessMap:Lt,anisotropy:Dt,anisotropyMap:q,clearcoat:C,clearcoatMap:J,clearcoatNormalMap:K,clearcoatRoughnessMap:ot,dispersion:y,iridescence:H,iridescenceMap:ft,iridescenceThicknessMap:st,sheen:$,sheenColorMap:pt,sheenRoughnessMap:At,specularMap:lt,specularColorMap:xt,specularIntensityMap:Rt,transmission:tt,transmissionMap:O,thicknessMap:dt,gradientMap:gt,opaque:A.transparent===!1&&A.blending===hs&&A.alphaToCoverage===!1,alphaMap:Mt,alphaTest:mt,alphaHash:at,combine:A.combine,mapUv:Bt&&M(A.map.channel),aoMapUv:te&&M(A.aoMap.channel),lightMapUv:zt&&M(A.lightMap.channel),bumpMapUv:F&&M(A.bumpMap.channel),normalMapUv:Q&&M(A.normalMap.channel),displacementMapUv:rt&&M(A.displacementMap.channel),emissiveMapUv:j&&M(A.emissiveMap.channel),metalnessMapUv:ct&&M(A.metalnessMap.channel),roughnessMapUv:Lt&&M(A.roughnessMap.channel),anisotropyMapUv:q&&M(A.anisotropyMap.channel),clearcoatMapUv:J&&M(A.clearcoatMap.channel),clearcoatNormalMapUv:K&&M(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&M(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&M(A.iridescenceMap.channel),iridescenceThicknessMapUv:st&&M(A.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&M(A.sheenColorMap.channel),sheenRoughnessMapUv:At&&M(A.sheenRoughnessMap.channel),specularMapUv:lt&&M(A.specularMap.channel),specularColorMapUv:xt&&M(A.specularColorMap.channel),specularIntensityMapUv:Rt&&M(A.specularIntensityMap.channel),transmissionMapUv:O&&M(A.transmissionMap.channel),thicknessMapUv:dt&&M(A.thicknessMap.channel),alphaMapUv:Mt&&M(A.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Q||Dt),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!P.attributes.uv&&(Bt||Mt),fog:!!E,useFog:A.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:x.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:It,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Bt&&A.map.isVideoTexture===!0&&re.getTransfer(A.map.colorSpace)===ue,decodeVideoTextureEmissive:j&&A.emissiveMap.isVideoTexture===!0&&re.getTransfer(A.emissiveMap.colorSpace)===ue,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===We,flipSided:A.side===qe,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ct&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&A.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function p(A){const T=[];if(A.shaderID?T.push(A.shaderID):(T.push(A.customVertexShaderID),T.push(A.customFragmentShaderID)),A.defines!==void 0)for(const _ in A.defines)T.push(_),T.push(A.defines[_]);return A.isRawShaderMaterial===!1&&(S(T,A),w(T,A),T.push(i.outputColorSpace)),T.push(A.customProgramCacheKey),T.join()}function S(A,T){A.push(T.precision),A.push(T.outputColorSpace),A.push(T.envMapMode),A.push(T.envMapCubeUVHeight),A.push(T.mapUv),A.push(T.alphaMapUv),A.push(T.lightMapUv),A.push(T.aoMapUv),A.push(T.bumpMapUv),A.push(T.normalMapUv),A.push(T.displacementMapUv),A.push(T.emissiveMapUv),A.push(T.metalnessMapUv),A.push(T.roughnessMapUv),A.push(T.anisotropyMapUv),A.push(T.clearcoatMapUv),A.push(T.clearcoatNormalMapUv),A.push(T.clearcoatRoughnessMapUv),A.push(T.iridescenceMapUv),A.push(T.iridescenceThicknessMapUv),A.push(T.sheenColorMapUv),A.push(T.sheenRoughnessMapUv),A.push(T.specularMapUv),A.push(T.specularColorMapUv),A.push(T.specularIntensityMapUv),A.push(T.transmissionMapUv),A.push(T.thicknessMapUv),A.push(T.combine),A.push(T.fogExp2),A.push(T.sizeAttenuation),A.push(T.morphTargetsCount),A.push(T.morphAttributeCount),A.push(T.numDirLights),A.push(T.numPointLights),A.push(T.numSpotLights),A.push(T.numSpotLightMaps),A.push(T.numHemiLights),A.push(T.numRectAreaLights),A.push(T.numDirLightShadows),A.push(T.numPointLightShadows),A.push(T.numSpotLightShadows),A.push(T.numSpotLightShadowsWithMaps),A.push(T.numLightProbes),A.push(T.shadowMapType),A.push(T.toneMapping),A.push(T.numClippingPlanes),A.push(T.numClipIntersection),A.push(T.depthPacking)}function w(A,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),A.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),A.push(o.mask)}function b(A){const T=g[A.type];let _;if(T){const v=wn[T];_=Du.clone(v.uniforms)}else _=A.uniforms;return _}function L(A,T){let _;for(let v=0,x=h.length;v<x;v++){const E=h[v];if(E.cacheKey===T){_=E,++_.usedTimes;break}}return _===void 0&&(_=new Pg(i,T,A,r),h.push(_)),_}function I(A){if(--A.usedTimes===0){const T=h.indexOf(A);h[T]=h[h.length-1],h.pop(),A.destroy()}}function N(A){l.remove(A)}function B(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:L,releaseProgram:I,releaseShaderCache:N,programs:h,dispose:B}}function Ng(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Dc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,M,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:M,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=M,p.group=m),t++,p}function o(u,f,d,g,M,m){const p=a(u,f,d,g,M,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,M,m){const p=a(u,f,d,g,M,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Fg),n.length>1&&n.sort(f||Dc),s.length>1&&s.sort(f||Dc)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function zg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Uc,i.set(n,[a])):s>=r.length?(a=new Uc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Og(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Ft};break;case"SpotLight":e={position:new W,direction:new W,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Bg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let kg=0;function Hg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gg(i){const t=new Og,e=Bg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const s=new W,r=new ce,a=new ce;function o(c){let h=0,u=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let d=0,g=0,M=0,m=0,p=0,S=0,w=0,b=0,L=0,I=0,N=0;c.sort(Hg);for(let A=0,T=c.length;A<T;A++){const _=c[A],v=_.color,x=_.intensity,E=_.distance,P=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)h+=v.r*x,u+=v.g*x,f+=v.b*x;else if(_.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(_.sh.coefficients[D],x);N++}else if(_.isDirectionalLight){const D=t.get(_);if(D.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){const G=_.shadow,k=e.get(_);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=_.shadow.matrix,S++}n.directional[d]=D,d++}else if(_.isSpotLight){const D=t.get(_);D.position.setFromMatrixPosition(_.matrixWorld),D.color.copy(v).multiplyScalar(x),D.distance=E,D.coneCos=Math.cos(_.angle),D.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),D.decay=_.decay,n.spot[M]=D;const G=_.shadow;if(_.map&&(n.spotLightMap[L]=_.map,L++,G.updateMatrices(_),_.castShadow&&I++),n.spotLightMatrix[M]=G.matrix,_.castShadow){const k=e.get(_);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.spotShadow[M]=k,n.spotShadowMap[M]=P,b++}M++}else if(_.isRectAreaLight){const D=t.get(_);D.color.copy(v).multiplyScalar(x),D.halfWidth.set(_.width*.5,0,0),D.halfHeight.set(0,_.height*.5,0),n.rectArea[m]=D,m++}else if(_.isPointLight){const D=t.get(_);if(D.color.copy(_.color).multiplyScalar(_.intensity),D.distance=_.distance,D.decay=_.decay,_.castShadow){const G=_.shadow,k=e.get(_);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=_.shadow.matrix,w++}n.point[g]=D,g++}else if(_.isHemisphereLight){const D=t.get(_);D.skyColor.copy(_.color).multiplyScalar(x),D.groundColor.copy(_.groundColor).multiplyScalar(x),n.hemi[p]=D,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const B=n.hash;(B.directionalLength!==d||B.pointLength!==g||B.spotLength!==M||B.rectAreaLength!==m||B.hemiLength!==p||B.numDirectionalShadows!==S||B.numPointShadows!==w||B.numSpotShadows!==b||B.numSpotMaps!==L||B.numLightProbes!==N)&&(n.directional.length=d,n.spot.length=M,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+L-I,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=N,B.directionalLength=d,B.pointLength=g,B.spotLength=M,B.rectAreaLength=m,B.hemiLength=p,B.numDirectionalShadows=S,B.numPointShadows=w,B.numSpotShadows=b,B.numSpotMaps=L,B.numLightProbes=N,n.version=kg++)}function l(c,h){let u=0,f=0,d=0,g=0,M=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const w=c[p];if(w.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(w.isSpotLight){const b=n.spot[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(w.isRectAreaLight){const b=n.rectArea[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){const b=n.hemi[M];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),M++}}}return{setup:o,setupView:l,state:n}}function Nc(i){const t=new Gg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Vg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Nc(i),t.set(s,[o])):r>=a.length?(o=new Nc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function qg(i,t,e){let n=new dl;const s=new Kt,r=new Kt,a=new Te,o=new fd({depthPacking:Hf}),l=new ud,c={},h=e.maxTextureSize,u={[oi]:qe,[qe]:oi,[We]:We},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Se;g.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ie(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eh;let p=this.type;this.render=function(I,N,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;const A=i.getRenderTarget(),T=i.getActiveCubeFace(),_=i.getActiveMipmapLevel(),v=i.state;v.setBlending(ri),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);const x=p!==On&&this.type===On,E=p===On&&this.type!==On;for(let P=0,D=I.length;P<D;P++){const G=I[P],k=G.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const V=k.getFrameExtents();if(s.multiply(V),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,k.mapSize.y=r.y)),k.map===null||x===!0||E===!0){const _t=this.type!==On?{minFilter:ln,magFilter:ln}:{};k.map!==null&&k.map.dispose(),k.map=new zi(s.x,s.y,_t),k.map.texture.name=G.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const Z=k.getViewportCount();for(let _t=0;_t<Z;_t++){const It=k.getViewport(_t);a.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),v.viewport(a),k.updateMatrices(G,_t),n=k.getFrustum(),b(N,B,k.camera,G,this.type)}k.isPointLightShadow!==!0&&this.type===On&&S(k,B),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(A,T,_)};function S(I,N){const B=t.update(M);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new zi(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(N,null,B,f,M,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(N,null,B,d,M,null)}function w(I,N,B,A){let T=null;const _=B.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(_!==void 0)T=_;else if(T=B.isPointLight===!0?l:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const v=T.uuid,x=N.uuid;let E=c[v];E===void 0&&(E={},c[v]=E);let P=E[x];P===void 0&&(P=T.clone(),E[x]=P,N.addEventListener("dispose",L)),T=P}if(T.visible=N.visible,T.wireframe=N.wireframe,A===On?T.side=N.shadowSide!==null?N.shadowSide:N.side:T.side=N.shadowSide!==null?N.shadowSide:u[N.side],T.alphaMap=N.alphaMap,T.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,T.map=N.map,T.clipShadows=N.clipShadows,T.clippingPlanes=N.clippingPlanes,T.clipIntersection=N.clipIntersection,T.displacementMap=N.displacementMap,T.displacementScale=N.displacementScale,T.displacementBias=N.displacementBias,T.wireframeLinewidth=N.wireframeLinewidth,T.linewidth=N.linewidth,B.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const v=i.properties.get(T);v.light=B}return T}function b(I,N,B,A,T){if(I.visible===!1)return;if(I.layers.test(N.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&T===On)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,I.matrixWorld);const x=t.update(I),E=I.material;if(Array.isArray(E)){const P=x.groups;for(let D=0,G=P.length;D<G;D++){const k=P[D],V=E[k.materialIndex];if(V&&V.visible){const Z=w(I,V,A,T);I.onBeforeShadow(i,I,N,B,x,Z,k),i.renderBufferDirect(B,null,x,Z,I,k),I.onAfterShadow(i,I,N,B,x,Z,k)}}}else if(E.visible){const P=w(I,E,A,T);I.onBeforeShadow(i,I,N,B,x,P,null),i.renderBufferDirect(B,null,x,P,I,null),I.onAfterShadow(i,I,N,B,x,P,null)}}const v=I.children;for(let x=0,E=v.length;x<E;x++)b(v[x],N,B,A,T)}function L(I){I.target.removeEventListener("dispose",L);for(const B in c){const A=c[B],T=I.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}const Yg={[Za]:Ka,[Ja]:eo,[Qa]:no,[ms]:to,[Ka]:Za,[eo]:Ja,[no]:Qa,[to]:ms};function $g(i,t){function e(){let O=!1;const dt=new Te;let gt=null;const Mt=new Te(0,0,0,0);return{setMask:function(mt){gt!==mt&&!O&&(i.colorMask(mt,mt,mt,mt),gt=mt)},setLocked:function(mt){O=mt},setClear:function(mt,at,Ct,Ht,he){he===!0&&(mt*=Ht,at*=Ht,Ct*=Ht),dt.set(mt,at,Ct,Ht),Mt.equals(dt)===!1&&(i.clearColor(mt,at,Ct,Ht),Mt.copy(dt))},reset:function(){O=!1,gt=null,Mt.set(-1,0,0,0)}}}function n(){let O=!1,dt=!1,gt=null,Mt=null,mt=null;return{setReversed:function(at){if(dt!==at){const Ct=t.get("EXT_clip_control");at?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),dt=at;const Ht=mt;mt=null,this.setClear(Ht)}},getReversed:function(){return dt},setTest:function(at){at?ht(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(at){gt!==at&&!O&&(i.depthMask(at),gt=at)},setFunc:function(at){if(dt&&(at=Yg[at]),Mt!==at){switch(at){case Za:i.depthFunc(i.NEVER);break;case Ka:i.depthFunc(i.ALWAYS);break;case Ja:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case to:i.depthFunc(i.GEQUAL);break;case eo:i.depthFunc(i.GREATER);break;case no:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=at}},setLocked:function(at){O=at},setClear:function(at){mt!==at&&(dt&&(at=1-at),i.clearDepth(at),mt=at)},reset:function(){O=!1,gt=null,Mt=null,mt=null,dt=!1}}}function s(){let O=!1,dt=null,gt=null,Mt=null,mt=null,at=null,Ct=null,Ht=null,he=null;return{setTest:function($t){O||($t?ht(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function($t){dt!==$t&&!O&&(i.stencilMask($t),dt=$t)},setFunc:function($t,Ye,Be){(gt!==$t||Mt!==Ye||mt!==Be)&&(i.stencilFunc($t,Ye,Be),gt=$t,Mt=Ye,mt=Be)},setOp:function($t,Ye,Be){(at!==$t||Ct!==Ye||Ht!==Be)&&(i.stencilOp($t,Ye,Be),at=$t,Ct=Ye,Ht=Be)},setLocked:function($t){O=$t},setClear:function($t){he!==$t&&(i.clearStencil($t),he=$t)},reset:function(){O=!1,dt=null,gt=null,Mt=null,mt=null,at=null,Ct=null,Ht=null,he=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,M=!1,m=null,p=null,S=null,w=null,b=null,L=null,I=null,N=new Ft(0,0,0),B=0,A=!1,T=null,_=null,v=null,x=null,E=null;const P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,G=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=G>=2);let V=null,Z={};const _t=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),Wt=new Te().fromArray(_t),Qt=new Te().fromArray(It);function Jt(O,dt,gt,Mt){const mt=new Uint8Array(4),at=i.createTexture();i.bindTexture(O,at),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<gt;Ct++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(dt+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return at}const it={};it[i.TEXTURE_2D]=Jt(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=Jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=Jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=Jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(ms),F(!1),Q(Pl),ht(i.CULL_FACE),te(ri);function ht(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ut(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function bt(O,dt){return u[O]!==dt?(i.bindFramebuffer(O,dt),u[O]=dt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=dt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function St(O,dt){let gt=d,Mt=!1;if(O){gt=f.get(dt),gt===void 0&&(gt=[],f.set(dt,gt));const mt=O.textures;if(gt.length!==mt.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Ct=mt.length;at<Ct;at++)gt[at]=i.COLOR_ATTACHMENT0+at;gt.length=mt.length,Mt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(gt)}function Bt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const le={[yi]:i.FUNC_ADD,[pf]:i.FUNC_SUBTRACT,[mf]:i.FUNC_REVERSE_SUBTRACT};le[gf]=i.MIN,le[_f]=i.MAX;const z={[xf]:i.ZERO,[vf]:i.ONE,[Mf]:i.SRC_COLOR,[$a]:i.SRC_ALPHA,[Tf]:i.SRC_ALPHA_SATURATE,[Ef]:i.DST_COLOR,[bf]:i.DST_ALPHA,[yf]:i.ONE_MINUS_SRC_COLOR,[ja]:i.ONE_MINUS_SRC_ALPHA,[wf]:i.ONE_MINUS_DST_COLOR,[Sf]:i.ONE_MINUS_DST_ALPHA,[Af]:i.CONSTANT_COLOR,[Rf]:i.ONE_MINUS_CONSTANT_COLOR,[Cf]:i.CONSTANT_ALPHA,[Pf]:i.ONE_MINUS_CONSTANT_ALPHA};function te(O,dt,gt,Mt,mt,at,Ct,Ht,he,$t){if(O===ri){M===!0&&(ut(i.BLEND),M=!1);return}if(M===!1&&(ht(i.BLEND),M=!0),O!==df){if(O!==m||$t!==A){if((p!==yi||b!==yi)&&(i.blendEquation(i.FUNC_ADD),p=yi,b=yi),$t)switch(O){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFunc(i.ONE,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Il:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,w=null,L=null,I=null,N.set(0,0,0),B=0,m=O,A=$t}return}mt=mt||dt,at=at||gt,Ct=Ct||Mt,(dt!==p||mt!==b)&&(i.blendEquationSeparate(le[dt],le[mt]),p=dt,b=mt),(gt!==S||Mt!==w||at!==L||Ct!==I)&&(i.blendFuncSeparate(z[gt],z[Mt],z[at],z[Ct]),S=gt,w=Mt,L=at,I=Ct),(Ht.equals(N)===!1||he!==B)&&(i.blendColor(Ht.r,Ht.g,Ht.b,he),N.copy(Ht),B=he),m=O,A=!1}function zt(O,dt){O.side===We?ut(i.CULL_FACE):ht(i.CULL_FACE);let gt=O.side===qe;dt&&(gt=!gt),F(gt),O.blending===hs&&O.transparent===!1?te(ri):te(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const Mt=O.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),j(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function F(O){T!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),T=O)}function Q(O){O!==ff?(ht(i.CULL_FACE),O!==_&&(O===Pl?i.cullFace(i.BACK):O===uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),_=O}function rt(O){O!==v&&(D&&i.lineWidth(O),v=O)}function j(O,dt,gt){O?(ht(i.POLYGON_OFFSET_FILL),(x!==dt||E!==gt)&&(i.polygonOffset(dt,gt),x=dt,E=gt)):ut(i.POLYGON_OFFSET_FILL)}function ct(O){O?ht(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function Lt(O){O===void 0&&(O=i.TEXTURE0+P-1),V!==O&&(i.activeTexture(O),V=O)}function Dt(O,dt,gt){gt===void 0&&(V===null?gt=i.TEXTURE0+P-1:gt=V);let Mt=Z[gt];Mt===void 0&&(Mt={type:void 0,texture:void 0},Z[gt]=Mt),(Mt.type!==O||Mt.texture!==dt)&&(V!==gt&&(i.activeTexture(gt),V=gt),i.bindTexture(O,dt||it[O]),Mt.type=O,Mt.texture=dt)}function C(){const O=Z[V];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(O){Wt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Wt.copy(O))}function At(O){Qt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Qt.copy(O))}function lt(O,dt){let gt=c.get(dt);gt===void 0&&(gt=new WeakMap,c.set(dt,gt));let Mt=gt.get(O);Mt===void 0&&(Mt=i.getUniformBlockIndex(dt,O.name),gt.set(O,Mt))}function xt(O,dt){const Mt=c.get(dt).get(O);l.get(dt)!==Mt&&(i.uniformBlockBinding(dt,Mt,O.__bindingPointIndex),l.set(dt,Mt))}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},V=null,Z={},u={},f=new WeakMap,d=[],g=null,M=!1,m=null,p=null,S=null,w=null,b=null,L=null,I=null,N=new Ft(0,0,0),B=0,A=!1,T=null,_=null,v=null,x=null,E=null,Wt.set(0,0,i.canvas.width,i.canvas.height),Qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:ut,bindFramebuffer:bt,drawBuffers:St,useProgram:Bt,setBlending:te,setMaterial:zt,setFlipSided:F,setCullFace:Q,setLineWidth:rt,setPolygonOffset:j,setScissorTest:ct,activeTexture:Lt,bindTexture:Dt,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:H,texImage2D:ft,texImage3D:st,updateUBOMapping:lt,uniformBlockBinding:xt,texStorage2D:K,texStorage3D:ot,texSubImage2D:$,texSubImage3D:tt,compressedTexSubImage2D:q,compressedTexSubImage3D:J,scissor:pt,viewport:At,reset:Rt}}function jg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return d?new OffscreenCanvas(C,y):Ys("canvas")}function M(C,y,H){let $=1;const tt=Dt(C);if((tt.width>H||tt.height>H)&&($=H/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const q=Math.floor($*tt.width),J=Math.floor($*tt.height);u===void 0&&(u=g(q,J));const K=y?g(q,J):u;return K.width=q,K.height=J,K.getContext("2d").drawImage(C,0,0,q,J),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+q+"x"+J+")."),K}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,y,H,$,tt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=y;if(y===i.RED&&(H===i.FLOAT&&(q=i.R32F),H===i.HALF_FLOAT&&(q=i.R16F),H===i.UNSIGNED_BYTE&&(q=i.R8)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.R8UI),H===i.UNSIGNED_SHORT&&(q=i.R16UI),H===i.UNSIGNED_INT&&(q=i.R32UI),H===i.BYTE&&(q=i.R8I),H===i.SHORT&&(q=i.R16I),H===i.INT&&(q=i.R32I)),y===i.RG&&(H===i.FLOAT&&(q=i.RG32F),H===i.HALF_FLOAT&&(q=i.RG16F),H===i.UNSIGNED_BYTE&&(q=i.RG8)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RG8UI),H===i.UNSIGNED_SHORT&&(q=i.RG16UI),H===i.UNSIGNED_INT&&(q=i.RG32UI),H===i.BYTE&&(q=i.RG8I),H===i.SHORT&&(q=i.RG16I),H===i.INT&&(q=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(q=i.RGB16UI),H===i.UNSIGNED_INT&&(q=i.RGB32UI),H===i.BYTE&&(q=i.RGB8I),H===i.SHORT&&(q=i.RGB16I),H===i.INT&&(q=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),H===i.UNSIGNED_INT&&(q=i.RGBA32UI),H===i.BYTE&&(q=i.RGBA8I),H===i.SHORT&&(q=i.RGBA16I),H===i.INT&&(q=i.RGBA32I)),y===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),y===i.RGBA){const J=tt?Zr:re.getTransfer($);H===i.FLOAT&&(q=i.RGBA32F),H===i.HALF_FLOAT&&(q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(q=J===ue?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function b(C,y){let H;return C?y===null||y===Fi||y===Vs?H=i.DEPTH24_STENCIL8:y===Rn?H=i.DEPTH32F_STENCIL8:y===Gs&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Fi||y===Vs?H=i.DEPTH_COMPONENT24:y===Rn?H=i.DEPTH_COMPONENT32F:y===Gs&&(H=i.DEPTH_COMPONENT16),H}function L(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==ln&&C.minFilter!==An?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function I(C){const y=C.target;y.removeEventListener("dispose",I),B(y),y.isVideoTexture&&h.delete(y)}function N(C){const y=C.target;y.removeEventListener("dispose",N),T(y)}function B(C){const y=n.get(C);if(y.__webglInit===void 0)return;const H=C.source,$=f.get(H);if($){const tt=$[y.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&A(C),Object.keys($).length===0&&f.delete(H)}n.remove(C)}function A(C){const y=n.get(C);i.deleteTexture(y.__webglTexture);const H=C.source,$=f.get(H);delete $[y.__cacheKey],a.memory.textures--}function T(C){const y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let tt=0;tt<y.__webglFramebuffer[$].length;tt++)i.deleteFramebuffer(y.__webglFramebuffer[$][tt]);else i.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)i.deleteFramebuffer(y.__webglFramebuffer[$]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const H=C.textures;for(let $=0,tt=H.length;$<tt;$++){const q=n.get(H[$]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(H[$])}n.remove(C)}let _=0;function v(){_=0}function x(){const C=_;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),_+=1,C}function E(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function P(C,y){const H=n.get(C);if(C.isVideoTexture&&ct(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){const $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(H,C,y);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function D(C,y){const H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){it(H,C,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function G(C,y){const H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){it(H,C,y);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function k(C,y){const H=n.get(C);if(C.version>0&&H.__version!==C.version){ht(H,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}const V={[jr]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},Z={[ln]:i.NEAREST,[Bf]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[ua]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},_t={[Vf]:i.NEVER,[jf]:i.ALWAYS,[Wf]:i.LESS,[uh]:i.LEQUAL,[Xf]:i.EQUAL,[$f]:i.GEQUAL,[qf]:i.GREATER,[Yf]:i.NOTEQUAL};function It(C,y){if(y.type===Rn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===An||y.magFilter===ua||y.magFilter===fr||y.magFilter===Ai||y.minFilter===An||y.minFilter===ua||y.minFilter===fr||y.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,V[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,V[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,V[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Z[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Z[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,_t[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ln||y.minFilter!==fr&&y.minFilter!==Ai||y.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Wt(C,y){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",I));const $=y.source;let tt=f.get($);tt===void 0&&(tt={},f.set($,tt));const q=E(y);if(q!==C.__cacheKey){tt[q]===void 0&&(tt[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),tt[q].usedTimes++;const J=tt[C.__cacheKey];J!==void 0&&(tt[C.__cacheKey].usedTimes--,J.usedTimes===0&&A(y)),C.__cacheKey=q,C.__webglTexture=tt[q].texture}return H}function Qt(C,y,H){return Math.floor(Math.floor(C/H)/y)}function Jt(C,y,H,$){const q=C.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,H,$,y.data);else{q.sort((st,pt)=>st.start-pt.start);let J=0;for(let st=1;st<q.length;st++){const pt=q[J],At=q[st],lt=pt.start+pt.count,xt=Qt(At.start,y.width,4),Rt=Qt(pt.start,y.width,4);At.start<=lt+1&&xt===Rt&&Qt(At.start+At.count-1,y.width,4)===xt?pt.count=Math.max(pt.count,At.start+At.count-pt.start):(++J,q[J]=At)}q.length=J+1;const K=i.getParameter(i.UNPACK_ROW_LENGTH),ot=i.getParameter(i.UNPACK_SKIP_PIXELS),ft=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let st=0,pt=q.length;st<pt;st++){const At=q[st],lt=Math.floor(At.start/4),xt=Math.ceil(At.count/4),Rt=lt%y.width,O=Math.floor(lt/y.width),dt=xt,gt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Rt,O,dt,gt,H,$,y.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,K),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function it(C,y,H){let $=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=i.TEXTURE_3D);const tt=Wt(C,y),q=y.source;e.bindTexture($,C.__webglTexture,i.TEXTURE0+H);const J=n.get(q);if(q.version!==J.__version||tt===!0){e.activeTexture(i.TEXTURE0+H);const K=re.getPrimaries(re.workingColorSpace),ot=y.colorSpace===kn?null:re.getPrimaries(y.colorSpace),ft=y.colorSpace===kn||K===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let st=M(y.image,!1,s.maxTextureSize);st=Lt(y,st);const pt=r.convert(y.format,y.colorSpace),At=r.convert(y.type);let lt=w(y.internalFormat,pt,At,y.colorSpace,y.isVideoTexture);It($,y);let xt;const Rt=y.mipmaps,O=y.isVideoTexture!==!0,dt=J.__version===void 0||tt===!0,gt=q.dataReady,Mt=L(y,st);if(y.isDepthTexture)lt=b(y.format===Xs,y.type),dt&&(O?e.texStorage2D(i.TEXTURE_2D,1,lt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,lt,st.width,st.height,0,pt,At,null));else if(y.isDataTexture)if(Rt.length>0){O&&dt&&e.texStorage2D(i.TEXTURE_2D,Mt,lt,Rt[0].width,Rt[0].height);for(let mt=0,at=Rt.length;mt<at;mt++)xt=Rt[mt],O?gt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,xt.width,xt.height,pt,At,xt.data):e.texImage2D(i.TEXTURE_2D,mt,lt,xt.width,xt.height,0,pt,At,xt.data);y.generateMipmaps=!1}else O?(dt&&e.texStorage2D(i.TEXTURE_2D,Mt,lt,st.width,st.height),gt&&Jt(y,st,pt,At)):e.texImage2D(i.TEXTURE_2D,0,lt,st.width,st.height,0,pt,At,st.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){O&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,lt,Rt[0].width,Rt[0].height,st.depth);for(let mt=0,at=Rt.length;mt<at;mt++)if(xt=Rt[mt],y.format!==Sn)if(pt!==null)if(O){if(gt)if(y.layerUpdates.size>0){const Ct=fc(xt.width,xt.height,y.format,y.type);for(const Ht of y.layerUpdates){const he=xt.data.subarray(Ht*Ct/xt.data.BYTES_PER_ELEMENT,(Ht+1)*Ct/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Ht,xt.width,xt.height,1,pt,he)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,xt.width,xt.height,st.depth,pt,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,lt,xt.width,xt.height,st.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,xt.width,xt.height,st.depth,pt,At,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,lt,xt.width,xt.height,st.depth,0,pt,At,xt.data)}else{O&&dt&&e.texStorage2D(i.TEXTURE_2D,Mt,lt,Rt[0].width,Rt[0].height);for(let mt=0,at=Rt.length;mt<at;mt++)xt=Rt[mt],y.format!==Sn?pt!==null?O?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,xt.width,xt.height,pt,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,lt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?gt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,xt.width,xt.height,pt,At,xt.data):e.texImage2D(i.TEXTURE_2D,mt,lt,xt.width,xt.height,0,pt,At,xt.data)}else if(y.isDataArrayTexture)if(O){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,lt,st.width,st.height,st.depth),gt)if(y.layerUpdates.size>0){const mt=fc(st.width,st.height,y.format,y.type);for(const at of y.layerUpdates){const Ct=st.data.subarray(at*mt/st.data.BYTES_PER_ELEMENT,(at+1)*mt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,st.width,st.height,1,pt,At,Ct)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,pt,At,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,st.width,st.height,st.depth,0,pt,At,st.data);else if(y.isData3DTexture)O?(dt&&e.texStorage3D(i.TEXTURE_3D,Mt,lt,st.width,st.height,st.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,pt,At,st.data)):e.texImage3D(i.TEXTURE_3D,0,lt,st.width,st.height,st.depth,0,pt,At,st.data);else if(y.isFramebufferTexture){if(dt)if(O)e.texStorage2D(i.TEXTURE_2D,Mt,lt,st.width,st.height);else{let mt=st.width,at=st.height;for(let Ct=0;Ct<Mt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,lt,mt,at,0,pt,At,null),mt>>=1,at>>=1}}else if(Rt.length>0){if(O&&dt){const mt=Dt(Rt[0]);e.texStorage2D(i.TEXTURE_2D,Mt,lt,mt.width,mt.height)}for(let mt=0,at=Rt.length;mt<at;mt++)xt=Rt[mt],O?gt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,pt,At,xt):e.texImage2D(i.TEXTURE_2D,mt,lt,pt,At,xt);y.generateMipmaps=!1}else if(O){if(dt){const mt=Dt(st);e.texStorage2D(i.TEXTURE_2D,Mt,lt,mt.width,mt.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,At,st)}else e.texImage2D(i.TEXTURE_2D,0,lt,pt,At,st);m(y)&&p($),J.__version=q.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function ht(C,y,H){if(y.image.length!==6)return;const $=Wt(C,y),tt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);const q=n.get(tt);if(tt.version!==q.__version||$===!0){e.activeTexture(i.TEXTURE0+H);const J=re.getPrimaries(re.workingColorSpace),K=y.colorSpace===kn?null:re.getPrimaries(y.colorSpace),ot=y.colorSpace===kn||J===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);const ft=y.isCompressedTexture||y.image[0].isCompressedTexture,st=y.image[0]&&y.image[0].isDataTexture,pt=[];for(let at=0;at<6;at++)!ft&&!st?pt[at]=M(y.image[at],!0,s.maxCubemapSize):pt[at]=st?y.image[at].image:y.image[at],pt[at]=Lt(y,pt[at]);const At=pt[0],lt=r.convert(y.format,y.colorSpace),xt=r.convert(y.type),Rt=w(y.internalFormat,lt,xt,y.colorSpace),O=y.isVideoTexture!==!0,dt=q.__version===void 0||$===!0,gt=tt.dataReady;let Mt=L(y,At);It(i.TEXTURE_CUBE_MAP,y);let mt;if(ft){O&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Rt,At.width,At.height);for(let at=0;at<6;at++){mt=pt[at].mipmaps;for(let Ct=0;Ct<mt.length;Ct++){const Ht=mt[Ct];y.format!==Sn?lt!==null?O?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct,0,0,Ht.width,Ht.height,lt,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct,Rt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct,0,0,Ht.width,Ht.height,lt,xt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct,Rt,Ht.width,Ht.height,0,lt,xt,Ht.data)}}}else{if(mt=y.mipmaps,O&&dt){mt.length>0&&Mt++;const at=Dt(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Rt,at.width,at.height)}for(let at=0;at<6;at++)if(st){O?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,pt[at].width,pt[at].height,lt,xt,pt[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Rt,pt[at].width,pt[at].height,0,lt,xt,pt[at].data);for(let Ct=0;Ct<mt.length;Ct++){const he=mt[Ct].image[at].image;O?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct+1,0,0,he.width,he.height,lt,xt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct+1,Rt,he.width,he.height,0,lt,xt,he.data)}}else{O?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,lt,xt,pt[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Rt,lt,xt,pt[at]);for(let Ct=0;Ct<mt.length;Ct++){const Ht=mt[Ct];O?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct+1,0,0,lt,xt,Ht.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct+1,Rt,lt,xt,Ht.image[at])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),q.__version=tt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function ut(C,y,H,$,tt,q){const J=r.convert(H.format,H.colorSpace),K=r.convert(H.type),ot=w(H.internalFormat,J,K,H.colorSpace),ft=n.get(y),st=n.get(H);if(st.__renderTarget=y,!ft.__hasExternalTextures){const pt=Math.max(1,y.width>>q),At=Math.max(1,y.height>>q);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,q,ot,pt,At,y.depth,0,J,K,null):e.texImage2D(tt,q,ot,pt,At,0,J,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),j(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,tt,st.__webglTexture,0,rt(y)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,tt,st.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(C,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){const $=y.depthTexture,tt=$&&$.isDepthTexture?$.type:null,q=b(y.stencilBuffer,tt),J=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=rt(y);j(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,K,q,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,K,q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,q,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,C)}else{const $=y.textures;for(let tt=0;tt<$.length;tt++){const q=$[tt],J=r.convert(q.format,q.colorSpace),K=r.convert(q.type),ot=w(q.internalFormat,J,K,q.colorSpace),ft=rt(y);H&&j(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,ot,y.width,y.height):j(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,ot,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ot,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(y.depthTexture);$.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),P(y.depthTexture,0);const tt=$.__webglTexture,q=rt(y);if(y.depthTexture.format===Ws)j(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(y.depthTexture.format===Xs)j(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Bt(C){const y=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const $=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){const tt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),y.__depthDisposeCallback=tt}y.__boundDepthTexture=$}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const $=C.texture.mipmaps;$&&$.length>0?St(y.__webglFramebuffer[0],C):St(y.__webglFramebuffer,C)}else if(H){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=i.createRenderbuffer(),bt(y.__webglDepthbuffer[$],C,!1);else{const tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,q)}}else{const $=C.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),bt(y.__webglDepthbuffer,C,!1);else{const tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(C,y,H){const $=n.get(C);y!==void 0&&ut($.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Bt(C)}function z(C){const y=C.texture,H=n.get(C),$=n.get(y);C.addEventListener("dispose",N);const tt=C.textures,q=C.isWebGLCubeRenderTarget===!0,J=tt.length>1;if(J||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=y.version,a.memory.textures++),q){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let ot=0;ot<y.mipmaps.length;ot++)H.__webglFramebuffer[K][ot]=i.createFramebuffer()}else H.__webglFramebuffer[K]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)H.__webglFramebuffer[K]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(J)for(let K=0,ot=tt.length;K<ot;K++){const ft=n.get(tt[K]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&j(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<tt.length;K++){const ot=tt[K];H.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[K]);const ft=r.convert(ot.format,ot.colorSpace),st=r.convert(ot.type),pt=w(ot.internalFormat,ft,st,ot.colorSpace,C.isXRRenderTarget===!0),At=rt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,At,pt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,H.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),It(i.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps&&y.mipmaps.length>0)for(let ot=0;ot<y.mipmaps.length;ot++)ut(H.__webglFramebuffer[K][ot],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ot);else ut(H.__webglFramebuffer[K],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(J){for(let K=0,ot=tt.length;K<ot;K++){const ft=tt[K],st=n.get(ft);let pt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,st.__webglTexture),It(pt,ft),ut(H.__webglFramebuffer,C,ft,i.COLOR_ATTACHMENT0+K,pt,0),m(ft)&&p(pt)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,$.__webglTexture),It(K,y),y.mipmaps&&y.mipmaps.length>0)for(let ot=0;ot<y.mipmaps.length;ot++)ut(H.__webglFramebuffer[ot],C,y,i.COLOR_ATTACHMENT0,K,ot);else ut(H.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,K,0);m(y)&&p(K),e.unbindTexture()}C.depthBuffer&&Bt(C)}function te(C){const y=C.textures;for(let H=0,$=y.length;H<$;H++){const tt=y[H];if(m(tt)){const q=S(C),J=n.get(tt).__webglTexture;e.bindTexture(q,J),p(q),e.unbindTexture()}}}const zt=[],F=[];function Q(C){if(C.samples>0){if(j(C)===!1){const y=C.textures,H=C.width,$=C.height;let tt=i.COLOR_BUFFER_BIT;const q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=n.get(C),K=y.length>1;if(K)for(let ft=0;ft<y.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer);const ot=C.texture.mipmaps;ot&&ot.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let ft=0;ft<y.length;ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,J.__webglColorRenderbuffer[ft]);const st=n.get(y[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,H,$,0,0,H,$,tt,i.NEAREST),l===!0&&(zt.length=0,F.length=0,zt.push(i.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.resolveDepthBuffer===!1&&(zt.push(q),F.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ft=0;ft<y.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,J.__webglColorRenderbuffer[ft]);const st=n.get(y[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function rt(C){return Math.min(s.maxSamples,C.samples)}function j(C){const y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ct(C){const y=a.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function Lt(C,y){const H=C.colorSpace,$=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==xs&&H!==kn&&(re.getTransfer(H)===ue?($!==Sn||tt!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function Dt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=x,this.resetTextureUnits=v,this.setTexture2D=P,this.setTexture2DArray=D,this.setTexture3D=G,this.setTextureCube=k,this.rebindTextures=le,this.setupRenderTarget=z,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=j}function Zg(i,t){function e(n,s=kn){let r;const a=re.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return i.BYTE;if(n===ah)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===ir)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===Sn)return i.RGBA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===Xs)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===al)return i.RED_INTEGER;if(n===fh)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===kr||n===Hr||n===Gr||n===Vr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===fo||n===uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===fo)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===Mo||n===yo||n===bo||n===So||n===Eo||n===wo||n===To||n===Ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===So)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===To)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Co||n===Po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lo||n===Io||n===Do||n===Uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jg=`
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

}`;class Qg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new wh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new _n({vertexShader:Kg,fragmentShader:Jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class t_ extends bs{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const M=typeof XRWebGLBinding<"u",m=new Qg,p={},S=e.getContextAttributes();let w=null,b=null;const L=[],I=[],N=new Kt;let B=null;const A=new dn;A.viewport=new Te;const T=new dn;T.viewport=new Te;const _=[A,T],v=new yd;let x=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let ht=L[it];return ht===void 0&&(ht=new Da,L[it]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(it){let ht=L[it];return ht===void 0&&(ht=new Da,L[it]=ht),ht.getGripSpace()},this.getHand=function(it){let ht=L[it];return ht===void 0&&(ht=new Da,L[it]=ht),ht.getHandSpace()};function P(it){const ht=I.indexOf(it.inputSource);if(ht===-1)return;const ut=L[ht];ut!==void 0&&(ut.update(it.inputSource,it.frame,c||a),ut.dispatchEvent({type:it.type,data:it.inputSource}))}function D(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",G);for(let it=0;it<L.length;it++){const ht=I[it];ht!==null&&(I[it]=null,L[it].disconnect(ht))}x=null,E=null,m.reset();for(const it in p)delete p[it];t.setRenderTarget(w),d=null,f=null,u=null,s=null,b=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",D),s.addEventListener("inputsourceschange",G),S.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(N),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,bt=null,St=null;S.depth&&(St=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=S.stencil?Xs:Ws,bt=S.stencil?Vs:Fi);const Bt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new zi(f.textureWidth,f.textureHeight,{format:Sn,type:Ln,depthTexture:new Eh(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ut={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new zi(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(it){for(let ht=0;ht<it.removed.length;ht++){const ut=it.removed[ht],bt=I.indexOf(ut);bt>=0&&(I[bt]=null,L[bt].disconnect(ut))}for(let ht=0;ht<it.added.length;ht++){const ut=it.added[ht];let bt=I.indexOf(ut);if(bt===-1){for(let Bt=0;Bt<L.length;Bt++)if(Bt>=I.length){I.push(ut),bt=Bt;break}else if(I[Bt]===null){I[Bt]=ut,bt=Bt;break}if(bt===-1)break}const St=L[bt];St&&St.connect(ut)}}const k=new W,V=new W;function Z(it,ht,ut){k.setFromMatrixPosition(ht.matrixWorld),V.setFromMatrixPosition(ut.matrixWorld);const bt=k.distanceTo(V),St=ht.projectionMatrix.elements,Bt=ut.projectionMatrix.elements,le=St[14]/(St[10]-1),z=St[14]/(St[10]+1),te=(St[9]+1)/St[5],zt=(St[9]-1)/St[5],F=(St[8]-1)/St[0],Q=(Bt[8]+1)/Bt[0],rt=le*F,j=le*Q,ct=bt/(-F+Q),Lt=ct*-F;if(ht.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Lt),it.translateZ(ct),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),St[10]===-1)it.projectionMatrix.copy(ht.projectionMatrix),it.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const Dt=le+ct,C=z+ct,y=rt-Lt,H=j+(bt-Lt),$=te*z/C*Dt,tt=zt*z/C*Dt;it.projectionMatrix.makePerspective(y,H,$,tt,Dt,C),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function _t(it,ht){ht===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(ht.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let ht=it.near,ut=it.far;m.texture!==null&&(m.depthNear>0&&(ht=m.depthNear),m.depthFar>0&&(ut=m.depthFar)),v.near=T.near=A.near=ht,v.far=T.far=A.far=ut,(x!==v.near||E!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),x=v.near,E=v.far),v.layers.mask=it.layers.mask|6,A.layers.mask=v.layers.mask&3,T.layers.mask=v.layers.mask&5;const bt=it.parent,St=v.cameras;_t(v,bt);for(let Bt=0;Bt<St.length;Bt++)_t(St[Bt],bt);St.length===2?Z(v,A,T):v.projectionMatrix.copy(A.projectionMatrix),It(it,v,bt)};function It(it,ht,ut){ut===null?it.matrix.copy(ht.matrixWorld):(it.matrix.copy(ut.matrixWorld),it.matrix.invert(),it.matrix.multiply(ht.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(ht.projectionMatrix),it.projectionMatrixInverse.copy(ht.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=qs*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(v)},this.getCameraTexture=function(it){return p[it]};let Wt=null;function Qt(it,ht){if(h=ht.getViewerPose(c||a),g=ht,h!==null){const ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let bt=!1;ut.length!==v.cameras.length&&(v.cameras.length=0,bt=!0);for(let z=0;z<ut.length;z++){const te=ut[z];let zt=null;if(d!==null)zt=d.getViewport(te);else{const Q=u.getViewSubImage(f,te);zt=Q.viewport,z===0&&(t.setRenderTargetTextures(b,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(b))}let F=_[z];F===void 0&&(F=new dn,F.layers.enable(z),F.viewport=new Te,_[z]=F),F.matrix.fromArray(te.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(te.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(zt.x,zt.y,zt.width,zt.height),z===0&&(v.matrix.copy(F.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),bt===!0&&v.cameras.push(F)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();const z=u.getDepthInformation(ut[0]);z&&z.isValid&&z.texture&&m.init(z,s.renderState)}if(St&&St.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let z=0;z<ut.length;z++){const te=ut[z].camera;if(te){let zt=p[te];zt||(zt=new wh,p[te]=zt);const F=u.getCameraImage(te);zt.sourceTexture=F}}}}for(let ut=0;ut<L.length;ut++){const bt=I[ut],St=L[ut];bt!==null&&St!==void 0&&St.update(bt,ht,c||a)}Wt&&Wt(it,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}const Jt=new Dh;Jt.setAnimationLoop(Qt),this.setAnimationLoop=function(it){Wt=it},this.dispose=function(){}}}const xi=new Je,e_=new ce;function n_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Mh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,w,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),w=S.envMap,b=S.envMapRotation;w&&(m.envMap.value=w,xi.copy(b),xi.x*=-1,xi.y*=-1,xi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(xi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i_(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,w){const b=w.program;n.uniformBlockBinding(S,b)}function c(S,w){let b=s[S.id];b===void 0&&(g(S),b=h(S),s[S.id]=b,S.addEventListener("dispose",m));const L=w.program;n.updateUBOMapping(S,L);const I=t.render.frame;r[S.id]!==I&&(f(S),r[S.id]=I)}function h(S){const w=u();S.__bindingPointIndex=w;const b=i.createBuffer(),L=S.__size,I=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,L,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,b),b}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const w=s[S.id],b=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let I=0,N=b.length;I<N;I++){const B=Array.isArray(b[I])?b[I]:[b[I]];for(let A=0,T=B.length;A<T;A++){const _=B[A];if(d(_,I,A,L)===!0){const v=_.__offset,x=Array.isArray(_.value)?_.value:[_.value];let E=0;for(let P=0;P<x.length;P++){const D=x[P],G=M(D);typeof D=="number"||typeof D=="boolean"?(_.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,v+E,_.__data)):D.isMatrix3?(_.__data[0]=D.elements[0],_.__data[1]=D.elements[1],_.__data[2]=D.elements[2],_.__data[3]=0,_.__data[4]=D.elements[3],_.__data[5]=D.elements[4],_.__data[6]=D.elements[5],_.__data[7]=0,_.__data[8]=D.elements[6],_.__data[9]=D.elements[7],_.__data[10]=D.elements[8],_.__data[11]=0):(D.toArray(_.__data,E),E+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,v,_.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,w,b,L){const I=S.value,N=w+"_"+b;if(L[N]===void 0)return typeof I=="number"||typeof I=="boolean"?L[N]=I:L[N]=I.clone(),!0;{const B=L[N];if(typeof I=="number"||typeof I=="boolean"){if(B!==I)return L[N]=I,!0}else if(B.equals(I)===!1)return B.copy(I),!0}return!1}function g(S){const w=S.uniforms;let b=0;const L=16;for(let N=0,B=w.length;N<B;N++){const A=Array.isArray(w[N])?w[N]:[w[N]];for(let T=0,_=A.length;T<_;T++){const v=A[T],x=Array.isArray(v.value)?v.value:[v.value];for(let E=0,P=x.length;E<P;E++){const D=x[E],G=M(D),k=b%L,V=k%G.boundary,Z=k+V;b+=V,Z!==0&&L-Z<G.storage&&(b+=L-Z),v.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),v.__offset=b,b+=G.storage}}}const I=b%L;return I>0&&(b+=L-I),S.__size=b,S.__cache={},this}function M(S){const w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),w}function m(S){const w=S.target;w.removeEventListener("dispose",m);const b=a.indexOf(w.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class s_{constructor(t={}){const{canvas:e=du(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),M=new Int32Array(4);let m=null,p=null;const S=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let L=!1;this._outputColorSpace=je;let I=0,N=0,B=null,A=-1,T=null;const _=new Te,v=new Te;let x=null;const E=new Ft(0);let P=0,D=e.width,G=e.height,k=1,V=null,Z=null;const _t=new Te(0,0,D,G),It=new Te(0,0,D,G);let Wt=!1;const Qt=new dl;let Jt=!1,it=!1;const ht=new ce,ut=new W,bt=new Te,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function le(){return B===null?k:1}let z=n;function te(R,X){return e.getContext(R,X)}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${el}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),z===null){const X="webgl2";if(z=te(X,R),z===null)throw te(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let zt,F,Q,rt,j,ct,Lt,Dt,C,y,H,$,tt,q,J,K,ot,ft,st,pt,At,lt,xt,Rt;function O(){zt=new p0(z),zt.init(),lt=new Zg(z,zt),F=new o0(z,zt,t,lt),Q=new $g(z,zt),F.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),rt=new _0(z),j=new Ng,ct=new jg(z,zt,Q,j,F,lt,rt),Lt=new c0(b),Dt=new d0(b),C=new Sd(z),xt=new r0(z,C),y=new m0(z,C,rt,xt),H=new v0(z,y,C,rt),st=new x0(z,F,ct),K=new l0(j),$=new Ug(b,Lt,Dt,zt,F,xt,K),tt=new n_(b,j),q=new zg,J=new Vg(zt),ft=new s0(b,Lt,Dt,Q,H,d,l),ot=new qg(b,H,F),Rt=new i_(z,rt,F,Q),pt=new a0(z,zt,rt),At=new g0(z,zt,rt),rt.programs=$.programs,b.capabilities=F,b.extensions=zt,b.properties=j,b.renderLists=q,b.shadowMap=ot,b.state=Q,b.info=rt}O();const dt=new t_(b,z);this.xr=dt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const R=zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(D,G,!1))},this.getSize=function(R){return R.set(D,G)},this.setSize=function(R,X,et=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=R,G=X,e.width=Math.floor(R*k),e.height=Math.floor(X*k),et===!0&&(e.style.width=R+"px",e.style.height=X+"px"),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(D*k,G*k).floor()},this.setDrawingBufferSize=function(R,X,et){D=R,G=X,k=et,e.width=Math.floor(R*et),e.height=Math.floor(X*et),this.setViewport(0,0,R,X)},this.getCurrentViewport=function(R){return R.copy(_)},this.getViewport=function(R){return R.copy(_t)},this.setViewport=function(R,X,et,nt){R.isVector4?_t.set(R.x,R.y,R.z,R.w):_t.set(R,X,et,nt),Q.viewport(_.copy(_t).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(It)},this.setScissor=function(R,X,et,nt){R.isVector4?It.set(R.x,R.y,R.z,R.w):It.set(R,X,et,nt),Q.scissor(v.copy(It).multiplyScalar(k).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(R){Q.setScissorTest(Wt=R)},this.setOpaqueSort=function(R){V=R},this.setTransparentSort=function(R){Z=R},this.getClearColor=function(R){return R.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,et=!0){let nt=0;if(R){let Y=!1;if(B!==null){const vt=B.texture.format;Y=vt===ll||vt===ol||vt===al}if(Y){const vt=B.texture.type,Tt=vt===Ln||vt===Fi||vt===Gs||vt===Vs||vt===il||vt===sl,Ut=ft.getClearColor(),Pt=ft.getClearAlpha(),Gt=Ut.r,Xt=Ut.g,Ot=Ut.b;Tt?(g[0]=Gt,g[1]=Xt,g[2]=Ot,g[3]=Pt,z.clearBufferuiv(z.COLOR,0,g)):(M[0]=Gt,M[1]=Xt,M[2]=Ot,M[3]=Pt,z.clearBufferiv(z.COLOR,0,M))}else nt|=z.COLOR_BUFFER_BIT}X&&(nt|=z.DEPTH_BUFFER_BIT),et&&(nt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),ft.dispose(),q.dispose(),J.dispose(),j.dispose(),Lt.dispose(),Dt.dispose(),H.dispose(),xt.dispose(),Rt.dispose(),$.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Be),dt.removeEventListener("sessionend",As),fi.stop()};function gt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const R=rt.autoReset,X=ot.enabled,et=ot.autoUpdate,nt=ot.needsUpdate,Y=ot.type;O(),rt.autoReset=R,ot.enabled=X,ot.autoUpdate=et,ot.needsUpdate=nt,ot.type=Y}function mt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function at(R){const X=R.target;X.removeEventListener("dispose",at),Ct(X)}function Ct(R){Ht(R),j.remove(R)}function Ht(R){const X=j.get(R).programs;X!==void 0&&(X.forEach(function(et){$.releaseProgram(et)}),R.isShaderMaterial&&$.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,et,nt,Y,vt){X===null&&(X=St);const Tt=Y.isMesh&&Y.matrixWorld.determinant()<0,Ut=rf(R,X,et,nt,Y);Q.setMaterial(nt,Tt);let Pt=et.index,Gt=1;if(nt.wireframe===!0){if(Pt=y.getWireframeAttribute(et),Pt===void 0)return;Gt=2}const Xt=et.drawRange,Ot=et.attributes.position;let ee=Xt.start*Gt,fe=(Xt.start+Xt.count)*Gt;vt!==null&&(ee=Math.max(ee,vt.start*Gt),fe=Math.min(fe,(vt.start+vt.count)*Gt)),Pt!==null?(ee=Math.max(ee,0),fe=Math.min(fe,Pt.count)):Ot!=null&&(ee=Math.max(ee,0),fe=Math.min(fe,Ot.count));const Ee=fe-ee;if(Ee<0||Ee===1/0)return;xt.setup(Y,nt,Ut,et,Pt);let ge,de=pt;if(Pt!==null&&(ge=C.get(Pt),de=At,de.setIndex(ge)),Y.isMesh)nt.wireframe===!0?(Q.setLineWidth(nt.wireframeLinewidth*le()),de.setMode(z.LINES)):de.setMode(z.TRIANGLES);else if(Y.isLine){let kt=nt.linewidth;kt===void 0&&(kt=1),Q.setLineWidth(kt*le()),Y.isLineSegments?de.setMode(z.LINES):Y.isLineLoop?de.setMode(z.LINE_LOOP):de.setMode(z.LINE_STRIP)}else Y.isPoints?de.setMode(z.POINTS):Y.isSprite&&de.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)$s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))de.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const kt=Y._multiDrawStarts,xe=Y._multiDrawCounts,se=Y._multiDrawCount,Qe=Pt?C.get(Pt).bytesPerElement:1,Wi=j.get(nt).currentProgram.getUniforms();for(let tn=0;tn<se;tn++)Wi.setValue(z,"_gl_DrawID",tn),de.render(kt[tn]/Qe,xe[tn])}else if(Y.isInstancedMesh)de.renderInstances(ee,Ee,Y.count);else if(et.isInstancedBufferGeometry){const kt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,xe=Math.min(et.instanceCount,kt);de.renderInstances(ee,Ee,xe)}else de.render(ee,Ee)};function he(R,X,et){R.transparent===!0&&R.side===We&&R.forceSinglePass===!1?(R.side=qe,R.needsUpdate=!0,hr(R,X,et),R.side=oi,R.needsUpdate=!0,hr(R,X,et),R.side=We):hr(R,X,et)}this.compile=function(R,X,et=null){et===null&&(et=R),p=J.get(et),p.init(X),w.push(p),et.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),R!==et&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const nt=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const vt=Y.material;if(vt)if(Array.isArray(vt))for(let Tt=0;Tt<vt.length;Tt++){const Ut=vt[Tt];he(Ut,et,Y),nt.add(Ut)}else he(vt,et,Y),nt.add(vt)}),p=w.pop(),nt},this.compileAsync=function(R,X,et=null){const nt=this.compile(R,X,et);return new Promise(Y=>{function vt(){if(nt.forEach(function(Tt){j.get(Tt).currentProgram.isReady()&&nt.delete(Tt)}),nt.size===0){Y(R);return}setTimeout(vt,10)}zt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let $t=null;function Ye(R){$t&&$t(R)}function Be(){fi.stop()}function As(){fi.start()}const fi=new Dh;fi.setAnimationLoop(Ye),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(R){$t=R,dt.setAnimationLoop(R),R===null?fi.stop():fi.start()},dt.addEventListener("sessionstart",Be),dt.addEventListener("sessionend",As),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(X),X=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,X,B),p=J.get(R,w.length),p.init(X),w.push(p),ht.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Qt.setFromProjectionMatrix(ht,Cn,X.reversedDepth),it=this.localClippingEnabled,Jt=K.init(this.clippingPlanes,it),m=q.get(R,S.length),m.init(),S.push(m),dt.enabled===!0&&dt.isPresenting===!0){const vt=b.xr.getDepthSensingMesh();vt!==null&&ha(vt,X,-1/0,b.sortObjects)}ha(R,X,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(V,Z),Bt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Bt&&ft.addToRenderList(m,R),this.info.render.frame++,Jt===!0&&K.beginShadows();const et=p.state.shadowsArray;ot.render(et,R,X),Jt===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();const nt=m.opaque,Y=m.transmissive;if(p.setupLights(),X.isArrayCamera){const vt=X.cameras;if(Y.length>0)for(let Tt=0,Ut=vt.length;Tt<Ut;Tt++){const Pt=vt[Tt];Tl(nt,Y,R,Pt)}Bt&&ft.render(R);for(let Tt=0,Ut=vt.length;Tt<Ut;Tt++){const Pt=vt[Tt];wl(m,R,Pt,Pt.viewport)}}else Y.length>0&&Tl(nt,Y,R,X),Bt&&ft.render(R),wl(m,R,X);B!==null&&N===0&&(ct.updateMultisampleRenderTarget(B),ct.updateRenderTargetMipmap(B)),R.isScene===!0&&R.onAfterRender(b,R,X),xt.resetDefaultState(),A=-1,T=null,w.pop(),w.length>0?(p=w[w.length-1],Jt===!0&&K.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ha(R,X,et,nt){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)et=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Qt.intersectsSprite(R)){nt&&bt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ht);const Tt=H.update(R),Ut=R.material;Ut.visible&&m.push(R,Tt,Ut,et,bt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Qt.intersectsObject(R))){const Tt=H.update(R),Ut=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),bt.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),bt.copy(Tt.boundingSphere.center)),bt.applyMatrix4(R.matrixWorld).applyMatrix4(ht)),Array.isArray(Ut)){const Pt=Tt.groups;for(let Gt=0,Xt=Pt.length;Gt<Xt;Gt++){const Ot=Pt[Gt],ee=Ut[Ot.materialIndex];ee&&ee.visible&&m.push(R,Tt,ee,et,bt.z,Ot)}}else Ut.visible&&m.push(R,Tt,Ut,et,bt.z,null)}}const vt=R.children;for(let Tt=0,Ut=vt.length;Tt<Ut;Tt++)ha(vt[Tt],X,et,nt)}function wl(R,X,et,nt){const Y=R.opaque,vt=R.transmissive,Tt=R.transparent;p.setupLightsView(et),Jt===!0&&K.setGlobalState(b.clippingPlanes,et),nt&&Q.viewport(_.copy(nt)),Y.length>0&&cr(Y,X,et),vt.length>0&&cr(vt,X,et),Tt.length>0&&cr(Tt,X,et),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Tl(R,X,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new zi(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?ir:Ln,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const vt=p.state.transmissionRenderTarget[nt.id],Tt=nt.viewport||_;vt.setSize(Tt.z*b.transmissionResolutionScale,Tt.w*b.transmissionResolutionScale);const Ut=b.getRenderTarget(),Pt=b.getActiveCubeFace(),Gt=b.getActiveMipmapLevel();b.setRenderTarget(vt),b.getClearColor(E),P=b.getClearAlpha(),P<1&&b.setClearColor(16777215,.5),b.clear(),Bt&&ft.render(et);const Xt=b.toneMapping;b.toneMapping=ai;const Ot=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),Jt===!0&&K.setGlobalState(b.clippingPlanes,nt),cr(R,et,nt),ct.updateMultisampleRenderTarget(vt),ct.updateRenderTargetMipmap(vt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let fe=0,Ee=X.length;fe<Ee;fe++){const ge=X[fe],de=ge.object,kt=ge.geometry,xe=ge.material,se=ge.group;if(xe.side===We&&de.layers.test(nt.layers)){const Qe=xe.side;xe.side=qe,xe.needsUpdate=!0,Al(de,et,nt,kt,xe,se),xe.side=Qe,xe.needsUpdate=!0,ee=!0}}ee===!0&&(ct.updateMultisampleRenderTarget(vt),ct.updateRenderTargetMipmap(vt))}b.setRenderTarget(Ut,Pt,Gt),b.setClearColor(E,P),Ot!==void 0&&(nt.viewport=Ot),b.toneMapping=Xt}function cr(R,X,et){const nt=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,vt=R.length;Y<vt;Y++){const Tt=R[Y],Ut=Tt.object,Pt=Tt.geometry,Gt=Tt.group;let Xt=Tt.material;Xt.allowOverride===!0&&nt!==null&&(Xt=nt),Ut.layers.test(et.layers)&&Al(Ut,X,et,Pt,Xt,Gt)}}function Al(R,X,et,nt,Y,vt){R.onBeforeRender(b,X,et,nt,Y,vt),R.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(b,X,et,nt,R,vt),Y.transparent===!0&&Y.side===We&&Y.forceSinglePass===!1?(Y.side=qe,Y.needsUpdate=!0,b.renderBufferDirect(et,X,nt,Y,R,vt),Y.side=oi,Y.needsUpdate=!0,b.renderBufferDirect(et,X,nt,Y,R,vt),Y.side=We):b.renderBufferDirect(et,X,nt,Y,R,vt),R.onAfterRender(b,X,et,nt,Y,vt)}function hr(R,X,et){X.isScene!==!0&&(X=St);const nt=j.get(R),Y=p.state.lights,vt=p.state.shadowsArray,Tt=Y.state.version,Ut=$.getParameters(R,Y.state,vt,X,et),Pt=$.getProgramCacheKey(Ut);let Gt=nt.programs;nt.environment=R.isMeshStandardMaterial?X.environment:null,nt.fog=X.fog,nt.envMap=(R.isMeshStandardMaterial?Dt:Lt).get(R.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",at),Gt=new Map,nt.programs=Gt);let Xt=Gt.get(Pt);if(Xt!==void 0){if(nt.currentProgram===Xt&&nt.lightsStateVersion===Tt)return Cl(R,Ut),Xt}else Ut.uniforms=$.getUniforms(R),R.onBeforeCompile(Ut,b),Xt=$.acquireProgram(Ut,Pt),Gt.set(Pt,Xt),nt.uniforms=Ut.uniforms;const Ot=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ot.clippingPlanes=K.uniform),Cl(R,Ut),nt.needsLights=of(R),nt.lightsStateVersion=Tt,nt.needsLights&&(Ot.ambientLightColor.value=Y.state.ambient,Ot.lightProbe.value=Y.state.probe,Ot.directionalLights.value=Y.state.directional,Ot.directionalLightShadows.value=Y.state.directionalShadow,Ot.spotLights.value=Y.state.spot,Ot.spotLightShadows.value=Y.state.spotShadow,Ot.rectAreaLights.value=Y.state.rectArea,Ot.ltc_1.value=Y.state.rectAreaLTC1,Ot.ltc_2.value=Y.state.rectAreaLTC2,Ot.pointLights.value=Y.state.point,Ot.pointLightShadows.value=Y.state.pointShadow,Ot.hemisphereLights.value=Y.state.hemi,Ot.directionalShadowMap.value=Y.state.directionalShadowMap,Ot.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ot.spotShadowMap.value=Y.state.spotShadowMap,Ot.spotLightMatrix.value=Y.state.spotLightMatrix,Ot.spotLightMap.value=Y.state.spotLightMap,Ot.pointShadowMap.value=Y.state.pointShadowMap,Ot.pointShadowMatrix.value=Y.state.pointShadowMatrix),nt.currentProgram=Xt,nt.uniformsList=null,Xt}function Rl(R){if(R.uniformsList===null){const X=R.currentProgram.getUniforms();R.uniformsList=Wr.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Cl(R,X){const et=j.get(R);et.outputColorSpace=X.outputColorSpace,et.batching=X.batching,et.batchingColor=X.batchingColor,et.instancing=X.instancing,et.instancingColor=X.instancingColor,et.instancingMorph=X.instancingMorph,et.skinning=X.skinning,et.morphTargets=X.morphTargets,et.morphNormals=X.morphNormals,et.morphColors=X.morphColors,et.morphTargetsCount=X.morphTargetsCount,et.numClippingPlanes=X.numClippingPlanes,et.numIntersection=X.numClipIntersection,et.vertexAlphas=X.vertexAlphas,et.vertexTangents=X.vertexTangents,et.toneMapping=X.toneMapping}function rf(R,X,et,nt,Y){X.isScene!==!0&&(X=St),ct.resetTextureUnits();const vt=X.fog,Tt=nt.isMeshStandardMaterial?X.environment:null,Ut=B===null?b.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:xs,Pt=(nt.isMeshStandardMaterial?Dt:Lt).get(nt.envMap||Tt),Gt=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Xt=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ot=!!et.morphAttributes.position,ee=!!et.morphAttributes.normal,fe=!!et.morphAttributes.color;let Ee=ai;nt.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ee=b.toneMapping);const ge=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,de=ge!==void 0?ge.length:0,kt=j.get(nt),xe=p.state.lights;if(Jt===!0&&(it===!0||R!==T)){const ke=R===T&&nt.id===A;K.setState(nt,R,ke)}let se=!1;nt.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==xe.state.version||kt.outputColorSpace!==Ut||Y.isBatchedMesh&&kt.batching===!1||!Y.isBatchedMesh&&kt.batching===!0||Y.isBatchedMesh&&kt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&kt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&kt.instancing===!1||!Y.isInstancedMesh&&kt.instancing===!0||Y.isSkinnedMesh&&kt.skinning===!1||!Y.isSkinnedMesh&&kt.skinning===!0||Y.isInstancedMesh&&kt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&kt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&kt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&kt.instancingMorph===!1&&Y.morphTexture!==null||kt.envMap!==Pt||nt.fog===!0&&kt.fog!==vt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==K.numPlanes||kt.numIntersection!==K.numIntersection)||kt.vertexAlphas!==Gt||kt.vertexTangents!==Xt||kt.morphTargets!==Ot||kt.morphNormals!==ee||kt.morphColors!==fe||kt.toneMapping!==Ee||kt.morphTargetsCount!==de)&&(se=!0):(se=!0,kt.__version=nt.version);let Qe=kt.currentProgram;se===!0&&(Qe=hr(nt,X,Y));let Wi=!1,tn=!1,Rs=!1;const ve=Qe.getUniforms(),hn=kt.uniforms;if(Q.useProgram(Qe.program)&&(Wi=!0,tn=!0,Rs=!0),nt.id!==A&&(A=nt.id,tn=!0),Wi||T!==R){Q.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ve.setValue(z,"projectionMatrix",R.projectionMatrix),ve.setValue(z,"viewMatrix",R.matrixWorldInverse);const $e=ve.map.cameraPosition;$e!==void 0&&$e.setValue(z,ut.setFromMatrixPosition(R.matrixWorld)),F.logarithmicDepthBuffer&&ve.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&ve.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),T!==R&&(T=R,tn=!0,Rs=!0)}if(Y.isSkinnedMesh){ve.setOptional(z,Y,"bindMatrix"),ve.setOptional(z,Y,"bindMatrixInverse");const ke=Y.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),ve.setValue(z,"boneTexture",ke.boneTexture,ct))}Y.isBatchedMesh&&(ve.setOptional(z,Y,"batchingTexture"),ve.setValue(z,"batchingTexture",Y._matricesTexture,ct),ve.setOptional(z,Y,"batchingIdTexture"),ve.setValue(z,"batchingIdTexture",Y._indirectTexture,ct),ve.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ve.setValue(z,"batchingColorTexture",Y._colorsTexture,ct));const fn=et.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&st.update(Y,et,Qe),(tn||kt.receiveShadow!==Y.receiveShadow)&&(kt.receiveShadow=Y.receiveShadow,ve.setValue(z,"receiveShadow",Y.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(hn.envMap.value=Pt,hn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&X.environment!==null&&(hn.envMapIntensity.value=X.environmentIntensity),tn&&(ve.setValue(z,"toneMappingExposure",b.toneMappingExposure),kt.needsLights&&af(hn,Rs),vt&&nt.fog===!0&&tt.refreshFogUniforms(hn,vt),tt.refreshMaterialUniforms(hn,nt,k,G,p.state.transmissionRenderTarget[R.id]),Wr.upload(z,Rl(kt),hn,ct)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Wr.upload(z,Rl(kt),hn,ct),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&ve.setValue(z,"center",Y.center),ve.setValue(z,"modelViewMatrix",Y.modelViewMatrix),ve.setValue(z,"normalMatrix",Y.normalMatrix),ve.setValue(z,"modelMatrix",Y.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const ke=nt.uniformsGroups;for(let $e=0,fa=ke.length;$e<fa;$e++){const ui=ke[$e];Rt.update(ui,Qe),Rt.bind(ui,Qe)}}return Qe}function af(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function of(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,X,et){const nt=j.get(R);nt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),j.get(R.texture).__webglTexture=X,j.get(R.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:et,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){const et=j.get(R);et.__webglFramebuffer=X,et.__useDefaultFramebuffer=X===void 0};const lf=z.createFramebuffer();this.setRenderTarget=function(R,X=0,et=0){B=R,I=X,N=et;let nt=!0,Y=null,vt=!1,Tt=!1;if(R){const Pt=j.get(R);if(Pt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(z.FRAMEBUFFER,null),nt=!1;else if(Pt.__webglFramebuffer===void 0)ct.setupRenderTarget(R);else if(Pt.__hasExternalTextures)ct.rebindTextures(R,j.get(R.texture).__webglTexture,j.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ot=R.depthTexture;if(Pt.__boundDepthTexture!==Ot){if(Ot!==null&&j.has(Ot)&&(R.width!==Ot.image.width||R.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(R)}}const Gt=R.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Tt=!0);const Xt=j.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[X])?Y=Xt[X][et]:Y=Xt[X],vt=!0):R.samples>0&&ct.useMultisampledRTT(R)===!1?Y=j.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?Y=Xt[et]:Y=Xt,_.copy(R.viewport),v.copy(R.scissor),x=R.scissorTest}else _.copy(_t).multiplyScalar(k).floor(),v.copy(It).multiplyScalar(k).floor(),x=Wt;if(et!==0&&(Y=lf),Q.bindFramebuffer(z.FRAMEBUFFER,Y)&&nt&&Q.drawBuffers(R,Y),Q.viewport(_),Q.scissor(v),Q.setScissorTest(x),vt){const Pt=j.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt.__webglTexture,et)}else if(Tt){const Pt=X;for(let Gt=0;Gt<R.textures.length;Gt++){const Xt=j.get(R.textures[Gt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Gt,Xt.__webglTexture,et,Pt)}}else if(R!==null&&et!==0){const Pt=j.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pt.__webglTexture,et)}A=-1},this.readRenderTargetPixels=function(R,X,et,nt,Y,vt,Tt,Ut=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=j.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(Pt=Pt[Tt]),Pt){Q.bindFramebuffer(z.FRAMEBUFFER,Pt);try{const Gt=R.textures[Ut],Xt=Gt.format,Ot=Gt.type;if(!F.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-nt&&et>=0&&et<=R.height-Y&&(R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ut),z.readPixels(X,et,nt,Y,lt.convert(Xt),lt.convert(Ot),vt))}finally{const Gt=B!==null?j.get(B).__webglFramebuffer:null;Q.bindFramebuffer(z.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,X,et,nt,Y,vt,Tt,Ut=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=j.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(Pt=Pt[Tt]),Pt)if(X>=0&&X<=R.width-nt&&et>=0&&et<=R.height-Y){Q.bindFramebuffer(z.FRAMEBUFFER,Pt);const Gt=R.textures[Ut],Xt=Gt.format,Ot=Gt.type;if(!F.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ee),z.bufferData(z.PIXEL_PACK_BUFFER,vt.byteLength,z.STREAM_READ),R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ut),z.readPixels(X,et,nt,Y,lt.convert(Xt),lt.convert(Ot),0);const fe=B!==null?j.get(B).__webglFramebuffer:null;Q.bindFramebuffer(z.FRAMEBUFFER,fe);const Ee=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await pu(z,Ee,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ee),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,vt),z.deleteBuffer(ee),z.deleteSync(Ee),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,et=0){const nt=Math.pow(2,-et),Y=Math.floor(R.image.width*nt),vt=Math.floor(R.image.height*nt),Tt=X!==null?X.x:0,Ut=X!==null?X.y:0;ct.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,et,0,0,Tt,Ut,Y,vt),Q.unbindTexture()};const cf=z.createFramebuffer(),hf=z.createFramebuffer();this.copyTextureToTexture=function(R,X,et=null,nt=null,Y=0,vt=null){vt===null&&(Y!==0?($s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=Y,Y=0):vt=0);let Tt,Ut,Pt,Gt,Xt,Ot,ee,fe,Ee;const ge=R.isCompressedTexture?R.mipmaps[vt]:R.image;if(et!==null)Tt=et.max.x-et.min.x,Ut=et.max.y-et.min.y,Pt=et.isBox3?et.max.z-et.min.z:1,Gt=et.min.x,Xt=et.min.y,Ot=et.isBox3?et.min.z:0;else{const fn=Math.pow(2,-Y);Tt=Math.floor(ge.width*fn),Ut=Math.floor(ge.height*fn),R.isDataArrayTexture?Pt=ge.depth:R.isData3DTexture?Pt=Math.floor(ge.depth*fn):Pt=1,Gt=0,Xt=0,Ot=0}nt!==null?(ee=nt.x,fe=nt.y,Ee=nt.z):(ee=0,fe=0,Ee=0);const de=lt.convert(X.format),kt=lt.convert(X.type);let xe;X.isData3DTexture?(ct.setTexture3D(X,0),xe=z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ct.setTexture2DArray(X,0),xe=z.TEXTURE_2D_ARRAY):(ct.setTexture2D(X,0),xe=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment);const se=z.getParameter(z.UNPACK_ROW_LENGTH),Qe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Wi=z.getParameter(z.UNPACK_SKIP_PIXELS),tn=z.getParameter(z.UNPACK_SKIP_ROWS),Rs=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ge.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ge.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Gt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Xt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ot);const ve=R.isDataArrayTexture||R.isData3DTexture,hn=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){const fn=j.get(R),ke=j.get(X),$e=j.get(fn.__renderTarget),fa=j.get(ke.__renderTarget);Q.bindFramebuffer(z.READ_FRAMEBUFFER,$e.__webglFramebuffer),Q.bindFramebuffer(z.DRAW_FRAMEBUFFER,fa.__webglFramebuffer);for(let ui=0;ui<Pt;ui++)ve&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,j.get(R).__webglTexture,Y,Ot+ui),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,j.get(X).__webglTexture,vt,Ee+ui)),z.blitFramebuffer(Gt,Xt,Tt,Ut,ee,fe,Tt,Ut,z.DEPTH_BUFFER_BIT,z.NEAREST);Q.bindFramebuffer(z.READ_FRAMEBUFFER,null),Q.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||j.has(R)){const fn=j.get(R),ke=j.get(X);Q.bindFramebuffer(z.READ_FRAMEBUFFER,cf),Q.bindFramebuffer(z.DRAW_FRAMEBUFFER,hf);for(let $e=0;$e<Pt;$e++)ve?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fn.__webglTexture,Y,Ot+$e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fn.__webglTexture,Y),hn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.__webglTexture,vt,Ee+$e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ke.__webglTexture,vt),Y!==0?z.blitFramebuffer(Gt,Xt,Tt,Ut,ee,fe,Tt,Ut,z.COLOR_BUFFER_BIT,z.NEAREST):hn?z.copyTexSubImage3D(xe,vt,ee,fe,Ee+$e,Gt,Xt,Tt,Ut):z.copyTexSubImage2D(xe,vt,ee,fe,Gt,Xt,Tt,Ut);Q.bindFramebuffer(z.READ_FRAMEBUFFER,null),Q.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else hn?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(xe,vt,ee,fe,Ee,Tt,Ut,Pt,de,kt,ge.data):X.isCompressedArrayTexture?z.compressedTexSubImage3D(xe,vt,ee,fe,Ee,Tt,Ut,Pt,de,ge.data):z.texSubImage3D(xe,vt,ee,fe,Ee,Tt,Ut,Pt,de,kt,ge):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,vt,ee,fe,Tt,Ut,de,kt,ge.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,vt,ee,fe,ge.width,ge.height,de,ge.data):z.texSubImage2D(z.TEXTURE_2D,vt,ee,fe,Tt,Ut,de,kt,ge);z.pixelStorei(z.UNPACK_ROW_LENGTH,se),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Qe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Wi),z.pixelStorei(z.UNPACK_SKIP_ROWS,tn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Rs),vt===0&&X.generateMipmaps&&z.generateMipmap(xe),Q.unbindTexture()},this.initRenderTarget=function(R){j.get(R).__webglFramebuffer===void 0&&ct.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ct.setTextureCube(R,0):R.isData3DTexture?ct.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ct.setTexture2DArray(R,0):ct.setTexture2D(R,0),Q.unbindTexture()},this.resetState=function(){I=0,N=0,B=null,Q.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const Fc=(i,t)=>i*4096+t;function Os(i,t,e,n,s,r){const a=s-e,o=r-n,l=a*a+o*o||1e-9,c=Math.max(0,Math.min(1,((i-e)*a+(t-n)*o)/l)),h=e+a*c,u=n+o*c;return{t:c,x:h,z:u,d:Math.hypot(i-h,t-u)}}class zr{constructor(t){this.s=t,this.m=new Map}add(t,e,n,s,r){const a=this.s;for(let o=Math.floor(t/a);o<=Math.floor(n/a);o++)for(let l=Math.floor(e/a);l<=Math.floor(s/a);l++){const c=Fc(o+2048,l+2048),h=this.m.get(c);h?h.push(r):this.m.set(c,[r])}}at(t,e){return this.m.get(Fc(Math.floor(t/this.s)+2048,Math.floor(e/this.s)+2048))||[]}}const r_={motorway:.75,trunk:.8,motorway_link:1,trunk_link:1,secondary:1,tertiary:1.05,pedestrian:1.1,residential:1.25,unclassified:1.2,service:2.2,track:4};class a_{constructor(t,e,n){Object.assign(this,t),this.hm=e,this.treeData=n,this.w=this.nx*this.cell,this.h=this.nz*this.cell,this.x1=this.x0+this.w,this.z1=this.z0+this.h,this.ramps=[],this.segs=new zr(32),this.walls=new zr(24),this.trunks=new zr(12),this.props=new zr(12),this.adj=this.nodes.map(()=>[]),this.ways.forEach((s,r)=>{for(let a=0;a+1<s.n.length;a++){const[o,l]=this.nodes[s.n[a]],[c,h]=this.nodes[s.n[a+1]],u=s.w/2+3,f=Math.hypot(c-o,h-l),d={ax:o,az:l,bx:c,bz:h,w:s.w,way:r,ha:s.h?.[a],hb:s.h?.[a+1],c:s.c};this.segs.add(Math.min(o,c)-u,Math.min(l,h)-u,Math.max(o,c)+u,Math.max(l,h)+u,d);const g=f*(r_[s.c]||1.5);this.adj[s.n[a]].push({to:s.n[a+1],cost:g,way:r,len:f}),this.adj[s.n[a+1]].push({to:s.n[a],cost:s.o&&s.h?g*6:g,way:r,len:f})}}),this.buildings.forEach((s,r)=>{let a=1e9,o=1e9,l=-1e9,c=-1e9,h=1e9,u=-1e9;for(const[f,d]of s.p){a=Math.min(a,f),o=Math.min(o,d),l=Math.max(l,f),c=Math.max(c,d);const g=this.terrain(f,d);h=Math.min(h,g),u=Math.max(u,g)}if(s.id=r,s.lo=h,s.hi=u,s.cx=(a+l)/2,s.cz=(o+c)/2,s.box=[a,o,l,c],s.floor=u,s.k==="brick"||s.lm){let f=1e9;const d=s.p.map(([g,M])=>{let m=1e9;for(const p of this.segs.at(g,M))p.ha===void 0&&p.c!=="service"&&(m=Math.min(m,Os(g,M,p.ax,p.az,p.bx,p.bz).d));return f=Math.min(f,m),m});if(f<40){const g=s.p.filter((M,m)=>d[m]<f+3).map(([M,m])=>this.terrain(M,m));s.floor=g.reduce((M,m)=>M+m,0)/g.length+.15}}s.k!=="canopy"&&this.walls.add(a-3,o-3,l+3,c+3,s)}),this.trees=[];for(let s=0;s<n.length;s+=4){const r={x:this.x0+n[s]/10,z:this.z0+n[s+1]/10,k:n[s+2],s:n[s+3]/200};this.trees.push(r),this.trunks.add(r.x-2,r.z-2,r.x+2,r.z+2,r)}this.markMain()}terrain(t,e){const n=Math.max(0,Math.min(this.nx-1e-4,(t-this.x0)/this.cell)),s=Math.max(0,Math.min(this.nz-1e-4,(e-this.z0)/this.cell)),r=n|0,a=s|0,o=n-r,l=s-a,c=this.nx+1,h=a*c+r,u=this.hm,f=u[h],d=u[h+1],g=u[h+c],M=u[h+c+1];return(o+l<=1?f+(d-f)*o+(g-f)*l:M+(g-M)*(1-o)+(d-M)*(1-l))/100}surface(t,e,n=1e9,s={}){s.h=this.terrain(t,e),s.road=!1,s.way=-1,s.deck=!1,s.ramp=!1;let r=1e9;for(const a of this.segs.at(t,e)){const o=Os(t,e,a.ax,a.az,a.bx,a.bz);if(!(o.d>a.w/2+.6))if(a.ha!==void 0){const l=a.ha+(a.hb-a.ha)*o.t+.16;n>l-2.4&&l>s.h-.8&&(l>s.h&&(s.h=l),s.road=s.deck=!0,s.way=a.way,r=-1)}else s.deck||(s.road=!0,o.d<r&&(r=o.d,s.way=a.way))}s.road&&!s.deck&&(s.h+=.14);for(const a of this.ramps){const o=t-a.x,l=e-a.z;if(o*o+l*l>100)continue;const c=o*Math.sin(a.a)+l*Math.cos(a.a),h=o*Math.cos(a.a)-l*Math.sin(a.a);if(c>0&&c<a.len&&Math.abs(h)<a.w/2){const u=a.y+a.h*c/a.len;n>u-1.3&&u>s.h&&(s.h=u,s.ramp=s.road=!0)}}return s}collide(t,e,n){let s=null;for(const a of this.walls.at(t.x,t.z)){if(t.x<a.box[0]-e||t.x>a.box[2]+e||t.z<a.box[1]-e||t.z>a.box[3]+e||n>a.hi+(a.top||6))continue;const o=this.nearestWall(a,t.x,t.z);if(!o.inside&&o.d>=e)continue;let l=t.x-o.x,c=t.z-o.z;const h=Math.hypot(l,c)||1e-6;l/=h,c/=h,o.inside&&(l=-l,c=-c),t.x=o.x+l*e,t.z=o.z+c*e,s={nx:l,nz:c,kind:"wall"}}for(const a of this.segs.at(t.x,t.z)){if(a.ha===void 0||!this.ways[a.way].b)continue;const o=Os(t.x,t.z,a.ax,a.az,a.bx,a.bz),l=a.w/2-e*.9;if(o.t<=0||o.t>=1||o.d<l||o.d>a.w/2+1||Math.abs(n-(a.ha+(a.hb-a.ha)*o.t))>1.3)continue;const c=(o.x-t.x)/o.d,h=(o.z-t.z)/o.d,u=this.surface(t.x-c*3,t.z-h*3,n+.5,{});u.road&&Math.abs(u.h-n)<1.5||(t.x=o.x-c*l,t.z=o.z-h*l,s={nx:c,nz:h,kind:"rail"})}const r=(a,o,l)=>{const c=t.x-a.x,h=t.z-a.z,u=Math.hypot(c,h);if(u<e+o){const f=c/(u||1),d=h/(u||1);t.x=a.x+f*(e+o),t.z=a.z+d*(e+o),s={nx:f,nz:d,kind:l}}};if(n<this.terrain(t.x,t.z)+5)for(const a of this.trunks.at(t.x,t.z))a.gone||r(a,.38*a.s,"tree");for(const a of this.props.at(t.x,t.z))n<a.y+(a.h||3)&&r(a,a.r,"prop");return s}addProp(t,e,n,s=3){this.props.add(t-n-2,e-n-2,t+n+2,e+n+2,{x:t,z:e,r:n,h:s,y:this.terrain(t,e)})}nearestWall(t,e,n){let s={d:1e9},r=!1;const a=t.p;for(let o=0,l=a.length-1;o<a.length;l=o++){const[c,h]=a[l],[u,f]=a[o],d=Os(e,n,c,h,u,f);d.d<s.d&&(s=d),h>n!=f>n&&e<(u-c)*(n-h)/(f-h)+c&&(r=!r)}return s.inside=r,s}inBuilding(t,e,n=0){for(const s of this.walls.at(t,e)){const r=this.nearestWall(s,t,e);if(r.inside||r.d<n)return s}return null}markMain(){const t=new Int32Array(this.nodes.length).fill(-1);let e=-1,n=0;for(let s=0,r=0;s<t.length;s++){if(t[s]>=0)continue;const a=[s];t[s]=r;let o=0;for(;a.length;){const l=a.pop();o++;for(const c of this.adj[l])t[c.to]<0&&(t[c.to]=r,a.push(c.to))}o>n&&(n=o,e=r),r++}this.main=Array.from(t,s=>s===e)}nearestNode(t,e,n=null,s=!1){let r=-1,a=1e18;for(let o=0;o<this.nodes.length;o++){if(!this.main[o])continue;const l=this.nodes[o];let c=(l[0]-t)**2+(l[1]-e)**2;if(c<a&&s)a=c,r=o;else if(c<a){if(n!==null&&this.adj[o].every(h=>this.ways[h.way].h)){const h=this.ways[this.adj[o][0].way];Math.abs(h.h[h.n.indexOf(o)]-n)>3&&(c+=6400)}else n===null&&this.adj[o].every(h=>this.ways[h.way].h)&&(c+=2500);c<a&&(a=c,r=o)}}return r}route(t,e){const n=this.nodes,s=n[e],r=new Map([[t,0]]),a=new Map,o=[[0,t]],l=new Set,c=f=>Math.hypot(n[f][0]-s[0],n[f][1]-s[1])*.75;for(;o.length;){const f=o[0],d=o.pop();if(o.length){o[0]=d;for(let M=0;;){let m=2*M+1;if(m>=o.length||(m+1<o.length&&o[m+1][0]<o[m][0]&&m++,o[m][0]>=o[M][0]))break;[o[m],o[M]]=[o[M],o[m]],M=m}}const g=f[1];if(g===e)break;if(!l.has(g)){l.add(g);for(const M of this.adj[g]){const m=r.get(g)+M.cost;if(!(m>=(r.get(M.to)??1e18))){r.set(M.to,m),a.set(M.to,{u:g,way:M.way}),o.push([m+c(M.to),M.to]);for(let p=o.length-1;p>0;){const S=p-1>>1;if(o[S][0]<=o[p][0])break;[o[S],o[p]]=[o[p],o[S]],p=S}}}}}if(t!==e&&!a.has(e))return null;const h=[e];let u=e;for(;u!==t;)u=a.get(u).u,h.push(u);return h.reverse()}path(t,{closed:e=!1,step:n=4,smooth:s=3}={}){let r=t.map((a,o)=>{const l=t[o+1]??t[o-1];let c=null;for(const h of this.adj[a])if(h.to===l){const u=this.ways[h.way];u.h&&(c=u.h[u.n.indexOf(a)]+.16)}return{x:this.nodes[a][0],z:this.nodes[a][1],y:c??this.terrain(...this.nodes[a])+.14}}).filter((a,o,l)=>!o||Math.hypot(a.x-l[o-1].x,a.z-l[o-1].z)>.5);r=zc(r,n,e);for(let a=0;a<s;a++)r=r.map((o,l)=>{const c=r.length,h=e?r[(l+c-1)%c]:r[Math.max(0,l-1)],u=e?r[(l+1)%c]:r[Math.min(c-1,l+1)];return{x:(h.x+2*o.x+u.x)/4,y:o.y,z:(h.z+2*o.z+u.z)/4}});r=zc(r,n,e);for(const a of r)a.y=this.surface(a.x,a.z,a.y+1.6).h;return r}loop(t){const e=t.map(([s,r])=>this.nearestNode(s,r,null,!0));let n=[];e.forEach((s,r)=>{const a=this.route(s,e[(r+1)%e.length]);a&&(n=n.concat(a.slice(0,-1)))});for(let s=!0;s;){s=!1;const r=n.length;for(let a=0;a<r;a++)if(n[(a+r-1)%r]===n[(a+1)%r]){const o=new Set([a,(a+1)%r]);n=n.filter((l,c)=>!o.has(c)),s=!0;break}}return this.path(n,{closed:!0})}}function zc(i,t,e){const n=e?[...i,i[0]]:i,s=[0];for(let l=1;l<n.length;l++)s.push(s[l-1]+Math.hypot(n[l].x-n[l-1].x,n[l].z-n[l-1].z));const r=s[s.length-1],a=Math.max(2,Math.round(r/t)),o=[];for(let l=0,c=0;l<(e?a:a+1);l++){const h=Math.min(r,l*r/a);for(;c<n.length-2&&s[c+1]<h;)c++;const u=(h-s[c])/(s[c+1]-s[c]||1),f=n[c],d=n[c+1];o.push({x:f.x+(d.x-f.x)*u,y:f.y+(d.y-f.y)*u,z:f.z+(d.z-f.z)*u})}return o}function In(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Se;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Oc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let M=0;M<a[h].length;++M)d.push(a[h][M][f]);const g=Oc(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Oc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new be(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const M=h.getComponent(f,g);o.setComponent(f+u,g,M)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Or=new Ft,o_=new ce,l_=new hi,c_=new Je,h_=new W,f_=new W;function Vn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Js(i,t){Or.set(t);const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=Or.r,n[s*3+1]=Or.g,n[s*3+2]=Or.b;return i.setAttribute("color",new be(n,3)),i}class Yt{constructor(){this.parts=[],this.glow=[]}add(t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=1,h=c,u=c,f=!1){return t.index?t=t.toNonIndexed():t=t.clone(),t.deleteAttribute("uv"),t.applyMatrix4(o_.compose(h_.set(n,s,r),l_.setFromEuler(c_.set(a,o,l)),f_.set(c,h,u))),(f?this.glow:this.parts).push(Js(t,e)),this}box(t,e,n,s,r,a,o,l=0,c=!1){return this.add(new qn(s,r,a),o,t,e+r/2,n,0,l,0,1,1,1,c)}cyl(t,e,n,s,r,a,o,l=12,c=!1){return this.add(new me(r,s,a,l),o,t,e+a/2,n,0,0,0,1,1,1,c)}ball(t,e,n,s,r,a=!1,o=1){return this.add(new Ze(s,14,10),r,t,e,n,0,0,0,1,o,1,a)}gable(t,e,n,s,r,a,o,l=!1){const c=s/2,h=a/2,u=new Se,f=l?[[-c,0,-h],[c,0,-h],[c,0,h],[-c,0,h],[0,r,-h],[0,r,h]]:[[-c,0,h],[-c,0,-h],[c,0,-h],[c,0,h],[-c,r,0],[c,r,0]],d=[[0,4,1],[2,5,3],[0,3,5],[0,5,4],[1,4,5],[1,5,2],[0,1,2],[0,2,3]].flat().flatMap(g=>f[g]);return u.setAttribute("position",new oe(d,3)),u.computeVertexNormals(),this.add(u,o,t,e,n)}hip(t,e,n,s,r,a,o,l=.25){const c=new me(l*Math.SQRT1_2,Math.SQRT1_2,1,4,1);c.rotateY(Math.PI/4);const h=c.toNonIndexed();return h.computeVertexNormals(),this.add(h,o,t,e+r/2,n,0,0,0,s,r,a)}beam(t,e,n,s,r=!1,a=5){const o=new W(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=o.length(),c=new me(n,n,l,a).toNonIndexed();return c.deleteAttribute("uv"),c.applyQuaternion(new hi().setFromUnitVectors(new W(0,1,0),o.normalize())),c.translate((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),(r?this.glow:this.parts).push(Js(c,s)),this}mesh(t,e){const n=new _e;if(this.parts.length){const s=new ie(In(this.parts),t);s.castShadow=s.receiveShadow=!0,n.add(s)}return this.glow.length&&n.add(new ie(In(this.glow),e)),n}}function li(i,t,e){const n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}function Bi(i,t=!0){const e=new qu(i);return e.colorSpace=je,e.anisotropy=8,t&&(e.wrapS=e.wrapT=jr),e}function Oh(i,t,e,{bg:n="#22351f",fg:s="#ffe9b8",font:r="Georgia, serif",weight:a=700,vertical:o=!1,border:l=!0,glow:c=.55}={}){const u=Math.max(48,Math.round(512*e/t)),f=o?160:512,d=o?Math.round(160*e/t):u,g=li(f,d,m=>{if(m.fillStyle=n,m.fillRect(0,0,f,d),l&&(m.strokeStyle=s,m.lineWidth=5,m.strokeRect(7,7,f-14,d-14)),m.fillStyle=s,m.textAlign="center",m.textBaseline="middle",o){const p=d/(i.length+.6);m.font=`${a} ${Math.min(p*.95,f*.8)}px ${r}`,[...i].forEach((S,w)=>m.fillText(S,f/2,p*(w+.8)))}else{const p=i.split(`
`);let S=d/p.length*.72;m.font=`${a} ${S}px ${r}`;const w=Math.max(...p.map(b=>m.measureText(b).width));w>f*.9&&(S*=f*.9/w,m.font=`${a} ${S}px ${r}`),p.forEach((b,L)=>m.fillText(b,f/2,d/2+(L-(p.length-1)/2)*S*1.12))}}),M=Bi(g,!1);return new ie(new Yn(t,e),new an({map:M,emissive:16777215,emissiveMap:M,emissiveIntensity:c}))}const Ns=64,ci={snow:{value:0},time:{value:0}};function Bc(i,t=1){return i.onBeforeCompile=e=>{e.uniforms.uSnow=ci.snow,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying float vUp;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vUp = normalize(mat3(modelMatrix) * objectNormal).y;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vUp; uniform float uSnow;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86,.9,.98), uSnow * ${t.toFixed(2)} * smoothstep(.35,.75,vUp));`)},i}function u_(){const i=Vn(7),t=(l,c,h)=>{const u=li(l,c,()=>{}),f=li(l,c,d=>{d.fillStyle="#000",d.fillRect(0,0,l,c)});return h(u.getContext("2d"),f.getContext("2d")),{map:Bi(u),emissiveMap:Bi(f)}},e=(l,c,h,u,f,d,g,M=!0)=>{const m=l.createLinearGradient(h,u,h,u+d);if(m.addColorStop(0,"#8fb2c4"),m.addColorStop(.5,"#5b7686"),m.addColorStop(1,"#394a55"),l.fillStyle=m,l.fillRect(h,u,f,d),l.fillStyle="rgba(255,255,255,.18)",l.beginPath(),l.moveTo(h,u+d*.7),l.lineTo(h+f*.7,u),l.lineTo(h+f,u),l.lineTo(h,u+d),l.fill(),g&&(c.fillStyle=g,c.fillRect(h,u,f,d)),M){l.fillStyle="#fff",c.fillStyle="#000";for(const p of[l,c])p.fillRect(h+f/2-2,u,4,d),p.fillRect(h,u+d/2-2,f,4)}},n=()=>i()<.55?["#ffb650","#ffcf7d","#ff9f3d","#ffe0a0"][i()*4|0]:null,s=t(512,256,(l,c)=>{l.fillStyle="#e4e4e4",l.fillRect(0,0,512,256);for(let h=0;h<256;h+=11)l.fillStyle="rgba(0,0,0,.17)",l.fillRect(0,h,512,2),l.fillStyle="rgba(255,255,255,.35)",l.fillRect(0,h+2,512,2);[60,232,400].forEach((h,u)=>{l.fillStyle="#fff",l.fillRect(h-9,54,74,126),l.fillRect(h-14,176,84,9),l.fillStyle="rgba(0,0,0,.2)",l.fillRect(h-14,185,84,4),e(l,c,h,63,56,108,n())})}),r=t(512,512,(l,c)=>{l.fillStyle="#b9b0a8",l.fillRect(0,0,512,512);for(let h=0;h<512;h+=12)for(let u=-(h/12%2)*15;u<512;u+=30){const f=196+i()*50|0;l.fillStyle=`rgb(${f},${f-6},${f-10})`,l.fillRect(u,h,28,10)}l.fillStyle="#efe6d6",l.fillRect(0,0,512,20),l.fillStyle="rgba(0,0,0,.25)",l.fillRect(0,20,512,6),[44,172,300,428].forEach(h=>{l.fillStyle="#fbf3e2",l.beginPath(),l.arc(h+20,150,42,Math.PI,0),l.fill(),l.fillRect(h-22,148,84,240),l.fillRect(h-30,380,100,16);const u=n();e(l,c,h-10,150,60,226,u),l.fillStyle="#5b7686",l.beginPath(),l.arc(h+20,151,30,Math.PI,0),l.fill(),u&&(c.fillStyle=u,c.beginPath(),c.arc(h+20,151,30,Math.PI,0),c.fill())})}),a=t(1024,256,(l,c)=>{l.fillStyle="#d8d0c6",l.fillRect(0,0,1024,256);const h=["#b23a48","#2f6f5e","#d08c2f","#355c8a","#7a3b69"];for(let u=0;u<4;u++){const f=u*256;l.fillStyle=["#4a3428","#2f4038","#5b2f2a","#33415c"][u],l.fillRect(f+8,60,240,196),l.fillStyle="#f3ead8",l.fillRect(f+8,22,240,40),e(l,c,f+18,78,84,132,"#ffcf86",!1),e(l,c,f+154,78,84,132,"#ffc070",!1),e(l,c,f+110,88,36,150,"#ffb65a",!1);for(let d=0;d<14;d++){const g=f+22+d%7*11+(d>6?136:0);l.fillStyle=`hsl(${i()*360},55%,60%)`,l.fillRect(g,184-i()*16,8,26)}for(let d=0;d<12;d++)l.fillStyle=d%2?"#fff6e6":h[u],l.beginPath(),l.moveTo(f+14+d*19,52),l.lineTo(f+33+d*19,52),l.lineTo(f+33+d*19,86),l.arc(f+23.5+d*19,86,9.5,0,Math.PI),l.fill(),c.fillStyle="#000",c.fillRect(f+14+d*19,52,19,40)}}),o=t(512,256,(l,c)=>{l.fillStyle="#dedad2",l.fillRect(0,0,512,256);for(let h=0;h<900;h++)l.fillStyle=`rgba(${i()<.5?"0,0,0":"255,255,255"},.05)`,l.fillRect(i()*512,i()*256,4,4);l.fillStyle="#a89f92",l.fillRect(0,226,512,30),l.fillStyle="#c4bdb1",l.fillRect(0,0,512,26),[40,210,380].forEach(h=>{l.fillStyle="#fff",l.fillRect(h-6,74,104,102),e(l,c,h,80,92,90,n())})});return{siding:s,brick:r,shop:a,big:o}}const kc={siding:[8,3],brick:[8,4],shop:[16,4],big:[12,5]},d_=["#f2ead8","#c9d8dc","#e8c98d","#a9bfa1","#d99a7c","#f7f3ea","#8fa9b8","#c7b4d1","#e6d7a8","#b9735c","#9db58a","#eadfd0"],p_=["#b5563f","#a4503d","#c4694c","#e6d3b0","#d8b98d","#9c4a3c","#cfd3c2","#b86b52"],Hc=["#5d5650","#6b4a3c","#4a5258","#75604c","#584a44","#3f4a45"],m_=["#e8dcc4","#d9cbb4","#cfd6d4","#e2c9a8","#c9bba6"];function Bh(i){let t=null;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length],r=Math.hypot(s[0]-n[0],s[1]-n[1]);if(r<.5)continue;const a=(s[0]-n[0])/r,o=(s[1]-n[1])/r;let l=1e9,c=-1e9,h=1e9,u=-1e9;for(const[d,g]of i){const M=d*a+g*o,m=-d*o+g*a;l=Math.min(l,M),c=Math.max(c,M),h=Math.min(h,m),u=Math.max(u,m)}const f=(c-l)*(u-h);if(!t||f<t.A){const d=(l+c)/2,g=(h+u)/2;t={A:f,ux:a,uz:o,w:c-l,d:u-h,cx:d*a-g*o,cz:d*o+g*a}}}return t}const g_=i=>{let t=0;return i.forEach((e,n)=>{const s=i[(n+1)%i.length];t+=e[0]*s[1]-s[0]*e[1]}),Math.abs(t)/2};class Gc{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,n,s,r,a=[0,0],o=[0,0],l=[0,0]){this.p.push(...t,...e,...n);for(let c=0;c<3;c++)this.n.push(...s),this.c.push(r.r,r.g,r.b);this.u.push(...a,...o,...l)}quad(t,e,n,s,r,a,o=0,l=0,c=1,h=1){this.tri(t,e,n,r,a,[o,l],[c,l],[c,h]),this.tri(t,n,s,r,a,[o,l],[c,h],[o,h])}geo(){const t=new Se,e=(n,s,r)=>t.setAttribute(n,new oe(s,r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),e("uv",this.u,2),t}}async function __(i,t,e,n,s){const r={group:new _e,night:[],chunks:[]};i.add(r.group);const a=r.plain=Bc(new an({vertexColors:!0}));r.glow=new Ke({vertexColors:!0});const o=async F=>{s?.(F),await new Promise(Q=>setTimeout(Q))};await o("Rolling out the Sierra foothills");const l=await new gd().loadAsync(e);l.colorSpace=je,l.anisotropy=8,l.flipY=!1;const c=Vn(3),h=Bi(li(256,256,F=>{F.fillStyle="#808080",F.fillRect(0,0,256,256);for(let Q=0;Q<9e3;Q++){const rt=90+c()*90|0;F.fillStyle=`rgba(${rt},${rt},${rt},.55)`,F.fillRect(c()*256,c()*256,1+c()*2,1+c()*5)}}));h.colorSpace=kn;const u=new an({map:l});u.onBeforeCompile=F=>{F.uniforms.uSnow=ci.snow,F.uniforms.uDetail={value:h},F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position.xz;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform float uSnow; uniform sampler2D uDetail;`).replace("#include <map_fragment>",`#include <map_fragment>
        float dt = texture2D(uDetail, vW*.11).r*.6 + texture2D(uDetail, vW*.023).g*.6;
        diffuseColor.rgb *= .32 + dt*1.35;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.84,.89,.97)*(.75+dt*.4), uSnow*.88);`)};const f=t.nx+1;for(let F=0;F<t.nz;F+=Ns)for(let Q=0;Q<t.nx;Q+=Ns){const rt=new Se,j=Ns+1,ct=new Float32Array(j*j*3),Lt=new Float32Array(j*j*3),Dt=new Float32Array(j*j*2),C=[];for(let H=0;H<j;H++)for(let $=0;$<j;$++){const tt=Math.min(Q+$,t.nx),q=Math.min(F+H,t.nz),J=H*j+$,K=(pt,At)=>t.hm[Math.max(0,Math.min(t.nz,At))*f+Math.max(0,Math.min(t.nx,pt))]/100;ct[J*3]=t.x0+tt*t.cell,ct[J*3+1]=K(tt,q),ct[J*3+2]=t.z0+q*t.cell;const ot=K(tt-1,q)-K(tt+1,q),ft=K(tt,q-1)-K(tt,q+1),st=Math.hypot(ot,ft,16);Lt[J*3]=ot/st,Lt[J*3+1]=16/st,Lt[J*3+2]=ft/st,Dt[J*2]=tt/t.nx,Dt[J*2+1]=q/t.nz,$<Ns&&H<Ns&&C.push(J,J+j,J+1,J+1,J+j,J+j+1)}rt.setAttribute("position",new be(ct,3)),rt.setAttribute("normal",new be(Lt,3)),rt.setAttribute("uv",new be(Dt,2)),rt.setIndex(C);const y=new ie(rt,u);y.receiveShadow=!0,r.group.add(y)}{const F=t.far,Q=F.n+1,rt=[],j=[],ct=[],Lt=new Ft;for(let C=0;C<Q;C++)for(let y=0;y<Q;y++){const H=F.x0+y*F.cell,$=F.z0+C*F.cell,tt=H>t.x0+20&&H<t.x1-20&&$>t.z0+20&&$<t.z1-20;if(rt.push(H,n[C*Q+y]/50-(tt?60:1.5),$),Lt.set("#5d6f42").offsetHSL(Math.sin(H*.004)*.02,0,Math.sin($*.006+H*.003)*.04),j.push(Lt.r,Lt.g,Lt.b),y<F.n&&C<F.n){const q=C*Q+y;ct.push(q,q+Q,q+1,q+1,q+Q,q+Q+1)}}const Dt=new Se;Dt.setAttribute("position",new oe(rt,3)),Dt.setAttribute("color",new oe(j,3)),Dt.setIndex(ct),Dt.computeVertexNormals(),r.group.add(new ie(Dt,a))}const d=(F,Q)=>`${Math.floor((F-t.x0)/512)},${Math.floor((Q-t.z0)/512)}`,g=()=>{const F=new Map;return{m:F,get(Q,rt){const j=d(Q,rt);let ct=F.get(j);return ct||F.set(j,ct=new Gc),ct}}};await o("Paving Main Street");const M=g(),m=F=>new Ft(F),p=[0,1,0],S={pedestrian:m("#a4624c"),service:m("#66656a"),track:m("#a08258"),motorway:m("#77767a"),trunk:m("#747377"),motorway_link:m("#737276")},w=m("#5d5d63"),b=m("#b9b2a6"),L=m("#f0b429"),I=m("#e9e6dc"),N=m("#a9a59c"),B=(F,Q,rt,j,ct,Lt)=>{for(let Dt=0;Dt+1<F.length;Dt++){const C=F[Dt],y=F[Dt+1],H=M.get(C.x,C.z),$=(tt,q)=>{const J=tt.x+tt.nx*q,K=tt.z+tt.nz*q;return[J,(tt.deck?tt.y:Math.max(tt.y-.5,t.terrain(J,K))+.14)+j,K]};H.quad($(C,rt),$(C,Q),$(y,Q),$(y,rt),p,ct)}},A=new Uint8Array(t.nodes.length);t.adj.forEach((F,Q)=>{F.filter(rt=>t.ways[rt.way].c!=="service").length>2&&(A[Q]=1)});const T=["track","service","pedestrian","residential","unclassified","tertiary_link","secondary_link","motorway_link","trunk_link","tertiary","secondary","trunk","motorway"];r.lamps=[];for(const F of t.ways){const Q=F.n.map(J=>t.nodes[J]),rt=[];for(let J=0;J+1<Q.length;J++){const[K,ot]=Q[J],[ft,st]=Q[J+1],pt=Math.hypot(ft-K,st-ot),At=Math.max(1,Math.ceil(pt/4));for(let lt=J?1:0;lt<=At;lt++){const xt=lt/At,Rt=K+(ft-K)*xt,O=ot+(st-ot)*xt;rt.push({x:Rt,z:O,y:F.h?F.h[J]+(F.h[J+1]-F.h[J])*xt+.16:t.terrain(Rt,O),deck:!!F.h,j:lt===At?A[F.n[J+1]]:lt===0?A[F.n[J]]:0})}}let j=0;rt.forEach((J,K)=>{const ot=rt[Math.max(0,K-1)],ft=rt[Math.min(rt.length-1,K+1)],st=Math.hypot(ft.x-ot.x,ft.z-ot.z)||1;J.nx=(ft.z-ot.z)/st,J.nz=-(ft.x-ot.x)/st,K&&(j+=Math.hypot(J.x-ot.x,J.z-ot.z)),J.s=j});const ct=F.w/2,Lt=T.indexOf(F.c)*.007,Dt=/secondary$|tertiary$/.test(F.c),C=F.c==="motorway"||F.c==="trunk",y=rt[rt.length>>1],H=Math.hypot(y.x-40,y.z-20)<330;!F.h&&(Dt||H&&F.c==="residential")&&B(rt,-ct-1.9,ct+1.9,-.06,b);const $=F.c==="pedestrian"&&!H?S.service:S[F.c]||w;B(rt,-ct,ct,Lt,$);for(const J of[rt[0],rt[rt.length-1]]){const K=M.get(J.x,J.z),ot=ft=>{const st=J.x+Math.cos(ft)*ct,pt=J.z+Math.sin(ft)*ct;return[st,(J.deck?J.y:Math.max(J.y-.5,t.terrain(st,pt))+.14)+Lt-.003,pt]};for(let ft=0;ft<10;ft++)K.tri([J.x,J.y+(J.deck?0:.14)+Lt-.003,J.z],ot((ft+1)*.6283),ot(ft*.6283),p,$)}const tt=rt.filter(J=>J.j).map(J=>J.s),q=J=>tt.every(K=>Math.abs(K-J.s)>11);for(let J=0;J+1<rt.length;J++){const K=rt.slice(J,J+2);!q(K[0])||!q(K[1])||(Dt&&!F.o&&(B(K,.1,.26,.1,L),B(K,-.26,-.1,.1,L)),(Dt||C||F.c==="motorway_link")&&(B(K,ct-.5,ct-.34,.1,I),B(K,-ct+.34,-ct+.5,.1,C||F.c==="motorway_link"?L:I)),(C||Dt&&F.o)&&J%3===0&&B(K,-.09,.09,.1,I),F.c==="pedestrian"&&H&&J%2&&B(K,-ct+.4,ct-.4,.05,m("#8d4f3d")))}if(F.b){const J=M;F.h.length>2;for(let K=0;K+1<rt.length;K++)for(const ot of[-1,1]){const ft=rt[K],st=rt[K+1],pt=ct*ot,At=[ft.nx*ot,0,ft.nz*ot],lt=[ft.x+ft.nx*pt,ft.y,ft.z+ft.nz*pt],xt=[st.x+st.nx*pt,st.y,st.z+st.nz*pt],Rt=(gt,Mt,mt=0)=>[gt[0]-At[0]*mt,gt[1]+Mt,gt[2]-At[2]*mt],O=J.get(ft.x,ft.z),dt=ot>0?(gt,Mt,mt,at,Ct)=>O.quad(gt,Mt,mt,at,Ct,N):(gt,Mt,mt,at,Ct)=>O.quad(Mt,gt,at,mt,Ct,N);dt(Rt(lt,-1.1),Rt(xt,-1.1),Rt(xt,.85),Rt(lt,.85),At),dt(Rt(xt,-.1,.3),Rt(lt,-.1,.3),Rt(lt,.85,.3),Rt(xt,.85,.3),At.map(gt=>-gt)),dt(Rt(lt,.85),Rt(xt,.85),Rt(xt,.85,.3),Rt(lt,.85,.3),p)}for(let K=0;K+1<rt.length;K++){const ot=rt[K],ft=rt[K+1],st=(pt,At)=>[pt.x+pt.nx*At,pt.y-1.1,pt.z+pt.nz*At];M.get(ot.x,ot.z).quad(st(ot,-ct),st(ot,ct),st(ft,ct),st(ft,-ct),[0,-1,0],N)}}if(H&&(Dt||F.c==="pedestrian")&&!F.h)for(let J=9;J<j;J+=26){const K=rt.findIndex(lt=>lt.s>=J),ot=rt[K],ft=(J/26|0)%2?1:-1,st=(ct+(F.c==="pedestrian"?-.6:1.1))*ft,pt=ot.x+ot.nx*st,At=ot.z+ot.nz*st;!t.inBuilding(pt,At,.5)&&t.segs.at(pt,At).every(lt=>t.ways[lt.way]===F||Math.hypot((lt.ax+lt.bx)/2-pt,(lt.az+lt.bz)/2-At)>9)&&r.lamps.push([pt,At])}}const _=new an({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:We});_.onBeforeCompile=F=>{F.uniforms.uSnow=ci.snow,F.uniforms.uDetail={value:h},F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position.xz;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform float uSnow; uniform sampler2D uDetail;`).replace("#include <color_fragment>",`#include <color_fragment>
float dt = texture2D(uDetail, vW*.31).r*.5+texture2D(uDetail, vW*.037).r*.5; diffuseColor.rgb *= .62+dt*.76; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8,.85,.93), uSnow*.42*smoothstep(.40,.62,dt));`)};for(const F of M.m.values()){const Q=new ie(F.geo(),_);Q.receiveShadow=!0,r.group.add(Q)}await o("Raising 3,764 real buildings");const v=u_(),x={},E=g();r.facadeMats=[];for(const F in kc){x[F]=g();const Q=new an({vertexColors:!0,...v[F],emissive:16777215,emissiveIntensity:0});x[F].mat=Q,r.facadeMats.push(Q)}const P=m("#f6f0e4"),D=(F,Q,rt,j,ct,Lt=0)=>{const[Dt,C]=kc[j],y=x[j].get(F.cx,F.cz);for(let H=0;H<F.p.length;H++){const $=F.p[H],tt=F.p[(H+1)%F.p.length],q=tt[0]-$[0],J=tt[1]-$[1],K=Math.hypot(q,J);if(K<.05)continue;const ot=J/K,ft=-q/K,st=K<Dt/4?K/Dt*.15:Math.max(j==="shop"?.25:1/3,Math.round(K/Dt*(j==="shop"||j==="brick"?4:3))/(j==="shop"||j==="brick"?4:3)),pt=(H*3+F.id)%4/4*(j==="shop"||j==="brick"?1:0);y.quad([tt[0],Q,tt[1]],[$[0],Q,$[1]],[$[0],rt,$[1]],[tt[0],rt,tt[1]],[ot,0,ft],ct,pt,0,pt+st,(rt-Q)/C)}},G=(F,Q,rt)=>{const j=E.get(F.cx,F.cz),ct=F.p.map(Lt=>new Kt(Lt[0],Lt[1]));for(const[Lt,Dt,C]of Jr.triangulateShape(ct,[])){const y=[Lt,Dt,C].map($=>[F.p[$][0],Q,F.p[$][1]]),H=(y[1][0]-y[0][0])*(y[2][2]-y[0][2])-(y[1][2]-y[0][2])*(y[2][0]-y[0][0]);j.tri(y[0],H>0?y[2]:y[1],H>0?y[1]:y[2],p,rt)}},k=(F,Q,rt,j,ct)=>{const Lt=E.get(F.cx,F.cz),Dt=F.p.length;for(let C=0;C<Dt;C++){const y=F.p[C],H=F.p[(C+1)%Dt],$=H[0]-y[0],tt=H[1]-y[1],q=Math.hypot($,tt);if(q<.3)continue;const J=tt/q,K=-$/q,ot=[y[0]+J*j-$/q*j,y[1]+K*j-tt/q*j],ft=[H[0]+J*j+$/q*j,H[1]+K*j+tt/q*j];Lt.quad([ft[0],Q,ft[1]],[ot[0],Q,ot[1]],[ot[0],rt,ot[1]],[ft[0],rt,ft[1]],[J,0,K],ct),Lt.quad([ft[0],rt,ft[1]],[ot[0],rt,ot[1]],[y[0],rt,y[1]],[H[0],rt,H[1]],p,ct)}},V=Vn(1850),Z=F=>F[V()*F.length|0];for(const F of t.buildings){const Q=Math.min(F.lo,F.floor)-1;if((F.lo+F.hi)/2,F.top=6,F.lm)continue;const rt=m("#fff");if(F.k==="brick"){const j=F.l?Math.max(1,F.l):V()<.72?2:1,ct=F.floor+4+(j-1)*4;rt.set(Z(p_)).offsetHSL(0,0,(V()-.5)*.06),D(F,F.floor,F.floor+4,"shop",m("#fff").lerp(rt,.25)),Q<F.floor&&k(F,Q,F.floor+.02,.04,m("#8a8178")),j>1&&D(F,F.floor+4,ct,"brick",rt);const Lt=.7+V()*.8;k(F,ct,ct+Lt,.06,rt),k(F,ct+Lt-.3,ct+Lt,.35,Z([P,m("#6b3a30"),m("#3f5a4c"),m("#d9b36a")])),G(F,ct+.1,m(Z(Hc))),F.top=ct+Lt-F.floor}else if(F.k==="big"){const j=F.hi+(F.l>1?F.l*3.6:5.4);rt.set(Z(m_)),D(F,Q,j,"big",rt),k(F,j-.2,j+.7,.2,m(Z(["#8b4a3a","#4f6b5c","#7b6a55","#3f5870"]))),G(F,j+.05,m("#98948c")),F.top=j-F.hi}else if(F.k==="canopy"){E.get(F.cx,F.cz);const j=F.hi+4.6;k(F,j,j+.7,.1,m("#f3f3f3")),G(F,j+.7,m("#dadada")),G(F,j,m("#cccccc"))}else{const j=Bh(F.p),ct=g_(F.p),Lt=F.k==="shed",Dt=Lt?1:F.l||(ct>95&&V()<.35?2:1),C=F.hi+(Lt?2.3:Dt*3),y=m(Z(Hc));if(rt.set(Z(d_)),F.top=C-F.hi+2,Lt?k(F,Q,C,0,rt):(D(F,F.hi,C,"siding",rt),Q<F.hi&&k(F,Q,F.hi+.01,.03,m("#8f877c"))),ct/j.A>.62){const H=j.w>=j.d,$=H?j.ux:-j.uz,tt=H?j.uz:j.ux,q=(H?j.w:j.d)/2,J=(H?j.d:j.w)/2,K=Lt?.2:.55,ot=J*(.5+V()*.25),ft=E.get(F.cx,F.cz),st=(lt,xt,Rt)=>[j.cx+lt*$-xt*tt,Rt,j.cz+lt*tt+xt*$],pt=Math.hypot(J,ot),At=ot/J*K;for(const lt of[-1,1]){const xt=[-tt*lt*ot/pt,J/pt,$*lt*ot/pt],Rt=st(-q-K,lt*(J+K),C-At),O=st(q+K,lt*(J+K),C-At),dt=st(q+K,0,C+ot),gt=st(-q-K,0,C+ot),Mt=$t=>[$t[0],$t[1]-.22,$t[2]];lt>0?ft.quad(Rt,O,dt,gt,xt,y):ft.quad(O,Rt,gt,dt,xt,y);const mt=xt.map($t=>-$t),at=P;lt>0?ft.quad(Mt(O),Mt(Rt),Mt(gt),Mt(dt),mt,at):ft.quad(Mt(Rt),Mt(O),Mt(dt),Mt(gt),mt,at);const Ct=[-tt*lt,0,$*lt];lt>0?ft.quad(Mt(Rt),Mt(O),O,Rt,Ct,at):ft.quad(Mt(O),Mt(Rt),Rt,O,Ct,at);for(const $t of[-1,1]){const Ye=st($t*(q+K),lt*(J+K),C-At),Be=st($t*(q+K),0,C+ot),As=[$*$t,0,tt*$t];$t*lt<0?ft.quad(Mt(Ye),Mt(Be),Be,Ye,As,at):ft.quad(Mt(Be),Mt(Ye),Ye,Be,As,at)}const Ht=[st(lt*q,-J,C),st(lt*q,J,C),st(lt*q,0,C+ot)],he=[$*lt,0,tt*lt];lt>0?ft.tri(Ht[1],Ht[0],Ht[2],he,rt):ft.tri(Ht[0],Ht[1],Ht[2],he,rt)}if(!Lt&&V()<.45){const lt=st(q*(V()-.5),J*.4,0),xt=C+ot*.3,Rt=m("#9a5a48"),O=.4;for(const[dt,gt,Mt]of[[[-O,-O],[O,-O],[0,0,-1]],[[O,-O],[O,O],[1,0,0]],[[O,O],[-O,O],[0,0,1]],[[-O,O],[-O,-O],[-1,0,0]]])ft.quad([lt[0]+gt[0],xt,lt[2]+gt[1]],[lt[0]+dt[0],xt,lt[2]+dt[1]],[lt[0]+dt[0],C+ot+.8,lt[2]+dt[1]],[lt[0]+gt[0],C+ot+.8,lt[2]+gt[1]],Mt,Rt);ft.quad([lt[0]-O,C+ot+.8,lt[2]+O],[lt[0]+O,C+ot+.8,lt[2]+O],[lt[0]+O,C+ot+.8,lt[2]-O],[lt[0]-O,C+ot+.8,lt[2]-O],p,m("#444"))}}else k(F,C-.15,C+.35,.3,P),G(F,C+.3,y)}}for(const F in x)for(const Q of x[F].m.values()){const rt=new ie(Q.geo(),x[F].mat);rt.castShadow=rt.receiveShadow=!0,r.group.add(rt)}for(const F of E.m.values()){const Q=new ie(F.geo(),a);Q.castShadow=Q.receiveShadow=!0,r.group.add(Q)}await o("Planting pines, oaks and maples");const _t=[x_(),Xc("#5f7a35",5),v_(),Xc("#d9762b",9)],It=[Vc(13.5,2.6,4),Wc("#5f7a35"),Vc(11.5,2.2,.8),Wc("#d9762b")],Wt=new Map;for(const F of t.trees){const Q=d(F.x,F.z)+","+F.k;(Wt.get(Q)||Wt.set(Q,[]).get(Q)).push(F)}const Qt=[],Jt=Bc(new an({vertexColors:!0}),.8),it=new Ce,ht=new Ft;for(const[F,Q]of Wt){const rt=+F.split(",")[2],j=new Pi(_t[rt],Jt,Q.length);j.castShadow=!0,Q.forEach((ct,Lt)=>{ct.mesh=j,ct.i=Lt,ct.y=t.terrain(ct.x,ct.z)-.15,it.position.set(ct.x,ct.y,ct.z),it.rotation.set(0,ct.x*7%6.28,0);const Dt=ct.s*(rt===0?1.15:1);it.scale.set(Dt,Dt*(.85+(ct.z*13%1+1)%1*.35),Dt),it.updateMatrix(),j.setMatrixAt(Lt,it.matrix);const C=.82+(ct.x*3.7%1+1)%1*.32;rt===3?ht.setHSL(.02+(ct.z*1.7%1+1)%1*.11,.62,.72):ht.setRGB(C*(1+((ct.z*.77%1+1)%1-.5)*.25),C,C*.92),j.setColorAt(Lt,ht)}),j.computeBoundingSphere(),r.group.add(j),Qt.push({m:j,near:_t[rt],far:It[rt],c:j.boundingSphere.center,r:j.boundingSphere.radius})}r.lod=(F,Q,rt)=>{for(const j of Qt){const ct=Math.hypot(j.c.x-F,j.c.z-Q)-j.r,Lt=ct>130?j.far:j.near;j.m.geometry!==Lt&&(j.m.geometry=Lt),j.m.castShadow=ct<90,j.m.visible=ct<rt}};const ut=new Gc,bt=m("#4c94a8");for(const F of t.creeks)for(let Q=0;Q+1<F.p.length;Q++){const[rt,j]=F.p[Q],[ct,Lt]=F.p[Q+1],Dt=Math.hypot(ct-rt,Lt-j),C=Math.ceil(Dt/5),y=(Lt-j)/Dt*1.7,H=-(ct-rt)/Dt*1.7;for(let $=0;$<C;$++){const tt=(q,J)=>{const K=rt+(ct-rt)*q,ot=j+(Lt-j)*q;return[K+y*J,t.terrain(K+y*J,ot+H*J)+.1,ot+H*J]};ut.quad(tt($/C,1),tt($/C,-1),tt(($+1)/C,-1),tt(($+1)/C,1),p,bt)}}for(const F of t.ponds){const Q=F.p.slice(0,-1).map(rt=>new Kt(...rt));for(const rt of Jr.triangulateShape(Q,[]))ut.tri(...rt.map(j=>[Q[j].x,F.y-.05,Q[j].y]),p,bt)}const St=new Ph({vertexColors:!0,shininess:120,specular:10075084,transparent:!0,opacity:.88,side:We,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});r.group.add(new ie(ut.geo(),St));const Bt=new Yt;Bt.cyl(0,0,0,.2,.14,.5,"#1f3a30",8).cyl(0,.5,0,.07,.05,3.1,"#1f3a30",6).cyl(0,3.6,0,.12,.24,.12,"#1f3a30",6).cyl(0,4.3,0,.28,.03,.3,"#1f3a30",6);const le=In(Bt.parts),z=Js(new me(.24,.14,.6,6).toNonIndexed(),"#ffffff");z.translate(0,4,0),r.lampGlow=new Ke({color:16773840});const te=new Pi(le,a,r.lamps.length),zt=new Pi(z,r.lampGlow,r.lamps.length);return te.castShadow=!0,r.lamps.forEach(([F,Q],rt)=>{it.position.set(F,t.terrain(F,Q),Q),it.rotation.set(0,0,0),it.scale.setScalar(1),it.updateMatrix(),te.setMatrixAt(rt,it.matrix),zt.setMatrixAt(rt,it.matrix),t.addProp(F,Q,.12,4)}),r.group.add(te,zt),r}function vl(i,t,e){const n=Vn(e),s=i.attributes.position,r=new Map;for(let a=0;a<s.count;a++){const o=[s.getX(a),s.getY(a),s.getZ(a)].map(c=>c.toFixed(2)).join();let l=r.get(o);l||r.set(o,l=[n()-.5,n()-.5,n()-.5]),s.setXYZ(a,s.getX(a)+l[0]*t,s.getY(a)+l[1]*t,s.getZ(a)+l[2]*t)}return i.computeVertexNormals(),i}function sr(i,t,e,n,s){const r=new Ft(t),a=new Ft(e),o=new Ft,l=i.attributes.position,c=new Float32Array(l.count*3);for(let h=0;h<l.count;h++)o.lerpColors(r,a,Math.max(0,Math.min(1,(l.getY(h)-n)/(s-n)))),c.set([o.r,o.g,o.b],h*3);return i.setAttribute("color",new be(c,3)),i.deleteAttribute("uv"),i}function rr(i,t,e){const n=new me(i*.6,i,t,5,1,!0).toNonIndexed();return n.translate(0,t/2,0),n.deleteAttribute("uv"),Js(n,e)}function Vc(i,t,e){const n=new Gi(t,i,5,1,!0).toNonIndexed();return n.translate(0,e+i/2,0),In([rr(.4,e+1,"#8a5a3c"),sr(n,"#2b452c","#587a40",e,e+i)])}function Wc(i){const t=new aa(3,0);return t.scale(1,.8,1),t.translate(0,4.9,0),In([rr(.4,3,"#6b5442"),sr(t,"#"+new Ft(i).multiplyScalar(.45).getHexString(),"#"+new Ft(i).offsetHSL(.02,0,.1).getHexString(),2.8,7.2)])}function x_(){const i=[rr(.42,9,"#8a5a3c")];for(let t=0;t<5;t++){const e=4.6+t*2.5,n=2.9-t*.5,s=vl(new Gi(n,4,7,1,!0).toNonIndexed(),.7,t+2);s.translate(0,e+1.6,0),i.push(sr(s,"#28402a","#58793f",e-.6,e+3.4))}return In(i)}function v_(){const i=[rr(.35,2,"#7a4a35")];for(let t=0;t<4;t++){const e=vl(new Gi(2.4-t*.48,3.8,7,1,!0).toNonIndexed(),.45,t+20);e.translate(0,2.6+t*2.1,0),i.push(sr(e,"#2f4d30","#6e8a4a",.8+t*2.1,4.5+t*2.1))}return In(i)}function Xc(i,t){const e=Vn(t),n=[rr(.4,4,"#6b5442")],s="#"+new Ft(i).offsetHSL(.02,0,.12).getHexString(),r="#"+new Ft(i).multiplyScalar(.42).getHexString();for(const[a,o,l,c]of[[0,5.4,0,2.6],[1.7,4.6,.5,1.8],[-1.5,4.7,.9,1.9],[.2,4.5,-1.7,1.8]]){const h=vl(new aa(c,c>1.85?1:0),.75,t+(e()*99|0));h.scale(1,.8,1),h.translate(a,o,l),n.push(sr(h,r,s,2.8,7.4))}return In(n)}const Ml={day:{name:"Golden Afternoon",icon:"☀️",top:"#2f7fd0",mid:"#8cc6ec",low:"#f6e6c4",sun:"#fff0cf",sunI:3.3,hemi:"#d3e6ff",ground:"#b5a27a",hemiI:2.5,dir:[-.55,.62,.5],fog:"#cfdde0",near:260,far:1900,win:.02,exp:1,snow:0},sunset:{name:"Sierra Sunset",icon:"🌇",top:"#33457f",mid:"#e0785c",low:"#ffc46b",sun:"#ffb066",sunI:3,hemi:"#e6c0b0",ground:"#a88668",hemiI:2.2,dir:[-.85,.27,.3],fog:"#e8a688",near:180,far:1500,win:.75,exp:1,snow:0},xmas:{name:"Cornish Christmas",icon:"🎄",top:"#0a1233",mid:"#26346b",low:"#6d6a97",sun:"#a9bfff",sunI:1.15,hemi:"#7f92d8",ground:"#7a82b4",hemiI:2,dir:[.4,.7,-.45],fog:"#46507f",near:90,far:950,win:1.35,exp:1.1,snow:1}};function M_(i){const t={top:{value:new Ft},mid:{value:new Ft},low:{value:new Ft},sunC:{value:new Ft},sun:{value:new W(0,1,0)},t:ci.time,stars:{value:0}},e=new ie(new Ze(3200,32,20),new _n({side:qe,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 top,mid,low,sunC,sun; uniform float t,stars;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n(p); p=p*2.03+7.1; a*=.5; } return s; }
      void main(){ vec3 v=normalize(d); float y=v.y; vec3 c=mix(low,mid,smoothstep(-.02,.22,y)); c=mix(c,top,smoothstep(.15,.75,y));
        float s=max(dot(v,sun),0.); c+=sunC*(pow(s,900.)*3.+pow(s,24.)*.28+pow(s,5.)*.12);
        if(y>.02){ vec2 q=v.xz/(y+.16)*1.25; float f=smoothstep(.5,.82,fbm(q+t*.006)); vec3 cc=mix(mix(low,vec3(1.),.45),sunC,.35*pow(s,3.)); c=mix(c,cc*(stars>.5?.35:1.),f*smoothstep(.02,.2,y)*.75);
          if(stars>.5){ vec2 g=v.xz/(y+.4)*90.; float k=h(floor(g)); c+=step(.988,k)*smoothstep(.5,.0,length(fract(g)-.5))*(1.-f)*(.6+.4*sin(t*2.+k*900.)); } }
        gl_FragColor=vec4(c,1.); #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`.replace("gl_FragColor=vec4(c,1.); #include",`gl_FragColor=vec4(c,1.);
#include`)}));return e.renderOrder=-1,e.frustumCulled=!1,i.add(e),{mesh:e,u:t}}const pn=[{id:"holbrooke",name:"Holbrooke Hotel",icon:"🏨",fact:"Open since the Gold Rush era: the Holbrooke dates to 1862, and guests are said to have included Mark Twain.",bean:"Do they have a pet policy? I AM the pet policy."},{id:"deloro",name:"Del Oro Theatre",icon:"🎬",fact:"This Art Deco movie palace opened in 1942. Its neon tower is the easiest thing to spot downtown.",bean:"One popcorn please. On the floor. That’s where I eat it."},{id:"arts",name:"The Center for the Arts",icon:"🎭",fact:"Concerts, comedy and theatre fill this West Main Street hall all year.",bean:"I do a one-dog show. It’s mostly howling."},{id:"lola",name:"Lola Montez House",icon:"💃",fact:"Dancer Lola Montez, famous for her “Spider Dance”, lived here in the 1850s and kept a pet bear.",bean:"A pet BEAR? So that’s where Major learned to drive."},{id:"library",name:"Royce Branch Library",icon:"📚",fact:"A Carnegie library named for philosopher Josiah Royce, who was born in Grass Valley in 1855.",bean:"I have devoured many books. Literally."},{id:"clock",name:"Main & Mill Clock Tower",icon:"🕰️",fact:"Mill Street’s storefronts meet Main Street here, in the heart of the historic downtown.",bean:"It’s dinner o’clock. It’s always dinner o’clock."},{id:"emmanuel",name:"Emmanuel Episcopal Church",icon:"⛪",fact:"Built in 1858, this is one of the oldest churches in the Gold Country.",bean:"Bless this bone."},{id:"stjoseph",name:"St. Joseph’s Cultural Center",icon:"🌹",fact:"Once Mount Saint Mary’s convent and orphanage, founded in the 1860s. It now has a rose garden and a museum.",bean:"I smelled every rose. And one bee. Ow."},{id:"stpatrick",name:"St. Patrick’s Church",icon:"☘️",fact:"Irish miners helped build Grass Valley’s Catholic community in the 1850s.",bean:"I’m wearing green on the inside. I ate grass."},{id:"cottage",name:"Bourn Cottage",icon:"🏡",fact:"Architect Willis Polk designed this stone “cottage” in the 1890s for the owner of the Empire Mine.",bean:"If this is a cottage, my kennel is a crumb."},{id:"empire",name:"Empire Mine",icon:"⛏️",fact:"Miners took 5.8 million ounces of gold from 367 miles of tunnels here between 1850 and 1956.",bean:"367 miles of digging?! These are my people."},{id:"headframe",name:"Rowe Headframe",icon:"🗼",fact:"Headframes held the wheels that hoisted ore, and miners, out of the deep shafts.",bean:"World’s tallest scratching post. Don’t tell Tiger."},{id:"northstar",name:"North Star Mining Museum",icon:"⚙️",fact:"This old powerhouse holds a 30-foot Pelton wheel, driven by jets of water to power the mine.",bean:"A hamster wheel for a VERY big hamster."},{id:"fair",name:"Nevada County Fairgrounds",icon:"🎡",fact:"Tall ponderosa pines shade the fairgrounds, home of the county fair and the Draft Horse Classic.",bean:"Corn dogs?! Wait. Corn… DOGS?"},{id:"gilmore",name:"Lyman Gilmore School",icon:"✈️",fact:"Aviation pioneer Lyman Gilmore, who claimed a powered flight in 1902, had his airfield on this site.",bean:"Ears out. Ready for take-off."},{id:"condon",name:"Condon Park",icon:"🥏",fact:"Condon Park has a disc golf course under the trees, a skatepark and the LOVE Building.",bean:"They throw frisbees at POLES here. What a waste."},{id:"memorial",name:"Memorial Park",icon:"🛝",fact:"Generations of kids have swum, played ball and picnicked at Memorial Park.",bean:"I am an excellent shortstop. I never give the ball back."},{id:"cityhall",name:"Grass Valley City Hall",icon:"🏛️",fact:"Grass Valley was incorporated in 1860 and grew into the biggest town in Nevada County’s mining country.",bean:"I’m running for mayor. Okay, I’m running for a squirrel."}];function y_(i,t,e){const n=new _e,s=[];e.add(n);const r=Vn(49),a={};i.buildings.forEach(_=>{_.lm&&(a[_.lm]=_)});const o=(_,v,x=E=>E!=="service"&&E!=="track")=>{let E={d:1e9};for(const P of i.ways)if(!(!x(P.c)||P.b))for(let D=0;D+1<P.n.length;D++){const G=i.nodes[P.n[D]],k=i.nodes[P.n[D+1]];if(Math.abs(G[0]-_)>400||Math.abs(G[1]-v)>400)continue;const V=Os(_,v,G[0],G[1],k[0],k[1]);V.d<E.d&&(E=V)}return E},l={},c={},h=(_,v)=>{const x=a[_],E=Bh(x.p),P=v?{x:v[0],z:v[1]}:["cottage","love","clubhouse","headframe","northstar"].includes(_)?o(E.cx,E.cz,Z=>Z!=="track"):o(E.cx,E.cz);let D=null;for(const[Z,_t,It,Wt]of[[E.ux,E.uz,E.d,E.w],[-E.ux,-E.uz,E.d,E.w],[-E.uz,E.ux,E.w,E.d],[E.uz,-E.ux,E.w,E.d]]){const Qt=Z*(P.x-E.cx)+_t*(P.z-E.cz);(!D||Qt>D.s)&&(D={s:Qt,dx:Z,dz:_t,w:It,d:Wt})}const G=new _e;G.position.set(E.cx,x.floor,E.cz),G.rotation.y=Math.atan2(D.dx,D.dz),n.add(G),x.top=12;const k=E.cx+D.dx*(D.d/2+8),V=E.cz+D.dz*(D.d/2+8);return c[_]=[k,V],{g:G,w:D.w,d:D.d,drop:Math.max(.5,x.floor-x.lo+1),b:x}},u=t.paneMat=new an({vertexColors:!0,emissive:16758622,emissiveIntensity:0}),f=(_,v)=>(_.g.add(v.mesh(t.plain,t.glow)),v.pk&&_.g.add(v.pk.mesh(u)),_.g),d=(_,v,x="#8a8178")=>v.box(0,-_.drop,0,_.w+.3,_.drop+.15,_.d+.3,x),g=(_,v,x,E,P,D,G=0,k="#fbf6ea")=>{_.box(v,x,E,G?.12:P+.3,D+.3,G?P+.3:.12,k),t.panes.push([_,v+(G?G*.05:0),x+.15,E+(G?0:.05),G?.12:P,D,G?P:.12])};t.panes=[];const M="#6f93a5",m=(_,v,x,E=1.1,P=2.1,D=1)=>{const G=Math.max(1,Math.round(v.d*D/4.5));for(const k of x)for(const V of[-1,1])for(let Z=0;Z<G;Z++)g(_,V*v.w*D/2,k,(-.5+(Z+.5)/G)*v.d*D,E,P,V)},p=_=>{_.pk=new Yt;for(const v of t.panes)v[0]===_&&_.pk.box(v[1],v[2],v[3],v[4],v[5],v[6],M);t.panes=t.panes.filter(v=>v[0]!==_)},S=(_,v,x,E,P,D,G,k,V=0)=>{const Z=Oh(v,x,E,k);return Z.position.set(P,D,G),Z.rotation.y=V,_.g.add(Z),Z},w=(_,v,x,E,P,D,G,k)=>{_.box(v,0,x,P,E,P,G),_.box(v,E,x,P+.4,.3,P+.4,"#fff"),_.box(v,E+.3,x,P*.8,2.2,P*.8,G);for(const V of[-1,1])_.box(v+V*P*.4,E+.7,x,.1,1.4,.8,"#4a3a30"),_.box(v,E+.7,x+V*P*.4,.8,1.4,.1,"#4a3a30");_.hip(v,E+2.5,x,P*1.02,D,P*1.02,k,.01),_.box(v,E+2.5+D,x,.12,1.5,.12,"#ffe9a8").box(v,E+3.3+D,x,.8,.12,.12,"#ffe9a8")};{const _=h("holbrooke",[-30,-60]),v=new Yt,x=_.d/2;d(_,v),v.box(0,0,0,_.w,8.6,_.d,"#a84f3a"),v.box(0,8.6,0,_.w+.7,.5,_.d+.7,"#f4ead6"),v.box(0,9.1,x-.3,_.w,.9,.4,"#a84f3a"),v.box(0,10,x-.3,_.w+.3,.2,.7,"#f4ead6"),v.box(0,8.4,0,_.w-1,.8,_.d-1,"#6b5d52");const E=Math.round(_.w/3.4);for(let P=0;P<E;P++){const D=-_.w/2+(P+.5)*_.w/E;g(v,D,5.2,x,1.1,2.3),v.add(new me(.72,.72,.12,16,1,!1,0,Math.PI),"#fbf6ea",D,7.75,x,Math.PI/2,Math.PI/2,0),v.box(D,.1,x,1.9,3.1,.14,"#33483e"),t.panes.push([v,D,.5,x+.04,1.5,2.3,.14]),v.add(new me(.95,.95,.14,18,1,!1,0,Math.PI),"#f4ead6",D,3.2,x+.02,Math.PI/2,Math.PI/2,0)}v.box(0,4.15,x+1.05,_.w,.22,2.2,"#f4ead6"),v.box(0,7.7,x+1.1,_.w+.4,.2,2.5,"#5a6b61");for(let P=0;P<=E;P++){const D=-_.w/2+.15+P*(_.w-.3)/E;v.box(D,0,x+2,.16,7.7,.16,"#fffaf0")}v.box(0,5.3,x+2,_.w,.1,.1,"#fffaf0");for(let P=-_.w/2+.3;P<_.w/2;P+=.42)v.box(P,4.35,x+2,.05,.95,.05,"#fffaf0");m(v,_,[1.1,5.2]),p(v),f(_,v),S(_,"HOLBROOKE HOTEL",Math.min(15,_.w*.6),1.35,0,8.32+.55,x+.46,{bg:"#1f3a30"}),S(_,"EST. 1862",3,.7,0,3.72,x+2.18,{bg:"#1f3a30"})}{const _=h("deloro",[-24,135]),v=new Yt,x=_.d/2,E=_.w;d(_,v),v.box(0,0,-.5,E,9,_.d-1,"#e8d5b0"),v.box(0,0,x-.4,E,10.4,.8,"#f1e0bd");for(let P=0;P<3;P++)v.box(0,8.2+P*.7,x+.02,E,.22,.12,"#3fa39a");v.box(0,0,x-.2,5.4,14.5,1.6,"#f6e7c6"),v.box(0,14.5,x-.2,4.2,2.6,1.3,"#f1dcb2"),v.box(0,17.1,x-.2,3,2.6,1.05,"#f6e7c6"),v.box(0,19.7,x-.2,1.5,2.4,.8,"#f1dcb2"),v.cyl(0,22.1,x-.2,.22,.02,5.2,"#ffd97a",8),v.ball(0,22.3,x-.2,.5,"#ff6f61",!0);for(const P of[-1,1]){for(let D=0;D<4;D++)v.box(P*(1.15+D*.42),5.4,x+.66,.1,9-D*.4,.12,["#ff4f6d","#ffb03a","#35d0c3","#ff4f6d"][D],0,!0);v.box(P*E*.34,0,x+.04,E*.22,3,.1,"#5a2130")}v.box(0,3.6,x+1.9,E*.8,1.5,3.6,"#c93b4a"),v.box(0,3.45,x+1.9,E*.8+.2,.16,3.8,"#fff3c4",0,!0),v.box(0,5.1,x+1.9,E*.8+.2,.14,3.8,"#ffb03a",0,!0);for(let P=-E*.38;P<=E*.38;P+=.8)for(let D=.6;D<3.6;D+=.9)v.ball(P,3.42,x+D,.09,"#fff6d8",!0);for(const P of[-2,-.7,.7,2])v.box(P,0,x+.62,1.1,2.7,.1,"#35333b");v.box(0,0,x+1.4,1.5,2.2,1,"#e2b04a"),p(v),f(_,v),S(_,"DEL ORO",1.65,8.6,0,10.4,x+.68,{vertical:!0,bg:"#7a1f30",fg:"#ffe27a",font:"Impact, sans-serif",glow:1.1}),S(_,"NOW SHOWING: GOOD BOY 2",E*.74,1.1,0,4.36,x+3.73,{bg:"#fff8e4",fg:"#33202a",font:"Impact, sans-serif",glow:.8});for(const P of[-1,1])S(_,"BONES & BARKS",3.2,1.1,P*(E*.4+.03),4.36,x+1.9,{bg:"#fff8e4",fg:"#33202a",font:"Impact, sans-serif",glow:.8},P*Math.PI/2)}{const _=h("arts",[-100,-74]),v=new Yt,x=_.d/2;d(_,v),v.box(0,0,0,_.w,9,_.d,"#c9bda8"),v.box(0,0,x+.1,_.w,9.8,.4,"#4b4f5a"),v.box(0,.2,x+.3,_.w*.8,3.2,.15,M);for(let E=-3;E<=3;E++)v.box(E*_.w*.11,.2,x+.36,.12,3.2,.14,"#22252c");v.box(0,3.5,x+1.4,_.w*.86,.35,2.4,"#e0584a"),v.box(0,9,0,_.w-.8,.1,_.d-.8,"#807a70");for(let E=0;E<5;E++)v.box(-_.w*.36+E*_.w*.18,4.5,x+.32,_.w*.08,3.9,.1,["#e0584a","#f0b23c","#46b5a3","#4b83c9","#a45bb5"][E],0,!0);for(const E of[-1,1])for(let P=0;P<5;P++)v.box(E*_.w/2,1,(-.4+P*.2)*_.d,.16,6.5,_.d*.1,P%2?"#4b4f5a":"#e0584a");f(_,v),S(_,`THE CENTER
FOR THE ARTS`,_.w*.58,2.6,0,6.6,x+.5,{bg:"#22252c",fg:"#ffffff",font:"Helvetica, Arial, sans-serif",border:!1,glow:.9})}{const _=h("lola",[-120,265]),v=new Yt,x=_.d/2;d(_,v),v.box(0,0,0,_.w,4.2,_.d,"#fbf7ee"),v.gable(0,4.2,0,_.w+1,2.8,_.d+1,"#5b5148"),v.box(0,3,x+1,_.w+.6,.2,2.4,"#5b5148");for(let E=0;E<5;E++)v.box(-_.w/2+.2+E*(_.w-.4)/4,0,x+2,.2,3,.2,"#fff");v.box(0,-.4,x+1,_.w+.4,.5,2.4,"#b9a88e");for(const E of[-1,1]){g(v,E*_.w*.28,.9,x,1.1,1.7);for(const P of[-1,1])v.box(E*_.w*.28+P*.95,.85,x+.06,.5,2,.1,"#2f6b4f");v.box(E*_.w*.3,4.3,-1,.8,4.1,.8,"#9a5a48")}v.box(0,0,x+.05,1.2,2.5,.1,"#8a2f3b"),v.add(new Ze(.5,12,10),"#6b4630",_.w*.36,.6,x+1.3,0,0,0,1,1.2,1).ball(_.w*.36,1.45,x+1.4,.36,"#6b4630").ball(_.w*.36,1.4,x+1.72,.16,"#a9805c").ball(_.w*.36-.24,1.72,x+1.35,.12,"#6b4630").ball(_.w*.36+.24,1.72,x+1.35,.12,"#6b4630").ball(_.w*.36,1.45,x+1.87,.05,"#111"),m(v,_,[.9],1,1.6),p(v),f(_,v),S(_,"HOME OF LOLA MONTEZ",5.4,.7,0,3.55,x+2.24,{})}{const _=h("library",[-45,165]),v=new Yt,x=_.d/2;d(_,v),v.box(0,0,0,_.w,6.4,_.d,"#b9654b"),v.box(0,6.4,0,_.w+.8,.6,_.d+.8,"#f1e8d6"),v.box(0,0,x+.8,6,5,1.6,"#f1e8d6"),v.gable(0,5,x+1,6.8,1.5,2.4,"#e2d6bf",!0);for(const E of[-2.4,-1,1,2.4])v.cyl(E,0,x+2,.28,.22,5,"#fffaf0");for(let E=0;E<3;E++)v.box(0,-.2-E*.2,x+2.2+E*.4,5.8,.3,.8,"#cfc6b4");v.box(0,0,x+1.62,1.6,3,.08,"#4d3324");for(const E of[-1,1])g(v,E*_.w*.36,1.7,x,1.4,2.8);m(v,_,[1.7],1.2,2.8),p(v),f(_,v),S(_,"PUBLIC LIBRARY",4.6,.62,0,4.62,x+2.32,{bg:"#e2d6bf",fg:"#4d3324",border:!1})}{const _=h("cityhall",[120,-110]),v=new Yt,x=_.d/2;d(_,v),v.box(0,0,0,_.w,7,_.d,"#d9c7a6"),v.box(0,7,0,_.w+.8,.7,_.d+.8,"#8a5a40");const E=Math.max(3,Math.round(_.w/3));for(let P=0;P<E;P++){const D=-_.w/2+(P+.5)*_.w/E;g(v,D,4.2,x,1.2,1.7),g(v,D,.9,x,1.2,1.9)}m(v,_,[.9,4.2]),v.cyl(_.w*.4,7,x-1.4,.08,.05,7,"#ddd",6),v.box(_.w*.4+.95,12.4,x-1.4,1.9,1.2,.06,"#f3f3f3").box(_.w*.4+.95,12.4,x-1.4,1.9,.2,.08,"#c0392b"),p(v),f(_,v),S(_,"CITY OF GRASS VALLEY",_.w*.6,.9,0,7.35,x+.46,{})}{const _=h("union",[-24,110]),v=new Yt,x=_.d/2;d(_,v),v.box(0,0,0,_.w*.94,9,_.d*.94,"#e6dcc6"),v.box(0,9,0,_.w*.97,.8,_.d*.97,"#5a7a6b");const E=Math.max(3,Math.round(_.w/3));for(let P=0;P<E;P++){const D=(-.5+(P+.5)/E)*_.w*.94;g(v,D,5,x*.94,1.2,2.4),g(v,D,.6,x*.94,1.7,2.6)}m(v,_,[.9,5],1.1,2.1,.94),p(v),f(_,v),S(_,"THE UNION",_.w*.55,1.1,0,4.1,x*.94+.16,{bg:"#1c2b45"})}{const _=h("goldminers"),v=new Yt,x=_.d/2;d(_,v),v.box(0,0,0,_.w,11,_.d,"#d8c39c"),v.hip(0,11,0,_.w+1.6,3.4,_.d+1.6,"#6a4a3a",.45);for(let E=0;E<3;E++)for(let P=-_.w/2+2;P<_.w/2-1;P+=3.4)g(v,P,E*3.6+1,x,1.5,1.7),v.box(P,E*3.6+1,-x,1.6,1.8,.14,M);m(v,_,[1,4.6,8.2],1.4,1.7),p(v),f(_,v),S(_,"GOLD MINERS INN",9,1.2,0,10.9,x+.9,{bg:"#5a2f22"})}for(const[_,v,x,E]of[["emmanuel","#b5483c","#4c4c54","EMMANUEL · 1858"],["stpatrick","#e9e0cd","#5b6b5a","ST. PATRICK’S"],["stjoseph","#b0614a","#55585c","ST. JOSEPH’S"]]){const P=h(_),D=new Yt,G=P.d/2,k=P.w>P.d*1.3;if(d(P,D),D.box(0,0,0,P.w,6,P.d,v),D.gable(0,6,0,P.w+.8,Math.min(6.5,(k?P.d:P.w)*.5),P.d+.8,x,!k),_==="stpatrick")for(const V of[-1,1])w(D,V*P.w*.36,G-1,9,3.2,5,v,x);else w(D,k?0:P.w*.3,G,8.5,3.2,6.5,v,x);D.box(k?0:-P.w*.08,0,G+(k?1.62:.02),1.8,3,.12,"#5b3524");for(const V of[-1,1])for(let Z=-2;Z<=2;Z++)g(D,V*P.w/2,1.5,Z*P.d*.17,1,2.8,V,"#f0e2b8");t.panes.forEach(V=>{V[0]===D&&D.box(V[1],V[2],V[3],V[4],V[5],V[6],["#e2574c","#4c8fe2","#f0b73c","#58b368"][r()*4|0],0,!0)}),t.panes=t.panes.filter(V=>V[0]!==D),f(P,D),S(P,E,3.8,.7,k?0:-P.w*.08,3.7,G+(k?1.72:.12),{})}const b=(_,v,x,E,P,D,G)=>{_.box(v,x,E,P,D,G,"#8d8276");for(let k=0;k<P*D*.55;k++){const V=.35+r()*.6;_.box(v+(r()-.5)*(P-V),x+r()*(D-V*.6),E,V,V*.6,G+.12,["#9c9184","#7a7067","#a89a86","#8a7b68"][r()*4|0])}for(let k=0;k<G*D*.4;k++){const V=.35+r()*.6;_.box(v,x+r()*(D-V*.6),E+(r()-.5)*(G-V),P+.12,V*.6,V,["#9c9184","#7a7067","#a89a86"][r()*3|0])}};{const _=h("cottage",[1170,1170]),v=new Yt,x=_.d/2;d(_,v),b(v,0,0,0,_.w*.96,4.2,_.d*.96),v.box(0,4.2,0,_.w*.97,2.6,_.d*.97,"#8e3f33"),v.gable(0,6.8,0,_.w+1.4,4.4,_.d+1.4,"#594a42");for(const E of[-1,1])v.gable(E*_.w*.28,5.4,x*.7,4.4,3.2,_.d*.55,"#594a42",!0),g(v,E*_.w*.28,4.6,x*.98,1.8,1.6),g(v,E*_.w*.28,1.2,x*.98,2,1.8),b(v,E*_.w*.42,4,-1,1.5,8.4,1.5);v.box(0,0,x,1.7,2.9,.3,"#3e2a20"),m(v,_,[1.2],1.6,1.7,.97),p(v),f(_,v)}{const _=h("clubhouse"),v=new Yt,x=_.d/2;d(_,v),v.box(0,0,0,_.w,3.4,_.d,"#7f3b30"),v.gable(0,3.4,0,_.w+1.6,3.4,_.d+1.6,"#54473f");for(let E=-_.w/2+1.6;E<_.w/2;E+=3)g(v,E,1,x,1.3,1.5);p(v),f(_,v)}const L=(_,v,x="#6d4d35")=>{const E=new Yt,P=1.5,D=3.6;for(const G of[-1,1])for(const k of[-1,1])E.beam([G*D,-1,k*D],[G*P,v,k*P],.26,x);for(let G=1;G<6;G++){const k=G/6,V=D+(P-D)*k,Z=v*k,_t=D+(P-D)*(k+1/6),It=v*(k+1/6);for(const Wt of[-1,1])E.beam([-V,Z,Wt*V],[V,Z,Wt*V],.13,x).beam([Wt*V,Z,-V],[Wt*V,Z,V],.13,x),G<6&&E.beam([-V,Z,Wt*V],[_t,It,Wt*_t],.09,x).beam([Wt*V,Z,V],[Wt*_t,It,-_t],.09,x)}E.beam([0,v-.5,2],[0,0,13],.24,x),E.beam([-1,v-.5,1.5],[-3,-1,12],.24,x).beam([1,v-.5,1.5],[3,-1,12],.24,x),E.box(0,v,0,4.4,.3,4.4,x),E.gable(0,v+3.2,0,4.8,1.4,4.8,"#7c4436");for(const G of[-2,2])for(const k of[-2,2])E.box(G,v+.3,k,.18,3,.18,x);_.add(E.mesh(t.plain,t.glow));for(const G of[-.6,.6]){const k=new Yt;k.add(new gn(1.25,.11,6,22),"#2f3136");for(let _t=0;_t<4;_t++)k.beam([Math.cos(_t*.785)*-1.2,Math.sin(_t*.785)*-1.2,0],[Math.cos(_t*.785)*1.2,Math.sin(_t*.785)*1.2,0],.05,"#2f3136");const V=k.mesh(t.plain);V.rotation.y=Math.PI/2,V.position.set(G,v+1.7,0);const Z=new _e;Z.add(V),_.add(Z),s.push(_t=>{V.rotation.z=_t*1.4})}};{const _=h("headframe");L(_.g,20)}const I=(_,v,x=0,E=0)=>{E&&B(_,v,E);const P=new _e;return P.position.set(_,i.terrain(_,v),v),P.rotation.y=x,n.add(P),{g:P}},N=new ce().makeScale(0,0,0),B=(_,v,x)=>{for(const E of i.trees)Math.hypot(E.x-_,E.z-v)<x&&(E.gone=!0,E.mesh.setMatrixAt(E.i,N),E.mesh.instanceMatrix.needsUpdate=!0)},A=(_,v)=>[(v+121.063)*86260,-(_-39.2185)*110990];{const[_,v]=A(39.2062,-121.0467),x=I(_,v,.2,16),E=new Yt;E.box(0,-1.5,0,15,6.5,11,"#8a4034"),E.gable(0,5,0,16,3.6,12,"#7d8288"),E.box(0,5,-3.6,8,7,5,"#8a4034"),E.gable(0,12,-3.6,9,2.4,6,"#7d8288");for(let V=-2;V<=2;V++)E.box(V*2.6,1.6,5.52,1.4,1.8,.1,M);f(x,E),S(x,"EMPIRE MINE",9,1.6,0,4.4,5.62,{bg:"#2b211a",fg:"#ffd257"}),i.addProp(_,v,7.5,14);const[P,D]=A(39.20665,-121.0463),G=I(P,D,2.4,9),k=new Yt;for(let V=0;V<3;V++){const Z=V*2.6-2.6;k.box(Z,.45,0,1.9,1,1.3,"#5b5f66"),k.ball(Z,1.4,0,.75,V===1?"#ffc21a":"#8a7a66",!1,.55);for(const _t of[-1,1])for(const It of[-.6,.6])k.add(new me(.28,.28,.1,12),"#2f3136",Z+It,.28,_t*.55,Math.PI/2,0,0)}for(const V of[-.45,.45])k.box(0,0,V,10,.08,.1,"#4a3a30");f(G,k),i.addProp(P,D,2,2),l.empire=[_,v]}{const _=h("northstar"),v=new Yt,x=_.d/2;d(_,v),b(v,0,0,0,_.w*.97,5,_.d*.97),v.gable(0,5,0,_.w+1.2,4,_.d+1.2,"#7a3a30");for(const V of[-1,1])g(v,V*_.w*.28,1.4,x,1.6,2.2);v.box(0,0,x,3,3.6,.3,"#4a3528"),p(v),f(_,v),S(_,"NORTH STAR POWERHOUSE",8,1,0,4.6,x+.3,{bg:"#2b211a"});const E=new Yt,P=4.57;E.add(new gn(P,.22,8,48),"#8a3b2c"),E.add(new gn(P*.55,.1,6,36),"#8a3b2c"),E.add(new me(.5,.5,1.2,14),"#3a3b40",0,0,0,Math.PI/2);for(let V=0;V<12;V++){const Z=V*Math.PI/6;E.beam([0,0,0],[Math.cos(Z)*P,Math.sin(Z)*P,0],.08,"#8a3b2c")}for(let V=0;V<40;V++){const Z=V/40*6.283;E.add(new Ze(.3,8,6),"#c9a25a",Math.cos(Z)*(P+.3),Math.sin(Z)*(P+.3),0,0,0,Z,.55,1,1.3)}const D=E.mesh(t.plain);D.position.set(_.w/2+6.4,P+.9,x-2),_.g.add(D),s.push(V=>{D.rotation.z=-V*.9});const G=new Yt;for(const V of[-1,1])G.beam([_.w/2+4.2,0,x-2+V],[_.w/2+6.4,P+.9,x-2+V],.16,"#4a3528").beam([_.w/2+8.6,0,x-2+V],[_.w/2+6.4,P+.9,x-2+V],.16,"#4a3528");f(_,G);const k=_.g.localToWorld(new W(_.w/2+6.4,0,x-2));_.g.updateMatrixWorld(),k.copy(_.g.localToWorld(new W(_.w/2+6.4,0,x-2))),B(k.x,k.z,9),i.addProp(k.x,k.z,2.6,9)}const T=(_,v,x)=>{for(let E=0;E<160;E+=5)for(let P=0;P<6.28;P+=.5){const D=_+Math.cos(P)*E,G=v+Math.sin(P)*E;let k=!0;for(let V=0;V<6.28&&k;V+=.52)for(const Z of[.35,.7,1]){const _t=D+Math.cos(V)*x*Z,It=G+Math.sin(V)*x*Z;if(i.surface(_t,It).road||i.inBuilding(_t,It,1)){k=!1;break}}if(k)return[D,G]}return[_,v]};{const[_,v]=T(-1350,1420,12),x=I(_,v,.8,17),E=13,P=new Yt;for(const ut of[-1,1]){P.add(new gn(E,.16,8,48),"#ff5fa2",0,0,ut*1.2);for(let bt=0;bt<12;bt++){const St=bt*Math.PI/6;P.beam([0,0,ut*1.2],[Math.cos(St)*E,Math.sin(St)*E,ut*1.2],.07,"#ffffff")}for(let bt=0;bt<48;bt++){const St=bt/48*6.283;P.ball(Math.cos(St)*E,Math.sin(St)*E,ut*1.42,.16,["#ffe066","#6ef3ff","#ff8fd0"][bt%3],!0)}}const D=P.mesh(t.plain,t.glow);D.position.y=E+2.6,x.g.add(D);const G=[];for(let ut=0;ut<12;ut++){const bt=new Yt,St=["#ff595e","#ffca3a","#8ac926","#1982c4","#a064d6","#ff924c"][ut%6];bt.box(0,-2,0,1.8,.9,1.8,St),bt.hip(0,-.25,0,2.2,.7,2.2,St,.1);for(const le of[-1,1])bt.box(le*.8,-1.1,0,.07,1,.07,"#fff");const Bt=bt.mesh(t.plain);x.g.add(Bt),G.push(Bt)}s.push(ut=>{const bt=ut*.22;D.rotation.z=bt,G.forEach((St,Bt)=>{const le=bt+Bt*Math.PI/6;St.position.set(Math.cos(le)*E,E+2.6+Math.sin(le)*E,0)})});const k=new Yt;for(const ut of[-1,1])k.beam([-6,0,ut*2],[0,E+2.6,ut*1.8],.3,"#3b82c4").beam([6,0,ut*2],[0,E+2.6,ut*1.8],.3,"#3b82c4");k.cyl(0,0,0,7.5,7.5,.3,"#b98d5a",24),f(x,k),i.addProp(_,v,6.5,6);const[V,Z]=T(-1420,1370,9),_t=I(V,Z,0,13),It=new Yt;for(let ut=0;ut<16;ut++){const bt=ut*Math.PI/8,St=new me(8,8,3.4,2,1,!0,bt,Math.PI/8),Bt=new me(.5,8.4,4.8,2,1,!0,bt,Math.PI/8);It.add(St,ut%2?"#fff6e6":"#e23b3b",0,1.7,0).add(Bt,ut%2?"#e23b3b":"#fff6e6",0,5.8,0)}It.cyl(0,8,0,.1,.1,2.4,"#ddd",6).box(.8,9.6,0,1.6,.8,.06,"#ffca3a"),f(_t,It),i.addProp(V,Z,8.2,8);const[Wt,Qt]=T(-1300,1340,7),Jt=I(Wt,Qt,0,10),it=new _e,ht=new Yt;ht.cyl(0,.3,0,5,5,.3,"#ffe9b5",24).cyl(0,.6,0,.7,.7,4,"#ffca3a",12);for(let ut=0;ut<12;ut++)ht.add(new me(.2,5.6,2,2,1,!0,ut*Math.PI/6,Math.PI/6),ut%2?"#ff8fc4":"#fff",0,5.4,0);for(let ut=0;ut<8;ut++){const bt=ut*Math.PI/4,St=Math.cos(bt)*3.7,Bt=Math.sin(bt)*3.7,le=ut%2?"#ff7ab8":"#ffffff",z=new W(-Math.sin(bt),0,Math.cos(bt));ht.cyl(St,.6,Bt,.05,.05,4,"#ffca3a",6),ht.add(new Ze(.45,10,8),le,St,2,Bt,0,-bt,0,.7,.8,1.5),ht.ball(St+z.x*.8,2.7,Bt+z.z*.8,.3,le);for(const[te,zt]of[[.4,.2],[.4,-.2],[-.4,.2],[-.4,-.2]])ht.cyl(St+z.x*te+Math.cos(bt)*zt,.9,Bt+z.z*te+Math.sin(bt)*zt,.07,.07,.9,le,5)}it.add(ht.mesh(t.plain)),Jt.g.add(it),s.push(ut=>{it.rotation.y=-ut*.5}),i.addProp(Wt,Qt,5.3,6),l.fair=[_,v]}{const _=[13.5,-61.5],v=I(..._,0),x=new Yt;x.box(0,0,0,1.1,1,1.1,"#7a4a3a").cyl(0,1,0,.24,.18,4.6,"#1f3a30",10).box(0,5.5,0,1.5,1.7,1.5,"#1f3a30").hip(0,7.2,0,1.8,1.1,1.8,"#d9a441",.05),f(v,x),i.addProp(..._,.6,7);for(let E=0;E<4;E++){const P=new _e;P.rotation.y=E*Math.PI/2;const D=new ie(new ml(.62,24),new Ke({color:16774358}));D.position.set(0,6.35,.77),P.add(D);const G=(Z,_t)=>{const It=new ie(new Yn(_t,Z).translate(0,Z/2,0),new Ke({color:1710618}));return It.position.set(0,6.35,.79),P.add(It),It},k=G(.34,.07),V=G(.5,.045);s.push(()=>{const Z=new Date;V.rotation.z=-Z.getMinutes()/60*6.283,k.rotation.z=-(Z.getHours()%12+Z.getMinutes()/60)/12*6.283}),v.g.add(P)}l.clock=[4,-56]}{const[_,v]=A(39.2217,-121.0753),x=new Yt;x.add(new me(.5,.25,7,10),"#d9b36a",0,0,0,Math.PI/2),x.box(0,.7,1.2,11,.14,2,"#f7ecd0"),x.box(0,.1,-3.2,3.6,.1,1,"#f7ecd0").box(0,.1,-3.3,.1,1.3,1,"#c93b4a");for(const G of[-1,1])x.beam([G*.3,-.3,1.2],[G*3.4,.7,1.2],.05,"#6b4a30").add(new gn(.42,.08,6,14),"#222",G*.8,-1.1,1.3,0,Math.PI/2,0).beam([G*.3,-.3,1.2],[G*.8,-1.1,1.3],.05,"#6b4a30");const E=new _e;E.add(x.mesh(t.plain));const P=new Yt().box(0,-1.3,3.6,.2,2.6,.06,"#5b3a22").mesh(t.plain);E.add(P),n.add(E);const D=i.terrain(_,v)+34;s.push(G=>{const k=G*.28;E.position.set(_+Math.cos(k)*95,D+Math.sin(G*.7)*3,v+Math.sin(k)*95),E.rotation.set(0,-k,-.28,"YXZ"),P.rotation.z=G*30}),l.gilmore=[_,v]}{const _=h("love"),v=new Yt,x=_.d/2;d(_,v),v.box(0,0,0,_.w,4.4,_.d,"#c8b48e"),v.gable(0,4.4,0,_.w+1.4,3.2,_.d+1.4,"#5d7a5c");for(let E=-_.w/2+2;E<_.w/2;E+=3.2)g(v,E,1.2,x,1.6,1.8);m(v,_,[1.2],1.5,1.8),p(v),f(_,v),S(_,"LOVE",5,1.6,0,5.3,x+.8,{bg:"#d33d5a",fg:"#fff"});for(let E=0;E<9;E++){const[P,D]=T(-1e3+r()*260-130,120+r()*260-60,2),G=I(P,D),k=new Yt;k.cyl(0,0,0,.05,.05,1.7,"#999",6).cyl(0,.7,0,.3,.38,.28,"#e2b93b",12).cyl(0,1.45,0,.34,.34,.14,"#e2b93b",12),f(G,k)}l.condon=[_.g.position.x,_.g.position.z]}{const[_,v]=A(39.2138,-121.055),[x,E]=T(_,v,7),P=I(x,E,.3,9),D=new Yt;D.box(-2,0,0,2.2,2.4,2.2,"#3b82c4"),D.hip(-2,3.6,0,2.8,1.4,2.8,"#ff595e",.05);for(const V of[-1,1])for(const Z of[-1,1])D.box(-2+V,2.4,Z,.12,1.3,.12,"#ffca3a");D.add(new qn(1,.12,4.4),"#ffca3a",1,1.25,0,0,Math.PI/2,.58);for(const V of[-1,1])D.beam([4,0,V],[4.6,3,V*.1],.08,"#8ac926");D.beam([4.6,3,0],[4.6,3,-5],.08,"#8ac926"),f(P,D);const G=I(x,E+7),k=new Yt;k.box(-1.9,0,0,.2,1.8,.2,"#6b4a30").box(1.9,0,0,.2,1.8,.2,"#6b4a30"),f(G,k),S(G,"MEMORIAL PARK",4,.9,0,1.6,.12,{}),i.addProp(x-2,E,1.6,4),l.memorial=[x,E]}{const _=I(130,300,-2.6,8),v=new Yt;for(const x of[-1,1])b(v,x*3.4,0,0,1,2.6,1);f(_,v),S(_,`WELCOME TO
GRASS VALLEY`,5.6,2.2,0,1.9,.1,{bg:"#24402c",fg:"#ffd257"})}{const _=i.ways.find(Z=>Z.c==="pedestrian"&&i.names[Z.name]==="Mill Street"),v=_.n.map(Z=>i.nodes[Z]),x=new Yt;let E=0,P=0;const D=[];for(let Z=0;Z+1<v.length;Z++){const[_t,It]=v[Z],[Wt,Qt]=v[Z+1],Jt=Math.hypot(Wt-_t,Qt-It),it=(Wt-_t)/Jt,ht=(Qt-It)/Jt;for(let ut=0;ut<Jt;ut++)if(++E%11===0){const bt=_t+it*ut,St=It+ht*ut,Bt=i.terrain(bt,St)+6.6,le=P++%2?5:-5;let z=null;for(let te=0;te<=14;te++){const zt=te/14,F=(zt-.5)*13.6,Q=bt+ht*F+it*le*(zt-.5),rt=St-it*F+ht*le*(zt-.5),j=Bt-Math.sin(zt*Math.PI)*1.15;z&&x.beam(z,[Q,j,rt],.018,"#222",!1,3),D.push([Q,j-.1,rt,te]),z=[Q,j,rt]}}}n.add(x.mesh(t.plain));const G=new Pi(new Ze(.1,7,6),new Ke,D.length),k=new ce,V=new Ft;D.forEach((Z,_t)=>{G.setMatrixAt(_t,k.makeTranslation(Z[0],Z[1],Z[2])),G.setColorAt(_t,V.set("#ffe2a0"))}),n.add(G),t.setBulbs=Z=>{D.forEach((_t,It)=>G.setColorAt(It,V.set(Z?["#ff4b4b","#4bff7a","#ffd84b","#5bb0ff"][_t[3]%4]:"#ffe2a0"))),G.instanceColor.needsUpdate=!0}}{const _=I(-38.5,134.5,0),v=new Yt;v.cyl(0,0,0,.3,.3,1.4,"#6b4a30",8);for(let x=0;x<5;x++)v.add(new Gi(2.3-x*.42,2.3,12),x%2?"#1f5c37":"#267044",0,2.1+x*1.25,0);for(let x=0;x<90;x++){const E=x/90,P=x*2.4,D=2.25*(1-E)+.1;v.ball(Math.cos(P)*D,1.2+E*6.9,Math.sin(P)*D,.11,["#ff4b4b","#ffd84b","#5bb0ff","#ff8fd0"][x%4],!0)}v.add(new gl(.6),"#ffe27a",0,8.6,0,0,0,0,1,1,1,!0),f(_,v),_.g.visible=!1,t.xmasTree=_.g}for(const _ of pn){const v=a[_.id],x=l[_.id]||v&&[v.cx,v.cz];_.x=x[0],_.z=x[1];const E=c[_.id==="condon"?"love":_.id]||x,P=o(E[0],E[1],()=>!0),D=o(E[0],E[1]),G=D.d<P.d+14?D:P;_.sx=G.x,_.sz=G.z,_.sy=i.surface(G.x,G.z).h}return{group:n,update:_=>s.forEach(v=>v(_))}}const Va=new Map;function b_(i,t){const e=i+"|"+t;if(Va.has(e))return Va.get(e);const n=new an({vertexColors:!0});return n.onBeforeCompile=s=>{s.uniforms.uT=ci.time,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float fl; varying float vL; varying vec3 vB; varying float vF; uniform float uT;`).replace("#include <begin_vertex>",`vL = float(gl_InstanceID)/${(i-1).toFixed(1)}; vB = position; vF = fl;
        vec3 transformed = position + normal*fl*vL; float cv = vL*vL*fl;
        transformed.y -= cv*.55; transformed.z -= cv*.35; transformed.x += sin(uT*7.+position.y*9.+position.z*5.)*cv*.16;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      varying float vL; varying vec3 vB; varying float vF;
      float h3(vec3 p){ p=fract(p*.3183099+vec3(.71,.113,.419)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }`).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 q = vB*${t.toFixed(1)}; vec3 id=floor(q); float r=.35+.65*h3(id);
      if (vL>.001) { if (r<vL || length(fract(q)-.5) > .78*(1.-vL/r*.85)) discard; }
      diffuseColor.rgb *= mix(vF>.02 ? .60 : .95, 1.12, vL) * (.92+.16*h3(id+3.));`)},Va.set(e,n),n}const S_=new ce;class Wa{constructor(){this.g=[]}add(t,e,n,s,r,a,o=1,l=o,c=o,h=0,u=0,f=0,d){const g=t.index?t.toNonIndexed():t.clone();g.deleteAttribute("uv"),g.applyMatrix4(new ce().compose(new W(s,r,a),new hi().setFromEuler(new Je(h,u,f)),new W(o,l,c))),Js(g,e);const M=g.attributes.position.count,m=g.attributes.position,p=g.attributes.color,S=new Ft;if(d)for(let w=0;w<M;w++)S.setRGB(p.getX(w),p.getY(w),p.getZ(w)),d(S,m.getX(w),m.getY(w),m.getZ(w)),p.setXYZ(w,S.r,S.g,S.b);return g.setAttribute("fl",new be(new Float32Array(M).fill(n),1)),this.g.push(g),this}mesh(t,e){const n=In(this.g),s=new Pi(n,b_(t,e),t);for(let r=0;r<t;r++)s.setMatrixAt(r,S_);return s.frustumCulled=!1,s.castShadow=!1,s}}const pe=new Ze(1,18,13),qc=new Ze(1,26,18),Si=new Gi(1,1,16,4);let cs,Ei,Qs;const la=()=>{cs||=new an({vertexColors:!0}),Ei||=new Ke({vertexColors:!0}),Qs||=new Ph({vertexColors:!0,shininess:90,specular:7829367})},Bo={bean:{name:"Bean",fur:"#fffdf6",belly:"#fff4e2",ear:"point",mane:"#e8293b",len:.135,muzzle:1,scarf:"#ff5fa2",kart:["#e23b3b","#fff1d0","#ffc93c"],eye:"#2a1610",underbite:!0},tiger:{name:"Tiger",fur:"#ee8a34",belly:"#ffe9cf",ear:"cat",len:.06,muzzle:.62,stripes:"#a84e14",scarf:"#3b82c4",kart:["#2d7dd2","#f5f5f5","#ff9f1c"],eye:"#3f7d2c",whisk:!0,speed:1},pinky:{name:"Pink Horse",fur:"#ff9ecb",belly:"#ffd3e6",ear:"point",mane:"#a64dff",len:.045,muzzle:1.75,scarf:"#ffe066",kart:["#a64dff","#ffd3f0","#6ef3ff"],eye:"#3a1a4a",speed:1.015},major:{name:"Major the Bear",fur:"#7a5033",belly:"#b98a5e",ear:"round",len:.11,muzzle:1.05,scarf:"#7bc950",kart:["#3f7d4e","#e9dcc0","#d9a441"],eye:"#1d120c",big:1.12,speed:.985},nugget:{name:"Nugget",fur:"#b06a35",belly:"#fbe6c8",ear:"tuft",len:.07,muzzle:.7,scarf:"#ffd23f",kart:["#f2b705","#4a3728","#ffffff"],eye:"#1d120c",big:.88,bush:!0,speed:1},griff:{name:"Griff",fur:"#8d8f98",belly:"#e9e6df",ear:"flop",len:.15,muzzle:1.1,scarf:"#e4572e",kart:["#20262e","#61e8a0","#ff5f8f"],eye:"#1d120c",speed:.99}};function kh(i,t=!1){la();const e=Bo[i],n=new _e,s=new _e;n.add(s);const r=t?24:10,a=t?58:46,[o,l,c]=e.kart,h=new Yt;h.box(0,.2,0,.95,.14,2.15,"#33353b"),h.add(new Ze(1,20,12),o,0,.42,.98,0,0,0,.46,.24,.62),h.add(new me(.24,.24,1.35,14),o,.56,.4,-.05,Math.PI/2,0,0,1,1,.85),h.add(new me(.24,.24,1.35,14),o,-.56,.4,-.05,Math.PI/2,0,0,1,1,.85);for(const x of[-1,1])h.ball(x*.56,.4,.62,.235,o,!1,.86),h.ball(x*.56,.4,-.72,.235,o,!1,.86),h.box(x*.56,.6,-.05,.12,.03,1.2,l);h.box(0,.62,1,.16,.05,.85,l),h.box(0,.3,-.95,.9,.3,.42,o),h.box(0,.5,-.62,.74,.74,.16,"#2b2b31"),h.box(0,1.2,-.62,.62,.12,.17,c);for(const x of[-1,1])h.add(new me(.085,.11,.5,10),"#c9ced6",x*.27,.72,-1.14,-1,0,0),h.add(new me(.06,.06,.04,10),"#17181b",x*.27,.85,-1.36,-1,0,0);if(t){h.beam([-.42,.34,1.62],[.42,.34,1.62],.075,"#ffe9b5");for(const x of[-1,1])for(const E of[-1,1])h.ball(x*.47,.34+E*.075,1.62,.105,"#ffe9b5");h.box(0,.82,-1.02,.95,.045,.3,c);for(const x of[-1,1])h.box(x*.42,.55,-1.02,.05,.3,.2,c)}else h.beam([-.46,.32,1.55],[.46,.32,1.55],.06,"#c9ced6");h.box(0,.3,-1.18,.34,.1,.06,"#ff3b30",0,!0),s.add(h.mesh(Qs,Ei));const u=[];for(const[x,E,P]of[[.66,.82,.29],[-.66,.82,.29],[.68,-.74,.34],[-.68,-.74,.34]]){const D=new Yt,G=Math.sign(x);D.add(new me(P,P,.3,18),"#202024",0,0,0,0,0,Math.PI/2),D.add(new me(P*.62,P*.62,.32,14),c,0,0,0,0,0,Math.PI/2),D.add(pe,l,G*.16,-.03,0,0,0,0,.02,P*.24,P*.28);for(const Z of[-.6,0,.6])D.add(pe,l,G*.16,Math.cos(Z)*P*.38,Math.sin(Z)*P*.42,0,0,0,.02,P*.1,P*.1);for(let Z=0;Z<9;Z++){const _t=Z/9*6.283;D.add(new qn(.32,.05,.07),"#37373d",0,Math.cos(_t)*P,Math.sin(_t)*P,-_t,0,0)}const k=new _e;k.position.set(x,P,E);const V=D.mesh(cs,Ei);k.add(V),n.add(k),u.push({g:k,spin:V,r:P,front:E>0})}const f=[],d=x=>(f.push(x),x),g=new _e;{const x=new Yt;x.add(new gn(.2,.035,8,20),"#1b1b1f",0,0,0),x.box(0,-.02,0,.36,.04,.03,c),g.add(x.mesh(cs,Ei)),g.position.set(0,.86,.42),g.rotation.x=-.5,s.add(g)}const M=new _e;M.position.set(0,.42,-.28),M.scale.setScalar(e.big||1),s.add(M);const m=e.stripes?(x,E,P,D)=>{Math.sin(P*26+Math.abs(E)*7)*.5+.5>.68&&D<.22&&x.lerp(new Ft(e.stripes),.8)}:null,p=new Wa;p.add(t?qc:pe,e.fur,e.len,0,.3,0,.27,.36,.25,0,0,0,m).add(pe,e.belly,e.len*1.15,0,.36,.12,.2,.25,.16);for(const x of[-1,1])p.add(pe,e.fur,e.len*.6,x*.24,.4,.2,.095,.095,.27,.35,-x*.25,0,m),p.add(pe,e.belly,e.len*.45,x*.165,.43,.52,.09,.085,.1),p.add(pe,e.fur,e.len*.6,x*.2,.06,.3,.11,.1,.27,0,x*.1,0,m);M.add(d(p.mesh(r,a)));const S=new Yt;S.add(new gn(.215,.055,8,20),e.scarf,0,.6,.02,Math.PI/2-.12),S.ball(0,.52,.27,.05,"#ffd23f"),M.add(S.mesh(cs,Ei));const w=new ie(new Yn(.2,.62,1,6).translate(0,-.31,0).rotateX(1.35).toNonIndexed(),new an({color:e.scarf,side:We}));w.position.set(.05,.62,-.2),M.add(w);const b=new _e;b.position.set(0,.86,.05),M.add(b);const L=new Wa,I=e.muzzle,N=new Yt;L.add(t?qc:pe,e.fur,e.len,0,.06,0,.33,.3,.3,0,0,0,m);for(const x of[-1,1])L.add(pe,e.belly,e.len*1.15,x*.15,-.06,.14,.16,.15,.15);if(L.add(pe,e.belly,e.len*.42,0,-.06,.24+I*.06,.135,.1,.1+I*.075),L.add(pe,e.belly,e.len*.7,0,-.17,.2,.13,.09,.12),e.len>.1)for(const x of[-1,1])L.add(pe,e.fur,e.len*.75,x*.125,.235,.2,.085,.045,.05);const B=.33+I*.135;for(const x of[-1,1]){if(e.ear==="point"||e.ear==="cat"||e.ear==="tuft"){const E=e.ear==="cat"?.24:e.ear==="tuft"?.26:.34;L.add(Si,e.fur,e.len*.4,x*.22,.36,-.02,.125,E,.06,0,0,-x*.3,m),N.add(Si,"#ff9aa8",x*.222,.35,.035,0,0,-x*.3,.085,E*.78,.035),e.ear==="tuft"&&L.add(Si,"#5b3018",.05,x*.275,.52,-.02,.03,.14,.03,0,0,-x*.3)}if(e.ear==="round"&&(L.add(pe,e.fur,e.len*.5,x*.25,.3,-.02,.11,.11,.06),N.ball(x*.25,.3,.045,.06,e.belly)),e.ear==="flop"&&L.add(pe,e.fur,e.len,x*.33,.02,0,.07,.2,.12,0,0,x*.2),N.add(pe,"#ffffff",x*.13,.07,.31,0,x*.2,0,.085,.095,.055),N.add(pe,e.eye,x*.131,.068,.338,0,x*.2,0,.068,.08,.048),N.add(pe,"#050505",x*.132,.066,.358,0,x*.2,0,.042,.054,.036),N.ball(x*.115,.105,.392,.021,"#ffffff",!0),N.ball(x*.152,.045,.39,.01,"#ffffff",!0),e.whisk)for(const E of[-.12,.04])N.beam([x*.08,-.06,B-.05],[x*.36,-.05+E,B-.1],.005,"#fff",!1,3)}if(i==="pinky"){for(const x of[-1,1])N.ball(x*.06,-.05,B+.01,.022,"#c2477f");N.add(Si,"#ffe27a",0,.5,.12,.35,0,0,.05,.34,.05)}else N.add(pe,"#1c1416",0,-.015,B-.015,0,0,0,.062,.046,.042),N.ball(.02,.008,B+.018,.011,"#ffffff",!0);if(N.add(new gn(.055,.011,6,12,Math.PI),"#3a1c1c",.052,-.085,B-.05,0,0,Math.PI),N.add(new gn(.055,.011,6,12,Math.PI),"#3a1c1c",-.052,-.085,B-.05,0,0,Math.PI),e.underbite)for(const x of[-1,1])N.add(Si,"#ffffff",x*.045,-.105,B-.025,0,0,0,.013,.045,.013);if(e.mane)for(let x=0;x<6;x++){const E=.75-x*.42;L.add(pe,e.mane,e.ear==="point"&&t?.15:.13,0,.06+Math.cos(E)*.3,Math.sin(E)*.29,.045,.07,.075)}const A=d(L.mesh(r,a));b.add(A,N.mesh(Qs,Ei));const T=new _e;T.add(new Yt().add(pe,"#ff6f8f",0,-.045,.02,.35,0,0,.042,.07,.016).mesh(cs)),T.position.set(.02,-.11,B-.04),b.add(T);const _=new _e;_.position.set(0,.2,-.22);{const x=new Wa;if(e.bush)x.add(pe,e.fur,.15,0,.5,-.2,.15,.48,.16,.1).add(pe,e.fur,.15,0,.98,-.05,.14,.14,.16);else if(e.ear==="cat")for(let E=0;E<7;E++)x.add(pe,E%2?e.stripes:e.fur,.045,0,E*.12,-.12-Math.sin(E*.5)*.12,.055,.09,.055);else x.add(pe,i==="pinky"?e.mane:e.fur,e.len*1.25,0,.2,-.1,.07,.24,.075,-.45);_.add(d(x.mesh(r,a)))}M.add(_);const v=new ie(In([new Ze(.4,10,8).translate(0,1.34,-.2),new pl(.28,.4,4,8).translate(0,.75,-.28)]),new Ke({colorWrite:!1,depthWrite:!1}));return v.castShadow=!0,s.add(v),{root:n,body:s,wheels:u,steer:g,head:b,tail:_,tongue:T,scarf:w,an:M,furs:f,layers:r,id:i,name:e.name,phase:Math.random()*9}}function Yc(i,t,e,n){const s=e+i.phase;for(const o of i.wheels)o.spin.rotation.x+=t.speed*n/o.r,o.front&&(o.g.rotation.y=t.steer*.45),o.g.position.y=o.r-(t.air?.12:0);i.steer.rotation.z=-t.steer*1.4,i.body.rotation.z+=((t.lean||0)-i.body.rotation.z)*Math.min(1,n*9),i.body.position.y=Math.sin(s*31)*.008+Math.min(1,Math.abs(t.speed)/20)*Math.sin(s*23)*.012,i.body.rotation.x+=((t.boost?-.09:0)-i.body.rotation.x)*Math.min(1,n*7),i.head.rotation.y+=(t.steer*.5-i.head.rotation.y)*Math.min(1,n*8),i.head.rotation.z=-t.steer*.12+Math.sin(s*2.1)*.03,i.head.rotation.x=t.bark>0?-.45*Math.sin(Math.min(1,t.bark)*3.14):Math.sin(s*3)*.03+(t.air?.15:0),i.head.scale.setScalar(1+(t.bark>0?.14*t.bark:0)),i.tail.rotation.z=Math.sin(s*(t.boost?26:13))*(i.id==="nugget"?.12:.5),i.tongue.rotation.x=-.5*Math.min(1,Math.abs(t.speed)/25)+Math.sin(s*17)*.2,i.tongue.rotation.z=Math.sin(s*11)*.4;const r=i.scarf.geometry.attributes.position,a=.04+Math.min(1,Math.abs(t.speed)/25)*.06;i.scarf.userData.b||=r.array.slice();for(let o=0;o<r.count;o++){const l=i.scarf.userData.b[o*3+2];r.setY(o,i.scarf.userData.b[o*3+1]+Math.sin(l*11+s*19)*a*-l*2+-l*(.1+a*3))}r.needsUpdate=!0}function E_(){la();const i=new Yt,t="#9a5a2c";return i.add(pe,t,0,.26,0,.5,0,0,.13,.22,.15),i.ball(0,.5,.13,.12,t),i.ball(0,.28,.1,.1,"#f6dfbf"),i.ball(.05,.53,.23,.02,"#111").ball(-.05,.53,.23,.02,"#111").ball(0,.49,.25,.015,"#111"),i.add(Si,t,.06,.62,.1,0,0,0,.03,.1,.03).add(Si,t,-.06,.62,.1,0,0,0,.03,.1,.03),i.add(pe,"#b9743d",0,.45,-.24,-.2,0,0,.1,.32,.12).add(pe,"#b9743d",0,.74,-.24,.5,0,0,.1,.12,.16),i.ball(0,.33,.24,.055,"#7d5526"),i.mesh(cs)}function ca(i=!0,t=1){la();const e=new Yt,n=i?"#ffc21a":"#fff3d6";e.beam([-.42*t,0,0],[.42*t,0,0],.13*t,n,!1,10);for(const s of[-1,1])for(const r of[-1,1])e.ball(s*.47*t,r*.12*t,0,.17*t,n);return e.mesh(Qs)}function w_(i,t=0){la();const e=new Yt,n=t===1,s=t===2;if(e.box(0,.38,0,1.85,.62,4.4,i),e.box(0,.32,2.2,1.8,.28,.2,"#c9ccd1").box(0,.32,-2.2,1.8,.28,.2,"#c9ccd1"),n){e.box(0,1,.35,1.7,.68,1.6,"#24313c"),e.box(0,1.66,.35,1.6,.07,1.5,i);for(const r of[-1,1])e.box(r*.87,1,-1.35,.1,.3,1.7,i);e.box(0,1,-2.15,1.8,.3,.1,i)}else{const r=s?3.5:2.3,a=s?-.3:-.25;e.add(new me(.8,1,1,4).rotateY(Math.PI/4),"#24313c",0,s?1.45:1.3,a,0,0,0,1.22,s?.95:.66,r*.72),e.box(0,s?1.9:1.6,a,1.36,.07,r*.74,i)}for(const r of[-.86,.86])for(const a of[-1.4,1.4])e.add(new me(.36,.36,.26,14),"#1b1b1e",r,.36,a,0,0,Math.PI/2),e.add(new me(.19,.19,.28,10),"#b9bec6",r,.36,a,0,0,Math.PI/2);for(const r of[-1,1])e.box(r*.65,.66,2.21,.36,.16,.06,"#fff7d8",0,!0),e.box(r*.68,.7,-2.21,.3,.14,.06,"#ff3024",0,!0);return e.mesh(Qs,Ei)}const ko=33,Ho=47,Tn=(i,t,e)=>Math.max(t,Math.min(e,i));class T_{constructor(t){this.t=t,this.r=1.05,this.out={},this.reset(0,0,0),this.meter=50}reset(t,e,n,s){const r=this.t.surface(t,e,s??1e9);Object.assign(this,{x:t,z:e,y:r.h,a:n,vx:0,vz:0,vy:0,speed:0,lat:0,steer:0,drift:0,charge:0,boost:0,air:!1,airT:0,spin:0,shield:0,road:!0,way:-1,pitch:0,roll:0,events:[]})}hit(t=1.1){return this.shield>0||this.spin>0?!1:(this.spin=t,this.vx*=.35,this.vz*=.35,this.drift=0,this.boost=0,!0)}step(t,e){const n=this.t,s=this.events;let r=Math.sin(this.a),a=Math.cos(this.a),o=this.vx*r+this.vz*a,l=this.vx*a-this.vz*r;this.spin=Math.max(0,this.spin-t),this.shield=Math.max(0,this.shield-t),this.boost=Math.max(0,this.boost-t);const c=this.spin?0:e.gas,h=this.spin?0:e.brake,u=this.spin?0:Tn(e.steer,-1,1);this.steer+=(u-this.steer)*Math.min(1,t*11),this.zooming=!1,e.zoom&&this.meter>0&&!this.spin&&c>=0&&(this.zooming=!0,this.meter=Math.max(0,this.meter-27*t),this.boost=Math.max(this.boost,.12));const f=this.boost>0,d=!this.road&&!f,g=f?Ho:d?ko*.62:ko;if(!this.air){if(c>0||f){const x=f?1:c;o+=(f?40:21)*x*Math.max(-.6,1-o/(g*Math.max(.3,x)))*t,o>g&&(o-=(o-g)*1.6*t)}else o-=Math.sign(o)*Math.min(Math.abs(o),(d?11:5.5)*t);if(h>0&&(o=o>.5?o-42*h*t:Math.max(-11,o-17*h*t)),o-=Tn(this.slope||0,-.35,.35)*9*t,e.drift&&!this.drift&&Math.abs(u)>.25&&o>11&&(this.drift=Math.sign(u),this.charge=0,this.vy=2.6,this.air=!0,this.hop=!0,s.push("hop")),this.drift)if(!e.drift||o<7){if(this.charge>.75){const x=this.charge>1.7;this.boost=x?1.15:.6,this.meter=Math.min(100,this.meter+(x?14:7)),s.push(x?"turbo2":"turbo")}this.drift=0,this.charge=0}else{const x=this.charge;this.charge+=t*(.65+.55*Math.max(0,u*this.drift)),(x<.75&&this.charge>=.75||x<1.7&&this.charge>=1.7)&&s.push("charge")}}const M=Math.abs(o),m=Math.min(1,M/7)*(2.35-1.05*Math.min(1,M/Ho))*(o<-.5?-1:1),p=this.drift?(this.drift*1.18+u*.92)*Math.min(1,M/12):this.steer*m;this.a+=p*t*(this.air&&!this.hop?.45:1);const S=this.drift?3:d?5.5:10.5;if(l*=Math.exp(-(this.air?.6:S)*t),this.lat=l,this.speed=o,this.vx=r*o+a*l,this.vz=a*o-r*l,!this.air){const x=this.drift?2.4:9.5;r=Math.sin(this.a),a=Math.cos(this.a);const E=this.vx*r+this.vz*a,P=this.vx*a-this.vz*r,D=Math.hypot(E,P),G=Math.exp(-x*t),k=P*G,V=Math.sign(E||1)*Math.sqrt(Math.max(0,D*D-k*k));this.vx=r*V+a*k,this.vz=a*V-r*k}this.x+=this.vx*t,this.z+=this.vz*t;const w=40;this.edge=!1;for(const[x,E,P,D]of[["x","vx",n.x0+w,n.x1-w],["z","vz",n.z0+w,n.z1-w]])this[x]<P&&(this[x]=P,this[E]=Math.abs(this[E])*.5,this.edge=!0),this[x]>D&&(this[x]=D,this[E]=-Math.abs(this[E])*.5,this.edge=!0);const b=n.collide(this,this.r,this.y);if(b){const x=this.vx*b.nx+this.vz*b.nz;if(x<0){const E=x<-9?.82:.965;this.vx=(this.vx-b.nx*x*1.32)*E,this.vz=(this.vz-b.nz*x*1.32)*E,x<-5&&(s.push("bump"),this.impact=Math.min(1,-x/25),x<-13&&(this.drift=0,this.charge=0))}}const L=n.surface(this.x,this.z,this.y+.5,this.out),I=this.y;if(this.road=L.road,L.way>=0&&(this.way=L.way),this.deck=L.deck,this.air)this.vy-=24*t,this.y+=this.vy*t,this.airT+=t,this.y<=L.h&&(this.y=L.h,this.air=!1,!this.hop&&this.airT>.35&&(s.push("land"),this.airT>.75&&(this.meter=Math.min(100,this.meter+12),s.push("bigair"))),this.lastAir=this.airT,this.airT=0,this.hop=!1,this.vy=0);else{const x=(L.h-I)/t;this.y+this.vy*t-12*t*t-L.h>(this.vy>3.6?.02:.3)?(this.air=!0,this.airT=0,this.y=Math.max(L.h,I+this.vy*t),this.vy>5&&s.push("jump")):(this.y=L.h,this.vy+=(Tn(x,-14,12)-this.vy)*Math.min(1,t*22))}r=Math.sin(this.a),a=Math.cos(this.a);const N=(x,E)=>{const P=n.surface(this.x+x,this.z+E,this.y+.5,{}).h;return Math.abs(P-this.y)>.75?this.y:P},B=N(r,a),A=N(-r,-a),T=N(a*.7,-r*.7),_=N(-a*.7,r*.7);this.slope=this.air?0:(B-A)/2;const v=Math.min(1,t*(this.air?2:12));this.pitch+=((this.air?Tn(-this.vy*.03,-.25,.3):-Math.atan2(Tn(B-A,-1.6,1.6),2))-this.pitch)*v,this.roll+=((this.air?0:Math.atan2(Tn(T-_,-1,1),1.4))-this.roll)*v}}function A_(i,t=24,e=ko){const n=i.length,s=i.map((r,a)=>{const o=i[(a+n-2)%n],l=i[(a+2)%n],c=Math.atan2(r.x-o.x,r.z-o.z),h=Math.atan2(l.x-r.x,l.z-r.z);let u=Math.abs(h-c);u>Math.PI&&(u=2*Math.PI-u);const f=u/(Math.hypot(l.x-r.x,l.z-r.z)||1);return Math.min(e,Math.max(9,Math.sqrt(t/Math.max(f,1e-4))))});for(let r=0;r<2;r++)for(let a=n-1;a>=0;a--){const o=(a+1)%n,l=Math.hypot(i[o].x-i[a].x,i[o].z-i[a].z);s[a]=Math.min(s[a],Math.sqrt(s[o]**2+40*l))}return s}class R_{constructor(t,e,n,s,r,a){Object.assign(this,{t,P:e,V:n,id:s,skill:a,s:0,lap:0,lane:r,want:r,v:0,spin:0,boost:0,item:0,shield:0,x:0,z:0,y:0,a:0,steer:0,think:Math.random()*3,wob:Math.random()*9}),this.n=e.length}get prog(){return this.lap*this.n+this.s}at(t,e=0){const n=this.n,s=Math.floor(t),r=t-s,a=this.P[(s%n+n)%n],o=this.P[((s+1)%n+n)%n],l=this.P[((s+2)%n+n)%n],c=Math.hypot(o.x-a.x,o.z-a.z)||1,h=Math.atan2(o.x-a.x,o.z-a.z);let f=Math.atan2(l.x-o.x,l.z-o.z)-h;f>Math.PI&&(f-=2*Math.PI),f<-Math.PI&&(f+=2*Math.PI);const d=h+f*r;return{x:a.x+(o.x-a.x)*r+Math.cos(d)*e,z:a.z+(o.z-a.z)*r-Math.sin(d)*e,y:a.y+(o.y-a.y)*r,h:d,l:c,bend:f}}hit(t=1.3){return this.spin>0||this.shield>0?!1:(this.spin=t,!0)}step(t,e,n){this.spin=Math.max(0,this.spin-t),this.boost=Math.max(0,this.boost-t),this.shield=Math.max(0,this.shield-t),this.think-=t;const s=(this.prog-e)*4,r=Tn(1-s/900,.84,1.13);let a=n?this.V[Math.floor(this.s)%this.n]*this.skill*r:0;this.boost>0&&(a=Math.max(a,40)),this.spin>0&&(a=3),this.v+=Tn(a-this.v,-40*t,17*t);const o=this.at(this.s);this.s+=this.v*t/o.l,this.s>=this.n&&(this.s-=this.n,this.lap++),this.s<0&&(this.s+=this.n,this.lap--),this.think<=0&&(this.think=1.5+Math.random()*3,this.want=(Math.random()-.5)*5),this.lane+=Tn(this.want-this.lane,-2.2*t,2.2*t);const l=this.at(this.s,this.lane),c=this.t.surface(l.x,l.z,l.y+1.6,{}).h;let h=l.h-this.a;for(;h>Math.PI;)h-=2*Math.PI;for(;h<-Math.PI;)h+=2*Math.PI;this.x=l.x,this.z=l.z,this.y+=(c-this.y)*Math.min(1,t*14),Math.abs(c-this.y)>3&&(this.y=c),this.steer+=(Tn(h*4+l.bend*2.5,-1,1)-this.steer)*Math.min(1,t*8),this.a+=h*Math.min(1,t*9),this.speed=this.v}}const Hh=[{id:"mill",name:"Mill Street Dash",icon:"🏘️",laps:3,blurb:"Past the Del Oro, down to Lola’s corner and back by the Holbrooke.",pts:[[2,-30],[-23,137],[-146,290],[-232,226],[-143,-77]]},{id:"freeway",name:"Golden Center Zoomies",icon:"🛣️",laps:1,blurb:"Flat-out down the freeway, then home along Auburn Street.",pts:[[79,-71],[341,-110],[230,100],[107,260],[-125,500],[-262,684],[-393,1268],[85,1788],[263,2032],[377,1965],[81,1053],[105,224]]},{id:"mine",name:"Gold Rush Run",icon:"⛏️",laps:1,blurb:"Up the hill to Empire Mine, then plunge back down Colfax Highway.",pts:[[113,351],[81,1053],[978,1160],[1363,1211],[1315,945],[1137,831],[759,476],[737,313],[153,230]]},{id:"fair",name:"Fairgrounds Fling",icon:"🎡",laps:1,blurb:"Out past the pines, round the fairgrounds and over the Brighton bridge.",pts:[[-299,609],[-591,1035],[-800,1175],[-1269,1533],[-1330,1290],[-1150,1130],[-1103,983],[-900,640],[-523,466],[-433,516]]}];class C_{constructor(t,e=420){this.n=e,this.i=0,this.p=new Float32Array(e*3).fill(-9999),this.c=new Float32Array(e*4),this.s=new Float32Array(e),this.d=Array.from({length:e},()=>({life:0}));const n=this.g=new Se;n.setAttribute("position",new be(this.p,3)),n.setAttribute("col",new be(this.c,4)),n.setAttribute("size",new be(this.s,1));const s=new _n({transparent:!0,depthWrite:!1,uniforms:{h:{value:800}},vertexShader:"attribute vec4 col; attribute float size; varying vec4 v; uniform float h; void main(){ v=col; vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(180.,size*h/-q.z); }",fragmentShader:"varying vec4 v; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(v.rgb,v.a*smoothstep(.5,.12,d)); }"});this.m=s;const r=new Sh(n,s);r.frustumCulled=!1,t.add(r)}add(t,e,n,s,r,a,o,l,c,h,u,f=.6,d=1.5,g=0){const M=this.i=(this.i+1)%this.n;Object.assign(this.d[M],{life:l,max:l,vx:s,vy:r,vz:a,size:o,a:f,grow:d,grav:g}),this.p.set([t,e,n],M*3),this.c.set([c,h,u,f],M*4),this.s[M]=o}update(t){for(let e=0;e<this.n;e++){const n=this.d[e];if(n.life<=0)continue;if(n.life-=t,n.life<=0){this.p[e*3+1]=-9999;continue}n.vy-=n.grav*t,this.p[e*3]+=n.vx*t,this.p[e*3+1]+=n.vy*t,this.p[e*3+2]+=n.vz*t;const s=n.life/n.max;this.c[e*4+3]=n.a*s,this.s[e]=n.size*(1+(1-s)*n.grow)}for(const e of["position","col","size"])this.g.attributes[e].needsUpdate=!0}}class P_{constructor(t,e=34){const n=Bi(li(128,128,r=>{r.fillStyle="#fff",r.beginPath(),r.ellipse(64,84,27,22,0,0,7),r.fill();for(const[a,o]of[[26,54],[49,30],[79,30],[102,54]])r.beginPath(),r.ellipse(a,o,11,15,0,0,7),r.fill()}),!1),s=new Yn(2.3,3.6).rotateX(-Math.PI/2).rotateY(Math.PI);this.n=e,this.m=new Pi(s,new Ke({map:n,transparent:!0,depthWrite:!1,color:16777215,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-6,fog:!1}),e),this.m.frustumCulled=!1,this.m.visible=!1,t.add(this.m),this.o=new Ce,this.c=new Ft;for(let r=0;r<e;r++)this.m.setColorAt(r,this.c)}show(t,e,n,s,r,a="#ff5fa2"){this.m.visible=!0;const o=t.length,l=this.o;let c=0;for(let h=2;c<this.n&&h<60;h+=2){let u=e+h;if(n)u%=o;else if(u>=o-1)break;const f=t[u],d=t[n?(u+1)%o:u+1],g=Math.atan2(d.x-f.x,d.z-f.z),M=c%2?.65:-.65,m=f.x+Math.cos(g)*M,p=f.z-Math.sin(g)*M,S=1+.25*Math.max(0,Math.sin(s*7-c*.55)),w=r.surface(m,p,f.y+1.6,{}).h,b=Math.hypot(d.x-f.x,d.z-f.z)||1;l.position.set(m,w+.13,p),l.rotation.set(-Math.atan2(d.y-f.y,b),g,0,"YXZ"),l.scale.setScalar(S),l.updateMatrix(),this.m.setMatrixAt(c,l.matrix),this.m.setColorAt(c,this.c.set(a)),c++}this.m.count=c,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}hide(){this.m.visible=!1}}class L_{constructor(t,e=500){this.n=e,this.i=0,this.p=new Float32Array(e*18);const n=this.g=new Se;n.setAttribute("position",new be(this.p,3));const s=new ie(n,new Ke({color:1709336,transparent:!0,opacity:.45,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-4,side:We}));s.frustumCulled=!1,t.add(s),this.last={}}lift(){this.last={}}mark(t,e,n,s,r){const o=Math.cos(r)*.13,l=-Math.sin(r)*.13,c=[e+o,n,s+l],h=[e-o,n,s-l],u=this.last[t];if(this.last[t]=[c,h],!u||Math.hypot(u[0][0]-c[0],u[0][2]-c[2])>4)return;const f=this.i=(this.i+1)%this.n;this.p.set([...u[0],...u[1],...c,...u[1],...h,...c],f*18),this.g.attributes.position.needsUpdate=!0}}class I_{constructor(t,e=1600){const n=new Float32Array(e*3);for(let r=0;r<e*3;r++)n[r]=Math.random()*60;const s=new Se;s.setAttribute("position",new be(n,3)),this.u={c:{value:new W},t:{value:0},h:{value:800}},this.o=new Sh(s,new _n({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"uniform vec3 c; uniform float t,h; void main(){ vec3 p=position; p.y-=t*3.2; p.x+=sin(t*.8+position.z)*1.2+t*.7; p=mod(p-c,60.)-30.+c; vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(16.,h*.075/-q.z); }",fragmentShader:"void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,1.,1.,.85*smoothstep(.5,.1,d)); }"})),this.o.frustumCulled=!1,t.add(this.o)}}const mn={steer:0,gas:0,brake:0,drift:!1,zoom:!1},Bn=new Set,us=new Set,$c={};let Xr=0,sn={},Qr=!1,jc=!1;const Zc={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",Space:"drift",ShiftLeft:"zoom",ShiftRight:"zoom",KeyX:"zoom"},D_=()=>Qr;function U_(i){sn=i,addEventListener("keydown",a=>{if(a.metaKey||a.ctrlKey||a.altKey||(/^(Arrow|Space)/.test(a.code)&&a.preventDefault(),a.repeat))return;Bn.add(Zc[a.code]);const o={KeyB:"bark",KeyE:"bark",KeyZ:"bark",KeyR:"reset",KeyP:"pause",Escape:"pause",KeyM:"mute"}[a.code];o&&sn[o]?.();const l={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down",Enter:"ok",Space:"ok"}[a.code];l&&sn.nav?.(l)&&a.preventDefault()}),addEventListener("keyup",a=>Bn.delete(Zc[a.code])),addEventListener("blur",()=>{Bn.clear(),us.clear(),Xr=0,document.querySelectorAll("#pads .on").forEach(a=>a.classList.remove("on"))}),addEventListener("pointerdown",a=>{a.pointerType==="touch"&&!Qr&&(Qr=!0,document.body.classList.add("touching"),sn.touch?.())},!0),addEventListener("contextmenu",a=>a.preventDefault());const t=document.getElementById("stick"),e=t.firstElementChild;let n=null,s=0;const r=a=>{Xr=Math.max(-1,Math.min(1,a)),e.style.setProperty("--x",Xr)};t.addEventListener("pointerdown",a=>{a.preventDefault(),n=a.pointerId,t.setPointerCapture(n);const o=e.getBoundingClientRect();s=a.clientX>o.left&&a.clientX<o.right&&a.clientY>o.top-30?o.left+o.width/2:a.clientX,r((a.clientX-s)/55)}),t.addEventListener("pointermove",a=>{a.pointerId===n&&r((a.clientX-s)/55)});for(const a of["pointerup","pointercancel"])t.addEventListener(a,o=>{o.pointerId===n&&(n=null,r(0))});for(const a of document.querySelectorAll("#pads button")){const o=a.dataset.k;a.addEventListener("pointerdown",l=>{l.preventDefault(),a.setPointerCapture(l.pointerId),a.classList.add("on"),o==="bark"?sn.bark?.():us.add(o)});for(const l of["pointerup","pointercancel"])a.addEventListener(l,()=>{a.classList.remove("on"),us.delete(o)})}}function N_(){let i=(Bn.has("l")?1:0)-(Bn.has("r")?1:0)-Xr,t=Bn.has("u")?1:0,e=Bn.has("d")||us.has("brake")?1:0,n=Bn.has("drift")||us.has("drift"),s=Bn.has("zoom")||us.has("zoom");Qr&&!jc&&!e&&(t=1);const r=[...navigator.getGamepads?.()||[]].find(a=>a&&a.connected);if(r){const a=h=>r.buttons[h]?.pressed||r.buttons[h]?.value>.4,o=r.axes[0]||0,l=r.axes[1]||0;r.buttons.some(h=>h.pressed)&&(jc=!0),Math.abs(o)>.14&&(i-=Math.sign(o)*(Math.abs(o)-.14)/.86),a(14)&&(i+=1),a(15)&&(i-=1),t=Math.max(t,r.buttons[7]?.value||0,a(0)?1:0),e=Math.max(e,r.buttons[6]?.value||0,a(1)?1:0),n||=a(5)||a(4),s||=a(2);const c=(h,u,f)=>{u&&!$c[h]&&f(),$c[h]=u};c("y",a(3),()=>sn.bark?.()),c("st",a(9),()=>sn.pause?.()),c("bk",a(8),()=>sn.reset?.()),c("ok",a(0),()=>sn.nav?.("ok")),c("l",a(14)||o<-.6,()=>sn.nav?.("left")),c("r",a(15)||o>.6,()=>sn.nav?.("right")),c("u",a(12)||l<-.6,()=>sn.nav?.("up")),c("d",a(13)||l>.6,()=>sn.nav?.("down"))}return mn.steer=Math.max(-1,Math.min(1,i)),mn.gas=t,mn.brake=e,mn.drift=n,mn.zoom=s,mn}let qt,wi,Li,si,ei,yl=localStorage.getItem("bk-mute")==="1",Gh="day",qr;const Ii=()=>yl;function bl(i){yl=i,localStorage.setItem("bk-mute",i?"1":"0"),wi&&wi.gain.setTargetAtTime(i?0:.8,qt.currentTime,.05)}function F_(i){qt&&(i?qt.suspend():qt.resume())}function Go(){if(qt){qt.resume();return}const i=window.AudioContext||window.webkitAudioContext;if(!i)return;qt=new i,wi=qt.createGain(),wi.gain.value=yl?0:.8;const t=qt.createDynamicsCompressor();wi.connect(t).connect(qt.destination),Li=qt.createGain(),Li.gain.value=.34,Li.connect(wi),si=qt.createGain(),si.gain.value=.7,si.connect(wi),qr=qt.createBuffer(1,qt.sampleRate,qt.sampleRate);const e=qr.getChannelData(0);for(let u=0;u<e.length;u++)e[u]=Math.random()*2-1;const n=qt.createBiquadFilter();n.type="lowpass",n.frequency.value=500;const s=qt.createGain();s.gain.value=0,n.connect(s).connect(si);const r=qt.createOscillator(),a=qt.createOscillator();r.type="sawtooth",a.type="square";const o=qt.createGain();o.gain.value=.5,r.connect(n),a.connect(o).connect(n),r.start(),a.start();const l=qt.createBufferSource();l.buffer=qr,l.loop=!0;const c=qt.createBiquadFilter();c.type="bandpass",c.frequency.value=1500,c.Q.value=1.4;const h=qt.createGain();h.gain.value=0,l.connect(c).connect(h).connect(si),l.start(),ei={a:r,b:a,f:n,g:s,ng:h,nf:c},Ne=qt.currentTime+.1,setInterval(W_,60)}function z_(i,t,e,n,s){if(!ei)return;const r=qt.currentTime,a=Math.abs(i),o=46+a*3.1+a%11*3.2;ei.a.frequency.setTargetAtTime(o,r,.05),ei.b.frequency.setTargetAtTime(o*.5,r,.05),ei.f.frequency.setTargetAtTime(260+a*24+t*340,r,.08),ei.g.gain.setTargetAtTime(n?.085+t*.05:0,r,.08),ei.nf.frequency.setTargetAtTime(e?1900:420,r,.05),ei.ng.gain.setTargetAtTime(n?e?.16:s?Math.min(.2,a*.009):Math.min(.05,a*.0012):0,r,.06)}function Ue(i,t,e,n="sine",s=.3,r=0,a=si){if(!qt)return;const o=qt.currentTime+r,l=qt.createOscillator(),c=qt.createGain();l.type=n,l.frequency.setValueAtTime(i,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+e),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(s,o+.008),c.gain.exponentialRampToValueAtTime(.001,o+e),l.connect(c).connect(a),l.start(o),l.stop(o+e+.02)}function Di(i,t,e,n=0,s="bandpass",r=si,a){if(!qt)return;const o=a??qt.currentTime+n,l=qt.createBufferSource(),c=qt.createBiquadFilter(),h=qt.createGain();l.buffer=qr,c.type=s,c.frequency.value=t,h.gain.setValueAtTime(e,o),h.gain.exponentialRampToValueAtTime(.001,o+i),l.connect(c).connect(h).connect(r),l.start(o,Math.random()*.5),l.stop(o+i+.02)}function Vo(i=!1,t=1){if(qt)for(let e=0;e<(i?3:2);e++){const n=qt.currentTime+e*.17,s=qt.createOscillator(),r=qt.createGain(),a=t*(i?.72:1)*(1-e*.06);s.type="sawtooth",s.frequency.setValueAtTime(330*a,n),s.frequency.exponentialRampToValueAtTime(760*a,n+.035),s.frequency.exponentialRampToValueAtTime(250*a,n+.13),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(i?.75:.5,n+.012),r.gain.exponentialRampToValueAtTime(.001,n+.15);for(const[o,l]of[[950*a,4],[1900*a,6]]){const c=qt.createBiquadFilter();c.type="bandpass",c.frequency.value=o,c.Q.value=l,s.connect(c).connect(r)}r.connect(si),s.start(n),s.stop(n+.17),Di(.07,1300,.22,e*.17)}}const ae={treat:i=>Ue(660*2**(i%8/12*2),990*2**(i%8/12*2),.11,"triangle",.22),gold:()=>[0,4,7,12,16].forEach((i,t)=>Ue(523*2**(i/12),523*2**(i/12),.3,"triangle",.22,t*.07)),item:()=>[0,7,12].forEach((i,t)=>Ue(440*2**(i/12),440*2**(i/12),.16,"square",.09,t*.06)),bump:i=>{Ue(150,50,.18,"sine",.55*i+.1),Di(.14,700,.4*i)},hop:()=>Ue(240,420,.1,"sine",.16),charge:()=>Ue(880,1320,.12,"triangle",.16),turbo:()=>{Di(.6,1100,.4),Ue(200,900,.4,"sawtooth",.1)},land:()=>{Ue(110,45,.2,"sine",.5),Di(.12,500,.25)},count:i=>Ue(i?880:440,i?880:440,i?.55:.2,"square",.16),honk:()=>{Ue(392,392,.22,"square",.08),Ue(494,494,.22,"square",.08)},boop:()=>{Ue(900,1700,.1,"sine",.25),Ue(1500,900,.12,"sine",.2,.09)},spin:()=>Ue(900,160,.6,"triangle",.22),ui:()=>Ue(620,740,.06,"triangle",.12),bad:()=>Ue(260,120,.4,"square",.12),win:()=>[0,4,7,12,7,12,16,19].forEach((i,t)=>Ue(392*2**(i/12),392*2**(i/12),.32,"triangle",.25,t*.11))},Kc=new Map;let Ne=0,ni=0;function ti(i,t,e,n=.994){const s=i+"|"+n;let r=Kc.get(s);if(!r){const l=qt.sampleRate,c=Math.round(l/(440*2**((i-69)/12))),h=l*.9|0;r=qt.createBuffer(1,h,l);const u=r.getChannelData(0);for(let f=0;f<c;f++)u[f]=Math.random()*2-1;for(let f=c;f<h;f++)u[f]=(u[f-c]+u[f-c+1<f?f-c+1:f-c])*.5*n;for(let f=0;f<400;f++)u[h-1-f]*=f/400;Kc.set(s,r)}const a=qt.createBufferSource(),o=qt.createGain();a.buffer=r,o.gain.value=e,a.connect(o).connect(Li),a.start(t)}function O_(i){Gh=i,ni=0}const B_=[[43,0],[43,0],[48,0],[43,0],[43,0],[40,1],[45,1],[50,0],[43,0],[43,0],[48,0],[48,0],[43,0],[50,0],[43,0],[50,0]],k_=[0,2,1,4,0,2,1,3],H_=[7,9,11,14,16,14,11,9,7,4,2,4,7,7,null,null],G_=[[7,3],[5,1],[4,2],[2,2],[0,2],[2,2],[4,2],[0,2],[2,1],[4,1],[5,1],[2,1],[4,3],[2,1],[0,2],[-1,2],[0,4]],ta=[];for(const i of[0,1])for(const[t,e]of G_){ta.push(t);for(let n=1;n<e;n++)ta.push(null)}const V_=[48,48,48,43,48,43,48,48];function W_(){if(qt.state==="running")for(Ne<qt.currentTime-.5&&(Ne=qt.currentTime+.05);Ne<qt.currentTime+.2;){if(Gh==="xmas"){const i=ni%ta.length,t=ta[i],e=V_[(i>>2)%8];t!=null&&(ti(72+t,Ne,.5,.997),ti(84+t,Ne,.2,.998)),i%4===0&&ti(e-12,Ne,.7),i%2&&Di(.05,7500,.16,0,"highpass",Li,Ne),ti(e+[0,7,4,7][i%4],Ne,.2),Ne+=.165}else{const i=ni%2?.115:.135,t=(ni>>3)%16,e=ni%8,[n,s]=B_[t];if(ti(n+[12,s?15:16,19,24,24][k_[e]]+0,Ne,.34,.991),e===0&&ti(n-12,Ne,.8,.996),e===4&&ti(n-5,Ne,.65,.996),e%4===2&&Di(.06,3200,.24,0,"bandpass",Li,Ne),e%2&&Di(.025,8e3,.07,0,"highpass",Li,Ne),(ni>>7)%2&&e%2===0){const a=H_[((ni>>1)+t*3)%16];a!=null&&ti(n%12+72+(s&&a%12===4?a-1:a)%17,Ne,.3,.996)}Ne+=i}ni++}}const Vt=i=>document.getElementById(i),Jc="/bean-kart/",Ui=(i,t,e)=>Math.max(t,Math.min(e,i)),on=(i,t,e)=>i+(t-i)*e,ys=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i},Wo=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`,Ae={get(i,t){try{return JSON.parse(localStorage.getItem("bk-"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("bk-"+i,JSON.stringify(t))}catch{}}},Wn=new s_({canvas:Vt("c"),antialias:!0,powerPreference:"high-performance"});Wn.toneMapping=ih;Wn.shadowMap.enabled=!0;Wn.shadowMap.type=nh;let Hs=Math.min(devicePixelRatio||1,2);const we=new Bu,Re=new dn(62,1,.5,4200);we.fog=new ul(16777215,200,1500);const Yr=new _d(16777215,8947814,1),cn=new Md(16777215,3);cn.castShadow=!0;cn.shadow.mapSize.set(2048,2048);Object.assign(cn.shadow.camera,{left:-75,right:75,top:75,bottom:-75,near:10,far:420});cn.shadow.bias=-6e-4;cn.shadow.normalBias=.06;we.add(Yr,cn,cn.target);const Xo=M_(we);function qo(){Wn.setPixelRatio(Hs),Wn.setSize(innerWidth,innerHeight,!1),Re.aspect=innerWidth/innerHeight,Re.updateProjectionMatrix();const i=innerHeight*Hs/(2*Math.tan(Re.fov*Math.PI/360));En&&(En.m.uniforms.h.value=tr.u.h.value=i)}let yt,bn,Vh,ii,U,En,ds,ps,tr,Wh,er=Ae.get("theme","day"),Nt=null,Pn=!1,Vi=!0,Me=0;const Xh={},wt={bark:0,barkCd:0,shake:0,camA:0,camY:0,camD:6,look:new W,slow:0},Xe=new _e;we.add(Xe);function Yo(i){er=i,Ae.set("theme",i);const t=Ml[i],e=Xo.u;e.top.value.set(t.top),e.mid.value.set(t.mid),e.low.value.set(t.low),e.sunC.value.set(t.sun),e.sun.value.set(...t.dir).normalize(),e.stars.value=t.snow,cn.color.set(t.sun),cn.intensity=t.sunI,Yr.color.set(t.hemi),Yr.groundColor.set(t.ground),Yr.intensity=t.hemiI,we.fog.color.set(t.fog),we.fog.near=t.near,we.fog.far=t.far,Wn.toneMappingExposure=t.exp,ci.snow.value=t.snow,bn.facadeMats.forEach(n=>{n.emissiveIntensity=t.win}),bn.paneMat.emissiveIntensity=t.win>.5?.85:0,bn.lampGlow.color.set(t.win>.5?16768922:16051936),bn.setBulbs(!!t.snow),bn.xmasTree.visible=!!t.snow,tr.o.visible=!!t.snow,O_(i)}async function X_(){let i=0;const t=o=>{Vt("loadText").textContent=o+"…",i++,Vt("bar").firstElementChild.style.width=Math.min(100,i*13)+"%"};t("Fetching the map of Grass Valley");const e=async(o,l)=>{const c=await fetch(Jc+"data/"+o);if(!c.ok)throw new Error(`${o}: ${c.status}`);return c[l]()},[n,s,r,a]=await Promise.all([e("town.json","json"),e("height.bin","arrayBuffer"),e("far.bin","arrayBuffer"),e("trees.bin","arrayBuffer")]);yt=new a_(n,new Int16Array(s),new Uint16Array(a)),bn=await __(we,yt,Jc+"data/ground.jpg",new Int16Array(r),t),t("Polishing the Del Oro"),await new Promise(o=>setTimeout(o)),Vh=y_(yt,bn,we),t("Fluffing the dog"),await new Promise(o=>setTimeout(o)),En=new C_(we),ds=new P_(we),ps=new L_(we),tr=new I_(we),ii=kh("bean",!0),we.add(ii.root),U=new T_(yt),Wh=q_(),yt.ramps=[],Yo(Ml[er]?er:"day"),addEventListener("resize",qo),qo(),U_({bark:sx,reset:El,pause:()=>{Nt&&!Nt.over&&(Pn?$h():Xa())},mute:()=>bl(!Ii()),nav:Y_,touch:()=>{Nt&&!Vi&&(Vt("touch").hidden=!1)}}),Vt("btnPause").onclick=Xa,document.addEventListener("visibilitychange",()=>{document.hidden&&!window.__bk&&Nt&&!Pn&&!Nt.over&&Xa(),F_(document.hidden)}),addEventListener("pointerdown",()=>Go(),{once:!0}),addEventListener("keydown",()=>Go(),{once:!0}),Xn(),Wn.compile(we,Re),nr=performance.now(),requestAnimationFrame(sf),Vt("load").classList.add("done"),setTimeout(()=>Vt("load").remove(),600),new URLSearchParams(location.search).has("debug")&&(window.__bk={town:yt,kart:U,S:wt,cam:Re,scene:we,renderer:Wn,begin:lr,setTheme:Yo,get mode(){return Nt},tick:(o,l)=>{for(let c=0;c<o;c++)Jo(1/60,l)},LANDMARKS:pn,input:mn,hold:o=>{Pn=o,wt.snap=!0,Qo(1/60),tl=1,nf(1)},auto:o=>{for(let l=0;l<o*60;l++){const c=Nt.mapPath(),h=Nt.rivals?Nt.idx:Nt.ri;let u=0,f=1,d=0;if(c){const g=h+2+Math.floor(Math.abs(U.speed)/9),M=c[Nt.rivals?g%c.length:Math.min(c.length-1,g)],m=ys(Math.atan2(M.x-U.x,M.z-U.z)-U.a);u=m*2.4;const p=Math.abs(m)>.5?12:Math.abs(m)>.22?20:34;f=U.speed<p?1:0,d=U.speed>p+4?1:0}if(Jo(1/60,{steer:Ui(u,-1,1),gas:f,brake:d,drift:!1,zoom:!1}),Nt?.over)break}return{x:U.x,z:U.z,v:U.speed,prog:Nt.prog,lap:Nt.lap,place:Nt.place,time:Nt.time,over:Nt.over}},frame:()=>Qo(1/60)})}function q_(){return li(yt.w/2,yt.h/2,i=>{i.fillStyle="#6f8f54",i.fillRect(0,0,9999,9999),i.setTransform(.5,0,0,.5,-yt.x0/2,-yt.z0/2),i.lineCap=i.lineJoin="round",i.strokeStyle="#4c94a8",i.lineWidth=6;for(const t of yt.creeks)i.beginPath(),t.p.forEach(e=>i.lineTo(...e)),i.stroke();i.fillStyle="#4c94a8";for(const t of yt.ponds)i.beginPath(),t.p.forEach(e=>i.lineTo(...e)),i.fill();i.fillStyle="#c9b48e";for(const t of yt.buildings)i.fillStyle=t.lm?"#b5563f":"#cbb995",i.beginPath(),t.p.forEach(e=>i.lineTo(...e)),i.fill();for(const t of[...yt.ways].sort((e,n)=>e.w-n.w))i.strokeStyle=t.c==="motorway"?"#f3b23c":t.c==="service"?"#ddd6c4":"#fffaf0",i.lineWidth=t.w,i.beginPath(),t.n.forEach(e=>i.lineTo(...yt.nodes[e])),i.stroke()})}function Ts(i,{dim:t=!0,back:e=null}={}){const n=Vt("menu");n.innerHTML=i,n.className="on"+(t?" dim":""),Vi=!0,n.scrollTop=0,Vt("touch").hidden=!0;for(const s of n.querySelectorAll("button"))s.addEventListener("click",()=>ae.ui());return Sl(n.querySelector(".sel")||n.querySelector("button"),!0),n}function qh(){Vt("menu").className="",Vt("menu").innerHTML="",Vi=!1,Vt("touch").hidden=!D_()}function Sl(i,t){document.querySelectorAll("#menu .focus").forEach(e=>e.classList.remove("focus")),i&&(i.focus({preventScroll:t}),t||i.classList.add("focus"))}function Y_(i){if(!Vi)return!1;const t=[...Vt("menu").querySelectorAll("button")],e=t.includes(document.activeElement)?document.activeElement:t[0];if(!e)return!0;if(i==="ok")return e.click(),!0;const n=e.getBoundingClientRect(),s=n.left+n.width/2,r=n.top+n.height/2;let a=null,o=1e9;for(const l of t){if(l===e)continue;const c=l.getBoundingClientRect(),h=c.left+c.width/2-s,u=c.top+c.height/2-r,[f,d]=i==="left"?[-h,u]:i==="right"?[h,u]:i==="up"?[-u,h]:[u,h];if(f<8)continue;const g=f+Math.abs(d)*2.2;g<o&&(o=g,a=l)}return Sl(a||e),!0}const $o={race:{icon:"🏁",name:"Grand Prix",text:"Race Tiger, Major the Bear and the gang on four real street circuits."},pasty:{icon:"🥟",name:"Pasty Express",text:"Deliver hot Cornish pasties across town before the clock runs out."},sniff:{icon:"🐾",name:"Sniff Around",text:"Explore freely. Find 18 landmarks, 50 golden bones and a lot of squirrels."}},jo={pup:["Puppy",.84],good:["Good Dog",.95],wild:["Zoomies!",1.05]},Ve={mode:"race",course:Ae.get("course","mill"),diff:Ae.get("diff","good")};function Xn(){Kh();const i=Ae.get("stamps",[]).length,t=Ts(`<div class="logo"><span>BEAN</span><span>KART</span></div><p class="sub">One very fluffy dog. One real town: Grass Valley, California.</p><div class="gap"></div>
    <div class="row">${Object.entries($o).map(([e,n])=>`<button class="pick" data-m="${e}"><em>${n.icon}</em><b>${n.name}</b><small>${n.text}</small></button>`).join("")}</div>
    <div class="row"><button class="go alt" data-p>📖 Passport ${i}/${pn.length}</button><button class="go alt" data-mute>${Ii()?"🔇 Sound off":"🔊 Sound on"}</button><button class="go alt" data-home>🐴 Arcade</button></div>
    <p class="keys"><kbd>↑↓←→</kbd> / <kbd>WASD</kbd> drive · <kbd>Space</kbd> drift · <kbd>Shift</kbd> zoomies · <kbd>B</kbd> bark / use item · <kbd>R</kbd> reset · <kbd>P</kbd> pause</p>
    <p class="credit">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> · Elevation: Mapzen/AWS Terrain Tiles, USGS 3DEP</p>`,{dim:!1});t.classList.add("title"),t.querySelectorAll("[data-m]").forEach(e=>{e.onclick=()=>{Ve.mode=e.dataset.m,Yh()}}),t.querySelector("[data-p]").onclick=$_,t.querySelector("[data-home]").onclick=()=>{location.href="/arcade/"},t.querySelector("[data-mute]").onclick=e=>{bl(!Ii()),e.currentTarget.textContent=Ii()?"🔇 Sound off":"🔊 Sound on"}}function Yh(){const i=Ve.mode==="race",t=Ae.get("best",{}),e=Ts(`<h1>${$o[Ve.mode].icon} ${$o[Ve.mode].name}</h1>
    ${i?`<div class="row">${Hh.map(s=>`<button class="pick ${s.id===Ve.course?"sel":""}" data-c="${s.id}"><em>${s.icon}</em><b>${s.name}</b><small>${s.blurb}<br>${s.laps>1?s.laps+" laps":"1 big lap"}${t[s.id]?` · Best ${Wo(t[s.id])}`:""}</small></button>`).join("")}</div><div class="row">${Object.entries(jo).map(([s,r])=>`<button class="chip ${s===Ve.diff?"sel":""}" data-d="${s}">${r[0]}</button>`).join("")}</div>`:`<p class="sub">${Ve.mode==="pasty"?`Follow the paw prints to each customer. Every delivery buys more time. Best: $${Ae.get("pasty",0)}`:"No clock, no rivals. Bark at squirrels, hit the ramps and fill your passport."}</p>`}
    <div class="row">${Object.entries(Ml).map(([s,r])=>`<button class="chip ${s===er?"sel":""}" data-t="${s}">${r.icon} ${r.name}</button>`).join("")}</div>
    <div class="row"><button class="go alt" data-b>← Back</button><button class="go" data-go>GO!</button></div>`,{back:Xn}),n=(s,r)=>{e.querySelectorAll(s).forEach(a=>a.classList.toggle("sel",a===r))};e.querySelectorAll("[data-c]").forEach(s=>{s.onclick=()=>{Ve.course=s.dataset.c,Ae.set("course",Ve.course),n("[data-c]",s)}}),e.querySelectorAll("[data-d]").forEach(s=>{s.onclick=()=>{Ve.diff=s.dataset.d,Ae.set("diff",Ve.diff),n("[data-d]",s)}}),e.querySelectorAll("[data-t]").forEach(s=>{s.onclick=()=>{Yo(s.dataset.t),n("[data-t]",s)}}),e.querySelector("[data-b]").onclick=Xn,e.querySelector("[data-go]").onclick=()=>lr(Ve.mode),Sl(e.querySelector("[data-go]"),!0)}function $_(){const i=Ae.get("stamps",[]),t=Ts(`<h1>📖 Grass Valley Passport</h1><p class="sub">${i.length} of ${pn.length} landmarks · ${Ae.get("bones",[]).length} of 50 golden bones · ${Ae.get("boops",0)} squirrels booped</p><div class="stamps">${pn.map(e=>`<div class="stamp ${i.includes(e.id)?"":"no"}"><em>${i.includes(e.id)?e.icon:"❔"}</em>${e.name}</div>`).join("")}</div><button class="go" data-b>Back</button>`,{back:Xn});t.querySelector("[data-b]").onclick=Xn}function Xa(){if(!Nt||Vi)return;Pn=!0;const i=Ts(`<h1>Paws.</h1><div class="row"><button class="go" data-r>Resume</button><button class="go alt" data-s>Restart</button><button class="go alt" data-m>${Ii()?"🔇 Sound off":"🔊 Sound on"}</button><button class="go alt" data-q>Quit</button></div><p class="keys"><kbd>Space</kbd> drift · <kbd>Shift</kbd> zoomies · <kbd>B</kbd> bark / use item · <kbd>R</kbd> back to the road<br>Gamepad: <kbd>A</kbd>/<kbd>RT</kbd> go · <kbd>B</kbd>/<kbd>LT</kbd> brake · <kbd>RB</kbd> drift · <kbd>X</kbd> zoomies · <kbd>Y</kbd> bark</p>`);i.querySelector("[data-r]").onclick=$h,i.querySelector("[data-s]").onclick=()=>lr(Nt.id),i.querySelector("[data-q]").onclick=Xn,i.querySelector("[data-m]").onclick=t=>{bl(!Ii()),t.currentTarget.textContent=Ii()?"🔇 Sound off":"🔊 Sound on"}}function $h(){Pn=!1,qh(),nr=performance.now()}let jh=0,ea=0;const Gn=(i,t)=>{const e=Vt(i);e.textContent!==t&&(e.textContent=t)};function rn(i,t=2){Vt("toast").textContent=i,Vt("toast").classList.add("on"),jh=t}function Ri(i){const t=Vt("big");t.textContent=i,t.classList.remove("bang"),t.offsetWidth,t.classList.add("bang")}function Zh(i){Vt("card").hidden=!1,Vt("card").innerHTML=`<em>${i.icon}</em><div><h3>${i.name}</h3><p>${i.fact}</p><q>${i.bean}</q></div>`,Vt("card").style.animation="none",Vt("card").offsetWidth,Vt("card").style.animation="",ea=9}function Kh(){Nt=null,Pn=!1,Xe.clear(),Object.values(Xh).forEach(i=>{i.root.visible=!1}),yt.ramps=[],ds.hide(),Vt("hud").hidden=!0,Vt("card").hidden=!0,ar.length=0,or.length=0,U.reset(2,-8,Math.PI),U.meter=50,wt.t0=Me}const ar=[],or=[],j_={ball:"🎾",mud:"💩",steak:"🥩",howl:"📣"};class Ci{constructor(t){this.id=t,this.time=0,this.treats=[],this.boxes=[],this.pads=[],this.muds=[],this.balls=[],this.combo=0,this.item=null,this.go=!0}straights(t,e=9){const n=[];for(let s=6;s<t.length-6;s+=3){const r=t[s-4],a=t[s],o=t[(s+e)%t.length],l=Math.atan2(a.x-r.x,a.z-r.z),c=Math.atan2(o.x-a.x,o.z-a.z);Math.abs(ys(c-l))<.09&&n.push(s)}return n}addTreats(t){const e=ca(!1,.5),n=e.children[0];this.tm=new Pi(n.geometry,n.material,t.length),this.tm.frustumCulled=!1,Xe.add(this.tm),this.treats=t.map(s=>({...s,t:0}))}addRamp(t,e,n,s=4,r=7,a=1.9){const o=yt.surface(t,e).h-.1,l={x:t,z:e,a:n,w:s,len:r,h:a,y:o};yt.ramps.push(l);const c=new Se,h=s/2,u=[[-h,0,0],[h,0,0],[h,a,r],[-h,a,r],[-h,-1,r],[h,-1,r],[-h,-1,0],[h,-1,0]],f=[[0,2,1],[0,3,2],[3,4,5],[3,5,2],[0,6,4],[0,4,3],[1,5,7],[1,2,5]];c.setAttribute("position",new oe(f.flat().flatMap(g=>u[g]),3)),c.setAttribute("uv",new oe(f.flat().flatMap(g=>[u[g][0]/s+.5,u[g][2]/r]),2)),c.computeVertexNormals();const d=new ie(c,Ci.rampMat||=new an({side:We,map:Bi(li(128,256,g=>{g.fillStyle="#d99a4e",g.fillRect(0,0,128,256),g.fillStyle="rgba(0,0,0,.18)";for(let M=0;M<256;M+=22)g.fillRect(0,M,128,3);g.fillStyle="#ff5fa2";for(const M of[20,100,180])g.beginPath(),g.moveTo(64,M),g.lineTo(112,M+46),g.lineTo(112,M+70),g.lineTo(64,M+26),g.lineTo(16,M+70),g.lineTo(16,M+46),g.fill()}),!1)}));return d.position.set(t,o,e),d.rotation.y=n,d.castShadow=d.receiveShadow=!0,Xe.add(d),l}addPad(t,e,n){const s=yt.surface(t,e).h,r=new ie(new Yn(3.4,5).rotateX(-Math.PI/2),Ci.padMat||=new Ke({transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-6,map:Bi(li(128,192,l=>{l.fillStyle="#ff2f86",l.fillRect(0,0,128,192),l.fillStyle="#ffe14d";for(const c of[10,70,130])l.beginPath(),l.moveTo(14,c),l.lineTo(64,c+32),l.lineTo(114,c),l.lineTo(114,c+20),l.lineTo(64,c+54),l.lineTo(14,c+20),l.fill()}),!0)})),a=yt.surface(t+Math.sin(n)*2,e+Math.cos(n)*2).h,o=yt.surface(t-Math.sin(n)*2,e-Math.cos(n)*2).h;r.position.set(t,s+.1,e),r.rotation.set(-Math.atan2(a-o,4),n,0,"YXZ"),Xe.add(r),this.pads.push({x:t,z:e,y:s,t:0})}common(t){const e=new Ce;this.tm&&(this.treats.forEach((n,s)=>{n.t>0&&(n.t-=t);const r=Math.abs(n.x-U.x)+Math.abs(n.z-U.z)<420;n.t>0||!r?e.scale.setScalar(0):(e.scale.setScalar(1),Math.hypot(n.x-U.x,n.z-U.z)<1.9&&Math.abs(n.y-U.y)<2.2&&(n.t=12,this.combo++,this.comboT=1.6,U.meter=Math.min(100,U.meter+5),ae.treat(this.combo),Ni(n.x,n.y+.8,n.z,6))),e.position.set(n.x,n.y+.75+Math.sin(Me*3+s)*.1,n.z),e.rotation.set(.35,Me*2.4+s*.3,.5),e.updateMatrix(),this.tm.setMatrixAt(s,e.matrix)}),this.tm.instanceMatrix.needsUpdate=!0),(this.comboT=(this.comboT||0)-t)<0&&(this.combo=0);for(const n of this.pads)n.t-=t,n.t<=0&&Math.hypot(n.x-U.x,n.z-U.z)<2.6&&Math.abs(n.y-U.y)<1.5&&(n.t=1,U.boost=Math.max(U.boost,1.3),ae.turbo(),wt.shake=.25);Ci.padMat&&(Ci.padMat.map.offset.y=Me*1.6%1)}}class na extends Ci{constructor(t){super("race"),this.c=Hh.find(m=>m.id===t);let e=yt.loop(this.c.pts);const n=e.length;let s=0,r=1e9;for(let m=-14;m<40;m++){let p=0;for(let S=-9;S<6;S++){const w=I=>e[((m+S+I)%n+n)%n],b=Math.atan2(w(1).x-w(0).x,w(1).z-w(0).z),L=Math.atan2(w(2).x-w(1).x,w(2).z-w(1).z);p+=Math.abs(ys(L-b))}p<r&&(r=p,s=(m+n)%n)}e=[...e.slice(s),...e.slice(0,s)],this.P=e,this.n=n,this.V=A_(e);const a=jo[Ve.diff][1],o=[[-8.4,1.7],[-6.9,-1.7],[-5.4,1.7],[-3.9,-1.7],[-2.4,1.7]],l=["griff","nugget","major","pinky","tiger"];this.rivals=l.map((m,p)=>{const S=new R_(yt,e,this.V,m,o[p][1],a*(Bo[m].speed||1)*(1+(p-2)*.008));S.lap=-1,S.s=n+o[p][0],S.step(0,0,!1);const w=S.at(S.s,S.lane);S.a=w.h,S.y=yt.surface(w.x,w.z,w.y+1.6).h;const b=Xh[m]||=kh(m);return b.root.parent||we.add(b.root),b.root.visible=!0,S.m=b,S});const c=this.rivals[0].at(n-10,-1.7);U.reset(c.x,c.z,c.h,c.y+1.6),this.idx=n-10,this.lap=-1,this.go=!1,this.count=3.9,this.lost=0;const h=(m,p)=>{const S=this.rivals[0].at(m,p);return{x:S.x,z:S.z,y:yt.surface(S.x,S.z,S.y+1.6).h,a:S.h}},u=Vn(t.length*77+n),f=[];for(let m=12;m<n-8;m+=21){const p=(u()-.5)*5,S=(u()-.5)*5;for(let w=0;w<5;w++)f.push(h(m+w*1.2,on(p,S,w/4)))}this.addTreats(f);for(let m=30;m<n-14;m+=Math.max(48,Math.round(n/9)))for(const p of[-2.6,0,2.6]){const S=h(m,p),w=Zo();w.position.set(S.x,S.y+1,S.z),Xe.add(w),this.boxes.push({...S,m:w,t:0})}const d=this.straights(e).filter(m=>m>16&&m<n-24);let g=-99,M=0;for(const m of d){if(m-g<34)continue;g=m;const p=h(m,(M%4<2?1:-1)*2);M++%2?this.addPad(p.x,p.z,p.a):Math.abs(e[m].y-e[(m+6)%n].y)<1.6&&this.addRamp(p.x,p.z,p.a,3.6,6,1.5)}this.gate(),this.finish=[],this.place=6}gate(){const t=this.rivals[0].at(0,0),e=new _e,n=new Yt;for(const a of[-1,1])n.cyl(a*6.6,-1,0,.28,.28,8,"#e23b3b",10),n.ball(a*6.6,7.2,0,.55,"#ffc93c");for(let a=0;a<22;a++)for(let o=0;o<2;o++)n.box(-6.3+a*.6,.01,o*.6-.3,.6,.02,.6,(a+o)%2?"#111":"#fff");e.add(n.mesh(bn.plain,bn.glow));const s=Oh("🐾 "+this.c.name.toUpperCase()+" 🐾",13,1.7,{bg:"#e23b3b",fg:"#fff4dc",font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900});s.position.set(0,6,.05);const r=s.clone();r.rotation.y=Math.PI,r.position.z=-.05,e.add(s,r),e.position.set(t.x,yt.surface(t.x,t.z,t.y+1.6).h,t.z),e.rotation.y=t.h,Xe.add(e)}get prog(){return this.lap*this.n+this.idx+this.frac}update(t){const e=this.P,n=this.n;if(this.go)this.over||(this.time+=t);else{const f=Math.ceil(this.count);this.count-=t;const d=Math.ceil(this.count);d!==f&&d>0&&d<4&&(Ri(d),ae.count(!1)),this.count<=0&&(this.go=!0,Ri("ZOOM!"),ae.count(!0),Vo(!0),wt.bark=1,mn.gas&&this.rev>.1&&this.rev<1.1&&(U.boost=1,rn("Perfect start!"))),this.rev=mn.gas?(this.rev||0)+t:0}this.common(t),this.frac||=0;for(let f=0;f<12;f++){const d=e[(this.idx+1)%n],g=e[this.idx];if(Math.hypot(U.x-d.x,U.z-d.z)<Math.hypot(U.x-g.x,U.z-g.z))this.idx++,this.idx>=n&&(this.idx=0,this.lapDone());else break}let s=-1,r=14;for(let f=3;f<40;f++){const d=e[(this.idx+f)%n],g=Math.hypot(U.x-d.x,U.z-d.z);g<r&&(r=g,s=f)}if(s>0){const f=this.idx+s;f>=n&&this.lapDone(),this.idx=f%n}for(let f=0;f<3;f++){const d=(this.idx-1+n)%n;if(Math.hypot(U.x-e[d].x,U.z-e[d].z)<Math.hypot(U.x-e[this.idx].x,U.z-e[this.idx].z))this.idx===0&&this.lap--,this.idx=d;else break}const a=e[this.idx],o=e[(this.idx+1)%n],l=Math.atan2(o.x-a.x,o.z-a.z);this.frac=Ui(((U.x-a.x)*Math.sin(l)+(U.z-a.z)*Math.cos(l))/4,-.5,.99);const c=Math.hypot(U.x-a.x,U.z-a.z);this.lost=c>26||Math.abs(ys(U.a-l))>2.2&&U.speed>4?this.lost+t:0,Vt("wrong").classList.toggle("on",this.lost>1.2),this.lost>7&&c>50&&El(),ds.show(e,this.idx,!0,Me,yt);for(const f of this.rivals){f.step(t,this.prog,this.go),f.lap>=this.c.laps&&!f.done&&(f.done=this.time,this.over||this.finish.push({n:f.m.name,t:f.done,id:f.id}));const d=U.x-f.x,g=U.z-f.z,M=Math.hypot(d,g);if(M<2&&Math.abs(U.y-f.y)<1.6){const m=d/(M||1),p=g/(M||1);U.x=f.x+m*2,U.z=f.z+p*2,U.shield>0||U.zooming?f.hit(1)&&(ae.spin(),Ni(f.x,f.y+1,f.z,14)):(U.vx+=m*4,U.vz+=p*4,f.want=f.lane-Math.sign(m*Math.cos(f.a)-p*Math.sin(f.a)||1)*2,f.v*=.94,wt.bumpT>Me||(ae.bump(.4),wt.bumpT=Me+.3))}if(f.item>0&&(f.item-=t)<=0&&this.go){const m=this.prog-f.prog;m>0&&m<30&&Math.random()<.55*jo[Ve.diff][1]?this.throwBall(f,"player"):m<0&&m>-14&&Math.random()<.5?this.drop(f):f.boost=1.4}f.boost>0&&Math.random()<.5&&En.add(f.x-Math.sin(f.a)*1.2,f.y+.7,f.z-Math.cos(f.a)*1.2,0,.5,0,.5,.3,1,.6,.2)}for(const f of this.boxes)if(f.t-=t,f.m.visible=f.t<=0,!(f.t>0))if(f.m.rotation.y=Me*1.6,f.m.position.y=f.y+1.05+Math.sin(Me*2.4+f.x)*.12,Math.hypot(f.x-U.x,f.z-U.z)<1.9&&Math.abs(f.y-U.y)<2)f.t=6,this.item||this.roll(),ae.item(),Ni(f.x,f.y+1,f.z,14);else for(const d of this.rivals)!(d.item>0)&&Math.hypot(f.x-d.x,f.z-d.z)<1.7&&(f.t=6,d.item=1.5+Math.random()*4);for(const f of this.muds){if((f.t-=t)<0){f.m.visible=!1,f.dead=!0;continue}if(f.arm>0){f.arm-=t;continue}const d=(g,M)=>{Math.hypot(g.x-f.x,g.z-f.z)<1.8&&Math.abs(g.y-f.y)<1&&(f.t=0,M()&&ae.spin())};d(U,()=>{const g=U.hit();return g&&rn("Ewww!"),g}),this.rivals.forEach(g=>d(g,()=>g.hit()))}this.muds=this.muds.filter(f=>!f.dead);for(const f of this.balls){f.life-=t;const d=f.to==="player"?{x:U.x,y:U.y,z:U.z,prog:this.prog}:f.to;if(f.s+=62*t/4,(d?d.prog-f.s:99)<5&&d){const M=d.x-f.x,m=d.z-f.z,p=Math.hypot(M,m)||1;f.x+=M/p*58*t,f.z+=m/p*58*t,f.y=on(f.y,d.y+.8,.2),p<2.2&&(f.life=0,Ni(d.x,d.y+1,d.z,18),f.to==="player"?U.hit()&&(ae.spin(),rn("Bonked by a tennis ball!"),wt.shake=.5):d.hit()&&(ae.boop(),rn(`Got ${d.m.name}!`)))}else{const M=this.rivals[0].at((f.s%n+n)%n,0);f.x=on(f.x,M.x,.3),f.z=on(f.z,M.z,.3),f.y=yt.surface(M.x,M.z,M.y+1.6).h+.8+Math.abs(Math.sin(Me*14))*.5}f.m.position.set(f.x,f.y,f.z),f.m.rotation.x=Me*20,f.life<=0&&Xe.remove(f.m)}this.balls=this.balls.filter(f=>f.life>0);const h=this.over?this.place:1+this.rivals.filter(f=>f.done||f.prog>this.prog).length;h<this.place&&this.go&&this.time>3&&!this.over&&ae.item(),this.place=h;const u=["st","nd","rd","th","th","th"][h-1];this.shown!==h&&(this.shown=h,Vt("place").innerHTML=`${h}<sup>${u}</sup>`),Gn("lap",this.c.laps>1?`Lap ${Ui(this.lap+1,1,this.c.laps)}/${this.c.laps}`:`${Math.round(Ui(this.prog/n,0,1)*100)}% to go!`.replace(/(\d+)%.*/,(f,d)=>`${Math.max(0,(100-d)/100*n*4/1609).toFixed(1)} mi to go`)),Gn("timer",Wo(this.time))}lapDone(){this.lap++,this.lap>0&&this.lap<this.c.laps&&(Ri(this.lap===this.c.laps-1?"FINAL LAP!":`LAP ${this.lap+1}`),ae.gold()),this.lap>=this.c.laps&&!this.over&&this.end()}roll(){const t=this.place,e=t<=1?["mud","mud","steak","ball"]:t>=5?["steak","howl","steak","ball"]:["ball","ball","mud","howl","steak"];this.item=e[Math.random()*e.length|0],Vt("item").textContent=j_[this.item],Vt("item").classList.remove("on"),Vt("item").offsetWidth,Vt("item").classList.add("on")}use(){const t=this.item;if(!t||!this.go)return!1;if(this.item=null,Vt("item").textContent="",t==="steak"&&(U.shield=6,U.boost=2,ae.turbo(),rn("STEAK POWER!")),t==="mud"&&this.drop({x:U.x,z:U.z,a:U.a,y:U.y}),t==="ball"){const e=this.rivals.filter(n=>!n.done&&n.prog>this.prog).sort((n,s)=>n.prog-s.prog)[0];this.throwBall({x:U.x,y:U.y,z:U.z,prog:this.prog},e)}if(t==="howl"){let e=0;for(const n of this.rivals)Math.hypot(n.x-U.x,n.z-U.z)<75&&n.hit(1.6)&&e++;ef(75),Vo(!0,.7),rn(e?`MEGA BARK! ${e} spooked`:"MEGA BARK!"),wt.shake=.6}return!0}throwBall(t,e){const n=new ie(na.bg||=new Ze(.34,14,10),na.bm||=new an({color:13955130,emissive:5596672}));Xe.add(n),this.balls.push({m:n,x:t.x,y:t.y+.8,z:t.z,s:t.prog+1,to:e,life:5}),e==="player"&&rn("Incoming ball!",1.2),ae.hop()}drop(t){const e=t.x-Math.sin(t.a)*2.6,n=t.z-Math.cos(t.a)*2.6,s=new Yt;for(const[o,l]of[[.12,.75],[.4,.52],[.66,.3]])s.ball(0,o,0,l,"#6b4226",!1,.42);const r=s.mesh(bn.plain),a=yt.surface(e,n,t.y+1).h;r.position.set(e,a,n),Xe.add(r),this.muds.push({x:e,y:a,z:n,m:r,t:40,arm:.5}),ae.boop()}end(){this.over=!0,this.place=1+this.rivals.filter(s=>s.done).length;const t=Ae.get("best",{}),e=!t[this.c.id]||this.time<t[this.c.id];e&&(t[this.c.id]=this.time,Ae.set("best",t)),Ri(this.place===1?"GOOD DOG!":"FINISH!"),this.place<=3?ae.win():ae.gold(),Vt("wrong").classList.remove("on"),Vt("card").hidden=!0;for(let s=0;s<90;s++)tf();const n=this;setTimeout(()=>{if(Nt!==n)return;const s=[...n.finish,{n:"Bean",t:n.time,me:1},...n.rivals.filter(a=>!n.finish.some(o=>o.id===a.id)).sort((a,o)=>o.prog-a.prog).map((a,o)=>({n:a.m.name,t:a.done||n.time+2+o*2.4+Math.max(0,n.prog-a.prog)*4/26}))].sort((a,o)=>a.t-o.t),r=Ts(`<h1>${["🥇","🥈","🥉","🦴","🦴","🦴"][n.place-1]} ${n.place===1?"Best dog in Grass Valley!":n.place<=3?"On the podium!":"Still a very good dog."}</h1><div class="table">${s.map((a,o)=>`<div class="${a.me?"me":""}"><span>${o+1}. ${a.n}</span><span>${Wo(a.t)}</span></div>`).join("")}</div>${e?'<p class="sub">⭐ New best time!</p>':""}<div class="row"><button class="go" data-a>Race again</button><button class="go alt" data-n>Pick a course</button><button class="go alt" data-q>Title</button></div>`);r.querySelector("[data-a]").onclick=()=>lr("race"),r.querySelector("[data-n]").onclick=()=>{Xn(),Yh()},r.querySelector("[data-q]").onclick=Xn},3200)}respawn(){const t=this.idx,e=this.P[t],n=this.P[(t+1)%this.n];U.reset(e.x,e.z,Math.atan2(n.x-e.x,n.z-e.z),e.y+1.6)}mapDots(t){this.rivals.forEach(e=>t(e.x,e.z,Bo[e.id].kart[0],5))}mapPath(){return this.P}}class Jh extends Ci{constructor(t){super(t);const e=Vn(99);let n=0;for(let o=0;o<4e3&&n<46;o++){const l=yt.ways[e()*yt.ways.length|0];if(l.h||!/residential|tertiary|unclassified/.test(l.c))continue;const c=e()*(l.n.length-1)|0,h=yt.nodes[l.n[c]],u=yt.nodes[l.n[c+1]];if(Math.hypot(u[0]-h[0],u[1]-h[1])<46)continue;const d=on(h[0],u[0],.4),g=on(h[1],u[1],.4),M=Math.atan2(u[0]-h[0],u[1]-h[1]),m=yt.terrain(u[0],u[1])>yt.terrain(h[0],h[1]);if(yt.ramps.some(b=>Math.hypot(b.x-d,b.z-g)<170))continue;const p=m?M+Math.PI:M,S=Math.cos(p)*-1.8,w=-Math.sin(p)*-1.8;Math.hypot(d,g)<90||yt.inBuilding(d+S,g+w,3)||(this.addRamp(d+S,g+w,p,4,7,2),n++)}const s=[];for(let o=0;o<3e3&&s.length<420;o++){const l=yt.ways[e()*yt.ways.length|0];if(l.h||l.c==="track")continue;const c=e()*(l.n.length-1)|0,h=yt.nodes[l.n[c]],u=yt.nodes[l.n[c+1]],f=Math.hypot(u[0]-h[0],u[1]-h[1]);if(!(f<24))for(let d=0;d<4;d++){const g=on(h[0],u[0],.2+d*4/f),M=on(h[1],u[1],.2+d*4/f);s.push({x:g,z:M,y:yt.surface(g,M).h})}}this.addTreats(s),this.beacon=new _e;const r=new ie(new me(6,6,26,32,1,!0).translate(0,13,0),new _n({transparent:!0,side:We,depthWrite:!1,uniforms:{t:ci.time},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform float t; void main(){ float b=.5+.5*sin(u.y*26.-t*6.); gl_FragColor=vec4(mix(vec3(1.,.37,.63),vec3(1.,.82,.3),u.y),(1.-u.y)*(1.-u.y)*(.35+.35*b)); }"}));this.beacon.add(r);const a=ca(!0,2.6);a.position.y=9,this.beacon.add(a),this.bn=a,this.beacon.visible=!1,Xe.add(this.beacon)}aim(t){this.target=t,this.route=null,this.beacon.visible=!0,this.beacon.position.set(t.sx,t.sy,t.sz),this.reroute()}startNode(){const t=U.road&&yt.ways[U.way];return t&&yt.main[t.n[0]]?t.n.reduce((e,n)=>{const s=r=>Math.hypot(yt.nodes[r][0]-U.x,yt.nodes[r][1]-U.z);return s(n)<s(e)?n:e}):yt.nearestNode(U.x,U.z,U.y)}reroute(){const t=this.target,e=this.startNode(),n=yt.nearestNode(t.sx,t.sz),s=yt.route(e,n);this.rt=0,this.ri=0,this.route=s&&s.length>1?yt.path(s,{smooth:2}):null}guide(t){if(!this.target){ds.hide();return}this.bn.rotation.y=Me*2,this.rt=(this.rt||0)+t;const e=this.route;if(!e){ds.hide(),this.rt>2&&this.reroute();return}let n=1e9,s=this.ri;for(let r=Math.max(0,this.ri-6);r<Math.min(e.length,this.ri+40);r++){const a=Math.hypot(e[r].x-U.x,e[r].z-U.z);a<n&&(n=a,s=r)}this.ri=s,n>24&&this.rt>1.2&&this.reroute(),this.route&&ds.show(this.route,this.ri,!1,Me,yt)}dist(){return this.target?Math.hypot(this.target.sx-U.x,this.target.sz-U.z):0}respawn(){const t=yt.nearestNode(U.x,U.z),e=yt.nodes[t];this.target&&(U.x=e[0],U.z=e[1],U.y=yt.surface(e[0],e[1]).h,U.road=!1,this.reroute());const n=this.route?.[3],s=yt.nodes[yt.adj[t][0].to];U.reset(e[0],e[1],n?Math.atan2(n.x-e[0],n.z-e[1]):Math.atan2(s[0]-e[0],s[1]-e[1]))}mapPath(){return this.route}}class Qh extends Jh{constructor(){super("pasty"),this.money=0,this.n=0,this.left=40,this.next(),U.reset(-23,118,Math.PI),rn("Hot pasties! Follow the paw prints.",3)}next(){const t=350+this.n*110,e=pn.filter(r=>r!==this.target).map(r=>({l:r,d:Math.hypot(r.sx-U.x,r.sz-U.z)})).filter(r=>r.d>120).sort((r,a)=>Math.abs(r.d-t)-Math.abs(a.d-t)),n=e[Math.random()*Math.min(4,e.length)|0];this.aim(n.l);const s=this.route?this.route.length*4:n.d*1.4;this.par=s/17+9,this.left+=this.n?this.par*Math.max(.5,1-this.n*.035):Math.max(0,this.par-12),this.took=0,this.who=["Two pasties","One giant pasty","A dozen pasties","An emergency pasty","Beef-and-turnip"][Math.random()*5|0]}update(t){if(!this.over){if(this.time+=t,this.took+=t,this.left-=t,this.common(t),this.guide(t),this.dist()<8.5&&U.y<this.target.sy+9){const e=Math.max(0,1-this.took/this.par),n=Math.round(8+this.par*.5+e*22);this.money+=n,this.n++,ae.gold(),Ni(U.x,U.y+2,U.z,30),U.meter=Math.min(100,U.meter+35),Zh(this.target),ea=5,Ri(`+$${n}`),this.next()}if(this.left<=10&&Math.ceil(this.left)!==Math.ceil(this.left+t)&&ae.count(!1),Gn("place","$"+this.money),Gn("lap",`${this.n} delivered`),Gn("timer","⏱ "+Math.max(0,this.left).toFixed(1)),Vt("timer").classList.toggle("hurry",this.left<10),Vt("goal").innerHTML=`${this.who} → <b>${this.target.icon} ${this.target.name}</b> · ${Math.round(this.dist()*1.094)} yd`,this.left<=0){this.over=!0;const e=Ae.get("pasty",0),n=this.money>e;n&&Ae.set("pasty",this.money),Ri("TIME!"),ae.bad();const s=this;setTimeout(()=>{if(Nt!==s)return;const r=Ts(`<h1>🥟 Shift over!</h1><div class="table"><div><span>Pasties delivered</span><span>${s.n}</span></div><div class="me"><span>Tips</span><span>$${s.money}</span></div><div><span>Best</span><span>$${Math.max(e,s.money)}</span></div></div>${n?'<p class="sub">⭐ New record! Bean ate only three of them.</p>':""}<div class="row"><button class="go" data-a>Again!</button><button class="go alt" data-q>Title</button></div>`);r.querySelector("[data-a]").onclick=()=>lr("pasty"),r.querySelector("[data-q]").onclick=Xn},1800)}}}}class Z_ extends Jh{constructor(){super("sniff"),this.stamps=new Set(Ae.get("stamps",[])),this.got=new Set(Ae.get("bones",[])),this.boops=Ae.get("boops",0),U.reset(3,-40,Math.PI),this.gold=[];const t=Vn(4949);for(let e=0;e<9e3&&this.gold.length<50;e++){const n=yt.ways[t()*yt.ways.length|0];if(n.h)continue;const s=yt.nodes[n.n[t()*n.n.length|0]];!yt.main[n.n[0]]||this.gold.some(r=>Math.hypot(r.x-s[0],r.z-s[1])<210)||this.gold.push({id:this.gold.length,x:s[0],z:s[1],y:yt.surface(s[0],s[1]).h})}yt.ramps.slice(0,12).forEach((e,n)=>{const s=this.gold[n*4+1];s&&(s.x=e.x+Math.sin(e.a)*15,s.z=e.z+Math.cos(e.a)*15,s.y=e.y+2.4)}),this.gold=this.gold.filter(e=>!this.got.has(e.id));for(const e of this.gold)e.m=ca(!0,1.5),e.m.position.set(e.x,e.y+1.4,e.z),Xe.add(e.m);this.pickTarget(),rn("Sniff out every landmark!",3)}pickTarget(){const t=pn.filter(e=>!this.stamps.has(e.id)).sort((e,n)=>Math.hypot(e.sx-U.x,e.sz-U.z)-Math.hypot(n.sx-U.x,n.sz-U.z));t[0]?this.aim(t[0]):(this.target=null,this.beacon.visible=!1)}update(t){this.time+=t,this.common(t),this.guide(t);for(const e of pn)if(Math.hypot(e.sx-U.x,e.sz-U.z)<10){if(this.near!==e&&(this.near=e,Zh(e),!this.stamps.has(e.id))){if(this.stamps.add(e.id),Ae.set("stamps",[...this.stamps]),ae.gold(),Ni(U.x,U.y+2,U.z,30),Ri(this.stamps.size===pn.length?"PASSPORT FULL!":"STAMPED!"),this.stamps.size===pn.length)for(let n=0;n<90;n++)tf();this.pickTarget()}}else this.near===e&&Math.hypot(e.sx-U.x,e.sz-U.z)>40&&(this.near=null);for(const e of this.gold){const n=Math.hypot(e.x-U.x,e.z-U.z);e.m.visible=n<380,e.m.rotation.y=Me*1.8,n<2.6&&Math.abs(e.y-U.y)<3&&(e.dead=!0,Xe.remove(e.m),this.got.add(e.id),Ae.set("bones",[...this.got]),ae.gold(),Ni(e.x,e.y+1.5,e.z,24),rn(`Golden bone ${this.got.size}/50`),U.meter=100)}this.gold=this.gold.filter(e=>!e.dead),Gn("place",""),Gn("lap",`🐾 ${this.stamps.size}/${pn.length} landmarks`),Gn("timer",`🦴 ${this.got.size}/50  🐿️ ${this.boops}`),Vt("goal").innerHTML=this.target?`Nearest: <b>${this.target.icon} ${this.target.name}</b> · ${Math.round(this.dist()*1.094)} yd`:"You’ve sniffed <b>everything</b>!"}mapDots(t){for(const e of pn)t(e.sx,e.sz,this.stamps.has(e.id)?"#7bc950":"#ff5fa2",6);for(const e of this.gold)t(e.x,e.z,"#ffc21a",3)}}Qh.prototype.mapDots=function(i){i(this.target.sx,this.target.sz,"#ff5fa2",8)};function lr(i){Kh(),Go(),qh(),Vt("hud").hidden=!1;for(const t of["place","lap","timer","goal","item","big"])Vt(t).textContent="";Vt("timer").className="",Vt("wrong").classList.remove("on"),U.meter=50,Nt=i==="race"?new na(Ve.course):i==="pasty"?new Qh:new Z_,wt.camA=U.a,wt.camY=U.y,wt.snap=!0,ps.lift(),i!=="race"&&(J_(),ex()),nr=performance.now()}function El(){!Nt||Vi||(Nt.respawn(),Nt.lost=0,wt.camA=U.a,wt.snap=!0,ps.lift())}const K_=["#c0392b","#2e6fb0","#e8e4da","#4f6b4a","#d6a53a","#2f343b","#8c8f94","#6fa8a0"];function J_(){for(let i=0;i<20;i++){const t=w_(K_[i%8],i%5===1?1:i%5===3?2:0);Xe.add(t),ar.push({m:t,live:!1,hop:0,x:0,z:0,y:0})}}function Q_(i){for(let t=0;t<30;t++){const e=yt.ways[Math.random()*yt.ways.length|0];if(!/residential|secondary$|tertiary$|motorway$/.test(e.c))continue;const n=Math.random()*(e.n.length-1)|0,s=yt.nodes[e.n[n]],r=Math.hypot(s[0]-U.x,s[1]-U.z);if(!(r<110||r>430)){Object.assign(i,{live:!0,from:e.n[n],to:e.n[n+1],way:yt.ways.indexOf(e),t:0,v:7+Math.random()*5,stop:0,x:s[0],z:s[1],a:null,y:e.h?e.h[n]:yt.terrain(s[0],s[1])});return}}}function tx(i){for(const t of ar){if((!t.live||Math.hypot(t.x-U.x,t.z-U.z)>480)&&(t.live=!1,Q_(t),t.m.visible=t.live,!t.live))continue;const e=yt.nodes[t.from],n=yt.nodes[t.to],s=Math.hypot(n[0]-e[0],n[1]-e[1])||1,r=yt.ways[t.way],a=(n[0]-e[0])/s,o=(n[1]-e[1])/s;t.stop-=i;const l=U.x-t.x,c=U.z-t.z,h=l*a+c*o,u=Math.hypot(l,c),f=h>0&&h<14&&Math.abs(l*o-c*a)<2.4;if(t.stop<=0&&!f&&(t.t+=t.v*(r.c==="motorway"?1.8:1)*i/s),t.t>=1){const w=yt.adj[t.to].filter(L=>L.to!==t.from&&/residential|secondary|tertiary|motorway|trunk|unclass/.test(yt.ways[L.way].c));if(!w.length){t.live=!1;continue}const b=w[Math.random()*w.length|0];t.from=t.to,t.to=b.to,t.way=b.way,t.t=0}const d=-Math.min(2.6,r.w*.24),g=on(e[0],n[0],t.t)+o*d,M=on(e[1],n[1],t.t)-a*d,m=t.a===null?1:Math.min(1,i*5);t.x+=(g-t.x)*m,t.z+=(M-t.z)*m;const p=Math.atan2(a,o);t.a=t.a===null?p:t.a+ys(p-t.a)*Math.min(1,i*4);let S;if(r.h){const w=r.n.indexOf(t.from),b=r.n.indexOf(t.to);S=on(r.h[w],r.h[b],Ui(t.t,0,1))+.16}else S=yt.terrain(t.x,t.z)+.14;if(t.y+=(S-t.y)*Math.min(1,i*10),t.hop=Math.max(0,t.hop-i*1.6),t.m.position.set(t.x,t.y+Math.sin(t.hop*Math.PI)*2.2,t.z),t.m.rotation.set(Math.sin(t.hop*9)*.15,t.a,0),u<4.4&&Math.abs(t.y-U.y)<1.7&&t.hop<=0)for(const w of[-1.25,0,1.25]){const b=t.x+Math.sin(t.a)*w,L=t.z+Math.cos(t.a)*w,I=U.x-b,N=U.z-L,B=Math.hypot(I,N)||1,A=2;if(B<A){const T=I/B,_=N/B;U.x=b+T*A,U.z=L+_*A;const v=U.vx*T+U.vz*_;v<0&&(U.vx-=T*v*1.5,U.vz-=_*v*1.5,v<-4&&(ae.bump(Math.min(1,-v/25)),ae.honk(),wt.shake=.35,t.stop=2))}}}}function ex(){for(let i=0;i<16;i++){const t=E_();Xe.add(t),or.push({m:t,live:!1,x:0,z:0,a:0,hop:0,fear:0})}}function nx(i){for(const t of or){const e=Math.hypot(t.x-U.x,t.z-U.z);if(!t.live||e>150){const s=U.a+(Math.random()-.5)*2.6,r=45+Math.random()*80;t.x=U.x+Math.sin(s)*r,t.z=U.z+Math.cos(s)*r,t.live=!yt.inBuilding(t.x,t.z,1),t.m.visible=t.live,t.fear=0;continue}e<13&&t.fear<=0&&(t.fear=1.6,t.a=Math.atan2(t.x-U.x,t.z-U.z)+(Math.random()-.5)*1.8),t.fear-=i;const n=t.fear>0?13:0;if(n){t.x+=Math.sin(t.a)*n*i,t.z+=Math.cos(t.a)*n*i;const s={x:t.x,z:t.z};yt.collide(s,.3,yt.terrain(t.x,t.z))&&(t.a+=2,t.x=s.x,t.z=s.z)}else Math.random()<i*.4&&(t.a+=(Math.random()-.5)*2);t.m.position.set(t.x,yt.surface(t.x,t.z,U.y+2).h+(n?Math.abs(Math.sin(Me*16+t.x))*.35:0),t.z),t.m.rotation.y=t.a,t.m.scale.setScalar(1.35),e<2&&Math.abs(t.m.position.y-U.y)<2&&(t.live=!1,t.m.visible=!1,ae.boop(),ix(t.x,t.m.position.y+1,t.z),U.meter=Math.min(100,U.meter+15),Nt.boops!==void 0&&(Nt.boops++,Ae.set("boops",Nt.boops)),Nt.money!==void 0&&(Nt.money+=2),rn("Boop! Tag, you’re it!",1))}}function Ni(i,t,e,n){for(let s=0;s<n;s++){const r=Math.random()*6.28,a=2+Math.random()*4;En.add(i,t,e,Math.cos(r)*a,2+Math.random()*4,Math.sin(r)*a,.35,.5+Math.random()*.3,1,.8+Math.random()*.2,.3,.95,-.6,9)}}function ix(i,t,e){for(let n=0;n<12;n++)En.add(i,t,e,(Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4,.5,.8,1,.35,.6,.95,-.5,2)}function tf(){const i=new Ft().setHSL(Math.random(),.9,.6);En.add(U.x+(Math.random()-.5)*14,U.y+6+Math.random()*5,U.z+(Math.random()-.5)*14,(Math.random()-.5)*5,2,(Math.random()-.5)*5,.4,2.6,i.r,i.g,i.b,1,0,4)}const $r=[];function ef(i){const t=new ie(new gn(1,.035,6,48).rotateX(Math.PI/2),new Ke({color:16769658,transparent:!0}));t.position.set(U.x,U.y+.9,U.z),we.add(t),$r.push({m:t,R:i,t:0})}function Zo(){const i=new _e;i.add(new ie(Zo.g||=new qn(1.25,1.25,1.25),Zo.m||=new an({color:16748484,transparent:!0,opacity:.55,emissive:16723846,emissiveIntensity:.35})));const t=ca(!0,.75);return t.rotation.z=.6,i.add(t),i}function sx(){if(!(!Nt||Vi)){if(Nt.item&&Nt.use()){wt.bark=1;return}if(!(wt.barkCd>0)){wt.barkCd=.55,wt.bark=1,Vo(),ef(14);for(const i of ar)i.live&&Math.hypot(i.x-U.x,i.z-U.z)<22&&i.hop<=0&&(i.hop=1,setTimeout(ae.honk,200));for(const i of or)i.live&&Math.hypot(i.x-U.x,i.z-U.z)<30&&(i.fear=2,i.a=Math.random()*6.28);if(Nt.rivals)for(const i of Nt.rivals)Math.hypot(i.x-U.x,i.z-U.z)<7&&(i.want=Ui(i.lane+(Math.random()<.5?-3:3),-4,4),i.v*=.8)}}}const Ko=new ie(new Ze(1.75,24,16),new Ke({color:16767051,transparent:!0,opacity:.2,depthWrite:!1}));we.add(Ko);function Jo(i,t){Me+=i,ci.time.value=Me;const e=t?Object.assign(mn,t):mn;if(wt.barkCd-=i,wt.bark=Math.max(0,wt.bark-i*3.2),wt.shake=Math.max(0,wt.shake-i*1.6),Nt){const n=Nt.over?{steer:0,gas:0,brake:.5}:Nt.go?e:{steer:0,gas:0,brake:0};Nt.go&&U.step(i,n),wt.stuck=Nt.go&&!Nt.over&&n.gas>.5&&!n.brake&&Math.abs(U.speed)<2.5&&!U.spin?(wt.stuck||0)+i:0,wt.stuck>2.2&&(wt.stuck=0,El(),rn("Back on the road!",1.2));for(const c of U.events)c==="bump"?(ae.bump(U.impact),wt.shake=U.impact*.7):c==="turbo"||c==="turbo2"?ae.turbo():c==="bigair"?(rn("BIG AIR! +Zoomies",1.2),ae.gold()):ae[c]?.();U.events.length=0,Nt.update(i),ar.length&&tx(i),or.length&&nx(i);const s=[Math.sin(U.a),Math.cos(U.a)],r=U.x-s[0]*.75,a=U.z-s[1]*.75,o=Math.abs(U.speed),l=er==="xmas";if(U.air)ps.lift();else{if(U.drift||Math.abs(U.lat)>4.5)for(const c of[-.68,.68]){const h=r+s[1]*c,u=a-s[0]*c;U.road&&ps.mark(c,h,U.y+.06,u,U.a);const f=U.charge>1.7?[1,.35,.75]:U.charge>.75?[.35,.8,1]:[.9,.88,.85];En.add(h,U.y+.2,u,(Math.random()-.5)*2,1+Math.random()*2,(Math.random()-.5)*2,U.charge>.75?.34:.7,.4,...f,U.charge>.75?.95:.4,1.4)}else ps.lift();!U.road&&o>7&&Math.random()<.7&&En.add(r,U.y+.2,a,(Math.random()-.5)*3,1.5,(Math.random()-.5)*3,.9,.7,...l?[.95,.97,1]:[.72,.6,.42],.5,2)}if(U.boost>0)for(const c of[-.27,.27])En.add(U.x-s[0]*1.45+s[1]*c,U.y+.85,U.z-s[1]*1.45-s[0]*c,-s[0]*3,.4,-s[1]*3,.55,.22,1,.5+Math.random()*.4,.25,.95,-.7)}(jh-=i)<0&&Vt("toast").classList.remove("on"),ea>0&&(ea-=i)<=0&&(Vt("card").hidden=!0);for(let n=$r.length;n--;){const s=$r[n];s.t+=i*2.2,s.m.scale.setScalar(1+s.R*s.t),s.m.material.opacity=1-s.t,s.t>=1&&(we.remove(s.m),s.m.geometry.dispose(),$r.splice(n,1))}En.update(i),Vh.update(Me)}const Qc=new Je(0,0,0,"YXZ");function th(i,t,e,n,s,r,a){i.root.position.set(t,e,n),Qc.set(r,s,a),i.root.quaternion.setFromEuler(Qc)}function Qo(i){const t=U.spin>0?U.spin*12:0;if(th(ii,U.x,U.y,U.z,U.a+t,U.pitch,-U.roll),Yc(ii,{speed:U.speed,steer:Nt&&!Nt.over?U.steer:Math.sin(Me)*.3,lean:U.drift?U.drift*.13:U.steer*Math.min(1,U.speed/30)*.07,air:U.air&&!U.hop,boost:U.boost>0,bark:wt.bark},Me,i),U.drift?ii.body.rotation.y+=(U.drift*.3-ii.body.rotation.y)*Math.min(1,i*9):ii.body.rotation.y+=-ii.body.rotation.y*Math.min(1,i*9),Ko.visible=U.shield>0,Ko.position.set(U.x,U.y+1,U.z),bn.lod(Re.position.x,Re.position.z,we.fog.far),Nt?.rivals)for(const a of Nt.rivals){const o=Math.hypot(a.x-Re.position.x,a.z-Re.position.z);for(const h of a.m.furs)h.count=o>70?2:o>30?5:a.m.layers;const l=a.at(a.s),c=Math.atan2(a.P[(Math.floor(a.s)+1)%a.n].y-a.P[Math.floor(a.s)%a.n].y,l.l);th(a.m,a.x,a.y,a.z,a.a+(a.spin>0?a.spin*11:0),-c,0),Yc(a.m,{speed:a.v,steer:a.steer,lean:a.steer*.08,boost:a.boost>0,bark:0},Me,i)}if(Nt){const a=Nt.over&&Nt.id==="race",o=Ui(U.speed/Ho,0,1),l=wt.snap?1:Math.min(1,i*(U.drift?3.2:5.5));wt.camA+=ys((a?U.a+Math.PI*.85:U.a)-wt.camA)*(a?Math.min(1,i*1.8):l),wt.camY+=(U.y-wt.camY)*(wt.snap?1:Math.min(1,i*9));const c=(a?5:5.4+o*1.5)*(Re.aspect<1?1.25:1);let h=c;for(let S=2;S<=c;S+=.6)if(yt.inBuilding(U.x-Math.sin(wt.camA)*S,U.z-Math.cos(wt.camA)*S,.35)){h=Math.max(2.2,S-.7);break}wt.camD=wt.snap||h<wt.camD?h:on(wt.camD,h,Math.min(1,i*3));const u=wt.shake*.35,f=2.35+(c-wt.camD)*.35+(U.air&&!U.hop?.4:0),d=U.x-Math.sin(wt.camA)*wt.camD,g=U.z-Math.cos(wt.camA)*wt.camD;let M=yt.surface(d,g,wt.camY+2.5,{}).h+1,m=0;for(let S=1;S<=wt.camD+1;S+=1)for(const w of[-1.3,0,1.3]){const b=yt.surface(U.x-Math.sin(wt.camA)*S+Math.cos(wt.camA)*w,U.z-Math.cos(wt.camA)*S-Math.sin(wt.camA)*w,wt.camY+2.5,{});b.ramp&&(m=Math.max(m,b.h+1.7-wt.camY-f))}wt.lift=on(wt.lift||0,m,wt.snap?1:Math.min(1,i*6)),M=Math.max(M,wt.camY+f+wt.lift),Re.position.set(d+(Math.random()-.5)*u,Math.max(M,wt.camY+f)+(Math.random()-.5)*u,g+(Math.random()-.5)*u),Re.lookAt(U.x+Math.sin(wt.camA)*3.5,wt.camY+1.35,U.z+Math.cos(wt.camA)*3.5);const p=60+o*12+(U.boost>0?9:0);Re.fov+=(p-Re.fov)*(wt.snap?1:Math.min(1,i*5)),wt.snap=!1,Vt("speedlines").style.opacity=U.boost>0?.55:0}else{const a=(Me-(wt.t0||0))*.05,o=Math.PI+.5+Math.sin(a*2.2)*.5,l=innerHeight>innerWidth;Re.fov=42;const c=l?9:5.6;Re.position.set(U.x+Math.sin(o)*c,U.y+1.75,U.z+Math.cos(o)*c),Re.lookAt(U.x,U.y+(l?-.75:.75),U.z),wt.snap=!0}Nt||(Vt("speedlines").style.opacity=0),Re.updateProjectionMatrix(),Xo.mesh.position.copy(Re.position);const e=uu.clamp(1,0,1)&&Xo.u.sun.value,n=150/2048*8,s=Math.round((U.x+Math.sin(wt.camA)*30)/n)*n,r=Math.round((U.z+Math.cos(wt.camA)*30)/n)*n;cn.target.position.set(s,U.y,r),cn.position.set(s+e.x*200,U.y+e.y*200,r+e.z*200),tr.u.c.value.copy(Re.position),tr.u.t.value=Me,Wn.render(we,Re)}let tl=0;function nf(i){if(!Nt||(tl+=i)<.05)return;tl=0;const t=Vt("mph").firstElementChild,e=String(Math.round(Math.abs(U.speed)*2.05));t.textContent!==e&&(t.textContent=e),Vt("meter").firstElementChild.style.transform=`scaleX(${U.meter/100})`;const n=yt.ways[U.way],s=U.road&&n?yt.names[n.name]:"";s&&(Gn("street",s),wt.st=1.5),wt.st=(wt.st||0)-.05,Vt("street").style.opacity=wt.st>0?1:0;const r=Vt("map"),a=r.getContext("2d"),o=110,l=.62;a.setTransform(1,0,0,1,0,0),a.fillStyle="#5a7746",a.fillRect(0,0,220,220),a.translate(o,o+26),a.rotate(U.a+Math.PI),a.scale(l,l),a.translate(-U.x,-U.z),a.drawImage(Wh,yt.x0,yt.z0,yt.w,yt.h);const c=Nt.mapPath?.();c&&(a.strokeStyle="#ff5fa2",a.lineWidth=9,a.beginPath(),c.forEach(h=>a.lineTo(h.x,h.z)),Nt.rivals&&a.closePath(),a.stroke()),Nt.mapDots?.((h,u,f,d)=>{const g=h-U.x,M=u-U.z,m=Math.hypot(g,M),p=148,S=m>p?p/m:1;a.fillStyle=f,a.strokeStyle="#fff",a.lineWidth=3,a.beginPath(),a.arc(U.x+g*S,U.z+M*S,d/l,0,7),a.fill(),a.stroke()}),a.setTransform(1,0,0,1,o,o+26),a.fillStyle="#e23b3b",a.strokeStyle="#fff",a.lineWidth=3,a.beginPath(),a.moveTo(0,-13),a.lineTo(9,10),a.lineTo(0,5),a.lineTo(-9,10),a.closePath(),a.fill(),a.stroke()}let nr=0,Br=0,qa=0,Ya=0;function sf(i){requestAnimationFrame(sf);const t=(i-nr)/1e3,e=Math.min(.1,t);if(nr=i,!document.hidden){if(N_(),!Pn){Br+=e;let n=0;for(;Br>=1/60-1e-4&&n++<6;)Jo(1/60),Br-=1/60;n>=6&&(Br=0)}Qo(Pn?0:e),nf(e),z_(U.speed,mn.gas,!!U.drift&&!U.air,!!Nt&&!Pn&&!Nt.over,!U.road),Nt&&!Pn&&t<.25&&(qa+=t,++Ya>=90&&(Ya/qa<42&&(Hs>.8?(Hs=Math.max(.75,Hs*.8),qo()):cn.castShadow&&(cn.castShadow=!1)),Ya=qa=0))}}X_().catch(i=>{console.error(i),Vt("loadText").textContent="Bean dropped the map. Please reload the page."});
