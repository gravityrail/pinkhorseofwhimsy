// Turns the city plan into geometry, and places it around whichever camera is drawing.
import * as THREE from 'three';
import { rng } from './util.js';
import { PITCH, N, SPAN, METAL, STONE, near, planTraffic } from './layout.js';
import { Builder, L } from './builder.js';
import { cityMat, farMat, craftMat, U } from './materials.js';
import { trafficCar } from './craft.js';
const GOLD = [1, .78, .4], DARK = [.34, .28, .27], NEON = [[1, .35, .3], [.3, .95, 1], [1, .75, .25], [1, .45, .85], [.5, 1, .55]];
const WALL = [L.DECO, L.GRID, L.GLASS, L.GRID, L.COPPER, L.PATCH, 0, 0, L.STONE];
/** The four walls of a box mass as { origin, right, out, width }. */
const sides = m => [[0, 1], [1, 0], [0, -1], [-1, 0]].map(([ox, oz]) => ({ x: m.x + ox * m.w / 2, z: m.z + oz * m.d / 2, ox, oz, rx: oz, rz: -ox, width: ox ? m.d : m.w }));
function shacks(b, R, s, y0, y1) { // homes bolted to the wall
  const n = R.i(5, 12), cx = R.r(-.3, .3) * s.width; let y = R.r(y0, Math.max(y0 + 5, y1 - 45));
  for (let i = 0; i < n; i++) { const w = R.r(6, 13), h = R.r(5, 9), d = R.r(3, 8), u = Math.max(-s.width / 2 + w / 2, Math.min(s.width / 2 - w / 2, cx + R.r(-11, 11))), x = s.x + s.rx * u + s.ox * d / 2, z = s.z + s.rz * u + s.oz * d / 2; if (y + h > y1) break;
    b.box(x, y, z, s.ox ? d : w, h, s.ox ? w : d, { layer: R.chance(.7) ? L.PATCH : L.TIN, col: R.pick([[1, 1, 1], [1, .85, .7], [.8, 1, 1], [1, .9, .9]]), lvl: 1, under: true, scale: 24, rot: R.r(-.05, .05), top: L.TIN });
    if (R.chance(.5)) b.box(x + s.ox * d * .3, y + h, z + s.oz * d * .3, (s.ox ? d : w) * 1.25, .5, (s.ox ? w : d) * 1.25, { layer: L.TIN, col: R.pick([[.9, .4, .3], [.4, .8, .75], [1, .8, .4]]), lvl: 2, under: true });
    if (R.chance(.4)) b.beam([x, y, z], [s.x + s.rx * u, y - 7, s.z + s.rz * u], .5, { col: DARK, lvl: 2 }); if (R.chance(.35)) b.box(x, y + h, z, 1.6, R.r(2, 5), 1.6, { layer: L.TIN, lvl: 2, scale: 16 });
    y += h + (R.chance(.3) ? R.r(1, 4) : 0); }
}
function sign(b, R, s, y0, y1) {
  if (R.chance(.55)) { const h = Math.min(R.r(34, 74), (y1 - y0) * .8), w = h / 6.5, y = R.r(y0, y1 - h), u = R.r(-.42, .42) * s.width, k = R.i(0, 7), x = s.x + s.rx * u + s.ox * (w / 2 + 1.4), z = s.z + s.rz * u + s.oz * (w / 2 + 1.4), ax = s.ox * w / 2, az = s.oz * w / 2, tx = s.rx * .7, tz = s.rz * .7;
    for (const q of [1, -1]) b.quad([x - ax * q + tx * q, y, z - az * q + tz * q], [x + ax * q + tx * q, y, z + az * q + tz * q], [x + ax * q + tx * q, y + h, z + az * q + tz * q], [x - ax * q + tx * q, y + h, z - az * q + tz * q], [(k + .01) / 8, 0, (k + .99) / 8, 1], { layer: L.BLADE, lvl: 1 });
    b.box(s.x + s.rx * u + s.ox * (w + 1.6), y - 1, s.z + s.rz * u + s.oz * (w + 1.6), 1.7, h + 2, 1.7, { layer: L.PLAIN, col: GOLD, lvl: 1 }); for (const q of [.12, .88]) b.beam([s.x + s.rx * u, y + h * q, s.z + s.rz * u], [x, y + h * q, z], .8, { col: DARK, lvl: 2 }); }
  else { const ad = R.chance(.45), w = Math.min(s.width * .8, ad ? R.r(22, 40) : R.r(26, 44)), h = ad ? w : w / 2, y = R.r(y0, Math.max(y0 + 1, y1 - h)), u = R.r(-.5, .5) * (s.width - w), k = R.i(0, ad ? 3 : 7), rows = ad ? 2 : 4, c = k % 2, r = rows - 1 - (k >> 1), x = s.x + s.rx * u + s.ox * 2.2, z = s.z + s.rz * u + s.oz * 2.2, e = .004;
    b.quad([x - s.rx * w / 2, y, z - s.rz * w / 2], [x + s.rx * w / 2, y, z + s.rz * w / 2], [x + s.rx * w / 2, y + h, z + s.rz * w / 2], [x - s.rx * w / 2, y + h, z - s.rz * w / 2], [c / 2 + e, r / rows + e, (c + 1) / 2 - e, (r + 1) / rows - e], { layer: ad ? L.AD : L.SIGN, lvl: 1 });
    b.box(s.x + s.rx * u + s.ox * 1, y - 1.2, s.z + s.rz * u + s.oz * 1, s.ox ? 2 : w + 2.4, h + 2.4, s.ox ? w + 2.4 : 2, { layer: L.PLAIN, col: [.3, .24, .2], lvl: 1 }); }
}
function crown(b, R, m, r) {
  const { x, z, y1: y } = m, w = Math.min(m.w, m.d), kind = m.hero ? 'chrysler' : R.pick(['spire', 'dome', 'tanks', 'chrysler', 'lantern', 'spire', 'tanks']), T = R.pick(METAL);
  if (kind === 'chrysler') { const H = w * (m.hero ? 2.4 : 1.7); let q = w * .47, yy = y; for (let i = 0; i < 6; i++) { const h = H * (.27 - i * .028); b.prism(x, z, yy, yy + h, q, q * .8, 8, { layer: L.CROWN, scale: Math.max(14, q), col: [.95, .93, .9], lvl: i < 3 ? 0 : 1 }); if (i < 5) b.prism(x, z, yy + h * .9, yy + h, q * .9, q * .9, 8, { layer: L.PLAIN, col: GOLD, lvl: 1, glow: .55 }); q *= .75; yy += h; } b.prism(x, z, yy, yy + H * .62, q * .5, .1, 6, { layer: L.PLAIN, col: [.95, .9, .8] }); for (const [a, c] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) b.beam([x + a * w * .42, y - 3, z + c * w * .42], [x + a * w * .68, y + 6, z + c * w * .68], w * .09, { col: GOLD, lvl: 1 }); }
  else if (kind === 'dome') { let q = w * .46; for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI / 2, c = (i + 1) / 5 * Math.PI / 2; b.prism(x, z, y + Math.sin(a) * q, y + Math.sin(c) * q, Math.cos(a) * q, Math.max(.5, Math.cos(c) * q), 12, { layer: L.COPPER, scale: 20, col: T, lvl: i < 4 ? 0 : 1 }); } b.prism(x, z, y + q, y + q * 1.8, 1.6, .1, 5, { layer: L.PLAIN, col: GOLD, lvl: 1 }); }
  else if (kind === 'spire') { let q = w * .4, yy = y; for (let i = 0; i < 3; i++) { b.prism(x, z, yy, yy + w * .28, q, q * .9, 4, { turn: Math.PI / 4, layer: L.DECO, col: m.tint, lvl: i ? 1 : 0 }); q *= .62; yy += w * .28; } b.prism(x, z, yy, yy + w * 1.5, q, .1, 6, { layer: L.CROWN, scale: 16, col: T }); }
  else if (kind === 'lantern') { b.prism(x, z, y, y + w * .5, w * .36, w * .36, 8, { layer: L.GLASS, scale: 20, col: [1, .9, .7], glow: 1 }); b.prism(x, z, y + w * .5, y + w * .85, w * .46, w * .05, 8, { layer: L.COPPER, scale: 16, col: T, lvl: 1 }); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; b.box(x + Math.cos(a) * w * .41, y, z + Math.sin(a) * w * .41, 1.6, w * .5, 1.6, { layer: L.PLAIN, col: GOLD, lvl: 1 }); } }
  else { for (let i = 0; i < 3; i++) { const a = R() * 6.28, q = w * .24, tx = x + Math.cos(a) * q, tz = z + Math.sin(a) * q, rr = R.r(3.5, 6), h = R.r(8, 13); for (const [c, d] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) b.beam([tx + c * rr * .7, y, tz + d * rr * .7], [tx + c * rr * .6, y + 8, tz + d * rr * .6], .7, { col: DARK, lvl: 2 }); b.prism(tx, tz, y + 8, y + 8 + h, rr, rr, 9, { layer: L.TIN, scale: 16, lvl: 1 }); b.prism(tx, tz, y + 8 + h, y + 12 + h, rr * 1.12, .3, 9, { layer: L.TIN, scale: 16, col: [.7, .5, .45], lvl: 1 }); } for (let i = 0; i < 7; i++) b.box(x + R.r(-.38, .38) * w, y, z + R.r(-.38, .38) * w, R.r(6, 12), R.r(4, 11), R.r(6, 12), { layer: L.PATCH, scale: 24, lvl: 1, rot: R.r(-.3, .3), top: L.TIN }); const ax = x + R.r(-.3, .3) * w, az = z + R.r(-.3, .3) * w; b.box(ax, y, az, 1.3, w * 1.1, 1.3, { layer: L.PLAIN, col: DARK, taper: .3 }); b.box(ax, y + w * 1.1, az, 2, 2, 2, { layer: L.PLAIN, col: [1, .2, .15], glow: 1, top: L.PLAIN }); }
}
function colossus(b, x, y, z) { // a winged figure holding up a star
  const S = { layer: L.STONE, col: [1, .86, .62], scale: 24 }, G = { layer: L.PLAIN, col: GOLD, lvl: 1 }; b.box(x, y, z, 17, 44, 13, { ...S, taper: .72 }); b.box(x, y + 44, z, 19, 24, 11, { ...S, taper: 1.15 }); b.prism(x, z, y + 69, y + 81, 5, 4.4, 8, S); b.box(x, y + 74, z, 13, 2, 11, G); for (const s of [-1, 1]) { b.beam([x + s * 10, y + 64, z], [x + s * 6, y + 101, z], 5, S); for (let i = 0; i < 6; i++) b.beam([x + s * 6, y + 58 - i * 3, z - 7], [x + s * (44 - i * 4), y + 84 - i * 13, z - 12], 4 - i * .3, { ...G, lvl: i < 3 ? 0 : 1 }); } for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; b.beam([x, y + 106, z], [x + Math.cos(a) * 15, y + 106 + Math.sin(a) * 15, z], 2, { layer: L.PLAIN, col: [1, .9, .55], glow: 1 }); }
}
function buildBlock(block, bridges) {
  const b = new Builder(), R = rng(block.seed), ox = block.x, oz = block.z;
  for (const src of block.masses) {
    const m = { ...src, x: src.x - ox, z: src.z - oz }, h = m.y1 - m.y0, wall = WALL[m.style] ?? L.DECO, o = { layer: wall, col: m.tint };
    if (m.shape !== 'box') { const n = m.shape === 'oct' ? 8 : 14, r = m.w / 2; b.prism(m.x, m.z, m.y0, m.y1, r, r, n, o); for (let y = m.y0 + 28; y < m.y1; y += R.r(34, 60)) b.prism(m.x, m.z, y, y + 3.4, r + 1.8, r + 1.8, n, { layer: L.FRIEZE, scale: 14, col: GOLD, lvl: 1 }); b.prism(m.x, m.z, m.y1 - 7, m.y1 + 1.5, r + 2.6, r + 2.6, n, { layer: L.FRIEZE, scale: 28, lvl: 1 }); for (let i = 0; i < n; i += 2) { const a = i / n * 6.283 + (n === 8 ? Math.PI / 8 : Math.PI / 14); b.box(m.x + Math.sin(a) * r, m.y0, m.z + Math.cos(a) * r, 3.4, h + 9, 3.4, { layer: L.STONE, col: m.tint, lvl: 1, rot: a, taper: .7 }); } if (m.last) crown(b, R, m); continue; }
    b.box(m.x, m.y0, m.z, m.w, h, m.d, o); if (m.link) { b.box(m.x, m.y0 - 1.5, m.z, m.w, 1.5, m.d + 2, { layer: L.FRIEZE, scale: 12, lvl: 1, under: true }); continue; }
    b.box(m.x, m.y1 - 8, m.z, m.w + 3.4, 9.5, m.d + 3.4, { layer: L.FRIEZE, scale: 38, lvl: 1, under: L.STONE }); if (h > 70) b.box(m.x, m.y0 + h * .5, m.z, m.w + 2, 4, m.d + 2, { layer: L.FRIEZE, scale: 16, col: m.tint, lvl: 1 });
    for (const s of sides(m)) {
      const bays = Math.max(2, Math.round(s.width / 16)), tall = R.r(5, 14); // piers that rise past the roofline
      if (m.style !== 4 && m.style !== 2 && m.style !== 5) for (let i = 0; i <= bays; i++) { const u = (i / bays - .5) * (s.width - 2.4), mid = 1 - Math.abs(i / bays - .5) * 2, pd = i === 0 || i === bays ? 2.6 : 1.7; b.box(s.x + s.rx * u + s.ox * pd / 2, m.y0, s.z + s.rz * u + s.oz * pd / 2, s.ox ? pd : 2.4, h + mid * tall + 3, s.ox ? 2.4 : pd, { layer: L.STONE, col: m.tint, lvl: 1, taper: .9 }); }
      const low = Math.max(m.y0 + 6, 70); if (m.y1 - low > 40) { if (R.chance(.62)) shacks(b, R, s, low, m.y1 - 10); if (R.chance(.3)) shacks(b, R, s, low, m.y1 - 10); if (R.chance(m.hero ? .3 : .55)) sign(b, R, s, low, m.y1 - 12); if (m.y1 - low > 150 && R.chance(.7)) sign(b, R, s, low, m.y1 - 12); }
      if (m.y1 - low > 24) { for (let k = R.i(1, 3); k--;) { const u = R.r(-.45, .45) * s.width, a = R.r(low, m.y1 - 20), px = s.x + s.rx * u + s.ox * .9, pz = s.z + s.rz * u + s.oz * .9; b.box(px, a, pz, 1.1, R.r(15, m.y1 - a), 1.1, { layer: L.TIN, scale: 16, col: R.pick(METAL), lvl: 2 }); } for (let k = R.i(2, 6); k--;) { const u = R.r(-.44, .44) * s.width, a = R.r(low, m.y1 - 6); b.box(s.x + s.rx * u + s.ox, a, s.z + s.rz * u + s.oz, s.ox ? 2 : 3, 2.2, s.ox ? 3 : 2, { layer: L.TIN, scale: 12, col: [1.1, 1.1, 1.1], lvl: 2, under: true }); } }
      if (m.foot && R.chance(.8)) { const y = R.r(70, Math.max(75, m.y1 - 30)), w = s.width * R.r(.3, .6); b.box(s.x + s.ox * 5, y, s.z + s.oz * 5, s.ox ? 10 : w, 1.6, s.ox ? w : 10, { layer: L.FRIEZE, scale: 12, lvl: 1, under: L.FRIEZE, top: L.ROOF }); b.box(s.x + s.ox * 9.6, y + 1.6, s.z + s.oz * 9.6, s.ox ? .5 : w, 1, s.ox ? w : .5, { layer: L.PLAIN, col: R.pick(NEON), glow: 1, lvl: 2 }); }
    }
    if (m.last) crown(b, R, m); else for (let k = R.i(1, 5); k--;) { const s = R.pick(sides(m)), u = R.r(-.4, .4) * s.width; b.box(s.x + s.rx * u - s.ox * 6, m.y1, s.z + s.rz * u - s.oz * 6, R.r(5, 9), R.r(4, 13), R.r(5, 9), { layer: L.PATCH, scale: 24, lvl: 1, top: L.TIN }); }
    if (m.hero) for (const s of sides(m)) b.box(s.x + s.ox * 3, m.y0, s.z + s.oz * 3, s.ox ? 6 : 13, h + 16, s.ox ? 13 : 6, { layer: L.FRIEZE, col: [1, .95, .85], lvl: 1, taper: .7 });
    if (m.park) { colossus(b, 0, m.y1 + 22, 0); for (let k = 0; k < 26; k++) { const x = R.r(-58, 58), z = R.r(-58, 58); if (Math.hypot(x, z) < 26) continue; const t = R.r(7, 13); b.box(x, m.y1, z, 1.2, t * .5, 1.2, { layer: L.PLAIN, col: [.45, .3, .22], lvl: 2 }); b.prism(x, z, m.y1 + t * .4, m.y1 + t, t * .36, t * .2, 6, { layer: L.PLAIN, col: R.pick([[.35, .55, .35], [.8, .45, .5], [.5, .65, .35]]), top: L.PLAIN, lvl: 1 }); } }
  }
  for (const q of bridges) { const x = q.x - ox, z = q.z - oz, bw = q.ax ? q.w : q.len, bd = q.ax ? q.len : q.w; b.box(x, q.y, z, bw, q.h, bd, { layer: L.GLASS, scale: 26, col: q.tint, under: L.FRIEZE }); b.box(x, q.y + q.h, z, bw + (q.ax ? 3 : 0), 2, bd + (q.ax ? 0 : 3), { layer: L.FRIEZE, scale: 12, lvl: 1, under: true }); b.box(x, q.y - 1.8, z, bw + (q.ax ? 2 : 0), 1.8, bd + (q.ax ? 0 : 2), { layer: L.PLAIN, col: GOLD, glow: .7, lvl: 1 });
    if (q.arch) for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const at = t => { const u = (t - .5) * q.len, y = q.y - 26 + Math.sin(t * Math.PI) * 25; return q.ax ? [x + s * q.w * .4, y, z + u] : [x + u, y, z + s * q.w * .4]; }; b.beam(at(i / 6), at((i + 1) / 6), 2, { col: q.tint, lvl: 1 }); } if (R.chance(.5)) for (let i = 0; i < 4; i++) b.box(q.ax ? x : x + (i - 1.5) * 14, q.y + q.h + 2, q.ax ? z + (i - 1.5) * 14 : z, R.r(6, 10), R.r(5, 11), R.r(6, 10), { layer: L.PATCH, scale: 24, lvl: 1, top: L.TIN, rot: R.r(-.1, .1) }); }
  // Cables sag across to the neighbour, strung with lanterns.
  for (let k = 0; k < 3; k++) if (R.chance(.6)) { const y = R.r(90, 260), off = R.r(-50, 50), c = R.pick(NEON), ax = k % 2; for (let i = 0; i < 6; i++) { const at = t => { const u = 64 + t * (PITCH - 128), yy = y - Math.sin(t * Math.PI) * 9; return ax ? [off, yy, u] : [u, yy, off]; }, p = at((i + .5) / 6); b.beam(at(i / 6), at((i + 1) / 6), .35, { col: DARK, lvl: 2 }); b.box(p[0], p[1] - 1.8, p[2], 1.5, 1.8, 1.5, { layer: L.PLAIN, col: c, glow: 1, lvl: 2, top: L.PLAIN }); } }
  return b;
}
export async function buildCity(scene, plan, tier, step = () => {}) {
  const mat = cityMat(), near3 = [], far = { p: [], n: [], c: [], uv: [], l: [], b: [], i: [] }; let base = 0, tris = 0;
  for (let k = 0; k < plan.blocks.length; k++) {
    const B = plan.blocks[k], b = buildBlock(B, plan.bridges.filter(q => q.block === k)), g = b.geometry(true), m = new THREE.Mesh(g, mat); m.userData.block = B; m.renderOrder = 0; scene.add(m); near3.push(m); tris += g.index.count / 3;
    // The simplest level of every block is also merged into one mesh for the distant copies of the city.
    const end = g.userData.ends[0], map = new Map(), A = g.attributes; for (let q = 0; q < end; q++) { const v = g.index.array[q]; let w = map.get(v); if (w == null) { w = base++; map.set(v, w); far.p.push(A.position.getX(v), A.position.getY(v), A.position.getZ(v)); far.n.push(...A.normal.array.slice(v * 4, v * 4 + 4)); far.c.push(...A.color.array.slice(v * 4, v * 4 + 4)); far.uv.push(A.uv.getX(v), A.uv.getY(v)); far.l.push(A.layer.getX(v)); far.b.push(B.x, B.z); } far.i.push(w); }
    if (k % 8 === 7) { step((k + 1) / plan.blocks.length); await new Promise(r => setTimeout(r)); }
  }
  const fg = new THREE.InstancedBufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(far.p, 3)); fg.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(far.n), 4, true)); fg.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(far.c), 4, true)); fg.setAttribute('uv', new THREE.Float32BufferAttribute(far.uv, 2)); fg.setAttribute('layer', new THREE.Float32BufferAttribute(far.l, 1)); fg.setAttribute('blockAt', new THREE.Float32BufferAttribute(far.b, 2)); fg.setIndex(far.i); fg.instanceCount = 8;
  const off = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]].map(a => new THREE.Vector2(...a)), fm = new THREE.Mesh(fg, farMat(off)); fm.frustumCulled = false; scene.add(fm);
  // traffic
  const cars = planTraffic(1300), cg = new THREE.InstancedBufferGeometry().copy(trafficCar()), tint = [[1, .76, .16], [1, .76, .16], [.8, .25, .2], [.25, .6, .65], [.9, .88, .8], [.35, .35, .45]]; cg.setAttribute('lane', new THREE.InstancedBufferAttribute(new Float32Array(cars.flatMap(c => [c.ax, c.lane, c.y, c.phase])), 4)); cg.setAttribute('ride', new THREE.InstancedBufferAttribute(new Float32Array(cars.flatMap(c => [c.v, ...tint[c.col]])), 4));
  const cm = new THREE.Mesh(cg, craftMat('traffic')); cm.frustumCulled = false; scene.add(cm); let q = tier;
  return {
    tris, cars, setTier(t) { q = t; fg.instanceCount = t.far; cg.instanceCount = t.cars; },
    /** Put every block at its nearest repeat to this camera and choose how much of it to draw. */
    aim(cam) { for (const m of near3) { const B = m.userData.block, x = near(B.x, cam.x), z = near(B.z, cam.z), e = m.geometry.userData.ends, d = Math.max(Math.abs(x - cam.x), Math.abs(z - cam.z)) - PITCH / 2; m.position.set(x, 0, z); m.geometry.setDrawRange(0, d < q.fine ? e[2] : d < q.mid ? e[1] : e[0]); m.visible = d < 1100; } },
  };
}
export { U };
