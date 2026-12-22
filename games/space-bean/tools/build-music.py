"""Space Bean's soundtrack: one heroic space tune, arranged three ways so the game can fade between them.
`calm` is for menus and cut scenes, `flight` for missions and `boss` for the big fights. All loops are the same length.
Needs Python with numpy, and ffmpeg. Run from anywhere: python3 tools/build-music.py

Each file has half a second of its own end before the loop and of its own start after it, so it joins cleanly."""
from pathlib import Path
import subprocess, tempfile, wave
import numpy as np
OUT = Path(__file__).resolve().parents[1] / 'public' / 'audio'; OUT.mkdir(parents=True, exist_ok=True)
SR, PAD, BPM, BARS = 44100, .5, 126, 32
rng = np.random.default_rng(7); E8 = 30 / BPM; N = round(BARS * 8 * E8 * SR); TAU = 2 * np.pi
NOTE = {'C': 0, 'C#': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'Ab': 8, 'A': 9, 'Bb': 10, 'B': 11}
midi = lambda s: NOTE[s[:-1]] + 12 * (int(s[-1]) + 1); hz = lambda m: 440 * 2 ** ((m - 69) / 12)
QUAL = {'m6': (0, 3, 7, 9), 'm7': (0, 3, 7, 10), '7': (0, 4, 7, 10), 'M7': (0, 4, 7, 11), '6': (0, 4, 7, 9), 'm': (0, 3, 7, 12), '': (0, 4, 7, 12), 's': (0, 5, 7, 12)}
def chord(c): r = c[:2] if len(c) > 1 and c[1] in 'b#' else c[:1]; return NOTE[r], QUAL[c[len(r):]]
class Mix:
    def __init__(s): s.dry = np.zeros((N, 2)); s.wet = np.zeros((N, 2))
    def put(s, x, step, vol, pan=0, send=.2, late=0):
        i = int(step); t = step * E8 + late; k = (round(t * SR) + np.arange(len(x))) % N
        q = np.column_stack([x * np.cos((pan + 1) * np.pi / 4), x * np.sin((pan + 1) * np.pi / 4)]) * vol * 1.41; np.add.at(s.dry, k, q); np.add.at(s.wet, k, q * send)
    def save(s, name, level=.16, tail=2.2, decay=3.6):
        t = np.arange(int(SR * tail)) / SR; ir = rng.normal(0, 1, (len(t), 2)) * np.exp(-t * decay)[:, None]; k = np.ones(11) / 11; ir = np.column_stack([np.convolve(ir[:, c], k, 'same') for c in (0, 1)]); ir /= np.sqrt((ir ** 2).sum(0)); full = np.zeros((N, 2)); full[:len(ir)] = ir
        x = s.dry + np.fft.irfft(np.fft.rfft(s.wet, axis=0) * np.fft.rfft(full, axis=0), N, axis=0); x -= x.mean(0); x *= level / np.sqrt((x ** 2).mean()); x = np.tanh(x * 1.1); p = round(PAD * SR); y = np.concatenate([x[-p:], x, x[:p]])
        with tempfile.NamedTemporaryFile(suffix='.wav') as f:
            with wave.open(f.name, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32000).astype('<i2').tobytes())
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f.name, '-c:a', 'libmp3lame', '-b:a', '96k', str(OUT / (name + '.mp3'))], check=True)
        print(f'{name}: loop {N / SR:.4f}s, peak {np.abs(x).max():.2f}, seam {np.abs(x[0] - x[-1]).max():.3f}')
def env(n, a, r): e = np.ones(n); a, r = max(1, int(a * SR)), min(n, max(1, int(r * SR))); e[:a] = np.sin(np.linspace(0, np.pi / 2, min(a, n)))[:n]; e[-r:] *= np.cos(np.linspace(0, np.pi / 2, r)); return e
tt = lambda d: np.arange(int(d * SR)) / SR; hp = lambda x, w: x - np.convolve(x, np.ones(w) / w, 'same')

def brass(m, d): t = tt(d + .05); f = hz(m) * (1 + .004 * np.sin(TAU * 5 * t) * np.clip(t * 4 - .6, 0, 1)) * (1 - .02 * np.exp(-t * 40)); p = TAU * np.cumsum(f) / SR; b = 1 - np.exp(-t * 26); return sum(np.sin(h * p) * b ** (h * .7) / h ** 1.4 for h in range(1, 9)) * env(len(t), .018, .06)

def piano(m, d): t = tt(d + .18); f = hz(m); return sum(np.sin(TAU * f * h * t) * np.exp(-t * (3 + 2.6 * h)) / h ** 1.5 for h in range(1, 6)) * env(len(t), .004, .1)
def vibes(m, d=0): t = tt(1.5); f = hz(m); return (np.sin(TAU * f * t) * np.exp(-t * 2.8) + .22 * np.sin(TAU * f * 3.99 * t) * np.exp(-t * 11)) * (1 + .12 * np.sin(TAU * 5.2 * t)) * env(len(t), .003, .2)
def pad(m, d): t = tt(d); f = hz(m); return sum(np.sin(TAU * f * q * t + i) + .2 * np.sin(2 * TAU * f * q * t) for i, q in enumerate((.996, 1, 1.004))) / 3 * env(len(t), .3, .4)
def kick(): t = tt(.26); return np.sin(TAU * (50 * t + 4.6 * (1 - np.exp(-t * 34)))) * np.exp(-t * 14) * env(len(t), .001, .05)
def snap(): t = tt(.16); return (hp(rng.normal(0, 1, len(t)), 14) * np.exp(-t * 34) * .5 + np.sin(TAU * 210 * t) * np.exp(-t * 32) * .4)

def tune(text):
    out = []
    for i, w in enumerate(text.replace('|', ' ').split()):
        if w == '.': 
            if out and out[-1][3]: out[-1][2] += 1
        elif w == '_': out and out[-1].__setitem__(3, False)
        else: out.append([i, midi(w), 1, True])
    return [(i, m, l) for i, m, l, _ in out]
def saw(m, d, bright=9): t = tt(d); f = hz(m); n = min(bright, int(9000 / f)); return sum(np.sin(TAU * f * q * h * t + h * i) / h * np.exp(-t * h * 1.1) for i, q in enumerate((.9965, 1.0035)) for h in range(1, n + 1)) * .5 * env(len(t), .004, .03)
def lead(m, d): t = tt(d + .1); f = hz(m) * (1 + .006 * np.sin(TAU * 5.3 * t) * np.clip(t * 4 - .8, 0, 1)); p = TAU * np.cumsum(f) / SR; return (np.sin(p) + .42 * np.sin(2 * p) + .3 * np.sin(3 * p) + .1 * np.sin(5 * p) + .35 * np.sin(p * 1.004)) * env(len(t), .012, .09) * .7
def bass(m, d): t = tt(d); f = hz(m); return (np.sin(TAU * f * t) + .5 * np.sin(2 * TAU * f * t) * np.exp(-t * 6) + .25 * np.sin(3 * TAU * f * t) * np.exp(-t * 12)) * env(len(t), .004, .03) * np.exp(-t * 2)
def hat(open=False): t = tt(.2 if open else .05); return hp(rng.normal(0, 1, len(t)), 5) * np.exp(-t * (16 if open else 70)) * env(len(t), .001, .01)
def clap(): t = tt(.24); e = sum(np.exp(-np.clip(t - q, 0, 1) * 80) * (t >= q) for q in (0, .011, .023)) + np.exp(-t * 20) * .5; return hp(rng.normal(0, 1, len(t)), 12) * e * .3 * env(len(t), .001, .03)
def tom(m): t = tt(.35); f = hz(m); return np.sin(TAU * (f * t + 1.6 * (1 - np.exp(-t * 26)))) * np.exp(-t * 9) * env(len(t), .002, .05)
# 32 bars: a hopeful verse, its answer, a soaring middle, then the verse again. Eight notes to the bar.
A = tune('A4 . . D5 . . F5 . | E5 . . C5 . . _ _ | D5 . . F5 . . A5 . | G5 . . . E5 . _ _ | F5 . . D5 . . F5 . | A5 . . G5 . . F5 . | E5 . . F5 . . G5 . | A5 . . . _ _ _ _')
A2 = tune('A4 . . D5 . . F5 . | E5 . . C5 . . _ _ | D5 . . F5 . . A5 . | C6 . . . Bb5 . A5 . | Bb5 . . A5 . . F5 . | G5 . . F5 . . D5 . | E5 . . C#5 . . E5 . | D5 . . . . . _ _')
B = tune('F5 . . . A5 . C6 . | C6 . . Bb5 . . A5 . | Bb5 . . . D6 . Bb5 . | A5 . . . . . _ _ | G5 . . . Bb5 . D6 . | C6 . . A5 . . F5 . | G5 . . F5 . . E5 . | C#5 . E5 . A5 . _ _')
CA = 'Dm C Bb C Bb F C A'.split(); CA2 = 'Dm C Bb F Gm Bb A Dm'.split(); CB = 'F F Bb F Gm F C A'.split()
FORM = [(CA, A), (CA2, A2), (CB, B), (CA2, A2)]
def voice(c, low=57): r, q = chord(c); return sorted({low + (r + i - low) % 12 for i in q})
def song(name, kind):
    s = Mix(); calm, boss = kind == 'calm', kind == 'boss'
    for part, (ch, mel) in enumerate(FORM):
        o = part * 64
        for b, c in enumerate(ch):
            x = o + b * 8; r, q = chord(c); lo = 38 + (r - 2) % 12; lo -= 12 if lo > 45 else 0; v = voice(c); fill = b == 7
            [s.put(pad(m, 8.3 * E8), x, .1 if calm else .055, (-.6, 0, .6, .3)[j], .5) for j, m in enumerate(voice(c, 55))]
            if calm:
                s.put(bass(lo, E8 * 6), x, .42, 0, .08); s.put(kick(), x, .26, 0, .1)
                for k, j in enumerate((0, 1, 2, 1, 2, 1, 2, 0)): s.put(vibes(v[j % len(v)] + 12), x + k, .1, .5 * (-1) ** k, .5)
                for k in (2, 6): s.put(hat(), x + k, .05, .3, .3)
                continue
            for k in range(8): s.put(bass(lo + (12 if k in (3, 6) else 0), E8 * .85), x + k, .4 if k % 2 == 0 else .3, 0, .02)
            if boss: [s.put(saw(lo + 12 + (1 if k == 7 and b % 2 else 0), E8 * .45, 6), x + k, .11, -.25, .1) for k in range(8)]
            for k in (0, 2, 4, 6) if not boss else (0, 1.5, 3, 4, 5.5, 7): s.put(kick(), x + k, .6, 0, .02)
            for k in (2, 6): s.put(clap(), x + k, .5, 0, .22)
            for k in range(8): s.put(hat(k % 2 == 1 and not boss), x + k, .11 if k % 2 else .07, .3, .05)
            if boss: [s.put(hat(), x + k + .5, .06, -.3, .05) for k in range(8)]
            for k in range(16): # sparkling arpeggio
                m = v[(k * (3 if boss else 1)) % len(v)] + 12 * (1 + (k // 4) % 2); s.put(saw(m, E8 * .42, 5), x + k / 2, .055 if part else .04, .6 * np.sin(k * .8), .3)
            for k in (0, 3, 6) if not boss else (0, 3): [s.put(brass(m, E8 * (1.4 if boss else .9)), x + k, .06, (-.4, .1, .4)[j % 3], .25) for j, m in enumerate(v)]
            if fill: [s.put(tom(m), x + k, .4, p, .2) for k, m, p in ((5, 50, -.4), (5.5, 50, -.4), (6, 45, 0), (6.5, 45, 0), (7, 40, .4), (7.5, 38, .4))]
        for i, m, l in mel:
            d = l * E8 * .94
            if calm: s.put(lead(m, d) if part == 2 else piano(m, d + .3), o + i, .14 if part == 2 else .3, 0, .5); continue
            s.put(lead(m - (12 if boss else 0), d), o + i, .22, 0, .3); s.put(brass(m - 12, d), o + i, .17 if part or boss else .09, .15, .3)
            if part >= 2: s.put(brass(m, d), o + i, .09, -.2, .35)
            if part % 2: s.put(vibes(m + 12), o + i, .05, -.4, .4)
    s.save(name)
for k in ('calm', 'flight', 'boss'): song(k, k)
