// Simulated drivers prove that everyone can finish, and that skill still pays.
import test from 'node:test';
import assert from 'node:assert/strict';
import { RaceSim } from '../src/sim/race.js';
import { HoverCar } from '../src/sim/physics.js';
import { buildTrack, laneCentre } from '../src/sim/tracks.js';

const clamp1 = (v) => Math.max(-1, Math.min(1, v));

/** Full left or full right, a third of a second late. */
function clumsy() {
  const late = [];
  return (c) => {
    const e = -(c.d * 0.08 + c.relYaw * 2);
    late.push(e > 0.12 ? 1 : e < -0.12 ? -1 : 0);
    return { gas: 1, steer: late.length > 21 ? late.shift() : 0 };
  };
}
const tidy = () => (c) => ({
  gas: 1,
  boost: c.energy > 40,
  steer: clamp1(-((c.d - laneCentre(c.track.sampleAt(c.s + 25), c.d)) * 0.05 + c.relYaw * 2.5) + c.track.sampleAt(c.s + 25).curvature * 60),
});

function race(track, assist, driver, players = 1) {
  const sim = new RaceSim(track, { players, assist });
  const drivers = Array.from({ length: players }, driver);
  const counts = {};
  for (let i = 0; i < 60 * 330 && sim.state !== 'finished'; i++) {
    sim.step(1 / 60, drivers.map((d, p) => d(sim.cars[p])));
    for (const e of sim.consumeEvents()) if (e.carIndex === 0) counts[e.type] = (counts[e.type] || 0) + 1;
  }
  return { done: sim.state === 'finished', time: sim._meta[0].finishTime, place: sim._meta[0].place, restarts: counts.respawn || 0 };
}

for (const track of ['city', 'planet', 'space']) {
  test(`${track}: clumsy drivers finish on every level, and Easy keeps them racing`, () => {
    for (const level of ['cruise', 'racer', 'ace']) assert.ok(race(track, level, clumsy).done, `${level} finishes`);
    const easy = race(track, 'cruise', clumsy);
    assert.ok(easy.restarts <= 2, `few restarts on Easy, got ${easy.restarts}`);
    assert.ok(easy.time < 200, `finishes in reasonable time, got ${easy.time}`);
  });

  test(`${track}: Easy finishes with no steering at all`, () => {
    assert.ok(race(track, 'cruise', () => () => ({})).done);
  });

  test(`${track}: good driving beats clumsy driving`, () => {
    assert.ok(race(track, 'racer', tidy).time < race(track, 'racer', clumsy).time);
  });

  test(`${track}: two clumsy players both finish`, () => {
    assert.ok(race(track, 'racer', clumsy, 2).done);
  });
}

test('a missed canyon jump puts the car on solid road beyond the canyon', () => {
  const track = buildTrack('planet');
  const gap = track.samples.find((s) => s.gap);
  const car = new HoverCar(track);
  car.reset(gap.s - 6, 0);
  car.speed = 20;
  for (let i = 0; i < 400 && !car.events.includes('respawn'); i++) car.step(1 / 60, { gas: 0.2 });
  assert.ok(car.events.includes('respawn'));
  const here = track.sampleAt(car.s);
  assert.ok(!here.gap && here.rails && car.s > gap.s, 'past the gap');
});

test('sliding along a wall never empties the shield in one slide', () => {
  const car = new HoverCar(buildTrack('city'));
  car.reset(10, 12);
  car.speed = 98;
  for (let i = 0; i < 60; i++) car.step(1 / 60, { gas: 1, steer: 1 });
  assert.ok(car.energy > 50, `energy ${car.energy}`);
});

test('with two players, being a second behind the other costs a few places, not all of them', () => {
  for (const track of ['city', 'planet', 'space']) {
    const sim = new RaceSim(track, { players: 2, assist: 'racer' }), a = tidy(), b = tidy();
    const places = [];
    for (let i = 0; i < 60 * 330 && sim.state !== 'finished'; i++) {
      sim.step(1 / 60, [a(sim.cars[0]), { ...b(sim.cars[1]), boost: false }]);
      sim.consumeEvents();
      const [lead, back] = sim._meta, gap = lead.routeProgress - back.routeProgress;
      if (sim.raceTime > 40 && gap > 60 && gap < 130) places.push(back.place);
    }
    if (places.length > 60) assert.ok(places.reduce((x, y) => x + y) / places.length < 7.5, `${track}: average place ${places.reduce((x, y) => x + y) / places.length}`);
  }
});
