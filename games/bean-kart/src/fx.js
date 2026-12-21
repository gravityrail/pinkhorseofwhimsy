// Particles, paw-print trail, skid marks, snow and little floating hearts.
import * as THREE from 'three';
import { canvas, tex } from './kit.js';

/** Particle shapes. 0 is a soft puff; the rest are tiles in a small picture sheet. */
export const SHAPE = { puff: 0, star: 1, heart: 2, note: 3, flower: 4, paw: 5, paper: 6, ball: 7 };
function sheet() {
  const t = tex(canvas(256, 128, g => {
    const at = (i, f) => { g.save(); g.translate((i % 4) * 64 + 32, (i >> 2) * 64 + 32); g.fillStyle = '#fff'; f(); g.restore(); }, dot = (x, y, r, r2 = r) => { g.beginPath(); g.ellipse(x, y, r, r2, 0, 0, 7); g.fill(); };
    at(1, () => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, r = k % 2 ? 12 : 27; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); });
    at(2, () => { g.beginPath(); g.moveTo(0, 24); g.bezierCurveTo(-42, -6, -20, -34, 0, -12); g.bezierCurveTo(20, -34, 42, -6, 0, 24); g.fill(); });
    at(3, () => { dot(-12, 16, 9, 7); dot(14, 11, 9, 7); g.fillRect(-7, -20, 5, 36); g.fillRect(18, -24, 5, 36); g.beginPath(); g.moveTo(-7, -20); g.lineTo(23, -26); g.lineTo(23, -15); g.lineTo(-7, -9); g.fill(); });
    at(4, () => { for (let k = 0; k < 6; k++) { const a = k * 1.047; dot(Math.cos(a) * 14, Math.sin(a) * 14, 10); } g.fillStyle = '#777'; dot(0, 0, 8); });
    at(5, () => { dot(0, 10, 14, 12); for (const [x, y] of [[-18, -4], [-7, -16], [7, -16], [18, -4]]) dot(x, y, 6, 8); });
    at(6, () => g.fillRect(-18, -12, 36, 24));
    at(7, () => { dot(0, 0, 25); g.fillStyle = '#222'; dot(0, 0, 8); for (let k = 0; k < 5; k++) { const a = k * 1.2566 - 1.57; dot(Math.cos(a) * 20, Math.sin(a) * 20, 5); } });
  }), false); t.flipY = false; return t;
}
export class Puffs {
  constructor(scene, n = 420) {
    this.n = n; this.i = 0; this.alive = 0; this.p = new Float32Array(n * 3).fill(-9999); this.c = new Float32Array(n * 4); this.s = new Float32Array(n); this.k = new Float32Array(n * 2); this.d = Array.from({ length: n }, () => ({ life: 0 }));
    const g = this.g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('col', new THREE.BufferAttribute(this.c, 4)); g.setAttribute('size', new THREE.BufferAttribute(this.s, 1)); g.setAttribute('kind', new THREE.BufferAttribute(this.k, 2));
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { h: { value: 800 }, t: { value: sheet() } }, vertexShader: 'attribute vec4 col; attribute float size; attribute vec2 kind; varying vec4 v; varying vec4 r; uniform float h; void main(){ v=col; r=vec4(floor(mod(kind.x,4.)),floor(kind.x/4.),cos(kind.y),sin(kind.y)); vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(180.,size*h/-q.z); }',
      fragmentShader: 'varying vec4 v; varying vec4 r; uniform sampler2D t; void main(){ vec2 q=gl_PointCoord-.5; if(r.x+r.y<.5){ gl_FragColor=vec4(v.rgb,v.a*smoothstep(.5,.12,length(q))); return; } q=vec2(q.x*r.z-q.y*r.w,q.x*r.w+q.y*r.z); if(max(abs(q.x),abs(q.y))>.49) discard; vec4 c=texture2D(t,(floor(r.xy+.5)+q+.5)/vec2(4.,2.)); if(c.a<.05) discard; gl_FragColor=vec4(v.rgb*c.rgb,min(1.,v.a*1.6)*c.a); }' });
    this.m = m; const o = this.o = new THREE.Points(g, m); o.frustumCulled = false; scene.add(o);
  }
  add(x, y, z, vx, vy, vz, size, life, r, g, b, a = .6, grow = 1.5, grav = 0, shape = 0, spin = 0) { const k = this.i = (this.i + 1) % this.n; Object.assign(this.d[k], { life, max: life, vx, vy, vz, size, a, grow, grav, spin }); this.p[k * 3] = x; this.p[k * 3 + 1] = y; this.p[k * 3 + 2] = z; this.c[k * 4] = r; this.c[k * 4 + 1] = g; this.c[k * 4 + 2] = b; this.c[k * 4 + 3] = a; this.s[k] = size; this.k[k * 2] = shape; this.k[k * 2 + 1] = spin ? Math.random() * 6 : (Math.random() - .5) * .5; this.alive = 1; }
  update(dt) {
    if (!this.alive) { this.o.visible = false; return; } this.o.visible = true; this.alive = 0;
    for (let k = 0; k < this.n; k++) { const d = this.d[k]; if (d.life <= 0) continue; this.alive++; d.life -= dt; if (d.life <= 0) { this.p[k * 3 + 1] = -9999; continue; } d.vy -= d.grav * dt; this.p[k * 3] += d.vx * dt; this.p[k * 3 + 1] += d.vy * dt; this.p[k * 3 + 2] += d.vz * dt; const t = d.life / d.max; this.c[k * 4 + 3] = d.a * t; this.s[k] = d.size * (1 + (1 - t) * d.grow); this.k[k * 2 + 1] += d.spin * dt; }
    for (const a of ['position', 'col', 'size', 'kind']) this.g.attributes[a].needsUpdate = true;
  }
}
export class PawTrail {
  constructor(scene, n = 34) {
    const t = tex(canvas(128, 128, g => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(64, 84, 27, 22, 0, 0, 7); g.fill(); for (const [x, y] of [[26, 54], [49, 30], [79, 30], [102, 54]]) { g.beginPath(); g.ellipse(x, y, 11, 15, 0, 0, 7); g.fill(); } }), false);
    const g = new THREE.PlaneGeometry(2.3, 3.6).rotateX(-Math.PI / 2).rotateY(Math.PI); this.n = n; this.m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, color: 0xffffff, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -6, fog: false }), n); this.m.frustumCulled = false; this.m.visible = false; scene.add(this.m); this.o = new THREE.Object3D(); this.c = new THREE.Color(); for (let i = 0; i < n; i++) this.m.setColorAt(i, this.c);
  }
  /** Lay prints along path P starting just past index i. */
  show(P, i, closed, t, town, color = '#ff5fa2') {
    this.on = true; const N = P.length, o = this.o; let k = 0;
    for (let j = 2; k < this.n && j < 60; j += 2) { let q = i + j; if (closed) q %= N; else if (q >= N - 1) break; const p = P[q], b = P[closed ? (q + 1) % N : q + 1], a = Math.atan2(b.x - p.x, b.z - p.z), s = (k % 2 ? .65 : -.65), x = p.x + Math.cos(a) * s, z = p.z - Math.sin(a) * s, pulse = 1 + .25 * Math.max(0, Math.sin(t * 7 - k * .55)); const h = town.surface(x, z, p.y + 1.6, {}).h, l = Math.hypot(b.x - p.x, b.z - p.z) || 1; o.position.set(x, h + .13, z); o.rotation.set(-Math.atan2(b.y - p.y, l), a, 0, 'YXZ'); o.scale.setScalar(pulse); o.updateMatrix(); this.m.setMatrixAt(k, o.matrix); this.m.setColorAt(k, this.c.set(color)); k++; }
    this.m.count = k; this.m.instanceMatrix.needsUpdate = true; if (this.m.instanceColor) this.m.instanceColor.needsUpdate = true;
  }
  hide() { this.on = this.m.visible = false; }
}
export class Skids {
  constructor(scene, n = 500) { this.n = n; this.i = 0; this.p = new Float32Array(n * 18); const g = this.g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x1a1518, transparent: true, opacity: .45, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -4, side: THREE.DoubleSide })); m.frustumCulled = false; scene.add(m); this.last = {}; }
  lift() { this.last = {}; }
  mark(id, x, y, z, a) { const w = .13, c = Math.cos(a) * w, s = -Math.sin(a) * w, L = [x + c, y, z + s], R = [x - c, y, z - s], q = this.last[id]; this.last[id] = [L, R]; if (!q || Math.hypot(q[0][0] - L[0], q[0][2] - L[2]) > 4) return; const k = this.i = (this.i + 1) % this.n; this.p.set([...q[0], ...q[1], ...L, ...q[1], ...R, ...L], k * 18); this.g.attributes.position.needsUpdate = true; }
}
export class Snow {
  constructor(scene, n = 1600) { const p = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) p[i] = Math.random() * 60; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); this.u = { c: { value: new THREE.Vector3() }, t: { value: 0 }, h: { value: 800 } }; this.o = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: this.u, vertexShader: 'uniform vec3 c; uniform float t,h; void main(){ vec3 p=position; p.y-=t*3.2; p.x+=sin(t*.8+position.z)*1.2+t*.7; p=mod(p-c,60.)-30.+c; vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(16.,h*.075/-q.z); }', fragmentShader: 'void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,1.,1.,.85*smoothstep(.5,.1,d)); }' })); this.o.frustumCulled = false; scene.add(this.o); }
}
/** The glowing wall of light left behind a light cycle, with a strip on the road so its rider sees it too. */
export class Ribbon {
  constructor(scene, color, n = 44) {
    this.n = n; this.pts = []; this.p = new Float32Array(n * 12); this.c = new Float32Array(n * 12); this.col = new THREE.Color(color); const g = this.g = new THREE.BufferGeometry(), ix = [];
    for (let i = 0; i + 1 < n; i++) for (const o of [0, 2]) { const a = i * 4 + o; ix.push(a, a + 1, a + 4, a + 1, a + 5, a + 4); }
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.c, 3)); g.setIndex(ix); this.m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })); this.m.frustumCulled = false; scene.add(this.m);
  }
  update(x, y, z, on) {
    const q = this.pts; this.m.visible = on; if (!on) { q.length = 0; return; } if (q[0] && Math.hypot(x - q[0][0], z - q[0][2]) > 9) q.length = 0;
    const l = q[0]; if (!l || Math.hypot(x - l[0], z - l[2]) > .8) { q.unshift([x, y, z]); if (q.length > this.n - 1) q.pop(); }
    const at = i => i ? q[Math.min(i - 1, q.length - 1)] : [x, y, z]; let rx = .2, rz = 0;
    for (let i = 0; i < this.n; i++) {
      const e = at(i), b = at(i + 1), dx = e[0] - b[0], dz = e[2] - b[2], d = Math.hypot(dx, dz), f = (1 - i / this.n) ** 1.5 * .75; if (d > .05) { rx = dz / d * .2; rz = -dx / d * .2; }
      this.p.set([e[0], e[1] + .12, e[2], e[0], e[1] + .85, e[2], e[0] - rx, e[1] + .13, e[2] - rz, e[0] + rx, e[1] + .13, e[2] + rz], i * 12);
      for (let o = 0; o < 4; o++) { const v = o ? f : f * .35; this.c.set([this.col.r * v, this.col.g * v, this.col.b * v], i * 12 + o * 3); }
    }
    this.g.attributes.position.needsUpdate = this.g.attributes.color.needsUpdate = true;
  }
}
