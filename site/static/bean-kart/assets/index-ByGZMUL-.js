(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const rc="180",Gu=0,Wc=1,Vu=2,pf=1,mf=2,li=3,zi=0,cn=1,en=2,Pi=0,Ds=1,Jo=2,Xc=3,qc=4,Wu=5,ji=100,Xu=101,qu=102,$u=103,Yu=104,Ku=200,Zu=201,ju=202,Ju=203,Qo=204,tl=205,Qu=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,ad=213,od=214,el=0,nl=1,il=2,zs=3,sl=4,rl=5,al=6,ol=7,qa=0,ld=1,cd=2,Ii=0,hd=1,fd=2,ud=3,dd=4,pd=5,md=6,gf=7,xf=300,Fs=301,Os=302,ll=303,cl=304,$a=306,za=1e3,ts=1001,hl=1002,bn=1003,gd=1004,Gr=1005,Yn=1006,ro=1007,es=1008,Jn=1009,vf=1010,_f=1011,_r=1012,ac=1013,ss=1014,Kn=1015,Lr=1016,oc=1017,lc=1018,Mr=1020,Mf=35902,yf=35899,bf=1021,Sf=1022,Bn=1023,yr=1026,br=1027,cc=1028,hc=1029,Ef=1030,fc=1031,uc=1033,ba=33776,Sa=33777,Ea=33778,wa=33779,fl=35840,ul=35841,dl=35842,pl=35843,ml=36196,gl=37492,xl=37496,vl=37808,_l=37809,Ml=37810,yl=37811,bl=37812,Sl=37813,El=37814,wl=37815,Tl=37816,Al=37817,Rl=37818,Cl=37819,Pl=37820,Il=37821,Ll=36492,Dl=36494,Ul=36495,Nl=36283,zl=36284,Fl=36285,Ol=36286,xd=3200,vd=3201,dc=0,_d=1,di="",dn="srgb",Bs="srgb-linear",Fa="linear",be="srgb",ms=7680,$c=519,Md=512,yd=513,bd=514,wf=515,Sd=516,Ed=517,wd=518,Td=519,Yc=35044,Kc="300 es",Zn=2e3,Oa=2001;class Ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ao=Math.PI/180,Bl=180/Math.PI;function Xs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function Ad(i,t){return(i%t+t)%t}function oo(i,t,e){return(1-e)*i+e*t}function Ys(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Lt{constructor(t=0,e=0){Lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=_;return}if(f!==_||l!==u||c!==d||h!==p){let g=1-o;const m=l*u+c*d+h*p+f*_,y=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const I=Math.sqrt(b),L=Math.atan2(I,m*y);g=Math.sin(g*L)/I,o=Math.sin(o*L)/I}const M=o*y;if(l=l*g+u*M,c=c*g+d*M,h=h*g+p*M,f=f*g+_*M,g===1-o){const I=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=I,c*=I,h*=I,f*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lo.copy(this).projectOnVector(t),this.sub(lo)}reflect(t){return this.sub(lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lo=new W,Zc=new Oi;class te{constructor(t,e,n,s,r,a,o,l,c){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],_=s[0],g=s[3],m=s[6],y=s[1],b=s[4],M=s[7],I=s[2],L=s[5],F=s[8];return r[0]=a*_+o*y+l*I,r[3]=a*g+o*b+l*L,r[6]=a*m+o*M+l*F,r[1]=c*_+h*y+f*I,r[4]=c*g+h*b+f*L,r[7]=c*m+h*M+f*F,r[2]=u*_+d*y+p*I,r[5]=u*g+d*b+p*L,r[8]=u*m+d*M+p*F,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(co.makeScale(t,e)),this}rotate(t){return this.premultiply(co.makeRotation(-t)),this}translate(t,e){return this.premultiply(co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const co=new te;function Tf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rd(){const i=Sr("canvas");return i.style.display="block",i}const jc={};function Er(i){i in jc||(jc[i]=!0,console.warn(i))}function Cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Jc=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pd(){const i={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bs]:{primaries:t,whitePoint:n,transfer:Fa,toXYZ:Jc,fromXYZ:Qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Jc,fromXYZ:Qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}const pe=Pd();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gs;class Id{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=Sr("canvas")),gs.width=t.width,gs.height=t.height;const s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Sr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ld=0;class pc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ho(s[a].image)):r.push(ho(s[a]))}else r=ho(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Id.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dd=0;const fo=new W;class Je extends Ws{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,n=ts,s=ts,r=Yn,a=es,o=Bn,l=Jn,c=Je.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Xs(),this.name="",this.source=new pc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fo).x}get height(){return this.source.getSize(fo).y}get depth(){return this.source.getSize(fo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case za:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case za:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=xf;Je.DEFAULT_ANISOTROPY=1;class Oe{constructor(t=0,e=0,n=0,s=1){Oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,M=(d+1)/2,I=(m+1)/2,L=(h+u)/4,F=(f+_)/4,B=(p+g)/4;return b>M&&b>I?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=L/n,r=F/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=L/s,r=B/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=F/r,s=B/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ud extends Ws{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Je(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new pc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends Ud{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Af extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nd extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bi{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),Wr.subVectors(this.max,Ks),xs.subVectors(t.a,Ks),vs.subVectors(t.b,Ks),_s.subVectors(t.c,Ks),vi.subVectors(vs,xs),_i.subVectors(_s,vs),Gi.subVectors(xs,_s);let e=[0,-vi.z,vi.y,0,-_i.z,_i.y,0,-Gi.z,Gi.y,vi.z,0,-vi.x,_i.z,0,-_i.x,Gi.z,0,-Gi.x,-vi.y,vi.x,0,-_i.y,_i.x,0,-Gi.y,Gi.x,0];return!uo(e,xs,vs,_s,Wr)||(e=[1,0,0,0,1,0,0,0,1],!uo(e,xs,vs,_s,Wr))?!1:(Xr.crossVectors(vi,_i),e=[Xr.x,Xr.y,Xr.z],uo(e,xs,vs,_s,Wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ii=[new W,new W,new W,new W,new W,new W,new W,new W],Un=new W,Vr=new Bi,xs=new W,vs=new W,_s=new W,vi=new W,_i=new W,Gi=new W,Ks=new W,Wr=new W,Xr=new W,Vi=new W;function uo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vi.fromArray(i,r);const o=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const zd=new Bi,Zs=new W,po=new W;class cs{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):zd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);const e=Zs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(po)),this.expandByPoint(Zs.copy(t.center).sub(po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const si=new W,mo=new W,qr=new W,Mi=new W,go=new W,$r=new W,xo=new W;class Rf{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mo.copy(t).add(e).multiplyScalar(.5),qr.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(mo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(qr),o=Mi.dot(this.direction),l=-Mi.dot(qr),c=Mi.lengthSq(),h=Math.abs(1-a*a);let f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){const _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(mo).addScaledVector(qr,u),d}intersectSphere(t,e){si.subVectors(t.center,this.origin);const n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){go.subVectors(e,t),$r.subVectors(n,t),xo.crossVectors(go,$r);let a=this.direction.dot(xo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mi.subVectors(this.origin,t);const l=o*this.direction.dot($r.crossVectors(Mi,$r));if(l<0)return null;const c=o*this.direction.dot(go.cross(Mi));if(c<0||l+c>a)return null;const h=-o*Mi.dot(xo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,g){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,g)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-_*f}else if(t.order==="XZY"){const u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fd,t,Od)}lookAt(t,e,n){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),yi.crossVectors(n,vn),yi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),yi.crossVectors(n,vn)),yi.normalize(),Yr.crossVectors(vn,yi),s[0]=yi.x,s[4]=Yr.x,s[8]=vn.x,s[1]=yi.y,s[5]=Yr.y,s[9]=vn.y,s[2]=yi.z,s[6]=Yr.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],y=n[3],b=n[7],M=n[11],I=n[15],L=s[0],F=s[4],B=s[8],w=s[12],E=s[1],x=s[5],v=s[9],T=s[13],A=s[2],P=s[6],U=s[10],H=s[14],k=s[3],z=s[7],Z=s[11],_t=s[15];return r[0]=a*L+o*E+l*A+c*k,r[4]=a*F+o*x+l*P+c*z,r[8]=a*B+o*v+l*U+c*Z,r[12]=a*w+o*T+l*H+c*_t,r[1]=h*L+f*E+u*A+d*k,r[5]=h*F+f*x+u*P+d*z,r[9]=h*B+f*v+u*U+d*Z,r[13]=h*w+f*T+u*H+d*_t,r[2]=p*L+_*E+g*A+m*k,r[6]=p*F+_*x+g*P+m*z,r[10]=p*B+_*v+g*U+m*Z,r[14]=p*w+_*T+g*H+m*_t,r[3]=y*L+b*E+M*A+I*k,r[7]=y*F+b*x+M*P+I*z,r[11]=y*B+b*v+M*U+I*Z,r[15]=y*w+b*T+M*H+I*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15];return p*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*d-n*l*d)+_*(+e*l*d-e*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+g*(+e*c*f-e*o*d-r*a*f+n*a*d+r*o*h-n*c*h)+m*(-s*o*h-e*l*f+e*o*u+s*a*f-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],y=f*g*c-_*u*c+_*l*d-o*g*d-f*l*m+o*u*m,b=p*u*c-h*g*c-p*l*d+a*g*d+h*l*m-a*u*m,M=h*_*c-p*f*c+p*o*d-a*_*d-h*o*m+a*f*m,I=p*f*l-h*_*l-p*o*u+a*_*u+h*o*g-a*f*g,L=e*y+n*b+s*M+r*I;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/L;return t[0]=y*F,t[1]=(_*u*r-f*g*r-_*s*d+n*g*d+f*s*m-n*u*m)*F,t[2]=(o*g*r-_*l*r+_*s*c-n*g*c-o*s*m+n*l*m)*F,t[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*d-n*l*d)*F,t[4]=b*F,t[5]=(h*g*r-p*u*r+p*s*d-e*g*d-h*s*m+e*u*m)*F,t[6]=(p*l*r-a*g*r-p*s*c+e*g*c+a*s*m-e*l*m)*F,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*d+e*l*d)*F,t[8]=M*F,t[9]=(p*f*r-h*_*r-p*n*d+e*_*d+h*n*m-e*f*m)*F,t[10]=(a*_*r-p*o*r+p*n*c-e*_*c-a*n*m+e*o*m)*F,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*d-e*o*d)*F,t[12]=I*F,t[13]=(h*_*s-p*f*s+p*n*u-e*_*u-h*n*g+e*f*g)*F,t[14]=(p*o*s-a*_*s-p*n*l+e*_*l+a*n*g-e*o*g)*F,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*u+e*o*u)*F,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,_=a*h,g=a*f,m=o*f,y=l*c,b=l*h,M=l*f,I=n.x,L=n.y,F=n.z;return s[0]=(1-(_+m))*I,s[1]=(d+M)*I,s[2]=(p-b)*I,s[3]=0,s[4]=(d-M)*L,s[5]=(1-(u+m))*L,s[6]=(g+y)*L,s[7]=0,s[8]=(p+b)*F,s[9]=(g-y)*F,s[10]=(1-(u+_))*F,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ms.set(s[0],s[1],s[2]).length();const a=Ms.set(s[4],s[5],s[6]).length(),o=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Nn.copy(this);const c=1/r,h=1/a,f=1/o;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,e.setFromRotationMatrix(Nn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Zn,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Zn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Oa)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Zn,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Zn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Oa)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ms=new W,Nn=new ve,Fd=new W(0,0,0),Od=new W(1,1,1),yi=new W,Yr=new W,vn=new W,th=new ve,eh=new Oi;class mn{constructor(t=0,e=0,n=0,s=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eh.setFromEuler(this),this.setFromQuaternion(eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Cf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bd=0;const nh=new W,ys=new Oi,ri=new ve,Kr=new W,js=new W,kd=new W,Hd=new Oi,ih=new W(1,0,0),sh=new W(0,1,0),rh=new W(0,0,1),ah={type:"added"},Gd={type:"removed"},bs={type:"childadded",child:null},vo={type:"childremoved",child:null};class Be extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new W,e=new mn,n=new Oi,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new te}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(ih,t)}rotateY(t){return this.rotateOnAxis(sh,t)}rotateZ(t){return this.rotateOnAxis(rh,t)}translateOnAxis(t,e){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ih,t)}translateY(t){return this.translateOnAxis(sh,t)}translateZ(t){return this.translateOnAxis(rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kr.copy(t):Kr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(js,Kr,this.up):ri.lookAt(Kr,js,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ri),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ah),bs.child=t,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gd),vo.child=t,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ah),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Be.DEFAULT_UP=new W(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new W,ai=new W,_o=new W,oi=new W,Ss=new W,Es=new W,oh=new W,Mo=new W,yo=new W,bo=new W,So=new Oe,Eo=new Oe,wo=new Oe;class On{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),ai.subVectors(n,e),_o.subVectors(t,e);const a=zn.dot(zn),o=zn.dot(ai),l=zn.dot(_o),c=ai.dot(ai),h=ai.dot(_o),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return So.setScalar(0),Eo.setScalar(0),wo.setScalar(0),So.fromBufferAttribute(t,e),Eo.fromBufferAttribute(t,n),wo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(So,r.x),a.addScaledVector(Eo,r.y),a.addScaledVector(wo,r.z),a}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),ai.subVectors(t,e),zn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),zn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return On.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return On.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return On.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return On.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return On.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ss.subVectors(s,n),Es.subVectors(r,n),Mo.subVectors(t,n);const l=Ss.dot(Mo),c=Es.dot(Mo);if(l<=0&&c<=0)return e.copy(n);yo.subVectors(t,s);const h=Ss.dot(yo),f=Es.dot(yo);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ss,a);bo.subVectors(t,r);const d=Ss.dot(bo),p=Es.dot(bo);if(p>=0&&d<=p)return e.copy(r);const _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Es,o);const g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return oh.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(oh,o);const m=1/(g+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(Ss,a).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function To(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Ad(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=To(a,r,t+1/3),this.g=To(a,r,t),this.b=To(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){const n=Pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return pe.workingToColorSpace(tn.copy(this),t),Math.round(ae(tn.r*255,0,255))*65536+Math.round(ae(tn.g*255,0,255))*256+Math.round(ae(tn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(tn.copy(this),e);const n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=dn){pe.workingToColorSpace(tn.copy(this),t);const e=tn.r,n=tn.g,s=tn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(Zr);const n=oo(bi.h,Zr.h,e),s=oo(bi.s,Zr.s,e),r=oo(bi.l,Zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Ht;Ht.NAMES=Pf;let Vd=0;class hs extends Ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=Ds,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=tl,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qo&&(n.blendSrc=this.blendSrc),this.blendDst!==tl&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$c&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class sn extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new W,jr=new Lt;let Wd=0;class Ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yc,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jr.fromBufferAttribute(this,e),jr.applyMatrix3(t),this.setXY(e,jr.x,jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ys(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),s=un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yc&&(t.usage=this.usage),t}}class If extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Lf extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ue extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Xd=0;const An=new ve,Ao=new Be,ws=new W,_n=new Bi,Js=new Bi,$e=new W;class Ce extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tf(t)?Lf:If)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Ao.lookAt(t),Ao.updateMatrix(),this.applyMatrix4(Ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(_n.min,Js.min),_n.expandByPoint($e),$e.addVectors(_n.max,Js.max),_n.expandByPoint($e)):(_n.expandByPoint(Js.min),_n.expandByPoint(Js.max))}_n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$e.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(t,c),$e.add(ws)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let B=0;B<n.count;B++)o[B]=new W,l[B]=new W;const c=new W,h=new W,f=new W,u=new Lt,d=new Lt,p=new Lt,_=new W,g=new W;function m(B,w,E){c.fromBufferAttribute(n,B),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,E),u.fromBufferAttribute(r,B),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,E),h.sub(c),f.sub(c),d.sub(u),p.sub(u);const x=1/(d.x*p.y-p.x*d.y);isFinite(x)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(x),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(x),o[B].add(_),o[w].add(_),o[E].add(_),l[B].add(g),l[w].add(g),l[E].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let B=0,w=y.length;B<w;++B){const E=y[B],x=E.start,v=E.count;for(let T=x,A=x+v;T<A;T+=3)m(t.getX(T+0),t.getX(T+1),t.getX(T+2))}const b=new W,M=new W,I=new W,L=new W;function F(B){I.fromBufferAttribute(s,B),L.copy(I);const w=o[B];b.copy(w),b.sub(I.multiplyScalar(I.dot(w))).normalize(),M.crossVectors(L,w);const x=M.dot(l[B])<0?-1:1;a.setXYZW(B,b.x,b.y,b.z,x)}for(let B=0,w=y.length;B<w;++B){const E=y[B],x=E.start,v=E.count;for(let T=x,A=x+v;T<A;T+=3)F(t.getX(T+0)),F(t.getX(T+1)),F(t.getX(T+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new Ae(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lh=new ve,Wi=new Rf,Jr=new cs,ch=new W,Qr=new W,ta=new W,ea=new W,Ro=new W,na=new W,hh=new W,ia=new W;class he extends Be{constructor(t=new Ce,e=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(Ro.fromBufferAttribute(f,t),a?na.addScaledVector(Ro,h):na.addScaledVector(Ro.sub(e),h))}e.add(na)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Jr.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Jr,ch)===null||Wi.origin.distanceToSquared(ch)>(t.far-t.near)**2))&&(lh.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(lh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){const g=u[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,I=b;M<I;M+=3){const L=o.getX(M),F=o.getX(M+1),B=o.getX(M+2);s=sa(this,m,t,n,c,h,f,L,F,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const y=o.getX(g),b=o.getX(g+1),M=o.getX(g+2);s=sa(this,a,t,n,c,h,f,y,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){const g=u[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,I=b;M<I;M+=3){const L=M,F=M+1,B=M+2;s=sa(this,m,t,n,c,h,f,L,F,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const y=g,b=g+1,M=g+2;s=sa(this,a,t,n,c,h,f,y,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function qd(i,t,e,n,s,r,a,o){let l;if(t.side===cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===zi,o),l===null)return null;ia.copy(o),ia.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ia);return c<e.near||c>e.far?null:{distance:c,point:ia.clone(),object:i}}function sa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Qr),i.getVertexPosition(l,ta),i.getVertexPosition(c,ea);const h=qd(i,t,e,n,Qr,ta,ea,hh);if(h){const f=new W;On.getBarycoord(hh,Qr,ta,ea,f),s&&(h.uv=On.getInterpolatedAttribute(s,o,l,c,f,new Lt)),r&&(h.uv1=On.getInterpolatedAttribute(r,o,l,c,f,new Lt)),a&&(h.normal=On.getInterpolatedAttribute(a,o,l,c,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new W,materialIndex:0};On.getNormal(Qr,ta,ea,u.normal),h.face=u,h.barycoord=f}return h}class Ln extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(f,2));function p(_,g,m,y,b,M,I,L,F,B,w){const E=M/F,x=I/B,v=M/2,T=I/2,A=L/2,P=F+1,U=B+1;let H=0,k=0;const z=new W;for(let Z=0;Z<U;Z++){const _t=Z*x-T;for(let Nt=0;Nt<P;Nt++){const Gt=Nt*E-v;z[_]=Gt*y,z[g]=_t*b,z[m]=A,c.push(z.x,z.y,z.z),z[_]=0,z[g]=0,z[m]=L>0?1:-1,h.push(z.x,z.y,z.z),f.push(Nt/F),f.push(1-Z/B),H+=1}}for(let Z=0;Z<B;Z++)for(let _t=0;_t<F;_t++){const Nt=u+_t+P*Z,Gt=u+_t+P*(Z+1),Jt=u+(_t+1)+P*(Z+1),Zt=u+(_t+1)+P*Z;l.push(Nt,Gt,Zt),l.push(Gt,Jt,Zt),k+=6}o.addGroup(d,k,w),d+=k,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ks(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){const t={};for(let e=0;e<i.length;e++){const n=ks(i[e]);for(const s in n)t[s]=n[s]}return t}function $d(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Df(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const Yd={clone:ks,merge:an};var Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dn extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=$d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Uf extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Si=new W,fh=new Lt,uh=new Lt;class Rn extends Uf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bl*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,fh,uh),e.subVectors(uh,fh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ao*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ts=-90,As=1;class jd extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Rn(Ts,As,t,e);s.layers=this.layers,this.add(s);const r=new Rn(Ts,As,t,e);r.layers=this.layers,this.add(r);const a=new Rn(Ts,As,t,e);a.layers=this.layers,this.add(a);const o=new Rn(Ts,As,t,e);o.layers=this.layers,this.add(o);const l=new Rn(Ts,As,t,e);l.layers=this.layers,this.add(l);const c=new Rn(Ts,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Nf extends Je{constructor(t=[],e=Fs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jd extends rs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Nf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ln(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Pi});r.uniforms.tEquirect.value=e;const a=new he(s,r),o=e.minFilter;return e.minFilter===es&&(e.minFilter=Yn),new jd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Me extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qd={type:"move"};class Co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class mc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new mc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class tp extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ep extends Je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=bn,h=bn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dh extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Rs=new ve,ph=new ve,ra=[],mh=new Bi,np=new ve,Qs=new he,tr=new cs;class Li extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,np)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),mh.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(mh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),tr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),ph.multiplyMatrices(n,Rs),Qs.matrixWorld=ph,Qs.raycast(t,ra);for(let a=0,o=ra.length;a<o;a++){const l=ra[a];l.instanceId=r,l.object=this,e.push(l)}ra.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new dh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ep(new Float32Array(s*this.count),s,this.count,cc,Kn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Po=new W,ip=new W,sp=new te;class Yi{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Po.subVectors(n,e).cross(ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Po),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||sp.getNormalMatrix(t),s=this.coplanarPoint(Po).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xi=new cs,rp=new Lt(.5,.5),aa=new W;class gc{constructor(t=new Yi,e=new Yi,n=new Yi,s=new Yi,r=new Yi,a=new Yi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],y=r[12],b=r[13],M=r[14],I=r[15];if(s[0].setComponents(c-a,d-h,m-p,I-y).normalize(),s[1].setComponents(c+a,d+h,m+p,I+y).normalize(),s[2].setComponents(c+o,d+f,m+_,I+b).normalize(),s[3].setComponents(c-o,d-f,m-_,I-b).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,d-u,m-g,I-M).normalize();else if(s[4].setComponents(c-l,d-u,m-g,I-M).normalize(),e===Zn)s[5].setComponents(c+l,d+u,m+g,I+M).normalize();else if(e===Oa)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);const e=rp.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(aa.x=s.normal.x>0?t.max.x:t.min.x,aa.y=s.normal.y>0?t.max.y:t.min.y,aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ap extends hs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const gh=new ve,kl=new Rf,oa=new cs,la=new W;class zf extends Be{constructor(t=new Ce,e=new ap){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,t.ray.intersectsSphere(oa)===!1)return;gh.copy(s).invert(),kl.copy(t.ray).applyMatrix4(gh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,_=d;p<_;p++){const g=c.getX(p);la.fromBufferAttribute(f,g),xh(la,g,l,s,t,e,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,_=d;p<_;p++)la.fromBufferAttribute(f,p),xh(la,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function xh(i,t,e,n,s,r,a){const o=kl.distanceSqToPoint(i);if(o<e){const l=new W;kl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class op extends Je{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ff extends Je{constructor(t,e,n=ss,s,r,a,o=bn,l=bn,c,h=yr,f=1){if(h!==yr&&h!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Of extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class xc extends Ce{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+r,_=s+1,g=new W,m=new W;for(let y=0;y<=p;y++){let b=0,M=0,I=0,L=0;if(y<=n){const w=y/n,E=w*Math.PI/2;M=-h-t*Math.cos(E),I=t*Math.sin(E),L=-t*Math.cos(E),b=w*f}else if(y<=n+r){const w=(y-n)/r;M=-h+w*e,I=t,L=0,b=f+w*u}else{const w=(y-n-r)/n,E=w*Math.PI/2;M=h+t*Math.sin(E),I=t*Math.cos(E),L=t*Math.sin(E),b=f+u+w*f}const F=Math.max(0,Math.min(1,b/d));let B=0;y===0?B=.5/s:y===p&&(B=-.5/s);for(let w=0;w<=s;w++){const E=w/s,x=E*Math.PI*2,v=Math.sin(x),T=Math.cos(x);m.x=-I*T,m.y=M,m.z=I*v,o.push(m.x,m.y,m.z),g.set(-I*T,L,I*v),g.normalize(),l.push(g.x,g.y,g.z),c.push(E+B,F)}if(y>0){const w=(y-1)*_;for(let E=0;E<s;E++){const x=w+E,v=w+E+1,T=y*_+E,A=y*_+E+1;a.push(x,v,T),a.push(v,A,T)}}}this.setIndex(a),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class vc extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new W,h=new Lt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class xe extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let p=0;const _=[],g=n/2;let m=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(d,2));function y(){const M=new W,I=new W;let L=0;const F=(e-t)/n;for(let B=0;B<=r;B++){const w=[],E=B/r,x=E*(e-t)+t;for(let v=0;v<=s;v++){const T=v/s,A=T*l+o,P=Math.sin(A),U=Math.cos(A);I.x=x*P,I.y=-E*n+g,I.z=x*U,f.push(I.x,I.y,I.z),M.set(P,F,U).normalize(),u.push(M.x,M.y,M.z),d.push(T,1-E),w.push(p++)}_.push(w)}for(let B=0;B<s;B++)for(let w=0;w<r;w++){const E=_[w][B],x=_[w+1][B],v=_[w+1][B+1],T=_[w][B+1];(t>0||w!==0)&&(h.push(E,x,T),L+=3),(e>0||w!==r-1)&&(h.push(x,v,T),L+=3)}c.addGroup(m,L,0),m+=L}function b(M){const I=p,L=new Lt,F=new W;let B=0;const w=M===!0?t:e,E=M===!0?1:-1;for(let v=1;v<=s;v++)f.push(0,g*E,0),u.push(0,E,0),d.push(.5,.5),p++;const x=p;for(let v=0;v<=s;v++){const A=v/s*l+o,P=Math.cos(A),U=Math.sin(A);F.x=w*U,F.y=g*E,F.z=w*P,f.push(F.x,F.y,F.z),u.push(0,E,0),L.x=P*.5+.5,L.y=U*.5*E+.5,d.push(L.x,L.y),p++}for(let v=0;v<s;v++){const T=I+v,A=x+v;M===!0?h.push(A,A+1,T):h.push(A+1,A,T),B+=3}c.addGroup(m,B,M===!0?1:2),m+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class In extends xe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new In(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ya extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const b=new W,M=new W,I=new W;for(let L=0;L<e.length;L+=3)d(e[L+0],b),d(e[L+1],M),d(e[L+2],I),l(b,M,I,y)}function l(y,b,M,I){const L=I+1,F=[];for(let B=0;B<=L;B++){F[B]=[];const w=y.clone().lerp(M,B/L),E=b.clone().lerp(M,B/L),x=L-B;for(let v=0;v<=x;v++)v===0&&B===L?F[B][v]=w:F[B][v]=w.clone().lerp(E,v/x)}for(let B=0;B<L;B++)for(let w=0;w<2*(L-B)-1;w++){const E=Math.floor(w/2);w%2===0?(u(F[B][E+1]),u(F[B+1][E]),u(F[B][E])):(u(F[B][E+1]),u(F[B+1][E+1]),u(F[B+1][E]))}}function c(y){const b=new W;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){const y=new W;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const M=g(y)/2/Math.PI+.5,I=m(y)/Math.PI+.5;a.push(M,1-I)}p(),f()}function f(){for(let y=0;y<a.length;y+=6){const b=a[y+0],M=a[y+2],I=a[y+4],L=Math.max(b,M,I),F=Math.min(b,M,I);L>.9&&F<.1&&(b<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),I<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,b){const M=y*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function p(){const y=new W,b=new W,M=new W,I=new W,L=new Lt,F=new Lt,B=new Lt;for(let w=0,E=0;w<r.length;w+=9,E+=6){y.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),L.set(a[E+0],a[E+1]),F.set(a[E+2],a[E+3]),B.set(a[E+4],a[E+5]),I.copy(y).add(b).add(M).divideScalar(3);const x=g(I);_(L,E+0,y,x),_(F,E+2,b,x),_(B,E+4,M,x)}}function _(y,b,M,I){I<0&&y.x===1&&(a[b]=y.x-1),M.x===0&&M.z===0&&(a[b]=I/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ya(t.vertices,t.indices,t.radius,t.details)}}class ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Lt:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new W,s=[],r=[],a=[],o=new W,l=new ve;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _c extends ni{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Lt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class lp extends _c{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Mc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const ca=new W,Io=new Mc,Lo=new Mc,Do=new Mc;class cp extends ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ca.subVectors(s[0],s[1]).add(s[0]),c=ca);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ca),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Io.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,_,g),Lo.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,_,g),Do.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Io.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Lo.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Do.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Io.calc(l),Lo.calc(l),Do.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function vh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function hp(i,t){const e=1-i;return e*e*t}function fp(i,t){return 2*(1-i)*i*t}function up(i,t){return i*i*t}function fr(i,t,e,n){return hp(i,t)+fp(i,e)+up(i,n)}function dp(i,t){const e=1-i;return e*e*e*t}function pp(i,t){const e=1-i;return 3*e*e*i*t}function mp(i,t){return 3*(1-i)*i*i*t}function gp(i,t){return i*i*i*t}function ur(i,t,e,n,s){return dp(i,t)+pp(i,e)+mp(i,n)+gp(i,s)}class Bf extends ni{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(t,s.x,r.x,a.x,o.x),ur(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xp extends ni{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(t,s.x,r.x,a.x,o.x),ur(t,s.y,r.y,a.y,o.y),ur(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kf extends ni{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vp extends ni{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hf extends ni{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _p extends ni{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y),fr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gf extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(vh(o,l.x,c.x,h.x,f.x),vh(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}}var Hl=Object.freeze({__proto__:null,ArcCurve:lp,CatmullRomCurve3:cp,CubicBezierCurve:Bf,CubicBezierCurve3:xp,EllipseCurve:_c,LineCurve:kf,LineCurve3:vp,QuadraticBezierCurve:Hf,QuadraticBezierCurve3:_p,SplineCurve:Gf});class Mp extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Hl[s.type]().fromJSON(s))}return this}}class _h extends Mp{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new kf(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Hf(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Bf(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Gf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new _c(t,e,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Vf extends _h{constructor(t){super(t),this.uuid=Xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new _h().fromJSON(s))}return this}}function yp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Wf(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Tp(i,t,r,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,f=-1/0;for(let u=e;u<s;u+=e){const d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return wr(r,a,e,o,l,c,0),a}function Wf(i,t,e,n,s){let r;if(s===Fp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Mh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Mh(a/n|0,i[a],i[a+1],r);return r&&Hs(r,r.next)&&(Ar(r),r=r.next),r}function as(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Hs(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ip(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Sp(i,n,s,r):bp(i)){t.push(l.i,i.i,c.i),Ar(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ep(as(i),t),wr(i,t,e,n,s,r,2)):a===2&&wp(i,t,e,n,s,r):wr(as(i),t,e,n,s,r,1);break}}}function bp(i){const t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&rr(s,o,r,l,a,c,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sp(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Ne(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),_=Math.max(o,l,c),g=Math.max(h,f,u),m=Gl(d,p,t,e,n),y=Gl(_,g,t,e,n);let b=i.prevZ,M=i.nextZ;for(;b&&b.z>=m&&M&&M.z<=y;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&rr(o,h,l,f,c,u,b.x,b.y)&&Ne(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&rr(o,h,l,f,c,u,M.x,M.y)&&Ne(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&rr(o,h,l,f,c,u,b.x,b.y)&&Ne(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&rr(o,h,l,f,c,u,M.x,M.y)&&Ne(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ep(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Hs(n,s)&&qf(n,e,e.next,s)&&Tr(n,s)&&Tr(s,n)&&(t.push(n.i,e.i,s.i),Ar(e),Ar(e.next),e=i=s),e=e.next}while(e!==i);return as(e)}function wp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Up(a,o)){let l=$f(a,o);a=as(a,a.next),l=as(l,l.next),wr(a,t,e,n,s,r,0),wr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Tp(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Wf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Dp(c))}s.sort(Ap);for(let r=0;r<s.length;r++)e=Rp(s[r],e);return e}function Ap(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Rp(i,t){const e=Cp(i,t);if(!e)return t;const n=$f(e,i);return as(n,n.next),as(e,e.next)}function Cp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Hs(i,e))return e;do{if(Hs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Xf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);Tr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Pp(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Pp(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function Ip(i,t,e,n){let s=i;do s.z===0&&(s.z=Gl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lp(s)}function Lp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Gl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function rr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Xf(i,t,e,n,s,r,a,o)}function Up(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Np(i,t)&&(Tr(i,t)&&Tr(t,i)&&zp(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||Hs(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Hs(i,t){return i.x===t.x&&i.y===t.y}function qf(i,t,e,n){const s=fa(Ne(i,t,e)),r=fa(Ne(i,t,n)),a=fa(Ne(e,n,i)),o=fa(Ne(e,n,t));return!!(s!==r&&a!==o||s===0&&ha(i,e,t)||r===0&&ha(i,n,t)||a===0&&ha(e,i,n)||o===0&&ha(e,t,n))}function ha(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fa(i){return i>0?1:i<0?-1:0}function Np(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Tr(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function zp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $f(i,t){const e=Vl(i.i,i.x,i.y),n=Vl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Mh(i,t,e,n){const s=Vl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Op{static triangulate(t,e,n=2){return yp(t,e,n)}}class Ai{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ai.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];yh(t),bh(n,t);let a=t.length;e.forEach(yh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,bh(n,e[l]);const o=Op.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function yh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class yc extends Ce{constructor(t=new Vf([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Bp;let b,M=!1,I,L,F,B;m&&(b=m.getSpacedPoints(h),M=!0,u=!1,I=m.computeFrenetFrames(h,!1),L=new W,F=new W,B=new W),u||(g=0,d=0,p=0,_=0);const w=o.extractPoints(c);let E=w.shape;const x=w.holes;if(!Ai.isClockWise(E)){E=E.reverse();for(let vt=0,ft=x.length;vt<ft;vt++){const ut=x[vt];Ai.isClockWise(ut)&&(x[vt]=ut.reverse())}}function T(vt){const ut=10000000000000001e-36;let ht=vt[0];for(let D=1;D<=vt.length;D++){const $=D%vt.length,X=vt[$],et=X.x-ht.x,st=X.y-ht.y,R=et*et+st*st,S=Math.max(Math.abs(X.x),Math.abs(X.y),Math.abs(ht.x),Math.abs(ht.y)),G=ut*S*S;if(R<=G){vt.splice($,1),D--;continue}ht=X}}T(E),x.forEach(T);const A=x.length,P=E;for(let vt=0;vt<A;vt++){const ft=x[vt];E=E.concat(ft)}function U(vt,ft,ut){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),vt.clone().addScaledVector(ft,ut)}const H=E.length;function k(vt,ft,ut){let ht,D,$;const X=vt.x-ft.x,et=vt.y-ft.y,st=ut.x-vt.x,R=ut.y-vt.y,S=X*X+et*et,G=X*R-et*st;if(Math.abs(G)>Number.EPSILON){const q=Math.sqrt(S),tt=Math.sqrt(st*st+R*R),Y=ft.x-et/q,Mt=ft.y+X/q,ct=ut.x-R/tt,J=ut.y+st/tt,ot=((ct-Y)*R-(J-Mt)*st)/(X*R-et*st);ht=Y+X*ot-vt.x,D=Mt+et*ot-vt.y;const Q=ht*ht+D*D;if(Q<=2)return new Lt(ht,D);$=Math.sqrt(Q/2)}else{let q=!1;X>Number.EPSILON?st>Number.EPSILON&&(q=!0):X<-Number.EPSILON?st<-Number.EPSILON&&(q=!0):Math.sign(et)===Math.sign(R)&&(q=!0),q?(ht=-et,D=X,$=Math.sqrt(S)):(ht=X,D=et,$=Math.sqrt(S/2))}return new Lt(ht/$,D/$)}const z=[];for(let vt=0,ft=P.length,ut=ft-1,ht=vt+1;vt<ft;vt++,ut++,ht++)ut===ft&&(ut=0),ht===ft&&(ht=0),z[vt]=k(P[vt],P[ut],P[ht]);const Z=[];let _t,Nt=z.concat();for(let vt=0,ft=A;vt<ft;vt++){const ut=x[vt];_t=[];for(let ht=0,D=ut.length,$=D-1,X=ht+1;ht<D;ht++,$++,X++)$===D&&($=0),X===D&&(X=0),_t[ht]=k(ut[ht],ut[$],ut[X]);Z.push(_t),Nt=Nt.concat(_t)}let Gt;if(g===0)Gt=Ai.triangulateShape(P,x);else{const vt=[],ft=[];for(let ut=0;ut<g;ut++){const ht=ut/g,D=d*Math.cos(ht*Math.PI/2),$=p*Math.sin(ht*Math.PI/2)+_;for(let X=0,et=P.length;X<et;X++){const st=U(P[X],z[X],$);Tt(st.x,st.y,-D),ht===0&&vt.push(st)}for(let X=0,et=A;X<et;X++){const st=x[X];_t=Z[X];const R=[];for(let S=0,G=st.length;S<G;S++){const q=U(st[S],_t[S],$);Tt(q.x,q.y,-D),ht===0&&R.push(q)}ht===0&&ft.push(R)}}Gt=Ai.triangulateShape(vt,ft)}const Jt=Gt.length,Zt=p+_;for(let vt=0;vt<H;vt++){const ft=u?U(E[vt],Nt[vt],Zt):E[vt];M?(F.copy(I.normals[0]).multiplyScalar(ft.x),L.copy(I.binormals[0]).multiplyScalar(ft.y),B.copy(b[0]).add(F).add(L),Tt(B.x,B.y,B.z)):Tt(ft.x,ft.y,0)}for(let vt=1;vt<=h;vt++)for(let ft=0;ft<H;ft++){const ut=u?U(E[ft],Nt[ft],Zt):E[ft];M?(F.copy(I.normals[vt]).multiplyScalar(ut.x),L.copy(I.binormals[vt]).multiplyScalar(ut.y),B.copy(b[vt]).add(F).add(L),Tt(B.x,B.y,B.z)):Tt(ut.x,ut.y,f/h*vt)}for(let vt=g-1;vt>=0;vt--){const ft=vt/g,ut=d*Math.cos(ft*Math.PI/2),ht=p*Math.sin(ft*Math.PI/2)+_;for(let D=0,$=P.length;D<$;D++){const X=U(P[D],z[D],ht);Tt(X.x,X.y,f+ut)}for(let D=0,$=x.length;D<$;D++){const X=x[D];_t=Z[D];for(let et=0,st=X.length;et<st;et++){const R=U(X[et],_t[et],ht);M?Tt(R.x,R.y+b[h-1].y,b[h-1].x+ut):Tt(R.x,R.y,f+ut)}}}at(),pt();function at(){const vt=s.length/3;if(u){let ft=0,ut=H*ft;for(let ht=0;ht<Jt;ht++){const D=Gt[ht];It(D[2]+ut,D[1]+ut,D[0]+ut)}ft=h+g*2,ut=H*ft;for(let ht=0;ht<Jt;ht++){const D=Gt[ht];It(D[0]+ut,D[1]+ut,D[2]+ut)}}else{for(let ft=0;ft<Jt;ft++){const ut=Gt[ft];It(ut[2],ut[1],ut[0])}for(let ft=0;ft<Jt;ft++){const ut=Gt[ft];It(ut[0]+H*h,ut[1]+H*h,ut[2]+H*h)}}n.addGroup(vt,s.length/3-vt,0)}function pt(){const vt=s.length/3;let ft=0;gt(P,ft),ft+=P.length;for(let ut=0,ht=x.length;ut<ht;ut++){const D=x[ut];gt(D,ft),ft+=D.length}n.addGroup(vt,s.length/3-vt,1)}function gt(vt,ft){let ut=vt.length;for(;--ut>=0;){const ht=ut;let D=ut-1;D<0&&(D=vt.length-1);for(let $=0,X=h+g*2;$<X;$++){const et=H*$,st=H*($+1),R=ft+ht+et,S=ft+D+et,G=ft+D+st,q=ft+ht+st;Wt(R,S,G,q)}}}function Tt(vt,ft,ut){l.push(vt),l.push(ft),l.push(ut)}function It(vt,ft,ut){ee(vt),ee(ft),ee(ut);const ht=s.length/3,D=y.generateTopUV(n,s,ht-3,ht-2,ht-1);O(D[0]),O(D[1]),O(D[2])}function Wt(vt,ft,ut,ht){ee(vt),ee(ft),ee(ht),ee(ft),ee(ut),ee(ht);const D=s.length/3,$=y.generateSideWallUV(n,s,D-6,D-3,D-2,D-1);O($[0]),O($[1]),O($[3]),O($[1]),O($[2]),O($[3])}function ee(vt){s.push(l[vt*3+0]),s.push(l[vt*3+1]),s.push(l[vt*3+2])}function O(vt){r.push(vt.x),r.push(vt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return kp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Hl[s.type]().fromJSON(s)),new yc(n,t.options)}}const Bp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Lt(r,a),new Lt(o,l),new Lt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Lt(a,1-l),new Lt(c,1-f),new Lt(u,1-p),new Lt(_,1-m)]:[new Lt(o,1-l),new Lt(h,1-f),new Lt(d,1-p),new Lt(g,1-m)]}};function kp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ka extends Ya{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ka(t.radius,t.detail)}}class Za extends Ya{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Za(t.radius,t.detail)}}class Qn extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],_=[],g=[];for(let m=0;m<h;m++){const y=m*u-a;for(let b=0;b<c;b++){const M=b*f-r;p.push(M,-y,0),_.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const b=y+c*m,M=y+c*(m+1),I=y+1+c*(m+1),L=y+1+c*m;d.push(b,M,L),d.push(M,I,L)}this.setIndex(d),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ie extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new W,u=new W,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){const y=[],b=m/n;let M=0;m===0&&a===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){const L=I/e;f.x=-t*Math.cos(s+L*r)*Math.sin(a+b*o),f.y=t*Math.cos(a+b*o),f.z=t*Math.sin(s+L*r)*Math.sin(a+b*o),p.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(L+M,1-b),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const b=h[m][y+1],M=h[m][y],I=h[m+1][y],L=h[m+1][y+1];(m!==0||a>0)&&d.push(b,M,L),(m!==n-1||l<Math.PI)&&d.push(M,I,L)}this.setIndex(d),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ie(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ve extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new W,f=new W,u=new W;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const _=p/s*r,g=d/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const _=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,y=(s+1)*d+p;a.push(_,g,y),a.push(g,m,y)}this.setIndex(a),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class bc extends hs{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ht(16777215),this.specular=new Ht(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ln extends hs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hp extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Gp extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Uo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Vp{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Wp=new Vp;class Sc{constructor(t){this.manager=t!==void 0?t:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Cs=new WeakMap;class Xp extends Sc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Uo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Cs.get(a);f===void 0&&(f=[],Cs.set(a,f)),f.push({onLoad:e,onError:s})}return a}const o=Sr("img");function l(){h(),e&&e(this);const f=Cs.get(this)||[];for(let u=0;u<f.length;u++){const d=f[u];d.onLoad&&d.onLoad(this)}Cs.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Uo.remove(`image:${t}`);const u=Cs.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onError&&p.onError(f)}Cs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Uo.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class qp extends Sc{constructor(t){super(t)}load(t,e,n,s){const r=new Je,a=new Xp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Yf extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $p extends Yf{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const No=new ve,Sh=new W,Eh=new W;class Yp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gc,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sh),Eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eh),e.updateMatrixWorld(),No.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(No,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(No)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Kf extends Uf{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kp extends Yp{constructor(){super(new Kf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zp extends Yf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Kp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jp extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function wh(i,t,e,n){const s=Jp(n);switch(e){case bf:return i*t;case cc:return i*t/s.components*s.byteLength;case hc:return i*t/s.components*s.byteLength;case Ef:return i*t*2/s.components*s.byteLength;case fc:return i*t*2/s.components*s.byteLength;case Sf:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case uc:return i*t*4/s.components*s.byteLength;case ba:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ea:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:case pl:return Math.max(i,16)*Math.max(t,8)/4;case fl:case dl:return Math.max(i,8)*Math.max(t,8)/2;case ml:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ll:case Dl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nl:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jp(i){switch(i){case Jn:case vf:return{byteLength:1,components:1};case _r:case _f:case Lr:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case ss:case ac:case Kn:return{byteLength:4,components:1};case Mf:case yf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rc);function Zf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qp(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){const p=f[u],_=f[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){const _=f[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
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
#endif`,om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dm=`#ifdef USE_IRIDESCENCE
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
#endif`,pm=`#ifdef USE_BUMPMAP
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sm=`#define PI 3.141592653589793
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
} // validated`,Em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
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
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,Jm=`struct PhysicalMaterial {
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
}`,Qm=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c0=`#if defined( USE_POINTS_UV )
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
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,g0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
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
#endif`,S0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O0=`float getShadowMask() {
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
}`,B0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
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
}`,ag=`#if DEPTH_PACKING == 3200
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
}`,og=`#define DISTANCE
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
}`,lg=`#define DISTANCE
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`uniform float scale;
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define LAMBERT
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
}`,xg=`#define MATCAP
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
}`,vg=`#define MATCAP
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
}`,_g=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,yg=`#define PHONG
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
}`,bg=`#define PHONG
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
}`,Sg=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
}`,wg=`#define TOON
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
}`,Tg=`#define TOON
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
}`,Ag=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 color;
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
}`,Ig=`uniform float rotation;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:tm,alphahash_pars_fragment:em,alphamap_fragment:nm,alphamap_pars_fragment:im,alphatest_fragment:sm,alphatest_pars_fragment:rm,aomap_fragment:am,aomap_pars_fragment:om,batching_pars_vertex:lm,batching_vertex:cm,begin_vertex:hm,beginnormal_vertex:fm,bsdfs:um,iridescence_fragment:dm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:xm,clipping_planes_vertex:vm,color_fragment:_m,color_pars_fragment:Mm,color_pars_vertex:ym,color_vertex:bm,common:Sm,cube_uv_reflection_fragment:Em,defaultnormal_vertex:wm,displacementmap_pars_vertex:Tm,displacementmap_vertex:Am,emissivemap_fragment:Rm,emissivemap_pars_fragment:Cm,colorspace_fragment:Pm,colorspace_pars_fragment:Im,envmap_fragment:Lm,envmap_common_pars_fragment:Dm,envmap_pars_fragment:Um,envmap_pars_vertex:Nm,envmap_physical_pars_fragment:qm,envmap_vertex:zm,fog_vertex:Fm,fog_pars_vertex:Om,fog_fragment:Bm,fog_pars_fragment:km,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Wm,lights_pars_begin:Xm,lights_toon_fragment:$m,lights_toon_pars_fragment:Ym,lights_phong_fragment:Km,lights_phong_pars_fragment:Zm,lights_physical_fragment:jm,lights_physical_pars_fragment:Jm,lights_fragment_begin:Qm,lights_fragment_maps:t0,lights_fragment_end:e0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:a0,map_pars_fragment:o0,map_particle_fragment:l0,map_particle_pars_fragment:c0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:f0,morphinstance_vertex:u0,morphcolor_vertex:d0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:g0,normal_fragment_begin:x0,normal_fragment_maps:v0,normal_pars_fragment:_0,normal_pars_vertex:M0,normal_vertex:y0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:S0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:T0,opaque_fragment:A0,packing:R0,premultiplied_alpha_fragment:C0,project_vertex:P0,dithering_fragment:I0,dithering_pars_fragment:L0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:U0,shadowmap_pars_fragment:N0,shadowmap_pars_vertex:z0,shadowmap_vertex:F0,shadowmask_pars_fragment:O0,skinbase_vertex:B0,skinning_pars_vertex:k0,skinning_vertex:H0,skinnormal_vertex:G0,specularmap_fragment:V0,specularmap_pars_fragment:W0,tonemapping_fragment:X0,tonemapping_pars_fragment:q0,transmission_fragment:$0,transmission_pars_fragment:Y0,uv_pars_fragment:K0,uv_pars_vertex:Z0,uv_vertex:j0,worldpos_vertex:J0,background_vert:Q0,background_frag:tg,backgroundCube_vert:eg,backgroundCube_frag:ng,cube_vert:ig,cube_frag:sg,depth_vert:rg,depth_frag:ag,distanceRGBA_vert:og,distanceRGBA_frag:lg,equirect_vert:cg,equirect_frag:hg,linedashed_vert:fg,linedashed_frag:ug,meshbasic_vert:dg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:gg,meshmatcap_vert:xg,meshmatcap_frag:vg,meshnormal_vert:_g,meshnormal_frag:Mg,meshphong_vert:yg,meshphong_frag:bg,meshphysical_vert:Sg,meshphysical_frag:Eg,meshtoon_vert:wg,meshtoon_frag:Tg,points_vert:Ag,points_frag:Rg,shadow_vert:Cg,shadow_frag:Pg,sprite_vert:Ig,sprite_frag:Lg},Ut={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Xn={basic:{uniforms:an([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:an([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:an([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:an([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:an([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:an([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:an([Ut.points,Ut.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:an([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:an([Ut.common,Ut.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:an([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:an([Ut.sprite,Ut.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:an([Ut.common,Ut.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:an([Ut.lights,Ut.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Xn.physical={uniforms:an([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const ua={r:0,b:0,g:0},qi=new mn,Dg=new ve;function Ug(i,t,e,n,s,r,a){const o=new Ht(0);let l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function _(b){let M=!1;const I=p(b);I===null?m(o,l):I&&I.isColor&&(m(I,1),M=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){const I=p(M);I&&(I.isCubeTexture||I.mapping===$a)?(h===void 0&&(h=new he(new Ln(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:ks(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,F,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qi.copy(M.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(qi)),h.material.toneMapped=pe.getTransfer(I.colorSpace)!==be,(f!==I||u!==I.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=I,u=I.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new he(new Qn(2,2),new Dn({name:"BackgroundMaterial",uniforms:ks(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=pe.getTransfer(I.colorSpace)!==be,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(f!==I||u!==I.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=I,u=I.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,M){b.getRGB(ua,Df(i)),n.buffers.color.setClear(ua.r,ua.g,ua.b,M,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),l=M,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(o,l)},render:_,addToRenderList:g,dispose:y}}function Ng(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(E,x,v,T,A){let P=!1;const U=f(T,v,x);r!==U&&(r=U,c(r.object)),P=d(E,T,v,A),P&&p(E,T,v,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,M(E,x,v,T),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function f(E,x,v){const T=v.wireframe===!0;let A=n[E.id];A===void 0&&(A={},n[E.id]=A);let P=A[x.id];P===void 0&&(P={},A[x.id]=P);let U=P[T];return U===void 0&&(U=u(l()),P[T]=U),U}function u(E){const x=[],v=[],T=[];for(let A=0;A<e;A++)x[A]=0,v[A]=0,T[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:v,attributeDivisors:T,object:E,attributes:{},index:null}}function d(E,x,v,T){const A=r.attributes,P=x.attributes;let U=0;const H=v.getAttributes();for(const k in H)if(H[k].location>=0){const Z=A[k];let _t=P[k];if(_t===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(_t=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(_t=E.instanceColor)),Z===void 0||Z.attribute!==_t||_t&&Z.data!==_t.data)return!0;U++}return r.attributesNum!==U||r.index!==T}function p(E,x,v,T){const A={},P=x.attributes;let U=0;const H=v.getAttributes();for(const k in H)if(H[k].location>=0){let Z=P[k];Z===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor));const _t={};_t.attribute=Z,Z&&Z.data&&(_t.data=Z.data),A[k]=_t,U++}r.attributes=A,r.attributesNum=U,r.index=T}function _(){const E=r.newAttributes;for(let x=0,v=E.length;x<v;x++)E[x]=0}function g(E){m(E,0)}function m(E,x){const v=r.newAttributes,T=r.enabledAttributes,A=r.attributeDivisors;v[E]=1,T[E]===0&&(i.enableVertexAttribArray(E),T[E]=1),A[E]!==x&&(i.vertexAttribDivisor(E,x),A[E]=x)}function y(){const E=r.newAttributes,x=r.enabledAttributes;for(let v=0,T=x.length;v<T;v++)x[v]!==E[v]&&(i.disableVertexAttribArray(v),x[v]=0)}function b(E,x,v,T,A,P,U){U===!0?i.vertexAttribIPointer(E,x,v,A,P):i.vertexAttribPointer(E,x,v,T,A,P)}function M(E,x,v,T){_();const A=T.attributes,P=v.getAttributes(),U=x.defaultAttributeValues;for(const H in P){const k=P[H];if(k.location>=0){let z=A[H];if(z===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(z=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(z=E.instanceColor)),z!==void 0){const Z=z.normalized,_t=z.itemSize,Nt=t.get(z);if(Nt===void 0)continue;const Gt=Nt.buffer,Jt=Nt.type,Zt=Nt.bytesPerElement,at=Jt===i.INT||Jt===i.UNSIGNED_INT||z.gpuType===ac;if(z.isInterleavedBufferAttribute){const pt=z.data,gt=pt.stride,Tt=z.offset;if(pt.isInstancedInterleavedBuffer){for(let It=0;It<k.locationSize;It++)m(k.location+It,pt.meshPerAttribute);E.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let It=0;It<k.locationSize;It++)g(k.location+It);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let It=0;It<k.locationSize;It++)b(k.location+It,_t/k.locationSize,Jt,Z,gt*Zt,(Tt+_t/k.locationSize*It)*Zt,at)}else{if(z.isInstancedBufferAttribute){for(let pt=0;pt<k.locationSize;pt++)m(k.location+pt,z.meshPerAttribute);E.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let pt=0;pt<k.locationSize;pt++)g(k.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let pt=0;pt<k.locationSize;pt++)b(k.location+pt,_t/k.locationSize,Jt,Z,_t*Zt,_t/k.locationSize*pt*Zt,at)}}else if(U!==void 0){const Z=U[H];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(k.location,Z);break;case 3:i.vertexAttrib3fv(k.location,Z);break;case 4:i.vertexAttrib4fv(k.location,Z);break;default:i.vertexAttrib1fv(k.location,Z)}}}}y()}function I(){B();for(const E in n){const x=n[E];for(const v in x){const T=x[v];for(const A in T)h(T[A].object),delete T[A];delete x[v]}delete n[E]}}function L(E){if(n[E.id]===void 0)return;const x=n[E.id];for(const v in x){const T=x[v];for(const A in T)h(T[A].object),delete T[A];delete x[v]}delete n[E.id]}function F(E){for(const x in n){const v=n[x];if(v[E.id]===void 0)continue;const T=v[E.id];for(const A in T)h(T[A].object),delete T[A];delete v[E.id]}}function B(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:L,releaseStatesOfProgram:F,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function zg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let _=0;_<f;_++)p+=h[_]*u[_];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Fg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const F=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==Bn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){const B=F===Lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==Jn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Kn&&!B)}function l(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:I,maxSamples:L}}function Og(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Yi,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{const y=r?0:n,b=y*4;let M=m.clippingState||null;l.value=M,M=h(p,u,b,d);for(let I=0;I!==b;++I)M[I]=e[I];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=l.value,p!==!0||g===null){const m=d+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,M=d;b!==_;++b,M+=4)a.copy(f[b]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Bg(i){let t=new WeakMap;function e(a,o){return o===ll?a.mapping=Fs:o===cl&&(a.mapping=Os),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ll||o===cl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Jd(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Is=4,Th=[.125,.215,.35,.446,.526,.582],Ji=20,zo=new Kf,Ah=new Ht;let Fo=null,Oo=0,Bo=0,ko=!1;const Ki=(1+Math.sqrt(5))/2,Ps=1/Ki,Rh=[new W(-Ki,Ps,0),new W(Ki,Ps,0),new W(-Ps,0,Ki),new W(Ps,0,Ki),new W(0,Ki,-Ps),new W(0,Ki,Ps),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],kg=new W;class Ch{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=kg}=r;Fo=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fo,Oo,Bo),this._renderer.xr.enabled=ko,t.scissorTest=!1,da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fo=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:Lr,format:Bn,colorSpace:Bs,depthBuffer:!1},s=Ph(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ph(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hg(r)),this._blurMaterial=Gg(r,t,e)}return s}_compileMaterial(t){const e=new he(this._lodPlanes[0],t);this._renderer.compile(e,zo)}_sceneToCubeUV(t,e,n,s,r){const l=new Rn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Ah),f.toneMapping=Ii,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const _=new sn({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new he(new Ln,_);let m=!1;const y=t.background;y?y.isColor&&(_.color.copy(y),t.background=null,m=!0):(_.color.copy(Ah),m=!0);for(let b=0;b<6;b++){const M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));const I=this._cubeSize;da(s,M*I,b>2?I:0,I,I),f.setRenderTarget(s),m&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Fs||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new he(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;da(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,zo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Rh[(s-r-1)%Rh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new he(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ji-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):Ji;g>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ji}`);const m=[];let y=0;for(let F=0;F<Ji;++F){const B=F/_,w=Math.exp(-B*B/2);m.push(w),F===0?y+=w:F<g&&(y+=2*w)}for(let F=0;F<m.length;F++)m[F]=m[F]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:b}=this;u.dTheta.value=p,u.mipInt.value=b-n;const M=this._sizeLods[s],I=3*M*(s>b-Is?s-b+Is:0),L=4*(this._cubeSize-M);da(e,I,L,3*M,2*M),l.setRenderTarget(e),l.render(f,zo)}}function Hg(i){const t=[],e=[],n=[];let s=i;const r=i-Is+1+Th.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Is?l=Th[a-i+Is-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,_=3,g=2,m=1,y=new Float32Array(_*p*d),b=new Float32Array(g*p*d),M=new Float32Array(m*p*d);for(let L=0;L<d;L++){const F=L%3*2/3-1,B=L>2?0:-1,w=[F,B,0,F+2/3,B,0,F+2/3,B+1,0,F,B,0,F+2/3,B+1,0,F,B+1,0];y.set(w,_*p*L),b.set(u,g*p*L);const E=[L,L,L,L,L,L];M.set(E,m*p*L)}const I=new Ce;I.setAttribute("position",new Ae(y,_)),I.setAttribute("uv",new Ae(b,g)),I.setAttribute("faceIndex",new Ae(M,m)),t.push(I),s>Is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ph(i,t,e){const n=new rs(i,t,e);return n.texture.mapping=$a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Gg(i,t,e){const n=new Float32Array(Ji),s=new W(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ih(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Lh(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ec(){return`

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
	`}function Vg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ll||l===cl,h=l===Fs||l===Os;if(c||h){let f=t.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Ch(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ch(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Wg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xg(i,t,e,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(f){const u=[],d=f.index,p=f.attributes.position;let _=0;if(d!==null){const y=d.array;_=d.version;for(let b=0,M=y.length;b<M;b+=3){const I=y[b+0],L=y[b+1],F=y[b+2];u.push(I,L,L,F,F,I)}}else if(p!==void 0){const y=p.array;_=p.version;for(let b=0,M=y.length/3-1;b<M;b+=3){const I=b+0,L=b+1,F=b+2;u.push(I,L,L,F,F,I)}}else return;const g=new(Tf(u)?Lf:If)(u,1);g.version=_;const m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function qg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function f(u,d,p,_){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/a,d[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,_,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*_[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function $g(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yg(i,t,e){const n=new WeakMap,s=new Oe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let E=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",E)};var d=E;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let I=o.attributes.position.count*M,L=1;I>t.maxTextureSize&&(L=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const F=new Float32Array(I*L*4*f),B=new Af(F,I,L,f);B.type=Kn,B.needsUpdate=!0;const w=M*4;for(let x=0;x<f;x++){const v=m[x],T=y[x],A=b[x],P=I*L*4*x;for(let U=0;U<v.count;U++){const H=U*w;p===!0&&(s.fromBufferAttribute(v,U),F[P+H+0]=s.x,F[P+H+1]=s.y,F[P+H+2]=s.z,F[P+H+3]=0),_===!0&&(s.fromBufferAttribute(T,U),F[P+H+4]=s.x,F[P+H+5]=s.y,F[P+H+6]=s.z,F[P+H+7]=0),g===!0&&(s.fromBufferAttribute(A,U),F[P+H+8]=s.x,F[P+H+9]=s.y,F[P+H+10]=s.z,F[P+H+11]=A.itemSize===4?s.w:1)}}u={count:f,texture:B,size:new Lt(I,L)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Kg(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const jf=new Je,Dh=new Ff(1,1),Jf=new Af,Qf=new Nd,tu=new Nf,Uh=[],Nh=[],zh=new Float32Array(16),Fh=new Float32Array(9),Oh=new Float32Array(4);function qs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Uh[s];if(r===void 0&&(r=new Float32Array(s),Uh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ja(i,t){let e=Nh[t];e===void 0&&(e=new Int32Array(t),Nh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function Jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function Qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function t1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Oh.set(n),i.uniformMatrix2fv(this.addr,!1,Oh),qe(e,n)}}function e1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Fh.set(n),i.uniformMatrix3fv(this.addr,!1,Fh),qe(e,n)}}function n1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;zh.set(n),i.uniformMatrix4fv(this.addr,!1,zh),qe(e,n)}}function i1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function s1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function r1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function a1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function o1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function l1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function c1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function h1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function f1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dh.compareFunction=wf,r=Dh):r=jf,e.setTexture2D(t||r,s)}function u1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qf,s)}function d1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tu,s)}function p1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jf,s)}function m1(i){switch(i){case 5126:return Zg;case 35664:return jg;case 35665:return Jg;case 35666:return Qg;case 35674:return t1;case 35675:return e1;case 35676:return n1;case 5124:case 35670:return i1;case 35667:case 35671:return s1;case 35668:case 35672:return r1;case 35669:case 35673:return a1;case 5125:return o1;case 36294:return l1;case 36295:return c1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return p1}}function g1(i,t){i.uniform1fv(this.addr,t)}function x1(i,t){const e=qs(t,this.size,2);i.uniform2fv(this.addr,e)}function v1(i,t){const e=qs(t,this.size,3);i.uniform3fv(this.addr,e)}function _1(i,t){const e=qs(t,this.size,4);i.uniform4fv(this.addr,e)}function M1(i,t){const e=qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function y1(i,t){const e=qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b1(i,t){const e=qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function S1(i,t){i.uniform1iv(this.addr,t)}function E1(i,t){i.uniform2iv(this.addr,t)}function w1(i,t){i.uniform3iv(this.addr,t)}function T1(i,t){i.uniform4iv(this.addr,t)}function A1(i,t){i.uniform1uiv(this.addr,t)}function R1(i,t){i.uniform2uiv(this.addr,t)}function C1(i,t){i.uniform3uiv(this.addr,t)}function P1(i,t){i.uniform4uiv(this.addr,t)}function I1(i,t,e){const n=this.cache,s=t.length,r=ja(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||jf,r[a])}function L1(i,t,e){const n=this.cache,s=t.length,r=ja(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qf,r[a])}function D1(i,t,e){const n=this.cache,s=t.length,r=ja(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||tu,r[a])}function U1(i,t,e){const n=this.cache,s=t.length,r=ja(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jf,r[a])}function N1(i){switch(i){case 5126:return g1;case 35664:return x1;case 35665:return v1;case 35666:return _1;case 35674:return M1;case 35675:return y1;case 35676:return b1;case 5124:case 35670:return S1;case 35667:case 35671:return E1;case 35668:case 35672:return w1;case 35669:case 35673:return T1;case 5125:return A1;case 36294:return R1;case 36295:return C1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return U1}}class z1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m1(e.type)}}class F1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N1(e.type)}}class O1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ho=/(\w+)(\])?(\[|\.)?/g;function Bh(i,t){i.seq.push(t),i.map[t.id]=t}function B1(i,t,e){const n=i.name,s=n.length;for(Ho.lastIndex=0;;){const r=Ho.exec(n),a=Ho.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bh(e,c===void 0?new z1(o,i,t):new F1(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new O1(o),Bh(e,f)),e=f}}}class Ta{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);B1(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function kh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const k1=37297;let H1=0;function G1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Hh=new te;function V1(i){pe._getMatrix(Hh,pe.workingColorSpace,i);const t=`mat3( ${Hh.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Fa:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+G1(i.getShaderSource(t),o)}else return r}function W1(i,t){const e=V1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function X1(i,t){let e;switch(t){case hd:e="Linear";break;case fd:e="Reinhard";break;case ud:e="Cineon";break;case dd:e="ACESFilmic";break;case md:e="AgX";break;case gf:e="Neutral";break;case pd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const pa=new W;function q1(){pe.getLuminanceCoefficients(pa);const i=pa.x.toFixed(4),t=pa.y.toFixed(4),e=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function Y1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function K1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ar(i){return i!==""}function Vh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Z1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(i){return i.replace(Z1,J1)}const j1=new Map;function J1(i,t){let e=ne[t];if(e===void 0){const n=j1.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wl(e)}const Q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(i){return i.replace(Q1,tx)}function tx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ex(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===mf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function nx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fs:case Os:t="ENVMAP_TYPE_CUBE";break;case $a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ix(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Os&&(t="ENVMAP_MODE_REFRACTION"),t}function sx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qa:t="ENVMAP_BLENDING_MULTIPLY";break;case ld:t="ENVMAP_BLENDING_MIX";break;case cd:t="ENVMAP_BLENDING_ADD";break}return t}function rx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ax(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=ex(e),c=nx(e),h=ix(e),f=sx(e),u=rx(e),d=$1(e),p=Y1(r),_=s.createProgram();let g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ar).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ar).join(`
`),m.length>0&&(m+=`
`)):(g=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),m=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?ne.tonemapping_pars_fragment:"",e.toneMapping!==Ii?X1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,W1("linearToOutputTexel",e.outputColorSpace),q1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),a=Wl(a),a=Vh(a,e),a=Wh(a,e),o=Wl(o),o=Vh(o,e),o=Wh(o,e),a=Xh(a),o=Xh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=y+g+a,M=y+m+o,I=kh(s,s.VERTEX_SHADER,b),L=kh(s,s.FRAGMENT_SHADER,M);s.attachShader(_,I),s.attachShader(_,L),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function F(x){if(i.debug.checkShaderErrors){const v=s.getProgramInfoLog(_)||"",T=s.getShaderInfoLog(I)||"",A=s.getShaderInfoLog(L)||"",P=v.trim(),U=T.trim(),H=A.trim();let k=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,I,L);else{const Z=Gh(s,I,"vertex"),_t=Gh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+P+`
`+Z+`
`+_t)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||H==="")&&(z=!1);z&&(x.diagnostics={runnable:k,programLog:P,vertexShader:{log:U,prefix:g},fragmentShader:{log:H,prefix:m}})}s.deleteShader(I),s.deleteShader(L),B=new Ta(s,_),w=K1(s,_)}let B;this.getUniforms=function(){return B===void 0&&F(this),B};let w;this.getAttributes=function(){return w===void 0&&F(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,k1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=L,this}let ox=0;class lx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new cx(t),e.set(t,n)),n}}class cx{constructor(t){this.id=ox++,this.code=t,this.usedTimes=0}}function hx(i,t,e,n,s,r,a){const o=new Cf,l=new lx,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,E,x,v,T){const A=v.fog,P=T.geometry,U=w.isMeshStandardMaterial?v.environment:null,H=(w.isMeshStandardMaterial?e:t).get(w.envMap||U),k=H&&H.mapping===$a?H.image.height:null,z=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const Z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,_t=Z!==void 0?Z.length:0;let Nt=0;P.morphAttributes.position!==void 0&&(Nt=1),P.morphAttributes.normal!==void 0&&(Nt=2),P.morphAttributes.color!==void 0&&(Nt=3);let Gt,Jt,Zt,at;if(z){const se=Xn[z];Gt=se.vertexShader,Jt=se.fragmentShader}else Gt=w.vertexShader,Jt=w.fragmentShader,l.update(w),Zt=l.getVertexShaderID(w),at=l.getFragmentShaderID(w);const pt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Tt=T.isInstancedMesh===!0,It=T.isBatchedMesh===!0,Wt=!!w.map,ee=!!w.matcap,O=!!H,vt=!!w.aoMap,ft=!!w.lightMap,ut=!!w.bumpMap,ht=!!w.normalMap,D=!!w.displacementMap,$=!!w.emissiveMap,X=!!w.metalnessMap,et=!!w.roughnessMap,st=w.anisotropy>0,R=w.clearcoat>0,S=w.dispersion>0,G=w.iridescence>0,q=w.sheen>0,tt=w.transmission>0,Y=st&&!!w.anisotropyMap,Mt=R&&!!w.clearcoatMap,ct=R&&!!w.clearcoatNormalMap,J=R&&!!w.clearcoatRoughnessMap,ot=G&&!!w.iridescenceMap,Q=G&&!!w.iridescenceThicknessMap,lt=q&&!!w.sheenColorMap,Rt=q&&!!w.sheenRoughnessMap,Ct=!!w.specularMap,Et=!!w.specularColorMap,bt=!!w.specularIntensityMap,V=tt&&!!w.transmissionMap,mt=tt&&!!w.thicknessMap,dt=!!w.gradientMap,Dt=!!w.alphaMap,xt=w.alphaTest>0,rt=!!w.alphaHash,Ft=!!w.extensions;let Vt=Ii;w.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Vt=i.toneMapping);const fe={shaderID:z,shaderType:w.type,shaderName:w.name,vertexShader:Gt,fragmentShader:Jt,defines:w.defines,customVertexShaderID:Zt,customFragmentShaderID:at,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:It,batchingColor:It&&T._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&T.instanceColor!==null,instancingMorph:Tt&&T.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Bs,alphaToCoverage:!!w.alphaToCoverage,map:Wt,matcap:ee,envMap:O,envMapMode:O&&H.mapping,envMapCubeUVHeight:k,aoMap:vt,lightMap:ft,bumpMap:ut,normalMap:ht,displacementMap:u&&D,emissiveMap:$,normalMapObjectSpace:ht&&w.normalMapType===_d,normalMapTangentSpace:ht&&w.normalMapType===dc,metalnessMap:X,roughnessMap:et,anisotropy:st,anisotropyMap:Y,clearcoat:R,clearcoatMap:Mt,clearcoatNormalMap:ct,clearcoatRoughnessMap:J,dispersion:S,iridescence:G,iridescenceMap:ot,iridescenceThicknessMap:Q,sheen:q,sheenColorMap:lt,sheenRoughnessMap:Rt,specularMap:Ct,specularColorMap:Et,specularIntensityMap:bt,transmission:tt,transmissionMap:V,thicknessMap:mt,gradientMap:dt,opaque:w.transparent===!1&&w.blending===Ds&&w.alphaToCoverage===!1,alphaMap:Dt,alphaTest:xt,alphaHash:rt,combine:w.combine,mapUv:Wt&&_(w.map.channel),aoMapUv:vt&&_(w.aoMap.channel),lightMapUv:ft&&_(w.lightMap.channel),bumpMapUv:ut&&_(w.bumpMap.channel),normalMapUv:ht&&_(w.normalMap.channel),displacementMapUv:D&&_(w.displacementMap.channel),emissiveMapUv:$&&_(w.emissiveMap.channel),metalnessMapUv:X&&_(w.metalnessMap.channel),roughnessMapUv:et&&_(w.roughnessMap.channel),anisotropyMapUv:Y&&_(w.anisotropyMap.channel),clearcoatMapUv:Mt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:ct&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&_(w.sheenRoughnessMap.channel),specularMapUv:Ct&&_(w.specularMap.channel),specularColorMapUv:Et&&_(w.specularColorMap.channel),specularIntensityMapUv:bt&&_(w.specularIntensityMap.channel),transmissionMapUv:V&&_(w.transmissionMap.channel),thicknessMapUv:mt&&_(w.thicknessMap.channel),alphaMapUv:Dt&&_(w.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ht||st),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!P.attributes.uv&&(Wt||Dt),fog:!!A,useFog:w.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:T.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Nt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Wt&&w.map.isVideoTexture===!0&&pe.getTransfer(w.map.colorSpace)===be,decodeVideoTextureEmissive:$&&w.emissiveMap.isVideoTexture===!0&&pe.getTransfer(w.emissiveMap.colorSpace)===be,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===en,flipSided:w.side===cn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ft&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&w.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function m(w){const E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(const x in w.defines)E.push(x),E.push(w.defines[x]);return w.isRawShaderMaterial===!1&&(y(E,w),b(E,w),E.push(i.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function y(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function b(w,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){const E=p[w.type];let x;if(E){const v=Xn[E];x=Yd.clone(v.uniforms)}else x=w.uniforms;return x}function I(w,E){let x;for(let v=0,T=h.length;v<T;v++){const A=h[v];if(A.cacheKey===E){x=A,++x.usedTimes;break}}return x===void 0&&(x=new ax(i,E,w,r),h.push(x)),x}function L(w){if(--w.usedTimes===0){const E=h.indexOf(w);h[E]=h[h.length-1],h.pop(),w.destroy()}}function F(w){l.remove(w)}function B(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:M,acquireProgram:I,releaseProgram:L,releaseShaderCache:F,programs:h,dispose:B}}function fx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ux(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,d,p,_,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:_,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=_,m.group=g),t++,m}function o(f,u,d,p,_,g){const m=a(f,u,d,p,_,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(f,u,d,p,_,g){const m=a(f,u,d,p,_,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,u){e.length>1&&e.sort(f||ux),n.length>1&&n.sort(u||$h),s.length>1&&s.sort(u||$h)}function h(){for(let f=t,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function dx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Yh,i.set(n,[a])):s>=r.length?(a=new Yh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function px(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Ht};break;case"SpotLight":e={position:new W,direction:new W,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function mx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let gx=0;function xx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vx(i){const t=new px,e=mx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const s=new W,r=new ve,a=new ve;function o(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,y=0,b=0,M=0,I=0,L=0,F=0;c.sort(xx);for(let w=0,E=c.length;w<E;w++){const x=c[w],v=x.color,T=x.intensity,A=x.distance,P=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)h+=v.r*T,f+=v.g*T,u+=v.b*T;else if(x.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(x.sh.coefficients[U],T);F++}else if(x.isDirectionalLight){const U=t.get(x);if(U.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){const H=x.shadow,k=e.get(x);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=x.shadow.matrix,y++}n.directional[d]=U,d++}else if(x.isSpotLight){const U=t.get(x);U.position.setFromMatrixPosition(x.matrixWorld),U.color.copy(v).multiplyScalar(T),U.distance=A,U.coneCos=Math.cos(x.angle),U.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),U.decay=x.decay,n.spot[_]=U;const H=x.shadow;if(x.map&&(n.spotLightMap[I]=x.map,I++,H.updateMatrices(x),x.castShadow&&L++),n.spotLightMatrix[_]=H.matrix,x.castShadow){const k=e.get(x);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=P,M++}_++}else if(x.isRectAreaLight){const U=t.get(x);U.color.copy(v).multiplyScalar(T),U.halfWidth.set(x.width*.5,0,0),U.halfHeight.set(0,x.height*.5,0),n.rectArea[g]=U,g++}else if(x.isPointLight){const U=t.get(x);if(U.color.copy(x.color).multiplyScalar(x.intensity),U.distance=x.distance,U.decay=x.decay,x.castShadow){const H=x.shadow,k=e.get(x);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,k.shadowCameraNear=H.camera.near,k.shadowCameraFar=H.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=P,n.pointShadowMatrix[p]=x.shadow.matrix,b++}n.point[p]=U,p++}else if(x.isHemisphereLight){const U=t.get(x);U.skyColor.copy(x.color).multiplyScalar(T),U.groundColor.copy(x.groundColor).multiplyScalar(T),n.hemi[m]=U,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const B=n.hash;(B.directionalLength!==d||B.pointLength!==p||B.spotLength!==_||B.rectAreaLength!==g||B.hemiLength!==m||B.numDirectionalShadows!==y||B.numPointShadows!==b||B.numSpotShadows!==M||B.numSpotMaps!==I||B.numLightProbes!==F)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+I-L,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=F,B.directionalLength=d,B.pointLength=p,B.spotLength=_,B.rectAreaLength=g,B.hemiLength=m,B.numDirectionalShadows=y,B.numPointShadows=b,B.numSpotShadows=M,B.numSpotMaps=I,B.numLightProbes=F,n.version=gx++)}function l(c,h){let f=0,u=0,d=0,p=0,_=0;const g=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const b=c[m];if(b.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(b.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(b.isRectAreaLight){const M=n.rectArea[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),p++}else if(b.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function Kh(i){const t=new vx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function _x(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Kh(i),t.set(s,[o])):r>=a.length?(o=new Kh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yx=`uniform sampler2D shadow_pass;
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
}`;function bx(i,t,e){let n=new gc;const s=new Lt,r=new Lt,a=new Oe,o=new Hp({depthPacking:vd}),l=new Gp,c={},h=e.maxTextureSize,f={[zi]:cn,[cn]:zi,[en]:en},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:Mx,fragmentShader:yx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ce;p.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new he(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pf;let m=this.type;this.render=function(L,F,B){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;const w=i.getRenderTarget(),E=i.getActiveCubeFace(),x=i.getActiveMipmapLevel(),v=i.state;v.setBlending(Pi),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);const T=m!==li&&this.type===li,A=m===li&&this.type!==li;for(let P=0,U=L.length;P<U;P++){const H=L[P],k=H.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const z=k.getFrameExtents();if(s.multiply(z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,k.mapSize.y=r.y)),k.map===null||T===!0||A===!0){const _t=this.type!==li?{minFilter:bn,magFilter:bn}:{};k.map!==null&&k.map.dispose(),k.map=new rs(s.x,s.y,_t),k.map.texture.name=H.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const Z=k.getViewportCount();for(let _t=0;_t<Z;_t++){const Nt=k.getViewport(_t);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),v.viewport(a),k.updateMatrices(H,_t),n=k.getFrustum(),M(F,B,k.camera,H,this.type)}k.isPointLightShadow!==!0&&this.type===li&&y(k,B),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,E,x)};function y(L,F){const B=t.update(_);u.defines.VSM_SAMPLES!==L.blurSamples&&(u.defines.VSM_SAMPLES=L.blurSamples,d.defines.VSM_SAMPLES=L.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new rs(s.x,s.y)),u.uniforms.shadow_pass.value=L.map.texture,u.uniforms.resolution.value=L.mapSize,u.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(F,null,B,u,_,null),d.uniforms.shadow_pass.value=L.mapPass.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(F,null,B,d,_,null)}function b(L,F,B,w){let E=null;const x=B.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(x!==void 0)E=x;else if(E=B.isPointLight===!0?l:o,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){const v=E.uuid,T=F.uuid;let A=c[v];A===void 0&&(A={},c[v]=A);let P=A[T];P===void 0&&(P=E.clone(),A[T]=P,F.addEventListener("dispose",I)),E=P}if(E.visible=F.visible,E.wireframe=F.wireframe,w===li?E.side=F.shadowSide!==null?F.shadowSide:F.side:E.side=F.shadowSide!==null?F.shadowSide:f[F.side],E.alphaMap=F.alphaMap,E.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,E.map=F.map,E.clipShadows=F.clipShadows,E.clippingPlanes=F.clippingPlanes,E.clipIntersection=F.clipIntersection,E.displacementMap=F.displacementMap,E.displacementScale=F.displacementScale,E.displacementBias=F.displacementBias,E.wireframeLinewidth=F.wireframeLinewidth,E.linewidth=F.linewidth,B.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const v=i.properties.get(E);v.light=B}return E}function M(L,F,B,w,E){if(L.visible===!1)return;if(L.layers.test(F.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&E===li)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,L.matrixWorld);const T=t.update(L),A=L.material;if(Array.isArray(A)){const P=T.groups;for(let U=0,H=P.length;U<H;U++){const k=P[U],z=A[k.materialIndex];if(z&&z.visible){const Z=b(L,z,w,E);L.onBeforeShadow(i,L,F,B,T,Z,k),i.renderBufferDirect(B,null,T,Z,L,k),L.onAfterShadow(i,L,F,B,T,Z,k)}}}else if(A.visible){const P=b(L,A,w,E);L.onBeforeShadow(i,L,F,B,T,P,null),i.renderBufferDirect(B,null,T,P,L,null),L.onAfterShadow(i,L,F,B,T,P,null)}}const v=L.children;for(let T=0,A=v.length;T<A;T++)M(v[T],F,B,w,E)}function I(L){L.target.removeEventListener("dispose",I);for(const B in c){const w=c[B],E=L.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}const Sx={[el]:nl,[il]:al,[sl]:ol,[zs]:rl,[nl]:el,[al]:il,[ol]:sl,[rl]:zs};function Ex(i,t){function e(){let V=!1;const mt=new Oe;let dt=null;const Dt=new Oe(0,0,0,0);return{setMask:function(xt){dt!==xt&&!V&&(i.colorMask(xt,xt,xt,xt),dt=xt)},setLocked:function(xt){V=xt},setClear:function(xt,rt,Ft,Vt,fe){fe===!0&&(xt*=Vt,rt*=Vt,Ft*=Vt),mt.set(xt,rt,Ft,Vt),Dt.equals(mt)===!1&&(i.clearColor(xt,rt,Ft,Vt),Dt.copy(mt))},reset:function(){V=!1,dt=null,Dt.set(-1,0,0,0)}}}function n(){let V=!1,mt=!1,dt=null,Dt=null,xt=null;return{setReversed:function(rt){if(mt!==rt){const Ft=t.get("EXT_clip_control");rt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),mt=rt;const Vt=xt;xt=null,this.setClear(Vt)}},getReversed:function(){return mt},setTest:function(rt){rt?pt(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(rt){dt!==rt&&!V&&(i.depthMask(rt),dt=rt)},setFunc:function(rt){if(mt&&(rt=Sx[rt]),Dt!==rt){switch(rt){case el:i.depthFunc(i.NEVER);break;case nl:i.depthFunc(i.ALWAYS);break;case il:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case sl:i.depthFunc(i.EQUAL);break;case rl:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=rt}},setLocked:function(rt){V=rt},setClear:function(rt){xt!==rt&&(mt&&(rt=1-rt),i.clearDepth(rt),xt=rt)},reset:function(){V=!1,dt=null,Dt=null,xt=null,mt=!1}}}function s(){let V=!1,mt=null,dt=null,Dt=null,xt=null,rt=null,Ft=null,Vt=null,fe=null;return{setTest:function(se){V||(se?pt(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(se){mt!==se&&!V&&(i.stencilMask(se),mt=se)},setFunc:function(se,Sn,ze){(dt!==se||Dt!==Sn||xt!==ze)&&(i.stencilFunc(se,Sn,ze),dt=se,Dt=Sn,xt=ze)},setOp:function(se,Sn,ze){(rt!==se||Ft!==Sn||Vt!==ze)&&(i.stencilOp(se,Sn,ze),rt=se,Ft=Sn,Vt=ze)},setLocked:function(se){V=se},setClear:function(se){fe!==se&&(i.clearStencil(se),fe=se)},reset:function(){V=!1,mt=null,dt=null,Dt=null,xt=null,rt=null,Ft=null,Vt=null,fe=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,d=[],p=null,_=!1,g=null,m=null,y=null,b=null,M=null,I=null,L=null,F=new Ht(0,0,0),B=0,w=!1,E=null,x=null,v=null,T=null,A=null;const P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,H=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=H>=2);let z=null,Z={};const _t=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Gt=new Oe().fromArray(_t),Jt=new Oe().fromArray(Nt);function Zt(V,mt,dt,Dt){const xt=new Uint8Array(4),rt=i.createTexture();i.bindTexture(V,rt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<dt;Ft++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(mt+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return rt}const at={};at[i.TEXTURE_2D]=Zt(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=Zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=Zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=Zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(zs),ut(!1),ht(Wc),pt(i.CULL_FACE),vt(Pi);function pt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function gt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Tt(V,mt){return f[V]!==mt?(i.bindFramebuffer(V,mt),f[V]=mt,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=mt),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function It(V,mt){let dt=d,Dt=!1;if(V){dt=u.get(mt),dt===void 0&&(dt=[],u.set(mt,dt));const xt=V.textures;if(dt.length!==xt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,Ft=xt.length;rt<Ft;rt++)dt[rt]=i.COLOR_ATTACHMENT0+rt;dt.length=xt.length,Dt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(dt)}function Wt(V){return p!==V?(i.useProgram(V),p=V,!0):!1}const ee={[ji]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};ee[$u]=i.MIN,ee[Yu]=i.MAX;const O={[Ku]:i.ZERO,[Zu]:i.ONE,[ju]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[id]:i.SRC_ALPHA_SATURATE,[ed]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[tl]:i.ONE_MINUS_SRC_ALPHA,[nd]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[sd]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(V,mt,dt,Dt,xt,rt,Ft,Vt,fe,se){if(V===Pi){_===!0&&(gt(i.BLEND),_=!1);return}if(_===!1&&(pt(i.BLEND),_=!0),V!==Wu){if(V!==g||se!==w){if((m!==ji||M!==ji)&&(i.blendEquation(i.FUNC_ADD),m=ji,M=ji),se)switch(V){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,b=null,I=null,L=null,F.set(0,0,0),B=0,g=V,w=se}return}xt=xt||mt,rt=rt||dt,Ft=Ft||Dt,(mt!==m||xt!==M)&&(i.blendEquationSeparate(ee[mt],ee[xt]),m=mt,M=xt),(dt!==y||Dt!==b||rt!==I||Ft!==L)&&(i.blendFuncSeparate(O[dt],O[Dt],O[rt],O[Ft]),y=dt,b=Dt,I=rt,L=Ft),(Vt.equals(F)===!1||fe!==B)&&(i.blendColor(Vt.r,Vt.g,Vt.b,fe),F.copy(Vt),B=fe),g=V,w=!1}function ft(V,mt){V.side===en?gt(i.CULL_FACE):pt(i.CULL_FACE);let dt=V.side===cn;mt&&(dt=!dt),ut(dt),V.blending===Ds&&V.transparent===!1?vt(Pi):vt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);const Dt=V.stencilWrite;o.setTest(Dt),Dt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),$(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(V){E!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),E=V)}function ht(V){V!==Gu?(pt(i.CULL_FACE),V!==x&&(V===Wc?i.cullFace(i.BACK):V===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),x=V}function D(V){V!==v&&(U&&i.lineWidth(V),v=V)}function $(V,mt,dt){V?(pt(i.POLYGON_OFFSET_FILL),(T!==mt||A!==dt)&&(i.polygonOffset(mt,dt),T=mt,A=dt)):gt(i.POLYGON_OFFSET_FILL)}function X(V){V?pt(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function et(V){V===void 0&&(V=i.TEXTURE0+P-1),z!==V&&(i.activeTexture(V),z=V)}function st(V,mt,dt){dt===void 0&&(z===null?dt=i.TEXTURE0+P-1:dt=z);let Dt=Z[dt];Dt===void 0&&(Dt={type:void 0,texture:void 0},Z[dt]=Dt),(Dt.type!==V||Dt.texture!==mt)&&(z!==dt&&(i.activeTexture(dt),z=dt),i.bindTexture(V,mt||at[V]),Dt.type=V,Dt.texture=mt)}function R(){const V=Z[z];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function tt(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ot(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(V){Gt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Gt.copy(V))}function Rt(V){Jt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Jt.copy(V))}function Ct(V,mt){let dt=c.get(mt);dt===void 0&&(dt=new WeakMap,c.set(mt,dt));let Dt=dt.get(V);Dt===void 0&&(Dt=i.getUniformBlockIndex(mt,V.name),dt.set(V,Dt))}function Et(V,mt){const Dt=c.get(mt).get(V);l.get(mt)!==Dt&&(i.uniformBlockBinding(mt,Dt,V.__bindingPointIndex),l.set(mt,Dt))}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},z=null,Z={},f={},u=new WeakMap,d=[],p=null,_=!1,g=null,m=null,y=null,b=null,M=null,I=null,L=null,F=new Ht(0,0,0),B=0,w=!1,E=null,x=null,v=null,T=null,A=null,Gt.set(0,0,i.canvas.width,i.canvas.height),Jt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:gt,bindFramebuffer:Tt,drawBuffers:It,useProgram:Wt,setBlending:vt,setMaterial:ft,setFlipSided:ut,setCullFace:ht,setLineWidth:D,setPolygonOffset:$,setScissorTest:X,activeTexture:et,bindTexture:st,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:ot,texImage3D:Q,updateUBOMapping:Ct,uniformBlockBinding:Et,texStorage2D:ct,texStorage3D:J,texSubImage2D:q,texSubImage3D:tt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Mt,scissor:lt,viewport:Rt,reset:bt}}function wx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,S){return d?new OffscreenCanvas(R,S):Sr("canvas")}function _(R,S,G){let q=1;const tt=st(R);if((tt.width>G||tt.height>G)&&(q=G/Math.max(tt.width,tt.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Y=Math.floor(q*tt.width),Mt=Math.floor(q*tt.height);f===void 0&&(f=p(Y,Mt));const ct=S?p(Y,Mt):f;return ct.width=Y,ct.height=Mt,ct.getContext("2d").drawImage(R,0,0,Y,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+Mt+")."),ct}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,S,G,q,tt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=S;if(S===i.RED&&(G===i.FLOAT&&(Y=i.R32F),G===i.HALF_FLOAT&&(Y=i.R16F),G===i.UNSIGNED_BYTE&&(Y=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.R8UI),G===i.UNSIGNED_SHORT&&(Y=i.R16UI),G===i.UNSIGNED_INT&&(Y=i.R32UI),G===i.BYTE&&(Y=i.R8I),G===i.SHORT&&(Y=i.R16I),G===i.INT&&(Y=i.R32I)),S===i.RG&&(G===i.FLOAT&&(Y=i.RG32F),G===i.HALF_FLOAT&&(Y=i.RG16F),G===i.UNSIGNED_BYTE&&(Y=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RG8UI),G===i.UNSIGNED_SHORT&&(Y=i.RG16UI),G===i.UNSIGNED_INT&&(Y=i.RG32UI),G===i.BYTE&&(Y=i.RG8I),G===i.SHORT&&(Y=i.RG16I),G===i.INT&&(Y=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),G===i.UNSIGNED_INT&&(Y=i.RGB32UI),G===i.BYTE&&(Y=i.RGB8I),G===i.SHORT&&(Y=i.RGB16I),G===i.INT&&(Y=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),G===i.UNSIGNED_INT&&(Y=i.RGBA32UI),G===i.BYTE&&(Y=i.RGBA8I),G===i.SHORT&&(Y=i.RGBA16I),G===i.INT&&(Y=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),S===i.RGBA){const Mt=tt?Fa:pe.getTransfer(q);G===i.FLOAT&&(Y=i.RGBA32F),G===i.HALF_FLOAT&&(Y=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Y=Mt===be?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(R,S){let G;return R?S===null||S===ss||S===Mr?G=i.DEPTH24_STENCIL8:S===Kn?G=i.DEPTH32F_STENCIL8:S===_r&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ss||S===Mr?G=i.DEPTH_COMPONENT24:S===Kn?G=i.DEPTH_COMPONENT32F:S===_r&&(G=i.DEPTH_COMPONENT16),G}function I(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==bn&&R.minFilter!==Yn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function L(R){const S=R.target;S.removeEventListener("dispose",L),B(S),S.isVideoTexture&&h.delete(S)}function F(R){const S=R.target;S.removeEventListener("dispose",F),E(S)}function B(R){const S=n.get(R);if(S.__webglInit===void 0)return;const G=R.source,q=u.get(G);if(q){const tt=q[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(R),Object.keys(q).length===0&&u.delete(G)}n.remove(R)}function w(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const G=R.source,q=u.get(G);delete q[S.__cacheKey],a.memory.textures--}function E(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let tt=0;tt<S.__webglFramebuffer[q].length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[q][tt]);else i.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)i.deleteFramebuffer(S.__webglFramebuffer[q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=R.textures;for(let q=0,tt=G.length;q<tt;q++){const Y=n.get(G[q]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(G[q])}n.remove(R)}let x=0;function v(){x=0}function T(){const R=x;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),x+=1,R}function A(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function P(R,S){const G=n.get(R);if(R.isVideoTexture&&X(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){const q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{at(G,R,S);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function U(R,S){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){at(G,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function H(R,S){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){at(G,R,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function k(R,S){const G=n.get(R);if(R.version>0&&G.__version!==R.version){pt(G,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}const z={[za]:i.REPEAT,[ts]:i.CLAMP_TO_EDGE,[hl]:i.MIRRORED_REPEAT},Z={[bn]:i.NEAREST,[gd]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[ro]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},_t={[Md]:i.NEVER,[Td]:i.ALWAYS,[yd]:i.LESS,[wf]:i.LEQUAL,[bd]:i.EQUAL,[wd]:i.GEQUAL,[Sd]:i.GREATER,[Ed]:i.NOTEQUAL};function Nt(R,S){if(S.type===Kn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Yn||S.magFilter===ro||S.magFilter===Gr||S.magFilter===es||S.minFilter===Yn||S.minFilter===ro||S.minFilter===Gr||S.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,z[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,z[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,z[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Z[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Z[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,_t[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===bn||S.minFilter!==Gr&&S.minFilter!==es||S.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Gt(R,S){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L));const q=S.source;let tt=u.get(q);tt===void 0&&(tt={},u.set(q,tt));const Y=A(S);if(Y!==R.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[Y].usedTimes++;const Mt=tt[R.__cacheKey];Mt!==void 0&&(tt[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&w(S)),R.__cacheKey=Y,R.__webglTexture=tt[Y].texture}return G}function Jt(R,S,G){return Math.floor(Math.floor(R/G)/S)}function Zt(R,S,G,q){const Y=R.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,q,S.data);else{Y.sort((Q,lt)=>Q.start-lt.start);let Mt=0;for(let Q=1;Q<Y.length;Q++){const lt=Y[Mt],Rt=Y[Q],Ct=lt.start+lt.count,Et=Jt(Rt.start,S.width,4),bt=Jt(lt.start,S.width,4);Rt.start<=Ct+1&&Et===bt&&Jt(Rt.start+Rt.count-1,S.width,4)===Et?lt.count=Math.max(lt.count,Rt.start+Rt.count-lt.start):(++Mt,Y[Mt]=Rt)}Y.length=Mt+1;const ct=i.getParameter(i.UNPACK_ROW_LENGTH),J=i.getParameter(i.UNPACK_SKIP_PIXELS),ot=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Q=0,lt=Y.length;Q<lt;Q++){const Rt=Y[Q],Ct=Math.floor(Rt.start/4),Et=Math.ceil(Rt.count/4),bt=Ct%S.width,V=Math.floor(Ct/S.width),mt=Et,dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,bt,V,mt,dt,G,q,S.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,J),i.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function at(R,S,G){let q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=i.TEXTURE_3D);const tt=Gt(R,S),Y=S.source;e.bindTexture(q,R.__webglTexture,i.TEXTURE0+G);const Mt=n.get(Y);if(Y.version!==Mt.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);const ct=pe.getPrimaries(pe.workingColorSpace),J=S.colorSpace===di?null:pe.getPrimaries(S.colorSpace),ot=S.colorSpace===di||ct===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Q=_(S.image,!1,s.maxTextureSize);Q=et(S,Q);const lt=r.convert(S.format,S.colorSpace),Rt=r.convert(S.type);let Ct=b(S.internalFormat,lt,Rt,S.colorSpace,S.isVideoTexture);Nt(q,S);let Et;const bt=S.mipmaps,V=S.isVideoTexture!==!0,mt=Mt.__version===void 0||tt===!0,dt=Y.dataReady,Dt=I(S,Q);if(S.isDepthTexture)Ct=M(S.format===br,S.type),mt&&(V?e.texStorage2D(i.TEXTURE_2D,1,Ct,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,Ct,Q.width,Q.height,0,lt,Rt,null));else if(S.isDataTexture)if(bt.length>0){V&&mt&&e.texStorage2D(i.TEXTURE_2D,Dt,Ct,bt[0].width,bt[0].height);for(let xt=0,rt=bt.length;xt<rt;xt++)Et=bt[xt],V?dt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Et.width,Et.height,lt,Rt,Et.data):e.texImage2D(i.TEXTURE_2D,xt,Ct,Et.width,Et.height,0,lt,Rt,Et.data);S.generateMipmaps=!1}else V?(mt&&e.texStorage2D(i.TEXTURE_2D,Dt,Ct,Q.width,Q.height),dt&&Zt(S,Q,lt,Rt)):e.texImage2D(i.TEXTURE_2D,0,Ct,Q.width,Q.height,0,lt,Rt,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){V&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Ct,bt[0].width,bt[0].height,Q.depth);for(let xt=0,rt=bt.length;xt<rt;xt++)if(Et=bt[xt],S.format!==Bn)if(lt!==null)if(V){if(dt)if(S.layerUpdates.size>0){const Ft=wh(Et.width,Et.height,S.format,S.type);for(const Vt of S.layerUpdates){const fe=Et.data.subarray(Vt*Ft/Et.data.BYTES_PER_ELEMENT,(Vt+1)*Ft/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Vt,Et.width,Et.height,1,lt,fe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Et.width,Et.height,Q.depth,lt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Ct,Et.width,Et.height,Q.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Et.width,Et.height,Q.depth,lt,Rt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Ct,Et.width,Et.height,Q.depth,0,lt,Rt,Et.data)}else{V&&mt&&e.texStorage2D(i.TEXTURE_2D,Dt,Ct,bt[0].width,bt[0].height);for(let xt=0,rt=bt.length;xt<rt;xt++)Et=bt[xt],S.format!==Bn?lt!==null?V?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,Et.width,Et.height,lt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Ct,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?dt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Et.width,Et.height,lt,Rt,Et.data):e.texImage2D(i.TEXTURE_2D,xt,Ct,Et.width,Et.height,0,lt,Rt,Et.data)}else if(S.isDataArrayTexture)if(V){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Ct,Q.width,Q.height,Q.depth),dt)if(S.layerUpdates.size>0){const xt=wh(Q.width,Q.height,S.format,S.type);for(const rt of S.layerUpdates){const Ft=Q.data.subarray(rt*xt/Q.data.BYTES_PER_ELEMENT,(rt+1)*xt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,Q.width,Q.height,1,lt,Rt,Ft)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,lt,Rt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,Q.width,Q.height,Q.depth,0,lt,Rt,Q.data);else if(S.isData3DTexture)V?(mt&&e.texStorage3D(i.TEXTURE_3D,Dt,Ct,Q.width,Q.height,Q.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,lt,Rt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,Q.width,Q.height,Q.depth,0,lt,Rt,Q.data);else if(S.isFramebufferTexture){if(mt)if(V)e.texStorage2D(i.TEXTURE_2D,Dt,Ct,Q.width,Q.height);else{let xt=Q.width,rt=Q.height;for(let Ft=0;Ft<Dt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,Ct,xt,rt,0,lt,Rt,null),xt>>=1,rt>>=1}}else if(bt.length>0){if(V&&mt){const xt=st(bt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,Ct,xt.width,xt.height)}for(let xt=0,rt=bt.length;xt<rt;xt++)Et=bt[xt],V?dt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,lt,Rt,Et):e.texImage2D(i.TEXTURE_2D,xt,Ct,lt,Rt,Et);S.generateMipmaps=!1}else if(V){if(mt){const xt=st(Q);e.texStorage2D(i.TEXTURE_2D,Dt,Ct,xt.width,xt.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,Rt,Q)}else e.texImage2D(i.TEXTURE_2D,0,Ct,lt,Rt,Q);g(S)&&m(q),Mt.__version=Y.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function pt(R,S,G){if(S.image.length!==6)return;const q=Gt(R,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);const Y=n.get(tt);if(tt.version!==Y.__version||q===!0){e.activeTexture(i.TEXTURE0+G);const Mt=pe.getPrimaries(pe.workingColorSpace),ct=S.colorSpace===di?null:pe.getPrimaries(S.colorSpace),J=S.colorSpace===di||Mt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ot=S.isCompressedTexture||S.image[0].isCompressedTexture,Q=S.image[0]&&S.image[0].isDataTexture,lt=[];for(let rt=0;rt<6;rt++)!ot&&!Q?lt[rt]=_(S.image[rt],!0,s.maxCubemapSize):lt[rt]=Q?S.image[rt].image:S.image[rt],lt[rt]=et(S,lt[rt]);const Rt=lt[0],Ct=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),bt=b(S.internalFormat,Ct,Et,S.colorSpace),V=S.isVideoTexture!==!0,mt=Y.__version===void 0||q===!0,dt=tt.dataReady;let Dt=I(S,Rt);Nt(i.TEXTURE_CUBE_MAP,S);let xt;if(ot){V&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,bt,Rt.width,Rt.height);for(let rt=0;rt<6;rt++){xt=lt[rt].mipmaps;for(let Ft=0;Ft<xt.length;Ft++){const Vt=xt[Ft];S.format!==Bn?Ct!==null?V?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,0,0,Vt.width,Vt.height,Ct,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,bt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,0,0,Vt.width,Vt.height,Ct,Et,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,bt,Vt.width,Vt.height,0,Ct,Et,Vt.data)}}}else{if(xt=S.mipmaps,V&&mt){xt.length>0&&Dt++;const rt=st(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,bt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Q){V?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,lt[rt].width,lt[rt].height,Ct,Et,lt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,bt,lt[rt].width,lt[rt].height,0,Ct,Et,lt[rt].data);for(let Ft=0;Ft<xt.length;Ft++){const fe=xt[Ft].image[rt].image;V?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,0,0,fe.width,fe.height,Ct,Et,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,bt,fe.width,fe.height,0,Ct,Et,fe.data)}}else{V?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ct,Et,lt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,bt,Ct,Et,lt[rt]);for(let Ft=0;Ft<xt.length;Ft++){const Vt=xt[Ft];V?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,0,0,Ct,Et,Vt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,bt,Ct,Et,Vt.image[rt])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),Y.__version=tt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function gt(R,S,G,q,tt,Y){const Mt=r.convert(G.format,G.colorSpace),ct=r.convert(G.type),J=b(G.internalFormat,Mt,ct,G.colorSpace),ot=n.get(S),Q=n.get(G);if(Q.__renderTarget=S,!ot.__hasExternalTextures){const lt=Math.max(1,S.width>>Y),Rt=Math.max(1,S.height>>Y);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,J,lt,Rt,S.depth,0,Mt,ct,null):e.texImage2D(tt,Y,J,lt,Rt,0,Mt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),$(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,tt,Q.__webglTexture,0,D(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,tt,Q.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(R,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const q=S.depthTexture,tt=q&&q.isDepthTexture?q.type:null,Y=M(S.stencilBuffer,tt),Mt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=D(S);$(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,Y,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,Y,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Y,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,R)}else{const q=S.textures;for(let tt=0;tt<q.length;tt++){const Y=q[tt],Mt=r.convert(Y.format,Y.colorSpace),ct=r.convert(Y.type),J=b(Y.internalFormat,Mt,ct,Y.colorSpace),ot=D(S);G&&$(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,J,S.width,S.height):$(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),P(S.depthTexture,0);const tt=q.__webglTexture,Y=D(S);if(S.depthTexture.format===yr)$(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(S.depthTexture.format===br)$(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Wt(R){const S=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const q=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",tt)};q.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=q}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const q=R.texture.mipmaps;q&&q.length>0?It(S.__webglFramebuffer[0],R):It(S.__webglFramebuffer,R)}else if(G){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=i.createRenderbuffer(),Tt(S.__webglDepthbuffer[q],R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}else{const q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Tt(S.__webglDepthbuffer,R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(R,S,G){const q=n.get(R);S!==void 0&&gt(q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Wt(R)}function O(R){const S=R.texture,G=n.get(R),q=n.get(S);R.addEventListener("dispose",F);const tt=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Mt=tt.length>1;if(Mt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=S.version,a.memory.textures++),Y){G.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[ct]=[];for(let J=0;J<S.mipmaps.length;J++)G.__webglFramebuffer[ct][J]=i.createFramebuffer()}else G.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)G.__webglFramebuffer[ct]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ct=0,J=tt.length;ct<J;ct++){const ot=n.get(tt[ct]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&$(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){const J=tt[ct];G.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ct]);const ot=r.convert(J.format,J.colorSpace),Q=r.convert(J.type),lt=b(J.internalFormat,ot,Q,J.colorSpace,R.isXRRenderTarget===!0),Rt=D(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,lt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,G.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)gt(G.__webglFramebuffer[ct][J],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,J);else gt(G.__webglFramebuffer[ct],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ct=0,J=tt.length;ct<J;ct++){const ot=tt[ct],Q=n.get(ot);let lt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Q.__webglTexture),Nt(lt,ot),gt(G.__webglFramebuffer,R,ot,i.COLOR_ATTACHMENT0+ct,lt,0),g(ot)&&m(lt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ct=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,q.__webglTexture),Nt(ct,S),S.mipmaps&&S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)gt(G.__webglFramebuffer[J],R,S,i.COLOR_ATTACHMENT0,ct,J);else gt(G.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ct,0);g(S)&&m(ct),e.unbindTexture()}R.depthBuffer&&Wt(R)}function vt(R){const S=R.textures;for(let G=0,q=S.length;G<q;G++){const tt=S[G];if(g(tt)){const Y=y(R),Mt=n.get(tt).__webglTexture;e.bindTexture(Y,Mt),m(Y),e.unbindTexture()}}}const ft=[],ut=[];function ht(R){if(R.samples>0){if($(R)===!1){const S=R.textures,G=R.width,q=R.height;let tt=i.COLOR_BUFFER_BIT;const Y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(R),ct=S.length>1;if(ct)for(let ot=0;ot<S.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);const J=R.texture.mipmaps;J&&J.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let ot=0;ot<S.length;ot++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[ot]);const Q=n.get(S[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,G,q,0,0,G,q,tt,i.NEAREST),l===!0&&(ft.length=0,ut.length=0,ft.push(i.COLOR_ATTACHMENT0+ot),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ft.push(Y),ut.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let ot=0;ot<S.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[ot]);const Q=n.get(S[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function D(R){return Math.min(s.maxSamples,R.samples)}function $(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function X(R){const S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function et(R,S){const G=R.colorSpace,q=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Bs&&G!==di&&(pe.getTransfer(G)===be?(q!==Bn||tt!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function st(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=v,this.setTexture2D=P,this.setTexture2DArray=U,this.setTexture3D=H,this.setTextureCube=k,this.rebindTextures=ee,this.setupRenderTarget=O,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=$}function Tx(i,t){function e(n,s=di){let r;const a=pe.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vf)return i.BYTE;if(n===_f)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===ss)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===Lr)return i.HALF_FLOAT;if(n===bf)return i.ALPHA;if(n===Sf)return i.RGB;if(n===Bn)return i.RGBA;if(n===yr)return i.DEPTH_COMPONENT;if(n===br)return i.DEPTH_STENCIL;if(n===cc)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===Ef)return i.RG;if(n===fc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===ba||n===Sa||n===Ea||n===wa)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===ul||n===dl||n===pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vl||n===_l||n===Ml||n===yl||n===bl||n===Sl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===Dl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===zl||n===Fl||n===Ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rx=`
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

}`;class Cx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Of(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Dn({vertexShader:Ax,fragmentShader:Rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Px extends Ws{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",g=new Cx,m={},y=e.getContextAttributes();let b=null,M=null;const I=[],L=[],F=new Lt;let B=null;const w=new Rn;w.viewport=new Oe;const E=new Rn;E.viewport=new Oe;const x=[w,E],v=new jp;let T=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let pt=I[at];return pt===void 0&&(pt=new Co,I[at]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(at){let pt=I[at];return pt===void 0&&(pt=new Co,I[at]=pt),pt.getGripSpace()},this.getHand=function(at){let pt=I[at];return pt===void 0&&(pt=new Co,I[at]=pt),pt.getHandSpace()};function P(at){const pt=L.indexOf(at.inputSource);if(pt===-1)return;const gt=I[pt];gt!==void 0&&(gt.update(at.inputSource,at.frame,c||a),gt.dispatchEvent({type:at.type,data:at.inputSource}))}function U(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let at=0;at<I.length;at++){const pt=L[at];pt!==null&&(L[at]=null,I[at].disconnect(pt))}T=null,A=null,g.reset();for(const at in m)delete m[at];t.setRenderTarget(b),d=null,u=null,f=null,s=null,M=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){o=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(F),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Tt=null,It=null;y.depth&&(It=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=y.stencil?br:yr,Tt=y.stencil?Mr:ss);const Wt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new rs(u.textureWidth,u.textureHeight,{format:Bn,type:Jn,depthTexture:new Ff(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const gt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new rs(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(at){for(let pt=0;pt<at.removed.length;pt++){const gt=at.removed[pt],Tt=L.indexOf(gt);Tt>=0&&(L[Tt]=null,I[Tt].disconnect(gt))}for(let pt=0;pt<at.added.length;pt++){const gt=at.added[pt];let Tt=L.indexOf(gt);if(Tt===-1){for(let Wt=0;Wt<I.length;Wt++)if(Wt>=L.length){L.push(gt),Tt=Wt;break}else if(L[Wt]===null){L[Wt]=gt,Tt=Wt;break}if(Tt===-1)break}const It=I[Tt];It&&It.connect(gt)}}const k=new W,z=new W;function Z(at,pt,gt){k.setFromMatrixPosition(pt.matrixWorld),z.setFromMatrixPosition(gt.matrixWorld);const Tt=k.distanceTo(z),It=pt.projectionMatrix.elements,Wt=gt.projectionMatrix.elements,ee=It[14]/(It[10]-1),O=It[14]/(It[10]+1),vt=(It[9]+1)/It[5],ft=(It[9]-1)/It[5],ut=(It[8]-1)/It[0],ht=(Wt[8]+1)/Wt[0],D=ee*ut,$=ee*ht,X=Tt/(-ut+ht),et=X*-ut;if(pt.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(et),at.translateZ(X),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),It[10]===-1)at.projectionMatrix.copy(pt.projectionMatrix),at.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{const st=ee+X,R=O+X,S=D-et,G=$+(Tt-et),q=vt*O/R*st,tt=ft*O/R*st;at.projectionMatrix.makePerspective(S,G,q,tt,st,R),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function _t(at,pt){pt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(pt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let pt=at.near,gt=at.far;g.texture!==null&&(g.depthNear>0&&(pt=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),v.near=E.near=w.near=pt,v.far=E.far=w.far=gt,(T!==v.near||A!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,A=v.far),v.layers.mask=at.layers.mask|6,w.layers.mask=v.layers.mask&3,E.layers.mask=v.layers.mask&5;const Tt=at.parent,It=v.cameras;_t(v,Tt);for(let Wt=0;Wt<It.length;Wt++)_t(It[Wt],Tt);It.length===2?Z(v,w,E):v.projectionMatrix.copy(w.projectionMatrix),Nt(at,v,Tt)};function Nt(at,pt,gt){gt===null?at.matrix.copy(pt.matrixWorld):(at.matrix.copy(gt.matrixWorld),at.matrix.invert(),at.matrix.multiply(pt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(pt.projectionMatrix),at.projectionMatrixInverse.copy(pt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=Bl*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(at){l=at,u!==null&&(u.fixedFoveation=at),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=at)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)},this.getCameraTexture=function(at){return m[at]};let Gt=null;function Jt(at,pt){if(h=pt.getViewerPose(c||a),p=pt,h!==null){const gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Tt=!1;gt.length!==v.cameras.length&&(v.cameras.length=0,Tt=!0);for(let O=0;O<gt.length;O++){const vt=gt[O];let ft=null;if(d!==null)ft=d.getViewport(vt);else{const ht=f.getViewSubImage(u,vt);ft=ht.viewport,O===0&&(t.setRenderTargetTextures(M,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(M))}let ut=x[O];ut===void 0&&(ut=new Rn,ut.layers.enable(O),ut.viewport=new Oe,x[O]=ut),ut.matrix.fromArray(vt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(vt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ft.x,ft.y,ft.width,ft.height),O===0&&(v.matrix.copy(ut.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Tt===!0&&v.cameras.push(ut)}const It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const O=f.getDepthInformation(gt[0]);O&&O.isValid&&O.texture&&g.init(O,s.renderState)}if(It&&It.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let O=0;O<gt.length;O++){const vt=gt[O].camera;if(vt){let ft=m[vt];ft||(ft=new Of,m[vt]=ft);const ut=f.getCameraImage(vt);ft.sourceTexture=ut}}}}for(let gt=0;gt<I.length;gt++){const Tt=L[gt],It=I[gt];Tt!==null&&It!==void 0&&It.update(Tt,pt,c||a)}Gt&&Gt(at,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),p=null}const Zt=new Zf;Zt.setAnimationLoop(Jt),this.setAnimationLoop=function(at){Gt=at},this.dispose=function(){}}}const $i=new mn,Ix=new ve;function Lx(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Df(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,b,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),b=y.envMap,M=y.envMapRotation;b&&(g.envMap.value=b,$i.copy(M),$i.x*=-1,$i.y*=-1,$i.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),g.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler($i)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dx(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const M=b.program;n.uniformBlockBinding(y,M)}function c(y,b){let M=s[y.id];M===void 0&&(p(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",g));const I=b.program;n.updateUBOMapping(y,I);const L=t.render.frame;r[y.id]!==L&&(u(y),r[y.id]=L)}function h(y){const b=f();y.__bindingPointIndex=b;const M=i.createBuffer(),I=y.__size,L=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const b=s[y.id],M=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let L=0,F=M.length;L<F;L++){const B=Array.isArray(M[L])?M[L]:[M[L]];for(let w=0,E=B.length;w<E;w++){const x=B[w];if(d(x,L,w,I)===!0){const v=x.__offset,T=Array.isArray(x.value)?x.value:[x.value];let A=0;for(let P=0;P<T.length;P++){const U=T[P],H=_(U);typeof U=="number"||typeof U=="boolean"?(x.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,v+A,x.__data)):U.isMatrix3?(x.__data[0]=U.elements[0],x.__data[1]=U.elements[1],x.__data[2]=U.elements[2],x.__data[3]=0,x.__data[4]=U.elements[3],x.__data[5]=U.elements[4],x.__data[6]=U.elements[5],x.__data[7]=0,x.__data[8]=U.elements[6],x.__data[9]=U.elements[7],x.__data[10]=U.elements[8],x.__data[11]=0):(U.toArray(x.__data,A),A+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,b,M,I){const L=y.value,F=b+"_"+M;if(I[F]===void 0)return typeof L=="number"||typeof L=="boolean"?I[F]=L:I[F]=L.clone(),!0;{const B=I[F];if(typeof L=="number"||typeof L=="boolean"){if(B!==L)return I[F]=L,!0}else if(B.equals(L)===!1)return B.copy(L),!0}return!1}function p(y){const b=y.uniforms;let M=0;const I=16;for(let F=0,B=b.length;F<B;F++){const w=Array.isArray(b[F])?b[F]:[b[F]];for(let E=0,x=w.length;E<x;E++){const v=w[E],T=Array.isArray(v.value)?v.value:[v.value];for(let A=0,P=T.length;A<P;A++){const U=T[A],H=_(U),k=M%I,z=k%H.boundary,Z=k+z;M+=z,Z!==0&&I-Z<H.storage&&(M+=I-Z),v.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),v.__offset=M,M+=H.storage}}}const L=M%I;return L>0&&(M+=I-L),y.__size=M,y.__cache={},this}function _(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){const b=y.target;b.removeEventListener("dispose",g);const M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}class Ux{constructor(t={}){const{canvas:e=Rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let I=!1;this._outputColorSpace=dn;let L=0,F=0,B=null,w=-1,E=null;const x=new Oe,v=new Oe;let T=null;const A=new Ht(0);let P=0,U=e.width,H=e.height,k=1,z=null,Z=null;const _t=new Oe(0,0,U,H),Nt=new Oe(0,0,U,H);let Gt=!1;const Jt=new gc;let Zt=!1,at=!1;const pt=new ve,gt=new W,Tt=new Oe,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function ee(){return B===null?k:1}let O=n;function vt(C,K){return e.getContext(C,K)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rc}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),O===null){const K="webgl2";if(O=vt(K,C),O===null)throw vt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ft,ut,ht,D,$,X,et,st,R,S,G,q,tt,Y,Mt,ct,J,ot,Q,lt,Rt,Ct,Et,bt;function V(){ft=new Wg(O),ft.init(),Ct=new Tx(O,ft),ut=new Fg(O,ft,t,Ct),ht=new Ex(O,ft),ut.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),D=new $g(O),$=new fx,X=new wx(O,ft,ht,$,ut,Ct,D),et=new Bg(M),st=new Vg(M),R=new Qp(O),Et=new Ng(O,R),S=new Xg(O,R,D,Et),G=new Kg(O,S,R,D),Q=new Yg(O,ut,X),ct=new Og($),q=new hx(M,et,st,ft,ut,Et,ct),tt=new Lx(M,$),Y=new dx,Mt=new _x(ft),ot=new Ug(M,et,st,ht,G,d,l),J=new bx(M,G,ut),bt=new Dx(O,D,ut,ht),lt=new zg(O,ft,D),Rt=new qg(O,ft,D),D.programs=q.programs,M.capabilities=ut,M.extensions=ft,M.properties=$,M.renderLists=Y,M.shadowMap=J,M.state=ht,M.info=D}V();const mt=new Px(M,O);this.xr=mt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const C=ft.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ft.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(U,H,!1))},this.getSize=function(C){return C.set(U,H)},this.setSize=function(C,K,nt=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,H=K,e.width=Math.floor(C*k),e.height=Math.floor(K*k),nt===!0&&(e.style.width=C+"px",e.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(U*k,H*k).floor()},this.setDrawingBufferSize=function(C,K,nt){U=C,H=K,k=nt,e.width=Math.floor(C*nt),e.height=Math.floor(K*nt),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(x)},this.getViewport=function(C){return C.copy(_t)},this.setViewport=function(C,K,nt,it){C.isVector4?_t.set(C.x,C.y,C.z,C.w):_t.set(C,K,nt,it),ht.viewport(x.copy(_t).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(Nt)},this.setScissor=function(C,K,nt,it){C.isVector4?Nt.set(C.x,C.y,C.z,C.w):Nt.set(C,K,nt,it),ht.scissor(v.copy(Nt).multiplyScalar(k).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(C){ht.setScissorTest(Gt=C)},this.setOpaqueSort=function(C){z=C},this.setTransparentSort=function(C){Z=C},this.getClearColor=function(C){return C.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,nt=!0){let it=0;if(C){let j=!1;if(B!==null){const At=B.texture.format;j=At===uc||At===fc||At===hc}if(j){const At=B.texture.type,zt=At===Jn||At===ss||At===_r||At===Mr||At===oc||At===lc,Bt=ot.getClearColor(),Ot=ot.getClearAlpha(),Yt=Bt.r,Kt=Bt.g,Xt=Bt.b;zt?(p[0]=Yt,p[1]=Kt,p[2]=Xt,p[3]=Ot,O.clearBufferuiv(O.COLOR,0,p)):(_[0]=Yt,_[1]=Kt,_[2]=Xt,_[3]=Ot,O.clearBufferiv(O.COLOR,0,_))}else it|=O.COLOR_BUFFER_BIT}K&&(it|=O.DEPTH_BUFFER_BIT),nt&&(it|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),ot.dispose(),Y.dispose(),Mt.dispose(),$.dispose(),et.dispose(),st.dispose(),G.dispose(),Et.dispose(),bt.dispose(),q.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",ze),mt.removeEventListener("sessionend",ki),En.stop()};function dt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const C=D.autoReset,K=J.enabled,nt=J.autoUpdate,it=J.needsUpdate,j=J.type;V(),D.autoReset=C,J.enabled=K,J.autoUpdate=nt,J.needsUpdate=it,J.type=j}function xt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function rt(C){const K=C.target;K.removeEventListener("dispose",rt),Ft(K)}function Ft(C){Vt(C),$.remove(C)}function Vt(C){const K=$.get(C).programs;K!==void 0&&(K.forEach(function(nt){q.releaseProgram(nt)}),C.isShaderMaterial&&q.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,nt,it,j,At){K===null&&(K=It);const zt=j.isMesh&&j.matrixWorld.determinant()<0,Bt=zu(C,K,nt,it,j);ht.setMaterial(it,zt);let Ot=nt.index,Yt=1;if(it.wireframe===!0){if(Ot=S.getWireframeAttribute(nt),Ot===void 0)return;Yt=2}const Kt=nt.drawRange,Xt=nt.attributes.position;let oe=Kt.start*Yt,ye=(Kt.start+Kt.count)*Yt;At!==null&&(oe=Math.max(oe,At.start*Yt),ye=Math.min(ye,(At.start+At.count)*Yt)),Ot!==null?(oe=Math.max(oe,0),ye=Math.min(ye,Ot.count)):Xt!=null&&(oe=Math.max(oe,0),ye=Math.min(ye,Xt.count));const Fe=ye-oe;if(Fe<0||Fe===1/0)return;Et.setup(j,it,Bt,nt,Ot);let Re,Se=lt;if(Ot!==null&&(Re=R.get(Ot),Se=Rt,Se.setIndex(Re)),j.isMesh)it.wireframe===!0?(ht.setLineWidth(it.wireframeLinewidth*ee()),Se.setMode(O.LINES)):Se.setMode(O.TRIANGLES);else if(j.isLine){let $t=it.linewidth;$t===void 0&&($t=1),ht.setLineWidth($t*ee()),j.isLineSegments?Se.setMode(O.LINES):j.isLineLoop?Se.setMode(O.LINE_LOOP):Se.setMode(O.LINE_STRIP)}else j.isPoints?Se.setMode(O.POINTS):j.isSprite&&Se.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))Se.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const $t=j._multiDrawStarts,Le=j._multiDrawCounts,de=j._multiDrawCount,gn=Ot?R.get(Ot).bytesPerElement:1,ps=$.get(it).currentProgram.getUniforms();for(let xn=0;xn<de;xn++)ps.setValue(O,"_gl_DrawID",xn),Se.render($t[xn]/gn,Le[xn])}else if(j.isInstancedMesh)Se.renderInstances(oe,Fe,j.count);else if(nt.isInstancedBufferGeometry){const $t=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Le=Math.min(nt.instanceCount,$t);Se.renderInstances(oe,Fe,Le)}else Se.render(oe,Fe)};function fe(C,K,nt){C.transparent===!0&&C.side===en&&C.forceSinglePass===!1?(C.side=cn,C.needsUpdate=!0,Hr(C,K,nt),C.side=zi,C.needsUpdate=!0,Hr(C,K,nt),C.side=en):Hr(C,K,nt)}this.compile=function(C,K,nt=null){nt===null&&(nt=C),m=Mt.get(nt),m.init(K),b.push(m),nt.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),C!==nt&&C.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();const it=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const At=j.material;if(At)if(Array.isArray(At))for(let zt=0;zt<At.length;zt++){const Bt=At[zt];fe(Bt,nt,j),it.add(Bt)}else fe(At,nt,j),it.add(At)}),m=b.pop(),it},this.compileAsync=function(C,K,nt=null){const it=this.compile(C,K,nt);return new Promise(j=>{function At(){if(it.forEach(function(zt){$.get(zt).currentProgram.isReady()&&it.delete(zt)}),it.size===0){j(C);return}setTimeout(At,10)}ft.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let se=null;function Sn(C){se&&se(C)}function ze(){En.stop()}function ki(){En.start()}const En=new Zf;En.setAnimationLoop(Sn),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(C){se=C,mt.setAnimationLoop(C),C===null?En.stop():En.start()},mt.addEventListener("sessionstart",ze),mt.addEventListener("sessionend",ki),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(K),K=mt.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,K,B),m=Mt.get(C,b.length),m.init(K),b.push(m),pt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Jt.setFromProjectionMatrix(pt,Zn,K.reversedDepth),at=this.localClippingEnabled,Zt=ct.init(this.clippingPlanes,at),g=Y.get(C,y.length),g.init(),y.push(g),mt.enabled===!0&&mt.isPresenting===!0){const At=M.xr.getDepthSensingMesh();At!==null&&ds(At,K,-1/0,M.sortObjects)}ds(C,K,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(z,Z),Wt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Wt&&ot.addToRenderList(g,C),this.info.render.frame++,Zt===!0&&ct.beginShadows();const nt=m.state.shadowsArray;J.render(nt,C,K),Zt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=g.opaque,j=g.transmissive;if(m.setupLights(),K.isArrayCamera){const At=K.cameras;if(j.length>0)for(let zt=0,Bt=At.length;zt<Bt;zt++){const Ot=At[zt];kc(it,j,C,Ot)}Wt&&ot.render(C);for(let zt=0,Bt=At.length;zt<Bt;zt++){const Ot=At[zt];Bc(g,C,Ot,Ot.viewport)}}else j.length>0&&kc(it,j,C,K),Wt&&ot.render(C),Bc(g,C,K);B!==null&&F===0&&(X.updateMultisampleRenderTarget(B),X.updateRenderTargetMipmap(B)),C.isScene===!0&&C.onAfterRender(M,C,K),Et.resetDefaultState(),w=-1,E=null,b.pop(),b.length>0?(m=b[b.length-1],Zt===!0&&ct.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ds(C,K,nt,it){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Jt.intersectsSprite(C)){it&&Tt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pt);const zt=G.update(C),Bt=C.material;Bt.visible&&g.push(C,zt,Bt,nt,Tt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Jt.intersectsObject(C))){const zt=G.update(C),Bt=C.material;if(it&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Tt.copy(C.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Tt.copy(zt.boundingSphere.center)),Tt.applyMatrix4(C.matrixWorld).applyMatrix4(pt)),Array.isArray(Bt)){const Ot=zt.groups;for(let Yt=0,Kt=Ot.length;Yt<Kt;Yt++){const Xt=Ot[Yt],oe=Bt[Xt.materialIndex];oe&&oe.visible&&g.push(C,zt,oe,nt,Tt.z,Xt)}}else Bt.visible&&g.push(C,zt,Bt,nt,Tt.z,null)}}const At=C.children;for(let zt=0,Bt=At.length;zt<Bt;zt++)ds(At[zt],K,nt,it)}function Bc(C,K,nt,it){const j=C.opaque,At=C.transmissive,zt=C.transparent;m.setupLightsView(nt),Zt===!0&&ct.setGlobalState(M.clippingPlanes,nt),it&&ht.viewport(x.copy(it)),j.length>0&&kr(j,K,nt),At.length>0&&kr(At,K,nt),zt.length>0&&kr(zt,K,nt),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function kc(C,K,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[it.id]===void 0&&(m.state.transmissionRenderTarget[it.id]=new rs(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Lr:Jn,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const At=m.state.transmissionRenderTarget[it.id],zt=it.viewport||x;At.setSize(zt.z*M.transmissionResolutionScale,zt.w*M.transmissionResolutionScale);const Bt=M.getRenderTarget(),Ot=M.getActiveCubeFace(),Yt=M.getActiveMipmapLevel();M.setRenderTarget(At),M.getClearColor(A),P=M.getClearAlpha(),P<1&&M.setClearColor(16777215,.5),M.clear(),Wt&&ot.render(nt);const Kt=M.toneMapping;M.toneMapping=Ii;const Xt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),m.setupLightsView(it),Zt===!0&&ct.setGlobalState(M.clippingPlanes,it),kr(C,nt,it),X.updateMultisampleRenderTarget(At),X.updateRenderTargetMipmap(At),ft.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let ye=0,Fe=K.length;ye<Fe;ye++){const Re=K[ye],Se=Re.object,$t=Re.geometry,Le=Re.material,de=Re.group;if(Le.side===en&&Se.layers.test(it.layers)){const gn=Le.side;Le.side=cn,Le.needsUpdate=!0,Hc(Se,nt,it,$t,Le,de),Le.side=gn,Le.needsUpdate=!0,oe=!0}}oe===!0&&(X.updateMultisampleRenderTarget(At),X.updateRenderTargetMipmap(At))}M.setRenderTarget(Bt,Ot,Yt),M.setClearColor(A,P),Xt!==void 0&&(it.viewport=Xt),M.toneMapping=Kt}function kr(C,K,nt){const it=K.isScene===!0?K.overrideMaterial:null;for(let j=0,At=C.length;j<At;j++){const zt=C[j],Bt=zt.object,Ot=zt.geometry,Yt=zt.group;let Kt=zt.material;Kt.allowOverride===!0&&it!==null&&(Kt=it),Bt.layers.test(nt.layers)&&Hc(Bt,K,nt,Ot,Kt,Yt)}}function Hc(C,K,nt,it,j,At){C.onBeforeRender(M,K,nt,it,j,At),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(M,K,nt,it,C,At),j.transparent===!0&&j.side===en&&j.forceSinglePass===!1?(j.side=cn,j.needsUpdate=!0,M.renderBufferDirect(nt,K,it,j,C,At),j.side=zi,j.needsUpdate=!0,M.renderBufferDirect(nt,K,it,j,C,At),j.side=en):M.renderBufferDirect(nt,K,it,j,C,At),C.onAfterRender(M,K,nt,it,j,At)}function Hr(C,K,nt){K.isScene!==!0&&(K=It);const it=$.get(C),j=m.state.lights,At=m.state.shadowsArray,zt=j.state.version,Bt=q.getParameters(C,j.state,At,K,nt),Ot=q.getProgramCacheKey(Bt);let Yt=it.programs;it.environment=C.isMeshStandardMaterial?K.environment:null,it.fog=K.fog,it.envMap=(C.isMeshStandardMaterial?st:et).get(C.envMap||it.environment),it.envMapRotation=it.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,Yt===void 0&&(C.addEventListener("dispose",rt),Yt=new Map,it.programs=Yt);let Kt=Yt.get(Ot);if(Kt!==void 0){if(it.currentProgram===Kt&&it.lightsStateVersion===zt)return Vc(C,Bt),Kt}else Bt.uniforms=q.getUniforms(C),C.onBeforeCompile(Bt,M),Kt=q.acquireProgram(Bt,Ot),Yt.set(Ot,Kt),it.uniforms=Bt.uniforms;const Xt=it.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xt.clippingPlanes=ct.uniform),Vc(C,Bt),it.needsLights=Ou(C),it.lightsStateVersion=zt,it.needsLights&&(Xt.ambientLightColor.value=j.state.ambient,Xt.lightProbe.value=j.state.probe,Xt.directionalLights.value=j.state.directional,Xt.directionalLightShadows.value=j.state.directionalShadow,Xt.spotLights.value=j.state.spot,Xt.spotLightShadows.value=j.state.spotShadow,Xt.rectAreaLights.value=j.state.rectArea,Xt.ltc_1.value=j.state.rectAreaLTC1,Xt.ltc_2.value=j.state.rectAreaLTC2,Xt.pointLights.value=j.state.point,Xt.pointLightShadows.value=j.state.pointShadow,Xt.hemisphereLights.value=j.state.hemi,Xt.directionalShadowMap.value=j.state.directionalShadowMap,Xt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Xt.spotShadowMap.value=j.state.spotShadowMap,Xt.spotLightMatrix.value=j.state.spotLightMatrix,Xt.spotLightMap.value=j.state.spotLightMap,Xt.pointShadowMap.value=j.state.pointShadowMap,Xt.pointShadowMatrix.value=j.state.pointShadowMatrix),it.currentProgram=Kt,it.uniformsList=null,Kt}function Gc(C){if(C.uniformsList===null){const K=C.currentProgram.getUniforms();C.uniformsList=Ta.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function Vc(C,K){const nt=$.get(C);nt.outputColorSpace=K.outputColorSpace,nt.batching=K.batching,nt.batchingColor=K.batchingColor,nt.instancing=K.instancing,nt.instancingColor=K.instancingColor,nt.instancingMorph=K.instancingMorph,nt.skinning=K.skinning,nt.morphTargets=K.morphTargets,nt.morphNormals=K.morphNormals,nt.morphColors=K.morphColors,nt.morphTargetsCount=K.morphTargetsCount,nt.numClippingPlanes=K.numClippingPlanes,nt.numIntersection=K.numClipIntersection,nt.vertexAlphas=K.vertexAlphas,nt.vertexTangents=K.vertexTangents,nt.toneMapping=K.toneMapping}function zu(C,K,nt,it,j){K.isScene!==!0&&(K=It),X.resetTextureUnits();const At=K.fog,zt=it.isMeshStandardMaterial?K.environment:null,Bt=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Bs,Ot=(it.isMeshStandardMaterial?st:et).get(it.envMap||zt),Yt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Kt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Xt=!!nt.morphAttributes.position,oe=!!nt.morphAttributes.normal,ye=!!nt.morphAttributes.color;let Fe=Ii;it.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Fe=M.toneMapping);const Re=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Se=Re!==void 0?Re.length:0,$t=$.get(it),Le=m.state.lights;if(Zt===!0&&(at===!0||C!==E)){const rn=C===E&&it.id===w;ct.setState(it,C,rn)}let de=!1;it.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Le.state.version||$t.outputColorSpace!==Bt||j.isBatchedMesh&&$t.batching===!1||!j.isBatchedMesh&&$t.batching===!0||j.isBatchedMesh&&$t.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&$t.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&$t.instancing===!1||!j.isInstancedMesh&&$t.instancing===!0||j.isSkinnedMesh&&$t.skinning===!1||!j.isSkinnedMesh&&$t.skinning===!0||j.isInstancedMesh&&$t.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&$t.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&$t.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&$t.instancingMorph===!1&&j.morphTexture!==null||$t.envMap!==Ot||it.fog===!0&&$t.fog!==At||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==ct.numPlanes||$t.numIntersection!==ct.numIntersection)||$t.vertexAlphas!==Yt||$t.vertexTangents!==Kt||$t.morphTargets!==Xt||$t.morphNormals!==oe||$t.morphColors!==ye||$t.toneMapping!==Fe||$t.morphTargetsCount!==Se)&&(de=!0):(de=!0,$t.__version=it.version);let gn=$t.currentProgram;de===!0&&(gn=Hr(it,K,j));let ps=!1,xn=!1,$s=!1;const De=gn.getUniforms(),wn=$t.uniforms;if(ht.useProgram(gn.program)&&(ps=!0,xn=!0,$s=!0),it.id!==w&&(w=it.id,xn=!0),ps||E!==C){ht.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),De.setValue(O,"projectionMatrix",C.projectionMatrix),De.setValue(O,"viewMatrix",C.matrixWorldInverse);const fn=De.map.cameraPosition;fn!==void 0&&fn.setValue(O,gt.setFromMatrixPosition(C.matrixWorld)),ut.logarithmicDepthBuffer&&De.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&De.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,xn=!0,$s=!0)}if(j.isSkinnedMesh){De.setOptional(O,j,"bindMatrix"),De.setOptional(O,j,"bindMatrixInverse");const rn=j.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),De.setValue(O,"boneTexture",rn.boneTexture,X))}j.isBatchedMesh&&(De.setOptional(O,j,"batchingTexture"),De.setValue(O,"batchingTexture",j._matricesTexture,X),De.setOptional(O,j,"batchingIdTexture"),De.setValue(O,"batchingIdTexture",j._indirectTexture,X),De.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&De.setValue(O,"batchingColorTexture",j._colorsTexture,X));const Tn=nt.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&Q.update(j,nt,gn),(xn||$t.receiveShadow!==j.receiveShadow)&&($t.receiveShadow=j.receiveShadow,De.setValue(O,"receiveShadow",j.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(wn.envMap.value=Ot,wn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&K.environment!==null&&(wn.envMapIntensity.value=K.environmentIntensity),xn&&(De.setValue(O,"toneMappingExposure",M.toneMappingExposure),$t.needsLights&&Fu(wn,$s),At&&it.fog===!0&&tt.refreshFogUniforms(wn,At),tt.refreshMaterialUniforms(wn,it,k,H,m.state.transmissionRenderTarget[C.id]),Ta.upload(O,Gc($t),wn,X)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Ta.upload(O,Gc($t),wn,X),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&De.setValue(O,"center",j.center),De.setValue(O,"modelViewMatrix",j.modelViewMatrix),De.setValue(O,"normalMatrix",j.normalMatrix),De.setValue(O,"modelMatrix",j.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const rn=it.uniformsGroups;for(let fn=0,so=rn.length;fn<so;fn++){const Hi=rn[fn];bt.update(Hi,gn),bt.bind(Hi,gn)}}return gn}function Fu(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function Ou(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(C,K,nt){const it=$.get(C);it.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),$.get(C.texture).__webglTexture=K,$.get(C.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:nt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){const nt=$.get(C);nt.__webglFramebuffer=K,nt.__useDefaultFramebuffer=K===void 0};const Bu=O.createFramebuffer();this.setRenderTarget=function(C,K=0,nt=0){B=C,L=K,F=nt;let it=!0,j=null,At=!1,zt=!1;if(C){const Ot=$.get(C);if(Ot.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(O.FRAMEBUFFER,null),it=!1;else if(Ot.__webglFramebuffer===void 0)X.setupRenderTarget(C);else if(Ot.__hasExternalTextures)X.rebindTextures(C,$.get(C.texture).__webglTexture,$.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Xt=C.depthTexture;if(Ot.__boundDepthTexture!==Xt){if(Xt!==null&&$.has(Xt)&&(C.width!==Xt.image.width||C.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(C)}}const Yt=C.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(zt=!0);const Kt=$.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[K])?j=Kt[K][nt]:j=Kt[K],At=!0):C.samples>0&&X.useMultisampledRTT(C)===!1?j=$.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?j=Kt[nt]:j=Kt,x.copy(C.viewport),v.copy(C.scissor),T=C.scissorTest}else x.copy(_t).multiplyScalar(k).floor(),v.copy(Nt).multiplyScalar(k).floor(),T=Gt;if(nt!==0&&(j=Bu),ht.bindFramebuffer(O.FRAMEBUFFER,j)&&it&&ht.drawBuffers(C,j),ht.viewport(x),ht.scissor(v),ht.setScissorTest(T),At){const Ot=$.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ot.__webglTexture,nt)}else if(zt){const Ot=K;for(let Yt=0;Yt<C.textures.length;Yt++){const Kt=$.get(C.textures[Yt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Yt,Kt.__webglTexture,nt,Ot)}}else if(C!==null&&nt!==0){const Ot=$.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ot.__webglTexture,nt)}w=-1},this.readRenderTargetPixels=function(C,K,nt,it,j,At,zt,Bt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0&&(Ot=Ot[zt]),Ot){ht.bindFramebuffer(O.FRAMEBUFFER,Ot);try{const Yt=C.textures[Bt],Kt=Yt.format,Xt=Yt.type;if(!ut.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-it&&nt>=0&&nt<=C.height-j&&(C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Bt),O.readPixels(K,nt,it,j,Ct.convert(Kt),Ct.convert(Xt),At))}finally{const Yt=B!==null?$.get(B).__webglFramebuffer:null;ht.bindFramebuffer(O.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(C,K,nt,it,j,At,zt,Bt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0&&(Ot=Ot[zt]),Ot)if(K>=0&&K<=C.width-it&&nt>=0&&nt<=C.height-j){ht.bindFramebuffer(O.FRAMEBUFFER,Ot);const Yt=C.textures[Bt],Kt=Yt.format,Xt=Yt.type;if(!ut.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.bufferData(O.PIXEL_PACK_BUFFER,At.byteLength,O.STREAM_READ),C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Bt),O.readPixels(K,nt,it,j,Ct.convert(Kt),Ct.convert(Xt),0);const ye=B!==null?$.get(B).__webglFramebuffer:null;ht.bindFramebuffer(O.FRAMEBUFFER,ye);const Fe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Cd(O,Fe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,At),O.deleteBuffer(oe),O.deleteSync(Fe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,K=null,nt=0){const it=Math.pow(2,-nt),j=Math.floor(C.image.width*it),At=Math.floor(C.image.height*it),zt=K!==null?K.x:0,Bt=K!==null?K.y:0;X.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,nt,0,0,zt,Bt,j,At),ht.unbindTexture()};const ku=O.createFramebuffer(),Hu=O.createFramebuffer();this.copyTextureToTexture=function(C,K,nt=null,it=null,j=0,At=null){At===null&&(j!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=j,j=0):At=0);let zt,Bt,Ot,Yt,Kt,Xt,oe,ye,Fe;const Re=C.isCompressedTexture?C.mipmaps[At]:C.image;if(nt!==null)zt=nt.max.x-nt.min.x,Bt=nt.max.y-nt.min.y,Ot=nt.isBox3?nt.max.z-nt.min.z:1,Yt=nt.min.x,Kt=nt.min.y,Xt=nt.isBox3?nt.min.z:0;else{const Tn=Math.pow(2,-j);zt=Math.floor(Re.width*Tn),Bt=Math.floor(Re.height*Tn),C.isDataArrayTexture?Ot=Re.depth:C.isData3DTexture?Ot=Math.floor(Re.depth*Tn):Ot=1,Yt=0,Kt=0,Xt=0}it!==null?(oe=it.x,ye=it.y,Fe=it.z):(oe=0,ye=0,Fe=0);const Se=Ct.convert(K.format),$t=Ct.convert(K.type);let Le;K.isData3DTexture?(X.setTexture3D(K,0),Le=O.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(X.setTexture2DArray(K,0),Le=O.TEXTURE_2D_ARRAY):(X.setTexture2D(K,0),Le=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,K.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,K.unpackAlignment);const de=O.getParameter(O.UNPACK_ROW_LENGTH),gn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ps=O.getParameter(O.UNPACK_SKIP_PIXELS),xn=O.getParameter(O.UNPACK_SKIP_ROWS),$s=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Re.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Re.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Yt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Kt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Xt);const De=C.isDataArrayTexture||C.isData3DTexture,wn=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){const Tn=$.get(C),rn=$.get(K),fn=$.get(Tn.__renderTarget),so=$.get(rn.__renderTarget);ht.bindFramebuffer(O.READ_FRAMEBUFFER,fn.__webglFramebuffer),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,so.__webglFramebuffer);for(let Hi=0;Hi<Ot;Hi++)De&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$.get(C).__webglTexture,j,Xt+Hi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$.get(K).__webglTexture,At,Fe+Hi)),O.blitFramebuffer(Yt,Kt,zt,Bt,oe,ye,zt,Bt,O.DEPTH_BUFFER_BIT,O.NEAREST);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||$.has(C)){const Tn=$.get(C),rn=$.get(K);ht.bindFramebuffer(O.READ_FRAMEBUFFER,ku),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,Hu);for(let fn=0;fn<Ot;fn++)De?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Tn.__webglTexture,j,Xt+fn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Tn.__webglTexture,j),wn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rn.__webglTexture,At,Fe+fn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rn.__webglTexture,At),j!==0?O.blitFramebuffer(Yt,Kt,zt,Bt,oe,ye,zt,Bt,O.COLOR_BUFFER_BIT,O.NEAREST):wn?O.copyTexSubImage3D(Le,At,oe,ye,Fe+fn,Yt,Kt,zt,Bt):O.copyTexSubImage2D(Le,At,oe,ye,Yt,Kt,zt,Bt);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else wn?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Le,At,oe,ye,Fe,zt,Bt,Ot,Se,$t,Re.data):K.isCompressedArrayTexture?O.compressedTexSubImage3D(Le,At,oe,ye,Fe,zt,Bt,Ot,Se,Re.data):O.texSubImage3D(Le,At,oe,ye,Fe,zt,Bt,Ot,Se,$t,Re):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,At,oe,ye,zt,Bt,Se,$t,Re.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,At,oe,ye,Re.width,Re.height,Se,Re.data):O.texSubImage2D(O.TEXTURE_2D,At,oe,ye,zt,Bt,Se,$t,Re);O.pixelStorei(O.UNPACK_ROW_LENGTH,de),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,gn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ps),O.pixelStorei(O.UNPACK_SKIP_ROWS,xn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,$s),At===0&&K.generateMipmaps&&O.generateMipmap(Le),ht.unbindTexture()},this.initRenderTarget=function(C){$.get(C).__webglFramebuffer===void 0&&X.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?X.setTextureCube(C,0):C.isData3DTexture?X.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?X.setTexture2DArray(C,0):X.setTexture2D(C,0),ht.unbindTexture()},this.resetState=function(){L=0,F=0,B=null,ht.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}const Zh=(i,t)=>i*4096+t;function or(i,t,e,n,s,r){const a=s-e,o=r-n,l=a*a+o*o||1e-9,c=Math.max(0,Math.min(1,((i-e)*a+(t-n)*o)/l)),h=e+a*c,f=n+o*c;return{t:c,x:h,z:f,d:Math.hypot(i-h,t-f)}}class ma{constructor(t){this.s=t,this.m=new Map}add(t,e,n,s,r){const a=this.s;for(let o=Math.floor(t/a);o<=Math.floor(n/a);o++)for(let l=Math.floor(e/a);l<=Math.floor(s/a);l++){const c=Zh(o+2048,l+2048),h=this.m.get(c);h?h.push(r):this.m.set(c,[r])}}at(t,e){return this.m.get(Zh(Math.floor(t/this.s)+2048,Math.floor(e/this.s)+2048))||[]}}const Nx={motorway:.75,trunk:.8,motorway_link:1,trunk_link:1,secondary:1,tertiary:1.05,pedestrian:1.1,residential:1.25,unclassified:1.2,service:2.2,track:4};class zx{constructor(t,e,n){Object.assign(this,t),this.hm=e,this.treeData=n,this.w=this.nx*this.cell,this.h=this.nz*this.cell,this.x1=this.x0+this.w,this.z1=this.z0+this.h,this.ramps=[],this.segs=new ma(32),this.walls=new ma(24),this.trunks=new ma(12),this.props=new ma(12),this.adj=this.nodes.map(()=>[]),this.ways.forEach((s,r)=>{var a,o;for(let l=0;l+1<s.n.length;l++){const[c,h]=this.nodes[s.n[l]],[f,u]=this.nodes[s.n[l+1]],d=s.w/2+3,p=Math.hypot(f-c,u-h),_={ax:c,az:h,bx:f,bz:u,w:s.w,way:r,ha:(a=s.h)==null?void 0:a[l],hb:(o=s.h)==null?void 0:o[l+1],c:s.c};this.segs.add(Math.min(c,f)-d,Math.min(h,u)-d,Math.max(c,f)+d,Math.max(h,u)+d,_);const g=p*(Nx[s.c]||1.5);this.adj[s.n[l]].push({to:s.n[l+1],cost:g,way:r,len:p}),this.adj[s.n[l+1]].push({to:s.n[l],cost:s.o&&s.h?g*6:g,way:r,len:p})}}),this.buildings.forEach((s,r)=>{let a=1e9,o=1e9,l=-1e9,c=-1e9,h=1e9,f=-1e9;for(const[u,d]of s.p){a=Math.min(a,u),o=Math.min(o,d),l=Math.max(l,u),c=Math.max(c,d);const p=this.terrain(u,d);h=Math.min(h,p),f=Math.max(f,p)}if(s.id=r,s.lo=h,s.hi=f,s.cx=(a+l)/2,s.cz=(o+c)/2,s.box=[a,o,l,c],s.floor=f,s.k==="brick"||s.lm){let u=1e9;const d=s.p.map(([p,_])=>{let g=1e9;for(const m of this.segs.at(p,_))m.ha===void 0&&m.c!=="service"&&(g=Math.min(g,or(p,_,m.ax,m.az,m.bx,m.bz).d));return u=Math.min(u,g),g});if(u<40){const p=s.p.filter((_,g)=>d[g]<u+3).map(([_,g])=>this.terrain(_,g));s.floor=p.reduce((_,g)=>_+g,0)/p.length+.15}}s.k!=="canopy"&&this.walls.add(a-3,o-3,l+3,c+3,s)}),this.trees=[];for(let s=0;s<n.length;s+=4){const r={x:this.x0+n[s]/10,z:this.z0+n[s+1]/10,k:n[s+2],s:n[s+3]/200};this.trees.push(r),this.trunks.add(r.x-2,r.z-2,r.x+2,r.z+2,r)}this.markMain()}terrain(t,e){const n=Math.max(0,Math.min(this.nx-1e-4,(t-this.x0)/this.cell)),s=Math.max(0,Math.min(this.nz-1e-4,(e-this.z0)/this.cell)),r=n|0,a=s|0,o=n-r,l=s-a,c=this.nx+1,h=a*c+r,f=this.hm,u=f[h],d=f[h+1],p=f[h+c],_=f[h+c+1];return(o+l<=1?u+(d-u)*o+(p-u)*l:_+(p-_)*(1-o)+(d-_)*(1-l))/100}surface(t,e,n=1e9,s={}){s.h=this.terrain(t,e),s.road=!1,s.way=-1,s.deck=!1,s.ramp=!1;let r=1e9;for(const a of this.segs.at(t,e)){const o=or(t,e,a.ax,a.az,a.bx,a.bz);if(!(o.d>a.w/2+.6))if(a.ha!==void 0){const l=a.ha+(a.hb-a.ha)*o.t+.16;n>l-2.4&&l>s.h-.8&&(l>s.h&&(s.h=l),s.road=s.deck=!0,s.way=a.way,r=-1)}else s.deck||(s.road=!0,o.d<r&&(r=o.d,s.way=a.way))}s.road&&!s.deck&&(s.h+=.14);for(const a of this.ramps){const o=t-a.x,l=e-a.z;if(o*o+l*l>100)continue;const c=o*Math.sin(a.a)+l*Math.cos(a.a),h=o*Math.cos(a.a)-l*Math.sin(a.a);if(c>0&&c<a.len&&Math.abs(h)<a.w/2){const f=a.y+a.h*c/a.len;n>f-1.3&&f>s.h&&(s.h=f,s.ramp=s.road=!0)}}return s}collide(t,e,n){let s=null;for(const a of this.walls.at(t.x,t.z)){if(t.x<a.box[0]-e||t.x>a.box[2]+e||t.z<a.box[1]-e||t.z>a.box[3]+e||n>a.hi+(a.top||6))continue;const o=this.nearestWall(a,t.x,t.z);if(!o.inside&&o.d>=e)continue;let l=t.x-o.x,c=t.z-o.z;const h=Math.hypot(l,c)||1e-6;l/=h,c/=h,o.inside&&(l=-l,c=-c),t.x=o.x+l*e,t.z=o.z+c*e,s={nx:l,nz:c,kind:"wall"}}for(const a of this.segs.at(t.x,t.z)){if(a.ha===void 0||!this.ways[a.way].b)continue;const o=or(t.x,t.z,a.ax,a.az,a.bx,a.bz),l=a.w/2-e*.9;if(o.t<=0||o.t>=1||o.d<l||o.d>a.w/2+1||Math.abs(n-(a.ha+(a.hb-a.ha)*o.t))>1.3)continue;const c=(o.x-t.x)/o.d,h=(o.z-t.z)/o.d,f=this.surface(t.x-c*3,t.z-h*3,n+.5,{});f.road&&Math.abs(f.h-n)<1.5||(t.x=o.x-c*l,t.z=o.z-h*l,s={nx:c,nz:h,kind:"rail"})}const r=(a,o,l)=>{const c=t.x-a.x,h=t.z-a.z,f=Math.hypot(c,h);if(f<e+o){const u=c/(f||1),d=h/(f||1);t.x=a.x+u*(e+o),t.z=a.z+d*(e+o),s={nx:u,nz:d,kind:l}}};if(n<this.terrain(t.x,t.z)+5)for(const a of this.trunks.at(t.x,t.z))a.gone||r(a,.38*a.s,"tree");for(const a of this.props.at(t.x,t.z))n<a.y+(a.h||3)&&r(a,a.r,"prop");return s}addProp(t,e,n,s=3){this.props.add(t-n-2,e-n-2,t+n+2,e+n+2,{x:t,z:e,r:n,h:s,y:this.terrain(t,e)})}nearestWall(t,e,n){let s={d:1e9},r=!1;const a=t.p;for(let o=0,l=a.length-1;o<a.length;l=o++){const[c,h]=a[l],[f,u]=a[o],d=or(e,n,c,h,f,u);d.d<s.d&&(s=d),h>n!=u>n&&e<(f-c)*(n-h)/(u-h)+c&&(r=!r)}return s.inside=r,s}inBuilding(t,e,n=0){for(const s of this.walls.at(t,e)){const r=this.nearestWall(s,t,e);if(r.inside||r.d<n)return s}return null}markMain(){const t=new Int32Array(this.nodes.length).fill(-1);let e=-1,n=0;for(let s=0,r=0;s<t.length;s++){if(t[s]>=0)continue;const a=[s];t[s]=r;let o=0;for(;a.length;){const l=a.pop();o++;for(const c of this.adj[l])t[c.to]<0&&(t[c.to]=r,a.push(c.to))}o>n&&(n=o,e=r),r++}this.main=Array.from(t,s=>s===e)}nearestNode(t,e,n=null,s=!1){let r=-1,a=1e18;for(let o=0;o<this.nodes.length;o++){if(!this.main[o])continue;const l=this.nodes[o];let c=(l[0]-t)**2+(l[1]-e)**2;if(c<a&&s)a=c,r=o;else if(c<a){if(n!==null&&this.adj[o].every(h=>this.ways[h.way].h)){const h=this.ways[this.adj[o][0].way];Math.abs(h.h[h.n.indexOf(o)]-n)>3&&(c+=6400)}else n===null&&this.adj[o].every(h=>this.ways[h.way].h)&&(c+=2500);c<a&&(a=c,r=o)}}return r}route(t,e){const n=this.nodes,s=n[e],r=new Map([[t,0]]),a=new Map,o=[[0,t]],l=new Set,c=u=>Math.hypot(n[u][0]-s[0],n[u][1]-s[1])*.75;for(;o.length;){const u=o[0],d=o.pop();if(o.length){o[0]=d;for(let _=0;;){let g=2*_+1;if(g>=o.length||(g+1<o.length&&o[g+1][0]<o[g][0]&&g++,o[g][0]>=o[_][0]))break;[o[g],o[_]]=[o[_],o[g]],_=g}}const p=u[1];if(p===e)break;if(!l.has(p)){l.add(p);for(const _ of this.adj[p]){const g=r.get(p)+_.cost;if(!(g>=(r.get(_.to)??1e18))){r.set(_.to,g),a.set(_.to,{u:p,way:_.way}),o.push([g+c(_.to),_.to]);for(let m=o.length-1;m>0;){const y=m-1>>1;if(o[y][0]<=o[m][0])break;[o[y],o[m]]=[o[m],o[y]],m=y}}}}}if(t!==e&&!a.has(e))return null;const h=[e];let f=e;for(;f!==t;)f=a.get(f).u,h.push(f);return h.reverse()}path(t,{closed:e=!1,step:n=4,smooth:s=3}={}){let r=t.map((a,o)=>{const l=t[o+1]??t[o-1];let c=null;for(const h of this.adj[a])if(h.to===l){const f=this.ways[h.way];f.h&&(c=f.h[f.n.indexOf(a)]+.16)}return{x:this.nodes[a][0],z:this.nodes[a][1],y:c??this.terrain(...this.nodes[a])+.14}}).filter((a,o,l)=>!o||Math.hypot(a.x-l[o-1].x,a.z-l[o-1].z)>.5);r=jh(r,n,e);for(let a=0;a<s;a++)r=r.map((o,l)=>{const c=r.length,h=e?r[(l+c-1)%c]:r[Math.max(0,l-1)],f=e?r[(l+1)%c]:r[Math.min(c-1,l+1)];return{x:(h.x+2*o.x+f.x)/4,y:o.y,z:(h.z+2*o.z+f.z)/4}});r=jh(r,n,e);for(const a of r)a.y=this.surface(a.x,a.z,a.y+1.6).h;return r}loop(t){const e=t.map(([s,r])=>this.nearestNode(s,r,null,!0));let n=[];e.forEach((s,r)=>{const a=this.route(s,e[(r+1)%e.length]);a&&(n=n.concat(a.slice(0,-1)))});for(let s=!0;s;){s=!1;const r=n.length;for(let a=0;a<r;a++)if(n[(a+r-1)%r]===n[(a+1)%r]){const o=new Set([a,(a+1)%r]);n=n.filter((l,c)=>!o.has(c)),s=!0;break}}return this.path(n,{closed:!0})}}function jh(i,t,e){const n=e?[...i,i[0]]:i,s=[0];for(let l=1;l<n.length;l++)s.push(s[l-1]+Math.hypot(n[l].x-n[l-1].x,n[l].z-n[l-1].z));const r=s[s.length-1],a=Math.max(2,Math.round(r/t)),o=[];for(let l=0,c=0;l<(e?a:a+1);l++){const h=Math.min(r,l*r/a);for(;c<n.length-2&&s[c+1]<h;)c++;const f=(h-s[c])/(s[c+1]-s[c]||1),u=n[c],d=n[c+1];o.push({x:u.x+(d.x-u.x)*f,y:u.y+(d.y-u.y)*f,z:u.z+(d.z-u.z)*f})}return o}function Hn(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ce;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(const h in r){const f=Jh(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][u]);const p=Jh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Jh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Ae(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){const _=h.getComponent(u,p);o.setComponent(u+f,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const ga=new Ht,Fx=new ve,Ox=new Oi,Bx=new mn,kx=new W,Hx=new W;function Gn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Rr(i,t){ga.set(t);const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=ga.r,n[s*3+1]=ga.g,n[s*3+2]=ga.b;return i.setAttribute("color",new Ae(n,3)),i}class qt{constructor(){this.parts=[],this.glow=[]}add(t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=1,h=c,f=c,u=!1){return t.index?t=t.toNonIndexed():t=t.clone(),t.deleteAttribute("uv"),t.applyMatrix4(Fx.compose(kx.set(n,s,r),Ox.setFromEuler(Bx.set(a,o,l)),Hx.set(c,h,f))),(u?this.glow:this.parts).push(Rr(t,e)),this}box(t,e,n,s,r,a,o,l=0,c=!1){return this.add(new Ln(s,r,a),o,t,e+r/2,n,0,l,0,1,1,1,c)}cyl(t,e,n,s,r,a,o,l=12,c=!1){return this.add(new xe(r,s,a,l),o,t,e+a/2,n,0,0,0,1,1,1,c)}ball(t,e,n,s,r,a=!1,o=1){return this.add(new Ie(s,14,10),r,t,e,n,0,0,0,1,o,1,a)}gable(t,e,n,s,r,a,o,l=!1){const c=s/2,h=a/2,f=new Ce,u=l?[[-c,0,-h],[c,0,-h],[c,0,h],[-c,0,h],[0,r,-h],[0,r,h]]:[[-c,0,h],[-c,0,-h],[c,0,-h],[c,0,h],[-c,r,0],[c,r,0]],d=[[0,4,1],[2,5,3],[0,3,5],[0,5,4],[1,4,5],[1,5,2],[0,1,2],[0,2,3]].flat().flatMap(p=>u[p]);return f.setAttribute("position",new ue(d,3)),f.computeVertexNormals(),this.add(f,o,t,e,n)}hip(t,e,n,s,r,a,o,l=.25){const c=new xe(l*Math.SQRT1_2,Math.SQRT1_2,1,4,1);c.rotateY(Math.PI/4);const h=c.toNonIndexed();return h.computeVertexNormals(),this.add(h,o,t,e+r/2,n,0,0,0,s,r,a)}beam(t,e,n,s,r=!1,a=5){const o=new W(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=o.length(),c=new xe(n,n,l,a).toNonIndexed();return c.deleteAttribute("uv"),c.applyQuaternion(new Oi().setFromUnitVectors(new W(0,1,0),o.normalize())),c.translate((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),(r?this.glow:this.parts).push(Rr(c,s)),this}mesh(t,e){const n=new Me;if(this.parts.length){const s=new he(Hn(this.parts),t);s.castShadow=s.receiveShadow=!0,n.add(s)}return this.glow.length&&n.add(new he(Hn(this.glow),e)),n}}function ti(i,t,e){const n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}function gi(i,t=!0){const e=new op(i);return e.colorSpace=dn,e.anisotropy=8,t&&(e.wrapS=e.wrapT=za),e}function Dr(i,t,e,{bg:n="#22351f",fg:s="#ffe9b8",font:r="Georgia, serif",weight:a=700,vertical:o=!1,border:l=!0,glow:c=.55}={}){const f=Math.max(48,Math.round(512*e/t)),u=o?160:512,d=o?Math.round(160*e/t):f,p=ti(u,d,g=>{if(g.fillStyle=n,g.fillRect(0,0,u,d),l&&(g.strokeStyle=s,g.lineWidth=5,g.strokeRect(7,7,u-14,d-14)),g.fillStyle=s,g.textAlign="center",g.textBaseline="middle",o){const m=d/(i.length+.6);g.font=`${a} ${Math.min(m*.95,u*.8)}px ${r}`,[...i].forEach((y,b)=>g.fillText(y,u/2,m*(b+.8)))}else{const m=i.split(`
`);let y=d/m.length*.72;g.font=`${a} ${y}px ${r}`;const b=Math.max(...m.map(M=>g.measureText(M).width));b>u*.9&&(y*=u*.9/b,g.font=`${a} ${y}px ${r}`),m.forEach((M,I)=>g.fillText(M,u/2,d/2+(I-(m.length-1)/2)*y*1.12))}}),_=gi(p,!1);return new he(new Qn(t,e),new ln({map:_,emissive:16777215,emissiveMap:_,emissiveIntensity:c}))}const er=64,xi={snow:{value:0},time:{value:0}};function Qh(i,t=1){return i.onBeforeCompile=e=>{e.uniforms.uSnow=xi.snow,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying float vUp;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vUp = normalize(mat3(modelMatrix) * objectNormal).y;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vUp; uniform float uSnow;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86,.9,.98), uSnow * ${t.toFixed(2)} * smoothstep(.35,.75,vUp));`)},i}function Gx(){const i=Gn(7),t=(l,c,h)=>{const f=ti(l,c,()=>{}),u=ti(l,c,d=>{d.fillStyle="#000",d.fillRect(0,0,l,c)});return h(f.getContext("2d"),u.getContext("2d")),{map:gi(f),emissiveMap:gi(u)}},e=(l,c,h,f,u,d,p,_=!0)=>{const g=l.createLinearGradient(h,f,h,f+d);if(g.addColorStop(0,"#8fb2c4"),g.addColorStop(.5,"#5b7686"),g.addColorStop(1,"#394a55"),l.fillStyle=g,l.fillRect(h,f,u,d),l.fillStyle="rgba(255,255,255,.18)",l.beginPath(),l.moveTo(h,f+d*.7),l.lineTo(h+u*.7,f),l.lineTo(h+u,f),l.lineTo(h,f+d),l.fill(),p&&(c.fillStyle=p,c.fillRect(h,f,u,d)),_){l.fillStyle="#fff",c.fillStyle="#000";for(const m of[l,c])m.fillRect(h+u/2-2,f,4,d),m.fillRect(h,f+d/2-2,u,4)}},n=()=>i()<.55?["#ffb650","#ffcf7d","#ff9f3d","#ffe0a0"][i()*4|0]:null,s=t(512,256,(l,c)=>{l.fillStyle="#e4e4e4",l.fillRect(0,0,512,256);for(let h=0;h<256;h+=11)l.fillStyle="rgba(0,0,0,.17)",l.fillRect(0,h,512,2),l.fillStyle="rgba(255,255,255,.35)",l.fillRect(0,h+2,512,2);[60,232,400].forEach((h,f)=>{l.fillStyle="#fff",l.fillRect(h-9,54,74,126),l.fillRect(h-14,176,84,9),l.fillStyle="rgba(0,0,0,.2)",l.fillRect(h-14,185,84,4),e(l,c,h,63,56,108,n())})}),r=t(512,512,(l,c)=>{l.fillStyle="#b9b0a8",l.fillRect(0,0,512,512);for(let h=0;h<512;h+=12)for(let f=-(h/12%2)*15;f<512;f+=30){const u=196+i()*50|0;l.fillStyle=`rgb(${u},${u-6},${u-10})`,l.fillRect(f,h,28,10)}l.fillStyle="#efe6d6",l.fillRect(0,0,512,20),l.fillStyle="rgba(0,0,0,.25)",l.fillRect(0,20,512,6),[44,172,300,428].forEach(h=>{l.fillStyle="#fbf3e2",l.beginPath(),l.arc(h+20,150,42,Math.PI,0),l.fill(),l.fillRect(h-22,148,84,240),l.fillRect(h-30,380,100,16);const f=n();e(l,c,h-10,150,60,226,f),l.fillStyle="#5b7686",l.beginPath(),l.arc(h+20,151,30,Math.PI,0),l.fill(),f&&(c.fillStyle=f,c.beginPath(),c.arc(h+20,151,30,Math.PI,0),c.fill())})}),a=t(1024,256,(l,c)=>{l.fillStyle="#d8d0c6",l.fillRect(0,0,1024,256);const h=["#b23a48","#2f6f5e","#d08c2f","#355c8a","#7a3b69"];for(let f=0;f<4;f++){const u=f*256;l.fillStyle=["#4a3428","#2f4038","#5b2f2a","#33415c"][f],l.fillRect(u+8,60,240,196),l.fillStyle="#f3ead8",l.fillRect(u+8,22,240,40),e(l,c,u+18,78,84,132,"#ffcf86",!1),e(l,c,u+154,78,84,132,"#ffc070",!1),e(l,c,u+110,88,36,150,"#ffb65a",!1);for(let d=0;d<14;d++){const p=u+22+d%7*11+(d>6?136:0);l.fillStyle=`hsl(${i()*360},55%,60%)`,l.fillRect(p,184-i()*16,8,26)}for(let d=0;d<12;d++)l.fillStyle=d%2?"#fff6e6":h[f],l.beginPath(),l.moveTo(u+14+d*19,52),l.lineTo(u+33+d*19,52),l.lineTo(u+33+d*19,86),l.arc(u+23.5+d*19,86,9.5,0,Math.PI),l.fill(),c.fillStyle="#000",c.fillRect(u+14+d*19,52,19,40)}}),o=t(512,256,(l,c)=>{l.fillStyle="#dedad2",l.fillRect(0,0,512,256);for(let h=0;h<900;h++)l.fillStyle=`rgba(${i()<.5?"0,0,0":"255,255,255"},.05)`,l.fillRect(i()*512,i()*256,4,4);l.fillStyle="#a89f92",l.fillRect(0,226,512,30),l.fillStyle="#c4bdb1",l.fillRect(0,0,512,26),[40,210,380].forEach(h=>{l.fillStyle="#fff",l.fillRect(h-6,74,104,102),e(l,c,h,80,92,90,n())})});return{siding:s,brick:r,shop:a,big:o}}const tf={siding:[8,3],brick:[8,4],shop:[16,4],big:[12,5]},Vx=["#f2ead8","#c9d8dc","#e8c98d","#a9bfa1","#d99a7c","#f7f3ea","#8fa9b8","#c7b4d1","#e6d7a8","#b9735c","#9db58a","#eadfd0"],Wx=["#b5563f","#a4503d","#c4694c","#e6d3b0","#d8b98d","#9c4a3c","#cfd3c2","#b86b52"],ef=["#5d5650","#6b4a3c","#4a5258","#75604c","#584a44","#3f4a45"],Xx=["#e8dcc4","#d9cbb4","#cfd6d4","#e2c9a8","#c9bba6"];function eu(i){let t=null;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length],r=Math.hypot(s[0]-n[0],s[1]-n[1]);if(r<.5)continue;const a=(s[0]-n[0])/r,o=(s[1]-n[1])/r;let l=1e9,c=-1e9,h=1e9,f=-1e9;for(const[d,p]of i){const _=d*a+p*o,g=-d*o+p*a;l=Math.min(l,_),c=Math.max(c,_),h=Math.min(h,g),f=Math.max(f,g)}const u=(c-l)*(f-h);if(!t||u<t.A){const d=(l+c)/2,p=(h+f)/2;t={A:u,ux:a,uz:o,w:c-l,d:f-h,cx:d*a-p*o,cz:d*o+p*a}}}return t}const qx=i=>{let t=0;return i.forEach((e,n)=>{const s=i[(n+1)%i.length];t+=e[0]*s[1]-s[0]*e[1]}),Math.abs(t)/2};class nf{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,n,s,r,a=[0,0],o=[0,0],l=[0,0]){this.p.push(...t,...e,...n);for(let c=0;c<3;c++)this.n.push(...s),this.c.push(r.r,r.g,r.b);this.u.push(...a,...o,...l)}quad(t,e,n,s,r,a,o=0,l=0,c=1,h=1){this.tri(t,e,n,r,a,[o,l],[c,l],[c,h]),this.tri(t,n,s,r,a,[o,l],[c,h],[o,h])}geo(){const t=new Ce,e=(n,s,r)=>t.setAttribute(n,new ue(s,r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),e("uv",this.u,2),t}}async function $x(i,t,e,n,s){const r={group:new Me,night:[],chunks:[],blocks:[]};i.add(r.group);const a=r.plain=Qh(new ln({vertexColors:!0}));r.glow=new sn({vertexColors:!0});const o=async D=>{s==null||s(D),await new Promise($=>setTimeout($))};await o("Rolling out the Sierra foothills");const l=await new qp().loadAsync(e);l.colorSpace=dn,l.anisotropy=8,l.flipY=!1;const c=Gn(3),h=gi(ti(256,256,D=>{D.fillStyle="#808080",D.fillRect(0,0,256,256);for(let $=0;$<9e3;$++){const X=90+c()*90|0;D.fillStyle=`rgba(${X},${X},${X},.55)`,D.fillRect(c()*256,c()*256,1+c()*2,1+c()*5)}}));h.colorSpace=di;const f=new ln({map:l});f.onBeforeCompile=D=>{D.uniforms.uSnow=xi.snow,D.uniforms.uDetail={value:h},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position.xz;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform float uSnow; uniform sampler2D uDetail;`).replace("#include <map_fragment>",`#include <map_fragment>
        float dt = texture2D(uDetail, vW*.11).r*.6 + texture2D(uDetail, vW*.023).g*.6;
        diffuseColor.rgb *= .32 + dt*1.35;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.84,.89,.97)*(.75+dt*.4), uSnow*.88);`)};const u=t.nx+1;for(let D=0;D<t.nz;D+=er)for(let $=0;$<t.nx;$+=er){const X=new Ce,et=er+1,st=new Float32Array(et*et*3),R=new Float32Array(et*et*3),S=new Float32Array(et*et*2),G=[];for(let tt=0;tt<et;tt++)for(let Y=0;Y<et;Y++){const Mt=Math.min($+Y,t.nx),ct=Math.min(D+tt,t.nz),J=tt*et+Y,ot=(Ct,Et)=>t.hm[Math.max(0,Math.min(t.nz,Et))*u+Math.max(0,Math.min(t.nx,Ct))]/100;st[J*3]=t.x0+Mt*t.cell,st[J*3+1]=ot(Mt,ct),st[J*3+2]=t.z0+ct*t.cell;const Q=ot(Mt-1,ct)-ot(Mt+1,ct),lt=ot(Mt,ct-1)-ot(Mt,ct+1),Rt=Math.hypot(Q,lt,16);R[J*3]=Q/Rt,R[J*3+1]=16/Rt,R[J*3+2]=lt/Rt,S[J*2]=Mt/t.nx,S[J*2+1]=ct/t.nz,Y<er&&tt<er&&G.push(J,J+et,J+1,J+1,J+et,J+et+1)}X.setAttribute("position",new Ae(st,3)),X.setAttribute("normal",new Ae(R,3)),X.setAttribute("uv",new Ae(S,2)),X.setIndex(G);const q=new he(X,f);q.receiveShadow=!0,r.group.add(q)}{const D=t.far,$=D.n+1,X=[],et=[],st=[],R=new Ht;for(let q=0;q<$;q++)for(let tt=0;tt<$;tt++){const Y=D.x0+tt*D.cell,Mt=D.z0+q*D.cell,ct=Y>t.x0+20&&Y<t.x1-20&&Mt>t.z0+20&&Mt<t.z1-20;if(X.push(Y,n[q*$+tt]/50-(ct?60:1.5),Mt),R.set("#5d6f42").offsetHSL(Math.sin(Y*.004)*.02,0,Math.sin(Mt*.006+Y*.003)*.04),et.push(R.r,R.g,R.b),tt<D.n&&q<D.n){const J=q*$+tt;st.push(J,J+$,J+1,J+1,J+$,J+$+1)}}const S=new Ce;S.setAttribute("position",new ue(X,3)),S.setAttribute("color",new ue(et,3)),S.setIndex(st),S.computeVertexNormals();const G=new he(S,a);G.userData.far=!0,r.group.add(G)}const d=(D,$)=>`${Math.floor((D-t.x0)/512)},${Math.floor(($-t.z0)/512)}`,p=()=>{const D=new Map;return{m:D,get($,X){const et=d($,X);let st=D.get(et);return st||D.set(et,st=new nf),st}}};await o("Paving Main Street");const _=p(),g=D=>new Ht(D),m=[0,1,0],y={pedestrian:g("#a4624c"),service:g("#66656a"),track:g("#a08258"),motorway:g("#77767a"),trunk:g("#747377"),motorway_link:g("#737276")},b=g("#5d5d63"),M=g("#b9b2a6"),I=g("#f0b429"),L=g("#e9e6dc"),F=g("#a9a59c"),B=(D,$,X,et,st,R)=>{for(let S=0;S+1<D.length;S++){const G=D[S],q=D[S+1],tt=_.get(G.x,G.z),Y=(Mt,ct)=>{const J=Mt.x+Mt.nx*ct,ot=Mt.z+Mt.nz*ct;return[J,(Mt.deck?Mt.y:Math.max(Mt.y-.5,t.terrain(J,ot))+.14)+et,ot]};tt.quad(Y(G,X),Y(G,$),Y(q,$),Y(q,X),m,st)}},w=new Uint8Array(t.nodes.length);t.adj.forEach((D,$)=>{D.filter(X=>t.ways[X.way].c!=="service").length>2&&(w[$]=1)});const E=["track","service","pedestrian","residential","unclassified","tertiary_link","secondary_link","motorway_link","trunk_link","tertiary","secondary","trunk","motorway"];r.lamps=[];for(const D of t.ways){const $=D.n.map(J=>t.nodes[J]),X=[];for(let J=0;J+1<$.length;J++){const[ot,Q]=$[J],[lt,Rt]=$[J+1],Ct=Math.hypot(lt-ot,Rt-Q),Et=Math.max(1,Math.ceil(Ct/4));for(let bt=J?1:0;bt<=Et;bt++){const V=bt/Et,mt=ot+(lt-ot)*V,dt=Q+(Rt-Q)*V;X.push({x:mt,z:dt,y:D.h?D.h[J]+(D.h[J+1]-D.h[J])*V+.16:t.terrain(mt,dt),deck:!!D.h,j:bt===Et?w[D.n[J+1]]:bt===0?w[D.n[J]]:0})}}let et=0;X.forEach((J,ot)=>{const Q=X[Math.max(0,ot-1)],lt=X[Math.min(X.length-1,ot+1)],Rt=Math.hypot(lt.x-Q.x,lt.z-Q.z)||1;J.nx=(lt.z-Q.z)/Rt,J.nz=-(lt.x-Q.x)/Rt,ot&&(et+=Math.hypot(J.x-Q.x,J.z-Q.z)),J.s=et});const st=D.w/2,R=E.indexOf(D.c)*.007,S=/secondary$|tertiary$/.test(D.c),G=D.c==="motorway"||D.c==="trunk",q=X[X.length>>1],tt=Math.hypot(q.x-40,q.z-20)<330;!D.h&&(S||tt&&D.c==="residential")&&B(X,-st-1.9,st+1.9,-.06,M);const Y=D.c==="pedestrian"&&!tt?y.service:y[D.c]||b;B(X,-st,st,R,Y);for(const J of[X[0],X[X.length-1]]){const ot=_.get(J.x,J.z),Q=lt=>{const Rt=J.x+Math.cos(lt)*st,Ct=J.z+Math.sin(lt)*st;return[Rt,(J.deck?J.y:Math.max(J.y-.5,t.terrain(Rt,Ct))+.14)+R-.003,Ct]};for(let lt=0;lt<10;lt++)ot.tri([J.x,J.y+(J.deck?0:.14)+R-.003,J.z],Q((lt+1)*.6283),Q(lt*.6283),m,Y)}const Mt=X.filter(J=>J.j).map(J=>J.s),ct=J=>Mt.every(ot=>Math.abs(ot-J.s)>11);for(let J=0;J+1<X.length;J++){const ot=X.slice(J,J+2);!ct(ot[0])||!ct(ot[1])||(S&&!D.o&&(B(ot,.1,.26,.1,I),B(ot,-.26,-.1,.1,I)),(S||G||D.c==="motorway_link")&&(B(ot,st-.5,st-.34,.1,L),B(ot,-st+.34,-st+.5,.1,G||D.c==="motorway_link"?I:L)),(G||S&&D.o)&&J%3===0&&B(ot,-.09,.09,.1,L),D.c==="pedestrian"&&tt&&J%2&&B(ot,-st+.4,st-.4,.05,g("#8d4f3d")))}if(D.b){const J=_;D.h.length>2;for(let ot=0;ot+1<X.length;ot++)for(const Q of[-1,1]){const lt=X[ot],Rt=X[ot+1],Ct=st*Q,Et=[lt.nx*Q,0,lt.nz*Q],bt=[lt.x+lt.nx*Ct,lt.y,lt.z+lt.nz*Ct],V=[Rt.x+Rt.nx*Ct,Rt.y,Rt.z+Rt.nz*Ct],mt=(xt,rt,Ft=0)=>[xt[0]-Et[0]*Ft,xt[1]+rt,xt[2]-Et[2]*Ft],dt=J.get(lt.x,lt.z),Dt=Q>0?(xt,rt,Ft,Vt,fe)=>dt.quad(xt,rt,Ft,Vt,fe,F):(xt,rt,Ft,Vt,fe)=>dt.quad(rt,xt,Vt,Ft,fe,F);Dt(mt(bt,-1.1),mt(V,-1.1),mt(V,.85),mt(bt,.85),Et),Dt(mt(V,-.1,.3),mt(bt,-.1,.3),mt(bt,.85,.3),mt(V,.85,.3),Et.map(xt=>-xt)),Dt(mt(bt,.85),mt(V,.85),mt(V,.85,.3),mt(bt,.85,.3),m)}for(let ot=0;ot+1<X.length;ot++){const Q=X[ot],lt=X[ot+1],Rt=(Ct,Et)=>[Ct.x+Ct.nx*Et,Ct.y-1.1,Ct.z+Ct.nz*Et];_.get(Q.x,Q.z).quad(Rt(Q,-st),Rt(Q,st),Rt(lt,st),Rt(lt,-st),[0,-1,0],F)}}if(tt&&(S||D.c==="pedestrian")&&!D.h)for(let J=9;J<et;J+=26){const ot=X.findIndex(bt=>bt.s>=J),Q=X[ot],lt=(J/26|0)%2?1:-1,Rt=(st+(D.c==="pedestrian"?-.6:1.1))*lt,Ct=Q.x+Q.nx*Rt,Et=Q.z+Q.nz*Rt;!t.inBuilding(Ct,Et,.5)&&t.segs.at(Ct,Et).every(bt=>t.ways[bt.way]===D||Math.hypot((bt.ax+bt.bx)/2-Ct,(bt.az+bt.bz)/2-Et)>9)&&r.lamps.push([Ct,Et])}}const x=new ln({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:en});x.onBeforeCompile=D=>{D.uniforms.uSnow=xi.snow,D.uniforms.uDetail={value:h},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position.xz;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform float uSnow; uniform sampler2D uDetail;`).replace("#include <color_fragment>",`#include <color_fragment>
float dt = texture2D(uDetail, vW*.31).r*.5+texture2D(uDetail, vW*.037).r*.5; diffuseColor.rgb *= .62+dt*.76; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8,.85,.93), uSnow*.42*smoothstep(.40,.62,dt));`)};for(const D of _.m.values()){const $=new he(D.geo(),x);$.receiveShadow=!0,r.group.add($)}await o("Raising 3,764 real buildings");const v=Gx(),T={},A=p();r.facadeMats=[];for(const D in tf){T[D]=p();const $=new ln({vertexColors:!0,...v[D],emissive:16777215,emissiveIntensity:0});T[D].mat=$,r.facadeMats.push($)}const P=g("#f6f0e4"),U=(D,$,X,et,st,R=0)=>{const[S,G]=tf[et],q=T[et].get(D.cx,D.cz);for(let tt=0;tt<D.p.length;tt++){const Y=D.p[tt],Mt=D.p[(tt+1)%D.p.length],ct=Mt[0]-Y[0],J=Mt[1]-Y[1],ot=Math.hypot(ct,J);if(ot<.05)continue;const Q=J/ot,lt=-ct/ot,Rt=ot<S/4?ot/S*.15:Math.max(et==="shop"?.25:1/3,Math.round(ot/S*(et==="shop"||et==="brick"?4:3))/(et==="shop"||et==="brick"?4:3)),Ct=(tt*3+D.id)%4/4*(et==="shop"||et==="brick"?1:0);q.quad([Mt[0],$,Mt[1]],[Y[0],$,Y[1]],[Y[0],X,Y[1]],[Mt[0],X,Mt[1]],[Q,0,lt],st,Ct,0,Ct+Rt,(X-$)/G)}},H=(D,$,X)=>{const et=A.get(D.cx,D.cz),st=D.p.map(R=>new Lt(R[0],R[1]));for(const[R,S,G]of Ai.triangulateShape(st,[])){const q=[R,S,G].map(Y=>[D.p[Y][0],$,D.p[Y][1]]),tt=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);et.tri(q[0],tt>0?q[2]:q[1],tt>0?q[1]:q[2],m,X)}},k=(D,$,X,et,st)=>{const R=A.get(D.cx,D.cz),S=D.p.length;for(let G=0;G<S;G++){const q=D.p[G],tt=D.p[(G+1)%S],Y=tt[0]-q[0],Mt=tt[1]-q[1],ct=Math.hypot(Y,Mt);if(ct<.3)continue;const J=Mt/ct,ot=-Y/ct,Q=[q[0]+J*et-Y/ct*et,q[1]+ot*et-Mt/ct*et],lt=[tt[0]+J*et+Y/ct*et,tt[1]+ot*et+Mt/ct*et];R.quad([lt[0],$,lt[1]],[Q[0],$,Q[1]],[Q[0],X,Q[1]],[lt[0],X,lt[1]],[J,0,ot],st),R.quad([lt[0],X,lt[1]],[Q[0],X,Q[1]],[q[0],X,q[1]],[tt[0],X,tt[1]],m,st)}},z=Gn(1850),Z=D=>D[z()*D.length|0];for(const D of t.buildings){const $=Math.min(D.lo,D.floor)-1;if((D.lo+D.hi)/2,D.top=6,D.lm)continue;const X=g("#fff");if(D.k==="brick"){const et=D.l?Math.max(1,D.l):z()<.72?2:1,st=D.floor+4+(et-1)*4;X.set(Z(Wx)).offsetHSL(0,0,(z()-.5)*.06),U(D,D.floor,D.floor+4,"shop",g("#fff").lerp(X,.25)),$<D.floor&&k(D,$,D.floor+.02,.04,g("#8a8178")),et>1&&U(D,D.floor+4,st,"brick",X);const R=.7+z()*.8;k(D,st,st+R,.06,X),k(D,st+R-.3,st+R,.35,Z([P,g("#6b3a30"),g("#3f5a4c"),g("#d9b36a")])),H(D,st+.1,g(Z(ef))),D.top=st+R-D.floor}else if(D.k==="big"){const et=D.hi+(D.l>1?D.l*3.6:5.4);X.set(Z(Xx)),U(D,$,et,"big",X),k(D,et-.2,et+.7,.2,g(Z(["#8b4a3a","#4f6b5c","#7b6a55","#3f5870"]))),H(D,et+.05,g("#98948c")),D.top=et-D.hi}else if(D.k==="canopy"){A.get(D.cx,D.cz);const et=D.hi+4.6;k(D,et,et+.7,.1,g("#f3f3f3")),H(D,et+.7,g("#dadada")),H(D,et,g("#cccccc"))}else{const et=eu(D.p),st=qx(D.p),R=D.k==="shed",S=R?1:D.l||(st>95&&z()<.35?2:1),G=D.hi+(R?2.3:S*3),q=g(Z(ef));if(X.set(Z(Vx)),D.top=G-D.hi+2,R?k(D,$,G,0,X):(U(D,D.hi,G,"siding",X),$<D.hi&&k(D,$,D.hi+.01,.03,g("#8f877c"))),st/et.A>.62){const tt=et.w>=et.d,Y=tt?et.ux:-et.uz,Mt=tt?et.uz:et.ux,ct=(tt?et.w:et.d)/2,J=(tt?et.d:et.w)/2,ot=R?.2:.55,Q=J*(.5+z()*.25),lt=A.get(D.cx,D.cz),Rt=(bt,V,mt)=>[et.cx+bt*Y-V*Mt,mt,et.cz+bt*Mt+V*Y],Ct=Math.hypot(J,Q),Et=Q/J*ot;for(const bt of[-1,1]){const V=[-Mt*bt*Q/Ct,J/Ct,Y*bt*Q/Ct],mt=Rt(-ct-ot,bt*(J+ot),G-Et),dt=Rt(ct+ot,bt*(J+ot),G-Et),Dt=Rt(ct+ot,0,G+Q),xt=Rt(-ct-ot,0,G+Q),rt=ze=>[ze[0],ze[1]-.22,ze[2]];bt>0?lt.quad(mt,dt,Dt,xt,V,q):lt.quad(dt,mt,xt,Dt,V,q);const Ft=V.map(ze=>-ze),Vt=P;bt>0?lt.quad(rt(dt),rt(mt),rt(xt),rt(Dt),Ft,Vt):lt.quad(rt(mt),rt(dt),rt(Dt),rt(xt),Ft,Vt);const fe=[-Mt*bt,0,Y*bt];bt>0?lt.quad(rt(mt),rt(dt),dt,mt,fe,Vt):lt.quad(rt(dt),rt(mt),mt,dt,fe,Vt);for(const ze of[-1,1]){const ki=Rt(ze*(ct+ot),bt*(J+ot),G-Et),En=Rt(ze*(ct+ot),0,G+Q),ds=[Y*ze,0,Mt*ze];ze*bt<0?lt.quad(rt(ki),rt(En),En,ki,ds,Vt):lt.quad(rt(En),rt(ki),ki,En,ds,Vt)}const se=[Rt(bt*ct,-J,G),Rt(bt*ct,J,G),Rt(bt*ct,0,G+Q)],Sn=[Y*bt,0,Mt*bt];bt>0?lt.tri(se[1],se[0],se[2],Sn,X):lt.tri(se[0],se[1],se[2],Sn,X)}if(!R&&z()<.45){const bt=Rt(ct*(z()-.5),J*.4,0),V=G+Q*.3,mt=g("#9a5a48"),dt=.4;for(const[Dt,xt,rt]of[[[-dt,-dt],[dt,-dt],[0,0,-1]],[[dt,-dt],[dt,dt],[1,0,0]],[[dt,dt],[-dt,dt],[0,0,1]],[[-dt,dt],[-dt,-dt],[-1,0,0]]])lt.quad([bt[0]+xt[0],V,bt[2]+xt[1]],[bt[0]+Dt[0],V,bt[2]+Dt[1]],[bt[0]+Dt[0],G+Q+.8,bt[2]+Dt[1]],[bt[0]+xt[0],G+Q+.8,bt[2]+xt[1]],rt,mt);lt.quad([bt[0]-dt,G+Q+.8,bt[2]+dt],[bt[0]+dt,G+Q+.8,bt[2]+dt],[bt[0]+dt,G+Q+.8,bt[2]-dt],[bt[0]-dt,G+Q+.8,bt[2]-dt],m,g("#444"))}}else k(D,G-.15,G+.35,.3,P),H(D,G+.3,q)}}const _t=r.blocks,Nt=(D,$)=>{const X=new he(D,$);X.castShadow=X.receiveShadow=!0,D.computeBoundingSphere(),r.group.add(X)};for(const D in T)for(const $ of T[D].m.values())Nt($.geo(),T[D].mat);for(const D of A.m.values())Nt(D.geo(),a);await o("Planting pines, oaks and maples");const Gt=[Yx(),af("#5f7a35",5),Kx(),af("#d9762b",9)],Jt=[sf(13.5,2.6,4),rf("#5f7a35"),sf(11.5,2.2,.8),rf("#d9762b")],Zt=new Map;for(const D of t.trees){const $=d(D.x,D.z)+","+D.k;(Zt.get($)||Zt.set($,[]).get($)).push(D)}const at=[],pt=Qh(new ln({vertexColors:!0}),.8),gt=new Be,Tt=new Ht;for(const[D,$]of Zt){const X=+D.split(",")[2],et=new Li(Gt[X],pt,$.length);et.castShadow=!0,$.forEach((st,R)=>{st.mesh=et,st.i=R,st.y=t.terrain(st.x,st.z)-.15,gt.position.set(st.x,st.y,st.z),gt.rotation.set(0,st.x*7%6.28,0);const S=st.s*(X===0?1.15:1);gt.scale.set(S,S*(.85+(st.z*13%1+1)%1*.35),S),gt.updateMatrix(),et.setMatrixAt(R,gt.matrix);const G=.82+(st.x*3.7%1+1)%1*.32;X===3?Tt.setHSL(.02+(st.z*1.7%1+1)%1*.11,.62,.72):Tt.setRGB(G*(1+((st.z*.77%1+1)%1-.5)*.25),G,G*.92),et.setColorAt(R,Tt)}),et.computeBoundingSphere(),r.group.add(et),at.push({m:et,near:Gt[X],far:Jt[X],c:et.boundingSphere.center,r:et.boundingSphere.radius})}r.lod=(D,$,X,et=130)=>{for(const st of _t)st.m.userData.off||(st.m.visible=Math.hypot(st.c.x-D,st.c.z-$)-st.r<X);for(const st of at){const R=Math.hypot(st.c.x-D,st.c.z-$)-st.r,S=R>et?st.far:st.near;st.m.geometry!==S&&(st.m.geometry=S),st.m.castShadow=R<90,st.m.visible=R<X}};const It=new nf,Wt=g("#4c94a8");for(const D of t.creeks)for(let $=0;$+1<D.p.length;$++){const[X,et]=D.p[$],[st,R]=D.p[$+1],S=Math.hypot(st-X,R-et),G=Math.ceil(S/5),q=(R-et)/S*1.7,tt=-(st-X)/S*1.7;for(let Y=0;Y<G;Y++){const Mt=(ct,J)=>{const ot=X+(st-X)*ct,Q=et+(R-et)*ct;return[ot+q*J,t.terrain(ot+q*J,Q+tt*J)+.1,Q+tt*J]};It.quad(Mt(Y/G,1),Mt(Y/G,-1),Mt((Y+1)/G,-1),Mt((Y+1)/G,1),m,Wt)}}for(const D of t.ponds){const $=D.p.slice(0,-1).map(X=>new Lt(...X));for(const X of Ai.triangulateShape($,[]))It.tri(...X.map(et=>[$[et].x,D.y-.05,$[et].y]),m,Wt)}const ee=new bc({vertexColors:!0,shininess:120,specular:10075084,transparent:!0,opacity:.88,side:en,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});r.group.add(new he(It.geo(),ee));const O=new qt;O.cyl(0,0,0,.2,.14,.5,"#1f3a30",8).cyl(0,.5,0,.07,.05,3.1,"#1f3a30",6).cyl(0,3.6,0,.12,.24,.12,"#1f3a30",6).cyl(0,4.3,0,.28,.03,.3,"#1f3a30",6);const vt=Hn(O.parts),ft=Rr(new xe(.24,.14,.6,6).toNonIndexed(),"#ffffff");ft.translate(0,4,0),r.lampGlow=new sn({color:16773840});const ut=new Li(vt,a,r.lamps.length),ht=new Li(ft,r.lampGlow,r.lamps.length);return ut.castShadow=!0,r.lamps.forEach(([D,$],X)=>{gt.position.set(D,t.terrain(D,$),$),gt.rotation.set(0,0,0),gt.scale.setScalar(1),gt.updateMatrix(),ut.setMatrixAt(X,gt.matrix),ht.setMatrixAt(X,gt.matrix),t.addProp(D,$,.12,4)}),r.group.add(ut,ht),r.cull=D=>{D.updateMatrixWorld(!0);const $=new Bi,X=new cs;for(const et of D.children)et.userData.far||at.some(st=>st.m===et)||($.setFromObject(et).getBoundingSphere(X),X.radius<900&&_t.push({m:et,c:X.center.clone(),r:X.radius}))},r.cull(r.group),r}function wc(i,t,e){const n=Gn(e),s=i.attributes.position,r=new Map;for(let a=0;a<s.count;a++){const o=[s.getX(a),s.getY(a),s.getZ(a)].map(c=>c.toFixed(2)).join();let l=r.get(o);l||r.set(o,l=[n()-.5,n()-.5,n()-.5]),s.setXYZ(a,s.getX(a)+l[0]*t,s.getY(a)+l[1]*t,s.getZ(a)+l[2]*t)}return i.computeVertexNormals(),i}function Ur(i,t,e,n,s){const r=new Ht(t),a=new Ht(e),o=new Ht,l=i.attributes.position,c=new Float32Array(l.count*3);for(let h=0;h<l.count;h++)o.lerpColors(r,a,Math.max(0,Math.min(1,(l.getY(h)-n)/(s-n)))),c.set([o.r,o.g,o.b],h*3);return i.setAttribute("color",new Ae(c,3)),i.deleteAttribute("uv"),i}function Nr(i,t,e){const n=new xe(i*.6,i,t,5,1,!0).toNonIndexed();return n.translate(0,t/2,0),n.deleteAttribute("uv"),Rr(n,e)}function sf(i,t,e){const n=new In(t,i,5,1,!0).toNonIndexed();return n.translate(0,e+i/2,0),Hn([Nr(.4,e+1,"#8a5a3c"),Ur(n,"#2b452c","#587a40",e,e+i)])}function rf(i){const t=new Ka(3,0);return t.scale(1,.8,1),t.translate(0,4.9,0),Hn([Nr(.4,3,"#6b5442"),Ur(t,"#"+new Ht(i).multiplyScalar(.45).getHexString(),"#"+new Ht(i).offsetHSL(.02,0,.1).getHexString(),2.8,7.2)])}function Yx(){const i=[Nr(.42,9,"#8a5a3c")];for(let t=0;t<5;t++){const e=4.6+t*2.5,n=2.9-t*.5,s=wc(new In(n,4,7,1,!0).toNonIndexed(),.7,t+2);s.translate(0,e+1.6,0),i.push(Ur(s,"#28402a","#58793f",e-.6,e+3.4))}return Hn(i)}function Kx(){const i=[Nr(.35,2,"#7a4a35")];for(let t=0;t<4;t++){const e=wc(new In(2.4-t*.48,3.8,7,1,!0).toNonIndexed(),.45,t+20);e.translate(0,2.6+t*2.1,0),i.push(Ur(e,"#2f4d30","#6e8a4a",.8+t*2.1,4.5+t*2.1))}return Hn(i)}function af(i,t){const e=Gn(t),n=[Nr(.4,4,"#6b5442")],s="#"+new Ht(i).offsetHSL(.02,0,.12).getHexString(),r="#"+new Ht(i).multiplyScalar(.42).getHexString();for(const[a,o,l,c]of[[0,5.4,0,2.6],[1.7,4.6,.5,1.8],[-1.5,4.7,.9,1.9],[.2,4.5,-1.7,1.8]]){const h=wc(new Ka(c,c>1.85?1:0),.75,t+(e()*99|0));h.scale(1,.8,1),h.translate(a,o,l),n.push(Ur(h,r,s,2.8,7.4))}return Hn(n)}const Ja={day:{name:"Golden Afternoon",icon:"☀️",top:"#2f7fd0",mid:"#8cc6ec",low:"#f6e6c4",sun:"#fff0cf",sunI:3.3,hemi:"#d3e6ff",ground:"#b5a27a",hemiI:2.5,dir:[-.55,.62,.5],fog:"#cfdde0",near:260,far:1900,win:.02,exp:1,snow:0},sunset:{name:"Sierra Sunset",icon:"🌇",top:"#33457f",mid:"#e0785c",low:"#ffc46b",sun:"#ffb066",sunI:3,hemi:"#e6c0b0",ground:"#a88668",hemiI:2.2,dir:[-.85,.27,.3],fog:"#e8a688",near:180,far:1500,win:.75,exp:1,snow:0},xmas:{name:"Cornish Christmas",icon:"🎄",top:"#0a1233",mid:"#26346b",low:"#6d6a97",sun:"#a9bfff",sunI:1.15,hemi:"#7f92d8",ground:"#7a82b4",hemiI:2,dir:[.4,.7,-.45],fog:"#46507f",near:90,far:950,win:1.35,exp:1.1,snow:1}};function Zx(i){const t={top:{value:new Ht},mid:{value:new Ht},low:{value:new Ht},sunC:{value:new Ht},sun:{value:new W(0,1,0)},t:xi.time,stars:{value:0},oct:{value:5}},e=new he(new Ie(3200,32,20),new Dn({side:cn,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 top,mid,low,sunC,sun; uniform float t,stars,oct;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ if(float(i)>=oct){ s+=a; break; } s+=a*n(p); p=p*2.03+7.1; a*=.5; } return s; }
      void main(){ vec3 v=normalize(d); float y=v.y; vec3 c=mix(low,mid,smoothstep(-.02,.22,y)); c=mix(c,top,smoothstep(.15,.75,y));
        float s=max(dot(v,sun),0.); c+=sunC*(pow(s,900.)*3.+pow(s,24.)*.28+pow(s,5.)*.12);
        if(y>.02){ vec2 q=v.xz/(y+.16)*1.25; float f=smoothstep(.5,.82,fbm(q+t*.006)); vec3 cc=mix(mix(low,vec3(1.),.45),sunC,.35*pow(s,3.)); c=mix(c,cc*(stars>.5?.35:1.),f*smoothstep(.02,.2,y)*.75);
          if(stars>.5){ vec2 g=v.xz/(y+.4)*90.; float k=h(floor(g)); c+=step(.988,k)*smoothstep(.5,.0,length(fract(g)-.5))*(1.-f)*(.6+.4*sin(t*2.+k*900.)); } }
        gl_FragColor=vec4(c,1.); #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`.replace("gl_FragColor=vec4(c,1.); #include",`gl_FragColor=vec4(c,1.);
#include`)}));return e.renderOrder=5,e.frustumCulled=!1,i.add(e),{mesh:e,u:t}}const Cn=[{id:"holbrooke",name:"Holbrooke Hotel",icon:"🏨",fact:"Open since the Gold Rush era: the Holbrooke dates to 1862, and guests are said to have included Mark Twain.",bean:"Do they have a pet policy? I AM the pet policy."},{id:"deloro",name:"Del Oro Theatre",icon:"🎬",fact:"This Art Deco movie palace opened in 1942. Its neon tower is the easiest thing to spot downtown.",bean:"One popcorn please. On the floor. That’s where I eat it."},{id:"arts",name:"The Center for the Arts",icon:"🎭",fact:"Concerts, comedy and theatre fill this West Main Street hall all year.",bean:"I do a one-dog show. It’s mostly howling."},{id:"lola",name:"Lola Montez House",icon:"💃",fact:"Dancer Lola Montez, famous for her “Spider Dance”, lived here in the 1850s and kept a pet bear.",bean:"A pet BEAR? So that’s where Major learned to drive."},{id:"library",name:"Royce Branch Library",icon:"📚",fact:"A Carnegie library named for philosopher Josiah Royce, who was born in Grass Valley in 1855.",bean:"I have devoured many books. Literally."},{id:"clock",name:"Main & Mill Clock Tower",icon:"🕰️",fact:"Mill Street’s storefronts meet Main Street here, in the heart of the historic downtown.",bean:"It’s dinner o’clock. It’s always dinner o’clock."},{id:"emmanuel",name:"Emmanuel Episcopal Church",icon:"⛪",fact:"Built in 1858, this is one of the oldest churches in the Gold Country.",bean:"Bless this bone."},{id:"stjoseph",name:"St. Joseph’s Cultural Center",icon:"🌹",fact:"Once Mount Saint Mary’s convent and orphanage, founded in the 1860s. It now has a rose garden and a museum.",bean:"I smelled every rose. And one bee. Ow."},{id:"stpatrick",name:"St. Patrick’s Church",icon:"☘️",fact:"Irish miners helped build Grass Valley’s Catholic community in the 1850s.",bean:"I’m wearing green on the inside. I ate grass."},{id:"cottage",name:"Bourn Cottage",icon:"🏡",fact:"Architect Willis Polk designed this stone “cottage” in the 1890s for the owner of the Empire Mine.",bean:"If this is a cottage, my kennel is a crumb."},{id:"empire",name:"Empire Mine",icon:"⛏️",fact:"Miners took 5.8 million ounces of gold from 367 miles of tunnels here between 1850 and 1956.",bean:"367 miles of digging?! These are my people."},{id:"headframe",name:"Rowe Headframe",icon:"🗼",fact:"Headframes held the wheels that hoisted ore, and miners, out of the deep shafts.",bean:"World’s tallest scratching post. Don’t tell Tiger."},{id:"northstar",name:"North Star Mining Museum",icon:"⚙️",fact:"This old powerhouse holds a 30-foot Pelton wheel, driven by jets of water to power the mine.",bean:"A hamster wheel for a VERY big hamster."},{id:"fair",name:"Nevada County Fairgrounds",icon:"🎡",fact:"Tall ponderosa pines shade the fairgrounds, home of the county fair and the Draft Horse Classic.",bean:"Corn dogs?! Wait. Corn… DOGS?"},{id:"gilmore",name:"Lyman Gilmore School",icon:"✈️",fact:"Aviation pioneer Lyman Gilmore, who claimed a powered flight in 1902, had his airfield on this site.",bean:"Ears out. Ready for take-off."},{id:"condon",name:"Condon Park",icon:"🥏",fact:"Condon Park has a disc golf course under the trees, a skatepark and the LOVE Building.",bean:"They throw frisbees at POLES here. What a waste."},{id:"memorial",name:"Memorial Park",icon:"🛝",fact:"Generations of kids have swum, played ball and picnicked at Memorial Park.",bean:"I am an excellent shortstop. I never give the ball back."},{id:"cityhall",name:"Grass Valley City Hall",icon:"🏛️",fact:"Grass Valley was incorporated in 1860 and grew into the biggest town in Nevada County’s mining country.",bean:"I’m running for mayor. Okay, I’m running for a squirrel."}];function jx(i,t,e){const n=new Me,s=[];e.add(n);const r=Gn(49),a={};i.buildings.forEach(x=>{x.lm&&(a[x.lm]=x)});const o=(x,v,T=A=>A!=="service"&&A!=="track")=>{let A={d:1e9};for(const P of i.ways)if(!(!T(P.c)||P.b))for(let U=0;U+1<P.n.length;U++){const H=i.nodes[P.n[U]],k=i.nodes[P.n[U+1]];if(Math.abs(H[0]-x)>400||Math.abs(H[1]-v)>400)continue;const z=or(x,v,H[0],H[1],k[0],k[1]);z.d<A.d&&(A=z)}return A},l={},c={},h=(x,v)=>{const T=a[x],A=eu(T.p),P=v?{x:v[0],z:v[1]}:["cottage","love","clubhouse","headframe","northstar"].includes(x)?o(A.cx,A.cz,Z=>Z!=="track"):o(A.cx,A.cz);let U=null;for(const[Z,_t,Nt,Gt]of[[A.ux,A.uz,A.d,A.w],[-A.ux,-A.uz,A.d,A.w],[-A.uz,A.ux,A.w,A.d],[A.uz,-A.ux,A.w,A.d]]){const Jt=Z*(P.x-A.cx)+_t*(P.z-A.cz);(!U||Jt>U.s)&&(U={s:Jt,dx:Z,dz:_t,w:Nt,d:Gt})}const H=new Me;H.position.set(A.cx,T.floor,A.cz),H.rotation.y=Math.atan2(U.dx,U.dz),n.add(H),T.top=12;const k=A.cx+U.dx*(U.d/2+8),z=A.cz+U.dz*(U.d/2+8);return c[x]=[k,z],{g:H,w:U.w,d:U.d,drop:Math.max(.5,T.floor-T.lo+1),b:T}},f=t.paneMat=new ln({vertexColors:!0,emissive:16758622,emissiveIntensity:0}),u=(x,v)=>(x.g.add(v.mesh(t.plain,t.glow)),v.pk&&x.g.add(v.pk.mesh(f)),x.g),d=(x,v,T="#8a8178")=>v.box(0,-x.drop,0,x.w+.3,x.drop+.15,x.d+.3,T),p=(x,v,T,A,P,U,H=0,k="#fbf6ea")=>{x.box(v,T,A,H?.12:P+.3,U+.3,H?P+.3:.12,k),t.panes.push([x,v+(H?H*.05:0),T+.15,A+(H?0:.05),H?.12:P,U,H?P:.12])};t.panes=[];const _="#6f93a5",g=(x,v,T,A=1.1,P=2.1,U=1)=>{const H=Math.max(1,Math.round(v.d*U/4.5));for(const k of T)for(const z of[-1,1])for(let Z=0;Z<H;Z++)p(x,z*v.w*U/2,k,(-.5+(Z+.5)/H)*v.d*U,A,P,z)},m=x=>{x.pk=new qt;for(const v of t.panes)v[0]===x&&x.pk.box(v[1],v[2],v[3],v[4],v[5],v[6],_);t.panes=t.panes.filter(v=>v[0]!==x)},y=(x,v,T,A,P,U,H,k,z=0)=>{const Z=Dr(v,T,A,k);return Z.position.set(P,U,H),Z.rotation.y=z,x.g.add(Z),Z},b=(x,v,T,A,P,U,H,k)=>{x.box(v,0,T,P,A,P,H),x.box(v,A,T,P+.4,.3,P+.4,"#fff"),x.box(v,A+.3,T,P*.8,2.2,P*.8,H);for(const z of[-1,1])x.box(v+z*P*.4,A+.7,T,.1,1.4,.8,"#4a3a30"),x.box(v,A+.7,T+z*P*.4,.8,1.4,.1,"#4a3a30");x.hip(v,A+2.5,T,P*1.02,U,P*1.02,k,.01),x.box(v,A+2.5+U,T,.12,1.5,.12,"#ffe9a8").box(v,A+3.3+U,T,.8,.12,.12,"#ffe9a8")};{const x=h("holbrooke",[-30,-60]),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,8.6,x.d,"#a84f3a"),v.box(0,8.6,0,x.w+.7,.5,x.d+.7,"#f4ead6"),v.box(0,9.1,T-.3,x.w,.9,.4,"#a84f3a"),v.box(0,10,T-.3,x.w+.3,.2,.7,"#f4ead6"),v.box(0,8.4,0,x.w-1,.8,x.d-1,"#6b5d52");const A=Math.round(x.w/3.4);for(let P=0;P<A;P++){const U=-x.w/2+(P+.5)*x.w/A;p(v,U,5.2,T,1.1,2.3),v.add(new xe(.72,.72,.12,16,1,!1,0,Math.PI),"#fbf6ea",U,7.75,T,Math.PI/2,Math.PI/2,0),v.box(U,.1,T,1.9,3.1,.14,"#33483e"),t.panes.push([v,U,.5,T+.04,1.5,2.3,.14]),v.add(new xe(.95,.95,.14,18,1,!1,0,Math.PI),"#f4ead6",U,3.2,T+.02,Math.PI/2,Math.PI/2,0)}v.box(0,4.15,T+1.05,x.w,.22,2.2,"#f4ead6"),v.box(0,7.7,T+1.1,x.w+.4,.2,2.5,"#5a6b61");for(let P=0;P<=A;P++){const U=-x.w/2+.15+P*(x.w-.3)/A;v.box(U,0,T+2,.16,7.7,.16,"#fffaf0")}v.box(0,5.3,T+2,x.w,.1,.1,"#fffaf0");for(let P=-x.w/2+.3;P<x.w/2;P+=.42)v.box(P,4.35,T+2,.05,.95,.05,"#fffaf0");g(v,x,[1.1,5.2]),m(v),u(x,v),y(x,"HOLBROOKE HOTEL",Math.min(15,x.w*.6),1.35,0,8.32+.55,T+.46,{bg:"#1f3a30"}),y(x,"EST. 1862",3,.7,0,3.72,T+2.18,{bg:"#1f3a30"})}{const x=h("deloro",[-24,135]),v=new qt,T=x.d/2,A=x.w;d(x,v),v.box(0,0,-.5,A,9,x.d-1,"#e8d5b0"),v.box(0,0,T-.4,A,10.4,.8,"#f1e0bd");for(let P=0;P<3;P++)v.box(0,8.2+P*.7,T+.02,A,.22,.12,"#3fa39a");v.box(0,0,T-.2,5.4,14.5,1.6,"#f6e7c6"),v.box(0,14.5,T-.2,4.2,2.6,1.3,"#f1dcb2"),v.box(0,17.1,T-.2,3,2.6,1.05,"#f6e7c6"),v.box(0,19.7,T-.2,1.5,2.4,.8,"#f1dcb2"),v.cyl(0,22.1,T-.2,.22,.02,5.2,"#ffd97a",8),v.ball(0,22.3,T-.2,.5,"#ff6f61",!0);for(const P of[-1,1]){for(let U=0;U<4;U++)v.box(P*(1.15+U*.42),5.4,T+.66,.1,9-U*.4,.12,["#ff4f6d","#ffb03a","#35d0c3","#ff4f6d"][U],0,!0);v.box(P*A*.34,0,T+.04,A*.22,3,.1,"#5a2130")}v.box(0,3.6,T+1.9,A*.8,1.5,3.6,"#c93b4a"),v.box(0,3.45,T+1.9,A*.8+.2,.16,3.8,"#fff3c4",0,!0),v.box(0,5.1,T+1.9,A*.8+.2,.14,3.8,"#ffb03a",0,!0);for(let P=-A*.38;P<=A*.38;P+=.8)for(let U=.6;U<3.6;U+=.9)v.ball(P,3.42,T+U,.09,"#fff6d8",!0);for(const P of[-2,-.7,.7,2])v.box(P,0,T+.62,1.1,2.7,.1,"#35333b");v.box(0,0,T+1.4,1.5,2.2,1,"#e2b04a"),m(v),u(x,v),y(x,"DEL ORO",1.65,8.6,0,10.4,T+.68,{vertical:!0,bg:"#7a1f30",fg:"#ffe27a",font:"Impact, sans-serif",glow:1.1}),y(x,"NOW SHOWING: GOOD BOY 2",A*.74,1.1,0,4.36,T+3.73,{bg:"#fff8e4",fg:"#33202a",font:"Impact, sans-serif",glow:.8});for(const P of[-1,1])y(x,"BONES & BARKS",3.2,1.1,P*(A*.4+.03),4.36,T+1.9,{bg:"#fff8e4",fg:"#33202a",font:"Impact, sans-serif",glow:.8},P*Math.PI/2)}{const x=h("arts",[-100,-74]),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,9,x.d,"#c9bda8"),v.box(0,0,T+.1,x.w,9.8,.4,"#4b4f5a"),v.box(0,.2,T+.3,x.w*.8,3.2,.15,_);for(let A=-3;A<=3;A++)v.box(A*x.w*.11,.2,T+.36,.12,3.2,.14,"#22252c");v.box(0,3.5,T+1.4,x.w*.86,.35,2.4,"#e0584a"),v.box(0,9,0,x.w-.8,.1,x.d-.8,"#807a70");for(let A=0;A<5;A++)v.box(-x.w*.36+A*x.w*.18,4.5,T+.32,x.w*.08,3.9,.1,["#e0584a","#f0b23c","#46b5a3","#4b83c9","#a45bb5"][A],0,!0);for(const A of[-1,1])for(let P=0;P<5;P++)v.box(A*x.w/2,1,(-.4+P*.2)*x.d,.16,6.5,x.d*.1,P%2?"#4b4f5a":"#e0584a");u(x,v),y(x,`THE CENTER
FOR THE ARTS`,x.w*.58,2.6,0,6.6,T+.5,{bg:"#22252c",fg:"#ffffff",font:"Helvetica, Arial, sans-serif",border:!1,glow:.9})}{const x=h("lola",[-120,265]),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,4.2,x.d,"#fbf7ee"),v.gable(0,4.2,0,x.w+1,2.8,x.d+1,"#5b5148"),v.box(0,3,T+1,x.w+.6,.2,2.4,"#5b5148");for(let A=0;A<5;A++)v.box(-x.w/2+.2+A*(x.w-.4)/4,0,T+2,.2,3,.2,"#fff");v.box(0,-.4,T+1,x.w+.4,.5,2.4,"#b9a88e");for(const A of[-1,1]){p(v,A*x.w*.28,.9,T,1.1,1.7);for(const P of[-1,1])v.box(A*x.w*.28+P*.95,.85,T+.06,.5,2,.1,"#2f6b4f");v.box(A*x.w*.3,4.3,-1,.8,4.1,.8,"#9a5a48")}v.box(0,0,T+.05,1.2,2.5,.1,"#8a2f3b"),v.add(new Ie(.5,12,10),"#6b4630",x.w*.36,.6,T+1.3,0,0,0,1,1.2,1).ball(x.w*.36,1.45,T+1.4,.36,"#6b4630").ball(x.w*.36,1.4,T+1.72,.16,"#a9805c").ball(x.w*.36-.24,1.72,T+1.35,.12,"#6b4630").ball(x.w*.36+.24,1.72,T+1.35,.12,"#6b4630").ball(x.w*.36,1.45,T+1.87,.05,"#111"),g(v,x,[.9],1,1.6),m(v),u(x,v),y(x,"HOME OF LOLA MONTEZ",5.4,.7,0,3.55,T+2.24,{})}{const x=h("library",[-45,165]),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,6.4,x.d,"#b9654b"),v.box(0,6.4,0,x.w+.8,.6,x.d+.8,"#f1e8d6"),v.box(0,0,T+.8,6,5,1.6,"#f1e8d6"),v.gable(0,5,T+1,6.8,1.5,2.4,"#e2d6bf",!0);for(const A of[-2.4,-1,1,2.4])v.cyl(A,0,T+2,.28,.22,5,"#fffaf0");for(let A=0;A<3;A++)v.box(0,-.2-A*.2,T+2.2+A*.4,5.8,.3,.8,"#cfc6b4");v.box(0,0,T+1.62,1.6,3,.08,"#4d3324");for(const A of[-1,1])p(v,A*x.w*.36,1.7,T,1.4,2.8);g(v,x,[1.7],1.2,2.8),m(v),u(x,v),y(x,"PUBLIC LIBRARY",4.6,.62,0,4.62,T+2.32,{bg:"#e2d6bf",fg:"#4d3324",border:!1})}{const x=h("cityhall",[120,-110]),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,7,x.d,"#d9c7a6"),v.box(0,7,0,x.w+.8,.7,x.d+.8,"#8a5a40");const A=Math.max(3,Math.round(x.w/3));for(let P=0;P<A;P++){const U=-x.w/2+(P+.5)*x.w/A;p(v,U,4.2,T,1.2,1.7),p(v,U,.9,T,1.2,1.9)}g(v,x,[.9,4.2]),v.cyl(x.w*.4,7,T-1.4,.08,.05,7,"#ddd",6),v.box(x.w*.4+.95,12.4,T-1.4,1.9,1.2,.06,"#f3f3f3").box(x.w*.4+.95,12.4,T-1.4,1.9,.2,.08,"#c0392b"),m(v),u(x,v),y(x,"CITY OF GRASS VALLEY",x.w*.6,.9,0,7.35,T+.46,{})}{const x=h("union",[-24,110]),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w*.94,9,x.d*.94,"#e6dcc6"),v.box(0,9,0,x.w*.97,.8,x.d*.97,"#5a7a6b");const A=Math.max(3,Math.round(x.w/3));for(let P=0;P<A;P++){const U=(-.5+(P+.5)/A)*x.w*.94;p(v,U,5,T*.94,1.2,2.4),p(v,U,.6,T*.94,1.7,2.6)}g(v,x,[.9,5],1.1,2.1,.94),m(v),u(x,v),y(x,"THE UNION",x.w*.55,1.1,0,4.1,T*.94+.16,{bg:"#1c2b45"})}{const x=h("goldminers"),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,11,x.d,"#d8c39c"),v.hip(0,11,0,x.w+1.6,3.4,x.d+1.6,"#6a4a3a",.45);for(let A=0;A<3;A++)for(let P=-x.w/2+2;P<x.w/2-1;P+=3.4)p(v,P,A*3.6+1,T,1.5,1.7),v.box(P,A*3.6+1,-T,1.6,1.8,.14,_);g(v,x,[1,4.6,8.2],1.4,1.7),m(v),u(x,v),y(x,"GOLD MINERS INN",9,1.2,0,10.9,T+.9,{bg:"#5a2f22"})}for(const[x,v,T,A]of[["emmanuel","#b5483c","#4c4c54","EMMANUEL · 1858"],["stpatrick","#e9e0cd","#5b6b5a","ST. PATRICK’S"],["stjoseph","#b0614a","#55585c","ST. JOSEPH’S"]]){const P=h(x),U=new qt,H=P.d/2,k=P.w>P.d*1.3;if(d(P,U),U.box(0,0,0,P.w,6,P.d,v),U.gable(0,6,0,P.w+.8,Math.min(6.5,(k?P.d:P.w)*.5),P.d+.8,T,!k),x==="stpatrick")for(const z of[-1,1])b(U,z*P.w*.36,H-1,9,3.2,5,v,T);else b(U,k?0:P.w*.3,H,8.5,3.2,6.5,v,T);U.box(k?0:-P.w*.08,0,H+(k?1.62:.02),1.8,3,.12,"#5b3524");for(const z of[-1,1])for(let Z=-2;Z<=2;Z++)p(U,z*P.w/2,1.5,Z*P.d*.17,1,2.8,z,"#f0e2b8");t.panes.forEach(z=>{z[0]===U&&U.box(z[1],z[2],z[3],z[4],z[5],z[6],["#e2574c","#4c8fe2","#f0b73c","#58b368"][r()*4|0],0,!0)}),t.panes=t.panes.filter(z=>z[0]!==U),u(P,U),y(P,A,3.8,.7,k?0:-P.w*.08,3.7,H+(k?1.72:.12),{})}const M=(x,v,T,A,P,U,H)=>{x.box(v,T,A,P,U,H,"#8d8276");for(let k=0;k<P*U*.55;k++){const z=.35+r()*.6;x.box(v+(r()-.5)*(P-z),T+r()*(U-z*.6),A,z,z*.6,H+.12,["#9c9184","#7a7067","#a89a86","#8a7b68"][r()*4|0])}for(let k=0;k<H*U*.4;k++){const z=.35+r()*.6;x.box(v,T+r()*(U-z*.6),A+(r()-.5)*(H-z),P+.12,z*.6,z,["#9c9184","#7a7067","#a89a86"][r()*3|0])}};{const x=h("cottage",[1170,1170]),v=new qt,T=x.d/2;d(x,v),M(v,0,0,0,x.w*.96,4.2,x.d*.96),v.box(0,4.2,0,x.w*.97,2.6,x.d*.97,"#8e3f33"),v.gable(0,6.8,0,x.w+1.4,4.4,x.d+1.4,"#594a42");for(const A of[-1,1])v.gable(A*x.w*.28,5.4,T*.7,4.4,3.2,x.d*.55,"#594a42",!0),p(v,A*x.w*.28,4.6,T*.98,1.8,1.6),p(v,A*x.w*.28,1.2,T*.98,2,1.8),M(v,A*x.w*.42,4,-1,1.5,8.4,1.5);v.box(0,0,T,1.7,2.9,.3,"#3e2a20"),g(v,x,[1.2],1.6,1.7,.97),m(v),u(x,v)}{const x=h("clubhouse"),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,3.4,x.d,"#7f3b30"),v.gable(0,3.4,0,x.w+1.6,3.4,x.d+1.6,"#54473f");for(let A=-x.w/2+1.6;A<x.w/2;A+=3)p(v,A,1,T,1.3,1.5);m(v),u(x,v)}const I=(x,v,T="#6d4d35")=>{const A=new qt,P=1.5,U=3.6;for(const H of[-1,1])for(const k of[-1,1])A.beam([H*U,-1,k*U],[H*P,v,k*P],.26,T);for(let H=1;H<6;H++){const k=H/6,z=U+(P-U)*k,Z=v*k,_t=U+(P-U)*(k+1/6),Nt=v*(k+1/6);for(const Gt of[-1,1])A.beam([-z,Z,Gt*z],[z,Z,Gt*z],.13,T).beam([Gt*z,Z,-z],[Gt*z,Z,z],.13,T),H<6&&A.beam([-z,Z,Gt*z],[_t,Nt,Gt*_t],.09,T).beam([Gt*z,Z,z],[Gt*_t,Nt,-_t],.09,T)}A.beam([0,v-.5,2],[0,0,13],.24,T),A.beam([-1,v-.5,1.5],[-3,-1,12],.24,T).beam([1,v-.5,1.5],[3,-1,12],.24,T),A.box(0,v,0,4.4,.3,4.4,T),A.gable(0,v+3.2,0,4.8,1.4,4.8,"#7c4436");for(const H of[-2,2])for(const k of[-2,2])A.box(H,v+.3,k,.18,3,.18,T);x.add(A.mesh(t.plain,t.glow));for(const H of[-.6,.6]){const k=new qt;k.add(new Ve(1.25,.11,6,22),"#2f3136");for(let _t=0;_t<4;_t++)k.beam([Math.cos(_t*.785)*-1.2,Math.sin(_t*.785)*-1.2,0],[Math.cos(_t*.785)*1.2,Math.sin(_t*.785)*1.2,0],.05,"#2f3136");const z=k.mesh(t.plain);z.rotation.y=Math.PI/2,z.position.set(H,v+1.7,0);const Z=new Me;Z.add(z),x.add(Z),s.push(_t=>{z.rotation.z=_t*1.4})}};{const x=h("headframe");I(x.g,20)}const L=(x,v,T=0,A=0)=>{A&&B(x,v,A);const P=new Me;return P.position.set(x,i.terrain(x,v),v),P.rotation.y=T,n.add(P),{g:P}},F=new ve().makeScale(0,0,0),B=(x,v,T)=>{for(const A of i.trees)Math.hypot(A.x-x,A.z-v)<T&&(A.gone=!0,A.mesh.setMatrixAt(A.i,F),A.mesh.instanceMatrix.needsUpdate=!0)},w=(x,v)=>[(v+121.063)*86260,-(x-39.2185)*110990];{const[x,v]=w(39.2062,-121.0467),T=L(x,v,.2,16),A=new qt;A.box(0,-1.5,0,15,6.5,11,"#8a4034"),A.gable(0,5,0,16,3.6,12,"#7d8288"),A.box(0,5,-3.6,8,7,5,"#8a4034"),A.gable(0,12,-3.6,9,2.4,6,"#7d8288");for(let z=-2;z<=2;z++)A.box(z*2.6,1.6,5.52,1.4,1.8,.1,_);u(T,A),y(T,"EMPIRE MINE",9,1.6,0,4.4,5.62,{bg:"#2b211a",fg:"#ffd257"}),i.addProp(x,v,7.5,14);const[P,U]=w(39.20665,-121.0463),H=L(P,U,2.4,9),k=new qt;for(let z=0;z<3;z++){const Z=z*2.6-2.6;k.box(Z,.45,0,1.9,1,1.3,"#5b5f66"),k.ball(Z,1.4,0,.75,z===1?"#ffc21a":"#8a7a66",!1,.55);for(const _t of[-1,1])for(const Nt of[-.6,.6])k.add(new xe(.28,.28,.1,12),"#2f3136",Z+Nt,.28,_t*.55,Math.PI/2,0,0)}for(const z of[-.45,.45])k.box(0,0,z,10,.08,.1,"#4a3a30");u(H,k),i.addProp(P,U,2,2),l.empire=[x,v]}{const x=h("northstar"),v=new qt,T=x.d/2;d(x,v),M(v,0,0,0,x.w*.97,5,x.d*.97),v.gable(0,5,0,x.w+1.2,4,x.d+1.2,"#7a3a30");for(const z of[-1,1])p(v,z*x.w*.28,1.4,T,1.6,2.2);v.box(0,0,T,3,3.6,.3,"#4a3528"),m(v),u(x,v),y(x,"NORTH STAR POWERHOUSE",8,1,0,4.6,T+.3,{bg:"#2b211a"});const A=new qt,P=4.57;A.add(new Ve(P,.22,8,48),"#8a3b2c"),A.add(new Ve(P*.55,.1,6,36),"#8a3b2c"),A.add(new xe(.5,.5,1.2,14),"#3a3b40",0,0,0,Math.PI/2);for(let z=0;z<12;z++){const Z=z*Math.PI/6;A.beam([0,0,0],[Math.cos(Z)*P,Math.sin(Z)*P,0],.08,"#8a3b2c")}for(let z=0;z<40;z++){const Z=z/40*6.283;A.add(new Ie(.3,8,6),"#c9a25a",Math.cos(Z)*(P+.3),Math.sin(Z)*(P+.3),0,0,0,Z,.55,1,1.3)}const U=A.mesh(t.plain);U.position.set(x.w/2+6.4,P+.9,T-2),x.g.add(U),s.push(z=>{U.rotation.z=-z*.9});const H=new qt;for(const z of[-1,1])H.beam([x.w/2+4.2,0,T-2+z],[x.w/2+6.4,P+.9,T-2+z],.16,"#4a3528").beam([x.w/2+8.6,0,T-2+z],[x.w/2+6.4,P+.9,T-2+z],.16,"#4a3528");u(x,H);const k=x.g.localToWorld(new W(x.w/2+6.4,0,T-2));x.g.updateMatrixWorld(),k.copy(x.g.localToWorld(new W(x.w/2+6.4,0,T-2))),B(k.x,k.z,9),i.addProp(k.x,k.z,2.6,9)}const E=(x,v,T)=>{for(let A=0;A<160;A+=5)for(let P=0;P<6.28;P+=.5){const U=x+Math.cos(P)*A,H=v+Math.sin(P)*A;let k=!0;for(let z=0;z<6.28&&k;z+=.52)for(const Z of[.35,.7,1]){const _t=U+Math.cos(z)*T*Z,Nt=H+Math.sin(z)*T*Z;if(i.surface(_t,Nt).road||i.inBuilding(_t,Nt,1)){k=!1;break}}if(k)return[U,H]}return[x,v]};{const[x,v]=E(-1350,1420,12),T=L(x,v,.8,17),A=13,P=new qt;for(const gt of[-1,1]){P.add(new Ve(A,.16,8,48),"#ff5fa2",0,0,gt*1.2);for(let Tt=0;Tt<12;Tt++){const It=Tt*Math.PI/6;P.beam([0,0,gt*1.2],[Math.cos(It)*A,Math.sin(It)*A,gt*1.2],.07,"#ffffff")}for(let Tt=0;Tt<48;Tt++){const It=Tt/48*6.283;P.ball(Math.cos(It)*A,Math.sin(It)*A,gt*1.42,.16,["#ffe066","#6ef3ff","#ff8fd0"][Tt%3],!0)}}const U=P.mesh(t.plain,t.glow);U.position.y=A+2.6,T.g.add(U);const H=[];for(let gt=0;gt<12;gt++){const Tt=new qt,It=["#ff595e","#ffca3a","#8ac926","#1982c4","#a064d6","#ff924c"][gt%6];Tt.box(0,-2,0,1.8,.9,1.8,It),Tt.hip(0,-.25,0,2.2,.7,2.2,It,.1);for(const ee of[-1,1])Tt.box(ee*.8,-1.1,0,.07,1,.07,"#fff");const Wt=Tt.mesh(t.plain);T.g.add(Wt),H.push(Wt)}s.push(gt=>{const Tt=gt*.22;U.rotation.z=Tt,H.forEach((It,Wt)=>{const ee=Tt+Wt*Math.PI/6;It.position.set(Math.cos(ee)*A,A+2.6+Math.sin(ee)*A,0)})});const k=new qt;for(const gt of[-1,1])k.beam([-6,0,gt*2],[0,A+2.6,gt*1.8],.3,"#3b82c4").beam([6,0,gt*2],[0,A+2.6,gt*1.8],.3,"#3b82c4");k.cyl(0,0,0,7.5,7.5,.3,"#b98d5a",24),u(T,k),i.addProp(x,v,6.5,6);const[z,Z]=E(-1420,1370,9),_t=L(z,Z,0,13),Nt=new qt;for(let gt=0;gt<16;gt++){const Tt=gt*Math.PI/8,It=new xe(8,8,3.4,2,1,!0,Tt,Math.PI/8),Wt=new xe(.5,8.4,4.8,2,1,!0,Tt,Math.PI/8);Nt.add(It,gt%2?"#fff6e6":"#e23b3b",0,1.7,0).add(Wt,gt%2?"#e23b3b":"#fff6e6",0,5.8,0)}Nt.cyl(0,8,0,.1,.1,2.4,"#ddd",6).box(.8,9.6,0,1.6,.8,.06,"#ffca3a"),u(_t,Nt),i.addProp(z,Z,8.2,8);const[Gt,Jt]=E(-1300,1340,7),Zt=L(Gt,Jt,0,10),at=new Me,pt=new qt;pt.cyl(0,.3,0,5,5,.3,"#ffe9b5",24).cyl(0,.6,0,.7,.7,4,"#ffca3a",12);for(let gt=0;gt<12;gt++)pt.add(new xe(.2,5.6,2,2,1,!0,gt*Math.PI/6,Math.PI/6),gt%2?"#ff8fc4":"#fff",0,5.4,0);for(let gt=0;gt<8;gt++){const Tt=gt*Math.PI/4,It=Math.cos(Tt)*3.7,Wt=Math.sin(Tt)*3.7,ee=gt%2?"#ff7ab8":"#ffffff",O=new W(-Math.sin(Tt),0,Math.cos(Tt));pt.cyl(It,.6,Wt,.05,.05,4,"#ffca3a",6),pt.add(new Ie(.45,10,8),ee,It,2,Wt,0,-Tt,0,.7,.8,1.5),pt.ball(It+O.x*.8,2.7,Wt+O.z*.8,.3,ee);for(const[vt,ft]of[[.4,.2],[.4,-.2],[-.4,.2],[-.4,-.2]])pt.cyl(It+O.x*vt+Math.cos(Tt)*ft,.9,Wt+O.z*vt+Math.sin(Tt)*ft,.07,.07,.9,ee,5)}at.add(pt.mesh(t.plain)),Zt.g.add(at),s.push(gt=>{at.rotation.y=-gt*.5}),i.addProp(Gt,Jt,5.3,6),l.fair=[x,v]}{const x=[13.5,-61.5],v=L(...x,0),T=new qt;T.box(0,0,0,1.1,1,1.1,"#7a4a3a").cyl(0,1,0,.24,.18,4.6,"#1f3a30",10).box(0,5.5,0,1.5,1.7,1.5,"#1f3a30").hip(0,7.2,0,1.8,1.1,1.8,"#d9a441",.05),u(v,T),i.addProp(...x,.6,7);for(let A=0;A<4;A++){const P=new Me;P.rotation.y=A*Math.PI/2;const U=new he(new vc(.62,24),new sn({color:16774358}));U.position.set(0,6.35,.77),P.add(U);const H=(Z,_t)=>{const Nt=new he(new Qn(_t,Z).translate(0,Z/2,0),new sn({color:1710618}));return Nt.position.set(0,6.35,.79),P.add(Nt),Nt},k=H(.34,.07),z=H(.5,.045);s.push(()=>{const Z=new Date;z.rotation.z=-Z.getMinutes()/60*6.283,k.rotation.z=-(Z.getHours()%12+Z.getMinutes()/60)/12*6.283}),v.g.add(P)}l.clock=[4,-56]}{const[x,v]=w(39.2217,-121.0753),T=new qt;T.add(new xe(.5,.25,7,10),"#d9b36a",0,0,0,Math.PI/2),T.box(0,.7,1.2,11,.14,2,"#f7ecd0"),T.box(0,.1,-3.2,3.6,.1,1,"#f7ecd0").box(0,.1,-3.3,.1,1.3,1,"#c93b4a");for(const H of[-1,1])T.beam([H*.3,-.3,1.2],[H*3.4,.7,1.2],.05,"#6b4a30").add(new Ve(.42,.08,6,14),"#222",H*.8,-1.1,1.3,0,Math.PI/2,0).beam([H*.3,-.3,1.2],[H*.8,-1.1,1.3],.05,"#6b4a30");const A=new Me;A.add(T.mesh(t.plain));const P=new qt().box(0,-1.3,3.6,.2,2.6,.06,"#5b3a22").mesh(t.plain);A.add(P),n.add(A);const U=i.terrain(x,v)+34;s.push(H=>{const k=H*.28;A.position.set(x+Math.cos(k)*95,U+Math.sin(H*.7)*3,v+Math.sin(k)*95),A.rotation.set(0,-k,-.28,"YXZ"),P.rotation.z=H*30}),l.gilmore=[x,v]}{const x=h("love"),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,4.4,x.d,"#c8b48e"),v.gable(0,4.4,0,x.w+1.4,3.2,x.d+1.4,"#5d7a5c");for(let A=-x.w/2+2;A<x.w/2;A+=3.2)p(v,A,1.2,T,1.6,1.8);g(v,x,[1.2],1.5,1.8),m(v),u(x,v),y(x,"LOVE",5,1.6,0,5.3,T+.8,{bg:"#d33d5a",fg:"#fff"});for(let A=0;A<9;A++){const[P,U]=E(-1e3+r()*260-130,120+r()*260-60,2),H=L(P,U),k=new qt;k.cyl(0,0,0,.05,.05,1.7,"#999",6).cyl(0,.7,0,.3,.38,.28,"#e2b93b",12).cyl(0,1.45,0,.34,.34,.14,"#e2b93b",12),u(H,k)}l.condon=[x.g.position.x,x.g.position.z]}{const[x,v]=w(39.2138,-121.055),[T,A]=E(x,v,7),P=L(T,A,.3,9),U=new qt;U.box(-2,0,0,2.2,2.4,2.2,"#3b82c4"),U.hip(-2,3.6,0,2.8,1.4,2.8,"#ff595e",.05);for(const z of[-1,1])for(const Z of[-1,1])U.box(-2+z,2.4,Z,.12,1.3,.12,"#ffca3a");U.add(new Ln(1,.12,4.4),"#ffca3a",1,1.25,0,0,Math.PI/2,.58);for(const z of[-1,1])U.beam([4,0,z],[4.6,3,z*.1],.08,"#8ac926");U.beam([4.6,3,0],[4.6,3,-5],.08,"#8ac926"),u(P,U);const H=L(T,A+7),k=new qt;k.box(-1.9,0,0,.2,1.8,.2,"#6b4a30").box(1.9,0,0,.2,1.8,.2,"#6b4a30"),u(H,k),y(H,"MEMORIAL PARK",4,.9,0,1.6,.12,{}),i.addProp(T-2,A,1.6,4),l.memorial=[T,A]}{const x=L(130,300,-2.6,8),v=new qt;for(const T of[-1,1])M(v,T*3.4,0,0,1,2.6,1);u(x,v),y(x,`WELCOME TO
GRASS VALLEY`,5.6,2.2,0,1.9,.1,{bg:"#24402c",fg:"#ffd257"})}{const x=i.ways.find(Z=>Z.c==="pedestrian"&&i.names[Z.name]==="Mill Street"),v=x.n.map(Z=>i.nodes[Z]),T=new qt;let A=0,P=0;const U=[];for(let Z=0;Z+1<v.length;Z++){const[_t,Nt]=v[Z],[Gt,Jt]=v[Z+1],Zt=Math.hypot(Gt-_t,Jt-Nt),at=(Gt-_t)/Zt,pt=(Jt-Nt)/Zt;for(let gt=0;gt<Zt;gt++)if(++A%11===0){const Tt=_t+at*gt,It=Nt+pt*gt,Wt=i.terrain(Tt,It)+6.6,ee=P++%2?5:-5;let O=null;for(let vt=0;vt<=14;vt++){const ft=vt/14,ut=(ft-.5)*13.6,ht=Tt+pt*ut+at*ee*(ft-.5),D=It-at*ut+pt*ee*(ft-.5),$=Wt-Math.sin(ft*Math.PI)*1.15;O&&T.beam(O,[ht,$,D],.018,"#222",!1,3),U.push([ht,$-.1,D,vt]),O=[ht,$,D]}}}n.add(T.mesh(t.plain));const H=new Li(new Ie(.1,7,6),new sn,U.length),k=new ve,z=new Ht;U.forEach((Z,_t)=>{H.setMatrixAt(_t,k.makeTranslation(Z[0],Z[1],Z[2])),H.setColorAt(_t,z.set("#ffe2a0"))}),n.add(H),t.setBulbs=Z=>{U.forEach((_t,Nt)=>H.setColorAt(Nt,z.set(Z?["#ff4b4b","#4bff7a","#ffd84b","#5bb0ff"][_t[3]%4]:"#ffe2a0"))),H.instanceColor.needsUpdate=!0}}{const x=L(-38.5,134.5,0),v=new qt;v.cyl(0,0,0,.3,.3,1.4,"#6b4a30",8);for(let T=0;T<5;T++)v.add(new In(2.3-T*.42,2.3,12),T%2?"#1f5c37":"#267044",0,2.1+T*1.25,0);for(let T=0;T<90;T++){const A=T/90,P=T*2.4,U=2.25*(1-A)+.1;v.ball(Math.cos(P)*U,1.2+A*6.9,Math.sin(P)*U,.11,["#ff4b4b","#ffd84b","#5bb0ff","#ff8fd0"][T%4],!0)}v.add(new Za(.6),"#ffe27a",0,8.6,0,0,0,0,1,1,1,!0),u(x,v),x.g.visible=!1,t.xmasTree=x.g}for(const x of Cn){const v=a[x.id],T=l[x.id]||v&&[v.cx,v.cz];x.x=T[0],x.z=T[1];const A=c[x.id==="condon"?"love":x.id]||T,P=o(A[0],A[1],()=>!0),U=o(A[0],A[1]),H=U.d<P.d+14?U:P;x.sx=H.x,x.sz=H.z,x.sy=i.surface(H.x,H.z).h}return{group:n,update:x=>s.forEach(v=>v(x))}}function Vn(i,t,e,n,{x:s=0,bevel:r=0,glow:a=!1}={}){const o=new Vf(t.map(h=>new Lt(h[0],h[1]))),l=e-r*2,c=new yc(o,{depth:l,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelOffset:-r,bevelSegments:3,curveSegments:4});return c.translate(0,0,-l/2).rotateY(-Math.PI/2),i.add(c,n,s,0,0,0,0,0,1,1,1,a)}const xa=(i,t,e,n,s="#fff4dc",r="#2a1a14")=>{const a=Dr(t,.5,.17,{bg:s,fg:r,font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900,glow:.25});a.position.set(0,e,n),a.rotation.y=Math.PI,i.add(a)},Ge=(i,t=14,e=10)=>new Ie(i,t,e),va=(i,t,e,n,s=n)=>[[i,t,n],[-i,t,n],[i,-e,s],[-i,-e,s]];function Go(i,t,e,n,s,r="#202024"){i.add(new xe(e*.66,e*.66,.32,16),n,0,0,0,0,0,Math.PI/2);for(let a=0;a<s;a++){const o=a/s*6.283;i.add(new Ln(.03,e*.5,e*.13),r,t*.155,Math.cos(o)*e*.34,Math.sin(o)*e*.34,o,0,0)}}const _a=(i,t,e=.3)=>i.add(new xe(t,t,e,20),"#1d1d21",0,0,0,0,0,Math.PI/2),Jx={pickup:{seat:[0,.52,-.08],wheels:va(.64,.95,.95,.33),wheel(i,t,e){_a(i,e),i.add(new xe(e*.76,e*.76,.31,18),"#fff6e0",0,0,0,0,0,Math.PI/2),Go(i,t,e,"#c9ced6",5,"#8b919b")},build(i,[t,e,n],s){Vn(i,[[-1.6,.3],[-1.6,.58],[1.5,.58],[1.5,.3]],1.08,t,{bevel:.04}),Vn(i,[[.4,.55],[1.5,.55],[1.55,.74],[1.36,.9],[.4,.95]],.84,t,{bevel:.09}),i.box(0,.93,.9,.07,.03,.85,e);for(const[r,a]of[[.62,.95],[-.62,.95],[.62,-.95],[-.62,-.95]])i.add(Ge(1,16,10),t,r,.46,a,0,0,0,.2,.32,.46);for(let r=0;r<5;r++)i.box(0,.45+r*.075,1.56,.56,.03,.04,"#dfe4ea");i.beam([-.62,.3,1.66],[.62,.3,1.66],.06,"#dfe4ea",!1,8);for(const r of[-1,1])i.add(Ge(.12),"#dfe4ea",r*.43,.68,1.47),i.add(Ge(.1),"#fff3c4",r*.43,.68,1.52,0,0,0,1,1,1,!0),i.box(r*.53,.55,-.02,.08,.42,.86,t),i.box(r*.54,.93,-.02,.1,.05,.86,e),i.beam([r*.5,.95,.42],[r*.42,1.32,.28],.025,"#dfe4ea"),i.box(r*.52,.58,-1.07,.06,.34,1.06,t),i.box(r*.52,.92,-1.07,.1,.05,1.1,n),i.box(r*.44,.6,-1.62,.13,.2,.04,"#ff3b30",0,!0);i.beam([-.42,1.32,.28],[.42,1.32,.28],.025,"#dfe4ea"),i.box(0,.55,-.46,.98,.5,.12,"#8a5a34"),i.box(0,.56,-1.07,.98,.04,1.05,n),i.box(0,.58,-1.6,.98,.34,.05,t),i.cyl(-.24,.6,-.95,.19,.2,.3,"#c9ced6",16),i.cyl(-.24,.9,-.95,.2,.06,.06,"#aeb4bd",16),i.ball(-.24,.98,-.95,.035,"#2b2b31");for(const r of[-1,1])i.ball(-.24+r*.22,.8,-.95,.045,"#2b2b31");i.cyl(.24,.6,-.98,.17,.23,.2,"#b98a4e",12);for(const[r,a,o]of[[.16,-.93,"#e23b3b"],[.3,-.9,"#ffc93c"],[.24,-1.06,"#e23b3b"],[.35,-1.05,"#7bc950"]])i.ball(r,.86,a,.085,o);for(const r of[.1,.2,.02])i.add(new In(.05,.3,8),"#ff8a2a",r,.72,-1.36,1.4,r*4,0),i.add(Ge(.05,8,6),"#4c9b45",r,.74,-1.22);xa(s,"π r yum",.75,-1.635,e)}},sleek:{seat:[0,.44,-.22],wheels:va(.6,1,.98,.33),wheel(i,t,e){_a(i,e),Go(i,t,e,"#ffffff",5,"#ff8fc4")},build(i,[t,e,n],s){Vn(i,[[-1.5,.24],[-1.62,.42],[-1.58,.72],[-1.35,.84],[-.72,.86],[-.52,.66],[.36,.66],[.56,.86],[1.05,.76],[1.5,.56],[1.62,.4],[1.5,.24]],1.2,t,{bevel:.1}),i.box(0,.5,-.55,.78,.72,.14,e),i.box(0,.68,.44,.86,.1,.16,e);for(const r of[-1,1])i.add(Ge(1,16,10),t,r*.55,.5,1,0,0,0,.12,.27,.44),i.add(Ge(1,16,10),t,r*.55,.52,-.98,0,0,0,.13,.3,.46),i.add(Ge(1),"#ffffff",r*.4,.62,1.46,.3,r*.4,0,.15,.035,.06,!0),i.add(Ge(.07),t,r*.66,.92,.42,0,0,0,1.2,.8,1);i.box(0,.66,-1.62,1.02,.05,.04,"#ff2f55",0,!0);for(const r of[-1,1])i.beam([r*.48,.8,.66],[r*.42,1.12,.42],.022,e);i.beam([-.42,1.12,.42],[.42,1.12,.42],.022,e),i.box(0,.17,0,1.05,.03,2.5,"#ff7ac0",0,!0),i.add(Ge(1),n,-.3,.86,-1.02,0,0,0,.2,.05,.2),i.add(Ge(1),n,-.3,.8,-1.5,0,0,0,.06,.14,.06),i.add(Ge(1),n,-.2,.85,-1.32,0,0,0,.07,.05,.2),i.ball(-.3,1,-1.02,.14,"#b79bff");for(let r=0;r<6;r++){const a=r*1.047;i.ball(-.3+Math.cos(a)*.13,.9,-1.02+Math.sin(a)*.13,.045,"#b79bff")}i.add(Ge(1),"#fff3f8",.24,.97,-1.02,0,0,0,.17,.13,.14);for(const r of[-1,1])i.add(new In(.055,.11,6),"#ffb3d6",.24+r*.1,1.1,-1.02);for(const[r,a]of[[-.3,1.02],[.24,.98]])for(const o of[-1,1])i.ball(r+o*.05,a,-1.155,.018,"#2a1a24");xa(s,"LOLA",.46,-1.635,"#fff","#ff2f86")}},cyber:{seat:[0,.4,-.12],flat:!0,wheels:va(.66,.98,.98,.37),wheel(i,t,e){_a(i,e,.32),i.add(new xe(e*.72,e*.72,.34,6),"#3b3f46",0,0,0,0,0,Math.PI/2);for(let n=0;n<10;n++){const s=n/10*6.283;i.add(new Ln(.34,.06,.08),"#2c2c31",0,Math.cos(s)*e,Math.sin(s)*e,-s,0,0)}Go(i,t,e*.7,"#7d848d",3)},build(i,[t,e,n],s){Vn(i,[[-1.42,.3],[-1.64,.46],[-1.6,.94],[-.62,.94],[-.52,.6],[.42,.6],[.58,.96],[1.56,.72],[1.64,.44],[1.45,.3]],1.18,t);for(const r of[-1,1]){const a=r*.57;Vn(i,[[.62,.94],[.5,.94],[-.2,1.5],[-.16,1.6]],.05,t,{x:a}),Vn(i,[[-.16,1.6],[-.2,1.49],[-1.6,.92],[-1.6,1]],.05,t,{x:a});for(const o of[.98,-.98])Vn(i,[[o-.5,.32],[o-.36,.72],[o+.36,.72],[o+.5,.32]],.1,e,{x:r*.58})}i.box(0,.67,1.6,1.12,.035,.05,"#ffffff",0,!0),i.box(0,.82,-1.62,1.12,.045,.04,"#ff2a2a",0,!0),i.box(0,.3,1.55,1.1,.16,.16,e),i.box(0,.3,-1.56,1.1,.16,.16,e),i.box(0,.945,-1.1,.9,.02,.9,e),i.box(0,.5,-.5,.7,.62,.12,e),i.add(Ge(1,18,12),n,.3,1.16,-1.22,-.32,.06,0,.17,.035,.82),i.add(Ge(1,18,12),"#1f8a5b",.3,1.172,-1.225,-.32,.06,0,.05,.035,.78),i.add(new In(.07,.16,6),"#1f8a5b",.33,.87,-1.72,Math.PI,0,0,.3,1,1),xa(s,"G'DAY",.56,-1.655,"#1f8a5b","#ffd23f")}},gamepad:{seat:[0,.42,-.28],wheels:va(.68,.84,.78,.33),wheel(i,t,e){_a(i,e),i.add(Ge(e*.74,16,12),"#ffffff",t*.06,0,0,0,0,0,.7,1,1);for(let n=0;n<5;n++){const s=n*1.2566;i.add(Ge(1,8,6),"#17181c",t*.2,Math.cos(s)*e*.5,Math.sin(s)*e*.5,0,0,0,.04,e*.16,e*.16)}i.add(Ge(1,8,6),"#17181c",t*.235,0,0,0,0,0,.02,e*.2,e*.2)},build(i,[t,e,n],s){i.box(0,.22,-.1,1,.14,2.3,"#2a2d36"),Vn(i,[[.35,.34],[.35,.66],[1.3,.6],[1.48,.46],[1.4,.34]],1.1,t,{bevel:.1});for(const r of[-1,1])i.add(Ge(1,18,12),t,r*.47,.44,1.36,0,r*.35,0,.26,.22,.44),i.add(Ge(1),t,r*.52,.42,-.1,0,0,0,.17,.2,.95),i.cyl(r*.2,.62,.72,.07,.07,.07,"#17181c",12),i.ball(r*.2,.72,.72,.095,"#2f3340",!1,.5),i.box(r*.3,.3,-1.36,.16,.1,.05,"#ff3b30",0,!0);i.box(.34,.6,1.08,.24,.06,.08,"#17181c"),i.box(.34,.6,1.08,.08,.06,.24,"#17181c");for(const[r,a,o]of[[0,.11,"#ffd23f"],[0,-.11,"#4fd06a"],[.11,0,"#4aa3ff"],[-.11,0,"#ff5f5f"]])i.ball(-.34+r,.62,1.08+a,.055,o,!0);i.box(0,.3,-.98,.95,.24,.62,t),i.box(0,.5,-.62,.74,.72,.15,"#2a2d36"),i.beam([.36,.5,-1.2],[.36,1.32,-1.2],.03,"#c9ced6"),i.box(.36,1.22,-1.2,.46,.34,.03,e),i.box(.36,1.27,-1.22,.2,.14,.02,n),i.add(new Ve(.12,.016,6,16),n,.36,1.25,-1.35,Math.PI/2,0,0),i.ball(-.28,.72,-1.05,.19,n),i.add(new Ve(.192,.008,4,20),"#2a1a14",-.28,.72,-1.05),i.add(new Ve(.192,.008,4,20),"#2a1a14",-.28,.72,-1.05,Math.PI/2,0,0),xa(s,"ASA 10",.4,-1.345,e,"#1c4fc4")}},cycle:{seat:[0,.55,-.34],bike:!0,wheels:[[0,1.02,.5],[0,-1.02,.5]],wheel(i,t,e,[,,n]){i.add(new xe(e,e,.26,26),"#101218",0,0,0,0,0,Math.PI/2);for(const s of[-.135,.135]){i.add(new Ve(e*.8,.03,6,30),n,s,0,0,0,Math.PI/2,0,1,1,1,!0);for(let r=0;r<3;r++){const a=r*2.094;i.add(new Ln(.012,e*.3,.035),n,s,Math.cos(a)*e*.45,Math.sin(a)*e*.45,a,0,0,1,1,1,!0)}}},build(i,[t,,e],n){Vn(i,[[-1.2,.72],[-1,1.02],[-.62,.86],[-.3,.62],[.12,.66],[.5,1],[.95,1.08],[1.3,.92],[1.05,.74],[.55,.5],[.35,.22],[-.4,.22],[-.62,.5]],.4,t,{bevel:.08});for(const s of[-1,1])Vn(i,[[-1.05,.86],[-1,.92],[-.55,.72],[-.25,.44],[.3,.44],[.62,.82],[1.05,.96],[1.08,.9],[.7,.76],[.36,.38],[-.3,.38],[-.62,.66]],.02,e,{x:s*.205,glow:!0}),i.add(Ge(1),t,s*.2,.42,0,0,0,0,.1,.15,.34),i.beam([s*.08,1,.5],[s*.27,1.08,.34],.03,"#2b2f3a");i.box(0,.93,1.24,.22,.05,.06,"#ffffff",0,!0),i.box(0,.9,-1.14,.24,.06,.05,e,0,!0)}}};function Qx(i,{Fur:t,BALL:e,BIG:n,L:s,D:r,mat:a,glowMat:o,shiny:l}){const c=new Me,h=new Me,f=new Me,u=[],d=w=>{const E=w.mesh(s,r);return u.push(E),E},p=new qt,_=i.tall||0,g=i.slim||1,m=.5+_*.7,y=(w,E,x)=>{for(let v=0;v+1<w.length;v++)p.beam(w[v],w[v+1],E,x,!1,8);w.forEach(v=>p.ball(...v,E,x))};if(i.dress){p.add(e,i.top,0,.42,.03,0,0,0,.25,.19,.2),p.add(e,i.top,0,.25,0,0,0,0,.2,.2,.17),p.add(e,i.top,0,.06,0,0,0,0,.34,.2,.28),p.add(e,i.top,0,.08,.26,0,0,0,.33,.14,.36),p.add(new Ve(.195,.022,6,20),i.trim,0,.27,0,Math.PI/2,0,0,1,.87,1);const w=Gn(12),E=new Za(1.15),x=["#ff7fb0","#ffd23f","#ffffff","#ff9a5a"];for(const[v,T,A,P,U,H,k]of[[0,.42,.03,.25,.19,.2,16],[0,.06,0,.34,.2,.28,22],[0,.08,.26,.33,.14,.36,18]])for(let z=0;z<k;z++){const Z=w()*6.283,_t=w()*1.5-.5,Nt=Math.sqrt(Math.max(0,1-_t*_t)),Gt=Math.cos(Z)*Nt,Jt=Math.sin(Z)*Nt,Zt=x[z%4];for(let at=0;at<5;at++){const pt=at*1.2566;p.add(E,Zt,v+Gt*P*1.01+Math.cos(pt)*.02*-Jt,T+_t*U*1.01+Math.sin(pt)*.02,A+Jt*H*1.01+Math.cos(pt)*.02*Gt,0,0,0,.014)}p.add(E,Zt==="#ffd23f"?"#c4572a":"#ffd23f",v+Gt*P*1.03,T+_t*U*1.03,A+Jt*H*1.03,0,0,0,.012)}}else{p.add(n,i.top,0,.3+_*.35,0,0,0,0,.235*g,.3+_*.35,.17*g),p.add(e,i.pants,0,.05,.02,0,0,0,.23*g,.13,.2),i.trim&&p.add(new Ve(.1,.025,6,16),i.trim,0,m+.07,.02,Math.PI/2);for(const w of[-1,1])y([[w*.11,.05,.08],[w*.16,.16,.44],[w*.15,-.04,.62]],.075*g,i.pants)}for(const w of[-1,1]){const E=[w*.225*(i.dress?1:g),m,.02],x=[w*.31,m-.19,.24],v=[w*.17,.45,.6];y([E,x],i.dress?.068:.07*g,i.skin),y([x,v],.05,i.skin),p.add(e,i.sleeve||i.top,E[0],E[1]-.01,E[2]+.02,0,0,0,.1,.11,.1),i.long&&y([E,x,[v[0]*1.1,v[1]-.01,v[2]-.08]],.078,i.sleeve||i.top),p.ball(...v,.066,i.skin),p.add(e,i.shoes,w*.15,-.07,.68,0,0,0,.075,.06,.12)}if(p.beam([0,m,0],[0,m+.2,.02],.07,i.skin,!1,8),c.add(p.mesh(a,o)),i.back){const w=Dr(i.back,.26,.2,{bg:i.top,fg:i.trim||"#fff",border:!1,font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900,glow:.1});w.position.set(0,.37,-.185),w.rotation.y=Math.PI,c.add(w)}h.position.set(0,m+.34,.03),c.add(h);const b=new qt,M=new t;b.add(n,i.skin,0,.06,0,0,0,0,.255,.285,.255),b.add(e,i.skin,0,-.09,.05,0,0,0,.185,.14,.18),b.add(e,i.skin,0,.005,.262,0,0,0,.034,.034,.036);for(const w of[-1,1])if(b.add(e,i.skin,w*.255,.04,0,0,0,0,.035,.065,.05),b.add(e,"#ffffff",w*.098,.078,.213,0,w*.28,0,.062,.074,.04),b.add(e,i.eye,w*.097,.075,.236,0,w*.28,0,.044,.056,.032),b.add(e,"#0c0a0c",w*.097,.075,.252,0,w*.28,0,.026,.036,.022),b.ball(w*.082,.1,.274,.012,"#ffffff",!0),b.beam([w*.055,.175,.235],[w*.15,.18,.205],.013,i.brow||i.hair,!1,5),b.add(e,i.blush||"#ff9d94",w*.165,-.02,.185,0,w*.6,0,.04,.026,.014),i.lashes)for(const E of[0,1])b.beam([w*(.135+E*.014),.115-E*.02,.222-E*.01],[w*(.168+E*.014),.14-E*.025,.21-E*.01],.006,"#2a1a1a",!1,4);b.add(new Ve(.062,.013,6,14,Math.PI),i.lips||"#a83f3f",0,-.075,i.beard?.262:.232,.15,0,Math.PI),b.add(e,"#ffffff",0,-.092,i.beard?.25:.222,0,0,0,.042,.014,.012);const I=i.hair,L=.045;if(M.add(n,I,L,0,.145,-.05,.27,.245,.255),M.add(e,I,L,0,.03,-.13,.225,.22,.15),i.style==="short"&&(M.add(e,I,L*1.5,.03,.33,.1,.17,.07,.13,.2,.3,0),M.add(e,I,L*1.2,-.09,.3,.13,.1,.07,.09)),i.style==="tousled")for(const[w,E,x,v]of[[0,.36,.08,.13],[.13,.3,.13,.11],[-.13,.31,.12,.12],[.04,.28,.19,.09],[-.06,.39,-.05,.13],[.12,.37,-.08,.11]])M.add(e,I,L*2,w,E,x,v,v*.6,v);if(i.style==="long"||i.style==="wavy"){const w=i.style==="wavy";for(const x of[-1,1])M.add(e,I,L,x*.13,.27,.12,.14,.07,.11,.3,0,-x*.4),M.add(e,I,L,x*.235,.02,.01,.06,.2,.11);const E=new t;E.add(e,I,L,0,-.06,-.02,.235,.2,.11);for(let x=0;x<4;x++)for(const v of[-1,0,1])E.add(e,x>1&&i.tips?i.tips:I,L*1.2,v*(.13+(w?.03*(x%2):0)),-.2-x*.12,-.03-x*.012-(w&&x%2?.03:0),.095,.11,.075);f.position.set(0,.02,-.17),f.add(d(E)),h.add(f)}if(i.beard){const w=i.grey;M.add(e,i.beard,.026,0,-.145,.1,.175,.1,.15),M.add(e,w,.026,0,-.19,.17,.085,.055,.07);for(const E of[-1,1])M.add(e,w,.024,E*.175,-.07,.08,.06,.12,.1),M.add(e,i.beard,.02,E*.05,-.04,.232,.055,.017,.02,0,0,-E*.2),M.add(e,w,.03,E*.235,.07,-.02,.035,.08,.08)}if(i.extra==="pop"){for(const w of[-1,1])b.add(e,"#ff3f98",w*.1,.345,.16,-.75,0,0,.085,.07,.02),b.ball(w*.262,-.045,.02,.022,"#ffe27a",!0);b.beam([-.03,.35,.17],[.03,.35,.17],.012,"#ffe27a"),b.beam([.26,.03,.04],[.12,-.1,.27],.008,"#2a2a33"),b.ball(.11,-.105,.275,.022,"#2a2a33")}if(i.extra==="flower"){for(let w=0;w<6;w++){const E=w*1.047;b.add(e,"#ff6fa8",-.235+Math.cos(E)*.05,.23+Math.sin(E)*.06,.15,0,-.6,0,.042,.042,.02)}b.ball(-.245,.23,.17,.028,"#ffd23f")}i.extra==="band"&&b.add(new Ve(.262,.026,6,26),"#ffffff",0,.2,-.01,Math.PI/2-.12,0,0,1,1,1.6);const F=new qt;for(const w of[-1,1])F.add(e,i.skin,w*.099,.078,.216,0,w*.28,0,.07,.083,.066);const B=F.mesh(a);return B.visible=!1,h.add(d(M),b.mesh(a,o),B),c.scale.setScalar(i.big||1),{an:c,head:h,tail:f,furs:u,lids:B}}const Vo=new Map;function tv(i,t){const e=i+"|"+t;if(Vo.has(e))return Vo.get(e);const n=new ln({vertexColors:!0});return n.onBeforeCompile=s=>{s.uniforms.uT=xi.time,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float fl; varying float vL; varying vec3 vB; varying float vF; uniform float uT;`).replace("#include <begin_vertex>",`vL = float(gl_InstanceID)/${(i-1).toFixed(1)}; vB = position; vF = fl;
        vec3 transformed = position + normal*fl*vL; float cv = vL*vL*fl;
        transformed.y -= cv*.55; transformed.z -= cv*.35; transformed.x += sin(uT*7.+position.y*9.+position.z*5.)*cv*.16;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      varying float vL; varying vec3 vB; varying float vF;
      float h3(vec3 p){ p=fract(p*.3183099+vec3(.71,.113,.419)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }`).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 q = vB*${t.toFixed(1)}; vec3 id=floor(q); float r=.35+.65*h3(id);
      if (vL>.001) { if (r<vL || length(fract(q)-.5) > .78*(1.-vL/r*.85)) discard; }
      diffuseColor.rgb *= mix(vF>.02 ? .60 : .95, 1.12, vL) * (.92+.16*h3(id+3.));`)},Vo.set(e,n),n}const ev=new ve;let nr;function nv(){return nr||(nr=new ln({vertexColors:!0}),nr.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float fl;`).replace("#include <begin_vertex>","vec3 transformed = position + normal*fl*.55;")},nr)}function nu(i,t){var e;for(const n of i.furs)(e=n.userData).fur||(e.fur=n.material),n.material=t<2?nv():n.userData.fur,n.count=t}class Ma{constructor(){this.g=[]}add(t,e,n,s,r,a,o=1,l=o,c=o,h=0,f=0,u=0,d){const p=t.index?t.toNonIndexed():t.clone();p.deleteAttribute("uv"),p.applyMatrix4(new ve().compose(new W(s,r,a),new Oi().setFromEuler(new mn(h,f,u)),new W(o,l,c))),Rr(p,e);const _=p.attributes.position.count,g=p.attributes.position,m=p.attributes.color,y=new Ht;if(d)for(let b=0;b<_;b++)y.setRGB(m.getX(b),m.getY(b),m.getZ(b)),d(y,g.getX(b),g.getY(b),g.getZ(b)),m.setXYZ(b,y.r,y.g,y.b);return p.setAttribute("fl",new Ae(new Float32Array(_).fill(n),1)),this.g.push(p),this}mesh(t,e){const n=Hn(this.g),s=new Li(n,tv(t,e),t);for(let r=0;r<t;r++)s.setMatrixAt(r,ev);return s.frustumCulled=!1,s.castShadow=!1,s}}let _e,Aa,wi;function iu(i){_e=i?new Ie(1,11,8):new Ie(1,18,13),Aa=i?new Ie(1,16,11):new Ie(1,26,18),wi=i?new In(1,1,9,2):new In(1,1,16,4)}iu(!1);let hi,Wn,Ri;const Qa=()=>{hi||(hi=new ln({vertexColors:!0})),Wn||(Wn=new sn({vertexColors:!0})),Ri||(Ri=new bc({vertexColors:!0,shininess:90,specular:7829367}))},Pn={bean:{name:"Bean",fur:"#fffdf6",belly:"#fff4e2",ear:"point",mane:"#e8293b",len:.135,muzzle:1,scarf:"#ff5fa2",kart:["#e23b3b","#fff1d0","#ffc93c"],eye:"#2a1610",underbite:!0},tiger:{name:"Tiger",fur:"#ee8a34",belly:"#ffe9cf",ear:"cat",len:.06,muzzle:.62,stripes:"#a84e14",scarf:"#3b82c4",kart:["#14161c","#ff9f1c","#ff8a1c"],dot:"#ff9f1c",ride:"cycle",drool:!0,eye:"#3f7d2c",whisk:!0,speed:1},pinky:{name:"Pink Horse",fur:"#ff9ecb",belly:"#ffd3e6",ear:"point",mane:"#a64dff",len:.045,muzzle:1.75,scarf:"#ffe066",kart:["#a64dff","#ffd3f0","#6ef3ff"],eye:"#3a1a4a",speed:1.015},major:{name:"Major the Bear",fur:"#7a5033",belly:"#b98a5e",ear:"round",len:.11,muzzle:1.05,scarf:"#7bc950",kart:["#3f7d4e","#e9dcc0","#d9a441"],eye:"#1d120c",big:1.12,speed:.985},nugget:{name:"Nugget",fur:"#b06a35",belly:"#fbe6c8",ear:"tuft",len:.07,muzzle:.7,scarf:"#ffd23f",kart:["#f2b705","#4a3728","#ffffff"],eye:"#1d120c",big:.88,bush:!0,speed:1},lola:{name:"Lola",person:!0,ride:"sleek",kart:["#ff7ac0","#ffffff","#7df0c4"],skin:"#f8cdb0",hair:"#f3cf6e",tips:"#ff9fd0",style:"long",eye:"#3f86c9",brow:"#b98f45",lashes:!0,lips:"#e0567f",top:"#c9a6ff",sleeve:"#ffffff",long:!0,trim:"#ff5fa2",pants:"#30344a",shoes:"#ffffff",extra:"pop",big:.98},indigo:{name:"Indigo",person:!0,ride:"pickup",kart:["#3f9150","#fff1d0","#8a5a34"],skin:"#f1c3a2",hair:"#6b3f26",style:"wavy",eye:"#5a7a3a",lashes:!0,lips:"#c23a55",top:"#4a3a9c",trim:"#ffd23f",dress:!0,shoes:"#c23a55",extra:"flower"},dan:{name:"Dan",person:!0,ride:"cyber",kart:["#b9c0c8","#2a2d33","#ffd23f"],skin:"#efbd9c",hair:"#dcb863",style:"short",beard:"#cdb27c",grey:"#b3b0a8",eye:"#4a86b8",brow:"#b99a5a",tall:.2,slim:.82,top:"#1f8a5b",trim:"#ffd23f",pants:"#3d4a66",shoes:"#7a5033"},asa:{name:"Asa",person:!0,ride:"gamepad",kart:["#2f6fe8","#ffffff","#ff8a2a"],skin:"#f8cdb0",hair:"#efc865",style:"tousled",eye:"#4a86b8",brow:"#b98f45",top:"#e8323f",trim:"#ffffff",back:"10",pants:"#ffffff",shoes:"#ff8a2a",extra:"band",big:.9},griff:{name:"Griff",fur:"#8d8f98",belly:"#e9e6df",ear:"flop",len:.15,muzzle:1.1,scarf:"#e4572e",kart:["#20262e","#61e8a0","#ff5f8f"],eye:"#1d120c",speed:.99}};function fi(i,t=!1,e=24){Qa();const n=Pn[i],s=new Me,r=new Me;s.add(r);const a=t?e:10,o=t?58:46,[l,c,h]=n.kart,f=new qt,u=Jx[n.ride],d=(u==null?void 0:u.seat)||[0,.42,-.28];if(u)u.build(f,n.kart,r),r.add(f.mesh(Ri,Wn));else{f.box(0,.2,0,.95,.14,2.15,"#33353b"),f.add(new Ie(1,20,12),l,0,.42,.98,0,0,0,.46,.24,.62),f.add(new xe(.24,.24,1.35,14),l,.56,.4,-.05,Math.PI/2,0,0,1,1,.85),f.add(new xe(.24,.24,1.35,14),l,-.56,.4,-.05,Math.PI/2,0,0,1,1,.85);for(const x of[-1,1])f.ball(x*.56,.4,.62,.235,l,!1,.86),f.ball(x*.56,.4,-.72,.235,l,!1,.86),f.box(x*.56,.6,-.05,.12,.03,1.2,c);f.box(0,.62,1,.16,.05,.85,c),f.box(0,.3,-.95,.9,.3,.42,l),f.box(0,.5,-.62,.74,.74,.16,"#2b2b31"),f.box(0,1.2,-.62,.62,.12,.17,h);for(const x of[-1,1])f.add(new xe(.085,.11,.5,10),"#c9ced6",x*.27,.72,-1.14,-1,0,0),f.add(new xe(.06,.06,.04,10),"#17181b",x*.27,.85,-1.36,-1,0,0);if(t){f.beam([-.42,.34,1.62],[.42,.34,1.62],.075,"#ffe9b5");for(const x of[-1,1])for(const v of[-1,1])f.ball(x*.47,.34+v*.075,1.62,.105,"#ffe9b5");f.box(0,.82,-1.02,.95,.045,.3,h);for(const x of[-1,1])f.box(x*.42,.55,-1.02,.05,.3,.2,h)}else f.beam([-.46,.32,1.55],[.46,.32,1.55],.06,"#c9ced6");f.box(0,.3,-1.18,.34,.1,.06,"#ff3b30",0,!0),r.add(f.mesh(Ri,Wn))}const p=[];for(const[x,v,T]of(u==null?void 0:u.wheels)||[[.66,.82,.29],[-.66,.82,.29],[.68,-.74,.34],[-.68,-.74,.34]]){const A=new qt,P=Math.sign(x)||1;if(u)u.wheel(A,P,T,n.kart);else{A.add(new xe(T,T,.3,18),"#202024",0,0,0,0,0,Math.PI/2),A.add(new xe(T*.62,T*.62,.32,14),h,0,0,0,0,0,Math.PI/2),A.add(_e,c,P*.16,-.03,0,0,0,0,.02,T*.24,T*.28);for(const k of[-.6,0,.6])A.add(_e,c,P*.16,Math.cos(k)*T*.38,Math.sin(k)*T*.42,0,0,0,.02,T*.1,T*.1);for(let k=0;k<9;k++){const z=k/9*6.283;A.add(new Ln(.32,.05,.07),"#37373d",0,Math.cos(z)*T,Math.sin(z)*T,-z,0,0)}}const U=new Me;U.position.set(x,T,v);const H=A.mesh(hi,Wn);U.add(H),(u!=null&&u.bike?r:s).add(U),p.push({g:U,spin:H,r:T,front:v>0})}const _=[],g=x=>(_.push(x),x),m=new Me;{const x=new qt;x.add(new Ve(.2,.035,8,20),"#1b1b1f",0,0,0),x.box(0,-.02,0,.36,.04,.03,h),m.add(x.mesh(hi,Wn)),m.visible=!(u!=null&&u.bike),m.position.set(0,d[1]+.44,d[2]+.7),m.rotation.x=-.5,r.add(m)}let y,b,M,I,L,F,B;if(n.person){const x=Qx(n,{Fur:Ma,BALL:_e,BIG:Aa,L:a,D:o,mat:hi,glowMat:Wn,shiny:Ri});({an:y,head:b,tail:M,lids:B}=x),_.push(...x.furs),y.position.set(...d),r.add(y)}else{y=new Me,y.position.set(...d),y.scale.setScalar(n.big||1),r.add(y);const x=n.stripes?(z,Z,_t,Nt)=>{Math.sin(_t*26+Math.abs(Z)*7)*.5+.5>.68&&Nt<.22&&z.lerp(new Ht(n.stripes),.8)}:null,v=new Ma;v.add(t?Aa:_e,n.fur,n.len,0,.3,0,.27,.36,.25,0,0,0,x).add(_e,n.belly,n.len*1.15,0,.36,.12,.2,.25,.16);for(const z of[-1,1])v.add(_e,n.fur,n.len*.6,z*.24,.4,.2,.095,.095,.27,.35,-z*.25,0,x),v.add(_e,n.belly,n.len*.45,z*.165,.43,.52,.09,.085,.1),v.add(_e,n.fur,n.len*.6,z*.2,.06,.3,.11,.1,.27,0,z*.1,0,x);y.add(g(v.mesh(a,o)));const T=new qt;T.add(new Ve(.215,.055,8,20),n.scarf,0,.6,.02,Math.PI/2-.12),T.ball(0,.52,.27,.05,"#ffd23f"),y.add(T.mesh(hi,Wn)),L=new he(new Qn(.2,.62,1,6).translate(0,-.31,0).rotateX(1.35).toNonIndexed(),new ln({color:n.scarf,side:en})),L.position.set(.05,.62,-.2),y.add(L),b=new Me,b.position.set(0,.86,.05),y.add(b);const A=new Ma,P=n.muzzle,U=new qt;A.add(t?Aa:_e,n.fur,n.len,0,.06,0,.33,.3,.3,0,0,0,x);for(const z of[-1,1])A.add(_e,n.belly,n.len*1.15,z*.15,-.06,.14,.16,.15,.15);if(A.add(_e,n.belly,n.len*.42,0,-.06,.24+P*.06,.135,.1,.1+P*.075),A.add(_e,n.belly,n.len*.7,0,-.17,.2,.13,.09,.12),n.len>.1)for(const z of[-1,1])A.add(_e,n.fur,n.len*.75,z*.125,.235,.2,.085,.045,.05);const H=.33+P*.135;for(const z of[-1,1]){if(n.ear==="point"||n.ear==="cat"||n.ear==="tuft"){const Z=n.ear==="cat"?.24:n.ear==="tuft"?.26:.34;A.add(wi,n.fur,n.len*.4,z*.22,.36,-.02,.125,Z,.06,0,0,-z*.3,x),U.add(wi,"#ff9aa8",z*.222,.35,.035,0,0,-z*.3,.085,Z*.78,.035),n.ear==="tuft"&&A.add(wi,"#5b3018",.05,z*.275,.52,-.02,.03,.14,.03,0,0,-z*.3)}if(n.ear==="round"&&(A.add(_e,n.fur,n.len*.5,z*.25,.3,-.02,.11,.11,.06),U.ball(z*.25,.3,.045,.06,n.belly)),n.ear==="flop"&&A.add(_e,n.fur,n.len,z*.33,.02,0,.07,.2,.12,0,0,z*.2),U.add(_e,"#ffffff",z*.13,.07,.31,0,z*.2,0,.085,.095,.055),U.add(_e,n.eye,z*.131,.068,.338,0,z*.2,0,.068,.08,.048),U.add(_e,"#050505",z*.132,.066,.358,0,z*.2,0,.042,.054,.036),U.ball(z*.115,.105,.392,.021,"#ffffff",!0),U.ball(z*.152,.045,.39,.01,"#ffffff",!0),n.whisk)for(const Z of[-.12,.04])U.beam([z*.08,-.06,H-.05],[z*.36,-.05+Z,H-.1],.005,"#fff",!1,3)}if(i==="pinky"){for(const z of[-1,1])U.ball(z*.06,-.05,H+.01,.022,"#c2477f");U.add(wi,"#ffe27a",0,.5,.12,.35,0,0,.05,.34,.05)}else U.add(_e,"#1c1416",0,-.015,H-.015,0,0,0,.062,.046,.042),U.ball(.02,.008,H+.018,.011,"#ffffff",!0);if(U.add(new Ve(.055,.011,6,12,Math.PI),"#3a1c1c",.052,-.085,H-.05,0,0,Math.PI),U.add(new Ve(.055,.011,6,12,Math.PI),"#3a1c1c",-.052,-.085,H-.05,0,0,Math.PI),n.underbite)for(const z of[-1,1])U.add(wi,"#ffffff",z*.045,-.105,H-.025,0,0,0,.013,.045,.013);if(n.mane)for(let z=0;z<6;z++){const Z=.75-z*.42;A.add(_e,n.mane,n.ear==="point"&&t?.15:.13,0,.06+Math.cos(Z)*.3,Math.sin(Z)*.29,.045,.07,.075)}const k=g(A.mesh(a,o));b.add(k,U.mesh(Ri,Wn));{const z=new qt;for(const Z of[-1,1])z.add(_e,n.fur,Z*.131,.07,.315,0,Z*.2,0,.096,.106,.106);B=z.mesh(hi),B.visible=!1,b.add(B)}I=new Me,I.add(new qt().add(_e,"#ff6f8f",0,-.045,.02,.35,0,0,.042,.07,.016).mesh(hi)),I.position.set(.02,-.11,H-.04),b.add(I),n.drool&&(F=new he(new Ie(1,10,8),new bc({color:14218239,transparent:!0,opacity:.75,shininess:120})),F.position.set(.05,-.12,H-.02),b.add(F)),M=new Me,M.position.set(0,.2,-.22);{const z=new Ma;if(n.bush)z.add(_e,n.fur,.15,0,.5,-.2,.15,.48,.16,.1).add(_e,n.fur,.15,0,.98,-.05,.14,.14,.16);else if(n.ear==="cat")for(let Z=0;Z<7;Z++)z.add(_e,Z%2?n.stripes:n.fur,.045,0,Z*.12,-.12-Math.sin(Z*.5)*.12,.055,.09,.055);else z.add(_e,i==="pinky"?n.mane:n.fur,n.len*1.25,0,.2,-.1,.07,.24,.075,-.45);M.add(g(z.mesh(a,o)))}y.add(M)}const w=new he(Hn([new Ie(.4,10,8).translate(0,1.34,-.2),new xc(.28,.4,4,8).translate(0,.75,-.28)]),new sn({colorWrite:!1,depthWrite:!1}));w.castShadow=!0,r.add(w);const E=new he(fi.bg||(fi.bg=new Qn(3.1,4.3).rotateX(-Math.PI/2)),fi.bm||(fi.bm=new sn({color:0,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-5,alphaMap:gi(ti(64,64,x=>{const v=x.createRadialGradient(32,32,6,32,32,32);v.addColorStop(0,"#fff"),v.addColorStop(1,"#000"),x.fillStyle=v,x.fillRect(0,0,64,64)}),!1)})));return E.position.y=.07,s.add(E),{bike:!!(u!=null&&u.bike),drool:F,lids:B,extras:[m,I,F,L].filter(Boolean).filter(x=>x.visible),caster:w,sq:0,sqv:0,look:0,sway:n.person?.07:i==="nugget"?.12:.5,glow:n.kart[2],blob:E,root:s,body:r,wheels:p,steer:m,head:b,tail:M,tongue:I,scarf:L,an:y,furs:_,layers:a,id:i,name:n.name,phase:Math.random()*9}}function Gs(i,t){i.sqv+=t}function Tc(i,t,e,n){var o;const s=e+i.phase;t.air!==void 0&&(i.air&&!t.air&&Gs(i,2.6),i.air=t.air),t.boost&&!i.wasBoost&&Gs(i,-2.4),i.wasBoost=t.boost;{const l=Math.min(n,.033);i.sqv+=(-i.sq*300-i.sqv*13)*l,i.sq+=i.sqv*l,i.body.scale.set(1+i.sq*.45,1-i.sq,1+i.sq*.45)}i.lids.visible=!i.far&&(s*.31%1<.035||(s*.31+.06)%1<.025&&i.phase>4);for(const l of i.wheels)l.spin.rotation.x+=t.speed*n/l.r,l.front&&(l.g.rotation.y=t.steer*.45),l.g.position.y=l.r-(t.air&&!i.bike?.12:0);if(i.steer.rotation.z=-t.steer*1.4,i.body.rotation.z+=((t.lean||0)*(i.bike?-4.5:1)-i.body.rotation.z)*Math.min(1,n*9),i.body.position.y=Math.sin(s*31)*.008+Math.min(1,Math.abs(t.speed)/20)*Math.sin(s*23)*.012,i.body.rotation.x+=((t.boost?-.09:0)-i.body.rotation.x)*Math.min(1,n*7),i.head.rotation.y+=(t.steer*.5+(t.look||0)-i.head.rotation.y)*Math.min(1,n*8),i.head.rotation.z=-t.steer*.12+Math.sin(s*2.1)*.03,i.head.rotation.x=t.bark>0?-.45*Math.sin(Math.min(1,t.bark)*3.14):Math.sin(s*3)*.03+(t.air?.15:0),i.head.scale.setScalar(1+(t.bark>0?.14*t.bark:0)),i.tail.rotation.z=Math.sin(s*(t.boost?26:13))*i.sway,i.drool){const l=s*.45%1,c=.02+l*.13;i.drool.scale.set(.014,c,.014),i.drool.position.y=-.12-c}if(!i.scarf)return;i.tongue.rotation.x=-.5*Math.min(1,Math.abs(t.speed)/25)+Math.sin(s*17)*.2,i.tongue.rotation.z=Math.sin(s*11)*.4;const r=i.scarf.geometry.attributes.position,a=.04+Math.min(1,Math.abs(t.speed)/25)*.06;(o=i.scarf.userData).b||(o.b=r.array.slice());for(let l=0;l<r.count;l++){const c=i.scarf.userData.b[l*3+2];r.setY(l,i.scarf.userData.b[l*3+1]+Math.sin(c*11+s*19)*a*-c*2+-c*(.1+a*3))}r.needsUpdate=!0}function iv(){Qa();const i=new qt,t="#9a5a2c";return i.add(_e,t,0,.26,0,.5,0,0,.13,.22,.15),i.ball(0,.5,.13,.12,t),i.ball(0,.28,.1,.1,"#f6dfbf"),i.ball(.05,.53,.23,.02,"#111").ball(-.05,.53,.23,.02,"#111").ball(0,.49,.25,.015,"#111"),i.add(wi,t,.06,.62,.1,0,0,0,.03,.1,.03).add(wi,t,-.06,.62,.1,0,0,0,.03,.1,.03),i.add(_e,"#b9743d",0,.45,-.24,-.2,0,0,.1,.32,.12).add(_e,"#b9743d",0,.74,-.24,.5,0,0,.1,.12,.16),i.ball(0,.33,.24,.055,"#7d5526"),i.mesh(hi)}function to(i=!0,t=1,e=14){Qa();const n=new qt,s=i?"#ffc21a":"#fff3d6";n.beam([-.42*t,0,0],[.42*t,0,0],.13*t,s,!1,Math.min(10,e));for(const r of[-1,1])for(const a of[-1,1])n.add(new Ie(.17*t,e,Math.round(e*.7)),s,r*.47*t,a*.12*t,0);return n.mesh(Ri)}function sv(i,t=0){Qa();const e=new qt,n=t===1,s=t===2;if(e.box(0,.38,0,1.85,.62,4.4,i),e.box(0,.32,2.2,1.8,.28,.2,"#c9ccd1").box(0,.32,-2.2,1.8,.28,.2,"#c9ccd1"),n){e.box(0,1,.35,1.7,.68,1.6,"#24313c"),e.box(0,1.66,.35,1.6,.07,1.5,i);for(const r of[-1,1])e.box(r*.87,1,-1.35,.1,.3,1.7,i);e.box(0,1,-2.15,1.8,.3,.1,i)}else{const r=s?3.5:2.3,a=s?-.3:-.25;e.add(new xe(.8,1,1,4).rotateY(Math.PI/4),"#24313c",0,s?1.45:1.3,a,0,0,0,1.22,s?.95:.66,r*.72),e.box(0,s?1.9:1.6,a,1.36,.07,r*.74,i)}for(const r of[-.86,.86])for(const a of[-1.4,1.4])e.add(new xe(.36,.36,.26,14),"#1b1b1e",r,.36,a,0,0,Math.PI/2),e.add(new xe(.19,.19,.28,10),"#b9bec6",r,.36,a,0,0,Math.PI/2);for(const r of[-1,1])e.box(r*.65,.66,2.21,.36,.16,.06,"#fff7d8",0,!0),e.box(r*.68,.7,-2.21,.3,.14,.06,"#ff3024",0,!0);return e.mesh(Ri,Wn)}const Xl=33,ql=47,qn=(i,t,e)=>Math.max(t,Math.min(e,i));class rv{constructor(t){this.t=t,this.r=1.05,this.out={},this.reset(0,0,0),this.meter=50}reset(t,e,n,s){const r=this.t.surface(t,e,s??1e9);Object.assign(this,{x:t,z:e,y:r.h,a:n,vx:0,vz:0,vy:0,speed:0,lat:0,steer:0,drift:0,charge:0,boost:0,air:!1,airT:0,spin:0,shield:0,road:!0,way:-1,pitch:0,roll:0,events:[]})}hit(t=1.1){return this.shield>0||this.spin>0?!1:(this.spin=t,this.vx*=.35,this.vz*=.35,this.drift=0,this.boost=0,!0)}step(t,e){const n=this.t,s=this.events;let r=Math.sin(this.a),a=Math.cos(this.a),o=this.vx*r+this.vz*a,l=this.vx*a-this.vz*r;this.spin=Math.max(0,this.spin-t),this.shield=Math.max(0,this.shield-t),this.boost=Math.max(0,this.boost-t);const c=this.spin?0:e.gas,h=this.spin?0:e.brake,f=this.spin?0:qn(e.steer,-1,1);this.steer+=(f-this.steer)*Math.min(1,t*11),this.zooming=!1,e.zoom&&this.meter>0&&!this.spin&&c>=0&&(this.zooming=!0,this.meter=Math.max(0,this.meter-27*t),this.boost=Math.max(this.boost,.12));const u=this.boost>0,d=!this.road&&!u,p=(u?ql:d?Xl*.62:Xl)*(this.help||1);if(!this.air){if(c>0||u){const T=u?1:c;o+=(u?40:21)*T*Math.max(-.6,1-o/(p*Math.max(.3,T)))*t,o>p&&(o-=(o-p)*1.6*t)}else o-=Math.sign(o)*Math.min(Math.abs(o),(d?11:5.5)*t);if(h>0&&(o=o>.5?o-42*h*t:Math.max(-11,o-17*h*t)),o-=qn(this.slope||0,-.35,.35)*9*t,e.drift&&!this.drift&&Math.abs(f)>.25&&o>11&&(this.drift=Math.sign(f),this.charge=0,this.vy=2.6,this.air=!0,this.hop=!0,s.push("hop")),this.drift)if(!e.drift||o<7){if(this.charge>.75){const T=this.charge>1.7;this.boost=T?1.15:.6,this.meter=Math.min(100,this.meter+(T?14:7)),s.push(T?"turbo2":"turbo")}this.drift=0,this.charge=0}else{const T=this.charge;this.charge+=t*(.65+.55*Math.max(0,f*this.drift)),(T<.75&&this.charge>=.75||T<1.7&&this.charge>=1.7)&&s.push("charge")}}const _=Math.abs(o),g=Math.min(1,_/7)*(2.35-1.05*Math.min(1,_/ql))*(o<-.5?-1:1),m=this.drift?(this.drift*1.18+f*.92)*Math.min(1,_/12):this.steer*g;this.a+=m*t*(this.air&&!this.hop?.45:1);const y=this.drift?3:d?5.5:10.5;if(l*=Math.exp(-(this.air?.6:y)*t),this.lat=l,this.speed=o,this.vx=r*o+a*l,this.vz=a*o-r*l,!this.air){const T=this.drift?2.4:9.5;r=Math.sin(this.a),a=Math.cos(this.a);const A=this.vx*r+this.vz*a,P=this.vx*a-this.vz*r,U=Math.hypot(A,P),H=Math.exp(-T*t),k=P*H,z=Math.sign(A||1)*Math.sqrt(Math.max(0,U*U-k*k));this.vx=r*z+a*k,this.vz=a*z-r*k}this.x+=this.vx*t,this.z+=this.vz*t;const b=40;this.edge=!1;for(const[T,A,P,U]of[["x","vx",n.x0+b,n.x1-b],["z","vz",n.z0+b,n.z1-b]])this[T]<P&&(this[T]=P,this[A]=Math.abs(this[A])*.5,this.edge=!0),this[T]>U&&(this[T]=U,this[A]=-Math.abs(this[A])*.5,this.edge=!0);const M=n.collide(this,this.r,this.y);if(M){const T=this.vx*M.nx+this.vz*M.nz;if(T<0){const A=T<-9?.82:.965;this.vx=(this.vx-M.nx*T*1.32)*A,this.vz=(this.vz-M.nz*T*1.32)*A,T<-5&&(s.push("bump"),this.impact=Math.min(1,-T/25),T<-13&&(this.drift=0,this.charge=0))}}const I=n.surface(this.x,this.z,this.y+.5,this.out),L=this.y;if(this.road=I.road,I.way>=0&&(this.way=I.way),this.deck=I.deck,this.air)this.vy-=24*t,this.y+=this.vy*t,this.airT+=t,this.y<=I.h&&(this.y=I.h,this.air=!1,!this.hop&&this.airT>.35&&(s.push("land"),this.airT>.75&&(this.meter=Math.min(100,this.meter+12),s.push("bigair"))),this.lastAir=this.airT,this.airT=0,this.hop=!1,this.vy=0);else{const T=(I.h-L)/t;this.y+this.vy*t-12*t*t-I.h>(this.vy>3.6?.02:.3)?(this.air=!0,this.airT=0,this.y=Math.max(I.h,L+this.vy*t),this.vy>5&&s.push("jump")):(this.y=I.h,this.vy+=(qn(T,-14,12)-this.vy)*Math.min(1,t*22))}r=Math.sin(this.a),a=Math.cos(this.a);const F=(T,A)=>{const P=n.surface(this.x+T,this.z+A,this.y+.5,{}).h;return Math.abs(P-this.y)>.75?this.y:P},B=F(r,a),w=F(-r,-a),E=F(a*.7,-r*.7),x=F(-a*.7,r*.7);this.slope=this.air?0:(B-w)/2;const v=Math.min(1,t*(this.air?2:12));this.pitch+=((this.air?qn(-this.vy*.03,-.25,.3):-Math.atan2(qn(B-w,-1.6,1.6),2))-this.pitch)*v,this.roll+=((this.air?0:Math.atan2(qn(E-x,-1,1),1.4))-this.roll)*v}}function av(i,t=24,e=Xl){const n=i.length,s=i.map((r,a)=>{const o=i[(a+n-2)%n],l=i[(a+2)%n],c=Math.atan2(r.x-o.x,r.z-o.z),h=Math.atan2(l.x-r.x,l.z-r.z);let f=Math.abs(h-c);f>Math.PI&&(f=2*Math.PI-f);const u=f/(Math.hypot(l.x-r.x,l.z-r.z)||1);return Math.min(e,Math.max(9,Math.sqrt(t/Math.max(u,1e-4))))});for(let r=0;r<2;r++)for(let a=n-1;a>=0;a--){const o=(a+1)%n,l=Math.hypot(i[o].x-i[a].x,i[o].z-i[a].z);s[a]=Math.min(s[a],Math.sqrt(s[o]**2+40*l))}return s}class ov{constructor(t,e,n,s,r,a){Object.assign(this,{t,P:e,V:n,id:s,skill:a,s:0,lap:0,lane:r,want:r,v:0,spin:0,boost:0,item:0,shield:0,x:0,z:0,y:0,a:0,steer:0,think:Math.random()*3,wob:Math.random()*9}),this.n=e.length}get prog(){return this.lap*this.n+this.s}at(t,e=0){const n=this.n,s=Math.floor(t),r=t-s,a=this.P[(s%n+n)%n],o=this.P[((s+1)%n+n)%n],l=this.P[((s+2)%n+n)%n],c=Math.hypot(o.x-a.x,o.z-a.z)||1,h=Math.atan2(o.x-a.x,o.z-a.z);let u=Math.atan2(l.x-o.x,l.z-o.z)-h;u>Math.PI&&(u-=2*Math.PI),u<-Math.PI&&(u+=2*Math.PI);const d=h+u*r;return{x:a.x+(o.x-a.x)*r+Math.cos(d)*e,z:a.z+(o.z-a.z)*r-Math.sin(d)*e,y:a.y+(o.y-a.y)*r,h:d,l:c,bend:u}}hit(t=1.3){return this.spin>0||this.shield>0?!1:(this.spin=t,!0)}step(t,e,n){this.spin=Math.max(0,this.spin-t),this.boost=Math.max(0,this.boost-t),this.shield=Math.max(0,this.shield-t),this.think-=t;const s=(this.prog-e)*4,r=qn(1-s/900,.84,1.13);let a=n?this.V[Math.floor(this.s)%this.n]*this.skill*r:0;this.boost>0&&(a=Math.max(a,40)),this.spin>0&&(a=3),this.v+=qn(a-this.v,-40*t,17*t);const o=this.at(this.s);this.s+=this.v*t/o.l,this.s>=this.n&&(this.s-=this.n,this.lap++),this.s<0&&(this.s+=this.n,this.lap--),this.think<=0&&(this.think=1.5+Math.random()*3,this.want=(Math.random()-.5)*5),this.lane+=qn(this.want-this.lane,-2.2*t,2.2*t);const l=this.at(this.s,this.lane),c=this.t.surface(l.x,l.z,l.y+1.6,{}).h;let h=l.h-this.a;for(;h>Math.PI;)h-=2*Math.PI;for(;h<-Math.PI;)h+=2*Math.PI;this.x=l.x,this.z=l.z,this.y+=(c-this.y)*Math.min(1,t*14),Math.abs(c-this.y)>3&&(this.y=c),this.steer+=(qn(h*4+l.bend*2.5,-1,1)-this.steer)*Math.min(1,t*8),this.a+=h*Math.min(1,t*9),this.speed=this.v}}const su=[{id:"high",name:"High Street Home Run",icon:"🏡",laps:3,start:[-309,-96],blurb:"Off the line on High Street, along Main, down Mill and home up Neal.",pts:[[-298,-124],[4,-66],[-23,137],[-169,46],[-350,-14]]},{id:"mill",name:"Mill Street Dash",icon:"🏘️",laps:3,blurb:"Past the Del Oro, down to Lola’s corner and back by the Holbrooke.",pts:[[2,-30],[-23,137],[-146,290],[-232,226],[-143,-77]]},{id:"freeway",name:"Golden Center Zoomies",icon:"🛣️",laps:1,blurb:"Flat-out down the freeway, then home along Auburn Street.",pts:[[79,-71],[341,-110],[230,100],[107,260],[-125,500],[-262,684],[-393,1268],[85,1788],[263,2032],[377,1965],[81,1053],[105,224]]},{id:"mine",name:"Gold Rush Run",icon:"⛏️",laps:1,blurb:"Up the hill to Empire Mine, then plunge back down Colfax Highway.",pts:[[113,351],[81,1053],[978,1160],[1363,1211],[1315,945],[1137,831],[759,476],[737,313],[153,230]]},{id:"fair",name:"Fairgrounds Fling",icon:"🎡",laps:1,blurb:"Out past the pines, round the fairgrounds and over the Brighton bridge.",pts:[[-299,609],[-591,1035],[-800,1175],[-1269,1533],[-1330,1290],[-1150,1130],[-1103,983],[-900,640],[-523,466],[-433,516]]}],Fi={puff:0,star:1,heart:2,note:3,flower:4,paw:5,paper:6,ball:7};function lv(){const i=gi(ti(256,128,t=>{const e=(s,r)=>{t.save(),t.translate(s%4*64+32,(s>>2)*64+32),t.fillStyle="#fff",r(),t.restore()},n=(s,r,a,o=a)=>{t.beginPath(),t.ellipse(s,r,a,o,0,0,7),t.fill()};e(1,()=>{t.beginPath();for(let s=0;s<10;s++){const r=s*Math.PI/5-Math.PI/2,a=s%2?12:27;t.lineTo(Math.cos(r)*a,Math.sin(r)*a)}t.fill()}),e(2,()=>{t.beginPath(),t.moveTo(0,24),t.bezierCurveTo(-42,-6,-20,-34,0,-12),t.bezierCurveTo(20,-34,42,-6,0,24),t.fill()}),e(3,()=>{n(-12,16,9,7),n(14,11,9,7),t.fillRect(-7,-20,5,36),t.fillRect(18,-24,5,36),t.beginPath(),t.moveTo(-7,-20),t.lineTo(23,-26),t.lineTo(23,-15),t.lineTo(-7,-9),t.fill()}),e(4,()=>{for(let s=0;s<6;s++){const r=s*1.047;n(Math.cos(r)*14,Math.sin(r)*14,10)}t.fillStyle="#777",n(0,0,8)}),e(5,()=>{n(0,10,14,12);for(const[s,r]of[[-18,-4],[-7,-16],[7,-16],[18,-4]])n(s,r,6,8)}),e(6,()=>t.fillRect(-18,-12,36,24)),e(7,()=>{n(0,0,25),t.fillStyle="#222",n(0,0,8);for(let s=0;s<5;s++){const r=s*1.2566-1.57;n(Math.cos(r)*20,Math.sin(r)*20,5)}})}),!1);return i.flipY=!1,i}class cv{constructor(t,e=420){this.n=e,this.i=0,this.alive=0,this.p=new Float32Array(e*3).fill(-9999),this.c=new Float32Array(e*4),this.s=new Float32Array(e),this.k=new Float32Array(e*2),this.d=Array.from({length:e},()=>({life:0}));const n=this.g=new Ce;n.setAttribute("position",new Ae(this.p,3)),n.setAttribute("col",new Ae(this.c,4)),n.setAttribute("size",new Ae(this.s,1)),n.setAttribute("kind",new Ae(this.k,2));const s=new Dn({transparent:!0,depthWrite:!1,uniforms:{h:{value:800},t:{value:lv()}},vertexShader:"attribute vec4 col; attribute float size; attribute vec2 kind; varying vec4 v; varying vec4 r; uniform float h; void main(){ v=col; r=vec4(floor(mod(kind.x,4.)),floor(kind.x/4.),cos(kind.y),sin(kind.y)); vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(180.,size*h/-q.z); }",fragmentShader:"varying vec4 v; varying vec4 r; uniform sampler2D t; void main(){ vec2 q=gl_PointCoord-.5; if(r.x+r.y<.5){ gl_FragColor=vec4(v.rgb,v.a*smoothstep(.5,.12,length(q))); return; } q=vec2(q.x*r.z-q.y*r.w,q.x*r.w+q.y*r.z); if(max(abs(q.x),abs(q.y))>.49) discard; vec4 c=texture2D(t,(floor(r.xy+.5)+q+.5)/vec2(4.,2.)); if(c.a<.05) discard; gl_FragColor=vec4(v.rgb*c.rgb,min(1.,v.a*1.6)*c.a); }"});this.m=s;const r=this.o=new zf(n,s);r.frustumCulled=!1,t.add(r)}add(t,e,n,s,r,a,o,l,c,h,f,u=.6,d=1.5,p=0,_=0,g=0){const m=this.i=(this.i+1)%this.n;Object.assign(this.d[m],{life:l,max:l,vx:s,vy:r,vz:a,size:o,a:u,grow:d,grav:p,spin:g}),this.p[m*3]=t,this.p[m*3+1]=e,this.p[m*3+2]=n,this.c[m*4]=c,this.c[m*4+1]=h,this.c[m*4+2]=f,this.c[m*4+3]=u,this.s[m]=o,this.k[m*2]=_,this.k[m*2+1]=g?Math.random()*6:(Math.random()-.5)*.5,this.alive=1}update(t){if(!this.alive){this.o.visible=!1;return}this.o.visible=!0,this.alive=0;for(let e=0;e<this.n;e++){const n=this.d[e];if(n.life<=0)continue;if(this.alive++,n.life-=t,n.life<=0){this.p[e*3+1]=-9999;continue}n.vy-=n.grav*t,this.p[e*3]+=n.vx*t,this.p[e*3+1]+=n.vy*t,this.p[e*3+2]+=n.vz*t;const s=n.life/n.max;this.c[e*4+3]=n.a*s,this.s[e]=n.size*(1+(1-s)*n.grow),this.k[e*2+1]+=n.spin*t}for(const e of["position","col","size","kind"])this.g.attributes[e].needsUpdate=!0}}class hv{constructor(t,e=34){const n=gi(ti(128,128,r=>{r.fillStyle="#fff",r.beginPath(),r.ellipse(64,84,27,22,0,0,7),r.fill();for(const[a,o]of[[26,54],[49,30],[79,30],[102,54]])r.beginPath(),r.ellipse(a,o,11,15,0,0,7),r.fill()}),!1),s=new Qn(2.3,3.6).rotateX(-Math.PI/2).rotateY(Math.PI);this.n=e,this.m=new Li(s,new sn({map:n,transparent:!0,depthWrite:!1,color:16777215,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-6,fog:!1}),e),this.m.frustumCulled=!1,this.m.visible=!1,t.add(this.m),this.o=new Be,this.c=new Ht;for(let r=0;r<e;r++)this.m.setColorAt(r,this.c)}show(t,e,n,s,r,a="#ff5fa2"){this.on=!0;const o=t.length,l=this.o;let c=0;for(let h=2;c<this.n&&h<60;h+=2){let f=e+h;if(n)f%=o;else if(f>=o-1)break;const u=t[f],d=t[n?(f+1)%o:f+1],p=Math.atan2(d.x-u.x,d.z-u.z),_=c%2?.65:-.65,g=u.x+Math.cos(p)*_,m=u.z-Math.sin(p)*_,y=1+.25*Math.max(0,Math.sin(s*7-c*.55)),b=r.surface(g,m,u.y+1.6,{}).h,M=Math.hypot(d.x-u.x,d.z-u.z)||1;l.position.set(g,b+.13,m),l.rotation.set(-Math.atan2(d.y-u.y,M),p,0,"YXZ"),l.scale.setScalar(y),l.updateMatrix(),this.m.setMatrixAt(c,l.matrix),this.m.setColorAt(c,this.c.set(a)),c++}this.m.count=c,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}hide(){this.on=this.m.visible=!1}}class fv{constructor(t,e=500){this.n=e,this.i=0,this.p=new Float32Array(e*18);const n=this.g=new Ce;n.setAttribute("position",new Ae(this.p,3));const s=new he(n,new sn({color:1709336,transparent:!0,opacity:.45,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-4,side:en}));s.frustumCulled=!1,t.add(s),this.last={}}lift(){this.last={}}mark(t,e,n,s,r){const o=Math.cos(r)*.13,l=-Math.sin(r)*.13,c=[e+o,n,s+l],h=[e-o,n,s-l],f=this.last[t];if(this.last[t]=[c,h],!f||Math.hypot(f[0][0]-c[0],f[0][2]-c[2])>4)return;const u=this.i=(this.i+1)%this.n;this.p.set([...f[0],...f[1],...c,...f[1],...h,...c],u*18),this.g.attributes.position.needsUpdate=!0}}class uv{constructor(t,e=1600){const n=new Float32Array(e*3);for(let r=0;r<e*3;r++)n[r]=Math.random()*60;const s=new Ce;s.setAttribute("position",new Ae(n,3)),this.u={c:{value:new W},t:{value:0},h:{value:800}},this.o=new zf(s,new Dn({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"uniform vec3 c; uniform float t,h; void main(){ vec3 p=position; p.y-=t*3.2; p.x+=sin(t*.8+position.z)*1.2+t*.7; p=mod(p-c,60.)-30.+c; vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(16.,h*.075/-q.z); }",fragmentShader:"void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,1.,1.,.85*smoothstep(.5,.1,d)); }"})),this.o.frustumCulled=!1,t.add(this.o)}}class dv{constructor(t,e,n=44){this.n=n,this.pts=[],this.p=new Float32Array(n*12),this.c=new Float32Array(n*12),this.col=new Ht(e);const s=this.g=new Ce,r=[];for(let a=0;a+1<n;a++)for(const o of[0,2]){const l=a*4+o;r.push(l,l+1,l+4,l+1,l+5,l+4)}s.setAttribute("position",new Ae(this.p,3)),s.setAttribute("color",new Ae(this.c,3)),s.setIndex(r),this.m=new he(s,new sn({vertexColors:!0,transparent:!0,opacity:.8,blending:Jo,depthWrite:!1,side:en,fog:!1})),this.m.frustumCulled=!1,t.add(this.m)}update(t,e,n,s){const r=this.pts;if(this.m.visible=s,!s){r.length=0;return}r[0]&&Math.hypot(t-r[0][0],n-r[0][2])>9&&(r.length=0);const a=r[0];(!a||Math.hypot(t-a[0],n-a[2])>.8)&&(r.unshift([t,e,n]),r.length>this.n-1&&r.pop());const o=h=>h?r[Math.min(h-1,r.length-1)]:[t,e,n];let l=.2,c=0;for(let h=0;h<this.n;h++){const f=o(h),u=o(h+1),d=f[0]-u[0],p=f[2]-u[2],_=Math.hypot(d,p),g=(1-h/this.n)**1.5*.75;_>.05&&(l=p/_*.2,c=-d/_*.2),this.p.set([f[0],f[1]+.12,f[2],f[0],f[1]+.85,f[2],f[0]-l,f[1]+.13,f[2]-c,f[0]+l,f[1]+.13,f[2]+c],h*12);for(let m=0;m<4;m++){const y=m?g:g*.35;this.c.set([this.col.r*y,this.col.g*y,this.col.b*y],h*12+m*3)}}this.g.attributes.position.needsUpdate=this.g.attributes.color.needsUpdate=!0}}const of=["#fff3e0","#e98b3a","#8a5a3a","#4a4038","#ff9ecb","#c9c4bd","#d8a868","#9fc6ff"];let Wo,Xo;function pv(i,t=5){if(!Wo){const a=new qt,o=new Ie(1,9,7),l="#ffffff";a.add(o,l,0,.5,0,0,0,0,.34,.5,.3),a.add(o,l,0,1.12,0,0,0,0,.36,.33,.32);for(const c of[-1,1])a.add(new In(.12,.26,5),l,c*.2,1.47,0,0,0,-c*.25),a.add(new Ie(1,6,4),l,c*.38,.85,.05,0,0,c*.6,.08,.26,.08),a.add(new Ie(1,6,4),"#15100e",c*.13,1.17,.3,0,0,0,.045,.07,.03);a.add(new Ie(1,5,4),"#15100e",0,1.07,.34,0,0,0,.045,.035,.03),Wo=Hn(a.parts),Xo=new ln({vertexColors:!0}),Xo.onBeforeCompile=c=>{c.uniforms.uT=xi.time,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>","vec3 transformed=position; float f=uT*(6.+mod(float(gl_InstanceID)*1.7,3.))+float(gl_InstanceID)*2.1, j=abs(sin(f)); transformed.y*=.88+.16*j; transformed.y+=j*.38; transformed.x+=sin(f*.5)*.1*position.y;")}}const e=new Li(Wo,Xo,i.length),n=new Be,s=new Ht,r=Gn(t);return i.forEach((a,o)=>{n.position.set(a.x,a.y,a.z),n.rotation.y=a.a+(r()-.5)*.5,n.scale.setScalar(.75+r()*.5),n.updateMatrix(),e.setMatrixAt(o,n.matrix),e.setColorAt(o,s.set(of[r()*of.length|0]))}),e.computeBoundingSphere(),e.boundingSphere.radius+=2,e}class mv{constructor(t,e,n,s,r){this.list=[[70,-150,58,["#e23b3b","#fff4dc"]],[-150,-120,80,["#ff8fc4","#ffe066"]],[130,90,95,["#3f8fd9","#fff4dc"]]].map(([a,o,l,[c,h]],f)=>{const u=new qt;for(let p=0;p<12;p++)u.add(new Ie(6,2,12,p*Math.PI/6,Math.PI/6),p%2?c:h,0,0,0,0,0,0,1,1.12,1);u.cyl(0,-8.2,0,1.1,2.6,2.4,c,12);for(const[p,_]of[[1,1],[1,-1],[-1,1],[-1,-1]])u.beam([p*.8,-8,_*.8],[p*.7,-10.4,_*.7],.05,"#6b4a30",!1,4);u.box(0,-11.8,0,1.8,1.4,1.8,"#a8743f"),u.ball(0,-9.9,0,.55,"#fffdf6");for(const p of[-1,1])u.ball(p*.4,-9.45,0,.2,"#fffdf6"),u.ball(p*.2,-9.85,.48,.09,"#1c1416"),u.ball(p*.2,-9.85,-.48,.09,"#1c1416");const d=u.mesh(e);return d.children[0].castShadow=!1,t.add(d),{m:d,x:n+a,z:s+o,y:r+l,n:f}})}update(t){for(const e of this.list)e.m.position.set(e.x+Math.sin(t*.021+e.n*2)*45,e.y+Math.sin(t*.35+e.n)*2.2,e.z+Math.cos(t*.017+e.n)*45),e.m.rotation.y=t*.06+e.n}}function gv(i){const t=new Me,e=new qt,n=[[0,1.35,"#ffc93c"],[-3.1,.85,"#d5dbe2"],[3.1,.5,"#d98a4a"]];for(const[s,r,a]of n)e.box(s,-1,0,3,r+1,3.8,"#fff4dc"),e.box(s,r-.14,0,3.12,.16,3.92,a);return t.add(e.mesh(i)),n.forEach(([s,r,a],o)=>{const l=Dr(String(o+1),.9,r>.6?.62:.36,{bg:"#fff4dc",fg:o?"#7a5a3a":"#e23b3b",border:!1,font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900,glow:.4});l.position.set(s,(r-.14)/2,1.92),t.add(l)}),{G:t,spots:n.map(([s,r])=>({x:s,y:r+.02}))}}const lf=()=>({steer:0,gas:0,brake:0,drift:!1,zoom:!1}),Ac=[lf(),lf()],Ba=new Set,ka=[new Set,new Set],lr=[0,0],cf=[!1,!1],xv=[{},{}];let re={},dr=!1,ru=!0,pr=/Tesla|QtCar/i.test(navigator.userAgent);const hf={ArrowLeft:"0l",KeyA:"0l",ArrowRight:"0r",KeyD:"0r",ArrowUp:"0u",KeyW:"0u",ArrowDown:"0d",KeyS:"0d",Space:"0drift",ShiftLeft:"0zoom",ShiftRight:"0zoom",KeyX:"0zoom"},ff={KeyA:"0l",KeyD:"0r",KeyW:"0u",KeyS:"0d",Space:"0drift",ShiftLeft:"0zoom",ArrowLeft:"1l",ArrowRight:"1r",ArrowUp:"1u",ArrowDown:"1d",Slash:"1drift",Period:"1zoom",ShiftRight:"1zoom"},vv={KeyB:["bark",0],KeyE:["bark",0],KeyZ:["bark",0],Comma:["bark",1],KeyR:["reset",0],KeyP:["pause"],Escape:["pause"],KeyM:["mute"]},_v={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down",Enter:"ok",Space:"ok"},au=()=>pr;function Mv(i){dr=i,ou()}function yv(i){ru=i}const $l=[];function ou(){Ba.clear(),ka.forEach(i=>i.clear()),$l.forEach(i=>i())}function bv(i){re=i,pr&&document.body.classList.add("touching"),addEventListener("keydown",t=>{var s,r;if(t.metaKey||t.ctrlKey||t.altKey||(/^(Arrow|Space|Slash)/.test(t.code)&&t.preventDefault(),t.repeat))return;Ba.add((dr?ff:hf)[t.code]);const e=vv[t.code];e&&((s=re[e[0]])==null||s.call(re,dr?e[1]:0));const n=_v[t.code];n&&((r=re.nav)!=null&&r.call(re,n))&&t.preventDefault()}),addEventListener("keyup",t=>Ba.delete((dr?ff:hf)[t.code])),addEventListener("blur",ou),addEventListener("pointerdown",t=>{var e;t.pointerType==="touch"&&!pr&&(pr=!0,document.body.classList.add("touching"),(e=re.touch)==null||e.call(re))},!0),addEventListener("contextmenu",t=>t.preventDefault())}function Sv(i,t){const e=i.querySelector(".stick"),n=e.firstElementChild;let s=null,r=0,a=55;const o=l=>{lr[t]=Math.max(-1,Math.min(1,l)),n.style.setProperty("--x",lr[t]),n.classList.toggle("l",lr[t]<-.25),n.classList.toggle("r",lr[t]>.25)};e.addEventListener("pointerdown",l=>{if(s!==null)return;l.preventDefault(),s=l.pointerId,e.setPointerCapture(s);const c=n.getBoundingClientRect();a=c.width*.27,r=l.clientX>c.left&&l.clientX<c.right&&l.clientY>c.top-30?c.left+c.width/2:l.clientX,o((l.clientX-r)/a)}),e.addEventListener("pointermove",l=>{l.pointerId===s&&o((l.clientX-r)/a)});for(const l of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(l,c=>{c.pointerId===s&&(s=null,o(0))});$l.push(()=>{s=null,o(0)});for(const l of i.querySelectorAll(".pads button")){const c=l.dataset.k,h=()=>{l.classList.remove("on"),ka[t].delete(c)};$l.push(h),l.addEventListener("pointerdown",f=>{var u;f.preventDefault(),l.setPointerCapture(f.pointerId),l.classList.add("on"),c==="bark"?(u=re.bark)==null||u.call(re,t):ka[t].add(c)});for(const f of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(f,h)}}function lu(){var t,e,n;const i=[...((t=navigator.getGamepads)==null?void 0:t.call(navigator))||[]].filter(s=>s&&s.connected);for(let s=0;s<(dr?2:1);s++){const r=d=>Ba.has(s+d),a=ka[s];let o=(r("l")?1:0)-(r("r")?1:0)-lr[s],l=r("u")||a.has("gas")?1:0,c=r("d")||a.has("brake")?1:0,h=r("drift")||a.has("drift"),f=r("zoom")||a.has("zoom");ru&&pr&&!cf[s]&&!c&&(l=1);const u=i[s];if(u){const d=y=>{var b,M;return((b=u.buttons[y])==null?void 0:b.pressed)||((M=u.buttons[y])==null?void 0:M.value)>.4},p=u.axes[0]||0,_=u.axes[1]||0;u.buttons.some(y=>y.pressed)&&(cf[s]=!0),Math.abs(p)>.14&&(o-=Math.sign(p)*(Math.abs(p)-.14)/.86),d(14)&&(o+=1),d(15)&&(o-=1),l=Math.max(l,((e=u.buttons[7])==null?void 0:e.value)||0,d(0)?1:0),c=Math.max(c,((n=u.buttons[6])==null?void 0:n.value)||0,d(1)?1:0),h||(h=d(5)||d(4)),f||(f=d(2));const g=xv[s],m=(y,b,M)=>{b&&!g[y]&&M(),g[y]=b};m("y",d(3),()=>{var y;return(y=re.bark)==null?void 0:y.call(re,s)}),m("st",d(9),()=>{var y;return(y=re.pause)==null?void 0:y.call(re)}),m("bk",d(8),()=>{var y;return(y=re.reset)==null?void 0:y.call(re,s)}),m("ok",d(0),()=>{var y;return(y=re.nav)==null?void 0:y.call(re,"ok")}),m("l",d(14)||p<-.6,()=>{var y;return(y=re.nav)==null?void 0:y.call(re,"left")}),m("r",d(15)||p>.6,()=>{var y;return(y=re.nav)==null?void 0:y.call(re,"right")}),m("u",d(12)||_<-.6,()=>{var y;return(y=re.nav)==null?void 0:y.call(re,"up")}),m("d",d(13)||_>.6,()=>{var y;return(y=re.nav)==null?void 0:y.call(re,"down")})}Object.assign(Ac[s],{steer:Math.max(-1,Math.min(1,o)),gas:l,brake:c,drift:h,zoom:f})}}const os=[{name:"Fastest",ratio:.75,shadow:0,reach:.34,near:60,fur:1},{name:"Low",ratio:1,shadow:0,reach:.5,near:80,fur:1},{name:"Medium",ratio:1,shadow:1024,reach:.8,near:110,fur:14},{name:"High",ratio:2,shadow:2048,reach:1,near:130,fur:24}];function Ev(i="",t=""){return/Tesla|QtCar/i.test(i)?/AMD|Radeon|ATI/i.test(t)?2:1:/SwiftShader|llvmpipe|Software/i.test(t)?0:/Android|iPhone|iPad|Mobile/i.test(i)||/Intel|Mali|Adreno/i.test(t)?2:3}const Yl=(i,t)=>t>1&&i<3?Math.max(0,i-1):i,ir=[1,.85,.72];class cu{constructor(t,e=1){this.tier=t,this.scale=ir.includes(e)?e:1,this.skip=1,this.before=0,this.flat=0,this.from=null,this.done=!1}feed(t){if(this.done||this.skip-- >0)return!1;if(this.before&&t<this.before*1.06){if(++this.flat>=2)return Object.assign(this,this.from),this.done=!0}else this.flat=0,this.from=null;const e=ir.indexOf(this.scale),n=e===ir.length-1;return this.before=0,t>=(n?40:55)||n&&this.tier===0?(this.flat=0,this.from=null,!1):(this.from||(this.from={tier:this.tier,scale:this.scale}),this.before=t,this.skip=1,n?(this.tier--,this.scale=ir[1]):this.scale=ir[e+1],!0)}}let jt,Qi,Ra,Ti,Ei,Rc=localStorage.getItem("bk-mute")==="1",Ca="day",Pa;const Di=()=>Rc;function eo(i){Rc=i,localStorage.setItem("bk-mute",i?"1":"0"),Qi&&Qi.gain.setTargetAtTime(i?0:.8,jt.currentTime,.05)}function hu(i){jt&&(i?jt.suspend():jt.resume())}function Cr(){if(jt){jt.resume();return}const i=window.AudioContext||window.webkitAudioContext;if(!i)return;jt=new i,Qi=jt.createGain(),Qi.gain.value=Rc?0:.8;const t=jt.createDynamicsCompressor();Qi.connect(t).connect(jt.destination),Ra=jt.createGain(),Ra.gain.value=.5,Ra.connect(Qi),Ti=jt.createGain(),Ti.gain.value=.7,Ti.connect(Qi),Pa=jt.createBuffer(1,jt.sampleRate,jt.sampleRate);const e=Pa.getChannelData(0);for(let f=0;f<e.length;f++)e[f]=Math.random()*2-1;const n=jt.createBiquadFilter();n.type="lowpass",n.frequency.value=500;const s=jt.createGain();s.gain.value=0,n.connect(s).connect(Ti);const r=jt.createOscillator(),a=jt.createOscillator();r.type="sawtooth",a.type="square";const o=jt.createGain();o.gain.value=.5,r.connect(n),a.connect(o).connect(n),r.start(),a.start();const l=jt.createBufferSource();l.buffer=Pa,l.loop=!0;const c=jt.createBiquadFilter();c.type="bandpass",c.frequency.value=1500,c.Q.value=1.4;const h=jt.createGain();h.gain.value=0,l.connect(c).connect(h).connect(Ti),l.start(),Ei={a:r,b:a,f:n,g:s,ng:h,nf:c},du()}function fu(i,t,e,n,s){if(!Ei)return;const r=jt.currentTime,a=Math.abs(i),o=46+a*3.1+a%11*3.2;Ei.a.frequency.setTargetAtTime(o,r,.05),Ei.b.frequency.setTargetAtTime(o*.5,r,.05),Ei.f.frequency.setTargetAtTime(260+a*24+t*340,r,.08),Ei.g.gain.setTargetAtTime(n?.085+t*.05:0,r,.08),Ei.nf.frequency.setTargetAtTime(e?1900:420,r,.05),Ei.ng.gain.setTargetAtTime(n?e?.16:s?Math.min(.2,a*.009):Math.min(.05,a*.0012):0,r,.06)}function Te(i,t,e,n="sine",s=.3,r=0,a=Ti){if(!jt)return;const o=jt.currentTime+r,l=jt.createOscillator(),c=jt.createGain();l.type=n,l.frequency.setValueAtTime(i,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+e),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(s,o+.008),c.gain.exponentialRampToValueAtTime(.001,o+e),l.connect(c).connect(a),l.start(o),l.stop(o+e+.02)}function Ia(i,t,e,n=0,s="bandpass",r=Ti,a){if(!jt)return;const o=jt.currentTime+n,l=jt.createBufferSource(),c=jt.createBiquadFilter(),h=jt.createGain();l.buffer=Pa,c.type=s,c.frequency.value=t,h.gain.setValueAtTime(e,o),h.gain.exponentialRampToValueAtTime(.001,o+i),l.connect(c).connect(h).connect(r),l.start(o,Math.random()*.5),l.stop(o+i+.02)}function uu(i=!1,t=1){if(jt)for(let e=0;e<(i?3:2);e++){const n=jt.currentTime+e*.17,s=jt.createOscillator(),r=jt.createGain(),a=t*(i?.72:1)*(1-e*.06);s.type="sawtooth",s.frequency.setValueAtTime(330*a,n),s.frequency.exponentialRampToValueAtTime(760*a,n+.035),s.frequency.exponentialRampToValueAtTime(250*a,n+.13),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(i?.75:.5,n+.012),r.gain.exponentialRampToValueAtTime(.001,n+.15);for(const[o,l]of[[950*a,4],[1900*a,6]]){const c=jt.createBiquadFilter();c.type="bandpass",c.frequency.value=o,c.Q.value=l,s.connect(c).connect(r)}r.connect(Ti),s.start(n),s.stop(n+.17),Ia(.07,1300,.22,e*.17)}}function Pr(i,t=!1){if(i==="tiger"){for(let e=0;e<9;e++)Te(74,52,.06,"sawtooth",.16,e*.055);return Te(620,900,.16,"triangle",.16,.5),Te(900,480,.28,"triangle",.16,.64)}if(i==="lola")return[0,4,7,11,12,16].forEach((e,n)=>Te(523*2**(e/12),525*2**(e/12),.16,"square",.1,n*.08));if(i==="indigo"){for(const e of[523,1370,2210,3170])Te(e,e*.985,.7,"triangle",.13);return Te(784,780,.4,"triangle",.12,.2)}if(i==="dan")return Te(430,470,.42,"triangle",.32),Te(500,1120,.34,"triangle",.34,.44);if(i==="asa"){for(let e=0;e<12;e++)Te(2350+e%2*260,2350+e%2*260,.04,"square",.07,e*.032+(e>3?.1:0));return}uu(t)}const le={treat:i=>Te(660*2**(i%8/12*2),990*2**(i%8/12*2),.11,"triangle",.22),gold:()=>[0,4,7,12,16].forEach((i,t)=>Te(523*2**(i/12),523*2**(i/12),.3,"triangle",.22,t*.07)),item:()=>[0,7,12].forEach((i,t)=>Te(440*2**(i/12),440*2**(i/12),.16,"square",.09,t*.06)),bump:i=>{Te(150,50,.18,"sine",.55*i+.1),Ia(.14,700,.4*i)},hop:()=>Te(240,420,.1,"sine",.16),charge:()=>Te(880,1320,.12,"triangle",.16),turbo:()=>{Ia(.6,1100,.4),Te(200,900,.4,"sawtooth",.1)},land:()=>{Te(110,45,.2,"sine",.5),Ia(.12,500,.25)},count:i=>Te(i?880:440,i?880:440,i?.55:.2,"square",.16),honk:()=>{Te(392,392,.22,"square",.08),Te(494,494,.22,"square",.08)},boop:()=>{Te(900,1700,.1,"sine",.25),Te(1500,900,.12,"sine",.2,.09)},spin:()=>Te(900,160,.6,"triangle",.22),ui:()=>Te(620,740,.06,"triangle",.12),bad:()=>Te(260,120,.4,"square",.12),win:()=>[0,4,7,12,7,12,16,19].forEach((i,t)=>Te(392*2**(i/12),392*2**(i/12),.32,"triangle",.25,t*.11))},wv={day:["zoomies",132],sunset:["golden-hour",112],xmas:["cornish-christmas",150]},sr={};let on=null,Ha=1;async function du(){if(!jt||(on==null?void 0:on.id)===Ca)return;const i=Ca,[t,e]=wv[i];try{sr[i]||(sr[i]=fetch(`/bean-kart/audio/${t}.mp3`).then(o=>{if(!o.ok)throw new Error(`${t}: ${o.status}`);return o.arrayBuffer()}).then(o=>new Promise((l,c)=>jt.decodeAudioData(o,l,c))));const n=await sr[i];if(Ca!==i||(on==null?void 0:on.id)===i)return;const s=jt.currentTime;on&&(on.g.gain.setTargetAtTime(0,s,.25),on.s.stop(s+1.5));const r=jt.createBufferSource(),a=jt.createGain();r.buffer=n,r.loop=!0,r.loopStart=.5,r.loopEnd=.5+7680/e,r.playbackRate.value=Ha,a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(1,s+.15),r.connect(a).connect(Ra),r.start(s,.5),on={id:i,s:r,g:a}}catch(n){delete sr[i],console.warn("Music did not load",n)}}function pu(i){Ca=i,du()}function Cc(i){Ha=i?1.07:1,on&&on.s.playbackRate.setTargetAtTime(Ha,jt.currentTime,.2)}const Tv=()=>on&&{id:on.id,rate:Ha,length:on.s.buffer.duration,ctx:jt.state},Av=Object.freeze(Object.defineProperty({__proto__:null,bark:uu,engine:fu,hurry:Cc,isMuted:Di,play:le,setMuted:eo,setTheme:pu,shout:Pr,songState:Tv,start:Cr,suspend:hu},Symbol.toStringTag,{value:"Module"}));let ce=null;const kt=i=>(ce==null?void 0:ce.el[i])||document.getElementById(i),uf="/bean-kart/",kn=(i,t,e)=>Math.max(t,Math.min(e,i)),je=(i,t,e)=>i+(t-i)*e,ls=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i},Kl=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`,ie={get(i,t){try{return JSON.parse(localStorage.getItem("bk-"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("bk-"+i,JSON.stringify(t))}catch{}}},Pc=(()=>{var i;try{const t=document.createElement("canvas").getContext("webgl"),e=t.getExtension("WEBGL_debug_renderer_info"),n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER));return(i=t.getExtension("WEBGL_lose_context"))==null||i.loseContext(),n}catch{return""}})(),Ga=Ev(navigator.userAgent,Pc);let $n=ie.get("gfx","auto"),ke=os[Ga],Mn=null;const zr=i=>$n==="auto"?ie.get("tier"+i,Yl(Ga,i)):$n,hn=new Ux({canvas:kt("c"),antialias:zr(1)>0,powerPreference:"high-performance"});hn.toneMapping=gf;hn.shadowMap.enabled=!0;hn.shadowMap.type=mf;hn.setScissorTest(!0);let Va=1;const me=new tp;me.fog=new mc(16777215,200,1500);const La=new $p(16777215,8947814,1),We=new Zp(16777215,3);We.castShadow=!0;We.shadow.mapSize.set(2048,2048);Object.assign(We.shadow.camera,{left:-75,right:75,top:75,bottom:-75,near:10,far:420});We.shadow.bias=-6e-4;We.shadow.normalBias=.06;me.add(La,We,We.target);const is=Zx(me);function mu(){const i=innerWidth,t=innerHeight,e=i>=t;Va=Math.min(devicePixelRatio||1,ke.ratio)*(Mn?Mn.scale:1),hn.setPixelRatio(Va),hn.setSize(i,t,!1),Pt.forEach((n,s)=>{const r=n.view=Pt.length<2?{x:0,y:0,w:i,h:t}:e?{x:s*i/2,y:0,w:i/2,h:t}:{x:0,y:s*t/2,w:i,h:t/2};n.cam.aspect=r.w/r.h,n.cam.updateProjectionMatrix(),Object.assign(n.el.root.style,{left:r.x+"px",top:r.y+"px",width:r.w+"px",height:r.h+"px"}),n.el.root.style.setProperty("--u",kn(Math.min(r.w/560,r.h/660),.6,1.4).toFixed(3))}),document.body.classList.toggle("duo",Pt.length>1),document.body.classList.toggle("stacked",Pt.length>1&&!e),document.body.classList.toggle("roomy",Pt.length>1||Math.min(i,t)>=700)}function no(i){var t;ke=os[i],is.u.oct.value=[2,3,4,5][i],We.castShadow=ke.shadow>0,ke.shadow&&We.shadow.mapSize.x!==ke.shadow&&(We.shadow.mapSize.set(ke.shadow,ke.shadow),(t=We.shadow.map)==null||t.dispose(),We.shadow.map=null),gu(),mu()}function gu(){const i=Ja[Vs];me.fog.near=i.near*ke.reach,me.fog.far=i.far*ke.reach}let ci,N,St,Qt,mr,Ns,Zl,Wa,Ls=[],Pt=[],wt,Ke,jl,nn,Ui,Jl,xu,Vs=ie.get("theme","day"),yt=null,jn=!1,fs=!0,ge=0;const yn=[-311,-90,2.726],Ci={},qo={},pn={bean:{icon:"🐶",fx:[["paw","#ffffff"],["paw","#ffc93c"]],act:"BARK",cheer:"GOOD DOG!",best:"Best dog in Grass Valley!",still:"Still a very good dog.",text:"Fluffy, fearless and full of zoomies."},lola:{icon:"💖",fx:[["heart","#ff6fb5"],["note","#c79bff"],["star","#7df0c4"]],act:"SING",cheer:"ICONIC!",best:"Number one hit!",still:"Still the best dressed.",text:"Pink electric ride, squishies on the back and K-pop turned all the way up."},asa:{icon:"⚽",fx:[["ball","#ffffff"],["star","#ffd23f"]],act:"WHISTLE",cheer:"GOAAAL!",best:"High score!",still:"Rematch! Rematch!",text:"Soccer, basketball, video games: this buggy has all three."},indigo:{icon:"🌺",fx:[["flower","#ff7fb0"],["flower","#ffd23f"],["flower","#ffffff"]],act:"CLANG",cheer:"DELICIOUS!",best:"100% correct!",still:"Solid working. Needs more salt.",text:"Dinner is in the back of the green pickup, and she has done the maths."},dan:{icon:"🦘",fx:[["star","#ffd23f"],["star","#4fd08a"]],act:"COO-EE",cheer:"TOO EASY!",best:"Bonza! Fair dinkum winner!",still:"No worries, mate.",text:"Tall Aussie, stainless-steel truck, surfboard just in case."},tiger:{icon:"🐯",fx:[["heart","#ff9f43"],["paw","#ffb866"]],act:"PURR",cheer:"PURRFECT!",best:"The cat’s whiskers!",still:"Tiger meant to do that.",text:"Rides a light cycle. Will drool on you. Snuggles available."}},Pe=[ie.get("who1","bean"),ie.get("who2","tiger")].map((i,t)=>pn[i]?i:["bean","tiger"][t]);Pe[0]===Pe[1]&&(Pe[1]=Pe[0]==="tiger"?"bean":"tiger");const Rv=["speedlines","hud","touch","place","lap","timer","street","map","mph","meter","item","goal","big","toast","wrong","act"];class gr{constructor(t,e){this.i=t,this.r={},this.S={bark:0,barkCd:0,shake:0,camA:0,camY:0,camD:6,toastT:0},this.kart=new rv(wt),this.input=Ac[t],this.cam=new Rn(62,1,.5,4200),this.setChar(e),this.trail=new hv(me),this.skids=new fv(me),this.shield=new he(new Ie(1.75,24,16),new sn({color:16767051,transparent:!0,opacity:.2,depthWrite:!1})),me.add(this.shield);const n=kt("viewT").content.firstElementChild.cloneNode(!0);kt("views").append(n),this.el={root:n};for(const s of Rv)this.el[s]=n.querySelector("."+s);Sv(n,t)}setChar(t){var e;this.id!==t&&(this.m&&(this.m.root.visible=!1,(e=this.m.ribbon)==null||e.update(0,0,0,!1)),this.id=t,this.name=Pn[t].name,this.S.face=null,this.m=qo[t]||(qo[t]=fi(t,!0,Math.max(14,os[zr(1)].fur))),this.m.root.parent||me.add(this.m.root),this.m.root.visible=!0,ce===this&&we(this))}get x(){return this.kart.x}get y(){return this.kart.y}get z(){return this.kart.z}}function we(i){ce=i,ci=i.m,N=i.kart,St=i.S,Qt=i.cam,mr=i.trail,Ns=i.skids,Zl=i.shield,Wa=i.input}function Ue(i){for(const t of Pt)we(t),i(t);we(Pt[0])}function Ic(i){i>1&&!Ls[1]&&Ls.push(new gr(1,Pe[1])),Pt=Ls.slice(0,i),Ls.forEach((e,n)=>{e.el.root.hidden=n>=i,e.m.root.visible=n<i,e.shield.visible=!1,e.trail.hide(),e.kart.help=1,e.r={}}),we(Pt[0]),Mv(i>1);const t=zr(i);Mn=$n==="auto"?new cu(t,ie.get("scale"+Pt.length,1)):null,Na=hr=0,no(t)}const Lc=i=>Pt.forEach(t=>{t.el.touch.hidden=!i}),Cv=()=>au()||Pt.length>1&&navigator.maxTouchPoints>0,Da=()=>yt.done??yt.over,Ze=new Me;me.add(Ze);function Ql(i){Vs=i,ie.set("theme",i);const t=Ja[i],e=is.u;e.top.value.set(t.top),e.mid.value.set(t.mid),e.low.value.set(t.low),e.sunC.value.set(t.sun),e.sun.value.set(...t.dir).normalize(),e.stars.value=t.snow,We.color.set(t.sun),We.intensity=t.sunI,La.color.set(t.hemi),La.groundColor.set(t.ground),La.intensity=t.hemiI,me.fog.color.set(t.fog),gu(),hn.toneMappingExposure=t.exp,xi.snow.value=t.snow,Ke.facadeMats.forEach(n=>{n.emissiveIntensity=t.win}),Ke.paneMat.emissiveIntensity=t.win>.5?.85:0,Ke.lampGlow.color.set(t.win>.5?16768922:16051936),Ke.setBulbs(!!t.snow),Ke.xmasTree.visible=!!t.snow,Ke.xmasTree.userData.off=!t.snow,Ui.o.visible=!!t.snow,pu(i)}async function Pv(){let i=0;const t=o=>{kt("loadText").textContent=o+"…",i++,kt("bar").firstElementChild.style.width=Math.min(100,i*13)+"%"};t("Fetching the map of Grass Valley");const e=async(o,l)=>{const c=await fetch(uf+"data/"+o);if(!c.ok)throw new Error(`${o}: ${c.status}`);return c[l]()},[n,s,r,a]=await Promise.all([e("town.json","json"),e("height.bin","arrayBuffer"),e("far.bin","arrayBuffer"),e("trees.bin","arrayBuffer")]);wt=new zx(n,new Int16Array(s),new Uint16Array(a)),Ke=await $x(me,wt,uf+"data/ground.jpg",new Int16Array(r),t),t("Polishing the Del Oro"),await new Promise(o=>setTimeout(o)),jl=jx(wt,Ke,me),Ke.cull(jl.group),t("Fluffing the dog"),await new Promise(o=>setTimeout(o)),iu(zr(1)===2),Jl=new mv(me,Ke.plain,yn[0],yn[1],wt.terrain(yn[0],yn[1])),nn=new cv(me),Ui=new uv(me),Ls.push(new gr(0,Pe[0])),Ic(1),xu=Iv(),wt.ramps=[],Ql(Ja[Vs]?Vs:"day"),addEventListener("resize",mu),bv({bark:Wv,reset:zc,pause:()=>{yt&&!Da()&&(jn?Su():Yo())},mute:()=>eo(!Di()),nav:Lv,touch:()=>{yt&&!fs&&Lc(!0)}}),kt("btnPause").onclick=Yo,document.addEventListener("visibilitychange",()=>{document.hidden&&!window.__bk&&yt&&!jn&&!Da()&&Yo(),hu(document.hidden)}),addEventListener("pointerdown",()=>Cr(),{once:!0}),addEventListener("keydown",()=>Cr(),{once:!0}),me.matrixWorldAutoUpdate=!1,Ke.group.updateMatrixWorld(!0),me.updateMatrixWorld(!0),ei(),hn.compile(me,Qt),setTimeout(vu,1500),Ir=performance.now(),requestAnimationFrame(Nu),kt("load").classList.add("done"),setTimeout(()=>kt("load").remove(),600),new URLSearchParams(location.search).has("debug")&&(window.__bk={poll:lu,town:wt,scene:me,renderer:hn,who:Pe,snd:Av,begin:Br,setTheme:Ql,setTier:no,LANDMARKS:Cn,inputs:Ac,GPU:Pc,get players(){return Pt},get kart(){return N},get S(){return St},get cam(){return Qt},get mode(){return yt},get tuner(){return Mn},get tier(){return os.indexOf(ke)},tick:(o,...l)=>{for(let c=0;c<o;c++)nc(1/60,l)},frame:()=>ic(1/60),hold:o=>{jn=o,Ue(()=>{St.snap=!0}),ic(1/60),sc=1,Uu(1)},auto:(o,l=[1,1])=>{for(let h=0;h<o*60&&!Da();h++){const f=[];Ue(u=>{const d=yt.mapPath(),p=yt.rivals?yt.idx:yt.ri;let _=0,g=1,m=0;if(d){const y=p+2+Math.floor(Math.abs(N.speed)/9),b=d[yt.rivals?y%d.length:Math.min(d.length-1,y)],M=ls(Math.atan2(b.x-N.x,b.z-N.z)-N.a);_=M*2.4;const I=(Math.abs(M)>.5?12:Math.abs(M)>.22?20:34)*l[u.i];g=N.speed<I?1:0,m=N.speed>I+4?1:0}f.push({steer:kn(_,-1,1),gas:g,brake:m,drift:!1,zoom:!1})}),nc(1/60,f)}const c=[];return Ue(h=>c.push({x:N.x,z:N.z,v:N.speed,prog:yt.prog,lap:yt.lap,place:yt.place,time:yt.time,over:yt.over,item:yt.item,help:N.help})),c}})}function Iv(){return ti(wt.w/2,wt.h/2,i=>{i.fillStyle="#6f8f54",i.fillRect(0,0,9999,9999),i.setTransform(.5,0,0,.5,-wt.x0/2,-wt.z0/2),i.lineCap=i.lineJoin="round",i.strokeStyle="#4c94a8",i.lineWidth=6;for(const t of wt.creeks)i.beginPath(),t.p.forEach(e=>i.lineTo(...e)),i.stroke();i.fillStyle="#4c94a8";for(const t of wt.ponds)i.beginPath(),t.p.forEach(e=>i.lineTo(...e)),i.fill();i.fillStyle="#c9b48e";for(const t of wt.buildings)i.fillStyle=t.lm?"#b5563f":"#cbb995",i.beginPath(),t.p.forEach(e=>i.lineTo(...e)),i.fill();for(const t of[...wt.ways].sort((e,n)=>e.w-n.w))i.strokeStyle=t.c==="motorway"?"#f3b23c":t.c==="service"?"#ddd6c4":"#fffaf0",i.lineWidth=t.w,i.beginPath(),t.n.forEach(e=>i.lineTo(...wt.nodes[e])),i.stroke()})}function us(i,{dim:t=!0,back:e=null}={}){const n=kt("menu");n.innerHTML=i,n.className="on"+(t?" dim":""),fs=!0,n.scrollTop=0,Lc(!1);for(const s of n.querySelectorAll("button"))s.addEventListener("click",()=>le.ui());return io(n.querySelector(".sel")||n.querySelector("button"),!0),n}let $o=!1;function cr(i){if($o)return;$o=!0;const t=kt("wipe");t.className="in",setTimeout(()=>{i(),t.className="out",setTimeout(()=>{t.className="",$o=!1},420)},300)}function vu(){const i=Object.keys(Pn).find(t=>!Ci[t]);if(i){if(!yt&&!document.hidden){const t=Ci[i]=fi(i);t.root.visible=!1,me.add(t.root)}setTimeout(vu,250)}}function _u(){kt("menu").className="",kt("menu").innerHTML="",fs=!1,Lc(Cv())}function io(i,t){document.querySelectorAll("#menu .focus").forEach(e=>e.classList.remove("focus")),i&&(i.focus({preventScroll:t}),t||i.classList.add("focus"))}function Lv(i){if(!fs)return!1;const t=[...kt("menu").querySelectorAll("button")],e=t.includes(document.activeElement)?document.activeElement:t[0];if(!e)return!0;if(i==="ok")return e.click(),!0;const n=e.getBoundingClientRect(),s=n.left+n.width/2,r=n.top+n.height/2;let a=null,o=1e9;for(const l of t){if(l===e)continue;const c=l.getBoundingClientRect(),h=c.left+c.width/2-s,f=c.top+c.height/2-r,[u,d]=i==="left"?[-h,f]:i==="right"?[h,f]:i==="up"?[-f,h]:[f,h];if(u<8)continue;const p=u+Math.abs(d)*2.2;p<o&&(o=p,a=l)}return io(a||e),!0}const tc={race:{icon:"🏁",name:"Grand Prix",text:"Race the whole gang on five real street courses."},duo:{icon:"👯",name:"2 Player Race",text:"Race a friend on a split screen. One half of the touchscreen each."},pasty:{icon:"🥟",name:"Pasty Express",text:"Deliver hot Cornish pasties across town before the clock runs out."},sniff:{icon:"🐾",name:"Sniff Around",text:"Free drive for one or two. Find 18 landmarks, 50 golden bones and a lot of squirrels."}},ec={pup:["Puppy",.84],good:["Good Dog",.95],wild:["Zoomies!",1.05]},Ee={mode:"race",course:ie.get("start","high"),diff:ie.get("diff","good"),two:ie.get("two",!1)},Mu=()=>Ee.mode==="duo"||Ee.mode==="sniff"&&Ee.two,Dv=()=>`${Pn[Pe[0]].name} drives on the left, ${Pn[Pe[1]].name} on the right. ${Ee.mode==="sniff"?"Hold GO to drive and slide the paddle to steer. You share one passport.":"Everyone goes by themselves: slide the paddle to steer, and use the buttons for tricks."}`;let Dc=!1;const Uc=()=>`✨ Graphics: ${$n==="auto"?"Auto":os[$n].name}`;function yu(i){const t=["auto",3,2,1,0];$n=t[(t.indexOf($n)+1)%t.length],ie.set("gfx",$n),$n==="auto"&&(ie.set("tier1",Yl(Ga,1)),ie.set("tier2",Yl(Ga,2)),ie.set("scale1",1),ie.set("scale2",1)),i.currentTarget.textContent=Uc();const e=zr(Pt.length);Mn=$n==="auto"?new cu(e,ie.get("scale"+Pt.length,1)):null,no(e)}function ei(){wu(),Dc=!1,Pt[0].setChar(Pe[0]);const i=ie.get("stamps",[]).length,t=us(`<div class="logo"><span>BEAN</span><span>KART</span></div><p class="sub">One very fluffy dog, his family, and one real town: Grass Valley, California.</p><div class="gap"></div>
    <div class="row">${Object.entries(tc).map(([n,s])=>`<button class="pick" data-m="${n}"><em>${s.icon}</em><b>${s.name}</b><small>${s.text}</small></button>`).join("")}</div>
    <div class="row"><button class="go alt" data-p>📖 Passport ${i}/${Cn.length}</button><button class="go alt" data-mute>${Di()?"🔇 Sound off":"🔊 Sound on"}</button><button class="go alt" data-gfx>${Uc()}</button>${document.fullscreenEnabled?'<button class="go alt" data-full>⛶ Full screen</button>':""}<button class="go alt" data-home>🐴 Arcade</button></div>
    <p class="keys"><kbd>↑↓←→</kbd> / <kbd>WASD</kbd> drive · <kbd>Space</kbd> drift · <kbd>Shift</kbd> zoomies · <kbd>B</kbd> bark / use item · <kbd>R</kbd> reset · <kbd>P</kbd> pause</p>
    <p class="credit">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> · Elevation: Mapzen/AWS Terrain Tiles, USGS 3DEP</p>`,{dim:!1});t.classList.add("title"),t.querySelector("[data-gfx]").onclick=yu;const e=t.querySelector("[data-full]");e&&(e.onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}),t.querySelectorAll("[data-m]").forEach(n=>{n.onclick=()=>{Ee.mode=n.dataset.m,xr(0)}}),t.querySelector("[data-p]").onclick=Uv,t.querySelector("[data-home]").onclick=()=>{location.href="/arcade/"},t.querySelector("[data-mute]").onclick=n=>{eo(!Di()),n.currentTarget.textContent=Di()?"🔇 Sound off":"🔊 Sound on"}}function xr(i){const t=Mu(),e=Object.keys(pn).filter(s=>!i||s!==Pe[0]);e.includes(Pe[i])||(Pe[i]=e.find(s=>s==="tiger")||e[0]),Pt[0].setChar(Pe[i]),Dc=!0,Gs(Pt[0].m,3);const n=us(`<h1>${t?`Player ${i+1}: `:""}Pick your driver</h1><div class="gap"></div><p class="sub" data-text>${pn[Pe[i]].text}</p>
    ${Ee.mode==="sniff"&&!i?`<div class="row">${[[!1,"1 Player"],[!0,"2 Players"]].map(([s,r])=>`<button class="chip ${s===Ee.two?"sel":""}" data-n="${s?2:1}">${r}</button>`).join("")}</div>`:""}<div class="row cast">${e.map(s=>`<button class="pick who ${s===Pe[i]?"sel":""}" data-w="${s}"><em>${pn[s].icon}</em><b>${Pn[s].name}</b></button>`).join("")}</div>
    <div class="row"><button class="go alt" data-b>← Back</button><button class="go" data-go>Next</button></div>`,{dim:!1,back:ei});n.classList.add("title"),n.querySelectorAll("[data-w]").forEach(s=>{s.onclick=()=>{Pe[i]=s.dataset.w,ie.set("who"+(i+1),Pe[i]),Pt[0].setChar(Pe[i]),n.querySelectorAll("[data-w]").forEach(r=>r.classList.toggle("sel",r===s)),n.querySelector("[data-text]").textContent=pn[Pe[i]].text,Cr(),Pr(Pe[i]),St.bark=1,Gs(Pt[0].m,4),Fc(Pe[i],N.x,N.y+1.6,N.z,16)}}),n.querySelectorAll("[data-n]").forEach(s=>{s.onclick=()=>{Ee.two=s.dataset.n==="2",ie.set("two",Ee.two),xr(0),io(kt("menu").querySelector("[data-n].sel"),!0)}}),n.querySelector("[data-b]").onclick=()=>i?xr(0):ei(),n.querySelector("[data-go]").onclick=()=>t&&!i?xr(1):bu()}function bu(){Pt[0].setChar(Pe[0]);const i=Mu(),t=Ee.mode==="race"||Ee.mode==="duo",e=ie.get("best",{}),n=us(`<h1>${tc[Ee.mode].icon} ${tc[Ee.mode].name}</h1>
    ${i?`<p class="sub">${Dv()}</p>`:""}${t?`<div class="row">${su.map(r=>`<button class="pick ${r.id===Ee.course?"sel":""}" data-c="${r.id}"><em>${r.icon}</em><b>${r.name}</b><small>${r.blurb}<br>${r.laps>1?r.laps+" laps":"1 big lap"}${!i&&e[r.id]?` · Best ${Kl(e[r.id])}`:""}</small></button>`).join("")}</div><div class="row">${Object.entries(ec).map(([r,a])=>`<button class="chip ${r===Ee.diff?"sel":""}" data-d="${r}">${a[0]}</button>`).join("")}</div>`:`<p class="sub">${Ee.mode==="pasty"?`Follow the paw prints to each customer. Every delivery buys more time. Best: $${ie.get("pasty",0)}`:`No clock, no rivals. ${i?"":"Hold GO to drive. "}Bark at squirrels, hit the ramps and fill your passport.`}</p>`}
    <div class="row">${Object.entries(Ja).map(([r,a])=>`<button class="chip ${r===Vs?"sel":""}" data-t="${r}">${a.icon} ${a.name}</button>`).join("")}</div>
    <div class="row"><button class="go alt" data-b>← Back</button><button class="go" data-go>GO!</button></div>`,{back:ei}),s=(r,a)=>{n.querySelectorAll(r).forEach(o=>o.classList.toggle("sel",o===a))};n.querySelectorAll("[data-c]").forEach(r=>{r.onclick=()=>{Ee.course=r.dataset.c,ie.set("start",Ee.course),s("[data-c]",r)}}),n.querySelectorAll("[data-d]").forEach(r=>{r.onclick=()=>{Ee.diff=r.dataset.d,ie.set("diff",Ee.diff),s("[data-d]",r)}}),n.querySelectorAll("[data-t]").forEach(r=>{r.onclick=()=>{Ql(r.dataset.t),s("[data-t]",r)}}),n.querySelector("[data-b]").onclick=()=>xr(i?1:0),n.querySelector("[data-go]").onclick=()=>cr(()=>Br(Ee.mode)),io(n.querySelector("[data-go]"),!0)}function Uv(){const i=ie.get("stamps",[]),t=us(`<h1>📖 Grass Valley Passport</h1><p class="sub">${i.length} of ${Cn.length} landmarks · ${ie.get("bones",[]).length} of 50 golden bones · ${ie.get("boops",0)} squirrels booped</p><div class="stamps">${Cn.map(e=>`<div class="stamp ${i.includes(e.id)?"":"no"}"><em>${i.includes(e.id)?e.icon:"❔"}</em>${e.name}</div>`).join("")}</div><button class="go" data-b>Back</button>`,{back:ei});t.querySelector("[data-b]").onclick=ei}function Yo(){if(!yt||fs)return;jn=!0;const i=us(`<h1>Paws.</h1><div class="row"><button class="go" data-r>Resume</button><button class="go alt" data-s>Restart</button><button class="go alt" data-gfx>${Uc()}</button><button class="go alt" data-m>${Di()?"🔇 Sound off":"🔊 Sound on"}</button><button class="go alt" data-q>Quit</button></div><p class="keys"><kbd>Space</kbd> drift · <kbd>Shift</kbd> zoomies · <kbd>B</kbd> bark / use item · <kbd>R</kbd> back to the road<br>Gamepad: <kbd>A</kbd>/<kbd>RT</kbd> go · <kbd>B</kbd>/<kbd>LT</kbd> brake · <kbd>RB</kbd> drift · <kbd>X</kbd> zoomies · <kbd>Y</kbd> bark</p>`);i.querySelector("[data-gfx]").onclick=yu,i.querySelector("[data-r]").onclick=Su,i.querySelector("[data-s]").onclick=()=>Br(Ee.mode),i.querySelector("[data-q]").onclick=ei,i.querySelector("[data-m]").onclick=t=>{eo(!Di()),t.currentTarget.textContent=Di()?"🔇 Sound off":"🔊 Sound on"}}function Su(){jn=!1,_u(),Ir=performance.now()}let Xa=0;const mi=(i,t)=>{const e=kt(i);e.textContent!==t&&(e.textContent=t)};function Ye(i,t=2){kt("toast").textContent=i,kt("toast").classList.add("on"),St.toastT=t}function ns(i){const t=kt("big");t.textContent=i,t.classList.remove("bang"),t.offsetWidth,t.classList.add("bang")}function Eu(i){const t=ce.view,e=Pt.length>1,n=kt("card").style;kt("card").classList.toggle("small",e),n.left=e?t.x+t.w/2+"px":"",n.top=e?t.y+t.h*.27+"px":"",n.maxWidth=e?t.w*.8+"px":"",kt("card").hidden=!1,kt("card").innerHTML=`<em>${i.icon}</em><div><h3>${i.name}</h3><p>${i.fact}</p><q>${i.bean}</q></div>`,kt("card").style.animation="none",kt("card").offsetWidth,kt("card").style.animation="",Xa=9}function wu(){yt=null,Cc(!1),jn=!1,Ze.clear(),Object.values(Ci).forEach(i=>{var t;i.root.visible=!1,(t=i.ribbon)==null||t.update(0,0,0,!1)}),wt.ramps=[],kt("tr").hidden=!0,kt("card").hidden=!0,Ic(1),Ls.forEach(i=>{i.el.hud.hidden=!0}),Fr.length=0,Or.length=0,N.reset(...yn),N.meter=50,St.t0=ge}const Fr=[],Or=[],Tu={ball:"🎾",mud:"💩",steak:"🥩",howl:"📣"};class Fn{constructor(t){this.id=t,this.time=0,this.treats=[],this.boxes=[],this.pads=[],this.muds=[],this.balls=[],this.combo=0,this.item=null,this.go=!0}straights(t,e=9){const n=[];for(let s=6;s<t.length-6;s+=3){const r=t[s-4],a=t[s],o=t[(s+e)%t.length],l=Math.atan2(a.x-r.x,a.z-r.z),c=Math.atan2(o.x-a.x,o.z-a.z);Math.abs(ls(c-l))<.09&&n.push(s)}return n}addTreats(t){const e=to(!1,.5,7),n=e.children[0];this.tm=new Li(n.geometry,n.material,t.length),this.tm.frustumCulled=!1,Ze.add(this.tm),this.treats=t.map(s=>({...s,t:0}))}addRamp(t,e,n,s=4,r=7,a=1.9){const o=wt.surface(t,e).h-.1,l={x:t,z:e,a:n,w:s,len:r,h:a,y:o};wt.ramps.push(l);const c=new Ce,h=s/2,f=[[-h,0,0],[h,0,0],[h,a,r],[-h,a,r],[-h,-1,r],[h,-1,r],[-h,-1,0],[h,-1,0]],u=[[0,2,1],[0,3,2],[3,4,5],[3,5,2],[0,6,4],[0,4,3],[1,5,7],[1,2,5]];c.setAttribute("position",new ue(u.flat().flatMap(p=>f[p]),3)),c.setAttribute("uv",new ue(u.flat().flatMap(p=>[f[p][0]/s+.5,f[p][2]/r]),2)),c.computeVertexNormals();const d=new he(c,Fn.rampMat||(Fn.rampMat=new ln({side:en,map:gi(ti(128,256,p=>{p.fillStyle="#d99a4e",p.fillRect(0,0,128,256),p.fillStyle="rgba(0,0,0,.18)";for(let _=0;_<256;_+=22)p.fillRect(0,_,128,3);p.fillStyle="#ff5fa2";for(const _ of[20,100,180])p.beginPath(),p.moveTo(64,_),p.lineTo(112,_+46),p.lineTo(112,_+70),p.lineTo(64,_+26),p.lineTo(16,_+70),p.lineTo(16,_+46),p.fill()}),!1)})));return d.position.set(t,o,e),d.rotation.y=n,d.castShadow=d.receiveShadow=!0,Ze.add(d),l}addPad(t,e,n){const s=wt.surface(t,e).h,r=new he(new Qn(3.4,5).rotateX(-Math.PI/2),Fn.padMat||(Fn.padMat=new sn({transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-6,map:gi(ti(128,192,l=>{l.fillStyle="#ff2f86",l.fillRect(0,0,128,192),l.fillStyle="#ffe14d";for(const c of[10,70,130])l.beginPath(),l.moveTo(14,c),l.lineTo(64,c+32),l.lineTo(114,c),l.lineTo(114,c+20),l.lineTo(64,c+54),l.lineTo(14,c+20),l.fill()}),!0)}))),a=wt.surface(t+Math.sin(n)*2,e+Math.cos(n)*2).h,o=wt.surface(t-Math.sin(n)*2,e-Math.cos(n)*2).h;r.position.set(t,s+.1,e),r.rotation.set(-Math.atan2(a-o,4),n,0,"YXZ"),Ze.add(r),this.pads.push({x:t,z:e,y:s,t:0})}nudge(){const[t,e]=Pt.map(f=>f.kart),n=t.x-e.x,s=t.z-e.z,r=Math.hypot(n,s);if(r>=2||Math.abs(t.y-e.y)>1.6)return;const a=r?n/r:1,o=r?s/r:0,l=(2-r)/2,c=t.shield>0||t.zooming,h=e.shield>0||e.zooming;t.x+=a*l,t.z+=o*l,e.x-=a*l,e.z-=o*l,c!==h?(c?e:t).hit(.9)&&(le.spin(),Ni(e.x,e.y+1,e.z,14)):(t.vx+=a*3,t.vz+=o*3,e.vx-=a*3,e.vz-=o*3,this.bumpT>ge||(le.bump(.4),this.bumpT=ge+.3))}common(t){const e=new Be;if(this.tm){let n=0;const s=Math.min(420,me.fog.far);this.treats.forEach((r,a)=>{if(r.t>0&&(r.t-=t),!(r.t>0||!Pt.some(o=>Math.abs(r.x-o.x)+Math.abs(r.z-o.z)<s))){{const o=Pt.find(l=>Math.hypot(r.x-l.x,r.z-l.z)<1.9&&Math.abs(r.y-l.y)<2.2);o&&(we(o),r.t=12,this.combo++,this.comboT=1.6,N.meter=Math.min(100,N.meter+5),le.treat(this.combo),Ni(r.x,r.y+.8,r.z,6))}e.position.set(r.x,r.y+.75+Math.sin(ge*3+a)*.1,r.z),e.rotation.set(.35,ge*2.4+a*.3,.5),e.updateMatrix(),this.tm.setMatrixAt(n++,e.matrix)}}),this.tm.count=n,this.tm.instanceMatrix.needsUpdate=!0}Ue(n=>{if((this.comboT=(this.comboT||0)-t)<0&&(this.combo=0),St.padT=(St.padT||0)-t,St.padT<=0)for(const s of this.pads)Math.hypot(s.x-N.x,s.z-N.z)<2.6&&Math.abs(s.y-N.y)<1.5&&(St.padT=1,N.boost=Math.max(N.boost,1.3),le.turbo(),St.shake=.25)}),Fn.padMat&&(Fn.padMat.map.offset.y=ge*1.6%1)}}class ui extends Fn{constructor(t){super("race"),this.c=su.find(y=>y.id===t);let e=wt.loop(this.c.pts);const n=e.length;let s=0,r=1e9;for(let y=-14;y<40;y++){let b=0;for(let M=-9;M<6;M++){const I=B=>e[((y+M+B)%n+n)%n],L=Math.atan2(I(1).x-I(0).x,I(1).z-I(0).z),F=Math.atan2(I(2).x-I(1).x,I(2).z-I(1).z);b+=Math.abs(ls(F-L))}b<r&&(r=b,s=(y+n)%n)}if(this.c.start){const y=e.map(b=>Math.hypot(b.x-this.c.start[0],b.z-this.c.start[1]));s=y.indexOf(Math.min(...y))}e=[...e.slice(s),...e.slice(0,s)],this.P=e,this.n=n,this.V=av(e);const a=ec[Ee.diff][1],o=[[-8.4,1.7],[-6.9,-1.7],[-5.4,1.7],[-3.9,-1.7],[-2.4,1.7]],l=Pt.length>1,c=Object.keys(Pn).filter(y=>!Pt.some(b=>b.id===y)).map(y=>[Math.random(),y]).sort((y,b)=>y[0]-b[0]),h=c.slice(0,l?4:5).map(y=>y[1]);l&&o.shift(),this.rivals=h.map((y,b)=>{const M=new ov(wt,e,this.V,y,o[b][1],a*(Pn[y].speed||1)*(1+(b-2)*.008));M.lap=-1,M.s=n+o[b][0],M.step(0,0,!1);const I=M.at(M.s,M.lane);M.a=I.h,M.y=wt.surface(I.x,I.z,I.y+1.6).h;const L=Ci[y]||(Ci[y]=fi(y));return L.root.parent||me.add(L.root),L.root.visible=!0,M.m=L,M}),Ue(y=>{const b=this.rivals[0].at(n-10,y.i?1.7:-1.7);N.reset(b.x,b.z,b.h,b.y+1.6),this.idx=n-10,this.lap=-1,this.frac=0,this.lost=0,this.over=!1,this.item=null,this.combo=0,this.time=0,this.place=6,y.prog=this.prog}),this.go=!1,this.count=4.6,this.clock=0;const f=(y,b)=>{const M=this.rivals[0].at(y,b);return{x:M.x,z:M.z,y:wt.surface(M.x,M.z,M.y+1.6).h,a:M.h}},u=Gn(t.length*77+n),d=[];for(let y=12;y<n-8;y+=21){const b=(u()-.5)*5,M=(u()-.5)*5;for(let I=0;I<5;I++)d.push(f(y+I*1.2,je(b,M,I/4)))}this.addTreats(d);for(let y=30;y<n-14;y+=Math.max(48,Math.round(n/9)))for(const b of[-2.6,0,2.6]){const M=f(y,b),I=Zi();I.position.set(M.x,M.y+1,M.z),Ze.add(I),this.boxes.push({...M,m:I,t:0})}const p=this.straights(e).filter(y=>y>16&&y<n-24);let _=-99,g=0;for(const y of p){if(y-_<34)continue;_=y;const b=f(y,(g%4<2?1:-1)*2);g++%2?this.addPad(b.x,b.z,b.a):Math.abs(e[y].y-e[(y+6)%n].y)<1.6&&this.addRamp(b.x,b.z,b.a,3.6,6,1.5)}this.gate(),this.finish=[];const m=[];for(let y=-11;y<9;y+=.55)for(const b of[-1,1]){const M=this.rivals[0].at(y,b*(7.4+u()*2.6));u()<.8&&!wt.inBuilding(M.x,M.z,.8)&&m.push({x:M.x,z:M.z,y:wt.surface(M.x,M.z,M.y+1.6).h,a:M.h-b*Math.PI/2})}this.fans=pv(ke.shadow?m:m.filter((y,b)=>b%2)),Ze.add(this.fans)}celebrate(t){var u,d;const e=this.rivals[0].at(5,0),{G:n,spots:s}=gv(Ke.plain),r=e.h+Math.PI,a=wt.surface(e.x,e.z,e.y+1.6).h,o=Math.cos(r),l=Math.sin(r),c=p=>{var _;return((_=Pt.find(g=>g.id===p))==null?void 0:_.m)||Ci[p]};n.position.set(e.x,a,e.z),n.rotation.y=r,Ze.add(n);for(const p of this.rivals)p.m.root.visible=!1,(u=p.m.ribbon)==null||u.update(0,0,0,!1);for(const p of Pt)p.m.root.visible=!1,p.shield.visible=!1,p.trail.hide(),(d=p.m.ribbon)==null||d.update(0,0,0,!1);this.banner.visible=!1,this.tm&&(this.tm.visible=!1);for(const p of[...this.boxes,...this.muds,...this.balls])p.m.visible=!1;const h=(p,_,g,m,y)=>{const b=e.x+_*o+m*l,M=e.z-_*l+m*o;return{m:c(p),id:p,place:y,x:b,y:g===null?wt.surface(b,M,a+1).h:a+g,z:M,a:r-_*.06}},f=t.slice(0,3).map((p,_)=>h(p.id,s[_].x,s[_].y,0,_));t.slice(3).filter(p=>p.me).forEach((p,_)=>f.push(h(p.id,_?6:-6,null,1.5,3)));for(const p of f){p.m.root.visible=!0,p.m.far=!1;for(const _ of p.m.extras)_.visible=!0}this.podium={cast:f,x:e.x,y:a,z:e.z,a:r,next:0},Pt.forEach(p=>{p.el.root.hidden=!0}),kt("tr").hidden=!0}gate(){const t=this.rivals[0].at(0,0),e=new Me,n=new qt;for(const a of[-1,1])n.cyl(a*6.6,-1,0,.28,.28,8,"#e23b3b",10),n.ball(a*6.6,7.2,0,.55,"#ffc93c");for(let a=0;a<22;a++)for(let o=0;o<2;o++)n.box(-6.3+a*.6,.01,o*.6-.3,.6,.02,.6,(a+o)%2?"#111":"#fff");e.add(n.mesh(Ke.plain,Ke.glow));const s=Dr("🐾 "+this.c.name.toUpperCase()+" 🐾",13,1.7,{bg:"#e23b3b",fg:"#fff4dc",font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900});s.position.set(0,6,.05);const r=s.clone();r.rotation.y=Math.PI,r.position.z=-.05,e.add(s,r),e.position.set(t.x,wt.surface(t.x,t.z,t.y+1.6).h,t.z),e.rotation.y=t.h,Ze.add(this.banner=e)}get field(){return[...this.rivals,...Pt.filter(t=>t!==ce)]}get done(){return Pt.every(t=>t.r.over)}get prog(){return this.lap*this.n+this.idx+this.frac}update(t){if(this.go)this.clock+=t;else{const r=Math.ceil(this.count);this.count-=t;const a=Math.ceil(this.count),o=this.count<=0;if(o)this.go=!0,le.count(!0),Pr(Pt[0].id,!0);else if(a!==r&&a<4){le.count(!1);for(const l of[...Pt.map(c=>c.m),...this.rivals.map(c=>c.m)])Gs(l,1.5+Math.random())}Ue(()=>{o?(ns("ZOOM!"),St.bark=1,Wa.gas&&this.rev>.1&&this.rev<1.1&&(N.boost=1,Ye("Perfect start!"))):a!==r&&a<4&&ns(a),this.rev=Wa.gas?(this.rev||0)+t:0})}if(this.common(t),Ue(r=>{this.go&&!this.over&&(this.time+=t),this.track(t),r.prog=this.prog}),Pt.length>1){const r=Math.max(...Pt.map(a=>a.prog));Ue(a=>{N.help=1+kn(((r-a.prog)*4-20)/700,0,.14)}),this.nudge(),this.clock>this.deadline&&!this.done&&Ue(()=>{this.over||this.end(!0)})}const e=Pt.filter(r=>!r.r.over),n=e.length?e:Pt,s=n.reduce((r,a)=>r+a.prog,0)/n.length;for(const r of this.rivals){if(r.step(t,s,this.go),r.lap>=this.c.laps&&!r.done&&(r.done=this.clock,this.done||this.finish.push({n:r.m.name,t:r.done,id:r.id})),Ue(()=>{const a=N.x-r.x,o=N.z-r.z,l=Math.hypot(a,o);if(l<2&&Math.abs(N.y-r.y)<1.6){const c=a/(l||1),h=o/(l||1);N.x=r.x+c*2,N.z=r.z+h*2,N.shield>0||N.zooming?r.hit(1)&&(le.spin(),Ni(r.x,r.y+1,r.z,14)):(N.vx+=c*4,N.vz+=h*4,r.want=r.lane-Math.sign(c*Math.cos(r.a)-h*Math.sin(r.a)||1)*2,r.v*=.94,St.bumpT>ge||(le.bump(.4),St.bumpT=ge+.3))}}),r.item>0&&(r.item-=t)<=0&&this.go){const a=[...n].sort((l,c)=>Math.abs(l.prog-r.prog)-Math.abs(c.prog-r.prog))[0],o=a.prog-r.prog;o>0&&o<30&&Math.random()<.55*ec[Ee.diff][1]?this.throwBall(r,a):o<0&&o>-14&&Math.random()<.5?this.drop(r):r.boost=1.4}r.boost>0&&Math.random()<.5&&nn.add(r.x-Math.sin(r.a)*1.2,r.y+.7,r.z-Math.cos(r.a)*1.2,0,.5,0,.5,.3,1,.6,.2)}for(const r of this.boxes){if(r.t-=t,r.m.visible=r.t<=0&&Pt.some(o=>Math.abs(r.x-o.x)+Math.abs(r.z-o.z)<170),r.t>0)continue;r.m.rotation.y=ge*1.6,r.m.position.y=r.y+1.05+Math.sin(ge*2.4+r.x)*.12;const a=Pt.find(o=>Math.hypot(r.x-o.x,r.z-o.z)<1.9&&Math.abs(r.y-o.y)<2);if(a)we(a),r.t=6,this.item||this.roll(),le.item(),Ni(r.x,r.y+1,r.z,14);else for(const o of this.rivals)!(o.item>0)&&Math.hypot(r.x-o.x,r.z-o.z)<1.7&&(r.t=6,o.item=1.5+Math.random()*4)}for(const r of this.muds){if((r.t-=t)<0){r.m.visible=!1,r.dead=!0;continue}if(r.arm>0){r.arm-=t;continue}const a=(o,l)=>{Math.hypot(o.x-r.x,o.z-r.z)<1.8&&Math.abs(o.y-r.y)<1&&(r.t=0,l()&&le.spin())};Ue(()=>a(N,()=>{const o=N.hit();return o&&Ye("Ewww!"),o})),this.rivals.forEach(o=>a(o,()=>o.hit()))}this.muds=this.muds.filter(r=>!r.dead),this.fly(t),Ue(()=>this.board())}track(t){const e=this.P,n=this.n;for(let h=0;h<12;h++){const f=e[(this.idx+1)%n],u=e[this.idx];if(Math.hypot(N.x-f.x,N.z-f.z)<Math.hypot(N.x-u.x,N.z-u.z))this.idx++,this.idx>=n&&(this.idx=0,this.lapDone());else break}let s=-1,r=14;for(let h=3;h<40;h++){const f=e[(this.idx+h)%n],u=Math.hypot(N.x-f.x,N.z-f.z);u<r&&(r=u,s=h)}if(s>0){const h=this.idx+s;h>=n&&this.lapDone(),this.idx=h%n}for(let h=0;h<3;h++){const f=(this.idx-1+n)%n;if(Math.hypot(N.x-e[f].x,N.z-e[f].z)<Math.hypot(N.x-e[this.idx].x,N.z-e[this.idx].z))this.idx===0&&this.lap--,this.idx=f;else break}const a=e[this.idx],o=e[(this.idx+1)%n],l=Math.atan2(o.x-a.x,o.z-a.z);this.frac=kn(((N.x-a.x)*Math.sin(l)+(N.z-a.z)*Math.cos(l))/4,-.5,.99);const c=Math.hypot(N.x-a.x,N.z-a.z);this.lost=!this.over&&(c>26||Math.abs(ls(N.a-l))>2.2&&N.speed>4)?this.lost+t:0,kt("wrong").classList.toggle("on",this.lost>1.2),this.lost>7&&c>50&&zc()}fly(t){const e=this.n;for(const n of this.balls){n.life-=t,n.s+=62*t/4;const s=n.to;if((s?s.prog-n.s:99)<5&&s){const a=s.x-n.x,o=s.z-n.z,l=Math.hypot(a,o)||1;n.x+=a/l*58*t,n.z+=o/l*58*t,n.y=je(n.y,s.y+.8,.2),l<2.2&&(n.life=0,Ni(s.x,s.y+1,s.z,18),s instanceof gr?(we(s),N.hit()&&(le.spin(),Ye("Bonked by a tennis ball!"),St.shake=.5,n.by&&(we(n.by),Ye(`Got ${s.name}!`)))):s.hit()&&(le.boop(),n.by&&(we(n.by),Ye(`Got ${s.m.name}!`))))}else{const a=this.rivals[0].at((n.s%e+e)%e,0);n.x=je(n.x,a.x,.3),n.z=je(n.z,a.z,.3),n.y=wt.surface(a.x,a.z,a.y+1.6).h+.8+Math.abs(Math.sin(ge*14))*.5}n.m.position.set(n.x,n.y,n.z),n.m.rotation.x=ge*20,n.life<=0&&Ze.remove(n.m)}this.balls=this.balls.filter(n=>n.life>0),we(Pt[0])}board(){const t=this.n,e=this.over?this.place:1+this.rivals.filter(r=>r.done||r.prog>this.prog).length+Pt.filter(r=>r!==ce&&(r.r.over||r.prog>this.prog)).length;e<this.place&&this.go&&this.time>3&&!this.over&&le.item(),this.place=e;const n=["st","nd","rd","th","th","th"][e-1];if(this.shown!==e){this.shown=e;const r=e<this.shownBefore;this.shownBefore=e,kt("place").innerHTML=`${e}<sup>${n}</sup>`,this.go&&r&&(kt("place").classList.remove("up"),kt("place").offsetWidth,kt("place").classList.add("up"),Fc(ce.id,N.x,N.y+2,N.z,5,3))}mi("lap",this.c.laps>1?`Lap ${kn(this.lap+1,1,this.c.laps)}/${this.c.laps}`:`${Math.max(0,(1-kn(this.prog/t,0,1))*t*4/1609).toFixed(1)} mi to go`);const s=this.deadline-this.clock;mi("timer",s>0&&!this.over?`⏱ ${Math.ceil(s)}`:Kl(this.time))}lapDone(){this.lap++,this.lap>0&&this.lap<this.c.laps&&(ns(this.lap===this.c.laps-1?"FINAL LAP!":`LAP ${this.lap+1}`),this.lap===this.c.laps-1&&Cc(!0),le.gold()),this.lap>=this.c.laps&&!this.over&&this.end()}roll(){const t=this.place,e=t<=1?["mud","mud","steak","ball"]:t>=5?["steak","howl","steak","ball"]:["ball","ball","mud","howl","steak"];this.item=e[Math.random()*e.length|0],kt("item").textContent=Tu[this.item],kt("item").classList.remove("on"),kt("item").offsetWidth,kt("item").classList.add("on")}use(){const t=this.item;if(!t||!this.go)return!1;if(this.item=null,kt("item").textContent="",t==="steak"&&(N.shield=6,N.boost=2,le.turbo(),Ye("STEAK POWER!")),t==="mud"&&this.drop({x:N.x,z:N.z,a:N.a,y:N.y}),t==="ball"){const e=this.field.filter(n=>{var s;return!(n.done||(s=n.r)!=null&&s.over)&&n.prog>this.prog}).sort((n,s)=>n.prog-s.prog)[0];this.throwBall({x:N.x,y:N.y,z:N.z,prog:this.prog},e,ce)}if(t==="howl"){let e=0;for(const s of this.rivals)Math.hypot(s.x-N.x,s.z-N.z)<75&&s.hit(1.6)&&e++;const n=ce;for(const s of Pt)s!==n&&!s.r.over&&Math.hypot(s.x-n.x,s.z-n.z)<75&&s.kart.hit(1.2)&&(e++,we(s),Ye(`Spooked by ${n.name}!`));we(n),Iu(75),Pr(ce.id,!0),Ye(`MEGA ${pn[ce.id].act}!${e?` ${e} spooked`:""}`),St.shake=.6}return!0}throwBall(t,e,n){const s=new he(ui.bg||(ui.bg=new Ie(.34,14,10)),ui.bm||(ui.bm=new ln({color:13955130,emissive:5596672})));if(Ze.add(s),this.balls.push({m:s,x:t.x,y:t.y+.8,z:t.z,s:t.prog+1,to:e,by:n,life:5}),e instanceof gr){const r=ce;we(e),Ye("Incoming ball!",1.2),we(r)}le.hop()}drop(t){const e=t.x-Math.sin(t.a)*2.6,n=t.z-Math.cos(t.a)*2.6,s=new qt;for(const[o,l]of[[.12,.75],[.4,.52],[.66,.3]])s.ball(0,o,0,l,"#6b4226",!1,.42);const r=s.mesh(Ke.plain),a=wt.surface(e,n,t.y+1).h;r.position.set(e,a,n),Ze.add(r),this.muds.push({x:e,y:a,z:n,m:r,t:40,arm:.5}),le.boop()}end(t=!1){this.over=!0;const e=Pt.length<2,n=ie.get("best",{}),s=e&&(!n[this.c.id]||this.time<n[this.c.id]);this.place=1+this.rivals.filter(o=>o.done||t&&o.prog>this.prog).length+Pt.filter(o=>o!==ce&&o.r.over).length,s&&(n[this.c.id]=this.time,ie.set("best",n)),t||this.finish.push({n:ce.name,t:this.clock,id:ce.id,me:1}),ns(t?"TIME!":this.place===1?pn[ce.id].cheer:"FINISH!"),this.place<=3?le.win():le.gold(),kt("wrong").classList.remove("on"),kt("card").hidden=!0;for(let o=0;o<90;o++)Pu();const r=this,a=this.place;if(!this.done){this.deadline=this.clock+60,Ye(`Waiting for ${Pt.find(l=>!l.r.over).name}…`,60);const o=ce;we(Pt.find(l=>!l.r.over)),Ye("60 seconds to finish!",3),we(o);return}setTimeout(()=>yt===r&&cr(()=>{if(yt!==r)return;const o=Math.max(...Pt.map(p=>p.prog)),l=Math.max(r.clock,...r.finish.map(p=>p.t)),c=[...r.rivals.map(p=>({n:p.m.name,id:p.id,prog:p.prog})),...Pt.map(p=>({n:p.name,id:p.id,prog:p.prog,me:1}))].filter(p=>!r.finish.some(_=>_.id===p.id)).sort((p,_)=>_.prog-p.prog).map((p,_)=>({...p,t:l+2+_*2.4+Math.max(0,o-p.prog)*4/26})),h=[...r.finish,...c].sort((p,_)=>p.t-_.t),f=e?null:h.find(p=>p.me),u=e?`${["🥇","🥈","🥉","🦴","🦴","🦴"][a-1]} ${a===1?pn[Pt[0].id].best:a<=3?"On the podium!":pn[Pt[0].id].still}`:`${pn[f.id].icon} ${f.n} ${f===h[0]?"wins the race":"beats "+h.find(p=>p.me&&p!==f).n}!`;r.celebrate(h);const d=us(`<h1>${u}</h1><div class="gap"></div><div class="table">${h.map((p,_)=>`<div class="${p.me?"me":""}"><span>${_+1}. ${p.n}</span><span>${Kl(p.t)}</span></div>`).join("")}</div>${s?'<p class="sub">⭐ New best time!</p>':""}<div class="row"><button class="go" data-a>Race again</button><button class="go alt" data-n>Pick a course</button><button class="go alt" data-q>Title</button></div>`,{dim:!1});d.classList.add("results"),d.querySelector("[data-a]").onclick=()=>cr(()=>Br(Ee.mode)),d.querySelector("[data-n]").onclick=()=>cr(()=>{ei(),bu()}),d.querySelector("[data-q]").onclick=()=>cr(ei)}),2600)}respawn(){const t=this.idx,e=this.P[t],n=this.P[(t+1)%this.n];N.reset(e.x,e.z,Math.atan2(n.x-e.x,n.z-e.z),e.y+1.6)}mapDots(t){this.field.forEach(e=>t(e.x,e.z,Pn[e.id].dot||Pn[e.id].kart[0],e instanceof gr?8:5))}mapPath(){return this.P}}for(const i of["idx","lap","frac","lost","item","over","place","shown","rev","shownBefore","combo","comboT","time"])Object.defineProperty(ui.prototype,i,{get(){return ce.r[i]},set(t){ce.r[i]=t}});class Nc extends Fn{constructor(t){super(t);const e=Gn(99);let n=0;for(let o=0;o<4e3&&n<46;o++){const l=wt.ways[e()*wt.ways.length|0];if(l.h||!/residential|tertiary|unclassified/.test(l.c))continue;const c=e()*(l.n.length-1)|0,h=wt.nodes[l.n[c]],f=wt.nodes[l.n[c+1]];if(Math.hypot(f[0]-h[0],f[1]-h[1])<46)continue;const d=je(h[0],f[0],.4),p=je(h[1],f[1],.4),_=Math.atan2(f[0]-h[0],f[1]-h[1]),g=wt.terrain(f[0],f[1])>wt.terrain(h[0],h[1]);if(wt.ramps.some(M=>Math.hypot(M.x-d,M.z-p)<170))continue;const m=g?_+Math.PI:_,y=Math.cos(m)*-1.8,b=-Math.sin(m)*-1.8;Math.hypot(d-yn[0],p-yn[1])<90||wt.inBuilding(d+y,p+b,3)||(this.addRamp(d+y,p+b,m,4,7,2),n++)}const s=[];for(let o=0;o<3e3&&s.length<420;o++){const l=wt.ways[e()*wt.ways.length|0];if(l.h||l.c==="track")continue;const c=e()*(l.n.length-1)|0,h=wt.nodes[l.n[c]],f=wt.nodes[l.n[c+1]],u=Math.hypot(f[0]-h[0],f[1]-h[1]);if(!(u<24))for(let d=0;d<4;d++){const p=je(h[0],f[0],.2+d*4/u),_=je(h[1],f[1],.2+d*4/u);s.push({x:p,z:_,y:wt.surface(p,_).h})}}this.addTreats(s),this.beacon=new Me;const r=new he(new xe(6,6,26,32,1,!0).translate(0,13,0),new Dn({transparent:!0,side:en,depthWrite:!1,uniforms:{t:xi.time},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform float t; void main(){ float b=.5+.5*sin(u.y*26.-t*6.); gl_FragColor=vec4(mix(vec3(1.,.37,.63),vec3(1.,.82,.3),u.y),(1.-u.y)*(1.-u.y)*(.35+.35*b)); }"}));this.beacon.add(r);const a=to(!0,2.6);a.position.y=9,this.beacon.add(a),this.bn=a,this.beacon.visible=!1,Ze.add(this.beacon)}showBeacon(){const t=this.target,e=this.beacon;e.visible=!!t,t&&(e.position.set(t.sx,t.sy,t.sz),this.bn.rotation.y=ge*2,e.updateMatrixWorld(!0))}aim(t){this.target=t,this.route=null,this.reroute()}startNode(){const t=N.road&&wt.ways[N.way];return t&&wt.main[t.n[0]]?t.n.reduce((e,n)=>{const s=r=>Math.hypot(wt.nodes[r][0]-N.x,wt.nodes[r][1]-N.z);return s(n)<s(e)?n:e}):wt.nearestNode(N.x,N.z,N.y)}reroute(){const t=this.target,e=this.startNode(),n=wt.nearestNode(t.sx,t.sz),s=wt.route(e,n);this.rt=0,this.ri=0,this.route=s&&s.length>1?wt.path(s,{smooth:2}):null}guide(t){if(!this.target){mr.hide();return}this.rt=(this.rt||0)+t;const e=this.route;if(!e){mr.hide(),this.rt>2&&this.reroute();return}let n=1e9,s=this.ri;for(let r=Math.max(0,this.ri-6);r<Math.min(e.length,this.ri+40);r++){const a=Math.hypot(e[r].x-N.x,e[r].z-N.z);a<n&&(n=a,s=r)}this.ri=s,n>24&&this.rt>1.2&&this.reroute(),this.route&&mr.show(this.route,this.ri,!1,ge,wt)}dist(){return this.target?Math.hypot(this.target.sx-N.x,this.target.sz-N.z):0}respawn(){var r;const t=wt.nearestNode(N.x,N.z),e=wt.nodes[t];this.target&&(N.x=e[0],N.z=e[1],N.y=wt.surface(e[0],e[1]).h,N.road=!1,this.reroute());const n=(r=this.route)==null?void 0:r[3],s=wt.nodes[wt.adj[t][0].to];N.reset(e[0],e[1],n?Math.atan2(n.x-e[0],n.z-e[1]):Math.atan2(s[0]-e[0],s[1]-e[1]))}mapPath(){return this.route}}for(const i of["target","route","rt","ri","near","combo","comboT"])Object.defineProperty(Nc.prototype,i,{get(){return ce.r[i]},set(t){ce.r[i]=t}});class Au extends Nc{constructor(){super("pasty"),N.reset(...yn),this.money=0,this.n=0,this.left=40,this.next(),Ye("Hot pasties! Follow the paw prints.",3)}next(){const t=350+this.n*110,e=Cn.filter(r=>r!==this.target).map(r=>({l:r,d:Math.hypot(r.sx-N.x,r.sz-N.z)})).filter(r=>r.d>120).sort((r,a)=>Math.abs(r.d-t)-Math.abs(a.d-t)),n=e[Math.random()*Math.min(4,e.length)|0];this.aim(n.l);const s=this.route?this.route.length*4:n.d*1.4;this.par=s/17+9,this.left+=this.n?this.par*Math.max(.5,1-this.n*.035):Math.max(0,this.par-12),this.took=0,this.who=["Two pasties","One giant pasty","A dozen pasties","An emergency pasty","Beef-and-turnip"][Math.random()*5|0]}update(t){if(!this.over){if(this.time+=t,this.took+=t,this.left-=t,this.common(t),this.guide(t),this.dist()<8.5&&N.y<this.target.sy+9){const e=Math.max(0,1-this.took/this.par),n=Math.round(8+this.par*.5+e*22);this.money+=n,this.n++,le.gold(),Ni(N.x,N.y+2,N.z,30),N.meter=Math.min(100,N.meter+35),Eu(this.target),Xa=5,ns(`+$${n}`),this.next()}if(this.left<=10&&Math.ceil(this.left)!==Math.ceil(this.left+t)&&le.count(!1),mi("place","$"+this.money),mi("lap",`${this.n} delivered`),mi("timer","⏱ "+Math.max(0,this.left).toFixed(1)),kt("timer").classList.toggle("hurry",this.left<10),kt("goal").innerHTML=`${this.who} → <b>${this.target.icon} ${this.target.name}</b> · ${Math.round(this.dist()*1.094)} yd`,this.left<=0){this.over=!0;const e=ie.get("pasty",0),n=this.money>e;n&&ie.set("pasty",this.money),ns("TIME!"),le.bad();const s=this;setTimeout(()=>{if(yt!==s)return;const r=us(`<h1>🥟 Shift over!</h1><div class="table"><div><span>Pasties delivered</span><span>${s.n}</span></div><div class="me"><span>Tips</span><span>$${s.money}</span></div><div><span>Best</span><span>$${Math.max(e,s.money)}</span></div></div>${n?'<p class="sub">⭐ New record! ${CAST[who[0]].name} ate only three of them.</p>':""}<div class="row"><button class="go" data-a>Again!</button><button class="go alt" data-q>Title</button></div>`);r.querySelector("[data-a]").onclick=()=>Br("pasty"),r.querySelector("[data-q]").onclick=ei},1800)}}}}class Nv extends Nc{constructor(){super("sniff"),this.stamps=new Set(ie.get("stamps",[])),this.got=new Set(ie.get("bones",[])),this.boops=ie.get("boops",0),Ue(e=>{const n=Pt.length>1?e.i?-1.7:1.7:0;N.reset(yn[0]+Math.cos(yn[2])*n,yn[1]-Math.sin(yn[2])*n,yn[2])}),this.gold=[];const t=Gn(4949);for(let e=0;e<9e3&&this.gold.length<50;e++){const n=wt.ways[t()*wt.ways.length|0];if(n.h)continue;const s=wt.nodes[n.n[t()*n.n.length|0]];!wt.main[n.n[0]]||this.gold.some(r=>Math.hypot(r.x-s[0],r.z-s[1])<210)||this.gold.push({id:this.gold.length,x:s[0],z:s[1],y:wt.surface(s[0],s[1]).h})}wt.ramps.slice(0,12).forEach((e,n)=>{const s=this.gold[n*4+1];s&&(s.x=e.x+Math.sin(e.a)*15,s.z=e.z+Math.cos(e.a)*15,s.y=e.y+2.4)}),this.gold=this.gold.filter(e=>!this.got.has(e.id));for(const e of this.gold)e.m=to(!0,1.5),e.m.position.set(e.x,e.y+1.4,e.z),Ze.add(e.m);Ue(()=>{this.pickTarget(),Ye(au()?"Hold GO and sniff out every landmark!":"Sniff out every landmark!",3)})}pickTarget(){const t=Cn.filter(e=>!this.stamps.has(e.id)).sort((e,n)=>Math.hypot(e.sx-N.x,e.sz-N.z)-Math.hypot(n.sx-N.x,n.sz-N.z));t[0]?this.aim(t[0]):this.target=null}update(t){this.time+=t,this.common(t),Pt.length>1&&this.nudge(),Ue(()=>this.explore(t)),this.gold=this.gold.filter(e=>!e.dead);for(const e of this.gold)e.m.visible=Pt.some(n=>Math.hypot(e.x-n.x,e.z-n.z)<380),e.m.rotation.y=ge*1.8}explore(t){this.guide(t);for(const e of Cn)if(Math.hypot(e.sx-N.x,e.sz-N.z)<10){if(this.near!==e&&(this.near=e,Eu(e),!this.stamps.has(e.id))){if(this.stamps.add(e.id),ie.set("stamps",[...this.stamps]),le.gold(),Ni(N.x,N.y+2,N.z,30),ns(this.stamps.size===Cn.length?"PASSPORT FULL!":"STAMPED!"),this.stamps.size===Cn.length)for(let s=0;s<90;s++)Pu();const n=ce;Ue(s=>{this.target===e&&this.pickTarget(),s!==n&&Ye(`${n.name} found ${e.name}!`)}),we(n)}}else this.near===e&&Math.hypot(e.sx-N.x,e.sz-N.z)>40&&(this.near=null);for(const e of this.gold)!e.dead&&Math.hypot(e.x-N.x,e.z-N.z)<2.6&&Math.abs(e.y-N.y)<3&&(e.dead=!0,Ze.remove(e.m),this.got.add(e.id),ie.set("bones",[...this.got]),le.gold(),Ni(e.x,e.y+1.5,e.z,24),Ye(`Golden bone ${this.got.size}/50`),N.meter=100);mi("place",""),mi("lap",`🐾 ${this.stamps.size}/${Cn.length} landmarks`),mi("timer",`🦴 ${this.got.size}/50  🐿️ ${this.boops}`),kt("goal").innerHTML=this.target?`Nearest: <b>${this.target.icon} ${this.target.name}</b> · ${Math.round(this.dist()*1.094)} yd`:"You’ve sniffed <b>everything</b>!"}mapDots(t){for(const e of Cn)t(e.sx,e.sz,this.stamps.has(e.id)?"#7bc950":"#ff5fa2",6);for(const e of this.gold)t(e.x,e.z,"#ffc21a",3);for(const e of Pt)e!==ce&&t(e.x,e.z,Pn[e.id].dot||Pn[e.id].kart[0],9)}}Au.prototype.mapDots=function(i){i(this.target.sx,this.target.sz,"#ff5fa2",8)};function Br(i){wu(),Ic(i==="duo"||i==="sniff"&&Ee.two?2:1),yv(i!=="sniff"),document.body.classList.toggle("manual",i==="sniff"),Pt.forEach(t=>t.setChar(Pe[t.i])),we(Pt[0]),Cr(),_u(),kt("tr").hidden=!1,Ue(()=>{kt("hud").hidden=!1;for(const t of["place","lap","timer","goal","item","big","toast"])kt(t).textContent="";kt("timer").classList.remove("hurry"),kt("wrong").classList.remove("on"),N.meter=50}),yt=i==="race"||i==="duo"?new ui(Ee.course):i==="pasty"?new Au:new Nv,Ue(()=>{St.camA=N.a,St.camY=N.y,St.snap=!0,St.stuck=0,Ns.lift()}),yt.rivals||(Fv(),kv()),Ir=performance.now()}function zc(i){if(!yt||fs)return;const t=ce;Pt[i]&&we(Pt[i]),yt.over||(yt.respawn(),yt.lost=0,St.camA=N.a,St.snap=!0,Ns.lift()),we(t)}const zv=["#c0392b","#2e6fb0","#e8e4da","#4f6b4a","#d6a53a","#2f343b","#8c8f94","#6fa8a0"];function Fv(){for(let i=0;i<20;i++){const t=sv(zv[i%8],i%5===1?1:i%5===3?2:0);Ze.add(t),Fr.push({m:t,live:!1,hop:0,x:0,z:0,y:0})}}function Ov(i){const t=Pt[Math.random()*Pt.length|0];for(let e=0;e<30;e++){const n=wt.ways[Math.random()*wt.ways.length|0];if(!/residential|secondary$|tertiary$|motorway$/.test(n.c))continue;const s=Math.random()*(n.n.length-1)|0,r=wt.nodes[n.n[s]];if(!(Math.hypot(r[0]-t.x,r[1]-t.z)>430||Pt.some(o=>Math.hypot(r[0]-o.x,r[1]-o.z)<110))){Object.assign(i,{live:!0,from:n.n[s],to:n.n[s+1],way:wt.ways.indexOf(n),t:0,v:7+Math.random()*5,stop:0,x:r[0],z:r[1],a:null,y:n.h?n.h[s]:wt.terrain(r[0],r[1])});return}}}const Ru=(i,t)=>Pt.length<2||Math.hypot(Pt[0].x-i,Pt[0].z-t)<=Math.hypot(Pt[1].x-i,Pt[1].z-t)?Pt[0]:Pt[1];function Bv(i){for(const t of Fr){if(we(Ru(t.x,t.z)),(!t.live||Math.hypot(t.x-N.x,t.z-N.z)>480)&&(t.live=!1,Ov(t),t.m.visible=t.live,!t.live))continue;const e=wt.nodes[t.from],n=wt.nodes[t.to],s=Math.hypot(n[0]-e[0],n[1]-e[1])||1,r=wt.ways[t.way],a=(n[0]-e[0])/s,o=(n[1]-e[1])/s;t.stop-=i;const l=N.x-t.x,c=N.z-t.z,h=l*a+c*o,f=Math.hypot(l,c),u=h>0&&h<14&&Math.abs(l*o-c*a)<2.4;if(t.stop<=0&&!u&&(t.t+=t.v*(r.c==="motorway"?1.8:1)*i/s),t.t>=1){const b=wt.adj[t.to].filter(I=>I.to!==t.from&&/residential|secondary|tertiary|motorway|trunk|unclass/.test(wt.ways[I.way].c));if(!b.length){t.live=!1;continue}const M=b[Math.random()*b.length|0];t.from=t.to,t.to=M.to,t.way=M.way,t.t=0}const d=-Math.min(2.6,r.w*.24),p=je(e[0],n[0],t.t)+o*d,_=je(e[1],n[1],t.t)-a*d,g=t.a===null?1:Math.min(1,i*5);t.x+=(p-t.x)*g,t.z+=(_-t.z)*g;const m=Math.atan2(a,o);t.a=t.a===null?m:t.a+ls(m-t.a)*Math.min(1,i*4);let y;if(r.h){const b=r.n.indexOf(t.from),M=r.n.indexOf(t.to);y=je(r.h[b],r.h[M],kn(t.t,0,1))+.16}else y=wt.terrain(t.x,t.z)+.14;if(t.y+=(y-t.y)*Math.min(1,i*10),t.hop=Math.max(0,t.hop-i*1.6),t.m.position.set(t.x,t.y+Math.sin(t.hop*Math.PI)*2.2,t.z),t.m.rotation.set(Math.sin(t.hop*9)*.15,t.a,0),f<4.4&&Math.abs(t.y-N.y)<1.7&&t.hop<=0)for(const b of[-1.25,0,1.25]){const M=t.x+Math.sin(t.a)*b,I=t.z+Math.cos(t.a)*b,L=N.x-M,F=N.z-I,B=Math.hypot(L,F)||1,w=2;if(B<w){const E=L/B,x=F/B;N.x=M+E*w,N.z=I+x*w;const v=N.vx*E+N.vz*x;v<0&&(N.vx-=E*v*1.5,N.vz-=x*v*1.5,v<-4&&(le.bump(Math.min(1,-v/25)),le.honk(),St.shake=.35,t.stop=2))}}}}function kv(){for(let i=0;i<16;i++){const t=iv();Ze.add(t),Or.push({m:t,live:!1,x:0,z:0,a:0,hop:0,fear:0})}}function Hv(i){for(const t of Or){we(t.live?Ru(t.x,t.z):Pt[Math.random()*Pt.length|0]);const e=Math.hypot(t.x-N.x,t.z-N.z);if(!t.live||e>150){const s=N.a+(Math.random()-.5)*2.6,r=45+Math.random()*80;t.x=N.x+Math.sin(s)*r,t.z=N.z+Math.cos(s)*r,t.live=!wt.inBuilding(t.x,t.z,1),t.m.visible=t.live,t.fear=0;continue}e<13&&t.fear<=0&&(t.fear=1.6,t.a=Math.atan2(t.x-N.x,t.z-N.z)+(Math.random()-.5)*1.8),t.fear-=i;const n=t.fear>0?13:0;if(n){t.x+=Math.sin(t.a)*n*i,t.z+=Math.cos(t.a)*n*i;const s={x:t.x,z:t.z};wt.collide(s,.3,wt.terrain(t.x,t.z))&&(t.a+=2,t.x=s.x,t.z=s.z)}else Math.random()<i*.4&&(t.a+=(Math.random()-.5)*2);t.m.position.set(t.x,wt.surface(t.x,t.z,N.y+2).h+(n?Math.abs(Math.sin(ge*16+t.x))*.35:0),t.z),t.m.rotation.y=t.a,t.m.scale.setScalar(1.35),e<2&&Math.abs(t.m.position.y-N.y)<2&&(t.live=!1,t.m.visible=!1,le.boop(),Vv(t.x,t.m.position.y+1,t.z),N.meter=Math.min(100,N.meter+15),yt.boops!==void 0&&(yt.boops++,ie.set("boops",yt.boops)),yt.money!==void 0&&(yt.money+=2),Ye("Boop! Tag, you’re it!",1))}}const Ko={},Cu=i=>{if(!Ko[i]){const t=new Ht(i);Ko[i]=[t.r,t.g,t.b]}return Ko[i]};function Fc(i,t,e,n,s,r=4){var o;const a=((o=pn[i])==null?void 0:o.fx)||[["star","#ffd23f"]];for(let l=0;l<s;l++){const[c,h]=a[l%a.length],f=Math.random()*6.28;nn.add(t,e,n,Math.cos(f)*r*Math.random(),2+Math.random()*r,Math.sin(f)*r*Math.random(),.55,.9+Math.random()*.4,...Cu(h),1,.2,5,Fi[c],(Math.random()-.5)*5)}}function Gv(i,t,e){const n=new Ht().setHSL(Math.random(),1,.65),s=Math.random()<.3?Fi.heart:Fi.star;for(let r=0;r<34;r++){const a=Math.random()*2-1,o=Math.random()*6.28,l=Math.sqrt(1-a*a),c=5+Math.random();nn.add(i,t,e,Math.cos(o)*l*c,a*c,Math.sin(o)*l*c,.5,1.1+Math.random()*.4,n.r,n.g,n.b,1,-.4,3,s,2)}}function Ni(i,t,e,n){for(let s=0;s<n;s++){const r=Math.random()*6.28,a=2+Math.random()*4;nn.add(i,t,e,Math.cos(r)*a,2+Math.random()*4,Math.sin(r)*a,.35,.5+Math.random()*.3,1,.8+Math.random()*.2,.3,1,-.4,9,Fi.star,6)}}function Vv(i,t,e){for(let n=0;n<12;n++)nn.add(i,t,e,(Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4,.55,.9,1,.35,.6,1,-.3,2,Fi.heart)}function Pu(i=14){const t=new Ht().setHSL(Math.random(),.9,.6);nn.add(N.x+(Math.random()-.5)*i,N.y+(i<9?2:6)+Math.random()*5,N.z+(Math.random()-.5)*i,(Math.random()-.5)*5,2,(Math.random()-.5)*5,.4,2.6,t.r,t.g,t.b,1,0,4,Fi.paper,7)}const Ua=[];function Iu(i){const t=new he(new Ve(1,.035,6,48).rotateX(Math.PI/2),new sn({color:16769658,transparent:!0}));t.position.set(N.x,N.y+.9,N.z),me.add(t),Ua.push({m:t,R:i,t:0})}function Zi(){const i=new Me;i.add(new he(Zi.g||(Zi.g=new Ln(1.25,1.25,1.25)),Zi.m||(Zi.m=new ln({color:16748484,transparent:!0,opacity:.55,emissive:16723846,emissiveIntensity:.35}))));const t=to(!0,.75);return t.rotation.z=.6,i.add(t),i}function Wv(i=0){!yt||fs||!Pt[i]||(we(Pt[i]),Xv(),we(Pt[0]))}function Xv(){if(!yt.over){if(yt.item&&yt.use()){St.bark=1;return}if(!(St.barkCd>0)){St.barkCd=.55,St.bark=1,Pr(ce.id),Iu(14),Fc(ce.id,N.x,N.y+2,N.z,12);for(const i of Fr)i.live&&Math.hypot(i.x-N.x,i.z-N.z)<22&&i.hop<=0&&(i.hop=1,setTimeout(le.honk,200));for(const i of Or)i.live&&Math.hypot(i.x-N.x,i.z-N.z)<30&&(i.fear=2,i.a=Math.random()*6.28);if(yt.rivals)for(const i of yt.rivals)Math.hypot(i.x-N.x,i.z-N.z)<7&&(i.want=kn(i.lane+(Math.random()<.5?-3:3),-4,4),i.v*=.8)}}}function nc(i,t){if(ge+=i,xi.time.value=ge,t&&Pt.forEach((e,n)=>t[n]&&Object.assign(e.input,t[n])),yt!=null&&yt.podium){const e=yt.podium;if((e.next-=i)<0){e.next=.55+Math.random()*.5;const n=(Math.random()-.5)*16;Gv(e.x+Math.cos(e.a)*n-Math.sin(e.a)*4,e.y+5+Math.random()*4,e.z-Math.sin(e.a)*n-Math.cos(e.a)*4)}nn.update(i),Jl.update(ge);return}Ue(()=>qv(i)),yt&&(yt.update(i),we(Pt[0]),Fr.length&&Bv(i),Or.length&&Hv(i),we(Pt[0]),Ue(()=>$v())),Xa>0&&(Xa-=i)<=0&&(kt("card").hidden=!0);for(let e=Ua.length;e--;){const n=Ua[e];n.t+=i*2.2,n.m.scale.setScalar(1+n.R*n.t),n.m.material.opacity=1-n.t,n.t>=1&&(me.remove(n.m),n.m.geometry.dispose(),Ua.splice(e,1))}nn.update(i),jl.update(ge),Jl.update(ge)}function qv(i){var e;if(St.barkCd-=i,St.bark=Math.max(0,St.bark-i*3.2),St.shake=Math.max(0,St.shake-i*1.6),(St.toastT-=i)<0&&kt("toast").classList.remove("on"),!yt)return;const t=yt.over?{steer:0,gas:0,brake:Math.abs(N.speed)>1?.5:0}:yt.go?Wa:{steer:0,gas:0,brake:0};yt.go&&N.step(i,t),St.stuck=yt.go&&!yt.over&&t.gas>.5&&!t.brake&&Math.abs(N.speed)<2.5&&!N.spin?(St.stuck||0)+i:0,St.stuck>2.2&&(St.stuck=0,zc(),Ye("Back on the road!",1.2));for(const n of N.events)n==="bump"?(le.bump(N.impact),St.shake=N.impact*.7):n==="turbo"||n==="turbo2"?le.turbo():n==="bigair"?(Ye("BIG AIR! +Zoomies",1.2),le.gold()):(e=le[n])==null||e.call(le);N.events.length=0}function $v(){const i=[Math.sin(N.a),Math.cos(N.a)],t=N.x-i[0]*.75,e=N.z-i[1]*.75,n=Math.abs(N.speed),s=Vs==="xmas";if(N.air)Ns.lift();else{if(N.drift||Math.abs(N.lat)>4.5)for(const r of ci.bike?[0]:[-.68,.68]){const a=t+i[1]*r,o=e-i[0]*r;N.road&&Ns.mark(r,a,N.y+.06,o,N.a);const l=N.charge>1.7?[1,.35,.75]:N.charge>.75?[.35,.8,1]:[.9,.88,.85];nn.add(a,N.y+.2,o,(Math.random()-.5)*2,1+Math.random()*2,(Math.random()-.5)*2,N.charge>.75?.34:.7,.4,...l,N.charge>.75?.95:.4,1.4)}else Ns.lift();!N.road&&n>7&&Math.random()<.7&&nn.add(t,N.y+.2,e,(Math.random()-.5)*3,1.5,(Math.random()-.5)*3,.9,.7,...s?[.95,.97,1]:[.72,.6,.42],.5,2)}if(N.boost>0&&(St.fx=(St.fx||0)+1)%4===0){const r=pn[ce.id].fx,[a,o]=r[(St.fx>>2)%r.length],l=Math.random()-.5;nn.add(N.x-i[0]*1.5+i[1]*l*1.8,N.y+.6,N.z-i[1]*1.5-i[0]*l*1.8,i[1]*l*4,1.5+Math.random()*2,-i[0]*l*4,.5,.9,...Cu(o),1,.5,2,Fi[a],l*8)}if(N.drift&&N.charge>.75&&(St.fx=(St.fx||0)+1)%5===0&&nn.add(t,N.y+.3,e,(Math.random()-.5)*5,3,(Math.random()-.5)*5,.3,.5,...N.charge>1.7?[1,.35,.75]:[.35,.8,1],1,-.5,9,Fi.star,9),N.boost>0)for(const r of[-.27,.27])nn.add(N.x-i[0]*1.45+i[1]*r,N.y+.85,N.z-i[1]*1.45-i[0]*r,-i[0]*3,.4,-i[1]*3,.55,.22,1,.5+Math.random()*.4,.25,.95,-.7)}const df=new mn(0,0,0,"YXZ");function Oc(i,t,e,n,s,r,a){i.root.position.set(t,e,n),df.set(r,s,a),i.root.quaternion.setFromEuler(df)}function Lu(i,t,e,n){let s=9,r=0;const a=(o,l,c)=>{if(o===i)return;const h=l-t,f=c-e,u=Math.hypot(h,f);if(u<s){const d=ls(Math.atan2(h,f)-n);Math.abs(d)<2.2&&(s=u,r=kn(d,-.95,.95))}};for(const o of Pt)a(o.m,o.x,o.z);if(yt!=null&&yt.rivals)for(const o of yt.rivals)a(o.m,o.x,o.z);return r}function Du(){for(const i of me.children)i.visible&&i!==Ke.group&&i.updateMatrixWorld()}function Yv(i){const t=yt.podium,e=innerHeight>innerWidth,n=Math.sin(ge*.35)*.3,s=Math.max(11.5,12.8*innerHeight/innerWidth);for(const o of t.cast){const l=Math.max(0,Math.sin(ge*(o.place?5:7)+o.place*2)),c=o.place>2?0:l*(o.place?.16:.42);c<.02&&o.up&&Gs(o.m,1.3),o.up=c>.05,Oc(o.m,o.x,o.y+c,o.z,o.a,0,0),Tc(o.m,{speed:0,steer:Math.sin(ge*2+o.place)*.5,bark:0},ge,i),o.m.blob.visible=!ke.shadow,nu(o.m,Math.min(o.m.layers,ke.fur))}we(Pt[0]),Qt.fov=45,Qt.aspect=innerWidth/innerHeight,Qt.position.set(t.x+Math.sin(t.a+n)*s,t.y+3.1+(s-11.5)*.18,t.z+Math.cos(t.a+n)*s),Qt.lookAt(t.x,t.y+(e?.4:.15),t.z),Qt.updateProjectionMatrix();const r=innerHeight*Va/(2*Math.tan(Qt.fov*Math.PI/360));nn.m.uniforms.h.value=Ui.u.h.value=r,is.mesh.position.copy(Qt.position),Ui.u.c.value.copy(Qt.position),Ui.u.t.value=ge;const a=is.u.sun.value;We.target.position.set(t.x,t.y,t.z),We.position.set(t.x+a.x*200,t.y+a.y*200,t.z+a.z*200),Ke.lod(Qt.position.x,Qt.position.z,me.fog.far,ke.near),Du(),hn.setViewport(0,0,innerWidth,innerHeight),hn.setScissor(0,0,innerWidth,innerHeight),hn.render(me,Qt)}function ic(i){if(yt!=null&&yt.podium)return Yv(i);if(Ue(()=>Kv(i)),yt!=null&&yt.rivals)for(const e of yt.rivals){const n=e.at(e.s),s=Math.atan2(e.P[(Math.floor(e.s)+1)%e.n].y-e.P[Math.floor(e.s)%e.n].y,n.l);Oc(e.m,e.x,e.y,e.z,e.a+(e.spin>0?e.spin*11:0),-s,0),Tc(e.m,{speed:e.v,steer:e.steer,lean:e.steer*.08,boost:e.boost>0,bark:0,look:Lu(e.m,e.x,e.z,e.a)},ge,i)}for(const e of[...Pt.map(n=>n.m),...Object.values(Ci)])e.blob.visible=!ke.shadow,e.caster.visible=ke.shadow>0;const t=(e,n,s,r,a,o)=>{e.bike&&(e.ribbon||(e.ribbon=new dv(me,e.glow))).update(n-Math.sin(a)*1.3,s,r-Math.cos(a)*1.3,!!yt&&Math.abs(o)>5)};if(yt!=null&&yt.rivals)for(const e of yt.rivals)t(e.m,e.x,e.y,e.z,e.a,e.v);for(const e of Pt)t(e.m,e.x,e.y,e.z,e.kart.a,e.kart.speed);Du(),Ue(()=>Zv(i))}function Kv(i){const t=N.spin>0?N.spin*12:0;Oc(ci,N.x,N.y,N.z,N.a+t,N.pitch,-N.roll),Tc(ci,{speed:N.speed,steer:yt&&!yt.over?N.steer:Math.sin(ge)*.3,lean:N.drift?N.drift*.13:N.steer*Math.min(1,N.speed/30)*.07,air:N.air&&!N.hop,boost:N.boost>0,bark:St.bark,look:yt?Lu(ci,N.x,N.z,N.a):0},ge,i),N.drift?ci.body.rotation.y+=(N.drift*.3-ci.body.rotation.y)*Math.min(1,i*9):ci.body.rotation.y+=-ci.body.rotation.y*Math.min(1,i*9),Zl.visible=N.shield>0,Zl.position.set(N.x,N.y+1,N.z)}function Zv(i){var d;if(yt){const p=yt.over&&yt.id==="race",_=kn(N.speed/ql,0,1),g=St.snap?1:Math.min(1,i*(N.drift?3.2:5.5));St.camA+=ls((p?N.a+Math.PI*.85:N.a)-St.camA)*(p?Math.min(1,i*1.8):g),St.camY+=(N.y-St.camY)*(St.snap?1:Math.min(1,i*9));const m=(p?5:5.4+_*1.5)*(Qt.aspect<1?1.15:1);let y=m;for(let E=2;E<=m;E+=.6)if(wt.inBuilding(N.x-Math.sin(St.camA)*E,N.z-Math.cos(St.camA)*E,.35)){y=Math.max(2.2,E-.7);break}St.camD=St.snap||y<St.camD?y:je(St.camD,y,Math.min(1,i*3));const b=St.shake*.35,M=2.35+(m-St.camD)*.35+(N.air&&!N.hop?.4:0),I=N.x-Math.sin(St.camA)*St.camD,L=N.z-Math.cos(St.camA)*St.camD;let F=wt.surface(I,L,St.camY+2.5,{}).h+1,B=0;for(let E=1;E<=St.camD+1;E+=1)for(const x of[-1.3,0,1.3]){const v=wt.surface(N.x-Math.sin(St.camA)*E+Math.cos(St.camA)*x,N.z-Math.cos(St.camA)*E-Math.sin(St.camA)*x,St.camY+2.5,{});v.ramp&&(B=Math.max(B,v.h+1.7-St.camY-M))}St.lift=je(St.lift||0,B,St.snap?1:Math.min(1,i*6)),F=Math.max(F,St.camY+M+St.lift),Qt.position.set(I+(Math.random()-.5)*b,Math.max(F,St.camY+M)+(Math.random()-.5)*b,L+(Math.random()-.5)*b),Qt.lookAt(N.x+Math.sin(St.camA)*3.5,St.camY+1.35,N.z+Math.cos(St.camA)*3.5);const w=60+_*12+(N.boost>0?9:0);if(Qt.fov+=(w-Qt.fov)*(St.snap?1:Math.min(1,i*5)),St.snap=!1,yt.rivals&&!yt.go){const E=kn((4.6-yt.count)/3.3,0,1),x=1-E*E*(3-2*E);if(x>0){const v=St.camA+(ce.i?1:-1)*x*2.75,T=je(St.camD,4.1,x),A=je(M,1.7,x);Qt.position.set(N.x-Math.sin(v)*T,Math.max(N.y+A,wt.surface(N.x-Math.sin(v)*T,N.z-Math.cos(v)*T,N.y+2.5,{}).h+.7),N.z-Math.cos(v)*T);const P=3.5*(1-x);Qt.lookAt(N.x+Math.sin(St.camA)*P,St.camY+je(1.35,1.05,x),N.z+Math.cos(St.camA)*P),Qt.fov=je(Qt.fov,50,x)}}yt.rivals&&(St.odd=!St.odd)&&mr.show(yt.P,yt.idx,!0,ge,wt),kt("speedlines").style.opacity=N.boost>0?.55:0}else{const p=(ge-(St.t0||0))*.05,_=N.a+.5+Math.sin(p*2.2)*.5,g=innerHeight>innerWidth;Qt.fov=42;const m=(g?9:5.6)*(Dc?g?.8:.86:1);Qt.position.set(N.x+Math.sin(_)*m,N.y+1.75,N.z+Math.cos(_)*m),Qt.lookAt(N.x,N.y+(g?-.75:.75),N.z),St.snap=!0}if(yt||(kt("speedlines").style.opacity=0),Qt.aspect<1){const p=Qt.fov;Qt.fov=Math.min(84,p+(1-Qt.aspect)*26),Qt.updateProjectionMatrix(),Qt.fov=p}else Qt.updateProjectionMatrix();const t=ce.view,e=t.h*Va/(2*Math.tan(Qt.fov*Math.PI/360));nn.m.uniforms.h.value=Ui.u.h.value=e,is.mesh.position.copy(Qt.position);const n=is.u.sun.value,s=150/1024*8,r=Math.round((N.x+Math.sin(St.camA)*30)/s)*s,a=Math.round((N.z+Math.cos(St.camA)*30)/s)*s;We.target.position.set(r,N.y,a),We.position.set(r+n.x*200,N.y+n.y*200,a+n.z*200),Ui.u.c.value.copy(Qt.position),Ui.u.t.value=ge;for(const p of[is.mesh,We,We.target])p.updateMatrixWorld();(d=yt==null?void 0:yt.showBeacon)==null||d.call(yt),Ke.lod(Qt.position.x,Qt.position.z,me.fog.far,ke.near);for(const p of Pt)p.trail.m.visible=p===ce&&!!p.trail.on;Qt.updateMatrixWorld();const o=Qt.matrixWorld.elements,l=Math.hypot(o[8],o[10])||1,c=-o[8]/l,h=-o[10]/l,f=(p,_,g,m)=>{const y=_-Qt.position.x,b=g-Qt.position.z,M=Math.hypot(y,b);if(p.root.visible=!yt||M<me.fog.far&&y*c+b*h>-3,nu(p,Math.min(m,ke.fur,M>70?2:M>30?5:p.layers)),p.far!==(p.far=M>34))for(const I of p.extras)I.visible=!p.far};if(yt!=null&&yt.rivals)for(const p of yt.rivals)f(p.m,p.x,p.z,10);for(const p of Pt)f(p.m,p.x,p.z,p===ce?99:10);const u=innerHeight-t.y-t.h;hn.setViewport(t.x,u,t.w,t.h),hn.setScissor(t.x,u,t.w,t.h),hn.render(me,Qt)}let sc=0;function Uu(i){!yt||(sc+=i)<.05||(sc=0,Ue(Jv))}const jv={ball:"THROW",mud:"DROP",steak:"EAT",howl:"HOWL"};function Jv(){var f,u;const i=yt.item,t=i?Tu[i]:pn[ce.id].icon;St.face!==t&&(St.face=t,kt("act").firstElementChild.textContent=t,kt("act").lastElementChild.textContent=i?jv[i]:pn[ce.id].act,kt("act").classList.toggle("hot",!!i));const e=kt("mph").firstElementChild,n=String(Math.round(Math.abs(N.speed)*2.05));e.textContent!==n&&(e.textContent=n),kt("meter").firstElementChild.style.transform=`scaleX(${N.meter/100})`,kt("meter").classList.toggle("full",N.meter>99);const s=wt.ways[N.way],r=N.road&&s?wt.names[s.name]:"";if(r&&(mi("street",r),St.st=1.5),St.st=(St.st||0)-.05,kt("street").style.opacity=St.st>0?1:0,(ke===os[0]||ke===os[1])&&(St.mapN=(St.mapN||0)+1)%2)return;const a=kt("map"),o=a.getContext("2d"),l=110,c=.62;o.setTransform(1,0,0,1,0,0),o.fillStyle="#5a7746",o.fillRect(0,0,220,220),o.translate(l,l+26),o.rotate(N.a+Math.PI),o.scale(c,c),o.translate(-N.x,-N.z),o.drawImage(xu,wt.x0,wt.z0,wt.w,wt.h);const h=(f=yt.mapPath)==null?void 0:f.call(yt);h&&(o.strokeStyle="#ff5fa2",o.lineWidth=9,o.beginPath(),h.forEach(d=>o.lineTo(d.x,d.z)),yt.rivals&&o.closePath(),o.stroke()),(u=yt.mapDots)==null||u.call(yt,(d,p,_,g)=>{const m=d-N.x,y=p-N.z,b=Math.hypot(m,y),M=148,I=b>M?M/b:1;o.fillStyle=_,o.strokeStyle="#fff",o.lineWidth=3,o.beginPath(),o.arc(N.x+m*I,N.z+y*I,g/c,0,7),o.fill(),o.stroke()}),o.setTransform(1,0,0,1,l,l+26),o.fillStyle="#e23b3b",o.strokeStyle="#fff",o.lineWidth=3,o.beginPath(),o.moveTo(0,-13),o.lineTo(9,10),o.lineTo(0,5),o.lineTo(-9,10),o.closePath(),o.fill(),o.stroke()}let Ir=0,ya=0,hr=0,Na=0;function Nu(i){requestAnimationFrame(Nu);const t=(i-Ir)/1e3,e=Math.min(.1,t);if(Ir=i,document.hidden)return;if(lu(),!jn){ya+=e;let s=0;for(;ya>=1/60-1e-4&&s++<6;)nc(1/60),ya-=1/60;s>=6&&(ya=0)}ic(jn?0:e),Uu(e);const n=Pt.reduce((s,r)=>Math.abs(r.kart.speed)>Math.abs(s.kart.speed)?r:s);fu(n.kart.speed,n.input.gas,Pt.some(s=>s.kart.drift&&!s.kart.air),!!yt&&!jn&&!Da(),!n.kart.road),Mn&&yt&&!jn&&t<.5&&(hr+=t,++Na>=60&&hr>1.5&&(Mn.feed(Na/hr)&&(ie.set("tier"+Pt.length,Mn.tier),ie.set("scale"+Pt.length,Mn.scale),no(Mn.tier)),Na=hr=0)),vr&&(jo++,i-Zo>1e3&&(vr.textContent=`${Math.round(jo*1e3/(i-Zo))} fps · ${ke.name}${Mn&&Mn.scale<1?" ×"+Mn.scale:""} · ${innerWidth}×${innerHeight} @${devicePixelRatio} · ${Pc}`,Zo=i,jo=0))}let vr=null,Zo=0,jo=0;new URLSearchParams(location.search).has("fps")&&(vr=document.createElement("div"),vr.id="fps",document.body.append(vr));Pv().catch(i=>{console.error(i),kt("loadText").textContent="Bean dropped the map. Please reload the page."});
