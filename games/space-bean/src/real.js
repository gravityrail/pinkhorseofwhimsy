// The cinematic look: sculpted models with real materials, characters that breathe, blink and talk, and painted worlds that light them.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { U, V, rgb, LIGHTING } from './gfx.js';
import RIGS from './rigs.json';
const BASE = import.meta.env.BASE_URL, gl = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
/* ---------- loading ---------- */
const art = {}, wait = {}; /** Loads models by name. Each is kept for the rest of the game. */
export const sculpt = names => Promise.all([...new Set(names)].map(n => wait[n] ||= gl.loadAsync(`${BASE}art/${n}.glb`).then(g => { let m; g.scene.traverse(o => { if (o.isMesh) m = o; }); m.updateWorldMatrix(true, false); const M = m.material, geo = m.geometry; geo.applyMatrix4 && unpack(geo, m.matrixWorld); for (const t of [M.map, M.metalnessMap, M.normalMap]) { t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; } return art[n] = { geo, map: M.map, orm: M.metalnessMap, nor: M.normalMap }; }).catch(e => { delete wait[n]; throw e; })));
/** Undoes the file's number packing, so every model is in its own real size. */
function unpack(g, M) { const p = g.attributes.position, a = new Float32Array(p.count * 3), v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M).toArray(a, i * 3); } g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.computeBoundingSphere(); g.computeBoundingBox(); }
const pics = {}; export const picture = n => pics[n] ||= new Promise((ok, no) => new THREE.TextureLoader().load(`${BASE}art/${n}.webp`, t => { t.colorSpace = THREE.NoColorSpace; ok(pics['$' + n] = t); }, undefined, no)); export const got = n => pics['$' + n];
/* ---------- one material for all of it ---------- */
const RV = /* glsl */`out vec2 vU; out vec3 vV,vX,vY,vZ;
#ifdef FADE
out float vF;
#endif
uniform float uTime;
#include <skinning_pars_vertex>
void main(){ mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=m*instanceMatrix;
#endif
#ifdef FADE
vF=smoothstep(-228.,-170.,m[3].z)*smoothstep(168.,110.,m[3].z);
#endif
vec3 p=position; mat3 R=mat3(m);
#ifdef USE_SKINNING
mat4 K=getBoneMatrix(skinIndex.x)*skinWeight.x+getBoneMatrix(skinIndex.y)*skinWeight.y+getBoneMatrix(skinIndex.z)*skinWeight.z+getBoneMatrix(skinIndex.w)*skinWeight.w; K=bindMatrixInverse*K*bindMatrix; p=(K*vec4(p,1.)).xyz; R=R*mat3(K);
#endif
vec4 k=m*vec4(p,1.); vX=R[0]; vY=R[1]; vZ=R[2]; vU=uv; vV=cameraPosition-k.xyz; gl_Position=projectionMatrix*viewMatrix*k; }`;
const RF = /* glsl */`#ifdef FADE
in float vF;
#endif
in vec2 vU; in vec3 vV,vX,vY,vZ; out vec4 o; uniform sampler2D uMap,uOrm,uNor; uniform vec3 uTint,uGlowC; uniform float uFuzz; ${LIGHTING}
void main(){ vec3 b=texture(uMap,vU).rgb,m=texture(uOrm,vU).rgb,n=normalize(mat3(vX,vY,vZ)*(texture(uNor,vU).xyz*2.-1.)); b*=b;
b*=uTint; o=shade(b,m,n,vV,uFuzz,b*m.x*uGlowC);
#ifdef FADE
o.a*=vF;
#endif
}`;
export function real(n, { fuzz = 0, glow = 5, tint = '#ffffff', fade = false } = {}) { const a = art[n]; if (!a) throw new Error('Not loaded: ' + n); return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: RV, fragmentShader: RF, defines: fade ? { FADE: 1 } : {}, transparent: fade, uniforms: { ...U, uMap: { value: a.map }, uOrm: { value: a.orm }, uNor: { value: a.nor }, uFlash: { value: 0 }, uTint: { value: V(1, 1, 1) }, uFuzz: { value: fuzz }, uGlowC: { value: V(...rgb(tint)).multiplyScalar(glow) } } }); }
export const geoOf = n => art[n].geo; const many = {}, GLOW = { biscuit: 2.4, gate: 8, monument: 2, tree: .5 }, HUE = { tree: '#ffb090' }; /** Crowds share one material per model. */
export const realMany = (n, fade = false) => many[n + (fade ? '~' : '')] ||= real(n, { glow: GLOW[n] || 5, tint: HUE[n], fade }); export const prop = (n, o) => new THREE.Mesh(art[n].geo, real(n, o));
/* ---------- characters ---------- */
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/* Real eyeballs and eyelids. They sit in the head and share the character's lighting. */
const EV = /* glsl */`out vec3 vN,vV,vO; void main(){ vec4 k=modelMatrix*vec4(position,1.); vO=normalize(position); vN=normalize(mat3(modelMatrix)*normal); vV=cameraPosition-k.xyz; gl_Position=projectionMatrix*viewMatrix*k; }`;
const EF = /* glsl */`in vec3 vN,vV,vO; out vec4 o; uniform vec3 uTint,uIris,uSkin; uniform float uLidded,uSlit,uIrisR; ${LIGHTING}
void main(){ vec3 n=normalize(vN); if(uLidded>.5){ float l=1.-abs(vO.y),k=.8+.2*sin(vO.x*38.+sin(vO.y*13.)*3.)*sin(vO.y*31.); vec3 c=mix(uSkin*k,vec3(.05,.03,.025),smoothstep(.86,.97,l)); o=shade(c*uTint*mix(.6,1.,smoothstep(1.,.5,l)),vec3(0.,.9,0.),n,vV,.45,vec3(0.)); return; }
vec2 d=vO.xy/uIrisR; float r=length(d),f=step(0.,vO.z),pup=length(d*vec2(mix(1.,3.2,uSlit),mix(1.,1.05,uSlit))),ray=.82+.18*sin(atan(d.y,d.x)*23.+sin(atan(d.y,d.x)*7.)*2.); vec3 white=mix(vec3(.62,.56,.5),vec3(.1,.06,.05),smoothstep(.7,1.,length(vO.xy)));
vec3 iris=uIris*ray*mix(1.5,.45,smoothstep(.35,1.,r))*(1.+.7*smoothstep(.3,-.8,d.y)); iris=mix(iris,vec3(.008),smoothstep(.86,1.,r)); vec3 b=mix(iris,white,smoothstep(.97,1.05,r)); b=mix(b,vec3(.004),smoothstep(.6,.52,pup)); b=mix(white,b,f);
o=shade(b*uTint,vec3(0.,.06,0.),n,vV,0.,vec3(0.)); vec3 v=normalize(vV),up=vec3(0.,1.,0.),s=normalize(cross(up,v)); vec2 q=vec2(dot(n,s),dot(n,up)); o.rgb+=vec3(1.3)*smoothstep(.2,.12,length(q-vec2(-.3,.36)))*uTint*.5+vec3(.35)*smoothstep(.12,.05,length(q-vec2(.26,-.28)))*uTint*.5; }`;
const eyeMat = (u, lidded, r) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { ...U, uTint: u.uTint, uFlash: u.uFlash, uIris: { value: V(...rgb(r.iris || '#7a4020')).multiply(V(...rgb(r.iris || '#7a4020'))) }, uSkin: { value: V(...rgb(r.lid)).multiply(V(...rgb(r.lid))) }, uLidded: { value: lidded }, uSlit: { value: r.slit || 0 }, uIrisR: { value: r.irisR || .72 } }, vertexShader: EV, fragmentShader: EF });
let BALL, LID; /** A springy value, for ears and hair that trail behind a moving head. */
const spring = (k = 120, c = 9) => { let x = 0, v = 0; return (to, dt) => { for (let i = 0; i < 2; i++) { v += ((to - x) * k - v * c) * dt / 2; x += v * dt / 2; } return x; }; };
/** Any model with bones: the skinned mesh, its bones by name, and a way to blend in a named pose. */
export function boned(n, o) {
  const r = RIGS[n], mat = real(n, { fuzz: r.fuzz, glow: r.glow, ...o }), body = new THREE.SkinnedMesh(art[n].geo, mat), root = new THREE.Group(), inner = new THREE.Group(), B = {}, list = []; body.frustumCulled = false; inner.add(body); root.add(inner);
  for (const [k, [p, x, y, z]] of Object.entries(r.bones)) { const b = B[k] = new THREE.Bone(); b.name = k; list.push(b); const q = p ? r.bones[p] : [0, 0, 0, 0]; b.position.set(x - q[1], y - q[2], z - q[3]); (p ? B[p] : body).add(b); } body.updateMatrixWorld(true); body.bind(new THREE.Skeleton(list), body.matrixWorld);
  return { r, mat, body, root, inner, B, rest() { for (const b of list) b.rotation.set(0, 0, 0); }, pose(a, w = 1) { if (a && w) for (const [b, [x, y, z]] of Object.entries(a)) if (B[b]) { const q = B[b].rotation; q.x += x * w; q.y += y * w; q.z += z * w; } } };
}
/** A living character with a real skeleton. Bones, resting pose and gestures come from rigs.json. `act` takes how it feels right now; every change is eased, so nothing snaps. */
export function actor(n) {
  const K = boned(n), { r, mat, body, root, inner, B } = K, u = mat.uniforms, pose = K.pose;
  BALL ||= new THREE.SphereGeometry(1, 28, 20); LID ||= new THREE.SphereGeometry(1.07, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2); const ballM = eyeMat(u, 0, r), lidM = eyeMat(u, 1, r), H = r.bones.head, eyes = (r.eyes || []).map(([x, y, z, s, yaw = 0]) => { const g = new THREE.Group(), ball = new THREE.Mesh(BALL, ballM), up = new THREE.Mesh(LID, lidM), lo = new THREE.Mesh(LID, lidM); g.position.set(x - H[1], y - H[2], z - H[3]); g.rotation.y = yaw; g.scale.setScalar(s); up.rotation.order = lo.rotation.order = 'ZXY'; g.add(ball, up, lo); B.head.add(g); for (const m of [ball, up, lo]) m.frustumCulled = false; return { ball, up, lo, side: Math.sign(x - H[1]) || 1 }; });
  const now = { look: 0, tilt: 0, nod: 0, sad: 0, happy: 0, reach: 0, wave: 0, wind: 0, talk: 0, open: 0, cross: 0 }, seed = Math.random() * 9, slow = r.slow || 1, sp = { earL: spring(150, 10), earR: spring(140, 10), tuft: spring(90, 6), tuft2: spring(90, 6), neckX: spring(60, 11) }; let last = 0, blink = 1 + Math.random() * 3, lookX = 0, lookY = 0, toX = 0, toY = 0, dart = .5, twitch = 2, tw = 0, pY = 0, pX = 0;
  return { root, body, mat, inner, rig: r, bones: B, act(t, o = {}) {
    const dt = cl(t - last, 0, .05); last = t; const go = (k, v, s = 7) => { now[k] += (v - now[k]) * (1 - Math.exp(-dt * s)); }, s = t * slow; for (const k of ['look', 'tilt', 'nod', 'sad', 'happy', 'reach', 'wave', 'cross']) go(k, +o[k] || 0, 7 * slow); go('wind', o.wind ? 1 : 0, 4); go('talk', o.talk ? 1 : 0, 10); go('open', typeof o.mouth === 'number' ? cl(o.mouth) : cl(.42 + .4 * Math.sin(s * 17 + seed) * Math.sin(s * 6.3)) * now.talk, 24);
    const { talk, open, happy, sad, wind, cross } = now, breath = Math.sin(s * 1.9 + seed), beat = Math.sin(s * 9), gest = talk * Math.sin(s * 2.3 + seed) * .5 + talk * open * .5; K.rest(); pose(r.rest); pose(r.gesture, gest); pose(r.reach, now.reach); pose(r.wave, now.wave); pose(r.waving, now.wave * beat);
    /* head and spine share each turn, as a real neck does */ const yaw = now.look + Math.sin(s * .55 + seed) * .06, pit = now.nod - open * .06 * talk + Math.sin(s * 5.3 + seed) * talk * .035 + sad * .16 + breath * .012, rol = now.tilt + Math.sin(s * .7) * .03 + Math.sin(s * 2.9 + seed) * talk * .03; B.head.rotation.set(pit * .65, yaw * .65, rol * .7, 'YXZ'); if (B.neck) { B.neck.rotation.x += pit * .35; B.neck.rotation.y += yaw * .25; B.neck.rotation.z += rol * .3; } if (B.neck2) { B.neck2.rotation.x -= pit * .15; B.neck2.rotation.y += yaw * .2; } if (B.chest) { B.chest.rotation.x += breath * .012 + now.reach * .08; B.chest.rotation.y += yaw * .12; B.chest.rotation.z += rol * .1; B.chest.scale.setScalar(1 + breath * .008); }
    B.jaw && (B.jaw.rotation.x = (r.shut ?? -.35) * (1 - cl(open * 1.15 + happy * .35 * (1 - talk))));
    const vy = dt ? (yaw - pY) / dt : 0, vx = dt ? (pit - pX) / dt : 0; pY = yaw; pX = pit; if ((twitch -= dt) < 0) { twitch = 1.5 + Math.random() * 4; tw = Math.random() < .5 ? 1 : -1; } const eb = sad * .55 - happy * .1 + cross * .32 + wind * .35, tk = Math.max(0, 1 - Math.abs(twitch - .25) * 8) * .3;
    if (B.earL) { const l = sp.earL(vy * .05 - vx * .06, dt), q = sp.earR(vy * .05 + vx * .06, dt), fl = wind * Math.sin(t * 23) * .07; B.earL.rotation.z += eb * (r.earDrop ?? 1) + l + fl + (tw > 0 ? tk : 0); B.earR.rotation.z += -eb * (r.earDrop ?? 1) + q - fl - (tw < 0 ? tk : 0); B.earL.rotation.x += -wind * .5 - cross * .2 - vx * .03; B.earR.rotation.x += -wind * .5 - cross * .2 - vx * .03; if (B.earL2) { B.earL2.rotation.z = (l + fl + sad * .5) * 1.2; B.earR2.rotation.z = (q - fl - sad * .5) * 1.2; } }
    if (B.tuft) { const a = sp.tuft(vy * .08 + Math.sin(s * 1.3) * .03, dt), b = sp.tuft2(-vx * .1, dt); B.tuft.rotation.set(b - wind * .5 + wind * Math.sin(t * 19) * .08, 0, a); if (B.tuft2) B.tuft2.rotation.set(b * 1.5 - wind * .4 + wind * Math.sin(t * 19 - .9) * .16, 0, a * 1.6); }
    for (let i = 1; B['tail' + i]; i++) { const q = B['tail' + i]; q.rotation.y += Math.sin(t * (2 + happy * 9) - i * .8 + seed) * (.07 + happy * .3) * (1 - sad * .7); q.rotation.x += sad * .12; }
    /* eyes: quick darts, then stillness; they reach the target before the head does */ if ((dart -= dt) < 0) { dart = .5 + Math.random() * 2.2; toX = (Math.random() - .5) * .3; toY = (Math.random() - .5) * .14; } const eg = 1 - Math.exp(-dt * 28); lookX += (toX + cl(((+o.look || 0) - now.look) * .9, -.4, .4) - lookX) * eg; lookY += (toY + sad * .12 - lookY) * eg;
    if ((blink -= dt) < -.18) blink = Math.random() < .15 ? .12 : 1.6 + Math.random() * 3.6; const shut = blink < 0 ? Math.sin(cl(-blink / .18) * Math.PI) : 0, base = r.lids ?? .12; for (const e of eyes) { e.ball.rotation.set(lookY, lookX, 0); const top = cl(Math.max(shut, base + sad * .22 + cross * .16 + happy * .05)), bot = cl(Math.max(shut * .35, (r.lidsLow ?? .06) + happy * .3)); e.up.rotation.set(-1.0 + top * 1.75, 0, (sad * .3 - Math.max(cross * .32, r.cross || 0) * (1 - sad)) * -e.side); e.lo.rotation.set(Math.PI + .95 - bot * 1.3, 0, 0); }
    const hop = Math.abs(Math.sin(t * 7)) * happy * .03; inner.position.y = hop * r.h; inner.rotation.z = Math.sin(s * 1.1 + seed) * .006; inner.scale.set(1 - hop * .3, 1 + hop * .5, 1 - hop * .3); } };
}
/* ---------- painted worlds ---------- */
const WRAP = /* glsl */`vec2 pic(vec3 e,float span,float tall){ float a=atan(e.x,-e.z),w=abs(a)*57.29578,h=span*.5,u=w<h?w/span:.5*(180.-w)/(180.-h); return vec2(.5+sign(a)*u,clamp(.5+asin(clamp(e.y,-1.,1.))*57.29578/tall,.004,.996)); }`;
/* The mission skies are true all-round pictures, so there is no join to hide. */ const ROUND = /* glsl */`vec2 pic(vec3 e,float a,float b){ return vec2(.5+atan(e.x,-e.z)*.1591549,.5+asin(clamp(e.y,-1.,1.))*.3183099); }`, round = n => { if (!/^sky/.test(n)) return false; got(n).wrapS = THREE.RepeatWrapping; return true; };
const SPAN = 150, TALL = 92;
/** `inside` is the size of a room in metres. Without it the picture is endlessly far away, as a sky should be. */
export function dome(n, { inside = 0, y = 0, dim = 1, span = SPAN, tall = TALL } = {}) {
  const all = round(n);
  const m = new THREE.Mesh(new THREE.SphereGeometry(inside || 900, 40, 24), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: { t: { value: got(n) }, uBolt: U.uBolt, uZoom: { value: 1 }, uPan: { value: new THREE.Vector2() }, uDim: { value: dim }, uInf: { value: inside ? 0 : 1 }, uS: { value: new THREE.Vector2(span, tall) } }, vertexShader: 'out vec3 d; uniform float uInf; void main(){ d=position; gl_Position=uInf>.5?(projectionMatrix*mat4(mat3(viewMatrix*modelMatrix))*vec4(position,1.)).xyww:projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }', fragmentShader: `in vec3 d; out vec4 o; uniform sampler2D t; uniform float uZoom,uDim,uBolt; uniform vec2 uPan,uS; ${all ? ROUND : WRAP} void main(){ vec3 e=normalize(d); ${all ? 'float ah=clamp(-e.z,0.,1.); e.xy=(e.xy+uPan*ah)/mix(1.,uZoom,ah*ah);' : 'e.xy+=uPan*step(e.z,0.);'} e=normalize(e); vec3 c=textureLod(t,pic(e,uS.x*uZoom,uS.y*uZoom),0.).rgb; c*=${all ? '1.' : '(1.-.55*smoothstep(.62,1.,abs(e.y)))'}*uDim; c+=c*uBolt*1.4*smoothstep(-.1,.3,e.y); o=vec4(c,1.); }` }));
  m.position.y = y; m.frustumCulled = false; m.renderOrder = -10; return m;
}
const envs = {}; /** A small blurred copy of a painting, which is what armour and glass reflect. */
export function mirror(r, n) { if (envs[n]) return envs[n]; const all = round(n), t = new THREE.WebGLRenderTarget(512, 256, { depthBuffer: false, wrapS: THREE.RepeatWrapping, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, uniforms: { t: { value: got(n) } }, vertexShader: 'out vec2 q; void main(){ q=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: `precision highp float; in vec2 q; out vec4 o; uniform sampler2D t; ${all ? ROUND : WRAP} void main(){ float lo=(q.x-.5)*6.28318,la=(q.y-.5)*3.14159; vec3 e=vec3(sin(lo)*cos(la),sin(la),-cos(lo)*cos(la)); vec3 c=textureLod(t,pic(e,150.,${TALL}.),1.5).rgb; o=vec4(c,1.); }` }), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m), s = new THREE.Scene(); q.frustumCulled = false; s.add(q); r.setRenderTarget(t); r.render(s, new THREE.Camera()); r.setRenderTarget(null); m.dispose(); q.geometry.dispose(); return envs[n] = t.texture; }
export const reflectOf = (r, n, k = 1) => { U.uEnv.value = mirror(r, n); U.uEnvK.value = k; };
/** A soft dark patch under something that stands on a floor. */
export function shade(w, d = w, a = .75) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, uniforms: { a: { value: a } }, vertexShader: 'out vec2 q; void main(){ q=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'in vec2 q; out vec4 o; uniform float a; void main(){ float r=length(q); o=vec4(.01,.01,.025,a*smoothstep(1.,.1,r)); }' })); m.rotation.x = -Math.PI / 2; m.scale.set(w, d, 1); m.position.y = .02; m.renderOrder = -1; return m; }
