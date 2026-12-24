// AI rival roster & high-speed hover-car driver controller.
// Zero external dependencies (no Three.js imports) — runnable directly in Node.

import { wrapDelta } from './physics.js';
import { laneCentre } from './tracks.js';

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export const RACERS = Object.freeze([
  { id: 'bean',   name: 'Little Bean', craft: 'Bone Falcon',   primary: '#ffffff', secondary: '#00e5ff', accent: '#ff4fa3', skill: 1.00 },
  { id: 'tiger',  name: 'Tiger',       craft: 'Sun Striker',   primary: '#ff9500', secondary: '#26180a', accent: '#ffe14d', skill: 0.96 },
  { id: 'pinky',  name: 'Pinky',       craft: 'Whimsy Nova',   primary: '#ff66b2', secondary: '#ffffff', accent: '#ffe6f2', skill: 0.94 },
  { id: 'major',  name: 'Major',       craft: 'Ironhound',     primary: '#3a66ff', secondary: '#d8e4ff', accent: '#00ffd5', skill: 0.92 },
  { id: 'nugget', name: 'Nugget',      craft: 'Gold Rush',     primary: '#ffd000', secondary: '#3b2400', accent: '#ff5500', skill: 0.90 },
  { id: 'lola',   name: 'Lola',        craft: 'Violet Comet',  primary: '#9d4edd', secondary: '#f8e1ff', accent: '#00f5d4', skill: 0.89 },
  { id: 'indigo', name: 'Indigo',      craft: 'Deep Mach',     primary: '#4b0082', secondary: '#00d9ff', accent: '#ff2a85', skill: 0.87 },
  { id: 'dan',    name: 'Dan',         craft: 'Apex Silver',   primary: '#d9e2ec', secondary: '#1f2933', accent: '#38bdf8', skill: 0.85 },
  { id: 'asa',    name: 'Asa',         craft: 'Emerald Viper', primary: '#10b981', secondary: '#064e3b', accent: '#a7f3d0', skill: 0.84 },
  { id: 'griff',  name: 'Griff',       craft: 'Crimson Dart',  primary: '#ef4444', secondary: '#1c1917', accent: '#fbbf24', skill: 0.82 },
]);

export class RivalDriver {
  constructor(car, racerDef, opts = {}) {
    this.car = car;
    this.racerDef = racerDef || RACERS[1];
    this.index = opts.index ?? 1;
    // Spread preferred lanes across the width so rivals form exciting packs
    const laneSlots = [-0.45, 0.45, -0.22, 0.22, -0.58, 0.58, 0, -0.35, 0.35];
    this.preferredLane = laneSlots[this.index % laneSlots.length];
    this._lanePhase = this.index * 1.37;
    this._boostBurstTimer = 0;
  }

  update(dt, ctx = {}) {
    const car = this.car;
    const track = car.track;
    const cars = ctx.cars || [];
    const leadPlayerProgress = ctx.leadPlayerProgress;
    const myProgress = ctx.myProgress ?? 0;

    this._lanePhase += dt * 0.45;
    this._boostBurstTimer = Math.max(0, this._boostBurstTimer - dt);

    const fNow = track.sampleAt(car.s);
    const lookDist = clamp(24 + car.speed * 0.22, 22, 46);
    const fAhead = track.sampleAt(car.s + lookDist);
    const fFar = track.sampleAt(car.s + 65);
    const halfW = fAhead.width * 0.5;

    // 1. Base racing lane with gentle weave
    let targetD = this.preferredLane * (halfW * 0.52) + Math.sin(this._lanePhase) * 1.6;

    // 2. Safety centering on rail-less sections, ramps, and gaps
    const exposed = !fNow.rails || !fAhead.rails || !fFar.rails || fNow.gap || fAhead.gap || fFar.gap || fAhead.ramp > 0;
    if (exposed) {
      targetD = clamp(targetD * 0.35, -halfW * 0.32, halfW * 0.32);
    }

    // 3. Pit recharge seeking if energy is low
    if (car.energy < 38 && (fNow.pit || fAhead.pit || fFar.pit)) {
      targetD = 0;
    }

    // 4. Boost pad seeking if close and safe
    let padAligned = false;
    for (let i = 0; i < track.boostPads.length; i++) {
      const pad = track.boostPads[i];
      const ds = wrapDelta(pad.s, car.s, track.length);
      if (ds > 4 && ds < 78 && Math.abs(pad.d - car.d) < 7.5) {
        targetD = pad.d;
        padAligned = true;
        break;
      }
    }

    // A power-up in reach is worth a jump, for those quick enough to try. Never near a canyon.
    let jump = false;
    const power = !exposed && ctx.power?.(car);
    if (power && this.racerDef.skill > 0.86) {
      targetD = power.d;
      padAligned = true;
      const ahead = wrapDelta(power.s, car.s, track.length);
      jump = ahead < car.speed * 0.55 && Math.abs(car.d - power.d) < 3;
    }

    // 5. Car avoidance so pack passes cleanly without piling up
    if (!padAligned) {
      for (let i = 0; i < cars.length; i++) {
        const other = cars[i];
        if (other === car || other.respawnTimer > 0) continue;
        const ds = wrapDelta(other.s, car.s, track.length);
        if (ds > 0 && ds < 18) {
          const dd = other.d - car.d;
          if (Math.abs(dd) < 3.4) {
            const evadeDir = other.d >= 0 ? -1 : 1;
            targetD += evadeDir * (3.6 - Math.abs(dd)) * 1.1;
          }
        }
      }
    }

    if (ctx.dodge) targetD = ctx.dodge(car, targetD);

    const safeMargin = exposed ? halfW * 0.48 : halfW - 2.6;
    targetD = clamp(targetD, -safeMargin, safeMargin);

    const branch = laneCentre(fAhead, car.d) || laneCentre(fNow, car.d);
    if (branch) targetD = branch + clamp(targetD * 0.2, -3, 3);

    // 6. Steering + curvature feedforward
    const desiredRelYaw = clamp(Math.atan2(targetD - car.d, lookDist), -0.62, 0.62);
    const curvFeedforward = clamp(fAhead.curvature * 11, -0.45, 0.45);
    const yawErr = desiredRelYaw - car.relYaw;
    const steer = clamp(yawErr * 2.55 + curvFeedforward * 0.35, -1, 1);

    const sharpCorner = Math.abs(fAhead.curvature) > 0.0052 || Math.abs(fFar.curvature) > 0.006;
    const drift = sharpCorner && Math.abs(yawErr) > 0.14;

    // 7. Competitive pack rubber-banding: rivals never rocket away when ahead of player,
    //    and press hard when chasing from behind for thrilling wheel-to-wheel F-Zero battles.
    let paceFactor = 1.02 * (this.racerDef.skill || 0.90);
    let aheadOfPlayer = false;
    if (typeof leadPlayerProgress === 'number' && Number.isFinite(leadPlayerProgress)) {
      // Slower rivals aim to run further back, up to about 2.5 seconds, so the pack is strung out along the road and a
      // player a moment behind the leader is a place or two down, not last.
      const berth = Math.max(0, 0.96 - (this.racerDef.skill || 0.9)) * 1800 * (ctx.spread ?? 1);
      const gapM = leadPlayerProgress - myProgress - berth; // > 0 means player is ahead; < 0 means rival is ahead
      if (gapM < -12) {
        aheadOfPlayer = true;
        // Smoothly throttle rivals that pull too far ahead so the pack stays competitive
        // A long lead eases off much further, so a struggling player always has someone to chase.
        paceFactor = clamp(paceFactor + gapM * 0.0024, gapM < -220 ? 0.3 : 0.72, 1.02);
      } else if (gapM > 18) {
        // Let trailing rivals surge back into contention
        paceFactor = clamp(paceFactor + gapM * 0.0018, 0.84, 1.04);
      }
    }

    // Gas maps paceFactor cleanly (gas=0.66 -> ~75% cruise, gas=1.0 -> 100% cruise)
    let gas = clamp(0.62 + (paceFactor - 0.66) * 1.0, 0.26, 1.0) * (ctx.pace ?? 1);
    let brake = 0;
    if (Math.abs(fFar.curvature) > 0.0078 && car.speed > 105) {
      gas = Math.min(gas, 0.68);
    }

    // 8. Jump ramp boost & airborne pitch glide
    const approachingJump = fNow.ramp > 0 || fAhead.ramp > 0 || fAhead.gap || fNow.gap;
    let pitch = 0;
    if (car.airborne) {
      pitch = 0.78; // glide smoothly over chasms
    }

    // Only use voluntary straightaway boost when chasing player (never runaway when ahead!)
    if (
      this._boostBurstTimer <= 0 &&
      car.energy > 62 &&
      !car.airborne &&
      (approachingJump || (!aheadOfPlayer && Math.abs(fAhead.curvature) < 0.003 && paceFactor > 0.98))
    ) {
      this._boostBurstTimer = approachingJump ? 0.95 : 0.65;
    }

    const boost =
      (this._boostBurstTimer > 0 && car.energy > 30 && (!aheadOfPlayer || approachingJump)) ||
      (approachingJump && car.energy > 35 && car.speed < 98);

    return {
      steer,
      gas: approachingJump ? 1 : gas,
      brake,
      boost,
      drift,
      airBrakeL: drift && steer < -0.5,
      airBrakeR: drift && steer > 0.5,
      pitch,
      jump,
    };
  }
}
