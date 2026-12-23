// Pure 3D closed-loop spline track definitions and arc-length sampling.
// Zero external dependencies (no Three.js imports) — runnable directly in Node.

export const SAMPLE_COUNT = 1024;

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

function catmullRom(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return 0.5 * (
    (2 * p1) +
    (-p0 + p2) * t +
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
    (-p0 + 3 * p1 - 3 * p2 + p3) * t3
  );
}

function evalClosedSpline(pts, u) {
  const n = pts.length;
  const wrapped = ((u % 1) + 1) % 1;
  const scaled = wrapped * n;
  const i1 = Math.floor(scaled) % n;
  const t = scaled - Math.floor(scaled);
  const i0 = (i1 - 1 + n) % n;
  const i2 = (i1 + 1) % n;
  const i3 = (i1 + 2) % n;

  const p0 = pts[i0];
  const p1 = pts[i1];
  const p2 = pts[i2];
  const p3 = pts[i3];

  return {
    x: catmullRom(p0.x, p1.x, p2.x, p3.x, t),
    y: catmullRom(p0.y, p1.y, p2.y, p3.y, t),
    z: catmullRom(p0.z, p1.z, p2.z, p3.z, t),
    width: catmullRom(p0.width, p1.width, p2.width, p3.width, t),
    bank: catmullRom(p0.bank || 0, p1.bank || 0, p2.bank || 0, p3.bank || 0, t),
  };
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

const TRACK_SPECS = {
  city: {
    id: 'city',
    name: 'Neon Metropolis',
    subtitle: 'Cyber Highway Circuit',
    laps: 3,
    difficulty: 'Circuit I',
    theme: {
      skyTop: '#06071a',
      skyBot: '#1b1145',
      accent: '#00e5ff',
      accent2: '#ff2a85',
      roadColor: '#161b2e',
    },
    // Sweeping elevated urban circuit (~2500m), wide straight -> climbing skyline curve ->
    // S-chicane -> banked hairpin -> supersonic backstretch -> pit straight.
    points: [
      { x: 0,    y: 4,  z: 180,  width: 30, bank: 0 },
      { x: 0,    y: 4,  z: -60,  width: 30, bank: 0 },
      { x: 18,   y: 8,  z: -280, width: 29, bank: 0.14 },
      { x: 135,  y: 22, z: -420, width: 28, bank: 0.26 },
      { x: 320,  y: 30, z: -410, width: 28, bank: 0.22 },
      { x: 440,  y: 24, z: -260, width: 27, bank: -0.18 },
      { x: 390,  y: 16, z: -90,  width: 27, bank: -0.22 },
      { x: 490,  y: 12, z: 90,   width: 28, bank: 0.24 },
      { x: 600,  y: 18, z: 260,  width: 28, bank: 0.32 },
      { x: 490,  y: 20, z: 430,  width: 28, bank: 0.28 },
      { x: 280,  y: 12, z: 460,  width: 29, bank: 0.14 },
      { x: 110,  y: 6,  z: 420,  width: 30, bank: 0.08 },
      { x: 10,   y: 4,  z: 340,  width: 30, bank: 0.04 },
    ],
    features(u) {
      return {
        rails: true,
        pit: u >= 0.87 && u <= 0.935,
        ramp: 0,
        gap: false,
      };
    },
    boostPadSpecs: [
      { u: 0.05, d: 0, width: 4.8, len: 16 },
      { u: 0.21, d: -4.5, width: 4.5, len: 16 },
      { u: 0.38, d: 4.0, width: 4.5, len: 16 },
      { u: 0.54, d: -3.5, width: 4.5, len: 16 },
      { u: 0.72, d: 3.5, width: 4.8, len: 18 },
      { u: 0.83, d: 0, width: 4.8, len: 18 },
    ],
  },

  planet: {
    id: 'planet',
    name: 'Crimson Mesa',
    subtitle: 'Twin-Sun Canyon Frontier',
    laps: 3,
    difficulty: 'Circuit II',
    theme: {
      skyTop: '#1d0714',
      skyBot: '#c94c24',
      accent: '#ff9e2c',
      accent2: '#2cf6b3',
      roadColor: '#36211e',
    },
    // Canyon climbs, sweeping desert curves, high mesa run -> launch ramp + chasm gap -> landing deck -> pit straight.
    points: [
      { x: 0,    y: 10, z: 220,  width: 31, bank: 0 },
      { x: 0,    y: 10, z: -40,  width: 31, bank: 0 },
      { x: -60,  y: 22, z: -270, width: 29, bank: -0.22 },
      { x: -240, y: 36, z: -380, width: 28, bank: -0.28 },
      { x: -440, y: 32, z: -270, width: 28, bank: -0.20 },
      { x: -490, y: 20, z: -60,  width: 29, bank: 0.18 },
      { x: -370, y: 28, z: 120,  width: 30, bank: 0.08 },
      // Straight canyon approach toward jump ramp & chasm gap (collinear sightline!)
      { x: -255, y: 34, z: 245,  width: 30, bank: 0 },
      { x: -165, y: 32, z: 335,  width: 32, bank: 0 },
      { x: -75,  y: 27, z: 425,  width: 34, bank: 0 },
      // Landing curve & return canyon straight
      { x: 45,   y: 18, z: 485,  width: 32, bank: -0.22 },
      { x: 130,  y: 12, z: 410,  width: 30, bank: -0.18 },
      { x: 65,   y: 10, z: 320,  width: 31, bank: -0.06 },
    ],
    features(u) {
      // Ramp lip right before chasm gap; landing deck wider & slightly lower.
      const onRamp = u >= 0.532 && u < 0.556;
      const onGap = u >= 0.556 && u <= 0.584; // ~65m chasm gap
      return {
        rails: !onGap,
        pit: u >= 0.87 && u <= 0.935,
        ramp: onRamp ? 0.16 : 0,
        gap: onGap,
      };
    },
    boostPadSpecs: [
      { u: 0.06, d: 0, width: 4.8, len: 16 },
      { u: 0.22, d: 4.0, width: 4.5, len: 16 },
      { u: 0.39, d: -4.0, width: 4.5, len: 16 },
      { u: 0.52, d: 0, width: 5.5, len: 18 }, // pre-jump booster!
      { u: 0.63, d: 0, width: 5.0, len: 16 }, // landing runout pad
      { u: 0.81, d: -3.0, width: 4.8, len: 16 },
    ],
  },

  space: {
    id: 'space',
    name: 'Rainbow Orbital',
    subtitle: 'Orbital Ring Station',
    laps: 3,
    difficulty: 'Circuit III',
    theme: {
      skyTop: '#030414',
      skyBot: '#12184a',
      accent: '#ff4fa3',
      accent2: '#40f9ff',
      roadColor: '#1a1540',
    },
    // Dramatic 3D orbital rollercoaster with high climbs, deep dips, banked curves,
    // and iconic zero-guardrail Rainbow Road stretches.
    points: [
      { x: 0,    y: 0,   z: 200,  width: 30, bank: 0 },
      { x: 0,    y: 6,   z: -60,  width: 29, bank: 0 },
      { x: 95,   y: 34,  z: -290, width: 28, bank: 0.28 },
      { x: 310,  y: 54,  z: -390, width: 27, bank: 0.36 },
      { x: 520,  y: 36,  z: -250, width: 27, bank: 0.28 },
      { x: 535,  y: 4,   z: -20,  width: 28, bank: -0.22 },
      { x: 380,  y: -22, z: 160,  width: 28, bank: -0.34 },
      { x: 420,  y: -14, z: 370,  width: 27, bank: 0.30 },
      { x: 260,  y: 22,  z: 500,  width: 27, bank: 0.34 },
      { x: 50,   y: 30,  z: 465,  width: 28, bank: 0.22 },
      { x: -75,  y: 12,  z: 365,  width: 29, bank: 0.14 },
      { x: -25,  y: 2,   z: 285,  width: 30, bank: 0.04 },
    ],
    features(u) {
      // Two dramatic rail-less Rainbow Road stretches (~42% of circuit).
      const railLess1 = u >= 0.22 && u <= 0.46;
      const railLess2 = u >= 0.60 && u <= 0.78;
      return {
        rails: !(railLess1 || railLess2),
        pit: u >= 0.87 && u <= 0.94,
        ramp: 0,
        gap: false,
      };
    },
    boostPadSpecs: [
      { u: 0.05, d: 0, width: 4.8, len: 16 },
      { u: 0.18, d: -4.0, width: 4.5, len: 16 },
      { u: 0.34, d: 0, width: 4.8, len: 16 },
      { u: 0.50, d: 4.0, width: 4.5, len: 16 },
      { u: 0.67, d: 0, width: 4.8, len: 16 },
      { u: 0.79, d: -3.5, width: 4.5, len: 16 },
      { u: 0.85, d: 0, width: 4.8, len: 16 },
    ],
  },
};

function compileTrack(spec) {
  const denseCount = 4096;
  const dense = new Array(denseCount);
  const cumLen = new Float64Array(denseCount + 1);

  for (let i = 0; i < denseCount; i++) {
    dense[i] = evalClosedSpline(spec.points, i / denseCount);
  }
  cumLen[0] = 0;
  for (let i = 0; i < denseCount; i++) {
    const a = dense[i];
    const b = dense[(i + 1) % denseCount];
    cumLen[i + 1] = cumLen[i] + Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
  }

  const totalLength = cumLen[denseCount];
  const ds = totalLength / SAMPLE_COUNT;

  // Resample at uniform arc length
  const rawSamples = new Array(SAMPLE_COUNT);
  let denseIdx = 0;
  for (let i = 0; i < SAMPLE_COUNT; i++) {
    const targetS = i * ds;
    while (denseIdx < denseCount - 1 && cumLen[denseIdx + 1] < targetS) {
      denseIdx++;
    }
    const s0 = cumLen[denseIdx];
    const s1 = cumLen[denseIdx + 1];
    const span = s1 - s0 || 1e-6;
    const alpha = clamp((targetS - s0) / span, 0, 1);
    const p0 = dense[denseIdx];
    const p1 = dense[(denseIdx + 1) % denseCount];
    const uApprox = (denseIdx + alpha) / denseCount;

    rawSamples[i] = {
      s: targetS,
      u: uApprox,
      x: lerp(p0.x, p1.x, alpha),
      y: lerp(p0.y, p1.y, alpha),
      z: lerp(p0.z, p1.z, alpha),
      width: lerp(p0.width, p1.width, alpha),
      baseBank: lerp(p0.bank, p1.bank, alpha),
    };
  }

  // Compute smooth tangents and unbanked world-up stabilized frames
  const tangents = new Array(SAMPLE_COUNT);
  const b0s = new Array(SAMPLE_COUNT);
  const n0s = new Array(SAMPLE_COUNT);

  for (let i = 0; i < SAMPLE_COUNT; i++) {
    const prev = rawSamples[(i - 1 + SAMPLE_COUNT) % SAMPLE_COUNT];
    const next = rawSamples[(i + 1) % SAMPLE_COUNT];
    const [tx, ty, tz] = normalize3(next.x - prev.x, next.y - prev.y, next.z - prev.z);
    tangents[i] = [tx, ty, tz];

    // World up (0, 1, 0) projected orthogonal to tangent -> seamless closed-loop parallel frame
    const dotUp = ty; // dot((0,1,0), t)
    const [nx0, ny0, nz0] = normalize3(-dotUp * tx, 1 - dotUp * ty, -dotUp * tz);
    const [bx0, by0, bz0] = normalize3(...cross3(tx, ty, tz, nx0, ny0, nz0));
    n0s[i] = [nx0, ny0, nz0];
    b0s[i] = [bx0, by0, bz0];
  }

  // Compute curvature and smooth bank angle
  const curvaturesRaw = new Array(SAMPLE_COUNT);
  const banksRaw = new Array(SAMPLE_COUNT);
  for (let i = 0; i < SAMPLE_COUNT; i++) {
    const tPrev = tangents[(i - 1 + SAMPLE_COUNT) % SAMPLE_COUNT];
    const tNext = tangents[(i + 1) % SAMPLE_COUNT];
    const dtx = (tNext[0] - tPrev[0]) / (2 * ds);
    const dty = (tNext[1] - tPrev[1]) / (2 * ds);
    const dtz = (tNext[2] - tPrev[2]) / (2 * ds);
    const [bx0, by0, bz0] = b0s[i];
    const curv = dtx * bx0 + dty * by0 + dtz * bz0;
    curvaturesRaw[i] = curv;
    banksRaw[i] = clamp(rawSamples[i].baseBank + curv * 18, -0.52, 0.52);
  }

  const curvatures = smoothPeriodic(curvaturesRaw, 6);
  const banks = smoothPeriodic(banksRaw, 8);

  const samples = new Array(SAMPLE_COUNT);
  for (let i = 0; i < SAMPLE_COUNT; i++) {
    const r = rawSamples[i];
    const [tx, ty, tz] = tangents[i];
    const [nx0, ny0, nz0] = n0s[i];
    const [bx0, by0, bz0] = b0s[i];
    const bank = banks[i];
    const cb = Math.cos(bank);
    const sb = Math.sin(bank);

    // Rotate around +t so t x n = b remains right-handed
    const [nx, ny, nz] = normalize3(
      nx0 * cb + bx0 * sb,
      ny0 * cb + by0 * sb,
      nz0 * cb + bz0 * sb,
    );
    const [bx, by, bz] = normalize3(...cross3(tx, ty, tz, nx, ny, nz));

    const sNorm = r.s / totalLength;
    const feat = spec.features(sNorm);
    samples[i] = {
      s: r.s,
      x: r.x,
      y: r.y,
      z: r.z,
      tx, ty, tz,
      nx, ny, nz,
      bx, by, bz,
      bank,
      width: r.width,
      rails: Boolean(feat.rails),
      curvature: curvatures[i],
      pit: Boolean(feat.pit),
      ramp: feat.ramp || 0,
      gap: Boolean(feat.gap),
    };
  }

  const boostPads = spec.boostPadSpecs.map((bp) => ({
    s: ((bp.u % 1) + 1) % 1 * totalLength,
    d: bp.d,
    width: bp.width,
    len: bp.len,
  }));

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
