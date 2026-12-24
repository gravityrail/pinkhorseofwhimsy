import test from 'node:test';
import assert from 'node:assert/strict';

import { TRACKS, buildTrack, SAMPLE_COUNT } from '../src/sim/tracks.js';
import {
  CRUISE_SPEED,
  BOOST_SPEED,
  PAD_SPEED,
  MAX_ENERGY,
  HoverCar,
  collideCars,
  wrapDelta,
} from '../src/sim/physics.js';
import { RACERS, RivalDriver } from '../src/sim/rivals.js';
import { RaceSim } from '../src/sim/race.js';

function autopilotInput(car, track) {
  const fNow = track.sampleAt(car.s);
  const look = 28;
  const fAhead = track.sampleAt(car.s + look);
  const targetD = 0;
  const desiredYaw = Math.atan2(targetD - car.d, look);
  const err = desiredYaw - car.relYaw + fAhead.curvature * 4.5;
  const steer = Math.max(-1, Math.min(1, err * 2.5));
  const drift = Math.abs(fAhead.curvature) > 0.0055 && Math.abs(err) > 0.14;
  return {
    steer,
    gas: 1,
    brake: 0,
    boost: !car.airborne && car.energy > 65 && Math.abs(fAhead.curvature) < 0.003,
    drift,
    airBrakeL: false,
    airBrakeR: false,
    pitch: car.airborne ? 0.75 : 0,
  };
}

test('TRACKS metadata and all 3 track geometries satisfy spline & basis invariants', () => {
  assert.equal(TRACKS.length, 3);
  assert.deepEqual(TRACKS.map((t) => t.id), ['city', 'planet', 'space']);

  for (const desc of TRACKS) {
    assert.equal(desc.laps, 3);
    assert.ok(desc.lengthM >= 3500 && desc.lengthM <= 6500, `${desc.id} lengthM=${desc.lengthM}`);
    const track = buildTrack(desc.id);
    assert.equal(track.sampleCount, SAMPLE_COUNT);
    assert.equal(track.samples.length, SAMPLE_COUNT);
    assert.ok(track.boostPads.length >= 5 && track.boostPads.length <= 8, `${desc.id} boostPads=${track.boostPads.length}`);

    let pitCount = 0;
    let railLessCount = 0;
    let rampCount = 0;
    let gapCount = 0;

    for (let i = 0; i < track.sampleCount; i++) {
      const s = track.samples[i];
      for (const k of ['s', 'x', 'y', 'z', 'tx', 'ty', 'tz', 'nx', 'ny', 'nz', 'bx', 'by', 'bz', 'bank', 'width', 'curvature', 'ramp']) {
        assert.ok(Number.isFinite(s[k]), `${desc.id}[${i}].${k} finite`);
      }
      assert.ok(s.width >= 20, `${desc.id}[${i}] width >= 20`);

      const tLen = Math.hypot(s.tx, s.ty, s.tz);
      const nLen = Math.hypot(s.nx, s.ny, s.nz);
      const bLen = Math.hypot(s.bx, s.by, s.bz);
      assert.ok(Math.abs(tLen - 1) < 1e-5);
      assert.ok(Math.abs(nLen - 1) < 1e-5);
      assert.ok(Math.abs(bLen - 1) < 1e-5);

      const dotTN = s.tx * s.nx + s.ty * s.ny + s.tz * s.nz;
      assert.ok(Math.abs(dotTN) < 1e-5);

      // Right-handed: (t x n) · b == +1
      const cx = s.ty * s.nz - s.tz * s.ny;
      const cy = s.tz * s.nx - s.tx * s.nz;
      const cz = s.tx * s.ny - s.ty * s.nx;
      const handed = cx * s.bx + cy * s.by + cz * s.bz;
      assert.ok(Math.abs(handed - 1) < 1e-5, `${desc.id}[${i}] handedness=${handed}`);

      if (s.pit) pitCount++;
      if (!s.rails) railLessCount++;
      if (s.ramp > 0) rampCount++;
      if (s.gap) gapCount++;
    }

    assert.ok(pitCount * track.ds >= 95, `${desc.id} pit strip >= 95m`);
    if (desc.id === 'city') {
      const jump = track.samples.filter((s) => s.gap).length;
      assert.ok(jump > 0 && railLessCount === jump, 'the city has walls everywhere except its rooftop jump');
    }
    if (desc.id === 'planet') {
      assert.ok(rampCount > 0, 'planet has jump ramp');
      assert.ok(gapCount > 0, 'planet has chasm gap');
    }
    if (desc.id === 'space') {
      assert.ok(railLessCount > 200, 'space has substantial rail-less rainbow sections');
    }

    // Closed-loop continuity
    const sFirst = track.samples[0];
    const sLast = track.samples[SAMPLE_COUNT - 1];
    const seamDist = Math.hypot(sFirst.x - sLast.x, sFirst.y - sLast.y, sFirst.z - sLast.z);
    assert.ok(seamDist < track.ds * 1.5, `${desc.id} seamDist=${seamDist} < ${track.ds * 1.5}`);
    const seamDotT = sFirst.tx * sLast.tx + sFirst.ty * sLast.ty + sFirst.tz * sLast.tz;
    assert.ok(seamDotT > 0.99, `${desc.id} smooth tangent across seam`);

    // No self-intersections between non-adjacent segments
    let minClearance = Infinity;
    for (let i = 0; i < SAMPLE_COUNT; i += 4) {
      const a = track.samples[i];
      for (let j = i + 80; j < SAMPLE_COUNT; j += 4) {
        const ringDiff = Math.min(j - i, SAMPLE_COUNT - (j - i));
        if (ringDiff < 80) continue;
        const b = track.samples[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
        if (d < minClearance) minClearance = d;
      }
    }
    assert.ok(minClearance > 30, `${desc.id} non-adjacent track clearance=${minClearance.toFixed(1)}m > 30m`);

    // sampleAt & projectWorld round-trip
    const testS = track.length * 0.37;
    const f = track.sampleAt(testS);
    const wx = f.x + f.bx * 4.2 + f.nx * 1.5;
    const wy = f.y + f.by * 4.2 + f.ny * 1.5;
    const wz = f.z + f.bz * 4.2 + f.nz * 1.5;
    const projHint = track.projectWorld(wx, wy, wz, testS - 5);
    const projGlobal = track.projectWorld(wx, wy, wz);
    assert.ok(Math.abs(wrapDelta(projHint.s, testS, track.length)) < 0.25);
    assert.ok(Math.abs(projHint.d - 4.2) < 0.15);
    assert.ok(Math.abs(projHint.h - 1.5) < 0.15);
    assert.ok(Math.abs(wrapDelta(projGlobal.s, testS, track.length)) < 0.25);
  }
});

test('HoverCar accelerates to CRUISE_SPEED, boosts to BOOST_SPEED, hits boost pads & recharges in pit', () => {
  const track = buildTrack('city');
  const car = new HoverCar(track, { id: 'bean', slot: 0 });
  car.reset(0, 0);

  // Accelerate on straight
  for (let i = 0; i < 240; i++) {
    car.step(1 / 60, { gas: 1, steer: 0 });
  }
  assert.ok(car.speed >= CRUISE_SPEED * 0.96, `cruise speed=${car.speed}`);
  assert.ok(car.speedKmh >= 1050, `speedKmh=${car.speedKmh}`);

  // Manual boost drains energy and pushes toward BOOST_SPEED
  const energyBefore = car.energy;
  for (let i = 0; i < 60; i++) {
    car.step(1 / 60, { gas: 1, boost: true, steer: 0 });
  }
  assert.ok(car.events.includes('boost'), 'emits boost event');
  assert.ok(car.energy < energyBefore - 15, `energy drained: ${energyBefore} -> ${car.energy}`);
  assert.ok(car.speed > CRUISE_SPEED + 25 && car.speed <= BOOST_SPEED + 1, `boost speed=${car.speed}`);

  // Boost pad surges toward PAD_SPEED
  const pad = track.boostPads[0];
  car.reset(pad.s - 8, pad.d);
  car.speed = 90;
  for (let i = 0; i < 35; i++) {
    car.step(1 / 60, { gas: 1, steer: 0 });
  }
  assert.ok(car.events.includes('pad'), 'emits pad event');
  assert.ok(car.padTimer > 0, 'padTimer active');
  assert.ok(car.speed > BOOST_SPEED * 0.9, `pad speed=${car.speed} heading toward ${PAD_SPEED}`);

  // Pit strip recharges energy
  const pitSample = track.samples.find((s) => s.pit);
  car.reset(pitSample.s, 0);
  car.energy = 30;
  car.speed = 50;
  for (let i = 0; i < 45; i++) {
    car.step(1 / 60, { gas: 1, steer: 0 });
  }
  assert.ok(car.energy > 60 && car.energy <= MAX_ENERGY, `pit recharged energy=${car.energy}`);
  assert.ok(car.events.includes('recharge'), 'emits recharge event');
});

test('HoverCar air-brake drift turns tighter & rail collisions preserve >= 78% forward speed', () => {
  const track = buildTrack('city');
  const carNormal = new HoverCar(track, { id: 'bean', slot: 0 });
  const carDrift = new HoverCar(track, { id: 'bean', slot: 1 });

  carNormal.reset(0, 0);
  carDrift.reset(0, 0);
  carNormal.speed = 95;
  carDrift.speed = 95;

  for (let i = 0; i < 10; i++) {
    carNormal.step(1 / 60, { gas: 1, steer: 1, drift: false });
    carDrift.step(1 / 60, { gas: 1, steer: 1, drift: true, airBrakeR: true });
  }
  assert.ok(carDrift.relYaw > carNormal.relYaw * 1.25, `drift yaw ${carDrift.relYaw} > normal ${carNormal.relYaw}`);
  assert.ok(carDrift.d > carNormal.d, `drift lateral ${carDrift.d} > normal ${carNormal.d}`);

  // Slam into right rail at speed
  const carRail = new HoverCar(track, { id: 'bean', slot: 0 });
  carRail.reset(10, 12);
  carRail.speed = 110;
  carRail.relYaw = 0.38;
  const speedBefore = carRail.speed;
  for (let i = 0; i < 20; i++) {
    carRail.step(1 / 60, { gas: 1, steer: 0.5 });
  }
  assert.ok(carRail.events.includes('scrape'), 'emits scrape event');
  assert.ok(carRail.speed >= speedBefore * 0.78, `preserved >=78% speed: ${carRail.speed} vs ${speedBefore * 0.78}`);
  assert.ok(Number.isFinite(carRail.x) && Number.isFinite(carRail.d));
});

test('Planet jump ramp launches airborne hover-car, pitch controls glide, and gap/rail-less falloff respawns cleanly', () => {
  const planet = buildTrack('planet');
  const rampSample = planet.samples.find((s) => s.ramp > 0);
  assert.ok(rampSample);

  const carGlide = new HoverCar(planet, { id: 'bean', slot: 0 });
  const carDive = new HoverCar(planet, { id: 'bean', slot: 1 });
  carGlide.reset(rampSample.s - 10, 0);
  carDive.reset(rampSample.s - 10, 0);
  carGlide.speed = 120;
  carDive.speed = 120;

  let glidePeakH = 0;
  let divePeakH = 0;
  for (let i = 0; i < 185; i++) {
    carGlide.step(1 / 60, { gas: 1, pitch: 1, steer: autopilotInput(carGlide, planet).steer });
    carDive.step(1 / 60, { gas: 1, pitch: -1, steer: autopilotInput(carDive, planet).steer });
    glidePeakH = Math.max(glidePeakH, carGlide.h);
    divePeakH = Math.max(divePeakH, carDive.h);
  }
  assert.ok(carGlide.events.includes('jump'), 'emits jump');
  assert.ok(carGlide.events.includes('land'), 'lands safely across chasm');
  assert.ok(glidePeakH > divePeakH + 1.5, `glide peak ${glidePeakH} > dive peak ${divePeakH}`);

  // Falling into planet chasm gap triggers respawn cleanly
  const gapSample = planet.samples.find((s) => s.gap);
  assert.ok(gapSample);
  const carGapFall = new HoverCar(planet, { id: 'bean', slot: 0 });
  carGapFall.reset(gapSample.s, 0);
  carGapFall.speed = 5;
  for (let i = 0; i < 80; i++) {
    carGapFall.step(1 / 60, { gas: 0, steer: 0 });
  }
  assert.ok(carGapFall.events.includes('respawn'), 'respawns cleanly after falling into gap');

  // Space rail-less fall-off triggers drop and respawn
  const space = buildTrack('space');
  const openSample = space.samples.find((s) => !s.rails);
  assert.ok(openSample);
  const carFall = new HoverCar(space, { id: 'bean', slot: 0 });
  carFall.reset(openSample.s, openSample.width * 0.5 + 3);
  carFall.speed = 60;
  for (let i = 0; i < 70; i++) {
    carFall.step(1 / 60, { gas: 1, steer: 1 });
    if (carFall.events.includes('respawn')) break;
  }
  assert.ok(carFall.events.includes('respawn'), 'respawns cleanly after rail-less falloff');
  assert.ok(Math.abs(carFall.d) < 1, 'respawned at track centerline');
  assert.ok(carFall.invulnTimer > 0, 'invulnerable after respawn');
});

test('Energy depletion triggers crash & recovery, and collideCars separates cars cleanly', () => {
  const track = buildTrack('city');
  const car = new HoverCar(track, { id: 'bean', slot: 0 });
  car.reset(20, 0);
  car.speed = 100;
  car.energy = 0;

  car.step(1 / 60, { gas: 1 });
  assert.ok(car.events.includes('crash'), 'emits crash at 0 energy');
  assert.ok(car.respawnTimer > 1.0);

  for (let i = 0; i < 100; i++) {
    car.step(1 / 60, { gas: 1 });
  }
  assert.ok(car.events.includes('respawn'), 'recovers after crash');
  assert.ok(car.energy >= 50);

  // Car collision test
  const c1 = new HoverCar(track, { id: 'bean', slot: 0 });
  const c2 = new HoverCar(track, { id: 'tiger', slot: 1 });
  c1.reset(50, -0.4);
  c2.reset(50, 0.4);
  c1.speed = 100;
  c2.speed = 100;
  collideCars([c1, c2]);
  assert.ok(Math.abs(c2.d - c1.d) > 1.2, 'separated laterally');
  assert.ok(c1.events.includes('bump') && c2.events.includes('bump'));
});

test('RaceSim completes full 3-lap races on all 3 tracks (city, planet, space) and blocks reverse-lap cheating', () => {
  for (const trackDesc of TRACKS) {
    const sim = new RaceSim(trackDesc.id, { players: 1, rivalCount: 9, laps: 3 });
    assert.equal(sim.state, 'countdown');
    assert.equal(sim.cars.length, 10);

    const seenEvents = new Set();
    const seenLaps = new Set([1]);
    let steps = 0;
    const maxSteps = 60 * 260; // up to 260s sim time

    while (sim.state !== 'finished' && steps < maxSteps) {
      const playerInput = autopilotInput(sim.cars[0], sim.track);
      sim.step(1 / 60, [playerInput]);
      for (const ev of sim.consumeEvents()) {
        seenEvents.add(ev.type);
      }
      const snap = sim.getSnapshot();
      seenLaps.add(snap.cars[0].lap);
      steps++;
    }

    const finalSnap = sim.getSnapshot();
    assert.equal(finalSnap.state, 'finished', `${trackDesc.id} finished within ${steps / 60}s`);
    assert.ok(seenEvents.has('count3') && seenEvents.has('count2') && seenEvents.has('count1') && seenEvents.has('go'), `${trackDesc.id} countdown events`);
    assert.ok(seenEvents.has('lap'), `${trackDesc.id} lap event`);
    assert.ok(seenEvents.has('finallap'), `${trackDesc.id} finallap event`);
    assert.ok(seenEvents.has('finish'), `${trackDesc.id} finish event`);
    assert.deepEqual([...seenLaps].sort((a, b) => a - b), [1, 2, 3], `${trackDesc.id} progressed laps 1->2->3`);
    assert.equal(finalSnap.cars[0].finished, true);
    assert.ok(finalSnap.cars[0].bestLap > 10 && finalSnap.cars[0].bestLap < 75, `${trackDesc.id} realistic bestLap=${finalSnap.cars[0].bestLap}`);

    // Verify all rivals stayed healthy (finite positions, progressing)
    for (const c of finalSnap.cars) {
      assert.ok(Number.isFinite(c.x) && Number.isFinite(c.y) && Number.isFinite(c.z));
      assert.ok(c.routeProgress > sim.track.length * 1.5, `${trackDesc.id} car ${c.id} progressed (${c.routeProgress.toFixed(0)}m)`);
    }

    // Verify snapshot JSON serializability
    const roundTrip = JSON.parse(JSON.stringify(finalSnap));
    assert.equal(roundTrip.cars.length, 10);
    assert.equal(roundTrip.cars[0].playerIndex, 0);
    assert.equal(roundTrip.cars[1].playerIndex, -1);
  }

  // Reverse-lap exploit prevention check
  const revSim = new RaceSim('city', { players: 1, rivalCount: 0, laps: 3 });
  for (let i = 0; i < 190; i++) revSim.step(1 / 60, [{ gas: 1 }]);
  assert.equal(revSim.state, 'racing');
  const car = revSim.cars[0];
  car.reset(10, 0);
  revSim._meta[0].prevS = 10;
  revSim._meta[0].routeProgress = 10;

  // Drive backward across s = 0
  for (let i = 0; i < 90; i++) {
    revSim.step(1 / 60, [{ gas: 0, brake: 1, steer: 0 }]);
  }
  const snapBack = revSim.getSnapshot();
  assert.equal(snapBack.cars[0].lap, 1, 'reversing across start line must not increment lap');
  assert.equal(snapBack.cars[0].wrongWay, true, 'wrongWay flagged when reversing');
});

test('RaceSim supports 2-player split-screen mode cleanly', () => {
  const sim = new RaceSim('space', { players: 2, laps: 3 });
  const snap = sim.getSnapshot();
  assert.equal(snap.cars.length, 10);
  assert.equal(snap.cars[0].isPlayer, true);
  assert.equal(snap.cars[0].playerIndex, 0);
  assert.equal(snap.cars[1].isPlayer, true);
  assert.equal(snap.cars[1].playerIndex, 1);
  assert.equal(snap.cars[2].isPlayer, false);
  assert.equal(snap.cars[2].playerIndex, -1);
});
