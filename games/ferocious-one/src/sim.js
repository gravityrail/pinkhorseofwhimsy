// All the rules: how Tiger moves, hunts and climbs, what the creatures do, and how the story unfolds. No drawing and no sound.
// Each step takes what the player is pressing and leaves a list of events for the drawing and sound code to act on.
import { normal, dice } from './shapes.js';
const { hypot, sin, cos, min, max, abs, atan2, PI } = Math, cl = (v, a = 0, b = 1) => max(a, min(b, v)), ease = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), wrap = a => atan2(sin(a), cos(a));
export const RULES = {
  radius: .5, eye: 1.15, crouchEye: .72, walk: 5, run: 9, stalk: 2.1, climb: 4.6, gravity: 24, hop: 7.5, highJump: 13.5, chargeTime: .75, holdForPounce: .18,
  pounceOut: [8.5, 15.5], pounceUp: [6.2, 10.6], action: .55, sight: 7, sightBack: 11, swipeTime: .42, swipeReach: 2.7, lives: 9, owlStare: 3.4, owlWarn: 1.7, owlDive: 1.5, owlWindow: .55,
};
export function createSim(L, seed = 7) {
  const R = RULES, rnd = dice(seed), ev = [], say = (type, o = {}) => ev.push({ type, ...o });
  const p = { x: L.start.x, y: L.start.y, z: L.start.z, vx: 0, vy: 0, vz: 0, yaw: L.start.yaw, pitch: 0, eye: R.eye, grounded: true, floor: null, climbing: null, charge: 0, holding: false, pouncing: 0, stalking: false, air: 0, stride: 0, speed: 0, lives: R.lives, hurt: 0, swipe: 0, paw: 1, noise: 0, grass: 0, hidden: false };
  const st = { time: 0, freed: 0, vine: 0, dusk: 0, won: false, sight: R.sight, sighting: false, caught: 0, moths: 0, exposed: 0, repelled: 0, finale: false, safe: 0, seen: {} };
  const cleared = new Set(), cell = (x, z) => Math.round(x) + ',' + Math.round(z), grassAt = (x, z) => cleared.has(cell(x, z)) ? .1 : L.grassAt(x, z);
  const brush = L.brush.map(b => ({ ...b, y: L.ground(b.x, b.z) > b.y - .5 ? L.ground(b.x, b.z) + b.r * .6 : b.y, hp: b.hp, max: b.hp, shake: 0 }));
  const jars = L.jars.map(j => ({ ...j, vx: 0, vy: 0, vz: 0, spin: 0, free: false, shake: 0, here: j.how !== 'thief' }));
  const N = [0, 0, 0], near = []; let nearT = 0, nx = 1e9, nz = 0;
  /** Only shapes close to a point matter; Tiger's own list is refreshed as he moves. */
  const around = (x, y, z, r, out = []) => { out.length = 0; for (const s of L.solids) if (hypot(x - s.x, y - s.y, z - s.z) - s.R < r) out.push(s); return out; };
  /* ---------- creatures ---------- */
  const squirrels = L.squirrels.map(([x, z], i) => ({ id: 's' + i, kind: 'squirrel', x, y: L.ground(x, z), z, yaw: rnd() * 6, speed: 0, state: 'rest', t: 1 + rnd() * 3, nut: false, goal: null, up: 0, gone: false, solid: [], look: 0 }));
  const thief = { id: 'thief', kind: 'squirrel', x: L.hides[0].x, y: L.hides[0].y, z: L.hides[0].z, yaw: 0, speed: 0, state: 'hide', at: 0, found: 0, t: 4, jar: true, inside: true, gone: false, solid: [] };
  const moths = L.moths.map(([x, y, z], i) => ({ id: 'm' + i, kind: 'moth', hx: x, hy: Math.max(y, L.ground(x, z) + 1), hz: z, x, y, z, a: rnd() * 6, gone: false }));
  const owl = { id: 'owl', kind: 'owl', x: L.owl.x, y: L.owl.high, z: L.owl.z - L.owl.ring, yaw: 0, pitch: 0, bank: 0, flap: 1, state: 'circle', a: 0, t: 6, from: [0, 0, 0], to: [0, 0, 0], awake: false, gone: false };
  const creatures = [...squirrels, thief, moths, owl].flat();
  const face = () => [-sin(p.yaw), -cos(p.yaw)];
  /** Is there something overhead that an owl could not get through? */
  const roofed = () => { for (let h = 1.6; h < 7; h += .7) for (const s of near) if (!s.off && s.dist(s, p.x, p.y + h, p.z) < .1) return true; return false; };
  /* ---------- Tiger ---------- */
  function hurt(why) { if (p.hurt > 0 || st.won) return; p.lives--; p.hurt = 1.6; say('hurt', { why, lives: p.lives }); const [fx, fz] = face(); p.vx = -fx * 6; p.vz = -fz * 6; p.vy = 5; p.climbing = null; if (p.lives <= 0) { p.lives = R.lives; rescue('sleep'); } }
  function rescue(type) { const s = L.safe[st.safe]; p.x = s[0]; p.z = s[2]; p.y = Math.max(s[1], L.ground(s[0], s[2])) + .3; p.vx = p.vy = p.vz = 0; p.climbing = null; p.hurt = 2; st.exposed = 0; if (owl.state !== 'circle') { owl.state = 'circle'; owl.t = 10; } say(type); }
  function leap(charge, action) { // a pounce: up and out, the way Tiger is facing
    const [fx, fz] = face(), out = R.pounceOut[0] + (R.pounceOut[1] - R.pounceOut[0]) * charge, up = R.pounceUp[0] + (R.pounceUp[1] - R.pounceUp[0]) * charge, tilt = cl(p.pitch, -.5, .7);
    if (p.climbing) { p.vx = p.climbing.n[0] * 7 + fx * 5; p.vz = p.climbing.n[2] * 7 + fz * 5; p.vy = 7 + 4 * charge; p.climbing = null; } else { p.vx = fx * out; p.vz = fz * out; p.vy = up + tilt * 3; }
    p.from = p.floorOf; p.grounded = false; p.pouncing = 1; p.air = 0; p.charge = 0; p.holding = false; p.noClimb = .25; say('pounce', { charge, action });
  }
  function swipe() {
    if (p.swipe > 0) return; p.swipe = R.swipeTime; p.paw = -p.paw; p.struck = false; say('swipe', { paw: p.paw });
  }
  /** Nothing solid stands between Tiger's paw and this spot. */
  const reach = (x, y, z) => { for (let k = .15; k < .8; k += .08) { const X = p.x + (x - p.x) * k, Y = p.y + .8 + (y - p.y - .8) * k, Z = p.z + (z - p.z) * k; for (const s of near) if (!s.off && s.dist(s, X, Y, Z) < 0) return false; } return true; };
  function strike() { // the moment the paw lands
    const [fx, fz] = face(), ey = p.y + .8, hitting = (x, y, z, more = 0) => { const dx = x - p.x, dz = z - p.z, d = hypot(dx, dz); return d < R.swipeReach + more && abs(y - ey) < 2 + more && (d < 1 + more * .7 || (dx * fx + dz * fz) / d > .35); }; let hit = false;
    for (const b of brush) if (b.hp > 0 && hitting(b.x, b.y, b.z, b.r)) { b.hp--; b.shake = 1; hit = true; say(b.hp ? 'tear' : 'cleared', { x: b.x, y: b.y, z: b.z, id: b.id, r: b.r }); }
    for (const j of jars) if (!j.free && j.here && hitting(j.x, j.y, j.z, .7) && reach(j.x, j.y, j.z)) { hit = true; j.shake = 1;
      if (j.how === 'fall') { const d = hypot(j.x - p.x, j.z - p.z) || 1; j.vx += (fx * .6 + (j.x - p.x) / d * .4) * 6; j.vz += (fz * .6 + (j.z - p.z) / d * .4) * 6; j.spin += 5; say('clink', j); }
      else if (j.how === 'queen' && st.repelled < 3) say('sealed', j); else if (--j.hp <= 0) free(j); else say('clink', j); }
    for (const c of creatures) if (!c.gone && c.kind !== 'owl' && !c.inside && hitting(c.x, c.y + .4, c.z, .5)) { hit = true; if (c.kind === 'moth') catchMoth(c); else stun(c); }
    if (thief.inside && thief.state === 'hide' && st.freed >= 0) { const at = L.hides.findIndex(h => hypot(h.x - p.x, h.z - p.z) < 7.2 && hitting(h.x, L.ground(h.x, h.z) + h.y * .5, h.z, 3.6)); if (at >= 0) { hit = true; if (at === thief.at) flush(); else say('empty', { x: L.hides[at].x, y: L.ground(L.hides[at].x, L.hides[at].z) + L.hides[at].y, z: L.hides[at].z, tx: thief.x, tz: thief.z }); } }
    let cut = 0; for (let r = .7; r <= 2.7; r += .7) for (let a = -.7; a <= .71; a += .35) { const c = cos(a), s = sin(a), x = p.x + (fx * c - fz * s) * r, z = p.z + (fz * c + fx * s) * r; if (L.grassAt(x, z) > .5 && !cleared.has(cell(x, z)) && p.y < L.ground(x, z) + 1.2) { cleared.add(cell(x, z)); cut++; } }
    if (cut) say('mow', { x: p.x + fx * 1.7, y: p.y, z: p.z + fz * 1.7, cut }); if (!hit) for (const s of near) if (!s.off && s.dist(s, p.x + fx * 1.4, ey, p.z + fz * 1.4) < .25) { say('scratch', { tag: s.tag, x: p.x + fx * 1.3, y: ey, z: p.z + fz * 1.3 }); break; }
  }
  function catchMoth(c) { c.gone = true; st.moths++; st.sight = min(R.sight, st.sight + 2); say('moth', { x: c.x, y: c.y, z: c.z, count: st.moths, of: moths.length }); }
  function stun(c) { if (c === thief) { if (c.state === 'run') caughtThief(); return; } if (c.state === 'dazed') return; c.state = 'dazed'; c.t = 2.6; c.speed = 0; st.caught++; const nut = c.nut; c.nut = false; st.sight = min(R.sight, st.sight + (nut ? 7 : 3)); say('caught', { x: c.x, y: c.y, z: c.z, count: st.caught, nut }); }
  /* ---------- jars ---------- */
  function free(j) { if (j.free) return; j.free = true; if (j.how === 'queen') { st.won = true; say('win', j); return; } st.freed++; say('freed', { ...j, count: st.freed }); if (st.freed === 1) { owl.awake = true; owl.t = 9; } if (st.freed === 3) say('vine'); }
  function jarStep(j, dt) {
    j.shake = max(0, j.shake - dt * 3); if (j.free || !j.here || j.how !== 'fall') return; j.vy -= R.gravity * dt; const k = Math.exp(-dt * (j.vy < -2 ? .1 : 2.6)); j.vx *= k; j.vz *= k; const fast = -j.vy; j.x += j.vx * dt; j.y += j.vy * dt; j.z += j.vz * dt; j.tilt = cl((j.tilt || 0) + (j.vy < -3 ? dt * 5 : -dt * 4), 0, 3);
    const g = L.ground(j.x, j.z) + .55; let land = false; if (j.y < g) { j.y = g; land = true; } for (const s of L.solids) if (hypot(j.x - s.x, j.y - s.y, j.z - s.z) - s.R < .6) { const d = s.dist(s, j.x, j.y, j.z); if (d < .55) { normal(s, j.x, j.y, j.z, N); j.x += N[0] * (.55 - d); j.y += N[1] * (.55 - d); j.z += N[2] * (.55 - d); if (N[1] > .5) land = true; else { const v = j.vx * N[0] + j.vz * N[2]; if (v < 0) { j.vx -= v * N[0]; j.vz -= v * N[2]; } } } }
    if (land) { if (fast > 7) free(j); j.vy = max(0, j.vy); }
  }
  /* ---------- the thief and his shell game ---------- */
  const hideY = h => L.ground(h.x, h.z) + h.y;
  function flush() { thief.found++; thief.inside = false; thief.state = 'run'; thief.t = 0; const n = L.hides.length; let next; do next = Math.floor(rnd() * n); while (next === thief.at); const h = L.hides[thief.at], a = atan2(p.x - h.x, p.z - h.z) + (rnd() < .5 ? 1.7 : -1.7); thief.x = h.x + sin(a) * 5; thief.z = h.z + cos(a) * 5; thief.y = L.ground(thief.x, thief.z); thief.next = next; say('flush', { count: thief.found, x: thief.x, y: thief.y, z: thief.z }); if (thief.found >= 3) caughtThief(); }
  function caughtThief() { if (!thief.jar) return; thief.jar = false; const j = jars.find(q => q.how === 'thief'); j.here = true; /* it rolls out into the open, close to Tiger */ const a0 = atan2(thief.x - p.x, thief.z - p.z); for (let k = 0; k < 24; k++) { const a = a0 + (k % 2 ? 1 : -1) * k * .13, r = 2.6 + (k >> 3) * .8; j.x = p.x + sin(a) * r; j.z = p.z + cos(a) * r; j.y = L.ground(j.x, j.z) + .6; if (!L.solids.some(s => s.dist(s, j.x, j.y, j.z) < .8 || s.dist(s, (j.x + p.x) / 2, j.y + .2, (j.z + p.z) / 2) < .2)) break; } thief.inside = false; thief.state = 'flee'; thief.goal = null; say('dropped', { x: j.x, y: j.y, z: j.z }); }
  function thiefStep(c, dt) {
    if (c.state === 'hide') { const h = L.hides[c.at]; c.x = h.x; c.z = h.z; c.y = hideY(h); c.speed = 0; if ((c.t -= dt) < 0) { c.t = 4 + rnd() * 3; if (hypot(p.x - c.x, p.z - c.z) < 22) say('rustle', { x: c.x, y: c.y, z: c.z }); } return; }
    if (c.state === 'run') { const h = L.hides[c.next]; if (goTo(c, h.x, h.z, 11.5, dt) < 5.5) { c.at = c.next; c.state = 'hide'; c.inside = true; c.t = 3; say('hid'); } return; } squirrelStep(c, dt);
  }
  /* ---------- squirrels ---------- */
  function goTo(c, x, z, speed, dt) { // runs toward a place, steering round anything solid
    const dx = x - c.x, dz = z - c.z, d = hypot(dx, dz) || 1, want = atan2(-dx, -dz) + sin(st.time * 3 + c.x) * .12 * min(1, d / 6); c.yaw += cl(wrap(want - c.yaw), -9 * dt, 9 * dt); c.speed = ease(c.speed, speed, 6, dt); c.x -= sin(c.yaw) * c.speed * dt; c.z -= cos(c.yaw) * c.speed * dt;
    if ((c.look = (c.look || 0) - dt) <= 0) { c.look = .4; around(c.x, L.ground(c.x, c.z) + .5, c.z, 6, c.solid); } const y = L.ground(c.x, c.z) + .5;
    /* held up? then scramble over the top of it */ c.want = (c.want || 0) + speed * dt; if (c.want > 5) { c.over = hypot(c.x - (c.ox ?? 1e9), c.z - (c.oz ?? 1e9)) < 2 ? 1.6 : 0; c.want = 0; c.ox = c.x; c.oz = c.z; } if (c.over > 0) { c.over -= dt; let h = 0; while (h < 9 && c.solid.some(s => s.dist(s, c.x, y - .3 + h, c.z) < .1)) h += .4; if (h > 0 && c.over < .3) c.over = .3; c.y += cl(L.ground(c.x, c.z) + h - c.y, -14 * dt, 14 * dt); return d; }
    for (const s of c.solid) { const q = s.dist(s, c.x, y, c.z); if (q < .55) { normal(s, c.x, y, c.z, N); const l = hypot(N[0], N[2]); if (l > .2) { c.x += N[0] / l * (.55 - q); c.z += N[2] / l * (.55 - q); /* slide round it */ const side = (N[0] * dz - N[2] * dx) > 0 ? 1 : -1; c.x += N[2] / l * side * speed * .5 * dt; c.z -= N[0] / l * side * speed * .5 * dt; } } } c.y = L.ground(c.x, c.z); return d;
  }
  function squirrelStep(c, dt) {
    const d = hypot(p.x - c.x, p.z - c.z), dy = abs(p.y - c.y), loud = p.noise * (c.state === 'watch' ? 1.2 : 1), scared = !c.gone && dy < 9 && (d < loud * .55 || (p.pouncing && d < 3)); c.t -= dt;
    if (c.state === 'dazed') { if (c.t < 0) { c.state = 'flee'; c.goal = null; } return; }
    if (c.state === 'flee') { if (!c.goal) { let best = 1e9; for (const b of L.bolts) { const q = hypot(b.x - c.x, b.z - c.z) - b.r * 2 + (hypot(b.x - p.x, b.z - p.z) < 9 ? 25 : 0); if (q < best) { best = q; c.goal = b; } } } const b = c.goal; if (goTo(c, b.x, b.z, 12.5, dt) < b.r + 1.1) { c.state = 'climb'; c.up = 0; say('scurry', { x: c.x, y: c.y, z: c.z }); } return; }
    if (c.state === 'climb') { c.up += 9 * dt; c.y = L.ground(c.x, c.z) + c.up; c.speed = 9; if (c.up > 16) { c.gone = true; c.state = 'away'; c.t = 14 + rnd() * 8; } return; }
    if (c.state === 'away') { if (c.t < 0 && c !== thief && hypot(p.x - c.x, p.z - c.z) > 12) { c.gone = false; c.state = 'down'; } return; }
    if (c.state === 'down') { c.up -= 6 * dt; c.speed = 6; c.y = L.ground(c.x, c.z) + max(0, c.up); if (c.up <= 0) { c.state = 'rest'; c.t = 1; } return; }
    if (scared) { c.state = 'flee'; c.goal = null; c.nut = c.nut && rnd() < .5; say('alarm', { x: c.x, y: c.y, z: c.z }); return; }
    if (d < loud && c.state !== 'watch' && dy < 9) { c.state = 'watch'; c.t = 1.6; say('notice', { x: c.x, y: c.y, z: c.z }); }
    if (c.state === 'watch') { c.speed = ease(c.speed, 0, 10, dt); if (c.t < 0) c.state = 'rest'; return; }
    if (c.state === 'rest' || c.state === 'gather') { c.speed = ease(c.speed, 0, 9, dt); if (c.t < 0) { if (c.state === 'gather') c.nut = true; let g; if (c.nut) { g = L.bolts[Math.floor(rnd() * 2)]; c.goal = [g.x, g.z, g.r + 1.6]; } else { g = L.nuts[Math.floor(rnd() * L.nuts.length)]; c.goal = [g[0] + rnd() * 3, g[1] + rnd() * 3, 1]; } c.state = 'go'; c.t = 14; } return; }
    if (c.state === 'go') { if (goTo(c, c.goal[0], c.goal[1], c.nut ? 5.4 : 4.4, dt) < c.goal[2] || c.t < 0) { if (c.nut) { c.nut = false; c.state = 'rest'; say('stash', { x: c.x, y: c.y, z: c.z }); } else c.state = 'gather'; c.t = 2.2 + rnd() * 3; } }
  }
  /* ---------- the owl ---------- */
  function owlStep(o, dt) {
    const px = o.x, py = o.y, pz = o.z; o.t -= dt; const top = st.finale && !st.won, high = top ? L.crown.y + 15 : L.owl.high, ring = top ? 17 : L.owl.ring, cx = top ? L.crown.x : L.owl.x, cz = top ? L.crown.z : L.owl.z;
    if (o.state === 'circle') {
      o.a += dt * .32 * (top ? 1.6 : 1); const tx = cx + sin(o.a) * ring, tz = cz + cos(o.a) * ring, k = 1 - Math.exp(-dt * .9); o.x += (tx - o.x) * k; o.y += (high + sin(st.time * .5) * 2 - o.y) * k; o.z += (tz - o.z) * k; o.flap = ease(o.flap, sin(st.time * .7) > .2 ? 1 : .1, 2, dt);
      const zone = top || (L.owl.inLawn(p.x, p.z) < 1 && p.y < 14), open = o.awake && zone && !p.hidden && p.hurt <= 0; st.exposed = open && o.t < 0 ? st.exposed + dt : max(0, st.exposed - dt * 2);
      if (st.exposed > (top ? 1.6 : R.owlStare)) { o.state = 'warn'; o.t = R.owlWarn; st.exposed = 0; say('screech', { x: o.x, y: o.y, z: o.z }); }
    } else if (o.state === 'warn') { o.flap = 1; o.y += dt * 1.5; if (!top && p.hidden && o.t < .3) { o.state = 'circle'; o.t = 5; say('lost'); return; } if (o.t < 0) { o.state = 'dive'; o.t = 0; o.from = [o.x, o.y, o.z]; o.to = [p.x, p.y + .9, p.z]; say('dive', { x: o.x, y: o.y, z: o.z }); } }
    else if (o.state === 'dive') {
      o.t += dt * 2; /* o.t counts up during a dive: 0 to owlDive */ const f = cl(o.t / R.owlDive), aim = 1 - Math.exp(-dt * 7); if (f < .72 && (top || !p.hidden)) { o.to[0] += (p.x - o.to[0]) * aim; o.to[1] += (p.y + .9 - o.to[1]) * aim; o.to[2] += (p.z - o.to[2]) * aim; } const e = f * f * (2 - f); o.x = o.from[0] + (o.to[0] - o.from[0]) * e; o.z = o.from[2] + (o.to[2] - o.from[2]) * e; o.y = o.from[1] + (o.to[1] - o.from[1]) * (1 - (1 - f) * (1 - f * .6)); o.flap = f > .8 ? 1 : 0;
      const left = R.owlDive - o.t, d = hypot(o.x - p.x, o.z - p.z); if (left < R.owlWindow && d < 7 && p.swipe > R.swipeTime * .3) { const [fx, fz] = face(); if ((o.x - p.x) * fx + (o.z - p.z) * fz > -1.2) { o.state = 'away'; o.t = 3; o.vx = (o.x - p.x) / (d || 1) * 9; o.vz = (o.z - p.z) / (d || 1) * 9; if (top) st.repelled++; say('repelled', { x: o.x, y: o.y, z: o.z, count: st.repelled }); if (st.repelled === 3 && top) { o.t = 30; say('beaten'); } return; } }
      if (f >= 1) { if (d < 1.9 && abs(o.y - p.y) < 2.4 && (top || !p.hidden) && p.hurt <= 0) hurt('owl'); else say('missed'); o.state = 'away'; o.t = 2.6; o.vx = (o.to[0] - o.from[0]) * .4; o.vz = (o.to[2] - o.from[2]) * .4; }
    } else if (o.state === 'away') { o.flap = 1; const l = hypot(o.vx, o.vz) || 1, k = min(1, 11 / l); o.x += o.vx * k * dt; o.z += o.vz * k * dt; o.y += 8.5 * dt; o.y = min(o.y, high + 14); if (o.t < 0) { o.state = 'circle'; o.t = top ? 1.6 : 11; o.a = atan2(o.x - cx, o.z - cz); if (st.won || st.repelled >= 3) { o.gone = true; } } }
    if (dt) { const vx = (o.x - px) / dt, vy = (o.y - py) / dt, vz = (o.z - pz) / dt, h = hypot(vx, vz); if (o.state === 'warn') { const w = atan2(-(p.x - o.x), -(p.z - o.z)); const t = wrap(w - o.yaw); o.yaw += t * min(1, dt * 4); } else if (h > .5) { const t = wrap(atan2(-vx, -vz) - o.yaw); o.yaw += t * min(1, dt * 5); o.bank = ease(o.bank, cl(t * 2, -.7, .7), 4, dt); } o.pitch = ease(o.pitch, cl(atan2(vy, max(h, 4)), -1, .7), 6, dt); }
  }
  function mothStep(c, dt) { c.a += dt; const t = c.a; c.x = c.hx + sin(t * .7) * 1 + sin(t * 2.3) * .3; c.z = c.hz + cos(t * .55) * 1 + sin(t * 1.9) * .3; c.y = c.hy + sin(t * 1.3) * .35 + sin(t * 3.1) * .12; }
  /* ---------- one step of everything ---------- */
  function step(dt, i) {
    st.time += dt; p.yaw = i.yaw; p.pitch = i.pitch; p.hurt = max(0, p.hurt - dt); p.noClimb = max(0, (p.noClimb || 0) - dt); nearT -= dt; if (nearT <= 0 || hypot(p.x - nx, p.z - nz) > 2) { around(p.x, p.y, p.z, 8, near); nearT = .25; nx = p.x; nz = p.z; }
    const [fx, fz] = face(), rx = -fz, rz = fx, len = max(1, hypot(i.mx, i.my)), mx = i.mx / len, my = i.my / len; p.stalking = !!i.stalk;
    /* sight */ if (i.sight) { st.sighting = !st.sighting && st.sight > .6; say(st.sighting ? 'sight' : 'sightEnd'); } if (st.sighting) { st.sight -= dt; if (st.sight <= 0) { st.sight = 0; st.sighting = false; say('sightEnd'); } } else st.sight = min(R.sight, st.sight + dt * R.sight / R.sightBack);
    /* jumping: hold to gather strength, let go to leap. Going forward makes it a pounce. */
    if (i.jump && (p.grounded || p.climbing || p.holding)) { p.holding = true; p.held = (p.held || 0) + dt; p.charge = cl((p.held - .08) / R.chargeTime); }
    else if (p.holding) { const c = p.charge, held = p.held; p.holding = false; p.held = 0; p.charge = 0; if (p.grounded || p.climbing || p.air < .15) { if (my > .3 || p.climbing) { if (held >= R.holdForPounce || p.climbing) leap(c, false); else { p.vy = R.hop; p.vx = fx * 7; p.vz = fz * 7; p.grounded = false; p.air = 0; say('jump', { charge: 0 }); } } else { p.vy = R.hop + (R.highJump - R.hop) * c; p.grounded = false; p.air = 0; say('jump', { charge: c }); } } } else p.held = 0;
    if (i.pounce && (p.grounded || p.climbing || p.air < .12) && !p.pouncing) leap(R.action, true); if (i.swipe) swipe(); if (p.swipe > 0) { p.swipe -= dt; if (!p.struck && p.swipe < R.swipeTime * .62) { p.struck = true; strike(); } }
    const g0 = grassAt(p.x, p.z), inGrass = p.y < L.ground(p.x, p.z) + .6 ? g0 : 0; p.grass = inGrass;
    /* climbing */
    if (p.climbing) {
      const s = p.climbing.s, d = s.dist(s, p.x, p.y + .55, p.z); normal(s, p.x, p.y + .55, p.z, N); const lh = hypot(N[0], N[2]) || 1; p.climbing.n = [N[0] / lh, 0, N[2] / lh]; const atTop = my > 0 && !holds(s, p.x - N[0] * .5, p.y + .75, p.z - N[2] * .5) && s.dist(s, p.x - N[0] * .6, p.y + 1.05, p.z - N[2] * .6) < .35, /* at the top of the vines, holding up edges along to the branch */ up = atTop ? 0 : my * R.climb, side = (atTop && !mx ? L.edge?.(p) || 0 : mx) * R.climb * .7, tx = -N[2] / lh, tz = N[0] / lh, sgn = tx * rx + tz * rz > 0 ? 1 : -1; p.vx = tx * side * sgn; p.vz = tz * side * sgn; p.vy = up; const ox = p.x, oy = p.y, oz = p.z; p.x += p.vx * dt - N[0] / lh * (d - .5); p.z += p.vz * dt - N[2] / lh * (d - .5); p.y += up * dt; p.stride += hypot(up, side) * dt; p.speed = hypot(up, side); p.noise = 3;
      const over = s.dist(s, p.x - N[0] * .6, p.y + 1.05, p.z - N[2] * .6) > .35; if (up > 0 && over) { p.climbing = null; p.vy = 8.2; p.vx = -N[0] / lh * 4.6; p.vz = -N[2] / lh * 4.6; p.mantle = .5; p.noClimb = .4; p.grounded = false; p.air = 0; say('mantle'); }
      else if (!holds(s, p.x - N[0] * .5, p.y + .55, p.z - N[2] * .5)) { if (up > 0 && !holds(s, p.x - N[0] * .5, p.y + .3, p.z - N[2] * .5)) p.y = oy; p.x = ox; p.z = oz; if (!holds(s, p.x - N[0] * .5, p.y + .55, p.z - N[2] * .5)) { p.y = oy; if (my < 0 || !holds(s, p.x - N[0] * .5, p.y + .55, p.z - N[2] * .5)) p.climbing = null; } }
      const gy = L.ground(p.x, p.z); if (p.climbing && my < 0 && p.y <= gy + .02) { p.y = gy; p.climbing = null; } for (const q of near) if (q !== s && !q.off && p.climbing) { /* a branch underfoot: step onto it */ if (atTop && q.dist(q, p.x, p.y, p.z) < .3 && normal(q, p.x, p.y, p.z, N) !== 0 && N[1] > .5) { p.climbing = null; p.noClimb = .6; p.vy = 0; const l = hypot(p.vx, p.vz) || 1; p.vx = p.vx / l * 3; p.vz = p.vz / l * 3; say('mantle'); break; } const e = q.dist(q, p.x, p.y + .55, p.z); if (e < .42) { normal(q, p.x, p.y + .55, p.z, N); p.x += N[0] * (.42 - e); p.y += N[1] * (.42 - e); p.z += N[2] * (.42 - e); if (N[1] > .55 && (my < 0 || atTop || p.y > q.y)) { p.climbing = null; p.noClimb = .5; p.vy = 2; } } } p.grounded = false;
    } else {
      /* walking and flying */ const top = p.holding ? 1.6 : p.stalking ? R.stalk : i.run ? R.run : R.walk, thick = 1 - cl(inGrass - 1.2, 0, 1.2) * .16, wx = (fx * my + rx * mx) * top * thick, wz = (fz * my + rz * mx) * top * thick;
      if (p.grounded) { p.vx = ease(p.vx, wx, 11, dt); p.vz = ease(p.vz, wz, 11, dt); } else { const k = p.pouncing || p.mantle > 0 ? .7 : 3.2; p.vx = ease(p.vx, hypot(wx, wz) > .5 ? wx * (p.pouncing ? 1.4 : 1) : p.vx, k, dt); p.vz = ease(p.vz, hypot(wx, wz) > .5 ? wz * (p.pouncing ? 1.4 : 1) : p.vz, k, dt); } p.mantle = max(0, (p.mantle || 0) - dt);
      const was = p.grounded, fell = p.vy; p.vy -= R.gravity * dt; if (p.vy < -26) p.vy = -26; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.x = cl(p.x, -L.limit, L.limit); p.z = cl(p.z, -L.limit, L.limit);
      let floor = null, wall = null, wd = 1; const gy = L.ground(p.x, p.z); if (p.y <= gy || (was && p.vy <= 0 && p.y < gy + .28)) { p.y = gy; p.vy = 0; floor = { tag: inGrass > .9 ? 'grass' : 'soil' }; }
      for (let k = 0; k < 2; k++) for (const s of near) { if (s.off) continue; for (const h of [R.radius, R.radius + .5]) { const d = s.dist(s, p.x, p.y + h, p.z), r = h > R.radius ? .42 : R.radius; if (d < r) { normal(s, p.x, p.y + h, p.z, N); const m = r - d; if (N[1] > .62 && h === R.radius) { p.y += m / N[1]; if (p.vy < 0) p.vy = 0; floor = s; } else { p.x += N[0] * m; p.y += N[1] * m; p.z += N[2] * m; const v = p.vx * N[0] + p.vy * N[1] + p.vz * N[2]; if (v < 0) { p.vx -= N[0] * v; p.vy -= N[1] * v; p.vz -= N[2] * v; } } } if (d < r + .16 && s.climb) { normal(s, p.x, p.y + h, p.z, N); if (abs(N[1]) < .55 && (N[0] * fx + N[2] * fz) < -.45 && d < wd) { wall = s; wd = d; } } } if (was && !floor && p.vy <= 0 && s.dist(s, p.x, p.y + R.radius - .22, p.z) < R.radius) { const d = s.dist(s, p.x, p.y + R.radius, p.z); normal(s, p.x, p.y + R.radius, p.z, N); if (N[1] > .62) { p.y -= (d - R.radius) / N[1]; p.vy = 0; floor = s; } } }
      for (const b of brush) if (b.hp > 0) { const dx = p.x - b.x, dy = p.y + .5 - b.y, dz = p.z - b.z, d = hypot(dx, dy, dz) || 1, r = b.r + .4; if (d < r) { const l = hypot(dx, dz) || 1; p.x += dx / l * (r - d); p.z += dz / l * (r - d); if (!st.seen[b.id]) { st.seen[b.id] = 1; say('blocked', { id: b.id }); } } }
      if (floor) p.floorOf = floor;
      /* a cat lands where it means to: coming down over another branch, he gathers himself onto it */
      if (!floor && p.pouncing && p.air > .2) for (const s of near) if (s.prop === 'limb' && s !== p.from) { const [ax, ay, az] = s.a, ux = s.b[0] - ax, uz = s.b[2] - az, t = ((p.x - ax) * ux + (p.z - az) * uz) / (ux * ux + uz * uz); if (t < 0 || t > 1) continue; const cx = ax + ux * t, cz = az + uz * t, top = ay + (s.b[1] - ay) * t + s.r + (s.r2 - s.r) * t, d = hypot(cx - p.x, cz - p.z); if (d < 2.4 && p.y > top - .3 && p.y < top + 6) { const k = Math.exp(-dt * 14); p.vx = p.vx * k + (cx - p.x) * 5 * (1 - k); p.vz = p.vz * k + (cz - p.z) * 5 * (1 - k); break; } }
      /* a cat's balance: on a branch Tiger is drawn to the middle, and only a jump takes him off it */
      if (floor?.prop === 'limb' && p.vy <= 0) { const [ax, , az] = floor.a, ux = floor.b[0] - ax, uz = floor.b[2] - az, t = cl(((p.x - ax) * ux + (p.z - az) * uz) / (ux * ux + uz * uz), 0, .97), k = 1 - Math.exp(-dt * 10); p.x += (ax + ux * t - p.x) * k; p.z += (az + uz * t - p.z) * k; }
      if (floor) { if (!was) { say('land', { tag: floor.tag, hard: cl(-fell / 18), pounce: !!p.pouncing }); p.landed = cl(-fell / 14); p.pouncing = 0; } p.grounded = true; p.air = 0; p.floor = floor.tag; } else { p.grounded = false; p.air += dt; }
      if (wall && my > .35 && !p.noClimb && !p.holding && holds(wall, p.x, p.y + .8, p.z)) { p.climbing = { s: wall, n: [0, 0, 0] }; p.vx = p.vy = p.vz = 0; p.pouncing = 0; say('climb', { tag: wall.tag }); } p.canClimb = !!wall && holds(wall, p.x, p.y + .8, p.z);
      p.speed = hypot(p.vx, p.vz); if (p.grounded) p.stride += p.speed * dt; p.noise = !p.grounded ? 6 : p.speed < .4 ? 2.4 : p.stalking ? 3.6 : p.speed < 6 ? 8 : 13; if (inGrass > 1.2 && p.noise < 9) p.noise *= .72;
    }
    if (p.climbing) p.canClimb = true; if (p.landed) p.landed = max(0, p.landed - dt * 4);
    p.eye = ease(p.eye, p.holding ? R.crouchEye - p.charge * .12 : p.stalking ? R.crouchEye : R.eye, 12, dt); if (p.y < L.ground(p.x, p.z) - 3) rescue('rescue');
    p.hidden = (inGrass > 1.25 && !p.pouncing) || roofed();
    /* catching things in mid pounce */ if (p.pouncing || p.landed > .3) { const cx = p.x + fx * .9, cy = p.y + .6, cz = p.z + fz * .9; for (const c of creatures) if (!c.gone && !c.inside && c.kind !== 'owl' && hypot(c.x - cx, (c.y + .3 - cy) * .7, c.z - cz) < 1.75) c.kind === 'moth' ? catchMoth(c) : stun(c); }
    for (const b of brush) b.shake = max(0, b.shake - dt * 3); for (const j of jars) jarStep(j, dt); for (const c of squirrels) squirrelStep(c, dt); if (!thief.gone) thiefStep(thief, dt); for (const c of moths) if (!c.gone) mothStep(c, dt); if (!owl.gone) owlStep(owl, dt);
    if (st.freed >= 3 && st.vine < 1) st.vine = min(1, st.vine + dt / 7); st.dusk = ease(st.dusk, st.won ? 1 : min(.9, st.freed * .27 + (st.finale ? .15 : 0)), .12, dt);
    for (let s = 0; s < L.safe.length; s++) { const q = L.safe[s]; if (hypot(p.x - q[0], p.z - q[2]) < q[3] && abs(p.y - q[1]) < 3 && s !== st.safe && p.grounded) { st.safe = s; } }
    if (!st.finale && p.y > L.crown.y - .5 && hypot(p.x - L.crown.x, p.z - L.crown.z) < L.crown.r) { st.finale = true; owl.awake = true; owl.gone = false; owl.state = 'circle'; owl.t = 2.5; say('finale'); }
  }
  /** Bark and cloth hold claws everywhere, but the oak and the fence only where vines grow. */
  const holds = (s, x, y, z) => typeof s.climb === 'function' ? s.climb(x, y, z, st) : !!s.climb;
  const objective = () => st.won ? 'done' : st.finale ? st.repelled < 3 ? 'owl' : 'queen' : st.freed >= 3 ? 'oak' : 'jars';
  return { L, p, st, brush, jars, squirrels, thief, moths, owl, creatures, events: ev, step, objective, cleared, grassAt, hurt, free, near };
}
