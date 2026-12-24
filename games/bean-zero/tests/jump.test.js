// Jumping, and the power-ups that only a jump can reach.
import test from 'node:test';
import assert from 'node:assert/strict';
import { HoverCar, wrapDelta } from '../src/sim/physics.js';
import { buildTrack } from '../src/sim/tracks.js';
import { Surprises, POWERS, HOP, LAP_EVENTS } from '../src/sim/surprises.js';
import { RaceSim } from '../src/sim/race.js';
import { skilled, tidy } from './drivers.mjs';

const ids = ['city', 'planet', 'space'];

/** Drives through one power-up, taking off `hop` metres before it (or not at all). */
function pass(track, power, hop, speed = 98) {
  const s = new Surprises(track), car = new HoverCar(track), p = s.powers[power.index];
  car.reset(p.s - 130, p.d);
  car.speed = speed;
  let got = null, top = 0;
  for (let i = 0; i < 180; i++) {
    const ahead = wrapDelta(p.s, car.s, track.length);
    car.step(1 / 60, { gas: 1, jump: hop !== null && ahead < hop && ahead > hop - 12 });
    car.d = p.d;
    car._syncWorld();
    top = Math.max(top, car.h);
    got ||= s.power(car, i / 60);
  }
  return { got, top };
}

for (const id of ids) {
  const track = buildTrack(id);
  test(`${id}: power-ups cannot be touched from the road, and can be reached by jumping at the arrows`, () => {
    for (const p of new Surprises(track).powers) {
      const f = track.sampleAt(p.s);
      assert.ok(Math.abs(p.d) < f.width / 2 - 3, `${p.kind} at ${p.s} hangs over the road`);
      assert.equal(pass(track, p, null).got, null, `${p.kind} ${p.index} without a jump`);
      for (const at of [HOP + 12, HOP, HOP - 12]) assert.ok(pass(track, p, at).got, `${p.kind} ${p.index} jumping ${at} m before`);
      for (let s = p.s - HOP - 30; s < p.s + 70; s += 5) { const g = track.sampleAt(s); assert.ok(!g.gap && !g.ramp && g.rails && !(g.fork > 1), `safe to jump at power-up ${p.index}`); }
    }
  });

  test(`${id}: nothing dangerous waits where a power-up jump lands`, () => {
    for (const lap of [2, 3]) {
      const s = new Surprises(track);
      s.setLap(lap);
      for (const p of s.powers) for (const h of s.hazards) {
        if (h.kind === 'gust') continue;
        const after = wrapDelta(h.s, p.s, track.length);
        const clash = after > 10 - h.len / 2 && after < 75 + h.len / 2 && Math.abs((h.kind === 'mover' ? 0 : h.d) - p.d) < 6;
        assert.ok(!clash, `lap ${lap}: ${h.kind} ${h.at} is where power-up ${p.index} lands (${after.toFixed(0)} m on)`);
      }
    }
  });
}

test('a hop is always the same height, whatever else is pressed, and needs a fresh press each time', () => {
  const heights = [{}, { pitch: -1 }, { pitch: 1 }, { steer: 0.2 }].map((extra) => {
    const car = new HoverCar(buildTrack('city'));
    car.reset(30, 0); car.speed = 98;
    let top = 0, hops = 0;
    for (let i = 0; i < 150; i++) { car.step(1 / 60, { gas: 1, jump: true, ...extra }); top = Math.max(top, car.h); hops += car.events.filter((e) => e === 'hop').length; car.events.length = 0; }
    assert.equal(hops, 1, 'holding the button hops once');
    return top;
  });
  for (const h of heights) assert.ok(h > 4 && h < 4.8 && Math.abs(h - heights[0]) < 0.05, `${h}`);
});

test('hopping near a canyon never spoils the leap', () => {
  for (const id of ids) {
    const track = buildTrack(id), lip = track.place('leap', 0);
    for (let early = 0; early <= 110; early += 5) {
      const car = new HoverCar(track);
      car.reset(lip - 150, 0); car.speed = 98;
      let fell = false;
      for (let i = 0; i < 260; i++) { const ahead = wrapDelta(lip, car.s, track.length); car.step(1 / 60, { gas: 1, jump: ahead <= early && ahead > early - 10 }); fell ||= car.events.includes('fall'); car.events.length = 0; }
      assert.ok(!fell, `${id}: hop ${early} m before the edge`);
    }
  }
});

test('a hop clears deep water and wreckage', () => {
  const car = new HoverCar(buildTrack('city')), s = new Surprises(car.track);
  s.setLap(2);
  const h = s.hazards[0];
  car.reset(h.s, h.d); car.h = 3; car.airborne = true;
  s.touch(car, 0, 1 / 60);
  assert.equal(car.aqua, 0);
  car.h = 0;
  s.touch(car, 0, 1 / 60);
  assert.ok(car.aqua > 0);
});

test('a shield stops hits, and Easy leaves the extra hazards out', () => {
  const car = new HoverCar(buildTrack('space'));
  car.speed = 98; car.shieldTimer = 1;
  car.struck(1);
  assert.equal(car.speed, 98);
  assert.equal(car.energy, 100);
  for (const id of ids) for (const lap of [2, 3]) {
    const [easy, full] = [true, false].map((e) => { const s = new Surprises(buildTrack(id), { easy: e }); s.setLap(lap); return s.hazards.length; });
    assert.ok(easy < full && full === LAP_EVENTS[id][lap].hazards.length);
  }
});

test('jumping for power-ups pays off', () => {
  const time = (make) => { const sim = new RaceSim('city', { players: 1, assist: 'racer' }), drive = make(); for (let i = 0; i < 60 * 200 && sim.state !== 'finished'; i++) { sim.step(1 / 60, [drive(sim.cars[0], sim)]); sim.consumeEvents(); } return sim._meta[0].finishTime; };
  assert.ok(time(skilled) < time(tidy) - 3);
  assert.ok(ids.every((id) => POWERS[id].length >= 5 && new Set(POWERS[id].map((p) => p[3])).size === 3));
});
