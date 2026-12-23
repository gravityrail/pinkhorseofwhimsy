// The whole game's rules, with no drawing, sound or browser in it. Fixed 60 steps a second.
// Positions: x along the street, z depth (0 far, zMax near), h height off the ground.
import { MOVES, ENEMIES } from './moves.js';
import { STAGES, TURTLES } from './stages.js';

export const DT = 1 / 60;
export const RULES = {
  perfect: 0.3,        // a hide this fresh when the blow lands is PERFECT
  hideMin: 0.25, hideGap: 0.18, curiosity: 3.2, peek: 0.6,
  walkZ: 0.75, comboTime: 6, biteReach: 25, biteDepth: 12, bobsNeeded: 3,
  kickSpeed: 235, kickPerfect: 300, rideSpeed: 330, friction: 118,
  swim: 128, dive: 270,
};
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const sgn = v => v < 0 ? -1 : 1;

export function createWorld({ stage = 0, turtles = ['gary'], viewW = 380, easy = false, seed = 1, carry = null } = {}) {
  const def = STAGES[stage];
  const W = {
    def, stage, viewW, easy, t: 0, cam: 0, zMax: def.water ? 168 : 64, water: !!def.water,
    turtles: [], enemies: [], shots: [], things: [], events: [], pops: [],
    wave: -1, lock: null, nextAttack: 0, waveT: 0, queue: [], tokens: 1, gap: 1, idle: 0,
    score: 0, combo: 0, comboT: 0, best: 0, perfects: 0, bites: 0, mates: 0, kos: 0,
    state: 'play', stateT: 0, seed: seed * 7919 + 17, ids: 1, slimeT: 0, hitstop: 0,
  };
  if (carry) Object.assign(W, { score: carry.score, best: carry.best });
  turtles.forEach((id, i) => {
    const d = TURTLES.find(t => t.id === id);
    W.turtles.push(makeTurtle(W, { player: i, name: d.name, look: id, hp: d.hp + (easy ? 2 : 0), speed: d.speed, bite: d.bite, x: 70 - i * 34, z: W.water ? 60 + i * 40 : 26 + i * 22 }));
  });
  for (const m of (carry && carry.mates) || []) addMate(W, m.name, W.turtles[0].x - 30, W.turtles[0].z + 10, W.turtles[0]);
  for (const s of def.things) W.things.push({ id: W.ids++, z: W.zMax / 2, t: 0, n: 1, bobs: 0, h: 0, ...s, max: s.n || 1 });
  return W;
}

function makeTurtle(W, o) {
  return { id: W.ids++, player: null, leader: null, on: null, tower: [], x: 0, z: 0, h: 0, vx: 0, vz: 0, vh: 0, face: 1, st: 0, state: 'walk',
    hold: false, wasHide: false, wasBite: false, wasBob: false, hideT: 0, gap: 0, cur: 0, inv: 0, bobT: 9, step: 0, bitten: false, can: {}, max: o.hp, ...o };
}
function addMate(W, name, x, z, leader) {
  const m = makeTurtle(W, { name, look: 'mate', hp: 2, speed: 26, bite: 1, x, z, leader: leader.id, inv: 1 });
  W.turtles.push(m); return m;
}
export const rnd = W => { W.seed = (W.seed * 1664525 + 1013904223) >>> 0; return W.seed / 4294967296; };
const emit = (W, type, o = {}) => W.events.push({ type, ...o });
const set = (o, state) => { o.state = state; o.st = 0; };
export const hidden = t => t.state === 'hide' || t.state === 'slide';
export const players = W => W.turtles.filter(t => t.player !== null);
export const active = t => t.state !== 'home' && t.state !== 'gone';
const byId = (W, id) => W.turtles.find(t => t.id === id);
export const matesOf = (W, p) => W.turtles.filter(t => t.leader === p.id && active(t));
export const move = e => MOVES[e.move];

const PASSERS = ['NORMAN', 'JOYCE', 'DEREK', 'WENDY', 'CLIVE', 'SHARON'];
const PRAISE = [[3, 'ADEQUATE!'], [5, 'QUITE GOOD!'], [8, 'VERY ORDINARY!'], [12, 'EXTREMELY ORDINARY!'], [18, 'UNREMARKABLE!!'], [25, 'PERFECTLY NORMAL!!!']];
function points(W, n, x, z, combo = 1) {
  if (combo) {
    const was = W.combo; W.combo += combo; W.comboT = RULES.comboTime; W.best = Math.max(W.best, W.combo);
    for (const [k, text] of PRAISE) if (was < k && W.combo >= k) emit(W, 'praise', { text, n: k });
  }
  const got = Math.round(n * (1 + Math.min(W.combo, 30) * 0.1) / 10) * 10;
  W.score += got; emit(W, 'score', { n: got, x, z });
}

// ---------- hurting things ----------
export function hurtTurtle(W, t, dmg, dir) {
  if (t.inv > 0 || hidden(t) || !active(t) || W.state !== 'play') return false;
  if (t.tower.length) { // whoever is on top takes it
    const m = byId(W, t.tower.pop()); m.on = null; m.h = 14; m.x = t.x - dir * 6;
    t.inv = 1; return hurtTurtle(W, m, dmg, dir) || true;
  }
  t.hp -= dmg; t.inv = 1.8; t.vx = dir * 60; set(t, 'hurt'); t.on = null;
  if (t.player !== null) { W.combo = 0; W.comboT = 0; }
  emit(W, 'ouch', { x: t.x, z: t.z, who: t.id, dir });
  if (t.hp <= 0) goHome(W, t);
  return true;
}
function goHome(W, t) {
  if (t.player !== null) {
    const m = matesOf(W, t)[0];
    if (m) { // a mate takes over
      emit(W, 'swap', { from: t.name, to: m.name, x: m.x, z: m.z });
      t.name = m.name; t.look = 'mate'; t.hp = 3; t.x = m.x; t.z = m.z; t.inv = 2.5; set(m, 'gone'); set(t, 'walk'); return;
    }
    t.hp = 0; t.back = 14;
  }
  set(t, 'home'); emit(W, 'home', { name: t.name, x: t.x, z: t.z });
  if (players(W).every(p => p.state === 'home')) { W.state = 'over'; W.stateT = 0; emit(W, 'over'); }
}
// dir and power throw them; `cause` is for score and sound
export function hurtEnemy(W, e, dmg, dir, power, cause) {
  if (e.state === 'ko' || e.h > 40) return;
  e.hp -= dmg; e.flash = 0.12; e.cause = cause; W.hitstop = Math.max(W.hitstop, dmg > 1 ? 0.07 : 0.03);
  emit(W, 'hit', { x: e.x, z: e.z, big: dmg > 1, cause, boss: !!e.boss });
  points(W, 50 * dmg, e.x, e.z);
  if (e.hp <= 0) {
    set(e, 'ko'); e.vx = dir * (e.boss ? 60 : Math.max(power, 110)); e.vh = 150; e.thrown = new Set([e.id]);
    points(W, e.score, e.x, e.z, 0); W.kos++; emit(W, 'ko', { x: e.x, z: e.z, boss: !!e.boss, kind: e.type });
    if (e.boss) bossDown(W);
    return;
  }
  if (e.boss) { if (dmg > 1 && e.state !== 'dizzy') { set(e, 'dizzy'); e.dizzy = 1.1; } return; }
  if (power > 0) { set(e, 'fly'); e.vx = dir * power * (e.big ? 0.5 : 1); e.vh = 95; e.thrown = new Set([e.id]); }
  else { set(e, 'stun'); e.stun = 0.9; }
}
function bossDown(W) {
  for (const e of W.enemies) if (e.state !== 'ko') { e.hp = 0; set(e, 'flee'); }
  W.queue = []; W.shots = [];
  W.state = 'clear'; W.stateT = 0; emit(W, 'clear');
}

// ---------- an attack meets a turtle ----------
function shellSlide(W, t, dir, speed, vz = 0) {
  const top = t.tower.map(id => byId(W, id)); t.tower = [];
  [t, ...top].forEach((s, i) => {
    s.on = null; s.h = i * 10; s.hideT = Math.max(s.hideT, 0); set(s, 'slide'); s.hit = {};
    s.vx = dir * speed * (1 - i * 0.05); s.vz = vz + (i ? (i % 2 ? 1 : -1) * 38 * Math.ceil(i / 2) : 0);
  });
  if (top.length) emit(W, 'scatter', { x: t.x, z: t.z, n: top.length + 1 });
  emit(W, 'boot', { x: t.x, z: t.z, speed });
}
function flipOver(W, t) {
  set(t, 'flip'); t.waggle = 0; t.h = 1; t.vh = 120; emit(W, 'flip', { x: t.x, z: t.z });
}
const strikeZone = (e, m, o) => (o.x - e.x) * e.face > -10 && (o.x - e.x) * e.face < m.range && Math.abs(o.z - e.z) < m.depth && o.h < 40;

function shellAnswer(W, t, key) { // returns true if the hide was fresh
  const perfect = t.hideT <= RULES.perfect;
  if (perfect) { W.perfects++; W.hitstop = 0.1; points(W, 100, t.x, t.z); emit(W, 'perfect', { x: t.x, z: t.z, key }); }
  else emit(W, 'block', { x: t.x, z: t.z, key });
  return perfect;
}
function strike(W, e) {
  const m = move(e), key = e.move, dir = e.face;
  emit(W, 'swing', { x: e.x, z: e.z, key });
  const inZone = W.turtles.filter(t => active(t) && !t.on && strikeZone(e, m, t));
  const shells = inZone.filter(hidden), soft = inZone.filter(t => !hidden(t));
  if (key !== 'shovel') for (const o of W.enemies) // friendly fire
    if (o !== e && !o.boss && o.state !== 'ko' && o.state !== 'fly' && strikeZone(e, { range: m.range, depth: 6 }, o) && (o.x - e.x) * dir > 6) {
      hurtEnemy(W, o, 1, dir, 90, 'friend'); emit(W, 'friendly', { x: o.x, z: o.z });
    }
  if (key === 'shovel') {
    if (inZone.length) { for (const t of inZone) if (t.inv <= 0) flipOver(W, t); }
    else { hurtEnemy(W, e, 2, -dir, 0, 'foot'); emit(W, 'ownfoot', { x: e.x, z: e.z }); }
    return;
  }
  for (const t of soft) hurtTurtle(W, t, m.dmg, dir);
  if (!shells.length) return;
  const t = shells[0], fresh = shellAnswer(W, t, key);
  if (key === 'kick') {
    for (const s of shells) shellSlide(W, s, dir, fresh ? RULES.kickPerfect : RULES.kickSpeed, (s.z - e.z) * 2);
    if (!e.boss) { e.hp -= 1; if (e.hp <= 0) hurtEnemy(W, e, 0, -dir, 60, 'toe'); else { set(e, 'hop'); e.stun = 1.3; } } else hurtEnemy(W, e, fresh ? 2 : 1, -dir, 0, 'toe');
  } else if (key === 'chain') {
    shellSlide(W, t, -dir, 250); t.hit = {};
  } else { // sword or hammer springs back
    if (key === 'hammer') { for (const s of shells) { s.h = 1; s.vh = 130; } emit(W, 'quake', { x: t.x, z: t.z }); }
    if (fresh) hurtEnemy(W, e, e.boss ? 2 : 3, -dir, 150, 'bounce');
    else hurtEnemy(W, e, 1, -dir, 0, 'bounce');
  }
}
function fire(W, e) {
  const m = move(e), y = m.shot === 'ball' ? 14 : 9;
  W.shots.push({ id: W.ids++, kind: m.shot, x: e.x + e.face * 20, z: e.z, h: y, vx: e.face * m.speed, vz: 0, depth: m.depth, dmg: m.dmg, from: e.id, mine: false, t: 0, hit: {} });
  emit(W, 'fire', { x: e.x, z: e.z, key: m.shot });
}
export function blast(W, x, z, r) {
  emit(W, 'blast', { x, z });
  for (const e of W.enemies) if (Math.abs(e.x - x) < r && Math.abs(e.z - z) < r * 0.7 && e.state !== 'ko') hurtEnemy(W, e, e.boss ? 2 : 3, sgn(e.x - x), 150, 'blast');
  for (const t of W.turtles) if (active(t) && !t.on && Math.abs(t.x - x) < r && Math.abs(t.z - z) < r * 0.7) {
    if (hidden(t)) { shellAnswer(W, t, 'bomb'); shellSlide(W, t, sgn(t.x - x), 210, (t.z - z) * 2); }
    else hurtTurtle(W, t, 1, sgn(t.x - x));
  }
  for (const m of W.things) if (m.type === 'mine' && !m.done && Math.abs(m.x - x) < r + 10 && Math.abs(m.z - z) < r + 10 && m.t > 0) { m.done = true; m.fuse = 0.12; }
}

// ---------- turtles ----------
const NO = { x: 0, y: 0, hide: false, bite: false, bob: false };
function stepTurtle(W, t, input) {
  t.st += DT; t.inv = Math.max(0, t.inv - DT); t.gap = Math.max(0, t.gap - DT); t.bobT += DT;
  const hide = input.hide, tapHide = hide && !t.wasHide, tapBite = input.bite && !t.wasBite, tapBob = input.bob && !t.wasBob;
  t.wasHide = hide; t.wasBite = input.bite; t.wasBob = input.bob;
  if (tapHide) t.want = 0.22; else t.want = Math.max(0, (t.want || 0) - DT); // a tap slightly too early still counts
  if (t.h > 0 || t.vh > 0) { t.h += t.vh * DT; t.vh -= 420 * DT; if (t.h <= 0) { t.h = 0; t.vh = 0; } }
  if (t.on) { const l = byId(W, t.on); t.x = l.x; t.z = l.z; t.face = l.face; t.state = hidden(l) ? 'hide' : 'walk'; t.hideT = l.hideT; t.step = l.step; return; }
  const free = t.state === 'walk';
  if (!hidden(t)) t.cur = Math.max(0, t.cur - DT * 1.6);
  if ((free || t.state === 'bob' || t.state === 'chomp') && t.want > 0 && t.gap <= 0) {
    t.want = 0; t.hideT = 0; set(t, 'hide'); emit(W, 'hide', { x: t.x, z: t.z, mate: t.player === null });
    if (W.water && Math.hypot(t.vx, t.vz) > 60) { // tuck in at speed: a torpedo
      const k = RULES.dive / Math.hypot(t.vx, t.vz); t.vx *= k; t.vz *= k; set(t, 'slide'); t.hit = {}; emit(W, 'dive', { x: t.x, z: t.z });
    }
    return;
  }
  switch (t.state) {
    case 'walk': {
      const len = Math.max(1, Math.hypot(input.x, input.y));
      const sx = input.x / len, sy = input.y / len;
      if (W.water) {
        const s = RULES.swim * (t.speed / 23);
        t.vx += (sx * s - t.vx) * 5 * DT; t.vz += (sy * s - t.vz) * 5 * DT;
      } else {
        const s = t.speed * (t.tower.length ? 0.85 : 1) * (t.hurry || 1);
        t.vx = sx * s; t.vz = sy * s * RULES.walkZ;
      }
      if (Math.abs(sx) > 0.2) t.face = sgn(sx);
      t.step += Math.hypot(t.vx, t.vz) * DT;
      if (tapBite) { set(t, 'chomp'); t.bitten = false; if (!W.water) t.vx = t.vz = 0; }
      else if (tapBob) { set(t, 'bob'); t.bobT = 0; bob(W, t); }
      break;
    }
    case 'chomp':
      if (!t.bitten && t.st > 0.14) { t.bitten = true; bite(W, t); }
      if (t.st > 0.36) set(t, 'walk');
      if (W.water) { t.vx *= 0.97; t.vz *= 0.97; }
      break;
    case 'bob': if (!W.water) t.vx = t.vz = 0; if (t.st > 0.38) set(t, 'walk'); break;
    case 'hide':
      t.hideT += DT; t.cur += DT; t.vx *= 0.94; t.vz *= 0.94;
      if (Math.abs(t.vx) < 3) t.vx = 0;
      if (t.cur > RULES.curiosity) { set(t, 'peek'); emit(W, 'peek', { x: t.x, z: t.z }); }
      else if (!hide && t.st > RULES.hideMin) { set(t, 'walk'); t.gap = RULES.hideGap; }
      break;
    case 'slide': {
      t.hideT += DT;
      const v = Math.hypot(t.vx, t.vz), brake = input.x * t.vx < -10 ? 3 : 1, fr = (W.water ? 150 : RULES.friction) * brake * DT;
      const k = v > fr ? (v - fr) / v : 0; t.vx *= k; t.vz *= k;
      t.vz = clamp(t.vz + input.y * 90 * DT, -120, 120);
      slideHits(W, t);
      if (v < 42) { t.hideT = 1; t.cur = Math.min(t.cur, 1.5); if (hide) t.state = 'hide'; else { set(t, 'walk'); t.gap = 0.05; } t.inv = Math.max(t.inv, 0.35); }
      break;
    }
    case 'peek': t.vx = t.vz = 0; if (t.st > RULES.peek) { set(t, 'walk'); t.cur = 0; } break;
    case 'hurt': t.vx *= 0.93; t.vz = 0; if (t.st > 0.5) set(t, 'walk'); break;
    case 'flip': {
      t.vx = t.vz = 0; const d = Math.abs(input.x) > 0.4 ? sgn(input.x) : 0;
      if ((d && d !== t.lastD) || tapBite || tapHide || tapBob) { t.waggle += 0.34; emit(W, 'waggle', { x: t.x, z: t.z }); }
      if (d) t.lastD = d;
      if (t.st > 0.3 && t.st + t.waggle > 2.6) { set(t, 'walk'); t.inv = 0.8; emit(W, 'righted', { x: t.x, z: t.z }); }
      break;
    }
  }
  for (const b of W.things) if (b.type === 'belt' && t.x > b.x && t.x < b.x + b.w) t.x += b.v * DT;
  t.x += t.vx * DT; t.z += t.vz * DT;
  const bounce = t.state === 'slide' ? 1 : 0;
  if (t.z < 2) { t.z = 2; t.vz = Math.abs(t.vz) * bounce; } if (t.z > W.zMax - 2) { t.z = W.zMax - 2; t.vz = -Math.abs(t.vz) * bounce; }
  const lo = W.cam + 12, hi = W.lock !== null ? W.cam + W.viewW - 12 : W.def.len;
  if (t.x < lo) { t.x = lo; if (bounce && W.lock !== null) { t.vx = Math.abs(t.vx) * 0.9; emit(W, 'wall', { x: t.x, z: t.z }); } }
  if (t.x > hi) { t.x = hi; if (bounce) { t.vx = -Math.abs(t.vx) * 0.9; emit(W, 'wall', { x: t.x, z: t.z }); } }
  for (const g of W.things) if ((g.type === 'salad' || g.type === 'ledge') && !g.done && t.x > g.x - 14 && t.x < g.x + 14) {
    t.x = g.x - 14; if (bounce && t.vx > 0) { t.vx *= -0.6; emit(W, 'wall', { x: t.x, z: t.z }); }
    if (g.type === 'ledge') tryLedge(W, t, g);
  }
}
function tryLedge(W, t, g) {
  if (t.player === null || W.lock !== null) return;
  if (!t.tower.length) { g.asked = true; return; }
  g.done = true; emit(W, 'climb', { x: g.x, z: t.z }); points(W, 500, g.x, t.z, 0);
  for (const o of W.turtles) if (active(o)) { o.x = Math.max(o.x, g.x + 18 - (o.leader ? 10 : 0)); o.h = 26; o.vh = 60; }
}
function slideHits(W, t) {
  const v = Math.hypot(t.vx, t.vz), dir = sgn(t.vx);
  for (const e of W.enemies) {
    if (e.state === 'ko' || e.state === 'fly' || e.h > 14 || (t.hit[e.id] || 0) > W.t) continue;
    if (Math.abs(e.x - t.x) < (e.big ? 24 : 17) && Math.abs(e.z - t.z) < (W.water ? 20 : 12)) {
      t.hit[e.id] = W.t + 0.6; t.vx *= e.boss ? -0.7 : 0.93;
      hurtEnemy(W, e, 2, dir, 130, 'bowl'); emit(W, 'bowl', { x: e.x, z: e.z });
    }
  }
  for (const o of W.turtles) if (o !== t && o.state === 'hide' && !o.on && Math.abs(o.x - t.x) < 18 && Math.abs(o.z - t.z) < 12 && v > 90) { // billiards
    shellSlide(W, o, dir, v * 0.95, (o.z - t.z) * 4); o.vx = dir * v * 0.95; t.vx *= 0.35; emit(W, 'clack', { x: o.x, z: o.z });
  }
  for (const m of W.things) if (m.type === 'mine' && !m.done && Math.abs(m.x - t.x) < 16 && Math.abs(m.z - t.z) < 16) { m.done = true; m.fuse = 0.02; }
}

// What B (bite) and C (bob) would do right now. Also lights up the buttons.
export function biteTarget(W, t) {
  const near = (o, r, d) => { const dx = (o.x - t.x) * t.face; return dx > -9 && dx < r && Math.abs(o.z - t.z) < d; };
  let r = RULES.biteReach + (W.water ? 8 : 0), d = RULES.biteDepth + (W.water ? 8 : 0);
  const s = W.shots.find(s => s.kind === 'bomb' && s.h < 8 && near(s, r, d)); if (s) return ['bomb', s];
  for (const type of ['food', 'jelly', 'rope']) { const f = W.things.find(f => f.type === type && !f.done && near(f, r + 2, type === 'rope' ? 18 : d + 2)); if (f) return [type, f]; }
  const g = W.things.find(g => g.type === 'salad' && !g.done && g.x - t.x < r + 6 && g.x > t.x); if (g && t.face > 0) return ['salad', g];
  const e = W.enemies.filter(e => e.h < 6 && !['ko', 'fly', 'down', 'flee', 'run'].includes(e.state) && near(e, r + (e.big ? 6 : 0), d)).sort((a, b) => Math.abs(a.x - t.x) - Math.abs(b.x - t.x))[0];
  return e ? ['ankle', e] : null;
}
function bite(W, t) {
  const got = biteTarget(W, t); if (!got) { emit(W, 'miss', { x: t.x, z: t.z }); return; }
  const [type, o] = got; emit(W, 'bite', { x: o.x, z: o.z, what: type, kind: o.kind });
  if (type === 'bomb') { o.dead = true; points(W, 500, o.x, o.z); emit(W, 'spicy', { x: o.x, z: o.z }); }
  else if (type === 'food' || type === 'jelly') {
    o.done = true; const heal = o.kind === 'sandwich' ? 3 : o.kind === 'strawberry' ? 1 : 2;
    t.hp = Math.min(t.max, t.hp + heal); points(W, o.kind === 'strawberry' ? 1000 : 200, o.x, o.z, 0); emit(W, 'eat', { x: o.x, z: o.z, heal, kind: o.kind || 'jelly' });
  } else if (type === 'rope') {
    o.done = true; o.fall = 0.45; emit(W, 'snap', { x: o.x, z: o.z });
  } else if (type === 'salad') {
    o.n -= t.bite; points(W, 50, o.x, t.z, 0); if (o.n <= 0) { o.done = true; t.hp = Math.min(t.max, t.hp + 1); emit(W, 'salad', { x: o.x, z: t.z }); }
  } else {
    W.bites++;
    const calm = o.biteCd > W.t && !(o.boss && o.state === 'dizzy');
    if (calm) { emit(W, 'tough', { x: o.x, z: o.z }); return; }
    const dizzy = o.state === 'dizzy'; o.biteCd = W.t + (dizzy ? 0.5 : 4);
    hurtEnemy(W, o, t.bite, t.face, 0, 'ankle');
    if (o.state !== 'ko' && !dizzy) { set(o, 'hop'); o.stun = o.boss ? 1 : 1.5; }
  }
}
export function bobTarget(W, t) {
  const w = W.things.find(w => w.type === 'wild' && !w.done && Math.abs(w.x - t.x) < 44 && Math.abs(w.z - t.z) < (W.water ? 44 : 30));
  if (w) return ['wild', w];
  if (!W.water && t.tower.length) return ['down', t];
  if (!W.water && matesOf(W, t).some(m => !m.on && Math.abs(m.x - t.x) < 90 && m.state === 'walk')) return ['tower', t];
  return null;
}
function bob(W, t) {
  const got = bobTarget(W, t); emit(W, 'bob', { x: t.x, z: t.z });
  if (!got) return;
  if (got[0] === 'wild') {
    const w = got[1]; if (W.t - (w.last || -9) > 4) w.bobs = 0;
    w.last = W.t; w.bobs++; w.reply = 0.35; emit(W, 'reply', { x: w.x, z: w.z, n: w.bobs });
    if (w.bobs >= RULES.bobsNeeded) {
      w.done = true; W.mates++; const m = addMate(W, w.name, w.x, w.z, t); points(W, 500, w.x, w.z, 0); emit(W, 'mate', { x: m.x, z: m.z, name: w.name });
    }
  } else if (got[0] === 'down') {
    for (const id of t.tower) { const m = byId(W, id); m.on = null; m.x = t.x - 20 * t.face; m.z = clamp(t.z + 8, 2, W.zMax - 2); m.h = 10; } t.tower = []; emit(W, 'unstack', { x: t.x, z: t.z });
  } else {
    for (const m of matesOf(W, t)) if (!m.on && Math.abs(m.x - t.x) < 90 && m.state === 'walk') { m.on = t.id; t.tower.push(m.id); }
    emit(W, 'stack', { x: t.x, z: t.z, n: t.tower.length + 1 });
  }
}
function mateInput(W, m) {
  const l = byId(W, m.leader), peers = matesOf(W, l), i = peers.indexOf(m);
  const tx = l.x - l.face * (28 + i * 24), tz = clamp(l.z + (i % 2 ? -14 : 14), 4, W.zMax - 4);
  const dx = tx - m.x, dz = tz - m.z, far = Math.hypot(dx, dz);
  m.hurry = far > 60 ? 1.5 : 1;
  return { x: Math.abs(dx) > 8 ? clamp(dx / 12, -1, 1) : 0, y: Math.abs(dz) > 5 ? clamp(dz / 10, -1, 1) : 0, hide: hidden(l) && l.st > 0.03, bite: false, bob: false };
}

// ---------- enemies ----------
export function spawn(W, type, side = 'R', o = {}) {
  const d = ENEMIES[type];
  const e = { ...d, id: W.ids++, type, maxHp: d.hp, x: side === 'L' ? W.cam - 28 : side === 'D' ? W.cam + W.viewW * (0.25 + rnd(W) * 0.5) : W.cam + W.viewW + 28, z: W.zMax * (0.15 + rnd(W) * 0.7), h: side === 'D' ? 190 : 0,
    vx: 0, vz: 0, vh: 0, face: side === 'L' ? 1 : -1, state: side === 'D' ? 'drop' : 'prowl', st: 0, cool: 0.4, plan: 0, tx: 0, tz: 0, mi: 0, step: 0, flash: 0, biteCd: 0, side: side === 'L' ? -1 : 1, ...o };
  e.move = e.moves[0]; W.enemies.push(e); emit(W, 'enter', { x: e.x, z: e.z, kind: type, boss: !!e.boss }); return e;
}
const windTime = (W, e) => move(e).wind * (W.easy ? 1.35 : 1) * (e.boss && e.hp < e.maxHp / 2 ? 0.9 : 1);
function nearestTurtle(W, e) {
  let best = null, bd = 1e9;
  for (const t of W.turtles) if (active(t) && !t.on) { const d = Math.abs(t.x - e.x) + Math.abs(t.z - e.z) + (t.player === null ? 160 : 0) + (t.state === 'flip' ? 120 : 0); if (d < bd) { bd = d; best = t; } }
  return best;
}
function newPlan(W, e, t) {
  const r = rnd(W); e.plan = 0.9 + rnd(W) * 1.1;
  if (r < 0.16) { e.mood = 'taunt'; e.plan = 0.8; emit(W, 'taunt', { x: e.x, z: e.z }); return; }
  e.mood = r < 0.34 ? 'cross' : r < 0.52 ? 'feint' : 'prowl';
  if (e.mood === 'cross') e.side = -e.side;
  const far = move(e).min ? 95 : 60;
  e.tx = t.x + e.side * (e.mood === 'feint' ? 34 : far + rnd(W) * 45);
  e.tz = clamp(t.z + (rnd(W) - 0.5) * (W.water ? 130 : 62), 3, W.zMax - 3);
}
function go(W, e, tx, tz, speed) {
  if (!e.ride) tx = clamp(tx, W.cam + 16, W.cam + W.viewW - 16);
  const dx = tx - e.x, dz = tz - e.z, d = Math.hypot(dx, dz);
  if (d < 2) { e.vx = e.vz = 0; return true; }
  const s = Math.min(speed, d * 8); e.vx = dx / d * s; e.vz = dz / d * s * (W.water ? 1 : 0.8); return d < 5;
}
function stepEnemy(W, e) {
  e.st += DT; e.flash = Math.max(0, e.flash - DT); e.cool -= DT;
  const m = move(e), t = nearestTurtle(W, e);
  switch (e.state) {
    case 'drop': e.h -= 150 * DT; if (e.h <= 0) { e.h = 0; set(e, 'prowl'); emit(W, 'land', { x: e.x, z: e.z }); } break;
    case 'prowl': {
      if (!t || W.state !== 'play') { e.vx = e.vz = 0; break; }
      e.face = sgn(t.x - e.x);
      if (e.ride) return rider(W, e, t);
      if ((e.plan -= DT) <= 0) newPlan(W, e, t);
      if (e.mood === 'taunt') { e.vx = e.vz = 0; } else go(W, e, e.tx, e.tz, e.speed * (e.mood === 'cross' ? 1.35 : 1));
      if (e.cool <= 0 && W.t >= W.nextAttack && onScreen(W, e) && t.inv < 0.5 && busy(W) < W.tokens && (m.answer !== 'move' || busy(W) === 0) && !W.enemies.some(o => o.state === 'approach' || o.state === 'wind' ? move(o).answer === 'move' : false)) {
        set(e, 'approach'); e.goal = t.id; W.nextAttack = W.t + W.gap * (0.8 + rnd(W) * 0.5) * (W.easy ? 1.3 : 1);
      }
      break;
    }
    case 'approach': {
      const g = byId(W, e.goal); if (!g || !active(g) || e.st > 5) { set(e, 'prowl'); e.cool = 0.5; break; }
      let side = sgn(e.x - g.x), dist = Math.abs(e.x - g.x);
      const want = m.min ? clamp(dist, m.min + 12, Math.min(m.range - 20, W.viewW * 0.6)) : m.range * 0.68;
      if (g.x + side * want < W.cam + 16 || g.x + side * want > W.cam + W.viewW - 16) side = -side;
      e.face = sgn(g.x - e.x) || 1;
      const there = go(W, e, g.x + side * want, g.z, e.speed * 1.45);
      if (m.range > 390 || there || (Math.abs(e.z - g.z) < 3 && dist < m.range * 0.8 && dist >= (m.min || 14))) { e.vx = e.vz = 0; e.reps = m.repeat || 1; set(e, 'wind'); e.wind = windTime(W, e); emit(W, 'wind', { x: e.x, z: e.z, key: e.move, answer: m.answer }); }
      break;
    }
    case 'wind': e.vx = e.vz = 0; if (e.st >= e.wind) act(W, e, m); break;
    case 'run': {
      e.x += 0; for (const o of W.turtles) if (active(o) && !o.on && !e.hit[o.id] && Math.abs(o.x - e.x) < 16 && Math.abs(o.z - e.z) < m.depth && o.h < 20) {
        e.hit[o.id] = 1;
        if (hidden(o)) { const fresh = shellAnswer(W, o, 'charge'); emit(W, 'trip', { x: e.x, z: e.z }); o.vx = 0; if (o.state === 'slide') o.vx = -e.face * 60; hurtEnemy(W, e, fresh ? (e.boss ? 2 : 3) : (e.boss ? 1 : 2), e.face, 190, 'trip'); if (e.state === 'run') { set(e, 'dizzy'); e.dizzy = 1; } e.vx = e.boss ? 0 : e.vx; return; }
        hurtTurtle(W, o, m.dmg, e.face);
      }
      for (const o of W.enemies) if (o !== e && !o.boss && !e.hit[o.id] && ['prowl', 'stun', 'hop', 'dizzy', 'wind', 'approach'].includes(o.state) && Math.abs(o.x - e.x) < 14 && Math.abs(o.z - e.z) < 7) { e.hit[o.id] = 1; hurtEnemy(W, o, 1, e.face, 110, 'friend'); emit(W, 'friendly', { x: o.x, z: o.z }); }
      if ((e.face > 0 && e.x > W.cam + W.viewW - 14) || (e.face < 0 && e.x < W.cam + 14)) { emit(W, 'crash', { x: e.x, z: e.z }); hurtEnemy(W, e, 1, -e.face, 0, 'wall'); if (e.state !== 'ko') { set(e, 'dizzy'); e.dizzy = 1.5; } e.vx = 0; }
      break;
    }
    case 'rec': e.vx = e.vz = 0; if (e.st > e.rec) done(W, e); break;
    case 'stun': case 'hop': e.vx *= 0.9; e.vz = 0; if (e.st > e.stun) done(W, e); break;
    case 'dizzy': e.vx = e.vz = 0; if (e.st > e.dizzy) done(W, e); break;
    case 'fly': case 'ko':
      e.h += e.vh * DT; e.vh -= 420 * DT; e.vz = 0;
      if (e.h <= 0) { e.h = 0; e.vh = 0; e.vx *= 0.86; if (e.state === 'fly' && e.st > 0.3) { set(e, 'down'); emit(W, 'thud', { x: e.x, z: e.z }); } }
      else for (const o of W.enemies) if (!e.thrown.has(o.id) && !['ko', 'fly', 'down'].includes(o.state) && Math.abs(o.x - e.x) < 18 && Math.abs(o.z - e.z) < 13 && o.h < 30) { e.thrown.add(o.id); hurtEnemy(W, o, 1, sgn(e.vx), o.boss ? 0 : 90, 'body'); }
      if (e.state === 'ko' && e.st > (e.boss ? 3 : 1.1)) e.dead = true;
      if (e.state === 'ko') { e.x += e.vx * DT; return; }
      break;
    case 'down': e.vx = 0; if (e.st > 0.7) done(W, e); break;
    case 'flee': e.face = e.side; e.vx = e.side * 130; if (!onScreen(W, e, -40)) e.dead = true; break;
  }
  e.x += e.vx * DT; e.z = clamp(e.z + e.vz * DT, 2, W.zMax - 2); e.step += Math.hypot(e.vx, e.vz) * DT;
  if (onScreen(W, e, 12)) e.inside = true;
  if (e.inside && W.lock !== null && e.state !== 'flee') e.x = clamp(e.x, W.cam + 10, W.cam + W.viewW - 10);
}
export const onScreen = (W, e, pad = 6) => e.x > W.cam + pad && e.x < W.cam + W.viewW - pad;
const busy = W => W.enemies.filter(e => ['approach', 'wind', 'run'].includes(e.state)).length;
function done(W, e) {
  set(e, 'prowl'); e.cool = e.boss ? 0.5 : 0.9 + rnd(W) * 0.8; e.plan = 0;
  if (e.moves.length > 1 || e.late) { const list = e.late && e.hp < e.maxHp / 2 ? e.late : e.moves; if (list !== e.list) { e.list = list; e.mi = -1; if (list === e.late) emit(W, 'rage', { x: e.x, z: e.z, name: e.name }); } e.mi = (e.mi + 1) % list.length; e.move = list[e.mi]; }
}
function act(W, e, m) {
  const key = e.move, again = () => { if (['wind'].includes(e.state)) { if (--e.reps > 0) { e.st = 0; e.wind = m.again * (W.easy ? 1.35 : 1); emit(W, 'wind', { x: e.x, z: e.z, key, answer: m.answer }); } else { set(e, 'rec'); e.rec = m.rec; } } };
  if (m.shot) { fire(W, e); again(); }
  else if (key === 'charge') { set(e, 'run'); e.vx = e.face * m.speed; e.hit = {}; emit(W, 'charge', { x: e.x, z: e.z }); }
  else if (key === 'bomb') {
    const g = nearestTurtle(W, e); if (g) { const d = clamp(g.x + e.face * -13 - e.x, -200, 200); W.shots.push({ id: W.ids++, kind: 'bomb', x: e.x, z: e.z, h: 40, vh: 70, vx: d / 0.62, vz: (g.z - e.z) / 0.62, t: 0, fuse: W.easy ? 3 : 2.4, from: e.id, hit: {} }); }
    emit(W, 'throw', { x: e.x, z: e.z }); again();
  } else if (key === 'salad') { for (let i = 0; i < 2; i++) W.things.push({ id: W.ids++, type: 'food', kind: i ? 'strawberry' : 'lettuce', x: clamp(e.x + e.face * (50 + i * 45), W.cam + 30, W.cam + W.viewW - 30), z: 12 + rnd(W) * (W.zMax - 24), h: 90, t: 0 }); emit(W, 'throw', { x: e.x, z: e.z, food: true }); again(); }
  else if (key === 'call') { if (W.enemies.filter(o => !o.boss && o.state !== 'ko').length < 3) e.call.forEach((k, i) => spawn(W, k, i % 2 ? 'R' : 'L')); emit(W, 'call', { x: e.x, z: e.z }); again(); }
  else if (key === 'slime') { W.slimeT = 2.4; emit(W, 'slime', { x: e.x, z: e.z }); set(e, 'dizzy'); e.dizzy = 3.6; }
  else { strike(W, e); again(); }
}
// Between fights a kicker offers a lift. He only kicks a shell, so walking is always a choice.
function rider(W, e, t) {
  if (W.lock !== null || e.st > 16) { set(e, 'flee'); e.side = -1; return; }
  const there = go(W, e, t.x - 20, t.z, e.speed * 1.3); e.x += e.vx * DT; e.z += e.vz * DT; e.step += Math.abs(e.vx) * DT;
  if (there && !e.ready) { e.ready = true; emit(W, 'offer', { x: e.x, z: e.z }); }
  if (Math.abs(e.x - (t.x - 20)) < 6 && Math.abs(e.z - t.z) < 6 && t.state === 'hide') {
    if ((e.kickT = (e.kickT || 0) + DT) > 0.45) {
      e.face = 1; for (const s of W.turtles) if (s.state === 'hide' && !s.on && s.x > e.x - 40 && s.x - e.x < 60) shellSlide(W, s, 1, RULES.rideSpeed, 0);
      emit(W, 'swing', { x: e.x, z: e.z, key: 'kick' }); set(e, 'hop'); e.stun = 1.2; e.ride = false; e.leaving = true;
    }
  } else e.kickT = 0;
}

// ---------- shots and things ----------
function stepShot(W, s) {
  s.t += DT; s.x += s.vx * DT; s.z = clamp(s.z + s.vz * DT, 1, W.zMax - 1);
  if (s.kind === 'bomb') {
    s.vh -= 330 * DT; s.h += s.vh * DT; if (s.h <= 0) { s.h = 0; s.vx = s.vz = 0; if (s.vh < -40) { s.vh *= -0.3; emit(W, 'thud', { x: s.x, z: s.z }); } else s.vh = 0; }
    if (s.t > s.fuse) { s.dead = true; blast(W, s.x, s.z, 42); } return;
  }
  if (s.up) { s.h += 160 * DT; if (s.h > 200) s.dead = true; return; }
  if (s.x < W.cam - 40 || s.x > W.cam + W.viewW + 40) { s.dead = true; return; }
  for (const e of W.enemies) if ((s.mine || e.id !== s.from) && !s.hit[e.id] && !['ko', 'fly', 'flee', 'down'].includes(e.state) && e.h < 20 && Math.abs(e.x - s.x) < (e.big ? 18 : 11) && Math.abs(e.z - s.z) < (s.mine ? 14 : 7)) {
    s.hit[e.id] = 1; hurtEnemy(W, e, s.mine ? (e.boss ? 2 : 3) : 1, sgn(s.vx), 130, s.mine ? 'ricochet' : 'friend');
    if (!s.mine) emit(W, 'friendly', { x: e.x, z: e.z }); if (s.kind !== 'ball') { s.dead = true; return; }
  }
  if (!s.mine) for (const t of W.turtles) if (active(t) && !t.on && !s.hit[t.id] && Math.abs(t.x - s.x) < 14 && Math.abs(t.z - s.z) < s.depth && t.h < 26) {
    s.hit[t.id] = 1;
    if (hidden(t)) {
      const fresh = shellAnswer(W, t, s.kind);
      if (fresh || s.kind === 'ball') { s.mine = true; s.vx *= -1.4; s.hit = {}; const e = W.enemies.find(e => e.id === s.from); if (e) s.vz = (e.z - s.z) / Math.max(0.2, Math.abs(e.x - s.x) / Math.abs(s.vx)); }
      else { const e = W.enemies.find(e => e.id === s.from); s.up = true; s.vx *= -0.5; if (e && e.state !== 'ko') hurtEnemy(W, e, 1, -sgn(s.vx), 0, 'ricochet'); }
      return;
    }
    if (hurtTurtle(W, t, s.dmg, sgn(s.vx)) && s.kind !== 'ball') { s.dead = true; return; }
  }
}
function stepThing(W, o) {
  o.t += DT; if (o.reply) o.reply = Math.max(0, o.reply - DT);
  if (o.type === 'food' && o.h > 0) o.h = Math.max(0, o.h - 140 * DT);
  if (o.type === 'jelly') o.z += Math.sin(o.t * 1.4 + o.x) * 9 * DT;
  if (o.type === 'mine') {
    if (!o.done) { o.z += Math.sin(o.t * 1.1 + o.x) * 7 * DT; for (const t of W.turtles) if (active(t) && Math.abs(t.x - o.x) < 15 && Math.abs(t.z - o.z) < 15) { o.done = true; o.fuse = 0.45; emit(W, 'arm', { x: o.x, z: o.z }); } }
    else if (o.fuse > 0 && (o.fuse -= DT) <= 0) blast(W, o.x, o.z, 40);
  }
  if (o.type === 'rope' && o.fall > 0 && (o.fall -= DT) <= 0) {
    o.landed = true; emit(W, 'smash', { x: o.x, z: W.zMax / 2, drop: o.drop });
    for (const e of W.enemies) if (Math.abs(e.x - o.x) < 46 && e.state !== 'ko') hurtEnemy(W, e, e.boss ? 4 : 5, sgn(e.x - o.x), 130, 'drop');
    for (const t of W.turtles) if (hidden(t) && Math.abs(t.x - o.x) < 40) shellSlide(W, t, sgn(t.x - o.x) , 180);
  }
}

// ---------- the step ----------
export function step(W, inputs) {
  W.events.length = 0;
  if (W.hitstop > 0) { W.hitstop -= DT; for (const [i, p] of players(W).entries()) { const n = inputs[i] || NO; if (n.hide && !p.wasHide) p.want = 0.3; } return W; }
  W.t += DT; W.stateT += DT;
  if (W.comboT > 0 && (W.comboT -= DT) <= 0) { if (W.combo > 2) emit(W, 'comboend', { n: W.combo }); W.combo = 0; }
  if (W.slimeT > 0 && (W.slimeT -= DT) <= 0) emit(W, 'nothing');
  const ps = players(W);
  for (const t of W.turtles) {
    if (t.state === 'gone') continue;
    if (t.state === 'home') { t.st += DT; if (t.player !== null && W.state === 'play' && (t.back -= DT) <= 0) { const f = ps.find(p => p !== t && active(p)); if (f) { t.hp = 3; t.x = f.x - 26; t.z = f.z; t.inv = 3; t.look = t.look; set(t, 'walk'); emit(W, 'back', { name: t.name, x: t.x, z: t.z }); } } continue; }
    let input = t.player !== null ? inputs[t.player] || NO : mateInput(W, t);
    if (W.state === 'clear') input = W.stateT > 2.2 && !W.water ? { ...NO, x: 1 } : W.stateT > 2.2 ? { ...NO, x: 1 } : NO;
    stepTurtle(W, t, input);
    if (t.player !== null) { const b = biteTarget(W, t), c = bobTarget(W, t); t.can = { bite: b && b[0], bob: c && c[0] }; }
  }
  W.turtles = W.turtles.filter(t => t.player !== null || t.state !== 'gone' && !(t.state === 'home' && t.st > 4));
  for (const e of W.enemies) { stepEnemy(W, e); if (e.leaving && e.state === 'prowl') { set(e, 'flee'); e.side = -1; } }
  for (const s of W.shots) stepShot(W, s);
  for (const o of W.things) stepThing(W, o);
  W.enemies = W.enemies.filter(e => !e.dead); W.shots = W.shots.filter(s => !s.dead);
  if (W.state === 'play') direct(W);
  // camera
  const live = ps.filter(active); if (live.length) {
    const lead = Math.max(...live.map(p => p.x)), next = W.def.waves[W.wave + (W.lock === null ? 1 : 0)];
    const goal = Math.min(lead - W.viewW * 0.42, next ? next.x : W.def.len - W.viewW);
    if (goal > W.cam) W.cam = Math.min(goal, W.cam + Math.max(60, (goal - W.cam) * 6) * DT);
  }
  return W;
}
function direct(W) { // waves, lifts, and the GO arrow
  const next = W.def.waves[W.wave + 1];
  if (W.lock === null) {
    W.idle += DT;
    const wall = W.things.find(g => g.type === 'ledge' && g.asked && !g.done), p0 = players(W).find(active);
    if (wall && p0 && !players(W).some(p => matesOf(W, p).length) && !W.things.some(w => w.type === 'wild' && !w.done && w.x > W.cam + 10 && Math.abs(w.x - wall.x) < 160)) { // never stuck: someone always wanders by
      W.things.push({ id: W.ids++, type: 'wild', x: Math.max(W.cam + 24, wall.x - 60), z: clamp(p0.z + 16, 8, W.zMax - 6), t: 0, h: 0, n: 1, bobs: 0, name: PASSERS[Math.floor(rnd(W) * PASSERS.length)] });
      emit(W, 'passer');
    }
    if (next && W.cam >= next.x - 0.5) {
      W.wave++; W.lock = next.x; W.waveT = 0; W.queue = next.list.slice(); W.tokens = next.tokens; W.gap = next.gap; W.nextAttack = W.t + 1.2; W.idle = 0;
      for (const e of W.enemies) if (e.ride) { set(e, 'flee'); e.side = -1; }
      emit(W, 'wave', { n: W.wave, boss: next.boss });
    } else if (!W.water && next && W.wave >= 0 && next.x - W.cam > 60 && W.idle > 1.6 && !W.enemies.length && W.idle > (W.liftAt || 0)) {
      spawn(W, 'boots', 'L', { ride: true, hp: 1 }); W.liftAt = W.idle + 9;
    }
    return;
  }
  W.waveT += DT;
  const live = W.enemies.filter(e => e.state !== 'ko');
  if (W.queue.length && (W.queue[0][0] <= W.waveT || (!live.length && W.waveT > 1)) && live.length < 5) { if (W.queue[0][0] > W.waveT) W.waveT = W.queue[0][0]; const [, type, side] = W.queue.shift(); spawn(W, type, side); }
  else if (!W.queue.length && !live.length && !W.def.waves[W.wave].boss) { W.lock = null; W.idle = 0; W.liftAt = 0; emit(W, 'go', { n: W.wave }); }
}
export function revive(W) { // INSERT COIN
  for (const p of players(W)) { p.hp = p.max; p.inv = 3; p.h = 0; set(p, 'walk'); p.x = clamp(p.x, W.cam + 40, W.cam + W.viewW - 40); }
  W.score = Math.floor(W.score / 20) * 10; W.combo = 0; W.shots = []; W.state = 'play'; W.nextAttack = W.t + 2; emit(W, 'coin');
}
export const carryOver = W => ({ score: W.score, best: W.best, mates: W.turtles.filter(t => t.player === null && active(t)).slice(0, 3).map(t => ({ name: t.name })) });
