import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTown } from './load.js';
import { COURSES } from '../src/courses.js';
import { Kart, Rival, speedProfile, TOP, BOOST } from '../src/kart.js';
import { HANDMADE } from '../src/downtown.js';
import { guessTier, forPlayers, Tuner } from '../src/quality.js';

const town = loadTown(), DT = 1 / 60, off = { steer: 0, gas: 0, brake: 0 };
const paths = Object.fromEntries(COURSES.map(c => [c.id, town.loop(c.pts)]));

test('every course stays on real roads, clear of buildings, with drivable grades', () => {
  for (const c of COURSES) {
    const P = paths[c.id]; assert.ok(P.length > 150, c.id);
    P.forEach((p, i) => {
      const q = P[(i + 1) % P.length];
      assert.ok(town.surface(p.x, p.z, p.y + 1).road, `${c.id} off road at ${p.x | 0},${p.z | 0}`);
      assert.ok(!town.inBuilding(p.x, p.z, 2.4), `${c.id} hugs a building at ${p.x | 0},${p.z | 0}`);
      assert.ok(Math.abs(q.y - p.y) / Math.hypot(q.x - p.x, q.z - p.z) < .34, `${c.id} cliff at ${p.x | 0},${p.z | 0}: ${p.y} -> ${q.y}`);
    });
  }
});

test('the freeway deck passes above the street below it', () => {
  let n = 0;
  for (const w of town.ways) if (w.b && w.c === 'motorway') for (let i = 0; i < w.n.length; i++) { const [x, z] = town.nodes[w.n[i]], top = town.surface(x, z).h, low = town.surface(x, z, town.terrain(x, z) + .5).h; if (top - low > 4) n++; }
  assert.ok(n >= 6, `only ${n} clear overpass points`);
});

test('kart reaches top speed on the flat, zoomies go faster, grass goes slower', () => {
  const flat = { x0: -1e5, x1: 1e5, z0: -1e5, z1: 1e5, road: true, terrain: () => 0, collide: () => null, surface(x, z, y, o = {}) { o.h = 0; o.road = this.road; o.way = 0; return o; } };
  const run = (road, zoom) => { flat.road = road; const k = new Kart(flat); k.meter = 1e6; for (let i = 0; i < 600; i++) k.step(DT, { steer: 0, gas: 1, brake: 0, zoom }); return k.speed; };
  const r = run(true), b = run(true, true), g = run(false);
  assert.ok(r > TOP * .9 && r <= TOP + 1, r); assert.ok(b > r + 8 && b <= BOOST + 1, b); assert.ok(g < r * .75, g);
});

test('steering left turns left, and a held drift pays out a boost', () => {
  const flat = { x0: -1e5, x1: 1e5, z0: -1e5, z1: 1e5, terrain: () => 0, collide: () => null, surface(x, z, y, o = {}) { o.h = 0; o.road = true; o.way = 0; return o; } };
  const k = new Kart(flat); for (let i = 0; i < 240; i++) k.step(DT, { ...off, gas: 1 }); for (let i = 0; i < 30; i++) k.step(DT, { ...off, gas: 1, steer: 1 }); assert.ok(k.a > .2 && k.x > 0);
  k.events.length = 0; for (let i = 0; i < 150; i++) k.step(DT, { gas: 1, brake: 0, steer: 1, drift: true }); assert.ok(k.drift); k.step(DT, { ...off, gas: 1 }); assert.ok(k.events.some(e => e.startsWith('turbo'))); assert.ok(k.boost > 0);
});

test('a kart driven at buildings never ends up inside one', () => {
  const k = new Kart(town);
  for (let j = 0; j < 40; j++) { k.reset(2, -20 + j * 3, j * .7); for (let i = 0; i < 240; i++) { k.step(DT, { steer: Math.sin(i * .03 + j), gas: 1, brake: 0, zoom: j % 2 }); const b = town.inBuilding(k.x, k.z); assert.ok(!b || k.y > b.hi + 4, `inside building at ${k.x},${k.z}`); assert.ok(Number.isFinite(k.y)); } }
});

test('a simple autopilot can finish a lap of every course with the real physics', () => {
  for (const c of COURSES) {
    const P = paths[c.id], V = speedProfile(P), k = new Kart(town), n = P.length; k.reset(P[0].x, P[0].z, Math.atan2(P[1].x - P[0].x, P[1].z - P[0].z), P[0].y + 1); let i = 0, t = 0, worst = 0;
    for (; i < n - 3 && t < 420; t += DT) {
      for (let g = 0; g < 8; g++) { const a = P[(i + 1) % n], b = P[i % n]; if (Math.hypot(k.x - a.x, k.z - a.z) < Math.hypot(k.x - b.x, k.z - b.z)) i++; }
      const look = P[(i + 2 + Math.floor(Math.abs(k.speed) / 9)) % n]; let d = Math.atan2(look.x - k.x, look.z - k.z) - k.a; while (d > Math.PI) d -= 6.28319; while (d < -Math.PI) d += 6.28319;
      const v = V[(i + 1) % n] * .92; worst = Math.max(worst, Math.hypot(k.x - P[i % n].x, k.z - P[i % n].z));
      k.step(DT, { steer: d * 2.4, gas: k.speed < v ? 1 : 0, brake: k.speed > v + 3 ? .8 : 0 });
    }
    console.log(`${c.id}: lap ${t.toFixed(0)}s, ${n * 4}m, worst offset ${worst.toFixed(1)}m`);
    assert.ok(i >= n - 3, `${c.id} stuck at ${k.x | 0},${k.z | 0} (${i}/${n})`);
  }
});

test('rivals complete laps and stay out of buildings', () => {
  const P = paths.mill, r = new Rival(town, P, speedProfile(P), 'tiger', 1.5, .95);
  for (let i = 0; i < 60 * 90; i++) { r.step(DT, r.prog, true); assert.ok(!town.inBuilding(r.x, r.z), `rival in building at ${r.x},${r.z}`); } assert.ok(r.lap >= 2);
});

test('router reaches the named landmarks from downtown', () => {
  const a = town.nearestNode(4, -56); for (const [x, z] of [[1290, 1240], [-590, 1035], [-1290, 1400], [-870, 130], [700, 520], [1100, 1100]]) { const r = town.route(a, town.nearestNode(x, z)); assert.ok(r && r.length > 5, `${x},${z}`); }
});

test('bridge parapets keep karts on the overpass', () => {
  const w = town.ways.find(q => q.b && q.c === 'motorway' && Math.max(...q.h) > 25), i = 1, [ax, az] = town.nodes[w.n[i]], [bx, bz] = town.nodes[w.n[i + 1]], a = Math.atan2(bx - ax, bz - az);
  for (const turn of [-1, 1]) { const k = new Kart(town); k.reset(ax, az, a + turn * .5); const y = k.y; for (let n = 0; n < 50; n++) k.step(DT, { ...off, gas: 1 }); assert.ok(k.y > y - 3, `fell off: ${y} -> ${k.y}`); }
});

test('graphics start low on Tesla computers and lower still for two players', () => {
  const ua = 'Mozilla/5.0 (X11; GNU/Linux) AppleWebKit/537.36 Chromium/109.0 Chrome/109.0 Safari/537.36 Tesla/2024.8.9';
  const amd = guessTier(ua, 'ANGLE (AMD, AMD Radeon Graphics)'), intel = guessTier(ua, 'Mesa Intel(R) HD Graphics 500');
  assert.equal(amd, 2); assert.equal(intel, 1); assert.equal(forPlayers(amd, 2), 1); assert.equal(forPlayers(intel, 2), 0); assert.equal(guessTier('Macintosh', 'Apple M5'), 3);
});

test('the tuner lowers resolution before detail, keeps what helps, and undoes steps that do not', () => {
  const run = (t, ...f) => { for (const x of f) { t.feed(x); t.feed(x); } return [t.tier, t.scale]; };
  assert.deepEqual(run(new Tuner(2), 60), [2, 1]); assert.deepEqual(run(new Tuner(2), 48, 58), [2, .85]);
  const slow = new Tuner(2); slow.feed(20); slow.feed(20); slow.feed(0); slow.feed(24); assert.deepEqual([slow.tier, slow.scale], [2, .72]); slow.feed(0); slow.feed(28); assert.deepEqual([slow.tier, slow.scale], [1, .85]);
  const capped = new Tuner(2); for (let i = 0; i < 9; i++) capped.feed(30); assert.deepEqual([capped.tier, capped.scale, capped.done], [2, 1, true]);
  const floor = new Tuner(0, .72); for (let i = 0; i < 9; i++) assert.equal(floor.feed(15), false);
});

test('the first race lines up on High Street', () => {
  const c = COURSES[0], P = paths[c.id], n = P.length, d = P.map(p => Math.hypot(p.x - c.start[0], p.z - c.start[1])), b = d.indexOf(Math.min(...d));
  for (let i = 0; i <= 10; i++) { const p = P[(b - i + n) % n], w = town.surface(p.x, p.z, p.y + 1).way; assert.equal(town.names[town.ways[w].name], 'High Street', `${i} back: ${p.x | 0},${p.z | 0}`); }
});

test('every hand-made building still exists in the map', () => {
  const ids = new Set(town.buildings.map(b => b.osm)); for (const id of HANDMADE) assert.ok(ids.has(id), `building ${id}`);
  assert.equal(town.buildings.find(b => b.lm === 'union').osm, 911104480);
});
