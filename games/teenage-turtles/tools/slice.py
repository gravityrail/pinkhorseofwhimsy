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
    if min(cx, cy) < .3 or px > 7: px = py = 2; ox = oy = 0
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
    if abs(k - 1) < .1: im = Image.fromarray(c)
    else:
        f = c.astype(float); f[..., :3] *= f[..., 3:] / 255; h, w = max(1, round(c.shape[0] * k)), max(1, round(c.shape[1] * k)); ch = [np.asarray(Image.fromarray(f[..., i].astype(np.float32)).resize((w, h), Image.LANCZOS if k > .5 else Image.BOX)) for i in range(4)]
        al = np.clip(ch[3], 1, 255); rgb = np.stack([np.clip(q / al * 255, 0, 255) for q in ch[:3]], 2); im = Image.fromarray(np.dstack([rgb, (ch[3] > 118) * 255]).astype(np.uint8))
    return im
def lines(a):  # paint out thin dark rules between cells
    a = a.copy(); bg = np.median(a[2:5].reshape(-1, 3), 0).astype(np.uint8); dark = a.max(2) < 110
    for ax in (0, 1):
        for q in np.nonzero(dark.mean(ax) > .6)[0]:
            for w in range(max(0, q - 2), min(a.shape[1 - ax], q + 3)):
                if ax: a[w] = bg
                else: a[:, w] = bg
    return a
def sheet(job):
    name, s = job; f = next((os.path.join(src, s['src'] + e) for e in ('.png', '.jpg') if os.path.exists(os.path.join(src, s['src'] + e))), None)
    if not f: return
    im = Image.open(f).convert('RGB'); im = Image.fromarray(lines(np.asarray(im))) if s.get('lines') else im
    a, px, fit = grid(im); c = key(a, s.get('green')); lab, bs = parts(c[..., 3] > 0); rows, names = s['rows'], s['frames']; n = sum(rows)
    big = sorted(sorted(bs, key=lambda b: -b[1])[:n], key=lambda b: b[3]); order = []; at = 0
    for r in rows: order += sorted(big[at:at + r], key=lambda b: b[4] + b[5]); at += r
    cells = [[b] for b in order]
    if not s.get('only'):
        for b in bs:
            if b in big or b[1] < 5: continue
            gap = [max(o[4] - b[5], b[4] - o[5], 0) + max(o[2] - b[3], b[2] - o[3], 0) for o in order]; g = int(np.argmin(gap))
            if gap[g] < a.shape[0] * .05 and names[g] not in s.get('bare', []): cells[g].append(b)
    cut = {}
    for nm, ps in zip(names, cells):
        if nm == '-': continue
        y0, y1, x0, x1 = min(p[2] for p in ps), max(p[3] for p in ps) + 1, min(p[4] for p in ps), max(p[5] for p in ps) + 1
        t = c[y0:y1, x0:x1].copy(); t[~np.isin(lab[y0:y1, x0:x1], [p[0] for p in ps])] = 0; cut[nm] = t
    ref = cut[s.get('ref', 'walk0')] if 'each' not in s else None; k = 1 if ref is None else s['height'] / ref.shape[0] if 'height' in s else s['width'] / ref.shape[1]; ims = {}
    for m, t in cut.items():
        q = k if ref is not None else s['each'][m] / t.shape[1]; ims[m] = shrink(t, q, 0)
    strip = Image.new('RGBA', (sum(i.width for i in ims.values()) + len(ims) * 2, max(i.height for i in ims.values()))); x = 0; fr = {}
    for m, im in ims.items():
        strip.paste(im, (x, 0)); al = np.asarray(im)[..., 3] > 0; foot = np.nonzero(al[int(im.height * .82):].any(0))[0]
        if s.get('anchor') == 'back': ax = im.width / 2 if m[:4] in ('shel', 'flip', 'swim') else s['width'] * .45
        elif s.get('anchor') == 'centre' or m in ('down', 'fly'): ax = im.width / 2
        else: ax = (foot.min() + foot.max()) / 2
        fr[m] = [x, 0, im.width, im.height, round(ax), im.height]; x += im.width + 2
    for m, o in s.get('alias', {}).items(): fr[m] = fr[o]
    al = np.asarray(strip)[..., 3] > 0; q = strip.convert('RGB').quantize(s.get('colours', 95), Image.MEDIANCUT, dither=0); d = np.asarray(q) + 1; d = np.where(al, d, 0).astype(np.uint8)
    o = Image.fromarray(d, 'P'); o.putpalette([0, 0, 0] + q.getpalette()[:95 * 3]); o.save(os.path.join(out, name + '.png'), optimize=True, transparency=0)
    print(name, 'pixel', round(px, 2), 'fit', round(fit, 2), 'scale', round(k, 2), strip.size, os.path.getsize(os.path.join(out, name + '.png')) // 1024, 'KB', flush=True); return name, {'file': name + '.png', 'frames': fr}
if __name__ == '__main__':
    from multiprocessing import Pool
    with Pool(6) as pool:
        for r in pool.imap_unordered(sheet, [j for j in conf['sheets'].items() if not only or j[0] in only]):
            if r: atlas['sprites'][r[0]] = r[1]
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
        if 'roofs' in s:  # cut a skyline so the far layer shows behind: [from, to, roof height] as fractions
            a = np.dstack([np.asarray(im.convert('RGB')), np.full((im.height, im.width), 255, np.uint8)])
            for l, r, y in s['roofs']:
                x0, x1, y0 = int(l * im.width), int(r * im.width), int(y * im.height); a[:y0, x0:x1] = 0; a[y0:y0 + 2, x0:x1, :3] = (22, 10, 34); a[y0 + 2:y0 + 7, x0:x1, :3] = (a[y0 + 2:y0 + 7, x0:x1, :3] * .45 + np.array([70, 50, 100])).astype(np.uint8); a[y0 + 7:y0 + 9, x0:x1, :3] = (30, 16, 44)
            im = Image.fromarray(a); al = im.getchannel('A')
        if 'sky' in s:  # clear a flat painted sky
            a = np.asarray(im.convert('RGB')).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]; hole = (r > s['sky'][0]) & (g > s['sky'][1]) & (r - b > s['sky'][2]); hole[int(im.height * s['sky'][3]):] = False; im = Image.fromarray(np.dstack([a.astype(np.uint8), (~hole) * 255]).astype(np.uint8)); al = im.getchannel('A')
        q = im.convert('RGB').quantize(s.get('colours', 128), Image.MEDIANCUT, dither=0).convert('RGB')
        if 'roofs' in s or 'sky' in s: q.putalpha(al)
        q.save(os.path.join(out, name + '.png'), optimize=True); atlas['images'][name] = name + '.png'; print(name, q.size)
    json.dump(atlas, open(af, 'w'), separators=(',', ':'))
