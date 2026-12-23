// Draws a world, and turns its events into sparks, words, shakes and sounds.
import { rect, disc, limb, text, textW } from './pix.js';
import * as art from './art.js';
import { backdrop } from './street.js';
import { move, hidden, friendsOf, players, active, RULES } from '../sim/world.js';
import { fx } from '../audio/audio.js';

const V = { W: 380, H: 224, y0: 146 };
let parts = [], pops = [], shake = 0, banner = null, flash = 0, ghosts = [], home = [];
export const view = V;
export function resize(W, H) { V.W = W; V.H = H; }
export function reset() { parts = []; pops = []; shake = 0; banner = null; flash = 0; ghosts = []; home = []; }
const sx = (w, x) => Math.round(x - w.cam), sy = (w, z, h = 0) => Math.round(V.y0 + z - h);
const pop = (s, x, z, col, o = {}) => { // keep the words readable: few at once, never on top of each other
  if (pops.filter(p => p.s === s && p.t < 0.4).length > 1) return; if (pops.length > 7) pops.shift();
  let h = o.h || 20; for (let i = 0; i < 3; i++) if (pops.some(p => Math.abs(p.x - x) < 50 && Math.abs((p.z - p.h - p.t * 14) - (z - h)) < 10)) h += 11;
  pops.push({ s, x, z, col, t: 0, life: 0.9, ...o, h }); };
function burst(x, z, h, n, cols, sp = 90, o = {}) { if (parts.length > 260) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = sp * (0.4 + Math.random() * 0.8); parts.push({ x, z, h, vx: Math.cos(a) * v, vh: Math.sin(a) * v * 0.8 + 30, t: 0, life: 0.25 + Math.random() * 0.35, c: cols[i % cols.length], s: 2 + Math.random() * 2 | 0, g: 260, ...o }); } }
const say = (s, sub = '', life = 1.6, col = ['#fff6c9', '#ff9a3f']) => { banner = { s, sub, t: 0, life, col }; };
export { say };

const COMPLAINT = ['OW!', 'MY NOSE!', 'OOF!', 'NOT FAIR!', 'MY FOOT!', 'IT IS A ROCK!', 'MUMMY!'];
export function react(w) {
  for (const e of w.events) switch (e.type) {
    case 'hide': if (!e.friend) fx('hide'); burst(e.x, e.z, 4, 4, ['#cdbb9a'], 40); break;
    case 'dive': fx('splash'); burst(e.x, e.z, 8, 8, ['#aef6ff', '#fff'], 70, { g: -60 }); break;
    case 'perfect': fx('perfect'); shake = 5; burst(e.x, e.z, 12, 18, ['#fff', '#ffd23f', '#46d95b'], 150); parts.push({ ring: 1, x: e.x, z: e.z, h: 10, t: 0, life: 0.3, c: '#fff' }); pop('PERFECT!', e.x, e.z, ['#fff', '#ffd23f'], { h: 44 }); break;
    case 'block': fx('block'); burst(e.x, e.z, 12, 7, ['#fff', '#ffd23f'], 90); pop('CLANG', e.x, e.z, '#d9d4ff', { h: 40, life: 0.6 }); break;
    case 'hit': fx('hit'); if (e.big) { shake = Math.max(shake, 3); burst(e.x, e.z, 30, 8, ['#fff', '#ffd23f', '#ff7a3f'], 110); } break;
    case 'ko': fx('ko'); pop(COMPLAINT[Math.random() * COMPLAINT.length | 0], e.x, e.z, '#fff', { h: 74, life: 1 }); if (e.boss) { shake = 14; flash = 0.3; fx('blast'); } break;
    case 'bowl': fx('bowl'); shake = Math.max(shake, 4); break;
    case 'boot': fx('boot'); burst(e.x, e.z, 6, 8, ['#cdbb9a', '#fff'], 80); break;
    case 'scatter': pop(e.n + '-WAY SPLIT!', e.x, e.z, ['#fff', '#ff7ab8'], { h: 54, life: 1.2 }); break;
    case 'trip': fx('bowl'); pop('TRIPPED!', e.x, e.z, '#ffd23f', { h: 56 }); break;
    case 'friendly': pop('SORRY!', e.x, e.z, '#ff9a9a', { h: 70 }); break;
    case 'ownfoot': pop('OWN FOOT!', e.x, e.z, '#ffd23f', { h: 70 }); fx('thud'); break;
    case 'ouch': fx('ouch'); shake = 6; burst(e.x, e.z, 14, 9, ['#ff5a5a', '#fff'], 100); break;
    case 'bite': fx(e.what === 'food' || e.what === 'jelly' ? 'eat' : 'bite'); if (e.what === 'salad') burst(e.x - 8, e.z, 14, 8, ['#46d95b', '#8fe05a', '#2f8a3a'], 80); if (e.what === 'ankle') pop('CHOMP', e.x, e.z, '#ff7a7a', { h: 24 }); if (e.what === 'rope') pop('SNIP', e.x, e.z, '#fff', { h: 40 }); break;
    case 'miss': fx('hide'); break;
    case 'tough': fx('clack'); pop('NO GRIP', e.x, e.z, '#b8b0d8', { h: 24, life: 0.5 }); break;
    case 'eat': pop(e.heal > 2 ? 'SANDWICH!!' : 'NICE', e.x, e.z, '#8fe05a', { h: 26 }); break;
    case 'spicy': fx('eat'); pop('SPICY!', e.x, e.z, '#ff7a3f', { h: 26, life: 1.2 }); break;
    case 'salad': fx('praise'); pop('DELICIOUS. ONWARDS.', e.x, e.z, '#8fe05a', { h: 50, life: 1.6 }); break;
    case 'friend': fx('friend'); say(e.name + ' JOINS IN', 'HELLO, ' + e.name, 2, ['#fff', '#8fe05a']); break;
    case 'passer': pop('ALL RIGHT?', w.cam + 40, 30, '#fff', { h: 34, life: 2 }); break;
    case 'climb': fx('friend'); pop('UP WE GO', e.x, e.z, '#8fe8ff', { h: 60, life: 1.3 }); break;
    case 'wind': fx(e.answer === 'move' ? 'windbad' : 'wind'); break;
    case 'swing': fx('swing'); break;
    case 'fire': fx(e.key === 'laser' ? 'laser' : 'throw'); break;
    case 'throw': fx('throw'); break;
    case 'charge': fx('charge'); break;
    case 'crash': fx('bowl'); shake = 5; pop('WALL!', e.x, e.z, '#ffd23f', { h: 70 }); break;
    case 'flip': fx('flip'); pop('WIGGLE!', e.x, e.z, '#ff7a7a', { h: 40, life: 1.6 }); break;
    case 'waggle': fx('pick'); break;
    case 'clack': fx('clack'); burst(e.x, e.z, 8, 5, ['#fff'], 80); break;
    case 'wall': fx('thud'); break;
    case 'land': case 'thud': fx('thud'); burst(e.x, e.z, 2, 4, ['#cdbb9a'], 50); break;
    case 'blast': fx('blast'); shake = 9; burst(e.x, e.z, 10, 26, ['#fff', '#ffd23f', '#ff7a3f', '#5a4a4a'], 170); parts.push({ ring: 2, x: e.x, z: e.z, h: 8, t: 0, life: 0.35, c: '#ffd23f' }); break;
    case 'snap': fx('hide'); break;
    case 'smash': fx('blast'); shake = 12; burst(e.x, e.z, 8, 26, ['#a87a4a', '#fff', '#e8d59a'], 160); pop(e.drop === 'piano' ? 'PLONK!' : 'CRASH!', e.x, e.z, ['#fff', '#ffd23f'], { h: 60, life: 1.2 }); break;
    case 'quake': shake = 8; break;
    case 'peek': pop('?', e.x, e.z, '#ffd23f', { h: 34 }); break;
    case 'swap': say(e.from + ' IS HAVING A LIE DOWN', e.to + ' TAKES OVER', 2.2); fx('sad'); break;
    case 'home': home.push({ name: e.name, x: e.x, z: e.z, t: 0 }); fx('sad'); pop(e.name + ' WENT HOME', e.x, e.z, '#fff', { h: 40, life: 2 }); break;
    case 'back': say(e.name + ' IS BACK', 'HE FORGOT WHY HE LEFT'.replace('HE', 'THEY').replace('HE', 'THEY'), 1.8); fx('friend'); break;
    case 'praise': fx('praise'); say(e.text, '', 1.1, ['#fff', '#46d95b']); break;
    case 'comboend': pop(e.n + ' HIT COMBO', w.cam + V.W / 2, 0, '#ffd23f', { h: 60, life: 1.2 }); break;
    case 'score': if (e.n >= 200) pop(String(e.n), e.x, e.z, '#fff', { h: 30, life: 0.7 }); break;
    case 'wave': if (!e.boss) { fx('wave'); } break;
    case 'enter': if (e.boss) { const b = w.enemies.find(q => q.boss); say(b ? b.name : '', 'WARNING', 2.6, ['#fff', '#e8263d']); fx('wave'); } break;
    case 'rage': say('NOW THEY ARE CROSS', '', 1.4, ['#fff', '#e8263d']); shake = 8; fx('charge'); break;
    case 'go': fx('go'); break;
    case 'call': pop('HELP ME!', e.x, e.z, '#fff', { h: 90 }); fx('go'); break;
    case 'taunt': if (Math.random() < 0.4) pop(['HA HA!', 'TOO SLOW!', 'COME ON!', 'SCARED?', 'EN GARDE!'][Math.random() * 5 | 0], e.x, e.z, '#fff', { h: 74, life: 1 }); break;
    case 'slime': fx('slime'); flash = 0.4; say('TASTE THE SLIME!', 'IT MAKES YOU A MUTANT!', 2.3, ['#d8ff5a', '#46d95b']); break;
    case 'nothing': fx('trombone'); say('NOTHING HAPPENED', '', 2.2, ['#fff', '#b8b0d8']); break;
    case 'offer': fx('go'); break;
    case 'righted': fx('stack'); break;
    case 'arm': fx('windbad'); break;
    case 'coin': fx('coin'); break;
  }
}

function icon(g, kind, x, y) { // what to do about it
  if (kind === 'hide') { disc(g, '#46d95b', x, y, 5, 4); rect(g, '#1f7a34', x - 5, y + 2, 11, 2); rect(g, '#bfffc0', x - 2, y - 3, 3, 1); }
  else { rect(g, '#fff', x - 5, y - 1, 11, 3); rect(g, '#fff', x - 3, y - 3, 1, 7); rect(g, '#fff', x + 3, y - 3, 1, 7); rect(g, '#fff', x - 4, y - 2, 1, 5); rect(g, '#fff', x + 4, y - 2, 1, 5); } // walk away: a double arrow
}
function warn(g, w, e) { // where it will land, and when
  const m = move(e), k = Math.min(1, e.st / e.wind), left = e.wind - e.st, x = sx(w, e.x), y = sy(w, e.z), bad = m.answer === 'move', c = bad ? '#ff3a4a' : '#46d95b';
  if (m.answer === 'none') return;
  g.globalAlpha = 0.16 + 0.3 * k; const len = m.shot || e.move === 'charge' ? V.W : m.range;
  if (m.depth < 90) { const d = m.depth; rect(g, c, e.face > 0 ? x + 6 : x - 6 - len, y - d, len, d * 2); g.globalAlpha = 0.8; rect(g, c, e.face > 0 ? x + 6 : x - 6 - len * k, y - d, len * k, 1); rect(g, c, e.face > 0 ? x + 6 : x - 6 - len * k, y + d - 1, len * k, 1); }
  g.globalAlpha = 1; const top = y - Math.max(e.big ? 96 : 76, art.tall(e.type) + 6) - (w.water ? -26 : 0), hot = left < RULES.perfect && !bad;
  rect(g, '#120a24', x - 10, top - 9, 21, 19); rect(g, hot && (w.t * 20 | 0) % 2 ? '#fff' : c, x - 9, top - 8, 19, 17); rect(g, '#120a24', x - 8, top - 7, 17, 15); icon(g, bad ? 'move' : 'hide', x, top); rect(g, c, x - 9, top + 11, 19 * (1 - k), 2);
}
function shadow(g, x, y, w) { g.globalAlpha = 0.35; disc(g, '#0a0416', x, y, w, Math.max(2, w * 0.22)); g.globalAlpha = 1; }
const wn = (step, d, n = 4) => (Math.floor(step / d) % n + n) % n;

function drawTurtle(g, w, t) {
  let x = sx(w, t.x), y = sy(w, t.z, t.h); const water = w.water; let f = 'walk' + wn(t.step, 2.4, 6);
  if (water) f = 'swim' + wn(t.step + w.t * 6, 9);
  if (t.state === 'hide') f = 'shell0'; else if (t.state === 'slide') f = 'shell0'; else if (t.state === 'chomp') f = t.st < 0.12 ? 'chomp0' : 'chomp1'; else if (t.state === 'hurt') f = 'hurt'; else if (t.state === 'flip') f = 'flip' + ((w.t * 7 | 0) % 2); else if (t.state === 'peek') f = 'peek';
  else if (!water && Math.hypot(t.vx, t.vz) < 2) { const q = (w.t + t.x * 0.013) % 3.4; f = q < 0.16 ? 'blink' : 'walk0'; }
  if (t.inv > 0 && t.state !== 'hurt' && (w.t * 16 | 0) % 2) return;
  if (!water) shadow(g, x, sy(w, t.z) + 1, 16);
  if (t.state === 'hide' && t.hideT > 1.9) x += (w.t * 30 | 0) % 2;
  if (t.state === 'slide') for (let i = 1; i < 4; i++) { g.globalAlpha = 0.3 / i; art.turtle(g, t.look, f, x - t.vx * 0.03 * i, y - t.vz * 0.03 * i, t.face < 0); g.globalAlpha = 1; }
  art.turtle(g, t.look, f, x, y, t.state === 'slide' ? (w.t * 13 | 0) % 2 > 0 : t.face < 0, { white: t.state === 'hide' && t.hideT < 0.05 });
  if (w.slimeT > 0) { g.globalAlpha = 0.35 + 0.25 * Math.sin(w.t * 20); disc(g, '#b8ff3a', x, y - 10, 22, 16); g.globalAlpha = 1; }
  if (t.state === 'hide' && t.player !== null && t.cur > 0.8) { const k = 1 - t.cur / RULES.curiosity; rect(g, '#120a24', x - 13, y + 4, 26, 4); rect(g, k > 0.35 ? '#8fe05a' : '#ff5a5a', x - 12, y + 5, 24 * Math.max(0, k), 2); }
  const label = players(w).length > 1 && t.player !== null ? 'P' + (t.player + 1) : ''; const crowd = label && players(w).some(o => o !== t && Math.abs(o.x - t.x) < 22 && Math.abs(o.z - t.z) < 14); if (label) text(g, label, crowd ? x + (t.player ? 10 : -10) : x, y - 38, t.player ? '#8fe8ff' : '#ff9a9a', { align: 0.5 });
}
const idle = (w, e) => w.water ? 'walk' + ((w.t * 5 + e.id | 0) % 6) : 'idle' + ((w.t * 2.5 + e.id | 0) % 2);
function enemyFrame(w, e) {
  switch (e.state) {
    case 'wind': return e.reps < (move(e).repeat || 1) && e.st < 0.18 ? 'hit1' : e.st < e.wind * 0.35 ? 'wind0' : 'wind1';
    case 'rec': return e.st < 0.14 ? 'hit0' : e.st < 0.34 ? 'hit1' : idle(w, e); case 'stun': case 'hop': case 'dizzy': return 'hurt'; case 'drop': return 'taunt';
    case 'fly': return 'fly'; case 'ko': return e.h > 0 && e.st < 0.35 ? 'fly' : 'down'; case 'down': return 'down';
    case 'run': return 'walk' + ((w.t * 18 | 0) % 6);
    default: return e.mood === 'taunt' ? 'taunt' : Math.hypot(e.vx, e.vz) < 4 ? idle(w, e) : 'walk' + wn(e.step, 7, 6);
  }
}
function drawEnemy(g, w, e) {
  let x = sx(w, e.x), y = sy(w, e.z, e.h + (w.water ? -26 : 0)); if (e.state === 'ko' && e.st > 0.7 && (w.t * 18 | 0) % 2) return;
  if (w.water) y += Math.round(Math.sin(w.t * 3 + e.id) * 2);
  if (!w.water) shadow(g, x, sy(w, e.z) + 1, e.big ? 24 : 16);
  if (e.state === 'hop') y -= Math.abs(Math.sin(w.t * 14)) * 8; if (e.state === 'wind' && e.wind - e.st < 0.2) x += (w.t * 40 | 0) % 2 ? 1 : -1;
  const f = enemyFrame(w, e);
  if (e.state === 'run') for (let i = 1; i < 4; i++) { g.globalAlpha = 0.25 / i; art.enemy(g, e.type, f, x - e.vx * 0.05 * i, y, e.face < 0); g.globalAlpha = 1; }
  art.enemy(g, e.type, f, x, y, e.face < 0, { white: e.flash > 0.04 });
  if (e.state === 'dizzy') for (let i = 0; i < 3; i++) { const a = w.t * 6 + i * 2.1; rect(g, '#ffd23f', x + Math.cos(a) * 16, y - (e.big ? 84 : 66) + Math.sin(a) * 4, 3, 3); }
  if (e.state === 'wind') warn(g, w, e);
  if (e.ride && e.ready && (w.t * 3 | 0) % 2) text(g, 'LIFT?', x, y - 80, '#8fe8ff', { align: 0.5 });
}
const FOOD = { lettuce: ['#46d95b', '#8fe05a'], sandwich: ['#f0c07a', '#e8263d'], strawberry: ['#e8263d', '#46d95b'] };
export function food(g, kind, x, y) {
  if (art.prop(g, 'props', kind, x, y)) return; const [a, b] = FOOD[kind] || FOOD.lettuce;
  if (kind === 'sandwich') { rect(g, '#120a24', x - 11, y - 14, 22, 14); rect(g, a, x - 10, y - 13, 20, 4); rect(g, '#46d95b', x - 10, y - 9, 20, 2); rect(g, b, x - 10, y - 7, 20, 2); rect(g, a, x - 10, y - 5, 20, 4); }
  else { disc(g, '#120a24', x, y - 7, 9, 8); disc(g, a, x, y - 7, 8, 7); disc(g, b, x - 2, y - 9, 4, 3); }
}
function drawThing(g, w, o) {
  const x = sx(w, o.x), y = sy(w, o.z, o.h); if (x < -70 || x > V.W + 70 || (o.done && !['ledge', 'rope', 'mine'].includes(o.type))) return;
  if (o.type === 'food') { if (!w.water) shadow(g, x, sy(w, o.z), 9); food(g, o.kind, x, y - (Math.sin(w.t * 4 + o.id) > 0.6 ? 1 : 0)); }
  else if (o.type === 'wild') { const f = w.water ? 'swim' + wn(w.t * 6, 2) : (w.t % 4 < 0.3 ? 'bob0' : 'walk0'); if (!w.water) shadow(g, x, y, 15); art.turtle(g, 'friend', f, x, y, true); if ((w.t * 2 | 0) % 3) text(g, o.name, x, y - 40, '#ffb8dc', { align: 0.5 }); }
  else if (o.type === 'jelly') { if (art.prop(g, 'props', 'jelly' + ((w.t * 3 | 0) % 2), x, y)) return; disc(g, '#ff9ad0', x, y - 8, 8, 6); for (let i = -1; i < 2; i++) rect(g, '#ffc8e8', x + i * 5, y - 3 + Math.sin(w.t * 5 + i) * 2, 2, 9); }
  else if (o.type === 'mine') { if (o.done && !(o.fuse > 0)) return; const hot = o.done && (w.t * 20 | 0) % 2; if (!hot && art.prop(g, 'props', 'mine', x, y + 8)) return; disc(g, hot ? '#fff' : '#2a2a3a', x, y - 4, 10, 10); for (let a = 0; a < 6.2; a += 0.785) rect(g, '#e8263d', x + Math.cos(a) * 12 - 1, y - 4 + Math.sin(a) * 12 - 1, 3, 3); rect(g, '#8a90a8', x - 4, y - 9, 3, 3); }
}
function drawGate(g, w, o) { // things as wide as the street
  const x = sx(w, o.x), t = V.y0 - 4, b = V.H; if (x < -90 || x > V.W + 90) return;
  if (o.type === 'belt') { // a rubber conveyor: moving slats, worn arrows, steel rails with hazard stripes
    const y0 = t + 8, h = b - y0, mv = w.t * o.v, wrap = (v, n) => ((v % n) + n) % n, dir = Math.sign(o.v) || 1; g.save(); g.beginPath(); g.rect(x, y0 - 4, o.w, h + 8); g.clip();
    rect(g, '#2b2633', x, y0, o.w, h); for (let q = x - 12 + wrap(mv, 12); q < x + o.w; q += 12) { rect(g, '#191520', q, y0, 1.5, h); rect(g, '#403949', q + 1.5, y0, 1, h); rect(g, '#322c3b', q + 6, y0, 3, h); }
    g.fillStyle = '#b8862a'; for (let q = x - 60 + wrap(mv, 60); q < x + o.w + 60; q += 60) { const m = y0 + h / 2, a = h * 0.26; g.beginPath(); g.moveTo(q, m - a); g.lineTo(q + dir * 9, m - a); g.lineTo(q + dir * 27, m); g.lineTo(q + dir * 9, m + a); g.lineTo(q, m + a); g.lineTo(q + dir * 18, m); g.fill(); }
    for (const y of [y0 - 4, b - 5]) { rect(g, '#120a24', x, y - 1, o.w, 8); rect(g, '#e0a92e', x, y, o.w, 5); g.fillStyle = '#241c2e'; for (let q = x - 8; q < x + o.w; q += 14) { g.beginPath(); g.moveTo(q + 4, y); g.lineTo(q + 10, y); g.lineTo(q + 6, y + 5); g.lineTo(q, y + 5); g.fill(); } rect(g, '#ffe08a', x, y, o.w, 1); }
    g.restore();
  }
  if (o.type === 'ledge') { // seen side on: a step up across the whole street
    let done = 0; for (let y = t + 14; y < b + 16; y += 15) done += art.prop(g, 'props2', 'ledge', x + 10, y + 6, false, { k: 0.62 }); if (done) return;
    for (let y = t; y < b; y += 10) { rect(g, '#120a24', x - 2, y - 24, 24, 34); rect(g, (y / 10 | 0) % 2 ? '#8a5a4a' : '#a06a52', x, y - 22, 20, 9); } rect(g, '#d8c8b0', x - 2, t - 26, 26, 6);
  }
  if (o.type === 'salad' && !o.done) { const k = o.n / o.max, n = Math.ceil(12 * k); for (let i = 0; i < n; i++) { const yy = t + 14 + i * (b - t - 12) / 12; if (!art.prop(g, 'props', 'lettuce', x + (i % 2 ? 7 : -6), yy, i % 2, { k: 1.5 })) { disc(g, '#120a24', x + (i % 2 ? 7 : -6), yy - 9, 14, 12); disc(g, i % 3 ? '#46b84a' : '#6fcf4a', x + (i % 2 ? 7 : -6), yy - 9, 13, 11); disc(g, '#a8ee7a', x + (i % 2 ? 4 : -9), yy - 12, 6, 4); } } }
}
function drawRope(g, w, o) {
  const x = sx(w, o.x); if (x < -80 || x > V.W + 80) return; const gy = sy(w, o.z);
  const y = o.landed ? V.y0 + 40 : o.done ? 40 + (1 - o.fall / 0.45) ** 2 * (V.y0) : 40 + Math.sin(w.t * 1.5) * 1;
  if (!o.done) { limb(g, '#c8a46a', x, 0, x, 24, 2); limb(g, '#c8a46a', x + 30, 0, x + 16, 28, 2); limb(g, '#c8a46a', x + 30, 0, x + 2, gy - 4, 2); disc(g, '#c8a46a', x + 1, gy - 5, 4, 4); g.globalAlpha = 0.25; disc(g, '#000', x, V.y0 + 32, 44, 26); g.globalAlpha = 1; }
  if (o.landed && w.t - (o.lt || (o.lt = w.t)) > 1.4) return;
  if (!art.prop(g, 'props', o.drop, x, y + 22)) { rect(g, '#120a24', x - 31, y - 17, 62, 38); rect(g, o.drop === 'piano' ? '#4a2a1a' : o.drop === 'bath' ? '#e8f0f8' : '#f0c040', x - 30, y - 16, 60, 34); if (o.drop === 'piano') for (let i = 0; i < 11; i++) rect(g, '#fff', x - 27 + i * 5, y + 4, 4, 8); }
}
function drawShot(g, w, s) {
  const x = sx(w, s.x), y = sy(w, s.z, s.h), d = Math.sign(s.vx); if (!w.water) shadow(g, x, sy(w, s.z), s.kind === 'ball' ? 22 : 7);
  if (s.kind === 'cleaver') { g.save(); g.translate(x, y - 6); g.rotate(w.t * 16 * Math.sign(d)); art.prop(g, 'props', 'cleaver0', 0, 11, d < 0); g.restore(); return; }
  const key = { cleaver: 'cleaver0', ball: 'ball', torpedo: 'torpedo', bomb: 'bomb' }[s.kind]; if (key && !(s.kind === 'bomb' && s.fuse - s.t < 0.7 && (w.t * 16 | 0) % 2) && art.prop(g, 'props', key, x, y + (s.kind === 'ball' ? 18 : 6), d < 0)) { if (s.kind === 'ball') limb(g, '#2a2a3a', x, y - 16, x + 10, 0, 2); if (s.kind === 'bomb') burst(s.x + 4, s.z, s.h + 14, 1, ['#ffd23f'], 30); return; }
  if (s.kind === 'laser') { rect(g, s.mine ? '#46d95b' : '#ff3a4a', x - 12, y - 2, 24, 5); rect(g, '#fff', x - 9, y - 1, 18, 2); }
  else if (s.kind === 'harpoon') { rect(g, '#120a24', x - 13, y - 1, 26, 3); rect(g, '#e6f4ff', x - 12, y, 24, 1); rect(g, '#ffd23f', x + d * 12, y - 2, 3, 5); }
  else if (s.kind === 'cleaver') { const a = w.t * 18; limb(g, '#7a4a2a', x, y, x - Math.cos(a) * 9, y - Math.sin(a) * 9, 3); disc(g, '#e6f4ff', x + Math.cos(a) * 5, y + Math.sin(a) * 5, 6, 5); }
  else if (s.kind === 'ball') { limb(g, '#2a2a3a', x, y, x + 10, 0, 3); disc(g, '#120a24', x, y, 19, 19); disc(g, '#5a6078', x, y, 17, 17); disc(g, '#aab0c8', x - 6, y - 7, 5, 4); }
  else if (s.kind === 'torpedo') { rect(g, '#120a24', x - 14, y - 5, 28, 10); rect(g, '#e8263d', x - 13, y - 4, 26, 8); rect(g, '#fff', x + d * 8 - 2, y - 4, 4, 8); }
  else { const hot = s.fuse - s.t < 0.7 && (w.t * 16 | 0) % 2; disc(g, '#120a24', x, y - 7, 9, 8); disc(g, hot ? '#ff5a3a' : '#2a2a3a', x, y - 7, 8, 7); burst(s.x + 3, s.z, s.h + 15, 1, ['#ffd23f'], 30); }
}
const friendNear = (w, t) => w.things.some(o => o.type === 'wild' && !o.done && Math.abs(o.x - t.x) < 80);
function tipFor(w, t, touch) { // one small prompt over the player's head
  if (t.state === 'flip') return ['◄ ►'.replace('◄', '<').replace('►', '>') + ' WIGGLE', '#ff7a7a'];
  const lift = w.enemies.find(e => e.ride && e.ready); if (lift && w.lock === null && Math.abs(lift.x - t.x) < 60 && !hidden(t)) return ['HIDE = FREE LIFT', '#46d95b'];
  if (w.stage === 0 || w.perfects < 3) for (const e of w.enemies) if (e.state === 'wind' && Math.abs(e.x - t.x) < move(e).range + 20 && Math.abs(e.z - t.z) < move(e).depth + 6) { if (move(e).answer === 'move') break; if (!hidden(t)) return e.wind - e.st < 0.5 ? ['HIDE!', '#46d95b'] : ['WAIT...', '#ffd23f']; }
  for (const e of w.enemies) if (e.state === 'wind' && move(e).answer === 'move' && Math.abs(e.x - t.x) < 50 && Math.abs(e.z - t.z) < 14) return [t.can.bite === 'ankle' ? 'CHOMP HIM!' : 'WALK UP OR DOWN!', '#ff7a7a'];
  if (t.can.bite === 'bomb') return ['EAT THE BOMB!', '#ff9a3f']; if (t.can.bite === 'salad') return ['CHOMP CHOMP', '#8fe05a']; if (t.can.bite === 'rope') return ['CHOMP ROPE', '#ffd23f']; if (t.can.bite === 'food' || t.can.bite === 'jelly') return ['CHOMP', '#8fe05a'];
  if (friendNear(w, t)) return ['SAY HELLO', '#8fe05a'];
  const l = w.things.find(o => o.type === 'ledge' && o.asked && !o.done && Math.abs(o.x - t.x) < 40); if (l && w.lock === null) return friendsOf(w, t).length ? ['LEG UP!', '#8fe05a'] : ['TOO HIGH. NEEDS A FRIEND', '#ffd23f'];
  return null;
}
const GO = [[0, 'GO!'], [6, 'GO!!'], [11, 'GO (ISH)'], [17, 'ANY DAY NOW'], [25, 'NO RUSH'], [36, 'WE CAN WAIT']];
function heart(g, x, y, on) { disc(g, '#120a24', x, y, 4, 4); disc(g, on ? '#46d95b' : '#3a3060', x, y, 3, 3); if (on) rect(g, '#c8ff9a', x - 2, y - 2, 2, 1); }
function hud(g, w) {
  const ps = players(w); for (let y = 0; y < 40; y += 2) rect(g, `rgba(10,4,22,${(0.72 * (1 - y / 40)).toFixed(3)})`, 0, y, V.W, 2); // fades into the scene
  ps.forEach((p, i) => { const right = i === 1, x = right ? V.W - 6 : 6, al = right ? 1 : 0; text(g, p.state === 'home' ? p.name + ' BACK IN ' + Math.ceil(p.back) : p.name, x, 4, i ? '#8fe8ff' : '#ff9a9a', { align: al }); for (let k = 0; k < p.max; k++) heart(g, right ? V.W - 10 - k * 10 : 10 + k * 10, 18, k < p.hp); });
  const mid = V.W / 2; text(g, String(w.score).padStart(6, '0'), ps.length > 1 ? mid : V.W - 6, 4, '#fff', { align: ps.length > 1 ? 0.5 : 1 });
  const time = 99 - Math.floor(w.t / 3); const late = time <= 0; text(g, late ? 'TAKE YOUR TIME' : 'TIME ' + time, ps.length > 1 ? mid : late ? V.W - 6 : V.W - 6, 15, late ? '#8fe05a' : time < 15 && (w.t * 3 | 0) % 2 ? '#ff5a5a' : '#ffd23f', { align: ps.length > 1 ? 0.5 : 1 });
  if (w.combo > 1) { const k = w.combo >= 8 ? 2 : 1, x = 8; text(g, w.combo + '', x, 32, ['#fff', '#ffd23f'], { k: 2 }); text(g, 'COMBO', x + textW(String(w.combo), 2) + 4, 38, '#ffd23f'); rect(g, '#120a24', x, 51, 62, 4); rect(g, '#46d95b', x + 1, 52, 60 * Math.max(0, w.comboT / RULES.comboTime), 2); }
  const b = w.enemies.find(e => e.boss && e.state !== 'ko'); if (b) { const W2 = Math.min(230, V.W - 60), x = (V.W - W2) / 2, y = V.H - 11; rect(g, '#120a24', x - 2, y - 2, W2 + 4, 9); rect(g, '#5a1424', x, y, W2, 5); rect(g, '#ff5a3a', x, y, W2 * b.hp / b.maxHp, 5); rect(g, '#ffd23f', x, y, W2 * b.hp / b.maxHp, 2); text(g, b.name, V.W / 2, y - 12, '#fff', { align: 0.5 }); }
  if (w.lock === null && w.wave >= 0 && w.state === 'play') { let s = ''; for (const [t, l] of GO) if (w.idle >= t) s = l; if ((w.t * 3 | 0) % 3) { text(g, s, V.W - 26, 62, ['#fff', '#ff7a3f'], { align: 1, k: s.length < 5 ? 2 : 1 }); for (let i = 0; i < 9; i++) rect(g, '#ff7a3f', V.W - 21 + i, 61 + i - 1, 2, 18 - i * 2 + 1); } }
}
export function draw(g, w, dt, o = {}) {
  V.y0 = w.water ? V.H - 14 - 168 : V.H - 12 - 64; shake = Math.max(0, shake - dt * 28); flash = Math.max(0, flash - dt);
  g.save(); if (shake > 0.5) g.translate(Math.round((Math.random() - 0.5) * shake), Math.round((Math.random() - 0.5) * shake));
  backdrop(g, V, w, w.t);
  for (const o of w.things) if (o.type === 'belt' || o.type === 'ledge' || o.type === 'salad') drawGate(g, w, o);
  const all = [...w.things.map(o => [o.z - 1, 0, o]), ...w.enemies.map(e => [e.z, 1, e]), ...w.turtles.filter(t => active(t)).map(t => [t.z, 2, t]), ...w.shots.map(s => [s.z, 3, s])].sort((a, b) => a[0] - b[0]);
  for (const [, k, q] of all) k === 0 ? drawThing(g, w, q) : k === 1 ? drawEnemy(g, w, q) : k === 2 ? drawTurtle(g, w, q) : drawShot(g, w, q);
  for (const o of w.things) if (o.type === 'rope') drawRope(g, w, o);
  for (const h of home) { h.t += dt; art.turtle(g, 'friend', 'walk' + wn(h.t * 10, 3, 6), sx(w, h.x - h.t * 14), sy(w, h.z), true); }
  home = home.filter(h => h.t < 5);
  if (w.water && Math.random() < 0.3) { const t = w.turtles[Math.random() * w.turtles.length | 0]; if (t && active(t)) parts.push({ x: t.x + 14 * t.face, z: t.z, h: 12, vx: 0, vh: 26, t: 0, life: 1, c: '#aef6ff', s: 2, g: 0 }); }
  for (const p of parts) { p.t += dt; if (p.ring) { const r = p.t / p.life * (p.ring > 1 ? 48 : 34); g.strokeStyle = p.c; g.lineWidth = 2; g.beginPath(); g.ellipse(sx(w, p.x), sy(w, p.z, p.h), r, r * 0.7, 0, 0, 7); g.stroke(); continue; } p.x += p.vx * dt; p.h += p.vh * dt; p.vh -= p.g * dt; rect(g, p.c, sx(w, p.x), sy(w, p.z, p.h), p.s, p.s); }
  parts = parts.filter(p => p.t < p.life);
  for (const p of pops) { p.t += dt; const up = Math.min(1, p.t * 6) * 8 + p.t * 8, x = Math.max(textW(p.s) / 2 + 2, Math.min(V.W - textW(p.s) / 2 - 2, sx(w, p.x))); if (p.t < p.life - 0.2 || (p.t * 20 | 0) % 2) text(g, p.s, x, Math.max(28, sy(w, p.z, (p.h || 20) + up)), p.col, { align: 0.5 }); }
  pops = pops.filter(p => p.t < p.life);
  for (const t of players(w)) if (active(t) && w.state === 'play') { const tip = tipFor(w, t); if (tip) { const y = sy(w, t.z, 42), x = Math.max(textW(tip[0]) / 2 + 4, Math.min(V.W - textW(tip[0]) / 2 - 4, sx(w, t.x))); rect(g, '#120a24', x - textW(tip[0]) / 2 - 3, y - 3, textW(tip[0]) + 6, 14); text(g, tip[0], x, y, tip[1], { align: 0.5 }); } }
  g.restore();
  if (flash > 0) { g.globalAlpha = Math.min(0.35, flash * 2); rect(g, w.slimeT > 0 ? '#b8ff3a' : '#fff', 0, 0, V.W, V.H); g.globalAlpha = 1; }
  if (!o.plain) hud(g, w);
  if (banner && !o.plain) { banner.t += dt; const b = banner, k = Math.min(1, b.t * 7), big = textW(b.s, 2) < V.W - 12 ? 2 : 1, x = V.W / 2 + (1 - k) * V.W; if (b.t > b.life) banner = null; else { const y = 72; rect(g, 'rgba(10,4,22,.66)', 0, y - 6, V.W, (big > 1 ? 24 : 16) + (b.sub ? 14 : 4)); text(g, b.s, x, y, b.col, { k: big, align: 0.5 }); if (b.sub) text(g, b.sub, V.W - x + (V.W * 0), y + (big > 1 ? 21 : 12), '#fff', { align: 0.5 }); } }
}
