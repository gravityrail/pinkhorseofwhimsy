// Solid shapes, as "how far is this point from the surface" functions. The rules use them for walking, bumping and climbing,
// and the drawing code uses the same ones to keep grass out of solid things. No three.js here, so it can be tested.
const { hypot, max, min, sin, cos, abs, sqrt } = Math;
const box3 = (x, y, z, a, b, c) => { const qx = abs(x) - a, qy = abs(y) - b, qz = abs(z) - c; return hypot(max(qx, 0), max(qy, 0), max(qz, 0)) + min(max(qx, qy, qz), 0); };
/** Turns a point into the shape's own space: undo the move, then the turn (yaw), then the lean (pitch). */
const local = (s, x, y, z, o) => { x -= s.x; y -= s.y; z -= s.z; if (s.yaw) { const c = s._c, n = s._s, t = x * c - z * n; z = x * n + z * c; x = t; } if (s.pitch) { const c = s._pc, n = s._ps, t = y * c + z * n; z = -y * n + z * c; y = t; } o[0] = x; o[1] = y; o[2] = z; };
const T = [0, 0, 0];
const DIST = {
  /** half sizes w,h,d; r rounds the edges */
  box: (s, x, y, z) => { local(s, x, y, z, T); const r = s.r || 0; return box3(T[0], T[1], T[2], s.w - r, s.h - r, s.d - r) - r; },
  /** upright cylinder: radius r, half height h, optional wider foot r2 */
  drum: (s, x, y, z) => { local(s, x, y, z, T); const f = min(1, max(0, (T[1] + s.h) / (2 * s.h))), r = s.r2 ? s.r2 + (s.r - s.r2) * f : s.r, a = hypot(T[0], T[2]) - r, b = abs(T[1]) - s.h; return min(max(a, b), 0) + hypot(max(a, 0), max(b, 0)); },
  /** rounded rod from a to b, radius r at the start and r2 at the end */
  rod: (s, x, y, z) => { const { a, b } = s, dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], t = min(1, max(0, ((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz))); return hypot(x - a[0] - dx * t, y - a[1] - dy * t, z - a[2] - dz * t) - (s.r + ((s.r2 ?? s.r) - s.r) * t); },
  ball: (s, x, y, z) => { const k = s.sy || 1; return (hypot(x - s.x, (y - s.y) / k, z - s.z) - s.r) * min(1, k); },
  /** a hollow barrel lying along its own z axis: inner radius r, wall w, half length d; back closes the far end */
  pipe: (s, x, y, z) => { local(s, x, y, z, T); const R = hypot(T[0], T[1]), f = (T[2] + s.d) / (2 * s.d), r = s.r2 ? s.r2 + (s.r - s.r2) * min(1, max(0, f)) : s.r, a = abs(R - r - s.w / 2) - s.w / 2, b = abs(T[2]) - s.d, tube = min(max(a, b), 0) + hypot(max(a, 0), max(b, 0)); if (!s.back) return tube; const c = R - r - s.w, e = abs(T[2] + s.d) - s.w, cap = min(max(c, e), 0) + hypot(max(c, 0), max(e, 0)); return min(tube, cap); },
};
/** Finishes a shape so it is quick to ask about: stores the turn and a ball that surrounds it. */
export function solid(s) {
  if (s.yaw) { s._c = cos(s.yaw); s._s = sin(s.yaw); } if (s.pitch) { s._pc = cos(s.pitch); s._ps = sin(s.pitch); }
  if (s.k === 'rod') { s.x = (s.a[0] + s.b[0]) / 2; s.y = (s.a[1] + s.b[1]) / 2; s.z = (s.a[2] + s.b[2]) / 2; s.R = hypot(s.b[0] - s.a[0], s.b[1] - s.a[1], s.b[2] - s.a[2]) / 2 + max(s.r, s.r2 || 0); }
  else s.R = s.k === 'box' ? hypot(s.w, s.h, s.d) : s.k === 'drum' ? hypot(max(s.r, s.r2 || 0), s.h) : s.k === 'pipe' ? hypot(max(s.r, s.r2 || 0) + s.w, s.d) : s.r * max(1, s.sy || 1);
  s.dist = DIST[s.k]; return s;
}
export const dist = (s, x, y, z) => s.dist(s, x, y, z);
/** The way out of the surface at a point. */
export function normal(s, x, y, z, o = []) { const e = .02, d = s.dist; let a = d(s, x + e, y, z) - d(s, x - e, y, z), b = d(s, x, y + e, z) - d(s, x, y - e, z), c = d(s, x, y, z + e) - d(s, x, y, z - e); const l = sqrt(a * a + b * b + c * c) || 1; o[0] = a / l; o[1] = b / l; o[2] = c / l; return o; }
/** Distance to the nearest of many shapes, giving up beyond `far`. */
export function nearest(list, x, y, z, far = 3) { let d = far; for (const s of list) { if (s.off) continue; const q = hypot(x - s.x, y - s.y, z - s.z) - s.R; if (q < d) d = min(d, s.dist(s, x, y, z)); } return d; }
/** Smooth random hills, from -1 to 1. */
const h2 = (i, j) => { let n = Math.imul(i, 374761393) + Math.imul(j, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967295; };
export function noise(x, z) { const i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), p = h2(i, j), q = h2(i + 1, j), r = h2(i, j + 1), s = h2(i + 1, j + 1); return (p + (q - p) * a + (r - p) * b + (p - q - r + s) * a * b) * 2 - 1; }
/** A repeatable random number maker, so every visit grows the same yard. */
export const dice = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
