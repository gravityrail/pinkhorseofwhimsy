// The two-legged drivers. Hair and beards use the same shell fur as the animals.
import * as THREE from 'three';
import { Kit, rand, sign } from './kit.js';

/** Builds a seated person facing +z with their hips at the origin. */
export function buildPerson(c, { Fur, BALL, BIG, L, D, mat, glowMat, shiny }) {
  const an = new THREE.Group(), head = new THREE.Group(), tail = new THREE.Group(), furs = [], fur = f => { const m = f.mesh(L, D); furs.push(m); return m; };
  const b = new Kit(), up = c.tall || 0, w = c.slim || 1, sh = .5 + up * .7, limb = (pts, r, col) => { for (let i = 0; i + 1 < pts.length; i++) b.beam(pts[i], pts[i + 1], r, col, false, 8); pts.forEach(p => b.ball(...p, r, col)); };
  // --- body ---
  if (c.dress) {
    b.add(BALL, c.top, 0, .42, .03, 0, 0, 0, .25, .19, .2); b.add(BALL, c.top, 0, .25, 0, 0, 0, 0, .2, .2, .17); b.add(BALL, c.top, 0, .06, 0, 0, 0, 0, .34, .2, .28); b.add(BALL, c.top, 0, .08, .26, 0, 0, 0, .33, .14, .36);
    b.add(new THREE.TorusGeometry(.195, .022, 6, 20), c.trim, 0, .27, 0, Math.PI / 2, 0, 0, 1, .87, 1);
    const r = rand(12), petal = new THREE.OctahedronGeometry(1.15), cols = ['#ff7fb0', '#ffd23f', '#ffffff', '#ff9a5a']; // a garden's worth of flowers
    for (const [cx, cy, cz, sx, sy, sz, n] of [[0, .42, .03, .25, .19, .2, 16], [0, .06, 0, .34, .2, .28, 22], [0, .08, .26, .33, .14, .36, 18]]) for (let i = 0; i < n; i++) { const a = r() * 6.283, v = r() * 1.5 - .5, q = Math.sqrt(Math.max(0, 1 - v * v)), x = Math.cos(a) * q, z = Math.sin(a) * q, col = cols[i % 4]; for (let j = 0; j < 5; j++) { const t = j * 1.2566; b.add(petal, col, cx + x * sx * 1.01 + Math.cos(t) * .02 * -z, cy + v * sy * 1.01 + Math.sin(t) * .02, cz + z * sz * 1.01 + Math.cos(t) * .02 * x, 0, 0, 0, .014); } b.add(petal, col === '#ffd23f' ? '#c4572a' : '#ffd23f', cx + x * sx * 1.03, cy + v * sy * 1.03, cz + z * sz * 1.03, 0, 0, 0, .012); }
  } else {
    b.add(BIG, c.top, 0, .3 + up * .35, 0, 0, 0, 0, .235 * w, .3 + up * .35, .17 * w); b.add(BALL, c.pants, 0, .05, .02, 0, 0, 0, .23 * w, .13, .2); if (c.trim) b.add(new THREE.TorusGeometry(.1, .025, 6, 16), c.trim, 0, sh + .07, .02, Math.PI / 2);
    for (const s of [-1, 1]) limb([[s * .11, .05, .08], [s * .16, .16, .44], [s * .15, -.04, .62]], .075 * w, c.pants);
  }
  for (const s of [-1, 1]) {
    const S = [s * .225 * (c.dress ? 1 : w), sh, .02], E = [s * .31, sh - .19, .24], H = [s * .17, .45, .6]; limb([S, E], c.dress ? .068 : .07 * w, c.skin); limb([E, H], .05, c.skin); b.add(BALL, c.sleeve || c.top, S[0], S[1] - .01, S[2] + .02, 0, 0, 0, .1, .11, .1); if (c.long) limb([S, E, [H[0] * 1.1, H[1] - .01, H[2] - .08]], .078, c.sleeve || c.top); b.ball(...H, .066, c.skin);
    b.add(BALL, c.shoes, s * .15, -.07, .68, 0, 0, 0, .075, .06, .12);
  }
  b.beam([0, sh, 0], [0, sh + .2, .02], .07, c.skin, false, 8); an.add(b.mesh(mat, glowMat));
  if (c.back) { const m = sign(c.back, .26, .2, { bg: c.top, fg: c.trim || '#fff', border: false, font: 'Arial Rounded MT Bold, system-ui, sans-serif', weight: 900, glow: .1 }); m.position.set(0, .37, -.185); m.rotation.y = Math.PI; an.add(m); }
  // --- head ---
  head.position.set(0, sh + .34, .03); an.add(head); const k = new Kit(), h = new Fur();
  k.add(BIG, c.skin, 0, .06, 0, 0, 0, 0, .255, .285, .255); k.add(BALL, c.skin, 0, -.09, .05, 0, 0, 0, .185, .14, .18); k.add(BALL, c.skin, 0, .005, .262, 0, 0, 0, .034, .034, .036);
  for (const s of [-1, 1]) {
    k.add(BALL, c.skin, s * .255, .04, 0, 0, 0, 0, .035, .065, .05); k.add(BALL, '#ffffff', s * .098, .078, .213, 0, s * .28, 0, .062, .074, .04); k.add(BALL, c.eye, s * .097, .075, .236, 0, s * .28, 0, .044, .056, .032); k.add(BALL, '#0c0a0c', s * .097, .075, .252, 0, s * .28, 0, .026, .036, .022); k.ball(s * .082, .1, .274, .012, '#ffffff', true);
    k.beam([s * .055, .175, .235], [s * .15, .18, .205], .013, c.brow || c.hair, false, 5); k.add(BALL, c.blush || '#ff9d94', s * .165, -.02, .185, 0, s * .6, 0, .04, .026, .014);
    if (c.lashes) for (const a of [0, 1]) k.beam([s * (.135 + a * .014), .115 - a * .02, .222 - a * .01], [s * (.168 + a * .014), .14 - a * .025, .21 - a * .01], .006, '#2a1a1a', false, 4);
  }
  k.add(new THREE.TorusGeometry(.062, .013, 6, 14, Math.PI), c.lips || '#a83f3f', 0, -.075, c.beard ? .262 : .232, .15, 0, Math.PI); k.add(BALL, '#ffffff', 0, -.092, c.beard ? .25 : .222, 0, 0, 0, .042, .014, .012);
  // --- hair ---
  const H = c.hair, l = .045; h.add(BIG, H, l, 0, .145, -.05, .27, .245, .255); h.add(BALL, H, l, 0, .03, -.13, .225, .22, .15);
  if (c.style === 'short') { h.add(BALL, H, l * 1.5, .03, .33, .1, .17, .07, .13, .2, .3, 0); h.add(BALL, H, l * 1.2, -.09, .3, .13, .1, .07, .09); }
  if (c.style === 'tousled') for (const [x, y, z, r] of [[0, .36, .08, .13], [.13, .3, .13, .11], [-.13, .31, .12, .12], [.04, .28, .19, .09], [-.06, .39, -.05, .13], [.12, .37, -.08, .11]]) h.add(BALL, H, l * 2, x, y, z, r, r * .6, r);
  if (c.style === 'long' || c.style === 'wavy') {
    const wave = c.style === 'wavy'; for (const s of [-1, 1]) { h.add(BALL, H, l, s * .13, .27, .12, .14, .07, .11, .3, 0, -s * .4); h.add(BALL, H, l, s * .235, .02, .01, .06, .2, .11); }
    const t = new Fur(); t.add(BALL, H, l, 0, -.06, -.02, .235, .2, .11); for (let i = 0; i < 4; i++) for (const s of [-1, 0, 1]) t.add(BALL, i > 1 && c.tips ? c.tips : H, l * 1.2, s * (.13 + (wave ? .03 * (i % 2) : 0)), -.2 - i * .12, -.03 - i * .012 - (wave && i % 2 ? .03 : 0), .095, .11, .075); tail.position.set(0, .02, -.17); tail.add(fur(t)); head.add(tail);
  }
  if (c.beard) { const g = c.grey; h.add(BALL, c.beard, .026, 0, -.145, .1, .175, .1, .15); h.add(BALL, g, .026, 0, -.19, .17, .085, .055, .07); for (const s of [-1, 1]) { h.add(BALL, g, .024, s * .175, -.07, .08, .06, .12, .1); h.add(BALL, c.beard, .02, s * .05, -.04, .232, .055, .017, .02, 0, 0, -s * .2); h.add(BALL, g, .03, s * .235, .07, -.02, .035, .08, .08); } }
  // --- accessories ---
  if (c.extra === 'pop') { for (const s of [-1, 1]) { k.add(BALL, '#ff3f98', s * .1, .345, .16, -.75, 0, 0, .085, .07, .02); k.ball(s * .262, -.045, .02, .022, '#ffe27a', true); } k.beam([-.03, .35, .17], [.03, .35, .17], .012, '#ffe27a'); k.beam([.26, .03, .04], [.12, -.1, .27], .008, '#2a2a33'); k.ball(.11, -.105, .275, .022, '#2a2a33'); }
  if (c.extra === 'flower') { for (let i = 0; i < 6; i++) { const a = i * 1.047; k.add(BALL, '#ff6fa8', -.235 + Math.cos(a) * .05, .23 + Math.sin(a) * .06, .15, 0, -.6, 0, .042, .042, .02); } k.ball(-.245, .23, .17, .028, '#ffd23f'); }
  if (c.extra === 'band') k.add(new THREE.TorusGeometry(.262, .026, 6, 26), '#ffffff', 0, .2, -.01, Math.PI / 2 - .12, 0, 0, 1, 1, 1.6);
  const lids = new Kit(); for (const s of [-1, 1]) lids.add(BALL, c.skin, s * .099, .078, .216, 0, s * .28, 0, .07, .083, .066); const lid = lids.mesh(mat); lid.visible = false;
  head.add(fur(h), k.mesh(mat, glowMat), lid); an.scale.setScalar(c.big || 1); return { an, head, tail, furs, lids: lid };
}
