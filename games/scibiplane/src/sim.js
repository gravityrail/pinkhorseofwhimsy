// The rules of the game: flying, chasing, shooting, waves and scores. Nothing here draws or makes a sound;
// it reports what happened through emit(), so whole games can be played in the tests.
import { Vector3 } from 'three';
import { clamp, damp, wrapA, lerp } from './util.js';
import { PITCH, SPAN, SKY, FLOOR, CEILING, carAt, near, SHIPS, shipAt } from './layout.js';
export const CRUISE = 62, BOOST = 118, LEVELS = { cadet: { hurt: .45, foes: .65, aim: .55, assist: 1.15, cone: .32 }, pilot: { hurt: .8, foes: 1, aim: .8, assist: .85, cone: .24 }, ace: { hurt: 1.25, foes: 1.35, aim: 1, assist: .4, cone: .16 } };
export const KINDS = {
  cruiser: { side: 'cop', hp: 3, r: 7, speed: 92, turn: 1.7, fire: 1.5, pts: 100 }, interceptor: { side: 'cop', hp: 2, r: 5.5, speed: 112, turn: 2.3, fire: 1.2, pts: 150 }, wagon: { side: 'cop', hp: 9, r: 8.5, speed: 78, turn: 1.2, fire: .9, pts: 300 },
  scout: { side: 'alien', hp: 3, r: 7.5, speed: 96, turn: 2.2, fire: 1.4, pts: 120 }, hunter: { side: 'alien', hp: 2, r: 6.5, speed: 120, turn: 2.8, fire: 1.1, pts: 170 }, brute: { side: 'alien', hp: 10, r: 11, speed: 74, turn: 1.3, fire: 1, pts: 320 },
  mothership: { side: 'alien', hp: 130, r: 40, speed: 24, turn: .4, fire: .5, pts: 5000, boss: true }, dreadnought: { side: 'cop', hp: 120, r: 17, speed: 40, turn: .4, fire: .5, pts: 5000, boss: true },
};
export const POWERS = { rapid: { name: 'RAPID FIRE', secs: 14 }, multi: { name: 'MULTI SHOT', secs: 14 }, power: { name: 'POWER LASER', secs: 12 }, net: { name: 'CATCH NET', nets: 3 }, fix: { name: 'REPAIR KIT' } };
const LUCK = ['rapid', 'multi', 'power', 'net', 'net', 'rapid', 'multi', 'power', 'fix'];
const UP = new Vector3(0, 1, 0), A = new Vector3(), B = new Vector3(), D = new Vector3(), rnd = (a, b) => a + Math.random() * (b - a);
export const heading = (yaw, pitch, o = new Vector3()) => o.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
const blankInput = () => ({ x: 0, y: 0, fire: false, boost: false });
export class Sim {
  constructor(plan, cars, { players = 1, mode = 'solo', level = 'cadet', emit = () => {} } = {}) {
    Object.assign(this, { plan, solid: plan.solid, cars, mode, level: LEVELS[level], emit, t: 0, wave: 0, kills: 0, quota: 0, phase: 'ready', wait: 2.6, over: false, foes: [], bolts: [], nets: [], loot: [], score: 0, id: 0, spawnT: 1, lootT: 4, boss: null, bestChain: 0, shots: 0, hits: 0, stunts: 0, chain: 0, chainT: 0, down: 0 });
    this.players = Array.from({ length: players }, (_, i) => this.makePlayer(i)); this.players.forEach(p => this.place(p));
    this.inputs = this.players.map(blankInput);
  }
  makePlayer(i) { return { i, pos: new Vector3(), dir: new Vector3(0, 0, -1), vel: new Vector3(), yaw: 0, pitch: 0, roll: 0, yawV: 0, speed: CRUISE, hp: 100, lives: 3, alive: true, out: false, safe: 3, energy: 1, spin: 0, spinDir: 1, rapid: 0, multi: 0, power: 0, nets: 1, cool: 0, side: 1, zone: 'city', trail: [], trailT: 0, lock: null, dead: 0, kills: 0, wins: 0, scrape: 0, bonk: 0, boosting: false, assistX: 0, under: 0, skim: 0, skimT: 0 }; }
  place(p) {
    const lead = this.players?.find(q => q !== p && q.alive && !q.out), duel = this.mode === 'duel';
    let x = 0, z = 0; if (lead) { x = Math.round(lead.pos.x / PITCH) * PITCH; z = Math.round(lead.pos.z / PITCH) * PITCH + (duel ? 440 : 0); }
    if (this.t === 0) { x = duel ? 0 : p.i * 22 - (this.players.length > 1 ? 11 : 0); z = duel ? (p.i ? -330 : 330) : 0; p.yaw = duel && p.i ? Math.PI : 0; } else p.yaw = duel && lead ? Math.PI : 0;
    p.pos.set(x, 360, z); for (let k = 0; k < 40 && this.solid.ray(p.pos, heading(p.yaw, 0, D), 170, 9) < 165; k++) p.pos.y += 17;
    Object.assign(p, { pitch: 0, yawV: 0, roll: 0, hp: 100, alive: true, safe: 3.2, speed: CRUISE, energy: 1, dead: 0, trail: [], lock: null, zone: p.pos.y > SKY ? 'sky' : 'city' }); heading(p.yaw, 0, p.dir);
  }
  get active() { return this.players.filter(p => p.alive && !p.out); }
  step(dt) {
    if (this.over) return; this.t += dt; this.waves(dt);
    for (const p of this.players) this.fly(p, this.inputs[p.i], dt);
    this.regroup(); for (const f of [...this.foes]) this.think(f, dt); this.shoot(dt); this.cast(dt); this.gather(dt);
    if (this.chainT > 0 && (this.chainT -= dt) <= 0) this.chain = 0;
  }
  // ---- waves ----
  waves(dt) {
    if (this.mode === 'duel') { this.spawnT -= dt; if (this.spawnT <= 0) { this.spawnT = 5; for (const p of this.active) if (this.foes.filter(f => f.tgt === p && !f.falling).length < 2) this.spawn(p); } return; }
    if (this.phase === 'ready') { if ((this.wait -= dt) > 0) return; this.wave++; this.kills = 0; this.phase = 'fight'; const n = this.players.length; this.quota = Math.round((5 + this.wave * 2) * (n > 1 ? 1.5 : 1)); this.isBoss = this.wave % 3 === 0; if (this.isBoss) { this.quota = 1; this.spawnBoss(); } this.emit('wave', { n: this.wave, boss: this.isBoss && this.boss.kind, quota: this.quota }); this.spawnT = .6; return; }
    this.spawnT -= dt; if (this.spawnT <= 0) { this.spawnT = 1.1; const cap = Math.min(7, (this.isBoss ? 1 : 1.6 + this.wave * .55) * this.level.foes + (this.players.length > 1 ? .5 : 0)); for (const p of this.active) { const have = this.foes.filter(f => f.tgt === p && !f.falling && !f.boss).length; if (have < Math.max(1, Math.round(cap)) && (this.isBoss || this.kills + this.foes.filter(f => !f.falling).length < this.quota + 1)) this.spawn(p); } }
    if (this.kills >= this.quota) { this.phase = 'ready'; this.wait = 4.5; const bonus = 500 * this.wave; this.score += bonus; for (const p of this.players) { if (p.out) { p.out = false; p.lives = 1; this.place(p); } p.hp = Math.min(100, p.hp + 35); } for (const f of this.foes) f.leave = true; this.emit('clear', { n: this.wave, bonus }); }
  }
  spawn(p, kind) {
    const w = this.wave, sky = p.zone === 'sky', r = Math.random(); kind ||= sky ? (w > 3 && r < .16 ? 'brute' : r < .42 && w > 1 ? 'hunter' : 'scout') : (w > 3 && r < .16 ? 'wagon' : r < .42 && w > 1 ? 'interceptor' : 'cruiser');
    const K = KINDS[kind], pos = new Vector3(); let ok = false; // Out of a side street, from behind, or straight ahead
    for (let k = 0; k < 14 && !ok; k++) { const a = p.yaw + (Math.random() < .6 ? rnd(-.7, .7) : rnd(2.3, 4)), d = rnd(230, 380); pos.set(p.pos.x - Math.sin(a) * d, sky ? clamp(p.pos.y + rnd(-60, 120), SKY + 30, CEILING - 40) : clamp(p.pos.y + rnd(-70, 90), 110, SKY - 60), p.pos.z - Math.cos(a) * d); if (!sky) { if (Math.random() < .5) pos.x = Math.round(pos.x / PITCH) * PITCH + rnd(-14, 14); else pos.z = Math.round(pos.z / PITCH) * PITCH + rnd(-14, 14); } ok = !this.solid.hit(pos.x, pos.y, pos.z, 12); }
    if (!ok) return null; return this.addFoe(kind, pos, p);
  }
  addFoe(kind, pos, tgt) {
    const K = KINDS[kind], f = { id: ++this.id, kind, ...K, max: K.hp, pos: pos.clone(), dir: tgt.pos.clone().sub(pos).normalize(), v: K.speed * .8, tgt, mode: 'lead', modeT: rnd(3, 6), cool: rnd(.8, 2), seed: rnd(0, 99), flash: 0, stuck: 0, roll: 0, falling: 0, caught: false, spin: 0, off: new Vector3(rnd(-16, 16), rnd(-9, 12), 0), leave: false }; this.foes.push(f); this.emit('spawn', f); return f;
  }
  spawnBoss() { const p = this.active[0] || this.players[0], up = this.wave % 6 === 3, x = Math.round(p.pos.x / PITCH) * PITCH, z = Math.round(p.pos.z / PITCH) * PITCH; this.boss = this.addFoe(up ? 'mothership' : 'dreadnought', new Vector3(x, up ? 1000 : 640, z - 520), p); const k = 1 + (this.wave / 3 - 1) * .3 + (this.players.length - 1) * .5; this.boss.hp = this.boss.max = Math.round(this.boss.hp * k * (this.level.foes < .8 ? .6 : 1)); }
  // ---- players ----
  fly(p, inp, dt) {
    if (p.out) return; if (!p.alive) { p.dead += dt; p.vel.y -= 50 * dt; p.pos.addScaledVector(p.vel, dt); p.roll += 6 * dt; if (p.pos.y < 30 || this.solid.hit(p.pos.x, p.pos.y, p.pos.z, 2)) p.vel.set(0, 0, 0); if (p.dead > 2.6) { if (this.mode !== 'duel' && --p.lives <= 0) { p.out = true; this.emit('out', p); if (this.players.every(q => q.out)) { this.over = true; this.emit('over', {}); } } else { this.place(p); this.emit('respawn', p); } } return; }
    for (const k of ['under', 'skimT', 'safe', 'rapid', 'multi', 'power', 'cool', 'scrape', 'bonk']) p[k] = Math.max(0, p[k] - dt);
    p.boosting = inp.boost && p.energy > (p.boosting ? 0 : .12); p.energy = clamp(p.energy + (p.boosting ? -.3 : .16) * dt, 0, 1); p.speed = damp(p.speed, (p.boosting ? BOOST : CRUISE) * (1 - p.pitch * .16), 2.4, dt);
    // Steering help: feel for walls ahead and lean towards the open side.
    let help = 0, lift = 0; const reach = p.speed * 1.45, free = this.solid.ray(p.pos, p.dir, reach, 6);
    if (free < reach) { const k = 1 - free / reach, l = this.solid.ray(p.pos, heading(p.yaw + .55, p.pitch, D), reach * 1.2, 6), r = this.solid.ray(p.pos, heading(p.yaw - .55, p.pitch, D), reach * 1.2, 6); if (Math.abs(l - r) < 12) p.assistX ||= inp.x > 0 ? -1 : inp.x < 0 ? 1 : Math.random() < .5 ? 1 : -1; else p.assistX = l > r ? 1 : -1; help = p.assistX * (.5 + k * 1.5); if (this.solid.ray(p.pos, heading(p.yaw, p.pitch + .5, D), reach, 6) >= reach) lift = k * .7; else if (this.solid.ray(p.pos, heading(p.yaw, p.pitch - .4, D), reach, 6) >= reach) lift = -k * .5; } else p.assistX = 0;
    help *= this.level.assist; lift *= this.level.assist; if (Math.sign(help) === Math.sign(inp.x) && inp.x) help *= .35;
    const want = clamp(-inp.x * 1.45 * (p.boosting ? .78 : 1) + help, -2.1, 2.1); p.yawV = damp(p.yawV, want, 5, dt); p.yaw = wrapA(p.yaw + p.yawV * dt);
    let pit = clamp(inp.y * 1.02 + lift, -1.05, 1.05); if (p.pos.y < FLOOR + 55 && pit < .3) pit = lerp(pit, .5, clamp(1 - (p.pos.y - FLOOR) / 55, 0, 1)); if (p.pos.y > CEILING - 80 && pit > 0) pit *= clamp((CEILING - p.pos.y) / 80, -.3, 1); p.pitch = damp(p.pitch, pit, 2.7, dt);
    if (p.spin > 0) p.spin = Math.max(0, p.spin - dt); p.roll = damp(p.roll, p.yawV * .62, 6, dt);
    heading(p.yaw, p.pitch, p.dir); p.vel.copy(p.dir).multiplyScalar(p.speed); if (p.spin > 0) { const s = Math.sin((1 - p.spin / .7) * Math.PI) * 34 * p.spinDir; p.vel.x += Math.cos(p.yaw) * s; p.vel.z -= Math.sin(p.yaw) * s; } p.pos.addScaledVector(p.vel, dt);
    p.pos.y = clamp(p.pos.y, FLOOR - 6, CEILING); this.crash(p); this.stunt(p, dt);
    const was = p.zone; p.zone = p.pos.y > SKY + 15 ? 'sky' : p.pos.y < SKY - 45 ? 'city' : p.zone; if (p.zone !== was) this.emit('zone', p);
    if ((p.trailT -= dt) <= 0) { p.trailT = .16; p.trail.push(p.pos.clone()); if (p.trail.length > 45) p.trail.shift(); }
    p.lock = this.aim(p); if (inp.fire && p.cool <= 0) this.fire(p);
    if (p.bonk <= 0) for (const c of this.cars) { const [x, y, z] = carAt(c, this.t, p.pos.x, p.pos.z); if (Math.abs(y - p.pos.y) < 4 && Math.abs(x - p.pos.x) < 6 && Math.abs(z - p.pos.z) < 6) { p.bonk = .8; p.pitch += .25; this.emit('honk', p); break; } }
  }
  crash(p) {
    for (let k = 0; k < 3; k++) { const h = this.solid.hit(p.pos.x, p.pos.y, p.pos.z, 4); if (!h) return; const b = h.box, x = p.pos.x - h.ox, z = p.pos.z - h.oz, y = p.pos.y, push = [[b[0] - 4 - x, -1, 0, 0], [b[3] + 4 - x, 1, 0, 0], [b[2] - 4 - z, 0, 0, -1], [b[5] + 4 - z, 0, 0, 1], [b[4] + 4 - y, 0, 1, 0], [b[1] - 4 - y, 0, -1, 0]].sort((q, r) => Math.abs(q[0]) - Math.abs(r[0]))[0], [d, nx, ny, nz] = push;
      p.pos.x += nx ? d : 0; p.pos.y += ny ? d : 0; p.pos.z += nz ? d : 0; const into = -(p.dir.x * nx + p.dir.y * ny + p.dir.z * nz);
      if (ny) p.pitch = ny > 0 ? Math.max(.14, p.pitch) : Math.min(-.14, p.pitch); else { const tx = -nz, tz = nx, along = p.dir.x * tx + p.dir.z * tz, s = Math.abs(along) > .08 ? Math.sign(along) : p.assistX || 1; p.yaw = Math.atan2(-(tx * s + nx * .34), -(tz * s + nz * .34)); p.yawV = 0; } heading(p.yaw, p.pitch, p.dir);
      if (p.scrape <= 0 && into > .12) { p.scrape = .7; p.speed *= .72; this.emit('scrape', { p, at: p.pos.clone().addScaledVector(A.set(nx, ny, nz), -3) }); this.hurt(p, 5 + into * 9, null); } }
  }
  /** Showing off: flying under bridges scores, and skimming walls refills the boost. */
  stunt(p, dt) {
    if (p.under <= 0) for (const q of this.plan.bridges) { if (p.pos.y > q.y || p.pos.y < q.y - 34) continue; const w = q.ax ? q.w : q.len, d = q.ax ? q.len : q.w; if (Math.abs(near(q.x, p.pos.x) - p.pos.x) < w / 2 && Math.abs(near(q.z, p.pos.z) - p.pos.z) < d / 2) { p.under = 2; this.stunts++; if (this.mode !== 'duel') this.score += 250; p.energy = 1; this.emit('stunt', { p, kind: 'bridge' }); break; } }
    if (p.scrape <= 0 && p.pos.y > 80 && this.solid.hit(p.pos.x, p.pos.y, p.pos.z, 10)) { p.skim += dt; p.energy = Math.min(1, p.energy + .3 * dt); if (p.skim > .45 && p.skimT <= 0) { p.skimT = 6; this.stunts++; if (this.mode !== 'duel') this.score += 100; this.emit('stunt', { p, kind: 'skim' }); } } else p.skim = 0;
    for (const s of SHIPS) { const [x, y, z] = shipAt(s, this.t, p.pos.x, p.pos.z), dx = p.pos.x - x, dy = p.pos.y - y, dz = clamp(p.pos.z - z, -44, 44), ez = p.pos.z - z - dz, l = Math.hypot(dx, dy, ez); if (l < 20 && l > .01) { p.pos.x += dx / l * (20 - l); p.pos.y += dy / l * (20 - l); p.pos.z += ez / l * (20 - l); if (p.scrape <= 0) { p.scrape = .8; this.emit('scrape', { p, at: p.pos.clone() }); this.hurt(p, 5, null); } } }
  }
  roll(i, dir) { const p = this.players[i]; if (!p.alive || p.out || p.spin > 0 || p.energy < .15) return; p.spin = .7; p.spinDir = dir || (this.inputs[i].x < 0 ? -1 : 1); p.energy -= .15; this.emit('roll', p); }
  throwNet(i) { const p = this.players[i]; if (!p.alive || p.out) return; if (!p.nets) return this.emit('empty', p); p.nets--; const dir = this.leadDir(p, p.lock, 190); this.nets.push({ p, pos: p.pos.clone().addScaledVector(p.dir, 9), dir, v: 175 + p.speed * .4, r: 3, t: 0 }); this.emit('net', p); }
  /** The best thing to shoot at, inside a cone in front of the plane. */
  aim(p) {
    let best = null, bs = 1e9; const list = this.mode === 'duel' ? [...this.foes, ...this.active.filter(q => q !== p && q.safe <= 0)] : this.foes;
    for (const f of list) { if (f.falling) continue; A.copy(f.pos).sub(p.pos); const d = A.length(), a = A.angleTo(p.dir); if (d > (f.boss ? 700 : 460) || a > this.level.cone + (f.r || 5) / d) continue; const s = a * 420 + d * .6 + (f === p.lock ? -50 : 0); if (s < bs && this.solid.clear(p.pos, f.pos)) { bs = s; best = f; } } return best;
  }
  leadDir(p, f, v) { if (!f) return p.dir.clone(); const d = f.pos.distanceTo(p.pos), vel = f.vel || B.copy(f.dir).multiplyScalar(f.v); return A.copy(f.pos).addScaledVector(vel, d / v).sub(p.pos).normalize().clone(); }
  fire(p) {
    p.cool = p.rapid > 0 ? .075 : .15; p.side *= -1; const v = 470, big = p.power > 0, dir = this.leadDir(p, p.lock, v), right = new Vector3(Math.cos(p.yaw), 0, -Math.sin(p.yaw)), fan = p.multi > 0 ? [-2, -1, 0, 1, 2] : [0];
    this.shots++; for (const k of fan) this.bolts.push({ own: p, shot: this.shots, foe: false, pos: p.pos.clone().addScaledVector(right, p.side * 2.9).addScaledVector(p.dir, 4).addScaledVector(UP, -.8), dir: dir.clone().addScaledVector(right, k * .055).normalize(), v, t: 1.15, dmg: big ? 3 : 1, big }); this.emit('fire', p);
  }
  hurt(p, n, by) {
    if (p.safe > 0 || !p.alive || (p.spin > 0 && by)) return; p.hp -= n * (this.mode === 'duel' ? .8 : this.level.hurt); this.emit('hurt', { p, n }); if (p.hp > 0) return;
    p.hp = 0; p.alive = false; p.dead = 0; Object.assign(p, { rapid: 0, multi: 0, power: 0, nets: Math.max(1, p.nets) }); this.chain = 0; this.emit('down', p); if (this.mode === 'duel') { const q = this.players[1 - p.i]; q.wins++; if (q.wins >= 5) { this.over = true; this.emit('over', { winner: q }); } }
  }
  // ---- everyone else ----
  think(f, dt) {
    f.flash = Math.max(0, f.flash - dt * 6);
    if (f.falling) { f.falling += dt; f.dir.y -= dt * (f.boss ? .13 : f.caught ? .9 : .7); f.pos.addScaledVector(f.dir, f.v * dt); f.v = Math.min(130, f.v + 16 * dt); f.spin += dt * 9; if (f.falling > (f.boss ? 4.5 : f.caught ? 2.6 : 1.1) || f.pos.y < 60 || this.solid.hit(f.pos.x, f.pos.y, f.pos.z, 2)) { this.foes.splice(this.foes.indexOf(f), 1); this.emit('boom', f); } return; }
    if (!f.tgt.alive || f.tgt.out) f.tgt = this.active[0] || f.tgt; const p = f.tgt, d = f.pos.distanceTo(p.pos), sky = f.side === 'alien'; if (f.boss) return this.bossThink(f, dt);
    if ((sky ? p.zone === 'city' : p.zone === 'sky') && !f.leave && p.alive) { f.leave = true; this.emit('giveup', f); }
    if (f.leave) { f.gone = (f.gone || 0) + dt; A.set(f.dir.x, sky ? .9 : -.45, f.dir.z); } else {
      f.modeT -= dt; if (f.modeT <= 0) { const tails = this.foes.filter(q => q.tgt === p && q.mode === 'tail' && q !== f).length; f.mode = f.mode === 'tail' || tails >= (this.level.foes > .8 ? 2 : 1) ? 'lead' : 'tail'; f.modeT = f.mode === 'tail' ? rnd(3.5, 6) : rnd(5, 9); f.off.set(rnd(-22, 22), rnd(-12, 16), 0); }
      const w = Math.sin(this.t * 1.4 + f.seed), c = Math.cos(this.t * 1.1 + f.seed * 2); B.set(Math.cos(p.yaw), 0, -Math.sin(p.yaw)); A.copy(p.pos).addScaledVector(p.dir, f.mode === 'tail' ? -58 : 125).addScaledVector(B, f.off.x + w * 17).addScaledVector(UP, f.off.y + c * 9);
      if (!sky && !this.solid.clear(f.pos, A, 4)) { if (this.solid.clear(f.pos, p.pos, 4)) A.copy(p.pos); else { const t = p.trail; let k = t.length - 1; while (k >= 0 && !this.solid.clear(f.pos, t[k], 4)) k -= 3; if (k >= 0) A.copy(t[k]); f.stuck += dt; } } else f.stuck = Math.max(0, f.stuck - dt * 2);
      if (sky) A.y = Math.max(A.y, SKY - 30); else A.y = clamp(A.y, 80, SKY + 10); f.far = A.distanceTo(f.pos); A.sub(f.pos).normalize();
    }
    this.dodge(f, A); const ang = f.dir.angleTo(A), turn = Math.min(1, f.turn * dt / Math.max(.001, ang)), yb = Math.atan2(f.dir.x, f.dir.z); f.dir.lerp(A, turn).normalize(); f.roll = damp(f.roll, clamp(wrapA(Math.atan2(f.dir.x, f.dir.z) - yb) / Math.max(dt, .001) * .5, -1, 1), 5, dt);
    const slow = f.mode === 'tail' ? clamp(p.speed + ((f.far || 0) - 12) * .9, 40, f.speed * 1.25) : clamp(p.speed + ((f.far || 0) - 25) * .7, 34, f.speed * 1.3); f.v = damp(f.v, f.leave ? f.speed : ang > 1.2 ? f.speed * .6 : slow, 2.2, dt); f.pos.addScaledVector(f.dir, f.v * dt);
    const h = this.solid.hit(f.pos.x, f.pos.y, f.pos.z, 3); if (h) { const b = h.box, x = f.pos.x - h.ox, z = f.pos.z - h.oz, o = [[b[0] - 3 - x, 'x'], [b[3] + 3 - x, 'x'], [b[2] - 3 - z, 'z'], [b[5] + 3 - z, 'z'], [b[4] + 3 - f.pos.y, 'y']].sort((q, r) => Math.abs(q[0]) - Math.abs(r[0]))[0]; f.pos[o[1]] += o[0]; f.stuck += dt * 3; }
    if (d > 900 || f.stuck > 7 || f.gone > 3.5) { this.foes.splice(this.foes.indexOf(f), 1); this.emit('vanish', f); return; }
    f.cool -= dt; if (f.cool <= 0 && !f.leave && p.alive && d < 300 && d > 20) { A.copy(p.pos).sub(f.pos).normalize(); if ((sky || f.dir.dot(A) > .8) && this.solid.clear(f.pos, p.pos)) { f.cool = f.fire * rnd(.8, 1.5) / this.level.foes; this.foeShot(f, p, 170); } else f.cool = .25; }
    if (d < f.r + 4 && p.alive && p.safe <= 0) { this.hurt(p, 16, null); this.damage(f, 3, p); }
  }
  /** Bend a wished-for direction round buildings. */
  dodge(f, want) {
    const look = 40 + f.v * .9; if (this.solid.ray(f.pos, want, look, 6, 12) >= look) return; const yaw = Math.atan2(-want.x, -want.z), pitch = Math.asin(clamp(want.y, -1, 1)); let best = -1; const pick = new Vector3();
    for (const [a, b] of [[.45, 0], [-.45, 0], [0, .5], [.95, 0], [-.95, 0], [0, -.5], [1.5, .1], [-1.5, .1], [0, 1.1]]) { heading(yaw + a, clamp(pitch + b, -1.3, 1.3), D); const s = this.solid.ray(f.pos, D, look, 6, 12) - Math.abs(a) * 9 - Math.abs(b) * 9 + f.dir.dot(D) * 10; if (s > best) { best = s; pick.copy(D); } } want.copy(pick);
  }
  foeShot(f, p, v, spread = 0) { const e = (1 - this.level.aim) * .12 + spread, d = f.pos.distanceTo(p.pos), dir = p.pos.clone().addScaledVector(p.vel, d / v * this.level.aim * .92).sub(f.pos).normalize(); dir.x += rnd(-e, e); dir.y += rnd(-e, e); dir.z += rnd(-e, e); this.bolts.push({ own: f, src: f, foe: true, side: f.side, pos: f.pos.clone().addScaledVector(dir, f.boss ? 14 : f.r * .7), dir: dir.normalize(), v: v + (f.boss ? 0 : f.v * .5), t: 2.6, dmg: f.max > 8 ? 11 : 7, big: f.max > 8 }); this.emit('foefire', f); }
  bossThink(f, dt) {
    const p = f.tgt, mother = f.kind === 'mothership'; f.seed += dt; A.copy(p.pos).addScaledVector(p.dir, 310); const sway = Math.sin(this.t * .22) * 170; A.x += Math.cos(p.yaw) * sway; A.z -= Math.sin(p.yaw) * sway; if (mother) A.y = clamp(p.pos.y + 40, 960, 1200); else { A.y = clamp(p.pos.y, 560, 700); } A.sub(f.pos); const d = A.length(); A.normalize(); f.dir.lerp(A, Math.min(1, f.turn * dt)).normalize(); f.v = damp(f.v, clamp(d * .28, 8, 86), 1, dt); f.pos.addScaledVector(f.dir, f.v * dt); f.pos.y = Math.max(f.pos.y, mother ? 950 : 520); f.roll = 0;
    const g = f.pos.distanceTo(p.pos); f.cool -= dt; if (f.cool <= 0 && p.alive && g < 620) { f.volley = ((f.volley || 0) + 1) % 9; f.cool = f.volley ? .22 / this.level.foes : 2.4 / this.level.foes; const q = this.active[f.volley % Math.max(1, this.active.length)] || p; this.foeShot(f, q, 165, .05 + (f.volley % 3) * .02); }
    if (g < f.r + 2 && p.alive) { A.copy(p.pos).sub(f.pos).normalize(); p.pos.addScaledVector(A, f.r + 3 - g); if (p.scrape <= 0) { p.scrape = .8; this.hurt(p, 14, null); } } if (g > 1000) f.pos.lerp(p.pos, .3);
  }
  damage(f, n, p) {
    if (f.falling) return; f.hp -= n; f.flash = 1; if (f.hp > 0) return this.emit('hit', { f, p }); f.falling = .001; f.v = Math.max(30, f.v); this.bestChain = Math.max(this.bestChain, ++this.chain); this.chainT = 4; const pts = f.pts * Math.min(5, this.chain); this.score += pts; if (p?.kills != null) p.kills++; this.kills += this.isBoss ? (f.boss ? 1 : 0) : 1; this.down++;
    if (f.boss) { this.boss = null; if (p?.dir) { f.dir.copy(p.dir); f.dir.y = .12; f.v = 88; } } if (Math.random() < (p?.hp < 40 ? .7 : f.caught ? .5 : .38) || f.max > 8) this.drop(f.pos, f.boss || (p?.hp < 40 && !this.loot.some(l => l.kind === 'fix')) ? 'fix' : null); this.emit('kill', { f, p, pts, chain: this.chain });
  }
  shoot(dt) {
    this.bolts = this.bolts.filter(b => {
      if ((b.t -= dt) <= 0) return false; const s = b.v * dt; A.copy(b.pos); b.pos.addScaledVector(b.dir, s); const near2 = (q, r) => { B.copy(q.pos).sub(A); const t = clamp(B.dot(b.dir), 0, s); return B.addScaledVector(b.dir, -t).lengthSq() < r * r; };
      if (this.solid.hit(b.pos.x, b.pos.y, b.pos.z, .5)) { this.emit('spark', b); return false; }
      if (b.foe) { for (const p of this.players) if (p.alive && !p.out && near2(p, p.spin > 0 ? 8 : 3.6)) { if (p.spin > 0) { b.foe = false; b.own = p; b.t = 1.2; b.v = 380; b.dir.copy(this.leadDir(p, this.foes.find(f => f === b.src) || p.lock, 380)); b.dmg = 2; this.emit('deflect', b); return true; } this.hurt(p, b.dmg, b.own); this.emit('spark', b); return false; } return true; }
      for (const f of this.foes) if (!f.falling && b.last !== f && near2(f, f.r + (b.big ? 3 : 1.2))) { if (f.boss && f.kind === 'dreadnought' && !this.hull(f, b.pos)) continue; if (b.shot && b.shot !== this.lastHit) { this.lastHit = b.shot; this.hits++; } this.damage(f, b.dmg, b.own); this.emit('spark', b); if (!b.big) return false; b.last = f; }
      if (this.mode === 'duel') for (const p of this.players) if (p !== b.own && p.alive && near2(p, 4.2 + (b.big ? 2 : 0))) { if (p.spin > 0) return true; this.hurt(p, b.big ? 14 : 6, b.own); this.emit('spark', b); return false; } return true; });
  }
  hull(f, q) { B.copy(q).sub(f.pos); const along = clamp(B.dot(f.dir), -40, 40); return B.addScaledVector(f.dir, -along).length() < 17; }
  cast(dt) {
    this.nets = this.nets.filter(n => { n.t += dt; n.r = Math.min(24, 3 + n.t * 34); n.v = Math.max(90, n.v - 40 * dt); n.pos.addScaledVector(n.dir, n.v * dt); if (n.t > 2 || this.solid.hit(n.pos.x, n.pos.y, n.pos.z, 1)) { this.emit('netend', n); return false; }
      for (const f of this.foes) if (!f.falling && f.pos.distanceTo(n.pos) < n.r + f.r) { if (f.boss) { this.damage(f, 14, n.p); this.emit('netend', n); return false; } f.caught = true; this.damage(f, 99, n.p); this.emit('caught', f); }
      if (this.mode === 'duel') for (const p of this.active) if (p !== n.p && p.safe <= 0 && p.pos.distanceTo(n.pos) < n.r) { this.emit('caught', p); this.hurt(p, 60, n.p); return false; } return true; });
  }
  drop(pos, kind) { if (this.loot.length < 8) this.loot.push({ kind: kind || LUCK[Math.floor(Math.random() * LUCK.length)], pos: pos.clone(), t: 0 }); }
  gather(dt) {
    if ((this.lootT -= dt) <= 0) { this.lootT = rnd(9, 14); const p = this.active[Math.floor(Math.random() * this.active.length)]; if (p) { heading(p.yaw, clamp(p.pitch, -.2, .2), D); const f = this.solid.ray(p.pos, D, 320, 12); if (f > 200) this.drop(A.copy(p.pos).addScaledVector(D, f - 20)); } }
    this.loot = this.loot.filter(l => { l.t += dt; if (l.t > 26) return false; for (const p of this.active) { const d = l.pos.distanceTo(p.pos); if (d < 36) l.pos.lerp(p.pos, Math.min(1, dt * 5)); if (d < 11) { const k = l.kind, P = POWERS[k]; if (k === 'net') p.nets = Math.min(9, p.nets + P.nets); else if (k === 'fix') p.hp = Math.min(100, p.hp + 45); else p[k] = Math.min(24, p[k] + P.secs); this.emit('power', { p, kind: k }); return false; } } return true; });
  }
  // The city repeats, so anyone can be moved by a whole city width without noticing. This keeps two players within reach of each other and numbers small.
  regroup() {
    const [a, b] = this.players; if (b) for (const ax of ['x', 'z']) { const s = near(b.pos[ax], a.pos[ax]) - b.pos[ax]; if (s && Math.abs(b.pos[ax] - a.pos[ax]) > SPAN * .55) this.shift(ax, s, q => q === b || (q !== a && Math.abs(q.pos[ax] - b.pos[ax]) < Math.abs(q.pos[ax] - a.pos[ax]))); }
    for (const ax of ['x', 'z']) if (Math.abs(a.pos[ax]) > SPAN * 4) this.shift(ax, -Math.round(a.pos[ax] / SPAN) * SPAN, () => true);
  }
  shift(ax, s, who) { for (const q of [...this.players, ...this.foes, ...this.bolts, ...this.nets, ...this.loot]) if (who(q)) { q.pos[ax] += s; q.trail?.forEach(v => { v[ax] += s; }); } this.emit('shift', { ax, s, who }); }
}
