// Original chip tunes. Notes are "name:length" in sixteenths, "-" rests. Bass and rhythm follow the chords.
const CH = {
  chorus: { ch: 'G G Em D C D G G', style: 'drive',
    lead: 'B4:3 D5:1 G5:4 E5:8 -:16 B4:3 D5:1 A5:4 G5:8 -:16 B4:3 D5:1 B5:6 A5:2 G5:4 -:6 D5:2 G5:4 F#5:2 E5:2 D5:2 G5:6 G5:8 G5:2 A5:2 B5:2 D6:2 G6:4 -:2',
    two: '-:16 G4:3 B4:1 D5:4 B4:8 -:16 F#4:3 A4:1 D5:4 A4:8 G4:3 B4:1 G5:6 F#5:2 E5:4 -:6 A4:2 D5:4 A4:2 C5:2 A4:2 B4:6 B4:8 -:14' },
  verse: { ch: 'Em Em C D Em C B Em', style: 'pulse',
    lead: 'E4:2 G4:2 G4:2 A4:2 B4:2 A4:2 G4:2 A4:2 B4:4 D5:4 B4:8 E5:2 E5:2 D5:2 B4:2 A4:2 B4:2 A4:2 G4:2 A4:4 G4:4 E4:8 G4:2 B4:2 B4:2 C5:2 D5:2 C5:2 B4:2 C5:2 D5:4 E5:4 D5:8 E5:2 G5:2 F#5:2 E5:2 D5:2 B4:2 A4:2 B4:2 E5:6 D#5:2 E5:8', two: '' },
  pre: { ch: 'Am Am C C D D B B', style: 'stab',
    lead: 'A4:2 A4:2 B4:2 C5:2 B4:4 A4:4 -:4 E5:2 -:2 E5:4 -:4 C5:2 C5:2 D5:2 E5:2 D5:4 C5:4 -:4 G5:2 -:2 G5:4 -:4 D5:2 D5:2 E5:2 F#5:2 E5:4 D5:4 -:4 A5:2 -:2 A5:8 F#5:2 F#5:2 G5:2 A5:2 B5:8 -:16', two: '' },
};
export const SONGS = {
  theme: { bpm: 150, parts: [
    { ch: 'Em Em C C Am Am B B', style: 'drip', lead: '-:32 E4:12 G4:4 F#4:16 -:16 E4:8 C5:8 B4:16 -:4 B4:4 D#5:4 F#5:4', two: '' },
    CH.chorus, CH.verse, CH.pre, CH.chorus, CH.verse,
    { ch: 'C D Em Em C D B B', style: 'half', lead: 'E5:8 G5:8 -:4 F#5:4 F#5:8 G5:8 B5:8 -:4 G5:4 B5:8 C6:8 B5:8 -:4 A5:4 A5:8 B5:16 -:16', two: 'C5:16 D5:16 E5:16 G5:16 E5:16 F#5:16 D#5:16 -:16' },
    { ch: 'Em C G D Em C D B', style: 'drive', lead: 'E5:1 G5:1 B5:2 E6:4 D6:2 B5:2 G5:4 C6:2 B5:1 A5:1 G5:4 E5:4 G5:4 B5:2 A5:1 G5:1 D5:4 G5:2 A5:2 B5:4 A5:6 F#5:2 D5:8 E6:3 D6:1 B5:4 E6:3 D6:1 B5:4 C6:2 E6:2 D6:2 C6:2 B5:2 A5:2 G5:4 F#5:1 G5:1 A5:2 D6:4 C6:2 B5:2 A5:4 B5:2 D#6:2 F#6:4 B6:8', two: '' },
    { ...CH.chorus, up: 2 },
    { ch: 'Em C Am Em', style: 'drip', lead: 'E4:12 G4:4 E4:16 -:8 A4:8 B4:4 E4:12', two: '' },
  ] },
  street: { bpm: 118, parts: [
    { ch: 'Em Em G A Em Em C B', style: 'funk', lead: 'E5:3 -:1 D5:2 E5:2 -:2 G5:2 E5:4 -:8 B4:2 D5:2 E5:4 G5:3 -:1 F#5:2 G5:2 -:2 B5:2 G5:4 A5:6 G5:2 E5:8 E5:3 -:1 D5:2 E5:2 -:2 G5:2 A5:4 B5:6 A5:2 G5:8 C5:2 E5:2 G5:4 E5:4 C5:4 D#5:4 F#5:4 B5:8', two: '' },
    { ch: 'C D Em Em C D G B', style: 'funk', lead: 'E5:4 G5:4 E5:2 D5:2 C5:4 F#5:4 A5:4 F#5:2 E5:2 D5:4 G5:6 F#5:2 E5:8 -:16 E5:4 G5:4 C6:2 B5:2 G5:4 A5:4 F#5:4 D5:4 A5:4 B5:6 A5:2 G5:4 D5:4 F#5:8 B4:8', two: 'C5:16 D5:16 E5:16 B4:16 C5:16 D5:16 D5:16 D#5:16' },
    { ch: 'Em Em Am Am C D Em Em', style: 'funk', lead: '-:128', two: 'E4:2 -:2 G4:2 -:2 B4:2 -:2 A4:2 G4:2 E4:2 -:2 G4:2 -:2 B4:4 D5:4 A4:2 -:2 C5:2 -:2 E5:2 -:2 D5:2 C5:2 A4:2 -:2 C5:2 -:2 E5:4 G5:4 G4:2 -:2 C5:2 -:2 E5:4 C5:4 F#4:2 -:2 A4:2 -:2 D5:4 F#5:4 E5:8 B4:8 E4:16' },
  ] },
  water: { bpm: 164, parts: [
    { ch: 'G G C C D D G D', style: 'surf', lead: 'D5:2 G5:2 B5:4 A5:2 G5:2 D5:4 B4:2 D5:2 G5:4 D5:8 E5:2 G5:2 C6:4 B5:2 G5:2 E5:4 C5:2 E5:2 G5:4 E5:8 F#5:2 A5:2 D6:4 C6:2 A5:2 F#5:4 D5:2 F#5:2 A5:4 F#5:8 G5:4 B5:4 D6:4 B5:4 A5:8 D5:8', two: '' },
    { ch: 'Em C G D Em C D D', style: 'surf', lead: 'B5:6 G5:2 E5:8 G5:6 E5:2 C5:8 D5:4 G5:4 B5:4 D6:4 A5:16 B5:6 G5:2 E5:8 C6:6 G5:2 E5:8 F#5:4 A5:4 D6:4 F#6:4 D6:16', two: 'E5:16 C5:16 B4:16 F#4:16 E5:16 C5:16 A4:16 F#5:16' },
  ] },
  boss: { bpm: 158, parts: [
    { ch: 'Em Em F F Em Em F B', style: 'drive', lead: 'E5:2 E5:2 -:2 E5:2 F5:2 E5:2 D#5:4 E5:2 E5:2 -:2 G5:2 F#5:2 E5:6 F5:2 F5:2 -:2 F5:2 A5:2 G5:2 F5:4 C6:4 A5:4 F5:8 E5:2 E5:2 -:2 E5:2 F5:2 E5:2 D#5:4 B5:6 A5:2 G5:8 F5:4 A5:4 C6:4 A5:4 B5:4 A5:4 F#5:4 D#5:4', two: '' },
    { ch: 'C D Em Em Am B Em B', style: 'drive', lead: 'G5:6 E5:2 C5:8 A5:6 F#5:2 D5:8 B5:4 G5:4 E5:4 G5:4 B5:16 C6:6 B5:2 A5:8 B5:6 A5:2 F#5:8 E6:4 D6:4 B5:4 G5:4 F#5:8 D#5:8', two: 'E4:16 F#4:16 G4:16 G4:16 A4:16 B4:16 G4:16 A4:16' },
  ] },
  map: { bpm: 96, parts: [{ ch: 'G C G D Em C D G', style: 'pulse', lead: 'G4:4 B4:4 D5:4 B4:4 E5:6 D5:2 C5:8 B4:4 D5:4 G5:4 D5:4 A4:12 -:4 G4:4 B4:4 E5:4 G5:4 E5:6 D5:2 C5:8 D5:4 F#5:4 A5:4 F#5:4 G5:12 -:4', two: '' }] },
  clear: { bpm: 150, once: true, parts: [{ ch: 'G C D G', style: 'drive', lead: 'B4:3 D5:1 G5:4 E5:4 G5:4 C6:3 B5:1 G5:4 E5:8 D5:2 F#5:2 A5:2 D6:2 C6:2 A5:2 F#5:4 G5:4 B5:4 G6:8', two: '' }] },
  over: { bpm: 84, once: true, parts: [{ ch: 'Em C Am Em', style: 'drip', lead: 'B4:6 A4:2 G4:8 E4:6 D4:2 C4:8 E4:4 D4:4 C4:4 B3:4 E4:16', two: '' }] },
};
