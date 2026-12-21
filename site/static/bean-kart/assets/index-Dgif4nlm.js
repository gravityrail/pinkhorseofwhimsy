(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const sc="180",zu=0,Vc=1,Ou=2,df=1,pf=2,oi=3,Fi=0,cn=1,en=2,Ii=0,Ds=1,jo=2,Wc=3,Xc=4,Bu=5,ji=100,ku=101,Hu=102,Gu=103,Vu=104,Wu=200,Xu=201,qu=202,$u=203,Jo=204,Qo=205,Yu=206,Ku=207,Zu=208,ju=209,Ju=210,Qu=211,td=212,ed=213,nd=214,tl=0,el=1,nl=2,Fs=3,il=4,sl=5,rl=6,al=7,qa=0,id=1,sd=2,Li=0,rd=1,ad=2,od=3,ld=4,cd=5,hd=6,mf=7,gf=300,zs=301,Os=302,ol=303,ll=304,$a=306,Na=1e3,ts=1001,cl=1002,yn=1003,fd=1004,Hr=1005,qn=1006,so=1007,es=1008,jn=1009,xf=1010,vf=1011,vr=1012,rc=1013,ss=1014,$n=1015,Ir=1016,ac=1017,oc=1018,_r=1020,_f=35902,Mf=35899,yf=1021,bf=1022,zn=1023,Mr=1026,yr=1027,lc=1028,cc=1029,Sf=1030,hc=1031,fc=1033,ya=33776,ba=33777,Sa=33778,Ea=33779,hl=35840,fl=35841,ul=35842,dl=35843,pl=36196,ml=37492,gl=37496,xl=37808,vl=37809,_l=37810,Ml=37811,yl=37812,bl=37813,Sl=37814,El=37815,wl=37816,Tl=37817,Al=37818,Rl=37819,Cl=37820,Pl=37821,Il=36492,Ll=36494,Dl=36495,Ul=36283,Nl=36284,Fl=36285,zl=36286,ud=3200,dd=3201,uc=0,pd=1,ui="",dn="srgb",Bs="srgb-linear",Fa="linear",be="srgb",ms=7680,qc=519,md=512,gd=513,xd=514,Ef=515,vd=516,_d=517,Md=518,yd=519,$c=35044,Yc="300 es",Yn=2e3,za=2001;class Ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ro=Math.PI/180,Ol=180/Math.PI;function Xs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function bd(i,t){return(i%t+t)%t}function ao(i,t,e){return(1-e)*i+e*t}function Ys(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class It{constructor(t=0,e=0){It.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const u=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(f!==_||l!==u||c!==d||h!==m){let g=1-o;const p=l*u+c*d+h*m+f*_,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const I=Math.sqrt(b),L=Math.atan2(I,p*y);g=Math.sin(g*L)/I,o=Math.sin(o*L)/I}const M=o*y;if(l=l*g+u*M,c=c*g+d*M,h=h*g+m*M,f=f*g+_*M,g===1-o){const I=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=I,c*=I,h*=I,f*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oo.copy(this).projectOnVector(t),this.sub(oo)}reflect(t){return this.sub(oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oo=new W,Kc=new Oi;class te{constructor(t,e,n,s,r,a,o,l,c){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],_=s[0],g=s[3],p=s[6],y=s[1],b=s[4],M=s[7],I=s[2],L=s[5],z=s[8];return r[0]=a*_+o*y+l*I,r[3]=a*g+o*b+l*L,r[6]=a*p+o*M+l*z,r[1]=c*_+h*y+f*I,r[4]=c*g+h*b+f*L,r[7]=c*p+h*M+f*z,r[2]=u*_+d*y+m*I,r[5]=u*g+d*b+m*L,r[8]=u*p+d*M+m*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(lo.makeScale(t,e)),this}rotate(t){return this.premultiply(lo.makeRotation(-t)),this}translate(t,e){return this.premultiply(lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const lo=new te;function wf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sd(){const i=br("canvas");return i.style.display="block",i}const Zc={};function Sr(i){i in Zc||(Zc[i]=!0,console.warn(i))}function Ed(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const jc=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wd(){const i={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bs]:{primaries:t,whitePoint:n,transfer:Fa,toXYZ:jc,fromXYZ:Jc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:be,toXYZ:jc,fromXYZ:Jc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}const de=wd();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gs;class Td{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=br("canvas")),gs.width=t.width,gs.height=t.height;const s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=br("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ad=0;class dc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(co(s[a].image)):r.push(co(s[a]))}else r=co(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Td.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rd=0;const ho=new W;class Je extends Ws{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,n=ts,s=ts,r=qn,a=es,o=zn,l=jn,c=Je.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Xs(),this.name="",this.source=new dc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ho).x}get height(){return this.source.getSize(ho).y}get depth(){return this.source.getSize(ho).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Na:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Na:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=gf;Je.DEFAULT_ANISOTROPY=1;class Fe{constructor(t=0,e=0,n=0,s=1){Fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,M=(d+1)/2,I=(p+1)/2,L=(h+u)/4,z=(f+_)/4,B=(m+g)/4;return b>M&&b>I?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=L/n,r=z/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=L/s,r=B/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=z/r,s=B/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cd extends Ws{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Je(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new dc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends Cd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Tf extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pd extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bi{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),Vr.subVectors(this.max,Ks),xs.subVectors(t.a,Ks),vs.subVectors(t.b,Ks),_s.subVectors(t.c,Ks),vi.subVectors(vs,xs),_i.subVectors(_s,vs),Gi.subVectors(xs,_s);let e=[0,-vi.z,vi.y,0,-_i.z,_i.y,0,-Gi.z,Gi.y,vi.z,0,-vi.x,_i.z,0,-_i.x,Gi.z,0,-Gi.x,-vi.y,vi.x,0,-_i.y,_i.x,0,-Gi.y,Gi.x,0];return!fo(e,xs,vs,_s,Vr)||(e=[1,0,0,0,1,0,0,0,1],!fo(e,xs,vs,_s,Vr))?!1:(Wr.crossVectors(vi,_i),e=[Wr.x,Wr.y,Wr.z],fo(e,xs,vs,_s,Vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ni=[new W,new W,new W,new W,new W,new W,new W,new W],Ln=new W,Gr=new Bi,xs=new W,vs=new W,_s=new W,vi=new W,_i=new W,Gi=new W,Ks=new W,Vr=new W,Wr=new W,Vi=new W;function fo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vi.fromArray(i,r);const o=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Id=new Bi,Zs=new W,uo=new W;class cs{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Id.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);const e=Zs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(uo)),this.expandByPoint(Zs.copy(t.center).sub(uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ii=new W,po=new W,Xr=new W,Mi=new W,mo=new W,qr=new W,go=new W;class Af{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){po.copy(t).add(e).multiplyScalar(.5),Xr.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(po);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Xr),o=Mi.dot(this.direction),l=-Mi.dot(Xr),c=Mi.lengthSq(),h=Math.abs(1-a*a);let f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){const _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(po).addScaledVector(Xr,u),d}intersectSphere(t,e){ii.subVectors(t.center,this.origin);const n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,r){mo.subVectors(e,t),qr.subVectors(n,t),go.crossVectors(mo,qr);let a=this.direction.dot(go),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mi.subVectors(this.origin,t);const l=o*this.direction.dot(qr.crossVectors(Mi,qr));if(l<0)return null;const c=o*this.direction.dot(mo.cross(Mi));if(c<0||l+c>a)return null;const h=-o*Mi.dot(go);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,m,_,g){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,_,g)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,m=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,m=c*h,_=c*f;e[0]=u+_*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,m=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,d=a*f,m=o*h,_=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-_*f}else if(t.order==="XZY"){const u=a*l,d=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Dd)}lookAt(t,e,n){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),yi.crossVectors(n,vn),yi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),yi.crossVectors(n,vn)),yi.normalize(),$r.crossVectors(vn,yi),s[0]=yi.x,s[4]=$r.x,s[8]=vn.x,s[1]=yi.y,s[5]=$r.y,s[9]=vn.y,s[2]=yi.z,s[6]=$r.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],y=n[3],b=n[7],M=n[11],I=n[15],L=s[0],z=s[4],B=s[8],S=s[12],w=s[1],x=s[5],v=s[9],T=s[13],A=s[2],P=s[6],U=s[10],H=s[14],k=s[3],F=s[7],Z=s[11],_t=s[15];return r[0]=a*L+o*w+l*A+c*k,r[4]=a*z+o*x+l*P+c*F,r[8]=a*B+o*v+l*U+c*Z,r[12]=a*S+o*T+l*H+c*_t,r[1]=h*L+f*w+u*A+d*k,r[5]=h*z+f*x+u*P+d*F,r[9]=h*B+f*v+u*U+d*Z,r[13]=h*S+f*T+u*H+d*_t,r[2]=m*L+_*w+g*A+p*k,r[6]=m*z+_*x+g*P+p*F,r[10]=m*B+_*v+g*U+p*Z,r[14]=m*S+_*T+g*H+p*_t,r[3]=y*L+b*w+M*A+I*k,r[7]=y*z+b*x+M*P+I*F,r[11]=y*B+b*v+M*U+I*Z,r[15]=y*S+b*T+M*H+I*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*d-n*l*d)+_*(+e*l*d-e*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+g*(+e*c*f-e*o*d-r*a*f+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*f+e*o*u+s*a*f-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],y=f*g*c-_*u*c+_*l*d-o*g*d-f*l*p+o*u*p,b=m*u*c-h*g*c-m*l*d+a*g*d+h*l*p-a*u*p,M=h*_*c-m*f*c+m*o*d-a*_*d-h*o*p+a*f*p,I=m*f*l-h*_*l-m*o*u+a*_*u+h*o*g-a*f*g,L=e*y+n*b+s*M+r*I;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/L;return t[0]=y*z,t[1]=(_*u*r-f*g*r-_*s*d+n*g*d+f*s*p-n*u*p)*z,t[2]=(o*g*r-_*l*r+_*s*c-n*g*c-o*s*p+n*l*p)*z,t[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*d-n*l*d)*z,t[4]=b*z,t[5]=(h*g*r-m*u*r+m*s*d-e*g*d-h*s*p+e*u*p)*z,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*z,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*d+e*l*d)*z,t[8]=M*z,t[9]=(m*f*r-h*_*r-m*n*d+e*_*d+h*n*p-e*f*p)*z,t[10]=(a*_*r-m*o*r+m*n*c-e*_*c-a*n*p+e*o*p)*z,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*d-e*o*d)*z,t[12]=I*z,t[13]=(h*_*s-m*f*s+m*n*u-e*_*u-h*n*g+e*f*g)*z,t[14]=(m*o*s-a*_*s-m*n*l+e*_*l+a*n*g-e*o*g)*z,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*u+e*o*u)*z,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,_=a*h,g=a*f,p=o*f,y=l*c,b=l*h,M=l*f,I=n.x,L=n.y,z=n.z;return s[0]=(1-(_+p))*I,s[1]=(d+M)*I,s[2]=(m-b)*I,s[3]=0,s[4]=(d-M)*L,s[5]=(1-(u+p))*L,s[6]=(g+y)*L,s[7]=0,s[8]=(m+b)*z,s[9]=(g-y)*z,s[10]=(1-(u+_))*z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ms.set(s[0],s[1],s[2]).length();const a=Ms.set(s[4],s[5],s[6]).length(),o=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Dn.copy(this);const c=1/r,h=1/a,f=1/o;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=f,Dn.elements[9]*=f,Dn.elements[10]*=f,e.setFromRotationMatrix(Dn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Yn,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Yn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===za)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Yn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===za)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ms=new W,Dn=new xe,Ld=new W(0,0,0),Dd=new W(1,1,1),yi=new W,$r=new W,vn=new W,Qc=new xe,th=new Oi;class mn{constructor(t=0,e=0,n=0,s=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return th.setFromEuler(this),this.setFromQuaternion(th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Rf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ud=0;const eh=new W,ys=new Oi,si=new xe,Yr=new W,js=new W,Nd=new W,Fd=new Oi,nh=new W(1,0,0),ih=new W(0,1,0),sh=new W(0,0,1),rh={type:"added"},zd={type:"removed"},bs={type:"childadded",child:null},xo={type:"childremoved",child:null};class ze extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new W,e=new mn,n=new Oi,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new te}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(nh,t)}rotateY(t){return this.rotateOnAxis(ih,t)}rotateZ(t){return this.rotateOnAxis(sh,t)}translateOnAxis(t,e){return eh.copy(t).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nh,t)}translateY(t){return this.translateOnAxis(ih,t)}translateZ(t){return this.translateOnAxis(sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yr.copy(t):Yr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(js,Yr,this.up):si.lookAt(Yr,js,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(si),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rh),bs.child=t,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zd),xo.child=t,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rh),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ze.DEFAULT_UP=new W(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Un=new W,ri=new W,vo=new W,ai=new W,Ss=new W,Es=new W,ah=new W,_o=new W,Mo=new W,yo=new W,bo=new Fe,So=new Fe,Eo=new Fe;class Fn{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),ri.subVectors(n,e),vo.subVectors(t,e);const a=Un.dot(Un),o=Un.dot(ri),l=Un.dot(vo),c=ri.dot(ri),h=ri.dot(vo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return bo.setScalar(0),So.setScalar(0),Eo.setScalar(0),bo.fromBufferAttribute(t,e),So.fromBufferAttribute(t,n),Eo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(bo,r.x),a.addScaledVector(So,r.y),a.addScaledVector(Eo,r.z),a}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),ri.subVectors(t,e),Un.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Un.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Fn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ss.subVectors(s,n),Es.subVectors(r,n),_o.subVectors(t,n);const l=Ss.dot(_o),c=Es.dot(_o);if(l<=0&&c<=0)return e.copy(n);Mo.subVectors(t,s);const h=Ss.dot(Mo),f=Es.dot(Mo);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ss,a);yo.subVectors(t,r);const d=Ss.dot(yo),m=Es.dot(yo);if(m>=0&&d<=m)return e.copy(r);const _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Es,o);const g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return ah.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(ah,o);const p=1/(g+_+u);return a=_*p,o=u*p,e.copy(n).addScaledVector(Ss,a).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function wo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=bd(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wo(a,r,t+1/3),this.g=wo(a,r,t),this.b=wo(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){const n=Cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return de.workingToColorSpace(tn.copy(this),t),Math.round(re(tn.r*255,0,255))*65536+Math.round(re(tn.g*255,0,255))*256+Math.round(re(tn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(tn.copy(this),e);const n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=dn){de.workingToColorSpace(tn.copy(this),t);const e=tn.r,n=tn.g,s=tn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(Kr);const n=ao(bi.h,Kr.h,e),s=ao(bi.s,Kr.s,e),r=ao(bi.l,Kr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new kt;kt.NAMES=Cf;let Od=0;class hs extends Ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=Ds,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=Qo,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Qo&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class sn extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Be=new W,Zr=new It;let Bd=0;class we{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zr.fromBufferAttribute(this,e),Zr.applyMatrix3(t),this.setXY(e,Zr.x,Zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ys(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),s=un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$c&&(t.usage=this.usage),t}}class Pf extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class If extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}}let kd=0;const Tn=new xe,To=new ze,ws=new W,_n=new Bi,Js=new Bi,$e=new W;class Ae extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wf(t)?If:Pf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return To.lookAt(t),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(_n.min,Js.min),_n.expandByPoint($e),$e.addVectors(_n.max,Js.max),_n.expandByPoint($e)):(_n.expandByPoint(Js.min),_n.expandByPoint(Js.max))}_n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$e.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(t,c),$e.add(ws)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let B=0;B<n.count;B++)o[B]=new W,l[B]=new W;const c=new W,h=new W,f=new W,u=new It,d=new It,m=new It,_=new W,g=new W;function p(B,S,w){c.fromBufferAttribute(n,B),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,w),u.fromBufferAttribute(r,B),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,w),h.sub(c),f.sub(c),d.sub(u),m.sub(u);const x=1/(d.x*m.y-m.x*d.y);isFinite(x)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(x),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(x),o[B].add(_),o[S].add(_),o[w].add(_),l[B].add(g),l[S].add(g),l[w].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let B=0,S=y.length;B<S;++B){const w=y[B],x=w.start,v=w.count;for(let T=x,A=x+v;T<A;T+=3)p(t.getX(T+0),t.getX(T+1),t.getX(T+2))}const b=new W,M=new W,I=new W,L=new W;function z(B){I.fromBufferAttribute(s,B),L.copy(I);const S=o[B];b.copy(S),b.sub(I.multiplyScalar(I.dot(S))).normalize(),M.crossVectors(L,S);const x=M.dot(l[B])<0?-1:1;a.setXYZW(B,b.x,b.y,b.z,x)}for(let B=0,S=y.length;B<S;++B){const w=y[B],x=w.start,v=w.count;for(let T=x,A=x+v;T<A;T+=3)z(t.getX(T+0)),z(t.getX(T+1)),z(t.getX(T+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let u=0,d=t.count;u<d;u+=3){const m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new we(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const oh=new xe,Wi=new Af,jr=new cs,lh=new W,Jr=new W,Qr=new W,ta=new W,Ao=new W,ea=new W,ch=new W,na=new W;class ce extends ze{constructor(t=new Ae,e=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(Ao.fromBufferAttribute(f,t),a?ea.addScaledVector(Ao,h):ea.addScaledVector(Ao.sub(e),h))}e.add(ea)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(jr.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(jr,lh)===null||Wi.origin.distanceToSquared(lh)>(t.far-t.near)**2))&&(oh.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(oh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,I=b;M<I;M+=3){const L=o.getX(M),z=o.getX(M+1),B=o.getX(M+2);s=ia(this,p,t,n,c,h,f,L,z,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const y=o.getX(g),b=o.getX(g+1),M=o.getX(g+2);s=ia(this,a,t,n,c,h,f,y,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,I=b;M<I;M+=3){const L=M,z=M+1,B=M+2;s=ia(this,p,t,n,c,h,f,L,z,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const y=g,b=g+1,M=g+2;s=ia(this,a,t,n,c,h,f,y,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Hd(i,t,e,n,s,r,a,o){let l;if(t.side===cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Fi,o),l===null)return null;na.copy(o),na.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(na);return c<e.near||c>e.far?null:{distance:c,point:na.clone(),object:i}}function ia(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Jr),i.getVertexPosition(l,Qr),i.getVertexPosition(c,ta);const h=Hd(i,t,e,n,Jr,Qr,ta,ch);if(h){const f=new W;Fn.getBarycoord(ch,Jr,Qr,ta,f),s&&(h.uv=Fn.getInterpolatedAttribute(s,o,l,c,f,new It)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,o,l,c,f,new It)),a&&(h.normal=Fn.getInterpolatedAttribute(a,o,l,c,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new W,materialIndex:0};Fn.getNormal(Jr,Qr,ta,u.normal),h.face=u,h.barycoord=f}return h}class Pn extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2));function m(_,g,p,y,b,M,I,L,z,B,S){const w=M/z,x=I/B,v=M/2,T=I/2,A=L/2,P=z+1,U=B+1;let H=0,k=0;const F=new W;for(let Z=0;Z<U;Z++){const _t=Z*x-T;for(let Ut=0;Ut<P;Ut++){const Ht=Ut*w-v;F[_]=Ht*y,F[g]=_t*b,F[p]=A,c.push(F.x,F.y,F.z),F[_]=0,F[g]=0,F[p]=L>0?1:-1,h.push(F.x,F.y,F.z),f.push(Ut/z),f.push(1-Z/B),H+=1}}for(let Z=0;Z<B;Z++)for(let _t=0;_t<z;_t++){const Ut=u+_t+P*Z,Ht=u+_t+P*(Z+1),Jt=u+(_t+1)+P*(Z+1),Zt=u+(_t+1)+P*Z;l.push(Ut,Ht,Zt),l.push(Ht,Jt,Zt),k+=6}o.addGroup(d,k,S),d+=k,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ks(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){const t={};for(let e=0;e<i.length;e++){const n=ks(i[e]);for(const s in n)t[s]=n[s]}return t}function Gd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const Vd={clone:ks,merge:an};var Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=Gd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Df extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Si=new W,hh=new It,fh=new It;class An extends Df{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ol*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,hh,fh),e.subVectors(fh,hh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ro*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ts=-90,As=1;class qd extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new An(Ts,As,t,e);s.layers=this.layers,this.add(s);const r=new An(Ts,As,t,e);r.layers=this.layers,this.add(r);const a=new An(Ts,As,t,e);a.layers=this.layers,this.add(a);const o=new An(Ts,As,t,e);o.layers=this.layers,this.add(o);const l=new An(Ts,As,t,e);l.layers=this.layers,this.add(l);const c=new An(Ts,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===za)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Uf extends Je{constructor(t=[],e=zs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $d extends rs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Uf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ii});r.uniforms.tEquirect.value=e;const a=new ce(s,r),o=e.minFilter;return e.minFilter===es&&(e.minFilter=qn),new qd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Me extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yd={type:"move"};class Ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class pc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new pc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Kd extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Zd extends Je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=yn,h=yn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class uh extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Rs=new xe,dh=new xe,sa=[],ph=new Bi,jd=new xe,Qs=new ce,tr=new cs;class Di extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new uh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),ph.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(ph)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),tr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),dh.multiplyMatrices(n,Rs),Qs.matrixWorld=dh,Qs.raycast(t,sa);for(let a=0,o=sa.length;a<o;a++){const l=sa[a];l.instanceId=r,l.object=this,e.push(l)}sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new uh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zd(new Float32Array(s*this.count),s,this.count,lc,$n));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Co=new W,Jd=new W,Qd=new te;class Yi{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Co.subVectors(n,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Co),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Qd.getNormalMatrix(t),s=this.coplanarPoint(Co).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xi=new cs,tp=new It(.5,.5),ra=new W;class mc{constructor(t=new Yi,e=new Yi,n=new Yi,s=new Yi,r=new Yi,a=new Yi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],y=r[12],b=r[13],M=r[14],I=r[15];if(s[0].setComponents(c-a,d-h,p-m,I-y).normalize(),s[1].setComponents(c+a,d+h,p+m,I+y).normalize(),s[2].setComponents(c+o,d+f,p+_,I+b).normalize(),s[3].setComponents(c-o,d-f,p-_,I-b).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,d-u,p-g,I-M).normalize();else if(s[4].setComponents(c-l,d-u,p-g,I-M).normalize(),e===Yn)s[5].setComponents(c+l,d+u,p+g,I+M).normalize();else if(e===za)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);const e=tp.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ra.x=s.normal.x>0?t.max.x:t.min.x,ra.y=s.normal.y>0?t.max.y:t.min.y,ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ep extends hs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const mh=new xe,Bl=new Af,aa=new cs,oa=new W;class Nf extends ze{constructor(t=new Ae,e=new ep){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;mh.copy(s).invert(),Bl.copy(t.ray).applyMatrix4(mh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,_=d;m<_;m++){const g=c.getX(m);oa.fromBufferAttribute(f,g),gh(oa,g,l,s,t,e,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,_=d;m<_;m++)oa.fromBufferAttribute(f,m),gh(oa,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function gh(i,t,e,n,s,r,a){const o=Bl.distanceSqToPoint(i);if(o<e){const l=new W;Bl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class np extends Je{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ff extends Je{constructor(t,e,n=ss,s,r,a,o=yn,l=yn,c,h=Mr,f=1){if(h!==Mr&&h!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class zf extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class gc extends Ae{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,m=n*2+r,_=s+1,g=new W,p=new W;for(let y=0;y<=m;y++){let b=0,M=0,I=0,L=0;if(y<=n){const S=y/n,w=S*Math.PI/2;M=-h-t*Math.cos(w),I=t*Math.sin(w),L=-t*Math.cos(w),b=S*f}else if(y<=n+r){const S=(y-n)/r;M=-h+S*e,I=t,L=0,b=f+S*u}else{const S=(y-n-r)/n,w=S*Math.PI/2;M=h+t*Math.sin(w),I=t*Math.cos(w),L=t*Math.sin(w),b=f+u+S*f}const z=Math.max(0,Math.min(1,b/d));let B=0;y===0?B=.5/s:y===m&&(B=-.5/s);for(let S=0;S<=s;S++){const w=S/s,x=w*Math.PI*2,v=Math.sin(x),T=Math.cos(x);p.x=-I*T,p.y=M,p.z=I*v,o.push(p.x,p.y,p.z),g.set(-I*T,L,I*v),g.normalize(),l.push(g.x,g.y,g.z),c.push(w+B,z)}if(y>0){const S=(y-1)*_;for(let w=0;w<s;w++){const x=S+w,v=S+w+1,T=y*_+w,A=y*_+w+1;a.push(x,v,T),a.push(v,A,T)}}}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class xc extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new W,h=new It;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ge extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let m=0;const _=[],g=n/2;let p=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(d,2));function y(){const M=new W,I=new W;let L=0;const z=(e-t)/n;for(let B=0;B<=r;B++){const S=[],w=B/r,x=w*(e-t)+t;for(let v=0;v<=s;v++){const T=v/s,A=T*l+o,P=Math.sin(A),U=Math.cos(A);I.x=x*P,I.y=-w*n+g,I.z=x*U,f.push(I.x,I.y,I.z),M.set(P,z,U).normalize(),u.push(M.x,M.y,M.z),d.push(T,1-w),S.push(m++)}_.push(S)}for(let B=0;B<s;B++)for(let S=0;S<r;S++){const w=_[S][B],x=_[S+1][B],v=_[S+1][B+1],T=_[S][B+1];(t>0||S!==0)&&(h.push(w,x,T),L+=3),(e>0||S!==r-1)&&(h.push(x,v,T),L+=3)}c.addGroup(p,L,0),p+=L}function b(M){const I=m,L=new It,z=new W;let B=0;const S=M===!0?t:e,w=M===!0?1:-1;for(let v=1;v<=s;v++)f.push(0,g*w,0),u.push(0,w,0),d.push(.5,.5),m++;const x=m;for(let v=0;v<=s;v++){const A=v/s*l+o,P=Math.cos(A),U=Math.sin(A);z.x=S*U,z.y=g*w,z.z=S*P,f.push(z.x,z.y,z.z),u.push(0,w,0),L.x=P*.5+.5,L.y=U*.5*w+.5,d.push(L.x,L.y),m++}for(let v=0;v<s;v++){const T=I+v,A=x+v;M===!0?h.push(A,A+1,T):h.push(A+1,A,T),B+=3}c.addGroup(p,B,M===!0?1:2),p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cn extends ge{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Cn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ya extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const b=new W,M=new W,I=new W;for(let L=0;L<e.length;L+=3)d(e[L+0],b),d(e[L+1],M),d(e[L+2],I),l(b,M,I,y)}function l(y,b,M,I){const L=I+1,z=[];for(let B=0;B<=L;B++){z[B]=[];const S=y.clone().lerp(M,B/L),w=b.clone().lerp(M,B/L),x=L-B;for(let v=0;v<=x;v++)v===0&&B===L?z[B][v]=S:z[B][v]=S.clone().lerp(w,v/x)}for(let B=0;B<L;B++)for(let S=0;S<2*(L-B)-1;S++){const w=Math.floor(S/2);S%2===0?(u(z[B][w+1]),u(z[B+1][w]),u(z[B][w])):(u(z[B][w+1]),u(z[B+1][w+1]),u(z[B+1][w]))}}function c(y){const b=new W;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){const y=new W;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const M=g(y)/2/Math.PI+.5,I=p(y)/Math.PI+.5;a.push(M,1-I)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){const b=a[y+0],M=a[y+2],I=a[y+4],L=Math.max(b,M,I),z=Math.min(b,M,I);L>.9&&z<.1&&(b<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),I<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,b){const M=y*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function m(){const y=new W,b=new W,M=new W,I=new W,L=new It,z=new It,B=new It;for(let S=0,w=0;S<r.length;S+=9,w+=6){y.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),L.set(a[w+0],a[w+1]),z.set(a[w+2],a[w+3]),B.set(a[w+4],a[w+5]),I.copy(y).add(b).add(M).divideScalar(3);const x=g(I);_(L,w+0,y,x),_(z,w+2,b,x),_(B,w+4,M,x)}}function _(y,b,M,I){I<0&&y.x===1&&(a[b]=y.x-1),M.x===0&&M.z===0&&(a[b]=I/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ya(t.vertices,t.indices,t.radius,t.details)}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new It:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new W,s=[],r=[],a=[],o=new W,l=new xe;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class vc extends ei{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new It){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ip extends vc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function _c(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const la=new W,Po=new _c,Io=new _c,Lo=new _c;class sp extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(la.subVectors(s[0],s[1]).add(s[0]),c=la);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(la.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=la),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Po.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,_,g),Io.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,_,g),Lo.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Po.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Io.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Lo.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Po.calc(l),Io.calc(l),Lo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function xh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function rp(i,t){const e=1-i;return e*e*t}function ap(i,t){return 2*(1-i)*i*t}function op(i,t){return i*i*t}function fr(i,t,e,n){return rp(i,t)+ap(i,e)+op(i,n)}function lp(i,t){const e=1-i;return e*e*e*t}function cp(i,t){const e=1-i;return 3*e*e*i*t}function hp(i,t){return 3*(1-i)*i*i*t}function fp(i,t){return i*i*i*t}function ur(i,t,e,n,s){return lp(i,t)+cp(i,e)+hp(i,n)+fp(i,s)}class Of extends ei{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(t,s.x,r.x,a.x,o.x),ur(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class up extends ei{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(t,s.x,r.x,a.x,o.x),ur(t,s.y,r.y,a.y,o.y),ur(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bf extends ei{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dp extends ei{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kf extends ei{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pp extends ei{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y),fr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hf extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(xh(o,l.x,c.x,h.x,f.x),xh(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new It().fromArray(s))}return this}}var kl=Object.freeze({__proto__:null,ArcCurve:ip,CatmullRomCurve3:sp,CubicBezierCurve:Of,CubicBezierCurve3:up,EllipseCurve:vc,LineCurve:Bf,LineCurve3:dp,QuadraticBezierCurve:kf,QuadraticBezierCurve3:pp,SplineCurve:Hf});class mp extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new kl[s.type]().fromJSON(s))}return this}}class vh extends mp{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Bf(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new kf(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Of(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Hf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new vc(t,e,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Gf extends vh{constructor(t){super(t),this.uuid=Xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new vh().fromJSON(s))}return this}}function gp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Vf(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=yp(i,t,r,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,f=-1/0;for(let u=e;u<s;u+=e){const d=i[u],m=i[u+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Er(r,a,e,o,l,c,0),a}function Vf(i,t,e,n,s){let r;if(s===Lp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=_h(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=_h(a/n|0,i[a],i[a+1],r);return r&&Hs(r,r.next)&&(Tr(r),r=r.next),r}function as(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Hs(e,e.next)||De(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Er(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Tp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?vp(i,n,s,r):xp(i)){t.push(l.i,i.i,c.i),Tr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=_p(as(i),t),Er(i,t,e,n,s,r,2)):a===2&&Mp(i,t,e,n,s,r):Er(as(i),t,e,n,s,r,1);break}}}function xp(i){const t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&rr(s,o,r,l,a,c,m.x,m.y)&&De(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function vp(i,t,e,n){const s=i.prev,r=i,a=i.next;if(De(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),m=Math.min(h,f,u),_=Math.max(o,l,c),g=Math.max(h,f,u),p=Hl(d,m,t,e,n),y=Hl(_,g,t,e,n);let b=i.prevZ,M=i.nextZ;for(;b&&b.z>=p&&M&&M.z<=y;){if(b.x>=d&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&rr(o,h,l,f,c,u,b.x,b.y)&&De(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&rr(o,h,l,f,c,u,M.x,M.y)&&De(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&rr(o,h,l,f,c,u,b.x,b.y)&&De(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&rr(o,h,l,f,c,u,M.x,M.y)&&De(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function _p(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Hs(n,s)&&Xf(n,e,e.next,s)&&wr(n,s)&&wr(s,n)&&(t.push(n.i,e.i,s.i),Tr(e),Tr(e.next),e=i=s),e=e.next}while(e!==i);return as(e)}function Mp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cp(a,o)){let l=qf(a,o);a=as(a,a.next),l=as(l,l.next),Er(a,t,e,n,s,r,0),Er(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function yp(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Vf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Rp(c))}s.sort(bp);for(let r=0;r<s.length;r++)e=Sp(s[r],e);return e}function bp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Sp(i,t){const e=Ep(i,t);if(!e)return t;const n=qf(e,i);return as(n,n.next),as(e,e.next)}function Ep(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Hs(i,e))return e;do{if(Hs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Wf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);wr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&wp(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function wp(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function Tp(i,t,e,n){let s=i;do s.z===0&&(s.z=Hl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ap(s)}function Ap(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Hl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Rp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function rr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Wf(i,t,e,n,s,r,a,o)}function Cp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pp(i,t)&&(wr(i,t)&&wr(t,i)&&Ip(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||Hs(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Hs(i,t){return i.x===t.x&&i.y===t.y}function Xf(i,t,e,n){const s=ha(De(i,t,e)),r=ha(De(i,t,n)),a=ha(De(e,n,i)),o=ha(De(e,n,t));return!!(s!==r&&a!==o||s===0&&ca(i,e,t)||r===0&&ca(i,n,t)||a===0&&ca(e,i,n)||o===0&&ca(e,t,n))}function ca(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ha(i){return i>0?1:i<0?-1:0}function Pp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wr(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function Ip(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function qf(i,t){const e=Gl(i.i,i.x,i.y),n=Gl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _h(i,t,e,n){const s=Gl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Dp{static triangulate(t,e,n=2){return gp(t,e,n)}}class Ai{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ai.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Mh(t),yh(n,t);let a=t.length;e.forEach(Mh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,yh(n,e[l]);const o=Dp.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Mh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Mc extends Ae{constructor(t=new Gf([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Up;let b,M=!1,I,L,z,B;p&&(b=p.getSpacedPoints(h),M=!0,u=!1,I=p.computeFrenetFrames(h,!1),L=new W,z=new W,B=new W),u||(g=0,d=0,m=0,_=0);const S=o.extractPoints(c);let w=S.shape;const x=S.holes;if(!Ai.isClockWise(w)){w=w.reverse();for(let vt=0,ft=x.length;vt<ft;vt++){const ut=x[vt];Ai.isClockWise(ut)&&(x[vt]=ut.reverse())}}function T(vt){const ut=10000000000000001e-36;let ht=vt[0];for(let D=1;D<=vt.length;D++){const $=D%vt.length,X=vt[$],et=X.x-ht.x,st=X.y-ht.y,R=et*et+st*st,E=Math.max(Math.abs(X.x),Math.abs(X.y),Math.abs(ht.x),Math.abs(ht.y)),G=ut*E*E;if(R<=G){vt.splice($,1),D--;continue}ht=X}}T(w),x.forEach(T);const A=x.length,P=w;for(let vt=0;vt<A;vt++){const ft=x[vt];w=w.concat(ft)}function U(vt,ft,ut){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),vt.clone().addScaledVector(ft,ut)}const H=w.length;function k(vt,ft,ut){let ht,D,$;const X=vt.x-ft.x,et=vt.y-ft.y,st=ut.x-vt.x,R=ut.y-vt.y,E=X*X+et*et,G=X*R-et*st;if(Math.abs(G)>Number.EPSILON){const q=Math.sqrt(E),tt=Math.sqrt(st*st+R*R),Y=ft.x-et/q,Mt=ft.y+X/q,ct=ut.x-R/tt,J=ut.y+st/tt,ot=((ct-Y)*R-(J-Mt)*st)/(X*R-et*st);ht=Y+X*ot-vt.x,D=Mt+et*ot-vt.y;const Q=ht*ht+D*D;if(Q<=2)return new It(ht,D);$=Math.sqrt(Q/2)}else{let q=!1;X>Number.EPSILON?st>Number.EPSILON&&(q=!0):X<-Number.EPSILON?st<-Number.EPSILON&&(q=!0):Math.sign(et)===Math.sign(R)&&(q=!0),q?(ht=-et,D=X,$=Math.sqrt(E)):(ht=X,D=et,$=Math.sqrt(E/2))}return new It(ht/$,D/$)}const F=[];for(let vt=0,ft=P.length,ut=ft-1,ht=vt+1;vt<ft;vt++,ut++,ht++)ut===ft&&(ut=0),ht===ft&&(ht=0),F[vt]=k(P[vt],P[ut],P[ht]);const Z=[];let _t,Ut=F.concat();for(let vt=0,ft=A;vt<ft;vt++){const ut=x[vt];_t=[];for(let ht=0,D=ut.length,$=D-1,X=ht+1;ht<D;ht++,$++,X++)$===D&&($=0),X===D&&(X=0),_t[ht]=k(ut[ht],ut[$],ut[X]);Z.push(_t),Ut=Ut.concat(_t)}let Ht;if(g===0)Ht=Ai.triangulateShape(P,x);else{const vt=[],ft=[];for(let ut=0;ut<g;ut++){const ht=ut/g,D=d*Math.cos(ht*Math.PI/2),$=m*Math.sin(ht*Math.PI/2)+_;for(let X=0,et=P.length;X<et;X++){const st=U(P[X],F[X],$);Tt(st.x,st.y,-D),ht===0&&vt.push(st)}for(let X=0,et=A;X<et;X++){const st=x[X];_t=Z[X];const R=[];for(let E=0,G=st.length;E<G;E++){const q=U(st[E],_t[E],$);Tt(q.x,q.y,-D),ht===0&&R.push(q)}ht===0&&ft.push(R)}}Ht=Ai.triangulateShape(vt,ft)}const Jt=Ht.length,Zt=m+_;for(let vt=0;vt<H;vt++){const ft=u?U(w[vt],Ut[vt],Zt):w[vt];M?(z.copy(I.normals[0]).multiplyScalar(ft.x),L.copy(I.binormals[0]).multiplyScalar(ft.y),B.copy(b[0]).add(z).add(L),Tt(B.x,B.y,B.z)):Tt(ft.x,ft.y,0)}for(let vt=1;vt<=h;vt++)for(let ft=0;ft<H;ft++){const ut=u?U(w[ft],Ut[ft],Zt):w[ft];M?(z.copy(I.normals[vt]).multiplyScalar(ut.x),L.copy(I.binormals[vt]).multiplyScalar(ut.y),B.copy(b[vt]).add(z).add(L),Tt(B.x,B.y,B.z)):Tt(ut.x,ut.y,f/h*vt)}for(let vt=g-1;vt>=0;vt--){const ft=vt/g,ut=d*Math.cos(ft*Math.PI/2),ht=m*Math.sin(ft*Math.PI/2)+_;for(let D=0,$=P.length;D<$;D++){const X=U(P[D],F[D],ht);Tt(X.x,X.y,f+ut)}for(let D=0,$=x.length;D<$;D++){const X=x[D];_t=Z[D];for(let et=0,st=X.length;et<st;et++){const R=U(X[et],_t[et],ht);M?Tt(R.x,R.y+b[h-1].y,b[h-1].x+ut):Tt(R.x,R.y,f+ut)}}}at(),pt();function at(){const vt=s.length/3;if(u){let ft=0,ut=H*ft;for(let ht=0;ht<Jt;ht++){const D=Ht[ht];Pt(D[2]+ut,D[1]+ut,D[0]+ut)}ft=h+g*2,ut=H*ft;for(let ht=0;ht<Jt;ht++){const D=Ht[ht];Pt(D[0]+ut,D[1]+ut,D[2]+ut)}}else{for(let ft=0;ft<Jt;ft++){const ut=Ht[ft];Pt(ut[2],ut[1],ut[0])}for(let ft=0;ft<Jt;ft++){const ut=Ht[ft];Pt(ut[0]+H*h,ut[1]+H*h,ut[2]+H*h)}}n.addGroup(vt,s.length/3-vt,0)}function pt(){const vt=s.length/3;let ft=0;gt(P,ft),ft+=P.length;for(let ut=0,ht=x.length;ut<ht;ut++){const D=x[ut];gt(D,ft),ft+=D.length}n.addGroup(vt,s.length/3-vt,1)}function gt(vt,ft){let ut=vt.length;for(;--ut>=0;){const ht=ut;let D=ut-1;D<0&&(D=vt.length-1);for(let $=0,X=h+g*2;$<X;$++){const et=H*$,st=H*($+1),R=ft+ht+et,E=ft+D+et,G=ft+D+st,q=ft+ht+st;Wt(R,E,G,q)}}}function Tt(vt,ft,ut){l.push(vt),l.push(ft),l.push(ut)}function Pt(vt,ft,ut){ee(vt),ee(ft),ee(ut);const ht=s.length/3,D=y.generateTopUV(n,s,ht-3,ht-2,ht-1);O(D[0]),O(D[1]),O(D[2])}function Wt(vt,ft,ut,ht){ee(vt),ee(ft),ee(ht),ee(ft),ee(ut),ee(ht);const D=s.length/3,$=y.generateSideWallUV(n,s,D-6,D-3,D-2,D-1);O($[0]),O($[1]),O($[3]),O($[1]),O($[2]),O($[3])}function ee(vt){s.push(l[vt*3+0]),s.push(l[vt*3+1]),s.push(l[vt*3+2])}function O(vt){r.push(vt.x),r.push(vt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Np(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new kl[s.type]().fromJSON(s)),new Mc(n,t.options)}}const Up={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new It(r,a),new It(o,l),new It(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new It(a,1-l),new It(c,1-f),new It(u,1-m),new It(_,1-p)]:[new It(o,1-l),new It(h,1-f),new It(d,1-m),new It(g,1-p)]}};function Np(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ka extends Ya{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ka(t.radius,t.detail)}}class Za extends Ya{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Za(t.radius,t.detail)}}class Jn extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const y=p*u-a;for(let b=0;b<c;b++){const M=b*f-r;m.push(M,-y,0),_.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const b=y+c*p,M=y+c*(p+1),I=y+1+c*(p+1),L=y+1+c*p;d.push(b,M,L),d.push(M,I,L)}this.setIndex(d),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ce extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new W,u=new W,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const y=[],b=p/n;let M=0;p===0&&a===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){const L=I/e;f.x=-t*Math.cos(s+L*r)*Math.sin(a+b*o),f.y=t*Math.cos(a+b*o),f.z=t*Math.sin(s+L*r)*Math.sin(a+b*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(L+M,1-b),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const b=h[p][y+1],M=h[p][y],I=h[p+1][y],L=h[p+1][y+1];(p!==0||a>0)&&d.push(b,M,L),(p!==n-1||l<Math.PI)&&d.push(M,I,L)}this.setIndex(d),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ce(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class He extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new W,f=new W,u=new W;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const _=m/s*r,g=d/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const _=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,y=(s+1)*d+m;a.push(_,g,y),a.push(g,p,y)}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class yc extends hs{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new kt(16777215),this.specular=new kt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ln extends hs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fp extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zp extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Do={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Op{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Bp=new Op;class bc{constructor(t){this.manager=t!==void 0?t:Bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}bc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Cs=new WeakMap;class kp extends bc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Do.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Cs.get(a);f===void 0&&(f=[],Cs.set(a,f)),f.push({onLoad:e,onError:s})}return a}const o=br("img");function l(){h(),e&&e(this);const f=Cs.get(this)||[];for(let u=0;u<f.length;u++){const d=f[u];d.onLoad&&d.onLoad(this)}Cs.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Do.remove(`image:${t}`);const u=Cs.get(this)||[];for(let d=0;d<u.length;d++){const m=u[d];m.onError&&m.onError(f)}Cs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Do.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class Hp extends bc{constructor(t){super(t)}load(t,e,n,s){const r=new Je,a=new kp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class $f extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Gp extends $f{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Uo=new xe,bh=new W,Sh=new W;class Vp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mc,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;bh.setFromMatrixPosition(t.matrixWorld),e.position.copy(bh),Sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sh),e.updateMatrixWorld(),Uo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Yf extends Df{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Wp extends Vp{constructor(){super(new Yf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xp extends $f{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Wp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class qp extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Eh(i,t,e,n){const s=$p(n);switch(e){case yf:return i*t;case lc:return i*t/s.components*s.byteLength;case cc:return i*t/s.components*s.byteLength;case Sf:return i*t*2/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case bf:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case fc:return i*t*4/s.components*s.byteLength;case ya:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:case dl:return Math.max(i,16)*Math.max(t,8)/4;case hl:case ul:return Math.max(i,8)*Math.max(t,8)/2;case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Il:case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fl:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $p(i){switch(i){case jn:case xf:return{byteLength:1,components:1};case vr:case vf:case Ir:return{byteLength:2,components:1};case ac:case oc:return{byteLength:2,components:4};case ss:case rc:case $n:return{byteLength:4,components:1};case _f:case Mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sc);function Kf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yp(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){const m=f[u],_=f[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){const _=f[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
#endif`,sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vm=`#define PI 3.141592653589793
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
} // validated`,_m=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,km=`uniform bool receiveShadow;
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
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,$m=`struct PhysicalMaterial {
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
}`,Ym=`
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,r0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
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
#endif`,v0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D0=`float getShadowMask() {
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
}`,U0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,O0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`#include <common>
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
}`,eg=`#if DEPTH_PACKING == 3200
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
}`,ng=`#define DISTANCE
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
}`,ig=`#define DISTANCE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,og=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,ug=`#define MATCAP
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
}`,dg=`#define MATCAP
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
}`,pg=`#define NORMAL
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
}`,mg=`#define NORMAL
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
}`,gg=`#define PHONG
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
}`,xg=`#define PHONG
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
}`,vg=`#define STANDARD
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
}`,_g=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,yg=`#define TOON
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
}`,bg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,wg=`uniform vec3 color;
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
}`,Tg=`uniform float rotation;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Kp,alphahash_pars_fragment:Zp,alphamap_fragment:jp,alphamap_pars_fragment:Jp,alphatest_fragment:Qp,alphatest_pars_fragment:tm,aomap_fragment:em,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:sm,begin_vertex:rm,beginnormal_vertex:am,bsdfs:om,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:hm,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:um,clipping_planes_vertex:dm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:xm,common:vm,cube_uv_reflection_fragment:_m,defaultnormal_vertex:Mm,displacementmap_pars_vertex:ym,displacementmap_vertex:bm,emissivemap_fragment:Sm,emissivemap_pars_fragment:Em,colorspace_fragment:wm,colorspace_pars_fragment:Tm,envmap_fragment:Am,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Cm,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Hm,envmap_vertex:Im,fog_vertex:Lm,fog_pars_vertex:Dm,fog_fragment:Um,fog_pars_fragment:Nm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:zm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:Bm,lights_pars_begin:km,lights_toon_fragment:Gm,lights_toon_pars_fragment:Vm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Xm,lights_physical_fragment:qm,lights_physical_pars_fragment:$m,lights_fragment_begin:Ym,lights_fragment_maps:Km,lights_fragment_end:Zm,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:t0,map_fragment:e0,map_pars_fragment:n0,map_particle_fragment:i0,map_particle_pars_fragment:s0,metalnessmap_fragment:r0,metalnessmap_pars_fragment:a0,morphinstance_vertex:o0,morphcolor_vertex:l0,morphnormal_vertex:c0,morphtarget_pars_vertex:h0,morphtarget_vertex:f0,normal_fragment_begin:u0,normal_fragment_maps:d0,normal_pars_fragment:p0,normal_pars_vertex:m0,normal_vertex:g0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:v0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:y0,opaque_fragment:b0,packing:S0,premultiplied_alpha_fragment:E0,project_vertex:w0,dithering_fragment:T0,dithering_pars_fragment:A0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:C0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:I0,shadowmap_vertex:L0,shadowmask_pars_fragment:D0,skinbase_vertex:U0,skinning_pars_vertex:N0,skinning_vertex:F0,skinnormal_vertex:z0,specularmap_fragment:O0,specularmap_pars_fragment:B0,tonemapping_fragment:k0,tonemapping_pars_fragment:H0,transmission_fragment:G0,transmission_pars_fragment:V0,uv_pars_fragment:W0,uv_pars_vertex:X0,uv_vertex:q0,worldpos_vertex:$0,background_vert:Y0,background_frag:K0,backgroundCube_vert:Z0,backgroundCube_frag:j0,cube_vert:J0,cube_frag:Q0,depth_vert:tg,depth_frag:eg,distanceRGBA_vert:ng,distanceRGBA_frag:ig,equirect_vert:sg,equirect_frag:rg,linedashed_vert:ag,linedashed_frag:og,meshbasic_vert:lg,meshbasic_frag:cg,meshlambert_vert:hg,meshlambert_frag:fg,meshmatcap_vert:ug,meshmatcap_frag:dg,meshnormal_vert:pg,meshnormal_frag:mg,meshphong_vert:gg,meshphong_frag:xg,meshphysical_vert:vg,meshphysical_frag:_g,meshtoon_vert:Mg,meshtoon_frag:yg,points_vert:bg,points_frag:Sg,shadow_vert:Eg,shadow_frag:wg,sprite_vert:Tg,sprite_frag:Ag},Dt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Vn={basic:{uniforms:an([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:an([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new kt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:an([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:an([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:an([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new kt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:an([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:an([Dt.points,Dt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:an([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:an([Dt.common,Dt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:an([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:an([Dt.sprite,Dt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:an([Dt.common,Dt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:an([Dt.lights,Dt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Vn.physical={uniforms:an([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const fa={r:0,b:0,g:0},qi=new mn,Rg=new xe;function Cg(i,t,e,n,s,r,a){const o=new kt(0);let l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function _(b){let M=!1;const I=m(b);I===null?p(o,l):I&&I.isColor&&(p(I,1),M=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){const I=m(M);I&&(I.isCubeTexture||I.mapping===$a)?(h===void 0&&(h=new ce(new Pn(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:ks(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,z,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qi.copy(M.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(qi)),h.material.toneMapped=de.getTransfer(I.colorSpace)!==be,(f!==I||u!==I.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=I,u=I.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new ce(new Jn(2,2),new In({name:"BackgroundMaterial",uniforms:ks(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=de.getTransfer(I.colorSpace)!==be,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(f!==I||u!==I.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=I,u=I.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(fa,Lf(i)),n.buffers.color.setClear(fa.r,fa.g,fa.b,M,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:_,addToRenderList:g,dispose:y}}function Pg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(w,x,v,T,A){let P=!1;const U=f(T,v,x);r!==U&&(r=U,c(r.object)),P=d(w,T,v,A),P&&m(w,T,v,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,M(w,x,v,T),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function f(w,x,v){const T=v.wireframe===!0;let A=n[w.id];A===void 0&&(A={},n[w.id]=A);let P=A[x.id];P===void 0&&(P={},A[x.id]=P);let U=P[T];return U===void 0&&(U=u(l()),P[T]=U),U}function u(w){const x=[],v=[],T=[];for(let A=0;A<e;A++)x[A]=0,v[A]=0,T[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:v,attributeDivisors:T,object:w,attributes:{},index:null}}function d(w,x,v,T){const A=r.attributes,P=x.attributes;let U=0;const H=v.getAttributes();for(const k in H)if(H[k].location>=0){const Z=A[k];let _t=P[k];if(_t===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor)),Z===void 0||Z.attribute!==_t||_t&&Z.data!==_t.data)return!0;U++}return r.attributesNum!==U||r.index!==T}function m(w,x,v,T){const A={},P=x.attributes;let U=0;const H=v.getAttributes();for(const k in H)if(H[k].location>=0){let Z=P[k];Z===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor));const _t={};_t.attribute=Z,Z&&Z.data&&(_t.data=Z.data),A[k]=_t,U++}r.attributes=A,r.attributesNum=U,r.index=T}function _(){const w=r.newAttributes;for(let x=0,v=w.length;x<v;x++)w[x]=0}function g(w){p(w,0)}function p(w,x){const v=r.newAttributes,T=r.enabledAttributes,A=r.attributeDivisors;v[w]=1,T[w]===0&&(i.enableVertexAttribArray(w),T[w]=1),A[w]!==x&&(i.vertexAttribDivisor(w,x),A[w]=x)}function y(){const w=r.newAttributes,x=r.enabledAttributes;for(let v=0,T=x.length;v<T;v++)x[v]!==w[v]&&(i.disableVertexAttribArray(v),x[v]=0)}function b(w,x,v,T,A,P,U){U===!0?i.vertexAttribIPointer(w,x,v,A,P):i.vertexAttribPointer(w,x,v,T,A,P)}function M(w,x,v,T){_();const A=T.attributes,P=v.getAttributes(),U=x.defaultAttributeValues;for(const H in P){const k=P[H];if(k.location>=0){let F=A[H];if(F===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(F=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(F=w.instanceColor)),F!==void 0){const Z=F.normalized,_t=F.itemSize,Ut=t.get(F);if(Ut===void 0)continue;const Ht=Ut.buffer,Jt=Ut.type,Zt=Ut.bytesPerElement,at=Jt===i.INT||Jt===i.UNSIGNED_INT||F.gpuType===rc;if(F.isInterleavedBufferAttribute){const pt=F.data,gt=pt.stride,Tt=F.offset;if(pt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<k.locationSize;Pt++)p(k.location+Pt,pt.meshPerAttribute);w.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Pt=0;Pt<k.locationSize;Pt++)g(k.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let Pt=0;Pt<k.locationSize;Pt++)b(k.location+Pt,_t/k.locationSize,Jt,Z,gt*Zt,(Tt+_t/k.locationSize*Pt)*Zt,at)}else{if(F.isInstancedBufferAttribute){for(let pt=0;pt<k.locationSize;pt++)p(k.location+pt,F.meshPerAttribute);w.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let pt=0;pt<k.locationSize;pt++)g(k.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let pt=0;pt<k.locationSize;pt++)b(k.location+pt,_t/k.locationSize,Jt,Z,_t*Zt,_t/k.locationSize*pt*Zt,at)}}else if(U!==void 0){const Z=U[H];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(k.location,Z);break;case 3:i.vertexAttrib3fv(k.location,Z);break;case 4:i.vertexAttrib4fv(k.location,Z);break;default:i.vertexAttrib1fv(k.location,Z)}}}}y()}function I(){B();for(const w in n){const x=n[w];for(const v in x){const T=x[v];for(const A in T)h(T[A].object),delete T[A];delete x[v]}delete n[w]}}function L(w){if(n[w.id]===void 0)return;const x=n[w.id];for(const v in x){const T=x[v];for(const A in T)h(T[A].object),delete T[A];delete x[v]}delete n[w.id]}function z(w){for(const x in n){const v=n[x];if(v[w.id]===void 0)continue;const T=v[w.id];for(const A in T)h(T[A].object),delete T[A];delete v[w.id]}}function B(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:L,releaseStatesOfProgram:z,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function Ig(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_]*u[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Lg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(z){return!(z!==zn&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(z){const B=z===Ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==jn&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==$n&&!B)}function l(z){if(z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:I,maxSamples:L}}function Dg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Yi,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const y=r?0:n,b=y*4;let M=p.clippingState||null;l.value=M,M=h(m,u,b,d);for(let I=0;I!==b;++I)M[I]=e[I];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=d+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,M=d;b!==_;++b,M+=4)a.copy(f[b]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Ug(i){let t=new WeakMap;function e(a,o){return o===ol?a.mapping=zs:o===ll&&(a.mapping=Os),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ol||o===ll)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new $d(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Is=4,wh=[.125,.215,.35,.446,.526,.582],Ji=20,No=new Yf,Th=new kt;let Fo=null,zo=0,Oo=0,Bo=!1;const Ki=(1+Math.sqrt(5))/2,Ps=1/Ki,Ah=[new W(-Ki,Ps,0),new W(Ki,Ps,0),new W(-Ps,0,Ki),new W(Ps,0,Ki),new W(0,Ki,-Ps),new W(0,Ki,Ps),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Ng=new W;class Rh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Ng}=r;Fo=this._renderer.getRenderTarget(),zo=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fo,zo,Oo),this._renderer.xr.enabled=Bo,t.scissorTest=!1,ua(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fo=this._renderer.getRenderTarget(),zo=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:Ir,format:zn,colorSpace:Bs,depthBuffer:!1},s=Ch(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fg(r)),this._blurMaterial=zg(r,t,e)}return s}_compileMaterial(t){const e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,No)}_sceneToCubeUV(t,e,n,s,r){const l=new An(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Th),f.toneMapping=Li,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const _=new sn({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new ce(new Pn,_);let p=!1;const y=t.background;y?y.isColor&&(_.color.copy(y),t.background=null,p=!0):(_.color.copy(Th),p=!0);for(let b=0;b<6;b++){const M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));const I=this._cubeSize;ua(s,M*I,b>2?I:0,I,I),f.setRenderTarget(s),p&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===zs||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ph());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ua(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,No)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ah[(s-r-1)%Ah.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ce(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ji-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Ji;g>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ji}`);const p=[];let y=0;for(let z=0;z<Ji;++z){const B=z/_,S=Math.exp(-B*B/2);p.push(S),z===0?y+=S:z<g&&(y+=2*S)}for(let z=0;z<p.length;z++)p[z]=p[z]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:b}=this;u.dTheta.value=m,u.mipInt.value=b-n;const M=this._sizeLods[s],I=3*M*(s>b-Is?s-b+Is:0),L=4*(this._cubeSize-M);ua(e,I,L,3*M,2*M),l.setRenderTarget(e),l.render(f,No)}}function Fg(i){const t=[],e=[],n=[];let s=i;const r=i-Is+1+wh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Is?l=wh[a-i+Is-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,_=3,g=2,p=1,y=new Float32Array(_*m*d),b=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let L=0;L<d;L++){const z=L%3*2/3-1,B=L>2?0:-1,S=[z,B,0,z+2/3,B,0,z+2/3,B+1,0,z,B,0,z+2/3,B+1,0,z,B+1,0];y.set(S,_*m*L),b.set(u,g*m*L);const w=[L,L,L,L,L,L];M.set(w,p*m*L)}const I=new Ae;I.setAttribute("position",new we(y,_)),I.setAttribute("uv",new we(b,g)),I.setAttribute("faceIndex",new we(M,p)),t.push(I),s>Is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ch(i,t,e){const n=new rs(i,t,e);return n.texture.mapping=$a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ua(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zg(i,t,e){const n=new Float32Array(Ji),s=new W(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Ph(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Ih(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Sc(){return`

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
	`}function Og(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ol||l===ll,h=l===zs||l===Os;if(c||h){let f=t.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Rh(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Rh(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Bg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function kg(i,t,e,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(f){const u=[],d=f.index,m=f.attributes.position;let _=0;if(d!==null){const y=d.array;_=d.version;for(let b=0,M=y.length;b<M;b+=3){const I=y[b+0],L=y[b+1],z=y[b+2];u.push(I,L,L,z,z,I)}}else if(m!==void 0){const y=m.array;_=m.version;for(let b=0,M=y.length/3-1;b<M;b+=3){const I=b+0,L=b+1,z=b+2;u.push(I,L,L,z,z,I)}}else return;const g=new(wf(u)?If:Pf)(u,1);g.version=_;const p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Hg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),e.update(d,n,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function f(u,d,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,_,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*_[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Gg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vg(i,t,e){const n=new WeakMap,s=new Fe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let w=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",w)};var d=w;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;m===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let I=o.attributes.position.count*M,L=1;I>t.maxTextureSize&&(L=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const z=new Float32Array(I*L*4*f),B=new Tf(z,I,L,f);B.type=$n,B.needsUpdate=!0;const S=M*4;for(let x=0;x<f;x++){const v=p[x],T=y[x],A=b[x],P=I*L*4*x;for(let U=0;U<v.count;U++){const H=U*S;m===!0&&(s.fromBufferAttribute(v,U),z[P+H+0]=s.x,z[P+H+1]=s.y,z[P+H+2]=s.z,z[P+H+3]=0),_===!0&&(s.fromBufferAttribute(T,U),z[P+H+4]=s.x,z[P+H+5]=s.y,z[P+H+6]=s.z,z[P+H+7]=0),g===!0&&(s.fromBufferAttribute(A,U),z[P+H+8]=s.x,z[P+H+9]=s.y,z[P+H+10]=s.z,z[P+H+11]=A.itemSize===4?s.w:1)}}u={count:f,texture:B,size:new It(I,L)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Wg(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Zf=new Je,Lh=new Ff(1,1),jf=new Tf,Jf=new Pd,Qf=new Uf,Dh=[],Uh=[],Nh=new Float32Array(16),Fh=new Float32Array(9),zh=new Float32Array(4);function qs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Dh[s];if(r===void 0&&(r=new Float32Array(s),Dh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ja(i,t){let e=Uh[t];e===void 0&&(e=new Int32Array(t),Uh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function $g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function Yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function Kg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),qe(e,n)}}function Zg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Fh.set(n),i.uniformMatrix3fv(this.addr,!1,Fh),qe(e,n)}}function jg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Nh.set(n),i.uniformMatrix4fv(this.addr,!1,Nh),qe(e,n)}}function Jg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function t1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function e1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function n1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function s1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function r1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function a1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lh.compareFunction=Ef,r=Lh):r=Zf,e.setTexture2D(t||r,s)}function o1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jf,s)}function l1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Qf,s)}function c1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jf,s)}function h1(i){switch(i){case 5126:return Xg;case 35664:return qg;case 35665:return $g;case 35666:return Yg;case 35674:return Kg;case 35675:return Zg;case 35676:return jg;case 5124:case 35670:return Jg;case 35667:case 35671:return Qg;case 35668:case 35672:return t1;case 35669:case 35673:return e1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return c1}}function f1(i,t){i.uniform1fv(this.addr,t)}function u1(i,t){const e=qs(t,this.size,2);i.uniform2fv(this.addr,e)}function d1(i,t){const e=qs(t,this.size,3);i.uniform3fv(this.addr,e)}function p1(i,t){const e=qs(t,this.size,4);i.uniform4fv(this.addr,e)}function m1(i,t){const e=qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g1(i,t){const e=qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x1(i,t){const e=qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function v1(i,t){i.uniform1iv(this.addr,t)}function _1(i,t){i.uniform2iv(this.addr,t)}function M1(i,t){i.uniform3iv(this.addr,t)}function y1(i,t){i.uniform4iv(this.addr,t)}function b1(i,t){i.uniform1uiv(this.addr,t)}function S1(i,t){i.uniform2uiv(this.addr,t)}function E1(i,t){i.uniform3uiv(this.addr,t)}function w1(i,t){i.uniform4uiv(this.addr,t)}function T1(i,t,e){const n=this.cache,s=t.length,r=ja(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Zf,r[a])}function A1(i,t,e){const n=this.cache,s=t.length,r=ja(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jf,r[a])}function R1(i,t,e){const n=this.cache,s=t.length,r=ja(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Qf,r[a])}function C1(i,t,e){const n=this.cache,s=t.length,r=ja(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jf,r[a])}function P1(i){switch(i){case 5126:return f1;case 35664:return u1;case 35665:return d1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return x1;case 5124:case 35670:return v1;case 35667:case 35671:return _1;case 35668:case 35672:return M1;case 35669:case 35673:return y1;case 5125:return b1;case 36294:return S1;case 36295:return E1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return C1}}class I1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h1(e.type)}}class L1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P1(e.type)}}class D1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ko=/(\w+)(\])?(\[|\.)?/g;function Oh(i,t){i.seq.push(t),i.map[t.id]=t}function U1(i,t,e){const n=i.name,s=n.length;for(ko.lastIndex=0;;){const r=ko.exec(n),a=ko.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Oh(e,c===void 0?new I1(o,i,t):new L1(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new D1(o),Oh(e,f)),e=f}}}class wa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);U1(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Bh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const N1=37297;let F1=0;function z1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const kh=new te;function O1(i){de._getMatrix(kh,de.workingColorSpace,i);const t=`mat3( ${kh.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Fa:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+z1(i.getShaderSource(t),o)}else return r}function B1(i,t){const e=O1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function k1(i,t){let e;switch(t){case rd:e="Linear";break;case ad:e="Reinhard";break;case od:e="Cineon";break;case ld:e="ACESFilmic";break;case hd:e="AgX";break;case mf:e="Neutral";break;case cd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const da=new W;function H1(){de.getLuminanceCoefficients(da);const i=da.x.toFixed(4),t=da.y.toFixed(4),e=da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function V1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ar(i){return i!==""}function Gh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(X1,$1)}const q1=new Map;function $1(i,t){let e=ne[t];if(e===void 0){const n=q1.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vl(e)}const Y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wh(i){return i.replace(Y1,K1)}function K1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Z1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===df?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function j1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case Os:t="ENVMAP_TYPE_CUBE";break;case $a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Os&&(t="ENVMAP_MODE_REFRACTION"),t}function Q1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qa:t="ENVMAP_BLENDING_MULTIPLY";break;case id:t="ENVMAP_BLENDING_MIX";break;case sd:t="ENVMAP_BLENDING_ADD";break}return t}function tx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ex(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Z1(e),c=j1(e),h=J1(e),f=Q1(e),u=tx(e),d=G1(e),m=V1(r),_=s.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ar).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ar).join(`
`),p.length>0&&(p+=`
`)):(g=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),p=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?ne.tonemapping_pars_fragment:"",e.toneMapping!==Li?k1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,B1("linearToOutputTexel",e.outputColorSpace),H1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),a=Vl(a),a=Gh(a,e),a=Vh(a,e),o=Vl(o),o=Gh(o,e),o=Vh(o,e),a=Wh(a),o=Wh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=y+g+a,M=y+p+o,I=Bh(s,s.VERTEX_SHADER,b),L=Bh(s,s.FRAGMENT_SHADER,M);s.attachShader(_,I),s.attachShader(_,L),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function z(x){if(i.debug.checkShaderErrors){const v=s.getProgramInfoLog(_)||"",T=s.getShaderInfoLog(I)||"",A=s.getShaderInfoLog(L)||"",P=v.trim(),U=T.trim(),H=A.trim();let k=!0,F=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,I,L);else{const Z=Hh(s,I,"vertex"),_t=Hh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+P+`
`+Z+`
`+_t)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||H==="")&&(F=!1);F&&(x.diagnostics={runnable:k,programLog:P,vertexShader:{log:U,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(I),s.deleteShader(L),B=new wa(s,_),S=W1(s,_)}let B;this.getUniforms=function(){return B===void 0&&z(this),B};let S;this.getAttributes=function(){return S===void 0&&z(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,N1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=L,this}let nx=0;class ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new sx(t),e.set(t,n)),n}}class sx{constructor(t){this.id=nx++,this.code=t,this.usedTimes=0}}function rx(i,t,e,n,s,r,a){const o=new Rf,l=new ix,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,w,x,v,T){const A=v.fog,P=T.geometry,U=S.isMeshStandardMaterial?v.environment:null,H=(S.isMeshStandardMaterial?e:t).get(S.envMap||U),k=H&&H.mapping===$a?H.image.height:null,F=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const Z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,_t=Z!==void 0?Z.length:0;let Ut=0;P.morphAttributes.position!==void 0&&(Ut=1),P.morphAttributes.normal!==void 0&&(Ut=2),P.morphAttributes.color!==void 0&&(Ut=3);let Ht,Jt,Zt,at;if(F){const ie=Vn[F];Ht=ie.vertexShader,Jt=ie.fragmentShader}else Ht=S.vertexShader,Jt=S.fragmentShader,l.update(S),Zt=l.getVertexShaderID(S),at=l.getFragmentShaderID(S);const pt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Tt=T.isInstancedMesh===!0,Pt=T.isBatchedMesh===!0,Wt=!!S.map,ee=!!S.matcap,O=!!H,vt=!!S.aoMap,ft=!!S.lightMap,ut=!!S.bumpMap,ht=!!S.normalMap,D=!!S.displacementMap,$=!!S.emissiveMap,X=!!S.metalnessMap,et=!!S.roughnessMap,st=S.anisotropy>0,R=S.clearcoat>0,E=S.dispersion>0,G=S.iridescence>0,q=S.sheen>0,tt=S.transmission>0,Y=st&&!!S.anisotropyMap,Mt=R&&!!S.clearcoatMap,ct=R&&!!S.clearcoatNormalMap,J=R&&!!S.clearcoatRoughnessMap,ot=G&&!!S.iridescenceMap,Q=G&&!!S.iridescenceThicknessMap,lt=q&&!!S.sheenColorMap,Rt=q&&!!S.sheenRoughnessMap,Ct=!!S.specularMap,Et=!!S.specularColorMap,yt=!!S.specularIntensityMap,V=tt&&!!S.transmissionMap,mt=tt&&!!S.thicknessMap,dt=!!S.gradientMap,Lt=!!S.alphaMap,xt=S.alphaTest>0,rt=!!S.alphaHash,Ft=!!S.extensions;let Vt=Li;S.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Vt=i.toneMapping);const he={shaderID:F,shaderType:S.type,shaderName:S.name,vertexShader:Ht,fragmentShader:Jt,defines:S.defines,customVertexShaderID:Zt,customFragmentShaderID:at,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Pt,batchingColor:Pt&&T._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&T.instanceColor!==null,instancingMorph:Tt&&T.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Bs,alphaToCoverage:!!S.alphaToCoverage,map:Wt,matcap:ee,envMap:O,envMapMode:O&&H.mapping,envMapCubeUVHeight:k,aoMap:vt,lightMap:ft,bumpMap:ut,normalMap:ht,displacementMap:u&&D,emissiveMap:$,normalMapObjectSpace:ht&&S.normalMapType===pd,normalMapTangentSpace:ht&&S.normalMapType===uc,metalnessMap:X,roughnessMap:et,anisotropy:st,anisotropyMap:Y,clearcoat:R,clearcoatMap:Mt,clearcoatNormalMap:ct,clearcoatRoughnessMap:J,dispersion:E,iridescence:G,iridescenceMap:ot,iridescenceThicknessMap:Q,sheen:q,sheenColorMap:lt,sheenRoughnessMap:Rt,specularMap:Ct,specularColorMap:Et,specularIntensityMap:yt,transmission:tt,transmissionMap:V,thicknessMap:mt,gradientMap:dt,opaque:S.transparent===!1&&S.blending===Ds&&S.alphaToCoverage===!1,alphaMap:Lt,alphaTest:xt,alphaHash:rt,combine:S.combine,mapUv:Wt&&_(S.map.channel),aoMapUv:vt&&_(S.aoMap.channel),lightMapUv:ft&&_(S.lightMap.channel),bumpMapUv:ut&&_(S.bumpMap.channel),normalMapUv:ht&&_(S.normalMap.channel),displacementMapUv:D&&_(S.displacementMap.channel),emissiveMapUv:$&&_(S.emissiveMap.channel),metalnessMapUv:X&&_(S.metalnessMap.channel),roughnessMapUv:et&&_(S.roughnessMap.channel),anisotropyMapUv:Y&&_(S.anisotropyMap.channel),clearcoatMapUv:Mt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ct&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&_(S.sheenRoughnessMap.channel),specularMapUv:Ct&&_(S.specularMap.channel),specularColorMapUv:Et&&_(S.specularColorMap.channel),specularIntensityMapUv:yt&&_(S.specularIntensityMap.channel),transmissionMapUv:V&&_(S.transmissionMap.channel),thicknessMapUv:mt&&_(S.thicknessMap.channel),alphaMapUv:Lt&&_(S.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ht||st),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!P.attributes.uv&&(Wt||Lt),fog:!!A,useFog:S.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:T.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ut,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Wt&&S.map.isVideoTexture===!0&&de.getTransfer(S.map.colorSpace)===be,decodeVideoTextureEmissive:$&&S.emissiveMap.isVideoTexture===!0&&de.getTransfer(S.emissiveMap.colorSpace)===be,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===en,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ft&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&S.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function p(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const x in S.defines)w.push(x),w.push(S.defines[x]);return S.isRawShaderMaterial===!1&&(y(w,S),b(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function y(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function b(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){const w=m[S.type];let x;if(w){const v=Vn[w];x=Vd.clone(v.uniforms)}else x=S.uniforms;return x}function I(S,w){let x;for(let v=0,T=h.length;v<T;v++){const A=h[v];if(A.cacheKey===w){x=A,++x.usedTimes;break}}return x===void 0&&(x=new ex(i,w,S,r),h.push(x)),x}function L(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function z(S){l.remove(S)}function B(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:I,releaseProgram:L,releaseShaderCache:z,programs:h,dispose:B}}function ax(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ox(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $h(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,d,m,_,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:_,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=_,p.group=g),t++,p}function o(f,u,d,m,_,g){const p=a(f,u,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,m,_,g){const p=a(f,u,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||ox),n.length>1&&n.sort(u||qh),s.length>1&&s.sort(u||qh)}function h(){for(let f=t,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function lx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new $h,i.set(n,[a])):s>=r.length?(a=new $h,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function cx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new kt};break;case"SpotLight":e={position:new W,direction:new W,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function hx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let fx=0;function ux(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dx(i){const t=new cx,e=hx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const s=new W,r=new xe,a=new xe;function o(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,y=0,b=0,M=0,I=0,L=0,z=0;c.sort(ux);for(let S=0,w=c.length;S<w;S++){const x=c[S],v=x.color,T=x.intensity,A=x.distance,P=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)h+=v.r*T,f+=v.g*T,u+=v.b*T;else if(x.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(x.sh.coefficients[U],T);z++}else if(x.isDirectionalLight){const U=t.get(x);if(U.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){const H=x.shadow,k=e.get(x);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=x.shadow.matrix,y++}n.directional[d]=U,d++}else if(x.isSpotLight){const U=t.get(x);U.position.setFromMatrixPosition(x.matrixWorld),U.color.copy(v).multiplyScalar(T),U.distance=A,U.coneCos=Math.cos(x.angle),U.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),U.decay=x.decay,n.spot[_]=U;const H=x.shadow;if(x.map&&(n.spotLightMap[I]=x.map,I++,H.updateMatrices(x),x.castShadow&&L++),n.spotLightMatrix[_]=H.matrix,x.castShadow){const k=e.get(x);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=P,M++}_++}else if(x.isRectAreaLight){const U=t.get(x);U.color.copy(v).multiplyScalar(T),U.halfWidth.set(x.width*.5,0,0),U.halfHeight.set(0,x.height*.5,0),n.rectArea[g]=U,g++}else if(x.isPointLight){const U=t.get(x);if(U.color.copy(x.color).multiplyScalar(x.intensity),U.distance=x.distance,U.decay=x.decay,x.castShadow){const H=x.shadow,k=e.get(x);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,k.shadowCameraNear=H.camera.near,k.shadowCameraFar=H.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=P,n.pointShadowMatrix[m]=x.shadow.matrix,b++}n.point[m]=U,m++}else if(x.isHemisphereLight){const U=t.get(x);U.skyColor.copy(x.color).multiplyScalar(T),U.groundColor.copy(x.groundColor).multiplyScalar(T),n.hemi[p]=U,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const B=n.hash;(B.directionalLength!==d||B.pointLength!==m||B.spotLength!==_||B.rectAreaLength!==g||B.hemiLength!==p||B.numDirectionalShadows!==y||B.numPointShadows!==b||B.numSpotShadows!==M||B.numSpotMaps!==I||B.numLightProbes!==z)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+I-L,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=z,B.directionalLength=d,B.pointLength=m,B.spotLength=_,B.rectAreaLength=g,B.hemiLength=p,B.numDirectionalShadows=y,B.numPointShadows=b,B.numSpotShadows=M,B.numSpotMaps=I,B.numLightProbes=z,n.version=fx++)}function l(c,h){let f=0,u=0,d=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const b=c[p];if(b.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(b.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(b.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function Yh(i){const t=new dx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function px(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Yh(i),t.set(s,[o])):r>=a.length?(o=new Yh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gx=`uniform sampler2D shadow_pass;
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
}`;function xx(i,t,e){let n=new mc;const s=new It,r=new It,a=new Fe,o=new Fp({depthPacking:dd}),l=new zp,c={},h=e.maxTextureSize,f={[Fi]:cn,[cn]:Fi,[en]:en},u=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:mx,fragmentShader:gx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ae;m.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ce(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=df;let p=this.type;this.render=function(L,z,B){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;const S=i.getRenderTarget(),w=i.getActiveCubeFace(),x=i.getActiveMipmapLevel(),v=i.state;v.setBlending(Ii),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);const T=p!==oi&&this.type===oi,A=p===oi&&this.type!==oi;for(let P=0,U=L.length;P<U;P++){const H=L[P],k=H.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const F=k.getFrameExtents();if(s.multiply(F),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,k.mapSize.y=r.y)),k.map===null||T===!0||A===!0){const _t=this.type!==oi?{minFilter:yn,magFilter:yn}:{};k.map!==null&&k.map.dispose(),k.map=new rs(s.x,s.y,_t),k.map.texture.name=H.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const Z=k.getViewportCount();for(let _t=0;_t<Z;_t++){const Ut=k.getViewport(_t);a.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),v.viewport(a),k.updateMatrices(H,_t),n=k.getFrustum(),M(z,B,k.camera,H,this.type)}k.isPointLightShadow!==!0&&this.type===oi&&y(k,B),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,w,x)};function y(L,z){const B=t.update(_);u.defines.VSM_SAMPLES!==L.blurSamples&&(u.defines.VSM_SAMPLES=L.blurSamples,d.defines.VSM_SAMPLES=L.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new rs(s.x,s.y)),u.uniforms.shadow_pass.value=L.map.texture,u.uniforms.resolution.value=L.mapSize,u.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(z,null,B,u,_,null),d.uniforms.shadow_pass.value=L.mapPass.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(z,null,B,d,_,null)}function b(L,z,B,S){let w=null;const x=B.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(x!==void 0)w=x;else if(w=B.isPointLight===!0?l:o,i.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const v=w.uuid,T=z.uuid;let A=c[v];A===void 0&&(A={},c[v]=A);let P=A[T];P===void 0&&(P=w.clone(),A[T]=P,z.addEventListener("dispose",I)),w=P}if(w.visible=z.visible,w.wireframe=z.wireframe,S===oi?w.side=z.shadowSide!==null?z.shadowSide:z.side:w.side=z.shadowSide!==null?z.shadowSide:f[z.side],w.alphaMap=z.alphaMap,w.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,w.map=z.map,w.clipShadows=z.clipShadows,w.clippingPlanes=z.clippingPlanes,w.clipIntersection=z.clipIntersection,w.displacementMap=z.displacementMap,w.displacementScale=z.displacementScale,w.displacementBias=z.displacementBias,w.wireframeLinewidth=z.wireframeLinewidth,w.linewidth=z.linewidth,B.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const v=i.properties.get(w);v.light=B}return w}function M(L,z,B,S,w){if(L.visible===!1)return;if(L.layers.test(z.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&w===oi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,L.matrixWorld);const T=t.update(L),A=L.material;if(Array.isArray(A)){const P=T.groups;for(let U=0,H=P.length;U<H;U++){const k=P[U],F=A[k.materialIndex];if(F&&F.visible){const Z=b(L,F,S,w);L.onBeforeShadow(i,L,z,B,T,Z,k),i.renderBufferDirect(B,null,T,Z,L,k),L.onAfterShadow(i,L,z,B,T,Z,k)}}}else if(A.visible){const P=b(L,A,S,w);L.onBeforeShadow(i,L,z,B,T,P,null),i.renderBufferDirect(B,null,T,P,L,null),L.onAfterShadow(i,L,z,B,T,P,null)}}const v=L.children;for(let T=0,A=v.length;T<A;T++)M(v[T],z,B,S,w)}function I(L){L.target.removeEventListener("dispose",I);for(const B in c){const S=c[B],w=L.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const vx={[tl]:el,[nl]:rl,[il]:al,[Fs]:sl,[el]:tl,[rl]:nl,[al]:il,[sl]:Fs};function _x(i,t){function e(){let V=!1;const mt=new Fe;let dt=null;const Lt=new Fe(0,0,0,0);return{setMask:function(xt){dt!==xt&&!V&&(i.colorMask(xt,xt,xt,xt),dt=xt)},setLocked:function(xt){V=xt},setClear:function(xt,rt,Ft,Vt,he){he===!0&&(xt*=Vt,rt*=Vt,Ft*=Vt),mt.set(xt,rt,Ft,Vt),Lt.equals(mt)===!1&&(i.clearColor(xt,rt,Ft,Vt),Lt.copy(mt))},reset:function(){V=!1,dt=null,Lt.set(-1,0,0,0)}}}function n(){let V=!1,mt=!1,dt=null,Lt=null,xt=null;return{setReversed:function(rt){if(mt!==rt){const Ft=t.get("EXT_clip_control");rt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),mt=rt;const Vt=xt;xt=null,this.setClear(Vt)}},getReversed:function(){return mt},setTest:function(rt){rt?pt(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(rt){dt!==rt&&!V&&(i.depthMask(rt),dt=rt)},setFunc:function(rt){if(mt&&(rt=vx[rt]),Lt!==rt){switch(rt){case tl:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=rt}},setLocked:function(rt){V=rt},setClear:function(rt){xt!==rt&&(mt&&(rt=1-rt),i.clearDepth(rt),xt=rt)},reset:function(){V=!1,dt=null,Lt=null,xt=null,mt=!1}}}function s(){let V=!1,mt=null,dt=null,Lt=null,xt=null,rt=null,Ft=null,Vt=null,he=null;return{setTest:function(ie){V||(ie?pt(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(ie){mt!==ie&&!V&&(i.stencilMask(ie),mt=ie)},setFunc:function(ie,bn,Ue){(dt!==ie||Lt!==bn||xt!==Ue)&&(i.stencilFunc(ie,bn,Ue),dt=ie,Lt=bn,xt=Ue)},setOp:function(ie,bn,Ue){(rt!==ie||Ft!==bn||Vt!==Ue)&&(i.stencilOp(ie,bn,Ue),rt=ie,Ft=bn,Vt=Ue)},setLocked:function(ie){V=ie},setClear:function(ie){he!==ie&&(i.clearStencil(ie),he=ie)},reset:function(){V=!1,mt=null,dt=null,Lt=null,xt=null,rt=null,Ft=null,Vt=null,he=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,d=[],m=null,_=!1,g=null,p=null,y=null,b=null,M=null,I=null,L=null,z=new kt(0,0,0),B=0,S=!1,w=null,x=null,v=null,T=null,A=null;const P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,H=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=H>=2);let F=null,Z={};const _t=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),Ht=new Fe().fromArray(_t),Jt=new Fe().fromArray(Ut);function Zt(V,mt,dt,Lt){const xt=new Uint8Array(4),rt=i.createTexture();i.bindTexture(V,rt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<dt;Ft++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(mt+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return rt}const at={};at[i.TEXTURE_2D]=Zt(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=Zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=Zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=Zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Fs),ut(!1),ht(Vc),pt(i.CULL_FACE),vt(Ii);function pt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function gt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Tt(V,mt){return f[V]!==mt?(i.bindFramebuffer(V,mt),f[V]=mt,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=mt),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Pt(V,mt){let dt=d,Lt=!1;if(V){dt=u.get(mt),dt===void 0&&(dt=[],u.set(mt,dt));const xt=V.textures;if(dt.length!==xt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,Ft=xt.length;rt<Ft;rt++)dt[rt]=i.COLOR_ATTACHMENT0+rt;dt.length=xt.length,Lt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(dt)}function Wt(V){return m!==V?(i.useProgram(V),m=V,!0):!1}const ee={[ji]:i.FUNC_ADD,[ku]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};ee[Gu]=i.MIN,ee[Vu]=i.MAX;const O={[Wu]:i.ZERO,[Xu]:i.ONE,[qu]:i.SRC_COLOR,[Jo]:i.SRC_ALPHA,[Ju]:i.SRC_ALPHA_SATURATE,[Zu]:i.DST_COLOR,[Yu]:i.DST_ALPHA,[$u]:i.ONE_MINUS_SRC_COLOR,[Qo]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[Qu]:i.CONSTANT_COLOR,[td]:i.ONE_MINUS_CONSTANT_COLOR,[ed]:i.CONSTANT_ALPHA,[nd]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(V,mt,dt,Lt,xt,rt,Ft,Vt,he,ie){if(V===Ii){_===!0&&(gt(i.BLEND),_=!1);return}if(_===!1&&(pt(i.BLEND),_=!0),V!==Bu){if(V!==g||ie!==S){if((p!==ji||M!==ji)&&(i.blendEquation(i.FUNC_ADD),p=ji,M=ji),ie)switch(V){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jo:i.blendFunc(i.ONE,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,b=null,I=null,L=null,z.set(0,0,0),B=0,g=V,S=ie}return}xt=xt||mt,rt=rt||dt,Ft=Ft||Lt,(mt!==p||xt!==M)&&(i.blendEquationSeparate(ee[mt],ee[xt]),p=mt,M=xt),(dt!==y||Lt!==b||rt!==I||Ft!==L)&&(i.blendFuncSeparate(O[dt],O[Lt],O[rt],O[Ft]),y=dt,b=Lt,I=rt,L=Ft),(Vt.equals(z)===!1||he!==B)&&(i.blendColor(Vt.r,Vt.g,Vt.b,he),z.copy(Vt),B=he),g=V,S=!1}function ft(V,mt){V.side===en?gt(i.CULL_FACE):pt(i.CULL_FACE);let dt=V.side===cn;mt&&(dt=!dt),ut(dt),V.blending===Ds&&V.transparent===!1?vt(Ii):vt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);const Lt=V.stencilWrite;o.setTest(Lt),Lt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),$(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(V){w!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),w=V)}function ht(V){V!==zu?(pt(i.CULL_FACE),V!==x&&(V===Vc?i.cullFace(i.BACK):V===Ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),x=V}function D(V){V!==v&&(U&&i.lineWidth(V),v=V)}function $(V,mt,dt){V?(pt(i.POLYGON_OFFSET_FILL),(T!==mt||A!==dt)&&(i.polygonOffset(mt,dt),T=mt,A=dt)):gt(i.POLYGON_OFFSET_FILL)}function X(V){V?pt(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function et(V){V===void 0&&(V=i.TEXTURE0+P-1),F!==V&&(i.activeTexture(V),F=V)}function st(V,mt,dt){dt===void 0&&(F===null?dt=i.TEXTURE0+P-1:dt=F);let Lt=Z[dt];Lt===void 0&&(Lt={type:void 0,texture:void 0},Z[dt]=Lt),(Lt.type!==V||Lt.texture!==mt)&&(F!==dt&&(i.activeTexture(dt),F=dt),i.bindTexture(V,mt||at[V]),Lt.type=V,Lt.texture=mt)}function R(){const V=Z[F];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function tt(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ot(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(V){Ht.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ht.copy(V))}function Rt(V){Jt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Jt.copy(V))}function Ct(V,mt){let dt=c.get(mt);dt===void 0&&(dt=new WeakMap,c.set(mt,dt));let Lt=dt.get(V);Lt===void 0&&(Lt=i.getUniformBlockIndex(mt,V.name),dt.set(V,Lt))}function Et(V,mt){const Lt=c.get(mt).get(V);l.get(mt)!==Lt&&(i.uniformBlockBinding(mt,Lt,V.__bindingPointIndex),l.set(mt,Lt))}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},F=null,Z={},f={},u=new WeakMap,d=[],m=null,_=!1,g=null,p=null,y=null,b=null,M=null,I=null,L=null,z=new kt(0,0,0),B=0,S=!1,w=null,x=null,v=null,T=null,A=null,Ht.set(0,0,i.canvas.width,i.canvas.height),Jt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:gt,bindFramebuffer:Tt,drawBuffers:Pt,useProgram:Wt,setBlending:vt,setMaterial:ft,setFlipSided:ut,setCullFace:ht,setLineWidth:D,setPolygonOffset:$,setScissorTest:X,activeTexture:et,bindTexture:st,unbindTexture:R,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:ot,texImage3D:Q,updateUBOMapping:Ct,uniformBlockBinding:Et,texStorage2D:ct,texStorage3D:J,texSubImage2D:q,texSubImage3D:tt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Mt,scissor:lt,viewport:Rt,reset:yt}}function Mx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,E){return d?new OffscreenCanvas(R,E):br("canvas")}function _(R,E,G){let q=1;const tt=st(R);if((tt.width>G||tt.height>G)&&(q=G/Math.max(tt.width,tt.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Y=Math.floor(q*tt.width),Mt=Math.floor(q*tt.height);f===void 0&&(f=m(Y,Mt));const ct=E?m(Y,Mt):f;return ct.width=Y,ct.height=Mt,ct.getContext("2d").drawImage(R,0,0,Y,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+Mt+")."),ct}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,E,G,q,tt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=E;if(E===i.RED&&(G===i.FLOAT&&(Y=i.R32F),G===i.HALF_FLOAT&&(Y=i.R16F),G===i.UNSIGNED_BYTE&&(Y=i.R8)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.R8UI),G===i.UNSIGNED_SHORT&&(Y=i.R16UI),G===i.UNSIGNED_INT&&(Y=i.R32UI),G===i.BYTE&&(Y=i.R8I),G===i.SHORT&&(Y=i.R16I),G===i.INT&&(Y=i.R32I)),E===i.RG&&(G===i.FLOAT&&(Y=i.RG32F),G===i.HALF_FLOAT&&(Y=i.RG16F),G===i.UNSIGNED_BYTE&&(Y=i.RG8)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RG8UI),G===i.UNSIGNED_SHORT&&(Y=i.RG16UI),G===i.UNSIGNED_INT&&(Y=i.RG32UI),G===i.BYTE&&(Y=i.RG8I),G===i.SHORT&&(Y=i.RG16I),G===i.INT&&(Y=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),G===i.UNSIGNED_INT&&(Y=i.RGB32UI),G===i.BYTE&&(Y=i.RGB8I),G===i.SHORT&&(Y=i.RGB16I),G===i.INT&&(Y=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),G===i.UNSIGNED_INT&&(Y=i.RGBA32UI),G===i.BYTE&&(Y=i.RGBA8I),G===i.SHORT&&(Y=i.RGBA16I),G===i.INT&&(Y=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),E===i.RGBA){const Mt=tt?Fa:de.getTransfer(q);G===i.FLOAT&&(Y=i.RGBA32F),G===i.HALF_FLOAT&&(Y=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Y=Mt===be?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(R,E){let G;return R?E===null||E===ss||E===_r?G=i.DEPTH24_STENCIL8:E===$n?G=i.DEPTH32F_STENCIL8:E===vr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ss||E===_r?G=i.DEPTH_COMPONENT24:E===$n?G=i.DEPTH_COMPONENT32F:E===vr&&(G=i.DEPTH_COMPONENT16),G}function I(R,E){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==yn&&R.minFilter!==qn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function L(R){const E=R.target;E.removeEventListener("dispose",L),B(E),E.isVideoTexture&&h.delete(E)}function z(R){const E=R.target;E.removeEventListener("dispose",z),w(E)}function B(R){const E=n.get(R);if(E.__webglInit===void 0)return;const G=R.source,q=u.get(G);if(q){const tt=q[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(R),Object.keys(q).length===0&&u.delete(G)}n.remove(R)}function S(R){const E=n.get(R);i.deleteTexture(E.__webglTexture);const G=R.source,q=u.get(G);delete q[E.__cacheKey],a.memory.textures--}function w(R){const E=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let tt=0;tt<E.__webglFramebuffer[q].length;tt++)i.deleteFramebuffer(E.__webglFramebuffer[q][tt]);else i.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)i.deleteFramebuffer(E.__webglFramebuffer[q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const G=R.textures;for(let q=0,tt=G.length;q<tt;q++){const Y=n.get(G[q]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(G[q])}n.remove(R)}let x=0;function v(){x=0}function T(){const R=x;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),x+=1,R}function A(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function P(R,E){const G=n.get(R);if(R.isVideoTexture&&X(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){const q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{at(G,R,E);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function U(R,E){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){at(G,R,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function H(R,E){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){at(G,R,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function k(R,E){const G=n.get(R);if(R.version>0&&G.__version!==R.version){pt(G,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}const F={[Na]:i.REPEAT,[ts]:i.CLAMP_TO_EDGE,[cl]:i.MIRRORED_REPEAT},Z={[yn]:i.NEAREST,[fd]:i.NEAREST_MIPMAP_NEAREST,[Hr]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[so]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},_t={[md]:i.NEVER,[yd]:i.ALWAYS,[gd]:i.LESS,[Ef]:i.LEQUAL,[xd]:i.EQUAL,[Md]:i.GEQUAL,[vd]:i.GREATER,[_d]:i.NOTEQUAL};function Ut(R,E){if(E.type===$n&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===qn||E.magFilter===so||E.magFilter===Hr||E.magFilter===es||E.minFilter===qn||E.minFilter===so||E.minFilter===Hr||E.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,F[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,F[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,F[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Z[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Z[E.minFilter]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,_t[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===yn||E.minFilter!==Hr&&E.minFilter!==es||E.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ht(R,E){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",L));const q=E.source;let tt=u.get(q);tt===void 0&&(tt={},u.set(q,tt));const Y=A(E);if(Y!==R.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[Y].usedTimes++;const Mt=tt[R.__cacheKey];Mt!==void 0&&(tt[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(E)),R.__cacheKey=Y,R.__webglTexture=tt[Y].texture}return G}function Jt(R,E,G){return Math.floor(Math.floor(R/G)/E)}function Zt(R,E,G,q){const Y=R.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,q,E.data);else{Y.sort((Q,lt)=>Q.start-lt.start);let Mt=0;for(let Q=1;Q<Y.length;Q++){const lt=Y[Mt],Rt=Y[Q],Ct=lt.start+lt.count,Et=Jt(Rt.start,E.width,4),yt=Jt(lt.start,E.width,4);Rt.start<=Ct+1&&Et===yt&&Jt(Rt.start+Rt.count-1,E.width,4)===Et?lt.count=Math.max(lt.count,Rt.start+Rt.count-lt.start):(++Mt,Y[Mt]=Rt)}Y.length=Mt+1;const ct=i.getParameter(i.UNPACK_ROW_LENGTH),J=i.getParameter(i.UNPACK_SKIP_PIXELS),ot=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Q=0,lt=Y.length;Q<lt;Q++){const Rt=Y[Q],Ct=Math.floor(Rt.start/4),Et=Math.ceil(Rt.count/4),yt=Ct%E.width,V=Math.floor(Ct/E.width),mt=Et,dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,yt,V,mt,dt,G,q,E.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,J),i.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function at(R,E,G){let q=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=i.TEXTURE_3D);const tt=Ht(R,E),Y=E.source;e.bindTexture(q,R.__webglTexture,i.TEXTURE0+G);const Mt=n.get(Y);if(Y.version!==Mt.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);const ct=de.getPrimaries(de.workingColorSpace),J=E.colorSpace===ui?null:de.getPrimaries(E.colorSpace),ot=E.colorSpace===ui||ct===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Q=_(E.image,!1,s.maxTextureSize);Q=et(E,Q);const lt=r.convert(E.format,E.colorSpace),Rt=r.convert(E.type);let Ct=b(E.internalFormat,lt,Rt,E.colorSpace,E.isVideoTexture);Ut(q,E);let Et;const yt=E.mipmaps,V=E.isVideoTexture!==!0,mt=Mt.__version===void 0||tt===!0,dt=Y.dataReady,Lt=I(E,Q);if(E.isDepthTexture)Ct=M(E.format===yr,E.type),mt&&(V?e.texStorage2D(i.TEXTURE_2D,1,Ct,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,Ct,Q.width,Q.height,0,lt,Rt,null));else if(E.isDataTexture)if(yt.length>0){V&&mt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ct,yt[0].width,yt[0].height);for(let xt=0,rt=yt.length;xt<rt;xt++)Et=yt[xt],V?dt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Et.width,Et.height,lt,Rt,Et.data):e.texImage2D(i.TEXTURE_2D,xt,Ct,Et.width,Et.height,0,lt,Rt,Et.data);E.generateMipmaps=!1}else V?(mt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ct,Q.width,Q.height),dt&&Zt(E,Q,lt,Rt)):e.texImage2D(i.TEXTURE_2D,0,Ct,Q.width,Q.height,0,lt,Rt,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){V&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ct,yt[0].width,yt[0].height,Q.depth);for(let xt=0,rt=yt.length;xt<rt;xt++)if(Et=yt[xt],E.format!==zn)if(lt!==null)if(V){if(dt)if(E.layerUpdates.size>0){const Ft=Eh(Et.width,Et.height,E.format,E.type);for(const Vt of E.layerUpdates){const he=Et.data.subarray(Vt*Ft/Et.data.BYTES_PER_ELEMENT,(Vt+1)*Ft/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Vt,Et.width,Et.height,1,lt,he)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Et.width,Et.height,Q.depth,lt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Ct,Et.width,Et.height,Q.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Et.width,Et.height,Q.depth,lt,Rt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Ct,Et.width,Et.height,Q.depth,0,lt,Rt,Et.data)}else{V&&mt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ct,yt[0].width,yt[0].height);for(let xt=0,rt=yt.length;xt<rt;xt++)Et=yt[xt],E.format!==zn?lt!==null?V?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,Et.width,Et.height,lt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Ct,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?dt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Et.width,Et.height,lt,Rt,Et.data):e.texImage2D(i.TEXTURE_2D,xt,Ct,Et.width,Et.height,0,lt,Rt,Et.data)}else if(E.isDataArrayTexture)if(V){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ct,Q.width,Q.height,Q.depth),dt)if(E.layerUpdates.size>0){const xt=Eh(Q.width,Q.height,E.format,E.type);for(const rt of E.layerUpdates){const Ft=Q.data.subarray(rt*xt/Q.data.BYTES_PER_ELEMENT,(rt+1)*xt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,Q.width,Q.height,1,lt,Rt,Ft)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,lt,Rt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,Q.width,Q.height,Q.depth,0,lt,Rt,Q.data);else if(E.isData3DTexture)V?(mt&&e.texStorage3D(i.TEXTURE_3D,Lt,Ct,Q.width,Q.height,Q.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,lt,Rt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,Q.width,Q.height,Q.depth,0,lt,Rt,Q.data);else if(E.isFramebufferTexture){if(mt)if(V)e.texStorage2D(i.TEXTURE_2D,Lt,Ct,Q.width,Q.height);else{let xt=Q.width,rt=Q.height;for(let Ft=0;Ft<Lt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,Ct,xt,rt,0,lt,Rt,null),xt>>=1,rt>>=1}}else if(yt.length>0){if(V&&mt){const xt=st(yt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Ct,xt.width,xt.height)}for(let xt=0,rt=yt.length;xt<rt;xt++)Et=yt[xt],V?dt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,lt,Rt,Et):e.texImage2D(i.TEXTURE_2D,xt,Ct,lt,Rt,Et);E.generateMipmaps=!1}else if(V){if(mt){const xt=st(Q);e.texStorage2D(i.TEXTURE_2D,Lt,Ct,xt.width,xt.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,Rt,Q)}else e.texImage2D(i.TEXTURE_2D,0,Ct,lt,Rt,Q);g(E)&&p(q),Mt.__version=Y.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function pt(R,E,G){if(E.image.length!==6)return;const q=Ht(R,E),tt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);const Y=n.get(tt);if(tt.version!==Y.__version||q===!0){e.activeTexture(i.TEXTURE0+G);const Mt=de.getPrimaries(de.workingColorSpace),ct=E.colorSpace===ui?null:de.getPrimaries(E.colorSpace),J=E.colorSpace===ui||Mt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ot=E.isCompressedTexture||E.image[0].isCompressedTexture,Q=E.image[0]&&E.image[0].isDataTexture,lt=[];for(let rt=0;rt<6;rt++)!ot&&!Q?lt[rt]=_(E.image[rt],!0,s.maxCubemapSize):lt[rt]=Q?E.image[rt].image:E.image[rt],lt[rt]=et(E,lt[rt]);const Rt=lt[0],Ct=r.convert(E.format,E.colorSpace),Et=r.convert(E.type),yt=b(E.internalFormat,Ct,Et,E.colorSpace),V=E.isVideoTexture!==!0,mt=Y.__version===void 0||q===!0,dt=tt.dataReady;let Lt=I(E,Rt);Ut(i.TEXTURE_CUBE_MAP,E);let xt;if(ot){V&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,yt,Rt.width,Rt.height);for(let rt=0;rt<6;rt++){xt=lt[rt].mipmaps;for(let Ft=0;Ft<xt.length;Ft++){const Vt=xt[Ft];E.format!==zn?Ct!==null?V?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,0,0,Vt.width,Vt.height,Ct,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,yt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,0,0,Vt.width,Vt.height,Ct,Et,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,yt,Vt.width,Vt.height,0,Ct,Et,Vt.data)}}}else{if(xt=E.mipmaps,V&&mt){xt.length>0&&Lt++;const rt=st(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,yt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Q){V?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,lt[rt].width,lt[rt].height,Ct,Et,lt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,yt,lt[rt].width,lt[rt].height,0,Ct,Et,lt[rt].data);for(let Ft=0;Ft<xt.length;Ft++){const he=xt[Ft].image[rt].image;V?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,0,0,he.width,he.height,Ct,Et,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,yt,he.width,he.height,0,Ct,Et,he.data)}}else{V?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ct,Et,lt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,yt,Ct,Et,lt[rt]);for(let Ft=0;Ft<xt.length;Ft++){const Vt=xt[Ft];V?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,0,0,Ct,Et,Vt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,yt,Ct,Et,Vt.image[rt])}}}g(E)&&p(i.TEXTURE_CUBE_MAP),Y.__version=tt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function gt(R,E,G,q,tt,Y){const Mt=r.convert(G.format,G.colorSpace),ct=r.convert(G.type),J=b(G.internalFormat,Mt,ct,G.colorSpace),ot=n.get(E),Q=n.get(G);if(Q.__renderTarget=E,!ot.__hasExternalTextures){const lt=Math.max(1,E.width>>Y),Rt=Math.max(1,E.height>>Y);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,J,lt,Rt,E.depth,0,Mt,ct,null):e.texImage2D(tt,Y,J,lt,Rt,0,Mt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),$(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,tt,Q.__webglTexture,0,D(E)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,tt,Q.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(R,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){const q=E.depthTexture,tt=q&&q.isDepthTexture?q.type:null,Y=M(E.stencilBuffer,tt),Mt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=D(E);$(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,Y,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,Y,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Y,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,R)}else{const q=E.textures;for(let tt=0;tt<q.length;tt++){const Y=q[tt],Mt=r.convert(Y.format,Y.colorSpace),ct=r.convert(Y.type),J=b(Y.internalFormat,Mt,ct,Y.colorSpace),ot=D(E);G&&$(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,J,E.width,E.height):$(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,J,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,J,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(E.depthTexture);q.__renderTarget=E,(!q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),P(E.depthTexture,0);const tt=q.__webglTexture,Y=D(E);if(E.depthTexture.format===Mr)$(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(E.depthTexture.format===yr)$(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Wt(R){const E=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const q=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){const tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",tt)};q.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=q}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const q=R.texture.mipmaps;q&&q.length>0?Pt(E.__webglFramebuffer[0],R):Pt(E.__webglFramebuffer,R)}else if(G){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=i.createRenderbuffer(),Tt(E.__webglDepthbuffer[q],R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}else{const q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Tt(E.__webglDepthbuffer,R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(R,E,G){const q=n.get(R);E!==void 0&&gt(q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Wt(R)}function O(R){const E=R.texture,G=n.get(R),q=n.get(E);R.addEventListener("dispose",z);const tt=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Mt=tt.length>1;if(Mt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=E.version,a.memory.textures++),Y){G.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[ct]=[];for(let J=0;J<E.mipmaps.length;J++)G.__webglFramebuffer[ct][J]=i.createFramebuffer()}else G.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let ct=0;ct<E.mipmaps.length;ct++)G.__webglFramebuffer[ct]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ct=0,J=tt.length;ct<J;ct++){const ot=n.get(tt[ct]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&$(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){const J=tt[ct];G.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ct]);const ot=r.convert(J.format,J.colorSpace),Q=r.convert(J.type),lt=b(J.internalFormat,ot,Q,J.colorSpace,R.isXRRenderTarget===!0),Rt=D(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,lt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,G.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,E);for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)gt(G.__webglFramebuffer[ct][J],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,J);else gt(G.__webglFramebuffer[ct],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ct=0,J=tt.length;ct<J;ct++){const ot=tt[ct],Q=n.get(ot);let lt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Q.__webglTexture),Ut(lt,ot),gt(G.__webglFramebuffer,R,ot,i.COLOR_ATTACHMENT0+ct,lt,0),g(ot)&&p(lt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ct=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,q.__webglTexture),Ut(ct,E),E.mipmaps&&E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)gt(G.__webglFramebuffer[J],R,E,i.COLOR_ATTACHMENT0,ct,J);else gt(G.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,ct,0);g(E)&&p(ct),e.unbindTexture()}R.depthBuffer&&Wt(R)}function vt(R){const E=R.textures;for(let G=0,q=E.length;G<q;G++){const tt=E[G];if(g(tt)){const Y=y(R),Mt=n.get(tt).__webglTexture;e.bindTexture(Y,Mt),p(Y),e.unbindTexture()}}}const ft=[],ut=[];function ht(R){if(R.samples>0){if($(R)===!1){const E=R.textures,G=R.width,q=R.height;let tt=i.COLOR_BUFFER_BIT;const Y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(R),ct=E.length>1;if(ct)for(let ot=0;ot<E.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);const J=R.texture.mipmaps;J&&J.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let ot=0;ot<E.length;ot++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[ot]);const Q=n.get(E[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,G,q,0,0,G,q,tt,i.NEAREST),l===!0&&(ft.length=0,ut.length=0,ft.push(i.COLOR_ATTACHMENT0+ot),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ft.push(Y),ut.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let ot=0;ot<E.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[ot]);const Q=n.get(E[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function D(R){return Math.min(s.maxSamples,R.samples)}function $(R){const E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function X(R){const E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function et(R,E){const G=R.colorSpace,q=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Bs&&G!==ui&&(de.getTransfer(G)===be?(q!==zn||tt!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function st(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=v,this.setTexture2D=P,this.setTexture2DArray=U,this.setTexture3D=H,this.setTextureCube=k,this.rebindTextures=ee,this.setupRenderTarget=O,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=$}function yx(i,t){function e(n,s=ui){let r;const a=de.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_f)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xf)return i.BYTE;if(n===vf)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===ss)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Ir)return i.HALF_FLOAT;if(n===yf)return i.ALPHA;if(n===bf)return i.RGB;if(n===zn)return i.RGBA;if(n===Mr)return i.DEPTH_COMPONENT;if(n===yr)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===Sf)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===ya||n===ba||n===Sa||n===Ea)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===fl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xl||n===vl||n===_l||n===Ml||n===yl||n===bl||n===Sl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Ll||n===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ul||n===Nl||n===Fl||n===zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sx=`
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

}`;class Ex{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new zf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new In({vertexShader:bx,fragmentShader:Sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wx extends Ws{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null;const _=typeof XRWebGLBinding<"u",g=new Ex,p={},y=e.getContextAttributes();let b=null,M=null;const I=[],L=[],z=new It;let B=null;const S=new An;S.viewport=new Fe;const w=new An;w.viewport=new Fe;const x=[S,w],v=new qp;let T=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let pt=I[at];return pt===void 0&&(pt=new Ro,I[at]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(at){let pt=I[at];return pt===void 0&&(pt=new Ro,I[at]=pt),pt.getGripSpace()},this.getHand=function(at){let pt=I[at];return pt===void 0&&(pt=new Ro,I[at]=pt),pt.getHandSpace()};function P(at){const pt=L.indexOf(at.inputSource);if(pt===-1)return;const gt=I[pt];gt!==void 0&&(gt.update(at.inputSource,at.frame,c||a),gt.dispatchEvent({type:at.type,data:at.inputSource}))}function U(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let at=0;at<I.length;at++){const pt=L[at];pt!==null&&(L[at]=null,I[at].disconnect(pt))}T=null,A=null,g.reset();for(const at in p)delete p[at];t.setRenderTarget(b),d=null,u=null,f=null,s=null,M=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){o=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(z),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Tt=null,Pt=null;y.depth&&(Pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=y.stencil?yr:Mr,Tt=y.stencil?_r:ss);const Wt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new rs(u.textureWidth,u.textureHeight,{format:zn,type:jn,depthTexture:new Ff(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const gt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new rs(d.framebufferWidth,d.framebufferHeight,{format:zn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(at){for(let pt=0;pt<at.removed.length;pt++){const gt=at.removed[pt],Tt=L.indexOf(gt);Tt>=0&&(L[Tt]=null,I[Tt].disconnect(gt))}for(let pt=0;pt<at.added.length;pt++){const gt=at.added[pt];let Tt=L.indexOf(gt);if(Tt===-1){for(let Wt=0;Wt<I.length;Wt++)if(Wt>=L.length){L.push(gt),Tt=Wt;break}else if(L[Wt]===null){L[Wt]=gt,Tt=Wt;break}if(Tt===-1)break}const Pt=I[Tt];Pt&&Pt.connect(gt)}}const k=new W,F=new W;function Z(at,pt,gt){k.setFromMatrixPosition(pt.matrixWorld),F.setFromMatrixPosition(gt.matrixWorld);const Tt=k.distanceTo(F),Pt=pt.projectionMatrix.elements,Wt=gt.projectionMatrix.elements,ee=Pt[14]/(Pt[10]-1),O=Pt[14]/(Pt[10]+1),vt=(Pt[9]+1)/Pt[5],ft=(Pt[9]-1)/Pt[5],ut=(Pt[8]-1)/Pt[0],ht=(Wt[8]+1)/Wt[0],D=ee*ut,$=ee*ht,X=Tt/(-ut+ht),et=X*-ut;if(pt.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(et),at.translateZ(X),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),Pt[10]===-1)at.projectionMatrix.copy(pt.projectionMatrix),at.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{const st=ee+X,R=O+X,E=D-et,G=$+(Tt-et),q=vt*O/R*st,tt=ft*O/R*st;at.projectionMatrix.makePerspective(E,G,q,tt,st,R),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function _t(at,pt){pt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(pt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let pt=at.near,gt=at.far;g.texture!==null&&(g.depthNear>0&&(pt=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),v.near=w.near=S.near=pt,v.far=w.far=S.far=gt,(T!==v.near||A!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,A=v.far),v.layers.mask=at.layers.mask|6,S.layers.mask=v.layers.mask&3,w.layers.mask=v.layers.mask&5;const Tt=at.parent,Pt=v.cameras;_t(v,Tt);for(let Wt=0;Wt<Pt.length;Wt++)_t(Pt[Wt],Tt);Pt.length===2?Z(v,S,w):v.projectionMatrix.copy(S.projectionMatrix),Ut(at,v,Tt)};function Ut(at,pt,gt){gt===null?at.matrix.copy(pt.matrixWorld):(at.matrix.copy(gt.matrixWorld),at.matrix.invert(),at.matrix.multiply(pt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(pt.projectionMatrix),at.projectionMatrixInverse.copy(pt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=Ol*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(at){l=at,u!==null&&(u.fixedFoveation=at),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=at)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)},this.getCameraTexture=function(at){return p[at]};let Ht=null;function Jt(at,pt){if(h=pt.getViewerPose(c||a),m=pt,h!==null){const gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Tt=!1;gt.length!==v.cameras.length&&(v.cameras.length=0,Tt=!0);for(let O=0;O<gt.length;O++){const vt=gt[O];let ft=null;if(d!==null)ft=d.getViewport(vt);else{const ht=f.getViewSubImage(u,vt);ft=ht.viewport,O===0&&(t.setRenderTargetTextures(M,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(M))}let ut=x[O];ut===void 0&&(ut=new An,ut.layers.enable(O),ut.viewport=new Fe,x[O]=ut),ut.matrix.fromArray(vt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(vt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ft.x,ft.y,ft.width,ft.height),O===0&&(v.matrix.copy(ut.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Tt===!0&&v.cameras.push(ut)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const O=f.getDepthInformation(gt[0]);O&&O.isValid&&O.texture&&g.init(O,s.renderState)}if(Pt&&Pt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let O=0;O<gt.length;O++){const vt=gt[O].camera;if(vt){let ft=p[vt];ft||(ft=new zf,p[vt]=ft);const ut=f.getCameraImage(vt);ft.sourceTexture=ut}}}}for(let gt=0;gt<I.length;gt++){const Tt=L[gt],Pt=I[gt];Tt!==null&&Pt!==void 0&&Pt.update(Tt,pt,c||a)}Ht&&Ht(at,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),m=null}const Zt=new Kf;Zt.setAnimationLoop(Jt),this.setAnimationLoop=function(at){Ht=at},this.dispose=function(){}}}const $i=new mn,Tx=new xe;function Ax(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Lf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),b=y.envMap,M=y.envMapRotation;b&&(g.envMap.value=b,$i.copy(M),$i.x*=-1,$i.y*=-1,$i.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),g.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler($i)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rx(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const M=b.program;n.uniformBlockBinding(y,M)}function c(y,b){let M=s[y.id];M===void 0&&(m(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",g));const I=b.program;n.updateUBOMapping(y,I);const L=t.render.frame;r[y.id]!==L&&(u(y),r[y.id]=L)}function h(y){const b=f();y.__bindingPointIndex=b;const M=i.createBuffer(),I=y.__size,L=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const b=s[y.id],M=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let L=0,z=M.length;L<z;L++){const B=Array.isArray(M[L])?M[L]:[M[L]];for(let S=0,w=B.length;S<w;S++){const x=B[S];if(d(x,L,S,I)===!0){const v=x.__offset,T=Array.isArray(x.value)?x.value:[x.value];let A=0;for(let P=0;P<T.length;P++){const U=T[P],H=_(U);typeof U=="number"||typeof U=="boolean"?(x.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,v+A,x.__data)):U.isMatrix3?(x.__data[0]=U.elements[0],x.__data[1]=U.elements[1],x.__data[2]=U.elements[2],x.__data[3]=0,x.__data[4]=U.elements[3],x.__data[5]=U.elements[4],x.__data[6]=U.elements[5],x.__data[7]=0,x.__data[8]=U.elements[6],x.__data[9]=U.elements[7],x.__data[10]=U.elements[8],x.__data[11]=0):(U.toArray(x.__data,A),A+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,b,M,I){const L=y.value,z=b+"_"+M;if(I[z]===void 0)return typeof L=="number"||typeof L=="boolean"?I[z]=L:I[z]=L.clone(),!0;{const B=I[z];if(typeof L=="number"||typeof L=="boolean"){if(B!==L)return I[z]=L,!0}else if(B.equals(L)===!1)return B.copy(L),!0}return!1}function m(y){const b=y.uniforms;let M=0;const I=16;for(let z=0,B=b.length;z<B;z++){const S=Array.isArray(b[z])?b[z]:[b[z]];for(let w=0,x=S.length;w<x;w++){const v=S[w],T=Array.isArray(v.value)?v.value:[v.value];for(let A=0,P=T.length;A<P;A++){const U=T[A],H=_(U),k=M%I,F=k%H.boundary,Z=k+F;M+=F,Z!==0&&I-Z<H.storage&&(M+=I-Z),v.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),v.__offset=M,M+=H.storage}}}const L=M%I;return L>0&&(M+=I-L),y.__size=M,y.__cache={},this}function _(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){const b=y.target;b.removeEventListener("dispose",g);const M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Cx{constructor(t={}){const{canvas:e=Sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let I=!1;this._outputColorSpace=dn;let L=0,z=0,B=null,S=-1,w=null;const x=new Fe,v=new Fe;let T=null;const A=new kt(0);let P=0,U=e.width,H=e.height,k=1,F=null,Z=null;const _t=new Fe(0,0,U,H),Ut=new Fe(0,0,U,H);let Ht=!1;const Jt=new mc;let Zt=!1,at=!1;const pt=new xe,gt=new W,Tt=new Fe,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function ee(){return B===null?k:1}let O=n;function vt(C,K){return e.getContext(C,K)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sc}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),O===null){const K="webgl2";if(O=vt(K,C),O===null)throw vt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ft,ut,ht,D,$,X,et,st,R,E,G,q,tt,Y,Mt,ct,J,ot,Q,lt,Rt,Ct,Et,yt;function V(){ft=new Bg(O),ft.init(),Ct=new yx(O,ft),ut=new Lg(O,ft,t,Ct),ht=new _x(O,ft),ut.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),D=new Gg(O),$=new ax,X=new Mx(O,ft,ht,$,ut,Ct,D),et=new Ug(M),st=new Og(M),R=new Yp(O),Et=new Pg(O,R),E=new kg(O,R,D,Et),G=new Wg(O,E,R,D),Q=new Vg(O,ut,X),ct=new Dg($),q=new rx(M,et,st,ft,ut,Et,ct),tt=new Ax(M,$),Y=new lx,Mt=new px(ft),ot=new Cg(M,et,st,ht,G,d,l),J=new xx(M,G,ut),yt=new Rx(O,D,ut,ht),lt=new Ig(O,ft,D),Rt=new Hg(O,ft,D),D.programs=q.programs,M.capabilities=ut,M.extensions=ft,M.properties=$,M.renderLists=Y,M.shadowMap=J,M.state=ht,M.info=D}V();const mt=new wx(M,O);this.xr=mt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const C=ft.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ft.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(U,H,!1))},this.getSize=function(C){return C.set(U,H)},this.setSize=function(C,K,nt=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,H=K,e.width=Math.floor(C*k),e.height=Math.floor(K*k),nt===!0&&(e.style.width=C+"px",e.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(U*k,H*k).floor()},this.setDrawingBufferSize=function(C,K,nt){U=C,H=K,k=nt,e.width=Math.floor(C*nt),e.height=Math.floor(K*nt),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(x)},this.getViewport=function(C){return C.copy(_t)},this.setViewport=function(C,K,nt,it){C.isVector4?_t.set(C.x,C.y,C.z,C.w):_t.set(C,K,nt,it),ht.viewport(x.copy(_t).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(Ut)},this.setScissor=function(C,K,nt,it){C.isVector4?Ut.set(C.x,C.y,C.z,C.w):Ut.set(C,K,nt,it),ht.scissor(v.copy(Ut).multiplyScalar(k).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(C){ht.setScissorTest(Ht=C)},this.setOpaqueSort=function(C){F=C},this.setTransparentSort=function(C){Z=C},this.getClearColor=function(C){return C.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,nt=!0){let it=0;if(C){let j=!1;if(B!==null){const At=B.texture.format;j=At===fc||At===hc||At===cc}if(j){const At=B.texture.type,Nt=At===jn||At===ss||At===vr||At===_r||At===ac||At===oc,Bt=ot.getClearColor(),Ot=ot.getClearAlpha(),Yt=Bt.r,Kt=Bt.g,Xt=Bt.b;Nt?(m[0]=Yt,m[1]=Kt,m[2]=Xt,m[3]=Ot,O.clearBufferuiv(O.COLOR,0,m)):(_[0]=Yt,_[1]=Kt,_[2]=Xt,_[3]=Ot,O.clearBufferiv(O.COLOR,0,_))}else it|=O.COLOR_BUFFER_BIT}K&&(it|=O.DEPTH_BUFFER_BIT),nt&&(it|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),ot.dispose(),Y.dispose(),Mt.dispose(),$.dispose(),et.dispose(),st.dispose(),G.dispose(),Et.dispose(),yt.dispose(),q.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Ue),mt.removeEventListener("sessionend",ki),Sn.stop()};function dt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const C=D.autoReset,K=J.enabled,nt=J.autoUpdate,it=J.needsUpdate,j=J.type;V(),D.autoReset=C,J.enabled=K,J.autoUpdate=nt,J.needsUpdate=it,J.type=j}function xt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function rt(C){const K=C.target;K.removeEventListener("dispose",rt),Ft(K)}function Ft(C){Vt(C),$.remove(C)}function Vt(C){const K=$.get(C).programs;K!==void 0&&(K.forEach(function(nt){q.releaseProgram(nt)}),C.isShaderMaterial&&q.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,nt,it,j,At){K===null&&(K=Pt);const Nt=j.isMesh&&j.matrixWorld.determinant()<0,Bt=Iu(C,K,nt,it,j);ht.setMaterial(it,Nt);let Ot=nt.index,Yt=1;if(it.wireframe===!0){if(Ot=E.getWireframeAttribute(nt),Ot===void 0)return;Yt=2}const Kt=nt.drawRange,Xt=nt.attributes.position;let ae=Kt.start*Yt,ye=(Kt.start+Kt.count)*Yt;At!==null&&(ae=Math.max(ae,At.start*Yt),ye=Math.min(ye,(At.start+At.count)*Yt)),Ot!==null?(ae=Math.max(ae,0),ye=Math.min(ye,Ot.count)):Xt!=null&&(ae=Math.max(ae,0),ye=Math.min(ye,Xt.count));const Ne=ye-ae;if(Ne<0||Ne===1/0)return;Et.setup(j,it,Bt,nt,Ot);let Te,Se=lt;if(Ot!==null&&(Te=R.get(Ot),Se=Rt,Se.setIndex(Te)),j.isMesh)it.wireframe===!0?(ht.setLineWidth(it.wireframeLinewidth*ee()),Se.setMode(O.LINES)):Se.setMode(O.TRIANGLES);else if(j.isLine){let $t=it.linewidth;$t===void 0&&($t=1),ht.setLineWidth($t*ee()),j.isLineSegments?Se.setMode(O.LINES):j.isLineLoop?Se.setMode(O.LINE_LOOP):Se.setMode(O.LINE_STRIP)}else j.isPoints?Se.setMode(O.POINTS):j.isSprite&&Se.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))Se.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const $t=j._multiDrawStarts,Pe=j._multiDrawCounts,ue=j._multiDrawCount,gn=Ot?R.get(Ot).bytesPerElement:1,ps=$.get(it).currentProgram.getUniforms();for(let xn=0;xn<ue;xn++)ps.setValue(O,"_gl_DrawID",xn),Se.render($t[xn]/gn,Pe[xn])}else if(j.isInstancedMesh)Se.renderInstances(ae,Ne,j.count);else if(nt.isInstancedBufferGeometry){const $t=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Pe=Math.min(nt.instanceCount,$t);Se.renderInstances(ae,Ne,Pe)}else Se.render(ae,Ne)};function he(C,K,nt){C.transparent===!0&&C.side===en&&C.forceSinglePass===!1?(C.side=cn,C.needsUpdate=!0,kr(C,K,nt),C.side=Fi,C.needsUpdate=!0,kr(C,K,nt),C.side=en):kr(C,K,nt)}this.compile=function(C,K,nt=null){nt===null&&(nt=C),p=Mt.get(nt),p.init(K),b.push(p),nt.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),C!==nt&&C.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();const it=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const At=j.material;if(At)if(Array.isArray(At))for(let Nt=0;Nt<At.length;Nt++){const Bt=At[Nt];he(Bt,nt,j),it.add(Bt)}else he(At,nt,j),it.add(At)}),p=b.pop(),it},this.compileAsync=function(C,K,nt=null){const it=this.compile(C,K,nt);return new Promise(j=>{function At(){if(it.forEach(function(Nt){$.get(Nt).currentProgram.isReady()&&it.delete(Nt)}),it.size===0){j(C);return}setTimeout(At,10)}ft.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let ie=null;function bn(C){ie&&ie(C)}function Ue(){Sn.stop()}function ki(){Sn.start()}const Sn=new Kf;Sn.setAnimationLoop(bn),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(C){ie=C,mt.setAnimationLoop(C),C===null?Sn.stop():Sn.start()},mt.addEventListener("sessionstart",Ue),mt.addEventListener("sessionend",ki),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(K),K=mt.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,K,B),p=Mt.get(C,b.length),p.init(K),b.push(p),pt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Jt.setFromProjectionMatrix(pt,Yn,K.reversedDepth),at=this.localClippingEnabled,Zt=ct.init(this.clippingPlanes,at),g=Y.get(C,y.length),g.init(),y.push(g),mt.enabled===!0&&mt.isPresenting===!0){const At=M.xr.getDepthSensingMesh();At!==null&&ds(At,K,-1/0,M.sortObjects)}ds(C,K,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(F,Z),Wt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Wt&&ot.addToRenderList(g,C),this.info.render.frame++,Zt===!0&&ct.beginShadows();const nt=p.state.shadowsArray;J.render(nt,C,K),Zt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=g.opaque,j=g.transmissive;if(p.setupLights(),K.isArrayCamera){const At=K.cameras;if(j.length>0)for(let Nt=0,Bt=At.length;Nt<Bt;Nt++){const Ot=At[Nt];Bc(it,j,C,Ot)}Wt&&ot.render(C);for(let Nt=0,Bt=At.length;Nt<Bt;Nt++){const Ot=At[Nt];Oc(g,C,Ot,Ot.viewport)}}else j.length>0&&Bc(it,j,C,K),Wt&&ot.render(C),Oc(g,C,K);B!==null&&z===0&&(X.updateMultisampleRenderTarget(B),X.updateRenderTargetMipmap(B)),C.isScene===!0&&C.onAfterRender(M,C,K),Et.resetDefaultState(),S=-1,w=null,b.pop(),b.length>0?(p=b[b.length-1],Zt===!0&&ct.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ds(C,K,nt,it){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Jt.intersectsSprite(C)){it&&Tt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pt);const Nt=G.update(C),Bt=C.material;Bt.visible&&g.push(C,Nt,Bt,nt,Tt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Jt.intersectsObject(C))){const Nt=G.update(C),Bt=C.material;if(it&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Tt.copy(C.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Tt.copy(Nt.boundingSphere.center)),Tt.applyMatrix4(C.matrixWorld).applyMatrix4(pt)),Array.isArray(Bt)){const Ot=Nt.groups;for(let Yt=0,Kt=Ot.length;Yt<Kt;Yt++){const Xt=Ot[Yt],ae=Bt[Xt.materialIndex];ae&&ae.visible&&g.push(C,Nt,ae,nt,Tt.z,Xt)}}else Bt.visible&&g.push(C,Nt,Bt,nt,Tt.z,null)}}const At=C.children;for(let Nt=0,Bt=At.length;Nt<Bt;Nt++)ds(At[Nt],K,nt,it)}function Oc(C,K,nt,it){const j=C.opaque,At=C.transmissive,Nt=C.transparent;p.setupLightsView(nt),Zt===!0&&ct.setGlobalState(M.clippingPlanes,nt),it&&ht.viewport(x.copy(it)),j.length>0&&Br(j,K,nt),At.length>0&&Br(At,K,nt),Nt.length>0&&Br(Nt,K,nt),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Bc(C,K,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new rs(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Ir:jn,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const At=p.state.transmissionRenderTarget[it.id],Nt=it.viewport||x;At.setSize(Nt.z*M.transmissionResolutionScale,Nt.w*M.transmissionResolutionScale);const Bt=M.getRenderTarget(),Ot=M.getActiveCubeFace(),Yt=M.getActiveMipmapLevel();M.setRenderTarget(At),M.getClearColor(A),P=M.getClearAlpha(),P<1&&M.setClearColor(16777215,.5),M.clear(),Wt&&ot.render(nt);const Kt=M.toneMapping;M.toneMapping=Li;const Xt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),Zt===!0&&ct.setGlobalState(M.clippingPlanes,it),Br(C,nt,it),X.updateMultisampleRenderTarget(At),X.updateRenderTargetMipmap(At),ft.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let ye=0,Ne=K.length;ye<Ne;ye++){const Te=K[ye],Se=Te.object,$t=Te.geometry,Pe=Te.material,ue=Te.group;if(Pe.side===en&&Se.layers.test(it.layers)){const gn=Pe.side;Pe.side=cn,Pe.needsUpdate=!0,kc(Se,nt,it,$t,Pe,ue),Pe.side=gn,Pe.needsUpdate=!0,ae=!0}}ae===!0&&(X.updateMultisampleRenderTarget(At),X.updateRenderTargetMipmap(At))}M.setRenderTarget(Bt,Ot,Yt),M.setClearColor(A,P),Xt!==void 0&&(it.viewport=Xt),M.toneMapping=Kt}function Br(C,K,nt){const it=K.isScene===!0?K.overrideMaterial:null;for(let j=0,At=C.length;j<At;j++){const Nt=C[j],Bt=Nt.object,Ot=Nt.geometry,Yt=Nt.group;let Kt=Nt.material;Kt.allowOverride===!0&&it!==null&&(Kt=it),Bt.layers.test(nt.layers)&&kc(Bt,K,nt,Ot,Kt,Yt)}}function kc(C,K,nt,it,j,At){C.onBeforeRender(M,K,nt,it,j,At),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(M,K,nt,it,C,At),j.transparent===!0&&j.side===en&&j.forceSinglePass===!1?(j.side=cn,j.needsUpdate=!0,M.renderBufferDirect(nt,K,it,j,C,At),j.side=Fi,j.needsUpdate=!0,M.renderBufferDirect(nt,K,it,j,C,At),j.side=en):M.renderBufferDirect(nt,K,it,j,C,At),C.onAfterRender(M,K,nt,it,j,At)}function kr(C,K,nt){K.isScene!==!0&&(K=Pt);const it=$.get(C),j=p.state.lights,At=p.state.shadowsArray,Nt=j.state.version,Bt=q.getParameters(C,j.state,At,K,nt),Ot=q.getProgramCacheKey(Bt);let Yt=it.programs;it.environment=C.isMeshStandardMaterial?K.environment:null,it.fog=K.fog,it.envMap=(C.isMeshStandardMaterial?st:et).get(C.envMap||it.environment),it.envMapRotation=it.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,Yt===void 0&&(C.addEventListener("dispose",rt),Yt=new Map,it.programs=Yt);let Kt=Yt.get(Ot);if(Kt!==void 0){if(it.currentProgram===Kt&&it.lightsStateVersion===Nt)return Gc(C,Bt),Kt}else Bt.uniforms=q.getUniforms(C),C.onBeforeCompile(Bt,M),Kt=q.acquireProgram(Bt,Ot),Yt.set(Ot,Kt),it.uniforms=Bt.uniforms;const Xt=it.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xt.clippingPlanes=ct.uniform),Gc(C,Bt),it.needsLights=Du(C),it.lightsStateVersion=Nt,it.needsLights&&(Xt.ambientLightColor.value=j.state.ambient,Xt.lightProbe.value=j.state.probe,Xt.directionalLights.value=j.state.directional,Xt.directionalLightShadows.value=j.state.directionalShadow,Xt.spotLights.value=j.state.spot,Xt.spotLightShadows.value=j.state.spotShadow,Xt.rectAreaLights.value=j.state.rectArea,Xt.ltc_1.value=j.state.rectAreaLTC1,Xt.ltc_2.value=j.state.rectAreaLTC2,Xt.pointLights.value=j.state.point,Xt.pointLightShadows.value=j.state.pointShadow,Xt.hemisphereLights.value=j.state.hemi,Xt.directionalShadowMap.value=j.state.directionalShadowMap,Xt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Xt.spotShadowMap.value=j.state.spotShadowMap,Xt.spotLightMatrix.value=j.state.spotLightMatrix,Xt.spotLightMap.value=j.state.spotLightMap,Xt.pointShadowMap.value=j.state.pointShadowMap,Xt.pointShadowMatrix.value=j.state.pointShadowMatrix),it.currentProgram=Kt,it.uniformsList=null,Kt}function Hc(C){if(C.uniformsList===null){const K=C.currentProgram.getUniforms();C.uniformsList=wa.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function Gc(C,K){const nt=$.get(C);nt.outputColorSpace=K.outputColorSpace,nt.batching=K.batching,nt.batchingColor=K.batchingColor,nt.instancing=K.instancing,nt.instancingColor=K.instancingColor,nt.instancingMorph=K.instancingMorph,nt.skinning=K.skinning,nt.morphTargets=K.morphTargets,nt.morphNormals=K.morphNormals,nt.morphColors=K.morphColors,nt.morphTargetsCount=K.morphTargetsCount,nt.numClippingPlanes=K.numClippingPlanes,nt.numIntersection=K.numClipIntersection,nt.vertexAlphas=K.vertexAlphas,nt.vertexTangents=K.vertexTangents,nt.toneMapping=K.toneMapping}function Iu(C,K,nt,it,j){K.isScene!==!0&&(K=Pt),X.resetTextureUnits();const At=K.fog,Nt=it.isMeshStandardMaterial?K.environment:null,Bt=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Bs,Ot=(it.isMeshStandardMaterial?st:et).get(it.envMap||Nt),Yt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Kt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Xt=!!nt.morphAttributes.position,ae=!!nt.morphAttributes.normal,ye=!!nt.morphAttributes.color;let Ne=Li;it.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ne=M.toneMapping);const Te=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Se=Te!==void 0?Te.length:0,$t=$.get(it),Pe=p.state.lights;if(Zt===!0&&(at===!0||C!==w)){const rn=C===w&&it.id===S;ct.setState(it,C,rn)}let ue=!1;it.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Pe.state.version||$t.outputColorSpace!==Bt||j.isBatchedMesh&&$t.batching===!1||!j.isBatchedMesh&&$t.batching===!0||j.isBatchedMesh&&$t.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&$t.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&$t.instancing===!1||!j.isInstancedMesh&&$t.instancing===!0||j.isSkinnedMesh&&$t.skinning===!1||!j.isSkinnedMesh&&$t.skinning===!0||j.isInstancedMesh&&$t.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&$t.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&$t.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&$t.instancingMorph===!1&&j.morphTexture!==null||$t.envMap!==Ot||it.fog===!0&&$t.fog!==At||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==ct.numPlanes||$t.numIntersection!==ct.numIntersection)||$t.vertexAlphas!==Yt||$t.vertexTangents!==Kt||$t.morphTargets!==Xt||$t.morphNormals!==ae||$t.morphColors!==ye||$t.toneMapping!==Ne||$t.morphTargetsCount!==Se)&&(ue=!0):(ue=!0,$t.__version=it.version);let gn=$t.currentProgram;ue===!0&&(gn=kr(it,K,j));let ps=!1,xn=!1,$s=!1;const Ie=gn.getUniforms(),En=$t.uniforms;if(ht.useProgram(gn.program)&&(ps=!0,xn=!0,$s=!0),it.id!==S&&(S=it.id,xn=!0),ps||w!==C){ht.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ie.setValue(O,"projectionMatrix",C.projectionMatrix),Ie.setValue(O,"viewMatrix",C.matrixWorldInverse);const fn=Ie.map.cameraPosition;fn!==void 0&&fn.setValue(O,gt.setFromMatrixPosition(C.matrixWorld)),ut.logarithmicDepthBuffer&&Ie.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ie.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,xn=!0,$s=!0)}if(j.isSkinnedMesh){Ie.setOptional(O,j,"bindMatrix"),Ie.setOptional(O,j,"bindMatrixInverse");const rn=j.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ie.setValue(O,"boneTexture",rn.boneTexture,X))}j.isBatchedMesh&&(Ie.setOptional(O,j,"batchingTexture"),Ie.setValue(O,"batchingTexture",j._matricesTexture,X),Ie.setOptional(O,j,"batchingIdTexture"),Ie.setValue(O,"batchingIdTexture",j._indirectTexture,X),Ie.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&Ie.setValue(O,"batchingColorTexture",j._colorsTexture,X));const wn=nt.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Q.update(j,nt,gn),(xn||$t.receiveShadow!==j.receiveShadow)&&($t.receiveShadow=j.receiveShadow,Ie.setValue(O,"receiveShadow",j.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(En.envMap.value=Ot,En.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&K.environment!==null&&(En.envMapIntensity.value=K.environmentIntensity),xn&&(Ie.setValue(O,"toneMappingExposure",M.toneMappingExposure),$t.needsLights&&Lu(En,$s),At&&it.fog===!0&&tt.refreshFogUniforms(En,At),tt.refreshMaterialUniforms(En,it,k,H,p.state.transmissionRenderTarget[C.id]),wa.upload(O,Hc($t),En,X)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(wa.upload(O,Hc($t),En,X),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ie.setValue(O,"center",j.center),Ie.setValue(O,"modelViewMatrix",j.modelViewMatrix),Ie.setValue(O,"normalMatrix",j.normalMatrix),Ie.setValue(O,"modelMatrix",j.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const rn=it.uniformsGroups;for(let fn=0,io=rn.length;fn<io;fn++){const Hi=rn[fn];yt.update(Hi,gn),yt.bind(Hi,gn)}}return gn}function Lu(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function Du(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(C,K,nt){const it=$.get(C);it.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),$.get(C.texture).__webglTexture=K,$.get(C.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:nt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){const nt=$.get(C);nt.__webglFramebuffer=K,nt.__useDefaultFramebuffer=K===void 0};const Uu=O.createFramebuffer();this.setRenderTarget=function(C,K=0,nt=0){B=C,L=K,z=nt;let it=!0,j=null,At=!1,Nt=!1;if(C){const Ot=$.get(C);if(Ot.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(O.FRAMEBUFFER,null),it=!1;else if(Ot.__webglFramebuffer===void 0)X.setupRenderTarget(C);else if(Ot.__hasExternalTextures)X.rebindTextures(C,$.get(C.texture).__webglTexture,$.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Xt=C.depthTexture;if(Ot.__boundDepthTexture!==Xt){if(Xt!==null&&$.has(Xt)&&(C.width!==Xt.image.width||C.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(C)}}const Yt=C.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Nt=!0);const Kt=$.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[K])?j=Kt[K][nt]:j=Kt[K],At=!0):C.samples>0&&X.useMultisampledRTT(C)===!1?j=$.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?j=Kt[nt]:j=Kt,x.copy(C.viewport),v.copy(C.scissor),T=C.scissorTest}else x.copy(_t).multiplyScalar(k).floor(),v.copy(Ut).multiplyScalar(k).floor(),T=Ht;if(nt!==0&&(j=Uu),ht.bindFramebuffer(O.FRAMEBUFFER,j)&&it&&ht.drawBuffers(C,j),ht.viewport(x),ht.scissor(v),ht.setScissorTest(T),At){const Ot=$.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ot.__webglTexture,nt)}else if(Nt){const Ot=K;for(let Yt=0;Yt<C.textures.length;Yt++){const Kt=$.get(C.textures[Yt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Yt,Kt.__webglTexture,nt,Ot)}}else if(C!==null&&nt!==0){const Ot=$.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ot.__webglTexture,nt)}S=-1},this.readRenderTargetPixels=function(C,K,nt,it,j,At,Nt,Bt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ot=Ot[Nt]),Ot){ht.bindFramebuffer(O.FRAMEBUFFER,Ot);try{const Yt=C.textures[Bt],Kt=Yt.format,Xt=Yt.type;if(!ut.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-it&&nt>=0&&nt<=C.height-j&&(C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Bt),O.readPixels(K,nt,it,j,Ct.convert(Kt),Ct.convert(Xt),At))}finally{const Yt=B!==null?$.get(B).__webglFramebuffer:null;ht.bindFramebuffer(O.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(C,K,nt,it,j,At,Nt,Bt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ot=Ot[Nt]),Ot)if(K>=0&&K<=C.width-it&&nt>=0&&nt<=C.height-j){ht.bindFramebuffer(O.FRAMEBUFFER,Ot);const Yt=C.textures[Bt],Kt=Yt.format,Xt=Yt.type;if(!ut.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.bufferData(O.PIXEL_PACK_BUFFER,At.byteLength,O.STREAM_READ),C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Bt),O.readPixels(K,nt,it,j,Ct.convert(Kt),Ct.convert(Xt),0);const ye=B!==null?$.get(B).__webglFramebuffer:null;ht.bindFramebuffer(O.FRAMEBUFFER,ye);const Ne=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ed(O,Ne,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,At),O.deleteBuffer(ae),O.deleteSync(Ne),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,K=null,nt=0){const it=Math.pow(2,-nt),j=Math.floor(C.image.width*it),At=Math.floor(C.image.height*it),Nt=K!==null?K.x:0,Bt=K!==null?K.y:0;X.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,nt,0,0,Nt,Bt,j,At),ht.unbindTexture()};const Nu=O.createFramebuffer(),Fu=O.createFramebuffer();this.copyTextureToTexture=function(C,K,nt=null,it=null,j=0,At=null){At===null&&(j!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=j,j=0):At=0);let Nt,Bt,Ot,Yt,Kt,Xt,ae,ye,Ne;const Te=C.isCompressedTexture?C.mipmaps[At]:C.image;if(nt!==null)Nt=nt.max.x-nt.min.x,Bt=nt.max.y-nt.min.y,Ot=nt.isBox3?nt.max.z-nt.min.z:1,Yt=nt.min.x,Kt=nt.min.y,Xt=nt.isBox3?nt.min.z:0;else{const wn=Math.pow(2,-j);Nt=Math.floor(Te.width*wn),Bt=Math.floor(Te.height*wn),C.isDataArrayTexture?Ot=Te.depth:C.isData3DTexture?Ot=Math.floor(Te.depth*wn):Ot=1,Yt=0,Kt=0,Xt=0}it!==null?(ae=it.x,ye=it.y,Ne=it.z):(ae=0,ye=0,Ne=0);const Se=Ct.convert(K.format),$t=Ct.convert(K.type);let Pe;K.isData3DTexture?(X.setTexture3D(K,0),Pe=O.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(X.setTexture2DArray(K,0),Pe=O.TEXTURE_2D_ARRAY):(X.setTexture2D(K,0),Pe=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,K.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,K.unpackAlignment);const ue=O.getParameter(O.UNPACK_ROW_LENGTH),gn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ps=O.getParameter(O.UNPACK_SKIP_PIXELS),xn=O.getParameter(O.UNPACK_SKIP_ROWS),$s=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Te.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Yt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Kt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Xt);const Ie=C.isDataArrayTexture||C.isData3DTexture,En=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){const wn=$.get(C),rn=$.get(K),fn=$.get(wn.__renderTarget),io=$.get(rn.__renderTarget);ht.bindFramebuffer(O.READ_FRAMEBUFFER,fn.__webglFramebuffer),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,io.__webglFramebuffer);for(let Hi=0;Hi<Ot;Hi++)Ie&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$.get(C).__webglTexture,j,Xt+Hi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$.get(K).__webglTexture,At,Ne+Hi)),O.blitFramebuffer(Yt,Kt,Nt,Bt,ae,ye,Nt,Bt,O.DEPTH_BUFFER_BIT,O.NEAREST);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||$.has(C)){const wn=$.get(C),rn=$.get(K);ht.bindFramebuffer(O.READ_FRAMEBUFFER,Nu),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,Fu);for(let fn=0;fn<Ot;fn++)Ie?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wn.__webglTexture,j,Xt+fn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wn.__webglTexture,j),En?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rn.__webglTexture,At,Ne+fn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rn.__webglTexture,At),j!==0?O.blitFramebuffer(Yt,Kt,Nt,Bt,ae,ye,Nt,Bt,O.COLOR_BUFFER_BIT,O.NEAREST):En?O.copyTexSubImage3D(Pe,At,ae,ye,Ne+fn,Yt,Kt,Nt,Bt):O.copyTexSubImage2D(Pe,At,ae,ye,Yt,Kt,Nt,Bt);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else En?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Pe,At,ae,ye,Ne,Nt,Bt,Ot,Se,$t,Te.data):K.isCompressedArrayTexture?O.compressedTexSubImage3D(Pe,At,ae,ye,Ne,Nt,Bt,Ot,Se,Te.data):O.texSubImage3D(Pe,At,ae,ye,Ne,Nt,Bt,Ot,Se,$t,Te):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,At,ae,ye,Nt,Bt,Se,$t,Te.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,At,ae,ye,Te.width,Te.height,Se,Te.data):O.texSubImage2D(O.TEXTURE_2D,At,ae,ye,Nt,Bt,Se,$t,Te);O.pixelStorei(O.UNPACK_ROW_LENGTH,ue),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,gn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ps),O.pixelStorei(O.UNPACK_SKIP_ROWS,xn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,$s),At===0&&K.generateMipmaps&&O.generateMipmap(Pe),ht.unbindTexture()},this.initRenderTarget=function(C){$.get(C).__webglFramebuffer===void 0&&X.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?X.setTextureCube(C,0):C.isData3DTexture?X.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?X.setTexture2DArray(C,0):X.setTexture2D(C,0),ht.unbindTexture()},this.resetState=function(){L=0,z=0,B=null,ht.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}const Kh=(i,t)=>i*4096+t;function or(i,t,e,n,s,r){const a=s-e,o=r-n,l=a*a+o*o||1e-9,c=Math.max(0,Math.min(1,((i-e)*a+(t-n)*o)/l)),h=e+a*c,f=n+o*c;return{t:c,x:h,z:f,d:Math.hypot(i-h,t-f)}}class pa{constructor(t){this.s=t,this.m=new Map}add(t,e,n,s,r){const a=this.s;for(let o=Math.floor(t/a);o<=Math.floor(n/a);o++)for(let l=Math.floor(e/a);l<=Math.floor(s/a);l++){const c=Kh(o+2048,l+2048),h=this.m.get(c);h?h.push(r):this.m.set(c,[r])}}at(t,e){return this.m.get(Kh(Math.floor(t/this.s)+2048,Math.floor(e/this.s)+2048))||[]}}const Px={motorway:.75,trunk:.8,motorway_link:1,trunk_link:1,secondary:1,tertiary:1.05,pedestrian:1.1,residential:1.25,unclassified:1.2,service:2.2,track:4};class Ix{constructor(t,e,n){Object.assign(this,t),this.hm=e,this.treeData=n,this.w=this.nx*this.cell,this.h=this.nz*this.cell,this.x1=this.x0+this.w,this.z1=this.z0+this.h,this.ramps=[],this.segs=new pa(32),this.walls=new pa(24),this.trunks=new pa(12),this.props=new pa(12),this.adj=this.nodes.map(()=>[]),this.ways.forEach((s,r)=>{var a,o;for(let l=0;l+1<s.n.length;l++){const[c,h]=this.nodes[s.n[l]],[f,u]=this.nodes[s.n[l+1]],d=s.w/2+3,m=Math.hypot(f-c,u-h),_={ax:c,az:h,bx:f,bz:u,w:s.w,way:r,ha:(a=s.h)==null?void 0:a[l],hb:(o=s.h)==null?void 0:o[l+1],c:s.c};this.segs.add(Math.min(c,f)-d,Math.min(h,u)-d,Math.max(c,f)+d,Math.max(h,u)+d,_);const g=m*(Px[s.c]||1.5);this.adj[s.n[l]].push({to:s.n[l+1],cost:g,way:r,len:m}),this.adj[s.n[l+1]].push({to:s.n[l],cost:s.o&&s.h?g*6:g,way:r,len:m})}}),this.buildings.forEach((s,r)=>{let a=1e9,o=1e9,l=-1e9,c=-1e9,h=1e9,f=-1e9;for(const[u,d]of s.p){a=Math.min(a,u),o=Math.min(o,d),l=Math.max(l,u),c=Math.max(c,d);const m=this.terrain(u,d);h=Math.min(h,m),f=Math.max(f,m)}if(s.id=r,s.lo=h,s.hi=f,s.cx=(a+l)/2,s.cz=(o+c)/2,s.box=[a,o,l,c],s.floor=f,s.k==="brick"||s.lm){let u=1e9;const d=s.p.map(([m,_])=>{let g=1e9;for(const p of this.segs.at(m,_))p.ha===void 0&&p.c!=="service"&&(g=Math.min(g,or(m,_,p.ax,p.az,p.bx,p.bz).d));return u=Math.min(u,g),g});if(u<40){const m=s.p.filter((_,g)=>d[g]<u+3).map(([_,g])=>this.terrain(_,g));s.floor=m.reduce((_,g)=>_+g,0)/m.length+.15}}s.k!=="canopy"&&this.walls.add(a-3,o-3,l+3,c+3,s)}),this.trees=[];for(let s=0;s<n.length;s+=4){const r={x:this.x0+n[s]/10,z:this.z0+n[s+1]/10,k:n[s+2],s:n[s+3]/200};this.trees.push(r),this.trunks.add(r.x-2,r.z-2,r.x+2,r.z+2,r)}this.markMain()}terrain(t,e){const n=Math.max(0,Math.min(this.nx-1e-4,(t-this.x0)/this.cell)),s=Math.max(0,Math.min(this.nz-1e-4,(e-this.z0)/this.cell)),r=n|0,a=s|0,o=n-r,l=s-a,c=this.nx+1,h=a*c+r,f=this.hm,u=f[h],d=f[h+1],m=f[h+c],_=f[h+c+1];return(o+l<=1?u+(d-u)*o+(m-u)*l:_+(m-_)*(1-o)+(d-_)*(1-l))/100}surface(t,e,n=1e9,s={}){s.h=this.terrain(t,e),s.road=!1,s.way=-1,s.deck=!1,s.ramp=!1;let r=1e9;for(const a of this.segs.at(t,e)){const o=or(t,e,a.ax,a.az,a.bx,a.bz);if(!(o.d>a.w/2+.6))if(a.ha!==void 0){const l=a.ha+(a.hb-a.ha)*o.t+.16;n>l-2.4&&l>s.h-.8&&(l>s.h&&(s.h=l),s.road=s.deck=!0,s.way=a.way,r=-1)}else s.deck||(s.road=!0,o.d<r&&(r=o.d,s.way=a.way))}s.road&&!s.deck&&(s.h+=.14);for(const a of this.ramps){const o=t-a.x,l=e-a.z;if(o*o+l*l>100)continue;const c=o*Math.sin(a.a)+l*Math.cos(a.a),h=o*Math.cos(a.a)-l*Math.sin(a.a);if(c>0&&c<a.len&&Math.abs(h)<a.w/2){const f=a.y+a.h*c/a.len;n>f-1.3&&f>s.h&&(s.h=f,s.ramp=s.road=!0)}}return s}collide(t,e,n){let s=null;for(const a of this.walls.at(t.x,t.z)){if(t.x<a.box[0]-e||t.x>a.box[2]+e||t.z<a.box[1]-e||t.z>a.box[3]+e||n>a.hi+(a.top||6))continue;const o=this.nearestWall(a,t.x,t.z);if(!o.inside&&o.d>=e)continue;let l=t.x-o.x,c=t.z-o.z;const h=Math.hypot(l,c)||1e-6;l/=h,c/=h,o.inside&&(l=-l,c=-c),t.x=o.x+l*e,t.z=o.z+c*e,s={nx:l,nz:c,kind:"wall"}}for(const a of this.segs.at(t.x,t.z)){if(a.ha===void 0||!this.ways[a.way].b)continue;const o=or(t.x,t.z,a.ax,a.az,a.bx,a.bz),l=a.w/2-e*.9;if(o.t<=0||o.t>=1||o.d<l||o.d>a.w/2+1||Math.abs(n-(a.ha+(a.hb-a.ha)*o.t))>1.3)continue;const c=(o.x-t.x)/o.d,h=(o.z-t.z)/o.d,f=this.surface(t.x-c*3,t.z-h*3,n+.5,{});f.road&&Math.abs(f.h-n)<1.5||(t.x=o.x-c*l,t.z=o.z-h*l,s={nx:c,nz:h,kind:"rail"})}const r=(a,o,l)=>{const c=t.x-a.x,h=t.z-a.z,f=Math.hypot(c,h);if(f<e+o){const u=c/(f||1),d=h/(f||1);t.x=a.x+u*(e+o),t.z=a.z+d*(e+o),s={nx:u,nz:d,kind:l}}};if(n<this.terrain(t.x,t.z)+5)for(const a of this.trunks.at(t.x,t.z))a.gone||r(a,.38*a.s,"tree");for(const a of this.props.at(t.x,t.z))n<a.y+(a.h||3)&&r(a,a.r,"prop");return s}addProp(t,e,n,s=3){this.props.add(t-n-2,e-n-2,t+n+2,e+n+2,{x:t,z:e,r:n,h:s,y:this.terrain(t,e)})}nearestWall(t,e,n){let s={d:1e9},r=!1;const a=t.p;for(let o=0,l=a.length-1;o<a.length;l=o++){const[c,h]=a[l],[f,u]=a[o],d=or(e,n,c,h,f,u);d.d<s.d&&(s=d),h>n!=u>n&&e<(f-c)*(n-h)/(u-h)+c&&(r=!r)}return s.inside=r,s}inBuilding(t,e,n=0){for(const s of this.walls.at(t,e)){const r=this.nearestWall(s,t,e);if(r.inside||r.d<n)return s}return null}markMain(){const t=new Int32Array(this.nodes.length).fill(-1);let e=-1,n=0;for(let s=0,r=0;s<t.length;s++){if(t[s]>=0)continue;const a=[s];t[s]=r;let o=0;for(;a.length;){const l=a.pop();o++;for(const c of this.adj[l])t[c.to]<0&&(t[c.to]=r,a.push(c.to))}o>n&&(n=o,e=r),r++}this.main=Array.from(t,s=>s===e)}nearestNode(t,e,n=null,s=!1){let r=-1,a=1e18;for(let o=0;o<this.nodes.length;o++){if(!this.main[o])continue;const l=this.nodes[o];let c=(l[0]-t)**2+(l[1]-e)**2;if(c<a&&s)a=c,r=o;else if(c<a){if(n!==null&&this.adj[o].every(h=>this.ways[h.way].h)){const h=this.ways[this.adj[o][0].way];Math.abs(h.h[h.n.indexOf(o)]-n)>3&&(c+=6400)}else n===null&&this.adj[o].every(h=>this.ways[h.way].h)&&(c+=2500);c<a&&(a=c,r=o)}}return r}route(t,e){const n=this.nodes,s=n[e],r=new Map([[t,0]]),a=new Map,o=[[0,t]],l=new Set,c=u=>Math.hypot(n[u][0]-s[0],n[u][1]-s[1])*.75;for(;o.length;){const u=o[0],d=o.pop();if(o.length){o[0]=d;for(let _=0;;){let g=2*_+1;if(g>=o.length||(g+1<o.length&&o[g+1][0]<o[g][0]&&g++,o[g][0]>=o[_][0]))break;[o[g],o[_]]=[o[_],o[g]],_=g}}const m=u[1];if(m===e)break;if(!l.has(m)){l.add(m);for(const _ of this.adj[m]){const g=r.get(m)+_.cost;if(!(g>=(r.get(_.to)??1e18))){r.set(_.to,g),a.set(_.to,{u:m,way:_.way}),o.push([g+c(_.to),_.to]);for(let p=o.length-1;p>0;){const y=p-1>>1;if(o[y][0]<=o[p][0])break;[o[y],o[p]]=[o[p],o[y]],p=y}}}}}if(t!==e&&!a.has(e))return null;const h=[e];let f=e;for(;f!==t;)f=a.get(f).u,h.push(f);return h.reverse()}path(t,{closed:e=!1,step:n=4,smooth:s=3}={}){let r=t.map((a,o)=>{const l=t[o+1]??t[o-1];let c=null;for(const h of this.adj[a])if(h.to===l){const f=this.ways[h.way];f.h&&(c=f.h[f.n.indexOf(a)]+.16)}return{x:this.nodes[a][0],z:this.nodes[a][1],y:c??this.terrain(...this.nodes[a])+.14}}).filter((a,o,l)=>!o||Math.hypot(a.x-l[o-1].x,a.z-l[o-1].z)>.5);r=Zh(r,n,e);for(let a=0;a<s;a++)r=r.map((o,l)=>{const c=r.length,h=e?r[(l+c-1)%c]:r[Math.max(0,l-1)],f=e?r[(l+1)%c]:r[Math.min(c-1,l+1)];return{x:(h.x+2*o.x+f.x)/4,y:o.y,z:(h.z+2*o.z+f.z)/4}});r=Zh(r,n,e);for(const a of r)a.y=this.surface(a.x,a.z,a.y+1.6).h;return r}loop(t){const e=t.map(([s,r])=>this.nearestNode(s,r,null,!0));let n=[];e.forEach((s,r)=>{const a=this.route(s,e[(r+1)%e.length]);a&&(n=n.concat(a.slice(0,-1)))});for(let s=!0;s;){s=!1;const r=n.length;for(let a=0;a<r;a++)if(n[(a+r-1)%r]===n[(a+1)%r]){const o=new Set([a,(a+1)%r]);n=n.filter((l,c)=>!o.has(c)),s=!0;break}}return this.path(n,{closed:!0})}}function Zh(i,t,e){const n=e?[...i,i[0]]:i,s=[0];for(let l=1;l<n.length;l++)s.push(s[l-1]+Math.hypot(n[l].x-n[l-1].x,n[l].z-n[l-1].z));const r=s[s.length-1],a=Math.max(2,Math.round(r/t)),o=[];for(let l=0,c=0;l<(e?a:a+1);l++){const h=Math.min(r,l*r/a);for(;c<n.length-2&&s[c+1]<h;)c++;const f=(h-s[c])/(s[c+1]-s[c]||1),u=n[c],d=n[c+1];o.push({x:u.x+(d.x-u.x)*f,y:u.y+(d.y-u.y)*f,z:u.z+(d.z-u.z)*f})}return o}function Bn(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ae;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(const h in r){const f=jh(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][u]);const m=jh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function jh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new we(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){const _=h.getComponent(u,m);o.setComponent(u+f,m,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const ma=new kt,Lx=new xe,Dx=new Oi,Ux=new mn,Nx=new W,Fx=new W;function kn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ar(i,t){ma.set(t);const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=ma.r,n[s*3+1]=ma.g,n[s*3+2]=ma.b;return i.setAttribute("color",new we(n,3)),i}class qt{constructor(){this.parts=[],this.glow=[]}add(t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=1,h=c,f=c,u=!1){return t.index?t=t.toNonIndexed():t=t.clone(),t.deleteAttribute("uv"),t.applyMatrix4(Lx.compose(Nx.set(n,s,r),Dx.setFromEuler(Ux.set(a,o,l)),Fx.set(c,h,f))),(u?this.glow:this.parts).push(Ar(t,e)),this}box(t,e,n,s,r,a,o,l=0,c=!1){return this.add(new Pn(s,r,a),o,t,e+r/2,n,0,l,0,1,1,1,c)}cyl(t,e,n,s,r,a,o,l=12,c=!1){return this.add(new ge(r,s,a,l),o,t,e+a/2,n,0,0,0,1,1,1,c)}ball(t,e,n,s,r,a=!1,o=1){return this.add(new Ce(s,14,10),r,t,e,n,0,0,0,1,o,1,a)}gable(t,e,n,s,r,a,o,l=!1){const c=s/2,h=a/2,f=new Ae,u=l?[[-c,0,-h],[c,0,-h],[c,0,h],[-c,0,h],[0,r,-h],[0,r,h]]:[[-c,0,h],[-c,0,-h],[c,0,-h],[c,0,h],[-c,r,0],[c,r,0]],d=[[0,4,1],[2,5,3],[0,3,5],[0,5,4],[1,4,5],[1,5,2],[0,1,2],[0,2,3]].flat().flatMap(m=>u[m]);return f.setAttribute("position",new fe(d,3)),f.computeVertexNormals(),this.add(f,o,t,e,n)}hip(t,e,n,s,r,a,o,l=.25){const c=new ge(l*Math.SQRT1_2,Math.SQRT1_2,1,4,1);c.rotateY(Math.PI/4);const h=c.toNonIndexed();return h.computeVertexNormals(),this.add(h,o,t,e+r/2,n,0,0,0,s,r,a)}beam(t,e,n,s,r=!1,a=5){const o=new W(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=o.length(),c=new ge(n,n,l,a).toNonIndexed();return c.deleteAttribute("uv"),c.applyQuaternion(new Oi().setFromUnitVectors(new W(0,1,0),o.normalize())),c.translate((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),(r?this.glow:this.parts).push(Ar(c,s)),this}mesh(t,e){const n=new Me;if(this.parts.length){const s=new ce(Bn(this.parts),t);s.castShadow=s.receiveShadow=!0,n.add(s)}return this.glow.length&&n.add(new ce(Bn(this.glow),e)),n}}function Qn(i,t,e){const n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}function gi(i,t=!0){const e=new np(i);return e.colorSpace=dn,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Na),e}function Lr(i,t,e,{bg:n="#22351f",fg:s="#ffe9b8",font:r="Georgia, serif",weight:a=700,vertical:o=!1,border:l=!0,glow:c=.55}={}){const f=Math.max(48,Math.round(512*e/t)),u=o?160:512,d=o?Math.round(160*e/t):f,m=Qn(u,d,g=>{if(g.fillStyle=n,g.fillRect(0,0,u,d),l&&(g.strokeStyle=s,g.lineWidth=5,g.strokeRect(7,7,u-14,d-14)),g.fillStyle=s,g.textAlign="center",g.textBaseline="middle",o){const p=d/(i.length+.6);g.font=`${a} ${Math.min(p*.95,u*.8)}px ${r}`,[...i].forEach((y,b)=>g.fillText(y,u/2,p*(b+.8)))}else{const p=i.split(`
`);let y=d/p.length*.72;g.font=`${a} ${y}px ${r}`;const b=Math.max(...p.map(M=>g.measureText(M).width));b>u*.9&&(y*=u*.9/b,g.font=`${a} ${y}px ${r}`),p.forEach((M,I)=>g.fillText(M,u/2,d/2+(I-(p.length-1)/2)*y*1.12))}}),_=gi(m,!1);return new ce(new Jn(t,e),new ln({map:_,emissive:16777215,emissiveMap:_,emissiveIntensity:c}))}const er=64,xi={snow:{value:0},time:{value:0}};function Jh(i,t=1){return i.onBeforeCompile=e=>{e.uniforms.uSnow=xi.snow,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying float vUp;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vUp = normalize(mat3(modelMatrix) * objectNormal).y;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vUp; uniform float uSnow;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86,.9,.98), uSnow * ${t.toFixed(2)} * smoothstep(.35,.75,vUp));`)},i}function zx(){const i=kn(7),t=(l,c,h)=>{const f=Qn(l,c,()=>{}),u=Qn(l,c,d=>{d.fillStyle="#000",d.fillRect(0,0,l,c)});return h(f.getContext("2d"),u.getContext("2d")),{map:gi(f),emissiveMap:gi(u)}},e=(l,c,h,f,u,d,m,_=!0)=>{const g=l.createLinearGradient(h,f,h,f+d);if(g.addColorStop(0,"#8fb2c4"),g.addColorStop(.5,"#5b7686"),g.addColorStop(1,"#394a55"),l.fillStyle=g,l.fillRect(h,f,u,d),l.fillStyle="rgba(255,255,255,.18)",l.beginPath(),l.moveTo(h,f+d*.7),l.lineTo(h+u*.7,f),l.lineTo(h+u,f),l.lineTo(h,f+d),l.fill(),m&&(c.fillStyle=m,c.fillRect(h,f,u,d)),_){l.fillStyle="#fff",c.fillStyle="#000";for(const p of[l,c])p.fillRect(h+u/2-2,f,4,d),p.fillRect(h,f+d/2-2,u,4)}},n=()=>i()<.55?["#ffb650","#ffcf7d","#ff9f3d","#ffe0a0"][i()*4|0]:null,s=t(512,256,(l,c)=>{l.fillStyle="#e4e4e4",l.fillRect(0,0,512,256);for(let h=0;h<256;h+=11)l.fillStyle="rgba(0,0,0,.17)",l.fillRect(0,h,512,2),l.fillStyle="rgba(255,255,255,.35)",l.fillRect(0,h+2,512,2);[60,232,400].forEach((h,f)=>{l.fillStyle="#fff",l.fillRect(h-9,54,74,126),l.fillRect(h-14,176,84,9),l.fillStyle="rgba(0,0,0,.2)",l.fillRect(h-14,185,84,4),e(l,c,h,63,56,108,n())})}),r=t(512,512,(l,c)=>{l.fillStyle="#b9b0a8",l.fillRect(0,0,512,512);for(let h=0;h<512;h+=12)for(let f=-(h/12%2)*15;f<512;f+=30){const u=196+i()*50|0;l.fillStyle=`rgb(${u},${u-6},${u-10})`,l.fillRect(f,h,28,10)}l.fillStyle="#efe6d6",l.fillRect(0,0,512,20),l.fillStyle="rgba(0,0,0,.25)",l.fillRect(0,20,512,6),[44,172,300,428].forEach(h=>{l.fillStyle="#fbf3e2",l.beginPath(),l.arc(h+20,150,42,Math.PI,0),l.fill(),l.fillRect(h-22,148,84,240),l.fillRect(h-30,380,100,16);const f=n();e(l,c,h-10,150,60,226,f),l.fillStyle="#5b7686",l.beginPath(),l.arc(h+20,151,30,Math.PI,0),l.fill(),f&&(c.fillStyle=f,c.beginPath(),c.arc(h+20,151,30,Math.PI,0),c.fill())})}),a=t(1024,256,(l,c)=>{l.fillStyle="#d8d0c6",l.fillRect(0,0,1024,256);const h=["#b23a48","#2f6f5e","#d08c2f","#355c8a","#7a3b69"];for(let f=0;f<4;f++){const u=f*256;l.fillStyle=["#4a3428","#2f4038","#5b2f2a","#33415c"][f],l.fillRect(u+8,60,240,196),l.fillStyle="#f3ead8",l.fillRect(u+8,22,240,40),e(l,c,u+18,78,84,132,"#ffcf86",!1),e(l,c,u+154,78,84,132,"#ffc070",!1),e(l,c,u+110,88,36,150,"#ffb65a",!1);for(let d=0;d<14;d++){const m=u+22+d%7*11+(d>6?136:0);l.fillStyle=`hsl(${i()*360},55%,60%)`,l.fillRect(m,184-i()*16,8,26)}for(let d=0;d<12;d++)l.fillStyle=d%2?"#fff6e6":h[f],l.beginPath(),l.moveTo(u+14+d*19,52),l.lineTo(u+33+d*19,52),l.lineTo(u+33+d*19,86),l.arc(u+23.5+d*19,86,9.5,0,Math.PI),l.fill(),c.fillStyle="#000",c.fillRect(u+14+d*19,52,19,40)}}),o=t(512,256,(l,c)=>{l.fillStyle="#dedad2",l.fillRect(0,0,512,256);for(let h=0;h<900;h++)l.fillStyle=`rgba(${i()<.5?"0,0,0":"255,255,255"},.05)`,l.fillRect(i()*512,i()*256,4,4);l.fillStyle="#a89f92",l.fillRect(0,226,512,30),l.fillStyle="#c4bdb1",l.fillRect(0,0,512,26),[40,210,380].forEach(h=>{l.fillStyle="#fff",l.fillRect(h-6,74,104,102),e(l,c,h,80,92,90,n())})});return{siding:s,brick:r,shop:a,big:o}}const Qh={siding:[8,3],brick:[8,4],shop:[16,4],big:[12,5]},Ox=["#f2ead8","#c9d8dc","#e8c98d","#a9bfa1","#d99a7c","#f7f3ea","#8fa9b8","#c7b4d1","#e6d7a8","#b9735c","#9db58a","#eadfd0"],Bx=["#b5563f","#a4503d","#c4694c","#e6d3b0","#d8b98d","#9c4a3c","#cfd3c2","#b86b52"],tf=["#5d5650","#6b4a3c","#4a5258","#75604c","#584a44","#3f4a45"],kx=["#e8dcc4","#d9cbb4","#cfd6d4","#e2c9a8","#c9bba6"];function tu(i){let t=null;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length],r=Math.hypot(s[0]-n[0],s[1]-n[1]);if(r<.5)continue;const a=(s[0]-n[0])/r,o=(s[1]-n[1])/r;let l=1e9,c=-1e9,h=1e9,f=-1e9;for(const[d,m]of i){const _=d*a+m*o,g=-d*o+m*a;l=Math.min(l,_),c=Math.max(c,_),h=Math.min(h,g),f=Math.max(f,g)}const u=(c-l)*(f-h);if(!t||u<t.A){const d=(l+c)/2,m=(h+f)/2;t={A:u,ux:a,uz:o,w:c-l,d:f-h,cx:d*a-m*o,cz:d*o+m*a}}}return t}const Hx=i=>{let t=0;return i.forEach((e,n)=>{const s=i[(n+1)%i.length];t+=e[0]*s[1]-s[0]*e[1]}),Math.abs(t)/2};class ef{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,n,s,r,a=[0,0],o=[0,0],l=[0,0]){this.p.push(...t,...e,...n);for(let c=0;c<3;c++)this.n.push(...s),this.c.push(r.r,r.g,r.b);this.u.push(...a,...o,...l)}quad(t,e,n,s,r,a,o=0,l=0,c=1,h=1){this.tri(t,e,n,r,a,[o,l],[c,l],[c,h]),this.tri(t,n,s,r,a,[o,l],[c,h],[o,h])}geo(){const t=new Ae,e=(n,s,r)=>t.setAttribute(n,new fe(s,r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),e("uv",this.u,2),t}}async function Gx(i,t,e,n,s){const r={group:new Me,night:[],chunks:[],blocks:[]};i.add(r.group);const a=r.plain=Jh(new ln({vertexColors:!0}));r.glow=new sn({vertexColors:!0});const o=async D=>{s==null||s(D),await new Promise($=>setTimeout($))};await o("Rolling out the Sierra foothills");const l=await new Hp().loadAsync(e);l.colorSpace=dn,l.anisotropy=8,l.flipY=!1;const c=kn(3),h=gi(Qn(256,256,D=>{D.fillStyle="#808080",D.fillRect(0,0,256,256);for(let $=0;$<9e3;$++){const X=90+c()*90|0;D.fillStyle=`rgba(${X},${X},${X},.55)`,D.fillRect(c()*256,c()*256,1+c()*2,1+c()*5)}}));h.colorSpace=ui;const f=new ln({map:l});f.onBeforeCompile=D=>{D.uniforms.uSnow=xi.snow,D.uniforms.uDetail={value:h},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position.xz;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform float uSnow; uniform sampler2D uDetail;`).replace("#include <map_fragment>",`#include <map_fragment>
        float dt = texture2D(uDetail, vW*.11).r*.6 + texture2D(uDetail, vW*.023).g*.6;
        diffuseColor.rgb *= .32 + dt*1.35;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.84,.89,.97)*(.75+dt*.4), uSnow*.88);`)};const u=t.nx+1;for(let D=0;D<t.nz;D+=er)for(let $=0;$<t.nx;$+=er){const X=new Ae,et=er+1,st=new Float32Array(et*et*3),R=new Float32Array(et*et*3),E=new Float32Array(et*et*2),G=[];for(let tt=0;tt<et;tt++)for(let Y=0;Y<et;Y++){const Mt=Math.min($+Y,t.nx),ct=Math.min(D+tt,t.nz),J=tt*et+Y,ot=(Ct,Et)=>t.hm[Math.max(0,Math.min(t.nz,Et))*u+Math.max(0,Math.min(t.nx,Ct))]/100;st[J*3]=t.x0+Mt*t.cell,st[J*3+1]=ot(Mt,ct),st[J*3+2]=t.z0+ct*t.cell;const Q=ot(Mt-1,ct)-ot(Mt+1,ct),lt=ot(Mt,ct-1)-ot(Mt,ct+1),Rt=Math.hypot(Q,lt,16);R[J*3]=Q/Rt,R[J*3+1]=16/Rt,R[J*3+2]=lt/Rt,E[J*2]=Mt/t.nx,E[J*2+1]=ct/t.nz,Y<er&&tt<er&&G.push(J,J+et,J+1,J+1,J+et,J+et+1)}X.setAttribute("position",new we(st,3)),X.setAttribute("normal",new we(R,3)),X.setAttribute("uv",new we(E,2)),X.setIndex(G);const q=new ce(X,f);q.receiveShadow=!0,r.group.add(q)}{const D=t.far,$=D.n+1,X=[],et=[],st=[],R=new kt;for(let q=0;q<$;q++)for(let tt=0;tt<$;tt++){const Y=D.x0+tt*D.cell,Mt=D.z0+q*D.cell,ct=Y>t.x0+20&&Y<t.x1-20&&Mt>t.z0+20&&Mt<t.z1-20;if(X.push(Y,n[q*$+tt]/50-(ct?60:1.5),Mt),R.set("#5d6f42").offsetHSL(Math.sin(Y*.004)*.02,0,Math.sin(Mt*.006+Y*.003)*.04),et.push(R.r,R.g,R.b),tt<D.n&&q<D.n){const J=q*$+tt;st.push(J,J+$,J+1,J+1,J+$,J+$+1)}}const E=new Ae;E.setAttribute("position",new fe(X,3)),E.setAttribute("color",new fe(et,3)),E.setIndex(st),E.computeVertexNormals();const G=new ce(E,a);G.userData.far=!0,r.group.add(G)}const d=(D,$)=>`${Math.floor((D-t.x0)/512)},${Math.floor(($-t.z0)/512)}`,m=()=>{const D=new Map;return{m:D,get($,X){const et=d($,X);let st=D.get(et);return st||D.set(et,st=new ef),st}}};await o("Paving Main Street");const _=m(),g=D=>new kt(D),p=[0,1,0],y={pedestrian:g("#a4624c"),service:g("#66656a"),track:g("#a08258"),motorway:g("#77767a"),trunk:g("#747377"),motorway_link:g("#737276")},b=g("#5d5d63"),M=g("#b9b2a6"),I=g("#f0b429"),L=g("#e9e6dc"),z=g("#a9a59c"),B=(D,$,X,et,st,R)=>{for(let E=0;E+1<D.length;E++){const G=D[E],q=D[E+1],tt=_.get(G.x,G.z),Y=(Mt,ct)=>{const J=Mt.x+Mt.nx*ct,ot=Mt.z+Mt.nz*ct;return[J,(Mt.deck?Mt.y:Math.max(Mt.y-.5,t.terrain(J,ot))+.14)+et,ot]};tt.quad(Y(G,X),Y(G,$),Y(q,$),Y(q,X),p,st)}},S=new Uint8Array(t.nodes.length);t.adj.forEach((D,$)=>{D.filter(X=>t.ways[X.way].c!=="service").length>2&&(S[$]=1)});const w=["track","service","pedestrian","residential","unclassified","tertiary_link","secondary_link","motorway_link","trunk_link","tertiary","secondary","trunk","motorway"];r.lamps=[];for(const D of t.ways){const $=D.n.map(J=>t.nodes[J]),X=[];for(let J=0;J+1<$.length;J++){const[ot,Q]=$[J],[lt,Rt]=$[J+1],Ct=Math.hypot(lt-ot,Rt-Q),Et=Math.max(1,Math.ceil(Ct/4));for(let yt=J?1:0;yt<=Et;yt++){const V=yt/Et,mt=ot+(lt-ot)*V,dt=Q+(Rt-Q)*V;X.push({x:mt,z:dt,y:D.h?D.h[J]+(D.h[J+1]-D.h[J])*V+.16:t.terrain(mt,dt),deck:!!D.h,j:yt===Et?S[D.n[J+1]]:yt===0?S[D.n[J]]:0})}}let et=0;X.forEach((J,ot)=>{const Q=X[Math.max(0,ot-1)],lt=X[Math.min(X.length-1,ot+1)],Rt=Math.hypot(lt.x-Q.x,lt.z-Q.z)||1;J.nx=(lt.z-Q.z)/Rt,J.nz=-(lt.x-Q.x)/Rt,ot&&(et+=Math.hypot(J.x-Q.x,J.z-Q.z)),J.s=et});const st=D.w/2,R=w.indexOf(D.c)*.007,E=/secondary$|tertiary$/.test(D.c),G=D.c==="motorway"||D.c==="trunk",q=X[X.length>>1],tt=Math.hypot(q.x-40,q.z-20)<330;!D.h&&(E||tt&&D.c==="residential")&&B(X,-st-1.9,st+1.9,-.06,M);const Y=D.c==="pedestrian"&&!tt?y.service:y[D.c]||b;B(X,-st,st,R,Y);for(const J of[X[0],X[X.length-1]]){const ot=_.get(J.x,J.z),Q=lt=>{const Rt=J.x+Math.cos(lt)*st,Ct=J.z+Math.sin(lt)*st;return[Rt,(J.deck?J.y:Math.max(J.y-.5,t.terrain(Rt,Ct))+.14)+R-.003,Ct]};for(let lt=0;lt<10;lt++)ot.tri([J.x,J.y+(J.deck?0:.14)+R-.003,J.z],Q((lt+1)*.6283),Q(lt*.6283),p,Y)}const Mt=X.filter(J=>J.j).map(J=>J.s),ct=J=>Mt.every(ot=>Math.abs(ot-J.s)>11);for(let J=0;J+1<X.length;J++){const ot=X.slice(J,J+2);!ct(ot[0])||!ct(ot[1])||(E&&!D.o&&(B(ot,.1,.26,.1,I),B(ot,-.26,-.1,.1,I)),(E||G||D.c==="motorway_link")&&(B(ot,st-.5,st-.34,.1,L),B(ot,-st+.34,-st+.5,.1,G||D.c==="motorway_link"?I:L)),(G||E&&D.o)&&J%3===0&&B(ot,-.09,.09,.1,L),D.c==="pedestrian"&&tt&&J%2&&B(ot,-st+.4,st-.4,.05,g("#8d4f3d")))}if(D.b){const J=_;D.h.length>2;for(let ot=0;ot+1<X.length;ot++)for(const Q of[-1,1]){const lt=X[ot],Rt=X[ot+1],Ct=st*Q,Et=[lt.nx*Q,0,lt.nz*Q],yt=[lt.x+lt.nx*Ct,lt.y,lt.z+lt.nz*Ct],V=[Rt.x+Rt.nx*Ct,Rt.y,Rt.z+Rt.nz*Ct],mt=(xt,rt,Ft=0)=>[xt[0]-Et[0]*Ft,xt[1]+rt,xt[2]-Et[2]*Ft],dt=J.get(lt.x,lt.z),Lt=Q>0?(xt,rt,Ft,Vt,he)=>dt.quad(xt,rt,Ft,Vt,he,z):(xt,rt,Ft,Vt,he)=>dt.quad(rt,xt,Vt,Ft,he,z);Lt(mt(yt,-1.1),mt(V,-1.1),mt(V,.85),mt(yt,.85),Et),Lt(mt(V,-.1,.3),mt(yt,-.1,.3),mt(yt,.85,.3),mt(V,.85,.3),Et.map(xt=>-xt)),Lt(mt(yt,.85),mt(V,.85),mt(V,.85,.3),mt(yt,.85,.3),p)}for(let ot=0;ot+1<X.length;ot++){const Q=X[ot],lt=X[ot+1],Rt=(Ct,Et)=>[Ct.x+Ct.nx*Et,Ct.y-1.1,Ct.z+Ct.nz*Et];_.get(Q.x,Q.z).quad(Rt(Q,-st),Rt(Q,st),Rt(lt,st),Rt(lt,-st),[0,-1,0],z)}}if(tt&&(E||D.c==="pedestrian")&&!D.h)for(let J=9;J<et;J+=26){const ot=X.findIndex(yt=>yt.s>=J),Q=X[ot],lt=(J/26|0)%2?1:-1,Rt=(st+(D.c==="pedestrian"?-.6:1.1))*lt,Ct=Q.x+Q.nx*Rt,Et=Q.z+Q.nz*Rt;!t.inBuilding(Ct,Et,.5)&&t.segs.at(Ct,Et).every(yt=>t.ways[yt.way]===D||Math.hypot((yt.ax+yt.bx)/2-Ct,(yt.az+yt.bz)/2-Et)>9)&&r.lamps.push([Ct,Et])}}const x=new ln({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:en});x.onBeforeCompile=D=>{D.uniforms.uSnow=xi.snow,D.uniforms.uDetail={value:h},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position.xz;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform float uSnow; uniform sampler2D uDetail;`).replace("#include <color_fragment>",`#include <color_fragment>
float dt = texture2D(uDetail, vW*.31).r*.5+texture2D(uDetail, vW*.037).r*.5; diffuseColor.rgb *= .62+dt*.76; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8,.85,.93), uSnow*.42*smoothstep(.40,.62,dt));`)};for(const D of _.m.values()){const $=new ce(D.geo(),x);$.receiveShadow=!0,r.group.add($)}await o("Raising 3,764 real buildings");const v=zx(),T={},A=m();r.facadeMats=[];for(const D in Qh){T[D]=m();const $=new ln({vertexColors:!0,...v[D],emissive:16777215,emissiveIntensity:0});T[D].mat=$,r.facadeMats.push($)}const P=g("#f6f0e4"),U=(D,$,X,et,st,R=0)=>{const[E,G]=Qh[et],q=T[et].get(D.cx,D.cz);for(let tt=0;tt<D.p.length;tt++){const Y=D.p[tt],Mt=D.p[(tt+1)%D.p.length],ct=Mt[0]-Y[0],J=Mt[1]-Y[1],ot=Math.hypot(ct,J);if(ot<.05)continue;const Q=J/ot,lt=-ct/ot,Rt=ot<E/4?ot/E*.15:Math.max(et==="shop"?.25:1/3,Math.round(ot/E*(et==="shop"||et==="brick"?4:3))/(et==="shop"||et==="brick"?4:3)),Ct=(tt*3+D.id)%4/4*(et==="shop"||et==="brick"?1:0);q.quad([Mt[0],$,Mt[1]],[Y[0],$,Y[1]],[Y[0],X,Y[1]],[Mt[0],X,Mt[1]],[Q,0,lt],st,Ct,0,Ct+Rt,(X-$)/G)}},H=(D,$,X)=>{const et=A.get(D.cx,D.cz),st=D.p.map(R=>new It(R[0],R[1]));for(const[R,E,G]of Ai.triangulateShape(st,[])){const q=[R,E,G].map(Y=>[D.p[Y][0],$,D.p[Y][1]]),tt=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);et.tri(q[0],tt>0?q[2]:q[1],tt>0?q[1]:q[2],p,X)}},k=(D,$,X,et,st)=>{const R=A.get(D.cx,D.cz),E=D.p.length;for(let G=0;G<E;G++){const q=D.p[G],tt=D.p[(G+1)%E],Y=tt[0]-q[0],Mt=tt[1]-q[1],ct=Math.hypot(Y,Mt);if(ct<.3)continue;const J=Mt/ct,ot=-Y/ct,Q=[q[0]+J*et-Y/ct*et,q[1]+ot*et-Mt/ct*et],lt=[tt[0]+J*et+Y/ct*et,tt[1]+ot*et+Mt/ct*et];R.quad([lt[0],$,lt[1]],[Q[0],$,Q[1]],[Q[0],X,Q[1]],[lt[0],X,lt[1]],[J,0,ot],st),R.quad([lt[0],X,lt[1]],[Q[0],X,Q[1]],[q[0],X,q[1]],[tt[0],X,tt[1]],p,st)}},F=kn(1850),Z=D=>D[F()*D.length|0];for(const D of t.buildings){const $=Math.min(D.lo,D.floor)-1;if((D.lo+D.hi)/2,D.top=6,D.lm)continue;const X=g("#fff");if(D.k==="brick"){const et=D.l?Math.max(1,D.l):F()<.72?2:1,st=D.floor+4+(et-1)*4;X.set(Z(Bx)).offsetHSL(0,0,(F()-.5)*.06),U(D,D.floor,D.floor+4,"shop",g("#fff").lerp(X,.25)),$<D.floor&&k(D,$,D.floor+.02,.04,g("#8a8178")),et>1&&U(D,D.floor+4,st,"brick",X);const R=.7+F()*.8;k(D,st,st+R,.06,X),k(D,st+R-.3,st+R,.35,Z([P,g("#6b3a30"),g("#3f5a4c"),g("#d9b36a")])),H(D,st+.1,g(Z(tf))),D.top=st+R-D.floor}else if(D.k==="big"){const et=D.hi+(D.l>1?D.l*3.6:5.4);X.set(Z(kx)),U(D,$,et,"big",X),k(D,et-.2,et+.7,.2,g(Z(["#8b4a3a","#4f6b5c","#7b6a55","#3f5870"]))),H(D,et+.05,g("#98948c")),D.top=et-D.hi}else if(D.k==="canopy"){A.get(D.cx,D.cz);const et=D.hi+4.6;k(D,et,et+.7,.1,g("#f3f3f3")),H(D,et+.7,g("#dadada")),H(D,et,g("#cccccc"))}else{const et=tu(D.p),st=Hx(D.p),R=D.k==="shed",E=R?1:D.l||(st>95&&F()<.35?2:1),G=D.hi+(R?2.3:E*3),q=g(Z(tf));if(X.set(Z(Ox)),D.top=G-D.hi+2,R?k(D,$,G,0,X):(U(D,D.hi,G,"siding",X),$<D.hi&&k(D,$,D.hi+.01,.03,g("#8f877c"))),st/et.A>.62){const tt=et.w>=et.d,Y=tt?et.ux:-et.uz,Mt=tt?et.uz:et.ux,ct=(tt?et.w:et.d)/2,J=(tt?et.d:et.w)/2,ot=R?.2:.55,Q=J*(.5+F()*.25),lt=A.get(D.cx,D.cz),Rt=(yt,V,mt)=>[et.cx+yt*Y-V*Mt,mt,et.cz+yt*Mt+V*Y],Ct=Math.hypot(J,Q),Et=Q/J*ot;for(const yt of[-1,1]){const V=[-Mt*yt*Q/Ct,J/Ct,Y*yt*Q/Ct],mt=Rt(-ct-ot,yt*(J+ot),G-Et),dt=Rt(ct+ot,yt*(J+ot),G-Et),Lt=Rt(ct+ot,0,G+Q),xt=Rt(-ct-ot,0,G+Q),rt=Ue=>[Ue[0],Ue[1]-.22,Ue[2]];yt>0?lt.quad(mt,dt,Lt,xt,V,q):lt.quad(dt,mt,xt,Lt,V,q);const Ft=V.map(Ue=>-Ue),Vt=P;yt>0?lt.quad(rt(dt),rt(mt),rt(xt),rt(Lt),Ft,Vt):lt.quad(rt(mt),rt(dt),rt(Lt),rt(xt),Ft,Vt);const he=[-Mt*yt,0,Y*yt];yt>0?lt.quad(rt(mt),rt(dt),dt,mt,he,Vt):lt.quad(rt(dt),rt(mt),mt,dt,he,Vt);for(const Ue of[-1,1]){const ki=Rt(Ue*(ct+ot),yt*(J+ot),G-Et),Sn=Rt(Ue*(ct+ot),0,G+Q),ds=[Y*Ue,0,Mt*Ue];Ue*yt<0?lt.quad(rt(ki),rt(Sn),Sn,ki,ds,Vt):lt.quad(rt(Sn),rt(ki),ki,Sn,ds,Vt)}const ie=[Rt(yt*ct,-J,G),Rt(yt*ct,J,G),Rt(yt*ct,0,G+Q)],bn=[Y*yt,0,Mt*yt];yt>0?lt.tri(ie[1],ie[0],ie[2],bn,X):lt.tri(ie[0],ie[1],ie[2],bn,X)}if(!R&&F()<.45){const yt=Rt(ct*(F()-.5),J*.4,0),V=G+Q*.3,mt=g("#9a5a48"),dt=.4;for(const[Lt,xt,rt]of[[[-dt,-dt],[dt,-dt],[0,0,-1]],[[dt,-dt],[dt,dt],[1,0,0]],[[dt,dt],[-dt,dt],[0,0,1]],[[-dt,dt],[-dt,-dt],[-1,0,0]]])lt.quad([yt[0]+xt[0],V,yt[2]+xt[1]],[yt[0]+Lt[0],V,yt[2]+Lt[1]],[yt[0]+Lt[0],G+Q+.8,yt[2]+Lt[1]],[yt[0]+xt[0],G+Q+.8,yt[2]+xt[1]],rt,mt);lt.quad([yt[0]-dt,G+Q+.8,yt[2]+dt],[yt[0]+dt,G+Q+.8,yt[2]+dt],[yt[0]+dt,G+Q+.8,yt[2]-dt],[yt[0]-dt,G+Q+.8,yt[2]-dt],p,g("#444"))}}else k(D,G-.15,G+.35,.3,P),H(D,G+.3,q)}}const _t=r.blocks,Ut=(D,$)=>{const X=new ce(D,$);X.castShadow=X.receiveShadow=!0,D.computeBoundingSphere(),r.group.add(X)};for(const D in T)for(const $ of T[D].m.values())Ut($.geo(),T[D].mat);for(const D of A.m.values())Ut(D.geo(),a);await o("Planting pines, oaks and maples");const Ht=[Vx(),rf("#5f7a35",5),Wx(),rf("#d9762b",9)],Jt=[nf(13.5,2.6,4),sf("#5f7a35"),nf(11.5,2.2,.8),sf("#d9762b")],Zt=new Map;for(const D of t.trees){const $=d(D.x,D.z)+","+D.k;(Zt.get($)||Zt.set($,[]).get($)).push(D)}const at=[],pt=Jh(new ln({vertexColors:!0}),.8),gt=new ze,Tt=new kt;for(const[D,$]of Zt){const X=+D.split(",")[2],et=new Di(Ht[X],pt,$.length);et.castShadow=!0,$.forEach((st,R)=>{st.mesh=et,st.i=R,st.y=t.terrain(st.x,st.z)-.15,gt.position.set(st.x,st.y,st.z),gt.rotation.set(0,st.x*7%6.28,0);const E=st.s*(X===0?1.15:1);gt.scale.set(E,E*(.85+(st.z*13%1+1)%1*.35),E),gt.updateMatrix(),et.setMatrixAt(R,gt.matrix);const G=.82+(st.x*3.7%1+1)%1*.32;X===3?Tt.setHSL(.02+(st.z*1.7%1+1)%1*.11,.62,.72):Tt.setRGB(G*(1+((st.z*.77%1+1)%1-.5)*.25),G,G*.92),et.setColorAt(R,Tt)}),et.computeBoundingSphere(),r.group.add(et),at.push({m:et,near:Ht[X],far:Jt[X],c:et.boundingSphere.center,r:et.boundingSphere.radius})}r.lod=(D,$,X,et=130)=>{for(const st of _t)st.m.userData.off||(st.m.visible=Math.hypot(st.c.x-D,st.c.z-$)-st.r<X);for(const st of at){const R=Math.hypot(st.c.x-D,st.c.z-$)-st.r,E=R>et?st.far:st.near;st.m.geometry!==E&&(st.m.geometry=E),st.m.castShadow=R<90,st.m.visible=R<X}};const Pt=new ef,Wt=g("#4c94a8");for(const D of t.creeks)for(let $=0;$+1<D.p.length;$++){const[X,et]=D.p[$],[st,R]=D.p[$+1],E=Math.hypot(st-X,R-et),G=Math.ceil(E/5),q=(R-et)/E*1.7,tt=-(st-X)/E*1.7;for(let Y=0;Y<G;Y++){const Mt=(ct,J)=>{const ot=X+(st-X)*ct,Q=et+(R-et)*ct;return[ot+q*J,t.terrain(ot+q*J,Q+tt*J)+.1,Q+tt*J]};Pt.quad(Mt(Y/G,1),Mt(Y/G,-1),Mt((Y+1)/G,-1),Mt((Y+1)/G,1),p,Wt)}}for(const D of t.ponds){const $=D.p.slice(0,-1).map(X=>new It(...X));for(const X of Ai.triangulateShape($,[]))Pt.tri(...X.map(et=>[$[et].x,D.y-.05,$[et].y]),p,Wt)}const ee=new yc({vertexColors:!0,shininess:120,specular:10075084,transparent:!0,opacity:.88,side:en,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});r.group.add(new ce(Pt.geo(),ee));const O=new qt;O.cyl(0,0,0,.2,.14,.5,"#1f3a30",8).cyl(0,.5,0,.07,.05,3.1,"#1f3a30",6).cyl(0,3.6,0,.12,.24,.12,"#1f3a30",6).cyl(0,4.3,0,.28,.03,.3,"#1f3a30",6);const vt=Bn(O.parts),ft=Ar(new ge(.24,.14,.6,6).toNonIndexed(),"#ffffff");ft.translate(0,4,0),r.lampGlow=new sn({color:16773840});const ut=new Di(vt,a,r.lamps.length),ht=new Di(ft,r.lampGlow,r.lamps.length);return ut.castShadow=!0,r.lamps.forEach(([D,$],X)=>{gt.position.set(D,t.terrain(D,$),$),gt.rotation.set(0,0,0),gt.scale.setScalar(1),gt.updateMatrix(),ut.setMatrixAt(X,gt.matrix),ht.setMatrixAt(X,gt.matrix),t.addProp(D,$,.12,4)}),r.group.add(ut,ht),r.cull=D=>{D.updateMatrixWorld(!0);const $=new Bi,X=new cs;for(const et of D.children)et.userData.far||at.some(st=>st.m===et)||($.setFromObject(et).getBoundingSphere(X),X.radius<900&&_t.push({m:et,c:X.center.clone(),r:X.radius}))},r.cull(r.group),r}function Ec(i,t,e){const n=kn(e),s=i.attributes.position,r=new Map;for(let a=0;a<s.count;a++){const o=[s.getX(a),s.getY(a),s.getZ(a)].map(c=>c.toFixed(2)).join();let l=r.get(o);l||r.set(o,l=[n()-.5,n()-.5,n()-.5]),s.setXYZ(a,s.getX(a)+l[0]*t,s.getY(a)+l[1]*t,s.getZ(a)+l[2]*t)}return i.computeVertexNormals(),i}function Dr(i,t,e,n,s){const r=new kt(t),a=new kt(e),o=new kt,l=i.attributes.position,c=new Float32Array(l.count*3);for(let h=0;h<l.count;h++)o.lerpColors(r,a,Math.max(0,Math.min(1,(l.getY(h)-n)/(s-n)))),c.set([o.r,o.g,o.b],h*3);return i.setAttribute("color",new we(c,3)),i.deleteAttribute("uv"),i}function Ur(i,t,e){const n=new ge(i*.6,i,t,5,1,!0).toNonIndexed();return n.translate(0,t/2,0),n.deleteAttribute("uv"),Ar(n,e)}function nf(i,t,e){const n=new Cn(t,i,5,1,!0).toNonIndexed();return n.translate(0,e+i/2,0),Bn([Ur(.4,e+1,"#8a5a3c"),Dr(n,"#2b452c","#587a40",e,e+i)])}function sf(i){const t=new Ka(3,0);return t.scale(1,.8,1),t.translate(0,4.9,0),Bn([Ur(.4,3,"#6b5442"),Dr(t,"#"+new kt(i).multiplyScalar(.45).getHexString(),"#"+new kt(i).offsetHSL(.02,0,.1).getHexString(),2.8,7.2)])}function Vx(){const i=[Ur(.42,9,"#8a5a3c")];for(let t=0;t<5;t++){const e=4.6+t*2.5,n=2.9-t*.5,s=Ec(new Cn(n,4,7,1,!0).toNonIndexed(),.7,t+2);s.translate(0,e+1.6,0),i.push(Dr(s,"#28402a","#58793f",e-.6,e+3.4))}return Bn(i)}function Wx(){const i=[Ur(.35,2,"#7a4a35")];for(let t=0;t<4;t++){const e=Ec(new Cn(2.4-t*.48,3.8,7,1,!0).toNonIndexed(),.45,t+20);e.translate(0,2.6+t*2.1,0),i.push(Dr(e,"#2f4d30","#6e8a4a",.8+t*2.1,4.5+t*2.1))}return Bn(i)}function rf(i,t){const e=kn(t),n=[Ur(.4,4,"#6b5442")],s="#"+new kt(i).offsetHSL(.02,0,.12).getHexString(),r="#"+new kt(i).multiplyScalar(.42).getHexString();for(const[a,o,l,c]of[[0,5.4,0,2.6],[1.7,4.6,.5,1.8],[-1.5,4.7,.9,1.9],[.2,4.5,-1.7,1.8]]){const h=Ec(new Ka(c,c>1.85?1:0),.75,t+(e()*99|0));h.scale(1,.8,1),h.translate(a,o,l),n.push(Dr(h,r,s,2.8,7.4))}return Bn(n)}const Ja={day:{name:"Golden Afternoon",icon:"☀️",top:"#2f7fd0",mid:"#8cc6ec",low:"#f6e6c4",sun:"#fff0cf",sunI:3.3,hemi:"#d3e6ff",ground:"#b5a27a",hemiI:2.5,dir:[-.55,.62,.5],fog:"#cfdde0",near:260,far:1900,win:.02,exp:1,snow:0},sunset:{name:"Sierra Sunset",icon:"🌇",top:"#33457f",mid:"#e0785c",low:"#ffc46b",sun:"#ffb066",sunI:3,hemi:"#e6c0b0",ground:"#a88668",hemiI:2.2,dir:[-.85,.27,.3],fog:"#e8a688",near:180,far:1500,win:.75,exp:1,snow:0},xmas:{name:"Cornish Christmas",icon:"🎄",top:"#0a1233",mid:"#26346b",low:"#6d6a97",sun:"#a9bfff",sunI:1.15,hemi:"#7f92d8",ground:"#7a82b4",hemiI:2,dir:[.4,.7,-.45],fog:"#46507f",near:90,far:950,win:1.35,exp:1.1,snow:1}};function Xx(i){const t={top:{value:new kt},mid:{value:new kt},low:{value:new kt},sunC:{value:new kt},sun:{value:new W(0,1,0)},t:xi.time,stars:{value:0},oct:{value:5}},e=new ce(new Ce(3200,32,20),new In({side:cn,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 top,mid,low,sunC,sun; uniform float t,stars,oct;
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
#include`)}));return e.renderOrder=5,e.frustumCulled=!1,i.add(e),{mesh:e,u:t}}const Rn=[{id:"holbrooke",name:"Holbrooke Hotel",icon:"🏨",fact:"Open since the Gold Rush era: the Holbrooke dates to 1862, and guests are said to have included Mark Twain.",bean:"Do they have a pet policy? I AM the pet policy."},{id:"deloro",name:"Del Oro Theatre",icon:"🎬",fact:"This Art Deco movie palace opened in 1942. Its neon tower is the easiest thing to spot downtown.",bean:"One popcorn please. On the floor. That’s where I eat it."},{id:"arts",name:"The Center for the Arts",icon:"🎭",fact:"Concerts, comedy and theatre fill this West Main Street hall all year.",bean:"I do a one-dog show. It’s mostly howling."},{id:"lola",name:"Lola Montez House",icon:"💃",fact:"Dancer Lola Montez, famous for her “Spider Dance”, lived here in the 1850s and kept a pet bear.",bean:"A pet BEAR? So that’s where Major learned to drive."},{id:"library",name:"Royce Branch Library",icon:"📚",fact:"A Carnegie library named for philosopher Josiah Royce, who was born in Grass Valley in 1855.",bean:"I have devoured many books. Literally."},{id:"clock",name:"Main & Mill Clock Tower",icon:"🕰️",fact:"Mill Street’s storefronts meet Main Street here, in the heart of the historic downtown.",bean:"It’s dinner o’clock. It’s always dinner o’clock."},{id:"emmanuel",name:"Emmanuel Episcopal Church",icon:"⛪",fact:"Built in 1858, this is one of the oldest churches in the Gold Country.",bean:"Bless this bone."},{id:"stjoseph",name:"St. Joseph’s Cultural Center",icon:"🌹",fact:"Once Mount Saint Mary’s convent and orphanage, founded in the 1860s. It now has a rose garden and a museum.",bean:"I smelled every rose. And one bee. Ow."},{id:"stpatrick",name:"St. Patrick’s Church",icon:"☘️",fact:"Irish miners helped build Grass Valley’s Catholic community in the 1850s.",bean:"I’m wearing green on the inside. I ate grass."},{id:"cottage",name:"Bourn Cottage",icon:"🏡",fact:"Architect Willis Polk designed this stone “cottage” in the 1890s for the owner of the Empire Mine.",bean:"If this is a cottage, my kennel is a crumb."},{id:"empire",name:"Empire Mine",icon:"⛏️",fact:"Miners took 5.8 million ounces of gold from 367 miles of tunnels here between 1850 and 1956.",bean:"367 miles of digging?! These are my people."},{id:"headframe",name:"Rowe Headframe",icon:"🗼",fact:"Headframes held the wheels that hoisted ore, and miners, out of the deep shafts.",bean:"World’s tallest scratching post. Don’t tell Tiger."},{id:"northstar",name:"North Star Mining Museum",icon:"⚙️",fact:"This old powerhouse holds a 30-foot Pelton wheel, driven by jets of water to power the mine.",bean:"A hamster wheel for a VERY big hamster."},{id:"fair",name:"Nevada County Fairgrounds",icon:"🎡",fact:"Tall ponderosa pines shade the fairgrounds, home of the county fair and the Draft Horse Classic.",bean:"Corn dogs?! Wait. Corn… DOGS?"},{id:"gilmore",name:"Lyman Gilmore School",icon:"✈️",fact:"Aviation pioneer Lyman Gilmore, who claimed a powered flight in 1902, had his airfield on this site.",bean:"Ears out. Ready for take-off."},{id:"condon",name:"Condon Park",icon:"🥏",fact:"Condon Park has a disc golf course under the trees, a skatepark and the LOVE Building.",bean:"They throw frisbees at POLES here. What a waste."},{id:"memorial",name:"Memorial Park",icon:"🛝",fact:"Generations of kids have swum, played ball and picnicked at Memorial Park.",bean:"I am an excellent shortstop. I never give the ball back."},{id:"cityhall",name:"Grass Valley City Hall",icon:"🏛️",fact:"Grass Valley was incorporated in 1860 and grew into the biggest town in Nevada County’s mining country.",bean:"I’m running for mayor. Okay, I’m running for a squirrel."}];function qx(i,t,e){const n=new Me,s=[];e.add(n);const r=kn(49),a={};i.buildings.forEach(x=>{x.lm&&(a[x.lm]=x)});const o=(x,v,T=A=>A!=="service"&&A!=="track")=>{let A={d:1e9};for(const P of i.ways)if(!(!T(P.c)||P.b))for(let U=0;U+1<P.n.length;U++){const H=i.nodes[P.n[U]],k=i.nodes[P.n[U+1]];if(Math.abs(H[0]-x)>400||Math.abs(H[1]-v)>400)continue;const F=or(x,v,H[0],H[1],k[0],k[1]);F.d<A.d&&(A=F)}return A},l={},c={},h=(x,v)=>{const T=a[x],A=tu(T.p),P=v?{x:v[0],z:v[1]}:["cottage","love","clubhouse","headframe","northstar"].includes(x)?o(A.cx,A.cz,Z=>Z!=="track"):o(A.cx,A.cz);let U=null;for(const[Z,_t,Ut,Ht]of[[A.ux,A.uz,A.d,A.w],[-A.ux,-A.uz,A.d,A.w],[-A.uz,A.ux,A.w,A.d],[A.uz,-A.ux,A.w,A.d]]){const Jt=Z*(P.x-A.cx)+_t*(P.z-A.cz);(!U||Jt>U.s)&&(U={s:Jt,dx:Z,dz:_t,w:Ut,d:Ht})}const H=new Me;H.position.set(A.cx,T.floor,A.cz),H.rotation.y=Math.atan2(U.dx,U.dz),n.add(H),T.top=12;const k=A.cx+U.dx*(U.d/2+8),F=A.cz+U.dz*(U.d/2+8);return c[x]=[k,F],{g:H,w:U.w,d:U.d,drop:Math.max(.5,T.floor-T.lo+1),b:T}},f=t.paneMat=new ln({vertexColors:!0,emissive:16758622,emissiveIntensity:0}),u=(x,v)=>(x.g.add(v.mesh(t.plain,t.glow)),v.pk&&x.g.add(v.pk.mesh(f)),x.g),d=(x,v,T="#8a8178")=>v.box(0,-x.drop,0,x.w+.3,x.drop+.15,x.d+.3,T),m=(x,v,T,A,P,U,H=0,k="#fbf6ea")=>{x.box(v,T,A,H?.12:P+.3,U+.3,H?P+.3:.12,k),t.panes.push([x,v+(H?H*.05:0),T+.15,A+(H?0:.05),H?.12:P,U,H?P:.12])};t.panes=[];const _="#6f93a5",g=(x,v,T,A=1.1,P=2.1,U=1)=>{const H=Math.max(1,Math.round(v.d*U/4.5));for(const k of T)for(const F of[-1,1])for(let Z=0;Z<H;Z++)m(x,F*v.w*U/2,k,(-.5+(Z+.5)/H)*v.d*U,A,P,F)},p=x=>{x.pk=new qt;for(const v of t.panes)v[0]===x&&x.pk.box(v[1],v[2],v[3],v[4],v[5],v[6],_);t.panes=t.panes.filter(v=>v[0]!==x)},y=(x,v,T,A,P,U,H,k,F=0)=>{const Z=Lr(v,T,A,k);return Z.position.set(P,U,H),Z.rotation.y=F,x.g.add(Z),Z},b=(x,v,T,A,P,U,H,k)=>{x.box(v,0,T,P,A,P,H),x.box(v,A,T,P+.4,.3,P+.4,"#fff"),x.box(v,A+.3,T,P*.8,2.2,P*.8,H);for(const F of[-1,1])x.box(v+F*P*.4,A+.7,T,.1,1.4,.8,"#4a3a30"),x.box(v,A+.7,T+F*P*.4,.8,1.4,.1,"#4a3a30");x.hip(v,A+2.5,T,P*1.02,U,P*1.02,k,.01),x.box(v,A+2.5+U,T,.12,1.5,.12,"#ffe9a8").box(v,A+3.3+U,T,.8,.12,.12,"#ffe9a8")};{const x=h("holbrooke",[-30,-60]),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,8.6,x.d,"#a84f3a"),v.box(0,8.6,0,x.w+.7,.5,x.d+.7,"#f4ead6"),v.box(0,9.1,T-.3,x.w,.9,.4,"#a84f3a"),v.box(0,10,T-.3,x.w+.3,.2,.7,"#f4ead6"),v.box(0,8.4,0,x.w-1,.8,x.d-1,"#6b5d52");const A=Math.round(x.w/3.4);for(let P=0;P<A;P++){const U=-x.w/2+(P+.5)*x.w/A;m(v,U,5.2,T,1.1,2.3),v.add(new ge(.72,.72,.12,16,1,!1,0,Math.PI),"#fbf6ea",U,7.75,T,Math.PI/2,Math.PI/2,0),v.box(U,.1,T,1.9,3.1,.14,"#33483e"),t.panes.push([v,U,.5,T+.04,1.5,2.3,.14]),v.add(new ge(.95,.95,.14,18,1,!1,0,Math.PI),"#f4ead6",U,3.2,T+.02,Math.PI/2,Math.PI/2,0)}v.box(0,4.15,T+1.05,x.w,.22,2.2,"#f4ead6"),v.box(0,7.7,T+1.1,x.w+.4,.2,2.5,"#5a6b61");for(let P=0;P<=A;P++){const U=-x.w/2+.15+P*(x.w-.3)/A;v.box(U,0,T+2,.16,7.7,.16,"#fffaf0")}v.box(0,5.3,T+2,x.w,.1,.1,"#fffaf0");for(let P=-x.w/2+.3;P<x.w/2;P+=.42)v.box(P,4.35,T+2,.05,.95,.05,"#fffaf0");g(v,x,[1.1,5.2]),p(v),u(x,v),y(x,"HOLBROOKE HOTEL",Math.min(15,x.w*.6),1.35,0,8.32+.55,T+.46,{bg:"#1f3a30"}),y(x,"EST. 1862",3,.7,0,3.72,T+2.18,{bg:"#1f3a30"})}{const x=h("deloro",[-24,135]),v=new qt,T=x.d/2,A=x.w;d(x,v),v.box(0,0,-.5,A,9,x.d-1,"#e8d5b0"),v.box(0,0,T-.4,A,10.4,.8,"#f1e0bd");for(let P=0;P<3;P++)v.box(0,8.2+P*.7,T+.02,A,.22,.12,"#3fa39a");v.box(0,0,T-.2,5.4,14.5,1.6,"#f6e7c6"),v.box(0,14.5,T-.2,4.2,2.6,1.3,"#f1dcb2"),v.box(0,17.1,T-.2,3,2.6,1.05,"#f6e7c6"),v.box(0,19.7,T-.2,1.5,2.4,.8,"#f1dcb2"),v.cyl(0,22.1,T-.2,.22,.02,5.2,"#ffd97a",8),v.ball(0,22.3,T-.2,.5,"#ff6f61",!0);for(const P of[-1,1]){for(let U=0;U<4;U++)v.box(P*(1.15+U*.42),5.4,T+.66,.1,9-U*.4,.12,["#ff4f6d","#ffb03a","#35d0c3","#ff4f6d"][U],0,!0);v.box(P*A*.34,0,T+.04,A*.22,3,.1,"#5a2130")}v.box(0,3.6,T+1.9,A*.8,1.5,3.6,"#c93b4a"),v.box(0,3.45,T+1.9,A*.8+.2,.16,3.8,"#fff3c4",0,!0),v.box(0,5.1,T+1.9,A*.8+.2,.14,3.8,"#ffb03a",0,!0);for(let P=-A*.38;P<=A*.38;P+=.8)for(let U=.6;U<3.6;U+=.9)v.ball(P,3.42,T+U,.09,"#fff6d8",!0);for(const P of[-2,-.7,.7,2])v.box(P,0,T+.62,1.1,2.7,.1,"#35333b");v.box(0,0,T+1.4,1.5,2.2,1,"#e2b04a"),p(v),u(x,v),y(x,"DEL ORO",1.65,8.6,0,10.4,T+.68,{vertical:!0,bg:"#7a1f30",fg:"#ffe27a",font:"Impact, sans-serif",glow:1.1}),y(x,"NOW SHOWING: GOOD BOY 2",A*.74,1.1,0,4.36,T+3.73,{bg:"#fff8e4",fg:"#33202a",font:"Impact, sans-serif",glow:.8});for(const P of[-1,1])y(x,"BONES & BARKS",3.2,1.1,P*(A*.4+.03),4.36,T+1.9,{bg:"#fff8e4",fg:"#33202a",font:"Impact, sans-serif",glow:.8},P*Math.PI/2)}{const x=h("arts",[-100,-74]),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,9,x.d,"#c9bda8"),v.box(0,0,T+.1,x.w,9.8,.4,"#4b4f5a"),v.box(0,.2,T+.3,x.w*.8,3.2,.15,_);for(let A=-3;A<=3;A++)v.box(A*x.w*.11,.2,T+.36,.12,3.2,.14,"#22252c");v.box(0,3.5,T+1.4,x.w*.86,.35,2.4,"#e0584a"),v.box(0,9,0,x.w-.8,.1,x.d-.8,"#807a70");for(let A=0;A<5;A++)v.box(-x.w*.36+A*x.w*.18,4.5,T+.32,x.w*.08,3.9,.1,["#e0584a","#f0b23c","#46b5a3","#4b83c9","#a45bb5"][A],0,!0);for(const A of[-1,1])for(let P=0;P<5;P++)v.box(A*x.w/2,1,(-.4+P*.2)*x.d,.16,6.5,x.d*.1,P%2?"#4b4f5a":"#e0584a");u(x,v),y(x,`THE CENTER
FOR THE ARTS`,x.w*.58,2.6,0,6.6,T+.5,{bg:"#22252c",fg:"#ffffff",font:"Helvetica, Arial, sans-serif",border:!1,glow:.9})}{const x=h("lola",[-120,265]),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,4.2,x.d,"#fbf7ee"),v.gable(0,4.2,0,x.w+1,2.8,x.d+1,"#5b5148"),v.box(0,3,T+1,x.w+.6,.2,2.4,"#5b5148");for(let A=0;A<5;A++)v.box(-x.w/2+.2+A*(x.w-.4)/4,0,T+2,.2,3,.2,"#fff");v.box(0,-.4,T+1,x.w+.4,.5,2.4,"#b9a88e");for(const A of[-1,1]){m(v,A*x.w*.28,.9,T,1.1,1.7);for(const P of[-1,1])v.box(A*x.w*.28+P*.95,.85,T+.06,.5,2,.1,"#2f6b4f");v.box(A*x.w*.3,4.3,-1,.8,4.1,.8,"#9a5a48")}v.box(0,0,T+.05,1.2,2.5,.1,"#8a2f3b"),v.add(new Ce(.5,12,10),"#6b4630",x.w*.36,.6,T+1.3,0,0,0,1,1.2,1).ball(x.w*.36,1.45,T+1.4,.36,"#6b4630").ball(x.w*.36,1.4,T+1.72,.16,"#a9805c").ball(x.w*.36-.24,1.72,T+1.35,.12,"#6b4630").ball(x.w*.36+.24,1.72,T+1.35,.12,"#6b4630").ball(x.w*.36,1.45,T+1.87,.05,"#111"),g(v,x,[.9],1,1.6),p(v),u(x,v),y(x,"HOME OF LOLA MONTEZ",5.4,.7,0,3.55,T+2.24,{})}{const x=h("library",[-45,165]),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,6.4,x.d,"#b9654b"),v.box(0,6.4,0,x.w+.8,.6,x.d+.8,"#f1e8d6"),v.box(0,0,T+.8,6,5,1.6,"#f1e8d6"),v.gable(0,5,T+1,6.8,1.5,2.4,"#e2d6bf",!0);for(const A of[-2.4,-1,1,2.4])v.cyl(A,0,T+2,.28,.22,5,"#fffaf0");for(let A=0;A<3;A++)v.box(0,-.2-A*.2,T+2.2+A*.4,5.8,.3,.8,"#cfc6b4");v.box(0,0,T+1.62,1.6,3,.08,"#4d3324");for(const A of[-1,1])m(v,A*x.w*.36,1.7,T,1.4,2.8);g(v,x,[1.7],1.2,2.8),p(v),u(x,v),y(x,"PUBLIC LIBRARY",4.6,.62,0,4.62,T+2.32,{bg:"#e2d6bf",fg:"#4d3324",border:!1})}{const x=h("cityhall",[120,-110]),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,7,x.d,"#d9c7a6"),v.box(0,7,0,x.w+.8,.7,x.d+.8,"#8a5a40");const A=Math.max(3,Math.round(x.w/3));for(let P=0;P<A;P++){const U=-x.w/2+(P+.5)*x.w/A;m(v,U,4.2,T,1.2,1.7),m(v,U,.9,T,1.2,1.9)}g(v,x,[.9,4.2]),v.cyl(x.w*.4,7,T-1.4,.08,.05,7,"#ddd",6),v.box(x.w*.4+.95,12.4,T-1.4,1.9,1.2,.06,"#f3f3f3").box(x.w*.4+.95,12.4,T-1.4,1.9,.2,.08,"#c0392b"),p(v),u(x,v),y(x,"CITY OF GRASS VALLEY",x.w*.6,.9,0,7.35,T+.46,{})}{const x=h("union",[-24,110]),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w*.94,9,x.d*.94,"#e6dcc6"),v.box(0,9,0,x.w*.97,.8,x.d*.97,"#5a7a6b");const A=Math.max(3,Math.round(x.w/3));for(let P=0;P<A;P++){const U=(-.5+(P+.5)/A)*x.w*.94;m(v,U,5,T*.94,1.2,2.4),m(v,U,.6,T*.94,1.7,2.6)}g(v,x,[.9,5],1.1,2.1,.94),p(v),u(x,v),y(x,"THE UNION",x.w*.55,1.1,0,4.1,T*.94+.16,{bg:"#1c2b45"})}{const x=h("goldminers"),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,11,x.d,"#d8c39c"),v.hip(0,11,0,x.w+1.6,3.4,x.d+1.6,"#6a4a3a",.45);for(let A=0;A<3;A++)for(let P=-x.w/2+2;P<x.w/2-1;P+=3.4)m(v,P,A*3.6+1,T,1.5,1.7),v.box(P,A*3.6+1,-T,1.6,1.8,.14,_);g(v,x,[1,4.6,8.2],1.4,1.7),p(v),u(x,v),y(x,"GOLD MINERS INN",9,1.2,0,10.9,T+.9,{bg:"#5a2f22"})}for(const[x,v,T,A]of[["emmanuel","#b5483c","#4c4c54","EMMANUEL · 1858"],["stpatrick","#e9e0cd","#5b6b5a","ST. PATRICK’S"],["stjoseph","#b0614a","#55585c","ST. JOSEPH’S"]]){const P=h(x),U=new qt,H=P.d/2,k=P.w>P.d*1.3;if(d(P,U),U.box(0,0,0,P.w,6,P.d,v),U.gable(0,6,0,P.w+.8,Math.min(6.5,(k?P.d:P.w)*.5),P.d+.8,T,!k),x==="stpatrick")for(const F of[-1,1])b(U,F*P.w*.36,H-1,9,3.2,5,v,T);else b(U,k?0:P.w*.3,H,8.5,3.2,6.5,v,T);U.box(k?0:-P.w*.08,0,H+(k?1.62:.02),1.8,3,.12,"#5b3524");for(const F of[-1,1])for(let Z=-2;Z<=2;Z++)m(U,F*P.w/2,1.5,Z*P.d*.17,1,2.8,F,"#f0e2b8");t.panes.forEach(F=>{F[0]===U&&U.box(F[1],F[2],F[3],F[4],F[5],F[6],["#e2574c","#4c8fe2","#f0b73c","#58b368"][r()*4|0],0,!0)}),t.panes=t.panes.filter(F=>F[0]!==U),u(P,U),y(P,A,3.8,.7,k?0:-P.w*.08,3.7,H+(k?1.72:.12),{})}const M=(x,v,T,A,P,U,H)=>{x.box(v,T,A,P,U,H,"#8d8276");for(let k=0;k<P*U*.55;k++){const F=.35+r()*.6;x.box(v+(r()-.5)*(P-F),T+r()*(U-F*.6),A,F,F*.6,H+.12,["#9c9184","#7a7067","#a89a86","#8a7b68"][r()*4|0])}for(let k=0;k<H*U*.4;k++){const F=.35+r()*.6;x.box(v,T+r()*(U-F*.6),A+(r()-.5)*(H-F),P+.12,F*.6,F,["#9c9184","#7a7067","#a89a86"][r()*3|0])}};{const x=h("cottage",[1170,1170]),v=new qt,T=x.d/2;d(x,v),M(v,0,0,0,x.w*.96,4.2,x.d*.96),v.box(0,4.2,0,x.w*.97,2.6,x.d*.97,"#8e3f33"),v.gable(0,6.8,0,x.w+1.4,4.4,x.d+1.4,"#594a42");for(const A of[-1,1])v.gable(A*x.w*.28,5.4,T*.7,4.4,3.2,x.d*.55,"#594a42",!0),m(v,A*x.w*.28,4.6,T*.98,1.8,1.6),m(v,A*x.w*.28,1.2,T*.98,2,1.8),M(v,A*x.w*.42,4,-1,1.5,8.4,1.5);v.box(0,0,T,1.7,2.9,.3,"#3e2a20"),g(v,x,[1.2],1.6,1.7,.97),p(v),u(x,v)}{const x=h("clubhouse"),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,3.4,x.d,"#7f3b30"),v.gable(0,3.4,0,x.w+1.6,3.4,x.d+1.6,"#54473f");for(let A=-x.w/2+1.6;A<x.w/2;A+=3)m(v,A,1,T,1.3,1.5);p(v),u(x,v)}const I=(x,v,T="#6d4d35")=>{const A=new qt,P=1.5,U=3.6;for(const H of[-1,1])for(const k of[-1,1])A.beam([H*U,-1,k*U],[H*P,v,k*P],.26,T);for(let H=1;H<6;H++){const k=H/6,F=U+(P-U)*k,Z=v*k,_t=U+(P-U)*(k+1/6),Ut=v*(k+1/6);for(const Ht of[-1,1])A.beam([-F,Z,Ht*F],[F,Z,Ht*F],.13,T).beam([Ht*F,Z,-F],[Ht*F,Z,F],.13,T),H<6&&A.beam([-F,Z,Ht*F],[_t,Ut,Ht*_t],.09,T).beam([Ht*F,Z,F],[Ht*_t,Ut,-_t],.09,T)}A.beam([0,v-.5,2],[0,0,13],.24,T),A.beam([-1,v-.5,1.5],[-3,-1,12],.24,T).beam([1,v-.5,1.5],[3,-1,12],.24,T),A.box(0,v,0,4.4,.3,4.4,T),A.gable(0,v+3.2,0,4.8,1.4,4.8,"#7c4436");for(const H of[-2,2])for(const k of[-2,2])A.box(H,v+.3,k,.18,3,.18,T);x.add(A.mesh(t.plain,t.glow));for(const H of[-.6,.6]){const k=new qt;k.add(new He(1.25,.11,6,22),"#2f3136");for(let _t=0;_t<4;_t++)k.beam([Math.cos(_t*.785)*-1.2,Math.sin(_t*.785)*-1.2,0],[Math.cos(_t*.785)*1.2,Math.sin(_t*.785)*1.2,0],.05,"#2f3136");const F=k.mesh(t.plain);F.rotation.y=Math.PI/2,F.position.set(H,v+1.7,0);const Z=new Me;Z.add(F),x.add(Z),s.push(_t=>{F.rotation.z=_t*1.4})}};{const x=h("headframe");I(x.g,20)}const L=(x,v,T=0,A=0)=>{A&&B(x,v,A);const P=new Me;return P.position.set(x,i.terrain(x,v),v),P.rotation.y=T,n.add(P),{g:P}},z=new xe().makeScale(0,0,0),B=(x,v,T)=>{for(const A of i.trees)Math.hypot(A.x-x,A.z-v)<T&&(A.gone=!0,A.mesh.setMatrixAt(A.i,z),A.mesh.instanceMatrix.needsUpdate=!0)},S=(x,v)=>[(v+121.063)*86260,-(x-39.2185)*110990];{const[x,v]=S(39.2062,-121.0467),T=L(x,v,.2,16),A=new qt;A.box(0,-1.5,0,15,6.5,11,"#8a4034"),A.gable(0,5,0,16,3.6,12,"#7d8288"),A.box(0,5,-3.6,8,7,5,"#8a4034"),A.gable(0,12,-3.6,9,2.4,6,"#7d8288");for(let F=-2;F<=2;F++)A.box(F*2.6,1.6,5.52,1.4,1.8,.1,_);u(T,A),y(T,"EMPIRE MINE",9,1.6,0,4.4,5.62,{bg:"#2b211a",fg:"#ffd257"}),i.addProp(x,v,7.5,14);const[P,U]=S(39.20665,-121.0463),H=L(P,U,2.4,9),k=new qt;for(let F=0;F<3;F++){const Z=F*2.6-2.6;k.box(Z,.45,0,1.9,1,1.3,"#5b5f66"),k.ball(Z,1.4,0,.75,F===1?"#ffc21a":"#8a7a66",!1,.55);for(const _t of[-1,1])for(const Ut of[-.6,.6])k.add(new ge(.28,.28,.1,12),"#2f3136",Z+Ut,.28,_t*.55,Math.PI/2,0,0)}for(const F of[-.45,.45])k.box(0,0,F,10,.08,.1,"#4a3a30");u(H,k),i.addProp(P,U,2,2),l.empire=[x,v]}{const x=h("northstar"),v=new qt,T=x.d/2;d(x,v),M(v,0,0,0,x.w*.97,5,x.d*.97),v.gable(0,5,0,x.w+1.2,4,x.d+1.2,"#7a3a30");for(const F of[-1,1])m(v,F*x.w*.28,1.4,T,1.6,2.2);v.box(0,0,T,3,3.6,.3,"#4a3528"),p(v),u(x,v),y(x,"NORTH STAR POWERHOUSE",8,1,0,4.6,T+.3,{bg:"#2b211a"});const A=new qt,P=4.57;A.add(new He(P,.22,8,48),"#8a3b2c"),A.add(new He(P*.55,.1,6,36),"#8a3b2c"),A.add(new ge(.5,.5,1.2,14),"#3a3b40",0,0,0,Math.PI/2);for(let F=0;F<12;F++){const Z=F*Math.PI/6;A.beam([0,0,0],[Math.cos(Z)*P,Math.sin(Z)*P,0],.08,"#8a3b2c")}for(let F=0;F<40;F++){const Z=F/40*6.283;A.add(new Ce(.3,8,6),"#c9a25a",Math.cos(Z)*(P+.3),Math.sin(Z)*(P+.3),0,0,0,Z,.55,1,1.3)}const U=A.mesh(t.plain);U.position.set(x.w/2+6.4,P+.9,T-2),x.g.add(U),s.push(F=>{U.rotation.z=-F*.9});const H=new qt;for(const F of[-1,1])H.beam([x.w/2+4.2,0,T-2+F],[x.w/2+6.4,P+.9,T-2+F],.16,"#4a3528").beam([x.w/2+8.6,0,T-2+F],[x.w/2+6.4,P+.9,T-2+F],.16,"#4a3528");u(x,H);const k=x.g.localToWorld(new W(x.w/2+6.4,0,T-2));x.g.updateMatrixWorld(),k.copy(x.g.localToWorld(new W(x.w/2+6.4,0,T-2))),B(k.x,k.z,9),i.addProp(k.x,k.z,2.6,9)}const w=(x,v,T)=>{for(let A=0;A<160;A+=5)for(let P=0;P<6.28;P+=.5){const U=x+Math.cos(P)*A,H=v+Math.sin(P)*A;let k=!0;for(let F=0;F<6.28&&k;F+=.52)for(const Z of[.35,.7,1]){const _t=U+Math.cos(F)*T*Z,Ut=H+Math.sin(F)*T*Z;if(i.surface(_t,Ut).road||i.inBuilding(_t,Ut,1)){k=!1;break}}if(k)return[U,H]}return[x,v]};{const[x,v]=w(-1350,1420,12),T=L(x,v,.8,17),A=13,P=new qt;for(const gt of[-1,1]){P.add(new He(A,.16,8,48),"#ff5fa2",0,0,gt*1.2);for(let Tt=0;Tt<12;Tt++){const Pt=Tt*Math.PI/6;P.beam([0,0,gt*1.2],[Math.cos(Pt)*A,Math.sin(Pt)*A,gt*1.2],.07,"#ffffff")}for(let Tt=0;Tt<48;Tt++){const Pt=Tt/48*6.283;P.ball(Math.cos(Pt)*A,Math.sin(Pt)*A,gt*1.42,.16,["#ffe066","#6ef3ff","#ff8fd0"][Tt%3],!0)}}const U=P.mesh(t.plain,t.glow);U.position.y=A+2.6,T.g.add(U);const H=[];for(let gt=0;gt<12;gt++){const Tt=new qt,Pt=["#ff595e","#ffca3a","#8ac926","#1982c4","#a064d6","#ff924c"][gt%6];Tt.box(0,-2,0,1.8,.9,1.8,Pt),Tt.hip(0,-.25,0,2.2,.7,2.2,Pt,.1);for(const ee of[-1,1])Tt.box(ee*.8,-1.1,0,.07,1,.07,"#fff");const Wt=Tt.mesh(t.plain);T.g.add(Wt),H.push(Wt)}s.push(gt=>{const Tt=gt*.22;U.rotation.z=Tt,H.forEach((Pt,Wt)=>{const ee=Tt+Wt*Math.PI/6;Pt.position.set(Math.cos(ee)*A,A+2.6+Math.sin(ee)*A,0)})});const k=new qt;for(const gt of[-1,1])k.beam([-6,0,gt*2],[0,A+2.6,gt*1.8],.3,"#3b82c4").beam([6,0,gt*2],[0,A+2.6,gt*1.8],.3,"#3b82c4");k.cyl(0,0,0,7.5,7.5,.3,"#b98d5a",24),u(T,k),i.addProp(x,v,6.5,6);const[F,Z]=w(-1420,1370,9),_t=L(F,Z,0,13),Ut=new qt;for(let gt=0;gt<16;gt++){const Tt=gt*Math.PI/8,Pt=new ge(8,8,3.4,2,1,!0,Tt,Math.PI/8),Wt=new ge(.5,8.4,4.8,2,1,!0,Tt,Math.PI/8);Ut.add(Pt,gt%2?"#fff6e6":"#e23b3b",0,1.7,0).add(Wt,gt%2?"#e23b3b":"#fff6e6",0,5.8,0)}Ut.cyl(0,8,0,.1,.1,2.4,"#ddd",6).box(.8,9.6,0,1.6,.8,.06,"#ffca3a"),u(_t,Ut),i.addProp(F,Z,8.2,8);const[Ht,Jt]=w(-1300,1340,7),Zt=L(Ht,Jt,0,10),at=new Me,pt=new qt;pt.cyl(0,.3,0,5,5,.3,"#ffe9b5",24).cyl(0,.6,0,.7,.7,4,"#ffca3a",12);for(let gt=0;gt<12;gt++)pt.add(new ge(.2,5.6,2,2,1,!0,gt*Math.PI/6,Math.PI/6),gt%2?"#ff8fc4":"#fff",0,5.4,0);for(let gt=0;gt<8;gt++){const Tt=gt*Math.PI/4,Pt=Math.cos(Tt)*3.7,Wt=Math.sin(Tt)*3.7,ee=gt%2?"#ff7ab8":"#ffffff",O=new W(-Math.sin(Tt),0,Math.cos(Tt));pt.cyl(Pt,.6,Wt,.05,.05,4,"#ffca3a",6),pt.add(new Ce(.45,10,8),ee,Pt,2,Wt,0,-Tt,0,.7,.8,1.5),pt.ball(Pt+O.x*.8,2.7,Wt+O.z*.8,.3,ee);for(const[vt,ft]of[[.4,.2],[.4,-.2],[-.4,.2],[-.4,-.2]])pt.cyl(Pt+O.x*vt+Math.cos(Tt)*ft,.9,Wt+O.z*vt+Math.sin(Tt)*ft,.07,.07,.9,ee,5)}at.add(pt.mesh(t.plain)),Zt.g.add(at),s.push(gt=>{at.rotation.y=-gt*.5}),i.addProp(Ht,Jt,5.3,6),l.fair=[x,v]}{const x=[13.5,-61.5],v=L(...x,0),T=new qt;T.box(0,0,0,1.1,1,1.1,"#7a4a3a").cyl(0,1,0,.24,.18,4.6,"#1f3a30",10).box(0,5.5,0,1.5,1.7,1.5,"#1f3a30").hip(0,7.2,0,1.8,1.1,1.8,"#d9a441",.05),u(v,T),i.addProp(...x,.6,7);for(let A=0;A<4;A++){const P=new Me;P.rotation.y=A*Math.PI/2;const U=new ce(new xc(.62,24),new sn({color:16774358}));U.position.set(0,6.35,.77),P.add(U);const H=(Z,_t)=>{const Ut=new ce(new Jn(_t,Z).translate(0,Z/2,0),new sn({color:1710618}));return Ut.position.set(0,6.35,.79),P.add(Ut),Ut},k=H(.34,.07),F=H(.5,.045);s.push(()=>{const Z=new Date;F.rotation.z=-Z.getMinutes()/60*6.283,k.rotation.z=-(Z.getHours()%12+Z.getMinutes()/60)/12*6.283}),v.g.add(P)}l.clock=[4,-56]}{const[x,v]=S(39.2217,-121.0753),T=new qt;T.add(new ge(.5,.25,7,10),"#d9b36a",0,0,0,Math.PI/2),T.box(0,.7,1.2,11,.14,2,"#f7ecd0"),T.box(0,.1,-3.2,3.6,.1,1,"#f7ecd0").box(0,.1,-3.3,.1,1.3,1,"#c93b4a");for(const H of[-1,1])T.beam([H*.3,-.3,1.2],[H*3.4,.7,1.2],.05,"#6b4a30").add(new He(.42,.08,6,14),"#222",H*.8,-1.1,1.3,0,Math.PI/2,0).beam([H*.3,-.3,1.2],[H*.8,-1.1,1.3],.05,"#6b4a30");const A=new Me;A.add(T.mesh(t.plain));const P=new qt().box(0,-1.3,3.6,.2,2.6,.06,"#5b3a22").mesh(t.plain);A.add(P),n.add(A);const U=i.terrain(x,v)+34;s.push(H=>{const k=H*.28;A.position.set(x+Math.cos(k)*95,U+Math.sin(H*.7)*3,v+Math.sin(k)*95),A.rotation.set(0,-k,-.28,"YXZ"),P.rotation.z=H*30}),l.gilmore=[x,v]}{const x=h("love"),v=new qt,T=x.d/2;d(x,v),v.box(0,0,0,x.w,4.4,x.d,"#c8b48e"),v.gable(0,4.4,0,x.w+1.4,3.2,x.d+1.4,"#5d7a5c");for(let A=-x.w/2+2;A<x.w/2;A+=3.2)m(v,A,1.2,T,1.6,1.8);g(v,x,[1.2],1.5,1.8),p(v),u(x,v),y(x,"LOVE",5,1.6,0,5.3,T+.8,{bg:"#d33d5a",fg:"#fff"});for(let A=0;A<9;A++){const[P,U]=w(-1e3+r()*260-130,120+r()*260-60,2),H=L(P,U),k=new qt;k.cyl(0,0,0,.05,.05,1.7,"#999",6).cyl(0,.7,0,.3,.38,.28,"#e2b93b",12).cyl(0,1.45,0,.34,.34,.14,"#e2b93b",12),u(H,k)}l.condon=[x.g.position.x,x.g.position.z]}{const[x,v]=S(39.2138,-121.055),[T,A]=w(x,v,7),P=L(T,A,.3,9),U=new qt;U.box(-2,0,0,2.2,2.4,2.2,"#3b82c4"),U.hip(-2,3.6,0,2.8,1.4,2.8,"#ff595e",.05);for(const F of[-1,1])for(const Z of[-1,1])U.box(-2+F,2.4,Z,.12,1.3,.12,"#ffca3a");U.add(new Pn(1,.12,4.4),"#ffca3a",1,1.25,0,0,Math.PI/2,.58);for(const F of[-1,1])U.beam([4,0,F],[4.6,3,F*.1],.08,"#8ac926");U.beam([4.6,3,0],[4.6,3,-5],.08,"#8ac926"),u(P,U);const H=L(T,A+7),k=new qt;k.box(-1.9,0,0,.2,1.8,.2,"#6b4a30").box(1.9,0,0,.2,1.8,.2,"#6b4a30"),u(H,k),y(H,"MEMORIAL PARK",4,.9,0,1.6,.12,{}),i.addProp(T-2,A,1.6,4),l.memorial=[T,A]}{const x=L(130,300,-2.6,8),v=new qt;for(const T of[-1,1])M(v,T*3.4,0,0,1,2.6,1);u(x,v),y(x,`WELCOME TO
GRASS VALLEY`,5.6,2.2,0,1.9,.1,{bg:"#24402c",fg:"#ffd257"})}{const x=i.ways.find(Z=>Z.c==="pedestrian"&&i.names[Z.name]==="Mill Street"),v=x.n.map(Z=>i.nodes[Z]),T=new qt;let A=0,P=0;const U=[];for(let Z=0;Z+1<v.length;Z++){const[_t,Ut]=v[Z],[Ht,Jt]=v[Z+1],Zt=Math.hypot(Ht-_t,Jt-Ut),at=(Ht-_t)/Zt,pt=(Jt-Ut)/Zt;for(let gt=0;gt<Zt;gt++)if(++A%11===0){const Tt=_t+at*gt,Pt=Ut+pt*gt,Wt=i.terrain(Tt,Pt)+6.6,ee=P++%2?5:-5;let O=null;for(let vt=0;vt<=14;vt++){const ft=vt/14,ut=(ft-.5)*13.6,ht=Tt+pt*ut+at*ee*(ft-.5),D=Pt-at*ut+pt*ee*(ft-.5),$=Wt-Math.sin(ft*Math.PI)*1.15;O&&T.beam(O,[ht,$,D],.018,"#222",!1,3),U.push([ht,$-.1,D,vt]),O=[ht,$,D]}}}n.add(T.mesh(t.plain));const H=new Di(new Ce(.1,7,6),new sn,U.length),k=new xe,F=new kt;U.forEach((Z,_t)=>{H.setMatrixAt(_t,k.makeTranslation(Z[0],Z[1],Z[2])),H.setColorAt(_t,F.set("#ffe2a0"))}),n.add(H),t.setBulbs=Z=>{U.forEach((_t,Ut)=>H.setColorAt(Ut,F.set(Z?["#ff4b4b","#4bff7a","#ffd84b","#5bb0ff"][_t[3]%4]:"#ffe2a0"))),H.instanceColor.needsUpdate=!0}}{const x=L(-38.5,134.5,0),v=new qt;v.cyl(0,0,0,.3,.3,1.4,"#6b4a30",8);for(let T=0;T<5;T++)v.add(new Cn(2.3-T*.42,2.3,12),T%2?"#1f5c37":"#267044",0,2.1+T*1.25,0);for(let T=0;T<90;T++){const A=T/90,P=T*2.4,U=2.25*(1-A)+.1;v.ball(Math.cos(P)*U,1.2+A*6.9,Math.sin(P)*U,.11,["#ff4b4b","#ffd84b","#5bb0ff","#ff8fd0"][T%4],!0)}v.add(new Za(.6),"#ffe27a",0,8.6,0,0,0,0,1,1,1,!0),u(x,v),x.g.visible=!1,t.xmasTree=x.g}for(const x of Rn){const v=a[x.id],T=l[x.id]||v&&[v.cx,v.cz];x.x=T[0],x.z=T[1];const A=c[x.id==="condon"?"love":x.id]||T,P=o(A[0],A[1],()=>!0),U=o(A[0],A[1]),H=U.d<P.d+14?U:P;x.sx=H.x,x.sz=H.z,x.sy=i.surface(H.x,H.z).h}return{group:n,update:x=>s.forEach(v=>v(x))}}function Hn(i,t,e,n,{x:s=0,bevel:r=0,glow:a=!1}={}){const o=new Gf(t.map(h=>new It(h[0],h[1]))),l=e-r*2,c=new Mc(o,{depth:l,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelOffset:-r,bevelSegments:3,curveSegments:4});return c.translate(0,0,-l/2).rotateY(-Math.PI/2),i.add(c,n,s,0,0,0,0,0,1,1,1,a)}const ga=(i,t,e,n,s="#fff4dc",r="#2a1a14")=>{const a=Lr(t,.5,.17,{bg:s,fg:r,font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900,glow:.25});a.position.set(0,e,n),a.rotation.y=Math.PI,i.add(a)},ke=(i,t=14,e=10)=>new Ce(i,t,e),xa=(i,t,e,n,s=n)=>[[i,t,n],[-i,t,n],[i,-e,s],[-i,-e,s]];function Ho(i,t,e,n,s,r="#202024"){i.add(new ge(e*.66,e*.66,.32,16),n,0,0,0,0,0,Math.PI/2);for(let a=0;a<s;a++){const o=a/s*6.283;i.add(new Pn(.03,e*.5,e*.13),r,t*.155,Math.cos(o)*e*.34,Math.sin(o)*e*.34,o,0,0)}}const va=(i,t,e=.3)=>i.add(new ge(t,t,e,20),"#1d1d21",0,0,0,0,0,Math.PI/2),$x={pickup:{seat:[0,.52,-.08],wheels:xa(.64,.95,.95,.33),wheel(i,t,e){va(i,e),i.add(new ge(e*.76,e*.76,.31,18),"#fff6e0",0,0,0,0,0,Math.PI/2),Ho(i,t,e,"#c9ced6",5,"#8b919b")},build(i,[t,e,n],s){Hn(i,[[-1.6,.3],[-1.6,.58],[1.5,.58],[1.5,.3]],1.08,t,{bevel:.04}),Hn(i,[[.4,.55],[1.5,.55],[1.55,.74],[1.36,.9],[.4,.95]],.84,t,{bevel:.09}),i.box(0,.93,.9,.07,.03,.85,e);for(const[r,a]of[[.62,.95],[-.62,.95],[.62,-.95],[-.62,-.95]])i.add(ke(1,16,10),t,r,.46,a,0,0,0,.2,.32,.46);for(let r=0;r<5;r++)i.box(0,.45+r*.075,1.56,.56,.03,.04,"#dfe4ea");i.beam([-.62,.3,1.66],[.62,.3,1.66],.06,"#dfe4ea",!1,8);for(const r of[-1,1])i.add(ke(.12),"#dfe4ea",r*.43,.68,1.47),i.add(ke(.1),"#fff3c4",r*.43,.68,1.52,0,0,0,1,1,1,!0),i.box(r*.53,.55,-.02,.08,.42,.86,t),i.box(r*.54,.93,-.02,.1,.05,.86,e),i.beam([r*.5,.95,.42],[r*.42,1.32,.28],.025,"#dfe4ea"),i.box(r*.52,.58,-1.07,.06,.34,1.06,t),i.box(r*.52,.92,-1.07,.1,.05,1.1,n),i.box(r*.44,.6,-1.62,.13,.2,.04,"#ff3b30",0,!0);i.beam([-.42,1.32,.28],[.42,1.32,.28],.025,"#dfe4ea"),i.box(0,.55,-.46,.98,.5,.12,"#8a5a34"),i.box(0,.56,-1.07,.98,.04,1.05,n),i.box(0,.58,-1.6,.98,.34,.05,t),i.cyl(-.24,.6,-.95,.19,.2,.3,"#c9ced6",16),i.cyl(-.24,.9,-.95,.2,.06,.06,"#aeb4bd",16),i.ball(-.24,.98,-.95,.035,"#2b2b31");for(const r of[-1,1])i.ball(-.24+r*.22,.8,-.95,.045,"#2b2b31");i.cyl(.24,.6,-.98,.17,.23,.2,"#b98a4e",12);for(const[r,a,o]of[[.16,-.93,"#e23b3b"],[.3,-.9,"#ffc93c"],[.24,-1.06,"#e23b3b"],[.35,-1.05,"#7bc950"]])i.ball(r,.86,a,.085,o);for(const r of[.1,.2,.02])i.add(new Cn(.05,.3,8),"#ff8a2a",r,.72,-1.36,1.4,r*4,0),i.add(ke(.05,8,6),"#4c9b45",r,.74,-1.22);ga(s,"π r yum",.75,-1.635,e)}},sleek:{seat:[0,.44,-.22],wheels:xa(.6,1,.98,.33),wheel(i,t,e){va(i,e),Ho(i,t,e,"#ffffff",5,"#ff8fc4")},build(i,[t,e,n],s){Hn(i,[[-1.5,.24],[-1.62,.42],[-1.58,.72],[-1.35,.84],[-.72,.86],[-.52,.66],[.36,.66],[.56,.86],[1.05,.76],[1.5,.56],[1.62,.4],[1.5,.24]],1.2,t,{bevel:.1}),i.box(0,.5,-.55,.78,.72,.14,e),i.box(0,.68,.44,.86,.1,.16,e);for(const r of[-1,1])i.add(ke(1,16,10),t,r*.55,.5,1,0,0,0,.12,.27,.44),i.add(ke(1,16,10),t,r*.55,.52,-.98,0,0,0,.13,.3,.46),i.add(ke(1),"#ffffff",r*.4,.62,1.46,.3,r*.4,0,.15,.035,.06,!0),i.add(ke(.07),t,r*.66,.92,.42,0,0,0,1.2,.8,1);i.box(0,.66,-1.62,1.02,.05,.04,"#ff2f55",0,!0);for(const r of[-1,1])i.beam([r*.48,.8,.66],[r*.42,1.12,.42],.022,e);i.beam([-.42,1.12,.42],[.42,1.12,.42],.022,e),i.box(0,.17,0,1.05,.03,2.5,"#ff7ac0",0,!0),i.add(ke(1),n,-.3,.86,-1.02,0,0,0,.2,.05,.2),i.add(ke(1),n,-.3,.8,-1.5,0,0,0,.06,.14,.06),i.add(ke(1),n,-.2,.85,-1.32,0,0,0,.07,.05,.2),i.ball(-.3,1,-1.02,.14,"#b79bff");for(let r=0;r<6;r++){const a=r*1.047;i.ball(-.3+Math.cos(a)*.13,.9,-1.02+Math.sin(a)*.13,.045,"#b79bff")}i.add(ke(1),"#fff3f8",.24,.97,-1.02,0,0,0,.17,.13,.14);for(const r of[-1,1])i.add(new Cn(.055,.11,6),"#ffb3d6",.24+r*.1,1.1,-1.02);for(const[r,a]of[[-.3,1.02],[.24,.98]])for(const o of[-1,1])i.ball(r+o*.05,a,-1.155,.018,"#2a1a24");ga(s,"LOLA",.46,-1.635,"#fff","#ff2f86")}},cyber:{seat:[0,.4,-.12],flat:!0,wheels:xa(.66,.98,.98,.37),wheel(i,t,e){va(i,e,.32),i.add(new ge(e*.72,e*.72,.34,6),"#3b3f46",0,0,0,0,0,Math.PI/2);for(let n=0;n<10;n++){const s=n/10*6.283;i.add(new Pn(.34,.06,.08),"#2c2c31",0,Math.cos(s)*e,Math.sin(s)*e,-s,0,0)}Ho(i,t,e*.7,"#7d848d",3)},build(i,[t,e,n],s){Hn(i,[[-1.42,.3],[-1.64,.46],[-1.6,.94],[-.62,.94],[-.52,.6],[.42,.6],[.58,.96],[1.56,.72],[1.64,.44],[1.45,.3]],1.18,t);for(const r of[-1,1]){const a=r*.57;Hn(i,[[.62,.94],[.5,.94],[-.2,1.5],[-.16,1.6]],.05,t,{x:a}),Hn(i,[[-.16,1.6],[-.2,1.49],[-1.6,.92],[-1.6,1]],.05,t,{x:a});for(const o of[.98,-.98])Hn(i,[[o-.5,.32],[o-.36,.72],[o+.36,.72],[o+.5,.32]],.1,e,{x:r*.58})}i.box(0,.67,1.6,1.12,.035,.05,"#ffffff",0,!0),i.box(0,.82,-1.62,1.12,.045,.04,"#ff2a2a",0,!0),i.box(0,.3,1.55,1.1,.16,.16,e),i.box(0,.3,-1.56,1.1,.16,.16,e),i.box(0,.945,-1.1,.9,.02,.9,e),i.box(0,.5,-.5,.7,.62,.12,e),i.add(ke(1,18,12),n,.3,1.16,-1.22,-.32,.06,0,.17,.035,.82),i.add(ke(1,18,12),"#1f8a5b",.3,1.172,-1.225,-.32,.06,0,.05,.035,.78),i.add(new Cn(.07,.16,6),"#1f8a5b",.33,.87,-1.72,Math.PI,0,0,.3,1,1),ga(s,"G'DAY",.56,-1.655,"#1f8a5b","#ffd23f")}},gamepad:{seat:[0,.42,-.28],wheels:xa(.68,.84,.78,.33),wheel(i,t,e){va(i,e),i.add(ke(e*.74,16,12),"#ffffff",t*.06,0,0,0,0,0,.7,1,1);for(let n=0;n<5;n++){const s=n*1.2566;i.add(ke(1,8,6),"#17181c",t*.2,Math.cos(s)*e*.5,Math.sin(s)*e*.5,0,0,0,.04,e*.16,e*.16)}i.add(ke(1,8,6),"#17181c",t*.235,0,0,0,0,0,.02,e*.2,e*.2)},build(i,[t,e,n],s){i.box(0,.22,-.1,1,.14,2.3,"#2a2d36"),Hn(i,[[.35,.34],[.35,.66],[1.3,.6],[1.48,.46],[1.4,.34]],1.1,t,{bevel:.1});for(const r of[-1,1])i.add(ke(1,18,12),t,r*.47,.44,1.36,0,r*.35,0,.26,.22,.44),i.add(ke(1),t,r*.52,.42,-.1,0,0,0,.17,.2,.95),i.cyl(r*.2,.62,.72,.07,.07,.07,"#17181c",12),i.ball(r*.2,.72,.72,.095,"#2f3340",!1,.5),i.box(r*.3,.3,-1.36,.16,.1,.05,"#ff3b30",0,!0);i.box(.34,.6,1.08,.24,.06,.08,"#17181c"),i.box(.34,.6,1.08,.08,.06,.24,"#17181c");for(const[r,a,o]of[[0,.11,"#ffd23f"],[0,-.11,"#4fd06a"],[.11,0,"#4aa3ff"],[-.11,0,"#ff5f5f"]])i.ball(-.34+r,.62,1.08+a,.055,o,!0);i.box(0,.3,-.98,.95,.24,.62,t),i.box(0,.5,-.62,.74,.72,.15,"#2a2d36"),i.beam([.36,.5,-1.2],[.36,1.32,-1.2],.03,"#c9ced6"),i.box(.36,1.22,-1.2,.46,.34,.03,e),i.box(.36,1.27,-1.22,.2,.14,.02,n),i.add(new He(.12,.016,6,16),n,.36,1.25,-1.35,Math.PI/2,0,0),i.ball(-.28,.72,-1.05,.19,n),i.add(new He(.192,.008,4,20),"#2a1a14",-.28,.72,-1.05),i.add(new He(.192,.008,4,20),"#2a1a14",-.28,.72,-1.05,Math.PI/2,0,0),ga(s,"ASA 10",.4,-1.345,e,"#1c4fc4")}},cycle:{seat:[0,.55,-.34],bike:!0,wheels:[[0,1.02,.5],[0,-1.02,.5]],wheel(i,t,e,[,,n]){i.add(new ge(e,e,.26,26),"#101218",0,0,0,0,0,Math.PI/2);for(const s of[-.135,.135]){i.add(new He(e*.8,.03,6,30),n,s,0,0,0,Math.PI/2,0,1,1,1,!0);for(let r=0;r<3;r++){const a=r*2.094;i.add(new Pn(.012,e*.3,.035),n,s,Math.cos(a)*e*.45,Math.sin(a)*e*.45,a,0,0,1,1,1,!0)}}},build(i,[t,,e],n){Hn(i,[[-1.2,.72],[-1,1.02],[-.62,.86],[-.3,.62],[.12,.66],[.5,1],[.95,1.08],[1.3,.92],[1.05,.74],[.55,.5],[.35,.22],[-.4,.22],[-.62,.5]],.4,t,{bevel:.08});for(const s of[-1,1])Hn(i,[[-1.05,.86],[-1,.92],[-.55,.72],[-.25,.44],[.3,.44],[.62,.82],[1.05,.96],[1.08,.9],[.7,.76],[.36,.38],[-.3,.38],[-.62,.66]],.02,e,{x:s*.205,glow:!0}),i.add(ke(1),t,s*.2,.42,0,0,0,0,.1,.15,.34),i.beam([s*.08,1,.5],[s*.27,1.08,.34],.03,"#2b2f3a");i.box(0,.93,1.24,.22,.05,.06,"#ffffff",0,!0),i.box(0,.9,-1.14,.24,.06,.05,e,0,!0)}}};function Yx(i,{Fur:t,BALL:e,BIG:n,L:s,D:r,mat:a,glowMat:o,shiny:l}){const c=new Me,h=new Me,f=new Me,u=[],d=S=>{const w=S.mesh(s,r);return u.push(w),w},m=new qt,_=i.tall||0,g=i.slim||1,p=.5+_*.7,y=(S,w,x)=>{for(let v=0;v+1<S.length;v++)m.beam(S[v],S[v+1],w,x,!1,8);S.forEach(v=>m.ball(...v,w,x))};if(i.dress){m.add(e,i.top,0,.42,.03,0,0,0,.25,.19,.2),m.add(e,i.top,0,.25,0,0,0,0,.2,.2,.17),m.add(e,i.top,0,.06,0,0,0,0,.34,.2,.28),m.add(e,i.top,0,.08,.26,0,0,0,.33,.14,.36),m.add(new He(.195,.022,6,20),i.trim,0,.27,0,Math.PI/2,0,0,1,.87,1);const S=kn(12),w=new Za(1.15),x=["#ff7fb0","#ffd23f","#ffffff","#ff9a5a"];for(const[v,T,A,P,U,H,k]of[[0,.42,.03,.25,.19,.2,16],[0,.06,0,.34,.2,.28,22],[0,.08,.26,.33,.14,.36,18]])for(let F=0;F<k;F++){const Z=S()*6.283,_t=S()*1.5-.5,Ut=Math.sqrt(Math.max(0,1-_t*_t)),Ht=Math.cos(Z)*Ut,Jt=Math.sin(Z)*Ut,Zt=x[F%4];for(let at=0;at<5;at++){const pt=at*1.2566;m.add(w,Zt,v+Ht*P*1.01+Math.cos(pt)*.02*-Jt,T+_t*U*1.01+Math.sin(pt)*.02,A+Jt*H*1.01+Math.cos(pt)*.02*Ht,0,0,0,.014)}m.add(w,Zt==="#ffd23f"?"#c4572a":"#ffd23f",v+Ht*P*1.03,T+_t*U*1.03,A+Jt*H*1.03,0,0,0,.012)}}else{m.add(n,i.top,0,.3+_*.35,0,0,0,0,.235*g,.3+_*.35,.17*g),m.add(e,i.pants,0,.05,.02,0,0,0,.23*g,.13,.2),i.trim&&m.add(new He(.1,.025,6,16),i.trim,0,p+.07,.02,Math.PI/2);for(const S of[-1,1])y([[S*.11,.05,.08],[S*.16,.16,.44],[S*.15,-.04,.62]],.075*g,i.pants)}for(const S of[-1,1]){const w=[S*.225*(i.dress?1:g),p,.02],x=[S*.31,p-.19,.24],v=[S*.17,.45,.6];y([w,x],i.dress?.068:.07*g,i.skin),y([x,v],.05,i.skin),m.add(e,i.sleeve||i.top,w[0],w[1]-.01,w[2]+.02,0,0,0,.1,.11,.1),i.long&&y([w,x,[v[0]*1.1,v[1]-.01,v[2]-.08]],.078,i.sleeve||i.top),m.ball(...v,.066,i.skin),m.add(e,i.shoes,S*.15,-.07,.68,0,0,0,.075,.06,.12)}if(m.beam([0,p,0],[0,p+.2,.02],.07,i.skin,!1,8),c.add(m.mesh(a,o)),i.back){const S=Lr(i.back,.26,.2,{bg:i.top,fg:i.trim||"#fff",border:!1,font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900,glow:.1});S.position.set(0,.37,-.185),S.rotation.y=Math.PI,c.add(S)}h.position.set(0,p+.34,.03),c.add(h);const b=new qt,M=new t;b.add(n,i.skin,0,.06,0,0,0,0,.255,.285,.255),b.add(e,i.skin,0,-.09,.05,0,0,0,.185,.14,.18),b.add(e,i.skin,0,.005,.262,0,0,0,.034,.034,.036);for(const S of[-1,1])if(b.add(e,i.skin,S*.255,.04,0,0,0,0,.035,.065,.05),b.add(e,"#ffffff",S*.098,.078,.213,0,S*.28,0,.062,.074,.04),b.add(e,i.eye,S*.097,.075,.236,0,S*.28,0,.044,.056,.032),b.add(e,"#0c0a0c",S*.097,.075,.252,0,S*.28,0,.026,.036,.022),b.ball(S*.082,.1,.274,.012,"#ffffff",!0),b.beam([S*.055,.175,.235],[S*.15,.18,.205],.013,i.brow||i.hair,!1,5),b.add(e,i.blush||"#ff9d94",S*.165,-.02,.185,0,S*.6,0,.04,.026,.014),i.lashes)for(const w of[0,1])b.beam([S*(.135+w*.014),.115-w*.02,.222-w*.01],[S*(.168+w*.014),.14-w*.025,.21-w*.01],.006,"#2a1a1a",!1,4);b.add(new He(.062,.013,6,14,Math.PI),i.lips||"#a83f3f",0,-.075,i.beard?.262:.232,.15,0,Math.PI),b.add(e,"#ffffff",0,-.092,i.beard?.25:.222,0,0,0,.042,.014,.012);const I=i.hair,L=.045;if(M.add(n,I,L,0,.145,-.05,.27,.245,.255),M.add(e,I,L,0,.03,-.13,.225,.22,.15),i.style==="short"&&(M.add(e,I,L*1.5,.03,.33,.1,.17,.07,.13,.2,.3,0),M.add(e,I,L*1.2,-.09,.3,.13,.1,.07,.09)),i.style==="tousled")for(const[S,w,x,v]of[[0,.36,.08,.13],[.13,.3,.13,.11],[-.13,.31,.12,.12],[.04,.28,.19,.09],[-.06,.39,-.05,.13],[.12,.37,-.08,.11]])M.add(e,I,L*2,S,w,x,v,v*.6,v);if(i.style==="long"||i.style==="wavy"){const S=i.style==="wavy";for(const x of[-1,1])M.add(e,I,L,x*.13,.27,.12,.14,.07,.11,.3,0,-x*.4),M.add(e,I,L,x*.235,.02,.01,.06,.2,.11);const w=new t;w.add(e,I,L,0,-.06,-.02,.235,.2,.11);for(let x=0;x<4;x++)for(const v of[-1,0,1])w.add(e,x>1&&i.tips?i.tips:I,L*1.2,v*(.13+(S?.03*(x%2):0)),-.2-x*.12,-.03-x*.012-(S&&x%2?.03:0),.095,.11,.075);f.position.set(0,.02,-.17),f.add(d(w)),h.add(f)}if(i.beard){const S=i.grey;M.add(e,i.beard,.026,0,-.145,.1,.175,.1,.15),M.add(e,S,.026,0,-.19,.17,.085,.055,.07);for(const w of[-1,1])M.add(e,S,.024,w*.175,-.07,.08,.06,.12,.1),M.add(e,i.beard,.02,w*.05,-.04,.232,.055,.017,.02,0,0,-w*.2),M.add(e,S,.03,w*.235,.07,-.02,.035,.08,.08)}if(i.extra==="pop"){for(const S of[-1,1])b.add(e,"#ff3f98",S*.1,.345,.16,-.75,0,0,.085,.07,.02),b.ball(S*.262,-.045,.02,.022,"#ffe27a",!0);b.beam([-.03,.35,.17],[.03,.35,.17],.012,"#ffe27a"),b.beam([.26,.03,.04],[.12,-.1,.27],.008,"#2a2a33"),b.ball(.11,-.105,.275,.022,"#2a2a33")}if(i.extra==="flower"){for(let S=0;S<6;S++){const w=S*1.047;b.add(e,"#ff6fa8",-.235+Math.cos(w)*.05,.23+Math.sin(w)*.06,.15,0,-.6,0,.042,.042,.02)}b.ball(-.245,.23,.17,.028,"#ffd23f")}i.extra==="band"&&b.add(new He(.262,.026,6,26),"#ffffff",0,.2,-.01,Math.PI/2-.12,0,0,1,1,1.6);const z=new qt;for(const S of[-1,1])z.add(e,i.skin,S*.099,.078,.216,0,S*.28,0,.07,.083,.066);const B=z.mesh(a);return B.visible=!1,h.add(d(M),b.mesh(a,o),B),c.scale.setScalar(i.big||1),{an:c,head:h,tail:f,furs:u,lids:B}}const Go=new Map;function Kx(i,t){const e=i+"|"+t;if(Go.has(e))return Go.get(e);const n=new ln({vertexColors:!0});return n.onBeforeCompile=s=>{s.uniforms.uT=xi.time,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float fl; varying float vL; varying vec3 vB; varying float vF; uniform float uT;`).replace("#include <begin_vertex>",`vL = float(gl_InstanceID)/${(i-1).toFixed(1)}; vB = position; vF = fl;
        vec3 transformed = position + normal*fl*vL; float cv = vL*vL*fl;
        transformed.y -= cv*.55; transformed.z -= cv*.35; transformed.x += sin(uT*7.+position.y*9.+position.z*5.)*cv*.16;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      varying float vL; varying vec3 vB; varying float vF;
      float h3(vec3 p){ p=fract(p*.3183099+vec3(.71,.113,.419)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }`).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 q = vB*${t.toFixed(1)}; vec3 id=floor(q); float r=.35+.65*h3(id);
      if (vL>.001) { if (r<vL || length(fract(q)-.5) > .78*(1.-vL/r*.85)) discard; }
      diffuseColor.rgb *= mix(vF>.02 ? .60 : .95, 1.12, vL) * (.92+.16*h3(id+3.));`)},Go.set(e,n),n}const Zx=new xe;let nr;function jx(){return nr||(nr=new ln({vertexColors:!0}),nr.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float fl;`).replace("#include <begin_vertex>","vec3 transformed = position + normal*fl*.55;")},nr)}function eu(i,t){var e;for(const n of i.furs)(e=n.userData).fur||(e.fur=n.material),n.material=t<2?jx():n.userData.fur,n.count=t}class _a{constructor(){this.g=[]}add(t,e,n,s,r,a,o=1,l=o,c=o,h=0,f=0,u=0,d){const m=t.index?t.toNonIndexed():t.clone();m.deleteAttribute("uv"),m.applyMatrix4(new xe().compose(new W(s,r,a),new Oi().setFromEuler(new mn(h,f,u)),new W(o,l,c))),Ar(m,e);const _=m.attributes.position.count,g=m.attributes.position,p=m.attributes.color,y=new kt;if(d)for(let b=0;b<_;b++)y.setRGB(p.getX(b),p.getY(b),p.getZ(b)),d(y,g.getX(b),g.getY(b),g.getZ(b)),p.setXYZ(b,y.r,y.g,y.b);return m.setAttribute("fl",new we(new Float32Array(_).fill(n),1)),this.g.push(m),this}mesh(t,e){const n=Bn(this.g),s=new Di(n,Kx(t,e),t);for(let r=0;r<t;r++)s.setMatrixAt(r,Zx);return s.frustumCulled=!1,s.castShadow=!1,s}}let ve,Ta,wi;function nu(i){ve=i?new Ce(1,11,8):new Ce(1,18,13),Ta=i?new Ce(1,16,11):new Ce(1,26,18),wi=i?new Cn(1,1,9,2):new Cn(1,1,16,4)}nu(!1);let ci,Gn,Ri;const Qa=()=>{ci||(ci=new ln({vertexColors:!0})),Gn||(Gn=new sn({vertexColors:!0})),Ri||(Ri=new yc({vertexColors:!0,shininess:90,specular:7829367}))},Kn={bean:{name:"Bean",fur:"#fffdf6",belly:"#fff4e2",ear:"point",mane:"#e8293b",len:.135,muzzle:1,scarf:"#ff5fa2",kart:["#e23b3b","#fff1d0","#ffc93c"],eye:"#2a1610",underbite:!0},tiger:{name:"Tiger",fur:"#ee8a34",belly:"#ffe9cf",ear:"cat",len:.06,muzzle:.62,stripes:"#a84e14",scarf:"#3b82c4",kart:["#14161c","#ff9f1c","#ff8a1c"],dot:"#ff9f1c",ride:"cycle",drool:!0,eye:"#3f7d2c",whisk:!0,speed:1},pinky:{name:"Pink Horse",fur:"#ff9ecb",belly:"#ffd3e6",ear:"point",mane:"#a64dff",len:.045,muzzle:1.75,scarf:"#ffe066",kart:["#a64dff","#ffd3f0","#6ef3ff"],eye:"#3a1a4a",speed:1.015},major:{name:"Major the Bear",fur:"#7a5033",belly:"#b98a5e",ear:"round",len:.11,muzzle:1.05,scarf:"#7bc950",kart:["#3f7d4e","#e9dcc0","#d9a441"],eye:"#1d120c",big:1.12,speed:.985},nugget:{name:"Nugget",fur:"#b06a35",belly:"#fbe6c8",ear:"tuft",len:.07,muzzle:.7,scarf:"#ffd23f",kart:["#f2b705","#4a3728","#ffffff"],eye:"#1d120c",big:.88,bush:!0,speed:1},lola:{name:"Lola",person:!0,ride:"sleek",kart:["#ff7ac0","#ffffff","#7df0c4"],skin:"#f8cdb0",hair:"#f3cf6e",tips:"#ff9fd0",style:"long",eye:"#3f86c9",brow:"#b98f45",lashes:!0,lips:"#e0567f",top:"#c9a6ff",sleeve:"#ffffff",long:!0,trim:"#ff5fa2",pants:"#30344a",shoes:"#ffffff",extra:"pop",big:.98},indigo:{name:"Indigo",person:!0,ride:"pickup",kart:["#3f9150","#fff1d0","#8a5a34"],skin:"#f1c3a2",hair:"#6b3f26",style:"wavy",eye:"#5a7a3a",lashes:!0,lips:"#c23a55",top:"#4a3a9c",trim:"#ffd23f",dress:!0,shoes:"#c23a55",extra:"flower"},dan:{name:"Dan",person:!0,ride:"cyber",kart:["#b9c0c8","#2a2d33","#ffd23f"],skin:"#efbd9c",hair:"#dcb863",style:"short",beard:"#cdb27c",grey:"#b3b0a8",eye:"#4a86b8",brow:"#b99a5a",tall:.2,slim:.82,top:"#1f8a5b",trim:"#ffd23f",pants:"#3d4a66",shoes:"#7a5033"},asa:{name:"Asa",person:!0,ride:"gamepad",kart:["#2f6fe8","#ffffff","#ff8a2a"],skin:"#f8cdb0",hair:"#efc865",style:"tousled",eye:"#4a86b8",brow:"#b98f45",top:"#e8323f",trim:"#ffffff",back:"10",pants:"#ffffff",shoes:"#ff8a2a",extra:"band",big:.9},griff:{name:"Griff",fur:"#8d8f98",belly:"#e9e6df",ear:"flop",len:.15,muzzle:1.1,scarf:"#e4572e",kart:["#20262e","#61e8a0","#ff5f8f"],eye:"#1d120c",speed:.99}};function hi(i,t=!1,e=24){Qa();const n=Kn[i],s=new Me,r=new Me;s.add(r);const a=t?e:10,o=t?58:46,[l,c,h]=n.kart,f=new qt,u=$x[n.ride],d=(u==null?void 0:u.seat)||[0,.42,-.28];if(u)u.build(f,n.kart,r),r.add(f.mesh(Ri,Gn));else{f.box(0,.2,0,.95,.14,2.15,"#33353b"),f.add(new Ce(1,20,12),l,0,.42,.98,0,0,0,.46,.24,.62),f.add(new ge(.24,.24,1.35,14),l,.56,.4,-.05,Math.PI/2,0,0,1,1,.85),f.add(new ge(.24,.24,1.35,14),l,-.56,.4,-.05,Math.PI/2,0,0,1,1,.85);for(const x of[-1,1])f.ball(x*.56,.4,.62,.235,l,!1,.86),f.ball(x*.56,.4,-.72,.235,l,!1,.86),f.box(x*.56,.6,-.05,.12,.03,1.2,c);f.box(0,.62,1,.16,.05,.85,c),f.box(0,.3,-.95,.9,.3,.42,l),f.box(0,.5,-.62,.74,.74,.16,"#2b2b31"),f.box(0,1.2,-.62,.62,.12,.17,h);for(const x of[-1,1])f.add(new ge(.085,.11,.5,10),"#c9ced6",x*.27,.72,-1.14,-1,0,0),f.add(new ge(.06,.06,.04,10),"#17181b",x*.27,.85,-1.36,-1,0,0);if(t){f.beam([-.42,.34,1.62],[.42,.34,1.62],.075,"#ffe9b5");for(const x of[-1,1])for(const v of[-1,1])f.ball(x*.47,.34+v*.075,1.62,.105,"#ffe9b5");f.box(0,.82,-1.02,.95,.045,.3,h);for(const x of[-1,1])f.box(x*.42,.55,-1.02,.05,.3,.2,h)}else f.beam([-.46,.32,1.55],[.46,.32,1.55],.06,"#c9ced6");f.box(0,.3,-1.18,.34,.1,.06,"#ff3b30",0,!0),r.add(f.mesh(Ri,Gn))}const m=[];for(const[x,v,T]of(u==null?void 0:u.wheels)||[[.66,.82,.29],[-.66,.82,.29],[.68,-.74,.34],[-.68,-.74,.34]]){const A=new qt,P=Math.sign(x)||1;if(u)u.wheel(A,P,T,n.kart);else{A.add(new ge(T,T,.3,18),"#202024",0,0,0,0,0,Math.PI/2),A.add(new ge(T*.62,T*.62,.32,14),h,0,0,0,0,0,Math.PI/2),A.add(ve,c,P*.16,-.03,0,0,0,0,.02,T*.24,T*.28);for(const k of[-.6,0,.6])A.add(ve,c,P*.16,Math.cos(k)*T*.38,Math.sin(k)*T*.42,0,0,0,.02,T*.1,T*.1);for(let k=0;k<9;k++){const F=k/9*6.283;A.add(new Pn(.32,.05,.07),"#37373d",0,Math.cos(F)*T,Math.sin(F)*T,-F,0,0)}}const U=new Me;U.position.set(x,T,v);const H=A.mesh(ci,Gn);U.add(H),(u!=null&&u.bike?r:s).add(U),m.push({g:U,spin:H,r:T,front:v>0})}const _=[],g=x=>(_.push(x),x),p=new Me;{const x=new qt;x.add(new He(.2,.035,8,20),"#1b1b1f",0,0,0),x.box(0,-.02,0,.36,.04,.03,h),p.add(x.mesh(ci,Gn)),p.visible=!(u!=null&&u.bike),p.position.set(0,d[1]+.44,d[2]+.7),p.rotation.x=-.5,r.add(p)}let y,b,M,I,L,z,B;if(n.person){const x=Yx(n,{Fur:_a,BALL:ve,BIG:Ta,L:a,D:o,mat:ci,glowMat:Gn,shiny:Ri});({an:y,head:b,tail:M,lids:B}=x),_.push(...x.furs),y.position.set(...d),r.add(y)}else{y=new Me,y.position.set(...d),y.scale.setScalar(n.big||1),r.add(y);const x=n.stripes?(F,Z,_t,Ut)=>{Math.sin(_t*26+Math.abs(Z)*7)*.5+.5>.68&&Ut<.22&&F.lerp(new kt(n.stripes),.8)}:null,v=new _a;v.add(t?Ta:ve,n.fur,n.len,0,.3,0,.27,.36,.25,0,0,0,x).add(ve,n.belly,n.len*1.15,0,.36,.12,.2,.25,.16);for(const F of[-1,1])v.add(ve,n.fur,n.len*.6,F*.24,.4,.2,.095,.095,.27,.35,-F*.25,0,x),v.add(ve,n.belly,n.len*.45,F*.165,.43,.52,.09,.085,.1),v.add(ve,n.fur,n.len*.6,F*.2,.06,.3,.11,.1,.27,0,F*.1,0,x);y.add(g(v.mesh(a,o)));const T=new qt;T.add(new He(.215,.055,8,20),n.scarf,0,.6,.02,Math.PI/2-.12),T.ball(0,.52,.27,.05,"#ffd23f"),y.add(T.mesh(ci,Gn)),L=new ce(new Jn(.2,.62,1,6).translate(0,-.31,0).rotateX(1.35).toNonIndexed(),new ln({color:n.scarf,side:en})),L.position.set(.05,.62,-.2),y.add(L),b=new Me,b.position.set(0,.86,.05),y.add(b);const A=new _a,P=n.muzzle,U=new qt;A.add(t?Ta:ve,n.fur,n.len,0,.06,0,.33,.3,.3,0,0,0,x);for(const F of[-1,1])A.add(ve,n.belly,n.len*1.15,F*.15,-.06,.14,.16,.15,.15);if(A.add(ve,n.belly,n.len*.42,0,-.06,.24+P*.06,.135,.1,.1+P*.075),A.add(ve,n.belly,n.len*.7,0,-.17,.2,.13,.09,.12),n.len>.1)for(const F of[-1,1])A.add(ve,n.fur,n.len*.75,F*.125,.235,.2,.085,.045,.05);const H=.33+P*.135;for(const F of[-1,1]){if(n.ear==="point"||n.ear==="cat"||n.ear==="tuft"){const Z=n.ear==="cat"?.24:n.ear==="tuft"?.26:.34;A.add(wi,n.fur,n.len*.4,F*.22,.36,-.02,.125,Z,.06,0,0,-F*.3,x),U.add(wi,"#ff9aa8",F*.222,.35,.035,0,0,-F*.3,.085,Z*.78,.035),n.ear==="tuft"&&A.add(wi,"#5b3018",.05,F*.275,.52,-.02,.03,.14,.03,0,0,-F*.3)}if(n.ear==="round"&&(A.add(ve,n.fur,n.len*.5,F*.25,.3,-.02,.11,.11,.06),U.ball(F*.25,.3,.045,.06,n.belly)),n.ear==="flop"&&A.add(ve,n.fur,n.len,F*.33,.02,0,.07,.2,.12,0,0,F*.2),U.add(ve,"#ffffff",F*.13,.07,.31,0,F*.2,0,.085,.095,.055),U.add(ve,n.eye,F*.131,.068,.338,0,F*.2,0,.068,.08,.048),U.add(ve,"#050505",F*.132,.066,.358,0,F*.2,0,.042,.054,.036),U.ball(F*.115,.105,.392,.021,"#ffffff",!0),U.ball(F*.152,.045,.39,.01,"#ffffff",!0),n.whisk)for(const Z of[-.12,.04])U.beam([F*.08,-.06,H-.05],[F*.36,-.05+Z,H-.1],.005,"#fff",!1,3)}if(i==="pinky"){for(const F of[-1,1])U.ball(F*.06,-.05,H+.01,.022,"#c2477f");U.add(wi,"#ffe27a",0,.5,.12,.35,0,0,.05,.34,.05)}else U.add(ve,"#1c1416",0,-.015,H-.015,0,0,0,.062,.046,.042),U.ball(.02,.008,H+.018,.011,"#ffffff",!0);if(U.add(new He(.055,.011,6,12,Math.PI),"#3a1c1c",.052,-.085,H-.05,0,0,Math.PI),U.add(new He(.055,.011,6,12,Math.PI),"#3a1c1c",-.052,-.085,H-.05,0,0,Math.PI),n.underbite)for(const F of[-1,1])U.add(wi,"#ffffff",F*.045,-.105,H-.025,0,0,0,.013,.045,.013);if(n.mane)for(let F=0;F<6;F++){const Z=.75-F*.42;A.add(ve,n.mane,n.ear==="point"&&t?.15:.13,0,.06+Math.cos(Z)*.3,Math.sin(Z)*.29,.045,.07,.075)}const k=g(A.mesh(a,o));b.add(k,U.mesh(Ri,Gn));{const F=new qt;for(const Z of[-1,1])F.add(ve,n.fur,Z*.131,.07,.315,0,Z*.2,0,.096,.106,.106);B=F.mesh(ci),B.visible=!1,b.add(B)}I=new Me,I.add(new qt().add(ve,"#ff6f8f",0,-.045,.02,.35,0,0,.042,.07,.016).mesh(ci)),I.position.set(.02,-.11,H-.04),b.add(I),n.drool&&(z=new ce(new Ce(1,10,8),new yc({color:14218239,transparent:!0,opacity:.75,shininess:120})),z.position.set(.05,-.12,H-.02),b.add(z)),M=new Me,M.position.set(0,.2,-.22);{const F=new _a;if(n.bush)F.add(ve,n.fur,.15,0,.5,-.2,.15,.48,.16,.1).add(ve,n.fur,.15,0,.98,-.05,.14,.14,.16);else if(n.ear==="cat")for(let Z=0;Z<7;Z++)F.add(ve,Z%2?n.stripes:n.fur,.045,0,Z*.12,-.12-Math.sin(Z*.5)*.12,.055,.09,.055);else F.add(ve,i==="pinky"?n.mane:n.fur,n.len*1.25,0,.2,-.1,.07,.24,.075,-.45);M.add(g(F.mesh(a,o)))}y.add(M)}const S=new ce(Bn([new Ce(.4,10,8).translate(0,1.34,-.2),new gc(.28,.4,4,8).translate(0,.75,-.28)]),new sn({colorWrite:!1,depthWrite:!1}));S.castShadow=!0,r.add(S);const w=new ce(hi.bg||(hi.bg=new Jn(3.1,4.3).rotateX(-Math.PI/2)),hi.bm||(hi.bm=new sn({color:0,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-5,alphaMap:gi(Qn(64,64,x=>{const v=x.createRadialGradient(32,32,6,32,32,32);v.addColorStop(0,"#fff"),v.addColorStop(1,"#000"),x.fillStyle=v,x.fillRect(0,0,64,64)}),!1)})));return w.position.y=.07,s.add(w),{bike:!!(u!=null&&u.bike),drool:z,lids:B,extras:[p,I,z,L].filter(Boolean).filter(x=>x.visible),caster:S,sq:0,sqv:0,look:0,sway:n.person?.07:i==="nugget"?.12:.5,glow:n.kart[2],blob:w,root:s,body:r,wheels:m,steer:p,head:b,tail:M,tongue:I,scarf:L,an:y,furs:_,layers:a,id:i,name:n.name,phase:Math.random()*9}}function Gs(i,t){i.sqv+=t}function wc(i,t,e,n){var o;const s=e+i.phase;t.air!==void 0&&(i.air&&!t.air&&Gs(i,2.6),i.air=t.air),t.boost&&!i.wasBoost&&Gs(i,-2.4),i.wasBoost=t.boost;{const l=Math.min(n,.033);i.sqv+=(-i.sq*300-i.sqv*13)*l,i.sq+=i.sqv*l,i.body.scale.set(1+i.sq*.45,1-i.sq,1+i.sq*.45)}i.lids.visible=!i.far&&(s*.31%1<.035||(s*.31+.06)%1<.025&&i.phase>4);for(const l of i.wheels)l.spin.rotation.x+=t.speed*n/l.r,l.front&&(l.g.rotation.y=t.steer*.45),l.g.position.y=l.r-(t.air&&!i.bike?.12:0);if(i.steer.rotation.z=-t.steer*1.4,i.body.rotation.z+=((t.lean||0)*(i.bike?-4.5:1)-i.body.rotation.z)*Math.min(1,n*9),i.body.position.y=Math.sin(s*31)*.008+Math.min(1,Math.abs(t.speed)/20)*Math.sin(s*23)*.012,i.body.rotation.x+=((t.boost?-.09:0)-i.body.rotation.x)*Math.min(1,n*7),i.head.rotation.y+=(t.steer*.5+(t.look||0)-i.head.rotation.y)*Math.min(1,n*8),i.head.rotation.z=-t.steer*.12+Math.sin(s*2.1)*.03,i.head.rotation.x=t.bark>0?-.45*Math.sin(Math.min(1,t.bark)*3.14):Math.sin(s*3)*.03+(t.air?.15:0),i.head.scale.setScalar(1+(t.bark>0?.14*t.bark:0)),i.tail.rotation.z=Math.sin(s*(t.boost?26:13))*i.sway,i.drool){const l=s*.45%1,c=.02+l*.13;i.drool.scale.set(.014,c,.014),i.drool.position.y=-.12-c}if(!i.scarf)return;i.tongue.rotation.x=-.5*Math.min(1,Math.abs(t.speed)/25)+Math.sin(s*17)*.2,i.tongue.rotation.z=Math.sin(s*11)*.4;const r=i.scarf.geometry.attributes.position,a=.04+Math.min(1,Math.abs(t.speed)/25)*.06;(o=i.scarf.userData).b||(o.b=r.array.slice());for(let l=0;l<r.count;l++){const c=i.scarf.userData.b[l*3+2];r.setY(l,i.scarf.userData.b[l*3+1]+Math.sin(c*11+s*19)*a*-c*2+-c*(.1+a*3))}r.needsUpdate=!0}function Jx(){Qa();const i=new qt,t="#9a5a2c";return i.add(ve,t,0,.26,0,.5,0,0,.13,.22,.15),i.ball(0,.5,.13,.12,t),i.ball(0,.28,.1,.1,"#f6dfbf"),i.ball(.05,.53,.23,.02,"#111").ball(-.05,.53,.23,.02,"#111").ball(0,.49,.25,.015,"#111"),i.add(wi,t,.06,.62,.1,0,0,0,.03,.1,.03).add(wi,t,-.06,.62,.1,0,0,0,.03,.1,.03),i.add(ve,"#b9743d",0,.45,-.24,-.2,0,0,.1,.32,.12).add(ve,"#b9743d",0,.74,-.24,.5,0,0,.1,.12,.16),i.ball(0,.33,.24,.055,"#7d5526"),i.mesh(ci)}function to(i=!0,t=1,e=14){Qa();const n=new qt,s=i?"#ffc21a":"#fff3d6";n.beam([-.42*t,0,0],[.42*t,0,0],.13*t,s,!1,Math.min(10,e));for(const r of[-1,1])for(const a of[-1,1])n.add(new Ce(.17*t,e,Math.round(e*.7)),s,r*.47*t,a*.12*t,0);return n.mesh(Ri)}function Qx(i,t=0){Qa();const e=new qt,n=t===1,s=t===2;if(e.box(0,.38,0,1.85,.62,4.4,i),e.box(0,.32,2.2,1.8,.28,.2,"#c9ccd1").box(0,.32,-2.2,1.8,.28,.2,"#c9ccd1"),n){e.box(0,1,.35,1.7,.68,1.6,"#24313c"),e.box(0,1.66,.35,1.6,.07,1.5,i);for(const r of[-1,1])e.box(r*.87,1,-1.35,.1,.3,1.7,i);e.box(0,1,-2.15,1.8,.3,.1,i)}else{const r=s?3.5:2.3,a=s?-.3:-.25;e.add(new ge(.8,1,1,4).rotateY(Math.PI/4),"#24313c",0,s?1.45:1.3,a,0,0,0,1.22,s?.95:.66,r*.72),e.box(0,s?1.9:1.6,a,1.36,.07,r*.74,i)}for(const r of[-.86,.86])for(const a of[-1.4,1.4])e.add(new ge(.36,.36,.26,14),"#1b1b1e",r,.36,a,0,0,Math.PI/2),e.add(new ge(.19,.19,.28,10),"#b9bec6",r,.36,a,0,0,Math.PI/2);for(const r of[-1,1])e.box(r*.65,.66,2.21,.36,.16,.06,"#fff7d8",0,!0),e.box(r*.68,.7,-2.21,.3,.14,.06,"#ff3024",0,!0);return e.mesh(Ri,Gn)}const Wl=33,Xl=47,Wn=(i,t,e)=>Math.max(t,Math.min(e,i));class tv{constructor(t){this.t=t,this.r=1.05,this.out={},this.reset(0,0,0),this.meter=50}reset(t,e,n,s){const r=this.t.surface(t,e,s??1e9);Object.assign(this,{x:t,z:e,y:r.h,a:n,vx:0,vz:0,vy:0,speed:0,lat:0,steer:0,drift:0,charge:0,boost:0,air:!1,airT:0,spin:0,shield:0,road:!0,way:-1,pitch:0,roll:0,events:[]})}hit(t=1.1){return this.shield>0||this.spin>0?!1:(this.spin=t,this.vx*=.35,this.vz*=.35,this.drift=0,this.boost=0,!0)}step(t,e){const n=this.t,s=this.events;let r=Math.sin(this.a),a=Math.cos(this.a),o=this.vx*r+this.vz*a,l=this.vx*a-this.vz*r;this.spin=Math.max(0,this.spin-t),this.shield=Math.max(0,this.shield-t),this.boost=Math.max(0,this.boost-t);const c=this.spin?0:e.gas,h=this.spin?0:e.brake,f=this.spin?0:Wn(e.steer,-1,1);this.steer+=(f-this.steer)*Math.min(1,t*11),this.zooming=!1,e.zoom&&this.meter>0&&!this.spin&&c>=0&&(this.zooming=!0,this.meter=Math.max(0,this.meter-27*t),this.boost=Math.max(this.boost,.12));const u=this.boost>0,d=!this.road&&!u,m=(u?Xl:d?Wl*.62:Wl)*(this.help||1);if(!this.air){if(c>0||u){const T=u?1:c;o+=(u?40:21)*T*Math.max(-.6,1-o/(m*Math.max(.3,T)))*t,o>m&&(o-=(o-m)*1.6*t)}else o-=Math.sign(o)*Math.min(Math.abs(o),(d?11:5.5)*t);if(h>0&&(o=o>.5?o-42*h*t:Math.max(-11,o-17*h*t)),o-=Wn(this.slope||0,-.35,.35)*9*t,e.drift&&!this.drift&&Math.abs(f)>.25&&o>11&&(this.drift=Math.sign(f),this.charge=0,this.vy=2.6,this.air=!0,this.hop=!0,s.push("hop")),this.drift)if(!e.drift||o<7){if(this.charge>.75){const T=this.charge>1.7;this.boost=T?1.15:.6,this.meter=Math.min(100,this.meter+(T?14:7)),s.push(T?"turbo2":"turbo")}this.drift=0,this.charge=0}else{const T=this.charge;this.charge+=t*(.65+.55*Math.max(0,f*this.drift)),(T<.75&&this.charge>=.75||T<1.7&&this.charge>=1.7)&&s.push("charge")}}const _=Math.abs(o),g=Math.min(1,_/7)*(2.35-1.05*Math.min(1,_/Xl))*(o<-.5?-1:1),p=this.drift?(this.drift*1.18+f*.92)*Math.min(1,_/12):this.steer*g;this.a+=p*t*(this.air&&!this.hop?.45:1);const y=this.drift?3:d?5.5:10.5;if(l*=Math.exp(-(this.air?.6:y)*t),this.lat=l,this.speed=o,this.vx=r*o+a*l,this.vz=a*o-r*l,!this.air){const T=this.drift?2.4:9.5;r=Math.sin(this.a),a=Math.cos(this.a);const A=this.vx*r+this.vz*a,P=this.vx*a-this.vz*r,U=Math.hypot(A,P),H=Math.exp(-T*t),k=P*H,F=Math.sign(A||1)*Math.sqrt(Math.max(0,U*U-k*k));this.vx=r*F+a*k,this.vz=a*F-r*k}this.x+=this.vx*t,this.z+=this.vz*t;const b=40;this.edge=!1;for(const[T,A,P,U]of[["x","vx",n.x0+b,n.x1-b],["z","vz",n.z0+b,n.z1-b]])this[T]<P&&(this[T]=P,this[A]=Math.abs(this[A])*.5,this.edge=!0),this[T]>U&&(this[T]=U,this[A]=-Math.abs(this[A])*.5,this.edge=!0);const M=n.collide(this,this.r,this.y);if(M){const T=this.vx*M.nx+this.vz*M.nz;if(T<0){const A=T<-9?.82:.965;this.vx=(this.vx-M.nx*T*1.32)*A,this.vz=(this.vz-M.nz*T*1.32)*A,T<-5&&(s.push("bump"),this.impact=Math.min(1,-T/25),T<-13&&(this.drift=0,this.charge=0))}}const I=n.surface(this.x,this.z,this.y+.5,this.out),L=this.y;if(this.road=I.road,I.way>=0&&(this.way=I.way),this.deck=I.deck,this.air)this.vy-=24*t,this.y+=this.vy*t,this.airT+=t,this.y<=I.h&&(this.y=I.h,this.air=!1,!this.hop&&this.airT>.35&&(s.push("land"),this.airT>.75&&(this.meter=Math.min(100,this.meter+12),s.push("bigair"))),this.lastAir=this.airT,this.airT=0,this.hop=!1,this.vy=0);else{const T=(I.h-L)/t;this.y+this.vy*t-12*t*t-I.h>(this.vy>3.6?.02:.3)?(this.air=!0,this.airT=0,this.y=Math.max(I.h,L+this.vy*t),this.vy>5&&s.push("jump")):(this.y=I.h,this.vy+=(Wn(T,-14,12)-this.vy)*Math.min(1,t*22))}r=Math.sin(this.a),a=Math.cos(this.a);const z=(T,A)=>{const P=n.surface(this.x+T,this.z+A,this.y+.5,{}).h;return Math.abs(P-this.y)>.75?this.y:P},B=z(r,a),S=z(-r,-a),w=z(a*.7,-r*.7),x=z(-a*.7,r*.7);this.slope=this.air?0:(B-S)/2;const v=Math.min(1,t*(this.air?2:12));this.pitch+=((this.air?Wn(-this.vy*.03,-.25,.3):-Math.atan2(Wn(B-S,-1.6,1.6),2))-this.pitch)*v,this.roll+=((this.air?0:Math.atan2(Wn(w-x,-1,1),1.4))-this.roll)*v}}function ev(i,t=24,e=Wl){const n=i.length,s=i.map((r,a)=>{const o=i[(a+n-2)%n],l=i[(a+2)%n],c=Math.atan2(r.x-o.x,r.z-o.z),h=Math.atan2(l.x-r.x,l.z-r.z);let f=Math.abs(h-c);f>Math.PI&&(f=2*Math.PI-f);const u=f/(Math.hypot(l.x-r.x,l.z-r.z)||1);return Math.min(e,Math.max(9,Math.sqrt(t/Math.max(u,1e-4))))});for(let r=0;r<2;r++)for(let a=n-1;a>=0;a--){const o=(a+1)%n,l=Math.hypot(i[o].x-i[a].x,i[o].z-i[a].z);s[a]=Math.min(s[a],Math.sqrt(s[o]**2+40*l))}return s}class nv{constructor(t,e,n,s,r,a){Object.assign(this,{t,P:e,V:n,id:s,skill:a,s:0,lap:0,lane:r,want:r,v:0,spin:0,boost:0,item:0,shield:0,x:0,z:0,y:0,a:0,steer:0,think:Math.random()*3,wob:Math.random()*9}),this.n=e.length}get prog(){return this.lap*this.n+this.s}at(t,e=0){const n=this.n,s=Math.floor(t),r=t-s,a=this.P[(s%n+n)%n],o=this.P[((s+1)%n+n)%n],l=this.P[((s+2)%n+n)%n],c=Math.hypot(o.x-a.x,o.z-a.z)||1,h=Math.atan2(o.x-a.x,o.z-a.z);let u=Math.atan2(l.x-o.x,l.z-o.z)-h;u>Math.PI&&(u-=2*Math.PI),u<-Math.PI&&(u+=2*Math.PI);const d=h+u*r;return{x:a.x+(o.x-a.x)*r+Math.cos(d)*e,z:a.z+(o.z-a.z)*r-Math.sin(d)*e,y:a.y+(o.y-a.y)*r,h:d,l:c,bend:u}}hit(t=1.3){return this.spin>0||this.shield>0?!1:(this.spin=t,!0)}step(t,e,n){this.spin=Math.max(0,this.spin-t),this.boost=Math.max(0,this.boost-t),this.shield=Math.max(0,this.shield-t),this.think-=t;const s=(this.prog-e)*4,r=Wn(1-s/900,.84,1.13);let a=n?this.V[Math.floor(this.s)%this.n]*this.skill*r:0;this.boost>0&&(a=Math.max(a,40)),this.spin>0&&(a=3),this.v+=Wn(a-this.v,-40*t,17*t);const o=this.at(this.s);this.s+=this.v*t/o.l,this.s>=this.n&&(this.s-=this.n,this.lap++),this.s<0&&(this.s+=this.n,this.lap--),this.think<=0&&(this.think=1.5+Math.random()*3,this.want=(Math.random()-.5)*5),this.lane+=Wn(this.want-this.lane,-2.2*t,2.2*t);const l=this.at(this.s,this.lane),c=this.t.surface(l.x,l.z,l.y+1.6,{}).h;let h=l.h-this.a;for(;h>Math.PI;)h-=2*Math.PI;for(;h<-Math.PI;)h+=2*Math.PI;this.x=l.x,this.z=l.z,this.y+=(c-this.y)*Math.min(1,t*14),Math.abs(c-this.y)>3&&(this.y=c),this.steer+=(Wn(h*4+l.bend*2.5,-1,1)-this.steer)*Math.min(1,t*8),this.a+=h*Math.min(1,t*9),this.speed=this.v}}const iu=[{id:"high",name:"High Street Home Run",icon:"🏡",laps:3,start:[-309,-96],blurb:"Off the line on High Street, along Main, down Mill and home up Neal.",pts:[[-298,-124],[4,-66],[-23,137],[-169,46],[-350,-14]]},{id:"mill",name:"Mill Street Dash",icon:"🏘️",laps:3,blurb:"Past the Del Oro, down to Lola’s corner and back by the Holbrooke.",pts:[[2,-30],[-23,137],[-146,290],[-232,226],[-143,-77]]},{id:"freeway",name:"Golden Center Zoomies",icon:"🛣️",laps:1,blurb:"Flat-out down the freeway, then home along Auburn Street.",pts:[[79,-71],[341,-110],[230,100],[107,260],[-125,500],[-262,684],[-393,1268],[85,1788],[263,2032],[377,1965],[81,1053],[105,224]]},{id:"mine",name:"Gold Rush Run",icon:"⛏️",laps:1,blurb:"Up the hill to Empire Mine, then plunge back down Colfax Highway.",pts:[[113,351],[81,1053],[978,1160],[1363,1211],[1315,945],[1137,831],[759,476],[737,313],[153,230]]},{id:"fair",name:"Fairgrounds Fling",icon:"🎡",laps:1,blurb:"Out past the pines, round the fairgrounds and over the Brighton bridge.",pts:[[-299,609],[-591,1035],[-800,1175],[-1269,1533],[-1330,1290],[-1150,1130],[-1103,983],[-900,640],[-523,466],[-433,516]]}],zi={puff:0,star:1,heart:2,note:3,flower:4,paw:5,paper:6,ball:7};function iv(){const i=gi(Qn(256,128,t=>{const e=(s,r)=>{t.save(),t.translate(s%4*64+32,(s>>2)*64+32),t.fillStyle="#fff",r(),t.restore()},n=(s,r,a,o=a)=>{t.beginPath(),t.ellipse(s,r,a,o,0,0,7),t.fill()};e(1,()=>{t.beginPath();for(let s=0;s<10;s++){const r=s*Math.PI/5-Math.PI/2,a=s%2?12:27;t.lineTo(Math.cos(r)*a,Math.sin(r)*a)}t.fill()}),e(2,()=>{t.beginPath(),t.moveTo(0,24),t.bezierCurveTo(-42,-6,-20,-34,0,-12),t.bezierCurveTo(20,-34,42,-6,0,24),t.fill()}),e(3,()=>{n(-12,16,9,7),n(14,11,9,7),t.fillRect(-7,-20,5,36),t.fillRect(18,-24,5,36),t.beginPath(),t.moveTo(-7,-20),t.lineTo(23,-26),t.lineTo(23,-15),t.lineTo(-7,-9),t.fill()}),e(4,()=>{for(let s=0;s<6;s++){const r=s*1.047;n(Math.cos(r)*14,Math.sin(r)*14,10)}t.fillStyle="#777",n(0,0,8)}),e(5,()=>{n(0,10,14,12);for(const[s,r]of[[-18,-4],[-7,-16],[7,-16],[18,-4]])n(s,r,6,8)}),e(6,()=>t.fillRect(-18,-12,36,24)),e(7,()=>{n(0,0,25),t.fillStyle="#222",n(0,0,8);for(let s=0;s<5;s++){const r=s*1.2566-1.57;n(Math.cos(r)*20,Math.sin(r)*20,5)}})}),!1);return i.flipY=!1,i}class sv{constructor(t,e=420){this.n=e,this.i=0,this.alive=0,this.p=new Float32Array(e*3).fill(-9999),this.c=new Float32Array(e*4),this.s=new Float32Array(e),this.k=new Float32Array(e*2),this.d=Array.from({length:e},()=>({life:0}));const n=this.g=new Ae;n.setAttribute("position",new we(this.p,3)),n.setAttribute("col",new we(this.c,4)),n.setAttribute("size",new we(this.s,1)),n.setAttribute("kind",new we(this.k,2));const s=new In({transparent:!0,depthWrite:!1,uniforms:{h:{value:800},t:{value:iv()}},vertexShader:"attribute vec4 col; attribute float size; attribute vec2 kind; varying vec4 v; varying vec4 r; uniform float h; void main(){ v=col; r=vec4(floor(mod(kind.x,4.)),floor(kind.x/4.),cos(kind.y),sin(kind.y)); vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(180.,size*h/-q.z); }",fragmentShader:"varying vec4 v; varying vec4 r; uniform sampler2D t; void main(){ vec2 q=gl_PointCoord-.5; if(r.x+r.y<.5){ gl_FragColor=vec4(v.rgb,v.a*smoothstep(.5,.12,length(q))); return; } q=vec2(q.x*r.z-q.y*r.w,q.x*r.w+q.y*r.z); if(max(abs(q.x),abs(q.y))>.49) discard; vec4 c=texture2D(t,(floor(r.xy+.5)+q+.5)/vec2(4.,2.)); if(c.a<.05) discard; gl_FragColor=vec4(v.rgb*c.rgb,min(1.,v.a*1.6)*c.a); }"});this.m=s;const r=this.o=new Nf(n,s);r.frustumCulled=!1,t.add(r)}add(t,e,n,s,r,a,o,l,c,h,f,u=.6,d=1.5,m=0,_=0,g=0){const p=this.i=(this.i+1)%this.n;Object.assign(this.d[p],{life:l,max:l,vx:s,vy:r,vz:a,size:o,a:u,grow:d,grav:m,spin:g}),this.p[p*3]=t,this.p[p*3+1]=e,this.p[p*3+2]=n,this.c[p*4]=c,this.c[p*4+1]=h,this.c[p*4+2]=f,this.c[p*4+3]=u,this.s[p]=o,this.k[p*2]=_,this.k[p*2+1]=g?Math.random()*6:(Math.random()-.5)*.5,this.alive=1}update(t){if(!this.alive){this.o.visible=!1;return}this.o.visible=!0,this.alive=0;for(let e=0;e<this.n;e++){const n=this.d[e];if(n.life<=0)continue;if(this.alive++,n.life-=t,n.life<=0){this.p[e*3+1]=-9999;continue}n.vy-=n.grav*t,this.p[e*3]+=n.vx*t,this.p[e*3+1]+=n.vy*t,this.p[e*3+2]+=n.vz*t;const s=n.life/n.max;this.c[e*4+3]=n.a*s,this.s[e]=n.size*(1+(1-s)*n.grow),this.k[e*2+1]+=n.spin*t}for(const e of["position","col","size","kind"])this.g.attributes[e].needsUpdate=!0}}class rv{constructor(t,e=34){const n=gi(Qn(128,128,r=>{r.fillStyle="#fff",r.beginPath(),r.ellipse(64,84,27,22,0,0,7),r.fill();for(const[a,o]of[[26,54],[49,30],[79,30],[102,54]])r.beginPath(),r.ellipse(a,o,11,15,0,0,7),r.fill()}),!1),s=new Jn(2.3,3.6).rotateX(-Math.PI/2).rotateY(Math.PI);this.n=e,this.m=new Di(s,new sn({map:n,transparent:!0,depthWrite:!1,color:16777215,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-6,fog:!1}),e),this.m.frustumCulled=!1,this.m.visible=!1,t.add(this.m),this.o=new ze,this.c=new kt;for(let r=0;r<e;r++)this.m.setColorAt(r,this.c)}show(t,e,n,s,r,a="#ff5fa2"){this.on=!0;const o=t.length,l=this.o;let c=0;for(let h=2;c<this.n&&h<60;h+=2){let f=e+h;if(n)f%=o;else if(f>=o-1)break;const u=t[f],d=t[n?(f+1)%o:f+1],m=Math.atan2(d.x-u.x,d.z-u.z),_=c%2?.65:-.65,g=u.x+Math.cos(m)*_,p=u.z-Math.sin(m)*_,y=1+.25*Math.max(0,Math.sin(s*7-c*.55)),b=r.surface(g,p,u.y+1.6,{}).h,M=Math.hypot(d.x-u.x,d.z-u.z)||1;l.position.set(g,b+.13,p),l.rotation.set(-Math.atan2(d.y-u.y,M),m,0,"YXZ"),l.scale.setScalar(y),l.updateMatrix(),this.m.setMatrixAt(c,l.matrix),this.m.setColorAt(c,this.c.set(a)),c++}this.m.count=c,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}hide(){this.on=this.m.visible=!1}}class av{constructor(t,e=500){this.n=e,this.i=0,this.p=new Float32Array(e*18);const n=this.g=new Ae;n.setAttribute("position",new we(this.p,3));const s=new ce(n,new sn({color:1709336,transparent:!0,opacity:.45,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-4,side:en}));s.frustumCulled=!1,t.add(s),this.last={}}lift(){this.last={}}mark(t,e,n,s,r){const o=Math.cos(r)*.13,l=-Math.sin(r)*.13,c=[e+o,n,s+l],h=[e-o,n,s-l],f=this.last[t];if(this.last[t]=[c,h],!f||Math.hypot(f[0][0]-c[0],f[0][2]-c[2])>4)return;const u=this.i=(this.i+1)%this.n;this.p.set([...f[0],...f[1],...c,...f[1],...h,...c],u*18),this.g.attributes.position.needsUpdate=!0}}class ov{constructor(t,e=1600){const n=new Float32Array(e*3);for(let r=0;r<e*3;r++)n[r]=Math.random()*60;const s=new Ae;s.setAttribute("position",new we(n,3)),this.u={c:{value:new W},t:{value:0},h:{value:800}},this.o=new Nf(s,new In({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"uniform vec3 c; uniform float t,h; void main(){ vec3 p=position; p.y-=t*3.2; p.x+=sin(t*.8+position.z)*1.2+t*.7; p=mod(p-c,60.)-30.+c; vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(16.,h*.075/-q.z); }",fragmentShader:"void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,1.,1.,.85*smoothstep(.5,.1,d)); }"})),this.o.frustumCulled=!1,t.add(this.o)}}class lv{constructor(t,e,n=44){this.n=n,this.pts=[],this.p=new Float32Array(n*12),this.c=new Float32Array(n*12),this.col=new kt(e);const s=this.g=new Ae,r=[];for(let a=0;a+1<n;a++)for(const o of[0,2]){const l=a*4+o;r.push(l,l+1,l+4,l+1,l+5,l+4)}s.setAttribute("position",new we(this.p,3)),s.setAttribute("color",new we(this.c,3)),s.setIndex(r),this.m=new ce(s,new sn({vertexColors:!0,transparent:!0,opacity:.8,blending:jo,depthWrite:!1,side:en,fog:!1})),this.m.frustumCulled=!1,t.add(this.m)}update(t,e,n,s){const r=this.pts;if(this.m.visible=s,!s){r.length=0;return}r[0]&&Math.hypot(t-r[0][0],n-r[0][2])>9&&(r.length=0);const a=r[0];(!a||Math.hypot(t-a[0],n-a[2])>.8)&&(r.unshift([t,e,n]),r.length>this.n-1&&r.pop());const o=h=>h?r[Math.min(h-1,r.length-1)]:[t,e,n];let l=.2,c=0;for(let h=0;h<this.n;h++){const f=o(h),u=o(h+1),d=f[0]-u[0],m=f[2]-u[2],_=Math.hypot(d,m),g=(1-h/this.n)**1.5*.75;_>.05&&(l=m/_*.2,c=-d/_*.2),this.p.set([f[0],f[1]+.12,f[2],f[0],f[1]+.85,f[2],f[0]-l,f[1]+.13,f[2]-c,f[0]+l,f[1]+.13,f[2]+c],h*12);for(let p=0;p<4;p++){const y=p?g:g*.35;this.c.set([this.col.r*y,this.col.g*y,this.col.b*y],h*12+p*3)}}this.g.attributes.position.needsUpdate=this.g.attributes.color.needsUpdate=!0}}const af=["#fff3e0","#e98b3a","#8a5a3a","#4a4038","#ff9ecb","#c9c4bd","#d8a868","#9fc6ff"];let Vo,Wo;function cv(i,t=5){if(!Vo){const a=new qt,o=new Ce(1,9,7),l="#ffffff";a.add(o,l,0,.5,0,0,0,0,.34,.5,.3),a.add(o,l,0,1.12,0,0,0,0,.36,.33,.32);for(const c of[-1,1])a.add(new Cn(.12,.26,5),l,c*.2,1.47,0,0,0,-c*.25),a.add(new Ce(1,6,4),l,c*.38,.85,.05,0,0,c*.6,.08,.26,.08),a.add(new Ce(1,6,4),"#15100e",c*.13,1.17,.3,0,0,0,.045,.07,.03);a.add(new Ce(1,5,4),"#15100e",0,1.07,.34,0,0,0,.045,.035,.03),Vo=Bn(a.parts),Wo=new ln({vertexColors:!0}),Wo.onBeforeCompile=c=>{c.uniforms.uT=xi.time,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>","vec3 transformed=position; float f=uT*(6.+mod(float(gl_InstanceID)*1.7,3.))+float(gl_InstanceID)*2.1, j=abs(sin(f)); transformed.y*=.88+.16*j; transformed.y+=j*.38; transformed.x+=sin(f*.5)*.1*position.y;")}}const e=new Di(Vo,Wo,i.length),n=new ze,s=new kt,r=kn(t);return i.forEach((a,o)=>{n.position.set(a.x,a.y,a.z),n.rotation.y=a.a+(r()-.5)*.5,n.scale.setScalar(.75+r()*.5),n.updateMatrix(),e.setMatrixAt(o,n.matrix),e.setColorAt(o,s.set(af[r()*af.length|0]))}),e.computeBoundingSphere(),e.boundingSphere.radius+=2,e}class hv{constructor(t,e,n,s,r){this.list=[[70,-150,58,["#e23b3b","#fff4dc"]],[-150,-120,80,["#ff8fc4","#ffe066"]],[130,90,95,["#3f8fd9","#fff4dc"]]].map(([a,o,l,[c,h]],f)=>{const u=new qt;for(let m=0;m<12;m++)u.add(new Ce(6,2,12,m*Math.PI/6,Math.PI/6),m%2?c:h,0,0,0,0,0,0,1,1.12,1);u.cyl(0,-8.2,0,1.1,2.6,2.4,c,12);for(const[m,_]of[[1,1],[1,-1],[-1,1],[-1,-1]])u.beam([m*.8,-8,_*.8],[m*.7,-10.4,_*.7],.05,"#6b4a30",!1,4);u.box(0,-11.8,0,1.8,1.4,1.8,"#a8743f"),u.ball(0,-9.9,0,.55,"#fffdf6");for(const m of[-1,1])u.ball(m*.4,-9.45,0,.2,"#fffdf6"),u.ball(m*.2,-9.85,.48,.09,"#1c1416"),u.ball(m*.2,-9.85,-.48,.09,"#1c1416");const d=u.mesh(e);return d.children[0].castShadow=!1,t.add(d),{m:d,x:n+a,z:s+o,y:r+l,n:f}})}update(t){for(const e of this.list)e.m.position.set(e.x+Math.sin(t*.021+e.n*2)*45,e.y+Math.sin(t*.35+e.n)*2.2,e.z+Math.cos(t*.017+e.n)*45),e.m.rotation.y=t*.06+e.n}}function fv(i){const t=new Me,e=new qt,n=[[0,1.35,"#ffc93c"],[-3.1,.85,"#d5dbe2"],[3.1,.5,"#d98a4a"]];for(const[s,r,a]of n)e.box(s,-1,0,3,r+1,3.8,"#fff4dc"),e.box(s,r-.14,0,3.12,.16,3.92,a);return t.add(e.mesh(i)),n.forEach(([s,r,a],o)=>{const l=Lr(String(o+1),.9,r>.6?.62:.36,{bg:"#fff4dc",fg:o?"#7a5a3a":"#e23b3b",border:!1,font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900,glow:.4});l.position.set(s,(r-.14)/2,1.92),t.add(l)}),{G:t,spots:n.map(([s,r])=>({x:s,y:r+.02}))}}const of=()=>({steer:0,gas:0,brake:0,drift:!1,zoom:!1}),Tc=[of(),of()],Oa=new Set,Ba=[new Set,new Set],lr=[0,0],lf=[!1,!1],uv=[{},{}];let se={},dr=!1,pr=/Tesla|QtCar/i.test(navigator.userAgent);const cf={ArrowLeft:"0l",KeyA:"0l",ArrowRight:"0r",KeyD:"0r",ArrowUp:"0u",KeyW:"0u",ArrowDown:"0d",KeyS:"0d",Space:"0drift",ShiftLeft:"0zoom",ShiftRight:"0zoom",KeyX:"0zoom"},hf={KeyA:"0l",KeyD:"0r",KeyW:"0u",KeyS:"0d",Space:"0drift",ShiftLeft:"0zoom",ArrowLeft:"1l",ArrowRight:"1r",ArrowUp:"1u",ArrowDown:"1d",Slash:"1drift",Period:"1zoom",ShiftRight:"1zoom"},dv={KeyB:["bark",0],KeyE:["bark",0],KeyZ:["bark",0],Comma:["bark",1],KeyR:["reset",0],KeyP:["pause"],Escape:["pause"],KeyM:["mute"]},pv={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down",Enter:"ok",Space:"ok"},mv=()=>pr;function gv(i){dr=i,su()}const ql=[];function su(){Oa.clear(),Ba.forEach(i=>i.clear()),ql.forEach(i=>i())}function xv(i){se=i,pr&&document.body.classList.add("touching"),addEventListener("keydown",t=>{var s,r;if(t.metaKey||t.ctrlKey||t.altKey||(/^(Arrow|Space|Slash)/.test(t.code)&&t.preventDefault(),t.repeat))return;Oa.add((dr?hf:cf)[t.code]);const e=dv[t.code];e&&((s=se[e[0]])==null||s.call(se,dr?e[1]:0));const n=pv[t.code];n&&((r=se.nav)!=null&&r.call(se,n))&&t.preventDefault()}),addEventListener("keyup",t=>Oa.delete((dr?hf:cf)[t.code])),addEventListener("blur",su),addEventListener("pointerdown",t=>{var e;t.pointerType==="touch"&&!pr&&(pr=!0,document.body.classList.add("touching"),(e=se.touch)==null||e.call(se))},!0),addEventListener("contextmenu",t=>t.preventDefault())}function vv(i,t){const e=i.querySelector(".stick"),n=e.firstElementChild;let s=null,r=0,a=55;const o=l=>{lr[t]=Math.max(-1,Math.min(1,l)),n.style.setProperty("--x",lr[t]),n.classList.toggle("l",lr[t]<-.25),n.classList.toggle("r",lr[t]>.25)};e.addEventListener("pointerdown",l=>{if(s!==null)return;l.preventDefault(),s=l.pointerId,e.setPointerCapture(s);const c=n.getBoundingClientRect();a=c.width*.27,r=l.clientX>c.left&&l.clientX<c.right&&l.clientY>c.top-30?c.left+c.width/2:l.clientX,o((l.clientX-r)/a)}),e.addEventListener("pointermove",l=>{l.pointerId===s&&o((l.clientX-r)/a)});for(const l of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(l,c=>{c.pointerId===s&&(s=null,o(0))});ql.push(()=>{s=null,o(0)});for(const l of i.querySelectorAll(".pads button")){const c=l.dataset.k,h=()=>{l.classList.remove("on"),Ba[t].delete(c)};ql.push(h),l.addEventListener("pointerdown",f=>{var u;f.preventDefault(),l.setPointerCapture(f.pointerId),l.classList.add("on"),c==="bark"?(u=se.bark)==null||u.call(se,t):Ba[t].add(c)});for(const f of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(f,h)}}function _v(){var t,e,n;const i=[...((t=navigator.getGamepads)==null?void 0:t.call(navigator))||[]].filter(s=>s&&s.connected);for(let s=0;s<(dr?2:1);s++){const r=d=>Oa.has(s+d),a=Ba[s];let o=(r("l")?1:0)-(r("r")?1:0)-lr[s],l=r("u")?1:0,c=r("d")||a.has("brake")?1:0,h=r("drift")||a.has("drift"),f=r("zoom")||a.has("zoom");pr&&!lf[s]&&!c&&(l=1);const u=i[s];if(u){const d=y=>{var b,M;return((b=u.buttons[y])==null?void 0:b.pressed)||((M=u.buttons[y])==null?void 0:M.value)>.4},m=u.axes[0]||0,_=u.axes[1]||0;u.buttons.some(y=>y.pressed)&&(lf[s]=!0),Math.abs(m)>.14&&(o-=Math.sign(m)*(Math.abs(m)-.14)/.86),d(14)&&(o+=1),d(15)&&(o-=1),l=Math.max(l,((e=u.buttons[7])==null?void 0:e.value)||0,d(0)?1:0),c=Math.max(c,((n=u.buttons[6])==null?void 0:n.value)||0,d(1)?1:0),h||(h=d(5)||d(4)),f||(f=d(2));const g=uv[s],p=(y,b,M)=>{b&&!g[y]&&M(),g[y]=b};p("y",d(3),()=>{var y;return(y=se.bark)==null?void 0:y.call(se,s)}),p("st",d(9),()=>{var y;return(y=se.pause)==null?void 0:y.call(se)}),p("bk",d(8),()=>{var y;return(y=se.reset)==null?void 0:y.call(se,s)}),p("ok",d(0),()=>{var y;return(y=se.nav)==null?void 0:y.call(se,"ok")}),p("l",d(14)||m<-.6,()=>{var y;return(y=se.nav)==null?void 0:y.call(se,"left")}),p("r",d(15)||m>.6,()=>{var y;return(y=se.nav)==null?void 0:y.call(se,"right")}),p("u",d(12)||_<-.6,()=>{var y;return(y=se.nav)==null?void 0:y.call(se,"up")}),p("d",d(13)||_>.6,()=>{var y;return(y=se.nav)==null?void 0:y.call(se,"down")})}Object.assign(Tc[s],{steer:Math.max(-1,Math.min(1,o)),gas:l,brake:c,drift:h,zoom:f})}}const os=[{name:"Fastest",ratio:.75,shadow:0,reach:.34,near:60,fur:1},{name:"Low",ratio:1,shadow:0,reach:.5,near:80,fur:1},{name:"Medium",ratio:1,shadow:1024,reach:.8,near:110,fur:14},{name:"High",ratio:2,shadow:2048,reach:1,near:130,fur:24}];function Mv(i="",t=""){return/Tesla|QtCar/i.test(i)?/AMD|Radeon|ATI/i.test(t)?2:1:/SwiftShader|llvmpipe|Software/i.test(t)?0:/Android|iPhone|iPad|Mobile/i.test(i)||/Intel|Mali|Adreno/i.test(t)?2:3}const $l=(i,t)=>t>1&&i<3?Math.max(0,i-1):i,ir=[1,.85,.72];class ru{constructor(t,e=1){this.tier=t,this.scale=ir.includes(e)?e:1,this.skip=1,this.before=0,this.flat=0,this.from=null,this.done=!1}feed(t){if(this.done||this.skip-- >0)return!1;if(this.before&&t<this.before*1.06){if(++this.flat>=2)return Object.assign(this,this.from),this.done=!0}else this.flat=0,this.from=null;const e=ir.indexOf(this.scale),n=e===ir.length-1;return this.before=0,t>=(n?40:55)||n&&this.tier===0?(this.flat=0,this.from=null,!1):(this.from||(this.from={tier:this.tier,scale:this.scale}),this.before=t,this.skip=1,n?(this.tier--,this.scale=ir[1]):this.scale=ir[e+1],!0)}}let jt,Qi,Aa,Ti,Ei,Ac=localStorage.getItem("bk-mute")==="1",Ra="day",Ca;const Ui=()=>Ac;function eo(i){Ac=i,localStorage.setItem("bk-mute",i?"1":"0"),Qi&&Qi.gain.setTargetAtTime(i?0:.8,jt.currentTime,.05)}function au(i){jt&&(i?jt.suspend():jt.resume())}function Rr(){if(jt){jt.resume();return}const i=window.AudioContext||window.webkitAudioContext;if(!i)return;jt=new i,Qi=jt.createGain(),Qi.gain.value=Ac?0:.8;const t=jt.createDynamicsCompressor();Qi.connect(t).connect(jt.destination),Aa=jt.createGain(),Aa.gain.value=.5,Aa.connect(Qi),Ti=jt.createGain(),Ti.gain.value=.7,Ti.connect(Qi),Ca=jt.createBuffer(1,jt.sampleRate,jt.sampleRate);const e=Ca.getChannelData(0);for(let f=0;f<e.length;f++)e[f]=Math.random()*2-1;const n=jt.createBiquadFilter();n.type="lowpass",n.frequency.value=500;const s=jt.createGain();s.gain.value=0,n.connect(s).connect(Ti);const r=jt.createOscillator(),a=jt.createOscillator();r.type="sawtooth",a.type="square";const o=jt.createGain();o.gain.value=.5,r.connect(n),a.connect(o).connect(n),r.start(),a.start();const l=jt.createBufferSource();l.buffer=Ca,l.loop=!0;const c=jt.createBiquadFilter();c.type="bandpass",c.frequency.value=1500,c.Q.value=1.4;const h=jt.createGain();h.gain.value=0,l.connect(c).connect(h).connect(Ti),l.start(),Ei={a:r,b:a,f:n,g:s,ng:h,nf:c},cu()}function ou(i,t,e,n,s){if(!Ei)return;const r=jt.currentTime,a=Math.abs(i),o=46+a*3.1+a%11*3.2;Ei.a.frequency.setTargetAtTime(o,r,.05),Ei.b.frequency.setTargetAtTime(o*.5,r,.05),Ei.f.frequency.setTargetAtTime(260+a*24+t*340,r,.08),Ei.g.gain.setTargetAtTime(n?.085+t*.05:0,r,.08),Ei.nf.frequency.setTargetAtTime(e?1900:420,r,.05),Ei.ng.gain.setTargetAtTime(n?e?.16:s?Math.min(.2,a*.009):Math.min(.05,a*.0012):0,r,.06)}function Ee(i,t,e,n="sine",s=.3,r=0,a=Ti){if(!jt)return;const o=jt.currentTime+r,l=jt.createOscillator(),c=jt.createGain();l.type=n,l.frequency.setValueAtTime(i,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+e),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(s,o+.008),c.gain.exponentialRampToValueAtTime(.001,o+e),l.connect(c).connect(a),l.start(o),l.stop(o+e+.02)}function Pa(i,t,e,n=0,s="bandpass",r=Ti,a){if(!jt)return;const o=jt.currentTime+n,l=jt.createBufferSource(),c=jt.createBiquadFilter(),h=jt.createGain();l.buffer=Ca,c.type=s,c.frequency.value=t,h.gain.setValueAtTime(e,o),h.gain.exponentialRampToValueAtTime(.001,o+i),l.connect(c).connect(h).connect(r),l.start(o,Math.random()*.5),l.stop(o+i+.02)}function lu(i=!1,t=1){if(jt)for(let e=0;e<(i?3:2);e++){const n=jt.currentTime+e*.17,s=jt.createOscillator(),r=jt.createGain(),a=t*(i?.72:1)*(1-e*.06);s.type="sawtooth",s.frequency.setValueAtTime(330*a,n),s.frequency.exponentialRampToValueAtTime(760*a,n+.035),s.frequency.exponentialRampToValueAtTime(250*a,n+.13),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(i?.75:.5,n+.012),r.gain.exponentialRampToValueAtTime(.001,n+.15);for(const[o,l]of[[950*a,4],[1900*a,6]]){const c=jt.createBiquadFilter();c.type="bandpass",c.frequency.value=o,c.Q.value=l,s.connect(c).connect(r)}r.connect(Ti),s.start(n),s.stop(n+.17),Pa(.07,1300,.22,e*.17)}}function Cr(i,t=!1){if(i==="tiger"){for(let e=0;e<9;e++)Ee(74,52,.06,"sawtooth",.16,e*.055);return Ee(620,900,.16,"triangle",.16,.5),Ee(900,480,.28,"triangle",.16,.64)}if(i==="lola")return[0,4,7,11,12,16].forEach((e,n)=>Ee(523*2**(e/12),525*2**(e/12),.16,"square",.1,n*.08));if(i==="indigo"){for(const e of[523,1370,2210,3170])Ee(e,e*.985,.7,"triangle",.13);return Ee(784,780,.4,"triangle",.12,.2)}if(i==="dan")return Ee(430,470,.42,"triangle",.32),Ee(500,1120,.34,"triangle",.34,.44);if(i==="asa"){for(let e=0;e<12;e++)Ee(2350+e%2*260,2350+e%2*260,.04,"square",.07,e*.032+(e>3?.1:0));return}lu(t)}const oe={treat:i=>Ee(660*2**(i%8/12*2),990*2**(i%8/12*2),.11,"triangle",.22),gold:()=>[0,4,7,12,16].forEach((i,t)=>Ee(523*2**(i/12),523*2**(i/12),.3,"triangle",.22,t*.07)),item:()=>[0,7,12].forEach((i,t)=>Ee(440*2**(i/12),440*2**(i/12),.16,"square",.09,t*.06)),bump:i=>{Ee(150,50,.18,"sine",.55*i+.1),Pa(.14,700,.4*i)},hop:()=>Ee(240,420,.1,"sine",.16),charge:()=>Ee(880,1320,.12,"triangle",.16),turbo:()=>{Pa(.6,1100,.4),Ee(200,900,.4,"sawtooth",.1)},land:()=>{Ee(110,45,.2,"sine",.5),Pa(.12,500,.25)},count:i=>Ee(i?880:440,i?880:440,i?.55:.2,"square",.16),honk:()=>{Ee(392,392,.22,"square",.08),Ee(494,494,.22,"square",.08)},boop:()=>{Ee(900,1700,.1,"sine",.25),Ee(1500,900,.12,"sine",.2,.09)},spin:()=>Ee(900,160,.6,"triangle",.22),ui:()=>Ee(620,740,.06,"triangle",.12),bad:()=>Ee(260,120,.4,"square",.12),win:()=>[0,4,7,12,7,12,16,19].forEach((i,t)=>Ee(392*2**(i/12),392*2**(i/12),.32,"triangle",.25,t*.11))},yv={day:["zoomies",132],sunset:["golden-hour",112],xmas:["cornish-christmas",150]},sr={};let on=null,ka=1;async function cu(){if(!jt||(on==null?void 0:on.id)===Ra)return;const i=Ra,[t,e]=yv[i];try{sr[i]||(sr[i]=fetch(`/bean-kart/audio/${t}.mp3`).then(o=>{if(!o.ok)throw new Error(`${t}: ${o.status}`);return o.arrayBuffer()}).then(o=>new Promise((l,c)=>jt.decodeAudioData(o,l,c))));const n=await sr[i];if(Ra!==i||(on==null?void 0:on.id)===i)return;const s=jt.currentTime;on&&(on.g.gain.setTargetAtTime(0,s,.25),on.s.stop(s+1.5));const r=jt.createBufferSource(),a=jt.createGain();r.buffer=n,r.loop=!0,r.loopStart=.5,r.loopEnd=.5+7680/e,r.playbackRate.value=ka,a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(1,s+.15),r.connect(a).connect(Aa),r.start(s,.5),on={id:i,s:r,g:a}}catch(n){delete sr[i],console.warn("Music did not load",n)}}function hu(i){Ra=i,cu()}function Rc(i){ka=i?1.07:1,on&&on.s.playbackRate.setTargetAtTime(ka,jt.currentTime,.2)}const bv=()=>on&&{id:on.id,rate:ka,length:on.s.buffer.duration,ctx:jt.state},Sv=Object.freeze(Object.defineProperty({__proto__:null,bark:lu,engine:ou,hurry:Rc,isMuted:Ui,play:oe,setMuted:eo,setTheme:hu,shout:Cr,songState:bv,start:Rr,suspend:au},Symbol.toStringTag,{value:"Module"}));let _e=null;const Gt=i=>(_e==null?void 0:_e.el[i])||document.getElementById(i),ff="/bean-kart/",On=(i,t,e)=>Math.max(t,Math.min(e,i)),je=(i,t,e)=>i+(t-i)*e,ls=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i},Yl=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`,le={get(i,t){try{return JSON.parse(localStorage.getItem("bk-"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("bk-"+i,JSON.stringify(t))}catch{}}},Cc=(()=>{var i;try{const t=document.createElement("canvas").getContext("webgl"),e=t.getExtension("WEBGL_debug_renderer_info"),n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER));return(i=t.getExtension("WEBGL_lose_context"))==null||i.loseContext(),n}catch{return""}})(),Ha=Mv(navigator.userAgent,Cc);let Xn=le.get("gfx","auto"),Oe=os[Ha],Mn=null;const Nr=i=>Xn==="auto"?le.get("tier"+i,$l(Ha,i)):Xn,hn=new Cx({canvas:Gt("c"),antialias:Nr(1)>0,powerPreference:"high-performance"});hn.toneMapping=mf;hn.shadowMap.enabled=!0;hn.shadowMap.type=pf;hn.setScissorTest(!0);let Ga=1;const pe=new Kd;pe.fog=new pc(16777215,200,1500);const Ia=new Gp(16777215,8947814,1),Ge=new Xp(16777215,3);Ge.castShadow=!0;Ge.shadow.mapSize.set(2048,2048);Object.assign(Ge.shadow.camera,{left:-75,right:75,top:75,bottom:-75,near:10,far:420});Ge.shadow.bias=-6e-4;Ge.shadow.normalBias=.06;pe.add(Ia,Ge,Ge.target);const is=Xx(pe);function fu(){const i=innerWidth,t=innerHeight,e=i>=t;Ga=Math.min(devicePixelRatio||1,Oe.ratio)*(Mn?Mn.scale:1),hn.setPixelRatio(Ga),hn.setSize(i,t,!1),zt.forEach((n,s)=>{const r=n.view=zt.length<2?{x:0,y:0,w:i,h:t}:e?{x:s*i/2,y:0,w:i/2,h:t}:{x:0,y:s*t/2,w:i,h:t/2};n.cam.aspect=r.w/r.h,n.cam.updateProjectionMatrix(),Object.assign(n.el.root.style,{left:r.x+"px",top:r.y+"px",width:r.w+"px",height:r.h+"px"}),n.el.root.style.setProperty("--u",On(Math.min(r.w/560,r.h/660),.6,1.4).toFixed(3))}),document.body.classList.toggle("duo",zt.length>1),document.body.classList.toggle("stacked",zt.length>1&&!e),document.body.classList.toggle("roomy",zt.length>1||Math.min(i,t)>=700)}function no(i){var t;Oe=os[i],is.u.oct.value=[2,3,4,5][i],Ge.castShadow=Oe.shadow>0,Oe.shadow&&Ge.shadow.mapSize.x!==Oe.shadow&&(Ge.shadow.mapSize.set(Oe.shadow,Oe.shadow),(t=Ge.shadow.map)==null||t.dispose(),Ge.shadow.map=null),uu(),fu()}function uu(){const i=Ja[Vs];pe.fog.near=i.near*Oe.reach,pe.fog.far=i.far*Oe.reach}let li,N,bt,Qt,mr,Ns,Kl,Va,Ls=[],zt=[],wt,Ye,Zl,nn,Ni,jl,du,Vs=le.get("theme","day"),St=null,Zn=!1,fs=!0,me=0;const di=[-311,-90,2.726],Ci={},Xo={},pn={bean:{icon:"🐶",fx:[["paw","#ffffff"],["paw","#ffc93c"]],act:"BARK",cheer:"GOOD DOG!",best:"Best dog in Grass Valley!",still:"Still a very good dog.",text:"Fluffy, fearless and full of zoomies."},lola:{icon:"💖",fx:[["heart","#ff6fb5"],["note","#c79bff"],["star","#7df0c4"]],act:"SING",cheer:"ICONIC!",best:"Number one hit!",still:"Still the best dressed.",text:"Pink electric ride, squishies on the back and K-pop turned all the way up."},asa:{icon:"⚽",fx:[["ball","#ffffff"],["star","#ffd23f"]],act:"WHISTLE",cheer:"GOAAAL!",best:"High score!",still:"Rematch! Rematch!",text:"Soccer, basketball, video games: this buggy has all three."},indigo:{icon:"🌺",fx:[["flower","#ff7fb0"],["flower","#ffd23f"],["flower","#ffffff"]],act:"CLANG",cheer:"DELICIOUS!",best:"100% correct!",still:"Solid working. Needs more salt.",text:"Dinner is in the back of the green pickup, and she has done the maths."},dan:{icon:"🦘",fx:[["star","#ffd23f"],["star","#4fd08a"]],act:"COO-EE",cheer:"TOO EASY!",best:"Bonza! Fair dinkum winner!",still:"No worries, mate.",text:"Tall Aussie, stainless-steel truck, surfboard just in case."},tiger:{icon:"🐯",fx:[["heart","#ff9f43"],["paw","#ffb866"]],act:"PURR",cheer:"PURRFECT!",best:"The cat’s whiskers!",still:"Tiger meant to do that.",text:"Rides a light cycle. Will drool on you. Snuggles available."}},Re=[le.get("who1","bean"),le.get("who2","tiger")].map((i,t)=>pn[i]?i:["bean","tiger"][t]);Re[0]===Re[1]&&(Re[1]=Re[0]==="tiger"?"bean":"tiger");const Ev=["speedlines","hud","touch","place","lap","timer","street","map","mph","meter","item","goal","big","toast","wrong","act"];class gr{constructor(t,e){this.i=t,this.r={},this.S={bark:0,barkCd:0,shake:0,camA:0,camY:0,camD:6,toastT:0},this.kart=new tv(wt),this.input=Tc[t],this.cam=new An(62,1,.5,4200),this.setChar(e),this.trail=new rv(pe),this.skids=new av(pe),this.shield=new ce(new Ce(1.75,24,16),new sn({color:16767051,transparent:!0,opacity:.2,depthWrite:!1})),pe.add(this.shield);const n=Gt("viewT").content.firstElementChild.cloneNode(!0);Gt("views").append(n),this.el={root:n};for(const s of Ev)this.el[s]=n.querySelector("."+s);vv(n,t)}setChar(t){var e;this.id!==t&&(this.m&&(this.m.root.visible=!1,(e=this.m.ribbon)==null||e.update(0,0,0,!1)),this.id=t,this.name=Kn[t].name,this.S.face=null,this.m=Xo[t]||(Xo[t]=hi(t,!0,Math.max(14,os[Nr(1)].fur))),this.m.root.parent||pe.add(this.m.root),this.m.root.visible=!0,_e===this&&Le(this))}get x(){return this.kart.x}get y(){return this.kart.y}get z(){return this.kart.z}}function Le(i){_e=i,li=i.m,N=i.kart,bt=i.S,Qt=i.cam,mr=i.trail,Ns=i.skids,Kl=i.shield,Va=i.input}function We(i){for(const t of zt)Le(t),i(t);Le(zt[0])}function Pc(i){i>1&&!Ls[1]&&Ls.push(new gr(1,Re[1])),zt=Ls.slice(0,i),Ls.forEach((e,n)=>{e.el.root.hidden=n>=i,e.m.root.visible=n<i,e.shield.visible=!1,e.trail.hide(),e.kart.help=1,e.r={}}),Le(zt[0]),gv(i>1);const t=Nr(i);Mn=Xn==="auto"?new ru(t,le.get("scale"+zt.length,1)):null,Ua=hr=0,no(t)}const Ic=i=>zt.forEach(t=>{t.el.touch.hidden=!i}),wv=()=>mv()||zt.length>1&&navigator.maxTouchPoints>0,La=()=>St.done??St.over,Ze=new Me;pe.add(Ze);function Jl(i){Vs=i,le.set("theme",i);const t=Ja[i],e=is.u;e.top.value.set(t.top),e.mid.value.set(t.mid),e.low.value.set(t.low),e.sunC.value.set(t.sun),e.sun.value.set(...t.dir).normalize(),e.stars.value=t.snow,Ge.color.set(t.sun),Ge.intensity=t.sunI,Ia.color.set(t.hemi),Ia.groundColor.set(t.ground),Ia.intensity=t.hemiI,pe.fog.color.set(t.fog),uu(),hn.toneMappingExposure=t.exp,xi.snow.value=t.snow,Ye.facadeMats.forEach(n=>{n.emissiveIntensity=t.win}),Ye.paneMat.emissiveIntensity=t.win>.5?.85:0,Ye.lampGlow.color.set(t.win>.5?16768922:16051936),Ye.setBulbs(!!t.snow),Ye.xmasTree.visible=!!t.snow,Ye.xmasTree.userData.off=!t.snow,Ni.o.visible=!!t.snow,hu(i)}async function Tv(){let i=0;const t=o=>{Gt("loadText").textContent=o+"…",i++,Gt("bar").firstElementChild.style.width=Math.min(100,i*13)+"%"};t("Fetching the map of Grass Valley");const e=async(o,l)=>{const c=await fetch(ff+"data/"+o);if(!c.ok)throw new Error(`${o}: ${c.status}`);return c[l]()},[n,s,r,a]=await Promise.all([e("town.json","json"),e("height.bin","arrayBuffer"),e("far.bin","arrayBuffer"),e("trees.bin","arrayBuffer")]);wt=new Ix(n,new Int16Array(s),new Uint16Array(a)),Ye=await Gx(pe,wt,ff+"data/ground.jpg",new Int16Array(r),t),t("Polishing the Del Oro"),await new Promise(o=>setTimeout(o)),Zl=qx(wt,Ye,pe),Ye.cull(Zl.group),t("Fluffing the dog"),await new Promise(o=>setTimeout(o)),nu(Nr(1)===2),jl=new hv(pe,Ye.plain,di[0],di[1],wt.terrain(di[0],di[1])),nn=new sv(pe),Ni=new ov(pe),Ls.push(new gr(0,Re[0])),Pc(1),du=Av(),wt.ramps=[],Jl(Ja[Vs]?Vs:"day"),addEventListener("resize",fu),xv({bark:kv,reset:Nc,pause:()=>{St&&!La()&&(Zn?vu():$o())},mute:()=>eo(!Ui()),nav:Rv,touch:()=>{St&&!fs&&Ic(!0)}}),Gt("btnPause").onclick=$o,document.addEventListener("visibilitychange",()=>{document.hidden&&!window.__bk&&St&&!Zn&&!La()&&$o(),au(document.hidden)}),addEventListener("pointerdown",()=>Rr(),{once:!0}),addEventListener("keydown",()=>Rr(),{once:!0}),pe.matrixWorldAutoUpdate=!1,Ye.group.updateMatrixWorld(!0),pe.updateMatrixWorld(!0),ti(),hn.compile(pe,Qt),setTimeout(pu,1500),Pr=performance.now(),requestAnimationFrame(Pu),Gt("load").classList.add("done"),setTimeout(()=>Gt("load").remove(),600),new URLSearchParams(location.search).has("debug")&&(window.__bk={town:wt,scene:pe,renderer:hn,who:Re,snd:Sv,begin:Or,setTheme:Jl,setTier:no,LANDMARKS:Rn,inputs:Tc,GPU:Cc,get players(){return zt},get kart(){return N},get S(){return bt},get cam(){return Qt},get mode(){return St},get tuner(){return Mn},get tier(){return os.indexOf(Oe)},tick:(o,...l)=>{for(let c=0;c<o;c++)ec(1/60,l)},frame:()=>nc(1/60),hold:o=>{Zn=o,We(()=>{bt.snap=!0}),nc(1/60),ic=1,Cu(1)},auto:(o,l=[1,1])=>{for(let h=0;h<o*60&&!La();h++){const f=[];We(u=>{const d=St.mapPath(),m=St.rivals?St.idx:St.ri;let _=0,g=1,p=0;if(d){const y=m+2+Math.floor(Math.abs(N.speed)/9),b=d[St.rivals?y%d.length:Math.min(d.length-1,y)],M=ls(Math.atan2(b.x-N.x,b.z-N.z)-N.a);_=M*2.4;const I=(Math.abs(M)>.5?12:Math.abs(M)>.22?20:34)*l[u.i];g=N.speed<I?1:0,p=N.speed>I+4?1:0}f.push({steer:On(_,-1,1),gas:g,brake:p,drift:!1,zoom:!1})}),ec(1/60,f)}const c=[];return We(h=>c.push({x:N.x,z:N.z,v:N.speed,prog:St.prog,lap:St.lap,place:St.place,time:St.time,over:St.over,item:St.item,help:N.help})),c}})}function Av(){return Qn(wt.w/2,wt.h/2,i=>{i.fillStyle="#6f8f54",i.fillRect(0,0,9999,9999),i.setTransform(.5,0,0,.5,-wt.x0/2,-wt.z0/2),i.lineCap=i.lineJoin="round",i.strokeStyle="#4c94a8",i.lineWidth=6;for(const t of wt.creeks)i.beginPath(),t.p.forEach(e=>i.lineTo(...e)),i.stroke();i.fillStyle="#4c94a8";for(const t of wt.ponds)i.beginPath(),t.p.forEach(e=>i.lineTo(...e)),i.fill();i.fillStyle="#c9b48e";for(const t of wt.buildings)i.fillStyle=t.lm?"#b5563f":"#cbb995",i.beginPath(),t.p.forEach(e=>i.lineTo(...e)),i.fill();for(const t of[...wt.ways].sort((e,n)=>e.w-n.w))i.strokeStyle=t.c==="motorway"?"#f3b23c":t.c==="service"?"#ddd6c4":"#fffaf0",i.lineWidth=t.w,i.beginPath(),t.n.forEach(e=>i.lineTo(...wt.nodes[e])),i.stroke()})}function us(i,{dim:t=!0,back:e=null}={}){const n=Gt("menu");n.innerHTML=i,n.className="on"+(t?" dim":""),fs=!0,n.scrollTop=0,Ic(!1);for(const s of n.querySelectorAll("button"))s.addEventListener("click",()=>oe.ui());return Lc(n.querySelector(".sel")||n.querySelector("button"),!0),n}let qo=!1;function cr(i){if(qo)return;qo=!0;const t=Gt("wipe");t.className="in",setTimeout(()=>{i(),t.className="out",setTimeout(()=>{t.className="",qo=!1},420)},300)}function pu(){const i=Object.keys(Kn).find(t=>!Ci[t]);if(i){if(!St&&!document.hidden){const t=Ci[i]=hi(i);t.root.visible=!1,pe.add(t.root)}setTimeout(pu,250)}}function mu(){Gt("menu").className="",Gt("menu").innerHTML="",fs=!1,Ic(wv())}function Lc(i,t){document.querySelectorAll("#menu .focus").forEach(e=>e.classList.remove("focus")),i&&(i.focus({preventScroll:t}),t||i.classList.add("focus"))}function Rv(i){if(!fs)return!1;const t=[...Gt("menu").querySelectorAll("button")],e=t.includes(document.activeElement)?document.activeElement:t[0];if(!e)return!0;if(i==="ok")return e.click(),!0;const n=e.getBoundingClientRect(),s=n.left+n.width/2,r=n.top+n.height/2;let a=null,o=1e9;for(const l of t){if(l===e)continue;const c=l.getBoundingClientRect(),h=c.left+c.width/2-s,f=c.top+c.height/2-r,[u,d]=i==="left"?[-h,f]:i==="right"?[h,f]:i==="up"?[-f,h]:[f,h];if(u<8)continue;const m=u+Math.abs(d)*2.2;m<o&&(o=m,a=l)}return Lc(a||e),!0}const Ql={race:{icon:"🏁",name:"Grand Prix",text:"Race the whole gang on five real street courses."},duo:{icon:"👯",name:"2 Players",text:"Race a friend on a split screen. One half of the touchscreen each."},pasty:{icon:"🥟",name:"Pasty Express",text:"Deliver hot Cornish pasties across town before the clock runs out."},sniff:{icon:"🐾",name:"Sniff Around",text:"Explore freely. Find 18 landmarks, 50 golden bones and a lot of squirrels."}},tc={pup:["Puppy",.84],good:["Good Dog",.95],wild:["Zoomies!",1.05]},Ve={mode:"race",course:le.get("start","high"),diff:le.get("diff","good")},Cv=()=>`${Kn[Re[0]].name} drives on the left, ${Kn[Re[1]].name} on the right. Everyone goes by themselves: slide the paddle to steer, and use the buttons for tricks.`;let Dc=!1;const Uc=()=>`✨ Graphics: ${Xn==="auto"?"Auto":os[Xn].name}`;function gu(i){const t=["auto",3,2,1,0];Xn=t[(t.indexOf(Xn)+1)%t.length],le.set("gfx",Xn),Xn==="auto"&&(le.set("tier1",$l(Ha,1)),le.set("tier2",$l(Ha,2)),le.set("scale1",1),le.set("scale2",1)),i.currentTarget.textContent=Uc();const e=Nr(zt.length);Mn=Xn==="auto"?new ru(e,le.get("scale"+zt.length,1)):null,no(e)}function ti(){Mu(),Dc=!1,zt[0].setChar(Re[0]);const i=le.get("stamps",[]).length,t=us(`<div class="logo"><span>BEAN</span><span>KART</span></div><p class="sub">One very fluffy dog, his family, and one real town: Grass Valley, California.</p><div class="gap"></div>
    <div class="row">${Object.entries(Ql).map(([n,s])=>`<button class="pick" data-m="${n}"><em>${s.icon}</em><b>${s.name}</b><small>${s.text}</small></button>`).join("")}</div>
    <div class="row"><button class="go alt" data-p>📖 Passport ${i}/${Rn.length}</button><button class="go alt" data-mute>${Ui()?"🔇 Sound off":"🔊 Sound on"}</button><button class="go alt" data-gfx>${Uc()}</button>${document.fullscreenEnabled?'<button class="go alt" data-full>⛶ Full screen</button>':""}<button class="go alt" data-home>🐴 Arcade</button></div>
    <p class="keys"><kbd>↑↓←→</kbd> / <kbd>WASD</kbd> drive · <kbd>Space</kbd> drift · <kbd>Shift</kbd> zoomies · <kbd>B</kbd> bark / use item · <kbd>R</kbd> reset · <kbd>P</kbd> pause</p>
    <p class="credit">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> · Elevation: Mapzen/AWS Terrain Tiles, USGS 3DEP</p>`,{dim:!1});t.classList.add("title"),t.querySelector("[data-gfx]").onclick=gu;const e=t.querySelector("[data-full]");e&&(e.onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}),t.querySelectorAll("[data-m]").forEach(n=>{n.onclick=()=>{Ve.mode=n.dataset.m,Wa(0)}}),t.querySelector("[data-p]").onclick=Pv,t.querySelector("[data-home]").onclick=()=>{location.href="/arcade/"},t.querySelector("[data-mute]").onclick=n=>{eo(!Ui()),n.currentTarget.textContent=Ui()?"🔇 Sound off":"🔊 Sound on"}}function Wa(i){const t=Ve.mode==="duo",e=Object.keys(pn).filter(s=>!i||s!==Re[0]);e.includes(Re[i])||(Re[i]=e.find(s=>s==="tiger")||e[0]),zt[0].setChar(Re[i]),Dc=!0,Gs(zt[0].m,3);const n=us(`<h1>${t?`Player ${i+1}: `:""}Pick your driver</h1><div class="gap"></div><p class="sub" data-text>${pn[Re[i]].text}</p>
    <div class="row cast">${e.map(s=>`<button class="pick who ${s===Re[i]?"sel":""}" data-w="${s}"><em>${pn[s].icon}</em><b>${Kn[s].name}</b></button>`).join("")}</div>
    <div class="row"><button class="go alt" data-b>← Back</button><button class="go" data-go>Next</button></div>`,{dim:!1,back:ti});n.classList.add("title"),n.querySelectorAll("[data-w]").forEach(s=>{s.onclick=()=>{Re[i]=s.dataset.w,le.set("who"+(i+1),Re[i]),zt[0].setChar(Re[i]),n.querySelectorAll("[data-w]").forEach(r=>r.classList.toggle("sel",r===s)),n.querySelector("[data-text]").textContent=pn[Re[i]].text,Rr(),Cr(Re[i]),bt.bark=1,Gs(zt[0].m,4),Fc(Re[i],N.x,N.y+1.6,N.z,16)}}),n.querySelector("[data-b]").onclick=()=>i?Wa(0):ti(),n.querySelector("[data-go]").onclick=()=>t&&!i?Wa(1):xu()}function xu(){zt[0].setChar(Re[0]);const i=Ve.mode==="duo",t=Ve.mode==="race"||i,e=le.get("best",{}),n=us(`<h1>${Ql[Ve.mode].icon} ${Ql[Ve.mode].name}</h1>
    ${i?`<p class="sub">${Cv()}</p>`:""}${t?`<div class="row">${iu.map(r=>`<button class="pick ${r.id===Ve.course?"sel":""}" data-c="${r.id}"><em>${r.icon}</em><b>${r.name}</b><small>${r.blurb}<br>${r.laps>1?r.laps+" laps":"1 big lap"}${!i&&e[r.id]?` · Best ${Yl(e[r.id])}`:""}</small></button>`).join("")}</div><div class="row">${Object.entries(tc).map(([r,a])=>`<button class="chip ${r===Ve.diff?"sel":""}" data-d="${r}">${a[0]}</button>`).join("")}</div>`:`<p class="sub">${Ve.mode==="pasty"?`Follow the paw prints to each customer. Every delivery buys more time. Best: $${le.get("pasty",0)}`:"No clock, no rivals. Bark at squirrels, hit the ramps and fill your passport."}</p>`}
    <div class="row">${Object.entries(Ja).map(([r,a])=>`<button class="chip ${r===Vs?"sel":""}" data-t="${r}">${a.icon} ${a.name}</button>`).join("")}</div>
    <div class="row"><button class="go alt" data-b>← Back</button><button class="go" data-go>GO!</button></div>`,{back:ti}),s=(r,a)=>{n.querySelectorAll(r).forEach(o=>o.classList.toggle("sel",o===a))};n.querySelectorAll("[data-c]").forEach(r=>{r.onclick=()=>{Ve.course=r.dataset.c,le.set("start",Ve.course),s("[data-c]",r)}}),n.querySelectorAll("[data-d]").forEach(r=>{r.onclick=()=>{Ve.diff=r.dataset.d,le.set("diff",Ve.diff),s("[data-d]",r)}}),n.querySelectorAll("[data-t]").forEach(r=>{r.onclick=()=>{Jl(r.dataset.t),s("[data-t]",r)}}),n.querySelector("[data-b]").onclick=()=>Wa(i?1:0),n.querySelector("[data-go]").onclick=()=>cr(()=>Or(Ve.mode)),Lc(n.querySelector("[data-go]"),!0)}function Pv(){const i=le.get("stamps",[]),t=us(`<h1>📖 Grass Valley Passport</h1><p class="sub">${i.length} of ${Rn.length} landmarks · ${le.get("bones",[]).length} of 50 golden bones · ${le.get("boops",0)} squirrels booped</p><div class="stamps">${Rn.map(e=>`<div class="stamp ${i.includes(e.id)?"":"no"}"><em>${i.includes(e.id)?e.icon:"❔"}</em>${e.name}</div>`).join("")}</div><button class="go" data-b>Back</button>`,{back:ti});t.querySelector("[data-b]").onclick=ti}function $o(){if(!St||fs)return;Zn=!0;const i=us(`<h1>Paws.</h1><div class="row"><button class="go" data-r>Resume</button><button class="go alt" data-s>Restart</button><button class="go alt" data-gfx>${Uc()}</button><button class="go alt" data-m>${Ui()?"🔇 Sound off":"🔊 Sound on"}</button><button class="go alt" data-q>Quit</button></div><p class="keys"><kbd>Space</kbd> drift · <kbd>Shift</kbd> zoomies · <kbd>B</kbd> bark / use item · <kbd>R</kbd> back to the road<br>Gamepad: <kbd>A</kbd>/<kbd>RT</kbd> go · <kbd>B</kbd>/<kbd>LT</kbd> brake · <kbd>RB</kbd> drift · <kbd>X</kbd> zoomies · <kbd>Y</kbd> bark</p>`);i.querySelector("[data-gfx]").onclick=gu,i.querySelector("[data-r]").onclick=vu,i.querySelector("[data-s]").onclick=()=>Or(Ve.mode),i.querySelector("[data-q]").onclick=ti,i.querySelector("[data-m]").onclick=t=>{eo(!Ui()),t.currentTarget.textContent=Ui()?"🔇 Sound off":"🔊 Sound on"}}function vu(){Zn=!1,mu(),Pr=performance.now()}let Xa=0;const mi=(i,t)=>{const e=Gt(i);e.textContent!==t&&(e.textContent=t)};function Ke(i,t=2){Gt("toast").textContent=i,Gt("toast").classList.add("on"),bt.toastT=t}function ns(i){const t=Gt("big");t.textContent=i,t.classList.remove("bang"),t.offsetWidth,t.classList.add("bang")}function _u(i){Gt("card").hidden=!1,Gt("card").innerHTML=`<em>${i.icon}</em><div><h3>${i.name}</h3><p>${i.fact}</p><q>${i.bean}</q></div>`,Gt("card").style.animation="none",Gt("card").offsetWidth,Gt("card").style.animation="",Xa=9}function Mu(){St=null,Rc(!1),Zn=!1,Ze.clear(),Object.values(Ci).forEach(i=>{var t;i.root.visible=!1,(t=i.ribbon)==null||t.update(0,0,0,!1)}),wt.ramps=[],Gt("tr").hidden=!0,Gt("card").hidden=!0,Pc(1),Ls.forEach(i=>{i.el.hud.hidden=!0}),Fr.length=0,zr.length=0,N.reset(...di),N.meter=50,bt.t0=me}const Fr=[],zr=[],yu={ball:"🎾",mud:"💩",steak:"🥩",howl:"📣"};class Nn{constructor(t){this.id=t,this.time=0,this.treats=[],this.boxes=[],this.pads=[],this.muds=[],this.balls=[],this.combo=0,this.item=null,this.go=!0}straights(t,e=9){const n=[];for(let s=6;s<t.length-6;s+=3){const r=t[s-4],a=t[s],o=t[(s+e)%t.length],l=Math.atan2(a.x-r.x,a.z-r.z),c=Math.atan2(o.x-a.x,o.z-a.z);Math.abs(ls(c-l))<.09&&n.push(s)}return n}addTreats(t){const e=to(!1,.5,7),n=e.children[0];this.tm=new Di(n.geometry,n.material,t.length),this.tm.frustumCulled=!1,Ze.add(this.tm),this.treats=t.map(s=>({...s,t:0}))}addRamp(t,e,n,s=4,r=7,a=1.9){const o=wt.surface(t,e).h-.1,l={x:t,z:e,a:n,w:s,len:r,h:a,y:o};wt.ramps.push(l);const c=new Ae,h=s/2,f=[[-h,0,0],[h,0,0],[h,a,r],[-h,a,r],[-h,-1,r],[h,-1,r],[-h,-1,0],[h,-1,0]],u=[[0,2,1],[0,3,2],[3,4,5],[3,5,2],[0,6,4],[0,4,3],[1,5,7],[1,2,5]];c.setAttribute("position",new fe(u.flat().flatMap(m=>f[m]),3)),c.setAttribute("uv",new fe(u.flat().flatMap(m=>[f[m][0]/s+.5,f[m][2]/r]),2)),c.computeVertexNormals();const d=new ce(c,Nn.rampMat||(Nn.rampMat=new ln({side:en,map:gi(Qn(128,256,m=>{m.fillStyle="#d99a4e",m.fillRect(0,0,128,256),m.fillStyle="rgba(0,0,0,.18)";for(let _=0;_<256;_+=22)m.fillRect(0,_,128,3);m.fillStyle="#ff5fa2";for(const _ of[20,100,180])m.beginPath(),m.moveTo(64,_),m.lineTo(112,_+46),m.lineTo(112,_+70),m.lineTo(64,_+26),m.lineTo(16,_+70),m.lineTo(16,_+46),m.fill()}),!1)})));return d.position.set(t,o,e),d.rotation.y=n,d.castShadow=d.receiveShadow=!0,Ze.add(d),l}addPad(t,e,n){const s=wt.surface(t,e).h,r=new ce(new Jn(3.4,5).rotateX(-Math.PI/2),Nn.padMat||(Nn.padMat=new sn({transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-6,map:gi(Qn(128,192,l=>{l.fillStyle="#ff2f86",l.fillRect(0,0,128,192),l.fillStyle="#ffe14d";for(const c of[10,70,130])l.beginPath(),l.moveTo(14,c),l.lineTo(64,c+32),l.lineTo(114,c),l.lineTo(114,c+20),l.lineTo(64,c+54),l.lineTo(14,c+20),l.fill()}),!0)}))),a=wt.surface(t+Math.sin(n)*2,e+Math.cos(n)*2).h,o=wt.surface(t-Math.sin(n)*2,e-Math.cos(n)*2).h;r.position.set(t,s+.1,e),r.rotation.set(-Math.atan2(a-o,4),n,0,"YXZ"),Ze.add(r),this.pads.push({x:t,z:e,y:s,t:0})}common(t){const e=new ze;if(this.tm){let n=0;const s=Math.min(420,pe.fog.far);this.treats.forEach((r,a)=>{if(r.t>0&&(r.t-=t),!(r.t>0||!zt.some(o=>Math.abs(r.x-o.x)+Math.abs(r.z-o.z)<s))){{const o=zt.find(l=>Math.hypot(r.x-l.x,r.z-l.z)<1.9&&Math.abs(r.y-l.y)<2.2);o&&(Le(o),r.t=12,this.combo++,this.comboT=1.6,N.meter=Math.min(100,N.meter+5),oe.treat(this.combo),Pi(r.x,r.y+.8,r.z,6))}e.position.set(r.x,r.y+.75+Math.sin(me*3+a)*.1,r.z),e.rotation.set(.35,me*2.4+a*.3,.5),e.updateMatrix(),this.tm.setMatrixAt(n++,e.matrix)}}),this.tm.count=n,this.tm.instanceMatrix.needsUpdate=!0}We(n=>{if((this.comboT=(this.comboT||0)-t)<0&&(this.combo=0),bt.padT=(bt.padT||0)-t,bt.padT<=0)for(const s of this.pads)Math.hypot(s.x-N.x,s.z-N.z)<2.6&&Math.abs(s.y-N.y)<1.5&&(bt.padT=1,N.boost=Math.max(N.boost,1.3),oe.turbo(),bt.shake=.25)}),Nn.padMat&&(Nn.padMat.map.offset.y=me*1.6%1)}}class fi extends Nn{constructor(t){super("race"),this.c=iu.find(y=>y.id===t);let e=wt.loop(this.c.pts);const n=e.length;let s=0,r=1e9;for(let y=-14;y<40;y++){let b=0;for(let M=-9;M<6;M++){const I=B=>e[((y+M+B)%n+n)%n],L=Math.atan2(I(1).x-I(0).x,I(1).z-I(0).z),z=Math.atan2(I(2).x-I(1).x,I(2).z-I(1).z);b+=Math.abs(ls(z-L))}b<r&&(r=b,s=(y+n)%n)}if(this.c.start){const y=e.map(b=>Math.hypot(b.x-this.c.start[0],b.z-this.c.start[1]));s=y.indexOf(Math.min(...y))}e=[...e.slice(s),...e.slice(0,s)],this.P=e,this.n=n,this.V=ev(e);const a=tc[Ve.diff][1],o=[[-8.4,1.7],[-6.9,-1.7],[-5.4,1.7],[-3.9,-1.7],[-2.4,1.7]],l=zt.length>1,c=Object.keys(Kn).filter(y=>!zt.some(b=>b.id===y)).map(y=>[Math.random(),y]).sort((y,b)=>y[0]-b[0]),h=c.slice(0,l?4:5).map(y=>y[1]);l&&o.shift(),this.rivals=h.map((y,b)=>{const M=new nv(wt,e,this.V,y,o[b][1],a*(Kn[y].speed||1)*(1+(b-2)*.008));M.lap=-1,M.s=n+o[b][0],M.step(0,0,!1);const I=M.at(M.s,M.lane);M.a=I.h,M.y=wt.surface(I.x,I.z,I.y+1.6).h;const L=Ci[y]||(Ci[y]=hi(y));return L.root.parent||pe.add(L.root),L.root.visible=!0,M.m=L,M}),We(y=>{const b=this.rivals[0].at(n-10,y.i?1.7:-1.7);N.reset(b.x,b.z,b.h,b.y+1.6),this.idx=n-10,this.lap=-1,this.frac=0,this.lost=0,this.over=!1,this.item=null,this.combo=0,this.time=0,this.place=6,y.prog=this.prog}),this.go=!1,this.count=4.6,this.clock=0;const f=(y,b)=>{const M=this.rivals[0].at(y,b);return{x:M.x,z:M.z,y:wt.surface(M.x,M.z,M.y+1.6).h,a:M.h}},u=kn(t.length*77+n),d=[];for(let y=12;y<n-8;y+=21){const b=(u()-.5)*5,M=(u()-.5)*5;for(let I=0;I<5;I++)d.push(f(y+I*1.2,je(b,M,I/4)))}this.addTreats(d);for(let y=30;y<n-14;y+=Math.max(48,Math.round(n/9)))for(const b of[-2.6,0,2.6]){const M=f(y,b),I=Zi();I.position.set(M.x,M.y+1,M.z),Ze.add(I),this.boxes.push({...M,m:I,t:0})}const m=this.straights(e).filter(y=>y>16&&y<n-24);let _=-99,g=0;for(const y of m){if(y-_<34)continue;_=y;const b=f(y,(g%4<2?1:-1)*2);g++%2?this.addPad(b.x,b.z,b.a):Math.abs(e[y].y-e[(y+6)%n].y)<1.6&&this.addRamp(b.x,b.z,b.a,3.6,6,1.5)}this.gate(),this.finish=[];const p=[];for(let y=-11;y<9;y+=.55)for(const b of[-1,1]){const M=this.rivals[0].at(y,b*(7.4+u()*2.6));u()<.8&&!wt.inBuilding(M.x,M.z,.8)&&p.push({x:M.x,z:M.z,y:wt.surface(M.x,M.z,M.y+1.6).h,a:M.h-b*Math.PI/2})}this.fans=cv(Oe.shadow?p:p.filter((y,b)=>b%2)),Ze.add(this.fans)}celebrate(t){var u,d;const e=this.rivals[0].at(5,0),{G:n,spots:s}=fv(Ye.plain),r=e.h+Math.PI,a=wt.surface(e.x,e.z,e.y+1.6).h,o=Math.cos(r),l=Math.sin(r),c=m=>{var _;return((_=zt.find(g=>g.id===m))==null?void 0:_.m)||Ci[m]};n.position.set(e.x,a,e.z),n.rotation.y=r,Ze.add(n);for(const m of this.rivals)m.m.root.visible=!1,(u=m.m.ribbon)==null||u.update(0,0,0,!1);for(const m of zt)m.m.root.visible=!1,m.shield.visible=!1,m.trail.hide(),(d=m.m.ribbon)==null||d.update(0,0,0,!1);this.banner.visible=!1,this.tm&&(this.tm.visible=!1);for(const m of[...this.boxes,...this.muds,...this.balls])m.m.visible=!1;const h=(m,_,g,p,y)=>{const b=e.x+_*o+p*l,M=e.z-_*l+p*o;return{m:c(m),id:m,place:y,x:b,y:g===null?wt.surface(b,M,a+1).h:a+g,z:M,a:r-_*.06}},f=t.slice(0,3).map((m,_)=>h(m.id,s[_].x,s[_].y,0,_));t.slice(3).filter(m=>m.me).forEach((m,_)=>f.push(h(m.id,_?6:-6,null,1.5,3)));for(const m of f){m.m.root.visible=!0,m.m.far=!1;for(const _ of m.m.extras)_.visible=!0}this.podium={cast:f,x:e.x,y:a,z:e.z,a:r,next:0},zt.forEach(m=>{m.el.root.hidden=!0}),Gt("tr").hidden=!0}gate(){const t=this.rivals[0].at(0,0),e=new Me,n=new qt;for(const a of[-1,1])n.cyl(a*6.6,-1,0,.28,.28,8,"#e23b3b",10),n.ball(a*6.6,7.2,0,.55,"#ffc93c");for(let a=0;a<22;a++)for(let o=0;o<2;o++)n.box(-6.3+a*.6,.01,o*.6-.3,.6,.02,.6,(a+o)%2?"#111":"#fff");e.add(n.mesh(Ye.plain,Ye.glow));const s=Lr("🐾 "+this.c.name.toUpperCase()+" 🐾",13,1.7,{bg:"#e23b3b",fg:"#fff4dc",font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900});s.position.set(0,6,.05);const r=s.clone();r.rotation.y=Math.PI,r.position.z=-.05,e.add(s,r),e.position.set(t.x,wt.surface(t.x,t.z,t.y+1.6).h,t.z),e.rotation.y=t.h,Ze.add(this.banner=e)}get field(){return[...this.rivals,...zt.filter(t=>t!==_e)]}get done(){return zt.every(t=>t.r.over)}get prog(){return this.lap*this.n+this.idx+this.frac}update(t){if(this.go)this.clock+=t;else{const r=Math.ceil(this.count);this.count-=t;const a=Math.ceil(this.count),o=this.count<=0;if(o)this.go=!0,oe.count(!0),Cr(zt[0].id,!0);else if(a!==r&&a<4){oe.count(!1);for(const l of[...zt.map(c=>c.m),...this.rivals.map(c=>c.m)])Gs(l,1.5+Math.random())}We(()=>{o?(ns("ZOOM!"),bt.bark=1,Va.gas&&this.rev>.1&&this.rev<1.1&&(N.boost=1,Ke("Perfect start!"))):a!==r&&a<4&&ns(a),this.rev=Va.gas?(this.rev||0)+t:0})}if(this.common(t),We(r=>{this.go&&!this.over&&(this.time+=t),this.track(t),r.prog=this.prog}),zt.length>1){const r=Math.max(...zt.map(a=>a.prog));We(a=>{N.help=1+On(((r-a.prog)*4-20)/700,0,.14)}),this.nudge(),this.clock>this.deadline&&!this.done&&We(()=>{this.over||this.end(!0)})}const e=zt.filter(r=>!r.r.over),n=e.length?e:zt,s=n.reduce((r,a)=>r+a.prog,0)/n.length;for(const r of this.rivals){if(r.step(t,s,this.go),r.lap>=this.c.laps&&!r.done&&(r.done=this.clock,this.done||this.finish.push({n:r.m.name,t:r.done,id:r.id})),We(()=>{const a=N.x-r.x,o=N.z-r.z,l=Math.hypot(a,o);if(l<2&&Math.abs(N.y-r.y)<1.6){const c=a/(l||1),h=o/(l||1);N.x=r.x+c*2,N.z=r.z+h*2,N.shield>0||N.zooming?r.hit(1)&&(oe.spin(),Pi(r.x,r.y+1,r.z,14)):(N.vx+=c*4,N.vz+=h*4,r.want=r.lane-Math.sign(c*Math.cos(r.a)-h*Math.sin(r.a)||1)*2,r.v*=.94,bt.bumpT>me||(oe.bump(.4),bt.bumpT=me+.3))}}),r.item>0&&(r.item-=t)<=0&&this.go){const a=[...n].sort((l,c)=>Math.abs(l.prog-r.prog)-Math.abs(c.prog-r.prog))[0],o=a.prog-r.prog;o>0&&o<30&&Math.random()<.55*tc[Ve.diff][1]?this.throwBall(r,a):o<0&&o>-14&&Math.random()<.5?this.drop(r):r.boost=1.4}r.boost>0&&Math.random()<.5&&nn.add(r.x-Math.sin(r.a)*1.2,r.y+.7,r.z-Math.cos(r.a)*1.2,0,.5,0,.5,.3,1,.6,.2)}for(const r of this.boxes){if(r.t-=t,r.m.visible=r.t<=0&&zt.some(o=>Math.abs(r.x-o.x)+Math.abs(r.z-o.z)<170),r.t>0)continue;r.m.rotation.y=me*1.6,r.m.position.y=r.y+1.05+Math.sin(me*2.4+r.x)*.12;const a=zt.find(o=>Math.hypot(r.x-o.x,r.z-o.z)<1.9&&Math.abs(r.y-o.y)<2);if(a)Le(a),r.t=6,this.item||this.roll(),oe.item(),Pi(r.x,r.y+1,r.z,14);else for(const o of this.rivals)!(o.item>0)&&Math.hypot(r.x-o.x,r.z-o.z)<1.7&&(r.t=6,o.item=1.5+Math.random()*4)}for(const r of this.muds){if((r.t-=t)<0){r.m.visible=!1,r.dead=!0;continue}if(r.arm>0){r.arm-=t;continue}const a=(o,l)=>{Math.hypot(o.x-r.x,o.z-r.z)<1.8&&Math.abs(o.y-r.y)<1&&(r.t=0,l()&&oe.spin())};We(()=>a(N,()=>{const o=N.hit();return o&&Ke("Ewww!"),o})),this.rivals.forEach(o=>a(o,()=>o.hit()))}this.muds=this.muds.filter(r=>!r.dead),this.fly(t),We(()=>this.board())}track(t){const e=this.P,n=this.n;for(let h=0;h<12;h++){const f=e[(this.idx+1)%n],u=e[this.idx];if(Math.hypot(N.x-f.x,N.z-f.z)<Math.hypot(N.x-u.x,N.z-u.z))this.idx++,this.idx>=n&&(this.idx=0,this.lapDone());else break}let s=-1,r=14;for(let h=3;h<40;h++){const f=e[(this.idx+h)%n],u=Math.hypot(N.x-f.x,N.z-f.z);u<r&&(r=u,s=h)}if(s>0){const h=this.idx+s;h>=n&&this.lapDone(),this.idx=h%n}for(let h=0;h<3;h++){const f=(this.idx-1+n)%n;if(Math.hypot(N.x-e[f].x,N.z-e[f].z)<Math.hypot(N.x-e[this.idx].x,N.z-e[this.idx].z))this.idx===0&&this.lap--,this.idx=f;else break}const a=e[this.idx],o=e[(this.idx+1)%n],l=Math.atan2(o.x-a.x,o.z-a.z);this.frac=On(((N.x-a.x)*Math.sin(l)+(N.z-a.z)*Math.cos(l))/4,-.5,.99);const c=Math.hypot(N.x-a.x,N.z-a.z);this.lost=!this.over&&(c>26||Math.abs(ls(N.a-l))>2.2&&N.speed>4)?this.lost+t:0,Gt("wrong").classList.toggle("on",this.lost>1.2),this.lost>7&&c>50&&Nc()}nudge(){const[t,e]=zt.map(f=>f.kart),n=t.x-e.x,s=t.z-e.z,r=Math.hypot(n,s);if(r>=2||Math.abs(t.y-e.y)>1.6)return;const a=r?n/r:1,o=r?s/r:0,l=(2-r)/2,c=t.shield>0||t.zooming,h=e.shield>0||e.zooming;t.x+=a*l,t.z+=o*l,e.x-=a*l,e.z-=o*l,c!==h?(c?e:t).hit(.9)&&(oe.spin(),Pi(e.x,e.y+1,e.z,14)):(t.vx+=a*3,t.vz+=o*3,e.vx-=a*3,e.vz-=o*3,this.bumpT>me||(oe.bump(.4),this.bumpT=me+.3))}fly(t){const e=this.n;for(const n of this.balls){n.life-=t,n.s+=62*t/4;const s=n.to;if((s?s.prog-n.s:99)<5&&s){const a=s.x-n.x,o=s.z-n.z,l=Math.hypot(a,o)||1;n.x+=a/l*58*t,n.z+=o/l*58*t,n.y=je(n.y,s.y+.8,.2),l<2.2&&(n.life=0,Pi(s.x,s.y+1,s.z,18),s instanceof gr?(Le(s),N.hit()&&(oe.spin(),Ke("Bonked by a tennis ball!"),bt.shake=.5,n.by&&(Le(n.by),Ke(`Got ${s.name}!`)))):s.hit()&&(oe.boop(),n.by&&(Le(n.by),Ke(`Got ${s.m.name}!`))))}else{const a=this.rivals[0].at((n.s%e+e)%e,0);n.x=je(n.x,a.x,.3),n.z=je(n.z,a.z,.3),n.y=wt.surface(a.x,a.z,a.y+1.6).h+.8+Math.abs(Math.sin(me*14))*.5}n.m.position.set(n.x,n.y,n.z),n.m.rotation.x=me*20,n.life<=0&&Ze.remove(n.m)}this.balls=this.balls.filter(n=>n.life>0),Le(zt[0])}board(){const t=this.n,e=this.over?this.place:1+this.rivals.filter(r=>r.done||r.prog>this.prog).length+zt.filter(r=>r!==_e&&(r.r.over||r.prog>this.prog)).length;e<this.place&&this.go&&this.time>3&&!this.over&&oe.item(),this.place=e;const n=["st","nd","rd","th","th","th"][e-1];if(this.shown!==e){this.shown=e;const r=e<this.shownBefore;this.shownBefore=e,Gt("place").innerHTML=`${e}<sup>${n}</sup>`,this.go&&r&&(Gt("place").classList.remove("up"),Gt("place").offsetWidth,Gt("place").classList.add("up"),Fc(_e.id,N.x,N.y+2,N.z,5,3))}mi("lap",this.c.laps>1?`Lap ${On(this.lap+1,1,this.c.laps)}/${this.c.laps}`:`${Math.max(0,(1-On(this.prog/t,0,1))*t*4/1609).toFixed(1)} mi to go`);const s=this.deadline-this.clock;mi("timer",s>0&&!this.over?`⏱ ${Math.ceil(s)}`:Yl(this.time))}lapDone(){this.lap++,this.lap>0&&this.lap<this.c.laps&&(ns(this.lap===this.c.laps-1?"FINAL LAP!":`LAP ${this.lap+1}`),this.lap===this.c.laps-1&&Rc(!0),oe.gold()),this.lap>=this.c.laps&&!this.over&&this.end()}roll(){const t=this.place,e=t<=1?["mud","mud","steak","ball"]:t>=5?["steak","howl","steak","ball"]:["ball","ball","mud","howl","steak"];this.item=e[Math.random()*e.length|0],Gt("item").textContent=yu[this.item],Gt("item").classList.remove("on"),Gt("item").offsetWidth,Gt("item").classList.add("on")}use(){const t=this.item;if(!t||!this.go)return!1;if(this.item=null,Gt("item").textContent="",t==="steak"&&(N.shield=6,N.boost=2,oe.turbo(),Ke("STEAK POWER!")),t==="mud"&&this.drop({x:N.x,z:N.z,a:N.a,y:N.y}),t==="ball"){const e=this.field.filter(n=>{var s;return!(n.done||(s=n.r)!=null&&s.over)&&n.prog>this.prog}).sort((n,s)=>n.prog-s.prog)[0];this.throwBall({x:N.x,y:N.y,z:N.z,prog:this.prog},e,_e)}if(t==="howl"){let e=0;for(const s of this.rivals)Math.hypot(s.x-N.x,s.z-N.z)<75&&s.hit(1.6)&&e++;const n=_e;for(const s of zt)s!==n&&!s.r.over&&Math.hypot(s.x-n.x,s.z-n.z)<75&&s.kart.hit(1.2)&&(e++,Le(s),Ke(`Spooked by ${n.name}!`));Le(n),Tu(75),Cr(_e.id,!0),Ke(`MEGA ${pn[_e.id].act}!${e?` ${e} spooked`:""}`),bt.shake=.6}return!0}throwBall(t,e,n){const s=new ce(fi.bg||(fi.bg=new Ce(.34,14,10)),fi.bm||(fi.bm=new ln({color:13955130,emissive:5596672})));if(Ze.add(s),this.balls.push({m:s,x:t.x,y:t.y+.8,z:t.z,s:t.prog+1,to:e,by:n,life:5}),e instanceof gr){const r=_e;Le(e),Ke("Incoming ball!",1.2),Le(r)}oe.hop()}drop(t){const e=t.x-Math.sin(t.a)*2.6,n=t.z-Math.cos(t.a)*2.6,s=new qt;for(const[o,l]of[[.12,.75],[.4,.52],[.66,.3]])s.ball(0,o,0,l,"#6b4226",!1,.42);const r=s.mesh(Ye.plain),a=wt.surface(e,n,t.y+1).h;r.position.set(e,a,n),Ze.add(r),this.muds.push({x:e,y:a,z:n,m:r,t:40,arm:.5}),oe.boop()}end(t=!1){this.over=!0;const e=zt.length<2,n=le.get("best",{}),s=e&&(!n[this.c.id]||this.time<n[this.c.id]);this.place=1+this.rivals.filter(o=>o.done||t&&o.prog>this.prog).length+zt.filter(o=>o!==_e&&o.r.over).length,s&&(n[this.c.id]=this.time,le.set("best",n)),t||this.finish.push({n:_e.name,t:this.clock,id:_e.id,me:1}),ns(t?"TIME!":this.place===1?pn[_e.id].cheer:"FINISH!"),this.place<=3?oe.win():oe.gold(),Gt("wrong").classList.remove("on"),Gt("card").hidden=!0;for(let o=0;o<90;o++)wu();const r=this,a=this.place;if(!this.done){this.deadline=this.clock+60,Ke(`Waiting for ${zt.find(l=>!l.r.over).name}…`,60);const o=_e;Le(zt.find(l=>!l.r.over)),Ke("60 seconds to finish!",3),Le(o);return}setTimeout(()=>St===r&&cr(()=>{if(St!==r)return;const o=Math.max(...zt.map(m=>m.prog)),l=Math.max(r.clock,...r.finish.map(m=>m.t)),c=[...r.rivals.map(m=>({n:m.m.name,id:m.id,prog:m.prog})),...zt.map(m=>({n:m.name,id:m.id,prog:m.prog,me:1}))].filter(m=>!r.finish.some(_=>_.id===m.id)).sort((m,_)=>_.prog-m.prog).map((m,_)=>({...m,t:l+2+_*2.4+Math.max(0,o-m.prog)*4/26})),h=[...r.finish,...c].sort((m,_)=>m.t-_.t),f=e?null:h.find(m=>m.me),u=e?`${["🥇","🥈","🥉","🦴","🦴","🦴"][a-1]} ${a===1?pn[zt[0].id].best:a<=3?"On the podium!":pn[zt[0].id].still}`:`${pn[f.id].icon} ${f.n} ${f===h[0]?"wins the race":"beats "+h.find(m=>m.me&&m!==f).n}!`;r.celebrate(h);const d=us(`<h1>${u}</h1><div class="gap"></div><div class="table">${h.map((m,_)=>`<div class="${m.me?"me":""}"><span>${_+1}. ${m.n}</span><span>${Yl(m.t)}</span></div>`).join("")}</div>${s?'<p class="sub">⭐ New best time!</p>':""}<div class="row"><button class="go" data-a>Race again</button><button class="go alt" data-n>Pick a course</button><button class="go alt" data-q>Title</button></div>`,{dim:!1});d.classList.add("results"),d.querySelector("[data-a]").onclick=()=>cr(()=>Or(Ve.mode)),d.querySelector("[data-n]").onclick=()=>cr(()=>{ti(),xu()}),d.querySelector("[data-q]").onclick=()=>cr(ti)}),2600)}respawn(){const t=this.idx,e=this.P[t],n=this.P[(t+1)%this.n];N.reset(e.x,e.z,Math.atan2(n.x-e.x,n.z-e.z),e.y+1.6)}mapDots(t){this.field.forEach(e=>t(e.x,e.z,Kn[e.id].dot||Kn[e.id].kart[0],e instanceof gr?8:5))}mapPath(){return this.P}}for(const i of["idx","lap","frac","lost","item","over","place","shown","rev","shownBefore","combo","comboT","time"])Object.defineProperty(fi.prototype,i,{get(){return _e.r[i]},set(t){_e.r[i]=t}});class bu extends Nn{constructor(t){super(t);const e=kn(99);let n=0;for(let o=0;o<4e3&&n<46;o++){const l=wt.ways[e()*wt.ways.length|0];if(l.h||!/residential|tertiary|unclassified/.test(l.c))continue;const c=e()*(l.n.length-1)|0,h=wt.nodes[l.n[c]],f=wt.nodes[l.n[c+1]];if(Math.hypot(f[0]-h[0],f[1]-h[1])<46)continue;const d=je(h[0],f[0],.4),m=je(h[1],f[1],.4),_=Math.atan2(f[0]-h[0],f[1]-h[1]),g=wt.terrain(f[0],f[1])>wt.terrain(h[0],h[1]);if(wt.ramps.some(M=>Math.hypot(M.x-d,M.z-m)<170))continue;const p=g?_+Math.PI:_,y=Math.cos(p)*-1.8,b=-Math.sin(p)*-1.8;Math.hypot(d-di[0],m-di[1])<90||wt.inBuilding(d+y,m+b,3)||(this.addRamp(d+y,m+b,p,4,7,2),n++)}const s=[];for(let o=0;o<3e3&&s.length<420;o++){const l=wt.ways[e()*wt.ways.length|0];if(l.h||l.c==="track")continue;const c=e()*(l.n.length-1)|0,h=wt.nodes[l.n[c]],f=wt.nodes[l.n[c+1]],u=Math.hypot(f[0]-h[0],f[1]-h[1]);if(!(u<24))for(let d=0;d<4;d++){const m=je(h[0],f[0],.2+d*4/u),_=je(h[1],f[1],.2+d*4/u);s.push({x:m,z:_,y:wt.surface(m,_).h})}}this.addTreats(s),this.beacon=new Me;const r=new ce(new ge(6,6,26,32,1,!0).translate(0,13,0),new In({transparent:!0,side:en,depthWrite:!1,uniforms:{t:xi.time},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform float t; void main(){ float b=.5+.5*sin(u.y*26.-t*6.); gl_FragColor=vec4(mix(vec3(1.,.37,.63),vec3(1.,.82,.3),u.y),(1.-u.y)*(1.-u.y)*(.35+.35*b)); }"}));this.beacon.add(r);const a=to(!0,2.6);a.position.y=9,this.beacon.add(a),this.bn=a,this.beacon.visible=!1,Ze.add(this.beacon)}aim(t){this.target=t,this.route=null,this.beacon.visible=!0,this.beacon.position.set(t.sx,t.sy,t.sz),this.reroute()}startNode(){const t=N.road&&wt.ways[N.way];return t&&wt.main[t.n[0]]?t.n.reduce((e,n)=>{const s=r=>Math.hypot(wt.nodes[r][0]-N.x,wt.nodes[r][1]-N.z);return s(n)<s(e)?n:e}):wt.nearestNode(N.x,N.z,N.y)}reroute(){const t=this.target,e=this.startNode(),n=wt.nearestNode(t.sx,t.sz),s=wt.route(e,n);this.rt=0,this.ri=0,this.route=s&&s.length>1?wt.path(s,{smooth:2}):null}guide(t){if(!this.target){mr.hide();return}this.bn.rotation.y=me*2,this.rt=(this.rt||0)+t;const e=this.route;if(!e){mr.hide(),this.rt>2&&this.reroute();return}let n=1e9,s=this.ri;for(let r=Math.max(0,this.ri-6);r<Math.min(e.length,this.ri+40);r++){const a=Math.hypot(e[r].x-N.x,e[r].z-N.z);a<n&&(n=a,s=r)}this.ri=s,n>24&&this.rt>1.2&&this.reroute(),this.route&&mr.show(this.route,this.ri,!1,me,wt)}dist(){return this.target?Math.hypot(this.target.sx-N.x,this.target.sz-N.z):0}respawn(){var r;const t=wt.nearestNode(N.x,N.z),e=wt.nodes[t];this.target&&(N.x=e[0],N.z=e[1],N.y=wt.surface(e[0],e[1]).h,N.road=!1,this.reroute());const n=(r=this.route)==null?void 0:r[3],s=wt.nodes[wt.adj[t][0].to];N.reset(e[0],e[1],n?Math.atan2(n.x-e[0],n.z-e[1]):Math.atan2(s[0]-e[0],s[1]-e[1]))}mapPath(){return this.route}}class Su extends bu{constructor(){super("pasty"),N.reset(...di),this.money=0,this.n=0,this.left=40,this.next(),Ke("Hot pasties! Follow the paw prints.",3)}next(){const t=350+this.n*110,e=Rn.filter(r=>r!==this.target).map(r=>({l:r,d:Math.hypot(r.sx-N.x,r.sz-N.z)})).filter(r=>r.d>120).sort((r,a)=>Math.abs(r.d-t)-Math.abs(a.d-t)),n=e[Math.random()*Math.min(4,e.length)|0];this.aim(n.l);const s=this.route?this.route.length*4:n.d*1.4;this.par=s/17+9,this.left+=this.n?this.par*Math.max(.5,1-this.n*.035):Math.max(0,this.par-12),this.took=0,this.who=["Two pasties","One giant pasty","A dozen pasties","An emergency pasty","Beef-and-turnip"][Math.random()*5|0]}update(t){if(!this.over){if(this.time+=t,this.took+=t,this.left-=t,this.common(t),this.guide(t),this.dist()<8.5&&N.y<this.target.sy+9){const e=Math.max(0,1-this.took/this.par),n=Math.round(8+this.par*.5+e*22);this.money+=n,this.n++,oe.gold(),Pi(N.x,N.y+2,N.z,30),N.meter=Math.min(100,N.meter+35),_u(this.target),Xa=5,ns(`+$${n}`),this.next()}if(this.left<=10&&Math.ceil(this.left)!==Math.ceil(this.left+t)&&oe.count(!1),mi("place","$"+this.money),mi("lap",`${this.n} delivered`),mi("timer","⏱ "+Math.max(0,this.left).toFixed(1)),Gt("timer").classList.toggle("hurry",this.left<10),Gt("goal").innerHTML=`${this.who} → <b>${this.target.icon} ${this.target.name}</b> · ${Math.round(this.dist()*1.094)} yd`,this.left<=0){this.over=!0;const e=le.get("pasty",0),n=this.money>e;n&&le.set("pasty",this.money),ns("TIME!"),oe.bad();const s=this;setTimeout(()=>{if(St!==s)return;const r=us(`<h1>🥟 Shift over!</h1><div class="table"><div><span>Pasties delivered</span><span>${s.n}</span></div><div class="me"><span>Tips</span><span>$${s.money}</span></div><div><span>Best</span><span>$${Math.max(e,s.money)}</span></div></div>${n?'<p class="sub">⭐ New record! ${CAST[who[0]].name} ate only three of them.</p>':""}<div class="row"><button class="go" data-a>Again!</button><button class="go alt" data-q>Title</button></div>`);r.querySelector("[data-a]").onclick=()=>Or("pasty"),r.querySelector("[data-q]").onclick=ti},1800)}}}}class Iv extends bu{constructor(){super("sniff"),this.stamps=new Set(le.get("stamps",[])),this.got=new Set(le.get("bones",[])),this.boops=le.get("boops",0),N.reset(...di),this.gold=[];const t=kn(4949);for(let e=0;e<9e3&&this.gold.length<50;e++){const n=wt.ways[t()*wt.ways.length|0];if(n.h)continue;const s=wt.nodes[n.n[t()*n.n.length|0]];!wt.main[n.n[0]]||this.gold.some(r=>Math.hypot(r.x-s[0],r.z-s[1])<210)||this.gold.push({id:this.gold.length,x:s[0],z:s[1],y:wt.surface(s[0],s[1]).h})}wt.ramps.slice(0,12).forEach((e,n)=>{const s=this.gold[n*4+1];s&&(s.x=e.x+Math.sin(e.a)*15,s.z=e.z+Math.cos(e.a)*15,s.y=e.y+2.4)}),this.gold=this.gold.filter(e=>!this.got.has(e.id));for(const e of this.gold)e.m=to(!0,1.5),e.m.position.set(e.x,e.y+1.4,e.z),Ze.add(e.m);this.pickTarget(),Ke("Sniff out every landmark!",3)}pickTarget(){const t=Rn.filter(e=>!this.stamps.has(e.id)).sort((e,n)=>Math.hypot(e.sx-N.x,e.sz-N.z)-Math.hypot(n.sx-N.x,n.sz-N.z));t[0]?this.aim(t[0]):(this.target=null,this.beacon.visible=!1)}update(t){this.time+=t,this.common(t),this.guide(t);for(const e of Rn)if(Math.hypot(e.sx-N.x,e.sz-N.z)<10){if(this.near!==e&&(this.near=e,_u(e),!this.stamps.has(e.id))){if(this.stamps.add(e.id),le.set("stamps",[...this.stamps]),oe.gold(),Pi(N.x,N.y+2,N.z,30),ns(this.stamps.size===Rn.length?"PASSPORT FULL!":"STAMPED!"),this.stamps.size===Rn.length)for(let n=0;n<90;n++)wu();this.pickTarget()}}else this.near===e&&Math.hypot(e.sx-N.x,e.sz-N.z)>40&&(this.near=null);for(const e of this.gold){const n=Math.hypot(e.x-N.x,e.z-N.z);e.m.visible=n<380,e.m.rotation.y=me*1.8,n<2.6&&Math.abs(e.y-N.y)<3&&(e.dead=!0,Ze.remove(e.m),this.got.add(e.id),le.set("bones",[...this.got]),oe.gold(),Pi(e.x,e.y+1.5,e.z,24),Ke(`Golden bone ${this.got.size}/50`),N.meter=100)}this.gold=this.gold.filter(e=>!e.dead),mi("place",""),mi("lap",`🐾 ${this.stamps.size}/${Rn.length} landmarks`),mi("timer",`🦴 ${this.got.size}/50  🐿️ ${this.boops}`),Gt("goal").innerHTML=this.target?`Nearest: <b>${this.target.icon} ${this.target.name}</b> · ${Math.round(this.dist()*1.094)} yd`:"You’ve sniffed <b>everything</b>!"}mapDots(t){for(const e of Rn)t(e.sx,e.sz,this.stamps.has(e.id)?"#7bc950":"#ff5fa2",6);for(const e of this.gold)t(e.x,e.z,"#ffc21a",3)}}Su.prototype.mapDots=function(i){i(this.target.sx,this.target.sz,"#ff5fa2",8)};function Or(i){Mu(),Pc(i==="duo"?2:1),zt.forEach(t=>t.setChar(Re[t.i])),Le(zt[0]),Rr(),mu(),Gt("tr").hidden=!1,We(()=>{Gt("hud").hidden=!1;for(const t of["place","lap","timer","goal","item","big","toast"])Gt(t).textContent="";Gt("timer").classList.remove("hurry"),Gt("wrong").classList.remove("on"),N.meter=50}),St=i==="race"||i==="duo"?new fi(Ve.course):i==="pasty"?new Su:new Iv,We(()=>{bt.camA=N.a,bt.camY=N.y,bt.snap=!0,bt.stuck=0,Ns.lift()}),St.rivals||(Dv(),Fv()),Pr=performance.now()}function Nc(i){if(!St||fs)return;const t=_e;zt[i]&&Le(zt[i]),St.over||(St.respawn(),St.lost=0,bt.camA=N.a,bt.snap=!0,Ns.lift()),Le(t)}const Lv=["#c0392b","#2e6fb0","#e8e4da","#4f6b4a","#d6a53a","#2f343b","#8c8f94","#6fa8a0"];function Dv(){for(let i=0;i<20;i++){const t=Qx(Lv[i%8],i%5===1?1:i%5===3?2:0);Ze.add(t),Fr.push({m:t,live:!1,hop:0,x:0,z:0,y:0})}}function Uv(i){for(let t=0;t<30;t++){const e=wt.ways[Math.random()*wt.ways.length|0];if(!/residential|secondary$|tertiary$|motorway$/.test(e.c))continue;const n=Math.random()*(e.n.length-1)|0,s=wt.nodes[e.n[n]],r=Math.hypot(s[0]-N.x,s[1]-N.z);if(!(r<110||r>430)){Object.assign(i,{live:!0,from:e.n[n],to:e.n[n+1],way:wt.ways.indexOf(e),t:0,v:7+Math.random()*5,stop:0,x:s[0],z:s[1],a:null,y:e.h?e.h[n]:wt.terrain(s[0],s[1])});return}}}function Nv(i){for(const t of Fr){if((!t.live||Math.hypot(t.x-N.x,t.z-N.z)>480)&&(t.live=!1,Uv(t),t.m.visible=t.live,!t.live))continue;const e=wt.nodes[t.from],n=wt.nodes[t.to],s=Math.hypot(n[0]-e[0],n[1]-e[1])||1,r=wt.ways[t.way],a=(n[0]-e[0])/s,o=(n[1]-e[1])/s;t.stop-=i;const l=N.x-t.x,c=N.z-t.z,h=l*a+c*o,f=Math.hypot(l,c),u=h>0&&h<14&&Math.abs(l*o-c*a)<2.4;if(t.stop<=0&&!u&&(t.t+=t.v*(r.c==="motorway"?1.8:1)*i/s),t.t>=1){const b=wt.adj[t.to].filter(I=>I.to!==t.from&&/residential|secondary|tertiary|motorway|trunk|unclass/.test(wt.ways[I.way].c));if(!b.length){t.live=!1;continue}const M=b[Math.random()*b.length|0];t.from=t.to,t.to=M.to,t.way=M.way,t.t=0}const d=-Math.min(2.6,r.w*.24),m=je(e[0],n[0],t.t)+o*d,_=je(e[1],n[1],t.t)-a*d,g=t.a===null?1:Math.min(1,i*5);t.x+=(m-t.x)*g,t.z+=(_-t.z)*g;const p=Math.atan2(a,o);t.a=t.a===null?p:t.a+ls(p-t.a)*Math.min(1,i*4);let y;if(r.h){const b=r.n.indexOf(t.from),M=r.n.indexOf(t.to);y=je(r.h[b],r.h[M],On(t.t,0,1))+.16}else y=wt.terrain(t.x,t.z)+.14;if(t.y+=(y-t.y)*Math.min(1,i*10),t.hop=Math.max(0,t.hop-i*1.6),t.m.position.set(t.x,t.y+Math.sin(t.hop*Math.PI)*2.2,t.z),t.m.rotation.set(Math.sin(t.hop*9)*.15,t.a,0),f<4.4&&Math.abs(t.y-N.y)<1.7&&t.hop<=0)for(const b of[-1.25,0,1.25]){const M=t.x+Math.sin(t.a)*b,I=t.z+Math.cos(t.a)*b,L=N.x-M,z=N.z-I,B=Math.hypot(L,z)||1,S=2;if(B<S){const w=L/B,x=z/B;N.x=M+w*S,N.z=I+x*S;const v=N.vx*w+N.vz*x;v<0&&(N.vx-=w*v*1.5,N.vz-=x*v*1.5,v<-4&&(oe.bump(Math.min(1,-v/25)),oe.honk(),bt.shake=.35,t.stop=2))}}}}function Fv(){for(let i=0;i<16;i++){const t=Jx();Ze.add(t),zr.push({m:t,live:!1,x:0,z:0,a:0,hop:0,fear:0})}}function zv(i){for(const t of zr){const e=Math.hypot(t.x-N.x,t.z-N.z);if(!t.live||e>150){const s=N.a+(Math.random()-.5)*2.6,r=45+Math.random()*80;t.x=N.x+Math.sin(s)*r,t.z=N.z+Math.cos(s)*r,t.live=!wt.inBuilding(t.x,t.z,1),t.m.visible=t.live,t.fear=0;continue}e<13&&t.fear<=0&&(t.fear=1.6,t.a=Math.atan2(t.x-N.x,t.z-N.z)+(Math.random()-.5)*1.8),t.fear-=i;const n=t.fear>0?13:0;if(n){t.x+=Math.sin(t.a)*n*i,t.z+=Math.cos(t.a)*n*i;const s={x:t.x,z:t.z};wt.collide(s,.3,wt.terrain(t.x,t.z))&&(t.a+=2,t.x=s.x,t.z=s.z)}else Math.random()<i*.4&&(t.a+=(Math.random()-.5)*2);t.m.position.set(t.x,wt.surface(t.x,t.z,N.y+2).h+(n?Math.abs(Math.sin(me*16+t.x))*.35:0),t.z),t.m.rotation.y=t.a,t.m.scale.setScalar(1.35),e<2&&Math.abs(t.m.position.y-N.y)<2&&(t.live=!1,t.m.visible=!1,oe.boop(),Bv(t.x,t.m.position.y+1,t.z),N.meter=Math.min(100,N.meter+15),St.boops!==void 0&&(St.boops++,le.set("boops",St.boops)),St.money!==void 0&&(St.money+=2),Ke("Boop! Tag, you’re it!",1))}}const Yo={},Eu=i=>{if(!Yo[i]){const t=new kt(i);Yo[i]=[t.r,t.g,t.b]}return Yo[i]};function Fc(i,t,e,n,s,r=4){var o;const a=((o=pn[i])==null?void 0:o.fx)||[["star","#ffd23f"]];for(let l=0;l<s;l++){const[c,h]=a[l%a.length],f=Math.random()*6.28;nn.add(t,e,n,Math.cos(f)*r*Math.random(),2+Math.random()*r,Math.sin(f)*r*Math.random(),.55,.9+Math.random()*.4,...Eu(h),1,.2,5,zi[c],(Math.random()-.5)*5)}}function Ov(i,t,e){const n=new kt().setHSL(Math.random(),1,.65),s=Math.random()<.3?zi.heart:zi.star;for(let r=0;r<34;r++){const a=Math.random()*2-1,o=Math.random()*6.28,l=Math.sqrt(1-a*a),c=5+Math.random();nn.add(i,t,e,Math.cos(o)*l*c,a*c,Math.sin(o)*l*c,.5,1.1+Math.random()*.4,n.r,n.g,n.b,1,-.4,3,s,2)}}function Pi(i,t,e,n){for(let s=0;s<n;s++){const r=Math.random()*6.28,a=2+Math.random()*4;nn.add(i,t,e,Math.cos(r)*a,2+Math.random()*4,Math.sin(r)*a,.35,.5+Math.random()*.3,1,.8+Math.random()*.2,.3,1,-.4,9,zi.star,6)}}function Bv(i,t,e){for(let n=0;n<12;n++)nn.add(i,t,e,(Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4,.55,.9,1,.35,.6,1,-.3,2,zi.heart)}function wu(i=14){const t=new kt().setHSL(Math.random(),.9,.6);nn.add(N.x+(Math.random()-.5)*i,N.y+(i<9?2:6)+Math.random()*5,N.z+(Math.random()-.5)*i,(Math.random()-.5)*5,2,(Math.random()-.5)*5,.4,2.6,t.r,t.g,t.b,1,0,4,zi.paper,7)}const Da=[];function Tu(i){const t=new ce(new He(1,.035,6,48).rotateX(Math.PI/2),new sn({color:16769658,transparent:!0}));t.position.set(N.x,N.y+.9,N.z),pe.add(t),Da.push({m:t,R:i,t:0})}function Zi(){const i=new Me;i.add(new ce(Zi.g||(Zi.g=new Pn(1.25,1.25,1.25)),Zi.m||(Zi.m=new ln({color:16748484,transparent:!0,opacity:.55,emissive:16723846,emissiveIntensity:.35}))));const t=to(!0,.75);return t.rotation.z=.6,i.add(t),i}function kv(i=0){!St||fs||!zt[i]||(Le(zt[i]),Hv(),Le(zt[0]))}function Hv(){if(!St.over){if(St.item&&St.use()){bt.bark=1;return}if(!(bt.barkCd>0)){bt.barkCd=.55,bt.bark=1,Cr(_e.id),Tu(14),Fc(_e.id,N.x,N.y+2,N.z,12);for(const i of Fr)i.live&&Math.hypot(i.x-N.x,i.z-N.z)<22&&i.hop<=0&&(i.hop=1,setTimeout(oe.honk,200));for(const i of zr)i.live&&Math.hypot(i.x-N.x,i.z-N.z)<30&&(i.fear=2,i.a=Math.random()*6.28);if(St.rivals)for(const i of St.rivals)Math.hypot(i.x-N.x,i.z-N.z)<7&&(i.want=On(i.lane+(Math.random()<.5?-3:3),-4,4),i.v*=.8)}}}function ec(i,t){if(me+=i,xi.time.value=me,t&&zt.forEach((e,n)=>t[n]&&Object.assign(e.input,t[n])),St!=null&&St.podium){const e=St.podium;if((e.next-=i)<0){e.next=.55+Math.random()*.5;const n=(Math.random()-.5)*16;Ov(e.x+Math.cos(e.a)*n-Math.sin(e.a)*4,e.y+5+Math.random()*4,e.z-Math.sin(e.a)*n-Math.cos(e.a)*4)}nn.update(i),jl.update(me);return}We(()=>Gv(i)),St&&(St.update(i),Le(zt[0]),Fr.length&&Nv(i),zr.length&&zv(i),We(()=>Vv())),Xa>0&&(Xa-=i)<=0&&(Gt("card").hidden=!0);for(let e=Da.length;e--;){const n=Da[e];n.t+=i*2.2,n.m.scale.setScalar(1+n.R*n.t),n.m.material.opacity=1-n.t,n.t>=1&&(pe.remove(n.m),n.m.geometry.dispose(),Da.splice(e,1))}nn.update(i),Zl.update(me),jl.update(me)}function Gv(i){var e;if(bt.barkCd-=i,bt.bark=Math.max(0,bt.bark-i*3.2),bt.shake=Math.max(0,bt.shake-i*1.6),(bt.toastT-=i)<0&&Gt("toast").classList.remove("on"),!St)return;const t=St.over?{steer:0,gas:0,brake:Math.abs(N.speed)>1?.5:0}:St.go?Va:{steer:0,gas:0,brake:0};St.go&&N.step(i,t),bt.stuck=St.go&&!St.over&&t.gas>.5&&!t.brake&&Math.abs(N.speed)<2.5&&!N.spin?(bt.stuck||0)+i:0,bt.stuck>2.2&&(bt.stuck=0,Nc(),Ke("Back on the road!",1.2));for(const n of N.events)n==="bump"?(oe.bump(N.impact),bt.shake=N.impact*.7):n==="turbo"||n==="turbo2"?oe.turbo():n==="bigair"?(Ke("BIG AIR! +Zoomies",1.2),oe.gold()):(e=oe[n])==null||e.call(oe);N.events.length=0}function Vv(){const i=[Math.sin(N.a),Math.cos(N.a)],t=N.x-i[0]*.75,e=N.z-i[1]*.75,n=Math.abs(N.speed),s=Vs==="xmas";if(N.air)Ns.lift();else{if(N.drift||Math.abs(N.lat)>4.5)for(const r of li.bike?[0]:[-.68,.68]){const a=t+i[1]*r,o=e-i[0]*r;N.road&&Ns.mark(r,a,N.y+.06,o,N.a);const l=N.charge>1.7?[1,.35,.75]:N.charge>.75?[.35,.8,1]:[.9,.88,.85];nn.add(a,N.y+.2,o,(Math.random()-.5)*2,1+Math.random()*2,(Math.random()-.5)*2,N.charge>.75?.34:.7,.4,...l,N.charge>.75?.95:.4,1.4)}else Ns.lift();!N.road&&n>7&&Math.random()<.7&&nn.add(t,N.y+.2,e,(Math.random()-.5)*3,1.5,(Math.random()-.5)*3,.9,.7,...s?[.95,.97,1]:[.72,.6,.42],.5,2)}if(N.boost>0&&(bt.fx=(bt.fx||0)+1)%4===0){const r=pn[_e.id].fx,[a,o]=r[(bt.fx>>2)%r.length],l=Math.random()-.5;nn.add(N.x-i[0]*1.5+i[1]*l*1.8,N.y+.6,N.z-i[1]*1.5-i[0]*l*1.8,i[1]*l*4,1.5+Math.random()*2,-i[0]*l*4,.5,.9,...Eu(o),1,.5,2,zi[a],l*8)}if(N.drift&&N.charge>.75&&(bt.fx=(bt.fx||0)+1)%5===0&&nn.add(t,N.y+.3,e,(Math.random()-.5)*5,3,(Math.random()-.5)*5,.3,.5,...N.charge>1.7?[1,.35,.75]:[.35,.8,1],1,-.5,9,zi.star,9),N.boost>0)for(const r of[-.27,.27])nn.add(N.x-i[0]*1.45+i[1]*r,N.y+.85,N.z-i[1]*1.45-i[0]*r,-i[0]*3,.4,-i[1]*3,.55,.22,1,.5+Math.random()*.4,.25,.95,-.7)}const uf=new mn(0,0,0,"YXZ");function zc(i,t,e,n,s,r,a){i.root.position.set(t,e,n),uf.set(r,s,a),i.root.quaternion.setFromEuler(uf)}function Au(i,t,e,n){let s=9,r=0;const a=(o,l,c)=>{if(o===i)return;const h=l-t,f=c-e,u=Math.hypot(h,f);if(u<s){const d=ls(Math.atan2(h,f)-n);Math.abs(d)<2.2&&(s=u,r=On(d,-.95,.95))}};for(const o of zt)a(o.m,o.x,o.z);if(St!=null&&St.rivals)for(const o of St.rivals)a(o.m,o.x,o.z);return r}function Ru(){for(const i of pe.children)i.visible&&i!==Ye.group&&i.updateMatrixWorld()}function Wv(i){const t=St.podium,e=innerHeight>innerWidth,n=Math.sin(me*.35)*.3,s=Math.max(11.5,12.8*innerHeight/innerWidth);for(const o of t.cast){const l=Math.max(0,Math.sin(me*(o.place?5:7)+o.place*2)),c=o.place>2?0:l*(o.place?.16:.42);c<.02&&o.up&&Gs(o.m,1.3),o.up=c>.05,zc(o.m,o.x,o.y+c,o.z,o.a,0,0),wc(o.m,{speed:0,steer:Math.sin(me*2+o.place)*.5,bark:0},me,i),o.m.blob.visible=!Oe.shadow,eu(o.m,Math.min(o.m.layers,Oe.fur))}Le(zt[0]),Qt.fov=45,Qt.aspect=innerWidth/innerHeight,Qt.position.set(t.x+Math.sin(t.a+n)*s,t.y+3.1+(s-11.5)*.18,t.z+Math.cos(t.a+n)*s),Qt.lookAt(t.x,t.y+(e?.4:.15),t.z),Qt.updateProjectionMatrix();const r=innerHeight*Ga/(2*Math.tan(Qt.fov*Math.PI/360));nn.m.uniforms.h.value=Ni.u.h.value=r,is.mesh.position.copy(Qt.position),Ni.u.c.value.copy(Qt.position),Ni.u.t.value=me;const a=is.u.sun.value;Ge.target.position.set(t.x,t.y,t.z),Ge.position.set(t.x+a.x*200,t.y+a.y*200,t.z+a.z*200),Ye.lod(Qt.position.x,Qt.position.z,pe.fog.far,Oe.near),Ru(),hn.setViewport(0,0,innerWidth,innerHeight),hn.setScissor(0,0,innerWidth,innerHeight),hn.render(pe,Qt)}function nc(i){if(St!=null&&St.podium)return Wv(i);if(We(()=>Xv(i)),St!=null&&St.rivals)for(const e of St.rivals){const n=e.at(e.s),s=Math.atan2(e.P[(Math.floor(e.s)+1)%e.n].y-e.P[Math.floor(e.s)%e.n].y,n.l);zc(e.m,e.x,e.y,e.z,e.a+(e.spin>0?e.spin*11:0),-s,0),wc(e.m,{speed:e.v,steer:e.steer,lean:e.steer*.08,boost:e.boost>0,bark:0,look:Au(e.m,e.x,e.z,e.a)},me,i)}for(const e of[...zt.map(n=>n.m),...Object.values(Ci)])e.blob.visible=!Oe.shadow,e.caster.visible=Oe.shadow>0;const t=(e,n,s,r,a,o)=>{e.bike&&(e.ribbon||(e.ribbon=new lv(pe,e.glow))).update(n-Math.sin(a)*1.3,s,r-Math.cos(a)*1.3,!!St&&Math.abs(o)>5)};if(St!=null&&St.rivals)for(const e of St.rivals)t(e.m,e.x,e.y,e.z,e.a,e.v);for(const e of zt)t(e.m,e.x,e.y,e.z,e.kart.a,e.kart.speed);Ru(),We(()=>qv(i))}function Xv(i){const t=N.spin>0?N.spin*12:0;zc(li,N.x,N.y,N.z,N.a+t,N.pitch,-N.roll),wc(li,{speed:N.speed,steer:St&&!St.over?N.steer:Math.sin(me)*.3,lean:N.drift?N.drift*.13:N.steer*Math.min(1,N.speed/30)*.07,air:N.air&&!N.hop,boost:N.boost>0,bark:bt.bark,look:St?Au(li,N.x,N.z,N.a):0},me,i),N.drift?li.body.rotation.y+=(N.drift*.3-li.body.rotation.y)*Math.min(1,i*9):li.body.rotation.y+=-li.body.rotation.y*Math.min(1,i*9),Kl.visible=N.shield>0,Kl.position.set(N.x,N.y+1,N.z)}function qv(i){if(St){const d=St.over&&St.id==="race",m=On(N.speed/Xl,0,1),_=bt.snap?1:Math.min(1,i*(N.drift?3.2:5.5));bt.camA+=ls((d?N.a+Math.PI*.85:N.a)-bt.camA)*(d?Math.min(1,i*1.8):_),bt.camY+=(N.y-bt.camY)*(bt.snap?1:Math.min(1,i*9));const g=(d?5:5.4+m*1.5)*(Qt.aspect<1?1.15:1);let p=g;for(let S=2;S<=g;S+=.6)if(wt.inBuilding(N.x-Math.sin(bt.camA)*S,N.z-Math.cos(bt.camA)*S,.35)){p=Math.max(2.2,S-.7);break}bt.camD=bt.snap||p<bt.camD?p:je(bt.camD,p,Math.min(1,i*3));const y=bt.shake*.35,b=2.35+(g-bt.camD)*.35+(N.air&&!N.hop?.4:0),M=N.x-Math.sin(bt.camA)*bt.camD,I=N.z-Math.cos(bt.camA)*bt.camD;let L=wt.surface(M,I,bt.camY+2.5,{}).h+1,z=0;for(let S=1;S<=bt.camD+1;S+=1)for(const w of[-1.3,0,1.3]){const x=wt.surface(N.x-Math.sin(bt.camA)*S+Math.cos(bt.camA)*w,N.z-Math.cos(bt.camA)*S-Math.sin(bt.camA)*w,bt.camY+2.5,{});x.ramp&&(z=Math.max(z,x.h+1.7-bt.camY-b))}bt.lift=je(bt.lift||0,z,bt.snap?1:Math.min(1,i*6)),L=Math.max(L,bt.camY+b+bt.lift),Qt.position.set(M+(Math.random()-.5)*y,Math.max(L,bt.camY+b)+(Math.random()-.5)*y,I+(Math.random()-.5)*y),Qt.lookAt(N.x+Math.sin(bt.camA)*3.5,bt.camY+1.35,N.z+Math.cos(bt.camA)*3.5);const B=60+m*12+(N.boost>0?9:0);if(Qt.fov+=(B-Qt.fov)*(bt.snap?1:Math.min(1,i*5)),bt.snap=!1,St.rivals&&!St.go){const S=On((4.6-St.count)/3.3,0,1),w=1-S*S*(3-2*S);if(w>0){const x=bt.camA+(_e.i?1:-1)*w*2.75,v=je(bt.camD,4.1,w),T=je(b,1.7,w);Qt.position.set(N.x-Math.sin(x)*v,Math.max(N.y+T,wt.surface(N.x-Math.sin(x)*v,N.z-Math.cos(x)*v,N.y+2.5,{}).h+.7),N.z-Math.cos(x)*v);const A=3.5*(1-w);Qt.lookAt(N.x+Math.sin(bt.camA)*A,bt.camY+je(1.35,1.05,w),N.z+Math.cos(bt.camA)*A),Qt.fov=je(Qt.fov,50,w)}}St.rivals&&(bt.odd=!bt.odd)&&mr.show(St.P,St.idx,!0,me,wt),Gt("speedlines").style.opacity=N.boost>0?.55:0}else{const d=(me-(bt.t0||0))*.05,m=N.a+.5+Math.sin(d*2.2)*.5,_=innerHeight>innerWidth;Qt.fov=42;const g=(_?9:5.6)*(Dc?_?.8:.86:1);Qt.position.set(N.x+Math.sin(m)*g,N.y+1.75,N.z+Math.cos(m)*g),Qt.lookAt(N.x,N.y+(_?-.75:.75),N.z),bt.snap=!0}if(St||(Gt("speedlines").style.opacity=0),Qt.aspect<1){const d=Qt.fov;Qt.fov=Math.min(84,d+(1-Qt.aspect)*26),Qt.updateProjectionMatrix(),Qt.fov=d}else Qt.updateProjectionMatrix();const t=_e.view,e=t.h*Ga/(2*Math.tan(Qt.fov*Math.PI/360));nn.m.uniforms.h.value=Ni.u.h.value=e,is.mesh.position.copy(Qt.position);const n=is.u.sun.value,s=150/1024*8,r=Math.round((N.x+Math.sin(bt.camA)*30)/s)*s,a=Math.round((N.z+Math.cos(bt.camA)*30)/s)*s;Ge.target.position.set(r,N.y,a),Ge.position.set(r+n.x*200,N.y+n.y*200,a+n.z*200),Ni.u.c.value.copy(Qt.position),Ni.u.t.value=me;for(const d of[is.mesh,Ge,Ge.target])d.updateMatrixWorld();Ye.lod(Qt.position.x,Qt.position.z,pe.fog.far,Oe.near);for(const d of zt)d.trail.m.visible=d===_e&&!!d.trail.on;Qt.updateMatrixWorld();const o=Qt.matrixWorld.elements,l=Math.hypot(o[8],o[10])||1,c=-o[8]/l,h=-o[10]/l,f=(d,m,_,g)=>{const p=m-Qt.position.x,y=_-Qt.position.z,b=Math.hypot(p,y);if(d.root.visible=!St||b<pe.fog.far&&p*c+y*h>-3,eu(d,Math.min(g,Oe.fur,b>70?2:b>30?5:d.layers)),d.far!==(d.far=b>34))for(const M of d.extras)M.visible=!d.far};if(St!=null&&St.rivals)for(const d of St.rivals)f(d.m,d.x,d.z,10);for(const d of zt)f(d.m,d.x,d.z,d===_e?99:10);const u=innerHeight-t.y-t.h;hn.setViewport(t.x,u,t.w,t.h),hn.setScissor(t.x,u,t.w,t.h),hn.render(pe,Qt)}let ic=0;function Cu(i){!St||(ic+=i)<.05||(ic=0,We(Yv))}const $v={ball:"THROW",mud:"DROP",steak:"EAT",howl:"HOWL"};function Yv(){var f,u;const i=St.item,t=i?yu[i]:pn[_e.id].icon;bt.face!==t&&(bt.face=t,Gt("act").firstElementChild.textContent=t,Gt("act").lastElementChild.textContent=i?$v[i]:pn[_e.id].act,Gt("act").classList.toggle("hot",!!i));const e=Gt("mph").firstElementChild,n=String(Math.round(Math.abs(N.speed)*2.05));e.textContent!==n&&(e.textContent=n),Gt("meter").firstElementChild.style.transform=`scaleX(${N.meter/100})`,Gt("meter").classList.toggle("full",N.meter>99);const s=wt.ways[N.way],r=N.road&&s?wt.names[s.name]:"";if(r&&(mi("street",r),bt.st=1.5),bt.st=(bt.st||0)-.05,Gt("street").style.opacity=bt.st>0?1:0,(Oe===os[0]||Oe===os[1])&&(bt.mapN=(bt.mapN||0)+1)%2)return;const a=Gt("map"),o=a.getContext("2d"),l=110,c=.62;o.setTransform(1,0,0,1,0,0),o.fillStyle="#5a7746",o.fillRect(0,0,220,220),o.translate(l,l+26),o.rotate(N.a+Math.PI),o.scale(c,c),o.translate(-N.x,-N.z),o.drawImage(du,wt.x0,wt.z0,wt.w,wt.h);const h=(f=St.mapPath)==null?void 0:f.call(St);h&&(o.strokeStyle="#ff5fa2",o.lineWidth=9,o.beginPath(),h.forEach(d=>o.lineTo(d.x,d.z)),St.rivals&&o.closePath(),o.stroke()),(u=St.mapDots)==null||u.call(St,(d,m,_,g)=>{const p=d-N.x,y=m-N.z,b=Math.hypot(p,y),M=148,I=b>M?M/b:1;o.fillStyle=_,o.strokeStyle="#fff",o.lineWidth=3,o.beginPath(),o.arc(N.x+p*I,N.z+y*I,g/c,0,7),o.fill(),o.stroke()}),o.setTransform(1,0,0,1,l,l+26),o.fillStyle="#e23b3b",o.strokeStyle="#fff",o.lineWidth=3,o.beginPath(),o.moveTo(0,-13),o.lineTo(9,10),o.lineTo(0,5),o.lineTo(-9,10),o.closePath(),o.fill(),o.stroke()}let Pr=0,Ma=0,hr=0,Ua=0;function Pu(i){requestAnimationFrame(Pu);const t=(i-Pr)/1e3,e=Math.min(.1,t);if(Pr=i,document.hidden)return;if(_v(),!Zn){Ma+=e;let s=0;for(;Ma>=1/60-1e-4&&s++<6;)ec(1/60),Ma-=1/60;s>=6&&(Ma=0)}nc(Zn?0:e),Cu(e);const n=zt.reduce((s,r)=>Math.abs(r.kart.speed)>Math.abs(s.kart.speed)?r:s);ou(n.kart.speed,n.input.gas,zt.some(s=>s.kart.drift&&!s.kart.air),!!St&&!Zn&&!La(),!n.kart.road),Mn&&St&&!Zn&&t<.5&&(hr+=t,++Ua>=60&&hr>1.5&&(Mn.feed(Ua/hr)&&(le.set("tier"+zt.length,Mn.tier),le.set("scale"+zt.length,Mn.scale),no(Mn.tier)),Ua=hr=0)),xr&&(Zo++,i-Ko>1e3&&(xr.textContent=`${Math.round(Zo*1e3/(i-Ko))} fps · ${Oe.name}${Mn&&Mn.scale<1?" ×"+Mn.scale:""} · ${innerWidth}×${innerHeight} @${devicePixelRatio} · ${Cc}`,Ko=i,Zo=0))}let xr=null,Ko=0,Zo=0;new URLSearchParams(location.search).has("fps")&&(xr=document.createElement("div"),xr.id="fps",document.body.append(xr));Tv().catch(i=>{console.error(i),Gt("loadText").textContent="Bean dropped the map. Please reload the page."});
