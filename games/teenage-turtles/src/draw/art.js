// Sprites and pictures, listed in `public/art/atlas.json`. Made by tools/art.mjs and tools/slice.py.
const base = import.meta.env.BASE_URL + 'art/';
const imgs = {}; let atlas = { sprites: {}, images: {} };
const load = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
export async function loadArt(progress = () => {}) {
  try { const r = await fetch(base + 'atlas.json'); if (r.ok && (r.headers.get('content-type') || '').includes('json')) atlas = await r.json(); } catch (e) {}
  const files = [...new Set([...Object.values(atlas.sprites).map(s => s.file), ...Object.values(atlas.images)])]; let n = 0;
  await Promise.all(files.map(async f => { imgs[f] = await load(base + f); progress(++n / files.length); }));
}
export const image = k => imgs[atlas.images[k]] || null;
const FINE = 2; // the pictures are drawn at twice the size the game thinks in
const near = { wind: 'wind1', hit: 'hit0', swim3: 'swim1' };
export const steps = key => (atlas.sprites[key] && atlas.sprites[key].frames.walk5 ? 6 : 4);
// Draws a frame with its feet at x, y.
function put(g, key, f, x, y, flip, o = {}) {
  const s = atlas.sprites[key], fr = s && (s.frames[f] || s.frames[near[f]] || s.frames[f.replace(/\d$/, '0')] || s.frames.walk0), im = s && imgs[s.file]; if (!fr || !im) return false;
  const [sx, sy, w, h, ax, ay] = fr, src = o.white ? tinted(s.file, im) : im, k = (o.k || 1) / FINE; g.save(); g.translate(Math.round(x * FINE) / FINE, Math.round(y * FINE) / FINE); g.scale(flip ? -k : k, k);
  g.drawImage(src, sx, sy, w, h, -ax, -ay, w, h); g.restore(); return true;
}
// How tall a character stands, for things drawn above it.
export const tall = (key, f = 'walk0') => { const s = atlas.sprites[key], q = s && s.frames[f]; return q ? q[3] / FINE : 0; };
const whites = {};
function tinted(f, im) { if (whites[f]) return whites[f]; const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); return whites[f] = c; }
export const has = key => !!atlas.sprites[key];
export const turtle = put, enemy = put;
export const prop = (g, name, f, x, y, flip, o) => put(g, name, f, x, y, flip, o);
