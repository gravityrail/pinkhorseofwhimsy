// Steering help for players. Pure rules: no drawing, no randomness.
// The helper never fights a player who is steering back towards the road; it only grows as an edge gets close.

import { laneCentre } from './tracks.js';

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

export const ASSISTS = Object.freeze({
  cruise: Object.freeze({ id: 'cruise', name: 'Easy', base: 0.5, edge: 0.95, autoGas: true, wall: 0.3, rivalPace: 0.9, spread: 1, rivalsJump: false }),
  racer: Object.freeze({ id: 'racer', name: 'Racer', base: 0.12, edge: 0.6, autoGas: false, wall: 0.6, rivalPace: 1.04, spread: 1, rivalsJump: true }),
  ace: Object.freeze({ id: 'ace', name: 'Ace', base: 0, edge: 0, autoGas: false, wall: 1, rivalPace: 1.12, spread: 0.3, rivalsJump: true }),
});

/** The steering that would follow the middle of the road from here. */
export function idealSteer(car) {
  const ahead = car.track.sampleAt(car.s + 14 + Math.max(0, car.speed) * 0.12);
  return clamp(-((car.d - laneCentre(ahead, car.d)) * 0.05 + car.relYaw * 2.5) + ahead.curvature * 60, -1, 1);
}

export function assistInput(car, input, assist) {
  const steer = clamp(Number(input.steer) || 0, -1, 1);
  const braking = (Number(input.brake) || 0) > 0.05;
  const gas = assist.autoGas && !braking ? 1 : input.gas;
  // Someone who has turned right round gets their own steering, so they can find their own way back.
  if (!assist.edge || Math.abs(car.relYaw) > 1.3) return { ...input, steer, gas };

  const f = car.track.sampleAt(car.s);
  const centre = laneCentre(f, car.d);
  const half = (centre ? (f.width / 2 - f.fork) / 2 : f.width / 2) - 1.3;
  const soon = car.d + car.speed * Math.sin(car.relYaw) * 0.35; // where we will be in a third of a second
  const reach = Math.max(Math.abs(car.d - centre), Math.abs(soon - centre)) / half;
  const near = clamp((reach - 0.45) / 0.5, 0, 1);
  const ideal = idealSteer(car);
  const agrees = steer !== 0 && Math.sign(steer) === Math.sign(ideal) && Math.abs(steer) >= Math.abs(ideal);
  const help = agrees && near > 0 ? 0 : assist.base + (assist.edge - assist.base) * near * near * (3 - 2 * near);
  return { ...input, gas, steer: clamp(steer + (ideal - steer) * help, -1, 1) };
}
