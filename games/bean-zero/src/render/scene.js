// Main 3D WebGL scene controller for Bean Zero.
// Manages renderer, split-screen scissor/viewports, banked chase cameras,
// title showcase orbit around Little Bean, quality scaling, environment & FX.

import { Spray, lampPulse } from './water.js';
import * as THREE from 'three';
import { TIERS, guessTier, forPlayers, Tuner } from './quality.js';
import { createShip, preloadShips } from './ships.js';
import { Weather } from './weather.js';
import { Props } from './props.js';
import { frameShot } from './cinema.js';
import { buildEnvironment } from './world.js';
import { EffectsManager } from './fx.js';
import { CyberBloom } from './bloom.js';

const BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';

const _vPos = new THREE.Vector3();
const _tone = new THREE.Color();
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

    const forced = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('gfx') : null;
    this.baseTier = forced === null ? guessTier(ua, gpu) : Math.max(0, Math.min(3, Number(forced) || 0));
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

    // Light for the ships: the sun, the sky, and a coloured rim from the glow of the road
    this.sunLight = new THREE.DirectionalLight('#ffffff', 2.4);
    this.rimLight = new THREE.DirectionalLight('#ffffff', 1.3);
    this.skyLight = new THREE.HemisphereLight('#ffffff', '#404060', 1.6);
    this.scene.add(this.sunLight, this.rimLight, this.skyLight);
    preloadShips();

    this.envRT = null;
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
    this.spray = new Spray(this.scene, this.tier);
    this.weather = new Weather(this.scene, TIERS[this.tier].particles);
    this.props = null;
    this.soaked = new Set(); // ships in the water right now
    this.under = [0, 0]; // how far each view is into a tunnel
    this.skyTone = new THREE.Color('#ffffff');
    this.film = null; // { shot, k, who } while a film camera is in charge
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
    for (const m of this.carModels.values()) m.dispose();
    this.carModels.clear();
  }

  _ensureCarModel(carSnap) {
    const key = carSnap.id || `car_${carSnap.index}`;
    let model = this.carModels.get(key);
    if (!model) {
      model = createShip(carSnap);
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
    this.props?.dispose();
    this.props = null;
    this.fx.reset();
    this._clearCars();
    this.trackData = trackData;

    if (this.envRT) {
      this.envRT.dispose();
      this.envRT = null;
      this.scene.environment = null;
    }

    if (trackData) {
      const tid = trackData.id || 'city';
      // Metal on the ships reflects the real sky once its picture has arrived
      const reflect = () => {
        const sky = this.scene.background;
        if (this.trackData?.id !== tid || !sky?.image) return false;
        try {
          const pmrem = new THREE.PMREMGenerator(this.renderer);
          const rt = pmrem.fromEquirectangular(sky);
          pmrem.dispose();
          this.envRT?.dispose();
          this.envRT = rt;
          this.scene.environment = rt.texture;
        } catch {
          // keep the simple reflections
        }
        return true;
      };
      this._reflect = reflect;

      this.fx.setTrackId(tid);
      this.env = buildEnvironment(this.scene, trackData, this.tier);
      const { look, shared } = this.env;
      this.renderer.toneMappingExposure = look.exposure;
      this.sunLight.position.copy(shared.sunDir.value);
      this.sunLight.color.set(look.sun).lerp(new THREE.Color('#ffffff'), 0.35);
      this.rimLight.color.set(look.accent2);
      this.skyLight.color.set(look.sun).lerp(new THREE.Color('#ffffff'), 0.5);
      this.skyLight.groundColor.set(look.ambient);
      this.skyTone = this.skyLight.color.clone();
      this.under = [0, 0];
      this.spray.reset();
      this.weather.setPlace(tid);
      this.props = new Props(this.scene, trackData, this.fx, this.env);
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
    const orbit = reducedMotion ? 0.55 : 0.55 + Math.sin(this.time * 0.22) * 0.25;
    const tall = this.height > this.width;
    const dist = tall ? 8.6 : 6.4;
    const fwdDist = Math.cos(orbit) * dist;
    const sideDist = Math.sin(orbit) * dist;

    _vCamPos
      .copy(_vPos)
      .addScaledVector(_vT, fwdDist)
      .addScaledVector(_vB, sideDist)
      .addScaledVector(_vN, 1.75 + (reducedMotion ? 0 : Math.sin(this.time * 0.31) * 0.35));

    _vLook
      .copy(_vPos)
      .addScaledVector(_vT, 0.2)
      .addScaledVector(_vN, 0.85);

    this.titleCamera.position.copy(_vCamPos);
    this.titleCamera.up.copy(_vN);
    this.titleCamera.lookAt(_vLook);
    this.titleCamera.fov = 42;
    this.titleCamera.aspect = this.width / Math.max(1, this.height);
    // Leaves room for the menu: Bean sits to the right of it, or above it on a tall screen
    this.titleCamera.setViewOffset(this.width, this.height, tall ? 0 : -this.width * 0.19, tall ? this.height * 0.2 : 0, this.width, this.height);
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

    // Trails a jump rather than riding it, so that the ship visibly leaps up the picture
    const lift = carSnap.hopping ? carSnap.h * 0.42 : 0;
    st.lag = (st.lag || 0) + (lift - (st.lag || 0)) * (1 - Math.exp(-14 * dt));
    _vCamPos.addScaledVector(_vN, -st.lag);
    _vLook.addScaledVector(_vN, -st.lag * 1.25);

    // Dynamic FOV: 62 deg -> 76 deg (gentler range when reducedMotion is enabled)
    const maxExtraFov = reducedMotion ? 4 : 14;
    const targetFov = 62 + Math.min(1, speedNorm * 0.60 + (boosting ? 0.40 : 0)) * maxExtraFov;
    st.fov += (targetFov - st.fov) * (1 - Math.exp(-7 * dt));

    cam.fov = st.fov;
    cam.aspect = aspect;
    st.jolt = (st.jolt || 0) * Math.exp(-6 * dt);
    if (st.jolt > 0.01 && !reducedMotion) {
      _vCamPos.addScaledVector(_vB, Math.sin(this.time * 71) * st.jolt * 0.32).addScaledVector(_vN, Math.sin(this.time * 83 + 1) * st.jolt * 0.24);
    }
    cam.position.copy(_vCamPos);
    cam.up.copy(st.up);
    cam.lookAt(_vLook);
    cam.updateProjectionMatrix();
  }

  /** Where Bean looks, in radians to her left: at the camera in the menus and close-ups, or at a rival alongside. */
  _gaze(car, cars) {
    if (this.mode === 'title' || this.film?.shot.type === 'front') {
      const p = this.titleCamera.position, dx = p.x - car.x, dy = p.y - car.y, dz = p.z - car.z;
      const right = dx * car.bx + dy * car.by + dz * car.bz, ahead = dx * car.tx + dy * car.ty + dz * car.tz;
      return -Math.atan2(right, Math.max(1, ahead)) * 0.85;
    }
    const near = cars.find((c) => c.id !== car.id && !c.respawning && Math.abs(c.s - car.s) < 7 && Math.abs(c.d - car.d) < 9 && Math.abs(c.d - car.d) > 2.5);
    return near ? Math.sign(car.d - near.d) * 0.75 : undefined;
  }

  /** Shakes one player's view, 0 to 1. */
  jolt(player, amount) { const st = this.camStates[player]; if (st) st.jolt = Math.min(1, Math.max(st.jolt || 0, amount)); }

  /** Notes how much was drawn, before the glow pass resets the counter. */
  _count() { const { calls, triangles } = this.renderer.info.render; this.cost = { calls, triangles }; }

  _covered(car) { return this.trackData.sampleAt(car.s || 0).tunnel; }

  /** In a tunnel the ships are lit by its lamps, one after another, instead of by the sky. */
  _lightFor(p, car, dt) {
    const { lamp, dim } = this.env.shared, inside = this._covered(car) ? 1 : 0;
    const k = (this.under[p] += (inside - this.under[p]) * (1 - Math.exp(-9 * dt))), beat = lampPulse(this.trackData, car.s || 0) * (0.3 + 0.7 * dim.value);
    this.sunLight.intensity = 2.4 * (1 - 0.86 * k);
    this.rimLight.intensity = 1.3 * (1 - 0.45 * k);
    this.skyLight.intensity = 1.6 + (0.45 + 2.5 * beat - 1.6) * k;
    this.skyLight.color.copy(this.skyTone).lerp(lamp.value, k * 0.75);
    this.scene.environmentIntensity = 1 - 0.7 * k;
  }

  /** Ships ploughing through flood water throw it up; hitting it hard, or landing in it, makes a big splash. */
  _stepSpray(cars, dt) {
    for (const car of cars) {
      const wet = Boolean(car.aqua), was = this.soaked.has(car.id);
      if (wet) {
        const inside = this._covered(car), { lamp, dim } = this.env.shared, glow = inside ? 0.12 + 0.75 * lampPulse(this.trackData, car.s) : 0.3;
        _tone.set('#9fb8d8').multiplyScalar(0.5 + 0.5 * dim.value).lerp(lamp.value, inside ? 0.4 : 0.08).multiplyScalar(0.7 + glow);
        this.spray.plough(car, dt, _tone);
        if (!was) this.spray.plough(car, dt, _tone, car.isPlayer ? 44 : 14);
      }
      if (wet) this.soaked.add(car.id); else this.soaked.delete(car.id);
    }
    this.spray.step(dt);
  }

  /** Weather follows the lap event: heavier rain in a flood, a gale across the road in a sandstorm. */
  _stepWeather(snap, car, dt) {
    const event = snap?.surprises?.event?.id, storm = { flood: 0.8, sandstorm: 1, sandworm: 0.35 }[event] || 0;
    const blowing = snap?.surprises?.hazards?.find((h) => h.kind === 'gust' && Math.abs(h.s - (car.s || 0)) < h.len);
    this.weather.step(dt, storm, blowing ? _vDir.set(car.bx, car.by, car.bz).multiplyScalar((blowing.push || 0) * 7) : null);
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

    if (this._reflect?.()) this._reflect = null;
    if (this.env) {
      const now = simSnapshot?.surprises?.event?.id || null;
      if (now !== this.mood) { this.moodFrom = this.mood; this.mood = now; this.moodAt = 0; }
      this.moodAt = Math.min(1, (this.moodAt ?? 1) + safeDt / 2.5);
      this.env.setMood(this.mood, this.mood ? this.moodAt : 0);
      this.env.update(this.time, safeDt, heroCar);
    }

    for (let i = 0; i < cars.length; i++) {
      const snap = cars[i];
      const model = this._ensureCarModel(snap);
      if (snap.id === 'bean') snap.gaze = this._gaze(snap, cars);
      model.update(snap, this.time, safeDt);
    }

    this._stepWeather(simSnapshot, heroCar, safeDt);
    this.props?.update(simSnapshot, this.time, safeDt);
    this._stepSpray(cars, safeDt);

    const useBloom = Boolean(this.bloom) && this.tier > 0;
    const pr = this.renderer.getPixelRatio();

    if (this.mode === 'title' || this.film) {
      let covered = false;
      if (this.film) {
        const { shot, k, who } = this.film, cam = this.titleCamera, subject = cars.find((c) => c.id === who) || heroCar;
        this.fx.update(cars, this.carModels, this.time, safeDt);
        frameShot(cam, this.trackData, shot, k, subject, this.time);
        // Leaves room for the results panel: to its left, or above it on a tall screen
        if (this.film.aside) {
          const tall = this.height > this.width;
          cam.setViewOffset(this.width, this.height, tall ? 0 : this.width * 0.19, tall ? this.height * 0.24 : 0, this.width, this.height);
        } else cam.clearViewOffset();
        cam.aspect = this.width / Math.max(1, this.height);
        if (cam.aspect < 1) cam.fov = Math.min(95, cam.fov * 1.35);
        cam.updateProjectionMatrix();
        covered = shot.at ? this.trackData.sampleAt(this.trackData.place(shot.at, Array.isArray(shot.k) ? shot.k[0] + (shot.k[1] - shot.k[0]) * k : shot.k ?? 0.5)).tunnel : this._covered(subject);
        if (this.film.cut) { this.weather.views[0].fresh = true; this.film.cut = false; }
      } else {
        this._updateTitleCamera(heroCar, reducedMotion);
        this.fx.updateTitleAtmosphere(heroCar, this.time, safeDt);
      }
      this.weather.look(0, this.titleCamera, covered, safeDt);
      this._lightFor(0, (this.film && cars.find((c) => c.id === this.film.who)) || heroCar, safeDt);
      this.renderer.setScissorTest(false);
      if (useBloom) {
        this.renderer.setRenderTarget(this.bloom.main);
        this.renderer.render(this.scene, this.titleCamera);
        this._count();
        this.bloom.finish();
      } else {
        this.renderer.setRenderTarget(null);
        this.renderer.setViewport(0, 0, this.width, this.height);
        this.renderer.render(this.scene, this.titleCamera);
      }
      return;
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
      this.weather.look(0, this.cameras[0], this._covered(p0), safeDt);
      this._lightFor(0, p0, safeDt);
      this.renderer.setScissorTest(false);
      if (useBloom) {
        this.renderer.setRenderTarget(this.bloom.main);
        this.renderer.render(this.scene, this.cameras[0]);
        this._count();
        this.bloom.finish();
      } else {
        this.renderer.setRenderTarget(null);
        this.renderer.setViewport(0, 0, this.width, this.height);
        this.renderer.render(this.scene, this.cameras[0]);
      }
    } else {
      // Split-screen: side-by-side when w >= h, stacked top/bottom when w < h
      const w = this.width, h = this.height; // the renderer itself allows for reduced resolution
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
        this.weather.look(p, this.cameras[p], this._covered(snap), safeDt);
        this._lightFor(p, snap, safeDt);

        this.renderer.setViewport(vx, vy, vw, vh);
        this.renderer.setScissor(vx, vy, vw, vh);
        this.renderer.render(this.scene, this.cameras[p]);
      }

      this.renderer.setScissorTest(false);
      this._count();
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
      this.scene.environment = null;
    }
    if (this.bloom) {
      this.bloom.dispose();
      this.bloom = null;
    }
    this.props?.dispose();
    this.weather.dispose();
    this.fx.dispose();
    this._clearCars();
    this.renderer.dispose();
  }
}
