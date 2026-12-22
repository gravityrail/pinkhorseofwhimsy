// The rules. Nothing here draws or makes a sound: it reports what happens through emit(kind, data),
// so whole missions can be flown in tests. The ship flies towards -z.
import { WAVES } from './data.js';
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const REACH = { x: 6.4, lo: -4, hi: 3.4 }, SHIP_Z = 3, HOLD = -27;
export const STATS = { // hp, size, speed, bump damage, score, seconds spent in formation
  fighter: [3, 1.5, 40, 14, 300, 5.5], interceptor: [2, 1.3, 30, 12, 350, 0], bot: [6, 1.7, 34, 16, 450, 7], bomber: [14, 2.3, 28, 22, 900, 10], asteroid: [6, 1.9, 19, 20, 250, 0], turret: [6, 1.6, 15, 14, 500, 0],
};
const BOSS_HP = [190, 190, 220, 250], HARM = [.75, .9, 1, 1.05];
export const LOOT = ['double', 'rapid', 'bomb', 'shield'];
/** Where a ship at (x, y) is pointing: a line that spreads out from the middle of the screen. */
export const aimAt = (s, z) => { const k = (SHIP_Z - z) / (SHIP_Z - HOLD); return [s.x + s.x * 1.15 * k, s.y + (s.y * .95 + .9) * k]; };
function slot(form, i, n) {
  const r = i - (n - 1) / 2, a = i / n * 6.283;
  if (form === 'wedge') return [r * 3.4, 3 - Math.abs(r) * 1.9]; if (form === 'pincer') return [r * 3.7 + Math.sign(r) * 1.2, Math.abs(r) * 1.3 - 1.4]; if (form === 'wall') return [r * 4.1, i % 2 ? -1.6 : 2]; if (form === 'helix') return [Math.cos(a) * 7, Math.sin(a) * 3.6 + .6];
  if (form === 'escort') return r === 0 ? [0, 1.2] : [r * 3.6, 3 - Math.abs(r) * 1.1]; return i % 2 ? [0, r * 2 + .6] : [r * 3, .8];
}
/** Does the path from a to b pass within r of c? */
export function sweep(ax, ay, az, b, c, r) { const dx = b.x - ax, dy = b.y - ay, dz = b.z - az, l = dx * dx + dy * dy + dz * dz, t = l ? clamp(((c.x - ax) * dx + (c.y - ay) * dy + (c.z - az) * dz) / l, 0, 1) : 0, x = ax + dx * t - c.x, y = ay + dy * t - c.y, z = az + dz * t - c.z; return x * x + y * y + z * z <= r * r; }
export class Sim {
  constructor(level, { from = 0, emit = () => {}, random = Math.random } = {}) {
    this.level = level; this.emit = emit; this.R = random; this.plan = WAVES[level]; this.wi = from; this.t = 0; this.next = 2.4; this.phase = 'fly'; this.score = 0; this.combo = 1; this.comboT = 0; this.foes = []; this.shots = []; this.bolts = []; this.loot = []; this.snacks = []; this.gates = []; this.beams = []; this.slam = null; this.bomb = null; this.boss = null; this.waves = new Map(); this.id = 0; this.travel = 0;
    this.in = { x: 0, y: 0, fire: false, boost: false, ax: null, ay: null };
    this.ship = { x: 0, y: -1, z: SHIP_Z, vx: 0, vy: 0, hp: 100, inv: 2, roll: 0, rollDir: 1, rollCd: 0, energy: 1, boosting: false, double: 0, rapid: 0, bombs: 2, cool: 0, lock: null };
    this.stats = { foes: 0, kills: 0, snacks: 0, eaten: 0, hurt: 0, gates: 0, fired: 0, hit: 0 }; this.munch = 0; this.speed = 1;
  }
  get progress() { return this.phase === 'fly' ? this.wi / (this.plan.length + 1) : 1; }
  /** Retry from here rather than from the very start. */
  get checkpoint() { return this.phase === 'fly' ? this.wi >= 4 ? 3 : 0 : this.plan.length; }
  roll() { const s = this.ship; if (s.rollCd > 0 || this.phase === 'won' || this.phase === 'dead') return; s.roll = .62; s.rollCd = .95; s.rollDir = s.vx < -.5 || (Math.abs(s.vx) <= .5 && s.x > 0) ? -1 : 1; this.emit('roll', s); }
  useBomb() { const s = this.ship; if (this.phase === 'won' || this.phase === 'dead') return; if (this.bomb) return this.blast(); if (!s.bombs) return this.emit('empty'); s.bombs--; const [x, y] = aimAt(s, HOLD); this.bomb = { x: s.x, y: s.y, z: s.z - 2, vx: (x - s.x) / 34 * 46, vy: (y - s.y) / 34 * 46, t: 0 }; this.emit('bomb', this.bomb); }
  blast() { const b = this.bomb; this.bomb = null; this.emit('blast', b); for (const f of [...this.foes]) if (Math.hypot(f.x - b.x, f.y - b.y, f.z - b.z) < 17 + f.r) this.damage(f, f.boss ? 16 : 12); this.bolts.length = 0; }
  hurt(n, at) { const s = this.ship; if (s.inv > 0 || this.phase === 'won' || this.phase === 'dead') return false; n *= HARM[this.level]; s.hp = Math.max(0, s.hp - n); s.inv = 1; this.combo = 1; this.stats.hurt += n; this.emit('hurt', { at: at || s, hp: s.hp }); if (s.hp <= 0) { this.phase = 'dead'; this.emit('dead', s); } return true; }
  foe(kind, i, n, form, wave, tier = 2) {
    const [hp, r, speed, bump, pts, hold] = STATS[kind], [ax, ay] = slot(form, i, n), rock = kind === 'asteroid', k = rock ? [.5, .8, 1.25][tier] : 1, f = { id: ++this.id, kind, x: ax * (rock ? 1 : 1.8), y: rock ? ay : ay + 9, z: -125 - Math.abs(i - (n - 1) / 2) * 5, ax: clamp(ax, -9.5, 9.5), ay: clamp(ay, -4.4, 5.4), hp: rock ? [1, 2, 6][tier] : hp + (kind === 'fighter' ? this.level >> 1 : this.level * .5), r: r * k, scale: k, speed, bump, pts: pts * (rock ? tier + 1 : 1), hold: hold + i * .35, i, n, form, wave, tier, ph: i * .72, cd: 1.1 + i * .55 + this.R() * .5, mode: 'in', dx: 0, dy: 0, roll: 0, flash: 0 };
    if (rock) { f.x = f.ax * .72; f.y = f.ay * .7; f.z = -120 - i * 9; } if (kind === 'turret') { f.x = f.ax = clamp(ax * 1.25, -8.5, 8.5); f.y = f.ay = -4.7; f.z = -120 - i * 7; } this.foes.push(f); if (!rock || tier === 2) this.stats.foes++; return f;
  }
  wave() {
    const [name, form, units] = this.plan[this.wi], id = this.wi++; this.waves.set(id, { left: units.length, lost: 0 }); units.forEach((k, i) => this.foe(k, i, units.length, form, id)); this.emit('wave', { n: id + 1, name });
    // a biscuit trail that leads to a bonus gate
    const a = this.R() * 6.28, sx = Math.cos(a) * 4, sy = Math.sin(a) * 1.8 - .4, n = 6; for (let i = 0; i < n; i++) { const t = i / (n - 1); this.snacks.push({ x: sx * Math.cos(t * 2.4), y: sy + Math.sin(t * 3.1) * 1.3, z: -150 - i * 5.5 }); this.stats.snacks++; } if (id % 2) this.gates.push({ x: sx * Math.cos(2.4), y: sy, z: -150 - n * 5.5 - 5, done: 0 });
  }
  spawnBoss() { this.phase = 'boss'; const hp = BOSS_HP[this.level], r = [4.6, 4.6, 5.2, 5][this.level]; this.boss = { id: ++this.id, boss: true, kind: 'boss' + this.level, x: 0, y: 2, z: -120, hp, max: hp, r, scale: 1, ph: 0, cd: 2.6, step: 0, pts: 10000, flash: 0, rage: false, roll: 0, lunge: 0, side: 1, wave: -1 }; this.foes.push(this.boss); this.emit('boss', this.boss); }
  damage(f, n) {
    if (f.dead) return; f.hp -= n; f.flash = 1; if (f.boss && !f.rage && f.hp < f.max / 2 && f.hp > 0) { f.rage = true; this.emit('rage', f); } if (f.hp > 0) return this.emit('hit', f); f.dead = true; this.foes.splice(this.foes.indexOf(f), 1);
    const got = Math.round(f.pts * Math.floor(this.combo)); this.score += got; this.combo = Math.min(8, this.combo + .34); this.comboT = 4.5; if (!f.boss && (f.kind !== 'asteroid' || f.tier === 2)) this.stats.kills++; this.emit('boom', { f, got });
    if (f.kind === 'asteroid' && f.tier > 0) { const n2 = f.tier === 2 ? 3 : 2, w = this.waves.get(f.wave); if (w) w.left += n2; for (let i = 0; i < n2; i++) { const a = i / n2 * 6.283 + this.R(), c = this.foe('asteroid', i, n2, 'pincer', f.wave, f.tier - 1); Object.assign(c, { x: f.x + Math.cos(a) * f.r * .5, y: f.y + Math.sin(a) * f.r * .5, z: f.z, dx: Math.cos(a) * 2.6, dy: Math.sin(a) * 2, speed: f.speed * 1.1 }); } }
    if (f.boss) { this.boss = null; this.phase = 'won'; this.wonT = 0; this.bolts.length = this.beams.length = 0; this.slam = null; for (const q of [...this.foes]) this.damage(q, 99); this.emit('bossdown', f); } else this.leave(f, true);
  }
  leave(f, killed) { const w = this.waves.get(f.wave); if (!w) return; w.left--; if (!killed) w.lost++; if (w.left > 0) return; this.waves.delete(f.wave); if (w.lost > 1 || this.phase !== 'fly') return; const s = this.ship, kind = s.hp < 55 ? 'shield' : LOOT[f.wave % 3]; this.loot.push({ kind, x: clamp(f.x, -5, 5), y: clamp(f.y, -3, 3), z: Math.min(-12, f.z), t: 0 }); this.emit('clear', f); }
  bolt(o, tx, ty, v = 20, kind = 'bolt') { const dx = tx - o.x, dy = ty - o.y, dz = SHIP_Z - o.z, l = Math.hypot(dx, dy, dz) || 1; this.bolts.push({ x: o.x, y: o.y, z: o.z, vx: dx / l * v, vy: dy / l * v, vz: dz / l * v, kind, t: 0 }); }
  shoot() {
    const s = this.ship, two = s.double > 0; s.cool = s.rapid > 0 ? .085 : .145; for (const o of two ? [-.55, .55] : [0]) { const [ax, ay] = aimAt(s, HOLD), a = { x: s.x + o, y: s.y, z: s.z - 1.8 }, q = s.lock, tx = q ? q.x + o * .5 : ax + o, ty = q ? q.y : ay, tz = q ? q.z : HOLD, l = Math.hypot(tx - a.x, ty - a.y, tz - a.z) || 1, v = 120; this.shots.push({ ...a, vx: (tx - a.x) / l * v, vy: (ty - a.y) / l * v, vz: (tz - a.z) / l * v, dmg: 1, t: 0 }); } this.stats.fired++; this.emit('fire', s);
  }
  eat(kind) { const s = this.ship; if (kind === 'double') s.double = Math.min(30, s.double + 18); else if (kind === 'rapid') s.rapid = Math.min(26, s.rapid + 15); else if (kind === 'bomb') s.bombs = Math.min(5, s.bombs + 1); else s.hp = Math.min(100, s.hp + 40); this.emit('loot', kind); }
  bossTurn(b, dt) {
    const s = this.ship, L = this.level, fast = b.rage ? .68 : 1; b.ph += dt; if (b.z < -27) { b.z = Math.min(-27, b.z + dt * Math.max(8, (-27 - b.z) * 1.6)); return; }
    const swing = 6.5; b.x += (Math.sin(b.ph * .62) * swing - b.x) * Math.min(1, dt * 1.6); b.y += (3 + Math.sin(b.ph * 1.05) * 1.7 - b.y) * Math.min(1, dt * 1.6); b.lunge = Math.max(0, b.lunge - dt * 1.4); if ((b.cd -= dt) > 0) return;
    const step = b.step++, aim = (n, w, v) => { for (let i = 0; i < n; i++) this.bolt(b, s.x + (i - (n - 1) / 2) * w, s.y, v); this.emit('foeshot', b); }, ring = (n, r, v, kind) => { const a0 = this.R() * 6.28; for (let i = 0; i < n; i++) { const a = a0 + i / n * 6.283; this.bolt(b, s.x + Math.cos(a) * r, s.y + Math.sin(a) * r * .8, v, kind); } this.emit('foeshot', b); }, beam = (axis, from, to) => { this.beams.push({ axis, from, to, pos: from, warn: b.rage ? .8 : 1.1, t: 0, life: 1.5 }); this.emit('warn', b); };
    if (L === 0) { const k = step % 4; if (k === 0) aim(3, 2.6, 21); else if (k === 1) ring(8, 3, 19); else if (k === 2) aim(5, 2.4, 20); else if (this.foes.length < 3) { this.waves.set(90 + step, { left: 2, lost: 9 }); for (let i = 0; i < 2; i++) { const f = this.foe('fighter', i, 2, 'pincer', 90 + step); f.ax *= 2; } } b.cd = 2.1 * fast; }
    else if (L === 1) { if (step % 3 < 2) { b.side = s.x >= 0 ? 1 : -1; if (step % 3 === 1 && b.rage) b.side *= -1; this.slam = { side: b.side, t: b.rage ? .85 : 1.15, on: false }; this.emit('warn', b); b.cd = 2.7 * fast; } else { for (let i = 0; i < (b.rage ? 3 : 2); i++) { const f = this.foe('asteroid', i, 3, 'wall', -1, 1); Object.assign(f, { x: b.x, y: b.y, z: b.z + 3, dx: (s.x + (i - 1) * 3 - b.x) / 1.7, dy: (s.y - b.y) / 1.7, speed: 20 }); } b.cd = 2.5 * fast; } }
    else if (L === 2) { const k = step % 5; if (k === 0) aim(3, 2.2, 23); else if (k === 1) { const d = s.x > 0 ? 1 : -1; beam('x', d * 6, d * -1.5); } else if (k === 2) { this.bolt(b, s.x, s.y, 13, 'ball'); if (b.rage) this.bolt({ x: b.x - 2, y: b.y, z: b.z }, s.x - 2, s.y, 12, 'ball'); this.emit('foeshot', b); } else if (k === 3) beam('y', s.y > -.5 ? 3 : -4, s.y > -.5 ? -.4 : -.2); else ring(9, 3.1, 21); b.cd = (k === 1 || k === 3 ? 2.9 : 1.9) * fast; }
    else { const k = step % 6; if (k < 3) { ring(b.rage ? 8 : 6, 1.7 + k * 1.3, 20, 'bean'); b.cd = .75; if (k === 2) b.cd = 1.7 * fast; } else if (k === 3) { const d = s.x > 0 ? 1 : -1; beam('x', d * 6.2, d * -1); b.cd = 2.8 * fast; } else if (k === 4) { aim(b.rage ? 5 : 3, 2.3, 23); b.cd = 1.6 * fast; } else { if (b.rage) beam('y', 2.8, -.6); this.bolt(b, s.x, s.y, 13, 'ball'); b.cd = 2.5 * fast; } }
  }
  step(dt) {
    const s = this.ship, I = this.in, fly = this.phase !== 'dead' && this.phase !== 'won'; this.t += dt; for (const k of ['inv', 'rollCd', 'double', 'rapid', 'cool', 'roll']) s[k] = Math.max(0, s[k] - dt);
    if (this.phase === 'dead') { s.vy -= dt * 6; s.y += s.vy * dt; s.x += s.vx * dt; this.travel += dt * 10; return; }
    s.boosting = fly && I.boost && s.energy > (s.boosting ? 0 : .22); s.energy = clamp(s.energy + (s.boosting ? -dt / 2.6 : dt / 4.5), 0, 1); this.speed += ((s.boosting ? 1.9 : 1) - this.speed) * Math.min(1, dt * 5); this.travel += dt * this.speed * 26;
    // flying: a stick or keys push the ship, a mouse shows it where to go
    let tx, ty; if (!fly) { tx = -s.x * 1.2; ty = -s.y * 1.2; } else if (I.ax !== null) { tx = clamp((I.ax * REACH.x - s.x) * 7, -15, 15); ty = clamp((I.ay * 3.7 - .3 - s.y) * 7, -13, 13); } else { tx = I.x * 12.5; ty = I.y * 10; } if (s.roll > 0) tx += s.rollDir * 7; const k = Math.min(1, dt * 9); s.vx += (tx - s.vx) * k; s.vy += (ty - s.vy) * k; s.x = clamp(s.x + s.vx * dt, -REACH.x, REACH.x); s.y = clamp(s.y + s.vy * dt, REACH.lo, REACH.hi);
    if ((this.comboT -= dt) <= 0) this.combo = Math.max(1, this.combo - dt);
    // which target is the nose pointing at?
    let near = 3.1; const old = s.lock; s.lock = null; for (const f of this.foes) { if (f.z > -4 || f.z < -64) continue; const [x, y] = aimAt(s, f.z), d = Math.hypot(f.x - x, f.y - y) - f.r * .6 - (f === old ? .5 : 0); if (d < near) { near = d; s.lock = f; } } if (s.lock && s.lock !== old) this.emit('lock', s.lock);
    if (fly && I.fire && s.cool <= 0) this.shoot();
    if (this.phase === 'fly') { this.next -= dt * (s.boosting ? 1.5 : 1); if (this.wi < this.plan.length) { if (this.next <= 0 || (this.foes.length === 0 && this.next < 11 && this.wi > 0 && this.next > 2.4)) { if (this.next <= 0) { this.wave(); this.next = 14.5; } else this.next = 2.4; } } else if (this.foes.length === 0 || this.next < -8) { this.bossT = (this.bossT || 0) + dt; if (this.bossT > 2.2) this.spawnBoss(); } }
    if (this.phase === 'won') { this.wonT += dt; if (this.wonT > 4.6 && !this.done) { this.done = true; if (this.stats.hurt < 1) this.score += 5000; this.emit('won', this.stats); } }
    for (const q of this.shots) { const { x, y, z } = q; q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; for (const f of this.foes) if (sweep(x, y, z, q, f, f.r + .3)) { q.t = 9; this.stats.hit++; this.emit('spark', q); this.damage(f, q.dmg); break; } if (q.t < 9) for (const b of this.bolts) if (b.kind === 'ball' && sweep(x, y, z, q, b, 1)) { q.t = 9; b.t = 99; this.score += 100; this.emit('pop', b); break; } if (q.z < -80) q.t = 9; } this.shots = this.shots.filter(q => q.t < 9);
    if (this.bomb) { const b = this.bomb; b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z -= 46 * dt; if (b.t > .85 || this.foes.some(f => Math.hypot(f.x - b.x, f.y - b.y, f.z - b.z) < f.r + 1.5)) this.blast(); }
    for (const b of this.bolts) { const { x, y, z } = b; b.t += dt; if (b.kind === 'ball' && b.z < 0) { b.vx += (clamp((s.x - b.x) * 1.2, -4, 4) - b.vx) * dt * 1.6; b.vy += (clamp((s.y - b.y) * 1.2, -4, 4) - b.vy) * dt * 1.6; } b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; if (b.z > 12) b.t = 99; else if (b.t < 99 && sweep(x, y, z, b, s, b.kind === 'ball' ? 1.25 : s.roll > 0 ? 1.5 : .78)) { if (s.roll > 0) { b.t = 99; const f = this.boss || this.foes[0], l = f ? Math.hypot(f.x - s.x, f.y - s.y, f.z - s.z) : 1; this.shots.push({ x: s.x, y: s.y, z: s.z - 1, vx: f ? (f.x - s.x) / l * 90 : 0, vy: f ? (f.y - s.y) / l * 90 : 0, vz: f ? (f.z - s.z) / l * 90 : -90, dmg: 3, t: 0, back: true }); this.score += 50; this.emit('reflect', b); } else if (this.hurt(b.kind === 'ball' ? 14 : 9, b)) b.t = 99; } } this.bolts = this.bolts.filter(b => b.t < 14);
    for (const b of this.beams) { b.t += dt; const k = clamp((b.t - b.warn) / b.life, 0, 1); b.on = b.t > b.warn; b.pos = b.from + (b.to - b.from) * k; if (b.on && !b.rang) { b.rang = true; this.emit('beam', b); } if (b.on && Math.abs((b.axis === 'x' ? s.x : s.y) - b.pos) < .95) this.hurt(13, s); } this.beams = this.beams.filter(b => b.t < b.warn + b.life);
    if (this.slam) { const q = this.slam; q.t -= dt; if (q.t <= 0 && !q.on) { q.on = true; if (this.boss) this.boss.lunge = 1; this.emit('slam', q); } if (q.on && s.x * q.side > -.6) this.hurt(20, s); if (q.t < -.3) this.slam = null; }
    for (const f of [...this.foes]) {
      f.flash = Math.max(0, f.flash - dt * 7); if (f.dead) continue; if (f.boss) { this.bossTurn(f, dt); continue; } const px = f.x, py = f.y, pz = f.z, v = this.speed * dt; f.ph += dt;
      if (f.kind === 'asteroid') { f.x += f.dx * dt; f.y += f.dy * dt; f.z += f.speed * v; }
      else if (f.kind === 'turret') { f.z += f.speed * v; }
      else if (f.kind === 'interceptor') { f.z += f.speed * v; const q = clamp((f.z + 90) / 80, 0, 1); f.x += ((f.ax * (1.5 - q) + Math.sin(f.ph * 2.1 + f.i) * 2.6 * (1 - q * .5)) - f.x) * Math.min(1, dt * 3); f.y += ((f.ay * (1.2 - q * .5) + Math.cos(f.ph * 1.7 + f.i) * 1.5) - f.y) * Math.min(1, dt * 3); }
      else {
        let x = f.ax, y = f.ay; const p = f.ph * .9; if (f.form === 'helix') { const a = p * .8 + f.i / f.n * 6.283; x = Math.cos(a) * 7; y = Math.sin(a) * 3.6 + .6; } else { x += Math.sin(p + f.i * .5) * 1.5; y += Math.cos(p * 1.3 + f.i) * .8; } y = clamp(y, -4.2, 5.4);
        const at = HOLD - (f.kind === 'bomber' ? 5 : 0) - Math.abs(f.i - (f.n - 1) / 2) * 1.5; if (f.mode === 'in') { f.z += Math.max(6, Math.min(f.speed * 1.9, (at - f.z) * 1.9)) * dt; if (f.z > at - .6) f.mode = 'hold'; } else if (f.mode === 'hold') { f.hold -= dt * this.speed; if (f.hold <= 0) { f.mode = 'out'; f.vz = 4; } } else { f.vz = Math.min(38, f.vz + dt * 30); f.z += f.vz * v; x = f.ax * .55; y = f.ay * .6; }
        f.x += (x - f.x) * Math.min(1, dt * 2.4); f.y += (y - f.y) * Math.min(1, dt * 2.4);
      }
      f.roll += (clamp(-(f.x - px) / dt * .09, -.8, .8) - f.roll) * Math.min(1, dt * 5);
      if (f.kind !== 'asteroid' && f.kind !== 'interceptor' && f.z > -72 && f.z < -11 && (f.cd -= dt) <= 0) { const w = [2.9, 2.6, 2.4, 2.3][this.level]; if (f.kind === 'fighter') this.bolt(f, s.x, s.y, 20); else if (f.kind === 'bot') { this.bolt(f, s.x - 1.7, s.y, 19); this.bolt(f, s.x + 1.7, s.y, 19); } else if (f.kind === 'bomber') this.bolt(f, s.x, s.y, 13, 'ball'); else this.bolt({ x: f.x, y: f.y + 1.2, z: f.z }, s.x, s.y, 21); f.cd = (f.kind === 'fighter' ? w + .9 : f.kind === 'bomber' ? 3.6 : w) + this.R() * .8; this.emit('foeshot', f); }
      if (sweep(px, py, pz, f, s, f.r + .55)) { const small = f.r < 1.75; if (s.boosting && small) { this.emit('bash', f); this.damage(f, 99); s.inv = Math.max(s.inv, .25); this.score += 200; continue; } if (s.inv <= 0) { this.hurt(f.bump, f); if (f.kind !== 'bomber') { this.damage(f, 99); continue; } } } if (f.z > 9) { f.dead = true; this.foes.splice(this.foes.indexOf(f), 1); this.leave(f, false); }
    }
    const flow = dt * this.speed * 24; for (const q of this.snacks) { q.z += flow; const d = Math.hypot(q.x - s.x, q.y - s.y); if (q.z > -14 && d < 4 && s.boosting) { q.x += (s.x - q.x) * dt * 9; q.y += (s.y - q.y) * dt * 9; } if (Math.abs(q.z - s.z) < 1.3 && d < 1.75) { q.z = 99; this.stats.eaten++; this.score += 50 * Math.floor(this.combo); this.emit('snack', q); if (++this.munch % 10 === 0) { s.hp = Math.min(100, s.hp + 20); this.emit('treat', s); } } } this.snacks = this.snacks.filter(q => q.z < 9);
    for (const g of this.gates) { g.z += flow; if (!g.done && g.z > s.z - .5) { g.done = Math.hypot(g.x - s.x, g.y - s.y) < 2.7 ? 1 : 2; if (g.done === 1) { this.stats.gates++; this.score += 500; s.energy = 1; s.hp = Math.min(100, s.hp + 5); this.emit('gate', g); } } } this.gates = this.gates.filter(g => g.z < 12);
    for (const l of this.loot) { l.t += dt; l.z += dt * 13; const pull = l.z > -14 ? 2.2 : .5; l.x += (s.x - l.x) * dt * pull; l.y += (s.y - l.y) * dt * pull; if (Math.abs(l.z - s.z) < 1.5 && Math.hypot(l.x - s.x, l.y - s.y) < 2.1) { l.z = 99; this.eat(l.kind); } } this.loot = this.loot.filter(l => l.z < 9);
  }
  /** One to three bones: finish, knock out most of them, and stay mostly unhurt. */
  get bones() { const q = this.stats; return 1 + (q.kills >= q.foes * .8 ? 1 : 0) + (q.hurt < 60 ? 1 : 0); }
}
/** A simple pilot for tests and the title screen. skill 0 to 1. */
export function robot(sim, skill = .8) {
  const slip = (1 - skill) * 3.4, wob = Math.sin(sim.t * 1.9) * slip, wob2 = Math.cos(sim.t * 1.3) * slip * .6;
  const s = sim.ship, I = sim.in; let fx = 0, fy = 0; for (const b of sim.bolts) { const t = (s.z - b.z) / (b.vz || 1); if (t < 0 || t > 1) continue; const dx = s.x - (b.x + b.vx * t), dy = s.y - (b.y + b.vy * t), d = Math.hypot(dx, dy); if (d < 2 && t < .25 + skill * .6) { fx += (dx + .1) / (d + .2) * 2; fy += dy / (d + .2) * 2; if (t < .3 && skill > .5) sim.roll(); } }
  for (const f of sim.foes) if (!f.boss && f.z > -26) { const dx = s.x - f.x, dy = s.y - f.y; if (Math.hypot(dx, dy) < f.r + 1.6) { fx += dx > 0 ? 2 : -2; fy += dy > 0 ? 1 : -1; } } for (const b of sim.beams) { const d = (b.axis === 'x' ? s.x : s.y) - b.to; if (b.axis === 'x') fx += Math.sign(-b.from) * 3; else fy += Math.sign(-b.from - .5) * 3; } if (sim.slam) fx = -sim.slam.side * 4;
  const f = sim.foes.filter(q => q.z < -8).sort((a, b) => b.z - a.z)[0], g = sim.loot[0] || sim.snacks.find(q => q.z > -30); let tx = 0, ty = -.5; if (f) { const k = (SHIP_Z - f.z) / (SHIP_Z - HOLD); tx = f.x / (1 + 1.15 * k); ty = (f.y - .9 * k) / (1 + .95 * k); } if (g && g.z > -16) { tx = g.x; ty = g.y; }
  I.x = clamp((tx + wob - s.x) * .5 + fx * skill, -1, 1); I.y = clamp((ty + wob2 - s.y) * .5 + fy * skill, -1, 1); I.fire = true; I.boost = false; if (s.bombs && s.hp < 45 && sim.boss && !sim.bomb) sim.useBomb();
}
