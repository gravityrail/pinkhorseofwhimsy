// Sound effects are synthesised here. The songs are rendered by tools/build-music.py.
let ac, master, music, sfx, eng, muted = localStorage.getItem('bk-mute') === '1', theme = 'day', noiseBuf;
export const isMuted = () => muted;
export function setMuted(m) { muted = m; localStorage.setItem('bk-mute', m ? '1' : '0'); if (master) master.gain.setTargetAtTime(m ? 0 : .8, ac.currentTime, .05); }
export function suspend(on) { if (ac) on ? ac.suspend() : ac.resume(); }
export function start() {
  if (ac) { ac.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : .8; const cmp = ac.createDynamicsCompressor(); master.connect(cmp).connect(ac.destination);
  music = ac.createGain(); music.gain.value = .5; music.connect(master); sfx = ac.createGain(); sfx.gain.value = .7; sfx.connect(master);
  noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500; const g = ac.createGain(); g.gain.value = 0; f.connect(g).connect(sfx);
  const a = ac.createOscillator(), b = ac.createOscillator(); a.type = 'sawtooth'; b.type = 'square'; const bg = ac.createGain(); bg.gain.value = .5; a.connect(f); b.connect(bg).connect(f); a.start(); b.start();
  const n = ac.createBufferSource(); n.buffer = noiseBuf; n.loop = true; const nf = ac.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 1500; nf.Q.value = 1.4; const ng = ac.createGain(); ng.gain.value = 0; n.connect(nf).connect(ng).connect(sfx); n.start();
  eng = { a, b, f, g, ng, nf }; playSong();
}
export function engine(speed, gas, drift, on, dirt) {
  if (!eng) return; const t = ac.currentTime, v = Math.abs(speed), hz = 46 + v * 3.1 + (v % 11) * 3.2;
  eng.a.frequency.setTargetAtTime(hz, t, .05); eng.b.frequency.setTargetAtTime(hz * .5, t, .05); eng.f.frequency.setTargetAtTime(260 + v * 24 + gas * 340, t, .08); eng.g.gain.setTargetAtTime(on ? .085 + gas * .05 : 0, t, .08);
  eng.nf.frequency.setTargetAtTime(drift ? 1900 : 420, t, .05); eng.ng.gain.setTargetAtTime(!on ? 0 : drift ? .16 : dirt ? Math.min(.2, v * .009) : Math.min(.05, v * .0012), t, .06);
}
function tone(f0, f1, dur, type = 'sine', vol = .3, delay = 0, out = sfx) { if (!ac) return; const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(out); o.start(t); o.stop(t + dur + .02); }
function hiss(dur, freq, vol, delay = 0, type = 'bandpass', out = sfx, at) { if (!ac) return; const t = at ?? ac.currentTime + delay, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; f.type = type; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); s.connect(f).connect(g).connect(out); s.start(t, Math.random() * .5); s.stop(t + dur + .02); }
export function bark(big = false, pitch = 1) {
  if (!ac) return; for (let k = 0; k < (big ? 3 : 2); k++) {
    const t = ac.currentTime + k * .17, o = ac.createOscillator(), g = ac.createGain(), p = pitch * (big ? .72 : 1) * (1 - k * .06); o.type = 'sawtooth'; o.frequency.setValueAtTime(330 * p, t); o.frequency.exponentialRampToValueAtTime(760 * p, t + .035); o.frequency.exponentialRampToValueAtTime(250 * p, t + .13);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(big ? .75 : .5, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + .15); for (const [fr, q] of [[950 * p, 4], [1900 * p, 6]]) { const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = fr; f.Q.value = q; o.connect(f).connect(g); } g.connect(sfx); o.start(t); o.stop(t + .17); hiss(.07, 1300, .22, k * .17);
  }
}
/** Everyone's own shout: a bark, a purr, a pop hook, a clanging pot, a coo-ee or a referee's whistle. */
export function shout(id, big = false) {
  if (id === 'tiger') { for (let i = 0; i < 9; i++) tone(74, 52, .06, 'sawtooth', .16, i * .055); tone(620, 900, .16, 'triangle', .16, .5); return tone(900, 480, .28, 'triangle', .16, .64); }
  if (id === 'lola') return [0, 4, 7, 11, 12, 16].forEach((n, i) => tone(523 * 2 ** (n / 12), 525 * 2 ** (n / 12), .16, 'square', .1, i * .08));
  if (id === 'indigo') { for (const f of [523, 1370, 2210, 3170]) tone(f, f * .985, .7, 'triangle', .13); return tone(784, 780, .4, 'triangle', .12, .2); }
  if (id === 'dan') { tone(430, 470, .42, 'triangle', .32); return tone(500, 1120, .34, 'triangle', .34, .44); }
  if (id === 'asa') { for (let i = 0; i < 12; i++) tone(2350 + i % 2 * 260, 2350 + i % 2 * 260, .04, 'square', .07, i * .032 + (i > 3 ? .1 : 0)); return; }
  bark(big);
}
export const play = {
  treat: n => tone(660 * 2 ** ((n % 8) / 12 * 2), 990 * 2 ** ((n % 8) / 12 * 2), .11, 'triangle', .22),
  gold: () => [0, 4, 7, 12, 16].forEach((s, i) => tone(523 * 2 ** (s / 12), 523 * 2 ** (s / 12), .3, 'triangle', .22, i * .07)),
  item: () => [0, 7, 12].forEach((s, i) => tone(440 * 2 ** (s / 12), 440 * 2 ** (s / 12), .16, 'square', .09, i * .06)),
  bump: v => { tone(150, 50, .18, 'sine', .55 * v + .1); hiss(.14, 700, .4 * v); }, hop: () => tone(240, 420, .1, 'sine', .16),
  charge: () => tone(880, 1320, .12, 'triangle', .16), turbo: () => { hiss(.6, 1100, .4); tone(200, 900, .4, 'sawtooth', .1); }, land: () => { tone(110, 45, .2, 'sine', .5); hiss(.12, 500, .25); },
  count: go => tone(go ? 880 : 440, go ? 880 : 440, go ? .55 : .2, 'square', .16), honk: () => { tone(392, 392, .22, 'square', .08); tone(494, 494, .22, 'square', .08); },
  boop: () => { tone(900, 1700, .1, 'sine', .25); tone(1500, 900, .12, 'sine', .2, .09); }, spin: () => tone(900, 160, .6, 'triangle', .22), ui: () => tone(620, 740, .06, 'triangle', .12), bad: () => tone(260, 120, .4, 'square', .12),
  win: () => [0, 4, 7, 12, 7, 12, 16, 19].forEach((s, i) => tone(392 * 2 ** (s / 12), 392 * 2 ** (s / 12), .32, 'triangle', .25, i * .11)),
};
// ---- soundtrack -----------------------------------------------------------------
// Each file holds half a second of padding either side of its loop, so any two points one loop apart join cleanly.
const SONGS = { day: ['zoomies', 132], sunset: ['golden-hour', 112], xmas: ['cornish-christmas', 150] }, loaded = {}; let playing = null, rate = 1;
async function playSong() {
  if (!ac || playing?.id === theme) return; const id = theme, [file, bpm] = SONGS[id];
  try { loaded[id] ||= fetch(`${import.meta.env.BASE_URL}audio/${file}.mp3`).then(r => { if (!r.ok) throw new Error(`${file}: ${r.status}`); return r.arrayBuffer(); }).then(b => new Promise((ok, no) => ac.decodeAudioData(b, ok, no))); const buf = await loaded[id]; if (theme !== id || playing?.id === id) return;
    const t = ac.currentTime; if (playing) { playing.g.gain.setTargetAtTime(0, t, .25); playing.s.stop(t + 1.5); }
    const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf; s.loop = true; s.loopStart = .5; s.loopEnd = .5 + 32 * 240 / bpm; s.playbackRate.value = rate; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .15); s.connect(g).connect(music); s.start(t, .5); playing = { id, s, g };
  } catch (e) { delete loaded[id]; console.warn('Music did not load', e); }
}
export function setTheme(t) { theme = t; playSong(); }
/** Last lap: everything a little faster. */
export function hurry(on) { rate = on ? 1.07 : 1; if (playing) playing.s.playbackRate.setTargetAtTime(rate, ac.currentTime, .2); }
export const songState = () => playing && { id: playing.id, rate, length: playing.s.buffer.duration, ctx: ac.state };
