"""Prepares the ScummVM data folder: cuts files over 40 MB into pieces (GitHub dislikes big files),
writes the index.json listings ScummVM reads, and src/split.js, which tells the page how to rejoin them.
Run after changing anything in site/static/arcade/vendor/scummvm/data."""
import json
from pathlib import Path
here = Path(__file__).resolve().parents[1]; data = here.parents[1] / 'site/static/arcade/vendor/scummvm/data'; PIECE, BIG = 24 << 20, 40 << 20; split, sizes = {}, {}
for f in sorted(p for p in data.rglob('*') if p.is_file() and p.stat().st_size > BIG):
    b = f.read_bytes(); n = (len(b) + PIECE - 1) // PIECE
    for i in range(n): f.with_name(f'{f.name}.{i}.part').write_bytes(b[i * PIECE:(i + 1) * PIECE])
    f.unlink()
def walk(d):
    out = {}
    for p in sorted(d.iterdir()):
        if p.name == 'index.json' or p.name.startswith('.'): continue
        if p.is_dir(): walk(p); out[p.name] = {}
        elif p.name.endswith('.part'):
            name, i, _ = p.name.rsplit('.', 2); out[name] = out.get(name, 0) + p.stat().st_size; key = (d / name).relative_to(data.parent).as_posix(); split[key] = max(split.get(key, 0), int(i) + 1); sizes[key] = out[name]
        else:
            out[p.name] = p.stat().st_size
            if p.stat().st_size > 1 << 20: sizes[p.relative_to(data.parent).as_posix()] = p.stat().st_size
    (d / 'index.json').write_text(json.dumps(out))
walk(data)
(here / 'src/split.js').write_text('// Written by tools/split-data.py\nconst SPLIT = ' + json.dumps(split) + ', SIZES = ' + json.dumps(sizes) + ';\nexport const size = p => SIZES[p] || 0;\nexport const pieces = p => SPLIT[p] ? [...Array(SPLIT[p])].map((_, i) => `${p}.${i}.part`) : [p];\n')
