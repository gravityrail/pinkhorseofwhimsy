// Graphics tiers and the automatic tuner. No three.js, so it runs in tests.
export const TIERS = [
  { name: 'Fastest', ratio: .62, shadow: 0, reach: .34, near: 60, fur: 12 },
  { name: 'Low', ratio: .8, shadow: 0, reach: .5, near: 80, fur: 14 },
  { name: 'Medium', ratio: 1, shadow: 1024, reach: .8, near: 110, fur: 18 },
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
/** Steps down while the frame rate is poor. If a step does not help, the browser is capping the rate, so it steps back and stops. */
export class Tuner {
  constructor(tier, goal = 40) { this.tier = tier; this.goal = goal; this.skip = 1; this.before = 0; this.done = false; }
  /** Feed the average fps of each window; returns the new tier, or null for no change. */
  feed(fps) {
    if (this.done) return null; if (this.skip-- > 0) return null;
    if (this.before && fps < this.before * 1.08) { this.done = true; return ++this.tier; }
    if (fps >= this.goal || this.tier === 0) { this.before = 0; return null; }
    this.before = fps; this.skip = 1; return --this.tier;
  }
}
