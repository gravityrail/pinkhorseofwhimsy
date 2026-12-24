// Flood water: the pool itself, with ripples, reflections and the wakes of passing ships, and the spray they throw up.

import * as THREE from 'three';
import { LAMP_GLSL, LAMP } from './lamps.js';
import { roadPoint } from './road.js';
import { TIERS } from './quality.js';

const WAKES = 4;

function pool(track, h) {
  const s0 = h.s - h.len / 2, rows = Math.ceil(h.len / 2.5), across = 8, half = h.half + 0.8;
  const pos = [], uv = [], normal = [], info = [], way = [], index = [], p = new THREE.Vector3();
  for (let i = 0; i <= rows; i++) {
    const v = (h.len * i) / rows, f = track.sampleAt(s0 + v);
    for (let k = 0; k <= across; k++) {
      const d = h.d + half * ((k / across) * 2 - 1);
      roadPoint(f, d, 0.09, p);
      pos.push(p.x, p.y, p.z);
      uv.push(k / across, v);
      normal.push(f.nx, f.ny, f.nz);
      info.push(d, f.tunnel ? 1 : 0, f.width / 2, s0 + v);
      way.push(f.tx, f.ty, f.tz, f.curvature);
      if (i && k) { const a = (i - 1) * (across + 1) + k - 1, b = a + across + 1; index.push(a, a + 1, b, a + 1, b + 1, b); }
    }
  }
  const g = new THREE.BufferGeometry();
  for (const [name, list, size] of [['position', pos, 3], ['uv', uv, 2], ['normal', normal, 3], ['info', info, 4], ['along', way, 4]]) g.setAttribute(name, new THREE.Float32BufferAttribute(list, size));
  g.setIndex(index);
  return g;
}

export class Pool {
  constructor(track, h, shared, sky) {
    this.track = track;
    this.h = h;
    const wakes = Array.from({ length: WAKES }, () => new THREE.Vector3(0, 0, 0));
    this.wakes = wakes;
    this.material = new THREE.ShaderMaterial({
      fog: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
      uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...shared, sky: { value: sky }, k: { value: 0 }, len: { value: h.len }, seed: { value: h.s % 97 }, wakes: { value: wakes } },
      vertexShader: /* glsl */ `
        attribute vec4 info, along; varying vec2 q; varying vec3 vW, vN; varying vec4 vIn, vAlong;
        #include <fog_pars_vertex>
        void main() { q = uv; vW = position; vN = normal; vIn = info; vAlong = along;
          vec4 mvPosition = viewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: /* glsl */ `
        uniform sampler2D sky; uniform vec3 accent, accent2, flash, ambient; uniform float time, dim, k, len, seed; uniform vec3 wakes[${WAKES}];
        varying vec2 q; varying vec3 vW, vN; varying vec4 vIn, vAlong;
        #include <fog_pars_fragment>
        ${LAMP_GLSL}
        float hash(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 13.7); }
        /** Smooth noise and its slope. */
        vec3 swell(vec2 p) {
          vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0), du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
          float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + 1.0);
          return vec3(a + (b - a) * u.x + (c - a) * u.y + (a - b - c + d) * u.x * u.y, du * (vec2(b - a, c - a) + (a - b - c + d) * u.yx));
        }
        void main() {
          vec2 p = vec2(vIn.x, q.y);
          float far = length(cameraPosition - vW), calmer = 1.0 / (1.0 + far * 0.02);
          float shore = swell(vec2(p.x * 0.35, p.y * 0.16) + seed).x - 0.5 + (swell(p * 0.9 + seed).x - 0.5) * 0.3;
          float depth = (1.0 - abs(q.x - 0.5) * 2.0) * 1.5 + shore * 0.75 - 0.12;
          depth = min(depth, min(q.y, len - q.y) * 0.13 + shore * 0.7);
          float wetEdge = smoothstep(0.0, 0.07, depth), deep = smoothstep(0.02, 0.75, depth);
          if (wetEdge <= 0.0) discard;

          // Ripples: a slow swell, a quick chop running with the flow, and rings from drips
          vec3 a = swell(p * 0.55 + vec2(0.3, -1.1) * time), b = swell(p * 1.7 + vec2(-0.7, -2.6) * time), c = swell(p * 4.3 + vec2(1.4, -3.4) * time);
          vec2 slope = (a.yz * 0.05 + b.yz * 0.05 + c.yz * 0.028 * calmer) * (0.35 + 0.65 * deep);
          vec2 cell = floor(p / 3.0), at = fract(p / 3.0) - 0.5; float beat = fract(time * 0.8 + hash(cell)), ring = length(at - (hash(cell + 7.0) - 0.5) * 0.4) * 3.0;
          slope += normalize(at + 1e-4) * sin((ring - beat * 1.6) * 16.0) * exp(-pow((ring - beat * 1.6) * 3.2, 2.0)) * (1.0 - beat) * 0.16;

          // Wakes: churned water behind each ship, with a raised wave spreading out on both sides
          float foam = 0.0;
          for (int i = 0; i < ${WAKES}; i++) {
            float back = wakes[i].y - p.y, side = p.x - wakes[i].x;
            if (wakes[i].z <= 0.0 || back < -3.0 || back > 90.0) continue;
            float x = max(back, 0.0), arm = 0.8 + x * 0.13, w = 0.3 + x * 0.035, e = (abs(side) - arm) / w, crest = exp(-e * e) * exp(-x / 34.0) * wakes[i].z * smoothstep(-3.0, 0.0, back);
            slope += vec2(sign(side), -0.35) * crest * e * 0.7;
            float churn = smoothstep(arm + 0.2, 0.0, abs(side)) * exp(-x / 15.0) * wakes[i].z * smoothstep(-2.0, 1.0, back);
            slope += (b.yz * 0.22 + c.yz * 0.12) * churn;
            foam += crest * (0.35 + 0.9 * b.x) + churn * 1.25;
          }

          vec3 T = normalize(vAlong.xyz), N = normalize(vN), B = cross(T, N), I = normalize(vW - cameraPosition);
          vec3 W = normalize(N - B * slope.x - T * slope.y), R = reflect(I, W);
          float fres = 0.03 + 0.97 * pow(1.0 - max(dot(W, -I), 0.0), 5.0);
          fres = min(fres * 1.25, 0.95);
          float light = lampLight(vIn.x, 0.0, vIn.w, vIn.z) * vIn.y;
          vec3 seen = mirrored(vec3(dot(R, B), max(dot(R, N), 0.02), dot(R, T)), vIn.x, vIn.w, vIn.z, vAlong.w, 0.012 + 0.05 * (1.0 - calmer), vIn.y) * 1.5;
          vec2 sq = vec2(atan(R.z, R.x) * 0.15915494 + 0.5, asin(clamp(abs(R.y), 0.0, 1.0)) * 0.31830989 + 0.5);
          seen += mix(min(texture2D(sky, sq, 2.0).rgb * 1.6, vec3(1.6)) * dim, lamp * 0.05, vIn.y);
          vec3 body = mix(vec3(0.012, 0.045, 0.05), vec3(0.002, 0.014, 0.022), deep) * (1.0 + light * 5.0) + flash * 0.05;
          vec3 col = body + seen * fres;
          // Foam: a broken line lapping at the edge, and whatever the ships have churned up
          mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
          float fine = swell(turn * p * 7.0 + a.x * 3.0).x * 0.6 + swell(turn * turn * p * 15.0 + b.x * 2.0).x * 0.4;
          float lace = smoothstep(0.4, 0.78, swell(p * vec2(2.6, 1.7) + vec2(0.0, -1.8) * time).x * 0.45 + b.x * 0.3 + fine * 0.38);
          foam += smoothstep(0.17, 0.05, depth) * smoothstep(0.0, 0.04, depth) * (0.25 + lace * 0.7);
          foam = clamp(foam * (0.12 + lace * 1.1), 0.0, 1.0);
          vec3 lit = vec3(0.55, 0.7, 0.78) * (0.22 * dim + 0.06) + lamp * light * 0.9 + mix(accent2, accent, step(0.0, vIn.x)) * 0.1 * dim + flash * 0.3;
          col = mix(col, lit, foam * 0.85);
          gl_FragColor = vec4(col, wetEdge * k * max(mix(0.5, 0.95, deep), max(fres, foam * 0.9)));
          #include <fog_fragment>
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(pool(track, h), this.material);
  }

  update(cars, fade) {
    this.material.uniforms.k.value = fade;
    const start = this.h.s - this.h.len / 2, { length } = this.track;
    const near = cars.map((c) => { let v = (((c.s - start) % length) + length) % length; if (v > length / 2) v -= length; return { c, v }; })
      .filter(({ c, v }) => v > -4 && v < this.h.len + 90 && Math.abs(c.d - this.h.d) < this.h.half + 2 && !c.airborne && !c.respawning)
      .sort((a, b) => b.c.isPlayer - a.c.isPlayer || a.v - b.v);
    this.wakes.forEach((w, i) => (near[i] ? w.set(near[i].c.d, near[i].v, Math.min(1, near[i].c.speed / 60)) : w.set(0, 0, 0)));
  }
}

const _c = new THREE.Vector3();

/** Water in the air. Each piece is a ragged sheet that stretches along its path, tears into drops and falls. */
export class Spray {
  constructor(scene, tier) {
    this.n = Math.round(420 * (TIERS[tier]?.particles ?? 1));
    this.next = 0;
    this.live = 0;
    this.bits = Array.from({ length: this.n }, () => ({ life: 0 }));
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    this.at = new THREE.InstancedBufferAttribute(new Float32Array(this.n * 4), 4); // place, size
    this.go = new THREE.InstancedBufferAttribute(new Float32Array(this.n * 4), 4); // stretch, age 0 to 1
    this.tone = new THREE.InstancedBufferAttribute(new Float32Array(this.n * 4), 4); // light, seed
    for (const a of [this.at, this.go, this.tone]) a.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('at', this.at); g.setAttribute('go', this.go); g.setAttribute('tone', this.tone);
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: /* glsl */ `
        attribute vec4 at, go, tone; varying vec2 q; varying vec4 vTone; varying float vAge, vNear, vLong;
        void main() {
          q = position.xy; vTone = tone; vAge = go.w;
          vec4 p = viewMatrix * vec4(at.xyz, 1.0); vec3 run = mat3(viewMatrix) * go.xyz;
          float reach = length(run.xy); vec2 along = reach > 0.001 ? run.xy / reach : vec2(0.0, 1.0);
          vLong = 1.0 + min(reach / at.w, 3.0);
          p.xy += (along * position.y * vLong + vec2(-along.y, along.x) * position.x) * at.w;
          vNear = smoothstep(1.4, 5.0, -p.z); gl_Position = projectionMatrix * p;
        }`,
      fragmentShader: /* glsl */ `
        varying vec2 q; varying vec4 vTone; varying float vAge, vNear, vLong;
        float hash(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 13.7); }
        float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y); }
        void main() {
          float r = 1.0 - dot(q, q); if (r <= 0.0) discard;
          // Thin sheet near the start of its life, then strings, then separate glittering drops
          vec2 p = vec2(q.x * 9.0, q.y * 2.2 * vLong) + vTone.w * 91.0;
          float n = noise(p) * 0.5 + noise(p * 2.3) * 0.34 + noise(p * 5.1) * 0.26, edge = smoothstep(0.0, 0.6, r);
          float torn = mix(0.5, 0.8, sqrt(vAge)), film = smoothstep(torn, torn + 0.3, n * (0.72 + 0.4 * r)) * edge;
          float drops = smoothstep(0.62, 0.9, noise(q * vec2(26.0, 9.0 * vLong) + vTone.w * 47.0)) * edge * (0.4 + vAge);
          float glint = pow(n, 5.0) * 2.2;
          float a = max(max(film * 0.42, drops * 0.55), r * r * 0.05) * smoothstep(1.0, 0.55, vAge);
          gl_FragColor = vec4(vTone.rgb * (0.55 + glint * 0.8 + drops * 0.75), a * vNear);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 3;
    this.mesh.visible = false;
    this.scene = scene;
    scene.add(this.mesh);
  }

  add(x, y, z, vx, vy, vz, size, life, light, run) {
    const b = this.bits[(this.next = (this.next + 1) % this.n)];
    Object.assign(b, { x, y, z, vx, vy, vz, size, life, max: life, seed: Math.random(), r: light.r, g: light.g, b: light.b, run });
    this.live = 1;
  }

  /** Two curling sheets thrown out by the nose, and a rooster tail behind. `power` 0 to 1; a splash is one big burst. */
  plough(car, dt, light, burst = 0) {
    const pace = Math.min(1.3, car.speed / 70), count = burst || dt * 60 * (car.isPlayer ? 4 : 1.5), v = car.speed;
    const run = { tx: car.tx, ty: car.ty, tz: car.tz, speed: v };
    for (let k = Math.floor(count + Math.random()); k > 0; k--) {
      const tail = !burst && Math.random() < 0.22, side = Math.random() < 0.5 ? -1 : 1, r = Math.random();
      // Off the wing tips and low behind the engines, so the ship and the road ahead stay clear
      const out = tail ? (Math.random() - 0.5) * 1.6 : side * (1.75 + r * 0.5), fore = tail ? -2.6 : 0.6 - Math.random() * 1.8;
      _c.set(car.x + car.bx * out + car.tx * fore + car.nx * 0.2, car.y + car.by * out + car.ty * fore + car.ny * 0.2, car.z + car.bz * out + car.tz * fore + car.nz * 0.2);
      const wide = tail ? (Math.random() - 0.5) * 7 : side * (5 + r * 13) * pace, up = (tail ? 1.5 + r * 3 : 2.2 + (1 - r) * 5.5 + Math.random() * 1.5) * pace * (burst ? 1.3 : 1), on = v * (tail ? 0.78 : 0.84 + Math.random() * 0.08);
      this.add(_c.x, _c.y, _c.z, car.bx * wide + car.nx * up + car.tx * on, car.by * wide + car.ny * up + car.ty * on, car.bz * wide + car.nz * up + car.tz * on, (tail ? 0.2 : 0.24) + Math.random() * 0.28, 0.34 + Math.random() * 0.36, light, run);
    }
  }

  step(dt) {
    if (!this.live) { this.mesh.visible = false; return; }
    this.live = 0;
    const slow = Math.exp(-1.9 * dt);
    this.bits.forEach((b, i) => {
      if (b.life > 0) {
        b.life -= dt;
        b.vx *= slow; b.vz *= slow; b.vy = b.vy * slow - 17 * dt;
        b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
        // Stretched by how it moves against its ship, or everything would smear along the road
        const lag = b.run.speed; b.wx = b.vx - b.run.tx * lag; b.wy = b.vy - b.run.ty * lag; b.wz = b.vz - b.run.tz * lag;
        this.live++;
      }
      const age = b.life > 0 ? 1 - b.life / b.max : 1;
      this.at.setXYZW(i, b.x || 0, b.life > 0 ? b.y : -9999, b.z || 0, b.life > 0 ? b.size * (1 + age * 2.6) : 0);
      this.go.setXYZW(i, (b.wx || 0) * 0.05, (b.wy || 0) * 0.05, (b.wz || 0) * 0.05, age);
      this.tone.setXYZW(i, b.r || 0, b.g || 0, b.b || 0, b.seed || 0);
    });
    this.mesh.visible = this.live > 0;
    for (const a of [this.at, this.go, this.tone]) a.needsUpdate = true;
  }

  reset() { for (const b of this.bits) b.life = 0; this.live = 1; this.step(0.001); }

  dispose() { this.mesh.removeFromParent(); this.mesh.geometry.dispose(); this.mesh.material.dispose(); }
}

/** How strongly the tunnel lamps shine on something at s, 0 to 1. */
export function lampPulse(track, s) {
  const gap = LAMP.every * track.ds, y = Math.max(0, Math.abs(s / gap - Math.round(s / gap)) * gap - LAMP.long);
  return 1 / (1 + y * y * 0.05);
}
