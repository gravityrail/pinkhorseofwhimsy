import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { webcrypto } from 'node:crypto';
import { SHELVES, SYSTEMS, allGames, systemFor, playUrl } from '../src/catalog.js';
import { parseList, nice } from '../src/library.js';
import { penalty, decrypt } from '../src/vault.js';
import { direction } from '../src/pads.js';
import { size, pieces } from '../src/split.js';
const here = resolve(import.meta.dirname, '..'), site = resolve(here, '../../site/static'), vendor = site + '/arcade/vendor';
test('every game has a working address, a picture and its files', () => {
  const ids = new Set(); for (const g of allGames()) {
    assert.ok(!ids.has(g.id), 'duplicate ' + g.id); ids.add(g.id); assert.match(g.color, /^#[0-9a-f]{6}$/); assert.match(g.color2, /^#[0-9a-f]{6}$/); assert.ok(g.blurb.length < 70, g.id + ' blurb is long'); if (g.action) continue; assert.ok(playUrl(g)); assert.ok(existsSync(`${here}/public/home/art/${g.id}.webp`), 'picture for ' + g.id);
    if (g.url && !g.url.startsWith('/arcade/games/')) assert.ok(existsSync(site + g.url + 'index.html'), g.url); // GDevelop games are built by CI
    if (g.url && g.url.startsWith('/arcade/games/')) assert.ok(existsSync(`${here}/../2d/${g.id}`) || existsSync(`${here}/../3d/${g.id}`), g.id);
    if (g.rom) { assert.ok(existsSync(`${vendor}/roms/${g.rom}`), g.rom); assert.equal(systemFor(g.rom), g.system); assert.ok(g.licence && g.source); } if (g.scumm) assert.ok(existsSync(`${vendor}/scummvm/data/games/${g.folder}`));
  } });
test('every emulator core is hosted here', () => { for (const s of Object.values(SYSTEMS)) assert.ok(existsSync(`${vendor}/emulatorjs/cores/${s.core}-legacy-wasm.data`), s.core); });
test('split game files add up and nothing is too big for GitHub', () => { for (const p of ['data/games/sky/sky.dsk', 'data/games/queen/queen.1c']) assert.equal(pieces(p).reduce((n, f) => n + statSync(`${vendor}/scummvm/${f}`).size, 0), size(p)); const walk = d => readdirSync(d, { withFileTypes: true }).forEach(f => f.isDirectory() ? walk(d + '/' + f.name) : assert.ok(statSync(d + '/' + f.name).size < 50e6, f.name)); walk(vendor); });
test('file names pick the right machine', () => { assert.equal(systemFor('Great Game.D64'), 'c64'); assert.equal(systemFor('a.gba'), 'gba'); assert.equal(systemFor('https://x.y/z.sfc?dl=1'), 'snes'); assert.equal(systemFor('readme.txt'), null); assert.equal(nice('/roms/Super_Game%20(USA)[!].nes'), 'Super Game'); });
test('game lists accept relative links and reject junk', () => { const l = parseList({ games: [{ title: 'A', url: 'a.nes' }, { url: 'javascript:alert(1)' }, { url: 'b.bin', system: 'sega' }, null, { url: 'notes.txt' }] }, 'https://me.example/list.json'); assert.deepEqual(l.map(g => [g.title, g.system, g.url]), [['A', 'nes', 'https://me.example/a.nes'], ['b', 'sega', 'https://me.example/b.bin']]); assert.throws(() => parseList({}, 'https://a.b/')); });
test('wrong PINs slow down, up to an hour', () => { assert.deepEqual([1, 4, 5, 6, 7, 30].map(penalty), [0, 0, 30, 60, 120, 3600]); });
test('the published vault stays shut without the PIN', async () => { const v = JSON.parse(readFileSync(`${here}/public/home/vault.json`)); assert.ok(v.rounds >= 1e6); await assert.rejects(decrypt(v, 'nope', webcrypto.subtle), { name: 'OperationError' }); });
test('the thumb pad gives eight directions and a dead centre', () => { assert.deepEqual(direction(0, 0), [0, 0, 0, 0]); assert.deepEqual(direction(1, 0), [0, 0, 0, 1]); assert.deepEqual(direction(-.7, -.7), [1, 0, 1, 0]); assert.deepEqual(direction(0, 1), [0, 1, 0, 0]); });

test('every cover has a full-size master and a loading screen', () => {
  const root = new URL('../', import.meta.url), site = new URL('../../../site/static/arcade/', import.meta.url), own = SHELVES.filter(s => s.id === '3d' || s.id === 'arcade').flatMap(s => s.games);
  for (const g of own) { assert.ok(existsSync(new URL(`covers/masters/${g.id}.webp`, root)), g.id + ' has a master'); assert.ok(existsSync(new URL(`splashes/${g.id}.webp`, site)), g.id + ' has a loading screen'); }
  for (const s of SHELVES) assert.ok(existsSync(new URL(`public/home/back/${s.sky[2]}.webp`, root)), s.id + ' has a backdrop');
});
