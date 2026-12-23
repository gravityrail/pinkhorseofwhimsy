// The three circuits: what each stretch does, and where the road is at any distance round the lap.
// Zero external dependencies (no Three.js imports) — runnable directly in Node.

export const SAMPLE_COUNT = 2048;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function normalize3(x, y, z) {
  const len = Math.hypot(x, y, z) || 1;
  return [x / len, y / len, z / len];
}

function cross3(ax, ay, az, bx, by, bz) {
  return [
    ay * bz - az * by,
    az * bx - ax * bz,
    ax * by - ay * bx,
  ];
}

function smoothPeriodic(arr, passes = 4) {
  const n = arr.length;
  let cur = arr.slice();
  for (let p = 0; p < passes; p++) {
    const next = new Array(n);
    for (let i = 0; i < n; i++) {
      const a = cur[(i - 1 + n) % n];
      const b = cur[i];
      const c = cur[(i + 1) % n];
      next[i] = 0.25 * a + 0.5 * b + 0.25 * c;
    }
    cur = next;
  }
  return cur;
}

// Each circuit is a list of stretches, driven one after another by an imaginary pen. A stretch can turn (degrees,
// right is positive), climb (metres), roll right over (`twist`) or go up and over (`loop`). Two stretches marked
// `flex` are stretched until the circuit meets its own start, then the home straight joins the ends.
//
// Other settings: w = road width, tunnel, open = no walls, fork = the road splits in two around a gap this far from the middle, and
// `rise` lifts the left road that much higher; ramp and gap = a jump, bank = extra tilt, pads = [[how far along 0 to 1, side to side]].
export const TRACK_SPECS = {
  city: {
    id: 'city',
    name: 'Neon Metropolis',
    subtitle: 'Rooftops, subway and harbour',
    laps: 3,
    difficulty: 'Circuit I',
    theme: { skyTop: '#06071a', skyBot: '#1b1145', accent: '#00e5ff', accent2: '#ff2a85', roadColor: '#161b2e' },
    start: { y: 14 },
    pieces: [
      { id: 'avenue', name: 'Grand Avenue', len: 300, w: 32, pads: [[0.55, 0]] },
      { id: 'bridge', name: 'Skybridge', len: 340, flex: true, climb: 46, w: 27, bridge: true },
      { id: 'climb', name: 'Skyline Climb', len: 230, turn: 70, climb: 24, w: 28 },
      { id: 'rooftops', name: 'Rooftop Run', len: 160, w: 27, pads: [[0.6, 0]] },
      { id: 'ramp', name: 'Rooftop Leap', len: 50, w: 30, ramp: 0.13 },
      { id: 'leap', name: 'Rooftop Leap', len: 50, w: 32, gap: true, climb: -3 },
      { id: 'landing', name: 'Rooftop Leap', len: 170, w: 30, climb: -9 },
      { id: 'bend', name: 'Billboard Bend', len: 410, turn: 125, w: 28 },
      { id: 'plunge', name: 'The Plunge', len: 380, climb: -66, w: 25, pads: [[0.12, 0]] },
      { id: 'subway1', name: 'Old Subway', len: 410, turn: -125, w: 22, tunnel: true },
      { id: 'subway2', name: 'Old Subway', len: 180, turn: 55, w: 22, tunnel: true, climb: 8 },
      { id: 'hairpin', name: 'Harbour Bend', len: 460, turn: 140, w: 31 },
      { id: 'harbour', name: 'Harbour Split', len: 560, flex: true, w: 31, fork: 13, rise: 15, pads: [[0.5, -21.5]] },
      { id: 'twist', name: 'Tower Twist', len: 340, pads: [[0.05, 0]], twist: 1, climb: 12, w: 26 },
      { id: 'last', name: 'Neon Gate', len: 310, pads: [[0.9, 4]], turn: 95, w: 29 },
    ],
    home: { len: 260, w: 31, name: 'Pit Lane' },
  },

  planet: {
    id: 'planet',
    name: 'Crimson Mesa',
    subtitle: 'Dunes, canyon and the great leap',
    laps: 3,
    difficulty: 'Circuit II',
    theme: { skyTop: '#1d0714', skyBot: '#c94c24', accent: '#ff9e2c', accent2: '#2cf6b3', roadColor: '#36211e' },
    start: { y: 12 },
    pieces: [
      { id: 'flats', name: 'Salt Flats', len: 240, w: 34, pads: [[0.6, 0]] },
      { id: 'dune1', name: 'The Rollers', len: 100, climb: 15, w: 31 },
      { id: 'dune2', name: 'The Rollers', len: 100, climb: -17, w: 31 },
      { id: 'dune3', name: 'The Rollers', len: 130, climb: 19, w: 31, pads: [[0.2, 5]] },
      { id: 'sweep', name: 'Mesa Sweep', len: 230, turn: -70, climb: 22, w: 30 },
      { id: 'mesa', name: 'High Mesa', len: 160, w: 32, pads: [[0.75, 0]] },
      { id: 'ramp', name: 'The Great Leap', len: 60, w: 34, ramp: 0.17 },
      { id: 'leap', name: 'The Great Leap', len: 70, w: 36, gap: true, climb: -5 },
      { id: 'landing', name: 'The Great Leap', len: 260, w: 34, climb: -30, pads: [[0.6, 0]] },
      { id: 'elbow', name: 'Bone Elbow', len: 510, turn: -155, w: 30 },
      { id: 'loop', name: 'The Stone Loop', len: 340, loop: 1, side: 48, w: 28, pads: [[0.03, 0]] },
      { id: 'causeway', name: 'Rope Bridge', len: 200, flex: true, w: 25, bridge: true },
      { id: 'slot1', name: 'Slot Canyon', len: 330, turn: 100, w: 22 },
      { id: 'slot2', name: 'Slot Canyon', len: 200, turn: -60, w: 21, climb: 14 },
      { id: 'cavern1', name: 'Crystal Cavern', len: 260, turn: 80, w: 26, tunnel: true, climb: -8 },
      { id: 'cavern2', name: 'Crystal Cavern', len: 330, turn: -100, w: 26, tunnel: true, climb: -10 },
      { id: 'horn', name: 'Horn Rock', len: 330, turn: -100, w: 31 },
      { id: 'arches', name: 'Twin Arches', len: 560, flex: true, w: 32, fork: 13, rise: 16, pads: [[0.5, -21.5]] },
      { id: 'last', name: 'Sunset Curve', len: 180, turn: -55, w: 31 },
    ],
    home: { len: 260, w: 33, name: 'Oasis Pits' },
  },

  space: {
    id: 'space',
    name: 'Rainbow Orbital',
    subtitle: 'Loops, helix and open sky',
    laps: 3,
    difficulty: 'Circuit III',
    theme: { skyTop: '#030414', skyBot: '#12184a', accent: '#ff4fa3', accent2: '#40f9ff', roadColor: '#1a1540' },
    start: { y: 0 },
    pieces: [
      { id: 'launch', name: 'Launch Deck', len: 200, w: 32, pads: [[0.6, 0]] },
      { id: 'loop', name: 'Halo Loop', len: 380, loop: 1, side: 50, w: 28 },
      { id: 'span', name: 'Star Bridge', len: 300, flex: true, climb: 34, w: 26, bridge: true },
      { id: 'outer', name: 'Outer Ring', len: 170, turn: 25, climb: 24, w: 29 },
      { id: 'ribbon1', name: 'Rainbow Ribbon', len: 300, turn: -90, w: 28, open: true },
      { id: 'ribbon2', name: 'Rainbow Ribbon', len: 330, turn: 100, w: 28, open: true, climb: -12 },
      { id: 'deck', name: 'Observation Deck', len: 260, w: 28, pads: [[0.5, 5]] },
      { id: 'helix', name: 'The Helix', len: 1090, turn: 475, climb: -104, w: 29, bank: 0.12, pads: [[0.5, -4]] },
      { id: 'core', name: 'Station Core', len: 330, w: 23, tunnel: true, pads: [[0.5, 0]] },
      { id: 'dive', name: 'Starfall', len: 260, climb: -46, w: 29, open: true, pads: [[0.75, 0]] },
      { id: 'ramp', name: 'Moon Jump', len: 50, w: 32, ramp: 0.16 },
      { id: 'leap', name: 'Moon Jump', len: 70, w: 34, gap: true },
      { id: 'landing', name: 'Moon Jump', len: 310, w: 32 },
      { id: 'under', name: 'Dark Side', len: 260, turn: 80, w: 29, climb: 30 },
      { id: 'screw', name: 'Double Corkscrew', len: 500, twist: 2, w: 27, pads: [[0.04, 0]] },
      { id: 'solar', name: 'Solar Split', len: 560, flex: true, w: 31, fork: 13, rise: 16, pads: [[0.5, -21.5]] },
      { id: 'last', name: 'Dawn Curve', len: 430, turn: 130, w: 30, climb: 40 },
    ],
    home: { len: 280, w: 31, name: 'Docking Bay' },
  },
};

const DEG = Math.PI / 180;
const STEP = 1; // metres between pen strokes
/** Eases a turn or climb in and out: 0 at both ends, averaging 1. */
const swell = (t) => Math.min(1, t / 0.28, (1 - t) / 0.28) / 0.72;
const smooth = (t) => t * t * (3 - 2 * t);

const rotate = (v, k, a) => {
  const c = Math.cos(a), s = Math.sin(a), d = (v[0] * k[0] + v[1] * k[1] + v[2] * k[2]) * (1 - c);
  const x = cross3(k[0], k[1], k[2], v[0], v[1], v[2]);
  return [v[0] * c + x[0] * s + k[0] * d, v[1] * c + x[1] * s + k[1] * d, v[2] * c + x[2] * s + k[2] * d];
};

/** The middle of the road, or of whichever branch you are on where it splits. */
export function laneCentre(f, d) {
  return f.fork > 0.5 ? (d < 0 ? -1 : 1) * (f.fork + f.width / 2) * 0.5 : 0;
}

/** How far the left branch lifts a car that is this far across. */
export function branchLift(f, d) {
  return f.rise > 0 && d < 0 ? f.rise * clamp(-d / Math.max(4, f.fork), 0, 1) : 0;
}

/** Draws one stretch from a level pose. Pitch and roll always finish back at level. */
function drawPiece(piece, pose, path) {
  const n = Math.max(8, Math.round(piece.len / STEP));
  const len = piece.len;
  let [x, y, z] = pose.p;
  let heading = pose.heading;
  const y0 = y;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    heading += ((piece.turn || 0) * DEG * swell(t)) / n;
    const flat = [Math.sin(heading), 0, -Math.cos(heading)];
    const right = [Math.cos(heading), 0, Math.sin(heading)];
    let up = [0, 1, 0];
    let slide = 0;
    if (piece.loop) {
      const a = smooth(t) * 0.35 * Math.PI * 2 + t * 0.65 * Math.PI * 2;
      const fwd = rotate(flat, right, a);
      up = rotate(up, right, a);
      x += (fwd[0] * len) / n;
      y += (fwd[1] * len) / n;
      z += (fwd[2] * len) / n;
      slide = ((piece.side || 0) * swell(t)) / n;
      x += right[0] * slide;
      z += right[2] * slide;
    } else {
      x += (flat[0] * len) / n;
      z += (flat[2] * len) / n;
      y = y0 + (piece.climb || 0) * smooth((i + 1) / n);
      if (piece.twist) up = rotate(up, flat, smooth(t) * Math.PI * 2 * piece.twist);
    }
    path.push({ x, y, z, up, piece, t });
  }
  return { p: [x, y, z], heading };
}

export function drawCircuit(spec) {
  const pieces = spec.pieces.map((p) => ({ ...p }));
  const origin = { p: [0, spec.start.y, 0], heading: 0 };
  const run = () => {
    const path = [];
    let pose = origin;
    const headings = new Map();
    for (const piece of pieces) {
      headings.set(piece, pose.heading);
      pose = drawPiece(piece, pose, path);
    }
    return { path, pose, headings };
  };
  // Both flexible stretches are straight, so the miss at the end is simple to solve exactly.
  const first = run();
  const [a, b] = pieces.filter((p) => p.flex);
  const ha = first.headings.get(a), hb = first.headings.get(b);
  const wantX = 0 - first.pose.p[0], wantZ = spec.home.len - first.pose.p[2];
  const det = Math.sin(ha) * -Math.cos(hb) - Math.sin(hb) * -Math.cos(ha);
  a.len += (wantX * -Math.cos(hb) - Math.sin(hb) * wantZ) / det;
  b.len += (Math.sin(ha) * wantZ - wantX * -Math.cos(ha)) / det;
  if (!(Math.min(a.len, b.len) >= 90 && Math.max(a.len, b.len) <= 900)) throw new Error(`${spec.id}: ${a.id} would be ${a.len.toFixed(0)}m and ${b.id} ${b.len.toFixed(0)}m`);
  const { path, pose } = run();
  drawPiece({ id: 'home', pit: [0.25, 0.8], ...spec.home, climb: spec.start.y - pose.p[1] }, pose, path);
  return path;
}

function compileTrack(spec) {
  const path = drawCircuit(spec);
  const count = path.length;
  const cum = new Float64Array(count + 1);
  for (let i = 0; i < count; i++) {
    const a = path[i], b = path[(i + 1) % count];
    cum[i + 1] = cum[i] + Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
  }
  const totalLength = cum[count];
  const ds = totalLength / SAMPLE_COUNT;

  const raw = new Array(SAMPLE_COUNT);
  for (let i = 0, j = 0; i < SAMPLE_COUNT; i++) {
    while (j < count - 1 && cum[j + 1] < i * ds) j++;
    const k = clamp((i * ds - cum[j]) / (cum[j + 1] - cum[j] || 1), 0, 1);
    const a = path[j], b = path[(j + 1) % count];
    raw[i] = { s: i * ds, x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z: lerp(a.z, b.z, k), up: a.up.map((v, q) => lerp(v, b.up[q], k)), piece: a.piece, t: a.t };
  }
  const forkAt = (r) => (r.piece.fork ? smooth(clamp(Math.min(r.t - 0.04, 0.96 - r.t) / 0.27, 0, 1)) : 0);
  const at = (i) => raw[(i + SAMPLE_COUNT) % SAMPLE_COUNT];
  const widths = smoothPeriodic(raw.map((r) => r.piece.w), 60).map((w, i) => {
    // Each branch is 17m wide once the road has split.
    const k = forkAt(raw[i]);
    return k ? lerp(w, 2 * (raw[i].piece.fork + 17), k) : w;
  });
  const tangents = raw.map((r, i) => normalize3(at(i + 1).x - at(i - 1).x, at(i + 1).y - at(i - 1).y, at(i + 1).z - at(i - 1).z));
  // Road surface direction: the pen's own up, squared off against the direction of travel
  const ups = raw.map((r, i) => {
    const [tx, ty, tz] = tangents[i];
    const d = r.up[0] * tx + r.up[1] * ty + r.up[2] * tz;
    return normalize3(r.up[0] - d * tx, r.up[1] - d * ty, r.up[2] - d * tz);
  });
  const curvatures = smoothPeriodic(raw.map((r, i) => {
    const p = tangents[(i - 1 + SAMPLE_COUNT) % SAMPLE_COUNT], q = tangents[(i + 1) % SAMPLE_COUNT];
    const b = cross3(...tangents[i], ...ups[i]);
    return ((q[0] - p[0]) * b[0] + (q[1] - p[1]) * b[1] + (q[2] - p[2]) * b[2]) / (2 * ds);
  }), 8);
  const banks = smoothPeriodic(raw.map((r, i) => clamp(curvatures[i] * 42 + Math.sign(curvatures[i]) * (r.piece.bank || 0), -0.6, 0.6)), 24);

  const sections = [];
  const samples = raw.map((r, i) => {
    const { piece } = r;
    if (sections.at(-1)?.id !== piece.id) sections.push({ id: piece.id, name: piece.name, s0: r.s, s1: totalLength });
    if (sections.length > 1) sections.at(-2).s1 = sections.at(-1).s0;
    const [tx, ty, tz] = tangents[i];
    const [nx, ny, nz] = rotate(ups[i], tangents[i], banks[i]);
    const [bx, by, bz] = cross3(tx, ty, tz, nx, ny, nz);
    return {
      s: r.s, x: r.x, y: r.y, z: r.z, tx, ty, tz, nx, ny, nz, bx, by, bz,
      bank: banks[i],
      width: widths[i],
      rails: !piece.open && !piece.gap,
      curvature: curvatures[i],
      pit: Boolean(piece.pit && r.t >= piece.pit[0] && r.t <= piece.pit[1]),
      ramp: piece.ramp || 0,
      gap: Boolean(piece.gap),
      tunnel: Boolean(piece.tunnel),
      bridge: Boolean(piece.bridge),
      fork: (piece.fork || 0) * forkAt(r),
      rise: piece.rise ? piece.rise * smooth(clamp(Math.min(r.t - 0.14, 0.86 - r.t) / 0.24, 0, 1)) : 0,
      section: piece.id,
    };
  });

  /** Distance round the lap of a point part of the way (0 to 1) along a named stretch. */
  function place(id, k = 0) {
    const sec = sections.find((q) => q.id === id);
    if (!sec) throw new Error(`${spec.id} has no stretch called ${id}`);
    return sec.s0 + (sec.s1 - sec.s0) * k;
  }
  const boostPads = spec.pieces.flatMap((p) => (p.pads || []).map(([k, d]) => ({ s: place(p.id, k), d, width: 5, len: 17 })));

  function wrapS(s) {
    const m = s % totalLength;
    return m < 0 ? m + totalLength : m;
  }

  function sampleAt(s) {
    const ws = wrapS(s);
    const fIdx = ws / ds;
    const i0 = Math.floor(fIdx) % SAMPLE_COUNT;
    const i1 = (i0 + 1) % SAMPLE_COUNT;
    const a = fIdx - Math.floor(fIdx);
    const s0 = samples[i0];
    const s1 = samples[i1];

    const [tx, ty, tz] = normalize3(
      lerp(s0.tx, s1.tx, a),
      lerp(s0.ty, s1.ty, a),
      lerp(s0.tz, s1.tz, a),
    );
    // Re-orthonormalize n against t, then b = t x n
    const nxMix = lerp(s0.nx, s1.nx, a);
    const nyMix = lerp(s0.ny, s1.ny, a);
    const nzMix = lerp(s0.nz, s1.nz, a);
    const nDotT = nxMix * tx + nyMix * ty + nzMix * tz;
    const [nx, ny, nz] = normalize3(
      nxMix - nDotT * tx,
      nyMix - nDotT * ty,
      nzMix - nDotT * tz,
    );
    const [bx, by, bz] = normalize3(...cross3(tx, ty, tz, nx, ny, nz));
    const nearest = a < 0.5 ? s0 : s1;

    return {
      s: ws,
      x: lerp(s0.x, s1.x, a),
      y: lerp(s0.y, s1.y, a),
      z: lerp(s0.z, s1.z, a),
      tx, ty, tz,
      nx, ny, nz,
      bx, by, bz,
      bank: lerp(s0.bank, s1.bank, a),
      width: lerp(s0.width, s1.width, a),
      rails: nearest.rails,
      curvature: lerp(s0.curvature, s1.curvature, a),
      pit: nearest.pit,
      ramp: lerp(s0.ramp, s1.ramp, a),
      gap: nearest.gap,
      tunnel: nearest.tunnel,
      bridge: nearest.bridge,
      fork: lerp(s0.fork, s1.fork, a),
      rise: lerp(s0.rise, s1.rise, a),
      section: nearest.section,
    };
  }

  function projectWorld(x, y, z, hintS) {
    let bestIdx = 0;
    let bestDistSq = Infinity;

    if (typeof hintS === 'number' && Number.isFinite(hintS)) {
      const center = Math.floor(wrapS(hintS) / ds) % SAMPLE_COUNT;
      const win = 48;
      for (let off = -win; off <= win; off++) {
        const idx = (center + off + SAMPLE_COUNT) % SAMPLE_COUNT;
        const p = samples[idx];
        const dx = x - p.x;
        const dy = y - p.y;
        const dz = z - p.z;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < bestDistSq) {
          bestDistSq = d2;
          bestIdx = idx;
        }
      }
    }

    if (bestDistSq > 45 * 45) {
      bestDistSq = Infinity;
      for (let i = 0; i < SAMPLE_COUNT; i++) {
        const p = samples[i];
        const dx = x - p.x;
        const dy = y - p.y;
        const dz = z - p.z;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < bestDistSq) {
          bestDistSq = d2;
          bestIdx = i;
        }
      }
    }

    const base = samples[bestIdx];
    const rx = x - base.x;
    const ry = y - base.y;
    const rz = z - base.z;
    const dsProj = clamp(rx * base.tx + ry * base.ty + rz * base.tz, -ds, ds);
    const refinedS = wrapS(base.s + dsProj);
    const frame = sampleAt(refinedS);
    const fx = x - frame.x;
    const fy = y - frame.y;
    const fz = z - frame.z;

    return {
      s: refinedS,
      d: fx * frame.bx + fy * frame.by + fz * frame.bz,
      h: fx * frame.nx + fy * frame.ny + fz * frame.nz,
      frame,
    };
  }

  return Object.freeze({
    id: spec.id,
    name: spec.name,
    subtitle: spec.subtitle,
    laps: spec.laps,
    difficulty: spec.difficulty,
    theme: Object.freeze({ ...spec.theme }),
    length: totalLength,
    sampleCount: SAMPLE_COUNT,
    ds,
    samples: Object.freeze(samples),
    boostPads: Object.freeze(boostPads),
    sections: Object.freeze(sections),
    place,
    sampleAt,
    projectWorld,
  });
}

const COMPILED_CACHE = new Map();

export function buildTrack(id) {
  const key = TRACK_SPECS[id] ? id : 'city';
  if (!COMPILED_CACHE.has(key)) {
    COMPILED_CACHE.set(key, compileTrack(TRACK_SPECS[key]));
  }
  return COMPILED_CACHE.get(key);
}

export const TRACKS = ['city', 'planet', 'space'].map((id) => {
  const spec = TRACK_SPECS[id];
  const compiled = buildTrack(id);
  return Object.freeze({
    id: spec.id,
    name: spec.name,
    subtitle: spec.subtitle,
    laps: spec.laps,
    theme: Object.freeze({ ...spec.theme }),
    lengthM: Math.round(compiled.length),
    difficulty: spec.difficulty,
  });
});
