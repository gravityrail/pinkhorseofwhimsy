// Sculpts the pink carousel horse from smooth-blended shapes and writes public/home/horse.bin.
// Run: node tools/build-horse.mjs
import { writeFileSync } from 'node:fs';
const PINK = [255, 110, 184], DEEP = [255, 78, 160], CREAM = [255, 240, 224], GOLD = [255, 196, 62], TEAL = [38, 205, 196], VIOLET = [150, 92, 246], BLUSH = [255, 158, 206], DARK = [52, 18, 66], WHITE = [255, 255, 255], MINT = [120, 236, 200];
const parts = []; // {a,b,ra,rb,k,c}
const bone = (a, b, ra, rb, c = PINK, k = .09, group = 0) => parts.push({ a, b, ra, rb, c, k, group });
// body, neck and head
bone([-.55, .02, 0], [0, -.05, 0], .37, .35, PINK, .14); bone([0, -.05, 0], [.48, .08, 0], .35, .34, PINK, .14);
bone([.55, .22, 0], [.84, .72, 0], .28, .19, PINK, .14); bone([.84, .72, 0], [.93, .98, 0], .19, .165, PINK, .1);
bone([.96, .98, 0], [1.3, .7, 0], .17, .105, PINK, .08); bone([.98, .9, 0], [1.06, .82, 0], .165, .14, PINK, .06); bone([1.3, .69, 0], [1.34, .66, 0], .118, .112, BLUSH, .04);
for (const s of [-1, 1]) {
  bone([.87, 1.1, .085 * s], [.85, 1.3, .12 * s], .055, .018, PINK, .03);
  bone([.5, -.1, .17 * s], s > 0 ? [.9, -.3, .19] : [.82, -.42, -.19], .17, .09, PINK, .08);
  const K = s > 0 ? [.9, -.3, .19] : [.82, -.42, -.19], F = s > 0 ? [.72, -.66, .19] : [.5, -.68, -.19], H = s > 0 ? [.62, -.76, .19] : [.38, -.74, -.19];
  bone(K, F, .088, .058, PINK, .03); bone(F, H, .07, .09, CREAM, .03); bone(H, [H[0] - .05, H[1] - .04, H[2]], .1, .105, GOLD, .012);
  const o = s > 0 ? 0 : .2, S = [-.62 + o * .6, -.46, .18 * s], C = [-.93 + o, -.64 - o * .2, .18 * s], P = [-1.1 + o, -.96, .18 * s];
  bone([-.56, -.04, .17 * s], S, .24, .125, PINK, .08); bone(S, C, .125, .076, PINK, .04); bone(C, P, .076, .058, PINK, .03); bone(P, [P[0] - .02, P[1] - .1, P[2]], .078, .094, CREAM, .03); bone([P[0] - .02, P[1] - .13, P[2]], [P[0], P[1] - .18, P[2]], .1, .108, GOLD, .012);
}
// mane: overlapping curls that sweep back along the crest
const lock = (pts, r, c) => { for (let i = 0; i < pts.length - 1; i++) bone(pts[i], pts[i + 1], r * (1 - i / pts.length * .75), r * (1 - (i + 1) / pts.length * .75), c, .03, 1); };
const MANE = [CREAM, VIOLET, TEAL, CREAM, GOLD, VIOLET, CREAM, TEAL];
for (let i = 0; i < 8; i++) {
  const t = i / 7, x = .9 - .5 * t, y = 1.12 - .78 * t, z = (i % 2 ? .075 : -.075), l = .34 + .1 * Math.sin(i * 2.1);
  lock([[x + .02, y, z * .4], [x - l * .5, y + .1, z], [x - l * .95, y - .02, z * 1.5], [x - l * 1.12, y - .2, z * 1.7], [x - l * .98, y - .3, z * 1.6]], .105, MANE[i]);
}
lock([[.94, 1.15, 0], [1.05, 1.2, .03], [1.14, 1.09, .06], [1.13, 1, .07]], .075, VIOLET);
// tail
lock([[-.86, .14, 0], [-1.12, .32, 0], [-1.4, .2, 0], [-1.52, -.12, 0], [-1.46, -.46, 0], [-1.62, -.72, 0]], .13, CREAM);
lock([[-.86, .12, .04], [-1.1, .22, .09], [-1.3, .04, .1], [-1.36, -.26, .1], [-1.28, -.52, .09]], .11, TEAL);
lock([[-.86, .12, -.04], [-1.12, .26, -.09], [-1.36, .1, -.1], [-1.44, -.24, -.1], [-1.4, -.6, -.09]], .11, VIOLET);

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function dist(p, q) { const pa = sub(p, q.a), ba = sub(q.b, q.a), h = Math.max(0, Math.min(1, dot(pa, ba) / (dot(ba, ba) || 1))); return Math.hypot(pa[0] - ba[0] * h, pa[1] - ba[1] * h, pa[2] - ba[2] * h) - (q.ra + (q.rb - q.ra) * h); }
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const saddle = p => { const w = Math.abs(p[0] + .02), low = .02 + w * .5; return p[1] > -.16 + w * .3 && w < .36 ? (w > .3 || p[1] < -.1 + w * .3 ? 2 : 1) : 0; };
function field(p) {
  let d = 9; for (const q of parts) d = smin(d, dist(p, q), q.k);
  // saddle: a raised blanket with a padded cantle and pommel
  const w = Math.abs(p[0] + .02), body = Math.hypot(p[1] + .04, p[2]) - .36; const slab = Math.max(body - .045, w - .33, -.13 - p[1] + w * .25); d = smin(d, slab, .02);
  for (const [x, y, r] of [[-.27, .36, .075], [.27, .38, .06]]) { const ang = Math.max(-1, Math.min(1, p[2] / .2)); d = smin(d, Math.hypot(p[0] - x, p[1] - (y - ang * ang * .07), Math.max(0, Math.abs(p[2]) - .17)) - r, .05); }
  return d;
}
function colour(p) {
  let best = 9, c = PINK, g = 0; for (const q of parts) { const d = dist(p, q) - (q.group ? .012 : 0); if (d < best) { best = d; c = q.c; g = q.group; } }
  const w = Math.abs(p[0] + .02), body = Math.hypot(p[1] + .04, p[2]) - .36;
  if (!g && w < .36 && p[1] > -.16 + w * .2 && body > .018) return w > .275 || p[1] < -.06 + w * .2 ? GOLD : p[1] > .2 ? VIOLET : TEAL;
  if (g || c !== PINK) return c;
  const eye = [1.075, .985, .135]; const e = Math.hypot(p[0] - eye[0], p[1] - eye[1], Math.abs(p[2]) - eye[2]);
  if (Math.hypot(p[0] - 1.09, p[1] - 1.005, Math.abs(p[2]) - .15) < .019) return WHITE; if (e < .056) return DARK;
  if (Math.hypot(p[0] - 1.38, p[1] - .72, Math.abs(p[2]) - .075) < .022) return DEEP;
  // bridle and breast collar
  const n = [.77, -.64], along = (p[0] - 1.17) * n[0] + (p[1] - .82) * n[1]; if (Math.abs(along) < .02 && p[0] > 1) return GOLD;
  if (p[0] > .3 && p[0] < .85 && p[1] < .45 && Math.abs(p[1] - .02 + (p[0] - .55) * -.35 - Math.sin(Math.abs(p[2]) * 9) * .015) < .028 && p[1] > -.2) return GOLD;
  if (p[0] < -.4 && p[1] > -.1) { const sx = ((p[0] * 5.2) % 1 + 1) % 1 - .5, sy = (((p[1] + .3) * 5.2) % 1 + 1) % 1 - .5; if (Math.hypot(sx, sy) < .16) return CREAM; }
  const t = Math.max(0, Math.min(1, (p[1] + .4) / 1.4)); return DEEP.map((v, i) => Math.round(v + (BLUSH[i] - v) * (t * .75)));
}
// naive surface nets
const cell = .038, lo = [-1.8, -1.32, -.45], n = [Math.ceil(3.36 / cell), Math.ceil(2.78 / cell), Math.ceil(.9 / cell)];
const V = new Float32Array((n[0] + 1) * (n[1] + 1) * (n[2] + 1)), id = (x, y, z) => x + (n[0] + 1) * (y + (n[1] + 1) * z);
for (let z = 0; z <= n[2]; z++) for (let y = 0; y <= n[1]; y++) for (let x = 0; x <= n[0]; x++) V[id(x, y, z)] = field([lo[0] + x * cell, lo[1] + y * cell, lo[2] + z * cell]);
const vert = new Map(), pos = [], nor = [], col = [], idx = [];
for (let z = 0; z < n[2]; z++) for (let y = 0; y < n[1]; y++) for (let x = 0; x < n[0]; x++) {
  let c = 0, s = [0, 0, 0]; const v = []; for (let i = 0; i < 8; i++) v.push(V[id(x + (i & 1), y + (i >> 1 & 1), z + (i >> 2))]);
  for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b) && (v[i] < 0) !== (v[i | b] < 0)) { const t = v[i] / (v[i] - v[i | b]); s[0] += (i & 1) + (b === 1 ? t : 0); s[1] += (i >> 1 & 1) + (b === 2 ? t : 0); s[2] += (i >> 2) + (b === 4 ? t : 0); c++; }
  if (!c) continue; const p = [lo[0] + (x + s[0] / c) * cell, lo[1] + (y + s[1] / c) * cell, lo[2] + (z + s[2] / c) * cell], e = .008;
  const g = [0, 1, 2].map(i => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return field(a) - field(b); }), l = Math.hypot(...g) || 1;
  vert.set(id(x, y, z), pos.length / 3); pos.push(...p); nor.push(...g.map(q => q / l)); col.push(...colour(p));
}
for (let z = 1; z < n[2]; z++) for (let y = 1; y < n[1]; y++) for (let x = 1; x < n[0]; x++) {
  const a = V[id(x, y, z)] < 0, step = [1, n[0] + 1, (n[0] + 1) * (n[1] + 1)], P = id(x, y, z);
  for (let i = 0; i < 3; i++) { if (a === V[P + step[i]] < 0) continue; const u = step[(i + 1) % 3], w = step[(i + 2) % 3], q = [P, P - u, P - u - w, P - w].map(k => vert.get(k)); if (a) idx.push(q[0], q[1], q[2], q[0], q[2], q[3]); else idx.push(q[0], q[2], q[1], q[0], q[3], q[2]); }
}
const nv = pos.length / 3, buf = Buffer.alloc(8 + nv * 12 + idx.length * 2); buf.writeUInt32LE(nv, 0); buf.writeUInt32LE(idx.length, 4); let o = 8;
for (const v of pos) { buf.writeInt16LE(Math.round(v * 16000), o); o += 2; } for (const v of nor) buf.writeInt8(Math.round(v * 127), o++); for (const v of col) buf.writeUInt8(v, o++); for (const v of idx) { buf.writeUInt16LE(v, o); o += 2; }
writeFileSync(new URL('../public/home/horse.bin', import.meta.url), buf); console.log(`${nv} vertices, ${idx.length / 3} triangles, ${(buf.length / 1024).toFixed(0)} kB`);
