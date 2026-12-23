"""Turns the raw recordings into the game's effects: python3 tools/mix-effects.py <work folder of make-audio.mjs>
Trims and levels each one, cuts single pawsteps out of longer walks, and builds the sounds no single recording gets right:
claws racing up bark, a squirrel's tumble, a tangle collapsing, and the owl's wings. Fails if any result is silent. Needs numpy and ffmpeg."""
import json, subprocess, sys, numpy as np
from pathlib import Path
RAW, HERE = Path(sys.argv[1]), Path(__file__).resolve().parent; D, SR, rnd = HERE.parent / 'public/audio/s', 44100, np.random.default_rng(4); SPEC = json.loads((HERE / 'audio.json').read_text()); D.mkdir(parents=True, exist_ok=True)
def load(n, rate=1.0): x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(RAW / f'{n}.mp3'), '-ac', '1', '-ar', str(int(SR / rate)), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, '<f4').astype(float); return x / (np.abs(x).max() + 1e-9)
def loud(x, ms=8): n = int(ms / 1000 * SR); return np.sqrt(np.convolve(x * x, np.ones(n) / n, 'same'))
def trim(x, db=-34): e = loud(x); k = np.where(e > e.max() * 10 ** (db / 20))[0]; return x[max(0, k[0] - 200):k[-1] + 1500]
def lay(secs, *parts):
    o = np.zeros(int(secs * SR))
    for x, at, vol in parts: i = int(at * SR); n = min(len(x), len(o) - i); o[i:i + n] += x[:n] * vol
    return o
def save(n, x, body=.2):  # level by the loudest twentieth of a second, so soft and sharp sounds sit together
    x = x * body / loud(x, 50).max(); x = np.tanh(x * 1.1) / 1.1; f, a = min(len(x) // 4, int(.05 * SR)), 60; x[-f:] *= np.linspace(1, 0, f); x[:a] *= np.linspace(0, 1, a)
    assert len(x) > .04 * SR and np.abs(x).max() > .1, n; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '80k', str(D / f'{n}.mp3')], input=x.astype('<f4').tobytes(), check=True)
def air(secs, lo, hi): n = int(secs * SR); F = np.fft.rfft(rnd.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR); x = np.fft.irfft(F * np.exp(-(f / hi) ** 2) * (1 - np.exp(-(f / lo) ** 2)), n); return x / x.std() * .2
for n, e in SPEC['effects'].items():
    if n in ('swipe', 'crash'): continue
    for i in range(1, e['n'] + 1): f = f'{n}{i}' if e['n'] > 1 else n; x = trim(load(f)); save(f, x[:int(.32 * SR)] if n == 'claw' else x)
# Simple physical sounds, shaped by hand: moving air, soft thuds and ringing boards.
def whoosh(rate): return trim(load('swipe', rate))  # one clean whoosh, slower and deeper or quicker and lighter
def thud(f, secs=.16, soft=.006): t = np.arange(int(secs * SR)) / SR; return np.sin(2 * np.pi * f * t + 1) * np.exp(-t * 5.5 / secs) * (1 - np.exp(-t / soft))
def pad(vol=1): x = air(.09, 250, 1500); return x / np.abs(x).max() * np.exp(-np.arange(len(x)) / SR * 55) * np.minimum(1, np.arange(len(x)) / 180) * vol
for t in (1, 2, 3): save(f'swipe{t}', whoosh((.82, .95, 1.1)[t - 1]), .15)
for t in (1, 2, 3): save(f'step_stone{t}', lay(.2, (thud(86 + t * 7, .1), 0, .7), (pad(), .002, .5), (pad(), .028 + t * .004, .2)))
for t in (1, 2, 3): f = 84 + t * 8; save(f'step_wood{t}', lay(.24, (thud(f, .17, .004), 0, 1), (thud(f * 2.32, .06, .003), 0, .3), (pad(), 0, .5)))
def grass(i, r=1): return trim(load('walk_grass', r))[int(i * .9 * SR):int((i * .9 + .8) * SR)]
for t in (1, 2): save(f'land{t}', lay(.75, (thud(58 + t * 6, .24, .008), 0, 1.5), (pad(), 0, .7), (thud(74, .14), .06, .7), (grass(t, .9), .02, .7), (grass(t + 3), .2, .3)))
for t in (1, 2): save(f'leap{t}', lay(.6, (grass(t + 5), 0, .6), (whoosh(.5 + t * .06), .05, .9)))
q = np.linspace(0, 1, int(1.05 * SR)); hiss = air(1.05, 2600, 7200)[:len(q)] + .55 * air(1.05, 900, 2100)[:len(q)]; growl = 1 + .25 * np.sin(2 * np.pi * 34 * q * 1.05); save('hiss', hiss * growl * np.minimum(1, q / .05) * np.maximum(0, 1 - q) ** .7 * (1 + 1.6 * np.exp(-((q - .07) / .04) ** 2)), .19)
TAKES = {'grass': (4, .5), 'soil': (3, .34)}
for n, (count, long) in TAKES.items():  # the clearest separate steps in the walk
    x = load(f'walk_{n}', 1.12); e = loud(x, 40); steps = []; q = e.copy(); w = int(long * SR)
    while len(steps) < count * 2 and q.max() > e.max() * .2: k = int(q.argmax()); steps.append(k); q[max(0, k - w):k + w] = 0
    steps = [k for k in steps if k > .1 * SR and k + w < len(x)]; print(n, len(steps), 'steps found'); assert len(steps) >= count
    for i, k in enumerate(steps[:count]): s = x[max(0, k - int(long * .35 * SR)):k + int(long * .65 * SR)].copy(); a = int(long * .2 * SR); s[:a] *= np.linspace(0, 1, a) ** 1.5; s *= np.minimum(1, np.linspace(3, 0, len(s))); save(f'step_{n}{i + 1}', s)
STEP = lambda n, i, r=1: trim(load(f'walk_{n}', r))[int(i * .9 * SR):int((i * .9 + .8) * SR)]
def scratch(): x = trim(load(f'claw{1 + int(rnd.integers(3))}', 1.4 + rnd.random() * .4)); i = int(rnd.random() * max(1, len(x) - .1 * SR)); x = x[i:i + int(.1 * SR)]; return x / (np.abs(x).max() + 1e-9) * np.exp(-np.arange(len(x)) / SR * 26)
for t in (1, 2):  # scurry: four light feet, very fast and uneven, climbing away
    parts, at = [], .02
    for i in range(17): parts.append((scratch(), at, (1 - i / 17 * .8) * (.5 + rnd.random() * .6))); at += .052 + rnd.random() * .05 + (.03 if i % 4 == 3 else 0)
    save(f'scurry{t}', lay(1.6, *parts))
for t in (1, 2): c = trim(load(f'chatter{t}', 1.1))[:int(.22 * SR)]; save(f'caught{t}', lay(1.1, (c * np.linspace(1, 0, len(c)), 0, .55), (STEP('soil', t), .12, .9), (trim(load(f'rustle{t}')), .16, .9), (STEP('grass', t + 2), .4, .5)))
save('crash', lay(1.9, (trim(load('crash')), 0, .8), (trim(load('tear1', .8)), 0, .9), (trim(load('tear2', .7)), .22, .8), (STEP('wood', 1, .6), .0, .9), (STEP('wood', 3, .7), .25, .8), (STEP('soil', 2, .8), .5, .7), (trim(load('rustle1', .8)), .55, .6), (trim(load('rustle2', .7)), .95, .4)), .3)
for t, beats in ((1, 3), (2, 2)):  # owl wings: slow, soft, deep strokes of air
    parts = []
    for i in range(beats): q = np.linspace(0, 1, int(.5 * SR)); e = np.sin(np.pi * q ** .6) ** 2.2; parts += [(air(.5, 35, 170)[:len(e)] * e, i * .46, 1 - i * .2), (air(.5, 180, 850)[:len(e)] * e ** 2, i * .46 + .03, .42 - i * .08)]
    save(f'wings{t}', lay(beats * .46 + .3, *parts))
