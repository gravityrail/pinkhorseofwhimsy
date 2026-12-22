// Every flying machine, modelled in code. Noses point down -Z. fx marks glowing and flashing parts (see materials.js).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), GOLD = '#e2b04e', STEEL = '#c9ced2', DARK = '#2a2a33', TINT = '#ff00ff', M4 = new THREE.Matrix4();
class Model {
  constructor() { this.parts = []; }
  add(g, col, o = {}) {
    if (g.index) g = g.toNonIndexed(); if (o.flat) g.computeVertexNormals(); if (o.scale) g.scale(...o.scale); if (o.rot) g.applyMatrix4(M4.makeRotationFromEuler(new THREE.Euler(...o.rot))); if (o.at) g.translate(...o.at);
    const n = g.attributes.position.count, c = new THREE.Color(col), C = new Float32Array(n * 3), F = new Float32Array(n).fill(o.fx || 0); for (let i = 0; i < n; i++) c.toArray(C, i * 3); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('fx', new THREE.BufferAttribute(F, 1)); g.deleteAttribute('uv'); this.parts.push(g);
    if (o.mirror) { const m = g.clone(), p = m.attributes.position, q = m.attributes.normal; for (let i = 0; i < n; i++) { p.setX(i, -p.getX(i)); q.setX(i, -q.getX(i)); } for (const a of [p, q, m.attributes.color, m.attributes.fx]) { const s = a.itemSize, A = a.array; for (let t = 0; t < n; t += 3) for (let k = 0; k < s; k++) { const x = A[(t + 1) * s + k]; A[(t + 1) * s + k] = A[(t + 2) * s + k]; A[(t + 2) * s + k] = x; } } this.parts.push(m); }
    return this;
  }
  box(w, h, d, x, y, z, col, o = {}) { return this.add(new THREE.BoxGeometry(w, h, d), col, { ...o, at: [x, y, z] }); }
  cyl(r0, r1, h, n, x, y, z, col, o = {}) { return this.add(new THREE.CylinderGeometry(r0, r1, h, n), col, { ...o, at: [x, y, z] }); }
  ball(r, x, y, z, col, o = {}) { return this.add(new THREE.SphereGeometry(r, o.n || 12, o.m || 8), col, { ...o, at: [x, y, z] }); }
  rod(a, b, r, col, o = {}) { const A = V(...a), B = V(...b), g = new THREE.CylinderGeometry(r, r, A.distanceTo(B), 5); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize())); const m = A.add(B).multiplyScalar(.5); g.translate(m.x, m.y, m.z); return this.add(g, col, o); }
  /** Loft through cross-sections [z, halfWidth, halfHeight, y, squareness]. colour may be a function of (section, angle). */
  hull(sec, col, o = {}) {
    const n = o.n || 14, pt = ([z, w, h, y = 0, sq = 1], i) => { const a = i / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); return V(Math.sign(c) * Math.abs(c) ** sq * w, y + Math.sign(s) * Math.abs(s) ** sq * h, z); }, groups = new Map();
    for (let k = 0; k < sec.length - 1; k++) for (let i = 0; i < n; i++) { const a = pt(sec[k], i), b = pt(sec[k], i + 1), c = pt(sec[k + 1], i + 1), d = pt(sec[k + 1], i), q = typeof col === 'function' ? col(k, (i + .5) / n) : col; if (!groups.has(q)) groups.set(q, []); groups.get(q).push(a, b, c, a, c, d); }
    const all = [...groups].map(([q, v]) => [q, new THREE.BufferGeometry().setFromPoints(v)]), smooth = new Map(), key = v => `${v.x.toFixed(2)},${v.y.toFixed(2)},${v.z.toFixed(2)}`;
    for (const [, g] of all) { g.computeVertexNormals(); const p = g.attributes.position, m = g.attributes.normal; for (let i = 0; i < p.count; i++) { const v = V().fromBufferAttribute(p, i), k = key(v); if (!smooth.has(k)) smooth.set(k, V()); smooth.get(k).add(V().fromBufferAttribute(m, i)); } }
    for (const [q, g] of all) { const p = g.attributes.position, m = g.attributes.normal; if (!o.facet) for (let i = 0; i < p.count; i++) { const v = smooth.get(key(V().fromBufferAttribute(p, i))).clone().normalize(); m.setXYZ(i, v.x, v.y, v.z); } g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(p.count * 2), 2)); this.add(g, q, o); }
    return this;
  }
  lathe(pts, n, col, o = {}) { return this.add(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), n), col, o); }
  shape(pts, depth, col, o = {}) { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }); g.translate(0, 0, -depth / 2); return this.add(g, col, o); }
  done() { return mergeGeometries(this.parts); }
}
// ---- pilots and their planes ----
export const PILOTS = [
  { id: 'asa', name: 'Asa', plane: 'The Red Rocket', main: '#d8322b', trim: '#fff1d2', skin: '#f3c6a2', hair: '#f2d27a', scarf: '#2f8fe0' },
  { id: 'lola', name: 'Lola', plane: 'Bubblegum Baroness', main: '#ff6fb5', trim: '#fff0f8', skin: '#f6cdb0', hair: '#ffe08a', scarf: '#8affc8' },
  { id: 'dan', name: 'Dan', plane: 'Outback Ace', main: '#3c78a8', trim: '#ffd98a', skin: '#eebd98', hair: '#d9c48c', scarf: '#d86b2c' },
  { id: 'indigo', name: 'Indigo', plane: 'Garden Hornet', main: '#3f8f4f', trim: '#ffe9c0', skin: '#e9b38c', hair: '#6a4128', scarf: '#ff8fa0' },
  { id: 'bean', name: 'Bean', plane: 'The Good Boy', main: '#f0b429', trim: '#ffffff', skin: '#ffffff', hair: '#ffffff', scarf: '#d8322b' },
  { id: 'tiger', name: 'Tiger', plane: 'Dribble Bomber', main: '#ee7d23', trim: '#33201a', skin: '#f29a45', hair: '#f29a45', scarf: '#58d0c4' },
];
function wing(m, span, chord, y, z, main, trim, sweep = 0) {
  for (const s of [-1, 1]) { const g = new THREE.BufferGeometry(), v = [], n = 7, sec = i => { const t = i / n, x = s * t * span / 2, c = chord * (t > .8 ? Math.sqrt(1 - ((t - .8) / .2) ** 2 * .75) : 1), yy = y + t * .28, zz = z + t * sweep; return [V(x, yy, zz - c * .5), V(x, yy + .15, zz - c * .12), V(x, yy + .03, zz + c * .5), V(x, yy - .07, zz)]; };
    const cols = {}; for (let i = 0; i < n; i++) { const a = sec(i), b = sec(i + 1), col = i === 5 || i === 2 ? trim : main; const L = cols[col] ||= []; for (let k = 0; k < 4; k++) { const q = [a[k], b[k], b[(k + 1) % 4], a[(k + 1) % 4]]; if (s > 0) L.push(q[0], q[2], q[1], q[0], q[3], q[2]); else L.push(q[0], q[1], q[2], q[0], q[2], q[3]); } if (i === n - 1) { if (s > 0) (cols[main] ||= []).push(b[0], b[1], b[2], b[0], b[2], b[3]); else (cols[main] ||= []).push(b[0], b[2], b[1], b[0], b[3], b[2]); } }
    for (const c in cols) { const g = new THREE.BufferGeometry().setFromPoints(cols[c]); g.computeVertexNormals(); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(cols[c].length * 2), 2)); m.add(g, c); } }
}
export function biplane(P) {
  const m = new Model(), wood = '#8a5a34';
  m.hull([[-3.1, .78, .8], [-2.3, .84, .88], [-1, .78, .9, .02], [.6, .7, .82, .05], [2.4, .42, .52, .16], [4.3, .1, .26, .32]], (k, a) => k === 0 ? P.trim : a > .42 && a < .58 || a < .08 || a > .92 ? P.trim : P.main);
  m.cyl(.86, .82, .75, 16, 0, 0, -3.35, '#c07c42', { rot: [Math.PI / 2, 0, 0] }); m.cyl(.62, .62, .3, 14, 0, 0, -3.75, DARK, { rot: [Math.PI / 2, 0, 0] });
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; m.box(.2, .5, .34, Math.cos(a) * .82, Math.sin(a) * .82, -3.35, STEEL, {}); } m.add(new THREE.TorusGeometry(.86, .07, 6, 18), GOLD, { at: [0, 0, -3.72] });
  wing(m, 10.4, 1.75, 1.72, -1.5, P.main, P.trim); wing(m, 9.2, 1.6, -.62, -.95, P.main, P.trim);
  for (const x of [2.1, 4.1]) for (const z of [-1.9, -.8]) m.rod([x, -.5, z + .3], [x, 1.88, z - .15], .065, wood, { mirror: true }); for (const z of [-2.1, -.9]) m.rod([.45, .7, z], [.85, 1.74, z], .06, wood, { mirror: true });
  for (const [a, b] of [[[2.1, -.5, -1.4], [4.1, 1.85, -1.6]], [[4.1, -.45, -1.4], [2.1, 1.8, -1.6]], [[.7, -.5, -1.3], [2.1, 1.8, -1.5]]]) m.rod(a, b, .018, '#e8dcc0', { mirror: true });
  wing(m, 3.9, 1.1, .4, 3.75, P.trim, P.main); m.shape([[0, 0], [1.25, 0], [1.4, .75], [1.1, 1.5], [.62, 1.62], [.2, 1]], .1, P.main, { rot: [0, -Math.PI / 2, 0], at: [0, .42, 3.05] }); m.shape([[.9, .2], [1.3, .2], [1.33, 1.2], [.95, 1.3]], .13, GOLD, { rot: [0, -Math.PI / 2, 0], at: [0, .42, 3.05] });
  m.rod([.45, -.7, -1.9], [1, -1.65, -1.7], .07, wood, { mirror: true }); m.rod([.45, -.7, -1], [1, -1.65, -1.7], .07, wood, { mirror: true }); m.rod([-1, -1.65, -1.7], [1, -1.65, -1.7], .05, wood); m.cyl(.42, .42, .22, 14, 1.05, -1.7, -1.7, DARK, { rot: [0, 0, Math.PI / 2], mirror: true }); m.cyl(.2, .2, .26, 10, 1.06, -1.7, -1.7, GOLD, { rot: [0, 0, Math.PI / 2], mirror: true });
  // lasers slung under the wings, and glowing exhausts
  m.cyl(.17, .2, 1.7, 8, 2.9, -.86, -1.7, STEEL, { rot: [Math.PI / 2, 0, 0], mirror: true }); m.cyl(.11, .11, .5, 8, 2.9, -.86, -2.7, '#7dfcff', { rot: [Math.PI / 2, 0, 0], fx: 1, mirror: true }); for (const z of [-2.2, -1.8, -1.4]) m.add(new THREE.TorusGeometry(.22, .045, 5, 10), GOLD, { at: [2.9, -.86, z], mirror: true });
  m.cyl(.13, .16, 1.1, 8, .8, -.42, -2.1, '#b87840', { rot: [1.45, 0, 0], mirror: true }); m.ball(.13, .8, -.36, -1.5, '#ff9a3c', { fx: 1, mirror: true, n: 6, m: 5 });
  // cockpit and pilot
  m.add(new THREE.TorusGeometry(.5, .1, 6, 16), wood, { rot: [Math.PI / 2 - .1, 0, 0], at: [0, .86, .35], scale: [1, 1.25, 1] }); m.box(.8, .42, .05, 0, 1.08, -.32, '#a8dcec', { rot: [-.5, 0, 0] });
  const hy = 1.42, hz = .4, pet = P.id === 'bean' || P.id === 'tiger'; m.ball(.42, 0, hy, hz, P.skin, { n: 14, m: 10 }); m.ball(.45, 0, hy + .06, hz + .05, pet ? P.hair : '#7a4a2a', { n: 14, m: 9, scale: [1, .92, 1] });
  m.add(new THREE.TorusGeometry(.44, .05, 5, 16), DARK, { rot: [Math.PI / 2, 0, 0], at: [0, hy + .1, hz] }); m.cyl(.13, .13, .08, 10, .16, hy + .1, hz - .42, '#8fe6ff', { rot: [Math.PI / 2, 0, 0], mirror: true }); m.box(.42, .16, .3, 0, 1.02, .42, P.scarf);
  if (P.id === 'bean') { for (let i = 0; i < 16; i++) { const a = i * 2.4, y = 1 - i / 8; m.ball(.17, Math.sin(a) * .36 * Math.sqrt(1 - y * y * .7), hy + y * .34, hz + .06 + Math.cos(a) * .32, '#ffffff', { n: 6, m: 5 }); } m.ball(.17, 0, hy - .08, hz - .42, '#fff', { n: 8, m: 6 }); m.ball(.07, 0, hy - .02, hz - .58, '#1b1b1f', { n: 6, m: 5 }); m.ball(.16, .42, hy + .02, hz + .1, '#f3ece0', { scale: [.7, 1.8, .9], mirror: true, n: 7, m: 5 }); }
  else if (P.id === 'tiger') { m.add(new THREE.ConeGeometry(.17, .36, 4), P.hair, { at: [.25, hy + .48, hz], mirror: true }); for (const y of [.1, .24]) m.box(.5, .05, .1, 0, hy + y, hz + .42, '#a54f16'); }
  else if (P.id === 'lola' || P.id === 'indigo') m.ball(.3, 0, hy - .32, hz + .38, P.hair, { scale: [1.25, 1.5, .6], n: 10, m: 7 }); else m.ball(.4, 0, hy - .12, hz + .1, P.hair, { scale: [1.04, .6, 1] , n: 10, m: 6 });
  if (P.id === 'dan') m.ball(.2, 0, hy - .3, hz - .28, '#a89a85', { scale: [1.2, .9, .8], n: 8, m: 5 });
  return m.done();
}
export const propeller = () => { const m = new Model(); for (const r of [0, Math.PI]) m.shape([[-.1, 0], [.12, 0], [.2, .9], [.06, 1.75], [-.1, 1.7], [-.16, .8]], .07, '#9a6234', { rot: [0, .35, r] }); m.add(new THREE.ConeGeometry(.24, .55, 12), GOLD, { rot: [-Math.PI / 2, 0, 0], at: [0, 0, -.2] }); return m.done(); };
// ---- the law ----
function podPair(m, x, z, y, r) { const mk = s => m.hull([[z - 1.5, r * .5, r * .5, y], [z - .7, r, r * .8, y], [z + .9, r * .9, r * .7, y], [z + 1.7, r * .45, r * .4, y]], '#e4e9ee', { n: 10, at: [s * x, 0, 0] }); mk(1); mk(-1); m.cyl(r * .72, r * .5, .3, 10, x, y - r * .75, z, '#66e8ff', { fx: 1, mirror: true }); m.cyl(r * .4, r * .4, .2, 8, x, y, z + 1.75, '#ff8a3a', { rot: [Math.PI / 2, 0, 0], fx: 1, mirror: true }); }
export function cruiser() {
  const m = new Model(); m.hull([[-5.6, .35, .18, -.1], [-5, 1.25, .5, 0], [-2.6, 1.7, .78, .1], [.6, 1.85, .85, .14], [3.6, 1.6, .7, .2], [5.2, .9, .35, .3]], (k, a) => a > .12 && a < .38 ? '#f3f5f7' : a > .62 && a < .88 ? '#1b2238' : '#22345f', { n: 16 });
  m.hull([[-2.6, .5, .1, .82], [-1.2, 1.15, .75, .9], [1, 1.2, .82, .92], [3, .6, .16, .9]], '#122033', { n: 12 }); m.box(.14, .1, 4.4, 0, 1.72, .1, GOLD);
  podPair(m, 2.35, -3, -.25, .75); podPair(m, 2.4, 3.1, -.15, .85); m.box(1.1, .16, 1.2, 1.9, -.1, -3, '#22345f', { mirror: true }); m.box(1.1, .16, 1.4, 1.9, 0, 3.1, '#22345f', { mirror: true });
  m.shape([[0, 0], [2.4, 0], [3, 1.7], [2.1, 1.7]], .14, '#22345f', { rot: [0, -Math.PI / 2, 0], at: [1.35, .6, 2.6], mirror: true }); m.box(.16, .16, .9, 1.35, 2.35, 5.2, GOLD, { mirror: true });
  m.box(.95, .34, .6, .6, 1.86, .2, '#ff2435', { fx: 2 }); m.box(.95, .34, .6, -.6, 1.86, .2, '#2f6bff', { fx: 3 }); m.ball(.26, .85, .12, -4.95, '#fff6cf', { fx: 1, mirror: true, n: 8, m: 6 }); m.box(.8, .14, .1, .7, .5, 5.0, '#ff3a2e', { fx: 1, mirror: true });
  for (let i = 0; i < 5; i++) m.box(.1, .5, .12, -.4 + i * .2, .1, -5.35, GOLD); m.cyl(.11, .11, 1.4, 7, .6, -.65, -4.6, STEEL, { rot: [Math.PI / 2, 0, 0], mirror: true }); return m.done();
}
export function interceptor() {
  const m = new Model(); m.hull([[-4.4, .15, .12, 0], [-3, .6, .4, .05], [-.4, .75, .6, .1], [1.8, .6, .5, .1], [3.6, .3, .25, .15]], (k, a) => a > .1 && a < .4 ? '#f6f3e8' : '#c0392f', { n: 12 }); m.hull([[-1.8, .3, .1, .5], [-.9, .45, .5, .6], [.3, .4, .45, .62], [1.3, .15, .1, .6]], '#0e1c2c', { n: 10 });
  m.shape([[0, 0], [3.4, 2.2], [3.4, 3.1], [0, 2.2]], .12, '#c0392f', { rot: [Math.PI / 2, 0, 0], at: [.5, .1, -.6], mirror: true }); podPair(m, 3.4, 1.8, .05, .42); m.shape([[0, 0], [1.6, 0], [2.1, 1.5], [1.4, 1.5]], .1, '#f6f3e8', { rot: [0, -Math.PI / 2, 0], at: [0, .55, 1.6] }); m.ball(.24, 0, .82, 1.4, '#2f6bff', { fx: 2, n: 8, m: 6 }); m.ball(.22, 0, 2, 3.5, '#ff2435', { fx: 3, n: 8, m: 6 }); m.ball(.18, 0, .1, -4.2, '#fff6cf', { fx: 1, n: 8, m: 6 }); m.cyl(.36, .3, .2, 10, 0, .15, 3.7, '#66e8ff', { rot: [Math.PI / 2, 0, 0], fx: 1 }); return m.done();
}
export function wagon() {
  const m = new Model(); m.hull([[-6.4, 1.2, .7, -.2, .6], [-5.8, 2.2, 1.5, 0, .6], [4.8, 2.4, 1.7, .1, .6], [6, 1.8, 1.2, .1, .6]], (k, a) => k === 1 && (a > .92 || a < .04 || (a > .46 && a < .58)) ? GOLD : '#2a3250', { n: 24 }); m.box(3, .8, .1, 0, .75, -6.25, '#9fdcf2'); podPair(m, 3.2, -4, -.9, 1.15); podPair(m, 3.2, 4, -.9, 1.15); m.box(1.3, .4, .7, .9, 2, -3.6, '#ff2435', { fx: 2 }); m.box(1.3, .4, .7, -.9, 2, -3.6, '#2f6bff', { fx: 3 }); m.cyl(.9, 1.2, .8, 12, 0, 2.1, 1.4, STEEL); m.cyl(.18, .18, 3, 8, .4, 2.3, -.3, DARK, { rot: [Math.PI / 2, 0, 0], mirror: true }); m.box(.5, .5, .2, 1.2, -.1, -6.35, '#fff6cf', { fx: 1, mirror: true }); return m.done();
}
// ---- visitors ----
export function saucer(kind = 0) {
  const m = new Model(), S = [1, .8, 1.5][kind], body = ['#b9c4c9', '#8fd0b8', '#a58fc4'][kind], glow = ['#8dff6a', '#ffe14a', '#ff5ad0'][kind], P = pts => pts.map(([a, b]) => [a * S, b * S]);
  m.lathe(P([[0, -1.25], [1.6, -1.2], [2.6, -.85], [5.2, -.3], [6.3, 0]]), 28, '#6f7a86'); m.lathe(P([[6.3, 0], [6.35, .2], [5.2, .45], [3.2, 1], [2.7, 1.35], [2.5, 1.4]]), 28, body); for (const [r, y] of [[4.4, .66], [3.1, 1.08]]) m.add(new THREE.TorusGeometry(r * S, .1 * S, 5, 28), GOLD, { rot: [Math.PI / 2, 0, 0], at: [0, y * S, 0] });
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; m.ball(.36 * S, Math.cos(a) * 5.75 * S, .12 * S, Math.sin(a) * 5.75 * S, glow, { fx: 4 + i / 12 * .999, n: 7, m: 5 }); } m.cyl(1.7 * S, 1.2 * S, .35 * S, 18, 0, -1.3 * S, 0, glow, { fx: 1 }); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283; m.ball(.6 * S, Math.cos(a) * 3.4 * S, -.85 * S, Math.sin(a) * 3.4 * S, STEEL, { n: 8, m: 6 }); }
  if (kind < 2) { m.ball(.85 * S, 0, 2 * S, 0, '#6fe05a', { scale: [1.1, 1, 1], n: 12, m: 9 }); m.ball(.3 * S, .36 * S, 2.15 * S, -.72 * S, '#10141a', { scale: [.8, 1.25, .6], rot: [0, 0, -.35], mirror: true, n: 8, m: 6 }); m.rod([.3 * S, 2.7 * S, 0], [.7 * S, 3.5 * S, .1], .06, '#6fe05a', { mirror: true }); m.ball(.17 * S, .7 * S, 3.5 * S, .1, glow, { fx: 1, mirror: true, n: 6, m: 5 }); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI; m.rod([Math.cos(a) * 2.45 * S, 1.4 * S, Math.sin(a) * .1], [Math.cos(a) * 1.3 * S, 3.2 * S, .3 * S], .05, '#dff8ff'); } m.add(new THREE.TorusGeometry(2.45 * S, .14 * S, 6, 24), '#dff8ff', { rot: [Math.PI / 2, 0, 0], at: [0, 1.45 * S, 0], fx: 1 }); }
  else { m.lathe(P([[2.5, 1.4], [2.2, 2.4], [1.2, 3.1], [0, 3.3]]), 20, '#6d4f96'); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; m.rod([Math.cos(a) * 6 * S, .3 * S, Math.sin(a) * 6 * S], [Math.cos(a) * 7.4 * S, 2.6 * S, Math.sin(a) * 7.4 * S], .22, '#d6c2ff'); m.ball(.3 * S, Math.cos(a) * 7.4 * S, 2.6 * S, Math.sin(a) * 7.4 * S, glow, { fx: 1, n: 7, m: 5 }); } m.ball(.8 * S, 0, 2.3 * S, -1.6 * S, '#ff5ad0', { fx: 1, n: 10, m: 7 }); } return m.done();
}
export function mothership() {
  const m = new Model(), g = '#7dff9a'; m.lathe([[0, -13], [7, -12], [12, -8], [30, -4], [44, 0]], 48, '#59606f'); m.lathe([[44, 0], [44.5, 1.6], [36, 4], [31, 4.4], [30, 7.5], [21, 9], [20, 13], [13, 15], [12, 20], [5, 23], [2, 32], [0, 44]], 48, '#a9b6ba'); for (const [r, y, t] of [[44.4, .8, .7], [31, 6, .8], [20.8, 11, .7], [12.6, 17.5, .6]]) m.add(new THREE.TorusGeometry(r, t, 6, 48), GOLD, { rot: [Math.PI / 2, 0, 0], at: [0, y, 0] });
  for (let i = 0; i < 30; i++) { const a = i / 30 * 6.283; m.ball(1.2, Math.cos(a) * 40, 2.9, Math.sin(a) * 40, g, { fx: 4 + (i % 15) / 15 * .999, n: 7, m: 5 }); } for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; m.box(1.4, 1.8, .6, Math.cos(a) * 25.5, 8.6, Math.sin(a) * 25.5, '#ffd98a', { fx: 1 }); } for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, c = Math.cos(a), s = Math.sin(a); m.rod([c * 43, 1, s * 43], [c * 53, -13, s * 53], .9, '#8d99a3'); m.ball(1.8, c * 53, -13, s * 53, '#ff5ad0', { fx: 2 + i % 2, n: 8, m: 6 }); }
  m.cyl(9, 5, 2.4, 24, 0, -13.4, 0, g, { fx: 1 }); m.ball(1.8, 0, 45, 0, '#ff5ad0', { fx: 1, n: 9, m: 7 }); return m.done();
}
export function dreadnought() {
  const m = new Model(); m.hull([[-42, 1, 1.5, 0], [-37, 5.5, 5, 0], [-22, 9.5, 8.5, 0], [6, 11, 10, 0], [28, 9, 8, 1], [42, 3.4, 3.4, 2]], (k, a) => a > .1 && a < .4 ? '#e9ecef' : k === 2 ? '#1c2c55' : '#26396d', { n: 22 }); for (const z of [-30, -16, 0, 16, 30]) m.add(new THREE.TorusGeometry(z === 0 ? 11 : Math.abs(z) < 20 ? 10.2 : 7.8, .5, 6, 26), GOLD, { at: [0, 0, z] });
  m.hull([[-24, 2.4, 2, -10], [-20, 4, 3.4, -10.6], [6, 4, 3.4, -10.8], [12, 1.4, 1.4, -10]], '#1b2238', { n: 14 }); for (let i = 0; i < 9; i++) m.box(.2, 1.3, 1.8, 4, -10.4, -18 + i * 2.7, '#ffe3a0', { fx: 1, mirror: true }); for (const z of [-18, 20]) for (const s of [-1, 1]) { m.hull([[z - 7, 1.5, 1.4, -3], [z - 4, 3, 2.6, -3], [z + 4, 2.8, 2.4, -3], [z + 7, 1.6, 1.4, -3]], '#e4e9ee', { n: 14, at: [s * 15, 0, 0] }); m.box(7, .8, 5, s * 11.5, -2.4, z, '#26396d'); m.cyl(2.2, 1.4, 1, 14, s * 15, -5.6, z, '#66e8ff', { fx: 1 }); m.cyl(1.4, 1.4, .6, 12, s * 15, -3, z + 7, '#ff8a3a', { rot: [Math.PI / 2, 0, 0], fx: 1 }); }
  for (const [z, y] of [[-26, 8.4], [-6, 11], [14, 10.4]]) { m.cyl(2.2, 2.8, 1.8, 14, 0, y, z, STEEL); m.cyl(.36, .36, 6, 8, .8, y + .6, z - 4, DARK, { rot: [Math.PI / 2, 0, 0], mirror: true }); } m.shape([[0, 0], [11, 0], [16, 13], [10, 13]], .9, '#26396d', { rot: [0, -Math.PI / 2, 0], at: [0, 6, 25] }); m.shape([[0, 0], [9, 0], [14, 11], [9, 11]], .8, '#26396d', { rot: [0, -Math.PI / 2, -Math.PI / 2], at: [6, 1, 27], mirror: true });
  for (let i = 0; i < 8; i++) m.box(1.6, 1.2, 2.4, i % 2 ? 2.6 : -2.6, 10.4, -20 + i * 5.4, i % 2 ? '#ff2435' : '#2f6bff', { fx: 2 + i % 2 }); m.ball(2, 0, 0, -41.5, '#fff6cf', { fx: 1 }); return m.done();
}
// ---- scenery and small things ----
export function trafficCar() { const m = new Model(); m.hull([[-2.6, .5, .25, 0], [-2.1, 1, .5, .02], [1.7, 1.05, .55, .08], [2.6, .6, .3, .12]], TINT, { n: 6 }); m.hull([[-1.1, .5, .1, .45], [-.2, .78, .5, .55], [1.5, .5, .2, .5]], '#1a2632', { n: 6 }); m.box(.4, .2, .1, .55, .05, -2.45, '#fff2c0', { fx: 1, mirror: true }); m.box(.5, .2, .1, .5, .2, 2.45, '#ff3527', { fx: 1, mirror: true }); m.box(1.7, .14, 3.4, 0, -.55, 0, '#6fe3ff', { fx: 1 }); return m.done(); }
export function airship() { const m = new Model(); m.hull([[-62, .5, .5, 0], [-55, 7, 7, 0], [-36, 14, 14, 0], [0, 17, 17, 0], [34, 13.5, 13.5, 0], [56, 5, 5, 0], [62, .8, .8, 0]], (k, a) => Math.floor(a * 16) % 2 ? '#d9a65c' : '#f0dcb2', { n: 16 }); for (const z of [-36, -18, 0, 17, 34]) m.add(new THREE.TorusGeometry(Math.abs(z) > 30 ? 14 : 16.9, .45, 5, 32), '#7c4f2a', { at: [0, 0, z] }); m.hull([[-20, 2, 2, -19], [-14, 4, 3.4, -20], [12, 4, 3.4, -20], [19, 1.5, 1.5, -19]], '#6d3b28', { n: 14 }); for (let i = 0; i < 9; i++) m.box(.3, 1.6, 1.8, 4, -19.6, -13 + i * 3, '#ffe3a0', { fx: 1, mirror: true }); for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283 + .785; m.shape([[0, 0], [18, 0], [22, 14], [13, 14]], .7, '#a8372c', { rot: [0, -Math.PI / 2, 0], at: [0, 5, 38] }); const g = m.parts.at(-1); g.applyMatrix4(M4.makeRotationZ(a)); } m.box(.5, 7, 34, 17.2, 0, 0, '#ff5ab0', { fx: 1, mirror: true }); return m.done(); }
export function capsule() { const m = new Model(); m.add(new THREE.TorusGeometry(3.4, .36, 8, 28), GOLD); m.add(new THREE.TorusGeometry(2.8, .14, 6, 28), TINT, { fx: 1 }); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; m.add(new THREE.ConeGeometry(.34, 1.3, 4), GOLD, { rot: [0, 0, a - Math.PI / 2], at: [Math.cos(a) * 4.1, Math.sin(a) * 4.1, 0] }); } return m.done(); }
export function shard() { const m = new Model(); m.add(new THREE.TetrahedronGeometry(1), TINT, { scale: [1, .35, .8] }); return m.done(); }
export function netCage() { const m = new Model(), g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position, seen = new Set(), k = v => v.toArray().map(q => q.toFixed(2)).join(); for (let i = 0; i < p.count; i += 3) for (let j = 0; j < 3; j++) { const a = V().fromBufferAttribute(p, i + j), b = V().fromBufferAttribute(p, i + (j + 1) % 3), s = [k(a), k(b)].sort().join('|'); if (seen.has(s)) continue; seen.add(s); m.rod(a.toArray(), b.toArray(), .022, '#9dffef', { fx: 1 }); } return m.done(); }
export function netWeb() { const m = new Model(), P = (r, i) => [Math.cos(i / 8 * 6.283) * r, Math.sin(i / 8 * 6.283) * r, (1 - r) * -.25]; for (let i = 0; i < 8; i++) { m.rod([0, 0, -.25], P(1, i), .012, '#9dffef', { fx: 1 }); for (const r of [.3, .55, .78, 1]) m.rod(P(r, i), P(r, i + 1), .012, '#9dffef', { fx: 1 }); m.ball(.06, ...P(1, i), '#fff', { fx: 1, n: 6, m: 4 }); } return m.done(); }
