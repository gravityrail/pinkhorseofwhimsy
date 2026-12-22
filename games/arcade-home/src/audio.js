// Every sound is made here, apart from the waltz. Nothing plays until the first touch, as browsers require.
const NOTES = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]; let ctx, out, music, gain; const KEY = 'phx-sound';
export const sound = { on: localStorage.getItem(KEY) !== 'off' };
export function wake() {
  if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ctx = new A(); const lim = ctx.createDynamicsCompressor(); lim.connect(ctx.destination); out = ctx.createGain(); out.gain.value = sound.on ? .8 : 0; out.connect(lim); }
  if (ctx.state !== 'running' && !document.hidden) ctx.resume(); if (!music) { music = 1; loadMusic(); }
}
async function loadMusic() { try { const b = await ctx.decodeAudioData(await (await fetch('/arcade/home/audio/carousel.mp3')).arrayBuffer()), s = ctx.createBufferSource(), len = 60 / 156 * 3 * 64; s.buffer = b; s.loop = true; s.loopStart = .3; s.loopEnd = .3 + len; gain = ctx.createGain(); gain.gain.value = 0; s.connect(gain); gain.connect(out); s.start(0, .5); gain.gain.linearRampToValueAtTime(.42, ctx.currentTime + 2.5); } catch (e) { music = 0; } }
export function toggle() { sound.on = !sound.on; localStorage.setItem(KEY, sound.on ? 'on' : 'off'); wake(); if (out) out.gain.setTargetAtTime(sound.on ? .8 : 0, ctx.currentTime, .05); return sound.on; }
export const hush = (s = .7) => gain && gain.gain.setTargetAtTime(0, ctx.currentTime, s / 3);
export const unhush = () => gain && gain.gain.setTargetAtTime(.42, ctx.currentTime, .6);
document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume(); });
function tone(f, { t = 0, d = .25, v = .2, type = 'sine', to = 0, a = .004 } = {}) { if (!ctx || !sound.on || ctx.state !== 'running') return; const n = ctx.currentTime + t, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + d); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + a); g.gain.exponentialRampToValueAtTime(.0008, n + d); o.connect(g); g.connect(out); o.start(n); o.stop(n + d + .02); }
function air({ t = 0, d = .4, v = .15, from = 400, to = 3000, q = 1.2 } = {}) { if (!ctx || !sound.on || ctx.state !== 'running') return; const n = ctx.currentTime + t, len = Math.ceil(ctx.sampleRate * d), b = ctx.createBuffer(1, len, ctx.sampleRate), x = b.getChannelData(0); for (let i = 0; i < len; i++) x[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(from, n); f.frequency.exponentialRampToValueAtTime(to, n + d); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + d * .3); g.gain.linearRampToValueAtTime(0, n + d); s.connect(f); f.connect(g); g.connect(out); s.start(n); }
const step = i => 392 * 2 ** (NOTES[((i % 10) + 10) % 10] / 12);
export const sfx = {
  /** One marimba note per cabinet, so spinning the carousel plays a tune. */
  tick(i) { const f = step(i); tone(f, { d: .3, v: .2 }); tone(f * 3.93, { d: .07, v: .06 }); },
  move() { tone(720, { d: .07, v: .1 }); }, tap() { tone(520, { d: .1, v: .16, to: 780 }); }, close() { tone(560, { d: .14, v: .14, to: 330 }); },
  shelf(up) { air({ d: .55, from: up ? 350 : 2600, to: up ? 2600 : 350, v: .16 }); [0, 1, 2, 3].forEach(i => tone(step(up ? i * 2 : 7 - i * 2), { t: .3 + i * .055, d: .3, v: .1 })); },
  play() { tone(988, { d: .1, v: .14, type: 'square' }); tone(1319, { t: .09, d: .4, v: .13, type: 'square' }); [0, 4, 7, 12, 16].forEach((n, i) => tone(523 * 2 ** (n / 12), { t: .2 + i * .07, d: .6, v: .16, type: 'triangle' })); air({ t: .15, d: .9, from: 250, to: 5200, v: .22 }); },
  digit(n) { tone(step(n), { d: .2, v: .2, type: 'triangle' }); }, wrong() { tone(196, { d: .22, v: .2, type: 'triangle' }); tone(165, { t: .16, d: .35, v: .2, type: 'triangle' }); },
  unlock() { [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => tone(523 * 2 ** (n / 12), { t: i * .075, d: .7, v: .15, type: 'triangle' })); air({ t: .1, d: 1, from: 2000, to: 8000, v: .08 }); },
};
