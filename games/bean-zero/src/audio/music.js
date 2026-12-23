// Procedural F-Zero X-inspired synth-rock / eurobeat / futuristic soundtrack definitions.
// 64-step (4-bar, 16th-note) patterns per environment + menu + victory fanfare.

export const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Helper to expand compact 16-step bar strings or arrays into 64-step patterns
const repeat4 = (arr) => [...arr, ...arr, ...arr, ...arr];
const concat = (...bars) => bars.flat();

export const MUSIC_TRACKS = {
  // Sleek futuristic garage / machine-select synth groove (C minor)
  menu: {
    id: 'menu',
    bpm: 128,
    steps: 64,
    loop: true,
    style: {
      bassWave: 'sawtooth',
      bassCutoff: 950,
      leadWave: 'triangle',
      leadCutoff: 2400,
      arpWave: 'square',
      chordWave: 'sawtooth',
      bassVol: 0.24,
      leadVol: 0.16,
      arpVol: 0.08,
      chordVol: 0.10,
      drumVol: 0.22,
    },
    bassNotes: concat(
      [36, null, 36, 48, 36, null, 43, null, 36, null, 36, 48, 39, null, 43, null],
      [36, null, 36, 48, 36, null, 43, null, 36, null, 39, null, 43, null, 46, null],
      [32, null, 32, 44, 32, null, 39, null, 34, null, 34, 46, 34, null, 41, null],
      [36, null, 36, 48, 39, null, 43, null, 43, null, 46, null, 48, null, 43, null]
    ),
    chordProg: [
      { step: 0, notes: [48, 55, 60, 63], dur: 12 },
      { step: 16, notes: [48, 55, 60, 63], dur: 12 },
      { step: 32, notes: [44, 51, 56, 60], dur: 6 },
      { step: 40, notes: [46, 53, 58, 62], dur: 6 },
      { step: 48, notes: [48, 55, 60, 67], dur: 12 },
    ],
    leadNotes: concat(
      [72, null, null, null, 75, null, 74, null, 72, null, null, null, 67, null, null, null],
      [72, null, 75, null, 79, null, null, null, 77, null, 75, null, 74, null, null, null],
      [68, null, null, null, 72, null, 75, null, 74, null, null, null, 70, null, 67, null],
      [72, null, null, null, 75, null, 79, null, 82, null, null, null, 79, null, null, null]
    ),
    arpPattern: concat(
      [60, 63, 67, 72, 60, 63, 67, 72, 60, 63, 67, 72, 63, 67, 70, 72],
      [60, 63, 67, 72, 60, 63, 67, 72, 60, 63, 67, 72, 62, 67, 70, 74],
      [56, 60, 63, 68, 56, 60, 63, 68, 58, 62, 65, 70, 58, 62, 65, 70],
      [60, 63, 67, 72, 60, 63, 67, 72, 62, 67, 70, 74, 67, 70, 74, 79]
    ),
    kick:  repeat4([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1]),
    snare: repeat4([0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0]),
    hat:   repeat4([1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 2, 0]),
  },

  // Neon Metropolis: High-tempo F-Zero X cyberpunk synth-rock (E minor / Phrygian drive)
  city: {
    id: 'city',
    bpm: 158,
    steps: 64,
    loop: true,
    style: {
      bassWave: 'sawtooth',
      bassCutoff: 1450,
      leadWave: 'sawtooth',
      leadCutoff: 3400,
      arpWave: 'square',
      chordWave: 'sawtooth',
      bassVol: 0.28,
      leadVol: 0.20,
      arpVol: 0.09,
      chordVol: 0.12,
      drumVol: 0.28,
    },
    bassNotes: concat(
      [40, 40, 52, 40, 40, 40, 52, 40, 40, 40, 52, 40, 43, 40, 47, 40],
      [40, 40, 52, 40, 40, 40, 52, 40, 43, 43, 55, 43, 45, 45, 57, 45],
      [36, 36, 48, 36, 36, 36, 48, 36, 38, 38, 50, 38, 38, 38, 50, 38],
      [40, 40, 52, 40, 43, 43, 55, 43, 47, 47, 59, 47, 46, 45, 43, 41]
    ),
    chordProg: [
      { step: 0, notes: [52, 59, 64], dur: 8 },
      { step: 16, notes: [52, 59, 64], dur: 8 },
      { step: 24, notes: [55, 62, 67], dur: 6 },
      { step: 32, notes: [48, 55, 60], dur: 8 },
      { step: 40, notes: [50, 57, 62], dur: 8 },
      { step: 48, notes: [52, 59, 64], dur: 6 },
      { step: 56, notes: [59, 66, 71], dur: 6 },
    ],
    leadNotes: concat(
      [76, null, 79, null, 83, null, null, 81, 79, null, 76, null, 74, null, 76, null],
      [76, null, 79, null, 84, null, 83, null, 81, null, 79, null, 76, null, null, null],
      [72, null, 76, null, 79, null, null, 77, 74, null, 76, null, 79, null, 81, null],
      [83, null, null, 81, 79, null, 76, null, 79, null, 83, null, 88, null, null, null]
    ),
    arpPattern: concat(
      [64, 67, 71, 76, 64, 67, 71, 76, 64, 67, 71, 76, 67, 71, 74, 79],
      [64, 67, 71, 76, 64, 67, 71, 76, 67, 71, 74, 79, 69, 72, 76, 81],
      [60, 64, 67, 72, 60, 64, 67, 72, 62, 66, 69, 74, 62, 66, 69, 74],
      [64, 67, 71, 76, 67, 71, 74, 79, 71, 74, 78, 83, 71, 76, 79, 83]
    ),
    kick:  repeat4([1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0]),
    snare: repeat4([0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1]),
    hat:   repeat4([1, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1]),
  },

  // Crimson Mesa: Driving desert electro-bass & brassy synth lead (D Dorian / heroic rock)
  planet: {
    id: 'planet',
    bpm: 150,
    steps: 64,
    loop: true,
    style: {
      bassWave: 'sawtooth',
      bassCutoff: 1200,
      leadWave: 'square',
      leadCutoff: 2800,
      arpWave: 'triangle',
      chordWave: 'sawtooth',
      bassVol: 0.28,
      leadVol: 0.19,
      arpVol: 0.10,
      chordVol: 0.13,
      drumVol: 0.28,
    },
    bassNotes: concat(
      [38, null, 38, 38, 50, null, 38, null, 38, null, 38, 38, 45, null, 48, null],
      [38, null, 38, 38, 50, null, 38, null, 41, null, 41, 41, 43, null, 45, null],
      [34, null, 34, 34, 46, null, 34, null, 36, null, 36, 36, 48, null, 36, null],
      [38, null, 38, 50, 41, null, 43, null, 45, null, 45, 57, 45, 43, 41, 40]
    ),
    chordProg: [
      { step: 0, notes: [50, 57, 62, 65], dur: 12 },
      { step: 16, notes: [50, 57, 62, 65], dur: 8 },
      { step: 24, notes: [53, 60, 65, 69], dur: 6 },
      { step: 32, notes: [46, 53, 58, 62], dur: 8 },
      { step: 40, notes: [48, 55, 60, 64], dur: 8 },
      { step: 48, notes: [50, 57, 62], dur: 8 },
      { step: 56, notes: [45, 52, 57, 61], dur: 8 },
    ],
    leadNotes: concat(
      [74, null, 74, 77, 81, null, null, null, 79, null, 77, null, 74, null, 72, null],
      [74, null, 77, null, 81, null, 84, null, 81, null, 79, null, 77, null, null, null],
      [70, null, null, 74, 77, null, 74, null, 72, null, 76, null, 79, null, null, null],
      [81, null, 79, null, 77, null, 74, null, 76, null, null, 79, 81, null, null, null]
    ),
    arpPattern: concat(
      [62, 65, 69, 74, 62, 65, 69, 74, 62, 65, 69, 74, 60, 64, 69, 72],
      [62, 65, 69, 74, 62, 65, 69, 74, 65, 69, 72, 77, 67, 70, 74, 79],
      [58, 62, 65, 70, 58, 62, 65, 70, 60, 64, 67, 72, 60, 64, 67, 72],
      [62, 65, 69, 74, 65, 69, 72, 77, 69, 73, 76, 81, 69, 74, 79, 81]
    ),
    kick:  repeat4([1, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0, 0]),
    snare: repeat4([0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0]),
    hat:   repeat4([1, 0, 1, 1, 1, 0, 1, 1, 2, 0, 1, 1, 1, 0, 2, 1]),
  },

  // Rainbow Orbital: Soaring cosmic arpeggiated eurobeat / synthwave (F# minor / A major lift)
  space: {
    id: 'space',
    bpm: 166,
    steps: 64,
    loop: true,
    style: {
      bassWave: 'sawtooth',
      bassCutoff: 1650,
      leadWave: 'sawtooth',
      leadCutoff: 4000,
      arpWave: 'triangle',
      chordWave: 'sawtooth',
      bassVol: 0.25,
      leadVol: 0.21,
      arpVol: 0.13,
      chordVol: 0.12,
      drumVol: 0.27,
    },
    // Classic octave eurobeat bassline
    bassNotes: concat(
      [42, 54, 42, 54, 42, 54, 42, 54, 45, 57, 45, 57, 45, 57, 45, 57],
      [47, 59, 47, 59, 47, 59, 47, 59, 49, 61, 49, 61, 49, 61, 49, 61],
      [38, 50, 38, 50, 38, 50, 38, 50, 40, 52, 40, 52, 40, 52, 40, 52],
      [42, 54, 42, 54, 45, 57, 45, 57, 49, 61, 49, 61, 52, 64, 49, 61]
    ),
    chordProg: [
      { step: 0, notes: [54, 61, 66, 69], dur: 8 },
      { step: 8, notes: [57, 64, 69, 73], dur: 8 },
      { step: 16, notes: [59, 66, 71, 74], dur: 8 },
      { step: 24, notes: [61, 68, 73, 76], dur: 8 },
      { step: 32, notes: [50, 57, 62, 66], dur: 8 },
      { step: 40, notes: [52, 59, 64, 68], dur: 8 },
      { step: 48, notes: [54, 61, 66, 69], dur: 8 },
      { step: 56, notes: [61, 68, 73, 76], dur: 8 },
    ],
    leadNotes: concat(
      [78, null, 81, null, 85, null, null, 83, 81, null, 85, null, 88, null, null, null],
      [86, null, 85, null, 83, null, 81, null, 80, null, 83, null, 85, null, null, null],
      [74, null, 78, null, 81, null, 85, null, 83, null, 80, null, 76, null, 80, null],
      [81, null, 85, null, 88, null, 85, null, 90, null, null, 88, 85, null, null, null]
    ),
    arpPattern: concat(
      [66, 69, 73, 78, 81, 78, 73, 69, 69, 73, 76, 81, 85, 81, 76, 73],
      [71, 74, 78, 83, 86, 83, 78, 74, 73, 76, 80, 85, 88, 85, 80, 76],
      [62, 66, 69, 74, 78, 74, 69, 66, 64, 68, 71, 76, 80, 76, 71, 68],
      [66, 69, 73, 78, 69, 73, 76, 81, 73, 76, 80, 85, 76, 80, 83, 88]
    ),
    kick:  repeat4([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]),
    snare: repeat4([0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0]),
    hat:   repeat4([0, 0, 2, 0, 0, 0, 2, 0, 0, 0, 2, 0, 0, 1, 2, 1]),
  },

  // Victory Podium Fanfare & Triumphant Loop (C major heroic)
  win: {
    id: 'win',
    bpm: 142,
    steps: 64,
    loop: true,
    style: {
      bassWave: 'sawtooth',
      bassCutoff: 1400,
      leadWave: 'square',
      leadCutoff: 3500,
      arpWave: 'triangle',
      chordWave: 'sawtooth',
      bassVol: 0.23,
      leadVol: 0.22,
      arpVol: 0.11,
      chordVol: 0.14,
      drumVol: 0.24,
    },
    bassNotes: concat(
      [36, null, 36, 48, 36, null, 43, null, 41, null, 41, 53, 43, null, 47, null],
      [48, null, 48, 60, 45, null, 45, 57, 41, null, 43, null, 48, null, 43, null],
      [36, null, 36, 48, 39, null, 43, null, 41, null, 41, 53, 43, null, 47, null],
      [48, null, 48, 60, 43, null, 47, null, 48, null, 55, null, 48, null, null, null]
    ),
    chordProg: [
      { step: 0, notes: [60, 64, 67, 72], dur: 8 },
      { step: 8, notes: [65, 69, 72, 77], dur: 4 },
      { step: 12, notes: [67, 71, 74, 79], dur: 4 },
      { step: 16, notes: [60, 64, 67, 72], dur: 8 },
      { step: 24, notes: [65, 69, 72], dur: 4 },
      { step: 28, notes: [67, 71, 74], dur: 4 },
      { step: 32, notes: [60, 64, 67, 72], dur: 12 },
      { step: 48, notes: [67, 71, 74, 79], dur: 6 },
      { step: 56, notes: [60, 64, 67, 72], dur: 8 },
    ],
    leadNotes: concat(
      [72, null, 76, null, 79, null, 84, null, 81, null, 77, null, 79, null, null, null],
      [84, null, 83, null, 81, null, 79, null, 77, null, 79, null, 84, null, null, null],
      [72, null, 76, null, 79, null, 84, null, 81, null, 83, null, 84, null, 86, null],
      [88, null, 86, null, 84, null, 79, null, 84, null, null, null, null, null, null, null]
    ),
    arpPattern: concat(
      [60, 64, 67, 72, 60, 64, 67, 72, 65, 69, 72, 77, 67, 71, 74, 79],
      [60, 64, 67, 72, 57, 60, 64, 69, 65, 69, 72, 77, 60, 64, 67, 72],
      [60, 64, 67, 72, 63, 67, 70, 75, 65, 69, 72, 77, 67, 71, 74, 79],
      [60, 64, 67, 72, 67, 71, 74, 79, 72, 76, 79, 84, 72, 76, 79, 84]
    ),
    kick:  repeat4([1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0]),
    snare: repeat4([0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1]),
    hat:   repeat4([1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 2, 0, 2, 1]),
  },
};
