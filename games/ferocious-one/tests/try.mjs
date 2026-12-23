import { Bot } from './bot.js';
const b = new Bot(+process.argv[2] || 7), s = b.sim, say = (...a) => console.log(...a, '|', b.at());
b.walk(-4, 31.5); say('pot front', b.walk(-17, 16.5, 1)); b.face(-19.7, 17.7); b.swipes(3); say('1', b.log.filter(e => e.type === 'cleared').map(e => e.id)); b.walk(-19.3, 18.2, 1, 4); b.face(-22, 21); b.swipes(2);
say('in pot', b.walk(-22.3, 21.7, 1, 6), b.log.filter(e => e.type === 'cleared').map(e => e.id)); b.face(-24.2, 23.7); b.swipes(3); say('FREED', s.st.freed);
b.walk(-17, 15.5, 1.2); b.walk(-4, 31, 1.5); say('patio', b.walk(4, 41.5, 1.5)); b.face(13.5, 41.5); b.i.my = 1; b.run(9, () => b.p.y > 11.4 && !b.p.climbing); b.i.my = 0; b.still(1); say('chair top');
b.face(27.8, 41.5); b.leap(.8); say('table?'); b.walk(26.5, 41.2, .5, 4); b.face(28.6, 41); for (let k = 0; k < 8 && s.st.freed < 2; k++) { const j = s.jars[1]; b.walk(j.x - 1.6, j.z, .5, 2, false); b.face(j.x, j.z); b.swipes(1); b.still(.5); } say('FREED', s.st.freed, JSON.stringify([s.jars[1].x, s.jars[1].y, s.jars[1].z].map(v => +v.toFixed(1))));

b.walk(18, 33, 1.5); 
const hunt = () => { for (let k = 0; k < 8 && s.thief.jar; k++) { const t = s.thief; const w = b.run(12, () => t.inside); if (!w) console.log('thief lost', t.state, t.x, t.z, t.next); const h = s.L.hides[t.at]; b.walk(h.x, h.z, h.prop === 'log' ? 5.6 : 5.2, 30); b.face(h.x, h.z); const n = t.found; for (let q = 0; q < 6 && t.found === n && t.jar; q++) { b.i.my = 1; b.run(.35); b.i.my = 0; b.face(h.x, h.z); b.swipes(1); } say('hunt', h.prop, t.found); } };
b.walk(-4, 31, 1.5); b.walk(-13, 25, 2); b.walk(-20, 14, 2); hunt(); const j = s.jars[2]; b.walk(j.x, j.z, 1.6, 8); b.face(j.x, j.z); b.swipes(2); say('FREED', s.st.freed);
b.walk(-26, -14, 2); b.walk(-14, -20, 2); b.walk(0, -27, 2); b.walk(13, -31, 1.5); b.still(6); say('vine', s.st.vine, s.objective());
b.walk(13, -34, 1); b.face(12, -42); b.i.my = 1; for (let k = 0; k < 12; k++) { b.run(.5); say(' oak', k); }
