// Turns the baked map into three.js scenery: terrain, streets, buildings, trees, water, sky.
import * as THREE from 'three';
import { Kit, canvas, tex, rand, paint } from './kit.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const CH = 64; // terrain cells per chunk
export const uniforms = { snow: { value: 0 }, time: { value: 0 } };

function snowy(mat, amount = 1) {
  mat.onBeforeCompile = s => {
    s.uniforms.uSnow = uniforms.snow;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vUp;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvUp = normalize(mat3(modelMatrix) * objectNormal).y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vUp; uniform float uSnow;')
      .replace('#include <color_fragment>', `#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86,.9,.98), uSnow * ${amount.toFixed(2)} * smoothstep(.35,.75,vUp));`);
  };
  return mat;
}

// ---- facade textures -------------------------------------------------------
function facades() {
  const r = rand(7);
  // Albedo + a matching night-window glow map.
  const make = (w, h, draw) => { const a = canvas(w, h, () => {}), b = canvas(w, h, g => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); }); draw(a.getContext('2d'), b.getContext('2d')); return { map: tex(a), emissiveMap: tex(b) }; };
  const pane = (g, n, x, y, w, h, lit, bars = true) => {
    const gr = g.createLinearGradient(x, y, x, y + h); gr.addColorStop(0, '#8fb2c4'); gr.addColorStop(.5, '#5b7686'); gr.addColorStop(1, '#394a55');
    g.fillStyle = gr; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(x, y + h * .7); g.lineTo(x + w * .7, y); g.lineTo(x + w, y); g.lineTo(x, y + h); g.fill();
    if (lit) { n.fillStyle = lit; n.fillRect(x, y, w, h); }
    if (bars) { g.fillStyle = '#fff'; n.fillStyle = '#000'; for (const c of [g, n]) { c.fillRect(x + w / 2 - 2, y, 4, h); c.fillRect(x, y + h / 2 - 2, w, 4); } }
  };
  const warm = () => r() < .55 ? ['#ffb650', '#ffcf7d', '#ff9f3d', '#ffe0a0'][r() * 4 | 0] : null;
  const siding = make(512, 256, (g, n) => { // 8m x 3m, one storey, 3 windows
    g.fillStyle = '#e4e4e4'; g.fillRect(0, 0, 512, 256);
    for (let y = 0; y < 256; y += 11) { g.fillStyle = 'rgba(0,0,0,.17)'; g.fillRect(0, y, 512, 2); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, y + 2, 512, 2); }
    [60, 232, 400].forEach((x, i) => { g.fillStyle = '#fff'; g.fillRect(x - 9, 54, 74, 126); g.fillRect(x - 14, 176, 84, 9); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x - 14, 185, 84, 4); pane(g, n, x, 63, 56, 108, warm()); });
  });
  const brick = make(512, 512, (g, n) => { // 8m x 4m upper floor
    g.fillStyle = '#b9b0a8'; g.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 12) for (let x = -(y / 12 % 2) * 15; x < 512; x += 30) { const v = 196 + r() * 50 | 0; g.fillStyle = `rgb(${v},${v - 6},${v - 10})`; g.fillRect(x, y, 28, 10); }
    g.fillStyle = '#efe6d6'; g.fillRect(0, 0, 512, 20); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, 20, 512, 6);
    [44, 172, 300, 428].forEach(x => {
      g.fillStyle = '#fbf3e2'; g.beginPath(); g.arc(x + 20, 150, 42, Math.PI, 0); g.fill(); g.fillRect(x - 22, 148, 84, 240); g.fillRect(x - 30, 380, 100, 16);
      const lit = warm(); pane(g, n, x - 10, 150, 60, 226, lit); g.fillStyle = '#5b7686'; g.beginPath(); g.arc(x + 20, 151, 30, Math.PI, 0); g.fill(); if (lit) { n.fillStyle = lit; n.beginPath(); n.arc(x + 20, 151, 30, Math.PI, 0); n.fill(); }
    });
  });
  const shop = make(1024, 256, (g, n) => { // 16m x 4m, three storefronts
    g.fillStyle = '#d8d0c6'; g.fillRect(0, 0, 1024, 256);
    const aw = ['#b23a48', '#2f6f5e', '#d08c2f', '#355c8a', '#7a3b69'];
    for (let i = 0; i < 4; i++) {
      const x = i * 256; g.fillStyle = ['#4a3428', '#2f4038', '#5b2f2a', '#33415c'][i]; g.fillRect(x + 8, 60, 240, 196); g.fillStyle = '#f3ead8'; g.fillRect(x + 8, 22, 240, 40);
      pane(g, n, x + 18, 78, 84, 132, '#ffcf86', false); pane(g, n, x + 154, 78, 84, 132, '#ffc070', false); pane(g, n, x + 110, 88, 36, 150, '#ffb65a', false);
      for (let k = 0; k < 14; k++) { const px = x + 22 + (k % 7) * 11 + (k > 6 ? 136 : 0); g.fillStyle = `hsl(${r() * 360},55%,60%)`; g.fillRect(px, 184 - r() * 16, 8, 26); }
      for (let k = 0; k < 12; k++) { g.fillStyle = k % 2 ? '#fff6e6' : aw[i]; g.beginPath(); g.moveTo(x + 14 + k * 19, 52); g.lineTo(x + 33 + k * 19, 52); g.lineTo(x + 33 + k * 19, 86); g.arc(x + 23.5 + k * 19, 86, 9.5, 0, Math.PI); g.fill(); n.fillStyle = '#000'; n.fillRect(x + 14 + k * 19, 52, 19, 40); }
    }
  });
  const big = make(512, 256, (g, n) => { // 12m x 5m stucco
    g.fillStyle = '#dedad2'; g.fillRect(0, 0, 512, 256); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},.05)`; g.fillRect(r() * 512, r() * 256, 4, 4); }
    g.fillStyle = '#a89f92'; g.fillRect(0, 226, 512, 30); g.fillStyle = '#c4bdb1'; g.fillRect(0, 0, 512, 26);
    [40, 210, 380].forEach(x => { g.fillStyle = '#fff'; g.fillRect(x - 6, 74, 104, 102); pane(g, n, x, 80, 92, 90, warm()); });
  });
  return { siding, brick, shop, big };
}
const FACE = { siding: [8, 3], brick: [8, 4], shop: [16, 4], big: [12, 5] };

const HOUSE = ['#f2ead8', '#c9d8dc', '#e8c98d', '#a9bfa1', '#d99a7c', '#f7f3ea', '#8fa9b8', '#c7b4d1', '#e6d7a8', '#b9735c', '#9db58a', '#eadfd0'];
const BRICK = ['#b5563f', '#a4503d', '#c4694c', '#e6d3b0', '#d8b98d', '#9c4a3c', '#cfd3c2', '#b86b52'];
const ROOF = ['#5d5650', '#6b4a3c', '#4a5258', '#75604c', '#584a44', '#3f4a45'], BIG = ['#e8dcc4', '#d9cbb4', '#cfd6d4', '#e2c9a8', '#c9bba6'];

export function obb(P) {
  let best = null;
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < .5) continue;
    const ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l; let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
    for (const [x, z] of P) { const u = x * ux + z * uz, v = -x * uz + z * ux; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    const A = (u1 - u0) * (v1 - v0);
    if (!best || A < best.A) { const cu = (u0 + u1) / 2, cv = (v0 + v1) / 2; best = { A, ux, uz, w: u1 - u0, d: v1 - v0, cx: cu * ux - cv * uz, cz: cu * uz + cv * ux }; }
  }
  return best;
}
const area = P => { let s = 0; P.forEach((a, i) => { const b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; }); return Math.abs(s) / 2; };

export class Soup {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; }
  tri(a, b, c, n, col, ua = [0, 0], ub = [0, 0], uc = [0, 0]) { this.p.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) { this.n.push(...n); this.c.push(col.r, col.g, col.b); } this.u.push(...ua, ...ub, ...uc); }
  quad(a, b, c, d, n, col, u0 = 0, v0 = 0, u1 = 1, v1 = 1) { this.tri(a, b, c, n, col, [u0, v0], [u1, v0], [u1, v1]); this.tri(a, c, d, n, col, [u0, v0], [u1, v1], [u0, v1]); }
  geo() { const g = new THREE.BufferGeometry(), f = (k, a, n) => g.setAttribute(k, new THREE.Float32BufferAttribute(a, n)); f('position', this.p, 3); f('normal', this.n, 3); f('color', this.c, 3); f('uv', this.u, 2); return g; }
}

export async function buildWorld(scene, town, groundURL, farHeights, onStep, handmade = new Set()) {
  const W = { group: new THREE.Group(), night: [], chunks: [], blocks: [] }; scene.add(W.group);
  const plain = W.plain = snowy(new THREE.MeshLambertMaterial({ vertexColors: true }));
  const glow = W.glow = new THREE.MeshBasicMaterial({ vertexColors: true });
  const step = async t => { onStep?.(t); await new Promise(r => setTimeout(r)); };

  // ---- ground --------------------------------------------------------------
  await step('Rolling out the Sierra foothills');
  const gt = await new THREE.TextureLoader().loadAsync(groundURL); gt.colorSpace = THREE.SRGBColorSpace; gt.anisotropy = 8; gt.flipY = false;
  const rr = rand(3), detail = tex(canvas(256, 256, g => { g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 9000; i++) { const v = 90 + rr() * 90 | 0; g.fillStyle = `rgba(${v},${v},${v},.55)`; g.fillRect(rr() * 256, rr() * 256, 1 + rr() * 2, 1 + rr() * 5); } })); detail.colorSpace = THREE.NoColorSpace;
  const groundMat = new THREE.MeshLambertMaterial({ map: gt });
  groundMat.onBeforeCompile = s => {
    s.uniforms.uSnow = uniforms.snow; s.uniforms.uDetail = { value: detail };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position.xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vW; uniform float uSnow; uniform sampler2D uDetail;')
      .replace('#include <map_fragment>', `#include <map_fragment>
        float dt = texture2D(uDetail, vW*.11).r*.6 + texture2D(uDetail, vW*.023).g*.6;
        diffuseColor.rgb *= .32 + dt*1.35;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.84,.89,.97)*(.75+dt*.4), uSnow*.88);`);
  };
  const n1 = town.nx + 1;
  for (let cj = 0; cj < town.nz; cj += CH) for (let ci = 0; ci < town.nx; ci += CH) {
    const g = new THREE.BufferGeometry(), k = CH + 1, p = new Float32Array(k * k * 3), nn = new Float32Array(k * k * 3), uv = new Float32Array(k * k * 2), ix = [];
    for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) {
      const I = Math.min(ci + i, town.nx), J = Math.min(cj + j, town.nz), q = j * k + i, h = (a, b) => town.hm[Math.max(0, Math.min(town.nz, b)) * n1 + Math.max(0, Math.min(town.nx, a))] / 100;
      p[q * 3] = town.x0 + I * town.cell; p[q * 3 + 1] = h(I, J); p[q * 3 + 2] = town.z0 + J * town.cell;
      const dx = h(I - 1, J) - h(I + 1, J), dz = h(I, J - 1) - h(I, J + 1), l = Math.hypot(dx, dz, 16); nn[q * 3] = dx / l; nn[q * 3 + 1] = 16 / l; nn[q * 3 + 2] = dz / l;
      uv[q * 2] = I / town.nx; uv[q * 2 + 1] = J / town.nz;
      if (i < CH && j < CH) ix.push(q, q + k, q + 1, q + 1, q + k, q + k + 1);
    }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(ix);
    const m = new THREE.Mesh(g, groundMat); m.receiveShadow = true; W.group.add(m);
  }
  { // distant hills
    const f = town.far, k = f.n + 1, p = [], c = [], ix = [], col = new THREE.Color();
    for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) {
      const x = f.x0 + i * f.cell, z = f.z0 + j * f.cell, inn = x > town.x0 + 20 && x < town.x1 - 20 && z > town.z0 + 20 && z < town.z1 - 20;
      p.push(x, farHeights[j * k + i] / 50 - (inn ? 60 : 1.5), z); col.set('#5d6f42').offsetHSL(Math.sin(x * .004) * .02, 0, Math.sin(z * .006 + x * .003) * .04); c.push(col.r, col.g, col.b);
      if (i < f.n && j < f.n) { const q = j * k + i; ix.push(q, q + k, q + 1, q + 1, q + k, q + k + 1); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); const hills = new THREE.Mesh(g, plain); hills.userData.far = true; W.group.add(hills);
  }

  const chunkKey = (x, z) => `${Math.floor((x - town.x0) / 512)},${Math.floor((z - town.z0) / 512)}`;
  const chunked = () => { const m = new Map(); return { m, get(x, z) { const k = chunkKey(x, z); let s = m.get(k); if (!s) m.set(k, s = new Soup()); return s; } }; };

  // ---- streets -------------------------------------------------------------
  await step('Paving Main Street');
  const roads = chunked(), col = c => new THREE.Color(c), up = [0, 1, 0];
  const RC = { pedestrian: col('#a3988a'), service: col('#66656a'), track: col('#a08258'), motorway: col('#77767a'), trunk: col('#747377'), motorway_link: col('#737276') }, ASPH = col('#5d5d63'), KERB = col('#b9b2a6'), YEL = col('#f0b429'), WHT = col('#e9e6dc'), CONC = col('#a9a59c');
  // Sample each way densely so the ribbon hugs the terrain.
  const ribbon = (pts, off0, off1, lift, color, ci) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const a = pts[i], b = pts[i + 1], S = roads.get(a.x, a.z), P = (q, o) => { const x = q.x + q.nx * o, z = q.z + q.nz * o; return [x, (q.deck ? q.y : Math.max(q.y - .5, town.terrain(x, z)) + .14) + lift, z]; };
      S.quad(P(a, off1), P(a, off0), P(b, off0), P(b, off1), up, color);
    }
  };
  const isJ = new Uint8Array(town.nodes.length); town.adj.forEach((a, i) => { if (a.filter(e => town.ways[e.way].c !== 'service').length > 2) isJ[i] = 1; });
  const ORDER = ['track', 'service', 'pedestrian', 'residential', 'unclassified', 'tertiary_link', 'secondary_link', 'motorway_link', 'trunk_link', 'tertiary', 'secondary', 'trunk', 'motorway'];
  const rails = new Map();
  W.lamps = [];
  for (const w of town.ways) {
    const N = w.n.map(i => town.nodes[i]), pts = [];
    for (let i = 0; i + 1 < N.length; i++) {
      const [ax, az] = N[i], [bx, bz] = N[i + 1], l = Math.hypot(bx - ax, bz - az), k = Math.max(1, Math.ceil(l / 4));
      for (let s = i ? 1 : 0; s <= k; s++) { const t = s / k, x = ax + (bx - ax) * t, z = az + (bz - az) * t; pts.push({ x, z, y: w.h ? w.h[i] + (w.h[i + 1] - w.h[i]) * t + .16 : town.terrain(x, z), deck: !!w.h, j: s === k ? isJ[w.n[i + 1]] : s === 0 ? isJ[w.n[i]] : 0 }); }
    }
    let L = 0; pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z) || 1; p.nx = (b.z - a.z) / l; p.nz = -(b.x - a.x) / l; if (i) L += Math.hypot(p.x - a.x, p.z - a.z); p.s = L; });
    const hw = w.w / 2, lift = ORDER.indexOf(w.c) * .007, major = /secondary$|tertiary$/.test(w.c), hiway = w.c === 'motorway' || w.c === 'trunk';
    const mid = pts[pts.length >> 1], downtown = Math.hypot(mid.x - 40, mid.z - 20) < 330;
    if (!w.h && (major || downtown && w.c === 'residential')) ribbon(pts, -hw - 1.9, hw + 1.9, -.06, KERB);
    const rcol = w.c === 'pedestrian' && !downtown ? RC.service : RC[w.c] || ASPH; ribbon(pts, -hw, hw, lift, rcol);
    for (const e of [pts[0], pts[pts.length - 1]]) { // round ends to close junction gaps
      const S = roads.get(e.x, e.z), P = a => { const x = e.x + Math.cos(a) * hw, z = e.z + Math.sin(a) * hw; return [x, (e.deck ? e.y : Math.max(e.y - .5, town.terrain(x, z)) + .14) + lift - .003, z]; };
      for (let k = 0; k < 10; k++) S.tri([e.x, e.y + (e.deck ? 0 : .14) + lift - .003, e.z], P((k + 1) * .6283), P(k * .6283), up, rcol);
    }
    // Paint: stop short of junctions.
    const jd = pts.filter(p => p.j).map(p => p.s), clear = p => jd.every(s => Math.abs(s - p.s) > 11);
    for (let i = 0; i + 1 < pts.length; i++) {
      const sl = pts.slice(i, i + 2); if (!clear(sl[0]) || !clear(sl[1])) continue;
      if (major && !w.o) { ribbon(sl, .1, .26, .1, YEL); ribbon(sl, -.26, -.1, .1, YEL); }
      if (major || hiway || w.c === 'motorway_link') { ribbon(sl, hw - .5, hw - .34, .1, WHT); ribbon(sl, -hw + .34, -hw + .5, .1, hiway || w.c === 'motorway_link' ? YEL : WHT); }
      if ((hiway || major && w.o) && (i % 3 === 0)) ribbon(sl, -.09, .09, .1, WHT);
      if (w.c === 'pedestrian' && downtown && i % 2) ribbon(sl, -hw + .4, hw - .4, .05, col('#968b7e'));
    }
    if (w.b) { // bridge deck sides, rails and piers
      const S = roads, H = w.h.length > 2;
      for (let i = 0; i + 1 < pts.length; i++) for (const sd of [-1, 1]) {
        const a = pts[i], b = pts[i + 1], o = hw * sd, n = [a.nx * sd, 0, a.nz * sd], A = [a.x + a.nx * o, a.y, a.z + a.nz * o], B = [b.x + b.nx * o, b.y, b.z + b.nz * o], v = (p, d, q = 0) => [p[0] - n[0] * q, p[1] + d, p[2] - n[2] * q], T = S.get(a.x, a.z);
        const f = sd > 0 ? (a, b, c, d, n) => T.quad(a, b, c, d, n, CONC) : (a, b, c, d, n) => T.quad(b, a, d, c, n, CONC);
        f(v(A, -1.1), v(B, -1.1), v(B, .85), v(A, .85), n); f(v(B, -.1, .3), v(A, -.1, .3), v(A, .85, .3), v(B, .85, .3), n.map(x => -x)); f(v(A, .85), v(B, .85), v(B, .85, .3), v(A, .85, .3), up);
      }
      for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], P = (q, o) => [q.x + q.nx * o, q.y - 1.1, q.z + q.nz * o]; roads.get(a.x, a.z).quad(P(a, -hw), P(a, hw), P(b, hw), P(b, -hw), [0, -1, 0], CONC); }
    }
    if (downtown && (major || w.c === 'pedestrian') && !w.h) for (let s = 9; s < L; s += 26) { const i = pts.findIndex(p => p.s >= s), p = pts[i], sd = (s / 26 | 0) % 2 ? 1 : -1, o = (hw + (w.c === 'pedestrian' ? -.6 : 1.1)) * sd, x = p.x + p.nx * o, z = p.z + p.nz * o; if (!town.inBuilding(x, z, .5) && town.segs.at(x, z).every(q => town.ways[q.way] === w || Math.hypot((q.ax + q.bx) / 2 - x, (q.az + q.bz) / 2 - z) > 9)) W.lamps.push([x, z]); }
  }
  const roadMat = new THREE.MeshLambertMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide });
  roadMat.onBeforeCompile = s => {
    s.uniforms.uSnow = uniforms.snow; s.uniforms.uDetail = { value: detail };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position.xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vW; uniform float uSnow; uniform sampler2D uDetail;')
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat dt = texture2D(uDetail, vW*.31).r*.5+texture2D(uDetail, vW*.037).r*.5; diffuseColor.rgb *= .62+dt*.76; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8,.85,.93), uSnow*.42*smoothstep(.40,.62,dt));');
  };
  for (const s of roads.m.values()) { const m = new THREE.Mesh(s.geo(), roadMat); m.receiveShadow = true; W.group.add(m); }

  // ---- buildings -----------------------------------------------------------
  await step('Raising 3,764 real buildings');
  const F = facades(), walls = {}, trim = chunked(); W.facadeMats = [];
  for (const k in FACE) { walls[k] = chunked(); const m = new THREE.MeshLambertMaterial({ vertexColors: true, ...F[k], emissive: 0xffffff, emissiveIntensity: 0 }); walls[k].mat = m; W.facadeMats.push(m); }
  const WHITE = col('#f6f0e4');
  const wall = (b, y0, y1, face, color, inset = 0) => {
    const [fw, fh] = FACE[face], S = walls[face].get(b.cx, b.cz);
    for (let i = 0; i < b.p.length; i++) {
      const a = b.p[i], c = b.p[(i + 1) % b.p.length], dx = c[0] - a[0], dz = c[1] - a[1], l = Math.hypot(dx, dz); if (l < .05) continue;
      const nx = dz / l, nz = -dx / l, reps = l < fw / 4 ? l / fw * .15 : Math.max(face === 'shop' ? .25 : 1 / 3, Math.round(l / fw * (face === 'shop' || face === 'brick' ? 4 : 3)) / (face === 'shop' || face === 'brick' ? 4 : 3)), o = (i * 3 + b.id) % 4 / 4 * (face === 'shop' || face === 'brick' ? 1 : 0);
      S.quad([c[0], y0, c[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [c[0], y1, c[1]], [nx, 0, nz], color, o, 0, o + reps, (y1 - y0) / fh);
    }
  };
  const flat = (b, y, color) => {
    const S = trim.get(b.cx, b.cz), P = b.p.map(p => new THREE.Vector2(p[0], p[1]));
    for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(P, [])) { const t = [i, j, k].map(q => [b.p[q][0], y, b.p[q][1]]); const cr = (t[1][0] - t[0][0]) * (t[2][2] - t[0][2]) - (t[1][2] - t[0][2]) * (t[2][0] - t[0][0]); S.tri(t[0], cr > 0 ? t[2] : t[1], cr > 0 ? t[1] : t[2], up, color); }
  };
  const band = (b, y0, y1, out, color) => { // cornice / skirting
    const S = trim.get(b.cx, b.cz), n = b.p.length;
    for (let i = 0; i < n; i++) {
      const a = b.p[i], c = b.p[(i + 1) % n], dx = c[0] - a[0], dz = c[1] - a[1], l = Math.hypot(dx, dz); if (l < .3) continue; const nx = dz / l, nz = -dx / l, A = [a[0] + nx * out - dx / l * out, a[1] + nz * out - dz / l * out], B = [c[0] + nx * out + dx / l * out, c[1] + nz * out + dz / l * out];
      S.quad([B[0], y0, B[1]], [A[0], y0, A[1]], [A[0], y1, A[1]], [B[0], y1, B[1]], [nx, 0, nz], color); S.quad([B[0], y1, B[1]], [A[0], y1, A[1]], [a[0], y1, a[1]], [c[0], y1, c[1]], up, color);
    }
  };
  const R = rand(1850), pick = a => a[R() * a.length | 0], K = 1 / 1;
  for (const b of town.buildings) {
    const y0 = Math.min(b.lo, b.floor) - 1, g0 = (b.lo + b.hi) / 2; b.top = 6;
    if (b.lm || handmade.has(b.osm)) continue;
    const c = col('#fff');
    if (b.k === 'brick') {
      const fl = b.l ? Math.max(1, b.l) : R() < .72 ? 2 : 1, h = b.floor + 4 + (fl - 1) * 4; c.set(pick(BRICK)).offsetHSL(0, 0, (R() - .5) * .06);
      wall(b, b.floor, b.floor + 4, 'shop', col('#fff').lerp(c, .25)); if (y0 < b.floor) band(b, y0, b.floor + .02, .04, col('#8a8178'));
      if (fl > 1) wall(b, b.floor + 4, h, 'brick', c); const ph = .7 + R() * .8; band(b, h, h + ph, .06, c); band(b, h + ph - .3, h + ph, .35, pick([WHITE, col('#6b3a30'), col('#3f5a4c'), col('#d9b36a')])); flat(b, h + .1, col(pick(ROOF))); b.top = h + ph - b.floor;
    } else if (b.k === 'big') {
      const h = b.hi + (b.l > 1 ? b.l * 3.6 : 5.4); c.set(pick(BIG)); wall(b, y0, h, 'big', c); band(b, h - .2, h + .7, .2, col(pick(['#8b4a3a', '#4f6b5c', '#7b6a55', '#3f5870']))); flat(b, h + .05, col('#98948c')); b.top = h - b.hi;
    } else if (b.k === 'canopy') {
      const S = trim.get(b.cx, b.cz), h = b.hi + 4.6; band(b, h, h + .7, .1, col('#f3f3f3')); flat(b, h + .7, col('#dadada')); flat(b, h, col('#cccccc')); void S;
    } else {
      const o = obb(b.p), A = area(b.p), shed = b.k === 'shed', fl = shed ? 1 : b.l || (A > 95 && R() < .35 ? 2 : 1), h = b.hi + (shed ? 2.3 : fl * 3), rc = col(pick(ROOF)); c.set(pick(HOUSE)); b.top = h - b.hi + 2;
      if (shed) { band(b, y0, h, 0, c); } else { wall(b, b.hi, h, 'siding', c); if (y0 < b.hi) band(b, y0, b.hi + .01, .03, col('#8f877c')); }
      if (A / o.A > .62) {
        const long = o.w >= o.d, ux = long ? o.ux : -o.uz, uz = long ? o.uz : o.ux, L = (long ? o.w : o.d) / 2, D = (long ? o.d : o.w) / 2, ov = shed ? .2 : .55, rh = D * (.5 + R() * .25), S = trim.get(b.cx, b.cz);
        const P = (u, v, y) => [o.cx + u * ux - v * uz, y, o.cz + u * uz + v * ux], sl = Math.hypot(D, rh), dr = rh / D * ov;
        for (const s of [-1, 1]) { // slopes, eaves and gable ends
          const n = [-uz * s * rh / sl, D / sl, ux * s * rh / sl], a = P(-L - ov, s * (D + ov), h - dr), e = P(L + ov, s * (D + ov), h - dr), f = P(L + ov, 0, h + rh), g = P(-L - ov, 0, h + rh), lo = q => [q[0], q[1] - .22, q[2]];
          s > 0 ? S.quad(a, e, f, g, n, rc) : S.quad(e, a, g, f, n, rc); const nn = n.map(x => -x), tc = WHITE;
          s > 0 ? S.quad(lo(e), lo(a), lo(g), lo(f), nn, tc) : S.quad(lo(a), lo(e), lo(f), lo(g), nn, tc);
          const en = [-uz * s, 0, ux * s]; s > 0 ? S.quad(lo(a), lo(e), e, a, en, tc) : S.quad(lo(e), lo(a), a, e, en, tc);
          for (const q of [-1, 1]) { const E = P(q * (L + ov), s * (D + ov), h - dr), G = P(q * (L + ov), 0, h + rh), gn = [ux * q, 0, uz * q]; (q * s < 0) ? S.quad(lo(E), lo(G), G, E, gn, tc) : S.quad(lo(G), lo(E), E, G, gn, tc); }
          const T = [P(s * L, -D, h), P(s * L, D, h), P(s * L, 0, h + rh)], tn = [ux * s, 0, uz * s]; s > 0 ? S.tri(T[1], T[0], T[2], tn, c) : S.tri(T[0], T[1], T[2], tn, c);
        }
        if (!shed && R() < .45) { const q = P(L * (R() - .5), D * .4, 0), y = h + rh * .3, cc = col('#9a5a48'), s = .4; for (const [a, d, n] of [[[-s, -s], [s, -s], [0, 0, -1]], [[s, -s], [s, s], [1, 0, 0]], [[s, s], [-s, s], [0, 0, 1]], [[-s, s], [-s, -s], [-1, 0, 0]]]) S.quad([q[0] + d[0], y, q[2] + d[1]], [q[0] + a[0], y, q[2] + a[1]], [q[0] + a[0], h + rh + .8, q[2] + a[1]], [q[0] + d[0], h + rh + .8, q[2] + d[1]], n, cc); S.quad([q[0] - s, h + rh + .8, q[2] + s], [q[0] + s, h + rh + .8, q[2] + s], [q[0] + s, h + rh + .8, q[2] - s], [q[0] - s, h + rh + .8, q[2] - s], up, col('#444')); }
      } else { band(b, h - .15, h + .35, .3, WHITE); flat(b, h + .3, rc); }
    }
  }
  const blocks = W.blocks, block = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; geo.computeBoundingSphere(); W.group.add(m); };
  for (const k in walls) for (const s of walls[k].m.values()) block(s.geo(), walls[k].mat);
  for (const s of trim.m.values()) block(s.geo(), plain);

  // ---- trees ---------------------------------------------------------------
  await step('Planting pines, oaks and maples');
  const treeGeo = [pine(1), oak('#5f7a35', 5), cedar(), oak('#d9762b', 9)], farGeo = [farPine(13.5, 2.6, 4), farOak('#5f7a35'), farPine(11.5, 2.2, .8), farOak('#d9762b')], byChunk = new Map();
  for (const t of town.trees) { const k = chunkKey(t.x, t.z) + ',' + t.k; (byChunk.get(k) || byChunk.set(k, []).get(k)).push(t); }
  const trees = [], treeMat = snowy(new THREE.MeshLambertMaterial({ vertexColors: true }), .8), o = new THREE.Object3D(), tc = new THREE.Color();
  for (const [k, list] of byChunk) {
    const kind = +k.split(',')[2], m = new THREE.InstancedMesh(treeGeo[kind], treeMat, list.length); m.castShadow = true;
    list.forEach((t, i) => {
      t.mesh = m; t.i = i; t.y = town.terrain(t.x, t.z) - .15; o.position.set(t.x, t.y, t.z); o.rotation.set(0, t.x * 7 % 6.28, 0); const s = t.s * (kind === 0 ? 1.15 : 1); o.scale.set(s, s * (.85 + (t.z * 13 % 1 + 1) % 1 * .35), s); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
      const v = .82 + ((t.x * 3.7 % 1) + 1) % 1 * .32; if (kind === 3) tc.setHSL(.02 + ((t.z * 1.7 % 1) + 1) % 1 * .11, .62, .72); else tc.setRGB(v * (1 + (((t.z * .77 % 1) + 1) % 1 - .5) * .25), v, v * .92); m.setColorAt(i, tc);
    });
    m.computeBoundingSphere(); W.group.add(m); trees.push({ m, near: treeGeo[kind], far: farGeo[kind], c: m.boundingSphere.center, r: m.boundingSphere.radius });
  }
  /** Fell the scattered trees around a spot that a hand-made model needs. */
  const none = new THREE.Matrix4().makeScale(0, 0, 0); W.clearTrees = (x, z, R) => { for (const t of town.trees) if (!t.gone && Math.hypot(t.x - x, t.z - z) < R) { t.gone = true; t.mesh.setMatrixAt(t.i, none); t.mesh.instanceMatrix.needsUpdate = true; } };
  // Distant chunks swap to a ~20-triangle stand-in and leave the shadow pass.
  W.lod = (x, z, reach, near = 130) => { for (const b of blocks) if (!b.m.userData.off) b.m.visible = Math.hypot(b.c.x - x, b.c.z - z) - b.r < reach; for (const t of trees) { const d = Math.hypot(t.c.x - x, t.c.z - z) - t.r, g = d > near ? t.far : t.near; if (t.m.geometry !== g) t.m.geometry = g; t.m.castShadow = d < 90; t.m.visible = d < reach; } };

  // ---- water ---------------------------------------------------------------
  const wat = new Soup(), wc = col('#4c94a8');
  for (const c of town.creeks) for (let i = 0; i + 1 < c.p.length; i++) {
    const [ax, az] = c.p[i], [bx, bz] = c.p[i + 1], l = Math.hypot(bx - ax, bz - az), k = Math.ceil(l / 5), nx = (bz - az) / l * 1.7, nz = -(bx - ax) / l * 1.7;
    for (let s = 0; s < k; s++) { const P = (t, d) => { const x = ax + (bx - ax) * t, z = az + (bz - az) * t; return [x + nx * d, town.terrain(x + nx * d, z + nz * d) + .1, z + nz * d]; }; wat.quad(P(s / k, 1), P(s / k, -1), P((s + 1) / k, -1), P((s + 1) / k, 1), up, wc); }
  }
  for (const d of town.ponds) { const P = d.p.slice(0, -1).map(p => new THREE.Vector2(...p)); for (const t of THREE.ShapeUtils.triangulateShape(P, [])) wat.tri(...t.map(i => [P[i].x, d.y - .05, P[i].y]), up, wc); }
  const wm = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 120, specular: 0x99bbcc, transparent: true, opacity: .88, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); W.group.add(new THREE.Mesh(wat.geo(), wm));

  // ---- street lamps --------------------------------------------------------
  const lk = new Kit(); lk.cyl(0, 0, 0, .2, .14, .5, '#1f3a30', 8).cyl(0, .5, 0, .07, .05, 3.1, '#1f3a30', 6).cyl(0, 3.6, 0, .12, .24, .12, '#1f3a30', 6).cyl(0, 4.3, 0, .28, .03, .3, '#1f3a30', 6); const lg = mergeGeometries(lk.parts), gg = paint(new THREE.CylinderGeometry(.24, .14, .6, 6).toNonIndexed(), '#ffffff'); gg.translate(0, 4.0, 0);
  W.lampGlow = new THREE.MeshBasicMaterial({ color: 0xfff2d0 });
  const li = new THREE.InstancedMesh(lg, plain, W.lamps.length), gi = new THREE.InstancedMesh(gg, W.lampGlow, W.lamps.length); li.castShadow = true;
  W.lamps.forEach(([x, z], i) => { o.position.set(x, town.terrain(x, z), z); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.updateMatrix(); li.setMatrixAt(i, o.matrix); gi.setMatrixAt(i, o.matrix); town.addProp(x, z, .12, 4); }); W.group.add(li, gi);
  /** Register everything directly under a group to be skipped once it is lost in the haze. */
  W.cull = group => { group.updateMatrixWorld(true); const box = new THREE.Box3(), s = new THREE.Sphere(); for (const m of group.children) { if (m.userData.far || trees.some(t => t.m === m)) continue; box.setFromObject(m).getBoundingSphere(s); if (s.radius < 900) blocks.push({ m, c: s.center.clone(), r: s.radius }); } };
  W.cull(W.group);
  return W;
}

function jitter(g, amt, seed) { const r = rand(seed), p = g.attributes.position, m = new Map(); for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => v.toFixed(2)).join(); let d = m.get(k); if (!d) m.set(k, d = [r() - .5, r() - .5, r() - .5]); p.setXYZ(i, p.getX(i) + d[0] * amt, p.getY(i) + d[1] * amt, p.getZ(i) + d[2] * amt); } g.computeVertexNormals(); return g; }
function shade(g, lo, hi, y0, y1) { const a = new THREE.Color(lo), b = new THREE.Color(hi), c = new THREE.Color(), p = g.attributes.position, k = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { c.lerpColors(a, b, Math.max(0, Math.min(1, (p.getY(i) - y0) / (y1 - y0)))); k.set([c.r, c.g, c.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(k, 3)); g.deleteAttribute('uv'); return g; }
function trunk(r, h, c) { const g = new THREE.CylinderGeometry(r * .6, r, h, 5, 1, true).toNonIndexed(); g.translate(0, h / 2, 0); g.deleteAttribute('uv'); return paint(g, c); }
function farPine(h, r, y0) { const g = new THREE.ConeGeometry(r, h, 5, 1, true).toNonIndexed(); g.translate(0, y0 + h / 2, 0); return mergeGeometries([trunk(.4, y0 + 1, '#8a5a3c'), shade(g, '#2b452c', '#587a40', y0, y0 + h)]); }
function farOak(c) { const g = new THREE.IcosahedronGeometry(3, 0); g.scale(1, .8, 1); g.translate(0, 4.9, 0); return mergeGeometries([trunk(.4, 3, '#6b5442'), shade(g, '#' + new THREE.Color(c).multiplyScalar(.45).getHexString(), '#' + new THREE.Color(c).offsetHSL(.02, 0, .1).getHexString(), 2.8, 7.2)]); }
function pine() { // ponderosa: tall bare trunk, layered crown
  const parts = [trunk(.42, 9, '#8a5a3c')];
  for (let i = 0; i < 5; i++) { const y = 4.6 + i * 2.5, r = 2.9 - i * .5, g = jitter(new THREE.ConeGeometry(r, 4.0, 7, 1, true).toNonIndexed(), .7, i + 2); g.translate(0, y + 1.6, 0); parts.push(shade(g, '#28402a', '#58793f', y - .6, y + 3.4)); }
  return mergeGeometries(parts);
}
function cedar() { const parts = [trunk(.35, 2, '#7a4a35')]; for (let i = 0; i < 4; i++) { const g = jitter(new THREE.ConeGeometry(2.4 - i * .48, 3.8, 7, 1, true).toNonIndexed(), .45, i + 20); g.translate(0, 2.6 + i * 2.1, 0); parts.push(shade(g, '#2f4d30', '#6e8a4a', .8 + i * 2.1, 4.5 + i * 2.1)); } return mergeGeometries(parts); }
function oak(c, seed) {
  const r = rand(seed), parts = [trunk(.4, 4, '#6b5442')], hi = '#' + new THREE.Color(c).offsetHSL(.02, 0, .12).getHexString(), lo = '#' + new THREE.Color(c).multiplyScalar(.42).getHexString();
  for (const [x, y, z, s] of [[0, 5.4, 0, 2.6], [1.7, 4.6, .5, 1.8], [-1.5, 4.7, .9, 1.9], [.2, 4.5, -1.7, 1.8]]) { const g = jitter(new THREE.IcosahedronGeometry(s, s > 1.85 ? 1 : 0), .75, seed + (r() * 99 | 0)); g.scale(1, .8, 1); g.translate(x, y, z); parts.push(shade(g, lo, hi, 2.8, 7.4)); }
  return mergeGeometries(parts);
}

// ---- sky + lighting themes ----------------------------------------------------
export const THEMES = {
  day: { name: 'Golden Afternoon', icon: '☀️', top: '#2f7fd0', mid: '#8cc6ec', low: '#f6e6c4', sun: '#fff0cf', sunI: 3.3, hemi: '#d3e6ff', ground: '#b5a27a', hemiI: 2.5, dir: [-.55, .62, .5], fog: '#cfdde0', near: 260, far: 1900, win: .02, exp: 1.0, snow: 0 },
  sunset: { name: 'Sierra Sunset', icon: '🌇', top: '#33457f', mid: '#e0785c', low: '#ffc46b', sun: '#ffb066', sunI: 3.0, hemi: '#e6c0b0', ground: '#a88668', hemiI: 2.2, dir: [-.85, .27, .3], fog: '#e8a688', near: 180, far: 1500, win: .75, exp: 1.0, snow: 0 },
  xmas: { name: 'Cornish Christmas', icon: '🎄', top: '#0a1233', mid: '#26346b', low: '#6d6a97', sun: '#a9bfff', sunI: 1.15, hemi: '#7f92d8', ground: '#7a82b4', hemiI: 2.0, dir: [.4, .7, -.45], fog: '#46507f', near: 90, far: 950, win: 1.35, exp: 1.1, snow: 1 },
};
export function makeSky(scene) {
  const u = { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, low: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, sun: { value: new THREE.Vector3(0, 1, 0) }, t: uniforms.time, stars: { value: 0 }, oct: { value: 5 } };
  const m = new THREE.Mesh(new THREE.SphereGeometry(3200, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u,
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 d; uniform vec3 top,mid,low,sunC,sun; uniform float t,stars,oct;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ if(float(i)>=oct){ s+=a; break; } s+=a*n(p); p=p*2.03+7.1; a*=.5; } return s; }
      void main(){ vec3 v=normalize(d); float y=v.y; vec3 c=mix(low,mid,smoothstep(-.02,.22,y)); c=mix(c,top,smoothstep(.15,.75,y));
        float s=max(dot(v,sun),0.); c+=sunC*(pow(s,900.)*3.+pow(s,24.)*.28+pow(s,5.)*.12);
        if(y>.02){ vec2 q=v.xz/(y+.16)*1.25; float f=smoothstep(.5,.82,fbm(q+t*.006)); vec3 cc=mix(mix(low,vec3(1.),.45),sunC,.35*pow(s,3.)); c=mix(c,cc*(stars>.5?.35:1.),f*smoothstep(.02,.2,y)*.75);
          if(stars>.5){ vec2 g=v.xz/(y+.4)*90.; float k=h(floor(g)); c+=step(.988,k)*smoothstep(.5,.0,length(fract(g)-.5))*(1.-f)*(.6+.4*sin(t*2.+k*900.)); } }
        gl_FragColor=vec4(c,1.); #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`.replace('gl_FragColor=vec4(c,1.); #include', 'gl_FragColor=vec4(c,1.);\n#include') }));
  m.renderOrder = 5; /* after the town, so hidden sky costs nothing */ m.frustumCulled = false; scene.add(m); return { mesh: m, u };
}
