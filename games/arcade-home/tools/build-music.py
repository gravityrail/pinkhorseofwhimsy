"""The arcade's carousel waltz, in C, 3/4 at a gentle 156 bpm. Original tune, A A B A.
Borrows Bean Kart's soft instruments. Needs numpy and ffmpeg: python3 tools/build-music.py"""
from pathlib import Path
root = Path(__file__).resolve().parents[1]
src = (root.parent / 'bean-kart' / 'tools' / 'build-music.py').read_text().replace('day(); sunset(); xmas()', '')
exec(compile(src.replace("OUT = Path(__file__).resolve().parents[1] / 'public' / 'audio'", "OUT = root / 'public' / 'home' / 'audio'"), 'bean-kart-music', 'exec'))
s = Song(156, 48); BAR = 6  # 64 bars of three beats
A = 'C C Am Am F F G G C C Am Am Dm G C C'.split(); B = 'F F C C Dm Dm Am Am F F C Am Dm Dm G G'.split(); scale = {0, 2, 4, 5, 7, 9, 11}
a = tune('G5 . . . E5 . | C5 . . . . . | A5 . . . G5 . | E5 . . . . . | F5 . . . A5 . | C6 . . . A5 . | G5 . . . . . | D5 . E5 . F5 . | G5 . . . E5 . | C5 . . . . . | A5 . . . B5 . | C6 . . . . . | A5 . . . F5 . | D5 . . . B4 . | C5 . . . . . | _ _ _ _ _ _')
b = tune('C6 . . . A5 . | F5 . . . A5 . | G5 . . . E5 . | C5 . . . . . | D5 . . . F5 . | A5 . . . F5 . | E5 . . . . . | _ _ E5 . G5 . | A5 . . . C6 . | A5 . . . F5 . | G5 . . . E5 . | C5 . . . E5 . | D5 . . . F5 . | A5 . . . C6 . | B5 . . . . . | G5 . A5 . B5 .')
for k, ch in enumerate((A, A, B, A)):
    for i, c in enumerate(ch):
        t = (k * 16 + i) * BAR; r = CHORD(c)[0]; low = 36 + (r - 4) % 12 + 4; v = voicing(c)
        s.put(bass(low + (7 if i % 2 else 0), 1.8 * s.e), t, .46, 0, .04)
        for o in (2, 4): [s.put(keys(m, 1.1 * s.e), t + o, .085, -.3, .25) for m in v[:3]]
        [s.put(pad(m, BAR * s.e), t, .05, .2, .4) for m in v]
        s.put(kick(), t, .3, 0, .02); [s.put(shaker(), t + o, .07, .4, .05) for o in (2, 4)]
        if k in (1, 3) and i % 2: [s.put(marimba(m + 12), t + j, .1, .5, .35) for j, m in enumerate((v[0], v[1], v[2], v[3], v[2], v[1]))]
W = 16 * BAR
lead(s, a, 0, keys, .3); lead(s, a, W, whistle, .22); lead(s, a, W, keys, .16, .15); lead(s, b, 2 * W, whistle, .22); lead(s, under(b, scale), 2 * W, keys, .15, -.25); lead(s, a, 3 * W, whistle, .22); lead(s, under(a, scale), 3 * W, whistle, .09, .3); lead(s, a, 3 * W, bell, .07, -.3)
s.render('carousel', .13)
