// Sculpted things and living things: garden props, Tiger's paws, squirrels, the owl, moths, jars and moonflowers.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { U, COMMON, shader, shrink, V } from './light.js';
import { Leaves } from './grow.js';
import RIGS from './rigs.json';
import UV from './flora.json';
const { sin, cos, PI, max, min, hypot, abs, exp } = Math, cl = (v, a = 0, b = 1) => max(a, min(b, v)), sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const gl = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), art = {};
/** Loads sculpted models by name and undoes the file's number packing. half: smaller pictures for small machines. */
export const sculpt = (names, half) => Promise.all(names.map(n => art[n] ? null : gl.loadAsync(`${import.meta.env.BASE_URL}art/${n}.glb`).then(g => {
  let m; g.scene.traverse(o => { if (o.isMesh) m = o; }); m.updateWorldMatrix(true, false); const geo = m.geometry, p = geo.attributes.position, a = new Float32Array(p.count * 3), v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).toArray(a, i * 3); if (n === 'paw') for (let i = 2; i < a.length; i += 3) a[i] += max(0, a[i] - .3) * 1.1; /* a long foreleg, so its end never shows */ geo.setAttribute('position', new THREE.BufferAttribute(a, 3)); geo.computeBoundingSphere(); geo.computeBoundingBox();
  const map = m.material.map, nor = m.material.normalMap; for (const t of [map, nor]) { if (half) shrink(t); t.colorSpace = THREE.NoColorSpace; t.anisotropy = half ? 2 : 6; } art[n] = { geo, map, nor };
})));
const MV = /* glsl */`out vec2 vU; out vec3 vP,vX,vY,vZ,vL; out float vS; ${COMMON}
#include <skinning_pars_vertex>
void main(){ mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=m*instanceMatrix;
#endif
vec3 p=position; vL=position; mat3 R=mat3(m);
#ifdef USE_SKINNING
mat4 K=getBoneMatrix(skinIndex.x)*skinWeight.x+getBoneMatrix(skinIndex.y)*skinWeight.y+getBoneMatrix(skinIndex.z)*skinWeight.z+getBoneMatrix(skinIndex.w)*skinWeight.w; K=bindMatrixInverse*K*bindMatrix; p=(K*vec4(p,1.)).xyz; R=R*mat3(K);
#endif
vec4 k=m*vec4(p,1.); vX=R[0]; vY=R[1]; vZ=R[2]; vU=uv; vP=k.xyz; gl_Position=projectionMatrix*viewMatrix*k;
#ifdef HAND
gl_Position.z=gl_Position.z*.04-gl_Position.w*.94; vS=shadowAt(uCat+vec3(0.,1.,0.),vec3(0.,1.,0.));
#else
vS=0.;
#endif
}`;
const MF = /* glsl */`in vec2 vU; in vec3 vP,vX,vY,vZ,vL; in float vS; out vec4 o; uniform sampler2D uMap,uNor,uDet; uniform vec3 uTint,uGlow; uniform float uFur,uDark,uFoot,uGone,uLift; ${COMMON}
void main(){ if(uGone>0.&&hash(gl_FragCoord.xy*.73)<uGone) discard; vec4 t=texture(uMap,vU); vec3 n=normalize(mat3(vX,vY,vZ)*(texture(uNor,vU).xyz*2.-1.)),v=cameraPosition-vP; vec3 b=t.rgb*t.rgb*uTint; float d=length(v);
#ifdef HAND
float sh=vS,op=openSky(uCat+vec3(0.,1.,0.)); vec3 vv=v*2.2; { float g=dot(b,vec3(.3,.59,.11)); float band=smoothstep(.5,.75,vnoise(vec2(vL.z*15.+vL.x*1.5,3.))); float arm=smoothstep(-.42,-.2,vL.z); b*=mix(1.,.72+.56*vnoise(vec2(vL.x*70.+vL.y*55.,vL.z*9.)),smoothstep(-.45,.1,vL.z)); b=mix(vec3(g),b,.8)*mix(vec3(1.,.86,.7),mix(vec3(1.,.72,.45),vec3(.74,.4,.2),band),arm); }
#else
float sh=shadowAt(vP,n),op=openSky(vP); vec3 vv=v;
#endif
#ifdef GRAIN
vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; vec3 q=vP*.62; vec3 gx=texture(uDet,q.zy).rgb,gy=texture(uDet,q.xz).rgb,gz=texture(uDet,q.xy).rgb; float cl=smoothstep(22.,2.,d),h=gx.b*w.x+gy.b*w.y+gz.b*w.z; b*=mix(1.,.45+1.15*h,cl*.75); vec3 dn=vec3(0.,gx.y-.5,gx.x-.5)*w.x+vec3(gy.x-.5,0.,.5-gy.y)*w.y+vec3(gz.x-.5,gz.y-.5,0.)*w.z; n=normalize(n+dn*cl*1.5);
#endif
float ao=mix(.4,1.,smoothstep(-.1,1.5,vP.y-uFoot)); op*=ao; if(uDark>0.){ op*=mix(1.,.3,uDark*step(dot(n,v)*0.+.5,1.)); }
vec3 c=lit(vP,n,vv,b*uLift,t.a,0.,uFur,sh,op)+uGlow*b; o=finish(mist(c,vP,v),1.); }`;
export const real = (n, { fur = 0, tint = [1, 1, 1], hand = false, grain = false, foot = -99, lift = 1, dark = 0, det = null } = {}) => shader({ vertexShader: MV, fragmentShader: MF, defines: { ...(hand && { HAND: 1 }), ...(grain && { GRAIN: 1 }) } }, { uMap: { value: art[n].map }, uNor: { value: art[n].nor }, uTint: { value: V(...tint) }, uGlow: { value: V() }, uFur: { value: fur }, uFoot: { value: foot }, uGone: { value: 0 }, uLift: { value: lift }, uDark: { value: dark }, uDet: { value: det } });
export const geoOf = n => art[n].geo;
const TINT = { stone: [.85, .9, .82], rabbit: [.9, .93, .86] };
/** A prop standing in the yard. */
const DETAIL = { chair: 'slab', table: 'wood', log: 'bark', stump: 'bark' };
export function prop(p, L, pic) { const m = new THREE.Mesh(art[p.model].geo, real(p.model, { grain: true, det: pic[(DETAIL[p.model] || 'slab') + '_n'], foot: L.ground(p.x, p.z), tint: TINT[p.model] })); m.position.set(p.x, L.ground(p.x, p.z) - (p.model === 'stone' ? p.size * .14 : p.model === 'shrooms' ? p.size * .1 : p.model === 'stump' ? .35 : p.sink || .06), p.z); m.rotation.y = p.yaw; m.scale.setScalar(p.size); return m; }
/** A model with bones. pose() adds turns to named bones; rest() clears them first. */
export function boned(n, o) {
  const r = RIGS[n], mat = real(n, o), body = new THREE.SkinnedMesh(art[n].geo, mat), root = new THREE.Group(), inner = new THREE.Group(), B = {}, list = []; body.frustumCulled = false; inner.add(body); root.add(inner);
  for (const [k, [p, x, y, z]] of Object.entries(r.bones)) { const b = B[k] = new THREE.Bone(); list.push(b); const q = p ? r.bones[p] : [0, 0, 0, 0]; b.position.set(x - q[1], y - q[2], z - q[3]); (p ? B[p] : body).add(b); } body.updateMatrixWorld(true); body.bind(new THREE.Skeleton(list)); for (const b of list) b.home = b.position.clone();
  return { root, inner, body, mat, B, rest() { for (const b of list) b.rotation.set(0, 0, 0); } };
}
const ease = (o, k, v, s, dt) => { o[k] += (v - o[k]) * (1 - exp(-s * dt)); };
/* ---------- Tiger's paws ---------- */
export class Paws {
  constructor() {
    this.root = new THREE.Group(); this.claw = 0; const cg = new THREE.ConeGeometry(.0125, .075, 7, 4).rotateX(-PI / 2).translate(0, 0, -.036); { const p = cg.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) - (p.getZ(i) * 5) ** 2 * .22); cg.computeVertexNormals(); }
    const cm = shader({ vertexShader: `out vec3 vP,vN; ${COMMON} void main(){ vec4 k=modelMatrix*vec4(position,1.); vP=k.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*k; gl_Position.z=gl_Position.z*.04-gl_Position.w*.94; }`, fragmentShader: `in vec3 vP,vN; out vec4 o; ${COMMON} void main(){ vec3 v=cameraPosition-vP; o=finish(lit(vP,normalize(vN),v,vec3(.62,.55,.45),.25,.4,0.,.6,.9),1.); }` });
    this.arm = [-1, 1].map(s => { const k = boned('paw', { hand: true, fur: .55, lift: 1.12 }), hold = new THREE.Group(); k.inner.scale.set(s * .66, .66, .66); hold.add(k.root); this.root.add(hold); k.claws = ['t1', 't2', 't3', 't4'].map(t => { const b = RIGS.paw.bones[t], c = new THREE.Mesh(cg, cm); c.frustumCulled = false; k.B[t].add(c); c.tip = [b[5] - b[1], b[6] - b[2] + .008, b[7] - b[3]]; return c; }); return { ...k, hold, s, x: s * .2, y: -.6, z: -.3, rx: 0, ry: 0, rz: 0, curl: 0, spread: 0 }; });
  }
  /** mode: walk, air, pounce, climb. Everything is eased except the swipe, which is quick. */
  update(p, t, dt, cam) {
    const mode = p.climbing ? 'climb' : p.pouncing ? 'pounce' : !p.grounded ? 'air' : 'walk', go = cl(p.speed / 4), st = p.stride * (mode === 'climb' ? 1.75 : p.speed > 6.5 ? 1.05 : 1.45), sw = p.swipe > 0 ? 1 - p.swipe / .42 : -1; ease(this, 'claw', sw >= 0 || mode === 'climb' || mode === 'pounce' ? 1 : 0, 14, dt);
    this.root.position.copy(cam.position); this.root.quaternion.copy(cam.quaternion); const pit = cam.rotation.x;
    for (const a of this.arm) {
      const s = a.s, ph = st + (s > 0 ? PI : 0), f = sin(ph), up = max(0, cos(ph)); let x, y, z, rx, ry = -s * .1, rz = 0, curl = 0, spread = 0, k = 13;
      if (mode === 'walk') { x = s * .2; y = -.375 + up * .085 * go - (1 - cl(p.eye - .7, 0, .45) / .45) * -.05; z = -.42 - f * .13 * go; rx = -.06 - up * .25 * go; curl = up * go * .7; /* the body stays level when Tiger looks up or down */ const q = cl(pit, -1, 1.2); y -= q * .42; z += abs(q) * .06; rx -= q * .75; if (p.holding) { y += .03; z += .12 * p.charge; x *= 1 + .1 * p.charge; y += sin(t * 17 + s) * .006 * p.charge; } }
      else if (mode === 'pounce') { const w = cl(p.air * 6); x = s * (.17 + .02 * w); y = -.17 - .05 * cl(p.air); z = -.62; rx = .28 - cl(p.air - .35) * .6; spread = 1; ry = -s * .06; k = 16; }
      else if (mode === 'air') { x = s * .21; y = -.35; z = -.42; rx = .1; spread = .4; }
      else { x = s * .21; y = -.15 + f * .17; z = -.4 - .05 * up; rx = 1.02 + f * .12; ry = s * .05; spread = .6; curl = .35; k = 18; const q = cl(pit, -1, 1.2); y -= q * .25; rx -= q * .35; }
      if (sw >= 0 && p.paw === s) { const w = sm(0, .28, sw), h = sm(.24, .62, sw), out = sm(.7, 1, sw); x = s * (.2 + .24 * w - .62 * h + .12 * out); y = -.36 + .36 * w - .2 * h - .16 * out; z = -.4 - .06 * w - .3 * sin(h * PI) + .06 * out; rx = -.1 + .75 * w - .75 * h; ry = s * (-.1 - .25 * w + 1 * h - .5 * out); rz = s * (.5 * w - 1.15 * h + .6 * out); spread = 1 - out; curl = -.2 + .5 * h; k = 60; }
      if (p.landed > .1 && mode === 'walk') { y -= p.landed * .05; z -= p.landed * .16; spread = p.landed; }
      for (const [n, v] of [['x', x], ['y', y], ['z', z], ['rx', rx], ['ry', ry], ['rz', rz], ['curl', curl], ['spread', spread]]) ease(a, n, v, k, dt);
      a.hold.position.set(a.x, a.y, a.z); a.hold.rotation.set(a.rx, a.ry, a.rz, 'YXZ'); const B = a.B; B.wrist.rotation.x = -a.curl * .9 + a.spread * .12 + (mode === 'climb' ? -.25 : 0); [[-1.5, 't1'], [-.5, 't2'], [.5, 't3'], [1.5, 't4']].forEach(([q, n]) => { B[n].rotation.set(-a.curl * .5 - this.claw * .22, -q * .13 * a.spread, 0); }); a.claws.forEach(c => { c.position.set(c.tip[0], c.tip[1] - .012, c.tip[2] + .06 * (1 - this.claw) + .012); c.visible = this.claw > .05; c.rotation.x = -.35; });
    }
  }
}
/* ---------- squirrels ---------- */
export class Squirrel {
  constructor(tint, scale = 1) { const k = boned('squirrel', { fur: .7, tint, lift: 1.1 }); Object.assign(this, k); this.scale = scale; this.now = { up: 0, run: 0, tilt: 0, roll: 0, look: 0 }; this.run = 0; this.seed = Math.random() * 9; this.nut = new THREE.Mesh(art.acorn.geo, real('acorn', { lift: 1.3 })); this.nut.scale.setScalar(.34); this.B.head.add(this.nut); this.nut.position.set(0, -.12, -.5); this.nut.rotation.z = 1.2; }
  update(c, t, dt, p) {
    const n = this.now, B = this.B, going = c.speed > .6, climbing = c.state === 'climb' || c.state === 'down'; ease(n, 'up', c.state === 'gather' || c.state === 'watch' || (c.state === 'rest' && sin(t * .4 + this.seed) > .2) ? 1 : 0, 6, dt); ease(n, 'run', going ? 1 : 0, 9, dt); ease(n, 'tilt', climbing ? (c.state === 'down' ? -1.45 : 1.45) : 0, 9, dt); ease(n, 'roll', c.state === 'dazed' ? 1.35 : 0, 8, dt);
    this.run += c.speed * dt * 2.1; const f = this.run, s = sin(f), q = n.run, up = n.up * (1 - q), br = sin(t * 5 + this.seed), nib = c.state === 'gather' ? sin(t * 22) : 0, watch = c.state === 'watch' ? 1 : 0; let hd = 0; if (watch) { let a = Math.atan2(-(p.x - c.x), -(p.z - c.z)) - c.yaw; hd = cl(Math.atan2(sin(a), cos(a)), -1.1, 1.1); } ease(n, 'look', hd + (1 - watch) * (1 - q) * sin(t * .9 + this.seed * 3) * .4, 6, dt);
    this.rest(); B.hip.rotation.x = up * .82 + cos(f) * .24 * q + br * .008; B.hip.position.y = B.hip.home.y + max(0, s) * .26 * q - up * .1; B.chest.rotation.x = up * .12 - cos(f + .5) * .3 * q; B.head.rotation.set(-up * .72 + cos(f + .6) * .12 * q + nib * .05, n.look, sin(t * 1.7 + this.seed) * .06);
    for (const e of ['L', 'R']) { const o = e === 'L' ? .15 : -.15; B['arm' + e].rotation.x = s * .95 * q + up * (.35 + nib * .05); B['hand' + e].rotation.x = -max(0, cos(f)) * .7 * q + up * 1.15; B['leg' + e].rotation.x = sin(f + 2.3 + o) * .85 * q - up * .82; B['foot' + e].rotation.x = -sin(f + 2.9 + o) * .7 * q; }
    const fl = watch ? sin(t * 14) * .22 : 0; B.tail1.rotation.set(up * -.35 - .35 * q + cos(f) * .16 * q, sin(t * 1.3 + this.seed) * .08, 0); B.tail2.rotation.set(-.25 * q + cos(f - .7) * .14 * q + fl * .5 - up * .1, fl * .6, 0); B.tail3.rotation.set(.32 * q + cos(f - 1.3) * .14 * q + up * .12, fl, 0); B.tail4.rotation.set(.3 * q + cos(f - 1.9) * .12 * q + up * .2, sin(t * 2 + this.seed) * .12, 0);
    this.root.position.set(c.x, c.y, c.z); this.root.rotation.set(n.tilt, c.yaw, n.roll, 'YXZ'); this.root.scale.setScalar(this.scale); if (n.roll > .1) this.root.position.y += .2; this.nut.visible = !!c.nut; this.root.visible = !c.gone && !(c.state === 'climb' && c.up > 15); this.mat.uniforms.uGone.value = climbing ? cl((c.up - 12) / 3.5) : 0;
  }
}
/* ---------- the owl ---------- */
export class Owl {
  constructor() { Object.assign(this, boned('owl', { fur: .5, lift: 1.25 })); this.f = 0; this.now = { tilt: -1.25, flap: 1, tuck: 0 }; }
  update(o, t, dt) {
    const n = this.now, B = this.B, strike = o.state === 'dive' ? sm(.75, 1.2, o.t) : 0, dive = o.state === 'dive' ? 1 - strike : 0; ease(n, 'tilt', o.state === 'warn' ? -.55 : o.state === 'dive' ? -1.35 + strike * 1.3 : -1.22, 9, dt); ease(n, 'flap', o.flap, 5, dt); ease(n, 'tuck', dive, 6, dt); this.f += dt * (6.2 + (o.state === 'warn' || o.state === 'away' ? 4 : 0)); const f = sin(this.f), g = sin(this.f - .9);
    this.rest(); B.head.rotation.x = -n.tilt * (dive > .3 ? 1.12 : .85); for (const [e, s] of [['L', 1], ['R', -1]]) { B['wing' + e].rotation.set(0, s * (f * .62 * n.flap - .08 - n.tuck * .5), s * (-n.tuck * .5)); B['tip' + e].rotation.set(0, s * (g * .5 * n.flap - .05 - n.tuck * .5), s * -n.tuck * .8); B['leg' + e].rotation.x = -.9 + strike * 2; } B.tail.rotation.x = .3 * f * n.flap * .3 - strike * .5;
    this.root.position.set(o.x, o.y + f * -.2 * n.flap, o.z); this.root.rotation.set(o.pitch * .8, o.yaw, o.bank, 'YXZ'); this.inner.rotation.x = n.tilt; this.root.visible = !o.gone && o.awake;
  }
}
/* ---------- moths ---------- */
let mothGeo, mothMat;
export class Moth {
  constructor(flora) {
    if (!mothGeo) { const [u, v, w, h] = UV.moth; mothGeo = [0, 1].map(k => { const g = new THREE.PlaneGeometry(.5, .95, 2, 3).translate(k ? .25 : -.25, 0, 0), q = g.attributes.uv; for (let i = 0; i < q.count; i++) q.setXY(i, u + (k + q.getX(i)) * w / 2, v + q.getY(i) * h); return g.rotateX(-PI / 2); }); mothMat = shader({ side: THREE.DoubleSide, vertexShader: 'out vec2 vU; out vec3 vP,vN; void main(){ vec4 k=modelMatrix*vec4(position,1.); vP=k.xyz; vN=mat3(modelMatrix)*normal; vU=uv; gl_Position=projectionMatrix*viewMatrix*k; }', fragmentShader: `in vec2 vU; in vec3 vP,vN; out vec4 o; uniform sampler2D t; ${COMMON} void main(){ vec4 c=texture(t,vU); if(c.a<.4) discard; vec3 b=c.rgb*c.rgb,v=cameraPosition-vP; o=finish(mist(lit(vP,normalize(vN),v,b,.7,1.,.3,.7,1.)+b*vec3(.28,.42,.3),vP,v),1.); }` }, { t: { value: flora } }); }
    this.root = new THREE.Group(); this.wing = mothGeo.map(g => { const m = new THREE.Mesh(g, mothMat); this.root.add(m); return m; }); this.mesh = this.wing; this.root.scale.setScalar(1.25);
  }
  update(c, t) { const f = sin(t * 13 + c.a * 3) * .75 + .35, dx = cos(c.a * .7) * .7, dz = -sin(c.a * .55) * .55; this.wing[0].rotation.z = -f; this.wing[1].rotation.z = f; this.root.position.set(c.x, c.y, c.z); this.root.rotation.set(.35, Math.atan2(-dx, -dz), 0, 'YXZ'); this.root.visible = !c.gone; }
}
/* ---------- jars of fireflies ---------- */
const GLASS = /* glsl */`in vec3 vP,vN,vL; out vec4 o; uniform float uLit; uniform vec3 uBase; ${COMMON} void main(){ vec3 v=cameraPosition-vP,e=normalize(v),n=normalize(vN); if(dot(n,e)<0.) n=-n; float f=pow(1.-dot(n,e),2.4); vec3 r=reflect(-e,n),c=skyLight(r)*(.12+f*1.5); vec3 h=normalize(uSunDir+e); c+=uSunCol*pow(max(0.,dot(n,h)),90.)*1.2; float g=exp(-abs(vL.y-.55)*2.); c+=vec3(.75,1.,.22)*uLit*(.10+f*.55)*g; o=finish(c,clamp(f*.75+.1,0.,1.)); o.a=clamp(f*.7+.09,0.,1.); }`;
export class Jar {
  constructor(j, queen) {
    this.root = new THREE.Group(); const pr = [[.02, 0], [.5, 0], [.58, .06], [.6, .16], [.6, 1.02], [.55, 1.16], [.44, 1.24], [.42, 1.36], [.46, 1.38]].map(([x, y]) => new THREE.Vector2(x, y)), sv = 'out vec3 vP,vN,vL; void main(){ vec4 k=modelMatrix*vec4(position,1.); vL=position; vP=k.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*k; }';
    this.glass = new THREE.Mesh(new THREE.LatheGeometry(pr, 32), shader({ transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: sv, fragmentShader: GLASS }, { uLit: { value: 1 }, uBase: { value: V() } })); this.glass.renderOrder = 5;
    this.lid = new THREE.Mesh(new THREE.LatheGeometry([[0, 1.5], [.4, 1.5], [.475, 1.47], [.485, 1.3], [.47, 1.29]].map(([x, y]) => new THREE.Vector2(x, y)).reverse(), 40), shader({ side: THREE.DoubleSide, vertexShader: sv, fragmentShader: `in vec3 vP,vN,vL; out vec4 o; ${COMMON} void main(){ vec3 v=cameraPosition-vP,n=normalize(vN); if(dot(n,v)<0.) n=-n; float a=atan(vL.x,vL.z),rib=abs(length(vL.xz)-.48)<.03?sin(a*70.)*.5:0.; n=normalize(n+vec3(cos(a),0.,-sin(a))*rib); float ru=smoothstep(.45,.75,vnoise(vL.xz*9.+vL.y*7.)); vec3 b=mix(vec3(.34,.33,.3),vec3(.2,.075,.03),ru*.8); vec3 c=lit(vP,n,v,b,mix(.32,.8,ru),0.,0.,shadowAt(vP,n),openSky(vP))+vec3(.6,.9,.2)*.06; o=finish(mist(c,vP,v),1.); }` }));
    this.core = new THREE.Mesh(new THREE.SphereGeometry(.42, 12, 10).translate(0, .62, 0), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); this.root.add(this.glass, this.lid, this.core); this.root.scale.setScalar(queen ? 1.55 : 1.15); this.spin = 0; this.pop = 0;
  }
  update(j, t, dt) {
    this.root.visible = j.here; const u = this.glass.material.uniforms; if (j.free) { this.pop += dt; const k = this.pop; this.lid.position.set(k * 1.2, k * 5 - k * k * 9, k * .5); this.lid.rotation.set(k * 7, 0, k * 5); this.lid.visible = k < 1.3; u.uLit.value = max(0, 1 - k * 1.5); } const s = j.shake * sin(t * 45) * .12; this.spin += j.spin * dt; j.spin *= exp(-dt * 2); this.root.position.set(j.x, j.y - .55 * (j.how === 'fall' ? 1 : .9), j.z); this.root.rotation.set(s + (j.free ? 1.45 * min(1, this.pop * 4) : (j.tilt || 0)), this.spin, s * .7);
  }
}
/* ---------- moonflowers ---------- */
export class Moonflower {
  constructor(x, y, z, flora, seed) {
    this.root = new THREE.Group(); this.open = 0; const l = new Leaves(), b = new Leaves(), f = new Leaves(), q = [0, 0, 0]; for (let i = 0; i < 9; i++) l.add('heart', { at: [sin(i * 2.4) * .12, .12 + i * .1, cos(i * 2.4) * .12], yaw: i * 2.4, rise: .55, arc: 1.1, len: 1.5 - i * .06, rows: 5, fold: .22 }); l.add('bud', { at: q, rise: 1.57, arc: 0, len: .01 }); b.add('bud', { at: q, rise: 1.57, arc: 0, len: 1.5, rows: 3, fold: .3 }).add('bud', { at: q, yaw: 1.57, rise: 1.57, arc: 0, len: 1.5, rows: 3, fold: .3 });
    const [u, v, w, h] = UV.bloom, g = new THREE.CircleGeometry(1.35, 40, 0, PI * 2), geo = new THREE.RingGeometry(.02, 1.35, 40, 7), p = geo.attributes.position, t = geo.attributes.uv; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), r = hypot(X, Y) / 1.35; t.setXY(i, u + (X / 2.7 + .5) * w, v + (Y / 2.7 + .5) * h); p.setZ(i, .55 * r ** 1.4 - .75 * r ** 4 * .35 + cos(Math.atan2(Y, X) * 5) * .05 * r); } geo.computeVertexNormals(); g.dispose();
    const leaf = l.plant([{ x: 0, y: 0, z: 0, s: 1, yaw: seed, bend: .5 }], flora, { tone: [.8, .95, .7], thin: .7, rough: .5 }), bud = b.plant([{ x: 0, y: 0, z: 0, s: 1, bend: 0 }], flora, { thin: .5 }); this.bud = bud; bud.matrixAutoUpdate = leaf.matrixAutoUpdate = true;
    this.face = new THREE.Mesh(geo, shader({ side: THREE.DoubleSide, vertexShader: 'out vec2 vU; out vec3 vP,vN; out float vR; void main(){ vR=length(position.xy)/1.35; vec4 k=modelMatrix*vec4(position,1.); vP=k.xyz; vN=mat3(modelMatrix)*normal; vU=uv; gl_Position=projectionMatrix*viewMatrix*k; }', fragmentShader: `in vec2 vU; in vec3 vP,vN; in float vR; out vec4 o; uniform sampler2D t; uniform float uOpen; ${COMMON} void main(){ vec4 c=texture(t,vU); if(c.a<.4) discard; vec3 b=c.rgb*c.rgb,v=cameraPosition-vP,n=normalize(vN); if(dot(n,v)<0.) n=-n; float pulse=.75+.25*sin(uTime*1.4-vR*3.); o=finish(mist(lit(vP,n,v,b*.42,.55,.6,.2,.7,.8)+b*mix(vec3(.55,.9,.35),vec3(.42,.62,.95),vR)*uOpen*(.07+.8*exp(-vR*3.)+.1*pow(vR,6.))*pulse,vP,v),1.); }` }, { t: { value: flora }, uOpen: { value: 0 } }));
    this.stem = 2.65; this.root.position.set(x, y, z); this.head = new THREE.Group(); this.head.position.set(0, this.stem, .1); this.head.rotation.x = .1; this.face.rotation.set(-.35, 0, 0); this.head.add(this.face); this.root.add(leaf, this.head); this.root.add(bud); bud.userData.y = this.stem - .5; this.want = 0; this.budSpot = bud.geometry.attributes.aPos; this.budSpot.setXYZW(0, x, y + this.stem - .4, z, 1); leaf.geometry.attributes.aPos.setXYZW(0, x, y, z, 1); for (const m of [leaf, bud]) { m.geometry.boundingSphere.center.set(x, y + 1.5, z); m.geometry.boundingSphere.radius = 4; } this.x = x; this.y = y; this.z = z;
  }
  update(t, dt) { ease(this, 'open', this.want, .9, dt); const k = this.open, e = sm(0, .7, k); this.face.visible = k > .02; this.face.scale.set(e, e, .35 + .65 * k + (1 - k) * 2); this.face.material.uniforms.uOpen.value = k; this.budSpot.setW(0, max(.001, 1 - sm(.0, .45, k))); this.budSpot.needsUpdate = k < .99 && k > 0; this.head.rotation.z = sin(t * .8 + this.x) * .05; }
}
/** The outline picture for hunting sight. Any creature, with or without bones, becomes a plain white shape. */
export const maskMat = () => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, depthTest: false, depthWrite: false, vertexShader: `#include <skinning_pars_vertex>
void main(){ vec3 p=position;
#ifdef USE_SKINNING
mat4 K=getBoneMatrix(skinIndex.x)*skinWeight.x+getBoneMatrix(skinIndex.y)*skinWeight.y+getBoneMatrix(skinIndex.z)*skinWeight.z+getBoneMatrix(skinIndex.w)*skinWeight.w; p=(bindMatrixInverse*K*bindMatrix*vec4(p,1.)).xyz;
#endif
gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p,1.); }`, fragmentShader: 'out vec4 o; void main(){ o=vec4(1.); }' });
