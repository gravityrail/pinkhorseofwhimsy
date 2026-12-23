// Everything that is not a fight: the opening, menus, map, scores and the ending.
import { device } from '../input.js';
import { controls, choosing, row } from './help.js';
import { rect, disc, text, lines } from './pix.js';
import * as art from './art.js';
import { STAGES, TURTLES } from '../sim/stages.js';
import { wordsAt } from '../theme.js';
import { title } from './intro.js';
import { food, view as V } from './scene.js';

const LOOKS = ['gary', 'linda', 'keith', 'susan'];
const T = (g, look, f, x, y, flip, k = 1) => { if (k === 1) return art.turtle(g, look, f, x, y, flip); g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(k, k); art.turtle(g, look, f, 0, 0, flip); g.restore(); };
const walk = (t, s = 2) => 'walk' + (Math.floor(t * s * 1.5) % 6);
const cover = (g, im, dx = 0) => { const k = Math.max(V.W / im.width, V.H / im.height), w = im.width * k, h = im.height * k; g.drawImage(im, Math.round((V.W - w) / 2 + dx), Math.round((V.H - h) / 2), Math.round(w), Math.round(h)); };

function sewer(g, t, { glow = 1, entrance = false } = {}) {
  const { W, H } = V, im = art.image(entrance ? 'sewer_out' : 'sewer_in'); if (im) { cover(g, im); if (!entrance) { g.globalAlpha = 0.18 + 0.1 * Math.sin(t * 3); disc(g, '#b8ff3a', W / 2, H - 44, 120, 20); g.globalAlpha = 1; } return; }
  rect(g, '#0b0a1e', 0, 0, W, H); const c = W / 2;
  if (entrance) { rect(g, '#1a1040', 0, 0, W, H); disc(g, '#fff1c9', W - 60, 40, 18); for (let y = 0; y < H - 60; y += 12) for (let x = -(y / 12 % 2) * 14; x < W; x += 28) rect(g, '#33285a', x, y + 40, 26, 10); disc(g, '#120a24', 92, H - 88, 66); disc(g, '#8a80a8', 92, H - 88, 62); disc(g, '#05030c', 92, H - 88, 54); rect(g, '#46d95b', 40, H - 52, 104, 6); rect(g, '#3f3a5a', 0, H - 48, W, 48); rect(g, '#6a6488', 0, H - 48, W, 4); return; }
  for (let r = 150; r > 40; r -= 18) { disc(g, r % 36 ? '#141230' : '#1c1a42', c, H * 0.46, r * 1.3, r); }
  disc(g, '#05030c', c, H * 0.46, 48, 38); rect(g, '#1c1a42', 0, H - 62, W, 62); g.globalAlpha = 0.35 + 0.15 * Math.sin(t * 3); disc(g, '#46d95b', c, H - 42, 130, 22); g.globalAlpha = 1; disc(g, '#5fe03a', c, H - 40, 104 * glow, 13); disc(g, '#c8ff5a', c - 20, H - 42, 50 * glow, 5);
  for (let i = 0; i < 4; i++) { const k = (t * 0.6 + i * 0.27) % 1; disc(g, '#c8ff5a', c - 70 + i * 46, H - 42 - k * 8, 3 * (1 - k)); }
}
// Menus: each screen returns the areas that can be tapped.
export function button(g, label, x, y, w, on, col = '#e8263d') { rect(g, on ? '#fff' : '#120a24', x - 2, y - 2, w + 4, 26); rect(g, col, x, y, w, 22); rect(g, 'rgba(255,255,255,.3)', x, y, w, 3); rect(g, 'rgba(0,0,0,.3)', x, y + 18, w, 4); text(g, label, x + w / 2, y + 7, '#fff', { align: 0.5 }); return { x: x - 2, y: y - 2, w: w + 4, h: 26 }; }
export function coin(g, t) { sewer(g, t); title(g, V.W / 2, V.H * 0.36, 1, t); if (Math.floor(t * 1.6) % 2) text(g, 'INSERT COIN', V.W / 2, V.H - 74, ['#fff', '#ffd23f'], { k: 2, align: 0.5 }); text(g, device.kind === 'touch' ? '(OR TAP THE SCREEN)' : device.kind === 'pad' ? '(OR PRESS ANY BUTTON)' : '(OR PRESS ANY KEY)', V.W / 2, V.H - 50, '#e0ffc0', { align: 0.5 }); text(g, 'CREDIT 00', V.W - 6, V.H - 13, '#fff', { align: 1 }); }
function wall(g, t) { const { W, H } = V; rect(g, '#1a1040', 0, 0, W, H); for (let y = -16; y < H + 16; y += 16) for (let x = -32; x < W + 32; x += 32) { const q = (x + (y / 16 % 2) * 16 + t * 6) % (W + 64) - 32; rect(g, '#22164e', q, y + (t * 6 % 16), 14, 14); } }
export function menu(g, t, sel) {
  wall(g, t); title(g, V.W / 2, 44, 0.62, t); const w = 190, x = (V.W - w) / 2, y = V.H - 136; const hits = [];
  [['1 PLAYER', '#e8263d'], ['2 PLAYERS', '#1f7fc0'], [sel.easy ? 'EXTRA ORDINARY (EASIER)' : 'ORDINARY', '#2f8a3a'], ['WATCH THE INTRO', '#c8781c'], ['HIGH SCORES', '#7a3ab0']].forEach(([l, c], i) => hits.push(button(g, l, x, y + i * 27, w, sel.i === i, c))); return hits;
}
export function select(g, t, S) {
  wall(g, t); text(g, S.two ? `PLAYER ${S.who + 1}: CHOOSE A TURTLE` : 'CHOOSE YOUR TURTLE', V.W / 2, 10, S.who ? '#8fe8ff' : '#ffd23f', { align: 0.5 }); const hits = [], w = Math.floor((V.W - 20) / 4), h = V.H - 62;
  TURTLES.forEach((d, i) => { const x = 10 + i * w, taken = S.picks.includes(d.id), on = S.i === i; rect(g, on ? (S.who ? '#8fe8ff' : '#ffd23f') : '#120a24', x, 26, w - 4, h); rect(g, taken ? '#2a2440' : ['#8a2434', '#1c5a8a', '#9a6a1c', '#5a2a8a'][i], x + 2, 28, w - 8, h - 4);
    T(g, d.id, taken ? 'shell0' : on ? walk(t, 4) : 'walk0', x + w / 2 - 4, 92, false, 1.5); text(g, d.name, x + w / 2 - 2, 102, '#fff', { align: 0.5 });
    [['SPEED', 1], ['SHELL', d.hp], ['BITE', d.bite * 2]].forEach(([l, n], j) => { text(g, l, x + 7, 118 + j * 17, '#d9d4ff'); rect(g, '#120a24', x + 7, 127 + j * 17, w - 20, 4); rect(g, j ? '#46d95b' : '#ff5a5a', x + 7, 127 + j * 17, j ? (w - 20) * n / 7 : 1 + (i === 1), 4); });
    hits.push({ x, y: 26, w: w - 4, h }); });
  text(g, TURTLES[S.i].line, V.W / 2, V.H - 28, '#fff', { align: 0.5 }); if (!choosing(g, V.H - 16, true)) text(g, 'TAP A TURTLE', V.W / 2, V.H - 14, '#b8b0d8', { align: 0.5 }); return hits;
}
export function map(g, t, stage, looks) { // looks: who is playing
  const { W, H } = V, s = STAGES[stage]; rect(g, '#1a1236', 0, 0, W, H); const kind = ['street', 'market', 'drain', 'site', 'tower'][stage];
  for (const [k, sp] of [['_far', 3], ['_mid', 7]]) { const p = art.image(kind + k); if (!p) continue; const h = p.height / 2, w = p.width / 2, y = k === '_mid' ? H - 40 - h : Math.min(38, H - 40 - h); g.save(); if (y + h < H - 40) g.translate(0, H - 40 - y - h); for (let x = -((t * sp) % w); x < W; x += w) g.drawImage(p, x, y, w, h); g.restore(); }
  rect(g, 'rgba(12,4,28,.38)', 0, 40, W, H - 84); const P = i => [34 + i * (W - 68) / 5, H * 0.5 + (i % 2 ? -14 : 12)];
  for (let i = 0; i < 5; i++) { const [a, b] = P(i), [c, d] = P(i + 1); for (let k = 0; k <= 1; k += 0.1) rect(g, i < stage ? '#e8263d' : '#d9d4ff', a + (c - a) * k - 1, b + (d - b) * k - 1, 3, 3); }
  for (let i = 0; i < 6; i++) { const [x, y] = P(i); disc(g, '#120a24', x, y, 9); disc(g, i < stage ? '#e8263d' : i === stage ? '#ffd23f' : i === 5 ? '#1f9fe0' : '#8a80b8', x, y, 6); text(g, i === 5 ? 'POND' : i === stage ? 'HERE' : '', x, y + 13, '#fff', { align: 0.5 }); }
  const [x, y] = P(stage); looks.forEach((l, i) => T(g, l, walk(t, 2), Math.max(24, x - 6) - i * 34 + t * 2, y - 11, false)); rect(g, '#5a1424', 0, 0, W, 40); text(g, s.day, W / 2, 6, '#ffd23f', { align: 0.5 }); text(g, 'STAGE ' + (stage + 1) + ': ' + s.name, W / 2, 21, '#fff', { align: 0.5 });
  if (device.kind !== 'touch') { const n = looks.length > 1 ? 34 : 20; rect(g, 'rgba(10,4,22,.7)', 0, H - 44 - n, W, n); controls(g, looks.length > 1, H - 47); }
  rect(g, '#5a1424', 0, H - 44, W, 44); lines(g, s.sub, W / 2, H - 38, '#fff', { align: 0.5, max: Math.floor(W / 8) - 2 }); text(g, 'DISTANCE TODAY: ' + s.dist, W / 2, H - 14, '#ffd23f', { align: 0.5 });
}
export function tally(g, t, w) {
  const { W, H } = V, rows = [['BADDIES FOILED', w.kos], ['PERFECT HIDES', w.perfects], ['ANKLES BITTEN', w.bites], ['BEST COMBO', w.best], ['FRIENDS FOUND', w.friends]], bw = Math.min(W - 24, 290), x = (W - bw) / 2; rect(g, 'rgba(10,4,22,.86)', x, 28, bw, H - 56); rect(g, '#ffd23f', x, 28, bw, 2);
  text(g, 'STAGE CLEAR. EVENTUALLY.', W / 2, 38, ['#fff', '#46d95b'], { align: 0.5 }); rows.forEach(([l, n], i) => { if (t > 0.4 + i * 0.3) { text(g, l, x + 12, 60 + i * 16, '#d9d4ff'); text(g, n, x + bw - 12, 60 + i * 16, '#fff', { align: 1 }); } }); if (t > 2.1) { text(g, 'SPEED BONUS', x + 12, 60 + 5 * 16, '#d9d4ff'); text(g, '0', x + bw - 12, 60 + 5 * 16, '#ff7a7a', { align: 1 }); } if (t > 2.6) text(g, 'SCORE ' + w.score, W / 2, H - 48, '#ffd23f', { align: 0.5 });
}
export function over(g, t, sel) {
  rect(g, 'rgba(10,4,22,.8)', 0, 0, V.W, V.H); const n = Math.max(0, 9 - Math.floor(t)); text(g, 'EVERYONE WENT HOME', V.W / 2, 40, '#fff', { align: 0.5 }); text(g, 'CONTINUE?', V.W / 2, 58, ['#fff', '#ffd23f'], { k: 2, align: 0.5 }); text(g, n || 'NO RUSH', V.W / 2, 86, ['#fff', '#ff3a4a'], { k: n ? 5 : 3, align: 0.5 }); const x = V.W / 2 - 80; return [button(g, 'INSERT COIN', x, V.H - 82, 160, sel === 0, '#2f8a3a'), button(g, 'GIVE UP', x, V.H - 50, 160, sel === 1)];
}
export function pause(g, sel, muted, two) { rect(g, 'rgba(10,4,22,.78)', 0, 0, V.W, V.H); controls(g, two, V.H - 6); text(g, 'HAVING A LITTLE REST', V.W / 2, 24, '#ffd23f', { align: 0.5 }); const x = V.W / 2 - 90; return ['CARRY ON', muted ? 'SOUND: OFF' : 'SOUND: ON', 'TITLE SCREEN', 'LEAVE FOR ARCADE'].map((l, i) => button(g, l, x, 46 + i * 29, 180, sel === i, ['#2f8a3a', '#1f7fc0', '#7a3ab0', '#e8263d'][i])); }
export function scores(g, t, list, mine) {
  wall(g, t); text(g, 'SLOWEST AND BEST', V.W / 2, 12, ['#fff', '#ffd23f'], { k: V.W > 330 ? 2 : 1, align: 0.5 }); const x = V.W / 2 - 110; list.slice(0, 8).forEach((s, i) => { if (t < i * 0.12) return; const c = i === mine && Math.floor(t * 4) % 2 ? '#fff' : ['#ffd23f', '#ff9a3f', '#ff7ab8', '#8fe8ff'][i % 4], y = 42 + i * 18; text(g, i + 1 + '.', x, y, c); text(g, s.n, x + 34, y, c); text(g, String(s.s).padStart(6, '0'), x + 140, y, c, { align: 1 }); text(g, s.w || '', x + 154, y, '#b8b0d8'); });
}
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!?-';
export function initials(g, t, S) { // tap a letter, or use the stick
  wall(g, t); text(g, 'A VERY ORDINARY SCORE!', V.W / 2, 10, '#ffd23f', { align: 0.5 }); text(g, S.score, V.W / 2, 24, '#fff', { align: 0.5 }); for (let i = 0; i < 3; i++) text(g, S.name[i] || (Math.floor(t * 3) % 2 ? '_' : ' '), V.W / 2 - 48 + i * 34, 40, ['#fff', '#46d95b'], { k: 3 });
  if (device.kind === 'keys') row(g, [['A-Z', 'TYPE IT'], ['ENTER', 'OK']], V.W / 2, V.H - 24); else choosing(g, V.H - 24);
  const hits = [], w = Math.floor((V.W - 20) / 10), h = 30; for (let i = 0; i < 30; i++) { const x = 10 + (i % 10) * w, y = 76 + Math.floor(i / 10) * h, l = ABC[i] || 'OK', on = S.i === i; rect(g, on ? '#ffd23f' : '#120a24', x, y, w - 3, h - 4); rect(g, l === 'OK' ? '#2f8a3a' : '#3a2a6a', x + 2, y + 2, w - 7, h - 8); text(g, l, x + w / 2 - 1, y + 9, '#fff', { align: 0.5 }); hits.push({ x, y, w: w - 3, h: h - 4 }); } return hits;
}
export const letter = i => ABC[i] || 'OK';
const END = ['THEY HAD REACHED THE POND.', 'IT WAS 340 METRES.', 'THE BARON FELL IN HIS OWN SLIME.', 'HE IS NOW AN ORDINARY BARON.', 'THE SANDWICH WAS NEVER FOUND.', 'SUSAN KNOWS SOMETHING.', 'STARRING: GARY. LINDA. KEITH. SUSAN.', 'ALSO COLIN.', 'NO TURTLES WERE HURRIED IN THE MAKING OF THIS GAME.', 'WINNERS DO NOT RUSH.', 'THANK YOU FOR PLAYING SO SLOWLY.'];
export function ending(g, t, looks, songT) {
  const { W, H } = V, im = art.image('pond'); if (im) cover(g, im); else { for (let i = 0; i < 10; i++) rect(g, ['#1a1040', '#3a1a5e', '#7a2a6e', '#ff8a5a'][Math.min(3, i / 2.6 | 0)], 0, i * 12, W, 12); disc(g, '#fff1c9', W / 2, 84, 22); rect(g, '#1c3a2a', 0, 104, W, 14); rect(g, '#1a4a7a', 0, 116, W, H); for (let i = 0; i < 24; i++) rect(g, i % 3 ? '#2a6a9a' : '#ffd6a0', (i * 67 + Math.sin(t + i) * 8) % W, 122 + (i * 13) % (H - 126), 22, 2); }
  looks.forEach((l, i) => T(g, l, 'swim' + (Math.floor(t * 3 + i) % 4), W / 2 - 90 + i * 60 + Math.sin(t * 0.4 + i) * 16, H - 52 + Math.sin(t * 1.4 + i * 2) * 5, i % 2 === 1));
  const n = Math.floor(t / 4.2); rect(g, 'rgba(10,4,22,.6)', 0, 30, W, 34); if (n < END.length) lines(g, END[n], W / 2, 36, '#fff', { align: 0.5, max: Math.floor(W / 8) - 2 }); else { text(g, 'THE END', W / 2, 40, ['#fff', '#ffd23f'], { k: 2, align: 0.5 }); }
  const w = wordsAt(songT); if (w) text(g, w.text.slice(0, Math.floor(W / 8)), W / 2, H - 14, '#b8ff7a', { align: 0.5 });
}
