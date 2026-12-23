// Main 3D WebGL scene controller for Bean Zero.
// Manages renderer, split-screen scissor/viewports, banked chase cameras,
// title showcase orbit around Little Bean, quality scaling, environment & FX.

import * as THREE from 'three';
import { TIERS, guessTier, forPlayers, Tuner } from './quality.js';
import { createHoverCar } from './models.js';
import { buildEnvironment } from './env.js';
import { EffectsManager } from './fx.js';
import { createCyberEnvMap } from './pbr.js';
import { CyberBloom } from './bloom.js';

const BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';

const _vPos = new THREE.Vector3();
const _vT = new THREE.Vector3();
const _vN = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vDir = new THREE.Vector3();
const _vCamPos = new THREE.Vector3();
const _vLook = new THREE.Vector3();

function makeDefaultSnap(trackData) {
  const f = trackData?.sampleAt ? trackData.sampleAt(0) : {
    s: 0, x: 0, y: 0, z: 0,
    tx: 0, ty: 0, tz: -1,
    nx: 0, ny: 1, nz: 0,
    bx: 1, by: 0, bz: 0,
  };
  return {
    index: 0,
    id: 'bean',
    isPlayer: true,
    playerIndex: 0,
    s: f.s, d: 0, h: 0,
    x: f.x, y: f.y, z: f.z,
    tx: f.tx, ty: f.ty, tz: f.tz,
    nx: f.nx, ny: f.ny, nz: f.nz,
    bx: f.bx, by: f.by, bz: f.bz,
    relYaw: 0, pitch: 0, roll: 0, steer: 0,
    speed: 0, speedKmh: 0, energy: 100,
    boosting: false, padBoost: false, recharging: false,
    airborne: false, driftDir: 0, airBrake: 0, scraping: false,
    respawning: false, invuln: false,
  };
}

export class GameScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.width = canvas?.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 1280);
    this.height = canvas?.clientHeight || (typeof window !== 'undefined' ? window.innerHeight : 720);

    const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
    let gpu = '';
    try {
      const gl = canvas?.getContext?.('webgl2') || canvas?.getContext?.('webgl');
      const dbg = gl?.getExtension?.('WEBGL_debug_renderer_info');
      if (dbg) gpu = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '';
    } catch {
      gpu = '';
    }

    this.baseTier = guessTier(ua, gpu);
    this.tier = this.baseTier;
    this.tuner = new Tuner(this.tier, 1.0);
    this.playerCount = 1;
    this.mode = 'title';
    this.time = 0;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: TIERS[this.tier]?.antialias ?? true,
      powerPreference: 'high-performance',
    });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = (TIERS[this.tier]?.shadow || 0) > 0;

    this.scene = new THREE.Scene();

    this.titleCamera = new THREE.PerspectiveCamera(48, this.width / Math.max(1, this.height), 0.25, 4200);
    this.cameras = [
      new THREE.PerspectiveCamera(62, this.width / Math.max(1, this.height), 0.25, 4200),
      new THREE.PerspectiveCamera(62, this.width / Math.max(1, this.height), 0.25, 4200),
    ];
    this.scene.add(this.titleCamera, this.cameras[0], this.cameras[1]);

    // Dramatic 3-point cyberpunk showcase lighting rig for Little Bean & Bone Falcon + dynamic race car light
    this.heroLight = new THREE.PointLight('#fff6ea', 5.2, 18, 1.3);
    this.heroRimCyan = new THREE.PointLight('#00f5ff', 6.5, 16, 1.4);
    this.heroRimPink = new THREE.PointLight('#ff2fa6', 6.0, 16, 1.4);
    this.raceCarLight = new THREE.PointLight('#00f0ff', 5.5, 22, 1.5);
    this.raceCarLight.visible = false;
    this.scene.add(this.heroLight, this.heroRimCyan, this.heroRimPink, this.raceCarLight);

    this.envRT = null;
    this.skyLoader = new THREE.TextureLoader();
    this.bloom = null;
    try {
      this.bloom = new CyberBloom(this.renderer);
    } catch {
      this.bloom = null;
    }

    this.camStates = [
      { dir: new THREE.Vector3(0, 0, -1), up: new THREE.Vector3(0, 1, 0), backDist: 5.1, fov: 62, init: false },
      { dir: new THREE.Vector3(0, 0, -1), up: new THREE.Vector3(0, 1, 0), backDist: 5.1, fov: 62, init: false },
    ];

    this.env = null;
    this.trackData = null;
    this.carsGroup = new THREE.Group();
    this.scene.add(this.carsGroup);
    this.carModels = new Map(); // key: car.id (or index) -> hoverCar instance

    this.fx = new EffectsManager(this.scene, this.tier);
    this.resize(this.width, this.height);
  }

  setMode(mode) {
    this.mode = mode === 'race' ? 'race' : 'title';
    if (this.mode === 'race') {
      this.camStates[0].init = false;
      this.camStates[1].init = false;
    } else {
      this.fx.reset();
    }
  }

  resize(width, height) {
    this.width = Math.max(1, Math.round(width));
    this.height = Math.max(1, Math.round(height));
    const dpr = typeof window !== 'undefined' ? (window.devicePixelRatio || 1) : 1;
    this.renderer.setPixelRatio(this.tuner.effectivePixelRatio(dpr));
    this.renderer.setSize(this.width, this.height, false);
    if (this.bloom) {
      const pr = this.renderer.getPixelRatio();
      this.bloom.resize(Math.round(this.width * pr), Math.round(this.height * pr));
    }
    this.fx.setViewportHeight(this.height);
  }

  setQuality(tier) {
    const t = Math.max(0, Math.min(TIERS.length - 1, tier | 0));
    this.baseTier = t;
    this.tier = forPlayers(t, this.playerCount);
    this.tuner = new Tuner(this.tier, 1.0);
    this.renderer.shadowMap.enabled = (TIERS[this.tier]?.shadow || 0) > 0;
    this.fx.setTier(this.tier);
    this.resize(this.width, this.height);
    if (this.trackData) {
      this.loadTrack(this.trackData);
    }
  }

  setSplitScreen(playerCount) {
    const n = playerCount === 2 ? 2 : 1;
    if (this.playerCount !== n) {
      this.playerCount = n;
      const nextTier = forPlayers(this.baseTier, n);
      if (nextTier !== this.tier) {
        this.tier = nextTier;
        this.tuner.tier = nextTier;
        this.fx.setTier(nextTier);
      }
      this.camStates[0].init = false;
      this.camStates[1].init = false;
      this.resize(this.width, this.height);
    }
  }

  _clearCars() {
    const geos = new Set();
    const mats = new Set();
    for (const m of this.carModels.values()) {
      if (m.root) {
        m.root.traverse((obj) => {
          if (obj.geometry) geos.add(obj.geometry);
          if (obj.material) {
            if (Array.isArray(obj.material)) {
              for (const mat of obj.material) mats.add(mat);
            } else {
              mats.add(obj.material);
            }
          }
        });
        this.carsGroup.remove(m.root);
      }
    }
    for (const g of geos) g.dispose();
    for (const mat of mats) mat.dispose();
    this.carModels.clear();
  }

  _ensureCarModel(carSnap) {
    const key = carSnap.id || `car_${carSnap.index}`;
    let model = this.carModels.get(key);
    if (!model) {
      const lowDetail = !!TIERS[this.tier]?.lowDetail;
      const isHero = carSnap.id === 'bean' || carSnap.playerIndex === 0;
      model = createHoverCar(carSnap, { isHero, lowDetail });
      this.carModels.set(key, model);
      this.carsGroup.add(model.root);
    }
    return model;
  }

  loadTrack(trackData) {
    if (this.env) {
      this.env.dispose();
      this.env = null;
    }
    this.fx.reset();
    this._clearCars();
    this.trackData = trackData;

    if (this.envRT) {
      this.envRT.dispose();
      this.envRT = null;
    this.skyLoader = new THREE.TextureLoader();
    this.bloom = null;
    try {
      this.bloom = new CyberBloom(this.renderer);
    } catch {
      this.bloom = null;
    }
      this.scene.environment = null;
    }

    if (trackData) {
      const tid = trackData.id || 'city';
      // Immediate procedural cyberpunk HDR environment reflection map (upgraded once painted skybox loads)
      try {
        this.envRT = createCyberEnvMap(this.renderer, tid);
        this.scene.environment = this.envRT.texture;
      } catch {
        this.scene.environment = null;
      }

      // Async load painted 360° cyberpunk skybox -> upgrades both sky dome AND PMREM reflection map!
      this.skyLoader.load(
        `${BASE_URL}art/sky-${tid}.jpg`,
        (tex) => {
          if (this.trackData?.id !== tid) {
            tex.dispose();
            return;
          }
          tex.mapping = THREE.EquirectangularReflectionMapping;
          tex.colorSpace = THREE.SRGBColorSpace;
          this.scene.background = tex;
          if (this.env?.setSkyTexture) this.env.setSkyTexture(tex);
          try {
            const pmrem = new THREE.PMREMGenerator(this.renderer);
            pmrem.compileEquirectangularShader();
            const rt = pmrem.fromEquirectangular(tex);
            pmrem.dispose();
            if (this.envRT) this.envRT.dispose();
            this.envRT = rt;
            this.scene.environment = rt.texture;
          } catch {
            // keep procedural env map
          }
        },
        undefined,
        () => {}
      );

      this.fx.setTrackId(tid);
      this.env = buildEnvironment(this.scene, trackData, this.tier);
      // Pre-create hero Bone Falcon + Little Bean so title showcase is ready immediately
      const heroSnap = makeDefaultSnap(trackData);
      const heroModel = this._ensureCarModel(heroSnap);
      heroModel.update(heroSnap, this.time, 0.016);
    }

    this.camStates[0].init = false;
    this.camStates[1].init = false;
  }

  _updateTitleCamera(heroSnap, reducedMotion) {
    _vT.set(heroSnap.tx ?? 0, heroSnap.ty ?? 0, heroSnap.tz ?? -1).normalize();
    _vN.set(heroSnap.nx ?? 0, heroSnap.ny ?? 1, heroSnap.nz ?? 0).normalize();
    _vB.set(heroSnap.bx ?? 1, heroSnap.by ?? 0, heroSnap.bz ?? 0).normalize();
    _vPos.set(heroSnap.x || 0, heroSnap.y || 0, heroSnap.z || 0);

    // Dramatic front-3/4 showcase framing Little Bean, her purple collar/bone tag & Bone Falcon
    const orbit = reducedMotion ? 0.42 : (0.45 + Math.sin(this.time * 0.42) * 0.32);
    const dist = 3.55;
    const fwdDist = Math.cos(orbit) * dist;
    const sideDist = Math.sin(orbit) * dist;

    _vCamPos
      .copy(_vPos)
      .addScaledVector(_vT, fwdDist)
      .addScaledVector(_vB, sideDist)
      .addScaledVector(_vN, 1.32);

    _vLook
      .copy(_vPos)
      .addScaledVector(_vT, 0.15)
      .addScaledVector(_vN, 0.72);

    this.titleCamera.position.copy(_vCamPos);
    this.titleCamera.up.copy(_vN);
    this.titleCamera.lookAt(_vLook);
    this.titleCamera.aspect = this.width / Math.max(1, this.height);
    this.titleCamera.updateProjectionMatrix();

    // Keep 3-point cyberpunk showcase rig framing Little Bean, her wrap-around visor & pink mohawk
    this.heroLight.visible = true;
    this.heroLight.position
      .copy(_vPos)
      .addScaledVector(_vT, 2.3)
      .addScaledVector(_vB, sideDist * 0.45)
      .addScaledVector(_vN, 2.5);

    this.heroRimCyan.visible = true;
    this.heroRimCyan.position
      .copy(_vPos)
      .addScaledVector(_vT, -1.6)
      .addScaledVector(_vB, -2.4)
      .addScaledVector(_vN, 1.9);

    this.heroRimPink.visible = true;
    this.heroRimPink.position
      .copy(_vPos)
      .addScaledVector(_vT, -1.2)
      .addScaledVector(_vB, 2.6)
      .addScaledVector(_vN, 1.6);

    this.raceCarLight.visible = false;
  }

  _updateChaseCamera(camIdx, carSnap, simState, countdownTimer, dt, aspect, reducedMotion) {
    const cam = this.cameras[camIdx];
    const st = this.camStates[camIdx];

    _vT.set(carSnap.tx ?? 0, carSnap.ty ?? 0, carSnap.tz ?? -1).normalize();
    _vN.set(carSnap.nx ?? 0, carSnap.ny ?? 1, carSnap.nz ?? 0).normalize();
    _vB.set(carSnap.bx ?? 1, carSnap.by ?? 0, carSnap.bz ?? 0).normalize();
    _vPos.set(carSnap.x || 0, carSnap.y || 0, carSnap.z || 0);

    // Subtle yaw alignment toward craft heading
    const yawLead = (carSnap.relYaw || 0) * 0.42;
    _vDir.copy(_vT).multiplyScalar(Math.cos(yawLead)).addScaledVector(_vB, Math.sin(yawLead)).normalize();

    const speedKmh = carSnap.speedKmh ?? (Math.max(0, carSnap.speed || 0) * 10.8);
    const speedNorm = Math.min(1.4, speedKmh / 1100);
    const boosting = !!(carSnap.boosting || carSnap.padBoost);

    // Locked-distance chase camera: ship NEVER flies away from camera at high speed!
    // Smoothly damps local heading, up-vector, and gentle boost pullback (5.05m -> 5.85m).
    const targetBackDist = 5.05 + (boosting ? 0.58 : 0) + Math.min(1, speedNorm) * 0.22;
    const upDist = 2.02;

    if (!st.init) {
      st.dir.copy(_vDir);
      st.up.copy(_vN);
      st.backDist = targetBackDist;
      st.fov = 62;
      st.init = true;
    } else {
      const kDir = 1 - Math.exp(-12 * dt);
      const kUp = 1 - Math.exp(-9 * dt);
      const kDist = 1 - Math.exp(-7 * dt);
      st.dir.lerp(_vDir, kDir).normalize();
      st.up.lerp(_vN, kUp).normalize();
      st.backDist += (targetBackDist - st.backDist) * kDist;
    }

    if (simState === 'countdown' && !reducedMotion) {
      // Sweep cleanly from front-3/4 grid hero shot around to chase cam as countdown finishes
      const tNorm = Math.max(0, Math.min(1, (countdownTimer ?? 0) / 3.0));
      const sweepAngle = tNorm * Math.PI * 0.82;
      _vCamPos
        .copy(_vPos)
        .addScaledVector(_vT, -Math.cos(sweepAngle) * (st.backDist * 0.92))
        .addScaledVector(_vB, Math.sin(sweepAngle) * 4.0)
        .addScaledVector(st.up, upDist * (1 - tNorm * 0.20));
      _vLook.copy(_vPos).addScaledVector(_vT, 3.5 * (1 - tNorm)).addScaledVector(st.up, 0.82);
    } else {
      // Exact relative anchor to interpolated car position => zero longitudinal lag, zero judder!
      _vCamPos
        .copy(_vPos)
        .addScaledVector(st.dir, -st.backDist)
        .addScaledVector(st.up, upDist);
      _vLook
        .copy(_vPos)
        .addScaledVector(st.dir, 14.0)
        .addScaledVector(st.up, 0.78);
    }

    // Keep chase camera cleanly above the banked track plane on crests/dips
    if (!carSnap.respawning && this.trackData?.sampleAt) {
      const camFrame = this.trackData.sampleAt((carSnap.s ?? 0) - st.backDist);
      if (!camFrame.gap) {
        const dx = _vCamPos.x - camFrame.x;
        const dy = _vCamPos.y - camFrame.y;
        const dz = _vCamPos.z - camFrame.z;
        const clearance = dx * camFrame.nx + dy * camFrame.ny + dz * camFrame.nz;
        if (clearance < 1.35) {
          const lift = 1.35 - clearance;
          _vCamPos.x += camFrame.nx * lift;
          _vCamPos.y += camFrame.ny * lift;
          _vCamPos.z += camFrame.nz * lift;
        }
      }
    }

    // Dynamic FOV: 62 deg -> 76 deg (gentler range when reducedMotion is enabled)
    const maxExtraFov = reducedMotion ? 4 : 14;
    const targetFov = 62 + Math.min(1, speedNorm * 0.60 + (boosting ? 0.40 : 0)) * maxExtraFov;
    st.fov += (targetFov - st.fov) * (1 - Math.exp(-7 * dt));

    cam.fov = st.fov;
    cam.aspect = aspect;
    cam.position.copy(_vCamPos);
    cam.up.copy(st.up);
    cam.lookAt(_vLook);
    cam.updateProjectionMatrix();
  }

  render(simSnapshot, dt = 0.016, reducedMotion = false) {
    const safeDt = Math.min(0.05, Math.max(0.001, dt || 0.016));
    this.time += safeDt;

    if (this.tuner.record(safeDt)) {
      const dpr = typeof window !== 'undefined' ? (window.devicePixelRatio || 1) : 1;
      this.renderer.setPixelRatio(this.tuner.effectivePixelRatio(dpr));
      if (this.tuner.tier !== this.tier) {
        this.tier = this.tuner.tier;
        this.fx.setTier(this.tier);
      }
    }

    const cars = simSnapshot?.cars?.length ? simSnapshot.cars : [makeDefaultSnap(this.trackData)];
    const heroCar = cars.find((c) => c.id === 'bean' || c.playerIndex === 0) || cars[0];

    if (this.env) {
      this.env.update(this.time, safeDt, heroCar);
    }

    for (let i = 0; i < cars.length; i++) {
      const snap = cars[i];
      const model = this._ensureCarModel(snap);
      model.update(snap, this.time, safeDt);
    }

    const useBloom = false; // temporary check to isolate bloom vs GLB/skybox
    const pr = this.renderer.getPixelRatio();

    if (this.mode === 'title') {
      this._updateTitleCamera(heroCar, reducedMotion);
      this.fx.updateTitleAtmosphere(heroCar, this.time, safeDt);
      this.fx.attachWeatherToCamera(this.titleCamera, 120, this.time, reducedMotion);
      this.renderer.setScissorTest(false);
      if (useBloom) {
        this.renderer.setRenderTarget(this.bloom.main);
        this.renderer.render(this.scene, this.titleCamera);
        this.bloom.finish();
      } else {
        this.renderer.setRenderTarget(null);
        this.renderer.setViewport(0, 0, this.width, this.height);
        this.renderer.render(this.scene, this.titleCamera);
      }
      return;
    }

    this.heroLight.visible = false;
    this.heroRimCyan.visible = false;
    this.heroRimPink.visible = false;

    // Dynamic headlight/thruster glow light riding with player 1's Bone Falcon
    if (heroCar) {
      this.raceCarLight.visible = true;
      this.raceCarLight.position.set(
        (heroCar.x || 0) + (heroCar.nx || 0) * 1.4,
        (heroCar.y || 0) + (heroCar.ny || 1) * 1.4,
        (heroCar.z || 0) + (heroCar.nz || 0) * 1.4
      );
      this.raceCarLight.color.set(heroCar.padBoost ? '#ffe055' : heroCar.boosting ? '#ff2fa6' : '#00f0ff');
      this.raceCarLight.intensity = (heroCar.boosting || heroCar.padBoost) ? 9.5 : 5.5;
    }

    this.fx.update(cars, this.carModels, this.time, safeDt);

    const players = [];
    for (let p = 0; p < this.playerCount; p++) {
      const found = cars.find((c) => c.isPlayer && c.playerIndex === p) || cars[p] || cars[0];
      players.push(found);
    }

    if (this.playerCount === 1) {
      const p0 = players[0];
      const aspect = this.width / Math.max(1, this.height);
      this._updateChaseCamera(0, p0, simSnapshot?.state, simSnapshot?.countdownTimer, safeDt, aspect, reducedMotion);
      this.fx.attachWeatherToCamera(this.cameras[0], p0.speedKmh || 0, this.time, reducedMotion);
      this.fx.attachSpeedLinesToCamera(
        this.cameras[0],
        p0.speedKmh || 0,
        !!(p0.boosting || p0.padBoost),
        this.time,
        reducedMotion
      );
      this.renderer.setScissorTest(false);
      if (useBloom) {
        this.renderer.setRenderTarget(this.bloom.main);
        this.renderer.render(this.scene, this.cameras[0]);
        this.bloom.finish();
      } else {
        this.renderer.setRenderTarget(null);
        this.renderer.setViewport(0, 0, this.width, this.height);
        this.renderer.render(this.scene, this.cameras[0]);
      }
    } else {
      // Split-screen: side-by-side when w >= h, stacked top/bottom when w < h
      const w = useBloom ? this.bloom.main.width : this.width;
      const h = useBloom ? this.bloom.main.height : this.height;
      const sideBySide = w >= h;
      this.renderer.setRenderTarget(useBloom ? this.bloom.main : null);
      this.renderer.setScissorTest(true);

      for (let p = 0; p < 2; p++) {
        const snap = players[p];
        let vx, vy, vw, vh;
        if (sideBySide) {
          const halfW = Math.floor(w / 2);
          vx = p === 0 ? 0 : halfW;
          vy = 0;
          vw = p === 0 ? halfW : w - halfW;
          vh = h;
        } else {
          // WebGL y=0 is bottom: P0 on TOP half, P1 on BOTTOM half (matches CSS flex/grid)
          const halfH = Math.floor(h / 2);
          vx = 0;
          vy = p === 0 ? halfH : 0;
          vw = w;
          vh = p === 0 ? h - halfH : halfH;
        }

        const aspect = vw / Math.max(1, vh);
        this._updateChaseCamera(p, snap, simSnapshot?.state, simSnapshot?.countdownTimer, safeDt, aspect, reducedMotion);
        this.fx.attachWeatherToCamera(this.cameras[p], snap.speedKmh || 0, this.time, reducedMotion);
        this.fx.attachSpeedLinesToCamera(
          this.cameras[p],
          snap.speedKmh || 0,
          !!(snap.boosting || snap.padBoost),
          this.time,
          reducedMotion
        );

        this.renderer.setViewport(vx, vy, vw, vh);
        this.renderer.setScissor(vx, vy, vw, vh);
        this.renderer.render(this.scene, this.cameras[p]);
      }

      this.renderer.setScissorTest(false);
      if (useBloom) this.bloom.finish();
    }
  }

  dispose() {
    if (this.env) {
      this.env.dispose();
      this.env = null;
    }
    if (this.envRT) {
      this.envRT.dispose();
      this.envRT = null;
    this.skyLoader = new THREE.TextureLoader();
    this.bloom = null;
    try {
      this.bloom = new CyberBloom(this.renderer);
    } catch {
      this.bloom = null;
    }
      this.scene.environment = null;
    }
    if (this.bloom) {
      this.bloom.dispose();
      this.bloom = null;
    }
    this.fx.dispose();
    this._clearCars();
    this.renderer.dispose();
  }
}
