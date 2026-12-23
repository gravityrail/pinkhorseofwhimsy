// Recorded effects, the sound of the evening, music and the storyteller. Sounds come from the side where they happen.
const BASE = import.meta.env.BASE_URL, bufs = {}, { max, min, hypot, sin, cos, random } = Math; let ac, master, music, sfx, talk, beds = {}, songs = {}, want = null, muted = false, ear = { x: 0, y: 0, z: 0, yaw: 0 }, voice = null; try { muted = localStorage.getItem('ferocious-mute') === '1'; } catch { /* private window */ }
/** Effects and how loud each plays. A name with a number has that many takes. */
const HITS = { step_grass: [4, .26], step_stone: [3, .2], step_wood: [3, .3], step_soil: [3, .22], leap: [2, .5], land: [2, .5], swipe: [3, .5], tear: [2, .7], crash: [1, .8], claw: [3, .4], clink: [2, .6], smash: [1, .9], freed: [1, .75], bloom: [1, .6], chatter: [3, .55], scurry: [2, .4], caught: [2, .6], moth: [1, .55], hoot: [2, .55], screech: [1, .85], wings: [2, .8], hurt: [1, .7], hiss: [1, .8], sight: [1, .5], rustle: [2, .55], laugh: [1, .6], vine: [1, .9], purr: [1, .8], meow: [1, .9], nibble: [1, .35] };
const load = f => bufs[f] ||= fetch(`${BASE}audio/${f}.mp3`).then(r => { if (!r.ok) throw new Error(`${f}: ${r.status}`); return r.arrayBuffer(); }).then(b => new Promise((ok, no) => ac.decodeAudioData(b, ok, no))).catch(e => { console.warn('Sound did not load', e.message); return null; });
const gain = (v, to) => { const g = ac.createGain(); g.gain.value = v; g.connect(to); return g; };
export const isMuted = () => muted;
export function setMuted(m) { muted = m; try { localStorage.setItem('ferocious-mute', m ? '1' : '0'); } catch { /* private window */ } if (master) master.gain.setTargetAtTime(m ? 0 : .9, ac.currentTime, .05); }
export const suspend = on => ac && (on ? ac.suspend() : ac.resume());
/** Call from a tap or key press, which browsers need before any sound. */
export function start() {
  if (ac) { ac.resume(); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = new AC(); const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.connect(ac.destination); master = gain(muted ? 0 : .9, comp); music = gain(.5, master); sfx = gain(.85, master); talk = gain(1.15, master);
  for (const [n, [k]] of Object.entries(HITS)) for (let i = 1; i <= k; i++) load(`s/${n}${k > 1 ? i : ''}`); for (const n of ['dusk', 'night', 'brush']) bed(n);
}
async function bed(n) { const b = await load('a/' + n); if (!b) return; const s = ac.createBufferSource(), g = gain(0, sfx); s.buffer = b; s.loop = true; s.loopStart = .06; s.loopEnd = b.duration - .06; s.connect(g); s.start(0, random() * b.duration); beds[n] = { g, s }; }
/** Every frame: how dark it is, and how fast Tiger is pushing through grass. */
export function air(dusk, brush, on = 1) { if (!ac) return; const t = ac.currentTime, set = (n, v, k = .5) => beds[n]?.g.gain.setTargetAtTime(v, t, k); set('dusk', (1 - dusk * .8) * .5 * on); set('night', (.12 + dusk * .5) * on); set('brush', min(1, brush) * .75 * on, .06); if (beds.brush) beds.brush.s.playbackRate.setTargetAtTime(.85 + min(1, brush) * .3, t, .1); }
export const listen = (x, y, z, yaw) => { ear = { x, y, z, yaw }; };
/** Plays an effect. at: where it happens; rate: pitch; vol: extra loudness. */
export function play(n, { at, rate = 1, vol = 1, delay = 0 } = {}) {
  const h = HITS[n]; if (!h || !ac || ac.state !== 'running') return; load(`s/${n}${h[0] > 1 ? 1 + Math.floor(random() * h[0]) : ''}`).then(b => { if (!b) return; const s = ac.createBufferSource(), g = gain(h[1] * vol, sfx); s.buffer = b; s.playbackRate.value = rate * (.94 + random() * .12); let out = g; if (at) { const dx = at.x - ear.x, dz = at.z - ear.z, d = hypot(dx, dz, at.y - ear.y); g.gain.value *= 1 / (1 + (d / 9) ** 1.6); if (ac.createStereoPanner && d > .5) { const p = ac.createStereoPanner(); p.pan.value = max(-.85, min(.85, (dx * cos(ear.yaw) - dz * sin(ear.yaw)) / max(d, 2))); s.connect(p).connect(g); out = null; } } if (out) s.connect(g); s.start(ac.currentTime + delay); });
}
/** theme (once, under the opening), wander, hunt, end, or null. Songs fade into each other. */
export async function song(n, fade = 1.6) { if (!ac || want === n) return; want = n; for (const k in songs) if (k !== n) { const o = songs[k]; o.g.gain.setTargetAtTime(0, ac.currentTime, fade / 3); setTimeout(() => { try { o.s.stop(); } catch { /* over */ } }, fade * 1500 + 500); delete songs[k]; } if (!n) return; const b = await load('m/' + n); if (!b || want !== n || songs[n]) return; const s = ac.createBufferSource(), g = gain(0, music); s.buffer = b; s.loop = n !== 'theme' && n !== 'end'; if (s.loop) { s.loopStart = .05; s.loopEnd = b.duration - .05; } s.connect(g); s.start(); g.gain.setTargetAtTime(1, ac.currentTime, n === 'theme' ? .05 : fade / 3); songs[n] = { s, g }; }
export function hush() { if (voice) { try { voice.stop(); } catch { /* over */ } voice = null; music?.gain.setTargetAtTime(.5, ac.currentTime, .4); } }
/** The storyteller. Resolves with how long the line lasts, in seconds, or 0 without sound. */
export async function speak(n) { hush(); if (!ac) return 0; const b = await load('v/' + n); if (!b) return 0; hush(); const s = voice = ac.createBufferSource(); s.buffer = b; s.connect(talk); music.gain.setTargetAtTime(.2, ac.currentTime, .25); s.onended = () => { if (voice === s) { voice = null; music.gain.setTargetAtTime(.5, ac.currentTime, .6); } }; s.start(); return b.duration; }
export const talking = () => !!voice, ready = n => load(n);
