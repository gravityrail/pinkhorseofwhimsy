// The light that everything shares: twilight sky, one soft low sun or moon with still shadows, warm windows, and the nearest fireflies.
// There are no three.js lights. Every surface calls lit() with the same uniforms, so nothing has to be rebuilt during play.
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const LAMPS = 6, SPAN = 62;
export const U = {
  uTime: { value: 0 }, uDusk: { value: 0 }, uSight: { value: 0 }, uDirect: { value: 0 }, uWind: { value: 1 }, uCat: { value: V() }, uFar: { value: 60 },
  uSunDir: { value: V(-.38, .42, -1).normalize() }, uSunCol: { value: V() }, uSkyCol: { value: V() }, uHorizon: { value: V() }, uGround: { value: V() }, uFogCol: { value: V() }, uGlowCol: { value: V() },
  uShadow: { value: null }, uShadowM: { value: new THREE.Matrix4() }, uShadowOn: { value: 1 }, uSoft: { value: 4 }, uTexel: { value: 1 / 2048 }, uOver: { value: null },
  uLamp: { value: Array.from({ length: LAMPS }, () => new THREE.Vector4(0, -99, 0, 0)) }, uLampN: { value: LAMPS }, uTrail: { value: null }, uFade: { value: 0 },
};
/** The colours of the evening, from the last of the sunset (0) to moonlight (1). */
const KEYS = {
  uSunCol: [[.4, .19, .12], [.15, .14, .22], [.15, .225, .42]], uSkyCol: [[.076, .118, .2], [.06, .1, .186], [.052, .092, .182]], uHorizon: [[.13, .09, .1], [.07, .075, .125], [.05, .08, .145]],
  uGround: [[.022, .024, .022], [.014, .019, .023], [.011, .016, .024]], uFogCol: [[.05, .062, .088], [.03, .045, .073], [.022, .04, .07]], uGlowCol: [[.6, .27, .16], [.27, .16, .2], [.13, .19, .3]],
};
export function evening(t) { U.uDusk.value = t; const k = Math.min(1.999, Math.max(0, t) * 2), i = Math.floor(k), f = k - i; for (const n in KEYS) { const a = KEYS[n][i], b = KEYS[n][i + 1]; U[n].value.set(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f); } }
evening(0);
/** Shared shader words. Colours are worked out in linear light and squeezed for the screen at the very end. */
export const COMMON = /* glsl */`
uniform float uTime,uDusk,uSight,uDirect,uTexel,uSoft,uShadowOn,uFar; uniform vec3 uSunDir,uSunCol,uSkyCol,uHorizon,uGround,uFogCol,uGlowCol,uCat; uniform highp sampler2DShadow uShadow; uniform sampler2D uOver; uniform mat4 uShadowM; uniform vec4 uLamp[${LAMPS}]; uniform int uLampN;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float shadowAt(vec3 p,vec3 n){ vec4 s=uShadowM*vec4(p+n*.12,1.); vec3 c=s.xyz*.5+.5; if(uShadowOn<.5||c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.) return 1.; c.z-=.0012; if(uSoft<2.) return texture(uShadow,c); float r=1.6*uTexel; return (texture(uShadow,c+vec3(-r,-r*.4,0.))+texture(uShadow,c+vec3(r*.4,-r,0.))+texture(uShadow,c+vec3(r,r*.4,0.))+texture(uShadow,c+vec3(-r*.4,r,0.)))*.25; }
/* how much open sky is overhead: r is the height of whatever stands here, blurred */
float openSky(vec3 p){ vec2 q=p.xz/${(SPAN * 2).toFixed(1)}+.5; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) return 1.; vec2 o=texture(uOver,q).rg; return 1.-o.g*smoothstep(-.5,2.5,o.r*60.-p.y)*.66; }
vec3 skyLight(vec3 n){ float t=max(0.,dot(normalize(vec3(uSunDir.x,.15,uSunDir.z)),n)); return mix(uGround,mix(uHorizon,uSkyCol,smoothstep(-.1,.9,n.y)),smoothstep(-.9,.35,n.y))+uGlowCol*t*t*.16; }
/* b colour, r roughness, n normal, v toward the eye (not unit), thin: how much light passes through (leaves), fur: soft bright edge */
vec3 lit(vec3 p,vec3 n,vec3 v,vec3 b,float r,float thin,float fur,float sh,float open){
  float far=length(v); v/=max(far,1e-4); vec3 h=normalize(uSunDir+v); float nl=dot(n,uSunDir),wrapd=max(0.,(nl+.25+fur*.25)/(1.25+fur*.25)),a=max(.05,r*r),nh=max(0.,dot(n,h)),d=nh*nh*(a*a-1.)+1.,sp=min(6.,a*a/(3.14159*d*d))*.25/(mix(.5,1.,max(0.,dot(h,v)))*(r*.7+.3)),nv=max(0.,dot(n,v)),fr=pow(1.-nv,5.);
  vec3 sun=uSunCol*sh,c=b*(skyLight(n)*open+sun*wrapd)+sun*sp*max(0.,nl)*(1.-fur*.7)*(1.-thin*.6)*.6;
  c+=b*thin*(sun*(pow(max(0.,dot(-v,uSunDir)),3.)*1.5+max(0.,-nl)*.55)+skyLight(-n)*open*.45);
  vec3 rf=reflect(-v,n); c+=skyLight(rf)*open*(.035+fr*.4)*(1.-r*.75)*(1.-thin)*(1.-thin); c+=b*fur*pow(1.-nv,2.5)*(uSkyCol*1.8*open+sun*.8);
  for(int i=0;i<${LAMPS};i++){ if(i>=uLampN) break; vec4 L=uLamp[i]; vec3 q=L.xyz-p; float s=dot(q,q),w=L.w*.5/(1.9+s*.7)*smoothstep(120.,20.,s); q/=sqrt(s+.01); float e=dot(n,q); vec3 lc=vec3(.92,1.,.34); c+=(b*(max(0.,(e+.3)/1.3)+thin*max(0.,-e)*.6)+pow(max(0.,dot(n,normalize(q+v))),24.)*(1.-r)*.35)*w*lc; }
  /* the kitchen window and the porch lamp */ vec3 w=vec3(15.,13.,59.)-p; float wd=dot(w,w); w/=sqrt(wd); c+=b*vec3(1.,.55,.22)*max(0.,(dot(n,w)+.2)/1.2+thin*.3)*smoothstep(-.1,.7,w.z)*95./(wd+90.)*open*.75;
  return c; }
/* evening mist: thicker low down, brighter toward the sunset, drifting */
vec3 mist(vec3 c,vec3 p,vec3 v){ float d=length(v); vec3 e=-v/max(d,1e-4); float low=exp(-max(0.,mix(p.y,cameraPosition.y,.4)+.2)*.34),drift=.55+.9*vnoise(p.xz*.09+vec2(uTime*.05,uTime*.021)),f=1.-exp(-d*(.0036+.0125*low*drift)); float toward=max(0.,dot(e,normalize(vec3(uSunDir.x,.06,uSunDir.z)))); vec3 m=uFogCol+uGlowCol*(pow(toward,6.)*.3+pow(toward,2.)*.04); return mix(c,m,f*.96); }
/* filmic curve, a little colour grading, and Tiger's hunting sight */
vec3 film(vec3 c){ c*=1.55; if(uSight>0.){ float g=dot(c,vec3(.25,.6,.15)); c=mix(c,g*vec3(.2,.62,.5)*.75,uSight*.88); } c=max(vec3(0.),c-.0015); c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l)*vec3(.94,1.,1.08),c,1.12-.3*uDusk*uDusk*(1.-uSight)); c=pow(max(c,0.),vec3(1./2.12)); return c+vec3(-.004,.0,.012)*(1.-l); }
vec4 finish(vec3 c,float a){ return uDirect>.5?vec4(film(c),a):vec4(c,a); }
`;
/** Grass, leaves and stems lean away from Tiger and stay trampled for a while. Read once per plant, at its root. */
export const BEND = /* glsl */`
uniform sampler2D uTrail; uniform float uWind;
vec4 trail(vec2 p){ return texture(uTrail,p/${(SPAN * 2).toFixed(1)}+.5); }
vec2 breeze(vec2 p){ float a=uTime*.9+p.x*.11+p.y*.16,g=.5+.5*sin(uTime*.23+p.x*.03); return (vec2(.35,.9)*(sin(a)*.6+.35)*(.3+.7*g)+vec2(sin(uTime*2.3+p.x*1.9),cos(uTime*2.7+p.y*2.1))*.13)*uWind; }
`;
export const shader = (o, uniforms = {}) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, ...o, uniforms: { ...U, ...uniforms }, vertexShader: 'precision highp sampler2DShadow;\n' + o.vertexShader, fragmentShader: 'precision highp sampler2DShadow;\n' + o.fragmentShader });
const pics = {}, loader = new THREE.TextureLoader();
/** Loads a picture. half: shrink it on small machines. */
export function picture(name, { half = false, repeat = true, r } = {}) { return pics[name] ||= new Promise((ok, no) => loader.load(`${import.meta.env.BASE_URL}art/${name}.webp`, t => { if (half) shrink(t); t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.anisotropy = half ? 2 : 6; t.colorSpace = THREE.NoColorSpace; ok(t); }, undefined, () => no(new Error('Could not load ' + name)))); }
export function shrink(t, k = .5) { const i = t.image, w = Math.max(4, i.width * k | 0), h = Math.max(4, i.height * k | 0), c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d', { willReadFrequently: false }).drawImage(i, 0, 0, w, h); t.image = c; t.needsUpdate = true; return t; }
