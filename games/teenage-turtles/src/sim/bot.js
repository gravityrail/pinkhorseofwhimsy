// Plays the game: proves every stage can be won, and runs the attract-mode demo.
// `react` is how long after a warning starts it may respond, so fairness can be tested at human speed.
import { hidden, active, matesOf, move, bobTarget, biteTarget, rnd } from './world.js';

export function makeBot({ player = 0, react = 0.35, lead = 0.16, useBite = true, useHide = true } = {}) {
  let tapB = 0, tapC = 0, holdTill = 0;
  return W => {
    const p = W.turtles.find(t => t.player === player), out = { x: 0, y: 0, hide: false, bite: false, bob: false };
    if (!p || !active(p)) return out;
    const tap = k => { if (k === 'bite') { if (W.t > tapB) { out.bite = true; tapB = W.t + 0.12; } } else if (W.t > tapC) { out.bob = true; tapC = W.t + 0.5; } };
    if (p.state === 'flip') { out.x = Math.floor(W.t * 8) % 2 ? 1 : -1; return out; }
    // Threats: when will something land on us?
    let soon = 9, dodge = null;
    for (const e of W.enemies) {
      const m = move(e);
      if (e.state === 'wind' && e.st >= Math.min(react, e.wind * 0.6)) {
        const dx = Math.abs(e.x - p.x), dz = Math.abs(e.z - p.z), left = e.wind - e.st;
        if (m.answer === 'move') { if (dx < m.range + 14) dodge = e; }
        else if (m.answer === 'hide' && !m.shot && e.move !== 'bomb' && e.move !== 'charge' && dx < m.range + 10 && dz < m.depth + 4) soon = Math.min(soon, left);
      }
      if (e.state === 'run' && (p.x - e.x) * e.face > -10 && Math.abs(e.z - p.z) < m.depth + 4) soon = Math.min(soon, (Math.abs(p.x - e.x) - 16) / m.speed);
      if (e.ride && !W.lock && Math.abs(e.x - p.x) < 40 && e.ready) { out.hide = true; }
    }
    for (const s of W.shots) {
      if (s.kind === 'bomb') { if (Math.abs(s.x - p.x) < 52 && Math.abs(s.z - p.z) < 36) { const b = biteTarget(W, p); if (useBite && b && b[0] === 'bomb') { tap('bite'); return out; } soon = Math.min(soon, s.fuse - s.t); } }
      else if (!s.mine && !s.up && (p.x - s.x) * s.vx > -400 && Math.abs(s.z - p.z) < s.depth + 4) soon = Math.min(soon, (Math.abs(p.x - s.x) - 14) / Math.abs(s.vx));
    }
    for (const o of W.things) if (o.type === 'mine' && o.done && o.fuse > 0 && Math.abs(o.x - p.x) < 55) soon = Math.min(soon, o.fuse);
    if (dodge) { // off the line, or a quick nip
      const b = biteTarget(W, p); if (useBite && b && b[0] === 'ankle' && b[1] === dodge && dodge.biteCd <= W.t) { tap('bite'); return out; }
      const up = p.z > dodge.z ? 1 : p.z < dodge.z ? -1 : W.zMax - p.z > p.z ? 1 : -1; out.y = (up > 0 && p.z > W.zMax - 6) ? -1 : (up < 0 && p.z < 6) ? 1 : up; return out;
    }
    if (useHide && soon < lead) holdTill = W.t + soon + 0.12;
    if (W.t < holdTill && !(W.water && Math.hypot(p.vx, p.vz) > 200)) { out.hide = true; return out; }
    if (out.hide || soon < 0.5) return out;
    if (hidden(p)) return out;
    // Useful things to do
    const b = biteTarget(W, p), c = bobTarget(W, p);
    if (c && c[0] === 'wild') { tap('bob'); return out; }
    if (useBite && b && !(b[0] === 'ankle' && b[1].biteCd > W.t && !(b[1].boss && b[1].state === 'dizzy'))) { tap('bite'); return out; }
    const ledge = W.things.find(o => o.type === 'ledge' && !o.done);
    if (ledge && ledge.x - p.x < 60 && W.lock === null) { if (!p.tower.length && matesOf(W, p).length) { if (c) tap('bob'); return out; } }
    const seek = (o, dx = 0) => { out.x = Math.abs(o.x + dx - p.x) > 4 ? Math.sign(o.x + dx - p.x) : 0; out.y = Math.abs(o.z - p.z) > 4 ? Math.sign(o.z - p.z) : 0; if (!out.x && !out.y) out.x = 0.3 * Math.sign(o.x - p.x || 1); };
    const want = W.things.find(o => !o.done && (o.type === 'wild' || ((o.type === 'food' || o.type === 'jelly') && p.hp < p.max)) && Math.abs(o.x - p.x) < (W.water ? 90 : 60) && o.x > W.cam + 14 && o.x < W.cam + W.viewW - 14);
    if (want) { seek(want); return out; }
    if (W.lock !== null) {
      if (W.water) { // torpedo the nearest one that is not about to strike
        const e = W.enemies.filter(e => e.state !== 'ko' && e.state !== 'fly').sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0];
        if (e) { seek(e); if (useHide && p.cur < 1 && p.gap <= 0 && Math.hypot(p.vx, p.vz) > 80 && Math.abs(e.x - p.x) < 110 && Math.abs(e.z - p.z) < 18 && (e.x - p.x) * p.vx > 0) out.hide = true; }
        return out;
      }
      const e = W.enemies.find(e => ['dizzy', 'hop', 'stun'].includes(e.state) && Math.abs(e.x - p.x) < 60) || W.enemies.find(e => e.state === 'wind' && Math.abs(e.x - p.x) < 40);
      if (e && useBite) seek(e);
      else { const cx = W.cam + W.viewW / 2; const far = W.enemies.find(e => !e.boss && Math.abs(e.x - p.x) > 130); if (far) out.x = Math.sign(far.x - p.x); else if (Math.abs(cx - p.x) > 40) out.x = Math.sign(cx - p.x); }
      return out;
    }
    out.x = 1;
    if (W.water) for (const o of W.things) if (o.type === 'mine' && !o.done && o.x > p.x - 10 && o.x - p.x < 70 && Math.abs(o.z - p.z) < 34) out.y = o.z > p.z ? -1 : 1;
    return out;
  };
}
