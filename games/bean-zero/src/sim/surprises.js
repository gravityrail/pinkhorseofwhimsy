// What changes on each lap, and the golden bones hidden round each track. Pure rules, no drawing.
// Everything runs on the race clock, so both players and the drawing code always agree on what is where.
//
// slick: a strip that slows you.       gust: a sideways push, blowing for part of each cycle.
// strike: hits one spot after a warning.  mover: something sliding from side to side in plain sight.

const TAU = Math.PI * 2;
const wrapDelta = (to, from, len) => {
  const d = (((to - from) % len) + len) % len;
  return d > len / 2 ? d - len : d;
};

export const WARN = 1.4; // seconds of warning before a strike lands
export const STRIKE = 0.45; // seconds it stays dangerous

export const LAP_EVENTS = Object.freeze({
  city: {
    2: { id: 'flood', title: 'FLASH FLOOD', line: 'The storm drains are bursting. Stay off the deep water!', hazards: [
      { kind: 'slick', u: 0.13, len: 90, d: -8.5, half: 4.5 },
      { kind: 'slick', u: 0.31, len: 100, d: 8.5, half: 4.5 },
      { kind: 'slick', u: 0.6, len: 100, d: -8, half: 4.5 },
      { kind: 'slick', u: 0.77, len: 80, d: 8, half: 4.5 },
    ] },
    3: { id: 'blackout', title: 'BLACKOUT!', line: 'The whole city just went dark. Follow the lights!', hazards: [
      { kind: 'mover', u: 0.16, swing: 7, half: 2.2, period: 4.6, phase: 0 },
      { kind: 'mover', u: 0.35, swing: 7, half: 2.2, period: 5.2, phase: 0.3 },
      { kind: 'mover', u: 0.58, swing: 6.5, half: 2.2, period: 4.8, phase: 0.6 },
      { kind: 'mover', u: 0.78, swing: 7, half: 2.2, period: 5, phase: 0.15 },
    ] },
  },
  planet: {
    2: { id: 'sandstorm', title: 'SANDSTORM', line: 'Big wind coming. Lean into it!', hazards: [
      { kind: 'gust', u: 0.1, len: 220, push: 7, period: 5, phase: 0 },
      { kind: 'gust', u: 0.29, len: 220, push: -7, period: 5, phase: 0.4 },
      { kind: 'gust', u: 0.68, len: 200, push: 7, period: 5, phase: 0.7 },
    ] },
    3: { id: 'sandworm', title: 'SOMETHING IS UNDER THE SAND', line: 'Watch for the shaking ground!', hazards: [
      { kind: 'strike', u: 0.14, d: -6.5, half: 4.6, period: 4.4, phase: 0 },
      { kind: 'strike', u: 0.27, d: 6.5, half: 4.6, period: 4.4, phase: 0.35 },
      { kind: 'strike', u: 0.44, d: -5.5, half: 4.6, period: 4.4, phase: 0.6 },
      { kind: 'strike', u: 0.72, d: 6, half: 4.6, period: 4.4, phase: 0.2 },
    ] },
  },
  space: {
    2: { id: 'meteors', title: 'METEOR SHOWER', line: 'Incoming! Dodge the glowing circles!', hazards: [
      { kind: 'strike', u: 0.11, d: 6, half: 4, period: 3.8, phase: 0 },
      { kind: 'strike', u: 0.25, d: -5.5, half: 4, period: 3.8, phase: 0.3 },
      { kind: 'strike', u: 0.41, d: 5, half: 4, period: 3.8, phase: 0.55 },
      { kind: 'strike', u: 0.55, d: -6, half: 4, period: 3.8, phase: 0.8 },
      { kind: 'strike', u: 0.73, d: 5, half: 4, period: 3.8, phase: 0.15 },
    ] },
    3: { id: 'breakup', title: 'THE STATION IS BREAKING UP', line: 'Gravity is going. Thread the wreckage!', gravity: 0.6, hazards: [
      { kind: 'mover', u: 0.14, swing: 6, half: 2.6, period: 5.6, phase: 0 },
      { kind: 'mover', u: 0.3, swing: 5, half: 2.4, period: 6, phase: 0.5 },
      { kind: 'mover', u: 0.52, swing: 6, half: 2.6, period: 5.4, phase: 0.25 },
      { kind: 'mover', u: 0.69, swing: 5, half: 2.4, period: 6, phase: 0.75 },
    ] },
  },
});

/** Three to find on each track, all away from the quickest line. */
export const BONES = Object.freeze({
  city: [{ u: 0.17, d: 11 }, { u: 0.47, d: -10.5 }, { u: 0.69, d: 11 }],
  planet: [{ u: 0.18, d: -11 }, { u: 0.57, d: 0, h: 6 }, { u: 0.76, d: 11 }],
  space: [{ u: 0.15, d: 10.5 }, { u: 0.37, d: -9.5 }, { u: 0.64, d: 9.5 }],
});

/** Where one hazard is at time t. `active` means it can touch you; `warn` runs 0 to 1 before a strike. */
export function hazardAt(h, t) {
  const cycle = h.period ? (((t / h.period + h.phase) % 1) + 1) % 1 : 0;
  if (h.kind === 'mover') return { d: Math.sin(cycle * TAU) * h.swing, half: h.half, active: true, warn: 0 };
  if (h.kind === 'strike') {
    const at = cycle * h.period;
    const lands = h.period - STRIKE;
    return { d: h.d, half: h.half, active: at >= lands, warn: at >= lands ? 1 : Math.max(0, 1 - (lands - at) / WARN) };
  }
  if (h.kind === 'gust') {
    const blow = Math.max(0, Math.sin(cycle * TAU)); // builds and fades, never a sudden shove
    return { d: 0, half: 99, active: blow > 0.02, warn: 0, push: h.push * blow };
  }
  return { d: h.d, half: h.half, active: true, warn: 0 };
}

export class Surprises {
  constructor(track) {
    this.track = track;
    this.lap = 1;
    this.event = null;
    this.hazards = [];
    this.bones = (BONES[track.id] || []).map((b, i) => ({ index: i, s: b.u * track.length, d: b.d, h: b.h || 0, takenBy: -1 }));
  }

  /** The lap of whichever player leads sets the scene for everyone. Returns the new event, if one just began. */
  setLap(lap) {
    if (lap === this.lap) return null;
    this.lap = lap;
    this.event = LAP_EVENTS[this.track.id]?.[lap] || null;
    this.hazards = (this.event?.hazards || []).map((h, i) => ({ ...h, index: i, s: h.u * this.track.length, len: h.len || 7 }));
    return this.event;
  }

  get gravity() {
    return this.event?.gravity || 1;
  }

  /** Applies whatever this car is touching. */
  touch(car, t, dt) {
    if (car.respawnTimer > 0) return;
    const { length } = this.track;
    for (const h of this.hazards) {
      if (Math.abs(wrapDelta(car.s, h.s, length)) > h.len / 2) continue;
      const now = hazardAt(h, t);
      if (!now.active) continue;
      if (h.kind === 'gust') {
        if (car.h < 3) car.d += now.push * dt;
      } else if (car.h < 2.4 && Math.abs(car.d - now.d) < now.half) {
        if (h.kind === 'slick') car.slowed(dt);
        else car.struck(Math.sign(car.d - now.d) || 1);
      }
    }
  }

  /** Bones are for people, not rivals. */
  collect(car, player) {
    for (const b of this.bones) {
      if (b.takenBy >= 0 || Math.abs(wrapDelta(car.s, b.s, this.track.length)) > 4) continue;
      if (Math.abs(car.d - b.d) > 3.2 || Math.abs(car.h - b.h) > 6) continue;
      b.takenBy = player;
      car.energy = Math.min(100, car.energy + 30);
      return b;
    }
    return null;
  }

  /** A side-step for rivals: the nearest lane that will be clear when they arrive. */
  dodge(car, targetD, t) {
    for (const h of this.hazards) {
      const ahead = wrapDelta(h.s, car.s, this.track.length);
      if (h.kind === 'gust' || ahead < -h.len / 2 || ahead > 110) continue;
      const now = hazardAt(h, t + Math.max(0, ahead) / Math.max(30, car.speed));
      if (!now.active && now.warn <= 0) continue;
      const room = now.half + 2.2;
      if (Math.abs(targetD - now.d) < room) return now.d + (now.d > 0 ? -room : room);
    }
    return targetD;
  }

  snapshot(t) {
    return {
      lap: this.lap,
      event: this.event ? { id: this.event.id, title: this.event.title, line: this.event.line } : null,
      hazards: this.hazards.map((h) => ({ kind: h.kind, s: h.s, len: h.len, ...hazardAt(h, t) })),
      bones: this.bones.map((b) => ({ s: b.s, d: b.d, h: b.h, taken: b.takenBy >= 0 })),
    };
  }
}
