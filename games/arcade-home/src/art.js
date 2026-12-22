// Pictures drawn on the spot: lit cabinet signs, and screens for games without a photo.
const el = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function lines(x, text, max, font, size, low, rows, tall = 999) { for (let s = size; s >= low; s -= 2) { x.font = s + 'px ' + font; const out = ['']; for (const w of text.split(' ')) { const t = (out[out.length - 1] + ' ' + w).trim(); if (x.measureText(t).width <= max || !out[out.length - 1]) out[out.length - 1] = t; else out.push(w); } if (out.length <= rows && out.length * s <= tall && out.every(l => x.measureText(l).width <= max)) return [out, s]; } return [[text], low]; }
export function makeMarquee(g) {
  const c = el(640, 190), x = c.getContext('2d'), k = x.createLinearGradient(0, 0, 640, 190); k.addColorStop(0, g.color); k.addColorStop(1, g.color2); x.fillStyle = k; x.fillRect(0, 0, 640, 190);
  x.save(); x.translate(320, 120); x.globalAlpha = .16; x.fillStyle = '#fff'; for (let i = 0; i < 16; i++) { x.rotate(Math.PI / 8); x.beginPath(); x.moveTo(0, 0); x.lineTo(460, -52); x.lineTo(460, 52); x.fill(); } x.restore();
  const [rows, s] = lines(x, g.title, 560, 'Shrikhand', 92, 34, g.title.length > 15 ? 2 : 1, 138), h = s * .94; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  rows.forEach((t, i) => { const y = 99 + (i - (rows.length - 1) / 2) * h; x.lineWidth = s * .26; x.strokeStyle = '#2a0d3d'; x.strokeText(t, 320, y + s * .05); x.fillStyle = '#fff6e2'; x.fillText(t, 320, y); });
  x.strokeStyle = 'rgba(255,246,226,.9)'; x.lineWidth = 7; x.strokeRect(7, 7, 626, 176); return c;
}
export function makeArt(g) {
  const c = el(512, 384), x = c.getContext('2d'), k = x.createRadialGradient(256, 180, 20, 256, 192, 340); k.addColorStop(0, g.color); k.addColorStop(1, '#1d0b30'); x.fillStyle = k; x.fillRect(0, 0, 512, 384); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  const big = g.action === 'add' ? '+' : g.action === 'unlock' ? '?' : null; x.fillStyle = 'rgba(255,255,255,.1)'; for (let i = 0; i < 26; i++) { const r = 4 + (i * 37 % 17); x.beginPath(); x.arc((i * 197) % 512, (i * 131) % 384, r, 0, 7); x.fill(); }
  if (big) { x.font = '290px Shrikhand'; x.lineWidth = 34; x.strokeStyle = '#2a0d3d'; x.strokeText(big, 256, 205); x.fillStyle = g.color2; x.fillText(big, 256, 197); return c; }
  const [rows, s] = lines(x, g.title, 440, 'Shrikhand', 84, 30, 4); rows.forEach((t, i) => { const y = 192 + (i - (rows.length - 1) / 2) * s; x.lineWidth = s * .28; x.strokeStyle = '#2a0d3d'; x.strokeText(t, 256, y); x.fillStyle = i % 2 ? g.color2 : '#fff6e2'; x.fillText(t, 256, y); }); return c;
}
export const artData = g => makeArt(g).toDataURL('image/webp', .8);
