// Which sculpted model plays which part: Bean's ship, TigerTron's army, the bosses, pickups and scenery.
import * as THREE from 'three';
import { real, prop, actor, boned, geoOf } from './real.js';
export const G = (...c) => { const g = new THREE.Group(); if (c.length) g.add(...c); return g; }, at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
const BOSS = [['whiskers'], ['bigswat'], ['throne', 'tiger'], ['grinder']], SCENE = [['monument', 'satellite', 'station'], ['rocka', 'rockb', 'wreck'], ['spire', 'tree', 'arch'], ['tent', 'claw', 'rocka']];
/** Everything a place needs, so it can be loaded before you get there. */
export const forFlight = L => ['ship', 'bean', ...SCENE[L]], forMission = L => ['ship', 'pup', ...SCENE[L], ...BOSS[L], 'fighter', 'interceptor', 'bot', 'bomber', 'turret', 'rocka', 'rockb', 'biscuit', 'yarn', 'cbean', 'pawbomb', 'capsule', 'gate'];
/** The Chihuahua 2372. Nose towards -z, with Bean's own ears sticking out of the cockpit. Missions use the lighter pilot, 'pup'. */
export function chihuahua(pilot = 'bean') {
  const mat = real('ship', { glow: 6, tint: '#d0f6ff' }), hull = new THREE.Mesh(geoOf('ship'), mat), dog = actor(pilot); dog.mat.uniforms.uTint.value.setScalar(pilot === 'pup' ? 1.05 : 1.45); /* a little cockpit light */ dog.root.scale.setScalar(.47); dog.root.rotation.y = Math.PI; dog.root.position.set(0, SHIP.seat[0], SHIP.seat[1]);
  const glass = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14, 0, 6.2832, 0, 1.5), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, vertexShader: 'out vec3 n,v; void main(){ vec4 w=modelMatrix*vec4(position,1.); n=normalize(mat3(modelMatrix)*normal); v=cameraPosition-w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: 'in vec3 n,v; out vec4 o; void main(){ vec3 N=normalize(n),V=normalize(v); float e=1.-abs(dot(N,V)); vec3 r=reflect(-V,N); float s=smoothstep(.62,.7,r.y)*smoothstep(.12,.02,abs(r.x+.25)); o=vec4(mix(vec3(.35,.75,1.),vec3(1.),s),.05+e*e*e*.6+s*.3); }' })); glass.scale.set(...SHIP.glass); glass.position.set(...SHIP.glassAt);
  const root = G(hull, dog.root, glass); return { root, hull, mat, dog, engines: SHIP.engines };
}
/** Measured from the sculpted ship: the seat, the canopy and the engine nozzles. */
export const SHIP = { seat: [-.24, .14], glass: [.7, 1.02, 1], glassAt: [0, .2, -.2], engines: [[-.92, .12, 2.75], [.92, .12, 2.75]], tip: 3.1 };
const RED = { glow: 3.2 }; export const FOES = { fighter: () => foe('fighter'), interceptor: () => foe('interceptor'), bot: () => foe('bot'), bomber: () => foe('bomber'), turret: () => foe('turret') }, foe = n => prop(n, RED);
export const rock = (L, v) => { const m = prop(v % 2 ? 'rockb' : 'rocka', { glow: L === 3 ? 7 : 3, tint: L === 3 ? '#ff6ad8' : '#ffffff' }); if (L === 2) m.material.uniforms.uTint.value.set(.75, .6, .62); if (L === 1) m.material.uniforms.uTint.value.set(1.25, 1.1, .95); if (L === 3) m.material.uniforms.uTint.value.set(.95, .8, 1.25); return m; };
export function boss(L) {
  const root = G(), mats = [], add = (n, o) => { const m = prop(n, { glow: 3, ...o }); mats.push(m.material); return m; }; let act = () => {}, cat = null;
  if (L === 0) { const m = add('whiskers', { fuzz: .1 }); root.add(m); act = (b, t) => { root.rotation.z = Math.sin(t * 1.3) * .07; m.rotation.x = Math.sin(t * .9) * .05 + (b.rage ? Math.sin(t * 23) * .012 : 0); m.position.y = Math.sin(t * 1.7) * .15; }; }
  if (L === 1) { const paw = boned('bigswat', { glow: 1.8 }), arm = G(paw.root); mats.push(paw.mat); root.add(arm); let fist = 0; act = (b, t, dt, slam) => { /* the claws flex while it waits, spread wide as it winds up, and snap shut on the way down */ const grip = slam ? (slam.on ? 1 : -.28) : .16 + Math.sin(t * 1.9) * .12 + (b.rage ? .12 : 0); fist += (Math.max(grip, b.lunge * .85) - fist) * Math.min(1, dt * (slam?.on ? 16 : 6)); paw.rest(); [...'abcde'].forEach((f, i) => { const w = fist + Math.sin(t * 2.3 - i * .7) * .07; for (const j of [1, 2]) { const c = paw.r.curl[f + j], q = paw.B[f + j].rotation; q.set(c[0] * w, 0, c[2] * w); } }); paw.B.palm.rotation.set(-fist * .15, Math.sin(t * 1.1) * .12, Math.sin(t * 1.4) * .08); const wind = slam && !slam.on ? 1 : 0; arm.rotation.z += ((wind ? -b.side * .9 : Math.sin(t * 1.6) * .16) - arm.rotation.z) * Math.min(1, dt * 7); arm.position.x += ((wind ? b.side * 4.5 : 0) - arm.position.x) * Math.min(1, dt * 6); arm.position.z = b.lunge * b.lunge * 27; arm.position.y = b.lunge * -3; arm.rotation.x = b.lunge * .8 - wind * .5; }; }
  if (L === 2) { cat = actor('tiger'); cat.root.scale.setScalar(1.25); cat.root.position.set(0, -2.5, 0); mats.push(cat.mat); const m = add('throne'); m.position.y = -1.6; root.add(m, cat.root); act = (b, t) => { root.rotation.z = Math.sin(t * 1.1) * .06; cat.act(t, { talk: b.cd < .5 || b.rage, reach: b.cd < .4 ? 1 : .1, wave: b.rage ? .7 : 0 }); }; }
  if (L === 3) { const bot = boned('grinder', { glow: 3 }), B = bot.B; mats.push(bot.mat); root.add(bot.root); act = (b, t) => { /* stomps, swings its fists and rattles its hopper */ const k = b.rage ? 1.35 : .8, w = t * (b.rage ? 7.5 : 4.5), st = Math.sin(w), hit = b.cd < .45 ? 1 - b.cd / .45 : 0; bot.rest(); B.body.rotation.set(Math.abs(st) * .03 + hit * .12, Math.sin(t * 1.2) * .16, st * .07 * k); B.hopper.rotation.set(Math.sin(t * 31) * .012 * k, 0, -st * .06 * k); for (const [L, g, a] of [['L', 1, st], ['R', -1, -st]]) { B['leg' + L].rotation.x = a * .55 * k; B['shin' + L].rotation.x = Math.max(0, -a) * .8 * k; B['arm' + L].rotation.set(-a * .6 * k - hit * 1.3, 0, -g * (.25 + .12 * Math.sin(t * 2 + g))); B['fore' + L].rotation.x = -.45 - Math.max(0, a) * .5 * k + hit * .5; } bot.root.position.y = Math.abs(Math.cos(w)) * .22 * k; }; }
  return { root, mats, act };
}
export const PC = { double: '#4dfff0', rapid: '#ffd83c', bomb: '#ff4f9c', shield: '#5dff8a' };
export const pickup = kind => kind === 'bomb' ? prop('pawbomb', { glow: 6 }) : prop('capsule', { glow: 5, tint: PC[kind] });
/** Scenery for each mission: [model, how many, nearest and furthest distance from the flight path, lowest, highest, size, spin]. */
export const PROPS = [
  [['monument', 9, 16, 50, -20, 16, 1.4, .1], ['satellite', 9, 13, 40, -16, 14, 1, .3], ['station', 4, 30, 62, -22, 18, 1.4, .08]],
  [['rocka', 30, 12, 60, -26, 26, 3, .4], ['rockb', 18, 14, 55, -26, 26, 5, .25], ['wreck', 4, 22, 46, -18, 16, 1.2, .03]],
  [['spire', 12, 15, 40, -3, 2, 1, 0], ['tree', 26, 9, 26, -6.2, -5, 1, 0], ['arch', 2, 0, 1, 0, 1, 1, 0]],
  [['tent', 8, 17, 46, -18, 12, 1.1, .1], ['claw', 9, 12, 38, -16, 14, 1, .4], ['rocka', 16, 12, 50, -24, 20, 2.4, .3]],
];
