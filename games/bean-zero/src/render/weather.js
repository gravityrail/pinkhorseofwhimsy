// Rain, blowing sand and drifting dust. Every streak hangs in the world itself, so driving fast really does pull it past you.
// All the movement happens on the graphics chip; nothing is recalculated here except where the wind has got to.

import * as THREE from 'three';

const BOX = new THREE.Vector3(56, 36, 56);
const KINDS = {
  city: { colour: '#a9c4ff', wind: [-3, -30, 2], amount: 0.34, trail: 0.022, count: 1 },
  planet: { colour: '#ffcf9a', wind: [5, -0.4, 3], amount: 0.22, trail: 0.012, count: 0.5 },
  space: { colour: '#cfe4ff', wind: [0.4, 0.2, 0.3], amount: 0.3, trail: 0.012, count: 0.35 },
};

export class Weather {
  constructor(scene, particles = 1) {
    this.scene = scene;
    const most = Math.round(1500 * particles), seeds = [], ends = [];
    for (let i = 0; i < most; i++) { const s = [Math.random(), Math.random(), Math.random()]; seeds.push(...s, ...s); ends.push(0, 1); }
    this.most = most;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(seeds, 3));
    geo.setAttribute('end', new THREE.Float32BufferAttribute(ends, 1));
    this.material = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { box: { value: BOX }, drift: { value: new THREE.Vector3() }, streak: { value: new THREE.Vector3() }, colour: { value: new THREE.Color() }, amount: { value: 0 } },
      vertexShader: `attribute float end; uniform vec3 box, drift, streak; varying float vA;
        void main() {
          vec3 p = mod(position * box + drift - cameraPosition, box) - box * 0.5;
          vA = smoothstep(0.5, 0.36, length(p / box)) * smoothstep(1.5, 5.0, length(p)) * (1.0 - end * 0.9);
          gl_Position = projectionMatrix * viewMatrix * vec4(p + cameraPosition - streak * end, 1.0);
        }`,
      fragmentShader: `uniform vec3 colour; uniform float amount; varying float vA;
        void main() { gl_FragColor = vec4(colour, vA * amount);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.lines = new THREE.LineSegments(geo, this.material);
    this.lines.frustumCulled = false;
    scene.add(this.lines);
    this.wind = new THREE.Vector3();
    this.gale = new THREE.Vector3();
    this.views = [0, 1].map(() => ({ at: new THREE.Vector3(), speed: new THREE.Vector3(), cover: 1, fresh: true }));
    this.setPlace('city');
  }

  setPlace(id) {
    this.kind = KINDS[id] || KINDS.city;
    this.material.uniforms.colour.value.set(this.kind.colour);
    this.lines.geometry.setDrawRange(0, Math.round(this.most * this.kind.count) * 2);
    for (const v of this.views) v.fresh = true;
  }

  /** `storm` 0 to 1 makes it heavier; `gale` is an extra wind blowing across the road. */
  step(dt, storm = 0, gale = null) {
    this.storm = storm;
    this.gale.lerp(gale || ZERO, 1 - Math.exp(-3 * dt));
    this.wind.set(...this.kind.wind).multiplyScalar(1 + storm * 2.2).add(this.gale);
    const d = this.material.uniforms.drift.value.addScaledVector(this.wind, dt);
    d.set(d.x % BOX.x, d.y % BOX.y, d.z % BOX.z);
  }

  /** Call just before drawing each player's view. `covered` hides it in tunnels. */
  look(view, camera, covered, dt) {
    const v = this.views[view], u = this.material.uniforms;
    if (!v.fresh && dt > 0) v.speed.lerp(_v.copy(camera.position).sub(v.at).divideScalar(dt).clampLength(0, 260), 0.3);
    else v.speed.set(0, 0, 0);
    v.fresh = false;
    v.at.copy(camera.position);
    v.cover += ((covered ? 0 : 1) - v.cover) * (1 - Math.exp(-6 * dt));
    u.streak.value.copy(this.wind).sub(v.speed).multiplyScalar(this.kind.trail);
    if (u.streak.value.length() < 0.06) u.streak.value.set(0, 0.06, 0);
    u.amount.value = this.kind.amount * v.cover * (1 + this.storm * 1.3);
    this.lines.visible = u.amount.value > 0.01;
  }

  dispose() { this.lines.removeFromParent(); this.lines.geometry.dispose(); this.material.dispose(); }
}
const ZERO = new THREE.Vector3(), _v = new THREE.Vector3();
