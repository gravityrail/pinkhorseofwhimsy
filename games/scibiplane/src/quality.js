// Graphics levels. Teslas start low; the tuner then keeps the frame rate up. No three.js here.
export const TIERS = [
  { name: 'Fastest', ratio: .75, fine: 0, mid: 260, far: 0, cars: 170, clouds: 30, tex: 256, haze: 1.5, sky: false, glow: false },
  { name: 'Low', ratio: 1, fine: 60, mid: 360, far: 0, cars: 320, clouds: 55, tex: 256, haze: 1.25, sky: false, glow: false },
  { name: 'Medium', ratio: 1.25, fine: 200, mid: 760, far: 8, cars: 850, clouds: 90, tex: 512, haze: 1, sky: true, glow: true },
  { name: 'High', ratio: 2, fine: 420, mid: 1100, far: 8, cars: 1300, clouds: 130, tex: 512, haze: 1, sky: true, glow: true },
];
export function guessTier(ua = '', gpu = '') { if (/Tesla|QtCar/i.test(ua)) return /AMD|Radeon|ATI/i.test(gpu) ? 2 : 1; if (/SwiftShader|llvmpipe|Software/i.test(gpu)) return 0; if (/Android|iPhone|iPad|Mobile/i.test(ua) || /Intel|Mali|Adreno/i.test(gpu)) return 2; return 3; }
/** Steps down through resolution first, then level, when a few seconds run slow. Gives up and restores if it makes no difference. */
export class Tuner {
  constructor(tier) { this.tier = tier; this.scale = 1; this.skip = 2; this.before = 0; this.flat = 0; this.done = false; this.from = null; }
  feed(fps) {
    if (this.done || this.skip-- > 0) return false; if (fps > 50) { this.before = 0; return false; }
    if (this.before && fps < this.before * 1.06) { if (++this.flat >= 2) { Object.assign(this, this.from); this.done = true; return true; } } else { this.flat = 0; this.from = { tier: this.tier, scale: this.scale }; }
    if (this.scale > .75) this.scale = this.scale > .9 ? .85 : .7; else if (this.tier > 0) { this.tier--; this.scale = 1; } else { this.done = true; return false; } this.before = fps; this.skip = 1; return true;
  }
}
