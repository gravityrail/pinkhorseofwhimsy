#!/usr/bin/env python3
"""Bake OpenStreetMap + elevation tiles into the compact files Bean Kart loads.

Local frame: metres, x = east, z = south, y = up. Origin is Mill & Main-ish.
Needs numpy + pillow. Run tools/fetch-map.sh first.
"""
import json, math, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
RAW, OUT = HERE + '/raw/', HERE + '/../public/data/'
LAT0, LON0, KX, KZ, BASE = 39.2185, -121.0630, 86260.0, 110990.0, 735.0
X0, Z0, CELL, NX, NZ = -1952, -1360, 8, 512, 448   # cells
W, H = NX * CELL, NZ * CELL
rng = np.random.default_rng(1850)

els = json.load(open(RAW + 'gv.json'))['elements']
def xy(p): return ((p['lon'] - LON0) * KX, -(p['lat'] - LAT0) * KZ)
def inside(x, z, m=0): return X0 + m <= x <= X0 + W - m and Z0 + m <= z <= Z0 + H - m

# ---- elevation -----------------------------------------------------------
TX, TY, Z = 2680, 6247, 14
dem = np.zeros((5 * 256, 5 * 256))
for i in range(5):
    for j in range(5):
        a = np.asarray(Image.open(f'{RAW}dem/{TX+i}-{TY+j}.png').convert('RGB')).astype(float)
        dem[j*256:j*256+256, i*256:i*256+256] = a[..., 0]*256 + a[..., 1] + a[..., 2]/256 - 32768
def sample(x, z):
    lon, lat = x / KX + LON0, LAT0 - z / KZ
    n = 2 ** Z
    px = ((lon + 180) / 360 * n - TX) * 256 - .5
    py = ((1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n - TY) * 256 - .5
    px, py = np.clip(px, 0, 1278), np.clip(py, 0, 1278)
    ix, iy = px.astype(int), py.astype(int); fx, fy = px - ix, py - iy
    return ((dem[iy, ix]*(1-fx) + dem[iy, ix+1]*fx)*(1-fy) + (dem[iy+1, ix]*(1-fx) + dem[iy+1, ix+1]*fx)*fy) - BASE
gx, gz = np.meshgrid(X0 + np.arange(NX+1)*CELL, Z0 + np.arange(NZ+1)*CELL)
hm = sample(gx.astype(float), gz.astype(float))
def hat(x, z, a=None):
    a = hm if a is None else a
    u = min(max((x-X0)/CELL, 0), NX-1e-6); v = min(max((z-Z0)/CELL, 0), NZ-1e-6)
    i, j = int(u), int(v); u -= i; v -= j
    return (a[j,i]*(1-u)+a[j,i+1]*u)*(1-v)+(a[j+1,i]*(1-u)+a[j+1,i+1]*u)*v

# ---- roads ---------------------------------------------------------------
WIDTH = dict(motorway=11.5, trunk=11, motorway_link=7.5, trunk_link=7.5, primary=13, secondary=12, secondary_link=8,
             tertiary=10.5, tertiary_link=8, unclassified=9, residential=8.5, pedestrian=9, service=5.5, track=4.5)
nodes, nid, ways = [], {}, []
def node(i, p):
    if i not in nid:
        nid[i] = len(nodes); x, z = xy(p); nodes.append([round(x, 1), round(z, 1)])
    return nid[i]
for e in els:
    t = e.get('tags', {}); c = t.get('highway')
    if e['type'] != 'way' or c not in WIDTH or t.get('area') == 'yes': continue
    run = []
    runs = []
    for i, p in zip(e['nodes'], e['geometry']):
        if inside(*xy(p), 12): run.append(node(i, p))
        elif run: runs.append(run); run = []
    runs.append(run)
    for r in runs:
        if len(r) > 1:
            ways.append(dict(c=c, n=r, name=t.get('name', ''), w=WIDTH[c], b=1 if t.get('bridge') == 'yes' else 0,
                             o=1 if t.get('oneway') == 'yes' else 0))

HW = ('motorway', 'trunk', 'motorway_link', 'trunk_link')
def densify(w, step):
    out = [w['n'][0]]
    for a, b in zip(w['n'], w['n'][1:]):
        A, B = nodes[a], nodes[b]; k = int(math.dist(A, B) // step) + 1
        for i in range(1, k):
            nodes.append([round(A[0]+(B[0]-A[0])*i/k, 1), round(A[1]+(B[1]-A[1])*i/k, 1)]); out.append(len(nodes)-1)
        out.append(b)
    w['n'] = out
for w in ways:
    w['deck'] = w['c'] in HW or w['b'] == 1
    if w['deck']: densify(w, 14)

def crossings():
    """(upper way, segment, lower way, segment, lower t) wherever a bridge passes over another way."""
    grid = {}
    for wi, w in enumerate(ways):
        for si, (a, b) in enumerate(zip(w['n'], w['n'][1:])):
            A, B = nodes[a], nodes[b]
            for i in range(int(min(A[0], B[0])//40), int(max(A[0], B[0])//40)+1):
                for j in range(int(min(A[1], B[1])//40), int(max(A[1], B[1])//40)+1): grid.setdefault((i, j), set()).add((wi, si))
    seen = set()
    for cell in grid.values():
        for u in cell:
            if not ways[u[0]]['b']: continue
            for l in cell:
                if u[0] == l[0] or (u, l) in seen: continue
                seen.add((u, l))
                U, L = ways[u[0]], ways[l[0]]
                if L['b'] and not (U['c'] in HW and L['c'] not in HW): continue
                ua, ub, la, lb = U['n'][u[1]], U['n'][u[1]+1], L['n'][l[1]], L['n'][l[1]+1]
                if {ua, ub} & {la, lb}: continue
                (x1, z1), (x2, z2), (x3, z3), (x4, z4) = nodes[ua], nodes[ub], nodes[la], nodes[lb]
                den = (x2-x1)*(z4-z3)-(z2-z1)*(x4-x3)
                if abs(den) < 1e-6: continue
                t = ((x3-x1)*(z4-z3)-(z3-z1)*(x4-x3))/den; v = ((x3-x1)*(z2-z1)-(z3-z1)*(x2-x1))/den
                if 0 <= t <= 1 and 0 <= v <= 1: yield ua, ub, la, lb, v
base_h = np.array([hat(*n) for n in nodes]); hgt = base_h.copy()
edges = []
for w in ways:
    g = {'motorway': .055, 'trunk': .055}.get(w['c'], .10 if w['deck'] else .16)
    for a, b in zip(w['n'], w['n'][1:]): edges.append((a, b, g*max(.5, math.dist(nodes[a], nodes[b])), w['c'] in HW))
cross = list(crossings()); print('bridge crossings', len(cross))
for _ in range(60):
    for ua, ub, la, lb, v in cross:
        need = hgt[la]*(1-v)+hgt[lb]*v+5.4
        hgt[ua] = max(hgt[ua], need); hgt[ub] = max(hgt[ub], need)
    for a, b, m, hw in edges:
        # Highways sit on fill, so fill their dips; streets only move when a bridge pushed them up.
        if hw or hgt[a] > base_h[a]+.3 or hgt[b] > base_h[b]+.3:
            if hgt[a] < hgt[b]-m: hgt[a] = hgt[b]-m
            elif hgt[b] < hgt[a]-m: hgt[b] = hgt[a]-m
delta = hgt-base_h

seggrid = {}
for w in ways:
    if w['deck']: continue
    for a, b in zip(w['n'], w['n'][1:]):
        A, B = nodes[a], nodes[b]
        for t in np.linspace(0, 1, int(math.dist(A, B)/5)+2):
            p = (A[0]+(B[0]-A[0])*t, A[1]+(B[1]-A[1])*t); seggrid.setdefault((int(p[0]//16), int(p[1]//16)), []).append((p[0], p[1], w['w']))
def street_near(x, z, r):
    i, j = int(x//16), int(z//16)
    return any(math.hypot(x-a, z-b) < r+c/2 for di in (-1, 0, 1) for dj in (-1, 0, 1) for a, b, c in seggrid.get((i+di, j+dj), ()))

def grade(sel, first):
    """Level terrain across each road's width, following a smoothed centre-line profile."""
    global hm
    acc = np.zeros_like(hm); wt = np.zeros_like(hm); near = np.zeros_like(hm)
    for w in ways:
        if w['b'] or not sel(w): continue
        pts = np.array([nodes[n] for n in w['n']], float)
        L = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(pts, axis=0).T))])
        if L[-1] < .5: continue
        s = np.linspace(0, L[-1], max(2, int(L[-1]/4)+1))
        px, pz = np.interp(s, L, pts[:, 0]), np.interp(s, L, pts[:, 1])
        if w['deck']: py = np.interp(s, L, hgt[w['n']])-.12
        else:
            py = np.array([hat(a, b) for a, b in zip(px, pz)])
            if len(py) > 6:
                q = np.convolve(np.pad(py, 2, 'edge'), np.ones(5)/5, 'valid'); q[0], q[-1] = py[0], py[-1]; py = q
            if first: py = py+np.interp(s, L, delta[w['n']])
        R = w['w']/2+13; pri = w['w']**2
        for k, (x, z, y) in enumerate(zip(px, pz, py)):
            if w['deck'] and 12 < s[k] < L[-1]-12 and street_near(x, z, 9): continue
            i0, i1 = max(int((x-R-X0)/CELL), 0), min(int((x+R-X0)/CELL)+1, NX); j0, j1 = max(int((z-R-Z0)/CELL), 0), min(int((z+R-Z0)/CELL)+1, NZ)
            sl = np.s_[j0:j1+1, i0:i1+1]
            d = np.hypot(gx[sl]-x, gz[sl]-z); g = np.exp(-(d/5.0)**2)*pri
            acc[sl] += g*y; wt[sl] += g; near[sl] = np.maximum(near[sl], np.clip((R-d)/8, 0, 1))
    m = wt > 1e-9
    hm = np.where(m, hm*(1-near)+np.divide(acc, wt, out=np.zeros_like(acc), where=m)*near, hm)
grade(lambda w: w['deck'], True)
for i in range(3): grade(lambda w: not w['deck'], i == 0)
street_nodes = {n for w in ways if not w['deck'] for n in w['n']}
for w in ways:
    if w['deck']: w['h'] = [round(float(hat(*nodes[n]) if n in street_nodes else hgt[n]), 2) for n in w['n']]
    del w['deck']

# ---- areas, water, ground texture ---------------------------------------
S = 2.0  # metres per texel
TW, TH = int(W/S), int(H/S)
def px(g): return [((x-X0)/S, (z-Z0)/S) for x, z in g]
geo = lambda e: [xy(p) for p in e['geometry']]
CLS = dict(wild=0, residential=1, park=2, paved=3, golf=4, pitch=5, cemetery=6, water=7, sand=8, forest=9, woodpark=10)
cls = Image.new('L', (TW, TH), 0); C = ImageDraw.Draw(cls)
def kind(t):
    lu, le, na = t.get('landuse'), t.get('leisure'), t.get('natural')
    if lu == 'residential': return 1, 'residential'
    if lu in ('retail', 'commercial', 'industrial'): return 2, 'residential'
    if t.get('name', '').startswith(('Empire Mine State', 'Condon Park', 'Nevada County Fair')): return 3, 'woodpark'
    if le == 'park' or lu in ('grass', 'religious') or le in ('garden', 'schoolyard', 'dog_park', 'playground') or t.get('amenity') == 'school': return 3, 'park'
    if na == 'wood': return 4, 'forest'
    if le == 'golf_course': return 4, 'golf'
    if lu == 'cemetery' or t.get('amenity') == 'grave_yard': return 5, 'cemetery'
    if t.get('amenity') == 'parking': return 6, 'paved'
    if le == 'pitch': return 7, 'pitch'
    if na == 'sand': return 8, 'sand'
    if na == 'water' or le == 'swimming_pool': return 9, 'water'
areas = []
for e in els:
    if e['type'] == 'way' and len(e['geometry']) > 3 and 'building' not in e.get('tags', {}):
        k = kind(e.get('tags', {}))
        if k: areas.append((k[0], k[1], geo(e), e['tags']))
areas.sort(key=lambda a: a[0])
ponds = []
for _, k, g, t in areas:
    C.polygon(px(g), fill=CLS[k])
    if k == 'water' and all(inside(*p) for p in g):
        y = min(hat(*p) for p in g); ponds.append(dict(y=round(y, 2), p=[[round(x, 1), round(z, 1)] for x, z in g]))
        m = Image.new('L', (NX+1, NZ+1), 0); ImageDraw.Draw(m).polygon([((x-X0)/CELL, (z-Z0)/CELL) for x, z in g], fill=1)
        mm = np.asarray(m) > 0; hm[mm] = np.minimum(hm[mm], y - .8)
creeks = []
for e in els:
    t = e.get('tags', {})
    if t.get('waterway') in ('stream', 'canal') and 'tunnel' not in t:
        run = []
        for p in geo(e) + [(1e9, 1e9)]:
            if inside(*p, 10): run.append([round(p[0], 1), round(p[1], 1)])
            else:
                if len(run) > 1: creeks.append(dict(name=t.get('name', ''), p=run))
                run = []

# ---- buildings -----------------------------------------------------------
LM = {1339138908: 'holbrooke', 911104476: 'deloro', 825913165: 'arts', 387057756: 'library', 825616520: 'lola',
      96718083: 'cottage', 96718098: 'clubhouse', 815184574: 'headframe', 116945688: 'stampmill', 1120607562: 'stpatrick',
      826405085: 'love', 893179001: 'cityhall', 911104480: 'union', 527024972: 'goldminers', 825731030: 'stjoseph'}
north_star, emmanuel = xy(dict(lat=39.2079, lon=-121.0697)), xy(dict(lat=39.2166, lon=-121.0649))
def area(g): return abs(sum(a[0]*b[1]-b[0]*a[1] for a, b in zip(g, g[1:]+g[:1])))/2
def clean(g):
    if g[0] == g[-1]: g = g[:-1]
    out = []
    for p in g:
        if not out or math.dist(p, out[-1]) > .35: out.append(p)
    changed = True
    while changed and len(out) > 4:
        changed = False
        for i in range(len(out)):
            a, b, c = out[i-1], out[i], out[(i+1) % len(out)]
            cr = abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))/max(.1, math.dist(a, c))
            if cr < .3: out.pop(i); changed = True; break
    return out
blds = []
for e in els:
    t = e.get('tags', {})
    if 'building' not in t: continue
    if e['type'] == 'relation':
        gs = [[xy(p) for p in m['geometry']] for m in e['members'] if m.get('role') == 'outer' and m.get('geometry')]
    else: gs = [geo(e)]
    for g in gs:
        g = clean(g)
        if len(g) < 3 or not all(inside(*p, 16) for p in g): continue
        a = area(g)
        if a < 14: continue
        if sum(p[0]*q[1]-q[0]*p[1] for p, q in zip(g, g[1:]+g[:1])) < 0: g = g[::-1]
        cx, cz = sum(p[0] for p in g)/len(g), sum(p[1] for p in g)/len(g)
        b = t['building']; d = math.hypot(cx-20, (cz-20)*.75)
        if b == 'roof' or b == 'carport': k = 'canopy'
        elif d < 215 and a > 60 and cz < 175 and cx > -45: k = 'brick'
        elif b in ('retail', 'commercial', 'warehouse', 'school', 'hospital', 'office') or a > 520: k = 'big'
        elif a < 48: k = 'shed'
        else: k = 'house'
        o = dict(k=k, p=[[round(x, 1), round(z, 1)] for x, z in g])
        if t.get('building:levels', '').isdigit(): o['l'] = int(t['building:levels'])
        if e['id'] in LM: o['lm'] = LM[e['id']]
        # Downtown and the school/Safeway blocks have hand-made fronts in src/downtown.js, keyed by OSM id.
        if -100 < cx < 330 and -100 < cz < 480: o['osm'] = e['id']
        o['_c'] = (cx, cz); blds.append(o)
for key, pt in (('northstar', north_star), ('emmanuel', emmanuel)):
    b = min((b for b in blds if 'lm' not in b and area(b['p']) > 90), key=lambda b: math.dist(b['_c'], pt)); b['lm'] = key
    print(key, math.dist(b['_c'], pt), area(b['p']))
for b in blds: del b['_c']

# ---- trees ---------------------------------------------------------------
mask = Image.new('L', (TW, TH), 0); M = ImageDraw.Draw(mask)
for w in ways: M.line(px([nodes[n] for n in w['n']]), fill=255, width=int((w['w']+7)/S), joint='curve')
for b in blds: M.polygon(px(b['p']), fill=255, outline=255, width=3)
for c in creeks: M.line(px(c['p']), fill=255, width=3)
ma, ca = np.asarray(mask), np.asarray(cls)
DENS = {0: 1., 1: .30, 2: .30, 3: .02, 4: .10, 5: 0, 6: .22, 7: 0, 8: 0, 9: 1.2, 10: .8}
def noise(x, z, f): return .5+.25*math.sin(x*f+1.3*math.sin(z*f*.7))+.25*math.sin(z*f*1.3+1.7*math.sin(x*f*.6+2))
trees, occ = [], set()
for _ in range(110000):
    x, z = X0+8+rng.random()*(W-16), Z0+8+rng.random()*(H-16)
    i, j = int((x-X0)/S), int((z-Z0)/S)
    if ma[j, i]: continue
    if rng.random() > DENS[ca[j, i]]*(.25+.75*noise(x, z, .009)): continue
    cell = (int(x/5), int(z/5))
    if cell in occ: continue
    occ.add(cell)
    r = rng.random(); wild = ca[j, i] in (0, 9, 10)
    k = (0 if r < .52 else 1 if r < .82 else 2) if wild else (0 if r < .3 else 1 if r < .62 else 2 if r < .75 else 3)
    trees.append((round((x-X0)*10), round((z-Z0)*10), k, int(120+rng.random()*135)))
trees = trees[:22000]

# ---- paint ground --------------------------------------------------------
PAL = {0: (122, 128, 66), 1: (128, 142, 76), 2: (112, 146, 72), 3: (92, 92, 94), 4: (98, 158, 62), 5: (92, 160, 70), 6: (110, 142, 80), 7: (70, 100, 90), 8: (214, 190, 140), 9: (84, 100, 52), 10: (112, 132, 66)}
base = np.zeros((TH, TW, 3), np.float32)
for k, c in PAL.items(): base[ca == k] = c
img = Image.fromarray(base.astype(np.uint8)); D = ImageDraw.Draw(img)
for e in els:
    t = e.get('tags', {})
    if t.get('highway') in ('path', 'track', 'footway') and e['type'] == 'way':
        D.line(px(geo(e)), fill=(176, 146, 104) if t['highway'] != 'footway' else (168, 162, 150), width=1)
for w in ways: # ivy banks along the freeway through town
    if w['c'] in HW and not w['b']:
        run = [nodes[n] for n in w['n'] if -330 < nodes[n][0] < 430 and -130 < nodes[n][1] < 720]
        if len(run) > 1: D.line(px(run), fill=(72, 98, 44), width=int((w['w']+24)/S), joint='curve')
for w in ways: D.line(px([nodes[n] for n in w['n']]), fill=(140, 130, 104), width=int((w['w']+4)/S), joint='curve')
for e in els: # car parks are tarmac right across, not just along their lanes
    if e.get('tags', {}).get('amenity') == 'parking' and e['type'] == 'way' and len(e.get('nodes', e.get('geometry', []))) > 3: D.polygon(px(geo(e)), fill=(100, 100, 104))
D.polygon(px([(0, 208), (27, 183), (60, 206), (92, 227), (96, 250), (44, 285), (-40, 288), (-46, 258), (-20, 226)]), fill=(100, 100, 104)) # Safeway
for w in ways: # Mill Street plaza is paved right up to the shops
    if w['c'] == 'pedestrian' and all(-60 < nodes[n][0] < 60 and -90 < nodes[n][1] < 170 for n in w['n']): D.line(px([nodes[n] for n in w['n']]), fill=(158, 148, 134), width=int(26/S), joint='curve')
for b in blds: D.polygon(px(b['p']), fill=(110, 104, 92))
img = img.filter(ImageFilter.GaussianBlur(1.0))
sh = Image.new('L', (TW, TH), 0); DS = ImageDraw.Draw(sh)
for x, z, k, s in trees:
    r = (2.6 if k == 1 else 1.8)*s/200*1.4/S*1.5; cx, cy = x/10/S, z/10/S
    DS.ellipse((cx-r, cy-r, cx+r, cy+r), fill=110)
a = np.asarray(img).astype(np.float32)*(1-np.asarray(sh.filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32)[..., None]/255)
def blob(n):
    r = Image.fromarray((rng.random((max(2, TH//n), max(2, TW//n)))*255).astype(np.uint8)).resize((TW, TH), Image.BICUBIC)
    return np.asarray(r).astype(np.float32)/255-.5
n = blob(90)*.16+blob(24)*.20+blob(6)*.12
a *= (1+n)[..., None]; a[..., 0] *= 1+blob(60)*.22
os.makedirs(OUT, exist_ok=True)
Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(OUT+'ground.jpg', quality=80, optimize=True)

# ---- write ---------------------------------------------------------------
(hm*100).round().astype('<i2').tofile(OUT+'height.bin')
FN = 128; FC = 64  # coarse horizon terrain
fx, fz = np.meshgrid(-3950+np.arange(FN+1)*FC, -4000+np.arange(FN+1)*FC)
(sample(fx.astype(float), fz.astype(float))*50).round().astype('<i2').tofile(OUT+'far.bin')
np.array(trees, '<u2').tofile(OUT+'trees.bin')
names = sorted({w['name'] for w in ways})
for w in ways:
    w['name'] = names.index(w['name'])
    if not w['b']: del w['b']
    if not w['o']: del w['o']
json.dump(dict(x0=X0, z0=Z0, cell=CELL, nx=NX, nz=NZ, far=dict(x0=-3950, z0=-4000, cell=FC, n=FN), names=names, nodes=nodes, ways=ways,
               buildings=blds, creeks=creeks, ponds=ponds), open(OUT+'town.json', 'w'), separators=(',', ':'))
print('ways', len(ways), 'nodes', len(nodes), 'buildings', len(blds), 'trees', len(trees), 'h', hm.min(), hm.max(), 'lm', [b['lm'] for b in blds if 'lm' in b])
for w in ways:
    if 'b' in w: print(names[w['name']], w['c'], w['h'][::2], [round(float(hat(*nodes[n])), 1) for n in w['n']][::2])
