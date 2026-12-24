import test from 'node:test';
import assert from 'node:assert/strict';
import { RaceSim } from '../src/sim/race.js';
import { buildTrack, laneCentre } from '../src/sim/tracks.js';
import { LAP_EVENTS, BONES, Surprises, hazardAt, WARN } from '../src/sim/surprises.js';

const IDS = ['city', 'planet', 'space'];
const clamp1 = (v) => Math.max(-1, Math.min(1, v));

test('every track has its own event on laps 2 and 3, and no two are the same', () => {
  const ids = IDS.flatMap((t) => [LAP_EVENTS[t][2].id, LAP_EVENTS[t][3].id]);
  assert.equal(new Set(ids).size, 6);
});

for (const id of IDS) {
  test(`${id}: there is always room to pass every hazard, and none sits on a jump`, () => {
    const track = buildTrack(id);
    for (const lap of [2, 3]) {
      const s = new Surprises(track);
      s.setLap(lap);
      for (const h of s.hazards) {
        for (let at = h.s - h.len / 2; at <= h.s + h.len / 2; at += 3) {
          const f = track.sampleAt(at);
          assert.ok(!f.gap && !f.ramp, `${id} lap ${lap} hazard ${h.index} is on open road`);
          if (h.kind === 'gust') continue;
          const edge = f.width / 2 - 1.3;
          for (let t = 0; t < 12; t += 0.1) {
            const now = hazardAt(h, t);
            const widest = Math.max(now.d - now.half + edge, edge - (now.d + now.half));
            assert.ok(widest >= 5, `${id} lap ${lap} hazard ${h.index} leaves ${widest.toFixed(1)}m`);
          }
        }
      }
    }
  });

  test(`${id}: golden bones are reachable and off the middle of the road`, () => {
    const track = buildTrack(id);
    for (const b of BONES[id]) {
      const f = track.sampleAt(track.place(b.at, b.k));
      assert.ok(Math.abs(b.d) < f.width / 2 - 1.3, 'inside the walls');
      assert.ok(Math.abs(b.d) > 8 || b.h > 0, 'needs a detour or a jump');
    }
  });

  test(`${id}: both events start, and a player who watches the road is rarely hit`, () => {
    const sim = new RaceSim(id, { players: 1, assist: 'racer' });
    const began = [];
    let hits = 0;
    for (let i = 0; i < 60 * 260 && sim.state !== 'finished'; i++) {
      const c = sim.cars[0];
      const lane = laneCentre(c.track.sampleAt(c.s + 25), c.d) || sim.surprises.dodge(c, 0, sim.raceTime);
      sim.step(1 / 60, [{ gas: 1, steer: clamp1(-((c.d - lane) * 0.05 + c.relYaw * 2.5) + c.track.sampleAt(c.s + 25).curvature * 60) }]);
      for (const e of sim.consumeEvents()) {
        if (e.type === 'surprise') began.push(e.id);
        if (e.type === 'struck' && e.carIndex === 0) hits++;
      }
    }
    assert.equal(sim.state, 'finished');
    assert.deepEqual(began, [LAP_EVENTS[id][2].id, LAP_EVENTS[id][3].id]);
    assert.ok(hits <= 1, `hit ${hits} times`);
  });
}

test('strikes always give their full warning first', () => {
  for (const id of IDS) for (const lap of [2, 3]) for (const h of LAP_EVENTS[id][lap].hazards) {
    if (h.kind !== 'strike') continue;
    let warned = 0;
    for (let t = 0; t < h.period * 3; t += 0.01) {
      const now = hazardAt(h, t);
      if (now.active) { if (t > h.period) assert.ok(warned >= WARN - 0.05, `warned ${warned}`); }
      else warned = now.warn > 0 ? warned + 0.01 : 0;
    }
  }
});
