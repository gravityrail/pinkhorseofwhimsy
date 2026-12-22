(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const xl="180",id=0,tf=1,sd=2,wh=1,Th=2,di=3,Hi=0,pn=1,nn=2,Ni=0,Bs=1,fc=2,ef=3,nf=4,rd=5,is=100,ad=101,od=102,cd=103,ld=104,fd=200,hd=201,ud=202,dd=203,hc=204,uc=205,pd=206,md=207,gd=208,xd=209,vd=210,_d=211,bd=212,Md=213,yd=214,dc=0,pc=1,mc=2,Vs=3,gc=4,xc=5,vc=6,_c=7,ao=0,Sd=1,Ed=2,zi=0,wd=1,Td=2,Ad=3,Rd=4,Cd=5,Pd=6,Ah=7,Rh=300,Ws=301,Xs=302,bc=303,Mc=304,oo=306,Za=1e3,as=1001,yc=1002,Rn=1003,Id=1004,ta=1005,ei=1006,vo=1007,os=1008,ri=1009,Ch=1010,Ph=1011,Pr=1012,vl=1013,us=1014,ni=1015,Vr=1016,_l=1017,bl=1018,Ir=1020,Ih=35902,Lh=35899,Dh=1021,Uh=1022,qn=1023,Lr=1026,Dr=1027,Ml=1028,yl=1029,Nh=1030,Sl=1031,El=1033,za=33776,Oa=33777,Fa=33778,ka=33779,Sc=35840,Ec=35841,wc=35842,Tc=35843,Ac=36196,Rc=37492,Cc=37496,Pc=37808,Ic=37809,Lc=37810,Dc=37811,Uc=37812,Nc=37813,zc=37814,Oc=37815,Fc=37816,kc=37817,Bc=37818,Hc=37819,Gc=37820,Vc=37821,Wc=36492,Xc=36494,qc=36495,Yc=36283,$c=36284,Kc=36285,Zc=36286,Ld=3200,Dd=3201,wl=0,Ud=1,vi="",vn="srgb",qs="srgb-linear",ja="linear",ye="srgb",ys=7680,sf=519,Nd=512,zd=513,Od=514,zh=515,Fd=516,kd=517,Bd=518,Hd=519,rf=35044,af="300 es",ii=2e3,Ja=2001;class js{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_o=Math.PI/180,jc=180/Math.PI;function Js(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function Gd(n,t){return(n%t+t)%t}function bo(n,t,e){return(1-e)*n+e*t}function ir(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Nt{constructor(t=0,e=0){Nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],h=i[s+3];const u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(h!==v||c!==u||l!==d||f!==p){let g=1-o;const m=c*u+l*d+f*p+h*v,_=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const L=Math.sqrt(S),N=Math.atan2(L,m*_);g=Math.sin(g*N)/L,o=Math.sin(o*N)/L}const y=o*_;if(c=c*g+u*y,l=l*g+d*y,f=f*g+p*y,h=h*g+v*y,g===1-o){const L=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=L,l*=L,f*=L,h*=L}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],h=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*h+c*d-l*u,t[e+1]=c*p+f*u+l*h-o*d,t[e+2]=l*p+f*d+o*u-c*h,t[e+3]=f*p-o*h-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),h=o(r/2),u=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*f*h+l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h+u*d*p;break;case"YZX":this._x=u*f*h+l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h-u*d*p;break;case"XZY":this._x=u*f*h-l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=i+o+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>h){const d=2*Math.sqrt(1+i-o-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){const d=2*Math.sqrt(1+o-i-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,o),h=Math.sin((1-e)*f)/l,u=Math.sin(e*f)/l;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(t=0,e=0,i=0){J.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(of.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),f=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+c*l+a*h-o*f,this.y=i+c*f+o*l-r*h,this.z=s+c*h+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mo.copy(this).projectOnVector(t),this.sub(Mo)}reflect(t){return this.sub(Mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mo=new J,of=new Vi;class ne{constructor(t,e,i,s,r,a,o,c,l){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){const f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],h=i[7],u=i[2],d=i[5],p=i[8],v=s[0],g=s[3],m=s[6],_=s[1],S=s[4],y=s[7],L=s[2],N=s[5],H=s[8];return r[0]=a*v+o*_+c*L,r[3]=a*g+o*S+c*N,r[6]=a*m+o*y+c*H,r[1]=l*v+f*_+h*L,r[4]=l*g+f*S+h*N,r[7]=l*m+f*y+h*H,r[2]=u*v+d*_+p*L,r[5]=u*g+d*S+p*N,r[8]=u*m+d*y+p*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return e*a*f-e*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],h=f*a-o*l,u=o*c-f*r,d=l*r-a*c,p=e*h+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=h*v,t[1]=(s*l-f*i)*v,t[2]=(o*i-s*a)*v,t[3]=u*v,t[4]=(f*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*c-l*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(yo.makeScale(t,e)),this}rotate(t){return this.premultiply(yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yo=new ne;function Oh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vd(){const n=Ur("canvas");return n.style.display="block",n}const cf={};function Nr(n){n in cf||(cf[n]=!0,console.warn(n))}function Wd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const lf=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){const n={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Nr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Nr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qs]:{primaries:t,whitePoint:i,transfer:ja,toXYZ:lf,fromXYZ:ff,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:lf,fromXYZ:ff,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}const xe=Xd();function bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ss;class qd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ss===void 0&&(Ss=Ur("canvas")),Ss.width=t.width,Ss.height=t.height;const s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ss}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ur("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(bi(e[i]/255)*255):e[i]=bi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Yd=0;class Tl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(So(s[a].image)):r.push(So(s[a]))}else r=So(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function So(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $d=0;const Eo=new J;class sn extends js{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,i=as,s=as,r=ei,a=os,o=qn,c=ri,l=sn.DEFAULT_ANISOTROPY,f=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Js(),this.name="",this.source=new Tl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Za:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Za:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Rh;sn.DEFAULT_ANISOTROPY=1;class Fe{constructor(t=0,e=0,i=0,s=1){Fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,y=(d+1)/2,L=(m+1)/2,N=(f+u)/4,H=(h+v)/4,G=(p+g)/4;return S>y&&S>L?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=N/i,r=H/i):y>L?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=N/s,r=G/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=H/r,s=G/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-v)/_,this.z=(u-f)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kd extends js{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new sn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Tl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ds extends Kd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Fh extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zd extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wi{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ea.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ea.copy(i.boundingBox)),ea.applyMatrix4(t.matrixWorld),this.union(ea)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),na.subVectors(this.max,sr),Es.subVectors(t.a,sr),ws.subVectors(t.b,sr),Ts.subVectors(t.c,sr),Ei.subVectors(ws,Es),wi.subVectors(Ts,ws),Yi.subVectors(Es,Ts);let e=[0,-Ei.z,Ei.y,0,-wi.z,wi.y,0,-Yi.z,Yi.y,Ei.z,0,-Ei.x,wi.z,0,-wi.x,Yi.z,0,-Yi.x,-Ei.y,Ei.x,0,-wi.y,wi.x,0,-Yi.y,Yi.x,0];return!wo(e,Es,ws,Ts,na)||(e=[1,0,0,0,1,0,0,0,1],!wo(e,Es,ws,Ts,na))?!1:(ia.crossVectors(Ei,wi),e=[ia.x,ia.y,ia.z],wo(e,Es,ws,Ts,na))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ci=[new J,new J,new J,new J,new J,new J,new J,new J],Hn=new J,ea=new Wi,Es=new J,ws=new J,Ts=new J,Ei=new J,wi=new J,Yi=new J,sr=new J,na=new J,ia=new J,$i=new J;function wo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){$i.fromArray(n,r);const o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=t.dot($i),l=e.dot($i),f=i.dot($i);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}const jd=new Wi,rr=new J,To=new J;class xs{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):jd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);const e=rr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(rr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(To.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(To)),this.expandByPoint(rr.copy(t.center).sub(To))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const li=new J,Ao=new J,sa=new J,Ti=new J,Ro=new J,ra=new J,Co=new J;class kh{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ao.copy(t).add(e).multiplyScalar(.5),sa.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(Ao);const r=t.distanceTo(e)*.5,a=-this.direction.dot(sa),o=Ti.dot(this.direction),c=-Ti.dot(sa),l=Ti.lengthSq(),f=Math.abs(1-a*a);let h,u,d,p;if(f>0)if(h=a*c-o,u=a*o-c,p=r*f,h>=0)if(u>=-p)if(u<=p){const v=1/f;h*=v,u*=v,d=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;else u<=-p?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l):u<=p?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ao).addScaledVector(sa,u),d}intersectSphere(t,e){li.subVectors(t.center,this.origin);const i=li.dot(this.direction),s=li.dot(li)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c;const l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,i,s,r){Ro.subVectors(e,t),ra.subVectors(i,t),Co.crossVectors(Ro,ra);let a=this.direction.dot(Co),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ti.subVectors(this.origin,t);const c=o*this.direction.dot(ra.crossVectors(Ti,ra));if(c<0)return null;const l=o*this.direction.dot(Ro.cross(Ti));if(l<0||c+l>a)return null;const f=-o*Ti.dot(Co);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,i,s,r,a,o,c,l,f,h,u,d,p,v,g){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,f,h,u,d,p,v,g)}set(t,e,i,s,r,a,o,c,l,f,h,u,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=f,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),a=1/As.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=a*f,d=a*h,p=o*f,v=o*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=d+p*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*f,d=c*h,p=l*f,v=l*h;e[0]=u+v*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=v+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*f,d=c*h,p=l*f,v=l*h;e[0]=u-v*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=v-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*f,d=a*h,p=o*f,v=o*h;e[0]=c*f,e[4]=p*l-d,e[8]=u*l+v,e[1]=c*h,e[5]=v*l+u,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,d=a*l,p=o*c,v=o*l;e[0]=c*f,e[4]=v-u*h,e[8]=p*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-l*f,e[6]=d*h+p,e[10]=u-v*h}else if(t.order==="XZY"){const u=a*c,d=a*l,p=o*c,v=o*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+v,e[5]=a*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jd,t,Qd)}lookAt(t,e,i){const s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Ai.crossVectors(i,En),Ai.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ai.crossVectors(i,En)),Ai.normalize(),aa.crossVectors(En,Ai),s[0]=Ai.x,s[4]=aa.x,s[8]=En.x,s[1]=Ai.y,s[5]=aa.y,s[9]=En.y,s[2]=Ai.z,s[6]=aa.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],h=i[5],u=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],_=i[3],S=i[7],y=i[11],L=i[15],N=s[0],H=s[4],G=s[8],w=s[12],E=s[1],x=s[5],M=s[9],T=s[13],R=s[2],D=s[6],O=s[10],K=s[14],W=s[3],k=s[7],it=s[11],bt=s[15];return r[0]=a*N+o*E+c*R+l*W,r[4]=a*H+o*x+c*D+l*k,r[8]=a*G+o*M+c*O+l*it,r[12]=a*w+o*T+c*K+l*bt,r[1]=f*N+h*E+u*R+d*W,r[5]=f*H+h*x+u*D+d*k,r[9]=f*G+h*M+u*O+d*it,r[13]=f*w+h*T+u*K+d*bt,r[2]=p*N+v*E+g*R+m*W,r[6]=p*H+v*x+g*D+m*k,r[10]=p*G+v*M+g*O+m*it,r[14]=p*w+v*T+g*K+m*bt,r[3]=_*N+S*E+y*R+L*W,r[7]=_*H+S*x+y*D+L*k,r[11]=_*G+S*M+y*O+L*it,r[15]=_*w+S*T+y*K+L*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*c*h-s*l*h-r*o*u+i*l*u+s*o*d-i*c*d)+v*(+e*c*d-e*l*u+r*a*u-s*a*d+s*l*f-r*c*f)+g*(+e*l*h-e*o*d-r*a*h+i*a*d+r*o*f-i*l*f)+m*(-s*o*f-e*c*h+e*o*u+s*a*h-i*a*u+i*c*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=h*g*l-v*u*l+v*c*d-o*g*d-h*c*m+o*u*m,S=p*u*l-f*g*l-p*c*d+a*g*d+f*c*m-a*u*m,y=f*v*l-p*h*l+p*o*d-a*v*d-f*o*m+a*h*m,L=p*h*c-f*v*c-p*o*u+a*v*u+f*o*g-a*h*g,N=e*_+i*S+s*y+r*L;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/N;return t[0]=_*H,t[1]=(v*u*r-h*g*r-v*s*d+i*g*d+h*s*m-i*u*m)*H,t[2]=(o*g*r-v*c*r+v*s*l-i*g*l-o*s*m+i*c*m)*H,t[3]=(h*c*r-o*u*r-h*s*l+i*u*l+o*s*d-i*c*d)*H,t[4]=S*H,t[5]=(f*g*r-p*u*r+p*s*d-e*g*d-f*s*m+e*u*m)*H,t[6]=(p*c*r-a*g*r-p*s*l+e*g*l+a*s*m-e*c*m)*H,t[7]=(a*u*r-f*c*r+f*s*l-e*u*l-a*s*d+e*c*d)*H,t[8]=y*H,t[9]=(p*h*r-f*v*r-p*i*d+e*v*d+f*i*m-e*h*m)*H,t[10]=(a*v*r-p*o*r+p*i*l-e*v*l-a*i*m+e*o*m)*H,t[11]=(f*o*r-a*h*r-f*i*l+e*h*l+a*i*d-e*o*d)*H,t[12]=L*H,t[13]=(f*v*s-p*h*s+p*i*u-e*v*u-f*i*g+e*h*g)*H,t[14]=(p*o*s-a*v*s-p*i*c+e*v*c+a*i*g-e*o*g)*H,t[15]=(a*h*s-f*o*s+f*i*c-e*h*c-a*i*u+e*o*u)*H,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,f=a+a,h=o+o,u=r*l,d=r*f,p=r*h,v=a*f,g=a*h,m=o*h,_=c*l,S=c*f,y=c*h,L=i.x,N=i.y,H=i.z;return s[0]=(1-(v+m))*L,s[1]=(d+y)*L,s[2]=(p-S)*L,s[3]=0,s[4]=(d-y)*N,s[5]=(1-(u+m))*N,s[6]=(g+_)*N,s[7]=0,s[8]=(p+S)*H,s[9]=(g-_)*H,s[10]=(1-(u+v))*H,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=As.set(s[0],s[1],s[2]).length();const a=As.set(s[4],s[5],s[6]).length(),o=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);const l=1/r,f=1/a,h=1/o;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=f,Gn.elements[5]*=f,Gn.elements[6]*=f,Gn.elements[8]*=h,Gn.elements[9]*=h,Gn.elements[10]*=h,e.setFromRotationMatrix(Gn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ii,c=!1){const l=this.elements,f=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let p,v;if(c)p=r/(a-r),v=a*r/(a-r);else if(o===ii)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ja)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ii,c=!1){const l=this.elements,f=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s);let p,v;if(c)p=1/(a-r),v=a/(a-r);else if(o===ii)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ja)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const As=new J,Gn=new de,Jd=new J(0,0,0),Qd=new J(1,1,1),Ai=new J,aa=new J,En=new J,hf=new de,uf=new Vi;class Mn{constructor(t=0,e=0,i=0,s=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uf.setFromEuler(this),this.setFromQuaternion(uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Bh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tp=0;const df=new J,Rs=new Vi,fi=new de,oa=new J,ar=new J,ep=new J,np=new Vi,pf=new J(1,0,0),mf=new J(0,1,0),gf=new J(0,0,1),xf={type:"added"},ip={type:"removed"},Cs={type:"childadded",child:null},Po={type:"childremoved",child:null};class ke extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new J,e=new Mn,i=new Vi,s=new J(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ne}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(pf,t)}rotateY(t){return this.rotateOnAxis(mf,t)}rotateZ(t){return this.rotateOnAxis(gf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pf,t)}translateY(t){return this.translateOnAxis(mf,t)}translateZ(t){return this.translateOnAxis(gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oa.copy(t):oa.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(ar,oa,this.up):fi.lookAt(oa,ar,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(fi),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xf),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),Po.child=t,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xf),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){const c=[];for(const l in o){const f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ke.DEFAULT_UP=new J(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new J,hi=new J,Io=new J,ui=new J,Ps=new J,Is=new J,vf=new J,Lo=new J,Do=new J,Uo=new J,No=new Fe,zo=new Fe,Oo=new Fe;class Xn{constructor(t=new J,e=new J,i=new J){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vn.subVectors(t,e),s.cross(Vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vn.subVectors(s,e),hi.subVectors(i,e),Io.subVectors(t,e);const a=Vn.dot(Vn),o=Vn.dot(hi),c=Vn.dot(Io),l=hi.dot(hi),f=hi.dot(Io),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,d=(l*c-o*f)*u,p=(a*f-o*c)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(a,ui.y),c.addScaledVector(o,ui.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return No.setScalar(0),zo.setScalar(0),Oo.setScalar(0),No.fromBufferAttribute(t,e),zo.fromBufferAttribute(t,i),Oo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(No,r.x),a.addScaledVector(zo,r.y),a.addScaledVector(Oo,r.z),a}static isFrontFacing(t,e,i,s){return Vn.subVectors(i,e),hi.subVectors(t,e),Vn.cross(hi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Vn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Xn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Ps.subVectors(s,i),Is.subVectors(r,i),Lo.subVectors(t,i);const c=Ps.dot(Lo),l=Is.dot(Lo);if(c<=0&&l<=0)return e.copy(i);Do.subVectors(t,s);const f=Ps.dot(Do),h=Is.dot(Do);if(f>=0&&h<=f)return e.copy(s);const u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(i).addScaledVector(Ps,a);Uo.subVectors(t,r);const d=Ps.dot(Uo),p=Is.dot(Uo);if(p>=0&&d<=p)return e.copy(r);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(Is,o);const g=f*p-d*h;if(g<=0&&h-f>=0&&d-p>=0)return vf.subVectors(r,s),o=(h-f)/(h-f+(d-p)),e.copy(s).addScaledVector(vf,o);const m=1/(g+v+u);return a=v*m,o=u*m,e.copy(i).addScaledVector(Ps,a).addScaledVector(Is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},ca={h:0,s:0,l:0};function Fo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=Gd(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Fo(a,r,t+1/3),this.g=Fo(a,r,t),this.b=Fo(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){const i=Hh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return xe.workingToColorSpace(cn.copy(this),t),Math.round(oe(cn.r*255,0,255))*65536+Math.round(oe(cn.g*255,0,255))*256+Math.round(oe(cn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(cn.copy(this),e);const i=cn.r,s=cn.g,r=cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const f=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=f<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=vn){xe.workingToColorSpace(cn.copy(this),t);const e=cn.r,i=cn.g,s=cn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(ca);const i=bo(Ri.h,ca.h,e),s=bo(Ri.s,ca.s,e),r=bo(Ri.l,ca.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Wt;Wt.NAMES=Hh;let sp=0;class vs extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Bs,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hc&&(i.blendSrc=this.blendSrc),this.blendDst!==uc&&(i.blendDst=this.blendDst),this.blendEquation!==is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class rn extends vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new J,la=new Nt;let rp=0;class Re{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=rf,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ir(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ir(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ir(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ir(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ir(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),i=xn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),i=xn(i,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),i=xn(i,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rf&&(t.usage=this.usage),t}}class Gh extends Re{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Vh extends Re{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class me extends Re{constructor(t,e,i){super(new Float32Array(t),e,i)}}let ap=0;const Nn=new de,ko=new ke,Ls=new J,wn=new Wi,or=new Wi,Ke=new J;class Ie extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Oh(t)?Vh:Gh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,i){return Nn.makeTranslation(t,e,i),this.applyMatrix4(Nn),this}scale(t,e,i){return Nn.makeScale(t,e,i),this.applyMatrix4(Nn),this}lookAt(t){return ko.lookAt(t),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){const i=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(wn.min,or.min),wn.expandByPoint(Ke),Ke.addVectors(wn.max,or.max),wn.expandByPoint(Ke)):(wn.expandByPoint(or.min),wn.expandByPoint(or.max))}wn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ke));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Ke.fromBufferAttribute(o,l),c&&(Ls.fromBufferAttribute(t,l),Ke.add(Ls)),s=Math.max(s,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let G=0;G<i.count;G++)o[G]=new J,c[G]=new J;const l=new J,f=new J,h=new J,u=new Nt,d=new Nt,p=new Nt,v=new J,g=new J;function m(G,w,E){l.fromBufferAttribute(i,G),f.fromBufferAttribute(i,w),h.fromBufferAttribute(i,E),u.fromBufferAttribute(r,G),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,E),f.sub(l),h.sub(l),d.sub(u),p.sub(u);const x=1/(d.x*p.y-p.x*d.y);isFinite(x)&&(v.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(x),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(x),o[G].add(v),o[w].add(v),o[E].add(v),c[G].add(g),c[w].add(g),c[E].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let G=0,w=_.length;G<w;++G){const E=_[G],x=E.start,M=E.count;for(let T=x,R=x+M;T<R;T+=3)m(t.getX(T+0),t.getX(T+1),t.getX(T+2))}const S=new J,y=new J,L=new J,N=new J;function H(G){L.fromBufferAttribute(s,G),N.copy(L);const w=o[G];S.copy(w),S.sub(L.multiplyScalar(L.dot(w))).normalize(),y.crossVectors(N,w);const x=y.dot(c[G])<0?-1:1;a.setXYZW(G,S.x,S.y,S.z,x)}for(let G=0,w=_.length;G<w;++G){const E=_[G],x=E.start,M=E.count;for(let T=x,R=x+M;T<R;T+=3)H(t.getX(T+0)),H(t.getX(T+1)),H(t.getX(T+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const s=new J,r=new J,a=new J,o=new J,c=new J,l=new J,f=new J,h=new J;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(f),c.add(f),l.add(f),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,c){const l=o.array,f=o.itemSize,h=o.normalized,u=new l.constructor(c.length*f);let d=0,p=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*f;for(let m=0;m<f;m++)u[p++]=l[d++]}return new Re(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,i);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let f=0,h=l.length;f<h;f++){const u=l[f],d=t(u,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){const d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(e))}const r=t.morphAttributes;for(const l in r){const f=[],h=r[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,f=a.length;l<f;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _f=new de,Ki=new kh,fa=new xs,bf=new J,ha=new J,ua=new J,da=new J,Bo=new J,pa=new J,Mf=new J,ma=new J;class se extends ke{constructor(t=new Ie,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){pa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=o[c],h=r[c];f!==0&&(Bo.fromBufferAttribute(h,t),a?pa.addScaledVector(Bo,f):pa.addScaledVector(Bo.sub(e),f))}e.add(pa)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(fa.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(fa,bf)===null||Ki.origin.distanceToSquared(bf)>(t.far-t.near)**2))&&(_f.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(_f),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,L=S;y<L;y+=3){const N=o.getX(y),H=o.getX(y+1),G=o.getX(y+2);s=ga(this,m,t,i,l,f,h,N,H,G),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const _=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);s=ga(this,a,t,i,l,f,h,_,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,L=S;y<L;y+=3){const N=y,H=y+1,G=y+2;s=ga(this,m,t,i,l,f,h,N,H,G),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const _=g,S=g+1,y=g+2;s=ga(this,a,t,i,l,f,h,_,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function op(n,t,e,i,s,r,a,o){let c;if(t.side===pn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Hi,o),c===null)return null;ma.copy(o),ma.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ma);return l<e.near||l>e.far?null:{distance:l,point:ma.clone(),object:n}}function ga(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,ha),n.getVertexPosition(c,ua),n.getVertexPosition(l,da);const f=op(n,t,e,i,ha,ua,da,Mf);if(f){const h=new J;Xn.getBarycoord(Mf,ha,ua,da,h),s&&(f.uv=Xn.getInterpolatedAttribute(s,o,c,l,h,new Nt)),r&&(f.uv1=Xn.getInterpolatedAttribute(r,o,c,l,h,new Nt)),a&&(f.normal=Xn.getInterpolatedAttribute(a,o,c,l,h,new J),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new J,materialIndex:0};Xn.getNormal(ha,ua,da,u.normal),f.face=u,f.barycoord=h}return f}class Cn extends Ie{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],f=[],h=[];let u=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(h,2));function p(v,g,m,_,S,y,L,N,H,G,w){const E=y/H,x=L/G,M=y/2,T=L/2,R=N/2,D=H+1,O=G+1;let K=0,W=0;const k=new J;for(let it=0;it<O;it++){const bt=it*x-T;for(let wt=0;wt<D;wt++){const kt=wt*E-M;k[v]=kt*_,k[g]=bt*S,k[m]=R,l.push(k.x,k.y,k.z),k[v]=0,k[g]=0,k[m]=N>0?1:-1,f.push(k.x,k.y,k.z),h.push(wt/H),h.push(1-it/G),K+=1}}for(let it=0;it<G;it++)for(let bt=0;bt<H;bt++){const wt=u+bt+D*it,kt=u+bt+D*(it+1),Kt=u+(bt+1)+D*(it+1),jt=u+(bt+1)+D*it;c.push(wt,kt,jt),c.push(kt,Kt,jt),W+=6}o.addGroup(d,W,w),d+=W,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ys(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function un(n){const t={};for(let e=0;e<n.length;e++){const i=Ys(n[e]);for(const s in i)t[s]=i[s]}return t}function cp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Wh(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const lp={clone:Ys,merge:un};var fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Xh extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new J,yf=new Nt,Sf=new Nt;class zn extends Xh{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=jc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jc*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,yf,Sf),e.subVectors(Sf,yf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_o*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ds=-90,Us=1;class up extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new zn(Ds,Us,t,e);s.layers=this.layers,this.add(s);const r=new zn(Ds,Us,t,e);r.layers=this.layers,this.add(r);const a=new zn(Ds,Us,t,e);a.layers=this.layers,this.add(a);const o=new zn(Ds,Us,t,e);o.layers=this.layers,this.add(o);const c=new zn(Ds,Us,t,e);c.layers=this.layers,this.add(c);const l=new zn(Ds,Us,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class qh extends sn{constructor(t=[],e=Ws,i,s,r,a,o,c,l,f){super(t,e,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class dp extends ds{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new qh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Ni});r.uniforms.tEquirect.value=e;const a=new se(s,r),o=e.minFilter;return e.minFilter===os&&(e.minFilter=ei),new up(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class _e extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pp={type:"move"};class Ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new _e;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Al{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=i}clone(){return new Al(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class mp extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class gp extends sn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Rn,f=Rn,h,u){super(null,a,o,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ef extends Re{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ns=new de,wf=new de,xa=[],Tf=new Wi,xp=new de,cr=new se,lr=new xs;class Oi extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ef(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,xp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ns),Tf.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Tf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ns),lr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(i),t.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),wf.multiplyMatrices(i,Ns),cr.matrixWorld=wf,cr.raycast(t,xa);for(let a=0,o=xa.length;a<o;a++){const c=xa[a];c.instanceId=r,c.object=this,e.push(c)}xa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ef(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new gp(new Float32Array(s*this.count),s,this.count,Ml,ni));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Go=new J,vp=new J,_p=new ne;class Qi{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Go.subVectors(i,e).cross(vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Go),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||_p.getNormalMatrix(t),s=this.coplanarPoint(Go).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zi=new xs,bp=new Nt(.5,.5),va=new J;class Rl{constructor(t=new Qi,e=new Qi,i=new Qi,s=new Qi,r=new Qi,a=new Qi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],h=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],S=r[13],y=r[14],L=r[15];if(s[0].setComponents(l-a,d-f,m-p,L-_).normalize(),s[1].setComponents(l+a,d+f,m+p,L+_).normalize(),s[2].setComponents(l+o,d+h,m+v,L+S).normalize(),s[3].setComponents(l-o,d-h,m-v,L-S).normalize(),i)s[4].setComponents(c,u,g,y).normalize(),s[5].setComponents(l-c,d-u,m-g,L-y).normalize();else if(s[4].setComponents(l-c,d-u,m-g,L-y).normalize(),e===ii)s[5].setComponents(l+c,d+u,m+g,L+y).normalize();else if(e===Ja)s[5].setComponents(c,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);const e=bp.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Mp extends vs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Af=new de,Jc=new kh,_a=new xs,ba=new J;class Yh extends ke{constructor(t=new Ie,e=new Mp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;Af.copy(s).invert(),Jc.copy(t.ray).applyMatrix4(Af);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){const u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=u,v=d;p<v;p++){const g=l.getX(p);ba.fromBufferAttribute(h,g),Rf(ba,g,c,s,t,e,this)}}else{const u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=u,v=d;p<v;p++)ba.fromBufferAttribute(h,p),Rf(ba,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Rf(n,t,e,i,s,r,a){const o=Jc.distanceSqToPoint(n);if(o<e){const c=new J;Jc.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class yp extends sn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $h extends sn{constructor(t,e,i=us,s,r,a,o=Rn,c=Rn,l,f=Lr,h=1){if(f!==Lr&&f!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Kh extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Cl extends Ie{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],f=e/2,h=Math.PI/2*t,u=e,d=2*h+u,p=i*2+r,v=s+1,g=new J,m=new J;for(let _=0;_<=p;_++){let S=0,y=0,L=0,N=0;if(_<=i){const w=_/i,E=w*Math.PI/2;y=-f-t*Math.cos(E),L=t*Math.sin(E),N=-t*Math.cos(E),S=w*h}else if(_<=i+r){const w=(_-i)/r;y=-f+w*e,L=t,N=0,S=h+w*u}else{const w=(_-i-r)/i,E=w*Math.PI/2;y=f+t*Math.sin(E),L=t*Math.cos(E),N=t*Math.sin(E),S=h+u+w*h}const H=Math.max(0,Math.min(1,S/d));let G=0;_===0?G=.5/s:_===p&&(G=-.5/s);for(let w=0;w<=s;w++){const E=w/s,x=E*Math.PI*2,M=Math.sin(x),T=Math.cos(x);m.x=-L*T,m.y=y,m.z=L*M,o.push(m.x,m.y,m.z),g.set(-L*T,N,L*M),g.normalize(),c.push(g.x,g.y,g.z),l.push(E+G,H)}if(_>0){const w=(_-1)*v;for(let E=0;E<s;E++){const x=w+E,M=w+E+1,T=_*v+E,R=_*v+E+1;a.push(x,M,T),a.push(M,R,T)}}}this.setIndex(a),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Pl extends Ie{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new J,f=new Nt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const d=i+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(o,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ue extends Ie{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],u=[],d=[];let p=0;const v=[],g=i/2;let m=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new me(h,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(d,2));function _(){const y=new J,L=new J;let N=0;const H=(e-t)/i;for(let G=0;G<=r;G++){const w=[],E=G/r,x=E*(e-t)+t;for(let M=0;M<=s;M++){const T=M/s,R=T*c+o,D=Math.sin(R),O=Math.cos(R);L.x=x*D,L.y=-E*i+g,L.z=x*O,h.push(L.x,L.y,L.z),y.set(D,H,O).normalize(),u.push(y.x,y.y,y.z),d.push(T,1-E),w.push(p++)}v.push(w)}for(let G=0;G<s;G++)for(let w=0;w<r;w++){const E=v[w][G],x=v[w+1][G],M=v[w+1][G+1],T=v[w][G+1];(t>0||w!==0)&&(f.push(E,x,T),N+=3),(e>0||w!==r-1)&&(f.push(x,M,T),N+=3)}l.addGroup(m,N,0),m+=N}function S(y){const L=p,N=new Nt,H=new J;let G=0;const w=y===!0?t:e,E=y===!0?1:-1;for(let M=1;M<=s;M++)h.push(0,g*E,0),u.push(0,E,0),d.push(.5,.5),p++;const x=p;for(let M=0;M<=s;M++){const R=M/s*c+o,D=Math.cos(R),O=Math.sin(R);H.x=w*O,H.y=g*E,H.z=w*D,h.push(H.x,H.y,H.z),u.push(0,E,0),N.x=D*.5+.5,N.y=O*.5*E+.5,d.push(N.x,N.y),p++}for(let M=0;M<s;M++){const T=L+M,R=x+M;y===!0?f.push(R,R+1,T):f.push(R+1,R,T),G+=3}l.addGroup(m,G,y===!0?1:2),m+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bn extends ue{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new bn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class co extends Ie{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),l(i),f(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const S=new J,y=new J,L=new J;for(let N=0;N<e.length;N+=3)d(e[N+0],S),d(e[N+1],y),d(e[N+2],L),c(S,y,L,_)}function c(_,S,y,L){const N=L+1,H=[];for(let G=0;G<=N;G++){H[G]=[];const w=_.clone().lerp(y,G/N),E=S.clone().lerp(y,G/N),x=N-G;for(let M=0;M<=x;M++)M===0&&G===N?H[G][M]=w:H[G][M]=w.clone().lerp(E,M/x)}for(let G=0;G<N;G++)for(let w=0;w<2*(N-G)-1;w++){const E=Math.floor(w/2);w%2===0?(u(H[G][E+1]),u(H[G+1][E]),u(H[G][E])):(u(H[G][E+1]),u(H[G+1][E+1]),u(H[G+1][E]))}}function l(_){const S=new J;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(_),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function f(){const _=new J;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];const y=g(_)/2/Math.PI+.5,L=m(_)/Math.PI+.5;a.push(y,1-L)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){const S=a[_+0],y=a[_+2],L=a[_+4],N=Math.max(S,y,L),H=Math.min(S,y,L);N>.9&&H<.1&&(S<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),L<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,S){const y=_*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function p(){const _=new J,S=new J,y=new J,L=new J,N=new Nt,H=new Nt,G=new Nt;for(let w=0,E=0;w<r.length;w+=9,E+=6){_.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),N.set(a[E+0],a[E+1]),H.set(a[E+2],a[E+3]),G.set(a[E+4],a[E+5]),L.copy(_).add(S).add(y).divideScalar(3);const x=g(L);v(N,E+0,_,x),v(H,E+2,S,x),v(G,E+4,y,x)}}function v(_,S,y,L){L<0&&_.x===1&&(a[S]=_.x-1),y.x===0&&y.z===0&&(a[S]=L/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new co(t.vertices,t.indices,t.radius,t.details)}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const f=i[s],u=i[s+1]-f,d=(a-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Nt:new J);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new J,s=[],r=[],a=[],o=new J,c=new de;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new J)}r[0]=new J,a[0]=new J;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Il extends oi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Nt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*f-d*h+this.aX,l=u*h+d*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Sp extends Il{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ll(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,f,h){let u=(a-r)/l-(o-r)/(l+f)+(o-a)/f,d=(o-a)/f-(c-a)/(f+h)+(c-o)/h;u*=f,d*=f,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const Ma=new J,Vo=new Ll,Wo=new Ll,Xo=new Ll;class Ep extends oi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new J){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,f;this.closed||o>0?l=s[(o-1)%r]:(Ma.subVectors(s[0],s[1]).add(s[0]),l=Ma);const h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Vo.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,p,v,g),Wo.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,p,v,g),Xo.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,p,v,g)}else this.curveType==="catmullrom"&&(Vo.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),Wo.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),Xo.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return i.set(Vo.calc(c),Wo.calc(c),Xo.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Cf(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function wp(n,t){const e=1-n;return e*e*t}function Tp(n,t){return 2*(1-n)*n*t}function Ap(n,t){return n*n*t}function Mr(n,t,e,i){return wp(n,t)+Tp(n,e)+Ap(n,i)}function Rp(n,t){const e=1-n;return e*e*e*t}function Cp(n,t){const e=1-n;return 3*e*e*n*t}function Pp(n,t){return 3*(1-n)*n*n*t}function Ip(n,t){return n*n*n*t}function yr(n,t,e,i,s){return Rp(n,t)+Cp(n,e)+Pp(n,i)+Ip(n,s)}class Zh extends oi{constructor(t=new Nt,e=new Nt,i=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Nt){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Lp extends oi{constructor(t=new J,e=new J,i=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new J){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y),yr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class jh extends oi{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dp extends oi{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jh extends oi{constructor(t=new Nt,e=new Nt,i=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Nt){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Up extends oi{constructor(t=new J,e=new J,i=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new J){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y),Mr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qh extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Cf(o,c.x,l.x,f.x,h.x),Cf(o,c.y,l.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}}var Qc=Object.freeze({__proto__:null,ArcCurve:Sp,CatmullRomCurve3:Ep,CubicBezierCurve:Zh,CubicBezierCurve3:Lp,EllipseCurve:Il,LineCurve:jh,LineCurve3:Dp,QuadraticBezierCurve:Jh,QuadraticBezierCurve3:Up,SplineCurve:Qh});class Np extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const f=c[l];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Qc[s.type]().fromJSON(s))}return this}}class Pf extends Np{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new jh(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Jh(this.currentPoint.clone(),new Nt(t,e),new Nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){const o=new Zh(this.currentPoint.clone(),new Nt(t,e),new Nt(i,s),new Nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Qh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){const l=new Il(t,e,i,s,r,a,o,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class tu extends Pf{constructor(t){super(t),this.uuid=Js(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Pf().fromJSON(s))}return this}}function zp(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=eu(n,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Hp(n,t,r,e)),n.length>80*e){o=1/0,c=1/0;let f=-1/0,h=-1/0;for(let u=e;u<s;u+=e){const d=n[u],p=n[u+1];d<o&&(o=d),p<c&&(c=p),d>f&&(f=d),p>h&&(h=p)}l=Math.max(f-o,h-c),l=l!==0?32767/l:0}return zr(r,a,e,o,c,l,0),a}function eu(n,t,e,i,s){let r;if(s===Jp(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=If(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=If(a/i|0,n[a],n[a+1],r);return r&&$s(r,r.next)&&(Fr(r),r=r.next),r}function ps(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&($s(e,e.next)||ze(e.prev,e,e.next)===0)){if(Fr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function zr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&qp(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?Fp(n,i,s,r):Op(n)){t.push(c.i,n.i,l.i),Fr(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=kp(ps(n),t),zr(n,t,e,i,s,r,2)):a===2&&Bp(n,t,e,i,s,r):zr(ps(n),t,e,i,s,r,1);break}}}function Op(n){const t=n.prev,e=n,i=n.next;if(ze(t,e,i)>=0)return!1;const s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,f=Math.min(s,r,a),h=Math.min(o,c,l),u=Math.max(s,r,a),d=Math.max(o,c,l);let p=i.next;for(;p!==t;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&pr(s,o,r,c,a,l,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Fp(n,t,e,i){const s=n.prev,r=n,a=n.next;if(ze(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,f=s.y,h=r.y,u=a.y,d=Math.min(o,c,l),p=Math.min(f,h,u),v=Math.max(o,c,l),g=Math.max(f,h,u),m=tl(d,p,t,e,i),_=tl(v,g,t,e,i);let S=n.prevZ,y=n.nextZ;for(;S&&S.z>=m&&y&&y.z<=_;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&pr(o,f,c,h,l,u,S.x,S.y)&&ze(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&pr(o,f,c,h,l,u,y.x,y.y)&&ze(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&pr(o,f,c,h,l,u,S.x,S.y)&&ze(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&pr(o,f,c,h,l,u,y.x,y.y)&&ze(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function kp(n,t){let e=n;do{const i=e.prev,s=e.next.next;!$s(i,s)&&iu(i,e,e.next,s)&&Or(i,s)&&Or(s,i)&&(t.push(i.i,e.i,s.i),Fr(e),Fr(e.next),e=n=s),e=e.next}while(e!==n);return ps(e)}function Bp(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kp(a,o)){let c=su(a,o);a=ps(a,a.next),c=ps(c,c.next),zr(a,t,e,i,s,r,0),zr(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Hp(n,t,e,i){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=eu(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push($p(l))}s.sort(Gp);for(let r=0;r<s.length;r++)e=Vp(s[r],e);return e}function Gp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Vp(n,t){const e=Wp(n,t);if(!e)return t;const i=su(e,n);return ps(i,i.next),ps(e,e.next)}function Wp(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,a;if($s(n,e))return e;do{if($s(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let f=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&nu(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const h=Math.abs(s-e.y)/(i-e.x);Or(e,n)&&(h<f||h===f&&(e.x>a.x||e.x===a.x&&Xp(a,e)))&&(a=e,f=h)}e=e.next}while(e!==o);return a}function Xp(n,t){return ze(n.prev,n,t.prev)<0&&ze(t.next,n,n.next)<0}function qp(n,t,e,i){let s=n;do s.z===0&&(s.z=tl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Yp(s)}function Yp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function tl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function $p(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function nu(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function pr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&nu(n,t,e,i,s,r,a,o)}function Kp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Zp(n,t)&&(Or(n,t)&&Or(t,n)&&jp(n,t)&&(ze(n.prev,n,t.prev)||ze(n,t.prev,t))||$s(n,t)&&ze(n.prev,n,n.next)>0&&ze(t.prev,t,t.next)>0)}function ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function $s(n,t){return n.x===t.x&&n.y===t.y}function iu(n,t,e,i){const s=Sa(ze(n,t,e)),r=Sa(ze(n,t,i)),a=Sa(ze(e,i,n)),o=Sa(ze(e,i,t));return!!(s!==r&&a!==o||s===0&&ya(n,e,t)||r===0&&ya(n,i,t)||a===0&&ya(e,n,i)||o===0&&ya(e,t,i))}function ya(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Sa(n){return n>0?1:n<0?-1:0}function Zp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&iu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Or(n,t){return ze(n.prev,n,n.next)<0?ze(n,t,n.next)>=0&&ze(n,n.prev,t)>=0:ze(n,t,n.prev)<0||ze(n,n.next,t)<0}function jp(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function su(n,t){const e=el(n.i,n.x,n.y),i=el(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function If(n,t,e,i){const s=el(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Fr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function el(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jp(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Qp{static triangulate(t,e,i=2){return zp(t,e,i)}}class _i{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return _i.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Lf(t),Df(i,t);let a=t.length;e.forEach(Lf);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Df(i,e[c]);const o=Qp.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Lf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Df(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Dl extends Ie{constructor(t=new tu([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:t0;let S,y=!1,L,N,H,G;m&&(S=m.getSpacedPoints(f),y=!0,u=!1,L=m.computeFrenetFrames(f,!1),N=new J,H=new J,G=new J),u||(g=0,d=0,p=0,v=0);const w=o.extractPoints(l);let E=w.shape;const x=w.holes;if(!_i.isClockWise(E)){E=E.reverse();for(let Z=0,Y=x.length;Z<Y;Z++){const Q=x[Z];_i.isClockWise(Q)&&(x[Z]=Q.reverse())}}function T(Z){const Q=10000000000000001e-36;let ot=Z[0];for(let Mt=1;Mt<=Z.length;Mt++){const lt=Mt%Z.length,C=Z[lt],ft=C.x-ot.x,nt=C.y-ot.y,A=ft*ft+nt*nt,b=Math.max(Math.abs(C.x),Math.abs(C.y),Math.abs(ot.x),Math.abs(ot.y)),V=Q*b*b;if(A<=V){Z.splice(lt,1),Mt--;continue}ot=C}}T(E),x.forEach(T);const R=x.length,D=E;for(let Z=0;Z<R;Z++){const Y=x[Z];E=E.concat(Y)}function O(Z,Y,Q){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(Y,Q)}const K=E.length;function W(Z,Y,Q){let ot,Mt,lt;const C=Z.x-Y.x,ft=Z.y-Y.y,nt=Q.x-Z.x,A=Q.y-Z.y,b=C*C+ft*ft,V=C*A-ft*nt;if(Math.abs(V)>Number.EPSILON){const q=Math.sqrt(b),rt=Math.sqrt(nt*nt+A*A),et=Y.x-ft/q,vt=Y.y+C/q,dt=Q.x-A/rt,Et=Q.y+nt/rt,Rt=((dt-et)*A-(Et-vt)*nt)/(C*A-ft*nt);ot=et+C*Rt-Z.x,Mt=vt+ft*Rt-Z.y;const tt=ot*ot+Mt*Mt;if(tt<=2)return new Nt(ot,Mt);lt=Math.sqrt(tt/2)}else{let q=!1;C>Number.EPSILON?nt>Number.EPSILON&&(q=!0):C<-Number.EPSILON?nt<-Number.EPSILON&&(q=!0):Math.sign(ft)===Math.sign(A)&&(q=!0),q?(ot=-ft,Mt=C,lt=Math.sqrt(b)):(ot=C,Mt=ft,lt=Math.sqrt(b/2))}return new Nt(ot/lt,Mt/lt)}const k=[];for(let Z=0,Y=D.length,Q=Y-1,ot=Z+1;Z<Y;Z++,Q++,ot++)Q===Y&&(Q=0),ot===Y&&(ot=0),k[Z]=W(D[Z],D[Q],D[ot]);const it=[];let bt,wt=k.concat();for(let Z=0,Y=R;Z<Y;Z++){const Q=x[Z];bt=[];for(let ot=0,Mt=Q.length,lt=Mt-1,C=ot+1;ot<Mt;ot++,lt++,C++)lt===Mt&&(lt=0),C===Mt&&(C=0),bt[ot]=W(Q[ot],Q[lt],Q[C]);it.push(bt),wt=wt.concat(bt)}let kt;if(g===0)kt=_i.triangulateShape(D,x);else{const Z=[],Y=[];for(let Q=0;Q<g;Q++){const ot=Q/g,Mt=d*Math.cos(ot*Math.PI/2),lt=p*Math.sin(ot*Math.PI/2)+v;for(let C=0,ft=D.length;C<ft;C++){const nt=O(D[C],k[C],lt);X(nt.x,nt.y,-Mt),ot===0&&Z.push(nt)}for(let C=0,ft=R;C<ft;C++){const nt=x[C];bt=it[C];const A=[];for(let b=0,V=nt.length;b<V;b++){const q=O(nt[b],bt[b],lt);X(q.x,q.y,-Mt),ot===0&&A.push(q)}ot===0&&Y.push(A)}}kt=_i.triangulateShape(Z,Y)}const Kt=kt.length,jt=p+v;for(let Z=0;Z<K;Z++){const Y=u?O(E[Z],wt[Z],jt):E[Z];y?(H.copy(L.normals[0]).multiplyScalar(Y.x),N.copy(L.binormals[0]).multiplyScalar(Y.y),G.copy(S[0]).add(H).add(N),X(G.x,G.y,G.z)):X(Y.x,Y.y,0)}for(let Z=1;Z<=f;Z++)for(let Y=0;Y<K;Y++){const Q=u?O(E[Y],wt[Y],jt):E[Y];y?(H.copy(L.normals[Z]).multiplyScalar(Q.x),N.copy(L.binormals[Z]).multiplyScalar(Q.y),G.copy(S[Z]).add(H).add(N),X(G.x,G.y,G.z)):X(Q.x,Q.y,h/f*Z)}for(let Z=g-1;Z>=0;Z--){const Y=Z/g,Q=d*Math.cos(Y*Math.PI/2),ot=p*Math.sin(Y*Math.PI/2)+v;for(let Mt=0,lt=D.length;Mt<lt;Mt++){const C=O(D[Mt],k[Mt],ot);X(C.x,C.y,h+Q)}for(let Mt=0,lt=x.length;Mt<lt;Mt++){const C=x[Mt];bt=it[Mt];for(let ft=0,nt=C.length;ft<nt;ft++){const A=O(C[ft],bt[ft],ot);y?X(A.x,A.y+S[f-1].y,S[f-1].x+Q):X(A.x,A.y,h+Q)}}}U(),B();function U(){const Z=s.length/3;if(u){let Y=0,Q=K*Y;for(let ot=0;ot<Kt;ot++){const Mt=kt[ot];$(Mt[2]+Q,Mt[1]+Q,Mt[0]+Q)}Y=f+g*2,Q=K*Y;for(let ot=0;ot<Kt;ot++){const Mt=kt[ot];$(Mt[0]+Q,Mt[1]+Q,Mt[2]+Q)}}else{for(let Y=0;Y<Kt;Y++){const Q=kt[Y];$(Q[2],Q[1],Q[0])}for(let Y=0;Y<Kt;Y++){const Q=kt[Y];$(Q[0]+K*f,Q[1]+K*f,Q[2]+K*f)}}i.addGroup(Z,s.length/3-Z,0)}function B(){const Z=s.length/3;let Y=0;z(D,Y),Y+=D.length;for(let Q=0,ot=x.length;Q<ot;Q++){const Mt=x[Q];z(Mt,Y),Y+=Mt.length}i.addGroup(Z,s.length/3-Z,1)}function z(Z,Y){let Q=Z.length;for(;--Q>=0;){const ot=Q;let Mt=Q-1;Mt<0&&(Mt=Z.length-1);for(let lt=0,C=f+g*2;lt<C;lt++){const ft=K*lt,nt=K*(lt+1),A=Y+ot+ft,b=Y+Mt+ft,V=Y+Mt+nt,q=Y+ot+nt;st(A,b,V,q)}}}function X(Z,Y,Q){c.push(Z),c.push(Y),c.push(Q)}function $(Z,Y,Q){pt(Z),pt(Y),pt(Q);const ot=s.length/3,Mt=_.generateTopUV(i,s,ot-3,ot-2,ot-1);P(Mt[0]),P(Mt[1]),P(Mt[2])}function st(Z,Y,Q,ot){pt(Z),pt(Y),pt(ot),pt(Y),pt(Q),pt(ot);const Mt=s.length/3,lt=_.generateSideWallUV(i,s,Mt-6,Mt-3,Mt-2,Mt-1);P(lt[0]),P(lt[1]),P(lt[3]),P(lt[1]),P(lt[2]),P(lt[3])}function pt(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function P(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return e0(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qc[s.type]().fromJSON(s)),new Dl(i,t.options)}}const t0={generateTopUV:function(n,t,e,i,s){const r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],f=t[s*3+1];return[new Nt(r,a),new Nt(o,c),new Nt(l,f)]},generateSideWallUV:function(n,t,e,i,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],f=t[i*3+1],h=t[i*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-f)<Math.abs(a-l)?[new Nt(a,1-c),new Nt(l,1-h),new Nt(u,1-p),new Nt(v,1-m)]:[new Nt(o,1-c),new Nt(f,1-h),new Nt(d,1-p),new Nt(g,1-m)]}};function e0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ls extends co{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ls(t.radius,t.detail)}}class Wr extends co{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wr(t.radius,t.detail)}}class $n extends Ie{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,h=t/o,u=e/c,d=[],p=[],v=[],g=[];for(let m=0;m<f;m++){const _=m*u-a;for(let S=0;S<l;S++){const y=S*h-r;p.push(y,-_,0),v.push(0,0,1),g.push(S/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){const S=_+l*m,y=_+l*(m+1),L=_+1+l*(m+1),N=_+1+l*m;d.push(S,y,N),d.push(y,L,N)}this.setIndex(d),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.width,t.height,t.widthSegments,t.heightSegments)}}class Pe extends Ie{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const f=[],h=new J,u=new J,d=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){const _=[],S=m/i;let y=0;m===0&&a===0?y=.5/e:m===i&&c===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){const N=L/e;h.x=-t*Math.cos(s+N*r)*Math.sin(a+S*o),h.y=t*Math.cos(a+S*o),h.z=t*Math.sin(s+N*r)*Math.sin(a+S*o),p.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(N+y,1-S),_.push(l++)}f.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){const S=f[m][_+1],y=f[m][_],L=f[m+1][_],N=f[m+1][_+1];(m!==0||a>0)&&d.push(S,y,N),(m!==i-1||c<Math.PI)&&d.push(y,L,N)}this.setIndex(d),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class We extends Ie{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],c=[],l=[],f=new J,h=new J,u=new J;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){const v=p/s*r,g=d/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),o.push(h.x,h.y,h.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(p/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){const v=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,_=(s+1)*d+p;a.push(v,g,_),a.push(g,m,_)}this.setIndex(a),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ul extends vs{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Wt(16777215),this.specular=new Wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ln extends vs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class n0 extends vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class i0 extends vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const qo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class s0{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){const h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){const d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const r0=new s0;class Nl{constructor(t){this.manager=t!==void 0?t:r0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";const zs=new WeakMap;class a0 extends Nl{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=qo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=zs.get(a);h===void 0&&(h=[],zs.set(a,h)),h.push({onLoad:e,onError:s})}return a}const o=Ur("img");function c(){f(),e&&e(this);const h=zs.get(this)||[];for(let u=0;u<h.length;u++){const d=h[u];d.onLoad&&d.onLoad(this)}zs.delete(this),r.manager.itemEnd(t)}function l(h){f(),s&&s(h),qo.remove(`image:${t}`);const u=zs.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onError&&p.onError(h)}zs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qo.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class o0 extends Nl{constructor(t){super(t)}load(t,e,i,s){const r=new sn,a=new a0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class ru extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class c0 extends ru{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Yo=new de,Uf=new J,Nf=new J;class l0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rl,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uf),Nf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nf),e.updateMatrixWorld(),Yo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class au extends Xh{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class f0 extends l0{constructor(){super(new au(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class h0 extends ru{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new f0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class u0 extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function zf(n,t,e,i){const s=d0(i);switch(e){case Dh:return n*t;case Ml:return n*t/s.components*s.byteLength;case yl:return n*t/s.components*s.byteLength;case Nh:return n*t*2/s.components*s.byteLength;case Sl:return n*t*2/s.components*s.byteLength;case Uh:return n*t*3/s.components*s.byteLength;case qn:return n*t*4/s.components*s.byteLength;case El:return n*t*4/s.components*s.byteLength;case za:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fa:case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ec:case Tc:return Math.max(n,16)*Math.max(t,8)/4;case Sc:case wc:return Math.max(n,8)*Math.max(t,8)/2;case Ac:case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case zc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Yc:case $c:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Kc:case Zc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function d0(n){switch(n){case ri:case Ch:return{byteLength:1,components:1};case Pr:case Ph:case Vr:return{byteLength:2,components:1};case _l:case bl:return{byteLength:2,components:4};case us:case vl:case ni:return{byteLength:4,components:1};case Ih:case Lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xl);function ou(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function p0(n){const t=new WeakMap;function e(o,c){const l=o.array,f=o.usage,h=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const f=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,f);else{h.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<h.length;d++){const p=h[u],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,h[u]=v)}h.length=u+1;for(let d=0,p=h.length;d<p;d++){const v=h[d];n.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var m0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,k0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X0="gl_FragColor = linearToOutputTexel( gl_FragColor );",q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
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
#endif`,dm=`struct PhysicalMaterial {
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Em=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,Fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
}`,t1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e1=`#ifdef USE_SKINNING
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
#endif`,n1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i1=`#ifdef USE_SKINNING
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
#endif`,s1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c1=`#ifdef USE_TRANSMISSION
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
#endif`,l1=`#ifdef USE_TRANSMISSION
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const p1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m1=`uniform sampler2D t2D;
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`#include <common>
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
}`,M1=`#if DEPTH_PACKING == 3200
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
}`,y1=`#define DISTANCE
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
}`,S1=`#define DISTANCE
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`uniform float scale;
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
}`,A1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,C1=`uniform vec3 diffuse;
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
}`,P1=`#define LAMBERT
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
}`,I1=`#define LAMBERT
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
}`,L1=`#define MATCAP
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
}`,D1=`#define MATCAP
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
}`,U1=`#define NORMAL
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
}`,N1=`#define NORMAL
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
}`,z1=`#define PHONG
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
}`,O1=`#define PHONG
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
}`,F1=`#define STANDARD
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
}`,k1=`#define STANDARD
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
}`,B1=`#define TOON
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
}`,H1=`#define TOON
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
}`,G1=`uniform float size;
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
}`,V1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,X1=`uniform vec3 color;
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
}`,q1=`uniform float rotation;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:m0,alphahash_pars_fragment:g0,alphamap_fragment:x0,alphamap_pars_fragment:v0,alphatest_fragment:_0,alphatest_pars_fragment:b0,aomap_fragment:M0,aomap_pars_fragment:y0,batching_pars_vertex:S0,batching_vertex:E0,begin_vertex:w0,beginnormal_vertex:T0,bsdfs:A0,iridescence_fragment:R0,bumpmap_pars_fragment:C0,clipping_planes_fragment:P0,clipping_planes_pars_fragment:I0,clipping_planes_pars_vertex:L0,clipping_planes_vertex:D0,color_fragment:U0,color_pars_fragment:N0,color_pars_vertex:z0,color_vertex:O0,common:F0,cube_uv_reflection_fragment:k0,defaultnormal_vertex:B0,displacementmap_pars_vertex:H0,displacementmap_vertex:G0,emissivemap_fragment:V0,emissivemap_pars_fragment:W0,colorspace_fragment:X0,colorspace_pars_fragment:q0,envmap_fragment:Y0,envmap_common_pars_fragment:$0,envmap_pars_fragment:K0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:om,envmap_vertex:j0,fog_vertex:J0,fog_pars_vertex:Q0,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:am,lights_toon_fragment:cm,lights_toon_pars_fragment:lm,lights_phong_fragment:fm,lights_phong_pars_fragment:hm,lights_physical_fragment:um,lights_physical_pars_fragment:dm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:bm,map_fragment:Mm,map_pars_fragment:ym,map_particle_fragment:Sm,map_particle_pars_fragment:Em,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Tm,morphinstance_vertex:Am,morphcolor_vertex:Rm,morphnormal_vertex:Cm,morphtarget_pars_vertex:Pm,morphtarget_vertex:Im,normal_fragment_begin:Lm,normal_fragment_maps:Dm,normal_pars_fragment:Um,normal_pars_vertex:Nm,normal_vertex:zm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:Fm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:Hm,opaque_fragment:Gm,packing:Vm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:qm,dithering_pars_fragment:Ym,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Km,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:jm,shadowmap_vertex:Jm,shadowmask_pars_fragment:Qm,skinbase_vertex:t1,skinning_pars_vertex:e1,skinning_vertex:n1,skinnormal_vertex:i1,specularmap_fragment:s1,specularmap_pars_fragment:r1,tonemapping_fragment:a1,tonemapping_pars_fragment:o1,transmission_fragment:c1,transmission_pars_fragment:l1,uv_pars_fragment:f1,uv_pars_vertex:h1,uv_vertex:u1,worldpos_vertex:d1,background_vert:p1,background_frag:m1,backgroundCube_vert:g1,backgroundCube_frag:x1,cube_vert:v1,cube_frag:_1,depth_vert:b1,depth_frag:M1,distanceRGBA_vert:y1,distanceRGBA_frag:S1,equirect_vert:E1,equirect_frag:w1,linedashed_vert:T1,linedashed_frag:A1,meshbasic_vert:R1,meshbasic_frag:C1,meshlambert_vert:P1,meshlambert_frag:I1,meshmatcap_vert:L1,meshmatcap_frag:D1,meshnormal_vert:U1,meshnormal_frag:N1,meshphong_vert:z1,meshphong_frag:O1,meshphysical_vert:F1,meshphysical_frag:k1,meshtoon_vert:B1,meshtoon_frag:H1,points_vert:G1,points_frag:V1,shadow_vert:W1,shadow_frag:X1,sprite_vert:q1,sprite_frag:Y1},Ot={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},jn={basic:{uniforms:un([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:un([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:un([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:un([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:un([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:un([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:un([Ot.points,Ot.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:un([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:un([Ot.common,Ot.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:un([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:un([Ot.sprite,Ot.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:un([Ot.common,Ot.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:un([Ot.lights,Ot.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};jn.physical={uniforms:un([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Ea={r:0,b:0,g:0},ji=new Mn,$1=new de;function K1(n,t,e,i,s,r,a){const o=new Wt(0);let c=r===!0?0:1,l,f,h=null,u=0,d=null;function p(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function v(S){let y=!1;const L=p(S);L===null?m(o,c):L&&L.isColor&&(m(L,1),y=!0);const N=n.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,y){const L=p(y);L&&(L.isCubeTexture||L.mapping===oo)?(f===void 0&&(f=new se(new Cn(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Ys(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(N,H,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ji.copy(y.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),f.material.uniforms.envMap.value=L,f.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4($1.makeRotationFromEuler(ji)),f.material.toneMapped=xe.getTransfer(L.colorSpace)!==ye,(h!==L||u!==L.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=L,u=L.version,d=n.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new se(new $n(2,2),new kn({name:"BackgroundMaterial",uniforms:Ys(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xe.getTransfer(L.colorSpace)!==ye,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||u!==L.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=L,u=L.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,y){S.getRGB(Ea,Wh(n)),i.buffers.color.setClear(Ea.r,Ea.g,Ea.b,y,a)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),c=y,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,m(o,c)},render:v,addToRenderList:g,dispose:_}}function Z1(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,a=!1;function o(E,x,M,T,R){let D=!1;const O=h(T,M,x);r!==O&&(r=O,l(r.object)),D=d(E,T,M,R),D&&p(E,T,M,R),R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,y(E,x,M,T),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function f(E){return n.deleteVertexArray(E)}function h(E,x,M){const T=M.wireframe===!0;let R=i[E.id];R===void 0&&(R={},i[E.id]=R);let D=R[x.id];D===void 0&&(D={},R[x.id]=D);let O=D[T];return O===void 0&&(O=u(c()),D[T]=O),O}function u(E){const x=[],M=[],T=[];for(let R=0;R<e;R++)x[R]=0,M[R]=0,T[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:M,attributeDivisors:T,object:E,attributes:{},index:null}}function d(E,x,M,T){const R=r.attributes,D=x.attributes;let O=0;const K=M.getAttributes();for(const W in K)if(K[W].location>=0){const it=R[W];let bt=D[W];if(bt===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(bt=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(bt=E.instanceColor)),it===void 0||it.attribute!==bt||bt&&it.data!==bt.data)return!0;O++}return r.attributesNum!==O||r.index!==T}function p(E,x,M,T){const R={},D=x.attributes;let O=0;const K=M.getAttributes();for(const W in K)if(K[W].location>=0){let it=D[W];it===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(it=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(it=E.instanceColor));const bt={};bt.attribute=it,it&&it.data&&(bt.data=it.data),R[W]=bt,O++}r.attributes=R,r.attributesNum=O,r.index=T}function v(){const E=r.newAttributes;for(let x=0,M=E.length;x<M;x++)E[x]=0}function g(E){m(E,0)}function m(E,x){const M=r.newAttributes,T=r.enabledAttributes,R=r.attributeDivisors;M[E]=1,T[E]===0&&(n.enableVertexAttribArray(E),T[E]=1),R[E]!==x&&(n.vertexAttribDivisor(E,x),R[E]=x)}function _(){const E=r.newAttributes,x=r.enabledAttributes;for(let M=0,T=x.length;M<T;M++)x[M]!==E[M]&&(n.disableVertexAttribArray(M),x[M]=0)}function S(E,x,M,T,R,D,O){O===!0?n.vertexAttribIPointer(E,x,M,R,D):n.vertexAttribPointer(E,x,M,T,R,D)}function y(E,x,M,T){v();const R=T.attributes,D=M.getAttributes(),O=x.defaultAttributeValues;for(const K in D){const W=D[K];if(W.location>=0){let k=R[K];if(k===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(k=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(k=E.instanceColor)),k!==void 0){const it=k.normalized,bt=k.itemSize,wt=t.get(k);if(wt===void 0)continue;const kt=wt.buffer,Kt=wt.type,jt=wt.bytesPerElement,U=Kt===n.INT||Kt===n.UNSIGNED_INT||k.gpuType===vl;if(k.isInterleavedBufferAttribute){const B=k.data,z=B.stride,X=k.offset;if(B.isInstancedInterleavedBuffer){for(let $=0;$<W.locationSize;$++)m(W.location+$,B.meshPerAttribute);E.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let $=0;$<W.locationSize;$++)g(W.location+$);n.bindBuffer(n.ARRAY_BUFFER,kt);for(let $=0;$<W.locationSize;$++)S(W.location+$,bt/W.locationSize,Kt,it,z*jt,(X+bt/W.locationSize*$)*jt,U)}else{if(k.isInstancedBufferAttribute){for(let B=0;B<W.locationSize;B++)m(W.location+B,k.meshPerAttribute);E.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let B=0;B<W.locationSize;B++)g(W.location+B);n.bindBuffer(n.ARRAY_BUFFER,kt);for(let B=0;B<W.locationSize;B++)S(W.location+B,bt/W.locationSize,Kt,it,bt*jt,bt/W.locationSize*B*jt,U)}}else if(O!==void 0){const it=O[K];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(W.location,it);break;case 3:n.vertexAttrib3fv(W.location,it);break;case 4:n.vertexAttrib4fv(W.location,it);break;default:n.vertexAttrib1fv(W.location,it)}}}}_()}function L(){G();for(const E in i){const x=i[E];for(const M in x){const T=x[M];for(const R in T)f(T[R].object),delete T[R];delete x[M]}delete i[E]}}function N(E){if(i[E.id]===void 0)return;const x=i[E.id];for(const M in x){const T=x[M];for(const R in T)f(T[R].object),delete T[R];delete x[M]}delete i[E.id]}function H(E){for(const x in i){const M=i[x];if(M[E.id]===void 0)continue;const T=M[E.id];for(const R in T)f(T[R].object),delete T[R];delete M[E.id]}}function G(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:N,releaseStatesOfProgram:H,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function j1(n,t,e){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function a(l,f,h){h!==0&&(n.drawArraysInstanced(i,l,f,h),e.update(f,i,h))}function o(l,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,h);let d=0;for(let p=0;p<h;p++)d+=f[p];e.update(d,i,1)}function c(l,f,h,u){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)a(l[p],f[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,f,0,u,0,h);let p=0;for(let v=0;v<h;v++)p+=f[v]*u[v];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function J1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const H=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(H.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(H){return!(H!==qn&&i.convert(H)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(H){const G=H===Vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(H!==ri&&i.convert(H)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&H!==ni&&!G)}function c(H){if(H==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";H="mediump"}return H==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=p>0,N=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:L,maxSamples:N}}function Q1(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Qi,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?f(null):l();else{const _=r?0:i,S=_*4;let y=m.clippingState||null;c.value=y,y=f(p,u,S,d);for(let L=0;L!==S;++L)y[L]=e[L];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,d,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,y=d;S!==v;++S,y+=4)a.copy(h[S]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function tg(n){let t=new WeakMap;function e(a,o){return o===bc?a.mapping=Ws:o===Mc&&(a.mapping=Xs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===bc||o===Mc)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new dp(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Fs=4,Of=[.125,.215,.35,.446,.526,.582],ss=20,$o=new au,Ff=new Wt;let Ko=null,Zo=0,jo=0,Jo=!1;const ts=(1+Math.sqrt(5))/2,Os=1/ts,kf=[new J(-ts,Os,0),new J(ts,Os,0),new J(-Os,0,ts),new J(Os,0,ts),new J(0,ts,-Os),new J(0,ts,Os),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],eg=new J;class Bf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=eg}=r;Ko=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ko,Zo,jo),this._renderer.xr.enabled=Jo,t.scissorTest=!1,wa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ws||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ko=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:Vr,format:qn,colorSpace:qs,depthBuffer:!1},s=Hf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(r)),this._blurMaterial=ig(r,t,e)}return s}_compileMaterial(t){const e=new se(this._lodPlanes[0],t);this._renderer.compile(e,$o)}_sceneToCubeUV(t,e,i,s,r){const c=new zn(90,1,e,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ff),h.toneMapping=zi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new rn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),g=new se(new Cn,v);let m=!1;const _=t.background;_?_.isColor&&(v.color.copy(_),t.background=null,m=!0):(v.color.copy(Ff),m=!0);for(let S=0;S<6;S++){const y=S%3;y===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[S],r.y,r.z)):y===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[S]));const L=this._cubeSize;wa(s,y*L,S>2?L:0,L,L),h.setRenderTarget(s),m&&h.render(g,c),h.render(t,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=_}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ws||t.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gf());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new se(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;wa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,$o)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=kf[(s-r-1)%kf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new se(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ss-1),v=r/p,g=isFinite(r)?1+Math.floor(f*v):ss;g>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ss}`);const m=[];let _=0;for(let H=0;H<ss;++H){const G=H/v,w=Math.exp(-G*G/2);m.push(w),H===0?_+=w:H<g&&(_+=2*w)}for(let H=0;H<m.length;H++)m[H]=m[H]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:S}=this;u.dTheta.value=p,u.mipInt.value=S-i;const y=this._sizeLods[s],L=3*y*(s>S-Fs?s-S+Fs:0),N=4*(this._cubeSize-y);wa(e,L,N,3*y,2*y),c.setRenderTarget(e),c.render(h,$o)}}function ng(n){const t=[],e=[],i=[];let s=n;const r=n-Fs+1+Of.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Fs?c=Of[a-n+Fs-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,p=6,v=3,g=2,m=1,_=new Float32Array(v*p*d),S=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let N=0;N<d;N++){const H=N%3*2/3-1,G=N>2?0:-1,w=[H,G,0,H+2/3,G,0,H+2/3,G+1,0,H,G,0,H+2/3,G+1,0,H,G+1,0];_.set(w,v*p*N),S.set(u,g*p*N);const E=[N,N,N,N,N,N];y.set(E,m*p*N)}const L=new Ie;L.setAttribute("position",new Re(_,v)),L.setAttribute("uv",new Re(S,g)),L.setAttribute("faceIndex",new Re(y,m)),t.push(L),s>Fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Hf(n,t,e){const i=new ds(n,t,e);return i.texture.mapping=oo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ig(n,t,e){const i=new Float32Array(ss),s=new J(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Gf(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Vf(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function sg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===bc||c===Mc,f=c===Ws||c===Xs;if(l||f){let h=t.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Bf(n)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return l&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Bf(n)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0;const l=6;for(let f=0;f<l;f++)o[f]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function rg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Nr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ag(n,t,e,i){const s={},r=new WeakMap;function a(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const d in u)t.update(u[d],n.ARRAY_BUFFER)}function l(h){const u=[],d=h.index,p=h.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let S=0,y=_.length;S<y;S+=3){const L=_[S+0],N=_[S+1],H=_[S+2];u.push(L,N,N,H,H,L)}}else if(p!==void 0){const _=p.array;v=p.version;for(let S=0,y=_.length/3-1;S<y;S+=3){const L=S+0,N=S+1,H=S+2;u.push(L,N,N,H,H,L)}}else return;const g=new(Oh(u)?Vh:Gh)(u,1);g.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,g)}function f(h){const u=r.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:f}}function og(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*a,p),e.update(d,i,p))}function f(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function h(u,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)l(u[m]/a,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,v,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*v[_];e.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function cg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function lg(n,t,e){const i=new WeakMap,s=new Fe;function r(a,o,c){const l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0;let u=i.get(o);if(u===void 0||u.count!==h){let E=function(){G.dispose(),i.delete(o),o.removeEventListener("dispose",E)};var d=E;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let L=o.attributes.position.count*y,N=1;L>t.maxTextureSize&&(N=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const H=new Float32Array(L*N*4*h),G=new Fh(H,L,N,h);G.type=ni,G.needsUpdate=!0;const w=y*4;for(let x=0;x<h;x++){const M=m[x],T=_[x],R=S[x],D=L*N*4*x;for(let O=0;O<M.count;O++){const K=O*w;p===!0&&(s.fromBufferAttribute(M,O),H[D+K+0]=s.x,H[D+K+1]=s.y,H[D+K+2]=s.z,H[D+K+3]=0),v===!0&&(s.fromBufferAttribute(T,O),H[D+K+4]=s.x,H[D+K+5]=s.y,H[D+K+6]=s.z,H[D+K+7]=0),g===!0&&(s.fromBufferAttribute(R,O),H[D+K+8]=s.x,H[D+K+9]=s.y,H[D+K+10]=s.z,H[D+K+11]=R.itemSize===4?s.w:1)}}u={count:h,texture:G,size:new Nt(L,N)},i.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function fg(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const cu=new sn,Wf=new $h(1,1),lu=new Fh,fu=new Zd,hu=new qh,Xf=[],qf=[],Yf=new Float32Array(16),$f=new Float32Array(9),Kf=new Float32Array(4);function Qs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Xf[s];if(r===void 0&&(r=new Float32Array(s),Xf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function lo(n,t){let e=qf[t];e===void 0&&(e=new Int32Array(t),qf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function hg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function dg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function pg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function mg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,i))return;Kf.set(i),n.uniformMatrix2fv(this.addr,!1,Kf),$e(e,i)}}function gg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,i))return;$f.set(i),n.uniformMatrix3fv(this.addr,!1,$f),$e(e,i)}}function xg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,i))return;Yf.set(i),n.uniformMatrix4fv(this.addr,!1,Yf),$e(e,i)}}function vg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _g(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function Mg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function yg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Sg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function Eg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function wg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function Tg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Wf.compareFunction=zh,r=Wf):r=cu,e.setTexture2D(t||r,s)}function Ag(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||fu,s)}function Rg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||hu,s)}function Cg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||lu,s)}function Pg(n){switch(n){case 5126:return hg;case 35664:return ug;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return vg;case 35667:case 35671:return _g;case 35668:case 35672:return bg;case 35669:case 35673:return Mg;case 5125:return yg;case 36294:return Sg;case 36295:return Eg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Ig(n,t){n.uniform1fv(this.addr,t)}function Lg(n,t){const e=Qs(t,this.size,2);n.uniform2fv(this.addr,e)}function Dg(n,t){const e=Qs(t,this.size,3);n.uniform3fv(this.addr,e)}function Ug(n,t){const e=Qs(t,this.size,4);n.uniform4fv(this.addr,e)}function Ng(n,t){const e=Qs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function zg(n,t){const e=Qs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Og(n,t){const e=Qs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Fg(n,t){n.uniform1iv(this.addr,t)}function kg(n,t){n.uniform2iv(this.addr,t)}function Bg(n,t){n.uniform3iv(this.addr,t)}function Hg(n,t){n.uniform4iv(this.addr,t)}function Gg(n,t){n.uniform1uiv(this.addr,t)}function Vg(n,t){n.uniform2uiv(this.addr,t)}function Wg(n,t){n.uniform3uiv(this.addr,t)}function Xg(n,t){n.uniform4uiv(this.addr,t)}function qg(n,t,e){const i=this.cache,s=t.length,r=lo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||cu,r[a])}function Yg(n,t,e){const i=this.cache,s=t.length,r=lo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fu,r[a])}function $g(n,t,e){const i=this.cache,s=t.length,r=lo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||hu,r[a])}function Kg(n,t,e){const i=this.cache,s=t.length,r=lo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||lu,r[a])}function Zg(n){switch(n){case 5126:return Ig;case 35664:return Lg;case 35665:return Dg;case 35666:return Ug;case 35674:return Ng;case 35675:return zg;case 35676:return Og;case 5124:case 35670:return Fg;case 35667:case 35671:return kg;case 35668:case 35672:return Bg;case 35669:case 35673:return Hg;case 5125:return Gg;case 36294:return Vg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Kg}}class jg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}}class Jg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zg(e.type)}}class Qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Qo=/(\w+)(\])?(\[|\.)?/g;function Zf(n,t){n.seq.push(t),n.map[t.id]=t}function tx(n,t,e){const i=n.name,s=i.length;for(Qo.lastIndex=0;;){const r=Qo.exec(i),a=Qo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Zf(e,l===void 0?new jg(o,n,t):new Jg(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Qg(o),Zf(e,h)),e=h}}}class Ba{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);tx(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function jf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const ex=37297;let nx=0;function ix(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Jf=new ne;function sx(n){xe._getMatrix(Jf,xe.workingColorSpace,n);const t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case ja:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ix(n.getShaderSource(t),o)}else return r}function rx(n,t){const e=sx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ax(n,t){let e;switch(t){case wd:e="Linear";break;case Td:e="Reinhard";break;case Ad:e="Cineon";break;case Rd:e="ACESFilmic";break;case Pd:e="AgX";break;case Ah:e="Neutral";break;case Cd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ta=new J;function ox(){xe.getLuminanceCoefficients(Ta);const n=Ta.x.toFixed(4),t=Ta.y.toFixed(4),e=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function lx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function fx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function mr(n){return n!==""}function th(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function eh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(n){return n.replace(hx,dx)}const ux=new Map;function dx(n,t){let e=ie[t];if(e===void 0){const i=ux.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return nl(e)}const px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nh(n){return n.replace(px,mx)}function mx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ih(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function gx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function xx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ws:case Xs:t="ENVMAP_TYPE_CUBE";break;case oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Xs&&(t="ENVMAP_MODE_REFRACTION"),t}function _x(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ao:t="ENVMAP_BLENDING_MULTIPLY";break;case Sd:t="ENVMAP_BLENDING_MIX";break;case Ed:t="ENVMAP_BLENDING_ADD";break}return t}function bx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Mx(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=gx(e),l=xx(e),f=vx(e),h=_x(e),u=bx(e),d=cx(e),p=lx(r),v=s.createProgram();let g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(mr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(mr).join(`
`),m.length>0&&(m+=`
`)):(g=[ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),m=[ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?ie.tonemapping_pars_fragment:"",e.toneMapping!==zi?ax("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,rx("linearToOutputTexel",e.outputColorSpace),ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),a=nl(a),a=th(a,e),a=eh(a,e),o=nl(o),o=th(o,e),o=eh(o,e),a=nh(a),o=nh(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=_+g+a,y=_+m+o,L=jf(s,s.VERTEX_SHADER,S),N=jf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,L),s.attachShader(v,N),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function H(x){if(n.debug.checkShaderErrors){const M=s.getProgramInfoLog(v)||"",T=s.getShaderInfoLog(L)||"",R=s.getShaderInfoLog(N)||"",D=M.trim(),O=T.trim(),K=R.trim();let W=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,L,N);else{const it=Qf(s,L,"vertex"),bt=Qf(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+D+`
`+it+`
`+bt)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(O===""||K==="")&&(k=!1);k&&(x.diagnostics={runnable:W,programLog:D,vertexShader:{log:O,prefix:g},fragmentShader:{log:K,prefix:m}})}s.deleteShader(L),s.deleteShader(N),G=new Ba(s,v),w=fx(s,v)}let G;this.getUniforms=function(){return G===void 0&&H(this),G};let w;this.getAttributes=function(){return w===void 0&&H(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,ex)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=N,this}let yx=0;class Sx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Ex(t),e.set(t,i)),i}}class Ex{constructor(t){this.id=yx++,this.code=t,this.usedTimes=0}}function wx(n,t,e,i,s,r,a){const o=new Bh,c=new Sx,l=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,E,x,M,T){const R=M.fog,D=T.geometry,O=w.isMeshStandardMaterial?M.environment:null,K=(w.isMeshStandardMaterial?e:t).get(w.envMap||O),W=K&&K.mapping===oo?K.image.height:null,k=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const it=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,bt=it!==void 0?it.length:0;let wt=0;D.morphAttributes.position!==void 0&&(wt=1),D.morphAttributes.normal!==void 0&&(wt=2),D.morphAttributes.color!==void 0&&(wt=3);let kt,Kt,jt,U;if(k){const ee=jn[k];kt=ee.vertexShader,Kt=ee.fragmentShader}else kt=w.vertexShader,Kt=w.fragmentShader,c.update(w),jt=c.getVertexShaderID(w),U=c.getFragmentShaderID(w);const B=n.getRenderTarget(),z=n.state.buffers.depth.getReversed(),X=T.isInstancedMesh===!0,$=T.isBatchedMesh===!0,st=!!w.map,pt=!!w.matcap,P=!!K,Z=!!w.aoMap,Y=!!w.lightMap,Q=!!w.bumpMap,ot=!!w.normalMap,Mt=!!w.displacementMap,lt=!!w.emissiveMap,C=!!w.metalnessMap,ft=!!w.roughnessMap,nt=w.anisotropy>0,A=w.clearcoat>0,b=w.dispersion>0,V=w.iridescence>0,q=w.sheen>0,rt=w.transmission>0,et=nt&&!!w.anisotropyMap,vt=A&&!!w.clearcoatMap,dt=A&&!!w.clearcoatNormalMap,Et=A&&!!w.clearcoatRoughnessMap,Rt=V&&!!w.iridescenceMap,tt=V&&!!w.iridescenceThicknessMap,mt=q&&!!w.sheenColorMap,Tt=q&&!!w.sheenRoughnessMap,yt=!!w.specularMap,St=!!w.specularColorMap,Bt=!!w.specularIntensityMap,j=rt&&!!w.transmissionMap,ht=rt&&!!w.thicknessMap,Ct=!!w.gradientMap,Lt=!!w.alphaMap,xt=w.alphaTest>0,_t=!!w.alphaHash,zt=!!w.extensions;let Gt=zi;w.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Gt=n.toneMapping);const ce={shaderID:k,shaderType:w.type,shaderName:w.name,vertexShader:kt,fragmentShader:Kt,defines:w.defines,customVertexShaderID:jt,customFragmentShaderID:U,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:$,batchingColor:$&&T._colorsTexture!==null,instancing:X,instancingColor:X&&T.instanceColor!==null,instancingMorph:X&&T.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:B===null?n.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:qs,alphaToCoverage:!!w.alphaToCoverage,map:st,matcap:pt,envMap:P,envMapMode:P&&K.mapping,envMapCubeUVHeight:W,aoMap:Z,lightMap:Y,bumpMap:Q,normalMap:ot,displacementMap:u&&Mt,emissiveMap:lt,normalMapObjectSpace:ot&&w.normalMapType===Ud,normalMapTangentSpace:ot&&w.normalMapType===wl,metalnessMap:C,roughnessMap:ft,anisotropy:nt,anisotropyMap:et,clearcoat:A,clearcoatMap:vt,clearcoatNormalMap:dt,clearcoatRoughnessMap:Et,dispersion:b,iridescence:V,iridescenceMap:Rt,iridescenceThicknessMap:tt,sheen:q,sheenColorMap:mt,sheenRoughnessMap:Tt,specularMap:yt,specularColorMap:St,specularIntensityMap:Bt,transmission:rt,transmissionMap:j,thicknessMap:ht,gradientMap:Ct,opaque:w.transparent===!1&&w.blending===Bs&&w.alphaToCoverage===!1,alphaMap:Lt,alphaTest:xt,alphaHash:_t,combine:w.combine,mapUv:st&&v(w.map.channel),aoMapUv:Z&&v(w.aoMap.channel),lightMapUv:Y&&v(w.lightMap.channel),bumpMapUv:Q&&v(w.bumpMap.channel),normalMapUv:ot&&v(w.normalMap.channel),displacementMapUv:Mt&&v(w.displacementMap.channel),emissiveMapUv:lt&&v(w.emissiveMap.channel),metalnessMapUv:C&&v(w.metalnessMap.channel),roughnessMapUv:ft&&v(w.roughnessMap.channel),anisotropyMapUv:et&&v(w.anisotropyMap.channel),clearcoatMapUv:vt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:dt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(w.sheenRoughnessMap.channel),specularMapUv:yt&&v(w.specularMap.channel),specularColorMapUv:St&&v(w.specularColorMap.channel),specularIntensityMapUv:Bt&&v(w.specularIntensityMap.channel),transmissionMapUv:j&&v(w.transmissionMap.channel),thicknessMapUv:ht&&v(w.thicknessMap.channel),alphaMapUv:Lt&&v(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ot||nt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!D.attributes.uv&&(st||Lt),fog:!!R,useFog:w.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:z,skinning:T.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:wt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:Gt,decodeVideoTexture:st&&w.map.isVideoTexture===!0&&xe.getTransfer(w.map.colorSpace)===ye,decodeVideoTextureEmissive:lt&&w.emissiveMap.isVideoTexture===!0&&xe.getTransfer(w.emissiveMap.colorSpace)===ye,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===nn,flipSided:w.side===pn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:zt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&w.extensions.multiDraw===!0||$)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function m(w){const E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(const x in w.defines)E.push(x),E.push(w.defines[x]);return w.isRawShaderMaterial===!1&&(_(E,w),S(E,w),E.push(n.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function _(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function S(w,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){const E=p[w.type];let x;if(E){const M=jn[E];x=lp.clone(M.uniforms)}else x=w.uniforms;return x}function L(w,E){let x;for(let M=0,T=f.length;M<T;M++){const R=f[M];if(R.cacheKey===E){x=R,++x.usedTimes;break}}return x===void 0&&(x=new Mx(n,E,w,r),f.push(x)),x}function N(w){if(--w.usedTimes===0){const E=f.indexOf(w);f[E]=f[f.length-1],f.pop(),w.destroy()}}function H(w){c.remove(w)}function G(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:L,releaseProgram:N,releaseShaderCache:H,programs:f,dispose:G}}function Tx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ax(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function sh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function rh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h,u,d,p,v,g){let m=n[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:d,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},n[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=v,m.group=g),t++,m}function o(h,u,d,p,v,g){const m=a(h,u,d,p,v,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(h,u,d,p,v,g){const m=a(h,u,d,p,v,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,u){e.length>1&&e.sort(h||Ax),i.length>1&&i.sort(u||sh),s.length>1&&s.sort(u||sh)}function f(){for(let h=t,u=n.length;h<u;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:f,sort:l}}function Rx(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new rh,n.set(i,[a])):s>=r.length?(a=new rh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Cx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new J,color:new Wt};break;case"SpotLight":e={position:new J,direction:new J,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new J,halfWidth:new J,halfHeight:new J};break}return n[t.id]=e,e}}}function Px(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Ix=0;function Lx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Dx(n){const t=new Cx,e=Px(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new J);const s=new J,r=new de,a=new de;function o(l){let f=0,h=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,_=0,S=0,y=0,L=0,N=0,H=0;l.sort(Lx);for(let w=0,E=l.length;w<E;w++){const x=l[w],M=x.color,T=x.intensity,R=x.distance,D=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)f+=M.r*T,h+=M.g*T,u+=M.b*T;else if(x.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(x.sh.coefficients[O],T);H++}else if(x.isDirectionalLight){const O=t.get(x);if(O.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){const K=x.shadow,W=e.get(x);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=D,i.directionalShadowMatrix[d]=x.shadow.matrix,_++}i.directional[d]=O,d++}else if(x.isSpotLight){const O=t.get(x);O.position.setFromMatrixPosition(x.matrixWorld),O.color.copy(M).multiplyScalar(T),O.distance=R,O.coneCos=Math.cos(x.angle),O.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),O.decay=x.decay,i.spot[v]=O;const K=x.shadow;if(x.map&&(i.spotLightMap[L]=x.map,L++,K.updateMatrices(x),x.castShadow&&N++),i.spotLightMatrix[v]=K.matrix,x.castShadow){const W=e.get(x);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=D,y++}v++}else if(x.isRectAreaLight){const O=t.get(x);O.color.copy(M).multiplyScalar(T),O.halfWidth.set(x.width*.5,0,0),O.halfHeight.set(0,x.height*.5,0),i.rectArea[g]=O,g++}else if(x.isPointLight){const O=t.get(x);if(O.color.copy(x.color).multiplyScalar(x.intensity),O.distance=x.distance,O.decay=x.decay,x.castShadow){const K=x.shadow,W=e.get(x);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=D,i.pointShadowMatrix[p]=x.shadow.matrix,S++}i.point[p]=O,p++}else if(x.isHemisphereLight){const O=t.get(x);O.skyColor.copy(x.color).multiplyScalar(T),O.groundColor.copy(x.groundColor).multiplyScalar(T),i.hemi[m]=O,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ot.LTC_FLOAT_1,i.rectAreaLTC2=Ot.LTC_FLOAT_2):(i.rectAreaLTC1=Ot.LTC_HALF_1,i.rectAreaLTC2=Ot.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;const G=i.hash;(G.directionalLength!==d||G.pointLength!==p||G.spotLength!==v||G.rectAreaLength!==g||G.hemiLength!==m||G.numDirectionalShadows!==_||G.numPointShadows!==S||G.numSpotShadows!==y||G.numSpotMaps!==L||G.numLightProbes!==H)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+L-N,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=H,G.directionalLength=d,G.pointLength=p,G.spotLength=v,G.rectAreaLength=g,G.hemiLength=m,G.numDirectionalShadows=_,G.numPointShadows=S,G.numSpotShadows=y,G.numSpotMaps=L,G.numLightProbes=H,i.version=Ix++)}function c(l,f){let h=0,u=0,d=0,p=0,v=0;const g=f.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){const S=l[m];if(S.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(S.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(S.isRectAreaLight){const y=i.rectArea[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(S.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:i}}function ah(n){const t=new Dx(n),e=[],i=[];function s(f){l.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function a(f){i.push(f)}function o(){t.setup(e)}function c(f){t.setupView(e,f)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Ux(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new ah(n),t.set(s,[o])):r>=a.length?(o=new ah(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zx=`uniform sampler2D shadow_pass;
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
}`;function Ox(n,t,e){let i=new Rl;const s=new Nt,r=new Nt,a=new Fe,o=new n0({depthPacking:Dd}),c=new i0,l={},f=e.maxTextureSize,h={[Hi]:pn,[pn]:Hi,[nn]:nn},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Nx,fragmentShader:zx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ie;p.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new se(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wh;let m=this.type;this.render=function(N,H,G){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||N.length===0)return;const w=n.getRenderTarget(),E=n.getActiveCubeFace(),x=n.getActiveMipmapLevel(),M=n.state;M.setBlending(Ni),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);const T=m!==di&&this.type===di,R=m===di&&this.type!==di;for(let D=0,O=N.length;D<O;D++){const K=N[D],W=K.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const k=W.getFrameExtents();if(s.multiply(k),r.copy(W.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/k.x),s.x=r.x*k.x,W.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/k.y),s.y=r.y*k.y,W.mapSize.y=r.y)),W.map===null||T===!0||R===!0){const bt=this.type!==di?{minFilter:Rn,magFilter:Rn}:{};W.map!==null&&W.map.dispose(),W.map=new ds(s.x,s.y,bt),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const it=W.getViewportCount();for(let bt=0;bt<it;bt++){const wt=W.getViewport(bt);a.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),M.viewport(a),W.updateMatrices(K,bt),i=W.getFrustum(),y(H,G,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===di&&_(W,G),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(w,E,x)};function _(N,H){const G=t.update(v);u.defines.VSM_SAMPLES!==N.blurSamples&&(u.defines.VSM_SAMPLES=N.blurSamples,d.defines.VSM_SAMPLES=N.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new ds(s.x,s.y)),u.uniforms.shadow_pass.value=N.map.texture,u.uniforms.resolution.value=N.mapSize,u.uniforms.radius.value=N.radius,n.setRenderTarget(N.mapPass),n.clear(),n.renderBufferDirect(H,null,G,u,v,null),d.uniforms.shadow_pass.value=N.mapPass.texture,d.uniforms.resolution.value=N.mapSize,d.uniforms.radius.value=N.radius,n.setRenderTarget(N.map),n.clear(),n.renderBufferDirect(H,null,G,d,v,null)}function S(N,H,G,w){let E=null;const x=G.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(x!==void 0)E=x;else if(E=G.isPointLight===!0?c:o,n.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0||H.alphaToCoverage===!0){const M=E.uuid,T=H.uuid;let R=l[M];R===void 0&&(R={},l[M]=R);let D=R[T];D===void 0&&(D=E.clone(),R[T]=D,H.addEventListener("dispose",L)),E=D}if(E.visible=H.visible,E.wireframe=H.wireframe,w===di?E.side=H.shadowSide!==null?H.shadowSide:H.side:E.side=H.shadowSide!==null?H.shadowSide:h[H.side],E.alphaMap=H.alphaMap,E.alphaTest=H.alphaToCoverage===!0?.5:H.alphaTest,E.map=H.map,E.clipShadows=H.clipShadows,E.clippingPlanes=H.clippingPlanes,E.clipIntersection=H.clipIntersection,E.displacementMap=H.displacementMap,E.displacementScale=H.displacementScale,E.displacementBias=H.displacementBias,E.wireframeLinewidth=H.wireframeLinewidth,E.linewidth=H.linewidth,G.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const M=n.properties.get(E);M.light=G}return E}function y(N,H,G,w,E){if(N.visible===!1)return;if(N.layers.test(H.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&E===di)&&(!N.frustumCulled||i.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,N.matrixWorld);const T=t.update(N),R=N.material;if(Array.isArray(R)){const D=T.groups;for(let O=0,K=D.length;O<K;O++){const W=D[O],k=R[W.materialIndex];if(k&&k.visible){const it=S(N,k,w,E);N.onBeforeShadow(n,N,H,G,T,it,W),n.renderBufferDirect(G,null,T,it,N,W),N.onAfterShadow(n,N,H,G,T,it,W)}}}else if(R.visible){const D=S(N,R,w,E);N.onBeforeShadow(n,N,H,G,T,D,null),n.renderBufferDirect(G,null,T,D,N,null),N.onAfterShadow(n,N,H,G,T,D,null)}}const M=N.children;for(let T=0,R=M.length;T<R;T++)y(M[T],H,G,w,E)}function L(N){N.target.removeEventListener("dispose",L);for(const G in l){const w=l[G],E=N.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}const Fx={[dc]:pc,[mc]:vc,[gc]:_c,[Vs]:xc,[pc]:dc,[vc]:mc,[_c]:gc,[xc]:Vs};function kx(n,t){function e(){let j=!1;const ht=new Fe;let Ct=null;const Lt=new Fe(0,0,0,0);return{setMask:function(xt){Ct!==xt&&!j&&(n.colorMask(xt,xt,xt,xt),Ct=xt)},setLocked:function(xt){j=xt},setClear:function(xt,_t,zt,Gt,ce){ce===!0&&(xt*=Gt,_t*=Gt,zt*=Gt),ht.set(xt,_t,zt,Gt),Lt.equals(ht)===!1&&(n.clearColor(xt,_t,zt,Gt),Lt.copy(ht))},reset:function(){j=!1,Ct=null,Lt.set(-1,0,0,0)}}}function i(){let j=!1,ht=!1,Ct=null,Lt=null,xt=null;return{setReversed:function(_t){if(ht!==_t){const zt=t.get("EXT_clip_control");_t?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),ht=_t;const Gt=xt;xt=null,this.setClear(Gt)}},getReversed:function(){return ht},setTest:function(_t){_t?B(n.DEPTH_TEST):z(n.DEPTH_TEST)},setMask:function(_t){Ct!==_t&&!j&&(n.depthMask(_t),Ct=_t)},setFunc:function(_t){if(ht&&(_t=Fx[_t]),Lt!==_t){switch(_t){case dc:n.depthFunc(n.NEVER);break;case pc:n.depthFunc(n.ALWAYS);break;case mc:n.depthFunc(n.LESS);break;case Vs:n.depthFunc(n.LEQUAL);break;case gc:n.depthFunc(n.EQUAL);break;case xc:n.depthFunc(n.GEQUAL);break;case vc:n.depthFunc(n.GREATER);break;case _c:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Lt=_t}},setLocked:function(_t){j=_t},setClear:function(_t){xt!==_t&&(ht&&(_t=1-_t),n.clearDepth(_t),xt=_t)},reset:function(){j=!1,Ct=null,Lt=null,xt=null,ht=!1}}}function s(){let j=!1,ht=null,Ct=null,Lt=null,xt=null,_t=null,zt=null,Gt=null,ce=null;return{setTest:function(ee){j||(ee?B(n.STENCIL_TEST):z(n.STENCIL_TEST))},setMask:function(ee){ht!==ee&&!j&&(n.stencilMask(ee),ht=ee)},setFunc:function(ee,an,Je){(Ct!==ee||Lt!==an||xt!==Je)&&(n.stencilFunc(ee,an,Je),Ct=ee,Lt=an,xt=Je)},setOp:function(ee,an,Je){(_t!==ee||zt!==an||Gt!==Je)&&(n.stencilOp(ee,an,Je),_t=ee,zt=an,Gt=Je)},setLocked:function(ee){j=ee},setClear:function(ee){ce!==ee&&(n.clearStencil(ee),ce=ee)},reset:function(){j=!1,ht=null,Ct=null,Lt=null,xt=null,_t=null,zt=null,Gt=null,ce=null}}}const r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap;let f={},h={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,_=null,S=null,y=null,L=null,N=null,H=new Wt(0,0,0),G=0,w=!1,E=null,x=null,M=null,T=null,R=null;const D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,K=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=K>=2);let k=null,it={};const bt=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),kt=new Fe().fromArray(bt),Kt=new Fe().fromArray(wt);function jt(j,ht,Ct,Lt){const xt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(j,_t),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<Ct;zt++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,Lt,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(ht+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return _t}const U={};U[n.TEXTURE_2D]=jt(n.TEXTURE_2D,n.TEXTURE_2D,1),U[n.TEXTURE_CUBE_MAP]=jt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[n.TEXTURE_2D_ARRAY]=jt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),U[n.TEXTURE_3D]=jt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),B(n.DEPTH_TEST),a.setFunc(Vs),Q(!1),ot(tf),B(n.CULL_FACE),Z(Ni);function B(j){f[j]!==!0&&(n.enable(j),f[j]=!0)}function z(j){f[j]!==!1&&(n.disable(j),f[j]=!1)}function X(j,ht){return h[j]!==ht?(n.bindFramebuffer(j,ht),h[j]=ht,j===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ht),j===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function $(j,ht){let Ct=d,Lt=!1;if(j){Ct=u.get(ht),Ct===void 0&&(Ct=[],u.set(ht,Ct));const xt=j.textures;if(Ct.length!==xt.length||Ct[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,zt=xt.length;_t<zt;_t++)Ct[_t]=n.COLOR_ATTACHMENT0+_t;Ct.length=xt.length,Lt=!0}}else Ct[0]!==n.BACK&&(Ct[0]=n.BACK,Lt=!0);Lt&&n.drawBuffers(Ct)}function st(j){return p!==j?(n.useProgram(j),p=j,!0):!1}const pt={[is]:n.FUNC_ADD,[ad]:n.FUNC_SUBTRACT,[od]:n.FUNC_REVERSE_SUBTRACT};pt[cd]=n.MIN,pt[ld]=n.MAX;const P={[fd]:n.ZERO,[hd]:n.ONE,[ud]:n.SRC_COLOR,[hc]:n.SRC_ALPHA,[vd]:n.SRC_ALPHA_SATURATE,[gd]:n.DST_COLOR,[pd]:n.DST_ALPHA,[dd]:n.ONE_MINUS_SRC_COLOR,[uc]:n.ONE_MINUS_SRC_ALPHA,[xd]:n.ONE_MINUS_DST_COLOR,[md]:n.ONE_MINUS_DST_ALPHA,[_d]:n.CONSTANT_COLOR,[bd]:n.ONE_MINUS_CONSTANT_COLOR,[Md]:n.CONSTANT_ALPHA,[yd]:n.ONE_MINUS_CONSTANT_ALPHA};function Z(j,ht,Ct,Lt,xt,_t,zt,Gt,ce,ee){if(j===Ni){v===!0&&(z(n.BLEND),v=!1);return}if(v===!1&&(B(n.BLEND),v=!0),j!==rd){if(j!==g||ee!==w){if((m!==is||y!==is)&&(n.blendEquation(n.FUNC_ADD),m=is,y=is),ee)switch(j){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fc:n.blendFunc(n.ONE,n.ONE);break;case ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ef:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}_=null,S=null,L=null,N=null,H.set(0,0,0),G=0,g=j,w=ee}return}xt=xt||ht,_t=_t||Ct,zt=zt||Lt,(ht!==m||xt!==y)&&(n.blendEquationSeparate(pt[ht],pt[xt]),m=ht,y=xt),(Ct!==_||Lt!==S||_t!==L||zt!==N)&&(n.blendFuncSeparate(P[Ct],P[Lt],P[_t],P[zt]),_=Ct,S=Lt,L=_t,N=zt),(Gt.equals(H)===!1||ce!==G)&&(n.blendColor(Gt.r,Gt.g,Gt.b,ce),H.copy(Gt),G=ce),g=j,w=!1}function Y(j,ht){j.side===nn?z(n.CULL_FACE):B(n.CULL_FACE);let Ct=j.side===pn;ht&&(Ct=!Ct),Q(Ct),j.blending===Bs&&j.transparent===!1?Z(Ni):Z(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),a.setFunc(j.depthFunc),a.setTest(j.depthTest),a.setMask(j.depthWrite),r.setMask(j.colorWrite);const Lt=j.stencilWrite;o.setTest(Lt),Lt&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),lt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?B(n.SAMPLE_ALPHA_TO_COVERAGE):z(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(j){E!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),E=j)}function ot(j){j!==id?(B(n.CULL_FACE),j!==x&&(j===tf?n.cullFace(n.BACK):j===sd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):z(n.CULL_FACE),x=j}function Mt(j){j!==M&&(O&&n.lineWidth(j),M=j)}function lt(j,ht,Ct){j?(B(n.POLYGON_OFFSET_FILL),(T!==ht||R!==Ct)&&(n.polygonOffset(ht,Ct),T=ht,R=Ct)):z(n.POLYGON_OFFSET_FILL)}function C(j){j?B(n.SCISSOR_TEST):z(n.SCISSOR_TEST)}function ft(j){j===void 0&&(j=n.TEXTURE0+D-1),k!==j&&(n.activeTexture(j),k=j)}function nt(j,ht,Ct){Ct===void 0&&(k===null?Ct=n.TEXTURE0+D-1:Ct=k);let Lt=it[Ct];Lt===void 0&&(Lt={type:void 0,texture:void 0},it[Ct]=Lt),(Lt.type!==j||Lt.texture!==ht)&&(k!==Ct&&(n.activeTexture(Ct),k=Ct),n.bindTexture(j,ht||U[j]),Lt.type=j,Lt.texture=ht)}function A(){const j=it[k];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function q(){try{n.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function rt(){try{n.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function et(){try{n.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function vt(){try{n.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function dt(){try{n.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Et(){try{n.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Rt(){try{n.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function tt(){try{n.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function mt(j){kt.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),kt.copy(j))}function Tt(j){Kt.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),Kt.copy(j))}function yt(j,ht){let Ct=l.get(ht);Ct===void 0&&(Ct=new WeakMap,l.set(ht,Ct));let Lt=Ct.get(j);Lt===void 0&&(Lt=n.getUniformBlockIndex(ht,j.name),Ct.set(j,Lt))}function St(j,ht){const Lt=l.get(ht).get(j);c.get(ht)!==Lt&&(n.uniformBlockBinding(ht,Lt,j.__bindingPointIndex),c.set(ht,Lt))}function Bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},k=null,it={},h={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,_=null,S=null,y=null,L=null,N=null,H=new Wt(0,0,0),G=0,w=!1,E=null,x=null,M=null,T=null,R=null,kt.set(0,0,n.canvas.width,n.canvas.height),Kt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:B,disable:z,bindFramebuffer:X,drawBuffers:$,useProgram:st,setBlending:Z,setMaterial:Y,setFlipSided:Q,setCullFace:ot,setLineWidth:Mt,setPolygonOffset:lt,setScissorTest:C,activeTexture:ft,bindTexture:nt,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:Rt,texImage3D:tt,updateUBOMapping:yt,uniformBlockBinding:St,texStorage2D:dt,texStorage3D:Et,texSubImage2D:q,texSubImage3D:rt,compressedTexSubImage2D:et,compressedTexSubImage3D:vt,scissor:mt,viewport:Tt,reset:Bt}}function Bx(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,b){return d?new OffscreenCanvas(A,b):Ur("canvas")}function v(A,b,V){let q=1;const rt=nt(A);if((rt.width>V||rt.height>V)&&(q=V/Math.max(rt.width,rt.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const et=Math.floor(q*rt.width),vt=Math.floor(q*rt.height);h===void 0&&(h=p(et,vt));const dt=b?p(et,vt):h;return dt.width=et,dt.height=vt,dt.getContext("2d").drawImage(A,0,0,et,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+et+"x"+vt+")."),dt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),A;return A}function g(A){return A.generateMipmaps}function m(A){n.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,b,V,q,rt=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let et=b;if(b===n.RED&&(V===n.FLOAT&&(et=n.R32F),V===n.HALF_FLOAT&&(et=n.R16F),V===n.UNSIGNED_BYTE&&(et=n.R8)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.R8UI),V===n.UNSIGNED_SHORT&&(et=n.R16UI),V===n.UNSIGNED_INT&&(et=n.R32UI),V===n.BYTE&&(et=n.R8I),V===n.SHORT&&(et=n.R16I),V===n.INT&&(et=n.R32I)),b===n.RG&&(V===n.FLOAT&&(et=n.RG32F),V===n.HALF_FLOAT&&(et=n.RG16F),V===n.UNSIGNED_BYTE&&(et=n.RG8)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.RG8UI),V===n.UNSIGNED_SHORT&&(et=n.RG16UI),V===n.UNSIGNED_INT&&(et=n.RG32UI),V===n.BYTE&&(et=n.RG8I),V===n.SHORT&&(et=n.RG16I),V===n.INT&&(et=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.RGB8UI),V===n.UNSIGNED_SHORT&&(et=n.RGB16UI),V===n.UNSIGNED_INT&&(et=n.RGB32UI),V===n.BYTE&&(et=n.RGB8I),V===n.SHORT&&(et=n.RGB16I),V===n.INT&&(et=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),V===n.UNSIGNED_INT&&(et=n.RGBA32UI),V===n.BYTE&&(et=n.RGBA8I),V===n.SHORT&&(et=n.RGBA16I),V===n.INT&&(et=n.RGBA32I)),b===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),b===n.RGBA){const vt=rt?ja:xe.getTransfer(q);V===n.FLOAT&&(et=n.RGBA32F),V===n.HALF_FLOAT&&(et=n.RGBA16F),V===n.UNSIGNED_BYTE&&(et=vt===ye?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(A,b){let V;return A?b===null||b===us||b===Ir?V=n.DEPTH24_STENCIL8:b===ni?V=n.DEPTH32F_STENCIL8:b===Pr&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===us||b===Ir?V=n.DEPTH_COMPONENT24:b===ni?V=n.DEPTH_COMPONENT32F:b===Pr&&(V=n.DEPTH_COMPONENT16),V}function L(A,b){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Rn&&A.minFilter!==ei?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function N(A){const b=A.target;b.removeEventListener("dispose",N),G(b),b.isVideoTexture&&f.delete(b)}function H(A){const b=A.target;b.removeEventListener("dispose",H),E(b)}function G(A){const b=i.get(A);if(b.__webglInit===void 0)return;const V=A.source,q=u.get(V);if(q){const rt=q[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(A),Object.keys(q).length===0&&u.delete(V)}i.remove(A)}function w(A){const b=i.get(A);n.deleteTexture(b.__webglTexture);const V=A.source,q=u.get(V);delete q[b.__cacheKey],a.memory.textures--}function E(A){const b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let rt=0;rt<b.__webglFramebuffer[q].length;rt++)n.deleteFramebuffer(b.__webglFramebuffer[q][rt]);else n.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)n.deleteFramebuffer(b.__webglFramebuffer[q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=A.textures;for(let q=0,rt=V.length;q<rt;q++){const et=i.get(V[q]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),a.memory.textures--),i.remove(V[q])}i.remove(A)}let x=0;function M(){x=0}function T(){const A=x;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),x+=1,A}function R(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function D(A,b){const V=i.get(A);if(A.isVideoTexture&&C(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){const q=A.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(V,A,b);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function O(A,b){const V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){U(V,A,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function K(A,b){const V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){U(V,A,b);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function W(A,b){const V=i.get(A);if(A.version>0&&V.__version!==A.version){B(V,A,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}const k={[Za]:n.REPEAT,[as]:n.CLAMP_TO_EDGE,[yc]:n.MIRRORED_REPEAT},it={[Rn]:n.NEAREST,[Id]:n.NEAREST_MIPMAP_NEAREST,[ta]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[vo]:n.LINEAR_MIPMAP_NEAREST,[os]:n.LINEAR_MIPMAP_LINEAR},bt={[Nd]:n.NEVER,[Hd]:n.ALWAYS,[zd]:n.LESS,[zh]:n.LEQUAL,[Od]:n.EQUAL,[Bd]:n.GEQUAL,[Fd]:n.GREATER,[kd]:n.NOTEQUAL};function wt(A,b){if(b.type===ni&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ei||b.magFilter===vo||b.magFilter===ta||b.magFilter===os||b.minFilter===ei||b.minFilter===vo||b.minFilter===ta||b.minFilter===os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,k[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,k[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,k[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,it[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,it[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,bt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Rn||b.minFilter!==ta&&b.minFilter!==os||b.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function kt(A,b){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",N));const q=b.source;let rt=u.get(q);rt===void 0&&(rt={},u.set(q,rt));const et=R(b);if(et!==A.__cacheKey){rt[et]===void 0&&(rt[et]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),rt[et].usedTimes++;const vt=rt[A.__cacheKey];vt!==void 0&&(rt[A.__cacheKey].usedTimes--,vt.usedTimes===0&&w(b)),A.__cacheKey=et,A.__webglTexture=rt[et].texture}return V}function Kt(A,b,V){return Math.floor(Math.floor(A/V)/b)}function jt(A,b,V,q){const et=A.updateRanges;if(et.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,V,q,b.data);else{et.sort((tt,mt)=>tt.start-mt.start);let vt=0;for(let tt=1;tt<et.length;tt++){const mt=et[vt],Tt=et[tt],yt=mt.start+mt.count,St=Kt(Tt.start,b.width,4),Bt=Kt(mt.start,b.width,4);Tt.start<=yt+1&&St===Bt&&Kt(Tt.start+Tt.count-1,b.width,4)===St?mt.count=Math.max(mt.count,Tt.start+Tt.count-mt.start):(++vt,et[vt]=Tt)}et.length=vt+1;const dt=n.getParameter(n.UNPACK_ROW_LENGTH),Et=n.getParameter(n.UNPACK_SKIP_PIXELS),Rt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let tt=0,mt=et.length;tt<mt;tt++){const Tt=et[tt],yt=Math.floor(Tt.start/4),St=Math.ceil(Tt.count/4),Bt=yt%b.width,j=Math.floor(yt/b.width),ht=St,Ct=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Bt),n.pixelStorei(n.UNPACK_SKIP_ROWS,j),e.texSubImage2D(n.TEXTURE_2D,0,Bt,j,ht,Ct,V,q,b.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,dt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),n.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function U(A,b,V){let q=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=n.TEXTURE_3D);const rt=kt(A,b),et=b.source;e.bindTexture(q,A.__webglTexture,n.TEXTURE0+V);const vt=i.get(et);if(et.version!==vt.__version||rt===!0){e.activeTexture(n.TEXTURE0+V);const dt=xe.getPrimaries(xe.workingColorSpace),Et=b.colorSpace===vi?null:xe.getPrimaries(b.colorSpace),Rt=b.colorSpace===vi||dt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let tt=v(b.image,!1,s.maxTextureSize);tt=ft(b,tt);const mt=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type);let yt=S(b.internalFormat,mt,Tt,b.colorSpace,b.isVideoTexture);wt(q,b);let St;const Bt=b.mipmaps,j=b.isVideoTexture!==!0,ht=vt.__version===void 0||rt===!0,Ct=et.dataReady,Lt=L(b,tt);if(b.isDepthTexture)yt=y(b.format===Dr,b.type),ht&&(j?e.texStorage2D(n.TEXTURE_2D,1,yt,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,yt,tt.width,tt.height,0,mt,Tt,null));else if(b.isDataTexture)if(Bt.length>0){j&&ht&&e.texStorage2D(n.TEXTURE_2D,Lt,yt,Bt[0].width,Bt[0].height);for(let xt=0,_t=Bt.length;xt<_t;xt++)St=Bt[xt],j?Ct&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,St.width,St.height,mt,Tt,St.data):e.texImage2D(n.TEXTURE_2D,xt,yt,St.width,St.height,0,mt,Tt,St.data);b.generateMipmaps=!1}else j?(ht&&e.texStorage2D(n.TEXTURE_2D,Lt,yt,tt.width,tt.height),Ct&&jt(b,tt,mt,Tt)):e.texImage2D(n.TEXTURE_2D,0,yt,tt.width,tt.height,0,mt,Tt,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){j&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,yt,Bt[0].width,Bt[0].height,tt.depth);for(let xt=0,_t=Bt.length;xt<_t;xt++)if(St=Bt[xt],b.format!==qn)if(mt!==null)if(j){if(Ct)if(b.layerUpdates.size>0){const zt=zf(St.width,St.height,b.format,b.type);for(const Gt of b.layerUpdates){const ce=St.data.subarray(Gt*zt/St.data.BYTES_PER_ELEMENT,(Gt+1)*zt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,Gt,St.width,St.height,1,mt,ce)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,St.width,St.height,tt.depth,mt,St.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,yt,St.width,St.height,tt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,St.width,St.height,tt.depth,mt,Tt,St.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,yt,St.width,St.height,tt.depth,0,mt,Tt,St.data)}else{j&&ht&&e.texStorage2D(n.TEXTURE_2D,Lt,yt,Bt[0].width,Bt[0].height);for(let xt=0,_t=Bt.length;xt<_t;xt++)St=Bt[xt],b.format!==qn?mt!==null?j?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,St.width,St.height,mt,St.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,yt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Ct&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,St.width,St.height,mt,Tt,St.data):e.texImage2D(n.TEXTURE_2D,xt,yt,St.width,St.height,0,mt,Tt,St.data)}else if(b.isDataArrayTexture)if(j){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,yt,tt.width,tt.height,tt.depth),Ct)if(b.layerUpdates.size>0){const xt=zf(tt.width,tt.height,b.format,b.type);for(const _t of b.layerUpdates){const zt=tt.data.subarray(_t*xt/tt.data.BYTES_PER_ELEMENT,(_t+1)*xt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_t,tt.width,tt.height,1,mt,Tt,zt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,Tt,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,yt,tt.width,tt.height,tt.depth,0,mt,Tt,tt.data);else if(b.isData3DTexture)j?(ht&&e.texStorage3D(n.TEXTURE_3D,Lt,yt,tt.width,tt.height,tt.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,Tt,tt.data)):e.texImage3D(n.TEXTURE_3D,0,yt,tt.width,tt.height,tt.depth,0,mt,Tt,tt.data);else if(b.isFramebufferTexture){if(ht)if(j)e.texStorage2D(n.TEXTURE_2D,Lt,yt,tt.width,tt.height);else{let xt=tt.width,_t=tt.height;for(let zt=0;zt<Lt;zt++)e.texImage2D(n.TEXTURE_2D,zt,yt,xt,_t,0,mt,Tt,null),xt>>=1,_t>>=1}}else if(Bt.length>0){if(j&&ht){const xt=nt(Bt[0]);e.texStorage2D(n.TEXTURE_2D,Lt,yt,xt.width,xt.height)}for(let xt=0,_t=Bt.length;xt<_t;xt++)St=Bt[xt],j?Ct&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,mt,Tt,St):e.texImage2D(n.TEXTURE_2D,xt,yt,mt,Tt,St);b.generateMipmaps=!1}else if(j){if(ht){const xt=nt(tt);e.texStorage2D(n.TEXTURE_2D,Lt,yt,xt.width,xt.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Tt,tt)}else e.texImage2D(n.TEXTURE_2D,0,yt,mt,Tt,tt);g(b)&&m(q),vt.__version=et.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function B(A,b,V){if(b.image.length!==6)return;const q=kt(A,b),rt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);const et=i.get(rt);if(rt.version!==et.__version||q===!0){e.activeTexture(n.TEXTURE0+V);const vt=xe.getPrimaries(xe.workingColorSpace),dt=b.colorSpace===vi?null:xe.getPrimaries(b.colorSpace),Et=b.colorSpace===vi||vt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const Rt=b.isCompressedTexture||b.image[0].isCompressedTexture,tt=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let _t=0;_t<6;_t++)!Rt&&!tt?mt[_t]=v(b.image[_t],!0,s.maxCubemapSize):mt[_t]=tt?b.image[_t].image:b.image[_t],mt[_t]=ft(b,mt[_t]);const Tt=mt[0],yt=r.convert(b.format,b.colorSpace),St=r.convert(b.type),Bt=S(b.internalFormat,yt,St,b.colorSpace),j=b.isVideoTexture!==!0,ht=et.__version===void 0||q===!0,Ct=rt.dataReady;let Lt=L(b,Tt);wt(n.TEXTURE_CUBE_MAP,b);let xt;if(Rt){j&&ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Bt,Tt.width,Tt.height);for(let _t=0;_t<6;_t++){xt=mt[_t].mipmaps;for(let zt=0;zt<xt.length;zt++){const Gt=xt[zt];b.format!==qn?yt!==null?j?Ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,Gt.width,Gt.height,yt,Gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,Bt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,Gt.width,Gt.height,yt,St,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,Bt,Gt.width,Gt.height,0,yt,St,Gt.data)}}}else{if(xt=b.mipmaps,j&&ht){xt.length>0&&Lt++;const _t=nt(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Bt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(tt){j?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,mt[_t].width,mt[_t].height,yt,St,mt[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Bt,mt[_t].width,mt[_t].height,0,yt,St,mt[_t].data);for(let zt=0;zt<xt.length;zt++){const ce=xt[zt].image[_t].image;j?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,ce.width,ce.height,yt,St,ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,Bt,ce.width,ce.height,0,yt,St,ce.data)}}else{j?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,yt,St,mt[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Bt,yt,St,mt[_t]);for(let zt=0;zt<xt.length;zt++){const Gt=xt[zt];j?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,yt,St,Gt.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,Bt,yt,St,Gt.image[_t])}}}g(b)&&m(n.TEXTURE_CUBE_MAP),et.__version=rt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function z(A,b,V,q,rt,et){const vt=r.convert(V.format,V.colorSpace),dt=r.convert(V.type),Et=S(V.internalFormat,vt,dt,V.colorSpace),Rt=i.get(b),tt=i.get(V);if(tt.__renderTarget=b,!Rt.__hasExternalTextures){const mt=Math.max(1,b.width>>et),Tt=Math.max(1,b.height>>et);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,et,Et,mt,Tt,b.depth,0,vt,dt,null):e.texImage2D(rt,et,Et,mt,Tt,0,vt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),lt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,rt,tt.__webglTexture,0,Mt(b)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,rt,tt.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function X(A,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){const q=b.depthTexture,rt=q&&q.isDepthTexture?q.type:null,et=y(b.stencilBuffer,rt),vt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=Mt(b);lt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,et,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,et,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,et,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,A)}else{const q=b.textures;for(let rt=0;rt<q.length;rt++){const et=q[rt],vt=r.convert(et.format,et.colorSpace),dt=r.convert(et.type),Et=S(et.internalFormat,vt,dt,et.colorSpace),Rt=Mt(b);V&&lt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,Et,b.width,b.height):lt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,Et,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Et,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(b.depthTexture);q.__renderTarget=b,(!q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),D(b.depthTexture,0);const rt=q.__webglTexture,et=Mt(b);if(b.depthTexture.format===Lr)lt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(b.depthTexture.format===Dr)lt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function st(A){const b=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const q=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){const rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",rt)};q.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=q}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const q=A.texture.mipmaps;q&&q.length>0?$(b.__webglFramebuffer[0],A):$(b.__webglFramebuffer,A)}else if(V){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=n.createRenderbuffer(),X(b.__webglDepthbuffer[q],A,!1);else{const rt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=b.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,et)}}else{const q=A.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),X(b.__webglDepthbuffer,A,!1);else{const rt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,et)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(A,b,V){const q=i.get(A);b!==void 0&&z(q.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&st(A)}function P(A){const b=A.texture,V=i.get(A),q=i.get(b);A.addEventListener("dispose",H);const rt=A.textures,et=A.isWebGLCubeRenderTarget===!0,vt=rt.length>1;if(vt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=b.version,a.memory.textures++),et){V.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[dt]=[];for(let Et=0;Et<b.mipmaps.length;Et++)V.__webglFramebuffer[dt][Et]=n.createFramebuffer()}else V.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)V.__webglFramebuffer[dt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(vt)for(let dt=0,Et=rt.length;dt<Et;dt++){const Rt=i.get(rt[dt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&lt(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let dt=0;dt<rt.length;dt++){const Et=rt[dt];V.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[dt]);const Rt=r.convert(Et.format,Et.colorSpace),tt=r.convert(Et.type),mt=S(Et.internalFormat,Rt,tt,Et.colorSpace,A.isXRRenderTarget===!0),Tt=Mt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,mt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,V.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),X(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),wt(n.TEXTURE_CUBE_MAP,b);for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)z(V.__webglFramebuffer[dt][Et],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Et);else z(V.__webglFramebuffer[dt],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(b)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let dt=0,Et=rt.length;dt<Et;dt++){const Rt=rt[dt],tt=i.get(Rt);let mt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(mt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,tt.__webglTexture),wt(mt,Rt),z(V.__webglFramebuffer,A,Rt,n.COLOR_ATTACHMENT0+dt,mt,0),g(Rt)&&m(mt)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(dt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,q.__webglTexture),wt(dt,b),b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)z(V.__webglFramebuffer[Et],A,b,n.COLOR_ATTACHMENT0,dt,Et);else z(V.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,dt,0);g(b)&&m(dt),e.unbindTexture()}A.depthBuffer&&st(A)}function Z(A){const b=A.textures;for(let V=0,q=b.length;V<q;V++){const rt=b[V];if(g(rt)){const et=_(A),vt=i.get(rt).__webglTexture;e.bindTexture(et,vt),m(et),e.unbindTexture()}}}const Y=[],Q=[];function ot(A){if(A.samples>0){if(lt(A)===!1){const b=A.textures,V=A.width,q=A.height;let rt=n.COLOR_BUFFER_BIT;const et=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=i.get(A),dt=b.length>1;if(dt)for(let Rt=0;Rt<b.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);const Et=A.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Rt=0;Rt<b.length;Rt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,vt.__webglColorRenderbuffer[Rt]);const tt=i.get(b[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,tt,0)}n.blitFramebuffer(0,0,V,q,0,0,V,q,rt,n.NEAREST),c===!0&&(Y.length=0,Q.length=0,Y.push(n.COLOR_ATTACHMENT0+Rt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Y.push(et),Q.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Rt=0;Rt<b.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,vt.__webglColorRenderbuffer[Rt]);const tt=i.get(b[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Mt(A){return Math.min(s.maxSamples,A.samples)}function lt(A){const b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function C(A){const b=a.render.frame;f.get(A)!==b&&(f.set(A,b),A.update())}function ft(A,b){const V=A.colorSpace,q=A.format,rt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==qs&&V!==vi&&(xe.getTransfer(V)===ye?(q!==qn||rt!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function nt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=M,this.setTexture2D=D,this.setTexture2DArray=O,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=pt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=z,this.useMultisampledRTT=lt}function Hx(n,t){function e(i,s=vi){let r;const a=xe.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===_l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ch)return n.BYTE;if(i===Ph)return n.SHORT;if(i===Pr)return n.UNSIGNED_SHORT;if(i===vl)return n.INT;if(i===us)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Vr)return n.HALF_FLOAT;if(i===Dh)return n.ALPHA;if(i===Uh)return n.RGB;if(i===qn)return n.RGBA;if(i===Lr)return n.DEPTH_COMPONENT;if(i===Dr)return n.DEPTH_STENCIL;if(i===Ml)return n.RED;if(i===yl)return n.RED_INTEGER;if(i===Nh)return n.RG;if(i===Sl)return n.RG_INTEGER;if(i===El)return n.RGBA_INTEGER;if(i===za||i===Oa||i===Fa||i===ka)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sc||i===Ec||i===wc||i===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Rc||i===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ac||i===Rc)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pc||i===Ic||i===Lc||i===Dc||i===Uc||i===Nc||i===zc||i===Oc||i===Fc||i===kc||i===Bc||i===Hc||i===Gc||i===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ic)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wc||i===Xc||i===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wc)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yc||i===$c||i===Kc||i===Zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`;class Wx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Kh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new kn({vertexShader:Gx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new $n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xx extends js{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new Wx,m={},_=e.getContextAttributes();let S=null,y=null;const L=[],N=[],H=new Nt;let G=null;const w=new zn;w.viewport=new Fe;const E=new zn;E.viewport=new Fe;const x=[w,E],M=new u0;let T=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let B=L[U];return B===void 0&&(B=new Ho,L[U]=B),B.getTargetRaySpace()},this.getControllerGrip=function(U){let B=L[U];return B===void 0&&(B=new Ho,L[U]=B),B.getGripSpace()},this.getHand=function(U){let B=L[U];return B===void 0&&(B=new Ho,L[U]=B),B.getHandSpace()};function D(U){const B=N.indexOf(U.inputSource);if(B===-1)return;const z=L[B];z!==void 0&&(z.update(U.inputSource,U.frame,l||a),z.dispatchEvent({type:U.type,data:U.inputSource}))}function O(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",K);for(let U=0;U<L.length;U++){const B=N[U];B!==null&&(N[U]=null,L[U].disconnect(B))}T=null,R=null,g.reset();for(const U in m)delete m[U];t.setRenderTarget(S),d=null,u=null,h=null,s=null,y=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(G),t.setSize(H.width,H.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",O),s.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await e.makeXRCompatible(),G=t.getPixelRatio(),t.getSize(H),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,X=null,$=null;_.depth&&($=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=_.stencil?Dr:Lr,X=_.stencil?Ir:us);const st={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(st),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ds(u.textureWidth,u.textureHeight,{format:qn,type:ri,depthTexture:new $h(u.textureWidth,u.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ds(d.framebufferWidth,d.framebufferHeight,{format:qn,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),jt.setContext(s),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(U){for(let B=0;B<U.removed.length;B++){const z=U.removed[B],X=N.indexOf(z);X>=0&&(N[X]=null,L[X].disconnect(z))}for(let B=0;B<U.added.length;B++){const z=U.added[B];let X=N.indexOf(z);if(X===-1){for(let st=0;st<L.length;st++)if(st>=N.length){N.push(z),X=st;break}else if(N[st]===null){N[st]=z,X=st;break}if(X===-1)break}const $=L[X];$&&$.connect(z)}}const W=new J,k=new J;function it(U,B,z){W.setFromMatrixPosition(B.matrixWorld),k.setFromMatrixPosition(z.matrixWorld);const X=W.distanceTo(k),$=B.projectionMatrix.elements,st=z.projectionMatrix.elements,pt=$[14]/($[10]-1),P=$[14]/($[10]+1),Z=($[9]+1)/$[5],Y=($[9]-1)/$[5],Q=($[8]-1)/$[0],ot=(st[8]+1)/st[0],Mt=pt*Q,lt=pt*ot,C=X/(-Q+ot),ft=C*-Q;if(B.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(ft),U.translateZ(C),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),$[10]===-1)U.projectionMatrix.copy(B.projectionMatrix),U.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{const nt=pt+C,A=P+C,b=Mt-ft,V=lt+(X-ft),q=Z*P/A*nt,rt=Y*P/A*nt;U.projectionMatrix.makePerspective(b,V,q,rt,nt,A),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function bt(U,B){B===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(B.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let B=U.near,z=U.far;g.texture!==null&&(g.depthNear>0&&(B=g.depthNear),g.depthFar>0&&(z=g.depthFar)),M.near=E.near=w.near=B,M.far=E.far=w.far=z,(T!==M.near||R!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,R=M.far),M.layers.mask=U.layers.mask|6,w.layers.mask=M.layers.mask&3,E.layers.mask=M.layers.mask&5;const X=U.parent,$=M.cameras;bt(M,X);for(let st=0;st<$.length;st++)bt($[st],X);$.length===2?it(M,w,E):M.projectionMatrix.copy(w.projectionMatrix),wt(U,M,X)};function wt(U,B,z){z===null?U.matrix.copy(B.matrixWorld):(U.matrix.copy(z.matrixWorld),U.matrix.invert(),U.matrix.multiply(B.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(B.projectionMatrix),U.projectionMatrixInverse.copy(B.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=jc*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(U){c=U,u!==null&&(u.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(U){return m[U]};let kt=null;function Kt(U,B){if(f=B.getViewerPose(l||a),p=B,f!==null){const z=f.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let X=!1;z.length!==M.cameras.length&&(M.cameras.length=0,X=!0);for(let P=0;P<z.length;P++){const Z=z[P];let Y=null;if(d!==null)Y=d.getViewport(Z);else{const ot=h.getViewSubImage(u,Z);Y=ot.viewport,P===0&&(t.setRenderTargetTextures(y,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(y))}let Q=x[P];Q===void 0&&(Q=new zn,Q.layers.enable(P),Q.viewport=new Fe,x[P]=Q),Q.matrix.fromArray(Z.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Z.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Y.x,Y.y,Y.width,Y.height),P===0&&(M.matrix.copy(Q.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),X===!0&&M.cameras.push(Q)}const $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const P=h.getDepthInformation(z[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if($&&$.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let P=0;P<z.length;P++){const Z=z[P].camera;if(Z){let Y=m[Z];Y||(Y=new Kh,m[Z]=Y);const Q=h.getCameraImage(Z);Y.sourceTexture=Q}}}}for(let z=0;z<L.length;z++){const X=N[z],$=L[z];X!==null&&$!==void 0&&$.update(X,B,l||a)}kt&&kt(U,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),p=null}const jt=new ou;jt.setAnimationLoop(Kt),this.setAnimationLoop=function(U){kt=U},this.dispose=function(){}}}const Ji=new Mn,qx=new de;function Yx(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Wh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,S,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,_,S):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const _=t.get(m),S=_.envMap,y=_.envMapRotation;S&&(g.envMap.value=S,Ji.copy(y),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),g.envMapRotation.value.setFromMatrix4(qx.makeRotationFromEuler(Ji)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $x(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,S){const y=S.program;i.uniformBlockBinding(_,y)}function l(_,S){let y=s[_.id];y===void 0&&(p(_),y=f(_),s[_.id]=y,_.addEventListener("dispose",g));const L=S.program;i.updateUBOMapping(_,L);const N=t.render.frame;r[_.id]!==N&&(u(_),r[_.id]=N)}function f(_){const S=h();_.__bindingPointIndex=S;const y=n.createBuffer(),L=_.__size,N=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,L,N),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const S=s[_.id],y=_.uniforms,L=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let N=0,H=y.length;N<H;N++){const G=Array.isArray(y[N])?y[N]:[y[N]];for(let w=0,E=G.length;w<E;w++){const x=G[w];if(d(x,N,w,L)===!0){const M=x.__offset,T=Array.isArray(x.value)?x.value:[x.value];let R=0;for(let D=0;D<T.length;D++){const O=T[D],K=v(O);typeof O=="number"||typeof O=="boolean"?(x.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,M+R,x.__data)):O.isMatrix3?(x.__data[0]=O.elements[0],x.__data[1]=O.elements[1],x.__data[2]=O.elements[2],x.__data[3]=0,x.__data[4]=O.elements[3],x.__data[5]=O.elements[4],x.__data[6]=O.elements[5],x.__data[7]=0,x.__data[8]=O.elements[6],x.__data[9]=O.elements[7],x.__data[10]=O.elements[8],x.__data[11]=0):(O.toArray(x.__data,R),R+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,M,x.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,S,y,L){const N=_.value,H=S+"_"+y;if(L[H]===void 0)return typeof N=="number"||typeof N=="boolean"?L[H]=N:L[H]=N.clone(),!0;{const G=L[H];if(typeof N=="number"||typeof N=="boolean"){if(G!==N)return L[H]=N,!0}else if(G.equals(N)===!1)return G.copy(N),!0}return!1}function p(_){const S=_.uniforms;let y=0;const L=16;for(let H=0,G=S.length;H<G;H++){const w=Array.isArray(S[H])?S[H]:[S[H]];for(let E=0,x=w.length;E<x;E++){const M=w[E],T=Array.isArray(M.value)?M.value:[M.value];for(let R=0,D=T.length;R<D;R++){const O=T[R],K=v(O),W=y%L,k=W%K.boundary,it=W+k;y+=k,it!==0&&L-it<K.storage&&(y+=L-it),M.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=y,y+=K.storage}}}const N=y%L;return N>0&&(y+=L-N),_.__size=y,_.__cache={},this}function v(_){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),S}function g(_){const S=_.target;S.removeEventListener("dispose",g);const y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(const _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}class Kx{constructor(t={}){const{canvas:e=Vd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const _=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let L=!1;this._outputColorSpace=vn;let N=0,H=0,G=null,w=-1,E=null;const x=new Fe,M=new Fe;let T=null;const R=new Wt(0);let D=0,O=e.width,K=e.height,W=1,k=null,it=null;const bt=new Fe(0,0,O,K),wt=new Fe(0,0,O,K);let kt=!1;const Kt=new Rl;let jt=!1,U=!1;const B=new de,z=new J,X=new Fe,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function pt(){return G===null?W:1}let P=i;function Z(I,at){return e.getContext(I,at)}try{const I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xl}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),P===null){const at="webgl2";if(P=Z(at,I),P===null)throw Z(at)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Y,Q,ot,Mt,lt,C,ft,nt,A,b,V,q,rt,et,vt,dt,Et,Rt,tt,mt,Tt,yt,St,Bt;function j(){Y=new rg(P),Y.init(),yt=new Hx(P,Y),Q=new J1(P,Y,t,yt),ot=new kx(P,Y),Q.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),Mt=new cg(P),lt=new Tx,C=new Bx(P,Y,ot,lt,Q,yt,Mt),ft=new tg(y),nt=new sg(y),A=new p0(P),St=new Z1(P,A),b=new ag(P,A,Mt,St),V=new fg(P,b,A,Mt),tt=new lg(P,Q,C),dt=new Q1(lt),q=new wx(y,ft,nt,Y,Q,St,dt),rt=new Yx(y,lt),et=new Rx,vt=new Ux(Y),Rt=new K1(y,ft,nt,ot,V,d,c),Et=new Ox(y,V,Q),Bt=new $x(P,Mt,Q,ot),mt=new j1(P,Y,Mt),Tt=new og(P,Y,Mt),Mt.programs=q.programs,y.capabilities=Q,y.extensions=Y,y.properties=lt,y.renderLists=et,y.shadowMap=Et,y.state=ot,y.info=Mt}j();const ht=new Xx(y,P);this.xr=ht,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const I=Y.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Y.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(I){I!==void 0&&(W=I,this.setSize(O,K,!1))},this.getSize=function(I){return I.set(O,K)},this.setSize=function(I,at,ut=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=I,K=at,e.width=Math.floor(I*W),e.height=Math.floor(at*W),ut===!0&&(e.style.width=I+"px",e.style.height=at+"px"),this.setViewport(0,0,I,at)},this.getDrawingBufferSize=function(I){return I.set(O*W,K*W).floor()},this.setDrawingBufferSize=function(I,at,ut){O=I,K=at,W=ut,e.width=Math.floor(I*ut),e.height=Math.floor(at*ut),this.setViewport(0,0,I,at)},this.getCurrentViewport=function(I){return I.copy(x)},this.getViewport=function(I){return I.copy(bt)},this.setViewport=function(I,at,ut,gt){I.isVector4?bt.set(I.x,I.y,I.z,I.w):bt.set(I,at,ut,gt),ot.viewport(x.copy(bt).multiplyScalar(W).round())},this.getScissor=function(I){return I.copy(wt)},this.setScissor=function(I,at,ut,gt){I.isVector4?wt.set(I.x,I.y,I.z,I.w):wt.set(I,at,ut,gt),ot.scissor(M.copy(wt).multiplyScalar(W).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(I){ot.setScissorTest(kt=I)},this.setOpaqueSort=function(I){k=I},this.setTransparentSort=function(I){it=I},this.getClearColor=function(I){return I.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(I=!0,at=!0,ut=!0){let gt=0;if(I){let ct=!1;if(G!==null){const Dt=G.texture.format;ct=Dt===El||Dt===Sl||Dt===yl}if(ct){const Dt=G.texture.type,Ft=Dt===ri||Dt===us||Dt===Pr||Dt===Ir||Dt===_l||Dt===bl,Xt=Rt.getClearColor(),Vt=Rt.getClearAlpha(),Zt=Xt.r,Jt=Xt.g,Yt=Xt.b;Ft?(p[0]=Zt,p[1]=Jt,p[2]=Yt,p[3]=Vt,P.clearBufferuiv(P.COLOR,0,p)):(v[0]=Zt,v[1]=Jt,v[2]=Yt,v[3]=Vt,P.clearBufferiv(P.COLOR,0,v))}else gt|=P.COLOR_BUFFER_BIT}at&&(gt|=P.DEPTH_BUFFER_BIT),ut&&(gt|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Rt.dispose(),et.dispose(),vt.dispose(),lt.dispose(),ft.dispose(),nt.dispose(),V.dispose(),St.dispose(),Bt.dispose(),q.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Je),ht.removeEventListener("sessionend",tr),qe.stop()};function Ct(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const I=Mt.autoReset,at=Et.enabled,ut=Et.autoUpdate,gt=Et.needsUpdate,ct=Et.type;j(),Mt.autoReset=I,Et.enabled=at,Et.autoUpdate=ut,Et.needsUpdate=gt,Et.type=ct}function xt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function _t(I){const at=I.target;at.removeEventListener("dispose",_t),zt(at)}function zt(I){Gt(I),lt.remove(I)}function Gt(I){const at=lt.get(I).programs;at!==void 0&&(at.forEach(function(ut){q.releaseProgram(ut)}),I.isShaderMaterial&&q.releaseShaderCache(I))}this.renderBufferDirect=function(I,at,ut,gt,ct,Dt){at===null&&(at=$);const Ft=ct.isMesh&&ct.matrixWorld.determinant()<0,Xt=ju(I,at,ut,gt,ct);ot.setMaterial(gt,Ft);let Vt=ut.index,Zt=1;if(gt.wireframe===!0){if(Vt=b.getWireframeAttribute(ut),Vt===void 0)return;Zt=2}const Jt=ut.drawRange,Yt=ut.attributes.position;let le=Jt.start*Zt,Me=(Jt.start+Jt.count)*Zt;Dt!==null&&(le=Math.max(le,Dt.start*Zt),Me=Math.min(Me,(Dt.start+Dt.count)*Zt)),Vt!==null?(le=Math.max(le,0),Me=Math.min(Me,Vt.count)):Yt!=null&&(le=Math.max(le,0),Me=Math.min(Me,Yt.count));const Oe=Me-le;if(Oe<0||Oe===1/0)return;St.setup(ct,gt,Xt,ut,Vt);let Ce,Se=mt;if(Vt!==null&&(Ce=A.get(Vt),Se=Tt,Se.setIndex(Ce)),ct.isMesh)gt.wireframe===!0?(ot.setLineWidth(gt.wireframeLinewidth*pt()),Se.setMode(P.LINES)):Se.setMode(P.TRIANGLES);else if(ct.isLine){let $t=gt.linewidth;$t===void 0&&($t=1),ot.setLineWidth($t*pt()),ct.isLineSegments?Se.setMode(P.LINES):ct.isLineLoop?Se.setMode(P.LINE_LOOP):Se.setMode(P.LINE_STRIP)}else ct.isPoints?Se.setMode(P.POINTS):ct.isSprite&&Se.setMode(P.TRIANGLES);if(ct.isBatchedMesh)if(ct._multiDrawInstances!==null)Nr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount,ct._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))Se.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{const $t=ct._multiDrawStarts,De=ct._multiDrawCounts,ge=ct._multiDrawCount,yn=Vt?A.get(Vt).bytesPerElement:1,Ms=lt.get(gt).currentProgram.getUniforms();for(let Sn=0;Sn<ge;Sn++)Ms.setValue(P,"_gl_DrawID",Sn),Se.render($t[Sn]/yn,De[Sn])}else if(ct.isInstancedMesh)Se.renderInstances(le,Oe,ct.count);else if(ut.isInstancedBufferGeometry){const $t=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,De=Math.min(ut.instanceCount,$t);Se.renderInstances(le,Oe,De)}else Se.render(le,Oe)};function ce(I,at,ut){I.transparent===!0&&I.side===nn&&I.forceSinglePass===!1?(I.side=pn,I.needsUpdate=!0,Qr(I,at,ut),I.side=Hi,I.needsUpdate=!0,Qr(I,at,ut),I.side=nn):Qr(I,at,ut)}this.compile=function(I,at,ut=null){ut===null&&(ut=I),m=vt.get(ut),m.init(at),S.push(m),ut.traverseVisible(function(ct){ct.isLight&&ct.layers.test(at.layers)&&(m.pushLight(ct),ct.castShadow&&m.pushShadow(ct))}),I!==ut&&I.traverseVisible(function(ct){ct.isLight&&ct.layers.test(at.layers)&&(m.pushLight(ct),ct.castShadow&&m.pushShadow(ct))}),m.setupLights();const gt=new Set;return I.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;const Dt=ct.material;if(Dt)if(Array.isArray(Dt))for(let Ft=0;Ft<Dt.length;Ft++){const Xt=Dt[Ft];ce(Xt,ut,ct),gt.add(Xt)}else ce(Dt,ut,ct),gt.add(Dt)}),m=S.pop(),gt},this.compileAsync=function(I,at,ut=null){const gt=this.compile(I,at,ut);return new Promise(ct=>{function Dt(){if(gt.forEach(function(Ft){lt.get(Ft).currentProgram.isReady()&&gt.delete(Ft)}),gt.size===0){ct(I);return}setTimeout(Dt,10)}Y.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let ee=null;function an(I){ee&&ee(I)}function Je(){qe.stop()}function tr(){qe.start()}const qe=new ou;qe.setAnimationLoop(an),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(I){ee=I,ht.setAnimationLoop(I),I===null?qe.stop():qe.start()},ht.addEventListener("sessionstart",Je),ht.addEventListener("sessionend",tr),this.render=function(I,at){if(at!==void 0&&at.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),at.parent===null&&at.matrixWorldAutoUpdate===!0&&at.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(at),at=ht.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,at,G),m=vt.get(I,S.length),m.init(at),S.push(m),B.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),Kt.setFromProjectionMatrix(B,ii,at.reversedDepth),U=this.localClippingEnabled,jt=dt.init(this.clippingPlanes,U),g=et.get(I,_.length),g.init(),_.push(g),ht.enabled===!0&&ht.isPresenting===!0){const Dt=y.xr.getDepthSensingMesh();Dt!==null&&Si(Dt,at,-1/0,y.sortObjects)}Si(I,at,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(k,it),st=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,st&&Rt.addToRenderList(g,I),this.info.render.frame++,jt===!0&&dt.beginShadows();const ut=m.state.shadowsArray;Et.render(ut,I,at),jt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const gt=g.opaque,ct=g.transmissive;if(m.setupLights(),at.isArrayCamera){const Dt=at.cameras;if(ct.length>0)for(let Ft=0,Xt=Dt.length;Ft<Xt;Ft++){const Vt=Dt[Ft];er(gt,ct,I,Vt)}st&&Rt.render(I);for(let Ft=0,Xt=Dt.length;Ft<Xt;Ft++){const Vt=Dt[Ft];Xi(g,I,Vt,Vt.viewport)}}else ct.length>0&&er(gt,ct,I,at),st&&Rt.render(I),Xi(g,I,at);G!==null&&H===0&&(C.updateMultisampleRenderTarget(G),C.updateRenderTargetMipmap(G)),I.isScene===!0&&I.onAfterRender(y,I,at),St.resetDefaultState(),w=-1,E=null,S.pop(),S.length>0?(m=S[S.length-1],jt===!0&&dt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Si(I,at,ut,gt){if(I.visible===!1)return;if(I.layers.test(at.layers)){if(I.isGroup)ut=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(at);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Kt.intersectsSprite(I)){gt&&X.setFromMatrixPosition(I.matrixWorld).applyMatrix4(B);const Ft=V.update(I),Xt=I.material;Xt.visible&&g.push(I,Ft,Xt,ut,X.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Kt.intersectsObject(I))){const Ft=V.update(I),Xt=I.material;if(gt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),X.copy(I.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),X.copy(Ft.boundingSphere.center)),X.applyMatrix4(I.matrixWorld).applyMatrix4(B)),Array.isArray(Xt)){const Vt=Ft.groups;for(let Zt=0,Jt=Vt.length;Zt<Jt;Zt++){const Yt=Vt[Zt],le=Xt[Yt.materialIndex];le&&le.visible&&g.push(I,Ft,le,ut,X.z,Yt)}}else Xt.visible&&g.push(I,Ft,Xt,ut,X.z,null)}}const Dt=I.children;for(let Ft=0,Xt=Dt.length;Ft<Xt;Ft++)Si(Dt[Ft],at,ut,gt)}function Xi(I,at,ut,gt){const ct=I.opaque,Dt=I.transmissive,Ft=I.transparent;m.setupLightsView(ut),jt===!0&&dt.setGlobalState(y.clippingPlanes,ut),gt&&ot.viewport(x.copy(gt)),ct.length>0&&Jr(ct,at,ut),Dt.length>0&&Jr(Dt,at,ut),Ft.length>0&&Jr(Ft,at,ut),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function er(I,at,ut,gt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[gt.id]===void 0&&(m.state.transmissionRenderTarget[gt.id]=new ds(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?Vr:ri,minFilter:os,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));const Dt=m.state.transmissionRenderTarget[gt.id],Ft=gt.viewport||x;Dt.setSize(Ft.z*y.transmissionResolutionScale,Ft.w*y.transmissionResolutionScale);const Xt=y.getRenderTarget(),Vt=y.getActiveCubeFace(),Zt=y.getActiveMipmapLevel();y.setRenderTarget(Dt),y.getClearColor(R),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear(),st&&Rt.render(ut);const Jt=y.toneMapping;y.toneMapping=zi;const Yt=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),m.setupLightsView(gt),jt===!0&&dt.setGlobalState(y.clippingPlanes,gt),Jr(I,ut,gt),C.updateMultisampleRenderTarget(Dt),C.updateRenderTargetMipmap(Dt),Y.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Me=0,Oe=at.length;Me<Oe;Me++){const Ce=at[Me],Se=Ce.object,$t=Ce.geometry,De=Ce.material,ge=Ce.group;if(De.side===nn&&Se.layers.test(gt.layers)){const yn=De.side;De.side=pn,De.needsUpdate=!0,jl(Se,ut,gt,$t,De,ge),De.side=yn,De.needsUpdate=!0,le=!0}}le===!0&&(C.updateMultisampleRenderTarget(Dt),C.updateRenderTargetMipmap(Dt))}y.setRenderTarget(Xt,Vt,Zt),y.setClearColor(R,D),Yt!==void 0&&(gt.viewport=Yt),y.toneMapping=Jt}function Jr(I,at,ut){const gt=at.isScene===!0?at.overrideMaterial:null;for(let ct=0,Dt=I.length;ct<Dt;ct++){const Ft=I[ct],Xt=Ft.object,Vt=Ft.geometry,Zt=Ft.group;let Jt=Ft.material;Jt.allowOverride===!0&&gt!==null&&(Jt=gt),Xt.layers.test(ut.layers)&&jl(Xt,at,ut,Vt,Jt,Zt)}}function jl(I,at,ut,gt,ct,Dt){I.onBeforeRender(y,at,ut,gt,ct,Dt),I.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ct.onBeforeRender(y,at,ut,gt,I,Dt),ct.transparent===!0&&ct.side===nn&&ct.forceSinglePass===!1?(ct.side=pn,ct.needsUpdate=!0,y.renderBufferDirect(ut,at,gt,ct,I,Dt),ct.side=Hi,ct.needsUpdate=!0,y.renderBufferDirect(ut,at,gt,ct,I,Dt),ct.side=nn):y.renderBufferDirect(ut,at,gt,ct,I,Dt),I.onAfterRender(y,at,ut,gt,ct,Dt)}function Qr(I,at,ut){at.isScene!==!0&&(at=$);const gt=lt.get(I),ct=m.state.lights,Dt=m.state.shadowsArray,Ft=ct.state.version,Xt=q.getParameters(I,ct.state,Dt,at,ut),Vt=q.getProgramCacheKey(Xt);let Zt=gt.programs;gt.environment=I.isMeshStandardMaterial?at.environment:null,gt.fog=at.fog,gt.envMap=(I.isMeshStandardMaterial?nt:ft).get(I.envMap||gt.environment),gt.envMapRotation=gt.environment!==null&&I.envMap===null?at.environmentRotation:I.envMapRotation,Zt===void 0&&(I.addEventListener("dispose",_t),Zt=new Map,gt.programs=Zt);let Jt=Zt.get(Vt);if(Jt!==void 0){if(gt.currentProgram===Jt&&gt.lightsStateVersion===Ft)return Ql(I,Xt),Jt}else Xt.uniforms=q.getUniforms(I),I.onBeforeCompile(Xt,y),Jt=q.acquireProgram(Xt,Vt),Zt.set(Vt,Jt),gt.uniforms=Xt.uniforms;const Yt=gt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Yt.clippingPlanes=dt.uniform),Ql(I,Xt),gt.needsLights=Qu(I),gt.lightsStateVersion=Ft,gt.needsLights&&(Yt.ambientLightColor.value=ct.state.ambient,Yt.lightProbe.value=ct.state.probe,Yt.directionalLights.value=ct.state.directional,Yt.directionalLightShadows.value=ct.state.directionalShadow,Yt.spotLights.value=ct.state.spot,Yt.spotLightShadows.value=ct.state.spotShadow,Yt.rectAreaLights.value=ct.state.rectArea,Yt.ltc_1.value=ct.state.rectAreaLTC1,Yt.ltc_2.value=ct.state.rectAreaLTC2,Yt.pointLights.value=ct.state.point,Yt.pointLightShadows.value=ct.state.pointShadow,Yt.hemisphereLights.value=ct.state.hemi,Yt.directionalShadowMap.value=ct.state.directionalShadowMap,Yt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Yt.spotShadowMap.value=ct.state.spotShadowMap,Yt.spotLightMatrix.value=ct.state.spotLightMatrix,Yt.spotLightMap.value=ct.state.spotLightMap,Yt.pointShadowMap.value=ct.state.pointShadowMap,Yt.pointShadowMatrix.value=ct.state.pointShadowMatrix),gt.currentProgram=Jt,gt.uniformsList=null,Jt}function Jl(I){if(I.uniformsList===null){const at=I.currentProgram.getUniforms();I.uniformsList=Ba.seqWithValue(at.seq,I.uniforms)}return I.uniformsList}function Ql(I,at){const ut=lt.get(I);ut.outputColorSpace=at.outputColorSpace,ut.batching=at.batching,ut.batchingColor=at.batchingColor,ut.instancing=at.instancing,ut.instancingColor=at.instancingColor,ut.instancingMorph=at.instancingMorph,ut.skinning=at.skinning,ut.morphTargets=at.morphTargets,ut.morphNormals=at.morphNormals,ut.morphColors=at.morphColors,ut.morphTargetsCount=at.morphTargetsCount,ut.numClippingPlanes=at.numClippingPlanes,ut.numIntersection=at.numClipIntersection,ut.vertexAlphas=at.vertexAlphas,ut.vertexTangents=at.vertexTangents,ut.toneMapping=at.toneMapping}function ju(I,at,ut,gt,ct){at.isScene!==!0&&(at=$),C.resetTextureUnits();const Dt=at.fog,Ft=gt.isMeshStandardMaterial?at.environment:null,Xt=G===null?y.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:qs,Vt=(gt.isMeshStandardMaterial?nt:ft).get(gt.envMap||Ft),Zt=gt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,Jt=!!ut.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),Yt=!!ut.morphAttributes.position,le=!!ut.morphAttributes.normal,Me=!!ut.morphAttributes.color;let Oe=zi;gt.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Oe=y.toneMapping);const Ce=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Se=Ce!==void 0?Ce.length:0,$t=lt.get(gt),De=m.state.lights;if(jt===!0&&(U===!0||I!==E)){const hn=I===E&&gt.id===w;dt.setState(gt,I,hn)}let ge=!1;gt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==De.state.version||$t.outputColorSpace!==Xt||ct.isBatchedMesh&&$t.batching===!1||!ct.isBatchedMesh&&$t.batching===!0||ct.isBatchedMesh&&$t.batchingColor===!0&&ct.colorTexture===null||ct.isBatchedMesh&&$t.batchingColor===!1&&ct.colorTexture!==null||ct.isInstancedMesh&&$t.instancing===!1||!ct.isInstancedMesh&&$t.instancing===!0||ct.isSkinnedMesh&&$t.skinning===!1||!ct.isSkinnedMesh&&$t.skinning===!0||ct.isInstancedMesh&&$t.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&$t.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&$t.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&$t.instancingMorph===!1&&ct.morphTexture!==null||$t.envMap!==Vt||gt.fog===!0&&$t.fog!==Dt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==dt.numPlanes||$t.numIntersection!==dt.numIntersection)||$t.vertexAlphas!==Zt||$t.vertexTangents!==Jt||$t.morphTargets!==Yt||$t.morphNormals!==le||$t.morphColors!==Me||$t.toneMapping!==Oe||$t.morphTargetsCount!==Se)&&(ge=!0):(ge=!0,$t.__version=gt.version);let yn=$t.currentProgram;ge===!0&&(yn=Qr(gt,at,ct));let Ms=!1,Sn=!1,nr=!1;const Ue=yn.getUniforms(),Dn=$t.uniforms;if(ot.useProgram(yn.program)&&(Ms=!0,Sn=!0,nr=!0),gt.id!==w&&(w=gt.id,Sn=!0),Ms||E!==I){ot.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ue.setValue(P,"projectionMatrix",I.projectionMatrix),Ue.setValue(P,"viewMatrix",I.matrixWorldInverse);const gn=Ue.map.cameraPosition;gn!==void 0&&gn.setValue(P,z.setFromMatrixPosition(I.matrixWorld)),Q.logarithmicDepthBuffer&&Ue.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&Ue.setValue(P,"isOrthographic",I.isOrthographicCamera===!0),E!==I&&(E=I,Sn=!0,nr=!0)}if(ct.isSkinnedMesh){Ue.setOptional(P,ct,"bindMatrix"),Ue.setOptional(P,ct,"bindMatrixInverse");const hn=ct.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ue.setValue(P,"boneTexture",hn.boneTexture,C))}ct.isBatchedMesh&&(Ue.setOptional(P,ct,"batchingTexture"),Ue.setValue(P,"batchingTexture",ct._matricesTexture,C),Ue.setOptional(P,ct,"batchingIdTexture"),Ue.setValue(P,"batchingIdTexture",ct._indirectTexture,C),Ue.setOptional(P,ct,"batchingColorTexture"),ct._colorsTexture!==null&&Ue.setValue(P,"batchingColorTexture",ct._colorsTexture,C));const Un=ut.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&tt.update(ct,ut,yn),(Sn||$t.receiveShadow!==ct.receiveShadow)&&($t.receiveShadow=ct.receiveShadow,Ue.setValue(P,"receiveShadow",ct.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(Dn.envMap.value=Vt,Dn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&at.environment!==null&&(Dn.envMapIntensity.value=at.environmentIntensity),Sn&&(Ue.setValue(P,"toneMappingExposure",y.toneMappingExposure),$t.needsLights&&Ju(Dn,nr),Dt&&gt.fog===!0&&rt.refreshFogUniforms(Dn,Dt),rt.refreshMaterialUniforms(Dn,gt,W,K,m.state.transmissionRenderTarget[I.id]),Ba.upload(P,Jl($t),Dn,C)),gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(Ba.upload(P,Jl($t),Dn,C),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&Ue.setValue(P,"center",ct.center),Ue.setValue(P,"modelViewMatrix",ct.modelViewMatrix),Ue.setValue(P,"normalMatrix",ct.normalMatrix),Ue.setValue(P,"modelMatrix",ct.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){const hn=gt.uniformsGroups;for(let gn=0,xo=hn.length;gn<xo;gn++){const qi=hn[gn];Bt.update(qi,yn),Bt.bind(qi,yn)}}return yn}function Ju(I,at){I.ambientLightColor.needsUpdate=at,I.lightProbe.needsUpdate=at,I.directionalLights.needsUpdate=at,I.directionalLightShadows.needsUpdate=at,I.pointLights.needsUpdate=at,I.pointLightShadows.needsUpdate=at,I.spotLights.needsUpdate=at,I.spotLightShadows.needsUpdate=at,I.rectAreaLights.needsUpdate=at,I.hemisphereLights.needsUpdate=at}function Qu(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(I,at,ut){const gt=lt.get(I);gt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),lt.get(I.texture).__webglTexture=at,lt.get(I.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:ut,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,at){const ut=lt.get(I);ut.__webglFramebuffer=at,ut.__useDefaultFramebuffer=at===void 0};const td=P.createFramebuffer();this.setRenderTarget=function(I,at=0,ut=0){G=I,N=at,H=ut;let gt=!0,ct=null,Dt=!1,Ft=!1;if(I){const Vt=lt.get(I);if(Vt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(P.FRAMEBUFFER,null),gt=!1;else if(Vt.__webglFramebuffer===void 0)C.setupRenderTarget(I);else if(Vt.__hasExternalTextures)C.rebindTextures(I,lt.get(I.texture).__webglTexture,lt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Yt=I.depthTexture;if(Vt.__boundDepthTexture!==Yt){if(Yt!==null&&lt.has(Yt)&&(I.width!==Yt.image.width||I.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(I)}}const Zt=I.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ft=!0);const Jt=lt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Jt[at])?ct=Jt[at][ut]:ct=Jt[at],Dt=!0):I.samples>0&&C.useMultisampledRTT(I)===!1?ct=lt.get(I).__webglMultisampledFramebuffer:Array.isArray(Jt)?ct=Jt[ut]:ct=Jt,x.copy(I.viewport),M.copy(I.scissor),T=I.scissorTest}else x.copy(bt).multiplyScalar(W).floor(),M.copy(wt).multiplyScalar(W).floor(),T=kt;if(ut!==0&&(ct=td),ot.bindFramebuffer(P.FRAMEBUFFER,ct)&&gt&&ot.drawBuffers(I,ct),ot.viewport(x),ot.scissor(M),ot.setScissorTest(T),Dt){const Vt=lt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt.__webglTexture,ut)}else if(Ft){const Vt=at;for(let Zt=0;Zt<I.textures.length;Zt++){const Jt=lt.get(I.textures[Zt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Zt,Jt.__webglTexture,ut,Vt)}}else if(I!==null&&ut!==0){const Vt=lt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Vt.__webglTexture,ut)}w=-1},this.readRenderTargetPixels=function(I,at,ut,gt,ct,Dt,Ft,Xt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=lt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Vt=Vt[Ft]),Vt){ot.bindFramebuffer(P.FRAMEBUFFER,Vt);try{const Zt=I.textures[Xt],Jt=Zt.format,Yt=Zt.type;if(!Q.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}at>=0&&at<=I.width-gt&&ut>=0&&ut<=I.height-ct&&(I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xt),P.readPixels(at,ut,gt,ct,yt.convert(Jt),yt.convert(Yt),Dt))}finally{const Zt=G!==null?lt.get(G).__webglFramebuffer:null;ot.bindFramebuffer(P.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(I,at,ut,gt,ct,Dt,Ft,Xt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=lt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Vt=Vt[Ft]),Vt)if(at>=0&&at<=I.width-gt&&ut>=0&&ut<=I.height-ct){ot.bindFramebuffer(P.FRAMEBUFFER,Vt);const Zt=I.textures[Xt],Jt=Zt.format,Yt=Zt.type;if(!Q.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const le=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.bufferData(P.PIXEL_PACK_BUFFER,Dt.byteLength,P.STREAM_READ),I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xt),P.readPixels(at,ut,gt,ct,yt.convert(Jt),yt.convert(Yt),0);const Me=G!==null?lt.get(G).__webglFramebuffer:null;ot.bindFramebuffer(P.FRAMEBUFFER,Me);const Oe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Wd(P,Oe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Dt),P.deleteBuffer(le),P.deleteSync(Oe),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,at=null,ut=0){const gt=Math.pow(2,-ut),ct=Math.floor(I.image.width*gt),Dt=Math.floor(I.image.height*gt),Ft=at!==null?at.x:0,Xt=at!==null?at.y:0;C.setTexture2D(I,0),P.copyTexSubImage2D(P.TEXTURE_2D,ut,0,0,Ft,Xt,ct,Dt),ot.unbindTexture()};const ed=P.createFramebuffer(),nd=P.createFramebuffer();this.copyTextureToTexture=function(I,at,ut=null,gt=null,ct=0,Dt=null){Dt===null&&(ct!==0?(Nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Dt=ct,ct=0):Dt=0);let Ft,Xt,Vt,Zt,Jt,Yt,le,Me,Oe;const Ce=I.isCompressedTexture?I.mipmaps[Dt]:I.image;if(ut!==null)Ft=ut.max.x-ut.min.x,Xt=ut.max.y-ut.min.y,Vt=ut.isBox3?ut.max.z-ut.min.z:1,Zt=ut.min.x,Jt=ut.min.y,Yt=ut.isBox3?ut.min.z:0;else{const Un=Math.pow(2,-ct);Ft=Math.floor(Ce.width*Un),Xt=Math.floor(Ce.height*Un),I.isDataArrayTexture?Vt=Ce.depth:I.isData3DTexture?Vt=Math.floor(Ce.depth*Un):Vt=1,Zt=0,Jt=0,Yt=0}gt!==null?(le=gt.x,Me=gt.y,Oe=gt.z):(le=0,Me=0,Oe=0);const Se=yt.convert(at.format),$t=yt.convert(at.type);let De;at.isData3DTexture?(C.setTexture3D(at,0),De=P.TEXTURE_3D):at.isDataArrayTexture||at.isCompressedArrayTexture?(C.setTexture2DArray(at,0),De=P.TEXTURE_2D_ARRAY):(C.setTexture2D(at,0),De=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,at.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,at.unpackAlignment);const ge=P.getParameter(P.UNPACK_ROW_LENGTH),yn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ms=P.getParameter(P.UNPACK_SKIP_PIXELS),Sn=P.getParameter(P.UNPACK_SKIP_ROWS),nr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ce.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ce.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Zt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Jt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Yt);const Ue=I.isDataArrayTexture||I.isData3DTexture,Dn=at.isDataArrayTexture||at.isData3DTexture;if(I.isDepthTexture){const Un=lt.get(I),hn=lt.get(at),gn=lt.get(Un.__renderTarget),xo=lt.get(hn.__renderTarget);ot.bindFramebuffer(P.READ_FRAMEBUFFER,gn.__webglFramebuffer),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,xo.__webglFramebuffer);for(let qi=0;qi<Vt;qi++)Ue&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,lt.get(I).__webglTexture,ct,Yt+qi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,lt.get(at).__webglTexture,Dt,Oe+qi)),P.blitFramebuffer(Zt,Jt,Ft,Xt,le,Me,Ft,Xt,P.DEPTH_BUFFER_BIT,P.NEAREST);ot.bindFramebuffer(P.READ_FRAMEBUFFER,null),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(ct!==0||I.isRenderTargetTexture||lt.has(I)){const Un=lt.get(I),hn=lt.get(at);ot.bindFramebuffer(P.READ_FRAMEBUFFER,ed),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,nd);for(let gn=0;gn<Vt;gn++)Ue?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Un.__webglTexture,ct,Yt+gn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Un.__webglTexture,ct),Dn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,hn.__webglTexture,Dt,Oe+gn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,hn.__webglTexture,Dt),ct!==0?P.blitFramebuffer(Zt,Jt,Ft,Xt,le,Me,Ft,Xt,P.COLOR_BUFFER_BIT,P.NEAREST):Dn?P.copyTexSubImage3D(De,Dt,le,Me,Oe+gn,Zt,Jt,Ft,Xt):P.copyTexSubImage2D(De,Dt,le,Me,Zt,Jt,Ft,Xt);ot.bindFramebuffer(P.READ_FRAMEBUFFER,null),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Dn?I.isDataTexture||I.isData3DTexture?P.texSubImage3D(De,Dt,le,Me,Oe,Ft,Xt,Vt,Se,$t,Ce.data):at.isCompressedArrayTexture?P.compressedTexSubImage3D(De,Dt,le,Me,Oe,Ft,Xt,Vt,Se,Ce.data):P.texSubImage3D(De,Dt,le,Me,Oe,Ft,Xt,Vt,Se,$t,Ce):I.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Dt,le,Me,Ft,Xt,Se,$t,Ce.data):I.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Dt,le,Me,Ce.width,Ce.height,Se,Ce.data):P.texSubImage2D(P.TEXTURE_2D,Dt,le,Me,Ft,Xt,Se,$t,Ce);P.pixelStorei(P.UNPACK_ROW_LENGTH,ge),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ms),P.pixelStorei(P.UNPACK_SKIP_ROWS,Sn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,nr),Dt===0&&at.generateMipmaps&&P.generateMipmap(De),ot.unbindTexture()},this.initRenderTarget=function(I){lt.get(I).__webglFramebuffer===void 0&&C.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?C.setTextureCube(I,0):I.isData3DTexture?C.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?C.setTexture2DArray(I,0):C.setTexture2D(I,0),ot.unbindTexture()},this.resetState=function(){N=0,H=0,G=null,ot.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}const oh=(n,t)=>n*4096+t;function gr(n,t,e,i,s,r){const a=s-e,o=r-i,c=a*a+o*o||1e-9,l=Math.max(0,Math.min(1,((n-e)*a+(t-i)*o)/c)),f=e+a*l,h=i+o*l;return{t:l,x:f,z:h,d:Math.hypot(n-f,t-h)}}class Aa{constructor(t){this.s=t,this.m=new Map}add(t,e,i,s,r){const a=this.s;for(let o=Math.floor(t/a);o<=Math.floor(i/a);o++)for(let c=Math.floor(e/a);c<=Math.floor(s/a);c++){const l=oh(o+2048,c+2048),f=this.m.get(l);f?f.push(r):this.m.set(l,[r])}}at(t,e){return this.m.get(oh(Math.floor(t/this.s)+2048,Math.floor(e/this.s)+2048))||[]}}const Zx={motorway:.75,trunk:.8,motorway_link:1,trunk_link:1,secondary:1,tertiary:1.05,pedestrian:1.1,residential:1.25,unclassified:1.2,service:2.2,track:4};class jx{constructor(t,e,i){Object.assign(this,t),this.hm=e,this.treeData=i,this.w=this.nx*this.cell,this.h=this.nz*this.cell,this.x1=this.x0+this.w,this.z1=this.z0+this.h,this.ramps=[],this.segs=new Aa(32),this.walls=new Aa(24),this.trunks=new Aa(12),this.props=new Aa(12),this.adj=this.nodes.map(()=>[]),this.ways.forEach((s,r)=>{var a,o;for(let c=0;c+1<s.n.length;c++){const[l,f]=this.nodes[s.n[c]],[h,u]=this.nodes[s.n[c+1]],d=s.w/2+3,p=Math.hypot(h-l,u-f),v={ax:l,az:f,bx:h,bz:u,w:s.w,way:r,ha:(a=s.h)==null?void 0:a[c],hb:(o=s.h)==null?void 0:o[c+1],c:s.c};this.segs.add(Math.min(l,h)-d,Math.min(f,u)-d,Math.max(l,h)+d,Math.max(f,u)+d,v);const g=p*(Zx[s.c]||1.5);this.adj[s.n[c]].push({to:s.n[c+1],cost:g,way:r,len:p}),this.adj[s.n[c+1]].push({to:s.n[c],cost:s.o&&s.h?g*6:g,way:r,len:p})}}),this.buildings.forEach((s,r)=>{let a=1e9,o=1e9,c=-1e9,l=-1e9,f=1e9,h=-1e9;for(const[u,d]of s.p){a=Math.min(a,u),o=Math.min(o,d),c=Math.max(c,u),l=Math.max(l,d);const p=this.terrain(u,d);f=Math.min(f,p),h=Math.max(h,p)}if(s.id=r,s.lo=f,s.hi=h,s.cx=(a+c)/2,s.cz=(o+l)/2,s.box=[a,o,c,l],s.floor=h,s.k==="brick"||s.lm){let u=1e9;const d=s.p.map(([p,v])=>{let g=1e9;for(const m of this.segs.at(p,v))m.ha===void 0&&m.c!=="service"&&(g=Math.min(g,gr(p,v,m.ax,m.az,m.bx,m.bz).d));return u=Math.min(u,g),g});if(u<40){const p=s.p.filter((v,g)=>d[g]<u+3).map(([v,g])=>this.terrain(v,g));s.floor=p.reduce((v,g)=>v+g,0)/p.length+.15}}s.k!=="canopy"&&this.walls.add(a-3,o-3,c+3,l+3,s)}),this.trees=[];for(let s=0;s<i.length;s+=4){const r={x:this.x0+i[s]/10,z:this.z0+i[s+1]/10,k:i[s+2],s:i[s+3]/200};this.trees.push(r),this.trunks.add(r.x-2,r.z-2,r.x+2,r.z+2,r)}this.markMain()}terrain(t,e){const i=Math.max(0,Math.min(this.nx-1e-4,(t-this.x0)/this.cell)),s=Math.max(0,Math.min(this.nz-1e-4,(e-this.z0)/this.cell)),r=i|0,a=s|0,o=i-r,c=s-a,l=this.nx+1,f=a*l+r,h=this.hm,u=h[f],d=h[f+1],p=h[f+l],v=h[f+l+1];return(o+c<=1?u+(d-u)*o+(p-u)*c:v+(p-v)*(1-o)+(d-v)*(1-c))/100}surface(t,e,i=1e9,s={}){s.h=this.terrain(t,e),s.road=!1,s.way=-1,s.deck=!1,s.ramp=!1;let r=1e9;for(const a of this.segs.at(t,e)){const o=gr(t,e,a.ax,a.az,a.bx,a.bz);if(!(o.d>a.w/2+.6))if(a.ha!==void 0){const c=a.ha+(a.hb-a.ha)*o.t+.16;i>c-2.4&&c>s.h-.8&&(c>s.h&&(s.h=c),s.road=s.deck=!0,s.way=a.way,r=-1)}else s.deck||(s.road=!0,o.d<r&&(r=o.d,s.way=a.way))}s.road&&!s.deck&&(s.h+=.14);for(const a of this.ramps){const o=t-a.x,c=e-a.z;if(o*o+c*c>100)continue;const l=o*Math.sin(a.a)+c*Math.cos(a.a),f=o*Math.cos(a.a)-c*Math.sin(a.a);if(l>0&&l<a.len&&Math.abs(f)<a.w/2){const h=a.y+a.h*l/a.len;i>h-1.3&&h>s.h&&(s.h=h,s.ramp=s.road=!0)}}return s}collide(t,e,i){let s=null;for(const a of this.walls.at(t.x,t.z)){if(t.x<a.box[0]-e||t.x>a.box[2]+e||t.z<a.box[1]-e||t.z>a.box[3]+e||i>a.hi+(a.top||6))continue;const o=this.nearestWall(a,t.x,t.z);if(!o.inside&&o.d>=e)continue;let c=t.x-o.x,l=t.z-o.z;const f=Math.hypot(c,l)||1e-6;c/=f,l/=f,o.inside&&(c=-c,l=-l),t.x=o.x+c*e,t.z=o.z+l*e,s={nx:c,nz:l,kind:"wall"}}for(const a of this.segs.at(t.x,t.z)){if(a.ha===void 0||!this.ways[a.way].b)continue;const o=gr(t.x,t.z,a.ax,a.az,a.bx,a.bz),c=a.w/2-e*.9;if(o.t<=0||o.t>=1||o.d<c||o.d>a.w/2+1||Math.abs(i-(a.ha+(a.hb-a.ha)*o.t))>1.3)continue;const l=(o.x-t.x)/o.d,f=(o.z-t.z)/o.d,h=this.surface(t.x-l*3,t.z-f*3,i+.5,{});h.road&&Math.abs(h.h-i)<1.5||(t.x=o.x-l*c,t.z=o.z-f*c,s={nx:l,nz:f,kind:"rail"})}const r=(a,o,c)=>{const l=t.x-a.x,f=t.z-a.z,h=Math.hypot(l,f);if(h<e+o){const u=l/(h||1),d=f/(h||1);t.x=a.x+u*(e+o),t.z=a.z+d*(e+o),s={nx:u,nz:d,kind:c}}};if(i<this.terrain(t.x,t.z)+5)for(const a of this.trunks.at(t.x,t.z))a.gone||r(a,.38*a.s,"tree");for(const a of this.props.at(t.x,t.z))i<a.y+(a.h||3)&&r(a,a.r,"prop");return s}addProp(t,e,i,s=3){this.props.add(t-i-2,e-i-2,t+i+2,e+i+2,{x:t,z:e,r:i,h:s,y:this.terrain(t,e)})}nearestWall(t,e,i){let s={d:1e9},r=!1;const a=t.p;for(let o=0,c=a.length-1;o<a.length;c=o++){const[l,f]=a[c],[h,u]=a[o],d=gr(e,i,l,f,h,u);d.d<s.d&&(s=d),f>i!=u>i&&e<(h-l)*(i-f)/(u-f)+l&&(r=!r)}return s.inside=r,s}inBuilding(t,e,i=0){for(const s of this.walls.at(t,e)){const r=this.nearestWall(s,t,e);if(r.inside||r.d<i)return s}return null}markMain(){const t=new Int32Array(this.nodes.length).fill(-1);let e=-1,i=0;for(let s=0,r=0;s<t.length;s++){if(t[s]>=0)continue;const a=[s];t[s]=r;let o=0;for(;a.length;){const c=a.pop();o++;for(const l of this.adj[c])t[l.to]<0&&(t[l.to]=r,a.push(l.to))}o>i&&(i=o,e=r),r++}this.main=Array.from(t,s=>s===e)}nearestNode(t,e,i=null,s=!1){let r=-1,a=1e18;for(let o=0;o<this.nodes.length;o++){if(!this.main[o])continue;const c=this.nodes[o];let l=(c[0]-t)**2+(c[1]-e)**2;if(l<a&&s)a=l,r=o;else if(l<a){if(i!==null&&this.adj[o].every(f=>this.ways[f.way].h)){const f=this.ways[this.adj[o][0].way];Math.abs(f.h[f.n.indexOf(o)]-i)>3&&(l+=6400)}else i===null&&this.adj[o].every(f=>this.ways[f.way].h)&&(l+=2500);l<a&&(a=l,r=o)}}return r}route(t,e){const i=this.nodes,s=i[e],r=new Map([[t,0]]),a=new Map,o=[[0,t]],c=new Set,l=u=>Math.hypot(i[u][0]-s[0],i[u][1]-s[1])*.75;for(;o.length;){const u=o[0],d=o.pop();if(o.length){o[0]=d;for(let v=0;;){let g=2*v+1;if(g>=o.length||(g+1<o.length&&o[g+1][0]<o[g][0]&&g++,o[g][0]>=o[v][0]))break;[o[g],o[v]]=[o[v],o[g]],v=g}}const p=u[1];if(p===e)break;if(!c.has(p)){c.add(p);for(const v of this.adj[p]){const g=r.get(p)+v.cost;if(!(g>=(r.get(v.to)??1e18))){r.set(v.to,g),a.set(v.to,{u:p,way:v.way}),o.push([g+l(v.to),v.to]);for(let m=o.length-1;m>0;){const _=m-1>>1;if(o[_][0]<=o[m][0])break;[o[_],o[m]]=[o[m],o[_]],m=_}}}}}if(t!==e&&!a.has(e))return null;const f=[e];let h=e;for(;h!==t;)h=a.get(h).u,f.push(h);return f.reverse()}path(t,{closed:e=!1,step:i=4,smooth:s=3}={}){let r=t.map((a,o)=>{const c=t[o+1]??t[o-1];let l=null;for(const f of this.adj[a])if(f.to===c){const h=this.ways[f.way];h.h&&(l=h.h[h.n.indexOf(a)]+.16)}return{x:this.nodes[a][0],z:this.nodes[a][1],y:l??this.terrain(...this.nodes[a])+.14}}).filter((a,o,c)=>!o||Math.hypot(a.x-c[o-1].x,a.z-c[o-1].z)>.5);r=ch(r,i,e);for(let a=0;a<s;a++)r=r.map((o,c)=>{const l=r.length,f=e?r[(c+l-1)%l]:r[Math.max(0,c-1)],h=e?r[(c+1)%l]:r[Math.min(l-1,c+1)];return{x:(f.x+2*o.x+h.x)/4,y:o.y,z:(f.z+2*o.z+h.z)/4}});r=ch(r,i,e);for(const a of r)a.y=this.surface(a.x,a.z,a.y+1.6).h;return r}loop(t){const e=t.map(([s,r])=>this.nearestNode(s,r,null,!0));let i=[];e.forEach((s,r)=>{const a=this.route(s,e[(r+1)%e.length]);a&&(i=i.concat(a.slice(0,-1)))});for(let s=!0;s;){s=!1;const r=i.length;for(let a=0;a<r;a++)if(i[(a+r-1)%r]===i[(a+1)%r]){const o=new Set([a,(a+1)%r]);i=i.filter((c,l)=>!o.has(l)),s=!0;break}}return this.path(i,{closed:!0})}}function ch(n,t,e){const i=e?[...n,n[0]]:n,s=[0];for(let c=1;c<i.length;c++)s.push(s[c-1]+Math.hypot(i[c].x-i[c-1].x,i[c].z-i[c-1].z));const r=s[s.length-1],a=Math.max(2,Math.round(r/t)),o=[];for(let c=0,l=0;c<(e?a:a+1);c++){const f=Math.min(r,c*r/a);for(;l<i.length-2&&s[l+1]<f;)l++;const h=(f-s[l])/(s[l+1]-s[l]||1),u=i[l],d=i[l+1];o.push({x:u.x+(d.x-u.x)*h,y:u.y+(d.y-u.y)*h,z:u.z+(d.z-u.z)*h})}return o}function Pn(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Ie;let l=0;for(let f=0;f<n.length;++f){const h=n[f];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(e){let f=0;const h=[];for(let u=0;u<n.length;++u){const d=n[u].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+f);f+=n[u].attributes.position.count}c.setIndex(h)}for(const f in r){const h=lh(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(const f in a){const h=a[f][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let u=0;u<h;++u){const d=[];for(let v=0;v<a[f].length;++v)d.push(a[f][v][u]);const p=lh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(p)}}return c}function lh(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const f=n[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}const a=new t(r),o=new Re(a,e,i);let c=0;for(let l=0;l<n.length;++l){const f=n[l];if(f.isInterleavedBufferAttribute){const h=c/e;for(let u=0,d=f.count;u<d;u++)for(let p=0;p<e;p++){const v=f.getComponent(u,p);o.setComponent(u+h,p,v)}}else a.set(f.array,c);c+=f.count*e}return s!==void 0&&(o.gpuType=s),o}const Ra=new Wt,Jx=new de,Qx=new Vi,t2=new Mn,e2=new J,n2=new J;function In(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function kr(n,t){Ra.set(t);const e=n.attributes.position.count,i=new Float32Array(e*3);for(let s=0;s<e;s++)i[s*3]=Ra.r,i[s*3+1]=Ra.g,i[s*3+2]=Ra.b;return n.setAttribute("color",new Re(i,3)),n}class Ht{constructor(){this.parts=[],this.glow=[]}add(t,e,i=0,s=0,r=0,a=0,o=0,c=0,l=1,f=l,h=l,u=!1){return t.index?t=t.toNonIndexed():t=t.clone(),t.deleteAttribute("uv"),t.applyMatrix4(Jx.compose(e2.set(i,s,r),Qx.setFromEuler(t2.set(a,o,c)),n2.set(l,f,h))),(u?this.glow:this.parts).push(kr(t,e)),this}box(t,e,i,s,r,a,o,c=0,l=!1){return this.add(new Cn(s,r,a),o,t,e+r/2,i,0,c,0,1,1,1,l)}cyl(t,e,i,s,r,a,o,c=12,l=!1){return this.add(new ue(r,s,a,c),o,t,e+a/2,i,0,0,0,1,1,1,l)}ball(t,e,i,s,r,a=!1,o=1){return this.add(new Pe(s,14,10),r,t,e,i,0,0,0,1,o,1,a)}gable(t,e,i,s,r,a,o,c=!1){const l=s/2,f=a/2,h=new Ie,u=c?[[-l,0,-f],[l,0,-f],[l,0,f],[-l,0,f],[0,r,-f],[0,r,f]]:[[-l,0,f],[-l,0,-f],[l,0,-f],[l,0,f],[-l,r,0],[l,r,0]],d=[[0,4,1],[2,5,3],[0,3,5],[0,5,4],[1,4,5],[1,5,2],[0,1,2],[0,2,3]].flat().flatMap(p=>u[p]);return h.setAttribute("position",new me(d,3)),h.computeVertexNormals(),this.add(h,o,t,e,i)}hip(t,e,i,s,r,a,o,c=.25){const l=new ue(c*Math.SQRT1_2,Math.SQRT1_2,1,4,1);l.rotateY(Math.PI/4);const f=l.toNonIndexed();return f.computeVertexNormals(),this.add(f,o,t,e+r/2,i,0,0,0,s,r,a)}beam(t,e,i,s,r=!1,a=5){const o=new J(e[0]-t[0],e[1]-t[1],e[2]-t[2]),c=o.length(),l=new ue(i,i,c,a).toNonIndexed();return l.deleteAttribute("uv"),l.applyQuaternion(new Vi().setFromUnitVectors(new J(0,1,0),o.normalize())),l.translate((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),(r?this.glow:this.parts).push(kr(l,s)),this}mesh(t,e){const i=new _e;if(this.parts.length){const s=new se(Pn(this.parts),t);s.castShadow=s.receiveShadow=!0,i.add(s)}return this.glow.length&&i.add(new se(Pn(this.glow),e)),i}}function Ln(n,t,e){const i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function Bn(n,t=!0){const e=new yp(n);return e.colorSpace=vn,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Za),e}function Xr(n,t,e,{bg:i="#22351f",fg:s="#ffe9b8",font:r="Georgia, serif",weight:a=700,vertical:o=!1,border:c=!0,glow:l=.55}={}){const h=Math.max(48,Math.round(512*e/t)),u=o?160:512,d=o?Math.round(160*e/t):h,p=Ln(u,d,g=>{if(g.fillStyle=i,g.fillRect(0,0,u,d),c&&(g.strokeStyle=s,g.lineWidth=5,g.strokeRect(7,7,u-14,d-14)),g.fillStyle=s,g.textAlign="center",g.textBaseline="middle",o){const m=d/(n.length+.6);g.font=`${a} ${Math.min(m*.95,u*.8)}px ${r}`,[...n].forEach((_,S)=>g.fillText(_,u/2,m*(S+.8)))}else{const m=n.split(`
`);let _=d/m.length*.72;g.font=`${a} ${_}px ${r}`;const S=Math.max(...m.map(y=>g.measureText(y).width));S>u*.9&&(_*=u*.9/S,g.font=`${a} ${_}px ${r}`),m.forEach((y,L)=>g.fillText(y,u/2,d/2+(L-(m.length-1)/2)*_*1.12))}}),v=Bn(p,!1);return new se(new $n(t,e),new ln({map:v,emissive:16777215,emissiveMap:v,emissiveIntensity:l}))}function i2(n,t,e,i,s,r="Impact, sans-serif"){const a=Ln(1024,Math.round(1024*e/t),(o,c,l)=>{o.textAlign="center",o.textBaseline="middle";let f=l*.92;o.font=`700 ${f}px ${r}`;const h=o.measureText(n).width;h>c*.94&&(f*=c*.94/h,o.font=`700 ${f}px ${r}`),o.lineJoin="round",o.lineWidth=f*.13,o.strokeStyle=s,o.strokeText(n,c/2,l/2),o.fillStyle=i,o.fillText(n,c/2,l/2)});return new se(new $n(t,e),new rn({map:Bn(a,!1),alphaTest:.5,side:nn}))}const fr=64,yi={snow:{value:0},time:{value:0}};function fh(n,t=1){return n.onBeforeCompile=e=>{e.uniforms.uSnow=yi.snow,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying float vUp;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vUp = normalize(mat3(modelMatrix) * objectNormal).y;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vUp; uniform float uSnow;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86,.9,.98), uSnow * ${t.toFixed(2)} * smoothstep(.35,.75,vUp));`)},n}function s2(){const n=In(7),t=(c,l,f)=>{const h=Ln(c,l,()=>{}),u=Ln(c,l,d=>{d.fillStyle="#000",d.fillRect(0,0,c,l)});return f(h.getContext("2d"),u.getContext("2d")),{map:Bn(h),emissiveMap:Bn(u)}},e=(c,l,f,h,u,d,p,v=!0)=>{const g=c.createLinearGradient(f,h,f,h+d);if(g.addColorStop(0,"#8fb2c4"),g.addColorStop(.5,"#5b7686"),g.addColorStop(1,"#394a55"),c.fillStyle=g,c.fillRect(f,h,u,d),c.fillStyle="rgba(255,255,255,.18)",c.beginPath(),c.moveTo(f,h+d*.7),c.lineTo(f+u*.7,h),c.lineTo(f+u,h),c.lineTo(f,h+d),c.fill(),p&&(l.fillStyle=p,l.fillRect(f,h,u,d)),v){c.fillStyle="#fff",l.fillStyle="#000";for(const m of[c,l])m.fillRect(f+u/2-2,h,4,d),m.fillRect(f,h+d/2-2,u,4)}},i=()=>n()<.55?["#ffb650","#ffcf7d","#ff9f3d","#ffe0a0"][n()*4|0]:null,s=t(512,256,(c,l)=>{c.fillStyle="#e4e4e4",c.fillRect(0,0,512,256);for(let f=0;f<256;f+=11)c.fillStyle="rgba(0,0,0,.17)",c.fillRect(0,f,512,2),c.fillStyle="rgba(255,255,255,.35)",c.fillRect(0,f+2,512,2);[60,232,400].forEach((f,h)=>{c.fillStyle="#fff",c.fillRect(f-9,54,74,126),c.fillRect(f-14,176,84,9),c.fillStyle="rgba(0,0,0,.2)",c.fillRect(f-14,185,84,4),e(c,l,f,63,56,108,i())})}),r=t(512,512,(c,l)=>{c.fillStyle="#b9b0a8",c.fillRect(0,0,512,512);for(let f=0;f<512;f+=12)for(let h=-(f/12%2)*15;h<512;h+=30){const u=196+n()*50|0;c.fillStyle=`rgb(${u},${u-6},${u-10})`,c.fillRect(h,f,28,10)}c.fillStyle="#efe6d6",c.fillRect(0,0,512,20),c.fillStyle="rgba(0,0,0,.25)",c.fillRect(0,20,512,6),[44,172,300,428].forEach(f=>{c.fillStyle="#fbf3e2",c.beginPath(),c.arc(f+20,150,42,Math.PI,0),c.fill(),c.fillRect(f-22,148,84,240),c.fillRect(f-30,380,100,16);const h=i();e(c,l,f-10,150,60,226,h),c.fillStyle="#5b7686",c.beginPath(),c.arc(f+20,151,30,Math.PI,0),c.fill(),h&&(l.fillStyle=h,l.beginPath(),l.arc(f+20,151,30,Math.PI,0),l.fill())})}),a=t(1024,256,(c,l)=>{c.fillStyle="#d8d0c6",c.fillRect(0,0,1024,256);const f=["#b23a48","#2f6f5e","#d08c2f","#355c8a","#7a3b69"];for(let h=0;h<4;h++){const u=h*256;c.fillStyle=["#4a3428","#2f4038","#5b2f2a","#33415c"][h],c.fillRect(u+8,60,240,196),c.fillStyle="#f3ead8",c.fillRect(u+8,22,240,40),e(c,l,u+18,78,84,132,"#ffcf86",!1),e(c,l,u+154,78,84,132,"#ffc070",!1),e(c,l,u+110,88,36,150,"#ffb65a",!1);for(let d=0;d<14;d++){const p=u+22+d%7*11+(d>6?136:0);c.fillStyle=`hsl(${n()*360},55%,60%)`,c.fillRect(p,184-n()*16,8,26)}for(let d=0;d<12;d++)c.fillStyle=d%2?"#fff6e6":f[h],c.beginPath(),c.moveTo(u+14+d*19,52),c.lineTo(u+33+d*19,52),c.lineTo(u+33+d*19,86),c.arc(u+23.5+d*19,86,9.5,0,Math.PI),c.fill(),l.fillStyle="#000",l.fillRect(u+14+d*19,52,19,40)}}),o=t(512,256,(c,l)=>{c.fillStyle="#dedad2",c.fillRect(0,0,512,256);for(let f=0;f<900;f++)c.fillStyle=`rgba(${n()<.5?"0,0,0":"255,255,255"},.05)`,c.fillRect(n()*512,n()*256,4,4);c.fillStyle="#a89f92",c.fillRect(0,226,512,30),c.fillStyle="#c4bdb1",c.fillRect(0,0,512,26),[40,210,380].forEach(f=>{c.fillStyle="#fff",c.fillRect(f-6,74,104,102),e(c,l,f,80,92,90,i())})});return{siding:s,brick:r,shop:a,big:o}}const hh={siding:[8,3],brick:[8,4],shop:[16,4],big:[12,5]},r2=["#f2ead8","#c9d8dc","#e8c98d","#a9bfa1","#d99a7c","#f7f3ea","#8fa9b8","#c7b4d1","#e6d7a8","#b9735c","#9db58a","#eadfd0"],a2=["#b5563f","#a4503d","#c4694c","#e6d3b0","#d8b98d","#9c4a3c","#cfd3c2","#b86b52"],uh=["#5d5650","#6b4a3c","#4a5258","#75604c","#584a44","#3f4a45"],o2=["#e8dcc4","#d9cbb4","#cfd6d4","#e2c9a8","#c9bba6"];function uu(n){let t=null;for(let e=0;e<n.length;e++){const i=n[e],s=n[(e+1)%n.length],r=Math.hypot(s[0]-i[0],s[1]-i[1]);if(r<.5)continue;const a=(s[0]-i[0])/r,o=(s[1]-i[1])/r;let c=1e9,l=-1e9,f=1e9,h=-1e9;for(const[d,p]of n){const v=d*a+p*o,g=-d*o+p*a;c=Math.min(c,v),l=Math.max(l,v),f=Math.min(f,g),h=Math.max(h,g)}const u=(l-c)*(h-f);if(!t||u<t.A){const d=(c+l)/2,p=(f+h)/2;t={A:u,ux:a,uz:o,w:l-c,d:h-f,cx:d*a-p*o,cz:d*o+p*a}}}return t}const c2=n=>{let t=0;return n.forEach((e,i)=>{const s=n[(i+1)%n.length];t+=e[0]*s[1]-s[0]*e[1]}),Math.abs(t)/2};class Sr{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,i,s,r,a=[0,0],o=[0,0],c=[0,0]){this.p.push(...t,...e,...i);for(let l=0;l<3;l++)this.n.push(...s),this.c.push(r.r,r.g,r.b);this.u.push(...a,...o,...c)}quad(t,e,i,s,r,a,o=0,c=0,l=1,f=1){this.tri(t,e,i,r,a,[o,c],[l,c],[l,f]),this.tri(t,i,s,r,a,[o,c],[l,f],[o,f])}geo(){const t=new Ie,e=(i,s,r)=>t.setAttribute(i,new me(s,r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),e("uv",this.u,2),t}}async function l2(n,t,e,i,s,r=new Set){const a={group:new _e,night:[],chunks:[],blocks:[]};n.add(a.group);const o=a.plain=fh(new ln({vertexColors:!0}));a.glow=new rn({vertexColors:!0});const c=async C=>{s==null||s(C),await new Promise(ft=>setTimeout(ft))};await c("Rolling out the Sierra foothills");const l=await new o0().loadAsync(e);l.colorSpace=vn,l.anisotropy=8,l.flipY=!1;const f=In(3),h=Bn(Ln(256,256,C=>{C.fillStyle="#808080",C.fillRect(0,0,256,256);for(let ft=0;ft<9e3;ft++){const nt=90+f()*90|0;C.fillStyle=`rgba(${nt},${nt},${nt},.55)`,C.fillRect(f()*256,f()*256,1+f()*2,1+f()*5)}}));h.colorSpace=vi;const u=new ln({map:l});u.onBeforeCompile=C=>{C.uniforms.uSnow=yi.snow,C.uniforms.uDetail={value:h},C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position.xz;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform float uSnow; uniform sampler2D uDetail;`).replace("#include <map_fragment>",`#include <map_fragment>
        float dt = texture2D(uDetail, vW*.11).r*.6 + texture2D(uDetail, vW*.023).g*.6;
        diffuseColor.rgb *= .32 + dt*1.35;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.84,.89,.97)*(.75+dt*.4), uSnow*.88);`)};const d=t.nx+1;for(let C=0;C<t.nz;C+=fr)for(let ft=0;ft<t.nx;ft+=fr){const nt=new Ie,A=fr+1,b=new Float32Array(A*A*3),V=new Float32Array(A*A*3),q=new Float32Array(A*A*2),rt=[];for(let vt=0;vt<A;vt++)for(let dt=0;dt<A;dt++){const Et=Math.min(ft+dt,t.nx),Rt=Math.min(C+vt,t.nz),tt=vt*A+dt,mt=(Bt,j)=>t.hm[Math.max(0,Math.min(t.nz,j))*d+Math.max(0,Math.min(t.nx,Bt))]/100;b[tt*3]=t.x0+Et*t.cell,b[tt*3+1]=mt(Et,Rt),b[tt*3+2]=t.z0+Rt*t.cell;const Tt=mt(Et-1,Rt)-mt(Et+1,Rt),yt=mt(Et,Rt-1)-mt(Et,Rt+1),St=Math.hypot(Tt,yt,16);V[tt*3]=Tt/St,V[tt*3+1]=16/St,V[tt*3+2]=yt/St,q[tt*2]=Et/t.nx,q[tt*2+1]=Rt/t.nz,dt<fr&&vt<fr&&rt.push(tt,tt+A,tt+1,tt+1,tt+A,tt+A+1)}nt.setAttribute("position",new Re(b,3)),nt.setAttribute("normal",new Re(V,3)),nt.setAttribute("uv",new Re(q,2)),nt.setIndex(rt);const et=new se(nt,u);et.receiveShadow=!0,a.group.add(et)}{const C=t.far,ft=C.n+1,nt=[],A=[],b=[],V=new Wt;for(let et=0;et<ft;et++)for(let vt=0;vt<ft;vt++){const dt=C.x0+vt*C.cell,Et=C.z0+et*C.cell,Rt=dt>t.x0+20&&dt<t.x1-20&&Et>t.z0+20&&Et<t.z1-20;if(nt.push(dt,i[et*ft+vt]/50-(Rt?60:1.5),Et),V.set("#5d6f42").offsetHSL(Math.sin(dt*.004)*.02,0,Math.sin(Et*.006+dt*.003)*.04),A.push(V.r,V.g,V.b),vt<C.n&&et<C.n){const tt=et*ft+vt;b.push(tt,tt+ft,tt+1,tt+1,tt+ft,tt+ft+1)}}const q=new Ie;q.setAttribute("position",new me(nt,3)),q.setAttribute("color",new me(A,3)),q.setIndex(b),q.computeVertexNormals();const rt=new se(q,o);rt.userData.far=!0,a.group.add(rt)}const p=(C,ft)=>`${Math.floor((C-t.x0)/512)},${Math.floor((ft-t.z0)/512)}`,v=()=>{const C=new Map;return{m:C,get(ft,nt){const A=p(ft,nt);let b=C.get(A);return b||C.set(A,b=new Sr),b}}};await c("Paving Main Street");const g=v(),m=C=>new Wt(C),_=[0,1,0],S={pedestrian:m("#a3988a"),service:m("#66656a"),track:m("#a08258"),motorway:m("#77767a"),trunk:m("#747377"),motorway_link:m("#737276")},y=m("#5d5d63"),L=m("#b9b2a6"),N=m("#f0b429"),H=m("#e9e6dc"),G=m("#a9a59c"),w=(C,ft,nt,A,b,V)=>{for(let q=0;q+1<C.length;q++){const rt=C[q],et=C[q+1],vt=g.get(rt.x,rt.z),dt=(Et,Rt)=>{const tt=Et.x+Et.nx*Rt,mt=Et.z+Et.nz*Rt;return[tt,(Et.deck?Et.y:Math.max(Et.y-.5,t.terrain(tt,mt))+.14)+A,mt]};vt.quad(dt(rt,nt),dt(rt,ft),dt(et,ft),dt(et,nt),_,b)}},E=new Uint8Array(t.nodes.length);t.adj.forEach((C,ft)=>{C.filter(nt=>t.ways[nt.way].c!=="service").length>2&&(E[ft]=1)});const x=["track","service","pedestrian","residential","unclassified","tertiary_link","secondary_link","motorway_link","trunk_link","tertiary","secondary","trunk","motorway"];a.lamps=[];for(const C of t.ways){const ft=C.n.map(tt=>t.nodes[tt]),nt=[];for(let tt=0;tt+1<ft.length;tt++){const[mt,Tt]=ft[tt],[yt,St]=ft[tt+1],Bt=Math.hypot(yt-mt,St-Tt),j=Math.max(1,Math.ceil(Bt/4));for(let ht=tt?1:0;ht<=j;ht++){const Ct=ht/j,Lt=mt+(yt-mt)*Ct,xt=Tt+(St-Tt)*Ct;nt.push({x:Lt,z:xt,y:C.h?C.h[tt]+(C.h[tt+1]-C.h[tt])*Ct+.16:t.terrain(Lt,xt),deck:!!C.h,j:ht===j?E[C.n[tt+1]]:ht===0?E[C.n[tt]]:0})}}let A=0;nt.forEach((tt,mt)=>{const Tt=nt[Math.max(0,mt-1)],yt=nt[Math.min(nt.length-1,mt+1)],St=Math.hypot(yt.x-Tt.x,yt.z-Tt.z)||1;tt.nx=(yt.z-Tt.z)/St,tt.nz=-(yt.x-Tt.x)/St,mt&&(A+=Math.hypot(tt.x-Tt.x,tt.z-Tt.z)),tt.s=A});const b=C.w/2,V=x.indexOf(C.c)*.007,q=/secondary$|tertiary$/.test(C.c),rt=C.c==="motorway"||C.c==="trunk",et=nt[nt.length>>1],vt=Math.hypot(et.x-40,et.z-20)<330;!C.h&&(q||vt&&C.c==="residential")&&w(nt,-b-1.9,b+1.9,-.06,L);const dt=C.c==="pedestrian"&&!vt?S.service:S[C.c]||y;w(nt,-b,b,V,dt);for(const tt of[nt[0],nt[nt.length-1]]){const mt=g.get(tt.x,tt.z),Tt=yt=>{const St=tt.x+Math.cos(yt)*b,Bt=tt.z+Math.sin(yt)*b;return[St,(tt.deck?tt.y:Math.max(tt.y-.5,t.terrain(St,Bt))+.14)+V-.003,Bt]};for(let yt=0;yt<10;yt++)mt.tri([tt.x,tt.y+(tt.deck?0:.14)+V-.003,tt.z],Tt((yt+1)*.6283),Tt(yt*.6283),_,dt)}const Et=nt.filter(tt=>tt.j).map(tt=>tt.s),Rt=tt=>Et.every(mt=>Math.abs(mt-tt.s)>11);for(let tt=0;tt+1<nt.length;tt++){const mt=nt.slice(tt,tt+2);!Rt(mt[0])||!Rt(mt[1])||(q&&!C.o&&(w(mt,.1,.26,.1,N),w(mt,-.26,-.1,.1,N)),(q||rt||C.c==="motorway_link")&&(w(mt,b-.5,b-.34,.1,H),w(mt,-b+.34,-b+.5,.1,rt||C.c==="motorway_link"?N:H)),(rt||q&&C.o)&&tt%3===0&&w(mt,-.09,.09,.1,H),C.c==="pedestrian"&&vt&&tt%2&&w(mt,-b+.4,b-.4,.05,m("#968b7e")))}if(C.b){const tt=g;C.h.length>2;for(let mt=0;mt+1<nt.length;mt++)for(const Tt of[-1,1]){const yt=nt[mt],St=nt[mt+1],Bt=b*Tt,j=[yt.nx*Tt,0,yt.nz*Tt],ht=[yt.x+yt.nx*Bt,yt.y,yt.z+yt.nz*Bt],Ct=[St.x+St.nx*Bt,St.y,St.z+St.nz*Bt],Lt=(zt,Gt,ce=0)=>[zt[0]-j[0]*ce,zt[1]+Gt,zt[2]-j[2]*ce],xt=tt.get(yt.x,yt.z),_t=Tt>0?(zt,Gt,ce,ee,an)=>xt.quad(zt,Gt,ce,ee,an,G):(zt,Gt,ce,ee,an)=>xt.quad(Gt,zt,ee,ce,an,G);_t(Lt(ht,-1.1),Lt(Ct,-1.1),Lt(Ct,.85),Lt(ht,.85),j),_t(Lt(Ct,-.1,.3),Lt(ht,-.1,.3),Lt(ht,.85,.3),Lt(Ct,.85,.3),j.map(zt=>-zt)),_t(Lt(ht,.85),Lt(Ct,.85),Lt(Ct,.85,.3),Lt(ht,.85,.3),_)}for(let mt=0;mt+1<nt.length;mt++){const Tt=nt[mt],yt=nt[mt+1],St=(Bt,j)=>[Bt.x+Bt.nx*j,Bt.y-1.1,Bt.z+Bt.nz*j];g.get(Tt.x,Tt.z).quad(St(Tt,-b),St(Tt,b),St(yt,b),St(yt,-b),[0,-1,0],G)}}if(vt&&(q||C.c==="pedestrian")&&!C.h)for(let tt=9;tt<A;tt+=26){const mt=nt.findIndex(ht=>ht.s>=tt),Tt=nt[mt],yt=(tt/26|0)%2?1:-1,St=(b+(C.c==="pedestrian"?-.6:1.1))*yt,Bt=Tt.x+Tt.nx*St,j=Tt.z+Tt.nz*St;!t.inBuilding(Bt,j,.5)&&t.segs.at(Bt,j).every(ht=>t.ways[ht.way]===C||Math.hypot((ht.ax+ht.bx)/2-Bt,(ht.az+ht.bz)/2-j)>9)&&a.lamps.push([Bt,j])}}const M=new ln({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:nn});M.onBeforeCompile=C=>{C.uniforms.uSnow=yi.snow,C.uniforms.uDetail={value:h},C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position.xz;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform float uSnow; uniform sampler2D uDetail;`).replace("#include <color_fragment>",`#include <color_fragment>
float dt = texture2D(uDetail, vW*.31).r*.5+texture2D(uDetail, vW*.037).r*.5; diffuseColor.rgb *= .62+dt*.76; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8,.85,.93), uSnow*.42*smoothstep(.40,.62,dt));`)};for(const C of g.m.values()){const ft=new se(C.geo(),M);ft.receiveShadow=!0,a.group.add(ft)}await c("Raising 3,764 real buildings");const T=s2(),R={},D=v();a.facadeMats=[];for(const C in hh){R[C]=v();const ft=new ln({vertexColors:!0,...T[C],emissive:16777215,emissiveIntensity:0});R[C].mat=ft,a.facadeMats.push(ft)}const O=m("#f6f0e4"),K=(C,ft,nt,A,b,V=0)=>{const[q,rt]=hh[A],et=R[A].get(C.cx,C.cz);for(let vt=0;vt<C.p.length;vt++){const dt=C.p[vt],Et=C.p[(vt+1)%C.p.length],Rt=Et[0]-dt[0],tt=Et[1]-dt[1],mt=Math.hypot(Rt,tt);if(mt<.05)continue;const Tt=tt/mt,yt=-Rt/mt,St=mt<q/4?mt/q*.15:Math.max(A==="shop"?.25:1/3,Math.round(mt/q*(A==="shop"||A==="brick"?4:3))/(A==="shop"||A==="brick"?4:3)),Bt=(vt*3+C.id)%4/4*(A==="shop"||A==="brick"?1:0);et.quad([Et[0],ft,Et[1]],[dt[0],ft,dt[1]],[dt[0],nt,dt[1]],[Et[0],nt,Et[1]],[Tt,0,yt],b,Bt,0,Bt+St,(nt-ft)/rt)}},W=(C,ft,nt)=>{const A=D.get(C.cx,C.cz),b=C.p.map(V=>new Nt(V[0],V[1]));for(const[V,q,rt]of _i.triangulateShape(b,[])){const et=[V,q,rt].map(dt=>[C.p[dt][0],ft,C.p[dt][1]]),vt=(et[1][0]-et[0][0])*(et[2][2]-et[0][2])-(et[1][2]-et[0][2])*(et[2][0]-et[0][0]);A.tri(et[0],vt>0?et[2]:et[1],vt>0?et[1]:et[2],_,nt)}},k=(C,ft,nt,A,b)=>{const V=D.get(C.cx,C.cz),q=C.p.length;for(let rt=0;rt<q;rt++){const et=C.p[rt],vt=C.p[(rt+1)%q],dt=vt[0]-et[0],Et=vt[1]-et[1],Rt=Math.hypot(dt,Et);if(Rt<.3)continue;const tt=Et/Rt,mt=-dt/Rt,Tt=[et[0]+tt*A-dt/Rt*A,et[1]+mt*A-Et/Rt*A],yt=[vt[0]+tt*A+dt/Rt*A,vt[1]+mt*A+Et/Rt*A];V.quad([yt[0],ft,yt[1]],[Tt[0],ft,Tt[1]],[Tt[0],nt,Tt[1]],[yt[0],nt,yt[1]],[tt,0,mt],b),V.quad([yt[0],nt,yt[1]],[Tt[0],nt,Tt[1]],[et[0],nt,et[1]],[vt[0],nt,vt[1]],_,b)}},it=In(1850),bt=C=>C[it()*C.length|0];for(const C of t.buildings){const ft=Math.min(C.lo,C.floor)-1;if((C.lo+C.hi)/2,C.top=6,C.lm||r.has(C.osm))continue;const nt=m("#fff");if(C.k==="brick"){const A=C.l?Math.max(1,C.l):it()<.72?2:1,b=C.floor+4+(A-1)*4;nt.set(bt(a2)).offsetHSL(0,0,(it()-.5)*.06),K(C,C.floor,C.floor+4,"shop",m("#fff").lerp(nt,.25)),ft<C.floor&&k(C,ft,C.floor+.02,.04,m("#8a8178")),A>1&&K(C,C.floor+4,b,"brick",nt);const V=.7+it()*.8;k(C,b,b+V,.06,nt),k(C,b+V-.3,b+V,.35,bt([O,m("#6b3a30"),m("#3f5a4c"),m("#d9b36a")])),W(C,b+.1,m(bt(uh))),C.top=b+V-C.floor}else if(C.k==="big"){const A=C.hi+(C.l>1?C.l*3.6:5.4);nt.set(bt(o2)),K(C,ft,A,"big",nt),k(C,A-.2,A+.7,.2,m(bt(["#8b4a3a","#4f6b5c","#7b6a55","#3f5870"]))),W(C,A+.05,m("#98948c")),C.top=A-C.hi}else if(C.k==="canopy"){D.get(C.cx,C.cz);const A=C.hi+4.6;k(C,A,A+.7,.1,m("#f3f3f3")),W(C,A+.7,m("#dadada")),W(C,A,m("#cccccc"))}else{const A=uu(C.p),b=c2(C.p),V=C.k==="shed",q=V?1:C.l||(b>95&&it()<.35?2:1),rt=C.hi+(V?2.3:q*3),et=m(bt(uh));if(nt.set(bt(r2)),C.top=rt-C.hi+2,V?k(C,ft,rt,0,nt):(K(C,C.hi,rt,"siding",nt),ft<C.hi&&k(C,ft,C.hi+.01,.03,m("#8f877c"))),b/A.A>.62){const vt=A.w>=A.d,dt=vt?A.ux:-A.uz,Et=vt?A.uz:A.ux,Rt=(vt?A.w:A.d)/2,tt=(vt?A.d:A.w)/2,mt=V?.2:.55,Tt=tt*(.5+it()*.25),yt=D.get(C.cx,C.cz),St=(ht,Ct,Lt)=>[A.cx+ht*dt-Ct*Et,Lt,A.cz+ht*Et+Ct*dt],Bt=Math.hypot(tt,Tt),j=Tt/tt*mt;for(const ht of[-1,1]){const Ct=[-Et*ht*Tt/Bt,tt/Bt,dt*ht*Tt/Bt],Lt=St(-Rt-mt,ht*(tt+mt),rt-j),xt=St(Rt+mt,ht*(tt+mt),rt-j),_t=St(Rt+mt,0,rt+Tt),zt=St(-Rt-mt,0,rt+Tt),Gt=qe=>[qe[0],qe[1]-.22,qe[2]];ht>0?yt.quad(Lt,xt,_t,zt,Ct,et):yt.quad(xt,Lt,zt,_t,Ct,et);const ce=Ct.map(qe=>-qe),ee=O;ht>0?yt.quad(Gt(xt),Gt(Lt),Gt(zt),Gt(_t),ce,ee):yt.quad(Gt(Lt),Gt(xt),Gt(_t),Gt(zt),ce,ee);const an=[-Et*ht,0,dt*ht];ht>0?yt.quad(Gt(Lt),Gt(xt),xt,Lt,an,ee):yt.quad(Gt(xt),Gt(Lt),Lt,xt,an,ee);for(const qe of[-1,1]){const Si=St(qe*(Rt+mt),ht*(tt+mt),rt-j),Xi=St(qe*(Rt+mt),0,rt+Tt),er=[dt*qe,0,Et*qe];qe*ht<0?yt.quad(Gt(Si),Gt(Xi),Xi,Si,er,ee):yt.quad(Gt(Xi),Gt(Si),Si,Xi,er,ee)}const Je=[St(ht*Rt,-tt,rt),St(ht*Rt,tt,rt),St(ht*Rt,0,rt+Tt)],tr=[dt*ht,0,Et*ht];ht>0?yt.tri(Je[1],Je[0],Je[2],tr,nt):yt.tri(Je[0],Je[1],Je[2],tr,nt)}if(!V&&it()<.45){const ht=St(Rt*(it()-.5),tt*.4,0),Ct=rt+Tt*.3,Lt=m("#9a5a48"),xt=.4;for(const[_t,zt,Gt]of[[[-xt,-xt],[xt,-xt],[0,0,-1]],[[xt,-xt],[xt,xt],[1,0,0]],[[xt,xt],[-xt,xt],[0,0,1]],[[-xt,xt],[-xt,-xt],[-1,0,0]]])yt.quad([ht[0]+zt[0],Ct,ht[2]+zt[1]],[ht[0]+_t[0],Ct,ht[2]+_t[1]],[ht[0]+_t[0],rt+Tt+.8,ht[2]+_t[1]],[ht[0]+zt[0],rt+Tt+.8,ht[2]+zt[1]],Gt,Lt);yt.quad([ht[0]-xt,rt+Tt+.8,ht[2]+xt],[ht[0]+xt,rt+Tt+.8,ht[2]+xt],[ht[0]+xt,rt+Tt+.8,ht[2]-xt],[ht[0]-xt,rt+Tt+.8,ht[2]-xt],_,m("#444"))}}else k(C,rt-.15,rt+.35,.3,O),W(C,rt+.3,et)}}const wt=a.blocks,kt=(C,ft)=>{const nt=new se(C,ft);nt.castShadow=nt.receiveShadow=!0,C.computeBoundingSphere(),a.group.add(nt)};for(const C in R)for(const ft of R[C].m.values())kt(ft.geo(),R[C].mat);for(const C of D.m.values())kt(C.geo(),o);await c("Planting pines, oaks and maples");const Kt=[f2(),mh("#5f7a35",5),h2(),mh("#d9762b",9)],jt=[dh(13.5,2.6,4),ph("#5f7a35"),dh(11.5,2.2,.8),ph("#d9762b")],U=new Map;for(const C of t.trees){const ft=p(C.x,C.z)+","+C.k;(U.get(ft)||U.set(ft,[]).get(ft)).push(C)}const B=[],z=fh(new ln({vertexColors:!0}),.8),X=new ke,$=new Wt;for(const[C,ft]of U){const nt=+C.split(",")[2],A=new Oi(Kt[nt],z,ft.length);A.castShadow=!0,ft.forEach((b,V)=>{b.mesh=A,b.i=V,b.y=t.terrain(b.x,b.z)-.15,X.position.set(b.x,b.y,b.z),X.rotation.set(0,b.x*7%6.28,0);const q=b.s*(nt===0?1.15:1);X.scale.set(q,q*(.85+(b.z*13%1+1)%1*.35),q),X.updateMatrix(),A.setMatrixAt(V,X.matrix);const rt=.82+(b.x*3.7%1+1)%1*.32;nt===3?$.setHSL(.02+(b.z*1.7%1+1)%1*.11,.62,.72):$.setRGB(rt*(1+((b.z*.77%1+1)%1-.5)*.25),rt,rt*.92),A.setColorAt(V,$)}),A.computeBoundingSphere(),a.group.add(A),B.push({m:A,near:Kt[nt],far:jt[nt],c:A.boundingSphere.center,r:A.boundingSphere.radius})}const st=new de().makeScale(0,0,0);a.clearTrees=(C,ft,nt)=>{for(const A of t.trees)!A.gone&&Math.hypot(A.x-C,A.z-ft)<nt&&(A.gone=!0,A.mesh.setMatrixAt(A.i,st),A.mesh.instanceMatrix.needsUpdate=!0)},a.lod=(C,ft,nt,A=130)=>{for(const b of wt)b.m.userData.off||(b.m.visible=Math.hypot(b.c.x-C,b.c.z-ft)-b.r<nt);for(const b of B){const V=Math.hypot(b.c.x-C,b.c.z-ft)-b.r,q=V>A?b.far:b.near;b.m.geometry!==q&&(b.m.geometry=q),b.m.castShadow=V<90,b.m.visible=V<nt}};const pt=new Sr,P=m("#4c94a8");for(const C of t.creeks)for(let ft=0;ft+1<C.p.length;ft++){const[nt,A]=C.p[ft],[b,V]=C.p[ft+1],q=Math.hypot(b-nt,V-A),rt=Math.ceil(q/5),et=(V-A)/q*1.7,vt=-(b-nt)/q*1.7;for(let dt=0;dt<rt;dt++){const Et=(Rt,tt)=>{const mt=nt+(b-nt)*Rt,Tt=A+(V-A)*Rt;return[mt+et*tt,t.terrain(mt+et*tt,Tt+vt*tt)+.1,Tt+vt*tt]};pt.quad(Et(dt/rt,1),Et(dt/rt,-1),Et((dt+1)/rt,-1),Et((dt+1)/rt,1),_,P)}}for(const C of t.ponds){const ft=C.p.slice(0,-1).map(nt=>new Nt(...nt));for(const nt of _i.triangulateShape(ft,[]))pt.tri(...nt.map(A=>[ft[A].x,C.y-.05,ft[A].y]),_,P)}const Z=new Ul({vertexColors:!0,shininess:120,specular:10075084,transparent:!0,opacity:.88,side:nn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});a.group.add(new se(pt.geo(),Z));const Y=new Ht;Y.cyl(0,0,0,.2,.14,.5,"#1f3a30",8).cyl(0,.5,0,.07,.05,3.1,"#1f3a30",6).cyl(0,3.6,0,.12,.24,.12,"#1f3a30",6).cyl(0,4.3,0,.28,.03,.3,"#1f3a30",6);const Q=Pn(Y.parts),ot=kr(new ue(.24,.14,.6,6).toNonIndexed(),"#ffffff");ot.translate(0,4,0),a.lampGlow=new rn({color:16773840});const Mt=new Oi(Q,o,a.lamps.length),lt=new Oi(ot,a.lampGlow,a.lamps.length);return Mt.castShadow=!0,a.lamps.forEach(([C,ft],nt)=>{X.position.set(C,t.terrain(C,ft),ft),X.rotation.set(0,0,0),X.scale.setScalar(1),X.updateMatrix(),Mt.setMatrixAt(nt,X.matrix),lt.setMatrixAt(nt,X.matrix),t.addProp(C,ft,.12,4)}),a.group.add(Mt,lt),a.cull=C=>{C.updateMatrixWorld(!0);const ft=new Wi,nt=new xs;for(const A of C.children)A.userData.far||B.some(b=>b.m===A)||(ft.setFromObject(A).getBoundingSphere(nt),nt.radius<900&&wt.push({m:A,c:nt.center.clone(),r:nt.radius}))},a.cull(a.group),a}function Ol(n,t,e){const i=In(e),s=n.attributes.position,r=new Map;for(let a=0;a<s.count;a++){const o=[s.getX(a),s.getY(a),s.getZ(a)].map(l=>l.toFixed(2)).join();let c=r.get(o);c||r.set(o,c=[i()-.5,i()-.5,i()-.5]),s.setXYZ(a,s.getX(a)+c[0]*t,s.getY(a)+c[1]*t,s.getZ(a)+c[2]*t)}return n.computeVertexNormals(),n}function qr(n,t,e,i,s){const r=new Wt(t),a=new Wt(e),o=new Wt,c=n.attributes.position,l=new Float32Array(c.count*3);for(let f=0;f<c.count;f++)o.lerpColors(r,a,Math.max(0,Math.min(1,(c.getY(f)-i)/(s-i)))),l.set([o.r,o.g,o.b],f*3);return n.setAttribute("color",new Re(l,3)),n.deleteAttribute("uv"),n}function Yr(n,t,e){const i=new ue(n*.6,n,t,5,1,!0).toNonIndexed();return i.translate(0,t/2,0),i.deleteAttribute("uv"),kr(i,e)}function dh(n,t,e){const i=new bn(t,n,5,1,!0).toNonIndexed();return i.translate(0,e+n/2,0),Pn([Yr(.4,e+1,"#8a5a3c"),qr(i,"#2b452c","#587a40",e,e+n)])}function ph(n){const t=new ls(3,0);return t.scale(1,.8,1),t.translate(0,4.9,0),Pn([Yr(.4,3,"#6b5442"),qr(t,"#"+new Wt(n).multiplyScalar(.45).getHexString(),"#"+new Wt(n).offsetHSL(.02,0,.1).getHexString(),2.8,7.2)])}function f2(){const n=[Yr(.42,9,"#8a5a3c")];for(let t=0;t<5;t++){const e=4.6+t*2.5,i=2.9-t*.5,s=Ol(new bn(i,4,7,1,!0).toNonIndexed(),.7,t+2);s.translate(0,e+1.6,0),n.push(qr(s,"#28402a","#58793f",e-.6,e+3.4))}return Pn(n)}function h2(){const n=[Yr(.35,2,"#7a4a35")];for(let t=0;t<4;t++){const e=Ol(new bn(2.4-t*.48,3.8,7,1,!0).toNonIndexed(),.45,t+20);e.translate(0,2.6+t*2.1,0),n.push(qr(e,"#2f4d30","#6e8a4a",.8+t*2.1,4.5+t*2.1))}return Pn(n)}function mh(n,t){const e=In(t),i=[Yr(.4,4,"#6b5442")],s="#"+new Wt(n).offsetHSL(.02,0,.12).getHexString(),r="#"+new Wt(n).multiplyScalar(.42).getHexString();for(const[a,o,c,l]of[[0,5.4,0,2.6],[1.7,4.6,.5,1.8],[-1.5,4.7,.9,1.9],[.2,4.5,-1.7,1.8]]){const f=Ol(new ls(l,l>1.85?1:0),.75,t+(e()*99|0));f.scale(1,.8,1),f.translate(a,o,c),i.push(qr(f,r,s,2.8,7.4))}return Pn(i)}const fo={day:{name:"Golden Afternoon",icon:"☀️",top:"#2f7fd0",mid:"#8cc6ec",low:"#f6e6c4",sun:"#fff0cf",sunI:3.3,hemi:"#d3e6ff",ground:"#b5a27a",hemiI:2.5,dir:[-.55,.62,.5],fog:"#cfdde0",near:260,far:1900,win:.02,exp:1,snow:0},sunset:{name:"Sierra Sunset",icon:"🌇",top:"#33457f",mid:"#e0785c",low:"#ffc46b",sun:"#ffb066",sunI:3,hemi:"#e6c0b0",ground:"#a88668",hemiI:2.2,dir:[-.85,.27,.3],fog:"#e8a688",near:180,far:1500,win:.75,exp:1,snow:0},xmas:{name:"Cornish Christmas",icon:"🎄",top:"#0a1233",mid:"#26346b",low:"#6d6a97",sun:"#a9bfff",sunI:1.15,hemi:"#7f92d8",ground:"#7a82b4",hemiI:2,dir:[.4,.7,-.45],fog:"#46507f",near:90,far:950,win:1.35,exp:1.1,snow:1}};function u2(n){const t={top:{value:new Wt},mid:{value:new Wt},low:{value:new Wt},sunC:{value:new Wt},sun:{value:new J(0,1,0)},t:yi.time,stars:{value:0},oct:{value:5}},e=new se(new Pe(3200,32,20),new kn({side:pn,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 top,mid,low,sunC,sun; uniform float t,stars,oct;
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
#include`)}));return e.renderOrder=5,e.frustumCulled=!1,n.add(e),{mesh:e,u:t}}const On=[{id:"holbrooke",name:"Holbrooke Hotel",icon:"🏨",fact:"Open since the Gold Rush era: the Holbrooke dates to 1862, and guests are said to have included Mark Twain.",bean:"Do they have a pet policy? I AM the pet policy."},{id:"deloro",name:"Del Oro Theatre",icon:"🎬",fact:"This Art Deco movie palace opened in 1942. Its neon tower is the easiest thing to spot downtown.",bean:"One popcorn please. On the floor. That’s where I eat it."},{id:"arts",name:"The Center for the Arts",icon:"🎭",fact:"Concerts, comedy and theatre fill this West Main Street hall all year.",bean:"I do a one-dog show. It’s mostly howling."},{id:"lola",name:"Lola Montez House",icon:"💃",fact:"Dancer Lola Montez, famous for her “Spider Dance”, lived here in the 1850s and kept a pet bear.",bean:"A pet BEAR? So that’s where Major learned to drive."},{id:"library",name:"Royce Branch Library",icon:"📚",fact:"A Carnegie library named for philosopher Josiah Royce, who was born in Grass Valley in 1855.",bean:"I have devoured many books. Literally."},{id:"clock",name:"Main & Mill Street Clock",icon:"🕰️",fact:"Mill Street’s storefronts meet Main Street here, in the heart of the historic downtown.",bean:"It’s dinner o’clock. It’s always dinner o’clock."},{id:"emmanuel",name:"Emmanuel Episcopal Church",icon:"⛪",fact:"Built in 1858, this is one of the oldest churches in the Gold Country.",bean:"Bless this bone."},{id:"stjoseph",name:"St. Joseph’s Cultural Center",icon:"🌹",fact:"Once Mount Saint Mary’s convent and orphanage, founded in the 1860s. It now has a rose garden and a museum.",bean:"I smelled every rose. And one bee. Ow."},{id:"stpatrick",name:"St. Patrick’s Church",icon:"☘️",fact:"Irish miners helped build Grass Valley’s Catholic community in the 1850s.",bean:"I’m wearing green on the inside. I ate grass."},{id:"cottage",name:"Bourn Cottage",icon:"🏡",fact:"Architect Willis Polk designed this stone “cottage” in the 1890s for the owner of the Empire Mine.",bean:"If this is a cottage, my kennel is a crumb."},{id:"empire",name:"Empire Mine",icon:"⛏️",fact:"Miners took 5.8 million ounces of gold from 367 miles of tunnels here between 1850 and 1956.",bean:"367 miles of digging?! These are my people."},{id:"headframe",name:"Rowe Headframe",icon:"🗼",fact:"Headframes held the wheels that hoisted ore, and miners, out of the deep shafts.",bean:"World’s tallest scratching post. Don’t tell Tiger."},{id:"northstar",name:"North Star Mining Museum",icon:"⚙️",fact:"This old powerhouse holds a 30-foot Pelton wheel, driven by jets of water to power the mine.",bean:"A hamster wheel for a VERY big hamster."},{id:"fair",name:"Nevada County Fairgrounds",icon:"🎡",fact:"Tall ponderosa pines shade the fairgrounds, home of the county fair and the Draft Horse Classic.",bean:"Corn dogs?! Wait. Corn… DOGS?"},{id:"gilmore",name:"Lyman Gilmore School",icon:"✈️",fact:"Aviation pioneer Lyman Gilmore, who claimed a powered flight in 1902, had his airfield on this site.",bean:"Ears out. Ready for take-off."},{id:"condon",name:"Condon Park",icon:"🥏",fact:"Condon Park has a disc golf course under the trees, a skatepark and the LOVE Building.",bean:"They throw frisbees at POLES here. What a waste."},{id:"memorial",name:"Memorial Park",icon:"🛝",fact:"Generations of kids have swum, played ball and picnicked at Memorial Park.",bean:"I am an excellent shortstop. I never give the ball back."},{id:"cityhall",name:"Grass Valley City Hall",icon:"🏛️",fact:"Grass Valley was incorporated in 1860 and grew into the biggest town in Nevada County’s mining country.",bean:"I’m running for mayor. Okay, I’m running for a squirrel."}];function d2(n,t,e){const i=new _e,s=[];e.add(i);const r=In(49),a={};n.buildings.forEach(x=>{x.lm&&(a[x.lm]=x)});const o=(x,M,T=R=>R!=="service"&&R!=="track")=>{let R={d:1e9};for(const D of n.ways)if(!(!T(D.c)||D.b))for(let O=0;O+1<D.n.length;O++){const K=n.nodes[D.n[O]],W=n.nodes[D.n[O+1]];if(Math.abs(K[0]-x)>400||Math.abs(K[1]-M)>400)continue;const k=gr(x,M,K[0],K[1],W[0],W[1]);k.d<R.d&&(R=k)}return R},c={},l={},f=(x,M)=>{const T=a[x],R=uu(T.p),D=M?{x:M[0],z:M[1]}:["cottage","love","clubhouse","headframe","northstar"].includes(x)?o(R.cx,R.cz,it=>it!=="track"):o(R.cx,R.cz);let O=null;for(const[it,bt,wt,kt]of[[R.ux,R.uz,R.d,R.w],[-R.ux,-R.uz,R.d,R.w],[-R.uz,R.ux,R.w,R.d],[R.uz,-R.ux,R.w,R.d]]){const Kt=it*(D.x-R.cx)+bt*(D.z-R.cz);(!O||Kt>O.s)&&(O={s:Kt,dx:it,dz:bt,w:wt,d:kt})}const K=new _e;K.position.set(R.cx,T.floor,R.cz),K.rotation.y=Math.atan2(O.dx,O.dz),i.add(K),T.top=12;const W=R.cx+O.dx*(O.d/2+8),k=R.cz+O.dz*(O.d/2+8);return l[x]=[W,k],{g:K,w:O.w,d:O.d,drop:Math.max(.5,T.floor-T.lo+1),b:T}},h=t.paneMat=new ln({vertexColors:!0,emissive:16758622,emissiveIntensity:0}),u=(x,M)=>(x.g.add(M.mesh(t.plain,t.glow)),M.pk&&x.g.add(M.pk.mesh(h)),x.g),d=(x,M,T="#8a8178")=>M.box(0,-x.drop,0,x.w+.3,x.drop+.15,x.d+.3,T),p=(x,M,T,R,D,O,K=0,W="#fbf6ea")=>{x.box(M,T,R,K?.12:D+.3,O+.3,K?D+.3:.12,W),t.panes.push([x,M+(K?K*.05:0),T+.15,R+(K?0:.05),K?.12:D,O,K?D:.12])};t.panes=[];const v="#6f93a5",g=(x,M,T,R=1.1,D=2.1,O=1)=>{const K=Math.max(1,Math.round(M.d*O/4.5));for(const W of T)for(const k of[-1,1])for(let it=0;it<K;it++)p(x,k*M.w*O/2,W,(-.5+(it+.5)/K)*M.d*O,R,D,k)},m=x=>{x.pk=new Ht;for(const M of t.panes)M[0]===x&&x.pk.box(M[1],M[2],M[3],M[4],M[5],M[6],v);t.panes=t.panes.filter(M=>M[0]!==x)},_=(x,M,T,R,D,O,K,W,k=0)=>{const it=Xr(M,T,R,W);return it.position.set(D,O,K),it.rotation.y=k,x.g.add(it),it},S=(x,M,T,R,D,O,K,W)=>{x.box(M,0,T,D,R,D,K),x.box(M,R,T,D+.4,.3,D+.4,"#fff"),x.box(M,R+.3,T,D*.8,2.2,D*.8,K);for(const k of[-1,1])x.box(M+k*D*.4,R+.7,T,.1,1.4,.8,"#4a3a30"),x.box(M,R+.7,T+k*D*.4,.8,1.4,.1,"#4a3a30");x.hip(M,R+2.5,T,D*1.02,O,D*1.02,W,.01),x.box(M,R+2.5+O,T,.12,1.5,.12,"#ffe9a8").box(M,R+3.3+O,T,.8,.12,.12,"#ffe9a8")};{const x=f("holbrooke",[-30,-60]),M=new Ht,T=x.d/2;d(x,M),M.box(0,0,0,x.w,8.6,x.d,"#a84f3a"),M.box(0,8.6,0,x.w+.7,.5,x.d+.7,"#f4ead6"),M.box(0,9.1,T-.3,x.w,.9,.4,"#a84f3a"),M.box(0,10,T-.3,x.w+.3,.2,.7,"#f4ead6"),M.box(0,8.4,0,x.w-1,.8,x.d-1,"#6b5d52");const R=Math.round(x.w/3.4);for(let D=0;D<R;D++){const O=-x.w/2+(D+.5)*x.w/R;p(M,O,5.2,T,1.1,2.3),M.add(new ue(.72,.72,.12,16,1,!1,0,Math.PI),"#fbf6ea",O,7.75,T,Math.PI/2,Math.PI/2,0),M.box(O,.1,T,1.9,3.1,.14,"#33483e"),t.panes.push([M,O,.5,T+.04,1.5,2.3,.14]),M.add(new ue(.95,.95,.14,18,1,!1,0,Math.PI),"#f4ead6",O,3.2,T+.02,Math.PI/2,Math.PI/2,0)}M.box(0,4.15,T+1.05,x.w,.22,2.2,"#f4ead6"),M.box(0,7.7,T+1.1,x.w+.4,.2,2.5,"#5a6b61");for(let D=0;D<=R;D++){const O=-x.w/2+.15+D*(x.w-.3)/R;M.box(O,0,T+2,.16,7.7,.16,"#fffaf0")}M.box(0,5.3,T+2,x.w,.1,.1,"#fffaf0");for(let D=-x.w/2+.3;D<x.w/2;D+=.42)M.box(D,4.35,T+2,.05,.95,.05,"#fffaf0");g(M,x,[1.1,5.2]),m(M),u(x,M),_(x,"HOLBROOKE HOTEL",Math.min(15,x.w*.6),1.35,0,8.32+.55,T+.46,{bg:"#1f3a30"}),_(x,"EST. 1862",3,.7,0,3.72,T+2.18,{bg:"#1f3a30"})}{const x=f("deloro",[-24,135]),M=new Ht,T=x.d/2,R=x.w,D="#cdb48a",O="#b3242e",K="#7a2430";d(x,M),M.box(0,0,0,R,11,x.d,D),M.box(0,11,0,R+.1,.25,x.d+.1,"#efe6d2");const W=6;for(let wt=0;wt<W;wt++){const kt=-R/2+.5+wt*(R-1)/(W-1);M.box(kt,4.8,T+.15,.5,6.9,.5,"#f8f4ea").ball(kt,11.95,T+.15,.36,"#ffffff")}for(let wt=-T+2;wt<T-1;wt+=4)for(const kt of[-1,1])M.box(kt*R/2,0,wt,.3,11,.5,"#b89e74");M.box(0,3.9,T+.1,R,1.2,.3,"#f1e8d4");for(const wt of[4.15,4.5,4.85])M.box(0,wt,T+.27,R,.09,.05,O);M.box(0,3.35,T+1.2,R,.4,2.5,K),M.box(0,3.28,T+1.2,R-.5,.08,2.2,"#fff3c4",0,!0);for(let wt=-R*.46;wt<=R*.46;wt+=1.1)M.ball(wt,3.26,T+2.2,.08,"#fff6d8",!0);M.box(0,0,T+.06,R,3.3,.1,"#5a2130");for(let wt=-2;wt<=2;wt++)M.box(wt*1.35,0,T+.14,1.15,2.6,.1,"#a9713a").box(wt*1.35,1.1,T+.18,.6,1,.1,"#3a2a20");for(const wt of[-R*.42,-R*.29,R*.29,R*.42])M.box(wt,.7,T+.14,1.7,2.1,.1,"#e9d9a8").box(wt,.85,T+.18,1.4,1.8,.1,wt<0?"#2f5f8a":"#8a3b57",0,!0);const k=R*.5-2.6,it=T-2.6;M.cyl(k,10.8,it,2.3,2.3,.7,"#f4eee0",20).cyl(k,11.5,it,2,1.9,.6,"#e2d5b8",20).cyl(k,12.1,it,1.75,1.65,.5,"#f4eee0",20),M.box(k,12.6,it,2,9,2,"#e8dcc0");for(const wt of[-1,1])for(const kt of[-1,1])M.box(k+wt,12.6,it+kt,.24,9.2,.24,"#d9a441");M.cyl(k,21.6,it,1.3,1.1,.5,"#f4eee0",16).cyl(k,22.1,it,.95,.8,.5,"#d9a441",16).cyl(k,22.6,it,.65,.5,.5,"#f4eee0",16).cyl(k,23.1,it,.3,.05,1.6,"#d9a441",8),M.box(0,4.75,T+1.7,8.2,1.9,2.6,O),M.box(0,4.68,T+1.7,8.4,.1,2.8,"#ffd97a",0,!0).box(0,6.62,T+1.7,8.4,.1,2.8,"#ffd97a",0,!0),m(M),u(x,M),_(x,`NOW SHOWING
GOOD BOY 2`,7.6,1.55,0,5.7,T+3.03,{bg:"#fdf9ee",fg:"#23202a",font:"Impact, sans-serif",border:!1,glow:.75});for(const wt of[-1,1])_(x,"GOOD BOY 2",2.3,1.5,wt*4.13,5.7,T+1.7,{bg:"#fdf9ee",fg:"#23202a",font:"Impact, sans-serif",border:!1,glow:.75},wt*Math.PI/2);const bt=i2("DEL ORO",7.4,1.7,O,"#ffd97a");bt.position.set(0,7.55,T+2.6),x.g.add(bt);for(const wt of[0,1,2,3])_(x,"DEL ORO",1.6,8.6,k+Math.sin(wt*Math.PI/2)*1.03,17,it+Math.cos(wt*Math.PI/2)*1.03,{vertical:!0,bg:"#e8dcc0",fg:"#b3242e",font:"Impact, sans-serif",border:!1,glow:.75},wt*Math.PI/2)}{const x=f("arts",[-100,-74]),M=new Ht,T=x.d/2;d(x,M),M.box(0,0,0,x.w,9,x.d,"#c9bda8"),M.box(0,0,T+.1,x.w,9.8,.4,"#4b4f5a"),M.box(0,.2,T+.3,x.w*.8,3.2,.15,v);for(let R=-3;R<=3;R++)M.box(R*x.w*.11,.2,T+.36,.12,3.2,.14,"#22252c");M.box(0,3.5,T+1.4,x.w*.86,.35,2.4,"#e0584a"),M.box(0,9,0,x.w-.8,.1,x.d-.8,"#807a70");for(let R=0;R<5;R++)M.box(-x.w*.36+R*x.w*.18,4.5,T+.32,x.w*.08,3.9,.1,["#e0584a","#f0b23c","#46b5a3","#4b83c9","#a45bb5"][R],0,!0);for(const R of[-1,1])for(let D=0;D<5;D++)M.box(R*x.w/2,1,(-.4+D*.2)*x.d,.16,6.5,x.d*.1,D%2?"#4b4f5a":"#e0584a");u(x,M),_(x,`THE CENTER
FOR THE ARTS`,x.w*.58,2.6,0,6.6,T+.5,{bg:"#22252c",fg:"#ffffff",font:"Helvetica, Arial, sans-serif",border:!1,glow:.9})}{const x=f("lola",[-120,265]),M=new Ht,T=x.d/2;d(x,M),M.box(0,0,0,x.w,4.2,x.d,"#fbf7ee"),M.gable(0,4.2,0,x.w+1,2.8,x.d+1,"#5b5148"),M.box(0,3,T+1,x.w+.6,.2,2.4,"#5b5148");for(let R=0;R<5;R++)M.box(-x.w/2+.2+R*(x.w-.4)/4,0,T+2,.2,3,.2,"#fff");M.box(0,-.4,T+1,x.w+.4,.5,2.4,"#b9a88e");for(const R of[-1,1]){p(M,R*x.w*.28,.9,T,1.1,1.7);for(const D of[-1,1])M.box(R*x.w*.28+D*.95,.85,T+.06,.5,2,.1,"#2f6b4f");M.box(R*x.w*.3,4.3,-1,.8,4.1,.8,"#9a5a48")}M.box(0,0,T+.05,1.2,2.5,.1,"#8a2f3b"),M.add(new Pe(.5,12,10),"#6b4630",x.w*.36,.6,T+1.3,0,0,0,1,1.2,1).ball(x.w*.36,1.45,T+1.4,.36,"#6b4630").ball(x.w*.36,1.4,T+1.72,.16,"#a9805c").ball(x.w*.36-.24,1.72,T+1.35,.12,"#6b4630").ball(x.w*.36+.24,1.72,T+1.35,.12,"#6b4630").ball(x.w*.36,1.45,T+1.87,.05,"#111"),g(M,x,[.9],1,1.6),m(M),u(x,M),_(x,"HOME OF LOLA MONTEZ",5.4,.7,0,3.55,T+2.24,{})}{const x=f("library",[-45,165]),M=new Ht,T=x.d/2;d(x,M),M.box(0,0,0,x.w,6.4,x.d,"#b9654b"),M.box(0,6.4,0,x.w+.8,.6,x.d+.8,"#f1e8d6"),M.box(0,0,T+.8,6,5,1.6,"#f1e8d6"),M.gable(0,5,T+1,6.8,1.5,2.4,"#e2d6bf",!0);for(const R of[-2.4,-1,1,2.4])M.cyl(R,0,T+2,.28,.22,5,"#fffaf0");for(let R=0;R<3;R++)M.box(0,-.2-R*.2,T+2.2+R*.4,5.8,.3,.8,"#cfc6b4");M.box(0,0,T+1.62,1.6,3,.08,"#4d3324");for(const R of[-1,1])p(M,R*x.w*.36,1.7,T,1.4,2.8);g(M,x,[1.7],1.2,2.8),m(M),u(x,M),_(x,"PUBLIC LIBRARY",4.6,.62,0,4.62,T+2.32,{bg:"#e2d6bf",fg:"#4d3324",border:!1})}{const x=f("cityhall",[120,-110]),M=new Ht,T=x.d/2;d(x,M),M.box(0,0,0,x.w,7,x.d,"#d9c7a6"),M.box(0,7,0,x.w+.8,.7,x.d+.8,"#8a5a40");const R=Math.max(3,Math.round(x.w/3));for(let D=0;D<R;D++){const O=-x.w/2+(D+.5)*x.w/R;p(M,O,4.2,T,1.2,1.7),p(M,O,.9,T,1.2,1.9)}g(M,x,[.9,4.2]),M.cyl(x.w*.4,7,T-1.4,.08,.05,7,"#ddd",6),M.box(x.w*.4+.95,12.4,T-1.4,1.9,1.2,.06,"#f3f3f3").box(x.w*.4+.95,12.4,T-1.4,1.9,.2,.08,"#c0392b"),m(M),u(x,M),_(x,"CITY OF GRASS VALLEY",x.w*.6,.9,0,7.35,T+.46,{})}f("union",[-10,86]);{const x=f("goldminers"),M=new Ht,T=x.d/2;d(x,M),M.box(0,0,0,x.w,11,x.d,"#d8c39c"),M.hip(0,11,0,x.w+1.6,3.4,x.d+1.6,"#6a4a3a",.45);for(let R=0;R<3;R++)for(let D=-x.w/2+2;D<x.w/2-1;D+=3.4)p(M,D,R*3.6+1,T,1.5,1.7),M.box(D,R*3.6+1,-T,1.6,1.8,.14,v);g(M,x,[1,4.6,8.2],1.4,1.7),m(M),u(x,M),_(x,"GOLD MINERS INN",9,1.2,0,10.9,T+.9,{bg:"#5a2f22"})}for(const[x,M,T,R]of[["emmanuel","#b5483c","#4c4c54","EMMANUEL · 1858"],["stpatrick","#e9e0cd","#5b6b5a","ST. PATRICK’S"],["stjoseph","#b0614a","#55585c","ST. JOSEPH’S"]]){const D=f(x),O=new Ht,K=D.d/2,W=D.w>D.d*1.3;if(d(D,O),O.box(0,0,0,D.w,6,D.d,M),O.gable(0,6,0,D.w+.8,Math.min(6.5,(W?D.d:D.w)*.5),D.d+.8,T,!W),x==="stpatrick")for(const k of[-1,1])S(O,k*D.w*.36,K-1,9,3.2,5,M,T);else S(O,W?0:D.w*.3,K,8.5,3.2,6.5,M,T);O.box(W?0:-D.w*.08,0,K+(W?1.62:.02),1.8,3,.12,"#5b3524");for(const k of[-1,1])for(let it=-2;it<=2;it++)p(O,k*D.w/2,1.5,it*D.d*.17,1,2.8,k,"#f0e2b8");t.panes.forEach(k=>{k[0]===O&&O.box(k[1],k[2],k[3],k[4],k[5],k[6],["#e2574c","#4c8fe2","#f0b73c","#58b368"][r()*4|0],0,!0)}),t.panes=t.panes.filter(k=>k[0]!==O),u(D,O),_(D,R,3.8,.7,W?0:-D.w*.08,3.7,K+(W?1.72:.12),{})}const y=(x,M,T,R,D,O,K)=>{x.box(M,T,R,D,O,K,"#8d8276");for(let W=0;W<D*O*.55;W++){const k=.35+r()*.6;x.box(M+(r()-.5)*(D-k),T+r()*(O-k*.6),R,k,k*.6,K+.12,["#9c9184","#7a7067","#a89a86","#8a7b68"][r()*4|0])}for(let W=0;W<K*O*.4;W++){const k=.35+r()*.6;x.box(M,T+r()*(O-k*.6),R+(r()-.5)*(K-k),D+.12,k*.6,k,["#9c9184","#7a7067","#a89a86"][r()*3|0])}};{const x=f("cottage",[1170,1170]),M=new Ht,T=x.d/2;d(x,M),y(M,0,0,0,x.w*.96,4.2,x.d*.96),M.box(0,4.2,0,x.w*.97,2.6,x.d*.97,"#8e3f33"),M.gable(0,6.8,0,x.w+1.4,4.4,x.d+1.4,"#594a42");for(const R of[-1,1])M.gable(R*x.w*.28,5.4,T*.7,4.4,3.2,x.d*.55,"#594a42",!0),p(M,R*x.w*.28,4.6,T*.98,1.8,1.6),p(M,R*x.w*.28,1.2,T*.98,2,1.8),y(M,R*x.w*.42,4,-1,1.5,8.4,1.5);M.box(0,0,T,1.7,2.9,.3,"#3e2a20"),g(M,x,[1.2],1.6,1.7,.97),m(M),u(x,M)}{const x=f("clubhouse"),M=new Ht,T=x.d/2;d(x,M),M.box(0,0,0,x.w,3.4,x.d,"#7f3b30"),M.gable(0,3.4,0,x.w+1.6,3.4,x.d+1.6,"#54473f");for(let R=-x.w/2+1.6;R<x.w/2;R+=3)p(M,R,1,T,1.3,1.5);m(M),u(x,M)}const L=(x,M,T="#6d4d35")=>{const R=new Ht,D=1.5,O=3.6;for(const K of[-1,1])for(const W of[-1,1])R.beam([K*O,-1,W*O],[K*D,M,W*D],.26,T);for(let K=1;K<6;K++){const W=K/6,k=O+(D-O)*W,it=M*W,bt=O+(D-O)*(W+1/6),wt=M*(W+1/6);for(const kt of[-1,1])R.beam([-k,it,kt*k],[k,it,kt*k],.13,T).beam([kt*k,it,-k],[kt*k,it,k],.13,T),K<6&&R.beam([-k,it,kt*k],[bt,wt,kt*bt],.09,T).beam([kt*k,it,k],[kt*bt,wt,-bt],.09,T)}R.beam([0,M-.5,2],[0,0,13],.24,T),R.beam([-1,M-.5,1.5],[-3,-1,12],.24,T).beam([1,M-.5,1.5],[3,-1,12],.24,T),R.box(0,M,0,4.4,.3,4.4,T),R.gable(0,M+3.2,0,4.8,1.4,4.8,"#7c4436");for(const K of[-2,2])for(const W of[-2,2])R.box(K,M+.3,W,.18,3,.18,T);x.add(R.mesh(t.plain,t.glow));for(const K of[-.6,.6]){const W=new Ht;W.add(new We(1.25,.11,6,22),"#2f3136");for(let bt=0;bt<4;bt++)W.beam([Math.cos(bt*.785)*-1.2,Math.sin(bt*.785)*-1.2,0],[Math.cos(bt*.785)*1.2,Math.sin(bt*.785)*1.2,0],.05,"#2f3136");const k=W.mesh(t.plain);k.rotation.y=Math.PI/2,k.position.set(K,M+1.7,0);const it=new _e;it.add(k),x.add(it),s.push(bt=>{k.rotation.z=bt*1.4})}};{const x=f("headframe");L(x.g,20)}const N=(x,M,T=0,R=0)=>{R&&G(x,M,R);const D=new _e;return D.position.set(x,n.terrain(x,M),M),D.rotation.y=T,i.add(D),{g:D}},H=new de().makeScale(0,0,0),G=(x,M,T)=>{for(const R of n.trees)Math.hypot(R.x-x,R.z-M)<T&&(R.gone=!0,R.mesh.setMatrixAt(R.i,H),R.mesh.instanceMatrix.needsUpdate=!0)},w=(x,M)=>[(M+121.063)*86260,-(x-39.2185)*110990];{const[x,M]=w(39.2062,-121.0467),T=N(x,M,.2,16),R=new Ht;R.box(0,-1.5,0,15,6.5,11,"#8a4034"),R.gable(0,5,0,16,3.6,12,"#7d8288"),R.box(0,5,-3.6,8,7,5,"#8a4034"),R.gable(0,12,-3.6,9,2.4,6,"#7d8288");for(let k=-2;k<=2;k++)R.box(k*2.6,1.6,5.52,1.4,1.8,.1,v);u(T,R),_(T,"EMPIRE MINE",9,1.6,0,4.4,5.62,{bg:"#2b211a",fg:"#ffd257"}),n.addProp(x,M,7.5,14);const[D,O]=w(39.20665,-121.0463),K=N(D,O,2.4,9),W=new Ht;for(let k=0;k<3;k++){const it=k*2.6-2.6;W.box(it,.45,0,1.9,1,1.3,"#5b5f66"),W.ball(it,1.4,0,.75,k===1?"#ffc21a":"#8a7a66",!1,.55);for(const bt of[-1,1])for(const wt of[-.6,.6])W.add(new ue(.28,.28,.1,12),"#2f3136",it+wt,.28,bt*.55,Math.PI/2,0,0)}for(const k of[-.45,.45])W.box(0,0,k,10,.08,.1,"#4a3a30");u(K,W),n.addProp(D,O,2,2),c.empire=[x,M]}{const x=f("northstar"),M=new Ht,T=x.d/2;d(x,M),y(M,0,0,0,x.w*.97,5,x.d*.97),M.gable(0,5,0,x.w+1.2,4,x.d+1.2,"#7a3a30");for(const k of[-1,1])p(M,k*x.w*.28,1.4,T,1.6,2.2);M.box(0,0,T,3,3.6,.3,"#4a3528"),m(M),u(x,M),_(x,"NORTH STAR POWERHOUSE",8,1,0,4.6,T+.3,{bg:"#2b211a"});const R=new Ht,D=4.57;R.add(new We(D,.22,8,48),"#8a3b2c"),R.add(new We(D*.55,.1,6,36),"#8a3b2c"),R.add(new ue(.5,.5,1.2,14),"#3a3b40",0,0,0,Math.PI/2);for(let k=0;k<12;k++){const it=k*Math.PI/6;R.beam([0,0,0],[Math.cos(it)*D,Math.sin(it)*D,0],.08,"#8a3b2c")}for(let k=0;k<40;k++){const it=k/40*6.283;R.add(new Pe(.3,8,6),"#c9a25a",Math.cos(it)*(D+.3),Math.sin(it)*(D+.3),0,0,0,it,.55,1,1.3)}const O=R.mesh(t.plain);O.position.set(x.w/2+6.4,D+.9,T-2),x.g.add(O),s.push(k=>{O.rotation.z=-k*.9});const K=new Ht;for(const k of[-1,1])K.beam([x.w/2+4.2,0,T-2+k],[x.w/2+6.4,D+.9,T-2+k],.16,"#4a3528").beam([x.w/2+8.6,0,T-2+k],[x.w/2+6.4,D+.9,T-2+k],.16,"#4a3528");u(x,K);const W=x.g.localToWorld(new J(x.w/2+6.4,0,T-2));x.g.updateMatrixWorld(),W.copy(x.g.localToWorld(new J(x.w/2+6.4,0,T-2))),G(W.x,W.z,9),n.addProp(W.x,W.z,2.6,9)}const E=(x,M,T)=>{for(let R=0;R<160;R+=5)for(let D=0;D<6.28;D+=.5){const O=x+Math.cos(D)*R,K=M+Math.sin(D)*R;let W=!0;for(let k=0;k<6.28&&W;k+=.52)for(const it of[.35,.7,1]){const bt=O+Math.cos(k)*T*it,wt=K+Math.sin(k)*T*it;if(n.surface(bt,wt).road||n.inBuilding(bt,wt,1)){W=!1;break}}if(W)return[O,K]}return[x,M]};{const[x,M]=E(-1350,1420,12),T=N(x,M,.8,17),R=13,D=new Ht;for(const z of[-1,1]){D.add(new We(R,.16,8,48),"#ff5fa2",0,0,z*1.2);for(let X=0;X<12;X++){const $=X*Math.PI/6;D.beam([0,0,z*1.2],[Math.cos($)*R,Math.sin($)*R,z*1.2],.07,"#ffffff")}for(let X=0;X<48;X++){const $=X/48*6.283;D.ball(Math.cos($)*R,Math.sin($)*R,z*1.42,.16,["#ffe066","#6ef3ff","#ff8fd0"][X%3],!0)}}const O=D.mesh(t.plain,t.glow);O.position.y=R+2.6,T.g.add(O);const K=[];for(let z=0;z<12;z++){const X=new Ht,$=["#ff595e","#ffca3a","#8ac926","#1982c4","#a064d6","#ff924c"][z%6];X.box(0,-2,0,1.8,.9,1.8,$),X.hip(0,-.25,0,2.2,.7,2.2,$,.1);for(const pt of[-1,1])X.box(pt*.8,-1.1,0,.07,1,.07,"#fff");const st=X.mesh(t.plain);T.g.add(st),K.push(st)}s.push(z=>{const X=z*.22;O.rotation.z=X,K.forEach(($,st)=>{const pt=X+st*Math.PI/6;$.position.set(Math.cos(pt)*R,R+2.6+Math.sin(pt)*R,0)})});const W=new Ht;for(const z of[-1,1])W.beam([-6,0,z*2],[0,R+2.6,z*1.8],.3,"#3b82c4").beam([6,0,z*2],[0,R+2.6,z*1.8],.3,"#3b82c4");W.cyl(0,0,0,7.5,7.5,.3,"#b98d5a",24),u(T,W),n.addProp(x,M,6.5,6);const[k,it]=E(-1420,1370,9),bt=N(k,it,0,13),wt=new Ht;for(let z=0;z<16;z++){const X=z*Math.PI/8,$=new ue(8,8,3.4,2,1,!0,X,Math.PI/8),st=new ue(.5,8.4,4.8,2,1,!0,X,Math.PI/8);wt.add($,z%2?"#fff6e6":"#e23b3b",0,1.7,0).add(st,z%2?"#e23b3b":"#fff6e6",0,5.8,0)}wt.cyl(0,8,0,.1,.1,2.4,"#ddd",6).box(.8,9.6,0,1.6,.8,.06,"#ffca3a"),u(bt,wt),n.addProp(k,it,8.2,8);const[kt,Kt]=E(-1300,1340,7),jt=N(kt,Kt,0,10),U=new _e,B=new Ht;B.cyl(0,.3,0,5,5,.3,"#ffe9b5",24).cyl(0,.6,0,.7,.7,4,"#ffca3a",12);for(let z=0;z<12;z++)B.add(new ue(.2,5.6,2,2,1,!0,z*Math.PI/6,Math.PI/6),z%2?"#ff8fc4":"#fff",0,5.4,0);for(let z=0;z<8;z++){const X=z*Math.PI/4,$=Math.cos(X)*3.7,st=Math.sin(X)*3.7,pt=z%2?"#ff7ab8":"#ffffff",P=new J(-Math.sin(X),0,Math.cos(X));B.cyl($,.6,st,.05,.05,4,"#ffca3a",6),B.add(new Pe(.45,10,8),pt,$,2,st,0,-X,0,.7,.8,1.5),B.ball($+P.x*.8,2.7,st+P.z*.8,.3,pt);for(const[Z,Y]of[[.4,.2],[.4,-.2],[-.4,.2],[-.4,-.2]])B.cyl($+P.x*Z+Math.cos(X)*Y,.9,st+P.z*Z+Math.sin(X)*Y,.07,.07,.9,pt,5)}U.add(B.mesh(t.plain)),jt.g.add(U),s.push(z=>{U.rotation.y=-z*.5}),n.addProp(kt,Kt,5.3,6),c.fair=[x,M]}{const x=[2,-74.3],M=N(...x,0),T=new Ht;T.box(0,0,0,.95,.5,.95,"#1c1f22").box(0,.5,0,.72,2.9,.72,"#23272a").box(0,3.4,0,.5,2,.5,"#1c1f22").box(0,5.5,0,1.5,1.7,1.5,"#23272a").hip(0,7.2,0,1.8,.8,1.8,"#1c1f22",.05).ball(0,8.1,0,.16,"#d9a441"),u(M,T),n.addProp(...x,.6,7);for(let R=0;R<4;R++){const D=new _e;D.rotation.y=R*Math.PI/2;const O=new se(new Pl(.62,24),new rn({color:16774358}));O.position.set(0,6.35,.77),D.add(O);const K=(it,bt)=>{const wt=new se(new $n(bt,it).translate(0,it/2,0),new rn({color:1710618}));return wt.position.set(0,6.35,.79),D.add(wt),wt},W=K(.34,.07),k=K(.5,.045);s.push(()=>{const it=new Date;k.rotation.z=-it.getMinutes()/60*6.283,W.rotation.z=-(it.getHours()%12+it.getMinutes()/60)/12*6.283}),M.g.add(D)}c.clock=[4,-56]}{const[x,M]=w(39.2217,-121.0753),T=new Ht;T.add(new ue(.5,.25,7,10),"#d9b36a",0,0,0,Math.PI/2),T.box(0,.7,1.2,11,.14,2,"#f7ecd0"),T.box(0,.1,-3.2,3.6,.1,1,"#f7ecd0").box(0,.1,-3.3,.1,1.3,1,"#c93b4a");for(const K of[-1,1])T.beam([K*.3,-.3,1.2],[K*3.4,.7,1.2],.05,"#6b4a30").add(new We(.42,.08,6,14),"#222",K*.8,-1.1,1.3,0,Math.PI/2,0).beam([K*.3,-.3,1.2],[K*.8,-1.1,1.3],.05,"#6b4a30");const R=new _e;R.add(T.mesh(t.plain));const D=new Ht().box(0,-1.3,3.6,.2,2.6,.06,"#5b3a22").mesh(t.plain);R.add(D),i.add(R);const O=n.terrain(x,M)+34;s.push(K=>{const W=K*.28;R.position.set(x+Math.cos(W)*95,O+Math.sin(K*.7)*3,M+Math.sin(W)*95),R.rotation.set(0,-W,-.28,"YXZ"),D.rotation.z=K*30}),c.gilmore=[x,M]}{const x=f("love"),M=new Ht,T=x.d/2;d(x,M),M.box(0,0,0,x.w,4.4,x.d,"#c8b48e"),M.gable(0,4.4,0,x.w+1.4,3.2,x.d+1.4,"#5d7a5c");for(let R=-x.w/2+2;R<x.w/2;R+=3.2)p(M,R,1.2,T,1.6,1.8);g(M,x,[1.2],1.5,1.8),m(M),u(x,M),_(x,"LOVE",5,1.6,0,5.3,T+.8,{bg:"#d33d5a",fg:"#fff"});for(let R=0;R<9;R++){const[D,O]=E(-1e3+r()*260-130,120+r()*260-60,2),K=N(D,O),W=new Ht;W.cyl(0,0,0,.05,.05,1.7,"#999",6).cyl(0,.7,0,.3,.38,.28,"#e2b93b",12).cyl(0,1.45,0,.34,.34,.14,"#e2b93b",12),u(K,W)}c.condon=[x.g.position.x,x.g.position.z]}{const[x,M]=w(39.2138,-121.055),[T,R]=E(x,M,7),D=N(T,R,.3,9),O=new Ht;O.box(-2,0,0,2.2,2.4,2.2,"#3b82c4"),O.hip(-2,3.6,0,2.8,1.4,2.8,"#ff595e",.05);for(const k of[-1,1])for(const it of[-1,1])O.box(-2+k,2.4,it,.12,1.3,.12,"#ffca3a");O.add(new Cn(1,.12,4.4),"#ffca3a",1,1.25,0,0,Math.PI/2,.58);for(const k of[-1,1])O.beam([4,0,k],[4.6,3,k*.1],.08,"#8ac926");O.beam([4.6,3,0],[4.6,3,-5],.08,"#8ac926"),u(D,O);const K=N(T,R+7),W=new Ht;W.box(-1.9,0,0,.2,1.8,.2,"#6b4a30").box(1.9,0,0,.2,1.8,.2,"#6b4a30"),u(K,W),_(K,"MEMORIAL PARK",4,.9,0,1.6,.12,{}),n.addProp(T-2,R,1.6,4),c.memorial=[T,R]}{const x=N(130,300,-2.6,8),M=new Ht;for(const T of[-1,1])y(M,T*3.4,0,0,1,2.6,1);u(x,M),_(x,`WELCOME TO
GRASS VALLEY`,5.6,2.2,0,1.9,.1,{bg:"#24402c",fg:"#ffd257"})}{const x=n.ways.find(it=>it.c==="pedestrian"&&n.names[it.name]==="Mill Street"),M=x.n.map(it=>n.nodes[it]),T=new Ht;let R=0,D=0;const O=[];for(let it=0;it+1<M.length;it++){const[bt,wt]=M[it],[kt,Kt]=M[it+1],jt=Math.hypot(kt-bt,Kt-wt),U=(kt-bt)/jt,B=(Kt-wt)/jt;for(let z=0;z<jt;z++)if(++R%11===0){const X=bt+U*z,$=wt+B*z,st=n.terrain(X,$)+6.6,pt=D++%2?5:-5;let P=null;for(let Z=0;Z<=14;Z++){const Y=Z/14,Q=(Y-.5)*13.6,ot=X+B*Q+U*pt*(Y-.5),Mt=$-U*Q+B*pt*(Y-.5),lt=st-Math.sin(Y*Math.PI)*1.15;P&&T.beam(P,[ot,lt,Mt],.018,"#222",!1,3),O.push([ot,lt-.1,Mt,Z]),P=[ot,lt,Mt]}}}i.add(T.mesh(t.plain));const K=new Oi(new Pe(.1,7,6),new rn,O.length),W=new de,k=new Wt;O.forEach((it,bt)=>{K.setMatrixAt(bt,W.makeTranslation(it[0],it[1],it[2])),K.setColorAt(bt,k.set("#ffe2a0"))}),i.add(K),t.setBulbs=it=>{O.forEach((bt,wt)=>K.setColorAt(wt,k.set(it?["#ff4b4b","#4bff7a","#ffd84b","#5bb0ff"][bt[3]%4]:"#ffe2a0"))),K.instanceColor.needsUpdate=!0}}{const x=N(-38.5,134.5,0),M=new Ht;M.cyl(0,0,0,.3,.3,1.4,"#6b4a30",8);for(let T=0;T<5;T++)M.add(new bn(2.3-T*.42,2.3,12),T%2?"#1f5c37":"#267044",0,2.1+T*1.25,0);for(let T=0;T<90;T++){const R=T/90,D=T*2.4,O=2.25*(1-R)+.1;M.ball(Math.cos(D)*O,1.2+R*6.9,Math.sin(D)*O,.11,["#ff4b4b","#ffd84b","#5bb0ff","#ff8fd0"][T%4],!0)}M.add(new Wr(.6),"#ffe27a",0,8.6,0,0,0,0,1,1,1,!0),u(x,M),x.g.visible=!1,t.xmasTree=x.g}for(const x of On){const M=a[x.id],T=c[x.id]||M&&[M.cx,M.cz];x.x=T[0],x.z=T[1];const R=l[x.id==="condon"?"love":x.id]||T,D=o(R[0],R[1],()=>!0),O=o(R[0],R[1]),K=O.d<D.d+14?O:D;x.sx=K.x,x.sz=K.z,x.sy=n.surface(K.x,K.z).h}return{group:i,update:x=>s.forEach(M=>M(x))}}const du="Georgia, serif",Qn="Helvetica, Arial, sans-serif",es='Rockwell, "Courier New", Georgia, serif',fs="#4d6672";class p2{constructor(t,e,i,s,r){Object.assign(this,{g:t,n:e,s:i,h:s,r})}on(t,e,i,s,r,a){const o=this.s;t.fillStyle=a,t.fillRect(e*o,(this.h-i-r)*o,s*o,r*o)}rect(t,e,i,s,r){return this.on(this.g,t,e,i,s,r),this}lit(t,e,i,s,r){return this.on(this.n,t,e,i,s,r),this}brick(t,e,i,s,r,a="rgba(235,225,210,.35)"){this.rect(t,e,i,s,r);const o=.115,c=.34,l=this.r;for(let f=0;f*o<s;f++)for(let h=-(f%2)/2;h*c<i;h++){const u=Math.max(0,h*c),d=Math.min(i,(h+1)*c),p=l();d>u&&this.rect(t+u,e+f*o,d-u,Math.min(o,s-f*o),p<.5?`rgba(0,0,0,${p*.32})`:`rgba(255,255,255,${(p-.5)*.22})`)}for(let f=0;f*o<s;f++)this.rect(t,e+f*o,i,.022,a);return this}boards(t,e,i,s,r,a=.2,o=!1){if(this.rect(t,e,i,s,r),o)for(let c=0;c<i;c+=a)this.rect(t+c,e,.03,s,"rgba(0,0,0,.25)");else for(let c=0;c<s;c+=a)this.rect(t,e+c,i,.035,"rgba(0,0,0,.2)");return this}glass(t,e,i,s,r="#ffcf86"){const a=this.g,o=this.s,c=(this.h-e-s)*o,l=a.createLinearGradient(0,c,0,c+s*o);return l.addColorStop(0,"#86a6b4"),l.addColorStop(.45,fs),l.addColorStop(1,"#27343b"),a.fillStyle=l,a.fillRect(t*o,c,i*o,s*o),a.fillStyle="rgba(255,255,255,.14)",a.beginPath(),a.moveTo(t*o,c+s*o*.7),a.lineTo((t+i*.7)*o,c),a.lineTo((t+i)*o,c),a.lineTo(t*o,c+s*o),a.fill(),r&&this.lit(t,e,i,s,r),this}win(t,e,i,s,{f:r="#f4eedf",arch:a=!1,hood:o,shut:c,sill:l=!0,on:f=this.r()<.5?"#ffc063":null,bars:h=1,pane:u=!0}={}){if(c)for(const p of[t-i*.55,t+i*1.05]){this.rect(p,e,i*.5,s,c);for(let v=.1;v<s-.05;v+=.14)this.rect(p+.05,e+v,i*.5-.1,.04,"rgba(0,0,0,.25)")}if(a){const p=this.g,v=this.s,g=(t+i/2)*v,m=(this.h-e-s)*v;if(p.fillStyle=r,p.beginPath(),p.arc(g,m,(i/2+.1)*v,Math.PI,0),p.fill(),p.fillStyle=fs,p.beginPath(),p.arc(g,m,i/2*v,Math.PI,0),p.fill(),f){const _=this.n;_.fillStyle=f,_.beginPath(),_.arc(g,m,i/2*v,Math.PI,0),_.fill()}}return this.rect(t-.1,e-.1,i+2*.1,s+(a?.1:2*.1),r),u&&this.glass(t,e,i,s,f),h&&(this.rect(t,e+s/2-.03,i,.06,r),this.lit(t,e+s/2-.03,i,.06,"#000")),h>1&&this.rect(t+i/2-.025,e,.05,s,r),l&&this.rect(t-.2,e-.24,i+.4,.14,r),o&&this.rect(t-.25,e+s+.1,i+.5,.32,o).rect(t-.32,e+s+.36,i+.64,.1,o),this}row(t,e,i,s,r,a={},o=0){for(let c=0;c<t;c++)this.win(o+(c+.5)*e/t-s/2,i,s,r,a);return this}shop(t,e,{h:i=2.9,f:s="#3b3029",kick:r=s,door:a=.5,bays:o=Math.max(2,Math.round(e/2)),doorC:c="#5a3a26",transom:l=!0,goods:f=!0}={}){this.rect(t,0,e,i,s);const h=a===null?0:1.05,u=t+a*(e-h),d=l?i-.62:i-.12,p=[[t,u],[u+h,t+e]].filter(v=>a!==null&&v[1]-v[0]>.5);a===null&&p.push([t,t+e]);for(const[v,g]of p){const m=Math.max(1,Math.round((g-v)/e*o)),_=(g-v)/m;this.rect(v+.06,.06,g-v-.12,.42,r);for(let S=0;S<m;S++){const y=v+S*_+.08,L=_-.16;if(this.glass(y,.55,L,d-.6),l&&this.glass(y,d+.06,L,i-d-.18,"#ffb65a"),f)for(let N=.12;N<L-.3;N+=.34){const H=.15+this.r()**2*1.1,G=`hsl(${this.r()*360|0},${22+this.r()*30|0}%,${42+this.r()*34|0}%)`;this.rect(y+N,.58,.26,H,G),this.lit(y+N,.58,.26,H,"#a5713a")}}}return h&&(this.rect(u,0,h,d,c),this.glass(u+.14,.75,h-.28,d-.95,"#ffb65a"),this.rect(u+h-.2,1,.06,.2,"#d9b36a"),l&&this.glass(u+.06,d+.06,h-.12,i-d-.18,"#ffb65a")),this}text(t,e,i,s,{c:r="#fff",font:a=du,w:o=1e9,weight:c=700,glow:l=!1,spread:f=0,edge:h,lit:u=r}={}){for(const d of l?[this.g,this.n]:[this.g]){const p=this.s;d.save(),d.textAlign="center",d.textBaseline="alphabetic",f&&"letterSpacing"in d&&(d.letterSpacing=f*p+"px");let v=s*1.38*p;d.font=`${c} ${v}px ${a}`;const g=d.measureText(t).width;g>o*p&&(v*=o*p/g,d.font=`${c} ${v}px ${a}`),h&&(d.lineWidth=v*.16,d.lineJoin="round",d.strokeStyle=h,d.strokeText(t,e*p,(this.h-i)*p)),d.fillStyle=d===this.n?u:r,d.fillText(t,e*p,(this.h-i)*p),d.restore()}return this}sign(t,e,i,s,r,{bg:a="#22352c",fg:o="#f7e7bd",border:c=o,...l}={}){this.rect(t-i/2,e,i,s,c||a),c&&this.rect(t-i/2+.05,e+.05,i-.1,s-.1,a),this.lit(t-i/2,e,i,s,"#3a3226");const f=r.split(`
`),h=s/f.length;return f.forEach((u,d)=>this.text(u,t,e+s-(d+1)*h+h*.27,h*.5,{c:o,w:i*.9,glow:!0,...l})),this}disc(t,e,i,s){const r=this.g,a=this.s;return r.fillStyle=s,r.beginPath(),r.arc(t*a,(this.h-e)*a,i*a,0,7),r.fill(),this}}class m2{constructor(t,e){this.w=t,this.h=e,this.jobs=[]}add(t,e,i,s,r){this.jobs.push({w:t,h:e,scale:i,draw:s,emit:r})}bake(){const{w:t,h:e,jobs:i}=this,s=3,r=In(1862);let a=60,o;for(;;a-=1){let p=0,v=0,g=0,m=!0;if(o=[...i].sort((_,S)=>S.h*S.scale-_.h*_.scale).map(_=>{const S=a*_.scale,y=Math.ceil(_.w*S)+s*2,L=Math.ceil(_.h*S)+s*2;p+y>t&&(p=0,v+=g,g=0),(y>t||v+L>e)&&(m=!1);const N={j:_,s:S,x:p+s,y:v+s};return p+=y,g=Math.max(g,L),N}),m||a<8)break}const c=Ln(t,e,p=>{p.fillStyle="#8a8178",p.fillRect(0,0,t,e)}),l=Ln(t/2,e/2,p=>{p.fillStyle="#000",p.fillRect(0,0,t,e)}),f=c.getContext("2d"),h=l.getContext("2d");h.scale(.5,.5);for(const{j:p,s:v,x:g,y:m}of o){for(const _ of[f,h])_.save(),_.beginPath(),_.rect(g-1,m-1,p.w*v+2,p.h*v+2),_.clip(),_.translate(g,m);p.draw(new p2(f,h,v,p.h,r)),f.restore(),h.restore(),p.emit((_,S)=>[(g+_*v)/t,1-(m+(p.h-S)*v)/e])}this.px=a;const u=Bn(c,!1),d=Bn(l,!1);return{map:u,emissiveMap:d}}}const Qe=[-1,0],Ge=[1,0],Ca=[0,1],Pa=(n,t,e,i,s={})=>{n.brick(0,0,t,3.1,"#8a4a38"),e&&n.boards(.4,0,t-.8,3.1,"#8a5a34",.3,!0),n.shop(.6,t-1.2,{f:e?"#6b4327":"#6e3a2c",h:2.75,...s}),n.rect(0,3.1,t,1.7,"#d8ceb8")},xr={y:2.95,rise:1.35,d:2.7,c:"#77716a",rib:!0},Ze=(n,t={})=>({y:3.15,rise:.35,d:2.6,c:n,posts:n,...t}),pu=[[911104462,Qe,4.8,"#d8ceb8",(n,t)=>{Pa(n,t,!1,"",{door:1})},{roofs:[xr],blade:["RE/MAX","#ffffff","#1f4e9c"]}],[911104461,Qe,4.8,"#d8ceb8",(n,t)=>Pa(n,t,!0),{roofs:[xr],blade:[`TRIBAL
WEAVER`,"#4b2f1c","#f3d9a0"]}],[941071814,Qe,4.8,"#d8ceb8",(n,t)=>Pa(n,t,!1),{roofs:[xr],blade:[`THE BOOK
SELLER`,"#23402f","#f5e6b8"]}],[911104460,Qe,4.8,"#d8ceb8",(n,t)=>Pa(n,t,!0,"",{door:.3}),{roofs:[xr],blade:[`SERGIO’S
CAFFÈ`,"#7c1f22","#fff2d8"]}],[911104459,Qe,5.2,"#a9525f",(n,t)=>{n.rect(0,0,t,6.6,"#b85a68"),n.rect(0,4.9,t,.12,"#8e3f4c"),n.shop(.4,t-.8,{f:"#6f6a70",kick:"#d9728c",doorC:"#a5532b"}),n.sign(t/2,4.05,t*.72,.72,"LAZY DOG",{bg:"#fbe9ee",fg:"#b03060",font:es})},{steps:[[.2,.8,6],[.36,.64,6.6]],roofs:[{y:2.75,rise:1,d:1.7,c:"#7d2433",skirt:!0}],blade:[`LAZY DOG
CHOCOLATERIA`,"#fbe9ee","#b03060"]}],[911104458,Qe,7,"#e4e0d6",(n,t)=>{n.boards(0,0,t,5,"#ece8de",.3,!0),n.rect(0,4.7,t,2.3,"#5a3a33");for(let e=4.7;e<7;e+=.32)for(let i=-(e*9%2)*.15;i<t;i+=.3)n.rect(i,e,.26,.28,n.r()<.5?"#64423a":"#4e322c");n.shop(.4,t-.8,{f:"#2f4038"}),n.sign(t/2,3.95,3,.55,"ART WORKS GALLERY",{bg:"#a2512b",fg:"#fff3dc",font:Qn})},{roofs:[{y:2.85,rise:.85,d:1.7,c:"#1f4a3c",skirt:!0}],blade:["ART WORKS","#a2512b","#fff3dc"]}],[911104457,Qe,7.6,"#d9cfba",(n,t)=>{n.rect(0,0,t,8.4,"#e6dcc6");const e=t/2;for(const s of[1.1,t-1.1]){n.rect(s-.55,3.6,1.1,4,"#77757a");for(let r=0;r<5;r++)n.rect(s-.4+r*.17,5.3,.085,2.3,r%2?"#f5f2ea":"#23232c");n.rect(s-.4,3.7,.8,1.4,"#e8d7a6");for(let r=0;r<4;r++)for(let a=0;a<7;a++)n.disc(s-.3+r*.2,3.82+a*.2,.05,"#a3865a")}for(let s=2.6;s<t-2.4;s+=.85)n.rect(s,8.1,.28,.16,"#4b4a52");n.rect(2.7,3.75,t-5.4,1.65,"#6e6d74");const i=(t-5.8)/7;for(let s=0;s<7;s++)n.win(2.9+s*i+.1,3.95,i-.2,1.25,{f:"#f2eee4",sill:!1});for(const s of[2,5])for(let r=0;r<5;r++)n.rect(2.9+s*i-.35+r*.15,3.75,.08,1.65,r%2?"#f5f2ea":"#23232c");n.sign(e,6.05,t-6,1.15,"TESS’ KITCHEN STORE",{bg:"#20242f",fg:"#f2ead2",border:"#8d6a3c",font:du}),n.shop(.7,t-1.4,{f:"#24262e",kick:"#e0b23c",door:.5,bays:6,transom:!1})},{steps:[[.15,.85,8.4]],roofs:[{y:2.6,rise:1.05,d:2,c:"#34363f",lip:"#e3ac3c"}],blade:["TESS’","#20242f","#f2ead2"]}],[911104456,Qe,6.8,"#ded3bd",(n,t)=>{n.rect(0,0,t,6.8,"#e9dfcb"),n.rect(.1,3.3,t-.2,2.4,"#c5202e"),n.rect(.5,3.6,t-1,1.5,"#f3ead6").rect(1.1,5.1,t-2.2,.28,"#f3ead6");for(let e=.1;e<t;e+=.3)n.rect(e,3.3,.02,2.4,"rgba(255,255,255,.18)");n.text("FOOTHILL MERCANTILE",t/2,4.05,.62,{c:"#23302a",w:t-1.6,font:es,glow:!1}),n.rect(0,0,t,3.3,"#c5202e");for(let e=.5;e<3.2;e+=.55)n.rect(0,e,t,.12,"#f3ead6");n.shop(.75,t-1.5,{f:"#c5202e",kick:"#c5202e",doorC:"#2d4a3a",transom:!1})},{roofs:[{y:2.55,rise:.75,d:1.6,c:"#2f5a45",stripe:"#c96a4b",skirt:!0}]}],[911104455,Qe,6.8,"#cdb489",(n,t)=>{n.brick(0,0,t,6,"#dcc49a"),n.rect(0,5.85,t,.95,"#33292a").rect(0,5.7,t,.16,"#3d6b62").rect(0,5.5,t,.12,"#8f3a3a"),n.rect(0,0,t,3.2,"#55707a"),n.shop(.3,t*.46,{f:"#55707a",kick:"#e4d6b4"}),n.shop(t*.53,t*.44,{f:"#55707a",kick:"#e4d6b4",door:.6}),n.text("NATIVE WREN",t/2,4.35,.52,{c:"#5b2a2c",w:t*.7,spread:.1})},{cornice:[[6.8,"#33292a",.35,.3]],roofs:[{y:2.75,rise:.95,d:1.8,c:"#7d1f33",skirt:!0}],blade:[`NATIVE
WREN`,"#f3ead6","#7d1f33"]}],[911104454,Qe,6.9,"#2f7f78",(n,t)=>{n.rect(0,0,t,7.5,"#ead7ac");for(const e of[0,t-.5])n.rect(e,0,.5,7.5,"#1f7f79");n.rect(0,6.5,t,.35,"#1f7f79").rect(.5,4.55,t-1,.16,"#c0503a");for(let e=0;e<3;e++)n.win(.8+e*(t-1.6)/3+.1,4.95,(t-1.6)/3-.2,1.15,{f:"#b1523d",sill:!1});n.shop(.55,t-1.1,{f:"#1f7f79",doorC:"#26302f"})},{steps:[[.14,.86,7.25],[.3,.7,7.5]],roofs:[{y:6.15,rise:.55,d:.8,c:"#1d2226",lip:"#23a094"},{y:2.75,rise:1.1,d:1.6,c:"#1d2226",lip:"#23a094"}]}],...[[911104484,`CRYSTAL
EMPIRE GEMS`,"#4b2f6b","#f4e6ff"],[911104483],[911104482]].map(([n,t,e,i],s)=>[n,Qe,7.2,"#cfcdc6",(r,a)=>{r.brick(0,0,a,8.2,"#dedcd5","rgba(120,120,120,.2)"),r.rect(0,6.5,a,.18,"#c3c0b8");for(let o=.1;o<a;o+=.24)r.rect(o,6.32,.12,.16,"#b7b4ac");r.rect(a/2-.9,7.25,1.8,.75,"#c3c0b8"),r.row(2,a,4.3,.85,1.35,{f:"#8e3b34",shut:"#8f9298",arch:!1}),r.rect(0,0,a,3.2,"#6f7780"),r.shop(.2,a-.4,{f:"#5d666f",kick:"#e8e4da",door:s===1?.2:.75})},{steps:[[.28,.72,8.2]],cornice:[[7.1,"#c3c0b8",.2,.22]],roofs:[{y:2.8,rise:1.1,d:1.7,c:"#8c1f2c",skirt:!0}],blade:t&&[t,e,i]}]),[911104481,Qe,7.8,"#b9b2a2",(n,t)=>{n.brick(0,0,t,7.8,"#cdc5b2","rgba(120,115,105,.25)"),n.rect(0,6.35,t,.3,"#8f939c");for(const[e,i,s]of[[t*.1,2.1,2],[t*.44,1.15,1],[t*.72,2.1,2]]){n.rect(e-.25,6.05,i+.5,.5,"#8f939c").rect(e+i/2-.2,6.05,.4,.72,"#8f939c");for(let r=0;r<s;r++){const a=e+r*i/s+.06,o=i/s-.12;n.win(a,3.95,o,2.05,{f:"#f4efe2",sill:!1}),n.g.strokeStyle="#e9e5da",n.g.lineWidth=.035*n.s;for(let c=0;c<3;c++)n.g.beginPath(),n.g.moveTo((a+c*o/3)*n.s,(n.h-5.1)*n.s),n.g.lineTo((a+(c+.5)*o/3)*n.s,(n.h-5.9)*n.s),n.g.lineTo((a+(c+1)*o/3)*n.s,(n.h-5.1)*n.s),n.g.stroke()}}n.rect(0,0,t,3.3,"#8d919a"),n.shop(t*.14,t*.5,{f:"#7a2b35",kick:"#7e828c",doorC:"#4b4f58"}),n.rect(t*.68,0,1,2.5,"#5a3a2a"),n.disc(t*.87,1.75,.95,"#1f1a18").disc(t*.87,1.75,.8,fs),n.text("READING ROOM",t*.87,1.9,.16,{c:"#f0c64a",w:1.35})},{cornice:[[7.5,"#8b8e96",.5,.35,"#3b3d44"]],roofs:[{y:3.45,rise:0,d:2.5,c:"#5c6069",posts:"#2d2f35",rail:"#25272c"}],blade:[`CHRISTIAN SCIENCE
READING ROOM`,"#27476b","#f3e6b4"]}],[911104480,Qe,8,"#e0d6c0",(n,t)=>{n.brick(0,0,t,8,"#f0e6d0","rgba(150,140,120,.2)"),n.text("THE UNION",t/2,6.15,.72,{c:"#7a5136",w:t*.72,font:es,spread:.16,glow:!0}),n.rect(.35,5.45,t-.7,.3,"#8e3a33"),n.rect(.7,3.3,t-1.4,2.15,"#5a2a26");const e=(t-1.8)/5;for(let i=0;i<5;i++)i===2?n.rect(.9+i*e,3.3,e,2.1,"#2b1d1a"):n.glass(.95+i*e,3.4,e-.1,1.95);n.rect(.35,0,t-.7,3.2,"#8e3a33"),n.shop(.7,t*.3,{f:"#8e3a33",door:null}),n.shop(t*.62,t*.3,{f:"#8e3a33",door:.8}),n.rect(t*.39,0,t*.2,3.2,"#2b1d1a");for(let i=0;i<6;i++)n.rect(t*.39,i*.28,t*.2,.2,"#bdb3a2");for(const i of[0,t-.35])n.brick(i,0,.35,5.8,"#efe4cc")},{cornice:[[7.45,"#b07a55",.7,.4,"#d9a97c"],[7.85,"#d8c3a0",.55,.2]]}],[911104479,Qe,5.4,"#7b7670",(n,t)=>{n.rect(0,0,t,5.4,"#8d8880"),n.rect(0,4.75,t,.16,"#d9cfb4");for(let e=.1;e<t;e+=.3)n.rect(e,4.6,.16,.16,"#e8dfc6");for(const e of[0,t*.5-.2,t-.4])n.rect(e,0,.4,5.2,"#5f5a56");n.text("THE FERGON",t*.25,3.95,.42,{c:"#efe8d8",w:t*.36,spread:.12,glow:!0}),n.text("WEST HOME",t*.75,3.95,.42,{c:"#efe8d8",w:t*.36,spread:.12,glow:!0}),n.shop(.45,t*.47,{f:"#4c4744"}),n.shop(t*.52,t*.45,{f:"#4c4744"})},{cornice:[[5.35,"#6b6661",.3,.22]],roofs:[{y:2.6,rise:1.15,d:2,c:"#3c3e44",skirt:!0,barrel:!0}],blade:[`THE FERGON
COFFEE`,"#2d2a28","#f1dcae"]}],[911104478,Qe,9.8,"#a8a59f",(n,t)=>{n.rect(0,0,t,10.4,"#bab7b0"),n.rect(0,3.5,t,.9,"#8f8c87");const e=4,i=t/e;for(let s=0;s<e;s++)n.win((s+.5)*i-.5,5.1,1,1.7,{f:"#e7e3da",arch:!0,on:s%2?"#ffc063":null}),n.rect((s+.5)*i-.45,8.2,.9,.75,"#3d4247");for(const s of[4.5,7.75,9.35])n.rect(0,s,t,.16,"#d8d4cb");n.shop(.3,t-.6,{f:"#55524f",bays:5})},{steps:[[0,.16,10.4],[.84,1,10.4]],roofs:[{y:2.8,rise:1,d:1.9,c:"#2b3532",skirt:!0}]}],[1150769178,Ge,7.9,"#8a8a88",(n,t)=>{const e=t*.5;n.rect(0,0,e,8.8,"#8f9190");for(let i=0;i<8.6;i+=.28)n.rect(0,i,e,.025,"rgba(0,0,0,.12)");for(let i=0;i<5;i++){const s=(i+.5)*e/5-.42;n.rect(s,4.1,.84,2.35,"#4b4f53"),n.rect(s+.4,4.1,.04,2.35,"#2f3235");for(const r of[4.8,5.6])n.rect(s,r,.84,.06,"#2f3235");n.rect(s-.2,6.5,1.24,.28,"#8c4a4a").rect(s-.28,6.74,1.4,.1,"#a35c5a")}n.rect(0,7.3,e,.3,"#8c4a4a"),n.rect(e*.2,7.95,e*.6,.6,"#b9bab6"),n.shop(.3,e*.44,{f:"#3f4f49",kick:"#8a3b38"}),n.shop(e*.52,e*.44,{f:"#3f4f49",kick:"#8a3b38"}),n.brick(e,0,t-e,8.8,"#b5654a");for(let i=0;i<4;i++){const s=e+(i+.5)*(t-e)/4-.4;n.win(s,4.4,.8,1.75,{f:"#3a2a24",sill:!0,hood:"#a4553d"})}n.rect(e,7.3,t-e,.12,"#8f4a35").rect(e,7.62,t-e,.1,"#8f4a35"),n.rect(e+.5,0,1.2,2.8,"#6b4630").glass(e+.65,1,.9,1.6),n.shop(t-3,2.7,{f:"#2f5247",door:null,h:2.7});for(const i of[e+2.4,e+3.9])n.rect(i,1,.8,1.7,"#a2583f")},{steps:[[.06,.44,8.3],[.15,.35,8.8],[.62,.9,8.3]],cornice:[[7.75,"#8c4a4a",.32,.22,"#6e3838",0,.5]],roofs:[Ze("#23282a",{x:[0,.5]}),Ze("#5e4334",{x:[.5,1.02],y:3.2,rib:!0})],blade:[`MILL STREET
SOCK CO`,"#f3ead6","#8c3a4a",.28],blade2:[`SIERRA
GOLD & COIN`,"#2b211a","#ffd257",.74]}],[904321095,Ge,9.6,"#a9c0ab",(n,t)=>{const e="#b9d2bd",i="#f4eedc";n.rect(0,0,t,11.4,e);for(const s of[0,t/2-.25,t-.5])n.rect(s,3.4,.5,6,i),n.rect(s+.1,3.5,.3,5.8,"#dfe6d3");for(const s of[t*.25,t*.75]){n.disc(s,6.6,1.35,i),n.rect(s-1.35,3.9,2.7,2.7,i),n.win(s-.92,4.1,.82,2.3,{f:"#e9e2cd",arch:!0,sill:!1}),n.win(s+.1,4.1,.82,2.3,{f:"#e9e2cd",arch:!0,sill:!1});for(const r of[-.7,0,.7])n.win(s+r-.18,8.25,.36,.55,{f:i,arch:!0,bars:0,sill:!1})}n.rect(0,9.2,t,.3,i),n.rect(t/2-.7,9.95,1.4,.8,"#f4eedc").rect(t/2-.58,10.05,1.16,.6,"#c9dcc8"),n.shop(.25,t-.5,{f:"#39584c",kick:"#d9cfa8",bays:4}),n.sign(t/2,3,3.4,.5,"MEZE EATERY",{bg:"#1f3f4a",fg:"#ffe2a0"})},{steps:[[.2,.8,10.4],[.34,.66,11.4]],cornice:[[9.5,"#f4eedc",.55,.28,"#8fb098"]],roofs:[Ze("#23282a")],blade:[`MEZE
EATERY`,"#1f3f4a","#ffe2a0"]}],[904321101,Ge,7.6,"#c2ccc0",(n,t)=>{n.brick(0,0,t,8.3,"#d3ddd0","rgba(120,130,120,.2)"),n.row(3,t,4.3,.95,1.9,{f:"#f4efe2",shut:"#8a5a78"}),n.rect(0,6.9,t,.2,"#f1ece0"),n.shop(.25,t-.5,{f:"#46505a",kick:"#8a5a78"})},{steps:[[.25,.75,8.3]],cornice:[[7.5,"#f1ece0",.35,.24,"#a9b3a8"]],roofs:[Ze("#23282a")],blade:[`PEPE’S
CAFÉ`,"#f7d45a","#a32626"]}],[904321102,Ge,7.6,"#7a4a42",(n,t)=>{n.brick(0,0,t,8.3,"#8a5046"),n.rect(0,6.75,t,.5,"#c8dcde"),n.row(3,t,4.2,.95,1.95,{f:"#f4efe2",hood:"#e9e4d8"}),n.shop(.25,t-.5,{f:"#4a2f2a",kick:"#c8dcde"})},{steps:[[.2,.8,8.3]],cornice:[[7.25,"#f4efe2",.5,.35,"#8a5046"],[8.2,"#f4efe2",.3,.16,0,.2,.8]],roofs:[Ze("#6b2b2a")],blade:[`EMPIRE
SHOES`,"#23303f","#f4efe2"]}],[825913175,Ge,7.9,"#d0a768",(n,t)=>{n.rect(0,0,t,7.9,"#e2ba7a");for(let e=3.4;e<7.8;e+=.3)n.rect(0,e,t,.02,"rgba(120,80,30,.2)");n.row(5,t,4.1,1.05,2,{f:"#7d9488"}),n.rect(0,6.75,t,.22,"#b0503c");for(let e=.1;e<t;e+=.34)n.rect(e,6.5,.2,.25,"#b0503c");n.shop(.3,t*.3,{f:"#2f5a70",kick:"#b0503c"}),n.shop(t*.35,t*.3,{f:"#9c2f2f",kick:"#2f5a70"}),n.shop(t*.69,t*.29,{f:"#2f5a70",kick:"#b0503c"})},{cornice:[[7.65,"#b0503c",.45,.3]],roofs:[Ze("#8c3830")],blade:["YUBA BLUE","#1f4f7a","#ffffff"]}],[904321103,Ge,5.2,"#dcb98c",(n,t)=>{n.rect(0,0,t,5.2,"#e6c69a"),n.shop(.15,t-.3,{f:"#2f5a70",kick:"#c9a24a",door:.7,bays:2}),n.rect(.3,3.05,t-.6,.5,"#e8c874")},{roofs:[Ze("#8c3830")]}],[904321104,Ge,9,"#9a3238",(n,t)=>{n.rect(0,0,t,9.8,"#ad3a40"),n.row(4,t,4.5,.85,2.2,{f:"#3b2b28",bars:1}),n.rect(0,7.2,t,.12,"#d9a441");for(let e=0;e<=6;e++)n.rect(e*(t-.3)/6,7.5,.3,1.1,"#d9a441");n.boards(0,2.9,t,1.1,"#8c2a2e",.16),n.shop(.3,t*.42,{f:"#6d2024",h:2.8}),n.shop(t*.53,t*.43,{f:"#6d2024",h:2.8}),n.sign(t*.7,3.15,t*.42,.6,"TWO CROWS",{bg:"#a9c43c",fg:"#23302a",font:es})},{steps:[[.04,.3,9.5],[.4,.6,9.8],[.7,.96,9.5]],cornice:[[8.55,"#7e2429",.55,.34,"#d9a441"]],roofs:[Ze("#26292b",{d:2.8})],blade:["TWO CROWS","#a9c43c","#23302a"]}],...[[825913173,`ELEVATE
ATHLEISURE`,"#23303f","#ffffff","#77604e"],[825913172,`NEW WEST
WINE BAR`,"#4d1f33","#f3dfb4","#8a4b3a"],[904321105,`THE OLIVE
GROOVE`,"#55632f","#fbf3d0","#8f5240"]].map(([n,t,e,i,s])=>[n,Ge,4.9,s,(r,a)=>{r.brick(0,0,a,5.9,s),r.rect(0,4.55,a,.1,"rgba(0,0,0,.25)");for(let o=.1;o<a;o+=.3)r.rect(o,4.35,.15,.2,"rgba(255,220,190,.35)");r.shop(.2,a-.4,{f:"#4f5a48",kick:"#c8ab62"})},{steps:[[.15,.85,5.5],[.32,.68,5.9]],cornice:[[4.85,s,.2,.16]],roofs:[Ze("#6a6d6e",{rib:!0,posts:"#1f2426"})],blade:[t,e,i]}]),[904321106,Ge,5.6,"#9c4a38",(n,t)=>{n.brick(0,0,t,6.7,"#b2563f");for(let e=.1;e<t;e+=.32)n.rect(e,5.15,.18,.24,"#c97a5c");n.shop(.2,t-.4,{f:"#4a3a32",kick:"#9c4a38"})},{steps:[[.12,.88,6.2],[.3,.7,6.7]],cornice:[[5.5,"#a34d39",.3,.2]],roofs:[Ze("#c8683c",{rib:!0,posts:"#8f9596"})],blade:[`SMOKED
AT THE OWL`,"#1f1b1a","#ff9a3c"]}],[825913169,Ge,6,"#8a5a48",(n,t)=>{n.brick(0,0,t,6.9,"#a06a54");for(let i=0;i<260;i++)n.rect(n.r()*t,n.r()*6.8,.3,.1,n.r()<.5?"#c9a48c":"#6e4335");for(const i of[4.6,5.1,5.5])n.rect(0,i,t,.12,"#c08a6a");const e=t*.42;n.disc(e,1.75,1.55,"#2f5247").rect(e-1.55,0,3.1,1.75,"#2f5247"),n.rect(e-1.05,0,2.1,2.2,"#a9713a").rect(e-.03,0,.06,2.2,"#5a3a26");for(const i of[-.85,.2])n.glass(e+i,.9,.65,1.1);n.glass(e-.9,2.35,1.8,.5)},{steps:[[.1,.9,6.45],[.25,.75,6.9]],roofs:[{y:3.5,rise:.25,d:1.3,c:"#2c3134",truss:!0}],blade:[`BACK IN
THE DAY`,"#2f5247","#f4e2b0"]}],[825913168,Ge,5.4,"#9a4b38",(n,t)=>{n.brick(0,0,t,5.4,"#ac5943");for(let e=.1;e<t;e+=.32)n.rect(e,4.75,.18,.24,"#c97a5c");n.boards(t*.4,0,t*.56,3.1,"#a8622f",.35,!0),n.shop(t*.43,t*.5,{f:"#8a4b22",h:2.8}),n.sign(t*.5,3.55,t*.7,.72,"THE OWL TAVERN",{bg:"#2b1c14",fg:"#f4c56a",font:es})},{cornice:[[5.3,"#a34d39",.25,.18]],roofs:[{y:3.1,rise:.2,d:1.2,c:"#2c3134",truss:!0}],blade:[`THE OWL
TAVERN`,"#2b1c14","#f4c56a"]}],[825913167,Ge,5,"#d6c9ae",(n,t)=>{n.boards(0,0,t,6,"#eadfc8",.25),n.rect(0,4.5,t,.12,"#c9b98f"),n.boards(.1,0,t-.2,3.05,"#b06a34",.3,!0),n.shop(.25,t-.5,{f:"#a85f2b",kick:"#a85f2b"})},{steps:[[.2,.8,5.6],[.36,.64,6]],cornice:[[4.9,"#eadfc8",.22,.18]],roofs:[Ze("#8a3344")],blade:["LA TE DA","#14284a","#9fd8f2"]}],[904321111,Ge,5,"#8f3038",(n,t)=>{n.brick(0,0,t,5.7,"#a5383f");for(let e=.1;e<t;e+=.3)n.rect(e,4.55,.15,.22,"#7e262c");n.shop(.2,t-.4,{f:"#5a3428",kick:"#a5383f"})},{steps:[[.18,.82,5.7]],roofs:[Ze("#8a3344")],blade:[`DOVETAIL
DESIGN`,"#f3ead6","#5a3428"]}],[904321110,Ge,5,"#9a4238",(n,t)=>{n.brick(0,0,t,5.6,"#ad4a40");for(let e=.1;e<t;e+=.3)n.rect(e,4.55,.15,.22,"#7e2f28");n.shop(.2,t-.4,{f:"#4a3a32",kick:"#7e2f28"})},{steps:[[.25,.75,5.6]],roofs:[Ze("#8a3344")]}],[905247851,Ge,5,"#a65a42",(n,t)=>{n.brick(0,0,t,5.6,"#bd6a4f");for(let e=.1;e<t;e+=.3)n.rect(e,4.5,.15,.25,"#d88a68");n.brick(0,0,.6,3.1,"#c9a98a"),n.shop(.7,t-1.4,{f:"#7a4a2a",doorC:"#8a5a34"}),n.brick(t-.6,0,.6,3.1,"#c9a98a")},{steps:[[.2,.55,5.6]],roofs:[Ze("#8a3344")],blade:["MINT","#a9e0cf","#1f4f48"]}],...[905247852,905247853].map((n,t)=>[n,Ge,5.2,"#d5cec2",(e,i)=>{e.brick(0,0,i,5.9,"#ece7de","rgba(170,120,90,.35)"),e.rect(0,5.05,i,.1,"#b5653f"),e.rect(0,4.35,i,.1,"#7a6a5a");for(let s=.08;s<i;s+=.22)e.rect(s,4.42,.11,.13,"#8a7a68");e.rect(0,0,i,4.1,"#c9b48c");for(const s of[.27,.73])e.disc(i*s,2.95,i*.17,"#6e5f49").disc(i*s,2.95,i*.13,"#a08a63");e.shop(.25,i-.5,{f:"#8c7a5e",kick:"#6e5f49",transom:!1,h:2.75,door:t?.15:.85})},{steps:[t?[.45,1,5.9]:[0,.6,5.9]],cornice:[[5.15,"#b5653f",.14,.1]],roofs:[Ze("#4d5254",{posts:"#1f2426"})],blade:t?null:["GOODTIMES","#1c1b1b","#f08a2c"]}]),[905247854,Ge,5,"#d5cbb4",(n,t)=>{n.rect(0,0,t,5,"#e2d8c0"),n.rect(0,0,t,3.2,"#5b3327"),n.text("STUCKI JEWELERS",t/2,3.55,.55,{c:"#a4602c",w:t*.86,font:es,glow:!0}),n.shop(.3,t-.6,{f:"#4a2a20",kick:"#7a4634",transom:!1})},{roofs:[Ze("#d8cdb2",{y:3.2,rise:.1,posts:"#4f8a72"})],blade:[`STUCKI
JEWELERS`,"#5b3327","#f4d9a0"]}],[905247855,Ge,7.8,"#efece4",(n,t)=>{n.rect(0,0,t,7.8,"#f6f3ec"),n.row(5,t,4.7,.95,1.6,{f:"#355a45",shut:"#a5523f"}),n.rect(0,7.35,t,.3,"#a5403c"),n.brick(0,0,t,3.3,"#8a4334"),n.shop(.7,t*.4,{f:"#4b3228",kick:"#8a4334",door:.85}),n.shop(t*.54,t*.4,{f:"#4b3228",kick:"#8a4334",door:null})},{cornice:[[7.7,"#a5403c",.35,.2,0]],roofs:[{y:3.4,rise:0,d:2.6,c:"#a5403c",posts:"#2f7a58",rail:"#2f7a58"}],blade:[`ANTIQUE
EMPORIUM`,"#2f5a45","#f7e7bd"]}],[905247856,Ge,5.4,"#9fb0b4",(n,t)=>{n.boards(0,0,t,5.4,"#cdd3d2",.25,!0),n.boards(0,0,t,3.2,"#7fa3ae",.3,!0),n.shop(.3,t*.45,{f:"#55808c",kick:"#8db4be",doorC:"#c9972f"}),n.shop(t*.53,t*.43,{f:"#55808c",kick:"#8db4be",doorC:"#e0b23c"})},{roofs:[Ze("#4b8a92",{rib:!0})],blade:[`LOST &
FOUND`,"#ffffff","#1a9a93",.72],blade2:[`CORVUS
BAKERY`,"#1f1f24","#f1dcae",.28]}],[905247857,Ge,5,"#a9583f",(n,t)=>{n.brick(0,0,t,5,"#bd6547");for(let e=0;e<4;e++){const i=(e+.5)*t/4-1.1;n.rect(i-.1,.85,2.4,2.3,"#3a3f45"),n.glass(i,.95,2.2,2.05),n.rect(i,.15,2.2,.7,"#cfc6b4");for(let s=0;s<2.1;s+=.22)for(let r=0;r<3;r++)n.rect(i+s+r%2*.1,.2+r*.22,.1,.16,"#8d8272")}n.rect(t*.5-.6,0,1.2,2.9,"#2c3036"),n.sign(t*.5,3.65,4.2,.7,"GARY’S PLACE",{bg:"#17233b",fg:"#ffe08a"})},{cornice:[[4.95,"#c9b8a0",.12,.12]],roofs:[0,1,2,3].map(n=>({y:2.95,rise:.6,d:.9,c:"#1f57a4",skirt:!0,x:[(n+.5)/4-.095,(n+.5)/4+.095]}))}],[1150769178,{at:[-9.5,-57.9]},7.9,"#b5654a",(n,t)=>{n.brick(0,0,t,7.9,"#b5654a"),n.row(3,t,4.4,.8,1.75,{f:"#3a2a24",hood:"#a4553d"}),n.rect(0,7.3,t,.12,"#8f4a35"),n.shop(.4,t-.8,{f:"#2f5247",h:2.7})},{cornice:[[7.6,"#a4553d",.25,.2]],roofs:[Ze("#5e4334",{y:3.2,rib:!0})]}],[905247857,{at:[-38,115.8]},5,"#a9583f",(n,t)=>{n.brick(0,0,t,5,"#bd6547");for(let e=t-4.2;e>t-13;e-=4)n.rect(e-.1,.85,2.6,2.3,"#3a3f45"),n.glass(e,.95,2.4,2.05),n.rect(e,.15,2.4,.7,"#cfc6b4");for(let e=2;e<t-15;e+=4.5)n.win(e,1.3,1.1,1.5,{f:"#3a3f45"})},{cornice:[[4.95,"#c9b8a0",.12,.12]],roofs:[0,1,2].map(n=>({y:2.95,rise:.6,d:.9,c:"#1f57a4",skirt:!0,x:[1-(4.4+n*4)/29.9,1-(1.6+n*4)/29.9]}))}],[911104484,{at:[17,50.4]},7.2,"#cfcdc6",(n,t)=>{n.brick(0,0,t,7.2,"#d6d3cb","rgba(120,120,120,.2)");for(let e=2;e<t-2;e+=5)n.win(e,4.3,.9,1.35,{f:"#8e3b34",shut:"#8f9298"}).win(e,1.4,.9,1.3,{f:"#8e3b34"})},{}],[903972445,Ca,5.8,"#dcd8d2",(n,t)=>{n.rect(0,0,t,5.8,"#f2eeea"),n.rect(0,0,t,3.4,"#6b757a"),n.shop(.2,t-.4,{f:"#59646a",kick:"#6b757a"}),n.text("SEPTEMBERS",t/2,3.05,.4,{c:"#ffffff",w:t*.7,font:Qn,glow:!0})},{roofs:[{y:3.45,rise:.35,d:1.1,c:"#4f5a60"}]}],[903972444,Ca,5.2,"#a4583f",(n,t)=>{n.brick(0,0,t,5.2,"#bb6a4c"),n.shop(.3,t-.6,{f:"#8a3b34",kick:"#b5453c"}),n.rect(0,3.05,t,.6,"#26282b"),n.text("CLOCK TOWER RECORDS",t/2,3.2,.32,{c:"#f4ead2",w:t*.86,glow:!0})},{cornice:[[5.1,"#b0604a",.2,.16]],roofs:[{y:3,rise:.12,d:1,c:"#26282b"}]}],[903972442,Ca,5.9,"#9a8fa8",(n,t)=>{n.rect(0,0,t,5.9,"#a99fb8"),n.rect(.25,3.9,t-.5,1.6,"#f6f3ee"),n.disc(t/2,4.15,1.15,"#7c6a4a").disc(t/2,4.15,1.02,"#46331f").rect(t/2-1.3,3.1,2.6,1.05,"#f6f3ee"),n.text("SUNCHILD’S",t/2,4.55,.34,{c:"#f3d9a0",w:1.8}),n.text("PARLOUR",t/2,4.28,.2,{c:"#f3d9a0",w:1.5}),n.shop(.2,t-.4,{f:"#8d9a80",kick:"#8d9a80",door:.15})},{cornice:[[5.75,"#a9bba0",.25,.2]],roofs:[{y:2.8,rise:.8,d:1.2,c:"#f2eee4",skirt:!0}]}],[903972441,Ca,5.4,"#a4583f",(n,t)=>{n.brick(0,0,t,5.4,"#b8674a"),n.rect(0,4.7,t,.1,"#d08a68"),n.text("SIERRA STARR",t/2,4.05,.4,{c:"#2c2420",w:t*.7}),n.shop(.2,t-.4,{f:"#7a4a2c",kick:"#8a5a38"})},{cornice:[[5.25,"#c07858",.22,.18]],roofs:[{y:2.75,rise:.85,d:1.5,c:"#24272b",skirt:!0,label:"WINE TASTING"}]}],[253141185,{at:[15,251]},5.6,"#b9ad98",(n,t)=>{const e="#c9bda8",i="#4d5157";n.rect(0,0,t,7.6,e);const s=11.5;n.rect(0,0,s,7.6,"#c4b8a3"),n.rect(0,7.25,s,.35,i),n.rect(1.6,0,s-3,3.5,"#33363a"),n.glass(2.2,.1,3.4,3.1).glass(6.2,.1,3.2,3.1);for(const a of[2.2,3.9,6.2,7.8])n.rect(a,0,.1,3.3,"#8b8f94");n.text("SAFEWAY",s/2,4.05,.78,{c:"#4a4d52",font:Qn,w:6,glow:!0,lit:"#ffffff",spread:.08}),xh(n,s/2,5.95,.72),n.rect(s,5.25,t-s,.35,i);const r=[[s+2,8,0],[s+12,8.5,1],[s+23,7.5,0]];for(const[a,o,c]of r)if(!(a+o>t))if(c){const l=n.s;n.disc(a+o/2,2.5,2.35,"#6d6457"),n.rect(a+o/2-2.35,.6,4.7,1.9,"#6d6457"),n.glass(a+o/2-2.1,.7,4.2,2.6),n.g.fillStyle=fs,n.g.beginPath(),n.g.arc((a+o/2)*l,(n.h-2.5)*l,2.1*l,Math.PI,0),n.g.fill()}else{n.rect(a,.7,o,3,"#33363a");for(let l=0;l<4;l++)n.glass(a+.1+l*o/4,.8,o/4-.2,2.8)}for(let a=s;a<t;a+=5.6)n.rect(a,0,.7,5.25,"#b5a992");n.rect(0,0,t,.45,"#8f8674")},{zone:"s",scale:.8,steps:[[0,.249,7.6],[.5,.69,6.6]],cornice:[[5.45,"#4d5157",.35,.3,0,.249,1],[7.45,"#4d5157",.4,.3,0,0,.249]]}],[253141185,{at:[40,268]},5.6,"#b9ad98",(n,t)=>{n.rect(0,0,t,7.6,"#c4b8a3"),n.rect(0,5.25,t,.35,"#4d5157");const e=t-10.5;n.rect(e,7.25,10.5,.35,"#4d5157"),n.rect(e,5.25,10.5,.35,"#c4b8a3"),n.rect(e+2.4,0,5.7,3.4,"#33363a"),n.text("SAFEWAY",e+5.2,4.05,.78,{c:"#4a4d52",font:Qn,w:6,glow:!0,lit:"#ffffff",spread:.08}),xh(n,e+5.2,5.95,.72);for(let i=0;i<e;i+=5.2)n.rect(i,0,.7,5.25,"#b5a992");n.rect(0,0,t,.45,"#8f8674")},{zone:"s",scale:.8,steps:[[.716,1,7.6]],cornice:[[5.45,"#4d5157",.35,.3,0,0,.716],[7.45,"#4d5157",.4,.3,0,.716,1]]}],[253141186,{at:[-25,257.5]},4.8,"#b9ad98",(n,t)=>{n.rect(0,0,t,4.8,"#c9bda8"),n.rect(0,4.4,t,.4,"#4d5157");const e=[["SAFEWAY LIQUOR","#4a4d52"],["FLOUR GARDEN BAKERY","#8a4b22"],["GRASS VALLEY NAILS","#3a5aa8"],["DOMINO’S","#0b5fa5"]],i=t/e.length;e.forEach(([s,r],a)=>{n.shop(a*i+.7,i-1.1,{f:"#3a3d42",kick:"#8f8674",h:2.8}),n.rect(a*i,0,.6,4.4,"#b5a992"),a&&n.sign((a+.5)*i+.1,3.2,i*.74,.72,s,{bg:"#f7f4ec",fg:r,font:Qn,border:r})})},{zone:"s",scale:.8,cornice:[[4.6,"#4d5157",.4,.3]]}],[1618081,{at:[141,314]},4.6,"#8f4f3c",(n,t)=>gh(n,t,9),{zone:"s",scale:.62,h:7.4}],[1618081,{at:[170,294]},4.6,"#8f4f3c",(n,t)=>{gh(n,t,14);for(let e=0;e<5;e++){const i=6+e*11;n.rect(i,.1,7,1.5,["#6a4fa0","#e0b23c","#4a78b8","#7a4fa0","#4f9a6a"][e]),n.disc(i+3.5,.8,.5,"rgba(255,255,255,.4)")}},{zone:"s",scale:.5,h:7.4}],[1618081,{at:[144,368]},4.6,"#8f4f3c",(n,t)=>{n.brick(0,0,t,4.6,"#a85a42"),n.rect(0,0,t,.5,"#8f8a80").rect(0,4.3,t,.3,"#f1ece0");for(const e of[2.5,6.4,10.3,14.2,24,27.6,31.2])e>t-14||(n.rect(e-.35,1.05,2,2.3,"#f1ece0"),n.win(e,1.25,1.3,1.9,{f:"#ffffff",bars:2,sill:!1}));for(const e of[t-14.5,t-7]){n.rect(e-.15,1.2,6.3,2.3,"#ffffff");for(let i=0;i<5;i++)n.glass(e+i*1.2+.05,1.35,1.08,2)}n.rect(18.1,0,3.6,3.6,"#f7f4ec").rect(18.9,0,2,2.8,"#7a3a2c"),n.glass(19.05,.7,.8,1.9).glass(19.98,.7,.8,1.9)},{zone:"s",scale:.8}]];function gh(n,t,e){n.rect(0,0,t,7.4,"#b9bfa2"),n.rect(0,6.9,t,.5,"#a7ad90").rect(0,0,t,.7,"#8f9480"),n.rect(0,2.4,t,.14,"#a7ad90");const s=t/e;for(let r=0;r<e;r++)for(const a of[.16,.54])n.win((r+a)*s,3.1,s*.3,2.7,{f:"#f7f5ec",bars:2,sill:!1,on:null}),r%2&&n.win((r+a)*s,.95,s*.3,.9,{f:"#f7f5ec",bars:0,sill:!1,on:null})}function xh(n,t,e,i){n.disc(t,e,i,"#d9222a");const s=n.g,r=n.s;n.n.fillStyle="#d9222a",n.n.beginPath(),n.n.arc(t*r,(n.h-e)*r,i*r,0,7),n.n.fill(),s.strokeStyle="#fff",s.lineWidth=i*.3*r,s.lineCap="round",s.beginPath(),s.arc((t+i*.06)*r,(n.h-e-i*.26)*r,i*.3*r,-.5,Math.PI*.5,!0),s.arc((t-i*.06)*r,(n.h-e+i*.3)*r,i*.3*r,-Math.PI/2,Math.PI-.5),s.stroke()}const g2={1618081:[{h:7.4,c:"#aeb497",p:[[139.6,296.2],[200.1,291.6],[201.2,304.8],[160,305.9],[161.6,334.6],[143.2,332.7]]}]},mu=387057761,gu=[911104453,911104452],x2=new Set([...pu.map(n=>n[0]),mu,...gu]);function v2(n,t){const e=new _e,i=new _e,s=new Map(n.buildings.filter(U=>U.osm).map(U=>[U.osm,U])),r=new m2(4096,2048),a=In(1849),o={},c=U=>o[U]||(o[U]={soup:new Sr,parts:[],glow:[],face:new Sr}),l=new Wt("#fff"),f=new Wt,h=new de,u=(U,B,z)=>{for(const[X,$]of[[B.parts,U.parts],[B.glow,U.glow]])for(const st of X)z&&st.applyMatrix4(z),$.push(st)},d=U=>U.reduce((B,z,X)=>{const $=U[(X+1)%U.length];return B+z[0]*$[1]-$[0]*z[1]},0)<0?[...U].reverse():U,p=(U,B)=>{const z=d(U.p),X=z.map((q,rt)=>{const et=z[(rt+1)%z.length],vt=et[0]-q[0],dt=et[1]-q[1],Et=Math.hypot(vt,dt)||1;return{a:q,c:et,l:Et,nx:dt/Et,nz:-vt/Et,mx:(q[0]+et[0])/2,mz:(q[1]+et[1])/2}});let $;if(!Array.isArray(B))$=[X.filter(q=>q.l>5).sort((q,rt)=>Math.hypot(q.mx-B.at[0],q.mz-B.at[1])-Math.hypot(rt.mx-B.at[0],rt.mz-B.at[1]))[0]];else{const q=X.filter(vt=>vt.nx*B[0]+vt.nz*B[1]>.75),rt=vt=>vt.mx*B[0]+vt.mz*B[1],et=Math.max(...q.map(rt));$=q.filter(vt=>rt(vt)>et-2.5)}let st=0,pt=0;for(const q of $)st+=q.nx*q.l,pt+=q.nz*q.l;const P=Math.hypot(st,pt);st/=P,pt/=P;const Z=pt,Y=-st,Q=$.flatMap(q=>[q.a,q.c]),ot=Q.map(q=>q[0]*Z+q[1]*Y),Mt=Math.max(...Q.map(q=>q[0]*st+q[1]*pt)),lt=Math.min(...ot),C=Math.max(...ot),ft=(lt+C)/2,nt=Z*ft+st*Mt,A=Y*ft+pt*Mt,b=C-lt;let V=0;for(let q=0;q<5;q++)V+=n.terrain(nt+Z*(q/4-.5)*b+st,A+Y*(q/4-.5)*b+pt)/5;return{ox:nt,oz:A,nx:st,nz:pt,ax:Z,az:Y,w:b,y:V+.15}},v=(U,B,z,X)=>[U.ox+U.ax*B+U.nx*X,U.y+z,U.oz+U.az*B+U.nz*X],g=U=>h.makeRotationY(Math.atan2(U.nx,U.nz)).setPosition(U.ox,U.y,U.oz),m=(U,B,z,X,$,st="#8d8a85")=>{B=d(B),f.set($);for(let pt=0;pt<B.length;pt++){const P=B[pt],Z=B[(pt+1)%B.length],Y=Z[0]-P[0],Q=Z[1]-P[1],ot=Math.hypot(Y,Q);ot<.05||U.quad([Z[0],z,Z[1]],[P[0],z,P[1]],[P[0],X,P[1]],[Z[0],X,Z[1]],[Q/ot,0,-Y/ot],f)}f.set(st);for(const pt of _i.triangulateShape(B.map(P=>new Nt(...P)),[])){const P=pt.map(Y=>[B[Y][0],X-.02,B[Y][1]]),Z=(P[1][0]-P[0][0])*(P[2][2]-P[0][2])-(P[1][2]-P[0][2])*(P[2][0]-P[0][0]);U.tri(P[0],Z>0?P[2]:P[1],Z>0?P[1]:P[2],[0,1,0],f)}},_=(U,B,z,X,$,st,pt,P,Z,Y=[[0,$,0,st]])=>r.add($,st,P,Z,Q=>{for(const[ot,Mt,lt,C]of Y){const[ft,nt]=Q(ot,lt),[A,b]=Q(Mt,C);U.face.quad(v(B,z+ot,X+lt,pt),v(B,z+Mt,X+lt,pt),v(B,z+Mt,X+C,pt),v(B,z+ot,X+C,pt),[B.nx,0,B.nz],l,ft,nt,A,b)}}),S=(U,B,z,[X,$,st],pt)=>{const Y=pt?1.68:2.3,Q=1.05;return r.add(1.5,.72,2.1,ot=>ot.sign(1.5/2,0,1.5,.72,X,{bg:$,fg:st,font:Qn}),ot=>{const[Mt,lt]=ot(0,0),[C,ft]=ot(1.5,.72);for(const nt of[-1,1]){const A=v(B,z+nt*.03,Y,nt>0?Q+1.5:Q),b=v(B,z+nt*.03,Y,nt>0?Q:Q+1.5),V=q=>[q[0],q[1]+.72,q[2]];U.face.quad(A,b,V(b),V(A),[B.ax*nt,0,B.az*nt],l,Mt,lt,C,ft)}}),new Ht().box(z,Y+.72,Q+1.5/2,.05,.3,1.5,"#26292b")},y=(U,B,z)=>{const[X,$]=z.x||[0,1],st=(X-.5)*B,pt=($-.5)*B,P=(st+pt)/2,Z=pt-st,Y=z.d,Q=z.rise,ot=Math.hypot(Y,Q),Mt=Math.atan2(Q,Y),lt=(C,ft,nt,A,b=0)=>U.add(new Cn(nt,A,ot),C,ft,z.y+Q/2+b,Y/2,Mt,0,0);if(z.barrel){const C=new ue(1,1,Z,8,1,!0,0,Math.PI/2);U.add(C,z.c,P,z.y,0,0,0,Math.PI/2,Q,1,Y),U.add(C,z.c,P,z.y,0,0,Math.PI,Math.PI/2,Q,1,Y)}else lt(z.c,P,Z,.09);if(z.rib)for(let C=st+.25;C<pt;C+=.75)lt("#"+f.set(z.c).multiplyScalar(.72).getHexString(),C,.09,.04,.06);if(z.stripe)for(let C=st+.3;C<pt-.2;C+=.8)lt(z.stripe,C,.3,.04,.04);if(z.lip&&U.box(P,z.y-.16,Y,Z,.18,.05,z.lip),z.skirt&&U.box(P,z.y-.24,Y,Z,.26,.05,z.c),z.posts){const C=Math.max(1,Math.round(Z/3.4));for(let ft=0;ft<=C;ft++){const nt=st+.12+ft*(Z-.24)/C;U.cyl(nt,-.6,Y-.2,.07,.07,z.y+.62,z.posts,6)}U.box(P,z.y-.2,Y-.2,Z,.2,.1,z.posts)}if(z.rail){U.box(P,z.y+1,Y-.1,Z,.07,.07,z.rail);for(let C=st+.05;C<=pt;C+=.3)U.box(C,z.y,Y-.1,.035,1,.035,z.rail);for(const C of[st+.05,pt-.05])U.box(C,z.y+1,Y/2,.05,.06,Y,z.rail)}if(z.truss)for(let C=st+.3;C<pt;C+=1.1)U.beam([C,z.y+Q+.75,.05],[C,z.y,Y],.03,z.c)},L=/LAZY|ART WORKS|TESS|NATIVE|FERGON|OWL TAVERN|STUCKI/,N=(U,B)=>({...U,ox:U.ox+U.ax*B,oz:U.oz+U.az*B}),H=new Set;for(const[U,B,z,X,$,st={}]of pu){const pt=s.get(U);if(!pt)continue;const P=c(st.zone||"m"),Z=p(pt,B),Y=new Ht;if(H.has(U)&&(Z.y=pt.base),pt.base=Z.y,!H.has(U)){H.add(U),pt.top=Z.y+z-pt.hi,m(P.soup,pt.p,pt.lo-1,Z.y+z-.35,X);for(const C of g2[U]||[])m(P.soup,C.p,pt.lo-1,Z.y+C.h,C.c),pt.top=Z.y+C.h-pt.hi}const Q=st.h||z,ot=Math.max(Q,...(st.steps||[]).map(C=>C[2])),Mt=[[0,Z.w,0,Q]],lt=C=>(C-.5)*Z.w;for(const[C,ft,nt]of st.steps||[])Mt.push([C*Z.w,ft*Z.w,Q,nt]);_(P,Z,-Z.w/2,0,Z.w,ot,.06,st.scale||1,C=>$(C,Z.w,ot),Mt),Y.box(0,Q-.4,-.17,Z.w,.4,.4,X);for(const[C,ft,nt]of st.steps||[])Y.box((lt(C)+lt(ft))/2,Q,-.17,(ft-C)*Z.w,nt-Q,.4,X);for(const[C,ft,nt,A,b,V=0,q=1]of st.cornice||[]){const rt=(lt(V)+lt(q))/2,et=(q-V)*Z.w;if(Y.box(rt,C,nt/2,et+.06,A,nt,ft),b)for(let vt=lt(V)+.25;vt<lt(q)-.1;vt+=.62)Y.box(vt,C-.24,nt*.35,.2,.24,nt*.7,b)}for(const C of st.roofs||[])y(Y,Z.w,C),C.label&&_(P,Z,-Z.w*.4,C.y-.24,Z.w*.8,.3,C.d+.04,1.6,ft=>ft.rect(0,0,99,1,C.c).text(C.label,Z.w*.4,.06,.17,{c:"#f4ead2",glow:!0,spread:.1}));for(const C of[st.blade,st.blade2])if(C){const ft=lt(C[3]??.5),nt=(st.roofs||[]).find(b=>{var V,q;return b.d>1.1&&!b.rail&&ft>=lt(((V=b.x)==null?void 0:V[0])??0)&&ft<=lt(((q=b.x)==null?void 0:q[1])??1)});if(!(nt&&nt!==xr&&!L.test(C[0])))u(P,S(P,Z,ft,C,nt&&!nt.posts),g(Z));else{const b=C[0].replace(`
`," "),V=Math.min(Z.w*(C[3]?.4:.7),b.length*.34+.5),q=.5,rt=N(Z,ft);_(P,rt,-V/2,nt.y-.27,V,q,nt.d+.08,1.5,et=>et.sign(V/2,0,V,q,b,{bg:C[1],fg:C[2],font:Qn}))}}u(P,Y,g(Z))}{const U=c("m"),[B,z]=gu.map(Y=>s.get(Y)),X=p({p:[B.p[1],B.p[0],z.p[1],z.p[0],B.p[2]].slice(0,5)},{at:[10.8,35]}),$=new Ht,st=14.8,pt=14.2,P="#efe8da",Z="#8fa3b4";for(const Y of[B,z])Y.top=9;Object.assign(X,(()=>{const Y=p(z,Qe),Q=p(B,Qe);return{...Y,ox:(Y.ox+Q.ox)/2,oz:(Y.oz+Q.oz)/2,w:Y.w+Q.w,y:(Y.y+Q.y)/2}})()),$.box(0,-3,-pt/2-1.3,st,10,pt-2.6,P),$.box(0,-3,-pt/2,st+.1,4,pt,Z),$.box(0,6.6,-pt/2-1,st+.5,.7,pt-1.6,P).box(0,7.3,-pt/2-1,st+.9,.25,pt-1.2,Z),$.box(0,5.5,-.9,9.6,1.1,1.8,P).box(0,6.6,-.8,10.2,.25,2.2,Z),$.gable(0,6.85,-1.2,10.2,1.9,2.8,P,!0),$.add(new ue(.55,.55,.1,20),"#c9a25a",0,7.55,.22,Math.PI/2);for(const Y of[-4.4,-3.4,-1.55,1.55,3.4,4.4])$.cyl(Y,1,-.55,.4,.34,4.3,"#fbf7ee",12),$.box(Y,1,-.55,.95,.25,.95,"#fbf7ee").box(Y,5.2,-.55,1,.3,.95,"#fbf7ee");$.cyl(0,7.3,-8.4,5.6,5.4,1.1,P,24),$.add(new Pe(5.3,20,6,0,6.3,0,Math.PI/2),"#c9beb0",0,8.35,-8.4,0,0,0,1,.52,1);for(let Y=0;Y<8;Y++){const Q=Y*Math.PI/4;let ot=null;for(let Mt=0;Mt<=5;Mt++){const lt=Mt/5*1.45,C=[Math.sin(Q)*Math.cos(lt)*5.36,8.36+Math.sin(lt)*2.82,-8.4+Math.cos(Q)*Math.cos(lt)*5.36];ot&&$.beam(ot,C,.11,"#a8583f"),ot=C}}$.cyl(0,11,-8.4,.8,.6,.5,P,10),$.cyl(3.2,8,-3,.06,.04,6,"#d9dde0",6),$.box(4.2,12.4,-3,2,1.2,.04,"#f4f4f4").box(4.2,12.4,-3,2,.18,.06,"#c0392b").box(4.2,12.8,-3,2,.18,.06,"#c0392b").box(4.2,13.2,-3,2,.18,.06,"#c0392b").box(3.6,13,-3,.8,.6,.07,"#2b4a8a"),u(U,$,g(X)),_(U,X,-4.7,5.62,9.4,.85,.02,1.3,Y=>Y.rect(0,0,9.4,.85,P).text("NEVADA COUNTY BANK",4.7,.24,.4,{c:"#7f6f58",w:8.4,spread:.14,glow:!0})),_(U,X,-st/2,1,st,4.5,-2.52,.8,Y=>{Y.rect(0,0,st,4.5,P);for(const Q of[.6,4.7,8.6,12.7])Y.rect(Q-.15,.2,1.8,3.7,"#8fae98"),Y.glass(Q,.35,1.5,3.4),Y.rect(Q,2.5,1.5,.1,"#8fae98");Y.rect(6.3,0,2.2,3.4,"#5a3a26").glass(6.6,.5,.7,2.5).glass(7.5,.5,.7,2.5)}),u(U,S(U,X,-5.6,[`CAKE BAKERY
& CAFÉ`,"#f7dfe4","#8a3b57"]),g(X)),u(U,S(U,X,5.8,["THE PORTAL","#2b2350","#d9c7ff"]),g(X));for(const Y of[B,z])m(U.soup,Y.p.map(Q=>[Math.max(Q[0],11.6),Q[1]]),Y.lo-1,X.y+.9,Z)}{const U=s.get(mu);if(U){const B=c("m"),z=p(U,{at:[-24.6,153]}),X=new Ht,$=z.w,st=20.6,pt="#dccb8c",P="#5c625e";U.top=9,_(B,z,-$/2,0,$,6,.04,1,Z=>{Z.boards(0,0,$,6,pt,.18),Z.row(3,$,3.7,.85,1.5,{f:"#fbf7ea"}),Z.shop(.3,$-.6,{f:"#4b5a50",kick:"#4b5a50"}),Z.sign($/2,2.95,$*.8,.5,"MARSHALL’S PASTIES",{bg:"#23402f",fg:"#ffe7a8"})}),X.box(0,-3.5,-st/2,$,9.5,st,pt),X.gable(0,6,-st/2,$+.9,3.7,st+.9,P,!0);for(const Z of[-1,1])for(let Y=0;Y<6;Y++)X.box(Z*$/2,3.7,-2-Y*3.2,.1,1.5,.95,"#fbf7ea").box(Z*($/2+.03),3.8,-2-Y*3.2,.1,1.3,.75,fs);X.box(0,6.5,.47,2.2,1.4,.06,"#fbf7ea").box(-.5,6.6,.5,.8,1.2,.06,fs).box(.5,6.6,.5,.8,1.2,.06,fs),y(X,$,{y:3.3,rise:0,d:2.1,c:"#e9dfbf",posts:"#6e7470",rail:"#5a605c"}),y(X,$,{y:5.7,rise:.35,d:2.1,c:P,posts:null});for(const Z of[-1,0,1])X.box(Z*($/2-.1),3.3,1.95,.1,2.45,.1,"#6e7470");u(B,X,g(z))}}{const U=s.get(911104462),B=p(U,{at:[17,-58.4]}),z=Math.min(12,B.w-.6);B.y=U.base,_(c("m"),B,-z/2,.3,z,3.9,.08,1.1,X=>{const $=X.g,st=X.s,pt=$.createLinearGradient(0,0,0,3.9*st);pt.addColorStop(0,"#2f6f86"),pt.addColorStop(.45,"#f3b65a"),pt.addColorStop(.6,"#5a9a86"),pt.addColorStop(1,"#2c5a4a"),$.fillStyle=pt,$.fillRect(0,0,z*st,3.9*st),X.disc(z/2,1.9,.9,"#ffe07a"),$.fillStyle="#3f7a5e",$.beginPath(),$.moveTo(0,2.2*st);for(let P=0;P<=z;P+=.5)$.lineTo(P*st,(2.1+Math.sin(P*1.3)*.28)*st);$.lineTo(z*st,3.9*st),$.lineTo(0,3.9*st),$.fill(),$.fillStyle="#7cc4d6",$.beginPath(),$.moveTo(z*.47*st,2.2*st),$.lineTo(z*.53*st,2.2*st),$.lineTo(z*.66*st,3.9*st),$.lineTo(z*.36*st,3.9*st),$.fill();for(const[P,Z,Y,Q]of[[.9,.8,.6,"#7d6fc4"],[2.1,.5,.42,"#f2ecd9"],[1.5,1.6,.4,"#f2ecd9"],[3,.7,.4,"#e0b23c"],[z-1,.9,.6,"#c4508a"],[z-2.2,.6,.5,"#d98ac0"],[z-3.2,.8,.38,"#f2ecd9"],[z-1.6,1.7,.4,"#7d6fc4"]]){for(let ot=0;ot<6;ot++)X.disc(P+Math.cos(ot*1.047)*Y*.6,Z+Math.sin(ot*1.047)*Y*.6,Y*.45,Q);X.disc(P,Z,Y*.3,"#ffd257")}X.text("GRASS VALLEY",z/2,2.75,.8,{c:"#f7c85a",edge:"#4b2f6b",w:z*.82,font:es,weight:900})})}const G=[[3,-60],[1,46],[-3,78],[-15,117],[-23,137]],w=U=>{let B=0;for(;B<G.length-2&&G[B+1][1]<U;)B++;const z=G[B],X=G[B+1];return z[0]+(X[0]-z[0])*(U-z[1])/(X[1]-z[1])},E=c("m"),x=(U,B,z,X,$=0)=>u(U,B,new de().makeRotationY($).setPosition(z,n.terrain(z,X),X)),M=["#a8432c","#8a3440","#c2632f","#7d8a3a"];[[-50,1],[-48,-1],[-28,-1],[-22,1],[-6,1],[6,-1],[24,-1],[31,1],[58,1],[72,-1],[96,-1],[99,1],[119,-1],[122,1]].forEach(([U,B],z)=>{const X=w(U)+B*5.7,$=new Ht;$.box(0,-.4,0,1.3,.85,3.4,"#9a8d7c").box(0,.4,0,1.05,.12,3.1,"#4b3a2c");for(let st=-1.2;st<=1.2;st+=.4)$.add(new ls(.2,0),["#e8d5ec","#8a5ab0","#f2c84a","#d9588a"][(z+(st*5|0)+8)%4],(a()-.5)*.6,.62,st);$.cyl(0,.4,0,.1,.07,1.9,"#5b4636",5);for(const[st,pt,P,Z]of[[0,3.1,0,1],[.4,2.6,.4,.75],[-.4,2.7,-.35,.75]])$.add(new ls(Z,0),M[z%4],st,pt,P,z,pt,0,1,1.15,1);x(E,$,X,U),n.addProp(X,U,.85,3)});for(const[U,B,z]of[[6.7,22,"#4f8a6a"],[6.6,27,"#e9dcb8"],[-4.6,34,"#b8433c"],[-4.7,39,"#b8433c"],[-19.2,103,"#e2c94a"],[.4,93,"#2f3a44"],[-.9,97,"#2f3a44"]]){const X=new Ht;X.cyl(0,0,0,.04,.04,2.4,"#ddd",5).add(new bn(1.35,.55,8),z,0,2.5,0).cyl(0,.7,0,.5,.5,.06,"#5a4636",10);for(let $=0;$<3;$++)X.box(Math.cos($*2.1)*.85,.15,Math.sin($*2.1)*.85,.34,.34,.34,"#3a3f44");x(E,X,U,B),n.addProp(U,B,.6,2.6)}{const U=new Ht;for(const B of[-55,-12,30,66,108,128]){const z=w(B),X=n.terrain(z,B);let $=null;for(let st=0;st<=14;st++){const pt=st/14-.5,P=[z+pt*15,X+5.1+pt*pt*3.4,B];$&&U.beam($,P,.13,"#2f5a38",!1,4),$=P,st%3===1?U.add(new Wr(.3,0),"#cf2230",P[0],P[1]-.15,B+.1,0,0,0,1.3,.8,.5):U.ball(P[0],P[1]-.18,B,.07,"#ffe6a0",!0)}}i.add(U.mesh(t.plain,t.glow))}const T=c("s"),R=(U,B,z)=>{const X=new Ht,$=11;X.cyl(0,-.5,0,1.15,.5,z*.5,"#8a4a30",8);for(let st=0;st<$;st++){const pt=st/($-1),P=z*.165*Math.pow(1-pt*.93,.72)*(st?1:.82),Z=new bn(P,z*.24,10,1),Y=Z.attributes.position;for(let Q=0;Q<Y.count;Q++)if(Y.getY(Q)<0){const ot=.86+a()*.26;Y.setX(Q,Y.getX(Q)*ot),Y.setZ(Q,Y.getZ(Q)*ot),Y.setY(Q,Y.getY(Q)+a()*z*.03)}Z.computeVertexNormals(),X.add(Z,["#2f4a28","#38552c","#426233"][st%3],0,z*(.17+pt*.73),0,0,st*1.3)}t.clearTrees(U,B,7),x(T,X,U,B),n.addProp(U,B,1.2,z)};R(131,316,25),R(129.5,325.5,27),R(134,337,20);{const z=n.terrain(121.5,334),X={ox:121.5,oz:334,nx:-1,nz:0,ax:0,az:-1,y:z},$=new Ht;t.clearTrees(121.5,334,6),X.ax=X.nz,X.az=-X.nx;for(const lt of[-1,1])$.box(lt*3.4,-.5,0,.85,2.7,.85,"#9c4f3a").box(lt*3.4,2.2,0,1.05,.16,1.05,"#c9beb0");$.box(0,-.5,0,6,1.5,.5,"#a85a42").box(0,1,0,6.1,.12,.6,"#c9beb0").box(0,2.05,0,6.2,.55,.16,"#3f6fb0"),u(T,$,g(X)),_(T,X,-3,1.1,6,1.5,.1,1.3,lt=>{lt.rect(0,0,6,1.5,"#7a4433"),lt.rect(0,.95,6,.55,"#3f6fb0").text("GRASS VALLEY CHARTER SCHOOL",3,1.1,.24,{c:"#ffd76a",w:5.6,font:Qn,glow:!0}),["#4a78b8","#e0a23c","#6aa05a","#c4508a"].forEach((C,ft)=>lt.rect(.75+ft*1.15,.08,1.02,.8,"#fbf7ea").rect(.82+ft*1.15,.15,.88,.66,C))});for(const lt of[331,334,337])n.addProp(121.5,lt,.8,2.5);const st=(lt,C)=>{const ft=Math.hypot(C[0]-lt[0],C[1]-lt[1]),nt=Math.round(ft/.4),A=new Ht;for(let b=0;b<=nt;b++){const V=lt[0]+(C[0]-lt[0])*b/nt,q=lt[1]+(C[1]-lt[1])*b/nt;if(A.box(V,n.terrain(V,q),q,b%6?.04:.09,1.35,b%6?.04:.09,"#1f2326"),b%6===0&&b<nt){const rt=Math.min(nt,b+6),et=lt[0]+(C[0]-lt[0])*rt/nt,vt=lt[1]+(C[1]-lt[1])*rt/nt;for(const dt of[.2,1.25])A.beam([V,n.terrain(V,q)+dt,q],[et,n.terrain(et,vt)+dt,vt],.03,"#1f2326",!1,4);b%4===0&&n.addProp((V+et)/2,(q+vt)/2,.7,1.4)}}u(T,A)};st([121.5,330],[129,313.5]),st([121.5,338.2],[122.5,343]);const pt={ox:122,oz:372,nx:-1,nz:0,ax:0,az:1,y:n.terrain(122,372)};pt.az=1,pt.ax=0,t.clearTrees(130,368,13);const P=new Ht;for(const lt of[-1,1])P.box(lt*2.2,-.4,0,.16,1.6,.16,"#d9d5c6");P.box(0,.45,0,4.6,1,.14,"#e9e6d6"),u(T,P,g(pt)),_(T,pt,-2.25,.5,4.5,.9,.09,1.6,lt=>lt.rect(0,0,4.5,.9,"#eeebdc").disc(2.25,.72,.14,"#4f8a5a").text("GRASS VALLEY",2.25,.42,.17,{c:"#2f5a3a",w:4}).text("CHARTER SCHOOL",2.25,.12,.22,{c:"#2f5a3a",w:4.1})),n.addProp(122,370.6,.6,1.5),n.addProp(122,373.4,.6,1.5);const Z=s.get(1618081),Y=p(Z,{at:[144,368]}),Q=new Ht;Y.y=Z.base;const ot=19.9-Y.w/2;Q.box(ot,3.6,1.5,5.6,.5,3.2,"#fbf8ef").gable(ot,4.1,1.5,6,1.4,3.6,"#fbf8ef",!0);for(const lt of[-2.4,-1.3,1.3,2.4])Q.cyl(ot+lt,-.3,2.8,.2,.17,3.9,"#ffffff",10);Q.box(ot,-.6,1.6,6,.75,3.6,"#b9b2a4");const Mt=7.2;Q.hip(0,4.55,-Mt,Y.w+.8,1.9,Mt*2+.9,"#4a4a48",.1),Q.cyl(ot-6,-.3,7,.07,.04,9,"#dfe3e6",6).box(ot-5,7.2,7,1.9,1.15,.05,"#f4f4f4").box(ot-5,7.2,7,1.9,.2,.07,"#c0392b").box(ot-5,7.7,7,1.9,.2,.07,"#c0392b").box(ot-5.55,7.85,7,.8,.5,.08,"#2b4a8a"),u(T,Q,g(Y))}const D=[[0,208],[27,183],[60,206],[92,227],[96,250],[44,285],[38,249],[-8,254],[-40,258],[-20,226]],O=(U,B)=>{let z=!1;for(let X=0,$=D.length-1;X<D.length;$=X++){const[st,pt]=D[X],[P,Z]=D[$];pt>B!=Z>B&&U<(P-st)*(B-pt)/(Z-pt)+st&&(z=!z)}return z},K=new Sr,W=new Wt("#e9e6dc"),k=["#e9ebec","#2b2e33","#8c9096","#a3262c","#274a7a","#d8d2c2","#4f5b4a","#b9bec6"],it=(U,B)=>{const z=B[0]-U[0],X=B[1]-U[1],$=Math.hypot(z,X),st=X/$*.06,pt=-z/$*.06,P=Math.ceil($/1.2);for(let Z=0;Z<P;Z++){const Y=(Q,ot)=>{const Mt=U[0]+z*Q+st*ot,lt=U[1]+X*Q+pt*ot;return[Mt,n.terrain(Mt,lt)+.06,lt]};K.quad(Y(Z/P,1),Y(Z/P,-1),Y((Z+1)/P,-1),Y((Z+1)/P,1),[0,1,0],W)}},bt=(U,B,z)=>{const X=new Ht,$=k[a()*k.length|0],st=a()<.45,pt=st?.75:.55;X.box(0,.35,0,1.8,.62,4.3,$).add(new ue(.78,1,1,4).rotateY(Math.PI/4),"#24313c",0,.97+pt/2,st?-.35:-.15,0,0,0,1.2,pt,st?2.1:1.7).box(0,.97+pt,st?-.35:-.15,1.3,.06,st?2.2:1.7,$);for(const P of[-1,1])for(const Z of[-1.35,1.35])X.add(new ue(.34,.34,.24,8),"#1b1b1e",P*.82,.34,Z,0,0,Math.PI/2);x(T,X,U,B,z),n.addProp(U+Math.sin(z)*1,B+Math.cos(z)*1,1,1.5),n.addProp(U-Math.sin(z)*1,B-Math.cos(z)*1,1,1.5)},wt=(U,B,z,X)=>{const $=Math.sin(z),st=Math.cos(z);if([[0,0],[1.4,2.4],[-1.4,2.4],[1.4,-2.4],[-1.4,-2.4]].every(([P,Z])=>{const Y=U+st*P+$*Z,Q=B-$*P+st*Z;return O(Y,Q)&&!n.surface(Y,Q).road&&!n.inBuilding(Y,Q,.8)})){for(const P of[-1.35,1.35])it([U+st*P-$*2.4,B-$*P-st*2.4],[U+st*P+$*2.4,B-$*P+st*2.4]);a()<X&&(t.clearTrees(U,B,3),bt(U,B,z+(a()<.5?Math.PI:0)))}};{const U=p(s.get(253141185),{at:[15,251]}),B=Math.atan2(U.nx,U.nz);for(let z=0;z<12;z++){const X=v(U,-U.w/2+14+z*2.7,0,4.6);wt(X[0],X[2],B,.7)}for(const[z,X]of[[18,.5],[23,.5],[37,.35],[42,.35],[56,.2]])for(let $=-14;$<26;$++){const st=v(U,$*-2.7,0,z);wt(st[0],st[2],B,X)}}for(const[U,B]of[[88,224],[62,208],[91,243]]){const z=new Ht;z.box(0,-.3,0,4,.75,2,"#b3a68c");for(let X=0;X<6;X++)z.add(new ls(.55,0),["#c79a54","#b98a48"][X%2],-1.5+X*.6,.62,a()-.5,0,X,0,1,.9,1);n.surface(U,B).road||(x(T,z,U,B,.5),n.addProp(U,B,1.5,1))}{const U=s.get(826793593);if(U){const B=p(U,{at:[100,380]}),z=new Ht,X=n.terrain(U.cx,U.cz);B.y=U.hi+4.6;for(const $ of[-3.6,3.6])for(const st of[-3,-16.4+3])z.box($,X-B.y,st,.55,B.y-X,.55,"#5d6064");for(const $ of[-3.6,-16.4+3.6]){z.box(0,X-B.y,$,1.1,.2,3.2,"#b9b6ad");for(const st of[-.8,.8])z.box(0,X-B.y+.2,$+st,.6,1.6,.7,"#f2f3f4").box(0,X-B.y+1.2,$+st,.64,.4,.5,"#1f5fae")}z.box(0,0,.16,B.w+.3,.24,.06,"#2f7ac0"),u(T,z,g(B)),_(T,B,-B.w/2,.02,B.w,.68,.24,1.3,$=>$.rect(0,0,99,.68,"#f4f6f7").rect(0,0,B.w*.28,.68,"#2f8ad0").text("XTRAFILL",B.w*.64,.17,.32,{c:"#e2622a",font:Qn,w:B.w*.6,glow:!0}));for(const $ of[-3.6,3.6])for(const st of[-3,-16.4+3]){const pt=v(B,$,0,st);n.addProp(pt[0],pt[2],.5,4)}}}for(const U of n.ways)if(U.b&&U.c==="motorway"){let B=9;for(let z=0;z+1<U.n.length;z++){const X=n.nodes[U.n[z]],$=n.nodes[U.n[z+1]],st=Math.hypot($[0]-X[0],$[1]-X[1]);for(;B<st;B+=21){const pt=B/st,P=X[0]+($[0]-X[0])*pt,Z=X[1]+($[1]-X[1])*pt,Y=n.terrain(P,Z),Q=U.h[z]+(U.h[z+1]-U.h[z])*pt-.9;if(Q-Y<3||n.surface(P,Z,Y+1.2).road)continue;const ot=new Ht,Mt=Math.atan2($[0]-X[0],$[1]-X[1]),lt=Q-Y;ot.cyl(0,-.5,0,.85,.85,lt-.3,"#b9b4a8",12).box(0,lt-1.1,0,U.w*.82,1.1,1.6,"#b3aea2"),x(T,ot,P,Z,Mt),n.addProp(P,Z,1,lt-1.2)}B-=st}}const kt=(U,B,z,X,$,st,pt,P,Z="#ffffff",Y={})=>{const Q=n.terrain(U,B),ot={ox:U,oz:B,nx:z[0],nz:z[1],ax:z[1],az:-z[0],y:Q},Mt=new Ht;if(!n.surface(U,B).road){for(const lt of X>2?[-1,1]:[0])Mt.cyl(lt*X*.35,-.4,-.1,.06,.06,st+$+.3,"#9aa0a4",6);Mt.box(0,st,-.04,X,$,.06,"#8b9094"),u(T,Mt,g(ot)),_(T,ot,-X/2,st,X,$,.02,Y.s||1.4,lt=>lt.sign(X/2,0,X,$,pt,{bg:P,fg:Z,font:Qn,...Y})),n.addProp(U,B,.2,3)}},Kt=(U,B)=>{const z=Math.hypot(U,B);return[U/z,B/z]};kt(102.5,320,Kt(1,.1),3,1.5,1.7,`WEST 20
SOUTH 49`,"#0f6b46"),kt(102.5,337,Kt(1,.3),1,1,1.6,`DO NOT
ENTER`,"#c1272d","#ffffff",{s:2}),kt(85,226,Kt(.3,-1),2.6,1.3,1.9,"SAFEWAY","#ffffff","#c1272d"),kt(96,240,Kt(.2,-1),2.4,1.2,1.8,`49  20
↑`,"#0f6b46");const jt=new ln({vertexColors:!0,...r.bake(),emissive:16777215,emissiveIntensity:0});t.facadeMats.push(jt);for(const U of Object.values(o)){const B=U.soup.geo();B.deleteAttribute("uv");const z=new se(Pn([B,...U.parts.map($=>$.index?$.toNonIndexed():$)]),t.plain);z.castShadow=z.receiveShadow=!0,e.add(z);const X=new se(U.face.geo(),jt);X.receiveShadow=!0,e.add(X),U.glow.length&&e.add(new se(Pn(U.glow),t.glow))}return e.add(new se(K.geo(),t.plain)),e.add(i),{group:e,festive:i,px:r.px}}function Kn(n,t,e,i,{x:s=0,bevel:r=0,glow:a=!1}={}){const o=new tu(t.map(f=>new Nt(f[0],f[1]))),c=e-r*2,l=new Dl(o,{depth:c,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelOffset:-r,bevelSegments:3,curveSegments:4});return l.translate(0,0,-c/2).rotateY(-Math.PI/2),n.add(l,i,s,0,0,0,0,0,1,1,1,a)}const Ia=(n,t,e,i,s="#fff4dc",r="#2a1a14")=>{const a=Xr(t,.5,.17,{bg:s,fg:r,font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900,glow:.25});a.position.set(0,e,i),a.rotation.y=Math.PI,n.add(a)},Ve=(n,t=14,e=10)=>new Pe(n,t,e),La=(n,t,e,i,s=i)=>[[n,t,i],[-n,t,i],[n,-e,s],[-n,-e,s]];function tc(n,t,e,i,s,r="#202024"){n.add(new ue(e*.66,e*.66,.32,16),i,0,0,0,0,0,Math.PI/2);for(let a=0;a<s;a++){const o=a/s*6.283;n.add(new Cn(.03,e*.5,e*.13),r,t*.155,Math.cos(o)*e*.34,Math.sin(o)*e*.34,o,0,0)}}const Da=(n,t,e=.3)=>n.add(new ue(t,t,e,20),"#1d1d21",0,0,0,0,0,Math.PI/2),_2={pickup:{seat:[0,.52,-.08],wheels:La(.64,.95,.95,.33),wheel(n,t,e){Da(n,e),n.add(new ue(e*.76,e*.76,.31,18),"#fff6e0",0,0,0,0,0,Math.PI/2),tc(n,t,e,"#c9ced6",5,"#8b919b")},build(n,[t,e,i],s){Kn(n,[[-1.6,.3],[-1.6,.58],[1.5,.58],[1.5,.3]],1.08,t,{bevel:.04}),Kn(n,[[.4,.55],[1.5,.55],[1.55,.74],[1.36,.9],[.4,.95]],.84,t,{bevel:.09}),n.box(0,.93,.9,.07,.03,.85,e);for(const[r,a]of[[.62,.95],[-.62,.95],[.62,-.95],[-.62,-.95]])n.add(Ve(1,16,10),t,r,.46,a,0,0,0,.2,.32,.46);for(let r=0;r<5;r++)n.box(0,.45+r*.075,1.56,.56,.03,.04,"#dfe4ea");n.beam([-.62,.3,1.66],[.62,.3,1.66],.06,"#dfe4ea",!1,8);for(const r of[-1,1])n.add(Ve(.12),"#dfe4ea",r*.43,.68,1.47),n.add(Ve(.1),"#fff3c4",r*.43,.68,1.52,0,0,0,1,1,1,!0),n.box(r*.53,.55,-.02,.08,.42,.86,t),n.box(r*.54,.93,-.02,.1,.05,.86,e),n.beam([r*.5,.95,.42],[r*.42,1.32,.28],.025,"#dfe4ea"),n.box(r*.52,.58,-1.07,.06,.34,1.06,t),n.box(r*.52,.92,-1.07,.1,.05,1.1,i),n.box(r*.44,.6,-1.62,.13,.2,.04,"#ff3b30",0,!0);n.beam([-.42,1.32,.28],[.42,1.32,.28],.025,"#dfe4ea"),n.box(0,.55,-.46,.98,.5,.12,"#8a5a34"),n.box(0,.56,-1.07,.98,.04,1.05,i),n.box(0,.58,-1.6,.98,.34,.05,t),n.cyl(-.24,.6,-.95,.19,.2,.3,"#c9ced6",16),n.cyl(-.24,.9,-.95,.2,.06,.06,"#aeb4bd",16),n.ball(-.24,.98,-.95,.035,"#2b2b31");for(const r of[-1,1])n.ball(-.24+r*.22,.8,-.95,.045,"#2b2b31");n.cyl(.24,.6,-.98,.17,.23,.2,"#b98a4e",12);for(const[r,a,o]of[[.16,-.93,"#e23b3b"],[.3,-.9,"#ffc93c"],[.24,-1.06,"#e23b3b"],[.35,-1.05,"#7bc950"]])n.ball(r,.86,a,.085,o);for(const r of[.1,.2,.02])n.add(new bn(.05,.3,8),"#ff8a2a",r,.72,-1.36,1.4,r*4,0),n.add(Ve(.05,8,6),"#4c9b45",r,.74,-1.22);Ia(s,"π r yum",.75,-1.635,e)}},sleek:{seat:[0,.44,-.22],wheels:La(.6,1,.98,.33),wheel(n,t,e){Da(n,e),tc(n,t,e,"#ffffff",5,"#ff8fc4")},build(n,[t,e,i],s){Kn(n,[[-1.5,.24],[-1.62,.42],[-1.58,.72],[-1.35,.84],[-.72,.86],[-.52,.66],[.36,.66],[.56,.86],[1.05,.76],[1.5,.56],[1.62,.4],[1.5,.24]],1.2,t,{bevel:.1}),n.box(0,.5,-.55,.78,.72,.14,e),n.box(0,.68,.44,.86,.1,.16,e);for(const r of[-1,1])n.add(Ve(1,16,10),t,r*.55,.5,1,0,0,0,.12,.27,.44),n.add(Ve(1,16,10),t,r*.55,.52,-.98,0,0,0,.13,.3,.46),n.add(Ve(1),"#ffffff",r*.4,.62,1.46,.3,r*.4,0,.15,.035,.06,!0),n.add(Ve(.07),t,r*.66,.92,.42,0,0,0,1.2,.8,1);n.box(0,.66,-1.62,1.02,.05,.04,"#ff2f55",0,!0);for(const r of[-1,1])n.beam([r*.48,.8,.66],[r*.42,1.12,.42],.022,e);n.beam([-.42,1.12,.42],[.42,1.12,.42],.022,e),n.box(0,.17,0,1.05,.03,2.5,"#ff7ac0",0,!0),n.add(Ve(1),i,-.3,.86,-1.02,0,0,0,.2,.05,.2),n.add(Ve(1),i,-.3,.8,-1.5,0,0,0,.06,.14,.06),n.add(Ve(1),i,-.2,.85,-1.32,0,0,0,.07,.05,.2),n.ball(-.3,1,-1.02,.14,"#b79bff");for(let r=0;r<6;r++){const a=r*1.047;n.ball(-.3+Math.cos(a)*.13,.9,-1.02+Math.sin(a)*.13,.045,"#b79bff")}n.add(Ve(1),"#fff3f8",.24,.97,-1.02,0,0,0,.17,.13,.14);for(const r of[-1,1])n.add(new bn(.055,.11,6),"#ffb3d6",.24+r*.1,1.1,-1.02);for(const[r,a]of[[-.3,1.02],[.24,.98]])for(const o of[-1,1])n.ball(r+o*.05,a,-1.155,.018,"#2a1a24");Ia(s,"LOLA",.46,-1.635,"#fff","#ff2f86")}},cyber:{seat:[0,.4,-.12],flat:!0,wheels:La(.66,.98,.98,.37),wheel(n,t,e){Da(n,e,.32),n.add(new ue(e*.72,e*.72,.34,6),"#3b3f46",0,0,0,0,0,Math.PI/2);for(let i=0;i<10;i++){const s=i/10*6.283;n.add(new Cn(.34,.06,.08),"#2c2c31",0,Math.cos(s)*e,Math.sin(s)*e,-s,0,0)}tc(n,t,e*.7,"#7d848d",3)},build(n,[t,e,i],s){Kn(n,[[-1.42,.3],[-1.64,.46],[-1.6,.94],[-.62,.94],[-.52,.6],[.42,.6],[.58,.96],[1.56,.72],[1.64,.44],[1.45,.3]],1.18,t);for(const r of[-1,1]){const a=r*.57;Kn(n,[[.62,.94],[.5,.94],[-.2,1.5],[-.16,1.6]],.05,t,{x:a}),Kn(n,[[-.16,1.6],[-.2,1.49],[-1.6,.92],[-1.6,1]],.05,t,{x:a});for(const o of[.98,-.98])Kn(n,[[o-.5,.32],[o-.36,.72],[o+.36,.72],[o+.5,.32]],.1,e,{x:r*.58})}n.box(0,.67,1.6,1.12,.035,.05,"#ffffff",0,!0),n.box(0,.82,-1.62,1.12,.045,.04,"#ff2a2a",0,!0),n.box(0,.3,1.55,1.1,.16,.16,e),n.box(0,.3,-1.56,1.1,.16,.16,e),n.box(0,.945,-1.1,.9,.02,.9,e),n.box(0,.5,-.5,.7,.62,.12,e),n.add(Ve(1,18,12),i,.3,1.16,-1.22,-.32,.06,0,.17,.035,.82),n.add(Ve(1,18,12),"#1f8a5b",.3,1.172,-1.225,-.32,.06,0,.05,.035,.78),n.add(new bn(.07,.16,6),"#1f8a5b",.33,.87,-1.72,Math.PI,0,0,.3,1,1),Ia(s,"G'DAY",.56,-1.655,"#1f8a5b","#ffd23f")}},gamepad:{seat:[0,.42,-.28],wheels:La(.68,.84,.78,.33),wheel(n,t,e){Da(n,e),n.add(Ve(e*.74,16,12),"#ffffff",t*.06,0,0,0,0,0,.7,1,1);for(let i=0;i<5;i++){const s=i*1.2566;n.add(Ve(1,8,6),"#17181c",t*.2,Math.cos(s)*e*.5,Math.sin(s)*e*.5,0,0,0,.04,e*.16,e*.16)}n.add(Ve(1,8,6),"#17181c",t*.235,0,0,0,0,0,.02,e*.2,e*.2)},build(n,[t,e,i],s){n.box(0,.22,-.1,1,.14,2.3,"#2a2d36"),Kn(n,[[.35,.34],[.35,.66],[1.3,.6],[1.48,.46],[1.4,.34]],1.1,t,{bevel:.1});for(const r of[-1,1])n.add(Ve(1,18,12),t,r*.47,.44,1.36,0,r*.35,0,.26,.22,.44),n.add(Ve(1),t,r*.52,.42,-.1,0,0,0,.17,.2,.95),n.cyl(r*.2,.62,.72,.07,.07,.07,"#17181c",12),n.ball(r*.2,.72,.72,.095,"#2f3340",!1,.5),n.box(r*.3,.3,-1.36,.16,.1,.05,"#ff3b30",0,!0);n.box(.34,.6,1.08,.24,.06,.08,"#17181c"),n.box(.34,.6,1.08,.08,.06,.24,"#17181c");for(const[r,a,o]of[[0,.11,"#ffd23f"],[0,-.11,"#4fd06a"],[.11,0,"#4aa3ff"],[-.11,0,"#ff5f5f"]])n.ball(-.34+r,.62,1.08+a,.055,o,!0);n.box(0,.3,-.98,.95,.24,.62,t),n.box(0,.5,-.62,.74,.72,.15,"#2a2d36"),n.beam([.36,.5,-1.2],[.36,1.32,-1.2],.03,"#c9ced6"),n.box(.36,1.22,-1.2,.46,.34,.03,e),n.box(.36,1.27,-1.22,.2,.14,.02,i),n.add(new We(.12,.016,6,16),i,.36,1.25,-1.35,Math.PI/2,0,0),n.ball(-.28,.72,-1.05,.19,i),n.add(new We(.192,.008,4,20),"#2a1a14",-.28,.72,-1.05),n.add(new We(.192,.008,4,20),"#2a1a14",-.28,.72,-1.05,Math.PI/2,0,0),Ia(s,"ASA 10",.4,-1.345,e,"#1c4fc4")}},cycle:{seat:[0,.55,-.34],bike:!0,wheels:[[0,1.02,.5],[0,-1.02,.5]],wheel(n,t,e,[,,i]){n.add(new ue(e,e,.26,26),"#101218",0,0,0,0,0,Math.PI/2);for(const s of[-.135,.135]){n.add(new We(e*.8,.03,6,30),i,s,0,0,0,Math.PI/2,0,1,1,1,!0);for(let r=0;r<3;r++){const a=r*2.094;n.add(new Cn(.012,e*.3,.035),i,s,Math.cos(a)*e*.45,Math.sin(a)*e*.45,a,0,0,1,1,1,!0)}}},build(n,[t,,e],i){Kn(n,[[-1.2,.72],[-1,1.02],[-.62,.86],[-.3,.62],[.12,.66],[.5,1],[.95,1.08],[1.3,.92],[1.05,.74],[.55,.5],[.35,.22],[-.4,.22],[-.62,.5]],.4,t,{bevel:.08});for(const s of[-1,1])Kn(n,[[-1.05,.86],[-1,.92],[-.55,.72],[-.25,.44],[.3,.44],[.62,.82],[1.05,.96],[1.08,.9],[.7,.76],[.36,.38],[-.3,.38],[-.62,.66]],.02,e,{x:s*.205,glow:!0}),n.add(Ve(1),t,s*.2,.42,0,0,0,0,.1,.15,.34),n.beam([s*.08,1,.5],[s*.27,1.08,.34],.03,"#2b2f3a");n.box(0,.93,1.24,.22,.05,.06,"#ffffff",0,!0),n.box(0,.9,-1.14,.24,.06,.05,e,0,!0)}}};function b2(n,{Fur:t,BALL:e,BIG:i,L:s,D:r,mat:a,glowMat:o,shiny:c}){const l=new _e,f=new _e,h=new _e,u=[],d=w=>{const E=w.mesh(s,r);return u.push(E),E},p=new Ht,v=n.tall||0,g=n.slim||1,m=.5+v*.7,_=(w,E,x)=>{for(let M=0;M+1<w.length;M++)p.beam(w[M],w[M+1],E,x,!1,8);w.forEach(M=>p.ball(...M,E,x))};if(n.dress){p.add(e,n.top,0,.42,.03,0,0,0,.25,.19,.2),p.add(e,n.top,0,.25,0,0,0,0,.2,.2,.17),p.add(e,n.top,0,.06,0,0,0,0,.34,.2,.28),p.add(e,n.top,0,.08,.26,0,0,0,.33,.14,.36),p.add(new We(.195,.022,6,20),n.trim,0,.27,0,Math.PI/2,0,0,1,.87,1);const w=In(12),E=new Wr(1.15),x=["#ff7fb0","#ffd23f","#ffffff","#ff9a5a"];for(const[M,T,R,D,O,K,W]of[[0,.42,.03,.25,.19,.2,16],[0,.06,0,.34,.2,.28,22],[0,.08,.26,.33,.14,.36,18]])for(let k=0;k<W;k++){const it=w()*6.283,bt=w()*1.5-.5,wt=Math.sqrt(Math.max(0,1-bt*bt)),kt=Math.cos(it)*wt,Kt=Math.sin(it)*wt,jt=x[k%4];for(let U=0;U<5;U++){const B=U*1.2566;p.add(E,jt,M+kt*D*1.01+Math.cos(B)*.02*-Kt,T+bt*O*1.01+Math.sin(B)*.02,R+Kt*K*1.01+Math.cos(B)*.02*kt,0,0,0,.014)}p.add(E,jt==="#ffd23f"?"#c4572a":"#ffd23f",M+kt*D*1.03,T+bt*O*1.03,R+Kt*K*1.03,0,0,0,.012)}}else{p.add(i,n.top,0,.3+v*.35,0,0,0,0,.235*g,.3+v*.35,.17*g),p.add(e,n.pants,0,.05,.02,0,0,0,.23*g,.13,.2),n.trim&&p.add(new We(.1,.025,6,16),n.trim,0,m+.07,.02,Math.PI/2);for(const w of[-1,1])_([[w*.11,.05,.08],[w*.16,.16,.44],[w*.15,-.04,.62]],.075*g,n.pants)}for(const w of[-1,1]){const E=[w*.225*(n.dress?1:g),m,.02],x=[w*.31,m-.19,.24],M=[w*.17,.45,.6];_([E,x],n.dress?.068:.07*g,n.skin),_([x,M],.05,n.skin),p.add(e,n.sleeve||n.top,E[0],E[1]-.01,E[2]+.02,0,0,0,.1,.11,.1),n.long&&_([E,x,[M[0]*1.1,M[1]-.01,M[2]-.08]],.078,n.sleeve||n.top),p.ball(...M,.066,n.skin),p.add(e,n.shoes,w*.15,-.07,.68,0,0,0,.075,.06,.12)}if(p.beam([0,m,0],[0,m+.2,.02],.07,n.skin,!1,8),l.add(p.mesh(a,o)),n.back){const w=Xr(n.back,.26,.2,{bg:n.top,fg:n.trim||"#fff",border:!1,font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900,glow:.1});w.position.set(0,.37,-.185),w.rotation.y=Math.PI,l.add(w)}f.position.set(0,m+.34,.03),l.add(f);const S=new Ht,y=new t;S.add(i,n.skin,0,.06,0,0,0,0,.255,.285,.255),S.add(e,n.skin,0,-.09,.05,0,0,0,.185,.14,.18),S.add(e,n.skin,0,.005,.262,0,0,0,.034,.034,.036);for(const w of[-1,1])if(S.add(e,n.skin,w*.255,.04,0,0,0,0,.035,.065,.05),S.add(e,"#ffffff",w*.098,.078,.213,0,w*.28,0,.062,.074,.04),S.add(e,n.eye,w*.097,.075,.236,0,w*.28,0,.044,.056,.032),S.add(e,"#0c0a0c",w*.097,.075,.252,0,w*.28,0,.026,.036,.022),S.ball(w*.082,.1,.274,.012,"#ffffff",!0),S.beam([w*.055,.175,.235],[w*.15,.18,.205],.013,n.brow||n.hair,!1,5),S.add(e,n.blush||"#ff9d94",w*.165,-.02,.185,0,w*.6,0,.04,.026,.014),n.lashes)for(const E of[0,1])S.beam([w*(.135+E*.014),.115-E*.02,.222-E*.01],[w*(.168+E*.014),.14-E*.025,.21-E*.01],.006,"#2a1a1a",!1,4);S.add(new We(.062,.013,6,14,Math.PI),n.lips||"#a83f3f",0,-.075,n.beard?.262:.232,.15,0,Math.PI),S.add(e,"#ffffff",0,-.092,n.beard?.25:.222,0,0,0,.042,.014,.012);const L=n.hair,N=.045;if(y.add(i,L,N,0,.145,-.05,.27,.245,.255),y.add(e,L,N,0,.03,-.13,.225,.22,.15),n.style==="short"&&(y.add(e,L,N*1.5,.03,.33,.1,.17,.07,.13,.2,.3,0),y.add(e,L,N*1.2,-.09,.3,.13,.1,.07,.09)),n.style==="tousled")for(const[w,E,x,M]of[[0,.36,.08,.13],[.13,.3,.13,.11],[-.13,.31,.12,.12],[.04,.28,.19,.09],[-.06,.39,-.05,.13],[.12,.37,-.08,.11]])y.add(e,L,N*2,w,E,x,M,M*.6,M);if(n.style==="long"||n.style==="wavy"){const w=n.style==="wavy";for(const x of[-1,1])y.add(e,L,N,x*.13,.27,.12,.14,.07,.11,.3,0,-x*.4),y.add(e,L,N,x*.235,.02,.01,.06,.2,.11);const E=new t;E.add(e,L,N,0,-.06,-.02,.235,.2,.11);for(let x=0;x<4;x++)for(const M of[-1,0,1])E.add(e,x>1&&n.tips?n.tips:L,N*1.2,M*(.13+(w?.03*(x%2):0)),-.2-x*.12,-.03-x*.012-(w&&x%2?.03:0),.095,.11,.075);h.position.set(0,.02,-.17),h.add(d(E)),f.add(h)}if(n.beard){const w=n.grey;y.add(e,n.beard,.026,0,-.145,.1,.175,.1,.15),y.add(e,w,.026,0,-.19,.17,.085,.055,.07);for(const E of[-1,1])y.add(e,w,.024,E*.175,-.07,.08,.06,.12,.1),y.add(e,n.beard,.02,E*.05,-.04,.232,.055,.017,.02,0,0,-E*.2),y.add(e,w,.03,E*.235,.07,-.02,.035,.08,.08)}if(n.extra==="pop"){for(const w of[-1,1])S.add(e,"#ff3f98",w*.1,.345,.16,-.75,0,0,.085,.07,.02),S.ball(w*.262,-.045,.02,.022,"#ffe27a",!0);S.beam([-.03,.35,.17],[.03,.35,.17],.012,"#ffe27a"),S.beam([.26,.03,.04],[.12,-.1,.27],.008,"#2a2a33"),S.ball(.11,-.105,.275,.022,"#2a2a33")}if(n.extra==="flower"){for(let w=0;w<6;w++){const E=w*1.047;S.add(e,"#ff6fa8",-.235+Math.cos(E)*.05,.23+Math.sin(E)*.06,.15,0,-.6,0,.042,.042,.02)}S.ball(-.245,.23,.17,.028,"#ffd23f")}n.extra==="band"&&S.add(new We(.262,.026,6,26),"#ffffff",0,.2,-.01,Math.PI/2-.12,0,0,1,1,1.6);const H=new Ht;for(const w of[-1,1])H.add(e,n.skin,w*.099,.078,.216,0,w*.28,0,.07,.083,.066);const G=H.mesh(a);return G.visible=!1,f.add(d(y),S.mesh(a,o),G),l.scale.setScalar(n.big||1),{an:l,head:f,tail:h,furs:u,lids:G}}const ec=new Map;function M2(n,t){const e=n+"|"+t;if(ec.has(e))return ec.get(e);const i=new ln({vertexColors:!0});return i.onBeforeCompile=s=>{s.uniforms.uT=yi.time,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float fl; varying float vL; varying vec3 vB; varying float vF; uniform float uT;`).replace("#include <begin_vertex>",`vL = float(gl_InstanceID)/${(n-1).toFixed(1)}; vB = position; vF = fl;
        vec3 transformed = position + normal*fl*vL; float cv = vL*vL*fl;
        transformed.y -= cv*.55; transformed.z -= cv*.35; transformed.x += sin(uT*7.+position.y*9.+position.z*5.)*cv*.16;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      varying float vL; varying vec3 vB; varying float vF;
      float h3(vec3 p){ p=fract(p*.3183099+vec3(.71,.113,.419)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }`).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 q = vB*${t.toFixed(1)}; vec3 id=floor(q); float r=.35+.65*h3(id);
      if (vL>.001) { if (r<vL || length(fract(q)-.5) > .78*(1.-vL/r*.85)) discard; }
      diffuseColor.rgb *= mix(vF>.02 ? .60 : .95, 1.12, vL) * (.92+.16*h3(id+3.));`)},ec.set(e,i),i}const y2=new de;let hr;function S2(){return hr||(hr=new ln({vertexColors:!0}),hr.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float fl;`).replace("#include <begin_vertex>","vec3 transformed = position + normal*fl*.55;")},hr)}function xu(n,t){var e;for(const i of n.furs)(e=i.userData).fur||(e.fur=i.material),i.material=t<2?S2():i.userData.fur,i.count=t}class Ua{constructor(){this.g=[]}add(t,e,i,s,r,a,o=1,c=o,l=o,f=0,h=0,u=0,d){const p=t.index?t.toNonIndexed():t.clone();p.deleteAttribute("uv"),p.applyMatrix4(new de().compose(new J(s,r,a),new Vi().setFromEuler(new Mn(f,h,u)),new J(o,c,l))),kr(p,e);const v=p.attributes.position.count,g=p.attributes.position,m=p.attributes.color,_=new Wt;if(d)for(let S=0;S<v;S++)_.setRGB(m.getX(S),m.getY(S),m.getZ(S)),d(_,g.getX(S),g.getY(S),g.getZ(S)),m.setXYZ(S,_.r,_.g,_.b);return p.setAttribute("fl",new Re(new Float32Array(v).fill(i),1)),this.g.push(p),this}mesh(t,e){const i=Pn(this.g),s=new Oi(i,M2(t,e),t);for(let r=0;r<t;r++)s.setMatrixAt(r,y2);return s.frustumCulled=!1,s.castShadow=!1,s}}let be,Ha,Ii;function vu(n){be=n?new Pe(1,11,8):new Pe(1,18,13),Ha=n?new Pe(1,16,11):new Pe(1,26,18),Ii=n?new bn(1,1,9,2):new bn(1,1,16,4)}vu(!1);let mi,Zn,Di;const ho=()=>{mi||(mi=new ln({vertexColors:!0})),Zn||(Zn=new rn({vertexColors:!0})),Di||(Di=new Ul({vertexColors:!0,shininess:90,specular:7829367}))},Fn={bean:{name:"Bean",fur:"#fffdf6",belly:"#fff4e2",ear:"point",mane:"#e8293b",len:.135,muzzle:1,scarf:"#ff5fa2",kart:["#e23b3b","#fff1d0","#ffc93c"],eye:"#2a1610",underbite:!0},tiger:{name:"Tiger",fur:"#ee8a34",belly:"#ffe9cf",ear:"cat",len:.06,muzzle:.62,stripes:"#a84e14",scarf:"#3b82c4",kart:["#14161c","#ff9f1c","#ff8a1c"],dot:"#ff9f1c",ride:"cycle",drool:!0,eye:"#3f7d2c",whisk:!0,speed:1},pinky:{name:"Pink Horse",fur:"#ff9ecb",belly:"#ffd3e6",ear:"point",mane:"#a64dff",len:.045,muzzle:1.75,scarf:"#ffe066",kart:["#a64dff","#ffd3f0","#6ef3ff"],eye:"#3a1a4a",speed:1.015},major:{name:"Major the Bear",fur:"#7a5033",belly:"#b98a5e",ear:"round",len:.11,muzzle:1.05,scarf:"#7bc950",kart:["#3f7d4e","#e9dcc0","#d9a441"],eye:"#1d120c",big:1.12,speed:.985},nugget:{name:"Nugget",fur:"#b06a35",belly:"#fbe6c8",ear:"tuft",len:.07,muzzle:.7,scarf:"#ffd23f",kart:["#f2b705","#4a3728","#ffffff"],eye:"#1d120c",big:.88,bush:!0,speed:1},lola:{name:"Lola",person:!0,ride:"sleek",kart:["#ff7ac0","#ffffff","#7df0c4"],skin:"#f8cdb0",hair:"#f3cf6e",tips:"#ff9fd0",style:"long",eye:"#3f86c9",brow:"#b98f45",lashes:!0,lips:"#e0567f",top:"#c9a6ff",sleeve:"#ffffff",long:!0,trim:"#ff5fa2",pants:"#30344a",shoes:"#ffffff",extra:"pop",big:.98},indigo:{name:"Indigo",person:!0,ride:"pickup",kart:["#3f9150","#fff1d0","#8a5a34"],skin:"#f1c3a2",hair:"#6b3f26",style:"wavy",eye:"#5a7a3a",lashes:!0,lips:"#c23a55",top:"#4a3a9c",trim:"#ffd23f",dress:!0,shoes:"#c23a55",extra:"flower"},dan:{name:"Dan",person:!0,ride:"cyber",kart:["#b9c0c8","#2a2d33","#ffd23f"],skin:"#efbd9c",hair:"#dcb863",style:"short",beard:"#cdb27c",grey:"#b3b0a8",eye:"#4a86b8",brow:"#b99a5a",tall:.2,slim:.82,top:"#1f8a5b",trim:"#ffd23f",pants:"#3d4a66",shoes:"#7a5033"},asa:{name:"Asa",person:!0,ride:"gamepad",kart:["#2f6fe8","#ffffff","#ff8a2a"],skin:"#f8cdb0",hair:"#efc865",style:"tousled",eye:"#4a86b8",brow:"#b98f45",top:"#e8323f",trim:"#ffffff",back:"10",pants:"#ffffff",shoes:"#ff8a2a",extra:"band",big:.9},griff:{name:"Griff",fur:"#8d8f98",belly:"#e9e6df",ear:"flop",len:.15,muzzle:1.1,scarf:"#e4572e",kart:["#20262e","#61e8a0","#ff5f8f"],eye:"#1d120c",speed:.99}};function gi(n,t=!1,e=24){ho();const i=Fn[n],s=new _e,r=new _e;s.add(r);const a=t?e:10,o=t?58:46,[c,l,f]=i.kart,h=new Ht,u=_2[i.ride],d=(u==null?void 0:u.seat)||[0,.42,-.28];if(u)u.build(h,i.kart,r),r.add(h.mesh(Di,Zn));else{h.box(0,.2,0,.95,.14,2.15,"#33353b"),h.add(new Pe(1,20,12),c,0,.42,.98,0,0,0,.46,.24,.62),h.add(new ue(.24,.24,1.35,14),c,.56,.4,-.05,Math.PI/2,0,0,1,1,.85),h.add(new ue(.24,.24,1.35,14),c,-.56,.4,-.05,Math.PI/2,0,0,1,1,.85);for(const x of[-1,1])h.ball(x*.56,.4,.62,.235,c,!1,.86),h.ball(x*.56,.4,-.72,.235,c,!1,.86),h.box(x*.56,.6,-.05,.12,.03,1.2,l);h.box(0,.62,1,.16,.05,.85,l),h.box(0,.3,-.95,.9,.3,.42,c),h.box(0,.5,-.62,.74,.74,.16,"#2b2b31"),h.box(0,1.2,-.62,.62,.12,.17,f);for(const x of[-1,1])h.add(new ue(.085,.11,.5,10),"#c9ced6",x*.27,.72,-1.14,-1,0,0),h.add(new ue(.06,.06,.04,10),"#17181b",x*.27,.85,-1.36,-1,0,0);if(t){h.beam([-.42,.34,1.62],[.42,.34,1.62],.075,"#ffe9b5");for(const x of[-1,1])for(const M of[-1,1])h.ball(x*.47,.34+M*.075,1.62,.105,"#ffe9b5");h.box(0,.82,-1.02,.95,.045,.3,f);for(const x of[-1,1])h.box(x*.42,.55,-1.02,.05,.3,.2,f)}else h.beam([-.46,.32,1.55],[.46,.32,1.55],.06,"#c9ced6");h.box(0,.3,-1.18,.34,.1,.06,"#ff3b30",0,!0),r.add(h.mesh(Di,Zn))}const p=[];for(const[x,M,T]of(u==null?void 0:u.wheels)||[[.66,.82,.29],[-.66,.82,.29],[.68,-.74,.34],[-.68,-.74,.34]]){const R=new Ht,D=Math.sign(x)||1;if(u)u.wheel(R,D,T,i.kart);else{R.add(new ue(T,T,.3,18),"#202024",0,0,0,0,0,Math.PI/2),R.add(new ue(T*.62,T*.62,.32,14),f,0,0,0,0,0,Math.PI/2),R.add(be,l,D*.16,-.03,0,0,0,0,.02,T*.24,T*.28);for(const W of[-.6,0,.6])R.add(be,l,D*.16,Math.cos(W)*T*.38,Math.sin(W)*T*.42,0,0,0,.02,T*.1,T*.1);for(let W=0;W<9;W++){const k=W/9*6.283;R.add(new Cn(.32,.05,.07),"#37373d",0,Math.cos(k)*T,Math.sin(k)*T,-k,0,0)}}const O=new _e;O.position.set(x,T,M);const K=R.mesh(mi,Zn);O.add(K),(u!=null&&u.bike?r:s).add(O),p.push({g:O,spin:K,r:T,front:M>0})}const v=[],g=x=>(v.push(x),x),m=new _e;{const x=new Ht;x.add(new We(.2,.035,8,20),"#1b1b1f",0,0,0),x.box(0,-.02,0,.36,.04,.03,f),m.add(x.mesh(mi,Zn)),m.visible=!(u!=null&&u.bike),m.position.set(0,d[1]+.44,d[2]+.7),m.rotation.x=-.5,r.add(m)}let _,S,y,L,N,H,G;if(i.person){const x=b2(i,{Fur:Ua,BALL:be,BIG:Ha,L:a,D:o,mat:mi,glowMat:Zn,shiny:Di});({an:_,head:S,tail:y,lids:G}=x),v.push(...x.furs),_.position.set(...d),r.add(_)}else{_=new _e,_.position.set(...d),_.scale.setScalar(i.big||1),r.add(_);const x=i.stripes?(k,it,bt,wt)=>{Math.sin(bt*26+Math.abs(it)*7)*.5+.5>.68&&wt<.22&&k.lerp(new Wt(i.stripes),.8)}:null,M=new Ua;M.add(t?Ha:be,i.fur,i.len,0,.3,0,.27,.36,.25,0,0,0,x).add(be,i.belly,i.len*1.15,0,.36,.12,.2,.25,.16);for(const k of[-1,1])M.add(be,i.fur,i.len*.6,k*.24,.4,.2,.095,.095,.27,.35,-k*.25,0,x),M.add(be,i.belly,i.len*.45,k*.165,.43,.52,.09,.085,.1),M.add(be,i.fur,i.len*.6,k*.2,.06,.3,.11,.1,.27,0,k*.1,0,x);_.add(g(M.mesh(a,o)));const T=new Ht;T.add(new We(.215,.055,8,20),i.scarf,0,.6,.02,Math.PI/2-.12),T.ball(0,.52,.27,.05,"#ffd23f"),_.add(T.mesh(mi,Zn)),N=new se(new $n(.2,.62,1,6).translate(0,-.31,0).rotateX(1.35).toNonIndexed(),new ln({color:i.scarf,side:nn})),N.position.set(.05,.62,-.2),_.add(N),S=new _e,S.position.set(0,.86,.05),_.add(S);const R=new Ua,D=i.muzzle,O=new Ht;R.add(t?Ha:be,i.fur,i.len,0,.06,0,.33,.3,.3,0,0,0,x);for(const k of[-1,1])R.add(be,i.belly,i.len*1.15,k*.15,-.06,.14,.16,.15,.15);if(R.add(be,i.belly,i.len*.42,0,-.06,.24+D*.06,.135,.1,.1+D*.075),R.add(be,i.belly,i.len*.7,0,-.17,.2,.13,.09,.12),i.len>.1)for(const k of[-1,1])R.add(be,i.fur,i.len*.75,k*.125,.235,.2,.085,.045,.05);const K=.33+D*.135;for(const k of[-1,1]){if(i.ear==="point"||i.ear==="cat"||i.ear==="tuft"){const it=i.ear==="cat"?.24:i.ear==="tuft"?.26:.34;R.add(Ii,i.fur,i.len*.4,k*.22,.36,-.02,.125,it,.06,0,0,-k*.3,x),O.add(Ii,"#ff9aa8",k*.222,.35,.035,0,0,-k*.3,.085,it*.78,.035),i.ear==="tuft"&&R.add(Ii,"#5b3018",.05,k*.275,.52,-.02,.03,.14,.03,0,0,-k*.3)}if(i.ear==="round"&&(R.add(be,i.fur,i.len*.5,k*.25,.3,-.02,.11,.11,.06),O.ball(k*.25,.3,.045,.06,i.belly)),i.ear==="flop"&&R.add(be,i.fur,i.len,k*.33,.02,0,.07,.2,.12,0,0,k*.2),O.add(be,"#ffffff",k*.13,.07,.31,0,k*.2,0,.085,.095,.055),O.add(be,i.eye,k*.131,.068,.338,0,k*.2,0,.068,.08,.048),O.add(be,"#050505",k*.132,.066,.358,0,k*.2,0,.042,.054,.036),O.ball(k*.115,.105,.392,.021,"#ffffff",!0),O.ball(k*.152,.045,.39,.01,"#ffffff",!0),i.whisk)for(const it of[-.12,.04])O.beam([k*.08,-.06,K-.05],[k*.36,-.05+it,K-.1],.005,"#fff",!1,3)}if(n==="pinky"){for(const k of[-1,1])O.ball(k*.06,-.05,K+.01,.022,"#c2477f");O.add(Ii,"#ffe27a",0,.5,.12,.35,0,0,.05,.34,.05)}else O.add(be,"#1c1416",0,-.015,K-.015,0,0,0,.062,.046,.042),O.ball(.02,.008,K+.018,.011,"#ffffff",!0);if(O.add(new We(.055,.011,6,12,Math.PI),"#3a1c1c",.052,-.085,K-.05,0,0,Math.PI),O.add(new We(.055,.011,6,12,Math.PI),"#3a1c1c",-.052,-.085,K-.05,0,0,Math.PI),i.underbite)for(const k of[-1,1])O.add(Ii,"#ffffff",k*.045,-.105,K-.025,0,0,0,.013,.045,.013);if(i.mane)for(let k=0;k<6;k++){const it=.75-k*.42;R.add(be,i.mane,i.ear==="point"&&t?.15:.13,0,.06+Math.cos(it)*.3,Math.sin(it)*.29,.045,.07,.075)}const W=g(R.mesh(a,o));S.add(W,O.mesh(Di,Zn));{const k=new Ht;for(const it of[-1,1])k.add(be,i.fur,it*.131,.07,.315,0,it*.2,0,.096,.106,.106);G=k.mesh(mi),G.visible=!1,S.add(G)}L=new _e,L.add(new Ht().add(be,"#ff6f8f",0,-.045,.02,.35,0,0,.042,.07,.016).mesh(mi)),L.position.set(.02,-.11,K-.04),S.add(L),i.drool&&(H=new se(new Pe(1,10,8),new Ul({color:14218239,transparent:!0,opacity:.75,shininess:120})),H.position.set(.05,-.12,K-.02),S.add(H)),y=new _e,y.position.set(0,.2,-.22);{const k=new Ua;if(i.bush)k.add(be,i.fur,.15,0,.5,-.2,.15,.48,.16,.1).add(be,i.fur,.15,0,.98,-.05,.14,.14,.16);else if(i.ear==="cat")for(let it=0;it<7;it++)k.add(be,it%2?i.stripes:i.fur,.045,0,it*.12,-.12-Math.sin(it*.5)*.12,.055,.09,.055);else k.add(be,n==="pinky"?i.mane:i.fur,i.len*1.25,0,.2,-.1,.07,.24,.075,-.45);y.add(g(k.mesh(a,o)))}_.add(y)}const w=new se(Pn([new Pe(.4,10,8).translate(0,1.34,-.2),new Cl(.28,.4,4,8).translate(0,.75,-.28)]),new rn({colorWrite:!1,depthWrite:!1}));w.castShadow=!0,r.add(w);const E=new se(gi.bg||(gi.bg=new $n(3.1,4.3).rotateX(-Math.PI/2)),gi.bm||(gi.bm=new rn({color:0,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-5,alphaMap:Bn(Ln(64,64,x=>{const M=x.createRadialGradient(32,32,6,32,32,32);M.addColorStop(0,"#fff"),M.addColorStop(1,"#000"),x.fillStyle=M,x.fillRect(0,0,64,64)}),!1)})));return E.position.y=.07,s.add(E),{bike:!!(u!=null&&u.bike),drool:H,lids:G,extras:[m,L,H,N].filter(Boolean).filter(x=>x.visible),caster:w,sq:0,sqv:0,look:0,sway:i.person?.07:n==="nugget"?.12:.5,glow:i.kart[2],blob:E,root:s,body:r,wheels:p,steer:m,head:S,tail:y,tongue:L,scarf:N,an:_,furs:v,layers:a,id:n,name:i.name,phase:Math.random()*9}}function Ks(n,t){n.sqv+=t}function Fl(n,t,e,i){var o;const s=e+n.phase;t.air!==void 0&&(n.air&&!t.air&&Ks(n,2.6),n.air=t.air),t.boost&&!n.wasBoost&&Ks(n,-2.4),n.wasBoost=t.boost;{const c=Math.min(i,.033);n.sqv+=(-n.sq*300-n.sqv*13)*c,n.sq+=n.sqv*c,n.body.scale.set(1+n.sq*.45,1-n.sq,1+n.sq*.45)}n.lids.visible=!n.far&&(s*.31%1<.035||(s*.31+.06)%1<.025&&n.phase>4);for(const c of n.wheels)c.spin.rotation.x+=t.speed*i/c.r,c.front&&(c.g.rotation.y=t.steer*.45),c.g.position.y=c.r-(t.air&&!n.bike?.12:0);if(n.steer.rotation.z=-t.steer*1.4,n.body.rotation.z+=((t.lean||0)*(n.bike?-4.5:1)-n.body.rotation.z)*Math.min(1,i*9),n.body.position.y=Math.sin(s*31)*.008+Math.min(1,Math.abs(t.speed)/20)*Math.sin(s*23)*.012,n.body.rotation.x+=((t.boost?-.09:0)-n.body.rotation.x)*Math.min(1,i*7),n.head.rotation.y+=(t.steer*.5+(t.look||0)-n.head.rotation.y)*Math.min(1,i*8),n.head.rotation.z=-t.steer*.12+Math.sin(s*2.1)*.03,n.head.rotation.x=t.bark>0?-.45*Math.sin(Math.min(1,t.bark)*3.14):Math.sin(s*3)*.03+(t.air?.15:0),n.head.scale.setScalar(1+(t.bark>0?.14*t.bark:0)),n.tail.rotation.z=Math.sin(s*(t.boost?26:13))*n.sway,n.drool){const c=s*.45%1,l=.02+c*.13;n.drool.scale.set(.014,l,.014),n.drool.position.y=-.12-l}if(!n.scarf)return;n.tongue.rotation.x=-.5*Math.min(1,Math.abs(t.speed)/25)+Math.sin(s*17)*.2,n.tongue.rotation.z=Math.sin(s*11)*.4;const r=n.scarf.geometry.attributes.position,a=.04+Math.min(1,Math.abs(t.speed)/25)*.06;(o=n.scarf.userData).b||(o.b=r.array.slice());for(let c=0;c<r.count;c++){const l=n.scarf.userData.b[c*3+2];r.setY(c,n.scarf.userData.b[c*3+1]+Math.sin(l*11+s*19)*a*-l*2+-l*(.1+a*3))}r.needsUpdate=!0}function E2(){ho();const n=new Ht,t="#9a5a2c";return n.add(be,t,0,.26,0,.5,0,0,.13,.22,.15),n.ball(0,.5,.13,.12,t),n.ball(0,.28,.1,.1,"#f6dfbf"),n.ball(.05,.53,.23,.02,"#111").ball(-.05,.53,.23,.02,"#111").ball(0,.49,.25,.015,"#111"),n.add(Ii,t,.06,.62,.1,0,0,0,.03,.1,.03).add(Ii,t,-.06,.62,.1,0,0,0,.03,.1,.03),n.add(be,"#b9743d",0,.45,-.24,-.2,0,0,.1,.32,.12).add(be,"#b9743d",0,.74,-.24,.5,0,0,.1,.12,.16),n.ball(0,.33,.24,.055,"#7d5526"),n.mesh(mi)}function uo(n=!0,t=1,e=14){ho();const i=new Ht,s=n?"#ffc21a":"#fff3d6";i.beam([-.42*t,0,0],[.42*t,0,0],.13*t,s,!1,Math.min(10,e));for(const r of[-1,1])for(const a of[-1,1])i.add(new Pe(.17*t,e,Math.round(e*.7)),s,r*.47*t,a*.12*t,0);return i.mesh(Di)}function w2(n,t=0){ho();const e=new Ht,i=t===1,s=t===2;if(e.box(0,.38,0,1.85,.62,4.4,n),e.box(0,.32,2.2,1.8,.28,.2,"#c9ccd1").box(0,.32,-2.2,1.8,.28,.2,"#c9ccd1"),i){e.box(0,1,.35,1.7,.68,1.6,"#24313c"),e.box(0,1.66,.35,1.6,.07,1.5,n);for(const r of[-1,1])e.box(r*.87,1,-1.35,.1,.3,1.7,n);e.box(0,1,-2.15,1.8,.3,.1,n)}else{const r=s?3.5:2.3,a=s?-.3:-.25;e.add(new ue(.8,1,1,4).rotateY(Math.PI/4),"#24313c",0,s?1.45:1.3,a,0,0,0,1.22,s?.95:.66,r*.72),e.box(0,s?1.9:1.6,a,1.36,.07,r*.74,n)}for(const r of[-.86,.86])for(const a of[-1.4,1.4])e.add(new ue(.36,.36,.26,14),"#1b1b1e",r,.36,a,0,0,Math.PI/2),e.add(new ue(.19,.19,.28,10),"#b9bec6",r,.36,a,0,0,Math.PI/2);for(const r of[-1,1])e.box(r*.65,.66,2.21,.36,.16,.06,"#fff7d8",0,!0),e.box(r*.68,.7,-2.21,.3,.14,.06,"#ff3024",0,!0);return e.mesh(Di,Zn)}const il=33,sl=47,Jn=(n,t,e)=>Math.max(t,Math.min(e,n));class T2{constructor(t){this.t=t,this.r=1.05,this.out={},this.reset(0,0,0),this.meter=50}reset(t,e,i,s){const r=this.t.surface(t,e,s??1e9);Object.assign(this,{x:t,z:e,y:r.h,a:i,vx:0,vz:0,vy:0,speed:0,lat:0,steer:0,drift:0,charge:0,boost:0,air:!1,airT:0,spin:0,shield:0,road:!0,way:-1,pitch:0,roll:0,events:[]})}hit(t=1.1){return this.shield>0||this.spin>0?!1:(this.spin=t,this.vx*=.35,this.vz*=.35,this.drift=0,this.boost=0,!0)}step(t,e){const i=this.t,s=this.events;let r=Math.sin(this.a),a=Math.cos(this.a),o=this.vx*r+this.vz*a,c=this.vx*a-this.vz*r;this.spin=Math.max(0,this.spin-t),this.shield=Math.max(0,this.shield-t),this.boost=Math.max(0,this.boost-t);const l=this.spin?0:e.gas,f=this.spin?0:e.brake,h=this.spin?0:Jn(e.steer,-1,1);this.steer+=(h-this.steer)*Math.min(1,t*11),this.zooming=!1,e.zoom&&this.meter>0&&!this.spin&&l>=0&&(this.zooming=!0,this.meter=Math.max(0,this.meter-27*t),this.boost=Math.max(this.boost,.12));const u=this.boost>0,d=!this.road&&!u,p=(u?sl:d?il*.62:il)*(this.help||1);if(!this.air){if(l>0||u){const T=u?1:l;o+=(u?40:21)*T*Math.max(-.6,1-o/(p*Math.max(.3,T)))*t,o>p&&(o-=(o-p)*1.6*t)}else o-=Math.sign(o)*Math.min(Math.abs(o),(d?11:5.5)*t);if(f>0&&(o=o>.5?o-42*f*t:Math.max(-11,o-17*f*t)),o-=Jn(this.slope||0,-.35,.35)*9*t,e.drift&&!this.drift&&Math.abs(h)>.25&&o>11&&(this.drift=Math.sign(h),this.charge=0,this.vy=2.6,this.air=!0,this.hop=!0,s.push("hop")),this.drift)if(!e.drift||o<7){if(this.charge>.75){const T=this.charge>1.7;this.boost=T?1.15:.6,this.meter=Math.min(100,this.meter+(T?14:7)),s.push(T?"turbo2":"turbo")}this.drift=0,this.charge=0}else{const T=this.charge;this.charge+=t*(.65+.55*Math.max(0,h*this.drift)),(T<.75&&this.charge>=.75||T<1.7&&this.charge>=1.7)&&s.push("charge")}}const v=Math.abs(o),g=Math.min(1,v/7)*(2.35-1.05*Math.min(1,v/sl))*(o<-.5?-1:1),m=this.drift?(this.drift*1.18+h*.92)*Math.min(1,v/12):this.steer*g;this.a+=m*t*(this.air&&!this.hop?.45:1);const _=this.drift?3:d?5.5:10.5;if(c*=Math.exp(-(this.air?.6:_)*t),this.lat=c,this.speed=o,this.vx=r*o+a*c,this.vz=a*o-r*c,!this.air){const T=this.drift?2.4:9.5;r=Math.sin(this.a),a=Math.cos(this.a);const R=this.vx*r+this.vz*a,D=this.vx*a-this.vz*r,O=Math.hypot(R,D),K=Math.exp(-T*t),W=D*K,k=Math.sign(R||1)*Math.sqrt(Math.max(0,O*O-W*W));this.vx=r*k+a*W,this.vz=a*k-r*W}this.x+=this.vx*t,this.z+=this.vz*t;const S=40;this.edge=!1;for(const[T,R,D,O]of[["x","vx",i.x0+S,i.x1-S],["z","vz",i.z0+S,i.z1-S]])this[T]<D&&(this[T]=D,this[R]=Math.abs(this[R])*.5,this.edge=!0),this[T]>O&&(this[T]=O,this[R]=-Math.abs(this[R])*.5,this.edge=!0);const y=i.collide(this,this.r,this.y);if(y){const T=this.vx*y.nx+this.vz*y.nz;if(T<0){const R=T<-9?.82:.965;this.vx=(this.vx-y.nx*T*1.32)*R,this.vz=(this.vz-y.nz*T*1.32)*R,T<-5&&(s.push("bump"),this.impact=Math.min(1,-T/25),T<-13&&(this.drift=0,this.charge=0))}}const L=i.surface(this.x,this.z,this.y+.5,this.out),N=this.y;if(this.road=L.road,L.way>=0&&(this.way=L.way),this.deck=L.deck,this.air)this.vy-=24*t,this.y+=this.vy*t,this.airT+=t,this.y<=L.h&&(this.y=L.h,this.air=!1,!this.hop&&this.airT>.35&&(s.push("land"),this.airT>.75&&(this.meter=Math.min(100,this.meter+12),s.push("bigair"))),this.lastAir=this.airT,this.airT=0,this.hop=!1,this.vy=0);else{const T=(L.h-N)/t;this.y+this.vy*t-12*t*t-L.h>(this.vy>3.6?.02:.3)?(this.air=!0,this.airT=0,this.y=Math.max(L.h,N+this.vy*t),this.vy>5&&s.push("jump")):(this.y=L.h,this.vy+=(Jn(T,-14,12)-this.vy)*Math.min(1,t*22))}r=Math.sin(this.a),a=Math.cos(this.a);const H=(T,R)=>{const D=i.surface(this.x+T,this.z+R,this.y+.5,{}).h;return Math.abs(D-this.y)>.75?this.y:D},G=H(r,a),w=H(-r,-a),E=H(a*.7,-r*.7),x=H(-a*.7,r*.7);this.slope=this.air?0:(G-w)/2;const M=Math.min(1,t*(this.air?2:12));this.pitch+=((this.air?Jn(-this.vy*.03,-.25,.3):-Math.atan2(Jn(G-w,-1.6,1.6),2))-this.pitch)*M,this.roll+=((this.air?0:Math.atan2(Jn(E-x,-1,1),1.4))-this.roll)*M}}function A2(n,t=24,e=il){const i=n.length,s=n.map((r,a)=>{const o=n[(a+i-2)%i],c=n[(a+2)%i],l=Math.atan2(r.x-o.x,r.z-o.z),f=Math.atan2(c.x-r.x,c.z-r.z);let h=Math.abs(f-l);h>Math.PI&&(h=2*Math.PI-h);const u=h/(Math.hypot(c.x-r.x,c.z-r.z)||1);return Math.min(e,Math.max(9,Math.sqrt(t/Math.max(u,1e-4))))});for(let r=0;r<2;r++)for(let a=i-1;a>=0;a--){const o=(a+1)%i,c=Math.hypot(n[o].x-n[a].x,n[o].z-n[a].z);s[a]=Math.min(s[a],Math.sqrt(s[o]**2+40*c))}return s}class R2{constructor(t,e,i,s,r,a){Object.assign(this,{t,P:e,V:i,id:s,skill:a,s:0,lap:0,lane:r,want:r,v:0,spin:0,boost:0,item:0,shield:0,x:0,z:0,y:0,a:0,steer:0,think:Math.random()*3,wob:Math.random()*9}),this.n=e.length}get prog(){return this.lap*this.n+this.s}at(t,e=0){const i=this.n,s=Math.floor(t),r=t-s,a=this.P[(s%i+i)%i],o=this.P[((s+1)%i+i)%i],c=this.P[((s+2)%i+i)%i],l=Math.hypot(o.x-a.x,o.z-a.z)||1,f=Math.atan2(o.x-a.x,o.z-a.z);let u=Math.atan2(c.x-o.x,c.z-o.z)-f;u>Math.PI&&(u-=2*Math.PI),u<-Math.PI&&(u+=2*Math.PI);const d=f+u*r;return{x:a.x+(o.x-a.x)*r+Math.cos(d)*e,z:a.z+(o.z-a.z)*r-Math.sin(d)*e,y:a.y+(o.y-a.y)*r,h:d,l,bend:u}}hit(t=1.3){return this.spin>0||this.shield>0?!1:(this.spin=t,!0)}step(t,e,i){this.spin=Math.max(0,this.spin-t),this.boost=Math.max(0,this.boost-t),this.shield=Math.max(0,this.shield-t),this.think-=t;const s=(this.prog-e)*4,r=Jn(1-s/900,.84,1.13);let a=i?this.V[Math.floor(this.s)%this.n]*this.skill*r:0;this.boost>0&&(a=Math.max(a,40)),this.spin>0&&(a=3),this.v+=Jn(a-this.v,-40*t,17*t);const o=this.at(this.s);this.s+=this.v*t/o.l,this.s>=this.n&&(this.s-=this.n,this.lap++),this.s<0&&(this.s+=this.n,this.lap--),this.think<=0&&(this.think=1.5+Math.random()*3,this.want=(Math.random()-.5)*5),this.lane+=Jn(this.want-this.lane,-2.2*t,2.2*t);const c=this.at(this.s,this.lane),l=this.t.surface(c.x,c.z,c.y+1.6,{}).h;let f=c.h-this.a;for(;f>Math.PI;)f-=2*Math.PI;for(;f<-Math.PI;)f+=2*Math.PI;this.x=c.x,this.z=c.z,this.y+=(l-this.y)*Math.min(1,t*14),Math.abs(l-this.y)>3&&(this.y=l),this.steer+=(Jn(f*4+c.bend*2.5,-1,1)-this.steer)*Math.min(1,t*8),this.a+=f*Math.min(1,t*9),this.speed=this.v}}const _u=[{id:"high",name:"High Street Home Run",icon:"🏡",laps:3,start:[-309,-96],blurb:"Off the line on High Street, along Main, down Mill and home up Neal.",pts:[[-298,-124],[4,-66],[-23,137],[-169,46],[-350,-14]]},{id:"mill",name:"Mill Street Dash",icon:"🏘️",laps:3,blurb:"Past the Del Oro, down to Lola’s corner and back by the Holbrooke.",pts:[[2,-30],[-23,137],[-146,290],[-232,226],[-143,-77]]},{id:"freeway",name:"Golden Center Zoomies",icon:"🛣️",laps:1,blurb:"Flat-out down the freeway, then home along Auburn Street.",pts:[[79,-71],[341,-110],[230,100],[107,260],[-125,500],[-262,684],[-393,1268],[85,1788],[263,2032],[377,1965],[81,1053],[105,224]]},{id:"mine",name:"Gold Rush Run",icon:"⛏️",laps:1,blurb:"Up the hill to Empire Mine, then plunge back down Colfax Highway.",pts:[[113,351],[81,1053],[978,1160],[1363,1211],[1315,945],[1137,831],[759,476],[737,313],[153,230]]},{id:"fair",name:"Fairgrounds Fling",icon:"🎡",laps:1,blurb:"Out past the pines, round the fairgrounds and over the Brighton bridge.",pts:[[-299,609],[-591,1035],[-800,1175],[-1269,1533],[-1330,1290],[-1150,1130],[-1103,983],[-900,640],[-523,466],[-433,516]]}],Gi={puff:0,star:1,heart:2,note:3,flower:4,paw:5,paper:6,ball:7};function C2(){const n=Bn(Ln(256,128,t=>{const e=(s,r)=>{t.save(),t.translate(s%4*64+32,(s>>2)*64+32),t.fillStyle="#fff",r(),t.restore()},i=(s,r,a,o=a)=>{t.beginPath(),t.ellipse(s,r,a,o,0,0,7),t.fill()};e(1,()=>{t.beginPath();for(let s=0;s<10;s++){const r=s*Math.PI/5-Math.PI/2,a=s%2?12:27;t.lineTo(Math.cos(r)*a,Math.sin(r)*a)}t.fill()}),e(2,()=>{t.beginPath(),t.moveTo(0,24),t.bezierCurveTo(-42,-6,-20,-34,0,-12),t.bezierCurveTo(20,-34,42,-6,0,24),t.fill()}),e(3,()=>{i(-12,16,9,7),i(14,11,9,7),t.fillRect(-7,-20,5,36),t.fillRect(18,-24,5,36),t.beginPath(),t.moveTo(-7,-20),t.lineTo(23,-26),t.lineTo(23,-15),t.lineTo(-7,-9),t.fill()}),e(4,()=>{for(let s=0;s<6;s++){const r=s*1.047;i(Math.cos(r)*14,Math.sin(r)*14,10)}t.fillStyle="#777",i(0,0,8)}),e(5,()=>{i(0,10,14,12);for(const[s,r]of[[-18,-4],[-7,-16],[7,-16],[18,-4]])i(s,r,6,8)}),e(6,()=>t.fillRect(-18,-12,36,24)),e(7,()=>{i(0,0,25),t.fillStyle="#222",i(0,0,8);for(let s=0;s<5;s++){const r=s*1.2566-1.57;i(Math.cos(r)*20,Math.sin(r)*20,5)}})}),!1);return n.flipY=!1,n}class P2{constructor(t,e=420){this.n=e,this.i=0,this.alive=0,this.p=new Float32Array(e*3).fill(-9999),this.c=new Float32Array(e*4),this.s=new Float32Array(e),this.k=new Float32Array(e*2),this.d=Array.from({length:e},()=>({life:0}));const i=this.g=new Ie;i.setAttribute("position",new Re(this.p,3)),i.setAttribute("col",new Re(this.c,4)),i.setAttribute("size",new Re(this.s,1)),i.setAttribute("kind",new Re(this.k,2));const s=new kn({transparent:!0,depthWrite:!1,uniforms:{h:{value:800},t:{value:C2()}},vertexShader:"attribute vec4 col; attribute float size; attribute vec2 kind; varying vec4 v; varying vec4 r; uniform float h; void main(){ v=col; r=vec4(floor(mod(kind.x,4.)),floor(kind.x/4.),cos(kind.y),sin(kind.y)); vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(180.,size*h/-q.z); }",fragmentShader:"varying vec4 v; varying vec4 r; uniform sampler2D t; void main(){ vec2 q=gl_PointCoord-.5; if(r.x+r.y<.5){ gl_FragColor=vec4(v.rgb,v.a*smoothstep(.5,.12,length(q))); return; } q=vec2(q.x*r.z-q.y*r.w,q.x*r.w+q.y*r.z); if(max(abs(q.x),abs(q.y))>.49) discard; vec4 c=texture2D(t,(floor(r.xy+.5)+q+.5)/vec2(4.,2.)); if(c.a<.05) discard; gl_FragColor=vec4(v.rgb*c.rgb,min(1.,v.a*1.6)*c.a); }"});this.m=s;const r=this.o=new Yh(i,s);r.frustumCulled=!1,t.add(r)}add(t,e,i,s,r,a,o,c,l,f,h,u=.6,d=1.5,p=0,v=0,g=0){const m=this.i=(this.i+1)%this.n;Object.assign(this.d[m],{life:c,max:c,vx:s,vy:r,vz:a,size:o,a:u,grow:d,grav:p,spin:g}),this.p[m*3]=t,this.p[m*3+1]=e,this.p[m*3+2]=i,this.c[m*4]=l,this.c[m*4+1]=f,this.c[m*4+2]=h,this.c[m*4+3]=u,this.s[m]=o,this.k[m*2]=v,this.k[m*2+1]=g?Math.random()*6:(Math.random()-.5)*.5,this.alive=1}update(t){if(!this.alive){this.o.visible=!1;return}this.o.visible=!0,this.alive=0;for(let e=0;e<this.n;e++){const i=this.d[e];if(i.life<=0)continue;if(this.alive++,i.life-=t,i.life<=0){this.p[e*3+1]=-9999;continue}i.vy-=i.grav*t,this.p[e*3]+=i.vx*t,this.p[e*3+1]+=i.vy*t,this.p[e*3+2]+=i.vz*t;const s=i.life/i.max;this.c[e*4+3]=i.a*s,this.s[e]=i.size*(1+(1-s)*i.grow),this.k[e*2+1]+=i.spin*t}for(const e of["position","col","size","kind"])this.g.attributes[e].needsUpdate=!0}}class I2{constructor(t,e=34){const i=Bn(Ln(128,128,r=>{r.fillStyle="#fff",r.beginPath(),r.ellipse(64,84,27,22,0,0,7),r.fill();for(const[a,o]of[[26,54],[49,30],[79,30],[102,54]])r.beginPath(),r.ellipse(a,o,11,15,0,0,7),r.fill()}),!1),s=new $n(2.3,3.6).rotateX(-Math.PI/2).rotateY(Math.PI);this.n=e,this.m=new Oi(s,new rn({map:i,transparent:!0,depthWrite:!1,color:16777215,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-6,fog:!1}),e),this.m.frustumCulled=!1,this.m.visible=!1,t.add(this.m),this.o=new ke,this.c=new Wt;for(let r=0;r<e;r++)this.m.setColorAt(r,this.c)}show(t,e,i,s,r,a="#ff5fa2"){this.on=!0;const o=t.length,c=this.o;let l=0;for(let f=2;l<this.n&&f<60;f+=2){let h=e+f;if(i)h%=o;else if(h>=o-1)break;const u=t[h],d=t[i?(h+1)%o:h+1],p=Math.atan2(d.x-u.x,d.z-u.z),v=l%2?.65:-.65,g=u.x+Math.cos(p)*v,m=u.z-Math.sin(p)*v,_=1+.25*Math.max(0,Math.sin(s*7-l*.55)),S=r.surface(g,m,u.y+1.6,{}).h,y=Math.hypot(d.x-u.x,d.z-u.z)||1;c.position.set(g,S+.13,m),c.rotation.set(-Math.atan2(d.y-u.y,y),p,0,"YXZ"),c.scale.setScalar(_),c.updateMatrix(),this.m.setMatrixAt(l,c.matrix),this.m.setColorAt(l,this.c.set(a)),l++}this.m.count=l,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}hide(){this.on=this.m.visible=!1}}class L2{constructor(t,e=500){this.n=e,this.i=0,this.p=new Float32Array(e*18);const i=this.g=new Ie;i.setAttribute("position",new Re(this.p,3));const s=new se(i,new rn({color:1709336,transparent:!0,opacity:.45,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-4,side:nn}));s.frustumCulled=!1,t.add(s),this.last={}}lift(){this.last={}}mark(t,e,i,s,r){const o=Math.cos(r)*.13,c=-Math.sin(r)*.13,l=[e+o,i,s+c],f=[e-o,i,s-c],h=this.last[t];if(this.last[t]=[l,f],!h||Math.hypot(h[0][0]-l[0],h[0][2]-l[2])>4)return;const u=this.i=(this.i+1)%this.n;this.p.set([...h[0],...h[1],...l,...h[1],...f,...l],u*18),this.g.attributes.position.needsUpdate=!0}}class D2{constructor(t,e=1600){const i=new Float32Array(e*3);for(let r=0;r<e*3;r++)i[r]=Math.random()*60;const s=new Ie;s.setAttribute("position",new Re(i,3)),this.u={c:{value:new J},t:{value:0},h:{value:800}},this.o=new Yh(s,new kn({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"uniform vec3 c; uniform float t,h; void main(){ vec3 p=position; p.y-=t*3.2; p.x+=sin(t*.8+position.z)*1.2+t*.7; p=mod(p-c,60.)-30.+c; vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(16.,h*.075/-q.z); }",fragmentShader:"void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,1.,1.,.85*smoothstep(.5,.1,d)); }"})),this.o.frustumCulled=!1,t.add(this.o)}}class U2{constructor(t,e,i=44){this.n=i,this.pts=[],this.p=new Float32Array(i*12),this.c=new Float32Array(i*12),this.col=new Wt(e);const s=this.g=new Ie,r=[];for(let a=0;a+1<i;a++)for(const o of[0,2]){const c=a*4+o;r.push(c,c+1,c+4,c+1,c+5,c+4)}s.setAttribute("position",new Re(this.p,3)),s.setAttribute("color",new Re(this.c,3)),s.setIndex(r),this.m=new se(s,new rn({vertexColors:!0,transparent:!0,opacity:.8,blending:fc,depthWrite:!1,side:nn,fog:!1})),this.m.frustumCulled=!1,t.add(this.m)}update(t,e,i,s){const r=this.pts;if(this.m.visible=s,!s){r.length=0;return}r[0]&&Math.hypot(t-r[0][0],i-r[0][2])>9&&(r.length=0);const a=r[0];(!a||Math.hypot(t-a[0],i-a[2])>.8)&&(r.unshift([t,e,i]),r.length>this.n-1&&r.pop());const o=f=>f?r[Math.min(f-1,r.length-1)]:[t,e,i];let c=.2,l=0;for(let f=0;f<this.n;f++){const h=o(f),u=o(f+1),d=h[0]-u[0],p=h[2]-u[2],v=Math.hypot(d,p),g=(1-f/this.n)**1.5*.75;v>.05&&(c=p/v*.2,l=-d/v*.2),this.p.set([h[0],h[1]+.12,h[2],h[0],h[1]+.85,h[2],h[0]-c,h[1]+.13,h[2]-l,h[0]+c,h[1]+.13,h[2]+l],f*12);for(let m=0;m<4;m++){const _=m?g:g*.35;this.c.set([this.col.r*_,this.col.g*_,this.col.b*_],f*12+m*3)}}this.g.attributes.position.needsUpdate=this.g.attributes.color.needsUpdate=!0}}const vh=["#fff3e0","#e98b3a","#8a5a3a","#4a4038","#ff9ecb","#c9c4bd","#d8a868","#9fc6ff"];let nc,ic;function N2(n,t=5){if(!nc){const a=new Ht,o=new Pe(1,9,7),c="#ffffff";a.add(o,c,0,.5,0,0,0,0,.34,.5,.3),a.add(o,c,0,1.12,0,0,0,0,.36,.33,.32);for(const l of[-1,1])a.add(new bn(.12,.26,5),c,l*.2,1.47,0,0,0,-l*.25),a.add(new Pe(1,6,4),c,l*.38,.85,.05,0,0,l*.6,.08,.26,.08),a.add(new Pe(1,6,4),"#15100e",l*.13,1.17,.3,0,0,0,.045,.07,.03);a.add(new Pe(1,5,4),"#15100e",0,1.07,.34,0,0,0,.045,.035,.03),nc=Pn(a.parts),ic=new ln({vertexColors:!0}),ic.onBeforeCompile=l=>{l.uniforms.uT=yi.time,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>","vec3 transformed=position; float f=uT*(6.+mod(float(gl_InstanceID)*1.7,3.))+float(gl_InstanceID)*2.1, j=abs(sin(f)); transformed.y*=.88+.16*j; transformed.y+=j*.38; transformed.x+=sin(f*.5)*.1*position.y;")}}const e=new Oi(nc,ic,n.length),i=new ke,s=new Wt,r=In(t);return n.forEach((a,o)=>{i.position.set(a.x,a.y,a.z),i.rotation.y=a.a+(r()-.5)*.5,i.scale.setScalar(.75+r()*.5),i.updateMatrix(),e.setMatrixAt(o,i.matrix),e.setColorAt(o,s.set(vh[r()*vh.length|0]))}),e.computeBoundingSphere(),e.boundingSphere.radius+=2,e}class z2{constructor(t,e,i,s,r){this.list=[[70,-150,58,["#e23b3b","#fff4dc"]],[-150,-120,80,["#ff8fc4","#ffe066"]],[130,90,95,["#3f8fd9","#fff4dc"]]].map(([a,o,c,[l,f]],h)=>{const u=new Ht;for(let p=0;p<12;p++)u.add(new Pe(6,2,12,p*Math.PI/6,Math.PI/6),p%2?l:f,0,0,0,0,0,0,1,1.12,1);u.cyl(0,-8.2,0,1.1,2.6,2.4,l,12);for(const[p,v]of[[1,1],[1,-1],[-1,1],[-1,-1]])u.beam([p*.8,-8,v*.8],[p*.7,-10.4,v*.7],.05,"#6b4a30",!1,4);u.box(0,-11.8,0,1.8,1.4,1.8,"#a8743f"),u.ball(0,-9.9,0,.55,"#fffdf6");for(const p of[-1,1])u.ball(p*.4,-9.45,0,.2,"#fffdf6"),u.ball(p*.2,-9.85,.48,.09,"#1c1416"),u.ball(p*.2,-9.85,-.48,.09,"#1c1416");const d=u.mesh(e);return d.children[0].castShadow=!1,t.add(d),{m:d,x:i+a,z:s+o,y:r+c,n:h}})}update(t){for(const e of this.list)e.m.position.set(e.x+Math.sin(t*.021+e.n*2)*45,e.y+Math.sin(t*.35+e.n)*2.2,e.z+Math.cos(t*.017+e.n)*45),e.m.rotation.y=t*.06+e.n}}function O2(n){const t=new _e,e=new Ht,i=[[0,1.35,"#ffc93c"],[-3.1,.85,"#d5dbe2"],[3.1,.5,"#d98a4a"]];for(const[s,r,a]of i)e.box(s,-1,0,3,r+1,3.8,"#fff4dc"),e.box(s,r-.14,0,3.12,.16,3.92,a);return t.add(e.mesh(n)),i.forEach(([s,r,a],o)=>{const c=Xr(String(o+1),.9,r>.6?.62:.36,{bg:"#fff4dc",fg:o?"#7a5a3a":"#e23b3b",border:!1,font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900,glow:.4});c.position.set(s,(r-.14)/2,1.92),t.add(c)}),{G:t,spots:i.map(([s,r])=>({x:s,y:r+.02}))}}const _h=()=>({steer:0,gas:0,brake:0,drift:!1,zoom:!1}),kl=[_h(),_h()],Qa=new Set,to=[new Set,new Set],vr=[0,0],bh=[!1,!1],F2=[{},{}];let ae={},Er=!1,bu=!0,wr=/Tesla|QtCar/i.test(navigator.userAgent);const Mh={ArrowLeft:"0l",KeyA:"0l",ArrowRight:"0r",KeyD:"0r",ArrowUp:"0u",KeyW:"0u",ArrowDown:"0d",KeyS:"0d",Space:"0drift",ShiftLeft:"0zoom",ShiftRight:"0zoom",KeyX:"0zoom"},yh={KeyA:"0l",KeyD:"0r",KeyW:"0u",KeyS:"0d",Space:"0drift",ShiftLeft:"0zoom",ArrowLeft:"1l",ArrowRight:"1r",ArrowUp:"1u",ArrowDown:"1d",Slash:"1drift",Period:"1zoom",ShiftRight:"1zoom"},k2={KeyB:["bark",0],KeyE:["bark",0],KeyZ:["bark",0],Comma:["bark",1],KeyR:["reset",0],KeyP:["pause"],Escape:["pause"],KeyM:["mute"]},B2={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",KeyA:"left",KeyD:"right",KeyW:"up",KeyS:"down",Enter:"ok",Space:"ok"},Mu=()=>wr;function H2(n){Er=n,yu()}function G2(n){bu=n}const rl=[];function yu(){Qa.clear(),to.forEach(n=>n.clear()),rl.forEach(n=>n())}function V2(n){ae=n,wr&&document.body.classList.add("touching"),addEventListener("keydown",t=>{var s,r;if(t.metaKey||t.ctrlKey||t.altKey||(/^(Arrow|Space|Slash)/.test(t.code)&&t.preventDefault(),t.repeat))return;Qa.add((Er?yh:Mh)[t.code]);const e=k2[t.code];e&&((s=ae[e[0]])==null||s.call(ae,Er?e[1]:0));const i=B2[t.code];i&&((r=ae.nav)!=null&&r.call(ae,i))&&t.preventDefault()}),addEventListener("keyup",t=>Qa.delete((Er?yh:Mh)[t.code])),addEventListener("blur",yu),addEventListener("pointerdown",t=>{var e;t.pointerType==="touch"&&!wr&&(wr=!0,document.body.classList.add("touching"),(e=ae.touch)==null||e.call(ae))},!0),addEventListener("contextmenu",t=>t.preventDefault())}function W2(n,t){const e=n.querySelector(".stick"),i=e.firstElementChild;let s=null,r=0,a=55;const o=c=>{vr[t]=Math.max(-1,Math.min(1,c)),i.style.setProperty("--x",vr[t]),i.classList.toggle("l",vr[t]<-.25),i.classList.toggle("r",vr[t]>.25)};e.addEventListener("pointerdown",c=>{if(s!==null)return;c.preventDefault(),s=c.pointerId,e.setPointerCapture(s);const l=i.getBoundingClientRect();a=l.width*.27,r=c.clientX>l.left&&c.clientX<l.right&&c.clientY>l.top-30?l.left+l.width/2:c.clientX,o((c.clientX-r)/a)}),e.addEventListener("pointermove",c=>{c.pointerId===s&&o((c.clientX-r)/a)});for(const c of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(c,l=>{l.pointerId===s&&(s=null,o(0))});rl.push(()=>{s=null,o(0)});for(const c of n.querySelectorAll(".pads button")){const l=c.dataset.k,f=()=>{c.classList.remove("on"),to[t].delete(l)};rl.push(f),c.addEventListener("pointerdown",h=>{var u;h.preventDefault(),c.setPointerCapture(h.pointerId),c.classList.add("on"),l==="bark"?(u=ae.bark)==null||u.call(ae,t):to[t].add(l)});for(const h of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(h,f)}}function Su(){var t,e,i;const n=[...((t=navigator.getGamepads)==null?void 0:t.call(navigator))||[]].filter(s=>s&&s.connected);for(let s=0;s<(Er?2:1);s++){const r=d=>Qa.has(s+d),a=to[s];let o=(r("l")?1:0)-(r("r")?1:0)-vr[s],c=r("u")||a.has("gas")?1:0,l=r("d")||a.has("brake")?1:0,f=r("drift")||a.has("drift"),h=r("zoom")||a.has("zoom");bu&&wr&&!bh[s]&&!l&&(c=1);const u=n[s];if(u){const d=_=>{var S,y;return((S=u.buttons[_])==null?void 0:S.pressed)||((y=u.buttons[_])==null?void 0:y.value)>.4},p=u.axes[0]||0,v=u.axes[1]||0;u.buttons.some(_=>_.pressed)&&(bh[s]=!0),Math.abs(p)>.14&&(o-=Math.sign(p)*(Math.abs(p)-.14)/.86),d(14)&&(o+=1),d(15)&&(o-=1),c=Math.max(c,((e=u.buttons[7])==null?void 0:e.value)||0,d(0)?1:0),l=Math.max(l,((i=u.buttons[6])==null?void 0:i.value)||0,d(1)?1:0),f||(f=d(5)||d(4)),h||(h=d(2));const g=F2[s],m=(_,S,y)=>{S&&!g[_]&&y(),g[_]=S};m("y",d(3),()=>{var _;return(_=ae.bark)==null?void 0:_.call(ae,s)}),m("st",d(9),()=>{var _;return(_=ae.pause)==null?void 0:_.call(ae)}),m("bk",d(8),()=>{var _;return(_=ae.reset)==null?void 0:_.call(ae,s)}),m("ok",d(0),()=>{var _;return(_=ae.nav)==null?void 0:_.call(ae,"ok")}),m("l",d(14)||p<-.6,()=>{var _;return(_=ae.nav)==null?void 0:_.call(ae,"left")}),m("r",d(15)||p>.6,()=>{var _;return(_=ae.nav)==null?void 0:_.call(ae,"right")}),m("u",d(12)||v<-.6,()=>{var _;return(_=ae.nav)==null?void 0:_.call(ae,"up")}),m("d",d(13)||v>.6,()=>{var _;return(_=ae.nav)==null?void 0:_.call(ae,"down")})}Object.assign(kl[s],{steer:Math.max(-1,Math.min(1,o)),gas:c,brake:l,drift:f,zoom:h})}}const ms=[{name:"Fastest",ratio:.75,shadow:0,reach:.34,near:60,fur:1},{name:"Low",ratio:1,shadow:0,reach:.5,near:80,fur:1},{name:"Medium",ratio:1,shadow:1024,reach:.8,near:110,fur:14},{name:"High",ratio:2,shadow:2048,reach:1,near:130,fur:24}];function X2(n="",t=""){return/Tesla|QtCar/i.test(n)?/AMD|Radeon|ATI/i.test(t)?2:1:/SwiftShader|llvmpipe|Software/i.test(t)?0:/Android|iPhone|iPad|Mobile/i.test(n)||/Intel|Mali|Adreno/i.test(t)?2:3}const al=(n,t)=>t>1&&n<3?Math.max(0,n-1):n,ur=[1,.85,.72];class Eu{constructor(t,e=1){this.tier=t,this.scale=ur.includes(e)?e:1,this.skip=1,this.before=0,this.flat=0,this.from=null,this.done=!1}feed(t){if(this.done||this.skip-- >0)return!1;if(this.before&&t<this.before*1.06){if(++this.flat>=2)return Object.assign(this,this.from),this.done=!0}else this.flat=0,this.from=null;const e=ur.indexOf(this.scale),i=e===ur.length-1;return this.before=0,t>=(i?40:55)||i&&this.tier===0?(this.flat=0,this.from=null,!1):(this.from||(this.from={tier:this.tier,scale:this.scale}),this.before=t,this.skip=1,i?(this.tier--,this.scale=ur[1]):this.scale=ur[e+1],!0)}}let Qt,rs,Ga,Li,Pi,Bl=localStorage.getItem("bk-mute")==="1",Va="day",Wa;const Fi=()=>Bl;function po(n){Bl=n,localStorage.setItem("bk-mute",n?"1":"0"),rs&&rs.gain.setTargetAtTime(n?0:.8,Qt.currentTime,.05)}function wu(n){Qt&&(n?Qt.suspend():Qt.resume())}function Br(){if(Qt){Qt.resume();return}const n=window.AudioContext||window.webkitAudioContext;if(!n)return;Qt=new n,rs=Qt.createGain(),rs.gain.value=Bl?0:.8;const t=Qt.createDynamicsCompressor();rs.connect(t).connect(Qt.destination),Ga=Qt.createGain(),Ga.gain.value=.5,Ga.connect(rs),Li=Qt.createGain(),Li.gain.value=.7,Li.connect(rs),Wa=Qt.createBuffer(1,Qt.sampleRate,Qt.sampleRate);const e=Wa.getChannelData(0);for(let h=0;h<e.length;h++)e[h]=Math.random()*2-1;const i=Qt.createBiquadFilter();i.type="lowpass",i.frequency.value=500;const s=Qt.createGain();s.gain.value=0,i.connect(s).connect(Li);const r=Qt.createOscillator(),a=Qt.createOscillator();r.type="sawtooth",a.type="square";const o=Qt.createGain();o.gain.value=.5,r.connect(i),a.connect(o).connect(i),r.start(),a.start();const c=Qt.createBufferSource();c.buffer=Wa,c.loop=!0;const l=Qt.createBiquadFilter();l.type="bandpass",l.frequency.value=1500,l.Q.value=1.4;const f=Qt.createGain();f.gain.value=0,c.connect(l).connect(f).connect(Li),c.start(),Pi={a:r,b:a,f:i,g:s,ng:f,nf:l},Ru()}function Tu(n,t,e,i,s){if(!Pi)return;const r=Qt.currentTime,a=Math.abs(n),o=46+a*3.1+a%11*3.2;Pi.a.frequency.setTargetAtTime(o,r,.05),Pi.b.frequency.setTargetAtTime(o*.5,r,.05),Pi.f.frequency.setTargetAtTime(260+a*24+t*340,r,.08),Pi.g.gain.setTargetAtTime(i?.085+t*.05:0,r,.08),Pi.nf.frequency.setTargetAtTime(e?1900:420,r,.05),Pi.ng.gain.setTargetAtTime(i?e?.16:s?Math.min(.2,a*.009):Math.min(.05,a*.0012):0,r,.06)}function Te(n,t,e,i="sine",s=.3,r=0,a=Li){if(!Qt)return;const o=Qt.currentTime+r,c=Qt.createOscillator(),l=Qt.createGain();c.type=i,c.frequency.setValueAtTime(n,o),c.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+e),l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(s,o+.008),l.gain.exponentialRampToValueAtTime(.001,o+e),c.connect(l).connect(a),c.start(o),c.stop(o+e+.02)}function Xa(n,t,e,i=0,s="bandpass",r=Li,a){if(!Qt)return;const o=Qt.currentTime+i,c=Qt.createBufferSource(),l=Qt.createBiquadFilter(),f=Qt.createGain();c.buffer=Wa,l.type=s,l.frequency.value=t,f.gain.setValueAtTime(e,o),f.gain.exponentialRampToValueAtTime(.001,o+n),c.connect(l).connect(f).connect(r),c.start(o,Math.random()*.5),c.stop(o+n+.02)}function Au(n=!1,t=1){if(Qt)for(let e=0;e<(n?3:2);e++){const i=Qt.currentTime+e*.17,s=Qt.createOscillator(),r=Qt.createGain(),a=t*(n?.72:1)*(1-e*.06);s.type="sawtooth",s.frequency.setValueAtTime(330*a,i),s.frequency.exponentialRampToValueAtTime(760*a,i+.035),s.frequency.exponentialRampToValueAtTime(250*a,i+.13),r.gain.setValueAtTime(0,i),r.gain.linearRampToValueAtTime(n?.75:.5,i+.012),r.gain.exponentialRampToValueAtTime(.001,i+.15);for(const[o,c]of[[950*a,4],[1900*a,6]]){const l=Qt.createBiquadFilter();l.type="bandpass",l.frequency.value=o,l.Q.value=c,s.connect(l).connect(r)}r.connect(Li),s.start(i),s.stop(i+.17),Xa(.07,1300,.22,e*.17)}}function Hr(n,t=!1){if(n==="tiger"){for(let e=0;e<9;e++)Te(74,52,.06,"sawtooth",.16,e*.055);return Te(620,900,.16,"triangle",.16,.5),Te(900,480,.28,"triangle",.16,.64)}if(n==="lola")return[0,4,7,11,12,16].forEach((e,i)=>Te(523*2**(e/12),525*2**(e/12),.16,"square",.1,i*.08));if(n==="indigo"){for(const e of[523,1370,2210,3170])Te(e,e*.985,.7,"triangle",.13);return Te(784,780,.4,"triangle",.12,.2)}if(n==="dan")return Te(430,470,.42,"triangle",.32),Te(500,1120,.34,"triangle",.34,.44);if(n==="asa"){for(let e=0;e<12;e++)Te(2350+e%2*260,2350+e%2*260,.04,"square",.07,e*.032+(e>3?.1:0));return}Au(t)}const fe={treat:n=>Te(660*2**(n%8/12*2),990*2**(n%8/12*2),.11,"triangle",.22),gold:()=>[0,4,7,12,16].forEach((n,t)=>Te(523*2**(n/12),523*2**(n/12),.3,"triangle",.22,t*.07)),item:()=>[0,7,12].forEach((n,t)=>Te(440*2**(n/12),440*2**(n/12),.16,"square",.09,t*.06)),bump:n=>{Te(150,50,.18,"sine",.55*n+.1),Xa(.14,700,.4*n)},hop:()=>Te(240,420,.1,"sine",.16),charge:()=>Te(880,1320,.12,"triangle",.16),turbo:()=>{Xa(.6,1100,.4),Te(200,900,.4,"sawtooth",.1)},land:()=>{Te(110,45,.2,"sine",.5),Xa(.12,500,.25)},count:n=>Te(n?880:440,n?880:440,n?.55:.2,"square",.16),honk:()=>{Te(392,392,.22,"square",.08),Te(494,494,.22,"square",.08)},boop:()=>{Te(900,1700,.1,"sine",.25),Te(1500,900,.12,"sine",.2,.09)},spin:()=>Te(900,160,.6,"triangle",.22),ui:()=>Te(620,740,.06,"triangle",.12),bad:()=>Te(260,120,.4,"square",.12),win:()=>[0,4,7,12,7,12,16,19].forEach((n,t)=>Te(392*2**(n/12),392*2**(n/12),.32,"triangle",.25,t*.11))},q2={day:["zoomies",132],sunset:["golden-hour",112],xmas:["cornish-christmas",150]},dr={};let dn=null,eo=1;async function Ru(){if(!Qt||(dn==null?void 0:dn.id)===Va)return;const n=Va,[t,e]=q2[n];try{dr[n]||(dr[n]=fetch(`/bean-kart/audio/${t}.mp3`).then(o=>{if(!o.ok)throw new Error(`${t}: ${o.status}`);return o.arrayBuffer()}).then(o=>new Promise((c,l)=>Qt.decodeAudioData(o,c,l))));const i=await dr[n];if(Va!==n||(dn==null?void 0:dn.id)===n)return;const s=Qt.currentTime;dn&&(dn.g.gain.setTargetAtTime(0,s,.25),dn.s.stop(s+1.5));const r=Qt.createBufferSource(),a=Qt.createGain();r.buffer=i,r.loop=!0,r.loopStart=.5,r.loopEnd=.5+7680/e,r.playbackRate.value=eo,a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(1,s+.15),r.connect(a).connect(Ga),r.start(s,.5),dn={id:n,s:r,g:a}}catch(i){delete dr[n],console.warn("Music did not load",i)}}function Cu(n){Va=n,Ru()}function Hl(n){eo=n?1.07:1,dn&&dn.s.playbackRate.setTargetAtTime(eo,Qt.currentTime,.2)}const Y2=()=>dn&&{id:dn.id,rate:eo,length:dn.s.buffer.duration,ctx:Qt.state},$2=Object.freeze(Object.defineProperty({__proto__:null,bark:Au,engine:Tu,hurry:Hl,isMuted:Fi,play:fe,setMuted:po,setTheme:Cu,shout:Hr,songState:Y2,start:Br,suspend:wu},Symbol.toStringTag,{value:"Module"}));let he=null;const qt=n=>(he==null?void 0:he.el[n])||document.getElementById(n),Sh="/bean-kart/",Yn=(n,t,e)=>Math.max(t,Math.min(e,n)),en=(n,t,e)=>n+(t-n)*e,gs=n=>{for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return n},ol=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,re={get(n,t){try{return JSON.parse(localStorage.getItem("bk-"+n))??t}catch{return t}},set(n,t){try{localStorage.setItem("bk-"+n,JSON.stringify(t))}catch{}}},Gl=(()=>{var n;try{const t=document.createElement("canvas").getContext("webgl"),e=t.getExtension("WEBGL_debug_renderer_info"),i=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER));return(n=t.getExtension("WEBGL_lose_context"))==null||n.loseContext(),i}catch{return""}})(),no=X2(navigator.userAgent,Gl);let ti=re.get("gfx","auto"),Be=ms[no],Tn=null;const $r=n=>ti==="auto"?re.get("tier"+n,al(no,n)):ti,mn=new Kx({canvas:qt("c"),antialias:$r(1)>0,powerPreference:"high-performance"});mn.toneMapping=Ah;mn.shadowMap.enabled=!0;mn.shadowMap.type=Th;mn.setScissorTest(!0);let io=1;const pe=new mp;pe.fog=new Al(16777215,200,1500);const qa=new c0(16777215,8947814,1),Xe=new h0(16777215,3);Xe.castShadow=!0;Xe.shadow.mapSize.set(2048,2048);Object.assign(Xe.shadow.camera,{left:-75,right:75,top:75,bottom:-75,near:10,far:420});Xe.shadow.bias=-6e-4;Xe.shadow.normalBias=.06;pe.add(qa,Xe,Xe.target);const hs=u2(pe);function Pu(){const n=innerWidth,t=innerHeight,e=n>=t;io=Math.min(devicePixelRatio||1,Be.ratio)*(Tn?Tn.scale:1),mn.setPixelRatio(io),mn.setSize(n,t,!1),Ut.forEach((i,s)=>{const r=i.view=Ut.length<2?{x:0,y:0,w:n,h:t}:e?{x:s*n/2,y:0,w:n/2,h:t}:{x:0,y:s*t/2,w:n,h:t/2};i.cam.aspect=r.w/r.h,i.cam.updateProjectionMatrix(),Object.assign(i.el.root.style,{left:r.x+"px",top:r.y+"px",width:r.w+"px",height:r.h+"px"}),i.el.root.style.setProperty("--u",Yn(Math.min(r.w/560,r.h/660),.6,1.4).toFixed(3))}),document.body.classList.toggle("duo",Ut.length>1),document.body.classList.toggle("stacked",Ut.length>1&&!e),document.body.classList.toggle("roomy",Ut.length>1||Math.min(n,t)>=700)}function mo(n){var t;Be=ms[n],hs.u.oct.value=[2,3,4,5][n],Xe.castShadow=Be.shadow>0,Be.shadow&&Xe.shadow.mapSize.x!==Be.shadow&&(Xe.shadow.mapSize.set(Be.shadow,Be.shadow),(t=Xe.shadow.map)==null||t.dispose(),Xe.shadow.map=null),Iu(),Pu()}function Iu(){const n=fo[Zs];pe.fog.near=n.near*Be.reach,pe.fog.far=n.far*Be.reach}let pi,F,Pt,te,Tr,Gs,cl,so,ks=[],Ut=[],It,Ae,ll,fn,ki,fl,Lu,Zs=re.get("theme","day"),At=null,si=!1,_s=!0,ve=0;const An=[-311,-90,2.726],Ui={},sc={},_n={bean:{icon:"🐶",fx:[["paw","#ffffff"],["paw","#ffc93c"]],act:"BARK",cheer:"GOOD DOG!",best:"Best dog in Grass Valley!",still:"Still a very good dog.",text:"Fluffy, fearless and full of zoomies."},lola:{icon:"💖",fx:[["heart","#ff6fb5"],["note","#c79bff"],["star","#7df0c4"]],act:"SING",cheer:"ICONIC!",best:"Number one hit!",still:"Still the best dressed.",text:"Pink electric ride, squishies on the back and K-pop turned all the way up."},asa:{icon:"⚽",fx:[["ball","#ffffff"],["star","#ffd23f"]],act:"WHISTLE",cheer:"GOAAAL!",best:"High score!",still:"Rematch! Rematch!",text:"Soccer, basketball, video games: this buggy has all three."},indigo:{icon:"🌺",fx:[["flower","#ff7fb0"],["flower","#ffd23f"],["flower","#ffffff"]],act:"CLANG",cheer:"DELICIOUS!",best:"100% correct!",still:"Solid working. Needs more salt.",text:"Dinner is in the back of the green pickup, and she has done the maths."},dan:{icon:"🦘",fx:[["star","#ffd23f"],["star","#4fd08a"]],act:"COO-EE",cheer:"TOO EASY!",best:"Bonza! Fair dinkum winner!",still:"No worries, mate.",text:"Tall Aussie, stainless-steel truck, surfboard just in case."},tiger:{icon:"🐯",fx:[["heart","#ff9f43"],["paw","#ffb866"]],act:"PURR",cheer:"PURRFECT!",best:"The cat’s whiskers!",still:"Tiger meant to do that.",text:"Rides a light cycle. Will drool on you. Snuggles available."}},Le=[re.get("who1","bean"),re.get("who2","tiger")].map((n,t)=>_n[n]?n:["bean","tiger"][t]);Le[0]===Le[1]&&(Le[1]=Le[0]==="tiger"?"bean":"tiger");const K2=["speedlines","hud","touch","place","lap","timer","street","map","mph","meter","item","goal","big","toast","wrong","act"];class Ar{constructor(t,e){this.i=t,this.r={},this.S={bark:0,barkCd:0,shake:0,camA:0,camY:0,camD:6,toastT:0},this.kart=new T2(It),this.input=kl[t],this.cam=new zn(62,1,.5,4200),this.setChar(e),this.trail=new I2(pe),this.skids=new L2(pe),this.shield=new se(new Pe(1.75,24,16),new rn({color:16767051,transparent:!0,opacity:.2,depthWrite:!1})),pe.add(this.shield);const i=qt("viewT").content.firstElementChild.cloneNode(!0);qt("views").append(i),this.el={root:i};for(const s of K2)this.el[s]=i.querySelector("."+s);W2(i,t)}setChar(t){var e;this.id!==t&&(this.m&&(this.m.root.visible=!1,(e=this.m.ribbon)==null||e.update(0,0,0,!1)),this.id=t,this.name=Fn[t].name,this.S.face=null,this.m=sc[t]||(sc[t]=gi(t,!0,Math.max(14,ms[$r(1)].fur))),this.m.root.parent||pe.add(this.m.root),this.m.root.visible=!0,he===this&&we(this))}get x(){return this.kart.x}get y(){return this.kart.y}get z(){return this.kart.z}}function we(n){he=n,pi=n.m,F=n.kart,Pt=n.S,te=n.cam,Tr=n.trail,Gs=n.skids,cl=n.shield,so=n.input}function Ne(n){for(const t of Ut)we(t),n(t);we(Ut[0])}function Vl(n){n>1&&!ks[1]&&ks.push(new Ar(1,Le[1])),Ut=ks.slice(0,n),ks.forEach((e,i)=>{e.el.root.hidden=i>=n,e.m.root.visible=i<n,e.shield.visible=!1,e.trail.hide(),e.kart.help=1,e.r={}}),we(Ut[0]),H2(n>1);const t=$r(n);Tn=ti==="auto"?new Eu(t,re.get("scale"+Ut.length,1)):null,Ka=br=0,mo(t)}const Wl=n=>Ut.forEach(t=>{t.el.touch.hidden=!n}),Z2=()=>Mu()||Ut.length>1&&navigator.maxTouchPoints>0,Ya=()=>At.done??At.over,tn=new _e;pe.add(tn);function hl(n){Zs=n,re.set("theme",n);const t=fo[n],e=hs.u;e.top.value.set(t.top),e.mid.value.set(t.mid),e.low.value.set(t.low),e.sunC.value.set(t.sun),e.sun.value.set(...t.dir).normalize(),e.stars.value=t.snow,Xe.color.set(t.sun),Xe.intensity=t.sunI,qa.color.set(t.hemi),qa.groundColor.set(t.ground),qa.intensity=t.hemiI,pe.fog.color.set(t.fog),Iu(),mn.toneMappingExposure=t.exp,yi.snow.value=t.snow,Ae.facadeMats.forEach(i=>{i.emissiveIntensity=t.win}),Ae.paneMat.emissiveIntensity=t.win>.5?.85:0,Ae.lampGlow.color.set(t.win>.5?16768922:16051936),Ae.setBulbs(!!t.snow),Ae.xmasTree.visible=!!t.snow,Ae.mill.festive.visible=!!t.snow,Ae.mill.festive.userData.off=!t.snow,Ae.xmasTree.userData.off=!t.snow,ki.o.visible=!!t.snow,Cu(n)}async function j2(){let n=0;const t=o=>{qt("loadText").textContent=o+"…",n++,qt("bar").firstElementChild.style.width=Math.min(100,n*13)+"%"};t("Fetching the map of Grass Valley");const e=async(o,c)=>{const l=await fetch(Sh+"data/"+o);if(!l.ok)throw new Error(`${o}: ${l.status}`);return l[c]()},[i,s,r,a]=await Promise.all([e("town.json","json"),e("height.bin","arrayBuffer"),e("far.bin","arrayBuffer"),e("trees.bin","arrayBuffer")]);It=new jx(i,new Int16Array(s),new Uint16Array(a)),Ae=await l2(pe,It,Sh+"data/ground.jpg",new Int16Array(r),t,x2),t("Polishing the Del Oro"),await new Promise(o=>setTimeout(o)),ll=d2(It,Ae,pe),Ae.cull(ll.group),t("Painting Mill Street"),await new Promise(o=>setTimeout(o)),Ae.mill=v2(It,Ae),pe.add(Ae.mill.group),Ae.cull(Ae.mill.group),t("Fluffing the dog"),await new Promise(o=>setTimeout(o)),vu($r(1)===2),fl=new z2(pe,Ae.plain,An[0],An[1],It.terrain(An[0],An[1])),fn=new P2(pe),ki=new D2(pe),ks.push(new Ar(0,Le[0])),Vl(1),Lu=J2(),It.ramps=[],hl(fo[Zs]?Zs:"day"),addEventListener("resize",Pu),V2({bark:hv,reset:$l,pause:()=>{At&&!Ya()&&(si?Fu():ac())},mute:()=>po(!Fi()),nav:Q2,touch:()=>{At&&!_s&&Wl(!0)}}),qt("btnPause").onclick=ac,document.addEventListener("visibilitychange",()=>{document.hidden&&!window.__bk&&At&&!si&&!Ya()&&ac(),wu(document.hidden)}),addEventListener("pointerdown",()=>Br(),{once:!0}),addEventListener("keydown",()=>Br(),{once:!0}),pe.matrixWorldAutoUpdate=!1,Ae.group.updateMatrixWorld(!0),pe.updateMatrixWorld(!0),ai(),mn.compile(pe,te),setTimeout(Du,1500),Gr=performance.now(),requestAnimationFrame(Zu),qt("load").classList.add("done"),setTimeout(()=>qt("load").remove(),600),new URLSearchParams(location.search).has("debug")&&(window.__bk={poll:Su,town:It,world:Ae,scene:pe,renderer:mn,who:Le,snd:$2,begin:jr,setTheme:hl,setTier:mo,LANDMARKS:On,inputs:kl,GPU:Gl,get players(){return Ut},get kart(){return F},get S(){return Pt},get cam(){return te},get mode(){return At},get tuner(){return Tn},get tier(){return ms.indexOf(Be)},tick:(o,...c)=>{for(let l=0;l<o;l++)pl(1/60,c)},frame:()=>ml(1/60),hold:o=>{si=o,Ne(()=>{Pt.snap=!0}),ml(1/60),gl=1,Ku(1)},auto:(o,c=[1,1])=>{for(let f=0;f<o*60&&!Ya();f++){const h=[];Ne(u=>{const d=At.mapPath(),p=At.rivals?At.idx:At.ri;let v=0,g=1,m=0;if(d){const _=p+2+Math.floor(Math.abs(F.speed)/9),S=d[At.rivals?_%d.length:Math.min(d.length-1,_)],y=gs(Math.atan2(S.x-F.x,S.z-F.z)-F.a);v=y*2.4;const L=(Math.abs(y)>.5?12:Math.abs(y)>.22?20:34)*c[u.i];g=F.speed<L?1:0,m=F.speed>L+4?1:0}h.push({steer:Yn(v,-1,1),gas:g,brake:m,drift:!1,zoom:!1})}),pl(1/60,h)}const l=[];return Ne(f=>l.push({x:F.x,z:F.z,v:F.speed,prog:At.prog,lap:At.lap,place:At.place,time:At.time,over:At.over,item:At.item,help:F.help})),l}})}function J2(){return Ln(It.w/2,It.h/2,n=>{n.fillStyle="#6f8f54",n.fillRect(0,0,9999,9999),n.setTransform(.5,0,0,.5,-It.x0/2,-It.z0/2),n.lineCap=n.lineJoin="round",n.strokeStyle="#4c94a8",n.lineWidth=6;for(const t of It.creeks)n.beginPath(),t.p.forEach(e=>n.lineTo(...e)),n.stroke();n.fillStyle="#4c94a8";for(const t of It.ponds)n.beginPath(),t.p.forEach(e=>n.lineTo(...e)),n.fill();n.fillStyle="#c9b48e";for(const t of It.buildings)n.fillStyle=t.lm?"#b5563f":"#cbb995",n.beginPath(),t.p.forEach(e=>n.lineTo(...e)),n.fill();for(const t of[...It.ways].sort((e,i)=>e.w-i.w))n.strokeStyle=t.c==="motorway"?"#f3b23c":t.c==="service"?"#ddd6c4":"#fffaf0",n.lineWidth=t.w,n.beginPath(),t.n.forEach(e=>n.lineTo(...It.nodes[e])),n.stroke()})}function bs(n,{dim:t=!0,back:e=null}={}){const i=qt("menu");i.innerHTML=n,i.className="on"+(t?" dim":""),_s=!0,i.scrollTop=0,Wl(!1);for(const s of i.querySelectorAll("button"))s.addEventListener("click",()=>fe.ui());return go(i.querySelector(".sel")||i.querySelector("button"),!0),i}let rc=!1;function _r(n){if(rc)return;rc=!0;const t=qt("wipe");t.className="in",setTimeout(()=>{n(),t.className="out",setTimeout(()=>{t.className="",rc=!1},420)},300)}function Du(){const n=Object.keys(Fn).find(t=>!Ui[t]);if(n){if(!At&&!document.hidden){const t=Ui[n]=gi(n);t.root.visible=!1,pe.add(t.root)}setTimeout(Du,250)}}function Uu(){qt("menu").className="",qt("menu").innerHTML="",_s=!1,Wl(Z2())}function go(n,t){document.querySelectorAll("#menu .focus").forEach(e=>e.classList.remove("focus")),n&&(n.focus({preventScroll:t}),t||n.classList.add("focus"))}function Q2(n){if(!_s)return!1;const t=[...qt("menu").querySelectorAll("button")],e=t.includes(document.activeElement)?document.activeElement:t[0];if(!e)return!0;if(n==="ok")return e.click(),!0;const i=e.getBoundingClientRect(),s=i.left+i.width/2,r=i.top+i.height/2;let a=null,o=1e9;for(const c of t){if(c===e)continue;const l=c.getBoundingClientRect(),f=l.left+l.width/2-s,h=l.top+l.height/2-r,[u,d]=n==="left"?[-f,h]:n==="right"?[f,h]:n==="up"?[-h,f]:[h,f];if(u<8)continue;const p=u+Math.abs(d)*2.2;p<o&&(o=p,a=c)}return go(a||e),!0}const ul={race:{icon:"🏁",name:"Grand Prix",text:"Race the whole gang on five real street courses."},duo:{icon:"👯",name:"2 Player Race",text:"Race a friend on a split screen. One half of the touchscreen each."},pasty:{icon:"🥟",name:"Pasty Express",text:"Deliver hot Cornish pasties across town before the clock runs out."},sniff:{icon:"🐾",name:"Sniff Around",text:"Free drive for one or two. Find 18 landmarks, 50 golden bones and a lot of squirrels."}},dl={pup:["Puppy",.84],good:["Good Dog",.95],wild:["Zoomies!",1.05]},Ee={mode:"race",course:re.get("start","high"),diff:re.get("diff","good"),two:re.get("two",!1)},Nu=()=>Ee.mode==="duo"||Ee.mode==="sniff"&&Ee.two,tv=()=>`${Fn[Le[0]].name} drives on the left, ${Fn[Le[1]].name} on the right. ${Ee.mode==="sniff"?"Hold GO to drive and slide the paddle to steer. You share one passport.":"Everyone goes by themselves: slide the paddle to steer, and use the buttons for tricks."}`;let Xl=!1;const ql=()=>`✨ Graphics: ${ti==="auto"?"Auto":ms[ti].name}`;function zu(n){const t=["auto",3,2,1,0];ti=t[(t.indexOf(ti)+1)%t.length],re.set("gfx",ti),ti==="auto"&&(re.set("tier1",al(no,1)),re.set("tier2",al(no,2)),re.set("scale1",1),re.set("scale2",1)),n.currentTarget.textContent=ql();const e=$r(Ut.length);Tn=ti==="auto"?new Eu(e,re.get("scale"+Ut.length,1)):null,mo(e)}function ai(){Bu(),Xl=!1,Ut[0].setChar(Le[0]);const n=re.get("stamps",[]).length,t=bs(`<div class="logo"><span>BEAN</span><span>KART</span></div><p class="sub">One very fluffy dog, her family, and one real town: Grass Valley, California.</p><div class="gap"></div>
    <div class="row">${Object.entries(ul).map(([i,s])=>`<button class="pick" data-m="${i}"><em>${s.icon}</em><b>${s.name}</b><small>${s.text}</small></button>`).join("")}</div>
    <div class="row"><button class="go alt" data-p>📖 Passport ${n}/${On.length}</button><button class="go alt" data-mute>${Fi()?"🔇 Sound off":"🔊 Sound on"}</button><button class="go alt" data-gfx>${ql()}</button>${document.fullscreenEnabled?'<button class="go alt" data-full>⛶ Full screen</button>':""}<button class="go alt" data-home>🐴 Arcade</button></div>
    <p class="keys"><kbd>↑↓←→</kbd> / <kbd>WASD</kbd> drive · <kbd>Space</kbd> drift · <kbd>Shift</kbd> zoomies · <kbd>B</kbd> bark / use item · <kbd>R</kbd> reset · <kbd>P</kbd> pause</p>
    <p class="credit">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> · Elevation: Mapzen/AWS Terrain Tiles, USGS 3DEP</p>`,{dim:!1});t.classList.add("title"),t.querySelector("[data-gfx]").onclick=zu;const e=t.querySelector("[data-full]");e&&(e.onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}),t.querySelectorAll("[data-m]").forEach(i=>{i.onclick=()=>{Ee.mode=i.dataset.m,Rr(0)}}),t.querySelector("[data-p]").onclick=ev,t.querySelector("[data-home]").onclick=()=>{location.href="/arcade/"},t.querySelector("[data-mute]").onclick=i=>{po(!Fi()),i.currentTarget.textContent=Fi()?"🔇 Sound off":"🔊 Sound on"}}function Rr(n){const t=Nu(),e=Object.keys(_n).filter(s=>!n||s!==Le[0]);e.includes(Le[n])||(Le[n]=e.find(s=>s==="tiger")||e[0]),Ut[0].setChar(Le[n]),Xl=!0,Ks(Ut[0].m,3);const i=bs(`<h1>${t?`Player ${n+1}: `:""}Pick your driver</h1><div class="gap"></div><p class="sub" data-text>${_n[Le[n]].text}</p>
    ${Ee.mode==="sniff"&&!n?`<div class="row">${[[!1,"1 Player"],[!0,"2 Players"]].map(([s,r])=>`<button class="chip ${s===Ee.two?"sel":""}" data-n="${s?2:1}">${r}</button>`).join("")}</div>`:""}<div class="row cast">${e.map(s=>`<button class="pick who ${s===Le[n]?"sel":""}" data-w="${s}"><em>${_n[s].icon}</em><b>${Fn[s].name}</b></button>`).join("")}</div>
    <div class="row"><button class="go alt" data-b>← Back</button><button class="go" data-go>Next</button></div>`,{dim:!1,back:ai});i.classList.add("title"),i.querySelectorAll("[data-w]").forEach(s=>{s.onclick=()=>{Le[n]=s.dataset.w,re.set("who"+(n+1),Le[n]),Ut[0].setChar(Le[n]),i.querySelectorAll("[data-w]").forEach(r=>r.classList.toggle("sel",r===s)),i.querySelector("[data-text]").textContent=_n[Le[n]].text,Br(),Hr(Le[n]),Pt.bark=1,Ks(Ut[0].m,4),Kl(Le[n],F.x,F.y+1.6,F.z,16)}}),i.querySelectorAll("[data-n]").forEach(s=>{s.onclick=()=>{Ee.two=s.dataset.n==="2",re.set("two",Ee.two),Rr(0),go(qt("menu").querySelector("[data-n].sel"),!0)}}),i.querySelector("[data-b]").onclick=()=>n?Rr(0):ai(),i.querySelector("[data-go]").onclick=()=>t&&!n?Rr(1):Ou()}function Ou(){Ut[0].setChar(Le[0]);const n=Nu(),t=Ee.mode==="race"||Ee.mode==="duo",e=re.get("best",{}),i=bs(`<h1>${ul[Ee.mode].icon} ${ul[Ee.mode].name}</h1>
    ${n?`<p class="sub">${tv()}</p>`:""}${t?`<div class="row">${_u.map(r=>`<button class="pick ${r.id===Ee.course?"sel":""}" data-c="${r.id}"><em>${r.icon}</em><b>${r.name}</b><small>${r.blurb}<br>${r.laps>1?r.laps+" laps":"1 big lap"}${!n&&e[r.id]?` · Best ${ol(e[r.id])}`:""}</small></button>`).join("")}</div><div class="row">${Object.entries(dl).map(([r,a])=>`<button class="chip ${r===Ee.diff?"sel":""}" data-d="${r}">${a[0]}</button>`).join("")}</div>`:`<p class="sub">${Ee.mode==="pasty"?`Follow the paw prints to each customer. Every delivery buys more time. Best: $${re.get("pasty",0)}`:`No clock, no rivals. ${n?"":"Hold GO to drive. "}Bark at squirrels, hit the ramps and fill your passport.`}</p>`}
    <div class="row">${Object.entries(fo).map(([r,a])=>`<button class="chip ${r===Zs?"sel":""}" data-t="${r}">${a.icon} ${a.name}</button>`).join("")}</div>
    <div class="row"><button class="go alt" data-b>← Back</button><button class="go" data-go>GO!</button></div>`,{back:ai}),s=(r,a)=>{i.querySelectorAll(r).forEach(o=>o.classList.toggle("sel",o===a))};i.querySelectorAll("[data-c]").forEach(r=>{r.onclick=()=>{Ee.course=r.dataset.c,re.set("start",Ee.course),s("[data-c]",r)}}),i.querySelectorAll("[data-d]").forEach(r=>{r.onclick=()=>{Ee.diff=r.dataset.d,re.set("diff",Ee.diff),s("[data-d]",r)}}),i.querySelectorAll("[data-t]").forEach(r=>{r.onclick=()=>{hl(r.dataset.t),s("[data-t]",r)}}),i.querySelector("[data-b]").onclick=()=>Rr(n?1:0),i.querySelector("[data-go]").onclick=()=>_r(()=>jr(Ee.mode)),go(i.querySelector("[data-go]"),!0)}function ev(){const n=re.get("stamps",[]),t=bs(`<h1>📖 Grass Valley Passport</h1><p class="sub">${n.length} of ${On.length} landmarks · ${re.get("bones",[]).length} of 50 golden bones · ${re.get("boops",0)} squirrels booped</p><div class="stamps">${On.map(e=>`<div class="stamp ${n.includes(e.id)?"":"no"}"><em>${n.includes(e.id)?e.icon:"❔"}</em>${e.name}</div>`).join("")}</div><button class="go" data-b>Back</button>`,{back:ai});t.querySelector("[data-b]").onclick=ai}function ac(){if(!At||_s)return;si=!0;const n=bs(`<h1>Paws.</h1><div class="row"><button class="go" data-r>Resume</button><button class="go alt" data-s>Restart</button><button class="go alt" data-gfx>${ql()}</button><button class="go alt" data-m>${Fi()?"🔇 Sound off":"🔊 Sound on"}</button><button class="go alt" data-q>Quit</button></div><p class="keys"><kbd>Space</kbd> drift · <kbd>Shift</kbd> zoomies · <kbd>B</kbd> bark / use item · <kbd>R</kbd> back to the road<br>Gamepad: <kbd>A</kbd>/<kbd>RT</kbd> go · <kbd>B</kbd>/<kbd>LT</kbd> brake · <kbd>RB</kbd> drift · <kbd>X</kbd> zoomies · <kbd>Y</kbd> bark</p>`);n.querySelector("[data-gfx]").onclick=zu,n.querySelector("[data-r]").onclick=Fu,n.querySelector("[data-s]").onclick=()=>jr(Ee.mode),n.querySelector("[data-q]").onclick=ai,n.querySelector("[data-m]").onclick=t=>{po(!Fi()),t.currentTarget.textContent=Fi()?"🔇 Sound off":"🔊 Sound on"}}function Fu(){si=!1,Uu(),Gr=performance.now()}let ro=0;const Mi=(n,t)=>{const e=qt(n);e.textContent!==t&&(e.textContent=t)};function je(n,t=2){qt("toast").textContent=n,qt("toast").classList.add("on"),Pt.toastT=t}function cs(n){const t=qt("big");t.textContent=n,t.classList.remove("bang"),t.offsetWidth,t.classList.add("bang")}function ku(n){const t=he.view,e=Ut.length>1,i=qt("card").style;qt("card").classList.toggle("small",e),i.left=e?t.x+t.w/2+"px":"",i.top=e?t.y+t.h*.27+"px":"",i.maxWidth=e?t.w*.8+"px":"",qt("card").hidden=!1,qt("card").innerHTML=`<em>${n.icon}</em><div><h3>${n.name}</h3><p>${n.fact}</p><q>${n.bean}</q></div>`,qt("card").style.animation="none",qt("card").offsetWidth,qt("card").style.animation="",ro=9}function Bu(){At=null,Hl(!1),si=!1,tn.clear(),Object.values(Ui).forEach(n=>{var t;n.root.visible=!1,(t=n.ribbon)==null||t.update(0,0,0,!1)}),It.ramps=[],qt("tr").hidden=!0,qt("card").hidden=!0,Vl(1),ks.forEach(n=>{n.el.hud.hidden=!0}),Kr.length=0,Zr.length=0,F.reset(...An),F.meter=50,Pt.t0=ve}const Kr=[],Zr=[],Hu={ball:"🎾",mud:"💩",steak:"🥩",howl:"📣"};class Wn{constructor(t){this.id=t,this.time=0,this.treats=[],this.boxes=[],this.pads=[],this.muds=[],this.balls=[],this.combo=0,this.item=null,this.go=!0}straights(t,e=9){const i=[];for(let s=6;s<t.length-6;s+=3){const r=t[s-4],a=t[s],o=t[(s+e)%t.length],c=Math.atan2(a.x-r.x,a.z-r.z),l=Math.atan2(o.x-a.x,o.z-a.z);Math.abs(gs(l-c))<.09&&i.push(s)}return i}addTreats(t){const e=uo(!1,.5,7),i=e.children[0];this.tm=new Oi(i.geometry,i.material,t.length),this.tm.frustumCulled=!1,tn.add(this.tm),this.treats=t.map(s=>({...s,t:0}))}addRamp(t,e,i,s=4,r=7,a=1.9){const o=It.surface(t,e).h-.1,c={x:t,z:e,a:i,w:s,len:r,h:a,y:o};It.ramps.push(c);const l=new Ie,f=s/2,h=[[-f,0,0],[f,0,0],[f,a,r],[-f,a,r],[-f,-1,r],[f,-1,r],[-f,-1,0],[f,-1,0]],u=[[0,2,1],[0,3,2],[3,4,5],[3,5,2],[0,6,4],[0,4,3],[1,5,7],[1,2,5]];l.setAttribute("position",new me(u.flat().flatMap(p=>h[p]),3)),l.setAttribute("uv",new me(u.flat().flatMap(p=>[h[p][0]/s+.5,h[p][2]/r]),2)),l.computeVertexNormals();const d=new se(l,Wn.rampMat||(Wn.rampMat=new ln({side:nn,map:Bn(Ln(128,256,p=>{p.fillStyle="#d99a4e",p.fillRect(0,0,128,256),p.fillStyle="rgba(0,0,0,.18)";for(let v=0;v<256;v+=22)p.fillRect(0,v,128,3);p.fillStyle="#ff5fa2";for(const v of[20,100,180])p.beginPath(),p.moveTo(64,v),p.lineTo(112,v+46),p.lineTo(112,v+70),p.lineTo(64,v+26),p.lineTo(16,v+70),p.lineTo(16,v+46),p.fill()}),!1)})));return d.position.set(t,o,e),d.rotation.y=i,d.castShadow=d.receiveShadow=!0,tn.add(d),c}addPad(t,e,i){const s=It.surface(t,e).h,r=new se(new $n(3.4,5).rotateX(-Math.PI/2),Wn.padMat||(Wn.padMat=new rn({transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-6,map:Bn(Ln(128,192,c=>{c.fillStyle="#ff2f86",c.fillRect(0,0,128,192),c.fillStyle="#ffe14d";for(const l of[10,70,130])c.beginPath(),c.moveTo(14,l),c.lineTo(64,l+32),c.lineTo(114,l),c.lineTo(114,l+20),c.lineTo(64,l+54),c.lineTo(14,l+20),c.fill()}),!0)}))),a=It.surface(t+Math.sin(i)*2,e+Math.cos(i)*2).h,o=It.surface(t-Math.sin(i)*2,e-Math.cos(i)*2).h;r.position.set(t,s+.1,e),r.rotation.set(-Math.atan2(a-o,4),i,0,"YXZ"),tn.add(r),this.pads.push({x:t,z:e,y:s,t:0})}nudge(){const[t,e]=Ut.map(h=>h.kart),i=t.x-e.x,s=t.z-e.z,r=Math.hypot(i,s);if(r>=2||Math.abs(t.y-e.y)>1.6)return;const a=r?i/r:1,o=r?s/r:0,c=(2-r)/2,l=t.shield>0||t.zooming,f=e.shield>0||e.zooming;t.x+=a*c,t.z+=o*c,e.x-=a*c,e.z-=o*c,l!==f?(l?e:t).hit(.9)&&(fe.spin(),Bi(e.x,e.y+1,e.z,14)):(t.vx+=a*3,t.vz+=o*3,e.vx-=a*3,e.vz-=o*3,this.bumpT>ve||(fe.bump(.4),this.bumpT=ve+.3))}common(t){const e=new ke;if(this.tm){let i=0;const s=Math.min(420,pe.fog.far);this.treats.forEach((r,a)=>{if(r.t>0&&(r.t-=t),!(r.t>0||!Ut.some(o=>Math.abs(r.x-o.x)+Math.abs(r.z-o.z)<s))){{const o=Ut.find(c=>Math.hypot(r.x-c.x,r.z-c.z)<1.9&&Math.abs(r.y-c.y)<2.2);o&&(we(o),r.t=12,this.combo++,this.comboT=1.6,F.meter=Math.min(100,F.meter+5),fe.treat(this.combo),Bi(r.x,r.y+.8,r.z,6))}e.position.set(r.x,r.y+.75+Math.sin(ve*3+a)*.1,r.z),e.rotation.set(.35,ve*2.4+a*.3,.5),e.updateMatrix(),this.tm.setMatrixAt(i++,e.matrix)}}),this.tm.count=i,this.tm.instanceMatrix.needsUpdate=!0}Ne(i=>{if((this.comboT=(this.comboT||0)-t)<0&&(this.combo=0),Pt.padT=(Pt.padT||0)-t,Pt.padT<=0)for(const s of this.pads)Math.hypot(s.x-F.x,s.z-F.z)<2.6&&Math.abs(s.y-F.y)<1.5&&(Pt.padT=1,F.boost=Math.max(F.boost,1.3),fe.turbo(),Pt.shake=.25)}),Wn.padMat&&(Wn.padMat.map.offset.y=ve*1.6%1)}}class xi extends Wn{constructor(t){super("race"),this.c=_u.find(_=>_.id===t);let e=It.loop(this.c.pts);const i=e.length;let s=0,r=1e9;for(let _=-14;_<40;_++){let S=0;for(let y=-9;y<6;y++){const L=G=>e[((_+y+G)%i+i)%i],N=Math.atan2(L(1).x-L(0).x,L(1).z-L(0).z),H=Math.atan2(L(2).x-L(1).x,L(2).z-L(1).z);S+=Math.abs(gs(H-N))}S<r&&(r=S,s=(_+i)%i)}if(this.c.start){const _=e.map(S=>Math.hypot(S.x-this.c.start[0],S.z-this.c.start[1]));s=_.indexOf(Math.min(..._))}e=[...e.slice(s),...e.slice(0,s)],this.P=e,this.n=i,this.V=A2(e);const a=dl[Ee.diff][1],o=[[-8.4,1.7],[-6.9,-1.7],[-5.4,1.7],[-3.9,-1.7],[-2.4,1.7]],c=Ut.length>1,l=Object.keys(Fn).filter(_=>!Ut.some(S=>S.id===_)).map(_=>[Math.random(),_]).sort((_,S)=>_[0]-S[0]),f=l.slice(0,c?4:5).map(_=>_[1]);c&&o.shift(),this.rivals=f.map((_,S)=>{const y=new R2(It,e,this.V,_,o[S][1],a*(Fn[_].speed||1)*(1+(S-2)*.008));y.lap=-1,y.s=i+o[S][0],y.step(0,0,!1);const L=y.at(y.s,y.lane);y.a=L.h,y.y=It.surface(L.x,L.z,L.y+1.6).h;const N=Ui[_]||(Ui[_]=gi(_));return N.root.parent||pe.add(N.root),N.root.visible=!0,y.m=N,y}),Ne(_=>{const S=this.rivals[0].at(i-10,_.i?1.7:-1.7);F.reset(S.x,S.z,S.h,S.y+1.6),this.idx=i-10,this.lap=-1,this.frac=0,this.lost=0,this.over=!1,this.item=null,this.combo=0,this.time=0,this.place=6,_.prog=this.prog}),this.go=!1,this.count=4.6,this.clock=0;const h=(_,S)=>{const y=this.rivals[0].at(_,S);return{x:y.x,z:y.z,y:It.surface(y.x,y.z,y.y+1.6).h,a:y.h}},u=In(t.length*77+i),d=[];for(let _=12;_<i-8;_+=21){const S=(u()-.5)*5,y=(u()-.5)*5;for(let L=0;L<5;L++)d.push(h(_+L*1.2,en(S,y,L/4)))}this.addTreats(d);for(let _=30;_<i-14;_+=Math.max(48,Math.round(i/9)))for(const S of[-2.6,0,2.6]){const y=h(_,S),L=ns();L.position.set(y.x,y.y+1,y.z),tn.add(L),this.boxes.push({...y,m:L,t:0})}const p=this.straights(e).filter(_=>_>16&&_<i-24);let v=-99,g=0;for(const _ of p){if(_-v<34)continue;v=_;const S=h(_,(g%4<2?1:-1)*2);g++%2?this.addPad(S.x,S.z,S.a):Math.abs(e[_].y-e[(_+6)%i].y)<1.6&&this.addRamp(S.x,S.z,S.a,3.6,6,1.5)}this.gate(),this.finish=[];const m=[];for(let _=-11;_<9;_+=.55)for(const S of[-1,1]){const y=this.rivals[0].at(_,S*(7.4+u()*2.6));u()<.8&&!It.inBuilding(y.x,y.z,.8)&&m.push({x:y.x,z:y.z,y:It.surface(y.x,y.z,y.y+1.6).h,a:y.h-S*Math.PI/2})}this.fans=N2(Be.shadow?m:m.filter((_,S)=>S%2)),tn.add(this.fans)}celebrate(t){var u,d;const e=this.rivals[0].at(5,0),{G:i,spots:s}=O2(Ae.plain),r=e.h+Math.PI,a=It.surface(e.x,e.z,e.y+1.6).h,o=Math.cos(r),c=Math.sin(r),l=p=>{var v;return((v=Ut.find(g=>g.id===p))==null?void 0:v.m)||Ui[p]};i.position.set(e.x,a,e.z),i.rotation.y=r,tn.add(i);for(const p of this.rivals)p.m.root.visible=!1,(u=p.m.ribbon)==null||u.update(0,0,0,!1);for(const p of Ut)p.m.root.visible=!1,p.shield.visible=!1,p.trail.hide(),(d=p.m.ribbon)==null||d.update(0,0,0,!1);this.banner.visible=!1,this.tm&&(this.tm.visible=!1);for(const p of[...this.boxes,...this.muds,...this.balls])p.m.visible=!1;const f=(p,v,g,m,_)=>{const S=e.x+v*o+m*c,y=e.z-v*c+m*o;return{m:l(p),id:p,place:_,x:S,y:g===null?It.surface(S,y,a+1).h:a+g,z:y,a:r-v*.06}},h=t.slice(0,3).map((p,v)=>f(p.id,s[v].x,s[v].y,0,v));t.slice(3).filter(p=>p.me).forEach((p,v)=>h.push(f(p.id,v?6:-6,null,1.5,3)));for(const p of h){p.m.root.visible=!0,p.m.far=!1;for(const v of p.m.extras)v.visible=!0}this.podium={cast:h,x:e.x,y:a,z:e.z,a:r,next:0},Ut.forEach(p=>{p.el.root.hidden=!0}),qt("tr").hidden=!0}gate(){const t=this.rivals[0].at(0,0),e=new _e,i=new Ht;for(const a of[-1,1])i.cyl(a*6.6,-1,0,.28,.28,8,"#e23b3b",10),i.ball(a*6.6,7.2,0,.55,"#ffc93c");for(let a=0;a<22;a++)for(let o=0;o<2;o++)i.box(-6.3+a*.6,.01,o*.6-.3,.6,.02,.6,(a+o)%2?"#111":"#fff");e.add(i.mesh(Ae.plain,Ae.glow));const s=Xr("🐾 "+this.c.name.toUpperCase()+" 🐾",13,1.7,{bg:"#e23b3b",fg:"#fff4dc",font:"Arial Rounded MT Bold, system-ui, sans-serif",weight:900});s.position.set(0,6,.05);const r=s.clone();r.rotation.y=Math.PI,r.position.z=-.05,e.add(s,r),e.position.set(t.x,It.surface(t.x,t.z,t.y+1.6).h,t.z),e.rotation.y=t.h,tn.add(this.banner=e)}get field(){return[...this.rivals,...Ut.filter(t=>t!==he)]}get done(){return Ut.every(t=>t.r.over)}get prog(){return this.lap*this.n+this.idx+this.frac}update(t){if(this.go)this.clock+=t;else{const r=Math.ceil(this.count);this.count-=t;const a=Math.ceil(this.count),o=this.count<=0;if(o)this.go=!0,fe.count(!0),Hr(Ut[0].id,!0);else if(a!==r&&a<4){fe.count(!1);for(const c of[...Ut.map(l=>l.m),...this.rivals.map(l=>l.m)])Ks(c,1.5+Math.random())}Ne(()=>{o?(cs("ZOOM!"),Pt.bark=1,so.gas&&this.rev>.1&&this.rev<1.1&&(F.boost=1,je("Perfect start!"))):a!==r&&a<4&&cs(a),this.rev=so.gas?(this.rev||0)+t:0})}if(this.common(t),Ne(r=>{this.go&&!this.over&&(this.time+=t),this.track(t),r.prog=this.prog}),Ut.length>1){const r=Math.max(...Ut.map(a=>a.prog));Ne(a=>{F.help=1+Yn(((r-a.prog)*4-20)/700,0,.14)}),this.nudge(),this.clock>this.deadline&&!this.done&&Ne(()=>{this.over||this.end(!0)})}const e=Ut.filter(r=>!r.r.over),i=e.length?e:Ut,s=i.reduce((r,a)=>r+a.prog,0)/i.length;for(const r of this.rivals){if(r.step(t,s,this.go),r.lap>=this.c.laps&&!r.done&&(r.done=this.clock,this.done||this.finish.push({n:r.m.name,t:r.done,id:r.id})),Ne(()=>{const a=F.x-r.x,o=F.z-r.z,c=Math.hypot(a,o);if(c<2&&Math.abs(F.y-r.y)<1.6){const l=a/(c||1),f=o/(c||1);F.x=r.x+l*2,F.z=r.z+f*2,F.shield>0||F.zooming?r.hit(1)&&(fe.spin(),Bi(r.x,r.y+1,r.z,14)):(F.vx+=l*4,F.vz+=f*4,r.want=r.lane-Math.sign(l*Math.cos(r.a)-f*Math.sin(r.a)||1)*2,r.v*=.94,Pt.bumpT>ve||(fe.bump(.4),Pt.bumpT=ve+.3))}}),r.item>0&&(r.item-=t)<=0&&this.go){const a=[...i].sort((c,l)=>Math.abs(c.prog-r.prog)-Math.abs(l.prog-r.prog))[0],o=a.prog-r.prog;o>0&&o<30&&Math.random()<.55*dl[Ee.diff][1]?this.throwBall(r,a):o<0&&o>-14&&Math.random()<.5?this.drop(r):r.boost=1.4}r.boost>0&&Math.random()<.5&&fn.add(r.x-Math.sin(r.a)*1.2,r.y+.7,r.z-Math.cos(r.a)*1.2,0,.5,0,.5,.3,1,.6,.2)}for(const r of this.boxes){if(r.t-=t,r.m.visible=r.t<=0&&Ut.some(o=>Math.abs(r.x-o.x)+Math.abs(r.z-o.z)<170),r.t>0)continue;r.m.rotation.y=ve*1.6,r.m.position.y=r.y+1.05+Math.sin(ve*2.4+r.x)*.12;const a=Ut.find(o=>Math.hypot(r.x-o.x,r.z-o.z)<1.9&&Math.abs(r.y-o.y)<2);if(a)we(a),r.t=6,this.item||this.roll(),fe.item(),Bi(r.x,r.y+1,r.z,14);else for(const o of this.rivals)!(o.item>0)&&Math.hypot(r.x-o.x,r.z-o.z)<1.7&&(r.t=6,o.item=1.5+Math.random()*4)}for(const r of this.muds){if((r.t-=t)<0){r.m.visible=!1,r.dead=!0;continue}if(r.arm>0){r.arm-=t;continue}const a=(o,c)=>{Math.hypot(o.x-r.x,o.z-r.z)<1.8&&Math.abs(o.y-r.y)<1&&(r.t=0,c()&&fe.spin())};Ne(()=>a(F,()=>{const o=F.hit();return o&&je("Ewww!"),o})),this.rivals.forEach(o=>a(o,()=>o.hit()))}this.muds=this.muds.filter(r=>!r.dead),this.fly(t),Ne(()=>this.board())}track(t){const e=this.P,i=this.n;for(let f=0;f<12;f++){const h=e[(this.idx+1)%i],u=e[this.idx];if(Math.hypot(F.x-h.x,F.z-h.z)<Math.hypot(F.x-u.x,F.z-u.z))this.idx++,this.idx>=i&&(this.idx=0,this.lapDone());else break}let s=-1,r=14;for(let f=3;f<40;f++){const h=e[(this.idx+f)%i],u=Math.hypot(F.x-h.x,F.z-h.z);u<r&&(r=u,s=f)}if(s>0){const f=this.idx+s;f>=i&&this.lapDone(),this.idx=f%i}for(let f=0;f<3;f++){const h=(this.idx-1+i)%i;if(Math.hypot(F.x-e[h].x,F.z-e[h].z)<Math.hypot(F.x-e[this.idx].x,F.z-e[this.idx].z))this.idx===0&&this.lap--,this.idx=h;else break}const a=e[this.idx],o=e[(this.idx+1)%i],c=Math.atan2(o.x-a.x,o.z-a.z);this.frac=Yn(((F.x-a.x)*Math.sin(c)+(F.z-a.z)*Math.cos(c))/4,-.5,.99);const l=Math.hypot(F.x-a.x,F.z-a.z);this.lost=!this.over&&(l>26||Math.abs(gs(F.a-c))>2.2&&F.speed>4)?this.lost+t:0,qt("wrong").classList.toggle("on",this.lost>1.2),this.lost>7&&l>50&&$l()}fly(t){const e=this.n;for(const i of this.balls){i.life-=t,i.s+=62*t/4;const s=i.to;if((s?s.prog-i.s:99)<5&&s){const a=s.x-i.x,o=s.z-i.z,c=Math.hypot(a,o)||1;i.x+=a/c*58*t,i.z+=o/c*58*t,i.y=en(i.y,s.y+.8,.2),c<2.2&&(i.life=0,Bi(s.x,s.y+1,s.z,18),s instanceof Ar?(we(s),F.hit()&&(fe.spin(),je("Bonked by a tennis ball!"),Pt.shake=.5,i.by&&(we(i.by),je(`Got ${s.name}!`)))):s.hit()&&(fe.boop(),i.by&&(we(i.by),je(`Got ${s.m.name}!`))))}else{const a=this.rivals[0].at((i.s%e+e)%e,0);i.x=en(i.x,a.x,.3),i.z=en(i.z,a.z,.3),i.y=It.surface(a.x,a.z,a.y+1.6).h+.8+Math.abs(Math.sin(ve*14))*.5}i.m.position.set(i.x,i.y,i.z),i.m.rotation.x=ve*20,i.life<=0&&tn.remove(i.m)}this.balls=this.balls.filter(i=>i.life>0),we(Ut[0])}board(){const t=this.n,e=this.over?this.place:1+this.rivals.filter(r=>r.done||r.prog>this.prog).length+Ut.filter(r=>r!==he&&(r.r.over||r.prog>this.prog)).length;e<this.place&&this.go&&this.time>3&&!this.over&&fe.item(),this.place=e;const i=["st","nd","rd","th","th","th"][e-1];if(this.shown!==e){this.shown=e;const r=e<this.shownBefore;this.shownBefore=e,qt("place").innerHTML=`${e}<sup>${i}</sup>`,this.go&&r&&(qt("place").classList.remove("up"),qt("place").offsetWidth,qt("place").classList.add("up"),Kl(he.id,F.x,F.y+2,F.z,5,3))}Mi("lap",this.c.laps>1?`Lap ${Yn(this.lap+1,1,this.c.laps)}/${this.c.laps}`:`${Math.max(0,(1-Yn(this.prog/t,0,1))*t*4/1609).toFixed(1)} mi to go`);const s=this.deadline-this.clock;Mi("timer",s>0&&!this.over?`⏱ ${Math.ceil(s)}`:ol(this.time))}lapDone(){this.lap++,this.lap>0&&this.lap<this.c.laps&&(cs(this.lap===this.c.laps-1?"FINAL LAP!":`LAP ${this.lap+1}`),this.lap===this.c.laps-1&&Hl(!0),fe.gold()),this.lap>=this.c.laps&&!this.over&&this.end()}roll(){const t=this.place,e=t<=1?["mud","mud","steak","ball"]:t>=5?["steak","howl","steak","ball"]:["ball","ball","mud","howl","steak"];this.item=e[Math.random()*e.length|0],qt("item").textContent=Hu[this.item],qt("item").classList.remove("on"),qt("item").offsetWidth,qt("item").classList.add("on")}use(){const t=this.item;if(!t||!this.go)return!1;if(this.item=null,qt("item").textContent="",t==="steak"&&(F.shield=6,F.boost=2,fe.turbo(),je("STEAK POWER!")),t==="mud"&&this.drop({x:F.x,z:F.z,a:F.a,y:F.y}),t==="ball"){const e=this.field.filter(i=>{var s;return!(i.done||(s=i.r)!=null&&s.over)&&i.prog>this.prog}).sort((i,s)=>i.prog-s.prog)[0];this.throwBall({x:F.x,y:F.y,z:F.z,prog:this.prog},e,he)}if(t==="howl"){let e=0;for(const s of this.rivals)Math.hypot(s.x-F.x,s.z-F.z)<75&&s.hit(1.6)&&e++;const i=he;for(const s of Ut)s!==i&&!s.r.over&&Math.hypot(s.x-i.x,s.z-i.z)<75&&s.kart.hit(1.2)&&(e++,we(s),je(`Spooked by ${i.name}!`));we(i),qu(75),Hr(he.id,!0),je(`MEGA ${_n[he.id].act}!${e?` ${e} spooked`:""}`),Pt.shake=.6}return!0}throwBall(t,e,i){const s=new se(xi.bg||(xi.bg=new Pe(.34,14,10)),xi.bm||(xi.bm=new ln({color:13955130,emissive:5596672})));if(tn.add(s),this.balls.push({m:s,x:t.x,y:t.y+.8,z:t.z,s:t.prog+1,to:e,by:i,life:5}),e instanceof Ar){const r=he;we(e),je("Incoming ball!",1.2),we(r)}fe.hop()}drop(t){const e=t.x-Math.sin(t.a)*2.6,i=t.z-Math.cos(t.a)*2.6,s=new Ht;for(const[o,c]of[[.12,.75],[.4,.52],[.66,.3]])s.ball(0,o,0,c,"#6b4226",!1,.42);const r=s.mesh(Ae.plain),a=It.surface(e,i,t.y+1).h;r.position.set(e,a,i),tn.add(r),this.muds.push({x:e,y:a,z:i,m:r,t:40,arm:.5}),fe.boop()}end(t=!1){this.over=!0;const e=Ut.length<2,i=re.get("best",{}),s=e&&(!i[this.c.id]||this.time<i[this.c.id]);this.place=1+this.rivals.filter(o=>o.done||t&&o.prog>this.prog).length+Ut.filter(o=>o!==he&&o.r.over).length,s&&(i[this.c.id]=this.time,re.set("best",i)),t||this.finish.push({n:he.name,t:this.clock,id:he.id,me:1}),cs(t?"TIME!":this.place===1?_n[he.id].cheer:"FINISH!"),this.place<=3?fe.win():fe.gold(),qt("wrong").classList.remove("on"),qt("card").hidden=!0;for(let o=0;o<90;o++)Xu();const r=this,a=this.place;if(!this.done){this.deadline=this.clock+60,je(`Waiting for ${Ut.find(c=>!c.r.over).name}…`,60);const o=he;we(Ut.find(c=>!c.r.over)),je("60 seconds to finish!",3),we(o);return}setTimeout(()=>At===r&&_r(()=>{if(At!==r)return;const o=Math.max(...Ut.map(p=>p.prog)),c=Math.max(r.clock,...r.finish.map(p=>p.t)),l=[...r.rivals.map(p=>({n:p.m.name,id:p.id,prog:p.prog})),...Ut.map(p=>({n:p.name,id:p.id,prog:p.prog,me:1}))].filter(p=>!r.finish.some(v=>v.id===p.id)).sort((p,v)=>v.prog-p.prog).map((p,v)=>({...p,t:c+2+v*2.4+Math.max(0,o-p.prog)*4/26})),f=[...r.finish,...l].sort((p,v)=>p.t-v.t),h=e?null:f.find(p=>p.me),u=e?`${["🥇","🥈","🥉","🦴","🦴","🦴"][a-1]} ${a===1?_n[Ut[0].id].best:a<=3?"On the podium!":_n[Ut[0].id].still}`:`${_n[h.id].icon} ${h.n} ${h===f[0]?"wins the race":"beats "+f.find(p=>p.me&&p!==h).n}!`;r.celebrate(f);const d=bs(`<h1>${u}</h1><div class="gap"></div><div class="table">${f.map((p,v)=>`<div class="${p.me?"me":""}"><span>${v+1}. ${p.n}</span><span>${ol(p.t)}</span></div>`).join("")}</div>${s?'<p class="sub">⭐ New best time!</p>':""}<div class="row"><button class="go" data-a>Race again</button><button class="go alt" data-n>Pick a course</button><button class="go alt" data-q>Title</button></div>`,{dim:!1});d.classList.add("results"),d.querySelector("[data-a]").onclick=()=>_r(()=>jr(Ee.mode)),d.querySelector("[data-n]").onclick=()=>_r(()=>{ai(),Ou()}),d.querySelector("[data-q]").onclick=()=>_r(ai)}),2600)}respawn(){const t=this.idx,e=this.P[t],i=this.P[(t+1)%this.n];F.reset(e.x,e.z,Math.atan2(i.x-e.x,i.z-e.z),e.y+1.6)}mapDots(t){this.field.forEach(e=>t(e.x,e.z,Fn[e.id].dot||Fn[e.id].kart[0],e instanceof Ar?8:5))}mapPath(){return this.P}}for(const n of["idx","lap","frac","lost","item","over","place","shown","rev","shownBefore","combo","comboT","time"])Object.defineProperty(xi.prototype,n,{get(){return he.r[n]},set(t){he.r[n]=t}});class Yl extends Wn{constructor(t){super(t);const e=In(99);let i=0;for(let o=0;o<4e3&&i<46;o++){const c=It.ways[e()*It.ways.length|0];if(c.h||!/residential|tertiary|unclassified/.test(c.c))continue;const l=e()*(c.n.length-1)|0,f=It.nodes[c.n[l]],h=It.nodes[c.n[l+1]];if(Math.hypot(h[0]-f[0],h[1]-f[1])<46)continue;const d=en(f[0],h[0],.4),p=en(f[1],h[1],.4),v=Math.atan2(h[0]-f[0],h[1]-f[1]),g=It.terrain(h[0],h[1])>It.terrain(f[0],f[1]);if(It.ramps.some(y=>Math.hypot(y.x-d,y.z-p)<170))continue;const m=g?v+Math.PI:v,_=Math.cos(m)*-1.8,S=-Math.sin(m)*-1.8;Math.hypot(d-An[0],p-An[1])<90||It.inBuilding(d+_,p+S,3)||(this.addRamp(d+_,p+S,m,4,7,2),i++)}const s=[];for(let o=0;o<3e3&&s.length<420;o++){const c=It.ways[e()*It.ways.length|0];if(c.h||c.c==="track")continue;const l=e()*(c.n.length-1)|0,f=It.nodes[c.n[l]],h=It.nodes[c.n[l+1]],u=Math.hypot(h[0]-f[0],h[1]-f[1]);if(!(u<24))for(let d=0;d<4;d++){const p=en(f[0],h[0],.2+d*4/u),v=en(f[1],h[1],.2+d*4/u);s.push({x:p,z:v,y:It.surface(p,v).h})}}this.addTreats(s),this.beacon=new _e;const r=new se(new ue(6,6,26,32,1,!0).translate(0,13,0),new kn({transparent:!0,side:nn,depthWrite:!1,uniforms:{t:yi.time},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform float t; void main(){ float b=.5+.5*sin(u.y*26.-t*6.); gl_FragColor=vec4(mix(vec3(1.,.37,.63),vec3(1.,.82,.3),u.y),(1.-u.y)*(1.-u.y)*(.35+.35*b)); }"}));this.beacon.add(r);const a=uo(!0,2.6);a.position.y=9,this.beacon.add(a),this.bn=a,this.beacon.visible=!1,tn.add(this.beacon)}showBeacon(){const t=this.target,e=this.beacon;e.visible=!!t,t&&(e.position.set(t.sx,t.sy,t.sz),this.bn.rotation.y=ve*2,e.updateMatrixWorld(!0))}aim(t){this.target=t,this.route=null,this.reroute()}startNode(){const t=F.road&&It.ways[F.way];return t&&It.main[t.n[0]]?t.n.reduce((e,i)=>{const s=r=>Math.hypot(It.nodes[r][0]-F.x,It.nodes[r][1]-F.z);return s(i)<s(e)?i:e}):It.nearestNode(F.x,F.z,F.y)}reroute(){const t=this.target,e=this.startNode(),i=It.nearestNode(t.sx,t.sz),s=It.route(e,i);this.rt=0,this.ri=0,this.route=s&&s.length>1?It.path(s,{smooth:2}):null}guide(t){if(!this.target){Tr.hide();return}this.rt=(this.rt||0)+t;const e=this.route;if(!e){Tr.hide(),this.rt>2&&this.reroute();return}let i=1e9,s=this.ri;for(let r=Math.max(0,this.ri-6);r<Math.min(e.length,this.ri+40);r++){const a=Math.hypot(e[r].x-F.x,e[r].z-F.z);a<i&&(i=a,s=r)}this.ri=s,i>24&&this.rt>1.2&&this.reroute(),this.route&&Tr.show(this.route,this.ri,!1,ve,It)}dist(){return this.target?Math.hypot(this.target.sx-F.x,this.target.sz-F.z):0}respawn(){var r;const t=It.nearestNode(F.x,F.z),e=It.nodes[t];this.target&&(F.x=e[0],F.z=e[1],F.y=It.surface(e[0],e[1]).h,F.road=!1,this.reroute());const i=(r=this.route)==null?void 0:r[3],s=It.nodes[It.adj[t][0].to];F.reset(e[0],e[1],i?Math.atan2(i.x-e[0],i.z-e[1]):Math.atan2(s[0]-e[0],s[1]-e[1]))}mapPath(){return this.route}}for(const n of["target","route","rt","ri","near","combo","comboT"])Object.defineProperty(Yl.prototype,n,{get(){return he.r[n]},set(t){he.r[n]=t}});class Gu extends Yl{constructor(){super("pasty"),F.reset(...An),this.money=0,this.n=0,this.left=40,this.next(),je("Hot pasties! Follow the paw prints.",3)}next(){const t=350+this.n*110,e=On.filter(r=>r!==this.target).map(r=>({l:r,d:Math.hypot(r.sx-F.x,r.sz-F.z)})).filter(r=>r.d>120).sort((r,a)=>Math.abs(r.d-t)-Math.abs(a.d-t)),i=e[Math.random()*Math.min(4,e.length)|0];this.aim(i.l);const s=this.route?this.route.length*4:i.d*1.4;this.par=s/17+9,this.left+=this.n?this.par*Math.max(.5,1-this.n*.035):Math.max(0,this.par-12),this.took=0,this.who=["Two pasties","One giant pasty","A dozen pasties","An emergency pasty","Beef-and-turnip"][Math.random()*5|0]}update(t){if(!this.over){if(this.time+=t,this.took+=t,this.left-=t,this.common(t),this.guide(t),this.dist()<8.5&&F.y<this.target.sy+9){const e=Math.max(0,1-this.took/this.par),i=Math.round(8+this.par*.5+e*22);this.money+=i,this.n++,fe.gold(),Bi(F.x,F.y+2,F.z,30),F.meter=Math.min(100,F.meter+35),ku(this.target),ro=5,cs(`+$${i}`),this.next()}if(this.left<=10&&Math.ceil(this.left)!==Math.ceil(this.left+t)&&fe.count(!1),Mi("place","$"+this.money),Mi("lap",`${this.n} delivered`),Mi("timer","⏱ "+Math.max(0,this.left).toFixed(1)),qt("timer").classList.toggle("hurry",this.left<10),qt("goal").innerHTML=`${this.who} → <b>${this.target.icon} ${this.target.name}</b> · ${Math.round(this.dist()*1.094)} yd`,this.left<=0){this.over=!0;const e=re.get("pasty",0),i=this.money>e;i&&re.set("pasty",this.money),cs("TIME!"),fe.bad();const s=this;setTimeout(()=>{if(At!==s)return;const r=bs(`<h1>🥟 Shift over!</h1><div class="table"><div><span>Pasties delivered</span><span>${s.n}</span></div><div class="me"><span>Tips</span><span>$${s.money}</span></div><div><span>Best</span><span>$${Math.max(e,s.money)}</span></div></div>${i?'<p class="sub">⭐ New record! ${CAST[who[0]].name} ate only three of them.</p>':""}<div class="row"><button class="go" data-a>Again!</button><button class="go alt" data-q>Title</button></div>`);r.querySelector("[data-a]").onclick=()=>jr("pasty"),r.querySelector("[data-q]").onclick=ai},1800)}}}}class nv extends Yl{constructor(){super("sniff"),this.stamps=new Set(re.get("stamps",[])),this.got=new Set(re.get("bones",[])),this.boops=re.get("boops",0),Ne(e=>{const i=Ut.length>1?e.i?-1.7:1.7:0;F.reset(An[0]+Math.cos(An[2])*i,An[1]-Math.sin(An[2])*i,An[2])}),this.gold=[];const t=In(4949);for(let e=0;e<9e3&&this.gold.length<50;e++){const i=It.ways[t()*It.ways.length|0];if(i.h)continue;const s=It.nodes[i.n[t()*i.n.length|0]];!It.main[i.n[0]]||this.gold.some(r=>Math.hypot(r.x-s[0],r.z-s[1])<210)||this.gold.push({id:this.gold.length,x:s[0],z:s[1],y:It.surface(s[0],s[1]).h})}It.ramps.slice(0,12).forEach((e,i)=>{const s=this.gold[i*4+1];s&&(s.x=e.x+Math.sin(e.a)*15,s.z=e.z+Math.cos(e.a)*15,s.y=e.y+2.4)}),this.gold=this.gold.filter(e=>!this.got.has(e.id));for(const e of this.gold)e.m=uo(!0,1.5),e.m.position.set(e.x,e.y+1.4,e.z),tn.add(e.m);Ne(()=>{this.pickTarget(),je(Mu()?"Hold GO and sniff out every landmark!":"Sniff out every landmark!",3)})}pickTarget(){const t=On.filter(e=>!this.stamps.has(e.id)).sort((e,i)=>Math.hypot(e.sx-F.x,e.sz-F.z)-Math.hypot(i.sx-F.x,i.sz-F.z));t[0]?this.aim(t[0]):this.target=null}update(t){this.time+=t,this.common(t),Ut.length>1&&this.nudge(),Ne(()=>this.explore(t)),this.gold=this.gold.filter(e=>!e.dead);for(const e of this.gold)e.m.visible=Ut.some(i=>Math.hypot(e.x-i.x,e.z-i.z)<380),e.m.rotation.y=ve*1.8}explore(t){this.guide(t);for(const e of On)if(Math.hypot(e.sx-F.x,e.sz-F.z)<10){if(this.near!==e&&(this.near=e,ku(e),!this.stamps.has(e.id))){if(this.stamps.add(e.id),re.set("stamps",[...this.stamps]),fe.gold(),Bi(F.x,F.y+2,F.z,30),cs(this.stamps.size===On.length?"PASSPORT FULL!":"STAMPED!"),this.stamps.size===On.length)for(let s=0;s<90;s++)Xu();const i=he;Ne(s=>{this.target===e&&this.pickTarget(),s!==i&&je(`${i.name} found ${e.name}!`)}),we(i)}}else this.near===e&&Math.hypot(e.sx-F.x,e.sz-F.z)>40&&(this.near=null);for(const e of this.gold)!e.dead&&Math.hypot(e.x-F.x,e.z-F.z)<2.6&&Math.abs(e.y-F.y)<3&&(e.dead=!0,tn.remove(e.m),this.got.add(e.id),re.set("bones",[...this.got]),fe.gold(),Bi(e.x,e.y+1.5,e.z,24),je(`Golden bone ${this.got.size}/50`),F.meter=100);Mi("place",""),Mi("lap",`🐾 ${this.stamps.size}/${On.length} landmarks`),Mi("timer",`🦴 ${this.got.size}/50  🐿️ ${this.boops}`),qt("goal").innerHTML=this.target?`Nearest: <b>${this.target.icon} ${this.target.name}</b> · ${Math.round(this.dist()*1.094)} yd`:"You’ve sniffed <b>everything</b>!"}mapDots(t){for(const e of On)t(e.sx,e.sz,this.stamps.has(e.id)?"#7bc950":"#ff5fa2",6);for(const e of this.gold)t(e.x,e.z,"#ffc21a",3);for(const e of Ut)e!==he&&t(e.x,e.z,Fn[e.id].dot||Fn[e.id].kart[0],9)}}Gu.prototype.mapDots=function(n){n(this.target.sx,this.target.sz,"#ff5fa2",8)};function jr(n){Bu(),Vl(n==="duo"||n==="sniff"&&Ee.two?2:1),G2(n!=="sniff"),document.body.classList.toggle("manual",n==="sniff"),Ut.forEach(t=>t.setChar(Le[t.i])),we(Ut[0]),Br(),Uu(),qt("tr").hidden=!1,Ne(()=>{qt("hud").hidden=!1;for(const t of["place","lap","timer","goal","item","big","toast"])qt(t).textContent="";qt("timer").classList.remove("hurry"),qt("wrong").classList.remove("on"),F.meter=50}),At=n==="race"||n==="duo"?new xi(Ee.course):n==="pasty"?new Gu:new nv,Ne(()=>{Pt.camA=F.a,Pt.camY=F.y,Pt.snap=!0,Pt.stuck=0,Gs.lift()}),At.rivals||(sv(),ov()),Gr=performance.now()}function $l(n){if(!At||_s)return;const t=he;Ut[n]&&we(Ut[n]),At.over||(At.respawn(),At.lost=0,Pt.camA=F.a,Pt.snap=!0,Gs.lift()),we(t)}const iv=["#c0392b","#2e6fb0","#e8e4da","#4f6b4a","#d6a53a","#2f343b","#8c8f94","#6fa8a0"];function sv(){for(let n=0;n<20;n++){const t=w2(iv[n%8],n%5===1?1:n%5===3?2:0);tn.add(t),Kr.push({m:t,live:!1,hop:0,x:0,z:0,y:0})}}function rv(n){const t=Ut[Math.random()*Ut.length|0];for(let e=0;e<30;e++){const i=It.ways[Math.random()*It.ways.length|0];if(!/residential|secondary$|tertiary$|motorway$/.test(i.c))continue;const s=Math.random()*(i.n.length-1)|0,r=It.nodes[i.n[s]];if(!(Math.hypot(r[0]-t.x,r[1]-t.z)>430||Ut.some(o=>Math.hypot(r[0]-o.x,r[1]-o.z)<110))){Object.assign(n,{live:!0,from:i.n[s],to:i.n[s+1],way:It.ways.indexOf(i),t:0,v:7+Math.random()*5,stop:0,x:r[0],z:r[1],a:null,y:i.h?i.h[s]:It.terrain(r[0],r[1])});return}}}const Vu=(n,t)=>Ut.length<2||Math.hypot(Ut[0].x-n,Ut[0].z-t)<=Math.hypot(Ut[1].x-n,Ut[1].z-t)?Ut[0]:Ut[1];function av(n){for(const t of Kr){if(we(Vu(t.x,t.z)),(!t.live||Math.hypot(t.x-F.x,t.z-F.z)>480)&&(t.live=!1,rv(t),t.m.visible=t.live,!t.live))continue;const e=It.nodes[t.from],i=It.nodes[t.to],s=Math.hypot(i[0]-e[0],i[1]-e[1])||1,r=It.ways[t.way],a=(i[0]-e[0])/s,o=(i[1]-e[1])/s;t.stop-=n;const c=F.x-t.x,l=F.z-t.z,f=c*a+l*o,h=Math.hypot(c,l),u=f>0&&f<14&&Math.abs(c*o-l*a)<2.4;if(t.stop<=0&&!u&&(t.t+=t.v*(r.c==="motorway"?1.8:1)*n/s),t.t>=1){const S=It.adj[t.to].filter(L=>L.to!==t.from&&/residential|secondary|tertiary|motorway|trunk|unclass/.test(It.ways[L.way].c));if(!S.length){t.live=!1;continue}const y=S[Math.random()*S.length|0];t.from=t.to,t.to=y.to,t.way=y.way,t.t=0}const d=-Math.min(2.6,r.w*.24),p=en(e[0],i[0],t.t)+o*d,v=en(e[1],i[1],t.t)-a*d,g=t.a===null?1:Math.min(1,n*5);t.x+=(p-t.x)*g,t.z+=(v-t.z)*g;const m=Math.atan2(a,o);t.a=t.a===null?m:t.a+gs(m-t.a)*Math.min(1,n*4);let _;if(r.h){const S=r.n.indexOf(t.from),y=r.n.indexOf(t.to);_=en(r.h[S],r.h[y],Yn(t.t,0,1))+.16}else _=It.terrain(t.x,t.z)+.14;if(t.y+=(_-t.y)*Math.min(1,n*10),t.hop=Math.max(0,t.hop-n*1.6),t.m.position.set(t.x,t.y+Math.sin(t.hop*Math.PI)*2.2,t.z),t.m.rotation.set(Math.sin(t.hop*9)*.15,t.a,0),h<4.4&&Math.abs(t.y-F.y)<1.7&&t.hop<=0)for(const S of[-1.25,0,1.25]){const y=t.x+Math.sin(t.a)*S,L=t.z+Math.cos(t.a)*S,N=F.x-y,H=F.z-L,G=Math.hypot(N,H)||1,w=2;if(G<w){const E=N/G,x=H/G;F.x=y+E*w,F.z=L+x*w;const M=F.vx*E+F.vz*x;M<0&&(F.vx-=E*M*1.5,F.vz-=x*M*1.5,M<-4&&(fe.bump(Math.min(1,-M/25)),fe.honk(),Pt.shake=.35,t.stop=2))}}}}function ov(){for(let n=0;n<16;n++){const t=E2();tn.add(t),Zr.push({m:t,live:!1,x:0,z:0,a:0,hop:0,fear:0})}}function cv(n){for(const t of Zr){we(t.live?Vu(t.x,t.z):Ut[Math.random()*Ut.length|0]);const e=Math.hypot(t.x-F.x,t.z-F.z);if(!t.live||e>150){const s=F.a+(Math.random()-.5)*2.6,r=45+Math.random()*80;t.x=F.x+Math.sin(s)*r,t.z=F.z+Math.cos(s)*r,t.live=!It.inBuilding(t.x,t.z,1),t.m.visible=t.live,t.fear=0;continue}e<13&&t.fear<=0&&(t.fear=1.6,t.a=Math.atan2(t.x-F.x,t.z-F.z)+(Math.random()-.5)*1.8),t.fear-=n;const i=t.fear>0?13:0;if(i){t.x+=Math.sin(t.a)*i*n,t.z+=Math.cos(t.a)*i*n;const s={x:t.x,z:t.z};It.collide(s,.3,It.terrain(t.x,t.z))&&(t.a+=2,t.x=s.x,t.z=s.z)}else Math.random()<n*.4&&(t.a+=(Math.random()-.5)*2);t.m.position.set(t.x,It.surface(t.x,t.z,F.y+2).h+(i?Math.abs(Math.sin(ve*16+t.x))*.35:0),t.z),t.m.rotation.y=t.a,t.m.scale.setScalar(1.35),e<2&&Math.abs(t.m.position.y-F.y)<2&&(t.live=!1,t.m.visible=!1,fe.boop(),fv(t.x,t.m.position.y+1,t.z),F.meter=Math.min(100,F.meter+15),At.boops!==void 0&&(At.boops++,re.set("boops",At.boops)),At.money!==void 0&&(At.money+=2),je("Boop! Tag, you’re it!",1))}}const oc={},Wu=n=>{if(!oc[n]){const t=new Wt(n);oc[n]=[t.r,t.g,t.b]}return oc[n]};function Kl(n,t,e,i,s,r=4){var o;const a=((o=_n[n])==null?void 0:o.fx)||[["star","#ffd23f"]];for(let c=0;c<s;c++){const[l,f]=a[c%a.length],h=Math.random()*6.28;fn.add(t,e,i,Math.cos(h)*r*Math.random(),2+Math.random()*r,Math.sin(h)*r*Math.random(),.55,.9+Math.random()*.4,...Wu(f),1,.2,5,Gi[l],(Math.random()-.5)*5)}}function lv(n,t,e){const i=new Wt().setHSL(Math.random(),1,.65),s=Math.random()<.3?Gi.heart:Gi.star;for(let r=0;r<34;r++){const a=Math.random()*2-1,o=Math.random()*6.28,c=Math.sqrt(1-a*a),l=5+Math.random();fn.add(n,t,e,Math.cos(o)*c*l,a*l,Math.sin(o)*c*l,.5,1.1+Math.random()*.4,i.r,i.g,i.b,1,-.4,3,s,2)}}function Bi(n,t,e,i){for(let s=0;s<i;s++){const r=Math.random()*6.28,a=2+Math.random()*4;fn.add(n,t,e,Math.cos(r)*a,2+Math.random()*4,Math.sin(r)*a,.35,.5+Math.random()*.3,1,.8+Math.random()*.2,.3,1,-.4,9,Gi.star,6)}}function fv(n,t,e){for(let i=0;i<12;i++)fn.add(n,t,e,(Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4,.55,.9,1,.35,.6,1,-.3,2,Gi.heart)}function Xu(n=14){const t=new Wt().setHSL(Math.random(),.9,.6);fn.add(F.x+(Math.random()-.5)*n,F.y+(n<9?2:6)+Math.random()*5,F.z+(Math.random()-.5)*n,(Math.random()-.5)*5,2,(Math.random()-.5)*5,.4,2.6,t.r,t.g,t.b,1,0,4,Gi.paper,7)}const $a=[];function qu(n){const t=new se(new We(1,.035,6,48).rotateX(Math.PI/2),new rn({color:16769658,transparent:!0}));t.position.set(F.x,F.y+.9,F.z),pe.add(t),$a.push({m:t,R:n,t:0})}function ns(){const n=new _e;n.add(new se(ns.g||(ns.g=new Cn(1.25,1.25,1.25)),ns.m||(ns.m=new ln({color:16748484,transparent:!0,opacity:.55,emissive:16723846,emissiveIntensity:.35}))));const t=uo(!0,.75);return t.rotation.z=.6,n.add(t),n}function hv(n=0){!At||_s||!Ut[n]||(we(Ut[n]),uv(),we(Ut[0]))}function uv(){if(!At.over){if(At.item&&At.use()){Pt.bark=1;return}if(!(Pt.barkCd>0)){Pt.barkCd=.55,Pt.bark=1,Hr(he.id),qu(14),Kl(he.id,F.x,F.y+2,F.z,12);for(const n of Kr)n.live&&Math.hypot(n.x-F.x,n.z-F.z)<22&&n.hop<=0&&(n.hop=1,setTimeout(fe.honk,200));for(const n of Zr)n.live&&Math.hypot(n.x-F.x,n.z-F.z)<30&&(n.fear=2,n.a=Math.random()*6.28);if(At.rivals)for(const n of At.rivals)Math.hypot(n.x-F.x,n.z-F.z)<7&&(n.want=Yn(n.lane+(Math.random()<.5?-3:3),-4,4),n.v*=.8)}}}function pl(n,t){if(ve+=n,yi.time.value=ve,t&&Ut.forEach((e,i)=>t[i]&&Object.assign(e.input,t[i])),At!=null&&At.podium){const e=At.podium;if((e.next-=n)<0){e.next=.55+Math.random()*.5;const i=(Math.random()-.5)*16;lv(e.x+Math.cos(e.a)*i-Math.sin(e.a)*4,e.y+5+Math.random()*4,e.z-Math.sin(e.a)*i-Math.cos(e.a)*4)}fn.update(n),fl.update(ve);return}Ne(()=>dv(n)),At&&(At.update(n),we(Ut[0]),Kr.length&&av(n),Zr.length&&cv(n),we(Ut[0]),Ne(()=>pv())),ro>0&&(ro-=n)<=0&&(qt("card").hidden=!0);for(let e=$a.length;e--;){const i=$a[e];i.t+=n*2.2,i.m.scale.setScalar(1+i.R*i.t),i.m.material.opacity=1-i.t,i.t>=1&&(pe.remove(i.m),i.m.geometry.dispose(),$a.splice(e,1))}fn.update(n),ll.update(ve),fl.update(ve)}function dv(n){var e;if(Pt.barkCd-=n,Pt.bark=Math.max(0,Pt.bark-n*3.2),Pt.shake=Math.max(0,Pt.shake-n*1.6),(Pt.toastT-=n)<0&&qt("toast").classList.remove("on"),!At)return;const t=At.over?{steer:0,gas:0,brake:Math.abs(F.speed)>1?.5:0}:At.go?so:{steer:0,gas:0,brake:0};At.go&&F.step(n,t),Pt.stuck=At.go&&!At.over&&t.gas>.5&&!t.brake&&Math.abs(F.speed)<2.5&&!F.spin?(Pt.stuck||0)+n:0,Pt.stuck>2.2&&(Pt.stuck=0,$l(),je("Back on the road!",1.2));for(const i of F.events)i==="bump"?(fe.bump(F.impact),Pt.shake=F.impact*.7):i==="turbo"||i==="turbo2"?fe.turbo():i==="bigair"?(je("BIG AIR! +Zoomies",1.2),fe.gold()):(e=fe[i])==null||e.call(fe);F.events.length=0}function pv(){const n=[Math.sin(F.a),Math.cos(F.a)],t=F.x-n[0]*.75,e=F.z-n[1]*.75,i=Math.abs(F.speed),s=Zs==="xmas";if(F.air)Gs.lift();else{if(F.drift||Math.abs(F.lat)>4.5)for(const r of pi.bike?[0]:[-.68,.68]){const a=t+n[1]*r,o=e-n[0]*r;F.road&&Gs.mark(r,a,F.y+.06,o,F.a);const c=F.charge>1.7?[1,.35,.75]:F.charge>.75?[.35,.8,1]:[.9,.88,.85];fn.add(a,F.y+.2,o,(Math.random()-.5)*2,1+Math.random()*2,(Math.random()-.5)*2,F.charge>.75?.34:.7,.4,...c,F.charge>.75?.95:.4,1.4)}else Gs.lift();!F.road&&i>7&&Math.random()<.7&&fn.add(t,F.y+.2,e,(Math.random()-.5)*3,1.5,(Math.random()-.5)*3,.9,.7,...s?[.95,.97,1]:[.72,.6,.42],.5,2)}if(F.boost>0&&(Pt.fx=(Pt.fx||0)+1)%4===0){const r=_n[he.id].fx,[a,o]=r[(Pt.fx>>2)%r.length],c=Math.random()-.5;fn.add(F.x-n[0]*1.5+n[1]*c*1.8,F.y+.6,F.z-n[1]*1.5-n[0]*c*1.8,n[1]*c*4,1.5+Math.random()*2,-n[0]*c*4,.5,.9,...Wu(o),1,.5,2,Gi[a],c*8)}if(F.drift&&F.charge>.75&&(Pt.fx=(Pt.fx||0)+1)%5===0&&fn.add(t,F.y+.3,e,(Math.random()-.5)*5,3,(Math.random()-.5)*5,.3,.5,...F.charge>1.7?[1,.35,.75]:[.35,.8,1],1,-.5,9,Gi.star,9),F.boost>0)for(const r of[-.27,.27])fn.add(F.x-n[0]*1.45+n[1]*r,F.y+.85,F.z-n[1]*1.45-n[0]*r,-n[0]*3,.4,-n[1]*3,.55,.22,1,.5+Math.random()*.4,.25,.95,-.7)}const Eh=new Mn(0,0,0,"YXZ");function Zl(n,t,e,i,s,r,a){n.root.position.set(t,e,i),Eh.set(r,s,a),n.root.quaternion.setFromEuler(Eh)}function Yu(n,t,e,i){let s=9,r=0;const a=(o,c,l)=>{if(o===n)return;const f=c-t,h=l-e,u=Math.hypot(f,h);if(u<s){const d=gs(Math.atan2(f,h)-i);Math.abs(d)<2.2&&(s=u,r=Yn(d,-.95,.95))}};for(const o of Ut)a(o.m,o.x,o.z);if(At!=null&&At.rivals)for(const o of At.rivals)a(o.m,o.x,o.z);return r}function $u(){for(const n of pe.children)n.visible&&n!==Ae.group&&n.updateMatrixWorld()}function mv(n){const t=At.podium,e=innerHeight>innerWidth,i=Math.sin(ve*.35)*.3,s=Math.max(11.5,12.8*innerHeight/innerWidth);for(const o of t.cast){const c=Math.max(0,Math.sin(ve*(o.place?5:7)+o.place*2)),l=o.place>2?0:c*(o.place?.16:.42);l<.02&&o.up&&Ks(o.m,1.3),o.up=l>.05,Zl(o.m,o.x,o.y+l,o.z,o.a,0,0),Fl(o.m,{speed:0,steer:Math.sin(ve*2+o.place)*.5,bark:0},ve,n),o.m.blob.visible=!Be.shadow,xu(o.m,Math.min(o.m.layers,Be.fur))}we(Ut[0]),te.fov=45,te.aspect=innerWidth/innerHeight,te.position.set(t.x+Math.sin(t.a+i)*s,t.y+3.1+(s-11.5)*.18,t.z+Math.cos(t.a+i)*s),te.lookAt(t.x,t.y+(e?.4:.15),t.z),te.updateProjectionMatrix();const r=innerHeight*io/(2*Math.tan(te.fov*Math.PI/360));fn.m.uniforms.h.value=ki.u.h.value=r,hs.mesh.position.copy(te.position),ki.u.c.value.copy(te.position),ki.u.t.value=ve;const a=hs.u.sun.value;Xe.target.position.set(t.x,t.y,t.z),Xe.position.set(t.x+a.x*200,t.y+a.y*200,t.z+a.z*200),Ae.lod(te.position.x,te.position.z,pe.fog.far,Be.near),$u(),mn.setViewport(0,0,innerWidth,innerHeight),mn.setScissor(0,0,innerWidth,innerHeight),mn.render(pe,te)}function ml(n){if(At!=null&&At.podium)return mv(n);if(Ne(()=>gv(n)),At!=null&&At.rivals)for(const e of At.rivals){const i=e.at(e.s),s=Math.atan2(e.P[(Math.floor(e.s)+1)%e.n].y-e.P[Math.floor(e.s)%e.n].y,i.l);Zl(e.m,e.x,e.y,e.z,e.a+(e.spin>0?e.spin*11:0),-s,0),Fl(e.m,{speed:e.v,steer:e.steer,lean:e.steer*.08,boost:e.boost>0,bark:0,look:Yu(e.m,e.x,e.z,e.a)},ve,n)}for(const e of[...Ut.map(i=>i.m),...Object.values(Ui)])e.blob.visible=!Be.shadow,e.caster.visible=Be.shadow>0;const t=(e,i,s,r,a,o)=>{e.bike&&(e.ribbon||(e.ribbon=new U2(pe,e.glow))).update(i-Math.sin(a)*1.3,s,r-Math.cos(a)*1.3,!!At&&Math.abs(o)>5)};if(At!=null&&At.rivals)for(const e of At.rivals)t(e.m,e.x,e.y,e.z,e.a,e.v);for(const e of Ut)t(e.m,e.x,e.y,e.z,e.kart.a,e.kart.speed);$u(),Ne(()=>xv(n))}function gv(n){const t=F.spin>0?F.spin*12:0;Zl(pi,F.x,F.y,F.z,F.a+t,F.pitch,-F.roll),Fl(pi,{speed:F.speed,steer:At&&!At.over?F.steer:Math.sin(ve)*.3,lean:F.drift?F.drift*.13:F.steer*Math.min(1,F.speed/30)*.07,air:F.air&&!F.hop,boost:F.boost>0,bark:Pt.bark,look:At?Yu(pi,F.x,F.z,F.a):0},ve,n),F.drift?pi.body.rotation.y+=(F.drift*.3-pi.body.rotation.y)*Math.min(1,n*9):pi.body.rotation.y+=-pi.body.rotation.y*Math.min(1,n*9),cl.visible=F.shield>0,cl.position.set(F.x,F.y+1,F.z)}function xv(n){var d;if(At){const p=At.over&&At.id==="race",v=Yn(F.speed/sl,0,1),g=Pt.snap?1:Math.min(1,n*(F.drift?3.2:5.5));Pt.camA+=gs((p?F.a+Math.PI*.85:F.a)-Pt.camA)*(p?Math.min(1,n*1.8):g),Pt.camY+=(F.y-Pt.camY)*(Pt.snap?1:Math.min(1,n*9));const m=(p?5:5.4+v*1.5)*(te.aspect<1?1.15:1);let _=m;for(let E=2;E<=m;E+=.6)if(It.inBuilding(F.x-Math.sin(Pt.camA)*E,F.z-Math.cos(Pt.camA)*E,.35)){_=Math.max(2.2,E-.7);break}Pt.camD=Pt.snap||_<Pt.camD?_:en(Pt.camD,_,Math.min(1,n*3));const S=Pt.shake*.35,y=2.35+(m-Pt.camD)*.35+(F.air&&!F.hop?.4:0),L=F.x-Math.sin(Pt.camA)*Pt.camD,N=F.z-Math.cos(Pt.camA)*Pt.camD;let H=It.surface(L,N,Pt.camY+2.5,{}).h+1,G=0;for(let E=1;E<=Pt.camD+1;E+=1)for(const x of[-1.3,0,1.3]){const M=It.surface(F.x-Math.sin(Pt.camA)*E+Math.cos(Pt.camA)*x,F.z-Math.cos(Pt.camA)*E-Math.sin(Pt.camA)*x,Pt.camY+2.5,{});M.ramp&&(G=Math.max(G,M.h+1.7-Pt.camY-y))}Pt.lift=en(Pt.lift||0,G,Pt.snap?1:Math.min(1,n*6)),H=Math.max(H,Pt.camY+y+Pt.lift),te.position.set(L+(Math.random()-.5)*S,Math.max(H,Pt.camY+y)+(Math.random()-.5)*S,N+(Math.random()-.5)*S),te.lookAt(F.x+Math.sin(Pt.camA)*3.5,Pt.camY+1.35,F.z+Math.cos(Pt.camA)*3.5);const w=60+v*12+(F.boost>0?9:0);if(te.fov+=(w-te.fov)*(Pt.snap?1:Math.min(1,n*5)),Pt.snap=!1,At.rivals&&!At.go){const E=Yn((4.6-At.count)/3.3,0,1),x=1-E*E*(3-2*E);if(x>0){const M=Pt.camA+(he.i?1:-1)*x*2.75,T=en(Pt.camD,4.1,x),R=en(y,1.7,x);te.position.set(F.x-Math.sin(M)*T,Math.max(F.y+R,It.surface(F.x-Math.sin(M)*T,F.z-Math.cos(M)*T,F.y+2.5,{}).h+.7),F.z-Math.cos(M)*T);const D=3.5*(1-x);te.lookAt(F.x+Math.sin(Pt.camA)*D,Pt.camY+en(1.35,1.05,x),F.z+Math.cos(Pt.camA)*D),te.fov=en(te.fov,50,x)}}At.rivals&&(Pt.odd=!Pt.odd)&&Tr.show(At.P,At.idx,!0,ve,It),qt("speedlines").style.opacity=F.boost>0?.55:0}else{const p=(ve-(Pt.t0||0))*.05,v=F.a+.5+Math.sin(p*2.2)*.5,g=innerHeight>innerWidth;te.fov=42;const m=(g?9:5.6)*(Xl?g?.8:.86:1);te.position.set(F.x+Math.sin(v)*m,F.y+1.75,F.z+Math.cos(v)*m),te.lookAt(F.x,F.y+(g?-.75:.75),F.z),Pt.snap=!0}if(At||(qt("speedlines").style.opacity=0),te.aspect<1){const p=te.fov;te.fov=Math.min(84,p+(1-te.aspect)*26),te.updateProjectionMatrix(),te.fov=p}else te.updateProjectionMatrix();const t=he.view,e=t.h*io/(2*Math.tan(te.fov*Math.PI/360));fn.m.uniforms.h.value=ki.u.h.value=e,hs.mesh.position.copy(te.position);const i=hs.u.sun.value,s=150/1024*8,r=Math.round((F.x+Math.sin(Pt.camA)*30)/s)*s,a=Math.round((F.z+Math.cos(Pt.camA)*30)/s)*s;Xe.target.position.set(r,F.y,a),Xe.position.set(r+i.x*200,F.y+i.y*200,a+i.z*200),ki.u.c.value.copy(te.position),ki.u.t.value=ve;for(const p of[hs.mesh,Xe,Xe.target])p.updateMatrixWorld();(d=At==null?void 0:At.showBeacon)==null||d.call(At),Ae.lod(te.position.x,te.position.z,pe.fog.far,Be.near);for(const p of Ut)p.trail.m.visible=p===he&&!!p.trail.on;te.updateMatrixWorld();const o=te.matrixWorld.elements,c=Math.hypot(o[8],o[10])||1,l=-o[8]/c,f=-o[10]/c,h=(p,v,g,m)=>{const _=v-te.position.x,S=g-te.position.z,y=Math.hypot(_,S);if(p.root.visible=!At||y<pe.fog.far&&_*l+S*f>-3,xu(p,Math.min(m,Be.fur,y>70?2:y>30?5:p.layers)),p.far!==(p.far=y>34))for(const L of p.extras)L.visible=!p.far};if(At!=null&&At.rivals)for(const p of At.rivals)h(p.m,p.x,p.z,10);for(const p of Ut)h(p.m,p.x,p.z,p===he?99:10);const u=innerHeight-t.y-t.h;mn.setViewport(t.x,u,t.w,t.h),mn.setScissor(t.x,u,t.w,t.h),mn.render(pe,te)}let gl=0;function Ku(n){!At||(gl+=n)<.05||(gl=0,Ne(_v))}const vv={ball:"THROW",mud:"DROP",steak:"EAT",howl:"HOWL"};function _v(){var h,u;const n=At.item,t=n?Hu[n]:_n[he.id].icon;Pt.face!==t&&(Pt.face=t,qt("act").firstElementChild.textContent=t,qt("act").lastElementChild.textContent=n?vv[n]:_n[he.id].act,qt("act").classList.toggle("hot",!!n));const e=qt("mph").firstElementChild,i=String(Math.round(Math.abs(F.speed)*2.05));e.textContent!==i&&(e.textContent=i),qt("meter").firstElementChild.style.transform=`scaleX(${F.meter/100})`,qt("meter").classList.toggle("full",F.meter>99);const s=It.ways[F.way],r=F.road&&s?It.names[s.name]:"";if(r&&(Mi("street",r),Pt.st=1.5),Pt.st=(Pt.st||0)-.05,qt("street").style.opacity=Pt.st>0?1:0,(Be===ms[0]||Be===ms[1])&&(Pt.mapN=(Pt.mapN||0)+1)%2)return;const a=qt("map"),o=a.getContext("2d"),c=110,l=.62;o.setTransform(1,0,0,1,0,0),o.fillStyle="#5a7746",o.fillRect(0,0,220,220),o.translate(c,c+26),o.rotate(F.a+Math.PI),o.scale(l,l),o.translate(-F.x,-F.z),o.drawImage(Lu,It.x0,It.z0,It.w,It.h);const f=(h=At.mapPath)==null?void 0:h.call(At);f&&(o.strokeStyle="#ff5fa2",o.lineWidth=9,o.beginPath(),f.forEach(d=>o.lineTo(d.x,d.z)),At.rivals&&o.closePath(),o.stroke()),(u=At.mapDots)==null||u.call(At,(d,p,v,g)=>{const m=d-F.x,_=p-F.z,S=Math.hypot(m,_),y=148,L=S>y?y/S:1;o.fillStyle=v,o.strokeStyle="#fff",o.lineWidth=3,o.beginPath(),o.arc(F.x+m*L,F.z+_*L,g/l,0,7),o.fill(),o.stroke()}),o.setTransform(1,0,0,1,c,c+26),o.fillStyle="#e23b3b",o.strokeStyle="#fff",o.lineWidth=3,o.beginPath(),o.moveTo(0,-13),o.lineTo(9,10),o.lineTo(0,5),o.lineTo(-9,10),o.closePath(),o.fill(),o.stroke()}let Gr=0,Na=0,br=0,Ka=0;function Zu(n){requestAnimationFrame(Zu);const t=(n-Gr)/1e3,e=Math.min(.1,t);if(Gr=n,document.hidden)return;if(Su(),!si){Na+=e;let s=0;for(;Na>=1/60-1e-4&&s++<6;)pl(1/60),Na-=1/60;s>=6&&(Na=0)}ml(si?0:e),Ku(e);const i=Ut.reduce((s,r)=>Math.abs(r.kart.speed)>Math.abs(s.kart.speed)?r:s);Tu(i.kart.speed,i.input.gas,Ut.some(s=>s.kart.drift&&!s.kart.air),!!At&&!si&&!Ya(),!i.kart.road),Tn&&At&&!si&&t<.5&&(br+=t,++Ka>=60&&br>1.5&&(Tn.feed(Ka/br)&&(re.set("tier"+Ut.length,Tn.tier),re.set("scale"+Ut.length,Tn.scale),mo(Tn.tier)),Ka=br=0)),Cr&&(lc++,n-cc>1e3&&(Cr.textContent=`${Math.round(lc*1e3/(n-cc))} fps · ${Be.name}${Tn&&Tn.scale<1?" ×"+Tn.scale:""} · ${innerWidth}×${innerHeight} @${devicePixelRatio} · ${Gl}`,cc=n,lc=0))}let Cr=null,cc=0,lc=0;new URLSearchParams(location.search).has("fps")&&(Cr=document.createElement("div"),Cr.id="fps",document.body.append(Cr));j2().catch(n=>{console.error(n),qt("loadText").textContent="Bean dropped the map. Please reload the page."});
