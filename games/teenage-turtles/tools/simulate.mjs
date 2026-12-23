// Plays every stage with the bot and prints how it went. Handy when tuning. node tools/simulate.mjs [react] [viewW]
import { createWorld, step, revive, players } from '../src/sim/world.js';
import { makeBot } from '../src/sim/bot.js';
import { STAGES } from '../src/sim/stages.js';
const react = +(process.argv[2] || 0.35), viewW = +(process.argv[3] || 380);
for (let s = 0; s < STAGES.length; s++) for (const seed of [1, 2, 3]) {
  const W = createWorld({ stage: s, seed, viewW, carry: s ? { score: 0, best: 0, friends: [{ name: 'X' }] } : null }), bot = makeBot({ react });
  let coins = 0, ouch = {}, waves = [];
  while (W.state !== 'clear' && W.t < 1200) { step(W, [bot(W)]); for (const e of W.events) { if (e.type === 'ouch' && e.who === players(W)[0].id) ouch[W.wave] = (ouch[W.wave] || 0) + 1; if (e.type === 'wave' || e.type === 'go') waves.push(e.type[0] + Math.round(W.t)); } if (W.state === 'over') { coins++; revive(W); } }
  console.log(STAGES[s].id, seed, W.state, Math.round(W.t) + 's', 'coins', coins, 'ouch', JSON.stringify(ouch), 'perfect', W.perfects, 'best', W.best, 'bites', W.bites, 'score', W.score, waves.join(' '), W.state === 'clear' ? '' : `x${players(W)[0].x | 0} cam${W.cam | 0} ${W.enemies.map(e => e.type + e.state)}`);
}
