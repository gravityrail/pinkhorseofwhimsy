"""Scibiplane's soundtrack: one electro-swing tune, arranged twice so the game can fade between them.
`skyline` plays in the city: walking bass, brushed drums, warm brass and clarinet. `saucers` plays above the clouds:
the same tune and chords for theremin, soft pads and bells. Both loops are exactly the same length.
Needs Python with numpy, and ffmpeg. Run from anywhere: python3 tools/build-music.py

Each file has half a second of its own end before the loop and of its own start after it, so it joins cleanly."""
from pathlib import Path
import subprocess, tempfile, wave
import numpy as np
OUT = Path(__file__).resolve().parents[1] / 'public' / 'audio'; OUT.mkdir(parents=True, exist_ok=True)
SR, PAD, BPM, BARS = 44100, .5, 138, 40
rng = np.random.default_rng(7); E8 = 30 / BPM; N = round(BARS * 8 * E8 * SR); TAU = 2 * np.pi
NOTE = {'C': 0, 'C#': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'Ab': 8, 'A': 9, 'Bb': 10, 'B': 11}
midi = lambda s: NOTE[s[:-1]] + 12 * (int(s[-1]) + 1); hz = lambda m: 440 * 2 ** ((m - 69) / 12)
QUAL = {'m6': (0, 3, 7, 9), 'm7': (0, 3, 7, 10), '7': (0, 4, 7, 10), 'M7': (0, 4, 7, 11), '6': (0, 4, 7, 9), 'd7': (0, 3, 6, 9)}
def chord(c): r = c[:2] if len(c) > 1 and c[1] in 'b#' else c[:1]; return NOTE[r], QUAL[c[len(r):]]
class Mix:
    def __init__(s): s.dry = np.zeros((N, 2)); s.wet = np.zeros((N, 2))
    def put(s, x, step, vol, pan=0, send=.2, late=0):
        i = int(step); t = (step + (.3 if i % 2 else 0)) * E8 + late; k = (round(t * SR) + np.arange(len(x))) % N
        q = np.column_stack([x * np.cos((pan + 1) * np.pi / 4), x * np.sin((pan + 1) * np.pi / 4)]) * vol * 1.41; np.add.at(s.dry, k, q); np.add.at(s.wet, k, q * send)
    def save(s, name, level=.16, tail=2.2, decay=3.6):
        t = np.arange(int(SR * tail)) / SR; ir = rng.normal(0, 1, (len(t), 2)) * np.exp(-t * decay)[:, None]; k = np.ones(11) / 11; ir = np.column_stack([np.convolve(ir[:, c], k, 'same') for c in (0, 1)]); ir /= np.sqrt((ir ** 2).sum(0)); full = np.zeros((N, 2)); full[:len(ir)] = ir
        x = s.dry + np.fft.irfft(np.fft.rfft(s.wet, axis=0) * np.fft.rfft(full, axis=0), N, axis=0); x -= x.mean(0); x *= level / np.sqrt((x ** 2).mean()); x = np.tanh(x * 1.1); p = round(PAD * SR); y = np.concatenate([x[-p:], x, x[:p]])
        with tempfile.NamedTemporaryFile(suffix='.wav') as f:
            with wave.open(f.name, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32000).astype('<i2').tobytes())
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f.name, '-c:a', 'libmp3lame', '-b:a', '112k', str(OUT / (name + '.mp3'))], check=True)
        print(f'{name}: loop {N / SR:.4f}s, peak {np.abs(x).max():.2f}, seam {np.abs(x[0] - x[-1]).max():.3f}')
def env(n, a, r): e = np.ones(n); a, r = max(1, int(a * SR)), min(n, max(1, int(r * SR))); e[:a] = np.sin(np.linspace(0, np.pi / 2, min(a, n)))[:n]; e[-r:] *= np.cos(np.linspace(0, np.pi / 2, r)); return e
tt = lambda d: np.arange(int(d * SR)) / SR; hp = lambda x, w: x - np.convolve(x, np.ones(w) / w, 'same')
def clarinet(m, d): t = tt(d + .06); f = hz(m) * (1 + .005 * np.sin(TAU * 5.4 * t) * np.clip(t * 5 - .7, 0, 1)); p = TAU * np.cumsum(f) / SR; return (np.sin(p) + .34 * np.sin(3 * p) + .12 * np.sin(5 * p) + .06 * np.sin(2 * p)) * env(len(t), .02, .06) * .8
def brass(m, d): t = tt(d + .05); f = hz(m) * (1 + .004 * np.sin(TAU * 5 * t) * np.clip(t * 4 - .6, 0, 1)) * (1 - .02 * np.exp(-t * 40)); p = TAU * np.cumsum(f) / SR; b = 1 - np.exp(-t * 26); return sum(np.sin(h * p) * b ** (h * .7) / h ** 1.4 for h in range(1, 9)) * env(len(t), .018, .06)
def upright(m, d): t = tt(d); f = hz(m); return (np.sin(TAU * f * t) + .45 * np.sin(2 * TAU * f * t) * np.exp(-t * 7) + .16 * np.sin(3 * TAU * f * t) * np.exp(-t * 14)) * np.exp(-t * 2.6) * env(len(t), .006, .05)
def piano(m, d): t = tt(d + .18); f = hz(m); return sum(np.sin(TAU * f * h * t) * np.exp(-t * (3 + 2.6 * h)) / h ** 1.5 for h in range(1, 6)) * env(len(t), .004, .1)
def vibes(m, d=0): t = tt(1.5); f = hz(m); return (np.sin(TAU * f * t) * np.exp(-t * 2.8) + .22 * np.sin(TAU * f * 3.99 * t) * np.exp(-t * 11)) * (1 + .12 * np.sin(TAU * 5.2 * t)) * env(len(t), .003, .2)
def pad(m, d): t = tt(d); f = hz(m); return sum(np.sin(TAU * f * q * t + i) + .2 * np.sin(2 * TAU * f * q * t) for i, q in enumerate((.996, 1, 1.004))) / 3 * env(len(t), .3, .4)
def kick(): t = tt(.26); return np.sin(TAU * (50 * t + 4.6 * (1 - np.exp(-t * 34)))) * np.exp(-t * 14) * env(len(t), .001, .05)
def snap(): t = tt(.16); return (hp(rng.normal(0, 1, len(t)), 14) * np.exp(-t * 34) * .5 + np.sin(TAU * 210 * t) * np.exp(-t * 32) * .4)
def brush(d=.09): t = tt(d); return hp(rng.normal(0, 1, len(t)), 4) * np.exp(-t * 38) * env(len(t), .008, .03)
def theremin(notes, start, mix, vol, pan=0):
    """One continuous voice that slides between notes."""
    L = round(notes[-1][0] * E8 * SR + notes[-1][2] * E8 * SR) + int(.3 * SR); t = np.arange(L) / SR; f = np.zeros(L); a = np.zeros(L)
    for i, m, l in notes: j = round((i + (.3 if i % 2 else 0)) * E8 * SR); f[j:] = hz(m); a[j:j + int(l * E8 * SR * .94)] = 1
    f[f == 0] = hz(notes[0][1]); k = np.hanning(int(.085 * SR)); k /= k.sum(); f = np.convolve(np.pad(f, len(k), 'edge'), k, 'same')[len(k):-len(k)]; k2 = np.hanning(int(.07 * SR)); k2 /= k2.sum(); a = np.convolve(a, k2, 'same'); f *= 1 + .011 * np.sin(TAU * 5.7 * t)
    p = TAU * np.cumsum(f) / SR; mix.put((np.sin(p) + .16 * np.sin(2 * p) + .05 * np.sin(3 * p)) * a, start, vol, pan, .55)
def tune(text):
    out = []
    for i, w in enumerate(text.replace('|', ' ').split()):
        if w == '.': 
            if out and out[-1][3]: out[-1][2] += 1
        elif w == '_': out and out[-1].__setitem__(3, False)
        else: out.append([i, midi(w), 1, True])
    return [(i, m, l) for i, m, l, _ in out]
# D minor swing: intro groove (8), A (8), A (8), B (8), A (8)
A = tune('A4 _ D5 E5 F5 . E5 D5 | A5 . . F5 _ D5 F5 A5 | Bb5 . A5 G5 . E5 . _ | C#5 . E5 . A4 . _ _ | A4 _ D5 E5 F5 . E5 D5 | A5 . . D6 _ C6 A5 F5 | G5 . E5 C#5 . E5 G5 . | F5 . D5 . D5 _ _ _')
B = tune('F5 . . A5 C6 . A5 . | D6 . C6 A5 . F5 . _ | E5 . . G5 Bb5 . G5 . | A5 . . . _ _ A5 Bb5 | A5 . F5 . D5 . F5 . | G5 . . Bb5 D6 . Bb5 . | A5 . G5 . E5 . C#5 . | A4 . C#5 . E5 . G5 .')
CA = 'Dm6 Dm6 Gm6 A7 Dm6 Bb7 A7 Dm6'.split(); CB = 'FM7 Dm7 C7 FM7 Dm6 Gm7 E7 A7'.split(); FORM = [(CA, None), (CA, A), (CA, A), (CB, B), (CA, A)]
def voice(c, low=57): r, q = chord(c); return sorted(low + (r + i - low) % 12 for i in q)
def third(notes, scale={2, 4, 5, 7, 9, 10, 0}):
    out = []
    for i, m, l in notes:
        k = n = 0
        while n < 2: k += 1; n += (m - k) % 12 in scale
        out.append((i, m - k, l))
    return out
def city():
    s = Mix()
    for part, (ch, mel) in enumerate(FORM):
        o = part * 64
        for b, c in enumerate(ch):
            x = o + b * 8; r, q = chord(c); nx = chord(ch[(b + 1) % 8])[0]; lo = 38 + (r - 2) % 12; to = 38 + (nx - 2) % 12
            for k, m in enumerate((lo, lo + q[1], lo + q[2], to + (1 if to < lo + q[2] else -1))): s.put(upright(m, E8 * 1.85), x + k * 2, .5, 0, .04)
            for k in (2, 6): [s.put(piano(m, E8 * .7), x + k, .1, -.3, .16, j * .004) for j, m in enumerate(voice(c))]
            if part in (2, 4) : [s.put(piano(m, E8 * .5), x + 3 + 4 * (b % 2), .07, .3, .16) for m in voice(c, 62)]
            for k in (0, 4): s.put(kick(), x + k, .56, 0, .02)
            if b % 2: s.put(kick(), x + 3, .3, 0, .02)
            for k in (2, 6): s.put(snap(), x + k, .32, .08, .14)
            for k in (0, 2, 3, 4, 6, 7): s.put(brush(), x + k, .13 if k in (2, 6) else .08, .35, .05)
            if part == 0: # brass teaser
                for k, up in ((3, 0), (6, 12)) if b % 4 != 3 else ((0, 0), (2, 3), (4, 7), (6, 12)): s.put(brass(62 + (r - 2) % 12 + up - (12 if (r - 2) % 12 > 6 else 0), E8 * .6), x + k, .15, .2, .3)
        if mel:
            soft = part == 1
            for i, m, l in mel:
                d = l * E8 * .92
                if part in (1, 4): s.put(clarinet(m, d), o + i, .25, -.12, .3)
                if part in (2, 3, 4): s.put(brass(m, d), o + i, .17, .14, .3)
            if part in (3, 4): [s.put(brass(m, l * E8 * .9), o + i, .085, .4, .3) for i, m, l in third(mel)]
            if part in (2, 3): [s.put(vibes(m + 12), o + i, .07, -.4, .35) for i, m, l in mel if i % 2 == 0]
    s.save('skyline')
def space():
    s = Mix()
    for part, (ch, mel) in enumerate(FORM):
        o = part * 64
        for b, c in enumerate(ch):
            x = o + b * 8; r, q = chord(c); lo = 38 + (r - 2) % 12; v = voice(c, 60)
            [s.put(pad(m, 8.4 * E8), x, .09, (-.5, -.15, .2, .5)[j], .5) for j, m in enumerate(v)]
            s.put(upright(lo, E8 * 3.6), x, .46, 0, .08); s.put(upright(lo + 7, E8 * 1.8), x + 5, .3, 0, .08)
            for k, j in enumerate((0, 1, 2, 3, 2, 3, 1, 2)): s.put(vibes(v[j] + 12), x + k, .075, .55 * (-1) ** k, .45)
            s.put(kick(), x, .42, 0, .05); s.put(snap(), x + 4, .15, 0, .5)
            for k in range(1, 8, 2): s.put(brush(.06), x + k, .07, .4, .2)
        if mel: theremin(mel, o, s, .24, -.05)
        if part in (2, 4): [s.put(clarinet(m - 12, l * E8 * .9), o + i, .08, .35, .4) for i, m, l in third(mel)]
    s.save('saucers', tail=3, decay=2.4)
city(); space()
