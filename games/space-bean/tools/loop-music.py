"""Turns finished songs into seamless loops: python3 tools/loop-music.py <folder with calm, flight and boss songs>
Finds the two moments that sound most alike, blends one into the other, and prints the loop lengths for src/audio.js.
Each file has half a second of its own end before the loop and of its own start after it. Needs numpy and ffmpeg."""
import sys, subprocess, tempfile, wave, numpy as np
from pathlib import Path
SRC, OUT, SR, PAD = Path(sys.argv[1]), Path(__file__).resolve().parents[1] / 'public' / 'audio', 44100, .5
for name, bpm in (('calm', 90), ('flight', 120), ('boss', 140)): # loops are whole bars, blended over one bar
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(SRC / (name + '.raw')), '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11', '-ac', '2', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout, '<i2').reshape(-1, 2) / 32768
    m = x.mean(1); H = 1024; F = np.array([np.abs(np.fft.rfft(m[i:i + 4096] * np.hanning(4096)))[2:800] for i in range(0, len(m) - 4096, H)]); E = np.add.reduceat(F, np.unique(np.geomspace(1, 797, 48).astype(int)), axis=1); E = np.log1p(E); E -= E.mean(0); E /= np.linalg.norm(E, axis=1, keepdims=True) + 1e-9
    bar, fps = 240 / bpm, SR / H; W = int(2 * bar * fps); best = (-9, 0, 0); end = len(E) - int(3 * fps)
    for bars in range(int(38 / bar) + 1, int(84 / bar) + 1):
        for lag in range(round(bars * bar * fps) - 1, round(bars * bar * fps) + 2):
            if lag + W >= end: continue
            c = np.cumsum(np.r_[0, (E[:end - lag] * E[lag:end]).sum(1)]); q = (c[W:] - c[:-W]) / W; lo = int((bar + .6) * fps)
            if len(q) > lo: i = lo + int(q[lo:].argmax()); best = max(best, (float(q[i]) + bars * bar * .002, i, bars))
    s, lag = best[1] * H, round(best[2] * bar * SR); a = m[s:s + SR * 2]; r = [float((a * m[s + lag + d:s + lag + d + SR * 2]).sum()) for d in range(-900, 900)]; lag += int(np.argmax(r)) - 900; e = s + lag
    f = int(bar * SR); g = np.linspace(0, np.pi / 2, f)[:, None]; y = x[s:e].copy(); y[-f:] = x[e - f:e] * np.cos(g) + x[s - f:s] * np.sin(g); p = int(PAD * SR); y = np.concatenate([y[-p:], y, y[:p]])
    with tempfile.NamedTemporaryFile(suffix='.wav') as t:
        with wave.open(t.name, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32000).astype('<i2').tobytes())
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', t.name, '-c:a', 'libmp3lame', '-b:a', '96k', str(OUT / (name + '.mp3'))], check=True)
    print(f'{name}: {lag / SR:.4f}, starts {s / SR:.1f}s in, {best[2]} bars, likeness {best[0] - best[2] * bar * .002:.2f}', flush=True)
