# Turns the painted pictures into game textures: python3 tools/make-textures.py <pictures folder>
# Tiles are cut along the least visible seam so they repeat; leaves are cut out of their magenta background and packed in one sheet.
import sys, json, numpy as np; from PIL import Image, ImageFilter; from pathlib import Path
src = Path(sys.argv[1]); out = Path(__file__).parent.parent / 'public/art'; out.mkdir(parents=True, exist_ok=True)
load = lambda n: np.asarray(Image.open(src / f'{n}.jpg').convert('RGB')).astype(np.float32)
def seam(a, w):  # joins the right edge to the left edge along the cheapest wandering cut
    n = a.shape[1] - w; L, R = a[:, :w], a[:, n:]; e = ((L - R) ** 2).sum(2); c = e.copy()
    for y in range(1, len(c)): p = c[y - 1]; c[y] += np.minimum(np.minimum(np.r_[1e9, p[:-1]], p), np.r_[p[1:], 1e9])
    x = np.zeros(len(c), int); x[-1] = c[-1].argmin()
    for y in range(len(c) - 2, -1, -1): lo = max(0, x[y + 1] - 1); x[y] = lo + c[y, lo:x[y + 1] + 2].argmin()
    m = np.clip((np.arange(w)[None] - x[:, None]) / 6 + .5, 0, 1)[..., None]; o = a[:, :n].copy(); o[:, :w] = R * (1 - m) + L * m; return o
def blur(a, r):  # wraps round, so tiles stay seamless
    f = np.fft.fftfreq(a.shape[0])[:, None] ** 2 + np.fft.fftfreq(a.shape[1])[None] ** 2; return np.fft.ifft2(np.fft.fft2(a) * np.exp(-2 * (np.pi * r) ** 2 * f)).real
def tile(name, frm, size, depth, flat=.6):
    a = load(frm); w = a.shape[1] // 6; a = seam(a, w); a = seam(a.transpose(1, 0, 2), w).transpose(1, 0, 2); a = np.asarray(Image.fromarray(a.clip(0, 255).astype(np.uint8)).resize((size, size), Image.LANCZOS)).astype(np.float32)
    for k in range(3): b = blur(a[..., k], size / 8); a[..., k] *= 1 + flat * (b.mean() / np.maximum(b, 8) - 1)  # even out big light and dark patches
    lum = a.mean(2) / 255; h = sum(k * (blur(lum, r) - blur(lum, r * 8)) for r, k in ((.6, .5), (2, 1), (6, 1.6))); h /= h.std() * 5
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * depth * size / 256; dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * depth * size / 256; l = np.sqrt(dx * dx + dy * dy + 1)
    Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(out / f'{name}.webp', quality=80, method=6); Image.fromarray(np.dstack([-dx / l * 127 + 128, dy / l * 127 + 128, (h + .5) * 255]).clip(0, 255).astype(np.uint8)).save(out / f'{name}_n.webp', quality=82, method=6)
def cut(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; m = np.maximum(0, np.minimum(r, b) - g); al = np.clip(1.15 - m / 190, 0, 1); al[al < .12] = 0; c = np.dstack([r - m, g, b - m]); return c, al
def grow(c, al, n=24):  # spreads leaf colour outwards so edges never show the background
    c = c * (al > .6)[..., None]; k = (al > .6).astype(np.float32)
    for _ in range(n):
        s = c.copy(); t = k.copy()
        for d, x in ((1, 0), (-1, 0), (1, 1), (-1, 1)): s += np.roll(c, d, x); t += np.roll(k, d, x)
        e = (k == 0) & (t > 0); c[e] = s[e] / t[e][:, None]; k[e] = 1
    mean = c[k > 0].mean(0); c[k == 0] = mean; return c
SHEET = np.zeros((2048, 2048, 4), np.float32); UV = {}
def place(key, pic, cells, i, x, y, w, h, stretch=False):  # cells: (cols, rows) in the picture; i: which one
    a = load(pic); H, W = a.shape[:2]; cw, ch = W // cells[0], H // cells[1]; a = a[i // cells[0] * ch:(i // cells[0] + 1) * ch, i % cells[0] * cw:(i % cells[0] + 1) * cw]; e = cw // 40 if pic == 'extra' else 0; a = a[e:ch - e, e:cw - e]; c, al = cut(a)
    ys, xs = np.where(al > .5); mid = xs[ys > ys.max() - (ys.max() - ys.min()) * .04].mean(); half = max(mid - xs.min(), xs.max() - mid) + 4; y0, y1 = max(0, ys.min() - 4), ys.max() + 1  # keep the stem in the middle
    pad = int(half) + 8; c = np.pad(c, ((0, 0), (pad, pad), (0, 0)), mode='edge'); al = np.pad(al, ((0, 0), (pad, pad))); xa, xb = int(mid - half) + pad, int(mid + half) + pad; c, al = grow(c[y0:y1, xa:xb], al[y0:y1, xa:xb]), al[y0:y1, xa:xb]
    P = 6; iw, ih = w - 2 * P, h - 2 * P; asp = (xb - xa) / (y1 - y0); tw, th = (iw, int(iw / asp)) if iw / asp <= ih else (int(ih * asp), ih); im = Image.fromarray(np.dstack([c, al * 255]).clip(0, 255).astype(np.uint8), 'RGBA')
    q = np.asarray(im.convert('RGBA').resize((tw, th), Image.LANCZOS)).astype(np.float32); cell = SHEET[y:y + h, x:x + w]; cell[..., :3] = q[..., :3].reshape(-1, 3).mean(0); ox = (w - tw) // 2; cell[h - P - th:h - P, ox:ox + tw] = q
    UV[key] = [round(v, 5) for v in ((x + ox) / 2048, 1 - (y + h - P) / 2048, tw / 2048, th / 2048, tw / th)]  # left, bottom, width, height, shape
place('fern', 'frond-1', (1, 1), 0, 0, 0, 512, 1024); place('spray', 'spray-0', (1, 1), 0, 1024, 0, 1024, 1024)
for i, k in enumerate(('hosta', 'plantain', 'dandelion', 'foxglove')): place(k, 'broad', (2, 2), i, 512 + i % 2 * 256, i // 2 * 512, 256, 512)
for j, i in enumerate((0, 1, 4, 8)): place(f'ivy{j}', 'ivy', (3, 3), i, j % 2 * 256, 1024 + j // 2 * 256, 256, 256)
for i in range(8): place(f'oak{i}', 'oakleaf', (3, 3), i, i % 4 * 256, 1536 + i // 4 * 256, 256, 256)
for i, k in enumerate(('seed', 'clock', 'clover', 'daisy')): place(k, 'weeds', (2, 2), i, 1024 + i * 256, 1024, 256, 512)
for j, i in enumerate((2, 3, 5, 6)): place(f'ivy{j + 4}', 'ivy', (3, 3), i, 512 + j % 2 * 256, 1024 + j // 2 * 256, 256, 256)
if (src / 'extra.jpg').exists():
    for i, k in enumerate(('moth', 'bloom', 'bud', 'heart')): place(k, 'extra', (2, 2), i, 1024 + i * 256, 1536, 256, 512)
Image.fromarray(SHEET.clip(0, 255).astype(np.uint8), 'RGBA').save(out / 'flora.webp', quality=84, method=6, exact=True); (Path(__file__).parent.parent / 'src/flora.json').write_text(json.dumps(UV))
a = load('blades'); H, W = a.shape[:2]; strip = np.zeros((1024, 512, 3), np.float32)
c, al = cut(a); on = (al[int(H * .55):int(H * .95)].mean(0) > .8).astype(int); d = np.diff(np.r_[0, on, 0]); runs = [(s, e) for s, e in zip(np.where(d == 1)[0], np.where(d == -1)[0]) if e - s > 60][:8]; print('blades', len(runs))
for i, (s, e) in enumerate(runs): q = np.asarray(Image.fromarray(grow(c[int(H * .22):, s + 8:e - 8], al[int(H * .22):, s + 8:e - 8], 60).clip(0, 255).astype(np.uint8)).resize((64, 1024), Image.LANCZOS)); strip[:, i * 64:(i + 1) * 64] = q
Image.fromarray(strip.astype(np.uint8)).save(out / 'blades.webp', quality=84, method=6)
tile('bark', 'bark-1', 1024, 2.2); tile('litter', 'litter', 1024, 1.6); tile('turf', 'turf', 1024, 1.6); tile('slab', 'slab', 1024, .9); tile('wood', 'plain', 1024, 1.1); tile('wool', 'wool', 1024, 2, .2)

w = Image.open(src / 'window-1.jpg').convert('RGB'); W, H = w.size; w.crop((int(W * .035), int(H * .02), int(W * .955), int(H * .87))).resize((768, 768), Image.LANCZOS).save(out / 'window.webp', quality=80, method=6)
