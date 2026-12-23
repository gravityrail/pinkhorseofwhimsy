import { SONGS } from './songs.js';
import { THEME } from '../theme.js';
let ac, master, songBus, musicBus, fxBus, noiseBuf, pulse, now = null, song = null, muted = false;
try { muted = localStorage.getItem('tt-mute') === '1'; } catch (e) {}
const N = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
const midi = n => N[n.slice(0, -1)] + 12 * (+n.slice(-1) + 1), hz = m => 440 * 2 ** ((m - 69) / 12);

export function preload() { song = new Audio(); song.preload = 'auto'; song.src = import.meta.env.BASE_URL + THEME.file; }
export function unlock() {
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    master = ac.createGain(); master.gain.value = muted ? 0 : 0.8; master.connect(comp); comp.connect(ac.destination);
    musicBus = ac.createGain(); musicBus.gain.value = 0.42; musicBus.connect(master); fxBus = ac.createGain(); fxBus.gain.value = 0.6; fxBus.connect(master);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const n = 24, re = new Float32Array(n), im = new Float32Array(n); for (let i = 1; i < n; i++) re[i] = 2 / (i * Math.PI) * Math.sin(i * Math.PI * 0.25) * Math.exp(-i / 14); pulse = ac.createPeriodicWave(re, im);
    song.connected = ac.createMediaElementSource(song); song.connected.connect(songBus = ac.createGain()); songBus.connect(master);
    document.addEventListener('visibilitychange', () => { document.hidden ? ac.suspend() : ac.resume(); if (now && now.el) document.hidden ? now.el.pause() : now.el.play(); });
  }
  if (ac.state === 'suspended') ac.resume();
}
export const isMuted = () => muted;
export function toggleMute() { muted = !muted; if (master) master.gain.value = muted ? 0 : 0.8; try { localStorage.setItem('tt-mute', muted ? '1' : '0'); } catch (e) {} return muted; }

function tone(out, t, freq, len, { type = 'pulse', vol = 0.2, to, a = 0.005, vib = 0, cut } = {}) {
  const o = ac.createOscillator(), g = ac.createGain(); if (type === 'pulse') o.setPeriodicWave(pulse); else o.type = type;
  o.frequency.setValueAtTime(freq, t); if (to) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len);
  if (vib && len > 0.2) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 6; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(freq * vib, t + 0.3); l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + len + 0.05); }
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + a); g.gain.setValueAtTime(vol, t + Math.max(a, len * 0.55)); g.gain.exponentialRampToValueAtTime(0.0008, t + len);
  if (cut) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut; o.connect(f); f.connect(g); } else o.connect(g);
  g.connect(out); o.start(t); o.stop(t + len + 0.03);
}
function noise(out, t, len, { vol = 0.2, f = 4000, type = 'highpass', to } = {}) {
  const s = ac.createBufferSource(), g = ac.createGain(), q = ac.createBiquadFilter(); s.buffer = noiseBuf; q.type = type; q.frequency.setValueAtTime(f, t); if (to) q.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + len); s.connect(q); q.connect(g); g.connect(out); s.start(t, Math.random() * 0.5); s.stop(t + len + 0.02);
}
const STY = {
  drive: { bass: '0.0.0.0.0.0.7.0.', dr: 'k.h.s.h.k.k.s.h.', arp: 1 }, pulse: { bass: '0...0.0.0...7.0.', dr: 'k...s...k.k.s...', arp: 1 }, funk: { bass: '0..0..5.7..0.7.C', dr: 'k.h.s.hk.hk.s.h.', arp: 2 },
  surf: { bass: '0.0.7.7.C.C.7.7.', dr: 'k.hss.h.k.hss.s.', arp: 2 }, stab: { bass: '0.0.0...0...0...', dr: 'k.h.k.h.k...s...', arp: 0 }, half: { bass: '0.......0...7...', dr: 'k.......s.......', arp: 1, pad: 1 }, drip: { bass: '0...............', dr: '................', arp: 3, pad: 1 },
};
function compile(name) { // flatten a song into a list of notes in seconds
  const song = SONGS[name]; if (song.notes) return song;
  const s16 = 60 / song.bpm / 4, out = []; let t0 = 0;
  for (const p of song.parts) {
    const up = p.up || 0, chords = p.ch.split(' '), st = STY[p.style], end = chords.length * 16;
    for (const [k, vol] of [['lead', 0.2], ['two', 0.12]]) { let s = 0; for (const tok of (p[k] || '').split(' ').filter(Boolean)) { const [n, l] = tok.split(':'); if (n !== '-' && s < end) out.push([t0 + s * s16, k, midi(n) + up, +l * s16, vol]); s += +l; } }
    chords.forEach((c, b) => {
      const minor = c.endsWith('m'), root = N[c.replace('m', '')] + up, tri = [0, minor ? 3 : 4, 7];
      for (let i = 0; i < 16; i++) {
        const at = t0 + (b * 16 + i) * s16, bs = st.bass[i], d = st.dr[i];
        if (bs !== '.') out.push([at, 'bass', 28 + (root - 4 + 12) % 12 + ({ 0: 0, 5: 5, 7: 7, C: 12 })[bs], s16 * (st.pad ? 8 : 1.8), 0.34]);
        if (d !== '.') out.push([at, d, 0, 0, 0]);
        if (st.arp === 1 && i % 2 === 0) out.push([at, 'arp', 60 + root + tri[(i / 2) % 3] - (root > 6 ? 12 : 0), s16 * 1.2, 0.045]);
        if (st.arp === 2 && i % 4 === 2) for (const n of tri) out.push([at, 'arp', 60 + root + n - (root > 6 ? 12 : 0), s16 * 1.1, 0.05]);
        if (st.arp === 3 && i % 6 === 0) out.push([at, 'drip', 84 + root + tri[(i / 6) % 3] - (root > 6 ? 12 : 0), s16 * 3, 0.05]);
      }
      if (st.pad) for (const n of tri) out.push([t0 + b * 16 * s16, 'pad', 48 + root + n, 16 * s16, 0.06]);
    });
    t0 += end * s16;
  }
  song.notes = out.sort((a, b) => a[0] - b[0]); song.length = t0; return song;
}
function sound(t, [, k, m, len, vol], out) {
  if (k === 'lead') { tone(out, t, hz(m), len * 0.95, { vol, vib: 0.006, cut: 3800 }); tone(out, t + 0.19, hz(m), len * 0.8, { vol: vol * 0.18, cut: 2000 }); }
  else if (k === 'two') tone(out, t, hz(m), len * 0.95, { vol, vib: 0.005, cut: 2600 });
  else if (k === 'bass') { tone(out, t, hz(m), len, { type: 'triangle', vol }); tone(out, t, hz(m), len, { type: 'sawtooth', vol: vol * 0.25, cut: 420 }); }
  else if (k === 'arp') tone(out, t, hz(m), len, { type: 'square', vol, cut: 1800 });
  else if (k === 'pad') tone(out, t, hz(m), len, { type: 'sawtooth', vol, a: 0.3, cut: 700 });
  else if (k === 'drip') tone(out, t, hz(m), len, { type: 'sine', vol });
  else if (k === 'k') tone(out, t, 150, 0.14, { type: 'sine', vol: 0.55, to: 42 });
  else if (k === 's') { noise(out, t, 0.14, { vol: 0.2, f: 1500 }); tone(out, t, 210, 0.08, { type: 'triangle', vol: 0.2, to: 120 }); }
  else if (k === 'h') noise(out, t, 0.04, { vol: 0.06, f: 8000 });
}
export function play(name, from = 0, to = 0) { // from and to pick a stretch of the theme song; with `to` it loops
  if (now && now.name === name && name !== 'theme') return; stop(); if (!ac) return;
  const bus = ac.createGain(); bus.connect(musicBus);
  if (name === 'theme') { // the recording, streamed, so it does not hold up the game
    songBus.gain.cancelScheduledValues(0); songBus.gain.value = 1.15; now = { name, bus, el: song, from, to }; song.currentTime = from; song.ontimeupdate = () => { if (now && now.el && now.to && song.currentTime > now.to) song.currentTime = now.from; };
    const p = song.play(); if (p) p.catch(() => {}); return;
  }
  const tune = compile(name); now = { name, bus, song: tune, start: ac.currentTime + 0.08, i: 0, base: 0 };
  now.timer = setInterval(pump, 60); pump();
}
function pump() { // write the next half second of music
  const m = now; if (!m || !m.song || ac.state !== 'running') return;
  while (true) {
    if (m.i >= m.song.notes.length) { if (m.song.once) return; m.i = 0; m.base += m.song.length; }
    const n = m.song.notes[m.i], t = m.start + m.base + n[0]; if (t > ac.currentTime + 0.5) return;
    if (t >= ac.currentTime - 0.02) sound(Math.max(t, ac.currentTime), n, m.bus); m.i++;
  }
}
export function stop() { if (!now) return; const m = now; now = null; clearInterval(m.timer); if (m.el) { m.el.pause(); return; } m.bus.gain.setTargetAtTime(0, ac.currentTime, 0.04); setTimeout(() => { try { m.bus.disconnect(); } catch (e) {} }, 300); }
export const songTime = () => now && now.el && !now.el.paused ? now.el.currentTime : null; // seconds into the theme song, or null if it is not playing

const last = {};
const FX = {
  hide: (o, t) => { tone(o, t, 420, 0.07, { type: 'triangle', vol: 0.35, to: 150 }); noise(o, t, 0.05, { vol: 0.12, f: 900, type: 'bandpass' }); },
  perfect: (o, t) => { [76, 83, 88].forEach((m, i) => tone(o, t + i * 0.045, hz(m), 0.3, { vol: 0.2 })); noise(o, t, 0.25, { vol: 0.2, f: 5000 }); tone(o, t, 1400, 0.2, { type: 'square', vol: 0.12, to: 2600 }); },
  block: (o, t) => { tone(o, t, 900, 0.12, { type: 'square', vol: 0.16, to: 500 }); noise(o, t, 0.09, { vol: 0.2, f: 3000 }); },
  boot: (o, t) => { tone(o, t, 190, 0.16, { type: 'square', vol: 0.32, to: 60 }); noise(o, t + 0.04, 0.45, { vol: 0.14, f: 500, type: 'bandpass', to: 2400 }); },
  bowl: (o, t) => { for (let i = 0; i < 5; i++) noise(o, t + i * 0.025, 0.09, { vol: 0.22, f: 700 + i * 400, type: 'bandpass' }); tone(o, t, 260, 0.15, { type: 'square', vol: 0.2, to: 90 }); },
  hit: (o, t) => { noise(o, t, 0.09, { vol: 0.28, f: 900, type: 'lowpass' }); tone(o, t, 160, 0.09, { type: 'square', vol: 0.18, to: 70 }); },
  ko: (o, t) => tone(o, t, 700, 0.55, { vol: 0.15, to: 90 }),
  ouch: (o, t) => { tone(o, t, 520, 0.28, { type: 'square', vol: 0.22, to: 130 }); noise(o, t, 0.1, { vol: 0.2, f: 600, type: 'lowpass' }); },
  bite: (o, t) => { noise(o, t, 0.05, { vol: 0.32, f: 2200, type: 'bandpass' }); noise(o, t + 0.08, 0.06, { vol: 0.28, f: 1500, type: 'bandpass' }); },
  eat: (o, t) => [67, 72, 76, 79].forEach((m, i) => tone(o, t + i * 0.06, hz(m), 0.12, { vol: 0.17 })),
  friend: (o, t) => [67, 71, 74, 79, 74, 79].forEach((m, i) => tone(o, t + i * 0.09, hz(m), 0.18, { vol: 0.2 })),
  stack: (o, t) => [55, 62, 67].forEach((m, i) => tone(o, t + i * 0.07, hz(m), 0.12, { vol: 0.2 })),
  wind: (o, t) => tone(o, t, 620, 0.09, { type: 'square', vol: 0.08 }),
  windbad: (o, t) => { tone(o, t, 240, 0.12, { type: 'square', vol: 0.16 }); tone(o, t + 0.14, 240, 0.12, { type: 'square', vol: 0.16 }); },
  swing: (o, t) => noise(o, t, 0.14, { vol: 0.2, f: 700, type: 'bandpass', to: 3500 }),
  laser: (o, t) => tone(o, t, 1700, 0.22, { type: 'sawtooth', vol: 0.12, to: 260, cut: 4000 }),
  throw: (o, t) => tone(o, t, 260, 0.22, { type: 'triangle', vol: 0.25, to: 620 }),
  blast: (o, t) => { noise(o, t, 0.6, { vol: 0.55, f: 1600, type: 'lowpass', to: 90 }); tone(o, t, 120, 0.4, { type: 'sine', vol: 0.5, to: 30 }); },
  charge: (o, t) => tone(o, t, 110, 0.6, { type: 'sawtooth', vol: 0.18, to: 340, cut: 900 }),
  flip: (o, t) => tone(o, t, 300, 0.35, { vol: 0.2, to: 900 }),
  clack: (o, t) => { tone(o, t, 1200, 0.05, { type: 'square', vol: 0.2 }); noise(o, t, 0.04, { vol: 0.2, f: 2500 }); },
  thud: (o, t) => tone(o, t, 110, 0.12, { type: 'sine', vol: 0.45, to: 45 }),
  go: (o, t) => [79, 0, 79, 0, 84].forEach((m, i) => m && tone(o, t + i * 0.09, hz(m), 0.13, { type: 'square', vol: 0.12 })),
  wave: (o, t) => { tone(o, t, 98, 0.5, { type: 'sawtooth', vol: 0.18, cut: 900 }); tone(o, t, 147, 0.5, { type: 'sawtooth', vol: 0.12, cut: 900 }); },
  coin: (o, t) => { tone(o, t, 988, 0.08, { type: 'square', vol: 0.18 }); tone(o, t + 0.08, 1319, 0.42, { type: 'square', vol: 0.18 }); },
  pick: (o, t) => tone(o, t, 660, 0.06, { type: 'square', vol: 0.14 }),
  praise: (o, t) => [72, 76, 79, 84].forEach((m, i) => tone(o, t + i * 0.05, hz(m), 0.16, { type: 'square', vol: 0.1 })),
  splash: (o, t) => noise(o, t, 0.35, { vol: 0.22, f: 2400, type: 'bandpass', to: 400 }),
  slime: (o, t) => { for (let i = 0; i < 6; i++) tone(o, t + i * 0.13, 200 + (i % 3) * 90, 0.12, { type: 'sine', vol: 0.3, to: 480 }); tone(o, t, 70, 1.6, { type: 'sawtooth', vol: 0.22, to: 280, cut: 800 }); },
  trombone: (o, t) => [58, 57, 56].forEach((m, i) => tone(o, t + i * 0.28, hz(m), 0.26, { type: 'sawtooth', vol: 0.2, cut: 900 })) || tone(o, t + 0.84, hz(55), 0.9, { type: 'sawtooth', vol: 0.2, cut: 900, vib: 0.03 }),
  sad: (o, t) => [64, 60, 57].forEach((m, i) => tone(o, t + i * 0.13, hz(m), 0.2, { type: 'triangle', vol: 0.3 })),
};
export function fx(name) { if (!ac || !FX[name] || ac.state !== 'running') return; const t = ac.currentTime; if (t - (last[name] || -1) < 0.045) return; last[name] = t; FX[name](fxBus, t); }
