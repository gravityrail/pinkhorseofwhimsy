// Stand-in characters drawn in code. Used until (and wherever) there is no finished sprite.
import { rect, limb, disc, canvas } from './pix.js';
// Each stand-in pose is drawn once and kept.
const kept = {};
const keep = (key, w, h, ax, ay, draw) => (g, x, y, flip) => { let c = kept[key]; if (!c) { c = kept[key] = canvas(w, h); draw(c.getContext('2d'), ax, ay); } g.save(); g.translate(Math.round(x), Math.round(y)); if (flip) g.scale(-1, 1); g.drawImage(c, -ax, -ay); g.restore(); };
export const turtle = (g, look, f, x, y, flip) => keep('t' + look + f, 90, 70, 45, 45, (q, X, Y) => drawTurtle(q, look, f, X, Y, false))(g, x, y, flip);
export const enemy = (g, type, f, x, y, flip) => keep('e' + type + f, 180, 160, 90, 125, (q, X, Y) => drawEnemy(q, type, f, X, Y, false))(g, x, y, flip);
const SKIN = { gary: ['#6fbf4a', '#3f7d34', '#8a5a2b'], linda: ['#8fca5a', '#4f8d3a', '#b0683a'], keith: ['#5a9a56', '#2f6638', '#5f5a3a'], susan: ['#a3c94a', '#5d8a2f', '#8f3f3a'], friend: ['#7fb58a', '#477a5a', '#6a5a7a'] };
// Anchor: x centre, y ground.
function drawTurtle(g, look, f, x, y, flip) {
  const [lite, dark, shell] = SKIN[look] || SKIN.friend, s = flip ? -1 : 1; g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(s, 1);
  const n = +f.slice(-1) || 0, shellAt = (yy, w = 15) => { disc(g, '#1a0f1e', 0, yy, w + 1, 11); disc(g, shell, 0, yy, w, 10); disc(g, '#d9a45b', -4, yy - 5, 4, 2); rect(g, 'rgba(0,0,0,.28)', -9, yy - 1, 18, 1); rect(g, 'rgba(0,0,0,.28)', -4, yy - 8, 1, 15); rect(g, 'rgba(0,0,0,.28)', 5, yy - 8, 1, 15); rect(g, '#e8d59a', -w + 1, yy + 6, w * 2 - 2, 3); };
  const head = (hx, hy, eye = '#111') => { disc(g, '#1a0f1e', hx, hy, 7, 6); disc(g, lite, hx, hy, 6, 5); rect(g, '#fff', hx + 1, hy - 3, 4, 4); rect(g, eye, hx + 3, hy - 2, 2, 2); rect(g, dark, hx + 1, hy + 2, 5, 1); };
  if (f.startsWith('shell')) { if (n) { g.scale(-1, 1); } shellAt(-9); rect(g, '#120a14', 11, -8, 5, 5); if (f !== 'shell1') { rect(g, '#fff', 12, -7, 1, 2); rect(g, '#fff', 15, -7, 1, 2); } }
  else if (f.startsWith('flip')) { g.scale(1, -1); const k = n ? 3 : -3; limb(g, dark, -10, 17 - 2, -14 + k, 24, 4); limb(g, dark, 9, 15, 13 + k, 24, 4); shellAt(10); g.scale(1, -1); head(19, -8 + k / 3); }
  else if (f.startsWith('swim')) { const k = [-8, -3, 5, 0][n]; limb(g, dark, 6, -8, 10 - 4, -8 + k * 1.6, 5); limb(g, dark, -11, -7, -18, -7 - k * 0.7, 4); shellAt(-10); head(20, -12); limb(g, lite, 8, -6, 2, -6 + k * 1.4, 5); }
  else { const w = f.startsWith('walk') ? [[4, -3], [0, 2], [-3, 4], [2, 0]][n] : [0, 0]; limb(g, dark, 9, -6, 10 + w[1], -2, 5); limb(g, dark, -9, -6, -10 + w[0], -2, 5); shellAt(-12 - (f === 'walk1' || f === 'walk3' ? 1 : 0)); limb(g, lite, 11, -6, 12 + w[0], -2, 5); limb(g, lite, -8, -6, -8 + w[1], -2, 5);
    const h = { chomp0: [17, -14], chomp1: [25, -7], bob0: [19, -20], bob1: [20, -9], hurt: [17, -17], peek: [21, -18], sleep: [20, -8], chew: [19, -13] }[f] || [19, -14 + (n % 2)]; limb(g, lite, 12, -11, h[0], h[1], 6); head(...h, f === 'hurt' ? '#d22' : '#111'); if (f === 'blink' || f === 'sleep') { rect(g, lite, h[0] + 1, h[1] - 3, 4, 4); rect(g, dark, h[0] + 1, h[1] - 1, 4, 1); } if (f === 'chew') rect(g, '#7a1f2a', h[0] + 2, h[1] + 2, 4, 2); if (f === 'chomp0') rect(g, '#7a1f2a', h[0] + 2, h[1] + 1, 5, 3); }
  g.restore();
}
const LOOK = {
  slasher: ['#c8324a', '#33203e', 'sword'], boots: ['#f0b429', '#28406e', 'boots'], gunner: ['#7a4fd0', '#25233a', 'gun'], rusher: ['#e86a1c', '#3a2a22', 'helmet'], digger: ['#3f9a8a', '#5a4632', 'spade'], chainer: ['#2a2a34', '#55313a', 'chain'], bomber: ['#4a74c9', '#2f2a22', 'bomb'], hammerer: ['#a83232', '#3a3a48', 'hammer'],
  diver: ['#1c6a7a', '#103a4a', 'gun'], knifer: ['#8a3a7a', '#103a4a', 'sword'], scooter: ['#d8a21c', '#103a4a', 'helmet'],
  knight: ['#b8c0d0', '#6a7288', 'sword'], chef: ['#f4f0e4', '#8a8a96', 'cleaver'], foreman: ['#f0c020', '#35506a', 'spade'], baron: ['#e8e4f0', '#a01838', 'gun'],
};
function drawEnemy(g, type, f, x, y, flip) {
  const [a, b, tool] = LOOK[type] || LOOK.slasher, big = ['hammerer', 'knight', 'chef', 'foreman', 'baron', 'sub'].includes(type), k = big ? 1.28 : 1, n = +f.slice(-1) || 0;
  g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(flip ? -1 : 1, 1);
  if (type === 'sub') { disc(g, '#1a0f1e', 0, -24, 49, 25); disc(g, '#e8b820', 0, -24, 47, 23); rect(g, '#e8b820', -14, -56, 26, 14); disc(g, '#8fe8ff', 26, -26, 10); disc(g, '#8fe8ff', -2, -24, 7); disc(g, '#8fe8ff', -26, -24, 7); rect(g, '#7a4a10', -47, -10, 94, 3); g.restore(); return; }
  if (f === 'down') { limb(g, b, -26 * k, -5, -6, -6, 8); limb(g, a, -6, -8, 16 * k, -8, 14); disc(g, '#e8b48a', 26 * k, -9, 7); g.restore(); return; }
  const hip = -26 * k, sh = -46 * k, hd = -56 * k, lean = { wind: -6, hit: 8, hurt: -7, taunt: 0 }[f] || 0, st = f.startsWith('walk') ? [8, 3, -8, -3][n] : f === 'hit' ? 9 : 5, up = n % 2;
  const leg = tool === 'boots' && f === 'wind' ? -16 : tool === 'boots' && f === 'hit' ? 20 : st;
  limb(g, b, -3, hip, -st, -3, 8 * k | 0); limb(g, b, 3, hip, leg, tool === 'boots' && (f === 'hit' || f === 'wind') ? -12 : -3, 8 * k | 0); rect(g, tool === 'boots' ? '#e8263d' : '#1c1420', leg - 4, tool === 'boots' && (f === 'hit' || f === 'wind') ? -14 : -5, 13, 6); rect(g, '#1c1420', -st - 4, -5, 12, 5);
  limb(g, '#1a0f1e', 0, hip, lean, sh + up, 17 * k | 0); limb(g, a, 0, hip, lean, sh + up, 14 * k | 0); rect(g, 'rgba(255,255,255,.25)', lean, sh - 2, 5, 16);
  disc(g, '#1a0f1e', lean + 2, hd + up, 9 * k, 9 * k); disc(g, tool === 'helmet' ? '#e8263d' : '#e8b48a', lean + 2, hd + up, 8 * k, 8 * k); rect(g, '#111', lean + 4, hd - 2 + up, 5, 2); rect(g, tool === 'helmet' ? '#8fe8ff' : a, lean - 7, hd - 8 * k + up, 17, 4); if (type === 'chef') rect(g, '#fff', lean - 9, hd - 26, 21, 17); if (type === 'foreman') rect(g, '#f0c020', lean - 10, hd - 12, 24, 6);
  const hx = { wind: -14, hit: 25, taunt: 6, hurt: -12 }[f] ?? 14, hy = { wind: sh - 14, hit: -20 * k, taunt: sh - 18, hurt: sh - 4 }[f] ?? -32 * k; limb(g, '#e8b48a', lean, sh + 4, hx, hy, 6);
  const swing = f === 'wind' ? [-10, -26] : f === 'hit' ? [22, 12] : f === 'taunt' ? [4, -24] : [13, -15];
  if (tool === 'sword') limb(g, '#e6f4ff', hx, hy, hx + swing[0] * 1.2 * k, hy + swing[1] * 1.2 * k, 4);
  if (tool === 'cleaver') { limb(g, '#7a4a2a', hx, hy, hx + swing[0] * 0.5, hy + swing[1] * 0.5, 4); disc(g, '#e6f4ff', hx + swing[0], hy + swing[1], 9, 7); }
  if (tool === 'gun') { rect(g, '#1c1420', 6, -34 * k, 24, 6); rect(g, f === 'wind' ? '#ff5a5a' : '#7af0ff', 28, -33 * k, 4, 4); }
  if (tool === 'spade') { limb(g, '#a87a4a', hx - swing[0] * 0.4, hy - swing[1] * 0.4, hx + swing[0], hy + swing[1], 4); disc(g, '#c8d4e0', hx + swing[0] * 1.3, hy + swing[1] * 1.3, 6, 7); }
  if (tool === 'hammer') { limb(g, '#a87a4a', hx, hy, hx + swing[0] * 1.3, hy + swing[1] * 1.3, 5); disc(g, '#8a90a8', hx + swing[0] * 1.4, hy + swing[1] * 1.4, 13, 10); }
  if (tool === 'chain') for (let i = 0; i < 6; i++) rect(g, i % 2 ? '#fff' : '#9aa4b8', hx + swing[0] * i * 0.24, hy + swing[1] * i * 0.24 + Math.sin(i) * 2, 4, 3);
  if (tool === 'bomb' && f !== 'hit') { disc(g, '#1c1c28', hx, hy - 6, 6); rect(g, '#ffd23f', hx + 3, hy - 14, 3, 3); }
  g.restore();
}
