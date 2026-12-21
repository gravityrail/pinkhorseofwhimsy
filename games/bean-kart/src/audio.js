// Everything you hear is synthesised: engine, barks, drifting and a small bluegrass band.
let ac, master, music, sfx, eng, muted = localStorage.getItem('bk-mute') === '1', theme = 'day', noiseBuf;
export const isMuted = () => muted;
export function setMuted(m) { muted = m; localStorage.setItem('bk-mute', m ? '1' : '0'); if (master) master.gain.setTargetAtTime(m ? 0 : .8, ac.currentTime, .05); }
export function suspend(on) { if (ac) on ? ac.suspend() : ac.resume(); }
export function start() {
  if (ac) { ac.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : .8; const cmp = ac.createDynamicsCompressor(); master.connect(cmp).connect(ac.destination);
  music = ac.createGain(); music.gain.value = .34; music.connect(master); sfx = ac.createGain(); sfx.gain.value = .7; sfx.connect(master);
  noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500; const g = ac.createGain(); g.gain.value = 0; f.connect(g).connect(sfx);
  const a = ac.createOscillator(), b = ac.createOscillator(); a.type = 'sawtooth'; b.type = 'square'; const bg = ac.createGain(); bg.gain.value = .5; a.connect(f); b.connect(bg).connect(f); a.start(); b.start();
  const n = ac.createBufferSource(); n.buffer = noiseBuf; n.loop = true; const nf = ac.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 1500; nf.Q.value = 1.4; const ng = ac.createGain(); ng.gain.value = 0; n.connect(nf).connect(ng).connect(sfx); n.start();
  eng = { a, b, f, g, ng, nf }; next = ac.currentTime + .1; setInterval(band, 60);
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
// ---- the band: Karplus-Strong plucks, bass, brushes ----------------------------
const plucks = new Map(); let next = 0, stepN = 0;
function pluck(midi, t, vol, damp = .994) {
  const k = midi + '|' + damp; let b = plucks.get(k);
  if (!b) { const sr = ac.sampleRate, N = Math.round(sr / (440 * 2 ** ((midi - 69) / 12))), len = sr * .9 | 0; b = ac.createBuffer(1, len, sr); const d = b.getChannelData(0); for (let i = 0; i < N; i++) d[i] = Math.random() * 2 - 1; for (let i = N; i < len; i++) d[i] = (d[i - N] + d[i - N + 1 < i ? i - N + 1 : i - N]) * .5 * damp; for (let i = 0; i < 400; i++) d[len - 1 - i] *= i / 400; plucks.set(k, b); }
  const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = vol; s.connect(g).connect(music); s.start(t);
}
export function setTheme(t) { theme = t; stepN = 0; }
const PROG = [[43, 0], [43, 0], [48, 0], [43, 0], [43, 0], [40, 1], [45, 1], [50, 0], [43, 0], [43, 0], [48, 0], [48, 0], [43, 0], [50, 0], [43, 0], [50, 0]], ROLL = [0, 2, 1, 4, 0, 2, 1, 3], LEAD = [7, 9, 11, 14, 16, 14, 11, 9, 7, 4, 2, 4, 7, 7, null, null];
const DECK = [[7, 3], [5, 1], [4, 2], [2, 2], [0, 2], [2, 2], [4, 2], [0, 2], [2, 1], [4, 1], [5, 1], [2, 1], [4, 3], [2, 1], [0, 2], [-1, 2], [0, 4]]; // Deck the Halls (trad.)
const CAROL = []; for (const r of [0, 1]) { void r; for (const [n, l] of DECK) { CAROL.push(n); for (let i = 1; i < l; i++) CAROL.push(null); } }
const CPROG = [48, 48, 48, 43, 48, 43, 48, 48];
function band() {
  if (ac.state !== 'running') return; if (next < ac.currentTime - .5) next = ac.currentTime + .05;
  while (next < ac.currentTime + .2) {
    if (theme === 'xmas') { const e = stepN % CAROL.length, n = CAROL[e], root = CPROG[(e >> 2) % 8]; if (n != null) { pluck(72 + n, next, .5, .997); pluck(84 + n, next, .2, .998); } if (e % 4 === 0) pluck(root - 12, next, .7); if (e % 2) hiss(.05, 7500, .16, 0, 'highpass', music, next); pluck(root + [0, 7, 4, 7][e % 4], next, .2); next += .165; }
    else {
      const sw = stepN % 2 ? .115 : .135, bar = (stepN >> 3) % 16, i = stepN % 8, [root, minor] = PROG[bar], ch = [12, minor ? 15 : 16, 19, 24, 24]; pluck(root + ch[ROLL[i]] + (i === 3 ? 0 : 0), next, .34, .991);
      if (i === 0) pluck(root - 12, next, .8, .996); if (i === 4) pluck(root - 5, next, .65, .996); if (i % 4 === 2) hiss(.06, 3200, .24, 0, 'bandpass', music, next); if (i % 2) hiss(.025, 8000, .07, 0, 'highpass', music, next);
      if ((stepN >> 7) % 2 && i % 2 === 0) { const n = LEAD[((stepN >> 1) + bar * 3) % 16]; if (n != null) pluck(root % 12 + 72 + (minor && n % 12 === 4 ? n - 1 : n) % 17, next, .3, .996); } next += sw;
    }
    stepN++;
  }
}
