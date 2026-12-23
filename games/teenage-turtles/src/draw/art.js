// Finished sprites if there are any, stand-ins if not. `public/art/atlas.json` lists what exists.
import * as rough from './rough.js';
const base = import.meta.env.BASE_URL + 'art/';
const imgs = {}; let atlas = { sprites: {}, images: {} };
const load = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
export async function loadArt(progress = () => {}) {
  try { const r = await fetch(base + 'atlas.json'); if (r.ok && (r.headers.get('content-type') || '').includes('json')) atlas = await r.json(); } catch (e) {}
  const files = [...new Set([...Object.values(atlas.sprites).map(s => s.file), ...Object.values(atlas.images)])]; let n = 0;
  await Promise.all(files.map(async f => { imgs[f] = await load(base + f); progress(++n / files.length); }));
}
export const image = k => imgs[atlas.images[k]] || null;
// Draws a frame with its feet at x, y. `turn` spins it in quarter turns.
function put(g, key, f, x, y, flip, o = {}) {
  const s = atlas.sprites[key], fr = s && (s.frames[f] || s.frames[f.replace(/\d$/, '0')] || s.frames.walk0), im = s && imgs[s.file]; if (!fr || !im) return false;
  const [sx, sy, w, h, ax, ay] = fr, src = o.white ? tinted(s.file, im) : im, k = o.k || 1; g.save(); g.translate(Math.round(x), Math.round(y)); if (flip) g.scale(-1, 1); if (o.sy) g.scale(1, o.sy); if (k !== 1) g.scale(k, k);
  g.drawImage(src, sx, sy, w, h, -ax, -ay, w, h); g.restore(); return true;
}
const whites = {};
function tinted(f, im) { if (whites[f]) return whites[f]; const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); return whites[f] = c; }
export const has = key => !!atlas.sprites[key];
export function turtle(g, look, f, x, y, flip, o) { if (!put(g, look, f, x, y, flip, o) && !(look === 'friend' && put(g, 'gary', f, x, y, flip, o))) rough.turtle(g, look, f, x, y, flip); }
export function enemy(g, type, f, x, y, flip, o) { if (!put(g, type, f, x, y, flip, o)) { rough.enemy(g, type, f, x, y, flip); } }
export const prop = (g, name, f, x, y, flip, o) => put(g, name, f, x, y, flip, o);
