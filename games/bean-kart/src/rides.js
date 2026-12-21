// Vehicles other than Bean's kart. All are open-topped so the driver shows from behind, and all drive the same.
import * as THREE from 'three';
import { sign } from './kit.js';

/** Extrude a side profile of [z, y] points across the car. */
function slab(k, pts, w, color, { x = 0, bevel = 0, glow = false } = {}) {
  const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))), d = w - bevel * 2;
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 4 });
  g.translate(0, 0, -d / 2).rotateY(-Math.PI / 2); return k.add(g, color, x, 0, 0, 0, 0, 0, 1, 1, 1, glow);
}
const plate = (body, text, y, z, bg = '#fff4dc', fg = '#2a1a14') => { const m = sign(text, .5, .17, { bg, fg, font: 'Arial Rounded MT Bold, system-ui, sans-serif', weight: 900, glow: .25 }); m.position.set(0, y, z); m.rotation.y = Math.PI; body.add(m); };
const S = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b), four = (x, zf, zr, rf, rr = rf) => [[x, zf, rf], [-x, zf, rf], [x, -zr, rr], [-x, -zr, rr]];

function hub(w, s, r, color, spokes, dark = '#202024') { w.add(new THREE.CylinderGeometry(r * .66, r * .66, .32, 16), color, 0, 0, 0, 0, 0, Math.PI / 2); for (let i = 0; i < spokes; i++) { const a = i / spokes * 6.283; w.add(new THREE.BoxGeometry(.03, r * .5, r * .13), dark, s * .155, Math.cos(a) * r * .34, Math.sin(a) * r * .34, a, 0, 0); } }
const tyre = (w, r, wide = .3) => w.add(new THREE.CylinderGeometry(r, r, wide, 20), '#1d1d21', 0, 0, 0, 0, 0, Math.PI / 2);

export const RIDES = {
  pickup: {
    seat: [0, .52, -.08], wheels: four(.64, .95, .95, .33), wheel(w, s, r) { tyre(w, r); w.add(new THREE.CylinderGeometry(r * .76, r * .76, .31, 18), '#fff6e0', 0, 0, 0, 0, 0, Math.PI / 2); hub(w, s, r, '#c9ced6', 5, '#8b919b'); },
    build(k, [paint, cream, dark], body) {
      slab(k, [[-1.6, .3], [-1.6, .58], [1.5, .58], [1.5, .3]], 1.08, paint, { bevel: .04 });
      slab(k, [[.4, .55], [1.5, .55], [1.55, .74], [1.36, .9], [.4, .95]], .84, paint, { bevel: .09 }); k.box(0, .93, .9, .07, .03, .85, cream);
      for (const [x, z] of [[.62, .95], [-.62, .95], [.62, -.95], [-.62, -.95]]) k.add(S(1, 16, 10), paint, x, .46, z, 0, 0, 0, .2, .32, .46);
      for (let i = 0; i < 5; i++) k.box(0, .45 + i * .075, 1.56, .56, .03, .04, '#dfe4ea'); k.beam([-.62, .3, 1.66], [.62, .3, 1.66], .06, '#dfe4ea', false, 8);
      for (const s of [-1, 1]) {
        k.add(S(.12), '#dfe4ea', s * .43, .68, 1.47); k.add(S(.1), '#fff3c4', s * .43, .68, 1.52, 0, 0, 0, 1, 1, 1, true); k.box(s * .53, .55, -.02, .08, .42, .86, paint); k.box(s * .54, .93, -.02, .1, .05, .86, cream);
        k.beam([s * .5, .95, .42], [s * .42, 1.32, .28], .025, '#dfe4ea'); k.box(s * .52, .58, -1.07, .06, .34, 1.06, paint); k.box(s * .52, .92, -1.07, .1, .05, 1.1, dark); k.box(s * .44, .6, -1.62, .13, .2, .04, '#ff3b30', 0, true);
      }
      k.beam([-.42, 1.32, .28], [.42, 1.32, .28], .025, '#dfe4ea'); k.box(0, .55, -.46, .98, .5, .12, '#8a5a34'); k.box(0, .56, -1.07, .98, .04, 1.05, dark); k.box(0, .58, -1.6, .98, .34, .05, paint);
      // The day's cooking
      k.cyl(-.24, .6, -.95, .19, .2, .3, '#c9ced6', 16); k.cyl(-.24, .9, -.95, .2, .06, .06, '#aeb4bd', 16); k.ball(-.24, .98, -.95, .035, '#2b2b31'); for (const s of [-1, 1]) k.ball(-.24 + s * .22, .8, -.95, .045, '#2b2b31');
      k.cyl(.24, .6, -.98, .17, .23, .2, '#b98a4e', 12); for (const [x, z, c] of [[.16, -.93, '#e23b3b'], [.3, -.9, '#ffc93c'], [.24, -1.06, '#e23b3b'], [.35, -1.05, '#7bc950']]) k.ball(x, .86, z, .085, c);
      for (const x of [.1, .2, .02]) { k.add(new THREE.ConeGeometry(.05, .3, 8), '#ff8a2a', x, .72, -1.36, 1.4, x * 4, 0); k.add(S(.05, 8, 6), '#4c9b45', x, .74, -1.22); }
      plate(body, 'π r yum', .75, -1.635, cream);
    },
  },
  sleek: {
    seat: [0, .44, -.22], wheels: four(.6, 1.0, .98, .33), wheel(w, s, r) { tyre(w, r); hub(w, s, r, '#ffffff', 5, '#ff8fc4'); },
    build(k, [paint, white, mint], body) {
      slab(k, [[-1.5, .24], [-1.62, .42], [-1.58, .72], [-1.35, .84], [-.72, .86], [-.52, .66], [.36, .66], [.56, .86], [1.05, .76], [1.5, .56], [1.62, .4], [1.5, .24]], 1.2, paint, { bevel: .1 });
      k.box(0, .5, -.55, .78, .72, .14, white); k.box(0, .68, .44, .86, .1, .16, white);
      for (const s of [-1, 1]) { k.add(S(1, 16, 10), paint, s * .55, .5, 1.0, 0, 0, 0, .12, .27, .44); k.add(S(1, 16, 10), paint, s * .55, .52, -.98, 0, 0, 0, .13, .3, .46); k.add(S(1), '#ffffff', s * .4, .62, 1.46, .3, s * .4, 0, .15, .035, .06, true); k.add(S(.07), paint, s * .66, .92, .42, 0, 0, 0, 1.2, .8, 1); }
      k.box(0, .66, -1.62, 1.02, .05, .04, '#ff2f55', 0, true); for (const q of [-1, 1]) k.beam([q * .48, .8, .66], [q * .42, 1.12, .42], .022, white); k.beam([-.42, 1.12, .42], [.42, 1.12, .42], .022, white); k.box(0, .17, 0, 1.05, .03, 2.5, '#ff7ac0', 0, true);
      // Squishies and slime on the back deck
      k.add(S(1), mint, -.3, .86, -1.02, 0, 0, 0, .2, .05, .2); k.add(S(1), mint, -.3, .8, -1.5, 0, 0, 0, .06, .14, .06); k.add(S(1), mint, -.2, .85, -1.32, 0, 0, 0, .07, .05, .2);
      k.ball(-.3, 1.0, -1.02, .14, '#b79bff'); for (let i = 0; i < 6; i++) { const a = i * 1.047; k.ball(-.3 + Math.cos(a) * .13, .9, -1.02 + Math.sin(a) * .13, .045, '#b79bff'); }
      k.add(S(1), '#fff3f8', .24, .97, -1.02, 0, 0, 0, .17, .13, .14); for (const s of [-1, 1]) k.add(new THREE.ConeGeometry(.055, .11, 6), '#ffb3d6', .24 + s * .1, 1.1, -1.02);
      for (const [x, y] of [[-.3, 1.02], [.24, .98]]) for (const s of [-1, 1]) k.ball(x + s * .05, y, -1.155, .018, '#2a1a24');
      plate(body, 'LOLA', .46, -1.635, '#fff', '#ff2f86');
    },
  },
  cyber: {
    seat: [0, .4, -.12], flat: true, wheels: four(.66, .98, .98, .37), wheel(w, s, r) { tyre(w, r, .32); w.add(new THREE.CylinderGeometry(r * .72, r * .72, .34, 6), '#3b3f46', 0, 0, 0, 0, 0, Math.PI / 2); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; w.add(new THREE.BoxGeometry(.34, .06, .08), '#2c2c31', 0, Math.cos(a) * r, Math.sin(a) * r, -a, 0, 0); } hub(w, s, r * .7, '#7d848d', 3); },
    build(k, [steel, dark, gold], body) {
      slab(k, [[-1.42, .3], [-1.64, .46], [-1.6, .94], [-.62, .94], [-.52, .6], [.42, .6], [.58, .96], [1.56, .72], [1.64, .44], [1.45, .3]], 1.18, steel);
      for (const s of [-1, 1]) {
        const x = s * .57; slab(k, [[.62, .94], [.5, .94], [-.2, 1.5], [-.16, 1.6]], .05, steel, { x }); slab(k, [[-.16, 1.6], [-.2, 1.49], [-1.6, .92], [-1.6, 1.0]], .05, steel, { x });
        for (const z of [.98, -.98]) slab(k, [[z - .5, .32], [z - .36, .72], [z + .36, .72], [z + .5, .32]], .1, dark, { x: s * .58 });
      }
      k.box(0, .67, 1.6, 1.12, .035, .05, '#ffffff', 0, true); k.box(0, .82, -1.62, 1.12, .045, .04, '#ff2a2a', 0, true); k.box(0, .3, 1.55, 1.1, .16, .16, dark); k.box(0, .3, -1.56, 1.1, .16, .16, dark); k.box(0, .945, -1.1, .9, .02, .9, dark); k.box(0, .5, -.5, .7, .62, .12, dark);
      // Surfboard, because you never know
      k.add(S(1, 18, 12), gold, .3, 1.16, -1.22, -.32, .06, 0, .17, .035, .82); k.add(S(1, 18, 12), '#1f8a5b', .3, 1.172, -1.225, -.32, .06, 0, .05, .035, .78); k.add(new THREE.ConeGeometry(.07, .16, 6), '#1f8a5b', .33, .87, -1.72, Math.PI, 0, 0, .3, 1, 1);
      plate(body, "G'DAY", .56, -1.655, '#1f8a5b', '#ffd23f');
    },
  },
  gamepad: {
    seat: [0, .42, -.28], wheels: four(.68, .84, .78, .33), wheel(w, s, r) { tyre(w, r); w.add(S(r * .74, 16, 12), '#ffffff', s * .06, 0, 0, 0, 0, 0, .7, 1, 1); for (let i = 0; i < 5; i++) { const a = i * 1.2566; w.add(S(1, 8, 6), '#17181c', s * .2, Math.cos(a) * r * .5, Math.sin(a) * r * .5, 0, 0, 0, .04, r * .16, r * .16); } w.add(S(1, 8, 6), '#17181c', s * .235, 0, 0, 0, 0, 0, .02, r * .2, r * .2); },
    build(k, [blue, white, orange], body) {
      k.box(0, .22, -.1, 1.0, .14, 2.3, '#2a2d36'); slab(k, [[.35, .34], [.35, .66], [1.3, .6], [1.48, .46], [1.4, .34]], 1.1, blue, { bevel: .1 });
      for (const s of [-1, 1]) { k.add(S(1, 18, 12), blue, s * .47, .44, 1.36, 0, s * .35, 0, .26, .22, .44); k.add(S(1), blue, s * .52, .42, -.1, 0, 0, 0, .17, .2, .95); k.cyl(s * .2, .62, .72, .07, .07, .07, '#17181c', 12); k.ball(s * .2, .72, .72, .095, '#2f3340', false, .5); k.box(s * .3, .3, -1.36, .16, .1, .05, '#ff3b30', 0, true); }
      k.box(.34, .6, 1.08, .24, .06, .08, '#17181c'); k.box(.34, .6, 1.08, .08, .06, .24, '#17181c');
      for (const [x, z, c] of [[0, .11, '#ffd23f'], [0, -.11, '#4fd06a'], [.11, 0, '#4aa3ff'], [-.11, 0, '#ff5f5f']]) k.ball(-.34 + x, .62, 1.08 + z, .055, c, true);
      k.box(0, .3, -.98, .95, .24, .62, blue); k.box(0, .5, -.62, .74, .72, .15, '#2a2d36');
      // Hoop and ball
      k.beam([.36, .5, -1.2], [.36, 1.32, -1.2], .03, '#c9ced6'); k.box(.36, 1.22, -1.2, .46, .34, .03, white); k.box(.36, 1.27, -1.22, .2, .14, .02, orange); k.add(new THREE.TorusGeometry(.12, .016, 6, 16), orange, .36, 1.25, -1.35, Math.PI / 2, 0, 0);
      k.ball(-.28, .72, -1.05, .19, orange); k.add(new THREE.TorusGeometry(.192, .008, 4, 20), '#2a1a14', -.28, .72, -1.05); k.add(new THREE.TorusGeometry(.192, .008, 4, 20), '#2a1a14', -.28, .72, -1.05, Math.PI / 2, 0, 0);
      plate(body, 'ASA 10', .4, -1.345, white, '#1c4fc4');
    },
  },
  cycle: {
    seat: [0, .55, -.34], bike: true, wheels: [[0, 1.02, .5], [0, -1.02, .5]],
    wheel(w, s, r, [, , glow]) { w.add(new THREE.CylinderGeometry(r, r, .26, 26), '#101218', 0, 0, 0, 0, 0, Math.PI / 2); for (const x of [-.135, .135]) { w.add(new THREE.TorusGeometry(r * .8, .03, 6, 30), glow, x, 0, 0, 0, Math.PI / 2, 0, 1, 1, 1, true); for (let i = 0; i < 3; i++) { const a = i * 2.094; w.add(new THREE.BoxGeometry(.012, r * .3, .035), glow, x, Math.cos(a) * r * .45, Math.sin(a) * r * .45, a, 0, 0, 1, 1, 1, true); } } },
    build(k, [black, , glow], body) {
      slab(k, [[-1.2, .72], [-1.0, 1.02], [-.62, .86], [-.3, .62], [.12, .66], [.5, 1.0], [.95, 1.08], [1.3, .92], [1.05, .74], [.55, .5], [.35, .22], [-.4, .22], [-.62, .5]], .4, black, { bevel: .08 });
      for (const s of [-1, 1]) { slab(k, [[-1.05, .86], [-1.0, .92], [-.55, .72], [-.25, .44], [.3, .44], [.62, .82], [1.05, .96], [1.08, .9], [.7, .76], [.36, .38], [-.3, .38], [-.62, .66]], .02, glow, { x: s * .205, glow: true }); k.add(S(1), black, s * .2, .42, 0, 0, 0, 0, .1, .15, .34); k.beam([s * .08, 1.0, .5], [s * .27, 1.08, .34], .03, '#2b2f3a'); }
      k.box(0, .93, 1.24, .22, .05, .06, '#ffffff', 0, true); k.box(0, .9, -1.14, .24, .06, .05, glow, 0, true);
    },
  },
};
