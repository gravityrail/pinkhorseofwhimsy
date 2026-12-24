// Visual FX for Bean Zero:
// - Engine plasma light-ribbons trailing behind hover-cars (oriented to banked track basis)
// - Pooled high-intensity metallic sparks, drift plasma shimmer, landing bursts, and pit-recharge motes
// - Volumetric alpha-blended smoke / exhaust vapor / cyberpunk street steam plumes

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
    this.p = new Float32Array(segments * 9); // left, middle, right: bright down the middle and nothing at the edges
    this.c = new Float32Array(segments * 9);
    const idx = [];
    for (let i = 0; i + 1 < segments; i++) {
      const a = i * 3;
      idx.push(a, a + 1, a + 3, a + 1, a + 4, a + 3, a + 1, a + 2, a + 4, a + 2, a + 5, a + 4);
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
    // Fades out right in front of the camera, which passes through trails during a jump
    this.mat.onBeforeCompile = (shader) => { shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.a *= smoothstep(2.0, 4.2, 1.0 / gl_FragCoord.w);'); };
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

    const hw = (carSnap.boosting || carSnap.padBoost) ? 0.8 : 0.5;
    const count = this.pts.length;
    if (count < 2) {
      this.mesh.visible = false;
      return;
    }

    for (let i = 0; i < this.n; i++) {
      const pt = i === 0 ? { x: ax, y: ay, z: az, bx, by, bz } : this.pts[Math.min(i, count - 1)];
      const fade = i < count ? Math.pow(1 - i / Math.max(1, count - 1), 1.65) : 0;
      const w = hw * (0.35 + 0.65 * fade);
      const o = i * 9;
      for (let k = 0; k < 3; k++) {
        this.p[o + k * 3] = pt.x + pt.bx * w * (k - 1);
        this.p[o + k * 3 + 1] = pt.y + pt.by * w * (k - 1);
        this.p[o + k * 3 + 2] = pt.z + pt.bz * w * (k - 1);
      }
      // Grows out of the flame rather than starting with a hard edge
      const intensity = fade * Math.min(1, i / 3) * (carSnap.boosting || carSnap.padBoost ? 1.0 : 0.62);
      this.c[o + 3] = _colA.r * intensity;
      this.c[o + 4] = _colA.g * intensity;
      this.c[o + 5] = _colA.b * intensity;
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
          gl_FragColor = vec4(vCol.rgb * 1.6, vCol.a * glow);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    this.points = new THREE.Points(this.pGeo, this.pMat);
    this.points.frustumCulled = false;
    this.scene.add(this.points);

    // --- Volumetric Smoke / Steam / Hover-Wake Mist Pool (normal alpha-blended soft sprites) ---
    this.trackId = 'city';
    this.maxSmoke = Math.max(48, Math.round(160 * tierCfg.particles));
    this.smIdx = 0;
    this.smAlive = 0;
    this.smPos = new Float32Array(this.maxSmoke * 3).fill(-9999);
    this.smCol = new Float32Array(this.maxSmoke * 4);
    this.smSize = new Float32Array(this.maxSmoke);
    this.smData = Array.from({ length: this.maxSmoke }, () => ({
      life: 0, max: 1, vx: 0, vy: 0, vz: 0, size: 2, grow: 1.5, a: 0.35,
    }));

    this.smGeo = new THREE.BufferGeometry();
    this.smGeo.setAttribute('position', new THREE.BufferAttribute(this.smPos, 3));
    this.smGeo.setAttribute('aColor', new THREE.BufferAttribute(this.smCol, 4));
    this.smGeo.setAttribute('aSize', new THREE.BufferAttribute(this.smSize, 1));

    this.smMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uScale: { value: 650 },
      },
      vertexShader: /* glsl */ `
        attribute vec4 aColor;
        attribute float aSize;
        varying vec4 vCol;
        uniform float uScale;
        void main() {
          vCol = aColor;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * uScale / max(1.0, -mv.z), 4.0, 140.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec4 vCol;
        void main() {
          float r = 1.0 - min(1.0, length(gl_PointCoord - 0.5) * 2.0);
          float alpha = r * r * vCol.a * 0.6;
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(vCol.rgb, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    this.smokePoints = new THREE.Points(this.smGeo, this.smMat);
    this.smokePoints.frustumCulled = false;
    this.scene.add(this.smokePoints);

    // Per-car engine ribbons & prev-frame airborne flags
    this.ribbons = new Map();
    this.wasAirborne = new Map();
  }

  setViewportHeight(h) {
    const sc = Math.max(300, h * 0.85);
    this.pMat.uniforms.uScale.value = sc;
    this.smMat.uniforms.uScale.value = sc;
  }

  setTrackId(trackId) {
    this.trackId = trackId || 'city';
  }

  spawnSmoke(x, y, z, vx, vy, vz, size, grow, life, r, g, b, a = 0.28) {
    const k = this.smIdx = (this.smIdx + 1) % this.maxSmoke;
    const d = this.smData[k];
    d.life = life;
    d.max = life;
    d.vx = vx;
    d.vy = vy;
    d.vz = vz;
    d.size = size;
    d.grow = grow;
    d.a = a;
    this.smPos[k * 3 + 0] = x;
    this.smPos[k * 3 + 1] = y;
    this.smPos[k * 3 + 2] = z;
    this.smCol[k * 4 + 0] = r;
    this.smCol[k * 4 + 1] = g;
    this.smCol[k * 4 + 2] = b;
    this.smCol[k * 4 + 3] = a;
    this.smSize[k] = size;
    this.smAlive = 1;
  }

  setTier(tier) {
    this.tier = tier;
    const tierCfg = TIERS[Math.max(0, Math.min(TIERS.length - 1, tier | 0))] || TIERS[2];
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

    this.smPos.fill(-9999);
    for (let i = 0; i < this.maxSmoke; i++) this.smData[i].life = 0;
    this.smAlive = 0;
    this.smokePoints.visible = false;

    for (const r of this.ribbons.values()) r.dispose(this.scene);
    this.ribbons.clear();
    this.wasAirborne.clear();
  }

  /**
   * Emits subtle atmospheric steam/smoke & idle thruster wisps for the title showcase.
   */
  updateTitleAtmosphere(heroSnap, t, dt) {
    if (heroSnap && Math.random() < 0.42) {
      const offX = (Math.random() - 0.5) * 4.2;
      const offZ = (Math.random() - 0.5) * 4.2;
      const isCyan = Math.random() < 0.55;
      this.spawnSmoke(
        (heroSnap.x || 0) + offX,
        (heroSnap.y || 0) + 0.15,
        (heroSnap.z || 0) + offZ,
        (Math.random() - 0.5) * 0.8,
        0.55 + Math.random() * 0.65,
        (Math.random() - 0.5) * 0.8,
        1.1 + Math.random() * 0.9,
        1.6,
        1.6 + Math.random() * 1.1,
        isCyan ? 0.25 : 0.72,
        isCyan ? 0.68 : 0.24,
        isCyan ? 0.88 : 0.62,
        0.16
      );
    }
    this._stepSmoke(dt);
  }

  _stepSmoke(dt) {
    if (!this.smAlive) {
      this.smokePoints.visible = false;
      return;
    }
    this.smokePoints.visible = true;
    this.smAlive = 0;
    for (let k = 0; k < this.maxSmoke; k++) {
      const d = this.smData[k];
      if (d.life <= 0) continue;
      this.smAlive++;
      d.life -= dt;
      if (d.life <= 0) {
        this.smPos[k * 3 + 1] = -9999;
        continue;
      }
      this.smPos[k * 3 + 0] += d.vx * dt;
      this.smPos[k * 3 + 1] += d.vy * dt;
      this.smPos[k * 3 + 2] += d.vz * dt;
      const frac = d.life / d.max;
      const fadeIn = Math.min(1, (1 - frac) * 5);
      this.smCol[k * 4 + 3] = d.a * frac * fadeIn;
      this.smSize[k] = d.size + (1 - frac) * d.grow;
    }
    this.smGeo.attributes.position.needsUpdate = true;
    this.smGeo.attributes.aColor.needsUpdate = true;
    this.smGeo.attributes.aSize.needsUpdate = true;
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

        // Wall-scrape intense metallic spark shower + smoke puff
        if (snap.scraping) {
          const side = Math.sign(snap.d || 1);
          const sx = snap.x + snap.bx * side * 1.15 + snap.nx * 0.35;
          const sy = snap.y + snap.by * side * 1.15 + snap.ny * 0.35;
          const sz = snap.z + snap.bz * side * 1.15 + snap.nz * 0.35;
          for (let s = 0; s < 6; s++) {
            const hot = s % 2 === 0;
            this.spawn(
              sx, sy, sz,
              -snap.bx * side * (5 + Math.random() * 11) - snap.tx * (10 + Math.random() * 8),
              3.5 + Math.random() * 7.5,
              -snap.bz * side * (5 + Math.random() * 11) - snap.tz * (10 + Math.random() * 8),
              hot ? 0.62 : 0.45,
              0.24 + Math.random() * 0.18,
              1.0, hot ? 0.92 : 0.58 + Math.random() * 0.3, hot ? 0.65 : 0.12,
              0.98, 16
            );
          }
          if (Math.random() < 0.5) {
            this.spawnSmoke(sx, sy, sz, -snap.tx * 5, 1.5, -snap.tz * 5, 0.9, 1.8, 0.55, 0.55, 0.58, 0.68, 0.28);
          }
        }

        // Drift / air-brake plasma shimmer + metallic sparks + hover-wake smoke
        if ((snap.driftDir || Math.abs(snap.airBrake || 0) > 0.25) && !snap.airborne && Math.random() < 0.85) {
          const side = snap.driftDir ? -snap.driftDir : -Math.sign(snap.airBrake || 1);
          const dx = snap.x + snap.bx * side * 0.95 - snap.tx * 1.2 + snap.nx * 0.2;
          const dy = snap.y + snap.by * side * 0.95 - snap.ty * 1.2 + snap.ny * 0.2;
          const dz = snap.z + snap.bz * side * 0.95 - snap.tz * 1.2 + snap.nz * 0.2;
          this.spawn(
            dx, dy, dz,
            (Math.random() - 0.5) * 4 - snap.tx * 7,
            1.8 + Math.random() * 2.6,
            (Math.random() - 0.5) * 4 - snap.tz * 7,
            0.58, 0.22, 0.2, 0.95, 1.0, 0.82, 4
          );
          if (Math.random() < 0.45) {
            this.spawn(
              dx, dy, dz,
              snap.bx * side * (3 + Math.random() * 4) - snap.tx * 9,
              2.5 + Math.random() * 3.5,
              snap.bz * side * (3 + Math.random() * 4) - snap.tz * 9,
              0.42, 0.20, 1.0, 0.82, 0.32, 0.95, 14
            );
          }
          if (snap.isPlayer && Math.random() < 0.55) {
            this.spawnSmoke(
              dx, dy, dz,
              -snap.tx * 4 + (Math.random() - 0.5) * 1.5,
              0.9 + Math.random() * 0.8,
              -snap.tz * 4 + (Math.random() - 0.5) * 1.5,
              0.95, 2.2, 0.62,
              this.trackId === 'planet' ? 0.78 : 0.28,
              this.trackId === 'planet' ? 0.44 : 0.65,
              this.trackId === 'planet' ? 0.30 : 0.85,
              0.24
            );
          }
        }

        // High-speed hover-wake mist / exhaust smoke behind player craft
        if (snap.isPlayer && !snap.airborne && (snap.speed || 0) > 45 && Math.random() < (snap.boosting ? 0.65 : 0.30)) {
          const sx = snap.x - snap.tx * 2.1 + (Math.random() - 0.5) * 1.1;
          const sy = snap.y - snap.ty * 2.1 + snap.nx * 0.2;
          const sz = snap.z - snap.tz * 2.1 + (Math.random() - 0.5) * 1.1;
          const isBoost = !!(snap.boosting || snap.padBoost);
          this.spawnSmoke(
            sx, sy, sz,
            -snap.tx * 4 + (Math.random() - 0.5) * 1.5,
            0.7 + Math.random() * 0.9,
            -snap.tz * 4 + (Math.random() - 0.5) * 1.5,
            isBoost ? 1.15 : 0.85,
            isBoost ? 2.6 : 1.7,
            0.55,
            this.trackId === 'planet' ? 0.75 : (isBoost ? 0.78 : 0.25),
            this.trackId === 'planet' ? 0.42 : (isBoost ? 0.28 : 0.52),
            this.trackId === 'planet' ? 0.28 : (isBoost ? 0.68 : 0.76),
            isBoost ? 0.22 : 0.15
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

    this._stepSmoke(dt);

    // Step additive spark/plasma particles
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

  dispose() {
    this.reset();
    this.scene.remove(this.points);
    this.pGeo.dispose();
    this.pMat.dispose();
    this.scene.remove(this.smokePoints);
    this.smGeo.dispose();
    this.smMat.dispose();
  }
}
