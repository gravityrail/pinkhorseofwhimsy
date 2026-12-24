// Things on the road: boost pads, the start line, golden bones, and whatever this lap throws at you.
// The rules decide where everything is (sim/surprises.js); this only draws it.

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { roadPoint } from './road.js';
import { picture } from './world.js';
import { loadModel } from './ships.js';
import { Pool } from './water.js';
import { HOP } from '../sim/surprises.js';

/** A flat patch that follows the road. uv: across 0 to 1, along in metres. */
function patch(track, s0, s1, d, half, h = 0.05, across = 4) {
  const pos = [], uv = [], index = [], rows = Math.max(2, Math.ceil((s1 - s0) / 3)), p = new THREE.Vector3();
  for (let i = 0; i <= rows; i++) {
    const f = track.sampleAt(s0 + ((s1 - s0) * i) / rows);
    for (let k = 0; k <= across; k++) {
      roadPoint(f, d + half * ((k / across) * 2 - 1), h, p);
      pos.push(p.x, p.y, p.z);
      uv.push(k / across, ((s1 - s0) * i) / rows);
      if (i && k) { const a = (i - 1) * (across + 1) + k - 1, b = a + across + 1; index.push(a, a + 1, b, a + 1, b + 1, b); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  return g;
}

const decal = (uniforms, body, extra = {}) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
  uniforms,
  vertexShader: 'varying vec2 q; varying vec3 vW; void main() { q = uv; vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform float time, k, len, dir; uniform vec3 tint; varying vec2 q; varying vec3 vW; ${extra.head || ''}
    void main() { vec4 c = vec4(0.0); ${body} gl_FragColor = c;
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  ...extra.options,
});
const values = (o = {}) => Object.fromEntries(Object.entries({ time: 0, k: 1, len: 1, dir: 1, tint: new THREE.Color('#ffffff'), ...o }).map(([n, value]) => [n, { value }]));

function boneGeometry() {
  const parts = [new THREE.CapsuleGeometry(0.26, 1.3, 6, 14)];
  for (const y of [-0.78, 0.78]) for (const x of [-0.28, 0.28]) parts.push(new THREE.SphereGeometry(0.4, 16, 12).translate(x, y, 0));
  return mergeGeometries(parts).rotateZ(0.7);
}

/** A low road sweeper with a wide steel bumper, as plain solid shapes under a panelled surface. */
function sweeperGeometry() {
  const box = (w, h, l, x, y, z) => new THREE.BoxGeometry(w, h, l).translate(x, y, z);
  return mergeGeometries([box(3.4, 1.1, 5, 0, 0.95, 0), box(2.6, 0.8, 2.6, 0, 1.85, 0.5), box(4.3, 0.5, 0.5, 0, 0.65, 2.7), box(4.3, 0.5, 0.5, 0, 0.65, -2.7), box(0.5, 0.35, 3.8, 1.95, 0.5, 0), box(0.5, 0.35, 3.8, -1.95, 0.5, 0)]);
}
/** A torn-off piece of the station: a cracked drum with its ribs and beams showing. */
function wreckGeometry(seed) {
  const tilt = (g, x, y, z, rx, rz) => g.rotateX(rx).rotateZ(rz).translate(x, y, z);
  const g = mergeGeometries([
    new THREE.CylinderGeometry(1.7, 1.7, 3.4, 20, 4, true, seed % 6, 4.6), new THREE.CylinderGeometry(1.45, 1.45, 3.1, 20, 4, true, seed % 6, 4.6),
    ...[-1.7, 0, 1.7].map((y) => new THREE.TorusGeometry(1.72, 0.17, 8, 24, 5).rotateX(Math.PI / 2).rotateY(-(seed % 6)).translate(0, y, 0)),
    tilt(new THREE.BoxGeometry(0.28, 5.6, 0.28), 0.7, 0.5, 0.3, 0.3, 0.2), tilt(new THREE.BoxGeometry(0.22, 4.8, 0.22), -0.6, -0.4, -0.5, -0.5, -0.35),
    tilt(new THREE.BoxGeometry(2.6, 0.12, 1.7), 1.9, 1.6, 0, 0.4, 0.7), tilt(new THREE.BoxGeometry(0.9, 0.9, 1.4), 0, 0, 0, 0.6, 0.4),
  ].map((x) => x.toNonIndexed()));
  return g;
}

const POWER = { turbo: { glow: '#ff3fb0', size: 1.15 }, shield: { glow: '#35d8ff', size: 1.15 }, charge: { glow: '#3dff9a', size: 1.2 } };

const _e = new THREE.Euler();
const _m = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(1, 1, 1);

export class Props {
  constructor(scene, track, fx, { shared, look }) {
    this.shared = shared;
    this.sky = look.sky;
    this.track = track;
    this.fx = fx;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.time = { value: 0 };
    this.live = []; // drawn hazards, rebuilt whenever a new lap event starts
    this.key = '';

    const pads = track.boostPads.map((p) => patch(track, p.s - p.len / 2, p.s + p.len / 2, p.d, p.width / 2));
    if (pads.length) {
      const u = values({ len: 17, tint: new THREE.Color('#ffd23e') });
      u.time = this.time;
      this._add(mergeGeometries(pads), decal(u, `
        float v = q.y / len, x = abs(q.x - 0.5) * 2.0, a = fract(q.y / 4.2 + x * 0.55 - time * 2.6);
        float arrow = smoothstep(0.42, 0.5, a) * smoothstep(1.0, 0.94, a), rim = smoothstep(0.9, 0.95, x);
        float ends = smoothstep(0.0, 0.06, v) * smoothstep(1.0, 0.94, v);
        c = vec4(mix(vec3(1.0, 0.35, 0.05), tint, a) * (0.5 + arrow * 2.2 + rim * 1.6), (0.35 + 0.6 * max(arrow, rim)) * ends);`));
    }
    const wide = track.sampleAt(0).width / 2 - 1.2;
    this._add(patch(track, 2, 6, 0, wide, 0.04, 8), decal(values(), `
      vec2 g = floor(vec2(q.x * ${(wide * 2).toFixed(1)}, q.y)); c = vec4(vec3(mix(0.03, 0.85, mod(g.x + g.y, 2.0))), 0.92);`));
    this._gantry();

    this.boneMat = new THREE.MeshStandardMaterial({ color: '#ffc93c', metalness: 1, roughness: 0.2, emissive: '#ff9a1a', emissiveIntensity: 0.55 });
    this.boneGeo = boneGeometry();
    this.bones = [];
    this.powers = [];
  }

  _add(geometry, material) {
    const mesh = new THREE.Mesh(geometry, material);
    this.group.add(mesh);
    return mesh;
  }

  /** The start gantry, with the lights that count you in. */
  _gantry() {
    const f = this.track.sampleAt(8), half = f.width / 2 + 2.4;
    const steel = new THREE.MeshStandardMaterial({ map: picture('works'), color: '#aab4d8', metalness: 0.6, roughness: 0.45 });
    const box = (w, h, l, x, y) => new THREE.BoxGeometry(w, h, l).translate(x, y, 0);
    const frame = this._add(mergeGeometries([box(1.6, 13, 2, -half, 5.5), box(1.6, 13, 2, half, 5.5), box(half * 2 + 3, 2.6, 1.6, 0, 11.6), box(half * 2, 0.4, 2.2, 0, 9.9)]), steel);
    const canvas = document.createElement('canvas');
    canvas.width = 1024; canvas.height = 96;
    const c = canvas.getContext('2d');
    c.fillStyle = '#05060d'; c.fillRect(0, 0, 1024, 96);
    c.font = '900 66px "Orbitron Variable", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff';
    c.fillText('B E A N   Z E R O', 512, 51);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sign = this._add(new THREE.PlaneGeometry(half * 1.5, 2.1).translate(0, 11.6, 0.85), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color('#7ff0ff').multiplyScalar(1.6) }));
    const lamps = [0, 1, 2].map((i) => this._add(new THREE.SphereGeometry(0.62, 16, 12).translate((i - 1) * 2.2, 9.3, 0.9), new THREE.MeshBasicMaterial({ color: '#220508' })));
    this.lamps = lamps;
    _m.set(f.bx, f.nx, -f.tx, f.x, f.by, f.ny, -f.ty, f.y, f.bz, f.nz, -f.tz, f.z, 0, 0, 0, 1);
    for (const o of [frame, sign, ...lamps]) o.applyMatrix4(_m);
  }

  _place(object, s, d, h, spin = null, size = 1) {
    const f = this.track.sampleAt(s);
    roadPoint(f, d, h, _p);
    _m.set(f.bx, f.nx, -f.tx, 0, f.by, f.ny, -f.ty, 0, f.bz, f.nz, -f.tz, 0, 0, 0, 0, 1);
    object.quaternion.setFromRotationMatrix(_m);
    if (spin) object.quaternion.multiply(_q.setFromEuler(spin));
    object.position.copy(_p);
    object.scale.setScalar(size);
    return f;
  }

  _clear() {
    for (const h of this.live) for (const o of h.parts) { o.removeFromParent(); if (!o.userData.shared) { o.geometry.dispose(); o.material.dispose(); } }
    this.live = [];
  }

  _build(event, list) {
    this._clear();
    for (const h of list) {
      const item = { parts: [], lift: 0, fade: 0, was: false };
      const put = (geo, mat) => { const m = this._add(geo, mat); item.parts.push(m); return m; };
      const half = this.track.sampleAt(h.s).width / 2 - 1;
      if (h.kind === 'slick') {
        item.pool = new Pool(this.track, h, this.shared, picture(this.sky, false));
        put(item.pool.mesh.geometry, item.pool.material);
        // Amber chevrons on the road give fair warning of it
        const u = values({ k: 0 }); u.time = this.time;
        put(patch(this.track, h.s - h.len / 2 - 58, h.s - h.len / 2 - 4, h.d, h.half * 0.75, 0.06, 6), decal(u, `
          float x = abs(q.x - 0.5) * 2.0, row = fract(q.y / 9.0 + x * 0.42 - time * 0.9);
          float arrow = smoothstep(0.0, 0.05, row) * smoothstep(0.2, 0.15, row) * smoothstep(1.0, 0.94, x);
          c = vec4(vec3(1.0, 0.5, 0.05) * 0.95, arrow * k * smoothstep(0.0, 20.0, q.y) * 0.6);`));
      } else if (h.kind === 'gust') {
        const u = values({ len: h.len, k: 0, dir: Math.sign(h.push) || 1 }); u.time = this.time;
        put(patch(this.track, h.s - h.len / 2, h.s + h.len / 2, 0, half, 0.3, 8), decal(u, `
          float x = q.x * 26.0 * dir - time * 26.0, row = floor(q.y * 0.9), r = fract(sin(row * 12.7) * 437.5);
          float streak = smoothstep(0.55, 1.0, fract(x / 15.0 + r)) * smoothstep(0.5, 0.1, abs(fract(q.y * 0.9) - 0.5));
          float ends = smoothstep(0.0, 0.1, q.y / len) * smoothstep(1.0, 0.9, q.y / len);
          c = vec4(vec3(1.0, 0.78, 0.5), (streak * 0.75 + 0.12) * k * ends);`));
      } else if (h.kind === 'mover') {
        const u = values({ k: 0 }); u.time = this.time;
        put(patch(this.track, h.s - 0.9, h.s + 0.9, 0, half, 0.06, 8), decal(u, `
          float line = smoothstep(0.75, 0.3, abs(q.y - 0.9)), dash = step(0.45, fract(q.x * 12.0));
          c = vec4(vec3(1.0, 0.42, 0.08) * 1.7, line * (0.3 + 0.6 * dash) * k);`));
        const city = event === 'blackout';
        item.body = put(city ? sweeperGeometry() : wreckGeometry(h.s), new THREE.MeshStandardMaterial({ map: picture(city ? 'works' : 'hull'), color: city ? '#ffc56a' : '#ffffff', metalness: 0.35, roughness: 0.5, transparent: true, opacity: 0, side: THREE.DoubleSide, emissive: city ? '#6a2c00' : '#3a1016' }));
        item.lamps = put(mergeGeometries([-1, 1].map((x) => new THREE.SphereGeometry(0.34, 10, 8).translate(x * 1.5, city ? 2.5 : 1.4, city ? 1.7 : 1.6))), new THREE.MeshBasicMaterial({ color: '#ff5a1a', transparent: true, opacity: 0 }));
        item.city = city;
      } else if (h.kind === 'strike') {
        const u = values({ k: 0, len: h.half * 2 }); u.time = this.time;
        put(patch(this.track, h.s - h.half, h.s + h.half, h.d, h.half, 0.08, 8), decal(u, `
          vec2 p = vec2(q.x, q.y / len) * 2.0 - 1.0; float r = length(p);
          float ring = smoothstep(0.1, 0.02, abs(r - 0.9)), fill = smoothstep(k, k - 0.05, r) * 0.42, beat = 0.7 + 0.3 * sin(time * (10.0 + k * 22.0));
          c = vec4(mix(vec3(1.0, 0.5, 0.05), vec3(1.0, 0.06, 0.03), k) * 2.0, (ring * beat + fill) * step(r, 1.0) * smoothstep(0.0, 0.12, k));`));
        if (event === 'meteors') {
          item.rock = put(new THREE.DodecahedronGeometry(1.9, 1), new THREE.MeshStandardMaterial({ map: picture('cliff'), color: '#ffb080', emissive: '#ff4a10', emissiveIntensity: 1.6 }));
          item.trail = put(new THREE.ConeGeometry(1.7, 26, 14, 1, true).translate(0, 13, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff8a30').multiplyScalar(1.3), transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
          item.rock.visible = item.trail.visible = false;
        } else {
          loadModel('worm').then((m) => {
            if (!m || !this.live.includes(item)) return;
            const mesh = new THREE.Mesh(m.geometry, m.material), holder = new THREE.Group();
            mesh.applyMatrix4(m.matrix);
            holder.add(mesh);
            holder.userData.shared = true;
            holder.visible = false;
            this.group.add(holder);
            item.parts.push(holder);
            item.worm = holder;
          });
        }
      }
      this.live.push(item);
    }
  }

  update(snap, t, dt) {
    this.time.value = t;
    const left = snap?.countdownTimer ?? 0, counting = snap?.state === 'countdown';
    this.lamps.forEach((lamp, i) => lamp.material.color.set(counting ? (left < 3 - i ? '#ff2a30' : '#220508') : '#2cffa0'));
    const now = snap?.surprises;
    if (!now) return;
    const key = `${now.event?.id}|${now.hazards.length}`;
    if (key !== this.key) { this.key = key; this._build(now.event?.id, now.hazards); }

    now.hazards.forEach((h, i) => {
      const item = this.live[i], [mark] = item.parts;
      item.fade = Math.min(1, item.fade + dt / 1.2);
      if (h.kind === 'slick') { item.pool.update(snap.cars, item.fade); item.parts[1].material.uniforms.k.value = item.fade; }
      else if (h.kind === 'gust') mark.material.uniforms.k.value = Math.min(1, Math.abs(h.push || 0) / 5);
      else if (h.kind === 'mover') {
        mark.material.uniforms.k.value = item.fade;
        const spin = item.city ? new THREE.Euler(0, Math.PI / 2, 0) : new THREE.Euler(t * 0.7 + i, t * 0.5, t * 0.4);
        for (const o of [item.body, item.lamps]) { this._place(o, h.s, h.d, item.city ? 0.1 : 2, spin); o.material.opacity = item.fade; if (item.fade === 1 && o.material.transparent) { o.material.transparent = false; o.material.needsUpdate = true; } }
        item.lamps.material.color.setRGB(2.4, 0.7 + 0.5 * Math.sin(t * 12), 0.1);
      } else if (h.kind === 'strike') {
        mark.material.uniforms.k.value = h.warn;
        const landed = h.active && !item.was;
        if (item.rock) {
          const falling = h.warn > 0.35 && !h.active;
          item.rock.visible = item.trail.visible = falling;
          if (falling) {
            const up = (1 - h.warn) / 0.65, f = this._place(item.trail, h.s, h.d, up * 150);
            this._place(item.rock, h.s, h.d, up * 150, new THREE.Euler(t * 5, t * 3, 0));
            for (const o of [item.rock, item.trail]) { o.position.x += f.bx * up * 60; o.position.y += f.by * up * 60; o.position.z += f.bz * up * 60; }
          }
        } else if (item.worm) {
          // Bursts up through the road, plunges, and sinks out of sight again
          const aim = h.active ? 1 : h.warn > 0.8 ? (h.warn - 0.8) * 2.2 : 0;
          item.lift += (aim - item.lift) * (1 - Math.exp(-(aim > item.lift ? 13 : 3.2) * dt));
          item.worm.visible = item.lift > 0.02;
          const side = Math.sign(h.d) || 1, size = 5;
          this._place(item.worm, h.s, h.d + side * 9, -26 + item.lift * 25, new THREE.Euler(0, side > 0 ? 0 : Math.PI, 0), size);
        }
        if (landed) this._burst(h, now.event?.id);
        else if (h.warn > 0.2 && !item.rock && Math.random() < 0.5) this._dust(h, 1);
        item.was = h.active;
      }
    });

    while (this.powers.length < now.powers.length) this.powers.push(this._power(now.powers[this.powers.length]));
    now.powers.forEach((p, i) => {
      const it = this.powers[i];
      if (!p.ready && it.was) for (let k = 0; k < 40; k++) { const c = it.halo.material.uniforms.tint.value, o = it.holder.position; this.fx.spawn(o.x, o.y, o.z, (Math.random() - 0.5) * 30, (Math.random() - 0.2) * 20, (Math.random() - 0.5) * 30, 0.9, 0.7, c.r, c.g, c.b, 1, 8); }
      it.was = p.ready;
      it.fade += ((p.ready ? 1 : 0) - it.fade) * (1 - Math.exp(-(p.ready ? 3 : 12) * dt));
      for (const o of [it.beam, it.halo, it.mark]) { o.material.uniforms.k.value = it.fade; o.visible = it.fade > 0.02; }
      it.holder.visible = it.fade > 0.02;
      this._place(it.holder, p.s, p.d, p.h + Math.sin(t * 1.8 + i) * 0.18, _e.set(0.12, t * 1.5 + i, 0), it.size);
      if (it.skin) { it.skin.opacity = it.fade; const clear = it.fade < 0.98; if (it.skin.transparent !== clear) { it.skin.transparent = clear; it.skin.needsUpdate = true; } }
    });

    while (this.bones.length < now.bones.length) { const m = this._add(this.boneGeo, this.boneMat.clone()); m.material.transparent = true; this.bones.push({ mesh: m, fade: 1 }); }
    now.bones.forEach((b, i) => {
      const it = this.bones[i];
      if (b.taken && it.fade === 1) for (let k = 0; k < 26; k++) this.fx.spawn(it.mesh.position.x, it.mesh.position.y, it.mesh.position.z, (Math.random() - 0.5) * 22, Math.random() * 14, (Math.random() - 0.5) * 22, 0.9, 0.7, 1, 0.8, 0.25, 1, 12);
      it.fade = b.taken ? Math.max(0, it.fade - dt * 4) : 1;
      it.mesh.visible = it.fade > 0;
      it.mesh.material.opacity = it.fade;
      this._place(it.mesh, b.s, b.d, (b.h || 0) + 1.6 + Math.sin(t * 2 + i) * 0.2 + (1 - it.fade) * 3, new THREE.Euler(0, t * 2.4, 0), 1);
    });
  }

  /** A floating power-up in its beam of light, with the place to jump from painted on the road before it. */
  _power(p) {
    const { glow, size } = POWER[p.kind], colour = new THREE.Color(glow), it = { fade: 0, size, holder: new THREE.Group() };
    this.group.add(it.holder);
    loadModel(p.kind).then((m) => {
      if (!m || !this.group.parent) return;
      it.skin = m.material.clone();
      it.skin.emissive = new THREE.Color('#ffffff'); it.skin.emissiveMap = it.skin.map; it.skin.emissiveIntensity = 0.35; it.skin.transparent = true; it.skin.opacity = 0;
      const mesh = new THREE.Mesh(m.geometry, it.skin);
      mesh.applyMatrix4(m.matrix);
      it.holder.add(mesh);
      it.own = true;
    });
    const beam = (body, extra) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { tint: { value: colour }, k: { value: 0 }, time: this.time },
      vertexShader: `varying vec2 q; varying vec3 vN, vV; void main() { q = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); ${extra} vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }`,
      fragmentShader: `uniform vec3 tint; uniform float k, time; varying vec2 q; varying vec3 vN, vV; void main() { float a; ${body} gl_FragColor = vec4(tint, a * k);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    it.beam = this._add(new THREE.CylinderGeometry(0.9, 1.7, p.h + 1.2, 24, 1, true).translate(0, (p.h + 1.2) / 2, 0), beam('a = smoothstep(5.0, 14.0, length(vV)) * pow(abs(dot(normalize(vN), normalize(vV))), 2.0) * (0.1 + 0.3 * q.y * q.y) * (0.75 + 0.25 * sin(q.y * 26.0 - time * 7.0));', ''));
    it.halo = this._add(new THREE.PlaneGeometry(2, 2), beam('float r = max(0.0, 1.0 - length(q * 2.0 - 1.0)); a = r * r * 0.85 * smoothstep(5.0, 12.0, length(vV));', 'p = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); p.xy += position.xy * 2.7; p.z -= 0.8;'));
    const u = values({ k: 0, tint: colour }); u.time = this.time;
    it.mark = this._add(patch(this.track, p.s - HOP - 16, p.s - HOP + 14, p.d, 2.9, 0.07, 6), decal(u, `
      float x = abs(q.x - 0.5) * 2.0, row = fract(q.y / 7.5 + x * 0.5 - time * 1.7), v = q.y / 30.0;
      float arrow = smoothstep(0.0, 0.05, row) * smoothstep(0.42, 0.36, row) * smoothstep(0.86, 0.8, x), side = smoothstep(0.05, 0.02, abs(x - 0.94));
      c = vec4(mix(tint, vec3(1.0), 0.12) * 1.05, (arrow * (0.25 + 0.75 * v) + side * 0.8) * k * smoothstep(0.0, 0.15, v));`));
    this._place(it.beam, p.s, p.d, 0);
    this._place(it.halo, p.s, p.d, p.h);
    return it;
  }

  _dust(h, count) {
    const f = this.track.sampleAt(h.s);
    for (let k = 0; k < count; k++) {
      roadPoint(f, h.d + (Math.random() - 0.5) * h.half * 2, 0.2, _p);
      const a = (Math.random() - 0.5) * h.half * 2;
      this.fx.spawnSmoke(_p.x + f.tx * a, _p.y + f.ty * a, _p.z + f.tz * a, (Math.random() - 0.5) * 5, 3 + Math.random() * 7, (Math.random() - 0.5) * 5, 2.5, 6, 1.1, 0.72, 0.42, 0.26, 0.5);
    }
  }

  _burst(h, event) {
    const f = this.track.sampleAt(h.s);
    roadPoint(f, h.d, 0.5, _p);
    this._dust(h, 14);
    for (let k = 0; k < 34; k++) this.fx.spawn(_p.x, _p.y, _p.z, (Math.random() - 0.5) * 34, 6 + Math.random() * 20, (Math.random() - 0.5) * 34, event === 'meteors' ? 1.3 : 0.7, 0.7, 1, 0.55, 0.2, 1, 22);
  }

  dispose() {
    this._clear();
    this.group.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
    this.group.removeFromParent();
    this.boneMat.dispose();
  }
}
