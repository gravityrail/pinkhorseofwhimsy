// Looks for turn angles that make a circuit join up without touching itself, staying close to the wanted shape.
// node tools/shape.mjs <track> <seconds> stretch=degrees ...   ("last" always takes whatever is left over)
import { TRACK_SPECS, drawCircuit } from '../src/sim/tracks.js';

const [id, seconds, ...wants] = process.argv.slice(2);
const want = Object.fromEntries(wants.map((w) => w.split('=')).map(([k, v]) => [k, Number(v)]));
const total = id === 'planet' ? -360 : id === 'space' ? 720 : 360;
const spec = TRACK_SPECS[id];
const straights = spec.pieces.filter((p) => !p.turn && !p.flex && !p.ramp && !p.gap && !p.loop && !p.twist).map((p) => p.id);
let best = null;
const until = Date.now() + seconds * 1000;
let tried = 0;
while (Date.now() < until) {
  tried++;
  const loose = 5 * Math.ceil(Math.random() * 9);
  const turns = {};
  for (const k in want) turns[k] = want[k] + Math.round(((Math.random() * 2 - 1) * loose) / 5) * 5;
  turns.last = total - Object.values(turns).reduce((a, b) => a + b, 0);
  if (Math.abs(turns.last) < 30 || Math.abs(turns.last) > 170) continue;
  const stretch = Object.fromEntries(straights.map((k) => [k, 0.75 + Math.round(Math.random() * 14) / 20]));
  const pieces = spec.pieces.map((p) => {
    const turn = turns[p.id] ?? p.turn;
    if (turn) return { ...p, turn, len: Math.max(170, Math.round((Math.abs(turn) * (p.id === 'helix' ? 2.3 : 3.3)) / 10) * 10) };
    return { ...p, len: Math.round((p.len * (stretch[p.id] || 1)) / 10) * 10 };
  });
  let path;
  try { path = drawCircuit({ ...spec, pieces }); } catch { continue; }
  if (path.length > 5700) continue;
  const thin = path.filter((_, i) => i % 12 === 0);
  const flex = path.reduce((m, q) => (q.piece.flex ? m.set(q.piece.id, (m.get(q.piece.id) || 0) + 1) : m), new Map());
  if ([...flex.values()].some((v) => v < 100 || v > 560) || [...flex].some(([k]) => spec.pieces.find((p) => p.id === k).fork && path.filter((q) => q.piece.id === k).length < 24 * 0)) continue;
  let ok = true;
  for (let i = 0; ok && i < thin.length; i++) for (let j = i + 9; j < thin.length; j++) {
    if (thin.length - j + i < 9) continue;
    const a = thin[i], b = thin[j];
    const wide = (q) => (q.piece.fork ? 60 : q.piece.w);
    if (Math.hypot(a.x - b.x, a.z - b.z) < (wide(a) + wide(b)) / 2 + 10 && Math.abs(a.y - b.y) < 20) { ok = false; break; }
  }
  if (!ok) continue;
  const forks = path.reduce((n, q) => n + (q.piece.fork ? 1 : 0), 0);
  const cost = Object.keys(want).reduce((c, k) => c + Math.abs(turns[k] - want[k]), 0) + path.length / 60 + Math.max(0, 420 - forks) * 0.5;
  if (!best || cost < best.cost) best = { cost, turns, metres: path.length, pieces, forks };
}
console.log(id, 'tried', tried, best ? JSON.stringify({ cost: Math.round(best.cost), metres: best.metres, forks: best.forks, turns: best.turns, lens: Object.fromEntries(best.pieces.map((p) => [p.id, p.len])) }) : 'nothing fits');
