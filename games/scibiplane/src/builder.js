// Collects city geometry. Every vertex carries a tint, a glow amount and the layer of the facade texture it uses.
// Triangles go into one of three detail levels, stored in that order, so a distant block can draw just the first part.
import * as THREE from 'three';
export const L = { DECO: 0, GRID: 1, PATCH: 2, TIN: 3, COPPER: 4, FRIEZE: 5, ROOF: 6, GLASS: 7, STONE: 8, CROWN: 9, SIGN: 10, BLADE: 11, AD: 12, PLAIN: 13 };
export const TILE = 32;
export class Builder {
  constructor() { this.p = []; this.n = []; this.c = []; this.uv = []; this.l = []; this.idx = [[], [], []]; this.count = 0; }
  vert(x, y, z, nx, ny, nz, u, v, layer, col, shade, glow) {
    this.p.push(x, y, z); this.n.push(nx * 127, ny * 127, nz * 127, 0); this.uv.push(u, v); this.l.push(layer);
    this.c.push(Math.min(255, col[0] * shade * 255), Math.min(255, col[1] * shade * 255), Math.min(255, col[2] * shade * 255), glow * 255); return this.count++;
  }
  /** a b c d run anticlockwise seen from outside; uv = [u0, v0, u1, v1]. */
  quad(a, b, c, d, uv, o) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const k = Math.hypot(nx, ny, nz) || 1; nx /= k; ny /= k; nz /= k;
    const [u0, v0, u1, v1] = uv, col = o.col || [1, 1, 1], lo = o.lo ?? 1, g = o.glow || 0, l = o.layer ?? 13;
    const i = this.vert(...a, nx, ny, nz, u0, v0, l, col, lo, g); this.vert(...b, nx, ny, nz, u1, v0, l, col, lo, g); this.vert(...c, nx, ny, nz, u1, v1, l, col, 1, g); this.vert(...d, nx, ny, nz, u0, v1, l, col, 1, g);
    this.idx[o.lvl || 0].push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  /** Box standing on y, centred on x z. `rot` turns it about its own centre; `taper` shrinks the top. */
  box(x, y, z, w, h, d, o = {}) {
    const t = o.taper ?? 1, cs = Math.cos(o.rot || 0), sn = Math.sin(o.rot || 0), s = o.scale || TILE, bay = s / 8;
    const P = (px, py, pz) => { const k = py ? t : 1, a = px * w / 2 * k, b = pz * d / 2 * k; return [x + a * cs + b * sn, y + py * h, z - a * sn + b * cs]; };
    const u = q => Math.max(1, Math.round(q / bay)) / 8, u0 = Math.floor(Math.abs(x * 7 + z * 3)) % 8 / 8, v0 = o.v0 ?? Math.round(y / bay) / 8, v1 = v0 + (o.flat ? 1 : Math.max(.125, Math.round(h / bay) / 8)), W = { ...o, lo: o.lo ?? .72 };
    this.quad(P(-1, 0, 1), P(1, 0, 1), P(1, 1, 1), P(-1, 1, 1), [u0, v0, u0 + u(w), v1], W); this.quad(P(1, 0, -1), P(-1, 0, -1), P(-1, 1, -1), P(1, 1, -1), [u0, v0, u0 + u(w), v1], W);
    this.quad(P(1, 0, 1), P(1, 0, -1), P(1, 1, -1), P(1, 1, 1), [u0, v0, u0 + u(d), v1], W); this.quad(P(-1, 0, -1), P(-1, 0, 1), P(-1, 1, 1), P(-1, 1, -1), [u0, v0, u0 + u(d), v1], W);
    const T = { ...o, layer: o.top ?? 6, lo: 1, col: o.topCol || o.col, glow: o.top == null ? 0 : o.glow }; if (o.top !== false) this.quad(P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), P(-1, 1, -1), [0, 0, w / 32, d / 32], T);
    if (o.under) this.quad(P(-1, 0, -1), P(1, 0, -1), P(1, 0, 1), P(-1, 0, 1), [0, 0, w / 32, d / 32], { ...T, layer: o.under === true ? 8 : o.under, col: (o.col || [1, 1, 1]).map(v => v * .5) });
  }
  /** Upright prism, cylinder or cone with n sides. */
  prism(x, z, y0, y1, r0, r1, n, o = {}) {
    const a0 = o.turn ?? Math.PI / n, s = o.scale || TILE, bay = s / 8, side = Math.max(1, Math.round(2 * r0 * Math.sin(Math.PI / n) / bay)) / 8, v0 = Math.round(y0 / bay) / 8, v1 = v0 + Math.max(.125, Math.round((y1 - y0) / bay) / 8), W = { ...o, lo: o.lo ?? .72 };
    const at = (i, r, y) => { const a = a0 + i / n * Math.PI * 2; return [x + Math.sin(a) * r, y, z + Math.cos(a) * r]; };
    for (let i = 0; i < n; i++) this.quad(at(i, r0, y0), at(i + 1, r0, y0), at(i + 1, r1, y1), at(i, r1, y1), [i * side, v0, (i + 1) * side, v1], W);
    if (r1 > .4 && o.top !== false) for (let i = 0; i < n; i += 2) this.quad([x, y1, z], at(i, r1, y1), at(i + 1, r1, y1), at(i + 2, r1, y1), [0, 0, r1 / 32, r1 / 32], { ...o, layer: o.top ?? 6, lo: 1 });
  }
  /** Straight strut between two points. */
  beam(a, b, w, o = {}) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), f = B.clone().sub(A).normalize(), s = new THREE.Vector3(0, 1, 0).cross(f); if (s.lengthSq() < .01) s.set(1, 0, 0); s.normalize().multiplyScalar(w / 2); const u = f.clone().cross(s).normalize().multiplyScalar(w / 2);
    const c = (p, i, j) => [p.x + s.x * i + u.x * j, p.y + s.y * i + u.y * j, p.z + s.z * i + u.z * j], q = [[-1, -1], [1, -1], [1, 1], [-1, 1]], k = A.distanceTo(B) / 32;
    for (let i = 0; i < 4; i++) { const m = q[i], n = q[(i + 1) % 4]; this.quad(c(A, ...m), c(B, ...m), c(B, ...n), c(A, ...n), [0, 0, k, .06], { layer: 13, ...o }); }
  }
  geometry(centre) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.p), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(this.n), 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(this.uv), 2)); g.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(this.c), 4, true)); g.setAttribute('layer', new THREE.BufferAttribute(new Float32Array(this.l), 1));
    const [a, b, c] = this.idx; g.setIndex(new THREE.BufferAttribute(new Uint32Array([...a, ...b, ...c].length), 1)); g.index.array.set(a); g.index.array.set(b, a.length); g.index.array.set(c, a.length + b.length);
    g.userData.ends = [a.length, a.length + b.length, a.length + b.length + c.length]; if (centre) g.computeBoundingSphere(); return g;
  }
}
