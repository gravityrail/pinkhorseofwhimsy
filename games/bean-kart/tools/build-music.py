"""Bean Kart's soundtrack: three original arrangements rendered to seamless loops.
Needs Python with numpy, and ffmpeg. Run from anywhere: python3 tools/build-music.py
The Christmas track arranges Deck the Halls and Jingle Bells, both public domain.

Each file is the loop with PAD seconds of its own end before it and its own start after it,
so the game can loop between any two points one loop length apart without a seam."""
from pathlib import Path
import subprocess, tempfile, wave
import numpy as np
OUT = Path(__file__).resolve().parents[1] / 'public' / 'audio'; OUT.mkdir(parents=True, exist_ok=True)
SR, PAD = 44100, .5
rng = np.random.default_rng(49)
NOTE = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}
midi = lambda s: NOTE[s[:-1]] + 12 * (int(s[-1]) + 1)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
CHORD = lambda c: (NOTE[c.rstrip('m')], 3 if c.endswith('m') else 4)

class Song:
    def __init__(self, bpm, bars, swing=0):
        self.e = 30 / bpm; self.n = round(bars * 8 * self.e * SR); self.dry = np.zeros((self.n, 2)); self.wet = np.zeros((self.n, 2)); self.swing = swing
    def at(self, step): i = int(step); return (step + (self.swing if i % 2 else 0)) * self.e
    def put(self, x, step, vol, pan=0, send=.2, late=0):
        i = (round((self.at(step) + late) * SR) + np.arange(len(x))) % self.n; s = np.column_stack([x * np.cos((pan + 1) * np.pi / 4), x * np.sin((pan + 1) * np.pi / 4)]) * vol * 1.41
        np.add.at(self.dry, i, s); np.add.at(self.wet, i, s * send)
    def render(self, name, level=.17):
        t = np.arange(int(SR * 1.5)) / SR; ir = rng.normal(0, 1, (len(t), 2)) * np.exp(-t * 4.6)[:, None]; k = np.ones(9) / 9
        ir = np.column_stack([np.convolve(ir[:, c], k, 'same') for c in (0, 1)]); ir /= np.sqrt((ir ** 2).sum(0)); full = np.zeros((self.n, 2)); full[:len(ir)] = ir
        x = self.dry + np.fft.irfft(np.fft.rfft(self.wet, axis=0) * np.fft.rfft(full, axis=0), self.n, axis=0)
        x -= x.mean(0); x *= level / np.sqrt((x ** 2).mean()); x = np.tanh(x * 1.05); p = round(PAD * SR); y = np.concatenate([x[-p:], x, x[:p]])
        with tempfile.NamedTemporaryFile(suffix='.wav') as f:
            with wave.open(f.name, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32000).astype('<i2').tobytes())
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f.name, '-c:a', 'libmp3lame', '-b:a', '112k', str(OUT / (name + '.mp3'))], check=True)
        print(f'{name}: loop {self.n / SR:.4f}s, peak {np.abs(x).max():.2f}, seam {np.abs(x[0] - x[-1]).max():.3f}')

# --- instruments: everything soft-edged and warm ---
def env(n, a, r):
    e = np.ones(n); a, r = max(1, int(a * SR)), max(1, int(r * SR)); e[:a] = np.sin(np.linspace(0, np.pi / 2, a)); r = min(r, n); e[-r:] *= np.cos(np.linspace(0, np.pi / 2, r)); return e
def tt(d): return np.arange(int(d * SR)) / SR
def whistle(m, d):
    t = tt(d + .07); f = hz(m) * (1 + .006 * np.sin(2 * np.pi * 5.6 * t) * np.clip(t * 5 - .6, 0, 1)) * (1 - .03 * np.exp(-t * 45)); p = 2 * np.pi * np.cumsum(f) / SR
    air = np.convolve(rng.normal(0, 1, len(t)), np.ones(5) / 5, 'same') * .018; return (np.sin(p) + .1 * np.sin(2 * p) + .03 * np.sin(3 * p) + air) * env(len(t), .025, .07)
def marimba(m, d=0): t = tt(.55); f = hz(m); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 7.5) + .28 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 26)) * env(len(t), .002, .05)
def bell(m, d=0): t = tt(1.1); f = hz(m); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 4) + .3 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 9) + .1 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 18)) * env(len(t), .002, .1)
def keys(m, d): t = tt(d + .25); f = hz(m); return np.sin(2 * np.pi * f * t + 1.1 * np.exp(-t * 6) * np.sin(2 * np.pi * f * t) + .22 * np.exp(-t * 14) * np.sin(2 * np.pi * f * 7 * t)) * np.exp(-t * 1.9) * env(len(t), .004, .2)
def uke(m, d=.4): t = tt(d); f = hz(m); return sum(np.sin(2 * np.pi * f * h * t + h) * np.exp(-t * (6 + 5 * h)) / h ** 1.7 for h in range(1, 6)) * env(len(t), .004, .08)
def bass(m, d): t = tt(d); f = hz(m); return (np.sin(2 * np.pi * f * t) + .32 * np.sin(4 * np.pi * f * t) * np.exp(-t * 6) + .1 * np.sin(6 * np.pi * f * t) * np.exp(-t * 12)) * np.exp(-t * 2) * env(len(t), .006, .05)
def brass(m, d):
    t = tt(d + .05); f = hz(m) * (1 + .003 * np.sin(2 * np.pi * 5 * t)); p = 2 * np.pi * np.cumsum(f) / SR; b = 1 - np.exp(-t * 22); return sum(np.sin(h * p) * b ** (h * .7) / h ** 1.45 for h in range(1, 9)) * env(len(t), .025, .07)
def pad(m, d): t = tt(d); f = hz(m); return sum(np.sin(2 * np.pi * f * q * t + i) for i, q in enumerate((.997, 1, 1.003))) / 3 * env(len(t), .18, .25)
def hp(x, w): return x - np.convolve(x, np.ones(w) / w, 'same')
def kick(): t = tt(.28); return np.sin(2 * np.pi * (48 * t + 5.2 * (1 - np.exp(-t * 32)))) * np.exp(-t * 13) * env(len(t), .001, .05)
def snare(): t = tt(.2); return (hp(rng.normal(0, 1, len(t)), 12) * np.exp(-t * 24) * .5 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 28) * .6)
def clap(): t = tt(.2); e = sum(np.exp(-np.clip(t - o, 0, 9) * (90 if o < .02 else 24)) * (t >= o) for o in (0, .011, .022)); return hp(rng.normal(0, 1, len(t)), 18) * e * .3
def shaker(): t = tt(.07); return hp(rng.normal(0, 1, len(t)), 5) * np.exp(-t * 60) * env(len(t), .006, .02)
def sleigh(): t = tt(.16); return sum(np.sin(2 * np.pi * f * t + f) for f in (4870, 5630, 6410, 7350, 8120)) / 5 * np.exp(-t * 24) * env(len(t), .004, .03)

def tune(text):
    """'E5 . G5 .' in eighths; '-' and '.' both hold the note, '_' is a rest."""
    out = []
    for i, w in enumerate(text.replace('|', ' ').split()):
        if w in '.-': 
            if out and out[-1][3]: out[-1][2] += 1
        elif w == '_': out and out[-1].__setitem__(3, False)
        else: out.append([i, midi(w), 1, True])
    return [(i, m, l) for i, m, l, _ in out]
def runs(text):
    out, i = [], 0
    for w in text.replace('|', ' ').split(): n, l = w.split(':'); out.append((i, midi(n), int(l))); i += int(l)
    return out
def lead(s, notes, start, inst, vol, pan=0, send=.3, shift=0, gap=.92):
    for i, m, l in notes: s.put(inst(m + shift, l * s.e * gap), start + i, vol, pan, send)
def under(notes, scale, steps=2):
    """The same tune a diatonic third lower."""
    out = []
    for i, m, l in notes:
        k, n = m, 0
        while n < steps: k -= 1; n += k % 12 in scale
        out.append((i, k, l))
    return out
def voicing(c, low=60): r, th = CHORD(c); return sorted(low + (r + q - low) % 12 for q in (0, th, 7)) + [low + 12 + (r - low) % 12]
def groove(s, chords, start, full=1, strum=.2, claps=True, feel='pop'):
    """chords: one per half bar."""
    for h, c in enumerate(chords):
        b, r = start + h * 4, CHORD(c)[0]; low = 36 + (r - 4) % 12 + 4; v = voicing(c)
        for o, m, l in ([(0, low, 1.4), (2, low + 12, .7), (3, low + 7, .8)] if feel == 'pop' else [(0, low, 1.8), (2.99, low, .8)]): s.put(bass(m, l * s.e), b + o, .5, 0, .03)
        for o, up in ((0, 0), (2, 0), (3, 1)) if h % 2 == 0 else ((1, 1), (2, 0), (3, 1)):
            for j, m in enumerate(v[::-1] if up else v): s.put(uke(m + 12 if j == 3 and up else m), b + o, strum * (.7 if up else 1) * (.8 + .2 * rng.random()), -.35, .14, j * .011)
        if full:
            s.put(kick(), b, .62, 0, .02)
            if feel == 'pop' and h % 2: s.put(kick(), b + 1, .4, 0, .02)
            s.put(snare(), b + 2, .24, .05, .12); claps and s.put(clap(), b + 2, .3, .2, .22)
        for o in range(4): s.put(shaker(), b + o, .1 if o % 2 else .06, .4, .04)

def day():
    """Zoomies! C major, 132 bpm: A A B A."""
    s = Song(132, 32); two = lambda t: [c for c in t.split() for _ in (0, 1)]; A = two('C G Am F C G') + ['F', 'G', 'C', 'C']; B = two('F G Em Am F G C G'); scale = {0, 2, 4, 5, 7, 9, 11}
    a = tune('E5 . G5 . G5 A5 G5 . | D5 . G5 . G5 A5 G5 . | C5 . E5 . E5 G5 E5 D5 | C5 . . A4 C5 . D5 . | E5 . G5 . G5 A5 G5 . | D5 . G5 . B5 . A5 G5 | A5 . G5 F5 D5 . B4 . | C5 . . . _ _ _ _')
    b = tune('A5 . . . C6 . A5 . | B5 . . . G5 . . . | G5 . . . B5 . G5 . | A5 . . . E5 . . . | F5 . A5 . C6 . A5 . | G5 . A5 . B5 . D6 . | C6 . . . . . G5 . | D5 . E5 . F5 . D5 .')
    for k, ch in enumerate((A, A, B, A)): groove(s, ch, k * 64, full=k > 0 or 1, strum=.17, claps=k > 0)
    lead(s, a, 0, whistle, .3); lead(s, a, 64, whistle, .3); lead(s, a, 64, marimba, .3, .25); lead(s, b, 128, brass, .17, -.1); lead(s, under(b, scale), 128, brass, .09, .3); lead(s, a, 192, whistle, .3); lead(s, a, 192, bell, .1, .3); lead(s, under(a, scale), 192, whistle, .15, -.3)
    for k in (64, 192): # answering riff in the gaps
        for i, m in ((24 + 4, 'A5'), (24 + 5, 'C6'), (60, 'G5'), (61, 'E5'), (62, 'G5'), (63, 'C6')): s.put(marimba(midi(m)), k + i, .2, .5, .3)
    for i, m in ((60, 'G4'), (61, 'A4'), (62, 'B4'), (63, 'D5')): s.put(marimba(midi(m)), i, .24, .4, .3)
    for h, c in enumerate(B): [s.put(pad(m, 4 * s.e), 128 + h * 4, .06, .2, .4) for m in voicing(c)]
    s.render('zoomies')
def sunset():
    """Golden Hour. G major, 112 bpm with a gentle swing: A A B A."""
    s = Song(112, 32, .1); two = lambda t: [c for c in t.split() for _ in (0, 1)]; A = two('G Em C D G Em') + ['C', 'D', 'G', 'G']; B = two('C D Bm Em C D G D'); scale = {7, 9, 11, 0, 2, 4, 6}
    a = tune('B4 . D5 . E5 D5 . B4 | G4 . B4 . D5 B4 . . | E5 . . D5 C5 . E5 . | D5 . . . A4 . B4 . | B4 . D5 . E5 D5 . B4 | E5 . G5 . E5 D5 . B4 | C5 . E5 . D5 . F#5 . | G5 . . . . . _ _')
    b = tune('E5 . G5 . G5 . E5 . | F#5 . . . A5 . F#5 . | D5 . F#5 . F#5 . D5 . | E5 . . . B4 . . . | E5 . D5 . C5 . E5 . | D5 . E5 . F#5 . A5 . | G5 . . . D5 . B4 . | A4 . B4 . C5 . A4 .')
    for k, ch in enumerate((A, A, B, A)):
        groove(s, ch, k * 64, strum=.15, claps=k > 1, feel='easy')
        for h, c in enumerate(ch): [s.put(pad(m, 4 * s.e), k * 64 + h * 4, .055, .25, .45) for m in voicing(c)]
    lead(s, a, 0, keys, .27); lead(s, a, 64, keys, .27); lead(s, a, 64, marimba, .16, .35, shift=12); lead(s, b, 128, whistle, .27); lead(s, under(b, scale), 128, keys, .13, -.3); lead(s, a, 192, whistle, .27); lead(s, a, 192, keys, .16, .2); lead(s, under(a, scale), 192, keys, .1, -.35)
    s.render('golden-hour')
def xmas():
    """Cornish Christmas. Deck the Halls into Jingle Bells, C major, 150 bpm."""
    s = Song(150, 32); A = 'G5:3 F5:1 E5:2 D5:2 | C5:2 D5:2 E5:2 C5:2 | D5:1 E5:1 F5:1 D5:1 E5:3 D5:1 | C5:2 B4:2 C5:4 '; deck = runs(A + A + 'D5:3 E5:1 F5:2 D5:2 | E5:3 F5:1 G5:2 D5:2 | E5:1 F#5:1 G5:2 A5:1 B5:1 C6:2 | B5:2 A5:2 G5:4 | G5:3 F5:1 E5:2 D5:2 | C5:2 D5:2 E5:2 C5:2 | A5:1 A5:1 A5:1 A5:1 G5:3 F5:1 | E5:2 D5:2 C5:4')
    J = 'E5:2 E5:2 E5:4 | E5:2 E5:2 E5:4 | E5:2 G5:2 C5:3 D5:1 | E5:8 | F5:2 F5:2 F5:3 F5:1 | F5:2 E5:2 E5:2 E5:1 E5:1 | '; jingle = runs(J + 'E5:2 D5:2 D5:2 E5:2 | D5:4 G5:4 | ' + J + 'G5:2 G5:2 F5:2 D5:2 | C5:8')
    dc = 'C C C C G C G C C C C C G C G C G G C G C Am G G C C C C F C G C'.split(); jc = 'C C C C C C C C F F C C D D G G C C C C C C C C F F C C G G C C'.split(); scale = {0, 2, 4, 5, 7, 9, 11}
    groove(s, dc, 0, strum=.14, claps=False); groove(s, jc, 128, strum=.15, claps=True)
    for i in range(0, 256): s.put(sleigh(), i, .2 if i % 2 == 0 else .1, -.4, .1)
    lead(s, deck, 0, bell, .24, .1); lead(s, deck, 0, marimba, .24, -.1); lead(s, deck[-22:], 0, whistle, .2); lead(s, jingle, 128, whistle, .27); lead(s, jingle, 128, bell, .2, .25, shift=12); lead(s, under(jingle, scale), 128, brass, .07, -.3)
    s.render('cornish-christmas')
day(); sunset(); xmas()
