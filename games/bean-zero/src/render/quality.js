// Graphics quality tiers and adaptive FPS/DPR tuner (no Three.js dependency).

export const TIERS = [
  {
    id: 0,
    name: 'Low',
    ratio: 0.75,
    dprMax: 1.0,
    shadow: 0,
    particles: 0.35,
    starCount: 900,
    buildingCount: 90,
    rockCount: 60,
    lowDetail: true,
    speedLines: false,
    antialias: false,
  },
  {
    id: 1,
    name: 'Medium',
    ratio: 1.0,
    dprMax: 1.4,
    shadow: 0,
    particles: 0.65,
    starCount: 1600,
    buildingCount: 145,
    rockCount: 95,
    lowDetail: false,
    speedLines: true,
    antialias: true,
  },
  {
    id: 2,
    name: 'High',
    ratio: 1.0,
    dprMax: 1.85,
    shadow: 1024,
    particles: 0.88,
    starCount: 2500,
    buildingCount: 200,
    rockCount: 135,
    lowDetail: false,
    speedLines: true,
    antialias: true,
  },
  {
    id: 3,
    name: 'Ultra',
    ratio: 1.0,
    dprMax: 2.0,
    shadow: 2048,
    particles: 1.0,
    starCount: 3200,
    buildingCount: 260,
    rockCount: 175,
    lowDetail: false,
    speedLines: true,
    antialias: true,
  },
];

/**
 * Heuristically picks initial graphics tier from browser UA and WebGL renderer string.
 * 0: Low / Tesla Intel / software, 1: Medium / Mobile, 2: High / Desktop, 3: Ultra
 */
export function guessTier(ua = '', gpu = '') {
  if (/SwiftShader|llvmpipe|Software/i.test(gpu)) return 0;
  if (/Tesla|QtCar/i.test(ua)) return /AMD|Radeon|ATI/i.test(gpu) ? 2 : 0;
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua) || /Mali|Adreno|PowerVR/i.test(gpu)) return 1;
  if (/Intel/i.test(gpu) && !/Iris|Arc/i.test(gpu)) return 1;
  if (/Apple M|RTX|Radeon RX|GeForce|Arc/i.test(gpu)) return 3;
  return 2;
}

/**
 * Scales down one tier for 2-player split-screen to preserve 60fps.
 */
export function forPlayers(tier, playerCount = 1) {
  const t = Math.max(0, Math.min(TIERS.length - 1, tier | 0));
  if (playerCount > 1) return Math.max(0, t - 1);
  return t;
}

const SCALES = [1.0, 0.85, 0.72];

/**
 * Adaptive performance tuner.
 * Monitors FPS over 1.5s windows; scales DPR before stepping down quality tier.
 * If two consecutive downgrades do not improve FPS (e.g. display refresh cap), restores and stops.
 */
export class Tuner {
  constructor(tier = 2, scale = 1.0) {
    this.tier = Math.max(0, Math.min(TIERS.length - 1, tier | 0));
    this.scale = SCALES.includes(scale) ? scale : 1.0;
    this.skip = 1;
    this.before = 0;
    this.flat = 0;
    this.from = null;
    this.done = false;
    this._accumTime = 0;
    this._accumFrames = 0;
  }

  /**
   * Accumulate frame delta time (seconds). Evaluates every 1.5s window.
   * Returns true if tier or scale changed.
   */
  record(dt) {
    if (this.done || dt <= 0 || dt > 0.5) return false;
    this._accumTime += dt;
    this._accumFrames += 1;
    if (this._accumTime < 1.5) return false;
    const fps = this._accumFrames / this._accumTime;
    this._accumTime = 0;
    this._accumFrames = 0;
    return this.feed(fps);
  }

  /**
   * Feed measured average FPS for a 1.5s window.
   * Returns true when tier or scale changes.
   */
  feed(fps) {
    if (this.done || this.skip-- > 0) return false;
    if (this.before && fps < this.before * 1.06) {
      if (++this.flat >= 2) {
        if (this.from) {
          this.tier = this.from.tier;
          this.scale = this.from.scale;
        }
        this.done = true;
        return true;
      }
    } else {
      this.flat = 0;
      this.from = null;
    }

    const k = SCALES.indexOf(this.scale);
    const lowestScale = k === SCALES.length - 1;
    this.before = 0;

    const targetFps = lowestScale ? 42 : 54;
    if (fps >= targetFps || (lowestScale && this.tier === 0)) {
      this.flat = 0;
      this.from = null;
      return false;
    }

    this.from ||= { tier: this.tier, scale: this.scale };
    this.before = fps;
    this.skip = 1;

    if (lowestScale) {
      this.tier = Math.max(0, this.tier - 1);
      this.scale = SCALES[1];
    } else {
      this.scale = SCALES[Math.min(SCALES.length - 1, k + 1)];
    }
    return true;
  }

  effectivePixelRatio(deviceDpr = 1) {
    const cfg = TIERS[this.tier] || TIERS[2];
    return Math.max(0.65, Math.min(deviceDpr || 1, cfg.dprMax) * cfg.ratio * this.scale);
  }
}
