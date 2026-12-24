import { MUSIC_TRACKS, midiToHz } from './music.js';

const MUTE_KEY = 'bz-mute';
// Recorded sounds used in place of the simple built-in ones: [file, loudness]
const RECORDED = {
  hop: ['hop', 0.6], power: ['power', 0.75],
  boost: ['boost', 0.6], pad: ['pad', 0.55], crash: ['crash', 0.9], bump: ['hit', 0.45], land: ['land', 0.55], bone: ['bonechime', 0.7], win: ['crowd', 0.6],
  thunder: ['thunder', 0.8], splash: ['splash', 0.6], roar: ['roar', 0.95], rumble: ['rumble', 0.6], impact: ['impact', 0.8], alarm: ['alarm', 0.4], powerdown: ['powerdown', 0.8], pass: ['pass', 0.4],
};
const LOOPS = { city: 'rain', planet: 'wind', space: 'hum' };
const VOICES = ['c3', 'c2', 'c1', 'go', 'final', 'title', 'story1', 'story2', 'story3', 'story4', 'city', 'planet', 'space', 'flood', 'blackout', 'sandstorm', 'sandworm', 'meteors', 'breakup', 'lead', 'low', 'bone', 'bones', 'win', 'podium', 'done', 'record', 'champion', 'bean1', 'bean2', 'bean3', 'bean4', 'bean5', 'bean6', 'bean7', 'pturbo', 'pshield', 'pcharge', 'tiger1', 'tiger2', 'tiger3', 'tiger4', 'major1', 'major2'];

const BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';

function readMutedPref() {
  try {
    return localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

function saveMutedPref(m) {
  try {
    localStorage.setItem(MUTE_KEY, m ? '1' : '0');
  } catch {
    // Ignore storage restriction
  }
}

class BeanZeroAudio {
  constructor() {
    this.ac = null;
    this.musicBus = null;
    this.sfxBus = null;
    this.compressor = null;
    this.masterGain = null;
    this.analyser = null;
    this.freqData = null;
    this.noiseBuf = null;
    this.engineNodes = null;

    this.unlocked = false;
    this.muted = readMutedPref();
    this.suspendedByVisibility = false;

    this.currentTrack = null;
    this.hurry = false;
    this.musicStepCount = 0;
    this._stepIndex = 0;
    this._nextNoteTime = 0;
    this._schedulerTimer = null;

    // Real MP3/OGG music buffer cache & active source node (plays studio/Suno/AI tracks listed in public/music/manifest.json)
    this._mp3Manifest = null; // Promise<object> | object
    this._mp3Buffers = new Map(); // trackId -> AudioBuffer | 'missing' | Promise
    this._mp3Source = null;
    this._mp3Track = null;

    this.samples = new Map(); // recorded sounds, ready to play
    this.voice = null; // who is speaking now: { source, rank }
    this.saidAt = new Map();
    this.place = null;

    this.lastSfx = null;
    this.engineHz = 70;
    this._lastScrapeAt = 0;
    this._lastRechargeAt = 0;
    this._lastBumpAt = 0;
  }

  _ensureGraph() {
    if (this.ac) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;

    const ac = new AC();
    this.ac = ac;

    // Required graph: musicBus & sfxBus -> DynamicsCompressorNode -> masterGain -> AnalyserNode(256) -> destination
    const musicBus = ac.createGain();
    musicBus.gain.value = 0.62;

    const sfxBus = ac.createGain();
    sfxBus.gain.value = 0.78;

    const compressor = ac.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 18;
    compressor.ratio.value = 5;
    compressor.attack.value = 0.004;
    compressor.release.value = 0.16;

    const masterGain = ac.createGain();
    masterGain.gain.value = this.muted ? 0 : 0.85;

    const analyser = ac.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.6;

    musicBus.connect(compressor);
    sfxBus.connect(compressor);
    compressor.connect(masterGain);
    masterGain.connect(analyser);
    analyser.connect(ac.destination);

    this.musicBus = musicBus;
    this.sfxBus = sfxBus;
    this.compressor = compressor;
    this.masterGain = masterGain;
    this.analyser = analyser;
    this.freqData = new Uint8Array(analyser.frequencyBinCount);

    // 1-second white noise buffer for wind, drift hiss, boosts, scrapes, explosions
    const len = ac.sampleRate;
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = Math.random() * 2 - 1;
    }
    this.noiseBuf = buf;

    // Continuous dual-oscillator hover turbine + wind/drift generator
    const engFilter = ac.createBiquadFilter();
    engFilter.type = 'lowpass';
    engFilter.frequency.value = 420;
    engFilter.Q.value = 2.4;

    const engGain = ac.createGain();
    engGain.gain.value = 0;

    const osc1 = ac.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.value = 70;

    const osc2 = ac.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = 35;

    const osc2Gain = ac.createGain();
    osc2Gain.gain.value = 0.7;

    osc1.connect(engFilter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(engFilter);
    engFilter.connect(engGain);
    engGain.connect(sfxBus);
    osc1.start();
    osc2.start();

    const windSrc = ac.createBufferSource();
    windSrc.buffer = buf;
    windSrc.loop = true;

    const windFilter = ac.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 900;
    windFilter.Q.value = 1.2;

    const windGain = ac.createGain();
    windGain.gain.value = 0;

    windSrc.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(sfxBus);
    windSrc.start();

    this.engineNodes = {
      osc1,
      osc2,
      engFilter,
      engGain,
      windFilter,
      windGain,
    };

    return true;
  }

  /** Fetches every recorded sound in the background. Anything that has not arrived yet simply stays silent. */
  loadSamples() {
    if (this._fetching || !this.ac) return;
    this._fetching = true;
    const files = [...new Set([...VOICES.map((v) => `voice:${v}`), ...Object.values(RECORDED).map(([f]) => f), ...Object.values(LOOPS), 'engine', 'spray'])];
    const next = async () => {
      while (files.length) {
        const name = files.shift(), file = name === 'voice:bone' ? 'bone' : name.replace('voice:', '');
        try {
          const r = await fetch(`${BASE_URL}sounds/${file}.mp3`);
          if (r.ok) this.samples.set(name, await this.ac.decodeAudioData(await r.arrayBuffer()));
        } catch {
          // The game plays on without it
        }
      }
    };
    Promise.all([next(), next(), next(), next()]).then(() => this._startLoops());
  }

  _startLoops() {
    const loop = (name) => {
      const buffer = this.samples.get(name);
      if (!buffer) return null;
      const source = this.ac.createBufferSource(), gain = this.ac.createGain();
      source.buffer = buffer;
      source.loop = true;
      source.loopStart = 0.05;
      source.loopEnd = buffer.duration - 0.05;
      gain.gain.value = 0;
      source.connect(gain).connect(this.sfxBus);
      source.start();
      return { source, gain };
    };
    this.engineLoop = loop('engine');
    this.sprayLoop = loop('spray');
    this.air = Object.fromEntries(Object.entries(LOOPS).map(([id, name]) => [id, loop(name)]));
    this.setPlace(this.place);
  }

  /** Background sound of a world: rain, wind or the hum of the station. */
  setPlace(id, loud = 1) {
    this.place = id;
    if (!this.air) return;
    for (const [key, node] of Object.entries(this.air)) node?.gain.gain.setTargetAtTime(key === id ? 0.22 * loud : 0, this.ac.currentTime, 0.5);
  }

  _sample(name, volume = 1, rate = 1) {
    const buffer = this.samples.get(name);
    if (!buffer || !this.ac) return null;
    const source = this.ac.createBufferSource(), gain = this.ac.createGain();
    source.buffer = buffer;
    source.playbackRate.value = rate;
    gain.gain.value = volume;
    source.connect(gain).connect(this.sfxBus);
    source.start();
    return source;
  }

  /**
   * Speaks a line and turns the music down under it. A higher rank cuts in; an equal or lower one gives way.
   * `wait` is how many seconds must pass before the same line may be heard again.
   */
  say(name, rank = 1, wait = 12) {
    if (!this.ac || this.ac.state !== 'running') return false;
    const now = this.ac.currentTime;
    if (now - (this.saidAt.get(name) ?? -1e9) < wait) return false;
    if (this.voice && this.voice.rank >= rank) return false;
    const old = this.voice, source = this._sample(`voice:${name}`, 1.25);
    if (!source) return false;
    this.voice = { source, rank };
    try { old?.source.stop(); } catch { /* already over */ }
    this.saidAt.set(name, now);
    this.musicBus.gain.setTargetAtTime(0.3, now, 0.06);
    source.onended = () => {
      if (this.voice?.source !== source) return;
      this.voice = null;
      this.musicBus.gain.setTargetAtTime(0.62, this.ac.currentTime, 0.35);
    };
    return true;
  }

  hush() {
    try { this.voice?.source.stop(); } catch { /* already over */ }
  }

  async unlock() {
    if (!this._ensureGraph()) return false;
    try {
      if (this.ac.state === 'suspended' && !this.suspendedByVisibility) {
        await this.ac.resume();
      }
    } catch {
      // Ignore autoplay lock errors before gesture
    }
    this.unlocked = this.ac.state === 'running';
    if (this.unlocked) this.loadSamples();
    if (this.currentTrack) {
      if (!this._schedulerTimer) this._startScheduler();
      if (!this._mp3Source) this._tryPlayMp3(this.currentTrack);
    }
    return this.unlocked;
  }

  setMuted(m) {
    this.muted = Boolean(m);
    saveMutedPref(this.muted);
    if (this.masterGain && this.ac) {
      const now = this.ac.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : 0.85, now);
    }
  }

  isMuted() {
    return this.muted;
  }

  suspend(hidden) {
    this.suspendedByVisibility = Boolean(hidden);
    if (!this.ac) return;
    if (hidden) {
      if (this.ac.state === 'running') {
        this.ac.suspend().catch(() => {});
      }
    } else if (this.ac.state === 'suspended') {
      this.ac.resume().catch(() => {});
    }
  }

  setHurry(on) {
    this.hurry = Boolean(on);
    if (this._mp3Source && this.ac) {
      try {
        this._mp3Source.playbackRate.setTargetAtTime(this.hurry ? 1.07 : 1.0, this.ac.currentTime, 0.15);
      } catch {
        // ignore
      }
    }
  }

  _stopMp3() {
    if (this._mp3Source) {
      try {
        this._mp3Source.stop();
        this._mp3Source.disconnect();
      } catch {
        // ignore
      }
      this._mp3Source = null;
      this._mp3Track = null;
    }
    if (this._mp3Gain) {
      try {
        this._mp3Gain.disconnect();
      } catch {
        // ignore
      }
      this._mp3Gain = null;
    }
  }

  async _getManifest() {
    if (!this._mp3Manifest) {
      this._mp3Manifest = fetch(`${BASE_URL}music/manifest.json`)
        .then((r) => (r.ok ? r.json() : { tracks: {} }))
        .catch(() => ({ tracks: {} }));
    }
    return this._mp3Manifest;
  }

  async _tryPlayMp3(trackId) {
    if (!trackId || !this.ac || !this.musicBus) return;
    let cached = this._mp3Buffers.get(trackId);
    if (cached === 'missing') return;

    if (!cached) {
      const loadPromise = (async () => {
        try {
          const manifest = await this._getManifest();
          const relFile = manifest?.tracks?.[trackId];
          if (!relFile) {
            this._mp3Buffers.set(trackId, 'missing');
            return 'missing';
          }
          const url = `${BASE_URL}music/${relFile}`;
          const res = await fetch(url);
          if (!res.ok) {
            this._mp3Buffers.set(trackId, 'missing');
            return 'missing';
          }
          const arr = await res.arrayBuffer();
          const buf = await this.ac.decodeAudioData(arr);
          this._mp3Buffers.set(trackId, buf);
          return buf;
        } catch {
          this._mp3Buffers.set(trackId, 'missing');
          return 'missing';
        }
      })();
      this._mp3Buffers.set(trackId, loadPromise);
      cached = await loadPromise;
    } else if (typeof cached?.then === 'function') {
      cached = await cached;
    }

    if (!cached || cached === 'missing' || this.currentTrack !== trackId) return;
    if (this.ac.state !== 'running') return;
    if (this._mp3Source && this._mp3Track === trackId) return;

    this._stopMp3();
    const src = this.ac.createBufferSource();
    const gain = this.ac.createGain();
    const now = this.ac.currentTime;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(1.0, now + 0.08);
    src.buffer = cached;
    src.loop = trackId !== 'win';
    src.playbackRate.value = this.hurry ? 1.07 : 1.0;
    src.connect(gain);
    gain.connect(this.musicBus);
    src.start(0);
    this._mp3Source = src;
    this._mp3Gain = gain;
    this._mp3Track = trackId;
  }

  setMusic(trackId) {
    const next = trackId && MUSIC_TRACKS[trackId] ? trackId : null;
    if (next === this.currentTrack) return;

    this.currentTrack = next;
    this._stepIndex = 0;
    this._stopMp3();

    if (!next) {
      this._stopScheduler();
      return;
    }

    this._ensureGraph();
    this._startScheduler();
    this._tryPlayMp3(next);
  }

  _stopScheduler() {
    if (this._schedulerTimer !== null) {
      clearInterval(this._schedulerTimer);
      this._schedulerTimer = null;
    }
  }

  _startScheduler() {
    this._stopScheduler();
    if (!this.currentTrack) return;

    const now = this.ac ? this.ac.currentTime : performance.now() / 1000;
    this._nextNoteTime = now + 0.02;

    const tick = () => {
      if (!this.currentTrack) return;
      const track = MUSIC_TRACKS[this.currentTrack];
      if (!track) return;

      const tempoMul = this.hurry ? 1.07 : 1.0;
      const stepDur = 60 / (track.bpm * tempoMul) / 4; // 16th note duration
      const curTime = this.ac ? this.ac.currentTime : performance.now() / 1000;

      // Prevent runaway catchup after tab backgrounding
      if (curTime - this._nextNoteTime > 0.35) {
        this._nextNoteTime = curTime;
      }

      const lookahead = 0.11;
      while (this._nextNoteTime < curTime + lookahead) {
        if (this.ac && this.ac.state === 'running') {
          this.unlocked = true;
          // Only play fallback procedural synth if the track is confirmed missing from manifest/MP3
          if (!this._mp3Source && this._mp3Buffers.get(this.currentTrack) === 'missing') {
            this._scheduleStep(track, this._stepIndex, this._nextNoteTime, stepDur);
          }
        }
        this.musicStepCount++;
        this._stepIndex = (this._stepIndex + 1) % track.steps;
        this._nextNoteTime += stepDur;
      }
    };

    tick();
    this._schedulerTimer = setInterval(tick, 25);
  }

  _scheduleStep(track, step, t, stepDur) {
    const ac = this.ac;
    const out = this.musicBus;
    const st = track.style;

    // 1. Driving Synth Bass
    const bassMidi = track.bassNotes[step];
    if (bassMidi !== null && bassMidi !== undefined) {
      const freq = midiToHz(bassMidi);
      const osc = ac.createOscillator();
      const sub = ac.createOscillator();
      const filt = ac.createBiquadFilter();
      const g = ac.createGain();

      osc.type = st.bassWave;
      osc.frequency.setValueAtTime(freq, t);
      sub.type = 'triangle';
      sub.frequency.setValueAtTime(freq * 0.5, t);

      filt.type = 'lowpass';
      filt.Q.value = 3.2;
      filt.frequency.setValueAtTime(st.bassCutoff * 1.45, t);
      filt.frequency.exponentialRampToValueAtTime(Math.max(180, st.bassCutoff * 0.45), t + stepDur * 0.85);

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(st.bassVol, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.001, t + stepDur * 0.92);

      osc.connect(filt);
      sub.connect(filt);
      filt.connect(g);
      g.connect(out);
      osc.start(t);
      sub.start(t);
      osc.stop(t + stepDur);
      sub.stop(t + stepDur);
    }

    // 2. Power Chords / Pads
    for (const ch of track.chordProg) {
      if (ch.step === step) {
        const dur = ch.dur * stepDur;
        const filt = ac.createBiquadFilter();
        filt.type = 'lowpass';
        filt.frequency.setValueAtTime(2200, t);
        filt.frequency.exponentialRampToValueAtTime(900, t + dur);

        const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(st.chordVol / Math.max(1, ch.notes.length * 0.55), t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.95);

        filt.connect(g);
        g.connect(out);

        for (const n of ch.notes) {
          const osc = ac.createOscillator();
          osc.type = st.chordWave;
          osc.frequency.setValueAtTime(midiToHz(n), t);
          osc.detune.setValueAtTime((Math.random() - 0.5) * 10, t);
          osc.connect(filt);
          osc.start(t);
          osc.stop(t + dur);
        }
      }
    }

    // 3. Arpeggiator
    const arpMidi = track.arpPattern[step];
    if (arpMidi !== null && arpMidi !== undefined) {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = st.arpWave;
      osc.frequency.setValueAtTime(midiToHz(arpMidi), t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(st.arpVol, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.001, t + stepDur * 0.78);
      osc.connect(g);
      g.connect(out);
      osc.start(t);
      osc.stop(t + stepDur * 0.82);
    }

    // 4. Soaring Lead (calculate hold length until next non-null note or max 4 steps)
    const leadMidi = track.leadNotes[step];
    if (leadMidi !== null && leadMidi !== undefined) {
      let hold = 1;
      while (hold < 4 && track.leadNotes[(step + hold) % track.steps] === null) {
        hold++;
      }
      const dur = hold * stepDur * 0.92;
      const freq = midiToHz(leadMidi);

      const osc1 = ac.createOscillator();
      const osc2 = ac.createOscillator();
      const filt = ac.createBiquadFilter();
      const g = ac.createGain();

      osc1.type = st.leadWave;
      osc1.frequency.setValueAtTime(freq, t);
      osc2.type = st.leadWave;
      osc2.frequency.setValueAtTime(freq, t);
      osc2.detune.setValueAtTime(9, t);

      filt.type = 'lowpass';
      filt.Q.value = 2.0;
      filt.frequency.setValueAtTime(st.leadCutoff, t);
      filt.frequency.exponentialRampToValueAtTime(st.leadCutoff * 0.55, t + dur);

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(st.leadVol, t + 0.012);
      g.gain.setValueAtTime(st.leadVol * 0.82, t + dur * 0.65);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);

      osc1.connect(filt);
      osc2.connect(filt);
      filt.connect(g);
      g.connect(out);
      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + dur + 0.02);
      osc2.stop(t + dur + 0.02);
    }

    // 5. Drums (Kick / Snare / Hi-hat)
    if (track.kick[step]) {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(145, t);
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.09);
      g.gain.setValueAtTime(st.drumVol * 1.1, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(g);
      g.connect(out);
      osc.start(t);
      osc.stop(t + 0.15);
    }

    if (track.snare[step]) {
      // Snare body + crisp noise snap
      const osc = ac.createOscillator();
      const og = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(210, t);
      osc.frequency.exponentialRampToValueAtTime(110, t + 0.07);
      og.gain.setValueAtTime(st.drumVol * 0.45, t);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      osc.connect(og);
      og.connect(out);
      osc.start(t);
      osc.stop(t + 0.09);

      const src = ac.createBufferSource();
      src.buffer = this.noiseBuf;
      const filt = ac.createBiquadFilter();
      filt.type = 'highpass';
      filt.frequency.value = 1400;
      const ng = ac.createGain();
      ng.gain.setValueAtTime(st.drumVol * 0.65, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      src.connect(filt);
      filt.connect(ng);
      ng.connect(out);
      src.start(t, Math.random() * 0.4);
      src.stop(t + 0.12);
    }

    const hatType = track.hat[step];
    if (hatType) {
      const open = hatType === 2;
      const dur = open ? 0.09 : 0.032;
      const src = ac.createBufferSource();
      src.buffer = this.noiseBuf;
      const filt = ac.createBiquadFilter();
      filt.type = 'highpass';
      filt.frequency.value = open ? 5800 : 7200;
      const ng = ac.createGain();
      ng.gain.setValueAtTime(st.drumVol * (open ? 0.24 : 0.15), t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + dur);
      src.connect(filt);
      filt.connect(ng);
      ng.connect(out);
      src.start(t, Math.random() * 0.5);
      src.stop(t + dur + 0.01);
    }
  }

  updateEngine(cars, paused = false) {
    if (!this.engineNodes || !this.ac) return;
    const t = this.ac.currentTime;
    const players = Array.isArray(cars) ? cars.filter((c) => c && c.isPlayer) : [];
    const lead = players[0];

    if (!lead || paused || lead.respawning) {
      this.engineHz = 68;
      this.engineNodes.engGain.gain.setTargetAtTime(0, t, 0.06);
      this.engineNodes.windGain.gain.setTargetAtTime(0, t, 0.06);
      this.engineLoop?.gain.gain.setTargetAtTime(0, t, 0.08);
      this.sprayLoop?.gain.gain.setTargetAtTime(0, t, 0.08);
      return;
    }

    const activeCar = players.length > 1 && players[1].speed > lead.speed ? players[1] : lead;
    this.sprayLoop?.gain.gain.setTargetAtTime(players.some((c) => c.aqua) ? 0.5 : 0, t, 0.06);
    const speedRatio = Math.min(1.7, Math.max(0, activeCar.speed) / 105);
    const boostAdd = activeCar.boosting ? 46 : activeCar.padBoost ? 58 : 0;
    const hz = 68 + speedRatio * 140 + boostAdd + (activeCar.airborne ? 18 : 0);
    this.engineHz = Math.round(hz * 10) / 10;

    const cutoff = 340 + speedRatio * 1150 + (activeCar.boosting ? 950 : 0) + (activeCar.padBoost ? 1100 : 0);
    const gain = 0.055 + speedRatio * 0.055 + (activeCar.boosting || activeCar.padBoost ? 0.045 : 0);

    const driftOn = Boolean(activeCar.driftDir || activeCar.airBrake);
    const windFreq = driftOn ? 2100 : 750 + speedRatio * 1550;
    const windGain =
      (activeCar.airborne ? 0.085 : 0.018 + speedRatio * 0.032) +
      (driftOn ? 0.065 : 0) +
      (activeCar.boosting || activeCar.padBoost ? 0.055 : 0);

    this.engineNodes.osc1.frequency.setTargetAtTime(hz, t, 0.045);
    this.engineNodes.osc2.frequency.setTargetAtTime(hz * 0.503, t, 0.045);
    this.engineNodes.engFilter.frequency.setTargetAtTime(cutoff, t, 0.06);
    this.engineNodes.engGain.gain.setTargetAtTime(this.engineLoop ? gain * 0.3 : gain, t, 0.06);
    this.engineLoop?.gain.gain.setTargetAtTime(0.14 + speedRatio * 0.16 + (boostAdd ? 0.1 : 0), t, 0.08);
    this.engineLoop?.source.playbackRate.setTargetAtTime(0.62 + speedRatio * 0.62 + boostAdd / 200 + (activeCar.airborne ? 0.12 : 0), t, 0.08);

    this.engineNodes.windFilter.frequency.setTargetAtTime(windFreq, t, 0.05);
    this.engineNodes.windGain.gain.setTargetAtTime(windGain, t, 0.05);
  }

  _tone(f0, f1, dur, type = 'sine', vol = 0.25, delay = 0) {
    if (!this.ac || !this.sfxBus) return;
    const t = this.ac.currentTime + delay;
    const osc = this.ac.createOscillator();
    const g = this.ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, f0), t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.007);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g);
    g.connect(this.sfxBus);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  _noise(dur, freq, type = 'bandpass', vol = 0.22, delay = 0, q = 1.4) {
    if (!this.ac || !this.sfxBus || !this.noiseBuf) return;
    const t = this.ac.currentTime + delay;
    const src = this.ac.createBufferSource();
    src.buffer = this.noiseBuf;
    const filt = this.ac.createBiquadFilter();
    filt.type = type;
    filt.frequency.setValueAtTime(freq, t);
    filt.Q.value = q;
    const g = this.ac.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.sfxBus);
    src.start(t, Math.random() * 0.45);
    src.stop(t + dur + 0.02);
  }

  play(sfxName) {
    this.lastSfx = sfxName;
    if (!this._ensureGraph()) return;
    if (this.ac.state === 'suspended' && !this.suspendedByVisibility) {
      this.ac.resume().catch(() => {});
    }
    const nowMs = performance.now();
    if (sfxName === 'bump' && nowMs - this._lastBumpAt < 110) return;
    const recorded = RECORDED[sfxName];
    if (recorded && this._sample(recorded[0], recorded[1], 0.94 + Math.random() * 0.12)) {
      if (sfxName === 'bump') this._lastBumpAt = nowMs;
      return;
    }

    switch (sfxName) {
      case 'count':
        this._tone(440, 480, 0.16, 'square', 0.18);
        break;
      case 'go':
        this._tone(880, 920, 0.35, 'square', 0.20);
        this._tone(1320, 1320, 0.42, 'sawtooth', 0.16, 0.03);
        this._noise(0.28, 1800, 'bandpass', 0.18);
        break;
      case 'boost':
        this._tone(190, 860, 0.38, 'sawtooth', 0.22);
        this._tone(380, 1180, 0.32, 'triangle', 0.16, 0.03);
        this._noise(0.45, 1400, 'bandpass', 0.30);
        break;
      case 'pad':
        [660, 990, 1320, 1760].forEach((f, i) => {
          this._tone(f, f * 1.12, 0.13, 'sawtooth', 0.16, i * 0.045);
        });
        this._noise(0.32, 2200, 'bandpass', 0.22);
        break;
      case 'jump':
        this._tone(240, 680, 0.22, 'triangle', 0.24);
        this._noise(0.18, 1200, 'highpass', 0.14);
        break;
      case 'land':
        this._tone(135, 48, 0.18, 'sine', 0.38);
        this._noise(0.12, 650, 'lowpass', 0.20);
        break;
      case 'scrape':
        if (nowMs - this._lastScrapeAt < 95) return;
        this._lastScrapeAt = nowMs;
        this._noise(0.11, 2900, 'highpass', 0.22, 0, 2.2);
        this._tone(420, 280, 0.09, 'sawtooth', 0.14);
        break;
      case 'bump':
        if (nowMs - this._lastBumpAt < 110) return;
        this._lastBumpAt = nowMs;
        this._tone(175, 56, 0.16, 'sine', 0.36);
        this._noise(0.12, 850, 'bandpass', 0.22);
        break;
      case 'recharge':
        if (nowMs - this._lastRechargeAt < 220) return;
        this._lastRechargeAt = nowMs;
        this._tone(587, 880, 0.12, 'triangle', 0.16);
        this._tone(880, 1175, 0.14, 'sine', 0.14, 0.05);
        break;
      case 'lap':
        [587, 880, 1175].forEach((f, i) => {
          this._tone(f, f * 1.02, 0.16, 'triangle', 0.20, i * 0.06);
        });
        break;
      case 'finallap':
        [659, 880, 1175, 1318, 1760].forEach((f, i) => {
          this._tone(f, f * 1.03, 0.20, 'sawtooth', 0.17, i * 0.065);
        });
        break;
      case 'crash':
        this._tone(160, 32, 0.55, 'sawtooth', 0.32);
        this._noise(0.65, 700, 'lowpass', 0.42);
        this._noise(0.35, 2400, 'bandpass', 0.24, 0.04);
        break;
      case 'win':
        [523, 659, 784, 1046, 1318].forEach((f, i) => {
          this._tone(f, f, 0.34, 'triangle', 0.22, i * 0.09);
        });
        break;
      case 'ui':
        this._tone(740, 1040, 0.06, 'triangle', 0.14);
        break;
      case 'bark': {
        // Energetic Little Bean terrier double-yip!
        for (let k = 0; k < 2; k++) {
          const delay = k * 0.15;
          const t = this.ac.currentTime + delay;
          const pitch = 1 - k * 0.06;
          const osc = this.ac.createOscillator();
          const g = this.ac.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(360 * pitch, t);
          osc.frequency.exponentialRampToValueAtTime(840 * pitch, t + 0.032);
          osc.frequency.exponentialRampToValueAtTime(260 * pitch, t + 0.12);

          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.45, t + 0.012);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);

          for (const [fr, q] of [[1050 * pitch, 4], [2100 * pitch, 5.5]]) {
            const f = this.ac.createBiquadFilter();
            f.type = 'bandpass';
            f.frequency.value = fr;
            f.Q.value = q;
            osc.connect(f);
            f.connect(g);
          }
          g.connect(this.sfxBus);
          osc.start(t);
          osc.stop(t + 0.15);
          this._noise(0.06, 1450, 'bandpass', 0.16, delay);
        }
        break;
      }
      default:
        break;
    }
  }

  getTelemetry() {
    let energyAvg = 0;
    let peakByte = 0;

    if (this.ac && this.analyser && this.freqData && this.ac.state === 'running') {
      this.analyser.getByteFrequencyData(this.freqData);
      let sum = 0;
      for (let i = 0; i < this.freqData.length; i++) {
        const v = this.freqData[i];
        sum += v;
        if (v > peakByte) peakByte = v;
      }
      energyAvg = Math.round((sum / this.freqData.length) * 100) / 100;
    }

    return {
      ctxState: this.ac ? this.ac.state : 'uninitialized',
      unlocked: Boolean(this.ac && this.ac.state === 'running'),
      muted: this.muted,
      currentTrack: this.currentTrack,
      musicStepCount: this.musicStepCount,
      lastSfx: this.lastSfx,
      engineHz: this.engineHz,
      energyAvg,
      peakByte,
    };
  }
}

export const audio = new BeanZeroAudio();
