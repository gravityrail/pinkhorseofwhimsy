// Pure anti-gravity hover-car physics simulation.
// Zero external dependencies (no Three.js imports) — runnable directly in Node.

export const CRUISE_SPEED = 98;  // ~1060 km/h crisp F-Zero cruise
export const BOOST_SPEED = 128;  // ~1380 km/h controllable +30% boost surge
export const PAD_SPEED = 140;    // ~1510 km/h boost-pad rush
export const SPEED_TO_KMH = 10.8;
export const MAX_ENERGY = 100;
export const JUMP_SPEED = 16; // a hop peaks about 4.4 m up and lasts about 1.1 s

import { branchLift } from './tracks.js';

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function wrapS(s, length) {
  const m = s % length;
  return m < 0 ? m + length : m;
}

export function wrapDelta(toS, fromS, length) {
  let d = (toS - fromS) % length;
  if (d > length * 0.5) d -= length;
  if (d < -length * 0.5) d += length;
  return d;
}

export class HoverCar {
  constructor(track, opts = { id: 'bean', slot: 0 }) {
    this.track = track;
    this.id = opts.id || 'bean';
    this.slot = opts.slot || 0;
    this.gravity = 1; // lap events can weaken it
    this.wallHurt = opts.wallHurt ?? 1; // how much of each wall hit's damage lands (gentler on easier levels)
    this.events = [];
    this.reset(0, 0);
  }

  reset(s = 0, d = 0) {
    const f = this.track.sampleAt(s);
    this.s = f.s;
    this.d = d;
    this.h = 0;

    this.tx = f.tx; this.ty = f.ty; this.tz = f.tz;
    this.nx = f.nx; this.ny = f.ny; this.nz = f.nz;
    this.bx = f.bx; this.by = f.by; this.bz = f.bz;

    this.x = f.x + f.bx * d;
    this.y = f.y + f.by * d;
    this.z = f.z + f.bz * d;

    this.vx = 0;
    this.vy = 0;
    this.vz = 0;

    this.relYaw = 0;
    this.yaw = Math.atan2(f.tx, -f.tz);
    this.speed = 0;
    this.speedKmh = 0;
    this.latVel = 0;
    this.pitch = 0;
    this.roll = 0;
    this.steer = 0;

    this.airborne = false;
    this.airTime = 0;
    this.energy = MAX_ENERGY;

    this.boostTimer = 0;
    this.padTimer = 0;
    this.driftDir = 0;
    this.airBrake = 0;
    this.recharging = false;
    this.respawnTimer = 0;
    this.invulnTimer = 0;
    this.scrapeTimer = 0;
    this.events = [];

    this._vh = 0;
    this._boosting = false;
    this._crashing = false;
    this._falling = false;
    this._lastSafeS = f.s;
    this._fellInGap = false;
    this._wallCooldown = 0;
    this._sinceHurt = 9;
    this._padCooldown = 0;
    this._rechargeSoundCooldown = 0;
    this._bumpCooldown = 0;
    this._rampPower = 0;
    this.hopping = false; // in the air because the driver jumped, not because of a ramp
    this.shieldTimer = 0; // the bubble from a shield power-up
    this._jumpHeld = false;
    this._jumpWanted = 0;
    this._jumpWait = 0;
    this.aqua = 0; // seconds left of skating on water
  }

  step(dt, input = {}) {
    if (!(dt > 0)) return;

    const steerIn = clamp(Number(input.steer) || 0, -1, 1);
    const gasIn = clamp(Number(input.gas) || 0, 0, 1);
    const brakeIn = clamp(Number(input.brake) || 0, 0, 1);
    const boostIn = Boolean(input.boost);
    const airBrakeL = Boolean(input.airBrakeL);
    const airBrakeR = Boolean(input.airBrakeR);
    const driftIn = Boolean(input.drift) || airBrakeL || airBrakeR;
    const pitchIn = clamp(Number(input.pitch) || 0, -1, 1);
    // Pressing jump a moment before landing still counts, so a second hop never feels ignored.
    this._jumpWanted = Boolean(input.jump) && !this._jumpHeld ? 0.16 : Math.max(0, this._jumpWanted - dt);
    this._jumpHeld = Boolean(input.jump);
    this._jumpWait = Math.max(0, this._jumpWait - dt);
    this.shieldTimer = Math.max(0, this.shieldTimer - dt);

    this.steer = steerIn;
    this.airBrake = (airBrakeR ? 1 : 0) - (airBrakeL ? 1 : 0);
    this.driftDir = driftIn
      ? (Math.abs(steerIn) > 0.12 ? Math.sign(steerIn) : this.airBrake)
      : 0;

    this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    this.scrapeTimer = Math.max(0, this.scrapeTimer - dt);
    this._padCooldown = Math.max(0, this._padCooldown - dt);
    this._rechargeSoundCooldown = Math.max(0, this._rechargeSoundCooldown - dt);
    this._bumpCooldown = Math.max(0, this._bumpCooldown - dt);
    this._wallCooldown = Math.max(0, this._wallCooldown - dt);
    this._sinceHurt += dt;
    this.recharging = false;

    const track = this.track;

    // Handle active crash or fall-off respawn countdown
    if (this.respawnTimer > 0) {
      this.respawnTimer = Math.max(0, this.respawnTimer - dt);
      this._boosting = false;
      this.hopping = false;
      this.boostTimer = 0;
      this.padTimer = 0;

      if (this._crashing) {
        this.speed *= Math.exp(-3.2 * dt);
        this.s = wrapS(this.s + this.speed * Math.cos(this.relYaw) * dt, track.length);
        this.roll += 7.5 * dt;
      } else if (this._falling) {
        this._vh -= 42 * dt;
        this.h += this._vh * dt;
        this.s = wrapS(this.s + this.speed * 0.45 * dt, track.length);
        this.roll += (this.d >= 0 ? 3.5 : -3.5) * dt;
        this.pitch = clamp(this.pitch - 1.5 * dt, -0.8, 0.8);
      }

      if (this.respawnTimer <= 0) {
        if (this._crashing) {
          this._crashing = false;
          this.d = 0;
          this.h = 0.6;
          this._vh = 0;
          this.relYaw = 0;
          this.latVel = 0;
          this.pitch = 0;
          this.roll = 0;
          this.airborne = false;
          this.airTime = 0;
          this.energy = 60;
          this.speed = Math.max(this.speed, 55);
          this.invulnTimer = 2.2;
          this.events.push('respawn');
        } else if (this._falling) {
          this._falling = false;
          // A missed jump is carried to the far side: putting the car back in front of the canyon at low
          // speed made the same jump impossible, and trapped players there for good.
          this.s = this._fellInGap ? this._pastGap(this.s) : this._lastSafeS;
          this._fellInGap = false;
          this.d = 0;
          this.h = 1.5;
          this._vh = 0;
          this.relYaw = 0;
          this.latVel = 0;
          this.pitch = 0;
          this.roll = 0;
          this.airborne = true;
          this.airTime = 0;
          this.speed = 62;
          this.invulnTimer = 2;
          this.energy = Math.max(50, this.energy - 20);
          this.events.push('respawn');
        }
      }

      this._syncWorld();
      return;
    }

    const prevS = this.s;
    const frame = track.sampleAt(this.s);

    // Manual booster activation & energy drain
    if (this._boosting) {
      if (!boostIn || this.energy <= 5) {
        this._boosting = false;
      }
    } else if (boostIn && this.energy > 12) {
      this._boosting = true;
      this.events.push('boost');
    }

    if (this._boosting) {
      this.energy = Math.max(0, this.energy - 18 * dt);
      this.boostTimer = 0.16;
      if (this.energy <= 5) {
        this._boosting = false;
      }
    } else {
      this.boostTimer = Math.max(0, this.boostTimer - dt);
    }

    // Boost pad detection
    for (let i = 0; i < track.boostPads.length; i++) {
      const pad = track.boostPads[i];
      const dsPad = wrapDelta(this.s, pad.s, track.length);
      if (Math.abs(dsPad) <= pad.len * 0.55 && Math.abs(this.d - pad.d) <= pad.width * 0.65 && this.h < 2.2) {
        this.padTimer = 0.85;
        if (this._padCooldown <= 0) {
          this.events.push('pad');
          this._padCooldown = 0.35;
          this.speed = Math.max(this.speed, Math.min(PAD_SPEED, this.speed + 26));
        }
        break;
      }
    }

    if (this.padTimer > 0) {
      this.padTimer = Math.max(0, this.padTimer - dt);
    }

    // Pit strip energy recharge
    if (frame.pit && this.h < 1.5) {
      this.recharging = true;
      const before = this.energy;
      this.energy = Math.min(MAX_ENERGY, this.energy + 48 * dt);
      if (before < MAX_ENERGY && this._rechargeSoundCooldown <= 0) {
        this.events.push('recharge');
        this._rechargeSoundCooldown = 0.35;
      }
    }

    // Shields creep back after a clean spell, but only to a third: enough to survive, not enough to skip the pit.
    if (this._sinceHurt > 2.5 && !this._boosting && this.energy > 0 && this.energy < 34) {
      this.energy = Math.min(34, this.energy + 7 * dt);
    }

    // Longitudinal acceleration & braking
    let targetSpeed = 0;
    if (this.padTimer > 0) {
      targetSpeed = PAD_SPEED;
    } else if (this._boosting) {
      targetSpeed = BOOST_SPEED;
    } else if (gasIn > 0) {
      targetSpeed = CRUISE_SPEED * (0.25 + 0.75 * gasIn);
    }

    if (brakeIn > 0 && gasIn <= 0.05) {
      this.speed = Math.max(-25, this.speed - 78 * brakeIn * dt);
    } else {
      if (brakeIn > 0) {
        this.speed = Math.max(0, this.speed - 38 * brakeIn * dt);
      }
      if (this.speed < targetSpeed) {
        let accel;
        if (this.padTimer > 0) {
          accel = 115;
        } else if (this._boosting) {
          accel = 82;
        } else {
          // Snappy F-Zero X launch reaching ~97+ m/s cleanly within ~2.4s
          const ratio = clamp(this.speed / CRUISE_SPEED, 0, 1);
          accel = (74 - 30 * ratio) * Math.max(0.35, gasIn);
        }
        this.speed = Math.min(targetSpeed, this.speed + accel * dt);
      } else if (this.speed > targetSpeed) {
        const drag = gasIn > 0 ? 18 : 30;
        this.speed = Math.max(targetSpeed, this.speed - drag * dt);
      }
    }

    // Steering, air-brake & drift yaw dynamics — crisp, planted, controllable even while boosting
    const speedNorm = clamp(Math.abs(this.speed) / CRUISE_SPEED, 0.3, 1.3);
    let turnRate = 1.48 * (0.76 + 0.24 * speedNorm);
    if (driftIn) {
      turnRate *= 1.56;
    }
    if (this.airborne) {
      turnRate *= 0.62;
    }

    const airBrakeYawBias = this.airBrake * 0.58;
    this.relYaw += (steerIn * turnRate + airBrakeYawBias) * dt;

    // Advance along track spline and account for curvature rotation of tangent frame
    const cosY = Math.cos(this.relYaw);
    const sinY = Math.sin(this.relYaw);
    const fwdSpeed = this.speed * cosY;
    const ds = fwdSpeed * dt;
    this.s = wrapS(this.s + ds, track.length);

    // As tangent rotates by curvature * ds, straight-moving craft yaw shifts by -curvature * ds
    this.relYaw -= frame.curvature * ds;

    // Keep relYaw bounded cleanly unless driver deliberately turns completely around
    if (this.relYaw > Math.PI) this.relYaw -= Math.PI * 2;
    if (this.relYaw < -Math.PI) this.relYaw += Math.PI * 2;

    // Lateral velocity & drift carving
    const lateralTarget = driftIn
      ? (steerIn * 12.5 + this.airBrake * 7.5) * clamp(Math.abs(this.speed) / 80, 0.2, 1.2)
      : this.aqua > 0 ? steerIn * 6 : 0;
    // On water the craft answers late and slides on, but never turns by itself: letting go still settles it.
    this.aqua = Math.max(0, this.aqua - dt);
    const wetNow = this.aqua > 0 && !this.airborne;
    const gripRate = wetNow ? 2.6 : driftIn ? 8.5 : 13.5;
    this.latVel += (lateralTarget - this.latVel) * Math.min(1, gripRate * dt);

    const vLatTotal = this.speed * sinY + this.latVel;
    this.d += vLatTotal * dt;

    // Crisp hover alignment damping on grounded straights when steer == 0 (no floaty tail-slide)
    if (!this.airborne && Math.abs(steerIn) < 0.05 && !driftIn && Math.abs(this.relYaw) < 1.15) {
      this.relYaw *= Math.exp(-2.6 * dt);
    }

    const nextFrame = track.sampleAt(this.s);
    const halfWidth = nextFrame.width * 0.5;

    // Jump ramp & vertical airborne physics:
    // Ride up the ramp while ramp > 0, then launch cleanly at the lip (gap or ramp end).
    if (!this.airborne) {
      if (nextFrame.ramp > 0 && !nextFrame.gap) {
        this._rampPower = Math.max(this._rampPower, nextFrame.ramp);
        this.h = 0;
        this._vh = 0;
      } else if (this._rampPower > 0 && this.speed > 35) {
        this._vh = Math.max(this._vh, this.speed * this._rampPower + 2.5);
        this.airborne = true;
        this.airTime = 0;
        this.h = Math.max(this.h, 0.35);
        this._rampPower = 0;
        this.events.push('jump');
      } else if (nextFrame.gap) {
        this._rampPower = 0;
        this.airborne = true;
        this.airTime = 0;
      } else {
        this._rampPower = 0;
        this.h = 0;
        this._vh = 0;
      }
    }

    if (!this.airborne && this._jumpWanted > 0 && this._jumpWait <= 0) {
      this._vh = JUMP_SPEED;
      this.h = Math.max(this.h, 0.1);
      this.airborne = this.hopping = true;
      this.airTime = 0;
      this._jumpWanted = 0;
      this.events.push('hop');
    }

    if (this.airborne) {
      this.airTime += dt;
      // Hopping on or just before a ramp must not cost the launch: leaving the lip still throws the car across.
      if (nextFrame.ramp > 0 && !nextFrame.gap) this._rampPower = Math.max(this._rampPower, nextFrame.ramp);
      else if (this._rampPower > 0) {
        this._vh = Math.max(this._vh, this.speed * this._rampPower + 2.5);
        this._rampPower = 0;
        this.hopping = false;
        this.events.push('jump');
      }
      // pitch: -1 dive (faster fall + speed gain), +1 glide (reduced gravity)
      const lean = this.hopping ? 0 : pitchIn; // a hop is always the same height, so it can be learnt
      const grav = 29 * this.gravity * (1 - 0.36 * lean);
      if (lean < 0 && this.speed > 10) {
        this.speed = Math.min(PAD_SPEED, this.speed + (-lean) * 11 * dt);
      }
      this._vh -= grav * dt;
      this.h += this._vh * dt;

      if (!nextFrame.gap && this.h <= 0) {
        this.h = 0;
        this._vh = 0;
        this.airborne = this.hopping = false;
        this._jumpWait = 0.12;
        if (this.airTime > 0.16) {
          this.events.push('land');
        }
        this.airTime = 0;
      }
    }

    // Visual pitch & roll
    const targetPitch = this.airborne
      ? clamp(pitchIn * 0.32 + this._vh * 0.012, -0.45, 0.45)
      : clamp((this._boosting || this.padTimer > 0 ? 0.055 : 0) - brakeIn * 0.05, -0.15, 0.15);
    this.pitch += (targetPitch - this.pitch) * Math.min(1, 10 * dt);

    const targetRoll = clamp(
      steerIn * 0.34 + (driftIn ? steerIn * 0.22 : 0) + this.airBrake * 0.18,
      -0.68,
      0.68,
    );
    this.roll += (targetRoll - this.roll) * Math.min(1, 11 * dt);

    // Where the road splits, the inside edge of each branch is a wall too.
    if (nextFrame.fork > 0.5) {
      const inner = nextFrame.fork + 1.3;
      if (Math.abs(this.d) < inner) {
        const side = Math.sign(this.d) || 1;
        this.d = side * inner;
        if ((this.speed * Math.sin(this.relYaw) + this.latVel) * side < 0) {
          this.latVel = side * 3;
          this.relYaw *= -0.35;
          this.speed *= 0.97;
          if (this._wallCooldown <= 0 && this.invulnTimer <= 0 && this.shieldTimer <= 0) {
            this.energy = Math.max(0, this.energy - 4 * this.wallHurt);
            this._wallCooldown = 0.55;
            this._sinceHurt = 0;
            this.scrapeTimer = 0.18;
            this.events.push('scrape');
          }
        }
      }
    }

    // Rail collisions vs rail-less / chasm fall-off
    if (nextFrame.rails && !nextFrame.gap) {
      const railLimit = halfWidth - 1.3;
      if (Math.abs(this.d) >= railLimit) {
        const side = Math.sign(this.d) || 1;
        this.d = side * railLimit;

        const outward = (this.speed * Math.sin(this.relYaw) + this.latVel) * side;
        if (outward > 0.5) {
          const impact = Math.max(0, outward);
          this.latVel = -side * impact * 0.55;
          if (this.relYaw * side > 0) {
            this.relYaw = -side * Math.min(0.24, Math.abs(this.relYaw) * 0.55);
          }
          // Preserve >= 78% forward speed (no dead stops!)
          const keepFactor = Math.max(0.80, 0.96 - impact * 0.004);
          this.speed = this.speed * Math.max(0.78, keepFactor);

          this.scrapeTimer = 0.18;
          // One hit is one hit: a long slide along the wall used to bill the shield every single frame.
          if (this._wallCooldown <= 0 && this.invulnTimer <= 0 && this.shieldTimer <= 0) {
            this.energy = Math.max(0, this.energy - Math.min(12, 2 + impact * 0.45) * this.wallHurt);
            this._wallCooldown = 0.55;
            this._sinceHurt = 0;
            this.events.push('scrape');
          }
        } else {
          this.latVel = -side * Math.max(2, Math.abs(this.latVel) * 0.55);
        }
      }
    } else {
      // Rail-less edge drop or chasm fall
      const fellOffEdge = !nextFrame.rails && !nextFrame.gap && Math.abs(this.d) > halfWidth + 1.4;
      const fellInGap = nextFrame.gap && (this.h <= -2.5 || Math.abs(this.d) > halfWidth + 6);
      if (fellOffEdge || fellInGap) {
        this._falling = true;
        this._fellInGap = fellInGap;
        this.events.push('fall');
        this.respawnTimer = 0.65;
        this.airborne = true;
        this._vh = Math.min(this._vh, -8);
      }
    }

    // Record last safe track position when stably on guarded/solid non-ramp surface
    if (
      !this._falling &&
      !this._crashing &&
      !nextFrame.gap &&
      nextFrame.ramp === 0 &&
      Math.abs(this.d) < halfWidth - 2.0 &&
      this.h < 1.5
    ) {
      this._lastSafeS = this.s;
    }

    // Energy depletion crash
    if (this.energy <= 0 && !this._falling && !this._crashing) {
      this.energy = 0;
      this._crashing = true;
      this.respawnTimer = 1.35;
      this.speed *= 0.2;
      this._boosting = false;
      this.events.push('crash');
    }

    // Update world vectors & velocity
    this._syncWorld(prevS, dt);
  }

  /** Deep water or sand: pulls speed down smoothly, never to a stop. */
  slowed(dt) {
    if (this.shieldTimer > 0) return;
    if (this.speed > 62) this.speed = Math.max(62, this.speed - 95 * dt);
    this.aqua = 0.3; // skating on the water: see step()
    if (this.scrapeTimer <= 0) this.events.push('splash');
    this.scrapeTimer = 0.2;
  }

  /** Hit by something big. Costs time and some shield, then leaves the car safe for a moment. */
  struck(side) {
    if (this.invulnTimer > 0 || this.shieldTimer > 0) return;
    this.speed *= 0.62;
    this.latVel += side * 9;
    this.energy = Math.max(1, this.energy - 18 * this.wallHurt);
    this.invulnTimer = 1.6;
    this._sinceHurt = 0;
    this.events.push('struck');
  }

  /** First solid, guarded piece of road after a gap, a little way in so the landing is easy to read. */
  _pastGap(s) {
    const { ds, length } = this.track;
    let at = s;
    for (let i = 0; i < 200 && !this.track.sampleAt(at).gap; i++) at += ds; // the fall may end just short of it
    if (!this.track.sampleAt(at).gap) return wrapS(s, length);
    while (this.track.sampleAt(at).gap) at += ds;
    return wrapS(at + 14, length);
  }

  _syncWorld() {
    const f = this.track.sampleAt(this.s);
    this.tx = f.tx; this.ty = f.ty; this.tz = f.tz;
    this.nx = f.nx; this.ny = f.ny; this.nz = f.nz;
    this.bx = f.bx; this.by = f.by; this.bz = f.bz;

    const up = this.h + branchLift(f, this.d);
    this.x = f.x + f.bx * this.d + f.nx * up;
    this.y = f.y + f.by * this.d + f.ny * up;
    this.z = f.z + f.bz * this.d + f.nz * up;

    const cY = Math.cos(this.relYaw);
    const sY = Math.sin(this.relYaw);
    const fwdX = f.tx * cY + f.bx * sY;
    const fwdZ = f.tz * cY + f.bz * sY;
    this.yaw = Math.atan2(fwdX, -fwdZ);

    const vFwd = this.speed * cY;
    const vLat = this.speed * sY + this.latVel;
    this.vx = f.tx * vFwd + f.bx * vLat + f.nx * this._vh;
    this.vy = f.ty * vFwd + f.by * vLat + f.ny * this._vh;
    this.vz = f.tz * vFwd + f.bz * vLat + f.nz * this._vh;

    this.speedKmh = Math.round(Math.max(0, this.speed) * SPEED_TO_KMH);
  }
}

export function collideCars(cars) {
  if (!cars || cars.length < 2) return;
  const trackLen = cars[0].track.length;

  for (let i = 0; i < cars.length; i++) {
    const a = cars[i];
    if (a.invulnTimer > 0 || a.respawnTimer > 0) continue;

    for (let j = i + 1; j < cars.length; j++) {
      const b = cars[j];
      if (b.invulnTimer > 0 || b.respawnTimer > 0) continue;

      const ds = wrapDelta(b.s, a.s, trackLen);
      if (Math.abs(ds) >= 4.4) continue;

      const dd = b.d - a.d;
      if (Math.abs(dd) >= 2.3) continue;

      const dh = b.h - a.h;
      if (Math.abs(dh) >= 1.8) continue;

      // Overlap in car bounding box
      const overlapD = 2.3 - Math.abs(dd);
      const overlapS = 4.4 - Math.abs(ds);

      if (overlapD <= overlapS) {
        const dirD = dd === 0 ? (i % 2 === 0 ? 1 : -1) : Math.sign(dd);
        const push = overlapD * 0.55;
        a.d -= dirD * push;
        b.d += dirD * push;

        const relLat = a.latVel - b.latVel;
        const impulse = clamp(Math.abs(relLat) * 0.6 + 6, 4, 22);
        a.latVel -= dirD * impulse;
        b.latVel += dirD * impulse;
        a.relYaw = clamp(a.relYaw - dirD * 0.04, -1.2, 1.2);
        b.relYaw = clamp(b.relYaw + dirD * 0.04, -1.2, 1.2);
      } else {
        const dirS = ds >= 0 ? 1 : -1;
        const pushS = overlapS * 0.52;
        a.s = wrapS(a.s - dirS * pushS, trackLen);
        b.s = wrapS(b.s + dirS * pushS, trackLen);

        const avg = (a.speed + b.speed) * 0.5;
        if (dirS > 0) {
          b.speed = Math.max(b.speed, avg + 4);
          a.speed = Math.max(0, Math.min(a.speed, avg - 2));
        } else {
          a.speed = Math.max(a.speed, avg + 4);
          b.speed = Math.max(0, Math.min(b.speed, avg - 2));
        }
      }

      // Clamp inside guarded rails so separation never pushes a car outside rails
      for (const c of [a, b]) {
        const f = c.track.sampleAt(c.s);
        if (f.rails && !f.gap) {
          const lim = f.width * 0.5 - 1.3;
          c.d = clamp(c.d, -lim, lim);
        }
        if (c.shieldTimer <= 0) c.energy = Math.max(1, c.energy - 1.8);
        if (c._bumpCooldown <= 0) {
          c.events.push('bump');
          c._bumpCooldown = 0.25;
        }
      }
    }
  }
}
