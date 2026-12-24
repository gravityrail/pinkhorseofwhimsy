// Fixed-step Race Simulation coordinator, lap/place tracking, and snapshot/event API.
// Zero external dependencies (no Three.js imports) — runnable directly in Node.

import { buildTrack } from './tracks.js';
import { HoverCar, collideCars, wrapDelta } from './physics.js';
import { RACERS, RivalDriver } from './rivals.js';
import { Surprises } from './surprises.js';
import { ASSISTS, assistInput } from './assist.js';

export const FIXED_DT = 1 / 60;

export class RaceSim {
  constructor(trackId = 'city', opts = {}) {
    const players = Math.max(0, Math.min(2, opts.players ?? 1));
    const defaultRivals = players === 2 ? 8 : 9;
    const rivalCount = Math.max(0, opts.rivalCount ?? defaultRivals);

    this.trackId = trackId;
    this.track = buildTrack(trackId);
    this.laps = Math.max(1, opts.laps ?? this.track.laps ?? 3);
    this.players = players;
    // Each player has their own help level, so a grown-up and a child can share one race.
    const levels = Array.isArray(opts.assist) ? opts.assist : [opts.assist, opts.assist];
    this.assists = [0, 1].map((p) => ASSISTS[levels[p]] || ASSISTS.racer);
    this.rivalPace = Math.min(...this.assists.slice(0, Math.max(1, players)).map((a) => a.rivalPace));

    this.spread = Math.max(...this.assists.slice(0, Math.max(1, players)).map((a) => a.spread));
    this.rivalsJump = this.assists.slice(0, Math.max(1, players)).every((a) => a.rivalsJump);
    this.surprises = new Surprises(this.track, { easy: !this.rivalsJump });
    this.demo = Boolean(opts.demo); // everyone drives themselves, for the opening film

    this.state = 'countdown'; // 'countdown' | 'racing' | 'finished'
    this.countdownTimer = 3.0;
    this.raceTime = 0;

    this._accum = 0;
    this._events = [];
    this._countMarks = { 3: false, 2: false, 1: false, 0: false };

    const totalCars = players + rivalCount;
    this.cars = [];
    this._meta = [];
    this._drivers = [];

    // Build grid slots: players start near back of pack (slots totalCars - players .. totalCars - 1)
    // Staggered two-wide formation behind start/finish line s = 0
    for (let i = 0; i < totalCars; i++) {
      const isPlayer = i < players;
      const playerIndex = isPlayer ? i : -1;

      let racerDef;
      if (isPlayer) {
        racerDef = i === 0
          ? RACERS[0] // Little Bean
          : { ...RACERS[2], id: 'pinky-p2', name: 'Pinky (P2)' };
      } else {
        const rivalIdx = i - players;
        // Everyone nobody is playing as
        const pool = RACERS.filter((r) => r.id !== 'bean' && !(players > 1 && r.id === 'pinky'));
        racerDef = pool[rivalIdx % pool.length];
      }

      // Grid slot: rivals ahead, players at back of grid
      const gridSlot = isPlayer
        ? (totalCars - players + i)
        : (i - players);

      const row = Math.floor(gridSlot / 2);
      const col = gridSlot % 2;
      const backDist = 14 + row * 10;
      const startS = this.track.length - backDist;
      const startD = col === 0 ? -4.2 : 4.2;

      const car = new HoverCar(this.track, {
        id: racerDef.id,
        slot: gridSlot,
        wallHurt: isPlayer ? this.assists[playerIndex].wall : 1,
      });
      car.reset(startS, startD);

      this.cars.push(car);
      this._meta.push({
        index: i,
        id: racerDef.id,
        name: racerDef.name,
        isPlayer,
        playerIndex,
        lap: 1,
        highestLap: 1,
        place: gridSlot + 1,
        finished: false,
        finishTime: null,
        bestLap: null,
        lapStartTime: 0,
        wrongWay: false,
        routeProgress: -backDist,
        prevS: car.s,
      });

      this._drivers.push(isPlayer ? null : new RivalDriver(car, racerDef, { index: i }));
    }

    this._updatePlaces();
  }

  /** Starts a demo with the whole pack already flying along one stretch, `hero` out in front. */
  stage(section, hero = 'bean') {
    this.state = 'racing';
    this.countdownTimer = 0;
    const at = this.track.place(section, 0.05), order = this._meta.map((m) => m.index).sort((a, b) => (this._meta[b].id === hero) - (this._meta[a].id === hero));
    order.forEach((index, i) => {
      const car = this.cars[index], meta = this._meta[index];
      car.reset(at - i * 11, [0, -5, 5][i % 3]);
      car.speed = 92;
      meta.prevS = car.s;
      meta.routeProgress = car.s;
    });
  }

  _pushEvent(type, carIndex = -1, extra = undefined) {
    this._events.push(extra ? { type, carIndex, ...extra } : { type, carIndex });
  }

  step(dt, playerInputs = []) {
    if (!(dt > 0)) return;
    this._accum += dt;

    while (this._accum + 1e-9 >= FIXED_DT) {
      this._accum -= FIXED_DT;
      this._stepFixed(FIXED_DT, playerInputs);
    }
  }

  _stepFixed(dt, playerInputs) {
    if (this.state === 'countdown') {
      if (!this._countMarks[3]) {
        this._countMarks[3] = true;
        this._pushEvent('count3', -1);
      }
      this.countdownTimer = Math.max(0, this.countdownTimer - dt);
      if (!this._countMarks[2] && this.countdownTimer <= 2.0) {
        this._countMarks[2] = true;
        this._pushEvent('count2', -1);
      }
      if (!this._countMarks[1] && this.countdownTimer <= 1.0) {
        this._countMarks[1] = true;
        this._pushEvent('count1', -1);
      }
      if (this.countdownTimer <= 0 && !this._countMarks[0]) {
        this._countMarks[0] = true;
        this.state = 'racing';
        this._pushEvent('go', -1);
      }
      return;
    }

    this.raceTime += dt;

    // Compute lead human player progress for gentle AI rubber-banding
    let leadPlayerProgress = null;
    for (let i = 0; i < this._meta.length; i++) {
      const m = this._meta[i];
      if (m.isPlayer) {
        if (leadPlayerProgress === null || m.routeProgress > leadPlayerProgress) {
          leadPlayerProgress = m.routeProgress;
        }
      }
    }

    // Step each HoverCar
    for (let i = 0; i < this.cars.length; i++) {
      const car = this.cars[i];
      const meta = this._meta[i];
      let input;

      if (meta.isPlayer && this.state === 'racing' && !meta.finished && !this.demo) {
        input = assistInput(car, playerInputs[meta.playerIndex] || {}, this.assists[meta.playerIndex]);
      } else if (meta.isPlayer) {
        // After player finishes, gentle autopilot keeps craft gliding smoothly
        const driver = this._drivers[i] || (this._drivers[i] = new RivalDriver(car, RACERS[0], { index: i }));
        input = driver.update(dt, { cars: this.cars, leadPlayerProgress: null, myProgress: meta.routeProgress, track: this.track });
        input.boost = false;
      } else {
        input = this._drivers[i].update(dt, {
          cars: this.cars,
          leadPlayerProgress,
          pace: this.rivalPace,
          spread: this.spread,
          power: this.rivalsJump ? (c) => this.surprises.nextPower(c, this.raceTime) : null,
          dodge: (c, d) => this.surprises.dodge(c, d, this.raceTime),
          myProgress: meta.routeProgress,
          track: this.track,
        });
      }

      meta.prevS = car.s;
      car.gravity = this.surprises.gravity;
      car.step(dt, input);
      this.surprises.touch(car, this.raceTime, dt);
      const bone = meta.isPlayer && !meta.finished ? this.surprises.collect(car, meta.playerIndex) : null;
      if (bone) this._pushEvent('bone', i, { bone: bone.index });
      const power = !meta.finished && this.surprises.power(car, this.raceTime);
      if (power) this._pushEvent('power', i, { kind: power.kind });

      // Drain per-car physics events tagged with carIndex
      if (car.events.length > 0) {
        for (let e = 0; e < car.events.length; e++) {
          this._pushEvent(car.events[e], i);
        }
        car.events.length = 0;
      }
    }

    // Car-to-car collisions
    collideCars(this.cars);
    for (let i = 0; i < this.cars.length; i++) {
      const car = this.cars[i];
      if (car.events.length > 0) {
        for (let e = 0; e < car.events.length; e++) {
          this._pushEvent(car.events[e], i);
        }
        car.events.length = 0;
      }
    }

    // Update monotonic routeProgress, lap crossings, and wrongWay
    const trackLen = this.track.length;
    for (let i = 0; i < this.cars.length; i++) {
      const car = this.cars[i];
      const meta = this._meta[i];

      const ds = wrapDelta(car.s, meta.prevS, trackLen);
      meta.routeProgress += ds;
      meta.wrongWay = !meta.finished && this.state === 'racing' && (Math.abs(car.relYaw) > 1.35 || car.speed < -3);

      // Monotonic lap check — prevents reverse-lap cheating
      while (!meta.finished && meta.routeProgress >= meta.highestLap * trackLen) {
        const lapTime = this.raceTime - meta.lapStartTime;
        if (lapTime > 1) {
          meta.bestLap = meta.bestLap === null ? lapTime : Math.min(meta.bestLap, lapTime);
        }
        meta.lapStartTime = this.raceTime;

        if (meta.highestLap >= this.laps) {
          meta.finished = true;
          meta.finishTime = this.raceTime;
          break;
        } else {
          meta.highestLap += 1;
          meta.lap = meta.highestLap;
          this._pushEvent('lap', i, { lap: meta.lap });
          if (meta.lap === this.laps && meta.isPlayer) {
            this._pushEvent('finallap', i, { lap: meta.lap });
          }
        }
      }
    }

    this._updatePlaces();

    const people = this._meta.filter((m) => m.isPlayer);
    const began = this.surprises.setLap(Math.max(...(people.length ? people : this._meta).map((m) => m.lap)));
    if (began) this._pushEvent('surprise', -1, { id: began.id, title: began.title, line: began.line });

    // Emit finish events once places are updated
    for (let i = 0; i < this._meta.length; i++) {
      const meta = this._meta[i];
      if (meta.finished && !meta._finishEmitted) {
        meta._finishEmitted = true;
        this._pushEvent('finish', i, { place: meta.place });
      }
    }

    // Transition race state to 'finished' once all human players finish
    if (this.state === 'racing') {
      let allPlayersFinished = true;
      let hasPlayers = false;
      for (let i = 0; i < this._meta.length; i++) {
        if (this._meta[i].isPlayer) {
          hasPlayers = true;
          if (!this._meta[i].finished) {
            allPlayersFinished = false;
            break;
          }
        }
      }
      if ((hasPlayers && allPlayersFinished) || (!hasPlayers && this._meta[0]?.finished)) {
        this.state = 'finished';
      }
    }
  }

  _updatePlaces() {
    const order = this._meta.slice().sort((a, b) => {
      if (a.finished && b.finished) {
        return a.finishTime - b.finishTime;
      }
      if (a.finished !== b.finished) {
        return a.finished ? -1 : 1;
      }
      return b.routeProgress - a.routeProgress;
    });
    for (let rank = 0; rank < order.length; rank++) {
      order[rank].place = rank + 1;
    }
  }

  consumeEvents() {
    if (this._events.length === 0) return [];
    const out = this._events.slice();
    this._events.length = 0;
    return out;
  }

  getSnapshot() {
    return {
      trackId: this.trackId,
      state: this.state,
      countdownTimer: this.countdownTimer,
      raceTime: this.raceTime,
      laps: this.laps,
      surprises: this.surprises.snapshot(this.raceTime),
      cars: this.cars.map((car, i) => {
        const m = this._meta[i];
        return {
          index: m.index,
          id: m.id,
          name: m.name,
          isPlayer: m.isPlayer,
          playerIndex: m.playerIndex,
          s: car.s,
          d: car.d,
          h: car.h,
          x: car.x,
          y: car.y,
          z: car.z,
          tx: car.tx,
          ty: car.ty,
          tz: car.tz,
          nx: car.nx,
          ny: car.ny,
          nz: car.nz,
          bx: car.bx,
          by: car.by,
          bz: car.bz,
          relYaw: car.relYaw,
          pitch: car.pitch,
          roll: car.roll,
          steer: car.steer,
          speed: car.speed,
          speedKmh: car.speedKmh,
          energy: car.energy,
          boosting: Boolean(car._boosting || car.boostTimer > 0),
          padBoost: car.padTimer > 0,
          recharging: car.recharging,
          airborne: car.airborne,
          driftDir: car.driftDir,
          airBrake: car.airBrake,
          scraping: car.scrapeTimer > 0,
          respawning: car.respawnTimer > 0,
          invuln: car.invulnTimer > 0,
          shield: car.shieldTimer,
          aqua: car.aqua > 0 && !car.airborne,
          hopping: car.hopping,
          lap: m.lap,
          place: m.place,
          finished: m.finished,
          finishTime: m.finishTime,
          bestLap: m.bestLap,
          wrongWay: m.wrongWay,
          routeProgress: m.routeProgress,
        };
      }),
    };
  }
}
