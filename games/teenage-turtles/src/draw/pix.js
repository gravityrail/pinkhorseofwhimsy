// Pixel helpers and the arcade lettering. Everything is drawn at 1:1 on a small canvas that the browser enlarges.
export const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
export const rect = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
export function limb(g, c, x0, y0, x1, y1, w) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) / 2)); g.fillStyle = c; for (let i = 0; i <= n; i++) g.fillRect(Math.round(x0 + (x1 - x0) * i / n - w / 2), Math.round(y0 + (y1 - y0) * i / n - w / 2), w, w); }
export function disc(g, c, x, y, r, ry = r) { g.fillStyle = c; for (let j = -Math.floor(ry); j <= ry; j++) { const w = Math.floor(r * Math.sqrt(Math.max(0, 1 - (j * j) / (ry * ry + 0.01)))); g.fillRect(Math.round(x) - w, Math.round(y) + j, w * 2 + 1, 1); } }

const sheets = {}; let base = null;
const FIRST = 32, COUNT = 95;
export async function loadFont() {
  try { await document.fonts.load('8px PS2P'); } catch (e) {}
  const c = canvas(COUNT * 8, 9), g = c.getContext('2d', { willReadFrequently: true }); g.font = '8px PS2P, monospace'; g.textBaseline = 'top'; g.fillStyle = '#fff';
  for (let i = 0; i < COUNT; i++) g.fillText(String.fromCharCode(FIRST + i), i * 8, 0);
  const d = g.getImageData(0, 0, c.width, 9); for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 110 ? 255 : 0; g.putImageData(d, 0, 0); base = c;
}
function sheet(col) { // a colour, or [top, bottom] for two-tone lettering
  const k = String(col); if (sheets[k]) return sheets[k];
  const c = canvas(base.width, 9), g = c.getContext('2d'); g.drawImage(base, 0, 0); g.globalCompositeOperation = 'source-in';
  g.fillStyle = Array.isArray(col) ? col[1] : col; g.fillRect(0, 0, c.width, 9);
  if (Array.isArray(col)) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = col[0]; g.fillRect(0, 0, c.width, 4); }
  return sheets[k] = c;
}
export const textW = (s, k = 1) => s.length * 8 * k;
// Each finished string is kept as one small picture: copying letters one at a time is slow on a graphics chip.
const made = new Map();
function word(s, col, k, shadow) {
  const key = s + '|' + col + '|' + k + '|' + shadow; let c = made.get(key); if (c) { made.delete(key); made.set(key, c); return c; }
  c = canvas(textW(s, k) + 2 * k, 10 * k + 2); const q = c.getContext('2d'); q.imageSmoothingEnabled = false;
  const put = (sh, dx, dy) => { for (let i = 0; i < s.length; i++) { const n = s.charCodeAt(i) - FIRST; if (n > 0 && n < COUNT) q.drawImage(sh, n * 8, 0, 8, 9, 1 + i * 8 * k + dx, 1 + dy, 8 * k, 9 * k); } };
  if (shadow) { const sh = sheet(shadow); put(sh, k, k); put(sh, 0, k); put(sh, k, 0); if (k > 1) { put(sh, -1, 0); put(sh, 0, -1); } } put(sheet(col), 0, 0);
  if (base) { made.set(key, c); if (made.size > 240) made.delete(made.keys().next().value); } return c;
}
export function text(g, s, x, y, col = '#fff', { k = 1, align = 0, shadow = '#120a24' } = {}) {
  s = String(s); if (!s) return; g.drawImage(word(s, col, k, shadow), Math.round(x - textW(s, k) * align) - 1, Math.round(y) - 1);
}
export function wrap(s, max) { const out = []; let l = ''; for (const w of s.split(' ')) { if ((l + ' ' + w).trim().length > max) { out.push(l); l = w; } else l = (l + ' ' + w).trim(); } out.push(l); return out; }
export function lines(g, s, x, y, col, o = {}) { const ls = wrap(s, o.max || 30); ls.forEach((l, i) => text(g, l, x, y + i * 11 * (o.k || 1), col, o)); return ls.length; }
