// Shared look: one sun, one haze and one palette for the city, the aircraft and the sky.
// Colours are worked out directly in screen space, which is cheap and predictable on slow machines.
import * as THREE from 'three';
import { SPAN } from './layout.js';
const C = h => new THREE.Color(h);
export const U = {
  uTime: { value: 0 }, uSun: { value: new THREE.Vector3(-.62, .3, -.72).normalize() }, uSunCol: { value: C(0) }, uAmbHi: { value: C(0) }, uAmbLo: { value: C(0) }, uFogLo: { value: C(0) }, uFogHi: { value: C(0) }, uZen: { value: C(0) }, uFogK: { value: 0 }, uLit: { value: 0 }, uStars: { value: 0 }, uTex: { value: null },
};
export const THEMES = {
  dusk: { sun: '#ffb574', hi: '#8f8fae', lo: '#6b4b55', fogLo: '#b4694a', fogHi: '#e2a184', zen: '#355a8c', k: .00068, lit: .95, stars: .25 },
  night: { sun: '#5f78c8', hi: '#4a4f86', lo: '#4a2c58', fogLo: '#7a2f6a', fogHi: '#32386e', zen: '#090d2b', k: .00074, lit: 1.35, stars: 1 },
  day: { sun: '#fff0cc', hi: '#9fb4c4', lo: '#8d7f6c', fogLo: '#c9b489', fogHi: '#bcdcdf', zen: '#3b8fc2', k: .0006, lit: .5, stars: 0 },
};
export function setTheme(id, haze = 1) { const t = THEMES[id]; U.uSunCol.value.set(t.sun); U.uAmbHi.value.set(t.hi); U.uAmbLo.value.set(t.lo); U.uFogLo.value.set(t.fogLo); U.uFogHi.value.set(t.fogHi); U.uZen.value.set(t.zen); U.uFogK.value = t.k * haze; U.uLit.value = t.lit; U.uStars.value = t.stars; }
export const AIR = /* glsl */`
uniform vec3 uSun,uSunCol,uAmbHi,uAmbLo,uFogLo,uFogHi; uniform float uFogK,uTime,uLit;
vec3 airCol(vec3 dir,float y){ vec3 c=mix(uFogLo,uFogHi,smoothstep(40.,720.,y)); float s=max(dot(dir,uSun),0.); return c+uSunCol*(pow(s,5.)*.3+pow(s,40.)*.25); }
float airAmt(float L,float y){ float f=1.-exp(-pow(L*uFogK,1.35)); float low=smoothstep(250.,10.,y); return 1.-(1.-f)*(1.-low*low*.96*min(1.,L/160.)); }
vec3 air(vec3 c,vec3 wp){ vec3 d=wp-cameraPosition; float L=length(d); return mix(c,airCol(d/L,wp.y),airAmt(L,wp.y)); }`;
const CITY_V = far => /* glsl */`
in float layer; in vec4 color; ${far ? 'in vec2 blockAt; uniform vec2 uOff[8];' : ''}
out vec2 vUv; out vec3 vWp; out vec4 vCol; flat out float vLayer; out vec3 vLight; uniform vec3 uSun,uSunCol,uAmbHi,uAmbLo;
void main(){ vUv=uv; vLayer=layer; vCol=color; vec3 p=position;
${far ? `vec2 b=blockAt+${SPAN}.*floor((cameraPosition.xz-blockAt)/${SPAN}.+.5)+uOff[gl_InstanceID]*${SPAN}.; p.xz+=b; vec4 wp=vec4(p,1.);` : 'vec4 wp=modelMatrix*vec4(p,1.);'}
vWp=wp.xyz; float high=smoothstep(120.,560.,wp.y); vec3 n=normal; float s=max(dot(n,uSun),0.);
vLight=mix(uAmbLo,uAmbHi,.35+.4*n.y+.35*high)*(.62+.5*high)+uSunCol*s*(.18+.95*high)+uSunCol*.1*high*(n.x*.5+.5);
gl_Position=projectionMatrix*viewMatrix*wp; }`;
const CITY_F = /* glsl */`
precision highp sampler2DArray; uniform sampler2DArray uTex; in vec2 vUv; in vec3 vWp; in vec4 vCol; flat in float vLayer; in vec3 vLight; out vec4 o; ${AIR}
float h(vec2 p){ p=fract(p*vec2(.1031,.1103)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*17.); }
void main(){ vec4 t=texture(uTex,vec3(vUv,vLayer)); vec3 c=t.rgb*vCol.rgb*vLight*1.35; float g;
if(vLayer<9.5){ float L=distance(vWp,cameraPosition), on=step(.52,h(floor(vUv*8.)+floor(vWp.y*.004)*7.)); g=t.a*mix(on,.42,smoothstep(350.,900.,L))*uLit*(1.-.35*smoothstep(500.,1400.,L)); c+=t.rgb*vec3(1.25,.92,.52)*g; }
else if(vLayer<12.5){ g=t.a*(.75+.45*uLit); float f=.92+.08*sin(uTime*3.+floor(vWp.x*.05)*9.); c=t.rgb*(.25*vLight+g*f*1.15); }
else c=mix(c,vCol.rgb*(.8+.5*uLit),vCol.a);
o=vec4(air(c,vWp),1.); }`;
export const cityMat = () => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, vertexShader: CITY_V(false), fragmentShader: CITY_F });
export const farMat = off => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...U, uOff: { value: off } }, vertexShader: CITY_V(true), fragmentShader: CITY_F });
/** Aircraft paint. `fx` per vertex: 0 paint, 1 glow, 2 and 3 alternate flashing, 4 and up run in sequence. */
export function craftMat(kind = 'fleet') {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, vertexShader: /* glsl */`
in vec3 color; in float fx; ${kind === 'fleet' ? 'in vec4 extra;' : 'in vec4 lane; in vec4 ride;'} out vec3 vC,vN,vWp; out float vG,vHit,vShine; uniform float uTime;
void main(){ vC=color; vec3 p=position${kind === 'fleet' ? '' : '*1.55'},n=normal; vec4 wp; float ph=0.; vHit=0.;
${kind === 'fleet' ? `wp=instanceMatrix*vec4(p,1.); n=normalize(mat3(instanceMatrix)*n); ph=extra.y; vHit=extra.x; if(color.r>.98&&color.g<.02&&color.b>.98) vC=vec3(extra.z,fract(extra.w),floor(extra.w)/255.);` : `
 float along=mod(lane.w+ride.x*uTime,${SPAN}.); vec2 cam=cameraPosition.xz; float a=lane.x>.5?cam.y:cam.x,b=lane.x>.5?cam.x:cam.y; along+=${SPAN}.*floor((a-along)/${SPAN}.+.5); float l=lane.y+${SPAN}.*floor((b-lane.y)/${SPAN}.+.5);
 float d=sign(ride.x); vec3 q=vec3(p.x*d,p.y,p.z*d); vec3 m=vec3(n.x*d,n.y,n.z*d); float y=lane.z+sin(uTime*1.3+lane.w)*.5;
 if(lane.x>.5){ wp=vec4(l-q.x,q.y+y,along-q.z,1.); n=vec3(-m.x,m.y,-m.z); } else { wp=vec4(along-q.z,q.y+y,l+q.x,1.); n=vec3(-m.z,m.y,m.x); } if(color.r>.98&&color.g<.02&&color.b>.98) vC=ride.yzw;`}
vN=n; vWp=wp.xyz; float f=fx; vG=f<.5?0.:f<1.5?1.:f<2.5?step(.0,sin(uTime*15.+ph)):f<3.5?step(.0,-sin(uTime*15.+ph)):.25+.95*pow(.5+.5*cos((f-4.)*6.2832-uTime*6.+ph),4.); gl_Position=projectionMatrix*viewMatrix*wp; }`,
    fragmentShader: /* glsl */`in vec3 vC,vN,vWp; in float vG,vHit; out vec4 o; ${AIR}
void main(){ vec3 n=normalize(vN),v=normalize(cameraPosition-vWp); float s=max(dot(n,uSun),0.),hi=smoothstep(60.,420.,vWp.y),r=pow(1.-max(dot(n,v),0.),3.); vec3 c=vC*(mix(uAmbLo,uAmbHi,n.y*.5+.5)*1.35+uSunCol*s*(.45+.65*hi)); c+=vC*.13; vec3 hv=normalize(uSun+v); c+=uSunCol*pow(max(dot(n,hv),0.),40.)*.55; c+=mix(uFogLo,uFogHi,n.y*.5+.5)*r*.45; c=mix(c,vC*1.25+.12,vG); c=mix(c,vec3(1.,.95,.85),vHit*.6); float L=distance(vWp,cameraPosition); o=vec4(mix(c,air(c,vWp),.62),1.); }` });
}
export function makeSky(fancy) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(4000, 24, 16), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: U, defines: fancy ? { FANCY: 1 } : {}, vertexShader: 'out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position=p.xyww; }', fragmentShader: /* glsl */`
in vec3 vD; out vec4 o; uniform vec3 uZen; uniform float uStars; ${AIR}
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
vec4 ball(vec3 d,vec3 c,float r,vec3 a,vec3 b,float bands){ vec3 u=normalize(cross(vec3(.25,1.,.1),c)),w=cross(c,u); vec2 q=vec2(dot(d,u),dot(d,w))/r; float R=dot(q,q); if(R>1.||dot(d,c)<0.) return vec4(0.); vec3 N=normalize(u*q.x+w*q.y-c*sqrt(1.-R)); float lit=smoothstep(-.25,.7,dot(N,uSun)+.35); float b0=.5+.5*sin(q.y*bands+sin(q.x*3.+q.y*9.)*.6); return vec4(mix(a,b,b0)*(.25+.9*lit),smoothstep(1.,.97,R)); }
void main(){ vec3 d=normalize(vD); float alt=smoothstep(500.,1300.,cameraPosition.y); vec3 hz=airCol(d,cameraPosition.y+d.y*1500.); vec3 zen=mix(uZen,uZen*.45,alt); vec3 c=mix(hz,zen,smoothstep(-.02,.62-.2*alt,d.y));
 float st=max(uStars,alt*.8)*smoothstep(.05,.4,d.y); if(st>.01){ vec2 q=d.xz/(d.y+.35)*70.; vec2 i=floor(q); float s=h(i); c+=step(.975,s)*smoothstep(.35,.0,length(fract(q)-.5))*st*(.6+.4*sin(uTime*2.+s*90.)); }
 vec3 P=normalize(vec3(.55,.42,-.74)); vec4 b=ball(d,P,.27,vec3(.93,.62,.42),vec3(.62,.36,.44),16.); vec3 ax=normalize(vec3(.35,.86,.3)); float den=dot(d,ax),t=dot(P,ax)/den; vec3 e=d*t-P; float rr=length(e)/.27; float ring=(den*dot(P,ax)>0.&&rr>1.35&&rr<2.25)?(.45+.4*sin(rr*38.))*smoothstep(1.35,1.42,rr)*smoothstep(2.25,2.1,rr):0.; float behind=step(1.,t);
 c=mix(c,vec3(1.,.85,.68),ring*.65*behind); c=mix(c,b.rgb,b.a*clamp(dot(b.rgb,vec3(.55))+.12,0.,.92)); c=mix(c,vec3(1.,.88,.7),ring*.75*(1.-behind)); vec4 m=ball(d,normalize(vec3(-.8,.5,.3)),.09,vec3(.6,.85,.85),vec3(.4,.62,.72),7.); c=mix(c,m.rgb,m.a*.9); m=ball(d,normalize(vec3(.1,.75,.62)),.045,vec3(1.,.75,.8),vec3(.85,.55,.65),5.); c=mix(c,m.rgb,m.a*.9);
 float s=dot(d,uSun); c+=uSunCol*(smoothstep(.9985,.9992,s)*.9+pow(max(s,0.),180.)*.5);
#ifdef FANCY
 if(d.y>.0){ vec2 q=d.xz/(d.y+.12)*vec2(1.1,2.6)+uTime*.006; float k=n(q*2.)*.55+n(q*4.7)*.3+n(q*11.)*.15; k=smoothstep(.52,.82,k)*smoothstep(.0,.12,d.y)*(1.-.7*alt); c=mix(c,mix(uFogHi,uSunCol,.35+.5*max(s,0.))*1.08,k*.6); }
#endif
 c=mix(c,hz,.92*smoothstep(.16,-.02,d.y)); o=vec4(c,1.); }` })); m.frustumCulled = false; m.renderOrder = -10; return m;
}
