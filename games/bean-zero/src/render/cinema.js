// Film cameras for the opening, the flyover before each race and the finish. Each shot turns a time from 0 to 1 into a view.

import * as THREE from 'three';
import { roadPoint } from './road.js';

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _up = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
const lerp = (a, b, k) => a + (b - a) * k;
const ease = (k) => k * k * (3 - 2 * k);
const range = (v, k) => (Array.isArray(v) ? lerp(v[0], v[1], k) : v);

/**
 * fly:   glides along the circuit itself. at, k: [from, to] along that stretch, d and h: side and height, look: metres ahead
 * post:  stands by the road at one spot and turns to follow the car going past
 * front: just ahead of the car, looking back at the driver
 * side:  keeps level with the car
 * crane: swings down from high above the car
 */
export function frameShot(camera, track, shot, k, car, time) {
  const s = shot.at ? track.place(shot.at, range(shot.k ?? 0.5, k)) : 0;
  const d = range(shot.d ?? 0, k), h = range(shot.h ?? 4, k);
  let fov = range(shot.fov ?? 58, k);
  if (shot.type === 'fly') {
    const f = track.sampleAt(s), g = track.sampleAt(s + (shot.look ?? 45));
    roadPoint(f, d, h, _a);
    roadPoint(g, d * 0.4, h * (shot.dip ?? 0.6), _b);
    _up.set(f.nx, f.ny, f.nz);
  } else if (shot.type === 'post') {
    roadPoint(track.sampleAt(s), d, h, _a);
    _b.set(car.x + car.nx, car.y + car.ny, car.z + car.nz);
    fov = THREE.MathUtils.clamp(2200 / Math.max(16, _a.distanceTo(_b)), 18, 62);
    _up.copy(UP);
  } else {
    const t = shot.type, ahead = range(shot.ahead ?? { front: 7.5, side: 1.5, crane: -14 }[t], k), across = range(shot.d ?? { front: 2.2, side: 6.5, crane: 3 }[t], k), above = range(shot.h ?? { front: 1.1, side: 1.3, crane: 30 }[t], ease(k));
    _a.set(car.x + car.tx * ahead + car.bx * across + car.nx * above, car.y + car.ty * ahead + car.by * across + car.ny * above, car.z + car.tz * ahead + car.bz * across + car.nz * above);
    const lead = shot.lead ?? 0.4;
    _b.set(car.x + car.tx * lead + car.nx * 0.95, car.y + car.ty * lead + car.ny * 0.95, car.z + car.tz * lead + car.nz * 0.95);
    _up.set(car.nx, car.ny, car.nz);
  }
  const shake = shot.shake ?? (shot.type === 'post' ? 0 : 0.02);
  _a.x += Math.sin(time * 23) * shake; _a.y += Math.sin(time * 29 + 1) * shake;
  camera.position.copy(_a);
  camera.up.copy(_up);
  camera.lookAt(_b);
  camera.fov = fov;
}

/** Quick looks at the best parts of each circuit before the lights. */
export const FLYOVERS = {
  city: [
    { type: 'fly', at: 'bridge', k: [0.05, 0.6], d: [-7, 4], h: [9, 15], look: 90 },
    { type: 'fly', at: 'plunge', k: [0, 0.55], d: [5, -3], h: [14, 5], look: 60 },
    { type: 'fly', at: 'twist', k: [0.05, 0.7], d: 0, h: 5, look: 40 },
  ],
  planet: [
    { type: 'fly', at: 'causeway', k: [0.05, 0.6], d: [8, -4], h: [16, 9], look: 90 },
    { type: 'fly', at: 'slot1', k: [0.05, 0.7], d: [3, -3], h: 6, look: 45 },
    { type: 'fly', at: 'arches', k: [0.02, 0.5], d: [-20, -21], h: [12, 7], look: 90 },
  ],
  space: [
    { type: 'fly', at: 'loop', k: [0.02, 0.55], d: 0, h: 6, look: 38 },
    { type: 'fly', at: 'helix', k: [0.1, 0.32], d: [9, 2], h: [18, 9], look: 80 },
    { type: 'fly', at: 'core', k: [0, 0.8], d: 0, h: 4.5, look: 50 },
  ],
};

/** The opening: each scene is set in one world, with its line of narration and one or more shots. */
export const OPENING = [
  { track: 'city', from: 'rooftops', voice: 'story1', line: 'In a city that never sleeps…', shots: [
    { type: 'fly', at: 'bridge', k: [0.02, 0.5], d: [-9, 6], h: [20, 11], look: 110, secs: 4.2 },
    { type: 'post', at: 'landing', k: 0.35, d: 11, h: 1.6, secs: 2.6, from: 'ramp' },
  ] },
  { track: 'planet', from: 'causeway', voice: 'story2', line: '…across a desert that wants you gone…', shots: [
    { type: 'crane', secs: 3.2, h: [44, 9], ahead: [-34, -12], d: [16, 3] },
    { type: 'fly', at: 'slot1', k: [0, 0.8], d: [4, -3], h: [8, 4], look: 48, secs: 2.8 },
  ] },
  { track: 'space', from: 'launch', voice: 'story3', line: '…and out past the edge of the sky…', shots: [
    { type: 'fly', at: 'loop', k: [0, 0.62], d: 0, h: [9, 6], look: 40, secs: 3.6 },
    { type: 'front', secs: 2.6, d: [-3.4, -1.2], ahead: [8, 6.5], h: [2.6, 1.7], from: 'helix' },
  ] },
  { track: 'space', from: 'under', voice: 'story4', line: 'Nine of the fastest racers alive. And one… very small… dog.', shots: [
    { type: 'side', secs: 2.6, who: 'tiger', d: [-6.5, -5], ahead: [3, 1], lead: 0 },
    { type: 'side', secs: 2, who: 'major', d: [-5.5, -5], ahead: [4, 2], lead: 0 },
    { type: 'front', secs: 4, who: 'bean', ahead: [9, 4.6], d: [3, 1.7], h: [2, 1.5], lead: 0, fov: [50, 40] },
  ] },
];

export const FINISH = [
  { type: 'front', secs: 4, ahead: [8, 6], d: [3.5, 1.5], h: [1.6, 1.3], lead: 0, fov: 46 },
  { type: 'side', secs: 5, d: [8, 6.5], ahead: [3, -1] },
  { type: 'crane', secs: 6, h: [10, 24], ahead: [-10, -24], d: [2, 12] },
];
