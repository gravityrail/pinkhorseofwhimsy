// Visual FX for Bean Zero:
// - Engine plasma light-ribbons trailing behind hover-cars (oriented to banked track basis)
// - Pooled sparks, drift plasma shimmer, landing bursts, and pit-recharge energy motes
// - High-speed peripheral velocity streaks (> 850 km/h)

import * as THREE from 'three';
import { TIERS } from './quality.js';

const _colA = new THREE.Color();
const _colB = new THREE.Color();
const _colBoost = new THREE.Color('#ff4fa3');
const _colPad = new THREE.Color('#ffe45e');

class CarRibbon {
  constructor(scene, baseColor, segments = 32) {
    this.n = segments;
    this.pts = [];
    this.baseColor = new THREE.Color(baseColor || '#00e5ff');
    this.p = new Float32Array(segments * 6); // 2 verts per sample (left, right)
    this.c = new Float32Array(segments * 6);
    const idx = [];
    for (let i = 0; i + 1 < segments; i++) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.p, 3));
    this.geo.setAttribute('color', new THREE.BufferAttribute(this.c, 3));
    this.geo.setIndex(idx);

    this.mat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    this.mesh = new THREE.Mesh(this.geo, this.mat);
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
  }

  reset() {
    this.pts.length = 0;
    this.mesh.visible = false;
  }

  update(carSnap, x, y, z) {
    const speed = carSnap?.speed || 0;
    if (!carSnap || carSnap.respawning || speed < 18) {
      this.reset();
      return;
    }
    this.mesh.visible = true;

    const bx = carSnap.bx ?? 1;
    const by = carSnap.by ?? 0;
    const bz = carSnap.bz ?? 0;
    const nx = carSnap.nx ?? 0;
    const ny = carSnap.ny ?? 1;
    const nz = carSnap.nz ?? 0;
    const tx = carSnap.tx ?? 0;
    const ty = carSnap.ty ?? 0;
    const tz = carSnap.tz ?? -1;

    // Anchor just behind tail nozzles
    const ax = x - tx * 1.9 + nx * 0.25;
    const ay = y - ty * 1.9 + ny * 0.25;
    const az = z - tz * 1.9 + nz * 0.25;

    const head = this.pts[0];
    if (head && Math.hypot(ax - head.x, ay - head.y, az - head.z) > 28) {
      this.pts.length = 0;
    }
    if (!head || Math.hypot(ax - head.x, ay - head.y, az - head.z) > 1.35) {
      this.pts.unshift({ x: ax, y: ay, z: az, bx, by, bz });
      const maxLen = (carSnap.boosting || carSnap.padBoost) ? this.n : Math.max(12, Math.floor(this.n * 0.65));
      if (this.pts.length > maxLen) this.pts.length = maxLen;
    }

    _colA.copy(this.baseColor);
    if (carSnap.padBoost) _colA.lerp(_colPad, 0.78);
    else if (carSnap.boosting) _colA.lerp(_colBoost, 0.72);

    const hw = (carSnap.boosting || carSnap.padBoost) ? 0.56 : 0.36;
    const count = this.pts.length;
    if (count < 2) {
      this.mesh.visible = false;
      return;
    }

    for (let i = 0; i < this.n; i++) {
      const pt = i === 0 ? { x: ax, y: ay, z: az, bx, by, bz } : this.pts[Math.min(i, count - 1)];
      const fade = i < count ? Math.pow(1 - i / Math.max(1, count - 1), 1.65) : 0;
      const w = hw * (0.35 + 0.65 * fade);
      this.p[i * 6 + 0] = pt.x - pt.bx * w;
      this.p[i * 6 + 1] = pt.y - pt.by * w;
      this.p[i * 6 + 2] = pt.z - pt.bz * w;
      this.p[i * 6 + 3] = pt.x + pt.bx * w;
      this.p[i * 6 + 4] = pt.y + pt.by * w;
      this.p[i * 6 + 5] = pt.z + pt.bz * w;

      const intensity = fade * (carSnap.boosting || carSnap.padBoost ? 1.0 : 0.62);
      this.c[i * 6 + 0] = _colA.r * intensity;
      this.c[i * 6 + 1] = _colA.g * intensity;
      this.c[i * 6 + 2] = _colA.b * intensity;
      this.c[i * 6 + 3] = _colA.r * intensity;
      this.c[i * 6 + 4] = _colA.g * intensity;
      this.c[i * 6 + 5] = _colA.b * intensity;
    }

    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.color.needsUpdate = true;
  }

  dispose(scene) {
    scene.remove(this.mesh);
    this.geo.dispose();
    this.mat.dispose();
  }
}

export class EffectsManager {
  constructor(scene, tier = 2) {
    this.scene = scene;
    this.tier = tier;
    const tierCfg = TIERS[Math.max(0, Math.min(TIERS.length - 1, tier | 0))] || TIERS[2];
    this.maxParticles = Math.max(120, Math.round(480 * tierCfg.particles));
    this.speedLinesEnabled = !!tierCfg.speedLines;

    this.pIdx = 0;
    this.aliveCount = 0;
    this.pos = new Float32Array(this.maxParticles * 3).fill(-9999);
    this.col = new Float32Array(this.maxParticles * 4);
    this.size = new Float32Array(this.maxParticles);
    this.data = Array.from({ length: this.maxParticles }, () => ({
      life: 0, max: 1, vx: 0, vy: 0, vz: 0, size: 1, a: 1, grav: 0,
    }));

    this.pGeo = new THREE.BufferGeometry();
    this.pGeo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.pGeo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 4));
    this.pGeo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1));

    this.pMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uScale: { value: 650 } },
      vertexShader: /* glsl */ `
        attribute vec4 aColor;
        attribute float aSize;
        varying vec4 vCol;
        uniform float uScale;
        void main() {
          vCol = aColor;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * uScale / max(1.0, -mv.z), 1.5, 64.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec4 vCol;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          float glow = smoothstep(0.5, 0.08, d);
          gl_FragColor = vec4(vCol.rgb, vCol.a * glow);
        }
      `,
    });
    this.points = new THREE.Points(this.pGeo, this.pMat);
    this.points.frustumCulled = false;
    this.scene.add(this.points);

    // Per-car engine ribbons & prev-frame airborne flags
    this.ribbons = new Map();
    this.wasAirborne = new Map();

    // Peripheral high-speed velocity streak lines (camera-space ring)
    const streakCount = 72;
    const sPos = new Float32Array(streakCount * 6);
    const sCol = new Float32Array(streakCount * 6);
    this.streakSeeds = [];
    for (let i = 0; i < streakCount; i++) {
      const a = (i / streakCount) * Math.PI * 2 + (i % 3) * 0.07;
      const r = 1.45 + (i % 5) * 0.22;
      const z0 = -2.2 - (i % 7) * 0.55;
      const len = 0.75 + (i % 4) * 0.35;
      this.streakSeeds.push({ a, r, z0, len });
      const c = i % 3 === 0 ? _colA.set('#00f2ff') : i % 3 === 1 ? _colA.set('#ffffff') : _colA.set('#ff66b8');
      sCol[i * 6 + 0] = c.r * 0.15; sCol[i * 6 + 1] = c.g * 0.15; sCol[i * 6 + 2] = c.b * 0.15;
      sCol[i * 6 + 3] = c.r;        sCol[i * 6 + 4] = c.g;        sCol[i * 6 + 5] = c.b;
    }
    this.sGeo = new THREE.BufferGeometry();
    this.sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    this.sGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3));
    this.sMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
      fog: false,
    });
    this.speedLines = new THREE.LineSegments(this.sGeo, this.sMat);
    this.speedLines.frustumCulled = false;
    this.speedLines.renderOrder = 99;
    this.speedLines.visible = false;
  }

  setViewportHeight(h) {
    this.pMat.uniforms.uScale.value = Math.max(300, h * 0.85);
  }

  setTier(tier) {
    this.tier = tier;
    const tierCfg = TIERS[Math.max(0, Math.min(TIERS.length - 1, tier | 0))] || TIERS[2];
    this.speedLinesEnabled = !!tierCfg.speedLines;
  }

  spawn(x, y, z, vx, vy, vz, size, life, r, g, b, a = 0.9, grav = 0) {
    const k = this.pIdx = (this.pIdx + 1) % this.maxParticles;
    const d = this.data[k];
    d.life = life;
    d.max = life;
    d.vx = vx;
    d.vy = vy;
    d.vz = vz;
    d.size = size;
    d.a = a;
    d.grav = grav;
    this.pos[k * 3 + 0] = x;
    this.pos[k * 3 + 1] = y;
    this.pos[k * 3 + 2] = z;
    this.col[k * 4 + 0] = r;
    this.col[k * 4 + 1] = g;
    this.col[k * 4 + 2] = b;
    this.col[k * 4 + 3] = a;
    this.size[k] = size;
    this.aliveCount = 1;
  }

  reset() {
    this.pos.fill(-9999);
    for (let i = 0; i < this.maxParticles; i++) this.data[i].life = 0;
    this.aliveCount = 0;
    this.points.visible = false;
    for (const r of this.ribbons.values()) r.dispose(this.scene);
    this.ribbons.clear();
    this.wasAirborne.clear();
    this.speedLines.visible = false;
  }

  /**
   * Updates car ribbons and emits sparks/boost/recharge particles for all visible cars.
   */
  update(carsSnap, carModels, t, dt) {
    if (carsSnap && carModels) {
      for (let i = 0; i < carsSnap.length; i++) {
        const snap = carsSnap[i];
        const model = carModels.get(snap.id || snap.index);
        if (!model) continue;

        let ribbon = this.ribbons.get(snap.id || i);
        if (!ribbon) {
          ribbon = new CarRibbon(this.scene, model.glowColor, this.tier === 0 ? 18 : 32);
          this.ribbons.set(snap.id || i, ribbon);
        }
        ribbon.update(snap, snap.x, snap.y, snap.z);

        const prevAir = this.wasAirborne.get(snap.id || i) || false;
        this.wasAirborne.set(snap.id || i, !!snap.airborne);

        // Landing energy puff
        if (prevAir && !snap.airborne) {
          for (let p = 0; p < 8; p++) {
            const a = (p / 8) * Math.PI * 2;
            this.spawn(
              snap.x + snap.bx * Math.cos(a) * 1.1,
              snap.y + 0.25,
              snap.z + snap.bz * Math.cos(a) * 1.1,
              Math.cos(a) * 7, 2.5 + Math.random() * 2, Math.sin(a) * 7,
              0.75, 0.28, 0.3, 0.9, 1.0, 0.85, 6
            );
          }
        }

        // Wall-scrape sparks
        if (snap.scraping) {
          const side = Math.sign(snap.d || 1);
          const sx = snap.x + snap.bx * side * 1.1 + snap.nx * 0.35;
          const sy = snap.y + snap.by * side * 1.1 + snap.ny * 0.35;
          const sz = snap.z + snap.bz * side * 1.1 + snap.nz * 0.35;
          for (let s = 0; s < 3; s++) {
            this.spawn(
              sx, sy, sz,
              -snap.bx * side * (4 + Math.random() * 8) - snap.tx * 8,
              3 + Math.random() * 6,
              -snap.bz * side * (4 + Math.random() * 8) - snap.tz * 8,
              0.55, 0.22 + Math.random() * 0.14,
              1.0, 0.72 + Math.random() * 0.28, 0.2, 0.95, 14
            );
          }
        }

        // Drift / air-brake plasma shimmer
        if ((snap.driftDir || Math.abs(snap.airBrake || 0) > 0.25) && !snap.airborne && Math.random() < 0.75) {
          const side = snap.driftDir ? -snap.driftDir : -Math.sign(snap.airBrake || 1);
          this.spawn(
            snap.x + snap.bx * side * 0.95 - snap.tx * 1.2 + snap.nx * 0.2,
            snap.y + snap.by * side * 0.95 - snap.ty * 1.2 + snap.ny * 0.2,
            snap.z + snap.bz * side * 0.95 - snap.tz * 1.2 + snap.nz * 0.2,
            (Math.random() - 0.5) * 3 - snap.tx * 6,
            1.5 + Math.random() * 2,
            (Math.random() - 0.5) * 3 - snap.tz * 6,
            0.55, 0.20, 0.2, 0.95, 1.0, 0.7, 2
          );
        }

        // Pit recharge rising motes
        if (snap.recharging && Math.random() < 0.65) {
          const off = (Math.random() - 0.5) * 2.2;
          this.spawn(
            snap.x + snap.bx * off,
            snap.y + 0.15,
            snap.z + snap.bz * off,
            0, 6 + Math.random() * 4, 0,
            0.65, 0.34, 0.15, 1.0, 0.75, 0.9, -2
          );
        }

        // Boost thruster plasma burst particles
        if ((snap.boosting || snap.padBoost) && Math.random() < (snap.isPlayer ? 0.85 : 0.35)) {
          const tw = model.thrusterWorld?.[Math.floor(Math.random() * (model.thrusterWorld.length || 1))];
          if (tw) {
            _colB.set(snap.padBoost ? '#ffe055' : '#ff4fa3');
            this.spawn(
              tw.x + (Math.random() - 0.5) * 0.2,
              tw.y + (Math.random() - 0.5) * 0.2,
              tw.z + (Math.random() - 0.5) * 0.2,
              -snap.tx * 14 + (Math.random() - 0.5) * 2.5,
              -snap.ty * 14 + (Math.random() - 0.5) * 2.5,
              -snap.tz * 14 + (Math.random() - 0.5) * 2.5,
              0.85, 0.18, _colB.r, _colB.g, _colB.b, 0.85, 0
            );
          }
        }
      }
    }

    // Step particles
    if (!this.aliveCount) {
      this.points.visible = false;
      return;
    }
    this.points.visible = true;
    this.aliveCount = 0;

    for (let k = 0; k < this.maxParticles; k++) {
      const d = this.data[k];
      if (d.life <= 0) continue;
      this.aliveCount++;
      d.life -= dt;
      if (d.life <= 0) {
        this.pos[k * 3 + 1] = -9999;
        continue;
      }
      d.vy -= d.grav * dt;
      this.pos[k * 3 + 0] += d.vx * dt;
      this.pos[k * 3 + 1] += d.vy * dt;
      this.pos[k * 3 + 2] += d.vz * dt;
      const frac = d.life / d.max;
      this.col[k * 4 + 3] = d.a * frac;
      this.size[k] = d.size * (0.55 + 0.45 * frac);
    }
    this.pGeo.attributes.position.needsUpdate = true;
    this.pGeo.attributes.aColor.needsUpdate = true;
    this.pGeo.attributes.aSize.needsUpdate = true;
  }

  /**
   * Positions & animates peripheral high-speed velocity streaks directly in front of the active camera.
   */
  attachSpeedLinesToCamera(camera, speedKmh, boosting, t, reducedMotion = false) {
    if (!this.speedLinesEnabled || reducedMotion || speedKmh < 850) {
      this.speedLines.visible = false;
      if (this.speedLines.parent) this.speedLines.parent.remove(this.speedLines);
      return;
    }
    if (this.speedLines.parent !== camera) {
      camera.add(this.speedLines);
    }
    this.speedLines.visible = true;
    const strength = Math.min(1, (speedKmh - 850) / 850) * (boosting ? 1.0 : 0.72);
    this.sMat.opacity = 0.22 + strength * 0.55;

    const arr = this.sGeo.attributes.position.array;
    const speedFactor = 4.5 + strength * 7.5;
    for (let i = 0; i < this.streakSeeds.length; i++) {
      const sd = this.streakSeeds[i];
      const prog = ((t * speedFactor + i * 0.137) % 1);
      const zFront = sd.z0 + prog * 2.1;
      const zBack = zFront - sd.len * (0.7 + strength * 0.8);
      const r = sd.r + prog * 0.55;
      const cx = Math.cos(sd.a) * r;
      const cy = Math.sin(sd.a) * r * 0.68;
      arr[i * 6 + 0] = cx * 0.88;
      arr[i * 6 + 1] = cy * 0.88;
      arr[i * 6 + 2] = zBack;
      arr[i * 6 + 3] = cx;
      arr[i * 6 + 4] = cy;
      arr[i * 6 + 5] = zFront;
    }
    this.sGeo.attributes.position.needsUpdate = true;
  }

  dispose() {
    this.reset();
    this.scene.remove(this.points);
    this.pGeo.dispose();
    this.pMat.dispose();
    if (this.speedLines.parent) this.speedLines.parent.remove(this.speedLines);
    this.sGeo.dispose();
    this.sMat.dispose();
  }
}
