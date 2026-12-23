// The back yard jungle: where everything stands. Only numbers and words, no drawing, so the rules can be tested without a screen.
// One unit is about Tiger's eye height. The house is at +z, the Great Oak and the last of the sunset are at -z.
import { solid, noise, nearest } from './shapes.js';
const { hypot, min, max, atan2, PI } = Math, sm = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const SIZE = 60, OAK = { x: 12, z: -42, r: 6.2, foot: 6.8, crown: 33 };
/** The trail that leads from the patio to the oak. */
export const TRAIL = [[0, 36], [-4, 30], [-13, 25], [-20, 19], [-26, 9], [-30, -4], [-26, -14], [-14, -20], [0, -26], [9, -33]];
/** The open lawn the owl watches, and the islands of tall grass that hide a cat. */
export const LAWN = { x: 6, z: -8, rx: 23, rz: 16 }, ISLANDS = [[-12, -15, 3.6], [-6, -5, 3.4], [2, -14, 3.4], [4, 2, 3.6], [11, -9, 3.2], [13, -21, 3.6], [19, -2, 3.8], [4, -24, 3.2], [22, -14, 3.4]];
const trailD = (x, z) => { let d = 1e9; for (let i = 1; i < TRAIL.length; i++) { const [ax, az] = TRAIL[i - 1], [bx, bz] = TRAIL[i], ux = bx - ax, uz = bz - az, t = min(1, max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz))); d = min(d, hypot(x - ax - ux * t, z - az - uz * t)); } return d; };
export const onPatio = (x, z) => sm(33.5, 35.5, z + noise(x / 3, 7) * .6) * sm(-19, -17, x) * sm(37, 35, x);
export const inLawn = (x, z) => hypot((x - LAWN.x) / LAWN.rx, (z - LAWN.z) / LAWN.rz);
export function ground(x, z) { const flat = onPatio(x, z) * .9 + sm(46, 52, z), hill = noise(x / 15, z / 15) * 1.1 + noise(x / 5.5 + 9, z / 5.5) * .32, o = hypot(x - OAK.x, z - OAK.z); return hill * max(0, 1 - flat) * (1 - .55 * sm(1.1, .8, inLawn(x, z))) + 2.2 * sm(19, 5, o) * sm(19, 5, o); }
/** Nothing grows inside the pot or the hollow log. */
const HOLLOWS = [[-22.5, 21.5, 2.2, 3.2, 5], [-27, -19.5, .9, 1.9, 5.6]];
/** How tall the grass wants to grow here, before anyone tramples it. */
export function grassAt(x, z) {
  for (const [px, pz, yaw, w, d] of HOLLOWS) { const c = Math.cos(yaw), s = Math.sin(yaw), dx = x - px, dz = z - pz; if (Math.abs(dx * c - dz * s) < w && Math.abs(dx * s + dz * c) < d) return 0; }
  if (onPatio(x, z) > .3 || z > 49.5 || Math.abs(x) > 56.8 || z < -56.8) return 0;
  const n = noise(x / 7 + 3, z / 7) * .5 + .5, m = noise(x / 2.6, z / 2.6 + 5) * .5 + .5; let h = 1.15 + n * 1.5 + m * .55;
  const t = trailD(x, z); h *= .16 + .84 * sm(1.1, 3.4, t + m * .8);
  const l = sm(1.08, .9, inLawn(x, z)); if (l) { let isle = 0; for (const [ix, iz, r] of ISLANDS) isle = max(isle, sm(r, r * .55, hypot(x - ix, z - iz) + m * .5)); h = h * (1 - l) + l * (.3 + m * .16 + isle * 2.2); }
  const o = hypot(x - OAK.x, z - OAK.z); h *= .22 + .78 * sm(9, 17, o + m * 3); return h;
}
/* ---------- things that stand in the yard ---------- */
/** size: how tall it is drawn, except where `by` says width or length. parts: its solid shapes, in its own space, standing on y = 0. */
const P = (id, model, x, z, yaw, size, parts = [], more = {}) => ({ id, model, x, z, yaw, size, parts, ...more });
export const PROPS = [
  P('chair', 'chair', 13.5, 41.5, -PI / 2, 11.5, [
    { k: 'box', x: 0, y: 5, z: .5, w: 3.4, h: 1.15, d: 3.8, r: .3, climb: 1 }, { k: 'box', x: 0, y: 8.7, z: -2.75, w: 3.3, h: 2.75, d: .95, r: .35, climb: 1 }, /* the blanket */ { k: 'box', x: 0, y: 3.1, z: 4.75, w: 1.9, h: 3.1, d: .25, r: .1, climb: 1 },
    { k: 'box', x: -3.95, y: 7.45, z: .3, w: .45, h: .22, d: 4.1 }, { k: 'box', x: 3.95, y: 7.45, z: .3, w: .45, h: .22, d: 4.1 },
    ...[[-1, 3.5], [1, 3.5], [-1, -3], [1, -3]].map(([a, z]) => ({ k: 'box', x: a * 3.9, y: 3.6, z, w: .36, h: 3.6, d: .42, climb: 1 }))]),
  P('table', 'table', 27.8, 41.5, 0, 8.4, [{ k: 'drum', x: 0, y: 8.02, z: 0, r: 6.2, h: .38 }, ...[0, 1, 2, 3].map(i => i * PI / 2).map(a => ({ k: 'rod', a: [Math.cos(a) * 5.6, 0, Math.sin(a) * 5.6], b: [Math.cos(a) * 4.2, 7.4, Math.sin(a) * 4.2], r: .4 }))]),
  P('pot', 'pot', -22.5, 21.5, 2.2, 8.2, [{ k: 'pipe', x: 0, y: 3.95, z: 0, r: 2.95, r2: 3.3, w: .6, d: 4.7, back: 1 }], { sink: .8 }),
  P('rabbit', 'rabbit', -13.5, 17, .6, 9.5, [{ k: 'box', x: 0, y: .4, z: 0, w: 1.9, h: .42, d: 2.15 }, { k: 'drum', x: 0, y: 3.4, z: -.2, r: 1.45, h: 2.6 }, { k: 'drum', x: 0, y: 7.2, z: .6, r: .85, h: 1.7 }]),
  P('robot', 'robot', -40.5, -9, 1.25, 11, [{ k: 'box', x: 0, y: 3.4, z: -2.2, w: 2.55, h: 3.35, d: 1.75, r: .3 }, { k: 'box', x: 0, y: 8.9, z: -1.5, w: 1.8, h: 1.9, d: 1.75, r: .3 }, { k: 'box', x: 0, y: .9, z: 1.8, w: 2.4, h: .9, d: 2.4, r: .3 }]),
  P('log', 'log', -27, -19.5, .9, 6, [{ k: 'pipe', x: 0, y: 2.85, z: 0, r: 1.8, w: .85, d: 5.5, climb: 1 }]),
  P('boot', 'boot', -36.5, 4.5, 2.4, 5.6, [{ k: 'box', x: 0, y: 1.1, z: 1.3, w: 1.4, h: 1.1, d: 2.6, r: .5 }, { k: 'drum', x: 0, y: 2.8, z: -1.8, r: 1.55, h: 2.8 }]),
  P('can', 'can', -20.5, 1, -1.9, 7.5, [{ k: 'drum', x: 0, y: 2.6, z: -1.42, r: 2.15, h: 2.6 }, { k: 'rod', a: [0, 1.2, .6], b: [0, 5.9, 4.2], r: .4 }]),
  P('stump', 'stump', -44, -26, .7, 6.8, [{ k: 'drum', x: 0, y: 3.1, z: 0, r: 3.3, r2: 4.6, h: 3.3, climb: 1 }]),
  P('bath', 'bath', 33, 12, .3, 10, [{ k: 'drum', x: 0, y: 8.7, z: 0, r: 5.3, r2: 4, h: .95 }, { k: 'drum', x: 0, y: 4, z: 0, r: 1.7, h: 4 }, { k: 'box', x: 0, y: .6, z: 0, w: 3, h: .6, d: 3 }]),
  ...[[-6, 14.5, 3.1, .4], [29, 27, 3.6, 2], [-47, 13, 4.4, 1], [41, -8, 4, 3.3], [-8, -37, 3.4, 5], [33, -38, 4.6, .2], [-33, 27, 2.8, 2.6], [24, 18, 2.4, 4]].map(([x, z, s, a], i) => P('stone' + i, 'stone', x, z, a, s, [{ k: 'ball', x: 0, y: s * .34, z: 0, r: s * .67, sy: .78 }])),
  ...[[-24.5, 14.5, 2.6, 0], [-33, -14, 3, 2], [3, -36.5, 3.2, 1], [22.5, -36, 2.4, 4], [-48, -22, 3.6, 3], [20, 9, 2.2, 5], [45, 24, 3.4, 1.4], [-17, 28.5, 2, 2.2], [38.5, -30, 3, .5]].map(([x, z, s, a], i) => P('shroom' + i, 'shrooms', x, z, a, s, [{ k: 'drum', x: 0, y: s * .3, z: 0, r: s * .16, h: s * .3 }])),
];
/* ---------- the house, fence and the Great Oak ---------- */
const FENCE = 15, wall = (x, z, w, d, more) => ({ k: 'box', x, y: FENCE / 2 - 1, z, w, h: FENCE / 2 + 1, d, tag: 'wood', ...more });
/** Vines on the fence that can be climbed: along the fence, how wide. */
export const TRELLIS = [[-57.4, 2, 4, 'x'], [57.4, 6, 4, 'x'], [-22, -57.4, 4, 'z'], [57.4, -34, 4, 'x']];
const onVine = (x, z) => TRELLIS.some(([vx, vz, w, side]) => side === 'x' ? Math.abs(x - vx) < 2.5 && Math.abs(z - vz) < w : Math.abs(z - vz) < 2.5 && Math.abs(x - vx) < w);
export const PORCH = { x: 0, z: 55, w: 9, d: 5, y: 2.4 };
/** The oak's big limbs, thick end first. walk: Tiger can stand on it. */
export const LIMBS = [
  { a: [15.5, 12.6, -37.5], b: [32, 16.4, -27], r: 2, r2: .95 }, { a: [13, 25.2, -41], b: [35, 14.4, -33.6], r: 2.1, r2: .95 }, { a: [8, 20, -40], b: [-18, 31, -30], r: 2.4, r2: .5 }, { a: [12, 28, -46], b: [18, 44, -72], r: 2.6, r2: .6 },
  { a: [8, 30, -45], b: [-14, 47, -58], r: 2.6, r2: .5 }, { a: [16.5, 32, -45.5], b: [40, 52, -54], r: 2.8, r2: .6 }, { a: [7.5, 32, -39.5], b: [-10, 52, -28], r: 2.2, r2: .4 }, { a: [15.5, 31, -37], b: [30, 50, -14], r: 1.9, r2: .4 },
];
export const ROOTS = [[.5, 11], [1.35, 8.5], [2.2, 11], [3, 8], [3.9, 10], [4.8, 9], [5.6, 10]];
/** The bark faces that hold a cat's claws. st is the story so far: the vine only reaches the ground once every moonflower is open. */
function oakClimb(x, y, z, st) {
  const a = atan2(x - OAK.x, z - OAK.z); /* 0 faces the lawn */
  if (Math.abs(a - .15) < .5) return y > (st.vine > .95 ? -9 : 9) && y < 15.5; return Math.abs(a - 1.75) < .75 && y > 21 && y < 40;
}
/** Which way to shuffle at the top of a climb that ends beside a branch: 1 is right. */
const edge = p => p.y > 12 && p.y < 18 ? 1 : 0;
export const SOLIDS = [];
for (const p of PROPS) for (const q of p.parts) {
  const c = Math.cos(p.yaw), s = Math.sin(p.yaw), gy = ground(p.x, p.z) - (p.sink || 0), at = (x, y, z) => [p.x + x * c + z * s, gy + y, p.z - x * s + z * c], o = { ...q, prop: p.id, tag: { log: 'wood', stump: 'wood', table: 'wood', chair: 'cloth' }[p.id] || 'stone' };
  if (q.k === 'rod') { o.a = at(...q.a); o.b = at(...q.b); } else { [o.x, o.y, o.z] = at(q.x, q.y, q.z); if (q.k !== 'ball' && q.k !== 'drum') o.yaw = p.yaw; } SOLIDS.push(solid(o));
}
for (const s of [
  wall(-58.4, 0, 1, 60, { climb: (x, y, z) => onVine(x, z) }), wall(58.4, 0, 1, 60, { climb: (x, y, z) => onVine(x, z) }), wall(0, -58.4, 60, 1, { climb: (x, y, z) => onVine(x, z) }),
  { k: 'box', x: 0, y: 15, z: 63, w: 62, h: 18, d: 3, tag: 'stone' },
  { k: 'box', x: PORCH.x, y: PORCH.y / 2 - .5, z: PORCH.z, w: PORCH.w, h: PORCH.y / 2 + .5, d: PORCH.d, tag: 'wood' }, { k: 'box', x: 0, y: .3, z: 48.9, w: 5, h: .9, d: 1.3, tag: 'stone' },
  { k: 'drum', x: OAK.x, y: OAK.crown / 2 - 1, z: OAK.z, r: OAK.r, r2: OAK.foot, h: OAK.crown / 2 + 1, tag: 'wood', prop: 'oak', climb: oakClimb },
  ...LIMBS.map(l => ({ k: 'rod', ...l, tag: 'wood', prop: 'limb' })),
  ...ROOTS.map(([a, l]) => { const s = Math.sin(a), c = Math.cos(a), at = (r, y) => [OAK.x + s * r, ground(OAK.x + s * r, OAK.z + c * r) + y, OAK.z + c * r]; return { k: 'rod', a: at(OAK.foot - 1.5, 1.4), b: at(OAK.foot + l, -.5), r: 1.7, r2: .5, tag: 'wood' }; }),
]) SOLIDS.push(solid(s));
/* ---------- the story ---------- */
export default {
  name: 'The Back Yard Jungle', size: SIZE, start: { x: 0, y: PORCH.y, z: 53.5, yaw: 0 }, solids: SOLIDS, ground, grassAt, edge, limit: 57.9,
  /** Where Tiger wakes up again after losing a life: the last of these reached. */
  safe: [[0, 2.4, 53.5, 6], [-4, 0, 31, 5], [-20, 0, 18, 6], [-31, 0, -4, 7], [2, 0, -29, 6], [31, 17.6, -27.6, 4], [20, 23.4, -38.7, 3.5], [14, 33, -38, 6]],
  /** Dry tangles a swipe tears down. */
  brush: [
    { id: 'pot1', x: -19.7, y: 1.9, z: 17.7, r: 2.3, hp: 3 }, { id: 'pot2', x: -21.4, y: 3.3, z: 18.9, r: 1.5, hp: 1 },
    { id: 'trail', x: -7.6, y: 1.2, z: 28, r: 2.1, hp: 2 }, { id: 'trail2', x: -28.6, y: 1.4, z: 1.5, r: 2.3, hp: 2 }, { id: 'limb', x: 25, y: 20.6, z: -37, r: 1.9, hp: 3 },
  ],
  jars: [
    { id: 'pot', x: -24.2, y: 1.6, z: 23.7, how: 'swipe', hp: 2 },
    { id: 'table', x: 28.6, y: 9, z: 41, how: 'fall' },
    { id: 'thief', x: 0, y: -50, z: 0, how: 'thief', hp: 1 },
    { id: 'queen', x: 10.5, y: 33.1, z: -44, how: 'queen', hp: 3 },
  ],
  /** Where the old thief can hide his jar: the spot itself, and which prop it is. Swipe near the right one. */
  hides: [{ prop: 'log', x: -27, z: -19.5, y: 1.4 }, { prop: 'boot', x: -36.5, z: 4.5, y: 3.4 }, { prop: 'can', x: -20.5, z: 1, y: 2.6 }, { prop: 'stump', x: -44, z: -26, y: 2.2 }, { prop: 'robot', x: -40.5, z: -9, y: 2.6 }],
  /** Moonflowers round the foot of the oak. One opens for each jar. */
  flowers: [[4.6, -32.4], [13.4, -31], [21.6, -33.6]],
  squirrels: [[-8, 20], [16, 24], [-34, -2], [26, 4], [0, -30], [18, -30], [40, 20], [-44, 20]],
  nuts: [[-10, 22], [14, 27], [-31, 1], [24, 7], [-2, -28], [20, -28], [-20, -10], [36, 24], [8, 14], [-40, 16], [30, -20], [-12, 9], [-46, -14], [44, 4], [6, -33]],
  bolts: [{ x: OAK.x, z: OAK.z, r: 7 }, { x: -44, z: -26, r: 4.2 }, { x: -57.4, z: 14, r: .4 }, { x: 57.4, z: 16, r: .4 }, { x: -57.4, z: -10, r: .4 }, { x: 57.4, z: -12, r: .4 }, { x: 28, z: -57.4, r: .4 }],
  moths: [[-15, 1.8, 14.5], [-3, 1.6, 22], [33, 11.4, 12], [23, 1.4, 43], [-41, 12.4, -9.5], [-27, 6.8, -19.5], [-44, 8, -26], [19, 1.6, -2], [28, 17.8, -29], [-57.4, 15.6, 8], [40, 1.6, -9], [-18, 21, -32.5]],
  owl: { x: LAWN.x, z: LAWN.z, inLawn, high: 25, ring: 24 }, crown: { x: OAK.x, y: OAK.crown, z: OAK.z, r: OAK.r },
};
export const clearOf = (x, y, z, far) => nearest(SOLIDS, x, y, z, far);
