// Arcade kart physics and rival drivers. No three.js, so it runs in tests.
export const TOP = 33, BOOST = 47;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Kart {
  constructor(town) { this.t = town; this.r = 1.05; this.out = {}; this.reset(0, 0, 0); this.meter = 50; }
  reset(x, z, a, y) {
    const s = this.t.surface(x, z, y ?? 1e9);
    Object.assign(this, { x, z, y: s.h, a, vx: 0, vz: 0, vy: 0, speed: 0, lat: 0, steer: 0, drift: 0, charge: 0, boost: 0, air: false, airT: 0, spin: 0, shield: 0, road: true, way: -1, pitch: 0, roll: 0, events: [] });
  }
  hit(t = 1.1) { if (this.shield > 0 || this.spin > 0) return false; this.spin = t; this.vx *= .35; this.vz *= .35; this.drift = 0; this.boost = 0; return true; }
  /** input: {steer -1..1 (left +), gas 0..1, brake 0..1, drift, zoom} */
  step(dt, input) {
    const T = this.t, ev = this.events; let fx = Math.sin(this.a), fz = Math.cos(this.a);
    let f = this.vx * fx + this.vz * fz, l = this.vx * fz - this.vz * fx;
    this.spin = Math.max(0, this.spin - dt); this.shield = Math.max(0, this.shield - dt); this.boost = Math.max(0, this.boost - dt);
    const gas = this.spin ? 0 : input.gas, brake = this.spin ? 0 : input.brake, st = this.spin ? 0 : clamp(input.steer, -1, 1);
    this.steer += (st - this.steer) * Math.min(1, dt * 11);
    this.zooming = false;
    if (input.zoom && this.meter > 0 && !this.spin && gas >= 0) { this.zooming = true; this.meter = Math.max(0, this.meter - 27 * dt); this.boost = Math.max(this.boost, .12); }
    const boosting = this.boost > 0, soft = !this.road && !boosting, top = (boosting ? BOOST : soft ? TOP * .62 : TOP) * (this.help || 1); // help: catch-up in two-player races
    if (!this.air) {
      if (gas > 0 || boosting) { const g = boosting ? 1 : gas; f += (boosting ? 40 : 21) * g * Math.max(-.6, 1 - f / (top * Math.max(.3, g))) * dt; if (f > top) f -= (f - top) * 1.6 * dt; }
      else f -= Math.sign(f) * Math.min(Math.abs(f), (soft ? 11 : 5.5) * dt);
      if (brake > 0) f = f > .5 ? f - 42 * brake * dt : Math.max(-11, f - 17 * brake * dt);
      // Hills matter, gently.
      f -= clamp(this.slope || 0, -.35, .35) * 9 * dt;
      // Drift: hold the button while steering at speed; release for a mini-boost.
      if (input.drift && !this.drift && Math.abs(st) > .25 && f > 11) { this.drift = Math.sign(st); this.charge = 0; this.vy = 2.6; this.air = true; this.hop = true; ev.push('hop'); }
      if (this.drift) {
        if (!input.drift || f < 7) {
          if (this.charge > .75) { const big = this.charge > 1.7; this.boost = big ? 1.15 : .6; this.meter = Math.min(100, this.meter + (big ? 14 : 7)); ev.push(big ? 'turbo2' : 'turbo'); }
          this.drift = 0; this.charge = 0;
        } else { const c0 = this.charge; this.charge += dt * (.65 + .55 * Math.max(0, st * this.drift)); if (c0 < .75 && this.charge >= .75 || c0 < 1.7 && this.charge >= 1.7) ev.push('charge'); }
      }
    }
    const v = Math.abs(f), base = Math.min(1, v / 7) * (2.35 - 1.05 * Math.min(1, v / BOOST)) * (f < -.5 ? -1 : 1);
    const turn = this.drift ? (this.drift * 1.18 + st * .92) * Math.min(1, v / 12) : this.steer * base;
    this.a += turn * dt * (this.air && !this.hop ? .45 : 1);
    const g = this.drift ? 3.0 : soft ? 5.5 : 10.5; l *= Math.exp(-(this.air ? .6 : g) * dt);
    this.lat = l; this.speed = f;
    // Rotate the velocity with the heading but leave some slide behind.
    this.vx = fx * f + fz * l; this.vz = fz * f - fx * l;
    if (!this.air) { const keep = this.drift ? 2.4 : 9.5; fx = Math.sin(this.a); fz = Math.cos(this.a); const nf = this.vx * fx + this.vz * fz, nl = this.vx * fz - this.vz * fx, sp = Math.hypot(nf, nl), k = Math.exp(-keep * dt), L = nl * k, F = Math.sign(nf || 1) * Math.sqrt(Math.max(0, sp * sp - L * L)); this.vx = fx * F + fz * L; this.vz = fz * F - fx * L; }
    this.x += this.vx * dt; this.z += this.vz * dt;
    // City limits: a soft turn-back.
    const m = 40; this.edge = false;
    for (const [k, vk, a, b] of [['x', 'vx', T.x0 + m, T.x1 - m], ['z', 'vz', T.z0 + m, T.z1 - m]]) { if (this[k] < a) { this[k] = a; this[vk] = Math.abs(this[vk]) * .5; this.edge = true; } if (this[k] > b) { this[k] = b; this[vk] = -Math.abs(this[vk]) * .5; this.edge = true; } }
    const h = T.collide(this, this.r, this.y);
    if (h) { const vn = this.vx * h.nx + this.vz * h.nz; if (vn < 0) { const keep = vn < -9 ? .82 : .965; this.vx = (this.vx - h.nx * vn * 1.32) * keep; this.vz = (this.vz - h.nz * vn * 1.32) * keep; if (vn < -5) { ev.push('bump'); this.impact = Math.min(1, -vn / 25); if (vn < -13) { this.drift = 0; this.charge = 0; } } } }
    // Vertical.
    const s = T.surface(this.x, this.z, this.y + .5, this.out), was = this.y; this.road = s.road; if (s.way >= 0) this.way = s.way; this.deck = s.deck;
    if (this.air) {
      this.vy -= 24 * dt; this.y += this.vy * dt; this.airT += dt;
      if (this.y <= s.h) { this.y = s.h; this.air = false; if (!this.hop && this.airT > .35) { ev.push('land'); if (this.airT > .75) { this.meter = Math.min(100, this.meter + 12); ev.push('bigair'); } } this.lastAir = this.airT; this.airT = 0; this.hop = false; this.vy = 0; }
    } else {
      const rate = (s.h - was) / dt, fall = this.y + this.vy * dt - 12 * dt * dt - s.h;
      if (fall > (this.vy > 3.6 ? .02 : .30)) { this.air = true; this.airT = 0; this.y = Math.max(s.h, was + this.vy * dt); if (this.vy > 5) ev.push('jump'); }
      else { this.y = s.h; this.vy += (clamp(rate, -14, 12) - this.vy) * Math.min(1, dt * 22); }
    }
    // Orientation from the ground under each axle.
    fx = Math.sin(this.a); fz = Math.cos(this.a); const q = (dx, dz) => { const h = T.surface(this.x + dx, this.z + dz, this.y + .5, {}).h; return Math.abs(h - this.y) > .75 ? this.y : h; };
    const hf = q(fx, fz), hb = q(-fx, -fz), hl = q(fz * .7, -fx * .7), hr = q(-fz * .7, fx * .7); this.slope = this.air ? 0 : (hf - hb) / 2;
    const k = Math.min(1, dt * (this.air ? 2 : 12)); this.pitch += ((this.air ? clamp(-this.vy * .03, -.25, .3) : -Math.atan2(clamp(hf - hb, -1.6, 1.6), 2)) - this.pitch) * k; this.roll += ((this.air ? 0 : Math.atan2(clamp(hl - hr, -1, 1), 1.4)) - this.roll) * k;
  }
}

/** Speed profile for a closed path: how fast each point can be taken. */
export function speedProfile(P, latG = 24, top = TOP) {
  const n = P.length, v = P.map((p, i) => {
    const a = P[(i + n - 2) % n], b = P[(i + 2) % n], h1 = Math.atan2(p.x - a.x, p.z - a.z), h2 = Math.atan2(b.x - p.x, b.z - p.z);
    let d = Math.abs(h2 - h1); if (d > Math.PI) d = 2 * Math.PI - d; const k = d / (Math.hypot(b.x - p.x, b.z - p.z) || 1); return Math.min(top, Math.max(9, Math.sqrt(latG / Math.max(k, 1e-4))));
  });
  for (let r = 0; r < 2; r++) for (let i = n - 1; i >= 0; i--) { const j = (i + 1) % n, l = Math.hypot(P[j].x - P[i].x, P[j].z - P[i].z); v[i] = Math.min(v[i], Math.sqrt(v[j] ** 2 + 2 * 20 * l)); }
  return v;
}

export class Rival {
  constructor(town, path, prof, id, slot, skill) { Object.assign(this, { t: town, P: path, V: prof, id, skill, s: 0, lap: 0, lane: slot, want: slot, v: 0, spin: 0, boost: 0, item: 0, shield: 0, x: 0, z: 0, y: 0, a: 0, steer: 0, think: Math.random() * 3, wob: Math.random() * 9 }); this.n = path.length; }
  get prog() { return this.lap * this.n + this.s; }
  at(s, lane = 0) { const n = this.n, i = Math.floor(s), t = s - i, a = this.P[((i % n) + n) % n], b = this.P[(((i + 1) % n) + n) % n], c = this.P[(((i + 2) % n) + n) % n], l = Math.hypot(b.x - a.x, b.z - a.z) || 1, h1 = Math.atan2(b.x - a.x, b.z - a.z), h2 = Math.atan2(c.x - b.x, c.z - b.z); let d = h2 - h1; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; const h = h1 + d * t; return { x: a.x + (b.x - a.x) * t + Math.cos(h) * lane, z: a.z + (b.z - a.z) * t - Math.sin(h) * lane, y: a.y + (b.y - a.y) * t, h, l, bend: d }; }
  hit(t = 1.3) { if (this.spin > 0 || this.shield > 0) return false; this.spin = t; return true; }
  step(dt, player, go) {
    this.spin = Math.max(0, this.spin - dt); this.boost = Math.max(0, this.boost - dt); this.shield = Math.max(0, this.shield - dt); this.think -= dt;
    const gap = (this.prog - player) * 4, band = clamp(1 - gap / 900, .84, 1.13); // rubber band, metres ahead of the player
    let target = go ? this.V[Math.floor(this.s) % this.n] * this.skill * band : 0; if (this.boost > 0) target = Math.max(target, 40); if (this.spin > 0) target = 3;
    this.v += clamp(target - this.v, -40 * dt, 17 * dt);
    const p = this.at(this.s); this.s += this.v * dt / p.l; if (this.s >= this.n) { this.s -= this.n; this.lap++; } if (this.s < 0) { this.s += this.n; this.lap--; }
    if (this.think <= 0) { this.think = 1.5 + Math.random() * 3; this.want = (Math.random() - .5) * 5; }
    this.lane += clamp(this.want - this.lane, -2.2 * dt, 2.2 * dt);
    const q = this.at(this.s, this.lane), y = this.t.surface(q.x, q.z, q.y + 1.6, {}).h; let d = q.h - this.a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    this.x = q.x; this.z = q.z; this.y += (y - this.y) * Math.min(1, dt * 14); if (Math.abs(y - this.y) > 3) this.y = y; this.steer += (clamp(d * 4 + q.bend * 2.5, -1, 1) - this.steer) * Math.min(1, dt * 8); this.a += d * Math.min(1, dt * 9); this.speed = this.v;
  }
}
