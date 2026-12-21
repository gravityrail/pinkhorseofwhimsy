// Extra life around the course: a bouncing crowd, hot-air balloons and the winners' podium.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Kit, rand, sign } from './kit.js';
import { uniforms } from './world.js';

const COATS = ['#fff3e0', '#e98b3a', '#8a5a3a', '#4a4038', '#ff9ecb', '#c9c4bd', '#d8a868', '#9fc6ff'];
let fan, fanMat;
/** Little round animals who jump up and down. One draw call however many there are. */
export function crowd(spots, seed = 5) {
  if (!fan) {
    const k = new Kit(), S = new THREE.SphereGeometry(1, 9, 7), W = '#ffffff'; k.add(S, W, 0, .5, 0, 0, 0, 0, .34, .5, .3); k.add(S, W, 0, 1.12, 0, 0, 0, 0, .36, .33, .32);
    for (const s of [-1, 1]) { k.add(new THREE.ConeGeometry(.12, .26, 5), W, s * .2, 1.47, 0, 0, 0, -s * .25); k.add(new THREE.SphereGeometry(1, 6, 4), W, s * .38, .85, .05, 0, 0, s * .6, .08, .26, .08); k.add(new THREE.SphereGeometry(1, 6, 4), '#15100e', s * .13, 1.17, .3, 0, 0, 0, .045, .07, .03); }
    k.add(new THREE.SphereGeometry(1, 5, 4), '#15100e', 0, 1.07, .34, 0, 0, 0, .045, .035, .03); fan = mergeGeometries(k.parts);
    fanMat = new THREE.MeshLambertMaterial({ vertexColors: true }); fanMat.onBeforeCompile = s => { s.uniforms.uT = uniforms.time; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', 'vec3 transformed=position; float f=uT*(6.+mod(float(gl_InstanceID)*1.7,3.))+float(gl_InstanceID)*2.1, j=abs(sin(f)); transformed.y*=.88+.16*j; transformed.y+=j*.38; transformed.x+=sin(f*.5)*.1*position.y;'); };
  }
  const m = new THREE.InstancedMesh(fan, fanMat, spots.length), o = new THREE.Object3D(), c = new THREE.Color(), r = rand(seed);
  spots.forEach((p, i) => { o.position.set(p.x, p.y, p.z); o.rotation.y = p.a + (r() - .5) * .5; o.scale.setScalar(.75 + r() * .5); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(COATS[r() * COATS.length | 0])); }); m.computeBoundingSphere(); m.boundingSphere.radius += 2; return m;
}
/** Three hot-air balloons that drift slowly over town. */
export class Balloons {
  constructor(scene, mat, x, z, y) {
    this.list = [[70, -150, 58, ['#e23b3b', '#fff4dc']], [-150, -120, 80, ['#ff8fc4', '#ffe066']], [130, 90, 95, ['#3f8fd9', '#fff4dc']]].map(([dx, dz, h, [a, b]], n) => {
      const k = new Kit(); for (let i = 0; i < 12; i++) k.add(new THREE.SphereGeometry(6, 2, 12, i * Math.PI / 6, Math.PI / 6), i % 2 ? a : b, 0, 0, 0, 0, 0, 0, 1, 1.12, 1);
      k.cyl(0, -8.2, 0, 1.1, 2.6, 2.4, a, 12); for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) k.beam([sx * .8, -8, sz * .8], [sx * .7, -10.4, sz * .7], .05, '#6b4a30', false, 4); k.box(0, -11.8, 0, 1.8, 1.4, 1.8, '#a8743f');
      k.ball(0, -9.9, 0, .55, '#fffdf6'); for (const s of [-1, 1]) { k.ball(s * .4, -9.45, 0, .2, '#fffdf6'); k.ball(s * .2, -9.85, .48, .09, '#1c1416'); k.ball(s * .2, -9.85, -.48, .09, '#1c1416'); } // a passenger
      const m = k.mesh(mat); m.children[0].castShadow = false; scene.add(m); return { m, x: x + dx, z: z + dz, y: y + h, n };
    });
  }
  update(t) { for (const b of this.list) { b.m.position.set(b.x + Math.sin(t * .021 + b.n * 2) * 45, b.y + Math.sin(t * .35 + b.n) * 2.2, b.z + Math.cos(t * .017 + b.n) * 45); b.m.rotation.y = t * .06 + b.n; } }
}
/** Winners' blocks for first, second and third; racers face the block's +z side. */
export function podium(mat) {
  const G = new THREE.Group(), k = new Kit(), steps = [[0, 1.35, '#ffc93c'], [-3.1, .85, '#d5dbe2'], [3.1, .5, '#d98a4a']];
  for (const [x, h, c] of steps) { k.box(x, -1, 0, 3, h + 1, 3.8, '#fff4dc'); k.box(x, h - .14, 0, 3.12, .16, 3.92, c); } G.add(k.mesh(mat));
  steps.forEach(([x, h, c], i) => { const s = sign(String(i + 1), .9, h > .6 ? .62 : .36, { bg: '#fff4dc', fg: i ? '#7a5a3a' : '#e23b3b', border: false, font: 'Arial Rounded MT Bold, system-ui, sans-serif', weight: 900, glow: .4 }); s.position.set(x, (h - .14) / 2, 1.92); G.add(s); });
  return { G, spots: steps.map(([x, h]) => ({ x, y: h + .02 })) };
}
