// Procedural PBR textures (albedo, roughness, metalness, bump/normal, smoke)
// and per-track Cyberpunk HDR-style PMREM environment reflection maps.

import * as THREE from 'three';

function seededRng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeTex(w, h, draw, { repeat = true, srgb = false, repeatX = 1, repeatY = 1 } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX, repeatY);
  }
  t.needsUpdate = true;
  return t;
}

let _cached = null;

/**
 * Returns lazily-created shared procedural PBR texture sets.
 * Safe to share across cars and environment (never disposed per-car).
 */
export function getSharedPBR() {
  if (_cached) return _cached;

  // 1. Brushed Titanium / Chrome Hull (panel seams + fine brushed grain + rivets)
  const hullRoughness = makeTex(256, 256, (g, w, h) => {
    const rng = seededRng(1337);
    g.fillStyle = '#2a2a2a'; // low roughness ~0.16 for shiny chrome/metal
    g.fillRect(0, 0, w, h);
    // Fine longitudinal brushed-metal streaks
    for (let y = 0; y < h; y += 2) {
      const v = Math.floor(28 + rng() * 32);
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(0, y, w, 1 + (rng() > 0.6 ? 1 : 0));
    }
    // Panel seam lines (slightly rougher dark grooves)
    g.strokeStyle = '#909090';
    g.lineWidth = 2;
    g.strokeRect(4, 4, w - 8, h - 8);
    g.beginPath();
    g.moveTo(0, h * 0.5);
    g.lineTo(w, h * 0.5);
    g.moveTo(w * 0.5, 0);
    g.lineTo(w * 0.5, h);
    g.stroke();
    // Subtle micro-wear near corners
    g.fillStyle = 'rgba(130,130,130,0.22)';
    for (let i = 0; i < 40; i++) {
      g.fillRect(rng() * w, rng() * h, 6 + rng() * 18, 1);
    }
  }, { repeat: true, srgb: false, repeatX: 2, repeatY: 2 });

  const hullBump = makeTex(256, 256, (g, w, h) => {
    const rng = seededRng(2029);
    g.fillStyle = '#808080';
    g.fillRect(0, 0, w, h);
    // Brushed grain
    for (let y = 0; y < h; y += 2) {
      const v = Math.floor(118 + rng() * 20);
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(0, y, w, 1);
    }
    // Recessed panel grooves
    g.strokeStyle = '#282828';
    g.lineWidth = 3;
    g.strokeRect(4, 4, w - 8, h - 8);
    g.beginPath();
    g.moveTo(0, h * 0.5);
    g.lineTo(w, h * 0.5);
    g.moveTo(w * 0.5, 0);
    g.lineTo(w * 0.5, h);
    g.stroke();
    // Raised bevel highlight along seams
    g.strokeStyle = '#bcbcbc';
    g.lineWidth = 1;
    g.strokeRect(7, 7, w - 14, h - 14);
    // Rivets
    g.fillStyle = '#d8d8d8';
    const rivets = [16, 64, 112, 144, 192, 240];
    for (const rx of rivets) {
      g.beginPath();
      g.arc(rx, 14, 2.2, 0, Math.PI * 2);
      g.arc(rx, h * 0.5 - 10, 2.2, 0, Math.PI * 2);
      g.arc(rx, h * 0.5 + 10, 2.2, 0, Math.PI * 2);
      g.arc(rx, h - 14, 2.2, 0, Math.PI * 2);
      g.fill();
    }
  }, { repeat: true, srgb: false, repeatX: 2, repeatY: 2 });

  // 2. Carbon-Fiber Hex/Twill Weave PBR (for dark chassis, intakes, aero strakes)
  const carbonMap = makeTex(128, 128, (g, w, h) => {
    g.fillStyle = '#141824';
    g.fillRect(0, 0, w, h);
    const cell = 8;
    for (let y = 0; y < h; y += cell) {
      for (let x = 0; x < w; x += cell) {
        const alt = ((x / cell + y / cell) & 1) === 0;
        g.fillStyle = alt ? '#232a3e' : '#10141f';
        g.fillRect(x, y, cell - 1, cell - 1);
        g.fillStyle = alt ? '#303a54' : '#192030';
        g.fillRect(x + 1, y + 1, cell - 3, 2);
      }
    }
  }, { repeat: true, srgb: true, repeatX: 4, repeatY: 4 });

  const carbonRoughness = makeTex(128, 128, (g, w, h) => {
    g.fillStyle = '#555555';
    g.fillRect(0, 0, w, h);
    const cell = 8;
    for (let y = 0; y < h; y += cell) {
      for (let x = 0; x < w; x += cell) {
        const alt = ((x / cell + y / cell) & 1) === 0;
        g.fillStyle = alt ? '#383838' : '#707070';
        g.fillRect(x, y, cell - 1, cell - 1);
      }
    }
  }, { repeat: true, srgb: false, repeatX: 4, repeatY: 4 });

  // 3. Stratified Canyon Rock Bump/Roughness (for Crimson Mesa)
  const rockBump = makeTex(256, 256, (g, w, h) => {
    const rng = seededRng(8842);
    g.fillStyle = '#808080';
    g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) {
      const v = Math.floor(75 + Math.sin(y * 0.14) * 35 + rng() * 35);
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(0, y, w, 3);
    }
    for (let i = 0; i < 160; i++) {
      const v = Math.floor(40 + rng() * 160);
      g.fillStyle = `rgba(${v},${v},${v},0.35)`;
      g.fillRect(rng() * w, rng() * h, 8 + rng() * 28, 2 + rng() * 5);
    }
  }, { repeat: true, srgb: false, repeatX: 3, repeatY: 3 });

  // 4. Soft Volumetric Smoke / Steam / Mist Puff Texture
  const smokeTex = makeTex(128, 128, (g, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const grad = g.createRadialGradient(cx, cy, 4, cx, cy, w * 0.48);
    grad.addColorStop(0, 'rgba(255,255,255,0.85)');
    grad.addColorStop(0.38, 'rgba(235,245,255,0.48)');
    grad.addColorStop(0.72, 'rgba(200,220,255,0.16)');
    grad.addColorStop(1, 'rgba(180,200,255,0.0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    // Subtle wispy lobes so it feels organic rather than a perfect circle
    const rng = seededRng(9101);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + rng() * 0.5;
      const r = 10 + rng() * 14;
      const lx = cx + Math.cos(a) * r;
      const ly = cy + Math.sin(a) * r;
      const lg = g.createRadialGradient(lx, ly, 2, lx, ly, 26 + rng() * 14);
      lg.addColorStop(0, 'rgba(255,255,255,0.28)');
      lg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = lg;
      g.fillRect(0, 0, w, h);
    }
  }, { repeat: false, srgb: true });

  _cached = {
    hullRoughness,
    hullBump,
    carbonMap,
    carbonRoughness,
    rockBump,
    smokeTex,
  };
  return _cached;
}

/**
 * Generates a high-contrast procedural cyberpunk reflection environment map (PMREM)
 * tailored to each track ('city', 'planet', 'space') so shiny metal, chrome, glass,
 * and Little Bean's wrap-around visor reflect rich neon light strips and sky gradients.
 */
export function createCyberEnvMap(renderer, trackId = 'city') {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  const isPlanet = trackId === 'planet';
  const isSpace = trackId === 'space';

  envScene.background = new THREE.Color(
    isPlanet ? '#2a1018' : isSpace ? '#06071c' : '#08071a'
  );

  // Overhead neon studio/sky strips + horizon bands for crisp specular reflections on curved chrome
  const panels = isPlanet
    ? [
        // Twin suns + hot desert horizon + cyan crystal bounce
        { pos: [0, 14, -18], scale: [28, 8, 1], color: '#ffcf78', intensity: 4.2 },
        { pos: [16, 8, 10], scale: [18, 5, 1], color: '#ff5c4a', intensity: 3.0 },
        { pos: [-16, 6, 8], scale: [16, 4, 1], color: '#00f5d4', intensity: 2.2 },
        { pos: [0, -10, 0], scale: [40, 1, 40], color: '#6b281c', intensity: 1.0 },
        { pos: [0, 18, 0], scale: [30, 1, 30], color: '#4d1b30', intensity: 1.2 },
      ]
    : isSpace
      ? [
          // Iridescent rainbow-orbital light arcs + bright starlight overhead
          { pos: [0, 16, -16], scale: [32, 4, 1], color: '#00f2ff', intensity: 4.5 },
          { pos: [16, 10, 6], scale: [24, 3.5, 1], color: '#ff3da8', intensity: 4.2 },
          { pos: [-16, 10, 6], scale: [24, 3.5, 1], color: '#a259ff', intensity: 3.8 },
          { pos: [0, 18, 14], scale: [26, 3, 1], color: '#ffe45e', intensity: 3.2 },
          { pos: [0, -12, 0], scale: [40, 1, 40], color: '#144299', intensity: 1.6 },
        ]
      : [
          // Cyberpunk Neon Metropolis: intense cyan, hot-pink, electric violet & white-blue studio/billboard strips
          { pos: [0, 16, -16], scale: [34, 4.5, 1], color: '#00f5ff', intensity: 4.8 },
          { pos: [18, 8, -4], scale: [24, 4, 1], color: '#ff2a9d', intensity: 4.6 },
          { pos: [-18, 9, 2], scale: [24, 4, 1], color: '#00e0ff', intensity: 4.2 },
          { pos: [0, 15, 18], scale: [28, 3.5, 1], color: '#d8f4ff', intensity: 3.8 },
          { pos: [12, 3, 14], scale: [14, 2.5, 1], color: '#ffae2b', intensity: 2.8 },
          { pos: [-12, 4, -14], scale: [16, 2.5, 1], color: '#9d4edd', intensity: 3.2 },
          { pos: [0, -11, 0], scale: [42, 1, 42], color: '#101838', intensity: 1.1 },
        ];

  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  const mats = [];
  for (const p of panels) {
    const c = new THREE.Color(p.color).multiplyScalar(p.intensity);
    const mat = new THREE.MeshBasicMaterial({ color: c });
    mats.push(mat);
    const mesh = new THREE.Mesh(boxGeo, mat);
    mesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
    mesh.scale.set(p.scale[0], p.scale[1], p.scale[2]);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
  }

  const rt = pmrem.fromScene(envScene, 0.035);
  boxGeo.dispose();
  for (const m of mats) m.dispose();
  pmrem.dispose();
  return rt;
}
