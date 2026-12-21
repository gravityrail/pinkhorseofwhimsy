(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const wl="180",kf=0,ic=1,Hf=2,wh=1,Th=2,Yn=3,vi=0,Qe=1,Ze=2,xi=0,Ms=1,sc=2,rc=3,ac=4,Gf=5,zi=100,Vf=101,Wf=102,Xf=103,qf=104,Yf=200,$f=201,jf=202,Kf=203,go=204,xo=205,Zf=206,Jf=207,Qf=208,tu=209,eu=210,nu=211,iu=212,su=213,ru=214,_o=0,vo=1,Mo=2,Ss=3,yo=4,bo=5,So=6,Eo=7,ya=0,au=1,ou=2,_i=0,lu=1,cu=2,hu=3,fu=4,uu=5,du=6,Ah=7,Rh=300,Es=301,ws=302,wo=303,To=304,ba=306,ha=1e3,ki=1001,Ao=1002,pn=1003,pu=1004,wr=1005,Un=1006,La=1007,Hi=1008,Bn=1009,Ch=1010,Ph=1011,nr=1012,Tl=1013,$i=1014,Nn=1015,pr=1016,Al=1017,Rl=1018,ir=1020,Lh=35902,Ih=35899,Dh=1021,Uh=1022,Pn=1023,sr=1026,rr=1027,Cl=1028,Pl=1029,Nh=1030,Ll=1031,Il=1033,ta=33776,ea=33777,na=33778,ia=33779,Ro=35840,Co=35841,Po=35842,Lo=35843,Io=36196,Do=37492,Uo=37496,No=37808,Fo=37809,zo=37810,Oo=37811,Bo=37812,ko=37813,Ho=37814,Go=37815,Vo=37816,Wo=37817,Xo=37818,qo=37819,Yo=37820,$o=37821,jo=36492,Ko=36494,Zo=36495,Jo=36283,Qo=36284,tl=36285,el=36286,mu=3200,gu=3201,Dl=0,xu=1,jn="",sn="srgb",Ts="srgb-linear",fa="linear",me="srgb",ns=7680,oc=519,_u=512,vu=513,Mu=514,Fh=515,yu=516,bu=517,Su=518,Eu=519,lc=35044,cc="300 es",Fn=2e3,ua=2001;class Is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ia=Math.PI/180,nl=180/Math.PI;function mr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function wu(i,t){return(i%t+t)%t}function Da(i,t,e){return(1-e)*i+e*t}function Fs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function nn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Jt{constructor(t=0,e=0){Jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Si{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const u=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(f!==v||l!==u||c!==d||h!==g){let m=1-o;const p=l*u+c*d+h*g+f*v,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const I=Math.sqrt(S),D=Math.atan2(I,p*M);m=Math.sin(m*D)/I,o=Math.sin(o*D)/I}const b=o*M;if(l=l*m+u*b,c=c*m+d*b,h=h*m+g*b,f=f*m+v*b,m===1-o){const I=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=I,c*=I,h*=I,f*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-o*d,t[e+2]=c*g+h*d+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ua=new W,hc=new Si;class jt{constructor(t,e,n,s,r,a,o,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],M=s[1],S=s[4],b=s[7],I=s[2],D=s[5],U=s[8];return r[0]=a*v+o*M+l*I,r[3]=a*m+o*S+l*D,r[6]=a*p+o*b+l*U,r[1]=c*v+h*M+f*I,r[4]=c*m+h*S+f*D,r[7]=c*p+h*b+f*U,r[2]=u*v+d*M+g*I,r[5]=u*m+d*S+g*D,r[8]=u*p+d*b+g*U,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Na.makeScale(t,e)),this}rotate(t){return this.premultiply(Na.makeRotation(-t)),this}translate(t,e){return this.premultiply(Na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Na=new jt;function zh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tu(){const i=ar("canvas");return i.style.display="block",i}const fc={};function or(i){i in fc||(fc[i]=!0,console.warn(i))}function Au(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const uc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ru(){const i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return or("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return or("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:t,whitePoint:n,transfer:fa,toXYZ:uc,fromXYZ:dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:me,toXYZ:uc,fromXYZ:dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}const ce=Ru();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let is;class Cu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{is===void 0&&(is=ar("canvas")),is.width=t.width,is.height=t.height;const s=is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ar("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pu=0;class Ul{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fa(s[a].image)):r.push(Fa(s[a]))}else r=Fa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lu=0;const za=new W;class Xe extends Is{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=ki,s=ki,r=Un,a=Hi,o=Pn,l=Bn,c=Xe.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=mr(),this.name="",this.source=new Ul(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(za).x}get height(){return this.source.getSize(za).y}get depth(){return this.source.getSize(za).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ha:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ha:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Rh;Xe.DEFAULT_ANISOTROPY=1;class Ie{constructor(t=0,e=0,n=0,s=1){Ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,b=(d+1)/2,I=(p+1)/2,D=(h+u)/4,U=(f+v)/4,F=(g+m)/4;return S>b&&S>I?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=D/n,r=U/n):b>I?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=D/s,r=F/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=U/r,s=F/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-v)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Iu extends Is{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Xe(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ul(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ji extends Iu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Oh extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Du extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ei{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),Ar.subVectors(this.max,zs),ss.subVectors(t.a,zs),rs.subVectors(t.b,zs),as.subVectors(t.c,zs),ii.subVectors(rs,ss),si.subVectors(as,rs),Ai.subVectors(ss,as);let e=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Ai.z,Ai.y,ii.z,0,-ii.x,si.z,0,-si.x,Ai.z,0,-Ai.x,-ii.y,ii.x,0,-si.y,si.x,0,-Ai.y,Ai.x,0];return!Oa(e,ss,rs,as,Ar)||(e=[1,0,0,0,1,0,0,0,1],!Oa(e,ss,rs,as,Ar))?!1:(Rr.crossVectors(ii,si),e=[Rr.x,Rr.y,Rr.z],Oa(e,ss,rs,as,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Gn=[new W,new W,new W,new W,new W,new W,new W,new W],wn=new W,Tr=new Ei,ss=new W,rs=new W,as=new W,ii=new W,si=new W,Ai=new W,zs=new W,Ar=new W,Rr=new W,Ri=new W;function Oa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ri.fromArray(i,r);const o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=t.dot(Ri),c=e.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Uu=new Ei,Os=new W,Ba=new W;class Zi{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Uu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);const e=Os.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(Ba)),this.expandByPoint(Os.copy(t.center).sub(Ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Vn=new W,ka=new W,Cr=new W,ri=new W,Ha=new W,Pr=new W,Ga=new W;class Bh{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ka.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),ri.copy(this.origin).sub(ka);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Cr),o=ri.dot(this.direction),l=-ri.dot(Cr),c=ri.lengthSq(),h=Math.abs(1-a*a);let f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){const v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ka).addScaledVector(Cr,u),d}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);const n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,r){Ha.subVectors(e,t),Pr.subVectors(n,t),Ga.crossVectors(Ha,Pr);let a=this.direction.dot(Ga),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,t);const l=o*this.direction.dot(Pr.crossVectors(ri,Pr));if(l<0)return null;const c=o*this.direction.dot(Ha.cross(ri));if(c<0||l+c>a)return null;const h=-o*ri.dot(Ga);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,g,v,m){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),a=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,g=c*h,v=c*f;e[0]=u+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,g=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,d=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-v*f}else if(t.order==="XZY"){const u=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nu,t,Fu)}lookAt(t,e,n){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ai.crossVectors(n,ln),ai.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ai.crossVectors(n,ln)),ai.normalize(),Lr.crossVectors(ln,ai),s[0]=ai.x,s[4]=Lr.x,s[8]=ln.x,s[1]=ai.y,s[5]=Lr.y,s[9]=ln.y,s[2]=ai.z,s[6]=Lr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],S=n[7],b=n[11],I=n[15],D=s[0],U=s[4],F=s[8],T=s[12],R=s[1],x=s[5],_=s[9],E=s[13],A=s[2],w=s[6],L=s[10],G=s[14],O=s[3],V=s[7],K=s[11],_t=s[15];return r[0]=a*D+o*R+l*A+c*O,r[4]=a*U+o*x+l*w+c*V,r[8]=a*F+o*_+l*L+c*K,r[12]=a*T+o*E+l*G+c*_t,r[1]=h*D+f*R+u*A+d*O,r[5]=h*U+f*x+u*w+d*V,r[9]=h*F+f*_+u*L+d*K,r[13]=h*T+f*E+u*G+d*_t,r[2]=g*D+v*R+m*A+p*O,r[6]=g*U+v*x+m*w+p*V,r[10]=g*F+v*_+m*L+p*K,r[14]=g*T+v*E+m*G+p*_t,r[3]=M*D+S*R+b*A+I*O,r[7]=M*U+S*x+b*w+I*V,r[11]=M*F+S*_+b*L+I*K,r[15]=M*T+S*E+b*G+I*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*d-n*l*d)+v*(+e*l*d-e*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+m*(+e*c*f-e*o*d-r*a*f+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*f+e*o*u+s*a*f-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=f*m*c-v*u*c+v*l*d-o*m*d-f*l*p+o*u*p,S=g*u*c-h*m*c-g*l*d+a*m*d+h*l*p-a*u*p,b=h*v*c-g*f*c+g*o*d-a*v*d-h*o*p+a*f*p,I=g*f*l-h*v*l-g*o*u+a*v*u+h*o*m-a*f*m,D=e*M+n*S+s*b+r*I;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/D;return t[0]=M*U,t[1]=(v*u*r-f*m*r-v*s*d+n*m*d+f*s*p-n*u*p)*U,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*U,t[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*d-n*l*d)*U,t[4]=S*U,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*U,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*U,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*d+e*l*d)*U,t[8]=b*U,t[9]=(g*f*r-h*v*r-g*n*d+e*v*d+h*n*p-e*f*p)*U,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*U,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*d-e*o*d)*U,t[12]=I*U,t[13]=(h*v*s-g*f*s+g*n*u-e*v*u-h*n*m+e*f*m)*U,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*U,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*u+e*o*u)*U,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,v=a*h,m=a*f,p=o*f,M=l*c,S=l*h,b=l*f,I=n.x,D=n.y,U=n.z;return s[0]=(1-(v+p))*I,s[1]=(d+b)*I,s[2]=(g-S)*I,s[3]=0,s[4]=(d-b)*D,s[5]=(1-(u+p))*D,s[6]=(m+M)*D,s[7]=0,s[8]=(g+S)*U,s[9]=(m-M)*U,s[10]=(1-(u+v))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=os.set(s[0],s[1],s[2]).length();const a=os.set(s[4],s[5],s[6]).length(),o=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);const c=1/r,h=1/a,f=1/o;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=f,Tn.elements[9]*=f,Tn.elements[10]*=f,e.setFromRotationMatrix(Tn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Fn,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Fn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ua)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Fn,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Fn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ua)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const os=new W,Tn=new ue,Nu=new W(0,0,0),Fu=new W(1,1,1),ai=new W,Lr=new W,ln=new W,pc=new ue,mc=new Si;class rn{constructor(t=0,e=0,n=0,s=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mc.setFromEuler(this),this.setFromQuaternion(mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class kh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zu=0;const gc=new W,ls=new Si,Wn=new ue,Ir=new W,Bs=new W,Ou=new W,Bu=new Si,xc=new W(1,0,0),_c=new W(0,1,0),vc=new W(0,0,1),Mc={type:"added"},ku={type:"removed"},cs={type:"childadded",child:null},Va={type:"childremoved",child:null};class De extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new W,e=new rn,n=new Si,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new jt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(xc,t)}rotateY(t){return this.rotateOnAxis(_c,t)}rotateZ(t){return this.rotateOnAxis(vc,t)}translateOnAxis(t,e){return gc.copy(t).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xc,t)}translateY(t){return this.translateOnAxis(_c,t)}translateZ(t){return this.translateOnAxis(vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ir.copy(t):Ir.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Bs,Ir,this.up):Wn.lookAt(Ir,Bs,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(Wn),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ku),Va.child=t,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Ou),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Bu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}De.DEFAULT_UP=new W(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const An=new W,Xn=new W,Wa=new W,qn=new W,hs=new W,fs=new W,yc=new W,Xa=new W,qa=new W,Ya=new W,$a=new Ie,ja=new Ie,Ka=new Ie;class Cn{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){An.subVectors(s,e),Xn.subVectors(n,e),Wa.subVectors(t,e);const a=An.dot(An),o=An.dot(Xn),l=An.dot(Wa),c=Xn.dot(Xn),h=Xn.dot(Wa),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return $a.setScalar(0),ja.setScalar(0),Ka.setScalar(0),$a.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,n),Ka.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($a,r.x),a.addScaledVector(ja,r.y),a.addScaledVector(Ka,r.z),a}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),Xn.subVectors(t,e),An.cross(Xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),An.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;hs.subVectors(s,n),fs.subVectors(r,n),Xa.subVectors(t,n);const l=hs.dot(Xa),c=fs.dot(Xa);if(l<=0&&c<=0)return e.copy(n);qa.subVectors(t,s);const h=hs.dot(qa),f=fs.dot(qa);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(hs,a);Ya.subVectors(t,r);const d=hs.dot(Ya),g=fs.dot(Ya);if(g>=0&&d<=g)return e.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(fs,o);const m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return yc.subVectors(r,s),o=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(yc,o);const p=1/(m+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(hs,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Za(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=wu(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Za(a,r,t+1/3),this.g=Za(a,r,t),this.b=Za(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){const n=Hh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return ce.workingToColorSpace(Ye.copy(this),t),Math.round(se(Ye.r*255,0,255))*65536+Math.round(se(Ye.g*255,0,255))*256+Math.round(se(Ye.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Ye.copy(this),e);const n=Ye.r,s=Ye.g,r=Ye.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=sn){ce.workingToColorSpace(Ye.copy(this),t);const e=Ye.r,n=Ye.g,s=Ye.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Dr);const n=Da(oi.h,Dr.h,e),s=Da(oi.s,Dr.s,e),r=Da(oi.l,Dr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new Nt;Nt.NAMES=Hh;let Hu=0;class Ji extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=Ms,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=xo,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==go&&(n.blendSrc=this.blendSrc),this.blendDst!==xo&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class tn extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ue=new W,Ur=new Jt;let Gu=0;class Re{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lc,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=nn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),s=nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lc&&(t.usage=this.usage),t}}class Gh extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vh extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Vu=0;const vn=new ue,Ja=new De,us=new W,cn=new Ei,ks=new Ei,Be=new W;class Ce extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zh(t)?Vh:Gh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Ja.lookAt(t),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(cn.min,ks.min),cn.expandByPoint(Be),Be.addVectors(cn.max,ks.max),cn.expandByPoint(Be)):(cn.expandByPoint(ks.min),cn.expandByPoint(ks.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Be.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(t,c),Be.add(us)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let F=0;F<n.count;F++)o[F]=new W,l[F]=new W;const c=new W,h=new W,f=new W,u=new Jt,d=new Jt,g=new Jt,v=new W,m=new W;function p(F,T,R){c.fromBufferAttribute(n,F),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,R),u.fromBufferAttribute(r,F),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,R),h.sub(c),f.sub(c),d.sub(u),g.sub(u);const x=1/(d.x*g.y-g.x*d.y);isFinite(x)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(x),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(x),o[F].add(v),o[T].add(v),o[R].add(v),l[F].add(m),l[T].add(m),l[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let F=0,T=M.length;F<T;++F){const R=M[F],x=R.start,_=R.count;for(let E=x,A=x+_;E<A;E+=3)p(t.getX(E+0),t.getX(E+1),t.getX(E+2))}const S=new W,b=new W,I=new W,D=new W;function U(F){I.fromBufferAttribute(s,F),D.copy(I);const T=o[F];S.copy(T),S.sub(I.multiplyScalar(I.dot(T))).normalize(),b.crossVectors(D,T);const x=b.dot(l[F])<0?-1:1;a.setXYZW(F,S.x,S.y,S.z,x)}for(let F=0,T=M.length;F<T;++F){const R=M[F],x=R.start,_=R.count;for(let E=x,A=x+_;E<A;E+=3)U(t.getX(E+0)),U(t.getX(E+1)),U(t.getX(E+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let u=0,d=t.count;u<d;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Re(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bc=new ue,Ci=new Bh,Nr=new Zi,Sc=new W,Fr=new W,zr=new W,Or=new W,Qa=new W,Br=new W,Ec=new W,kr=new W;class oe extends De{constructor(t=new Ce,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(Qa.fromBufferAttribute(f,t),a?Br.addScaledVector(Qa,h):Br.addScaledVector(Qa.sub(e),h))}e.add(Br)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(Nr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Nr,Sc)===null||Ci.origin.distanceToSquared(Sc)>(t.far-t.near)**2))&&(bc.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(bc),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,I=S;b<I;b+=3){const D=o.getX(b),U=o.getX(b+1),F=o.getX(b+2);s=Hr(this,p,t,n,c,h,f,D,U,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),S=o.getX(m+1),b=o.getX(m+2);s=Hr(this,a,t,n,c,h,f,M,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,I=S;b<I;b+=3){const D=b,U=b+1,F=b+2;s=Hr(this,p,t,n,c,h,f,D,U,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=m,S=m+1,b=m+2;s=Hr(this,a,t,n,c,h,f,M,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Wu(i,t,e,n,s,r,a,o){let l;if(t.side===Qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===vi,o),l===null)return null;kr.copy(o),kr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(kr);return c<e.near||c>e.far?null:{distance:c,point:kr.clone(),object:i}}function Hr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Fr),i.getVertexPosition(l,zr),i.getVertexPosition(c,Or);const h=Wu(i,t,e,n,Fr,zr,Or,Ec);if(h){const f=new W;Cn.getBarycoord(Ec,Fr,zr,Or,f),s&&(h.uv=Cn.getInterpolatedAttribute(s,o,l,c,f,new Jt)),r&&(h.uv1=Cn.getInterpolatedAttribute(r,o,l,c,f,new Jt)),a&&(h.normal=Cn.getInterpolatedAttribute(a,o,l,c,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new W,materialIndex:0};Cn.getNormal(Fr,zr,Or,u.normal),h.face=u,h.barycoord=f}return h}class ni extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(f,2));function g(v,m,p,M,S,b,I,D,U,F,T){const R=b/U,x=I/F,_=b/2,E=I/2,A=D/2,w=U+1,L=F+1;let G=0,O=0;const V=new W;for(let K=0;K<L;K++){const _t=K*x-E;for(let Pt=0;Pt<w;Pt++){const Vt=Pt*R-_;V[v]=Vt*M,V[m]=_t*S,V[p]=A,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[p]=D>0?1:-1,h.push(V.x,V.y,V.z),f.push(Pt/U),f.push(1-K/F),G+=1}}for(let K=0;K<F;K++)for(let _t=0;_t<U;_t++){const Pt=u+_t+w*K,Vt=u+_t+w*(K+1),ne=u+(_t+1)+w*(K+1),Kt=u+(_t+1)+w*K;l.push(Pt,Vt,Kt),l.push(Vt,ne,Kt),O+=6}o.addGroup(d,O,T),d+=O,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function As(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){const t={};for(let e=0;e<i.length;e++){const n=As(i[e]);for(const s in n)t[s]=n[s]}return t}function Xu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const qu={clone:As,merge:Ke};var Yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yu,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Xu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Xh extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new W,wc=new Jt,Tc=new Jt;class Mn extends Xh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=nl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nl*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,wc,Tc),e.subVectors(Tc,wc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ds=-90,ps=1;class ju extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(ds,ps,t,e);s.layers=this.layers,this.add(s);const r=new Mn(ds,ps,t,e);r.layers=this.layers,this.add(r);const a=new Mn(ds,ps,t,e);a.layers=this.layers,this.add(a);const o=new Mn(ds,ps,t,e);o.layers=this.layers,this.add(o);const l=new Mn(ds,ps,t,e);l.layers=this.layers,this.add(l);const c=new Mn(ds,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class qh extends Xe{constructor(t=[],e=Es,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ku extends ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ni(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:xi});r.uniforms.tEquirect.value=e;const a=new oe(s,r),o=e.minFilter;return e.minFilter===Hi&&(e.minFilter=Un),new ju(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class ye extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zu={type:"move"};class to{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Nl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new Nl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ju extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Qu extends Xe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=pn,h=pn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ac extends Re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ms=new ue,Rc=new ue,Gr=[],Cc=new Ei,td=new ue,Hs=new oe,Gs=new Zi;class Wi extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ac(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,td)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Cc.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(Cc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Gs.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),Rc.multiplyMatrices(n,ms),Hs.matrixWorld=Rc,Hs.raycast(t,Gr);for(let a=0,o=Gr.length;a<o;a++){const l=Gr[a];l.instanceId=r,l.object=this,e.push(l)}Gr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qu(new Float32Array(s*this.count),s,this.count,Cl,Nn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const eo=new W,ed=new W,nd=new jt;class Di{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=eo.subVectors(n,e).cross(ed.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(eo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||nd.getNormalMatrix(t),s=this.coplanarPoint(eo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new Zi,id=new Jt(.5,.5),Vr=new W;class Fl{constructor(t=new Di,e=new Di,n=new Di,s=new Di,r=new Di,a=new Di){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],S=r[13],b=r[14],I=r[15];if(s[0].setComponents(c-a,d-h,p-g,I-M).normalize(),s[1].setComponents(c+a,d+h,p+g,I+M).normalize(),s[2].setComponents(c+o,d+f,p+v,I+S).normalize(),s[3].setComponents(c-o,d-f,p-v,I-S).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,d-u,p-m,I-b).normalize();else if(s[4].setComponents(c-l,d-u,p-m,I-b).normalize(),e===Fn)s[5].setComponents(c+l,d+u,p+m,I+b).normalize();else if(e===ua)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){Pi.center.set(0,0,0);const e=id.distanceTo(t.center);return Pi.radius=.7071067811865476+e,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Vr.x=s.normal.x>0?t.max.x:t.min.x,Vr.y=s.normal.y>0?t.max.y:t.min.y,Vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sd extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Pc=new ue,il=new Bh,Wr=new Zi,Xr=new W;class Yh extends De{constructor(t=new Ce,e=new sd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(s),Wr.radius+=r,t.ray.intersectsSphere(Wr)===!1)return;Pc.copy(s).invert(),il.copy(t.ray).applyMatrix4(Pc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,v=d;g<v;g++){const m=c.getX(g);Xr.fromBufferAttribute(f,m),Lc(Xr,m,l,s,t,e,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,v=d;g<v;g++)Xr.fromBufferAttribute(f,g),Lc(Xr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Lc(i,t,e,n,s,r,a){const o=il.distanceSqToPoint(i);if(o<e){const l=new W;il.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class rd extends Xe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $h extends Xe{constructor(t,e,n=$i,s,r,a,o=pn,l=pn,c,h=sr,f=1){if(h!==sr&&h!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ul(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class jh extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class zl extends Ce{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,g=n*2+r,v=s+1,m=new W,p=new W;for(let M=0;M<=g;M++){let S=0,b=0,I=0,D=0;if(M<=n){const T=M/n,R=T*Math.PI/2;b=-h-t*Math.cos(R),I=t*Math.sin(R),D=-t*Math.cos(R),S=T*f}else if(M<=n+r){const T=(M-n)/r;b=-h+T*e,I=t,D=0,S=f+T*u}else{const T=(M-n-r)/n,R=T*Math.PI/2;b=h+t*Math.sin(R),I=t*Math.cos(R),D=t*Math.sin(R),S=f+u+T*f}const U=Math.max(0,Math.min(1,S/d));let F=0;M===0?F=.5/s:M===g&&(F=-.5/s);for(let T=0;T<=s;T++){const R=T/s,x=R*Math.PI*2,_=Math.sin(x),E=Math.cos(x);p.x=-I*E,p.y=b,p.z=I*_,o.push(p.x,p.y,p.z),m.set(-I*E,D,I*_),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+F,U)}if(M>0){const T=(M-1)*v;for(let R=0;R<s;R++){const x=T+R,_=T+R+1,E=M*v+R,A=M*v+R+1;a.push(x,_,E),a.push(_,A,E)}}}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ol extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new W,h=new Jt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ve extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let g=0;const v=[],m=n/2;let p=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(d,2));function M(){const b=new W,I=new W;let D=0;const U=(e-t)/n;for(let F=0;F<=r;F++){const T=[],R=F/r,x=R*(e-t)+t;for(let _=0;_<=s;_++){const E=_/s,A=E*l+o,w=Math.sin(A),L=Math.cos(A);I.x=x*w,I.y=-R*n+m,I.z=x*L,f.push(I.x,I.y,I.z),b.set(w,U,L).normalize(),u.push(b.x,b.y,b.z),d.push(E,1-R),T.push(g++)}v.push(T)}for(let F=0;F<s;F++)for(let T=0;T<r;T++){const R=v[T][F],x=v[T+1][F],_=v[T+1][F+1],E=v[T][F+1];(t>0||T!==0)&&(h.push(R,x,E),D+=3),(e>0||T!==r-1)&&(h.push(x,_,E),D+=3)}c.addGroup(p,D,0),p+=D}function S(b){const I=g,D=new Jt,U=new W;let F=0;const T=b===!0?t:e,R=b===!0?1:-1;for(let _=1;_<=s;_++)f.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),g++;const x=g;for(let _=0;_<=s;_++){const A=_/s*l+o,w=Math.cos(A),L=Math.sin(A);U.x=T*L,U.y=m*R,U.z=T*w,f.push(U.x,U.y,U.z),u.push(0,R,0),D.x=w*.5+.5,D.y=L*.5*R+.5,d.push(D.x,D.y),g++}for(let _=0;_<s;_++){const E=I+_,A=x+_;b===!0?h.push(A,A+1,E):h.push(A+1,A,E),F+=3}c.addGroup(p,F,b===!0?1:2),p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mi extends ve{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Mi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sa extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const S=new W,b=new W,I=new W;for(let D=0;D<e.length;D+=3)d(e[D+0],S),d(e[D+1],b),d(e[D+2],I),l(S,b,I,M)}function l(M,S,b,I){const D=I+1,U=[];for(let F=0;F<=D;F++){U[F]=[];const T=M.clone().lerp(b,F/D),R=S.clone().lerp(b,F/D),x=D-F;for(let _=0;_<=x;_++)_===0&&F===D?U[F][_]=T:U[F][_]=T.clone().lerp(R,_/x)}for(let F=0;F<D;F++)for(let T=0;T<2*(D-F)-1;T++){const R=Math.floor(T/2);T%2===0?(u(U[F][R+1]),u(U[F+1][R]),u(U[F][R])):(u(U[F][R+1]),u(U[F+1][R+1]),u(U[F+1][R]))}}function c(M){const S=new W;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(M),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function h(){const M=new W;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];const b=m(M)/2/Math.PI+.5,I=p(M)/Math.PI+.5;a.push(b,1-I)}g(),f()}function f(){for(let M=0;M<a.length;M+=6){const S=a[M+0],b=a[M+2],I=a[M+4],D=Math.max(S,b,I),U=Math.min(S,b,I);D>.9&&U<.1&&(S<.2&&(a[M+0]+=1),b<.2&&(a[M+2]+=1),I<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,S){const b=M*3;S.x=t[b+0],S.y=t[b+1],S.z=t[b+2]}function g(){const M=new W,S=new W,b=new W,I=new W,D=new Jt,U=new Jt,F=new Jt;for(let T=0,R=0;T<r.length;T+=9,R+=6){M.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),b.set(r[T+6],r[T+7],r[T+8]),D.set(a[R+0],a[R+1]),U.set(a[R+2],a[R+3]),F.set(a[R+4],a[R+5]),I.copy(M).add(S).add(b).divideScalar(3);const x=m(I);v(D,R+0,M,x),v(U,R+2,S,x),v(F,R+4,b,x)}}function v(M,S,b,I){I<0&&M.x===1&&(a[S]=M.x-1),b.x===0&&b.z===0&&(a[S]=I/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sa(t.vertices,t.indices,t.radius,t.details)}}function ad(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Kh(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=fd(i,t,r,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,f=-1/0;for(let u=e;u<s;u+=e){const d=i[u],g=i[u+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return lr(r,a,e,o,l,c,0),a}function Kh(i,t,e,n,s){let r;if(s===bd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ic(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ic(a/n|0,i[a],i[a+1],r);return r&&Rs(r,r.next)&&(hr(r),r=r.next),r}function Ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rs(e,e.next)||Ae(e.prev,e,e.next)===0)){if(hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function lr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&gd(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?ld(i,n,s,r):od(i)){t.push(l.i,i.i,c.i),hr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=cd(Ki(i),t),lr(i,t,e,n,s,r,2)):a===2&&hd(i,t,e,n,s,r):lr(Ki(i),t,e,n,s,r,1);break}}}function od(i){const t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Ws(s,o,r,l,a,c,g.x,g.y)&&Ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ld(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Ae(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),g=Math.min(h,f,u),v=Math.max(o,l,c),m=Math.max(h,f,u),p=sl(d,g,t,e,n),M=sl(v,m,t,e,n);let S=i.prevZ,b=i.nextZ;for(;S&&S.z>=p&&b&&b.z<=M;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Ws(o,h,l,f,c,u,S.x,S.y)&&Ae(S.prev,S,S.next)>=0||(S=S.prevZ,b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Ws(o,h,l,f,c,u,b.x,b.y)&&Ae(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Ws(o,h,l,f,c,u,S.x,S.y)&&Ae(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;b&&b.z<=M;){if(b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Ws(o,h,l,f,c,u,b.x,b.y)&&Ae(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function cd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Rs(n,s)&&Jh(n,e,e.next,s)&&cr(n,s)&&cr(s,n)&&(t.push(n.i,e.i,s.i),hr(e),hr(e.next),e=i=s),e=e.next}while(e!==i);return Ki(e)}function hd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vd(a,o)){let l=Qh(a,o);a=Ki(a,a.next),l=Ki(l,l.next),lr(a,t,e,n,s,r,0),lr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function fd(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Kh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_d(c))}s.sort(ud);for(let r=0;r<s.length;r++)e=dd(s[r],e);return e}function ud(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function dd(i,t){const e=pd(i,t);if(!e)return t;const n=Qh(e,i);return Ki(n,n.next),Ki(e,e.next)}function pd(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Rs(i,e))return e;do{if(Rs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Zh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);cr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&md(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function md(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function gd(i,t,e,n){let s=i;do s.z===0&&(s.z=sl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xd(s)}function xd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function sl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _d(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Zh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ws(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Zh(i,t,e,n,s,r,a,o)}function vd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Md(i,t)&&(cr(i,t)&&cr(t,i)&&yd(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||Rs(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rs(i,t){return i.x===t.x&&i.y===t.y}function Jh(i,t,e,n){const s=Yr(Ae(i,t,e)),r=Yr(Ae(i,t,n)),a=Yr(Ae(e,n,i)),o=Yr(Ae(e,n,t));return!!(s!==r&&a!==o||s===0&&qr(i,e,t)||r===0&&qr(i,n,t)||a===0&&qr(e,i,n)||o===0&&qr(e,t,n))}function qr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Yr(i){return i>0?1:i<0?-1:0}function Md(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Jh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function cr(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function yd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qh(i,t){const e=rl(i.i,i.x,i.y),n=rl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ic(i,t,e,n){const s=rl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Sd{static triangulate(t,e,n=2){return ad(t,e,n)}}class da{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return da.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Dc(t),Uc(n,t);let a=t.length;e.forEach(Dc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Uc(n,e[l]);const o=Sd.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Dc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Uc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ea extends Sa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ea(t.radius,t.detail)}}class Bl extends Sa{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bl(t.radius,t.detail)}}class kn extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*u-a;for(let S=0;S<c;S++){const b=S*f-r;g.push(b,-M,0),v.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const S=M+c*p,b=M+c*(p+1),I=M+1+c*(p+1),D=M+1+c*p;d.push(S,b,D),d.push(b,I,D)}this.setIndex(d),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.width,t.height,t.widthSegments,t.heightSegments)}}class We extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new W,u=new W,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],S=p/n;let b=0;p===0&&a===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let I=0;I<=e;I++){const D=I/e;f.x=-t*Math.cos(s+D*r)*Math.sin(a+S*o),f.y=t*Math.cos(a+S*o),f.z=t*Math.sin(s+D*r)*Math.sin(a+S*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(D+b,1-S),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const S=h[p][M+1],b=h[p][M],I=h[p+1][M],D=h[p+1][M+1];(p!==0||a>0)&&d.push(S,b,D),(p!==n-1||l<Math.PI)&&d.push(b,I,D)}this.setIndex(d),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bn extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new W,f=new W,u=new W;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;a.push(v,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class tf extends Ji{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Nt(16777215),this.specular=new Nt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class un extends Ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ed extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wd extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const no={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Td{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Ad=new Td;class kl{constructor(t){this.manager=t!==void 0?t:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}kl.DEFAULT_MATERIAL_NAME="__DEFAULT";const gs=new WeakMap;class Rd extends kl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=no.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=gs.get(a);f===void 0&&(f=[],gs.set(a,f)),f.push({onLoad:e,onError:s})}return a}const o=ar("img");function l(){h(),e&&e(this);const f=gs.get(this)||[];for(let u=0;u<f.length;u++){const d=f[u];d.onLoad&&d.onLoad(this)}gs.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),no.remove(`image:${t}`);const u=gs.get(this)||[];for(let d=0;d<u.length;d++){const g=u[d];g.onError&&g.onError(f)}gs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),no.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class Cd extends kl{constructor(t){super(t)}load(t,e,n,s){const r=new Xe,a=new Rd(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class ef extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Pd extends ef{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const io=new ue,Nc=new W,Fc=new W;class Ld{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fl,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Nc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nc),Fc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fc),e.updateMatrixWorld(),io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(io,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(io)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class nf extends Xh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Id extends Ld{constructor(){super(new nf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dd extends ef{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Id}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ud extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function zc(i,t,e,n){const s=Nd(n);switch(e){case Dh:return i*t;case Cl:return i*t/s.components*s.byteLength;case Pl:return i*t/s.components*s.byteLength;case Nh:return i*t*2/s.components*s.byteLength;case Ll:return i*t*2/s.components*s.byteLength;case Uh:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Il:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:case Lo:return Math.max(i,16)*Math.max(t,8)/4;case Ro:case Po:return Math.max(i,8)*Math.max(t,8)/2;case Io:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jo:case Ko:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jo:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nd(i){switch(i){case Bn:case Ch:return{byteLength:1,components:1};case nr:case Ph:case pr:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case $i:case Tl:case Nn:return{byteLength:4,components:1};case Lh:case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wl);function sf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fd(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){const g=f[u],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){const v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Od=`#ifdef USE_ALPHAHASH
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
#endif`,Bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vd=`#ifdef USE_AOMAP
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
#endif`,Wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xd=`#ifdef USE_BATCHING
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
#endif`,qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Zd=`#ifdef USE_BUMPMAP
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
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ap=`#define PI 3.141592653589793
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
} // validated`,op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lp=`vec3 transformedNormal = objectNormal;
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
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rp=`uniform bool receiveShadow;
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
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Up=`PhysicalMaterial material;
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
#endif`,Np=`struct PhysicalMaterial {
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
}`,Fp=`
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qp=`#if defined( USE_POINTS_UV )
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
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ym=`float getShadowMask() {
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
}`,bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#define LAMBERT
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
}`,Qm=`#define LAMBERT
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
}`,t0=`#define MATCAP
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
}`,e0=`#define MATCAP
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
}`,n0=`#define NORMAL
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
}`,i0=`#define NORMAL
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
}`,s0=`#define PHONG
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
}`,r0=`#define PHONG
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
}`,a0=`#define STANDARD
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
}`,o0=`#define STANDARD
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
}`,l0=`#define TOON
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
}`,c0=`#define TOON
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
}`,h0=`uniform float size;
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
}`,f0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,d0=`uniform vec3 color;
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
}`,p0=`uniform float rotation;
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
}`,m0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:zd,alphahash_pars_fragment:Od,alphamap_fragment:Bd,alphamap_pars_fragment:kd,alphatest_fragment:Hd,alphatest_pars_fragment:Gd,aomap_fragment:Vd,aomap_pars_fragment:Wd,batching_pars_vertex:Xd,batching_vertex:qd,begin_vertex:Yd,beginnormal_vertex:$d,bsdfs:jd,iridescence_fragment:Kd,bumpmap_pars_fragment:Zd,clipping_planes_fragment:Jd,clipping_planes_pars_fragment:Qd,clipping_planes_pars_vertex:tp,clipping_planes_vertex:ep,color_fragment:np,color_pars_fragment:ip,color_pars_vertex:sp,color_vertex:rp,common:ap,cube_uv_reflection_fragment:op,defaultnormal_vertex:lp,displacementmap_pars_vertex:cp,displacementmap_vertex:hp,emissivemap_fragment:fp,emissivemap_pars_fragment:up,colorspace_fragment:dp,colorspace_pars_fragment:pp,envmap_fragment:mp,envmap_common_pars_fragment:gp,envmap_pars_fragment:xp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Cp,envmap_vertex:vp,fog_vertex:Mp,fog_pars_vertex:yp,fog_fragment:bp,fog_pars_fragment:Sp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:wp,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:Ap,lights_pars_begin:Rp,lights_toon_fragment:Pp,lights_toon_pars_fragment:Lp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Dp,lights_physical_fragment:Up,lights_physical_pars_fragment:Np,lights_fragment_begin:Fp,lights_fragment_maps:zp,lights_fragment_end:Op,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:kp,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:Gp,map_fragment:Vp,map_pars_fragment:Wp,map_particle_fragment:Xp,map_particle_pars_fragment:qp,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:$p,morphinstance_vertex:jp,morphcolor_vertex:Kp,morphnormal_vertex:Zp,morphtarget_pars_vertex:Jp,morphtarget_vertex:Qp,normal_fragment_begin:tm,normal_fragment_maps:em,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:hm,packing:fm,premultiplied_alpha_fragment:um,project_vertex:dm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:vm,shadowmap_vertex:Mm,shadowmask_pars_fragment:ym,skinbase_vertex:bm,skinning_pars_vertex:Sm,skinning_vertex:Em,skinnormal_vertex:wm,specularmap_fragment:Tm,specularmap_pars_fragment:Am,tonemapping_fragment:Rm,tonemapping_pars_fragment:Cm,transmission_fragment:Pm,transmission_pars_fragment:Lm,uv_pars_fragment:Im,uv_pars_vertex:Dm,uv_vertex:Um,worldpos_vertex:Nm,background_vert:Fm,background_frag:zm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:km,cube_frag:Hm,depth_vert:Gm,depth_frag:Vm,distanceRGBA_vert:Wm,distanceRGBA_frag:Xm,equirect_vert:qm,equirect_frag:Ym,linedashed_vert:$m,linedashed_frag:jm,meshbasic_vert:Km,meshbasic_frag:Zm,meshlambert_vert:Jm,meshlambert_frag:Qm,meshmatcap_vert:t0,meshmatcap_frag:e0,meshnormal_vert:n0,meshnormal_frag:i0,meshphong_vert:s0,meshphong_frag:r0,meshphysical_vert:a0,meshphysical_frag:o0,meshtoon_vert:l0,meshtoon_frag:c0,points_vert:h0,points_frag:f0,shadow_vert:u0,shadow_frag:d0,sprite_vert:p0,sprite_frag:m0},At={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Ln={basic:{uniforms:Ke([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ke([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ke([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ke([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ke([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ke([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ke([At.points,At.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ke([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ke([At.common,At.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ke([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ke([At.sprite,At.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ke([At.common,At.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ke([At.lights,At.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Ln.physical={uniforms:Ke([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const $r={r:0,b:0,g:0},Li=new rn,g0=new ue;function x0(i,t,e,n,s,r,a){const o=new Nt(0);let l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?e:t).get(b)),b}function v(S){let b=!1;const I=g(S);I===null?p(o,l):I&&I.isColor&&(p(I,1),b=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,b){const I=g(b);I&&(I.isCubeTexture||I.mapping===ba)?(h===void 0&&(h=new oe(new ni(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:As(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,U,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Li.copy(b.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(g0.makeRotationFromEuler(Li)),h.material.toneMapped=ce.getTransfer(I.colorSpace)!==me,(f!==I||u!==I.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=I,u=I.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new oe(new kn(2,2),new En({name:"BackgroundMaterial",uniforms:As(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ce.getTransfer(I.colorSpace)!==me,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(f!==I||u!==I.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=I,u=I.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,b){S.getRGB($r,Wh(i)),n.buffers.color.setClear($r.r,$r.g,$r.b,b,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:v,addToRenderList:m,dispose:M}}function _0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(R,x,_,E,A){let w=!1;const L=f(E,_,x);r!==L&&(r=L,c(r.object)),w=d(R,E,_,A),w&&g(R,E,_,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(w||a)&&(a=!1,b(R,x,_,E),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,x,_){const E=_.wireframe===!0;let A=n[R.id];A===void 0&&(A={},n[R.id]=A);let w=A[x.id];w===void 0&&(w={},A[x.id]=w);let L=w[E];return L===void 0&&(L=u(l()),w[E]=L),L}function u(R){const x=[],_=[],E=[];for(let A=0;A<e;A++)x[A]=0,_[A]=0,E[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:_,attributeDivisors:E,object:R,attributes:{},index:null}}function d(R,x,_,E){const A=r.attributes,w=x.attributes;let L=0;const G=_.getAttributes();for(const O in G)if(G[O].location>=0){const K=A[O];let _t=w[O];if(_t===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(_t=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(_t=R.instanceColor)),K===void 0||K.attribute!==_t||_t&&K.data!==_t.data)return!0;L++}return r.attributesNum!==L||r.index!==E}function g(R,x,_,E){const A={},w=x.attributes;let L=0;const G=_.getAttributes();for(const O in G)if(G[O].location>=0){let K=w[O];K===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(K=R.instanceColor));const _t={};_t.attribute=K,K&&K.data&&(_t.data=K.data),A[O]=_t,L++}r.attributes=A,r.attributesNum=L,r.index=E}function v(){const R=r.newAttributes;for(let x=0,_=R.length;x<_;x++)R[x]=0}function m(R){p(R,0)}function p(R,x){const _=r.newAttributes,E=r.enabledAttributes,A=r.attributeDivisors;_[R]=1,E[R]===0&&(i.enableVertexAttribArray(R),E[R]=1),A[R]!==x&&(i.vertexAttribDivisor(R,x),A[R]=x)}function M(){const R=r.newAttributes,x=r.enabledAttributes;for(let _=0,E=x.length;_<E;_++)x[_]!==R[_]&&(i.disableVertexAttribArray(_),x[_]=0)}function S(R,x,_,E,A,w,L){L===!0?i.vertexAttribIPointer(R,x,_,A,w):i.vertexAttribPointer(R,x,_,E,A,w)}function b(R,x,_,E){v();const A=E.attributes,w=_.getAttributes(),L=x.defaultAttributeValues;for(const G in w){const O=w[G];if(O.location>=0){let V=A[G];if(V===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),V!==void 0){const K=V.normalized,_t=V.itemSize,Pt=t.get(V);if(Pt===void 0)continue;const Vt=Pt.buffer,ne=Pt.type,Kt=Pt.bytesPerElement,at=ne===i.INT||ne===i.UNSIGNED_INT||V.gpuType===Tl;if(V.isInterleavedBufferAttribute){const ut=V.data,ft=ut.stride,Et=V.offset;if(ut.isInstancedInterleavedBuffer){for(let wt=0;wt<O.locationSize;wt++)p(O.location+wt,ut.meshPerAttribute);R.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let wt=0;wt<O.locationSize;wt++)m(O.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let wt=0;wt<O.locationSize;wt++)S(O.location+wt,_t/O.locationSize,ne,K,ft*Kt,(Et+_t/O.locationSize*wt)*Kt,at)}else{if(V.isInstancedBufferAttribute){for(let ut=0;ut<O.locationSize;ut++)p(O.location+ut,V.meshPerAttribute);R.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ut=0;ut<O.locationSize;ut++)m(O.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let ut=0;ut<O.locationSize;ut++)S(O.location+ut,_t/O.locationSize,ne,K,_t*Kt,_t/O.locationSize*ut*Kt,at)}}else if(L!==void 0){const K=L[G];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(O.location,K);break;case 3:i.vertexAttrib3fv(O.location,K);break;case 4:i.vertexAttrib4fv(O.location,K);break;default:i.vertexAttrib1fv(O.location,K)}}}}M()}function I(){F();for(const R in n){const x=n[R];for(const _ in x){const E=x[_];for(const A in E)h(E[A].object),delete E[A];delete x[_]}delete n[R]}}function D(R){if(n[R.id]===void 0)return;const x=n[R.id];for(const _ in x){const E=x[_];for(const A in E)h(E[A].object),delete E[A];delete x[_]}delete n[R.id]}function U(R){for(const x in n){const _=n[x];if(_[R.id]===void 0)continue;const E=_[R.id];for(const A in E)h(E[A].object),delete E[A];delete _[R.id]}}function F(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:T,dispose:I,releaseStatesOfGeometry:D,releaseStatesOfProgram:U,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function v0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*u[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function M0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==Pn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){const F=U===pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==Bn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Nn&&!F)}function l(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:I,maxSamples:D}}function y0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Di,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,S=M*4;let b=p.clippingState||null;l.value=b,b=h(g,u,S,d);for(let I=0;I!==S;++I)b[I]=e[I];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,b=d;S!==v;++S,b+=4)a.copy(f[S]).applyMatrix4(M,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function b0(i){let t=new WeakMap;function e(a,o){return o===wo?a.mapping=Es:o===To&&(a.mapping=ws),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===wo||o===To)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Ku(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const _s=4,Oc=[.125,.215,.35,.446,.526,.582],Oi=20,so=new nf,Bc=new Nt;let ro=null,ao=0,oo=0,lo=!1;const Ui=(1+Math.sqrt(5))/2,xs=1/Ui,kc=[new W(-Ui,xs,0),new W(Ui,xs,0),new W(-xs,0,Ui),new W(xs,0,Ui),new W(0,Ui,-xs),new W(0,Ui,xs),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],S0=new W;class Hc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=S0}=r;ro=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ro,ao,oo),this._renderer.xr.enabled=lo,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Es||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ro=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:pr,format:Pn,colorSpace:Ts,depthBuffer:!1},s=Gc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E0(r)),this._blurMaterial=w0(r,t,e)}return s}_compileMaterial(t){const e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,so)}_sceneToCubeUV(t,e,n,s,r){const l=new Mn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Bc),f.toneMapping=_i,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const v=new tn({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),m=new oe(new ni,v);let p=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,p=!0):(v.color.copy(Bc),p=!0);for(let S=0;S<6;S++){const b=S%3;b===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):b===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const I=this._cubeSize;jr(s,b*I,S>2?I:0,I,I),f.setRenderTarget(s),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Es||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;jr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,so)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=kc[(s-r-1)%kc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new oe(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Oi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Oi;m>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Oi}`);const p=[];let M=0;for(let U=0;U<Oi;++U){const F=U/v,T=Math.exp(-F*F/2);p.push(T),U===0?M+=T:U<m&&(M+=2*T)}for(let U=0;U<p.length;U++)p[U]=p[U]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;const b=this._sizeLods[s],I=3*b*(s>S-_s?s-S+_s:0),D=4*(this._cubeSize-b);jr(e,I,D,3*b,2*b),l.setRenderTarget(e),l.render(f,so)}}function E0(i){const t=[],e=[],n=[];let s=i;const r=i-_s+1+Oc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-_s?l=Oc[a-i+_s-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*d),S=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let D=0;D<d;D++){const U=D%3*2/3-1,F=D>2?0:-1,T=[U,F,0,U+2/3,F,0,U+2/3,F+1,0,U,F,0,U+2/3,F+1,0,U,F+1,0];M.set(T,v*g*D),S.set(u,m*g*D);const R=[D,D,D,D,D,D];b.set(R,p*g*D)}const I=new Ce;I.setAttribute("position",new Re(M,v)),I.setAttribute("uv",new Re(S,m)),I.setAttribute("faceIndex",new Re(b,p)),t.push(I),s>_s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gc(i,t,e){const n=new ji(i,t,e);return n.texture.mapping=ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function w0(i,t,e){const n=new Float32Array(Oi),s=new W(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Vc(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Wc(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Hl(){return`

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
	`}function T0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===wo||l===To,h=l===Es||l===ws;if(c||h){let f=t.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Hc(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Hc(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function A0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function R0(i,t,e,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(f){const u=[],d=f.index,g=f.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let S=0,b=M.length;S<b;S+=3){const I=M[S+0],D=M[S+1],U=M[S+2];u.push(I,D,D,U,U,I)}}else if(g!==void 0){const M=g.array;v=g.version;for(let S=0,b=M.length/3-1;S<b;S+=3){const I=S+0,D=S+1,U=S+2;u.push(I,D,D,U,U,I)}}else return;const m=new(zh(u)?Vh:Gh)(u,1);m.version=v;const p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function C0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*a,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(u,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*v[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function P0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function L0(i,t,e){const n=new WeakMap,s=new Ie;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let R=function(){F.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var d=R;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let b=0;g===!0&&(b=1),v===!0&&(b=2),m===!0&&(b=3);let I=o.attributes.position.count*b,D=1;I>t.maxTextureSize&&(D=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const U=new Float32Array(I*D*4*f),F=new Oh(U,I,D,f);F.type=Nn,F.needsUpdate=!0;const T=b*4;for(let x=0;x<f;x++){const _=p[x],E=M[x],A=S[x],w=I*D*4*x;for(let L=0;L<_.count;L++){const G=L*T;g===!0&&(s.fromBufferAttribute(_,L),U[w+G+0]=s.x,U[w+G+1]=s.y,U[w+G+2]=s.z,U[w+G+3]=0),v===!0&&(s.fromBufferAttribute(E,L),U[w+G+4]=s.x,U[w+G+5]=s.y,U[w+G+6]=s.z,U[w+G+7]=0),m===!0&&(s.fromBufferAttribute(A,L),U[w+G+8]=s.x,U[w+G+9]=s.y,U[w+G+10]=s.z,U[w+G+11]=A.itemSize===4?s.w:1)}}u={count:f,texture:F,size:new Jt(I,D)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function I0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const rf=new Xe,Xc=new $h(1,1),af=new Oh,of=new Du,lf=new qh,qc=[],Yc=[],$c=new Float32Array(16),jc=new Float32Array(9),Kc=new Float32Array(4);function Ds(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=qc[s];if(r===void 0&&(r=new Float32Array(s),qc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wa(i,t){let e=Yc[t];e===void 0&&(e=new Int32Array(t),Yc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function D0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function U0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function N0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function F0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function z0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;Kc.set(n),i.uniformMatrix2fv(this.addr,!1,Kc),Oe(e,n)}}function O0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;jc.set(n),i.uniformMatrix3fv(this.addr,!1,jc),Oe(e,n)}}function B0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;$c.set(n),i.uniformMatrix4fv(this.addr,!1,$c),Oe(e,n)}}function k0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function H0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function G0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function V0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function W0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function X0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function Y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function $0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xc.compareFunction=Fh,r=Xc):r=rf,e.setTexture2D(t||r,s)}function j0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||of,s)}function K0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lf,s)}function Z0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||af,s)}function J0(i){switch(i){case 5126:return D0;case 35664:return U0;case 35665:return N0;case 35666:return F0;case 35674:return z0;case 35675:return O0;case 35676:return B0;case 5124:case 35670:return k0;case 35667:case 35671:return H0;case 35668:case 35672:return G0;case 35669:case 35673:return V0;case 5125:return W0;case 36294:return X0;case 36295:return q0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return Z0}}function Q0(i,t){i.uniform1fv(this.addr,t)}function tg(i,t){const e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function eg(i,t){const e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function ng(i,t){const e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function ig(i,t){const e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sg(i,t){const e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rg(i,t){const e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ag(i,t){i.uniform1iv(this.addr,t)}function og(i,t){i.uniform2iv(this.addr,t)}function lg(i,t){i.uniform3iv(this.addr,t)}function cg(i,t){i.uniform4iv(this.addr,t)}function hg(i,t){i.uniform1uiv(this.addr,t)}function fg(i,t){i.uniform2uiv(this.addr,t)}function ug(i,t){i.uniform3uiv(this.addr,t)}function dg(i,t){i.uniform4uiv(this.addr,t)}function pg(i,t,e){const n=this.cache,s=t.length,r=wa(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||rf,r[a])}function mg(i,t,e){const n=this.cache,s=t.length,r=wa(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||of,r[a])}function gg(i,t,e){const n=this.cache,s=t.length,r=wa(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||lf,r[a])}function xg(i,t,e){const n=this.cache,s=t.length,r=wa(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||af,r[a])}function _g(i){switch(i){case 5126:return Q0;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return fg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}class vg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=J0(e.type)}}class Mg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_g(e.type)}}class yg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const co=/(\w+)(\])?(\[|\.)?/g;function Zc(i,t){i.seq.push(t),i.map[t.id]=t}function bg(i,t,e){const n=i.name,s=n.length;for(co.lastIndex=0;;){const r=co.exec(n),a=co.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zc(e,c===void 0?new vg(o,i,t):new Mg(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new yg(o),Zc(e,f)),e=f}}}class sa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);bg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Jc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Sg=37297;let Eg=0;function wg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Qc=new jt;function Tg(i){ce._getMatrix(Qc,ce.workingColorSpace,i);const t=`mat3( ${Qc.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case fa:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function th(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+wg(i.getShaderSource(t),o)}else return r}function Ag(i,t){const e=Tg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rg(i,t){let e;switch(t){case lu:e="Linear";break;case cu:e="Reinhard";break;case hu:e="Cineon";break;case fu:e="ACESFilmic";break;case du:e="AgX";break;case Ah:e="Neutral";break;case uu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Kr=new W;function Cg(){ce.getLuminanceCoefficients(Kr);const i=Kr.x.toFixed(4),t=Kr.y.toFixed(4),e=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function Lg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ig(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Xs(i){return i!==""}function eh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(i){return i.replace(Dg,Ng)}const Ug=new Map;function Ng(i,t){let e=Zt[t];if(e===void 0){const n=Ug.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return al(e)}const Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(i){return i.replace(Fg,zg)}function zg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Og(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function Bg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Es:case ws:t="ENVMAP_TYPE_CUBE";break;case ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ws&&(t="ENVMAP_MODE_REFRACTION"),t}function Hg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ya:t="ENVMAP_BLENDING_MULTIPLY";break;case au:t="ENVMAP_BLENDING_MIX";break;case ou:t="ENVMAP_BLENDING_ADD";break}return t}function Gg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Vg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Og(e),c=Bg(e),h=kg(e),f=Hg(e),u=Gg(e),d=Pg(e),g=Lg(r),v=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),p.length>0&&(p+=`
`)):(m=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),p=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Zt.tonemapping_pars_fragment:"",e.toneMapping!==_i?Rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Ag("linearToOutputTexel",e.outputColorSpace),Cg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),a=al(a),a=eh(a,e),a=nh(a,e),o=al(o),o=eh(o,e),o=nh(o,e),a=ih(a),o=ih(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=M+m+a,b=M+p+o,I=Jc(s,s.VERTEX_SHADER,S),D=Jc(s,s.FRAGMENT_SHADER,b);s.attachShader(v,I),s.attachShader(v,D),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function U(x){if(i.debug.checkShaderErrors){const _=s.getProgramInfoLog(v)||"",E=s.getShaderInfoLog(I)||"",A=s.getShaderInfoLog(D)||"",w=_.trim(),L=E.trim(),G=A.trim();let O=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,D);else{const K=th(s,I,"vertex"),_t=th(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+w+`
`+K+`
`+_t)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(L===""||G==="")&&(V=!1);V&&(x.diagnostics={runnable:O,programLog:w,vertexShader:{log:L,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(I),s.deleteShader(D),F=new sa(s,v),T=Ig(s,v)}let F;this.getUniforms=function(){return F===void 0&&U(this),F};let T;this.getAttributes=function(){return T===void 0&&U(this),T};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,Sg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Eg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=D,this}let Wg=0;class Xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new qg(t),e.set(t,n)),n}}class qg{constructor(t){this.id=Wg++,this.code=t,this.usedTimes=0}}function Yg(i,t,e,n,s,r,a){const o=new kh,l=new Xg,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,R,x,_,E){const A=_.fog,w=E.geometry,L=T.isMeshStandardMaterial?_.environment:null,G=(T.isMeshStandardMaterial?e:t).get(T.envMap||L),O=G&&G.mapping===ba?G.image.height:null,V=g[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const K=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,_t=K!==void 0?K.length:0;let Pt=0;w.morphAttributes.position!==void 0&&(Pt=1),w.morphAttributes.normal!==void 0&&(Pt=2),w.morphAttributes.color!==void 0&&(Pt=3);let Vt,ne,Kt,at;if(V){const Qt=Ln[V];Vt=Qt.vertexShader,ne=Qt.fragmentShader}else Vt=T.vertexShader,ne=T.fragmentShader,l.update(T),Kt=l.getVertexShaderID(T),at=l.getFragmentShaderID(T);const ut=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Et=E.isInstancedMesh===!0,wt=E.isBatchedMesh===!0,Ht=!!T.map,fe=!!T.matcap,z=!!G,re=!!T.aoMap,Ot=!!T.lightMap,Ft=!!T.bumpMap,It=!!T.normalMap,B=!!T.displacementMap,J=!!T.emissiveMap,et=!!T.metalnessMap,ct=!!T.roughnessMap,pt=T.anisotropy>0,P=T.clearcoat>0,y=T.dispersion>0,k=T.iridescence>0,$=T.sheen>0,Q=T.transmission>0,q=pt&&!!T.anisotropyMap,mt=P&&!!T.clearcoatMap,ot=P&&!!T.clearcoatNormalMap,j=P&&!!T.clearcoatRoughnessMap,rt=k&&!!T.iridescenceMap,Z=k&&!!T.iridescenceThicknessMap,st=$&&!!T.sheenColorMap,Mt=$&&!!T.sheenRoughnessMap,yt=!!T.specularMap,xt=!!T.specularColorMap,gt=!!T.specularIntensityMap,H=Q&&!!T.transmissionMap,ht=Q&&!!T.thicknessMap,lt=!!T.gradientMap,Tt=!!T.alphaMap,dt=T.alphaTest>0,it=!!T.alphaHash,Lt=!!T.extensions;let zt=_i;T.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(zt=i.toneMapping);const ae={shaderID:V,shaderType:T.type,shaderName:T.name,vertexShader:Vt,fragmentShader:ne,defines:T.defines,customVertexShaderID:Kt,customFragmentShaderID:at,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:wt,batchingColor:wt&&E._colorsTexture!==null,instancing:Et,instancingColor:Et&&E.instanceColor!==null,instancingMorph:Et&&E.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Ts,alphaToCoverage:!!T.alphaToCoverage,map:Ht,matcap:fe,envMap:z,envMapMode:z&&G.mapping,envMapCubeUVHeight:O,aoMap:re,lightMap:Ot,bumpMap:Ft,normalMap:It,displacementMap:u&&B,emissiveMap:J,normalMapObjectSpace:It&&T.normalMapType===xu,normalMapTangentSpace:It&&T.normalMapType===Dl,metalnessMap:et,roughnessMap:ct,anisotropy:pt,anisotropyMap:q,clearcoat:P,clearcoatMap:mt,clearcoatNormalMap:ot,clearcoatRoughnessMap:j,dispersion:y,iridescence:k,iridescenceMap:rt,iridescenceThicknessMap:Z,sheen:$,sheenColorMap:st,sheenRoughnessMap:Mt,specularMap:yt,specularColorMap:xt,specularIntensityMap:gt,transmission:Q,transmissionMap:H,thicknessMap:ht,gradientMap:lt,opaque:T.transparent===!1&&T.blending===Ms&&T.alphaToCoverage===!1,alphaMap:Tt,alphaTest:dt,alphaHash:it,combine:T.combine,mapUv:Ht&&v(T.map.channel),aoMapUv:re&&v(T.aoMap.channel),lightMapUv:Ot&&v(T.lightMap.channel),bumpMapUv:Ft&&v(T.bumpMap.channel),normalMapUv:It&&v(T.normalMap.channel),displacementMapUv:B&&v(T.displacementMap.channel),emissiveMapUv:J&&v(T.emissiveMap.channel),metalnessMapUv:et&&v(T.metalnessMap.channel),roughnessMapUv:ct&&v(T.roughnessMap.channel),anisotropyMapUv:q&&v(T.anisotropyMap.channel),clearcoatMapUv:mt&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:st&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&v(T.sheenRoughnessMap.channel),specularMapUv:yt&&v(T.specularMap.channel),specularColorMapUv:xt&&v(T.specularColorMap.channel),specularIntensityMapUv:gt&&v(T.specularIntensityMap.channel),transmissionMapUv:H&&v(T.transmissionMap.channel),thicknessMapUv:ht&&v(T.thicknessMap.channel),alphaMapUv:Tt&&v(T.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(It||pt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!w.attributes.uv&&(Ht||Tt),fog:!!A,useFog:T.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ft,skinning:E.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Pt,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:Ht&&T.map.isVideoTexture===!0&&ce.getTransfer(T.map.colorSpace)===me,decodeVideoTextureEmissive:J&&T.emissiveMap.isVideoTexture===!0&&ce.getTransfer(T.emissiveMap.colorSpace)===me,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ze,flipSided:T.side===Qe,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Lt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&T.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function p(T){const R=[];if(T.shaderID?R.push(T.shaderID):(R.push(T.customVertexShaderID),R.push(T.customFragmentShaderID)),T.defines!==void 0)for(const x in T.defines)R.push(x),R.push(T.defines[x]);return T.isRawShaderMaterial===!1&&(M(R,T),S(R,T),R.push(i.outputColorSpace)),R.push(T.customProgramCacheKey),R.join()}function M(T,R){T.push(R.precision),T.push(R.outputColorSpace),T.push(R.envMapMode),T.push(R.envMapCubeUVHeight),T.push(R.mapUv),T.push(R.alphaMapUv),T.push(R.lightMapUv),T.push(R.aoMapUv),T.push(R.bumpMapUv),T.push(R.normalMapUv),T.push(R.displacementMapUv),T.push(R.emissiveMapUv),T.push(R.metalnessMapUv),T.push(R.roughnessMapUv),T.push(R.anisotropyMapUv),T.push(R.clearcoatMapUv),T.push(R.clearcoatNormalMapUv),T.push(R.clearcoatRoughnessMapUv),T.push(R.iridescenceMapUv),T.push(R.iridescenceThicknessMapUv),T.push(R.sheenColorMapUv),T.push(R.sheenRoughnessMapUv),T.push(R.specularMapUv),T.push(R.specularColorMapUv),T.push(R.specularIntensityMapUv),T.push(R.transmissionMapUv),T.push(R.thicknessMapUv),T.push(R.combine),T.push(R.fogExp2),T.push(R.sizeAttenuation),T.push(R.morphTargetsCount),T.push(R.morphAttributeCount),T.push(R.numDirLights),T.push(R.numPointLights),T.push(R.numSpotLights),T.push(R.numSpotLightMaps),T.push(R.numHemiLights),T.push(R.numRectAreaLights),T.push(R.numDirLightShadows),T.push(R.numPointLightShadows),T.push(R.numSpotLightShadows),T.push(R.numSpotLightShadowsWithMaps),T.push(R.numLightProbes),T.push(R.shadowMapType),T.push(R.toneMapping),T.push(R.numClippingPlanes),T.push(R.numClipIntersection),T.push(R.depthPacking)}function S(T,R){o.disableAll(),R.supportsVertexTextures&&o.enable(0),R.instancing&&o.enable(1),R.instancingColor&&o.enable(2),R.instancingMorph&&o.enable(3),R.matcap&&o.enable(4),R.envMap&&o.enable(5),R.normalMapObjectSpace&&o.enable(6),R.normalMapTangentSpace&&o.enable(7),R.clearcoat&&o.enable(8),R.iridescence&&o.enable(9),R.alphaTest&&o.enable(10),R.vertexColors&&o.enable(11),R.vertexAlphas&&o.enable(12),R.vertexUv1s&&o.enable(13),R.vertexUv2s&&o.enable(14),R.vertexUv3s&&o.enable(15),R.vertexTangents&&o.enable(16),R.anisotropy&&o.enable(17),R.alphaHash&&o.enable(18),R.batching&&o.enable(19),R.dispersion&&o.enable(20),R.batchingColor&&o.enable(21),R.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),T.push(o.mask)}function b(T){const R=g[T.type];let x;if(R){const _=Ln[R];x=qu.clone(_.uniforms)}else x=T.uniforms;return x}function I(T,R){let x;for(let _=0,E=h.length;_<E;_++){const A=h[_];if(A.cacheKey===R){x=A,++x.usedTimes;break}}return x===void 0&&(x=new Vg(i,R,T,r),h.push(x)),x}function D(T){if(--T.usedTimes===0){const R=h.indexOf(T);h[R]=h[h.length-1],h.pop(),T.destroy()}}function U(T){l.remove(T)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:I,releaseProgram:D,releaseShaderCache:U,programs:h,dispose:F}}function $g(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function rh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ah(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,d,g,v,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),t++,p}function o(f,u,d,g,v,m){const p=a(f,u,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,g,v,m){const p=a(f,u,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||jg),n.length>1&&n.sort(u||rh),s.length>1&&s.sort(u||rh)}function h(){for(let f=t,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Kg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new ah,i.set(n,[a])):s>=r.length?(a=new ah,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Nt};break;case"SpotLight":e={position:new W,direction:new W,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Jg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Qg=0;function tx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ex(i){const t=new Zg,e=Jg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const s=new W,r=new ue,a=new ue;function o(c){let h=0,f=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,S=0,b=0,I=0,D=0,U=0;c.sort(tx);for(let T=0,R=c.length;T<R;T++){const x=c[T],_=x.color,E=x.intensity,A=x.distance,w=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)h+=_.r*E,f+=_.g*E,u+=_.b*E;else if(x.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(x.sh.coefficients[L],E);U++}else if(x.isDirectionalLight){const L=t.get(x);if(L.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){const G=x.shadow,O=e.get(x);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=w,n.directionalShadowMatrix[d]=x.shadow.matrix,M++}n.directional[d]=L,d++}else if(x.isSpotLight){const L=t.get(x);L.position.setFromMatrixPosition(x.matrixWorld),L.color.copy(_).multiplyScalar(E),L.distance=A,L.coneCos=Math.cos(x.angle),L.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),L.decay=x.decay,n.spot[v]=L;const G=x.shadow;if(x.map&&(n.spotLightMap[I]=x.map,I++,G.updateMatrices(x),x.castShadow&&D++),n.spotLightMatrix[v]=G.matrix,x.castShadow){const O=e.get(x);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=w,b++}v++}else if(x.isRectAreaLight){const L=t.get(x);L.color.copy(_).multiplyScalar(E),L.halfWidth.set(x.width*.5,0,0),L.halfHeight.set(0,x.height*.5,0),n.rectArea[m]=L,m++}else if(x.isPointLight){const L=t.get(x);if(L.color.copy(x.color).multiplyScalar(x.intensity),L.distance=x.distance,L.decay=x.decay,x.castShadow){const G=x.shadow,O=e.get(x);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,O.shadowCameraNear=G.camera.near,O.shadowCameraFar=G.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=w,n.pointShadowMatrix[g]=x.shadow.matrix,S++}n.point[g]=L,g++}else if(x.isHemisphereLight){const L=t.get(x);L.skyColor.copy(x.color).multiplyScalar(E),L.groundColor.copy(x.groundColor).multiplyScalar(E),n.hemi[p]=L,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const F=n.hash;(F.directionalLength!==d||F.pointLength!==g||F.spotLength!==v||F.rectAreaLength!==m||F.hemiLength!==p||F.numDirectionalShadows!==M||F.numPointShadows!==S||F.numSpotShadows!==b||F.numSpotMaps!==I||F.numLightProbes!==U)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+I-D,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=U,F.directionalLength=d,F.pointLength=g,F.spotLength=v,F.rectAreaLength=m,F.hemiLength=p,F.numDirectionalShadows=M,F.numPointShadows=S,F.numSpotShadows=b,F.numSpotMaps=I,F.numLightProbes=U,n.version=Qg++)}function l(c,h){let f=0,u=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const S=c[p];if(S.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(S.isSpotLight){const b=n.spot[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const b=n.rectArea[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function oh(i){const t=new ex(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function nx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new oh(i),t.set(s,[o])):r>=a.length?(o=new oh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sx=`uniform sampler2D shadow_pass;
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
}`;function rx(i,t,e){let n=new Fl;const s=new Jt,r=new Jt,a=new Ie,o=new Ed({depthPacking:gu}),l=new wd,c={},h=e.maxTextureSize,f={[vi]:Qe,[Qe]:vi,[Ze]:Ze},u=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:ix,fragmentShader:sx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ce;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new oe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wh;let p=this.type;this.render=function(D,U,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;const T=i.getRenderTarget(),R=i.getActiveCubeFace(),x=i.getActiveMipmapLevel(),_=i.state;_.setBlending(xi),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);const E=p!==Yn&&this.type===Yn,A=p===Yn&&this.type!==Yn;for(let w=0,L=D.length;w<L;w++){const G=D[w],O=G.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const V=O.getFrameExtents();if(s.multiply(V),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,O.mapSize.y=r.y)),O.map===null||E===!0||A===!0){const _t=this.type!==Yn?{minFilter:pn,magFilter:pn}:{};O.map!==null&&O.map.dispose(),O.map=new ji(s.x,s.y,_t),O.map.texture.name=G.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const K=O.getViewportCount();for(let _t=0;_t<K;_t++){const Pt=O.getViewport(_t);a.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),_.viewport(a),O.updateMatrices(G,_t),n=O.getFrustum(),b(U,F,O.camera,G,this.type)}O.isPointLightShadow!==!0&&this.type===Yn&&M(O,F),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,R,x)};function M(D,U){const F=t.update(v);u.defines.VSM_SAMPLES!==D.blurSamples&&(u.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new ji(s.x,s.y)),u.uniforms.shadow_pass.value=D.map.texture,u.uniforms.resolution.value=D.mapSize,u.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(U,null,F,u,v,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(U,null,F,d,v,null)}function S(D,U,F,T){let R=null;const x=F.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(x!==void 0)R=x;else if(R=F.isPointLight===!0?l:o,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){const _=R.uuid,E=U.uuid;let A=c[_];A===void 0&&(A={},c[_]=A);let w=A[E];w===void 0&&(w=R.clone(),A[E]=w,U.addEventListener("dispose",I)),R=w}if(R.visible=U.visible,R.wireframe=U.wireframe,T===Yn?R.side=U.shadowSide!==null?U.shadowSide:U.side:R.side=U.shadowSide!==null?U.shadowSide:f[U.side],R.alphaMap=U.alphaMap,R.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,R.map=U.map,R.clipShadows=U.clipShadows,R.clippingPlanes=U.clippingPlanes,R.clipIntersection=U.clipIntersection,R.displacementMap=U.displacementMap,R.displacementScale=U.displacementScale,R.displacementBias=U.displacementBias,R.wireframeLinewidth=U.wireframeLinewidth,R.linewidth=U.linewidth,F.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const _=i.properties.get(R);_.light=F}return R}function b(D,U,F,T,R){if(D.visible===!1)return;if(D.layers.test(U.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&R===Yn)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,D.matrixWorld);const E=t.update(D),A=D.material;if(Array.isArray(A)){const w=E.groups;for(let L=0,G=w.length;L<G;L++){const O=w[L],V=A[O.materialIndex];if(V&&V.visible){const K=S(D,V,T,R);D.onBeforeShadow(i,D,U,F,E,K,O),i.renderBufferDirect(F,null,E,K,D,O),D.onAfterShadow(i,D,U,F,E,K,O)}}}else if(A.visible){const w=S(D,A,T,R);D.onBeforeShadow(i,D,U,F,E,w,null),i.renderBufferDirect(F,null,E,w,D,null),D.onAfterShadow(i,D,U,F,E,w,null)}}const _=D.children;for(let E=0,A=_.length;E<A;E++)b(_[E],U,F,T,R)}function I(D){D.target.removeEventListener("dispose",I);for(const F in c){const T=c[F],R=D.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}const ax={[_o]:vo,[Mo]:So,[yo]:Eo,[Ss]:bo,[vo]:_o,[So]:Mo,[Eo]:yo,[bo]:Ss};function ox(i,t){function e(){let H=!1;const ht=new Ie;let lt=null;const Tt=new Ie(0,0,0,0);return{setMask:function(dt){lt!==dt&&!H&&(i.colorMask(dt,dt,dt,dt),lt=dt)},setLocked:function(dt){H=dt},setClear:function(dt,it,Lt,zt,ae){ae===!0&&(dt*=zt,it*=zt,Lt*=zt),ht.set(dt,it,Lt,zt),Tt.equals(ht)===!1&&(i.clearColor(dt,it,Lt,zt),Tt.copy(ht))},reset:function(){H=!1,lt=null,Tt.set(-1,0,0,0)}}}function n(){let H=!1,ht=!1,lt=null,Tt=null,dt=null;return{setReversed:function(it){if(ht!==it){const Lt=t.get("EXT_clip_control");it?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),ht=it;const zt=dt;dt=null,this.setClear(zt)}},getReversed:function(){return ht},setTest:function(it){it?ut(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(it){lt!==it&&!H&&(i.depthMask(it),lt=it)},setFunc:function(it){if(ht&&(it=ax[it]),Tt!==it){switch(it){case _o:i.depthFunc(i.NEVER);break;case vo:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case yo:i.depthFunc(i.EQUAL);break;case bo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case Eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=it}},setLocked:function(it){H=it},setClear:function(it){dt!==it&&(ht&&(it=1-it),i.clearDepth(it),dt=it)},reset:function(){H=!1,lt=null,Tt=null,dt=null,ht=!1}}}function s(){let H=!1,ht=null,lt=null,Tt=null,dt=null,it=null,Lt=null,zt=null,ae=null;return{setTest:function(Qt){H||(Qt?ut(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(Qt){ht!==Qt&&!H&&(i.stencilMask(Qt),ht=Qt)},setFunc:function(Qt,mn,Pe){(lt!==Qt||Tt!==mn||dt!==Pe)&&(i.stencilFunc(Qt,mn,Pe),lt=Qt,Tt=mn,dt=Pe)},setOp:function(Qt,mn,Pe){(it!==Qt||Lt!==mn||zt!==Pe)&&(i.stencilOp(Qt,mn,Pe),it=Qt,Lt=mn,zt=Pe)},setLocked:function(Qt){H=Qt},setClear:function(Qt){ae!==Qt&&(i.clearStencil(Qt),ae=Qt)},reset:function(){H=!1,ht=null,lt=null,Tt=null,dt=null,it=null,Lt=null,zt=null,ae=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,S=null,b=null,I=null,D=null,U=new Nt(0,0,0),F=0,T=!1,R=null,x=null,_=null,E=null,A=null;const w=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,G=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=G>=2);let V=null,K={};const _t=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Vt=new Ie().fromArray(_t),ne=new Ie().fromArray(Pt);function Kt(H,ht,lt,Tt){const dt=new Uint8Array(4),it=i.createTexture();i.bindTexture(H,it),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<lt;Lt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(ht+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return it}const at={};at[i.TEXTURE_2D]=Kt(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=Kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=Kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=Kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),a.setFunc(Ss),Ft(!1),It(ic),ut(i.CULL_FACE),re(xi);function ut(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function ft(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Et(H,ht){return f[H]!==ht?(i.bindFramebuffer(H,ht),f[H]=ht,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ht),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function wt(H,ht){let lt=d,Tt=!1;if(H){lt=u.get(ht),lt===void 0&&(lt=[],u.set(ht,lt));const dt=H.textures;if(lt.length!==dt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Lt=dt.length;it<Lt;it++)lt[it]=i.COLOR_ATTACHMENT0+it;lt.length=dt.length,Tt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(lt)}function Ht(H){return g!==H?(i.useProgram(H),g=H,!0):!1}const fe={[zi]:i.FUNC_ADD,[Vf]:i.FUNC_SUBTRACT,[Wf]:i.FUNC_REVERSE_SUBTRACT};fe[Xf]=i.MIN,fe[qf]=i.MAX;const z={[Yf]:i.ZERO,[$f]:i.ONE,[jf]:i.SRC_COLOR,[go]:i.SRC_ALPHA,[eu]:i.SRC_ALPHA_SATURATE,[Qf]:i.DST_COLOR,[Zf]:i.DST_ALPHA,[Kf]:i.ONE_MINUS_SRC_COLOR,[xo]:i.ONE_MINUS_SRC_ALPHA,[tu]:i.ONE_MINUS_DST_COLOR,[Jf]:i.ONE_MINUS_DST_ALPHA,[nu]:i.CONSTANT_COLOR,[iu]:i.ONE_MINUS_CONSTANT_COLOR,[su]:i.CONSTANT_ALPHA,[ru]:i.ONE_MINUS_CONSTANT_ALPHA};function re(H,ht,lt,Tt,dt,it,Lt,zt,ae,Qt){if(H===xi){v===!0&&(ft(i.BLEND),v=!1);return}if(v===!1&&(ut(i.BLEND),v=!0),H!==Gf){if(H!==m||Qt!==T){if((p!==zi||b!==zi)&&(i.blendEquation(i.FUNC_ADD),p=zi,b=zi),Qt)switch(H){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sc:i.blendFunc(i.ONE,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,S=null,I=null,D=null,U.set(0,0,0),F=0,m=H,T=Qt}return}dt=dt||ht,it=it||lt,Lt=Lt||Tt,(ht!==p||dt!==b)&&(i.blendEquationSeparate(fe[ht],fe[dt]),p=ht,b=dt),(lt!==M||Tt!==S||it!==I||Lt!==D)&&(i.blendFuncSeparate(z[lt],z[Tt],z[it],z[Lt]),M=lt,S=Tt,I=it,D=Lt),(zt.equals(U)===!1||ae!==F)&&(i.blendColor(zt.r,zt.g,zt.b,ae),U.copy(zt),F=ae),m=H,T=!1}function Ot(H,ht){H.side===Ze?ft(i.CULL_FACE):ut(i.CULL_FACE);let lt=H.side===Qe;ht&&(lt=!lt),Ft(lt),H.blending===Ms&&H.transparent===!1?re(xi):re(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);const Tt=H.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),J(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(H){R!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),R=H)}function It(H){H!==kf?(ut(i.CULL_FACE),H!==x&&(H===ic?i.cullFace(i.BACK):H===Hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),x=H}function B(H){H!==_&&(L&&i.lineWidth(H),_=H)}function J(H,ht,lt){H?(ut(i.POLYGON_OFFSET_FILL),(E!==ht||A!==lt)&&(i.polygonOffset(ht,lt),E=ht,A=lt)):ft(i.POLYGON_OFFSET_FILL)}function et(H){H?ut(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function ct(H){H===void 0&&(H=i.TEXTURE0+w-1),V!==H&&(i.activeTexture(H),V=H)}function pt(H,ht,lt){lt===void 0&&(V===null?lt=i.TEXTURE0+w-1:lt=V);let Tt=K[lt];Tt===void 0&&(Tt={type:void 0,texture:void 0},K[lt]=Tt),(Tt.type!==H||Tt.texture!==ht)&&(V!==lt&&(i.activeTexture(lt),V=lt),i.bindTexture(H,ht||at[H]),Tt.type=H,Tt.texture=ht)}function P(){const H=K[V];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function j(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function rt(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(H){Vt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Vt.copy(H))}function Mt(H){ne.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ne.copy(H))}function yt(H,ht){let lt=c.get(ht);lt===void 0&&(lt=new WeakMap,c.set(ht,lt));let Tt=lt.get(H);Tt===void 0&&(Tt=i.getUniformBlockIndex(ht,H.name),lt.set(H,Tt))}function xt(H,ht){const Tt=c.get(ht).get(H);l.get(ht)!==Tt&&(i.uniformBlockBinding(ht,Tt,H.__bindingPointIndex),l.set(ht,Tt))}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},V=null,K={},f={},u=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,S=null,b=null,I=null,D=null,U=new Nt(0,0,0),F=0,T=!1,R=null,x=null,_=null,E=null,A=null,Vt.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:ft,bindFramebuffer:Et,drawBuffers:wt,useProgram:Ht,setBlending:re,setMaterial:Ot,setFlipSided:Ft,setCullFace:It,setLineWidth:B,setPolygonOffset:J,setScissorTest:et,activeTexture:ct,bindTexture:pt,unbindTexture:P,compressedTexImage2D:y,compressedTexImage3D:k,texImage2D:rt,texImage3D:Z,updateUBOMapping:yt,uniformBlockBinding:xt,texStorage2D:ot,texStorage3D:j,texSubImage2D:$,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:mt,scissor:st,viewport:Mt,reset:gt}}function lx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,y){return d?new OffscreenCanvas(P,y):ar("canvas")}function v(P,y,k){let $=1;const Q=pt(P);if((Q.width>k||Q.height>k)&&($=k/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const q=Math.floor($*Q.width),mt=Math.floor($*Q.height);f===void 0&&(f=g(q,mt));const ot=y?g(q,mt):f;return ot.width=q,ot.height=mt,ot.getContext("2d").drawImage(P,0,0,q,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+mt+")."),ot}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,y,k,$,Q=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=y;if(y===i.RED&&(k===i.FLOAT&&(q=i.R32F),k===i.HALF_FLOAT&&(q=i.R16F),k===i.UNSIGNED_BYTE&&(q=i.R8)),y===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.R8UI),k===i.UNSIGNED_SHORT&&(q=i.R16UI),k===i.UNSIGNED_INT&&(q=i.R32UI),k===i.BYTE&&(q=i.R8I),k===i.SHORT&&(q=i.R16I),k===i.INT&&(q=i.R32I)),y===i.RG&&(k===i.FLOAT&&(q=i.RG32F),k===i.HALF_FLOAT&&(q=i.RG16F),k===i.UNSIGNED_BYTE&&(q=i.RG8)),y===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RG8UI),k===i.UNSIGNED_SHORT&&(q=i.RG16UI),k===i.UNSIGNED_INT&&(q=i.RG32UI),k===i.BYTE&&(q=i.RG8I),k===i.SHORT&&(q=i.RG16I),k===i.INT&&(q=i.RG32I)),y===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(q=i.RGB16UI),k===i.UNSIGNED_INT&&(q=i.RGB32UI),k===i.BYTE&&(q=i.RGB8I),k===i.SHORT&&(q=i.RGB16I),k===i.INT&&(q=i.RGB32I)),y===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),k===i.UNSIGNED_INT&&(q=i.RGBA32UI),k===i.BYTE&&(q=i.RGBA8I),k===i.SHORT&&(q=i.RGBA16I),k===i.INT&&(q=i.RGBA32I)),y===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),y===i.RGBA){const mt=Q?fa:ce.getTransfer($);k===i.FLOAT&&(q=i.RGBA32F),k===i.HALF_FLOAT&&(q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(q=mt===me?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function b(P,y){let k;return P?y===null||y===$i||y===ir?k=i.DEPTH24_STENCIL8:y===Nn?k=i.DEPTH32F_STENCIL8:y===nr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===$i||y===ir?k=i.DEPTH_COMPONENT24:y===Nn?k=i.DEPTH_COMPONENT32F:y===nr&&(k=i.DEPTH_COMPONENT16),k}function I(P,y){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==pn&&P.minFilter!==Un?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function D(P){const y=P.target;y.removeEventListener("dispose",D),F(y),y.isVideoTexture&&h.delete(y)}function U(P){const y=P.target;y.removeEventListener("dispose",U),R(y)}function F(P){const y=n.get(P);if(y.__webglInit===void 0)return;const k=P.source,$=u.get(k);if($){const Q=$[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&T(P),Object.keys($).length===0&&u.delete(k)}n.remove(P)}function T(P){const y=n.get(P);i.deleteTexture(y.__webglTexture);const k=P.source,$=u.get(k);delete $[y.__cacheKey],a.memory.textures--}function R(P){const y=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let Q=0;Q<y.__webglFramebuffer[$].length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[$][Q]);else i.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)i.deleteFramebuffer(y.__webglFramebuffer[$]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const k=P.textures;for(let $=0,Q=k.length;$<Q;$++){const q=n.get(k[$]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(k[$])}n.remove(P)}let x=0;function _(){x=0}function E(){const P=x;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),x+=1,P}function A(P){const y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function w(P,y){const k=n.get(P);if(P.isVideoTexture&&et(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{at(k,P,y);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+y)}function L(P,y){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){at(k,P,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+y)}function G(P,y){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){at(k,P,y);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+y)}function O(P,y){const k=n.get(P);if(P.version>0&&k.__version!==P.version){ut(k,P,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+y)}const V={[ha]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},K={[pn]:i.NEAREST,[pu]:i.NEAREST_MIPMAP_NEAREST,[wr]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[La]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},_t={[_u]:i.NEVER,[Eu]:i.ALWAYS,[vu]:i.LESS,[Fh]:i.LEQUAL,[Mu]:i.EQUAL,[Su]:i.GEQUAL,[yu]:i.GREATER,[bu]:i.NOTEQUAL};function Pt(P,y){if(y.type===Nn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Un||y.magFilter===La||y.magFilter===wr||y.magFilter===Hi||y.minFilter===Un||y.minFilter===La||y.minFilter===wr||y.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,V[y.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,V[y.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,V[y.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,K[y.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,K[y.minFilter]),y.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,_t[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===pn||y.minFilter!==wr&&y.minFilter!==Hi||y.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Vt(P,y){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",D));const $=y.source;let Q=u.get($);Q===void 0&&(Q={},u.set($,Q));const q=A(y);if(q!==P.__cacheKey){Q[q]===void 0&&(Q[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[q].usedTimes++;const mt=Q[P.__cacheKey];mt!==void 0&&(Q[P.__cacheKey].usedTimes--,mt.usedTimes===0&&T(y)),P.__cacheKey=q,P.__webglTexture=Q[q].texture}return k}function ne(P,y,k){return Math.floor(Math.floor(P/k)/y)}function Kt(P,y,k,$){const q=P.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,k,$,y.data);else{q.sort((Z,st)=>Z.start-st.start);let mt=0;for(let Z=1;Z<q.length;Z++){const st=q[mt],Mt=q[Z],yt=st.start+st.count,xt=ne(Mt.start,y.width,4),gt=ne(st.start,y.width,4);Mt.start<=yt+1&&xt===gt&&ne(Mt.start+Mt.count-1,y.width,4)===xt?st.count=Math.max(st.count,Mt.start+Mt.count-st.start):(++mt,q[mt]=Mt)}q.length=mt+1;const ot=i.getParameter(i.UNPACK_ROW_LENGTH),j=i.getParameter(i.UNPACK_SKIP_PIXELS),rt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Z=0,st=q.length;Z<st;Z++){const Mt=q[Z],yt=Math.floor(Mt.start/4),xt=Math.ceil(Mt.count/4),gt=yt%y.width,H=Math.floor(yt/y.width),ht=xt,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),e.texSubImage2D(i.TEXTURE_2D,0,gt,H,ht,lt,k,$,y.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,j),i.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function at(P,y,k){let $=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=i.TEXTURE_3D);const Q=Vt(P,y),q=y.source;e.bindTexture($,P.__webglTexture,i.TEXTURE0+k);const mt=n.get(q);if(q.version!==mt.__version||Q===!0){e.activeTexture(i.TEXTURE0+k);const ot=ce.getPrimaries(ce.workingColorSpace),j=y.colorSpace===jn?null:ce.getPrimaries(y.colorSpace),rt=y.colorSpace===jn||ot===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Z=v(y.image,!1,s.maxTextureSize);Z=ct(y,Z);const st=r.convert(y.format,y.colorSpace),Mt=r.convert(y.type);let yt=S(y.internalFormat,st,Mt,y.colorSpace,y.isVideoTexture);Pt($,y);let xt;const gt=y.mipmaps,H=y.isVideoTexture!==!0,ht=mt.__version===void 0||Q===!0,lt=q.dataReady,Tt=I(y,Z);if(y.isDepthTexture)yt=b(y.format===rr,y.type),ht&&(H?e.texStorage2D(i.TEXTURE_2D,1,yt,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,yt,Z.width,Z.height,0,st,Mt,null));else if(y.isDataTexture)if(gt.length>0){H&&ht&&e.texStorage2D(i.TEXTURE_2D,Tt,yt,gt[0].width,gt[0].height);for(let dt=0,it=gt.length;dt<it;dt++)xt=gt[dt],H?lt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,xt.width,xt.height,st,Mt,xt.data):e.texImage2D(i.TEXTURE_2D,dt,yt,xt.width,xt.height,0,st,Mt,xt.data);y.generateMipmaps=!1}else H?(ht&&e.texStorage2D(i.TEXTURE_2D,Tt,yt,Z.width,Z.height),lt&&Kt(y,Z,st,Mt)):e.texImage2D(i.TEXTURE_2D,0,yt,Z.width,Z.height,0,st,Mt,Z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){H&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,yt,gt[0].width,gt[0].height,Z.depth);for(let dt=0,it=gt.length;dt<it;dt++)if(xt=gt[dt],y.format!==Pn)if(st!==null)if(H){if(lt)if(y.layerUpdates.size>0){const Lt=zc(xt.width,xt.height,y.format,y.type);for(const zt of y.layerUpdates){const ae=xt.data.subarray(zt*Lt/xt.data.BYTES_PER_ELEMENT,(zt+1)*Lt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,zt,xt.width,xt.height,1,st,ae)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,xt.width,xt.height,Z.depth,st,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,yt,xt.width,xt.height,Z.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,xt.width,xt.height,Z.depth,st,Mt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,yt,xt.width,xt.height,Z.depth,0,st,Mt,xt.data)}else{H&&ht&&e.texStorage2D(i.TEXTURE_2D,Tt,yt,gt[0].width,gt[0].height);for(let dt=0,it=gt.length;dt<it;dt++)xt=gt[dt],y.format!==Pn?st!==null?H?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,xt.width,xt.height,st,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,yt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?lt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,xt.width,xt.height,st,Mt,xt.data):e.texImage2D(i.TEXTURE_2D,dt,yt,xt.width,xt.height,0,st,Mt,xt.data)}else if(y.isDataArrayTexture)if(H){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,yt,Z.width,Z.height,Z.depth),lt)if(y.layerUpdates.size>0){const dt=zc(Z.width,Z.height,y.format,y.type);for(const it of y.layerUpdates){const Lt=Z.data.subarray(it*dt/Z.data.BYTES_PER_ELEMENT,(it+1)*dt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,Z.width,Z.height,1,st,Mt,Lt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,st,Mt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,Z.width,Z.height,Z.depth,0,st,Mt,Z.data);else if(y.isData3DTexture)H?(ht&&e.texStorage3D(i.TEXTURE_3D,Tt,yt,Z.width,Z.height,Z.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,st,Mt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,yt,Z.width,Z.height,Z.depth,0,st,Mt,Z.data);else if(y.isFramebufferTexture){if(ht)if(H)e.texStorage2D(i.TEXTURE_2D,Tt,yt,Z.width,Z.height);else{let dt=Z.width,it=Z.height;for(let Lt=0;Lt<Tt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,yt,dt,it,0,st,Mt,null),dt>>=1,it>>=1}}else if(gt.length>0){if(H&&ht){const dt=pt(gt[0]);e.texStorage2D(i.TEXTURE_2D,Tt,yt,dt.width,dt.height)}for(let dt=0,it=gt.length;dt<it;dt++)xt=gt[dt],H?lt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,st,Mt,xt):e.texImage2D(i.TEXTURE_2D,dt,yt,st,Mt,xt);y.generateMipmaps=!1}else if(H){if(ht){const dt=pt(Z);e.texStorage2D(i.TEXTURE_2D,Tt,yt,dt.width,dt.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,Mt,Z)}else e.texImage2D(i.TEXTURE_2D,0,yt,st,Mt,Z);m(y)&&p($),mt.__version=q.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function ut(P,y,k){if(y.image.length!==6)return;const $=Vt(P,y),Q=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);const q=n.get(Q);if(Q.version!==q.__version||$===!0){e.activeTexture(i.TEXTURE0+k);const mt=ce.getPrimaries(ce.workingColorSpace),ot=y.colorSpace===jn?null:ce.getPrimaries(y.colorSpace),j=y.colorSpace===jn||mt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const rt=y.isCompressedTexture||y.image[0].isCompressedTexture,Z=y.image[0]&&y.image[0].isDataTexture,st=[];for(let it=0;it<6;it++)!rt&&!Z?st[it]=v(y.image[it],!0,s.maxCubemapSize):st[it]=Z?y.image[it].image:y.image[it],st[it]=ct(y,st[it]);const Mt=st[0],yt=r.convert(y.format,y.colorSpace),xt=r.convert(y.type),gt=S(y.internalFormat,yt,xt,y.colorSpace),H=y.isVideoTexture!==!0,ht=q.__version===void 0||$===!0,lt=Q.dataReady;let Tt=I(y,Mt);Pt(i.TEXTURE_CUBE_MAP,y);let dt;if(rt){H&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,gt,Mt.width,Mt.height);for(let it=0;it<6;it++){dt=st[it].mipmaps;for(let Lt=0;Lt<dt.length;Lt++){const zt=dt[Lt];y.format!==Pn?yt!==null?H?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt,0,0,zt.width,zt.height,yt,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt,gt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt,0,0,zt.width,zt.height,yt,xt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt,gt,zt.width,zt.height,0,yt,xt,zt.data)}}}else{if(dt=y.mipmaps,H&&ht){dt.length>0&&Tt++;const it=pt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,gt,it.width,it.height)}for(let it=0;it<6;it++)if(Z){H?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,st[it].width,st[it].height,yt,xt,st[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,gt,st[it].width,st[it].height,0,yt,xt,st[it].data);for(let Lt=0;Lt<dt.length;Lt++){const ae=dt[Lt].image[it].image;H?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt+1,0,0,ae.width,ae.height,yt,xt,ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt+1,gt,ae.width,ae.height,0,yt,xt,ae.data)}}else{H?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,yt,xt,st[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,gt,yt,xt,st[it]);for(let Lt=0;Lt<dt.length;Lt++){const zt=dt[Lt];H?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt+1,0,0,yt,xt,zt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt+1,gt,yt,xt,zt.image[it])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),q.__version=Q.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function ft(P,y,k,$,Q,q){const mt=r.convert(k.format,k.colorSpace),ot=r.convert(k.type),j=S(k.internalFormat,mt,ot,k.colorSpace),rt=n.get(y),Z=n.get(k);if(Z.__renderTarget=y,!rt.__hasExternalTextures){const st=Math.max(1,y.width>>q),Mt=Math.max(1,y.height>>q);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,q,j,st,Mt,y.depth,0,mt,ot,null):e.texImage2D(Q,q,j,st,Mt,0,mt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),J(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Q,Z.__webglTexture,0,B(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Q,Z.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(P,y,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),y.depthBuffer){const $=y.depthTexture,Q=$&&$.isDepthTexture?$.type:null,q=b(y.stencilBuffer,Q),mt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=B(y);J(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,q,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,q,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,P)}else{const $=y.textures;for(let Q=0;Q<$.length;Q++){const q=$[Q],mt=r.convert(q.format,q.colorSpace),ot=r.convert(q.type),j=S(q.internalFormat,mt,ot,q.colorSpace),rt=B(y);k&&J(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,j,y.width,y.height):J(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(P,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(y.depthTexture);$.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),w(y.depthTexture,0);const Q=$.__webglTexture,q=B(y);if(y.depthTexture.format===sr)J(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(y.depthTexture.format===rr)J(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ht(P){const y=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){const Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=$}if(P.depthTexture&&!y.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const $=P.texture.mipmaps;$&&$.length>0?wt(y.__webglFramebuffer[0],P):wt(y.__webglFramebuffer,P)}else if(k){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=i.createRenderbuffer(),Et(y.__webglDepthbuffer[$],P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}else{const $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Et(y.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(P,y,k){const $=n.get(P);y!==void 0&&ft($.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ht(P)}function z(P){const y=P.texture,k=n.get(P),$=n.get(y);P.addEventListener("dispose",U);const Q=P.textures,q=P.isWebGLCubeRenderTarget===!0,mt=Q.length>1;if(mt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=y.version,a.memory.textures++),q){k.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[ot]=[];for(let j=0;j<y.mipmaps.length;j++)k.__webglFramebuffer[ot][j]=i.createFramebuffer()}else k.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let ot=0;ot<y.mipmaps.length;ot++)k.__webglFramebuffer[ot]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(mt)for(let ot=0,j=Q.length;ot<j;ot++){const rt=n.get(Q[ot]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&J(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ot=0;ot<Q.length;ot++){const j=Q[ot];k.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ot]);const rt=r.convert(j.format,j.colorSpace),Z=r.convert(j.type),st=S(j.internalFormat,rt,Z,j.colorSpace,P.isXRRenderTarget===!0),Mt=B(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,st,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,k.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,y);for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)ft(k.__webglFramebuffer[ot][j],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,j);else ft(k.__webglFramebuffer[ot],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let ot=0,j=Q.length;ot<j;ot++){const rt=Q[ot],Z=n.get(rt);let st=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,Z.__webglTexture),Pt(st,rt),ft(k.__webglFramebuffer,P,rt,i.COLOR_ATTACHMENT0+ot,st,0),m(rt)&&p(st)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ot=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,$.__webglTexture),Pt(ot,y),y.mipmaps&&y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)ft(k.__webglFramebuffer[j],P,y,i.COLOR_ATTACHMENT0,ot,j);else ft(k.__webglFramebuffer,P,y,i.COLOR_ATTACHMENT0,ot,0);m(y)&&p(ot),e.unbindTexture()}P.depthBuffer&&Ht(P)}function re(P){const y=P.textures;for(let k=0,$=y.length;k<$;k++){const Q=y[k];if(m(Q)){const q=M(P),mt=n.get(Q).__webglTexture;e.bindTexture(q,mt),p(q),e.unbindTexture()}}}const Ot=[],Ft=[];function It(P){if(P.samples>0){if(J(P)===!1){const y=P.textures,k=P.width,$=P.height;let Q=i.COLOR_BUFFER_BIT;const q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(P),ot=y.length>1;if(ot)for(let rt=0;rt<y.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer);const j=P.texture.mipmaps;j&&j.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let rt=0;rt<y.length;rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[rt]);const Z=n.get(y[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,k,$,0,0,k,$,Q,i.NEAREST),l===!0&&(Ot.length=0,Ft.length=0,Ot.push(i.COLOR_ATTACHMENT0+rt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ot.push(q),Ft.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ft)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let rt=0;rt<y.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[rt]);const Z=n.get(y[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,Z,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function B(P){return Math.min(s.maxSamples,P.samples)}function J(P){const y=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function et(P){const y=a.render.frame;h.get(P)!==y&&(h.set(P,y),P.update())}function ct(P,y){const k=P.colorSpace,$=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Ts&&k!==jn&&(ce.getTransfer(k)===me?($!==Pn||Q!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),y}function pt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=_,this.setTexture2D=w,this.setTexture2DArray=L,this.setTexture3D=G,this.setTextureCube=O,this.rebindTextures=fe,this.setupRenderTarget=z,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=J}function cx(i,t){function e(n,s=jn){let r;const a=ce.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===Al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ch)return i.BYTE;if(n===Ph)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Tl)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===pr)return i.HALF_FLOAT;if(n===Dh)return i.ALPHA;if(n===Uh)return i.RGB;if(n===Pn)return i.RGBA;if(n===sr)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===Nh)return i.RG;if(n===Ll)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Co||n===Po||n===Lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===Do||n===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===Do)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===No||n===Fo||n===zo||n===Oo||n===Bo||n===ko||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===No)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ho)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Go)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===Ko||n===Zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jo)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jo||n===Qo||n===tl||n===el)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`;class ux{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new jh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new En({vertexShader:hx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dx extends Is{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new ux,p={},M=e.getContextAttributes();let S=null,b=null;const I=[],D=[],U=new Jt;let F=null;const T=new Mn;T.viewport=new Ie;const R=new Mn;R.viewport=new Ie;const x=[T,R],_=new Ud;let E=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let ut=I[at];return ut===void 0&&(ut=new to,I[at]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(at){let ut=I[at];return ut===void 0&&(ut=new to,I[at]=ut),ut.getGripSpace()},this.getHand=function(at){let ut=I[at];return ut===void 0&&(ut=new to,I[at]=ut),ut.getHandSpace()};function w(at){const ut=D.indexOf(at.inputSource);if(ut===-1)return;const ft=I[ut];ft!==void 0&&(ft.update(at.inputSource,at.frame,c||a),ft.dispatchEvent({type:at.type,data:at.inputSource}))}function L(){s.removeEventListener("select",w),s.removeEventListener("selectstart",w),s.removeEventListener("selectend",w),s.removeEventListener("squeeze",w),s.removeEventListener("squeezestart",w),s.removeEventListener("squeezeend",w),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",G);for(let at=0;at<I.length;at++){const ut=D[at];ut!==null&&(D[at]=null,I[at].disconnect(ut))}E=null,A=null,m.reset();for(const at in p)delete p[at];t.setRenderTarget(S),d=null,u=null,f=null,s=null,b=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(F),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){o=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",w),s.addEventListener("selectstart",w),s.addEventListener("selectend",w),s.addEventListener("squeeze",w),s.addEventListener("squeezestart",w),s.addEventListener("squeezeend",w),s.addEventListener("end",L),s.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(U),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Et=null,wt=null;M.depth&&(wt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=M.stencil?rr:sr,Et=M.stencil?ir:$i);const Ht={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new ji(u.textureWidth,u.textureHeight,{format:Pn,type:Bn,depthTexture:new $h(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ft={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new ji(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(at){for(let ut=0;ut<at.removed.length;ut++){const ft=at.removed[ut],Et=D.indexOf(ft);Et>=0&&(D[Et]=null,I[Et].disconnect(ft))}for(let ut=0;ut<at.added.length;ut++){const ft=at.added[ut];let Et=D.indexOf(ft);if(Et===-1){for(let Ht=0;Ht<I.length;Ht++)if(Ht>=D.length){D.push(ft),Et=Ht;break}else if(D[Ht]===null){D[Ht]=ft,Et=Ht;break}if(Et===-1)break}const wt=I[Et];wt&&wt.connect(ft)}}const O=new W,V=new W;function K(at,ut,ft){O.setFromMatrixPosition(ut.matrixWorld),V.setFromMatrixPosition(ft.matrixWorld);const Et=O.distanceTo(V),wt=ut.projectionMatrix.elements,Ht=ft.projectionMatrix.elements,fe=wt[14]/(wt[10]-1),z=wt[14]/(wt[10]+1),re=(wt[9]+1)/wt[5],Ot=(wt[9]-1)/wt[5],Ft=(wt[8]-1)/wt[0],It=(Ht[8]+1)/Ht[0],B=fe*Ft,J=fe*It,et=Et/(-Ft+It),ct=et*-Ft;if(ut.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(ct),at.translateZ(et),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),wt[10]===-1)at.projectionMatrix.copy(ut.projectionMatrix),at.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const pt=fe+et,P=z+et,y=B-ct,k=J+(Et-ct),$=re*z/P*pt,Q=Ot*z/P*pt;at.projectionMatrix.makePerspective(y,k,$,Q,pt,P),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function _t(at,ut){ut===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(ut.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let ut=at.near,ft=at.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),_.near=R.near=T.near=ut,_.far=R.far=T.far=ft,(E!==_.near||A!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),E=_.near,A=_.far),_.layers.mask=at.layers.mask|6,T.layers.mask=_.layers.mask&3,R.layers.mask=_.layers.mask&5;const Et=at.parent,wt=_.cameras;_t(_,Et);for(let Ht=0;Ht<wt.length;Ht++)_t(wt[Ht],Et);wt.length===2?K(_,T,R):_.projectionMatrix.copy(T.projectionMatrix),Pt(at,_,Et)};function Pt(at,ut,ft){ft===null?at.matrix.copy(ut.matrixWorld):(at.matrix.copy(ft.matrixWorld),at.matrix.invert(),at.matrix.multiply(ut.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(ut.projectionMatrix),at.projectionMatrixInverse.copy(ut.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=nl*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(at){l=at,u!==null&&(u.fixedFoveation=at),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=at)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(_)},this.getCameraTexture=function(at){return p[at]};let Vt=null;function ne(at,ut){if(h=ut.getViewerPose(c||a),g=ut,h!==null){const ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Et=!1;ft.length!==_.cameras.length&&(_.cameras.length=0,Et=!0);for(let z=0;z<ft.length;z++){const re=ft[z];let Ot=null;if(d!==null)Ot=d.getViewport(re);else{const It=f.getViewSubImage(u,re);Ot=It.viewport,z===0&&(t.setRenderTargetTextures(b,It.colorTexture,It.depthStencilTexture),t.setRenderTarget(b))}let Ft=x[z];Ft===void 0&&(Ft=new Mn,Ft.layers.enable(z),Ft.viewport=new Ie,x[z]=Ft),Ft.matrix.fromArray(re.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(re.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),z===0&&(_.matrix.copy(Ft.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Et===!0&&_.cameras.push(Ft)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const z=f.getDepthInformation(ft[0]);z&&z.isValid&&z.texture&&m.init(z,s.renderState)}if(wt&&wt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let z=0;z<ft.length;z++){const re=ft[z].camera;if(re){let Ot=p[re];Ot||(Ot=new jh,p[re]=Ot);const Ft=f.getCameraImage(re);Ot.sourceTexture=Ft}}}}for(let ft=0;ft<I.length;ft++){const Et=D[ft],wt=I[ft];Et!==null&&wt!==void 0&&wt.update(Et,ut,c||a)}Vt&&Vt(at,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),g=null}const Kt=new sf;Kt.setAnimationLoop(ne),this.setAnimationLoop=function(at){Vt=at},this.dispose=function(){}}}const Ii=new rn,px=new ue;function mx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,S,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),S=M.envMap,b=M.envMapRotation;S&&(m.envMap.value=S,Ii.copy(b),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(Ii)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gx(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const b=S.program;n.uniformBlockBinding(M,b)}function c(M,S){let b=s[M.id];b===void 0&&(g(M),b=h(M),s[M.id]=b,M.addEventListener("dispose",m));const I=S.program;n.updateUBOMapping(M,I);const D=t.render.frame;r[M.id]!==D&&(u(M),r[M.id]=D)}function h(M){const S=f();M.__bindingPointIndex=S;const b=i.createBuffer(),I=M.__size,D=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,I,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const S=s[M.id],b=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let D=0,U=b.length;D<U;D++){const F=Array.isArray(b[D])?b[D]:[b[D]];for(let T=0,R=F.length;T<R;T++){const x=F[T];if(d(x,D,T,I)===!0){const _=x.__offset,E=Array.isArray(x.value)?x.value:[x.value];let A=0;for(let w=0;w<E.length;w++){const L=E[w],G=v(L);typeof L=="number"||typeof L=="boolean"?(x.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,_+A,x.__data)):L.isMatrix3?(x.__data[0]=L.elements[0],x.__data[1]=L.elements[1],x.__data[2]=L.elements[2],x.__data[3]=0,x.__data[4]=L.elements[3],x.__data[5]=L.elements[4],x.__data[6]=L.elements[5],x.__data[7]=0,x.__data[8]=L.elements[6],x.__data[9]=L.elements[7],x.__data[10]=L.elements[8],x.__data[11]=0):(L.toArray(x.__data,A),A+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,_,x.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,S,b,I){const D=M.value,U=S+"_"+b;if(I[U]===void 0)return typeof D=="number"||typeof D=="boolean"?I[U]=D:I[U]=D.clone(),!0;{const F=I[U];if(typeof D=="number"||typeof D=="boolean"){if(F!==D)return I[U]=D,!0}else if(F.equals(D)===!1)return F.copy(D),!0}return!1}function g(M){const S=M.uniforms;let b=0;const I=16;for(let U=0,F=S.length;U<F;U++){const T=Array.isArray(S[U])?S[U]:[S[U]];for(let R=0,x=T.length;R<x;R++){const _=T[R],E=Array.isArray(_.value)?_.value:[_.value];for(let A=0,w=E.length;A<w;A++){const L=E[A],G=v(L),O=b%I,V=O%G.boundary,K=O+V;b+=V,K!==0&&I-K<G.storage&&(b+=I-K),_.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),_.__offset=b,b+=G.storage}}}const D=b%I;return D>0&&(b+=I-D),M.__size=b,M.__cache={},this}function v(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){const S=M.target;S.removeEventListener("dispose",m);const b=a.indexOf(S.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class xx{constructor(t={}){const{canvas:e=Tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let I=!1;this._outputColorSpace=sn;let D=0,U=0,F=null,T=-1,R=null;const x=new Ie,_=new Ie;let E=null;const A=new Nt(0);let w=0,L=e.width,G=e.height,O=1,V=null,K=null;const _t=new Ie(0,0,L,G),Pt=new Ie(0,0,L,G);let Vt=!1;const ne=new Fl;let Kt=!1,at=!1;const ut=new ue,ft=new W,Et=new Ie,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function fe(){return F===null?O:1}let z=n;function re(C,X){return e.getContext(C,X)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wl}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),z===null){const X="webgl2";if(z=re(X,C),z===null)throw re(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ot,Ft,It,B,J,et,ct,pt,P,y,k,$,Q,q,mt,ot,j,rt,Z,st,Mt,yt,xt,gt;function H(){Ot=new A0(z),Ot.init(),yt=new cx(z,Ot),Ft=new M0(z,Ot,t,yt),It=new ox(z,Ot),Ft.reversedDepthBuffer&&u&&It.buffers.depth.setReversed(!0),B=new P0(z),J=new $g,et=new lx(z,Ot,It,J,Ft,yt,B),ct=new b0(b),pt=new T0(b),P=new Fd(z),xt=new _0(z,P),y=new R0(z,P,B,xt),k=new I0(z,y,P,B),Z=new L0(z,Ft,et),ot=new y0(J),$=new Yg(b,ct,pt,Ot,Ft,xt,ot),Q=new mx(b,J),q=new Kg,mt=new nx(Ot),rt=new x0(b,ct,pt,It,k,d,l),j=new rx(b,k,Ft),gt=new gx(z,B,Ft,It),st=new v0(z,Ot,B),Mt=new C0(z,Ot,B),B.programs=$.programs,b.capabilities=Ft,b.extensions=Ot,b.properties=J,b.renderLists=q,b.shadowMap=j,b.state=It,b.info=B}H();const ht=new dx(b,z);this.xr=ht,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const C=Ot.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ot.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(C){C!==void 0&&(O=C,this.setSize(L,G,!1))},this.getSize=function(C){return C.set(L,G)},this.setSize=function(C,X,tt=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=C,G=X,e.width=Math.floor(C*O),e.height=Math.floor(X*O),tt===!0&&(e.style.width=C+"px",e.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(L*O,G*O).floor()},this.setDrawingBufferSize=function(C,X,tt){L=C,G=X,O=tt,e.width=Math.floor(C*tt),e.height=Math.floor(X*tt),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(x)},this.getViewport=function(C){return C.copy(_t)},this.setViewport=function(C,X,tt,nt){C.isVector4?_t.set(C.x,C.y,C.z,C.w):_t.set(C,X,tt,nt),It.viewport(x.copy(_t).multiplyScalar(O).round())},this.getScissor=function(C){return C.copy(Pt)},this.setScissor=function(C,X,tt,nt){C.isVector4?Pt.set(C.x,C.y,C.z,C.w):Pt.set(C,X,tt,nt),It.scissor(_.copy(Pt).multiplyScalar(O).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(C){It.setScissorTest(Vt=C)},this.setOpaqueSort=function(C){V=C},this.setTransparentSort=function(C){K=C},this.getClearColor=function(C){return C.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,tt=!0){let nt=0;if(C){let Y=!1;if(F!==null){const vt=F.texture.format;Y=vt===Il||vt===Ll||vt===Pl}if(Y){const vt=F.texture.type,Ct=vt===Bn||vt===$i||vt===nr||vt===ir||vt===Al||vt===Rl,Ut=rt.getClearColor(),Dt=rt.getClearAlpha(),Wt=Ut.r,Xt=Ut.g,Bt=Ut.b;Ct?(g[0]=Wt,g[1]=Xt,g[2]=Bt,g[3]=Dt,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=Wt,v[1]=Xt,v[2]=Bt,v[3]=Dt,z.clearBufferiv(z.COLOR,0,v))}else nt|=z.COLOR_BUFFER_BIT}X&&(nt|=z.DEPTH_BUFFER_BIT),tt&&(nt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),rt.dispose(),q.dispose(),mt.dispose(),J.dispose(),ct.dispose(),pt.dispose(),k.dispose(),xt.dispose(),gt.dispose(),$.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Pe),ht.removeEventListener("sessionend",wi),gn.stop()};function lt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const C=B.autoReset,X=j.enabled,tt=j.autoUpdate,nt=j.needsUpdate,Y=j.type;H(),B.autoReset=C,j.enabled=X,j.autoUpdate=tt,j.needsUpdate=nt,j.type=Y}function dt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function it(C){const X=C.target;X.removeEventListener("dispose",it),Lt(X)}function Lt(C){zt(C),J.remove(C)}function zt(C){const X=J.get(C).programs;X!==void 0&&(X.forEach(function(tt){$.releaseProgram(tt)}),C.isShaderMaterial&&$.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,tt,nt,Y,vt){X===null&&(X=wt);const Ct=Y.isMesh&&Y.matrixWorld.determinant()<0,Ut=Uf(C,X,tt,nt,Y);It.setMaterial(nt,Ct);let Dt=tt.index,Wt=1;if(nt.wireframe===!0){if(Dt=y.getWireframeAttribute(tt),Dt===void 0)return;Wt=2}const Xt=tt.drawRange,Bt=tt.attributes.position;let ee=Xt.start*Wt,de=(Xt.start+Xt.count)*Wt;vt!==null&&(ee=Math.max(ee,vt.start*Wt),de=Math.min(de,(vt.start+vt.count)*Wt)),Dt!==null?(ee=Math.max(ee,0),de=Math.min(de,Dt.count)):Bt!=null&&(ee=Math.max(ee,0),de=Math.min(de,Bt.count));const Le=de-ee;if(Le<0||Le===1/0)return;xt.setup(Y,nt,Ut,tt,Dt);let Me,xe=st;if(Dt!==null&&(Me=P.get(Dt),xe=Mt,xe.setIndex(Me)),Y.isMesh)nt.wireframe===!0?(It.setLineWidth(nt.wireframeLinewidth*fe()),xe.setMode(z.LINES)):xe.setMode(z.TRIANGLES);else if(Y.isLine){let Gt=nt.linewidth;Gt===void 0&&(Gt=1),It.setLineWidth(Gt*fe()),Y.isLineSegments?xe.setMode(z.LINES):Y.isLineLoop?xe.setMode(z.LINE_LOOP):xe.setMode(z.LINE_STRIP)}else Y.isPoints?xe.setMode(z.POINTS):Y.isSprite&&xe.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))xe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Gt=Y._multiDrawStarts,Se=Y._multiDrawCounts,le=Y._multiDrawCount,an=Dt?P.get(Dt).bytesPerElement:1,es=J.get(nt).currentProgram.getUniforms();for(let on=0;on<le;on++)es.setValue(z,"_gl_DrawID",on),xe.render(Gt[on]/an,Se[on])}else if(Y.isInstancedMesh)xe.renderInstances(ee,Le,Y.count);else if(tt.isInstancedBufferGeometry){const Gt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Se=Math.min(tt.instanceCount,Gt);xe.renderInstances(ee,Le,Se)}else xe.render(ee,Le)};function ae(C,X,tt){C.transparent===!0&&C.side===Ze&&C.forceSinglePass===!1?(C.side=Qe,C.needsUpdate=!0,Er(C,X,tt),C.side=vi,C.needsUpdate=!0,Er(C,X,tt),C.side=Ze):Er(C,X,tt)}this.compile=function(C,X,tt=null){tt===null&&(tt=C),p=mt.get(tt),p.init(X),S.push(p),tt.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),C!==tt&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const nt=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const vt=Y.material;if(vt)if(Array.isArray(vt))for(let Ct=0;Ct<vt.length;Ct++){const Ut=vt[Ct];ae(Ut,tt,Y),nt.add(Ut)}else ae(vt,tt,Y),nt.add(vt)}),p=S.pop(),nt},this.compileAsync=function(C,X,tt=null){const nt=this.compile(C,X,tt);return new Promise(Y=>{function vt(){if(nt.forEach(function(Ct){J.get(Ct).currentProgram.isReady()&&nt.delete(Ct)}),nt.size===0){Y(C);return}setTimeout(vt,10)}Ot.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Qt=null;function mn(C){Qt&&Qt(C)}function Pe(){gn.stop()}function wi(){gn.start()}const gn=new sf;gn.setAnimationLoop(mn),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(C){Qt=C,ht.setAnimationLoop(C),C===null?gn.stop():gn.start()},ht.addEventListener("sessionstart",Pe),ht.addEventListener("sessionend",wi),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(X),X=ht.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,X,F),p=mt.get(C,S.length),p.init(X),S.push(p),ut.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ne.setFromProjectionMatrix(ut,Fn,X.reversedDepth),at=this.localClippingEnabled,Kt=ot.init(this.clippingPlanes,at),m=q.get(C,M.length),m.init(),M.push(m),ht.enabled===!0&&ht.isPresenting===!0){const vt=b.xr.getDepthSensingMesh();vt!==null&&ts(vt,X,-1/0,b.sortObjects)}ts(C,X,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(V,K),Ht=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Ht&&rt.addToRenderList(m,C),this.info.render.frame++,Kt===!0&&ot.beginShadows();const tt=p.state.shadowsArray;j.render(tt,C,X),Kt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const nt=m.opaque,Y=m.transmissive;if(p.setupLights(),X.isArrayCamera){const vt=X.cameras;if(Y.length>0)for(let Ct=0,Ut=vt.length;Ct<Ut;Ct++){const Dt=vt[Ct];Ql(nt,Y,C,Dt)}Ht&&rt.render(C);for(let Ct=0,Ut=vt.length;Ct<Ut;Ct++){const Dt=vt[Ct];Jl(m,C,Dt,Dt.viewport)}}else Y.length>0&&Ql(nt,Y,C,X),Ht&&rt.render(C),Jl(m,C,X);F!==null&&U===0&&(et.updateMultisampleRenderTarget(F),et.updateRenderTargetMipmap(F)),C.isScene===!0&&C.onAfterRender(b,C,X),xt.resetDefaultState(),T=-1,R=null,S.pop(),S.length>0?(p=S[S.length-1],Kt===!0&&ot.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ts(C,X,tt,nt){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)tt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ne.intersectsSprite(C)){nt&&Et.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ut);const Ct=k.update(C),Ut=C.material;Ut.visible&&m.push(C,Ct,Ut,tt,Et.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ne.intersectsObject(C))){const Ct=k.update(C),Ut=C.material;if(nt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Et.copy(C.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Et.copy(Ct.boundingSphere.center)),Et.applyMatrix4(C.matrixWorld).applyMatrix4(ut)),Array.isArray(Ut)){const Dt=Ct.groups;for(let Wt=0,Xt=Dt.length;Wt<Xt;Wt++){const Bt=Dt[Wt],ee=Ut[Bt.materialIndex];ee&&ee.visible&&m.push(C,Ct,ee,tt,Et.z,Bt)}}else Ut.visible&&m.push(C,Ct,Ut,tt,Et.z,null)}}const vt=C.children;for(let Ct=0,Ut=vt.length;Ct<Ut;Ct++)ts(vt[Ct],X,tt,nt)}function Jl(C,X,tt,nt){const Y=C.opaque,vt=C.transmissive,Ct=C.transparent;p.setupLightsView(tt),Kt===!0&&ot.setGlobalState(b.clippingPlanes,tt),nt&&It.viewport(x.copy(nt)),Y.length>0&&Sr(Y,X,tt),vt.length>0&&Sr(vt,X,tt),Ct.length>0&&Sr(Ct,X,tt),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Ql(C,X,tt,nt){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new ji(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?pr:Bn,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const vt=p.state.transmissionRenderTarget[nt.id],Ct=nt.viewport||x;vt.setSize(Ct.z*b.transmissionResolutionScale,Ct.w*b.transmissionResolutionScale);const Ut=b.getRenderTarget(),Dt=b.getActiveCubeFace(),Wt=b.getActiveMipmapLevel();b.setRenderTarget(vt),b.getClearColor(A),w=b.getClearAlpha(),w<1&&b.setClearColor(16777215,.5),b.clear(),Ht&&rt.render(tt);const Xt=b.toneMapping;b.toneMapping=_i;const Bt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),Kt===!0&&ot.setGlobalState(b.clippingPlanes,nt),Sr(C,tt,nt),et.updateMultisampleRenderTarget(vt),et.updateRenderTargetMipmap(vt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let de=0,Le=X.length;de<Le;de++){const Me=X[de],xe=Me.object,Gt=Me.geometry,Se=Me.material,le=Me.group;if(Se.side===Ze&&xe.layers.test(nt.layers)){const an=Se.side;Se.side=Qe,Se.needsUpdate=!0,tc(xe,tt,nt,Gt,Se,le),Se.side=an,Se.needsUpdate=!0,ee=!0}}ee===!0&&(et.updateMultisampleRenderTarget(vt),et.updateRenderTargetMipmap(vt))}b.setRenderTarget(Ut,Dt,Wt),b.setClearColor(A,w),Bt!==void 0&&(nt.viewport=Bt),b.toneMapping=Xt}function Sr(C,X,tt){const nt=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,vt=C.length;Y<vt;Y++){const Ct=C[Y],Ut=Ct.object,Dt=Ct.geometry,Wt=Ct.group;let Xt=Ct.material;Xt.allowOverride===!0&&nt!==null&&(Xt=nt),Ut.layers.test(tt.layers)&&tc(Ut,X,tt,Dt,Xt,Wt)}}function tc(C,X,tt,nt,Y,vt){C.onBeforeRender(b,X,tt,nt,Y,vt),C.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(b,X,tt,nt,C,vt),Y.transparent===!0&&Y.side===Ze&&Y.forceSinglePass===!1?(Y.side=Qe,Y.needsUpdate=!0,b.renderBufferDirect(tt,X,nt,Y,C,vt),Y.side=vi,Y.needsUpdate=!0,b.renderBufferDirect(tt,X,nt,Y,C,vt),Y.side=Ze):b.renderBufferDirect(tt,X,nt,Y,C,vt),C.onAfterRender(b,X,tt,nt,Y,vt)}function Er(C,X,tt){X.isScene!==!0&&(X=wt);const nt=J.get(C),Y=p.state.lights,vt=p.state.shadowsArray,Ct=Y.state.version,Ut=$.getParameters(C,Y.state,vt,X,tt),Dt=$.getProgramCacheKey(Ut);let Wt=nt.programs;nt.environment=C.isMeshStandardMaterial?X.environment:null,nt.fog=X.fog,nt.envMap=(C.isMeshStandardMaterial?pt:ct).get(C.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Wt===void 0&&(C.addEventListener("dispose",it),Wt=new Map,nt.programs=Wt);let Xt=Wt.get(Dt);if(Xt!==void 0){if(nt.currentProgram===Xt&&nt.lightsStateVersion===Ct)return nc(C,Ut),Xt}else Ut.uniforms=$.getUniforms(C),C.onBeforeCompile(Ut,b),Xt=$.acquireProgram(Ut,Dt),Wt.set(Dt,Xt),nt.uniforms=Ut.uniforms;const Bt=nt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=ot.uniform),nc(C,Ut),nt.needsLights=Ff(C),nt.lightsStateVersion=Ct,nt.needsLights&&(Bt.ambientLightColor.value=Y.state.ambient,Bt.lightProbe.value=Y.state.probe,Bt.directionalLights.value=Y.state.directional,Bt.directionalLightShadows.value=Y.state.directionalShadow,Bt.spotLights.value=Y.state.spot,Bt.spotLightShadows.value=Y.state.spotShadow,Bt.rectAreaLights.value=Y.state.rectArea,Bt.ltc_1.value=Y.state.rectAreaLTC1,Bt.ltc_2.value=Y.state.rectAreaLTC2,Bt.pointLights.value=Y.state.point,Bt.pointLightShadows.value=Y.state.pointShadow,Bt.hemisphereLights.value=Y.state.hemi,Bt.directionalShadowMap.value=Y.state.directionalShadowMap,Bt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Bt.spotShadowMap.value=Y.state.spotShadowMap,Bt.spotLightMatrix.value=Y.state.spotLightMatrix,Bt.spotLightMap.value=Y.state.spotLightMap,Bt.pointShadowMap.value=Y.state.pointShadowMap,Bt.pointShadowMatrix.value=Y.state.pointShadowMatrix),nt.currentProgram=Xt,nt.uniformsList=null,Xt}function ec(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=sa.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function nc(C,X){const tt=J.get(C);tt.outputColorSpace=X.outputColorSpace,tt.batching=X.batching,tt.batchingColor=X.batchingColor,tt.instancing=X.instancing,tt.instancingColor=X.instancingColor,tt.instancingMorph=X.instancingMorph,tt.skinning=X.skinning,tt.morphTargets=X.morphTargets,tt.morphNormals=X.morphNormals,tt.morphColors=X.morphColors,tt.morphTargetsCount=X.morphTargetsCount,tt.numClippingPlanes=X.numClippingPlanes,tt.numIntersection=X.numClipIntersection,tt.vertexAlphas=X.vertexAlphas,tt.vertexTangents=X.vertexTangents,tt.toneMapping=X.toneMapping}function Uf(C,X,tt,nt,Y){X.isScene!==!0&&(X=wt),et.resetTextureUnits();const vt=X.fog,Ct=nt.isMeshStandardMaterial?X.environment:null,Ut=F===null?b.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ts,Dt=(nt.isMeshStandardMaterial?pt:ct).get(nt.envMap||Ct),Wt=nt.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Xt=!!tt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Bt=!!tt.morphAttributes.position,ee=!!tt.morphAttributes.normal,de=!!tt.morphAttributes.color;let Le=_i;nt.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Le=b.toneMapping);const Me=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,xe=Me!==void 0?Me.length:0,Gt=J.get(nt),Se=p.state.lights;if(Kt===!0&&(at===!0||C!==R)){const je=C===R&&nt.id===T;ot.setState(nt,C,je)}let le=!1;nt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Se.state.version||Gt.outputColorSpace!==Ut||Y.isBatchedMesh&&Gt.batching===!1||!Y.isBatchedMesh&&Gt.batching===!0||Y.isBatchedMesh&&Gt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Gt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Gt.instancing===!1||!Y.isInstancedMesh&&Gt.instancing===!0||Y.isSkinnedMesh&&Gt.skinning===!1||!Y.isSkinnedMesh&&Gt.skinning===!0||Y.isInstancedMesh&&Gt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Gt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Gt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Gt.instancingMorph===!1&&Y.morphTexture!==null||Gt.envMap!==Dt||nt.fog===!0&&Gt.fog!==vt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ot.numPlanes||Gt.numIntersection!==ot.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==Xt||Gt.morphTargets!==Bt||Gt.morphNormals!==ee||Gt.morphColors!==de||Gt.toneMapping!==Le||Gt.morphTargetsCount!==xe)&&(le=!0):(le=!0,Gt.__version=nt.version);let an=Gt.currentProgram;le===!0&&(an=Er(nt,X,Y));let es=!1,on=!1,Ns=!1;const Ee=an.getUniforms(),xn=Gt.uniforms;if(It.useProgram(an.program)&&(es=!0,on=!0,Ns=!0),nt.id!==T&&(T=nt.id,on=!0),es||R!==C){It.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ee.setValue(z,"projectionMatrix",C.projectionMatrix),Ee.setValue(z,"viewMatrix",C.matrixWorldInverse);const en=Ee.map.cameraPosition;en!==void 0&&en.setValue(z,ft.setFromMatrixPosition(C.matrixWorld)),Ft.logarithmicDepthBuffer&&Ee.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ee.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,on=!0,Ns=!0)}if(Y.isSkinnedMesh){Ee.setOptional(z,Y,"bindMatrix"),Ee.setOptional(z,Y,"bindMatrixInverse");const je=Y.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Ee.setValue(z,"boneTexture",je.boneTexture,et))}Y.isBatchedMesh&&(Ee.setOptional(z,Y,"batchingTexture"),Ee.setValue(z,"batchingTexture",Y._matricesTexture,et),Ee.setOptional(z,Y,"batchingIdTexture"),Ee.setValue(z,"batchingIdTexture",Y._indirectTexture,et),Ee.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ee.setValue(z,"batchingColorTexture",Y._colorsTexture,et));const _n=tt.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&Z.update(Y,tt,an),(on||Gt.receiveShadow!==Y.receiveShadow)&&(Gt.receiveShadow=Y.receiveShadow,Ee.setValue(z,"receiveShadow",Y.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(xn.envMap.value=Dt,xn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&X.environment!==null&&(xn.envMapIntensity.value=X.environmentIntensity),on&&(Ee.setValue(z,"toneMappingExposure",b.toneMappingExposure),Gt.needsLights&&Nf(xn,Ns),vt&&nt.fog===!0&&Q.refreshFogUniforms(xn,vt),Q.refreshMaterialUniforms(xn,nt,O,G,p.state.transmissionRenderTarget[C.id]),sa.upload(z,ec(Gt),xn,et)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(sa.upload(z,ec(Gt),xn,et),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ee.setValue(z,"center",Y.center),Ee.setValue(z,"modelViewMatrix",Y.modelViewMatrix),Ee.setValue(z,"normalMatrix",Y.normalMatrix),Ee.setValue(z,"modelMatrix",Y.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const je=nt.uniformsGroups;for(let en=0,Pa=je.length;en<Pa;en++){const Ti=je[en];gt.update(Ti,an),gt.bind(Ti,an)}}return an}function Nf(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function Ff(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,X,tt){const nt=J.get(C);nt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),J.get(C.texture).__webglTexture=X,J.get(C.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:tt,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){const tt=J.get(C);tt.__webglFramebuffer=X,tt.__useDefaultFramebuffer=X===void 0};const zf=z.createFramebuffer();this.setRenderTarget=function(C,X=0,tt=0){F=C,D=X,U=tt;let nt=!0,Y=null,vt=!1,Ct=!1;if(C){const Dt=J.get(C);if(Dt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(z.FRAMEBUFFER,null),nt=!1;else if(Dt.__webglFramebuffer===void 0)et.setupRenderTarget(C);else if(Dt.__hasExternalTextures)et.rebindTextures(C,J.get(C.texture).__webglTexture,J.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Bt=C.depthTexture;if(Dt.__boundDepthTexture!==Bt){if(Bt!==null&&J.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(C)}}const Wt=C.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ct=!0);const Xt=J.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xt[X])?Y=Xt[X][tt]:Y=Xt[X],vt=!0):C.samples>0&&et.useMultisampledRTT(C)===!1?Y=J.get(C).__webglMultisampledFramebuffer:Array.isArray(Xt)?Y=Xt[tt]:Y=Xt,x.copy(C.viewport),_.copy(C.scissor),E=C.scissorTest}else x.copy(_t).multiplyScalar(O).floor(),_.copy(Pt).multiplyScalar(O).floor(),E=Vt;if(tt!==0&&(Y=zf),It.bindFramebuffer(z.FRAMEBUFFER,Y)&&nt&&It.drawBuffers(C,Y),It.viewport(x),It.scissor(_),It.setScissorTest(E),vt){const Dt=J.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+X,Dt.__webglTexture,tt)}else if(Ct){const Dt=X;for(let Wt=0;Wt<C.textures.length;Wt++){const Xt=J.get(C.textures[Wt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Wt,Xt.__webglTexture,tt,Dt)}}else if(C!==null&&tt!==0){const Dt=J.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Dt.__webglTexture,tt)}T=-1},this.readRenderTargetPixels=function(C,X,tt,nt,Y,vt,Ct,Ut=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=J.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ct!==void 0&&(Dt=Dt[Ct]),Dt){It.bindFramebuffer(z.FRAMEBUFFER,Dt);try{const Wt=C.textures[Ut],Xt=Wt.format,Bt=Wt.type;if(!Ft.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-nt&&tt>=0&&tt<=C.height-Y&&(C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ut),z.readPixels(X,tt,nt,Y,yt.convert(Xt),yt.convert(Bt),vt))}finally{const Wt=F!==null?J.get(F).__webglFramebuffer:null;It.bindFramebuffer(z.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(C,X,tt,nt,Y,vt,Ct,Ut=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=J.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ct!==void 0&&(Dt=Dt[Ct]),Dt)if(X>=0&&X<=C.width-nt&&tt>=0&&tt<=C.height-Y){It.bindFramebuffer(z.FRAMEBUFFER,Dt);const Wt=C.textures[Ut],Xt=Wt.format,Bt=Wt.type;if(!Ft.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ee),z.bufferData(z.PIXEL_PACK_BUFFER,vt.byteLength,z.STREAM_READ),C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ut),z.readPixels(X,tt,nt,Y,yt.convert(Xt),yt.convert(Bt),0);const de=F!==null?J.get(F).__webglFramebuffer:null;It.bindFramebuffer(z.FRAMEBUFFER,de);const Le=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Au(z,Le,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ee),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,vt),z.deleteBuffer(ee),z.deleteSync(Le),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,tt=0){const nt=Math.pow(2,-tt),Y=Math.floor(C.image.width*nt),vt=Math.floor(C.image.height*nt),Ct=X!==null?X.x:0,Ut=X!==null?X.y:0;et.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,tt,0,0,Ct,Ut,Y,vt),It.unbindTexture()};const Of=z.createFramebuffer(),Bf=z.createFramebuffer();this.copyTextureToTexture=function(C,X,tt=null,nt=null,Y=0,vt=null){vt===null&&(Y!==0?(or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=Y,Y=0):vt=0);let Ct,Ut,Dt,Wt,Xt,Bt,ee,de,Le;const Me=C.isCompressedTexture?C.mipmaps[vt]:C.image;if(tt!==null)Ct=tt.max.x-tt.min.x,Ut=tt.max.y-tt.min.y,Dt=tt.isBox3?tt.max.z-tt.min.z:1,Wt=tt.min.x,Xt=tt.min.y,Bt=tt.isBox3?tt.min.z:0;else{const _n=Math.pow(2,-Y);Ct=Math.floor(Me.width*_n),Ut=Math.floor(Me.height*_n),C.isDataArrayTexture?Dt=Me.depth:C.isData3DTexture?Dt=Math.floor(Me.depth*_n):Dt=1,Wt=0,Xt=0,Bt=0}nt!==null?(ee=nt.x,de=nt.y,Le=nt.z):(ee=0,de=0,Le=0);const xe=yt.convert(X.format),Gt=yt.convert(X.type);let Se;X.isData3DTexture?(et.setTexture3D(X,0),Se=z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(et.setTexture2DArray(X,0),Se=z.TEXTURE_2D_ARRAY):(et.setTexture2D(X,0),Se=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment);const le=z.getParameter(z.UNPACK_ROW_LENGTH),an=z.getParameter(z.UNPACK_IMAGE_HEIGHT),es=z.getParameter(z.UNPACK_SKIP_PIXELS),on=z.getParameter(z.UNPACK_SKIP_ROWS),Ns=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Me.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Wt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Xt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Bt);const Ee=C.isDataArrayTexture||C.isData3DTexture,xn=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){const _n=J.get(C),je=J.get(X),en=J.get(_n.__renderTarget),Pa=J.get(je.__renderTarget);It.bindFramebuffer(z.READ_FRAMEBUFFER,en.__webglFramebuffer),It.bindFramebuffer(z.DRAW_FRAMEBUFFER,Pa.__webglFramebuffer);for(let Ti=0;Ti<Dt;Ti++)Ee&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,J.get(C).__webglTexture,Y,Bt+Ti),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,J.get(X).__webglTexture,vt,Le+Ti)),z.blitFramebuffer(Wt,Xt,Ct,Ut,ee,de,Ct,Ut,z.DEPTH_BUFFER_BIT,z.NEAREST);It.bindFramebuffer(z.READ_FRAMEBUFFER,null),It.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||J.has(C)){const _n=J.get(C),je=J.get(X);It.bindFramebuffer(z.READ_FRAMEBUFFER,Of),It.bindFramebuffer(z.DRAW_FRAMEBUFFER,Bf);for(let en=0;en<Dt;en++)Ee?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_n.__webglTexture,Y,Bt+en):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_n.__webglTexture,Y),xn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,je.__webglTexture,vt,Le+en):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,je.__webglTexture,vt),Y!==0?z.blitFramebuffer(Wt,Xt,Ct,Ut,ee,de,Ct,Ut,z.COLOR_BUFFER_BIT,z.NEAREST):xn?z.copyTexSubImage3D(Se,vt,ee,de,Le+en,Wt,Xt,Ct,Ut):z.copyTexSubImage2D(Se,vt,ee,de,Wt,Xt,Ct,Ut);It.bindFramebuffer(z.READ_FRAMEBUFFER,null),It.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else xn?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Se,vt,ee,de,Le,Ct,Ut,Dt,xe,Gt,Me.data):X.isCompressedArrayTexture?z.compressedTexSubImage3D(Se,vt,ee,de,Le,Ct,Ut,Dt,xe,Me.data):z.texSubImage3D(Se,vt,ee,de,Le,Ct,Ut,Dt,xe,Gt,Me):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,vt,ee,de,Ct,Ut,xe,Gt,Me.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,vt,ee,de,Me.width,Me.height,xe,Me.data):z.texSubImage2D(z.TEXTURE_2D,vt,ee,de,Ct,Ut,xe,Gt,Me);z.pixelStorei(z.UNPACK_ROW_LENGTH,le),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,an),z.pixelStorei(z.UNPACK_SKIP_PIXELS,es),z.pixelStorei(z.UNPACK_SKIP_ROWS,on),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ns),vt===0&&X.generateMipmaps&&z.generateMipmap(Se),It.unbindTexture()},this.initRenderTarget=function(C){J.get(C).__webglFramebuffer===void 0&&et.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?et.setTextureCube(C,0):C.isData3DTexture?et.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?et.setTexture2DArray(C,0):et.setTexture2D(C,0),It.unbindTexture()},this.resetState=function(){D=0,U=0,F=null,It.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const lh=(i,t)=>i*4096+t;function qs(i,t,e,n,s,r){const a=s-e,o=r-n,l=a*a+o*o||1e-9,c=Math.max(0,Math.min(1,((i-e)*a+(t-n)*o)/l)),h=e+a*c,f=n+o*c;return{t:c,x:h,z:f,d:Math.hypot(i-h,t-f)}}class Zr{constructor(t){this.s=t,this.m=new Map}add(t,e,n,s,r){const a=this.s;for(let o=Math.floor(t/a);o<=Math.floor(n/a);o++)for(let l=Math.floor(e/a);l<=Math.floor(s/a);l++){const c=lh(o+2048,l+2048),h=this.m.get(c);h?h.push(r):this.m.set(c,[r])}}at(t,e){return this.m.get(lh(Math.floor(t/this.s)+2048,Math.floor(e/this.s)+2048))||[]}}const _x={motorway:.75,trunk:.8,motorway_link:1,trunk_link:1,secondary:1,tertiary:1.05,pedestrian:1.1,residential:1.25,unclassified:1.2,service:2.2,track:4};class vx{constructor(t,e,n){Object.assign(this,t),this.hm=e,this.treeData=n,this.w=this.nx*this.cell,this.h=this.nz*this.cell,this.x1=this.x0+this.w,this.z1=this.z0+this.h,this.ramps=[],this.segs=new Zr(32),this.walls=new Zr(24),this.trunks=new Zr(12),this.props=new Zr(12),this.adj=this.nodes.map(()=>[]),this.ways.forEach((s,r)=>{var a,o;for(let l=0;l+1<s.n.length;l++){const[c,h]=this.nodes[s.n[l]],[f,u]=this.nodes[s.n[l+1]],d=s.w/2+3,g=Math.hypot(f-c,u-h),v={ax:c,az:h,bx:f,bz:u,w:s.w,way:r,ha:(a=s.h)==null?void 0:a[l],hb:(o=s.h)==null?void 0:o[l+1],c:s.c};this.segs.add(Math.min(c,f)-d,Math.min(h,u)-d,Math.max(c,f)+d,Math.max(h,u)+d,v);const m=g*(_x[s.c]||1.5);this.adj[s.n[l]].push({to:s.n[l+1],cost:m,way:r,len:g}),this.adj[s.n[l+1]].push({to:s.n[l],cost:s.o&&s.h?m*6:m,way:r,len:g})}}),this.buildings.forEach((s,r)=>{let a=1e9,o=1e9,l=-1e9,c=-1e9,h=1e9,f=-1e9;for(const[u,d]of s.p){a=Math.min(a,u),o=Math.min(o,d),l=Math.max(l,u),c=Math.max(c,d);const g=this.terrain(u,d);h=Math.min(h,g),f=Math.max(f,g)}if(s.id=r,s.lo=h,s.hi=f,s.cx=(a+l)/2,s.cz=(o+c)/2,s.box=[a,o,l,c],s.floor=f,s.k==="brick"||s.lm){let u=1e9;const d=s.p.map(([g,v])=>{let m=1e9;for(const p of this.segs.at(g,v))p.ha===void 0&&p.c!=="service"&&(m=Math.min(m,qs(g,v,p.ax,p.az,p.bx,p.bz).d));return u=Math.min(u,m),m});if(u<40){const g=s.p.filter((v,m)=>d[m]<u+3).map(([v,m])=>this.terrain(v,m));s.floor=g.reduce((v,m)=>v+m,0)/g.length+.15}}s.k!=="canopy"&&this.walls.add(a-3,o-3,l+3,c+3,s)}),this.trees=[];for(let s=0;s<n.length;s+=4){const r={x:this.x0+n[s]/10,z:this.z0+n[s+1]/10,k:n[s+2],s:n[s+3]/200};this.trees.push(r),this.trunks.add(r.x-2,r.z-2,r.x+2,r.z+2,r)}this.markMain()}terrain(t,e){const n=Math.max(0,Math.min(this.nx-1e-4,(t-this.x0)/this.cell)),s=Math.max(0,Math.min(this.nz-1e-4,(e-this.z0)/this.cell)),r=n|0,a=s|0,o=n-r,l=s-a,c=this.nx+1,h=a*c+r,f=this.hm,u=f[h],d=f[h+1],g=f[h+c],v=f[h+c+1];return(o+l<=1?u+(d-u)*o+(g-u)*l:v+(g-v)*(1-o)+(d-v)*(1-l))/100}surface(t,e,n=1e9,s={}){s.h=this.terrain(t,e),s.road=!1,s.way=-1,s.deck=!1,s.ramp=!1;let r=1e9;for(const a of this.segs.at(t,e)){const o=qs(t,e,a.ax,a.az,a.bx,a.bz);if(!(o.d>a.w/2+.6))if(a.ha!==void 0){const l=a.ha+(a.hb-a.ha)*o.t+.16;n>l-2.4&&l>s.h-.8&&(l>s.h&&(s.h=l),s.road=s.deck=!0,s.way=a.way,r=-1)}else s.deck||(s.road=!0,o.d<r&&(r=o.d,s.way=a.way))}s.road&&!s.deck&&(s.h+=.14);for(const a of this.ramps){const o=t-a.x,l=e-a.z;if(o*o+l*l>100)continue;const c=o*Math.sin(a.a)+l*Math.cos(a.a),h=o*Math.cos(a.a)-l*Math.sin(a.a);if(c>0&&c<a.len&&Math.abs(h)<a.w/2){const f=a.y+a.h*c/a.len;n>f-1.3&&f>s.h&&(s.h=f,s.ramp=s.road=!0)}}return s}collide(t,e,n){let s=null;for(const a of this.walls.at(t.x,t.z)){if(t.x<a.box[0]-e||t.x>a.box[2]+e||t.z<a.box[1]-e||t.z>a.box[3]+e||n>a.hi+(a.top||6))continue;const o=this.nearestWall(a,t.x,t.z);if(!o.inside&&o.d>=e)continue;let l=t.x-o.x,c=t.z-o.z;const h=Math.hypot(l,c)||1e-6;l/=h,c/=h,o.inside&&(l=-l,c=-c),t.x=o.x+l*e,t.z=o.z+c*e,s={nx:l,nz:c,kind:"wall"}}for(const a of this.segs.at(t.x,t.z)){if(a.ha===void 0||!this.ways[a.way].b)continue;const o=qs(t.x,t.z,a.ax,a.az,a.bx,a.bz),l=a.w/2-e*.9;if(o.t<=0||o.t>=1||o.d<l||o.d>a.w/2+1||Math.abs(n-(a.ha+(a.hb-a.ha)*o.t))>1.3)continue;const c=(o.x-t.x)/o.d,h=(o.z-t.z)/o.d,f=this.surface(t.x-c*3,t.z-h*3,n+.5,{});f.road&&Math.abs(f.h-n)<1.5||(t.x=o.x-c*l,t.z=o.z-h*l,s={nx:c,nz:h,kind:"rail"})}const r=(a,o,l)=>{const c=t.x-a.x,h=t.z-a.z,f=Math.hypot(c,h);if(f<e+o){const u=c/(f||1),d=h/(f||1);t.x=a.x+u*(e+o),t.z=a.z+d*(e+o),s={nx:u,nz:d,kind:l}}};if(n<this.terrain(t.x,t.z)+5)for(const a of this.trunks.at(t.x,t.z))a.gone||r(a,.38*a.s,"tree");for(const a of this.props.at(t.x,t.z))n<a.y+(a.h||3)&&r(a,a.r,"prop");return s}addProp(t,e,n,s=3){this.props.add(t-n-2,e-n-2,t+n+2,e+n+2,{x:t,z:e,r:n,h:s,y:this.terrain(t,e)})}nearestWall(t,e,n){let s={d:1e9},r=!1;const a=t.p;for(let o=0,l=a.length-1;o<a.length;l=o++){const[c,h]=a[l],[f,u]=a[o],d=qs(e,n,c,h,f,u);d.d<s.d&&(s=d),h>n!=u>n&&e<(f-c)*(n-h)/(u-h)+c&&(r=!r)}return s.inside=r,s}inBuilding(t,e,n=0){for(const s of this.walls.at(t,e)){const r=this.nearestWall(s,t,e);if(r.inside||r.d<n)return s}return null}markMain(){const t=new Int32Array(this.nodes.length).fill(-1);let e=-1,n=0;for(let s=0,r=0;s<t.length;s++){if(t[s]>=0)continue;const a=[s];t[s]=r;let o=0;for(;a.length;){const l=a.pop();o++;for(const c of this.adj[l])t[c.to]<0&&(t[c.to]=r,a.push(c.to))}o>n&&(n=o,e=r),r++}this.main=Array.from(t,s=>s===e)}nearestNode(t,e,n=null,s=!1){let r=-1,a=1e18;for(let o=0;o<this.nodes.length;o++){if(!this.main[o])continue;const l=this.nodes[o];let c=(l[0]-t)**2+(l[1]-e)**2;if(c<a&&s)a=c,r=o;else if(c<a){if(n!==null&&this.adj[o].every(h=>this.ways[h.way].h)){const h=this.ways[this.adj[o][0].way];Math.abs(h.h[h.n.indexOf(o)]-n)>3&&(c+=6400)}else n===null&&this.adj[o].every(h=>this.ways[h.way].h)&&(c+=2500);c<a&&(a=c,r=o)}}return r}route(t,e){const n=this.nodes,s=n[e],r=new Map([[t,0]]),a=new Map,o=[[0,t]],l=new Set,c=u=>Math.hypot(n[u][0]-s[0],n[u][1]-s[1])*.75;for(;o.length;){const u=o[0],d=o.pop();if(o.length){o[0]=d;for(let v=0;;){let m=2*v+1;if(m>=o.length||(m+1<o.length&&o[m+1][0]<o[m][0]&&m++,o[m][0]>=o[v][0]))break;[o[m],o[v]]=[o[v],o[m]],v=m}}const g=u[1];if(g===e)break;if(!l.has(g)){l.add(g);for(const v of this.adj[g]){const m=r.get(g)+v.cost;if(!(m>=(r.get(v.to)??1e18))){r.set(v.to,m),a.set(v.to,{u:g,way:v.way}),o.push([m+c(v.to),v.to]);for(let p=o.length-1;p>0;){const M=p-1>>1;if(o[M][0]<=o[p][0])break;[o[M],o[p]]=[o[p],o[M]],p=M}}}}}if(t!==e&&!a.has(e))return null;const h=[e];let f=e;for(;f!==t;)f=a.get(f).u,h.push(f);return h.reverse()}path(t,{closed:e=!1,step:n=4,smooth:s=3}={}){let r=t.map((a,o)=>{const l=t[o+1]??t[o-1];let c=null;for(const h of this.adj[a])if(h.to===l){const f=this.ways[h.way];f.h&&(c=f.h[f.n.indexOf(a)]+.16)}return{x:this.nodes[a][0],z:this.nodes[a][1],y:c??this.terrain(...this.nodes[a])+.14}}).filter((a,o,l)=>!o||Math.hypot(a.x-l[o-1].x,a.z-l[o-1].z)>.5);r=ch(r,n,e);for(let a=0;a<s;a++)r=r.map((o,l)=>{const c=r.length,h=e?r[(l+c-1)%c]:r[Math.max(0,l-1)],f=e?r[(l+1)%c]:r[Math.min(c-1,l+1)];return{x:(h.x+2*o.x+f.x)/4,y:o.y,z:(h.z+2*o.z+f.z)/4}});r=ch(r,n,e);for(const a of r)a.y=this.surface(a.x,a.z,a.y+1.6).h;return r}loop(t){const e=t.map(([s,r])=>this.nearestNode(s,r,null,!0));let n=[];e.forEach((s,r)=>{const a=this.route(s,e[(r+1)%e.length]);a&&(n=n.concat(a.slice(0,-1)))});for(let s=!0;s;){s=!1;const r=n.length;for(let a=0;a<r;a++)if(n[(a+r-1)%r]===n[(a+1)%r]){const o=new Set([a,(a+1)%r]);n=n.filter((l,c)=>!o.has(c)),s=!0;break}}return this.path(n,{closed:!0})}}function ch(i,t,e){const n=e?[...i,i[0]]:i,s=[0];for(let l=1;l<n.length;l++)s.push(s[l-1]+Math.hypot(n[l].x-n[l-1].x,n[l].z-n[l-1].z));const r=s[s.length-1],a=Math.max(2,Math.round(r/t)),o=[];for(let l=0,c=0;l<(e?a:a+1);l++){const h=Math.min(r,l*r/a);for(;c<n.length-2&&s[c+1]<h;)c++;const f=(h-s[c])/(s[c+1]-s[c]||1),u=n[c],d=n[c+1];o.push({x:u.x+(d.x-u.x)*f,y:u.y+(d.y-u.y)*f,z:u.z+(d.z-u.z)*f})}return o}function Hn(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ce;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(const h in r){const f=hh(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][u]);const g=hh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function hh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Re(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){const v=h.getComponent(u,g);o.setComponent(u+f,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Jr=new Nt,Mx=new ue,yx=new Si,bx=new rn,Sx=new W,Ex=new W;function Qn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function fr(i,t){Jr.set(t);const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=Jr.r,n[s*3+1]=Jr.g,n[s*3+2]=Jr.b;return i.setAttribute("color",new Re(n,3)),i}class Yt{constructor(){this.parts=[],this.glow=[]}add(t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=1,h=c,f=c,u=!1){return t.index?t=t.toNonIndexed():t=t.clone(),t.deleteAttribute("uv"),t.applyMatrix4(Mx.compose(Sx.set(n,s,r),yx.setFromEuler(bx.set(a,o,l)),Ex.set(c,h,f))),(u?this.glow:this.parts).push(fr(t,e)),this}box(t,e,n,s,r,a,o,l=0,c=!1){return this.add(new ni(s,r,a),o,t,e+r/2,n,0,l,0,1,1,1,c)}cyl(t,e,n,s,r,a,o,l=12,c=!1){return this.add(new ve(r,s,a,l),o,t,e+a/2,n,0,0,0,1,1,1,c)}ball(t,e,n,s,r,a=!1,o=1){return this.add(new We(s,14,10),r,t,e,n,0,0,0,1,o,1,a)}gable(t,e,n,s,r,a,o,l=!1){const c=s/2,h=a/2,f=new Ce,u=l?[[-c,0,-h],[c,0,-h],[c,0,h],[-c,0,h],[0,r,-h],[0,r,h]]:[[-c,0,h],[-c,0,-h],[c,0,-h],[c,0,h],[-c,r,0],[c,r,0]],d=[[0,4,1],[2,5,3],[0,3,5],[0,5,4],[1,4,5],[1,5,2],[0,1,2],[0,2,3]].flat().flatMap(g=>u[g]);return f.setAttribute("position",new he(d,3)),f.computeVertexNormals(),this.add(f,o,t,e,n)}hip(t,e,n,s,r,a,o,l=.25){const c=new ve(l*Math.SQRT1_2,Math.SQRT1_2,1,4,1);c.rotateY(Math.PI/4);const h=c.toNonIndexed();return h.computeVertexNormals(),this.add(h,o,t,e+r/2,n,0,0,0,s,r,a)}beam(t,e,n,s,r=!1,a=5){const o=new W(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=o.length(),c=new ve(n,n,l,a).toNonIndexed();return c.deleteAttribute("uv"),c.applyQuaternion(new Si().setFromUnitVectors(new W(0,1,0),o.normalize())),c.translate((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),(r?this.glow:this.parts).push(fr(c,s)),this}mesh(t,e){const n=new ye;if(this.parts.length){const s=new oe(Hn(this.parts),t);s.castShadow=s.receiveShadow=!0,n.add(s)}return this.glow.length&&n.add(new oe(Hn(this.glow),e)),n}}function ti(i,t,e){const n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}function yi(i,t=!0){const e=new rd(i);return e.colorSpace=sn,e.anisotropy=8,t&&(e.wrapS=e.wrapT=ha),e}function cf(i,t,e,{bg:n="#22351f",fg:s="#ffe9b8",font:r="Georgia, serif",weight:a=700,vertical:o=!1,border:l=!0,glow:c=.55}={}){const f=Math.max(48,Math.round(512*e/t)),u=o?160:512,d=o?Math.round(160*e/t):f,g=ti(u,d,m=>{if(m.fillStyle=n,m.fillRect(0,0,u,d),l&&(m.strokeStyle=s,m.lineWidth=5,m.strokeRect(7,7,u-14,d-14)),m.fillStyle=s,m.textAlign="center",m.textBaseline="middle",o){const p=d/(i.length+.6);m.font=`${a} ${Math.min(p*.95,u*.8)}px ${r}`,[...i].forEach((M,S)=>m.fillText(M,u/2,p*(S+.8)))}else{const p=i.split(`
`);let M=d/p.length*.72;m.font=`${a} ${M}px ${r}`;const S=Math.max(...p.map(b=>m.measureText(b).width));S>u*.9&&(M*=u*.9/S,m.font=`${a} ${M}px ${r}`),p.forEach((b,I)=>m.fillText(b,u/2,d/2+(I-(p.length-1)/2)*M*1.12))}}),v=yi(g,!1);return new oe(new kn(t,e),new un({map:v,emissive:16777215,emissiveMap:v,emissiveIntensity:c}))}const Vs=64,bi={snow:{value:0},time:{value:0}};function fh(i,t=1){return i.onBeforeCompile=e=>{e.uniforms.uSnow=bi.snow,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying float vUp;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vUp = normalize(mat3(modelMatrix) * objectNormal).y;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vUp; uniform float uSnow;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86,.9,.98), uSnow * ${t.toFixed(2)} * smoothstep(.35,.75,vUp));`)},i}function wx(){const i=Qn(7),t=(l,c,h)=>{const f=ti(l,c,()=>{}),u=ti(l,c,d=>{d.fillStyle="#000",d.fillRect(0,0,l,c)});return h(f.getContext("2d"),u.getContext("2d")),{map:yi(f),emissiveMap:yi(u)}},e=(l,c,h,f,u,d,g,v=!0)=>{const m=l.createLinearGradient(h,f,h,f+d);if(m.addColorStop(0,"#8fb2c4"),m.addColorStop(.5,"#5b7686"),m.addColorStop(1,"#394a55"),l.fillStyle=m,l.fillRect(h,f,u,d),l.fillStyle="rgba(255,255,255,.18)",l.beginPath(),l.moveTo(h,f+d*.7),l.lineTo(h+u*.7,f),l.lineTo(h+u,f),l.lineTo(h,f+d),l.fill(),g&&(c.fillStyle=g,c.fillRect(h,f,u,d)),v){l.fillStyle="#fff",c.fillStyle="#000";for(const p of[l,c])p.fillRect(h+u/2-2,f,4,d),p.fillRect(h,f+d/2-2,u,4)}},n=()=>i()<.55?["#ffb650","#ffcf7d","#ff9f3d","#ffe0a0"][i()*4|0]:null,s=t(512,256,(l,c)=>{l.fillStyle="#e4e4e4",l.fillRect(0,0,512,256);for(let h=0;h<256;h+=11)l.fillStyle="rgba(0,0,0,.17)",l.fillRect(0,h,512,2),l.fillStyle="rgba(255,255,255,.35)",l.fillRect(0,h+2,512,2);[60,232,400].forEach((h,f)=>{l.fillStyle="#fff",l.fillRect(h-9,54,74,126),l.fillRect(h-14,176,84,9),l.fillStyle="rgba(0,0,0,.2)",l.fillRect(h-14,185,84,4),e(l,c,h,63,56,108,n())})}),r=t(512,512,(l,c)=>{l.fillStyle="#b9b0a8",l.fillRect(0,0,512,512);for(let h=0;h<512;h+=12)for(let f=-(h/12%2)*15;f<512;f+=30){const u=196+i()*50|0;l.fillStyle=`rgb(${u},${u-6},${u-10})`,l.fillRect(f,h,28,10)}l.fillStyle="#efe6d6",l.fillRect(0,0,512,20),l.fillStyle="rgba(0,0,0,.25)",l.fillRect(0,20,512,6),[44,172,300,428].forEach(h=>{l.fillStyle="#fbf3e2",l.beginPath(),l.arc(h+20,150,42,Math.PI,0),l.fill(),l.fillRect(h-22,148,84,240),l.fillRect(h-30,380,100,16);const f=n();e(l,c,h-10,150,60,226,f),l.fillStyle="#5b7686",l.beginPath(),l.arc(h+20,151,30,Math.PI,0),l.fill(),f&&(c.fillStyle=f,c.beginPath(),c.arc(h+20,151,30,Math.PI,0),c.fill())})}),a=t(1024,256,(l,c)=>{l.fillStyle="#d8d0c6",l.fillRect(0,0,1024,256);const h=["#b23a48","#2f6f5e","#d08c2f","#355c8a","#7a3b69"];for(let f=0;f<4;f++){const u=f*256;l.fillStyle=["#4a3428","#2f4038","#5b2f2a","#33415c"][f],l.fillRect(u+8,60,240,196),l.fillStyle="#f3ead8",l.fillRect(u+8,22,240,40),e(l,c,u+18,78,84,132,"#ffcf86",!1),e(l,c,u+154,78,84,132,"#ffc070",!1),e(l,c,u+110,88,36,150,"#ffb65a",!1);for(let d=0;d<14;d++){const g=u+22+d%7*11+(d>6?136:0);l.fillStyle=`hsl(${i()*360},55%,60%)`,l.fillRect(g,184-i()*16,8,26)}for(let d=0;d<12;d++)l.fillStyle=d%2?"#fff6e6":h[f],l.beginPath(),l.moveTo(u+14+d*19,52),l.lineTo(u+33+d*19,52),l.lineTo(u+33+d*19,86),l.arc(u+23.5+d*19,86,9.5,0,Math.PI),l.fill(),c.fillStyle="#000",c.fillRect(u+14+d*19,52,19,40)}}),o=t(512,256,(l,c)=>{l.fillStyle="#dedad2",l.fillRect(0,0,512,256);for(let h=0;h<900;h++)l.fillStyle=`rgba(${i()<.5?"0,0,0":"255,255,255"},.05)`,l.fillRect(i()*512,i()*256,4,4);l.fillStyle="#a89f92",l.fillRect(0,226,512,30),l.fillStyle="#c4bdb1",l.fillRect(0,0,512,26),[40,210,380].forEach(h=>{l.fillStyle="#fff",l.fillRect(h-6,74,104,102),e(l,c,h,80,92,90,n())})});return{siding:s,brick:r,shop:a,big:o}}const uh={siding:[8,3],brick:[8,4],shop:[16,4],big:[12,5]},Tx=["#f2ead8","#c9d8dc","#e8c98d","#a9bfa1","#d99a7c","#f7f3ea","#8fa9b8","#c7b4d1","#e6d7a8","#b9735c","#9db58a","#eadfd0"],Ax=["#b5563f","#a4503d","#c4694c","#e6d3b0","#d8b98d","#9c4a3c","#cfd3c2","#b86b52"],dh=["#5d5650","#6b4a3c","#4a5258","#75604c","#584a44","#3f4a45"],Rx=["#e8dcc4","#d9cbb4","#cfd6d4","#e2c9a8","#c9bba6"];function hf(i){let t=null;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length],r=Math.hypot(s[0]-n[0],s[1]-n[1]);if(r<.5)continue;const a=(s[0]-n[0])/r,o=(s[1]-n[1])/r;let l=1e9,c=-1e9,h=1e9,f=-1e9;for(const[d,g]of i){const v=d*a+g*o,m=-d*o+g*a;l=Math.min(l,v),c=Math.max(c,v),h=Math.min(h,m),f=Math.max(f,m)}const u=(c-l)*(f-h);if(!t||u<t.A){const d=(l+c)/2,g=(h+f)/2;t={A:u,ux:a,uz:o,w:c-l,d:f-h,cx:d*a-g*o,cz:d*o+g*a}}}return t}const Cx=i=>{let t=0;return i.forEach((e,n)=>{const s=i[(n+1)%i.length];t+=e[0]*s[1]-s[0]*e[1]}),Math.abs(t)/2};class ph{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,n,s,r,a=[0,0],o=[0,0],l=[0,0]){this.p.push(...t,...e,...n);for(let c=0;c<3;c++)this.n.push(...s),this.c.push(r.r,r.g,r.b);this.u.push(...a,...o,...l)}quad(t,e,n,s,r,a,o=0,l=0,c=1,h=1){this.tri(t,e,n,r,a,[o,l],[c,l],[c,h]),this.tri(t,n,s,r,a,[o,l],[c,h],[o,h])}geo(){const t=new Ce,e=(n,s,r)=>t.setAttribute(n,new he(s,r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),e("uv",this.u,2),t}}async function Px(i,t,e,n,s){const r={group:new ye,night:[],chunks:[],blocks:[]};i.add(r.group);const a=r.plain=fh(new un({vertexColors:!0}));r.glow=new tn({vertexColors:!0});const o=async B=>{s==null||s(B),await new Promise(J=>setTimeout(J))};await o("Rolling out the Sierra foothills");const l=await new Cd().loadAsync(e);l.colorSpace=sn,l.anisotropy=8,l.flipY=!1;const c=Qn(3),h=yi(ti(256,256,B=>{B.fillStyle="#808080",B.fillRect(0,0,256,256);for(let J=0;J<9e3;J++){const et=90+c()*90|0;B.fillStyle=`rgba(${et},${et},${et},.55)`,B.fillRect(c()*256,c()*256,1+c()*2,1+c()*5)}}));h.colorSpace=jn;const f=new un({map:l});f.onBeforeCompile=B=>{B.uniforms.uSnow=bi.snow,B.uniforms.uDetail={value:h},B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position.xz;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform float uSnow; uniform sampler2D uDetail;`).replace("#include <map_fragment>",`#include <map_fragment>
        float dt = texture2D(uDetail, vW*.11).r*.6 + texture2D(uDetail, vW*.023).g*.6;
        diffuseColor.rgb *= .32 + dt*1.35;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.84,.89,.97)*(.75+dt*.4), uSnow*.88);`)};const u=t.nx+1;for(let B=0;B<t.nz;B+=Vs)for(let J=0;J<t.nx;J+=Vs){const et=new Ce,ct=Vs+1,pt=new Float32Array(ct*ct*3),P=new Float32Array(ct*ct*3),y=new Float32Array(ct*ct*2),k=[];for(let Q=0;Q<ct;Q++)for(let q=0;q<ct;q++){const mt=Math.min(J+q,t.nx),ot=Math.min(B+Q,t.nz),j=Q*ct+q,rt=(yt,xt)=>t.hm[Math.max(0,Math.min(t.nz,xt))*u+Math.max(0,Math.min(t.nx,yt))]/100;pt[j*3]=t.x0+mt*t.cell,pt[j*3+1]=rt(mt,ot),pt[j*3+2]=t.z0+ot*t.cell;const Z=rt(mt-1,ot)-rt(mt+1,ot),st=rt(mt,ot-1)-rt(mt,ot+1),Mt=Math.hypot(Z,st,16);P[j*3]=Z/Mt,P[j*3+1]=16/Mt,P[j*3+2]=st/Mt,y[j*2]=mt/t.nx,y[j*2+1]=ot/t.nz,q<Vs&&Q<Vs&&k.push(j,j+ct,j+1,j+1,j+ct,j+ct+1)}et.setAttribute("position",new Re(pt,3)),et.setAttribute("normal",new Re(P,3)),et.setAttribute("uv",new Re(y,2)),et.setIndex(k);const $=new oe(et,f);$.receiveShadow=!0,r.group.add($)}{const B=t.far,J=B.n+1,et=[],ct=[],pt=[],P=new Nt;for(let $=0;$<J;$++)for(let Q=0;Q<J;Q++){const q=B.x0+Q*B.cell,mt=B.z0+$*B.cell,ot=q>t.x0+20&&q<t.x1-20&&mt>t.z0+20&&mt<t.z1-20;if(et.push(q,n[$*J+Q]/50-(ot?60:1.5),mt),P.set("#5d6f42").offsetHSL(Math.sin(q*.004)*.02,0,Math.sin(mt*.006+q*.003)*.04),ct.push(P.r,P.g,P.b),Q<B.n&&$<B.n){const j=$*J+Q;pt.push(j,j+J,j+1,j+1,j+J,j+J+1)}}const y=new Ce;y.setAttribute("position",new he(et,3)),y.setAttribute("color",new he(ct,3)),y.setIndex(pt),y.computeVertexNormals();const k=new oe(y,a);k.userData.far=!0,r.group.add(k)}const d=(B,J)=>`${Math.floor((B-t.x0)/512)},${Math.floor((J-t.z0)/512)}`,g=()=>{const B=new Map;return{m:B,get(J,et){const ct=d(J,et);let pt=B.get(ct);return pt||B.set(ct,pt=new ph),pt}}};await o("Paving Main Street");const v=g(),m=B=>new Nt(B),p=[0,1,0],M={pedestrian:m("#a4624c"),service:m("#66656a"),track:m("#a08258"),motorway:m("#77767a"),trunk:m("#747377"),motorway_link:m("#737276")},S=m("#5d5d63"),b=m("#b9b2a6"),I=m("#f0b429"),D=m("#e9e6dc"),U=m("#a9a59c"),F=(B,J,et,ct,pt,P)=>{for(let y=0;y+1<B.length;y++){const k=B[y],$=B[y+1],Q=v.get(k.x,k.z),q=(mt,ot)=>{const j=mt.x+mt.nx*ot,rt=mt.z+mt.nz*ot;return[j,(mt.deck?mt.y:Math.max(mt.y-.5,t.terrain(j,rt))+.14)+ct,rt]};Q.quad(q(k,et),q(k,J),q($,J),q($,et),p,pt)}},T=new Uint8Array(t.nodes.length);t.adj.forEach((B,J)=>{B.filter(et=>t.ways[et.way].c!=="service").length>2&&(T[J]=1)});const R=["track","service","pedestrian","residential","unclassified","tertiary_link","secondary_link","motorway_link","trunk_link","tertiary","secondary","trunk","motorway"];r.lamps=[];for(const B of t.ways){const J=B.n.map(j=>t.nodes[j]),et=[];for(let j=0;j+1<J.length;j++){const[rt,Z]=J[j],[st,Mt]=J[j+1],yt=Math.hypot(st-rt,Mt-Z),xt=Math.max(1,Math.ceil(yt/4));for(let gt=j?1:0;gt<=xt;gt++){const H=gt/xt,ht=rt+(st-rt)*H,lt=Z+(Mt-Z)*H;et.push({x:ht,z:lt,y:B.h?B.h[j]+(B.h[j+1]-B.h[j])*H+.16:t.terrain(ht,lt),deck:!!B.h,j:gt===xt?T[B.n[j+1]]:gt===0?T[B.n[j]]:0})}}let ct=0;et.forEach((j,rt)=>{const Z=et[Math.max(0,rt-1)],st=et[Math.min(et.length-1,rt+1)],Mt=Math.hypot(st.x-Z.x,st.z-Z.z)||1;j.nx=(st.z-Z.z)/Mt,j.nz=-(st.x-Z.x)/Mt,rt&&(ct+=Math.hypot(j.x-Z.x,j.z-Z.z)),j.s=ct});const pt=B.w/2,P=R.indexOf(B.c)*.007,y=/secondary$|tertiary$/.test(B.c),k=B.c==="motorway"||B.c==="trunk",$=et[et.length>>1],Q=Math.hypot($.x-40,$.z-20)<330;!B.h&&(y||Q&&B.c==="residential")&&F(et,-pt-1.9,pt+1.9,-.06,b);const q=B.c==="pedestrian"&&!Q?M.service:M[B.c]||S;F(et,-pt,pt,P,q);for(const j of[et[0],et[et.length-1]]){const rt=v.get(j.x,j.z),Z=st=>{const Mt=j.x+Math.cos(st)*pt,yt=j.z+Math.sin(st)*pt;return[Mt,(j.deck?j.y:Math.max(j.y-.5,t.terrain(Mt,yt))+.14)+P-.003,yt]};for(let st=0;st<10;st++)rt.tri([j.x,j.y+(j.deck?0:.14)+P-.003,j.z],Z((st+1)*.6283),Z(st*.6283),p,q)}const mt=et.filter(j=>j.j).map(j=>j.s),ot=j=>mt.every(rt=>Math.abs(rt-j.s)>11);for(let j=0;j+1<et.length;j++){const rt=et.slice(j,j+2);!ot(rt[0])||!ot(rt[1])||(y&&!B.o&&(F(rt,.1,.26,.1,I),F(rt,-.26,-.1,.1,I)),(y||k||B.c==="motorway_link")&&(F(rt,pt-.5,pt-.34,.1,D),F(rt,-pt+.34,-pt+.5,.1,k||B.c==="motorway_link"?I:D)),(k||y&&B.o)&&j%3===0&&F(rt,-.09,.09,.1,D),B.c==="pedestrian"&&Q&&j%2&&F(rt,-pt+.4,pt-.4,.05,m("#8d4f3d")))}if(B.b){const j=v;B.h.length>2;for(let rt=0;rt+1<et.length;rt++)for(const Z of[-1,1]){const st=et[rt],Mt=et[rt+1],yt=pt*Z,xt=[st.nx*Z,0,st.nz*Z],gt=[st.x+st.nx*yt,st.y,st.z+st.nz*yt],H=[Mt.x+Mt.nx*yt,Mt.y,Mt.z+Mt.nz*yt],ht=(dt,it,Lt=0)=>[dt[0]-xt[0]*Lt,dt[1]+it,dt[2]-xt[2]*Lt],lt=j.get(st.x,st.z),Tt=Z>0?(dt,it,Lt,zt,ae)=>lt.quad(dt,it,Lt,zt,ae,U):(dt,it,Lt,zt,ae)=>lt.quad(it,dt,zt,Lt,ae,U);Tt(ht(gt,-1.1),ht(H,-1.1),ht(H,.85),ht(gt,.85),xt),Tt(ht(H,-.1,.3),ht(gt,-.1,.3),ht(gt,.85,.3),ht(H,.85,.3),xt.map(dt=>-dt)),Tt(ht(gt,.85),ht(H,.85),ht(H,.85,.3),ht(gt,.85,.3),p)}for(let rt=0;rt+1<et.length;rt++){const Z=et[rt],st=et[rt+1],Mt=(yt,xt)=>[yt.x+yt.nx*xt,yt.y-1.1,yt.z+yt.nz*xt];v.get(Z.x,Z.z).quad(Mt(Z,-pt),Mt(Z,pt),Mt(st,pt),Mt(st,-pt),[0,-1,0],U)}}if(Q&&(y||B.c==="pedestrian")&&!B.h)for(let j=9;j<ct;j+=26){const rt=et.findIndex(gt=>gt.s>=j),Z=et[rt],st=(j/26|0)%2?1:-1,Mt=(pt+(B.c==="pedestrian"?-.6:1.1))*st,yt=Z.x+Z.nx*Mt,xt=Z.z+Z.nz*Mt;!t.inBuilding(yt,xt,.5)&&t.segs.at(yt,xt).every(gt=>t.ways[gt.way]===B||Math.hypot((gt.ax+gt.bx)/2-yt,(gt.az+gt.bz)/2-xt)>9)&&r.lamps.push([yt,xt])}}const x=new un({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Ze});x.onBeforeCompile=B=>{B.uniforms.uSnow=bi.snow,B.uniforms.uDetail={value:h},B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position.xz;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform float uSnow; uniform sampler2D uDetail;`).replace("#include <color_fragment>",`#include <color_fragment>
float dt = texture2D(uDetail, vW*.31).r*.5+texture2D(uDetail, vW*.037).r*.5; diffuseColor.rgb *= .62+dt*.76; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8,.85,.93), uSnow*.42*smoothstep(.40,.62,dt));`)};for(const B of v.m.values()){const J=new oe(B.geo(),x);J.receiveShadow=!0,r.group.add(J)}await o("Raising 3,764 real buildings");const _=wx(),E={},A=g();r.facadeMats=[];for(const B in uh){E[B]=g();const J=new un({vertexColors:!0,..._[B],emissive:16777215,emissiveIntensity:0});E[B].mat=J,r.facadeMats.push(J)}const w=m("#f6f0e4"),L=(B,J,et,ct,pt,P=0)=>{const[y,k]=uh[ct],$=E[ct].get(B.cx,B.cz);for(let Q=0;Q<B.p.length;Q++){const q=B.p[Q],mt=B.p[(Q+1)%B.p.length],ot=mt[0]-q[0],j=mt[1]-q[1],rt=Math.hypot(ot,j);if(rt<.05)continue;const Z=j/rt,st=-ot/rt,Mt=rt<y/4?rt/y*.15:Math.max(ct==="shop"?.25:1/3,Math.round(rt/y*(ct==="shop"||ct==="brick"?4:3))/(ct==="shop"||ct==="brick"?4:3)),yt=(Q*3+B.id)%4/4*(ct==="shop"||ct==="brick"?1:0);$.quad([mt[0],J,mt[1]],[q[0],J,q[1]],[q[0],et,q[1]],[mt[0],et,mt[1]],[Z,0,st],pt,yt,0,yt+Mt,(et-J)/k)}},G=(B,J,et)=>{const ct=A.get(B.cx,B.cz),pt=B.p.map(P=>new Jt(P[0],P[1]));for(const[P,y,k]of da.triangulateShape(pt,[])){const $=[P,y,k].map(q=>[B.p[q][0],J,B.p[q][1]]),Q=($[1][0]-$[0][0])*($[2][2]-$[0][2])-($[1][2]-$[0][2])*($[2][0]-$[0][0]);ct.tri($[0],Q>0?$[2]:$[1],Q>0?$[1]:$[2],p,et)}},O=(B,J,et,ct,pt)=>{const P=A.get(B.cx,B.cz),y=B.p.length;for(let k=0;k<y;k++){const $=B.p[k],Q=B.p[(k+1)%y],q=Q[0]-$[0],mt=Q[1]-$[1],ot=Math.hypot(q,mt);if(ot<.3)continue;const j=mt/ot,rt=-q/ot,Z=[$[0]+j*ct-q/ot*ct,$[1]+rt*ct-mt/ot*ct],st=[Q[0]+j*ct+q/ot*ct,Q[1]+rt*ct+mt/ot*ct];P.quad([st[0],J,st[1]],[Z[0],J,Z[1]],[Z[0],et,Z[1]],[st[0],et,st[1]],[j,0,rt],pt),P.quad([st[0],et,st[1]],[Z[0],et,Z[1]],[$[0],et,$[1]],[Q[0],et,Q[1]],p,pt)}},V=Qn(1850),K=B=>B[V()*B.length|0];for(const B of t.buildings){const J=Math.min(B.lo,B.floor)-1;if((B.lo+B.hi)/2,B.top=6,B.lm)continue;const et=m("#fff");if(B.k==="brick"){const ct=B.l?Math.max(1,B.l):V()<.72?2:1,pt=B.floor+4+(ct-1)*4;et.set(K(Ax)).offsetHSL(0,0,(V()-.5)*.06),L(B,B.floor,B.floor+4,"shop",m("#fff").lerp(et,.25)),J<B.floor&&O(B,J,B.floor+.02,.04,m("#8a8178")),ct>1&&L(B,B.floor+4,pt,"brick",et);const P=.7+V()*.8;O(B,pt,pt+P,.06,et),O(B,pt+P-.3,pt+P,.35,K([w,m("#6b3a30"),m("#3f5a4c"),m("#d9b36a")])),G(B,pt+.1,m(K(dh))),B.top=pt+P-B.floor}else if(B.k==="big"){const ct=B.hi+(B.l>1?B.l*3.6:5.4);et.set(K(Rx)),L(B,J,ct,"big",et),O(B,ct-.2,ct+.7,.2,m(K(["#8b4a3a","#4f6b5c","#7b6a55","#3f5870"]))),G(B,ct+.05,m("#98948c")),B.top=ct-B.hi}else if(B.k==="canopy"){A.get(B.cx,B.cz);const ct=B.hi+4.6;O(B,ct,ct+.7,.1,m("#f3f3f3")),G(B,ct+.7,m("#dadada")),G(B,ct,m("#cccccc"))}else{const ct=hf(B.p),pt=Cx(B.p),P=B.k==="shed",y=P?1:B.l||(pt>95&&V()<.35?2:1),k=B.hi+(P?2.3:y*3),$=m(K(dh));if(et.set(K(Tx)),B.top=k-B.hi+2,P?O(B,J,k,0,et):(L(B,B.hi,k,"siding",et),J<B.hi&&O(B,J,B.hi+.01,.03,m("#8f877c"))),pt/ct.A>.62){const Q=ct.w>=ct.d,q=Q?ct.ux:-ct.uz,mt=Q?ct.uz:ct.ux,ot=(Q?ct.w:ct.d)/2,j=(Q?ct.d:ct.w)/2,rt=P?.2:.55,Z=j*(.5+V()*.25),st=A.get(B.cx,B.cz),Mt=(gt,H,ht)=>[ct.cx+gt*q-H*mt,ht,ct.cz+gt*mt+H*q],yt=Math.hypot(j,Z),xt=Z/j*rt;for(const gt of[-1,1]){const H=[-mt*gt*Z/yt,j/yt,q*gt*Z/yt],ht=Mt(-ot-rt,gt*(j+rt),k-xt),lt=Mt(ot+rt,gt*(j+rt),k-xt),Tt=Mt(ot+rt,0,k+Z),dt=Mt(-ot-rt,0,k+Z),it=Pe=>[Pe[0],Pe[1]-.22,Pe[2]];gt>0?st.quad(ht,lt,Tt,dt,H,$):st.quad(lt,ht,dt,Tt,H,$);const Lt=H.map(Pe=>-Pe),zt=w;gt>0?st.quad(it(lt),it(ht),it(dt),it(Tt),Lt,zt):st.quad(it(ht),it(lt),it(Tt),it(dt),Lt,zt);const ae=[-mt*gt,0,q*gt];gt>0?st.quad(it(ht),it(lt),lt,ht,ae,zt):st.quad(it(lt),it(ht),ht,lt,ae,zt);for(const Pe of[-1,1]){const wi=Mt(Pe*(ot+rt),gt*(j+rt),k-xt),gn=Mt(Pe*(ot+rt),0,k+Z),ts=[q*Pe,0,mt*Pe];Pe*gt<0?st.quad(it(wi),it(gn),gn,wi,ts,zt):st.quad(it(gn),it(wi),wi,gn,ts,zt)}const Qt=[Mt(gt*ot,-j,k),Mt(gt*ot,j,k),Mt(gt*ot,0,k+Z)],mn=[q*gt,0,mt*gt];gt>0?st.tri(Qt[1],Qt[0],Qt[2],mn,et):st.tri(Qt[0],Qt[1],Qt[2],mn,et)}if(!P&&V()<.45){const gt=Mt(ot*(V()-.5),j*.4,0),H=k+Z*.3,ht=m("#9a5a48"),lt=.4;for(const[Tt,dt,it]of[[[-lt,-lt],[lt,-lt],[0,0,-1]],[[lt,-lt],[lt,lt],[1,0,0]],[[lt,lt],[-lt,lt],[0,0,1]],[[-lt,lt],[-lt,-lt],[-1,0,0]]])st.quad([gt[0]+dt[0],H,gt[2]+dt[1]],[gt[0]+Tt[0],H,gt[2]+Tt[1]],[gt[0]+Tt[0],k+Z+.8,gt[2]+Tt[1]],[gt[0]+dt[0],k+Z+.8,gt[2]+dt[1]],it,ht);st.quad([gt[0]-lt,k+Z+.8,gt[2]+lt],[gt[0]+lt,k+Z+.8,gt[2]+lt],[gt[0]+lt,k+Z+.8,gt[2]-lt],[gt[0]-lt,k+Z+.8,gt[2]-lt],p,m("#444"))}}else O(B,k-.15,k+.35,.3,w),G(B,k+.3,$)}}const _t=r.blocks,Pt=(B,J)=>{const et=new oe(B,J);et.castShadow=et.receiveShadow=!0,B.computeBoundingSphere(),r.group.add(et)};for(const B in E)for(const J of E[B].m.values())Pt(J.geo(),E[B].mat);for(const B of A.m.values())Pt(B.geo(),a);await o("Planting pines, oaks and maples");const Vt=[Lx(),xh("#5f7a35",5),Ix(),xh("#d9762b",9)],ne=[mh(13.5,2.6,4),gh("#5f7a35"),mh(11.5,2.2,.8),gh("#d9762b")],Kt=new Map;for(const B of t.trees){const J=d(B.x,B.z)+","+B.k;(Kt.get(J)||Kt.set(J,[]).get(J)).push(B)}const at=[],ut=fh(new un({vertexColors:!0}),.8),ft=new De,Et=new Nt;for(const[B,J]of Kt){const et=+B.split(",")[2],ct=new Wi(Vt[et],ut,J.length);ct.castShadow=!0,J.forEach((pt,P)=>{pt.mesh=ct,pt.i=P,pt.y=t.terrain(pt.x,pt.z)-.15,ft.position.set(pt.x,pt.y,pt.z),ft.rotation.set(0,pt.x*7%6.28,0);const y=pt.s*(et===0?1.15:1);ft.scale.set(y,y*(.85+(pt.z*13%1+1)%1*.35),y),ft.updateMatrix(),ct.setMatrixAt(P,ft.matrix);const k=.82+(pt.x*3.7%1+1)%1*.32;et===3?Et.setHSL(.02+(pt.z*1.7%1+1)%1*.11,.62,.72):Et.setRGB(k*(1+((pt.z*.77%1+1)%1-.5)*.25),k,k*.92),ct.setColorAt(P,Et)}),ct.computeBoundingSphere(),r.group.add(ct),at.push({m:ct,near:Vt[et],far:ne[et],c:ct.boundingSphere.center,r:ct.boundingSphere.radius})}r.lod=(B,J,et,ct=130)=>{for(const pt of _t)pt.m.userData.off||(pt.m.visible=Math.hypot(pt.c.x-B,pt.c.z-J)-pt.r<et);for(const pt of at){const P=Math.hypot(pt.c.x-B,pt.c.z-J)-pt.r,y=P>ct?pt.far:pt.near;pt.m.geometry!==y&&(pt.m.geometry=y),pt.m.castShadow=P<90,pt.m.visible=P<et}};const wt=new ph,Ht=m("#4c94a8");for(const B of t.creeks)for(let J=0;J+1<B.p.length;J++){const[et,ct]=B.p[J],[pt,P]=B.p[J+1],y=Math.hypot(pt-et,P-ct),k=Math.ceil(y/5),$=(P-ct)/y*1.7,Q=-(pt-et)/y*1.7;for(let q=0;q<k;q++){const mt=(ot,j)=>{const rt=et+(pt-et)*ot,Z=ct+(P-ct)*ot;return[rt+$*j,t.terrain(rt+$*j,Z+Q*j)+.1,Z+Q*j]};wt.quad(mt(q/k,1),mt(q/k,-1),mt((q+1)/k,-1),mt((q+1)/k,1),p,Ht)}}for(const B of t.ponds){const J=B.p.slice(0,-1).map(et=>new Jt(...et));for(const et of da.triangulateShape(J,[]))wt.tri(...et.map(ct=>[J[ct].x,B.y-.05,J[ct].y]),p,Ht)}const fe=new tf({vertexColors:!0,shininess:120,specular:10075084,transparent:!0,opacity:.88,side:Ze,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});r.group.add(new oe(wt.geo(),fe));const z=new Yt;z.cyl(0,0,0,.2,.14,.5,"#1f3a30",8).cyl(0,.5,0,.07,.05,3.1,"#1f3a30",6).cyl(0,3.6,0,.12,.24,.12,"#1f3a30",6).cyl(0,4.3,0,.28,.03,.3,"#1f3a30",6);const re=Hn(z.parts),Ot=fr(new ve(.24,.14,.6,6).toNonIndexed(),"#ffffff");Ot.translate(0,4,0),r.lampGlow=new tn({color:16773840});const Ft=new Wi(re,a,r.lamps.length),It=new Wi(Ot,r.lampGlow,r.lamps.length);return Ft.castShadow=!0,r.lamps.forEach(([B,J],et)=>{ft.position.set(B,t.terrain(B,J),J),ft.rotation.set(0,0,0),ft.scale.setScalar(1),ft.updateMatrix(),Ft.setMatrixAt(et,ft.matrix),It.setMatrixAt(et,ft.matrix),t.addProp(B,J,.12,4)}),r.group.add(Ft,It),r.cull=B=>{B.updateMatrixWorld(!0);const J=new Ei,et=new Zi;for(const ct of B.children)ct.userData.far||at.some(pt=>pt.m===ct)||(J.setFromObject(ct).getBoundingSphere(et),et.radius<900&&_t.push({m:ct,c:et.center.clone(),r:et.radius}))},r.cull(r.group),r}function Gl(i,t,e){const n=Qn(e),s=i.attributes.position,r=new Map;for(let a=0;a<s.count;a++){const o=[s.getX(a),s.getY(a),s.getZ(a)].map(c=>c.toFixed(2)).join();let l=r.get(o);l||r.set(o,l=[n()-.5,n()-.5,n()-.5]),s.setXYZ(a,s.getX(a)+l[0]*t,s.getY(a)+l[1]*t,s.getZ(a)+l[2]*t)}return i.computeVertexNormals(),i}function gr(i,t,e,n,s){const r=new Nt(t),a=new Nt(e),o=new Nt,l=i.attributes.position,c=new Float32Array(l.count*3);for(let h=0;h<l.count;h++)o.lerpColors(r,a,Math.max(0,Math.min(1,(l.getY(h)-n)/(s-n)))),c.set([o.r,o.g,o.b],h*3);return i.setAttribute("color",new Re(c,3)),i.deleteAttribute("uv"),i}function xr(i,t,e){const n=new ve(i*.6,i,t,5,1,!0).toNonIndexed();return n.translate(0,t/2,0),n.deleteAttribute("uv"),fr(n,e)}function mh(i,t,e){const n=new Mi(t,i,5,1,!0).toNonIndexed();return n.translate(0,e+i/2,0),Hn([xr(.4,e+1,"#8a5a3c"),gr(n,"#2b452c","#587a40",e,e+i)])}function gh(i){const t=new Ea(3,0);return t.scale(1,.8,1),t.translate(0,4.9,0),Hn([xr(.4,3,"#6b5442"),gr(t,"#"+new Nt(i).multiplyScalar(.45).getHexString(),"#"+new Nt(i).offsetHSL(.02,0,.1).getHexString(),2.8,7.2)])}function Lx(){const i=[xr(.42,9,"#8a5a3c")];for(let t=0;t<5;t++){const e=4.6+t*2.5,n=2.9-t*.5,s=Gl(new Mi(n,4,7,1,!0).toNonIndexed(),.7,t+2);s.translate(0,e+1.6,0),i.push(gr(s,"#28402a","#58793f",e-.6,e+3.4))}return Hn(i)}function Ix(){const i=[xr(.35,2,"#7a4a35")];for(let t=0;t<4;t++){const e=Gl(new Mi(2.4-t*.48,3.8,7,1,!0).toNonIndexed(),.45,t+20);e.translate(0,2.6+t*2.1,0),i.push(gr(e,"#2f4d30","#6e8a4a",.8+t*2.1,4.5+t*2.1))}return Hn(i)}function xh(i,t){const e=Qn(t),n=[xr(.4,4,"#6b5442")],s="#"+new Nt(i).offsetHSL(.02,0,.12).getHexString(),r="#"+new Nt(i).multiplyScalar(.42).getHexString();for(const[a,o,l,c]of[[0,5.4,0,2.6],[1.7,4.6,.5,1.8],[-1.5,4.7,.9,1.9],[.2,4.5,-1.7,1.8]]){const h=Gl(new Ea(c,c>1.85?1:0),.75,t+(e()*99|0));h.scale(1,.8,1),h.translate(a,o,l),n.push(gr(h,r,s,2.8,7.4))}return Hn(n)}const Ta={day:{name:"Golden Afternoon",icon:"☀️",top:"#2f7fd0",mid:"#8cc6ec",low:"#f6e6c4",sun:"#fff0cf",sunI:3.3,hemi:"#d3e6ff",ground:"#b5a27a",hemiI:2.5,dir:[-.55,.62,.5],fog:"#cfdde0",near:260,far:1900,win:.02,exp:1,snow:0},sunset:{name:"Sierra Sunset",icon:"🌇",top:"#33457f",mid:"#e0785c",low:"#ffc46b",sun:"#ffb066",sunI:3,hemi:"#e6c0b0",ground:"#a88668",hemiI:2.2,dir:[-.85,.27,.3],fog:"#e8a688",near:180,far:1500,win:.75,exp:1,snow:0},xmas:{name:"Cornish Christmas",icon:"🎄",top:"#0a1233",mid:"#26346b",low:"#6d6a97",sun:"#a9bfff",sunI:1.15,hemi:"#7f92d8",ground:"#7a82b4",hemiI:2,dir:[.4,.7,-.45],fog:"#46507f",near:90,far:950,win:1.35,exp:1.1,snow:1}};function Dx(i){const t={top:{value:new Nt},mid:{value:new Nt},low:{value:new Nt},sunC:{value:new Nt},sun:{value:new W(0,1,0)},t:bi.time,stars:{value:0}},e=new oe(new We(3200,32,20),new En({side:Qe,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 top,mid,low,sunC,sun; uniform float t,stars;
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
#include`)}));return e.renderOrder=5,e.frustumCulled=!1,i.add(e),{mesh:e,u:t}}const yn=[{id:"holbrooke",name:"Holbrooke Hotel",icon:"🏨",fact:"Open since the Gold Rush era: the Holbrooke dates to 1862, and guests are said to have included Mark Twain.",bean:"Do they have a pet policy? I AM the pet policy."},{id:"deloro",name:"Del Oro Theatre",icon:"🎬",fact:"This Art Deco movie palace opened in 1942. Its neon tower is the easiest thing to spot downtown.",bean:"One popcorn please. On the floor. That’s where I eat it."},{id:"arts",name:"The Center for the Arts",icon:"🎭",fact:"Concerts, comedy and theatre fill this West Main Street hall all year.",bean:"I do a one-dog show. It’s mostly howling."},{id:"lola",name:"Lola Montez House",icon:"💃",fact:"Dancer Lola Montez, famous for her “Spider Dance”, lived here in the 1850s and kept a pet bear.",bean:"A pet BEAR? So that’s where Major learned to drive."},{id:"library",name:"Royce Branch Library",icon:"📚",fact:"A Carnegie library named for philosopher Josiah Royce, who was born in Grass Valley in 1855.",bean:"I have devoured many books. Literally."},{id:"clock",name:"Main & Mill Clock Tower",icon:"🕰️",fact:"Mill Street’s storefronts meet Main Street here, in the heart of the historic downtown.",bean:"It’s dinner o’clock. It’s always dinner o’clock."},{id:"emmanuel",name:"Emmanuel Episcopal Church",icon:"⛪",fact:"Built in 1858, this is one of the oldest churches in the Gold Country.",bean:"Bless this bone."},{id:"stjoseph",name:"St. Joseph’s Cultural Center",icon:"🌹",fact:"Once Mount Saint Mary’s convent and orphanage, founded in the 1860s. It now has a rose garden and a museum.",bean:"I smelled every rose. And one bee. Ow."},{id:"stpatrick",name:"St. Patrick’s Church",icon:"☘️",fact:"Irish miners helped build Grass Valley’s Catholic community in the 1850s.",bean:"I’m wearing green on the inside. I ate grass."},{id:"cottage",name:"Bourn Cottage",icon:"🏡",fact:"Architect Willis Polk designed this stone “cottage” in the 1890s for the owner of the Empire Mine.",bean:"If this is a cottage, my kennel is a crumb."},{id:"empire",name:"Empire Mine",icon:"⛏️",fact:"Miners took 5.8 million ounces of gold from 367 miles of tunnels here between 1850 and 1956.",bean:"367 miles of digging?! These are my people."},{id:"headframe",name:"Rowe Headframe",icon:"🗼",fact:"Headframes held the wheels that hoisted ore, and miners, out of the deep shafts.",bean:"World’s tallest scratching post. Don’t tell Tiger."},{id:"northstar",name:"North Star Mining Museum",icon:"⚙️",fact:"This old powerhouse holds a 30-foot Pelton wheel, driven by jets of water to power the mine.",bean:"A hamster wheel for a VERY big hamster."},{id:"fair",name:"Nevada County Fairgrounds",icon:"🎡",fact:"Tall ponderosa pines shade the fairgrounds, home of the county fair and the Draft Horse Classic.",bean:"Corn dogs?! Wait. Corn… DOGS?"},{id:"gilmore",name:"Lyman Gilmore School",icon:"✈️",fact:"Aviation pioneer Lyman Gilmore, who claimed a powered flight in 1902, had his airfield on this site.",bean:"Ears out. Ready for take-off."},{id:"condon",name:"Condon Park",icon:"🥏",fact:"Condon Park has a disc golf course under the trees, a skatepark and the LOVE Building.",bean:"They throw frisbees at POLES here. What a waste."},{id:"memorial",name:"Memorial Park",icon:"🛝",fact:"Generations of kids have swum, played ball and picnicked at Memorial Park.",bean:"I am an excellent shortstop. I never give the ball back."},{id:"cityhall",name:"Grass Valley City Hall",icon:"🏛️",fact:"Grass Valley was incorporated in 1860 and grew into the biggest town in Nevada County’s mining country.",bean:"I’m running for mayor. Okay, I’m running for a squirrel."}];function Ux(i,t,e){const n=new ye,s=[];e.add(n);const r=Qn(49),a={};i.buildings.forEach(x=>{x.lm&&(a[x.lm]=x)});const o=(x,_,E=A=>A!=="service"&&A!=="track")=>{let A={d:1e9};for(const w of i.ways)if(!(!E(w.c)||w.b))for(let L=0;L+1<w.n.length;L++){const G=i.nodes[w.n[L]],O=i.nodes[w.n[L+1]];if(Math.abs(G[0]-x)>400||Math.abs(G[1]-_)>400)continue;const V=qs(x,_,G[0],G[1],O[0],O[1]);V.d<A.d&&(A=V)}return A},l={},c={},h=(x,_)=>{const E=a[x],A=hf(E.p),w=_?{x:_[0],z:_[1]}:["cottage","love","clubhouse","headframe","northstar"].includes(x)?o(A.cx,A.cz,K=>K!=="track"):o(A.cx,A.cz);let L=null;for(const[K,_t,Pt,Vt]of[[A.ux,A.uz,A.d,A.w],[-A.ux,-A.uz,A.d,A.w],[-A.uz,A.ux,A.w,A.d],[A.uz,-A.ux,A.w,A.d]]){const ne=K*(w.x-A.cx)+_t*(w.z-A.cz);(!L||ne>L.s)&&(L={s:ne,dx:K,dz:_t,w:Pt,d:Vt})}const G=new ye;G.position.set(A.cx,E.floor,A.cz),G.rotation.y=Math.atan2(L.dx,L.dz),n.add(G),E.top=12;const O=A.cx+L.dx*(L.d/2+8),V=A.cz+L.dz*(L.d/2+8);return c[x]=[O,V],{g:G,w:L.w,d:L.d,drop:Math.max(.5,E.floor-E.lo+1),b:E}},f=t.paneMat=new un({vertexColors:!0,emissive:16758622,emissiveIntensity:0}),u=(x,_)=>(x.g.add(_.mesh(t.plain,t.glow)),_.pk&&x.g.add(_.pk.mesh(f)),x.g),d=(x,_,E="#8a8178")=>_.box(0,-x.drop,0,x.w+.3,x.drop+.15,x.d+.3,E),g=(x,_,E,A,w,L,G=0,O="#fbf6ea")=>{x.box(_,E,A,G?.12:w+.3,L+.3,G?w+.3:.12,O),t.panes.push([x,_+(G?G*.05:0),E+.15,A+(G?0:.05),G?.12:w,L,G?w:.12])};t.panes=[];const v="#6f93a5",m=(x,_,E,A=1.1,w=2.1,L=1)=>{const G=Math.max(1,Math.round(_.d*L/4.5));for(const O of E)for(const V of[-1,1])for(let K=0;K<G;K++)g(x,V*_.w*L/2,O,(-.5+(K+.5)/G)*_.d*L,A,w,V)},p=x=>{x.pk=new Yt;for(const _ of t.panes)_[0]===x&&x.pk.box(_[1],_[2],_[3],_[4],_[5],_[6],v);t.panes=t.panes.filter(_=>_[0]!==x)},M=(x,_,E,A,w,L,G,O,V=0)=>{const K=cf(_,E,A,O);return K.position.set(w,L,G),K.rotation.y=V,x.g.add(K),K},S=(x,_,E,A,w,L,G,O)=>{x.box(_,0,E,w,A,w,G),x.box(_,A,E,w+.4,.3,w+.4,"#fff"),x.box(_,A+.3,E,w*.8,2.2,w*.8,G);for(const V of[-1,1])x.box(_+V*w*.4,A+.7,E,.1,1.4,.8,"#4a3a30"),x.box(_,A+.7,E+V*w*.4,.8,1.4,.1,"#4a3a30");x.hip(_,A+2.5,E,w*1.02,L,w*1.02,O,.01),x.box(_,A+2.5+L,E,.12,1.5,.12,"#ffe9a8").box(_,A+3.3+L,E,.8,.12,.12,"#ffe9a8")};{const x=h("holbrooke",[-30,-60]),_=new Yt,E=x.d/2;d(x,_),_.box(0,0,0,x.w,8.6,x.d,"#a84f3a"),_.box(0,8.6,0,x.w+.7,.5,x.d+.7,"#f4ead6"),_.box(0,9.1,E-.3,x.w,.9,.4,"#a84f3a"),_.box(0,10,E-.3,x.w+.3,.2,.7,"#f4ead6"),_.box(0,8.4,0,x.w-1,.8,x.d-1,"#6b5d52");const A=Math.round(x.w/3.4);for(let w=0;w<A;w++){const L=-x.w/2+(w+.5)*x.w/A;g(_,L,5.2,E,1.1,2.3),_.add(new ve(.72,.72,.12,16,1,!1,0,Math.PI),"#fbf6ea",L,7.75,E,Math.PI/2,Math.PI/2,0),_.box(L,.1,E,1.9,3.1,.14,"#33483e"),t.panes.push([_,L,.5,E+.04,1.5,2.3,.14]),_.add(new ve(.95,.95,.14,18,1,!1,0,Math.PI),"#f4ead6",L,3.2,E+.02,Math.PI/2,Math.PI/2,0)}_.box(0,4.15,E+1.05,x.w,.22,2.2,"#f4ead6"),_.box(0,7.7,E+1.1,x.w+.4,.2,2.5,"#5a6b61");for(let w=0;w<=A;w++){const L=-x.w/2+.15+w*(x.w-.3)/A;_.box(L,0,E+2,.16,7.7,.16,"#fffaf0")}_.box(0,5.3,E+2,x.w,.1,.1,"#fffaf0");for(let w=-x.w/2+.3;w<x.w/2;w+=.42)_.box(w,4.35,E+2,.05,.95,.05,"#fffaf0");m(_,x,[1.1,5.2]),p(_),u(x,_),M(x,"HOLBROOKE HOTEL",Math.min(15,x.w*.6),1.35,0,8.32+.55,E+.46,{bg:"#1f3a30"}),M(x,"EST. 1862",3,.7,0,3.72,E+2.18,{bg:"#1f3a30"})}{const x=h("deloro",[-24,135]),_=new Yt,E=x.d/2,A=x.w;d(x,_),_.box(0,0,-.5,A,9,x.d-1,"#e8d5b0"),_.box(0,0,E-.4,A,10.4,.8,"#f1e0bd");for(let w=0;w<3;w++)_.box(0,8.2+w*.7,E+.02,A,.22,.12,"#3fa39a");_.box(0,0,E-.2,5.4,14.5,1.6,"#f6e7c6"),_.box(0,14.5,E-.2,4.2,2.6,1.3,"#f1dcb2"),_.box(0,17.1,E-.2,3,2.6,1.05,"#f6e7c6"),_.box(0,19.7,E-.2,1.5,2.4,.8,"#f1dcb2"),_.cyl(0,22.1,E-.2,.22,.02,5.2,"#ffd97a",8),_.ball(0,22.3,E-.2,.5,"#ff6f61",!0);for(const w of[-1,1]){for(let L=0;L<4;L++)_.box(w*(1.15+L*.42),5.4,E+.66,.1,9-L*.4,.12,["#ff4f6d","#ffb03a","#35d0c3","#ff4f6d"][L],0,!0);_.box(w*A*.34,0,E+.04,A*.22,3,.1,"#5a2130")}_.box(0,3.6,E+1.9,A*.8,1.5,3.6,"#c93b4a"),_.box(0,3.45,E+1.9,A*.8+.2,.16,3.8,"#fff3c4",0,!0),_.box(0,5.1,E+1.9,A*.8+.2,.14,3.8,"#ffb03a",0,!0);for(let w=-A*.38;w<=A*.38;w+=.8)for(let L=.6;L<3.6;L+=.9)_.ball(w,3.42,E+L,.09,"#fff6d8",!0);for(const w of[-2,-.7,.7,2])_.box(w,0,E+.62,1.1,2.7,.1,"#35333b");_.box(0,0,E+1.4,1.5,2.2,1,"#e2b04a"),p(_),u(x,_),M(x,"DEL ORO",1.65,8.6,0,10.4,E+.68,{vertical:!0,bg:"#7a1f30",fg:"#ffe27a",font:"Impact, sans-serif",glow:1.1}),M(x,"NOW SHOWING: GOOD BOY 2",A*.74,1.1,0,4.36,E+3.73,{bg:"#fff8e4",fg:"#33202a",font:"Impact, sans-serif",glow:.8});for(const w of[-1,1])M(x,"BONES & BARKS",3.2,1.1,w*(A*.4+.03),4.36,E+1.9,{bg:"#fff8e4",fg:"#33202a",font:"Impact, sans-serif",glow:.8},w*Math.PI/2)}{const x=h("arts",[-100,-74]),_=new Yt,E=x.d/2;d(x,_),_.box(0,0,0,x.w,9,x.d,"#c9bda8"),_.box(0,0,E+.1,x.w,9.8,.4,"#4b4f5a"),_.box(0,.2,E+.3,x.w*.8,3.2,.15,v);for(let A=-3;A<=3;A++)_.box(A*x.w*.11,.2,E+.36,.12,3.2,.14,"#22252c");_.box(0,3.5,E+1.4,x.w*.86,.35,2.4,"#e0584a"),_.box(0,9,0,x.w-.8,.1,x.d-.8,"#807a70");for(let A=0;A<5;A++)_.box(-x.w*.36+A*x.w*.18,4.5,E+.32,x.w*.08,3.9,.1,["#e0584a","#f0b23c","#46b5a3","#4b83c9","#a45bb5"][A],0,!0);for(const A of[-1,1])for(let w=0;w<5;w++)_.box(A*x.w/2,1,(-.4+w*.2)*x.d,.16,6.5,x.d*.1,w%2?"#4b4f5a":"#e0584a");u(x,_),M(x,`THE CENTER
FOR THE ARTS`,x.w*.58,2.6,0,6.6,E+.5,{bg:"#22252c",fg:"#ffffff",font:"Helvetica, Arial, sans-serif",border:!1,glow:.9})}{const x=h("lola",[-120,265]),_=new Yt,E=x.d/2;d(x,_),_.box(0,0,0,x.w,4.2,x.d,"#fbf7ee"),_.gable(0,4.2,0,x.w+1,2.8,x.d+1,"#5b5148"),_.box(0,3,E+1,x.w+.6,.2,2.4,"#5b5148");for(let A=0;A<5;A++)_.box(-x.w/2+.2+A*(x.w-.4)/4,0,E+2,.2,3,.2,"#fff");_.box(0,-.4,E+1,x.w+.4,.5,2.4,"#b9a88e");for(const A of[-1,1]){g(_,A*x.w*.28,.9,E,1.1,1.7);for(const w of[-1,1])_.box(A*x.w*.28+w*.95,.85,E+.06,.5,2,.1,"#2f6b4f");_.box(A*x.w*.3,4.3,-1,.8,4.1,.8,"#9a5a48")}_.box(0,0,E+.05,1.2,2.5,.1,"#8a2f3b"),_.add(new We(.5,12,10),"#6b4630",x.w*.36,.6,E+1.3,0,0,0,1,1.2,1).ball(x.w*.36,1.45,E+1.4,.36,"#6b4630").ball(x.w*.36,1.4,E+1.72,.16,"#a9805c").ball(x.w*.36-.24,1.72,E+1.35,.12,"#6b4630").ball(x.w*.36+.24,1.72,E+1.35,.12,"#6b4630").ball(x.w*.36,1.45,E+1.87,.05,"#111"),m(_,x,[.9],1,1.6),p(_),u(x,_),M(x,"HOME OF LOLA MONTEZ",5.4,.7,0,3.55,E+2.24,{})}{const x=h("library",[-45,165]),_=new Yt,E=x.d/2;d(x,_),_.box(0,0,0,x.w,6.4,x.d,"#b9654b"),_.box(0,6.4,0,x.w+.8,.6,x.d+.8,"#f1e8d6"),_.box(0,0,E+.8,6,5,1.6,"#f1e8d6"),_.gable(0,5,E+1,6.8,1.5,2.4,"#e2d6bf",!0);for(const A of[-2.4,-1,1,2.4])_.cyl(A,0,E+2,.28,.22,5,"#fffaf0");for(let A=0;A<3;A++)_.box(0,-.2-A*.2,E+2.2+A*.4,5.8,.3,.8,"#cfc6b4");_.box(0,0,E+1.62,1.6,3,.08,"#4d3324");for(const A of[-1,1])g(_,A*x.w*.36,1.7,E,1.4,2.8);m(_,x,[1.7],1.2,2.8),p(_),u(x,_),M(x,"PUBLIC LIBRARY",4.6,.62,0,4.62,E+2.32,{bg:"#e2d6bf",fg:"#4d3324",border:!1})}{const x=h("cityhall",[120,-110]),_=new Yt,E=x.d/2;d(x,_),_.box(0,0,0,x.w,7,x.d,"#d9c7a6"),_.box(0,7,0,x.w+.8,.7,x.d+.8,"#8a5a40");const A=Math.max(3,Math.round(x.w/3));for(let w=0;w<A;w++){const L=-x.w/2+(w+.5)*x.w/A;g(_,L,4.2,E,1.2,1.7),g(_,L,.9,E,1.2,1.9)}m(_,x,[.9,4.2]),_.cyl(x.w*.4,7,E-1.4,.08,.05,7,"#ddd",6),_.box(x.w*.4+.95,12.4,E-1.4,1.9,1.2,.06,"#f3f3f3").box(x.w*.4+.95,12.4,E-1.4,1.9,.2,.08,"#c0392b"),p(_),u(x,_),M(x,"CITY OF GRASS VALLEY",x.w*.6,.9,0,7.35,E+.46,{})}{const x=h("union",[-24,110]),_=new Yt,E=x.d/2;d(x,_),_.box(0,0,0,x.w*.94,9,x.d*.94,"#e6dcc6"),_.box(0,9,0,x.w*.97,.8,x.d*.97,"#5a7a6b");const A=Math.max(3,Math.round(x.w/3));for(let w=0;w<A;w++){const L=(-.5+(w+.5)/A)*x.w*.94;g(_,L,5,E*.94,1.2,2.4),g(_,L,.6,E*.94,1.7,2.6)}m(_,x,[.9,5],1.1,2.1,.94),p(_),u(x,_),M(x,"THE UNION",x.w*.55,1.1,0,4.1,E*.94+.16,{bg:"#1c2b45"})}{const x=h("goldminers"),_=new Yt,E=x.d/2;d(x,_),_.box(0,0,0,x.w,11,x.d,"#d8c39c"),_.hip(0,11,0,x.w+1.6,3.4,x.d+1.6,"#6a4a3a",.45);for(let A=0;A<3;A++)for(let w=-x.w/2+2;w<x.w/2-1;w+=3.4)g(_,w,A*3.6+1,E,1.5,1.7),_.box(w,A*3.6+1,-E,1.6,1.8,.14,v);m(_,x,[1,4.6,8.2],1.4,1.7),p(_),u(x,_),M(x,"GOLD MINERS INN",9,1.2,0,10.9,E+.9,{bg:"#5a2f22"})}for(const[x,_,E,A]of[["emmanuel","#b5483c","#4c4c54","EMMANUEL · 1858"],["stpatrick","#e9e0cd","#5b6b5a","ST. PATRICK’S"],["stjoseph","#b0614a","#55585c","ST. JOSEPH’S"]]){const w=h(x),L=new Yt,G=w.d/2,O=w.w>w.d*1.3;if(d(w,L),L.box(0,0,0,w.w,6,w.d,_),L.gable(0,6,0,w.w+.8,Math.min(6.5,(O?w.d:w.w)*.5),w.d+.8,E,!O),x==="stpatrick")for(const V of[-1,1])S(L,V*w.w*.36,G-1,9,3.2,5,_,E);else S(L,O?0:w.w*.3,G,8.5,3.2,6.5,_,E);L.box(O?0:-w.w*.08,0,G+(O?1.62:.02),1.8,3,.12,"#5b3524");for(const V of[-1,1])for(let K=-2;K<=2;K++)g(L,V*w.w/2,1.5,K*w.d*.17,1,2.8,V,"#f0e2b8");t.panes.forEach(V=>{V[0]===L&&L.box(V[1],V[2],V[3],V[4],V[5],V[6],["#e2574c","#4c8fe2","#f0b73c","#58b368"][r()*4|0],0,!0)}),t.panes=t.panes.filter(V=>V[0]!==L),u(w,L),M(w,A,3.8,.7,O?0:-w.w*.08,3.7,G+(O?1.72:.12),{})}const b=(x,_,E,A,w,L,G)=>{x.box(_,E,A,w,L,G,"#8d8276");for(let O=0;O<w*L*.55;O++){const V=.35+r()*.6;x.box(_+(r()-.5)*(w-V),E+r()*(L-V*.6),A,V,V*.6,G+.12,["#9c9184","#7a7067","#a89a86","#8a7b68"][r()*4|0])}for(let O=0;O<G*L*.4;O++){const V=.35+r()*.6;x.box(_,E+r()*(L-V*.6),A+(r()-.5)*(G-V),w+.12,V*.6,V,["#9c9184","#7a7067","#a89a86"][r()*3|0])}};{const x=h("cottage",[1170,1170]),_=new Yt,E=x.d/2;d(x,_),b(_,0,0,0,x.w*.96,4.2,x.d*.96),_.box(0,4.2,0,x.w*.97,2.6,x.d*.97,"#8e3f33"),_.gable(0,6.8,0,x.w+1.4,4.4,x.d+1.4,"#594a42");for(const A of[-1,1])_.gable(A*x.w*.28,5.4,E*.7,4.4,3.2,x.d*.55,"#594a42",!0),g(_,A*x.w*.28,4.6,E*.98,1.8,1.6),g(_,A*x.w*.28,1.2,E*.98,2,1.8),b(_,A*x.w*.42,4,-1,1.5,8.4,1.5);_.box(0,0,E,1.7,2.9,.3,"#3e2a20"),m(_,x,[1.2],1.6,1.7,.97),p(_),u(x,_)}{const x=h("clubhouse"),_=new Yt,E=x.d/2;d(x,_),_.box(0,0,0,x.w,3.4,x.d,"#7f3b30"),_.gable(0,3.4,0,x.w+1.6,3.4,x.d+1.6,"#54473f");for(let A=-x.w/2+1.6;A<x.w/2;A+=3)g(_,A,1,E,1.3,1.5);p(_),u(x,_)}const I=(x,_,E="#6d4d35")=>{const A=new Yt,w=1.5,L=3.6;for(const G of[-1,1])for(const O of[-1,1])A.beam([G*L,-1,O*L],[G*w,_,O*w],.26,E);for(let G=1;G<6;G++){const O=G/6,V=L+(w-L)*O,K=_*O,_t=L+(w-L)*(O+1/6),Pt=_*(O+1/6);for(const Vt of[-1,1])A.beam([-V,K,Vt*V],[V,K,Vt*V],.13,E).beam([Vt*V,K,-V],[Vt*V,K,V],.13,E),G<6&&A.beam([-V,K,Vt*V],[_t,Pt,Vt*_t],.09,E).beam([Vt*V,K,V],[Vt*_t,Pt,-_t],.09,E)}A.beam([0,_-.5,2],[0,0,13],.24,E),A.beam([-1,_-.5,1.5],[-3,-1,12],.24,E).beam([1,_-.5,1.5],[3,-1,12],.24,E),A.box(0,_,0,4.4,.3,4.4,E),A.gable(0,_+3.2,0,4.8,1.4,4.8,"#7c4436");for(const G of[-2,2])for(const O of[-2,2])A.box(G,_+.3,O,.18,3,.18,E);x.add(A.mesh(t.plain,t.glow));for(const G of[-.6,.6]){const O=new Yt;O.add(new bn(1.25,.11,6,22),"#2f3136");for(let _t=0;_t<4;_t++)O.beam([Math.cos(_t*.785)*-1.2,Math.sin(_t*.785)*-1.2,0],[Math.cos(_t*.785)*1.2,Math.sin(_t*.785)*1.2,0],.05,"#2f3136");const V=O.mesh(t.plain);V.rotation.y=Math.PI/2,V.position.set(G,_+1.7,0);const K=new ye;K.add(V),x.add(K),s.push(_t=>{V.rotation.z=_t*1.4})}};{const x=h("headframe");I(x.g,20)}const D=(x,_,E=0,A=0)=>{A&&F(x,_,A);const w=new ye;return w.position.set(x,i.terrain(x,_),_),w.rotation.y=E,n.add(w),{g:w}},U=new ue().makeScale(0,0,0),F=(x,_,E)=>{for(const A of i.trees)Math.hypot(A.x-x,A.z-_)<E&&(A.gone=!0,A.mesh.setMatrixAt(A.i,U),A.mesh.instanceMatrix.needsUpdate=!0)},T=(x,_)=>[(_+121.063)*86260,-(x-39.2185)*110990];{const[x,_]=T(39.2062,-121.0467),E=D(x,_,.2,16),A=new Yt;A.box(0,-1.5,0,15,6.5,11,"#8a4034"),A.gable(0,5,0,16,3.6,12,"#7d8288"),A.box(0,5,-3.6,8,7,5,"#8a4034"),A.gable(0,12,-3.6,9,2.4,6,"#7d8288");for(let V=-2;V<=2;V++)A.box(V*2.6,1.6,5.52,1.4,1.8,.1,v);u(E,A),M(E,"EMPIRE MINE",9,1.6,0,4.4,5.62,{bg:"#2b211a",fg:"#ffd257"}),i.addProp(x,_,7.5,14);const[w,L]=T(39.20665,-121.0463),G=D(w,L,2.4,9),O=new Yt;for(let V=0;V<3;V++){const K=V*2.6-2.6;O.box(K,.45,0,1.9,1,1.3,"#5b5f66"),O.ball(K,1.4,0,.75,V===1?"#ffc21a":"#8a7a66",!1,.55);for(const _t of[-1,1])for(const Pt of[-.6,.6])O.add(new ve(.28,.28,.1,12),"#2f3136",K+Pt,.28,_t*.55,Math.PI/2,0,0)}for(const V of[-.45,.45])O.box(0,0,V,10,.08,.1,"#4a3a30");u(G,O),i.addProp(w,L,2,2),l.empire=[x,_]}{const x=h("northstar"),_=new Yt,E=x.d/2;d(x,_),b(_,0,0,0,x.w*.97,5,x.d*.97),_.gable(0,5,0,x.w+1.2,4,x.d+1.2,"#7a3a30");for(const V of[-1,1])g(_,V*x.w*.28,1.4,E,1.6,2.2);_.box(0,0,E,3,3.6,.3,"#4a3528"),p(_),u(x,_),M(x,"NORTH STAR POWERHOUSE",8,1,0,4.6,E+.3,{bg:"#2b211a"});const A=new Yt,w=4.57;A.add(new bn(w,.22,8,48),"#8a3b2c"),A.add(new bn(w*.55,.1,6,36),"#8a3b2c"),A.add(new ve(.5,.5,1.2,14),"#3a3b40",0,0,0,Math.PI/2);for(let V=0;V<12;V++){const K=V*Math.PI/6;A.beam([0,0,0],[Math.cos(K)*w,Math.sin(K)*w,0],.08,"#8a3b2c")}for(let V=0;V<40;V++){const K=V/40*6.283;A.add(new We(.3,8,6),"#c9a25a",Math.cos(K)*(w+.3),Math.sin(K)*(w+.3),0,0,0,K,.55,1,1.3)}const L=A.mesh(t.plain);L.position.set(x.w/2+6.4,w+.9,E-2),x.g.add(L),s.push(V=>{L.rotation.z=-V*.9});const G=new Yt;for(const V of[-1,1])G.beam([x.w/2+4.2,0,E-2+V],[x.w/2+6.4,w+.9,E-2+V],.16,"#4a3528").beam([x.w/2+8.6,0,E-2+V],[x.w/2+6.4,w+.9,E-2+V],.16,"#4a3528");u(x,G);const O=x.g.localToWorld(new W(x.w/2+6.4,0,E-2));x.g.updateMatrixWorld(),O.copy(x.g.localToWorld(new W(x.w/2+6.4,0,E-2))),F(O.x,O.z,9),i.addProp(O.x,O.z,2.6,9)}const R=(x,_,E)=>{for(let A=0;A<160;A+=5)for(let w=0;w<6.28;w+=.5){const L=x+Math.cos(w)*A,G=_+Math.sin(w)*A;let O=!0;for(let V=0;V<6.28&&O;V+=.52)for(const K of[.35,.7,1]){const _t=L+Math.cos(V)*E*K,Pt=G+Math.sin(V)*E*K;if(i.surface(_t,Pt).road||i.inBuilding(_t,Pt,1)){O=!1;break}}if(O)return[L,G]}return[x,_]};{const[x,_]=R(-1350,1420,12),E=D(x,_,.8,17),A=13,w=new Yt;for(const ft of[-1,1]){w.add(new bn(A,.16,8,48),"#ff5fa2",0,0,ft*1.2);for(let Et=0;Et<12;Et++){const wt=Et*Math.PI/6;w.beam([0,0,ft*1.2],[Math.cos(wt)*A,Math.sin(wt)*A,ft*1.2],.07,"#ffffff")}for(let Et=0;Et<48;Et++){const wt=Et/48*6.283;w.ball(Math.cos(wt)*A,Math.sin(wt)*A,ft*1.42,.16,["#ffe066","#6ef3ff","#ff8fd0"][Et%3],!0)}}const L=w.mesh(t.plain,t.glow);L.position.y=A+2.6,E.g.add(L);const G=[];for(let ft=0;ft<12;ft++){const Et=new Yt,wt=["#ff595e","#ffca3a","#8ac926","#1982c4","#a064d6","#ff924c"][ft%6];Et.box(0,-2,0,1.8,.9,1.8,wt),Et.hip(0,-.25,0,2.2,.7,2.2,wt,.1);for(const fe of[-1,1])Et.box(fe*.8,-1.1,0,.07,1,.07,"#fff");const Ht=Et.mesh(t.plain);E.g.add(Ht),G.push(Ht)}s.push(ft=>{const Et=ft*.22;L.rotation.z=Et,G.forEach((wt,Ht)=>{const fe=Et+Ht*Math.PI/6;wt.position.set(Math.cos(fe)*A,A+2.6+Math.sin(fe)*A,0)})});const O=new Yt;for(const ft of[-1,1])O.beam([-6,0,ft*2],[0,A+2.6,ft*1.8],.3,"#3b82c4").beam([6,0,ft*2],[0,A+2.6,ft*1.8],.3,"#3b82c4");O.cyl(0,0,0,7.5,7.5,.3,"#b98d5a",24),u(E,O),i.addProp(x,_,6.5,6);const[V,K]=R(-1420,1370,9),_t=D(V,K,0,13),Pt=new Yt;for(let ft=0;ft<16;ft++){const Et=ft*Math.PI/8,wt=new ve(8,8,3.4,2,1,!0,Et,Math.PI/8),Ht=new ve(.5,8.4,4.8,2,1,!0,Et,Math.PI/8);Pt.add(wt,ft%2?"#fff6e6":"#e23b3b",0,1.7,0).add(Ht,ft%2?"#e23b3b":"#fff6e6",0,5.8,0)}Pt.cyl(0,8,0,.1,.1,2.4,"#ddd",6).box(.8,9.6,0,1.6,.8,.06,"#ffca3a"),u(_t,Pt),i.addProp(V,K,8.2,8);const[Vt,ne]=R(-1300,1340,7),Kt=D(Vt,ne,0,10),at=new ye,ut=new Yt;ut.cyl(0,.3,0,5,5,.3,"#ffe9b5",24).cyl(0,.6,0,.7,.7,4,"#ffca3a",12);for(let ft=0;ft<12;ft++)ut.add(new ve(.2,5.6,2,2,1,!0,ft*Math.PI/6,Math.PI/6),ft%2?"#ff8fc4":"#fff",0,5.4,0);for(let ft=0;ft<8;ft++){const Et=ft*Math.PI/4,wt=Math.cos(Et)*3.7,Ht=Math.sin(Et)*3.7,fe=ft%2?"#ff7ab8":"#ffffff",z=new W(-Math.sin(Et),0,Math.cos(Et));ut.cyl(wt,.6,Ht,.05,.05,4,"#ffca3a",6),ut.add(new We(.45,10,8),fe,wt,2,Ht,0,-Et,0,.7,.8,1.5),ut.ball(wt+z.x*.8,2.7,Ht+z.z*.8,.3,fe);for(const[re,Ot]of[[.4,.2],[.4,-.2],[-.4,.2],[-.4,-.2]])ut.cyl(wt+z.x*re+Math.cos(Et)*Ot,.9,Ht+z.z*re+Math.sin(Et)*Ot,.07,.07,.9,fe,5)}at.add(ut.mesh(t.plain)),Kt.g.add(at),s.push(ft=>{at.rotation.y=-ft*.5}),i.addProp(Vt,ne,5.3,6),l.fair=[x,_]}{const x=[13.5,-61.5],_=D(...x,0),E=new Yt;E.box(0,0,0,1.1,1,1.1,"#7a4a3a").cyl(0,1,0,.24,.18,4.6,"#1f3a30",10).box(0,5.5,0,1.5,1.7,1.5,"#1f3a30").hip(0,7.2,0,1.8,1.1,1.8,"#d9a441",.05),u(_,E),i.addProp(...x,.6,7);for(let A=0;A<4;A++){const w=new ye;w.rotation.y=A*Math.PI/2;const L=new oe(new Ol(.62,24),new tn({color:16774358}));L.position.set(0,6.35,.77),w.add(L);const G=(K,_t)=>{const Pt=new oe(new kn(_t,K).translate(0,K/2,0),new tn({color:1710618}));return Pt.position.set(0,6.35,.79),w.add(Pt),Pt},O=G(.34,.07),V=G(.5,.045);s.push(()=>{const K=new Date;V.rotation.z=-K.getMinutes()/60*6.283,O.rotation.z=-(K.getHours()%12+K.getMinutes()/60)/12*6.283}),_.g.add(w)}l.clock=[4,-56]}{const[x,_]=T(39.2217,-121.0753),E=new Yt;E.add(new ve(.5,.25,7,10),"#d9b36a",0,0,0,Math.PI/2),E.box(0,.7,1.2,11,.14,2,"#f7ecd0"),E.box(0,.1,-3.2,3.6,.1,1,"#f7ecd0").box(0,.1,-3.3,.1,1.3,1,"#c93b4a");for(const G of[-1,1])E.beam([G*.3,-.3,1.2],[G*3.4,.7,1.2],.05,"#6b4a30").add(new bn(.42,.08,6,14),"#222",G*.8,-1.1,1.3,0,Math.PI/2,0).beam([G*.3,-.3,1.2],[G*.8,-1.1,1.3],.05,"#6b4a30");const A=new ye;A.add(E.mesh(t.plain));const w=new Yt().box(0,-1.3,3.6,.2,2.6,.06,"#5b3a22").mesh(t.plain);A.add(w),n.add(A);const L=i.terrain(x,_)+34;s.push(G=>{const O=G*.28;A.position.set(x+Math.cos(O)*95,L+Math.sin(G*.7)*3,_+Math.sin(O)*95),A.rotation.set(0,-O,-.28,"YXZ"),w.rotation.z=G*30}),l.gilmore=[x,_]}{const x=h("love"),_=new Yt,E=x.d/2;d(x,_),_.box(0,0,0,x.w,4.4,x.d,"#c8b48e"),_.gable(0,4.4,0,x.w+1.4,3.2,x.d+1.4,"#5d7a5c");for(let A=-x.w/2+2;A<x.w/2;A+=3.2)g(_,A,1.2,E,1.6,1.8);m(_,x,[1.2],1.5,1.8),p(_),u(x,_),M(x,"LOVE",5,1.6,0,5.3,E+.8,{bg:"#d33d5a",fg:"#fff"});for(let A=0;A<9;A++){const[w,L]=R(-1e3+r()*260-130,120+r()*260-60,2),G=D(w,L),O=new Yt;O.cyl(0,0,0,.05,.05,1.7,"#999",6).cyl(0,.7,0,.3,.38,.28,"#e2b93b",12).cyl(0,1.45,0,.34,.34,.14,"#e2b93b",12),u(G,O)}l.condon=[x.g.position.x,x.g.position.z]}{const[x,_]=T(39.2138,-121.055),[E,A]=R(x,_,7),w=D(E,A,.3,9),L=new Yt;L.box(-2,0,0,2.2,2.4,2.2,"#3b82c4"),L.hip(-2,3.6,0,2.8,1.4,2.8,"#ff595e",.05);for(const V of[-1,1])for(const K of[-1,1])L.box(-2+V,2.4,K,.12,1.3,.12,"#ffca3a");L.add(new ni(1,.12,4.4),"#ffca3a",1,1.25,0,0,Math.PI/2,.58);for(const V of[-1,1])L.beam([4,0,V],[4.6,3,V*.1],.08,"#8ac926");L.beam([4.6,3,0],[4.6,3,-5],.08,"#8ac926"),u(w,L);const G=D(E,A+7),O=new Yt;O.box(-1.9,0,0,.2,1.8,.2,"#6b4a30").box(1.9,0,0,.2,1.8,.2,"#6b4a30"),u(G,O),M(G,"MEMORIAL PARK",4,.9,0,1.6,.12,{}),i.addProp(E-2,A,1.6,4),l.memorial=[E,A]}{const x=D(130,300,-2.6,8),_=new Yt;for(const E of[-1,1])b(_,E*3.4,0,0,1,2.6,1);u(x,_),M(x,`WELCOME TO
GRASS VALLEY`,5.6,2.2,0,1.9,.1,{bg:"#24402c",fg:"#ffd257"})}{const x=i.ways.find(K=>K.c==="pedestrian"&&i.names[K.name]==="Mill Street"),_=x.n.map(K=>i.nodes[K]),E=new Yt;let A=0,w=0;const L=[];for(let K=0;K+1<_.length;K++){const[_t,Pt]=_[K],[Vt,ne]=_[K+1],Kt=Math.hypot(Vt-_t,ne-Pt),at=(Vt-_t)/Kt,ut=(ne-Pt)/Kt;for(let ft=0;ft<Kt;ft++)if(++A%11===0){const Et=_t+at*ft,wt=Pt+ut*ft,Ht=i.terrain(Et,wt)+6.6,fe=w++%2?5:-5;let z=null;for(let re=0;re<=14;re++){const Ot=re/14,Ft=(Ot-.5)*13.6,It=Et+ut*Ft+at*fe*(Ot-.5),B=wt-at*Ft+ut*fe*(Ot-.5),J=Ht-Math.sin(Ot*Math.PI)*1.15;z&&E.beam(z,[It,J,B],.018,"#222",!1,3),L.push([It,J-.1,B,re]),z=[It,J,B]}}}n.add(E.mesh(t.plain));const G=new Wi(new We(.1,7,6),new tn,L.length),O=new ue,V=new Nt;L.forEach((K,_t)=>{G.setMatrixAt(_t,O.makeTranslation(K[0],K[1],K[2])),G.setColorAt(_t,V.set("#ffe2a0"))}),n.add(G),t.setBulbs=K=>{L.forEach((_t,Pt)=>G.setColorAt(Pt,V.set(K?["#ff4b4b","#4bff7a","#ffd84b","#5bb0ff"][_t[3]%4]:"#ffe2a0"))),G.instanceColor.needsUpdate=!0}}{const x=D(-38.5,134.5,0),_=new Yt;_.cyl(0,0,0,.3,.3,1.4,"#6b4a30",8);for(let E=0;E<5;E++)_.add(new Mi(2.3-E*.42,2.3,12),E%2?"#1f5c37":"#267044",0,2.1+E*1.25,0);for(let E=0;E<90;E++){const A=E/90,w=E*2.4,L=2.25*(1-A)+.1;_.ball(Math.cos(w)*L,1.2+A*6.9,Math.sin(w)*L,.11,["#ff4b4b","#ffd84b","#5bb0ff","#ff8fd0"][E%4],!0)}_.add(new Bl(.6),"#ffe27a",0,8.6,0,0,0,0,1,1,1,!0),u(x,_),x.g.visible=!1,t.xmasTree=x.g}for(const x of yn){const _=a[x.id],E=l[x.id]||_&&[_.cx,_.cz];x.x=E[0],x.z=E[1];const A=c[x.id==="condon"?"love":x.id]||E,w=o(A[0],A[1],()=>!0),L=o(A[0],A[1]),G=L.d<w.d+14?L:w;x.sx=G.x,x.sz=G.z,x.sy=i.surface(G.x,G.z).h}return{group:n,update:x=>s.forEach(_=>_(x))}}const ho=new Map;function Nx(i,t){const e=i+"|"+t;if(ho.has(e))return ho.get(e);const n=new un({vertexColors:!0});return n.onBeforeCompile=s=>{s.uniforms.uT=bi.time,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float fl; varying float vL; varying vec3 vB; varying float vF; uniform float uT;`).replace("#include <begin_vertex>",`vL = float(gl_InstanceID)/${(i-1).toFixed(1)}; vB = position; vF = fl;
        vec3 transformed = position + normal*fl*vL; float cv = vL*vL*fl;
        transformed.y -= cv*.55; transformed.z -= cv*.35; transformed.x += sin(uT*7.+position.y*9.+position.z*5.)*cv*.16;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      varying float vL; varying vec3 vB; varying float vF;
      float h3(vec3 p){ p=fract(p*.3183099+vec3(.71,.113,.419)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }`).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 q = vB*${t.toFixed(1)}; vec3 id=floor(q); float r=.35+.65*h3(id);
      if (vL>.001) { if (r<vL || length(fract(q)-.5) > .78*(1.-vL/r*.85)) discard; }
      diffuseColor.rgb *= mix(vF>.02 ? .60 : .95, 1.12, vL) * (.92+.16*h3(id+3.));`)},ho.set(e,n),n}const Fx=new ue;class fo{constructor(){this.g=[]}add(t,e,n,s,r,a,o=1,l=o,c=o,h=0,f=0,u=0,d){const g=t.index?t.toNonIndexed():t.clone();g.deleteAttribute("uv"),g.applyMatrix4(new ue().compose(new W(s,r,a),new Si().setFromEuler(new rn(h,f,u)),new W(o,l,c))),fr(g,e);const v=g.attributes.position.count,m=g.attributes.position,p=g.attributes.color,M=new Nt;if(d)for(let S=0;S<v;S++)M.setRGB(p.getX(S),p.getY(S),p.getZ(S)),d(M,m.getX(S),m.getY(S),m.getZ(S)),p.setXYZ(S,M.r,M.g,M.b);return g.setAttribute("fl",new Re(new Float32Array(v).fill(n),1)),this.g.push(g),this}mesh(t,e){const n=Hn(this.g),s=new Wi(n,Nx(t,e),t);for(let r=0;r<t;r++)s.setMatrixAt(r,Fx);return s.frustumCulled=!1,s.castShadow=!1,s}}let pe,ol,di;function ff(i){pe=i?new We(1,11,8):new We(1,18,13),ol=i?new We(1,16,11):new We(1,26,18),di=i?new Mi(1,1,9,2):new Mi(1,1,16,4)}ff(!1);let Gi,pi,Cs;const Aa=()=>{Gi||(Gi=new un({vertexColors:!0})),pi||(pi=new tn({vertexColors:!0})),Cs||(Cs=new tf({vertexColors:!0,shininess:90,specular:7829367}))},pa={bean:{name:"Bean",fur:"#fffdf6",belly:"#fff4e2",ear:"point",mane:"#e8293b",len:.135,muzzle:1,scarf:"#ff5fa2",kart:["#e23b3b","#fff1d0","#ffc93c"],eye:"#2a1610",underbite:!0},tiger:{name:"Tiger",fur:"#ee8a34",belly:"#ffe9cf",ear:"cat",len:.06,muzzle:.62,stripes:"#a84e14",scarf:"#3b82c4",kart:["#2d7dd2","#f5f5f5","#ff9f1c"],eye:"#3f7d2c",whisk:!0,speed:1},pinky:{name:"Pink Horse",fur:"#ff9ecb",belly:"#ffd3e6",ear:"point",mane:"#a64dff",len:.045,muzzle:1.75,scarf:"#ffe066",kart:["#a64dff","#ffd3f0","#6ef3ff"],eye:"#3a1a4a",speed:1.015},major:{name:"Major the Bear",fur:"#7a5033",belly:"#b98a5e",ear:"round",len:.11,muzzle:1.05,scarf:"#7bc950",kart:["#3f7d4e","#e9dcc0","#d9a441"],eye:"#1d120c",big:1.12,speed:.985},nugget:{name:"Nugget",fur:"#b06a35",belly:"#fbe6c8",ear:"tuft",len:.07,muzzle:.7,scarf:"#ffd23f",kart:["#f2b705","#4a3728","#ffffff"],eye:"#1d120c",big:.88,bush:!0,speed:1},griff:{name:"Griff",fur:"#8d8f98",belly:"#e9e6df",ear:"flop",len:.15,muzzle:1.1,scarf:"#e4572e",kart:["#20262e","#61e8a0","#ff5f8f"],eye:"#1d120c",speed:.99}};function ui(i,t=!1,e=24){Aa();const n=pa[i],s=new ye,r=new ye;s.add(r);const a=t?e:10,o=t?58:46,[l,c,h]=n.kart,f=new Yt;f.box(0,.2,0,.95,.14,2.15,"#33353b"),f.add(new We(1,20,12),l,0,.42,.98,0,0,0,.46,.24,.62),f.add(new ve(.24,.24,1.35,14),l,.56,.4,-.05,Math.PI/2,0,0,1,1,.85),f.add(new ve(.24,.24,1.35,14),l,-.56,.4,-.05,Math.PI/2,0,0,1,1,.85);for(const w of[-1,1])f.ball(w*.56,.4,.62,.235,l,!1,.86),f.ball(w*.56,.4,-.72,.235,l,!1,.86),f.box(w*.56,.6,-.05,.12,.03,1.2,c);f.box(0,.62,1,.16,.05,.85,c),f.box(0,.3,-.95,.9,.3,.42,l),f.box(0,.5,-.62,.74,.74,.16,"#2b2b31"),f.box(0,1.2,-.62,.62,.12,.17,h);for(const w of[-1,1])f.add(new ve(.085,.11,.5,10),"#c9ced6",w*.27,.72,-1.14,-1,0,0),f.add(new ve(.06,.06,.04,10),"#17181b",w*.27,.85,-1.36,-1,0,0);if(t){f.beam([-.42,.34,1.62],[.42,.34,1.62],.075,"#ffe9b5");for(const w of[-1,1])for(const L of[-1,1])f.ball(w*.47,.34+L*.075,1.62,.105,"#ffe9b5");f.box(0,.82,-1.02,.95,.045,.3,h);for(const w of[-1,1])f.box(w*.42,.55,-1.02,.05,.3,.2,h)}else f.beam([-.46,.32,1.55],[.46,.32,1.55],.06,"#c9ced6");f.box(0,.3,-1.18,.34,.1,.06,"#ff3b30",0,!0),r.add(f.mesh(Cs,pi));const u=[];for(const[w,L,G]of[[.66,.82,.29],[-.66,.82,.29],[.68,-.74,.34],[-.68,-.74,.34]]){const O=new Yt,V=Math.sign(w);O.add(new ve(G,G,.3,18),"#202024",0,0,0,0,0,Math.PI/2),O.add(new ve(G*.62,G*.62,.32,14),h,0,0,0,0,0,Math.PI/2),O.add(pe,c,V*.16,-.03,0,0,0,0,.02,G*.24,G*.28);for(const Pt of[-.6,0,.6])O.add(pe,c,V*.16,Math.cos(Pt)*G*.38,Math.sin(Pt)*G*.42,0,0,0,.02,G*.1,G*.1);for(let Pt=0;Pt<9;Pt++){const Vt=Pt/9*6.283;O.add(new ni(.32,.05,.07),"#37373d",0,Math.cos(Vt)*G,Math.sin(Vt)*G,-Vt,0,0)}const K=new ye;K.position.set(w,G,L);const _t=O.mesh(Gi,pi);K.add(_t),s.add(K),u.push({g:K,spin:_t,r:G,front:L>0})}const d=[],g=w=>(d.push(w),w),v=new ye;{const w=new Yt;w.add(new bn(.2,.035,8,20),"#1b1b1f",0,0,0),w.box(0,-.02,0,.36,.04,.03,h),v.add(w.mesh(Gi,pi)),v.position.set(0,.86,.42),v.rotation.x=-.5,r.add(v)}const m=new ye;m.position.set(0,.42,-.28),m.scale.setScalar(n.big||1),r.add(m);const p=n.stripes?(w,L,G,O)=>{Math.sin(G*26+Math.abs(L)*7)*.5+.5>.68&&O<.22&&w.lerp(new Nt(n.stripes),.8)}:null,M=new fo;M.add(t?ol:pe,n.fur,n.len,0,.3,0,.27,.36,.25,0,0,0,p).add(pe,n.belly,n.len*1.15,0,.36,.12,.2,.25,.16);for(const w of[-1,1])M.add(pe,n.fur,n.len*.6,w*.24,.4,.2,.095,.095,.27,.35,-w*.25,0,p),M.add(pe,n.belly,n.len*.45,w*.165,.43,.52,.09,.085,.1),M.add(pe,n.fur,n.len*.6,w*.2,.06,.3,.11,.1,.27,0,w*.1,0,p);m.add(g(M.mesh(a,o)));const S=new Yt;S.add(new bn(.215,.055,8,20),n.scarf,0,.6,.02,Math.PI/2-.12),S.ball(0,.52,.27,.05,"#ffd23f"),m.add(S.mesh(Gi,pi));const b=new oe(new kn(.2,.62,1,6).translate(0,-.31,0).rotateX(1.35).toNonIndexed(),new un({color:n.scarf,side:Ze}));b.position.set(.05,.62,-.2),m.add(b);const I=new ye;I.position.set(0,.86,.05),m.add(I);const D=new fo,U=n.muzzle,F=new Yt;D.add(t?ol:pe,n.fur,n.len,0,.06,0,.33,.3,.3,0,0,0,p);for(const w of[-1,1])D.add(pe,n.belly,n.len*1.15,w*.15,-.06,.14,.16,.15,.15);if(D.add(pe,n.belly,n.len*.42,0,-.06,.24+U*.06,.135,.1,.1+U*.075),D.add(pe,n.belly,n.len*.7,0,-.17,.2,.13,.09,.12),n.len>.1)for(const w of[-1,1])D.add(pe,n.fur,n.len*.75,w*.125,.235,.2,.085,.045,.05);const T=.33+U*.135;for(const w of[-1,1]){if(n.ear==="point"||n.ear==="cat"||n.ear==="tuft"){const L=n.ear==="cat"?.24:n.ear==="tuft"?.26:.34;D.add(di,n.fur,n.len*.4,w*.22,.36,-.02,.125,L,.06,0,0,-w*.3,p),F.add(di,"#ff9aa8",w*.222,.35,.035,0,0,-w*.3,.085,L*.78,.035),n.ear==="tuft"&&D.add(di,"#5b3018",.05,w*.275,.52,-.02,.03,.14,.03,0,0,-w*.3)}if(n.ear==="round"&&(D.add(pe,n.fur,n.len*.5,w*.25,.3,-.02,.11,.11,.06),F.ball(w*.25,.3,.045,.06,n.belly)),n.ear==="flop"&&D.add(pe,n.fur,n.len,w*.33,.02,0,.07,.2,.12,0,0,w*.2),F.add(pe,"#ffffff",w*.13,.07,.31,0,w*.2,0,.085,.095,.055),F.add(pe,n.eye,w*.131,.068,.338,0,w*.2,0,.068,.08,.048),F.add(pe,"#050505",w*.132,.066,.358,0,w*.2,0,.042,.054,.036),F.ball(w*.115,.105,.392,.021,"#ffffff",!0),F.ball(w*.152,.045,.39,.01,"#ffffff",!0),n.whisk)for(const L of[-.12,.04])F.beam([w*.08,-.06,T-.05],[w*.36,-.05+L,T-.1],.005,"#fff",!1,3)}if(i==="pinky"){for(const w of[-1,1])F.ball(w*.06,-.05,T+.01,.022,"#c2477f");F.add(di,"#ffe27a",0,.5,.12,.35,0,0,.05,.34,.05)}else F.add(pe,"#1c1416",0,-.015,T-.015,0,0,0,.062,.046,.042),F.ball(.02,.008,T+.018,.011,"#ffffff",!0);if(F.add(new bn(.055,.011,6,12,Math.PI),"#3a1c1c",.052,-.085,T-.05,0,0,Math.PI),F.add(new bn(.055,.011,6,12,Math.PI),"#3a1c1c",-.052,-.085,T-.05,0,0,Math.PI),n.underbite)for(const w of[-1,1])F.add(di,"#ffffff",w*.045,-.105,T-.025,0,0,0,.013,.045,.013);if(n.mane)for(let w=0;w<6;w++){const L=.75-w*.42;D.add(pe,n.mane,n.ear==="point"&&t?.15:.13,0,.06+Math.cos(L)*.3,Math.sin(L)*.29,.045,.07,.075)}const R=g(D.mesh(a,o));I.add(R,F.mesh(Cs,pi));const x=new ye;x.add(new Yt().add(pe,"#ff6f8f",0,-.045,.02,.35,0,0,.042,.07,.016).mesh(Gi)),x.position.set(.02,-.11,T-.04),I.add(x);const _=new ye;_.position.set(0,.2,-.22);{const w=new fo;if(n.bush)w.add(pe,n.fur,.15,0,.5,-.2,.15,.48,.16,.1).add(pe,n.fur,.15,0,.98,-.05,.14,.14,.16);else if(n.ear==="cat")for(let L=0;L<7;L++)w.add(pe,L%2?n.stripes:n.fur,.045,0,L*.12,-.12-Math.sin(L*.5)*.12,.055,.09,.055);else w.add(pe,i==="pinky"?n.mane:n.fur,n.len*1.25,0,.2,-.1,.07,.24,.075,-.45);_.add(g(w.mesh(a,o)))}m.add(_);const E=new oe(Hn([new We(.4,10,8).translate(0,1.34,-.2),new zl(.28,.4,4,8).translate(0,.75,-.28)]),new tn({colorWrite:!1,depthWrite:!1}));E.castShadow=!0,r.add(E);const A=new oe(ui.bg||(ui.bg=new kn(3.1,4.3).rotateX(-Math.PI/2)),ui.bm||(ui.bm=new tn({color:0,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-5,alphaMap:yi(ti(64,64,w=>{const L=w.createRadialGradient(32,32,6,32,32,32);L.addColorStop(0,"#fff"),L.addColorStop(1,"#000"),w.fillStyle=L,w.fillRect(0,0,64,64)}),!1)})));return A.position.y=.07,s.add(A),{blob:A,root:s,body:r,wheels:u,steer:v,head:I,tail:_,tongue:x,scarf:b,an:m,furs:d,layers:a,id:i,name:n.name,phase:Math.random()*9}}function uf(i,t,e,n){var o;const s=e+i.phase;for(const l of i.wheels)l.spin.rotation.x+=t.speed*n/l.r,l.front&&(l.g.rotation.y=t.steer*.45),l.g.position.y=l.r-(t.air?.12:0);i.steer.rotation.z=-t.steer*1.4,i.body.rotation.z+=((t.lean||0)-i.body.rotation.z)*Math.min(1,n*9),i.body.position.y=Math.sin(s*31)*.008+Math.min(1,Math.abs(t.speed)/20)*Math.sin(s*23)*.012,i.body.rotation.x+=((t.boost?-.09:0)-i.body.rotation.x)*Math.min(1,n*7),i.head.rotation.y+=(t.steer*.5-i.head.rotation.y)*Math.min(1,n*8),i.head.rotation.z=-t.steer*.12+Math.sin(s*2.1)*.03,i.head.rotation.x=t.bark>0?-.45*Math.sin(Math.min(1,t.bark)*3.14):Math.sin(s*3)*.03+(t.air?.15:0),i.head.scale.setScalar(1+(t.bark>0?.14*t.bark:0)),i.tail.rotation.z=Math.sin(s*(t.boost?26:13))*(i.id==="nugget"?.12:.5),i.tongue.rotation.x=-.5*Math.min(1,Math.abs(t.speed)/25)+Math.sin(s*17)*.2,i.tongue.rotation.z=Math.sin(s*11)*.4;const r=i.scarf.geometry.attributes.position,a=.04+Math.min(1,Math.abs(t.speed)/25)*.06;(o=i.scarf.userData).b||(o.b=r.array.slice());for(let l=0;l<r.count;l++){const c=i.scarf.userData.b[l*3+2];r.setY(l,i.scarf.userData.b[l*3+1]+Math.sin(c*11+s*19)*a*-c*2+-c*(.1+a*3))}r.needsUpdate=!0}function zx(){Aa();const i=new Yt,t="#9a5a2c";return i.add(pe,t,0,.26,0,.5,0,0,.13,.22,.15),i.ball(0,.5,.13,.12,t),i.ball(0,.28,.1,.1,"#f6dfbf"),i.ball(.05,.53,.23,.02,"#111").ball(-.05,.53,.23,.02,"#111").ball(0,.49,.25,.015,"#111"),i.add(di,t,.06,.62,.1,0,0,0,.03,.1,.03).add(di,t,-.06,.62,.1,0,0,0,.03,.1,.03),i.add(pe,"#b9743d",0,.45,-.24,-.2,0,0,.1,.32,.12).add(pe,"#b9743d",0,.74,-.24,.5,0,0,.1,.12,.16),i.ball(0,.33,.24,.055,"#7d5526"),i.mesh(Gi)}function Ra(i=!0,t=1,e=14){Aa();const n=new Yt,s=i?"#ffc21a":"#fff3d6";n.beam([-.42*t,0,0],[.42*t,0,0],.13*t,s,!1,Math.min(10,e));for(const r of[-1,1])for(const a of[-1,1])n.add(new We(.17*t,e,Math.round(e*.7)),s,r*.47*t,a*.12*t,0);return n.mesh(Cs)}function Ox(i,t=0){Aa();const e=new Yt,n=t===1,s=t===2;if(e.box(0,.38,0,1.85,.62,4.4,i),e.box(0,.32,2.2,1.8,.28,.2,"#c9ccd1").box(0,.32,-2.2,1.8,.28,.2,"#c9ccd1"),n){e.box(0,1,.35,1.7,.68,1.6,"#24313c"),e.box(0,1.66,.35,1.6,.07,1.5,i);for(const r of[-1,1])e.box(r*.87,1,-1.35,.1,.3,1.7,i);e.box(0,1,-2.15,1.8,.3,.1,i)}else{const r=s?3.5:2.3,a=s?-.3:-.25;e.add(new ve(.8,1,1,4).rotateY(Math.PI/4),"#24313c",0,s?1.45:1.3,a,0,0,0,1.22,s?.95:.66,r*.72),e.box(0,s?1.9:1.6,a,1.36,.07,r*.74,i)}for(const r of[-.86,.86])for(const a of[-1.4,1.4])e.add(new ve(.36,.36,.26,14),"#1b1b1e",r,.36,a,0,0,Math.PI/2),e.add(new ve(.19,.19,.28,10),"#b9bec6",r,.36,a,0,0,Math.PI/2);for(const r of[-1,1])e.box(r*.65,.66,2.21,.36,.16,.06,"#fff7d8",0,!0),e.box(r*.68,.7,-2.21,.3,.14,.06,"#ff3024",0,!0);return e.mesh(Cs,pi)}const ll=33,cl=47,In=(i,t,e)=>Math.max(t,Math.min(e,i));class Bx{constructor(t){this.t=t,this.r=1.05,this.out={},this.reset(0,0,0),this.meter=50}reset(t,e,n,s){const r=this.t.surface(t,e,s??1e9);Object.assign(this,{x:t,z:e,y:r.h,a:n,vx:0,vz:0,vy:0,speed:0,lat:0,steer:0,drift:0,charge:0,boost:0,air:!1,airT:0,spin:0,shield:0,road:!0,way:-1,pitch:0,roll:0,events:[]})}hit(t=1.1){return this.shield>0||this.spin>0?!1:(this.spin=t,this.vx*=.35,this.vz*=.35,this.drift=0,this.boost=0,!0)}step(t,e){const n=this.t,s=this.events;let r=Math.sin(this.a),a=Math.cos(this.a),o=this.vx*r+this.vz*a,l=this.vx*a-this.vz*r;this.spin=Math.max(0,this.spin-t),this.shield=Math.max(0,this.shield-t),this.boost=Math.max(0,this.boost-t);const c=this.spin?0:e.gas,h=this.spin?0:e.brake,f=this.spin?0:In(e.steer,-1,1);this.steer+=(f-this.steer)*Math.min(1,t*11),this.zooming=!1,e.zoom&&this.meter>0&&!this.spin&&c>=0&&(this.zooming=!0,this.meter=Math.max(0,this.meter-27*t),this.boost=Math.max(this.boost,.12));const u=this.boost>0,d=!this.road&&!u,g=(u?cl:d?ll*.62:ll)*(this.help||1);if(!this.air){if(c>0||u){const E=u?1:c;o+=(u?40:21)*E*Math.max(-.6,1-o/(g*Math.max(.3,E)))*t,o>g&&(o-=(o-g)*1.6*t)}else o-=Math.sign(o)*Math.min(Math.abs(o),(d?11:5.5)*t);if(h>0&&(o=o>.5?o-42*h*t:Math.max(-11,o-17*h*t)),o-=In(this.slope||0,-.35,.35)*9*t,e.drift&&!this.drift&&Math.abs(f)>.25&&o>11&&(this.drift=Math.sign(f),this.charge=0,this.vy=2.6,this.air=!0,this.hop=!0,s.push("hop")),this.drift)if(!e.drift||o<7){if(this.charge>.75){const E=this.charge>1.7;this.boost=E?1.15:.6,this.meter=Math.min(100,this.meter+(E?14:7)),s.push(E?"turbo2":"turbo")}this.drift=0,this.charge=0}else{const E=this.charge;this.charge+=t*(.65+.55*Math.max(0,f*this.drift)),(E<.75&&this.charge>=.75||E<1.7&&this.charge>=1.7)&&s.push("charge")}}const v=Math.abs(o),m=Math.min(1,v/7)*(2.35-1.05*Math.min(1,v/cl))*(o<-.5?-1:1),p=this.drift?(this.drift*1.18+f*.92)*Math.min(1,v/12):this.steer*m;this.a+=p*t*(this.air&&!this.hop?.45:1);const M=this.drift?3:d?5.5:10.5;if(l*=Math.exp(-(this.air?.6:M)*t),this.lat=l,this.speed=o,this.vx=r*o+a*l,this.vz=a*o-r*l,!this.air){const E=this.drift?2.4:9.5;r=Math.sin(this.a),a=Math.cos(this.a);const A=this.vx*r+this.vz*a,w=this.vx*a-this.vz*r,L=Math.hypot(A,w),G=Math.exp(-E*t),O=w*G,V=Math.sign(A||1)*Math.sqrt(Math.max(0,L*L-O*O));this.vx=r*V+a*O,this.vz=a*V-r*O}this.x+=this.vx*t,this.z+=this.vz*t;const S=40;this.edge=!1;for(const[E,A,w,L]of[["x","vx",n.x0+S,n.x1-S],["z","vz",n.z0+S,n.z1-S]])this[E]<w&&(this[E]=w,this[A]=Math.abs(this[A])*.5,this.edge=!0),this[E]>L&&(this[E]=L,this[A]=-Math.abs(this[A])*.5,this.edge=!0);const b=n.collide(this,this.r,this.y);if(b){const E=this.vx*b.nx+this.vz*b.nz;if(E<0){const A=E<-9?.82:.965;this.vx=(this.vx-b.nx*E*1.32)*A,this.vz=(this.vz-b.nz*E*1.32)*A,E<-5&&(s.push("bump"),this.impact=Math.min(1,-E/25),E<-13&&(this.drift=0,this.charge=0))}}const I=n.surface(this.x,this.z,this.y+.5,this.out),D=this.y;if(this.road=I.road,I.way>=0&&(this.way=I.way),this.deck=I.deck,this.air)this.vy-=24*t,this.y+=this.vy*t,this.airT+=t,this.y<=I.h&&(this.y=I.h,this.air=!1,!this.hop&&this.airT>.35&&(s.push("land"),this.airT>.75&&(this.meter=Math.min(100,this.meter+12),s.push("bigair"))),this.lastAir=this.airT,this.airT=0,this.hop=!1,this.vy=0);else{const E=(I.h-D)/t;this.y+this.vy*t-12*t*t-I.h>(this.vy>3.6?.02:.3)?(this.air=!0,this.airT=0,this.y=Math.max(I.h,D+this.vy*t),this.vy>5&&s.push("jump")):(this.y=I.h,this.vy+=(In(E,-14,12)-this.vy)*Math.min(1,t*22))}r=Math.sin(this.a),a=Math.cos(this.a);const U=(E,A)=>{const w=n.surface(this.x+E,this.z+A,this.y+.5,{}).h;return Math.abs(w-this.y)>.75?this.y:w},F=U(r,a),T=U(-r,-a),R=U(a*.7,-r*.7),x=U(-a*.7,r*.7);this.slope=this.air?0:(F-T)/2;const _=Math.min(1,t*(this.air?2:12));this.pitch+=((this.air?In(-this.vy*.03,-.25,.3):-Math.atan2(In(F-T,-1.6,1.6),2))-this.pitch)*_,this.roll+=((this.air?0:Math.atan2(In(R-x,-1,1),1.4))-this.roll)*_}}function kx(i,t=24,e=ll){const n=i.length,s=i.map((r,a)=>{const o=i[(a+n-2)%n],l=i[(a+2)%n],c=Math.atan2(r.x-o.x,r.z-o.z),h=Math.atan2(l.x-r.x,l.z-r.z);let f=Math.abs(h-c);f>Math.PI&&(f=2*Math.PI-f);const u=f/(Math.hypot(l.x-r.x,l.z-r.z)||1);return Math.min(e,Math.max(9,Math.sqrt(t/Math.max(u,1e-4))))});for(let r=0;r<2;r++)for(let a=n-1;a>=0;a--){const o=(a+1)%n,l=Math.hypot(i[o].x-i[a].x,i[o].z-i[a].z);s[a]=Math.min(s[a],Math.sqrt(s[o]**2+40*l))}return s}class Hx{constructor(t,e,n,s,r,a){Object.assign(this,{t,P:e,V:n,id:s,skill:a,s:0,lap:0,lane:r,want:r,v:0,spin:0,boost:0,item:0,shield:0,x:0,z:0,y:0,a:0,steer:0,think:Math.random()*3,wob:Math.random()*9}),this.n=e.length}get prog(){return this.lap*this.n+this.s}at(t,e=0){const n=this.n,s=Math.floor(t),r=t-s,a=this.P[(s%n+n)%n],o=this.P[((s+1)%n+n)%n],l=this.P[((s+2)%n+n)%n],c=Math.hypot(o.x-a.x,o.z-a.z)||1,h=Math.atan2(o.x-a.x,o.z-a.z);let u=Math.atan2(l.x-o.x,l.z-o.z)-h;u>Math.PI&&(u-=2*Math.PI),u<-Math.PI&&(u+=2*Math.PI);const d=h+u*r;return{x:a.x+(o.x-a.x)*r+Math.cos(d)*e,z:a.z+(o.z-a.z)*r-Math.sin(d)*e,y:a.y+(o.y-a.y)*r,h:d,l:c,bend:u}}hit(t=1.3){return this.spin>0||this.shield>0?!1:(this.spin=t,!0)}step(t,e,n){this.spin=Math.max(0,this.spin-t),this.boost=Math.max(0,this.boost-t),this.shield=Math.max(0,this.shield-t),this.think-=t;const s=(this.prog-e)*4,r=In(1-s/900,.84,1.13);let a=n?this.V[Math.floor(this.s)%this.n]*this.skill*r:0;this.boost>0&&(a=Math.max(a,40)),this.spin>0&&(a=3),this.v+=In(a-this.v,-40*t,17*t);const o=this.at(this.s);this.s+=this.v*t/o.l,this.s>=this.n&&(this.s-=this.n,this.lap++),this.s<0&&(this.s+=this.n,this.lap--),this.think<=0&&(this.think=1.5+Math.random()*3,this.want=(Math.random()-.5)*5),this.lane+=In(this.want-this.lane,-2.2*t,2.2*t);const l=this.at(this.s,this.lane),c=this.t.surface(l.x,l.z,l.y+1.6,{}).h;let h=l.h-this.a;for(;h>Math.PI;)h-=2*Math.PI;for(;h<-Math.PI;)h+=2*Math.PI;this.x=l.x,this.z=l.z,this.y+=(c-this.y)*Math.min(1,t*14),Math.abs(c-this.y)>3&&(this.y=c),this.steer+=(In(h*4+l.bend*2.5,-1,1)-this.steer)*Math.min(1,t*8),this.a+=h*Math.min(1,t*9),this.speed=this.v}}const df=[{id:"mill",name:"Mill Street Dash",icon:"🏘️",laps:3,blurb:"Past the Del Oro, down to Lola’s corner and back by the Holbrooke.",pts:[[2,-30],[-23,137],[-146,290],[-232,226],[-143,-77]]},{id:"freeway",name:"Golden Center Zoomies",icon:"🛣️",laps:1,blurb:"Flat-out down the freeway, then home along Auburn Street.",pts:[[79,-71],[341,-110],[230,100],[107,260],[-125,500],[-262,684],[-393,1268],[85,1788],[263,2032],[377,1965],[81,1053],[105,224]]},{id:"mine",name:"Gold Rush Run",icon:"⛏️",laps:1,blurb:"Up the hill to Empire Mine, then plunge back down Colfax Highway.",pts:[[113,351],[81,1053],[978,1160],[1363,1211],[1315,945],[1137,831],[759,476],[737,313],[153,230]]},{id:"fair",name:"Fairgrounds Fling",icon:"🎡",laps:1,blurb:"Out past the pines, round the fairgrounds and over the Brighton bridge.",pts:[[-299,609],[-591,1035],[-800,1175],[-1269,1533],[-1330,1290],[-1150,1130],[-1103,983],[-900,640],[-523,466],[-433,516]]}];class Gx{constructor(t,e=420){this.n=e,this.i=0,this.p=new Float32Array(e*3).fill(-9999),this.c=new Float32Array(e*4),this.s=new Float32Array(e),this.d=Array.from({length:e},()=>({life:0}));const n=this.g=new Ce;n.setAttribute("position",new Re(this.p,3)),n.setAttribute("col",new Re(this.c,4)),n.setAttribute("size",new Re(this.s,1));const s=new En({transparent:!0,depthWrite:!1,uniforms:{h:{value:800}},vertexShader:"attribute vec4 col; attribute float size; varying vec4 v; uniform float h; void main(){ v=col; vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(180.,size*h/-q.z); }",fragmentShader:"varying vec4 v; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(v.rgb,v.a*smoothstep(.5,.12,d)); }"});this.m=s;const r=new Yh(n,s);r.frustumCulled=!1,t.add(r)}add(t,e,n,s,r,a,o,l,c,h,f,u=.6,d=1.5,g=0){const v=this.i=(this.i+1)%this.n;Object.assign(this.d[v],{life:l,max:l,vx:s,vy:r,vz:a,size:o,a:u,grow:d,grav:g}),this.p.set([t,e,n],v*3),this.c.set([c,h,f,u],v*4),this.s[v]=o}update(t){for(let e=0;e<this.n;e++){const n=this.d[e];if(n.life<=0)continue;if(n.life-=t,n.life<=0){this.p[e*3+1]=-9999;continue}n.vy-=n.grav*t,this.p[e*3]+=n.vx*t,this.p[e*3+1]+=n.vy*t,this.p[e*3+2]+=n.vz*t;const s=n.life/n.max;this.c[e*4+3]=n.a*s,this.s[e]=n.size*(1+(1-s)*n.grow)}for(const e of["position","col","size"])this.g.attributes[e].needsUpdate=!0}}class Vx{constructor(t,e=34){const n=yi(ti(128,128,r=>{r.fillStyle="#fff",r.beginPath(),r.ellipse(64,84,27,22,0,0,7),r.fill();for(const[a,o]of[[26,54],[49,30],[79,30],[102,54]])r.beginPath(),r.ellipse(a,o,11,15,0,0,7),r.fill()}),!1),s=new kn(2.3,3.6).rotateX(-Math.PI/2).rotateY(Math.PI);this.n=e,this.m=new Wi(s,new tn({map:n,transparent:!0,depthWrite:!1,color:16777215,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-6,fog:!1}),e),this.m.frustumCulled=!1,this.m.visible=!1,t.add(this.m),this.o=new De,this.c=new Nt;for(let r=0;r<e;r++)this.m.setColorAt(r,this.c)}show(t,e,n,s,r,a="#ff5fa2"){this.on=!0;const o=t.length,l=this.o;let c=0;for(let h=2;c<this.n&&h<60;h+=2){let f=e+h;if(n)f%=o;else if(f>=o-1)break;const u=t[f],d=t[n?(f+1)%o:f+1],g=Math.atan2(d.x-u.x,d.z-u.z),v=c%2?.65:-.65,m=u.x+Math.cos(g)*v,p=u.z-Math.sin(g)*v,M=1+.25*Math.max(0,Math.sin(s*7-c*.55)),S=r.surface(m,p,u.y+1.6,{}).h,b=Math.hypot(d.x-u.x,d.z-u.z)||1;l.position.set(m,S+.13,p),l.rotation.set(-Math.atan2(d.y-u.y,b),g,0,"YXZ"),l.scale.setScalar(M),l.updateMatrix(),this.m.setMatrixAt(c,l.matrix),this.m.setColorAt(c,this.c.set(a)),c++}this.m.count=c,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}hide(){this.on=this.m.visible=!1}}class Wx{constructor(t,e=500){this.n=e,this.i=0,this.p=new Float32Array(e*18);const n=this.g=new Ce;n.setAttribute("position",new Re(this.p,3));const s=new oe(n,new tn({color:1709336,transparent:!0,opacity:.45,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-4,side:Ze}));s.frustumCulled=!1,t.add(s),this.last={}}lift(){this.last={}}mark(t,e,n,s,r){const o=Math.cos(r)*.13,l=-Math.sin(r)*.13,c=[e+o,n,s+l],h=[e-o,n,s-l],f=this.last[t];if(this.last[t]=[c,h],!f||Math.hypot(f[0][0]-c[0],f[0][2]-c[2])>4)return;const u=this.i=(this.i+1)%this.n;this.p.set([...f[0],...f[1],...c,...f[1],...h,...c],u*18),this.g.attributes.position.needsUpdate=!0}}class Xx{constructor(t,e=1600){const n=new Float32Array(e*3);for(let r=0;r<e*3;r++)n[r]=Math.random()*60;const s=new Ce;s.setAttribute("position",new Re(n,3)),this.u={c:{value:new W},t:{value:0},h:{value:800}},this.o=new Yh(s,new En({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"uniform vec3 c; uniform float t,h; void main(){ vec3 p=position; p.y-=t*3.2; p.x+=sin(t*.8+position.z)*1.2+t*.7; p=mod(p-c,60.)-30.+c; vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(16.,h*.075/-q.z); }",fragmentShader:"void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,1.,1.,.85*smoothstep(.5,.1,d)); }"})),this.o.frustumCulled=!1,t.add(this.o)}}const _h=()=>({steer:0,gas:0,brake:0,drift:!1,zoom:!1}),Vl=[_h(),_h()],ma=new Set,ga=[new Set,new Set],Ys=[0,0],vh=[!1,!1],qx=[{},{}];let te={},js=!1,Ks=/Tesla|QtCar/i.test(navigator.userAgent);const Mh={ArrowLeft:"0l",KeyA:"0l",ArrowRight:"0r",KeyD:"0r",ArrowUp:"0u",KeyW:"0u",ArrowDown:"0d",KeyS:"0d",Space:"0drift",ShiftLeft:"0zoom",ShiftRight:"0zoom",KeyX:"0zoom"},yh={KeyA:"0l",KeyD:"0r",KeyW:"0u",KeyS:"0d",Space:"0drift",ShiftLeft:"0zoom",ArrowLeft:"1l",ArrowRight:"1r",ArrowUp:"1u",ArrowDown:"1d",Slash:"1drift",Period:"1zoom",ShiftRight:"1zoom"},Yx={KeyB:["bark",0],KeyE:["bark",0],KeyZ:["bark",0],Comma:["bark",1],KeyR:["reset",0],KeyP:["pause"],Escape:["pause"],KeyM:["mute"]},$x={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down",Enter:"ok",Space:"ok"},jx=()=>Ks;function Kx(i){js=i,pf()}const hl=[];function pf(){ma.clear(),ga.forEach(i=>i.clear()),hl.forEach(i=>i())}function Zx(i){te=i,Ks&&document.body.classList.add("touching"),addEventListener("keydown",t=>{var s,r;if(t.metaKey||t.ctrlKey||t.altKey||(/^(Arrow|Space|Slash)/.test(t.code)&&t.preventDefault(),t.repeat))return;ma.add((js?yh:Mh)[t.code]);const e=Yx[t.code];e&&((s=te[e[0]])==null||s.call(te,js?e[1]:0));const n=$x[t.code];n&&((r=te.nav)!=null&&r.call(te,n))&&t.preventDefault()}),addEventListener("keyup",t=>ma.delete((js?yh:Mh)[t.code])),addEventListener("blur",pf),addEventListener("pointerdown",t=>{var e;t.pointerType==="touch"&&!Ks&&(Ks=!0,document.body.classList.add("touching"),(e=te.touch)==null||e.call(te))},!0),addEventListener("contextmenu",t=>t.preventDefault())}function Jx(i,t){const e=i.querySelector(".stick"),n=e.firstElementChild;let s=null,r=0,a=55;const o=l=>{Ys[t]=Math.max(-1,Math.min(1,l)),n.style.setProperty("--x",Ys[t]),n.classList.toggle("l",Ys[t]<-.25),n.classList.toggle("r",Ys[t]>.25)};e.addEventListener("pointerdown",l=>{if(s!==null)return;l.preventDefault(),s=l.pointerId,e.setPointerCapture(s);const c=n.getBoundingClientRect();a=c.width*.27,r=l.clientX>c.left&&l.clientX<c.right&&l.clientY>c.top-30?c.left+c.width/2:l.clientX,o((l.clientX-r)/a)}),e.addEventListener("pointermove",l=>{l.pointerId===s&&o((l.clientX-r)/a)});for(const l of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(l,c=>{c.pointerId===s&&(s=null,o(0))});hl.push(()=>{s=null,o(0)});for(const l of i.querySelectorAll(".pads button")){const c=l.dataset.k,h=()=>{l.classList.remove("on"),ga[t].delete(c)};hl.push(h),l.addEventListener("pointerdown",f=>{var u;f.preventDefault(),l.setPointerCapture(f.pointerId),l.classList.add("on"),c==="bark"?(u=te.bark)==null||u.call(te,t):ga[t].add(c)});for(const f of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(f,h)}}function Qx(){var t,e,n;const i=[...((t=navigator.getGamepads)==null?void 0:t.call(navigator))||[]].filter(s=>s&&s.connected);for(let s=0;s<(js?2:1);s++){const r=d=>ma.has(s+d),a=ga[s];let o=(r("l")?1:0)-(r("r")?1:0)-Ys[s],l=r("u")?1:0,c=r("d")||a.has("brake")?1:0,h=r("drift")||a.has("drift"),f=r("zoom")||a.has("zoom");Ks&&!vh[s]&&!c&&(l=1);const u=i[s];if(u){const d=M=>{var S,b;return((S=u.buttons[M])==null?void 0:S.pressed)||((b=u.buttons[M])==null?void 0:b.value)>.4},g=u.axes[0]||0,v=u.axes[1]||0;u.buttons.some(M=>M.pressed)&&(vh[s]=!0),Math.abs(g)>.14&&(o-=Math.sign(g)*(Math.abs(g)-.14)/.86),d(14)&&(o+=1),d(15)&&(o-=1),l=Math.max(l,((e=u.buttons[7])==null?void 0:e.value)||0,d(0)?1:0),c=Math.max(c,((n=u.buttons[6])==null?void 0:n.value)||0,d(1)?1:0),h||(h=d(5)||d(4)),f||(f=d(2));const m=qx[s],p=(M,S,b)=>{S&&!m[M]&&b(),m[M]=S};p("y",d(3),()=>{var M;return(M=te.bark)==null?void 0:M.call(te,s)}),p("st",d(9),()=>{var M;return(M=te.pause)==null?void 0:M.call(te)}),p("bk",d(8),()=>{var M;return(M=te.reset)==null?void 0:M.call(te,s)}),p("ok",d(0),()=>{var M;return(M=te.nav)==null?void 0:M.call(te,"ok")}),p("l",d(14)||g<-.6,()=>{var M;return(M=te.nav)==null?void 0:M.call(te,"left")}),p("r",d(15)||g>.6,()=>{var M;return(M=te.nav)==null?void 0:M.call(te,"right")}),p("u",d(12)||v<-.6,()=>{var M;return(M=te.nav)==null?void 0:M.call(te,"up")}),p("d",d(13)||v>.6,()=>{var M;return(M=te.nav)==null?void 0:M.call(te,"down")})}Object.assign(Vl[s],{steer:Math.max(-1,Math.min(1,o)),gas:l,brake:c,drift:h,zoom:f})}}const _r=[{name:"Fastest",ratio:.62,shadow:0,reach:.34,near:60,fur:12},{name:"Low",ratio:.8,shadow:0,reach:.5,near:80,fur:14},{name:"Medium",ratio:1,shadow:1024,reach:.8,near:110,fur:18},{name:"High",ratio:2,shadow:2048,reach:1,near:130,fur:24}];function t_(i="",t=""){return/Tesla|QtCar/i.test(i)?/AMD|Radeon|ATI/i.test(t)?2:1:/SwiftShader|llvmpipe|Software/i.test(t)?0:/Android|iPhone|iPad|Mobile/i.test(i)||/Intel|Mali|Adreno/i.test(t)?2:3}const fl=(i,t)=>t>1&&i<3?Math.max(0,i-1):i;class mf{constructor(t,e=40){this.tier=t,this.goal=e,this.skip=1,this.before=0,this.done=!1}feed(t){return this.done||this.skip-- >0?null:this.before&&t<this.before*1.08?(this.done=!0,++this.tier):t>=this.goal||this.tier===0?(this.before=0,null):(this.before=t,this.skip=1,--this.tier)}}let qt,Bi,Xi,mi,hi,Wl=localStorage.getItem("bk-mute")==="1",gf="day",ra;const qi=()=>Wl;function Xl(i){Wl=i,localStorage.setItem("bk-mute",i?"1":"0"),Bi&&Bi.gain.setTargetAtTime(i?0:.8,qt.currentTime,.05)}function e_(i){qt&&(i?qt.suspend():qt.resume())}function ul(){if(qt){qt.resume();return}const i=window.AudioContext||window.webkitAudioContext;if(!i)return;qt=new i,Bi=qt.createGain(),Bi.gain.value=Wl?0:.8;const t=qt.createDynamicsCompressor();Bi.connect(t).connect(qt.destination),Xi=qt.createGain(),Xi.gain.value=.34,Xi.connect(Bi),mi=qt.createGain(),mi.gain.value=.7,mi.connect(Bi),ra=qt.createBuffer(1,qt.sampleRate,qt.sampleRate);const e=ra.getChannelData(0);for(let f=0;f<e.length;f++)e[f]=Math.random()*2-1;const n=qt.createBiquadFilter();n.type="lowpass",n.frequency.value=500;const s=qt.createGain();s.gain.value=0,n.connect(s).connect(mi);const r=qt.createOscillator(),a=qt.createOscillator();r.type="sawtooth",a.type="square";const o=qt.createGain();o.gain.value=.5,r.connect(n),a.connect(o).connect(n),r.start(),a.start();const l=qt.createBufferSource();l.buffer=ra,l.loop=!0;const c=qt.createBiquadFilter();c.type="bandpass",c.frequency.value=1500,c.Q.value=1.4;const h=qt.createGain();h.gain.value=0,l.connect(c).connect(h).connect(mi),l.start(),hi={a:r,b:a,f:n,g:s,ng:h,nf:c},Ge=qt.currentTime+.1,setInterval(c_,60)}function n_(i,t,e,n,s){if(!hi)return;const r=qt.currentTime,a=Math.abs(i),o=46+a*3.1+a%11*3.2;hi.a.frequency.setTargetAtTime(o,r,.05),hi.b.frequency.setTargetAtTime(o*.5,r,.05),hi.f.frequency.setTargetAtTime(260+a*24+t*340,r,.08),hi.g.gain.setTargetAtTime(n?.085+t*.05:0,r,.08),hi.nf.frequency.setTargetAtTime(e?1900:420,r,.05),hi.ng.gain.setTargetAtTime(n?e?.16:s?Math.min(.2,a*.009):Math.min(.05,a*.0012):0,r,.06)}function He(i,t,e,n="sine",s=.3,r=0,a=mi){if(!qt)return;const o=qt.currentTime+r,l=qt.createOscillator(),c=qt.createGain();l.type=n,l.frequency.setValueAtTime(i,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+e),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(s,o+.008),c.gain.exponentialRampToValueAtTime(.001,o+e),l.connect(c).connect(a),l.start(o),l.stop(o+e+.02)}function Yi(i,t,e,n=0,s="bandpass",r=mi,a){if(!qt)return;const o=a??qt.currentTime+n,l=qt.createBufferSource(),c=qt.createBiquadFilter(),h=qt.createGain();l.buffer=ra,c.type=s,c.frequency.value=t,h.gain.setValueAtTime(e,o),h.gain.exponentialRampToValueAtTime(.001,o+i),l.connect(c).connect(h).connect(r),l.start(o,Math.random()*.5),l.stop(o+i+.02)}function dl(i=!1,t=1){if(qt)for(let e=0;e<(i?3:2);e++){const n=qt.currentTime+e*.17,s=qt.createOscillator(),r=qt.createGain(),a=t*(i?.72:1)*(1-e*.06);s.type="sawtooth",s.frequency.setValueAtTime(330*a,n),s.frequency.exponentialRampToValueAtTime(760*a,n+.035),s.frequency.exponentialRampToValueAtTime(250*a,n+.13),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(i?.75:.5,n+.012),r.gain.exponentialRampToValueAtTime(.001,n+.15);for(const[o,l]of[[950*a,4],[1900*a,6]]){const c=qt.createBiquadFilter();c.type="bandpass",c.frequency.value=o,c.Q.value=l,s.connect(c).connect(r)}r.connect(mi),s.start(n),s.stop(n+.17),Yi(.07,1300,.22,e*.17)}}const ie={treat:i=>He(660*2**(i%8/12*2),990*2**(i%8/12*2),.11,"triangle",.22),gold:()=>[0,4,7,12,16].forEach((i,t)=>He(523*2**(i/12),523*2**(i/12),.3,"triangle",.22,t*.07)),item:()=>[0,7,12].forEach((i,t)=>He(440*2**(i/12),440*2**(i/12),.16,"square",.09,t*.06)),bump:i=>{He(150,50,.18,"sine",.55*i+.1),Yi(.14,700,.4*i)},hop:()=>He(240,420,.1,"sine",.16),charge:()=>He(880,1320,.12,"triangle",.16),turbo:()=>{Yi(.6,1100,.4),He(200,900,.4,"sawtooth",.1)},land:()=>{He(110,45,.2,"sine",.5),Yi(.12,500,.25)},count:i=>He(i?880:440,i?880:440,i?.55:.2,"square",.16),honk:()=>{He(392,392,.22,"square",.08),He(494,494,.22,"square",.08)},boop:()=>{He(900,1700,.1,"sine",.25),He(1500,900,.12,"sine",.2,.09)},spin:()=>He(900,160,.6,"triangle",.22),ui:()=>He(620,740,.06,"triangle",.12),bad:()=>He(260,120,.4,"square",.12),win:()=>[0,4,7,12,7,12,16,19].forEach((i,t)=>He(392*2**(i/12),392*2**(i/12),.32,"triangle",.25,t*.11))},bh=new Map;let Ge=0,fi=0;function ci(i,t,e,n=.994){const s=i+"|"+n;let r=bh.get(s);if(!r){const l=qt.sampleRate,c=Math.round(l/(440*2**((i-69)/12))),h=l*.9|0;r=qt.createBuffer(1,h,l);const f=r.getChannelData(0);for(let u=0;u<c;u++)f[u]=Math.random()*2-1;for(let u=c;u<h;u++)f[u]=(f[u-c]+f[u-c+1<u?u-c+1:u-c])*.5*n;for(let u=0;u<400;u++)f[h-1-u]*=u/400;bh.set(s,r)}const a=qt.createBufferSource(),o=qt.createGain();a.buffer=r,o.gain.value=e,a.connect(o).connect(Xi),a.start(t)}function i_(i){gf=i,fi=0}const s_=[[43,0],[43,0],[48,0],[43,0],[43,0],[40,1],[45,1],[50,0],[43,0],[43,0],[48,0],[48,0],[43,0],[50,0],[43,0],[50,0]],r_=[0,2,1,4,0,2,1,3],a_=[7,9,11,14,16,14,11,9,7,4,2,4,7,7,null,null],o_=[[7,3],[5,1],[4,2],[2,2],[0,2],[2,2],[4,2],[0,2],[2,1],[4,1],[5,1],[2,1],[4,3],[2,1],[0,2],[-1,2],[0,4]],xa=[];for(const i of[0,1])for(const[t,e]of o_){xa.push(t);for(let n=1;n<e;n++)xa.push(null)}const l_=[48,48,48,43,48,43,48,48];function c_(){if(qt.state==="running")for(Ge<qt.currentTime-.5&&(Ge=qt.currentTime+.05);Ge<qt.currentTime+.2;){if(gf==="xmas"){const i=fi%xa.length,t=xa[i],e=l_[(i>>2)%8];t!=null&&(ci(72+t,Ge,.5,.997),ci(84+t,Ge,.2,.998)),i%4===0&&ci(e-12,Ge,.7),i%2&&Yi(.05,7500,.16,0,"highpass",Xi,Ge),ci(e+[0,7,4,7][i%4],Ge,.2),Ge+=.165}else{const i=fi%2?.115:.135,t=(fi>>3)%16,e=fi%8,[n,s]=s_[t];if(ci(n+[12,s?15:16,19,24,24][r_[e]]+0,Ge,.34,.991),e===0&&ci(n-12,Ge,.8,.996),e===4&&ci(n-5,Ge,.65,.996),e%4===2&&Yi(.06,3200,.24,0,"bandpass",Xi,Ge),e%2&&Yi(.025,8e3,.07,0,"highpass",Xi,Ge),(fi>>7)%2&&e%2===0){const a=a_[((fi>>1)+t*3)%16];a!=null&&ci(n%12+72+(s&&a%12===4?a-1:a)%17,Ge,.3,.996)}Ge+=i}fi++}}let we=null;const kt=i=>(we==null?void 0:we.el[i])||document.getElementById(i),Sh="/bean-kart/",Kn=(i,t,e)=>Math.max(t,Math.min(e,i)),dn=(i,t,e)=>i+(t-i)*e,Ps=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i},pl=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`,ge={get(i,t){try{return JSON.parse(localStorage.getItem("bk-"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("bk-"+i,JSON.stringify(t))}catch{}}},ql=(()=>{var i;try{const t=document.createElement("canvas").getContext("webgl"),e=t.getExtension("WEBGL_debug_renderer_info"),n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER));return(i=t.getExtension("WEBGL_lose_context"))==null||i.loseContext(),n}catch{return""}})(),_a=t_(navigator.userAgent,ql);let Dn=ge.get("gfx","auto"),hn=_r[_a],ur=null;const vr=i=>Dn==="auto"?ge.get("tier"+i,fl(_a,i)):Dn,Sn=new xx({canvas:kt("c"),antialias:vr(1)>1,powerPreference:"high-performance"});Sn.toneMapping=Ah;Sn.shadowMap.enabled=!0;Sn.shadowMap.type=Th;Sn.setScissorTest(!0);let ml=1;const Te=new Ju;Te.fog=new Nl(16777215,200,1500);const aa=new Pd(16777215,8947814,1),$e=new Dd(16777215,3);$e.castShadow=!0;$e.shadow.mapSize.set(2048,2048);Object.assign($e.shadow.camera,{left:-75,right:75,top:75,bottom:-75,near:10,far:420});$e.shadow.bias=-6e-4;$e.shadow.normalBias=.06;Te.add(aa,$e,$e.target);const gl=Dx(Te);function xf(){const i=innerWidth,t=innerHeight,e=i>=t;ml=Math.min(devicePixelRatio||1,hn.ratio),Sn.setPixelRatio(ml),Sn.setSize(i,t,!1),$t.forEach((n,s)=>{const r=n.view=$t.length<2?{x:0,y:0,w:i,h:t}:e?{x:s*i/2,y:0,w:i/2,h:t}:{x:0,y:s*t/2,w:i,h:t/2};n.cam.aspect=r.w/r.h,n.cam.updateProjectionMatrix(),Object.assign(n.el.root.style,{left:r.x+"px",top:r.y+"px",width:r.w+"px",height:r.h+"px"}),n.el.root.style.setProperty("--u",Kn(Math.min(r.w/560,r.h/660),.6,1.4).toFixed(3))}),document.body.classList.toggle("duo",$t.length>1),document.body.classList.toggle("stacked",$t.length>1&&!e),document.body.classList.toggle("roomy",$t.length>1||Math.min(i,t)>=700)}function Ca(i){var t;hn=_r[i],$e.castShadow=hn.shadow>0,hn.shadow&&$e.shadow.mapSize.x!==hn.shadow&&($e.shadow.mapSize.set(hn.shadow,hn.shadow),(t=$e.shadow.map)==null||t.dispose(),$e.shadow.map=null),_f(),xf()}function _f(){const i=Ta[Ls];Te.fog.near=i.near*hn.reach,Te.fog.far=i.far*hn.reach}let Ni,N,bt,_e,Zs,bs,xl,va,vs=[],$t=[],St,fn,_l,On,Js,vf,Ls=ge.get("theme","day"),Rt=null,zn=!1,Qi=!0,be=0;const Qs={},h_=["speedlines","hud","touch","place","lap","timer","street","map","mph","meter","item","goal","big","toast","wrong","act"];class tr{constructor(t,e){this.i=t,this.id=e,this.name=pa[e].name,this.r={},this.S={bark:0,barkCd:0,shake:0,camA:0,camY:0,camD:6,toastT:0},this.kart=new Bx(St),this.input=Vl[t],this.cam=new Mn(62,1,.5,4200),this.m=ui(e,!0,_r[vr(1)].fur),this.trail=new Vx(Te),this.skids=new Wx(Te),this.shield=new oe(new We(1.75,24,16),new tn({color:16767051,transparent:!0,opacity:.2,depthWrite:!1})),Te.add(this.m.root,this.shield);const n=kt("viewT").content.firstElementChild.cloneNode(!0);kt("views").append(n),this.el={root:n};for(const s of h_)this.el[s]=n.querySelector("."+s);Jx(n,t)}get x(){return this.kart.x}get y(){return this.kart.y}get z(){return this.kart.z}}function Ne(i){we=i,Ni=i.m,N=i.kart,bt=i.S,_e=i.cam,Zs=i.trail,bs=i.skids,xl=i.shield,va=i.input}function Fe(i){for(const t of $t)Ne(t),i(t);Ne($t[0])}function Yl(i){i>1&&!vs[1]&&vs.push(new tr(1,"tiger")),$t=vs.slice(0,i),vs.forEach((e,n)=>{e.el.root.hidden=n>=i,e.m.root.visible=n<i,e.shield.visible=!1,e.trail.hide(),e.kart.help=1,e.r={}}),Ne($t[0]),Kx(i>1);const t=vr(i);ur=Dn==="auto"?new mf(t):null,ca=$s=0,Ca(t)}const $l=i=>$t.forEach(t=>{t.el.touch.hidden=!i}),f_=()=>jx()||$t.length>1&&navigator.maxTouchPoints>0,oa=()=>Rt.done??Rt.over,Je=new ye;Te.add(Je);function vl(i){Ls=i,ge.set("theme",i);const t=Ta[i],e=gl.u;e.top.value.set(t.top),e.mid.value.set(t.mid),e.low.value.set(t.low),e.sunC.value.set(t.sun),e.sun.value.set(...t.dir).normalize(),e.stars.value=t.snow,$e.color.set(t.sun),$e.intensity=t.sunI,aa.color.set(t.hemi),aa.groundColor.set(t.ground),aa.intensity=t.hemiI,Te.fog.color.set(t.fog),_f(),Sn.toneMappingExposure=t.exp,bi.snow.value=t.snow,fn.facadeMats.forEach(n=>{n.emissiveIntensity=t.win}),fn.paneMat.emissiveIntensity=t.win>.5?.85:0,fn.lampGlow.color.set(t.win>.5?16768922:16051936),fn.setBulbs(!!t.snow),fn.xmasTree.visible=!!t.snow,fn.xmasTree.userData.off=!t.snow,Js.o.visible=!!t.snow,i_(i)}async function u_(){let i=0;const t=o=>{kt("loadText").textContent=o+"…",i++,kt("bar").firstElementChild.style.width=Math.min(100,i*13)+"%"};t("Fetching the map of Grass Valley");const e=async(o,l)=>{const c=await fetch(Sh+"data/"+o);if(!c.ok)throw new Error(`${o}: ${c.status}`);return c[l]()},[n,s,r,a]=await Promise.all([e("town.json","json"),e("height.bin","arrayBuffer"),e("far.bin","arrayBuffer"),e("trees.bin","arrayBuffer")]);St=new vx(n,new Int16Array(s),new Uint16Array(a)),fn=await Px(Te,St,Sh+"data/ground.jpg",new Int16Array(r),t),t("Polishing the Del Oro"),await new Promise(o=>setTimeout(o)),_l=Ux(St,fn,Te),fn.cull(_l.group),t("Fluffing the dog"),await new Promise(o=>setTimeout(o)),ff(vr(1)<3),On=new Gx(Te),Js=new Xx(Te),vs.push(new tr(0,"bean")),Yl(1),vf=d_(),St.ramps=[],vl(Ta[Ls]?Ls:"day"),addEventListener("resize",xf),Zx({bark:E_,reset:Zl,pause:()=>{Rt&&!oa()&&(zn?Sf():uo())},mute:()=>Xl(!qi()),nav:p_,touch:()=>{Rt&&!Qi&&$l(!0)}}),kt("btnPause").onclick=uo,document.addEventListener("visibilitychange",()=>{document.hidden&&!window.__bk&&Rt&&!zn&&!oa()&&uo(),e_(document.hidden)}),addEventListener("pointerdown",()=>ul(),{once:!0}),addEventListener("keydown",()=>ul(),{once:!0}),ei(),Sn.compile(Te,_e),dr=performance.now(),requestAnimationFrame(Df),kt("load").classList.add("done"),setTimeout(()=>kt("load").remove(),600),new URLSearchParams(location.search).has("debug")&&(window.__bk={town:St,scene:Te,renderer:Sn,begin:br,setTheme:vl,setTier:Ca,LANDMARKS:yn,inputs:Vl,GPU:ql,get players(){return $t},get kart(){return N},get S(){return bt},get cam(){return _e},get mode(){return Rt},get tuner(){return ur},get tier(){return _r.indexOf(hn)},tick:(o,...l)=>{for(let c=0;c<o;c++)bl(1/60,l)},frame:()=>Sl(1/60),hold:o=>{zn=o,Fe(()=>{bt.snap=!0}),Sl(1/60),El=1,If(1)},auto:(o,l=[1,1])=>{for(let h=0;h<o*60&&!oa();h++){const f=[];Fe(u=>{const d=Rt.mapPath(),g=Rt.rivals?Rt.idx:Rt.ri;let v=0,m=1,p=0;if(d){const M=g+2+Math.floor(Math.abs(N.speed)/9),S=d[Rt.rivals?M%d.length:Math.min(d.length-1,M)],b=Ps(Math.atan2(S.x-N.x,S.z-N.z)-N.a);v=b*2.4;const I=(Math.abs(b)>.5?12:Math.abs(b)>.22?20:34)*l[u.i];m=N.speed<I?1:0,p=N.speed>I+4?1:0}f.push({steer:Kn(v,-1,1),gas:m,brake:p,drift:!1,zoom:!1})}),bl(1/60,f)}const c=[];return Fe(h=>c.push({x:N.x,z:N.z,v:N.speed,prog:Rt.prog,lap:Rt.lap,place:Rt.place,time:Rt.time,over:Rt.over,item:Rt.item,help:N.help})),c}})}function d_(){return ti(St.w/2,St.h/2,i=>{i.fillStyle="#6f8f54",i.fillRect(0,0,9999,9999),i.setTransform(.5,0,0,.5,-St.x0/2,-St.z0/2),i.lineCap=i.lineJoin="round",i.strokeStyle="#4c94a8",i.lineWidth=6;for(const t of St.creeks)i.beginPath(),t.p.forEach(e=>i.lineTo(...e)),i.stroke();i.fillStyle="#4c94a8";for(const t of St.ponds)i.beginPath(),t.p.forEach(e=>i.lineTo(...e)),i.fill();i.fillStyle="#c9b48e";for(const t of St.buildings)i.fillStyle=t.lm?"#b5563f":"#cbb995",i.beginPath(),t.p.forEach(e=>i.lineTo(...e)),i.fill();for(const t of[...St.ways].sort((e,n)=>e.w-n.w))i.strokeStyle=t.c==="motorway"?"#f3b23c":t.c==="service"?"#ddd6c4":"#fffaf0",i.lineWidth=t.w,i.beginPath(),t.n.forEach(e=>i.lineTo(...St.nodes[e])),i.stroke()})}function Us(i,{dim:t=!0,back:e=null}={}){const n=kt("menu");n.innerHTML=i,n.className="on"+(t?" dim":""),Qi=!0,n.scrollTop=0,$l(!1);for(const s of n.querySelectorAll("button"))s.addEventListener("click",()=>ie.ui());return jl(n.querySelector(".sel")||n.querySelector("button"),!0),n}function Mf(){kt("menu").className="",kt("menu").innerHTML="",Qi=!1,$l(f_())}function jl(i,t){document.querySelectorAll("#menu .focus").forEach(e=>e.classList.remove("focus")),i&&(i.focus({preventScroll:t}),t||i.classList.add("focus"))}function p_(i){if(!Qi)return!1;const t=[...kt("menu").querySelectorAll("button")],e=t.includes(document.activeElement)?document.activeElement:t[0];if(!e)return!0;if(i==="ok")return e.click(),!0;const n=e.getBoundingClientRect(),s=n.left+n.width/2,r=n.top+n.height/2;let a=null,o=1e9;for(const l of t){if(l===e)continue;const c=l.getBoundingClientRect(),h=c.left+c.width/2-s,f=c.top+c.height/2-r,[u,d]=i==="left"?[-h,f]:i==="right"?[h,f]:i==="up"?[-f,h]:[f,h];if(u<8)continue;const g=u+Math.abs(d)*2.2;g<o&&(o=g,a=l)}return jl(a||e),!0}const Ml={race:{icon:"🏁",name:"Grand Prix",text:"Race Tiger, Major the Bear and the gang on four real street courses."},duo:{icon:"🐶🐯",name:"2 Players",text:"Bean races Tiger on a split screen. One half of the touchscreen each."},pasty:{icon:"🥟",name:"Pasty Express",text:"Deliver hot Cornish pasties across town before the clock runs out."},sniff:{icon:"🐾",name:"Sniff Around",text:"Explore freely. Find 18 landmarks, 50 golden bones and a lot of squirrels."}},yl={pup:["Puppy",.84],good:["Good Dog",.95],wild:["Zoomies!",1.05]},ke={mode:"race",course:ge.get("course","mill"),diff:ge.get("diff","good")},Kl=()=>`✨ Graphics: ${Dn==="auto"?"Auto":_r[Dn].name}`;function yf(i){const t=["auto",3,2,1,0];Dn=t[(t.indexOf(Dn)+1)%t.length],ge.set("gfx",Dn),Dn==="auto"&&(ge.set("tier1",fl(_a,1)),ge.set("tier2",fl(_a,2))),i.currentTarget.textContent=Kl();const e=vr($t.length);ur=Dn==="auto"?new mf(e):null,Ca(e)}function ei(){wf();const i=ge.get("stamps",[]).length,t=Us(`<div class="logo"><span>BEAN</span><span>KART</span></div><p class="sub">One very fluffy dog. One real town: Grass Valley, California.</p><div class="gap"></div>
    <div class="row">${Object.entries(Ml).map(([n,s])=>`<button class="pick" data-m="${n}"><em>${s.icon}</em><b>${s.name}</b><small>${s.text}</small></button>`).join("")}</div>
    <div class="row"><button class="go alt" data-p>📖 Passport ${i}/${yn.length}</button><button class="go alt" data-mute>${qi()?"🔇 Sound off":"🔊 Sound on"}</button><button class="go alt" data-gfx>${Kl()}</button>${document.fullscreenEnabled?'<button class="go alt" data-full>⛶ Full screen</button>':""}<button class="go alt" data-home>🐴 Arcade</button></div>
    <p class="keys"><kbd>↑↓←→</kbd> / <kbd>WASD</kbd> drive · <kbd>Space</kbd> drift · <kbd>Shift</kbd> zoomies · <kbd>B</kbd> bark / use item · <kbd>R</kbd> reset · <kbd>P</kbd> pause</p>
    <p class="credit">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> · Elevation: Mapzen/AWS Terrain Tiles, USGS 3DEP</p>`,{dim:!1});t.classList.add("title"),t.querySelector("[data-gfx]").onclick=yf;const e=t.querySelector("[data-full]");e&&(e.onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}),t.querySelectorAll("[data-m]").forEach(n=>{n.onclick=()=>{ke.mode=n.dataset.m,bf()}}),t.querySelector("[data-p]").onclick=m_,t.querySelector("[data-home]").onclick=()=>{location.href="/arcade/"},t.querySelector("[data-mute]").onclick=n=>{Xl(!qi()),n.currentTarget.textContent=qi()?"🔇 Sound off":"🔊 Sound on"}}function bf(){const i=ke.mode==="duo",t=ke.mode==="race"||i,e=ge.get("best",{}),n=Us(`<h1>${Ml[ke.mode].icon} ${Ml[ke.mode].name}</h1>
    ${i?'<p class="sub">Bean drives on the left, Tiger on the right. Karts go by themselves: slide the paddle to steer, and use the buttons to bark, drift and zoom.</p>':""}${t?`<div class="row">${df.map(r=>`<button class="pick ${r.id===ke.course?"sel":""}" data-c="${r.id}"><em>${r.icon}</em><b>${r.name}</b><small>${r.blurb}<br>${r.laps>1?r.laps+" laps":"1 big lap"}${!i&&e[r.id]?` · Best ${pl(e[r.id])}`:""}</small></button>`).join("")}</div><div class="row">${Object.entries(yl).map(([r,a])=>`<button class="chip ${r===ke.diff?"sel":""}" data-d="${r}">${a[0]}</button>`).join("")}</div>`:`<p class="sub">${ke.mode==="pasty"?`Follow the paw prints to each customer. Every delivery buys more time. Best: $${ge.get("pasty",0)}`:"No clock, no rivals. Bark at squirrels, hit the ramps and fill your passport."}</p>`}
    <div class="row">${Object.entries(Ta).map(([r,a])=>`<button class="chip ${r===Ls?"sel":""}" data-t="${r}">${a.icon} ${a.name}</button>`).join("")}</div>
    <div class="row"><button class="go alt" data-b>← Back</button><button class="go" data-go>GO!</button></div>`,{back:ei}),s=(r,a)=>{n.querySelectorAll(r).forEach(o=>o.classList.toggle("sel",o===a))};n.querySelectorAll("[data-c]").forEach(r=>{r.onclick=()=>{ke.course=r.dataset.c,ge.set("course",ke.course),s("[data-c]",r)}}),n.querySelectorAll("[data-d]").forEach(r=>{r.onclick=()=>{ke.diff=r.dataset.d,ge.set("diff",ke.diff),s("[data-d]",r)}}),n.querySelectorAll("[data-t]").forEach(r=>{r.onclick=()=>{vl(r.dataset.t),s("[data-t]",r)}}),n.querySelector("[data-b]").onclick=ei,n.querySelector("[data-go]").onclick=()=>br(ke.mode),jl(n.querySelector("[data-go]"),!0)}function m_(){const i=ge.get("stamps",[]),t=Us(`<h1>📖 Grass Valley Passport</h1><p class="sub">${i.length} of ${yn.length} landmarks · ${ge.get("bones",[]).length} of 50 golden bones · ${ge.get("boops",0)} squirrels booped</p><div class="stamps">${yn.map(e=>`<div class="stamp ${i.includes(e.id)?"":"no"}"><em>${i.includes(e.id)?e.icon:"❔"}</em>${e.name}</div>`).join("")}</div><button class="go" data-b>Back</button>`,{back:ei});t.querySelector("[data-b]").onclick=ei}function uo(){if(!Rt||Qi)return;zn=!0;const i=Us(`<h1>Paws.</h1><div class="row"><button class="go" data-r>Resume</button><button class="go alt" data-s>Restart</button><button class="go alt" data-gfx>${Kl()}</button><button class="go alt" data-m>${qi()?"🔇 Sound off":"🔊 Sound on"}</button><button class="go alt" data-q>Quit</button></div><p class="keys"><kbd>Space</kbd> drift · <kbd>Shift</kbd> zoomies · <kbd>B</kbd> bark / use item · <kbd>R</kbd> back to the road<br>Gamepad: <kbd>A</kbd>/<kbd>RT</kbd> go · <kbd>B</kbd>/<kbd>LT</kbd> brake · <kbd>RB</kbd> drift · <kbd>X</kbd> zoomies · <kbd>Y</kbd> bark</p>`);i.querySelector("[data-gfx]").onclick=yf,i.querySelector("[data-r]").onclick=Sf,i.querySelector("[data-s]").onclick=()=>br(ke.mode),i.querySelector("[data-q]").onclick=ei,i.querySelector("[data-m]").onclick=t=>{Xl(!qi()),t.currentTarget.textContent=qi()?"🔇 Sound off":"🔊 Sound on"}}function Sf(){zn=!1,Mf(),dr=performance.now()}let Ma=0;const Jn=(i,t)=>{const e=kt(i);e.textContent!==t&&(e.textContent=t)};function Ve(i,t=2){kt("toast").textContent=i,kt("toast").classList.add("on"),bt.toastT=t}function Vi(i){const t=kt("big");t.textContent=i,t.classList.remove("bang"),t.offsetWidth,t.classList.add("bang")}function Ef(i){kt("card").hidden=!1,kt("card").innerHTML=`<em>${i.icon}</em><div><h3>${i.name}</h3><p>${i.fact}</p><q>${i.bean}</q></div>`,kt("card").style.animation="none",kt("card").offsetWidth,kt("card").style.animation="",Ma=9}function wf(){Rt=null,zn=!1,Je.clear(),Object.values(Qs).forEach(i=>{i.root.visible=!1}),St.ramps=[],kt("tr").hidden=!0,kt("card").hidden=!0,Yl(1),vs.forEach(i=>{i.el.hud.hidden=!0}),Mr.length=0,yr.length=0,N.reset(2,-8,Math.PI),N.meter=50,bt.t0=be}const Mr=[],yr=[],Tf={ball:"🎾",mud:"💩",steak:"🥩",howl:"📣"};class Rn{constructor(t){this.id=t,this.time=0,this.treats=[],this.boxes=[],this.pads=[],this.muds=[],this.balls=[],this.combo=0,this.item=null,this.go=!0}straights(t,e=9){const n=[];for(let s=6;s<t.length-6;s+=3){const r=t[s-4],a=t[s],o=t[(s+e)%t.length],l=Math.atan2(a.x-r.x,a.z-r.z),c=Math.atan2(o.x-a.x,o.z-a.z);Math.abs(Ps(c-l))<.09&&n.push(s)}return n}addTreats(t){const e=Ra(!1,.5,7),n=e.children[0];this.tm=new Wi(n.geometry,n.material,t.length),this.tm.frustumCulled=!1,Je.add(this.tm),this.treats=t.map(s=>({...s,t:0}))}addRamp(t,e,n,s=4,r=7,a=1.9){const o=St.surface(t,e).h-.1,l={x:t,z:e,a:n,w:s,len:r,h:a,y:o};St.ramps.push(l);const c=new Ce,h=s/2,f=[[-h,0,0],[h,0,0],[h,a,r],[-h,a,r],[-h,-1,r],[h,-1,r],[-h,-1,0],[h,-1,0]],u=[[0,2,1],[0,3,2],[3,4,5],[3,5,2],[0,6,4],[0,4,3],[1,5,7],[1,2,5]];c.setAttribute("position",new he(u.flat().flatMap(g=>f[g]),3)),c.setAttribute("uv",new he(u.flat().flatMap(g=>[f[g][0]/s+.5,f[g][2]/r]),2)),c.computeVertexNormals();const d=new oe(c,Rn.rampMat||(Rn.rampMat=new un({side:Ze,map:yi(ti(128,256,g=>{g.fillStyle="#d99a4e",g.fillRect(0,0,128,256),g.fillStyle="rgba(0,0,0,.18)";for(let v=0;v<256;v+=22)g.fillRect(0,v,128,3);g.fillStyle="#ff5fa2";for(const v of[20,100,180])g.beginPath(),g.moveTo(64,v),g.lineTo(112,v+46),g.lineTo(112,v+70),g.lineTo(64,v+26),g.lineTo(16,v+70),g.lineTo(16,v+46),g.fill()}),!1)})));return d.position.set(t,o,e),d.rotation.y=n,d.castShadow=d.receiveShadow=!0,Je.add(d),l}addPad(t,e,n){const s=St.surface(t,e).h,r=new oe(new kn(3.4,5).rotateX(-Math.PI/2),Rn.padMat||(Rn.padMat=new tn({transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-6,map:yi(ti(128,192,l=>{l.fillStyle="#ff2f86",l.fillRect(0,0,128,192),l.fillStyle="#ffe14d";for(const c of[10,70,130])l.beginPath(),l.moveTo(14,c),l.lineTo(64,c+32),l.lineTo(114,c),l.lineTo(114,c+20),l.lineTo(64,c+54),l.lineTo(14,c+20),l.fill()}),!0)}))),a=St.surface(t+Math.sin(n)*2,e+Math.cos(n)*2).h,o=St.surface(t-Math.sin(n)*2,e-Math.cos(n)*2).h;r.position.set(t,s+.1,e),r.rotation.set(-Math.atan2(a-o,4),n,0,"YXZ"),Je.add(r),this.pads.push({x:t,z:e,y:s,t:0})}common(t){const e=new De;if(this.tm){let n=0;const s=Math.min(420,Te.fog.far);this.treats.forEach((r,a)=>{if(r.t>0&&(r.t-=t),!(r.t>0||!$t.some(o=>Math.abs(r.x-o.x)+Math.abs(r.z-o.z)<s))){{const o=$t.find(l=>Math.hypot(r.x-l.x,r.z-l.z)<1.9&&Math.abs(r.y-l.y)<2.2);o&&(Ne(o),r.t=12,this.combo++,this.comboT=1.6,N.meter=Math.min(100,N.meter+5),ie.treat(this.combo),gi(r.x,r.y+.8,r.z,6))}e.position.set(r.x,r.y+.75+Math.sin(be*3+a)*.1,r.z),e.rotation.set(.35,be*2.4+a*.3,.5),e.updateMatrix(),this.tm.setMatrixAt(n++,e.matrix)}}),this.tm.count=n,this.tm.instanceMatrix.needsUpdate=!0}Fe(n=>{if((this.comboT=(this.comboT||0)-t)<0&&(this.combo=0),bt.padT=(bt.padT||0)-t,bt.padT<=0)for(const s of this.pads)Math.hypot(s.x-N.x,s.z-N.z)<2.6&&Math.abs(s.y-N.y)<1.5&&(bt.padT=1,N.boost=Math.max(N.boost,1.3),ie.turbo(),bt.shake=.25)}),Rn.padMat&&(Rn.padMat.map.offset.y=be*1.6%1)}}class $n extends Rn{constructor(t){super("race"),this.c=df.find(m=>m.id===t);let e=St.loop(this.c.pts);const n=e.length;let s=0,r=1e9;for(let m=-14;m<40;m++){let p=0;for(let M=-9;M<6;M++){const S=D=>e[((m+M+D)%n+n)%n],b=Math.atan2(S(1).x-S(0).x,S(1).z-S(0).z),I=Math.atan2(S(2).x-S(1).x,S(2).z-S(1).z);p+=Math.abs(Ps(I-b))}p<r&&(r=p,s=(m+n)%n)}e=[...e.slice(s),...e.slice(0,s)],this.P=e,this.n=n,this.V=kx(e);const a=yl[ke.diff][1],o=[[-8.4,1.7],[-6.9,-1.7],[-5.4,1.7],[-3.9,-1.7],[-2.4,1.7]],l=$t.length>1,c=["griff","nugget","major","pinky","tiger"].slice(0,l?4:5);l&&o.shift(),this.rivals=c.map((m,p)=>{const M=new Hx(St,e,this.V,m,o[p][1],a*(pa[m].speed||1)*(1+(p-2)*.008));M.lap=-1,M.s=n+o[p][0],M.step(0,0,!1);const S=M.at(M.s,M.lane);M.a=S.h,M.y=St.surface(S.x,S.z,S.y+1.6).h;const b=Qs[m]||(Qs[m]=ui(m));return b.root.parent||Te.add(b.root),b.root.visible=!0,M.m=b,M}),Fe(m=>{const p=this.rivals[0].at(n-10,m.i?1.7:-1.7);N.reset(p.x,p.z,p.h,p.y+1.6),this.idx=n-10,this.lap=-1,this.frac=0,this.lost=0,this.over=!1,this.item=null,this.combo=0,this.time=0,this.place=6,m.prog=this.prog}),this.go=!1,this.count=3.9,this.clock=0;const h=(m,p)=>{const M=this.rivals[0].at(m,p);return{x:M.x,z:M.z,y:St.surface(M.x,M.z,M.y+1.6).h,a:M.h}},f=Qn(t.length*77+n),u=[];for(let m=12;m<n-8;m+=21){const p=(f()-.5)*5,M=(f()-.5)*5;for(let S=0;S<5;S++)u.push(h(m+S*1.2,dn(p,M,S/4)))}this.addTreats(u);for(let m=30;m<n-14;m+=Math.max(48,Math.round(n/9)))for(const p of[-2.6,0,2.6]){const M=h(m,p),S=Fi();S.position.set(M.x,M.y+1,M.z),Je.add(S),this.boxes.push({...M,m:S,t:0})}const d=this.straights(e).filter(m=>m>16&&m<n-24);let g=-99,v=0;for(const m of d){if(m-g<34)continue;g=m;const p=h(m,(v%4<2?1:-1)*2);v++%2?this.addPad(p.x,p.z,p.a):Math.abs(e[m].y-e[(m+6)%n].y)<1.6&&this.addRamp(p.x,p.z,p.a,3.6,6,1.5)}this.gate(),this.finish=[]}gate(){const t=this.rivals[0].at(0,0),e=new ye,n=new Yt;for(const a of[-1,1])n.cyl(a*6.6,-1,0,.28,.28,8,"#e23b3b",10),n.ball(a*6.6,7.2,0,.55,"#ffc93c");for(let a=0;a<22;a++)for(let o=0;o<2;o++)n.box(-6.3+a*.6,.01,o*.6-.3,.6,.02,.6,(a+o)%2?"#111":"#fff");e.add(n.mesh(fn.plain,fn.glow));const s=cf("🐾 "+this.c.name.toUpperCase()+" 🐾",13,1.7,{bg:"#e23b3b",fg:"#fff4dc",font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900});s.position.set(0,6,.05);const r=s.clone();r.rotation.y=Math.PI,r.position.z=-.05,e.add(s,r),e.position.set(t.x,St.surface(t.x,t.z,t.y+1.6).h,t.z),e.rotation.y=t.h,Je.add(e)}get field(){return[...this.rivals,...$t.filter(t=>t!==we)]}get done(){return $t.every(t=>t.r.over)}get prog(){return this.lap*this.n+this.idx+this.frac}update(t){if(this.go)this.clock+=t;else{const r=Math.ceil(this.count);this.count-=t;const a=Math.ceil(this.count),o=this.count<=0;o?(this.go=!0,ie.count(!0),dl(!0)):a!==r&&a<4&&ie.count(!1),Fe(()=>{o?(Vi("ZOOM!"),bt.bark=1,va.gas&&this.rev>.1&&this.rev<1.1&&(N.boost=1,Ve("Perfect start!"))):a!==r&&a<4&&Vi(a),this.rev=va.gas?(this.rev||0)+t:0})}if(this.common(t),Fe(r=>{this.go&&!this.over&&(this.time+=t),this.track(t),r.prog=this.prog}),$t.length>1){const r=Math.max(...$t.map(a=>a.prog));Fe(a=>{N.help=1+Kn(((r-a.prog)*4-20)/700,0,.14)}),this.nudge(),this.clock>this.deadline&&!this.done&&Fe(()=>{this.over||this.end(!0)})}const e=$t.filter(r=>!r.r.over),n=e.length?e:$t,s=n.reduce((r,a)=>r+a.prog,0)/n.length;for(const r of this.rivals){if(r.step(t,s,this.go),r.lap>=this.c.laps&&!r.done&&(r.done=this.clock,this.done||this.finish.push({n:r.m.name,t:r.done,id:r.id})),Fe(()=>{const a=N.x-r.x,o=N.z-r.z,l=Math.hypot(a,o);if(l<2&&Math.abs(N.y-r.y)<1.6){const c=a/(l||1),h=o/(l||1);N.x=r.x+c*2,N.z=r.z+h*2,N.shield>0||N.zooming?r.hit(1)&&(ie.spin(),gi(r.x,r.y+1,r.z,14)):(N.vx+=c*4,N.vz+=h*4,r.want=r.lane-Math.sign(c*Math.cos(r.a)-h*Math.sin(r.a)||1)*2,r.v*=.94,bt.bumpT>be||(ie.bump(.4),bt.bumpT=be+.3))}}),r.item>0&&(r.item-=t)<=0&&this.go){const a=[...n].sort((l,c)=>Math.abs(l.prog-r.prog)-Math.abs(c.prog-r.prog))[0],o=a.prog-r.prog;o>0&&o<30&&Math.random()<.55*yl[ke.diff][1]?this.throwBall(r,a):o<0&&o>-14&&Math.random()<.5?this.drop(r):r.boost=1.4}r.boost>0&&Math.random()<.5&&On.add(r.x-Math.sin(r.a)*1.2,r.y+.7,r.z-Math.cos(r.a)*1.2,0,.5,0,.5,.3,1,.6,.2)}for(const r of this.boxes){if(r.t-=t,r.m.visible=r.t<=0,r.t>0)continue;r.m.rotation.y=be*1.6,r.m.position.y=r.y+1.05+Math.sin(be*2.4+r.x)*.12;const a=$t.find(o=>Math.hypot(r.x-o.x,r.z-o.z)<1.9&&Math.abs(r.y-o.y)<2);if(a)Ne(a),r.t=6,this.item||this.roll(),ie.item(),gi(r.x,r.y+1,r.z,14);else for(const o of this.rivals)!(o.item>0)&&Math.hypot(r.x-o.x,r.z-o.z)<1.7&&(r.t=6,o.item=1.5+Math.random()*4)}for(const r of this.muds){if((r.t-=t)<0){r.m.visible=!1,r.dead=!0;continue}if(r.arm>0){r.arm-=t;continue}const a=(o,l)=>{Math.hypot(o.x-r.x,o.z-r.z)<1.8&&Math.abs(o.y-r.y)<1&&(r.t=0,l()&&ie.spin())};Fe(()=>a(N,()=>{const o=N.hit();return o&&Ve("Ewww!"),o})),this.rivals.forEach(o=>a(o,()=>o.hit()))}this.muds=this.muds.filter(r=>!r.dead),this.fly(t),Fe(()=>this.board())}track(t){const e=this.P,n=this.n;for(let h=0;h<12;h++){const f=e[(this.idx+1)%n],u=e[this.idx];if(Math.hypot(N.x-f.x,N.z-f.z)<Math.hypot(N.x-u.x,N.z-u.z))this.idx++,this.idx>=n&&(this.idx=0,this.lapDone());else break}let s=-1,r=14;for(let h=3;h<40;h++){const f=e[(this.idx+h)%n],u=Math.hypot(N.x-f.x,N.z-f.z);u<r&&(r=u,s=h)}if(s>0){const h=this.idx+s;h>=n&&this.lapDone(),this.idx=h%n}for(let h=0;h<3;h++){const f=(this.idx-1+n)%n;if(Math.hypot(N.x-e[f].x,N.z-e[f].z)<Math.hypot(N.x-e[this.idx].x,N.z-e[this.idx].z))this.idx===0&&this.lap--,this.idx=f;else break}const a=e[this.idx],o=e[(this.idx+1)%n],l=Math.atan2(o.x-a.x,o.z-a.z);this.frac=Kn(((N.x-a.x)*Math.sin(l)+(N.z-a.z)*Math.cos(l))/4,-.5,.99);const c=Math.hypot(N.x-a.x,N.z-a.z);this.lost=!this.over&&(c>26||Math.abs(Ps(N.a-l))>2.2&&N.speed>4)?this.lost+t:0,kt("wrong").classList.toggle("on",this.lost>1.2),this.lost>7&&c>50&&Zl()}nudge(){const[t,e]=$t.map(f=>f.kart),n=t.x-e.x,s=t.z-e.z,r=Math.hypot(n,s);if(r>=2||Math.abs(t.y-e.y)>1.6)return;const a=r?n/r:1,o=r?s/r:0,l=(2-r)/2,c=t.shield>0||t.zooming,h=e.shield>0||e.zooming;t.x+=a*l,t.z+=o*l,e.x-=a*l,e.z-=o*l,c!==h?(c?e:t).hit(.9)&&(ie.spin(),gi(e.x,e.y+1,e.z,14)):(t.vx+=a*3,t.vz+=o*3,e.vx-=a*3,e.vz-=o*3,this.bumpT>be||(ie.bump(.4),this.bumpT=be+.3))}fly(t){const e=this.n;for(const n of this.balls){n.life-=t,n.s+=62*t/4;const s=n.to;if((s?s.prog-n.s:99)<5&&s){const a=s.x-n.x,o=s.z-n.z,l=Math.hypot(a,o)||1;n.x+=a/l*58*t,n.z+=o/l*58*t,n.y=dn(n.y,s.y+.8,.2),l<2.2&&(n.life=0,gi(s.x,s.y+1,s.z,18),s instanceof tr?(Ne(s),N.hit()&&(ie.spin(),Ve("Bonked by a tennis ball!"),bt.shake=.5,n.by&&(Ne(n.by),Ve(`Got ${s.name}!`)))):s.hit()&&(ie.boop(),n.by&&(Ne(n.by),Ve(`Got ${s.m.name}!`))))}else{const a=this.rivals[0].at((n.s%e+e)%e,0);n.x=dn(n.x,a.x,.3),n.z=dn(n.z,a.z,.3),n.y=St.surface(a.x,a.z,a.y+1.6).h+.8+Math.abs(Math.sin(be*14))*.5}n.m.position.set(n.x,n.y,n.z),n.m.rotation.x=be*20,n.life<=0&&Je.remove(n.m)}this.balls=this.balls.filter(n=>n.life>0),Ne($t[0])}board(){const t=this.n,e=this.over?this.place:1+this.rivals.filter(r=>r.done||r.prog>this.prog).length+$t.filter(r=>r!==we&&(r.r.over||r.prog>this.prog)).length;e<this.place&&this.go&&this.time>3&&!this.over&&ie.item(),this.place=e;const n=["st","nd","rd","th","th","th"][e-1];this.shown!==e&&(this.shown=e,kt("place").innerHTML=`${e}<sup>${n}</sup>`),Jn("lap",this.c.laps>1?`Lap ${Kn(this.lap+1,1,this.c.laps)}/${this.c.laps}`:`${Math.max(0,(1-Kn(this.prog/t,0,1))*t*4/1609).toFixed(1)} mi to go`);const s=this.deadline-this.clock;Jn("timer",s>0&&!this.over?`⏱ ${Math.ceil(s)}`:pl(this.time))}lapDone(){this.lap++,this.lap>0&&this.lap<this.c.laps&&(Vi(this.lap===this.c.laps-1?"FINAL LAP!":`LAP ${this.lap+1}`),ie.gold()),this.lap>=this.c.laps&&!this.over&&this.end()}roll(){const t=this.place,e=t<=1?["mud","mud","steak","ball"]:t>=5?["steak","howl","steak","ball"]:["ball","ball","mud","howl","steak"];this.item=e[Math.random()*e.length|0],kt("item").textContent=Tf[this.item],kt("item").classList.remove("on"),kt("item").offsetWidth,kt("item").classList.add("on")}use(){const t=this.item;if(!t||!this.go)return!1;if(this.item=null,kt("item").textContent="",t==="steak"&&(N.shield=6,N.boost=2,ie.turbo(),Ve("STEAK POWER!")),t==="mud"&&this.drop({x:N.x,z:N.z,a:N.a,y:N.y}),t==="ball"){const e=this.field.filter(n=>{var s;return!(n.done||(s=n.r)!=null&&s.over)&&n.prog>this.prog}).sort((n,s)=>n.prog-s.prog)[0];this.throwBall({x:N.x,y:N.y,z:N.z,prog:this.prog},e,we)}if(t==="howl"){let e=0;for(const s of this.rivals)Math.hypot(s.x-N.x,s.z-N.z)<75&&s.hit(1.6)&&e++;const n=we;for(const s of $t)s!==n&&!s.r.over&&Math.hypot(s.x-n.x,s.z-n.z)<75&&s.kart.hit(1.2)&&(e++,Ne(s),Ve("Spooked by a mega bark!"));Ne(n),Pf(75),dl(!0,.7),Ve(e?`MEGA BARK! ${e} spooked`:"MEGA BARK!"),bt.shake=.6}return!0}throwBall(t,e,n){const s=new oe($n.bg||($n.bg=new We(.34,14,10)),$n.bm||($n.bm=new un({color:13955130,emissive:5596672})));if(Je.add(s),this.balls.push({m:s,x:t.x,y:t.y+.8,z:t.z,s:t.prog+1,to:e,by:n,life:5}),e instanceof tr){const r=we;Ne(e),Ve("Incoming ball!",1.2),Ne(r)}ie.hop()}drop(t){const e=t.x-Math.sin(t.a)*2.6,n=t.z-Math.cos(t.a)*2.6,s=new Yt;for(const[o,l]of[[.12,.75],[.4,.52],[.66,.3]])s.ball(0,o,0,l,"#6b4226",!1,.42);const r=s.mesh(fn.plain),a=St.surface(e,n,t.y+1).h;r.position.set(e,a,n),Je.add(r),this.muds.push({x:e,y:a,z:n,m:r,t:40,arm:.5}),ie.boop()}end(t=!1){this.over=!0;const e=$t.length<2,n=ge.get("best",{}),s=e&&(!n[this.c.id]||this.time<n[this.c.id]);this.place=1+this.rivals.filter(o=>o.done||t&&o.prog>this.prog).length+$t.filter(o=>o!==we&&o.r.over).length,s&&(n[this.c.id]=this.time,ge.set("best",n)),t||this.finish.push({n:we.name,t:this.clock,id:we.id,me:1}),Vi(t?"TIME!":this.place===1?we.i?"GOOD KITTY!":"GOOD DOG!":"FINISH!"),this.place<=3?ie.win():ie.gold(),kt("wrong").classList.remove("on"),kt("card").hidden=!0;for(let o=0;o<90;o++)Cf();const r=this,a=this.place;if(!this.done){this.deadline=this.clock+60,Ve(`Waiting for ${$t.find(l=>!l.r.over).name}…`,60);const o=we;Ne($t.find(l=>!l.r.over)),Ve("60 seconds to finish!",3),Ne(o);return}setTimeout(()=>{if(Rt!==r)return;const o=Math.max(...$t.map(g=>g.prog)),l=Math.max(r.clock,...r.finish.map(g=>g.t)),c=[...r.rivals.map(g=>({n:g.m.name,id:g.id,prog:g.prog})),...$t.map(g=>({n:g.name,id:g.id,prog:g.prog,me:1}))].filter(g=>!r.finish.some(v=>v.id===g.id)).sort((g,v)=>v.prog-g.prog).map((g,v)=>({...g,t:l+2+v*2.4+Math.max(0,o-g.prog)*4/26})),h=[...r.finish,...c].sort((g,v)=>g.t-v.t),f=e?null:h.find(g=>g.me),u=e?`${["🥇","🥈","🥉","🦴","🦴","🦴"][a-1]} ${a===1?"Best dog in Grass Valley!":a<=3?"On the podium!":"Still a very good dog."}`:`${f.id==="bean"?"🐶":"🐯"} ${f.n} wins!`,d=Us(`<h1>${u}</h1><div class="table">${h.map((g,v)=>`<div class="${g.me?"me":""}"><span>${v+1}. ${g.n}</span><span>${pl(g.t)}</span></div>`).join("")}</div>${s?'<p class="sub">⭐ New best time!</p>':""}<div class="row"><button class="go" data-a>Race again</button><button class="go alt" data-n>Pick a course</button><button class="go alt" data-q>Title</button></div>`);d.querySelector("[data-a]").onclick=()=>br(ke.mode),d.querySelector("[data-n]").onclick=()=>{ei(),bf()},d.querySelector("[data-q]").onclick=ei},3200)}respawn(){const t=this.idx,e=this.P[t],n=this.P[(t+1)%this.n];N.reset(e.x,e.z,Math.atan2(n.x-e.x,n.z-e.z),e.y+1.6)}mapDots(t){this.field.forEach(e=>t(e.x,e.z,pa[e.id].kart[0],e instanceof tr?8:5))}mapPath(){return this.P}}for(const i of["idx","lap","frac","lost","item","over","place","shown","rev","combo","comboT","time"])Object.defineProperty($n.prototype,i,{get(){return we.r[i]},set(t){we.r[i]=t}});class Af extends Rn{constructor(t){super(t);const e=Qn(99);let n=0;for(let o=0;o<4e3&&n<46;o++){const l=St.ways[e()*St.ways.length|0];if(l.h||!/residential|tertiary|unclassified/.test(l.c))continue;const c=e()*(l.n.length-1)|0,h=St.nodes[l.n[c]],f=St.nodes[l.n[c+1]];if(Math.hypot(f[0]-h[0],f[1]-h[1])<46)continue;const d=dn(h[0],f[0],.4),g=dn(h[1],f[1],.4),v=Math.atan2(f[0]-h[0],f[1]-h[1]),m=St.terrain(f[0],f[1])>St.terrain(h[0],h[1]);if(St.ramps.some(b=>Math.hypot(b.x-d,b.z-g)<170))continue;const p=m?v+Math.PI:v,M=Math.cos(p)*-1.8,S=-Math.sin(p)*-1.8;Math.hypot(d,g)<90||St.inBuilding(d+M,g+S,3)||(this.addRamp(d+M,g+S,p,4,7,2),n++)}const s=[];for(let o=0;o<3e3&&s.length<420;o++){const l=St.ways[e()*St.ways.length|0];if(l.h||l.c==="track")continue;const c=e()*(l.n.length-1)|0,h=St.nodes[l.n[c]],f=St.nodes[l.n[c+1]],u=Math.hypot(f[0]-h[0],f[1]-h[1]);if(!(u<24))for(let d=0;d<4;d++){const g=dn(h[0],f[0],.2+d*4/u),v=dn(h[1],f[1],.2+d*4/u);s.push({x:g,z:v,y:St.surface(g,v).h})}}this.addTreats(s),this.beacon=new ye;const r=new oe(new ve(6,6,26,32,1,!0).translate(0,13,0),new En({transparent:!0,side:Ze,depthWrite:!1,uniforms:{t:bi.time},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform float t; void main(){ float b=.5+.5*sin(u.y*26.-t*6.); gl_FragColor=vec4(mix(vec3(1.,.37,.63),vec3(1.,.82,.3),u.y),(1.-u.y)*(1.-u.y)*(.35+.35*b)); }"}));this.beacon.add(r);const a=Ra(!0,2.6);a.position.y=9,this.beacon.add(a),this.bn=a,this.beacon.visible=!1,Je.add(this.beacon)}aim(t){this.target=t,this.route=null,this.beacon.visible=!0,this.beacon.position.set(t.sx,t.sy,t.sz),this.reroute()}startNode(){const t=N.road&&St.ways[N.way];return t&&St.main[t.n[0]]?t.n.reduce((e,n)=>{const s=r=>Math.hypot(St.nodes[r][0]-N.x,St.nodes[r][1]-N.z);return s(n)<s(e)?n:e}):St.nearestNode(N.x,N.z,N.y)}reroute(){const t=this.target,e=this.startNode(),n=St.nearestNode(t.sx,t.sz),s=St.route(e,n);this.rt=0,this.ri=0,this.route=s&&s.length>1?St.path(s,{smooth:2}):null}guide(t){if(!this.target){Zs.hide();return}this.bn.rotation.y=be*2,this.rt=(this.rt||0)+t;const e=this.route;if(!e){Zs.hide(),this.rt>2&&this.reroute();return}let n=1e9,s=this.ri;for(let r=Math.max(0,this.ri-6);r<Math.min(e.length,this.ri+40);r++){const a=Math.hypot(e[r].x-N.x,e[r].z-N.z);a<n&&(n=a,s=r)}this.ri=s,n>24&&this.rt>1.2&&this.reroute(),this.route&&Zs.show(this.route,this.ri,!1,be,St)}dist(){return this.target?Math.hypot(this.target.sx-N.x,this.target.sz-N.z):0}respawn(){var r;const t=St.nearestNode(N.x,N.z),e=St.nodes[t];this.target&&(N.x=e[0],N.z=e[1],N.y=St.surface(e[0],e[1]).h,N.road=!1,this.reroute());const n=(r=this.route)==null?void 0:r[3],s=St.nodes[St.adj[t][0].to];N.reset(e[0],e[1],n?Math.atan2(n.x-e[0],n.z-e[1]):Math.atan2(s[0]-e[0],s[1]-e[1]))}mapPath(){return this.route}}class Rf extends Af{constructor(){super("pasty"),this.money=0,this.n=0,this.left=40,this.next(),N.reset(-23,118,Math.PI),Ve("Hot pasties! Follow the paw prints.",3)}next(){const t=350+this.n*110,e=yn.filter(r=>r!==this.target).map(r=>({l:r,d:Math.hypot(r.sx-N.x,r.sz-N.z)})).filter(r=>r.d>120).sort((r,a)=>Math.abs(r.d-t)-Math.abs(a.d-t)),n=e[Math.random()*Math.min(4,e.length)|0];this.aim(n.l);const s=this.route?this.route.length*4:n.d*1.4;this.par=s/17+9,this.left+=this.n?this.par*Math.max(.5,1-this.n*.035):Math.max(0,this.par-12),this.took=0,this.who=["Two pasties","One giant pasty","A dozen pasties","An emergency pasty","Beef-and-turnip"][Math.random()*5|0]}update(t){if(!this.over){if(this.time+=t,this.took+=t,this.left-=t,this.common(t),this.guide(t),this.dist()<8.5&&N.y<this.target.sy+9){const e=Math.max(0,1-this.took/this.par),n=Math.round(8+this.par*.5+e*22);this.money+=n,this.n++,ie.gold(),gi(N.x,N.y+2,N.z,30),N.meter=Math.min(100,N.meter+35),Ef(this.target),Ma=5,Vi(`+$${n}`),this.next()}if(this.left<=10&&Math.ceil(this.left)!==Math.ceil(this.left+t)&&ie.count(!1),Jn("place","$"+this.money),Jn("lap",`${this.n} delivered`),Jn("timer","⏱ "+Math.max(0,this.left).toFixed(1)),kt("timer").classList.toggle("hurry",this.left<10),kt("goal").innerHTML=`${this.who} → <b>${this.target.icon} ${this.target.name}</b> · ${Math.round(this.dist()*1.094)} yd`,this.left<=0){this.over=!0;const e=ge.get("pasty",0),n=this.money>e;n&&ge.set("pasty",this.money),Vi("TIME!"),ie.bad();const s=this;setTimeout(()=>{if(Rt!==s)return;const r=Us(`<h1>🥟 Shift over!</h1><div class="table"><div><span>Pasties delivered</span><span>${s.n}</span></div><div class="me"><span>Tips</span><span>$${s.money}</span></div><div><span>Best</span><span>$${Math.max(e,s.money)}</span></div></div>${n?'<p class="sub">⭐ New record! Bean ate only three of them.</p>':""}<div class="row"><button class="go" data-a>Again!</button><button class="go alt" data-q>Title</button></div>`);r.querySelector("[data-a]").onclick=()=>br("pasty"),r.querySelector("[data-q]").onclick=ei},1800)}}}}class g_ extends Af{constructor(){super("sniff"),this.stamps=new Set(ge.get("stamps",[])),this.got=new Set(ge.get("bones",[])),this.boops=ge.get("boops",0),N.reset(3,-40,Math.PI),this.gold=[];const t=Qn(4949);for(let e=0;e<9e3&&this.gold.length<50;e++){const n=St.ways[t()*St.ways.length|0];if(n.h)continue;const s=St.nodes[n.n[t()*n.n.length|0]];!St.main[n.n[0]]||this.gold.some(r=>Math.hypot(r.x-s[0],r.z-s[1])<210)||this.gold.push({id:this.gold.length,x:s[0],z:s[1],y:St.surface(s[0],s[1]).h})}St.ramps.slice(0,12).forEach((e,n)=>{const s=this.gold[n*4+1];s&&(s.x=e.x+Math.sin(e.a)*15,s.z=e.z+Math.cos(e.a)*15,s.y=e.y+2.4)}),this.gold=this.gold.filter(e=>!this.got.has(e.id));for(const e of this.gold)e.m=Ra(!0,1.5),e.m.position.set(e.x,e.y+1.4,e.z),Je.add(e.m);this.pickTarget(),Ve("Sniff out every landmark!",3)}pickTarget(){const t=yn.filter(e=>!this.stamps.has(e.id)).sort((e,n)=>Math.hypot(e.sx-N.x,e.sz-N.z)-Math.hypot(n.sx-N.x,n.sz-N.z));t[0]?this.aim(t[0]):(this.target=null,this.beacon.visible=!1)}update(t){this.time+=t,this.common(t),this.guide(t);for(const e of yn)if(Math.hypot(e.sx-N.x,e.sz-N.z)<10){if(this.near!==e&&(this.near=e,Ef(e),!this.stamps.has(e.id))){if(this.stamps.add(e.id),ge.set("stamps",[...this.stamps]),ie.gold(),gi(N.x,N.y+2,N.z,30),Vi(this.stamps.size===yn.length?"PASSPORT FULL!":"STAMPED!"),this.stamps.size===yn.length)for(let n=0;n<90;n++)Cf();this.pickTarget()}}else this.near===e&&Math.hypot(e.sx-N.x,e.sz-N.z)>40&&(this.near=null);for(const e of this.gold){const n=Math.hypot(e.x-N.x,e.z-N.z);e.m.visible=n<380,e.m.rotation.y=be*1.8,n<2.6&&Math.abs(e.y-N.y)<3&&(e.dead=!0,Je.remove(e.m),this.got.add(e.id),ge.set("bones",[...this.got]),ie.gold(),gi(e.x,e.y+1.5,e.z,24),Ve(`Golden bone ${this.got.size}/50`),N.meter=100)}this.gold=this.gold.filter(e=>!e.dead),Jn("place",""),Jn("lap",`🐾 ${this.stamps.size}/${yn.length} landmarks`),Jn("timer",`🦴 ${this.got.size}/50  🐿️ ${this.boops}`),kt("goal").innerHTML=this.target?`Nearest: <b>${this.target.icon} ${this.target.name}</b> · ${Math.round(this.dist()*1.094)} yd`:"You’ve sniffed <b>everything</b>!"}mapDots(t){for(const e of yn)t(e.sx,e.sz,this.stamps.has(e.id)?"#7bc950":"#ff5fa2",6);for(const e of this.gold)t(e.x,e.z,"#ffc21a",3)}}Rf.prototype.mapDots=function(i){i(this.target.sx,this.target.sz,"#ff5fa2",8)};function br(i){wf(),Yl(i==="duo"?2:1),ul(),Mf(),kt("tr").hidden=!1,Fe(()=>{kt("hud").hidden=!1;for(const t of["place","lap","timer","goal","item","big","toast"])kt(t).textContent="";kt("timer").classList.remove("hurry"),kt("wrong").classList.remove("on"),N.meter=50}),Rt=i==="race"||i==="duo"?new $n(ke.course):i==="pasty"?new Rf:new g_,Fe(()=>{bt.camA=N.a,bt.camY=N.y,bt.snap=!0,bt.stuck=0,bs.lift()}),Rt.rivals||(__(),y_()),dr=performance.now()}function Zl(i){if(!Rt||Qi)return;const t=we;$t[i]&&Ne($t[i]),Rt.over||(Rt.respawn(),Rt.lost=0,bt.camA=N.a,bt.snap=!0,bs.lift()),Ne(t)}const x_=["#c0392b","#2e6fb0","#e8e4da","#4f6b4a","#d6a53a","#2f343b","#8c8f94","#6fa8a0"];function __(){for(let i=0;i<20;i++){const t=Ox(x_[i%8],i%5===1?1:i%5===3?2:0);Je.add(t),Mr.push({m:t,live:!1,hop:0,x:0,z:0,y:0})}}function v_(i){for(let t=0;t<30;t++){const e=St.ways[Math.random()*St.ways.length|0];if(!/residential|secondary$|tertiary$|motorway$/.test(e.c))continue;const n=Math.random()*(e.n.length-1)|0,s=St.nodes[e.n[n]],r=Math.hypot(s[0]-N.x,s[1]-N.z);if(!(r<110||r>430)){Object.assign(i,{live:!0,from:e.n[n],to:e.n[n+1],way:St.ways.indexOf(e),t:0,v:7+Math.random()*5,stop:0,x:s[0],z:s[1],a:null,y:e.h?e.h[n]:St.terrain(s[0],s[1])});return}}}function M_(i){for(const t of Mr){if((!t.live||Math.hypot(t.x-N.x,t.z-N.z)>480)&&(t.live=!1,v_(t),t.m.visible=t.live,!t.live))continue;const e=St.nodes[t.from],n=St.nodes[t.to],s=Math.hypot(n[0]-e[0],n[1]-e[1])||1,r=St.ways[t.way],a=(n[0]-e[0])/s,o=(n[1]-e[1])/s;t.stop-=i;const l=N.x-t.x,c=N.z-t.z,h=l*a+c*o,f=Math.hypot(l,c),u=h>0&&h<14&&Math.abs(l*o-c*a)<2.4;if(t.stop<=0&&!u&&(t.t+=t.v*(r.c==="motorway"?1.8:1)*i/s),t.t>=1){const S=St.adj[t.to].filter(I=>I.to!==t.from&&/residential|secondary|tertiary|motorway|trunk|unclass/.test(St.ways[I.way].c));if(!S.length){t.live=!1;continue}const b=S[Math.random()*S.length|0];t.from=t.to,t.to=b.to,t.way=b.way,t.t=0}const d=-Math.min(2.6,r.w*.24),g=dn(e[0],n[0],t.t)+o*d,v=dn(e[1],n[1],t.t)-a*d,m=t.a===null?1:Math.min(1,i*5);t.x+=(g-t.x)*m,t.z+=(v-t.z)*m;const p=Math.atan2(a,o);t.a=t.a===null?p:t.a+Ps(p-t.a)*Math.min(1,i*4);let M;if(r.h){const S=r.n.indexOf(t.from),b=r.n.indexOf(t.to);M=dn(r.h[S],r.h[b],Kn(t.t,0,1))+.16}else M=St.terrain(t.x,t.z)+.14;if(t.y+=(M-t.y)*Math.min(1,i*10),t.hop=Math.max(0,t.hop-i*1.6),t.m.position.set(t.x,t.y+Math.sin(t.hop*Math.PI)*2.2,t.z),t.m.rotation.set(Math.sin(t.hop*9)*.15,t.a,0),f<4.4&&Math.abs(t.y-N.y)<1.7&&t.hop<=0)for(const S of[-1.25,0,1.25]){const b=t.x+Math.sin(t.a)*S,I=t.z+Math.cos(t.a)*S,D=N.x-b,U=N.z-I,F=Math.hypot(D,U)||1,T=2;if(F<T){const R=D/F,x=U/F;N.x=b+R*T,N.z=I+x*T;const _=N.vx*R+N.vz*x;_<0&&(N.vx-=R*_*1.5,N.vz-=x*_*1.5,_<-4&&(ie.bump(Math.min(1,-_/25)),ie.honk(),bt.shake=.35,t.stop=2))}}}}function y_(){for(let i=0;i<16;i++){const t=zx();Je.add(t),yr.push({m:t,live:!1,x:0,z:0,a:0,hop:0,fear:0})}}function b_(i){for(const t of yr){const e=Math.hypot(t.x-N.x,t.z-N.z);if(!t.live||e>150){const s=N.a+(Math.random()-.5)*2.6,r=45+Math.random()*80;t.x=N.x+Math.sin(s)*r,t.z=N.z+Math.cos(s)*r,t.live=!St.inBuilding(t.x,t.z,1),t.m.visible=t.live,t.fear=0;continue}e<13&&t.fear<=0&&(t.fear=1.6,t.a=Math.atan2(t.x-N.x,t.z-N.z)+(Math.random()-.5)*1.8),t.fear-=i;const n=t.fear>0?13:0;if(n){t.x+=Math.sin(t.a)*n*i,t.z+=Math.cos(t.a)*n*i;const s={x:t.x,z:t.z};St.collide(s,.3,St.terrain(t.x,t.z))&&(t.a+=2,t.x=s.x,t.z=s.z)}else Math.random()<i*.4&&(t.a+=(Math.random()-.5)*2);t.m.position.set(t.x,St.surface(t.x,t.z,N.y+2).h+(n?Math.abs(Math.sin(be*16+t.x))*.35:0),t.z),t.m.rotation.y=t.a,t.m.scale.setScalar(1.35),e<2&&Math.abs(t.m.position.y-N.y)<2&&(t.live=!1,t.m.visible=!1,ie.boop(),S_(t.x,t.m.position.y+1,t.z),N.meter=Math.min(100,N.meter+15),Rt.boops!==void 0&&(Rt.boops++,ge.set("boops",Rt.boops)),Rt.money!==void 0&&(Rt.money+=2),Ve("Boop! Tag, you’re it!",1))}}function gi(i,t,e,n){for(let s=0;s<n;s++){const r=Math.random()*6.28,a=2+Math.random()*4;On.add(i,t,e,Math.cos(r)*a,2+Math.random()*4,Math.sin(r)*a,.35,.5+Math.random()*.3,1,.8+Math.random()*.2,.3,.95,-.6,9)}}function S_(i,t,e){for(let n=0;n<12;n++)On.add(i,t,e,(Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4,.5,.8,1,.35,.6,.95,-.5,2)}function Cf(){const i=new Nt().setHSL(Math.random(),.9,.6);On.add(N.x+(Math.random()-.5)*14,N.y+6+Math.random()*5,N.z+(Math.random()-.5)*14,(Math.random()-.5)*5,2,(Math.random()-.5)*5,.4,2.6,i.r,i.g,i.b,1,0,4)}const la=[];function Pf(i){const t=new oe(new bn(1,.035,6,48).rotateX(Math.PI/2),new tn({color:16769658,transparent:!0}));t.position.set(N.x,N.y+.9,N.z),Te.add(t),la.push({m:t,R:i,t:0})}function Fi(){const i=new ye;i.add(new oe(Fi.g||(Fi.g=new ni(1.25,1.25,1.25)),Fi.m||(Fi.m=new un({color:16748484,transparent:!0,opacity:.55,emissive:16723846,emissiveIntensity:.35}))));const t=Ra(!0,.75);return t.rotation.z=.6,i.add(t),i}function E_(i=0){!Rt||Qi||!$t[i]||(Ne($t[i]),w_(),Ne($t[0]))}function w_(){if(!Rt.over){if(Rt.item&&Rt.use()){bt.bark=1;return}if(!(bt.barkCd>0)){bt.barkCd=.55,bt.bark=1,dl(!1,we.i?1.5:1),Pf(14);for(const i of Mr)i.live&&Math.hypot(i.x-N.x,i.z-N.z)<22&&i.hop<=0&&(i.hop=1,setTimeout(ie.honk,200));for(const i of yr)i.live&&Math.hypot(i.x-N.x,i.z-N.z)<30&&(i.fear=2,i.a=Math.random()*6.28);if(Rt.rivals)for(const i of Rt.rivals)Math.hypot(i.x-N.x,i.z-N.z)<7&&(i.want=Kn(i.lane+(Math.random()<.5?-3:3),-4,4),i.v*=.8)}}}function bl(i,t){be+=i,bi.time.value=be,t&&$t.forEach((e,n)=>t[n]&&Object.assign(e.input,t[n])),Fe(()=>T_(i)),Rt&&(Rt.update(i),Ne($t[0]),Mr.length&&M_(i),yr.length&&b_(i),Fe(()=>A_())),Ma>0&&(Ma-=i)<=0&&(kt("card").hidden=!0);for(let e=la.length;e--;){const n=la[e];n.t+=i*2.2,n.m.scale.setScalar(1+n.R*n.t),n.m.material.opacity=1-n.t,n.t>=1&&(Te.remove(n.m),n.m.geometry.dispose(),la.splice(e,1))}On.update(i),_l.update(be)}function T_(i){var e;if(bt.barkCd-=i,bt.bark=Math.max(0,bt.bark-i*3.2),bt.shake=Math.max(0,bt.shake-i*1.6),(bt.toastT-=i)<0&&kt("toast").classList.remove("on"),!Rt)return;const t=Rt.over?{steer:0,gas:0,brake:Math.abs(N.speed)>1?.5:0}:Rt.go?va:{steer:0,gas:0,brake:0};Rt.go&&N.step(i,t),bt.stuck=Rt.go&&!Rt.over&&t.gas>.5&&!t.brake&&Math.abs(N.speed)<2.5&&!N.spin?(bt.stuck||0)+i:0,bt.stuck>2.2&&(bt.stuck=0,Zl(),Ve("Back on the road!",1.2));for(const n of N.events)n==="bump"?(ie.bump(N.impact),bt.shake=N.impact*.7):n==="turbo"||n==="turbo2"?ie.turbo():n==="bigair"?(Ve("BIG AIR! +Zoomies",1.2),ie.gold()):(e=ie[n])==null||e.call(ie);N.events.length=0}function A_(){const i=[Math.sin(N.a),Math.cos(N.a)],t=N.x-i[0]*.75,e=N.z-i[1]*.75,n=Math.abs(N.speed),s=Ls==="xmas";if(N.air)bs.lift();else{if(N.drift||Math.abs(N.lat)>4.5)for(const r of[-.68,.68]){const a=t+i[1]*r,o=e-i[0]*r;N.road&&bs.mark(r,a,N.y+.06,o,N.a);const l=N.charge>1.7?[1,.35,.75]:N.charge>.75?[.35,.8,1]:[.9,.88,.85];On.add(a,N.y+.2,o,(Math.random()-.5)*2,1+Math.random()*2,(Math.random()-.5)*2,N.charge>.75?.34:.7,.4,...l,N.charge>.75?.95:.4,1.4)}else bs.lift();!N.road&&n>7&&Math.random()<.7&&On.add(t,N.y+.2,e,(Math.random()-.5)*3,1.5,(Math.random()-.5)*3,.9,.7,...s?[.95,.97,1]:[.72,.6,.42],.5,2)}if(N.boost>0)for(const r of[-.27,.27])On.add(N.x-i[0]*1.45+i[1]*r,N.y+.85,N.z-i[1]*1.45-i[0]*r,-i[0]*3,.4,-i[1]*3,.55,.22,1,.5+Math.random()*.4,.25,.95,-.7)}const Eh=new rn(0,0,0,"YXZ");function Lf(i,t,e,n,s,r,a){i.root.position.set(t,e,n),Eh.set(r,s,a),i.root.quaternion.setFromEuler(Eh)}function Sl(i){if(Fe(()=>R_(i)),Rt!=null&&Rt.rivals)for(const t of Rt.rivals){const e=t.at(t.s),n=Math.atan2(t.P[(Math.floor(t.s)+1)%t.n].y-t.P[Math.floor(t.s)%t.n].y,e.l);Lf(t.m,t.x,t.y,t.z,t.a+(t.spin>0?t.spin*11:0),-n,0),uf(t.m,{speed:t.v,steer:t.steer,lean:t.steer*.08,boost:t.boost>0,bark:0},be,i)}for(const t of[...$t.map(e=>e.m),...Object.values(Qs)])t.blob.visible=!hn.shadow;Fe(()=>C_(i))}function R_(i){const t=N.spin>0?N.spin*12:0;Lf(Ni,N.x,N.y,N.z,N.a+t,N.pitch,-N.roll),uf(Ni,{speed:N.speed,steer:Rt&&!Rt.over?N.steer:Math.sin(be)*.3,lean:N.drift?N.drift*.13:N.steer*Math.min(1,N.speed/30)*.07,air:N.air&&!N.hop,boost:N.boost>0,bark:bt.bark},be,i),N.drift?Ni.body.rotation.y+=(N.drift*.3-Ni.body.rotation.y)*Math.min(1,i*9):Ni.body.rotation.y+=-Ni.body.rotation.y*Math.min(1,i*9),xl.visible=N.shield>0,xl.position.set(N.x,N.y+1,N.z)}function C_(i){if(Rt){const f=Rt.over&&Rt.id==="race",u=Kn(N.speed/cl,0,1),d=bt.snap?1:Math.min(1,i*(N.drift?3.2:5.5));bt.camA+=Ps((f?N.a+Math.PI*.85:N.a)-bt.camA)*(f?Math.min(1,i*1.8):d),bt.camY+=(N.y-bt.camY)*(bt.snap?1:Math.min(1,i*9));const g=(f?5:5.4+u*1.5)*(_e.aspect<1?1.15:1);let v=g;for(let U=2;U<=g;U+=.6)if(St.inBuilding(N.x-Math.sin(bt.camA)*U,N.z-Math.cos(bt.camA)*U,.35)){v=Math.max(2.2,U-.7);break}bt.camD=bt.snap||v<bt.camD?v:dn(bt.camD,v,Math.min(1,i*3));const m=bt.shake*.35,p=2.35+(g-bt.camD)*.35+(N.air&&!N.hop?.4:0),M=N.x-Math.sin(bt.camA)*bt.camD,S=N.z-Math.cos(bt.camA)*bt.camD;let b=St.surface(M,S,bt.camY+2.5,{}).h+1,I=0;for(let U=1;U<=bt.camD+1;U+=1)for(const F of[-1.3,0,1.3]){const T=St.surface(N.x-Math.sin(bt.camA)*U+Math.cos(bt.camA)*F,N.z-Math.cos(bt.camA)*U-Math.sin(bt.camA)*F,bt.camY+2.5,{});T.ramp&&(I=Math.max(I,T.h+1.7-bt.camY-p))}bt.lift=dn(bt.lift||0,I,bt.snap?1:Math.min(1,i*6)),b=Math.max(b,bt.camY+p+bt.lift),_e.position.set(M+(Math.random()-.5)*m,Math.max(b,bt.camY+p)+(Math.random()-.5)*m,S+(Math.random()-.5)*m),_e.lookAt(N.x+Math.sin(bt.camA)*3.5,bt.camY+1.35,N.z+Math.cos(bt.camA)*3.5);const D=60+u*12+(N.boost>0?9:0);_e.fov+=(D-_e.fov)*(bt.snap?1:Math.min(1,i*5)),bt.snap=!1,Rt.rivals&&Zs.show(Rt.P,Rt.idx,!0,be,St),kt("speedlines").style.opacity=N.boost>0?.55:0}else{const f=(be-(bt.t0||0))*.05,u=Math.PI+.5+Math.sin(f*2.2)*.5,d=innerHeight>innerWidth;_e.fov=42;const g=d?9:5.6;_e.position.set(N.x+Math.sin(u)*g,N.y+1.75,N.z+Math.cos(u)*g),_e.lookAt(N.x,N.y+(d?-.75:.75),N.z),bt.snap=!0}if(Rt||(kt("speedlines").style.opacity=0),_e.aspect<1){const f=_e.fov;_e.fov=Math.min(84,f+(1-_e.aspect)*26),_e.updateProjectionMatrix(),_e.fov=f}else _e.updateProjectionMatrix();const t=we.view,e=t.h*ml/(2*Math.tan(_e.fov*Math.PI/360));On.m.uniforms.h.value=Js.u.h.value=e,gl.mesh.position.copy(_e.position);const n=gl.u.sun.value,s=150/1024*8,r=Math.round((N.x+Math.sin(bt.camA)*30)/s)*s,a=Math.round((N.z+Math.cos(bt.camA)*30)/s)*s;$e.target.position.set(r,N.y,a),$e.position.set(r+n.x*200,N.y+n.y*200,a+n.z*200),Js.u.c.value.copy(_e.position),Js.u.t.value=be,fn.lod(_e.position.x,_e.position.z,Te.fog.far,hn.near);for(const f of $t)f.trail.m.visible=f===we&&!!f.trail.on;const o=Math.sin(bt.camA),l=Math.cos(bt.camA),c=(f,u,d,g)=>{const v=u-_e.position.x,m=d-_e.position.z,p=Math.hypot(v,m);f.root.visible=!Rt||p<Te.fog.far&&v*o+m*l>-3;for(const M of f.furs)M.count=Math.min(g,p>70?2:p>30?5:f.layers)};if(Rt!=null&&Rt.rivals)for(const f of Rt.rivals)c(f.m,f.x,f.z,10);for(const f of $t)c(f.m,f.x,f.z,f===we?99:10);const h=innerHeight-t.y-t.h;Sn.setViewport(t.x,h,t.w,t.h),Sn.setScissor(t.x,h,t.w,t.h),Sn.render(Te,_e)}let El=0;function If(i){!Rt||(El+=i)<.05||(El=0,Fe(L_))}const P_={ball:"THROW",mud:"DROP",steak:"EAT",howl:"HOWL"};function L_(){var f,u;const i=Rt.item,t=i?Tf[i]:we.i?"🐯":"🐶";bt.face!==t&&(bt.face=t,kt("act").firstElementChild.textContent=t,kt("act").lastElementChild.textContent=i?P_[i]:we.i?"ROAR":"BARK",kt("act").classList.toggle("hot",!!i));const e=kt("mph").firstElementChild,n=String(Math.round(Math.abs(N.speed)*2.05));e.textContent!==n&&(e.textContent=n),kt("meter").firstElementChild.style.transform=`scaleX(${N.meter/100})`;const s=St.ways[N.way],r=N.road&&s?St.names[s.name]:"";r&&(Jn("street",r),bt.st=1.5),bt.st=(bt.st||0)-.05,kt("street").style.opacity=bt.st>0?1:0;const a=kt("map"),o=a.getContext("2d"),l=110,c=.62;o.setTransform(1,0,0,1,0,0),o.fillStyle="#5a7746",o.fillRect(0,0,220,220),o.translate(l,l+26),o.rotate(N.a+Math.PI),o.scale(c,c),o.translate(-N.x,-N.z),o.drawImage(vf,St.x0,St.z0,St.w,St.h);const h=(f=Rt.mapPath)==null?void 0:f.call(Rt);h&&(o.strokeStyle="#ff5fa2",o.lineWidth=9,o.beginPath(),h.forEach(d=>o.lineTo(d.x,d.z)),Rt.rivals&&o.closePath(),o.stroke()),(u=Rt.mapDots)==null||u.call(Rt,(d,g,v,m)=>{const p=d-N.x,M=g-N.z,S=Math.hypot(p,M),b=148,I=S>b?b/S:1;o.fillStyle=v,o.strokeStyle="#fff",o.lineWidth=3,o.beginPath(),o.arc(N.x+p*I,N.z+M*I,m/c,0,7),o.fill(),o.stroke()}),o.setTransform(1,0,0,1,l,l+26),o.fillStyle="#e23b3b",o.strokeStyle="#fff",o.lineWidth=3,o.beginPath(),o.moveTo(0,-13),o.lineTo(9,10),o.lineTo(0,5),o.lineTo(-9,10),o.closePath(),o.fill(),o.stroke()}let dr=0,Qr=0,$s=0,ca=0;function Df(i){requestAnimationFrame(Df);const t=(i-dr)/1e3,e=Math.min(.1,t);if(dr=i,document.hidden)return;if(Qx(),!zn){Qr+=e;let s=0;for(;Qr>=1/60-1e-4&&s++<6;)bl(1/60),Qr-=1/60;s>=6&&(Qr=0)}Sl(zn?0:e),If(e);const n=$t.reduce((s,r)=>Math.abs(r.kart.speed)>Math.abs(s.kart.speed)?r:s);if(n_(n.kart.speed,n.input.gas,$t.some(s=>s.kart.drift&&!s.kart.air),!!Rt&&!zn&&!oa(),!n.kart.road),ur&&Rt&&!zn&&t<.5&&($s+=t,++ca>=60&&$s>1.5)){const s=ur.feed(ca/$s);s!==null&&(ge.set("tier"+$t.length,s),Ca(s)),ca=$s=0}er&&(mo++,i-po>1e3&&(er.textContent=`${Math.round(mo*1e3/(i-po))} fps · ${hn.name} · ${innerWidth}×${innerHeight} @${devicePixelRatio} · ${ql}`,po=i,mo=0))}let er=null,po=0,mo=0;new URLSearchParams(location.search).has("fps")&&(er=document.createElement("div"),er.id="fps",document.body.append(er));u_().catch(i=>{console.error(i),kt("loadText").textContent="Bean dropped the map. Please reload the page."});
