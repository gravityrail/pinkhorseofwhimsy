// Everything that is not a fight: the opening, menus, map, scores and the ending.
import { rect, disc, limb, text, lines, textW } from './pix.js';
import * as art from './art.js';
import { STAGES, TURTLES } from '../sim/stages.js';
import { cueAt } from '../theme.js';
import { food, view as V } from './scene.js';

const LOOKS = ['gary', 'linda', 'keith', 'susan'];
const ease = k => { k = Math.max(0, Math.min(1, k)); return 1 - (1 - k) ** 3; };
const T = (g, look, f, x, y, flip, k = 1) => { if (k === 1) return art.turtle(g, look, f, x, y, flip); g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(k, k); art.turtle(g, look, f, 0, 0, flip); g.restore(); };
const E = (g, type, f, x, y, flip, k = 1) => { g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(k, k); art.enemy(g, type, f, 0, 0, flip); g.restore(); };
const walk = (t, s = 2) => 'walk' + (Math.floor(t * s) % 4);
const cover = (g, im, dx = 0) => { const k = Math.max(V.W / im.width, V.H / im.height), w = im.width * k, h = im.height * k; g.drawImage(im, Math.round((V.W - w) / 2 + dx), Math.round((V.H - h) / 2), Math.round(w), Math.round(h)); };

function sewer(g, t, { glow = 1, entrance = false } = {}) {
  const { W, H } = V, im = art.image(entrance ? 'sewer_out' : 'sewer_in'); if (im) { cover(g, im); if (!entrance) { g.globalAlpha = 0.18 + 0.1 * Math.sin(t * 3); disc(g, '#b8ff3a', W / 2, H - 44, 120, 20); g.globalAlpha = 1; } return; }
  rect(g, '#0b0a1e', 0, 0, W, H); const c = W / 2;
  if (entrance) { rect(g, '#1a1040', 0, 0, W, H); disc(g, '#fff1c9', W - 60, 40, 18); for (let y = 0; y < H - 60; y += 12) for (let x = -(y / 12 % 2) * 14; x < W; x += 28) rect(g, '#33285a', x, y + 40, 26, 10); disc(g, '#120a24', 92, H - 88, 66); disc(g, '#8a80a8', 92, H - 88, 62); disc(g, '#05030c', 92, H - 88, 54); rect(g, '#46d95b', 40, H - 52, 104, 6); rect(g, '#3f3a5a', 0, H - 48, W, 48); rect(g, '#6a6488', 0, H - 48, W, 4); return; }
  for (let r = 150; r > 40; r -= 18) { disc(g, r % 36 ? '#141230' : '#1c1a42', c, H * 0.46, r * 1.3, r); }
  disc(g, '#05030c', c, H * 0.46, 48, 38); rect(g, '#1c1a42', 0, H - 62, W, 62); g.globalAlpha = 0.35 + 0.15 * Math.sin(t * 3); disc(g, '#46d95b', c, H - 42, 130, 22); g.globalAlpha = 1; disc(g, '#5fe03a', c, H - 40, 104 * glow, 13); disc(g, '#c8ff5a', c - 20, H - 42, 50 * glow, 5);
  for (let i = 0; i < 4; i++) { const k = (t * 0.6 + i * 0.27) % 1; disc(g, '#c8ff5a', c - 70 + i * 46, H - 42 - k * 8, 3 * (1 - k)); }
}
export function logo(g, x, y, k = 1, t = 9) {
  const im = art.image('logo'); if (im) { const w = Math.min(V.W - 24, im.width) * k, h = im.height * w / im.width; g.drawImage(im, Math.round(x - w / 2), Math.round(y - h / 2), Math.round(w), Math.round(h)); return; }
  const s = Math.max(1, Math.round(4 * k)); text(g, 'TEENAGE', x, y - 9 * s, ['#fff6c9', '#ffb02e'], { k: s, align: 0.5, shadow: '#7a1034' }); text(g, 'TURTLES', x, y + 2 * s, ['#c8ff7a', '#2fae5a'], { k: Math.round(s * 1.25), align: 0.5, shadow: '#0c3a24' });
}
const bars = (g) => { rect(g, '#000', 0, 0, V.W, 22); rect(g, '#000', 0, V.H - 34, V.W, 34); };
const speed = (g, t, a, b) => { rect(g, a, 0, 0, V.W, V.H); for (let i = 0; i < 26; i++) { const y = (i * 37) % V.H, x = ((i * 91 + t * 900) % (V.W + 160)) - 80; rect(g, b, V.W - x, y, 90, 3 + i % 4); } };

const SCENES = {
  slime(g, t) { sewer(g, t); },
  sandwich(g, t) { sewer(g, t); const c = V.W / 2, k = Math.min(1, t / 0.9); const y = -20 + k * k * (V.H - 30); if (k < 1) { g.save(); g.translate(c, y); g.scale(2, 2); food(g, 'sandwich', 0, 0); g.restore(); } else { const b = t - 0.9; for (let i = 0; i < 9; i++) { const a = i / 8 * 3.14, r = b * 90; if (b < 0.7) disc(g, '#c8ff5a', c + Math.cos(a) * r, V.H - 44 - Math.sin(a) * r + b * b * 160, 4 - b * 4); } g.save(); g.translate(c, V.H - 34 + Math.sin(t * 3) * 2); g.scale(2, 2); food(g, 'sandwich', 0, 0); g.restore(); } },
  fine(g, t) { sewer(g, t); const c = V.W / 2; LOOKS.forEach((l, i) => T(g, l, i === 1 && t % 2 < 1 ? 'chomp' + (Math.floor(t * 4) % 2) : t % 3 < 0.3 ? 'bob0' : 'walk0', c - 105 + i * 70, V.H - 40, i > 1)); },
  logo(g, t) { const { W, H } = V; sewer(g, t, { entrance: true }); const k = t < 0.25 ? 2.4 - t * 5.6 : 1; LOOKS.forEach((l, i) => T(g, l, walk(t + i, 3), 70 + i * 44 + t * 4, H - 26 + (i % 2) * 8, false)); logo(g, W / 2, 74, k, t); if (t > 0.22 && t < 0.34) rect(g, '#fff', 0, 0, W, H); },
  walkout(g, t) { sewer(g, t, { entrance: true }); LOOKS.forEach((l, i) => { const x = 92 + t * 9 - i * 34 + 20; if (x > 60) T(g, l, walk(t + i * 0.3, 2.6), x, V.H - 38 + (i % 2) * 8, false); }); if (!art.image('sewer_out')) { disc(g, '#05030c', 60, V.H - 88, 30, 46); } },
  villains(g, t) { const { W, H } = V; rect(g, Math.floor(t * 9) % 5 ? '#2a0a2a' : '#ff5a8a', 0, 0, W, H); disc(g, '#e8263d', W / 2, H * 0.5, 120, 86); const n = Math.min(2, Math.floor(t / 1.05)); E(g, ['gunner', 'hammerer', 'chainer'][n], t % 1.05 < 0.5 ? 'wind' : 'hit', W / 2 - 20 + ease((t % 1.05) * 3) * 14, H - 30, false, 2); },
  heroes(g, t) { const { W, H } = V; for (let i = 0; i < 4; i++) { const x = i * W / 4, on = t > i * 0.5; rect(g, ['#c8324a', '#1f7fc0', '#d8901c', '#7a3ab0'][i], x, 0, W / 4 - 2, H); if (!on) { rect(g, '#120a24', x, 0, W / 4, H); continue; } T(g, LOOKS[i], t % 2 < 0.2 ? 'bob0' : 'walk0', x + W / 8 - 4, H - 66, false, 1.5); text(g, TURTLES[i].name, x + W / 8, 40, '#fff', { align: 0.5 }); disc(g, '#fff', x + W / 8 + 14, 74, 17, 12); disc(g, '#fff', x + W / 8 + 10, 92, 3); text(g, '...', x + W / 8 + 15, 70, '#120a24', { align: 0.5, shadow: null }); } },
  no1(g, t) { speed(g, 0, '#8a1c2a', '#a82a38'); const { W, H } = V, c = W / 2; rect(g, '#e8c890', 0, H - 60, W, 60); rect(g, '#a87a4a', c + 30, H - 92, 70, 7); rect(g, '#7a7a8a', c + 30, H - 85, 12, 25); rect(g, '#7a7a8a', c + 88, H - 85, 12, 25); T(g, 'gary', t > 2 ? 'bob' + (Math.floor(t * 3) % 2) : 'walk0', c - 40, H - 52, false, 2); if (t > 2.1) no(g, t - 2.1); },
  no2(g, t) { const { W, H } = V, c = W / 2; rect(g, '#1a2a5a', 0, 0, W, H); rect(g, '#3f3a5a', 0, H - 62, W, 62); if (!art.prop(g, 'props', 'van', c + 26, H - 44, false, { k: 2 })) { rect(g, '#120a24', c - 74, H - 160, 200, 104); rect(g, '#d8d4c8', c - 72, H - 158, 196, 90); rect(g, '#8fe8ff', c + 66, H - 150, 48, 34); rect(g, '#b8482a', c - 72, H - 108, 196, 8); disc(g, '#120a24', c - 30, H - 62, 18); disc(g, '#120a24', c + 84, H - 62, 18); } T(g, 'linda', t > 1.2 ? 'bob0' : walk(t), c - 100 + t * 5, H - 40, false, 1.5); if (t > 2.1) no(g, t - 2.1); },
  no3(g, t) { const { W, H } = V; speed(g, 0, '#1c5a4a', '#246a56'); rect(g, '#b86a3a', 0, H - 74, W, 74); for (let i = 0; i < 3; i++) rect(g, '#fff', 0, H - 70 + i * 24, W, 2); T(g, 'keith', walk(t), 100 + t * 6, H - 44, false, 1.5); const x = 60 + t * 62, y = H - 20; if (!art.prop(g, 'props', 'snail', x, y, false, { k: 2 })) { disc(g, '#120a24', x, y - 12, 12, 11); disc(g, '#e88a3a', x, y - 12, 10, 9); disc(g, '#8a3a1a', x, y - 12, 4); rect(g, '#e8c87a', x - 14, y - 4, 32, 5); rect(g, '#e8c87a', x + 14, y - 16, 3, 14); rect(g, '#fff', x + 13, y - 19, 4, 4); } if (t > 2.1) no(g, t - 2.1); },
  plan(g, t) { const { W, H } = V; rect(g, '#05030c', 0, 0, W, H); g.globalAlpha = 0.25; for (let i = 0; i < 60; i++) rect(g, '#fff6c9', W / 2 - i * 1.3, i * (H - 40) / 60, i * 2.6, (H - 40) / 60 + 1); g.globalAlpha = 1; T(g, 'susan', t < 1.7 ? 'walk0' : 'shell0', W / 2, H - 46, false, 2); },
  bounce(g, t) { const { W, H } = V, c = W / 2; speed(g, t, '#3a1a6e', '#4a2a86'); rect(g, '#241650', 0, H - 60, W, 60); const p = t % 1.6; T(g, 'gary', p > 0.5 ? 'shell0' : 'walk0', c - 50, H - 44, false, 1.5); E(g, 'knight', p < 0.8 ? 'wind' : p < 1 ? 'hit' : 'hurt', c + 40 + Math.max(0, p - 1) * 60, H - 40, true, 1.5); if (p > 0.85 && p < 1.05) { text(g, 'BOING', c - 40, 60, ['#fff', '#ffd23f'], { k: 3, align: 0.5 }); } },
  lettuce(g, t) { const { W, H } = V, c = W / 2; const n = Math.floor(t * 1.4) % 2; rect(g, ['#ff9a3f', '#7a2a6e', '#1a1040'][Math.floor(t) % 3], 0, 0, W, H); rect(g, '#2f8a3a', 0, H - 60, W, 60); g.save(); g.translate(c + 56, H - 40); g.scale(4 - t * 0.2, 4 - t * 0.2); food(g, 'lettuce', 0, 0); g.restore(); T(g, 'keith', 'chomp' + n, c - 22, H - 40, false, 2); },
  swim(g, t) { const { W, H } = V, im = art.image('drain_far'); if (im) { const o = (t * 260) % im.width; for (let x = -o; x < W; x += im.width) g.drawImage(im, Math.round(x), H - im.height); } else { speed(g, t, '#0b3a5a', '#1a6a8a'); } LOOKS.forEach((l, i) => T(g, l, 'swim' + (Math.floor(t * 9 + i) % 4), 60 + i * 60 + t * 34, 70 + Math.sin(t * 4 + i * 1.4) * 22 + i * 14, false, 1)); },
  trip(g, t) { const { W, H } = V, c = W / 2; speed(g, t, '#8a3a1c', '#a84a26'); rect(g, '#4a2a2a', 0, H - 56, W, 56); T(g, 'linda', 'shell0', c, H - 40, false, 1.5); const x = c - 190 + t * 150; if (x < c - 24) E(g, 'rusher', 'walk' + (Math.floor(t * 14) % 4), x, H - 38, false, 1.5); else { const p = Math.min(1, (x - c + 24) / 120); E(g, 'rusher', p < 1 ? 'hurt' : 'down', c + p * 110, H - 38 - Math.sin(p * 3.14) * 60, false, 1.5); } },
  steps(g, t) { const { W, H } = V, big = 5; rect(g, '#120a24', 0, 0, W, H); disc(g, '#ff7a3f', W / 2, H - 40, 130, 110); disc(g, '#ffd23f', W / 2, H - 40, 96, 82); rect(g, '#2a1230', 0, H - 50, W, 50); T(g, 'gary', 'walk' + (Math.floor(t / 1.6) % 4), W / 2 - 40 + Math.floor(t / 1.6) * 5, H - 44, false, Math.min(4, big - 1)); },
  rest(g, t) { SCENES.steps(g, 9.8); const z = Math.floor(t * 1.5) % 3 + 1; text(g, 'Z'.repeat(z), V.W / 2 + 60, 40, '#fff', { k: 2 }); },
  solo(g, t) { const { W, H } = V, c = W / 2; rect(g, '#0a0418', 0, 0, W, H); for (let i = 0; i < 6; i++) { g.globalAlpha = 0.5; const a = Math.sin(t * 2 + i) * 80; limb(g, ['#ff3a7a', '#3adfff', '#ffd23f'][i % 3], i * W / 5, 0, c + a + (i - 3) * 30, H - 50, 3); } g.globalAlpha = 1; rect(g, '#2a1a4a', 0, H - 50, W, 50); if (!art.prop(g, 'props', 'guitar', c + 62, H - 36, false, { k: 2 })) { disc(g, '#e8263d', c + 40, H - 46, 18, 12); limb(g, '#8a5a2a', c + 54, H - 48, c + 112, H - 60, 5); } T(g, 'susan', t > 6 && t < 9 ? 'chomp' + (Math.floor(t * 3) % 2) : t % 3 < 0.4 ? 'bob0' : 'walk0', c - 30, H - 40, false, 2); lines(g, t < 6 ? 'GUITAR SOLO' : t < 9 ? 'SHE IS EATING THE GUITAR' : 'GUITAR SOLO', c, 34, '#ffd23f', { align: 0.5 }); },
};
function no(g, t) { if (t < 1.1) text(g, 'NO!', V.W / 2, 50, ['#fff', '#ff3a4a'], { k: t < 0.1 ? 8 : 6, align: 0.5 }); }

export function opening(g, songT, { hint = '' } = {}) {
  const { cue, age, scene, sceneAge } = cueAt(songT); (SCENES[scene] || SCENES.slime)(g, sceneAge); if (scene !== 'logo') bars(g);
  if (sceneAge < 0.4 && songT < 1) { g.globalAlpha = 1 - sceneAge / 0.4; rect(g, '#000', 0, 0, V.W, V.H); g.globalAlpha = 1; }
  if (cue && cue.text) {
    const gang = cue.who === 'gang', col = { narrator: '#b8ff7a', lead: '#fff', gang: ['#fff', '#ffd23f'], whisper: '#b8b0d8' }[cue.who], shown = cue.who === 'narrator' ? cue.text.slice(0, Math.floor(age * 22)) : cue.text, max = Math.floor((V.W - 16) / 8);
    if (scene === 'logo') rect(g, 'rgba(10,4,22,.7)', 0, V.H - 34, V.W, 34);
    lines(g, shown, V.W / 2, V.H - (cue.text.length > max ? 28 : 23), col, { align: 0.5, max });
  }
  if (hint && Math.floor(songT * 2) % 3) text(g, hint, V.W / 2, 7, '#ffd23f', { align: 0.5 });
}

// Menus: each screen returns the areas that can be tapped.
export function button(g, label, x, y, w, on, col = '#e8263d') { rect(g, on ? '#fff' : '#120a24', x - 2, y - 2, w + 4, 26); rect(g, col, x, y, w, 22); rect(g, 'rgba(255,255,255,.3)', x, y, w, 3); rect(g, 'rgba(0,0,0,.3)', x, y + 18, w, 4); text(g, label, x + w / 2, y + 7, '#fff', { align: 0.5 }); return { x: x - 2, y: y - 2, w: w + 4, h: 26 }; }
export function coin(g, t) { sewer(g, t); logo(g, V.W / 2, 76); if (Math.floor(t * 1.6) % 2) text(g, 'INSERT COIN', V.W / 2, V.H - 74, ['#fff', '#ffd23f'], { k: 2, align: 0.5 }); text(g, '(OR TAP THE SCREEN)', V.W / 2, V.H - 50, '#b8b0d8', { align: 0.5 }); text(g, 'CREDIT 00', V.W - 6, V.H - 13, '#fff', { align: 1 }); }
function wall(g, t) { const { W, H } = V; rect(g, '#1a1040', 0, 0, W, H); for (let y = -16; y < H + 16; y += 16) for (let x = -32; x < W + 32; x += 32) { const q = (x + (y / 16 % 2) * 16 + t * 6) % (W + 64) - 32; rect(g, '#22164e', q, y + (t * 6 % 16), 14, 14); } }
export function menu(g, t, sel) {
  wall(g, t); logo(g, V.W / 2, 52, 0.75); const w = 190, x = (V.W - w) / 2, y = V.H - 118; const hits = [];
  [['1 PLAYER', '#e8263d'], ['2 PLAYERS', '#1f7fc0'], [sel.easy ? 'EXTRA ORDINARY (EASIER)' : 'ORDINARY', '#2f8a3a'], ['HIGH SCORES', '#7a3ab0']].forEach(([l, c], i) => hits.push(button(g, l, x, y + i * 28, w, sel.i === i, c))); return hits;
}
export function select(g, t, S) {
  wall(g, t); text(g, S.two ? `PLAYER ${S.who + 1}: CHOOSE A TURTLE` : 'CHOOSE YOUR TURTLE', V.W / 2, 10, S.who ? '#8fe8ff' : '#ffd23f', { align: 0.5 }); const hits = [], w = Math.floor((V.W - 20) / 4), h = V.H - 62;
  TURTLES.forEach((d, i) => { const x = 10 + i * w, taken = S.picks.includes(d.id), on = S.i === i; rect(g, on ? (S.who ? '#8fe8ff' : '#ffd23f') : '#120a24', x, 26, w - 4, h); rect(g, taken ? '#2a2440' : ['#8a2434', '#1c5a8a', '#9a6a1c', '#5a2a8a'][i], x + 2, 28, w - 8, h - 4);
    T(g, d.id, taken ? 'shell0' : on ? walk(t, 4) : 'walk0', x + w / 2 - 4, 92, false, 1.5); text(g, d.name, x + w / 2 - 2, 102, '#fff', { align: 0.5 });
    [['SPEED', 1], ['SHELL', d.hp], ['BITE', d.bite * 2]].forEach(([l, n], j) => { text(g, l, x + 7, 118 + j * 17, '#d9d4ff'); rect(g, '#120a24', x + 7, 127 + j * 17, w - 20, 4); rect(g, j ? '#46d95b' : '#ff5a5a', x + 7, 127 + j * 17, j ? (w - 20) * n / 7 : 1 + (i === 1), 4); });
    hits.push({ x, y: 26, w: w - 4, h }); });
  text(g, TURTLES[S.i].line, V.W / 2, V.H - 28, '#fff', { align: 0.5 }); text(g, 'TAP OR PRESS HIDE', V.W / 2, V.H - 14, '#b8b0d8', { align: 0.5 }); return hits;
}
export function map(g, t, stage, looks) {
  const { W, H } = V, s = STAGES[stage]; rect(g, '#d8c08a', 0, 0, W, H); for (let i = 0; i < 40; i++) rect(g, '#cbb27a', (i * 83) % W, (i * 47) % H, 14, 2); const P = i => [34 + i * (W - 68) / 5, H * 0.5 + (i % 2 ? -14 : 12)];
  for (let i = 0; i < 5; i++) { const [a, b] = P(i), [c, d] = P(i + 1); for (let k = 0; k <= 1; k += 0.1) rect(g, i < stage ? '#e8263d' : '#8a6a3a', a + (c - a) * k - 1, b + (d - b) * k - 1, 3, 3); }
  for (let i = 0; i < 6; i++) { const [x, y] = P(i); disc(g, '#5a3a1a', x, y, 8); disc(g, i < stage ? '#e8263d' : i === stage ? '#ffd23f' : i === 5 ? '#1f9fe0' : '#b8986a', x, y, 6); text(g, i === 5 ? 'POND' : i === stage ? 'HERE' : '', x, y + 12, '#5a3a1a', { align: 0.5, shadow: null }); }
  const [x, y] = P(stage); looks.forEach((l, i) => T(g, l, walk(t, 2), x - 6 - i * 18 + t * 1.5, y - 8, false)); rect(g, '#5a1424', 0, 0, W, 40); text(g, s.day, W / 2, 6, '#ffd23f', { align: 0.5 }); text(g, 'STAGE ' + (stage + 1) + ': ' + s.name, W / 2, 21, '#fff', { align: 0.5 });
  rect(g, '#5a1424', 0, H - 44, W, 44); lines(g, s.sub, W / 2, H - 38, '#fff', { align: 0.5, max: Math.floor(W / 8) - 2 }); text(g, 'DISTANCE TODAY: ' + s.dist, W / 2, H - 14, '#ffd23f', { align: 0.5 });
}
export function tally(g, t, w) {
  const { W, H } = V, rows = [['BADDIES FOILED', w.kos], ['PERFECT HIDES', w.perfects], ['ANKLES BITTEN', w.bites], ['BEST COMBO', w.best], ['FRIENDS FOUND', w.friends]], bw = Math.min(W - 24, 290), x = (W - bw) / 2; rect(g, 'rgba(10,4,22,.86)', x, 28, bw, H - 56); rect(g, '#ffd23f', x, 28, bw, 2);
  text(g, 'STAGE CLEAR. EVENTUALLY.', W / 2, 38, ['#fff', '#46d95b'], { align: 0.5 }); rows.forEach(([l, n], i) => { if (t > 0.4 + i * 0.3) { text(g, l, x + 12, 60 + i * 16, '#d9d4ff'); text(g, n, x + bw - 12, 60 + i * 16, '#fff', { align: 1 }); } }); if (t > 2.1) { text(g, 'SPEED BONUS', x + 12, 60 + 5 * 16, '#d9d4ff'); text(g, '0', x + bw - 12, 60 + 5 * 16, '#ff7a7a', { align: 1 }); } if (t > 2.6) text(g, 'SCORE ' + w.score, W / 2, H - 48, '#ffd23f', { align: 0.5 });
}
export function over(g, t, sel) {
  rect(g, 'rgba(10,4,22,.8)', 0, 0, V.W, V.H); const n = Math.max(0, 9 - Math.floor(t)); text(g, 'EVERYONE WENT HOME', V.W / 2, 40, '#fff', { align: 0.5 }); text(g, 'CONTINUE?', V.W / 2, 58, ['#fff', '#ffd23f'], { k: 2, align: 0.5 }); text(g, n || 'NO RUSH', V.W / 2, 86, ['#fff', '#ff3a4a'], { k: n ? 5 : 3, align: 0.5 }); const x = V.W / 2 - 80; return [button(g, 'INSERT COIN', x, V.H - 82, 160, sel === 0, '#2f8a3a'), button(g, 'GIVE UP', x, V.H - 50, 160, sel === 1)];
}
export function pause(g, sel, muted) { rect(g, 'rgba(10,4,22,.78)', 0, 0, V.W, V.H); text(g, 'HAVING A LITTLE REST', V.W / 2, 34, '#ffd23f', { align: 0.5 }); const x = V.W / 2 - 90; return ['CARRY ON', muted ? 'SOUND: OFF' : 'SOUND: ON', 'TITLE SCREEN', 'LEAVE FOR ARCADE'].map((l, i) => button(g, l, x, 58 + i * 32, 180, sel === i, ['#2f8a3a', '#1f7fc0', '#7a3ab0', '#e8263d'][i])); }
export function scores(g, t, list, mine) {
  wall(g, t); text(g, 'SLOWEST AND BEST', V.W / 2, 12, ['#fff', '#ffd23f'], { k: V.W > 330 ? 2 : 1, align: 0.5 }); const x = V.W / 2 - 110; list.slice(0, 8).forEach((s, i) => { if (t < i * 0.12) return; const c = i === mine && Math.floor(t * 4) % 2 ? '#fff' : ['#ffd23f', '#ff9a3f', '#ff7ab8', '#8fe8ff'][i % 4], y = 42 + i * 18; text(g, i + 1 + '.', x, y, c); text(g, s.n, x + 34, y, c); text(g, String(s.s).padStart(6, '0'), x + 140, y, c, { align: 1 }); text(g, s.w || '', x + 154, y, '#b8b0d8'); });
}
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!?-';
export function initials(g, t, S) { // tap a letter, or use the stick
  wall(g, t); text(g, 'A VERY ORDINARY SCORE!', V.W / 2, 10, '#ffd23f', { align: 0.5 }); text(g, S.score, V.W / 2, 24, '#fff', { align: 0.5 }); for (let i = 0; i < 3; i++) text(g, S.name[i] || (Math.floor(t * 3) % 2 ? '_' : ' '), V.W / 2 - 48 + i * 34, 40, ['#fff', '#46d95b'], { k: 3 });
  const hits = [], w = Math.floor((V.W - 20) / 10), h = 30; for (let i = 0; i < 30; i++) { const x = 10 + (i % 10) * w, y = 76 + Math.floor(i / 10) * h, l = ABC[i] || 'OK', on = S.i === i; rect(g, on ? '#ffd23f' : '#120a24', x, y, w - 3, h - 4); rect(g, l === 'OK' ? '#2f8a3a' : '#3a2a6a', x + 2, y + 2, w - 7, h - 8); text(g, l, x + w / 2 - 1, y + 9, '#fff', { align: 0.5 }); hits.push({ x, y, w: w - 3, h: h - 4 }); } return hits;
}
export const letter = i => ABC[i] || 'OK';
const END = ['THEY HAD REACHED THE POND.', 'IT WAS 340 METRES.', 'THE BARON FELL IN HIS OWN SLIME.', 'HE IS NOW AN ORDINARY BARON.', 'THE SANDWICH WAS NEVER FOUND.', 'SUSAN KNOWS SOMETHING.', 'STARRING: GARY. LINDA. KEITH. SUSAN.', 'ALSO COLIN.', 'NO TURTLES WERE HURRIED IN THE MAKING OF THIS GAME.', 'WINNERS DO NOT RUSH.', 'THANK YOU FOR PLAYING SO SLOWLY.'];
export function ending(g, t, looks, songT) {
  const { W, H } = V, im = art.image('pond'); if (im) cover(g, im); else { for (let i = 0; i < 10; i++) rect(g, ['#1a1040', '#3a1a5e', '#7a2a6e', '#ff8a5a'][Math.min(3, i / 2.6 | 0)], 0, i * 12, W, 12); disc(g, '#fff1c9', W / 2, 84, 22); rect(g, '#1c3a2a', 0, 104, W, 14); rect(g, '#1a4a7a', 0, 116, W, H); for (let i = 0; i < 24; i++) rect(g, i % 3 ? '#2a6a9a' : '#ffd6a0', (i * 67 + Math.sin(t + i) * 8) % W, 122 + (i * 13) % (H - 126), 22, 2); }
  looks.forEach((l, i) => T(g, l, 'swim' + (Math.floor(t * 3 + i) % 4), W / 2 - 90 + i * 60 + Math.sin(t * 0.4 + i) * 16, H - 52 + Math.sin(t * 1.4 + i * 2) * 5, i % 2 === 1));
  const n = Math.floor(t / 4.2); rect(g, 'rgba(10,4,22,.6)', 0, 30, W, 34); if (n < END.length) lines(g, END[n], W / 2, 36, '#fff', { align: 0.5, max: Math.floor(W / 8) - 2 }); else { text(g, 'THE END', W / 2, 40, ['#fff', '#ffd23f'], { k: 2, align: 0.5 }); }
  const { cue } = cueAt(songT); if (cue && cue.text && songT > 12) text(g, cue.text.slice(0, Math.floor(W / 8)), W / 2, H - 14, '#b8ff7a', { align: 0.5 });
}
