// 3D models for Little Bean (sculpted cyberpunk GLB + fallback), her Bone Falcon hover-car
// (sculpted fal.ai GLB + live thrusters/headlights), and 9 distinct rival hover-cars.
// Coordinate convention: -Z forward, +Y up, +X right.

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { getSharedPBR } from './pbr.js';

const BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';
const gltfLoader = new GLTFLoader();
const glbCache = new Map(); // name -> Promise<THREE.Group | null>

function loadSculptedGlb(name) {
  if (glbCache.has(name)) return glbCache.get(name);
  const p = gltfLoader
    .loadAsync(`${BASE_URL}models/${name}.glb`)
    .then((gltf) => {
      const root = gltf.scene || gltf.scenes?.[0];
      if (!root) return null;
      root.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(root);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      // Normalize to unit height/length centered at origin, sitting on y=0
      const norm = new THREE.Group();
      root.position.set(-center.x, -box.min.y, -center.z);
      norm.add(root);
      norm.scale.setScalar(1 / maxDim);
      // Enhance PBR metalness / clearcoat / environment reflection on all meshes
      norm.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = true;
          o.receiveShadow = true;
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          for (const m of mats) {
            if (!m) continue;
            if ('envMapIntensity' in m) m.envMapIntensity = 1.9;
            if ('metalness' in m && m.metalness < 0.35 && name !== 'cyber-bean') {
              m.metalness = 0.65;
            }
            if ('roughness' in m && name !== 'cyber-bean') {
              m.roughness = Math.min(m.roughness, 0.32);
            }
          }
        }
      });
      return norm;
    })
    .catch(() => null);
  glbCache.set(name, p);
  return p;
}

function cloneSculpted(template, { targetLen = 3.8, tint = null, yawOffset = Math.PI } = {}) {
  const clone = template.clone(true);
  clone.scale.multiplyScalar(targetLen);
  clone.rotation.y = yawOffset;
  if (tint) {
    const tintCol = new THREE.Color(tint);
    clone.traverse((o) => {
      if (o.isMesh && o.material) {
        o.material = o.material.clone();
        if (o.material.color) {
          o.material.color.lerp(tintCol, 0.35);
        }
      }
    });
  }
  return clone;
}

const _mTrack = new THREE.Matrix4();
const _mLocal = new THREE.Matrix4();
const _euler = new THREE.Euler(0, 0, 0, 'YXZ');
const _quat = new THREE.Quaternion();
const _pos = new THREE.Vector3();
const _scale = new THREE.Vector3(1, 1, 1);
const _colA = new THREE.Color();
const _colB = new THREE.Color();
const _colC = new THREE.Color();

// Built-in F-Zero X-inspired palettes & chassis archetypes for all 10 racers (aligned with rivals.js).
const RACER_STYLES = {
  bean:   { arch: 'falcon',      colors: ['#f7f9ff', '#00e5ff', '#ff4fa3'], glow: '#00f0ff', canopy: '#8bf4ff' },
  tiger:  { arch: 'interceptor', colors: ['#ff9500', '#1c1510', '#ffe14d'], glow: '#ff9524', canopy: '#ffbe55' },
  pinky:  { arch: 'delta',       colors: ['#ff66b2', '#ffffff', '#7df0ff'], glow: '#ff70d9', canopy: '#ffd1eb' },
  major:  { arch: 'heavy',       colors: ['#3a66ff', '#d8e4ff', '#00ffd5'], glow: '#00ffd5', canopy: '#a8f8ff' },
  nugget: { arch: 'dart',        colors: ['#ffd000', '#3b2400', '#ff5500'], glow: '#ffe14d', canopy: '#fff0a3' },
  lola:   { arch: 'delta',       colors: ['#9d4edd', '#f8e1ff', '#00f5d4'], glow: '#00f5d4', canopy: '#e2c2ff' },
  indigo: { arch: 'catamaran',   colors: ['#4b0082', '#00d9ff', '#ff2a85'], glow: '#00d9ff', canopy: '#9eefff' },
  dan:    { arch: 'interceptor', colors: ['#d9e2ec', '#1f2933', '#38bdf8'], glow: '#38bdf8', canopy: '#bae6fd' },
  asa:    { arch: 'dart',        colors: ['#10b981', '#064e3b', '#a7f3d0'], glow: '#34d399', canopy: '#a7f3d0' },
  griff:  { arch: 'catamaran',   colors: ['#ef4444', '#1c1917', '#fbbf24'], glow: '#fbbf24', canopy: '#fde68a' },
};

function makeMat(color, opts = {}) {
  if (opts.physical) {
    return new THREE.MeshPhysicalMaterial({
      color,
      roughness: opts.roughness ?? 0.2,
      metalness: opts.metalness ?? 0.85,
      clearcoat: opts.clearcoat ?? 1.0,
      clearcoatRoughness: opts.clearcoatRoughness ?? 0.06,
      iridescence: opts.iridescence ?? 0.0,
      iridescenceIOR: opts.iridescenceIOR ?? 1.35,
      envMapIntensity: opts.envMapIntensity ?? 1.8,
      map: opts.map ?? null,
      roughnessMap: opts.roughnessMap ?? null,
      bumpMap: opts.bumpMap ?? null,
      bumpScale: opts.bumpScale ?? 0.015,
      emissive: opts.emissive ?? 0x000000,
      emissiveIntensity: opts.emissiveIntensity ?? 1.0,
      transparent: opts.transparent ?? false,
      opacity: opts.opacity ?? 1.0,
      side: opts.side ?? THREE.FrontSide,
      depthWrite: opts.depthWrite ?? true,
    });
  }
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.35,
    metalness: opts.metalness ?? 0.25,
    envMapIntensity: opts.envMapIntensity ?? 1.2,
    map: opts.map ?? null,
    roughnessMap: opts.roughnessMap ?? null,
    bumpMap: opts.bumpMap ?? null,
    bumpScale: opts.bumpScale ?? 0.012,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 1.0,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1.0,
    side: opts.side ?? THREE.FrontSide,
    depthWrite: opts.depthWrite ?? true,
  });
}

function addPart(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.scale.set(sx, sy, sz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

/**
 * Builds Little Bean facing -Z, faithful to little_bean_1.png & little_bean_2.png:
 * - Scruffy white terrier-mix (#fffdf6 fur, #fff1dc warm cream muzzle/ears)
 * - Wispy crown, cheek, and chest fur tufts
 * - Folded/floppy triangular terrier ears pivoted to flutter in high-speed wind
 * - Dark glossy eyes with crisp white catchlights + blinking eyelids
 * - Shiny black button nose + happy open smile with fluttering pink tongue
 * - Purple collar (#6f38b8) + silver ring + coral-pink bone ID tag (#ff5a7a)
 */
export function createLittleBean({ lowDetail = false } = {}) {
  const seg = lowDetail ? 10 : 16;
  const root = new THREE.Group();
  root.name = 'LittleBean';

  const furWhite = makeMat('#fffdf6', { roughness: 0.78, metalness: 0.02, emissive: '#221f19', emissiveIntensity: 0.14 });
  const furCream = makeMat('#fff1dc', { roughness: 0.76, metalness: 0.02, emissive: '#241e16', emissiveIntensity: 0.14 });
  const furInnerEar = makeMat('#f3d9c6', { roughness: 0.72, metalness: 0.02 });
  const eyeDark = new THREE.MeshPhongMaterial({ color: '#140b08', shininess: 140, specular: '#ffffff' });
  const catchlightMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const noseMat = new THREE.MeshPhongMaterial({ color: '#141013', shininess: 130, specular: '#b8c4d4' });
  const mouthMat = makeMat('#3b181c', { roughness: 0.7, metalness: 0.0 });
  const toothMat = makeMat('#fffdf8', { roughness: 0.3, metalness: 0.0 });
  const tongueMat = makeMat('#ff6d8d', { roughness: 0.42, metalness: 0.04, emissive: '#4d1020', emissiveIntensity: 0.25 });
  const collarMat = makeMat('#6f38b8', { physical: true, roughness: 0.28, metalness: 0.35, clearcoat: 0.7, emissive: '#351466', emissiveIntensity: 0.45 });
  const silverMat = makeMat('#eaf2ff', { physical: true, roughness: 0.08, metalness: 0.96, clearcoat: 1.0, envMapIntensity: 2.2 });
  const boneTagMat = makeMat('#ff4d79', { physical: true, roughness: 0.16, metalness: 0.52, clearcoat: 1.0, emissive: '#8f1636', emissiveIntensity: 0.55 });
  const mohawkBaseMat = makeMat('#ff148a', { physical: true, roughness: 0.36, metalness: 0.12, clearcoat: 0.5, emissive: '#c90066', emissiveIntensity: 0.62 });
  const mohawkTipMat = makeMat('#ff75d8', { physical: true, roughness: 0.28, metalness: 0.18, clearcoat: 0.6, emissive: '#ff2ba6', emissiveIntensity: 0.85 });
  const visorLensMat = makeMat('#0a2442', {
    physical: true,
    roughness: 0.04,
    metalness: 0.92,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    iridescence: 1.0,
    iridescenceIOR: 1.48,
    envMapIntensity: 2.6,
    emissive: '#00d4ff',
    emissiveIntensity: 0.42,
    transparent: true,
    opacity: 0.93,
    side: THREE.DoubleSide,
  });
  const visorFrameMat = makeMat('#161b2a', { physical: true, roughness: 0.18, metalness: 0.9, clearcoat: 0.9 });
  const visorNeonCyan = new THREE.MeshBasicMaterial({ color: '#00f7ff' });
  const visorNeonPink = new THREE.MeshBasicMaterial({ color: '#ff2fa6' });

  const sphereGeo = new THREE.SphereGeometry(1, seg, Math.max(8, Math.round(seg * 0.75)));
  const coneGeo = new THREE.ConeGeometry(1, 1, lowDetail ? 6 : 9);
  const cylGeo = new THREE.CylinderGeometry(1, 1, 1, lowDetail ? 8 : 12);

  // --- Torso & Fluffy Chest ---
  const torso = new THREE.Group();
  root.add(torso);

  // Main upright body
  addPart(torso, sphereGeo, furWhite, 0, 0.22, 0.02, 0, 0, 0, 0.20, 0.25, 0.18);
  // Fluffy chest ruff facing -Z
  addPart(torso, sphereGeo, furCream, 0, 0.25, -0.11, 0, 0, 0, 0.15, 0.18, 0.11);

  // Scruffy chest fur tufts
  const chestTufts = lowDetail
    ? [[0, 0.21, -0.20, -0.9, 0, 0, 0.045, 0.09]]
    : [
        [0, 0.22, -0.21, -0.95, 0, 0, 0.046, 0.10],
        [-0.07, 0.25, -0.19, -0.85, 0.3, 0.25, 0.04, 0.085],
        [0.07, 0.25, -0.19, -0.85, -0.3, -0.25, 0.04, 0.085],
        [-0.05, 0.16, -0.19, -1.05, 0.2, 0.15, 0.038, 0.08],
        [0.05, 0.16, -0.19, -1.05, -0.2, -0.15, 0.038, 0.08],
      ];
  for (const [x, y, z, rx, ry, rz, r, h] of chestTufts) {
    addPart(torso, coneGeo, furWhite, x, y, z, rx, ry, rz, r, h, r);
  }

  // Cute front paws reaching forward (-Z) toward cockpit yoke
  const paws = new THREE.Group();
  torso.add(paws);
  for (const s of [-1, 1]) {
    addPart(paws, cylGeo, furWhite, s * 0.17, 0.24, -0.13, 1.12, 0, -s * 0.22, 0.048, 0.21, 0.048);
    addPart(paws, sphereGeo, furCream, s * 0.14, 0.17, -0.24, 0, 0, 0, 0.058, 0.045, 0.068);
  }

  // --- Purple Collar (#6f38b8) + Silver Ring + Pink Bone ID Tag (#ff5a7a) ---
  const collar = new THREE.Group();
  collar.position.set(0, 0.40, -0.02);
  collar.rotation.x = 0.20; // tilted slightly forward so front ring & tag sit proudly on chest
  root.add(collar);

  const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.038, lowDetail ? 7 : 10, lowDetail ? 16 : 24), collarMat);
  collarRing.rotation.x = Math.PI / 2;
  collarRing.castShadow = true;
  collar.add(collarRing);

  // Silver buckle on side + cyberpunk chrome collar studs
  addPart(collar, new THREE.BoxGeometry(0.035, 0.055, 0.07), silverMat, 0.175, 0, -0.02, 0, 0.2, 0);
  if (!lowDetail) {
    for (let i = 0; i < 6; i++) {
      const a = -0.95 + (i / 5) * 1.9;
      if (Math.abs(a) < 0.22) continue;
      addPart(
        collar,
        coneGeo,
        silverMat,
        Math.sin(a) * 0.198,
        0,
        -Math.cos(a) * 0.198,
        -Math.PI / 2,
        0,
        a,
        0.018,
        0.034,
        0.018
      );
    }
  }

  // Silver jump ring at front (-Z)
  const jumpRing = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.009, 6, 14), silverMat);
  jumpRing.position.set(0, -0.028, -0.195);
  collar.add(jumpRing);

  // Coral-pink bone-shaped ID tag hanging clearly in front (-Z)
  const boneTag = new THREE.Group();
  boneTag.position.set(0, -0.078, -0.215);
  boneTag.rotation.x = -0.28; // tilted slightly upward toward camera so shape reads crisply
  collar.add(boneTag);

  // Bone center bar + 4 corner knobs
  addPart(boneTag, new THREE.BoxGeometry(0.105, 0.042, 0.024), boneTagMat, 0, 0, 0);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      addPart(boneTag, sphereGeo, boneTagMat, sx * 0.054, sy * 0.022, 0, 0, 0, 0, 0.025, 0.025, 0.015);
    }
  }
  // Tiny silver loop at top of bone tag
  addPart(boneTag, sphereGeo, silverMat, 0, 0.028, 0, 0, 0, 0, 0.012, 0.012, 0.012);

  // --- Head Group (pivoted at neck) ---
  const head = new THREE.Group();
  head.position.set(0, 0.56, -0.02);
  root.add(head);

  // Main cranium
  addPart(head, sphereGeo, furWhite, 0, 0.04, 0, 0, 0, 0, 0.23, 0.215, 0.22);
  // Scruffy cheek puffs
  for (const s of [-1, 1]) {
    addPart(head, sphereGeo, furWhite, s * 0.145, -0.035, -0.07, 0, 0, 0, 0.125, 0.105, 0.12);
    addPart(head, sphereGeo, furCream, s * 0.085, 0.125, -0.145, 0, 0, -s * 0.18, 0.07, 0.042, 0.05); // expressive brow tufts
  }

  // Warm cream snout & scruffy chin beard (-Z)
  addPart(head, sphereGeo, furCream, 0, -0.042, -0.19, 0, 0, 0, 0.112, 0.086, 0.115);
  addPart(head, sphereGeo, furWhite, 0, -0.115, -0.165, 0, 0, 0, 0.088, 0.062, 0.09);

  // Wispy spiky fur tufts around cheeks and beard (crown cleared for badass pink punk mohawk!)
  const headTufts = [
    // Side-crown framing tufts flanking the mohawk
    [-0.105, 0.225, -0.03, -0.25, 0, 0.55, 0.040, 0.095],
    [0.105, 0.225, -0.03, -0.25, 0, -0.55, 0.040, 0.095],
    [-0.115, 0.195, 0.07, 0.35, 0, 0.62, 0.036, 0.085],
    [0.115, 0.195, 0.07, 0.35, 0, -0.62, 0.036, 0.085],
    // Scruffy cheek whiskers & chin beard
    [-0.22, -0.03, -0.08, 0, 0, 1.35, 0.044, 0.12],
    [0.22, -0.03, -0.08, 0, 0, -1.35, 0.044, 0.12],
    [-0.19, -0.09, -0.12, -0.2, 0, 1.65, 0.038, 0.10],
    [0.19, -0.09, -0.12, -0.2, 0, -1.65, 0.038, 0.10],
    [0, -0.155, -0.19, -2.25, 0, 0, 0.038, 0.085],
  ];
  for (let i = 0; i < (lowDetail ? 5 : headTufts.length); i++) {
    const [x, y, z, rx, ry, rz, r, h] = headTufts[i];
    addPart(head, coneGeo, i % 3 === 0 ? furCream : furWhite, x, y, z, rx, ry, rz, r, h, r);
  }

  // === BADASS HOT-PINK CYBERPUNK MOHAWK ===
  const mohawk = new THREE.Group();
  mohawk.position.set(0, 0.22, -0.01);
  head.add(mohawk);

  // Shaved neon-pink root strip along center ridge
  addPart(mohawk, new THREE.BoxGeometry(0.068, 0.045, 0.32), mohawkBaseMat, 0, -0.01, 0.015, -0.08, 0, 0);

  // Layered spiky mohawk blades (front-to-back crest, taller & swept back for Mach-speed punk attitude)
  const mohawkSpikes = [
    // [z, yOff, tiltX, radiusX, radiusZ, height, useTip]
    [-0.125, 0.055, -0.28, 0.034, 0.048, 0.165, true],
    [-0.075, 0.095, -0.12, 0.042, 0.056, 0.225, true],
    [-0.020, 0.115, 0.05,  0.046, 0.060, 0.255, false],
    [0.035,  0.105, 0.22,  0.044, 0.058, 0.240, true],
    [0.090,  0.082, 0.42,  0.040, 0.054, 0.205, false],
    [0.140,  0.045, 0.65,  0.034, 0.046, 0.165, true],
    [0.180,  0.002, 0.92,  0.028, 0.038, 0.125, false],
  ];
  const mohawkParts = [];
  for (let i = 0; i < (lowDetail ? 5 : mohawkSpikes.length); i++) {
    const [mz, my, rx, rxS, rzS, h, useTip] = mohawkSpikes[i];
    const sp = addPart(mohawk, coneGeo, useTip ? mohawkTipMat : mohawkBaseMat, 0, my, mz, rx, 0, 0, rxS, h, rzS);
    mohawkParts.push({ mesh: sp, baseRx: rx, idx: i });
    // Flanking micro-tufts for thick punk volume
    if (!lowDetail && i >= 1 && i <= 4) {
      addPart(mohawk, coneGeo, mohawkBaseMat, -0.026, my - 0.03, mz, rx + 0.08, 0, 0.26, rxS * 0.68, h * 0.72, rzS * 0.72);
      addPart(mohawk, coneGeo, mohawkBaseMat, 0.026, my - 0.03, mz, rx + 0.08, 0, -0.26, rxS * 0.68, h * 0.72, rzS * 0.72);
    }
  }

  // === WRAP-AROUND CYBERPUNK VISOR GLASSES ===
  const visorGroup = new THREE.Group();
  visorGroup.position.set(0, 0.062, -0.035);
  head.add(visorGroup);

  // Curved iridescent wrap-around shield spanning -Z front and wrapping around temples
  const shieldArc = Math.PI * 0.94;
  const shieldGeo = new THREE.CylinderGeometry(
    0.246,
    0.236,
    0.102,
    lowDetail ? 14 : 24,
    1,
    true,
    Math.PI - shieldArc * 0.5,
    shieldArc
  );
  const shieldMesh = new THREE.Mesh(shieldGeo, visorLensMat);
  shieldMesh.rotation.x = 0.06;
  visorGroup.add(shieldMesh);

  // Upper glowing neon-cyan brow rail + dark chrome chassis rim
  const browRimGeo = new THREE.TorusGeometry(0.248, 0.012, 8, lowDetail ? 16 : 28, shieldArc);
  const browRim = new THREE.Mesh(browRimGeo, visorFrameMat);
  browRim.rotation.x = Math.PI / 2 + 0.06;
  browRim.rotation.z = Math.PI * 0.5 - shieldArc * 0.5 + Math.PI;
  browRim.position.y = 0.050;
  visorGroup.add(browRim);

  const cyanStripGeo = new THREE.TorusGeometry(0.252, 0.006, 6, lowDetail ? 16 : 28, shieldArc * 0.94);
  const cyanStrip = new THREE.Mesh(cyanStripGeo, visorNeonCyan);
  cyanStrip.rotation.x = Math.PI / 2 + 0.06;
  cyanStrip.rotation.z = Math.PI * 0.5 - (shieldArc * 0.94) * 0.5 + Math.PI;
  cyanStrip.position.y = 0.054;
  visorGroup.add(cyanStrip);

  // Lower hot-pink cyber rim accent
  const pinkStripGeo = new THREE.TorusGeometry(0.240, 0.005, 6, lowDetail ? 16 : 28, shieldArc * 0.88);
  const pinkStrip = new THREE.Mesh(pinkStripGeo, visorNeonPink);
  pinkStrip.rotation.x = Math.PI / 2 + 0.06;
  pinkStrip.rotation.z = Math.PI * 0.5 - (shieldArc * 0.88) * 0.5 + Math.PI;
  pinkStrip.position.y = -0.048;
  visorGroup.add(pinkStrip);

  // Metallic side temple arms + glowing magenta cyber-LED pods
  for (const s of [-1, 1]) {
    addPart(visorGroup, new THREE.BoxGeometry(0.022, 0.036, 0.145), visorFrameMat, s * 0.238, 0.010, 0.035, 0, s * 0.06, 0);
    addPart(visorGroup, new THREE.BoxGeometry(0.026, 0.014, 0.045), visorNeonPink, s * 0.243, 0.012, -0.012, 0, s * 0.06, 0);
    addPart(visorGroup, new THREE.BoxGeometry(0.026, 0.010, 0.030), visorNeonCyan, s * 0.243, -0.005, 0.032, 0, s * 0.06, 0);
  }

  // Shiny Black Button Nose (-Z) + tiny highlight
  addPart(head, sphereGeo, noseMat, 0, -0.005, -0.295, 0, 0, 0, 0.046, 0.036, 0.036);
  addPart(head, sphereGeo, catchlightMat, 0.015, 0.011, -0.322, 0, 0, 0, 0.011, 0.009, 0.008);

  // Expressive Dark Glossy Eyes + Double White Catchlights
  for (const s of [-1, 1]) {
    addPart(head, sphereGeo, eyeDark, s * 0.092, 0.055, -0.195, 0, -s * 0.25, 0, 0.050, 0.056, 0.042);
    // Primary bright catchlight
    addPart(head, sphereGeo, catchlightMat, s * 0.078, 0.074, -0.232, 0, 0, 0, 0.015, 0.015, 0.010);
    // Secondary tiny sparkle catchlight
    addPart(head, sphereGeo, catchlightMat, s * 0.108, 0.038, -0.228, 0, 0, 0, 0.008, 0.008, 0.008);
  }

  // Blinking Eyelids
  const lids = new THREE.Group();
  lids.visible = false;
  head.add(lids);
  for (const s of [-1, 1]) {
    addPart(lids, sphereGeo, furCream, s * 0.092, 0.055, -0.192, 0, -s * 0.25, 0, 0.054, 0.059, 0.046);
  }

  // Happy Open Smile + Tiny Terrier Teeth + Wind-Fluttering Pink Tongue
  addPart(head, sphereGeo, mouthMat, 0, -0.076, -0.232, 0.18, 0, 0, 0.068, 0.034, 0.045);
  // Tiny puppy lower teeth hint (seen in little_bean_1.png!)
  for (const s of [-1, 1]) {
    addPart(head, coneGeo, toothMat, s * 0.028, -0.088, -0.264, 0.15, 0, 0, 0.010, 0.022, 0.010);
  }

  const tongue = new THREE.Group();
  tongue.position.set(0.012, -0.086, -0.252);
  head.add(tongue);
  addPart(tongue, sphereGeo, tongueMat, 0, -0.036, -0.018, 0.35, 0, 0.08, 0.034, 0.058, 0.014);

  // Folded / Floppy Triangular Terrier Ears (pivoted at upper sides of head)
  function buildEar(side) {
    const earPivot = new THREE.Group();
    earPivot.position.set(side * 0.19, 0.15, 0.01);
    head.add(earPivot);

    // Base fold extending slightly out/up
    addPart(earPivot, sphereGeo, furWhite, side * 0.035, 0.02, -0.01, 0, 0, -side * 0.35, 0.055, 0.038, 0.055);

    // Triangular floppy ear hanging down/outward and slightly forward (-Z)
    const flap = new THREE.Group();
    flap.position.set(side * 0.06, 0.01, -0.01);
    flap.rotation.set(-0.22, -side * 0.18, side * 0.42);
    earPivot.add(flap);

    addPart(flap, coneGeo, furWhite, 0, -0.085, 0, Math.PI, 0, 0, 0.072, 0.175, 0.032);
    addPart(flap, coneGeo, furInnerEar, 0, -0.082, -0.014, Math.PI, 0, 0, 0.050, 0.135, 0.018);
    // Wispy ear-tip tuft
    addPart(flap, coneGeo, furCream, side * 0.01, -0.175, 0, Math.PI + 0.15, 0, 0, 0.026, 0.055, 0.020);
    return earPivot;
  }

  const earL = buildEar(-1);
  const earR = buildEar(1);

  const phase = Math.random() * 10;
  let earBounce = 0;

  function animate(state = {}, t = 0, dt = 0.016) {
    const p = t + phase;
    const speedKmh = state.speedKmh ?? (Math.abs(state.speed || 0) * 10.5);
    const speedNorm = Math.min(1.4, speedKmh / 1100);
    const steer = state.steer || 0;
    const boosting = !!(state.boosting || state.padBoost);
    const airborne = !!state.airborne;

    // Blinking every few seconds
    const blinkCycle = (p * 0.28) % 1;
    lids.visible = blinkCycle < 0.032 || (blinkCycle > 0.055 && blinkCycle < 0.082);

    // Head looks subtly into turns, leans forward when boosting
    const targetHeadYaw = -steer * 0.38;
    const targetHeadPitch = (boosting ? -0.10 : 0) + (airborne ? 0.14 : 0) + Math.sin(p * 3.6) * 0.03;
    const targetHeadRoll = -steer * 0.16 + Math.sin(p * 2.4) * 0.025;
    const lerpK = Math.min(1, dt * 10);
    head.rotation.y += (targetHeadYaw - head.rotation.y) * lerpK;
    head.rotation.x += (targetHeadPitch - head.rotation.x) * lerpK;
    head.rotation.z += (targetHeadRoll - head.rotation.z) * lerpK;

    // Floppy ears flutter in the high-speed wind!
    const windFreq = 10 + speedNorm * 16 + (boosting ? 9 : 0);
    const windAmp = 0.06 + speedNorm * 0.18 + (boosting ? 0.08 : 0);
    earBounce += ((airborne ? 0.35 : 0) - earBounce) * Math.min(1, dt * 8);

    earL.rotation.z = -earBounce + Math.sin(p * windFreq) * windAmp + steer * 0.14;
    earL.rotation.x = 0.12 + speedNorm * 0.25 + Math.cos(p * windFreq * 0.85) * windAmp * 0.65;

    earR.rotation.z = earBounce - Math.sin(p * windFreq + 0.7) * windAmp + steer * 0.14;
    earR.rotation.x = 0.12 + speedNorm * 0.25 + Math.cos(p * windFreq * 0.85 + 0.5) * windAmp * 0.65;

    // Happy tongue flutters in the wind
    tongue.rotation.x = 0.15 + speedNorm * 0.32 + Math.sin(p * 18) * 0.16;
    tongue.rotation.z = Math.sin(p * 13) * (0.18 + speedNorm * 0.22);

    // Pink bone tag gently sways with lateral g-force and wind
    boneTag.rotation.z = -steer * 0.28 + Math.sin(p * (8 + speedNorm * 10)) * (0.06 + speedNorm * 0.08);

    // Pink punk mohawk sweeps back & vibrates in Mach-speed wind!
    for (let i = 0; i < mohawkParts.length; i++) {
      const mp = mohawkParts[i];
      mp.mesh.rotation.x = mp.baseRx + speedNorm * 0.18 + (boosting ? 0.10 : 0) + Math.sin(p * (14 + speedNorm * 18) + mp.idx * 0.9) * (0.03 + speedNorm * 0.05);
      mp.mesh.rotation.z = -steer * 0.14 + Math.cos(p * 11 + mp.idx) * 0.03;
    }
  }

  return { root, head, earL, earR, tongue, lids, collar, boneTag, paws, mohawk, visorGroup, animate };
}

/**
 * Builds the Bone Falcon hero hover-car (isHero=true) or one of 9 distinct rival hover-cars.
 * Craft local space: -Z forward, +Y up, +X right.
 */
export function createHoverCar(racerDef = {}, { isHero = false, lowDetail = false } = {}) {
  const id = racerDef.id || (isHero ? 'bean' : 'tiger');
  const styleKey = id.replace(/-p\d+$/, '');
  const style = RACER_STYLES[styleKey] || RACER_STYLES.tiger;
  const c0 = racerDef.primary || racerDef.color || racerDef.colors?.[0] || style.colors[0];
  const c1 = racerDef.secondary || racerDef.color2 || racerDef.colors?.[1] || style.colors[1];
  const c2 = racerDef.accent || racerDef.colors?.[2] || style.colors[2];
  const arch = isHero ? 'falcon' : (racerDef.arch || style.arch);

  const root = new THREE.Group();
  root.name = `HoverCar_${id}`;

  // Visual bounce/tilt wrapper
  const body = new THREE.Group();
  root.add(body);

  // Procedural hull group (shown immediately; smoothly swapped out when fal.ai sculpted GLB loads!)
  const procHull = new THREE.Group();
  body.add(procHull);

  const pbr = getSharedPBR();

  // Shiny brushed-chrome / metallic clearcoat PBR hull + carbon-fiber chassis + HDR neon trim
  const hullMat = makeMat(c0, {
    physical: true,
    roughness: 0.22,
    metalness: isHero ? 0.86 : 0.82,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    iridescence: isHero ? 0.25 : 0.12,
    envMapIntensity: 2.1,
    roughnessMap: pbr.hullRoughness,
    bumpMap: pbr.hullBump,
    bumpScale: 0.018,
  });
  const trimMat = makeMat(c1, {
    physical: true,
    roughness: 0.14,
    metalness: 0.78,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    envMapIntensity: 2.0,
    emissive: c1,
    emissiveIntensity: 0.65,
  });
  const accentMat = makeMat(c2, {
    physical: true,
    roughness: 0.16,
    metalness: 0.72,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    envMapIntensity: 2.0,
    emissive: c2,
    emissiveIntensity: 0.82,
  });
  const darkMat = makeMat('#182030', {
    physical: true,
    roughness: 0.36,
    metalness: 0.74,
    clearcoat: 0.45,
    clearcoatRoughness: 0.22,
    envMapIntensity: 1.6,
    map: pbr.carbonMap,
    roughnessMap: pbr.carbonRoughness,
    bumpMap: pbr.hullBump,
    bumpScale: 0.01,
  });
  const chromeMat = makeMat('#eef6ff', {
    physical: true,
    roughness: 0.06,
    metalness: 0.98,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 2.5,
  });
  const glowMat = new THREE.MeshBasicMaterial({ color: style.glow });
  const canopyMat = makeMat(style.canopy, {
    physical: true,
    roughness: 0.04,
    metalness: 0.35,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    iridescence: 0.85,
    envMapIntensity: 2.2,
    transparent: true,
    opacity: isHero ? 0.24 : 0.78,
    depthWrite: !isHero,
    side: THREE.DoubleSide,
    emissive: style.canopy,
    emissiveIntensity: isHero ? 0.22 : 0.32,
  });

  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  const cylGeo = new THREE.CylinderGeometry(1, 1, 1, lowDetail ? 10 : 14);
  const coneGeo = new THREE.ConeGeometry(1, 1, lowDetail ? 8 : 14);
  const sphereGeo = new THREE.SphereGeometry(1, lowDetail ? 10 : 16, lowDetail ? 8 : 12);

  const flaps = { left: null, right: null };
  const thrusters = [];

  if (arch === 'falcon') {
    // === HERO CRAFT: THE BONE FALCON ===
    // Lower aerodynamic keel & anti-grav belly pan
    addPart(procHull, boxGeo, darkMat, 0, 0.16, 0.1, 0, 0, 0, 1.15, 0.16, 3.25);

    // Central sculpted fuselage core (pearl white)
    addPart(procHull, boxGeo, hullMat, 0, 0.31, 0.15, 0, 0, 0, 0.92, 0.28, 2.75);

    // Sharp aerodynamic central nose cone (-Z)
    addPart(procHull, coneGeo, hullMat, 0, 0.27, -1.68, -Math.PI / 2, 0, 0, 0.38, 1.35, 0.18);
    // Electric cyan center racing stripe along nose
    addPart(procHull, boxGeo, trimMat, 0, 0.38, -1.45, 0.11, 0, 0, 0.22, 0.05, 1.25);

    // Subtle glowing pink bone crest on the foredeck!
    addPart(procHull, boxGeo, accentMat, 0, 0.42, -1.25, 0.12, 0, 0, 0.16, 0.03, 0.06);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addPart(procHull, sphereGeo, accentMat, sx * 0.085, 0.425 - sz * 0.005, -1.25 + sz * 0.032, 0, 0, 0, 0.035, 0.025, 0.035);
      }
    }

    // Twin forward needle-nose outriggers (F-Zero X Blue Falcon tribute!) + Chrome tips & LED headlights
    const beamMat = new THREE.MeshBasicMaterial({
      color: '#9bf8ff',
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const beamGeo = new THREE.ConeGeometry(0.42, 4.2, 12, 1, true);
    beamGeo.rotateX(Math.PI / 2);
    beamGeo.translate(0, 0, -2.1);
    for (const s of [-1, 1]) {
      addPart(procHull, boxGeo, hullMat, s * 0.44, 0.27, -1.15, 0, s * 0.05, 0, 0.26, 0.19, 1.65);
      addPart(procHull, coneGeo, chromeMat, s * 0.47, 0.26, -2.22, -Math.PI / 2, 0, -s * 0.04, 0.15, 0.72, 0.12);
      // Glowing cyan intake scoop + bright LED headlight lens
      addPart(procHull, boxGeo, glowMat, s * 0.44, 0.28, -0.58, 0, 0, 0, 0.18, 0.10, 0.06);
      addPart(procHull, boxGeo, new THREE.MeshBasicMaterial({ color: '#e8feff' }), s * 0.46, 0.28, -1.96, 0, s * 0.05, 0, 0.16, 0.06, 0.05);
      // Volumetric cyberpunk headlight cone (stays on body even with GLB!)
      const hlBeam = new THREE.Mesh(beamGeo, beamMat);
      hlBeam.position.set(s * 0.46, 0.26, -1.98);
      hlBeam.rotation.y = s * 0.04;
      body.add(hlBeam);
      // Hot-pink accent stripe on needle nose
      addPart(procHull, boxGeo, accentMat, s * 0.46, 0.37, -1.28, 0.04, s * 0.05, 0, 0.12, 0.035, 1.22);
    }

    // Swept Delta Side-Wings + Downward Cyber Winglets
    for (const s of [-1, 1]) {
      const wing = new THREE.Group();
      wing.position.set(s * 0.85, 0.27, 0.38);
      procHull.add(wing);

      addPart(wing, boxGeo, hullMat, s * 0.16, 0, 0.12, 0, -s * 0.42, -s * 0.08, 0.88, 0.09, 1.42);
      // Cyan wing stripe
      addPart(wing, boxGeo, trimMat, s * 0.18, 0.052, 0.12, 0, -s * 0.42, -s * 0.08, 0.65, 0.025, 0.92);
      // Hot-pink outer winglet fin
      addPart(wing, boxGeo, accentMat, s * 0.56, -0.02, 0.36, 0.15, -s * 0.18, s * 0.32, 0.07, 0.36, 0.95);
      // Glowing wingtip rail
      addPart(wing, boxGeo, glowMat, s * 0.59, 0.02, 0.38, 0.15, -s * 0.18, s * 0.32, 0.03, 0.05, 0.86);
    }

    // Articulated Air-Brake Side Strakes (flare open on drift / airBrake!)
    for (const [key, s] of [['left', -1], ['right', 1]]) {
      const pivot = new THREE.Group();
      pivot.position.set(s * 0.62, 0.39, 1.05);
      procHull.add(pivot);
      addPart(pivot, boxGeo, accentMat, s * 0.08, 0.11, 0.25, 0.12, 0, -s * 0.18, 0.06, 0.24, 0.68);
      addPart(pivot, boxGeo, glowMat, s * 0.09, 0.22, 0.25, 0.12, 0, -s * 0.18, 0.03, 0.04, 0.62);
      flaps[key] = pivot;
    }

    // Cockpit Tub & Low Front Cowling (carefully sculpted so Little Bean's collar & pink bone tag stay unobstructed!)
    addPart(procHull, boxGeo, darkMat, 0, 0.34, 0.08, 0, 0, 0, 0.64, 0.16, 0.95);
    // Side cockpit bolsters
    for (const s of [-1, 1]) {
      addPart(procHull, boxGeo, hullMat, s * 0.39, 0.44, 0.06, 0, 0, -s * 0.15, 0.14, 0.20, 1.10);
      addPart(procHull, boxGeo, trimMat, s * 0.40, 0.55, 0.06, 0, 0, -s * 0.15, 0.06, 0.035, 1.02);
    }
    // Low front cowling lip (-Z of cockpit) + glowing cyan cockpit dash arc
    addPart(procHull, boxGeo, hullMat, 0, 0.42, -0.52, 0.18, 0, 0, 0.68, 0.10, 0.32);
    addPart(procHull, boxGeo, glowMat, 0, 0.47, -0.37, 0.25, 0, 0, 0.42, 0.03, 0.05);

    // Open-air wrap-around translucent windscreen (frames Little Bean without hiding her face/collar)
    const visorGeo = new THREE.CylinderGeometry(0.39, 0.42, 0.28, lowDetail ? 12 : 20, 1, true, Math.PI * 0.62, Math.PI * 0.76);
    const visor = new THREE.Mesh(visorGeo, canopyMat);
    visor.position.set(0, 0.54, -0.14);
    visor.rotation.x = 0.28;
    procHull.add(visor);

    // Sporty rear headrest / roll-hoop behind Little Bean (+Z)
    addPart(procHull, boxGeo, accentMat, 0, 0.57, 0.60, -0.22, 0, 0, 0.52, 0.28, 0.24);
    addPart(procHull, boxGeo, hullMat, 0, 0.56, 0.92, -0.15, 0, 0, 0.68, 0.24, 0.72);
    // Rear twin stabilizer fins
    for (const s of [-1, 1]) {
      addPart(procHull, boxGeo, hullMat, s * 0.46, 0.56, 1.38, -0.25, 0, s * 0.18, 0.07, 0.34, 0.85);
      addPart(procHull, boxGeo, trimMat, s * 0.46, 0.72, 1.48, -0.25, 0, s * 0.18, 0.05, 0.05, 0.74);
    }
    // Rear high-speed spoiler bar
    addPart(procHull, boxGeo, trimMat, 0, 0.76, 1.65, 0.12, 0, 0, 1.04, 0.045, 0.26);

    // Twin Rear Plasma Thruster Nozzles (+Z) with polished chrome rings
    for (const s of [-1, 1]) {
      const nozzle = new THREE.Group();
      nozzle.position.set(s * 0.34, 0.33, 1.72);
      body.add(nozzle);
      addPart(nozzle, cylGeo, darkMat, 0, 0, 0, Math.PI / 2, 0, 0, 0.22, 0.34, 0.22);
      addPart(nozzle, new THREE.TorusGeometry(0.185, 0.034, 10, 20), chromeMat, 0, 0, 0.15);

      const coreMat = new THREE.MeshBasicMaterial({ color: '#00f2ff' });
      const core = new THREE.Mesh(new THREE.CircleGeometry(0.155, 14), coreMat);
      core.position.set(0, 0, 0.16);
      nozzle.add(core);

      const flameMat = new THREE.MeshBasicMaterial({
        color: '#00f2ff',
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const flameGeo = new THREE.ConeGeometry(0.17, 1.25, 12, 1, true);
      flameGeo.rotateX(Math.PI / 2);
      flameGeo.translate(0, 0, 0.62);
      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.position.set(0, 0, 0.14);
      nozzle.add(flame);

      thrusters.push({ nozzle, core, coreMat, flame, flameMat, side: s });
    }
  } else {
    // === 9 DISTINCT RIVAL HOVER-CARS ===
    const wide = arch === 'heavy' || arch === 'catamaran';
    const twinNose = arch === 'catamaran' || arch === 'heavy';
    const noseLen = arch === 'dart' || arch === 'interceptor' ? 1.55 : 1.15;

    // Underbody chassis
    addPart(procHull, boxGeo, darkMat, 0, 0.16, 0.08, 0, 0, 0, wide ? 1.45 : 1.08, 0.15, 3.1);
    // Main fuselage
    addPart(procHull, boxGeo, hullMat, 0, 0.31, 0.15, 0, 0, 0, wide ? 1.18 : 0.86, 0.28, 2.55);

    if (twinNose) {
      for (const s of [-1, 1]) {
        addPart(procHull, boxGeo, hullMat, s * 0.48, 0.27, -1.05, 0, s * 0.04, 0, 0.34, 0.22, 1.55);
        addPart(procHull, coneGeo, accentMat, s * 0.50, 0.26, -2.02, -Math.PI / 2, 0, 0, 0.18, 0.65, 0.14);
        addPart(procHull, boxGeo, trimMat, s * 0.48, 0.39, -1.02, 0.03, 0, 0, 0.16, 0.03, 1.15);
      }
      addPart(procHull, boxGeo, trimMat, 0, 0.28, -0.95, 0, 0, 0, 0.68, 0.12, 0.55);
    } else {
      addPart(procHull, coneGeo, hullMat, 0, 0.29, -1.55, -Math.PI / 2, 0, 0, 0.44, noseLen, 0.22);
      addPart(procHull, boxGeo, trimMat, 0, 0.40, -1.22, 0.10, 0, 0, 0.26, 0.045, 1.25);
      addPart(procHull, boxGeo, accentMat, 0, 0.28, -2.18, -Math.PI / 2, 0, 0, 0.14, 0.42, 0.10);
    }

    // Wings by archetype
    const wingSpan = arch === 'delta' ? 1.15 : arch === 'heavy' ? 0.92 : 0.82;
    const sweep = arch === 'interceptor' ? 0.35 : arch === 'delta' ? -0.52 : -0.25;
    for (const s of [-1, 1]) {
      addPart(procHull, boxGeo, hullMat, s * (0.58 + wingSpan * 0.4), 0.26, 0.42, 0, s * sweep, -s * 0.06, wingSpan, 0.09, 1.28);
      addPart(procHull, boxGeo, trimMat, s * (0.58 + wingSpan * 0.45), 0.31, 0.45, 0, s * sweep, -s * 0.06, wingSpan * 0.65, 0.03, 0.82);
      addPart(procHull, boxGeo, accentMat, s * (0.58 + wingSpan * 0.85), 0.35, 0.65, 0, 0, s * 0.25, 0.07, 0.32, 0.85);
      addPart(procHull, boxGeo, glowMat, s * (0.58 + wingSpan * 0.88), 0.46, 0.66, 0, 0, s * 0.25, 0.03, 0.05, 0.78);

      // Air-brake strakes
      const pivot = new THREE.Group();
      pivot.position.set(s * 0.56, 0.38, 1.05);
      procHull.add(pivot);
      addPart(pivot, boxGeo, accentMat, s * 0.07, 0.10, 0.22, 0.10, 0, -s * 0.16, 0.06, 0.22, 0.60);
      flaps[s < 0 ? 'left' : 'right'] = pivot;
    }

    // Sleek tinted canopy & dorsal fin
    addPart(procHull, sphereGeo, canopyMat, 0, 0.46, -0.05, 0, 0, 0, 0.36, 0.22, 0.72);
    if (arch === 'dart') {
      addPart(procHull, boxGeo, accentMat, 0, 0.66, 0.95, -0.25, 0, 0, 0.07, 0.42, 0.95);
    } else {
      addPart(procHull, boxGeo, trimMat, 0, 0.72, 1.48, 0.10, 0, 0, 1.12, 0.045, 0.28);
      for (const s of [-1, 1]) {
        addPart(procHull, boxGeo, hullMat, s * 0.46, 0.54, 1.38, -0.18, 0, 0, 0.07, 0.32, 0.72);
      }
    }

    // Rear thrusters
    const tOffsets = arch === 'heavy' ? [-0.46, 0, 0.46] : [-0.32, 0.32];
    for (const tx of tOffsets) {
      const nozzle = new THREE.Group();
      nozzle.position.set(tx, 0.31, 1.56);
      body.add(nozzle);
      addPart(nozzle, cylGeo, darkMat, 0, 0, 0, Math.PI / 2, 0, 0, 0.18, 0.30, 0.18);
      const coreMat = new THREE.MeshBasicMaterial({ color: style.glow });
      const core = new THREE.Mesh(new THREE.CircleGeometry(0.13, 12), coreMat);
      core.position.set(0, 0, 0.155);
      nozzle.add(core);

      const flameMat = new THREE.MeshBasicMaterial({
        color: style.glow,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const flameGeo = new THREE.ConeGeometry(0.14, 1.05, 10, 1, true);
      flameGeo.rotateX(Math.PI / 2);
      flameGeo.translate(0, 0, 0.52);
      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.position.set(0, 0, 0.13);
      nozzle.add(flame);

      thrusters.push({ nozzle, core, coreMat, flame, flameMat, side: Math.sign(tx) });
    }
  }

  // Glowing under-chassis anti-gravity hover pads + contact hover-shadow halo
  const antiGravMat = new THREE.MeshBasicMaterial({
    color: style.glow,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const padGeo = new THREE.CircleGeometry(0.24, 12);
  padGeo.rotateX(Math.PI / 2);
  for (const [px, pz] of [[-0.44, -0.78], [0.44, -0.78], [-0.48, 0.88], [0.48, 0.88]]) {
    const pad = new THREE.Mesh(padGeo, antiGravMat);
    pad.position.set(px, 0.06, pz);
    body.add(pad);
  }

  // Soft dark under-craft ground shadow / anti-grav glow disc
  const shadowMat = new THREE.MeshBasicMaterial({
    color: '#060812',
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -4,
  });
  const shadowGeo = new THREE.CircleGeometry(1.45, 18);
  shadowGeo.rotateX(-Math.PI / 2);
  shadowGeo.scale(0.88, 1, 1.65);
  const groundShadow = new THREE.Mesh(shadowGeo, shadowMat);
  groundShadow.position.y = -0.18;
  root.add(groundShadow);

  // Pilot: Little Bean in the Bone Falcon!
  let pilot = null;
  let glbPilot = null;
  if (isHero || id === 'bean') {
    pilot = createLittleBean({ lowDetail });
    pilot.root.scale.setScalar(0.92);
    pilot.root.position.set(0, 0.25, 0.08);
    body.add(pilot.root);

    // Upgrade to sculpted fal.ai Cyberpunk Little Bean GLB once loaded!
    loadSculptedGlb('cyber-bean').then((tpl) => {
      if (!tpl) return;
      glbPilot = cloneSculpted(tpl, { targetLen: 1.04, yawOffset: Math.PI });
      glbPilot.position.set(0, 0.78, -0.06);
      body.add(glbPilot);
      if (pilot?.root) pilot.root.visible = false;
    });
  }

  // Upgrade chassis to sculpted fal.ai 3D GLB hover-car once loaded!
  const glbName =
    arch === 'falcon'
      ? 'bone-falcon'
      : arch === 'delta' || arch === 'heavy'
        ? 'rival-delta'
        : 'rival-viper';
  loadSculptedGlb(glbName).then((tpl) => {
    if (!tpl) return;
    const ship = cloneSculpted(tpl, {
      targetLen: arch === 'falcon' ? 4.4 : 4.05,
      tint: arch === 'falcon' ? null : c0,
      yawOffset: arch === 'falcon' ? 0 : Math.PI,
    });
    ship.position.set(0, 0.06, 0.05);
    body.add(ship);
    procHull.visible = false;
    // Tuck procedural nozzle rings slightly inside the sculpted ship's rear nacelles
    for (const th of thrusters) {
      th.nozzle.position.z = 1.38;
      if (th.nozzle.children[0]) th.nozzle.children[0].visible = false;
      if (th.nozzle.children[1]) th.nozzle.children[1].visible = false;
    }
  });

  const baseGlowColor = new THREE.Color(style.glow);
  const boostGlowColor = new THREE.Color('#ff4fa3');
  const padGlowColor = new THREE.Color('#ffe055');
  const phase = (id.charCodeAt(0) || 66) * 0.73;

  // World positions of rear thruster nozzles for FX trails
  const thrusterWorld = thrusters.map(() => new THREE.Vector3());

  function update(carSnap, t = 0, dt = 0.016) {
    if (!carSnap) return;

    const tx = carSnap.tx ?? 0;
    const ty = carSnap.ty ?? 0;
    const tz = carSnap.tz ?? -1;
    const nx = carSnap.nx ?? 0;
    const ny = carSnap.ny ?? 1;
    const nz = carSnap.nz ?? 0;
    const bx = carSnap.bx ?? 1;
    const by = carSnap.by ?? 0;
    const bz = carSnap.bz ?? 0;

    // Basis matrix: local +X -> B, local +Y -> N, local +Z -> -T (so -Z -> +T forward)
    _mTrack.set(
      bx, nx, -tx, 0,
      by, ny, -ty, 0,
      bz, nz, -tz, 0,
      0, 0, 0, 1
    );

    const relYaw = carSnap.relYaw || 0;
    const pitch = carSnap.pitch || 0;
    const roll = carSnap.roll || 0;
    const steer = carSnap.steer || 0;
    const boosting = !!(carSnap.boosting || carSnap.padBoost);

    // Turning right (relYaw > 0) is -Y rotation; pitch > 0 is +X rotation; banking right is -Z rotation
    _euler.set(pitch + (boosting ? 0.035 : 0), -relYaw, -(roll + steer * 0.10), 'YXZ');
    _quat.setFromEuler(_euler);
    _mLocal.makeRotationFromQuaternion(_quat);
    _mTrack.multiply(_mLocal);

    // Subtle anti-grav hover cushion above road surface along N
    const grounded = !carSnap.airborne && (carSnap.h ?? 0) < 0.15;
    const hoverFloat = grounded ? (0.24 + Math.sin(t * 7.5 + phase) * 0.035) : 0.20;
    _pos.set(
      (carSnap.x || 0) + nx * hoverFloat,
      (carSnap.y || 0) + ny * hoverFloat,
      (carSnap.z || 0) + nz * hoverFloat
    );

    root.position.copy(_pos);
    root.quaternion.setFromRotationMatrix(_mTrack);

    // Shadow hugs surface when near road, fades when high airborne
    const alt = Math.max(0, carSnap.h || 0);
    groundShadow.position.y = -(hoverFloat - 0.05) - alt;
    shadowMat.opacity = Math.max(0, 0.44 * (1 - alt / 9));

    // Respawn / invulnerability feedback
    if (carSnap.respawning) {
      const pulse = 0.65 + 0.35 * Math.sin(t * 28);
      root.scale.setScalar(pulse);
    } else if (carSnap.invuln) {
      root.visible = Math.floor(t * 18) % 2 === 0;
      root.scale.setScalar(1);
    } else {
      root.visible = true;
      root.scale.setScalar(1);
    }

    // Articulated air-brake flaps flare outward when drifting/braking
    const ab = carSnap.airBrake || 0;
    const drift = carSnap.driftDir || 0;
    const leftFlare = Math.max(0, -ab) + (drift < 0 ? 0.55 : 0);
    const rightFlare = Math.max(0, ab) + (drift > 0 ? 0.55 : 0);
    if (flaps.left) {
      flaps.left.rotation.y = -leftFlare * 0.55;
      flaps.left.rotation.z = leftFlare * 0.45;
    }
    if (flaps.right) {
      flaps.right.rotation.y = rightFlare * 0.55;
      flaps.right.rotation.z = -rightFlare * 0.45;
    }

    // Thruster flame scaling & boost color shift
    const speedRatio = Math.min(1.5, Math.max(0.05, (carSnap.speed || 0) / 110));
    const flicker = 0.88 + 0.22 * Math.sin(t * 47 + phase);
    const lenScale = (0.35 + speedRatio * 0.85 + (carSnap.boosting ? 0.85 : 0) + (carSnap.padBoost ? 1.15 : 0)) * flicker;
    const radScale = 0.85 + (boosting ? 0.35 : 0);

    _colA.copy(baseGlowColor);
    if (carSnap.padBoost) _colA.lerp(padGlowColor, 0.78);
    else if (carSnap.boosting) _colA.lerp(boostGlowColor, 0.72);

    _colB.copy(_colA).lerp(_colC.set('#ffffff'), boosting ? 0.45 : 0.15);

    for (let i = 0; i < thrusters.length; i++) {
      const th = thrusters[i];
      th.flame.scale.set(radScale, radScale, lenScale);
      th.flameMat.color.copy(_colA);
      th.flameMat.opacity = Math.min(0.98, 0.45 + speedRatio * 0.35 + (boosting ? 0.25 : 0));
      th.coreMat.color.copy(_colB);
    }

    antiGravMat.color.copy(_colA);
    antiGravMat.opacity = 0.52 + 0.28 * Math.sin(t * 14 + phase) + (boosting ? 0.2 : 0);

    // Update Little Bean pilot animations (procedural or sculpted GLB lean/head-turn)
    if (glbPilot) {
      const targetYaw = Math.PI - steer * 0.35;
      const targetPitch = (boosting ? -0.10 : 0) + (carSnap.airborne ? 0.12 : 0) + Math.sin(t * 4.5) * 0.025;
      glbPilot.rotation.y += (targetYaw - glbPilot.rotation.y) * Math.min(1, dt * 10);
      glbPilot.rotation.x += (targetPitch - glbPilot.rotation.x) * Math.min(1, dt * 10);
      glbPilot.rotation.z = -steer * 0.14;
    } else if (pilot) {
      pilot.animate(carSnap, t, dt);
    }

    // Cache world thruster positions after matrix update
    root.updateMatrixWorld(true);
    for (let i = 0; i < thrusters.length; i++) {
      thrusters[i].nozzle.getWorldPosition(thrusterWorld[i]);
    }
  }

  return {
    id,
    root,
    body,
    thrusters,
    thrusterWorld,
    flaps,
    pilot,
    glowColor: style.glow,
    accentColor: c2,
    update,
  };
}
