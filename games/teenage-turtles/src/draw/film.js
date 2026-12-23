// Short cartoon clips for the opening's action shots. The song leads and the picture follows. Any clip that is late,
// missing or refused (car browsers may block video while driving) is simply not shown, and the drawn shot plays instead.
import { view as V } from './scene.js';
import { THEME } from '../theme.js';
// shot name: [file, seconds of it to show, where to start]
export const FILM = { storm: ['storm', 2.8, 0], burst: ['burst', 2, 0], drop: ['swoop', 2.4, 0], barrage: ['barrage', 2, 1.4], ricochet: ['barrage', 3.4, 1], stampede: ['stampede', 2.4, 0], walkaway: ['walkaway', 4.7, 0] };
const reels = {}; let shot = -1, on = null, late = 0;
export function loadFilm() {
  for (const [file] of Object.values(FILM)) { if (reels[file]) continue; const v = document.createElement('video'); v.muted = v.playsInline = true; v.preload = 'auto'; v.src = import.meta.env.BASE_URL + 'film/' + file + '.mp4'; v.load(); reels[file] = v; }
}
export function stopFilm() { for (const v of Object.values(reels)) v.pause(); shot = -1; on = null; }
const cue = (name, d) => { const f = FILM[name], v = f && reels[f[0]]; return v ? { v, from: f[2], rate: Math.min(1, f[1] / d) } : null; };
// Draws this moment of the shot and says whether it did.
export function film(g, { name, u, d, i }) {
  if (i !== shot) { // a new shot: use its clip only if it is ready now, so a shot never changes style half way
    if (on) on.v.pause(); shot = i; late = 0; on = cue(name, d);
    if (on) { const { v, rate, from } = on; if (v.readyState < 2 || v.error) on = null; else { if (Math.abs(v.currentTime - from - u * rate) > 0.15) v.currentTime = from + u * rate; v.playbackRate = rate; const p = v.play(); if (p) p.catch(() => {}); } }
    const next = THEME.shots[i + 1], n = next && cue(next[1], 1); if (n && (!on || n.v !== on.v) && n.v.readyState > 0 && Math.abs(n.v.currentTime - n.from) > 0.1) n.v.currentTime = n.from;
  }
  if (!on) return false;
  const { v, rate, from } = on, want = from + u * rate; late = Math.abs(v.currentTime - want) > 0.3 ? late + 1 : 0;
  if (late > 20) { v.pause(); on = null; return false; } // it is not playing
  if (v.readyState < 2) return false;
  const T = 16, H = V.H - 48, k = Math.max(V.W / v.videoWidth, H / v.videoHeight), w = v.videoWidth * k, h = v.videoHeight * k; // the part between the black bars
  g.imageSmoothingEnabled = true; g.drawImage(v, (V.W - w) / 2, T + (H - h) / 2, w, h); g.imageSmoothingEnabled = false; return true;
}
