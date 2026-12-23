#!/usr/bin/env python3
"""Turns painted sheets into game sprites: finds the picture's own pixel grid, removes the green, cuts out each pose,
and packs them with their feet lined up. Needs Pillow and numpy.
  python3 tools/slice.py <folder of painted sheets>
Reads tools/sheets.json: which file, which poses, how tall. Writes public/art/*.png and atlas.json."""
import json, os, sys
import numpy as np
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, '../public/art'); src = sys.argv[1]; only = set(sys.argv[2:])
conf = json.load(open(os.path.join(here, 'sheets.json'))); os.makedirs(out, exist_ok=True)
af = os.path.join(out, 'atlas.json'); atlas = json.load(open(af)) if os.path.exists(af) else {'sprites': {}, 'images': {}}

def pitch(a):  # size and offset of the painted pixels
    res = []
    for ax in (1, 0):
        d = np.abs(np.diff(a.astype(int), axis=ax)).sum(2).sum(1 - ax).astype(float); d = np.clip(d - np.median(d), 0, np.percentile(d, 99)); x = np.arange(len(d)) + 1
        ps = np.arange(4, 24, .01); c = np.array([(d * np.exp(2j * np.pi * x / p)).sum() for p in ps]) / d.sum(); i = np.abs(c).argmax()
        big = [j for j in range(len(ps)) if abs(ps[j] - 2 * ps[i]) < .02 and abs(c[j]) > .55]; i = big[0] if big else i
        res.append((ps[i], (np.angle(c[i]) / (2 * np.pi) * ps[i]) % ps[i], abs(c[i])))
    return res
def grid(im):  # one sample from the middle of every painted pixel
    a = np.asarray(im.convert('RGB')); (px, ox, cx), (py, oy, cy) = pitch(a)
    if min(cx, cy) < .3: px = py = 4; ox = oy = 0
    xs = np.arange(ox - px / 2 if ox > px / 2 else ox + px / 2, a.shape[1], px); ys = np.arange(oy - py / 2 if oy > py / 2 else oy + py / 2, a.shape[0], py); k = max(1, int(px / 5)); acc = []
    for dx in (-k, 0, k):
        for dy in (-k, 0, k): acc.append(a[np.clip(ys + dy, 0, a.shape[0] - 1).astype(int)][:, np.clip(xs + dx, 0, a.shape[1] - 1).astype(int)])
    return np.median(np.stack(acc), 0).astype(np.uint8), px, min(cx, cy)
def key(a, green=False):  # green screen to alpha; `green` for green characters, which need a tighter match
    r, g, b = [a[..., i].astype(int) for i in range(3)]; bg = np.median(a[:3].reshape(-1, 3), 0); d = np.sqrt(((a.astype(int) - bg) ** 2).sum(2)); al = (d > 105) & ~((g > 1.75 * np.maximum(r, b)) & (g > 170) & (r < 90) & (b < 90))
    if green: return np.dstack([a, ((d > 62) & ~((g > 200) & (r < 60) & (b < 60))) * 255]).astype(np.uint8)
    rgb = a.copy(); spill = g > np.maximum(r, b) * 1.6; edge = np.zeros_like(al)
    for ax, s in ((0, 1), (0, -1), (1, 1), (1, -1)): edge |= ~np.roll(al, s, ax)
    m = spill & edge & (g > 120) & (d < 190); al &= ~m
    return np.dstack([rgb, al * 255]).astype(np.uint8)
def parts(al):  # connected blobs, 8-way
    lab = np.zeros(al.shape, int); n = 0; H, W = al.shape; boxes = []
    for y, x in zip(*np.nonzero(al)):
        if lab[y, x]: continue
        n += 1; st = [(y, x)]; lab[y, x] = n; px = []
        while st:
            v, u = st.pop(); px.append((v, u))
            for q in range(max(0, v - 1), min(H, v + 2)):
                for w in range(max(0, u - 1), min(W, u + 2)):
                    if al[q, w] and not lab[q, w]: lab[q, w] = n; st.append((q, w))
        p = np.array(px); boxes.append((n, len(px), p[:, 0].min(), p[:, 0].max(), p[:, 1].min(), p[:, 1].max()))
    return lab, boxes
def shrink(c, k, colours):  # smaller, but still hard pixels and a small palette
    if abs(k - 1) < .06: im = Image.fromarray(c)
    else:
        f = c.astype(float); f[..., :3] *= f[..., 3:] / 255; h, w = max(1, round(c.shape[0] * k)), max(1, round(c.shape[1] * k)); ch = [np.asarray(Image.fromarray(f[..., i].astype(np.float32)).resize((w, h), Image.LANCZOS if k > .5 else Image.BOX)) for i in range(4)]
        al = np.clip(ch[3], 1, 255); rgb = np.stack([np.clip(q / al * 255, 0, 255) for q in ch[:3]], 2); im = Image.fromarray(np.dstack([rgb, (ch[3] > 118) * 255]).astype(np.uint8))
    return im
for name, s in conf['sheets'].items():
    if only and name not in only: continue
    f = next((os.path.join(src, s['src'] + e) for e in ('.png', '.jpg') if os.path.exists(os.path.join(src, s['src'] + e))), None)
    if not f: continue
    a, px, conf_ = grid(Image.open(f)); c = key(a, s.get('green')); lab, bs = parts(c[..., 3] > 0); H, W = lab.shape; cols, names = s.get('cols', 4), s['frames']; rows = -(-len(names) // cols); cells = [[] for _ in names]
    big = [b for b in bs if b[1] > H * W * .0006]
    for b in bs:
        if b[1] < 6: continue
        cx, cy = (b[4] + b[5]) / 2, (b[2] + b[3]) / 2
        if b not in big: q = min(big, key=lambda o: max(o[4] - cx, 0, cx - o[5]) + max(o[2] - cy, 0, cy - o[3])); 
        else: q = b
        i = int(min(rows - 1, (q[2] + q[3]) / 2 / H * rows)) * cols + int(min(cols - 1, (q[4] + q[5]) / 2 / W * cols))
        if i < len(names): cells[i].append(b)
    cut = {}
    for nm, ps in zip(names, cells):
        if nm == '-' or not ps: 
            if nm != '-': print('  missing', name, nm)
            continue
        y0, y1, x0, x1 = min(p[2] for p in ps), max(p[3] for p in ps) + 1, min(p[4] for p in ps), max(p[5] for p in ps) + 1
        t = c[y0:y1, x0:x1].copy(); t[~np.isin(lab[y0:y1, x0:x1], [p[0] for p in ps])] = 0; cut[nm] = t
    ref = cut[s.get('ref', names[0])].shape[0]; k = s['height'] / ref if 'height' in s else s.get('scale', 1); ims = {n: shrink(t, s.get('each', {}).get(n, 0) / t.shape[0] if n in s.get('each', {}) else k, 32) for n, t in cut.items()}
    if s.get('flip'): 
        for n in s['flip']: ims[n] = ims[n].transpose(Image.FLIP_LEFT_RIGHT)
    # one palette for the whole sheet
    strip = Image.new('RGBA', (sum(i.width for i in ims.values()) + len(ims) * 2, max(i.height for i in ims.values()) + 2)); x = 0; fr = {}
    for n, im in ims.items():
        strip.paste(im, (x, 0)); al = np.asarray(im)[..., 3] > 0; foot = np.nonzero(al[int(im.height * .82):].any(0))[0]; mode = s.get('anchor', 'feet')
        ax = im.width / 2 if n in s.get('centre', []) or mode == 'centre' else min(s.get('back', 19), im.width / 2 + 9) if mode == 'back' else (foot.min() + foot.max()) / 2
        fr[n] = [x, 0, im.width, im.height, round(ax + s.get('dx', {}).get(n, 0)), im.height - s.get('dy', {}).get(n, 0)]; x += im.width + 2
    al = strip.getchannel('A'); q = strip.convert('RGB').quantize(s.get('colours', 28), Image.MEDIANCUT, dither=0).convert('RGB'); q.putalpha(al); arr = np.array(q); arr[arr[..., 3] == 0] = 0; Image.fromarray(arr).save(os.path.join(out, name + '.png'), optimize=True)
    atlas['sprites'][name] = {'file': name + '.png', 'frames': fr}; print(name, 'pixel', round(px, 2), 'fit', round(conf_, 2), 'scale', round(k, 2), {n: v[2:4] for n, v in fr.items()})
for name, s in conf['images'].items():
    if only and name not in only: continue
    f = next((os.path.join(src, s['src'] + e) for e in ('.png', '.jpg') if os.path.exists(os.path.join(src, s['src'] + e))), None)
    if not f: continue
    im = Image.open(f).convert('RGB')
    if 'crop' in s: l, t, r, b = s['crop']; im = im.crop((int(l * im.width), int(t * im.height), int(r * im.width), int(b * im.height)))
    h = s['height']; w = round(im.width * h / im.height); im = im.resize((w * 2, h * 2), Image.LANCZOS).resize((w, h), Image.BOX)
    if s.get('key'): a = key(np.asarray(im)); im = Image.fromarray(a); al = im.getchannel('A')
    if s.get('seam'):  # cross-fade the ends so it loops
        n = s['seam']; a = np.asarray(im.convert('RGB')).astype(float); t = np.linspace(0, 1, n)[None, :, None]; b = a[:, n:].copy(); b[:, -n:] = a[:, -n:] * (1 - t) + a[:, :n] * t; im = Image.fromarray(b.astype(np.uint8))
    q = im.convert('RGB').quantize(s.get('colours', 128), Image.MEDIANCUT, dither=0).convert('RGB')
    if s.get('key'): q.putalpha(al); bb = q.getbbox(); q = q.crop(bb)
    q.save(os.path.join(out, name + '.png'), optimize=True); atlas['images'][name] = name + '.png'; print(name, q.size)
json.dump(atlas, open(af, 'w'), separators=(',', ':'))
