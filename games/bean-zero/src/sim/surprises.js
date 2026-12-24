// What changes on each lap, and the golden bones hidden round each track. Pure rules, no drawing.
// Everything runs on the race clock, so both players and the drawing code always agree on what is where.
//
// slick: a strip that slows you.       gust: a sideways push, blowing for part of each cycle.
// Everything on the ground can be jumped, except the worm, which is far too tall.
// strike: hits one spot after a warning.  mover: something sliding from side to side in plain sight.

const TAU = Math.PI * 2;
const wrapDelta = (to, from, len) => {
  const d = (((to - from) % len) + len) % len;
  return d > len / 2 ? d - len : d;
};

export const WARN = 1.4; // seconds of warning before a strike lands
export const STRIKE = 0.45; // seconds it stays dangerous

const flood = (at, k, d) => ({ kind: 'slick', at, k, len: 100, d, half: 4.5 });
const mover = (at, k, phase, swing = 6.5) => ({ kind: 'mover', at, k, swing, half: 2.2, period: 5, phase });
const strike = (at, k, d, phase, period = 4.4) => ({ kind: 'strike', at, k, d, half: 4.2, period, phase });
const gust = (at, k, push, phase) => ({ kind: 'gust', at, k, len: 220, push, period: 5, phase });

const hard = (h) => ({ ...h, hard: true }); // left out when anyone is playing on Easy

// Each hazard sits part of the way (k, 0 to 1) along a named stretch of the circuit.
export const LAP_EVENTS = Object.freeze({
  city: {
    2: { id: 'flood', title: 'FLASH FLOOD', line: 'The harbour is flooding the subway. Stay off the deep water!', hazards: [
      flood('avenue', 0.7, -8.5), flood('plunge', 0.7, 7), flood('subway1', 0.6, -6), flood('subway2', 0.5, 6), flood('hairpin', 0.6, -8), hard(flood('bend', 0.75, 7)), hard(flood('last', 0.45, 7.5)),
    ] },
    3: { id: 'blackout', title: 'BLACKOUT!', line: 'The whole city just went dark. Follow the lights!', hazards: [
      mover('avenue', 0.7, 0, 8), mover('bridge', 0.5, 0.3), mover('bend', 0.6, 0.6), mover('plunge', 0.7, 0.15, 5.5), mover('hairpin', 0.5, 0.45, 8), hard(mover('rooftops', 0.75, 0.8, 7)), hard(mover('last', 0.35, 0.2, 7)),
    ] },
  },
  planet: {
    2: { id: 'sandstorm', title: 'SANDSTORM', line: 'Big wind coming. Lean into it!', hazards: [
      gust('flats', 0.6, 7, 0), gust('causeway', 0.5, -6, 0.4), gust('elbow', 0.5, 6, 0.7), gust('horn', 0.4, -7, 0.2), hard(gust('last', 0.4, 6, 0.5)),
    ] },
    3: { id: 'sandworm', title: 'SOMETHING IS UNDER THE SAND', line: 'Watch for the shaking ground!', hazards: [
      strike('flats', 0.7, -7, 0), strike('dune3', 0.6, 6.5, 0.35), strike('sweep', 0.5, -6, 0.6), strike('elbow', 0.4, 6.5, 0.2), strike('horn', 0.6, -6.5, 0.8), hard(strike('mesa', 0.12, 6.5, 0.1)), hard(strike('last', 0.5, 6.5, 0.5)),
    ] },
  },
  space: {
    2: { id: 'meteors', title: 'METEOR SHOWER', line: 'Incoming! Dodge the glowing circles!', hazards: [
      strike('span', 0.4, 5, 0, 3.8), strike('outer', 0.5, -6, 0.3, 3.8), strike('helix', 0.25, 5.5, 0.55, 3.8), strike('helix', 0.7, -5.5, 0.8, 3.8), strike('under', 0.5, 6, 0.15, 3.8), hard(strike('launch', 0.4, 6, 0.4, 3.8)), hard(strike('last', 0.4, -6, 0.65, 3.8)),
    ] },
    3: { id: 'breakup', title: 'THE STATION IS BREAKING UP', line: 'Gravity is going. Thread the wreckage!', gravity: 0.72, hazards: [
      mover('span', 0.5, 0, 5.5), mover('ribbon1', 0.5, 0.5, 5.5), mover('helix', 0.55, 0.25), mover('dive', 0.4, 0.75), mover('last', 0.5, 0.1, 7), hard(mover('deck', 0.75, 0.6, 7)), hard(mover('under', 0.6, 0.9)),
    ] },
  },
});

/** Three to find on each track, all away from the quickest line. */
export const BONES = Object.freeze({
  city: [{ at: 'leap', k: 0.6, d: 0, h: 6 }, { at: 'subway1', k: 0.5, d: 8.5 }, { at: 'harbour', k: 0.5, d: -26 }],
  planet: [{ at: 'slot2', k: 0.4, d: -8.3 }, { at: 'leap', k: 0.6, d: 0, h: 6 }, { at: 'cavern2', k: 0.5, d: 10.5 }],
  space: [{ at: 'loop', k: 0.5, d: 11 }, { at: 'ribbon2', k: 0.5, d: -9.5 }, { at: 'solar', k: 0.5, d: -26 }],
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

/** Power-ups hang too high to touch from the road: only a jump reaches them. `d` picks the lane, HOP is where to take off. */
export const POWER_H = 5;
export const HOP = 54; // metres before the power-up that a jump at racing speed should start
const BACK = 5; // seconds until a taken power-up returns, so a second player gets one too
export const POWERS = Object.freeze({
  city: [['avenue', 0.86, 5, 'turbo'], ['rooftops', 0.36, -6, 'charge'], ['bend', 0.42, 6, 'shield'], ['subway1', 0.88, 4.5, 'turbo'], ['twist', 0.55, -5, 'charge']],
  planet: [['flats', 0.98, 6, 'turbo'], ['mesa', 0.42, -6, 'shield'], ['elbow', 0.6, -6, 'charge'], ['causeway', 0.5, 4, 'turbo'], ['cavern1', 0.75, -5, 'shield'], ['horn', 0.85, 6, 'charge']],
  space: [['launch', 0.98, -6, 'turbo'], ['span', 0.55, -4.5, 'shield'], ['deck', 0.35, -5, 'charge'], ['helix', 0.35, 5, 'turbo'], ['core', 0.35, 4.5, 'shield'], ['under', 0.5, -6, 'charge']],
});

export class Surprises {
  constructor(track, { easy = false } = {}) {
    this.track = track;
    this.easy = easy;
    this.lap = 1;
    this.event = null;
    this.hazards = [];
    this.powers = (POWERS[track.id] || []).map(([at, k, d, kind], i) => ({ index: i, kind, s: track.place(at, k), d, h: POWER_H, back: 0 }));
    this.bones = (BONES[track.id] || []).map((b, i) => ({ index: i, s: track.place(b.at, b.k), d: b.d, h: b.h || 0, takenBy: -1 }));
  }

  /** The lap of whichever player leads sets the scene for everyone. Returns the new event, if one just began. */
  setLap(lap) {
    if (lap === this.lap) return null;
    this.lap = lap;
    this.event = LAP_EVENTS[this.track.id]?.[lap] || null;
    this.hazards = (this.event?.hazards || []).filter((h) => !(this.easy && h.hard)).map((h, i) => ({ ...h, index: i, s: this.track.place(h.at, h.k), len: h.len || 7 }));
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
      } else if (car.h < (h.kind === 'strike' && this.event.id === 'sandworm' ? 99 : 2.4) && Math.abs(car.d - now.d) < now.half) {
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

  /** Takes a power-up this car is flying through. */
  power(car, t) {
    for (const p of this.powers) {
      if (t < p.back || car.h < p.h - 2.3 || car.h > p.h + 3 || Math.abs(car.d - p.d) > 3.4 || Math.abs(wrapDelta(car.s, p.s, this.track.length)) > 4) continue;
      p.back = t + BACK;
      if (p.kind === 'turbo') car.padTimer = 2.1;
      else if (p.kind === 'shield') car.shieldTimer = 7;
      else car.energy = 100;
      return p;
    }
    return null;
  }

  /** The next power-up a driver could reach from this lane, for rivals that jump. */
  nextPower(car, t) {
    return this.powers.find((p) => { const ahead = wrapDelta(p.s, car.s, this.track.length); return ahead > 20 && ahead < 170 && t + 1 > p.back && Math.abs(p.d - car.d) < 7; });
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
      powers: this.powers.map((p) => ({ kind: p.kind, s: p.s, d: p.d, h: p.h, ready: t >= p.back })),
      bones: this.bones.map((b) => ({ s: b.s, d: b.d, h: b.h, taken: b.takenBy >= 0 })),
    };
  }
}
