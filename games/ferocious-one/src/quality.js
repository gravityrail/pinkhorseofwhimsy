// Graphics levels. Teslas start low; the tuner then keeps the frame rate up. No three.js here, so it can be tested.
// grass: how many blades per patch. reach: how far tall grass is drawn. art: picture size. glow: light bleeding and the finishing pass.
export const TIERS = [
  { name: 'Fastest', ratio: .7, grass: .22, reach: 26, plants: .4, flies: 60, lamps: 2, art: .5, glow: false, shadow: 1024, soft: 1, samples: 0 },
  { name: 'Low', ratio: .85, grass: .4, reach: 34, plants: .65, flies: 110, lamps: 3, art: .5, glow: false, shadow: 2048, soft: 1, samples: 0 },
  { name: 'Medium', ratio: 1.1, grass: .7, reach: 46, plants: .85, flies: 170, lamps: 4, art: 1, glow: true, shadow: 2048, soft: 4, samples: 0 },
  { name: 'High', ratio: 1.6, grass: 1, reach: 62, plants: 1, flies: 260, lamps: 6, art: 1, glow: true, shadow: 4096, soft: 4, samples: 4 },
];
export function guessTier(ua = '', gpu = '') { if (/Tesla|QtCar/i.test(ua)) return /AMD|Radeon|ATI/i.test(gpu) ? 2 : 0; if (/SwiftShader|llvmpipe|Software/i.test(gpu)) return 0; if (/Android|iPhone|iPad|Mobile/i.test(ua) || /Intel|Mali|Adreno/i.test(gpu)) return 1; return 3; }
/** Steps down through resolution first, then level, when a few seconds run slow. Gives up and restores if it makes no difference. */
export class Tuner {
  constructor(tier) { this.tier = tier; this.scale = 1; this.skip = 2; this.before = 0; this.flat = 0; this.done = false; this.from = null; }
  feed(fps) {
    if (this.done || this.skip-- > 0) return false; if (fps > 50) { this.before = 0; return false; }
    if (this.before && fps < this.before * 1.06) { if (++this.flat >= 2) { Object.assign(this, this.from); this.done = true; return true; } } else { this.flat = 0; this.from = { tier: this.tier, scale: this.scale }; }
    if (this.scale > .75) this.scale = this.scale > .9 ? .85 : .7; else if (this.tier > 0) { this.tier--; this.scale = 1; } else { this.done = true; return false; } this.before = fps; this.skip = 1; return true;
  }
}
