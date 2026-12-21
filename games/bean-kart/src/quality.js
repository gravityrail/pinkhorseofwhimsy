// Graphics tiers and the automatic tuner. fur is the number of layers; 1 means a smooth coat, which leaves
// slower machines enough time for full resolution and all the effects. No three.js, so it runs in tests.
export const TIERS = [
  { name: 'Fastest', ratio: .75, shadow: 0, reach: .34, near: 60, fur: 1 },
  { name: 'Low', ratio: 1, shadow: 0, reach: .5, near: 80, fur: 1 },
  { name: 'Medium', ratio: 1, shadow: 1024, reach: .8, near: 110, fur: 14 },
  { name: 'High', ratio: 2, shadow: 2048, reach: 1, near: 130, fur: 24 },
];
/** First guess from the browser. Model Ys have either an Intel (older) or AMD Ryzen (newer) screen computer. */
export function guessTier(ua = '', gpu = '') {
  if (/Tesla|QtCar/i.test(ua)) return /AMD|Radeon|ATI/i.test(gpu) ? 2 : 1;
  if (/SwiftShader|llvmpipe|Software/i.test(gpu)) return 0;
  if (/Android|iPhone|iPad|Mobile/i.test(ua) || /Intel|Mali|Adreno/i.test(gpu)) return 2;
  return 3;
}
/** Two views cost about twice as much, so slower machines start one step down. */
export const forPlayers = (tier, n) => n > 1 && tier < 3 ? Math.max(0, tier - 1) : tier;
const SCALES = [1, .85, .72];
/**
 * Keeps the game smooth. It first draws at a slightly lower resolution, aiming for a full 60 frames a second, and only
 * drops to a lower tier if the game is still choppy. If two steps in a row do not help, the browser is capping the
 * rate, so it puts everything back and stops.
 */
export class Tuner {
  constructor(tier, scale = 1) { this.tier = tier; this.scale = SCALES.includes(scale) ? scale : 1; this.skip = 1; this.before = 0; this.flat = 0; this.from = null; this.done = false; }
  /** Feed the average fps of each window. Returns true when the tier or scale has changed. */
  feed(fps) {
    if (this.done || this.skip-- > 0) return false;
    if (this.before && fps < this.before * 1.06) { if (++this.flat >= 2) { Object.assign(this, this.from); return this.done = true; } } else { this.flat = 0; this.from = null; }
    const k = SCALES.indexOf(this.scale), lowest = k === SCALES.length - 1; this.before = 0;
    if (fps >= (lowest ? 40 : 55) || (lowest && this.tier === 0)) { this.flat = 0; this.from = null; return false; }
    this.from ||= { tier: this.tier, scale: this.scale }; this.before = fps; this.skip = 1;
    if (lowest) { this.tier--; this.scale = SCALES[1]; } else this.scale = SCALES[k + 1]; return true;
  }
}
