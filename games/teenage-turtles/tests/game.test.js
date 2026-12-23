import test from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createWorld, step, revive, players, friendsOf, spawn, hidden, RULES, DT, blast } from '../src/sim/world.js';
import { MOVES, ENEMIES } from '../src/sim/moves.js';
import { STAGES, TURTLES } from '../src/sim/stages.js';
import { makeBot } from '../src/sim/bot.js';
import { THEME, wordsAt, shotAt } from '../src/theme.js';
import { readPad, resetPadGuards } from '../src/input.js';

const IN = o => ({ x: 0, y: 0, hide: false, bite: false, ...o });
const friend = [{ name: 'COLIN' }];
function play(opts, bots, { max = 900, coins = false } = {}) {
  const W = createWorld(opts), log = { ouch: 0, coins: 0, eats: 0, stacks: 0 };
  while (W.state !== 'clear' && W.t < max) {
    step(W, bots.map(b => b(W)));
    for (const e of W.events) { if (e.type === 'ouch' && players(W).some(p => p.id === e.who)) log.ouch++; if (e.type === 'eat') log.eats++; if (e.type === 'climb') log.stacks++; }
    if (W.state === 'over') { if (!coins) break; log.coins++; revive(W); }
  }
  return { W, ...log };
}
// An empty street with one enemy in front of (or behind) the turtle.
function duel(type, { x = 200, dx = 30, stage = 0, dz = 0, turtles } = {}) {
  const W = createWorld({ stage, turtles }); W.def = { ...W.def, waves: [], things: [] }; W.things = []; W.lock = 0; W.wave = 0; W.def.waves = [{ x: 0, boss: 'x' }];
  const p = W.turtles[0]; p.x = x; p.z = 32; const e = spawn(W, type, dx > 0 ? 'R' : 'L', { x: x + dx, z: 32 + dz, cool: 99 }); return { W, p, e };
}
const until = (W, f, input = () => IN(), max = 600) => { const seen = []; for (let i = 0; i < max; i++) { step(W, [input(W)]); seen.push(...W.events); if (f(W)) return seen; } assert.fail('never happened'); };
const swing = (e, wind) => { e.state = 'wind'; e.st = 0; e.wind = wind || MOVES[e.move].wind; e.reps = 1; e.face = e.x > 200 ? -1 : 1; };

for (let s = 0; s < STAGES.length; s++) test(`stage ${s + 1}, ${STAGES[s].name}, can be won at human reaction speed`, () => {
  for (const viewW of [292, 360, 430]) for (const seed of [1, 2, 3, 4]) {
    const r = play({ stage: s, viewW, seed, carry: s ? { score: 0, best: 0, friends: friend } : null }, [makeBot({ react: 0.5 })]);
    assert.equal(r.W.state, 'clear', `width ${viewW} seed ${seed}: ${r.W.state} at ${r.W.t | 0}s`);
    assert.ok(r.ouch <= 4, `a player who hides on time should rarely be hurt, was hurt ${r.ouch} times`);
  }
});
test('every stage can be won by two players, and by every turtle', () => {
  for (let s = 0; s < STAGES.length; s++) assert.equal(play({ stage: s, seed: 5, turtles: ['susan', 'keith'] }, [makeBot({ player: 0 }), makeBot({ player: 1, react: 0.6 })], { coins: true }).W.state, 'clear');
  for (const t of TURTLES) assert.equal(play({ stage: 0, seed: 9, turtles: [t.id] }, [makeBot()]).W.state, 'clear');
});
test('a stage can be won with no friends to start with, because someone always wanders by', () => {
  for (let s = 0; s < STAGES.length; s++) { const W = play({ stage: s, seed: 3 }, [W => { const o = makeBotOnce(W); return o; }]).W; assert.equal(W.state, 'clear'); }
});
const cache = new WeakMap(); function makeBotOnce(W) { if (!cache.has(W)) cache.set(W, makeBot()); return cache.get(W)(W); }

test('hiding matters: a turtle that never hides goes home', () => {
  for (let s = 0; s < STAGES.length; s++) { const r = play({ stage: s, seed: 2, carry: { score: 0, best: 0, friends: [] } }, [makeBot({ useHide: false, useBite: false })], { max: 400 }); assert.equal(r.W.state, 'over', STAGES[s].id); }
});
test('tapping hide at random is not a plan, but a learner with coins still gets through', () => {
  const r = play({ stage: 1, seed: 2, easy: true }, [makeBot({ react: 0.9, lead: 0.1 })], { coins: true, max: 1200 }); assert.equal(r.W.state, 'clear');
});

test('every attack gives a fair warning', () => {
  for (const [k, m] of Object.entries(MOVES)) { if (m.answer === 'none') continue; assert.ok(m.wind >= 0.7, k); if (m.repeat) assert.ok(m.again > RULES.hideMin + RULES.hideGap, `${k}: time to pop out and hide again`); }
});
test('every attack that says hide is beaten by hiding, near and far, late or early', () => {
  for (const type of Object.keys(ENEMIES)) for (const key of new Set([...ENEMIES[type].moves, ...(ENEMIES[type].late || [])])) {
    const m = MOVES[key]; if (m.answer !== 'hide') continue;
    for (const lead of [0.05, 0.25, 0.6]) {
      const { W, p, e } = duel(type, { dx: m.min ? m.min + 20 : m.range * 0.7, stage: ENEMIES[type].wet ? 2 : 0 }); p.hp = 5; e.move = key; swing(e);
      let t = 0; const seen = until(W, () => (t += DT) > 3.2, () => { const inc = W.shots.find(s => s.kind !== 'bomb' && !s.mine && !s.up), bomb = W.shots.find(s => s.kind === 'bomb'); let eta = 9; if (e.state === 'wind' && !m.shot && key !== 'charge' && key !== 'bomb') eta = e.wind - e.st; if (inc) eta = (Math.abs(inc.x - p.x) - 14) / Math.abs(inc.vx); if (bomb) eta = bomb.fuse - bomb.t; if (e.state === 'run') eta = (Math.abs(e.x - p.x) - 16) / m.speed; return IN({ hide: eta < lead }); });
      assert.ok(!seen.some(q => q.type === 'ouch' && q.who === p.id), `${type} ${key} hurt a turtle that hid ${lead}s before`);
    }
  }
});
test('every melee attack can be walked away from once the warning starts', () => {
  for (const [k, type] of [['slash', 'slasher'], ['kick', 'boots'], ['shovel', 'digger'], ['chain', 'chainer']]) {
    const { W, p, e } = duel(type, { dx: MOVES[k].min ? 60 : 24 }); swing(e); let t = 0;
    const seen = until(W, () => (t += DT) > MOVES[k].wind + 0.2, () => IN({ y: t > 0.25 ? 1 : 0 }));
    if (k === 'shovel' || k === 'slash') assert.ok(!seen.some(q => q.type === 'ouch' || q.type === 'flip'), k);
  }
});

test('a fresh hide is PERFECT and the sword bounces into its owner', () => {
  const { W, e } = duel('slasher', { dx: 26 }); swing(e, 0.5); const seen = until(W, () => e.hp < 3, () => IN({ hide: e.st > 0.35 }));
  assert.ok(seen.some(q => q.type === 'perfect')); assert.ok(e.hp <= 0);
});
test('a long-held hide only blocks', () => {
  const { W, e } = duel('slasher', { dx: 26 }); swing(e, 0.9); const seen = until(W, () => e.hp < 3, () => IN({ hide: true })); assert.ok(seen.some(q => q.type === 'block')); assert.equal(e.hp, 2);
});
test('a kicked shell slides and bowls down whoever is in the way', () => {
  const { W, p, e } = duel('boots', { dx: -20 }); const v = spawn(W, 'slasher', 'R', { x: 290, z: 32, cool: 99, plan: 99, mood: 'taunt' }); swing(e, 0.4);
  const seen = until(W, () => v.hp < 3, () => IN({ hide: e.st > 0.2 && e.state === 'wind' })); assert.ok(seen.some(q => q.type === 'boot') && seen.some(q => q.type === 'bowl')); assert.ok(p.x > 240);
});
test('hiding from the shovel is a mistake; biting his ankle stops him', () => {
  let d = duel('digger', { dx: 24 }); swing(d.e, 0.5); until(d.W, () => d.p.state === 'flip', () => IN({ hide: true }));
  d = duel('digger', { dx: 22 }); swing(d.e, 0.8); let first = true; until(d.W, () => d.e.state === 'hop', () => { const b = first; first = false; return IN({ bite: b }); });
});
test('a flipped turtle rights itself, faster with a wiggle', () => {
  const time = f => { const { W, p } = duel('digger', { dx: 150 }); p.state = 'flip'; p.st = 0; p.waggle = 0; let t = 0; until(W, () => (t += DT) && p.state !== 'flip', f); return t; };
  let i = 0; const lazy = time(() => IN()), keen = time(() => IN({ x: Math.floor(i++ / 6) % 2 ? 1 : -1 })); assert.ok(keen < lazy * 0.6 && lazy < 3);
});
test('a laser ricochets back to the gunner, and hits goons standing in the way', () => {
  let d = duel('gunner', { dx: 140 }); swing(d.e, 0.3); until(d.W, () => d.e.hp < 2, () => { const s = d.W.shots[0]; return IN({ hide: !!s && !s.mine && s.x - d.p.x < 40 }); });
  d = duel('gunner', { dx: 160 }); const fool = spawn(d.W, 'slasher', 'R', { x: 270, z: 32, cool: 99, plan: 99, mood: 'taunt' }); swing(d.e, 0.3); until(d.W, () => fool.hp < 3); assert.equal(d.p.hp, 5);
});
test('a bomb can be eaten', () => {
  const { W, p } = duel('bomber', { dx: 150 }); W.shots.push({ id: 999, kind: 'bomb', x: p.x + 14, z: p.z, h: 0, vh: 0, vx: 0, vz: 0, t: 0, fuse: 2, hit: {} }); let k = 0; const seen = until(W, () => !W.shots.length, () => IN({ bite: k++ === 0 })); assert.ok(seen.some(q => q.type === 'spicy')); assert.ok(!seen.some(q => q.type === 'blast'));
});
test('curiosity: a turtle cannot stay in its shell for ever', () => {
  const { W, p } = duel('slasher', { dx: 150 }); let t = 0; until(W, () => (t += DT) && p.state === 'peek', () => IN({ hide: true })); assert.ok(t > 3 && t < 3.6);
});
test('a turtle you walk up to joins in, and a friend gives a leg-up over the ledge', () => {
  const W = createWorld({ stage: 0 }); W.def = { ...W.def, waves: [], len: 900 }; W.things = [{ id: 901, type: 'ledge', x: 130, z: 32, t: 0, h: 0 }]; const p = W.turtles[0]; p.z = 30; let n = 0;
  until(W, () => n++ > 200, () => IN({ x: 1 })); assert.ok(p.x < 120, 'too high alone'); assert.ok(W.things.some(o => o.type === 'wild'), 'someone wanders by');
  until(W, () => friendsOf(W, p).length === 1, () => IN({ x: -1 }), 900); until(W, () => p.x > 145, () => IN({ x: 1 }), 900);
});
test('friends tucked in beside you slide too when you are kicked', () => {
  const { W, p, e } = duel('boots', { dx: -20 }); W.turtles.push({ ...p, id: 77, player: null, leader: p.id, name: 'PAM', x: p.x - 28, z: p.z + 14 }); swing(e, 0.3); const seen = until(W, () => p.state === 'slide', () => IN({ hide: true })); assert.ok(seen.some(q => q.type === 'scatter')); assert.equal(W.turtles[1].state, 'slide');
});
test('a friend takes over when a turtle has had enough', () => {
  const { W, p } = duel('slasher', { dx: 150 }); W.turtles.push({ ...p, id: 77, player: null, leader: p.id, name: 'PAM', x: 150 }); p.hp = 1; blast(W, p.x, p.z, 30); assert.equal(W.state, 'play'); assert.equal(p.name, 'PAM'); assert.equal(p.hp, 3);
});
test('eating matters: only a turtle that chews can pass the salad', () => {
  const r = play({ stage: 1, seed: 2, friends: true }, [makeBot({ useBite: false })], { max: 200 }); assert.notEqual(r.W.state, 'clear');
});
test('salad blocks the way until it is eaten', () => {
  const W = createWorld({ stage: 1 }); W.def = { ...W.def, waves: [], len: 900 }; W.things = W.things.filter(o => o.type === 'salad').slice(0, 1); W.things[0].x = 120; const p = W.turtles[0]; let n = 0; until(W, () => n++ > 400, () => IN({ x: 1 })); assert.ok(p.x <= 106); let i = 0; until(W, () => p.x > 130, () => IN({ x: 1, bite: i++ % 30 === 0 }), 1200);
});
test('chewing a rope drops something heavy on whoever is underneath', () => {
  const { W, p } = duel('slasher', { dx: 150 }); const v = spawn(W, 'hammerer', 'R', { x: 230, z: 40, cool: 99, plan: 99, mood: 'taunt' }); W.things.push({ id: 5000, type: 'rope', drop: 'piano', x: 215, z: 28, t: 0, h: 0 }); let i = 0; until(W, () => v.hp < 7, () => IN({ bite: i++ % 30 === 0 })); assert.ok(v.hp <= 2);
});
test('turtles are slow on land and quick in water', () => {
  const run = stage => { const W = createWorld({ stage }); W.def = { ...W.def, waves: [], len: 9000 }; W.things = []; const x = W.turtles[0].x; for (let i = 0; i < 300; i++) step(W, [IN({ x: 1 })]); return (W.turtles[0].x - x) / 5; };
  assert.ok(run(0) < 26); assert.ok(run(2) > 100);
});
test('the slime does nothing', () => {
  const { W, e, p } = duel('baron', { dx: 120 }); const before = { hp: p.hp, look: p.look, speed: p.speed }; e.move = 'slime'; swing(e, 0.3); const seen = until(W, () => W.t > 4.2); assert.ok(seen.some(q => q.type === 'slime') && seen.some(q => q.type === 'nothing')); assert.deepEqual({ hp: p.hp, look: p.look, speed: p.speed }, before);
});
test('the opening: words and shots are in order, fit the song, and every shot exists', () => {
  const { words, shots, length } = THEME; for (let i = 1; i < words.length; i++) assert.ok(words[i].t > words[i - 1].t); for (let i = 1; i < shots.length; i++) assert.ok(shots[i][0] > shots[i - 1][0]);
  assert.ok(shots.at(-1)[0] < length); assert.equal(shotAt(0).name, 'storm'); assert.equal(shotAt(41.7).name, 'title'); assert.equal(wordsAt(17).text, 'THE TURTLES WERE FINE.'); assert.equal(wordsAt(43), null);
  const src = readFileSync(new URL('../src/draw/intro.js', import.meta.url), 'utf8'); for (const [, n] of shots) assert.match(src, new RegExp(`sc\\.${n} =`), n);
});

const mockPad = (index, buttons = {}) => ({
  index, id: 'Xbox Wireless Controller', connected: true, axes: [0, 0, 0, 0],
  buttons: Array.from({ length: 16 }, (_, i) => ({ pressed: false, value: 0, ...(buttons[i] || {}) })),
});
test('second Xbox controller with drifting or stuck RT trigger does not jam hide for player 2 (Linda)', () => {
  resetPadGuards();
  const p2Drift = mockPad(1, { 7: { pressed: true, value: 0.08 } });
  assert.equal(readPad(p2Drift).hide, false);
  assert.equal(readPad(mockPad(1, { 0: { pressed: true, value: 1 }, 7: { pressed: true, value: 0.08 } })).hide, true);
  assert.equal(readPad(mockPad(1, { 7: { pressed: true, value: 0.9 } })).hide, true);

  resetPadGuards();
  const W = createWorld({ stage: 0, turtles: ['gary', 'linda'] });
  const p2 = players(W)[1];
  assert.equal(p2.look, 'linda');
  // Stuck/inverted RT at rest on controller 2 must not lock hide true
  const stuckRest = mockPad(1, { 7: { pressed: true, value: 1 } });
  for (let i = 0; i < 10; i++) step(W, [IN(), readPad(stuckRest)]);
  assert.equal(p2.state, 'walk');
  // Pressing A on controller 2 still hides Linda in her shell
  const pressA = mockPad(1, { 0: { pressed: true, value: 1 }, 7: { pressed: true, value: 1 } });
  step(W, [IN(), readPad(pressA)]);
  assert.equal(p2.state, 'hide');
});
