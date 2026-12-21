// Small helpers for building merged, vertex-coloured geometry and canvas textures.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const C = new THREE.Color(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3();
export function rand(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function paint(g, color) {
  C.set(color); const n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = C.r; a[i * 3 + 1] = C.g; a[i * 3 + 2] = C.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g;
}
export class Kit {
  constructor() { this.parts = []; this.glow = []; }
  add(g, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx, glow = false) {
    if (g.index) g = g.toNonIndexed(); else g = g.clone();
    g.deleteAttribute('uv'); g.applyMatrix4(M.compose(V.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S.set(sx, sy, sz)));
    (glow ? this.glow : this.parts).push(paint(g, color)); return this;
  }
  /** Box sitting on y (y = underside). */
  box(x, y, z, w, h, d, color, ry = 0, glow = false) { return this.add(new THREE.BoxGeometry(w, h, d), color, x, y + h / 2, z, 0, ry, 0, 1, 1, 1, glow); }
  cyl(x, y, z, r0, r1, h, color, n = 12, glow = false) { return this.add(new THREE.CylinderGeometry(r1, r0, h, n), color, x, y + h / 2, z, 0, 0, 0, 1, 1, 1, glow); }
  ball(x, y, z, r, color, glow = false, sy = 1) { return this.add(new THREE.SphereGeometry(r, 14, 10), color, x, y, z, 0, 0, 0, 1, sy, 1, glow); }
  /** Gabled roof, ridge along x (or z when alongZ). */
  gable(x, y, z, w, h, d, color, alongZ = false) {
    const a = w / 2, b = d / 2, g = new THREE.BufferGeometry();
    const p = alongZ ? [[-a, 0, -b], [a, 0, -b], [a, 0, b], [-a, 0, b], [0, h, -b], [0, h, b]] : [[-a, 0, b], [-a, 0, -b], [a, 0, -b], [a, 0, b], [-a, h, 0], [a, h, 0]];
    const f = [[0, 4, 1], [2, 5, 3], [0, 3, 5], [0, 5, 4], [1, 4, 5], [1, 5, 2], [0, 1, 2], [0, 2, 3]].flat().flatMap(i => p[i]);
    g.setAttribute('position', new THREE.Float32BufferAttribute(f, 3)); g.computeVertexNormals(); return this.add(g, color, x, y, z);
  }
  hip(x, y, z, w, h, d, color, top = .25) {
    const g = new THREE.CylinderGeometry(top * Math.SQRT1_2, Math.SQRT1_2, 1, 4, 1); g.rotateY(Math.PI / 4); const f = g.toNonIndexed(); f.computeVertexNormals();
    return this.add(f, color, x, y + h / 2, z, 0, 0, 0, w, h, d);
  }
  beam(a, b, r, color, glow = false, n = 5) {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length(), g = new THREE.CylinderGeometry(r, r, l, n).toNonIndexed();
    g.deleteAttribute('uv'); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
    g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); (glow ? this.glow : this.parts).push(paint(g, color)); return this;
  }
  mesh(mat, glowMat) {
    const G = new THREE.Group();
    if (this.parts.length) { const m = new THREE.Mesh(mergeGeometries(this.parts), mat); m.castShadow = m.receiveShadow = true; G.add(m); }
    if (this.glow.length) G.add(new THREE.Mesh(mergeGeometries(this.glow), glowMat));
    return G;
  }
}
export function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
export function tex(c, repeat = true) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
/** A lit sign: text on a panel, facing +z. */
export function sign(text, w, h, { bg = '#22351f', fg = '#ffe9b8', font = 'Georgia, serif', weight = 700, vertical = false, border = true, glow = .55 } = {}) {
  const px = 512, ph = Math.max(48, Math.round(px * h / w)), W = vertical ? 160 : px, H = vertical ? Math.round(160 * h / w) : ph;
  const c = canvas(W, H, g => {
    g.fillStyle = bg; g.fillRect(0, 0, W, H); if (border) { g.strokeStyle = fg; g.lineWidth = 5; g.strokeRect(7, 7, W - 14, H - 14); }
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (vertical) { const s = H / (text.length + .6); g.font = `${weight} ${Math.min(s * .95, W * .8)}px ${font}`; [...text].forEach((ch, i) => g.fillText(ch, W / 2, s * (i + .8))); }
    else {
      const lines = text.split('\n'); let fs = H / lines.length * .72; g.font = `${weight} ${fs}px ${font}`;
      const m = Math.max(...lines.map(l => g.measureText(l).width)); if (m > W * .9) { fs *= W * .9 / m; g.font = `${weight} ${fs}px ${font}`; }
      lines.forEach((l, i) => g.fillText(l, W / 2, H / 2 + (i - (lines.length - 1) / 2) * fs * 1.12));
    }
  });
  const t = tex(c, false);
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: glow }));
}
/** Free-standing sign letters on a clear background, facing both ways. */
export function letters(text, w, h, fg, edge, font = 'Impact, sans-serif') {
  const c = canvas(1024, Math.round(1024 * h / w), (g, W, H) => { g.textAlign = 'center'; g.textBaseline = 'middle'; let fs = H * .92; g.font = `700 ${fs}px ${font}`; const m = g.measureText(text).width; if (m > W * .94) { fs *= W * .94 / m; g.font = `700 ${fs}px ${font}`; } g.lineJoin = 'round'; g.lineWidth = fs * .13; g.strokeStyle = edge; g.strokeText(text, W / 2, H / 2); g.fillStyle = fg; g.fillText(text, W / 2, H / 2); });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex(c, false), alphaTest: .5, side: THREE.DoubleSide }));
}
