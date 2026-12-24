// The racers: one sculpted ship and pilot each, with engine flames, a soft shadow and body language.

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const BASE = import.meta.env?.BASE_URL || '/';
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const loading = new Map();

/** Fetches a model once and keeps it. Resolves to { geometry, material }, or null if it could not be fetched. */
export function loadModel(name) {
  if (!loading.has(name)) {
    loading.set(name, loader.loadAsync(`${BASE}models/${name}.glb`).then((gltf) => {
      let mesh = null;
      gltf.scene.updateMatrixWorld(true);
      gltf.scene.traverse((o) => { if (o.isMesh) mesh = o; });
      const old = mesh.material;
      const material = new THREE.MeshStandardMaterial({
        map: old.map, roughnessMap: old.roughnessMap, metalnessMap: old.metalnessMap, metalness: 1, roughness: 1,
        normalMap: old.normalMap, normalMapType: THREE.ObjectSpaceNormalMap, envMapIntensity: 1.25,
      });
      return { geometry: mesh.geometry, material, matrix: mesh.matrixWorld.clone() };
    }).catch(() => { loading.delete(name); return null; }));
  }
  return loading.get(name);
}

// Where each ship's engines are: [side, height, radius], all at `back` metres behind the middle.
const SHIPS = {
  bean: { model: 'bean', head: { axis: [0, 0.7], front: 1.9 }, glow: '#25e4ff', back: 2.2, jets: [[-0.64, 0.36, 0.23], [0.64, 0.36, 0.23]] },
  pinky: { model: 'horse', glow: '#ffb27a', back: 2.15, jets: [[0, 0.5, 0.24]] },
  tiger: { model: 'cat', glow: '#ff8a2a', back: 2.2, jets: [[-0.8, 0.92, 0.15], [-0.36, 0.98, 0.15], [0.36, 0.98, 0.15], [0.8, 0.92, 0.15]] },
  major: { model: 'major', glow: '#5aa8ff', back: 2, jets: [[-0.45, 1.25, 0.24], [0.45, 1.25, 0.24], [-0.5, 0.55, 0.22], [0.5, 0.55, 0.22]] },
  nugget: { model: 'nugget', glow: '#ffc23a', back: 1.85, jets: [[0, 1.06, 0.34]] },
  lola: { model: 'lola', glow: '#7dffd4', back: 2.2, jets: [[-0.33, 0.48, 0.14], [0.33, 0.48, 0.14]] },
  indigo: { model: 'indigo', glow: '#35d8ff', back: 2.2, jets: [[0, 0.58, 0.3]] },
  dan: { model: 'dart', glow: '#7cc8ff', back: 2.2, jets: [[-0.24, 0.79, 0.18], [0.24, 0.79, 0.18]] },
  asa: { model: 'dart', tint: '#4fe39b', glow: '#6dffb0', back: 2.2, jets: [[-0.24, 0.79, 0.18], [0.24, 0.79, 0.18]] },
  griff: { model: 'dart', tint: '#ff6a58', glow: '#ff7a4a', back: 2.2, jets: [[-0.24, 0.79, 0.18], [0.24, 0.79, 0.18]] },
};
const specFor = (id = 'bean') => SHIPS[id.replace(/-p\d+$/, '')] || SHIPS.tiger;

/** Starts fetching every ship, so that they are ready before the first race. */
export const preloadShips = () => Promise.all([...new Set(Object.values(SHIPS).map((s) => s.model))].map(loadModel));

const BOOST = new THREE.Color('#ff5ab0'), PAD = new THREE.Color('#ffd84a');

function flameMaterial(glow) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { glow: { value: new THREE.Color(glow) }, time: { value: 0 }, power: { value: 0 }, fade: { value: 1 } },
    vertexShader: `varying float vT; varying vec3 vN, vV;
      void main() { vT = uv.y; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }`,
    fragmentShader: `uniform vec3 glow; uniform float time, power, fade; varying float vT; varying vec3 vN, vV;
      void main() {
        float body = pow(abs(dot(normalize(vN), normalize(vV))), 1.6), tail = pow(clamp(1.0 - vT, 0.0, 1.0), 1.7);
        float rings = 0.72 + 0.28 * sin(vT * 30.0 - time * 44.0);
        vec3 c = mix(vec3(1.0), glow, smoothstep(0.0, 0.32, vT)) * (1.2 + power * 1.6) * rings;
        gl_FragColor = vec4(c, body * tail * fade);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

const haloMaterial = (glow) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { glow: { value: new THREE.Color(glow) }, size: { value: 1 }, fade: { value: 1 } },
  vertexShader: `uniform float size; varying vec2 q; attribute vec2 corner;
    void main() { q = corner; vec4 p = modelViewMatrix * vec4(position, 1.0); p.xy += corner * size; p.z += 0.25; gl_Position = projectionMatrix * p; }`,
  fragmentShader: `uniform vec3 glow; uniform float fade; varying vec2 q;
    void main() { float r = 1.0 - min(1.0, length(q)); gl_FragColor = vec4(mix(glow, vec3(1.0), r * r * r) * 1.3, r * r * 0.55 * fade * smoothstep(-0.55, 0.15, q.y));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});

/**
 * Lets a pilot turn their head. The model marks how far each point follows it; `front` is the angle that faces forward,
 * because Bean was sculpted looking over her right shoulder. Returns a function that turns it from there, in radians.
 */
function turnHead(skin, matrix, head) {
  const axis = new THREE.Vector3(head.axis[0], 0, head.axis[1]).applyMatrix4(matrix.clone().invert());
  const look = { axis: { value: new THREE.Vector2(axis.x, axis.z) }, turn: { value: head.front } };
  const spin = 'vec3 spin(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); }';
  skin.onBeforeCompile = (shader) => {
    shader.uniforms.headAxis = look.axis;
    shader.uniforms.headTurn = look.turn;
    shader.vertexShader = `attribute vec2 uv1; uniform vec2 headAxis; uniform float headTurn; varying float vSpin;\n${spin}\n${shader.vertexShader}`
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vSpin = uv1.x * headTurn;
        vec3 neck = vec3(headAxis.x, 0.0, headAxis.y);
        transformed = spin(transformed - neck, vSpin) + neck;`);
    shader.fragmentShader = `varying float vSpin;\n${spin}\n${shader.fragmentShader}`
      .replace('#include <normal_fragment_maps>', THREE.ShaderChunk.normal_fragment_maps.replace('normal = normalize( normalMatrix * normal );', 'normal = normalize( normalMatrix * spin(normal, vSpin) );'));
  };
  skin.customProgramCacheKey = () => 'head';
  return (angle) => { look.turn.value = head.front + angle; };
}

let shadowGeo = null, shadowMat = null;
function makeShadow() {
  shadowGeo ||= new THREE.PlaneGeometry(4.6, 6.8).rotateX(-Math.PI / 2);
  shadowMat ||= new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, uniforms: { dark: { value: 1 } },
    vertexShader: 'varying vec2 q; void main() { q = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float dark; varying vec2 q; void main() { float r = 1.0 - min(1.0, length(q)); gl_FragColor = vec4(0.0, 0.0, 0.01, smoothstep(0.0, 0.75, r) * 0.72 * dark); }',
  });
  return new THREE.Mesh(shadowGeo, shadowMat.clone());
}

const _basis = new THREE.Matrix4(), _tilt = new THREE.Matrix4(), _euler = new THREE.Euler();

/** Builds one racer. `update` takes that car's snapshot each frame. */
export function createShip(racer = {}) {
  const id = racer.id || 'bean', spec = specFor(id);
  const root = new THREE.Group(), body = new THREE.Group();
  root.name = `ship ${id}`;
  root.add(body);

  let skin = null, face = null, neck = null, gaze = 0;
  loadModel(spec.model).then((m) => {
    if (!m || root.userData.gone) return;
    skin = m.material.clone();
    if (spec.tint) skin.color.set(spec.tint);
    if (spec.head && m.geometry.attributes.uv1) {
      face = turnHead(skin, m.matrix, spec.head);
      // Fills out the neck, which would look wrung thin where it twists
      neck = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.26, 14, 1).translate(0, 0.83, 0), new THREE.MeshStandardMaterial({ color: '#d2ccc8', roughness: 0.85 }));
      neck.position.set(spec.head.axis[0], 0, spec.head.axis[1]);
      body.add(neck);
    }
    const mesh = new THREE.Mesh(m.geometry, skin);
    mesh.matrixAutoUpdate = false;
    mesh.matrix.copy(m.matrix);
    body.add(mesh);
  });

  const flameGeo = mergeGeometries(spec.jets.map(([x, y, r]) => new THREE.CylinderGeometry(r * 0.12, r * 0.92, 1, 12, 6, true).translate(0, 0.5, 0).rotateX(Math.PI / 2).translate(x, y, 0)));
  const flameMat = flameMaterial(spec.glow), flame = new THREE.Mesh(flameGeo, flameMat);
  flame.position.z = spec.back;
  const haloGeo = new THREE.BufferGeometry(), hp = [], hc = [], hi = [];
  spec.jets.forEach(([x, y], k) => { for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { hp.push(x, y, 0.05); hc.push(a, b); } hi.push(k * 4, k * 4 + 1, k * 4 + 2, k * 4, k * 4 + 2, k * 4 + 3); });
  haloGeo.setAttribute('position', new THREE.Float32BufferAttribute(hp, 3));
  haloGeo.setAttribute('corner', new THREE.Float32BufferAttribute(hc, 2));
  haloGeo.setIndex(hi);
  const haloMat = haloMaterial(spec.glow), halo = new THREE.Mesh(haloGeo, haloMat);
  halo.position.z = spec.back;
  halo.frustumCulled = flame.frustumCulled = false;
  body.add(flame, halo);
  const bubbleMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { time: { value: 0 }, k: { value: 0 } },
    vertexShader: 'varying vec3 vN, vV, vP; void main() { vP = position; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }',
    fragmentShader: `uniform float time, k; varying vec3 vN, vV, vP;
      void main() {
        float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.4), flow = sin(vP.x * 3.1 + time * 2.0 + sin(vP.z * 2.3 - time * 3.1) * 1.7) * sin(vP.y * 4.0 - time * 2.6 + vP.z * 1.4);
        gl_FragColor = vec4(mix(vec3(0.1, 0.65, 1.0), vec3(0.75, 1.0, 1.0), rim) * 1.5, (rim * 0.65 + pow(max(flow, 0.0), 5.0) * 0.16 + 0.03) * k);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const bubble = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20).scale(2, 1.35, 2.9).translate(0, 0.65, 0), bubbleMat);
  bubble.visible = false;
  root.add(bubble);
  const shadow = makeShadow();
  root.add(shadow);

  const glow = new THREE.Color(spec.glow), thrusterWorld = spec.jets.map(() => new THREE.Vector3());
  const phase = (id.charCodeAt(0) + id.length) * 0.73;
  let lean = 0, nose = 0, shown = 1;

  function update(car, t = 0, dt = 0.016) {
    const { tx = 0, ty = 0, tz = -1, nx = 0, ny = 1, nz = 0, bx = 1, by = 0, bz = 0 } = car;
    _basis.set(bx, nx, -tx, 0, by, ny, -ty, 0, bz, nz, -tz, 0, 0, 0, 0, 1);
    const boosting = Boolean(car.boosting || car.padBoost), quick = 1 - Math.exp(-9 * dt);
    lean += ((car.roll || 0) + (car.steer || 0) * 0.2 - lean) * quick;
    nose += ((car.pitch || 0) + (boosting ? 0.05 : 0) - nose) * quick;
    _basis.multiply(_tilt.makeRotationFromEuler(_euler.set(nose, -(car.relYaw || 0), -lean, 'YXZ')));
    root.quaternion.setFromRotationMatrix(_basis);

    // Looks into corners, or at whatever `gaze` names: a rival alongside, or whoever is watching the title screen
    if (face) {
      const want = THREE.MathUtils.clamp(car.gaze ?? (-(car.steer || 0) * 0.5 + Math.sin(t * 0.7) * 0.06), -1.5, 1.5);
      gaze += (want - gaze) * (1 - Math.exp(-5 * dt));
      face(gaze);
    }

    const high = Math.max(0, car.h || 0), idle = Math.max(0, 1 - (car.speed || 0) / 30);
    const float = 0.3 + Math.sin(t * 2.2 + phase) * 0.06 * idle + Math.sin(t * 9 + phase) * 0.012;
    root.position.set((car.x || 0) + nx * float, (car.y || 0) + ny * float, (car.z || 0) + nz * float);
    shadow.position.y = 0.06 - float - high;
    shadow.scale.setScalar(1 + high * 0.05);
    shadow.material.uniforms.dark.value = Math.max(0, 1 - high / 11);

    // Fades out when lost and back in on the road, with a gentle shimmer while nothing can hurt you
    const aim = car.respawning ? 0 : car.invuln ? 0.62 + 0.3 * Math.sin(t * 14) : 1;
    shown += (aim - shown) * (1 - Math.exp(-14 * dt));
    if (aim === 1 && shown > 0.985) shown = 1;
    root.visible = shown > 0.02;
    if (skin) {
      const clear = shown < 1;
      if (skin.transparent !== clear) { skin.transparent = clear; skin.needsUpdate = true; }
      skin.opacity = shown;
      if (neck) neck.visible = !clear;
    }

    const pace = Math.min(1.5, (car.speed || 0) / 110), flicker = 0.92 + 0.1 * Math.sin(t * 61 + phase) + 0.06 * Math.sin(t * 97);
    const target = car.padBoost ? PAD : car.boosting ? BOOST : glow;
    flameMat.uniforms.glow.value.lerp(target, quick);
    haloMat.uniforms.glow.value.copy(flameMat.uniforms.glow.value);
    flameMat.uniforms.time.value = t;
    flameMat.uniforms.power.value = boosting ? 1 : pace * 0.45;
    flameMat.uniforms.fade.value = haloMat.uniforms.fade.value = shown;
    flame.scale.set(1, 1, (0.35 + pace * 1.15 + (boosting ? 1.7 : 0)) * flicker);
    haloMat.uniforms.size.value = (0.45 + pace * 0.22 + (boosting ? 0.45 : 0)) * flicker;

    // The shield shimmers steadily, then blinks for its last second and a half
    const guard = car.shield || 0, hold = guard <= 0 ? 0 : guard < 1.5 ? 0.45 + 0.4 * Math.sin(guard * 22) : 1;
    bubbleMat.uniforms.k.value += (hold - bubbleMat.uniforms.k.value) * (1 - Math.exp(-16 * dt));
    bubbleMat.uniforms.time.value = t;
    bubble.visible = bubbleMat.uniforms.k.value > 0.02;
    root.updateMatrixWorld(true);
    spec.jets.forEach(([x, y], i) => thrusterWorld[i].set(x, y, spec.back).applyMatrix4(body.matrixWorld));
  }

  function dispose() {
    root.userData.gone = true;
    root.removeFromParent();
    for (const thing of [neck?.geometry, neck?.material, flameGeo, haloGeo, flameMat, haloMat, shadow.material, bubble.geometry, bubbleMat, skin]) thing?.dispose();
  }
  return { id, root, body, thrusterWorld, glowColor: spec.glow, accentColor: racer.accent, update, dispose };
}
