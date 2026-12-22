// Glows, smoke, laser beams, wing trails and the instanced aircraft fleets.
import * as THREE from 'three';
import { SPAN } from './layout.js';
import { U, AIR, craftMat } from './materials.js';
export const CELL = { glow: 0, smoke: 1, ring: 2, star: 3, disc: 4, rapid: 5, multi: 6, power: 7, net: 8, fix: 9, ray: 10, streak: 11, cloud: 12, bang: 13, heart: 14 };
function sheet() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), at = (i, f) => { g.save(); g.beginPath(); g.rect(i % 4 * 128, (i >> 2) * 128, 128, 128); g.clip(); g.translate(i % 4 * 128 + 64, (i >> 2) * 128 + 64); g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round'; f(); g.restore(); }, blob = (x, y, r, a = 1) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(255,255,255,${a})`); q.addColorStop(.4, `rgba(255,255,255,${a * .45})`); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(-64, -64, 128, 128); }, poly = p => { g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); };
  at(0, () => blob(0, 0, 62)); at(1, () => { for (let i = 0; i < 9; i++) { const a = i * 2.4, r = i * 3.4; blob(Math.cos(a) * r, Math.sin(a) * r, 32, .55); } }); at(2, () => { const q = g.createRadialGradient(0, 0, 38, 0, 0, 61); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.75, 'rgba(255,255,255,1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(-64, -64, 128, 128); });
  at(3, () => { g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, r = k % 2 ? 9 : 58; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); }); at(4, () => { const q = g.createRadialGradient(0, 0, 0, 0, 0, 60); q.addColorStop(0, 'rgba(255,255,255,.2)'); q.addColorStop(.85, 'rgba(255,255,255,.5)'); q.addColorStop(.94, 'rgba(255,255,255,1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 60, 0, 7); g.fill(); });
  at(5, () => { for (const x of [-30, -2, 26]) { poly([[x - 12, -34], [x + 12, 0], [x - 12, 34], [x - 1, 34], [x + 24, 0], [x - 1, -34]]); g.fill(); } }); at(6, () => { g.lineWidth = 11; for (const a of [-.62, 0, .62]) { g.save(); g.translate(0, 40); g.rotate(a); g.beginPath(); g.moveTo(0, -18); g.lineTo(0, -66); g.stroke(); poly([[-14, -60], [0, -84], [14, -60]]); g.fill(); g.restore(); } });
  at(7, () => { poly([[10, -52], [-30, 8], [-4, 8], [-12, 52], [32, -12], [5, -12]]); g.fill(); }); at(8, () => { g.lineWidth = 6; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(Math.cos(a) * 48, Math.sin(a) * 48); g.lineTo(-Math.cos(a) * 48, -Math.sin(a) * 48); g.stroke(); } for (const r of [18, 34, 48]) { g.beginPath(); for (let i = 0; i <= 8; i++) { const a = i * Math.PI / 4; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.stroke(); } });
  at(9, () => { g.fillRect(-14, -44, 28, 88); g.fillRect(-44, -14, 88, 28); }); at(10, () => { const q = g.createLinearGradient(0, -64, 0, 64); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.5, '#fff'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(-64, -64, 128, 128); });
  at(12, () => { for (let i = 0; i < 22; i++) { const a = i * 2.4, r = Math.sqrt(i) * 8.4; blob(Math.cos(a) * r, Math.sin(a) * r * .55 + 4, 25, .5); } }); at(13, () => { g.beginPath(); for (let k = 0; k < 22; k++) { const a = k * Math.PI / 11, r = k % 2 ? 26 : 44 + (k * 7) % 18; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); }); at(14, () => { g.beginPath(); g.moveTo(0, 44); g.bezierCurveTo(-82, -12, -38, -64, 0, -22); g.bezierCurveTo(38, -64, 82, -12, 0, 44); g.fill(); });
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.premultiplyAlpha = false; return t;
}
const quad = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
const BLEND = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
let SHEET;
/** Billboards. `add` 1 is light, 0 is smoke; both share one draw call. */
export class Sprites {
  constructor(scene, n = 700, cloud = false) {
    SHEET ||= sheet(); this.n = n; this.i = 0; this.list = []; this.a = new Float32Array(n * 4); this.b = new Float32Array(n * 4); this.c = new Float32Array(n * 3); const g = this.g = quad(); for (const [k, v, s] of [['at', this.a, 4], ['col', this.b, 4], ['kind', this.c, 3]]) g.setAttribute(k, new THREE.InstancedBufferAttribute(v, s).setUsage(cloud ? THREE.StaticDrawUsage : THREE.DynamicDrawUsage));
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...BLEND, glslVersion: THREE.GLSL3, uniforms: { ...U, uSheet: { value: SHEET } }, vertexShader: /* glsl */`in vec4 at,col; in vec3 kind; out vec4 vCol; out vec2 vUv; out float vAdd; out vec3 vWp; uniform float uTime;
void main(){ vec3 p=at.xyz; float s=at.w; vCol=col; ${cloud ? `p.x+=uTime*3.; p.xz+=${SPAN}.*floor((cameraPosition.xz-p.xz)/${SPAN}.+.5); float L=distance(p,cameraPosition); vCol.a*=smoothstep(45.,190.,L)*smoothstep(1050.,800.,L); if(vCol.a<.01){ gl_Position=vec4(2.,2.,2.,1.); return; }` : ''}
vec2 q=position.xy; float c=cos(kind.y),n=sin(kind.y); q=vec2(q.x*c-q.y*n,q.x*n+q.y*c)*s; vec4 v=viewMatrix*vec4(p,1.); v.xy+=q${cloud ? '*vec2(1.7,1.)' : ''}; float k=floor(kind.x+.5); vUv=(vec2(mod(k,4.),floor(k/4.))+vec2(position.x+.5,.5-position.y)*.98+.01)/4.; vAdd=kind.z; vWp=p; gl_Position=projectionMatrix*v; }`,
      fragmentShader: /* glsl */`in vec4 vCol; in vec2 vUv; in float vAdd; in vec3 vWp; out vec4 o; uniform sampler2D uSheet; ${AIR}
void main(){ float a=texture(uSheet,vUv).a*vCol.a; if(a<.004) discard; vec3 c=vCol.rgb; ${cloud ? 'c=mix(airCol(normalize(vWp-cameraPosition),vWp.y),c*(uAmbHi+uSunCol*.75),.42);' : ''} o=vec4(c*a,a*(1.-vAdd)); }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = cloud ? 4 : 6; scene.add(this.mesh); if (!cloud) this.g.instanceCount = 0;
  }
  add(o) { if (this.list.length >= this.n - 40) this.list.shift(); const q = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, size: 1, grow: 0, life: .5, r: 1, g: 1, b: 1, a: 1, cell: 0, add: 1, rot: Math.random() * 6.28, spin: 0, drag: 0, grav: 0, ...o }; q.max = q.life; this.list.push(q); return q; }
  begin() { this.k = 0; }
  put(x, y, z, size, r, g, b, a, cell = 0, add = 1, rot = 0) { const k = this.k; if (k >= this.n) return; this.k++; this.a.set([x, y, z, size], k * 4); this.b.set([r, g, b, a], k * 4); this.c.set([cell, rot, add], k * 3); }
  update(dt) { this.begin(); this.list = this.list.filter(q => (q.life -= dt) > 0); for (const q of this.list) { const d = Math.exp(-q.drag * dt); q.vx *= d; q.vy = q.vy * d - q.grav * dt; q.vz *= d; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.rot += q.spin * dt; const t = q.life / q.max; this.put(q.x, q.y, q.z, q.size + q.grow * (1 - t), q.r, q.g, q.b, q.a * Math.min(1, t * 1.6), q.cell, q.add, q.rot); } }
  end() { this.g.instanceCount = this.k; for (const [k, s] of [['at', 4], ['col', 4], ['kind', 3]]) { const A = this.g.attributes[k]; A.clearUpdateRanges(); A.addUpdateRange(0, this.k * s); A.needsUpdate = true; } }
}
/** Glowing line segments: lasers, wing trails and searchlights. */
export class Beams {
  constructor(scene, n = 420) {
    this.n = n; this.a = new Float32Array(n * 4); this.b = new Float32Array(n * 4); this.c = new Float32Array(n * 4); const g = this.g = quad(); for (const [k, v] of [['p0', this.a], ['p1', this.b], ['col', this.c]]) g.setAttribute(k, new THREE.InstancedBufferAttribute(v, 4).setUsage(THREE.DynamicDrawUsage)); g.instanceCount = 0;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...BLEND, glslVersion: THREE.GLSL3, side: THREE.DoubleSide, vertexShader: `in vec4 p0,p1,col; out vec4 vCol; out vec2 q; out float hot; void main(){ float t=position.y+.5; vec3 p=mix(p0.xyz,p1.xyz,t),d=normalize(p1.xyz-p0.xyz+1e-5),v=normalize(cameraPosition-p),s=normalize(cross(d,v)+1e-5); p+=s*position.x*mix(p0.w,p1.w,t); vCol=col; q=vec2(position.x*2.,t); hot=col.a>1.?1.:0.; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
      fragmentShader: 'in vec4 vCol; in vec2 q; in float hot; out vec4 o; void main(){ if(vCol.a<-5.){ o=vec4(vCol.rgb*(.72+.28*q.x),1.); return; } float e=1.-q.x*q.x; float a=hot>.5?e*e*smoothstep(0.,.25,q.y)*smoothstep(1.,.88,q.y):vCol.a<0.?e*-vCol.a*(1.-q.y)*(1.-q.y)*1.6:e*vCol.a; vec3 c=mix(vCol.rgb,vec3(1.),hot*smoothstep(.45,1.,e)); o=vec4(c*a,0.); }' })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 7; scene.add(this.mesh);
  }
  begin() { this.k = 0; } /** Alpha above 1 means a hot laser with a white core; below 0, a searchlight that fades out; below -5, solid cloth. */
  put(a, b, w0, w1, r, g, bl, al) { const k = this.k; if (k >= this.n) return; this.k++; this.a.set([a.x, a.y, a.z, w0], k * 4); this.b.set([b.x, b.y, b.z, w1], k * 4); this.c.set([r, g, bl, al], k * 4); }
  end() { this.g.instanceCount = this.k; for (const k of ['p0', 'p1', 'col']) { const A = this.g.attributes[k]; A.clearUpdateRanges(); A.addUpdateRange(0, this.k * 4); A.needsUpdate = true; } }
}
/** Many copies of one model in a single draw call. */
let craft; const O = new THREE.Object3D(); O.rotation.order = 'YXZ';
export class Fleet {
  constructor(scene, geo, n) { craft ||= craftMat(); this.n = n; this.x = new Float32Array(n * 4); geo.setAttribute('extra', new THREE.InstancedBufferAttribute(this.x, 4).setUsage(THREE.DynamicDrawUsage)); this.mesh = new THREE.InstancedMesh(geo, craft, n); this.mesh.frustumCulled = false; this.mesh.count = 0; scene.add(this.mesh); }
  begin() { this.k = 0; }
  put(p, yaw, pitch, roll, s = 1, flash = 0, phase = 0, col) { if (this.k >= this.n) return; O.position.copy(p); O.rotation.set(pitch, yaw, roll); O.scale.setScalar(s); O.updateMatrix(); this.mesh.setMatrixAt(this.k, O.matrix); this.x[this.k * 4] = flash; this.x[this.k * 4 + 1] = phase; if (col) { this.x[this.k * 4 + 2] = col[0]; this.x[this.k * 4 + 3] = Math.min(.996, col[1]) + Math.floor(col[2] * 255); } this.k++; }
  end() { this.mesh.count = this.k; if (this.k) { this.mesh.instanceMatrix.needsUpdate = true; this.mesh.geometry.attributes.extra.needsUpdate = true; } }
}
export function makeClouds(scene, n = 130) { const s = new Sprites(scene, n, true); for (let i = 0; i < n; i++) { const low = i % 5 < 2, w = low ? .9 : 1; s.a.set([Math.random() * SPAN, low ? 20 + Math.random() * 70 : 730 + Math.random() * 150, Math.random() * SPAN, low ? 150 + Math.random() * 90 : 90 + Math.random() * 130], i * 4); s.b.set([w, w * .96, w * .94, low ? .5 : .62], i * 4); s.c.set([CELL.cloud, 0, 0], i * 3); } return s; }
