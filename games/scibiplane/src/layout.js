// Plans the city: which towers stand where, how tall they are, and the boxes you can crash into.
// The city repeats every SPAN metres, so it never ends. No drawing here, so it also runs in the tests.
import { rng, mod } from './util.js';
export const PITCH = 220, N = 10, SPAN = PITCH * N, SKY = 760, FLOOR = 45, CEILING = 1500;
const CELL = 55, CN = SPAN / CELL;
/** Boxes are [x0, y0, z0, x1, y1, z1]. */
export class Solid {
  constructor() { this.cells = Array.from({ length: CN * CN }, () => []); this.boxes = []; }
  add(x, y, z, w, h, d) {
    const b = [x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2]; this.boxes.push(b); const m = 14;
    for (let i = Math.floor((b[0] - m) / CELL); i <= Math.floor((b[3] + m) / CELL); i++) for (let k = Math.floor((b[2] - m) / CELL); k <= Math.floor((b[5] + m) / CELL); k++) this.cells[mod(k, CN) * CN + mod(i, CN)].push([b, Math.round((i - mod(i, CN)) / CN) * SPAN, Math.round((k - mod(k, CN)) / CN) * SPAN]);
  }
  /** Is this point within r of a building? Returns { box, ox, oz } (offset to world space) or null. r must stay under 14. */
  hit(x, y, z, r = 0) {
    const mx = mod(x, SPAN), mz = mod(z, SPAN), c = this.cells[Math.min(CN - 1, Math.floor(mz / CELL)) * CN + Math.min(CN - 1, Math.floor(mx / CELL))];
    for (const [b, sx, sz] of c) { const px = mx + sx, pz = mz + sz; if (px > b[0] - r && px < b[3] + r && y > b[1] - r && y < b[4] + r && pz > b[2] - r && pz < b[5] + r) return { box: b, ox: x - px, oz: z - pz }; }
    return null;
  }
  /** How far you can go from p along unit vector d before hitting something, up to max. */
  ray(p, d, max, r = 5, step = 9) { for (let t = step; t <= max; t += step) if (p.y + d.y * t > 1050) return max; else if (this.hit(p.x + d.x * t, p.y + d.y * t, p.z + d.z * t, r)) return t - step; return max; }
  clear(a, b, r = 2) { const x = b.x - a.x, y = b.y - a.y, z = b.z - a.z, l = Math.hypot(x, y, z) || 1; return this.ray(a, { x: x / l, y: y / l, z: z / l }, l, r, 12) >= l; }
}
// Tints multiply the facade texture. Warm stone, brick, bronze and old copper.
export const STONE = [[1, .9, .74], [.93, .78, .62], [.86, .62, .48], [.72, .76, .78], [1, .82, .66], [.66, .55, .52], [.9, .88, .8]], METAL = [[.52, .82, .74], [.86, .6, .4], [.62, .66, .74], [.78, .52, .36]];
const KINDS = ['ziggurat', 'twins', 'cluster', 'drum', 'slabs', 'ziggurat', 'cluster', 'drum', 'twins', 'plaza'];
export function planCity(seed = 1997) {
  const solid = new Solid(), blocks = [], bridges = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const R = rng(seed + j * 131 + i * 17), x = (i + .5) * PITCH, z = (j + .5) * PITCH, masses = [], hero = i === 4 && j === 4, kind = hero ? 'hero' : R.chance(.05) ? 'plaza' : KINDS[(i * 3 + j * 7 + R.i(0, 2)) % KINDS.length];
    const put = (mx, mz, w, d, y0, y1, o = {}) => { const m = { x: x + mx, z: z + mz, w, d, y0, y1, shape: 'box', style: 0, tint: R.pick(STONE), ...o }; masses.push(m); const k = m.shape === 'box' ? 1 : .88; solid.add(m.x, y0, m.z, w * k, y1 - y0, d * k); return m; };
    const style = R.i(0, 3), tint = R.pick(STONE), tower = (mx, mz, w, d, y0, top, steps, o = {}) => {
      let a = w, b = d, y = y0; for (let s = 0; s < steps; s++) { const last = s === steps - 1, yn = last ? top : y + (top - y) * R.r(.34, .5); put(mx, mz, a, b, y, yn, { style, tint, last, foot: s === 0, ...o }); y = yn; a *= R.r(.7, .84); b *= R.r(.7, .84); }
    };
    if (kind === 'hero') { tower(0, 0, 132, 132, 0, 860, 6, { style: 0, tint: STONE[0], hero: true }); }
    else if (kind === 'ziggurat') tower(0, 0, R.r(112, 130), R.r(112, 130), 0, R.r(470, 720), R.i(4, 6));
    else if (kind === 'drum') { const h = R.r(380, 660); put(0, 0, 128, 128, 0, h * .28, { style, tint, foot: true }); tower(0, 0, 116, 116, h * .28, h, R.i(2, 4), { shape: R.chance(.5) ? 'oct' : 'cyl' }); }
    else if (kind === 'twins') { const base = R.r(110, 230), h = R.r(400, 660), v = R.chance(.5), q = 36; put(0, 0, 130, 130, 0, base, { style, tint, foot: true }); for (const s of [-1, 1]) tower(v ? s * q : 0, v ? 0 : s * q, v ? 50 : 96, v ? 96 : 50, base, h * (s > 0 ? R.r(.72, 1) : 1), 3); const by = base + R.r(60, 130); put(0, 0, v ? 40 : 18, v ? 18 : 40, by, by + 16, { style: 4, tint: R.pick(METAL), link: true }); }
    else if (kind === 'slabs') { const base = R.r(80, 160); put(0, 0, 130, 130, 0, base, { style, tint, foot: true }); const v = R.chance(.5); for (const s of [-1, 0, 1]) { const h = R.r(300, 600); tower(v ? s * 43 : 0, v ? 0 : s * 43, v ? 34 : 122, v ? 122 : 34, base, h, 2, { tint: R.pick(STONE) }); } }
    else if (kind === 'cluster') { const base = R.r(60, 170); put(0, 0, 130, 130, 0, base, { style, tint, foot: true }); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) if (R.chance(.92)) tower(a * 34, b * 34, R.r(44, 60), R.r(44, 60), base, R.r(210, 590), R.i(2, 3), { style: R.i(0, 5), tint: R.pick(STONE) }); }
    else { put(0, 0, 130, 130, 0, R.r(90, 150), { style, tint, foot: true, park: true }); const m = masses[0]; put(0, 0, 34, 34, m.y1, m.y1 + 22, { style: 8, tint: STONE[0] }); solid.add(x, m.y1 + 22, z, 16, 95, 16); }
    blocks.push({ i, j, x, z, kind, masses, seed: seed + j * 997 + i * 31 });
  }
  // Skybridges cross the streets, high enough to fly under.
  const R = rng(seed + 5), B = (i, j) => blocks[mod(j, N) * N + mod(i, N)];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) for (const ax of [0, 1]) if (R.chance(.42)) {
    const a = B(i, j), b = ax ? B(i, j + 1) : B(i + 1, j), low = Math.min(a.masses[0].y1, b.masses[0].y1), off = R.r(-30, 30), h = R.r(10, 16), y = 131 + 84 * Math.max(0, Math.round((low * .8 - 131) / 84)) + R.r(0, 48 - h), w = R.r(11, 20), x = ax ? a.x + off : a.x + PITCH / 2, z = ax ? a.z + PITCH / 2 : a.z + off, len = PITCH - 124;
    bridges.push({ x, y, z, ax, w, h, len, arch: R.chance(.6), block: j * N + i, tint: R.pick(R.chance(.5) ? METAL : STONE) }); solid.add(x, y, z, ax ? w : len, h, ax ? len : w);
  }
  return { solid, blocks, bridges };
}
// ---- traffic: one formula shared by the shader and the bump check ----
export function planTraffic(count, seed = 23) {
  const R = rng(seed), cars = [], taken = new Set(); for (let i = 0; i < count; i++) { let dir, level, ax, road, slot, key; do { dir = R.chance(.5) ? 1 : -1; level = R.i(0, 4); ax = R.i(0, 1); road = R.i(0, N - 1); slot = R.i(0, 87); key = [dir, level, ax, road, slot].join(); } while (taken.has(key)); taken.add(key); cars.push({ ax, lane: road * PITCH + dir * (level % 2 ? 31 : 24) + R.r(-1, 1), y: 118 + level * 84 + dir * 7 + R.r(-1.5, 1.5), phase: slot * 25 + R.r(-5, 5), v: dir * (24 + level * 3.5 + road % 3 * 2), col: R.i(0, 5) }); }
  return cars;
}
/** Airships cruise above the rooftops. */
export const SHIPS = Array.from({ length: 4 }, (_, i) => ({ x: i * 577 + 110, z: i * 911, y: 800 + i * 34, v: 13 + i * 2 }));
export const shipAt = (s, t, px, pz) => [near(s.x, px), s.y, near(s.z - s.v * t, pz)];
export const near = (v, c) => v + SPAN * Math.round((c - v) / SPAN);
export function carAt(c, t, px, pz) { const a = near(mod(c.phase + c.v * t, SPAN), c.ax ? pz : px), l = near(c.lane, c.ax ? px : pz); return c.ax ? [l, c.y, a] : [a, c.y, l]; }
