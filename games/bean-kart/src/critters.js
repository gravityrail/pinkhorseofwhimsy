// Shell-fur animals and their karts.
import * as THREE from 'three';
import { Kit, paint, sign, canvas, tex } from './kit.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { uniforms } from './world.js';
import { RIDES } from './rides.js';
import { buildPerson } from './people.js';

const furMats = new Map();
function furMat(layers, density) {
  const k = layers + '|' + density; if (furMats.has(k)) return furMats.get(k);
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = s => {
    s.uniforms.uT = uniforms.time;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float fl; varying float vL; varying vec3 vB; varying float vF; uniform float uT;')
      .replace('#include <begin_vertex>', `vL = float(gl_InstanceID)/${(layers - 1).toFixed(1)}; vB = position; vF = fl;
        vec3 transformed = position + normal*fl*vL; float cv = vL*vL*fl;
        transformed.y -= cv*.55; transformed.z -= cv*.35; transformed.x += sin(uT*7.+position.y*9.+position.z*5.)*cv*.16;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying float vL; varying vec3 vB; varying float vF;
      float h3(vec3 p){ p=fract(p*.3183099+vec3(.71,.113,.419)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 q = vB*${density.toFixed(1)}; vec3 id=floor(q); float r=.35+.65*h3(id);
      if (vL>.001) { if (r<vL || length(fract(q)-.5) > .78*(1.-vL/r*.85)) discard; }
      diffuseColor.rgb *= mix(vF>.02 ? .60 : .95, 1.12, vL) * (.92+.16*h3(id+3.));`);
  };
  furMats.set(k, m); return m;
}
const ID = new THREE.Matrix4();
let sleek;
/** One plain shell in place of layered fur. */
function sleekMat() {
  if (sleek) return sleek; sleek = new THREE.MeshLambertMaterial({ vertexColors: true });
  sleek.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float fl;').replace('#include <begin_vertex>', 'vec3 transformed = position + normal*fl*.55;'); }; return sleek;
}
/** Show up to n fur layers, or a smooth coat when n is 1. */
export function coat(r, n) { for (const f of r.furs) { f.userData.fur ||= f.material; f.material = n < 2 ? sleekMat() : f.userData.fur; f.count = n; } }
class Fur {
  constructor() { this.g = []; }
  add(geo, color, len, x, y, z, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0, tint) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone(); g.deleteAttribute('uv');
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)));
    paint(g, color); const n = g.attributes.position.count, p = g.attributes.position, c = g.attributes.color, col = new THREE.Color();
    if (tint) for (let i = 0; i < n; i++) { col.setRGB(c.getX(i), c.getY(i), c.getZ(i)); tint(col, p.getX(i), p.getY(i), p.getZ(i)); c.setXYZ(i, col.r, col.g, col.b); }
    g.setAttribute('fl', new THREE.BufferAttribute(new Float32Array(n).fill(len), 1)); this.g.push(g); return this;
  }
  mesh(layers, density) { const g = mergeGeometries(this.g), m = new THREE.InstancedMesh(g, furMat(layers, density), layers); for (let i = 0; i < layers; i++) m.setMatrixAt(i, ID); m.frustumCulled = false; m.castShadow = false; return m; }
}
let BALL, BIG, CONE;
/** Fur is drawn once per layer, so its base shapes are the most expensive triangles in the game. Call before making racers. */
export function setDetail(low) { BALL = low ? new THREE.SphereGeometry(1, 11, 8) : new THREE.SphereGeometry(1, 18, 13); BIG = low ? new THREE.SphereGeometry(1, 16, 11) : new THREE.SphereGeometry(1, 26, 18); CONE = low ? new THREE.ConeGeometry(1, 1, 9, 2) : new THREE.ConeGeometry(1, 1, 16, 4); }
setDetail(false);
let plainMat, glowMat, shiny;
const mats = () => { plainMat ||= new THREE.MeshLambertMaterial({ vertexColors: true }); glowMat ||= new THREE.MeshBasicMaterial({ vertexColors: true }); shiny ||= new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 90, specular: 0x777777 }); };

export const CAST = {
  bean: { name: 'Bean', fur: '#fffdf6', belly: '#fff4e2', ear: 'point', mane: '#e8293b', len: .135, muzzle: 1, scarf: '#ff5fa2', kart: ['#e23b3b', '#fff1d0', '#ffc93c'], eye: '#2a1610', underbite: true },
  tiger: { name: 'Tiger', fur: '#ee8a34', belly: '#ffe9cf', ear: 'cat', len: .06, muzzle: .62, stripes: '#a84e14', scarf: '#3b82c4', kart: ['#14161c', '#ff9f1c', '#ff8a1c'], dot: '#ff9f1c', ride: 'cycle', drool: true, eye: '#3f7d2c', whisk: true, speed: 1.0 },
  pinky: { name: 'Pink Horse', fur: '#ff9ecb', belly: '#ffd3e6', ear: 'point', mane: '#a64dff', len: .045, muzzle: 1.75, scarf: '#ffe066', kart: ['#a64dff', '#ffd3f0', '#6ef3ff'], eye: '#3a1a4a', speed: 1.015 },
  major: { name: 'Major the Bear', fur: '#7a5033', belly: '#b98a5e', ear: 'round', len: .11, muzzle: 1.05, scarf: '#7bc950', kart: ['#3f7d4e', '#e9dcc0', '#d9a441'], eye: '#1d120c', big: 1.12, speed: .985 },
  nugget: { name: 'Nugget', fur: '#b06a35', belly: '#fbe6c8', ear: 'tuft', len: .07, muzzle: .7, scarf: '#ffd23f', kart: ['#f2b705', '#4a3728', '#ffffff'], eye: '#1d120c', big: .88, bush: true, speed: 1.0 },
  lola: { name: 'Lola', person: true, ride: 'sleek', kart: ['#ff7ac0', '#ffffff', '#7df0c4'], skin: '#f8cdb0', hair: '#f3cf6e', tips: '#ff9fd0', style: 'long', eye: '#3f86c9', brow: '#b98f45', lashes: true, lips: '#e0567f', top: '#c9a6ff', sleeve: '#ffffff', long: true, trim: '#ff5fa2', pants: '#30344a', shoes: '#ffffff', extra: 'pop', big: .98 },
  indigo: { name: 'Indigo', person: true, ride: 'pickup', kart: ['#3f9150', '#fff1d0', '#8a5a34'], skin: '#f1c3a2', hair: '#6b3f26', style: 'wavy', eye: '#5a7a3a', lashes: true, lips: '#c23a55', top: '#4a3a9c', trim: '#ffd23f', dress: true, shoes: '#c23a55', extra: 'flower' },
  dan: { name: 'Dan', person: true, ride: 'cyber', kart: ['#b9c0c8', '#2a2d33', '#ffd23f'], skin: '#efbd9c', hair: '#dcb863', style: 'short', beard: '#cdb27c', grey: '#b3b0a8', eye: '#4a86b8', brow: '#b99a5a', tall: .2, slim: .82, top: '#1f8a5b', trim: '#ffd23f', pants: '#3d4a66', shoes: '#7a5033' },
  asa: { name: 'Asa', person: true, ride: 'gamepad', kart: ['#2f6fe8', '#ffffff', '#ff8a2a'], skin: '#f8cdb0', hair: '#efc865', style: 'tousled', eye: '#4a86b8', brow: '#b98f45', top: '#e8323f', trim: '#ffffff', back: '10', pants: '#ffffff', shoes: '#ff8a2a', extra: 'band', big: .9 },
  griff: { name: 'Griff', fur: '#8d8f98', belly: '#e9e6df', ear: 'flop', len: .15, muzzle: 1.1, scarf: '#e4572e', kart: ['#20262e', '#61e8a0', '#ff5f8f'], eye: '#1d120c', speed: .99 },
};

export function makeRacer(id, hero = false, layers = 24) {
  mats(); const c = CAST[id], root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const L = hero ? layers : 10, D = hero ? 58 : 46, [k0, k1, k2] = c.kart, k = new Kit();
  const ride = RIDES[c.ride], seat = ride?.seat || [0, .42, -.28];
  if (ride) { ride.build(k, c.kart, body); body.add(k.mesh(shiny, glowMat)); } else {
  // --- kart -----------------------------------------------------------------
  k.box(0, .2, 0, .95, .14, 2.15, '#33353b'); // floor
  k.add(new THREE.SphereGeometry(1, 20, 12), k0, 0, .42, .98, 0, 0, 0, .46, .24, .62); // nose
  k.add(new THREE.CylinderGeometry(.24, .24, 1.35, 14), k0, .56, .4, -.05, Math.PI / 2, 0, 0, 1, 1, .85); k.add(new THREE.CylinderGeometry(.24, .24, 1.35, 14), k0, -.56, .4, -.05, Math.PI / 2, 0, 0, 1, 1, .85);
  for (const s of [-1, 1]) { k.ball(s * .56, .4, .62, .235, k0, false, .86); k.ball(s * .56, .4, -.72, .235, k0, false, .86); k.box(s * .56, .6, -.05, .12, .03, 1.2, k1); }
  k.box(0, .62, 1.0, .16, .05, .85, k1); k.box(0, .3, -.95, .9, .3, .42, k0); k.box(0, .5, -.62, .74, .74, .16, '#2b2b31'); k.box(0, 1.2, -.62, .62, .12, .17, k2);
  for (const s of [-1, 1]) { k.add(new THREE.CylinderGeometry(.085, .11, .5, 10), '#c9ced6', s * .27, .72, -1.14, -1.0, 0, 0); k.add(new THREE.CylinderGeometry(.06, .06, .04, 10), '#17181b', s * .27, .85, -1.36, -1.0, 0, 0); }
  if (hero) { // golden bone bumper
    k.beam([-.42, .34, 1.62], [.42, .34, 1.62], .075, '#ffe9b5'); for (const s of [-1, 1]) for (const d of [-1, 1]) k.ball(s * .47, .34 + d * .075, 1.62, .105, '#ffe9b5');
    k.box(0, .82, -1.02, .95, .045, .3, k2); for (const s of [-1, 1]) k.box(s * .42, .55, -1.02, .05, .3, .2, k2);
  } else k.beam([-.46, .32, 1.55], [.46, .32, 1.55], .06, '#c9ced6');
  k.box(0, .3, -1.18, .34, .1, .06, '#ff3b30', 0, true);
  body.add(k.mesh(shiny, glowMat)); }
  const wheels = [];
  for (const [x, z, r] of ride?.wheels || [[.66, .82, .29], [-.66, .82, .29], [.68, -.74, .34], [-.68, -.74, .34]]) {
    const w = new Kit(), s = Math.sign(x) || 1; if (ride) ride.wheel(w, s, r, c.kart); else { w.add(new THREE.CylinderGeometry(r, r, .3, 18), '#202024', 0, 0, 0, 0, 0, Math.PI / 2); w.add(new THREE.CylinderGeometry(r * .62, r * .62, .32, 14), k2, 0, 0, 0, 0, 0, Math.PI / 2);
    w.add(BALL, k1, s * .16, -.03, 0, 0, 0, 0, .02, r * .24, r * .28); for (const a of [-.6, 0, .6]) w.add(BALL, k1, s * .16, Math.cos(a) * r * .38, Math.sin(a) * r * .42, 0, 0, 0, .02, r * .1, r * .1); // paw hubs
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; w.add(new THREE.BoxGeometry(.32, .05, .07), '#37373d', 0, Math.cos(a) * r, Math.sin(a) * r, -a, 0, 0); } }
    const g = new THREE.Group(); g.position.set(x, r, z); const spin = w.mesh(plainMat, glowMat); g.add(spin); (ride?.bike ? body : root).add(g); wheels.push({ g, spin, r, front: z > 0 });
  }
  const furs = [], fm = q => { furs.push(q); return q; }, steer = new THREE.Group(); { const s = new Kit(); s.add(new THREE.TorusGeometry(.2, .035, 8, 20), '#1b1b1f', 0, 0, 0); s.box(0, -.02, 0, .36, .04, .03, k2); steer.add(s.mesh(plainMat, glowMat)); steer.visible = !ride?.bike; steer.position.set(0, seat[1] + .44, seat[2] + .7); steer.rotation.x = -.5; body.add(steer); }
  let an, head, tail, tongue, scarf, drool, lids;
  if (c.person) { const p = buildPerson(c, { Fur, BALL, BIG, L, D, mat: plainMat, glowMat, shiny }); ({ an, head, tail, lids } = p); furs.push(...p.furs); an.position.set(...seat); body.add(an); } else {
  // --- animal ----------------------------------------------------------------
  an = new THREE.Group(); an.position.set(...seat); an.scale.setScalar(c.big || 1); body.add(an);
  const tint = c.stripes ? (col, x, y, z) => { const v = Math.sin(y * 26 + Math.abs(x) * 7) * .5 + .5; if (v > .68 && z < .22) col.lerp(new THREE.Color(c.stripes), .8); } : null;
  const f = new Fur();
  f.add(hero ? BIG : BALL, c.fur, c.len, 0, .3, 0, .27, .36, .25, 0, 0, 0, tint).add(BALL, c.belly, c.len * 1.15, 0, .36, .12, .2, .25, .16);
  for (const s of [-1, 1]) { f.add(BALL, c.fur, c.len * .6, s * .24, .4, .2, .095, .095, .27, .35, -s * .25, 0, tint); f.add(BALL, c.belly, c.len * .45, s * .165, .43, .52, .09, .085, .1); f.add(BALL, c.fur, c.len * .6, s * .2, .06, .3, .11, .1, .27, 0, s * .1, 0, tint); }
  an.add(fm(f.mesh(L, D)));
  const bk = new Kit(); bk.add(new THREE.TorusGeometry(.215, .055, 8, 20), c.scarf, 0, .6, .02, Math.PI / 2 - .12); bk.ball(0, .52, .27, .05, '#ffd23f'); an.add(bk.mesh(plainMat, glowMat));
  scarf = new THREE.Mesh(new THREE.PlaneGeometry(.2, .62, 1, 6).translate(0, -.31, 0).rotateX(1.35).toNonIndexed(), new THREE.MeshLambertMaterial({ color: c.scarf, side: THREE.DoubleSide })); scarf.position.set(.05, .62, -.2); an.add(scarf);
  head = new THREE.Group(); head.position.set(0, .86, .05); an.add(head);
  const h = new Fur(), m = c.muzzle, hk = new Kit();
  h.add(hero ? BIG : BALL, c.fur, c.len, 0, .06, 0, .33, .3, .3, 0, 0, 0, tint);
  for (const s of [-1, 1]) h.add(BALL, c.belly, c.len * 1.15, s * .15, -.06, .14, .16, .15, .15);
  h.add(BALL, c.belly, c.len * .42, 0, -.06, .24 + m * .06, .135, .1, .1 + m * .075); h.add(BALL, c.belly, c.len * .7, 0, -.17, .2, .13, .09, .12);
  if (c.len > .1) for (const s of [-1, 1]) h.add(BALL, c.fur, c.len * .75, s * .125, .235, .2, .085, .045, .05); // brows
  const nz = .33 + m * .135;
  for (const s of [-1, 1]) {
    if (c.ear === 'point' || c.ear === 'cat' || c.ear === 'tuft') { const t = c.ear === 'cat' ? .24 : c.ear === 'tuft' ? .26 : .34; h.add(CONE, c.fur, c.len * .4, s * .22, .36, -.02, .125, t, .06, 0, 0, -s * .3, tint); hk.add(CONE, '#ff9aa8', s * .222, .35, .035, 0, 0, -s * .3, .085, t * .78, .035); if (c.ear === 'tuft') h.add(CONE, '#5b3018', .05, s * .275, .52, -.02, .03, .14, .03, 0, 0, -s * .3); }
    if (c.ear === 'round') { h.add(BALL, c.fur, c.len * .5, s * .25, .3, -.02, .11, .11, .06); hk.ball(s * .25, .3, .045, .06, c.belly); }
    if (c.ear === 'flop') h.add(BALL, c.fur, c.len, s * .33, .02, 0, .07, .2, .12, 0, 0, s * .2);
    hk.add(BALL, '#ffffff', s * .13, .07, .31, 0, s * .2, 0, .085, .095, .055); hk.add(BALL, c.eye, s * .131, .068, .338, 0, s * .2, 0, .068, .08, .048); hk.add(BALL, '#050505', s * .132, .066, .358, 0, s * .2, 0, .042, .054, .036);
    hk.ball(s * .115, .105, .392, .021, '#ffffff', true); hk.ball(s * .152, .045, .39, .01, '#ffffff', true);
    if (c.whisk) for (const a of [-.12, .04]) hk.beam([s * .08, -.06, nz - .05], [s * .36, -.05 + a, nz - .1], .005, '#fff', false, 3);
  }
  if (id === 'pinky') { for (const s of [-1, 1]) hk.ball(s * .06, -.05, nz + .01, .022, '#c2477f'); hk.add(CONE, '#ffe27a', 0, .5, .12, .35, 0, 0, .05, .34, .05); }
  else { hk.add(BALL, '#1c1416', 0, -.015, nz - .015, 0, 0, 0, .062, .046, .042); hk.ball(.02, .008, nz + .018, .011, '#ffffff', true); }
  hk.add(new THREE.TorusGeometry(.055, .011, 6, 12, Math.PI), '#3a1c1c', .052, -.085, nz - .05, 0, 0, Math.PI); hk.add(new THREE.TorusGeometry(.055, .011, 6, 12, Math.PI), '#3a1c1c', -.052, -.085, nz - .05, 0, 0, Math.PI);
  if (c.underbite) for (const s of [-1, 1]) hk.add(CONE, '#ffffff', s * .045, -.105, nz - .025, 0, 0, 0, .013, .045, .013);
  if (c.mane) { for (let i = 0; i < 6; i++) { const a = .75 - i * .42; h.add(BALL, c.mane, c.ear === 'point' && hero ? .15 : .13, 0, .06 + Math.cos(a) * .3, Math.sin(a) * .29, .045, .07, .075); } }
  const hf = fm(h.mesh(L, D)); head.add(hf, hk.mesh(shiny, glowMat));
  { const e = new Kit(); for (const s of [-1, 1]) e.add(BALL, c.fur, s * .131, .07, .315, 0, s * .2, 0, .096, .106, .106); lids = e.mesh(plainMat); lids.visible = false; head.add(lids); }
  tongue = new THREE.Group(); tongue.add(new Kit().add(BALL, '#ff6f8f', 0, -.045, .02, .35, 0, 0, .042, .07, .016).mesh(plainMat)); tongue.position.set(.02, -.11, nz - .04); head.add(tongue);
  if (c.drool) { drool = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshPhongMaterial({ color: 0xd8f3ff, transparent: true, opacity: .75, shininess: 120 })); drool.position.set(.05, -.12, nz - .02); head.add(drool); }
  tail = new THREE.Group(); tail.position.set(0, .2, -.22); { const t = new Fur(); if (c.bush) t.add(BALL, c.fur, .15, 0, .5, -.2, .15, .48, .16, .1).add(BALL, c.fur, .15, 0, .98, -.05, .14, .14, .16); else if (c.ear === 'cat') { for (let i = 0; i < 7; i++) t.add(BALL, i % 2 ? c.stripes : c.fur, .045, 0, i * .12, -.12 - Math.sin(i * .5) * .12, .055, .09, .055); } else t.add(BALL, id === 'pinky' ? c.mane : c.fur, c.len * 1.25, 0, .2, -.1, .07, .24, .075, -.45); tail.add(fm(t.mesh(L, D))); } an.add(tail); }
  // cheap proxy caster (fur shells skip the shadow pass)
  const sh = new THREE.Mesh(mergeGeometries([new THREE.SphereGeometry(.4, 10, 8).translate(0, 1.34, -.2), new THREE.CapsuleGeometry(.28, .4, 4, 8).translate(0, .75, -.28)]), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); sh.castShadow = true; body.add(sh);
  // Stand-in shadow for graphics settings without real ones.
  const blob = new THREE.Mesh(makeRacer.bg ||= new THREE.PlaneGeometry(3.1, 4.3).rotateX(-Math.PI / 2), makeRacer.bm ||= new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -5, alphaMap: tex(canvas(64, 64, g => { const r = g.createRadialGradient(32, 32, 6, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(1, '#000'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }), false) })); blob.position.y = .07; root.add(blob);
  return { bike: !!ride?.bike, drool, lids, extras: [steer, tongue, drool, scarf].filter(Boolean).filter(m => m.visible), caster: sh, sq: 0, sqv: 0, look: 0, sway: c.person ? .07 : id === 'nugget' ? .12 : .5, glow: c.kart[2], blob, root, body, wheels, steer, head, tail, tongue, scarf, an, furs, layers: L, id, name: c.name, phase: Math.random() * 9 };
}
/** Give a racer a bounce: positive squashes, negative stretches. */
export function kick(r, v) { r.sqv += v; }
/** Animate from kart state: {speed, steer, lean, air, boost, bark, spin}. */
export function animateRacer(r, s, t, dt) {
  const p = t + r.phase;
  // A springy squash for landings, boosts and the countdown.
  if (s.air !== undefined) { if (r.air && !s.air) kick(r, 2.6); r.air = s.air; } if (s.boost && !r.wasBoost) kick(r, -2.4); r.wasBoost = s.boost;
  { const h = Math.min(dt, .033); r.sqv += (-r.sq * 300 - r.sqv * 13) * h; r.sq += r.sqv * h; r.body.scale.set(1 + r.sq * .45, 1 - r.sq, 1 + r.sq * .45); }
  r.lids.visible = !r.far && ((p * .31) % 1 < .035 || (p * .31 + .06) % 1 < .025 && r.phase > 4);
  for (const w of r.wheels) { w.spin.rotation.x += s.speed * dt / w.r; if (w.front) w.g.rotation.y = s.steer * .45; w.g.position.y = w.r - (s.air && !r.bike ? .12 : 0); }
  r.steer.rotation.z = -s.steer * 1.4;
  r.body.rotation.z += ((s.lean || 0) * (r.bike ? -4.5 : 1) - r.body.rotation.z) * Math.min(1, dt * 9); r.body.position.y = Math.sin(p * 31) * .008 + Math.min(1, Math.abs(s.speed) / 20) * Math.sin(p * 23) * .012;
  r.body.rotation.x += ((s.boost ? -.09 : 0) - r.body.rotation.x) * Math.min(1, dt * 7);
  r.head.rotation.y += (s.steer * .5 + (s.look || 0) - r.head.rotation.y) * Math.min(1, dt * 8); r.head.rotation.z = -s.steer * .12 + Math.sin(p * 2.1) * .03;
  r.head.rotation.x = s.bark > 0 ? -.45 * Math.sin(Math.min(1, s.bark) * 3.14) : Math.sin(p * 3) * .03 + (s.air ? .15 : 0); r.head.scale.setScalar(1 + (s.bark > 0 ? .14 * s.bark : 0));
  r.tail.rotation.z = Math.sin(p * (s.boost ? 26 : 13)) * r.sway; if (r.drool) { const d = (p * .45) % 1, y = .02 + d * .13; r.drool.scale.set(.014, y, .014); r.drool.position.y = -.12 - y; }
  if (!r.scarf) return; r.tongue.rotation.x = -.5 * Math.min(1, Math.abs(s.speed) / 25) + Math.sin(p * 17) * .2; r.tongue.rotation.z = Math.sin(p * 11) * .4;
  const g = r.scarf.geometry.attributes.position, amp = .04 + Math.min(1, Math.abs(s.speed) / 25) * .06; r.scarf.userData.b ||= g.array.slice();
  for (let i = 0; i < g.count; i++) { const z = r.scarf.userData.b[i * 3 + 2]; g.setY(i, r.scarf.userData.b[i * 3 + 1] + Math.sin(z * 11 + p * 19) * amp * -z * 2 + -z * (.1 + amp * 3)); } g.needsUpdate = true;
}

export function makeSquirrel() {
  mats(); const k = new Kit(), c = '#9a5a2c'; k.add(BALL, c, 0, .26, 0, .5, 0, 0, .13, .22, .15); k.ball(0, .5, .13, .12, c); k.ball(0, .28, .1, .1, '#f6dfbf'); k.ball(.05, .53, .23, .02, '#111').ball(-.05, .53, .23, .02, '#111').ball(0, .49, .25, .015, '#111');
  k.add(CONE, c, .06, .62, .1, 0, 0, 0, .03, .1, .03).add(CONE, c, -.06, .62, .1, 0, 0, 0, .03, .1, .03); k.add(BALL, '#b9743d', 0, .45, -.24, -.2, 0, 0, .1, .32, .12).add(BALL, '#b9743d', 0, .74, -.24, .5, 0, 0, .1, .12, .16); k.ball(0, .33, .24, .055, '#7d5526'); return k.mesh(plainMat);
}
export function makeBone(gold = true, s = 1, seg = 14) { mats(); const k = new Kit(), c = gold ? '#ffc21a' : '#fff3d6'; k.beam([-.42 * s, 0, 0], [.42 * s, 0, 0], .13 * s, c, false, Math.min(10, seg)); for (const a of [-1, 1]) for (const b of [-1, 1]) k.add(new THREE.SphereGeometry(.17 * s, seg, Math.round(seg * .7)), c, a * .47 * s, b * .12 * s, 0); return k.mesh(shiny); }
export function makeCar(color, kind = 0) {
  mats(); const k = new Kit(), truck = kind === 1, van = kind === 2;
  k.box(0, .38, 0, 1.85, .62, 4.4, color); k.box(0, .32, 2.2, 1.8, .28, .2, '#c9ccd1').box(0, .32, -2.2, 1.8, .28, .2, '#c9ccd1');
  if (truck) { k.box(0, 1, .35, 1.7, .68, 1.6, '#24313c'); k.box(0, 1.66, .35, 1.6, .07, 1.5, color); for (const s of [-1, 1]) k.box(s * .87, 1, -1.35, .1, .3, 1.7, color); k.box(0, 1, -2.15, 1.8, .3, .1, color); }
  else { const l = van ? 3.5 : 2.3, z = van ? -.3 : -.25; k.add(new THREE.CylinderGeometry(.8, 1, 1, 4).rotateY(Math.PI / 4), '#24313c', 0, van ? 1.45 : 1.3, z, 0, 0, 0, 1.22, van ? .95 : .66, l * .72); k.box(0, van ? 1.9 : 1.6, z, 1.36, .07, l * .74, color); }
  for (const x of [-.86, .86]) for (const z of [-1.4, 1.4]) { k.add(new THREE.CylinderGeometry(.36, .36, .26, 14), '#1b1b1e', x, .36, z, 0, 0, Math.PI / 2); k.add(new THREE.CylinderGeometry(.19, .19, .28, 10), '#b9bec6', x, .36, z, 0, 0, Math.PI / 2); }
  for (const s of [-1, 1]) { k.box(s * .65, .66, 2.21, .36, .16, .06, '#fff7d8', 0, true); k.box(s * .68, .7, -2.21, .3, .14, .06, '#ff3024', 0, true); } return k.mesh(shiny, glowMat);
}
