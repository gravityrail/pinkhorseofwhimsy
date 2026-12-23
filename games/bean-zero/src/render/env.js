// Environments for Bean Zero:
// - 'city'   : Neon Metropolis (cyber skyline, holographic arches, sky traffic)
// - 'planet' : Crimson Mesa (twin suns, ringed gas giant, sculpted mesas, bio-crystals, jump beacons)
// - 'space'  : Rainbow Orbital (custom GLSL rainbow track, rotating ring station, blue planet, 2500+ stars)

import * as THREE from 'three';
import { TIERS } from './quality.js';
import { getSharedPBR } from './pbr.js';

function seededRng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvasTexture(w, h, draw, repeat = true) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
  }
  return t;
}

function createSkyWindowTexture() {
  return makeCanvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = '#0b1022';
    g.fillRect(0, 0, w, h);
    const rng = seededRng(4049);
    const cols = 16;
    const rows = 32;
    const cw = w / cols;
    const rh = h / rows;
    const palette = ['#00e5ff', '#ff4fa3', '#ffe066', '#d8f3ff', '#8a6bff'];
    for (let r = 0; r < rows; r++) {
      const bandOn = rng() > 0.22;
      const bandColor = palette[Math.floor(rng() * palette.length)];
      for (let c = 0; c < cols; c++) {
        if (!bandOn || rng() < 0.34) continue;
        g.fillStyle = rng() > 0.72 ? palette[Math.floor(rng() * palette.length)] : bandColor;
        g.globalAlpha = 0.55 + rng() * 0.45;
        g.fillRect(c * cw + 4, r * rh + 3, cw - 8, rh - 6);
      }
    }
    g.globalAlpha = 1;
  }, true);
}

function createBannerTexture(title = 'BEAN ZERO', accent = '#00e5ff', accent2 = '#ff4fa3') {
  return makeCanvasTexture(512, 128, (g, w, h) => {
    g.fillStyle = '#090d1f';
    g.fillRect(0, 0, w, h);
    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, accent);
    grad.addColorStop(0.5, '#ffffff');
    grad.addColorStop(1, accent2);
    g.strokeStyle = grad;
    g.lineWidth = 8;
    g.strokeRect(8, 8, w - 16, h - 16);

    // Checkered accents on sides
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        if ((i + j) % 2 === 0) {
          g.fillStyle = '#ffffff';
          g.fillRect(18 + i * 14, 34 + j * 15, 13, 14);
          g.fillRect(w - 74 + i * 14, 34 + j * 15, 13, 14);
        }
      }
    }

    g.fillStyle = grad;
    g.font = '900 54px Orbitron, Impact, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(title, w / 2, h / 2 + 2);
  }, false);
}

function createPlanetSurfaceTexture(mode) {
  return makeCanvasTexture(512, 256, (g, w, h) => {
    const rng = seededRng(mode === 'earth' ? 7711 : 3399);
    if (mode === 'earth') {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#104b9e');
      grad.addColorStop(0.5, '#1976d2');
      grad.addColorStop(1, '#0d3b7d');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      // Continents & swirling cyan/white cloud bands
      g.fillStyle = 'rgba(42, 168, 130, 0.55)';
      for (let i = 0; i < 18; i++) {
        g.beginPath();
        g.ellipse(rng() * w, 35 + rng() * (h - 70), 25 + rng() * 65, 12 + rng() * 28, rng() * 2, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = 'rgba(235, 248, 255, 0.42)';
      for (let i = 0; i < 42; i++) {
        g.beginPath();
        g.ellipse(rng() * w, rng() * h, 30 + rng() * 90, 4 + rng() * 11, (rng() - 0.5) * 0.25, 0, Math.PI * 2);
        g.fill();
      }
    } else {
      // Gas giant bands
      const cols = ['#8d3b32', '#cf6e48', '#f0a668', '#a8473c', '#ffd199', '#702b2e'];
      let y = 0;
      while (y < h) {
        const bh = 8 + rng() * 26;
        g.fillStyle = cols[Math.floor(rng() * cols.length)];
        g.fillRect(0, y, w, bh + 1);
        y += bh;
      }
      g.fillStyle = 'rgba(255, 224, 178, 0.22)';
      for (let i = 0; i < 14; i++) {
        g.beginPath();
        g.ellipse(rng() * w, rng() * h, 24 + rng() * 50, 5 + rng() * 10, 0, 0, Math.PI * 2);
        g.fill();
      }
    }
  }, true);
}

/**
 * Builds the 3D road ribbon, beveled under-chassis, guardrails / open-edge markers,
 * boost pads, and start/finish gantry for any TrackData.
 */
function buildTrackMeshes(trackData, trackId, uniforms, disposables) {
  const group = new THREE.Group();
  const samples = trackData.samples;
  const N = samples.length;
  const length = trackData.length || 2400;

  // Road deck geometry with custom attributes (aPit, aCurv, aRamp)
  const deckPos = [];
  const deckNorm = [];
  const deckUv = [];
  const deckPit = [];
  const deckCurv = [];
  const deckRamp = [];
  const deckIdx = [];

  // Under-deck structural spine
  const hullPos = [];
  const hullNorm = [];
  const hullIdx = [];

  // Guardrails (when rails === true) & open-edge warning beacons (when rails === false)
  const railPos = [];
  const railNorm = [];
  const railColor = [];
  const railIdx = [];

  const openEdgePos = [];
  const openEdgeColor = [];
  const openEdgeIdx = [];

  // Jump lip warning bars before a gap
  const lipPos = [];

  const cRailBase = new THREE.Color(trackId === 'city' ? '#172038' : trackId === 'planet' ? '#4a2921' : '#1b2042');
  const cRailGlow = new THREE.Color(trackId === 'city' ? '#00e5ff' : trackId === 'planet' ? '#ff9d2e' : '#ffffff');
  const cRailGlow2 = new THREE.Color(trackId === 'city' ? '#ff4fa3' : trackId === 'planet' ? '#ffe066' : '#00e5ff');

  const pushTri = (arr, a, b, c) => arr.push(a, b, c);
  const pushQuad = (idxArr, a, b, c, d) => {
    idxArr.push(a, b, c, b, d, c);
  };

  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N;
    const s0 = samples[i];
    const s1 = samples[j];

    // Skip road triangles inside chasms / gaps
    if (s0.gap || s1.gap) {
      if (!s0.gap && s1.gap) {
        // Emit bright jump lip bar at s0
        const hw = s0.width * 0.5;
        const pL = [s0.x - s0.bx * hw + s0.nx * 0.09, s0.y - s0.by * hw + s0.ny * 0.09, s0.z - s0.bz * hw + s0.nz * 0.09];
        const pR = [s0.x + s0.bx * hw + s0.nx * 0.09, s0.y + s0.by * hw + s0.ny * 0.09, s0.z + s0.bz * hw + s0.nz * 0.09];
        const back = 1.6;
        const pLb = [pL[0] - s0.tx * back, pL[1] - s0.ty * back, pL[2] - s0.tz * back];
        const pRb = [pR[0] - s0.tx * back, pR[1] - s0.ty * back, pR[2] - s0.tz * back];
        lipPos.push(...pLb, ...pRb, ...pL, ...pRb, ...pR, ...pL);
      }
      continue;
    }

    const hw0 = s0.width * 0.5;
    const hw1 = s1.width * 0.5;
    const s0v = s0.s;
    const s1v = j === 0 ? length : s1.s;

    // 4 vertices across width at i, 4 at j? Two-strip (left, center, right) is crisp and handles camber cleanly!
    const baseV = deckPos.length / 3;
    const pts0 = [
      [s0.x - s0.bx * hw0, s0.y - s0.by * hw0, s0.z - s0.bz * hw0, 0],
      [s0.x,               s0.y,               s0.z,               0.5],
      [s0.x + s0.bx * hw0, s0.y + s0.by * hw0, s0.z + s0.bz * hw0, 1],
    ];
    const pts1 = [
      [s1.x - s1.bx * hw1, s1.y - s1.by * hw1, s1.z - s1.bz * hw1, 0],
      [s1.x,               s1.y,               s1.z,               0.5],
      [s1.x + s1.bx * hw1, s1.y + s1.by * hw1, s1.z + s1.bz * hw1, 1],
    ];

    for (const [px, py, pz, u] of pts0) {
      deckPos.push(px, py, pz);
      deckNorm.push(s0.nx, s0.ny, s0.nz);
      deckUv.push(u, s0v);
      deckPit.push(s0.pit ? 1 : 0);
      deckCurv.push(s0.curvature || 0);
      deckRamp.push(s0.ramp || 0);
    }
    for (const [px, py, pz, u] of pts1) {
      deckPos.push(px, py, pz);
      deckNorm.push(s1.nx, s1.ny, s1.nz);
      deckUv.push(u, s1v);
      deckPit.push(s1.pit ? 1 : 0);
      deckCurv.push(s1.curvature || 0);
      deckRamp.push(s1.ramp || 0);
    }

    // Left half quad & right half quad (CCW facing +N)
    pushQuad(deckIdx, baseV + 0, baseV + 1, baseV + 3, baseV + 4);
    pushQuad(deckIdx, baseV + 1, baseV + 2, baseV + 4, baseV + 5);

    // Beveled under-deck hull (left slope, bottom belly, right slope)
    const hb = hullPos.length / 3;
    const drop = 1.65;
    const belly = 0.45;
    const h0 = [
      [s0.x - s0.bx * (hw0 + 0.35) - s0.nx * 0.2, s0.y - s0.by * (hw0 + 0.35) - s0.ny * 0.2, s0.z - s0.bz * (hw0 + 0.35) - s0.nz * 0.2],
      [s0.x - s0.bx * (hw0 * belly) - s0.nx * drop, s0.y - s0.by * (hw0 * belly) - s0.ny * drop, s0.z - s0.bz * (hw0 * belly) - s0.nz * drop],
      [s0.x + s0.bx * (hw0 * belly) - s0.nx * drop, s0.y + s0.by * (hw0 * belly) - s0.ny * drop, s0.z + s0.bz * (hw0 * belly) - s0.nz * drop],
      [s0.x + s0.bx * (hw0 + 0.35) - s0.nx * 0.2, s0.y + s0.by * (hw0 + 0.35) - s0.ny * 0.2, s0.z + s0.bz * (hw0 + 0.35) - s0.nz * 0.2],
    ];
    const h1 = [
      [s1.x - s1.bx * (hw1 + 0.35) - s1.nx * 0.2, s1.y - s1.by * (hw1 + 0.35) - s1.ny * 0.2, s1.z - s1.bz * (hw1 + 0.35) - s1.nz * 0.2],
      [s1.x - s1.bx * (hw1 * belly) - s1.nx * drop, s1.y - s1.by * (hw1 * belly) - s1.ny * drop, s1.z - s1.bz * (hw1 * belly) - s1.nz * drop],
      [s1.x + s1.bx * (hw1 * belly) - s1.nx * drop, s1.y + s1.by * (hw1 * belly) - s1.ny * drop, s1.z + s1.bz * (hw1 * belly) - s1.nz * drop],
      [s1.x + s1.bx * (hw1 + 0.35) - s1.nx * 0.2, s1.y + s1.by * (hw1 + 0.35) - s1.ny * 0.2, s1.z + s1.bz * (hw1 + 0.35) - s1.nz * 0.2],
    ];
    const hn0 = [
      [-s0.bx * 0.6 - s0.nx * 0.8, -s0.by * 0.6 - s0.ny * 0.8, -s0.bz * 0.6 - s0.nz * 0.8],
      [-s0.nx, -s0.ny, -s0.nz],
      [-s0.nx, -s0.ny, -s0.nz],
      [s0.bx * 0.6 - s0.nx * 0.8, s0.by * 0.6 - s0.ny * 0.8, s0.bz * 0.6 - s0.nz * 0.8],
    ];
    for (let k = 0; k < 4; k++) {
      hullPos.push(...h0[k]);
      hullNorm.push(...hn0[k]);
    }
    for (let k = 0; k < 4; k++) {
      hullPos.push(...h1[k]);
      hullNorm.push(...hn0[k]);
    }
    pushQuad(hullIdx, hb + 1, hb + 0, hb + 5, hb + 4);
    pushQuad(hullIdx, hb + 2, hb + 1, hb + 6, hb + 5);
    pushQuad(hullIdx, hb + 3, hb + 2, hb + 7, hb + 6);

    // Guardrails or open-edge markers
    const hasRails = s0.rails !== false && s1.rails !== false;
    if (hasRails) {
      const rh = 0.95;
      const rw = 0.35;
      const stripeAlt = Math.floor(i / 4) % 2 === 0;
      const topCol = stripeAlt ? cRailGlow : cRailGlow2;

      for (const side of [-1, 1]) {
        const rb = railPos.length / 3;
        const e0 = side * hw0;
        const e1 = side * hw1;
        const o0 = side * (hw0 + rw);
        const o1 = side * (hw1 + rw);

        // Inner bottom, inner top, outer top
        const vList = [
          [s0.x + s0.bx * e0, s0.y + s0.by * e0, s0.z + s0.bz * e0, -side * s0.bx, -side * s0.by, -side * s0.bz, cRailBase],
          [s0.x + s0.bx * e0 + s0.nx * rh, s0.y + s0.by * e0 + s0.ny * rh, s0.z + s0.bz * e0 + s0.nz * rh, s0.nx, s0.ny, s0.nz, topCol],
          [s0.x + s0.bx * o0 + s0.nx * rh, s0.y + s0.by * o0 + s0.ny * rh, s0.z + s0.bz * o0 + s0.nz * rh, side * s0.bx, side * s0.by, side * s0.bz, topCol],
          [s0.x + s0.bx * o0, s0.y + s0.by * o0, s0.z + s0.bz * o0, side * s0.bx, side * s0.by, side * s0.bz, cRailBase],

          [s1.x + s1.bx * e1, s1.y + s1.by * e1, s1.z + s1.bz * e1, -side * s1.bx, -side * s1.by, -side * s1.bz, cRailBase],
          [s1.x + s1.bx * e1 + s1.nx * rh, s1.y + s1.by * e1 + s1.ny * rh, s1.z + s1.bz * e1 + s1.nz * rh, s1.nx, s1.ny, s1.nz, topCol],
          [s1.x + s1.bx * o1 + s1.nx * rh, s1.y + s1.by * o1 + s1.ny * rh, s1.z + s1.bz * o1 + s1.nz * rh, side * s1.bx, side * s1.by, side * s1.bz, topCol],
          [s1.x + s1.bx * o1, s1.y + s1.by * o1, s1.z + s1.bz * o1, side * s1.bx, side * s1.by, side * s1.bz, cRailBase],
        ];
        for (const [px, py, pz, nx, ny, nz, col] of vList) {
          railPos.push(px, py, pz);
          railNorm.push(nx, ny, nz);
          railColor.push(col.r, col.g, col.b);
        }
        if (side < 0) {
          pushQuad(railIdx, rb + 1, rb + 0, rb + 5, rb + 4);
          pushQuad(railIdx, rb + 2, rb + 1, rb + 6, rb + 5);
          pushQuad(railIdx, rb + 3, rb + 2, rb + 7, rb + 6);
        } else {
          pushQuad(railIdx, rb + 0, rb + 1, rb + 4, rb + 5);
          pushQuad(railIdx, rb + 1, rb + 2, rb + 5, rb + 6);
          pushQuad(railIdx, rb + 2, rb + 3, rb + 6, rb + 7);
        }
      }
    } else if (i % 3 === 0) {
      // Crisp glowing open-edge beacon strips when rails === false
      const cEdge = (i % 6 === 0) ? cRailGlow : cRailGlow2;
      for (const side of [-1, 1]) {
        const eb = openEdgePos.length / 3;
        const inner = side * (hw0 - 0.55);
        const outer = side * (hw0 + 0.12);
        openEdgePos.push(
          s0.x + s0.bx * inner + s0.nx * 0.05, s0.y + s0.by * inner + s0.ny * 0.05, s0.z + s0.bz * inner + s0.nz * 0.05,
          s0.x + s0.bx * outer + s0.nx * 0.05, s0.y + s0.by * outer + s0.ny * 0.05, s0.z + s0.bz * outer + s0.nz * 0.05,
          s1.x + s1.bx * inner + s1.nx * 0.05, s1.y + s1.by * inner + s1.ny * 0.05, s1.z + s1.bz * inner + s1.nz * 0.05,
          s1.x + s1.bx * outer + s1.nx * 0.05, s1.y + s1.by * outer + s1.ny * 0.05, s1.z + s1.bz * outer + s1.nz * 0.05
        );
        for (let k = 0; k < 4; k++) openEdgeColor.push(cEdge.r, cEdge.g, cEdge.b);
        if (side < 0) pushQuad(openEdgeIdx, eb, eb + 1, eb + 2, eb + 3);
        else pushQuad(openEdgeIdx, eb + 1, eb, eb + 3, eb + 2);
      }
    }
  }

  // Build Road Deck Geometry & Custom GLSL Material
  const deckGeo = new THREE.BufferGeometry();
  deckGeo.setAttribute('position', new THREE.Float32BufferAttribute(deckPos, 3));
  deckGeo.setAttribute('normal', new THREE.Float32BufferAttribute(deckNorm, 3));
  deckGeo.setAttribute('uv', new THREE.Float32BufferAttribute(deckUv, 2));
  deckGeo.setAttribute('aPit', new THREE.Float32BufferAttribute(deckPit, 1));
  deckGeo.setAttribute('aCurv', new THREE.Float32BufferAttribute(deckCurv, 1));
  deckGeo.setAttribute('aRamp', new THREE.Float32BufferAttribute(deckRamp, 1));
  deckGeo.setIndex(deckIdx);

  const pbr = getSharedPBR();
  const trackMode = trackId === 'space' ? 2 : trackId === 'planet' ? 1 : 0;
  const roadMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: uniforms.uTime,
      uLength: { value: length },
      uMode: { value: trackMode },
      uFogColor: uniforms.uFogColor,
      uFogDensity: uniforms.uFogDensity,
      uCarPos: uniforms.uCarPos,
      uCarColor: uniforms.uCarColor,
    },
    vertexShader: /* glsl */ `
      attribute float aPit;
      attribute float aCurv;
      attribute float aRamp;
      varying vec2 vUv;
      varying float vPit;
      varying float vCurv;
      varying float vRamp;
      varying vec3 vNorm;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vDepth;
      void main() {
        vUv = uv;
        vPit = aPit;
        vCurv = aCurv;
        vRamp = aRamp;
        vNorm = normalize(normalMatrix * normal);
        vec4 wPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = wPos.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        vec4 mvPos = viewMatrix * wPos;
        vDepth = -mvPos.z;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uLength;
      uniform float uMode;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uCarPos;
      uniform vec3 uCarColor;
      varying vec2 vUv;
      varying float vPit;
      varying float vCurv;
      varying float vRamp;
      varying vec3 vNorm;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vDepth;

      vec3 hsv2rgb(vec3 c) {
        vec4 K = vec4(1.0, 2.0/3.0, 1.0/3.0, 3.0);
        vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
        return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
      }

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      void main() {
        float u = vUv.x; // 0..1 across width
        float s = vUv.y; // meters along track
        float edge = min(u, 1.0 - u);

        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 N = normalize(vWorldNorm);
        float NdotV = max(0.02, dot(N, V));
        float fresnel = pow(1.0 - NdotV, 3.2);

        vec3 baseCol;
        vec3 lineCol;
        vec3 warnCol;
        float wetness = 0.0;

        if (uMode > 1.5) {
          // Rainbow Orbital: iridescent holographic prism + metallic hex-glass reflection
          float hue = fract(u * 0.85 + s * 0.0085 - uTime * 0.14);
          vec3 rainbow = hsv2rgb(vec3(hue, 0.88, 0.96));
          float shimmer = 0.86 + 0.14 * sin(s * 0.35 - uTime * 4.0 + u * 6.283);
          float grid = smoothstep(0.06, 0.0, abs(fract(u * 12.0) - 0.5)) + smoothstep(0.06, 0.0, abs(fract(s * 0.35) - 0.5));
          baseCol = mix(vec3(0.06, 0.08, 0.22), rainbow * shimmer, 0.72);
          baseCol += vec3(0.35, 0.65, 1.0) * clamp(grid, 0.0, 1.0) * 0.14;
          lineCol = vec3(0.95, 0.99, 1.0);
          warnCol = vec3(1.0, 0.92, 0.25);
          wetness = 0.65;
        } else if (uMode > 0.5) {
          // Crimson Mesa: armored metallic-basalt canyon highway with fine desert grit & sun glint
          float panel = step(0.93, fract(s * 0.14)) * 0.14;
          float grit = vnoise(vec2(u * 42.0, s * 1.8)) * 0.06;
          baseCol = vec3(0.15, 0.09, 0.09) + vec3(0.11, 0.06, 0.04) * panel + vec3(grit * 0.9, grit * 0.45, grit * 0.3);
          lineCol = vec3(1.0, 0.74, 0.24);
          warnCol = vec3(1.0, 0.26, 0.20);
          wetness = 0.25;
        } else {
          // Neon Metropolis: rain-slicked wet cyberpunk asphalt with puddles & neon mirror reflections!
          float tile = step(0.94, fract(s * 0.18)) * 0.09;
          float grain = vnoise(vec2(u * 65.0, s * 3.2)) * 0.045;
          float puddleN = vnoise(vec2(u * 5.5, s * 0.075)) * 0.65 + vnoise(vec2(u * 13.0, s * 0.21)) * 0.35;
          wetness = smoothstep(0.32, 0.68, puddleN);
          // Subtle animated raindrop ripple shimmer inside puddles
          vec2 ripCell = vec2(u * 26.0, s * 1.1);
          float ripPhase = fract(uTime * 2.6 + hash21(floor(ripCell)));
          float ripDist = length(fract(ripCell) - 0.5);
          float ripple = smoothstep(0.06, 0.0, abs(ripDist - ripPhase * 0.45)) * (1.0 - ripPhase) * wetness;

          baseCol = vec3(0.042, 0.056, 0.115) + vec3(0.035, 0.07, 0.13) * tile + vec3(grain * 0.5, grain * 0.65, grain);
          // Darken wet puddles slightly then add sharp cyberpunk neon reflections
          baseCol *= mix(1.0, 0.68, wetness);
          float reflBand1 = pow(max(0.0, sin(s * 0.09 + u * 7.5 + sin(s * 0.03) * 2.0)), 6.0);
          float reflBand2 = pow(max(0.0, cos(s * 0.12 - u * 9.0 + 1.2)), 6.0);
          vec3 neonRefl = vec3(0.0, 0.92, 1.0) * reflBand1 * 0.65 + vec3(1.0, 0.22, 0.68) * reflBand2 * 0.62;
          // Edge-neon mirror bounce onto wet asphalt
          float edgeRefl = smoothstep(0.28, 0.02, edge) * (0.35 + 0.65 * wetness);
          vec3 edgeNeon = mix(vec3(0.0, 0.95, 1.0), vec3(1.0, 0.24, 0.68), step(0.5, u));
          baseCol += (neonRefl * (0.28 + 0.72 * fresnel) * (0.35 + 0.85 * wetness));
          baseCol += edgeNeon * edgeRefl * (0.24 + 0.45 * fresnel);
          baseCol += vec3(0.45, 0.88, 1.0) * ripple * 0.24;

          lineCol = vec3(0.0, 0.95, 1.0);
          warnCol = vec3(1.0, 0.24, 0.68);
        }

        // Crisp lane dividers at 0.25, 0.75 & directional centerline chevrons
        float lane = smoothstep(0.014, 0.004, abs(u - 0.25)) + smoothstep(0.014, 0.004, abs(u - 0.75));
        baseCol = mix(baseCol, lineCol * 0.68, clamp(lane, 0.0, 1.0) * 0.72);

        // Centerline speed dashes (chevron-angled forward)
        float centerDist = abs(u - 0.5);
        float chevS = fract((s + centerDist * 14.0) * 0.12);
        float centerDash = smoothstep(0.028, 0.008, centerDist) * step(0.42, chevS);
        baseCol = mix(baseCol, lineCol * 1.15, centerDash * 0.88);

        // Crisp bright outer edge strips for high-speed corner visibility
        float outerStripe = smoothstep(0.048, 0.022, edge);
        float curbPat = step(0.5, fract(s * 0.22));
        float sharpTurn = smoothstep(0.012, 0.032, abs(vCurv));
        vec3 edgeCol = mix(lineCol, mix(warnCol, vec3(1.0, 0.95, 0.3), curbPat), sharpTurn * 0.85);
        baseCol = mix(baseCol, edgeCol * 1.15, outerStripe * 0.94);

        // Pit recharge energy zone
        if (vPit > 0.05) {
          float pitPulse = 0.55 + 0.45 * sin(s * 0.6 - uTime * 9.0);
          float pitStrip = smoothstep(0.32, 0.04, abs(u - 0.16)) + smoothstep(0.32, 0.04, abs(u - 0.84));
          vec3 pitCol = vec3(0.05, 1.0, 0.78);
          baseCol = mix(baseCol, pitCol * (0.9 + 0.45 * pitPulse), clamp(pitStrip, 0.0, 1.0) * 0.82 * vPit);
        }

        // Jump ramp chevrons (pointing forward)
        if (vRamp > 0.02) {
          float rChev = step(0.45, fract((s + abs(u - 0.5) * 20.0) * 0.28 - uTime * 2.5));
          baseCol = mix(baseCol, vec3(1.0, 0.65, 0.15), rChev * 0.80 * clamp(vRamp * 3.0, 0.0, 1.0));
        }

        // Start / finish checkered threshold line near s = 0 (wet reflective checkered chrome)
        float dStart = min(s, uLength - s);
        if (dStart < 4.5) {
          float check = mod(floor(u * 16.0) + floor(dStart * 1.1), 2.0);
          vec3 chkCol = mix(vec3(0.06, 0.08, 0.16), vec3(0.96, 0.98, 1.0), check);
          baseCol = mix(baseCol, chkCol, 0.82);
        }

        // Realistic directional + grazing PBR specular sheen + dynamic hover-car plasma/headlight pool
        vec3 L = normalize(vec3(0.35, 0.85, 0.42));
        vec3 H = normalize(L + V);
        float spec = pow(max(0.0, dot(N, H)), mix(24.0, 96.0, wetness));
        vec3 specCol = uMode > 0.5 && uMode < 1.5 ? vec3(1.0, 0.82, 0.55) : vec3(0.65, 0.92, 1.0);
        baseCol += specCol * spec * (0.18 + 0.62 * wetness);

        // Dynamic hero hover-car underglow & headlight reflection on track
        float carDist = length(vWorldPos - uCarPos);
        float carPool = exp(-carDist * carDist * 0.016);
        baseCol += uCarColor * carPool * (0.45 + 0.75 * wetness);

        // Subtle directional shading + atmospheric exponential fog
        float shade = 0.76 + 0.24 * max(0.0, vNorm.y);
        vec3 col = baseCol * shade;
        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vDepth * vDepth);
        col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const deckMesh = new THREE.Mesh(deckGeo, roadMat);
  deckMesh.receiveShadow = true;
  group.add(deckMesh);
  disposables.push(deckGeo, roadMat);

  // Under-deck chassis mesh
  const hullGeo = new THREE.BufferGeometry();
  hullGeo.setAttribute('position', new THREE.Float32BufferAttribute(hullPos, 3));
  hullGeo.setAttribute('normal', new THREE.Float32BufferAttribute(hullNorm, 3));
  hullGeo.setIndex(hullIdx);
  const hullMat = new THREE.MeshPhysicalMaterial({
    color: trackId === 'planet' ? '#3a221d' : '#182034',
    roughness: 0.28,
    metalness: 0.86,
    clearcoat: 0.8,
    envMapIntensity: 1.8,
    emissive: trackId === 'space' ? '#1c154a' : '#080c1a',
    emissiveIntensity: 0.45,
  });
  const hullMesh = new THREE.Mesh(hullGeo, hullMat);
  group.add(hullMesh);
  disposables.push(hullGeo, hullMat);

  // Guardrails mesh — shiny metallic chrome barriers with neon top glow
  if (railPos.length > 0) {
    const railGeo = new THREE.BufferGeometry();
    railGeo.setAttribute('position', new THREE.Float32BufferAttribute(railPos, 3));
    railGeo.setAttribute('normal', new THREE.Float32BufferAttribute(railNorm, 3));
    railGeo.setAttribute('color', new THREE.Float32BufferAttribute(railColor, 3));
    railGeo.setIndex(railIdx);
    const railMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.14,
      metalness: 0.88,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 2.1,
      emissive: trackId === 'city' ? '#0e2846' : trackId === 'planet' ? '#421a0e' : '#261e58',
      emissiveIntensity: 0.65,
    });
    const railMesh = new THREE.Mesh(railGeo, railMat);
    group.add(railMesh);
    disposables.push(railGeo, railMat);
  }

  // Open-edge beacons mesh
  if (openEdgePos.length > 0) {
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(openEdgePos, 3));
    edgeGeo.setAttribute('color', new THREE.Float32BufferAttribute(openEdgeColor, 3));
    edgeGeo.setIndex(openEdgeIdx);
    const edgeMat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
    const edgeMesh = new THREE.Mesh(edgeGeo, edgeMat);
    group.add(edgeMesh);
    disposables.push(edgeGeo, edgeMat);
  }

  // Jump lip warning bars
  if (lipPos.length > 0) {
    const lipGeo = new THREE.BufferGeometry();
    lipGeo.setAttribute('position', new THREE.Float32BufferAttribute(lipPos, 3));
    const lipMat = new THREE.MeshBasicMaterial({ color: '#ffaa22', side: THREE.DoubleSide });
    group.add(new THREE.Mesh(lipGeo, lipMat));
    disposables.push(lipGeo, lipMat);
  }

  // --- Boost Pads (animated glowing chevron zippers) ---
  if (trackData.boostPads?.length) {
    const padGeo = new THREE.PlaneGeometry(1, 1, 1, 1);
    padGeo.rotateX(-Math.PI / 2);
    const padMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: { uTime: uniforms.uTime },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          // Pad forward is -Z -> uv.y goes 0..1 from back to front; +x sweeps wings back
          float x = abs(vUv.x - 0.5) * 2.0;
          float phase = fract(vUv.y * 3.0 - uTime * 3.4 + x * 0.9);
          float chev = smoothstep(0.18, 0.36, phase) * smoothstep(0.86, 0.62, phase);
          float border = smoothstep(0.95, 0.85, x);
          vec3 col = mix(vec3(0.0, 0.92, 1.0), vec3(1.0, 0.35, 0.72), vUv.y);
          col = mix(col, vec3(1.0, 0.95, 0.45), chev);
          float alpha = (0.28 + chev * 0.72) * border;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const mBasis = new THREE.Matrix4();
    for (const pad of trackData.boostPads) {
      const f = trackData.sampleAt(pad.s);
      const mesh = new THREE.Mesh(padGeo, padMat);
      const pw = pad.width || 4.2;
      const pl = pad.len || 11.0;
      mBasis.set(
        f.bx, f.nx, -f.tx, 0,
        f.by, f.ny, -f.ty, 0,
        f.bz, f.nz, -f.tz, 0,
        0, 0, 0, 1
      );
      mesh.quaternion.setFromRotationMatrix(mBasis);
      mesh.position.set(
        f.x + f.bx * (pad.d || 0) + f.nx * 0.08,
        f.y + f.by * (pad.d || 0) + f.ny * 0.08,
        f.z + f.bz * (pad.d || 0) + f.nz * 0.08
      );
      mesh.scale.set(pw, 1, pl);
      group.add(mesh);
    }
    disposables.push(padGeo, padMat);
  }

  // --- Start / Finish Gantry at s = 0 ---
  {
    const f0 = samples[0];
    const gantry = new THREE.Group();
    const mBasis = new THREE.Matrix4().set(
      f0.bx, f0.nx, -f0.tx, 0,
      f0.by, f0.ny, -f0.ty, 0,
      f0.bz, f0.nz, -f0.tz, 0,
      0, 0, 0, 1
    );
    gantry.quaternion.setFromRotationMatrix(mBasis);
    gantry.position.set(f0.x, f0.y, f0.z);

    const span = (f0.width || 20) + 2.4;
    const h = 9.5;
    const pCol = trackId === 'planet' ? '#ff9438' : trackId === 'space' ? '#c880ff' : '#00e5ff';
    const pillarMat = new THREE.MeshPhysicalMaterial({
      color: '#202a44',
      metalness: 0.92,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      bumpMap: pbr.hullBump,
      bumpScale: 0.02,
      roughnessMap: pbr.hullRoughness,
      envMapIntensity: 2.0,
    });
    const trimMat = new THREE.MeshBasicMaterial({ color: pCol });
    const pillarGeo = new THREE.BoxGeometry(1.1, h, 1.4);
    const beamGeo = new THREE.BoxGeometry(span + 1.8, 1.1, 1.6);

    for (const s of [-1, 1]) {
      const p = new THREE.Mesh(pillarGeo, pillarMat);
      p.position.set(s * (span * 0.5), h * 0.5, 0);
      gantry.add(p);

      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.24, h - 0.8, 1.52), trimMat);
      strip.position.set(s * (span * 0.5 - s * 0.48), h * 0.5, 0);
      gantry.add(strip);
      disposables.push(strip.geometry);
    }

    const beam = new THREE.Mesh(beamGeo, pillarMat);
    beam.position.set(0, h, 0);
    gantry.add(beam);

    const bannerTex = createBannerTexture(
      'BEAN ZERO',
      trackId === 'planet' ? '#ff9e3d' : '#00e5ff',
      trackId === 'planet' ? '#ffe066' : '#ff4fa3'
    );
    const bannerMat = new THREE.MeshBasicMaterial({ map: bannerTex, side: THREE.DoubleSide });
    const bannerGeo = new THREE.PlaneGeometry(span * 0.74, 2.3);
    const bannerF = new THREE.Mesh(bannerGeo, bannerMat);
    bannerF.position.set(0, h - 0.65, 0.86);
    const bannerB = new THREE.Mesh(bannerGeo, bannerMat);
    bannerB.position.set(0, h - 0.65, -0.86);
    bannerB.rotation.y = Math.PI;
    gantry.add(bannerF, bannerB);

    group.add(gantry);
    disposables.push(pillarGeo, beamGeo, pillarMat, trimMat, bannerTex, bannerMat, bannerGeo);
  }

  return group;
}

/**
 * Helper: checks minimum 3D distance from point (x,y,z) to downsampled track points.
 */
function createTrackClearanceChecker(samples, step = 12) {
  const pts = [];
  for (let i = 0; i < samples.length; i += step) {
    pts.push(samples[i]);
  }
  return (x, y, z, extraMargin = 16) => {
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const dx = x - p.x;
      const dy = y - p.y;
      const dz = z - p.z;
      const minR = (p.width || 20) * 0.5 + extraMargin;
      if (dx * dx + dz * dz < minR * minR && Math.abs(dy) < 55) return false;
    }
    return true;
  };
}

function buildSkyDome(topHex, midHex, botHex, starMode = false, disposables) {
  const geo = new THREE.SphereGeometry(2600, 32, 20);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uTop: { value: new THREE.Color(topHex) },
      uMid: { value: new THREE.Color(midHex) },
      uBot: { value: new THREE.Color(botHex) },
      uSpace: { value: starMode ? 1.0 : 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uBot;
      uniform float uSpace;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(uBot, uMid, smoothstep(0.15, 0.52, h));
        col = mix(col, uTop, smoothstep(0.52, 0.92, h));
        if (uSpace > 0.5) {
          float neb = sin(vDir.x * 4.5 + vDir.z * 3.1) * cos(vDir.y * 5.2 - vDir.x * 2.4);
          col += vec3(0.14, 0.04, 0.24) * smoothstep(0.1, 0.85, neb * 0.5 + 0.5);
          float neb2 = sin(vDir.z * 6.0 - vDir.y * 4.0);
          col += vec3(0.02, 0.16, 0.22) * smoothstep(0.35, 0.95, neb2 * 0.5 + 0.5);
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  disposables.push(geo, mat);
  return mesh;
}

/**
 * Builds complete 3D environment for 'city', 'planet', or 'space'.
 */
export function buildEnvironment(scene, trackData, tier = 2) {
  const tierCfg = TIERS[Math.max(0, Math.min(TIERS.length - 1, tier | 0))] || TIERS[2];
  const id = trackData?.id || 'city';
  const samples = trackData.samples;
  const disposables = [];
  const group = new THREE.Group();
  group.name = `Env_${id}`;

  // Track bounding stats
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < samples.length; i += 4) {
    const p = samples[i];
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
    if (p.z < minZ) minZ = p.z;
    if (p.z > maxZ) maxZ = p.z;
  }
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;
  const cz = (minZ + maxZ) * 0.5;
  const spanR = Math.max(220, Math.hypot(maxX - minX, maxZ - minZ) * 0.55);

  const fogColor = id === 'planet' ? '#4f1e28' : id === 'space' ? '#06071c' : '#0a0822';
  const fogDensity = id === 'space' ? 0.00062 : id === 'planet' ? 0.00142 : 0.00168;
  scene.fog = new THREE.FogExp2(fogColor, fogDensity);
  scene.background = new THREE.Color(fogColor);

  const uniforms = {
    uTime: { value: 0 },
    uFogColor: { value: new THREE.Color(fogColor) },
    uFogDensity: { value: fogDensity },
    uCarPos: { value: new THREE.Vector3(0, 0, 0) },
    uCarColor: { value: new THREE.Color('#00f0ff') },
  };
  const pbr = getSharedPBR();

  // --- Lighting ---
  if (id === 'city') {
    const hemi = new THREE.HemisphereLight('#78b4ff', '#251042', 1.15);
    const key = new THREE.DirectionalLight('#d8f0ff', 1.9);
    key.position.set(cx + 120, maxY + 220, cz + 80);
    const rim = new THREE.DirectionalLight('#ff4fa3', 1.1);
    rim.position.set(cx - 160, maxY + 80, cz - 140);
    group.add(hemi, key, rim);
  } else if (id === 'planet') {
    const hemi = new THREE.HemisphereLight('#ffbe88', '#421a22', 1.2);
    const key = new THREE.DirectionalLight('#ffd38c', 2.4);
    key.position.set(cx + 260, maxY + 190, cz - 240);
    const rim = new THREE.DirectionalLight('#4ef5d6', 0.65);
    rim.position.set(cx - 160, maxY + 90, cz + 180);
    group.add(hemi, key, rim);
  } else {
    const hemi = new THREE.HemisphereLight('#94b8ff', '#251348', 1.25);
    const key = new THREE.DirectionalLight('#ffffff', 2.1);
    key.position.set(cx + 180, maxY + 240, cz + 120);
    const rim = new THREE.DirectionalLight('#00e5ff', 0.95);
    rim.position.set(cx - 200, maxY - 60, cz - 180);
    group.add(hemi, key, rim);
  }

  // --- Sky Dome ---
  let skyDome;
  if (id === 'city') {
    skyDome = buildSkyDome('#050414', '#160d3d', '#2b1354', false, disposables);
  } else if (id === 'planet') {
    skyDome = buildSkyDome('#1f0e28', '#7a2534', '#f28749', false, disposables);
  } else {
    skyDome = buildSkyDome('#030410', '#0a0b26', '#160e38', true, disposables);
  }
  skyDome.position.set(cx, cy, cz);
  group.add(skyDome);

  // --- Track Mesh ---
  group.add(buildTrackMeshes(trackData, id, uniforms, disposables));

  const isClear = createTrackClearanceChecker(samples, 10);
  const rng = seededRng(id === 'city' ? 101 : id === 'planet' ? 202 : 303);
  const updaters = [];

  // === ENVIRONMENT-SPECIFIC LANDMARKS ===
  if (id === 'city') {
    // 1. Cyber Floor Grid far beneath elevated highway
    const floorGeo = new THREE.PlaneGeometry(3600, 3600, 1, 1);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.ShaderMaterial({
      uniforms: { uFogColor: uniforms.uFogColor, uFogDensity: uniforms.uFogDensity },
      vertexShader: /* glsl */ `
        varying vec3 vW;
        varying float vDepth;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vW = w.xyz;
          vec4 mv = viewMatrix * w;
          vDepth = -mv.z;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uFogColor;
        uniform float uFogDensity;
        varying vec3 vW;
        varying float vDepth;
        void main() {
          vec2 g = abs(fract(vW.xz * 0.04) - 0.5);
          float line = smoothstep(0.04, 0.0, min(g.x, g.y));
          vec3 col = mix(vec3(0.03, 0.03, 0.09), vec3(0.0, 0.45, 0.72), line * 0.65);
          float fog = 1.0 - exp(-uFogDensity * uFogDensity * vDepth * vDepth);
          gl_FragColor = vec4(mix(col, uFogColor, clamp(fog, 0.0, 1.0)), 1.0);
        }
      `,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.set(cx, minY - 42, cz);
    group.add(floor);
    disposables.push(floorGeo, floorMat);

    // 2. Instanced Reflective Glass-and-Steel Neon Skyscrapers
    const winTex = createSkyWindowTexture();
    const bCount = tierCfg.buildingCount;
    const bGeo = new THREE.BoxGeometry(1, 1, 1);
    const bMat = new THREE.MeshPhysicalMaterial({
      color: '#192646',
      map: winTex,
      emissive: '#ffffff',
      emissiveMap: winTex,
      emissiveIntensity: 1.15,
      roughness: 0.16,
      metalness: 0.82,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.9,
    });
    const buildings = new THREE.InstancedMesh(bGeo, bMat, bCount);
    const beaconGeo = new THREE.BoxGeometry(1.04, 0.035, 1.04);
    const beaconMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const beacons = new THREE.InstancedMesh(beaconGeo, beaconMat, bCount);

    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    const floorY = minY - 42;
    let placed = 0;
    let attempts = 0;
    while (placed < bCount && attempts < bCount * 14) {
      attempts++;
      const angle = rng() * Math.PI * 2;
      const rad = (0.18 + rng() * 1.35) * spanR;
      const px = cx + Math.cos(angle) * rad;
      const pz = cz + Math.sin(angle) * rad;
      const w = 18 + rng() * 34;
      const d = 18 + rng() * 34;
      if (!isClear(px, minY, pz, Math.max(w, d) * 0.72 + 12)) continue;

      const h = 55 + rng() * 185;
      dummy.position.set(px, floorY + h * 0.5, pz);
      dummy.rotation.set(0, rng() * Math.PI * 0.5, 0);
      dummy.scale.set(w, h, d);
      dummy.updateMatrix();
      buildings.setMatrixAt(placed, dummy.matrix);

      // Rooftop neon trim crown
      dummy.position.set(px, floorY + h + 0.8, pz);
      dummy.scale.set(w * 0.98, 2.2, d * 0.98);
      dummy.updateMatrix();
      beacons.setMatrixAt(placed, dummy.matrix);
      col.set(placed % 3 === 0 ? '#00e5ff' : placed % 3 === 1 ? '#ff4fa3' : '#ffd23f');
      beacons.setColorAt(placed, col);

      placed++;
    }
    buildings.count = placed;
    beacons.count = placed;
    buildings.instanceMatrix.needsUpdate = true;
    beacons.instanceMatrix.needsUpdate = true;
    if (beacons.instanceColor) beacons.instanceColor.needsUpdate = true;
    group.add(buildings, beacons);
    disposables.push(winTex, bGeo, bMat, beaconGeo, beaconMat);

    // 3. Holographic Highway Arches spanning the track
    const archGeo = new THREE.TorusGeometry(13.5, 0.42, 8, 28, Math.PI);
    const archMatC = new THREE.MeshBasicMaterial({ color: '#00e5ff', transparent: true, opacity: 0.78 });
    const archMatM = new THREE.MeshBasicMaterial({ color: '#ff4fa3', transparent: true, opacity: 0.78 });
    const mBasis = new THREE.Matrix4();
    const archStep = Math.floor(samples.length / 10);
    for (let i = archStep; i < samples.length - 40; i += archStep) {
      const f = samples[i];
      if (f.gap) continue;
      const arch = new THREE.Mesh(archGeo, (i / archStep) % 2 === 0 ? archMatC : archMatM);
      mBasis.set(
        f.bx, f.nx, -f.tx, 0,
        f.by, f.ny, -f.ty, 0,
        f.bz, f.nz, -f.tz, 0,
        0, 0, 0, 1
      );
      arch.quaternion.setFromRotationMatrix(mBasis);
      arch.position.set(f.x, f.y, f.z);
      const sc = (f.width || 20) / 22;
      arch.scale.set(sc, sc * 0.9, sc);
      group.add(arch);
    }
    disposables.push(archGeo, archMatC, archMatM);

    // 4. Sweeping Volumetric Cyberpunk Rooftop Searchlights slicing through the neon fog
    const searchGeo = new THREE.ConeGeometry(16, 260, 14, 1, true);
    searchGeo.translate(0, 130, 0);
    const searchMatC = new THREE.MeshBasicMaterial({
      color: '#00e5ff',
      transparent: true,
      opacity: 0.075,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const searchMatM = new THREE.MeshBasicMaterial({
      color: '#ff2fa6',
      transparent: true,
      opacity: 0.075,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const searchBeams = [];
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.3;
      const rad = spanR * (0.65 + (i % 3) * 0.25);
      const beam = new THREE.Mesh(searchGeo, i % 2 === 0 ? searchMatC : searchMatM);
      beam.position.set(cx + Math.cos(a) * rad, minY - 10, cz + Math.sin(a) * rad);
      beam.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.28;
      group.add(beam);
      searchBeams.push({ mesh: beam, baseA: a, phase: i * 1.17 });
    }
    disposables.push(searchGeo, searchMatC, searchMatM);

    // 5. Flying Sky-Traffic Light Streaks
    const trafN = 64;
    const trafGeo = new THREE.BoxGeometry(0.65, 0.45, 7.5);
    const trafMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const trafMesh = new THREE.InstancedMesh(trafGeo, trafMat, trafN);
    const trafData = [];
    for (let i = 0; i < trafN; i++) {
      const r = 110 + rng() * spanR * 1.1;
      const y = maxY + 18 + rng() * 95;
      const speed = (0.18 + rng() * 0.32) * (i % 2 ? 1 : -1);
      const phase = rng() * Math.PI * 2;
      trafData.push({ r, y, speed, phase });
      col.set(i % 2 === 0 ? '#00f2ff' : '#ff4fa3');
      trafMesh.setColorAt(i, col);
    }
    if (trafMesh.instanceColor) trafMesh.instanceColor.needsUpdate = true;
    group.add(trafMesh);
    disposables.push(trafGeo, trafMat);
    updaters.push((t) => {
      for (let i = 0; i < searchBeams.length; i++) {
        const sb = searchBeams[i];
        sb.mesh.rotation.x = Math.sin(t * 0.38 + sb.phase) * 0.32;
        sb.mesh.rotation.z = Math.cos(t * 0.29 + sb.phase) * 0.32;
      }
      for (let i = 0; i < trafN; i++) {
        const td = trafData[i];
        const a = td.phase + t * td.speed;
        dummy.position.set(cx + Math.cos(a) * td.r, td.y, cz + Math.sin(a) * td.r);
        dummy.rotation.set(0, -a + (td.speed > 0 ? 0 : Math.PI), 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        trafMesh.setMatrixAt(i, dummy.matrix);
      }
      trafMesh.instanceMatrix.needsUpdate = true;
    });
  } else if (id === 'planet') {
    // 1. Twin Suns + Colossal Ringed Gas Giant in sky
    const sun1Geo = new THREE.SphereGeometry(75, 24, 18);
    const sun1Mat = new THREE.MeshBasicMaterial({ color: '#ffe599', fog: false });
    const sun1 = new THREE.Mesh(sun1Geo, sun1Mat);
    sun1.position.set(cx + 950, maxY + 420, cz - 1250);

    const sun2Geo = new THREE.SphereGeometry(34, 18, 14);
    const sun2Mat = new THREE.MeshBasicMaterial({ color: '#ff709a', fog: false });
    const sun2 = new THREE.Mesh(sun2Geo, sun2Mat);
    sun2.position.set(cx + 760, maxY + 340, cz - 1320);

    const gasTex = createPlanetSurfaceTexture('gas');
    const gasGeo = new THREE.SphereGeometry(340, 36, 26);
    const gasMat = new THREE.MeshStandardMaterial({
      map: gasTex,
      roughness: 0.85,
      metalness: 0.05,
      emissive: '#38161a',
      emissiveIntensity: 0.45,
      fog: false,
    });
    const gasPlanet = new THREE.Mesh(gasGeo, gasMat);
    gasPlanet.position.set(cx - 880, maxY + 480, cz - 1100);

    const ringGeo = new THREE.RingGeometry(420, 680, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#ffbe8a',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.58,
      fog: false,
    });
    const gasRings = new THREE.Mesh(ringGeo, ringMat);
    gasRings.rotation.set(Math.PI * 0.38, 0.25, -0.35);
    gasPlanet.add(gasRings);

    group.add(sun1, sun2, gasPlanet);
    disposables.push(sun1Geo, sun1Mat, sun2Geo, sun2Mat, gasTex, gasGeo, gasMat, ringGeo, ringMat);

    // 2. Sculpted Canyon Floor Terrain
    const terrainGeo = new THREE.PlaneGeometry(3400, 3400, 72, 72);
    terrainGeo.rotateX(-Math.PI / 2);
    const posAttr = terrainGeo.attributes.position;
    const tCols = new Float32Array(posAttr.count * 3);
    const cLow = new THREE.Color('#4a1f1b');
    const cMid = new THREE.Color('#8f3e2b');
    const cHigh = new THREE.Color('#cc6f3f');
    const colTmp = new THREE.Color();
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i) + cx;
      const vz = posAttr.getZ(i) + cz;
      const radial = Math.hypot(vx - cx, vz - cz) / (spanR * 1.4);
      const ridge =
        Math.sin(vx * 0.008) * Math.cos(vz * 0.009) * 18 +
        Math.sin(vx * 0.022 + vz * 0.017) * 7 +
        Math.max(0, radial - 0.85) * 65;
      posAttr.setY(i, ridge);
      const t = Math.max(0, Math.min(1, (ridge + 14) / 55));
      colTmp.copy(cLow).lerp(t < 0.5 ? cMid : cHigh, t);
      tCols[i * 3] = colTmp.r;
      tCols[i * 3 + 1] = colTmp.g;
      tCols[i * 3 + 2] = colTmp.b;
    }
    terrainGeo.setAttribute('color', new THREE.BufferAttribute(tCols, 3));
    terrainGeo.computeVertexNormals();
    const terrainMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0.04 });
    const terrain = new THREE.Mesh(terrainGeo, terrainMat);
    terrain.position.set(cx, minY - 40, cz);
    group.add(terrain);
    disposables.push(terrainGeo, terrainMat);

    // 3. Instanced Stratified Terracotta Mesas & Rock Spires
    const rCount = tierCfg.rockCount;
    const mesaGeo = new THREE.CylinderGeometry(0.62, 1.0, 1.0, 7);
    const mesaMat = new THREE.MeshStandardMaterial({
      color: '#b55436',
      roughness: 0.86,
      metalness: 0.08,
      bumpMap: pbr.rockBump,
      bumpScale: 0.65,
      flatShading: true,
    });
    const mesas = new THREE.InstancedMesh(mesaGeo, mesaMat, rCount);
    const dummy = new THREE.Object3D();
    const cMesa = new THREE.Color();
    const floorY = minY - 42;
    let placed = 0;
    let attempts = 0;
    while (placed < rCount && attempts < rCount * 14) {
      attempts++;
      const angle = rng() * Math.PI * 2;
      const rad = (0.15 + rng() * 1.45) * spanR;
      const px = cx + Math.cos(angle) * rad;
      const pz = cz + Math.sin(angle) * rad;
      const radW = 14 + rng() * 28;
      if (!isClear(px, minY, pz, radW + 14)) continue;

      const h = 38 + rng() * 125;
      dummy.position.set(px, floorY + h * 0.45, pz);
      dummy.rotation.set((rng() - 0.5) * 0.08, rng() * Math.PI * 2, (rng() - 0.5) * 0.08);
      dummy.scale.set(radW, h, radW * (0.75 + rng() * 0.5));
      dummy.updateMatrix();
      mesas.setMatrixAt(placed, dummy.matrix);
      cMesa.set(placed % 3 === 0 ? '#a8472e' : placed % 3 === 1 ? '#cc663b' : '#853328');
      mesas.setColorAt(placed, cMesa);
      placed++;
    }
    mesas.count = placed;
    mesas.instanceMatrix.needsUpdate = true;
    if (mesas.instanceColor) mesas.instanceColor.needsUpdate = true;
    group.add(mesas);
    disposables.push(mesaGeo, mesaMat);

    // 4. Bioluminescent Cyan/Emerald Alien Flora Crystals near trackside
    const crysCount = Math.floor(rCount * 0.75);
    const crysGeo = new THREE.OctahedronGeometry(1, 0);
    const crysMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const crystals = new THREE.InstancedMesh(crysGeo, crysMat, crysCount);
    let cPlaced = 0;
    for (let i = 0; i < samples.length && cPlaced < crysCount; i += Math.max(8, Math.floor(samples.length / crysCount))) {
      const f = samples[i];
      if (f.gap) continue;
      const side = (cPlaced % 2 === 0 ? 1 : -1);
      const off = (f.width * 0.5 + 3.8 + rng() * 6);
      const px = f.x + f.bx * side * off;
      const py = f.y + f.by * side * off - 1.5;
      const pz = f.z + f.bz * side * off;
      dummy.position.set(px, py, pz);
      dummy.rotation.set((rng() - 0.5) * 0.4, rng() * Math.PI, (rng() - 0.5) * 0.4);
      const sc = 1.4 + rng() * 2.8;
      dummy.scale.set(sc * 0.55, sc * 1.9, sc * 0.55);
      dummy.updateMatrix();
      crystals.setMatrixAt(cPlaced, dummy.matrix);
      crystals.setColorAt(cPlaced, cMesa.set(cPlaced % 2 === 0 ? '#00f5d4' : '#4eff9f'));
      cPlaced++;
    }
    crystals.count = cPlaced;
    crystals.instanceMatrix.needsUpdate = true;
    if (crystals.instanceColor) crystals.instanceColor.needsUpdate = true;
    group.add(crystals);
    disposables.push(crysGeo, crysMat);

    // 5. Jump-Gap Chasm Plasma Beams
    const beamGeo = new THREE.CylinderGeometry(0.28, 0.28, 1, 8);
    const beamMat = new THREE.MeshBasicMaterial({ color: '#ffae38', transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending });
    for (let i = 0; i < samples.length; i++) {
      const j = (i + 1) % samples.length;
      if (samples[i].gap !== samples[j].gap) {
        const f = samples[i];
        const hw = (f.width || 20) * 0.52;
        for (const s of [-1, 1]) {
          const pylon = new THREE.Mesh(beamGeo, beamMat);
          pylon.position.set(f.x + f.bx * s * hw, f.y + f.by * s * hw + 5, f.z + f.bz * s * hw);
          pylon.scale.set(1, 22, 1);
          group.add(pylon);
        }
      }
    }
    disposables.push(beamGeo, beamMat);
  } else {
    // === RAINBOW ORBITAL (space) ===
    // 1. 2500+ Multi-Color Starfield
    const sCount = tierCfg.starCount;
    const sPos = new Float32Array(sCount * 3);
    const sCol = new Float32Array(sCount * 3);
    const starPalette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#9ee8ff'),
      new THREE.Color('#ffd99e'),
      new THREE.Color('#ff9ce6'),
      new THREE.Color('#b0a8ff'),
    ];
    for (let i = 0; i < sCount; i++) {
      const u = rng() * 2 - 1;
      const theta = rng() * Math.PI * 2;
      const r = 1400 + rng() * 900;
      const sq = Math.sqrt(1 - u * u);
      sPos[i * 3] = cx + r * sq * Math.cos(theta);
      sPos[i * 3 + 1] = cy + r * u;
      sPos[i * 3 + 2] = cz + r * sq * Math.sin(theta);
      const sc = starPalette[Math.floor(rng() * starPalette.length)];
      const bright = 0.65 + rng() * 0.35;
      sCol[i * 3] = sc.r * bright;
      sCol[i * 3 + 1] = sc.g * bright;
      sCol[i * 3 + 2] = sc.b * bright;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3));
    const starMat = new THREE.PointsMaterial({ size: 5.5, sizeAttenuation: true, vertexColors: true, fog: false });
    const stars = new THREE.Points(starGeo, starMat);
    stars.frustumCulled = false;
    group.add(stars);
    disposables.push(starGeo, starMat);

    // 2. Glowing Blue Atmospheric Planet curving below
    const earthTex = createPlanetSurfaceTexture('earth');
    const earthGeo = new THREE.SphereGeometry(560, 44, 32);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTex,
      roughness: 0.65,
      metalness: 0.08,
      emissive: '#0c2c66',
      emissiveIntensity: 0.45,
      fog: false,
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    earth.position.set(cx + 80, minY - 650, cz - 140);

    const atmoGeo = new THREE.SphereGeometry(578, 40, 28);
    const atmoMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      fog: false,
      vertexShader: /* glsl */ `
        varying vec3 vN;
        varying vec3 vV;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vN = normalize(mat3(modelMatrix) * normal);
          vV = normalize(cameraPosition - w.xyz);
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vN;
        varying vec3 vV;
        void main() {
          float rim = pow(clamp(1.0 + dot(vN, vV), 0.0, 1.0), 2.4);
          gl_FragColor = vec4(vec3(0.22, 0.72, 1.0) * rim * 1.4, rim * 0.85);
        }
      `,
    });
    const atmo = new THREE.Mesh(atmoGeo, atmoMat);
    earth.add(atmo);
    group.add(earth);
    disposables.push(earthTex, earthGeo, earthMat, atmoGeo, atmoMat);

    // 3. Colossal Rotating Orbital Ring Space Station
    const station = new THREE.Group();
    station.position.set(cx, cy + 48, cz);
    const stRingGeo = new THREE.TorusGeometry(spanR * 0.46, 12, 16, 64);
    const stMetalMat = new THREE.MeshPhysicalMaterial({
      color: '#dce8ff',
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      bumpMap: pbr.hullBump,
      bumpScale: 0.04,
      roughnessMap: pbr.hullRoughness,
      envMapIntensity: 2.2,
    });
    const stGlowMat = new THREE.MeshBasicMaterial({ color: '#00e5ff' });
    const stPinkMat = new THREE.MeshBasicMaterial({ color: '#ff4fa3' });
    const stSolarMat = new THREE.MeshStandardMaterial({ color: '#183c8c', metalness: 0.65, roughness: 0.22, emissive: '#0a1e4d', emissiveIntensity: 0.6 });

    const ringMesh = new THREE.Mesh(stRingGeo, stMetalMat);
    ringMesh.rotation.x = Math.PI * 0.42;
    station.add(ringMesh);

    const glowRingGeo = new THREE.TorusGeometry(spanR * 0.46, 2.8, 8, 64);
    const glowRing = new THREE.Mesh(glowRingGeo, stGlowMat);
    ringMesh.add(glowRing);

    // Radial spokes + central docking spire
    const spokeGeo = new THREE.BoxGeometry(spanR * 0.92, 5.5, 5.5);
    for (let k = 0; k < 3; k++) {
      const sp = new THREE.Mesh(spokeGeo, stMetalMat);
      sp.rotation.z = (k * Math.PI) / 3;
      ringMesh.add(sp);
    }
    const hubGeo = new THREE.CylinderGeometry(16, 22, 110, 14);
    const hub = new THREE.Mesh(hubGeo, stMetalMat);
    hub.rotation.x = Math.PI * 0.42;
    station.add(hub);

    // Giant rotating solar array wings
    const solarGroup = new THREE.Group();
    const wingGeo = new THREE.BoxGeometry(115, 2.2, 28);
    for (const s of [-1, 1]) {
      const wing = new THREE.Mesh(wingGeo, stSolarMat);
      wing.position.set(s * 76, 38, 0);
      solarGroup.add(wing);
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(3.2, 8, 6), stPinkMat);
      beacon.position.set(s * 134, 38, 0);
      solarGroup.add(beacon);
      disposables.push(beacon.geometry);
    }
    station.add(solarGroup);
    group.add(station);
    disposables.push(stRingGeo, glowRingGeo, spokeGeo, hubGeo, wingGeo, stMetalMat, stGlowMat, stPinkMat, stSolarMat);

    // 4. Prismatic Energy Boost Arches along Rainbow Orbital
    const archGeo = new THREE.TorusGeometry(13.5, 0.38, 8, 28);
    const archMat = new THREE.MeshBasicMaterial({ color: '#78f5ff', transparent: true, opacity: 0.7 });
    const mBasis = new THREE.Matrix4();
    const archStep = Math.floor(samples.length / 8);
    for (let i = archStep; i < samples.length - 40; i += archStep) {
      const f = samples[i];
      if (f.gap) continue;
      const arch = new THREE.Mesh(archGeo, archMat);
      mBasis.set(
        f.bx, f.nx, -f.tx, 0,
        f.by, f.ny, -f.ty, 0,
        f.bz, f.nz, -f.tz, 0,
        0, 0, 0, 1
      );
      arch.quaternion.setFromRotationMatrix(mBasis);
      arch.position.set(f.x, f.y, f.z);
      const sc = (f.width || 20) / 22;
      arch.scale.set(sc, sc * 0.85, sc);
      group.add(arch);
    }
    disposables.push(archGeo, archMat);

    updaters.push((t, dt) => {
      ringMesh.rotation.z += dt * 0.08;
      solarGroup.rotation.y += dt * 0.22;
      earth.rotation.y += dt * 0.008;
    });
  }

  scene.add(group);

  function update(t, dt, heroSnap) {
    uniforms.uTime.value = t;
    if (heroSnap) {
      uniforms.uCarPos.value.set(heroSnap.x || 0, heroSnap.y || 0, heroSnap.z || 0);
      if (heroSnap.padBoost) uniforms.uCarColor.value.set('#ffe055');
      else if (heroSnap.boosting) uniforms.uCarColor.value.set('#ff2fa6');
      else uniforms.uCarColor.value.set('#00f0ff');
    }
    for (let i = 0; i < updaters.length; i++) {
      updaters[i](t, dt);
    }
  }

  function dispose() {
    scene.remove(group);
    for (let i = 0; i < disposables.length; i++) {
      const d = disposables[i];
      if (d && typeof d.dispose === 'function') d.dispose();
    }
    disposables.length = 0;
  }

  function setSkyTexture(tex) {
    if (skyDome) {
      skyDome.visible = !tex;
    }
  }

  return { group, update, setSkyTexture, dispose };
}
