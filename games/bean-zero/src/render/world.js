// The three places you race through. Everything is built round the circuit itself: towers keep clear of the road,
// pillars drop to the street far below, and canyon walls follow every bend.

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { TIERS } from './quality.js';
import { sweep, roadPoint, roadMaterial, deckProfile, underProfile, wallProfile, stripProfile, tunnelProfile, pipeProfile } from './road.js';

const BASE = import.meta.env?.BASE_URL || '/';
import { LAMP, LAMP_GLSL } from './lamps.js';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = (k) => { const t = clamp(k, 0, 1); return t * t * (3 - 2 * t); };
const random = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** Smooth, repeatable bumps for rock and sand. */
const lump = (x, y = 0) => Math.sin(x * 1.3 + y * 0.7) * 0.5 + Math.sin(x * 0.61 - y * 1.9 + 1.7) * 0.3 + Math.sin(x * 2.9 + y * 2.3 + 0.4) * 0.2;

const LAMP_COLOUR = { city: '#ffc98a', planet: '#46f5cf', space: '#a9dcff' };

export const LOOKS = {
  city: { fog: '#33286a', density: 0.0026, sky: 'skycity', road: 'asphalt', base: '#20242f', line: '#dfe9ff', accent: '#00c8ff', accent2: '#ff2a85', sun: '#7a66c8', sunDir: [-0.4, 0.7, 0.3], ambient: '#5a5796', under: '#12142a', wet: 1, exposure: 1.2, bright: 1.35 },
  planet: { fog: '#d99468', density: 0.00125, sky: 'skyplanet', road: 'asphalt', base: '#3b3431', line: '#ffe2b0', accent: '#ff8a2a', accent2: '#2cf6b3', sun: '#ffc27a', sunDir: [-0.55, 0.42, 0.72], ambient: '#a08a98', under: '#5a3428', wet: 0, exposure: 1.05, bright: 2.1, calm: 0.42 },
  space: { fog: '#0b1030', density: 0.0007, sky: 'skyspace', road: 'asphalt', base: '#161a30', line: '#ffffff', accent: '#ff4fa3', accent2: '#40f9ff', sun: '#fff0d8', sunDir: [0.6, 0.45, -0.66], ambient: '#4c5690', under: '#252a4a', wet: 0.25, exposure: 1.05, bright: 1.9, calm: 0.55 },
};

const loader = new THREE.TextureLoader();
const cache = new Map();
export function picture(name, repeat = true) {
  if (!cache.has(name)) {
    const tex = loader.load(`${BASE}art/${name}.webp`);
    tex.colorSpace = THREE.SRGBColorSpace;
    if (repeat) tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    else tex.wrapS = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    cache.set(name, tex);
  }
  return cache.get(name);
}

/** Painted surface wrapped onto any shape by world position, so windows and rock keep their true size everywhere. */
function surfaceMaterial(shared, { map, size, glow = 0, tint = '#ffffff', instanced = false, side = THREE.FrontSide, natural = ['cliff', 'sand'].includes(map), wrap = null, tunnel = false, bright = 1 }) {
  return new THREE.ShaderMaterial({
    fog: true,
    side,
    defines: { ...(instanced && { INSTANCED: 1 }), ...(natural && { NATURAL: 1 }), ...(tunnel && { TUNNEL: 1 }), ...(wrap && !natural && { WRAP: `vec2(${wrap.map((x) => x.toFixed(3))})` }) },
    uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...shared, map: { value: picture(map) }, size: { value: size }, glowing: { value: glow }, tint: { value: new THREE.Color(tint).multiplyScalar(bright) } },
    vertexShader: /* glsl */ `
      varying vec3 vWorld, vN; varying float vSeed; varying vec3 vRound;
      #ifdef TUNNEL
        attribute vec4 info; varying vec4 vIn;
      #endif
      #include <fog_pars_vertex>
      void main() {
        #ifdef TUNNEL
          vIn = vec4(info.x, info.w, uv.y, info.z);
        #endif
        vRound = vec3(uv, 1.0);
        vec4 w = vec4(position, 1.0); vec3 n = normal; vSeed = 0.0;
        #ifdef INSTANCED
          w = instanceMatrix * w; mat3 m = mat3(instanceMatrix);
          n = normalize(m * (n / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2]))));
          vRound.z = length(m[0]);
          vSeed = fract(instanceMatrix[3].x * 0.137 + instanceMatrix[3].z * 0.071);
        #endif
        vWorld = w.xyz; vN = n;
        vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: /* glsl */ `
      #ifdef TUNNEL
        #define OPEN 0.0
      #else
        #define OPEN 1.0
      #endif
      uniform sampler2D map; uniform vec3 tint, sun, sunDir, ambient, accent, accent2, flash; uniform float size, glowing, dim, haze, calm, time;
      varying vec3 vWorld, vN; varying float vSeed; varying vec3 vRound;
      #ifdef TUNNEL
        varying vec4 vIn;
        ${LAMP_GLSL}
      #endif
      #include <fog_pars_fragment>
      void main() {
        vec3 n = normalize(gl_FrontFacing ? vN : -vN), a = abs(n);
        vec2 q = a.y > 0.72 ? vWorld.xz : vec2(dot(vWorld.xz, normalize(vec2(-n.z, n.x) + 1e-5)), vWorld.y);
        #ifdef WRAP
          // Curved walls: measure round the curve instead, so that windows stay straight
          vec2 around = vRound.xy * WRAP * vRound.z;
          if (WRAP.y > 0.0) q = around; else if (a.y <= 0.72) q.x = around.x;
        #endif
        #ifdef NATURAL
          // Rock has no straight edges, so mix three flat projections instead of turning one
          vec3 k = pow(a, vec3(5.0)); k /= k.x + k.y + k.z;
          vec3 t = texture2D(map, vWorld.zy / size + vSeed).rgb * k.x + texture2D(map, vWorld.xz / size).rgb * k.y + texture2D(map, vWorld.xy / size + vSeed).rgb * k.z;
          t *= 0.75 + 0.5 * texture2D(map, vWorld.xz / size * 0.13 + vWorld.y / size * 0.21).g;
        #else
          vec3 t = texture2D(map, q / size + vSeed * 7.0).rgb * (0.72 + 0.6 * texture2D(map, q / size * 0.137 + vSeed * 3.0).g);
        #endif
        #ifdef NATURAL
          t = mix(t, vec3(dot(t, vec3(0.4, 0.45, 0.15))) * vec3(1.12, 1.0, 0.9), calm);   // sun-bleached, not painted red
        #endif
        float bright = max(t.r, max(t.g, t.b));
        vec3 c = t * tint * (ambient * (0.75 + 0.45 * n.y) + sun * max(dot(n, sunDir), 0.0) * 1.5 + flash * OPEN);
        // Lit windows give out their own light; plain roofs do not
        c += t * smoothstep(0.32, 0.72, bright) * glowing * dim * step(a.y, 0.72);
        c += accent2 * glowing * 0.05 * smoothstep(60.0, -80.0, vWorld.y) * dim;   // street glow from below
        #ifdef TUNNEL
          // Lit only by its lamps, and by the strips along the foot of each wall
          c += t * lamp * lampLight(vIn.x, vIn.y, vIn.z, vIn.w) * 2.6;
          c += t * mix(accent2, accent, step(0.0, vIn.x)) * exp(-max(vIn.y - 1.0, 0.0) * 0.75) * 0.9 * mix(0.4, 1.0, dim);
        #endif
        gl_FragColor = vec4(c, 1.0);
        #include <fog_fragment>
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

/** Glowing crystal: bright at the heart and the edges, with facets that catch the light. */
function crystalMaterial(shared) {
  return new THREE.ShaderMaterial({
    fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...shared },
    vertexShader: `varying vec3 vN, vW; varying float vY, vSeed;
      #include <fog_pars_vertex>
      void main() { vec4 w = instanceMatrix * vec4(position, 1.0); vW = w.xyz; vY = position.y + 0.5; vN = mat3(instanceMatrix) * normal; vSeed = instanceMatrix[3].x + instanceMatrix[3].z;
        vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `uniform vec3 lamp; uniform float time; varying vec3 vN, vW; varying float vY, vSeed;
      #include <fog_pars_fragment>
      void main() {
        vec3 n = normalize(cross(dFdx(vW), dFdy(vW))), v = normalize(cameraPosition - vW);
        float facing = abs(dot(n, v)), beat = 0.85 + 0.15 * sin(time * 1.3 + vSeed);
        vec3 c = lamp * (0.18 + 0.9 * pow(facing, 3.0) + 0.7 * pow(1.0 - facing, 3.0)) * mix(1.7, 0.55, vY) * beat + vec3(0.5, 1.0, 0.95) * pow(facing, 14.0) * 0.8;
        gl_FragColor = vec4(c, 1.0);
        #include <fog_fragment>
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

/** Light caught in damp, dusty air: a shaft below a lamp, or a round glow that always faces you. */
function beamMaterial(shared, round) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, defines: round ? { ROUND: 1 } : {}, uniforms: { ...shared },
    vertexShader: `varying vec2 q; varying float vCell, vFar;
      void main() { q = uv; vCell = 0.0;
        #ifdef USE_INSTANCING_COLOR
          vCell = instanceColor.r;
        #endif
        #ifdef ROUND
          vec4 p = viewMatrix * instanceMatrix * vec4(0.0, -0.1, 0.0, 1.0); p.xy += position.xy * vec2(3.4, 2.6);
        #else
          vec4 p = viewMatrix * instanceMatrix * vec4(position, 1.0);
        #endif
        vFar = -p.z; gl_Position = projectionMatrix * p; }`,
    fragmentShader: `uniform float dim, time; uniform vec3 accent, accent2; varying vec2 q; varying float vCell, vFar;
      ${LAMP_GLSL}
      void main() {
        float near = smoothstep(3.0, 16.0, vFar) * exp(-vFar * 0.011), a;
        #ifdef ROUND
          float r = max(0.0, 1.0 - length(q * 2.0 - 1.0)); a = r * r * r * 0.5 + pow(r, 1.5) * 0.08;
        #else
          float drift = 0.75 + 0.25 * sin(q.x * 9.0 + q.y * 4.0 + time * 0.7 + vCell);
          a = smoothstep(0.0, 0.32, q.x) * smoothstep(1.0, 0.68, q.x) * pow(max(1.0 - q.y, 0.0), 1.4) * 0.17 * drift;
        #endif
        gl_FragColor = vec4(lamp * lampOn(floor(vCell + 0.5)) * mix(0.3, 1.0, dim), a * near);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

/** Flat glowing colour, for light strips, signs and lamps. */
function lightMaterial(shared, colour, strength = 1.6) {
  return new THREE.ShaderMaterial({
    fog: true, side: THREE.DoubleSide,
    uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...shared, colour: { value: new THREE.Color(colour).multiplyScalar(strength) } },
    vertexShader: `varying float vV, vCell;
      #include <fog_pars_vertex>
      void main() { vV = uv.y; vCell = -1.0;
        #ifdef USE_INSTANCING_COLOR
          vCell = instanceColor.r;
        #endif
        vec4 w = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          w = instanceMatrix * w;
        #endif
        vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `uniform vec3 colour, accent, accent2; uniform float dim, time; varying float vV, vCell;
      #include <fog_pars_fragment>
      ${LAMP_GLSL}
      void main() { float on = vCell < 0.0 ? 1.0 : lampOn(floor(vCell + 0.5)); gl_FragColor = vec4(colour * on * (0.8 + 0.35 * smoothstep(0.9, 1.0, sin(vV * 0.035 - time * 3.0))) * mix(0.35, 1.0, dim), 1.0);
        #include <fog_fragment>
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

// ---- Shapes ----------------------------------------------------------------------------------------------------------

/** A stack of many-sided slabs: [[sides, bottom, top, width at bottom, width at top, twist], ...], 1 unit across and high. */
function stack(parts) {
  const geos = parts.map(([sides, y0, y1, w0, w1 = w0, twist = 0, deep = 1]) => {
    const turn = sides === 4 ? Math.PI / 4 : 0, k = sides === 4 ? Math.SQRT1_2 : 0.5, floors = twist ? 14 : 1;
    const g = new THREE.CylinderGeometry(w1 * k, w0 * k, y1 - y0, sides, floors).rotateY(turn).translate(0, (y0 + y1) / 2, 0);
    if (twist) {
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const a = twist * p.getY(i), x = p.getX(i), z = p.getZ(i); p.setX(i, x * Math.cos(a) - z * Math.sin(a)); p.setZ(i, x * Math.sin(a) + z * Math.cos(a)); }
    }
    g.scale(1, 1, deep);
    const flat = g.toNonIndexed();
    flat.computeVertexNormals();
    return flat;
  });
  return mergeGeometries(geos);
}

const TOWERS = {
  deco: () => stack([[4, 0, 0.5, 1], [4, 0, 0.68, 0.8], [4, 0, 0.82, 0.6], [4, 0.82, 0.88, 0.5, 0.42], [8, 0.88, 0.94, 0.3, 0.2], [6, 0.94, 1.12, 0.05, 0.01], ...[-0.42, -0.14, 0.14, 0.42].flatMap(() => [])]),
  glass: () => stack([[4, 0, 0.93, 1, 0.9], [4, 0.93, 1, 0.78, 0.5], [4, 0, 0.62, 1.12, 1.12, 0, 0.6], [6, 1, 1.1, 0.03]]),
  twist: () => stack([[6, 0, 1, 1, 0.68, 1.5], [6, 1, 1.03, 0.5, 0.4], [6, 1.03, 1.14, 0.04, 0.01]]),
  flats: () => stack([[4, 0, 0.8, 1, 1, 0, 0.55], [4, 0, 1, 0.55, 0.55], [4, 0, 0.7, 0.62, 0.62, 0, 1.6], [4, 1, 1.04, 0.25]]),
  drum: () => stack([[14, 0, 0.7, 1, 1], [14, 0.7, 0.74, 1.12, 1.12], [14, 0.74, 0.92, 0.8, 0.8], [14, 0.92, 0.95, 0.95, 0.9], [14, 0.95, 1.05, 0.5, 0.1]]),
};

const STATION = {
  spindle: () => stack([[16, 0, 0.08, 0.3, 0.5], [16, 0.08, 0.3, 1], [16, 0.3, 0.34, 0.8], [16, 0.34, 0.66, 1], [16, 0.66, 0.7, 0.8], [16, 0.7, 0.92, 1], [16, 0.92, 1, 1, 0.35], [6, 1, 1.35, 0.04, 0.02]]),
  dome: () => stack([[20, 0, 0.12, 0.5, 1], [20, 0.12, 0.6, 1], [20, 0.6, 0.66, 1.18], [20, 0.66, 0.78, 1, 0.92], [20, 0.78, 0.88, 0.92, 0.68], [20, 0.88, 0.95, 0.68, 0.3], [20, 0.95, 0.96, 0.3, 0.05], [8, -0.3, 0, 0.16, 0.2]]),
  mast: () => stack([[10, 0, 1, 0.2], [14, 0.4, 0.6, 1], [14, 0.36, 0.4, 0.5, 1], [14, 0.6, 0.64, 1, 0.5], [10, 0.08, 0.16, 0.55], [10, 0.84, 0.92, 0.55]]),
  wings: () => mergeGeometries([0.12, 0.88].flatMap((y) => [-1, 1].map((s) => new THREE.BoxGeometry(1.7, 0.2, 0.03).translate(s * 1.15, y, 0)))),
};

/** Weathered rock: a many-sided column pushed in and out by layered bumps, with ledges. */
function rock(seed, taper = 0.7) {
  const g = new THREE.CylinderGeometry(0.5 * taper, 0.5, 1, 22, 16).translate(0, 0.5, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z);
    if (r < 0.01) continue;
    const ledge = 1 - 0.13 * ease((((y * 5 + lump(a * 2, seed) * 0.3) % 1) + 1) % 1);
    const k = ledge * (1 + 0.24 * lump(a * 2 + seed, y * 1.4) + 0.1 * lump(a * 7, y * 9 + seed));
    p.setXYZ(i, x * k, y + 0.03 * lump(a * 3, seed) * (y > 0.9 ? 1 : 0), z * k);
  }
  g.computeVertexNormals();
  return g;
}

// ---- Building ---------------------------------------------------------------------------------------------------------

export function buildEnvironment(scene, track, tier = 2) {
  const id = LOOKS[track.id] ? track.id : 'city';
  const look = LOOKS[id];
  const detail = [0.4, 0.65, 0.9, 1][tier] ?? 0.9;
  const group = new THREE.Group();
  const own = []; // things to free when leaving
  const ticks = [];
  const rand = random(id.length * 977 + 5);
  const S = track.samples, n = S.length;
  const colour = (c) => new THREE.Color(c);
  const shared = {
    time: { value: 0 }, dim: { value: 1 }, flash: { value: new THREE.Color(0, 0, 0) },
    sun: { value: colour(look.sun) }, sunDir: { value: new THREE.Vector3(...look.sunDir).normalize() }, ambient: { value: colour(look.ambient) },
    accent: { value: colour(look.accent) }, accent2: { value: colour(look.accent2) },
    lamp: { value: colour(LAMP_COLOUR[id]) }, lampGap: { value: LAMP.every * track.ds }, lampLong: { value: id === 'planet' ? 1.1 : LAMP.long }, haze: { value: 0 }, calm: { value: look.calm || 0 },
  };
  scene.fog = new THREE.FogExp2(look.fog, look.density);
  const sky = picture(look.sky, false);
  sky.mapping = THREE.EquirectangularReflectionMapping;
  scene.background = sky;
  scene.backgroundIntensity = look.bright;

  // Haze along the horizon, so far-off shapes melt into the sky instead of standing out against it
  const veil = new THREE.Mesh(new THREE.SphereGeometry(3600, 24, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, depthWrite: false, uniforms: { tone: { value: scene.fog.color }, thick: { value: { city: 0.85, planet: 0.6, space: 0.12 }[id] } },
    vertexShader: 'varying vec3 q; void main() { q = normalize(position); gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0); }',
    fragmentShader: `uniform vec3 tone; uniform float thick; varying vec3 q;
      void main() { gl_FragColor = vec4(tone, thick * exp(-max(q.y - 0.02, 0.0) * 6.5));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  veil.renderOrder = -1;
  veil.frustumCulled = false;
  group.add(veil);
  own.push(veil.geometry, veil.material);

  const add = (mesh, material) => { group.add(mesh); own.push(material); mesh.traverse?.((o) => o.geometry && own.push(o.geometry)); return mesh; };
  const swept = (profile, material, options) => add(sweep(track, profile, material, options), material);
  const skin = (options) => surfaceMaterial(shared, options);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);

  /** Copies of one shape, cut into groups by place so that whole groups can be skipped when out of view. */
  function scatter(geometry, material, spots) {
    const cells = new Map();
    for (const s of spots) { const key = `${Math.floor(s.x / 420)},${Math.floor(s.z / 420)}`; cells.has(key) ? cells.get(key).push(s) : cells.set(key, [s]); }
    for (const list of cells.values()) {
      const mesh = new THREE.InstancedMesh(geometry, material, list.length);
      if (list[0].cell !== undefined) list.forEach((s, i) => mesh.setColorAt(i, new THREE.Color(s.cell, 0, 0)));
      list.forEach((s, i) => mesh.setMatrixAt(i, s.matrix || m4.compose(v.set(s.x, s.y, s.z), s.q || q.setFromAxisAngle(UP, s.turn || 0), sc.set(s.w, s.h, s.deep || s.w))));
      mesh.computeBoundingSphere();
      group.add(mesh);
      own.push(mesh);
    }
    own.push(geometry, material);
  }

  // A coarse copy of the road, for keeping scenery clear of it
  const points = S.filter((_, i) => i % 6 === 0);
  /** Metres of free space round a spot, counting only road that passes below `top`. */
  function room(x, z, top) {
    let best = 1e9;
    for (const p of points) if (p.y - 14 < top) best = Math.min(best, Math.hypot(p.x - x, p.z - z) - p.width / 2);
    return best;
  }

  // Road, walls and light strips
  const uniforms = {
    map: { value: picture(look.road) }, sky: { value: sky }, base: { value: colour(look.base) }, line: { value: colour(look.line) }, glow: { value: colour(look.accent) },
    wet: { value: look.wet }, rainbow: { value: id === 'space' ? 1 : 0 }, ...shared,
  };
  swept(deckProfile, roadMaterial(uniforms), { name: 'road', along: true });
  const hull = id === 'planet' ? { map: 'cliff', size: 14 } : id === 'space' ? { map: 'hull', size: 16 } : { map: 'works', size: 18, glow: 0.8 };
  const under = skin({ ...hull, side: THREE.DoubleSide });
  swept(underProfile, under, { step: 2, name: 'under' });
  const wall = skin({ map: id === 'space' ? 'hull' : 'works', size: id === 'space' ? 9 : 7, side: THREE.DoubleSide, tint: id === 'planet' ? '#ffc9a0' : '#c9d2ff' });
  const strips = [lightMaterial(shared, look.accent2, 1.5), lightMaterial(shared, look.accent, 1.5)];
  for (const inner of [false, true]) [-1, 1].forEach((side, k) => {
    swept(wallProfile(side, inner), wall, { step: 2, name: 'wall' });
    swept(stripProfile(side, inner), strips[k], { step: 2, name: 'strip' });
  });

  // Tunnels: a lining lit by its own lamps, with pipes and cables along it
  const lining = skin({ map: { city: 'tiles', planet: 'cliff', space: 'hull' }[id], size: { city: 9, planet: 24, space: 15 }[id], side: THREE.DoubleSide, tint: id === 'planet' ? '#ffd9c0' : '#ffffff', tunnel: true });
  lining.uniforms.ambient = { value: colour({ city: '#2a2d30', planet: '#5a4a68', space: '#3a4060' }[id]) };
  lining.uniforms.sun = { value: colour('#000000') };
  swept(tunnelProfile, lining, { name: 'tunnel' });
  if (id !== 'planet') {
    const pipes = skin({ map: 'works', size: 5, tint: id === 'city' ? '#ffd9b0' : '#ffffff', bright: 3, side: THREE.DoubleSide, tunnel: true });
    pipes.uniforms.ambient = lining.uniforms.ambient;
    pipes.uniforms.sun = lining.uniforms.sun;
    for (const [turn, r] of [[0.16, 0.2], [0.21, 0.13], [0.36, 0.24], [0.64, 0.24], [0.8, 0.13], [0.85, 0.2]]) swept(pipeProfile(turn, r), pipes, { step: 2, name: 'pipe' });
  }
  const spots = [], beams = [];
  S.forEach((f, i) => {
    if (!f.tunnel || i % LAMP.every) return;
    for (const side of [-1, 1]) {
      const at = { x: f.x, z: f.z, cell: i / LAMP.every }, d = side * (f.width / 2 - LAMP.inset);
      spots.push({ ...at, matrix: frameAt(f, d, LAMP.height, 1, 1, 1).multiply(new THREE.Matrix4().makeRotationZ(-side * 0.62)) });
      beams.push({ ...at, matrix: frameAt(f, d, LAMP.height, side, 1, 1) });
    }
  });
  if (spots.length) {
    if (id !== 'planet') {
      const box = (w, h, l, x, y, z) => new THREE.BoxGeometry(w, h, l).translate(x, y, z), L = LAMP.long * 2;
      const housing = [box(1.15, 0.16, L + 0.5, 0, 0.3, 0), box(0.1, 0.34, L + 0.5, -0.56, 0.16, 0), box(0.1, 0.34, L + 0.5, 0.56, 0.16, 0)];
      for (const z of [-L / 2 - 0.15, 0, L / 2 + 0.15]) housing.push(box(1.15, 0.3, 0.16, 0, 0.14, z));
      for (const z of [-L / 3, L / 3]) housing.push(box(0.14, 0.9, 0.3, 0, 0.7, z));
      scatter(mergeGeometries(housing), skin({ map: 'works', size: 3, instanced: true, tint: '#b9b4ac' }), spots.map(({ cell, ...s }) => s));
      const tube = (x) => new THREE.CylinderGeometry(0.1, 0.1, L, 8, 1, true).rotateX(Math.PI / 2).translate(x, 0.1, 0);
      scatter(mergeGeometries([tube(-0.24), tube(0.24)]), lightMaterial(shared, LAMP_COLOUR[id], 4), spots);
    }
    const reach = LAMP.height;
    // Dusty light hanging under each lamp, and a soft glow round it
    const shaft = new THREE.BufferGeometry();
    shaft.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, -5.2, -reach, 0, 2, -reach, 0], 3));
    shaft.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 1, 1], 2));
    shaft.setIndex([0, 2, 1, 1, 2, 3]);
    scatter(shaft, beamMaterial(shared, false), beams);
    scatter(new THREE.PlaneGeometry(2, 2), beamMaterial(shared, true), beams);
  }

  function frameAt(f, d, h, w, tall, long) {
    roadPoint(f, d, h, v);
    return new THREE.Matrix4().set(f.bx * w, f.nx * tall, -f.tx * long, v.x, f.by * w, f.ny * tall, -f.ty * long, v.y, f.bz * w, f.nz * tall, -f.tz * long, v.z, 0, 0, 0, 1);
  }

  /** Rings and gates that frame the road. */
  const arch = (r, thick) => new THREE.TorusGeometry(r, thick, 6, 40);
  const gates = (geometry, material, where) => scatter(geometry, material, where.map(([name, k, size = 1]) => { const f = track.sampleAt(track.place(name, k)); return { matrix: frameAt(f, 0, 2, size, size, size), x: f.x, z: f.z }; }));

  /** Pillars from the road down to `ground`, leaving out any that would stand on another piece of road. */
  function pillars(ground, every, material, geometry, width) {
    const spots = [];
    for (let i = 0; i < n; i += every) {
      const f = S[i];
      if (f.gap || f.ny < 0.8 || f.y - ground < 14) continue;
      const blocked = points.some((p) => p.y < f.y - 8 && Math.hypot(p.x - f.x, p.z - f.z) < p.width / 2 + 9);
      if (!blocked) spots.push({ x: f.x, y: ground, z: f.z, w: width, h: f.y - ground - 2, turn: Math.atan2(f.tx, f.tz) });
    }
    scatter(geometry, material, spots);
  }

  /** Tall pylons and fans of cable over each bridge. */
  function cableBridge(section, material, ground, cableColour) {
    const sec = track.sections.find((s) => s.id === section);
    if (!sec) return;
    const posts = [], lines = [];
    const spans = Math.max(1, Math.round((sec.s1 - sec.s0) / 190));
    for (let k = 0; k < spans; k++) {
      const s = lerp(sec.s0, sec.s1, (k + 0.5) / spans), f = track.sampleAt(s), top = 62, reach = (sec.s1 - sec.s0) / spans / 2;
      for (const side of [-1, 1]) {
        const d = side * (f.width / 2 + 3.2), a = roadPoint(f, d, 0, new THREE.Vector3());
        posts.push({ x: a.x, y: ground, z: a.z, w: 4.4, h: a.y - ground + top, turn: Math.atan2(f.tx, f.tz) });
        for (let c = 1; c <= 9; c++) for (const way of [-1, 1]) {
          const g = track.sampleAt(s + (way * reach * c) / 9.5), from = new THREE.Vector3(a.x, a.y + top - c * 2.2, a.z), to = roadPoint(g, side * (g.width / 2 + 1), 0.6, new THREE.Vector3());
          const along = to.clone().sub(from), len = along.length();
          lines.push({ matrix: new THREE.Matrix4().compose(from.addScaledVector(along, 0.5), new THREE.Quaternion().setFromUnitVectors(UP, along.normalize()), new THREE.Vector3(0.16, len, 0.16)), x: a.x, z: a.z });
        }
      }
      posts.push({ matrix: frameAt(f, 0, top * 0.72, f.width + 8, 2.6, 3.4), x: f.x, z: f.z });
    }
    const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    scatter(box, material, posts);
    scatter(new THREE.BoxGeometry(1, 1, 1), lightMaterial(shared, cableColour, 0.9), lines);
  }

  const built = { city, planet, space }[id]();

  // ---- City: towers above and below, streets glowing 100 metres down --------------------------------------------------
  function city() {
    const street = -105;
    const kinds = [['deco', 'deco', 30, 1.7], ['glass', 'glass', 44, 1.5], ['twist', 'glass', 40, 1.6, [2.6, 0]], ['flats', 'flats', 30, 1.6], ['drum', 'works', 34, 1.7, [3.1, 0]]];
    const spots = Object.fromEntries(kinds.map(([k]) => [k, []]));
    const placed = [];
    const put = (x, z, w, h, kind) => {
      if (room(x, z, street + h) < w * 0.72 + 5) return;
      if (placed.some((p) => Math.hypot(p.x - x, p.z - z) < (p.w + w) * 0.62)) return;
      const spot = { x, y: street, z, w, h, turn: Math.floor(rand() * 4) * (Math.PI / 2) + (rand() - 0.5) * 0.3 };
      placed.push(spot);
      spots[kind].push(spot);
    };
    const any = () => kinds[Math.floor(rand() * kinds.length)][0];
    // Lining the road: some tower over it, some stop just short so you race across their roofs
    for (let i = 0; i < n; i += Math.round(9 / detail)) {
      const f = S[i], side = rand() < 0.5 ? -1 : 1, away = f.width / 2 + 24 + rand() * 46, w = 24 + rand() * 26;
      put(f.x + f.bx * side * away, f.z + f.bz * side * away, w, f.y - street + (rand() < 0.3 ? -14 - rand() * 30 : 30 + rand() * 170), any());
    }
    const xs = S.map((p) => p.x), zs = S.map((p) => p.z);
    const x0 = Math.min(...xs) - 520, x1 = Math.max(...xs) + 520, z0 = Math.min(...zs) - 520, z1 = Math.max(...zs) + 520;
    for (let i = 0; i < 900 * detail; i++) put(lerp(x0, x1, rand()), lerp(z0, z1, rand()), 34 + rand() * 44, 90 + rand() ** 2 * 330, any());
    for (const [kind, map, size, glow, wrap] of kinds) scatter(TOWERS[kind](), skin({ map, size, glow, wrap, instanced: true }), spots[kind]);
    // Red lamps on the tallest roofs give the skyline its height
    scatter(new THREE.SphereGeometry(1, 6, 4), lightMaterial(shared, '#ff3040', 2), placed.filter((p) => p.h > 190).map((p) => ({ x: p.x, y: street + p.h * 1.13, z: p.z, w: 1.1, h: 1.1 })));
    const steel = skin({ map: 'works', size: 16, glow: 0.8, instanced: true });
    pillars(street, 42, steel, new THREE.CylinderGeometry(0.6, 0.9, 1, 8).translate(0, 0.5, 0), 5);
    cableBridge('bridge', skin({ map: 'works', size: 12, glow: 0.7, instanced: true, tint: '#dfe4ff' }), street, '#bfe8ff');
    gates(arch(19, 0.5), lightMaterial(shared, '#ff2a85', 1.8), [['last', 0.5], ['avenue', 0.1], ['plunge', 0.1]]);
    gates(arch(17, 0.45), lightMaterial(shared, '#00d8ff', 1.8), Array.from({ length: 7 }, (_, k) => ['twist', 0.08 + k * 0.14]));
    // Streets: a lit grid with moving headlights
    const ground = new THREE.ShaderMaterial({
      fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...shared },
      vertexShader: `varying vec2 q;
        #include <fog_pars_vertex>
        void main() {
          q = position.xz;
          vec4 mvPosition = viewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `uniform float time, dim; varying vec2 q;
        #include <fog_pars_fragment>
        float h(float a) { return fract(sin(a * 91.7) * 4375.5); }
        void main() {
          vec2 g = q / 74.0, f = abs(fract(g) - 0.5), id = floor(g);
          vec3 c = vec3(0.02, 0.018, 0.05);
          c += vec3(0.9, 0.45, 0.2) * 0.35 * dim * (smoothstep(0.42, 0.5, f.x) + smoothstep(0.42, 0.5, f.y));
          float a = step(0.86, fract(q.y / 19.0 + time * (0.6 + h(id.x)) )) * smoothstep(0.475, 0.485, f.x);
          float b = step(0.86, fract(q.x / 19.0 - time * (0.6 + h(id.y)) )) * smoothstep(0.475, 0.485, f.y);
          c += vec3(1.0, 0.92, 0.75) * (a + b) * 1.4;
          gl_FragColor = vec4(c, 1.0);
          #include <fog_fragment>
        #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    add(new THREE.Mesh(new THREE.PlaneGeometry(5200, 5200).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, street, (z0 + z1) / 2), ground), ground);
    // Air traffic: streams of lights crossing the sky lanes
    const cars = new THREE.InstancedMesh(new THREE.BoxGeometry(3.4, 1, 7), lightMaterial(shared, '#ffe9c0', 1.5), Math.round(130 * detail));
    const lanes = Array.from({ length: cars.count }, () => ({ along: rand(), lane: Math.floor(rand() * 10), speed: 34 + rand() * 24, off: rand() * 8 }));
    cars.frustumCulled = false;
    add(cars, cars.material);
    ticks.push((t) => {
      lanes.forEach((c, i) => {
        const far = 2400, d = ((c.along * far + t * c.speed) % far) - far / 2, y = 95 + c.lane * 13 + c.off, across = (x0 + x1) / 2 + (c.lane - 4.5) * 150;
        if (c.lane % 2) m4.makeTranslation(across, y, (z0 + z1) / 2 + d);
        else m4.makeRotationY(Math.PI / 2).setPosition((x0 + x1) / 2 + d, y, (z0 + z1) / 2 + (c.lane - 4.5) * 150);
        cars.setMatrixAt(i, m4);
      });
      cars.instanceMatrix.needsUpdate = true;
    });
    // Distant lightning
    let next = 5;
    ticks.push((t, dt) => {
      const f = shared.flash.value;
      f.multiplyScalar(Math.exp(-dt * 7));
      if (t > next) { f.setRGB(0.9, 0.85, 1.3); next = t + 6 + rand() * 11; built.thunder = true; }
    });
    return { thunder: false };
  }

  // ---- Desert: flanks that follow the road, canyon walls, mesas and a cavern ------------------------------------------
  function planet() {
    const floor = -46;
    const high = { slot1: 58, slot2: 70, cavern1: 80, cavern2: 80, elbow: 26, horn: 34 };
    const none = new Set(['causeway', 'loop', 'ramp', 'leap']);
    // How canyon-like and how solid the ground is at each point, blended so that nothing starts abruptly
    const soften = (list) => list.map((_, i) => { let t = 0; for (let k = -30; k <= 30; k += 5) t += list[(i + k + n) % n]; return t / 13; });
    const tall = soften(S.map((f) => high[f.section] || 5));
    const solid = soften(S.map((f) => (none.has(f.section) || f.fork > 2 ? 0 : 1)));
    const flank = (side) => (f, i) => {
      if (solid[i] < 0.06 || f.tunnel) return null;
      const s = i * track.ds, half = f.width / 2 + 1.4, up = tall[i], steep = clamp((up - 8) / 34, 0, 1), pts = [];
      for (let k = 0; k <= 9; k++) {
        const t = k / 9, wobble = lump(s / 34 + side * 9, t * 5);
        const cliff = [half + 3 + t * 9 + wobble * 4 * t + (k % 3 === 0 ? 2.2 : 0), Math.pow(t, 0.75) * up * (0.85 + 0.2 * lump(s / 60, side * 3)) + wobble * 2 * t];
        const dune = [half + t * t * 120, -1.5 - t * 3 + (lump(s / 46 + side * 5, t * 2.4) + 0.4) * 11 * t];
        const d = lerp(dune[0], cliff[0], steep), h = lerp(dune[1], cliff[1], steep);
        pts.push([d * side, lerp(floor - f.y - 20, h, ease(solid[i] * 1.6 - 0.2) ** (0.3 + 0.7 * (1 - t))), t]);
      }
      return side < 0 ? pts.reverse() : pts;
    };
    const cliffs = skin({ map: 'cliff', size: 46, side: THREE.DoubleSide });
    for (const side of [-1, 1]) swept(flank(side), cliffs, { step: 2, name: 'flank' });
    // The mountain the cavern runs through
    const mount = (f, i) => {
      if (!f.tunnel) return null;
      const s = i * track.ds, pts = [];
      for (let k = 0; k <= 16; k++) { const a = Math.PI * (k / 16), r = 1 + 0.16 * lump(s / 30, k * 0.9); pts.push([-Math.cos(a) * 62 * r, -30 + Math.sin(a) ** 0.6 * 108 * r, k / 16]); }
      return pts;
    };
    swept(mount, cliffs, { step: 2, name: 'mountain' });
    portals('cavern1', 'cavern2', cliffs, 62);
    // Crystals growing from the cavern walls
    const crystals = [];
    S.forEach((f, i) => {
      if (!f.tunnel || i % 5) return;
      const side = rand() < 0.5 ? -1 : 1, size = 0.6 + rand() * 1.5;
      const tilt = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler((rand() - 0.5) * 0.9, rand() * 6, side * (0.5 + rand() * 0.8)));
      crystals.push({ matrix: frameAt(f, side * (f.width / 2 + 0.4), 1 + rand() * 5.5, 1, 1, 1).multiply(tilt).scale(new THREE.Vector3(size, size * 3.4, size)), x: f.x, z: f.z });
    });
    S.forEach((f, i) => {
      if (!f.tunnel || i % LAMP.every) return;
      for (const side of [-1, 1]) for (let k = 0; k < 7; k++) {
        const size = 0.5 + rand() * 0.8, tilt = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler((rand() - 0.5) * 1.5, rand() * 6, side * (2.2 + (rand() - 0.5) * 1.4)));
        crystals.push({ matrix: frameAt(f, side * (f.width / 2 - LAMP.inset + 0.9), LAMP.height + 0.6, 1, 1, 1).multiply(tilt).multiply(new THREE.Matrix4().makeTranslation(0, size * 1.2, 0)).scale(new THREE.Vector3(size, size * 3.6, size)), x: f.x, z: f.z });
      }
    });
    scatter(new THREE.ConeGeometry(0.5, 1, 6), crystalMaterial(shared), crystals);
    // Mesas in the distance and stone pillars close by
    const spots = [[], []];
    const ok = [];
    const xs = S.map((p) => p.x), zs = S.map((p) => p.z), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2;
    for (let i = 0; i < 520 * detail; i++) {
      const a = rand() * Math.PI * 2, r = 120 + rand() ** 0.7 * 1500, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r, w = 60 + rand() ** 1.5 * 230, h = 50 + rand() ** 1.4 * 150;
      if (room(x, z, 1e4) < w * 0.78 + 14 || ok.some((p) => Math.hypot(p.x - x, p.z - z) < (p.w + w) * 0.5)) continue;
      ok.push({ x, z, w });
      spots[i % 2].push({ x, y: floor - 8, z, w, h, turn: rand() * 6, deep: w * (0.7 + rand() * 0.6) });
    }
    spots.forEach((list, k) => scatter(rock(k * 3 + 1, 0.62 + k * 0.2), skin({ map: 'cliff', size: 60, instanced: true }), list));
    const stone = skin({ map: 'cliff', size: 26, instanced: true });
    pillars(floor, 46, stone, rock(8, 0.8), 17);
    cableBridge('causeway', skin({ map: 'cliff', size: 18, instanced: true, tint: '#ffd8b8' }), floor, '#ffcf90');
    // Natural arches over the split, and one round the loop
    const archRock = arch(1, 0.17);
    { const p = archRock.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + 0.07 * lump(p.getX(i) * 7, p.getY(i) * 9); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * (2.4 + k)); } archRock.computeVertexNormals(); }
    gates(archRock, skin({ map: 'cliff', size: 30, instanced: true, side: THREE.DoubleSide }), [['arches', 0.32, 54], ['arches', 0.68, 58], ['landing', 0.75, 38], ['flats', 0.35, 40]]);
    const sandGeo = new THREE.PlaneGeometry(5600, 5600, 110, 110).rotateX(-Math.PI / 2);
    { const p = sandGeo.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + cx, floor + lump(p.getX(i) / 190, p.getZ(i) / 230) * 13, p.getZ(i) + cz); sandGeo.computeVertexNormals(); }
    const dunes = skin({ map: 'sand', size: 52 });
    add(new THREE.Mesh(sandGeo, dunes), dunes);
    return {};
  }

  /** Closes off the space between a tunnel's lining and the rock or hull round it. */
  function portals(first, last, material, outer) {
    const ends = [track.sections.find((s) => s.id === first).s0 + 1.5 * track.ds, track.sections.find((s) => s.id === last).s1 - 1.5 * track.ds];
    for (const s of ends) {
      const f = track.sampleAt(s), half = f.width / 2 + 1.2, pos = [], index = [], p = new THREE.Vector3();
      for (let k = 0; k <= 24; k++) {
        const a = Math.PI * (k / 24), r = 1 + 0.16 * lump(s / 30, (k / 24) * 14.4);
        roadPoint(f, -Math.cos(a) * half * 1.04, -0.4 + Math.sin(a) ** 0.62 * 9.5, p); pos.push(p.x, p.y, p.z);
        roadPoint(f, -Math.cos(a) * outer * r, -30 + Math.sin(a) ** 0.6 * outer * 1.75 * r, p); pos.push(p.x, p.y, p.z);
        if (k) index.push(2 * k - 2, 2 * k - 1, 2 * k, 2 * k - 1, 2 * k + 1, 2 * k);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setIndex(index);
      geo.computeVertexNormals();
      group.add(new THREE.Mesh(geo, material));
      own.push(geo);
    }
  }

  // ---- Space: a station the size of a town, with the road threaded through it -----------------------------------------
  function space() {
    const plate = skin({ map: 'hull', size: 40, instanced: true, side: THREE.DoubleSide, wrap: [6.283, 0.3], glow: 0.15 });
    // Huge ribs round the helix and the loop, so you can feel how big they are
    const helix = track.sections.find((s) => s.id === 'helix'), a = track.sampleAt(lerp(helix.s0, helix.s1, 0.3)), b = track.sampleAt(lerp(helix.s0, helix.s1, 0.7));
    const mid = new THREE.Vector3((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
    let cx = 0, cz = 0, count = 0;
    for (let s = helix.s0 + 150; s < helix.s1 - 150; s += 10) { const f = track.sampleAt(s); cx += f.x; cz += f.z; count++; }
    cx /= count; cz /= count;
    const level = (y, w) => ({ matrix: new THREE.Matrix4().compose(new THREE.Vector3(cx, y, cz), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2), new THREE.Vector3(w, w, w)), x: cx, z: cz });
    scatter(new THREE.TorusGeometry(1, 0.05, 8, 72), plate, [-130, -65, 0, 65, 130].map((y, k) => level(mid.y + y, k % 2 ? 214 : 232)));
    scatter(TOWERS.drum(), skin({ map: 'hull', size: 46, instanced: true, wrap: [3.1, 0] }), [{ x: cx, y: mid.y - 260, z: cz, w: 74, h: 520 }]);
    scatter(new THREE.TorusGeometry(1, 0.012, 6, 72), lightMaterial(shared, '#40f9ff', 1.8), [-97, -32, 32, 97].map((y) => level(mid.y + y, 39)));
    gates(arch(1, 0.045), plate, [['launch', 0.5, 34], ['span', 0.5, 36], ['deck', 0.5, 34], ['landing', 0.7, 34], ['home', 0.5, 36], ['last', 0.4, 34], ['under', 0.5, 34]]);
    gates(arch(19, 0.4), lightMaterial(shared, '#ff4fa3', 1.8), Array.from({ length: 8 }, (_, k) => ['screw', 0.06 + k * 0.125]));
    gates(arch(24, 0.5), lightMaterial(shared, '#ffd36a', 1.8), [['leap', 0.5], ['solar', 0.25, 1.6], ['solar', 0.75, 1.6]]);
    cableBridge('span', skin({ map: 'hull', size: 14, instanced: true }), track.sampleAt(track.place('span', 0.5)).y - 34, '#9fe8ff');
    // Station modules hanging near the road, each with its own shape, lit windows and solar wings
    const kinds = [[], [], []], lamps = [];
    for (let i = 0; i < n; i += Math.round(24 / detail)) {
      const f = S[i], side = rand() < 0.5 ? -1 : 1, w = 18 + rand() * 34, away = f.width / 2 + w * 0.7 + 18 + rand() * 80, h = 50 + rand() * 120, x = f.x + f.bx * side * away, z = f.z + f.bz * side * away, y = f.y - h * (0.35 + rand() * 0.5);
      if (points.some((p) => Math.abs(p.y - (y + h / 2)) < h / 2 + 24 && Math.hypot(p.x - x, p.z - z) < p.width / 2 + w * 1.25 + 5)) continue;
      kinds[Math.floor(rand() * 3)].push({ x, y, z, w, h, turn: rand() * 6 });
      for (const k of [0.2, 0.5, 0.8]) lamps.push({ x, y: y + h * k, z, w: w * 0.515, h: 0.5 });
    }
    [STATION.spindle(), STATION.dome(), STATION.mast()].forEach((g, k) => scatter(g, skin({ map: 'hull', size: 44, glow: 0.2, instanced: true, wrap: [3.1, 0], tint: ['#ffffff', '#e6ecff', '#fff0dc'][k] }), kinds[k]));
    scatter(STATION.wings(), skin({ map: 'glass', size: 30, glow: 0.25, instanced: true, side: THREE.DoubleSide, tint: '#8fb4ff' }), kinds[2]);
    scatter(new THREE.CylinderGeometry(1, 1, 1, 24, 1, true), lightMaterial(shared, '#ffcf8a', 1.5), lamps);
    // Drifting rocks
    const rocks = [];
    for (let i = 0; i < 260 * detail; i++) {
      const g = S[Math.floor(rand() * n)], x = g.x + (rand() - 0.5) * 900, z = g.z + (rand() - 0.5) * 900, y = g.y + (rand() - 0.5) * 420, w = 4 + rand() ** 3 * 50;
      if (points.some((p) => Math.hypot(p.x - x, p.y - y, p.z - z) < p.width / 2 + w * 1.6 + 12)) continue;
      rocks.push({ x, y, z, w, h: w * (0.6 + rand() * 0.5), turn: rand() * 6 });
    }
    const boulder = new THREE.IcosahedronGeometry(1, 3);
    { const p = boulder.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + 0.26 * lump(p.getX(i) * 2.2 + p.getZ(i), p.getY(i) * 2.6) + 0.07 * lump(p.getX(i) * 8, p.getZ(i) * 7); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } boulder.computeVertexNormals(); }
    scatter(boulder, skin({ map: 'cliff', size: 18, instanced: true, tint: '#a4accc' }), rocks);
    return {};
  }

  scene.add(group);

  return {
    group, look, shared,
    /** Each lap event changes the light: 0 to 1 is how far it has taken hold. */
    setMood(event, k) {
      const fog = scene.fog;
      shared.dim.value = event === 'blackout' ? lerp(1, 0.06, k) : 1;
      const colourTo = { sandstorm: '#d08a50', sandworm: '#8a4640', breakup: '#30102c', meteors: '#1c1440', flood: '#1c3046', blackout: '#06060e' }[event];
      fog.color.set(look.fog);
      if (colourTo) fog.color.lerp(new THREE.Color(colourTo), k);
      fog.density = look.density * lerp(1, { sandstorm: 3.4, sandworm: 1.3, flood: 1.35, blackout: 0.8, breakup: 1.4 }[event] || 1, k);
      scene.backgroundIntensity = event === 'blackout' ? lerp(1, 0.3, k) : 1;
      scene.backgroundIntensity *= look.bright;
    },
    /** True once for each flash of lightning, so the sound can follow it. */
    takeThunder() { const was = Boolean(built.thunder); built.thunder = false; return was; },
    update(t, dt) { shared.time.value = t; for (const tick of ticks) tick(t, dt); },
    dispose() { scene.remove(group); for (const thing of own) thing.dispose?.(); },
  };
}
