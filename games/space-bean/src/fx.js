// Glows, smoke, lasers and crowds of identical models. Each class is a single draw call.
import * as THREE from 'three';
import { realMany, geoOf } from './real.js';
export const CELL = { glow: 0, smoke: 1, ring: 2, star: 3, disc: 4, paw: 5, bolt: 7, bone: 8, lock: 9, aim: 10, orb: 11, holo: 12, fire: 13, heart: 14, twin: 15, flare: 6 };
function sheet() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
  const at = (i, f) => { g.save(); g.beginPath(); g.rect(i % 4 * 128, (i >> 2) * 128, 128, 128); g.clip(); g.translate(i % 4 * 128 + 64, (i >> 2) * 128 + 64); g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round'; f(); g.restore(); };
  const fade = (r0, r1, stops) => { const q = g.createRadialGradient(0, 0, r0, 0, 0, r1); stops.forEach(([k, a]) => q.addColorStop(k, `rgba(255,255,255,${a})`)); g.fillStyle = q; g.fillRect(-64, -64, 128, 128); }, blob = (x, y, r, a = 1) => { g.save(); g.translate(x, y); fade(0, r, [[0, a], [.4, a * .45], [1, 0]]); g.restore(); };
  const cloud = (n, r, a, seed) => { const h = i => { const v = Math.sin((i + seed) * 127.1) * 43758.5; return v - Math.floor(v); }; for (let i = 0; i < n; i++) { const q = h(i) * 6.283, d = Math.sqrt(h(i + 50)) * 34; blob(Math.cos(q) * d, Math.sin(q) * d, r * (.6 + h(i + 99) * .7), a); } g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < n * .7; i++) { const q = h(i + 200) * 6.283, d = 14 + h(i + 250) * 44; blob(Math.cos(q) * d, Math.sin(q) * d, r * (.3 + h(i + 300) * .5), a * .8); } g.globalCompositeOperation = 'source-over'; };
  const star = (n, r0, r1) => { g.beginPath(); for (let k = 0; k < n * 2; k++) { const a = k * Math.PI / n, r = k % 2 ? r0 : r1; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); }, oval = (x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill(); };
  at(0, () => blob(0, 0, 62)); at(1, () => cloud(26, 25, .3, 7)); at(2, () => fade(38, 61, [[0, 0], [.75, 1], [1, 0]])); at(3, () => star(4, 9, 58)); at(4, () => { fade(0, 60, [[0, .2], [.85, .5], [.94, 1], [1, 0]]); });
  at(5, () => { oval(0, 18, 30, 25); oval(-42, -4, 11, 15, -.3); oval(-16, -30, 12, 17); oval(16, -30, 12, 17); oval(42, -4, 11, 15, .3); }); at(6, () => { g.save(); g.scale(1, .05); blob(0, 0, 63, 1); g.restore(); g.save(); g.scale(1, .16); blob(0, 0, 40, .8); g.restore(); blob(0, 0, 20, .8); }); at(7, () => { g.beginPath(); [[10, -52], [-30, 8], [-4, 8], [-12, 52], [32, -12], [5, -12]].forEach(p => g.lineTo(...p)); g.fill(); });
  at(8, () => { g.fillRect(-32, -11, 64, 22); for (const x of [-36, 36]) for (const y of [-12, 12]) oval(x, y, 16, 16); });
  at(9, () => { g.lineWidth = 5; for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(52, 22); g.lineTo(52, 52); g.lineTo(22, 52); g.stroke(); g.fillRect(-3, 40, 6, 12); } }); at(10, () => { g.lineWidth = 4; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(0, 0, 46, i * 1.571 + .25, i * 1.571 + 1.32); g.stroke(); g.save(); g.rotate(i * 1.571); g.fillRect(30, -1.5, 26, 3); g.restore(); } g.globalAlpha = .6; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 30, 0, 7); g.stroke(); g.globalAlpha = 1; oval(0, 0, 3.5, 3.5); });
  at(12, () => { g.lineWidth = 3; g.beginPath(); for (let i = 0; i < 7; i++) g.lineTo(Math.cos(i * 1.0472) * 56, Math.sin(i * 1.0472) * 56); g.stroke(); g.lineWidth = 6; for (let i = 0; i < 6; i += 2) { g.beginPath(); g.moveTo(Math.cos(i * 1.0472 + .3) * 48, Math.sin(i * 1.0472 + .3) * 48); g.lineTo(Math.cos(i * 1.0472 + .75) * 48, Math.sin(i * 1.0472 + .75) * 48); g.stroke(); } }); at(15, () => { for (const x of [-20, 20]) { g.fillRect(x - 7, -40, 14, 80); } });
  at(11, () => { fade(0, 62, [[0, 1], [.34, 1], [.46, .55], [1, 0]]); }); at(13, () => cloud(40, 17, .5, 3)); at(14, () => { g.beginPath(); g.moveTo(0, 44); g.bezierCurveTo(-82, -12, -38, -64, 0, -22); g.bezierCurveTo(38, -64, 82, -12, 0, 44); g.fill(); });
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.premultiplyAlpha = false; return t;
}
const quad = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
const BLEND = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
const send = (g, list, k) => { for (const [n, s] of list) { const A = g.attributes[n]; A.clearUpdateRanges(); A.addUpdateRange(0, k * s); A.needsUpdate = true; } };
let SHEET;
/** Billboards that always face the camera. `add` 1 is light, 0 is smoke. */
export class Sprites {
  constructor(scene, n = 500, top = false) {
    SHEET ||= sheet(); this.n = n; this.k = 0; this.list = []; this.a = new Float32Array(n * 4); this.b = new Float32Array(n * 4); this.c = new Float32Array(n * 3); const g = this.g = quad(); for (const [k, v, s] of [['at', this.a, 4], ['col', this.b, 4], ['kind', this.c, 3]]) g.setAttribute(k, new THREE.InstancedBufferAttribute(v, s).setUsage(THREE.DynamicDrawUsage)); g.instanceCount = 0;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...BLEND, depthTest: !top, glslVersion: THREE.GLSL3, uniforms: { uSheet: { value: SHEET } }, vertexShader: 'in vec4 at,col; in vec3 kind; out vec4 vCol; out vec2 vUv; out float vAdd; void main(){ vCol=col; float c=cos(kind.y),n=sin(kind.y); vec2 q=position.xy; q=vec2(q.x*c-q.y*n,q.x*n+q.y*c)*at.w; vec4 v=viewMatrix*vec4(at.xyz,1.); v.xy+=q; float k=floor(kind.x+.5); vUv=(vec2(mod(k,4.),floor(k/4.))+vec2(position.x+.5,.5-position.y)*.98+.01)/4.; vAdd=kind.z; gl_Position=projectionMatrix*v; }', fragmentShader: 'in vec4 vCol; in vec2 vUv; in float vAdd; out vec4 o; uniform sampler2D uSheet; void main(){ float a=texture(uSheet,vUv).a*vCol.a; if(a<.004) discard; o=vec4(vCol.rgb*a,a*(1.-vAdd)); }' })); this.mesh.frustumCulled = false; this.mesh.renderOrder = top ? 20 : 6; scene.add(this.mesh);
  }
  add(o) { if (this.list.length >= this.n - 60) this.list.shift(); const q = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, size: 1, grow: 0, life: .5, r: 1, g: 1, b: 1, a: 1, cell: 0, add: 1, rot: Math.random() * 6.28, spin: 0, drag: 0, grav: 0, ...o }; q.max = q.life; this.list.push(q); return q; }
  put(x, y, z, size, r, g, b, a, cell = 0, add = 1, rot = 0) { const k = this.k; if (k >= this.n) return; this.k++; this.a.set([x, y, z, size], k * 4); this.b.set([r, g, b, a], k * 4); this.c.set([cell, rot, add], k * 3); }
  update(dt) { this.k = 0; this.list = this.list.filter(q => (q.life -= dt) > 0); for (const q of this.list) { const d = Math.exp(-q.drag * dt); q.vx *= d; q.vy = q.vy * d - q.grav * dt; q.vz *= d; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.rot += q.spin * dt; const t = q.life / q.max; this.put(q.x, q.y, q.z, q.size + q.grow * (1 - t), q.r, q.g, q.b, q.a * Math.min(1, t * 1.6), q.cell, q.add, q.rot); } }
  end() { this.g.instanceCount = this.k; send(this.g, [['at', 4], ['col', 4], ['kind', 3]], this.k); }
}
/** Glowing line segments. Alpha above 1 means a hot laser with a white core. */
export class Beams {
  constructor(scene, n = 120) {
    this.n = n; this.k = 0; this.a = new Float32Array(n * 4); this.b = new Float32Array(n * 4); this.c = new Float32Array(n * 4); const g = this.g = quad(); for (const [k, v] of [['p0', this.a], ['p1', this.b], ['col', this.c]]) g.setAttribute(k, new THREE.InstancedBufferAttribute(v, 4).setUsage(THREE.DynamicDrawUsage)); g.instanceCount = 0;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...BLEND, glslVersion: THREE.GLSL3, side: THREE.DoubleSide, vertexShader: 'in vec4 p0,p1,col; out vec4 vCol; out vec2 q; void main(){ float t=position.y+.5; vec3 p=mix(p0.xyz,p1.xyz,t),d=normalize(p1.xyz-p0.xyz+1e-5),v=normalize(cameraPosition-p),s=normalize(cross(d,v)+1e-5); p+=s*position.x*mix(p0.w,p1.w,t); vCol=col; q=vec2(position.x*2.,t); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }', fragmentShader: 'in vec4 vCol; in vec2 q; out vec4 o; void main(){ float hot=step(1.,vCol.a),e=1.-q.x*q.x,a=mix(e*vCol.a,e*e*smoothstep(0.,.25,q.y)*smoothstep(1.,.88,q.y),hot); vec3 c=mix(vCol.rgb,vec3(1.),hot*smoothstep(.45,1.,e)); o=vec4(c*a,0.); }' })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 7; scene.add(this.mesh);
  }
  begin() { this.k = 0; }
  put(ax, ay, az, bx, by, bz, w0, w1, r, g, b, al) { const k = this.k; if (k >= this.n) return; this.k++; this.a.set([ax, ay, az, w0], k * 4); this.b.set([bx, by, bz, w1], k * 4); this.c.set([r, g, b, al], k * 4); }
  end() { this.g.instanceCount = this.k; send(this.g, [['p0', 4], ['p1', 4], ['col', 4]], this.k); }
}
/** Many copies of one model, given by name or as a shape. */
const O = new THREE.Object3D();
export class Crowd {
  constructor(scene, geo, n) { this.n = n; this.k = 0; this.mesh = new THREE.InstancedMesh(geoOf(geo), realMany(geo), n); this.mesh.frustumCulled = false; this.mesh.count = 0; scene.add(this.mesh); }
  /** Gives the crowd a second, see-through copy for things so far off that they are still fading in. */
  hazy(scene, name) { this.far = new THREE.InstancedMesh(this.mesh.geometry, realMany(name, true), this.n); this.far.frustumCulled = false; this.far.count = 0; this.far.renderOrder = -2; this.f = 0; scene.add(this.far); }
  begin() { this.k = this.f = 0; }
  put(x, y, z, rx = 0, ry = 0, rz = 0, s = 1) { if (this.far && (z < -170 || z > 110)) { if (this.f >= this.n) return; O.position.set(x, y, z); O.rotation.set(rx, ry, rz); O.scale.setScalar(s); O.updateMatrix(); this.far.setMatrixAt(this.f++, O.matrix); return; } if (this.k >= this.n) return; O.position.set(x, y, z); O.rotation.set(rx, ry, rz); O.scale.setScalar(s); O.updateMatrix(); this.mesh.setMatrixAt(this.k++, O.matrix); }
  /** Places one with its nose along a direction. */ aim(x, y, z, vx, vy, vz, roll, s) { this.put(x, y, z, 0, 0, 0, s); if (!this.k) return; O.position.set(x, y, z); O.scale.setScalar(s); O.lookAt(x + vx, y + vy, z + vz); O.rotateZ(roll); O.updateMatrix(); this.mesh.setMatrixAt(this.k - 1, O.matrix); }
  end() { this.mesh.count = this.k; this.mesh.visible = this.k > 0; if (this.k) this.mesh.instanceMatrix.needsUpdate = true; if (this.far) { this.far.count = this.f; this.far.visible = this.f > 0; if (this.f) this.far.instanceMatrix.needsUpdate = true; } }
}
