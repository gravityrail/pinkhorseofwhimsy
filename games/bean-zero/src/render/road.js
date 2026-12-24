// Builds everything you drive on or through: road deck, walls, split roads, tunnels, bridges and jump ramps.
// Each part is one mesh for the whole lap, cut into chunks so the parts behind you are never drawn.

import * as THREE from 'three';
import { branchLift } from '../sim/tracks.js';

const CHUNK = 64; // samples in each chunk of road

/** A point on or beside the road: `d` metres right of centre and `h` metres up from the surface. */
export function roadPoint(f, d, h, out = new THREE.Vector3()) {
  const up = h + branchLift(f, d);
  return out.set(f.x + f.bx * d + f.nx * up, f.y + f.by * d + f.ny * up, f.z + f.bz * d + f.nz * up);
}

/**
 * Sweeps a cross-section along the road. `profile(f, i)` returns [[d, h, u], ...] or null where there is nothing.
 * u runs across the surface; v is metres along the lap. Normals come from the shape itself.
 */
export function sweep(track, profile, material, { step = 1, name = '' } = {}) {
  const group = new THREE.Group();
  group.name = name;
  const n = track.samples.length;
  const p = new THREE.Vector3();
  for (let start = 0; start < n; start += CHUNK) {
    const pos = [], uv = [], info = [], index = [];
    let previous = null;
    for (let i = start; i <= Math.min(n, start + CHUNK); i += step) {
      const f = track.samples[i % n];
      const line = profile(f, i % n);
      if (!line) { previous = null; continue; }
      const base = pos.length / 3;
      for (const [d, h, u] of line) {
        roadPoint(f, d, h, p);
        pos.push(p.x, p.y, p.z);
        uv.push(u, i * track.ds);
        // For the road shader: where across the lane this is, and which stretch it belongs to
        info.push(d, f.pit ? 1 : f.ramp ? 2 : f.tunnel ? 3 : 0);
      }
      if (previous && previous.count === line.length) {
        for (let k = 0; k + 1 < line.length; k++) {
          if (line[k + 1][3]) continue; // a break in the cross-section
          const a = previous.base + k, b = base + k;
          index.push(a, a + 1, b, a + 1, b + 1, b);
        }
      }
      previous = { base, count: line.length };
    }
    if (!index.length) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setAttribute('info', new THREE.Float32BufferAttribute(info, 2));
    geo.setIndex(index);
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, material);
    mesh.matrixAutoUpdate = false;
    group.add(mesh);
  }
  return group;
}

/** The two edges of each strip of road here: one strip normally, two once the road has split. */
export function strips(f) {
  const half = f.width / 2;
  return f.fork > 0.5 ? [[-half, -f.fork], [f.fork, half]] : [[-half, half]];
}

/** Road surface. Both branches are always present in the shape so that the split opens smoothly. */
export const deckProfile = (f) => {
  if (f.gap) return null;
  const half = f.width / 2, mid = Math.max(0.01, f.fork);
  const lane = (a, b) => [a, a + (b - a) / 3, a + ((b - a) * 2) / 3, b];
  return [...lane(-half, -mid), ...lane(mid, half)].map((d, k) => [d, 0, d / half, k === 4 && mid > 0.5]);
};

/** The thickness of the deck, seen from the side and from below. */
export const underProfile = (f) => {
  if (f.gap) return null;
  const half = f.width / 2, mid = Math.max(0.01, f.fork), split = mid > 0.5;
  const slab = (a, b) => [[a, 0, 0], [a + 0.6, -2.6, 0.2], [b - 0.6, -2.6, 0.8], [b, 0, 1]];
  const L = slab(-half, split ? -mid : 0), R = slab(split ? mid : 0, half);
  R[0][3] = true;
  return [...L, ...R];
};

/** A low, solid wall with a sloped inner face and a flat top. side is -1 or 1; inner walls line a split. */
export const wallProfile = (side, inner) => (f) => {
  if (!f.rails || f.gap || (inner && f.fork < 0.5)) return null;
  const at = inner ? f.fork : f.width / 2;
  const out = inner ? -1 : 1; // which way is away from the road
  const pts = [[at, 0, 0], [at + 0.25 * out, 0.95, 0.4], [at + 0.45 * out, 1.25, 0.55], [at + 0.95 * out, 1.25, 0.8], [at + 1.15 * out, -0.6, 1]].map(([d, h, u]) => [d * side, h, u]);
  return side * out > 0 ? pts : pts.reverse();
};

/** The bright strip along the top of each wall. */
export const stripProfile = (side, inner) => (f) => {
  if (f.gap || (inner && f.fork < 0.5)) return null;
  const at = inner ? f.fork : f.width / 2;
  const out = inner ? -1 : 1;
  const h = f.rails ? 0.97 : 0.06;
  const pts = f.rails ? [[(at + 0.2 * out) * side, h - 0.1, 0], [(at + 0.4 * out) * side, h + 0.24, 1]] : [[(at - 0.5) * side, h, 0], [at * side, h, 1]];
  return side * out > 0 ? pts : pts.reverse();
};

/** Tunnel lining: an arch over the whole road. */
export const tunnelProfile = (f) => {
  if (!f.tunnel) return null;
  const half = f.width / 2 + 1.2, top = 9.5, pts = [];
  for (let k = 0; k <= 12; k++) {
    const a = Math.PI * (k / 12);
    pts.push([-Math.cos(a) * half * 1.04, -0.4 + Math.pow(Math.sin(a), 0.62) * top, k / 12]);
  }
  return pts;
};

const ROAD_VERT = /* glsl */ `
  attribute vec2 info;
  varying vec2 vUv, vInfo;
  varying vec3 vWorld, vNormal2;
  #include <fog_pars_vertex>
  void main() {
    vUv = uv; vInfo = info; vNormal2 = normal; vWorld = position;
    vec4 mvPosition = viewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }`;

/**
 * Road surface with painted lines, arrows in the pits and reflections of the sky. `wet` adds puddles that mirror the
 * sky picture, so rain looks real with no extra passes.
 */
export function roadMaterial(uniforms) {
  return new THREE.ShaderMaterial({
    fog: true,
    side: THREE.DoubleSide,
    uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...uniforms },
    vertexShader: ROAD_VERT,
    fragmentShader: /* glsl */ `
      uniform sampler2D map, sky;
      uniform vec3 base, line, accent, accent2, glow, sun, sunDir, lamp;
      uniform float wet, time, dim, rainbow;
      varying vec2 vUv, vInfo;
      varying vec3 vWorld, vNormal2;
      #include <fog_pars_fragment>
      vec3 skyAt(vec3 d) {
        vec2 q = vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5);
        return texture2D(sky, q, 3.0).rgb;
      }
      float band(float x, float at, float w) { float a = fwidth(x) * 1.2; return smoothstep(w + a, w - a, abs(x - at)); }
      void main() {
        vec3 N = normalize(gl_FrontFacing ? vNormal2 : -vNormal2), V = normalize(cameraPosition - vWorld);
        float d = vInfo.x, v = vUv.y;
        vec3 tex = texture2D(map, vec2(d, v) / 11.0).rgb;
        float grime = texture2D(map, vec2(d, v) / 53.0).g;
        vec3 c = base * (0.15 + tex * 2.1 + grime * 1.1);
        c *= 1.0 - 0.22 * band(fract(v / 24.0) * 24.0, 12.0, 0.05);           // joints between slabs
        float edge = 1.0 - abs(vUv.x);
        // Painted lines: edges, then dashes down the middle
        float paint = band(abs(vUv.x), 0.93, 0.012);
        paint = max(paint, 0.7 * band(d, 0.0, 0.06) * step(0.62, fract(v / 16.0)) * smoothstep(5.0, 16.0, length(cameraPosition - vWorld)));
        c = mix(c, line, paint * (0.75 + 0.25 * grime));
        c += mix(accent2, accent, step(0.0, d)) * exp(-edge * 13.0) * 0.4 * dim;  // light spilling from the wall strips
        if (rainbow > 0.5) {
          // Dark glass lit from inside: colour runs down the lanes and pulses along the joints
          vec3 r = 0.5 + 0.5 * cos(6.28318 * (vec3(0.0, 0.33, 0.67) + v / 420.0 + vUv.x * 0.22));
          float lane = band(abs(vUv.x), 0.62, 0.006) + band(abs(vUv.x), 0.31, 0.005), wave = pow(0.5 + 0.5 * sin(v / 19.0 - time * 5.0), 6.0);
          c += r * (0.07 + 0.5 * pow(abs(vUv.x), 5.0) + lane * (0.6 + 1.6 * wave) + band(fract(v / 24.0) * 24.0, 12.0, 0.1) * (0.35 + 1.3 * wave)) * dim;
        }
        if (vInfo.y > 0.5 && vInfo.y < 1.5) {                        // pit lane: chevrons that run forward
          float arrow = smoothstep(0.55, 0.6, fract(v / 9.0 + abs(vUv.x) * 0.7 - time * 1.6));
          c += vec3(0.1, 0.95, 0.55) * (0.12 + arrow * 0.5);
        } else if (vInfo.y > 1.5 && vInfo.y < 2.5) {                 // ramp: hazard stripes
          c = mix(c, vec3(1.0, 0.72, 0.1), 0.65 * step(0.5, fract((v + abs(d)) / 7.0)));
        }
        float f = pow(1.0 - max(dot(N, V), 0.0), 4.0);
        float puddle = wet * smoothstep(0.42, 0.62, texture2D(map, vec2(d, v) / 87.0 + 0.31).r + 0.16);
        float shine = mix(0.05 + wet * 0.12, 0.85, f) * mix(0.35 + wet * 0.35, 1.0, puddle);
        vec3 R = reflect(-V, normalize(N + (tex - 0.35) * 0.05 * (1.0 - puddle)));
        if (vInfo.y > 2.5) {                                         // under a roof: lamps slide past in the shine instead of sky
          float lamps = exp(-pow((abs(d) - 6.5) / 1.8, 2.0)) * (0.35 + 0.65 * smoothstep(0.3, 0.0, abs(fract(v / 30.0) - 0.5)));
          c = c * 1.3 + lamp * lamps * (0.05 + 0.5 * f + 0.1 * wet) * mix(0.3, 1.0, dim);
        } else {
          c += min(skyAt(R), vec3(1.2)) * shine * dim;
          c += sun * max(dot(N, sunDir), 0.0) * c * 1.4 + sun * pow(max(dot(R, sunDir), 0.0), 420.0) * 0.8 * f;
        }
        c += glow * 0.05;
        gl_FragColor = vec4(c, 1.0);
        #include <fog_fragment>
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}
