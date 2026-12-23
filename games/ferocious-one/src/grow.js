// Everything that grows: grass, ferns, broad leaves, ivy, fallen leaves and the oak's canopy. All of it bends away from Tiger.
import * as THREE from 'three';
import { U, COMMON, BEND, shader, SPAN } from './light.js';
import { dice, noise } from './shapes.js';
import UV from './flora.json';
const { sin, cos, PI, max, min, hypot } = Math, CELL = 8;
/* ---------- the trampled map ---------- */
/** A picture of the whole yard. Red and green: which way plants are pushed. Blue: how hard. Alpha: cut down by a swipe, for good. */
export class Trail {
  constructor(size = 512) {
    const o = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }; this.a = new THREE.WebGLRenderTarget(size, size, o); this.b = new THREE.WebGLRenderTarget(size, size, o); this.n = 0; this.max = 10;
    this.p = Array.from({ length: this.max }, () => new THREE.Vector4()); this.d = Array.from({ length: this.max }, () => new THREE.Vector4());
    this.mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { t: { value: null }, uP: { value: this.p }, uD: { value: this.d }, uN: { value: 0 }, uDt: { value: 0 }, uClear: { value: 1 } }, vertexShader: 'out vec2 q; void main(){ q=uv; gl_Position=vec4(position.xy,0.,1.); }',
      fragmentShader: `in vec2 q; out vec4 o; uniform sampler2D t; uniform vec4 uP[10],uD[10]; uniform int uN; uniform float uDt,uClear;
void main(){ vec4 c=uClear>.5?vec4(0.):texture(t,q); vec2 w=(q-.5)*${(SPAN * 2).toFixed(1)}; c.rgb*=exp(-uDt*mix(.75,.16,c.b)); for(int i=0;i<10;i++){ if(i>=uN) break; vec2 d=w-uP[i].xy; float l=length(d),k=smoothstep(uP[i].z,uP[i].z*.3,l)*uP[i].w; vec2 dir=normalize(d/max(l,.05)*.75+uD[i].xy); c.rg=mix(c.rg,dir*k,k*uD[i].z); c.b=mix(c.b,max(c.b,k),uD[i].z); c.a=max(c.a,uD[i].w*smoothstep(uP[i].z,uP[i].z*.7,l)); } o=c; }` });
    this.scene = new THREE.Scene(); this.scene.add(Object.assign(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat), { frustumCulled: false })); this.cam = new THREE.Camera(); U.uTrail.value = this.a.texture;
  }
  /** Something passes: at x,z, this wide, this strong, moving this way. cut mows it down. */
  press(x, z, r, strength = 1, dx = 0, dz = 0, cut = 0, speed = .5) { if (this.n >= this.max) return; this.p[this.n].set(x, z, r, strength); this.d[this.n].set(dx, dz, speed, cut); this.n++; }
  clear() { this.fresh = false; }
  draw(r, dt) { const u = this.mat.uniforms; u.t.value = this.a.texture; u.uN.value = this.n; u.uDt.value = dt; u.uClear.value = this.fresh ? 0 : 1; this.fresh = true; r.setRenderTarget(this.b); r.render(this.scene, this.cam); r.setRenderTarget(null); [this.a, this.b] = [this.b, this.a]; U.uTrail.value = this.a.texture; this.n = 0; }
}
/* ---------- grass ---------- */
const GV = /* glsl */`in vec4 aPos,aLook; in vec3 aMore; out vec3 vP,vN,vC; out vec2 vU; out float vT,vF; uniform float uThick; ${COMMON} ${BEND}
void main(){ float t=position.y,side=position.x; vec3 root=aPos.xyz; vec3 toCat=root-uCat; float cd=length(toCat.xz),ed=distance(root,cameraPosition);
vec4 tr=trail(root.xz); float cut=tr.a*step(aMore.x,.985),h=aPos.w*(1.-cut*(.8+.12*aMore.x)); float keep=uThick*mix(1.,.16,smoothstep(7.,46.,ed)); float show=smoothstep(keep,keep*.86,aMore.x)*smoothstep(uFar,uFar*.8,ed); h*=show;
vec2 dir=vec2(cos(aLook.x),sin(aLook.x)); vec2 B=dir*aLook.y*h+breeze(root.xz)*h*h*.11; B+=tr.rg*h*(1.1+.5*aMore.x); float near=smoothstep(1.35,.15,cd)*smoothstep(-1.2,.4,root.y+h-uCat.y+.6); B+=toCat.xz/max(cd,.06)*near*h*1.15; float bl=length(B)/max(h,.01); float lim=mix(1.12,.8,near); B/=max(1.,bl/lim); bl=min(bl,lim);
float y=h*(t-.42*bl*bl*t*t); vec3 p=root+vec3(B.x*t*t,y,B.y*t*t); vec3 along=normalize(vec3(B.x*2.*t,h*(1.-.84*bl*bl*t)+.02,B.y*2.*t)); vec2 fw=vec2(-dir.y,dir.x); vec3 ac=normalize(vec3(fw.x,0.,fw.y)); vec3 eye=cameraPosition-p; vec3 flat_=normalize(cross(along,normalize(eye))); ac=normalize(mix(ac,flat_*sign(dot(flat_,ac)+.001),smoothstep(3.,16.,ed)*.8));
float w=aLook.z*mix(1.-t*t,1.-pow(t,2.2),smoothstep(2.,8.,ed))*mix(.55,1.,smoothstep(.4,2.6,ed))*(1.+smoothstep(6.,50.,ed)*3.2)*min(1.,h*1.5); p+=ac*side*w; vec3 n=normalize(cross(ac,along)); if(dot(n,eye)<0.) n=-n; vN=normalize(n+ac*side*.75); vN=normalize(mix(vN,vec3(0.,1.,0.),.18+.4*smoothstep(4.,30.,ed)));
vT=t; vU=vec2((floor(aLook.w)+.5+side*.42)/8.,t); float tint=fract(aLook.w); vC=mix(vec3(.72,.95,.5),vec3(1.12,1.05,.7),tint)*(.7+.5*aMore.y); float deep=smoothstep(.0,1.5,h*t+.25); vC*=mix(.2,1.,deep); vP=p; vF=shadowAt(p,vec3(0.,1.,0.)*.8)*mix(.35,1.,t); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
const GF = /* glsl */`in vec3 vP,vN,vC; in vec2 vU; in float vT,vF; out vec4 o; uniform sampler2D uMap; ${COMMON}
void main(){ vec3 v=cameraPosition-vP; float d=length(v); if(d<.42&&hash(gl_FragCoord.xy)>smoothstep(.12,.42,d)) discard; vec3 b=texture(uMap,vU).rgb; b=b*b*vC; vec3 c=lit(vP,normalize(vN),v,b,.5,.35+.55*vT,0.,vF,openSky(vP)*mix(.45,1.,vT)); o=finish(mist(c,vP,v),1.); }`;
function bladeShape(rows) { const p = [], ix = []; for (let i = 0; i < rows; i++) { const t = i / rows; p.push(-1, t, 0, 1, t, 0); } p.push(0, 1, 0); for (let i = 0; i < rows - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } const l = (rows - 1) * 2; ix.push(l, l + 1, l + 2); return { p: new THREE.Float32BufferAttribute(p, 3), ix }; }
/** Plants the lawn in square patches. Far patches draw fewer, wider and simpler blades. */
export class Grass {
  constructor(L, map, clearOf, Q) {
    this.group = new THREE.Group(); this.tiles = []; this.Q = Q; const rnd = dice(11), near = bladeShape(9), mid = bladeShape(4), far = bladeShape(2), N = Math.ceil(116 / CELL), per = Math.round(CELL * CELL * 46 * Q.grass); this.mat = shader({ vertexShader: GV, fragmentShader: GF, side: THREE.DoubleSide }, { uMap: { value: map }, uThick: { value: 1 } });
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const x0 = -58 + i * CELL, z0 = -58 + j * CELL, A = [], B = [], C = []; let y0 = 1e9, y1 = -1e9;
      for (let k = 0; k < per; k++) { let x = x0 + rnd() * CELL, z = z0 + rnd() * CELL; const clump = noise(x * 1.7, z * 1.7); const g = L.grassAt(x, z); if (g < .12 || rnd() > .5 + clump * .5 + (g < .6 ? .3 : .25)) continue; const y = L.ground(x, z); if (clearOf(x, y + .3, z, .5) < .12) continue; const h = g * (.45 + rnd() * .75) * (rnd() < .06 ? 1.35 : 1); let turn = rnd() * PI * 2; { /* blades beside something solid lean away from it */ const c = clearOf(x, y + h * .6, z, 1.5); if (c < h * .2) continue; if (c < h * .7) { const e = .15, gx = clearOf(x + e, y + h * .6, z, 1.5) - c, gz = clearOf(x, y + h * .6, z + e, 1.5) - c; if (gx || gz) turn = Math.atan2(gz, gx) + (rnd() - .5); } } A.push(x, y - .04, z, h); const dry = rnd(), col = dry < .1 ? 4 : dry < .17 ? 3 : dry < .24 ? 2 : [0, 0, 1, 5, 6, 7][rnd() * 6 | 0]; B.push(turn, .12 + rnd() * .5 + (h > 1.4 ? .12 : 0), (.022 + rnd() * .034) * (.75 + h * .24) * (col === 5 ? 1.5 : 1), col + rnd() * .95); C.push(0, rnd(), rnd()); y0 = min(y0, y); y1 = max(y1, y + h); }
      const n = A.length / 4; if (!n) continue; for (let k = 0; k < n; k++) C[k * 3] = (k + .5) / n; const a = new THREE.InstancedBufferAttribute(new Float32Array(A), 4), b = new THREE.InstancedBufferAttribute(new Float32Array(B), 4), c = new THREE.InstancedBufferAttribute(new Float32Array(C), 3), sphere = new THREE.Sphere(new THREE.Vector3(x0 + CELL / 2, (y0 + y1) / 2, z0 + CELL / 2), CELL * .75 + (y1 - y0) / 2);
      const mesh = [near, mid, far].map(s => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', s.p); g.setIndex(s.ix); g.setAttribute('aPos', a); g.setAttribute('aLook', b); g.setAttribute('aMore', c); g.instanceCount = n; g.boundingSphere = sphere; const m = new THREE.Mesh(g, this.mat); m.matrixAutoUpdate = false; m.visible = false; this.group.add(m); return m; }); this.tiles.push({ mesh, n, x: x0 + CELL / 2, z: z0 + CELL / 2, y: (y0 + y1) / 2 });
    }
  }
  look(cam) { let drawn = 0; for (const t of this.tiles) { const d = hypot(cam.x - t.x, cam.y - t.y, cam.z - t.z), e = max(0, d - CELL * .7), k = e < 6 ? 0 : e < 19 ? 1 : 2, on = e < U.uFar.value; t.mesh.forEach((m, i) => { m.visible = on && i === k; }); if (on) { const f = e < 7 ? 1 : 1 - .84 * min(1, (e - 7) / 39) ** 2 * (3 - 2 * min(1, (e - 7) / 39)); t.mesh[k].geometry.instanceCount = Math.ceil(t.n * min(1, f * this.mat.uniforms.uThick.value + .02)); drawn += t.mesh[k].geometry.instanceCount; } } this.drawn = drawn; }
}
/* ---------- leaves of every kind ---------- */
const LV = /* glsl */`in vec4 aPos,aTurn,aLook; in vec2 aTex; in vec3 aNor; out vec3 vP,vN; out vec2 vU; out float vT,vF;
#ifdef FLOWER
out float vG;
#endif
${COMMON} ${BEND}
vec3 spin(vec4 q,vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
void main(){ vec3 l=spin(aTurn,position*aPos.w),n=spin(aTurn,aNor),root=aPos.xyz,p; float bendy=aLook.x,hh=max(0.,l.y);
#ifdef LITTER
vec4 tr=trail(root.xz); vec3 tc=root-uCat; float cd=length(tc.xz),k=smoothstep(1.5,.3,cd)*smoothstep(1.6,.4,abs(tc.y)); vec2 mv=tr.rg*.55+tc.xz/max(cd,.1)*k*.6; float up=k*(1.-k)*1.1+tr.b*.07; float a=(k+tr.b)*(2.+aLook.y*5.); l.y+=l.x*sin(a)*.6*min(1.,k+tr.b); p=root+l+vec3(mv.x,up,mv.y);
#else
vec2 at=root.xz+l.xz*.6; vec4 tr=trail(at); vec3 tc=vec3(root.x+l.x*.7,root.y,root.z+l.z*.7)-uCat; float cd=length(tc.xz),k=smoothstep(1.7,.2,cd)*smoothstep(-.6,.5,root.y+l.y-uCat.y+.5)*smoothstep(4.5,2.,root.y-uCat.y); float lean=smoothstep(0.,1.6,hh)*bendy;
#ifdef FLOWER
vec3 fc=root-uCat; float fd=length(fc.xz); float fk=smoothstep(3.1,.9,fd)*smoothstep(5.,2.5,abs(fc.y)); vec2 shove=fc.xz/max(fd,.1)*fk*2.*smoothstep(0.,2.2,hh); vG=smoothstep(.9,1.5,length(cameraPosition-(root+vec3(shove.x,min(hh,cameraPosition.y-root.y),shove.y))))*smoothstep(1.1,1.9,length(root.xz-cameraPosition.xz)+abs(fc.y)*.3);
#else
vec2 shove=vec2(0.);
#endif
vec2 mv=shove+(tr.rg*1.15+tc.xz/max(cd,.1)*k*.95)*lean*min(1.4,.5+hh*.4)+breeze(root.xz+l.xz*.4)*lean*.12*(.5+hh*.25); l.y*=1.-tr.a*.72*step(.5,bendy); p=root+l+vec3(mv.x,-dot(mv,mv)*.28,mv.y);
#ifdef FLUTTER
p+=n*sin(uTime*1.7+root.x*2.1+root.z*1.3+position.x*2.)*.09*uWind*aPos.w*.25;
#endif
#endif

#ifdef LOCAL
p=(modelMatrix*vec4(root+l,1.)).xyz; n=normalize(mat3(modelMatrix)*n);
#endif
vN=n; vU=aTex; vT=aLook.z; vP=p; vF=shadowAt(p,n*.6); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
const LF = /* glsl */`in vec3 vP,vN; in vec2 vU; in float vT,vF; out vec4 o; uniform sampler2D uMap; uniform vec3 uTone; uniform float uThin,uRough; ${COMMON}
#ifdef FLOWER
in float vG;
#endif
void main(){ vec4 t=texture(uMap,vU); float w=max(fwidth(t.a),.0001); if(t.a<.42) discard;
#ifdef FLOWER
if(vG<1.&&hash(gl_FragCoord.xy)>vG) discard;
#endif
 vec3 v=cameraPosition-vP; float d=length(v); if(d<1.5&&hash(gl_FragCoord.xy)>smoothstep(.45,1.5,d)) discard; vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; float g=dot(t.rgb,vec3(.33)); n=normalize(n+vec3(dFdx(g),0.,dFdy(g))*-1.2); vec3 b=t.rgb*t.rgb*uTone*vT; vec3 c=lit(vP,n,v,b,uRough,uThin,0.,vF,openSky(vP)); o=finish(mist(c,vP,v),1.); }`;
const LD = /* glsl */`in vec4 aPos,aTurn; in vec2 aTex; out vec2 vU; vec3 spin(vec4 q,vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); } void main(){ vU=aTex; gl_Position=projectionMatrix*viewMatrix*vec4(aPos.xyz+spin(aTurn,position*aPos.w),1.); }`;
let leafDepth; const depthFor = map => leafDepth ||= new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { uMap: { value: map } }, vertexShader: LD, fragmentShader: 'in vec2 vU; uniform sampler2D uMap; out vec4 o; void main(){ if(texture(uMap,vU).a<.45) discard; o=vec4(1.); }' });
/** Collects leaf surfaces into one shape. Each is a strip that follows a curve, folded a little along its rib. */
export class Leaves {
  constructor() { this.P = []; this.N = []; this.T = []; this.I = []; }
  /** at: base. yaw: which way it leans. rise: starting angle up from flat. arc: how much it droops by the tip. */
  add(sprite, { at = [0, 0, 0], yaw = 0, rise = 1, arc = 1.2, len = 1, wide, rows = 5, fold = .25, roll = 0, twist = 0 }) {
    const [u, v, w, h, shape] = UV[sprite], W = (wide ?? len * shape) / 2, base = this.P.length / 3, sy = sin(yaw), cy = cos(yaw); let y = at[1], r = 0, a = rise;
    for (let i = 0; i <= rows; i++) { const t = i / rows, ca = cos(a), sa = sin(a); for (const s of [-1, 0, 1]) { const lift = Math.abs(s) * fold * W * (1 - t * .4), tw = twist * t + roll, ox = s * W * cos(tw), oy = lift + s * W * sin(tw), rr = r - sa * oy, yy = y + ca * oy; this.P.push(at[0] + sy * rr + cy * ox, yy, at[2] + cy * rr - sy * ox); const nl = hypot(1, fold), nx = -s * fold / nl, nu = 1 / nl; this.N.push(-sy * sa * nu + cy * nx, ca * nu, -cy * sa * nu - sy * nx); this.T.push(u + (s + 1) / 2 * w, v + t * h); } if (i < rows) for (let k = 0; k < 2; k++) { const q = base + i * 3 + k; this.I.push(q, q + 1, q + 3, q + 1, q + 4, q + 3); } r += ca * len / rows; y += sa * len / rows; a -= arc / rows; }
    return this;
  }
  /** Places many copies: each spot is {x,y,z,s, q:[x,y,z,w] or yaw, bend, tone}. */
  plant(spots, map, { tone = [1, 1, 1], thin = .8, rough = .55, litter = false, flutter = false, local = false, flower = false } = {}) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3)); g.setAttribute('aNor', new THREE.Float32BufferAttribute(this.N, 3)); g.setAttribute('aTex', new THREE.Float32BufferAttribute(this.T, 2)); g.setIndex(this.I); const n = spots.length, A = new Float32Array(n * 4), B = new Float32Array(n * 4), C = new Float32Array(n * 4), box = new THREE.Box3(), v = new THREE.Vector3(); let big = 0;
    spots.forEach((s, i) => { A.set([s.x, s.y, s.z, s.s ?? 1], i * 4); B.set(s.q || [0, sin((s.yaw || 0) / 2), 0, cos((s.yaw || 0) / 2)], i * 4); C.set([s.bend ?? 1, i * .618 % 1, s.tone ?? 1, 0], i * 4); box.expandByPoint(v.set(s.x, s.y, s.z)); big = max(big, s.s ?? 1); });
    g.setAttribute('aPos', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('aTurn', new THREE.InstancedBufferAttribute(B, 4)); g.setAttribute('aLook', new THREE.InstancedBufferAttribute(C, 4)); g.computeBoundingSphere(); const r = g.boundingSphere.radius + g.boundingSphere.center.length(); g.boundingSphere = box.getBoundingSphere(new THREE.Sphere()); g.boundingSphere.radius += r * big; g.instanceCount = n;
    const m = new THREE.Mesh(g, shader({ vertexShader: LV, fragmentShader: LF, side: THREE.DoubleSide, defines: { ...(litter && { LITTER: 1 }), ...(flutter && { FLUTTER: 1 }), ...(local && { LOCAL: 1 }), ...(flower && { FLOWER: 1 }) } }, { uMap: { value: map }, uTone: { value: new THREE.Vector3(...tone) }, uThin: { value: thin }, uRough: { value: rough } })); m.userData.depth = depthFor(map); m.matrixAutoUpdate = local; return m;
  }
}
/** Splits a long list of plants into neighbourhoods, so ones out of view are skipped. */
export function plots(spots, size = 24) { const m = new Map(); for (const s of spots) { const k = Math.floor(s.x / size) + ',' + Math.floor(s.z / size); m.has(k) ? m.get(k).push(s) : m.set(k, [s]); } return [...m.values()]; }
const quat = (() => { const q = new THREE.Quaternion(), r = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(); return (nx, ny, nz, spin = 0) => { q.setFromUnitVectors(up, v.set(nx, ny, nz).normalize()); r.setFromAxisAngle(up, spin); q.multiply(r); return [q.x, q.y, q.z, q.w]; }; })();
/** Plants everything leafy in the yard. */
export function plantYard(L, map, clearOf, Q, { OAK, LIMBS, TRELLIS, onPatio }) {
  const out = new THREE.Group(), casters = [], rnd = dice(23), R = (a, b) => a + rnd() * (b - a), put = (shape, spots, o, cast) => { for (const p of plots(spots, o?.plot)) { const m = shape.plant(p, map, o); out.add(m); if (cast) casters.push(m); } };
  const scatter = (n, want, make) => { const a = []; n = Math.round(n * Q.plants); for (let t = 0; a.length < n && t < n * 30; t++) { const x = R(-56, 56), z = R(-56, 49); if (rnd() > want(x, z)) continue; const y = L.ground(x, z); if (clearOf(x, y + .5, z, 1.4) < .7) continue; a.push({ x, y: y - .03, z, yaw: R(0, 6.28), tone: R(.75, 1.1), ...make(x, z) }); } return a; };
  const g = L.grassAt, lawn = (x, z) => L.owl.inLawn(x, z) < 1.05, wild = (x, z) => !lawn(x, z) && g(x, z) > .7;
  for (let k = 0; k < 2; k++) { const f = new Leaves(), n = 9 - k * 2; for (let i = 0; i < n; i++) f.add('fern', { yaw: i / n * 6.28 + R(-.3, .3), rise: R(1.05, 1.42), arc: R(1.3, 2.1), len: R(.8, 1.15), rows: 8, fold: .12, roll: R(-.3, .3) }); put(f, scatter(60, (x, z) => (wild(x, z) ? .35 : 0) + (hypot(x, z) > 42 && !lawn(x, z) && z < 30 ? .7 : 0), () => ({ s: R(2.4, 5) })), { tone: [.8, .95, .62], rough: .6 }, true); }
  for (const [kind, n, s0, s1, up, tone] of [['hosta', 40, 1.5, 3, .9, [.75, .92, .7]], ['plantain', 90, .7, 1.5, .5, [.9, 1, .7]], ['dandelion', 100, .8, 1.6, .55, [.9, 1.05, .6]], ['foxglove', 45, 1.6, 2.8, .95, [.85, .95, .7]]]) { const f = new Leaves(); for (let i = 0; i < 9; i++) f.add(kind, { yaw: i * 2.4 + R(-.2, .2), rise: up + R(-.25, .3), arc: R(.7, 1.4), len: R(.65, 1.1), rows: 5, fold: .3, roll: R(-.25, .25) }); put(f, scatter(n, (x, z) => kind === 'dandelion' || kind === 'plantain' ? (g(x, z) > .12 ? .5 : 0) : wild(x, z) ? .5 : 0, () => ({ s: R(s0, s1) })), { tone, rough: .5 }, kind === 'hosta'); }
  for (const [kind, n, s0, s1] of [['seed', 170, 2.2, 4], ['clock', 40, 1.7, 2.9], ['clover', 130, .9, 1.7], ['daisy', 70, .9, 1.8]]) { const f = new Leaves(); for (const yaw of [.3, 1.87]) f.add(kind, { yaw, rise: 1.57, arc: kind === 'seed' || kind === 'daisy' ? .22 : .01, len: 1, rows: 4, fold: 0 }); put(f, scatter(n, (x, z) => kind === 'seed' ? (wild(x, z) ? .8 : 0) : g(x, z) > .2 ? .5 : 0, () => ({ s: R(s0, s1) })), { tone: kind === 'seed' ? [.5, .43, .3] : [.55, .58, .5], thin: .8, rough: .8, flower: true }); }
  /* fallen leaves: thick under the oak, thin elsewhere */
  for (let k = 0; k < 4; k++) { const f = new Leaves(); f.add('oak' + k * 2, { at: [0, .03, -.5], rise: R(.1, .5), arc: R(.4, 1.1), len: 1, rows: 4, fold: R(.1, .5), roll: R(-.2, .2) }); const q = [], n = 420 * Q.plants; for (let t = 0; q.length < n && t < 9000; t++) { const near = rnd() < .62, a = R(0, 6.28), r = 6 + Math.sqrt(rnd()) * 24, x = near ? OAK.x + sin(a) * r : R(-56, 56), z = near ? OAK.z + cos(a) * r : R(-56, 49); if (Math.abs(x) > 57 || Math.abs(z) > 57 || clearOf(x, L.ground(x, z) + .3, z, .5) < .2) continue; q.push({ x, y: L.ground(x, z) + (onPatio(x, z) > .5 ? .1 : .04), z, s: R(.6, 1.15), q: quat(R(-.25, .25), 1, R(-.25, .25), R(0, 6.28)), tone: R(.55, 1.05) }); } put(f, q, { tone: [.9, .78, .6], thin: .5, rough: .6, litter: true }); }
  /* ivy: wherever claws can hold */
  const ivy = [], sprig = (x, y, z, nx, nz, s) => ivy.push({ x: x + nx * .12, y, z: z + nz * .12, s: s * R(.7, 1.25), q: quat(nx * 1.6 + R(-.5, .5), .75 + R(-.4, .4), nz * 1.6 + R(-.5, .5), R(-.7, .7)), bend: .12, tone: R(.6, 1.15) });
  for (let i = 0; i < 950 * Q.plants; i++) { const lo = rnd() < .62, a = lo ? .15 + (rnd() + rnd() - 1) * .62 : 1.75 + (rnd() + rnd() - 1) * .85, y = lo ? R(6.5, 15.8) : R(20, 34), r = OAK.foot + (OAK.r - OAK.foot) * y / OAK.crown + .1; sprig(OAK.x + sin(a) * r, y, OAK.z + cos(a) * r, sin(a), cos(a), 1.15); }
  for (const [x, z, w, side] of TRELLIS) for (let i = 0; i < 260 * Q.plants; i++) { const y = R(-.2, 14.6) * (rnd() < .3 ? .5 : 1), o = (rnd() + rnd() - 1) * w * 1.15; side === 'x' ? sprig(x - Math.sign(x) * .05, y, z + o, -Math.sign(x), 0, 1.05) : sprig(x + o, y, z + .05, 0, 1, 1.05); }
  for (let k = 0; k < 4; k++) { const f = new Leaves(); f.add('ivy' + k * 2, { rise: .15, arc: .5, len: 1, rows: 2, fold: .22 }).add('ivy' + (k * 2 + 1) % 8, { at: [.5, .1, -.4], yaw: 1.4, rise: .2, arc: .6, len: .8, rows: 2, fold: .2 }).add('ivy' + (k + 3) % 8, { at: [-.45, .02, -.2], yaw: -1.7, rise: .1, arc: .5, len: .75, rows: 2, fold: .2 }); put(f, ivy.filter((_, i) => i % 4 === k), { tone: [.75, .95, .55], thin: .7, rough: .5 }); }
  /* the canopy: sprays of leaves along every limb */
  const sp = [], tip = (x, y, z, s) => sp.push({ x, y, z, s, q: quat(R(-1, 1), R(-.2, 1.2), R(-1, 1), R(0, 6.28)), bend: 0, tone: R(.55, 1) });
  for (const l of LIMBS) { const low = l.b[1] < 22, n = (low ? 26 : 150) * Q.plants; for (let i = 0; i < n; i++) { const t = low ? R(.55, 1.12) : .28 + .85 * Math.sqrt(rnd()), wide = low ? 2.6 : 3 + t * 8, a = R(0, 6.28), e = R(-.7, 1), x = l.a[0] + (l.b[0] - l.a[0]) * t + cos(a) * wide * rnd(), y = l.a[1] + (l.b[1] - l.a[1]) * t + e * wide * .6 * (low ? -.8 : 1), z = l.a[2] + (l.b[2] - l.a[2]) * t + sin(a) * wide * rnd(); if (y > (low ? 3 : 17)) tip(x, low ? min(y, l.a[1] + (l.b[1] - l.a[1]) * t - .9) : y, z, R(3, low ? 4 : 6)); } }
  for (let i = 0; i < 330 * Q.plants; i++) { const a = R(0, 6.28), b = R(.05, 1.25), r = R(13, 23); tip(OAK.x + cos(a) * cos(b) * r, 41 + sin(b) * r * .85, OAK.z + sin(a) * cos(b) * r, R(4.5, 7)); }
  const s1 = new Leaves(); for (let i = 0; i < 3; i++) s1.add('spray', { yaw: i * 2.1, rise: R(.1, .5), arc: R(.4, 1), len: R(.8, 1), rows: 3, fold: .15, roll: R(-.4, .4) }); put(s1, sp, { tone: [.7, .85, .5], thin: 1, rough: .6, flutter: true, plot: 14 }, true);
  return { group: out, casters };
}
export { quat };
