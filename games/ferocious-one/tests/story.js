// The whole story, played by the bot one chapter at a time. Each chapter says whether it worked.
import yard, { LIMBS } from '../src/yard.js';
import { Bot } from './bot.js';
const along = (l, t) => [0, 1, 2].map(k => l.a[k] + (l.b[k] - l.a[k]) * t);
export function play(seed, check) {
  const b = new Bot(seed), s = b.sim, st = s.st, down = id => s.brush.find(q => q.id === id).hp <= 0;
  /* jar 1: tear away the tangle and reach into the toppled pot */
  b.walk(-4, 31.5); b.walk(-17, 16.5, 1); b.face(-19.7, 17.7); b.swipes(3); check(down('pot1'), 'the first tangle tears'); b.walk(-19.3, 18.2, 1, 4); b.face(-22, 21); b.swipes(2); check(b.walk(-22.3, 21.7, 1, 6), 'Tiger fits in the pot'); b.face(-24.2, 23.7); b.swipes(3); check(st.freed === 1, 'the pot jar opens');
  /* jar 2: climb the blanket, pounce from the chair to the table, push the jar off */
  b.walk(-17, 15.5, 1.2); b.walk(-4, 31, 1.5); b.walk(4, 41.5, 1.5); b.face(13.5, 41.5); b.i.my = 1; check(b.run(9, () => b.p.y > 11.4 && !b.p.climbing), 'the chair can be climbed'); b.still(1); b.face(27.8, 41.5); b.leap(.8); check(b.p.y > 8 && b.far(27.8, 41.5) < 6.5, 'a pounce reaches the table');
  for (let k = 0; k < 10 && st.freed < 2; k++) { const j = s.jars[1]; b.walk(j.x - 1.6, j.z, .5, 2, false); b.face(j.x, j.z); b.swipes(1); b.still(.5); } check(st.freed === 2, 'the table jar breaks when it falls');
  /* jar 3: find the old thief three times */
  b.walk(18, 33, 1.5); b.walk(-4, 31, 1.5); b.walk(-13, 25, 2); b.walk(-20, 14, 2); for (let k = 0; k < 8 && s.thief.jar; k++) { const t = s.thief; check(b.run(14, () => t.inside), 'the thief reaches a hiding place'); const h = yard.hides[t.at], n = t.found; b.walk(h.x, h.z, 5.4, 30); for (let q = 0; q < 6 && t.found === n && t.jar; q++) { b.face(h.x, h.z); b.i.my = 1; b.run(.35); b.i.my = 0; b.face(h.x, h.z); b.swipes(1); } }
  check(!s.thief.jar, 'the thief drops the jar'); { const j = s.jars[2]; for (let k = 0; k < 4 && !j.free; k++) { b.walk(j.x, j.z, 1.6, 6); b.face(j.x, j.z); b.swipes(1); } } check(st.freed === 3, 'the thief jar opens');
  /* up the oak */
  b.walk(-26, -14, 2); b.walk(-14, -20, 2); b.walk(0, -27, 2); b.walk(13, -31, 1.5); b.still(7); check(st.vine === 1 && s.objective() === 'oak', 'the vine grows down'); b.walk(13, -34, 1); b.face(13, -42); b.i.my = 1; check(b.run(9, () => b.p.y > 13.5 && b.p.grounded), 'the vine leads to the first branch'); b.i.my = 0;
  { const [x, , z] = along(LIMBS[0], .45), [x2, , z2] = along(LIMBS[0], .93), [x3, , z3] = along(LIMBS[1], .8); b.walk(x, z, .6, 6, false); check(b.walk(x2, z2, .8, 8, false) && b.p.y > 15, 'the branch can be walked'); b.still(.3); b.face(x3, z3); b.leap(.85); b.still(.5); check(b.p.y > 15, 'a pounce reaches the second branch'); }
  { const [x, , z] = along(LIMBS[1], .75), [x2, , z2] = along(LIMBS[1], .22); b.walk(x, z, .7, 5, false); b.walk(27.6, -36.1, .7, 4, false); b.face(25, -37); b.swipes(4); check(down('limb'), 'the tangle on the branch tears'); b.walk(x2, z2, .9, 8, false); b.face(12, -42); b.i.my = 1; check(b.run(10, () => b.p.y > 32.9 && b.p.grounded), 'the ivy leads to the crown'); b.i.my = 0; }
  /* the owl, then the queen */
  check(s.objective() === 'owl', 'the owl defends the crown'); b.walk(13, -40, .6, 5, false); for (let k = 0; k < 60 && st.repelled < 3; k++) { const o = s.owl; b.run(6, () => o.state === 'dive' && o.t > 1); b.face(o.x, o.z); b.swipes(1); } check(st.repelled >= 3, 'three swipes drive off the owl');
  b.walk(10.5, -42.2, .5, 5, false); b.face(10.5, -44); b.swipes(4); check(st.won, 'the queen is free'); return b;
}
