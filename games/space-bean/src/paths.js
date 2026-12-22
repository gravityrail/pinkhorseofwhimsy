// How waves fly. Each formation is a smooth route: a way in, then a closed circuit in front of the player. No drawing code here.
/** A smooth curve through points, walked at a steady speed. `from` is where the closed circuit starts. */
export function route(pts, from) {
  const way = pts.slice(0, from), ring = pts.slice(from), all = [...way, ...ring, ring[0]], at = i => i < 0 ? way.length ? all[0] : ring[(i % ring.length + ring.length) % ring.length] : i <= pts.length ? all[i] : ring[(i - from) % ring.length], len = [];
  const pos = (i, t) => [0, 1, 2].map(k => { const a = i === from && !way.length ? ring.at(-1)[k] : at(i - 1)[k], b = at(i)[k], c = at(i + 1)[k], d = at(i + 2)[k]; return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); });
  for (let i = 0; i < pts.length; i++) { let l = 0, p = pos(i, 0); for (let j = 1; j <= 8; j++) { const q = pos(i, j / 8); l += Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]); p = q; } len.push(l); }
  const sum = a => a.reduce((x, y) => x + y, 0), lead = sum(len.slice(0, from)), lap = sum(len.slice(from));
  return { lead, lap, at(d) { let i = 0; if (d >= lead) { d = (d - lead) % lap; i = from; } while (i < pts.length - 1 && d > len[i]) d -= len[i++]; return pos(i, Math.min(1, d / len[i])); } };
}
const ringOf = (n, f) => Array.from({ length: n }, (_, j) => f(j / n * 6.2832));
/** Each formation: m is which side it favours, x is this ship's own place across the sky, a its angle in the group. */
const FORMS = {
  wedge: m => route([[m * 60, 34, -170], [m * 30, 18, -96], [m * 2, 1, -50], [-m * 11, -3, -34], [-m * 1, -4, -28], [m * 10, 0, -30], [m * 11, 7, -42], [0, 10, -52], [-m * 11, 6, -45]], 3),
  pincer: m => route([[m * 74, 6, -56], [m * 34, 8, -46], [m * 10, 4, -36], [-m * 9, -3, -30], [-m * 11, 5, -42], [0, 1, -34], [m * 10, -3, -30], [m * 11, 6, -44]], 3),
  cross: m => route([[m * 13, 11, 40], [m * 9, 6.5, 8], [m * 7, 4.5, -18], [m * 12, 1, -52], [m * 8, 12, -78], [-m * 6, 8, -56], [-m * 11, -2, -36], [0, -3.5, -28], [m * 11, 1, -34], [m * 4, 8, -50]], 5),
  wall: (m, x) => route([[x * 2.4, 46, -78], [x * 1.4, 20, -56], [x, -1, -31], [x * .8, 4, -27], [x * 1.1, 9, -38], [x * 1.2, 3, -52], [x, -4, -42]], 2),
  helix: (m, x, a) => route([[Math.cos(a) * 26, Math.sin(a) * 18, -170], [Math.cos(a - 1.4) * 3, Math.sin(a - 1.4) * 2, -90], ...ringOf(8, q => { const r = 1 + .3 * Math.sin(q * 2); return [Math.cos(a + m * q) * 8.5 * r, Math.sin(a + m * q) * 4.6 * r + 1, -36 - 9 * Math.sin(q)]; })], 2),
  escort: m => route([[m * 34, 26, -170], [m * 10, 9, -80], [-m * 7, 3, -38], [0, 5, -43], [m * 7, 3, -38], [0, 0, -33]], 2),
  snake: m => route([[m * 62, 14, -170], [m * 22, 11, -84], [-m * 9, 1, -46], [-m * 11, -3, -31], [0, 4, -26], [m * 11, 6, -34], [m * 7, -3, -44], [-m * 3, 9, -50]], 3),
  swarm: m => route([[m * 50, 30, -120], [m * 16, 14, -62], ...ringOf(7, q => { const r = q % 2.1 > 1 ? 10 : 6; return [Math.cos(q) * (r + 2) * m, 2 + Math.sin(q) * 6, -32 + Math.cos(q * 2) * 9]; })], 2),
  stalk: m => route([[m * 66, -4.4, -74], [m * 26, -4.4, -58], [-m * 10, -4.4, -46], [-m * 11, -4.4, -34], [m * 10, -4.4, -32], [m * 12, -4.4, -46]], 2),
};
/** Metres between one ship and the next along the same route. */
const GAP = { wedge: 9, pincer: 10, cross: 10, wall: 3, helix: 0, escort: 0, snake: 4.3, swarm: 7, stalk: 14 }, saved = {};
export function plan(form, i, n, id, big) {
  const two = form === 'pincer' || form === 'cross', m = (two ? i % 2 : id % 2) ? -1 : 1, x = (i - (n - 1) / 2) * 4.2, a = i / n * 6.2832, own = form === 'wall' || form === 'helix', key = [form, m, own && i, own && n].join();
  return { path: saved[key] ||= FORMS[form](m, x, a), back: (two ? i >> 1 : i) * GAP[form], orbit: form === 'escort' && !big ? a : null, jitter: form === 'swarm' ? 1.5 : form === 'wedge' ? .8 : 0, side: form === 'escort' && big && n > 5 ? (i < n / 2 ? -5.5 : 5.5) : 0, m };
}
