// How different drivers fare: node tests/balance.mjs <track>   (prints places and times on each level, and what the rivals do)
import { RaceSim } from '../src/sim/race.js';
import { DRIVERS } from './drivers.mjs';

const ids = process.argv.slice(2).length ? process.argv.slice(2) : ['city', 'planet', 'space'];
for (const id of ids) for (const level of ['cruise', 'racer', 'ace']) {
  const row = [];
  for (const [name, make] of Object.entries(DRIVERS)) {
    const sim = new RaceSim(id, { players: 1, assist: level }), drive = make(), n = {};
    let lead1 = 0, ticks = 0;
    for (let i = 0; i < 60 * 330 && sim.state !== 'finished'; i++) {
      sim.step(1 / 60, [drive(sim.cars[0], sim)]);
      ticks++; if (sim._meta[0].place === 1) lead1++;
      for (const e of sim.consumeEvents()) { const key = (e.carIndex === 0 ? '' : 'rival ') + e.type; n[key] = (n[key] || 0) + 1; }
    }
    const m = sim._meta[0], best = Math.max(...sim._meta.slice(1).map((r) => r.routeProgress)), gap = Math.round(m.routeProgress - best);
    const lead = lead1 / Math.max(1, ticks);
    row.push(`${name} P${m.place} ${m.finishTime?.toFixed(0)}s ${gap > 0 ? '+' : ''}${gap}m, led ${Math.round(lead * 100)}% hop${n.hop || 0} pow${n.power || 0} hit${n.struck || 0} respawn${n.respawn || 0} | rivals pow${n['rival power'] || 0} hit${n['rival struck'] || 0} lost${n['rival respawn'] || 0}`);
  }
  console.log(`${id} ${level}\n  ${row.join('\n  ')}`);
}
