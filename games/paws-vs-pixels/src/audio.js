// Procedural Web Audio API Holiday Synth-Funk Music & Arcade SFX Engine

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// 16-step (1 bar) & 32-step patterns using MIDI note numbers (0 = rest)
const TRACKS = {
  title: {
    bpm: 98,
    steps: 32,
    bass: [
      48, 0, 0, 55, 48, 0, 52, 0, 53, 0, 0, 57, 53, 0, 55, 0,
      45, 0, 0, 52, 45, 0, 48, 0, 55, 0, 50, 0, 55, 0, 59, 0,
    ],
    lead: [
      72, 0, 76, 0, 79, 0, 76, 0, 77, 0, 74, 0, 72, 0, 0, 0,
      69, 0, 72, 0, 76, 0, 72, 0, 74, 0, 79, 0, 76, 0, 74, 0,
    ],
    chords: [
      [60, 64, 67, 71], null, null, null, null, null, null, null,
      [65, 69, 72, 76], null, null, null, null, null, null, null,
      [57, 60, 64, 67], null, null, null, null, null, null, null,
      [55, 59, 62, 65], null, null, null, null, null, null, null,
    ],
  },
  gameplay: {
    bpm: 128,
    steps: 32,
    // Catchy holiday synth-funk walking bass
    bass: [
      48, 0, 48, 52, 55, 0, 52, 0, 53, 0, 53, 57, 60, 0, 55, 0,
      45, 0, 45, 48, 52, 0, 50, 0, 43, 0, 47, 50, 55, 0, 50, 55,
    ],
    // Festive playful chiptune melody
    lead: [
      76, 0, 76, 0, 76, 0, 72, 74, 76, 0, 79, 0, 77, 0, 74, 0,
      72, 0, 76, 0, 79, 0, 81, 79, 76, 0, 74, 0, 72, 0, 74, 0,
    ],
    chords: [
      [60, 64, 67], null, null, null, [60, 64, 67], null, null, null,
      [65, 69, 72], null, null, null, [55, 59, 62], null, null, null,
      [57, 60, 64], null, null, null, [57, 60, 64], null, null, null,
      [55, 59, 62], null, null, null, [55, 59, 62, 65], null, null, null,
    ],
  },
  zoomies: {
    bpm: 152,
    steps: 32,
    bass: [
      48, 60, 48, 60, 52, 64, 55, 67, 53, 65, 53, 65, 55, 67, 59, 71,
      48, 60, 48, 60, 52, 64, 55, 67, 57, 69, 55, 67, 59, 71, 60, 72,
    ],
    lead: [
      79, 84, 83, 84, 88, 0, 84, 88, 86, 84, 83, 81, 79, 83, 86, 0,
      84, 88, 91, 88, 84, 86, 88, 91, 93, 91, 88, 86, 84, 88, 96, 0,
    ],
    chords: [
      [60, 64, 67, 72], null, [60, 64, 67, 72], null, [64, 67, 71, 76], null, null, null,
      [65, 69, 72, 77], null, [65, 69, 72, 77], null, [67, 71, 74, 79], null, null, null,
      [60, 64, 67, 72], null, [60, 64, 67, 72], null, [64, 67, 71, 76], null, null, null,
      [69, 72, 76, 81], null, [67, 71, 74, 79], null, [72, 76, 79, 84], null, null, null,
    ],
  },
  boss: {
    bpm: 138,
    steps: 32,
    // Minor-key P0 crunch bassline
    bass: [
      45, 45, 0, 45, 48, 0, 50, 0, 45, 45, 0, 48, 52, 0, 50, 48,
      41, 41, 0, 41, 45, 0, 48, 0, 43, 43, 0, 47, 52, 0, 50, 47,
    ],
    lead: [
      76, 0, 79, 0, 81, 79, 76, 0, 74, 0, 76, 0, 72, 0, 69, 0,
      77, 0, 76, 0, 74, 0, 72, 74, 76, 0, 80, 0, 83, 0, 81, 0,
    ],
    chords: [
      [57, 60, 64], null, null, null, [57, 60, 64], null, null, null,
      [57, 60, 64], null, null, null, [53, 57, 60], null, null, null,
      [53, 57, 60], null, null, null, [55, 59, 62], null, null, null,
      [52, 56, 59], null, null, null, [52, 56, 59, 64], null, null, null,
    ],
  },
  victory: {
    bpm: 122,
    steps: 16,
    bass: [48, 0, 55, 0, 53, 0, 55, 0, 48, 0, 52, 0, 55, 0, 48, 0],
    lead: [72, 76, 79, 84, 83, 84, 86, 0, 88, 86, 84, 83, 84, 0, 88, 0],
    chords: [
      [60, 64, 67, 72], null, null, null, [65, 69, 72, 77], null, null, null,
      [60, 64, 67, 72], null, null, null, [67, 71, 74, 79], null, [72, 76, 79, 84], null,
    ],
  },
};

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.noiseBuffer = null;

    this.musicVol = 0.55;
    this.sfxVol = 0.78;
    this.muted = false;

    this.mode = 'title';
    this.stepIndex = 0;
    this.nextStepTime = 0;
    this.schedulerId = null;
    this.beatPulse = 0;
    this.eqBars = [0.2, 0.3, 0.25, 0.35, 0.25, 0.2];
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    const compressor = this.ctx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 18;
    compressor.ratio.value = 6;
    compressor.attack.value = 0.004;
    compressor.release.value = 0.16;

    this.masterGain = this.ctx.createGain();
    this.musicGain = this.ctx.createGain();
    this.sfxGain = this.ctx.createGain();

    this.musicGain.connect(compressor);
    this.sfxGain.connect(compressor);
    compressor.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    this.noiseBuffer = this._createNoiseBuffer();
    this._applyVolumes();
    this._startSequencer();
  }

  _createNoiseBuffer() {
    const length = this.ctx.sampleRate * 1.0;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  setSettings({ musicVol, sfxVol, muted }) {
    if (typeof musicVol === 'number') this.musicVol = musicVol;
    if (typeof sfxVol === 'number') this.sfxVol = sfxVol;
    if (typeof muted === 'boolean') this.muted = muted;
    this._applyVolumes();
  }

  _applyVolumes() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 1, now, 0.02);
    this.musicGain.gain.setTargetAtTime(this.musicVol * 0.42, now, 0.03);
    this.sfxGain.gain.setTargetAtTime(this.sfxVol * 0.85, now, 0.02);
  }

  setMode(newMode) {
    if (this.mode === newMode) return;
    this.mode = TRACKS[newMode] ? newMode : 'gameplay';
    this.stepIndex = 0;
  }

  updateBeat(dt) {
    this.beatPulse = Math.max(0, this.beatPulse - dt * 3.8);
    for (let i = 0; i < this.eqBars.length; i++) {
      this.eqBars[i] = Math.max(0.14, this.eqBars[i] - dt * 2.2);
    }
  }

  _startSequencer() {
    if (this.schedulerId) return;
    this.nextStepTime = this.ctx.currentTime + 0.05;
    this.schedulerId = window.setInterval(() => this._scheduleLoop(), 30);
  }

  _scheduleLoop() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const lookahead = 0.12;
    while (this.nextStepTime < this.ctx.currentTime + lookahead) {
      const track = TRACKS[this.mode] || TRACKS.gameplay;
      const stepDuration = 60 / track.bpm / 4; // 16th note
      this._scheduleStep(track, this.stepIndex, this.nextStepTime, stepDuration);
      this.nextStepTime += stepDuration;
      this.stepIndex = (this.stepIndex + 1) % track.steps;
    }
  }

  _scheduleStep(track, step, time, dur) {
    const isQuarter = step % 4 === 0;
    const isOffbeat = step % 4 === 2;

    if (isQuarter) {
      this.beatPulse = 1.0;
      for (let i = 0; i < this.eqBars.length; i++) {
        this.eqBars[i] = 0.45 + Math.random() * 0.55;
      }
    }

    // Drums (skip heavy kick/snare on calm title screen)
    if (this.mode !== 'title') {
      if (step % 4 === 0) this._drumKick(time);
      if (step % 8 === 4) this._drumSnare(time);
      if (step % 2 === 1 || isOffbeat) {
        this._sleighHat(time, step % 4 === 2 ? 0.14 : 0.06);
      }
    } else if (step % 4 === 2) {
      this._sleighHat(time, 0.04);
    }

    // Bass
    const bassNote = track.bass[step];
    if (bassNote) {
      this._playTone(midiToFreq(bassNote), time, dur * 1.45, 'triangle', 0.28, this.musicGain, 500);
    }

    // Chords (warm electric piano / holiday synth pad)
    const chord = track.chords[step];
    if (chord) {
      for (const n of chord) {
        this._playTone(
          midiToFreq(n),
          time,
          dur * 3.4,
          this.mode === 'zoomies' ? 'sawtooth' : 'sine',
          0.07,
          this.musicGain,
          1600
        );
      }
    }

    // Lead melody
    const leadNote = track.lead[step];
    if (leadNote) {
      const type = this.mode === 'title' ? 'sine' : this.mode === 'boss' ? 'sawtooth' : 'square';
      const vol = this.mode === 'title' ? 0.11 : 0.10;
      this._playTone(midiToFreq(leadNote), time, dur * 1.6, type, vol, this.musicGain, 2200);
      this.eqBars[step % this.eqBars.length] = Math.min(1, this.eqBars[step % this.eqBars.length] + 0.35);
    }
  }

  _playTone(freq, time, duration, type, volume, dest, filterFreq = 4000) {
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc.start(time);
    osc.stop(time + duration + 0.02);
  }

  _drumKick(time) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, time);
    osc.frequency.exponentialRampToValueAtTime(44, time + 0.11);

    gain.gain.setValueAtTime(0.38, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.14);

    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + 0.16);
  }

  _drumSnare(time) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1800, time);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.18, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.11);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    src.start(time);
    src.stop(time + 0.12);
  }

  _sleighHat(time, volume) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(6800, time);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    src.start(time);
    src.stop(time + 0.07);
  }

  // ---- Sound Effects ----

  bark(isCharged = false) {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // Formant bark oscillator
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc2.type = 'triangle';
    const startF = isCharged ? 245 : 340;
    const midF = isCharged ? 330 : 460;
    const endF = isCharged ? 98 : 145;
    const dur = isCharged ? 0.28 : 0.16;

    osc.frequency.setValueAtTime(startF, now);
    osc.frequency.exponentialRampToValueAtTime(midF, now + 0.035);
    osc.frequency.exponentialRampToValueAtTime(endF, now + dur);

    osc2.frequency.setValueAtTime(startF * 0.5, now);
    osc2.frequency.exponentialRampToValueAtTime(endF * 0.75, now + dur);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isCharged ? 620 : 880, now);
    filter.Q.setValueAtTime(2.6, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(isCharged ? 0.65 : 0.45, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + dur + 0.02);
    osc2.stop(now + dur + 0.02);

    if (isCharged) {
      // Sub-boom shockwave
      const sub = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(140, now);
      sub.frequency.exponentialRampToValueAtTime(38, now + 0.32);
      subGain.gain.setValueAtTime(0.55, now);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      sub.connect(subGain);
      subGain.connect(this.sfxGain);
      sub.start(now);
      sub.stop(now + 0.35);
    }
  }

  dash() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(500, now);
    filter.frequency.exponentialRampToValueAtTime(2200, now + 0.12);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(now);
    src.stop(now + 0.17);
  }

  unplug() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    // Electric zap + descending power-down
    this._playTone(980, now, 0.07, 'square', 0.25, this.sfxGain, 3500);
    this._playTone(720, now + 0.05, 0.09, 'sawtooth', 0.24, this.sfxGain, 2800);
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(520, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.38);
    gain.gain.setValueAtTime(0.26, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now + 0.08);
    osc.stop(now + 0.42);
  }

  mouseBat() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(840, now + 0.09);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.22);
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  parry(combo = 1) {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const pitchBoost = Math.min(12, combo);
    const base = midiToFreq(72 + pitchBoost);
    this._playTone(base, now, 0.14, 'triangle', 0.34, this.sfxGain, 5000);
    this._playTone(base * 1.5, now + 0.04, 0.22, 'sine', 0.3, this.sfxGain, 5000);
  }

  petBurst(combo = 1) {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const root = 67 + Math.min(7, Math.floor(combo / 2));
    [0, 4, 7, 12].forEach((semi, idx) => {
      this._playTone(midiToFreq(root + semi), now + idx * 0.045, 0.2, 'sine', 0.24, this.sfxGain, 4500);
    });
  }

  miracle() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [60, 64, 67, 71, 74, 79, 84].forEach((midi, idx) => {
      this._playTone(midiToFreq(midi), now + idx * 0.055, 0.55, 'triangle', 0.24, this.sfxGain, 5000);
    });
  }

  treat() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this._playTone(880, now, 0.08, 'sine', 0.24, this.sfxGain, 5000);
    this._playTone(1318, now + 0.06, 0.15, 'sine', 0.24, this.sfxGain, 5000);
  }

  roombaBump() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.14);
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  routerReset() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [79, 76, 72, 84].forEach((m, i) => {
      this._playTone(midiToFreq(m), now + i * 0.05, 0.16, 'triangle', 0.24, this.sfxGain, 4000);
    });
  }

  secretEyes() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [72, 76, 79, 84, 88].forEach((m, i) => {
      this._playTone(midiToFreq(m), now + i * 0.05, 0.22, 'sine', 0.25, this.sfxGain, 5000);
    });
  }

  hurt() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(85, now + 0.25);
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  zoomiesStart() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => {
      this._playTone(midiToFreq(m), now + i * 0.04, 0.28, 'sawtooth', 0.2, this.sfxGain, 3200);
    });
  }

  uiClick() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this._playTone(680, now, 0.05, 'triangle', 0.16, this.sfxGain, 3500);
  }

  levelWin() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [60, 64, 67, 72, 76, 72, 79].forEach((m, i) => {
      this._playTone(midiToFreq(m), now + i * 0.08, 0.26, 'triangle', 0.26, this.sfxGain, 4500);
    });
  }

  gameOver() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [64, 62, 60, 55].forEach((m, i) => {
      this._playTone(midiToFreq(m), now + i * 0.14, 0.35, 'sawtooth', 0.2, this.sfxGain, 1500);
    });
  }
}

export const audio = new AudioEngine();
