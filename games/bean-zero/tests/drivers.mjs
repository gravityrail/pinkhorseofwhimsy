// Simulated drivers, from hopeless to skilled.
import { laneCentre } from '../src/sim/tracks.js';
import { wrapDelta } from '../src/sim/physics.js';
import { HOP } from '../src/sim/surprises.js';

const clamp1 = (v) => Math.max(-1, Math.min(1, v));

/** Full left or full right, a third of a second late. */
export function clumsy() {
  const late = [];
  return (c) => {
    const e = -(c.d * 0.08 + c.relYaw * 2);
    late.push(e > 0.12 ? 1 : e < -0.12 ? -1 : 0);
    return { gas: 1, steer: late.length > 21 ? late.shift() : 0 };
  };
}

const steerTo = (c, d) => clamp1(-((c.d - d) * 0.05 + c.relYaw * 2.5) + c.track.sampleAt(c.s + 25).curvature * 60);

/** Smooth and quick, but never looks at what is on the road. */
export const tidy = () => (c) => ({ gas: 1, boost: c.energy > 40, steer: steerTo(c, laneCentre(c.track.sampleAt(c.s + 25), c.d)) });

/** Also steers round trouble and jumps for power-ups. */
export const skilled = () => (c, sim) => {
  const { surprises } = sim, power = surprises.nextPower(c, sim.raceTime), middle = laneCentre(c.track.sampleAt(c.s + 25), c.d);
  const goal = power && !middle ? power.d : middle, ahead = power ? wrapDelta(power.s, c.s, c.track.length) : 999;
  return { gas: 1, boost: c.energy > 40, steer: steerTo(c, power ? goal : surprises.dodge(c, goal, sim.raceTime)), jump: ahead < HOP + 6 && ahead > 30 && Math.abs(c.d - goal) < 3 };
};

export const DRIVERS = { clumsy, tidy, skilled };
