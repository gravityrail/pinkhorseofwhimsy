// A player made of simple rules, used by the tests to play the real game with the same buttons a person has.
import { createSim } from '../src/sim.js';
import yard from '../src/yard.js';
export const none = () => ({ mx: 0, my: 0, yaw: 0, pitch: 0, jump: false, run: false, stalk: false, swipe: false, pounce: false, sight: false });
export class Bot {
  constructor(seed = 7) { this.sim = createSim(yard, seed); this.i = none(); this.log = []; this.time = 0; }
  get p() { return this.sim.p; }
  put(x, y, z, yaw = 0) { Object.assign(this.p, { x, y, z, vx: 0, vy: 0, vz: 0, climbing: null, pouncing: 0 }); this.i.yaw = yaw; return this; }
  step() { this.sim.step(1 / 60, this.i); this.i.swipe = this.i.pounce = this.i.sight = false; this.time += 1 / 60; for (const e of this.sim.events.splice(0)) this.log.push(e); }
  /** Runs for some seconds, or until a condition holds. */
  run(secs, until) { for (let t = 0; t < secs; t += 1 / 60) { if (until?.()) return true; this.step(); } return !!until?.(); }
  still(secs) { this.i.mx = this.i.my = 0; this.i.run = false; return this.run(secs); }
  face(x, z) { this.i.yaw = Math.atan2(-(x - this.p.x), -(z - this.p.z)); return this; }
  far(x, z) { return Math.hypot(x - this.p.x, z - this.p.z); }
  /** Walks to a place, sidestepping when stuck. */
  walk(x, z, near = 1, secs = 25, run = true) { let stuck = 0, lx = this.p.x, lz = this.p.z, side = 1; const ok = this.run(secs, () => { if (this.far(x, z) < near) return true; this.face(x, z); this.i.my = 1; this.i.run = run; this.i.mx = stuck > 0 ? side : 0; if (stuck > 0) stuck -= 1 / 60; if (Math.floor(this.time * 2) !== Math.floor((this.time - 1 / 60) * 2)) { if (Math.hypot(this.p.x - lx, this.p.z - lz) < .8) { stuck = 1.2; side = -side; } lx = this.p.x; lz = this.p.z; } return false; }); this.i.my = this.i.mx = 0; return ok; }
  tap(k) { this.i[k] = true; this.step(); }
  swipes(n) { for (let k = 0; k < n; k++) { this.tap('swipe'); this.run(.5); } }
  /** Hold jump, push forward, let go. */
  leap(hold = .8) { this.i.my = 0; this.i.jump = true; this.run(hold); this.i.my = 1; this.i.jump = false; this.step(); this.run(3, () => this.p.grounded || this.p.climbing); this.i.my = 0; }
  has(type) { return this.log.some(e => e.type === type); }
  at() { const p = this.p; return `${p.x.toFixed(1)},${p.y.toFixed(1)},${p.z.toFixed(1)} floor=${p.floor} climbing=${!!p.climbing} lives=${p.lives}`; }
}
