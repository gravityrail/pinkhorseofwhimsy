(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const $l="180",yu=0,Ic=1,bu=2,Qh=1,tf=2,ii=3,Ci=0,sn=1,Ze=2,Ti=0,ws=1,Bo=2,Lc=3,Dc=4,Su=5,Xi=100,Eu=101,wu=102,Tu=103,Au=104,Ru=200,Cu=201,Pu=202,Iu=203,ko=204,Ho=205,Lu=206,Du=207,Uu=208,Nu=209,Fu=210,zu=211,Ou=212,Bu=213,ku=214,Go=0,Vo=1,Wo=2,Rs=3,Xo=4,qo=5,$o=6,Yo=7,Oa=0,Hu=1,Gu=2,Ai=0,Vu=1,Wu=2,Xu=3,qu=4,$u=5,Yu=6,ef=7,nf=300,Cs=301,Ps=302,Ko=303,Zo=304,Ba=306,Ra=1e3,Yi=1001,Jo=1002,xn=1003,Ku=1004,Ur=1005,Hn=1006,Za=1007,Ki=1008,qn=1009,sf=1010,rf=1011,cr=1012,Yl=1013,ji=1014,Gn=1015,Er=1016,Kl=1017,Zl=1018,hr=1020,af=35902,of=35899,lf=1021,cf=1022,Un=1023,fr=1026,ur=1027,Jl=1028,jl=1029,hf=1030,Ql=1031,tc=1033,pa=33776,ma=33777,ga=33778,xa=33779,jo=35840,Qo=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37808,al=37809,ol=37810,ll=37811,cl=37812,hl=37813,fl=37814,ul=37815,dl=37816,pl=37817,ml=37818,gl=37819,xl=37820,_l=37821,vl=36492,Ml=36494,yl=36495,bl=36283,Sl=36284,El=36285,wl=36286,Zu=3200,Ju=3201,ec=0,ju=1,ri="",on="srgb",Is="srgb-linear",Ca="linear",xe="srgb",os=7680,Uc=519,Qu=512,td=513,ed=514,ff=515,nd=516,id=517,sd=518,rd=519,Nc=35044,Fc="300 es",Vn=2e3,Pa=2001;class Fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ja=Math.PI/180,Tl=180/Math.PI;function zs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function ad(i,t){return(i%t+t)%t}function ja(i,t,e){return(1-e)*i+e*t}function ks(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function an(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Li{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const u=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(f!==v||l!==u||c!==d||h!==g){let m=1-o;const p=l*u+c*d+h*g+f*v,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const L=Math.sqrt(b),U=Math.atan2(L,p*y);m=Math.sin(m*U)/L,o=Math.sin(o*U)/L}const M=o*y;if(l=l*m+u*M,c=c*m+d*M,h=h*m+g*M,f=f*m+v*M,m===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-o*d,t[e+2]=c*g+h*d+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qa=new W,zc=new Li;class Qt{constructor(t,e,n,s,r,a,o,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],b=s[4],M=s[7],L=s[2],U=s[5],I=s[8];return r[0]=a*v+o*y+l*L,r[3]=a*m+o*b+l*U,r[6]=a*p+o*M+l*I,r[1]=c*v+h*y+f*L,r[4]=c*m+h*b+f*U,r[7]=c*p+h*M+f*I,r[2]=u*v+d*y+g*L,r[5]=u*m+d*b+g*U,r[8]=u*p+d*M+g*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(to.makeScale(t,e)),this}rotate(t){return this.premultiply(to.makeRotation(-t)),this}translate(t,e){return this.premultiply(to.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const to=new Qt;function uf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function od(){const i=dr("canvas");return i.style.display="block",i}const Oc={};function pr(i){i in Oc||(Oc[i]=!0,console.warn(i))}function ld(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Bc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cd(){const i={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?Ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Is]:{primaries:t,whitePoint:n,transfer:Ca,toXYZ:Bc,fromXYZ:kc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Bc,fromXYZ:kc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}const fe=cd();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ls;class hd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=dr("canvas")),ls.width=t.width,ls.height=t.height;const s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=dr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fd=0;class nc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(eo(s[a].image)):r.push(eo(s[a]))}else r=eo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function eo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ud=0;const no=new W;class $e extends Fs{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=Yi,s=Yi,r=Hn,a=Ki,o=Un,l=qn,c=$e.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=zs(),this.name="",this.source=new nc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(no).x}get height(){return this.source.getSize(no).y}get depth(){return this.source.getSize(no).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ra:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ra:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=nf;$e.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,n=0,s=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,M=(d+1)/2,L=(p+1)/2,U=(h+u)/4,I=(f+v)/4,z=(g+m)/4;return b>M&&b>L?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=U/n,r=I/n):M>L?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=U/s,r=z/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=I/r,s=z/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dd extends Fs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new $e(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new nc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends dd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class df extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pd extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Di{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Fr.subVectors(this.max,Hs),cs.subVectors(t.a,Hs),hs.subVectors(t.b,Hs),fs.subVectors(t.c,Hs),fi.subVectors(hs,cs),ui.subVectors(fs,hs),Fi.subVectors(cs,fs);let e=[0,-fi.z,fi.y,0,-ui.z,ui.y,0,-Fi.z,Fi.y,fi.z,0,-fi.x,ui.z,0,-ui.x,Fi.z,0,-Fi.x,-fi.y,fi.x,0,-ui.y,ui.x,0,-Fi.y,Fi.x,0];return!io(e,cs,hs,fs,Fr)||(e=[1,0,0,0,1,0,0,0,1],!io(e,cs,hs,fs,Fr))?!1:(zr.crossVectors(fi,ui),e=[zr.x,zr.y,zr.z],io(e,cs,hs,fs,Fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const jn=[new W,new W,new W,new W,new W,new W,new W,new W],Cn=new W,Nr=new Di,cs=new W,hs=new W,fs=new W,fi=new W,ui=new W,Fi=new W,Hs=new W,Fr=new W,zr=new W,zi=new W;function io(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zi.fromArray(i,r);const o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const md=new Di,Gs=new W,so=new W;class es{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):md.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);const e=Gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(so.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(so)),this.expandByPoint(Gs.copy(t.center).sub(so))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Qn=new W,ro=new W,Or=new W,di=new W,ao=new W,Br=new W,oo=new W;class pf{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ro.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),di.copy(this.origin).sub(ro);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Or),o=di.dot(this.direction),l=-di.dot(Or),c=di.lengthSq(),h=Math.abs(1-a*a);let f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){const v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ro).addScaledVector(Or,u),d}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);const n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,s,r){ao.subVectors(e,t),Br.subVectors(n,t),oo.crossVectors(ao,Br);let a=this.direction.dot(oo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;di.subVectors(this.origin,t);const l=o*this.direction.dot(Br.crossVectors(di,Br));if(l<0)return null;const c=o*this.direction.dot(ao.cross(di));if(c<0||l+c>a)return null;const h=-o*di.dot(oo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,g,v,m){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),a=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,g=c*h,v=c*f;e[0]=u+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,g=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,d=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-v*f}else if(t.order==="XZY"){const u=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gd,t,xd)}lookAt(t,e,n){const s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),pi.crossVectors(n,fn),pi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),pi.crossVectors(n,fn)),pi.normalize(),kr.crossVectors(fn,pi),s[0]=pi.x,s[4]=kr.x,s[8]=fn.x,s[1]=pi.y,s[5]=kr.y,s[9]=fn.y,s[2]=pi.z,s[6]=kr.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],b=n[7],M=n[11],L=n[15],U=s[0],I=s[4],z=s[8],T=s[12],S=s[1],x=s[5],_=s[9],w=s[13],A=s[2],P=s[6],F=s[10],H=s[14],N=s[3],G=s[7],j=s[11],vt=s[15];return r[0]=a*U+o*S+l*A+c*N,r[4]=a*I+o*x+l*P+c*G,r[8]=a*z+o*_+l*F+c*j,r[12]=a*T+o*w+l*H+c*vt,r[1]=h*U+f*S+u*A+d*N,r[5]=h*I+f*x+u*P+d*G,r[9]=h*z+f*_+u*F+d*j,r[13]=h*T+f*w+u*H+d*vt,r[2]=g*U+v*S+m*A+p*N,r[6]=g*I+v*x+m*P+p*G,r[10]=g*z+v*_+m*F+p*j,r[14]=g*T+v*w+m*H+p*vt,r[3]=y*U+b*S+M*A+L*N,r[7]=y*I+b*x+M*P+L*G,r[11]=y*z+b*_+M*F+L*j,r[15]=y*T+b*w+M*H+L*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*d-n*l*d)+v*(+e*l*d-e*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+m*(+e*c*f-e*o*d-r*a*f+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*f+e*o*u+s*a*f-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=f*m*c-v*u*c+v*l*d-o*m*d-f*l*p+o*u*p,b=g*u*c-h*m*c-g*l*d+a*m*d+h*l*p-a*u*p,M=h*v*c-g*f*c+g*o*d-a*v*d-h*o*p+a*f*p,L=g*f*l-h*v*l-g*o*u+a*v*u+h*o*m-a*f*m,U=e*y+n*b+s*M+r*L;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/U;return t[0]=y*I,t[1]=(v*u*r-f*m*r-v*s*d+n*m*d+f*s*p-n*u*p)*I,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*I,t[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*d-n*l*d)*I,t[4]=b*I,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*I,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*I,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*d+e*l*d)*I,t[8]=M*I,t[9]=(g*f*r-h*v*r-g*n*d+e*v*d+h*n*p-e*f*p)*I,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*I,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*d-e*o*d)*I,t[12]=L*I,t[13]=(h*v*s-g*f*s+g*n*u-e*v*u-h*n*m+e*f*m)*I,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*I,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*u+e*o*u)*I,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,v=a*h,m=a*f,p=o*f,y=l*c,b=l*h,M=l*f,L=n.x,U=n.y,I=n.z;return s[0]=(1-(v+p))*L,s[1]=(d+M)*L,s[2]=(g-b)*L,s[3]=0,s[4]=(d-M)*U,s[5]=(1-(u+p))*U,s[6]=(m+y)*U,s[7]=0,s[8]=(g+b)*I,s[9]=(m-y)*I,s[10]=(1-(u+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=us.set(s[0],s[1],s[2]).length();const a=us.set(s[4],s[5],s[6]).length(),o=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);const c=1/r,h=1/a,f=1/o;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=f,Pn.elements[9]*=f,Pn.elements[10]*=f,e.setFromRotationMatrix(Pn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Vn,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Vn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Pa)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Vn,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Vn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Pa)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const us=new W,Pn=new pe,gd=new W(0,0,0),xd=new W(1,1,1),pi=new W,kr=new W,fn=new W,Hc=new pe,Gc=new Li;class ln{constructor(t=0,e=0,n=0,s=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gc.setFromEuler(this),this.setFromQuaternion(Gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class mf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _d=0;const Vc=new W,ds=new Li,ti=new pe,Hr=new W,Vs=new W,vd=new W,Md=new Li,Wc=new W(1,0,0),Xc=new W(0,1,0),qc=new W(0,0,1),$c={type:"added"},yd={type:"removed"},ps={type:"childadded",child:null},lo={type:"childremoved",child:null};class Fe extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new W,e=new ln,n=new Li,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Qt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(Wc,t)}rotateY(t){return this.rotateOnAxis(Xc,t)}rotateZ(t){return this.rotateOnAxis(qc,t)}translateOnAxis(t,e){return Vc.copy(t).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wc,t)}translateY(t){return this.translateOnAxis(Xc,t)}translateZ(t){return this.translateOnAxis(qc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hr.copy(t):Hr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Vs,Hr,this.up):ti.lookAt(Hr,Vs,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(ti),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($c),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),lo.child=t,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($c),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Fe.DEFAULT_UP=new W(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new W,ei=new W,co=new W,ni=new W,ms=new W,gs=new W,Yc=new W,ho=new W,fo=new W,uo=new W,po=new Ne,mo=new Ne,go=new Ne;class Dn{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ei.subVectors(n,e),co.subVectors(t,e);const a=In.dot(In),o=In.dot(ei),l=In.dot(co),c=ei.dot(ei),h=ei.dot(co),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(t,e),mo.fromBufferAttribute(t,n),go.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(po,r.x),a.addScaledVector(mo,r.y),a.addScaledVector(go,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ei.subVectors(t,e),In.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),In.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ms.subVectors(s,n),gs.subVectors(r,n),ho.subVectors(t,n);const l=ms.dot(ho),c=gs.dot(ho);if(l<=0&&c<=0)return e.copy(n);fo.subVectors(t,s);const h=ms.dot(fo),f=gs.dot(fo);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ms,a);uo.subVectors(t,r);const d=ms.dot(uo),g=gs.dot(uo);if(g>=0&&d<=g)return e.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(gs,o);const m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Yc.subVectors(r,s),o=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Yc,o);const p=1/(m+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function xo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=ad(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xo(a,r,t+1/3),this.g=xo(a,r,t),this.b=xo(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){const n=gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return fe.workingToColorSpace(Ke.copy(this),t),Math.round(se(Ke.r*255,0,255))*65536+Math.round(se(Ke.g*255,0,255))*256+Math.round(se(Ke.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Ke.copy(this),e);const n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=on){fe.workingToColorSpace(Ke.copy(this),t);const e=Ke.r,n=Ke.g,s=Ke.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Gr);const n=ja(mi.h,Gr.h,e),s=ja(mi.s,Gr.s,e),r=ja(mi.l,Gr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new Bt;Bt.NAMES=gf;let bd=0;class ns extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=ws,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=Ho,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ko&&(n.blendSrc=this.blendSrc),this.blendDst!==Ho&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class je extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new W,Vr=new Pt;let Sd=0;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vr.fromBufferAttribute(this,e),Vr.applyMatrix3(t),this.setXY(e,Vr.x,Vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ks(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=an(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),s=an(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nc&&(t.usage=this.usage),t}}class xf extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _f extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ed=0;const bn=new pe,_o=new Fe,xs=new W,un=new Di,Ws=new Di,Xe=new W;class Ae extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uf(t)?_f:xf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return _o.lookAt(t),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(un.min,Ws.min),un.expandByPoint(Xe),Xe.addVectors(un.max,Ws.max),un.expandByPoint(Xe)):(un.expandByPoint(Ws.min),un.expandByPoint(Ws.max))}un.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xe.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(t,c),Xe.add(xs)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<n.count;z++)o[z]=new W,l[z]=new W;const c=new W,h=new W,f=new W,u=new Pt,d=new Pt,g=new Pt,v=new W,m=new W;function p(z,T,S){c.fromBufferAttribute(n,z),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,S),u.fromBufferAttribute(r,z),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,S),h.sub(c),f.sub(c),d.sub(u),g.sub(u);const x=1/(d.x*g.y-g.x*d.y);isFinite(x)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(x),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(x),o[z].add(v),o[T].add(v),o[S].add(v),l[z].add(m),l[T].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let z=0,T=y.length;z<T;++z){const S=y[z],x=S.start,_=S.count;for(let w=x,A=x+_;w<A;w+=3)p(t.getX(w+0),t.getX(w+1),t.getX(w+2))}const b=new W,M=new W,L=new W,U=new W;function I(z){L.fromBufferAttribute(s,z),U.copy(L);const T=o[z];b.copy(T),b.sub(L.multiplyScalar(L.dot(T))).normalize(),M.crossVectors(U,T);const x=M.dot(l[z])<0?-1:1;a.setXYZW(z,b.x,b.y,b.z,x)}for(let z=0,T=y.length;z<T;++z){const S=y[z],x=S.start,_=S.count;for(let w=x,A=x+_;w<A;w+=3)I(t.getX(w+0)),I(t.getX(w+1)),I(t.getX(w+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let u=0,d=t.count;u<d;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Te(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Kc=new pe,Oi=new pf,Wr=new es,Zc=new W,Xr=new W,qr=new W,$r=new W,vo=new W,Yr=new W,Jc=new W,Kr=new W;class oe extends Fe{constructor(t=new Ae,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(vo.fromBufferAttribute(f,t),a?Yr.addScaledVector(vo,h):Yr.addScaledVector(vo.sub(e),h))}e.add(Yr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Oi.copy(t.ray).recast(t.near),!(Wr.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Wr,Zc)===null||Oi.origin.distanceToSquared(Zc)>(t.far-t.near)**2))&&(Kc.copy(r).invert(),Oi.copy(t.ray).applyMatrix4(Kc),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,L=b;M<L;M+=3){const U=o.getX(M),I=o.getX(M+1),z=o.getX(M+2);s=Zr(this,p,t,n,c,h,f,U,I,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);s=Zr(this,a,t,n,c,h,f,y,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,L=b;M<L;M+=3){const U=M,I=M+1,z=M+2;s=Zr(this,p,t,n,c,h,f,U,I,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=m,b=m+1,M=m+2;s=Zr(this,a,t,n,c,h,f,y,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function wd(i,t,e,n,s,r,a,o){let l;if(t.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ci,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Kr);return c<e.near||c>e.far?null:{distance:c,point:Kr.clone(),object:i}}function Zr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Xr),i.getVertexPosition(l,qr),i.getVertexPosition(c,$r);const h=wd(i,t,e,n,Xr,qr,$r,Jc);if(h){const f=new W;Dn.getBarycoord(Jc,Xr,qr,$r,f),s&&(h.uv=Dn.getInterpolatedAttribute(s,o,l,c,f,new Pt)),r&&(h.uv1=Dn.getInterpolatedAttribute(r,o,l,c,f,new Pt)),a&&(h.normal=Dn.getInterpolatedAttribute(a,o,l,c,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new W,materialIndex:0};Dn.getNormal(Xr,qr,$r,u.normal),h.face=u,h.barycoord=f}return h}class An extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(f,2));function g(v,m,p,y,b,M,L,U,I,z,T){const S=M/I,x=L/z,_=M/2,w=L/2,A=U/2,P=I+1,F=z+1;let H=0,N=0;const G=new W;for(let j=0;j<F;j++){const vt=j*x-w;for(let Ut=0;Ut<P;Ut++){const kt=Ut*S-_;G[v]=kt*y,G[m]=vt*b,G[p]=A,c.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[p]=U>0?1:-1,h.push(G.x,G.y,G.z),f.push(Ut/I),f.push(1-j/z),H+=1}}for(let j=0;j<z;j++)for(let vt=0;vt<I;vt++){const Ut=u+vt+P*j,kt=u+vt+P*(j+1),jt=u+(vt+1)+P*(j+1),Kt=u+(vt+1)+P*j;l.push(Ut,kt,Kt),l.push(kt,jt,Kt),N+=6}o.addGroup(d,N,T),d+=N,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ls(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){const t={};for(let e=0;e<i.length;e++){const n=Ls(i[e]);for(const s in n)t[s]=n[s]}return t}function Td(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Ad={clone:Ls,merge:tn};var Rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rd,this.fragmentShader=Cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=Td(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Mf extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new W,jc=new Pt,Qc=new Pt;class Sn extends Mf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,jc,Qc),e.subVectors(Qc,jc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ja*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _s=-90,vs=1;class Pd extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(_s,vs,t,e);s.layers=this.layers,this.add(s);const r=new Sn(_s,vs,t,e);r.layers=this.layers,this.add(r);const a=new Sn(_s,vs,t,e);a.layers=this.layers,this.add(a);const o=new Sn(_s,vs,t,e);o.layers=this.layers,this.add(o);const l=new Sn(_s,vs,t,e);l.layers=this.layers,this.add(l);const c=new Sn(_s,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class yf extends $e{constructor(t=[],e=Cs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Id extends Qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Ti});r.uniforms.tEquirect.value=e;const a=new oe(s,r),o=e.minFilter;return e.minFilter===Ki&&(e.minFilter=Hn),new Pd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class ve extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ld={type:"move"};class Mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ld)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ic{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new ic(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Dd extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ud extends $e{constructor(t=null,e=1,n=1,s,r,a,o,l,c=xn,h=xn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class th extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ms=new pe,eh=new pe,Jr=[],nh=new Di,Nd=new pe,Xs=new oe,qs=new es;class Ji extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new th(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),nh.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(nh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),qs.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(n),t.ray.intersectsSphere(qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),eh.multiplyMatrices(n,Ms),Xs.matrixWorld=eh,Xs.raycast(t,Jr);for(let a=0,o=Jr.length;a<o;a++){const l=Jr[a];l.instanceId=r,l.object=this,e.push(l)}Jr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new th(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ud(new Float32Array(s*this.count),s,this.count,Jl,Gn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const yo=new W,Fd=new W,zd=new Qt;class Gi{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=yo.subVectors(n,e).cross(Fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(yo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||zd.getNormalMatrix(t),s=this.coplanarPoint(yo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new es,Od=new Pt(.5,.5),jr=new W;class sc{constructor(t=new Gi,e=new Gi,n=new Gi,s=new Gi,r=new Gi,a=new Gi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],y=r[12],b=r[13],M=r[14],L=r[15];if(s[0].setComponents(c-a,d-h,p-g,L-y).normalize(),s[1].setComponents(c+a,d+h,p+g,L+y).normalize(),s[2].setComponents(c+o,d+f,p+v,L+b).normalize(),s[3].setComponents(c-o,d-f,p-v,L-b).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,d-u,p-m,L-M).normalize();else if(s[4].setComponents(c-l,d-u,p-m,L-M).normalize(),e===Vn)s[5].setComponents(c+l,d+u,p+m,L+M).normalize();else if(e===Pa)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);const e=Od.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(jr.x=s.normal.x>0?t.max.x:t.min.x,jr.y=s.normal.y>0?t.max.y:t.min.y,jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Bd extends ns{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ih=new pe,Al=new pf,Qr=new es,ta=new W;class bf extends Fe{constructor(t=new Ae,e=new Bd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,t.ray.intersectsSphere(Qr)===!1)return;ih.copy(s).invert(),Al.copy(t.ray).applyMatrix4(ih);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,v=d;g<v;g++){const m=c.getX(g);ta.fromBufferAttribute(f,m),sh(ta,m,l,s,t,e,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,v=d;g<v;g++)ta.fromBufferAttribute(f,g),sh(ta,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function sh(i,t,e,n,s,r,a){const o=Al.distanceSqToPoint(i);if(o<e){const l=new W;Al.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class kd extends $e{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sf extends $e{constructor(t,e,n=ji,s,r,a,o=xn,l=xn,c,h=fr,f=1){if(h!==fr&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ef extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class rc extends Ae{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,g=n*2+r,v=s+1,m=new W,p=new W;for(let y=0;y<=g;y++){let b=0,M=0,L=0,U=0;if(y<=n){const T=y/n,S=T*Math.PI/2;M=-h-t*Math.cos(S),L=t*Math.sin(S),U=-t*Math.cos(S),b=T*f}else if(y<=n+r){const T=(y-n)/r;M=-h+T*e,L=t,U=0,b=f+T*u}else{const T=(y-n-r)/n,S=T*Math.PI/2;M=h+t*Math.sin(S),L=t*Math.cos(S),U=t*Math.sin(S),b=f+u+T*f}const I=Math.max(0,Math.min(1,b/d));let z=0;y===0?z=.5/s:y===g&&(z=-.5/s);for(let T=0;T<=s;T++){const S=T/s,x=S*Math.PI*2,_=Math.sin(x),w=Math.cos(x);p.x=-L*w,p.y=M,p.z=L*_,o.push(p.x,p.y,p.z),m.set(-L*w,U,L*_),m.normalize(),l.push(m.x,m.y,m.z),c.push(S+z,I)}if(y>0){const T=(y-1)*v;for(let S=0;S<s;S++){const x=T+S,_=T+S+1,w=y*v+S,A=y*v+S+1;a.push(x,_,w),a.push(_,A,w)}}}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ac extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new W,h=new Pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ac(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ue extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let g=0;const v=[],m=n/2;let p=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(d,2));function y(){const M=new W,L=new W;let U=0;const I=(e-t)/n;for(let z=0;z<=r;z++){const T=[],S=z/r,x=S*(e-t)+t;for(let _=0;_<=s;_++){const w=_/s,A=w*l+o,P=Math.sin(A),F=Math.cos(A);L.x=x*P,L.y=-S*n+m,L.z=x*F,f.push(L.x,L.y,L.z),M.set(P,I,F).normalize(),u.push(M.x,M.y,M.z),d.push(w,1-S),T.push(g++)}v.push(T)}for(let z=0;z<s;z++)for(let T=0;T<r;T++){const S=v[T][z],x=v[T+1][z],_=v[T+1][z+1],w=v[T][z+1];(t>0||T!==0)&&(h.push(S,x,w),U+=3),(e>0||T!==r-1)&&(h.push(x,_,w),U+=3)}c.addGroup(p,U,0),p+=U}function b(M){const L=g,U=new Pt,I=new W;let z=0;const T=M===!0?t:e,S=M===!0?1:-1;for(let _=1;_<=s;_++)f.push(0,m*S,0),u.push(0,S,0),d.push(.5,.5),g++;const x=g;for(let _=0;_<=s;_++){const A=_/s*l+o,P=Math.cos(A),F=Math.sin(A);I.x=T*F,I.y=m*S,I.z=T*P,f.push(I.x,I.y,I.z),u.push(0,S,0),U.x=P*.5+.5,U.y=F*.5*S+.5,d.push(U.x,U.y),g++}for(let _=0;_<s;_++){const w=L+_,A=x+_;M===!0?h.push(A,A+1,w):h.push(A+1,A,w),z+=3}c.addGroup(p,z,M===!0?1:2),p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Nn extends ue{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Nn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ka extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const b=new W,M=new W,L=new W;for(let U=0;U<e.length;U+=3)d(e[U+0],b),d(e[U+1],M),d(e[U+2],L),l(b,M,L,y)}function l(y,b,M,L){const U=L+1,I=[];for(let z=0;z<=U;z++){I[z]=[];const T=y.clone().lerp(M,z/U),S=b.clone().lerp(M,z/U),x=U-z;for(let _=0;_<=x;_++)_===0&&z===U?I[z][_]=T:I[z][_]=T.clone().lerp(S,_/x)}for(let z=0;z<U;z++)for(let T=0;T<2*(U-z)-1;T++){const S=Math.floor(T/2);T%2===0?(u(I[z][S+1]),u(I[z+1][S]),u(I[z][S])):(u(I[z][S+1]),u(I[z+1][S+1]),u(I[z+1][S]))}}function c(y){const b=new W;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){const y=new W;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const M=m(y)/2/Math.PI+.5,L=p(y)/Math.PI+.5;a.push(M,1-L)}g(),f()}function f(){for(let y=0;y<a.length;y+=6){const b=a[y+0],M=a[y+2],L=a[y+4],U=Math.max(b,M,L),I=Math.min(b,M,L);U>.9&&I<.1&&(b<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),L<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,b){const M=y*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function g(){const y=new W,b=new W,M=new W,L=new W,U=new Pt,I=new Pt,z=new Pt;for(let T=0,S=0;T<r.length;T+=9,S+=6){y.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),U.set(a[S+0],a[S+1]),I.set(a[S+2],a[S+3]),z.set(a[S+4],a[S+5]),L.copy(y).add(b).add(M).divideScalar(3);const x=m(L);v(U,S+0,y,x),v(I,S+2,b,x),v(z,S+4,M,x)}}function v(y,b,M,L){L<0&&y.x===1&&(a[b]=y.x-1),M.x===0&&M.z===0&&(a[b]=L/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ka(t.vertices,t.indices,t.radius,t.details)}}class Jn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Pt:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new W,s=[],r=[],a=[],o=new W,l=new pe;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class oc extends Jn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Pt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Hd extends oc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function lc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const ea=new W,bo=new lc,So=new lc,Eo=new lc;class Gd extends Jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ea.subVectors(s[0],s[1]).add(s[0]),c=ea);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ea.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ea),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),bo.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,v,m),So.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,v,m),Eo.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(bo.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),So.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Eo.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(bo.calc(l),So.calc(l),Eo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function rh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Vd(i,t){const e=1-i;return e*e*t}function Wd(i,t){return 2*(1-i)*i*t}function Xd(i,t){return i*i*t}function tr(i,t,e,n){return Vd(i,t)+Wd(i,e)+Xd(i,n)}function qd(i,t){const e=1-i;return e*e*e*t}function $d(i,t){const e=1-i;return 3*e*e*i*t}function Yd(i,t){return 3*(1-i)*i*i*t}function Kd(i,t){return i*i*i*t}function er(i,t,e,n,s){return qd(i,t)+$d(i,e)+Yd(i,n)+Kd(i,s)}class wf extends Jn{constructor(t=new Pt,e=new Pt,n=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Pt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(t,s.x,r.x,a.x,o.x),er(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zd extends Jn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(t,s.x,r.x,a.x,o.x),er(t,s.y,r.y,a.y,o.y),er(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tf extends Jn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jd extends Jn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Af extends Jn{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(tr(t,s.x,r.x,a.x),tr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jd extends Jn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(tr(t,s.x,r.x,a.x),tr(t,s.y,r.y,a.y),tr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rf extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(rh(o,l.x,c.x,h.x,f.x),rh(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}}var Rl=Object.freeze({__proto__:null,ArcCurve:Hd,CatmullRomCurve3:Gd,CubicBezierCurve:wf,CubicBezierCurve3:Zd,EllipseCurve:oc,LineCurve:Tf,LineCurve3:Jd,QuadraticBezierCurve:Af,QuadraticBezierCurve3:jd,SplineCurve:Rf});class Qd extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Rl[s.type]().fromJSON(s))}return this}}class ah extends Qd{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Tf(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Af(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new wf(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s),new Pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Rf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new oc(t,e,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Cf extends ah{constructor(t){super(t),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ah().fromJSON(s))}return this}}function tp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Pf(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=rp(i,t,r,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,f=-1/0;for(let u=e;u<s;u+=e){const d=i[u],g=i[u+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return mr(r,a,e,o,l,c,0),a}function Pf(i,t,e,n,s){let r;if(s===gp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=oh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=oh(a/n|0,i[a],i[a+1],r);return r&&Ds(r,r.next)&&(xr(r),r=r.next),r}function ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ds(e,e.next)||Ie(e.prev,e,e.next)===0)){if(xr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function mr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&hp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?np(i,n,s,r):ep(i)){t.push(l.i,i.i,c.i),xr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ip(ts(i),t),mr(i,t,e,n,s,r,2)):a===2&&sp(i,t,e,n,s,r):mr(ts(i),t,e,n,s,r,1);break}}}function ep(i){const t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Ks(s,o,r,l,a,c,g.x,g.y)&&Ie(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function np(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Ie(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),g=Math.min(h,f,u),v=Math.max(o,l,c),m=Math.max(h,f,u),p=Cl(d,g,t,e,n),y=Cl(v,m,t,e,n);let b=i.prevZ,M=i.nextZ;for(;b&&b.z>=p&&M&&M.z<=y;){if(b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Ks(o,h,l,f,c,u,b.x,b.y)&&Ie(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ks(o,h,l,f,c,u,M.x,M.y)&&Ie(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Ks(o,h,l,f,c,u,b.x,b.y)&&Ie(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ks(o,h,l,f,c,u,M.x,M.y)&&Ie(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ip(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ds(n,s)&&Lf(n,e,e.next,s)&&gr(n,s)&&gr(s,n)&&(t.push(n.i,e.i,s.i),xr(e),xr(e.next),e=i=s),e=e.next}while(e!==i);return ts(e)}function sp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&dp(a,o)){let l=Df(a,o);a=ts(a,a.next),l=ts(l,l.next),mr(a,t,e,n,s,r,0),mr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function rp(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Pf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(up(c))}s.sort(ap);for(let r=0;r<s.length;r++)e=op(s[r],e);return e}function ap(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function op(i,t){const e=lp(i,t);if(!e)return t;const n=Df(e,i);return ts(n,n.next),ts(e,e.next)}function lp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Ds(i,e))return e;do{if(Ds(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&If(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);gr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&cp(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function cp(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function hp(i,t,e,n){let s=i;do s.z===0&&(s.z=Cl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,fp(s)}function fp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Cl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function up(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function If(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ks(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&If(i,t,e,n,s,r,a,o)}function dp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!pp(i,t)&&(gr(i,t)&&gr(t,i)&&mp(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||Ds(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ds(i,t){return i.x===t.x&&i.y===t.y}function Lf(i,t,e,n){const s=ia(Ie(i,t,e)),r=ia(Ie(i,t,n)),a=ia(Ie(e,n,i)),o=ia(Ie(e,n,t));return!!(s!==r&&a!==o||s===0&&na(i,e,t)||r===0&&na(i,n,t)||a===0&&na(e,i,n)||o===0&&na(e,t,n))}function na(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ia(i){return i>0?1:i<0?-1:0}function pp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function gr(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function mp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Df(i,t){const e=Pl(i.i,i.x,i.y),n=Pl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function oh(i,t,e,n){const s=Pl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class xp{static triangulate(t,e,n=2){return tp(t,e,n)}}class Si{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Si.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];lh(t),ch(n,t);let a=t.length;e.forEach(lh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ch(n,e[l]);const o=xp.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function lh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ch(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class cc extends Ae{constructor(t=new Cf([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:_p;let b,M=!1,L,U,I,z;p&&(b=p.getSpacedPoints(h),M=!0,u=!1,L=p.computeFrenetFrames(h,!1),U=new W,I=new W,z=new W),u||(m=0,d=0,g=0,v=0);const T=o.extractPoints(c);let S=T.shape;const x=T.holes;if(!Si.isClockWise(S)){S=S.reverse();for(let _t=0,ft=x.length;_t<ft;_t++){const ut=x[_t];Si.isClockWise(ut)&&(x[_t]=ut.reverse())}}function w(_t){const ut=10000000000000001e-36;let ht=_t[0];for(let D=1;D<=_t.length;D++){const $=D%_t.length,X=_t[$],et=X.x-ht.x,st=X.y-ht.y,R=et*et+st*st,E=Math.max(Math.abs(X.x),Math.abs(X.y),Math.abs(ht.x),Math.abs(ht.y)),k=ut*E*E;if(R<=k){_t.splice($,1),D--;continue}ht=X}}w(S),x.forEach(w);const A=x.length,P=S;for(let _t=0;_t<A;_t++){const ft=x[_t];S=S.concat(ft)}function F(_t,ft,ut){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),_t.clone().addScaledVector(ft,ut)}const H=S.length;function N(_t,ft,ut){let ht,D,$;const X=_t.x-ft.x,et=_t.y-ft.y,st=ut.x-_t.x,R=ut.y-_t.y,E=X*X+et*et,k=X*R-et*st;if(Math.abs(k)>Number.EPSILON){const q=Math.sqrt(E),tt=Math.sqrt(st*st+R*R),Y=ft.x-et/q,Mt=ft.y+X/q,ct=ut.x-R/tt,J=ut.y+st/tt,at=((ct-Y)*R-(J-Mt)*st)/(X*R-et*st);ht=Y+X*at-_t.x,D=Mt+et*at-_t.y;const Q=ht*ht+D*D;if(Q<=2)return new Pt(ht,D);$=Math.sqrt(Q/2)}else{let q=!1;X>Number.EPSILON?st>Number.EPSILON&&(q=!0):X<-Number.EPSILON?st<-Number.EPSILON&&(q=!0):Math.sign(et)===Math.sign(R)&&(q=!0),q?(ht=-et,D=X,$=Math.sqrt(E)):(ht=X,D=et,$=Math.sqrt(E/2))}return new Pt(ht/$,D/$)}const G=[];for(let _t=0,ft=P.length,ut=ft-1,ht=_t+1;_t<ft;_t++,ut++,ht++)ut===ft&&(ut=0),ht===ft&&(ht=0),G[_t]=N(P[_t],P[ut],P[ht]);const j=[];let vt,Ut=G.concat();for(let _t=0,ft=A;_t<ft;_t++){const ut=x[_t];vt=[];for(let ht=0,D=ut.length,$=D-1,X=ht+1;ht<D;ht++,$++,X++)$===D&&($=0),X===D&&(X=0),vt[ht]=N(ut[ht],ut[$],ut[X]);j.push(vt),Ut=Ut.concat(vt)}let kt;if(m===0)kt=Si.triangulateShape(P,x);else{const _t=[],ft=[];for(let ut=0;ut<m;ut++){const ht=ut/m,D=d*Math.cos(ht*Math.PI/2),$=g*Math.sin(ht*Math.PI/2)+v;for(let X=0,et=P.length;X<et;X++){const st=F(P[X],G[X],$);St(st.x,st.y,-D),ht===0&&_t.push(st)}for(let X=0,et=A;X<et;X++){const st=x[X];vt=j[X];const R=[];for(let E=0,k=st.length;E<k;E++){const q=F(st[E],vt[E],$);St(q.x,q.y,-D),ht===0&&R.push(q)}ht===0&&ft.push(R)}}kt=Si.triangulateShape(_t,ft)}const jt=kt.length,Kt=g+v;for(let _t=0;_t<H;_t++){const ft=u?F(S[_t],Ut[_t],Kt):S[_t];M?(I.copy(L.normals[0]).multiplyScalar(ft.x),U.copy(L.binormals[0]).multiplyScalar(ft.y),z.copy(b[0]).add(I).add(U),St(z.x,z.y,z.z)):St(ft.x,ft.y,0)}for(let _t=1;_t<=h;_t++)for(let ft=0;ft<H;ft++){const ut=u?F(S[ft],Ut[ft],Kt):S[ft];M?(I.copy(L.normals[_t]).multiplyScalar(ut.x),U.copy(L.binormals[_t]).multiplyScalar(ut.y),z.copy(b[_t]).add(I).add(U),St(z.x,z.y,z.z)):St(ut.x,ut.y,f/h*_t)}for(let _t=m-1;_t>=0;_t--){const ft=_t/m,ut=d*Math.cos(ft*Math.PI/2),ht=g*Math.sin(ft*Math.PI/2)+v;for(let D=0,$=P.length;D<$;D++){const X=F(P[D],G[D],ht);St(X.x,X.y,f+ut)}for(let D=0,$=x.length;D<$;D++){const X=x[D];vt=j[D];for(let et=0,st=X.length;et<st;et++){const R=F(X[et],vt[et],ht);M?St(R.x,R.y+b[h-1].y,b[h-1].x+ut):St(R.x,R.y,f+ut)}}}lt(),gt();function lt(){const _t=s.length/3;if(u){let ft=0,ut=H*ft;for(let ht=0;ht<jt;ht++){const D=kt[ht];Ct(D[2]+ut,D[1]+ut,D[0]+ut)}ft=h+m*2,ut=H*ft;for(let ht=0;ht<jt;ht++){const D=kt[ht];Ct(D[0]+ut,D[1]+ut,D[2]+ut)}}else{for(let ft=0;ft<jt;ft++){const ut=kt[ft];Ct(ut[2],ut[1],ut[0])}for(let ft=0;ft<jt;ft++){const ut=kt[ft];Ct(ut[0]+H*h,ut[1]+H*h,ut[2]+H*h)}}n.addGroup(_t,s.length/3-_t,0)}function gt(){const _t=s.length/3;let ft=0;mt(P,ft),ft+=P.length;for(let ut=0,ht=x.length;ut<ht;ut++){const D=x[ut];mt(D,ft),ft+=D.length}n.addGroup(_t,s.length/3-_t,1)}function mt(_t,ft){let ut=_t.length;for(;--ut>=0;){const ht=ut;let D=ut-1;D<0&&(D=_t.length-1);for(let $=0,X=h+m*2;$<X;$++){const et=H*$,st=H*($+1),R=ft+ht+et,E=ft+D+et,k=ft+D+st,q=ft+ht+st;Vt(R,E,k,q)}}}function St(_t,ft,ut){l.push(_t),l.push(ft),l.push(ut)}function Ct(_t,ft,ut){te(_t),te(ft),te(ut);const ht=s.length/3,D=y.generateTopUV(n,s,ht-3,ht-2,ht-1);B(D[0]),B(D[1]),B(D[2])}function Vt(_t,ft,ut,ht){te(_t),te(ft),te(ht),te(ft),te(ut),te(ht);const D=s.length/3,$=y.generateSideWallUV(n,s,D-6,D-3,D-2,D-1);B($[0]),B($[1]),B($[3]),B($[1]),B($[2]),B($[3])}function te(_t){s.push(l[_t*3+0]),s.push(l[_t*3+1]),s.push(l[_t*3+2])}function B(_t){r.push(_t.x),r.push(_t.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return vp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Rl[s.type]().fromJSON(s)),new cc(n,t.options)}}const _p={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Pt(r,a),new Pt(o,l),new Pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Pt(a,1-l),new Pt(c,1-f),new Pt(u,1-g),new Pt(v,1-p)]:[new Pt(o,1-l),new Pt(h,1-f),new Pt(d,1-g),new Pt(m,1-p)]}};function vp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ha extends ka{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ha(t.radius,t.detail)}}class hc extends ka{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hc(t.radius,t.detail)}}class $n extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*u-a;for(let b=0;b<c;b++){const M=b*f-r;g.push(M,-y,0),v.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const b=y+c*p,M=y+c*(p+1),L=y+1+c*(p+1),U=y+1+c*p;d.push(b,M,U),d.push(M,L,U)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.width,t.height,t.widthSegments,t.heightSegments)}}class ke extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new W,u=new W,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],b=p/n;let M=0;p===0&&a===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){const U=L/e;f.x=-t*Math.cos(s+U*r)*Math.sin(a+b*o),f.y=t*Math.cos(a+b*o),f.z=t*Math.sin(s+U*r)*Math.sin(a+b*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(U+M,1-b),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const b=h[p][y+1],M=h[p][y],L=h[p+1][y],U=h[p+1][y+1];(p!==0||a>0)&&d.push(b,M,U),(p!==n-1||l<Math.PI)&&d.push(M,L,U)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Be extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new W,f=new W,u=new W;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;a.push(v,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class fc extends ns{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Bt(16777215),this.specular=new Bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ec,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mn extends ns{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ec,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mp extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class yp extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const wo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class bp{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Sp=new bp;class uc{constructor(t){this.manager=t!==void 0?t:Sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}uc.DEFAULT_MATERIAL_NAME="__DEFAULT";const ys=new WeakMap;class Ep extends uc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=wo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=ys.get(a);f===void 0&&(f=[],ys.set(a,f)),f.push({onLoad:e,onError:s})}return a}const o=dr("img");function l(){h(),e&&e(this);const f=ys.get(this)||[];for(let u=0;u<f.length;u++){const d=f[u];d.onLoad&&d.onLoad(this)}ys.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),wo.remove(`image:${t}`);const u=ys.get(this)||[];for(let d=0;d<u.length;d++){const g=u[d];g.onError&&g.onError(f)}ys.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wo.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class wp extends uc{constructor(t){super(t)}load(t,e,n,s){const r=new $e,a=new Ep(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Uf extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Tp extends Uf{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const To=new pe,hh=new W,fh=new W;class Ap{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sc,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;hh.setFromMatrixPosition(t.matrixWorld),e.position.copy(hh),fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fh),e.updateMatrixWorld(),To.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(To,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(To)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Nf extends Mf{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Rp extends Ap{constructor(){super(new Nf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cp extends Uf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Rp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Pp extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function uh(i,t,e,n){const s=Ip(n);switch(e){case lf:return i*t;case Jl:return i*t/s.components*s.byteLength;case jl:return i*t/s.components*s.byteLength;case hf:return i*t*2/s.components*s.byteLength;case Ql:return i*t*2/s.components*s.byteLength;case cf:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case tc:return i*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:case el:return Math.max(i,16)*Math.max(t,8)/4;case jo:case tl:return Math.max(i,8)*Math.max(t,8)/2;case nl:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vl:case Ml:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bl:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case El:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ip(i){switch(i){case qn:case sf:return{byteLength:1,components:1};case cr:case rf:case Er:return{byteLength:2,components:1};case Kl:case Zl:return{byteLength:2,components:4};case ji:case Yl:case Gn:return{byteLength:4,components:1};case af:case of:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$l}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$l);function Ff(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lp(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){const g=f[u],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){const v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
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
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hp=`#ifdef USE_BATCHING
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
#endif`,Gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pm=`PhysicalMaterial material;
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
#endif`,Im=`struct PhysicalMaterial {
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
}`,Lm=`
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D0=`uniform sampler2D t2D;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,H0=`#define DISTANCE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`uniform float scale;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,K0=`#define LAMBERT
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
}`,Z0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
}`,j0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
}`,tg=`#define PHONG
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
}`,eg=`#define PHONG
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
}`,ng=`#define STANDARD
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
}`,ig=`#define STANDARD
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
}`,sg=`#define TOON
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
}`,rg=`#define TOON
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
}`,ag=`uniform float size;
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
}`,og=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 color;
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
}`,hg=`uniform float rotation;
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
}`,fg=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Dp,alphahash_pars_fragment:Up,alphamap_fragment:Np,alphamap_pars_fragment:Fp,alphatest_fragment:zp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:kp,batching_pars_vertex:Hp,batching_vertex:Gp,begin_vertex:Vp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:Jp,color_fragment:jp,color_pars_fragment:Qp,color_pars_vertex:tm,color_vertex:em,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:am,emissivemap_fragment:om,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:fm,envmap_common_pars_fragment:um,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:wm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:_m,fog_pars_fragment:vm,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:ym,lights_lambert_fragment:bm,lights_lambert_pars_fragment:Sm,lights_pars_begin:Em,lights_toon_fragment:Tm,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Im,lights_fragment_begin:Lm,lights_fragment_maps:Dm,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:km,map_particle_fragment:Hm,map_particle_pars_fragment:Gm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:$m,morphtarget_pars_vertex:Ym,morphtarget_vertex:Km,normal_fragment_begin:Zm,normal_fragment_maps:Jm,normal_pars_fragment:jm,normal_pars_vertex:Qm,normal_vertex:t0,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:a0,packing:o0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:h0,dithering_pars_fragment:f0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:x0,skinbase_vertex:_0,skinning_pars_vertex:v0,skinning_vertex:M0,skinnormal_vertex:y0,specularmap_fragment:b0,specularmap_pars_fragment:S0,tonemapping_fragment:E0,tonemapping_pars_fragment:w0,transmission_fragment:T0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:P0,worldpos_vertex:I0,background_vert:L0,background_frag:D0,backgroundCube_vert:U0,backgroundCube_frag:N0,cube_vert:F0,cube_frag:z0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:k0,distanceRGBA_frag:H0,equirect_vert:G0,equirect_frag:V0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:$0,meshlambert_vert:Y0,meshlambert_frag:K0,meshmatcap_vert:Z0,meshmatcap_frag:J0,meshnormal_vert:j0,meshnormal_frag:Q0,meshphong_vert:tg,meshphong_frag:eg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:ag,points_frag:og,shadow_vert:lg,shadow_frag:cg,sprite_vert:hg,sprite_frag:fg},Dt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},On={basic:{uniforms:tn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:tn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:tn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:tn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:tn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:tn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:tn([Dt.points,Dt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:tn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:tn([Dt.common,Dt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:tn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:tn([Dt.sprite,Dt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:tn([Dt.common,Dt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:tn([Dt.lights,Dt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};On.physical={uniforms:tn([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const sa={r:0,b:0,g:0},ki=new ln,ug=new pe;function dg(i,t,e,n,s,r,a){const o=new Bt(0);let l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function v(b){let M=!1;const L=g(b);L===null?p(o,l):L&&L.isColor&&(p(L,1),M=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,M){const L=g(M);L&&(L.isCubeTexture||L.mapping===Ba)?(h===void 0&&(h=new oe(new An(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Ls(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,I,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ki.copy(M.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(ki)),h.material.toneMapped=fe.getTransfer(L.colorSpace)!==xe,(f!==L||u!==L.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=L,u=L.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new oe(new $n(2,2),new Rn({name:"BackgroundMaterial",uniforms:Ls(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=fe.getTransfer(L.colorSpace)!==xe,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(f!==L||u!==L.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=L,u=L.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(sa,vf(i)),n.buffers.color.setClear(sa.r,sa.g,sa.b,M,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:v,addToRenderList:m,dispose:y}}function pg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(S,x,_,w,A){let P=!1;const F=f(w,_,x);r!==F&&(r=F,c(r.object)),P=d(S,w,_,A),P&&g(S,w,_,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,M(S,x,_,w),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function f(S,x,_){const w=_.wireframe===!0;let A=n[S.id];A===void 0&&(A={},n[S.id]=A);let P=A[x.id];P===void 0&&(P={},A[x.id]=P);let F=P[w];return F===void 0&&(F=u(l()),P[w]=F),F}function u(S){const x=[],_=[],w=[];for(let A=0;A<e;A++)x[A]=0,_[A]=0,w[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:_,attributeDivisors:w,object:S,attributes:{},index:null}}function d(S,x,_,w){const A=r.attributes,P=x.attributes;let F=0;const H=_.getAttributes();for(const N in H)if(H[N].location>=0){const j=A[N];let vt=P[N];if(vt===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),j===void 0||j.attribute!==vt||vt&&j.data!==vt.data)return!0;F++}return r.attributesNum!==F||r.index!==w}function g(S,x,_,w){const A={},P=x.attributes;let F=0;const H=_.getAttributes();for(const N in H)if(H[N].location>=0){let j=P[N];j===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(j=S.instanceColor));const vt={};vt.attribute=j,j&&j.data&&(vt.data=j.data),A[N]=vt,F++}r.attributes=A,r.attributesNum=F,r.index=w}function v(){const S=r.newAttributes;for(let x=0,_=S.length;x<_;x++)S[x]=0}function m(S){p(S,0)}function p(S,x){const _=r.newAttributes,w=r.enabledAttributes,A=r.attributeDivisors;_[S]=1,w[S]===0&&(i.enableVertexAttribArray(S),w[S]=1),A[S]!==x&&(i.vertexAttribDivisor(S,x),A[S]=x)}function y(){const S=r.newAttributes,x=r.enabledAttributes;for(let _=0,w=x.length;_<w;_++)x[_]!==S[_]&&(i.disableVertexAttribArray(_),x[_]=0)}function b(S,x,_,w,A,P,F){F===!0?i.vertexAttribIPointer(S,x,_,A,P):i.vertexAttribPointer(S,x,_,w,A,P)}function M(S,x,_,w){v();const A=w.attributes,P=_.getAttributes(),F=x.defaultAttributeValues;for(const H in P){const N=P[H];if(N.location>=0){let G=A[H];if(G===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),G!==void 0){const j=G.normalized,vt=G.itemSize,Ut=t.get(G);if(Ut===void 0)continue;const kt=Ut.buffer,jt=Ut.type,Kt=Ut.bytesPerElement,lt=jt===i.INT||jt===i.UNSIGNED_INT||G.gpuType===Yl;if(G.isInterleavedBufferAttribute){const gt=G.data,mt=gt.stride,St=G.offset;if(gt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<N.locationSize;Ct++)p(N.location+Ct,gt.meshPerAttribute);S.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ct=0;Ct<N.locationSize;Ct++)m(N.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let Ct=0;Ct<N.locationSize;Ct++)b(N.location+Ct,vt/N.locationSize,jt,j,mt*Kt,(St+vt/N.locationSize*Ct)*Kt,lt)}else{if(G.isInstancedBufferAttribute){for(let gt=0;gt<N.locationSize;gt++)p(N.location+gt,G.meshPerAttribute);S.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let gt=0;gt<N.locationSize;gt++)m(N.location+gt);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let gt=0;gt<N.locationSize;gt++)b(N.location+gt,vt/N.locationSize,jt,j,vt*Kt,vt/N.locationSize*gt*Kt,lt)}}else if(F!==void 0){const j=F[H];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(N.location,j);break;case 3:i.vertexAttrib3fv(N.location,j);break;case 4:i.vertexAttrib4fv(N.location,j);break;default:i.vertexAttrib1fv(N.location,j)}}}}y()}function L(){z();for(const S in n){const x=n[S];for(const _ in x){const w=x[_];for(const A in w)h(w[A].object),delete w[A];delete x[_]}delete n[S]}}function U(S){if(n[S.id]===void 0)return;const x=n[S.id];for(const _ in x){const w=x[_];for(const A in w)h(w[A].object),delete w[A];delete x[_]}delete n[S.id]}function I(S){for(const x in n){const _=n[x];if(_[S.id]===void 0)continue;const w=_[S.id];for(const A in w)h(w[A].object),delete w[A];delete _[S.id]}}function z(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:T,dispose:L,releaseStatesOfGeometry:U,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function mg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*u[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function gg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Un&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){const z=I===Er&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==qn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Gn&&!z)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:L,maxSamples:U}}function xg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Gi,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,b=y*4;let M=p.clippingState||null;l.value=M,M=h(g,u,b,d);for(let L=0;L!==b;++L)M[L]=e[L];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,M=d;b!==v;++b,M+=4)a.copy(f[b]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function _g(i){let t=new WeakMap;function e(a,o){return o===Ko?a.mapping=Cs:o===Zo&&(a.mapping=Ps),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ko||o===Zo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Id(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ss=4,dh=[.125,.215,.35,.446,.526,.582],qi=20,Ao=new Nf,ph=new Bt;let Ro=null,Co=0,Po=0,Io=!1;const Vi=(1+Math.sqrt(5))/2,bs=1/Vi,mh=[new W(-Vi,bs,0),new W(Vi,bs,0),new W(-bs,0,Vi),new W(bs,0,Vi),new W(0,Vi,-bs),new W(0,Vi,bs),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],vg=new W;class gh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=vg}=r;Ro=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ro,Co,Po),this._renderer.xr.enabled=Io,t.scissorTest=!1,ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ro=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:Er,format:Un,colorSpace:Is,depthBuffer:!1},s=xh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mg(r)),this._blurMaterial=yg(r,t,e)}return s}_compileMaterial(t){const e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Ao)}_sceneToCubeUV(t,e,n,s,r){const l=new Sn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(ph),f.toneMapping=Ai,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const v=new je({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new oe(new An,v);let p=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,p=!0):(v.color.copy(ph),p=!0);for(let b=0;b<6;b++){const M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));const L=this._cubeSize;ra(s,M*L,b>2?L:0,L,L),f.setRenderTarget(s),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Cs||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_h());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ra(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ao)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=mh[(s-r-1)%mh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new oe(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*qi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):qi;m>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qi}`);const p=[];let y=0;for(let I=0;I<qi;++I){const z=I/v,T=Math.exp(-z*z/2);p.push(T),I===0?y+=T:I<m&&(y+=2*T)}for(let I=0;I<p.length;I++)p[I]=p[I]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;const M=this._sizeLods[s],L=3*M*(s>b-Ss?s-b+Ss:0),U=4*(this._cubeSize-M);ra(e,L,U,3*M,2*M),l.setRenderTarget(e),l.render(f,Ao)}}function Mg(i){const t=[],e=[],n=[];let s=i;const r=i-Ss+1+dh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ss?l=dh[a-i+Ss-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*d),b=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let U=0;U<d;U++){const I=U%3*2/3-1,z=U>2?0:-1,T=[I,z,0,I+2/3,z,0,I+2/3,z+1,0,I,z,0,I+2/3,z+1,0,I,z+1,0];y.set(T,v*g*U),b.set(u,m*g*U);const S=[U,U,U,U,U,U];M.set(S,p*g*U)}const L=new Ae;L.setAttribute("position",new Te(y,v)),L.setAttribute("uv",new Te(b,m)),L.setAttribute("faceIndex",new Te(M,p)),t.push(L),s>Ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xh(i,t,e){const n=new Qi(i,t,e);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ra(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function yg(i,t,e){const n=new Float32Array(qi),s=new W(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function _h(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function vh(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function dc(){return`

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
	`}function bg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ko||l===Zo,h=l===Cs||l===Ps;if(c||h){let f=t.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new gh(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new gh(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Sg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Eg(i,t,e,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(f){const u=[],d=f.index,g=f.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let b=0,M=y.length;b<M;b+=3){const L=y[b+0],U=y[b+1],I=y[b+2];u.push(L,U,U,I,I,L)}}else if(g!==void 0){const y=g.array;v=g.version;for(let b=0,M=y.length/3-1;b<M;b+=3){const L=b+0,U=b+1,I=b+2;u.push(L,U,U,I,I,L)}}else return;const m=new(uf(u)?_f:xf)(u,1);m.version=v;const p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function wg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*a,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(u,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Tg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ag(i,t,e){const n=new WeakMap,s=new Ne;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let S=function(){z.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var d=S;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let L=o.attributes.position.count*M,U=1;L>t.maxTextureSize&&(U=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const I=new Float32Array(L*U*4*f),z=new df(I,L,U,f);z.type=Gn,z.needsUpdate=!0;const T=M*4;for(let x=0;x<f;x++){const _=p[x],w=y[x],A=b[x],P=L*U*4*x;for(let F=0;F<_.count;F++){const H=F*T;g===!0&&(s.fromBufferAttribute(_,F),I[P+H+0]=s.x,I[P+H+1]=s.y,I[P+H+2]=s.z,I[P+H+3]=0),v===!0&&(s.fromBufferAttribute(w,F),I[P+H+4]=s.x,I[P+H+5]=s.y,I[P+H+6]=s.z,I[P+H+7]=0),m===!0&&(s.fromBufferAttribute(A,F),I[P+H+8]=s.x,I[P+H+9]=s.y,I[P+H+10]=s.z,I[P+H+11]=A.itemSize===4?s.w:1)}}u={count:f,texture:z,size:new Pt(L,U)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Rg(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const zf=new $e,Mh=new Sf(1,1),Of=new df,Bf=new pd,kf=new yf,yh=[],bh=[],Sh=new Float32Array(16),Eh=new Float32Array(9),wh=new Float32Array(4);function Os(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=yh[s];if(r===void 0&&(r=new Float32Array(s),yh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ga(i,t){let e=bh[t];e===void 0&&(e=new Int32Array(t),bh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function Lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Dg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;wh.set(n),i.uniformMatrix2fv(this.addr,!1,wh),We(e,n)}}function Ug(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Eh.set(n),i.uniformMatrix3fv(this.addr,!1,Eh),We(e,n)}}function Ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Sh.set(n),i.uniformMatrix4fv(this.addr,!1,Sh),We(e,n)}}function Fg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function kg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function Gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function Vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Wg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mh.compareFunction=ff,r=Mh):r=zf,e.setTexture2D(t||r,s)}function Xg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bf,s)}function qg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||kf,s)}function $g(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Of,s)}function Yg(i){switch(i){case 5126:return Cg;case 35664:return Pg;case 35665:return Ig;case 35666:return Lg;case 35674:return Dg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return Fg;case 35667:case 35671:return zg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return kg;case 36294:return Hg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return $g}}function Kg(i,t){i.uniform1fv(this.addr,t)}function Zg(i,t){const e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function Jg(i,t){const e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function jg(i,t){const e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function Qg(i,t){const e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tx(i,t){const e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ex(i,t){const e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nx(i,t){i.uniform1iv(this.addr,t)}function ix(i,t){i.uniform2iv(this.addr,t)}function sx(i,t){i.uniform3iv(this.addr,t)}function rx(i,t){i.uniform4iv(this.addr,t)}function ax(i,t){i.uniform1uiv(this.addr,t)}function ox(i,t){i.uniform2uiv(this.addr,t)}function lx(i,t){i.uniform3uiv(this.addr,t)}function cx(i,t){i.uniform4uiv(this.addr,t)}function hx(i,t,e){const n=this.cache,s=t.length,r=Ga(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||zf,r[a])}function fx(i,t,e){const n=this.cache,s=t.length,r=Ga(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Bf,r[a])}function ux(i,t,e){const n=this.cache,s=t.length,r=Ga(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||kf,r[a])}function dx(i,t,e){const n=this.cache,s=t.length,r=Ga(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Of,r[a])}function px(i){switch(i){case 5126:return Kg;case 35664:return Zg;case 35665:return Jg;case 35666:return jg;case 35674:return Qg;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return dx}}class mx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yg(e.type)}}class gx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=px(e.type)}}class xx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Lo=/(\w+)(\])?(\[|\.)?/g;function Th(i,t){i.seq.push(t),i.map[t.id]=t}function _x(i,t,e){const n=i.name,s=n.length;for(Lo.lastIndex=0;;){const r=Lo.exec(n),a=Lo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Th(e,c===void 0?new mx(o,i,t):new gx(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new xx(o),Th(e,f)),e=f}}}class _a{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);_x(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Ah(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const vx=37297;let Mx=0;function yx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Rh=new Qt;function bx(i){fe._getMatrix(Rh,fe.workingColorSpace,i);const t=`mat3( ${Rh.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Ca:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ch(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+yx(i.getShaderSource(t),o)}else return r}function Sx(i,t){const e=bx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ex(i,t){let e;switch(t){case Vu:e="Linear";break;case Wu:e="Reinhard";break;case Xu:e="Cineon";break;case qu:e="ACESFilmic";break;case Yu:e="AgX";break;case ef:e="Neutral";break;case $u:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const aa=new W;function wx(){fe.getLuminanceCoefficients(aa);const i=aa.x.toFixed(4),t=aa.y.toFixed(4),e=aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function Ax(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zs(i){return i!==""}function Ph(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ih(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(Cx,Ix)}const Px=new Map;function Ix(i,t){let e=ee[t];if(e===void 0){const n=Px.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Il(e)}const Lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(i){return i.replace(Lx,Dx)}function Dx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ux(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===tf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function Nx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Ps:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ps&&(t="ENVMAP_MODE_REFRACTION"),t}function zx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oa:t="ENVMAP_BLENDING_MULTIPLY";break;case Hu:t="ENVMAP_BLENDING_MIX";break;case Gu:t="ENVMAP_BLENDING_ADD";break}return t}function Ox(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bx(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Ux(e),c=Nx(e),h=Fx(e),f=zx(e),u=Ox(e),d=Tx(e),g=Ax(r),v=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),p.length>0&&(p+=`
`)):(m=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),p=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?ee.tonemapping_pars_fragment:"",e.toneMapping!==Ai?Ex("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Sx("linearToOutputTexel",e.outputColorSpace),wx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),a=Il(a),a=Ph(a,e),a=Ih(a,e),o=Il(o),o=Ph(o,e),o=Ih(o,e),a=Lh(a),o=Lh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=y+m+a,M=y+p+o,L=Ah(s,s.VERTEX_SHADER,b),U=Ah(s,s.FRAGMENT_SHADER,M);s.attachShader(v,L),s.attachShader(v,U),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(x){if(i.debug.checkShaderErrors){const _=s.getProgramInfoLog(v)||"",w=s.getShaderInfoLog(L)||"",A=s.getShaderInfoLog(U)||"",P=_.trim(),F=w.trim(),H=A.trim();let N=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,U);else{const j=Ch(s,L,"vertex"),vt=Ch(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+P+`
`+j+`
`+vt)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(F===""||H==="")&&(G=!1);G&&(x.diagnostics={runnable:N,programLog:P,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(L),s.deleteShader(U),z=new _a(s,v),T=Rx(s,v)}let z;this.getUniforms=function(){return z===void 0&&I(this),z};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,vx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=U,this}let kx=0;class Hx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Gx(t),e.set(t,n)),n}}class Gx{constructor(t){this.id=kx++,this.code=t,this.usedTimes=0}}function Vx(i,t,e,n,s,r,a){const o=new mf,l=new Hx,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,S,x,_,w){const A=_.fog,P=w.geometry,F=T.isMeshStandardMaterial?_.environment:null,H=(T.isMeshStandardMaterial?e:t).get(T.envMap||F),N=H&&H.mapping===Ba?H.image.height:null,G=g[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,vt=j!==void 0?j.length:0;let Ut=0;P.morphAttributes.position!==void 0&&(Ut=1),P.morphAttributes.normal!==void 0&&(Ut=2),P.morphAttributes.color!==void 0&&(Ut=3);let kt,jt,Kt,lt;if(G){const ne=On[G];kt=ne.vertexShader,jt=ne.fragmentShader}else kt=T.vertexShader,jt=T.fragmentShader,l.update(T),Kt=l.getVertexShaderID(T),lt=l.getFragmentShaderID(T);const gt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),St=w.isInstancedMesh===!0,Ct=w.isBatchedMesh===!0,Vt=!!T.map,te=!!T.matcap,B=!!H,_t=!!T.aoMap,ft=!!T.lightMap,ut=!!T.bumpMap,ht=!!T.normalMap,D=!!T.displacementMap,$=!!T.emissiveMap,X=!!T.metalnessMap,et=!!T.roughnessMap,st=T.anisotropy>0,R=T.clearcoat>0,E=T.dispersion>0,k=T.iridescence>0,q=T.sheen>0,tt=T.transmission>0,Y=st&&!!T.anisotropyMap,Mt=R&&!!T.clearcoatMap,ct=R&&!!T.clearcoatNormalMap,J=R&&!!T.clearcoatRoughnessMap,at=k&&!!T.iridescenceMap,Q=k&&!!T.iridescenceThicknessMap,ot=q&&!!T.sheenColorMap,wt=q&&!!T.sheenRoughnessMap,At=!!T.specularMap,bt=!!T.specularColorMap,yt=!!T.specularIntensityMap,V=tt&&!!T.transmissionMap,pt=tt&&!!T.thicknessMap,dt=!!T.gradientMap,Lt=!!T.alphaMap,xt=T.alphaTest>0,rt=!!T.alphaHash,Ft=!!T.extensions;let Gt=Ai;T.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Gt=i.toneMapping);const le={shaderID:G,shaderType:T.type,shaderName:T.name,vertexShader:kt,fragmentShader:jt,defines:T.defines,customVertexShaderID:Kt,customFragmentShaderID:lt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&w._colorsTexture!==null,instancing:St,instancingColor:St&&w.instanceColor!==null,instancingMorph:St&&w.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Is,alphaToCoverage:!!T.alphaToCoverage,map:Vt,matcap:te,envMap:B,envMapMode:B&&H.mapping,envMapCubeUVHeight:N,aoMap:_t,lightMap:ft,bumpMap:ut,normalMap:ht,displacementMap:u&&D,emissiveMap:$,normalMapObjectSpace:ht&&T.normalMapType===ju,normalMapTangentSpace:ht&&T.normalMapType===ec,metalnessMap:X,roughnessMap:et,anisotropy:st,anisotropyMap:Y,clearcoat:R,clearcoatMap:Mt,clearcoatNormalMap:ct,clearcoatRoughnessMap:J,dispersion:E,iridescence:k,iridescenceMap:at,iridescenceThicknessMap:Q,sheen:q,sheenColorMap:ot,sheenRoughnessMap:wt,specularMap:At,specularColorMap:bt,specularIntensityMap:yt,transmission:tt,transmissionMap:V,thicknessMap:pt,gradientMap:dt,opaque:T.transparent===!1&&T.blending===ws&&T.alphaToCoverage===!1,alphaMap:Lt,alphaTest:xt,alphaHash:rt,combine:T.combine,mapUv:Vt&&v(T.map.channel),aoMapUv:_t&&v(T.aoMap.channel),lightMapUv:ft&&v(T.lightMap.channel),bumpMapUv:ut&&v(T.bumpMap.channel),normalMapUv:ht&&v(T.normalMap.channel),displacementMapUv:D&&v(T.displacementMap.channel),emissiveMapUv:$&&v(T.emissiveMap.channel),metalnessMapUv:X&&v(T.metalnessMap.channel),roughnessMapUv:et&&v(T.roughnessMap.channel),anisotropyMapUv:Y&&v(T.anisotropyMap.channel),clearcoatMapUv:Mt&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:ct&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:wt&&v(T.sheenRoughnessMap.channel),specularMapUv:At&&v(T.specularMap.channel),specularColorMapUv:bt&&v(T.specularColorMap.channel),specularIntensityMapUv:yt&&v(T.specularIntensityMap.channel),transmissionMapUv:V&&v(T.transmissionMap.channel),thicknessMapUv:pt&&v(T.thicknessMap.channel),alphaMapUv:Lt&&v(T.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ht||st),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!P.attributes.uv&&(Vt||Lt),fog:!!A,useFog:T.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:w.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Ut,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:Vt&&T.map.isVideoTexture===!0&&fe.getTransfer(T.map.colorSpace)===xe,decodeVideoTextureEmissive:$&&T.emissiveMap.isVideoTexture===!0&&fe.getTransfer(T.emissiveMap.colorSpace)===xe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ze,flipSided:T.side===sn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ft&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&T.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function p(T){const S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(const x in T.defines)S.push(x),S.push(T.defines[x]);return T.isRawShaderMaterial===!1&&(y(S,T),b(S,T),S.push(i.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function y(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function b(T,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),T.push(o.mask)}function M(T){const S=g[T.type];let x;if(S){const _=On[S];x=Ad.clone(_.uniforms)}else x=T.uniforms;return x}function L(T,S){let x;for(let _=0,w=h.length;_<w;_++){const A=h[_];if(A.cacheKey===S){x=A,++x.usedTimes;break}}return x===void 0&&(x=new Bx(i,S,T,r),h.push(x)),x}function U(T){if(--T.usedTimes===0){const S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function I(T){l.remove(T)}function z(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:L,releaseProgram:U,releaseShaderCache:I,programs:h,dispose:z}}function Wx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Uh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,d,g,v,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),t++,p}function o(f,u,d,g,v,m){const p=a(f,u,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,g,v,m){const p=a(f,u,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||Xx),n.length>1&&n.sort(u||Uh),s.length>1&&s.sort(u||Uh)}function h(){for(let f=t,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function qx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Nh,i.set(n,[a])):s>=r.length?(a=new Nh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function $x(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Bt};break;case"SpotLight":e={position:new W,direction:new W,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Yx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Kx=0;function Zx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jx(i){const t=new $x,e=Yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const s=new W,r=new pe,a=new pe;function o(c){let h=0,f=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,y=0,b=0,M=0,L=0,U=0,I=0;c.sort(Zx);for(let T=0,S=c.length;T<S;T++){const x=c[T],_=x.color,w=x.intensity,A=x.distance,P=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)h+=_.r*w,f+=_.g*w,u+=_.b*w;else if(x.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(x.sh.coefficients[F],w);I++}else if(x.isDirectionalLight){const F=t.get(x);if(F.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){const H=x.shadow,N=e.get(x);N.shadowIntensity=H.intensity,N.shadowBias=H.bias,N.shadowNormalBias=H.normalBias,N.shadowRadius=H.radius,N.shadowMapSize=H.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=x.shadow.matrix,y++}n.directional[d]=F,d++}else if(x.isSpotLight){const F=t.get(x);F.position.setFromMatrixPosition(x.matrixWorld),F.color.copy(_).multiplyScalar(w),F.distance=A,F.coneCos=Math.cos(x.angle),F.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),F.decay=x.decay,n.spot[v]=F;const H=x.shadow;if(x.map&&(n.spotLightMap[L]=x.map,L++,H.updateMatrices(x),x.castShadow&&U++),n.spotLightMatrix[v]=H.matrix,x.castShadow){const N=e.get(x);N.shadowIntensity=H.intensity,N.shadowBias=H.bias,N.shadowNormalBias=H.normalBias,N.shadowRadius=H.radius,N.shadowMapSize=H.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=P,M++}v++}else if(x.isRectAreaLight){const F=t.get(x);F.color.copy(_).multiplyScalar(w),F.halfWidth.set(x.width*.5,0,0),F.halfHeight.set(0,x.height*.5,0),n.rectArea[m]=F,m++}else if(x.isPointLight){const F=t.get(x);if(F.color.copy(x.color).multiplyScalar(x.intensity),F.distance=x.distance,F.decay=x.decay,x.castShadow){const H=x.shadow,N=e.get(x);N.shadowIntensity=H.intensity,N.shadowBias=H.bias,N.shadowNormalBias=H.normalBias,N.shadowRadius=H.radius,N.shadowMapSize=H.mapSize,N.shadowCameraNear=H.camera.near,N.shadowCameraFar=H.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=x.shadow.matrix,b++}n.point[g]=F,g++}else if(x.isHemisphereLight){const F=t.get(x);F.skyColor.copy(x.color).multiplyScalar(w),F.groundColor.copy(x.groundColor).multiplyScalar(w),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const z=n.hash;(z.directionalLength!==d||z.pointLength!==g||z.spotLength!==v||z.rectAreaLength!==m||z.hemiLength!==p||z.numDirectionalShadows!==y||z.numPointShadows!==b||z.numSpotShadows!==M||z.numSpotMaps!==L||z.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+L-U,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=I,z.directionalLength=d,z.pointLength=g,z.spotLength=v,z.rectAreaLength=m,z.hemiLength=p,z.numDirectionalShadows=y,z.numPointShadows=b,z.numSpotShadows=M,z.numSpotMaps=L,z.numLightProbes=I,n.version=Kx++)}function l(c,h){let f=0,u=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const b=c[p];if(b.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(b.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(b.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Fh(i){const t=new Jx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function jx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Fh(i),t.set(s,[o])):r>=a.length?(o=new Fh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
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
}`;function e1(i,t,e){let n=new sc;const s=new Pt,r=new Pt,a=new Ne,o=new Mp({depthPacking:Ju}),l=new yp,c={},h=e.maxTextureSize,f={[Ci]:sn,[sn]:Ci,[Ze]:Ze},u=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Qx,fragmentShader:t1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ae;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new oe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qh;let p=this.type;this.render=function(U,I,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||U.length===0)return;const T=i.getRenderTarget(),S=i.getActiveCubeFace(),x=i.getActiveMipmapLevel(),_=i.state;_.setBlending(Ti),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);const w=p!==ii&&this.type===ii,A=p===ii&&this.type!==ii;for(let P=0,F=U.length;P<F;P++){const H=U[P],N=H.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const G=N.getFrameExtents();if(s.multiply(G),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,N.mapSize.y=r.y)),N.map===null||w===!0||A===!0){const vt=this.type!==ii?{minFilter:xn,magFilter:xn}:{};N.map!==null&&N.map.dispose(),N.map=new Qi(s.x,s.y,vt),N.map.texture.name=H.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const j=N.getViewportCount();for(let vt=0;vt<j;vt++){const Ut=N.getViewport(vt);a.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),_.viewport(a),N.updateMatrices(H,vt),n=N.getFrustum(),M(I,z,N.camera,H,this.type)}N.isPointLightShadow!==!0&&this.type===ii&&y(N,z),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,S,x)};function y(U,I){const z=t.update(v);u.defines.VSM_SAMPLES!==U.blurSamples&&(u.defines.VSM_SAMPLES=U.blurSamples,d.defines.VSM_SAMPLES=U.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Qi(s.x,s.y)),u.uniforms.shadow_pass.value=U.map.texture,u.uniforms.resolution.value=U.mapSize,u.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(I,null,z,u,v,null),d.uniforms.shadow_pass.value=U.mapPass.texture,d.uniforms.resolution.value=U.mapSize,d.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(I,null,z,d,v,null)}function b(U,I,z,T){let S=null;const x=z.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(x!==void 0)S=x;else if(S=z.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const _=S.uuid,w=I.uuid;let A=c[_];A===void 0&&(A={},c[_]=A);let P=A[w];P===void 0&&(P=S.clone(),A[w]=P,I.addEventListener("dispose",L)),S=P}if(S.visible=I.visible,S.wireframe=I.wireframe,T===ii?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:f[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,z.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const _=i.properties.get(S);_.light=z}return S}function M(U,I,z,T,S){if(U.visible===!1)return;if(U.layers.test(I.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&S===ii)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,U.matrixWorld);const w=t.update(U),A=U.material;if(Array.isArray(A)){const P=w.groups;for(let F=0,H=P.length;F<H;F++){const N=P[F],G=A[N.materialIndex];if(G&&G.visible){const j=b(U,G,T,S);U.onBeforeShadow(i,U,I,z,w,j,N),i.renderBufferDirect(z,null,w,j,U,N),U.onAfterShadow(i,U,I,z,w,j,N)}}}else if(A.visible){const P=b(U,A,T,S);U.onBeforeShadow(i,U,I,z,w,P,null),i.renderBufferDirect(z,null,w,P,U,null),U.onAfterShadow(i,U,I,z,w,P,null)}}const _=U.children;for(let w=0,A=_.length;w<A;w++)M(_[w],I,z,T,S)}function L(U){U.target.removeEventListener("dispose",L);for(const z in c){const T=c[z],S=U.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}const n1={[Go]:Vo,[Wo]:$o,[Xo]:Yo,[Rs]:qo,[Vo]:Go,[$o]:Wo,[Yo]:Xo,[qo]:Rs};function i1(i,t){function e(){let V=!1;const pt=new Ne;let dt=null;const Lt=new Ne(0,0,0,0);return{setMask:function(xt){dt!==xt&&!V&&(i.colorMask(xt,xt,xt,xt),dt=xt)},setLocked:function(xt){V=xt},setClear:function(xt,rt,Ft,Gt,le){le===!0&&(xt*=Gt,rt*=Gt,Ft*=Gt),pt.set(xt,rt,Ft,Gt),Lt.equals(pt)===!1&&(i.clearColor(xt,rt,Ft,Gt),Lt.copy(pt))},reset:function(){V=!1,dt=null,Lt.set(-1,0,0,0)}}}function n(){let V=!1,pt=!1,dt=null,Lt=null,xt=null;return{setReversed:function(rt){if(pt!==rt){const Ft=t.get("EXT_clip_control");rt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),pt=rt;const Gt=xt;xt=null,this.setClear(Gt)}},getReversed:function(){return pt},setTest:function(rt){rt?gt(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(rt){dt!==rt&&!V&&(i.depthMask(rt),dt=rt)},setFunc:function(rt){if(pt&&(rt=n1[rt]),Lt!==rt){switch(rt){case Go:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case qo:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case Yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=rt}},setLocked:function(rt){V=rt},setClear:function(rt){xt!==rt&&(pt&&(rt=1-rt),i.clearDepth(rt),xt=rt)},reset:function(){V=!1,dt=null,Lt=null,xt=null,pt=!1}}}function s(){let V=!1,pt=null,dt=null,Lt=null,xt=null,rt=null,Ft=null,Gt=null,le=null;return{setTest:function(ne){V||(ne?gt(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(ne){pt!==ne&&!V&&(i.stencilMask(ne),pt=ne)},setFunc:function(ne,_n,Le){(dt!==ne||Lt!==_n||xt!==Le)&&(i.stencilFunc(ne,_n,Le),dt=ne,Lt=_n,xt=Le)},setOp:function(ne,_n,Le){(rt!==ne||Ft!==_n||Gt!==Le)&&(i.stencilOp(ne,_n,Le),rt=ne,Ft=_n,Gt=Le)},setLocked:function(ne){V=ne},setClear:function(ne){le!==ne&&(i.clearStencil(ne),le=ne)},reset:function(){V=!1,pt=null,dt=null,Lt=null,xt=null,rt=null,Ft=null,Gt=null,le=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,b=null,M=null,L=null,U=null,I=new Bt(0,0,0),z=0,T=!1,S=null,x=null,_=null,w=null,A=null;const P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,H=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(N)[1]),F=H>=1):N.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),F=H>=2);let G=null,j={};const vt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),kt=new Ne().fromArray(vt),jt=new Ne().fromArray(Ut);function Kt(V,pt,dt,Lt){const xt=new Uint8Array(4),rt=i.createTexture();i.bindTexture(V,rt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<dt;Ft++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(pt+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return rt}const lt={};lt[i.TEXTURE_2D]=Kt(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=Kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=Kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=Kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),a.setFunc(Rs),ut(!1),ht(Ic),gt(i.CULL_FACE),_t(Ti);function gt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function mt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function St(V,pt){return f[V]!==pt?(i.bindFramebuffer(V,pt),f[V]=pt,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=pt),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function Ct(V,pt){let dt=d,Lt=!1;if(V){dt=u.get(pt),dt===void 0&&(dt=[],u.set(pt,dt));const xt=V.textures;if(dt.length!==xt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,Ft=xt.length;rt<Ft;rt++)dt[rt]=i.COLOR_ATTACHMENT0+rt;dt.length=xt.length,Lt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(dt)}function Vt(V){return g!==V?(i.useProgram(V),g=V,!0):!1}const te={[Xi]:i.FUNC_ADD,[Eu]:i.FUNC_SUBTRACT,[wu]:i.FUNC_REVERSE_SUBTRACT};te[Tu]=i.MIN,te[Au]=i.MAX;const B={[Ru]:i.ZERO,[Cu]:i.ONE,[Pu]:i.SRC_COLOR,[ko]:i.SRC_ALPHA,[Fu]:i.SRC_ALPHA_SATURATE,[Uu]:i.DST_COLOR,[Lu]:i.DST_ALPHA,[Iu]:i.ONE_MINUS_SRC_COLOR,[Ho]:i.ONE_MINUS_SRC_ALPHA,[Nu]:i.ONE_MINUS_DST_COLOR,[Du]:i.ONE_MINUS_DST_ALPHA,[zu]:i.CONSTANT_COLOR,[Ou]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[ku]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(V,pt,dt,Lt,xt,rt,Ft,Gt,le,ne){if(V===Ti){v===!0&&(mt(i.BLEND),v=!1);return}if(v===!1&&(gt(i.BLEND),v=!0),V!==Su){if(V!==m||ne!==T){if((p!==Xi||M!==Xi)&&(i.blendEquation(i.FUNC_ADD),p=Xi,M=Xi),ne)switch(V){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bo:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,b=null,L=null,U=null,I.set(0,0,0),z=0,m=V,T=ne}return}xt=xt||pt,rt=rt||dt,Ft=Ft||Lt,(pt!==p||xt!==M)&&(i.blendEquationSeparate(te[pt],te[xt]),p=pt,M=xt),(dt!==y||Lt!==b||rt!==L||Ft!==U)&&(i.blendFuncSeparate(B[dt],B[Lt],B[rt],B[Ft]),y=dt,b=Lt,L=rt,U=Ft),(Gt.equals(I)===!1||le!==z)&&(i.blendColor(Gt.r,Gt.g,Gt.b,le),I.copy(Gt),z=le),m=V,T=!1}function ft(V,pt){V.side===Ze?mt(i.CULL_FACE):gt(i.CULL_FACE);let dt=V.side===sn;pt&&(dt=!dt),ut(dt),V.blending===ws&&V.transparent===!1?_t(Ti):_t(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);const Lt=V.stencilWrite;o.setTest(Lt),Lt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),$(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(V){S!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),S=V)}function ht(V){V!==yu?(gt(i.CULL_FACE),V!==x&&(V===Ic?i.cullFace(i.BACK):V===bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),x=V}function D(V){V!==_&&(F&&i.lineWidth(V),_=V)}function $(V,pt,dt){V?(gt(i.POLYGON_OFFSET_FILL),(w!==pt||A!==dt)&&(i.polygonOffset(pt,dt),w=pt,A=dt)):mt(i.POLYGON_OFFSET_FILL)}function X(V){V?gt(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function et(V){V===void 0&&(V=i.TEXTURE0+P-1),G!==V&&(i.activeTexture(V),G=V)}function st(V,pt,dt){dt===void 0&&(G===null?dt=i.TEXTURE0+P-1:dt=G);let Lt=j[dt];Lt===void 0&&(Lt={type:void 0,texture:void 0},j[dt]=Lt),(Lt.type!==V||Lt.texture!==pt)&&(G!==dt&&(i.activeTexture(dt),G=dt),i.bindTexture(V,pt||lt[V]),Lt.type=V,Lt.texture=pt)}function R(){const V=j[G];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function tt(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ot(V){kt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),kt.copy(V))}function wt(V){jt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),jt.copy(V))}function At(V,pt){let dt=c.get(pt);dt===void 0&&(dt=new WeakMap,c.set(pt,dt));let Lt=dt.get(V);Lt===void 0&&(Lt=i.getUniformBlockIndex(pt,V.name),dt.set(V,Lt))}function bt(V,pt){const Lt=c.get(pt).get(V);l.get(pt)!==Lt&&(i.uniformBlockBinding(pt,Lt,V.__bindingPointIndex),l.set(pt,Lt))}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,j={},f={},u=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,b=null,M=null,L=null,U=null,I=new Bt(0,0,0),z=0,T=!1,S=null,x=null,_=null,w=null,A=null,kt.set(0,0,i.canvas.width,i.canvas.height),jt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:mt,bindFramebuffer:St,drawBuffers:Ct,useProgram:Vt,setBlending:_t,setMaterial:ft,setFlipSided:ut,setCullFace:ht,setLineWidth:D,setPolygonOffset:$,setScissorTest:X,activeTexture:et,bindTexture:st,unbindTexture:R,compressedTexImage2D:E,compressedTexImage3D:k,texImage2D:at,texImage3D:Q,updateUBOMapping:At,uniformBlockBinding:bt,texStorage2D:ct,texStorage3D:J,texSubImage2D:q,texSubImage3D:tt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Mt,scissor:ot,viewport:wt,reset:yt}}function s1(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return d?new OffscreenCanvas(R,E):dr("canvas")}function v(R,E,k){let q=1;const tt=st(R);if((tt.width>k||tt.height>k)&&(q=k/Math.max(tt.width,tt.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Y=Math.floor(q*tt.width),Mt=Math.floor(q*tt.height);f===void 0&&(f=g(Y,Mt));const ct=E?g(Y,Mt):f;return ct.width=Y,ct.height=Mt,ct.getContext("2d").drawImage(R,0,0,Y,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+Mt+")."),ct}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,E,k,q,tt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=E;if(E===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8)),E===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),E===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8)),E===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),E===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),E===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),E===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),E===i.RGBA){const Mt=tt?Ca:fe.getTransfer(q);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=Mt===xe?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(R,E){let k;return R?E===null||E===ji||E===hr?k=i.DEPTH24_STENCIL8:E===Gn?k=i.DEPTH32F_STENCIL8:E===cr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ji||E===hr?k=i.DEPTH_COMPONENT24:E===Gn?k=i.DEPTH_COMPONENT32F:E===cr&&(k=i.DEPTH_COMPONENT16),k}function L(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==xn&&R.minFilter!==Hn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function U(R){const E=R.target;E.removeEventListener("dispose",U),z(E),E.isVideoTexture&&h.delete(E)}function I(R){const E=R.target;E.removeEventListener("dispose",I),S(E)}function z(R){const E=n.get(R);if(E.__webglInit===void 0)return;const k=R.source,q=u.get(k);if(q){const tt=q[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&T(R),Object.keys(q).length===0&&u.delete(k)}n.remove(R)}function T(R){const E=n.get(R);i.deleteTexture(E.__webglTexture);const k=R.source,q=u.get(k);delete q[E.__cacheKey],a.memory.textures--}function S(R){const E=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let tt=0;tt<E.__webglFramebuffer[q].length;tt++)i.deleteFramebuffer(E.__webglFramebuffer[q][tt]);else i.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)i.deleteFramebuffer(E.__webglFramebuffer[q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const k=R.textures;for(let q=0,tt=k.length;q<tt;q++){const Y=n.get(k[q]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(k[q])}n.remove(R)}let x=0;function _(){x=0}function w(){const R=x;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),x+=1,R}function A(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function P(R,E){const k=n.get(R);if(R.isVideoTexture&&X(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){const q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(k,R,E);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+E)}function F(R,E){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){lt(k,R,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+E)}function H(R,E){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){lt(k,R,E);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+E)}function N(R,E){const k=n.get(R);if(R.version>0&&k.__version!==R.version){gt(k,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+E)}const G={[Ra]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[Jo]:i.MIRRORED_REPEAT},j={[xn]:i.NEAREST,[Ku]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},vt={[Qu]:i.NEVER,[rd]:i.ALWAYS,[td]:i.LESS,[ff]:i.LEQUAL,[ed]:i.EQUAL,[sd]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function Ut(R,E){if(E.type===Gn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Hn||E.magFilter===Za||E.magFilter===Ur||E.magFilter===Ki||E.minFilter===Hn||E.minFilter===Za||E.minFilter===Ur||E.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,G[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,G[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,G[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,j[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,j[E.minFilter]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,vt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===xn||E.minFilter!==Ur&&E.minFilter!==Ki||E.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function kt(R,E){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",U));const q=E.source;let tt=u.get(q);tt===void 0&&(tt={},u.set(q,tt));const Y=A(E);if(Y!==R.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),tt[Y].usedTimes++;const Mt=tt[R.__cacheKey];Mt!==void 0&&(tt[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&T(E)),R.__cacheKey=Y,R.__webglTexture=tt[Y].texture}return k}function jt(R,E,k){return Math.floor(Math.floor(R/k)/E)}function Kt(R,E,k,q){const Y=R.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,k,q,E.data);else{Y.sort((Q,ot)=>Q.start-ot.start);let Mt=0;for(let Q=1;Q<Y.length;Q++){const ot=Y[Mt],wt=Y[Q],At=ot.start+ot.count,bt=jt(wt.start,E.width,4),yt=jt(ot.start,E.width,4);wt.start<=At+1&&bt===yt&&jt(wt.start+wt.count-1,E.width,4)===bt?ot.count=Math.max(ot.count,wt.start+wt.count-ot.start):(++Mt,Y[Mt]=wt)}Y.length=Mt+1;const ct=i.getParameter(i.UNPACK_ROW_LENGTH),J=i.getParameter(i.UNPACK_SKIP_PIXELS),at=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Q=0,ot=Y.length;Q<ot;Q++){const wt=Y[Q],At=Math.floor(wt.start/4),bt=Math.ceil(wt.count/4),yt=At%E.width,V=Math.floor(At/E.width),pt=bt,dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,yt,V,pt,dt,k,q,E.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,J),i.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function lt(R,E,k){let q=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=i.TEXTURE_3D);const tt=kt(R,E),Y=E.source;e.bindTexture(q,R.__webglTexture,i.TEXTURE0+k);const Mt=n.get(Y);if(Y.version!==Mt.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);const ct=fe.getPrimaries(fe.workingColorSpace),J=E.colorSpace===ri?null:fe.getPrimaries(E.colorSpace),at=E.colorSpace===ri||ct===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Q=v(E.image,!1,s.maxTextureSize);Q=et(E,Q);const ot=r.convert(E.format,E.colorSpace),wt=r.convert(E.type);let At=b(E.internalFormat,ot,wt,E.colorSpace,E.isVideoTexture);Ut(q,E);let bt;const yt=E.mipmaps,V=E.isVideoTexture!==!0,pt=Mt.__version===void 0||tt===!0,dt=Y.dataReady,Lt=L(E,Q);if(E.isDepthTexture)At=M(E.format===ur,E.type),pt&&(V?e.texStorage2D(i.TEXTURE_2D,1,At,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,At,Q.width,Q.height,0,ot,wt,null));else if(E.isDataTexture)if(yt.length>0){V&&pt&&e.texStorage2D(i.TEXTURE_2D,Lt,At,yt[0].width,yt[0].height);for(let xt=0,rt=yt.length;xt<rt;xt++)bt=yt[xt],V?dt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,bt.width,bt.height,ot,wt,bt.data):e.texImage2D(i.TEXTURE_2D,xt,At,bt.width,bt.height,0,ot,wt,bt.data);E.generateMipmaps=!1}else V?(pt&&e.texStorage2D(i.TEXTURE_2D,Lt,At,Q.width,Q.height),dt&&Kt(E,Q,ot,wt)):e.texImage2D(i.TEXTURE_2D,0,At,Q.width,Q.height,0,ot,wt,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){V&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,At,yt[0].width,yt[0].height,Q.depth);for(let xt=0,rt=yt.length;xt<rt;xt++)if(bt=yt[xt],E.format!==Un)if(ot!==null)if(V){if(dt)if(E.layerUpdates.size>0){const Ft=uh(bt.width,bt.height,E.format,E.type);for(const Gt of E.layerUpdates){const le=bt.data.subarray(Gt*Ft/bt.data.BYTES_PER_ELEMENT,(Gt+1)*Ft/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Gt,bt.width,bt.height,1,ot,le)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,bt.width,bt.height,Q.depth,ot,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,At,bt.width,bt.height,Q.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,bt.width,bt.height,Q.depth,ot,wt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,At,bt.width,bt.height,Q.depth,0,ot,wt,bt.data)}else{V&&pt&&e.texStorage2D(i.TEXTURE_2D,Lt,At,yt[0].width,yt[0].height);for(let xt=0,rt=yt.length;xt<rt;xt++)bt=yt[xt],E.format!==Un?ot!==null?V?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,bt.width,bt.height,ot,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,At,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?dt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,bt.width,bt.height,ot,wt,bt.data):e.texImage2D(i.TEXTURE_2D,xt,At,bt.width,bt.height,0,ot,wt,bt.data)}else if(E.isDataArrayTexture)if(V){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,At,Q.width,Q.height,Q.depth),dt)if(E.layerUpdates.size>0){const xt=uh(Q.width,Q.height,E.format,E.type);for(const rt of E.layerUpdates){const Ft=Q.data.subarray(rt*xt/Q.data.BYTES_PER_ELEMENT,(rt+1)*xt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,Q.width,Q.height,1,ot,wt,Ft)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ot,wt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,Q.width,Q.height,Q.depth,0,ot,wt,Q.data);else if(E.isData3DTexture)V?(pt&&e.texStorage3D(i.TEXTURE_3D,Lt,At,Q.width,Q.height,Q.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ot,wt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,At,Q.width,Q.height,Q.depth,0,ot,wt,Q.data);else if(E.isFramebufferTexture){if(pt)if(V)e.texStorage2D(i.TEXTURE_2D,Lt,At,Q.width,Q.height);else{let xt=Q.width,rt=Q.height;for(let Ft=0;Ft<Lt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,At,xt,rt,0,ot,wt,null),xt>>=1,rt>>=1}}else if(yt.length>0){if(V&&pt){const xt=st(yt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,At,xt.width,xt.height)}for(let xt=0,rt=yt.length;xt<rt;xt++)bt=yt[xt],V?dt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,ot,wt,bt):e.texImage2D(i.TEXTURE_2D,xt,At,ot,wt,bt);E.generateMipmaps=!1}else if(V){if(pt){const xt=st(Q);e.texStorage2D(i.TEXTURE_2D,Lt,At,xt.width,xt.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,wt,Q)}else e.texImage2D(i.TEXTURE_2D,0,At,ot,wt,Q);m(E)&&p(q),Mt.__version=Y.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function gt(R,E,k){if(E.image.length!==6)return;const q=kt(R,E),tt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);const Y=n.get(tt);if(tt.version!==Y.__version||q===!0){e.activeTexture(i.TEXTURE0+k);const Mt=fe.getPrimaries(fe.workingColorSpace),ct=E.colorSpace===ri?null:fe.getPrimaries(E.colorSpace),J=E.colorSpace===ri||Mt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const at=E.isCompressedTexture||E.image[0].isCompressedTexture,Q=E.image[0]&&E.image[0].isDataTexture,ot=[];for(let rt=0;rt<6;rt++)!at&&!Q?ot[rt]=v(E.image[rt],!0,s.maxCubemapSize):ot[rt]=Q?E.image[rt].image:E.image[rt],ot[rt]=et(E,ot[rt]);const wt=ot[0],At=r.convert(E.format,E.colorSpace),bt=r.convert(E.type),yt=b(E.internalFormat,At,bt,E.colorSpace),V=E.isVideoTexture!==!0,pt=Y.__version===void 0||q===!0,dt=tt.dataReady;let Lt=L(E,wt);Ut(i.TEXTURE_CUBE_MAP,E);let xt;if(at){V&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,yt,wt.width,wt.height);for(let rt=0;rt<6;rt++){xt=ot[rt].mipmaps;for(let Ft=0;Ft<xt.length;Ft++){const Gt=xt[Ft];E.format!==Un?At!==null?V?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,0,0,Gt.width,Gt.height,At,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,yt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,0,0,Gt.width,Gt.height,At,bt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,yt,Gt.width,Gt.height,0,At,bt,Gt.data)}}}else{if(xt=E.mipmaps,V&&pt){xt.length>0&&Lt++;const rt=st(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,yt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Q){V?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,ot[rt].width,ot[rt].height,At,bt,ot[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,yt,ot[rt].width,ot[rt].height,0,At,bt,ot[rt].data);for(let Ft=0;Ft<xt.length;Ft++){const le=xt[Ft].image[rt].image;V?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,0,0,le.width,le.height,At,bt,le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,yt,le.width,le.height,0,At,bt,le.data)}}else{V?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,At,bt,ot[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,yt,At,bt,ot[rt]);for(let Ft=0;Ft<xt.length;Ft++){const Gt=xt[Ft];V?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,0,0,At,bt,Gt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,yt,At,bt,Gt.image[rt])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),Y.__version=tt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function mt(R,E,k,q,tt,Y){const Mt=r.convert(k.format,k.colorSpace),ct=r.convert(k.type),J=b(k.internalFormat,Mt,ct,k.colorSpace),at=n.get(E),Q=n.get(k);if(Q.__renderTarget=E,!at.__hasExternalTextures){const ot=Math.max(1,E.width>>Y),wt=Math.max(1,E.height>>Y);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,J,ot,wt,E.depth,0,Mt,ct,null):e.texImage2D(tt,Y,J,ot,wt,0,Mt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),$(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,tt,Q.__webglTexture,0,D(E)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,tt,Q.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(R,E,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){const q=E.depthTexture,tt=q&&q.isDepthTexture?q.type:null,Y=M(E.stencilBuffer,tt),Mt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=D(E);$(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,Y,E.width,E.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,Y,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Y,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,R)}else{const q=E.textures;for(let tt=0;tt<q.length;tt++){const Y=q[tt],Mt=r.convert(Y.format,Y.colorSpace),ct=r.convert(Y.type),J=b(Y.internalFormat,Mt,ct,Y.colorSpace),at=D(E);k&&$(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,J,E.width,E.height):$(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,J,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,J,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(E.depthTexture);q.__renderTarget=E,(!q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),P(E.depthTexture,0);const tt=q.__webglTexture,Y=D(E);if(E.depthTexture.format===fr)$(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(E.depthTexture.format===ur)$(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Vt(R){const E=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const q=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){const tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",tt)};q.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=q}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const q=R.texture.mipmaps;q&&q.length>0?Ct(E.__webglFramebuffer[0],R):Ct(E.__webglFramebuffer,R)}else if(k){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=i.createRenderbuffer(),St(E.__webglDepthbuffer[q],R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}else{const q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),St(E.__webglDepthbuffer,R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(R,E,k){const q=n.get(R);E!==void 0&&mt(q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Vt(R)}function B(R){const E=R.texture,k=n.get(R),q=n.get(E);R.addEventListener("dispose",I);const tt=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Mt=tt.length>1;if(Mt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=E.version,a.memory.textures++),Y){k.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer[ct]=[];for(let J=0;J<E.mipmaps.length;J++)k.__webglFramebuffer[ct][J]=i.createFramebuffer()}else k.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer=[];for(let ct=0;ct<E.mipmaps.length;ct++)k.__webglFramebuffer[ct]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ct=0,J=tt.length;ct<J;ct++){const at=n.get(tt[ct]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&$(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){const J=tt[ct];k.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ct]);const at=r.convert(J.format,J.colorSpace),Q=r.convert(J.type),ot=b(J.internalFormat,at,Q,J.colorSpace,R.isXRRenderTarget===!0),wt=D(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,ot,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,k.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),St(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,E);for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)mt(k.__webglFramebuffer[ct][J],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,J);else mt(k.__webglFramebuffer[ct],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ct=0,J=tt.length;ct<J;ct++){const at=tt[ct],Q=n.get(at);let ot=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,Q.__webglTexture),Ut(ot,at),mt(k.__webglFramebuffer,R,at,i.COLOR_ATTACHMENT0+ct,ot,0),m(at)&&p(ot)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ct=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,q.__webglTexture),Ut(ct,E),E.mipmaps&&E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)mt(k.__webglFramebuffer[J],R,E,i.COLOR_ATTACHMENT0,ct,J);else mt(k.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,ct,0);m(E)&&p(ct),e.unbindTexture()}R.depthBuffer&&Vt(R)}function _t(R){const E=R.textures;for(let k=0,q=E.length;k<q;k++){const tt=E[k];if(m(tt)){const Y=y(R),Mt=n.get(tt).__webglTexture;e.bindTexture(Y,Mt),p(Y),e.unbindTexture()}}}const ft=[],ut=[];function ht(R){if(R.samples>0){if($(R)===!1){const E=R.textures,k=R.width,q=R.height;let tt=i.COLOR_BUFFER_BIT;const Y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(R),ct=E.length>1;if(ct)for(let at=0;at<E.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);const J=R.texture.mipmaps;J&&J.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let at=0;at<E.length;at++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[at]);const Q=n.get(E[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,k,q,0,0,k,q,tt,i.NEAREST),l===!0&&(ft.length=0,ut.length=0,ft.push(i.COLOR_ATTACHMENT0+at),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ft.push(Y),ut.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let at=0;at<E.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[at]);const Q=n.get(E[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function D(R){return Math.min(s.maxSamples,R.samples)}function $(R){const E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function X(R){const E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function et(R,E){const k=R.colorSpace,q=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Is&&k!==ri&&(fe.getTransfer(k)===xe?(q!==Un||tt!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),E}function st(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=w,this.resetTextureUnits=_,this.setTexture2D=P,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=N,this.rebindTextures=te,this.setupRenderTarget=B,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=$}function r1(i,t){function e(n,s=ri){let r;const a=fe.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===af)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===of)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sf)return i.BYTE;if(n===rf)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Er)return i.HALF_FLOAT;if(n===lf)return i.ALPHA;if(n===cf)return i.RGB;if(n===Un)return i.RGBA;if(n===fr)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===hf)return i.RG;if(n===Ql)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===Qo||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===fl||n===ul||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===Ml||n===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===Sl||n===El||n===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const a1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o1=`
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

}`;class l1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ef(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Rn({vertexShader:a1,fragmentShader:o1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c1 extends Fs{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new l1,p={},y=e.getContextAttributes();let b=null,M=null;const L=[],U=[],I=new Pt;let z=null;const T=new Sn;T.viewport=new Ne;const S=new Sn;S.viewport=new Ne;const x=[T,S],_=new Pp;let w=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let gt=L[lt];return gt===void 0&&(gt=new Mo,L[lt]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(lt){let gt=L[lt];return gt===void 0&&(gt=new Mo,L[lt]=gt),gt.getGripSpace()},this.getHand=function(lt){let gt=L[lt];return gt===void 0&&(gt=new Mo,L[lt]=gt),gt.getHandSpace()};function P(lt){const gt=U.indexOf(lt.inputSource);if(gt===-1)return;const mt=L[gt];mt!==void 0&&(mt.update(lt.inputSource,lt.frame,c||a),mt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function F(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let lt=0;lt<L.length;lt++){const gt=U[lt];gt!==null&&(U[lt]=null,L[lt].disconnect(gt))}w=null,A=null,m.reset();for(const lt in p)delete p[lt];t.setRenderTarget(b),d=null,u=null,f=null,s=null,M=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(z),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){o=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(lt){c=lt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),z=t.getPixelRatio(),t.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,St=null,Ct=null;y.depth&&(Ct=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=y.stencil?ur:fr,St=y.stencil?hr:ji);const Vt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Qi(u.textureWidth,u.textureHeight,{format:Un,type:qn,depthTexture:new Sf(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Qi(d.framebufferWidth,d.framebufferHeight,{format:Un,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(lt){for(let gt=0;gt<lt.removed.length;gt++){const mt=lt.removed[gt],St=U.indexOf(mt);St>=0&&(U[St]=null,L[St].disconnect(mt))}for(let gt=0;gt<lt.added.length;gt++){const mt=lt.added[gt];let St=U.indexOf(mt);if(St===-1){for(let Vt=0;Vt<L.length;Vt++)if(Vt>=U.length){U.push(mt),St=Vt;break}else if(U[Vt]===null){U[Vt]=mt,St=Vt;break}if(St===-1)break}const Ct=L[St];Ct&&Ct.connect(mt)}}const N=new W,G=new W;function j(lt,gt,mt){N.setFromMatrixPosition(gt.matrixWorld),G.setFromMatrixPosition(mt.matrixWorld);const St=N.distanceTo(G),Ct=gt.projectionMatrix.elements,Vt=mt.projectionMatrix.elements,te=Ct[14]/(Ct[10]-1),B=Ct[14]/(Ct[10]+1),_t=(Ct[9]+1)/Ct[5],ft=(Ct[9]-1)/Ct[5],ut=(Ct[8]-1)/Ct[0],ht=(Vt[8]+1)/Vt[0],D=te*ut,$=te*ht,X=St/(-ut+ht),et=X*-ut;if(gt.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(et),lt.translateZ(X),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),Ct[10]===-1)lt.projectionMatrix.copy(gt.projectionMatrix),lt.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{const st=te+X,R=B+X,E=D-et,k=$+(St-et),q=_t*B/R*st,tt=ft*B/R*st;lt.projectionMatrix.makePerspective(E,k,q,tt,st,R),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function vt(lt,gt){gt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(gt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let gt=lt.near,mt=lt.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),_.near=S.near=T.near=gt,_.far=S.far=T.far=mt,(w!==_.near||A!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),w=_.near,A=_.far),_.layers.mask=lt.layers.mask|6,T.layers.mask=_.layers.mask&3,S.layers.mask=_.layers.mask&5;const St=lt.parent,Ct=_.cameras;vt(_,St);for(let Vt=0;Vt<Ct.length;Vt++)vt(Ct[Vt],St);Ct.length===2?j(_,T,S):_.projectionMatrix.copy(T.projectionMatrix),Ut(lt,_,St)};function Ut(lt,gt,mt){mt===null?lt.matrix.copy(gt.matrixWorld):(lt.matrix.copy(mt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(gt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(gt.projectionMatrix),lt.projectionMatrixInverse.copy(gt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Tl*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(lt){l=lt,u!==null&&(u.fixedFoveation=lt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=lt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(_)},this.getCameraTexture=function(lt){return p[lt]};let kt=null;function jt(lt,gt){if(h=gt.getViewerPose(c||a),g=gt,h!==null){const mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let St=!1;mt.length!==_.cameras.length&&(_.cameras.length=0,St=!0);for(let B=0;B<mt.length;B++){const _t=mt[B];let ft=null;if(d!==null)ft=d.getViewport(_t);else{const ht=f.getViewSubImage(u,_t);ft=ht.viewport,B===0&&(t.setRenderTargetTextures(M,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(M))}let ut=x[B];ut===void 0&&(ut=new Sn,ut.layers.enable(B),ut.viewport=new Ne,x[B]=ut),ut.matrix.fromArray(_t.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(_t.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ft.x,ft.y,ft.width,ft.height),B===0&&(_.matrix.copy(ut.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),St===!0&&_.cameras.push(ut)}const Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const B=f.getDepthInformation(mt[0]);B&&B.isValid&&B.texture&&m.init(B,s.renderState)}if(Ct&&Ct.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let B=0;B<mt.length;B++){const _t=mt[B].camera;if(_t){let ft=p[_t];ft||(ft=new Ef,p[_t]=ft);const ut=f.getCameraImage(_t);ft.sourceTexture=ut}}}}for(let mt=0;mt<L.length;mt++){const St=U[mt],Ct=L[mt];St!==null&&Ct!==void 0&&Ct.update(St,gt,c||a)}kt&&kt(lt,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),g=null}const Kt=new Ff;Kt.setAnimationLoop(jt),this.setAnimationLoop=function(lt){kt=lt},this.dispose=function(){}}}const Hi=new ln,h1=new pe;function f1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,vf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),b=y.envMap,M=y.envMapRotation;b&&(m.envMap.value=b,Hi.copy(M),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(Hi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u1(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const M=b.program;n.uniformBlockBinding(y,M)}function c(y,b){let M=s[y.id];M===void 0&&(g(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",m));const L=b.program;n.updateUBOMapping(y,L);const U=t.render.frame;r[y.id]!==U&&(u(y),r[y.id]=U)}function h(y){const b=f();y.__bindingPointIndex=b;const M=i.createBuffer(),L=y.__size,U=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,L,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const b=s[y.id],M=y.uniforms,L=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let U=0,I=M.length;U<I;U++){const z=Array.isArray(M[U])?M[U]:[M[U]];for(let T=0,S=z.length;T<S;T++){const x=z[T];if(d(x,U,T,L)===!0){const _=x.__offset,w=Array.isArray(x.value)?x.value:[x.value];let A=0;for(let P=0;P<w.length;P++){const F=w[P],H=v(F);typeof F=="number"||typeof F=="boolean"?(x.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,_+A,x.__data)):F.isMatrix3?(x.__data[0]=F.elements[0],x.__data[1]=F.elements[1],x.__data[2]=F.elements[2],x.__data[3]=0,x.__data[4]=F.elements[3],x.__data[5]=F.elements[4],x.__data[6]=F.elements[5],x.__data[7]=0,x.__data[8]=F.elements[6],x.__data[9]=F.elements[7],x.__data[10]=F.elements[8],x.__data[11]=0):(F.toArray(x.__data,A),A+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,_,x.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,b,M,L){const U=y.value,I=b+"_"+M;if(L[I]===void 0)return typeof U=="number"||typeof U=="boolean"?L[I]=U:L[I]=U.clone(),!0;{const z=L[I];if(typeof U=="number"||typeof U=="boolean"){if(z!==U)return L[I]=U,!0}else if(z.equals(U)===!1)return z.copy(U),!0}return!1}function g(y){const b=y.uniforms;let M=0;const L=16;for(let I=0,z=b.length;I<z;I++){const T=Array.isArray(b[I])?b[I]:[b[I]];for(let S=0,x=T.length;S<x;S++){const _=T[S],w=Array.isArray(_.value)?_.value:[_.value];for(let A=0,P=w.length;A<P;A++){const F=w[A],H=v(F),N=M%L,G=N%H.boundary,j=N+G;M+=G,j!==0&&L-j<H.storage&&(M+=L-j),_.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),_.__offset=M,M+=H.storage}}}const U=M%L;return U>0&&(M+=L-U),y.__size=M,y.__cache={},this}function v(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){const b=y.target;b.removeEventListener("dispose",m);const M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class d1{constructor(t={}){const{canvas:e=od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let L=!1;this._outputColorSpace=on;let U=0,I=0,z=null,T=-1,S=null;const x=new Ne,_=new Ne;let w=null;const A=new Bt(0);let P=0,F=e.width,H=e.height,N=1,G=null,j=null;const vt=new Ne(0,0,F,H),Ut=new Ne(0,0,F,H);let kt=!1;const jt=new sc;let Kt=!1,lt=!1;const gt=new pe,mt=new W,St=new Ne,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vt=!1;function te(){return z===null?N:1}let B=n;function _t(C,K){return e.getContext(C,K)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$l}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),B===null){const K="webgl2";if(B=_t(K,C),B===null)throw _t(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ft,ut,ht,D,$,X,et,st,R,E,k,q,tt,Y,Mt,ct,J,at,Q,ot,wt,At,bt,yt;function V(){ft=new Sg(B),ft.init(),At=new r1(B,ft),ut=new gg(B,ft,t,At),ht=new i1(B,ft),ut.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),D=new Tg(B),$=new Wx,X=new s1(B,ft,ht,$,ut,At,D),et=new _g(M),st=new bg(M),R=new Lp(B),bt=new pg(B,R),E=new Eg(B,R,D,bt),k=new Rg(B,E,R,D),Q=new Ag(B,ut,X),ct=new xg($),q=new Vx(M,et,st,ft,ut,bt,ct),tt=new f1(M,$),Y=new qx,Mt=new jx(ft),at=new dg(M,et,st,ht,k,d,l),J=new e1(M,k,ut),yt=new u1(B,D,ut,ht),ot=new mg(B,ft,D),wt=new wg(B,ft,D),D.programs=q.programs,M.capabilities=ut,M.extensions=ft,M.properties=$,M.renderLists=Y,M.shadowMap=J,M.state=ht,M.info=D}V();const pt=new c1(M,B);this.xr=pt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const C=ft.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ft.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(C){C!==void 0&&(N=C,this.setSize(F,H,!1))},this.getSize=function(C){return C.set(F,H)},this.setSize=function(C,K,nt=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,H=K,e.width=Math.floor(C*N),e.height=Math.floor(K*N),nt===!0&&(e.style.width=C+"px",e.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(F*N,H*N).floor()},this.setDrawingBufferSize=function(C,K,nt){F=C,H=K,N=nt,e.width=Math.floor(C*nt),e.height=Math.floor(K*nt),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(x)},this.getViewport=function(C){return C.copy(vt)},this.setViewport=function(C,K,nt,it){C.isVector4?vt.set(C.x,C.y,C.z,C.w):vt.set(C,K,nt,it),ht.viewport(x.copy(vt).multiplyScalar(N).round())},this.getScissor=function(C){return C.copy(Ut)},this.setScissor=function(C,K,nt,it){C.isVector4?Ut.set(C.x,C.y,C.z,C.w):Ut.set(C,K,nt,it),ht.scissor(_.copy(Ut).multiplyScalar(N).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(C){ht.setScissorTest(kt=C)},this.setOpaqueSort=function(C){G=C},this.setTransparentSort=function(C){j=C},this.getClearColor=function(C){return C.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,nt=!0){let it=0;if(C){let Z=!1;if(z!==null){const Et=z.texture.format;Z=Et===tc||Et===Ql||Et===jl}if(Z){const Et=z.texture.type,Nt=Et===qn||Et===ji||Et===cr||Et===hr||Et===Kl||Et===Zl,Ot=at.getClearColor(),zt=at.getClearAlpha(),$t=Ot.r,Zt=Ot.g,Wt=Ot.b;Nt?(g[0]=$t,g[1]=Zt,g[2]=Wt,g[3]=zt,B.clearBufferuiv(B.COLOR,0,g)):(v[0]=$t,v[1]=Zt,v[2]=Wt,v[3]=zt,B.clearBufferiv(B.COLOR,0,v))}else it|=B.COLOR_BUFFER_BIT}K&&(it|=B.DEPTH_BUFFER_BIT),nt&&(it|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),at.dispose(),Y.dispose(),Mt.dispose(),$.dispose(),et.dispose(),st.dispose(),k.dispose(),bt.dispose(),yt.dispose(),q.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Le),pt.removeEventListener("sessionend",Ui),vn.stop()};function dt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const C=D.autoReset,K=J.enabled,nt=J.autoUpdate,it=J.needsUpdate,Z=J.type;V(),D.autoReset=C,J.enabled=K,J.autoUpdate=nt,J.needsUpdate=it,J.type=Z}function xt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function rt(C){const K=C.target;K.removeEventListener("dispose",rt),Ft(K)}function Ft(C){Gt(C),$.remove(C)}function Gt(C){const K=$.get(C).programs;K!==void 0&&(K.forEach(function(nt){q.releaseProgram(nt)}),C.isShaderMaterial&&q.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,nt,it,Z,Et){K===null&&(K=Ct);const Nt=Z.isMesh&&Z.matrixWorld.determinant()<0,Ot=mu(C,K,nt,it,Z);ht.setMaterial(it,Nt);let zt=nt.index,$t=1;if(it.wireframe===!0){if(zt=E.getWireframeAttribute(nt),zt===void 0)return;$t=2}const Zt=nt.drawRange,Wt=nt.attributes.position;let re=Zt.start*$t,ge=(Zt.start+Zt.count)*$t;Et!==null&&(re=Math.max(re,Et.start*$t),ge=Math.min(ge,(Et.start+Et.count)*$t)),zt!==null?(re=Math.max(re,0),ge=Math.min(ge,zt.count)):Wt!=null&&(re=Math.max(re,0),ge=Math.min(ge,Wt.count));const De=ge-re;if(De<0||De===1/0)return;bt.setup(Z,it,Ot,nt,zt);let Se,Me=ot;if(zt!==null&&(Se=R.get(zt),Me=wt,Me.setIndex(Se)),Z.isMesh)it.wireframe===!0?(ht.setLineWidth(it.wireframeLinewidth*te()),Me.setMode(B.LINES)):Me.setMode(B.TRIANGLES);else if(Z.isLine){let qt=it.linewidth;qt===void 0&&(qt=1),ht.setLineWidth(qt*te()),Z.isLineSegments?Me.setMode(B.LINES):Z.isLineLoop?Me.setMode(B.LINE_LOOP):Me.setMode(B.LINE_STRIP)}else Z.isPoints?Me.setMode(B.POINTS):Z.isSprite&&Me.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))Me.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const qt=Z._multiDrawStarts,Re=Z._multiDrawCounts,he=Z._multiDrawCount,cn=zt?R.get(zt).bytesPerElement:1,as=$.get(it).currentProgram.getUniforms();for(let hn=0;hn<he;hn++)as.setValue(B,"_gl_DrawID",hn),Me.render(qt[hn]/cn,Re[hn])}else if(Z.isInstancedMesh)Me.renderInstances(re,De,Z.count);else if(nt.isInstancedBufferGeometry){const qt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Re=Math.min(nt.instanceCount,qt);Me.renderInstances(re,De,Re)}else Me.render(re,De)};function le(C,K,nt){C.transparent===!0&&C.side===Ze&&C.forceSinglePass===!1?(C.side=sn,C.needsUpdate=!0,Dr(C,K,nt),C.side=Ci,C.needsUpdate=!0,Dr(C,K,nt),C.side=Ze):Dr(C,K,nt)}this.compile=function(C,K,nt=null){nt===null&&(nt=C),p=Mt.get(nt),p.init(K),b.push(p),nt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),C!==nt&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();const it=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Et=Z.material;if(Et)if(Array.isArray(Et))for(let Nt=0;Nt<Et.length;Nt++){const Ot=Et[Nt];le(Ot,nt,Z),it.add(Ot)}else le(Et,nt,Z),it.add(Et)}),p=b.pop(),it},this.compileAsync=function(C,K,nt=null){const it=this.compile(C,K,nt);return new Promise(Z=>{function Et(){if(it.forEach(function(Nt){$.get(Nt).currentProgram.isReady()&&it.delete(Nt)}),it.size===0){Z(C);return}setTimeout(Et,10)}ft.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ne=null;function _n(C){ne&&ne(C)}function Le(){vn.stop()}function Ui(){vn.start()}const vn=new Ff;vn.setAnimationLoop(_n),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(C){ne=C,pt.setAnimationLoop(C),C===null?vn.stop():vn.start()},pt.addEventListener("sessionstart",Le),pt.addEventListener("sessionend",Ui),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(K),K=pt.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,K,z),p=Mt.get(C,b.length),p.init(K),b.push(p),gt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),jt.setFromProjectionMatrix(gt,Vn,K.reversedDepth),lt=this.localClippingEnabled,Kt=ct.init(this.clippingPlanes,lt),m=Y.get(C,y.length),m.init(),y.push(m),pt.enabled===!0&&pt.isPresenting===!0){const Et=M.xr.getDepthSensingMesh();Et!==null&&rs(Et,K,-1/0,M.sortObjects)}rs(C,K,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(G,j),Vt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Vt&&at.addToRenderList(m,C),this.info.render.frame++,Kt===!0&&ct.beginShadows();const nt=p.state.shadowsArray;J.render(nt,C,K),Kt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=m.opaque,Z=m.transmissive;if(p.setupLights(),K.isArrayCamera){const Et=K.cameras;if(Z.length>0)for(let Nt=0,Ot=Et.length;Nt<Ot;Nt++){const zt=Et[Nt];Ac(it,Z,C,zt)}Vt&&at.render(C);for(let Nt=0,Ot=Et.length;Nt<Ot;Nt++){const zt=Et[Nt];Tc(m,C,zt,zt.viewport)}}else Z.length>0&&Ac(it,Z,C,K),Vt&&at.render(C),Tc(m,C,K);z!==null&&I===0&&(X.updateMultisampleRenderTarget(z),X.updateRenderTargetMipmap(z)),C.isScene===!0&&C.onAfterRender(M,C,K),bt.resetDefaultState(),T=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],Kt===!0&&ct.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function rs(C,K,nt,it){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||jt.intersectsSprite(C)){it&&St.setFromMatrixPosition(C.matrixWorld).applyMatrix4(gt);const Nt=k.update(C),Ot=C.material;Ot.visible&&m.push(C,Nt,Ot,nt,St.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||jt.intersectsObject(C))){const Nt=k.update(C),Ot=C.material;if(it&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),St.copy(C.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),St.copy(Nt.boundingSphere.center)),St.applyMatrix4(C.matrixWorld).applyMatrix4(gt)),Array.isArray(Ot)){const zt=Nt.groups;for(let $t=0,Zt=zt.length;$t<Zt;$t++){const Wt=zt[$t],re=Ot[Wt.materialIndex];re&&re.visible&&m.push(C,Nt,re,nt,St.z,Wt)}}else Ot.visible&&m.push(C,Nt,Ot,nt,St.z,null)}}const Et=C.children;for(let Nt=0,Ot=Et.length;Nt<Ot;Nt++)rs(Et[Nt],K,nt,it)}function Tc(C,K,nt,it){const Z=C.opaque,Et=C.transmissive,Nt=C.transparent;p.setupLightsView(nt),Kt===!0&&ct.setGlobalState(M.clippingPlanes,nt),it&&ht.viewport(x.copy(it)),Z.length>0&&Lr(Z,K,nt),Et.length>0&&Lr(Et,K,nt),Nt.length>0&&Lr(Nt,K,nt),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Ac(C,K,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new Qi(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Er:qn,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const Et=p.state.transmissionRenderTarget[it.id],Nt=it.viewport||x;Et.setSize(Nt.z*M.transmissionResolutionScale,Nt.w*M.transmissionResolutionScale);const Ot=M.getRenderTarget(),zt=M.getActiveCubeFace(),$t=M.getActiveMipmapLevel();M.setRenderTarget(Et),M.getClearColor(A),P=M.getClearAlpha(),P<1&&M.setClearColor(16777215,.5),M.clear(),Vt&&at.render(nt);const Zt=M.toneMapping;M.toneMapping=Ai;const Wt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),Kt===!0&&ct.setGlobalState(M.clippingPlanes,it),Lr(C,nt,it),X.updateMultisampleRenderTarget(Et),X.updateRenderTargetMipmap(Et),ft.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let ge=0,De=K.length;ge<De;ge++){const Se=K[ge],Me=Se.object,qt=Se.geometry,Re=Se.material,he=Se.group;if(Re.side===Ze&&Me.layers.test(it.layers)){const cn=Re.side;Re.side=sn,Re.needsUpdate=!0,Rc(Me,nt,it,qt,Re,he),Re.side=cn,Re.needsUpdate=!0,re=!0}}re===!0&&(X.updateMultisampleRenderTarget(Et),X.updateRenderTargetMipmap(Et))}M.setRenderTarget(Ot,zt,$t),M.setClearColor(A,P),Wt!==void 0&&(it.viewport=Wt),M.toneMapping=Zt}function Lr(C,K,nt){const it=K.isScene===!0?K.overrideMaterial:null;for(let Z=0,Et=C.length;Z<Et;Z++){const Nt=C[Z],Ot=Nt.object,zt=Nt.geometry,$t=Nt.group;let Zt=Nt.material;Zt.allowOverride===!0&&it!==null&&(Zt=it),Ot.layers.test(nt.layers)&&Rc(Ot,K,nt,zt,Zt,$t)}}function Rc(C,K,nt,it,Z,Et){C.onBeforeRender(M,K,nt,it,Z,Et),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(M,K,nt,it,C,Et),Z.transparent===!0&&Z.side===Ze&&Z.forceSinglePass===!1?(Z.side=sn,Z.needsUpdate=!0,M.renderBufferDirect(nt,K,it,Z,C,Et),Z.side=Ci,Z.needsUpdate=!0,M.renderBufferDirect(nt,K,it,Z,C,Et),Z.side=Ze):M.renderBufferDirect(nt,K,it,Z,C,Et),C.onAfterRender(M,K,nt,it,Z,Et)}function Dr(C,K,nt){K.isScene!==!0&&(K=Ct);const it=$.get(C),Z=p.state.lights,Et=p.state.shadowsArray,Nt=Z.state.version,Ot=q.getParameters(C,Z.state,Et,K,nt),zt=q.getProgramCacheKey(Ot);let $t=it.programs;it.environment=C.isMeshStandardMaterial?K.environment:null,it.fog=K.fog,it.envMap=(C.isMeshStandardMaterial?st:et).get(C.envMap||it.environment),it.envMapRotation=it.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,$t===void 0&&(C.addEventListener("dispose",rt),$t=new Map,it.programs=$t);let Zt=$t.get(zt);if(Zt!==void 0){if(it.currentProgram===Zt&&it.lightsStateVersion===Nt)return Pc(C,Ot),Zt}else Ot.uniforms=q.getUniforms(C),C.onBeforeCompile(Ot,M),Zt=q.acquireProgram(Ot,zt),$t.set(zt,Zt),it.uniforms=Ot.uniforms;const Wt=it.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Wt.clippingPlanes=ct.uniform),Pc(C,Ot),it.needsLights=xu(C),it.lightsStateVersion=Nt,it.needsLights&&(Wt.ambientLightColor.value=Z.state.ambient,Wt.lightProbe.value=Z.state.probe,Wt.directionalLights.value=Z.state.directional,Wt.directionalLightShadows.value=Z.state.directionalShadow,Wt.spotLights.value=Z.state.spot,Wt.spotLightShadows.value=Z.state.spotShadow,Wt.rectAreaLights.value=Z.state.rectArea,Wt.ltc_1.value=Z.state.rectAreaLTC1,Wt.ltc_2.value=Z.state.rectAreaLTC2,Wt.pointLights.value=Z.state.point,Wt.pointLightShadows.value=Z.state.pointShadow,Wt.hemisphereLights.value=Z.state.hemi,Wt.directionalShadowMap.value=Z.state.directionalShadowMap,Wt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Wt.spotShadowMap.value=Z.state.spotShadowMap,Wt.spotLightMatrix.value=Z.state.spotLightMatrix,Wt.spotLightMap.value=Z.state.spotLightMap,Wt.pointShadowMap.value=Z.state.pointShadowMap,Wt.pointShadowMatrix.value=Z.state.pointShadowMatrix),it.currentProgram=Zt,it.uniformsList=null,Zt}function Cc(C){if(C.uniformsList===null){const K=C.currentProgram.getUniforms();C.uniformsList=_a.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function Pc(C,K){const nt=$.get(C);nt.outputColorSpace=K.outputColorSpace,nt.batching=K.batching,nt.batchingColor=K.batchingColor,nt.instancing=K.instancing,nt.instancingColor=K.instancingColor,nt.instancingMorph=K.instancingMorph,nt.skinning=K.skinning,nt.morphTargets=K.morphTargets,nt.morphNormals=K.morphNormals,nt.morphColors=K.morphColors,nt.morphTargetsCount=K.morphTargetsCount,nt.numClippingPlanes=K.numClippingPlanes,nt.numIntersection=K.numClipIntersection,nt.vertexAlphas=K.vertexAlphas,nt.vertexTangents=K.vertexTangents,nt.toneMapping=K.toneMapping}function mu(C,K,nt,it,Z){K.isScene!==!0&&(K=Ct),X.resetTextureUnits();const Et=K.fog,Nt=it.isMeshStandardMaterial?K.environment:null,Ot=z===null?M.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Is,zt=(it.isMeshStandardMaterial?st:et).get(it.envMap||Nt),$t=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Zt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Wt=!!nt.morphAttributes.position,re=!!nt.morphAttributes.normal,ge=!!nt.morphAttributes.color;let De=Ai;it.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(De=M.toneMapping);const Se=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Me=Se!==void 0?Se.length:0,qt=$.get(it),Re=p.state.lights;if(Kt===!0&&(lt===!0||C!==S)){const Qe=C===S&&it.id===T;ct.setState(it,C,Qe)}let he=!1;it.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Re.state.version||qt.outputColorSpace!==Ot||Z.isBatchedMesh&&qt.batching===!1||!Z.isBatchedMesh&&qt.batching===!0||Z.isBatchedMesh&&qt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&qt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&qt.instancing===!1||!Z.isInstancedMesh&&qt.instancing===!0||Z.isSkinnedMesh&&qt.skinning===!1||!Z.isSkinnedMesh&&qt.skinning===!0||Z.isInstancedMesh&&qt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&qt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&qt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&qt.instancingMorph===!1&&Z.morphTexture!==null||qt.envMap!==zt||it.fog===!0&&qt.fog!==Et||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==ct.numPlanes||qt.numIntersection!==ct.numIntersection)||qt.vertexAlphas!==$t||qt.vertexTangents!==Zt||qt.morphTargets!==Wt||qt.morphNormals!==re||qt.morphColors!==ge||qt.toneMapping!==De||qt.morphTargetsCount!==Me)&&(he=!0):(he=!0,qt.__version=it.version);let cn=qt.currentProgram;he===!0&&(cn=Dr(it,K,Z));let as=!1,hn=!1,Bs=!1;const Ce=cn.getUniforms(),Mn=qt.uniforms;if(ht.useProgram(cn.program)&&(as=!0,hn=!0,Bs=!0),it.id!==T&&(T=it.id,hn=!0),as||S!==C){ht.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ce.setValue(B,"projectionMatrix",C.projectionMatrix),Ce.setValue(B,"viewMatrix",C.matrixWorldInverse);const rn=Ce.map.cameraPosition;rn!==void 0&&rn.setValue(B,mt.setFromMatrixPosition(C.matrixWorld)),ut.logarithmicDepthBuffer&&Ce.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ce.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,hn=!0,Bs=!0)}if(Z.isSkinnedMesh){Ce.setOptional(B,Z,"bindMatrix"),Ce.setOptional(B,Z,"bindMatrixInverse");const Qe=Z.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ce.setValue(B,"boneTexture",Qe.boneTexture,X))}Z.isBatchedMesh&&(Ce.setOptional(B,Z,"batchingTexture"),Ce.setValue(B,"batchingTexture",Z._matricesTexture,X),Ce.setOptional(B,Z,"batchingIdTexture"),Ce.setValue(B,"batchingIdTexture",Z._indirectTexture,X),Ce.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ce.setValue(B,"batchingColorTexture",Z._colorsTexture,X));const yn=nt.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&Q.update(Z,nt,cn),(hn||qt.receiveShadow!==Z.receiveShadow)&&(qt.receiveShadow=Z.receiveShadow,Ce.setValue(B,"receiveShadow",Z.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Mn.envMap.value=zt,Mn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&K.environment!==null&&(Mn.envMapIntensity.value=K.environmentIntensity),hn&&(Ce.setValue(B,"toneMappingExposure",M.toneMappingExposure),qt.needsLights&&gu(Mn,Bs),Et&&it.fog===!0&&tt.refreshFogUniforms(Mn,Et),tt.refreshMaterialUniforms(Mn,it,N,H,p.state.transmissionRenderTarget[C.id]),_a.upload(B,Cc(qt),Mn,X)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(_a.upload(B,Cc(qt),Mn,X),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ce.setValue(B,"center",Z.center),Ce.setValue(B,"modelViewMatrix",Z.modelViewMatrix),Ce.setValue(B,"normalMatrix",Z.normalMatrix),Ce.setValue(B,"modelMatrix",Z.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const Qe=it.uniformsGroups;for(let rn=0,Ka=Qe.length;rn<Ka;rn++){const Ni=Qe[rn];yt.update(Ni,cn),yt.bind(Ni,cn)}}return cn}function gu(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function xu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(C,K,nt){const it=$.get(C);it.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),$.get(C.texture).__webglTexture=K,$.get(C.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:nt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){const nt=$.get(C);nt.__webglFramebuffer=K,nt.__useDefaultFramebuffer=K===void 0};const _u=B.createFramebuffer();this.setRenderTarget=function(C,K=0,nt=0){z=C,U=K,I=nt;let it=!0,Z=null,Et=!1,Nt=!1;if(C){const zt=$.get(C);if(zt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(B.FRAMEBUFFER,null),it=!1;else if(zt.__webglFramebuffer===void 0)X.setupRenderTarget(C);else if(zt.__hasExternalTextures)X.rebindTextures(C,$.get(C.texture).__webglTexture,$.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Wt=C.depthTexture;if(zt.__boundDepthTexture!==Wt){if(Wt!==null&&$.has(Wt)&&(C.width!==Wt.image.width||C.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(C)}}const $t=C.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Nt=!0);const Zt=$.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Zt[K])?Z=Zt[K][nt]:Z=Zt[K],Et=!0):C.samples>0&&X.useMultisampledRTT(C)===!1?Z=$.get(C).__webglMultisampledFramebuffer:Array.isArray(Zt)?Z=Zt[nt]:Z=Zt,x.copy(C.viewport),_.copy(C.scissor),w=C.scissorTest}else x.copy(vt).multiplyScalar(N).floor(),_.copy(Ut).multiplyScalar(N).floor(),w=kt;if(nt!==0&&(Z=_u),ht.bindFramebuffer(B.FRAMEBUFFER,Z)&&it&&ht.drawBuffers(C,Z),ht.viewport(x),ht.scissor(_),ht.setScissorTest(w),Et){const zt=$.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+K,zt.__webglTexture,nt)}else if(Nt){const zt=K;for(let $t=0;$t<C.textures.length;$t++){const Zt=$.get(C.textures[$t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+$t,Zt.__webglTexture,nt,zt)}}else if(C!==null&&nt!==0){const zt=$.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,zt.__webglTexture,nt)}T=-1},this.readRenderTargetPixels=function(C,K,nt,it,Z,Et,Nt,Ot=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(zt=zt[Nt]),zt){ht.bindFramebuffer(B.FRAMEBUFFER,zt);try{const $t=C.textures[Ot],Zt=$t.format,Wt=$t.type;if(!ut.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-it&&nt>=0&&nt<=C.height-Z&&(C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ot),B.readPixels(K,nt,it,Z,At.convert(Zt),At.convert(Wt),Et))}finally{const $t=z!==null?$.get(z).__webglFramebuffer:null;ht.bindFramebuffer(B.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(C,K,nt,it,Z,Et,Nt,Ot=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=$.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(zt=zt[Nt]),zt)if(K>=0&&K<=C.width-it&&nt>=0&&nt<=C.height-Z){ht.bindFramebuffer(B.FRAMEBUFFER,zt);const $t=C.textures[Ot],Zt=$t.format,Wt=$t.type;if(!ut.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,re),B.bufferData(B.PIXEL_PACK_BUFFER,Et.byteLength,B.STREAM_READ),C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ot),B.readPixels(K,nt,it,Z,At.convert(Zt),At.convert(Wt),0);const ge=z!==null?$.get(z).__webglFramebuffer:null;ht.bindFramebuffer(B.FRAMEBUFFER,ge);const De=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ld(B,De,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,re),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Et),B.deleteBuffer(re),B.deleteSync(De),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,K=null,nt=0){const it=Math.pow(2,-nt),Z=Math.floor(C.image.width*it),Et=Math.floor(C.image.height*it),Nt=K!==null?K.x:0,Ot=K!==null?K.y:0;X.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,nt,0,0,Nt,Ot,Z,Et),ht.unbindTexture()};const vu=B.createFramebuffer(),Mu=B.createFramebuffer();this.copyTextureToTexture=function(C,K,nt=null,it=null,Z=0,Et=null){Et===null&&(Z!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=Z,Z=0):Et=0);let Nt,Ot,zt,$t,Zt,Wt,re,ge,De;const Se=C.isCompressedTexture?C.mipmaps[Et]:C.image;if(nt!==null)Nt=nt.max.x-nt.min.x,Ot=nt.max.y-nt.min.y,zt=nt.isBox3?nt.max.z-nt.min.z:1,$t=nt.min.x,Zt=nt.min.y,Wt=nt.isBox3?nt.min.z:0;else{const yn=Math.pow(2,-Z);Nt=Math.floor(Se.width*yn),Ot=Math.floor(Se.height*yn),C.isDataArrayTexture?zt=Se.depth:C.isData3DTexture?zt=Math.floor(Se.depth*yn):zt=1,$t=0,Zt=0,Wt=0}it!==null?(re=it.x,ge=it.y,De=it.z):(re=0,ge=0,De=0);const Me=At.convert(K.format),qt=At.convert(K.type);let Re;K.isData3DTexture?(X.setTexture3D(K,0),Re=B.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(X.setTexture2DArray(K,0),Re=B.TEXTURE_2D_ARRAY):(X.setTexture2D(K,0),Re=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,K.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,K.unpackAlignment);const he=B.getParameter(B.UNPACK_ROW_LENGTH),cn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),as=B.getParameter(B.UNPACK_SKIP_PIXELS),hn=B.getParameter(B.UNPACK_SKIP_ROWS),Bs=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Se.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Se.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,$t),B.pixelStorei(B.UNPACK_SKIP_ROWS,Zt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Wt);const Ce=C.isDataArrayTexture||C.isData3DTexture,Mn=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){const yn=$.get(C),Qe=$.get(K),rn=$.get(yn.__renderTarget),Ka=$.get(Qe.__renderTarget);ht.bindFramebuffer(B.READ_FRAMEBUFFER,rn.__webglFramebuffer),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ka.__webglFramebuffer);for(let Ni=0;Ni<zt;Ni++)Ce&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$.get(C).__webglTexture,Z,Wt+Ni),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$.get(K).__webglTexture,Et,De+Ni)),B.blitFramebuffer($t,Zt,Nt,Ot,re,ge,Nt,Ot,B.DEPTH_BUFFER_BIT,B.NEAREST);ht.bindFramebuffer(B.READ_FRAMEBUFFER,null),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||$.has(C)){const yn=$.get(C),Qe=$.get(K);ht.bindFramebuffer(B.READ_FRAMEBUFFER,vu),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,Mu);for(let rn=0;rn<zt;rn++)Ce?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,yn.__webglTexture,Z,Wt+rn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yn.__webglTexture,Z),Mn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qe.__webglTexture,Et,De+rn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Qe.__webglTexture,Et),Z!==0?B.blitFramebuffer($t,Zt,Nt,Ot,re,ge,Nt,Ot,B.COLOR_BUFFER_BIT,B.NEAREST):Mn?B.copyTexSubImage3D(Re,Et,re,ge,De+rn,$t,Zt,Nt,Ot):B.copyTexSubImage2D(Re,Et,re,ge,$t,Zt,Nt,Ot);ht.bindFramebuffer(B.READ_FRAMEBUFFER,null),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Mn?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(Re,Et,re,ge,De,Nt,Ot,zt,Me,qt,Se.data):K.isCompressedArrayTexture?B.compressedTexSubImage3D(Re,Et,re,ge,De,Nt,Ot,zt,Me,Se.data):B.texSubImage3D(Re,Et,re,ge,De,Nt,Ot,zt,Me,qt,Se):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Et,re,ge,Nt,Ot,Me,qt,Se.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Et,re,ge,Se.width,Se.height,Me,Se.data):B.texSubImage2D(B.TEXTURE_2D,Et,re,ge,Nt,Ot,Me,qt,Se);B.pixelStorei(B.UNPACK_ROW_LENGTH,he),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,cn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,as),B.pixelStorei(B.UNPACK_SKIP_ROWS,hn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Bs),Et===0&&K.generateMipmaps&&B.generateMipmap(Re),ht.unbindTexture()},this.initRenderTarget=function(C){$.get(C).__webglFramebuffer===void 0&&X.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?X.setTextureCube(C,0):C.isData3DTexture?X.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?X.setTexture2DArray(C,0):X.setTexture2D(C,0),ht.unbindTexture()},this.resetState=function(){U=0,I=0,z=null,ht.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const zh=(i,t)=>i*4096+t;function Js(i,t,e,n,s,r){const a=s-e,o=r-n,l=a*a+o*o||1e-9,c=Math.max(0,Math.min(1,((i-e)*a+(t-n)*o)/l)),h=e+a*c,f=n+o*c;return{t:c,x:h,z:f,d:Math.hypot(i-h,t-f)}}class oa{constructor(t){this.s=t,this.m=new Map}add(t,e,n,s,r){const a=this.s;for(let o=Math.floor(t/a);o<=Math.floor(n/a);o++)for(let l=Math.floor(e/a);l<=Math.floor(s/a);l++){const c=zh(o+2048,l+2048),h=this.m.get(c);h?h.push(r):this.m.set(c,[r])}}at(t,e){return this.m.get(zh(Math.floor(t/this.s)+2048,Math.floor(e/this.s)+2048))||[]}}const p1={motorway:.75,trunk:.8,motorway_link:1,trunk_link:1,secondary:1,tertiary:1.05,pedestrian:1.1,residential:1.25,unclassified:1.2,service:2.2,track:4};class m1{constructor(t,e,n){Object.assign(this,t),this.hm=e,this.treeData=n,this.w=this.nx*this.cell,this.h=this.nz*this.cell,this.x1=this.x0+this.w,this.z1=this.z0+this.h,this.ramps=[],this.segs=new oa(32),this.walls=new oa(24),this.trunks=new oa(12),this.props=new oa(12),this.adj=this.nodes.map(()=>[]),this.ways.forEach((s,r)=>{var a,o;for(let l=0;l+1<s.n.length;l++){const[c,h]=this.nodes[s.n[l]],[f,u]=this.nodes[s.n[l+1]],d=s.w/2+3,g=Math.hypot(f-c,u-h),v={ax:c,az:h,bx:f,bz:u,w:s.w,way:r,ha:(a=s.h)==null?void 0:a[l],hb:(o=s.h)==null?void 0:o[l+1],c:s.c};this.segs.add(Math.min(c,f)-d,Math.min(h,u)-d,Math.max(c,f)+d,Math.max(h,u)+d,v);const m=g*(p1[s.c]||1.5);this.adj[s.n[l]].push({to:s.n[l+1],cost:m,way:r,len:g}),this.adj[s.n[l+1]].push({to:s.n[l],cost:s.o&&s.h?m*6:m,way:r,len:g})}}),this.buildings.forEach((s,r)=>{let a=1e9,o=1e9,l=-1e9,c=-1e9,h=1e9,f=-1e9;for(const[u,d]of s.p){a=Math.min(a,u),o=Math.min(o,d),l=Math.max(l,u),c=Math.max(c,d);const g=this.terrain(u,d);h=Math.min(h,g),f=Math.max(f,g)}if(s.id=r,s.lo=h,s.hi=f,s.cx=(a+l)/2,s.cz=(o+c)/2,s.box=[a,o,l,c],s.floor=f,s.k==="brick"||s.lm){let u=1e9;const d=s.p.map(([g,v])=>{let m=1e9;for(const p of this.segs.at(g,v))p.ha===void 0&&p.c!=="service"&&(m=Math.min(m,Js(g,v,p.ax,p.az,p.bx,p.bz).d));return u=Math.min(u,m),m});if(u<40){const g=s.p.filter((v,m)=>d[m]<u+3).map(([v,m])=>this.terrain(v,m));s.floor=g.reduce((v,m)=>v+m,0)/g.length+.15}}s.k!=="canopy"&&this.walls.add(a-3,o-3,l+3,c+3,s)}),this.trees=[];for(let s=0;s<n.length;s+=4){const r={x:this.x0+n[s]/10,z:this.z0+n[s+1]/10,k:n[s+2],s:n[s+3]/200};this.trees.push(r),this.trunks.add(r.x-2,r.z-2,r.x+2,r.z+2,r)}this.markMain()}terrain(t,e){const n=Math.max(0,Math.min(this.nx-1e-4,(t-this.x0)/this.cell)),s=Math.max(0,Math.min(this.nz-1e-4,(e-this.z0)/this.cell)),r=n|0,a=s|0,o=n-r,l=s-a,c=this.nx+1,h=a*c+r,f=this.hm,u=f[h],d=f[h+1],g=f[h+c],v=f[h+c+1];return(o+l<=1?u+(d-u)*o+(g-u)*l:v+(g-v)*(1-o)+(d-v)*(1-l))/100}surface(t,e,n=1e9,s={}){s.h=this.terrain(t,e),s.road=!1,s.way=-1,s.deck=!1,s.ramp=!1;let r=1e9;for(const a of this.segs.at(t,e)){const o=Js(t,e,a.ax,a.az,a.bx,a.bz);if(!(o.d>a.w/2+.6))if(a.ha!==void 0){const l=a.ha+(a.hb-a.ha)*o.t+.16;n>l-2.4&&l>s.h-.8&&(l>s.h&&(s.h=l),s.road=s.deck=!0,s.way=a.way,r=-1)}else s.deck||(s.road=!0,o.d<r&&(r=o.d,s.way=a.way))}s.road&&!s.deck&&(s.h+=.14);for(const a of this.ramps){const o=t-a.x,l=e-a.z;if(o*o+l*l>100)continue;const c=o*Math.sin(a.a)+l*Math.cos(a.a),h=o*Math.cos(a.a)-l*Math.sin(a.a);if(c>0&&c<a.len&&Math.abs(h)<a.w/2){const f=a.y+a.h*c/a.len;n>f-1.3&&f>s.h&&(s.h=f,s.ramp=s.road=!0)}}return s}collide(t,e,n){let s=null;for(const a of this.walls.at(t.x,t.z)){if(t.x<a.box[0]-e||t.x>a.box[2]+e||t.z<a.box[1]-e||t.z>a.box[3]+e||n>a.hi+(a.top||6))continue;const o=this.nearestWall(a,t.x,t.z);if(!o.inside&&o.d>=e)continue;let l=t.x-o.x,c=t.z-o.z;const h=Math.hypot(l,c)||1e-6;l/=h,c/=h,o.inside&&(l=-l,c=-c),t.x=o.x+l*e,t.z=o.z+c*e,s={nx:l,nz:c,kind:"wall"}}for(const a of this.segs.at(t.x,t.z)){if(a.ha===void 0||!this.ways[a.way].b)continue;const o=Js(t.x,t.z,a.ax,a.az,a.bx,a.bz),l=a.w/2-e*.9;if(o.t<=0||o.t>=1||o.d<l||o.d>a.w/2+1||Math.abs(n-(a.ha+(a.hb-a.ha)*o.t))>1.3)continue;const c=(o.x-t.x)/o.d,h=(o.z-t.z)/o.d,f=this.surface(t.x-c*3,t.z-h*3,n+.5,{});f.road&&Math.abs(f.h-n)<1.5||(t.x=o.x-c*l,t.z=o.z-h*l,s={nx:c,nz:h,kind:"rail"})}const r=(a,o,l)=>{const c=t.x-a.x,h=t.z-a.z,f=Math.hypot(c,h);if(f<e+o){const u=c/(f||1),d=h/(f||1);t.x=a.x+u*(e+o),t.z=a.z+d*(e+o),s={nx:u,nz:d,kind:l}}};if(n<this.terrain(t.x,t.z)+5)for(const a of this.trunks.at(t.x,t.z))a.gone||r(a,.38*a.s,"tree");for(const a of this.props.at(t.x,t.z))n<a.y+(a.h||3)&&r(a,a.r,"prop");return s}addProp(t,e,n,s=3){this.props.add(t-n-2,e-n-2,t+n+2,e+n+2,{x:t,z:e,r:n,h:s,y:this.terrain(t,e)})}nearestWall(t,e,n){let s={d:1e9},r=!1;const a=t.p;for(let o=0,l=a.length-1;o<a.length;l=o++){const[c,h]=a[l],[f,u]=a[o],d=Js(e,n,c,h,f,u);d.d<s.d&&(s=d),h>n!=u>n&&e<(f-c)*(n-h)/(u-h)+c&&(r=!r)}return s.inside=r,s}inBuilding(t,e,n=0){for(const s of this.walls.at(t,e)){const r=this.nearestWall(s,t,e);if(r.inside||r.d<n)return s}return null}markMain(){const t=new Int32Array(this.nodes.length).fill(-1);let e=-1,n=0;for(let s=0,r=0;s<t.length;s++){if(t[s]>=0)continue;const a=[s];t[s]=r;let o=0;for(;a.length;){const l=a.pop();o++;for(const c of this.adj[l])t[c.to]<0&&(t[c.to]=r,a.push(c.to))}o>n&&(n=o,e=r),r++}this.main=Array.from(t,s=>s===e)}nearestNode(t,e,n=null,s=!1){let r=-1,a=1e18;for(let o=0;o<this.nodes.length;o++){if(!this.main[o])continue;const l=this.nodes[o];let c=(l[0]-t)**2+(l[1]-e)**2;if(c<a&&s)a=c,r=o;else if(c<a){if(n!==null&&this.adj[o].every(h=>this.ways[h.way].h)){const h=this.ways[this.adj[o][0].way];Math.abs(h.h[h.n.indexOf(o)]-n)>3&&(c+=6400)}else n===null&&this.adj[o].every(h=>this.ways[h.way].h)&&(c+=2500);c<a&&(a=c,r=o)}}return r}route(t,e){const n=this.nodes,s=n[e],r=new Map([[t,0]]),a=new Map,o=[[0,t]],l=new Set,c=u=>Math.hypot(n[u][0]-s[0],n[u][1]-s[1])*.75;for(;o.length;){const u=o[0],d=o.pop();if(o.length){o[0]=d;for(let v=0;;){let m=2*v+1;if(m>=o.length||(m+1<o.length&&o[m+1][0]<o[m][0]&&m++,o[m][0]>=o[v][0]))break;[o[m],o[v]]=[o[v],o[m]],v=m}}const g=u[1];if(g===e)break;if(!l.has(g)){l.add(g);for(const v of this.adj[g]){const m=r.get(g)+v.cost;if(!(m>=(r.get(v.to)??1e18))){r.set(v.to,m),a.set(v.to,{u:g,way:v.way}),o.push([m+c(v.to),v.to]);for(let p=o.length-1;p>0;){const y=p-1>>1;if(o[y][0]<=o[p][0])break;[o[y],o[p]]=[o[p],o[y]],p=y}}}}}if(t!==e&&!a.has(e))return null;const h=[e];let f=e;for(;f!==t;)f=a.get(f).u,h.push(f);return h.reverse()}path(t,{closed:e=!1,step:n=4,smooth:s=3}={}){let r=t.map((a,o)=>{const l=t[o+1]??t[o-1];let c=null;for(const h of this.adj[a])if(h.to===l){const f=this.ways[h.way];f.h&&(c=f.h[f.n.indexOf(a)]+.16)}return{x:this.nodes[a][0],z:this.nodes[a][1],y:c??this.terrain(...this.nodes[a])+.14}}).filter((a,o,l)=>!o||Math.hypot(a.x-l[o-1].x,a.z-l[o-1].z)>.5);r=Oh(r,n,e);for(let a=0;a<s;a++)r=r.map((o,l)=>{const c=r.length,h=e?r[(l+c-1)%c]:r[Math.max(0,l-1)],f=e?r[(l+1)%c]:r[Math.min(c-1,l+1)];return{x:(h.x+2*o.x+f.x)/4,y:o.y,z:(h.z+2*o.z+f.z)/4}});r=Oh(r,n,e);for(const a of r)a.y=this.surface(a.x,a.z,a.y+1.6).h;return r}loop(t){const e=t.map(([s,r])=>this.nearestNode(s,r,null,!0));let n=[];e.forEach((s,r)=>{const a=this.route(s,e[(r+1)%e.length]);a&&(n=n.concat(a.slice(0,-1)))});for(let s=!0;s;){s=!1;const r=n.length;for(let a=0;a<r;a++)if(n[(a+r-1)%r]===n[(a+1)%r]){const o=new Set([a,(a+1)%r]);n=n.filter((l,c)=>!o.has(c)),s=!0;break}}return this.path(n,{closed:!0})}}function Oh(i,t,e){const n=e?[...i,i[0]]:i,s=[0];for(let l=1;l<n.length;l++)s.push(s[l-1]+Math.hypot(n[l].x-n[l-1].x,n[l].z-n[l-1].z));const r=s[s.length-1],a=Math.max(2,Math.round(r/t)),o=[];for(let l=0,c=0;l<(e?a:a+1);l++){const h=Math.min(r,l*r/a);for(;c<n.length-2&&s[c+1]<h;)c++;const f=(h-s[c])/(s[c+1]-s[c]||1),u=n[c],d=n[c+1];o.push({x:u.x+(d.x-u.x)*f,y:u.y+(d.y-u.y)*f,z:u.z+(d.z-u.z)*f})}return o}function Yn(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ae;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(const h in r){const f=Bh(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][u]);const g=Bh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Bh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Te(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){const v=h.getComponent(u,g);o.setComponent(u+f,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const la=new Bt,g1=new pe,x1=new Li,_1=new ln,v1=new W,M1=new W;function Kn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function _r(i,t){la.set(t);const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=la.r,n[s*3+1]=la.g,n[s*3+2]=la.b;return i.setAttribute("color",new Te(n,3)),i}class Yt{constructor(){this.parts=[],this.glow=[]}add(t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=1,h=c,f=c,u=!1){return t.index?t=t.toNonIndexed():t=t.clone(),t.deleteAttribute("uv"),t.applyMatrix4(g1.compose(v1.set(n,s,r),x1.setFromEuler(_1.set(a,o,l)),M1.set(c,h,f))),(u?this.glow:this.parts).push(_r(t,e)),this}box(t,e,n,s,r,a,o,l=0,c=!1){return this.add(new An(s,r,a),o,t,e+r/2,n,0,l,0,1,1,1,c)}cyl(t,e,n,s,r,a,o,l=12,c=!1){return this.add(new ue(r,s,a,l),o,t,e+a/2,n,0,0,0,1,1,1,c)}ball(t,e,n,s,r,a=!1,o=1){return this.add(new ke(s,14,10),r,t,e,n,0,0,0,1,o,1,a)}gable(t,e,n,s,r,a,o,l=!1){const c=s/2,h=a/2,f=new Ae,u=l?[[-c,0,-h],[c,0,-h],[c,0,h],[-c,0,h],[0,r,-h],[0,r,h]]:[[-c,0,h],[-c,0,-h],[c,0,-h],[c,0,h],[-c,r,0],[c,r,0]],d=[[0,4,1],[2,5,3],[0,3,5],[0,5,4],[1,4,5],[1,5,2],[0,1,2],[0,2,3]].flat().flatMap(g=>u[g]);return f.setAttribute("position",new ce(d,3)),f.computeVertexNormals(),this.add(f,o,t,e,n)}hip(t,e,n,s,r,a,o,l=.25){const c=new ue(l*Math.SQRT1_2,Math.SQRT1_2,1,4,1);c.rotateY(Math.PI/4);const h=c.toNonIndexed();return h.computeVertexNormals(),this.add(h,o,t,e+r/2,n,0,0,0,s,r,a)}beam(t,e,n,s,r=!1,a=5){const o=new W(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=o.length(),c=new ue(n,n,l,a).toNonIndexed();return c.deleteAttribute("uv"),c.applyQuaternion(new Li().setFromUnitVectors(new W(0,1,0),o.normalize())),c.translate((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),(r?this.glow:this.parts).push(_r(c,s)),this}mesh(t,e){const n=new ve;if(this.parts.length){const s=new oe(Yn(this.parts),t);s.castShadow=s.receiveShadow=!0,n.add(s)}return this.glow.length&&n.add(new oe(Yn(this.glow),e)),n}}function hi(i,t,e){const n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}function Pi(i,t=!0){const e=new kd(i);return e.colorSpace=on,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Ra),e}function Va(i,t,e,{bg:n="#22351f",fg:s="#ffe9b8",font:r="Georgia, serif",weight:a=700,vertical:o=!1,border:l=!0,glow:c=.55}={}){const f=Math.max(48,Math.round(512*e/t)),u=o?160:512,d=o?Math.round(160*e/t):f,g=hi(u,d,m=>{if(m.fillStyle=n,m.fillRect(0,0,u,d),l&&(m.strokeStyle=s,m.lineWidth=5,m.strokeRect(7,7,u-14,d-14)),m.fillStyle=s,m.textAlign="center",m.textBaseline="middle",o){const p=d/(i.length+.6);m.font=`${a} ${Math.min(p*.95,u*.8)}px ${r}`,[...i].forEach((y,b)=>m.fillText(y,u/2,p*(b+.8)))}else{const p=i.split(`
`);let y=d/p.length*.72;m.font=`${a} ${y}px ${r}`;const b=Math.max(...p.map(M=>m.measureText(M).width));b>u*.9&&(y*=u*.9/b,m.font=`${a} ${y}px ${r}`),p.forEach((M,L)=>m.fillText(M,u/2,d/2+(L-(p.length-1)/2)*y*1.12))}}),v=Pi(g,!1);return new oe(new $n(t,e),new mn({map:v,emissive:16777215,emissiveMap:v,emissiveIntensity:c}))}const $s=64,Ii={snow:{value:0},time:{value:0}};function kh(i,t=1){return i.onBeforeCompile=e=>{e.uniforms.uSnow=Ii.snow,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying float vUp;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vUp = normalize(mat3(modelMatrix) * objectNormal).y;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vUp; uniform float uSnow;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86,.9,.98), uSnow * ${t.toFixed(2)} * smoothstep(.35,.75,vUp));`)},i}function y1(){const i=Kn(7),t=(l,c,h)=>{const f=hi(l,c,()=>{}),u=hi(l,c,d=>{d.fillStyle="#000",d.fillRect(0,0,l,c)});return h(f.getContext("2d"),u.getContext("2d")),{map:Pi(f),emissiveMap:Pi(u)}},e=(l,c,h,f,u,d,g,v=!0)=>{const m=l.createLinearGradient(h,f,h,f+d);if(m.addColorStop(0,"#8fb2c4"),m.addColorStop(.5,"#5b7686"),m.addColorStop(1,"#394a55"),l.fillStyle=m,l.fillRect(h,f,u,d),l.fillStyle="rgba(255,255,255,.18)",l.beginPath(),l.moveTo(h,f+d*.7),l.lineTo(h+u*.7,f),l.lineTo(h+u,f),l.lineTo(h,f+d),l.fill(),g&&(c.fillStyle=g,c.fillRect(h,f,u,d)),v){l.fillStyle="#fff",c.fillStyle="#000";for(const p of[l,c])p.fillRect(h+u/2-2,f,4,d),p.fillRect(h,f+d/2-2,u,4)}},n=()=>i()<.55?["#ffb650","#ffcf7d","#ff9f3d","#ffe0a0"][i()*4|0]:null,s=t(512,256,(l,c)=>{l.fillStyle="#e4e4e4",l.fillRect(0,0,512,256);for(let h=0;h<256;h+=11)l.fillStyle="rgba(0,0,0,.17)",l.fillRect(0,h,512,2),l.fillStyle="rgba(255,255,255,.35)",l.fillRect(0,h+2,512,2);[60,232,400].forEach((h,f)=>{l.fillStyle="#fff",l.fillRect(h-9,54,74,126),l.fillRect(h-14,176,84,9),l.fillStyle="rgba(0,0,0,.2)",l.fillRect(h-14,185,84,4),e(l,c,h,63,56,108,n())})}),r=t(512,512,(l,c)=>{l.fillStyle="#b9b0a8",l.fillRect(0,0,512,512);for(let h=0;h<512;h+=12)for(let f=-(h/12%2)*15;f<512;f+=30){const u=196+i()*50|0;l.fillStyle=`rgb(${u},${u-6},${u-10})`,l.fillRect(f,h,28,10)}l.fillStyle="#efe6d6",l.fillRect(0,0,512,20),l.fillStyle="rgba(0,0,0,.25)",l.fillRect(0,20,512,6),[44,172,300,428].forEach(h=>{l.fillStyle="#fbf3e2",l.beginPath(),l.arc(h+20,150,42,Math.PI,0),l.fill(),l.fillRect(h-22,148,84,240),l.fillRect(h-30,380,100,16);const f=n();e(l,c,h-10,150,60,226,f),l.fillStyle="#5b7686",l.beginPath(),l.arc(h+20,151,30,Math.PI,0),l.fill(),f&&(c.fillStyle=f,c.beginPath(),c.arc(h+20,151,30,Math.PI,0),c.fill())})}),a=t(1024,256,(l,c)=>{l.fillStyle="#d8d0c6",l.fillRect(0,0,1024,256);const h=["#b23a48","#2f6f5e","#d08c2f","#355c8a","#7a3b69"];for(let f=0;f<4;f++){const u=f*256;l.fillStyle=["#4a3428","#2f4038","#5b2f2a","#33415c"][f],l.fillRect(u+8,60,240,196),l.fillStyle="#f3ead8",l.fillRect(u+8,22,240,40),e(l,c,u+18,78,84,132,"#ffcf86",!1),e(l,c,u+154,78,84,132,"#ffc070",!1),e(l,c,u+110,88,36,150,"#ffb65a",!1);for(let d=0;d<14;d++){const g=u+22+d%7*11+(d>6?136:0);l.fillStyle=`hsl(${i()*360},55%,60%)`,l.fillRect(g,184-i()*16,8,26)}for(let d=0;d<12;d++)l.fillStyle=d%2?"#fff6e6":h[f],l.beginPath(),l.moveTo(u+14+d*19,52),l.lineTo(u+33+d*19,52),l.lineTo(u+33+d*19,86),l.arc(u+23.5+d*19,86,9.5,0,Math.PI),l.fill(),c.fillStyle="#000",c.fillRect(u+14+d*19,52,19,40)}}),o=t(512,256,(l,c)=>{l.fillStyle="#dedad2",l.fillRect(0,0,512,256);for(let h=0;h<900;h++)l.fillStyle=`rgba(${i()<.5?"0,0,0":"255,255,255"},.05)`,l.fillRect(i()*512,i()*256,4,4);l.fillStyle="#a89f92",l.fillRect(0,226,512,30),l.fillStyle="#c4bdb1",l.fillRect(0,0,512,26),[40,210,380].forEach(h=>{l.fillStyle="#fff",l.fillRect(h-6,74,104,102),e(l,c,h,80,92,90,n())})});return{siding:s,brick:r,shop:a,big:o}}const Hh={siding:[8,3],brick:[8,4],shop:[16,4],big:[12,5]},b1=["#f2ead8","#c9d8dc","#e8c98d","#a9bfa1","#d99a7c","#f7f3ea","#8fa9b8","#c7b4d1","#e6d7a8","#b9735c","#9db58a","#eadfd0"],S1=["#b5563f","#a4503d","#c4694c","#e6d3b0","#d8b98d","#9c4a3c","#cfd3c2","#b86b52"],Gh=["#5d5650","#6b4a3c","#4a5258","#75604c","#584a44","#3f4a45"],E1=["#e8dcc4","#d9cbb4","#cfd6d4","#e2c9a8","#c9bba6"];function Hf(i){let t=null;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length],r=Math.hypot(s[0]-n[0],s[1]-n[1]);if(r<.5)continue;const a=(s[0]-n[0])/r,o=(s[1]-n[1])/r;let l=1e9,c=-1e9,h=1e9,f=-1e9;for(const[d,g]of i){const v=d*a+g*o,m=-d*o+g*a;l=Math.min(l,v),c=Math.max(c,v),h=Math.min(h,m),f=Math.max(f,m)}const u=(c-l)*(f-h);if(!t||u<t.A){const d=(l+c)/2,g=(h+f)/2;t={A:u,ux:a,uz:o,w:c-l,d:f-h,cx:d*a-g*o,cz:d*o+g*a}}}return t}const w1=i=>{let t=0;return i.forEach((e,n)=>{const s=i[(n+1)%i.length];t+=e[0]*s[1]-s[0]*e[1]}),Math.abs(t)/2};class Vh{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,n,s,r,a=[0,0],o=[0,0],l=[0,0]){this.p.push(...t,...e,...n);for(let c=0;c<3;c++)this.n.push(...s),this.c.push(r.r,r.g,r.b);this.u.push(...a,...o,...l)}quad(t,e,n,s,r,a,o=0,l=0,c=1,h=1){this.tri(t,e,n,r,a,[o,l],[c,l],[c,h]),this.tri(t,n,s,r,a,[o,l],[c,h],[o,h])}geo(){const t=new Ae,e=(n,s,r)=>t.setAttribute(n,new ce(s,r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),e("uv",this.u,2),t}}async function T1(i,t,e,n,s){const r={group:new ve,night:[],chunks:[],blocks:[]};i.add(r.group);const a=r.plain=kh(new mn({vertexColors:!0}));r.glow=new je({vertexColors:!0});const o=async D=>{s==null||s(D),await new Promise($=>setTimeout($))};await o("Rolling out the Sierra foothills");const l=await new wp().loadAsync(e);l.colorSpace=on,l.anisotropy=8,l.flipY=!1;const c=Kn(3),h=Pi(hi(256,256,D=>{D.fillStyle="#808080",D.fillRect(0,0,256,256);for(let $=0;$<9e3;$++){const X=90+c()*90|0;D.fillStyle=`rgba(${X},${X},${X},.55)`,D.fillRect(c()*256,c()*256,1+c()*2,1+c()*5)}}));h.colorSpace=ri;const f=new mn({map:l});f.onBeforeCompile=D=>{D.uniforms.uSnow=Ii.snow,D.uniforms.uDetail={value:h},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position.xz;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform float uSnow; uniform sampler2D uDetail;`).replace("#include <map_fragment>",`#include <map_fragment>
        float dt = texture2D(uDetail, vW*.11).r*.6 + texture2D(uDetail, vW*.023).g*.6;
        diffuseColor.rgb *= .32 + dt*1.35;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.84,.89,.97)*(.75+dt*.4), uSnow*.88);`)};const u=t.nx+1;for(let D=0;D<t.nz;D+=$s)for(let $=0;$<t.nx;$+=$s){const X=new Ae,et=$s+1,st=new Float32Array(et*et*3),R=new Float32Array(et*et*3),E=new Float32Array(et*et*2),k=[];for(let tt=0;tt<et;tt++)for(let Y=0;Y<et;Y++){const Mt=Math.min($+Y,t.nx),ct=Math.min(D+tt,t.nz),J=tt*et+Y,at=(At,bt)=>t.hm[Math.max(0,Math.min(t.nz,bt))*u+Math.max(0,Math.min(t.nx,At))]/100;st[J*3]=t.x0+Mt*t.cell,st[J*3+1]=at(Mt,ct),st[J*3+2]=t.z0+ct*t.cell;const Q=at(Mt-1,ct)-at(Mt+1,ct),ot=at(Mt,ct-1)-at(Mt,ct+1),wt=Math.hypot(Q,ot,16);R[J*3]=Q/wt,R[J*3+1]=16/wt,R[J*3+2]=ot/wt,E[J*2]=Mt/t.nx,E[J*2+1]=ct/t.nz,Y<$s&&tt<$s&&k.push(J,J+et,J+1,J+1,J+et,J+et+1)}X.setAttribute("position",new Te(st,3)),X.setAttribute("normal",new Te(R,3)),X.setAttribute("uv",new Te(E,2)),X.setIndex(k);const q=new oe(X,f);q.receiveShadow=!0,r.group.add(q)}{const D=t.far,$=D.n+1,X=[],et=[],st=[],R=new Bt;for(let q=0;q<$;q++)for(let tt=0;tt<$;tt++){const Y=D.x0+tt*D.cell,Mt=D.z0+q*D.cell,ct=Y>t.x0+20&&Y<t.x1-20&&Mt>t.z0+20&&Mt<t.z1-20;if(X.push(Y,n[q*$+tt]/50-(ct?60:1.5),Mt),R.set("#5d6f42").offsetHSL(Math.sin(Y*.004)*.02,0,Math.sin(Mt*.006+Y*.003)*.04),et.push(R.r,R.g,R.b),tt<D.n&&q<D.n){const J=q*$+tt;st.push(J,J+$,J+1,J+1,J+$,J+$+1)}}const E=new Ae;E.setAttribute("position",new ce(X,3)),E.setAttribute("color",new ce(et,3)),E.setIndex(st),E.computeVertexNormals();const k=new oe(E,a);k.userData.far=!0,r.group.add(k)}const d=(D,$)=>`${Math.floor((D-t.x0)/512)},${Math.floor(($-t.z0)/512)}`,g=()=>{const D=new Map;return{m:D,get($,X){const et=d($,X);let st=D.get(et);return st||D.set(et,st=new Vh),st}}};await o("Paving Main Street");const v=g(),m=D=>new Bt(D),p=[0,1,0],y={pedestrian:m("#a4624c"),service:m("#66656a"),track:m("#a08258"),motorway:m("#77767a"),trunk:m("#747377"),motorway_link:m("#737276")},b=m("#5d5d63"),M=m("#b9b2a6"),L=m("#f0b429"),U=m("#e9e6dc"),I=m("#a9a59c"),z=(D,$,X,et,st,R)=>{for(let E=0;E+1<D.length;E++){const k=D[E],q=D[E+1],tt=v.get(k.x,k.z),Y=(Mt,ct)=>{const J=Mt.x+Mt.nx*ct,at=Mt.z+Mt.nz*ct;return[J,(Mt.deck?Mt.y:Math.max(Mt.y-.5,t.terrain(J,at))+.14)+et,at]};tt.quad(Y(k,X),Y(k,$),Y(q,$),Y(q,X),p,st)}},T=new Uint8Array(t.nodes.length);t.adj.forEach((D,$)=>{D.filter(X=>t.ways[X.way].c!=="service").length>2&&(T[$]=1)});const S=["track","service","pedestrian","residential","unclassified","tertiary_link","secondary_link","motorway_link","trunk_link","tertiary","secondary","trunk","motorway"];r.lamps=[];for(const D of t.ways){const $=D.n.map(J=>t.nodes[J]),X=[];for(let J=0;J+1<$.length;J++){const[at,Q]=$[J],[ot,wt]=$[J+1],At=Math.hypot(ot-at,wt-Q),bt=Math.max(1,Math.ceil(At/4));for(let yt=J?1:0;yt<=bt;yt++){const V=yt/bt,pt=at+(ot-at)*V,dt=Q+(wt-Q)*V;X.push({x:pt,z:dt,y:D.h?D.h[J]+(D.h[J+1]-D.h[J])*V+.16:t.terrain(pt,dt),deck:!!D.h,j:yt===bt?T[D.n[J+1]]:yt===0?T[D.n[J]]:0})}}let et=0;X.forEach((J,at)=>{const Q=X[Math.max(0,at-1)],ot=X[Math.min(X.length-1,at+1)],wt=Math.hypot(ot.x-Q.x,ot.z-Q.z)||1;J.nx=(ot.z-Q.z)/wt,J.nz=-(ot.x-Q.x)/wt,at&&(et+=Math.hypot(J.x-Q.x,J.z-Q.z)),J.s=et});const st=D.w/2,R=S.indexOf(D.c)*.007,E=/secondary$|tertiary$/.test(D.c),k=D.c==="motorway"||D.c==="trunk",q=X[X.length>>1],tt=Math.hypot(q.x-40,q.z-20)<330;!D.h&&(E||tt&&D.c==="residential")&&z(X,-st-1.9,st+1.9,-.06,M);const Y=D.c==="pedestrian"&&!tt?y.service:y[D.c]||b;z(X,-st,st,R,Y);for(const J of[X[0],X[X.length-1]]){const at=v.get(J.x,J.z),Q=ot=>{const wt=J.x+Math.cos(ot)*st,At=J.z+Math.sin(ot)*st;return[wt,(J.deck?J.y:Math.max(J.y-.5,t.terrain(wt,At))+.14)+R-.003,At]};for(let ot=0;ot<10;ot++)at.tri([J.x,J.y+(J.deck?0:.14)+R-.003,J.z],Q((ot+1)*.6283),Q(ot*.6283),p,Y)}const Mt=X.filter(J=>J.j).map(J=>J.s),ct=J=>Mt.every(at=>Math.abs(at-J.s)>11);for(let J=0;J+1<X.length;J++){const at=X.slice(J,J+2);!ct(at[0])||!ct(at[1])||(E&&!D.o&&(z(at,.1,.26,.1,L),z(at,-.26,-.1,.1,L)),(E||k||D.c==="motorway_link")&&(z(at,st-.5,st-.34,.1,U),z(at,-st+.34,-st+.5,.1,k||D.c==="motorway_link"?L:U)),(k||E&&D.o)&&J%3===0&&z(at,-.09,.09,.1,U),D.c==="pedestrian"&&tt&&J%2&&z(at,-st+.4,st-.4,.05,m("#8d4f3d")))}if(D.b){const J=v;D.h.length>2;for(let at=0;at+1<X.length;at++)for(const Q of[-1,1]){const ot=X[at],wt=X[at+1],At=st*Q,bt=[ot.nx*Q,0,ot.nz*Q],yt=[ot.x+ot.nx*At,ot.y,ot.z+ot.nz*At],V=[wt.x+wt.nx*At,wt.y,wt.z+wt.nz*At],pt=(xt,rt,Ft=0)=>[xt[0]-bt[0]*Ft,xt[1]+rt,xt[2]-bt[2]*Ft],dt=J.get(ot.x,ot.z),Lt=Q>0?(xt,rt,Ft,Gt,le)=>dt.quad(xt,rt,Ft,Gt,le,I):(xt,rt,Ft,Gt,le)=>dt.quad(rt,xt,Gt,Ft,le,I);Lt(pt(yt,-1.1),pt(V,-1.1),pt(V,.85),pt(yt,.85),bt),Lt(pt(V,-.1,.3),pt(yt,-.1,.3),pt(yt,.85,.3),pt(V,.85,.3),bt.map(xt=>-xt)),Lt(pt(yt,.85),pt(V,.85),pt(V,.85,.3),pt(yt,.85,.3),p)}for(let at=0;at+1<X.length;at++){const Q=X[at],ot=X[at+1],wt=(At,bt)=>[At.x+At.nx*bt,At.y-1.1,At.z+At.nz*bt];v.get(Q.x,Q.z).quad(wt(Q,-st),wt(Q,st),wt(ot,st),wt(ot,-st),[0,-1,0],I)}}if(tt&&(E||D.c==="pedestrian")&&!D.h)for(let J=9;J<et;J+=26){const at=X.findIndex(yt=>yt.s>=J),Q=X[at],ot=(J/26|0)%2?1:-1,wt=(st+(D.c==="pedestrian"?-.6:1.1))*ot,At=Q.x+Q.nx*wt,bt=Q.z+Q.nz*wt;!t.inBuilding(At,bt,.5)&&t.segs.at(At,bt).every(yt=>t.ways[yt.way]===D||Math.hypot((yt.ax+yt.bx)/2-At,(yt.az+yt.bz)/2-bt)>9)&&r.lamps.push([At,bt])}}const x=new mn({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Ze});x.onBeforeCompile=D=>{D.uniforms.uSnow=Ii.snow,D.uniforms.uDetail={value:h},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position.xz;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform float uSnow; uniform sampler2D uDetail;`).replace("#include <color_fragment>",`#include <color_fragment>
float dt = texture2D(uDetail, vW*.31).r*.5+texture2D(uDetail, vW*.037).r*.5; diffuseColor.rgb *= .62+dt*.76; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8,.85,.93), uSnow*.42*smoothstep(.40,.62,dt));`)};for(const D of v.m.values()){const $=new oe(D.geo(),x);$.receiveShadow=!0,r.group.add($)}await o("Raising 3,764 real buildings");const _=y1(),w={},A=g();r.facadeMats=[];for(const D in Hh){w[D]=g();const $=new mn({vertexColors:!0,..._[D],emissive:16777215,emissiveIntensity:0});w[D].mat=$,r.facadeMats.push($)}const P=m("#f6f0e4"),F=(D,$,X,et,st,R=0)=>{const[E,k]=Hh[et],q=w[et].get(D.cx,D.cz);for(let tt=0;tt<D.p.length;tt++){const Y=D.p[tt],Mt=D.p[(tt+1)%D.p.length],ct=Mt[0]-Y[0],J=Mt[1]-Y[1],at=Math.hypot(ct,J);if(at<.05)continue;const Q=J/at,ot=-ct/at,wt=at<E/4?at/E*.15:Math.max(et==="shop"?.25:1/3,Math.round(at/E*(et==="shop"||et==="brick"?4:3))/(et==="shop"||et==="brick"?4:3)),At=(tt*3+D.id)%4/4*(et==="shop"||et==="brick"?1:0);q.quad([Mt[0],$,Mt[1]],[Y[0],$,Y[1]],[Y[0],X,Y[1]],[Mt[0],X,Mt[1]],[Q,0,ot],st,At,0,At+wt,(X-$)/k)}},H=(D,$,X)=>{const et=A.get(D.cx,D.cz),st=D.p.map(R=>new Pt(R[0],R[1]));for(const[R,E,k]of Si.triangulateShape(st,[])){const q=[R,E,k].map(Y=>[D.p[Y][0],$,D.p[Y][1]]),tt=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);et.tri(q[0],tt>0?q[2]:q[1],tt>0?q[1]:q[2],p,X)}},N=(D,$,X,et,st)=>{const R=A.get(D.cx,D.cz),E=D.p.length;for(let k=0;k<E;k++){const q=D.p[k],tt=D.p[(k+1)%E],Y=tt[0]-q[0],Mt=tt[1]-q[1],ct=Math.hypot(Y,Mt);if(ct<.3)continue;const J=Mt/ct,at=-Y/ct,Q=[q[0]+J*et-Y/ct*et,q[1]+at*et-Mt/ct*et],ot=[tt[0]+J*et+Y/ct*et,tt[1]+at*et+Mt/ct*et];R.quad([ot[0],$,ot[1]],[Q[0],$,Q[1]],[Q[0],X,Q[1]],[ot[0],X,ot[1]],[J,0,at],st),R.quad([ot[0],X,ot[1]],[Q[0],X,Q[1]],[q[0],X,q[1]],[tt[0],X,tt[1]],p,st)}},G=Kn(1850),j=D=>D[G()*D.length|0];for(const D of t.buildings){const $=Math.min(D.lo,D.floor)-1;if((D.lo+D.hi)/2,D.top=6,D.lm)continue;const X=m("#fff");if(D.k==="brick"){const et=D.l?Math.max(1,D.l):G()<.72?2:1,st=D.floor+4+(et-1)*4;X.set(j(S1)).offsetHSL(0,0,(G()-.5)*.06),F(D,D.floor,D.floor+4,"shop",m("#fff").lerp(X,.25)),$<D.floor&&N(D,$,D.floor+.02,.04,m("#8a8178")),et>1&&F(D,D.floor+4,st,"brick",X);const R=.7+G()*.8;N(D,st,st+R,.06,X),N(D,st+R-.3,st+R,.35,j([P,m("#6b3a30"),m("#3f5a4c"),m("#d9b36a")])),H(D,st+.1,m(j(Gh))),D.top=st+R-D.floor}else if(D.k==="big"){const et=D.hi+(D.l>1?D.l*3.6:5.4);X.set(j(E1)),F(D,$,et,"big",X),N(D,et-.2,et+.7,.2,m(j(["#8b4a3a","#4f6b5c","#7b6a55","#3f5870"]))),H(D,et+.05,m("#98948c")),D.top=et-D.hi}else if(D.k==="canopy"){A.get(D.cx,D.cz);const et=D.hi+4.6;N(D,et,et+.7,.1,m("#f3f3f3")),H(D,et+.7,m("#dadada")),H(D,et,m("#cccccc"))}else{const et=Hf(D.p),st=w1(D.p),R=D.k==="shed",E=R?1:D.l||(st>95&&G()<.35?2:1),k=D.hi+(R?2.3:E*3),q=m(j(Gh));if(X.set(j(b1)),D.top=k-D.hi+2,R?N(D,$,k,0,X):(F(D,D.hi,k,"siding",X),$<D.hi&&N(D,$,D.hi+.01,.03,m("#8f877c"))),st/et.A>.62){const tt=et.w>=et.d,Y=tt?et.ux:-et.uz,Mt=tt?et.uz:et.ux,ct=(tt?et.w:et.d)/2,J=(tt?et.d:et.w)/2,at=R?.2:.55,Q=J*(.5+G()*.25),ot=A.get(D.cx,D.cz),wt=(yt,V,pt)=>[et.cx+yt*Y-V*Mt,pt,et.cz+yt*Mt+V*Y],At=Math.hypot(J,Q),bt=Q/J*at;for(const yt of[-1,1]){const V=[-Mt*yt*Q/At,J/At,Y*yt*Q/At],pt=wt(-ct-at,yt*(J+at),k-bt),dt=wt(ct+at,yt*(J+at),k-bt),Lt=wt(ct+at,0,k+Q),xt=wt(-ct-at,0,k+Q),rt=Le=>[Le[0],Le[1]-.22,Le[2]];yt>0?ot.quad(pt,dt,Lt,xt,V,q):ot.quad(dt,pt,xt,Lt,V,q);const Ft=V.map(Le=>-Le),Gt=P;yt>0?ot.quad(rt(dt),rt(pt),rt(xt),rt(Lt),Ft,Gt):ot.quad(rt(pt),rt(dt),rt(Lt),rt(xt),Ft,Gt);const le=[-Mt*yt,0,Y*yt];yt>0?ot.quad(rt(pt),rt(dt),dt,pt,le,Gt):ot.quad(rt(dt),rt(pt),pt,dt,le,Gt);for(const Le of[-1,1]){const Ui=wt(Le*(ct+at),yt*(J+at),k-bt),vn=wt(Le*(ct+at),0,k+Q),rs=[Y*Le,0,Mt*Le];Le*yt<0?ot.quad(rt(Ui),rt(vn),vn,Ui,rs,Gt):ot.quad(rt(vn),rt(Ui),Ui,vn,rs,Gt)}const ne=[wt(yt*ct,-J,k),wt(yt*ct,J,k),wt(yt*ct,0,k+Q)],_n=[Y*yt,0,Mt*yt];yt>0?ot.tri(ne[1],ne[0],ne[2],_n,X):ot.tri(ne[0],ne[1],ne[2],_n,X)}if(!R&&G()<.45){const yt=wt(ct*(G()-.5),J*.4,0),V=k+Q*.3,pt=m("#9a5a48"),dt=.4;for(const[Lt,xt,rt]of[[[-dt,-dt],[dt,-dt],[0,0,-1]],[[dt,-dt],[dt,dt],[1,0,0]],[[dt,dt],[-dt,dt],[0,0,1]],[[-dt,dt],[-dt,-dt],[-1,0,0]]])ot.quad([yt[0]+xt[0],V,yt[2]+xt[1]],[yt[0]+Lt[0],V,yt[2]+Lt[1]],[yt[0]+Lt[0],k+Q+.8,yt[2]+Lt[1]],[yt[0]+xt[0],k+Q+.8,yt[2]+xt[1]],rt,pt);ot.quad([yt[0]-dt,k+Q+.8,yt[2]+dt],[yt[0]+dt,k+Q+.8,yt[2]+dt],[yt[0]+dt,k+Q+.8,yt[2]-dt],[yt[0]-dt,k+Q+.8,yt[2]-dt],p,m("#444"))}}else N(D,k-.15,k+.35,.3,P),H(D,k+.3,q)}}const vt=r.blocks,Ut=(D,$)=>{const X=new oe(D,$);X.castShadow=X.receiveShadow=!0,D.computeBoundingSphere(),r.group.add(X)};for(const D in w)for(const $ of w[D].m.values())Ut($.geo(),w[D].mat);for(const D of A.m.values())Ut(D.geo(),a);await o("Planting pines, oaks and maples");const kt=[A1(),qh("#5f7a35",5),R1(),qh("#d9762b",9)],jt=[Wh(13.5,2.6,4),Xh("#5f7a35"),Wh(11.5,2.2,.8),Xh("#d9762b")],Kt=new Map;for(const D of t.trees){const $=d(D.x,D.z)+","+D.k;(Kt.get($)||Kt.set($,[]).get($)).push(D)}const lt=[],gt=kh(new mn({vertexColors:!0}),.8),mt=new Fe,St=new Bt;for(const[D,$]of Kt){const X=+D.split(",")[2],et=new Ji(kt[X],gt,$.length);et.castShadow=!0,$.forEach((st,R)=>{st.mesh=et,st.i=R,st.y=t.terrain(st.x,st.z)-.15,mt.position.set(st.x,st.y,st.z),mt.rotation.set(0,st.x*7%6.28,0);const E=st.s*(X===0?1.15:1);mt.scale.set(E,E*(.85+(st.z*13%1+1)%1*.35),E),mt.updateMatrix(),et.setMatrixAt(R,mt.matrix);const k=.82+(st.x*3.7%1+1)%1*.32;X===3?St.setHSL(.02+(st.z*1.7%1+1)%1*.11,.62,.72):St.setRGB(k*(1+((st.z*.77%1+1)%1-.5)*.25),k,k*.92),et.setColorAt(R,St)}),et.computeBoundingSphere(),r.group.add(et),lt.push({m:et,near:kt[X],far:jt[X],c:et.boundingSphere.center,r:et.boundingSphere.radius})}r.lod=(D,$,X,et=130)=>{for(const st of vt)st.m.userData.off||(st.m.visible=Math.hypot(st.c.x-D,st.c.z-$)-st.r<X);for(const st of lt){const R=Math.hypot(st.c.x-D,st.c.z-$)-st.r,E=R>et?st.far:st.near;st.m.geometry!==E&&(st.m.geometry=E),st.m.castShadow=R<90,st.m.visible=R<X}};const Ct=new Vh,Vt=m("#4c94a8");for(const D of t.creeks)for(let $=0;$+1<D.p.length;$++){const[X,et]=D.p[$],[st,R]=D.p[$+1],E=Math.hypot(st-X,R-et),k=Math.ceil(E/5),q=(R-et)/E*1.7,tt=-(st-X)/E*1.7;for(let Y=0;Y<k;Y++){const Mt=(ct,J)=>{const at=X+(st-X)*ct,Q=et+(R-et)*ct;return[at+q*J,t.terrain(at+q*J,Q+tt*J)+.1,Q+tt*J]};Ct.quad(Mt(Y/k,1),Mt(Y/k,-1),Mt((Y+1)/k,-1),Mt((Y+1)/k,1),p,Vt)}}for(const D of t.ponds){const $=D.p.slice(0,-1).map(X=>new Pt(...X));for(const X of Si.triangulateShape($,[]))Ct.tri(...X.map(et=>[$[et].x,D.y-.05,$[et].y]),p,Vt)}const te=new fc({vertexColors:!0,shininess:120,specular:10075084,transparent:!0,opacity:.88,side:Ze,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});r.group.add(new oe(Ct.geo(),te));const B=new Yt;B.cyl(0,0,0,.2,.14,.5,"#1f3a30",8).cyl(0,.5,0,.07,.05,3.1,"#1f3a30",6).cyl(0,3.6,0,.12,.24,.12,"#1f3a30",6).cyl(0,4.3,0,.28,.03,.3,"#1f3a30",6);const _t=Yn(B.parts),ft=_r(new ue(.24,.14,.6,6).toNonIndexed(),"#ffffff");ft.translate(0,4,0),r.lampGlow=new je({color:16773840});const ut=new Ji(_t,a,r.lamps.length),ht=new Ji(ft,r.lampGlow,r.lamps.length);return ut.castShadow=!0,r.lamps.forEach(([D,$],X)=>{mt.position.set(D,t.terrain(D,$),$),mt.rotation.set(0,0,0),mt.scale.setScalar(1),mt.updateMatrix(),ut.setMatrixAt(X,mt.matrix),ht.setMatrixAt(X,mt.matrix),t.addProp(D,$,.12,4)}),r.group.add(ut,ht),r.cull=D=>{D.updateMatrixWorld(!0);const $=new Di,X=new es;for(const et of D.children)et.userData.far||lt.some(st=>st.m===et)||($.setFromObject(et).getBoundingSphere(X),X.radius<900&&vt.push({m:et,c:X.center.clone(),r:X.radius}))},r.cull(r.group),r}function pc(i,t,e){const n=Kn(e),s=i.attributes.position,r=new Map;for(let a=0;a<s.count;a++){const o=[s.getX(a),s.getY(a),s.getZ(a)].map(c=>c.toFixed(2)).join();let l=r.get(o);l||r.set(o,l=[n()-.5,n()-.5,n()-.5]),s.setXYZ(a,s.getX(a)+l[0]*t,s.getY(a)+l[1]*t,s.getZ(a)+l[2]*t)}return i.computeVertexNormals(),i}function wr(i,t,e,n,s){const r=new Bt(t),a=new Bt(e),o=new Bt,l=i.attributes.position,c=new Float32Array(l.count*3);for(let h=0;h<l.count;h++)o.lerpColors(r,a,Math.max(0,Math.min(1,(l.getY(h)-n)/(s-n)))),c.set([o.r,o.g,o.b],h*3);return i.setAttribute("color",new Te(c,3)),i.deleteAttribute("uv"),i}function Tr(i,t,e){const n=new ue(i*.6,i,t,5,1,!0).toNonIndexed();return n.translate(0,t/2,0),n.deleteAttribute("uv"),_r(n,e)}function Wh(i,t,e){const n=new Nn(t,i,5,1,!0).toNonIndexed();return n.translate(0,e+i/2,0),Yn([Tr(.4,e+1,"#8a5a3c"),wr(n,"#2b452c","#587a40",e,e+i)])}function Xh(i){const t=new Ha(3,0);return t.scale(1,.8,1),t.translate(0,4.9,0),Yn([Tr(.4,3,"#6b5442"),wr(t,"#"+new Bt(i).multiplyScalar(.45).getHexString(),"#"+new Bt(i).offsetHSL(.02,0,.1).getHexString(),2.8,7.2)])}function A1(){const i=[Tr(.42,9,"#8a5a3c")];for(let t=0;t<5;t++){const e=4.6+t*2.5,n=2.9-t*.5,s=pc(new Nn(n,4,7,1,!0).toNonIndexed(),.7,t+2);s.translate(0,e+1.6,0),i.push(wr(s,"#28402a","#58793f",e-.6,e+3.4))}return Yn(i)}function R1(){const i=[Tr(.35,2,"#7a4a35")];for(let t=0;t<4;t++){const e=pc(new Nn(2.4-t*.48,3.8,7,1,!0).toNonIndexed(),.45,t+20);e.translate(0,2.6+t*2.1,0),i.push(wr(e,"#2f4d30","#6e8a4a",.8+t*2.1,4.5+t*2.1))}return Yn(i)}function qh(i,t){const e=Kn(t),n=[Tr(.4,4,"#6b5442")],s="#"+new Bt(i).offsetHSL(.02,0,.12).getHexString(),r="#"+new Bt(i).multiplyScalar(.42).getHexString();for(const[a,o,l,c]of[[0,5.4,0,2.6],[1.7,4.6,.5,1.8],[-1.5,4.7,.9,1.9],[.2,4.5,-1.7,1.8]]){const h=pc(new Ha(c,c>1.85?1:0),.75,t+(e()*99|0));h.scale(1,.8,1),h.translate(a,o,l),n.push(wr(h,r,s,2.8,7.4))}return Yn(n)}const Wa={day:{name:"Golden Afternoon",icon:"☀️",top:"#2f7fd0",mid:"#8cc6ec",low:"#f6e6c4",sun:"#fff0cf",sunI:3.3,hemi:"#d3e6ff",ground:"#b5a27a",hemiI:2.5,dir:[-.55,.62,.5],fog:"#cfdde0",near:260,far:1900,win:.02,exp:1,snow:0},sunset:{name:"Sierra Sunset",icon:"🌇",top:"#33457f",mid:"#e0785c",low:"#ffc46b",sun:"#ffb066",sunI:3,hemi:"#e6c0b0",ground:"#a88668",hemiI:2.2,dir:[-.85,.27,.3],fog:"#e8a688",near:180,far:1500,win:.75,exp:1,snow:0},xmas:{name:"Cornish Christmas",icon:"🎄",top:"#0a1233",mid:"#26346b",low:"#6d6a97",sun:"#a9bfff",sunI:1.15,hemi:"#7f92d8",ground:"#7a82b4",hemiI:2,dir:[.4,.7,-.45],fog:"#46507f",near:90,far:950,win:1.35,exp:1.1,snow:1}};function C1(i){const t={top:{value:new Bt},mid:{value:new Bt},low:{value:new Bt},sunC:{value:new Bt},sun:{value:new W(0,1,0)},t:Ii.time,stars:{value:0}},e=new oe(new ke(3200,32,20),new Rn({side:sn,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 top,mid,low,sunC,sun; uniform float t,stars;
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
#include`)}));return e.renderOrder=5,e.frustumCulled=!1,i.add(e),{mesh:e,u:t}}const En=[{id:"holbrooke",name:"Holbrooke Hotel",icon:"🏨",fact:"Open since the Gold Rush era: the Holbrooke dates to 1862, and guests are said to have included Mark Twain.",bean:"Do they have a pet policy? I AM the pet policy."},{id:"deloro",name:"Del Oro Theatre",icon:"🎬",fact:"This Art Deco movie palace opened in 1942. Its neon tower is the easiest thing to spot downtown.",bean:"One popcorn please. On the floor. That’s where I eat it."},{id:"arts",name:"The Center for the Arts",icon:"🎭",fact:"Concerts, comedy and theatre fill this West Main Street hall all year.",bean:"I do a one-dog show. It’s mostly howling."},{id:"lola",name:"Lola Montez House",icon:"💃",fact:"Dancer Lola Montez, famous for her “Spider Dance”, lived here in the 1850s and kept a pet bear.",bean:"A pet BEAR? So that’s where Major learned to drive."},{id:"library",name:"Royce Branch Library",icon:"📚",fact:"A Carnegie library named for philosopher Josiah Royce, who was born in Grass Valley in 1855.",bean:"I have devoured many books. Literally."},{id:"clock",name:"Main & Mill Clock Tower",icon:"🕰️",fact:"Mill Street’s storefronts meet Main Street here, in the heart of the historic downtown.",bean:"It’s dinner o’clock. It’s always dinner o’clock."},{id:"emmanuel",name:"Emmanuel Episcopal Church",icon:"⛪",fact:"Built in 1858, this is one of the oldest churches in the Gold Country.",bean:"Bless this bone."},{id:"stjoseph",name:"St. Joseph’s Cultural Center",icon:"🌹",fact:"Once Mount Saint Mary’s convent and orphanage, founded in the 1860s. It now has a rose garden and a museum.",bean:"I smelled every rose. And one bee. Ow."},{id:"stpatrick",name:"St. Patrick’s Church",icon:"☘️",fact:"Irish miners helped build Grass Valley’s Catholic community in the 1850s.",bean:"I’m wearing green on the inside. I ate grass."},{id:"cottage",name:"Bourn Cottage",icon:"🏡",fact:"Architect Willis Polk designed this stone “cottage” in the 1890s for the owner of the Empire Mine.",bean:"If this is a cottage, my kennel is a crumb."},{id:"empire",name:"Empire Mine",icon:"⛏️",fact:"Miners took 5.8 million ounces of gold from 367 miles of tunnels here between 1850 and 1956.",bean:"367 miles of digging?! These are my people."},{id:"headframe",name:"Rowe Headframe",icon:"🗼",fact:"Headframes held the wheels that hoisted ore, and miners, out of the deep shafts.",bean:"World’s tallest scratching post. Don’t tell Tiger."},{id:"northstar",name:"North Star Mining Museum",icon:"⚙️",fact:"This old powerhouse holds a 30-foot Pelton wheel, driven by jets of water to power the mine.",bean:"A hamster wheel for a VERY big hamster."},{id:"fair",name:"Nevada County Fairgrounds",icon:"🎡",fact:"Tall ponderosa pines shade the fairgrounds, home of the county fair and the Draft Horse Classic.",bean:"Corn dogs?! Wait. Corn… DOGS?"},{id:"gilmore",name:"Lyman Gilmore School",icon:"✈️",fact:"Aviation pioneer Lyman Gilmore, who claimed a powered flight in 1902, had his airfield on this site.",bean:"Ears out. Ready for take-off."},{id:"condon",name:"Condon Park",icon:"🥏",fact:"Condon Park has a disc golf course under the trees, a skatepark and the LOVE Building.",bean:"They throw frisbees at POLES here. What a waste."},{id:"memorial",name:"Memorial Park",icon:"🛝",fact:"Generations of kids have swum, played ball and picnicked at Memorial Park.",bean:"I am an excellent shortstop. I never give the ball back."},{id:"cityhall",name:"Grass Valley City Hall",icon:"🏛️",fact:"Grass Valley was incorporated in 1860 and grew into the biggest town in Nevada County’s mining country.",bean:"I’m running for mayor. Okay, I’m running for a squirrel."}];function P1(i,t,e){const n=new ve,s=[];e.add(n);const r=Kn(49),a={};i.buildings.forEach(x=>{x.lm&&(a[x.lm]=x)});const o=(x,_,w=A=>A!=="service"&&A!=="track")=>{let A={d:1e9};for(const P of i.ways)if(!(!w(P.c)||P.b))for(let F=0;F+1<P.n.length;F++){const H=i.nodes[P.n[F]],N=i.nodes[P.n[F+1]];if(Math.abs(H[0]-x)>400||Math.abs(H[1]-_)>400)continue;const G=Js(x,_,H[0],H[1],N[0],N[1]);G.d<A.d&&(A=G)}return A},l={},c={},h=(x,_)=>{const w=a[x],A=Hf(w.p),P=_?{x:_[0],z:_[1]}:["cottage","love","clubhouse","headframe","northstar"].includes(x)?o(A.cx,A.cz,j=>j!=="track"):o(A.cx,A.cz);let F=null;for(const[j,vt,Ut,kt]of[[A.ux,A.uz,A.d,A.w],[-A.ux,-A.uz,A.d,A.w],[-A.uz,A.ux,A.w,A.d],[A.uz,-A.ux,A.w,A.d]]){const jt=j*(P.x-A.cx)+vt*(P.z-A.cz);(!F||jt>F.s)&&(F={s:jt,dx:j,dz:vt,w:Ut,d:kt})}const H=new ve;H.position.set(A.cx,w.floor,A.cz),H.rotation.y=Math.atan2(F.dx,F.dz),n.add(H),w.top=12;const N=A.cx+F.dx*(F.d/2+8),G=A.cz+F.dz*(F.d/2+8);return c[x]=[N,G],{g:H,w:F.w,d:F.d,drop:Math.max(.5,w.floor-w.lo+1),b:w}},f=t.paneMat=new mn({vertexColors:!0,emissive:16758622,emissiveIntensity:0}),u=(x,_)=>(x.g.add(_.mesh(t.plain,t.glow)),_.pk&&x.g.add(_.pk.mesh(f)),x.g),d=(x,_,w="#8a8178")=>_.box(0,-x.drop,0,x.w+.3,x.drop+.15,x.d+.3,w),g=(x,_,w,A,P,F,H=0,N="#fbf6ea")=>{x.box(_,w,A,H?.12:P+.3,F+.3,H?P+.3:.12,N),t.panes.push([x,_+(H?H*.05:0),w+.15,A+(H?0:.05),H?.12:P,F,H?P:.12])};t.panes=[];const v="#6f93a5",m=(x,_,w,A=1.1,P=2.1,F=1)=>{const H=Math.max(1,Math.round(_.d*F/4.5));for(const N of w)for(const G of[-1,1])for(let j=0;j<H;j++)g(x,G*_.w*F/2,N,(-.5+(j+.5)/H)*_.d*F,A,P,G)},p=x=>{x.pk=new Yt;for(const _ of t.panes)_[0]===x&&x.pk.box(_[1],_[2],_[3],_[4],_[5],_[6],v);t.panes=t.panes.filter(_=>_[0]!==x)},y=(x,_,w,A,P,F,H,N,G=0)=>{const j=Va(_,w,A,N);return j.position.set(P,F,H),j.rotation.y=G,x.g.add(j),j},b=(x,_,w,A,P,F,H,N)=>{x.box(_,0,w,P,A,P,H),x.box(_,A,w,P+.4,.3,P+.4,"#fff"),x.box(_,A+.3,w,P*.8,2.2,P*.8,H);for(const G of[-1,1])x.box(_+G*P*.4,A+.7,w,.1,1.4,.8,"#4a3a30"),x.box(_,A+.7,w+G*P*.4,.8,1.4,.1,"#4a3a30");x.hip(_,A+2.5,w,P*1.02,F,P*1.02,N,.01),x.box(_,A+2.5+F,w,.12,1.5,.12,"#ffe9a8").box(_,A+3.3+F,w,.8,.12,.12,"#ffe9a8")};{const x=h("holbrooke",[-30,-60]),_=new Yt,w=x.d/2;d(x,_),_.box(0,0,0,x.w,8.6,x.d,"#a84f3a"),_.box(0,8.6,0,x.w+.7,.5,x.d+.7,"#f4ead6"),_.box(0,9.1,w-.3,x.w,.9,.4,"#a84f3a"),_.box(0,10,w-.3,x.w+.3,.2,.7,"#f4ead6"),_.box(0,8.4,0,x.w-1,.8,x.d-1,"#6b5d52");const A=Math.round(x.w/3.4);for(let P=0;P<A;P++){const F=-x.w/2+(P+.5)*x.w/A;g(_,F,5.2,w,1.1,2.3),_.add(new ue(.72,.72,.12,16,1,!1,0,Math.PI),"#fbf6ea",F,7.75,w,Math.PI/2,Math.PI/2,0),_.box(F,.1,w,1.9,3.1,.14,"#33483e"),t.panes.push([_,F,.5,w+.04,1.5,2.3,.14]),_.add(new ue(.95,.95,.14,18,1,!1,0,Math.PI),"#f4ead6",F,3.2,w+.02,Math.PI/2,Math.PI/2,0)}_.box(0,4.15,w+1.05,x.w,.22,2.2,"#f4ead6"),_.box(0,7.7,w+1.1,x.w+.4,.2,2.5,"#5a6b61");for(let P=0;P<=A;P++){const F=-x.w/2+.15+P*(x.w-.3)/A;_.box(F,0,w+2,.16,7.7,.16,"#fffaf0")}_.box(0,5.3,w+2,x.w,.1,.1,"#fffaf0");for(let P=-x.w/2+.3;P<x.w/2;P+=.42)_.box(P,4.35,w+2,.05,.95,.05,"#fffaf0");m(_,x,[1.1,5.2]),p(_),u(x,_),y(x,"HOLBROOKE HOTEL",Math.min(15,x.w*.6),1.35,0,8.32+.55,w+.46,{bg:"#1f3a30"}),y(x,"EST. 1862",3,.7,0,3.72,w+2.18,{bg:"#1f3a30"})}{const x=h("deloro",[-24,135]),_=new Yt,w=x.d/2,A=x.w;d(x,_),_.box(0,0,-.5,A,9,x.d-1,"#e8d5b0"),_.box(0,0,w-.4,A,10.4,.8,"#f1e0bd");for(let P=0;P<3;P++)_.box(0,8.2+P*.7,w+.02,A,.22,.12,"#3fa39a");_.box(0,0,w-.2,5.4,14.5,1.6,"#f6e7c6"),_.box(0,14.5,w-.2,4.2,2.6,1.3,"#f1dcb2"),_.box(0,17.1,w-.2,3,2.6,1.05,"#f6e7c6"),_.box(0,19.7,w-.2,1.5,2.4,.8,"#f1dcb2"),_.cyl(0,22.1,w-.2,.22,.02,5.2,"#ffd97a",8),_.ball(0,22.3,w-.2,.5,"#ff6f61",!0);for(const P of[-1,1]){for(let F=0;F<4;F++)_.box(P*(1.15+F*.42),5.4,w+.66,.1,9-F*.4,.12,["#ff4f6d","#ffb03a","#35d0c3","#ff4f6d"][F],0,!0);_.box(P*A*.34,0,w+.04,A*.22,3,.1,"#5a2130")}_.box(0,3.6,w+1.9,A*.8,1.5,3.6,"#c93b4a"),_.box(0,3.45,w+1.9,A*.8+.2,.16,3.8,"#fff3c4",0,!0),_.box(0,5.1,w+1.9,A*.8+.2,.14,3.8,"#ffb03a",0,!0);for(let P=-A*.38;P<=A*.38;P+=.8)for(let F=.6;F<3.6;F+=.9)_.ball(P,3.42,w+F,.09,"#fff6d8",!0);for(const P of[-2,-.7,.7,2])_.box(P,0,w+.62,1.1,2.7,.1,"#35333b");_.box(0,0,w+1.4,1.5,2.2,1,"#e2b04a"),p(_),u(x,_),y(x,"DEL ORO",1.65,8.6,0,10.4,w+.68,{vertical:!0,bg:"#7a1f30",fg:"#ffe27a",font:"Impact, sans-serif",glow:1.1}),y(x,"NOW SHOWING: GOOD BOY 2",A*.74,1.1,0,4.36,w+3.73,{bg:"#fff8e4",fg:"#33202a",font:"Impact, sans-serif",glow:.8});for(const P of[-1,1])y(x,"BONES & BARKS",3.2,1.1,P*(A*.4+.03),4.36,w+1.9,{bg:"#fff8e4",fg:"#33202a",font:"Impact, sans-serif",glow:.8},P*Math.PI/2)}{const x=h("arts",[-100,-74]),_=new Yt,w=x.d/2;d(x,_),_.box(0,0,0,x.w,9,x.d,"#c9bda8"),_.box(0,0,w+.1,x.w,9.8,.4,"#4b4f5a"),_.box(0,.2,w+.3,x.w*.8,3.2,.15,v);for(let A=-3;A<=3;A++)_.box(A*x.w*.11,.2,w+.36,.12,3.2,.14,"#22252c");_.box(0,3.5,w+1.4,x.w*.86,.35,2.4,"#e0584a"),_.box(0,9,0,x.w-.8,.1,x.d-.8,"#807a70");for(let A=0;A<5;A++)_.box(-x.w*.36+A*x.w*.18,4.5,w+.32,x.w*.08,3.9,.1,["#e0584a","#f0b23c","#46b5a3","#4b83c9","#a45bb5"][A],0,!0);for(const A of[-1,1])for(let P=0;P<5;P++)_.box(A*x.w/2,1,(-.4+P*.2)*x.d,.16,6.5,x.d*.1,P%2?"#4b4f5a":"#e0584a");u(x,_),y(x,`THE CENTER
FOR THE ARTS`,x.w*.58,2.6,0,6.6,w+.5,{bg:"#22252c",fg:"#ffffff",font:"Helvetica, Arial, sans-serif",border:!1,glow:.9})}{const x=h("lola",[-120,265]),_=new Yt,w=x.d/2;d(x,_),_.box(0,0,0,x.w,4.2,x.d,"#fbf7ee"),_.gable(0,4.2,0,x.w+1,2.8,x.d+1,"#5b5148"),_.box(0,3,w+1,x.w+.6,.2,2.4,"#5b5148");for(let A=0;A<5;A++)_.box(-x.w/2+.2+A*(x.w-.4)/4,0,w+2,.2,3,.2,"#fff");_.box(0,-.4,w+1,x.w+.4,.5,2.4,"#b9a88e");for(const A of[-1,1]){g(_,A*x.w*.28,.9,w,1.1,1.7);for(const P of[-1,1])_.box(A*x.w*.28+P*.95,.85,w+.06,.5,2,.1,"#2f6b4f");_.box(A*x.w*.3,4.3,-1,.8,4.1,.8,"#9a5a48")}_.box(0,0,w+.05,1.2,2.5,.1,"#8a2f3b"),_.add(new ke(.5,12,10),"#6b4630",x.w*.36,.6,w+1.3,0,0,0,1,1.2,1).ball(x.w*.36,1.45,w+1.4,.36,"#6b4630").ball(x.w*.36,1.4,w+1.72,.16,"#a9805c").ball(x.w*.36-.24,1.72,w+1.35,.12,"#6b4630").ball(x.w*.36+.24,1.72,w+1.35,.12,"#6b4630").ball(x.w*.36,1.45,w+1.87,.05,"#111"),m(_,x,[.9],1,1.6),p(_),u(x,_),y(x,"HOME OF LOLA MONTEZ",5.4,.7,0,3.55,w+2.24,{})}{const x=h("library",[-45,165]),_=new Yt,w=x.d/2;d(x,_),_.box(0,0,0,x.w,6.4,x.d,"#b9654b"),_.box(0,6.4,0,x.w+.8,.6,x.d+.8,"#f1e8d6"),_.box(0,0,w+.8,6,5,1.6,"#f1e8d6"),_.gable(0,5,w+1,6.8,1.5,2.4,"#e2d6bf",!0);for(const A of[-2.4,-1,1,2.4])_.cyl(A,0,w+2,.28,.22,5,"#fffaf0");for(let A=0;A<3;A++)_.box(0,-.2-A*.2,w+2.2+A*.4,5.8,.3,.8,"#cfc6b4");_.box(0,0,w+1.62,1.6,3,.08,"#4d3324");for(const A of[-1,1])g(_,A*x.w*.36,1.7,w,1.4,2.8);m(_,x,[1.7],1.2,2.8),p(_),u(x,_),y(x,"PUBLIC LIBRARY",4.6,.62,0,4.62,w+2.32,{bg:"#e2d6bf",fg:"#4d3324",border:!1})}{const x=h("cityhall",[120,-110]),_=new Yt,w=x.d/2;d(x,_),_.box(0,0,0,x.w,7,x.d,"#d9c7a6"),_.box(0,7,0,x.w+.8,.7,x.d+.8,"#8a5a40");const A=Math.max(3,Math.round(x.w/3));for(let P=0;P<A;P++){const F=-x.w/2+(P+.5)*x.w/A;g(_,F,4.2,w,1.2,1.7),g(_,F,.9,w,1.2,1.9)}m(_,x,[.9,4.2]),_.cyl(x.w*.4,7,w-1.4,.08,.05,7,"#ddd",6),_.box(x.w*.4+.95,12.4,w-1.4,1.9,1.2,.06,"#f3f3f3").box(x.w*.4+.95,12.4,w-1.4,1.9,.2,.08,"#c0392b"),p(_),u(x,_),y(x,"CITY OF GRASS VALLEY",x.w*.6,.9,0,7.35,w+.46,{})}{const x=h("union",[-24,110]),_=new Yt,w=x.d/2;d(x,_),_.box(0,0,0,x.w*.94,9,x.d*.94,"#e6dcc6"),_.box(0,9,0,x.w*.97,.8,x.d*.97,"#5a7a6b");const A=Math.max(3,Math.round(x.w/3));for(let P=0;P<A;P++){const F=(-.5+(P+.5)/A)*x.w*.94;g(_,F,5,w*.94,1.2,2.4),g(_,F,.6,w*.94,1.7,2.6)}m(_,x,[.9,5],1.1,2.1,.94),p(_),u(x,_),y(x,"THE UNION",x.w*.55,1.1,0,4.1,w*.94+.16,{bg:"#1c2b45"})}{const x=h("goldminers"),_=new Yt,w=x.d/2;d(x,_),_.box(0,0,0,x.w,11,x.d,"#d8c39c"),_.hip(0,11,0,x.w+1.6,3.4,x.d+1.6,"#6a4a3a",.45);for(let A=0;A<3;A++)for(let P=-x.w/2+2;P<x.w/2-1;P+=3.4)g(_,P,A*3.6+1,w,1.5,1.7),_.box(P,A*3.6+1,-w,1.6,1.8,.14,v);m(_,x,[1,4.6,8.2],1.4,1.7),p(_),u(x,_),y(x,"GOLD MINERS INN",9,1.2,0,10.9,w+.9,{bg:"#5a2f22"})}for(const[x,_,w,A]of[["emmanuel","#b5483c","#4c4c54","EMMANUEL · 1858"],["stpatrick","#e9e0cd","#5b6b5a","ST. PATRICK’S"],["stjoseph","#b0614a","#55585c","ST. JOSEPH’S"]]){const P=h(x),F=new Yt,H=P.d/2,N=P.w>P.d*1.3;if(d(P,F),F.box(0,0,0,P.w,6,P.d,_),F.gable(0,6,0,P.w+.8,Math.min(6.5,(N?P.d:P.w)*.5),P.d+.8,w,!N),x==="stpatrick")for(const G of[-1,1])b(F,G*P.w*.36,H-1,9,3.2,5,_,w);else b(F,N?0:P.w*.3,H,8.5,3.2,6.5,_,w);F.box(N?0:-P.w*.08,0,H+(N?1.62:.02),1.8,3,.12,"#5b3524");for(const G of[-1,1])for(let j=-2;j<=2;j++)g(F,G*P.w/2,1.5,j*P.d*.17,1,2.8,G,"#f0e2b8");t.panes.forEach(G=>{G[0]===F&&F.box(G[1],G[2],G[3],G[4],G[5],G[6],["#e2574c","#4c8fe2","#f0b73c","#58b368"][r()*4|0],0,!0)}),t.panes=t.panes.filter(G=>G[0]!==F),u(P,F),y(P,A,3.8,.7,N?0:-P.w*.08,3.7,H+(N?1.72:.12),{})}const M=(x,_,w,A,P,F,H)=>{x.box(_,w,A,P,F,H,"#8d8276");for(let N=0;N<P*F*.55;N++){const G=.35+r()*.6;x.box(_+(r()-.5)*(P-G),w+r()*(F-G*.6),A,G,G*.6,H+.12,["#9c9184","#7a7067","#a89a86","#8a7b68"][r()*4|0])}for(let N=0;N<H*F*.4;N++){const G=.35+r()*.6;x.box(_,w+r()*(F-G*.6),A+(r()-.5)*(H-G),P+.12,G*.6,G,["#9c9184","#7a7067","#a89a86"][r()*3|0])}};{const x=h("cottage",[1170,1170]),_=new Yt,w=x.d/2;d(x,_),M(_,0,0,0,x.w*.96,4.2,x.d*.96),_.box(0,4.2,0,x.w*.97,2.6,x.d*.97,"#8e3f33"),_.gable(0,6.8,0,x.w+1.4,4.4,x.d+1.4,"#594a42");for(const A of[-1,1])_.gable(A*x.w*.28,5.4,w*.7,4.4,3.2,x.d*.55,"#594a42",!0),g(_,A*x.w*.28,4.6,w*.98,1.8,1.6),g(_,A*x.w*.28,1.2,w*.98,2,1.8),M(_,A*x.w*.42,4,-1,1.5,8.4,1.5);_.box(0,0,w,1.7,2.9,.3,"#3e2a20"),m(_,x,[1.2],1.6,1.7,.97),p(_),u(x,_)}{const x=h("clubhouse"),_=new Yt,w=x.d/2;d(x,_),_.box(0,0,0,x.w,3.4,x.d,"#7f3b30"),_.gable(0,3.4,0,x.w+1.6,3.4,x.d+1.6,"#54473f");for(let A=-x.w/2+1.6;A<x.w/2;A+=3)g(_,A,1,w,1.3,1.5);p(_),u(x,_)}const L=(x,_,w="#6d4d35")=>{const A=new Yt,P=1.5,F=3.6;for(const H of[-1,1])for(const N of[-1,1])A.beam([H*F,-1,N*F],[H*P,_,N*P],.26,w);for(let H=1;H<6;H++){const N=H/6,G=F+(P-F)*N,j=_*N,vt=F+(P-F)*(N+1/6),Ut=_*(N+1/6);for(const kt of[-1,1])A.beam([-G,j,kt*G],[G,j,kt*G],.13,w).beam([kt*G,j,-G],[kt*G,j,G],.13,w),H<6&&A.beam([-G,j,kt*G],[vt,Ut,kt*vt],.09,w).beam([kt*G,j,G],[kt*vt,Ut,-vt],.09,w)}A.beam([0,_-.5,2],[0,0,13],.24,w),A.beam([-1,_-.5,1.5],[-3,-1,12],.24,w).beam([1,_-.5,1.5],[3,-1,12],.24,w),A.box(0,_,0,4.4,.3,4.4,w),A.gable(0,_+3.2,0,4.8,1.4,4.8,"#7c4436");for(const H of[-2,2])for(const N of[-2,2])A.box(H,_+.3,N,.18,3,.18,w);x.add(A.mesh(t.plain,t.glow));for(const H of[-.6,.6]){const N=new Yt;N.add(new Be(1.25,.11,6,22),"#2f3136");for(let vt=0;vt<4;vt++)N.beam([Math.cos(vt*.785)*-1.2,Math.sin(vt*.785)*-1.2,0],[Math.cos(vt*.785)*1.2,Math.sin(vt*.785)*1.2,0],.05,"#2f3136");const G=N.mesh(t.plain);G.rotation.y=Math.PI/2,G.position.set(H,_+1.7,0);const j=new ve;j.add(G),x.add(j),s.push(vt=>{G.rotation.z=vt*1.4})}};{const x=h("headframe");L(x.g,20)}const U=(x,_,w=0,A=0)=>{A&&z(x,_,A);const P=new ve;return P.position.set(x,i.terrain(x,_),_),P.rotation.y=w,n.add(P),{g:P}},I=new pe().makeScale(0,0,0),z=(x,_,w)=>{for(const A of i.trees)Math.hypot(A.x-x,A.z-_)<w&&(A.gone=!0,A.mesh.setMatrixAt(A.i,I),A.mesh.instanceMatrix.needsUpdate=!0)},T=(x,_)=>[(_+121.063)*86260,-(x-39.2185)*110990];{const[x,_]=T(39.2062,-121.0467),w=U(x,_,.2,16),A=new Yt;A.box(0,-1.5,0,15,6.5,11,"#8a4034"),A.gable(0,5,0,16,3.6,12,"#7d8288"),A.box(0,5,-3.6,8,7,5,"#8a4034"),A.gable(0,12,-3.6,9,2.4,6,"#7d8288");for(let G=-2;G<=2;G++)A.box(G*2.6,1.6,5.52,1.4,1.8,.1,v);u(w,A),y(w,"EMPIRE MINE",9,1.6,0,4.4,5.62,{bg:"#2b211a",fg:"#ffd257"}),i.addProp(x,_,7.5,14);const[P,F]=T(39.20665,-121.0463),H=U(P,F,2.4,9),N=new Yt;for(let G=0;G<3;G++){const j=G*2.6-2.6;N.box(j,.45,0,1.9,1,1.3,"#5b5f66"),N.ball(j,1.4,0,.75,G===1?"#ffc21a":"#8a7a66",!1,.55);for(const vt of[-1,1])for(const Ut of[-.6,.6])N.add(new ue(.28,.28,.1,12),"#2f3136",j+Ut,.28,vt*.55,Math.PI/2,0,0)}for(const G of[-.45,.45])N.box(0,0,G,10,.08,.1,"#4a3a30");u(H,N),i.addProp(P,F,2,2),l.empire=[x,_]}{const x=h("northstar"),_=new Yt,w=x.d/2;d(x,_),M(_,0,0,0,x.w*.97,5,x.d*.97),_.gable(0,5,0,x.w+1.2,4,x.d+1.2,"#7a3a30");for(const G of[-1,1])g(_,G*x.w*.28,1.4,w,1.6,2.2);_.box(0,0,w,3,3.6,.3,"#4a3528"),p(_),u(x,_),y(x,"NORTH STAR POWERHOUSE",8,1,0,4.6,w+.3,{bg:"#2b211a"});const A=new Yt,P=4.57;A.add(new Be(P,.22,8,48),"#8a3b2c"),A.add(new Be(P*.55,.1,6,36),"#8a3b2c"),A.add(new ue(.5,.5,1.2,14),"#3a3b40",0,0,0,Math.PI/2);for(let G=0;G<12;G++){const j=G*Math.PI/6;A.beam([0,0,0],[Math.cos(j)*P,Math.sin(j)*P,0],.08,"#8a3b2c")}for(let G=0;G<40;G++){const j=G/40*6.283;A.add(new ke(.3,8,6),"#c9a25a",Math.cos(j)*(P+.3),Math.sin(j)*(P+.3),0,0,0,j,.55,1,1.3)}const F=A.mesh(t.plain);F.position.set(x.w/2+6.4,P+.9,w-2),x.g.add(F),s.push(G=>{F.rotation.z=-G*.9});const H=new Yt;for(const G of[-1,1])H.beam([x.w/2+4.2,0,w-2+G],[x.w/2+6.4,P+.9,w-2+G],.16,"#4a3528").beam([x.w/2+8.6,0,w-2+G],[x.w/2+6.4,P+.9,w-2+G],.16,"#4a3528");u(x,H);const N=x.g.localToWorld(new W(x.w/2+6.4,0,w-2));x.g.updateMatrixWorld(),N.copy(x.g.localToWorld(new W(x.w/2+6.4,0,w-2))),z(N.x,N.z,9),i.addProp(N.x,N.z,2.6,9)}const S=(x,_,w)=>{for(let A=0;A<160;A+=5)for(let P=0;P<6.28;P+=.5){const F=x+Math.cos(P)*A,H=_+Math.sin(P)*A;let N=!0;for(let G=0;G<6.28&&N;G+=.52)for(const j of[.35,.7,1]){const vt=F+Math.cos(G)*w*j,Ut=H+Math.sin(G)*w*j;if(i.surface(vt,Ut).road||i.inBuilding(vt,Ut,1)){N=!1;break}}if(N)return[F,H]}return[x,_]};{const[x,_]=S(-1350,1420,12),w=U(x,_,.8,17),A=13,P=new Yt;for(const mt of[-1,1]){P.add(new Be(A,.16,8,48),"#ff5fa2",0,0,mt*1.2);for(let St=0;St<12;St++){const Ct=St*Math.PI/6;P.beam([0,0,mt*1.2],[Math.cos(Ct)*A,Math.sin(Ct)*A,mt*1.2],.07,"#ffffff")}for(let St=0;St<48;St++){const Ct=St/48*6.283;P.ball(Math.cos(Ct)*A,Math.sin(Ct)*A,mt*1.42,.16,["#ffe066","#6ef3ff","#ff8fd0"][St%3],!0)}}const F=P.mesh(t.plain,t.glow);F.position.y=A+2.6,w.g.add(F);const H=[];for(let mt=0;mt<12;mt++){const St=new Yt,Ct=["#ff595e","#ffca3a","#8ac926","#1982c4","#a064d6","#ff924c"][mt%6];St.box(0,-2,0,1.8,.9,1.8,Ct),St.hip(0,-.25,0,2.2,.7,2.2,Ct,.1);for(const te of[-1,1])St.box(te*.8,-1.1,0,.07,1,.07,"#fff");const Vt=St.mesh(t.plain);w.g.add(Vt),H.push(Vt)}s.push(mt=>{const St=mt*.22;F.rotation.z=St,H.forEach((Ct,Vt)=>{const te=St+Vt*Math.PI/6;Ct.position.set(Math.cos(te)*A,A+2.6+Math.sin(te)*A,0)})});const N=new Yt;for(const mt of[-1,1])N.beam([-6,0,mt*2],[0,A+2.6,mt*1.8],.3,"#3b82c4").beam([6,0,mt*2],[0,A+2.6,mt*1.8],.3,"#3b82c4");N.cyl(0,0,0,7.5,7.5,.3,"#b98d5a",24),u(w,N),i.addProp(x,_,6.5,6);const[G,j]=S(-1420,1370,9),vt=U(G,j,0,13),Ut=new Yt;for(let mt=0;mt<16;mt++){const St=mt*Math.PI/8,Ct=new ue(8,8,3.4,2,1,!0,St,Math.PI/8),Vt=new ue(.5,8.4,4.8,2,1,!0,St,Math.PI/8);Ut.add(Ct,mt%2?"#fff6e6":"#e23b3b",0,1.7,0).add(Vt,mt%2?"#e23b3b":"#fff6e6",0,5.8,0)}Ut.cyl(0,8,0,.1,.1,2.4,"#ddd",6).box(.8,9.6,0,1.6,.8,.06,"#ffca3a"),u(vt,Ut),i.addProp(G,j,8.2,8);const[kt,jt]=S(-1300,1340,7),Kt=U(kt,jt,0,10),lt=new ve,gt=new Yt;gt.cyl(0,.3,0,5,5,.3,"#ffe9b5",24).cyl(0,.6,0,.7,.7,4,"#ffca3a",12);for(let mt=0;mt<12;mt++)gt.add(new ue(.2,5.6,2,2,1,!0,mt*Math.PI/6,Math.PI/6),mt%2?"#ff8fc4":"#fff",0,5.4,0);for(let mt=0;mt<8;mt++){const St=mt*Math.PI/4,Ct=Math.cos(St)*3.7,Vt=Math.sin(St)*3.7,te=mt%2?"#ff7ab8":"#ffffff",B=new W(-Math.sin(St),0,Math.cos(St));gt.cyl(Ct,.6,Vt,.05,.05,4,"#ffca3a",6),gt.add(new ke(.45,10,8),te,Ct,2,Vt,0,-St,0,.7,.8,1.5),gt.ball(Ct+B.x*.8,2.7,Vt+B.z*.8,.3,te);for(const[_t,ft]of[[.4,.2],[.4,-.2],[-.4,.2],[-.4,-.2]])gt.cyl(Ct+B.x*_t+Math.cos(St)*ft,.9,Vt+B.z*_t+Math.sin(St)*ft,.07,.07,.9,te,5)}lt.add(gt.mesh(t.plain)),Kt.g.add(lt),s.push(mt=>{lt.rotation.y=-mt*.5}),i.addProp(kt,jt,5.3,6),l.fair=[x,_]}{const x=[13.5,-61.5],_=U(...x,0),w=new Yt;w.box(0,0,0,1.1,1,1.1,"#7a4a3a").cyl(0,1,0,.24,.18,4.6,"#1f3a30",10).box(0,5.5,0,1.5,1.7,1.5,"#1f3a30").hip(0,7.2,0,1.8,1.1,1.8,"#d9a441",.05),u(_,w),i.addProp(...x,.6,7);for(let A=0;A<4;A++){const P=new ve;P.rotation.y=A*Math.PI/2;const F=new oe(new ac(.62,24),new je({color:16774358}));F.position.set(0,6.35,.77),P.add(F);const H=(j,vt)=>{const Ut=new oe(new $n(vt,j).translate(0,j/2,0),new je({color:1710618}));return Ut.position.set(0,6.35,.79),P.add(Ut),Ut},N=H(.34,.07),G=H(.5,.045);s.push(()=>{const j=new Date;G.rotation.z=-j.getMinutes()/60*6.283,N.rotation.z=-(j.getHours()%12+j.getMinutes()/60)/12*6.283}),_.g.add(P)}l.clock=[4,-56]}{const[x,_]=T(39.2217,-121.0753),w=new Yt;w.add(new ue(.5,.25,7,10),"#d9b36a",0,0,0,Math.PI/2),w.box(0,.7,1.2,11,.14,2,"#f7ecd0"),w.box(0,.1,-3.2,3.6,.1,1,"#f7ecd0").box(0,.1,-3.3,.1,1.3,1,"#c93b4a");for(const H of[-1,1])w.beam([H*.3,-.3,1.2],[H*3.4,.7,1.2],.05,"#6b4a30").add(new Be(.42,.08,6,14),"#222",H*.8,-1.1,1.3,0,Math.PI/2,0).beam([H*.3,-.3,1.2],[H*.8,-1.1,1.3],.05,"#6b4a30");const A=new ve;A.add(w.mesh(t.plain));const P=new Yt().box(0,-1.3,3.6,.2,2.6,.06,"#5b3a22").mesh(t.plain);A.add(P),n.add(A);const F=i.terrain(x,_)+34;s.push(H=>{const N=H*.28;A.position.set(x+Math.cos(N)*95,F+Math.sin(H*.7)*3,_+Math.sin(N)*95),A.rotation.set(0,-N,-.28,"YXZ"),P.rotation.z=H*30}),l.gilmore=[x,_]}{const x=h("love"),_=new Yt,w=x.d/2;d(x,_),_.box(0,0,0,x.w,4.4,x.d,"#c8b48e"),_.gable(0,4.4,0,x.w+1.4,3.2,x.d+1.4,"#5d7a5c");for(let A=-x.w/2+2;A<x.w/2;A+=3.2)g(_,A,1.2,w,1.6,1.8);m(_,x,[1.2],1.5,1.8),p(_),u(x,_),y(x,"LOVE",5,1.6,0,5.3,w+.8,{bg:"#d33d5a",fg:"#fff"});for(let A=0;A<9;A++){const[P,F]=S(-1e3+r()*260-130,120+r()*260-60,2),H=U(P,F),N=new Yt;N.cyl(0,0,0,.05,.05,1.7,"#999",6).cyl(0,.7,0,.3,.38,.28,"#e2b93b",12).cyl(0,1.45,0,.34,.34,.14,"#e2b93b",12),u(H,N)}l.condon=[x.g.position.x,x.g.position.z]}{const[x,_]=T(39.2138,-121.055),[w,A]=S(x,_,7),P=U(w,A,.3,9),F=new Yt;F.box(-2,0,0,2.2,2.4,2.2,"#3b82c4"),F.hip(-2,3.6,0,2.8,1.4,2.8,"#ff595e",.05);for(const G of[-1,1])for(const j of[-1,1])F.box(-2+G,2.4,j,.12,1.3,.12,"#ffca3a");F.add(new An(1,.12,4.4),"#ffca3a",1,1.25,0,0,Math.PI/2,.58);for(const G of[-1,1])F.beam([4,0,G],[4.6,3,G*.1],.08,"#8ac926");F.beam([4.6,3,0],[4.6,3,-5],.08,"#8ac926"),u(P,F);const H=U(w,A+7),N=new Yt;N.box(-1.9,0,0,.2,1.8,.2,"#6b4a30").box(1.9,0,0,.2,1.8,.2,"#6b4a30"),u(H,N),y(H,"MEMORIAL PARK",4,.9,0,1.6,.12,{}),i.addProp(w-2,A,1.6,4),l.memorial=[w,A]}{const x=U(130,300,-2.6,8),_=new Yt;for(const w of[-1,1])M(_,w*3.4,0,0,1,2.6,1);u(x,_),y(x,`WELCOME TO
GRASS VALLEY`,5.6,2.2,0,1.9,.1,{bg:"#24402c",fg:"#ffd257"})}{const x=i.ways.find(j=>j.c==="pedestrian"&&i.names[j.name]==="Mill Street"),_=x.n.map(j=>i.nodes[j]),w=new Yt;let A=0,P=0;const F=[];for(let j=0;j+1<_.length;j++){const[vt,Ut]=_[j],[kt,jt]=_[j+1],Kt=Math.hypot(kt-vt,jt-Ut),lt=(kt-vt)/Kt,gt=(jt-Ut)/Kt;for(let mt=0;mt<Kt;mt++)if(++A%11===0){const St=vt+lt*mt,Ct=Ut+gt*mt,Vt=i.terrain(St,Ct)+6.6,te=P++%2?5:-5;let B=null;for(let _t=0;_t<=14;_t++){const ft=_t/14,ut=(ft-.5)*13.6,ht=St+gt*ut+lt*te*(ft-.5),D=Ct-lt*ut+gt*te*(ft-.5),$=Vt-Math.sin(ft*Math.PI)*1.15;B&&w.beam(B,[ht,$,D],.018,"#222",!1,3),F.push([ht,$-.1,D,_t]),B=[ht,$,D]}}}n.add(w.mesh(t.plain));const H=new Ji(new ke(.1,7,6),new je,F.length),N=new pe,G=new Bt;F.forEach((j,vt)=>{H.setMatrixAt(vt,N.makeTranslation(j[0],j[1],j[2])),H.setColorAt(vt,G.set("#ffe2a0"))}),n.add(H),t.setBulbs=j=>{F.forEach((vt,Ut)=>H.setColorAt(Ut,G.set(j?["#ff4b4b","#4bff7a","#ffd84b","#5bb0ff"][vt[3]%4]:"#ffe2a0"))),H.instanceColor.needsUpdate=!0}}{const x=U(-38.5,134.5,0),_=new Yt;_.cyl(0,0,0,.3,.3,1.4,"#6b4a30",8);for(let w=0;w<5;w++)_.add(new Nn(2.3-w*.42,2.3,12),w%2?"#1f5c37":"#267044",0,2.1+w*1.25,0);for(let w=0;w<90;w++){const A=w/90,P=w*2.4,F=2.25*(1-A)+.1;_.ball(Math.cos(P)*F,1.2+A*6.9,Math.sin(P)*F,.11,["#ff4b4b","#ffd84b","#5bb0ff","#ff8fd0"][w%4],!0)}_.add(new hc(.6),"#ffe27a",0,8.6,0,0,0,0,1,1,1,!0),u(x,_),x.g.visible=!1,t.xmasTree=x.g}for(const x of En){const _=a[x.id],w=l[x.id]||_&&[_.cx,_.cz];x.x=w[0],x.z=w[1];const A=c[x.id==="condon"?"love":x.id]||w,P=o(A[0],A[1],()=>!0),F=o(A[0],A[1]),H=F.d<P.d+14?F:P;x.sx=H.x,x.sz=H.z,x.sy=i.surface(H.x,H.z).h}return{group:n,update:x=>s.forEach(_=>_(x))}}function Fn(i,t,e,n,{x:s=0,bevel:r=0,glow:a=!1}={}){const o=new Cf(t.map(h=>new Pt(h[0],h[1]))),l=e-r*2,c=new cc(o,{depth:l,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelOffset:-r,bevelSegments:3,curveSegments:4});return c.translate(0,0,-l/2).rotateY(-Math.PI/2),i.add(c,n,s,0,0,0,0,0,1,1,1,a)}const ca=(i,t,e,n,s="#fff4dc",r="#2a1a14")=>{const a=Va(t,.5,.17,{bg:s,fg:r,font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900,glow:.25});a.position.set(0,e,n),a.rotation.y=Math.PI,i.add(a)},Oe=(i,t=14,e=10)=>new ke(i,t,e),ha=(i,t,e,n,s=n)=>[[i,t,n],[-i,t,n],[i,-e,s],[-i,-e,s]];function Do(i,t,e,n,s,r="#202024"){i.add(new ue(e*.66,e*.66,.32,16),n,0,0,0,0,0,Math.PI/2);for(let a=0;a<s;a++){const o=a/s*6.283;i.add(new An(.03,e*.5,e*.13),r,t*.155,Math.cos(o)*e*.34,Math.sin(o)*e*.34,o,0,0)}}const fa=(i,t,e=.3)=>i.add(new ue(t,t,e,20),"#1d1d21",0,0,0,0,0,Math.PI/2),I1={pickup:{seat:[0,.52,-.08],wheels:ha(.64,.95,.95,.33),wheel(i,t,e){fa(i,e),i.add(new ue(e*.76,e*.76,.31,18),"#fff6e0",0,0,0,0,0,Math.PI/2),Do(i,t,e,"#c9ced6",5,"#8b919b")},build(i,[t,e,n],s){Fn(i,[[-1.6,.3],[-1.6,.58],[1.5,.58],[1.5,.3]],1.08,t,{bevel:.04}),Fn(i,[[.4,.55],[1.5,.55],[1.55,.74],[1.36,.9],[.4,.95]],.84,t,{bevel:.09}),i.box(0,.93,.9,.07,.03,.85,e);for(const[r,a]of[[.62,.95],[-.62,.95],[.62,-.95],[-.62,-.95]])i.add(Oe(1,16,10),t,r,.46,a,0,0,0,.2,.32,.46);for(let r=0;r<5;r++)i.box(0,.45+r*.075,1.56,.56,.03,.04,"#dfe4ea");i.beam([-.62,.3,1.66],[.62,.3,1.66],.06,"#dfe4ea",!1,8);for(const r of[-1,1])i.add(Oe(.12),"#dfe4ea",r*.43,.68,1.47),i.add(Oe(.1),"#fff3c4",r*.43,.68,1.52,0,0,0,1,1,1,!0),i.box(r*.53,.55,-.02,.08,.42,.86,t),i.box(r*.54,.93,-.02,.1,.05,.86,e),i.beam([r*.5,.95,.42],[r*.42,1.32,.28],.025,"#dfe4ea"),i.box(r*.52,.58,-1.07,.06,.34,1.06,t),i.box(r*.52,.92,-1.07,.1,.05,1.1,n),i.box(r*.44,.6,-1.62,.13,.2,.04,"#ff3b30",0,!0);i.beam([-.42,1.32,.28],[.42,1.32,.28],.025,"#dfe4ea"),i.box(0,.55,-.46,.98,.5,.12,"#8a5a34"),i.box(0,.56,-1.07,.98,.04,1.05,n),i.box(0,.58,-1.6,.98,.34,.05,t),i.cyl(-.24,.6,-.95,.19,.2,.3,"#c9ced6",16),i.cyl(-.24,.9,-.95,.2,.06,.06,"#aeb4bd",16),i.ball(-.24,.98,-.95,.035,"#2b2b31");for(const r of[-1,1])i.ball(-.24+r*.22,.8,-.95,.045,"#2b2b31");i.cyl(.24,.6,-.98,.17,.23,.2,"#b98a4e",12);for(const[r,a,o]of[[.16,-.93,"#e23b3b"],[.3,-.9,"#ffc93c"],[.24,-1.06,"#e23b3b"],[.35,-1.05,"#7bc950"]])i.ball(r,.86,a,.085,o);for(const r of[.1,.2,.02])i.add(new Nn(.05,.3,8),"#ff8a2a",r,.72,-1.36,1.4,r*4,0),i.add(Oe(.05,8,6),"#4c9b45",r,.74,-1.22);ca(s,"π r yum",.75,-1.635,e)}},sleek:{seat:[0,.44,-.22],wheels:ha(.6,1,.98,.33),wheel(i,t,e){fa(i,e),Do(i,t,e,"#ffffff",5,"#ff8fc4")},build(i,[t,e,n],s){Fn(i,[[-1.5,.24],[-1.62,.42],[-1.58,.72],[-1.35,.84],[-.72,.86],[-.52,.66],[.36,.66],[.56,.86],[1.05,.76],[1.5,.56],[1.62,.4],[1.5,.24]],1.2,t,{bevel:.1}),i.box(0,.5,-.55,.78,.72,.14,e),i.box(0,.68,.44,.86,.1,.16,e);for(const r of[-1,1])i.add(Oe(1,16,10),t,r*.55,.5,1,0,0,0,.12,.27,.44),i.add(Oe(1,16,10),t,r*.55,.52,-.98,0,0,0,.13,.3,.46),i.add(Oe(1),"#ffffff",r*.4,.62,1.46,.3,r*.4,0,.15,.035,.06,!0),i.add(Oe(.07),t,r*.66,.92,.42,0,0,0,1.2,.8,1);i.box(0,.66,-1.62,1.02,.05,.04,"#ff2f55",0,!0);for(const r of[-1,1])i.beam([r*.48,.8,.66],[r*.42,1.12,.42],.022,e);i.beam([-.42,1.12,.42],[.42,1.12,.42],.022,e),i.box(0,.17,0,1.05,.03,2.5,"#ff7ac0",0,!0),i.add(Oe(1),n,-.3,.86,-1.02,0,0,0,.2,.05,.2),i.add(Oe(1),n,-.3,.8,-1.5,0,0,0,.06,.14,.06),i.add(Oe(1),n,-.2,.85,-1.32,0,0,0,.07,.05,.2),i.ball(-.3,1,-1.02,.14,"#b79bff");for(let r=0;r<6;r++){const a=r*1.047;i.ball(-.3+Math.cos(a)*.13,.9,-1.02+Math.sin(a)*.13,.045,"#b79bff")}i.add(Oe(1),"#fff3f8",.24,.97,-1.02,0,0,0,.17,.13,.14);for(const r of[-1,1])i.add(new Nn(.055,.11,6),"#ffb3d6",.24+r*.1,1.1,-1.02);for(const[r,a]of[[-.3,1.02],[.24,.98]])for(const o of[-1,1])i.ball(r+o*.05,a,-1.155,.018,"#2a1a24");ca(s,"LOLA",.46,-1.635,"#fff","#ff2f86")}},cyber:{seat:[0,.4,-.12],flat:!0,wheels:ha(.66,.98,.98,.37),wheel(i,t,e){fa(i,e,.32),i.add(new ue(e*.72,e*.72,.34,6),"#3b3f46",0,0,0,0,0,Math.PI/2);for(let n=0;n<10;n++){const s=n/10*6.283;i.add(new An(.34,.06,.08),"#2c2c31",0,Math.cos(s)*e,Math.sin(s)*e,-s,0,0)}Do(i,t,e*.7,"#7d848d",3)},build(i,[t,e,n],s){Fn(i,[[-1.42,.3],[-1.64,.46],[-1.6,.94],[-.62,.94],[-.52,.6],[.42,.6],[.58,.96],[1.56,.72],[1.64,.44],[1.45,.3]],1.18,t);for(const r of[-1,1]){const a=r*.57;Fn(i,[[.62,.94],[.5,.94],[-.2,1.5],[-.16,1.6]],.05,t,{x:a}),Fn(i,[[-.16,1.6],[-.2,1.49],[-1.6,.92],[-1.6,1]],.05,t,{x:a});for(const o of[.98,-.98])Fn(i,[[o-.5,.32],[o-.36,.72],[o+.36,.72],[o+.5,.32]],.1,e,{x:r*.58})}i.box(0,.67,1.6,1.12,.035,.05,"#ffffff",0,!0),i.box(0,.82,-1.62,1.12,.045,.04,"#ff2a2a",0,!0),i.box(0,.3,1.55,1.1,.16,.16,e),i.box(0,.3,-1.56,1.1,.16,.16,e),i.box(0,.945,-1.1,.9,.02,.9,e),i.box(0,.5,-.5,.7,.62,.12,e),i.add(Oe(1,18,12),n,.3,1.16,-1.22,-.32,.06,0,.17,.035,.82),i.add(Oe(1,18,12),"#1f8a5b",.3,1.172,-1.225,-.32,.06,0,.05,.035,.78),i.add(new Nn(.07,.16,6),"#1f8a5b",.33,.87,-1.72,Math.PI,0,0,.3,1,1),ca(s,"G'DAY",.56,-1.655,"#1f8a5b","#ffd23f")}},gamepad:{seat:[0,.42,-.28],wheels:ha(.68,.84,.78,.33),wheel(i,t,e){fa(i,e),i.add(Oe(e*.74,16,12),"#ffffff",t*.06,0,0,0,0,0,.7,1,1);for(let n=0;n<5;n++){const s=n*1.2566;i.add(Oe(1,8,6),"#17181c",t*.2,Math.cos(s)*e*.5,Math.sin(s)*e*.5,0,0,0,.04,e*.16,e*.16)}i.add(Oe(1,8,6),"#17181c",t*.235,0,0,0,0,0,.02,e*.2,e*.2)},build(i,[t,e,n],s){i.box(0,.22,-.1,1,.14,2.3,"#2a2d36"),Fn(i,[[.35,.34],[.35,.66],[1.3,.6],[1.48,.46],[1.4,.34]],1.1,t,{bevel:.1});for(const r of[-1,1])i.add(Oe(1,18,12),t,r*.47,.44,1.36,0,r*.35,0,.26,.22,.44),i.add(Oe(1),t,r*.52,.42,-.1,0,0,0,.17,.2,.95),i.cyl(r*.2,.62,.72,.07,.07,.07,"#17181c",12),i.ball(r*.2,.72,.72,.095,"#2f3340",!1,.5),i.box(r*.3,.3,-1.36,.16,.1,.05,"#ff3b30",0,!0);i.box(.34,.6,1.08,.24,.06,.08,"#17181c"),i.box(.34,.6,1.08,.08,.06,.24,"#17181c");for(const[r,a,o]of[[0,.11,"#ffd23f"],[0,-.11,"#4fd06a"],[.11,0,"#4aa3ff"],[-.11,0,"#ff5f5f"]])i.ball(-.34+r,.62,1.08+a,.055,o,!0);i.box(0,.3,-.98,.95,.24,.62,t),i.box(0,.5,-.62,.74,.72,.15,"#2a2d36"),i.beam([.36,.5,-1.2],[.36,1.32,-1.2],.03,"#c9ced6"),i.box(.36,1.22,-1.2,.46,.34,.03,e),i.box(.36,1.27,-1.22,.2,.14,.02,n),i.add(new Be(.12,.016,6,16),n,.36,1.25,-1.35,Math.PI/2,0,0),i.ball(-.28,.72,-1.05,.19,n),i.add(new Be(.192,.008,4,20),"#2a1a14",-.28,.72,-1.05),i.add(new Be(.192,.008,4,20),"#2a1a14",-.28,.72,-1.05,Math.PI/2,0,0),ca(s,"ASA 10",.4,-1.345,e,"#1c4fc4")}},cycle:{seat:[0,.55,-.34],bike:!0,wheels:[[0,1.02,.5],[0,-1.02,.5]],wheel(i,t,e,[,,n]){i.add(new ue(e,e,.26,26),"#101218",0,0,0,0,0,Math.PI/2);for(const s of[-.135,.135]){i.add(new Be(e*.8,.03,6,30),n,s,0,0,0,Math.PI/2,0,1,1,1,!0);for(let r=0;r<3;r++){const a=r*2.094;i.add(new An(.012,e*.3,.035),n,s,Math.cos(a)*e*.45,Math.sin(a)*e*.45,a,0,0,1,1,1,!0)}}},build(i,[t,,e],n){Fn(i,[[-1.2,.72],[-1,1.02],[-.62,.86],[-.3,.62],[.12,.66],[.5,1],[.95,1.08],[1.3,.92],[1.05,.74],[.55,.5],[.35,.22],[-.4,.22],[-.62,.5]],.4,t,{bevel:.08});for(const s of[-1,1])Fn(i,[[-1.05,.86],[-1,.92],[-.55,.72],[-.25,.44],[.3,.44],[.62,.82],[1.05,.96],[1.08,.9],[.7,.76],[.36,.38],[-.3,.38],[-.62,.66]],.02,e,{x:s*.205,glow:!0}),i.add(Oe(1),t,s*.2,.42,0,0,0,0,.1,.15,.34),i.beam([s*.08,1,.5],[s*.27,1.08,.34],.03,"#2b2f3a");i.box(0,.93,1.24,.22,.05,.06,"#ffffff",0,!0),i.box(0,.9,-1.14,.24,.06,.05,e,0,!0)}}};function L1(i,{Fur:t,BALL:e,BIG:n,L:s,D:r,mat:a,glowMat:o,shiny:l}){const c=new ve,h=new ve,f=new ve,u=[],d=I=>{const z=I.mesh(s,r);return u.push(z),z},g=new Yt,v=i.tall||0,m=i.slim||1,p=.5+v*.7,y=(I,z,T)=>{for(let S=0;S+1<I.length;S++)g.beam(I[S],I[S+1],z,T,!1,8);I.forEach(S=>g.ball(...S,z,T))};if(i.dress){g.add(e,i.top,0,.42,.03,0,0,0,.25,.19,.2),g.add(e,i.top,0,.25,0,0,0,0,.2,.2,.17),g.add(e,i.top,0,.06,0,0,0,0,.34,.2,.28),g.add(e,i.top,0,.08,.26,0,0,0,.33,.14,.36),g.add(new Be(.195,.022,6,20),i.trim,0,.27,0,Math.PI/2,0,0,1,.87,1);const I=Kn(12),z=new ke(1,6,4),T=["#ff7fb0","#ffd23f","#ffffff","#ff9a5a"];for(const[S,x,_,w,A,P,F]of[[0,.42,.03,.25,.19,.2,16],[0,.06,0,.34,.2,.28,22],[0,.08,.26,.33,.14,.36,18]])for(let H=0;H<F;H++){const N=I()*6.283,G=I()*1.5-.5,j=Math.sqrt(Math.max(0,1-G*G)),vt=Math.cos(N)*j,Ut=Math.sin(N)*j,kt=T[H%4];for(let jt=0;jt<5;jt++){const Kt=jt*1.2566;g.add(z,kt,S+vt*w*1.01+Math.cos(Kt)*.02*-Ut,x+G*A*1.01+Math.sin(Kt)*.02,_+Ut*P*1.01+Math.cos(Kt)*.02*vt,0,0,0,.014)}g.add(z,kt==="#ffd23f"?"#c4572a":"#ffd23f",S+vt*w*1.03,x+G*A*1.03,_+Ut*P*1.03,0,0,0,.012)}}else{g.add(n,i.top,0,.3+v*.35,0,0,0,0,.235*m,.3+v*.35,.17*m),g.add(e,i.pants,0,.05,.02,0,0,0,.23*m,.13,.2),i.trim&&g.add(new Be(.1,.025,6,16),i.trim,0,p+.07,.02,Math.PI/2);for(const I of[-1,1])y([[I*.11,.05,.08],[I*.16,.16,.44],[I*.15,-.04,.62]],.075*m,i.pants)}for(const I of[-1,1]){const z=[I*.225*(i.dress?1:m),p,.02],T=[I*.31,p-.19,.24],S=[I*.17,.45,.6];y([z,T],i.dress?.068:.07*m,i.skin),y([T,S],.05,i.skin),g.add(e,i.sleeve||i.top,z[0],z[1]-.01,z[2]+.02,0,0,0,.1,.11,.1),i.long&&y([z,T,[S[0]*1.1,S[1]-.01,S[2]-.08]],.078,i.sleeve||i.top),g.ball(...S,.066,i.skin),g.add(e,i.shoes,I*.15,-.07,.68,0,0,0,.075,.06,.12)}if(g.beam([0,p,0],[0,p+.2,.02],.07,i.skin,!1,8),c.add(g.mesh(a,o)),i.back){const I=Va(i.back,.26,.2,{bg:i.top,fg:i.trim||"#fff",border:!1,font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900,glow:.1});I.position.set(0,.37,-.185),I.rotation.y=Math.PI,c.add(I)}h.position.set(0,p+.34,.03),c.add(h);const b=new Yt,M=new t;b.add(n,i.skin,0,.06,0,0,0,0,.255,.285,.255),b.add(e,i.skin,0,-.09,.05,0,0,0,.185,.14,.18),b.add(e,i.skin,0,.005,.262,0,0,0,.034,.034,.036);for(const I of[-1,1])if(b.add(e,i.skin,I*.255,.04,0,0,0,0,.035,.065,.05),b.add(e,"#ffffff",I*.098,.078,.213,0,I*.28,0,.062,.074,.04),b.add(e,i.eye,I*.097,.075,.236,0,I*.28,0,.044,.056,.032),b.add(e,"#0c0a0c",I*.097,.075,.252,0,I*.28,0,.026,.036,.022),b.ball(I*.082,.1,.274,.012,"#ffffff",!0),b.beam([I*.055,.175,.235],[I*.15,.18,.205],.013,i.brow||i.hair,!1,5),b.add(e,i.blush||"#ff9d94",I*.165,-.02,.185,0,I*.6,0,.04,.026,.014),i.lashes)for(const z of[0,1])b.beam([I*(.135+z*.014),.115-z*.02,.222-z*.01],[I*(.168+z*.014),.14-z*.025,.21-z*.01],.006,"#2a1a1a",!1,4);b.add(new Be(.062,.013,6,14,Math.PI),i.lips||"#a83f3f",0,-.075,i.beard?.262:.232,.15,0,Math.PI),b.add(e,"#ffffff",0,-.092,i.beard?.25:.222,0,0,0,.042,.014,.012);const L=i.hair,U=.045;if(M.add(n,L,U,0,.145,-.05,.27,.245,.255),M.add(e,L,U,0,.03,-.13,.225,.22,.15),i.style==="short"&&(M.add(e,L,U*1.5,.03,.33,.1,.17,.07,.13,.2,.3,0),M.add(e,L,U*1.2,-.09,.3,.13,.1,.07,.09)),i.style==="tousled")for(const[I,z,T,S]of[[0,.36,.08,.13],[.13,.3,.13,.11],[-.13,.31,.12,.12],[.04,.28,.19,.09],[-.06,.39,-.05,.13],[.12,.37,-.08,.11]])M.add(e,L,U*2,I,z,T,S,S*.6,S);if(i.style==="long"||i.style==="wavy"){const I=i.style==="wavy";for(const T of[-1,1])M.add(e,L,U,T*.13,.27,.12,.14,.07,.11,.3,0,-T*.4),M.add(e,L,U,T*.235,.02,.01,.06,.2,.11);const z=new t;z.add(e,L,U,0,-.06,-.02,.235,.2,.11);for(let T=0;T<4;T++)for(const S of[-1,0,1])z.add(e,T>1&&i.tips?i.tips:L,U*1.2,S*(.13+(I?.03*(T%2):0)),-.2-T*.12,-.03-T*.012-(I&&T%2?.03:0),.095,.11,.075);f.position.set(0,.02,-.17),f.add(d(z)),h.add(f)}if(i.beard){const I=i.grey;M.add(e,i.beard,.026,0,-.145,.1,.175,.1,.15),M.add(e,I,.026,0,-.19,.17,.085,.055,.07);for(const z of[-1,1])M.add(e,I,.024,z*.175,-.07,.08,.06,.12,.1),M.add(e,i.beard,.02,z*.05,-.04,.232,.055,.017,.02,0,0,-z*.2),M.add(e,I,.03,z*.235,.07,-.02,.035,.08,.08)}if(i.extra==="pop"){for(const I of[-1,1])b.add(e,"#ff3f98",I*.1,.345,.16,-.75,0,0,.085,.07,.02),b.ball(I*.262,-.045,.02,.022,"#ffe27a",!0);b.beam([-.03,.35,.17],[.03,.35,.17],.012,"#ffe27a"),b.beam([.26,.03,.04],[.12,-.1,.27],.008,"#2a2a33"),b.ball(.11,-.105,.275,.022,"#2a2a33")}if(i.extra==="flower"){for(let I=0;I<6;I++){const z=I*1.047;b.add(e,"#ff6fa8",-.235+Math.cos(z)*.05,.23+Math.sin(z)*.06,.15,0,-.6,0,.042,.042,.02)}b.ball(-.245,.23,.17,.028,"#ffd23f")}return i.extra==="band"&&b.add(new Be(.262,.026,6,26),"#ffffff",0,.2,-.01,Math.PI/2-.12,0,0,1,1,1.6),h.add(d(M),b.mesh(a,o)),c.scale.setScalar(i.big||1),{an:c,head:h,tail:f,furs:u}}const Uo=new Map;function D1(i,t){const e=i+"|"+t;if(Uo.has(e))return Uo.get(e);const n=new mn({vertexColors:!0});return n.onBeforeCompile=s=>{s.uniforms.uT=Ii.time,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float fl; varying float vL; varying vec3 vB; varying float vF; uniform float uT;`).replace("#include <begin_vertex>",`vL = float(gl_InstanceID)/${(i-1).toFixed(1)}; vB = position; vF = fl;
        vec3 transformed = position + normal*fl*vL; float cv = vL*vL*fl;
        transformed.y -= cv*.55; transformed.z -= cv*.35; transformed.x += sin(uT*7.+position.y*9.+position.z*5.)*cv*.16;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      varying float vL; varying vec3 vB; varying float vF;
      float h3(vec3 p){ p=fract(p*.3183099+vec3(.71,.113,.419)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }`).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 q = vB*${t.toFixed(1)}; vec3 id=floor(q); float r=.35+.65*h3(id);
      if (vL>.001) { if (r<vL || length(fract(q)-.5) > .78*(1.-vL/r*.85)) discard; }
      diffuseColor.rgb *= mix(vF>.02 ? .60 : .95, 1.12, vL) * (.92+.16*h3(id+3.));`)},Uo.set(e,n),n}const U1=new pe;class ua{constructor(){this.g=[]}add(t,e,n,s,r,a,o=1,l=o,c=o,h=0,f=0,u=0,d){const g=t.index?t.toNonIndexed():t.clone();g.deleteAttribute("uv"),g.applyMatrix4(new pe().compose(new W(s,r,a),new Li().setFromEuler(new ln(h,f,u)),new W(o,l,c))),_r(g,e);const v=g.attributes.position.count,m=g.attributes.position,p=g.attributes.color,y=new Bt;if(d)for(let b=0;b<v;b++)y.setRGB(p.getX(b),p.getY(b),p.getZ(b)),d(y,m.getX(b),m.getY(b),m.getZ(b)),p.setXYZ(b,y.r,y.g,y.b);return g.setAttribute("fl",new Te(new Float32Array(v).fill(n),1)),this.g.push(g),this}mesh(t,e){const n=Yn(this.g),s=new Ji(n,D1(t,e),t);for(let r=0;r<t;r++)s.setMatrixAt(r,U1);return s.frustumCulled=!1,s.castShadow=!1,s}}let me,va,Mi;function Gf(i){me=i?new ke(1,11,8):new ke(1,18,13),va=i?new ke(1,16,11):new ke(1,26,18),Mi=i?new Nn(1,1,9,2):new Nn(1,1,16,4)}Gf(!1);let yi,zn,Ei;const Xa=()=>{yi||(yi=new mn({vertexColors:!0})),zn||(zn=new je({vertexColors:!0})),Ei||(Ei=new fc({vertexColors:!0,shininess:90,specular:7829367}))},ai={bean:{name:"Bean",fur:"#fffdf6",belly:"#fff4e2",ear:"point",mane:"#e8293b",len:.135,muzzle:1,scarf:"#ff5fa2",kart:["#e23b3b","#fff1d0","#ffc93c"],eye:"#2a1610",underbite:!0},tiger:{name:"Tiger",fur:"#ee8a34",belly:"#ffe9cf",ear:"cat",len:.06,muzzle:.62,stripes:"#a84e14",scarf:"#3b82c4",kart:["#14161c","#ff9f1c","#ff8a1c"],dot:"#ff9f1c",ride:"cycle",drool:!0,eye:"#3f7d2c",whisk:!0,speed:1},pinky:{name:"Pink Horse",fur:"#ff9ecb",belly:"#ffd3e6",ear:"point",mane:"#a64dff",len:.045,muzzle:1.75,scarf:"#ffe066",kart:["#a64dff","#ffd3f0","#6ef3ff"],eye:"#3a1a4a",speed:1.015},major:{name:"Major the Bear",fur:"#7a5033",belly:"#b98a5e",ear:"round",len:.11,muzzle:1.05,scarf:"#7bc950",kart:["#3f7d4e","#e9dcc0","#d9a441"],eye:"#1d120c",big:1.12,speed:.985},nugget:{name:"Nugget",fur:"#b06a35",belly:"#fbe6c8",ear:"tuft",len:.07,muzzle:.7,scarf:"#ffd23f",kart:["#f2b705","#4a3728","#ffffff"],eye:"#1d120c",big:.88,bush:!0,speed:1},lola:{name:"Lola",person:!0,ride:"sleek",kart:["#ff7ac0","#ffffff","#7df0c4"],skin:"#f8cdb0",hair:"#f3cf6e",tips:"#ff9fd0",style:"long",eye:"#3f86c9",brow:"#b98f45",lashes:!0,lips:"#e0567f",top:"#c9a6ff",sleeve:"#ffffff",long:!0,trim:"#ff5fa2",pants:"#30344a",shoes:"#ffffff",extra:"pop",big:.98},indigo:{name:"Indigo",person:!0,ride:"pickup",kart:["#3f9150","#fff1d0","#8a5a34"],skin:"#f1c3a2",hair:"#6b3f26",style:"wavy",eye:"#5a7a3a",lashes:!0,lips:"#c23a55",top:"#4a3a9c",trim:"#ffd23f",dress:!0,shoes:"#c23a55",extra:"flower"},dan:{name:"Dan",person:!0,ride:"cyber",kart:["#b9c0c8","#2a2d33","#ffd23f"],skin:"#efbd9c",hair:"#dcb863",style:"short",beard:"#cdb27c",grey:"#b3b0a8",eye:"#4a86b8",brow:"#b99a5a",tall:.2,slim:.82,top:"#1f8a5b",trim:"#ffd23f",pants:"#3d4a66",shoes:"#7a5033"},asa:{name:"Asa",person:!0,ride:"gamepad",kart:["#2f6fe8","#ffffff","#ff8a2a"],skin:"#f8cdb0",hair:"#efc865",style:"tousled",eye:"#4a86b8",brow:"#b98f45",top:"#e8323f",trim:"#ffffff",back:"10",pants:"#ffffff",shoes:"#ff8a2a",extra:"band",big:.9},griff:{name:"Griff",fur:"#8d8f98",belly:"#e9e6df",ear:"flop",len:.15,muzzle:1.1,scarf:"#e4572e",kart:["#20262e","#61e8a0","#ff5f8f"],eye:"#1d120c",speed:.99}};function _i(i,t=!1,e=24){Xa();const n=ai[i],s=new ve,r=new ve;s.add(r);const a=t?e:10,o=t?58:46,[l,c,h]=n.kart,f=new Yt,u=I1[n.ride],d=(u==null?void 0:u.seat)||[0,.42,-.28];if(u)u.build(f,n.kart,r),r.add(f.mesh(Ei,zn));else{f.box(0,.2,0,.95,.14,2.15,"#33353b"),f.add(new ke(1,20,12),l,0,.42,.98,0,0,0,.46,.24,.62),f.add(new ue(.24,.24,1.35,14),l,.56,.4,-.05,Math.PI/2,0,0,1,1,.85),f.add(new ue(.24,.24,1.35,14),l,-.56,.4,-.05,Math.PI/2,0,0,1,1,.85);for(const S of[-1,1])f.ball(S*.56,.4,.62,.235,l,!1,.86),f.ball(S*.56,.4,-.72,.235,l,!1,.86),f.box(S*.56,.6,-.05,.12,.03,1.2,c);f.box(0,.62,1,.16,.05,.85,c),f.box(0,.3,-.95,.9,.3,.42,l),f.box(0,.5,-.62,.74,.74,.16,"#2b2b31"),f.box(0,1.2,-.62,.62,.12,.17,h);for(const S of[-1,1])f.add(new ue(.085,.11,.5,10),"#c9ced6",S*.27,.72,-1.14,-1,0,0),f.add(new ue(.06,.06,.04,10),"#17181b",S*.27,.85,-1.36,-1,0,0);if(t){f.beam([-.42,.34,1.62],[.42,.34,1.62],.075,"#ffe9b5");for(const S of[-1,1])for(const x of[-1,1])f.ball(S*.47,.34+x*.075,1.62,.105,"#ffe9b5");f.box(0,.82,-1.02,.95,.045,.3,h);for(const S of[-1,1])f.box(S*.42,.55,-1.02,.05,.3,.2,h)}else f.beam([-.46,.32,1.55],[.46,.32,1.55],.06,"#c9ced6");f.box(0,.3,-1.18,.34,.1,.06,"#ff3b30",0,!0),r.add(f.mesh(Ei,zn))}const g=[];for(const[S,x,_]of(u==null?void 0:u.wheels)||[[.66,.82,.29],[-.66,.82,.29],[.68,-.74,.34],[-.68,-.74,.34]]){const w=new Yt,A=Math.sign(S)||1;if(u)u.wheel(w,A,_,n.kart);else{w.add(new ue(_,_,.3,18),"#202024",0,0,0,0,0,Math.PI/2),w.add(new ue(_*.62,_*.62,.32,14),h,0,0,0,0,0,Math.PI/2),w.add(me,c,A*.16,-.03,0,0,0,0,.02,_*.24,_*.28);for(const H of[-.6,0,.6])w.add(me,c,A*.16,Math.cos(H)*_*.38,Math.sin(H)*_*.42,0,0,0,.02,_*.1,_*.1);for(let H=0;H<9;H++){const N=H/9*6.283;w.add(new An(.32,.05,.07),"#37373d",0,Math.cos(N)*_,Math.sin(N)*_,-N,0,0)}}const P=new ve;P.position.set(S,_,x);const F=w.mesh(yi,zn);P.add(F),(u!=null&&u.bike?r:s).add(P),g.push({g:P,spin:F,r:_,front:x>0})}const v=[],m=S=>(v.push(S),S),p=new ve;{const S=new Yt;S.add(new Be(.2,.035,8,20),"#1b1b1f",0,0,0),S.box(0,-.02,0,.36,.04,.03,h),p.add(S.mesh(yi,zn)),p.visible=!(u!=null&&u.bike),p.position.set(0,d[1]+.44,d[2]+.7),p.rotation.x=-.5,r.add(p)}let y,b,M,L,U,I;if(n.person){const S=L1(n,{Fur:ua,BALL:me,BIG:va,L:a,D:o,mat:yi,glowMat:zn,shiny:Ei});({an:y,head:b,tail:M}=S),v.push(...S.furs),y.position.set(...d),r.add(y)}else{y=new ve,y.position.set(...d),y.scale.setScalar(n.big||1),r.add(y);const S=n.stripes?(N,G,j,vt)=>{Math.sin(j*26+Math.abs(G)*7)*.5+.5>.68&&vt<.22&&N.lerp(new Bt(n.stripes),.8)}:null,x=new ua;x.add(t?va:me,n.fur,n.len,0,.3,0,.27,.36,.25,0,0,0,S).add(me,n.belly,n.len*1.15,0,.36,.12,.2,.25,.16);for(const N of[-1,1])x.add(me,n.fur,n.len*.6,N*.24,.4,.2,.095,.095,.27,.35,-N*.25,0,S),x.add(me,n.belly,n.len*.45,N*.165,.43,.52,.09,.085,.1),x.add(me,n.fur,n.len*.6,N*.2,.06,.3,.11,.1,.27,0,N*.1,0,S);y.add(m(x.mesh(a,o)));const _=new Yt;_.add(new Be(.215,.055,8,20),n.scarf,0,.6,.02,Math.PI/2-.12),_.ball(0,.52,.27,.05,"#ffd23f"),y.add(_.mesh(yi,zn)),U=new oe(new $n(.2,.62,1,6).translate(0,-.31,0).rotateX(1.35).toNonIndexed(),new mn({color:n.scarf,side:Ze})),U.position.set(.05,.62,-.2),y.add(U),b=new ve,b.position.set(0,.86,.05),y.add(b);const w=new ua,A=n.muzzle,P=new Yt;w.add(t?va:me,n.fur,n.len,0,.06,0,.33,.3,.3,0,0,0,S);for(const N of[-1,1])w.add(me,n.belly,n.len*1.15,N*.15,-.06,.14,.16,.15,.15);if(w.add(me,n.belly,n.len*.42,0,-.06,.24+A*.06,.135,.1,.1+A*.075),w.add(me,n.belly,n.len*.7,0,-.17,.2,.13,.09,.12),n.len>.1)for(const N of[-1,1])w.add(me,n.fur,n.len*.75,N*.125,.235,.2,.085,.045,.05);const F=.33+A*.135;for(const N of[-1,1]){if(n.ear==="point"||n.ear==="cat"||n.ear==="tuft"){const G=n.ear==="cat"?.24:n.ear==="tuft"?.26:.34;w.add(Mi,n.fur,n.len*.4,N*.22,.36,-.02,.125,G,.06,0,0,-N*.3,S),P.add(Mi,"#ff9aa8",N*.222,.35,.035,0,0,-N*.3,.085,G*.78,.035),n.ear==="tuft"&&w.add(Mi,"#5b3018",.05,N*.275,.52,-.02,.03,.14,.03,0,0,-N*.3)}if(n.ear==="round"&&(w.add(me,n.fur,n.len*.5,N*.25,.3,-.02,.11,.11,.06),P.ball(N*.25,.3,.045,.06,n.belly)),n.ear==="flop"&&w.add(me,n.fur,n.len,N*.33,.02,0,.07,.2,.12,0,0,N*.2),P.add(me,"#ffffff",N*.13,.07,.31,0,N*.2,0,.085,.095,.055),P.add(me,n.eye,N*.131,.068,.338,0,N*.2,0,.068,.08,.048),P.add(me,"#050505",N*.132,.066,.358,0,N*.2,0,.042,.054,.036),P.ball(N*.115,.105,.392,.021,"#ffffff",!0),P.ball(N*.152,.045,.39,.01,"#ffffff",!0),n.whisk)for(const G of[-.12,.04])P.beam([N*.08,-.06,F-.05],[N*.36,-.05+G,F-.1],.005,"#fff",!1,3)}if(i==="pinky"){for(const N of[-1,1])P.ball(N*.06,-.05,F+.01,.022,"#c2477f");P.add(Mi,"#ffe27a",0,.5,.12,.35,0,0,.05,.34,.05)}else P.add(me,"#1c1416",0,-.015,F-.015,0,0,0,.062,.046,.042),P.ball(.02,.008,F+.018,.011,"#ffffff",!0);if(P.add(new Be(.055,.011,6,12,Math.PI),"#3a1c1c",.052,-.085,F-.05,0,0,Math.PI),P.add(new Be(.055,.011,6,12,Math.PI),"#3a1c1c",-.052,-.085,F-.05,0,0,Math.PI),n.underbite)for(const N of[-1,1])P.add(Mi,"#ffffff",N*.045,-.105,F-.025,0,0,0,.013,.045,.013);if(n.mane)for(let N=0;N<6;N++){const G=.75-N*.42;w.add(me,n.mane,n.ear==="point"&&t?.15:.13,0,.06+Math.cos(G)*.3,Math.sin(G)*.29,.045,.07,.075)}const H=m(w.mesh(a,o));b.add(H,P.mesh(Ei,zn)),L=new ve,L.add(new Yt().add(me,"#ff6f8f",0,-.045,.02,.35,0,0,.042,.07,.016).mesh(yi)),L.position.set(.02,-.11,F-.04),b.add(L),n.drool&&(I=new oe(new ke(1,10,8),new fc({color:14218239,transparent:!0,opacity:.75,shininess:120})),I.position.set(.05,-.12,F-.02),b.add(I)),M=new ve,M.position.set(0,.2,-.22);{const N=new ua;if(n.bush)N.add(me,n.fur,.15,0,.5,-.2,.15,.48,.16,.1).add(me,n.fur,.15,0,.98,-.05,.14,.14,.16);else if(n.ear==="cat")for(let G=0;G<7;G++)N.add(me,G%2?n.stripes:n.fur,.045,0,G*.12,-.12-Math.sin(G*.5)*.12,.055,.09,.055);else N.add(me,i==="pinky"?n.mane:n.fur,n.len*1.25,0,.2,-.1,.07,.24,.075,-.45);M.add(m(N.mesh(a,o)))}y.add(M)}const z=new oe(Yn([new ke(.4,10,8).translate(0,1.34,-.2),new rc(.28,.4,4,8).translate(0,.75,-.28)]),new je({colorWrite:!1,depthWrite:!1}));z.castShadow=!0,r.add(z);const T=new oe(_i.bg||(_i.bg=new $n(3.1,4.3).rotateX(-Math.PI/2)),_i.bm||(_i.bm=new je({color:0,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-5,alphaMap:Pi(hi(64,64,S=>{const x=S.createRadialGradient(32,32,6,32,32,32);x.addColorStop(0,"#fff"),x.addColorStop(1,"#000"),S.fillStyle=x,S.fillRect(0,0,64,64)}),!1)})));return T.position.y=.07,s.add(T),{bike:!!(u!=null&&u.bike),drool:I,sway:n.person?.07:i==="nugget"?.12:.5,glow:n.kart[2],blob:T,root:s,body:r,wheels:g,steer:p,head:b,tail:M,tongue:L,scarf:U,an:y,furs:v,layers:a,id:i,name:n.name,phase:Math.random()*9}}function Vf(i,t,e,n){var o;const s=e+i.phase;for(const l of i.wheels)l.spin.rotation.x+=t.speed*n/l.r,l.front&&(l.g.rotation.y=t.steer*.45),l.g.position.y=l.r-(t.air&&!i.bike?.12:0);if(i.steer.rotation.z=-t.steer*1.4,i.body.rotation.z+=((t.lean||0)*(i.bike?-4.5:1)-i.body.rotation.z)*Math.min(1,n*9),i.body.position.y=Math.sin(s*31)*.008+Math.min(1,Math.abs(t.speed)/20)*Math.sin(s*23)*.012,i.body.rotation.x+=((t.boost?-.09:0)-i.body.rotation.x)*Math.min(1,n*7),i.head.rotation.y+=(t.steer*.5-i.head.rotation.y)*Math.min(1,n*8),i.head.rotation.z=-t.steer*.12+Math.sin(s*2.1)*.03,i.head.rotation.x=t.bark>0?-.45*Math.sin(Math.min(1,t.bark)*3.14):Math.sin(s*3)*.03+(t.air?.15:0),i.head.scale.setScalar(1+(t.bark>0?.14*t.bark:0)),i.tail.rotation.z=Math.sin(s*(t.boost?26:13))*i.sway,i.drool){const l=s*.45%1,c=.02+l*.13;i.drool.scale.set(.014,c,.014),i.drool.position.y=-.12-c}if(!i.scarf)return;i.tongue.rotation.x=-.5*Math.min(1,Math.abs(t.speed)/25)+Math.sin(s*17)*.2,i.tongue.rotation.z=Math.sin(s*11)*.4;const r=i.scarf.geometry.attributes.position,a=.04+Math.min(1,Math.abs(t.speed)/25)*.06;(o=i.scarf.userData).b||(o.b=r.array.slice());for(let l=0;l<r.count;l++){const c=i.scarf.userData.b[l*3+2];r.setY(l,i.scarf.userData.b[l*3+1]+Math.sin(c*11+s*19)*a*-c*2+-c*(.1+a*3))}r.needsUpdate=!0}function N1(){Xa();const i=new Yt,t="#9a5a2c";return i.add(me,t,0,.26,0,.5,0,0,.13,.22,.15),i.ball(0,.5,.13,.12,t),i.ball(0,.28,.1,.1,"#f6dfbf"),i.ball(.05,.53,.23,.02,"#111").ball(-.05,.53,.23,.02,"#111").ball(0,.49,.25,.015,"#111"),i.add(Mi,t,.06,.62,.1,0,0,0,.03,.1,.03).add(Mi,t,-.06,.62,.1,0,0,0,.03,.1,.03),i.add(me,"#b9743d",0,.45,-.24,-.2,0,0,.1,.32,.12).add(me,"#b9743d",0,.74,-.24,.5,0,0,.1,.12,.16),i.ball(0,.33,.24,.055,"#7d5526"),i.mesh(yi)}function qa(i=!0,t=1,e=14){Xa();const n=new Yt,s=i?"#ffc21a":"#fff3d6";n.beam([-.42*t,0,0],[.42*t,0,0],.13*t,s,!1,Math.min(10,e));for(const r of[-1,1])for(const a of[-1,1])n.add(new ke(.17*t,e,Math.round(e*.7)),s,r*.47*t,a*.12*t,0);return n.mesh(Ei)}function F1(i,t=0){Xa();const e=new Yt,n=t===1,s=t===2;if(e.box(0,.38,0,1.85,.62,4.4,i),e.box(0,.32,2.2,1.8,.28,.2,"#c9ccd1").box(0,.32,-2.2,1.8,.28,.2,"#c9ccd1"),n){e.box(0,1,.35,1.7,.68,1.6,"#24313c"),e.box(0,1.66,.35,1.6,.07,1.5,i);for(const r of[-1,1])e.box(r*.87,1,-1.35,.1,.3,1.7,i);e.box(0,1,-2.15,1.8,.3,.1,i)}else{const r=s?3.5:2.3,a=s?-.3:-.25;e.add(new ue(.8,1,1,4).rotateY(Math.PI/4),"#24313c",0,s?1.45:1.3,a,0,0,0,1.22,s?.95:.66,r*.72),e.box(0,s?1.9:1.6,a,1.36,.07,r*.74,i)}for(const r of[-.86,.86])for(const a of[-1.4,1.4])e.add(new ue(.36,.36,.26,14),"#1b1b1e",r,.36,a,0,0,Math.PI/2),e.add(new ue(.19,.19,.28,10),"#b9bec6",r,.36,a,0,0,Math.PI/2);for(const r of[-1,1])e.box(r*.65,.66,2.21,.36,.16,.06,"#fff7d8",0,!0),e.box(r*.68,.7,-2.21,.3,.14,.06,"#ff3024",0,!0);return e.mesh(Ei,zn)}const Ll=33,Dl=47,Bn=(i,t,e)=>Math.max(t,Math.min(e,i));class z1{constructor(t){this.t=t,this.r=1.05,this.out={},this.reset(0,0,0),this.meter=50}reset(t,e,n,s){const r=this.t.surface(t,e,s??1e9);Object.assign(this,{x:t,z:e,y:r.h,a:n,vx:0,vz:0,vy:0,speed:0,lat:0,steer:0,drift:0,charge:0,boost:0,air:!1,airT:0,spin:0,shield:0,road:!0,way:-1,pitch:0,roll:0,events:[]})}hit(t=1.1){return this.shield>0||this.spin>0?!1:(this.spin=t,this.vx*=.35,this.vz*=.35,this.drift=0,this.boost=0,!0)}step(t,e){const n=this.t,s=this.events;let r=Math.sin(this.a),a=Math.cos(this.a),o=this.vx*r+this.vz*a,l=this.vx*a-this.vz*r;this.spin=Math.max(0,this.spin-t),this.shield=Math.max(0,this.shield-t),this.boost=Math.max(0,this.boost-t);const c=this.spin?0:e.gas,h=this.spin?0:e.brake,f=this.spin?0:Bn(e.steer,-1,1);this.steer+=(f-this.steer)*Math.min(1,t*11),this.zooming=!1,e.zoom&&this.meter>0&&!this.spin&&c>=0&&(this.zooming=!0,this.meter=Math.max(0,this.meter-27*t),this.boost=Math.max(this.boost,.12));const u=this.boost>0,d=!this.road&&!u,g=(u?Dl:d?Ll*.62:Ll)*(this.help||1);if(!this.air){if(c>0||u){const w=u?1:c;o+=(u?40:21)*w*Math.max(-.6,1-o/(g*Math.max(.3,w)))*t,o>g&&(o-=(o-g)*1.6*t)}else o-=Math.sign(o)*Math.min(Math.abs(o),(d?11:5.5)*t);if(h>0&&(o=o>.5?o-42*h*t:Math.max(-11,o-17*h*t)),o-=Bn(this.slope||0,-.35,.35)*9*t,e.drift&&!this.drift&&Math.abs(f)>.25&&o>11&&(this.drift=Math.sign(f),this.charge=0,this.vy=2.6,this.air=!0,this.hop=!0,s.push("hop")),this.drift)if(!e.drift||o<7){if(this.charge>.75){const w=this.charge>1.7;this.boost=w?1.15:.6,this.meter=Math.min(100,this.meter+(w?14:7)),s.push(w?"turbo2":"turbo")}this.drift=0,this.charge=0}else{const w=this.charge;this.charge+=t*(.65+.55*Math.max(0,f*this.drift)),(w<.75&&this.charge>=.75||w<1.7&&this.charge>=1.7)&&s.push("charge")}}const v=Math.abs(o),m=Math.min(1,v/7)*(2.35-1.05*Math.min(1,v/Dl))*(o<-.5?-1:1),p=this.drift?(this.drift*1.18+f*.92)*Math.min(1,v/12):this.steer*m;this.a+=p*t*(this.air&&!this.hop?.45:1);const y=this.drift?3:d?5.5:10.5;if(l*=Math.exp(-(this.air?.6:y)*t),this.lat=l,this.speed=o,this.vx=r*o+a*l,this.vz=a*o-r*l,!this.air){const w=this.drift?2.4:9.5;r=Math.sin(this.a),a=Math.cos(this.a);const A=this.vx*r+this.vz*a,P=this.vx*a-this.vz*r,F=Math.hypot(A,P),H=Math.exp(-w*t),N=P*H,G=Math.sign(A||1)*Math.sqrt(Math.max(0,F*F-N*N));this.vx=r*G+a*N,this.vz=a*G-r*N}this.x+=this.vx*t,this.z+=this.vz*t;const b=40;this.edge=!1;for(const[w,A,P,F]of[["x","vx",n.x0+b,n.x1-b],["z","vz",n.z0+b,n.z1-b]])this[w]<P&&(this[w]=P,this[A]=Math.abs(this[A])*.5,this.edge=!0),this[w]>F&&(this[w]=F,this[A]=-Math.abs(this[A])*.5,this.edge=!0);const M=n.collide(this,this.r,this.y);if(M){const w=this.vx*M.nx+this.vz*M.nz;if(w<0){const A=w<-9?.82:.965;this.vx=(this.vx-M.nx*w*1.32)*A,this.vz=(this.vz-M.nz*w*1.32)*A,w<-5&&(s.push("bump"),this.impact=Math.min(1,-w/25),w<-13&&(this.drift=0,this.charge=0))}}const L=n.surface(this.x,this.z,this.y+.5,this.out),U=this.y;if(this.road=L.road,L.way>=0&&(this.way=L.way),this.deck=L.deck,this.air)this.vy-=24*t,this.y+=this.vy*t,this.airT+=t,this.y<=L.h&&(this.y=L.h,this.air=!1,!this.hop&&this.airT>.35&&(s.push("land"),this.airT>.75&&(this.meter=Math.min(100,this.meter+12),s.push("bigair"))),this.lastAir=this.airT,this.airT=0,this.hop=!1,this.vy=0);else{const w=(L.h-U)/t;this.y+this.vy*t-12*t*t-L.h>(this.vy>3.6?.02:.3)?(this.air=!0,this.airT=0,this.y=Math.max(L.h,U+this.vy*t),this.vy>5&&s.push("jump")):(this.y=L.h,this.vy+=(Bn(w,-14,12)-this.vy)*Math.min(1,t*22))}r=Math.sin(this.a),a=Math.cos(this.a);const I=(w,A)=>{const P=n.surface(this.x+w,this.z+A,this.y+.5,{}).h;return Math.abs(P-this.y)>.75?this.y:P},z=I(r,a),T=I(-r,-a),S=I(a*.7,-r*.7),x=I(-a*.7,r*.7);this.slope=this.air?0:(z-T)/2;const _=Math.min(1,t*(this.air?2:12));this.pitch+=((this.air?Bn(-this.vy*.03,-.25,.3):-Math.atan2(Bn(z-T,-1.6,1.6),2))-this.pitch)*_,this.roll+=((this.air?0:Math.atan2(Bn(S-x,-1,1),1.4))-this.roll)*_}}function O1(i,t=24,e=Ll){const n=i.length,s=i.map((r,a)=>{const o=i[(a+n-2)%n],l=i[(a+2)%n],c=Math.atan2(r.x-o.x,r.z-o.z),h=Math.atan2(l.x-r.x,l.z-r.z);let f=Math.abs(h-c);f>Math.PI&&(f=2*Math.PI-f);const u=f/(Math.hypot(l.x-r.x,l.z-r.z)||1);return Math.min(e,Math.max(9,Math.sqrt(t/Math.max(u,1e-4))))});for(let r=0;r<2;r++)for(let a=n-1;a>=0;a--){const o=(a+1)%n,l=Math.hypot(i[o].x-i[a].x,i[o].z-i[a].z);s[a]=Math.min(s[a],Math.sqrt(s[o]**2+40*l))}return s}class B1{constructor(t,e,n,s,r,a){Object.assign(this,{t,P:e,V:n,id:s,skill:a,s:0,lap:0,lane:r,want:r,v:0,spin:0,boost:0,item:0,shield:0,x:0,z:0,y:0,a:0,steer:0,think:Math.random()*3,wob:Math.random()*9}),this.n=e.length}get prog(){return this.lap*this.n+this.s}at(t,e=0){const n=this.n,s=Math.floor(t),r=t-s,a=this.P[(s%n+n)%n],o=this.P[((s+1)%n+n)%n],l=this.P[((s+2)%n+n)%n],c=Math.hypot(o.x-a.x,o.z-a.z)||1,h=Math.atan2(o.x-a.x,o.z-a.z);let u=Math.atan2(l.x-o.x,l.z-o.z)-h;u>Math.PI&&(u-=2*Math.PI),u<-Math.PI&&(u+=2*Math.PI);const d=h+u*r;return{x:a.x+(o.x-a.x)*r+Math.cos(d)*e,z:a.z+(o.z-a.z)*r-Math.sin(d)*e,y:a.y+(o.y-a.y)*r,h:d,l:c,bend:u}}hit(t=1.3){return this.spin>0||this.shield>0?!1:(this.spin=t,!0)}step(t,e,n){this.spin=Math.max(0,this.spin-t),this.boost=Math.max(0,this.boost-t),this.shield=Math.max(0,this.shield-t),this.think-=t;const s=(this.prog-e)*4,r=Bn(1-s/900,.84,1.13);let a=n?this.V[Math.floor(this.s)%this.n]*this.skill*r:0;this.boost>0&&(a=Math.max(a,40)),this.spin>0&&(a=3),this.v+=Bn(a-this.v,-40*t,17*t);const o=this.at(this.s);this.s+=this.v*t/o.l,this.s>=this.n&&(this.s-=this.n,this.lap++),this.s<0&&(this.s+=this.n,this.lap--),this.think<=0&&(this.think=1.5+Math.random()*3,this.want=(Math.random()-.5)*5),this.lane+=Bn(this.want-this.lane,-2.2*t,2.2*t);const l=this.at(this.s,this.lane),c=this.t.surface(l.x,l.z,l.y+1.6,{}).h;let h=l.h-this.a;for(;h>Math.PI;)h-=2*Math.PI;for(;h<-Math.PI;)h+=2*Math.PI;this.x=l.x,this.z=l.z,this.y+=(c-this.y)*Math.min(1,t*14),Math.abs(c-this.y)>3&&(this.y=c),this.steer+=(Bn(h*4+l.bend*2.5,-1,1)-this.steer)*Math.min(1,t*8),this.a+=h*Math.min(1,t*9),this.speed=this.v}}const Wf=[{id:"high",name:"High Street Home Run",icon:"🏡",laps:3,start:[-309,-96],blurb:"Off the line on High Street, along Main, down Mill and home up Neal.",pts:[[-298,-124],[4,-66],[-23,137],[-169,46],[-350,-14]]},{id:"mill",name:"Mill Street Dash",icon:"🏘️",laps:3,blurb:"Past the Del Oro, down to Lola’s corner and back by the Holbrooke.",pts:[[2,-30],[-23,137],[-146,290],[-232,226],[-143,-77]]},{id:"freeway",name:"Golden Center Zoomies",icon:"🛣️",laps:1,blurb:"Flat-out down the freeway, then home along Auburn Street.",pts:[[79,-71],[341,-110],[230,100],[107,260],[-125,500],[-262,684],[-393,1268],[85,1788],[263,2032],[377,1965],[81,1053],[105,224]]},{id:"mine",name:"Gold Rush Run",icon:"⛏️",laps:1,blurb:"Up the hill to Empire Mine, then plunge back down Colfax Highway.",pts:[[113,351],[81,1053],[978,1160],[1363,1211],[1315,945],[1137,831],[759,476],[737,313],[153,230]]},{id:"fair",name:"Fairgrounds Fling",icon:"🎡",laps:1,blurb:"Out past the pines, round the fairgrounds and over the Brighton bridge.",pts:[[-299,609],[-591,1035],[-800,1175],[-1269,1533],[-1330,1290],[-1150,1130],[-1103,983],[-900,640],[-523,466],[-433,516]]}];class k1{constructor(t,e=420){this.n=e,this.i=0,this.p=new Float32Array(e*3).fill(-9999),this.c=new Float32Array(e*4),this.s=new Float32Array(e),this.d=Array.from({length:e},()=>({life:0}));const n=this.g=new Ae;n.setAttribute("position",new Te(this.p,3)),n.setAttribute("col",new Te(this.c,4)),n.setAttribute("size",new Te(this.s,1));const s=new Rn({transparent:!0,depthWrite:!1,uniforms:{h:{value:800}},vertexShader:"attribute vec4 col; attribute float size; varying vec4 v; uniform float h; void main(){ v=col; vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(180.,size*h/-q.z); }",fragmentShader:"varying vec4 v; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(v.rgb,v.a*smoothstep(.5,.12,d)); }"});this.m=s;const r=new bf(n,s);r.frustumCulled=!1,t.add(r)}add(t,e,n,s,r,a,o,l,c,h,f,u=.6,d=1.5,g=0){const v=this.i=(this.i+1)%this.n;Object.assign(this.d[v],{life:l,max:l,vx:s,vy:r,vz:a,size:o,a:u,grow:d,grav:g}),this.p.set([t,e,n],v*3),this.c.set([c,h,f,u],v*4),this.s[v]=o}update(t){for(let e=0;e<this.n;e++){const n=this.d[e];if(n.life<=0)continue;if(n.life-=t,n.life<=0){this.p[e*3+1]=-9999;continue}n.vy-=n.grav*t,this.p[e*3]+=n.vx*t,this.p[e*3+1]+=n.vy*t,this.p[e*3+2]+=n.vz*t;const s=n.life/n.max;this.c[e*4+3]=n.a*s,this.s[e]=n.size*(1+(1-s)*n.grow)}for(const e of["position","col","size"])this.g.attributes[e].needsUpdate=!0}}class H1{constructor(t,e=34){const n=Pi(hi(128,128,r=>{r.fillStyle="#fff",r.beginPath(),r.ellipse(64,84,27,22,0,0,7),r.fill();for(const[a,o]of[[26,54],[49,30],[79,30],[102,54]])r.beginPath(),r.ellipse(a,o,11,15,0,0,7),r.fill()}),!1),s=new $n(2.3,3.6).rotateX(-Math.PI/2).rotateY(Math.PI);this.n=e,this.m=new Ji(s,new je({map:n,transparent:!0,depthWrite:!1,color:16777215,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-6,fog:!1}),e),this.m.frustumCulled=!1,this.m.visible=!1,t.add(this.m),this.o=new Fe,this.c=new Bt;for(let r=0;r<e;r++)this.m.setColorAt(r,this.c)}show(t,e,n,s,r,a="#ff5fa2"){this.on=!0;const o=t.length,l=this.o;let c=0;for(let h=2;c<this.n&&h<60;h+=2){let f=e+h;if(n)f%=o;else if(f>=o-1)break;const u=t[f],d=t[n?(f+1)%o:f+1],g=Math.atan2(d.x-u.x,d.z-u.z),v=c%2?.65:-.65,m=u.x+Math.cos(g)*v,p=u.z-Math.sin(g)*v,y=1+.25*Math.max(0,Math.sin(s*7-c*.55)),b=r.surface(m,p,u.y+1.6,{}).h,M=Math.hypot(d.x-u.x,d.z-u.z)||1;l.position.set(m,b+.13,p),l.rotation.set(-Math.atan2(d.y-u.y,M),g,0,"YXZ"),l.scale.setScalar(y),l.updateMatrix(),this.m.setMatrixAt(c,l.matrix),this.m.setColorAt(c,this.c.set(a)),c++}this.m.count=c,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}hide(){this.on=this.m.visible=!1}}class G1{constructor(t,e=500){this.n=e,this.i=0,this.p=new Float32Array(e*18);const n=this.g=new Ae;n.setAttribute("position",new Te(this.p,3));const s=new oe(n,new je({color:1709336,transparent:!0,opacity:.45,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-4,side:Ze}));s.frustumCulled=!1,t.add(s),this.last={}}lift(){this.last={}}mark(t,e,n,s,r){const o=Math.cos(r)*.13,l=-Math.sin(r)*.13,c=[e+o,n,s+l],h=[e-o,n,s-l],f=this.last[t];if(this.last[t]=[c,h],!f||Math.hypot(f[0][0]-c[0],f[0][2]-c[2])>4)return;const u=this.i=(this.i+1)%this.n;this.p.set([...f[0],...f[1],...c,...f[1],...h,...c],u*18),this.g.attributes.position.needsUpdate=!0}}class V1{constructor(t,e=1600){const n=new Float32Array(e*3);for(let r=0;r<e*3;r++)n[r]=Math.random()*60;const s=new Ae;s.setAttribute("position",new Te(n,3)),this.u={c:{value:new W},t:{value:0},h:{value:800}},this.o=new bf(s,new Rn({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"uniform vec3 c; uniform float t,h; void main(){ vec3 p=position; p.y-=t*3.2; p.x+=sin(t*.8+position.z)*1.2+t*.7; p=mod(p-c,60.)-30.+c; vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(16.,h*.075/-q.z); }",fragmentShader:"void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,1.,1.,.85*smoothstep(.5,.1,d)); }"})),this.o.frustumCulled=!1,t.add(this.o)}}class W1{constructor(t,e,n=44){this.n=n,this.pts=[],this.p=new Float32Array(n*12),this.c=new Float32Array(n*12),this.col=new Bt(e);const s=this.g=new Ae,r=[];for(let a=0;a+1<n;a++)for(const o of[0,2]){const l=a*4+o;r.push(l,l+1,l+4,l+1,l+5,l+4)}s.setAttribute("position",new Te(this.p,3)),s.setAttribute("color",new Te(this.c,3)),s.setIndex(r),this.m=new oe(s,new je({vertexColors:!0,transparent:!0,opacity:.8,blending:Bo,depthWrite:!1,side:Ze,fog:!1})),this.m.frustumCulled=!1,t.add(this.m)}update(t,e,n,s){const r=this.pts;if(this.m.visible=s,!s){r.length=0;return}r[0]&&Math.hypot(t-r[0][0],n-r[0][2])>9&&(r.length=0);const a=r[0];(!a||Math.hypot(t-a[0],n-a[2])>.8)&&(r.unshift([t,e,n]),r.length>this.n-1&&r.pop());const o=h=>h?r[Math.min(h-1,r.length-1)]:[t,e,n];let l=.2,c=0;for(let h=0;h<this.n;h++){const f=o(h),u=o(h+1),d=f[0]-u[0],g=f[2]-u[2],v=Math.hypot(d,g),m=(1-h/this.n)**1.5*.75;v>.05&&(l=g/v*.2,c=-d/v*.2),this.p.set([f[0],f[1]+.12,f[2],f[0],f[1]+.85,f[2],f[0]-l,f[1]+.13,f[2]-c,f[0]+l,f[1]+.13,f[2]+c],h*12);for(let p=0;p<4;p++){const y=p?m:m*.35;this.c.set([this.col.r*y,this.col.g*y,this.col.b*y],h*12+p*3)}}this.g.attributes.position.needsUpdate=this.g.attributes.color.needsUpdate=!0}}const $h=()=>({steer:0,gas:0,brake:0,drift:!1,zoom:!1}),mc=[$h(),$h()],Ia=new Set,La=[new Set,new Set],js=[0,0],Yh=[!1,!1],X1=[{},{}];let ie={},nr=!1,ir=/Tesla|QtCar/i.test(navigator.userAgent);const Kh={ArrowLeft:"0l",KeyA:"0l",ArrowRight:"0r",KeyD:"0r",ArrowUp:"0u",KeyW:"0u",ArrowDown:"0d",KeyS:"0d",Space:"0drift",ShiftLeft:"0zoom",ShiftRight:"0zoom",KeyX:"0zoom"},Zh={KeyA:"0l",KeyD:"0r",KeyW:"0u",KeyS:"0d",Space:"0drift",ShiftLeft:"0zoom",ArrowLeft:"1l",ArrowRight:"1r",ArrowUp:"1u",ArrowDown:"1d",Slash:"1drift",Period:"1zoom",ShiftRight:"1zoom"},q1={KeyB:["bark",0],KeyE:["bark",0],KeyZ:["bark",0],Comma:["bark",1],KeyR:["reset",0],KeyP:["pause"],Escape:["pause"],KeyM:["mute"]},$1={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down",Enter:"ok",Space:"ok"},Y1=()=>ir;function K1(i){nr=i,Xf()}const Ul=[];function Xf(){Ia.clear(),La.forEach(i=>i.clear()),Ul.forEach(i=>i())}function Z1(i){ie=i,ir&&document.body.classList.add("touching"),addEventListener("keydown",t=>{var s,r;if(t.metaKey||t.ctrlKey||t.altKey||(/^(Arrow|Space|Slash)/.test(t.code)&&t.preventDefault(),t.repeat))return;Ia.add((nr?Zh:Kh)[t.code]);const e=q1[t.code];e&&((s=ie[e[0]])==null||s.call(ie,nr?e[1]:0));const n=$1[t.code];n&&((r=ie.nav)!=null&&r.call(ie,n))&&t.preventDefault()}),addEventListener("keyup",t=>Ia.delete((nr?Zh:Kh)[t.code])),addEventListener("blur",Xf),addEventListener("pointerdown",t=>{var e;t.pointerType==="touch"&&!ir&&(ir=!0,document.body.classList.add("touching"),(e=ie.touch)==null||e.call(ie))},!0),addEventListener("contextmenu",t=>t.preventDefault())}function J1(i,t){const e=i.querySelector(".stick"),n=e.firstElementChild;let s=null,r=0,a=55;const o=l=>{js[t]=Math.max(-1,Math.min(1,l)),n.style.setProperty("--x",js[t]),n.classList.toggle("l",js[t]<-.25),n.classList.toggle("r",js[t]>.25)};e.addEventListener("pointerdown",l=>{if(s!==null)return;l.preventDefault(),s=l.pointerId,e.setPointerCapture(s);const c=n.getBoundingClientRect();a=c.width*.27,r=l.clientX>c.left&&l.clientX<c.right&&l.clientY>c.top-30?c.left+c.width/2:l.clientX,o((l.clientX-r)/a)}),e.addEventListener("pointermove",l=>{l.pointerId===s&&o((l.clientX-r)/a)});for(const l of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(l,c=>{c.pointerId===s&&(s=null,o(0))});Ul.push(()=>{s=null,o(0)});for(const l of i.querySelectorAll(".pads button")){const c=l.dataset.k,h=()=>{l.classList.remove("on"),La[t].delete(c)};Ul.push(h),l.addEventListener("pointerdown",f=>{var u;f.preventDefault(),l.setPointerCapture(f.pointerId),l.classList.add("on"),c==="bark"?(u=ie.bark)==null||u.call(ie,t):La[t].add(c)});for(const f of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(f,h)}}function j1(){var t,e,n;const i=[...((t=navigator.getGamepads)==null?void 0:t.call(navigator))||[]].filter(s=>s&&s.connected);for(let s=0;s<(nr?2:1);s++){const r=d=>Ia.has(s+d),a=La[s];let o=(r("l")?1:0)-(r("r")?1:0)-js[s],l=r("u")?1:0,c=r("d")||a.has("brake")?1:0,h=r("drift")||a.has("drift"),f=r("zoom")||a.has("zoom");ir&&!Yh[s]&&!c&&(l=1);const u=i[s];if(u){const d=y=>{var b,M;return((b=u.buttons[y])==null?void 0:b.pressed)||((M=u.buttons[y])==null?void 0:M.value)>.4},g=u.axes[0]||0,v=u.axes[1]||0;u.buttons.some(y=>y.pressed)&&(Yh[s]=!0),Math.abs(g)>.14&&(o-=Math.sign(g)*(Math.abs(g)-.14)/.86),d(14)&&(o+=1),d(15)&&(o-=1),l=Math.max(l,((e=u.buttons[7])==null?void 0:e.value)||0,d(0)?1:0),c=Math.max(c,((n=u.buttons[6])==null?void 0:n.value)||0,d(1)?1:0),h||(h=d(5)||d(4)),f||(f=d(2));const m=X1[s],p=(y,b,M)=>{b&&!m[y]&&M(),m[y]=b};p("y",d(3),()=>{var y;return(y=ie.bark)==null?void 0:y.call(ie,s)}),p("st",d(9),()=>{var y;return(y=ie.pause)==null?void 0:y.call(ie)}),p("bk",d(8),()=>{var y;return(y=ie.reset)==null?void 0:y.call(ie,s)}),p("ok",d(0),()=>{var y;return(y=ie.nav)==null?void 0:y.call(ie,"ok")}),p("l",d(14)||g<-.6,()=>{var y;return(y=ie.nav)==null?void 0:y.call(ie,"left")}),p("r",d(15)||g>.6,()=>{var y;return(y=ie.nav)==null?void 0:y.call(ie,"right")}),p("u",d(12)||v<-.6,()=>{var y;return(y=ie.nav)==null?void 0:y.call(ie,"up")}),p("d",d(13)||v>.6,()=>{var y;return(y=ie.nav)==null?void 0:y.call(ie,"down")})}Object.assign(mc[s],{steer:Math.max(-1,Math.min(1,o)),gas:l,brake:c,drift:h,zoom:f})}}const Ar=[{name:"Fastest",ratio:.62,shadow:0,reach:.34,near:60,fur:12},{name:"Low",ratio:.8,shadow:0,reach:.5,near:80,fur:14},{name:"Medium",ratio:1,shadow:1024,reach:.8,near:110,fur:18},{name:"High",ratio:2,shadow:2048,reach:1,near:130,fur:24}];function Q1(i="",t=""){return/Tesla|QtCar/i.test(i)?/AMD|Radeon|ATI/i.test(t)?2:1:/SwiftShader|llvmpipe|Software/i.test(t)?0:/Android|iPhone|iPad|Mobile/i.test(i)||/Intel|Mali|Adreno/i.test(t)?2:3}const Nl=(i,t)=>t>1&&i<3?Math.max(0,i-1):i;class qf{constructor(t,e=40){this.tier=t,this.goal=e,this.skip=1,this.before=0,this.done=!1}feed(t){return this.done||this.skip-- >0?null:this.before&&t<this.before*1.08?(this.done=!0,++this.tier):t>=this.goal||this.tier===0?(this.before=0,null):(this.before=t,this.skip=1,--this.tier)}}let Jt,$i,Ma,bi,xi,gc=localStorage.getItem("bk-mute")==="1",ya="day",ba;const Ri=()=>gc;function $a(i){gc=i,localStorage.setItem("bk-mute",i?"1":"0"),$i&&$i.gain.setTargetAtTime(i?0:.8,Jt.currentTime,.05)}function $f(i){Jt&&(i?Jt.suspend():Jt.resume())}function vr(){if(Jt){Jt.resume();return}const i=window.AudioContext||window.webkitAudioContext;if(!i)return;Jt=new i,$i=Jt.createGain(),$i.gain.value=gc?0:.8;const t=Jt.createDynamicsCompressor();$i.connect(t).connect(Jt.destination),Ma=Jt.createGain(),Ma.gain.value=.5,Ma.connect($i),bi=Jt.createGain(),bi.gain.value=.7,bi.connect($i),ba=Jt.createBuffer(1,Jt.sampleRate,Jt.sampleRate);const e=ba.getChannelData(0);for(let f=0;f<e.length;f++)e[f]=Math.random()*2-1;const n=Jt.createBiquadFilter();n.type="lowpass",n.frequency.value=500;const s=Jt.createGain();s.gain.value=0,n.connect(s).connect(bi);const r=Jt.createOscillator(),a=Jt.createOscillator();r.type="sawtooth",a.type="square";const o=Jt.createGain();o.gain.value=.5,r.connect(n),a.connect(o).connect(n),r.start(),a.start();const l=Jt.createBufferSource();l.buffer=ba,l.loop=!0;const c=Jt.createBiquadFilter();c.type="bandpass",c.frequency.value=1500,c.Q.value=1.4;const h=Jt.createGain();h.gain.value=0,l.connect(c).connect(h).connect(bi),l.start(),xi={a:r,b:a,f:n,g:s,ng:h,nf:c},Zf()}function Yf(i,t,e,n,s){if(!xi)return;const r=Jt.currentTime,a=Math.abs(i),o=46+a*3.1+a%11*3.2;xi.a.frequency.setTargetAtTime(o,r,.05),xi.b.frequency.setTargetAtTime(o*.5,r,.05),xi.f.frequency.setTargetAtTime(260+a*24+t*340,r,.08),xi.g.gain.setTargetAtTime(n?.085+t*.05:0,r,.08),xi.nf.frequency.setTargetAtTime(e?1900:420,r,.05),xi.ng.gain.setTargetAtTime(n?e?.16:s?Math.min(.2,a*.009):Math.min(.05,a*.0012):0,r,.06)}function be(i,t,e,n="sine",s=.3,r=0,a=bi){if(!Jt)return;const o=Jt.currentTime+r,l=Jt.createOscillator(),c=Jt.createGain();l.type=n,l.frequency.setValueAtTime(i,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+e),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(s,o+.008),c.gain.exponentialRampToValueAtTime(.001,o+e),l.connect(c).connect(a),l.start(o),l.stop(o+e+.02)}function Sa(i,t,e,n=0,s="bandpass",r=bi,a){if(!Jt)return;const o=Jt.currentTime+n,l=Jt.createBufferSource(),c=Jt.createBiquadFilter(),h=Jt.createGain();l.buffer=ba,c.type=s,c.frequency.value=t,h.gain.setValueAtTime(e,o),h.gain.exponentialRampToValueAtTime(.001,o+i),l.connect(c).connect(h).connect(r),l.start(o,Math.random()*.5),l.stop(o+i+.02)}function Kf(i=!1,t=1){if(Jt)for(let e=0;e<(i?3:2);e++){const n=Jt.currentTime+e*.17,s=Jt.createOscillator(),r=Jt.createGain(),a=t*(i?.72:1)*(1-e*.06);s.type="sawtooth",s.frequency.setValueAtTime(330*a,n),s.frequency.exponentialRampToValueAtTime(760*a,n+.035),s.frequency.exponentialRampToValueAtTime(250*a,n+.13),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(i?.75:.5,n+.012),r.gain.exponentialRampToValueAtTime(.001,n+.15);for(const[o,l]of[[950*a,4],[1900*a,6]]){const c=Jt.createBiquadFilter();c.type="bandpass",c.frequency.value=o,c.Q.value=l,s.connect(c).connect(r)}r.connect(bi),s.start(n),s.stop(n+.17),Sa(.07,1300,.22,e*.17)}}function Mr(i,t=!1){if(i==="tiger"){for(let e=0;e<9;e++)be(74,52,.06,"sawtooth",.16,e*.055);return be(620,900,.16,"triangle",.16,.5),be(900,480,.28,"triangle",.16,.64)}if(i==="lola")return[0,4,7,11,12,16].forEach((e,n)=>be(523*2**(e/12),525*2**(e/12),.16,"square",.1,n*.08));if(i==="indigo"){for(const e of[523,1370,2210,3170])be(e,e*.985,.7,"triangle",.13);return be(784,780,.4,"triangle",.12,.2)}if(i==="dan")return be(430,470,.42,"triangle",.32),be(500,1120,.34,"triangle",.34,.44);if(i==="asa"){for(let e=0;e<12;e++)be(2350+e%2*260,2350+e%2*260,.04,"square",.07,e*.032+(e>3?.1:0));return}Kf(t)}const ae={treat:i=>be(660*2**(i%8/12*2),990*2**(i%8/12*2),.11,"triangle",.22),gold:()=>[0,4,7,12,16].forEach((i,t)=>be(523*2**(i/12),523*2**(i/12),.3,"triangle",.22,t*.07)),item:()=>[0,7,12].forEach((i,t)=>be(440*2**(i/12),440*2**(i/12),.16,"square",.09,t*.06)),bump:i=>{be(150,50,.18,"sine",.55*i+.1),Sa(.14,700,.4*i)},hop:()=>be(240,420,.1,"sine",.16),charge:()=>be(880,1320,.12,"triangle",.16),turbo:()=>{Sa(.6,1100,.4),be(200,900,.4,"sawtooth",.1)},land:()=>{be(110,45,.2,"sine",.5),Sa(.12,500,.25)},count:i=>be(i?880:440,i?880:440,i?.55:.2,"square",.16),honk:()=>{be(392,392,.22,"square",.08),be(494,494,.22,"square",.08)},boop:()=>{be(900,1700,.1,"sine",.25),be(1500,900,.12,"sine",.2,.09)},spin:()=>be(900,160,.6,"triangle",.22),ui:()=>be(620,740,.06,"triangle",.12),bad:()=>be(260,120,.4,"square",.12),win:()=>[0,4,7,12,7,12,16,19].forEach((i,t)=>be(392*2**(i/12),392*2**(i/12),.32,"triangle",.25,t*.11))},t_={day:["zoomies",132],sunset:["golden-hour",112],xmas:["cornish-christmas",150]},Ys={};let en=null,Da=1;async function Zf(){if(!Jt||(en==null?void 0:en.id)===ya)return;const i=ya,[t,e]=t_[i];try{Ys[i]||(Ys[i]=fetch(`/bean-kart/audio/${t}.mp3`).then(o=>{if(!o.ok)throw new Error(`${t}: ${o.status}`);return o.arrayBuffer()}).then(o=>new Promise((l,c)=>Jt.decodeAudioData(o,l,c))));const n=await Ys[i];if(ya!==i||(en==null?void 0:en.id)===i)return;const s=Jt.currentTime;en&&(en.g.gain.setTargetAtTime(0,s,.25),en.s.stop(s+1.5));const r=Jt.createBufferSource(),a=Jt.createGain();r.buffer=n,r.loop=!0,r.loopStart=.5,r.loopEnd=.5+7680/e,r.playbackRate.value=Da,a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(1,s+.15),r.connect(a).connect(Ma),r.start(s,.5),en={id:i,s:r,g:a}}catch(n){delete Ys[i],console.warn("Music did not load",n)}}function Jf(i){ya=i,Zf()}function xc(i){Da=i?1.07:1,en&&en.s.playbackRate.setTargetAtTime(Da,Jt.currentTime,.2)}const e_=()=>en&&{id:en.id,rate:Da,length:en.s.buffer.duration,ctx:Jt.state},n_=Object.freeze(Object.defineProperty({__proto__:null,bark:Kf,engine:Yf,hurry:xc,isMuted:Ri,play:ae,setMuted:$a,setTheme:Jf,shout:Mr,songState:e_,start:vr,suspend:$f},Symbol.toStringTag,{value:"Module"}));let _e=null;const Xt=i=>(_e==null?void 0:_e.el[i])||document.getElementById(i),Jh="/bean-kart/",oi=(i,t,e)=>Math.max(t,Math.min(e,i)),gn=(i,t,e)=>i+(t-i)*e,Us=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i},Fl=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`,de={get(i,t){try{return JSON.parse(localStorage.getItem("bk-"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("bk-"+i,JSON.stringify(t))}catch{}}},_c=(()=>{var i;try{const t=document.createElement("canvas").getContext("webgl"),e=t.getExtension("WEBGL_debug_renderer_info"),n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER));return(i=t.getExtension("WEBGL_lose_context"))==null||i.loseContext(),n}catch{return""}})(),Ua=Q1(navigator.userAgent,_c);let kn=de.get("gfx","auto"),dn=Ar[Ua],yr=null;const Rr=i=>kn==="auto"?de.get("tier"+i,Nl(Ua,i)):kn,Tn=new d1({canvas:Xt("c"),antialias:Rr(1)>1,powerPreference:"high-performance"});Tn.toneMapping=ef;Tn.shadowMap.enabled=!0;Tn.shadowMap.type=tf;Tn.setScissorTest(!0);let zl=1;const we=new Dd;we.fog=new ic(16777215,200,1500);const Ea=new Tp(16777215,8947814,1),Je=new Cp(16777215,3);Je.castShadow=!0;Je.shadow.mapSize.set(2048,2048);Object.assign(Je.shadow.camera,{left:-75,right:75,top:75,bottom:-75,near:10,far:420});Je.shadow.bias=-6e-4;Je.shadow.normalBias=.06;we.add(Ea,Je,Je.target);const Ol=C1(we);function jf(){const i=innerWidth,t=innerHeight,e=i>=t;zl=Math.min(devicePixelRatio||1,dn.ratio),Tn.setPixelRatio(zl),Tn.setSize(i,t,!1),Ht.forEach((n,s)=>{const r=n.view=Ht.length<2?{x:0,y:0,w:i,h:t}:e?{x:s*i/2,y:0,w:i/2,h:t}:{x:0,y:s*t/2,w:i,h:t/2};n.cam.aspect=r.w/r.h,n.cam.updateProjectionMatrix(),Object.assign(n.el.root.style,{left:r.x+"px",top:r.y+"px",width:r.w+"px",height:r.h+"px"}),n.el.root.style.setProperty("--u",oi(Math.min(r.w/560,r.h/660),.6,1.4).toFixed(3))}),document.body.classList.toggle("duo",Ht.length>1),document.body.classList.toggle("stacked",Ht.length>1&&!e),document.body.classList.toggle("roomy",Ht.length>1||Math.min(i,t)>=700)}function Ya(i){var t;dn=Ar[i],Je.castShadow=dn.shadow>0,dn.shadow&&Je.shadow.mapSize.x!==dn.shadow&&(Je.shadow.mapSize.set(dn.shadow,dn.shadow),(t=Je.shadow.map)==null||t.dispose(),Je.shadow.map=null),Qf(),jf()}function Qf(){const i=Wa[Ns];we.fog.near=i.near*dn.reach,we.fog.far=i.far*dn.reach}let vi,O,Tt,ye,sr,As,Bl,Na,Es=[],Ht=[],Rt,pn,kl,Xn,rr,tu,Ns=de.get("theme","day"),It=null,Wn=!1,is=!0,Ee=0;const br=[-311,-90,2.726],ar={},No={},wn={bean:{icon:"🐶",act:"BARK",cheer:"GOOD DOG!",best:"Best dog in Grass Valley!",still:"Still a very good dog.",text:"Fluffy, fearless and full of zoomies."},lola:{icon:"💖",act:"SING",cheer:"ICONIC!",best:"Number one hit!",still:"Still the best dressed.",text:"Pink electric ride, squishies on the back and K-pop turned all the way up."},asa:{icon:"⚽",act:"WHISTLE",cheer:"GOAAAL!",best:"High score!",still:"Rematch! Rematch!",text:"Soccer, basketball, video games: this buggy has all three."},indigo:{icon:"🌺",act:"CLANG",cheer:"DELICIOUS!",best:"100% correct!",still:"Solid working. Needs more salt.",text:"Dinner is in the back of the green pickup, and she has done the maths."},dan:{icon:"🦘",act:"COO-EE",cheer:"TOO EASY!",best:"Bonza! Fair dinkum winner!",still:"No worries, mate.",text:"Tall Aussie, stainless-steel truck, surfboard just in case."},tiger:{icon:"🐯",act:"PURR",cheer:"PURRFECT!",best:"The cat’s whiskers!",still:"Tiger meant to do that.",text:"Rides a light cycle. Will drool on you. Snuggles available."}},Pe=[de.get("who1","bean"),de.get("who2","tiger")].map((i,t)=>wn[i]?i:["bean","tiger"][t]);Pe[0]===Pe[1]&&(Pe[1]=Pe[0]==="tiger"?"bean":"tiger");const i_=["speedlines","hud","touch","place","lap","timer","street","map","mph","meter","item","goal","big","toast","wrong","act"];class or{constructor(t,e){this.i=t,this.r={},this.S={bark:0,barkCd:0,shake:0,camA:0,camY:0,camD:6,toastT:0},this.kart=new z1(Rt),this.input=mc[t],this.cam=new Sn(62,1,.5,4200),this.setChar(e),this.trail=new H1(we),this.skids=new G1(we),this.shield=new oe(new ke(1.75,24,16),new je({color:16767051,transparent:!0,opacity:.2,depthWrite:!1})),we.add(this.shield);const n=Xt("viewT").content.firstElementChild.cloneNode(!0);Xt("views").append(n),this.el={root:n};for(const s of i_)this.el[s]=n.querySelector("."+s);J1(n,t)}setChar(t){var e;this.id!==t&&(this.m&&(this.m.root.visible=!1,(e=this.m.ribbon)==null||e.update(0,0,0,!1)),this.id=t,this.name=ai[t].name,this.S.face=null,this.m=No[t]||(No[t]=_i(t,!0,Ar[Rr(1)].fur)),this.m.root.parent||we.add(this.m.root),this.m.root.visible=!0,_e===this&&Ue(this))}get x(){return this.kart.x}get y(){return this.kart.y}get z(){return this.kart.z}}function Ue(i){_e=i,vi=i.m,O=i.kart,Tt=i.S,ye=i.cam,sr=i.trail,As=i.skids,Bl=i.shield,Na=i.input}function Ge(i){for(const t of Ht)Ue(t),i(t);Ue(Ht[0])}function vc(i){i>1&&!Es[1]&&Es.push(new or(1,Pe[1])),Ht=Es.slice(0,i),Es.forEach((e,n)=>{e.el.root.hidden=n>=i,e.m.root.visible=n<i,e.shield.visible=!1,e.trail.hide(),e.kart.help=1,e.r={}}),Ue(Ht[0]),K1(i>1);const t=Rr(i);yr=kn==="auto"?new qf(t):null,Aa=Qs=0,Ya(t)}const Mc=i=>Ht.forEach(t=>{t.el.touch.hidden=!i}),s_=()=>Y1()||Ht.length>1&&navigator.maxTouchPoints>0,wa=()=>It.done??It.over,nn=new ve;we.add(nn);function Hl(i){Ns=i,de.set("theme",i);const t=Wa[i],e=Ol.u;e.top.value.set(t.top),e.mid.value.set(t.mid),e.low.value.set(t.low),e.sunC.value.set(t.sun),e.sun.value.set(...t.dir).normalize(),e.stars.value=t.snow,Je.color.set(t.sun),Je.intensity=t.sunI,Ea.color.set(t.hemi),Ea.groundColor.set(t.ground),Ea.intensity=t.hemiI,we.fog.color.set(t.fog),Qf(),Tn.toneMappingExposure=t.exp,Ii.snow.value=t.snow,pn.facadeMats.forEach(n=>{n.emissiveIntensity=t.win}),pn.paneMat.emissiveIntensity=t.win>.5?.85:0,pn.lampGlow.color.set(t.win>.5?16768922:16051936),pn.setBulbs(!!t.snow),pn.xmasTree.visible=!!t.snow,pn.xmasTree.userData.off=!t.snow,rr.o.visible=!!t.snow,Jf(i)}async function r_(){let i=0;const t=o=>{Xt("loadText").textContent=o+"…",i++,Xt("bar").firstElementChild.style.width=Math.min(100,i*13)+"%"};t("Fetching the map of Grass Valley");const e=async(o,l)=>{const c=await fetch(Jh+"data/"+o);if(!c.ok)throw new Error(`${o}: ${c.status}`);return c[l]()},[n,s,r,a]=await Promise.all([e("town.json","json"),e("height.bin","arrayBuffer"),e("far.bin","arrayBuffer"),e("trees.bin","arrayBuffer")]);Rt=new m1(n,new Int16Array(s),new Uint16Array(a)),pn=await T1(we,Rt,Jh+"data/ground.jpg",new Int16Array(r),t),t("Polishing the Del Oro"),await new Promise(o=>setTimeout(o)),kl=P1(Rt,pn,we),pn.cull(kl.group),t("Fluffing the dog"),await new Promise(o=>setTimeout(o)),Gf(Rr(1)<3),Xn=new k1(we),rr=new V1(we),Es.push(new or(0,Pe[0])),vc(1),tu=a_(),Rt.ramps=[],Hl(Wa[Ns]?Ns:"day"),addEventListener("resize",jf),Z1({bark:x_,reset:Ec,pause:()=>{It&&!wa()&&(Wn?su():Fo())},mute:()=>$a(!Ri()),nav:o_,touch:()=>{It&&!is&&Mc(!0)}}),Xt("btnPause").onclick=Fo,document.addEventListener("visibilitychange",()=>{document.hidden&&!window.__bk&&It&&!Wn&&!wa()&&Fo(),$f(document.hidden)}),addEventListener("pointerdown",()=>vr(),{once:!0}),addEventListener("keydown",()=>vr(),{once:!0}),Zn(),Tn.compile(we,ye),Sr=performance.now(),requestAnimationFrame(pu),Xt("load").classList.add("done"),setTimeout(()=>Xt("load").remove(),600),new URLSearchParams(location.search).has("debug")&&(window.__bk={town:Rt,scene:we,renderer:Tn,who:Pe,snd:n_,begin:Ir,setTheme:Hl,setTier:Ya,LANDMARKS:En,inputs:mc,GPU:_c,get players(){return Ht},get kart(){return O},get S(){return Tt},get cam(){return ye},get mode(){return It},get tuner(){return yr},get tier(){return Ar.indexOf(dn)},tick:(o,...l)=>{for(let c=0;c<o;c++)Wl(1/60,l)},frame:()=>Xl(1/60),hold:o=>{Wn=o,Ge(()=>{Tt.snap=!0}),Xl(1/60),ql=1,du(1)},auto:(o,l=[1,1])=>{for(let h=0;h<o*60&&!wa();h++){const f=[];Ge(u=>{const d=It.mapPath(),g=It.rivals?It.idx:It.ri;let v=0,m=1,p=0;if(d){const y=g+2+Math.floor(Math.abs(O.speed)/9),b=d[It.rivals?y%d.length:Math.min(d.length-1,y)],M=Us(Math.atan2(b.x-O.x,b.z-O.z)-O.a);v=M*2.4;const L=(Math.abs(M)>.5?12:Math.abs(M)>.22?20:34)*l[u.i];m=O.speed<L?1:0,p=O.speed>L+4?1:0}f.push({steer:oi(v,-1,1),gas:m,brake:p,drift:!1,zoom:!1})}),Wl(1/60,f)}const c=[];return Ge(h=>c.push({x:O.x,z:O.z,v:O.speed,prog:It.prog,lap:It.lap,place:It.place,time:It.time,over:It.over,item:It.item,help:O.help})),c}})}function a_(){return hi(Rt.w/2,Rt.h/2,i=>{i.fillStyle="#6f8f54",i.fillRect(0,0,9999,9999),i.setTransform(.5,0,0,.5,-Rt.x0/2,-Rt.z0/2),i.lineCap=i.lineJoin="round",i.strokeStyle="#4c94a8",i.lineWidth=6;for(const t of Rt.creeks)i.beginPath(),t.p.forEach(e=>i.lineTo(...e)),i.stroke();i.fillStyle="#4c94a8";for(const t of Rt.ponds)i.beginPath(),t.p.forEach(e=>i.lineTo(...e)),i.fill();i.fillStyle="#c9b48e";for(const t of Rt.buildings)i.fillStyle=t.lm?"#b5563f":"#cbb995",i.beginPath(),t.p.forEach(e=>i.lineTo(...e)),i.fill();for(const t of[...Rt.ways].sort((e,n)=>e.w-n.w))i.strokeStyle=t.c==="motorway"?"#f3b23c":t.c==="service"?"#ddd6c4":"#fffaf0",i.lineWidth=t.w,i.beginPath(),t.n.forEach(e=>i.lineTo(...Rt.nodes[e])),i.stroke()})}function ss(i,{dim:t=!0,back:e=null}={}){const n=Xt("menu");n.innerHTML=i,n.className="on"+(t?" dim":""),is=!0,n.scrollTop=0,Mc(!1);for(const s of n.querySelectorAll("button"))s.addEventListener("click",()=>ae.ui());return yc(n.querySelector(".sel")||n.querySelector("button"),!0),n}function eu(){Xt("menu").className="",Xt("menu").innerHTML="",is=!1,Mc(s_())}function yc(i,t){document.querySelectorAll("#menu .focus").forEach(e=>e.classList.remove("focus")),i&&(i.focus({preventScroll:t}),t||i.classList.add("focus"))}function o_(i){if(!is)return!1;const t=[...Xt("menu").querySelectorAll("button")],e=t.includes(document.activeElement)?document.activeElement:t[0];if(!e)return!0;if(i==="ok")return e.click(),!0;const n=e.getBoundingClientRect(),s=n.left+n.width/2,r=n.top+n.height/2;let a=null,o=1e9;for(const l of t){if(l===e)continue;const c=l.getBoundingClientRect(),h=c.left+c.width/2-s,f=c.top+c.height/2-r,[u,d]=i==="left"?[-h,f]:i==="right"?[h,f]:i==="up"?[-f,h]:[f,h];if(u<8)continue;const g=u+Math.abs(d)*2.2;g<o&&(o=g,a=l)}return yc(a||e),!0}const Gl={race:{icon:"🏁",name:"Grand Prix",text:"Race the whole gang on five real street courses."},duo:{icon:"👯",name:"2 Players",text:"Race a friend on a split screen. One half of the touchscreen each."},pasty:{icon:"🥟",name:"Pasty Express",text:"Deliver hot Cornish pasties across town before the clock runs out."},sniff:{icon:"🐾",name:"Sniff Around",text:"Explore freely. Find 18 landmarks, 50 golden bones and a lot of squirrels."}},Vl={pup:["Puppy",.84],good:["Good Dog",.95],wild:["Zoomies!",1.05]},He={mode:"race",course:de.get("start","high"),diff:de.get("diff","good")},l_=()=>`${ai[Pe[0]].name} drives on the left, ${ai[Pe[1]].name} on the right. Everyone goes by themselves: slide the paddle to steer, and use the buttons for tricks.`;let bc=!1;const Sc=()=>`✨ Graphics: ${kn==="auto"?"Auto":Ar[kn].name}`;function nu(i){const t=["auto",3,2,1,0];kn=t[(t.indexOf(kn)+1)%t.length],de.set("gfx",kn),kn==="auto"&&(de.set("tier1",Nl(Ua,1)),de.set("tier2",Nl(Ua,2))),i.currentTarget.textContent=Sc();const e=Rr(Ht.length);yr=kn==="auto"?new qf(e):null,Ya(e)}function Zn(){au(),bc=!1,Ht[0].setChar(Pe[0]);const i=de.get("stamps",[]).length,t=ss(`<div class="logo"><span>BEAN</span><span>KART</span></div><p class="sub">One very fluffy dog, his family, and one real town: Grass Valley, California.</p><div class="gap"></div>
    <div class="row">${Object.entries(Gl).map(([n,s])=>`<button class="pick" data-m="${n}"><em>${s.icon}</em><b>${s.name}</b><small>${s.text}</small></button>`).join("")}</div>
    <div class="row"><button class="go alt" data-p>📖 Passport ${i}/${En.length}</button><button class="go alt" data-mute>${Ri()?"🔇 Sound off":"🔊 Sound on"}</button><button class="go alt" data-gfx>${Sc()}</button>${document.fullscreenEnabled?'<button class="go alt" data-full>⛶ Full screen</button>':""}<button class="go alt" data-home>🐴 Arcade</button></div>
    <p class="keys"><kbd>↑↓←→</kbd> / <kbd>WASD</kbd> drive · <kbd>Space</kbd> drift · <kbd>Shift</kbd> zoomies · <kbd>B</kbd> bark / use item · <kbd>R</kbd> reset · <kbd>P</kbd> pause</p>
    <p class="credit">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> · Elevation: Mapzen/AWS Terrain Tiles, USGS 3DEP</p>`,{dim:!1});t.classList.add("title"),t.querySelector("[data-gfx]").onclick=nu;const e=t.querySelector("[data-full]");e&&(e.onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}),t.querySelectorAll("[data-m]").forEach(n=>{n.onclick=()=>{He.mode=n.dataset.m,Fa(0)}}),t.querySelector("[data-p]").onclick=c_,t.querySelector("[data-home]").onclick=()=>{location.href="/arcade/"},t.querySelector("[data-mute]").onclick=n=>{$a(!Ri()),n.currentTarget.textContent=Ri()?"🔇 Sound off":"🔊 Sound on"}}function Fa(i){const t=He.mode==="duo",e=Object.keys(wn).filter(s=>!i||s!==Pe[0]);e.includes(Pe[i])||(Pe[i]=e.find(s=>s==="tiger")||e[0]),Ht[0].setChar(Pe[i]),bc=!0;const n=ss(`<h1>${t?`Player ${i+1}: `:""}Pick your driver</h1><div class="gap"></div><p class="sub" data-text>${wn[Pe[i]].text}</p>
    <div class="row cast">${e.map(s=>`<button class="pick who ${s===Pe[i]?"sel":""}" data-w="${s}"><em>${wn[s].icon}</em><b>${ai[s].name}</b></button>`).join("")}</div>
    <div class="row"><button class="go alt" data-b>← Back</button><button class="go" data-go>Next</button></div>`,{dim:!1,back:Zn});n.classList.add("title"),n.querySelectorAll("[data-w]").forEach(s=>{s.onclick=()=>{Pe[i]=s.dataset.w,de.set("who"+(i+1),Pe[i]),Ht[0].setChar(Pe[i]),n.querySelectorAll("[data-w]").forEach(r=>r.classList.toggle("sel",r===s)),n.querySelector("[data-text]").textContent=wn[Pe[i]].text,vr(),Mr(Pe[i]),Tt.bark=1}}),n.querySelector("[data-b]").onclick=()=>i?Fa(0):Zn(),n.querySelector("[data-go]").onclick=()=>t&&!i?Fa(1):iu()}function iu(){Ht[0].setChar(Pe[0]);const i=He.mode==="duo",t=He.mode==="race"||i,e=de.get("best",{}),n=ss(`<h1>${Gl[He.mode].icon} ${Gl[He.mode].name}</h1>
    ${i?`<p class="sub">${l_()}</p>`:""}${t?`<div class="row">${Wf.map(r=>`<button class="pick ${r.id===He.course?"sel":""}" data-c="${r.id}"><em>${r.icon}</em><b>${r.name}</b><small>${r.blurb}<br>${r.laps>1?r.laps+" laps":"1 big lap"}${!i&&e[r.id]?` · Best ${Fl(e[r.id])}`:""}</small></button>`).join("")}</div><div class="row">${Object.entries(Vl).map(([r,a])=>`<button class="chip ${r===He.diff?"sel":""}" data-d="${r}">${a[0]}</button>`).join("")}</div>`:`<p class="sub">${He.mode==="pasty"?`Follow the paw prints to each customer. Every delivery buys more time. Best: $${de.get("pasty",0)}`:"No clock, no rivals. Bark at squirrels, hit the ramps and fill your passport."}</p>`}
    <div class="row">${Object.entries(Wa).map(([r,a])=>`<button class="chip ${r===Ns?"sel":""}" data-t="${r}">${a.icon} ${a.name}</button>`).join("")}</div>
    <div class="row"><button class="go alt" data-b>← Back</button><button class="go" data-go>GO!</button></div>`,{back:Zn}),s=(r,a)=>{n.querySelectorAll(r).forEach(o=>o.classList.toggle("sel",o===a))};n.querySelectorAll("[data-c]").forEach(r=>{r.onclick=()=>{He.course=r.dataset.c,de.set("start",He.course),s("[data-c]",r)}}),n.querySelectorAll("[data-d]").forEach(r=>{r.onclick=()=>{He.diff=r.dataset.d,de.set("diff",He.diff),s("[data-d]",r)}}),n.querySelectorAll("[data-t]").forEach(r=>{r.onclick=()=>{Hl(r.dataset.t),s("[data-t]",r)}}),n.querySelector("[data-b]").onclick=()=>Fa(i?1:0),n.querySelector("[data-go]").onclick=()=>Ir(He.mode),yc(n.querySelector("[data-go]"),!0)}function c_(){const i=de.get("stamps",[]),t=ss(`<h1>📖 Grass Valley Passport</h1><p class="sub">${i.length} of ${En.length} landmarks · ${de.get("bones",[]).length} of 50 golden bones · ${de.get("boops",0)} squirrels booped</p><div class="stamps">${En.map(e=>`<div class="stamp ${i.includes(e.id)?"":"no"}"><em>${i.includes(e.id)?e.icon:"❔"}</em>${e.name}</div>`).join("")}</div><button class="go" data-b>Back</button>`,{back:Zn});t.querySelector("[data-b]").onclick=Zn}function Fo(){if(!It||is)return;Wn=!0;const i=ss(`<h1>Paws.</h1><div class="row"><button class="go" data-r>Resume</button><button class="go alt" data-s>Restart</button><button class="go alt" data-gfx>${Sc()}</button><button class="go alt" data-m>${Ri()?"🔇 Sound off":"🔊 Sound on"}</button><button class="go alt" data-q>Quit</button></div><p class="keys"><kbd>Space</kbd> drift · <kbd>Shift</kbd> zoomies · <kbd>B</kbd> bark / use item · <kbd>R</kbd> back to the road<br>Gamepad: <kbd>A</kbd>/<kbd>RT</kbd> go · <kbd>B</kbd>/<kbd>LT</kbd> brake · <kbd>RB</kbd> drift · <kbd>X</kbd> zoomies · <kbd>Y</kbd> bark</p>`);i.querySelector("[data-gfx]").onclick=nu,i.querySelector("[data-r]").onclick=su,i.querySelector("[data-s]").onclick=()=>Ir(He.mode),i.querySelector("[data-q]").onclick=Zn,i.querySelector("[data-m]").onclick=t=>{$a(!Ri()),t.currentTarget.textContent=Ri()?"🔇 Sound off":"🔊 Sound on"}}function su(){Wn=!1,eu(),Sr=performance.now()}let za=0;const ci=(i,t)=>{const e=Xt(i);e.textContent!==t&&(e.textContent=t)};function qe(i,t=2){Xt("toast").textContent=i,Xt("toast").classList.add("on"),Tt.toastT=t}function Zi(i){const t=Xt("big");t.textContent=i,t.classList.remove("bang"),t.offsetWidth,t.classList.add("bang")}function ru(i){Xt("card").hidden=!1,Xt("card").innerHTML=`<em>${i.icon}</em><div><h3>${i.name}</h3><p>${i.fact}</p><q>${i.bean}</q></div>`,Xt("card").style.animation="none",Xt("card").offsetWidth,Xt("card").style.animation="",za=9}function au(){It=null,xc(!1),Wn=!1,nn.clear(),Object.values(ar).forEach(i=>{var t;i.root.visible=!1,(t=i.ribbon)==null||t.update(0,0,0,!1)}),Rt.ramps=[],Xt("tr").hidden=!0,Xt("card").hidden=!0,vc(1),Es.forEach(i=>{i.el.hud.hidden=!0}),Cr.length=0,Pr.length=0,O.reset(...br),O.meter=50,Tt.t0=Ee}const Cr=[],Pr=[],ou={ball:"🎾",mud:"💩",steak:"🥩",howl:"📣"};class Ln{constructor(t){this.id=t,this.time=0,this.treats=[],this.boxes=[],this.pads=[],this.muds=[],this.balls=[],this.combo=0,this.item=null,this.go=!0}straights(t,e=9){const n=[];for(let s=6;s<t.length-6;s+=3){const r=t[s-4],a=t[s],o=t[(s+e)%t.length],l=Math.atan2(a.x-r.x,a.z-r.z),c=Math.atan2(o.x-a.x,o.z-a.z);Math.abs(Us(c-l))<.09&&n.push(s)}return n}addTreats(t){const e=qa(!1,.5,7),n=e.children[0];this.tm=new Ji(n.geometry,n.material,t.length),this.tm.frustumCulled=!1,nn.add(this.tm),this.treats=t.map(s=>({...s,t:0}))}addRamp(t,e,n,s=4,r=7,a=1.9){const o=Rt.surface(t,e).h-.1,l={x:t,z:e,a:n,w:s,len:r,h:a,y:o};Rt.ramps.push(l);const c=new Ae,h=s/2,f=[[-h,0,0],[h,0,0],[h,a,r],[-h,a,r],[-h,-1,r],[h,-1,r],[-h,-1,0],[h,-1,0]],u=[[0,2,1],[0,3,2],[3,4,5],[3,5,2],[0,6,4],[0,4,3],[1,5,7],[1,2,5]];c.setAttribute("position",new ce(u.flat().flatMap(g=>f[g]),3)),c.setAttribute("uv",new ce(u.flat().flatMap(g=>[f[g][0]/s+.5,f[g][2]/r]),2)),c.computeVertexNormals();const d=new oe(c,Ln.rampMat||(Ln.rampMat=new mn({side:Ze,map:Pi(hi(128,256,g=>{g.fillStyle="#d99a4e",g.fillRect(0,0,128,256),g.fillStyle="rgba(0,0,0,.18)";for(let v=0;v<256;v+=22)g.fillRect(0,v,128,3);g.fillStyle="#ff5fa2";for(const v of[20,100,180])g.beginPath(),g.moveTo(64,v),g.lineTo(112,v+46),g.lineTo(112,v+70),g.lineTo(64,v+26),g.lineTo(16,v+70),g.lineTo(16,v+46),g.fill()}),!1)})));return d.position.set(t,o,e),d.rotation.y=n,d.castShadow=d.receiveShadow=!0,nn.add(d),l}addPad(t,e,n){const s=Rt.surface(t,e).h,r=new oe(new $n(3.4,5).rotateX(-Math.PI/2),Ln.padMat||(Ln.padMat=new je({transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-6,map:Pi(hi(128,192,l=>{l.fillStyle="#ff2f86",l.fillRect(0,0,128,192),l.fillStyle="#ffe14d";for(const c of[10,70,130])l.beginPath(),l.moveTo(14,c),l.lineTo(64,c+32),l.lineTo(114,c),l.lineTo(114,c+20),l.lineTo(64,c+54),l.lineTo(14,c+20),l.fill()}),!0)}))),a=Rt.surface(t+Math.sin(n)*2,e+Math.cos(n)*2).h,o=Rt.surface(t-Math.sin(n)*2,e-Math.cos(n)*2).h;r.position.set(t,s+.1,e),r.rotation.set(-Math.atan2(a-o,4),n,0,"YXZ"),nn.add(r),this.pads.push({x:t,z:e,y:s,t:0})}common(t){const e=new Fe;if(this.tm){let n=0;const s=Math.min(420,we.fog.far);this.treats.forEach((r,a)=>{if(r.t>0&&(r.t-=t),!(r.t>0||!Ht.some(o=>Math.abs(r.x-o.x)+Math.abs(r.z-o.z)<s))){{const o=Ht.find(l=>Math.hypot(r.x-l.x,r.z-l.z)<1.9&&Math.abs(r.y-l.y)<2.2);o&&(Ue(o),r.t=12,this.combo++,this.comboT=1.6,O.meter=Math.min(100,O.meter+5),ae.treat(this.combo),wi(r.x,r.y+.8,r.z,6))}e.position.set(r.x,r.y+.75+Math.sin(Ee*3+a)*.1,r.z),e.rotation.set(.35,Ee*2.4+a*.3,.5),e.updateMatrix(),this.tm.setMatrixAt(n++,e.matrix)}}),this.tm.count=n,this.tm.instanceMatrix.needsUpdate=!0}Ge(n=>{if((this.comboT=(this.comboT||0)-t)<0&&(this.combo=0),Tt.padT=(Tt.padT||0)-t,Tt.padT<=0)for(const s of this.pads)Math.hypot(s.x-O.x,s.z-O.z)<2.6&&Math.abs(s.y-O.y)<1.5&&(Tt.padT=1,O.boost=Math.max(O.boost,1.3),ae.turbo(),Tt.shake=.25)}),Ln.padMat&&(Ln.padMat.map.offset.y=Ee*1.6%1)}}class si extends Ln{constructor(t){super("race"),this.c=Wf.find(p=>p.id===t);let e=Rt.loop(this.c.pts);const n=e.length;let s=0,r=1e9;for(let p=-14;p<40;p++){let y=0;for(let b=-9;b<6;b++){const M=I=>e[((p+b+I)%n+n)%n],L=Math.atan2(M(1).x-M(0).x,M(1).z-M(0).z),U=Math.atan2(M(2).x-M(1).x,M(2).z-M(1).z);y+=Math.abs(Us(U-L))}y<r&&(r=y,s=(p+n)%n)}if(this.c.start){const p=e.map(y=>Math.hypot(y.x-this.c.start[0],y.z-this.c.start[1]));s=p.indexOf(Math.min(...p))}e=[...e.slice(s),...e.slice(0,s)],this.P=e,this.n=n,this.V=O1(e);const a=Vl[He.diff][1],o=[[-8.4,1.7],[-6.9,-1.7],[-5.4,1.7],[-3.9,-1.7],[-2.4,1.7]],l=Ht.length>1,c=Object.keys(ai).filter(p=>!Ht.some(y=>y.id===p)).map(p=>[Math.random(),p]).sort((p,y)=>p[0]-y[0]),h=c.slice(0,l?4:5).map(p=>p[1]);l&&o.shift(),this.rivals=h.map((p,y)=>{const b=new B1(Rt,e,this.V,p,o[y][1],a*(ai[p].speed||1)*(1+(y-2)*.008));b.lap=-1,b.s=n+o[y][0],b.step(0,0,!1);const M=b.at(b.s,b.lane);b.a=M.h,b.y=Rt.surface(M.x,M.z,M.y+1.6).h;const L=ar[p]||(ar[p]=_i(p));return L.root.parent||we.add(L.root),L.root.visible=!0,b.m=L,b}),Ge(p=>{const y=this.rivals[0].at(n-10,p.i?1.7:-1.7);O.reset(y.x,y.z,y.h,y.y+1.6),this.idx=n-10,this.lap=-1,this.frac=0,this.lost=0,this.over=!1,this.item=null,this.combo=0,this.time=0,this.place=6,p.prog=this.prog}),this.go=!1,this.count=3.9,this.clock=0;const f=(p,y)=>{const b=this.rivals[0].at(p,y);return{x:b.x,z:b.z,y:Rt.surface(b.x,b.z,b.y+1.6).h,a:b.h}},u=Kn(t.length*77+n),d=[];for(let p=12;p<n-8;p+=21){const y=(u()-.5)*5,b=(u()-.5)*5;for(let M=0;M<5;M++)d.push(f(p+M*1.2,gn(y,b,M/4)))}this.addTreats(d);for(let p=30;p<n-14;p+=Math.max(48,Math.round(n/9)))for(const y of[-2.6,0,2.6]){const b=f(p,y),M=Wi();M.position.set(b.x,b.y+1,b.z),nn.add(M),this.boxes.push({...b,m:M,t:0})}const g=this.straights(e).filter(p=>p>16&&p<n-24);let v=-99,m=0;for(const p of g){if(p-v<34)continue;v=p;const y=f(p,(m%4<2?1:-1)*2);m++%2?this.addPad(y.x,y.z,y.a):Math.abs(e[p].y-e[(p+6)%n].y)<1.6&&this.addRamp(y.x,y.z,y.a,3.6,6,1.5)}this.gate(),this.finish=[]}gate(){const t=this.rivals[0].at(0,0),e=new ve,n=new Yt;for(const a of[-1,1])n.cyl(a*6.6,-1,0,.28,.28,8,"#e23b3b",10),n.ball(a*6.6,7.2,0,.55,"#ffc93c");for(let a=0;a<22;a++)for(let o=0;o<2;o++)n.box(-6.3+a*.6,.01,o*.6-.3,.6,.02,.6,(a+o)%2?"#111":"#fff");e.add(n.mesh(pn.plain,pn.glow));const s=Va("🐾 "+this.c.name.toUpperCase()+" 🐾",13,1.7,{bg:"#e23b3b",fg:"#fff4dc",font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900});s.position.set(0,6,.05);const r=s.clone();r.rotation.y=Math.PI,r.position.z=-.05,e.add(s,r),e.position.set(t.x,Rt.surface(t.x,t.z,t.y+1.6).h,t.z),e.rotation.y=t.h,nn.add(e)}get field(){return[...this.rivals,...Ht.filter(t=>t!==_e)]}get done(){return Ht.every(t=>t.r.over)}get prog(){return this.lap*this.n+this.idx+this.frac}update(t){if(this.go)this.clock+=t;else{const r=Math.ceil(this.count);this.count-=t;const a=Math.ceil(this.count),o=this.count<=0;o?(this.go=!0,ae.count(!0),Mr(Ht[0].id,!0)):a!==r&&a<4&&ae.count(!1),Ge(()=>{o?(Zi("ZOOM!"),Tt.bark=1,Na.gas&&this.rev>.1&&this.rev<1.1&&(O.boost=1,qe("Perfect start!"))):a!==r&&a<4&&Zi(a),this.rev=Na.gas?(this.rev||0)+t:0})}if(this.common(t),Ge(r=>{this.go&&!this.over&&(this.time+=t),this.track(t),r.prog=this.prog}),Ht.length>1){const r=Math.max(...Ht.map(a=>a.prog));Ge(a=>{O.help=1+oi(((r-a.prog)*4-20)/700,0,.14)}),this.nudge(),this.clock>this.deadline&&!this.done&&Ge(()=>{this.over||this.end(!0)})}const e=Ht.filter(r=>!r.r.over),n=e.length?e:Ht,s=n.reduce((r,a)=>r+a.prog,0)/n.length;for(const r of this.rivals){if(r.step(t,s,this.go),r.lap>=this.c.laps&&!r.done&&(r.done=this.clock,this.done||this.finish.push({n:r.m.name,t:r.done,id:r.id})),Ge(()=>{const a=O.x-r.x,o=O.z-r.z,l=Math.hypot(a,o);if(l<2&&Math.abs(O.y-r.y)<1.6){const c=a/(l||1),h=o/(l||1);O.x=r.x+c*2,O.z=r.z+h*2,O.shield>0||O.zooming?r.hit(1)&&(ae.spin(),wi(r.x,r.y+1,r.z,14)):(O.vx+=c*4,O.vz+=h*4,r.want=r.lane-Math.sign(c*Math.cos(r.a)-h*Math.sin(r.a)||1)*2,r.v*=.94,Tt.bumpT>Ee||(ae.bump(.4),Tt.bumpT=Ee+.3))}}),r.item>0&&(r.item-=t)<=0&&this.go){const a=[...n].sort((l,c)=>Math.abs(l.prog-r.prog)-Math.abs(c.prog-r.prog))[0],o=a.prog-r.prog;o>0&&o<30&&Math.random()<.55*Vl[He.diff][1]?this.throwBall(r,a):o<0&&o>-14&&Math.random()<.5?this.drop(r):r.boost=1.4}r.boost>0&&Math.random()<.5&&Xn.add(r.x-Math.sin(r.a)*1.2,r.y+.7,r.z-Math.cos(r.a)*1.2,0,.5,0,.5,.3,1,.6,.2)}for(const r of this.boxes){if(r.t-=t,r.m.visible=r.t<=0,r.t>0)continue;r.m.rotation.y=Ee*1.6,r.m.position.y=r.y+1.05+Math.sin(Ee*2.4+r.x)*.12;const a=Ht.find(o=>Math.hypot(r.x-o.x,r.z-o.z)<1.9&&Math.abs(r.y-o.y)<2);if(a)Ue(a),r.t=6,this.item||this.roll(),ae.item(),wi(r.x,r.y+1,r.z,14);else for(const o of this.rivals)!(o.item>0)&&Math.hypot(r.x-o.x,r.z-o.z)<1.7&&(r.t=6,o.item=1.5+Math.random()*4)}for(const r of this.muds){if((r.t-=t)<0){r.m.visible=!1,r.dead=!0;continue}if(r.arm>0){r.arm-=t;continue}const a=(o,l)=>{Math.hypot(o.x-r.x,o.z-r.z)<1.8&&Math.abs(o.y-r.y)<1&&(r.t=0,l()&&ae.spin())};Ge(()=>a(O,()=>{const o=O.hit();return o&&qe("Ewww!"),o})),this.rivals.forEach(o=>a(o,()=>o.hit()))}this.muds=this.muds.filter(r=>!r.dead),this.fly(t),Ge(()=>this.board())}track(t){const e=this.P,n=this.n;for(let h=0;h<12;h++){const f=e[(this.idx+1)%n],u=e[this.idx];if(Math.hypot(O.x-f.x,O.z-f.z)<Math.hypot(O.x-u.x,O.z-u.z))this.idx++,this.idx>=n&&(this.idx=0,this.lapDone());else break}let s=-1,r=14;for(let h=3;h<40;h++){const f=e[(this.idx+h)%n],u=Math.hypot(O.x-f.x,O.z-f.z);u<r&&(r=u,s=h)}if(s>0){const h=this.idx+s;h>=n&&this.lapDone(),this.idx=h%n}for(let h=0;h<3;h++){const f=(this.idx-1+n)%n;if(Math.hypot(O.x-e[f].x,O.z-e[f].z)<Math.hypot(O.x-e[this.idx].x,O.z-e[this.idx].z))this.idx===0&&this.lap--,this.idx=f;else break}const a=e[this.idx],o=e[(this.idx+1)%n],l=Math.atan2(o.x-a.x,o.z-a.z);this.frac=oi(((O.x-a.x)*Math.sin(l)+(O.z-a.z)*Math.cos(l))/4,-.5,.99);const c=Math.hypot(O.x-a.x,O.z-a.z);this.lost=!this.over&&(c>26||Math.abs(Us(O.a-l))>2.2&&O.speed>4)?this.lost+t:0,Xt("wrong").classList.toggle("on",this.lost>1.2),this.lost>7&&c>50&&Ec()}nudge(){const[t,e]=Ht.map(f=>f.kart),n=t.x-e.x,s=t.z-e.z,r=Math.hypot(n,s);if(r>=2||Math.abs(t.y-e.y)>1.6)return;const a=r?n/r:1,o=r?s/r:0,l=(2-r)/2,c=t.shield>0||t.zooming,h=e.shield>0||e.zooming;t.x+=a*l,t.z+=o*l,e.x-=a*l,e.z-=o*l,c!==h?(c?e:t).hit(.9)&&(ae.spin(),wi(e.x,e.y+1,e.z,14)):(t.vx+=a*3,t.vz+=o*3,e.vx-=a*3,e.vz-=o*3,this.bumpT>Ee||(ae.bump(.4),this.bumpT=Ee+.3))}fly(t){const e=this.n;for(const n of this.balls){n.life-=t,n.s+=62*t/4;const s=n.to;if((s?s.prog-n.s:99)<5&&s){const a=s.x-n.x,o=s.z-n.z,l=Math.hypot(a,o)||1;n.x+=a/l*58*t,n.z+=o/l*58*t,n.y=gn(n.y,s.y+.8,.2),l<2.2&&(n.life=0,wi(s.x,s.y+1,s.z,18),s instanceof or?(Ue(s),O.hit()&&(ae.spin(),qe("Bonked by a tennis ball!"),Tt.shake=.5,n.by&&(Ue(n.by),qe(`Got ${s.name}!`)))):s.hit()&&(ae.boop(),n.by&&(Ue(n.by),qe(`Got ${s.m.name}!`))))}else{const a=this.rivals[0].at((n.s%e+e)%e,0);n.x=gn(n.x,a.x,.3),n.z=gn(n.z,a.z,.3),n.y=Rt.surface(a.x,a.z,a.y+1.6).h+.8+Math.abs(Math.sin(Ee*14))*.5}n.m.position.set(n.x,n.y,n.z),n.m.rotation.x=Ee*20,n.life<=0&&nn.remove(n.m)}this.balls=this.balls.filter(n=>n.life>0),Ue(Ht[0])}board(){const t=this.n,e=this.over?this.place:1+this.rivals.filter(r=>r.done||r.prog>this.prog).length+Ht.filter(r=>r!==_e&&(r.r.over||r.prog>this.prog)).length;e<this.place&&this.go&&this.time>3&&!this.over&&ae.item(),this.place=e;const n=["st","nd","rd","th","th","th"][e-1];this.shown!==e&&(this.shown=e,Xt("place").innerHTML=`${e}<sup>${n}</sup>`),ci("lap",this.c.laps>1?`Lap ${oi(this.lap+1,1,this.c.laps)}/${this.c.laps}`:`${Math.max(0,(1-oi(this.prog/t,0,1))*t*4/1609).toFixed(1)} mi to go`);const s=this.deadline-this.clock;ci("timer",s>0&&!this.over?`⏱ ${Math.ceil(s)}`:Fl(this.time))}lapDone(){this.lap++,this.lap>0&&this.lap<this.c.laps&&(Zi(this.lap===this.c.laps-1?"FINAL LAP!":`LAP ${this.lap+1}`),this.lap===this.c.laps-1&&xc(!0),ae.gold()),this.lap>=this.c.laps&&!this.over&&this.end()}roll(){const t=this.place,e=t<=1?["mud","mud","steak","ball"]:t>=5?["steak","howl","steak","ball"]:["ball","ball","mud","howl","steak"];this.item=e[Math.random()*e.length|0],Xt("item").textContent=ou[this.item],Xt("item").classList.remove("on"),Xt("item").offsetWidth,Xt("item").classList.add("on")}use(){const t=this.item;if(!t||!this.go)return!1;if(this.item=null,Xt("item").textContent="",t==="steak"&&(O.shield=6,O.boost=2,ae.turbo(),qe("STEAK POWER!")),t==="mud"&&this.drop({x:O.x,z:O.z,a:O.a,y:O.y}),t==="ball"){const e=this.field.filter(n=>{var s;return!(n.done||(s=n.r)!=null&&s.over)&&n.prog>this.prog}).sort((n,s)=>n.prog-s.prog)[0];this.throwBall({x:O.x,y:O.y,z:O.z,prog:this.prog},e,_e)}if(t==="howl"){let e=0;for(const s of this.rivals)Math.hypot(s.x-O.x,s.z-O.z)<75&&s.hit(1.6)&&e++;const n=_e;for(const s of Ht)s!==n&&!s.r.over&&Math.hypot(s.x-n.x,s.z-n.z)<75&&s.kart.hit(1.2)&&(e++,Ue(s),qe(`Spooked by ${n.name}!`));Ue(n),fu(75),Mr(_e.id,!0),qe(`MEGA ${wn[_e.id].act}!${e?` ${e} spooked`:""}`),Tt.shake=.6}return!0}throwBall(t,e,n){const s=new oe(si.bg||(si.bg=new ke(.34,14,10)),si.bm||(si.bm=new mn({color:13955130,emissive:5596672})));if(nn.add(s),this.balls.push({m:s,x:t.x,y:t.y+.8,z:t.z,s:t.prog+1,to:e,by:n,life:5}),e instanceof or){const r=_e;Ue(e),qe("Incoming ball!",1.2),Ue(r)}ae.hop()}drop(t){const e=t.x-Math.sin(t.a)*2.6,n=t.z-Math.cos(t.a)*2.6,s=new Yt;for(const[o,l]of[[.12,.75],[.4,.52],[.66,.3]])s.ball(0,o,0,l,"#6b4226",!1,.42);const r=s.mesh(pn.plain),a=Rt.surface(e,n,t.y+1).h;r.position.set(e,a,n),nn.add(r),this.muds.push({x:e,y:a,z:n,m:r,t:40,arm:.5}),ae.boop()}end(t=!1){this.over=!0;const e=Ht.length<2,n=de.get("best",{}),s=e&&(!n[this.c.id]||this.time<n[this.c.id]);this.place=1+this.rivals.filter(o=>o.done||t&&o.prog>this.prog).length+Ht.filter(o=>o!==_e&&o.r.over).length,s&&(n[this.c.id]=this.time,de.set("best",n)),t||this.finish.push({n:_e.name,t:this.clock,id:_e.id,me:1}),Zi(t?"TIME!":this.place===1?wn[_e.id].cheer:"FINISH!"),this.place<=3?ae.win():ae.gold(),Xt("wrong").classList.remove("on"),Xt("card").hidden=!0;for(let o=0;o<90;o++)wc();const r=this,a=this.place;if(!this.done){this.deadline=this.clock+60,qe(`Waiting for ${Ht.find(l=>!l.r.over).name}…`,60);const o=_e;Ue(Ht.find(l=>!l.r.over)),qe("60 seconds to finish!",3),Ue(o);return}setTimeout(()=>{if(It!==r)return;const o=Math.max(...Ht.map(g=>g.prog)),l=Math.max(r.clock,...r.finish.map(g=>g.t)),c=[...r.rivals.map(g=>({n:g.m.name,id:g.id,prog:g.prog})),...Ht.map(g=>({n:g.name,id:g.id,prog:g.prog,me:1}))].filter(g=>!r.finish.some(v=>v.id===g.id)).sort((g,v)=>v.prog-g.prog).map((g,v)=>({...g,t:l+2+v*2.4+Math.max(0,o-g.prog)*4/26})),h=[...r.finish,...c].sort((g,v)=>g.t-v.t),f=e?null:h.find(g=>g.me),u=e?`${["🥇","🥈","🥉","🦴","🦴","🦴"][a-1]} ${a===1?wn[Ht[0].id].best:a<=3?"On the podium!":wn[Ht[0].id].still}`:`${wn[f.id].icon} ${f.n} wins!`,d=ss(`<h1>${u}</h1><div class="table">${h.map((g,v)=>`<div class="${g.me?"me":""}"><span>${v+1}. ${g.n}</span><span>${Fl(g.t)}</span></div>`).join("")}</div>${s?'<p class="sub">⭐ New best time!</p>':""}<div class="row"><button class="go" data-a>Race again</button><button class="go alt" data-n>Pick a course</button><button class="go alt" data-q>Title</button></div>`);d.querySelector("[data-a]").onclick=()=>Ir(He.mode),d.querySelector("[data-n]").onclick=()=>{Zn(),iu()},d.querySelector("[data-q]").onclick=Zn},3200)}respawn(){const t=this.idx,e=this.P[t],n=this.P[(t+1)%this.n];O.reset(e.x,e.z,Math.atan2(n.x-e.x,n.z-e.z),e.y+1.6)}mapDots(t){this.field.forEach(e=>t(e.x,e.z,ai[e.id].dot||ai[e.id].kart[0],e instanceof or?8:5))}mapPath(){return this.P}}for(const i of["idx","lap","frac","lost","item","over","place","shown","rev","combo","comboT","time"])Object.defineProperty(si.prototype,i,{get(){return _e.r[i]},set(t){_e.r[i]=t}});class lu extends Ln{constructor(t){super(t);const e=Kn(99);let n=0;for(let o=0;o<4e3&&n<46;o++){const l=Rt.ways[e()*Rt.ways.length|0];if(l.h||!/residential|tertiary|unclassified/.test(l.c))continue;const c=e()*(l.n.length-1)|0,h=Rt.nodes[l.n[c]],f=Rt.nodes[l.n[c+1]];if(Math.hypot(f[0]-h[0],f[1]-h[1])<46)continue;const d=gn(h[0],f[0],.4),g=gn(h[1],f[1],.4),v=Math.atan2(f[0]-h[0],f[1]-h[1]),m=Rt.terrain(f[0],f[1])>Rt.terrain(h[0],h[1]);if(Rt.ramps.some(M=>Math.hypot(M.x-d,M.z-g)<170))continue;const p=m?v+Math.PI:v,y=Math.cos(p)*-1.8,b=-Math.sin(p)*-1.8;Math.hypot(d-br[0],g-br[1])<90||Rt.inBuilding(d+y,g+b,3)||(this.addRamp(d+y,g+b,p,4,7,2),n++)}const s=[];for(let o=0;o<3e3&&s.length<420;o++){const l=Rt.ways[e()*Rt.ways.length|0];if(l.h||l.c==="track")continue;const c=e()*(l.n.length-1)|0,h=Rt.nodes[l.n[c]],f=Rt.nodes[l.n[c+1]],u=Math.hypot(f[0]-h[0],f[1]-h[1]);if(!(u<24))for(let d=0;d<4;d++){const g=gn(h[0],f[0],.2+d*4/u),v=gn(h[1],f[1],.2+d*4/u);s.push({x:g,z:v,y:Rt.surface(g,v).h})}}this.addTreats(s),this.beacon=new ve;const r=new oe(new ue(6,6,26,32,1,!0).translate(0,13,0),new Rn({transparent:!0,side:Ze,depthWrite:!1,uniforms:{t:Ii.time},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform float t; void main(){ float b=.5+.5*sin(u.y*26.-t*6.); gl_FragColor=vec4(mix(vec3(1.,.37,.63),vec3(1.,.82,.3),u.y),(1.-u.y)*(1.-u.y)*(.35+.35*b)); }"}));this.beacon.add(r);const a=qa(!0,2.6);a.position.y=9,this.beacon.add(a),this.bn=a,this.beacon.visible=!1,nn.add(this.beacon)}aim(t){this.target=t,this.route=null,this.beacon.visible=!0,this.beacon.position.set(t.sx,t.sy,t.sz),this.reroute()}startNode(){const t=O.road&&Rt.ways[O.way];return t&&Rt.main[t.n[0]]?t.n.reduce((e,n)=>{const s=r=>Math.hypot(Rt.nodes[r][0]-O.x,Rt.nodes[r][1]-O.z);return s(n)<s(e)?n:e}):Rt.nearestNode(O.x,O.z,O.y)}reroute(){const t=this.target,e=this.startNode(),n=Rt.nearestNode(t.sx,t.sz),s=Rt.route(e,n);this.rt=0,this.ri=0,this.route=s&&s.length>1?Rt.path(s,{smooth:2}):null}guide(t){if(!this.target){sr.hide();return}this.bn.rotation.y=Ee*2,this.rt=(this.rt||0)+t;const e=this.route;if(!e){sr.hide(),this.rt>2&&this.reroute();return}let n=1e9,s=this.ri;for(let r=Math.max(0,this.ri-6);r<Math.min(e.length,this.ri+40);r++){const a=Math.hypot(e[r].x-O.x,e[r].z-O.z);a<n&&(n=a,s=r)}this.ri=s,n>24&&this.rt>1.2&&this.reroute(),this.route&&sr.show(this.route,this.ri,!1,Ee,Rt)}dist(){return this.target?Math.hypot(this.target.sx-O.x,this.target.sz-O.z):0}respawn(){var r;const t=Rt.nearestNode(O.x,O.z),e=Rt.nodes[t];this.target&&(O.x=e[0],O.z=e[1],O.y=Rt.surface(e[0],e[1]).h,O.road=!1,this.reroute());const n=(r=this.route)==null?void 0:r[3],s=Rt.nodes[Rt.adj[t][0].to];O.reset(e[0],e[1],n?Math.atan2(n.x-e[0],n.z-e[1]):Math.atan2(s[0]-e[0],s[1]-e[1]))}mapPath(){return this.route}}class cu extends lu{constructor(){super("pasty"),O.reset(...br),this.money=0,this.n=0,this.left=40,this.next(),qe("Hot pasties! Follow the paw prints.",3)}next(){const t=350+this.n*110,e=En.filter(r=>r!==this.target).map(r=>({l:r,d:Math.hypot(r.sx-O.x,r.sz-O.z)})).filter(r=>r.d>120).sort((r,a)=>Math.abs(r.d-t)-Math.abs(a.d-t)),n=e[Math.random()*Math.min(4,e.length)|0];this.aim(n.l);const s=this.route?this.route.length*4:n.d*1.4;this.par=s/17+9,this.left+=this.n?this.par*Math.max(.5,1-this.n*.035):Math.max(0,this.par-12),this.took=0,this.who=["Two pasties","One giant pasty","A dozen pasties","An emergency pasty","Beef-and-turnip"][Math.random()*5|0]}update(t){if(!this.over){if(this.time+=t,this.took+=t,this.left-=t,this.common(t),this.guide(t),this.dist()<8.5&&O.y<this.target.sy+9){const e=Math.max(0,1-this.took/this.par),n=Math.round(8+this.par*.5+e*22);this.money+=n,this.n++,ae.gold(),wi(O.x,O.y+2,O.z,30),O.meter=Math.min(100,O.meter+35),ru(this.target),za=5,Zi(`+$${n}`),this.next()}if(this.left<=10&&Math.ceil(this.left)!==Math.ceil(this.left+t)&&ae.count(!1),ci("place","$"+this.money),ci("lap",`${this.n} delivered`),ci("timer","⏱ "+Math.max(0,this.left).toFixed(1)),Xt("timer").classList.toggle("hurry",this.left<10),Xt("goal").innerHTML=`${this.who} → <b>${this.target.icon} ${this.target.name}</b> · ${Math.round(this.dist()*1.094)} yd`,this.left<=0){this.over=!0;const e=de.get("pasty",0),n=this.money>e;n&&de.set("pasty",this.money),Zi("TIME!"),ae.bad();const s=this;setTimeout(()=>{if(It!==s)return;const r=ss(`<h1>🥟 Shift over!</h1><div class="table"><div><span>Pasties delivered</span><span>${s.n}</span></div><div class="me"><span>Tips</span><span>$${s.money}</span></div><div><span>Best</span><span>$${Math.max(e,s.money)}</span></div></div>${n?'<p class="sub">⭐ New record! ${CAST[who[0]].name} ate only three of them.</p>':""}<div class="row"><button class="go" data-a>Again!</button><button class="go alt" data-q>Title</button></div>`);r.querySelector("[data-a]").onclick=()=>Ir("pasty"),r.querySelector("[data-q]").onclick=Zn},1800)}}}}class h_ extends lu{constructor(){super("sniff"),this.stamps=new Set(de.get("stamps",[])),this.got=new Set(de.get("bones",[])),this.boops=de.get("boops",0),O.reset(...br),this.gold=[];const t=Kn(4949);for(let e=0;e<9e3&&this.gold.length<50;e++){const n=Rt.ways[t()*Rt.ways.length|0];if(n.h)continue;const s=Rt.nodes[n.n[t()*n.n.length|0]];!Rt.main[n.n[0]]||this.gold.some(r=>Math.hypot(r.x-s[0],r.z-s[1])<210)||this.gold.push({id:this.gold.length,x:s[0],z:s[1],y:Rt.surface(s[0],s[1]).h})}Rt.ramps.slice(0,12).forEach((e,n)=>{const s=this.gold[n*4+1];s&&(s.x=e.x+Math.sin(e.a)*15,s.z=e.z+Math.cos(e.a)*15,s.y=e.y+2.4)}),this.gold=this.gold.filter(e=>!this.got.has(e.id));for(const e of this.gold)e.m=qa(!0,1.5),e.m.position.set(e.x,e.y+1.4,e.z),nn.add(e.m);this.pickTarget(),qe("Sniff out every landmark!",3)}pickTarget(){const t=En.filter(e=>!this.stamps.has(e.id)).sort((e,n)=>Math.hypot(e.sx-O.x,e.sz-O.z)-Math.hypot(n.sx-O.x,n.sz-O.z));t[0]?this.aim(t[0]):(this.target=null,this.beacon.visible=!1)}update(t){this.time+=t,this.common(t),this.guide(t);for(const e of En)if(Math.hypot(e.sx-O.x,e.sz-O.z)<10){if(this.near!==e&&(this.near=e,ru(e),!this.stamps.has(e.id))){if(this.stamps.add(e.id),de.set("stamps",[...this.stamps]),ae.gold(),wi(O.x,O.y+2,O.z,30),Zi(this.stamps.size===En.length?"PASSPORT FULL!":"STAMPED!"),this.stamps.size===En.length)for(let n=0;n<90;n++)wc();this.pickTarget()}}else this.near===e&&Math.hypot(e.sx-O.x,e.sz-O.z)>40&&(this.near=null);for(const e of this.gold){const n=Math.hypot(e.x-O.x,e.z-O.z);e.m.visible=n<380,e.m.rotation.y=Ee*1.8,n<2.6&&Math.abs(e.y-O.y)<3&&(e.dead=!0,nn.remove(e.m),this.got.add(e.id),de.set("bones",[...this.got]),ae.gold(),wi(e.x,e.y+1.5,e.z,24),qe(`Golden bone ${this.got.size}/50`),O.meter=100)}this.gold=this.gold.filter(e=>!e.dead),ci("place",""),ci("lap",`🐾 ${this.stamps.size}/${En.length} landmarks`),ci("timer",`🦴 ${this.got.size}/50  🐿️ ${this.boops}`),Xt("goal").innerHTML=this.target?`Nearest: <b>${this.target.icon} ${this.target.name}</b> · ${Math.round(this.dist()*1.094)} yd`:"You’ve sniffed <b>everything</b>!"}mapDots(t){for(const e of En)t(e.sx,e.sz,this.stamps.has(e.id)?"#7bc950":"#ff5fa2",6);for(const e of this.gold)t(e.x,e.z,"#ffc21a",3)}}cu.prototype.mapDots=function(i){i(this.target.sx,this.target.sz,"#ff5fa2",8)};function Ir(i){au(),vc(i==="duo"?2:1),Ht.forEach(t=>t.setChar(Pe[t.i])),Ue(Ht[0]),vr(),eu(),Xt("tr").hidden=!1,Ge(()=>{Xt("hud").hidden=!1;for(const t of["place","lap","timer","goal","item","big","toast"])Xt(t).textContent="";Xt("timer").classList.remove("hurry"),Xt("wrong").classList.remove("on"),O.meter=50}),It=i==="race"||i==="duo"?new si(He.course):i==="pasty"?new cu:new h_,Ge(()=>{Tt.camA=O.a,Tt.camY=O.y,Tt.snap=!0,Tt.stuck=0,As.lift()}),It.rivals||(u_(),m_()),Sr=performance.now()}function Ec(i){if(!It||is)return;const t=_e;Ht[i]&&Ue(Ht[i]),It.over||(It.respawn(),It.lost=0,Tt.camA=O.a,Tt.snap=!0,As.lift()),Ue(t)}const f_=["#c0392b","#2e6fb0","#e8e4da","#4f6b4a","#d6a53a","#2f343b","#8c8f94","#6fa8a0"];function u_(){for(let i=0;i<20;i++){const t=F1(f_[i%8],i%5===1?1:i%5===3?2:0);nn.add(t),Cr.push({m:t,live:!1,hop:0,x:0,z:0,y:0})}}function d_(i){for(let t=0;t<30;t++){const e=Rt.ways[Math.random()*Rt.ways.length|0];if(!/residential|secondary$|tertiary$|motorway$/.test(e.c))continue;const n=Math.random()*(e.n.length-1)|0,s=Rt.nodes[e.n[n]],r=Math.hypot(s[0]-O.x,s[1]-O.z);if(!(r<110||r>430)){Object.assign(i,{live:!0,from:e.n[n],to:e.n[n+1],way:Rt.ways.indexOf(e),t:0,v:7+Math.random()*5,stop:0,x:s[0],z:s[1],a:null,y:e.h?e.h[n]:Rt.terrain(s[0],s[1])});return}}}function p_(i){for(const t of Cr){if((!t.live||Math.hypot(t.x-O.x,t.z-O.z)>480)&&(t.live=!1,d_(t),t.m.visible=t.live,!t.live))continue;const e=Rt.nodes[t.from],n=Rt.nodes[t.to],s=Math.hypot(n[0]-e[0],n[1]-e[1])||1,r=Rt.ways[t.way],a=(n[0]-e[0])/s,o=(n[1]-e[1])/s;t.stop-=i;const l=O.x-t.x,c=O.z-t.z,h=l*a+c*o,f=Math.hypot(l,c),u=h>0&&h<14&&Math.abs(l*o-c*a)<2.4;if(t.stop<=0&&!u&&(t.t+=t.v*(r.c==="motorway"?1.8:1)*i/s),t.t>=1){const b=Rt.adj[t.to].filter(L=>L.to!==t.from&&/residential|secondary|tertiary|motorway|trunk|unclass/.test(Rt.ways[L.way].c));if(!b.length){t.live=!1;continue}const M=b[Math.random()*b.length|0];t.from=t.to,t.to=M.to,t.way=M.way,t.t=0}const d=-Math.min(2.6,r.w*.24),g=gn(e[0],n[0],t.t)+o*d,v=gn(e[1],n[1],t.t)-a*d,m=t.a===null?1:Math.min(1,i*5);t.x+=(g-t.x)*m,t.z+=(v-t.z)*m;const p=Math.atan2(a,o);t.a=t.a===null?p:t.a+Us(p-t.a)*Math.min(1,i*4);let y;if(r.h){const b=r.n.indexOf(t.from),M=r.n.indexOf(t.to);y=gn(r.h[b],r.h[M],oi(t.t,0,1))+.16}else y=Rt.terrain(t.x,t.z)+.14;if(t.y+=(y-t.y)*Math.min(1,i*10),t.hop=Math.max(0,t.hop-i*1.6),t.m.position.set(t.x,t.y+Math.sin(t.hop*Math.PI)*2.2,t.z),t.m.rotation.set(Math.sin(t.hop*9)*.15,t.a,0),f<4.4&&Math.abs(t.y-O.y)<1.7&&t.hop<=0)for(const b of[-1.25,0,1.25]){const M=t.x+Math.sin(t.a)*b,L=t.z+Math.cos(t.a)*b,U=O.x-M,I=O.z-L,z=Math.hypot(U,I)||1,T=2;if(z<T){const S=U/z,x=I/z;O.x=M+S*T,O.z=L+x*T;const _=O.vx*S+O.vz*x;_<0&&(O.vx-=S*_*1.5,O.vz-=x*_*1.5,_<-4&&(ae.bump(Math.min(1,-_/25)),ae.honk(),Tt.shake=.35,t.stop=2))}}}}function m_(){for(let i=0;i<16;i++){const t=N1();nn.add(t),Pr.push({m:t,live:!1,x:0,z:0,a:0,hop:0,fear:0})}}function g_(i){for(const t of Pr){const e=Math.hypot(t.x-O.x,t.z-O.z);if(!t.live||e>150){const s=O.a+(Math.random()-.5)*2.6,r=45+Math.random()*80;t.x=O.x+Math.sin(s)*r,t.z=O.z+Math.cos(s)*r,t.live=!Rt.inBuilding(t.x,t.z,1),t.m.visible=t.live,t.fear=0;continue}e<13&&t.fear<=0&&(t.fear=1.6,t.a=Math.atan2(t.x-O.x,t.z-O.z)+(Math.random()-.5)*1.8),t.fear-=i;const n=t.fear>0?13:0;if(n){t.x+=Math.sin(t.a)*n*i,t.z+=Math.cos(t.a)*n*i;const s={x:t.x,z:t.z};Rt.collide(s,.3,Rt.terrain(t.x,t.z))&&(t.a+=2,t.x=s.x,t.z=s.z)}else Math.random()<i*.4&&(t.a+=(Math.random()-.5)*2);t.m.position.set(t.x,Rt.surface(t.x,t.z,O.y+2).h+(n?Math.abs(Math.sin(Ee*16+t.x))*.35:0),t.z),t.m.rotation.y=t.a,t.m.scale.setScalar(1.35),e<2&&Math.abs(t.m.position.y-O.y)<2&&(t.live=!1,t.m.visible=!1,ae.boop(),hu(t.x,t.m.position.y+1,t.z),O.meter=Math.min(100,O.meter+15),It.boops!==void 0&&(It.boops++,de.set("boops",It.boops)),It.money!==void 0&&(It.money+=2),qe("Boop! Tag, you’re it!",1))}}function wi(i,t,e,n){for(let s=0;s<n;s++){const r=Math.random()*6.28,a=2+Math.random()*4;Xn.add(i,t,e,Math.cos(r)*a,2+Math.random()*4,Math.sin(r)*a,.35,.5+Math.random()*.3,1,.8+Math.random()*.2,.3,.95,-.6,9)}}function hu(i,t,e){for(let n=0;n<12;n++)Xn.add(i,t,e,(Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4,.5,.8,1,.35,.6,.95,-.5,2)}function wc(i=14){const t=new Bt().setHSL(Math.random(),.9,.6);Xn.add(O.x+(Math.random()-.5)*i,O.y+(i<9?2:6)+Math.random()*5,O.z+(Math.random()-.5)*i,(Math.random()-.5)*5,2,(Math.random()-.5)*5,.4,2.6,t.r,t.g,t.b,1,0,4)}const Ta=[];function fu(i){const t=new oe(new Be(1,.035,6,48).rotateX(Math.PI/2),new je({color:16769658,transparent:!0}));t.position.set(O.x,O.y+.9,O.z),we.add(t),Ta.push({m:t,R:i,t:0})}function Wi(){const i=new ve;i.add(new oe(Wi.g||(Wi.g=new An(1.25,1.25,1.25)),Wi.m||(Wi.m=new mn({color:16748484,transparent:!0,opacity:.55,emissive:16723846,emissiveIntensity:.35}))));const t=qa(!0,.75);return t.rotation.z=.6,i.add(t),i}function x_(i=0){!It||is||!Ht[i]||(Ue(Ht[i]),__(),Ue(Ht[0]))}function __(){if(!It.over){if(It.item&&It.use()){Tt.bark=1;return}if(!(Tt.barkCd>0)){if(Tt.barkCd=.55,Tt.bark=1,Mr(_e.id),fu(14),_e.id==="tiger")hu(O.x,O.y+2,O.z);else if(_e.id==="lola")for(let i=0;i<14;i++)wc(4);for(const i of Cr)i.live&&Math.hypot(i.x-O.x,i.z-O.z)<22&&i.hop<=0&&(i.hop=1,setTimeout(ae.honk,200));for(const i of Pr)i.live&&Math.hypot(i.x-O.x,i.z-O.z)<30&&(i.fear=2,i.a=Math.random()*6.28);if(It.rivals)for(const i of It.rivals)Math.hypot(i.x-O.x,i.z-O.z)<7&&(i.want=oi(i.lane+(Math.random()<.5?-3:3),-4,4),i.v*=.8)}}}function Wl(i,t){Ee+=i,Ii.time.value=Ee,t&&Ht.forEach((e,n)=>t[n]&&Object.assign(e.input,t[n])),Ge(()=>v_(i)),It&&(It.update(i),Ue(Ht[0]),Cr.length&&p_(i),Pr.length&&g_(i),Ge(()=>M_())),za>0&&(za-=i)<=0&&(Xt("card").hidden=!0);for(let e=Ta.length;e--;){const n=Ta[e];n.t+=i*2.2,n.m.scale.setScalar(1+n.R*n.t),n.m.material.opacity=1-n.t,n.t>=1&&(we.remove(n.m),n.m.geometry.dispose(),Ta.splice(e,1))}Xn.update(i),kl.update(Ee)}function v_(i){var e;if(Tt.barkCd-=i,Tt.bark=Math.max(0,Tt.bark-i*3.2),Tt.shake=Math.max(0,Tt.shake-i*1.6),(Tt.toastT-=i)<0&&Xt("toast").classList.remove("on"),!It)return;const t=It.over?{steer:0,gas:0,brake:Math.abs(O.speed)>1?.5:0}:It.go?Na:{steer:0,gas:0,brake:0};It.go&&O.step(i,t),Tt.stuck=It.go&&!It.over&&t.gas>.5&&!t.brake&&Math.abs(O.speed)<2.5&&!O.spin?(Tt.stuck||0)+i:0,Tt.stuck>2.2&&(Tt.stuck=0,Ec(),qe("Back on the road!",1.2));for(const n of O.events)n==="bump"?(ae.bump(O.impact),Tt.shake=O.impact*.7):n==="turbo"||n==="turbo2"?ae.turbo():n==="bigair"?(qe("BIG AIR! +Zoomies",1.2),ae.gold()):(e=ae[n])==null||e.call(ae);O.events.length=0}function M_(){const i=[Math.sin(O.a),Math.cos(O.a)],t=O.x-i[0]*.75,e=O.z-i[1]*.75,n=Math.abs(O.speed),s=Ns==="xmas";if(O.air)As.lift();else{if(O.drift||Math.abs(O.lat)>4.5)for(const r of vi.bike?[0]:[-.68,.68]){const a=t+i[1]*r,o=e-i[0]*r;O.road&&As.mark(r,a,O.y+.06,o,O.a);const l=O.charge>1.7?[1,.35,.75]:O.charge>.75?[.35,.8,1]:[.9,.88,.85];Xn.add(a,O.y+.2,o,(Math.random()-.5)*2,1+Math.random()*2,(Math.random()-.5)*2,O.charge>.75?.34:.7,.4,...l,O.charge>.75?.95:.4,1.4)}else As.lift();!O.road&&n>7&&Math.random()<.7&&Xn.add(t,O.y+.2,e,(Math.random()-.5)*3,1.5,(Math.random()-.5)*3,.9,.7,...s?[.95,.97,1]:[.72,.6,.42],.5,2)}if(O.boost>0)for(const r of[-.27,.27])Xn.add(O.x-i[0]*1.45+i[1]*r,O.y+.85,O.z-i[1]*1.45-i[0]*r,-i[0]*3,.4,-i[1]*3,.55,.22,1,.5+Math.random()*.4,.25,.95,-.7)}const jh=new ln(0,0,0,"YXZ");function uu(i,t,e,n,s,r,a){i.root.position.set(t,e,n),jh.set(r,s,a),i.root.quaternion.setFromEuler(jh)}function Xl(i){if(Ge(()=>y_(i)),It!=null&&It.rivals)for(const e of It.rivals){const n=e.at(e.s),s=Math.atan2(e.P[(Math.floor(e.s)+1)%e.n].y-e.P[Math.floor(e.s)%e.n].y,n.l);uu(e.m,e.x,e.y,e.z,e.a+(e.spin>0?e.spin*11:0),-s,0),Vf(e.m,{speed:e.v,steer:e.steer,lean:e.steer*.08,boost:e.boost>0,bark:0},Ee,i)}for(const e of[...Ht.map(n=>n.m),...Object.values(ar)])e.blob.visible=!dn.shadow;const t=(e,n,s,r,a,o)=>{e.bike&&(e.ribbon||(e.ribbon=new W1(we,e.glow))).update(n-Math.sin(a)*1.3,s,r-Math.cos(a)*1.3,!!It&&Math.abs(o)>5)};if(It!=null&&It.rivals)for(const e of It.rivals)t(e.m,e.x,e.y,e.z,e.a,e.v);for(const e of Ht)t(e.m,e.x,e.y,e.z,e.kart.a,e.kart.speed);Ge(()=>b_(i))}function y_(i){const t=O.spin>0?O.spin*12:0;uu(vi,O.x,O.y,O.z,O.a+t,O.pitch,-O.roll),Vf(vi,{speed:O.speed,steer:It&&!It.over?O.steer:Math.sin(Ee)*.3,lean:O.drift?O.drift*.13:O.steer*Math.min(1,O.speed/30)*.07,air:O.air&&!O.hop,boost:O.boost>0,bark:Tt.bark},Ee,i),O.drift?vi.body.rotation.y+=(O.drift*.3-vi.body.rotation.y)*Math.min(1,i*9):vi.body.rotation.y+=-vi.body.rotation.y*Math.min(1,i*9),Bl.visible=O.shield>0,Bl.position.set(O.x,O.y+1,O.z)}function b_(i){if(It){const f=It.over&&It.id==="race",u=oi(O.speed/Dl,0,1),d=Tt.snap?1:Math.min(1,i*(O.drift?3.2:5.5));Tt.camA+=Us((f?O.a+Math.PI*.85:O.a)-Tt.camA)*(f?Math.min(1,i*1.8):d),Tt.camY+=(O.y-Tt.camY)*(Tt.snap?1:Math.min(1,i*9));const g=(f?5:5.4+u*1.5)*(ye.aspect<1?1.15:1);let v=g;for(let I=2;I<=g;I+=.6)if(Rt.inBuilding(O.x-Math.sin(Tt.camA)*I,O.z-Math.cos(Tt.camA)*I,.35)){v=Math.max(2.2,I-.7);break}Tt.camD=Tt.snap||v<Tt.camD?v:gn(Tt.camD,v,Math.min(1,i*3));const m=Tt.shake*.35,p=2.35+(g-Tt.camD)*.35+(O.air&&!O.hop?.4:0),y=O.x-Math.sin(Tt.camA)*Tt.camD,b=O.z-Math.cos(Tt.camA)*Tt.camD;let M=Rt.surface(y,b,Tt.camY+2.5,{}).h+1,L=0;for(let I=1;I<=Tt.camD+1;I+=1)for(const z of[-1.3,0,1.3]){const T=Rt.surface(O.x-Math.sin(Tt.camA)*I+Math.cos(Tt.camA)*z,O.z-Math.cos(Tt.camA)*I-Math.sin(Tt.camA)*z,Tt.camY+2.5,{});T.ramp&&(L=Math.max(L,T.h+1.7-Tt.camY-p))}Tt.lift=gn(Tt.lift||0,L,Tt.snap?1:Math.min(1,i*6)),M=Math.max(M,Tt.camY+p+Tt.lift),ye.position.set(y+(Math.random()-.5)*m,Math.max(M,Tt.camY+p)+(Math.random()-.5)*m,b+(Math.random()-.5)*m),ye.lookAt(O.x+Math.sin(Tt.camA)*3.5,Tt.camY+1.35,O.z+Math.cos(Tt.camA)*3.5);const U=60+u*12+(O.boost>0?9:0);ye.fov+=(U-ye.fov)*(Tt.snap?1:Math.min(1,i*5)),Tt.snap=!1,It.rivals&&sr.show(It.P,It.idx,!0,Ee,Rt),Xt("speedlines").style.opacity=O.boost>0?.55:0}else{const f=(Ee-(Tt.t0||0))*.05,u=O.a+.5+Math.sin(f*2.2)*.5,d=innerHeight>innerWidth;ye.fov=42;const g=(d?9:5.6)*(bc?d?.8:.86:1);ye.position.set(O.x+Math.sin(u)*g,O.y+1.75,O.z+Math.cos(u)*g),ye.lookAt(O.x,O.y+(d?-.75:.75),O.z),Tt.snap=!0}if(It||(Xt("speedlines").style.opacity=0),ye.aspect<1){const f=ye.fov;ye.fov=Math.min(84,f+(1-ye.aspect)*26),ye.updateProjectionMatrix(),ye.fov=f}else ye.updateProjectionMatrix();const t=_e.view,e=t.h*zl/(2*Math.tan(ye.fov*Math.PI/360));Xn.m.uniforms.h.value=rr.u.h.value=e,Ol.mesh.position.copy(ye.position);const n=Ol.u.sun.value,s=150/1024*8,r=Math.round((O.x+Math.sin(Tt.camA)*30)/s)*s,a=Math.round((O.z+Math.cos(Tt.camA)*30)/s)*s;Je.target.position.set(r,O.y,a),Je.position.set(r+n.x*200,O.y+n.y*200,a+n.z*200),rr.u.c.value.copy(ye.position),rr.u.t.value=Ee,pn.lod(ye.position.x,ye.position.z,we.fog.far,dn.near);for(const f of Ht)f.trail.m.visible=f===_e&&!!f.trail.on;const o=Math.sin(Tt.camA),l=Math.cos(Tt.camA),c=(f,u,d,g)=>{const v=u-ye.position.x,m=d-ye.position.z,p=Math.hypot(v,m);f.root.visible=!It||p<we.fog.far&&v*o+m*l>-3;for(const y of f.furs)y.count=Math.min(g,p>70?2:p>30?5:f.layers)};if(It!=null&&It.rivals)for(const f of It.rivals)c(f.m,f.x,f.z,10);for(const f of Ht)c(f.m,f.x,f.z,f===_e?99:10);const h=innerHeight-t.y-t.h;Tn.setViewport(t.x,h,t.w,t.h),Tn.setScissor(t.x,h,t.w,t.h),Tn.render(we,ye)}let ql=0;function du(i){!It||(ql+=i)<.05||(ql=0,Ge(E_))}const S_={ball:"THROW",mud:"DROP",steak:"EAT",howl:"HOWL"};function E_(){var f,u;const i=It.item,t=i?ou[i]:wn[_e.id].icon;Tt.face!==t&&(Tt.face=t,Xt("act").firstElementChild.textContent=t,Xt("act").lastElementChild.textContent=i?S_[i]:wn[_e.id].act,Xt("act").classList.toggle("hot",!!i));const e=Xt("mph").firstElementChild,n=String(Math.round(Math.abs(O.speed)*2.05));e.textContent!==n&&(e.textContent=n),Xt("meter").firstElementChild.style.transform=`scaleX(${O.meter/100})`;const s=Rt.ways[O.way],r=O.road&&s?Rt.names[s.name]:"";r&&(ci("street",r),Tt.st=1.5),Tt.st=(Tt.st||0)-.05,Xt("street").style.opacity=Tt.st>0?1:0;const a=Xt("map"),o=a.getContext("2d"),l=110,c=.62;o.setTransform(1,0,0,1,0,0),o.fillStyle="#5a7746",o.fillRect(0,0,220,220),o.translate(l,l+26),o.rotate(O.a+Math.PI),o.scale(c,c),o.translate(-O.x,-O.z),o.drawImage(tu,Rt.x0,Rt.z0,Rt.w,Rt.h);const h=(f=It.mapPath)==null?void 0:f.call(It);h&&(o.strokeStyle="#ff5fa2",o.lineWidth=9,o.beginPath(),h.forEach(d=>o.lineTo(d.x,d.z)),It.rivals&&o.closePath(),o.stroke()),(u=It.mapDots)==null||u.call(It,(d,g,v,m)=>{const p=d-O.x,y=g-O.z,b=Math.hypot(p,y),M=148,L=b>M?M/b:1;o.fillStyle=v,o.strokeStyle="#fff",o.lineWidth=3,o.beginPath(),o.arc(O.x+p*L,O.z+y*L,m/c,0,7),o.fill(),o.stroke()}),o.setTransform(1,0,0,1,l,l+26),o.fillStyle="#e23b3b",o.strokeStyle="#fff",o.lineWidth=3,o.beginPath(),o.moveTo(0,-13),o.lineTo(9,10),o.lineTo(0,5),o.lineTo(-9,10),o.closePath(),o.fill(),o.stroke()}let Sr=0,da=0,Qs=0,Aa=0;function pu(i){requestAnimationFrame(pu);const t=(i-Sr)/1e3,e=Math.min(.1,t);if(Sr=i,document.hidden)return;if(j1(),!Wn){da+=e;let s=0;for(;da>=1/60-1e-4&&s++<6;)Wl(1/60),da-=1/60;s>=6&&(da=0)}Xl(Wn?0:e),du(e);const n=Ht.reduce((s,r)=>Math.abs(r.kart.speed)>Math.abs(s.kart.speed)?r:s);if(Yf(n.kart.speed,n.input.gas,Ht.some(s=>s.kart.drift&&!s.kart.air),!!It&&!Wn&&!wa(),!n.kart.road),yr&&It&&!Wn&&t<.5&&(Qs+=t,++Aa>=60&&Qs>1.5)){const s=yr.feed(Aa/Qs);s!==null&&(de.set("tier"+Ht.length,s),Ya(s)),Aa=Qs=0}lr&&(Oo++,i-zo>1e3&&(lr.textContent=`${Math.round(Oo*1e3/(i-zo))} fps · ${dn.name} · ${innerWidth}×${innerHeight} @${devicePixelRatio} · ${_c}`,zo=i,Oo=0))}let lr=null,zo=0,Oo=0;new URLSearchParams(location.search).has("fps")&&(lr=document.createElement("div"),lr.id="fps",document.body.append(lr));r_().catch(i=>{console.error(i),Xt("loadText").textContent="Bean dropped the map. Please reload the page."});
