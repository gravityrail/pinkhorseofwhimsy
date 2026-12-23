// Stand-in scenery for each stage: far, middle and ground layers that scroll at different speeds.
import { rect, disc, canvas, text } from './pix.js';
import { image } from './art.js';
const PAL = {
  street: { sky: ['#1a1040', '#3a1a5e', '#7a2a6e'], far: '#241650', mid: '#3b2560', lit: '#ffd23f', road: '#3f3a5a', kerb: '#6a6488', line: '#54507a' },
  market: { sky: ['#0e1a3a', '#1c3a5a', '#2f6a6a'], far: '#14284a', mid: '#2a4a5a', lit: '#ff9a3f', road: '#4a4038', kerb: '#7a6a58', line: '#5c5046' },
  site: { sky: ['#3a1428', '#8a3a2a', '#e87a3a'], far: '#4a2030', mid: '#6a3a2a', lit: '#ffd23f', road: '#6a5040', kerb: '#8a6a50', line: '#7a5e4a' },
  tower: { sky: ['#0a0a22', '#1a1a3e', '#2a2a5a'], far: '#1c1c48', mid: '#34345e', lit: '#8fe8ff', road: '#5a4a6e', kerb: '#c9a94a', line: '#6e5c86' },
};
const SIGNS = { street: ['LAUNDRY', 'VHS', 'NOODLES', 'PAWN', 'ARCADE', 'SHOES'], market: ['SALAD', 'FISH', 'HATS', 'SOUP', 'LAMPS', 'MORE SALAD'], site: ['DANGER', 'BRICKS', 'KEEP OUT', 'MIND HEAD', 'TEA'], tower: ['RUSH', 'FASTER', 'HURRY', 'NOW', 'QUICK'] };
const cache = {};
const h = n => { const s = Math.sin(n * 127.1) * 43758.5; return s - Math.floor(s); };
function strip(id, W, H, layer) {
  const k = id + layer + W + 'x' + H; if (cache[k]) return cache[k]; const p = PAL[id], c = canvas(W, H), g = c.getContext('2d');
  if (layer === 'far') { for (let x = 0, i = 0; x < W; i++) { const w = 22 + h(i) * 34 | 0, t = 30 + h(i + 9) * H * 0.5 | 0; rect(g, p.far, x, t, w, H); for (let y = t + 5; y < H - 8; y += 8) for (let q = x + 4; q < x + w - 4; q += 7) if (h(q * 3 + y) > 0.72) rect(g, p.lit, q, y, 3, 4); x += w + (h(i + 3) * 8 | 0); } }
  else for (let x = 0, i = 0; x < W; i++) {
    const w = Math.min(W - x, 86 + h(i + 40) * 60 | 0), t = 10 + h(i + 20) * 34 | 0; rect(g, '#120a24', x, t, w, H); rect(g, p.mid, x + 2, t + 2, w - 4, H); rect(g, 'rgba(255,255,255,.12)', x + 2, t + 2, w - 4, 3); rect(g, 'rgba(0,0,0,.25)', x + w - 12, t + 5, 10, H);
    for (let y = t + 12; y < H - 58; y += 20) for (let q = x + 10; q < x + w - 20; q += 20) { const on = h(q + y * 3) > 0.6; rect(g, '#120a24', q - 1, y - 1, 12, 14); rect(g, on ? p.lit : '#1c1840', q, y, 10, 12); rect(g, '#120a24', q + 4, y, 1, 12); }
    const sg = SIGNS[id][i % SIGNS[id].length]; rect(g, '#120a24', x + 8, H - 52, w - 16, 14); rect(g, ['#e8263d', '#1f9fe0', '#2fae5a', '#c83aa0'][i % 4], x + 9, H - 51, w - 18, 12); if (sg.length * 8 < w - 18) text(g, sg, x + w / 2, H - 49, '#fff', { align: 0.5 });
    rect(g, '#120a24', x + 14, H - 34, w - 44, 34); rect(g, id === 'market' ? '#ffcf7a' : '#5a7ab8', x + 16, H - 32, w - 48, 24); rect(g, '#120a24', x + w - 26, H - 36, 18, 36); rect(g, '#5a2a3a', x + w - 24, H - 34, 14, 34); x += w;
  }
  return cache[k] = c;
}
const tile = (g, c, off, y, W, k = 1, h = c.height / k) => { const w = c.width / k; let x = -((off % w + w) % w); for (; x < W; x += w) g.drawImage(c, Math.round(x * 2) / 2, y, w, h); };
export function backdrop(g, V, world, t) {
  const { W, H, y0 } = V, id = world.def.id, cam = Math.round(world.cam);
  if (world.water) return drain(g, V, world, t);
  const p = PAL[id], horizon = y0 - 4, far = image(id + '_far'), mid = image(id + '_mid'), ground = image(id + '_ground');
  if (far) tile(g, far, cam * 0.22, horizon - far.height / 2, W, 2); else { const sk = p.sky; for (let i = 0; i < 12; i++) rect(g, sk[Math.min(2, i / 4 | 0)], 0, horizon * i / 12, W, horizon / 12 + 1); disc(g, '#fff1c9', W * 0.76 - cam * 0.03, 42, 15); tile(g, strip(id, 720, horizon - 20, 'far'), cam * 0.25, 20, W); }
  if (mid) tile(g, mid, cam, horizon - mid.height / 2, W, 2); else tile(g, strip(id, 960, horizon - 26, 'mid'), cam, 26, W);
  if (ground) tile(g, ground, cam, horizon, W, 2, Math.max(100, H - horizon)); else { rect(g, p.kerb, 0, horizon, W, 6); rect(g, '#120a24', 0, horizon + 6, W, 2); rect(g, p.road, 0, horizon + 8, W, H - horizon); for (let r = 0; r < 4; r++) for (let x = -((cam + r * 23) % 64); x < W; x += 64) rect(g, p.line, x, horizon + 16 + r * 18, 26, 2); }
}
function drain(g, V, world, t) {
  const { W, H } = V, cam = Math.round(world.cam), far = image('drain_far'), mid = image('drain_mid');
  if (far) tile(g, far, cam * 0.45, 0, W, 2, H); else { rect(g, '#0b2a3e', 0, 0, W, H); for (let y = 0, r = 0; y < H; y += 16, r++) for (let x = -((cam * 0.4 + (r % 2) * 16) % 32); x < W; x += 32) { rect(g, '#0f3850', x, y, 30, 14); if (h(r * 31 + Math.floor((x + cam * 0.4) / 32)) > 0.85) rect(g, '#1a5a5a', x + 4, y + 3, 12, 6); } }
  if (mid) tile(g, mid, cam * 0.8, H - mid.height / 2, W, 2); else if (!far) for (let x = -((cam * 0.75) % 260); x < W; x += 260) { rect(g, '#07202e', x, 0, 26, H); rect(g, '#1a4a5a', x + 3, 0, 5, H); disc(g, '#07202e', x + 140, 60, 34); disc(g, '#041018', x + 140, 60, 28); rect(g, '#46d95b', x + 126, 74, 4, 40); }
  g.globalAlpha = 0.1; for (let i = 0; i < 5; i++) { const x = ((i * 113 - cam * 0.5 + Math.sin(t + i) * 12) % (W + 80) + W + 80) % (W + 80) - 40; for (let y = 0; y < H; y += 4) rect(g, '#aef6ff', x - y * 0.3, y, 20, 4); } g.globalAlpha = 1;
  for (let x = 0; x < W; x += 4) rect(g, '#8fe8ff', x, 24 + Math.sin((x + cam) * 0.05 + t * 2) * 2, 4, 2);
}
