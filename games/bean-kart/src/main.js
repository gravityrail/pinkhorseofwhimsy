import * as THREE from 'three';
import { Town } from './town.js';
import { buildWorld, makeSky, THEMES, uniforms } from './world.js';
import { buildLandmarks, LANDMARKS } from './landmarks.js';
import { makeRacer, animateRacer, makeSquirrel, makeBone, makeCar, CAST } from './critters.js';
import { Kart, Rival, speedProfile, TOP, BOOST } from './kart.js';
import { COURSES } from './courses.js';
import { Puffs, PawTrail, Skids, Snow } from './fx.js';
import { input, initInput, poll, isTouch } from './input.js';
import { Kit, rand, sign, canvas, tex } from './kit.js';
import * as snd from './audio.js';

const $ = id => document.getElementById(id), BASE = import.meta.env.BASE_URL, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const wrapA = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
const fmt = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('bk-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('bk-' + k, JSON.stringify(v)); } catch { /* private mode */ } } };

const renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.NeutralToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
let ratio = Math.min(devicePixelRatio || 1, 2);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(62, 1, .5, 4200); scene.fog = new THREE.Fog(0xffffff, 200, 1500);
const hemi = new THREE.HemisphereLight(0xffffff, 0x888866, 1), sun = new THREE.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -75, right: 75, top: 75, bottom: -75, near: 10, far: 420 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .06; scene.add(hemi, sun, sun.target);
const sky = makeSky(scene);
function resize() { renderer.setPixelRatio(ratio); renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); const h = innerHeight * ratio / (2 * Math.tan(cam.fov * Math.PI / 360)); if (puffs) puffs.m.uniforms.h.value = snow.u.h.value = h; }

let town, world, marks, bean, kart, puffs, trail, skids, snow, mapImg, theme = store.get('theme', 'day'), mode = null, paused = false, menuOpen = true, T = 0;
const racers = {}, S = { bark: 0, barkCd: 0, shake: 0, camA: 0, camY: 0, camD: 6, look: new THREE.Vector3(), slow: 0 };
const group = new THREE.Group(); scene.add(group); // per-mode objects

function setTheme(id) {
  theme = id; store.set('theme', id); const t = THEMES[id], u = sky.u;
  u.top.value.set(t.top); u.mid.value.set(t.mid); u.low.value.set(t.low); u.sunC.value.set(t.sun); u.sun.value.set(...t.dir).normalize(); u.stars.value = t.snow; sun.color.set(t.sun); sun.intensity = t.sunI; hemi.color.set(t.hemi); hemi.groundColor.set(t.ground); hemi.intensity = t.hemiI; scene.fog.color.set(t.fog); scene.fog.near = t.near; scene.fog.far = t.far; renderer.toneMappingExposure = t.exp; uniforms.snow.value = t.snow;
  world.facadeMats.forEach(m => { m.emissiveIntensity = t.win; }); world.paneMat.emissiveIntensity = t.win > .5 ? .85 : 0; world.lampGlow.color.set(t.win > .5 ? 0xffdf9a : 0xf4eee0); world.setBulbs(!!t.snow); world.xmasTree.visible = !!t.snow; snow.o.visible = !!t.snow; snd.setTheme(id);
}

// ---- boot ------------------------------------------------------------------
async function boot() {
  let done = 0; const say = t => { $('loadText').textContent = t + '…'; done++; $('bar').firstElementChild.style.width = Math.min(100, done * 13) + '%'; };
  say('Fetching the map of Grass Valley'); const get = async (f, k) => { const r = await fetch(BASE + 'data/' + f); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r[k](); };
  const [json, h, far, trees] = await Promise.all([get('town.json', 'json'), get('height.bin', 'arrayBuffer'), get('far.bin', 'arrayBuffer'), get('trees.bin', 'arrayBuffer')]);
  town = new Town(json, new Int16Array(h), new Uint16Array(trees));
  world = await buildWorld(scene, town, BASE + 'data/ground.jpg', new Int16Array(far), say);
  say('Polishing the Del Oro'); await new Promise(r => setTimeout(r)); marks = buildLandmarks(town, world, scene);
  say('Fluffing the dog'); await new Promise(r => setTimeout(r));
  puffs = new Puffs(scene); trail = new PawTrail(scene); skids = new Skids(scene); snow = new Snow(scene);
  bean = makeRacer('bean', true); scene.add(bean.root); kart = new Kart(town); mapImg = drawMap(); town.ramps = [];
  setTheme(THEMES[theme] ? theme : 'day'); addEventListener('resize', resize); resize();
  initInput({ bark, reset: respawn, pause: () => { if (mode && !mode.over) paused ? resume() : pause(); }, mute: () => snd.setMuted(!snd.isMuted()), nav, touch: () => { if (mode && !menuOpen) $('touch').hidden = false; } });
  $('btnPause').onclick = pause; document.addEventListener('visibilitychange', () => { if (document.hidden && !window.__bk && mode && !paused && !mode.over) pause(); snd.suspend(document.hidden); });
  addEventListener('pointerdown', () => snd.start(), { once: true }); addEventListener('keydown', () => snd.start(), { once: true });
  title(); renderer.compile(scene, cam); last = performance.now(); requestAnimationFrame(frame); $('load').classList.add('done'); setTimeout(() => $('load').remove(), 600);
  if (new URLSearchParams(location.search).has('debug')) window.__bk = { town, kart, S, cam, scene, renderer, begin, setTheme, get mode() { return mode; }, tick: (n, i) => { for (let k = 0; k < n; k++) update(1 / 60, i); }, LANDMARKS, input, hold: v => { paused = v; S.snap = true; render(1 / 60); hudT = 1; hud(1); }, auto: sec => { const log = []; for (let t = 0; t < sec * 60; t++) { const P = mode.mapPath(), i = mode.rivals ? mode.idx : mode.ri; let st = 0, gas = 1, brake = 0; if (P) { const j = i + 2 + Math.floor(Math.abs(kart.speed) / 9), q = P[mode.rivals ? j % P.length : Math.min(P.length - 1, j)], d = wrapA(Math.atan2(q.x - kart.x, q.z - kart.z) - kart.a); st = d * 2.4; const v = Math.abs(d) > .5 ? 12 : Math.abs(d) > .22 ? 20 : 34; gas = kart.speed < v ? 1 : 0; brake = kart.speed > v + 4 ? 1 : 0; } update(1 / 60, { steer: clamp(st, -1, 1), gas, brake, drift: false, zoom: false }); if (mode?.over) break; } return { x: kart.x, z: kart.z, v: kart.speed, prog: mode.prog, lap: mode.lap, place: mode.place, time: mode.time, over: mode.over }; }, frame: () => render(1 / 60) };
}
function drawMap() {
  return canvas(town.w / 2, town.h / 2, g => {
    g.fillStyle = '#6f8f54'; g.fillRect(0, 0, 9999, 9999); g.setTransform(.5, 0, 0, .5, -town.x0 / 2, -town.z0 / 2); g.lineCap = g.lineJoin = 'round';
    g.strokeStyle = '#4c94a8'; g.lineWidth = 6; for (const c of town.creeks) { g.beginPath(); c.p.forEach(p => g.lineTo(...p)); g.stroke(); } g.fillStyle = '#4c94a8'; for (const c of town.ponds) { g.beginPath(); c.p.forEach(p => g.lineTo(...p)); g.fill(); }
    g.fillStyle = '#c9b48e'; for (const b of town.buildings) { g.fillStyle = b.lm ? '#b5563f' : '#cbb995'; g.beginPath(); b.p.forEach(p => g.lineTo(...p)); g.fill(); }
    for (const w of [...town.ways].sort((a, b) => a.w - b.w)) { g.strokeStyle = w.c === 'motorway' ? '#f3b23c' : w.c === 'service' ? '#ddd6c4' : '#fffaf0'; g.lineWidth = w.w; g.beginPath(); w.n.forEach(n => g.lineTo(...town.nodes[n])); g.stroke(); }
  });
}

// ---- menus -------------------------------------------------------------------
let menuBack = null;
function menu(html, { dim = true, back = null } = {}) {
  const m = $('menu'); m.innerHTML = html; m.className = 'on' + (dim ? ' dim' : ''); menuOpen = true; menuBack = back; m.scrollTop = 0; $('touch').hidden = true; for (const b of m.querySelectorAll('button')) b.addEventListener('click', () => snd.play.ui()); setFocus(m.querySelector('.sel') || m.querySelector('button'), true); return m;
}
function closeMenu() { $('menu').className = ''; $('menu').innerHTML = ''; menuOpen = false; $('touch').hidden = !isTouch(); }
function setFocus(b, quiet) { document.querySelectorAll('#menu .focus').forEach(x => x.classList.remove('focus')); if (!b) return; b.focus({ preventScroll: quiet }); if (!quiet) b.classList.add('focus'); }
function nav(dir) {
  if (!menuOpen) return false; const bs = [...$('menu').querySelectorAll('button')], cur = bs.includes(document.activeElement) ? document.activeElement : bs[0]; if (!cur) return true;
  if (dir === 'ok') { cur.click(); return true; }
  const c = cur.getBoundingClientRect(), cx = c.left + c.width / 2, cy = c.top + c.height / 2; let best = null, bd = 1e9;
  for (const b of bs) { if (b === cur) continue; const r = b.getBoundingClientRect(), dx = r.left + r.width / 2 - cx, dy = r.top + r.height / 2 - cy, [a, o] = dir === 'left' ? [-dx, dy] : dir === 'right' ? [dx, dy] : dir === 'up' ? [-dy, dx] : [dy, dx]; if (a < 8) continue; const d = a + Math.abs(o) * 2.2; if (d < bd) { bd = d; best = b; } }
  setFocus(best || cur); return true;
}
const MODES = {
  race: { icon: '🏁', name: 'Grand Prix', text: 'Race Tiger, Major the Bear and the gang on four real street circuits.' },
  pasty: { icon: '🥟', name: 'Pasty Express', text: 'Deliver hot Cornish pasties across town before the clock runs out.' },
  sniff: { icon: '🐾', name: 'Sniff Around', text: 'Explore freely. Find 18 landmarks, 50 golden bones and a lot of squirrels.' },
};
const DIFF = { pup: ['Puppy', .84], good: ['Good Dog', .95], wild: ['Zoomies!', 1.05] };
const pick = { mode: 'race', course: store.get('course', 'mill'), diff: store.get('diff', 'good') };
function title() {
  endMode(); const f = store.get('stamps', []).length;
  const m = menu(`<div class="logo"><span>BEAN</span><span>KART</span></div><p class="sub">One very fluffy dog. One real town: Grass Valley, California.</p><div class="gap"></div>
    <div class="row">${Object.entries(MODES).map(([k, v]) => `<button class="pick" data-m="${k}"><em>${v.icon}</em><b>${v.name}</b><small>${v.text}</small></button>`).join('')}</div>
    <div class="row"><button class="go alt" data-p>📖 Passport ${f}/${LANDMARKS.length}</button><button class="go alt" data-mute>${snd.isMuted() ? '🔇 Sound off' : '🔊 Sound on'}</button><button class="go alt" data-home>🐴 Arcade</button></div>
    <p class="keys"><kbd>↑↓←→</kbd> / <kbd>WASD</kbd> drive · <kbd>Space</kbd> drift · <kbd>Shift</kbd> zoomies · <kbd>B</kbd> bark / use item · <kbd>R</kbd> reset · <kbd>P</kbd> pause</p>
    <p class="credit">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> · Elevation: Mapzen/AWS Terrain Tiles, USGS 3DEP</p>`, { dim: false }); m.classList.add('title');
  m.querySelectorAll('[data-m]').forEach(b => { b.onclick = () => { pick.mode = b.dataset.m; setup(); }; }); m.querySelector('[data-p]').onclick = passport; m.querySelector('[data-home]').onclick = () => { location.href = '/arcade/'; }; m.querySelector('[data-mute]').onclick = e => { snd.setMuted(!snd.isMuted()); e.currentTarget.textContent = snd.isMuted() ? '🔇 Sound off' : '🔊 Sound on'; };
}
function setup() {
  const race = pick.mode === 'race', best = store.get('best', {});
  const m = menu(`<h1>${MODES[pick.mode].icon} ${MODES[pick.mode].name}</h1>
    ${race ? `<div class="row">${COURSES.map(c => `<button class="pick ${c.id === pick.course ? 'sel' : ''}" data-c="${c.id}"><em>${c.icon}</em><b>${c.name}</b><small>${c.blurb}<br>${c.laps > 1 ? c.laps + ' laps' : '1 big lap'}${best[c.id] ? ` · Best ${fmt(best[c.id])}` : ''}</small></button>`).join('')}</div><div class="row">${Object.entries(DIFF).map(([k, v]) => `<button class="chip ${k === pick.diff ? 'sel' : ''}" data-d="${k}">${v[0]}</button>`).join('')}</div>` : `<p class="sub">${pick.mode === 'pasty' ? `Follow the paw prints to each customer. Every delivery buys more time. Best: $${store.get('pasty', 0)}` : 'No clock, no rivals. Bark at squirrels, hit the ramps and fill your passport.'}</p>`}
    <div class="row">${Object.entries(THEMES).map(([k, v]) => `<button class="chip ${k === theme ? 'sel' : ''}" data-t="${k}">${v.icon} ${v.name}</button>`).join('')}</div>
    <div class="row"><button class="go alt" data-b>← Back</button><button class="go" data-go>GO!</button></div>`, { back: title });
  const sel = (q, b) => { m.querySelectorAll(q).forEach(x => x.classList.toggle('sel', x === b)); };
  m.querySelectorAll('[data-c]').forEach(b => { b.onclick = () => { pick.course = b.dataset.c; store.set('course', pick.course); sel('[data-c]', b); }; }); m.querySelectorAll('[data-d]').forEach(b => { b.onclick = () => { pick.diff = b.dataset.d; store.set('diff', pick.diff); sel('[data-d]', b); }; }); m.querySelectorAll('[data-t]').forEach(b => { b.onclick = () => { setTheme(b.dataset.t); sel('[data-t]', b); }; });
  m.querySelector('[data-b]').onclick = title; m.querySelector('[data-go]').onclick = () => begin(pick.mode); setFocus(m.querySelector('[data-go]'), true);
}
function passport() {
  const s = store.get('stamps', []), m = menu(`<h1>📖 Grass Valley Passport</h1><p class="sub">${s.length} of ${LANDMARKS.length} landmarks · ${store.get('bones', []).length} of 50 golden bones · ${store.get('boops', 0)} squirrels booped</p><div class="stamps">${LANDMARKS.map(l => `<div class="stamp ${s.includes(l.id) ? '' : 'no'}"><em>${s.includes(l.id) ? l.icon : '❔'}</em>${l.name}</div>`).join('')}</div><button class="go" data-b>Back</button>`, { back: title });
  m.querySelector('[data-b]').onclick = title;
}
function pause() {
  if (!mode || menuOpen) return; paused = true;
  const m = menu(`<h1>Paws.</h1><div class="row"><button class="go" data-r>Resume</button><button class="go alt" data-s>Restart</button><button class="go alt" data-m>${snd.isMuted() ? '🔇 Sound off' : '🔊 Sound on'}</button><button class="go alt" data-q>Quit</button></div><p class="keys"><kbd>Space</kbd> drift · <kbd>Shift</kbd> zoomies · <kbd>B</kbd> bark / use item · <kbd>R</kbd> back to the road<br>Gamepad: <kbd>A</kbd>/<kbd>RT</kbd> go · <kbd>B</kbd>/<kbd>LT</kbd> brake · <kbd>RB</kbd> drift · <kbd>X</kbd> zoomies · <kbd>Y</kbd> bark</p>`);
  m.querySelector('[data-r]').onclick = resume; m.querySelector('[data-s]').onclick = () => begin(mode.id); m.querySelector('[data-q]').onclick = title; m.querySelector('[data-m]').onclick = e => { snd.setMuted(!snd.isMuted()); e.currentTarget.textContent = snd.isMuted() ? '🔇 Sound off' : '🔊 Sound on'; };
}
function resume() { paused = false; closeMenu(); last = performance.now(); }

// ---- HUD bits ------------------------------------------------------------------
let toastT = 0, cardT = 0; const setText = (id, t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; };
function toast(t, s = 2) { $('toast').textContent = t; $('toast').classList.add('on'); toastT = s; }
function big(t) { const b = $('big'); b.textContent = t; b.classList.remove('bang'); void b.offsetWidth; b.classList.add('bang'); }
function card(l) { $('card').hidden = false; $('card').innerHTML = `<em>${l.icon}</em><div><h3>${l.name}</h3><p>${l.fact}</p><q>${l.bean}</q></div>`; $('card').style.animation = 'none'; void $('card').offsetWidth; $('card').style.animation = ''; cardT = 9; }

// ---- mode plumbing ---------------------------------------------------------------
function endMode() { mode = null; paused = false; group.clear(); Object.values(racers).forEach(r => { r.root.visible = false; }); town.ramps = []; trail.hide(); $('hud').hidden = true; $('card').hidden = true; traffic.length = 0; squirrels.length = 0; kart.reset(2, -8, Math.PI); kart.meter = 50; S.t0 = T; }
const traffic = [], squirrels = [];
const ITEMS = { ball: '🎾', mud: '💩', steak: '🥩', howl: '📣' };

class Mode {
  constructor(id) { this.id = id; this.time = 0; this.treats = []; this.boxes = []; this.pads = []; this.muds = []; this.balls = []; this.combo = 0; this.item = null; this.go = true; }
  /** Straight stretches of a path, as indices. */
  straights(P, need = 9) { const out = []; for (let i = 6; i < P.length - 6; i += 3) { const a = P[i - 4], b = P[i], c = P[(i + need) % P.length], h1 = Math.atan2(b.x - a.x, b.z - a.z), h2 = Math.atan2(c.x - b.x, c.z - b.z); if (Math.abs(wrapA(h2 - h1)) < .09) out.push(i); } return out; }
  addTreats(list) { const g = makeBone(false, .5), mesh = g.children[0]; this.tm = new THREE.InstancedMesh(mesh.geometry, mesh.material, list.length); this.tm.frustumCulled = false; group.add(this.tm); this.treats = list.map(p => ({ ...p, t: 0 })); }
  addRamp(x, z, a, w = 4, len = 7, h = 1.9) { const y = town.surface(x, z).h - .1, r = { x, z, a, w, len, h, y }; town.ramps.push(r); const g = new THREE.BufferGeometry(), W = w / 2, p = [[-W, 0, 0], [W, 0, 0], [W, h, len], [-W, h, len], [-W, -1, len], [W, -1, len], [-W, -1, 0], [W, -1, 0]], f = [[0, 2, 1], [0, 3, 2], [3, 4, 5], [3, 5, 2], [0, 6, 4], [0, 4, 3], [1, 5, 7], [1, 2, 5]]; g.setAttribute('position', new THREE.Float32BufferAttribute(f.flat().flatMap(i => p[i]), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(f.flat().flatMap(i => [p[i][0] / w + .5, p[i][2] / len]), 2)); g.computeVertexNormals(); const m = new THREE.Mesh(g, Mode.rampMat ||= new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, map: tex(canvas(128, 256, c => { c.fillStyle = '#d99a4e'; c.fillRect(0, 0, 128, 256); c.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 256; i += 22) c.fillRect(0, i, 128, 3); c.fillStyle = '#ff5fa2'; for (const y of [20, 100, 180]) { c.beginPath(); c.moveTo(64, y); c.lineTo(112, y + 46); c.lineTo(112, y + 70); c.lineTo(64, y + 26); c.lineTo(16, y + 70); c.lineTo(16, y + 46); c.fill(); } }), false) })); m.position.set(x, y, z); m.rotation.y = a; m.castShadow = m.receiveShadow = true; group.add(m); return r; }
  addPad(x, z, a) { const h = town.surface(x, z).h, m = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 5).rotateX(-Math.PI / 2), Mode.padMat ||= new THREE.MeshBasicMaterial({ transparent: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -6, map: tex(canvas(128, 192, c => { c.fillStyle = '#ff2f86'; c.fillRect(0, 0, 128, 192); c.fillStyle = '#ffe14d'; for (const y of [10, 70, 130]) { c.beginPath(); c.moveTo(14, y); c.lineTo(64, y + 32); c.lineTo(114, y); c.lineTo(114, y + 20); c.lineTo(64, y + 54); c.lineTo(14, y + 20); c.fill(); } }), true) })); const f = town.surface(x + Math.sin(a) * 2, z + Math.cos(a) * 2).h, b = town.surface(x - Math.sin(a) * 2, z - Math.cos(a) * 2).h; m.position.set(x, h + .1, z); m.rotation.set(-Math.atan2(f - b, 4), a, 0, 'YXZ'); group.add(m); this.pads.push({ x, z, y: h, t: 0 }); }
  common(dt) {
    const o = new THREE.Object3D();
    if (this.tm) { this.treats.forEach((t, i) => { if (t.t > 0) t.t -= dt; const near = Math.abs(t.x - kart.x) + Math.abs(t.z - kart.z) < 420; if (t.t > 0 || !near) o.scale.setScalar(0); else { o.scale.setScalar(1); if (Math.hypot(t.x - kart.x, t.z - kart.z) < 1.9 && Math.abs(t.y - kart.y) < 2.2) { t.t = 12; this.combo++; this.comboT = 1.6; kart.meter = Math.min(100, kart.meter + 5); snd.play.treat(this.combo); sparkle(t.x, t.y + .8, t.z, 6); } } o.position.set(t.x, t.y + .75 + Math.sin(T * 3 + i) * .1, t.z); o.rotation.set(.35, T * 2.4 + i * .3, .5); o.updateMatrix(); this.tm.setMatrixAt(i, o.matrix); }); this.tm.instanceMatrix.needsUpdate = true; }
    if ((this.comboT = (this.comboT || 0) - dt) < 0) this.combo = 0;
    for (const p of this.pads) { p.t -= dt; if (p.t <= 0 && Math.hypot(p.x - kart.x, p.z - kart.z) < 2.6 && Math.abs(p.y - kart.y) < 1.5) { p.t = 1; kart.boost = Math.max(kart.boost, 1.3); snd.play.turbo(); S.shake = .25; } }
    Mode.padMat && (Mode.padMat.map.offset.y = T * 1.6 % 1);
  }
}

// ---- race --------------------------------------------------------------------------
class Race extends Mode {
  constructor(id) {
    super('race'); this.c = COURSES.find(c => c.id === id); let P = town.loop(this.c.pts); const n = P.length;
    // Start on the straightest stretch near the course's first waypoint.
    let b = 0, bs = 1e9; for (let i = -14; i < 40; i++) { let s = 0; for (let k = -9; k < 6; k++) { const q = j => P[((i + k + j) % n + n) % n], h = Math.atan2(q(1).x - q(0).x, q(1).z - q(0).z), h2 = Math.atan2(q(2).x - q(1).x, q(2).z - q(1).z); s += Math.abs(wrapA(h2 - h)); } if (s < bs) { bs = s; b = (i + n) % n; } }
    P = [...P.slice(b), ...P.slice(0, b)]; this.P = P; this.n = n; this.V = speedProfile(P); const skill = DIFF[pick.diff][1], grid = [[-8.4, 1.7], [-6.9, -1.7], [-5.4, 1.7], [-3.9, -1.7], [-2.4, 1.7]], ids = ['griff', 'nugget', 'major', 'pinky', 'tiger'];
    this.rivals = ids.map((r, i) => { const v = new Rival(town, P, this.V, r, grid[i][1], skill * (CAST[r].speed || 1) * (1 + (i - 2) * .008)); v.lap = -1; v.s = n + grid[i][0]; v.step(0, 0, false); const q = v.at(v.s, v.lane); v.a = q.h; v.y = town.surface(q.x, q.z, q.y + 1.6).h; const m = racers[r] ||= makeRacer(r); if (!m.root.parent) scene.add(m.root); m.root.visible = true; v.m = m; return v; });
    const g = this.rivals[0].at(n - 10, -1.7); kart.reset(g.x, g.z, g.h, g.y + 1.6); this.idx = n - 10; this.lap = -1; this.go = false; this.count = 3.9; this.lost = 0;
    const lane = (i, l) => { const q = this.rivals[0].at(i, l); return { x: q.x, z: q.z, y: town.surface(q.x, q.z, q.y + 1.6).h, a: q.h }; }, r = rand(id.length * 77 + n), tr = [];
    for (let i = 12; i < n - 8; i += 21) { const l = (r() - .5) * 5, l2 = (r() - .5) * 5; for (let k = 0; k < 5; k++) tr.push(lane(i + k * 1.2, lerp(l, l2, k / 4))); } this.addTreats(tr);
    for (let i = 30; i < n - 14; i += Math.max(48, Math.round(n / 9))) for (const l of [-2.6, 0, 2.6]) { const q = lane(i, l), m = boxMesh(); m.position.set(q.x, q.y + 1, q.z); group.add(m); this.boxes.push({ ...q, m, t: 0 }); }
    const st = this.straights(P).filter(i => i > 16 && i < n - 24); let prev = -99, alt = 0; for (const i of st) { if (i - prev < 34) continue; prev = i; const q = lane(i, (alt % 4 < 2 ? 1 : -1) * 2); if (alt++ % 2) this.addPad(q.x, q.z, q.a); else if (Math.abs(P[i].y - P[(i + 6) % n].y) < 1.6) this.addRamp(q.x, q.z, q.a, 3.6, 6, 1.5); }
    this.gate(); this.finish = []; this.place = 6;
  }
  gate() { const a = this.rivals[0].at(0, 0), G = new THREE.Group(), k = new Kit(); for (const s of [-1, 1]) { k.cyl(s * 6.6, -1, 0, .28, .28, 8, '#e23b3b', 10); k.ball(s * 6.6, 7.2, 0, .55, '#ffc93c'); } for (let i = 0; i < 22; i++) for (let j = 0; j < 2; j++) k.box(-6.3 + i * .6, .01, j * .6 - .3, .6, .02, .6, (i + j) % 2 ? '#111' : '#fff'); G.add(k.mesh(world.plain, world.glow)); const s = sign('🐾 ' + this.c.name.toUpperCase() + ' 🐾', 13, 1.7, { bg: '#e23b3b', fg: '#fff4dc', font: 'Arial Rounded MT Bold, system-ui, sans-serif', weight: 900 }); s.position.set(0, 6, .05); const b = s.clone(); b.rotation.y = Math.PI; b.position.z = -.05; G.add(s, b); G.position.set(a.x, town.surface(a.x, a.z, a.y + 1.6).h, a.z); G.rotation.y = a.h; group.add(G); }
  get prog() { return this.lap * this.n + this.idx + this.frac; }
  update(dt) {
    const P = this.P, n = this.n;
    if (!this.go) { const c = Math.ceil(this.count); this.count -= dt; const d = Math.ceil(this.count); if (d !== c && d > 0 && d < 4) { big(d); snd.play.count(false); } if (this.count <= 0) { this.go = true; big('ZOOM!'); snd.play.count(true); snd.bark(true); S.bark = 1; if (input.gas && this.rev > .1 && this.rev < 1.1) { kart.boost = 1; toast('Perfect start!'); } } this.rev = input.gas ? (this.rev || 0) + dt : 0; }
    else if (!this.over) this.time += dt;
    this.common(dt); this.frac ||= 0;
    for (let k = 0; k < 12; k++) { const a = P[(this.idx + 1) % n], b = P[this.idx]; if (Math.hypot(kart.x - a.x, kart.z - a.z) < Math.hypot(kart.x - b.x, kart.z - b.z)) { this.idx++; if (this.idx >= n) { this.idx = 0; this.lapDone(); } } else break; }
    let bi = -1, bd = 14; for (let k = 3; k < 40; k++) { const q = P[(this.idx + k) % n], d = Math.hypot(kart.x - q.x, kart.z - q.z); if (d < bd) { bd = d; bi = k; } } if (bi > 0) { const j = this.idx + bi; if (j >= n) this.lapDone(); this.idx = j % n; }
    for (let k = 0; k < 3; k++) { const j = (this.idx - 1 + n) % n; if (Math.hypot(kart.x - P[j].x, kart.z - P[j].z) < Math.hypot(kart.x - P[this.idx].x, kart.z - P[this.idx].z)) { if (this.idx === 0) this.lap--; this.idx = j; } else break; }
    const p = P[this.idx], q = P[(this.idx + 1) % n], h = Math.atan2(q.x - p.x, q.z - p.z); this.frac = clamp(((kart.x - p.x) * Math.sin(h) + (kart.z - p.z) * Math.cos(h)) / 4, -.5, .99); const off = Math.hypot(kart.x - p.x, kart.z - p.z);
    this.lost = off > 26 || (Math.abs(wrapA(kart.a - h)) > 2.2 && kart.speed > 4) ? this.lost + dt : 0; $('wrong').classList.toggle('on', this.lost > 1.2); if (this.lost > 7 && off > 50) respawn();
    trail.show(P, this.idx, true, T, town);
    for (const r of this.rivals) {
      r.step(dt, this.prog, this.go); if (r.lap >= this.c.laps && !r.done) { r.done = this.time; if (!this.over) this.finish.push({ n: r.m.name, t: r.done, id: r.id }); }
      const dx = kart.x - r.x, dz = kart.z - r.z, d = Math.hypot(dx, dz); if (d < 2 && Math.abs(kart.y - r.y) < 1.6) { const nx = dx / (d || 1), nz = dz / (d || 1); kart.x = r.x + nx * 2; kart.z = r.z + nz * 2; if (kart.shield > 0 || kart.zooming) { if (r.hit(1)) { snd.play.spin(); sparkle(r.x, r.y + 1, r.z, 14); } } else { kart.vx += nx * 4; kart.vz += nz * 4; r.want = r.lane - Math.sign(nx * Math.cos(r.a) - nz * Math.sin(r.a) || 1) * 2; r.v *= .94; if (!(S.bumpT > T)) { snd.play.bump(.4); S.bumpT = T + .3; } } }
      if (r.item > 0 && (r.item -= dt) <= 0 && this.go) { const pd = this.prog - r.prog; if (pd > 0 && pd < 30 && Math.random() < .55 * DIFF[pick.diff][1]) this.throwBall(r, 'player'); else if (pd < 0 && pd > -14 && Math.random() < .5) this.drop(r); else r.boost = 1.4; }
      if (r.boost > 0 && Math.random() < .5) puffs.add(r.x - Math.sin(r.a) * 1.2, r.y + .7, r.z - Math.cos(r.a) * 1.2, 0, .5, 0, .5, .3, 1, .6, .2);
    }
    for (const b of this.boxes) { b.t -= dt; b.m.visible = b.t <= 0; if (b.t > 0) continue; b.m.rotation.y = T * 1.6; b.m.position.y = b.y + 1.05 + Math.sin(T * 2.4 + b.x) * .12; if (Math.hypot(b.x - kart.x, b.z - kart.z) < 1.9 && Math.abs(b.y - kart.y) < 2) { b.t = 6; if (!this.item) this.roll(); snd.play.item(); sparkle(b.x, b.y + 1, b.z, 14); } else for (const r of this.rivals) if (!(r.item > 0) && Math.hypot(b.x - r.x, b.z - r.z) < 1.7) { b.t = 6; r.item = 1.5 + Math.random() * 4; } }
    for (const m of this.muds) { if ((m.t -= dt) < 0) { m.m.visible = false; m.dead = true; continue; } if (m.arm > 0) { m.arm -= dt; continue; } const hit = (o, f) => { if (Math.hypot(o.x - m.x, o.z - m.z) < 1.8 && Math.abs(o.y - m.y) < 1) { m.t = 0; if (f()) { snd.play.spin(); } } }; hit(kart, () => { const ok = kart.hit(); if (ok) toast('Ewww!'); return ok; }); this.rivals.forEach(r => hit(r, () => r.hit())); } this.muds = this.muds.filter(m => !m.dead);
    for (const b of this.balls) { b.life -= dt; const v = b.to === 'player' ? { x: kart.x, y: kart.y, z: kart.z, prog: this.prog } : b.to; b.s += 62 * dt / 4; const gap = v ? v.prog - b.s : 99; if (gap < 5 && v) { const dx = v.x - b.x, dz = v.z - b.z, d = Math.hypot(dx, dz) || 1; b.x += dx / d * 58 * dt; b.z += dz / d * 58 * dt; b.y = lerp(b.y, v.y + .8, .2); if (d < 2.2) { b.life = 0; sparkle(v.x, v.y + 1, v.z, 18); if (b.to === 'player') { if (kart.hit()) { snd.play.spin(); toast('Bonked by a tennis ball!'); S.shake = .5; } } else if (v.hit()) { snd.play.boop(); toast(`Got ${v.m.name}!`); } } } else { const q = this.rivals[0].at(((b.s % n) + n) % n, 0); b.x = lerp(b.x, q.x, .3); b.z = lerp(b.z, q.z, .3); b.y = town.surface(q.x, q.z, q.y + 1.6).h + .8 + Math.abs(Math.sin(T * 14)) * .5; } b.m.position.set(b.x, b.y, b.z); b.m.rotation.x = T * 20; if (b.life <= 0) group.remove(b.m); } this.balls = this.balls.filter(b => b.life > 0);
    const pl = this.over ? this.place : 1 + this.rivals.filter(r => r.done || r.prog > this.prog).length; if (pl < this.place && this.go && this.time > 3 && !this.over) snd.play.item(); this.place = pl;
    const sfx = ['st', 'nd', 'rd', 'th', 'th', 'th'][pl - 1]; if (this.shown !== pl) { this.shown = pl; $('place').innerHTML = `${pl}<sup>${sfx}</sup>`; } setText('lap', this.c.laps > 1 ? `Lap ${clamp(this.lap + 1, 1, this.c.laps)}/${this.c.laps}` : `${Math.round(clamp(this.prog / n, 0, 1) * 100)}% to go!`.replace(/(\d+)%.*/, (_, v) => `${Math.max(0, (100 - v) / 100 * n * 4 / 1609).toFixed(1)} mi to go`)); setText('timer', fmt(this.time));
  }
  lapDone() { this.lap++; if (this.lap > 0 && this.lap < this.c.laps) { big(this.lap === this.c.laps - 1 ? 'FINAL LAP!' : `LAP ${this.lap + 1}`); snd.play.gold(); } if (this.lap >= this.c.laps && !this.over) this.end(); }
  roll() { const p = this.place, w = p <= 1 ? ['mud', 'mud', 'steak', 'ball'] : p >= 5 ? ['steak', 'howl', 'steak', 'ball'] : ['ball', 'ball', 'mud', 'howl', 'steak']; this.item = w[Math.random() * w.length | 0]; $('item').textContent = ITEMS[this.item]; $('item').classList.remove('on'); void $('item').offsetWidth; $('item').classList.add('on'); }
  use() { const i = this.item; if (!i || !this.go) return false; this.item = null; $('item').textContent = ''; if (i === 'steak') { kart.shield = 6; kart.boost = 2; snd.play.turbo(); toast('STEAK POWER!'); } if (i === 'mud') this.drop({ x: kart.x, z: kart.z, a: kart.a, y: kart.y }); if (i === 'ball') { const t = this.rivals.filter(r => !r.done && r.prog > this.prog).sort((a, b) => a.prog - b.prog)[0]; this.throwBall({ x: kart.x, y: kart.y, z: kart.z, prog: this.prog }, t); } if (i === 'howl') { let k = 0; for (const r of this.rivals) if (Math.hypot(r.x - kart.x, r.z - kart.z) < 75 && r.hit(1.6)) k++; ring(75); snd.bark(true, .7); toast(k ? `MEGA BARK! ${k} spooked` : 'MEGA BARK!'); S.shake = .6; } return true; }
  throwBall(from, to) { const m = new THREE.Mesh(Race.bg ||= new THREE.SphereGeometry(.34, 14, 10), Race.bm ||= new THREE.MeshLambertMaterial({ color: 0xd4f03a, emissive: 0x556600 })); group.add(m); this.balls.push({ m, x: from.x, y: from.y + .8, z: from.z, s: from.prog + 1, to, life: 5 }); if (to === 'player') toast('Incoming ball!', 1.2); snd.play.hop(); }
  drop(o) { const x = o.x - Math.sin(o.a) * 2.6, z = o.z - Math.cos(o.a) * 2.6, k = new Kit(); for (const [y, r] of [[.12, .75], [.4, .52], [.66, .3]]) k.ball(0, y, 0, r, '#6b4226', false, .42); const m = k.mesh(world.plain); const y = town.surface(x, z, o.y + 1).h; m.position.set(x, y, z); group.add(m); this.muds.push({ x, y, z, m, t: 40, arm: .5 }); snd.play.boop(); }
  end() {
    this.over = true; this.place = 1 + this.rivals.filter(r => r.done).length; const best = store.get('best', {}), rec = !best[this.c.id] || this.time < best[this.c.id]; if (rec) { best[this.c.id] = this.time; store.set('best', best); }
    big(this.place === 1 ? 'GOOD DOG!' : 'FINISH!'); this.place <= 3 ? snd.play.win() : snd.play.gold(); $('wrong').classList.remove('on'); $('card').hidden = true; for (let i = 0; i < 90; i++) confetti(); const me = this;
    setTimeout(() => { if (mode !== me) return; const rows = [...me.finish, { n: 'Bean', t: me.time, me: 1 }, ...me.rivals.filter(r => !me.finish.some(f => f.id === r.id)).sort((a, b) => b.prog - a.prog).map((r, i) => ({ n: r.m.name, t: r.done || me.time + 2 + i * 2.4 + Math.max(0, (me.prog - r.prog)) * 4 / 26 }))].sort((a, b) => a.t - b.t); const m = menu(`<h1>${['🥇', '🥈', '🥉', '🦴', '🦴', '🦴'][me.place - 1]} ${me.place === 1 ? 'Best dog in Grass Valley!' : me.place <= 3 ? 'On the podium!' : 'Still a very good dog.'}</h1><div class="table">${rows.map((r, i) => `<div class="${r.me ? 'me' : ''}"><span>${i + 1}. ${r.n}</span><span>${fmt(r.t)}</span></div>`).join('')}</div>${rec ? '<p class="sub">⭐ New best time!</p>' : ''}<div class="row"><button class="go" data-a>Race again</button><button class="go alt" data-n>Pick a course</button><button class="go alt" data-q>Title</button></div>`); m.querySelector('[data-a]').onclick = () => begin('race'); m.querySelector('[data-n]').onclick = () => { title(); setup(); }; m.querySelector('[data-q]').onclick = title; }, 3200);
  }
  respawn() { const i = this.idx, p = this.P[i], q = this.P[(i + 1) % this.n]; kart.reset(p.x, p.z, Math.atan2(q.x - p.x, q.z - p.z), p.y + 1.6); }
  mapDots(dot) { this.rivals.forEach(r => dot(r.x, r.z, CAST[r.id].kart[0], 5)); }
  mapPath() { return this.P; }
}

// ---- open-world shared bits -----------------------------------------------------------
class Open extends Mode {
  constructor(id) {
    super(id); const r = rand(99); let c = 0;
    for (let t = 0; t < 4000 && c < 46; t++) { // ramps on quiet, straight streets
      const w = town.ways[r() * town.ways.length | 0]; if (w.h || !/residential|tertiary|unclassified/.test(w.c)) continue; const i = r() * (w.n.length - 1) | 0, a = town.nodes[w.n[i]], b = town.nodes[w.n[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 46) continue; const x = lerp(a[0], b[0], .4), z = lerp(a[1], b[1], .4), h = Math.atan2(b[0] - a[0], b[1] - a[1]), up = town.terrain(b[0], b[1]) > town.terrain(a[0], a[1]); if (town.ramps.some(q => Math.hypot(q.x - x, q.z - z) < 170)) continue; const A = up ? h + Math.PI : h, ox = Math.cos(A) * -1.8, oz = -Math.sin(A) * -1.8; if (Math.hypot(x, z) < 90 || town.inBuilding(x + ox, z + oz, 3)) continue; this.addRamp(x + ox, z + oz, A, 4, 7, 2); c++;
    }
    const tr = []; for (let t = 0; t < 3000 && tr.length < 420; t++) { const w = town.ways[r() * town.ways.length | 0]; if (w.h || w.c === 'track') continue; const i = r() * (w.n.length - 1) | 0, a = town.nodes[w.n[i]], b = town.nodes[w.n[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 24) continue; for (let k = 0; k < 4; k++) { const x = lerp(a[0], b[0], .2 + k * 4 / l), z = lerp(a[1], b[1], .2 + k * 4 / l); tr.push({ x, z, y: town.surface(x, z).h }); } } this.addTreats(tr);
    this.beacon = new THREE.Group(); const cy = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 26, 32, 1, true).translate(0, 13, 0), new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, uniforms: { t: uniforms.time }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 u; uniform float t; void main(){ float b=.5+.5*sin(u.y*26.-t*6.); gl_FragColor=vec4(mix(vec3(1.,.37,.63),vec3(1.,.82,.3),u.y),(1.-u.y)*(1.-u.y)*(.35+.35*b)); }' })); this.beacon.add(cy); const bn = makeBone(true, 2.6); bn.position.y = 9; this.beacon.add(bn); this.bn = bn; this.beacon.visible = false; group.add(this.beacon);
  }
  aim(L) { this.target = L; this.route = null; this.beacon.visible = true; this.beacon.position.set(L.sx, L.sy, L.sz); this.reroute(); }
  startNode() { // stay on the street we are driving along when picking where the route begins
    const w = kart.road && town.ways[kart.way]; if (w && town.main[w.n[0]]) return w.n.reduce((b, n) => { const d = i => Math.hypot(town.nodes[i][0] - kart.x, town.nodes[i][1] - kart.z); return d(n) < d(b) ? n : b; });
    return town.nearestNode(kart.x, kart.z, kart.y);
  }
  reroute() { const L = this.target, a = this.startNode(), b = town.nearestNode(L.sx, L.sz), r = town.route(a, b); this.rt = 0; this.ri = 0; this.route = r && r.length > 1 ? town.path(r, { smooth: 2 }) : null; }
  guide(dt) {
    if (!this.target) { trail.hide(); return; } this.bn.rotation.y = T * 2; this.rt = (this.rt || 0) + dt;
    const P = this.route; if (!P) { trail.hide(); if (this.rt > 2) this.reroute(); return; } let bd = 1e9, bi = this.ri; for (let i = Math.max(0, this.ri - 6); i < Math.min(P.length, this.ri + 40); i++) { const d = Math.hypot(P[i].x - kart.x, P[i].z - kart.z); if (d < bd) { bd = d; bi = i; } } this.ri = bi; if (bd > 24 && this.rt > 1.2) this.reroute(); if (this.route) trail.show(this.route, this.ri, false, T, town);
  }
  dist() { return this.target ? Math.hypot(this.target.sx - kart.x, this.target.sz - kart.z) : 0; }
  respawn() {
    const i = town.nearestNode(kart.x, kart.z), n = town.nodes[i]; if (this.target) { kart.x = n[0]; kart.z = n[1]; kart.y = town.surface(n[0], n[1]).h; kart.road = false; this.reroute(); }
    const q = this.route?.[3], e = town.nodes[town.adj[i][0].to]; kart.reset(n[0], n[1], q ? Math.atan2(q.x - n[0], q.z - n[1]) : Math.atan2(e[0] - n[0], e[1] - n[1]));
  }
  mapPath() { return this.route; }
}
class Pasty extends Open {
  constructor() { super('pasty'); this.money = 0; this.n = 0; this.left = 40; this.next(); kart.reset(-23, 118, Math.PI); toast('Hot pasties! Follow the paw prints.', 3); }
  next() {
    const far = 350 + this.n * 110, c = LANDMARKS.filter(l => l !== this.target).map(l => ({ l, d: Math.hypot(l.sx - kart.x, l.sz - kart.z) })).filter(o => o.d > 120).sort((a, b) => Math.abs(a.d - far) - Math.abs(b.d - far)); const p = c[Math.random() * Math.min(4, c.length) | 0]; this.aim(p.l); const len = this.route ? this.route.length * 4 : p.d * 1.4; this.par = len / 17 + 9; this.left += this.n ? this.par * Math.max(.5, 1 - this.n * .035) : Math.max(0, this.par - 12); this.took = 0; this.who = ['Two pasties', 'One giant pasty', 'A dozen pasties', 'An emergency pasty', 'Beef-and-turnip'][Math.random() * 5 | 0];
  }
  update(dt) {
    if (this.over) return; this.time += dt; this.took += dt; this.left -= dt; this.common(dt); this.guide(dt);
    if (this.dist() < 8.5 && kart.y < this.target.sy + 9) { const fast = Math.max(0, 1 - this.took / this.par), tip = Math.round(8 + this.par * .5 + fast * 22); this.money += tip; this.n++; snd.play.gold(); sparkle(kart.x, kart.y + 2, kart.z, 30); kart.meter = Math.min(100, kart.meter + 35); card(this.target); cardT = 5; big(`+$${tip}`); this.next(); }
    if (this.left <= 10 && Math.ceil(this.left) !== Math.ceil(this.left + dt)) snd.play.count(false);
    setText('place', '$' + this.money); setText('lap', `${this.n} delivered`); setText('timer', '⏱ ' + Math.max(0, this.left).toFixed(1)); $('timer').classList.toggle('hurry', this.left < 10); $('goal').innerHTML = `${this.who} → <b>${this.target.icon} ${this.target.name}</b> · ${Math.round(this.dist() * 1.094)} yd`;
    if (this.left <= 0) { this.over = true; const b = store.get('pasty', 0), rec = this.money > b; if (rec) store.set('pasty', this.money); big('TIME!'); snd.play.bad(); const me = this; setTimeout(() => { if (mode !== me) return; const m = menu(`<h1>🥟 Shift over!</h1><div class="table"><div><span>Pasties delivered</span><span>${me.n}</span></div><div class="me"><span>Tips</span><span>$${me.money}</span></div><div><span>Best</span><span>$${Math.max(b, me.money)}</span></div></div>${rec ? '<p class="sub">⭐ New record! Bean ate only three of them.</p>' : ''}<div class="row"><button class="go" data-a>Again!</button><button class="go alt" data-q>Title</button></div>`); m.querySelector('[data-a]').onclick = () => begin('pasty'); m.querySelector('[data-q]').onclick = title; }, 1800); }
  }
}
class Sniff extends Open {
  constructor() {
    super('sniff'); this.stamps = new Set(store.get('stamps', [])); this.got = new Set(store.get('bones', [])); this.boops = store.get('boops', 0); kart.reset(3, -40, Math.PI); this.gold = []; const r = rand(4949);
    for (let t = 0; t < 9000 && this.gold.length < 50; t++) { const w = town.ways[r() * town.ways.length | 0]; if (w.h) continue; const n = town.nodes[w.n[r() * w.n.length | 0]]; if (!town.main[w.n[0]] || this.gold.some(g => Math.hypot(g.x - n[0], g.z - n[1]) < 210)) continue; this.gold.push({ id: this.gold.length, x: n[0], z: n[1], y: town.surface(n[0], n[1]).h }); }
    town.ramps.slice(0, 12).forEach((q, i) => { const g = this.gold[i * 4 + 1]; if (g) { g.x = q.x + Math.sin(q.a) * 15; g.z = q.z + Math.cos(q.a) * 15; g.y = q.y + 2.4; } }); this.gold = this.gold.filter(g => !this.got.has(g.id)); for (const g of this.gold) { g.m = makeBone(true, 1.5); g.m.position.set(g.x, g.y + 1.4, g.z); group.add(g.m); } this.pickTarget(); toast('Sniff out every landmark!', 3);
  }
  pickTarget() { const c = LANDMARKS.filter(l => !this.stamps.has(l.id)).sort((a, b) => Math.hypot(a.sx - kart.x, a.sz - kart.z) - Math.hypot(b.sx - kart.x, b.sz - kart.z)); if (c[0]) this.aim(c[0]); else { this.target = null; this.beacon.visible = false; } }
  update(dt) {
    this.time += dt; this.common(dt); this.guide(dt);
    for (const l of LANDMARKS) if (Math.hypot(l.sx - kart.x, l.sz - kart.z) < 10) { if (this.near !== l) { this.near = l; card(l); if (!this.stamps.has(l.id)) { this.stamps.add(l.id); store.set('stamps', [...this.stamps]); snd.play.gold(); sparkle(kart.x, kart.y + 2, kart.z, 30); big(this.stamps.size === LANDMARKS.length ? 'PASSPORT FULL!' : 'STAMPED!'); if (this.stamps.size === LANDMARKS.length) for (let i = 0; i < 90; i++) confetti(); this.pickTarget(); } } } else if (this.near === l && Math.hypot(l.sx - kart.x, l.sz - kart.z) > 40) this.near = null;
    for (const g of this.gold) { const d = Math.hypot(g.x - kart.x, g.z - kart.z); g.m.visible = d < 380; g.m.rotation.y = T * 1.8; if (d < 2.6 && Math.abs(g.y - kart.y) < 3) { g.dead = true; group.remove(g.m); this.got.add(g.id); store.set('bones', [...this.got]); snd.play.gold(); sparkle(g.x, g.y + 1.5, g.z, 24); toast(`Golden bone ${this.got.size}/50`); kart.meter = 100; } } this.gold = this.gold.filter(g => !g.dead);
    setText('place', ''); setText('lap', `🐾 ${this.stamps.size}/${LANDMARKS.length} landmarks`); setText('timer', `🦴 ${this.got.size}/50  🐿️ ${this.boops}`); $('goal').innerHTML = this.target ? `Nearest: <b>${this.target.icon} ${this.target.name}</b> · ${Math.round(this.dist() * 1.094)} yd` : 'You’ve sniffed <b>everything</b>!';
  }
  mapDots(dot) { for (const l of LANDMARKS) dot(l.sx, l.sz, this.stamps.has(l.id) ? '#7bc950' : '#ff5fa2', 6); for (const g of this.gold) dot(g.x, g.z, '#ffc21a', 3); }
}
Pasty.prototype.mapDots = function (dot) { dot(this.target.sx, this.target.sz, '#ff5fa2', 8); };

function begin(id) {
  endMode(); snd.start(); closeMenu(); $('hud').hidden = false; for (const k of ['place', 'lap', 'timer', 'goal', 'item', 'big']) $(k).textContent = ''; $('timer').className = ''; $('wrong').classList.remove('on'); kart.meter = 50;
  mode = id === 'race' ? new Race(pick.course) : id === 'pasty' ? new Pasty() : new Sniff(); S.camA = kart.a; S.camY = kart.y; S.snap = true; skids.lift(); if (id !== 'race') { spawnTraffic(); spawnSquirrels(); } last = performance.now();
}
function respawn() { if (!mode || menuOpen) return; mode.respawn(); mode.lost = 0; S.camA = kart.a; S.snap = true; skids.lift(); }

// ---- traffic & squirrels ----------------------------------------------------------------
const CARC = ['#c0392b', '#2e6fb0', '#e8e4da', '#4f6b4a', '#d6a53a', '#2f343b', '#8c8f94', '#6fa8a0'];
function spawnTraffic() { for (let i = 0; i < 20; i++) { const m = makeCar(CARC[i % 8], i % 5 === 1 ? 1 : i % 5 === 3 ? 2 : 0); group.add(m); traffic.push({ m, live: false, hop: 0, x: 0, z: 0, y: 0 }); } }
function placeCar(c) {
  for (let k = 0; k < 30; k++) { const w = town.ways[Math.random() * town.ways.length | 0]; if (!/residential|secondary$|tertiary$|motorway$/.test(w.c)) continue; const i = Math.random() * (w.n.length - 1) | 0, n = town.nodes[w.n[i]], d = Math.hypot(n[0] - kart.x, n[1] - kart.z); if (d < 110 || d > 430) continue; Object.assign(c, { live: true, from: w.n[i], to: w.n[i + 1], way: town.ways.indexOf(w), t: 0, v: 7 + Math.random() * 5, stop: 0, x: n[0], z: n[1], a: null, y: w.h ? w.h[i] : town.terrain(n[0], n[1]) }); return; }
}
function updateTraffic(dt) {
  for (const c of traffic) {
    if (!c.live || Math.hypot(c.x - kart.x, c.z - kart.z) > 480) { c.live = false; placeCar(c); c.m.visible = c.live; if (!c.live) continue; }
    const A = town.nodes[c.from], B = town.nodes[c.to], l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, w = town.ways[c.way], ux = (B[0] - A[0]) / l, uz = (B[1] - A[1]) / l; c.stop -= dt;
    const dx = kart.x - c.x, dz = kart.z - c.z, ahead = dx * ux + dz * uz, d = Math.hypot(dx, dz), yield_ = ahead > 0 && ahead < 14 && Math.abs(dx * uz - dz * ux) < 2.4; if (c.stop <= 0 && !yield_) c.t += c.v * (w.c === 'motorway' ? 1.8 : 1) * dt / l;
    if (c.t >= 1) { const o = town.adj[c.to].filter(e => e.to !== c.from && /residential|secondary|tertiary|motorway|trunk|unclass/.test(town.ways[e.way].c)); if (!o.length) { c.live = false; continue; } const e = o[Math.random() * o.length | 0]; c.from = c.to; c.to = e.to; c.way = e.way; c.t = 0; }
    const off = -Math.min(2.6, w.w * .24), tx = lerp(A[0], B[0], c.t) + uz * off, tz = lerp(A[1], B[1], c.t) - ux * off, k = c.a === null ? 1 : Math.min(1, dt * 5); c.x += (tx - c.x) * k; c.z += (tz - c.z) * k; const ha = Math.atan2(ux, uz); c.a = c.a === null ? ha : c.a + wrapA(ha - c.a) * Math.min(1, dt * 4); let y; if (w.h) { const i = w.n.indexOf(c.from), j = w.n.indexOf(c.to); y = lerp(w.h[i], w.h[j], clamp(c.t, 0, 1)) + .16; } else y = town.terrain(c.x, c.z) + .14; c.y += (y - c.y) * Math.min(1, dt * 10); c.hop = Math.max(0, c.hop - dt * 1.6);
    c.m.position.set(c.x, c.y + Math.sin(c.hop * Math.PI) * 2.2, c.z); c.m.rotation.set(Math.sin(c.hop * 9) * .15, c.a, 0);
    if (d < 4.4 && Math.abs(c.y - kart.y) < 1.7 && c.hop <= 0) for (const s of [-1.25, 0, 1.25]) { const cx = c.x + Math.sin(c.a) * s, cz = c.z + Math.cos(c.a) * s, ex = kart.x - cx, ez = kart.z - cz, e = Math.hypot(ex, ez) || 1, R = 2; if (e < R) { const nx = ex / e, nz = ez / e; kart.x = cx + nx * R; kart.z = cz + nz * R; const vn = kart.vx * nx + kart.vz * nz; if (vn < 0) { kart.vx -= nx * vn * 1.5; kart.vz -= nz * vn * 1.5; if (vn < -4) { snd.play.bump(Math.min(1, -vn / 25)); snd.play.honk(); S.shake = .35; c.stop = 2; } } } }
  }
}
function spawnSquirrels() { for (let i = 0; i < 16; i++) { const m = makeSquirrel(); group.add(m); squirrels.push({ m, live: false, x: 0, z: 0, a: 0, hop: 0, fear: 0 }); } }
function updateSquirrels(dt) {
  for (const s of squirrels) {
    const d = Math.hypot(s.x - kart.x, s.z - kart.z); if (!s.live || d > 150) { const a = kart.a + (Math.random() - .5) * 2.6, r = 45 + Math.random() * 80; s.x = kart.x + Math.sin(a) * r; s.z = kart.z + Math.cos(a) * r; s.live = !town.inBuilding(s.x, s.z, 1); s.m.visible = s.live; s.fear = 0; continue; }
    if (d < 13 && s.fear <= 0) { s.fear = 1.6; s.a = Math.atan2(s.x - kart.x, s.z - kart.z) + (Math.random() - .5) * 1.8; } s.fear -= dt; const v = s.fear > 0 ? 13 : 0; if (v) { s.x += Math.sin(s.a) * v * dt; s.z += Math.cos(s.a) * v * dt; const p = { x: s.x, z: s.z }; if (town.collide(p, .3, town.terrain(s.x, s.z))) { s.a += 2; s.x = p.x; s.z = p.z; } } else if (Math.random() < dt * .4) s.a += (Math.random() - .5) * 2;
    s.m.position.set(s.x, town.surface(s.x, s.z, kart.y + 2).h + (v ? Math.abs(Math.sin(T * 16 + s.x)) * .35 : 0), s.z); s.m.rotation.y = s.a; s.m.scale.setScalar(1.35);
    if (d < 2 && Math.abs(s.m.position.y - kart.y) < 2) { s.live = false; s.m.visible = false; snd.play.boop(); hearts(s.x, s.m.position.y + 1, s.z); kart.meter = Math.min(100, kart.meter + 15); if (mode.boops !== undefined) { mode.boops++; store.set('boops', mode.boops); } if (mode.money !== undefined) mode.money += 2; toast('Boop! Tag, you’re it!', 1); }
  }
}

// ---- effects ---------------------------------------------------------------------------
function sparkle(x, y, z, n) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 2 + Math.random() * 4; puffs.add(x, y, z, Math.cos(a) * v, 2 + Math.random() * 4, Math.sin(a) * v, .35, .5 + Math.random() * .3, 1, .8 + Math.random() * .2, .3, .95, -.6, 9); } }
function hearts(x, y, z) { for (let i = 0; i < 12; i++) puffs.add(x, y, z, (Math.random() - .5) * 4, 2 + Math.random() * 3, (Math.random() - .5) * 4, .5, .8, 1, .35, .6, .95, -.5, 2); }
function confetti() { const c = new THREE.Color().setHSL(Math.random(), .9, .6); puffs.add(kart.x + (Math.random() - .5) * 14, kart.y + 6 + Math.random() * 5, kart.z + (Math.random() - .5) * 14, (Math.random() - .5) * 5, 2, (Math.random() - .5) * 5, .4, 2.6, c.r, c.g, c.b, 1, 0, 4); }
const rings = []; function ring(R) { const m = new THREE.Mesh(new THREE.TorusGeometry(1, .035, 6, 48).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true })); m.position.set(kart.x, kart.y + .9, kart.z); scene.add(m); rings.push({ m, R, t: 0 }); }
function boxMesh() { const G = new THREE.Group(); G.add(new THREE.Mesh(boxMesh.g ||= new THREE.BoxGeometry(1.25, 1.25, 1.25), boxMesh.m ||= new THREE.MeshLambertMaterial({ color: 0xff8fc4, transparent: true, opacity: .55, emissive: 0xff2f86, emissiveIntensity: .35 }))); const b = makeBone(true, .75); b.rotation.z = .6; G.add(b); return G; }
function bark() {
  if (!mode || menuOpen) return; if (mode.item && mode.use()) { S.bark = 1; return; } if (S.barkCd > 0) return; S.barkCd = .55; S.bark = 1; snd.bark(); ring(14);
  for (const c of traffic) if (c.live && Math.hypot(c.x - kart.x, c.z - kart.z) < 22 && c.hop <= 0) { c.hop = 1; setTimeout(snd.play.honk, 200); } for (const s of squirrels) if (s.live && Math.hypot(s.x - kart.x, s.z - kart.z) < 30) { s.fear = 2; s.a = Math.random() * 6.28; }
  if (mode.rivals) for (const r of mode.rivals) if (Math.hypot(r.x - kart.x, r.z - kart.z) < 7) { r.want = clamp(r.lane + (Math.random() < .5 ? -3 : 3), -4, 4); r.v *= .8; }
}

// ---- frame -------------------------------------------------------------------------------
const shield = new THREE.Mesh(new THREE.SphereGeometry(1.75, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffd84b, transparent: true, opacity: .2, depthWrite: false })); scene.add(shield);
function update(dt, forced) {
  T += dt; uniforms.time.value = T; const inp = forced ? Object.assign(input, forced) : input; S.barkCd -= dt; S.bark = Math.max(0, S.bark - dt * 3.2); S.shake = Math.max(0, S.shake - dt * 1.6);
  if (mode) {
    const ctl = mode.over ? { steer: 0, gas: 0, brake: .5 } : mode.go ? inp : { steer: 0, gas: 0, brake: 0 };
    if (mode.go) kart.step(dt, ctl);
    S.stuck = mode.go && !mode.over && ctl.gas > .5 && !ctl.brake && Math.abs(kart.speed) < 2.5 && !kart.spin ? (S.stuck || 0) + dt : 0; if (S.stuck > 2.2) { S.stuck = 0; respawn(); toast('Back on the road!', 1.2); }
    for (const e of kart.events) { if (e === 'bump') { snd.play.bump(kart.impact); S.shake = kart.impact * .7; } else if (e === 'turbo' || e === 'turbo2') { snd.play.turbo(); } else if (e === 'bigair') { toast('BIG AIR! +Zoomies', 1.2); snd.play.gold(); } else snd.play[e]?.(); } kart.events.length = 0;
    mode.update(dt); if (traffic.length) updateTraffic(dt); if (squirrels.length) updateSquirrels(dt);
    const f = [Math.sin(kart.a), Math.cos(kart.a)], bx = kart.x - f[0] * .75, bz = kart.z - f[1] * .75, v = Math.abs(kart.speed), sn = theme === 'xmas';
    if (!kart.air) { if (kart.drift || Math.abs(kart.lat) > 4.5) { for (const s of [-.68, .68]) { const x = bx + f[1] * s, z = bz - f[0] * s; if (kart.road) skids.mark(s, x, kart.y + .06, z, kart.a); const c = kart.charge > 1.7 ? [1, .35, .75] : kart.charge > .75 ? [.35, .8, 1] : [.9, .88, .85]; puffs.add(x, kart.y + .2, z, (Math.random() - .5) * 2, 1 + Math.random() * 2, (Math.random() - .5) * 2, kart.charge > .75 ? .34 : .7, .4, ...c, kart.charge > .75 ? .95 : .4, 1.4); } } else skids.lift(); if (!kart.road && v > 7 && Math.random() < .7) puffs.add(bx, kart.y + .2, bz, (Math.random() - .5) * 3, 1.5, (Math.random() - .5) * 3, .9, .7, ...(sn ? [.95, .97, 1] : [.72, .6, .42]), .5, 2); } else skids.lift();
    if (kart.boost > 0) for (const s of [-.27, .27]) puffs.add(kart.x - f[0] * 1.45 + f[1] * s, kart.y + .85, kart.z - f[1] * 1.45 - f[0] * s, -f[0] * 3, .4, -f[1] * 3, .55, .22, 1, .5 + Math.random() * .4, .25, .95, -.7);
  }
  if ((toastT -= dt) < 0) $('toast').classList.remove('on'); if (cardT > 0 && (cardT -= dt) <= 0) $('card').hidden = true;
  for (let i = rings.length; i--;) { const r = rings[i]; r.t += dt * 2.2; r.m.scale.setScalar(1 + r.R * r.t); r.m.material.opacity = 1 - r.t; if (r.t >= 1) { scene.remove(r.m); r.m.geometry.dispose(); rings.splice(i, 1); } }
  puffs.update(dt); marks.update(T);
}
const eu = new THREE.Euler(0, 0, 0, 'YXZ');
function pose(r, x, y, z, a, p, q) { r.root.position.set(x, y, z); eu.set(p, a, q); r.root.quaternion.setFromEuler(eu); }
function render(dt) {
  const spin = kart.spin > 0 ? kart.spin * 12 : 0; pose(bean, kart.x, kart.y, kart.z, kart.a + spin, kart.pitch, -kart.roll);
  animateRacer(bean, { speed: kart.speed, steer: mode && !mode.over ? kart.steer : Math.sin(T) * .3, lean: kart.drift ? kart.drift * .13 : kart.steer * Math.min(1, kart.speed / 30) * .07, air: kart.air && !kart.hop, boost: kart.boost > 0, bark: S.bark }, T, dt);
  if (kart.drift) bean.body.rotation.y += (kart.drift * .3 - bean.body.rotation.y) * Math.min(1, dt * 9); else bean.body.rotation.y += -bean.body.rotation.y * Math.min(1, dt * 9);
  shield.visible = kart.shield > 0; shield.position.set(kart.x, kart.y + 1, kart.z);
  world.lod(cam.position.x, cam.position.z, scene.fog.far);
  if (mode?.rivals) for (const r of mode.rivals) { const far = Math.hypot(r.x - cam.position.x, r.z - cam.position.z); for (const m of r.m.furs) m.count = far > 70 ? 2 : far > 30 ? 5 : r.m.layers; const f = r.at(r.s), slope = Math.atan2(r.P[(Math.floor(r.s) + 1) % r.n].y - r.P[Math.floor(r.s) % r.n].y, f.l); pose(r.m, r.x, r.y, r.z, r.a + (r.spin > 0 ? r.spin * 11 : 0), -slope, 0); animateRacer(r.m, { speed: r.v, steer: r.steer, lean: r.steer * .08, boost: r.boost > 0, bark: 0 }, T, dt); }
  // camera
  if (!mode) { const t = (T - (S.t0 || 0)) * .05, a = Math.PI + .5 + Math.sin(t * 2.2) * .5, tall = innerHeight > innerWidth; cam.fov = 42; const R = tall ? 9 : 5.6; cam.position.set(kart.x + Math.sin(a) * R, kart.y + 1.75, kart.z + Math.cos(a) * R); cam.lookAt(kart.x, kart.y + (tall ? -.75 : .75), kart.z); S.snap = true; }
  else {
    const over = mode.over && mode.id === 'race', v = clamp(kart.speed / BOOST, 0, 1), k = S.snap ? 1 : Math.min(1, dt * (kart.drift ? 3.2 : 5.5)); S.camA += wrapA((over ? kart.a + Math.PI * .85 : kart.a) - S.camA) * (over ? Math.min(1, dt * 1.8) : k); S.camY += (kart.y - S.camY) * (S.snap ? 1 : Math.min(1, dt * 9)); const want = (over ? 5 : 5.4 + v * 1.5) * (cam.aspect < 1 ? 1.25 : 1); let D = want;
    for (let d = 2; d <= want; d += .6) if (town.inBuilding(kart.x - Math.sin(S.camA) * d, kart.z - Math.cos(S.camA) * d, .35)) { D = Math.max(2.2, d - .7); break; }
    S.camD = S.snap ? D : D < S.camD ? D : lerp(S.camD, D, Math.min(1, dt * 3)); const sh = S.shake * .35, H = 2.35 + (want - S.camD) * .35 + (kart.air && !kart.hop ? .4 : 0), cx = kart.x - Math.sin(S.camA) * S.camD, cz = kart.z - Math.cos(S.camA) * S.camD; let floor = town.surface(cx, cz, S.camY + 2.5, {}).h + 1, lift = 0;
    // A ramp between Bean and the camera (or right beside it) would fill the screen: look over the top of it.
    for (let d = 1; d <= S.camD + 1; d += 1) for (const o of [-1.3, 0, 1.3]) { const q = town.surface(kart.x - Math.sin(S.camA) * d + Math.cos(S.camA) * o, kart.z - Math.cos(S.camA) * d - Math.sin(S.camA) * o, S.camY + 2.5, {}); if (q.ramp) lift = Math.max(lift, q.h + 1.7 - S.camY - H); }
    S.lift = lerp(S.lift || 0, lift, S.snap ? 1 : Math.min(1, dt * 6)); floor = Math.max(floor, S.camY + H + S.lift); cam.position.set(cx + (Math.random() - .5) * sh, Math.max(floor, S.camY + H) + (Math.random() - .5) * sh, cz + (Math.random() - .5) * sh); cam.lookAt(kart.x + Math.sin(S.camA) * 3.5, S.camY + 1.35, kart.z + Math.cos(S.camA) * 3.5); const fov = 60 + v * 12 + (kart.boost > 0 ? 9 : 0); cam.fov += (fov - cam.fov) * (S.snap ? 1 : Math.min(1, dt * 5)); S.snap = false;
    $('speedlines').style.opacity = kart.boost > 0 ? .55 : 0;
  }
  if (!mode) $('speedlines').style.opacity = 0;
  cam.updateProjectionMatrix(); sky.mesh.position.copy(cam.position); const d = THREE.MathUtils.clamp(1, 0, 1) && sky.u.sun.value, g = 150 / 2048 * 8, sx = Math.round((kart.x + Math.sin(S.camA) * 30) / g) * g, sz = Math.round((kart.z + Math.cos(S.camA) * 30) / g) * g; sun.target.position.set(sx, kart.y, sz); sun.position.set(sx + d.x * 200, kart.y + d.y * 200, sz + d.z * 200); snow.u.c.value.copy(cam.position); snow.u.t.value = T;
  renderer.render(scene, cam);
}
let hudT = 0;
function hud(dt) {
  if (!mode || (hudT += dt) < .05) return; hudT = 0; const mph = $('mph').firstElementChild, s = String(Math.round(Math.abs(kart.speed) * 2.05)); if (mph.textContent !== s) mph.textContent = s; $('meter').firstElementChild.style.transform = `scaleX(${kart.meter / 100})`;
  const w = town.ways[kart.way], nm = kart.road && w ? town.names[w.name] : ''; if (nm) { setText('street', nm); S.st = 1.5; } S.st = (S.st || 0) - .05; $('street').style.opacity = S.st > 0 ? 1 : 0;
  const c = $('map'), g = c.getContext('2d'), R = 110, z = .62; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#5a7746'; g.fillRect(0, 0, 220, 220); g.translate(R, R + 26); g.rotate(kart.a + Math.PI); g.scale(z, z); g.translate(-kart.x, -kart.z); g.drawImage(mapImg, town.x0, town.z0, town.w, town.h); const P = mode.mapPath?.(); if (P) { g.strokeStyle = '#ff5fa2'; g.lineWidth = 9; g.beginPath(); P.forEach(p => g.lineTo(p.x, p.z)); if (mode.rivals) g.closePath(); g.stroke(); }
  mode.mapDots?.((x, zz, col, r) => { const dx = x - kart.x, dz = zz - kart.z, l = Math.hypot(dx, dz), m = 148, q = l > m ? m / l : 1; g.fillStyle = col; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(kart.x + dx * q, kart.z + dz * q, r / z, 0, 7); g.fill(); g.stroke(); }); g.setTransform(1, 0, 0, 1, R, R + 26); g.fillStyle = '#e23b3b'; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -13); g.lineTo(9, 10); g.lineTo(0, 5); g.lineTo(-9, 10); g.closePath(); g.fill(); g.stroke();
}
let last = 0, acc = 0, slowT = 0, frames = 0;
function frame(now) {
  requestAnimationFrame(frame); const real = (now - last) / 1000, dt = Math.min(.1, real); last = now; if (document.hidden) return; poll();
  if (!paused) { acc += dt; let n = 0; while (acc >= 1 / 60 - 1e-4 && n++ < 6) { update(1 / 60); acc -= 1 / 60; } if (n >= 6) acc = 0; }
  render(paused ? 0 : dt); hud(dt); snd.engine(kart.speed, input.gas, !!kart.drift && !kart.air, !!mode && !paused && !mode.over, !kart.road);
  // Trade resolution, then shadows, for frame rate on slower machines.
  if (mode && !paused && real < .25) { slowT += real; if (++frames >= 90) { const fps = frames / slowT; if (fps < 42) { if (ratio > .8) { ratio = Math.max(.75, ratio * .8); resize(); } else if (sun.castShadow) sun.castShadow = false; } frames = slowT = 0; } }
}
boot().catch(e => { console.error(e); $('loadText').textContent = 'Bean dropped the map. Please reload the page.'; });
