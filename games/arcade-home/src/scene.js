// The 3D carousel: a ring of arcade cabinets under a striped canopy, with the Pink Horse in the middle.
import * as THREE from 'three';
import { artUrl } from './catalog.js';
import { makeArt, makeMarquee } from './art.js';
import { Party } from './particles.js';
export const SLOTS = 12, STEP = Math.PI * 2 / SLOTS, R = 3.9;
const V3 = THREE.Vector3, C = s => new THREE.Color(s), mod = (a, n) => ((a % n) + n) % n, ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const back = t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
const glsl = (o) => new THREE.ShaderMaterial(o);

/** Joins simple shapes into one mesh with colours baked into the vertices. */
function join(list) {
  const P = [], N = [], K = []; const n = new THREE.Matrix3();
  for (const [g0, colour, m] of list) {
    const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position, q = g.attributes.normal, v = new V3(), c = C(colour), M = m || new THREE.Matrix4(); n.getNormalMatrix(M);
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M); P.push(v.x, v.y, v.z); v.fromBufferAttribute(q, i).applyMatrix3(n).normalize(); N.push(v.x, v.y, v.z); K.push(c.r, c.g, c.b); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); return g;
}
const at = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V3(s, s, s));

// ---- cabinet shape: [depth, height] around the side panel ----
const SIDE = [[-.52, 0], [.42, 0], [.42, .78], [.66, .93], [.64, 1.04], [.4, 1.1], [.2, 2.02], [.5, 2.1], [.52, 2.5], [.36, 2.6], [-.52, 2.6]];
const IN = [[-.48, .03], [.36, .03], [.36, .8], [.58, .94], [.57, .99], [.33, 1.04], [.12, 2.04], [.4, 2.12], [.44, 2.46], [.3, 2.54], [-.48, 2.54]];
function profile(pts, width) { const s = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y))), g = new THREE.ExtrudeGeometry(s, { depth: width, bevelEnabled: false }); g.rotateY(-Math.PI / 2); g.translate(width / 2, 0, 0); return g; }
const lean = Math.atan2(.2, .92), SW = 1.2, SH = .9; // the screen is 4:3
function buildShapes() {
  const white = '#ffffff', W = 1.24;
  const sides = join([[profile(SIDE, .07), white, at(-W / 2 - .035, 0, 0)], [profile(SIDE, .07), white, at(W / 2 + .035, 0, 0)], [new THREE.BoxGeometry(W, .07, .3), white, at(0, .1, .27)]]);
  const deck = at(0, 1.015, .47, .24), on = (x, y, z) => deck.clone().multiply(at(x, y, z)), btn = new THREE.CylinderGeometry(.045, .05, .045, 14);
  const items = [[profile(IN, W), '#2a1440'], [new THREE.BoxGeometry(W, .03, .27), '#4a2a68', deck]];
  [['#ff4f7b', .1, .04], ['#ffd23d', .22, .055], ['#3de0d0', .34, .05], ['#ff8bd0', .13, -.07], ['#7bff8a', .25, -.055], ['#6da8ff', .37, -.06]].forEach(([c, x, z]) => items.push([btn, c, on(x, .035, z)]));
  items.push([new THREE.CylinderGeometry(.075, .085, .03, 16), '#14081f', on(-.27, .03, 0)], [new THREE.CylinderGeometry(.017, .017, .17, 8), '#e6e0f0', on(-.27, .1, 0)], [new THREE.SphereGeometry(.058, 14, 10), '#ff3f6e', on(-.27, .2, 0)]);
  items.push([new THREE.BoxGeometry(.52, .42, .03), '#1b0c2c', at(0, .42, .37)], [new THREE.BoxGeometry(.13, .15, .02), '#ff9a3d', at(-.11, .47, .392)], [new THREE.BoxGeometry(.13, .15, .02), '#ff9a3d', at(.11, .47, .392)], [new THREE.BoxGeometry(.3, .07, .02), '#0a0412', at(0, .3, .392)]);
  const path = x => { const v = SIDE.map(([z, y]) => new V3(x, y, z)), p = new THREE.CurvePath(); for (let i = 0; i < v.length; i++) p.add(new THREE.LineCurve3(v[i], v[(i + 1) % v.length])); return new THREE.TubeGeometry(p, 60, .028, 5, true); };
  const trim = join([[path(-W / 2 - .04), white], [path(W / 2 + .04), white]]);
  const screen = new THREE.PlaneGeometry(SW, SH); screen.applyMatrix4(at(0, 1.55, .25, -lean)); const sign = new THREE.PlaneGeometry(W, .37); sign.applyMatrix4(at(0, 2.3, .445, -.09));
  return { sides, details: join(items), trim, screen, sign };
}
const SCREEN_AT = new V3(0, 1.55, .25), SCREEN_N = new V3(0, Math.sin(lean), Math.cos(lean));

const screenMat = () => glsl({
  uniforms: { map: { value: null }, time: { value: 0 }, focus: { value: 0 }, warm: { value: 1 }, seed: { value: 0 }, sat: { value: 1 } },
  vertexShader: 'varying vec2 q; void main(){ q=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `precision highp float; varying vec2 q; uniform sampler2D map; uniform float time,focus,warm,seed;
  float h(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
  void main(){ vec2 c=q-.5; float r=dot(c,c); vec2 u=.5+c*(.985+r*.1); float t=time*.5+seed;
    u=.5+(u-.5)*(1.-focus*(.035+.03*sin(t)))+focus*.012*vec2(sin(t*.7),cos(t*.9));
    vec3 k=texture2D(map,clamp(u,0.,1.)).rgb; k=k*(.78+.34*focus);
    float n=h(floor(q*vec2(90.,66.))+floor(time*24.)); k=mix(vec3(n*.7,n*.55,n*.8),k,smoothstep(.35,1.,warm+(q.y-.5)*.3));
    k*=1.+focus*.045*sin(q.y*300.+time*7.); k+=focus*.13*smoothstep(.12,0.,abs(fract(q.x*.45+q.y*.3-time*.16)-.5));
    vec2 e=smoothstep(vec2(.5),vec2(.47),abs(c)); k*=e.x*e.y*(1.-r*.75); gl_FragColor=vec4(k,1.);
    #include <colorspace_fragment>
  }` });
const signMat = () => glsl({ uniforms: { map: { value: null }, glow: { value: .7 } }, vertexShader: 'varying vec2 q; void main(){ q=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 q; uniform sampler2D map; uniform float glow; void main(){ gl_FragColor=vec4(texture2D(map,q).rgb*glow,1.);\n#include <colorspace_fragment>\n}' });

export class Scene {
  constructor(canvas, { calm = false } = {}) {
    this.calm = calm; const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    const info = r.getContext().getExtension('WEBGL_debug_renderer_info'), gpu = info ? String(r.getContext().getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''; this.slow = /Tesla|QtCar/i.test(navigator.userAgent) && !/AMD|Radeon/i.test(gpu) || /SwiftShader|llvmpipe/i.test(gpu);
    this.ratio = Math.min(devicePixelRatio || 1, this.slow ? 1 : 1.75); this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(36, 1, .1, 90); this.t = 0; this.tex = new Map(); this.shake = 0; this.lean = 0; this.zoom = 0; this.dir = 1; this.party = 0;
    this.items = []; this.tint = C('#ff4fa3'); this.tint2 = C('#ffc94a'); this.sky = [C('#2b0f52'), C('#7a2a93')]; this.goal = { tint: this.tint.clone(), tint2: this.tint2.clone(), sky: this.sky.map(c => c.clone()) };
    this.scene.add(new THREE.HemisphereLight('#ffe6fb', '#5a2a86', 2.1)); const sun = new THREE.DirectionalLight('#fff0d8', 2.1); sun.position.set(3, 7, 9); this.scene.add(sun); this.rim = new THREE.PointLight('#ff4fa3', 26, 9, 1.6); this.rim.position.set(0, 3.1, R + 2.6); this.scene.add(this.rim);
    this.ring = new THREE.Group(); this.scene.add(this.ring); this.buildSky(); this.buildRide(); this.buildCabinets(); this.fx = new Party(this.scene, this.slow ? 60 : 110); this.loadHorse(); this.resize();
  }
  buildSky() {
    const m = this.skyMat = glsl({ side: THREE.BackSide, depthWrite: false, uniforms: { a: { value: this.sky[0] }, b: { value: this.sky[1] }, c: { value: this.tint }, t: { value: 0 }, party: { value: 0 }, p0: { value: null }, p1: { value: null }, has0: { value: 0 }, has1: { value: 0 }, mixer: { value: 0 }, pan: { value: 0 } },
      vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `precision highp float; varying vec3 p; uniform vec3 a,b,c; uniform float t,party,has0,has1,mixer,pan; uniform sampler2D p0,p1;
      float h(vec2 v){ return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5); }
      void main(){ vec3 d=normalize(p); float ang=atan(d.x,-d.z), y=d.y; vec3 k=mix(b,a,smoothstep(.02,.62,y)); k=mix(mix(b,c,.62),k,smoothstep(-.06,.3,y));
        vec2 g=vec2(ang*26.,y*44.), i=floor(g), f=fract(g)-.5; float s=h(i); vec2 o=vec2(h(i+3.),h(i+7.))-.5; float w=.5+.5*sin(t*(1.+s*3.)+s*40.); k+=step(.8,s)*smoothstep(.13*s,0.,length(f-o*.7))*w*smoothstep(.05,.3,y)*vec3(1.,.92,.8);
        for(int j=0;j<3;j++){ float q=float(j), hill=-.02-q*.045+.035*sin(ang*(3.+q*2.)+q*2.1)+.02*sin(ang*(7.+q*3.)+q); k=mix(k,mix(mix(b,c,.35),a*.55,.35+q*.3),smoothstep(.004,-.004,y-hill)); }
        vec2 at=vec2(.5+(ang+pan)/1.75, clamp(.38+(asin(y)-.12)/.583,.002,.998)); vec3 k0=mix(k,texture2D(p0,at).rgb,has0), k1=texture2D(p1,at).rgb; k=mix(k0,k1,has1*mixer); k=mix(k,mix(a,b,.3)*.45,has1*smoothstep(.16,.0,at.y));
        k=mix(k,k*(1.+.35*sin(ang*6.+t*5.)),party); gl_FragColor=vec4(k,1.);
        #include <colorspace_fragment>
      }` }); const dome = new THREE.Mesh(new THREE.SphereGeometry(60, 40, 24), m); dome.renderOrder = -10; this.scene.add(dome);
    // hot-air balloons drifting behind the ride
    const env = new THREE.LatheGeometry([[0, -1.12], [.16, -1.1], [.3, -.86], [.72, -.3], [.92, .22], [.78, .72], [.42, 1.02], [0, 1.12]].map(p => new THREE.Vector2(...p)), 16).toNonIndexed(), g = join([[env, '#ffffff'], [new THREE.BoxGeometry(.3, .24, .3), '#8a5a34', at(0, -1.62, 0)], ...[-1, 1].flatMap(x => [-1, 1].map(z => [new THREE.CylinderGeometry(.012, .012, .5, 4), '#ffe9c4', at(x * .14, -1.3, z * .14)]))]);
    const p = env.attributes.position, k = g.attributes.color, pink = C('#ff86c4'); for (let i = 0; i < p.count; i += 3) { const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, z = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3; if (mod(Math.floor((Math.atan2(z, x) + Math.PI) / (Math.PI * 2) * 16), 2)) for (let j = 0; j < 3; j++) k.setXYZ(i + j, pink.r, pink.g, pink.b); }
    const N = 7; this.balloons = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }), N); this.balloons.frustumCulled = false; const cs = ['#ffffff', '#ffe08a', '#9ff0e4', '#c9a6ff', '#ffb3a0', '#ffffff', '#a8d4ff'];
    this.air = [...Array(N)].map((_, i) => { this.balloons.setColorAt(i, C(cs[i])); return { a: -1.25 + i * .42, d: 24 + (i * 7) % 13, y: 5 + (i * 5) % 8, s: 1 + (i % 3) * .35, v: .006 + (i % 4) * .003 }; }); this.scene.add(this.balloons);
  }
  buildRide() {
    const rad = R + 1.35, seg = 48, gold = '#ffc34d', top = document.createElement('canvas'); top.width = top.height = 512; const x = top.getContext('2d'); x.translate(256, 256);
    for (let i = 0; i < 24; i++) { x.fillStyle = i % 2 ? '#8b2f86' : '#a63c96'; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 256, i * Math.PI / 12, (i + 1) * Math.PI / 12 + .01); x.fill(); } for (const [r, c, w] of [[246, '#ffc34d', 7], [180, '#ff7ac4', 4], [234, '#ffe9c9', 2]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); }
    const tt = new THREE.CanvasTexture(top); tt.colorSpace = THREE.SRGBColorSpace; const floor = new THREE.Mesh(new THREE.CircleGeometry(rad, seg), new THREE.MeshLambertMaterial({ map: tt })); floor.rotation.x = -Math.PI / 2; this.ring.add(floor);
    const lip = join([[new THREE.CylinderGeometry(rad, rad, .16, seg, 1, true), '#ff5fae', at(0, -.08, 0)], [new THREE.CylinderGeometry(rad + .1, rad + .1, .12, seg, 1, true), gold, at(0, -.22, 0)], [new THREE.CylinderGeometry(rad + .02, rad - .5, .7, seg, 1, true), '#6d2784', at(0, -.63, 0)], [new THREE.TorusGeometry(rad, .05, 8, seg), gold, at(0, 0, 0, Math.PI / 2)]]); this.ring.add(new THREE.Mesh(lip, new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 70 })));
    // canopy: striped cone, scalloped valance and centre column
    const list = [], top2 = 7.5, edge = 5.35, rr = rad + .35, n = 24, tri = (a, b, c) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c], 3)); g.computeVertexNormals(); return g; }, cols = ['#ff62b0', '#fff0dc'];
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, P = (t, y, q = rr) => [Math.sin(t) * q, y, Math.cos(t) * q]; list.push([tri([0, top2, 0], P(a, edge), P(b, edge)), cols[i % 2]], [tri([0, top2 - .02, 0], P(b, edge), P(a, edge)), cols[i % 2]]); const M = 6; for (let j = 0; j < M; j++) { const y0 = edge - .28 - Math.sin(j / M * Math.PI) * .26, y1 = edge - .28 - Math.sin((j + 1) / M * Math.PI) * .26, u = a + (b - a) * j / M, v = a + (b - a) * (j + 1) / M; for (const f of [0, 1]) { const q = [P(u, edge), P(u, y0), P(v, y1), P(v, edge)]; if (f) q.reverse(); list.push([tri(q[0], q[1], q[2]), cols[(i + 1) % 2]], [tri(q[0], q[2], q[3]), cols[(i + 1) % 2]]); } } }
    const canopy = new THREE.Mesh(join(list), new THREE.MeshBasicMaterial({ vertexColors: true })); canopy.material.color.set('#d9b6d8'); this.canopy = canopy; this.ring.add(canopy);
    const col = []; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; col.push([new THREE.BoxGeometry(.5, 4.6, .05), i % 2 ? '#ff8fca' : '#ffe9cf', at(Math.sin(a) * .98, 3, Math.cos(a) * .98, 0, a)], [new THREE.BoxGeometry(.3, 1.5, .06), i % 2 ? '#7a3fd0' : '#29bfb4', at(Math.sin(a) * 1, 3.4, Math.cos(a) * 1, 0, a)]); } for (const y of [.35, 2.3, 4.7, 5.4]) col.push([new THREE.TorusGeometry(1.05, .08, 8, 32), gold, at(0, y, 0, Math.PI / 2)]); col.push([new THREE.CylinderGeometry(1.25, 1.35, .5, 32), '#c23f98', at(0, .25, 0)]); this.ring.add(new THREE.Mesh(join(col), new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 60 })));
    // light bulbs, all one draw call; the shader chases them round
    const pos = [], ord = [], put = (r, y, n, off = 0) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; pos.push(Math.sin(a) * r, y, Math.cos(a) * r); ord.push(i + off); } }; put(rad + .13, -.22, 72); put(rr + .02, edge, 72, 1); put(1.16, 2.3, 24); put(1.16, 4.7, 24, 1); for (let i = 0; i < n; i++) for (let j = 1; j < 8; j++) { const a = i / n * Math.PI * 2, f = j / 8; pos.push(Math.sin(a) * rr * f, top2 + (edge - top2) * f - .07, Math.cos(a) * rr * f); ord.push(j + i); }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bg.setAttribute('n', new THREE.Float32BufferAttribute(ord, 1));
    this.bulbs = glsl({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, px: { value: 1 }, party: { value: 0 } }, vertexShader: 'attribute float n; varying vec3 k; uniform float t,px,party; void main(){ float w=.42+.58*smoothstep(.2,1.,.5+.5*sin(n*1.57-t*5.)); vec3 warm=vec3(1.,.74,.36), hue=.55+.45*cos(vec3(0.,2.1,4.2)+n*.8+t*3.); k=mix(warm,hue,party)*w; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=px*(1.05+w*.75)/-p.z; }', fragmentShader: 'varying vec3 k; void main(){ float d=length(gl_PointCoord-.5)*2.; float c=smoothstep(.34,.18,d)+.42*pow(max(0.,1.-d),2.2); gl_FragColor=vec4(k*c+vec3(.5)*smoothstep(.26,.05,d),1.); }' });
    const pts = new THREE.Points(bg, this.bulbs); pts.frustumCulled = false; this.ring.add(pts);
    // sunburst behind the chosen cabinet
    this.rays = new THREE.Mesh(new THREE.PlaneGeometry(13, 13), glsl({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: this.tint2 }, t: { value: 0 }, on: { value: 1 } }, vertexShader: 'varying vec2 q; void main(){ q=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 q; uniform vec3 c; uniform float t,on; void main(){ float r=length(q), a=atan(q.y,q.x), s=smoothstep(-.15,.25,sin(a*9.+t*.35))*.6+smoothstep(.0,.5,sin(a*5.-t*.22))*.4; float f=pow(max(0.,1.-r),1.7); gl_FragColor=vec4(c*(s*f*.62+f*f*.4)*on,1.); }' })); this.rays.position.set(0, 2.5, 1.22); this.scene.add(this.rays);
  }
  buildCabinets() {
    const S = this.shapes = buildShapes(), dot = document.createElement('canvas'); dot.width = dot.height = 64; const x = dot.getContext('2d'), g = x.createRadialGradient(32, 32, 4, 32, 32, 32); g.addColorStop(0, 'rgba(20,0,34,.75)'); g.addColorStop(1, 'rgba(20,0,34,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    const shadow = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(dot), transparent: true, depthWrite: false }), details = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 60 }), sg = new THREE.PlaneGeometry(2.1, 1.9).rotateX(-Math.PI / 2);
    this.slots = [...Array(SLOTS)].map((_, s) => {
      const spin = new THREE.Group(), g = new THREE.Group(); spin.add(g); g.position.z = R; const side = new THREE.MeshPhongMaterial({ color: '#ff4fa3', shininess: 80, specular: '#664466' }), trim = new THREE.MeshBasicMaterial({ color: '#ffc94a' }), sm = screenMat(), mm = signMat(); sm.uniforms.seed.value = s * 1.7;
      const body = new THREE.Group(); body.add(new THREE.Mesh(S.sides, side), new THREE.Mesh(S.details, details), new THREE.Mesh(S.trim, trim), new THREE.Mesh(S.screen, sm), new THREE.Mesh(S.sign, mm)); const sh = new THREE.Mesh(sg, shadow); sh.position.y = .012; sh.renderOrder = 1; g.add(body, sh); this.scene.add(spin);
      return { spin, g, body, side, trim, sm, mm, item: null, index: null, pop: 1, f: 0, kick: 0 };
    });
  }
  async loadHorse() {
    const [b, paint] = await Promise.all([fetch('/arcade/home/horse.bin').then(r => r.arrayBuffer()), new THREE.TextureLoader().loadAsync('/arcade/home/horse.webp')]), [n, m] = new Uint32Array(b, 0, 2), g = new THREE.BufferGeometry(); let o = 8;
    g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(new Int16Array(b, o, n * 3), v => v / 32000 * 2.9), 3)); o += n * 6 + n * 6 % 4; g.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(new Int8Array(b, o, n * 4), 4), 3, 0, true)); o += n * 4; g.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(b, o, n * 2), 2, true)); o += n * 4; g.setIndex(new THREE.BufferAttribute(new Uint16Array(b, o, m), 1));
    paint.flipY = false; paint.colorSpace = THREE.SRGBColorSpace; paint.anisotropy = 4;
    const horse = this.horse = new THREE.Group(), mesh = new THREE.Mesh(g, new THREE.MeshPhongMaterial({ map: paint, shininess: 95, specular: '#8a6a88', emissive: '#ffffff', emissiveMap: paint, emissiveIntensity: .12 })); horse.add(mesh); horse.position.set(0, 3.7, 1.9); this.scene.add(horse);
    const pole = new THREE.Mesh(join([[new THREE.CylinderGeometry(.055, .055, 7, 12), '#ffc34d', at(0, 3.5, 0)], ...[...Array(34)].map((_, i) => [new THREE.TorusGeometry(.06, .017, 5, 12), i % 2 ? '#fff0cc' : '#ff9a3d', at(0, 1.2 + i * .15, 0, Math.PI / 2 + .35)])]), new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 120 })); pole.position.set(0, 0, 1.9); this.scene.add(pole);
  }
  /** Fades to the painted scenery for a shelf. The drawn sky shows until it has loaded. */
  backdrop(name) {
    if (!name || name === this.place) return; this.place = name; const u = this.skyMat.uniforms, cache = this.places || (this.places = {}), show = t => { if (this.place !== name) return; if (u.has1.value > .5) { u.p0.value = u.p1.value; u.has0.value = 1; } u.p1.value = t; u.has1.value = 1; u.mixer.value = 0; };
    if (cache[name]) return show(cache[name]); new THREE.TextureLoader().load('/arcade/home/back/' + name + '.webp', t => { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.MirroredRepeatWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; cache[name] = t; show(t); });
  }
  texture(item) {
    if (this.tex.has(item)) return this.tex.get(item);
    const setup = t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }, e = { sign: setup(new THREE.CanvasTexture(makeMarquee(item))), art: setup(new THREE.CanvasTexture(makeArt(item))) }; this.tex.set(item, e);
    const url = artUrl(item); if (url) { const im = new Image(); im.onload = () => { const old = e.art; e.art = setup(new THREE.Texture(im)); e.art.needsUpdate = true; old.dispose(); this.slots.forEach(s => { if (s.item === item) s.sm.uniforms.map.value = e.art; }); }; im.src = url; }
    if (this.tex.size > 70) for (const [k, v] of this.tex) if (!this.slots.some(s => s.item === k)) { v.sign.dispose(); v.art.dispose(); this.tex.delete(k); break; } return e;
  }
  fill(s, index) { s.index = index; const item = this.items[mod(index, this.items.length)]; if (s.item === item) return; s.item = item; const t = this.texture(item); s.sm.uniforms.map.value = t.art; s.mm.uniforms.map.value = t.sign; s.side.color.set(item.color); s.trim.color.set(item.color2); }
  /** Swaps the whole shelf: the old cabinets sink, the new ones spring up in a wave. */
  setItems(items, { sky, dir = 1, instant = false } = {}) { this.next = { items, sky }; if (instant || !this.items.length) { this.swap(); this.slots.forEach(s => { s.pop = instant ? 1 : 0; }); this.wave = instant ? null : { t: 0, up: true }; } else { this.wave = { t: 0, up: false }; } this.spinKick = instant ? 0 : dir * 1.1; }
  swap() { const { items, sky } = this.next; this.items = items; this.slots.forEach(s => { s.item = null; s.index = null; s.sm.uniforms.warm.value = 0; }); if (sky) { this.goal.sky = sky.slice(0, 2).map(C); this.backdrop(sky[2]); } this.onswap && this.onswap(); }
  select(item) { this.goal.tint.set(item.color); this.goal.tint2.set(item.color2); }
  bump(k = 1) { const s = this.front; if (s) s.kick = Math.max(s.kick, k); }
  /** The slot under a screen point, for tapping cabinets. */
  pick(x, y) { const ray = this.ray || (this.ray = new THREE.Raycaster()), box = this.box || (this.box = new THREE.Box3()), v = new THREE.Vector2(x / this.w * 2 - 1, 1 - y / this.h * 2); ray.setFromCamera(v, this.cam); let best = null, bd = 1e9; const m = new THREE.Matrix4(), q = new V3(); for (const s of this.slots) { if (s.off == null || Math.abs(s.off) > 3.4) continue; m.copy(s.body.matrixWorld).invert(); const local = ray.ray.clone().applyMatrix4(m); box.set(new V3(-.72, 0, -.55), new V3(.72, 2.65, .7)); if (local.intersectBox(box, q)) { const d = q.applyMatrix4(s.body.matrixWorld).distanceTo(ray.ray.origin); if (d < bd) { bd = d; best = s; } } } return best; }
  resize() { const w = this.w = innerWidth, h = this.h = innerHeight; this.r.setPixelRatio(this.ratio); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.bulbs.uniforms.px.value = h * this.ratio * .36; const a = w / h; this.dist = a < .8 ? 8.4 + (.8 - a) * 7 : a < 1.35 ? 7.9 : 7.5; this.lookY = a < .8 ? 1.62 : 1.92; this.horseY = a < .8 ? 3.35 : 3.42; }
  launch(done) { const s = this.front; this.fx.burst(new V3(0, 2, R + 1.4), 70, [s.item.color, s.item.color2, '#ffffff', '#ffc94a'], 5.5); this.bump(1); this.dive = { t: 0, len: this.calm ? .25 : .95, done }; }
  /** Fireworks over the carousel. */
  fireworks() { [-2.4, 0, 2.4].forEach((x, i) => setTimeout(() => this.fx.burst(new V3(x, 3.2, R + .6), 45, ['#ff4fa3', '#ffc94a', '#2fd6c3', '#ffffff'], 5), i * 160)); }
  arrive() { if (this.calm) return; this.dive = { t: 1, len: 1, out: true }; }
  update(dt, pos, vel) {
    this.t += dt; const t = this.t, L = 1 - Math.exp(-dt * 4), g = this.goal; this.tint.lerp(g.tint, L); this.tint2.lerp(g.tint2, L); this.sky.forEach((c, i) => c.lerp(g.sky[i], L)); this.rim.color.copy(this.tint2); this.party += ((this.partying ? 1 : 0) - this.party) * L;
    if (this.wave) { const w = this.wave; w.t += dt * (this.calm ? 3 : 1); if (!w.up && w.t > .42) { this.swap(); w.up = true; w.t = 0; this.slots.forEach(s => { s.pop = 0; }); } else if (w.up && w.t > 1.3) { this.wave = null; this.slots.forEach(s => { s.pop = 1; }); } }
    const kick = this.wave && !this.calm ? (this.wave.up ? (1 - ease(clamp(this.wave.t / .9))) : -ease(clamp(this.wave.t / .42)) + 0) * this.spinKick : 0, shown = pos + kick * -1;
    for (let i = 0; i < SLOTS; i++) {
      const s = this.slots[i], idx = Math.round((shown - i) / SLOTS) * SLOTS + i, off = idx - shown, a = Math.abs(off); if (this.items.length && s.index !== idx) this.fill(s, idx); s.off = off; const near = clamp(1 - a), want = this.dive && !this.dive.out ? (a < .5 ? 1 : 0) : near; s.f += (want - s.f) * Math.min(1, dt * 14); if (a < .5) this.front = s;
      s.spin.rotation.y = off * STEP; const f = ease(s.f); s.g.position.z = R + f * .75; let y = 0, sc = 1;
      if (this.wave) { const d = Math.min(a, 6) * .07; if (this.wave.up) { s.pop = clamp((this.wave.t - d) / .5); sc = Math.max(.001, back(s.pop)); y = (1 - s.pop) * -.6; } else { const q = clamp((this.wave.t - d * .5) / .26); sc = Math.max(.001, 1 - q * q); } }
      s.kick *= Math.exp(-dt * 5); const k = s.kick * Math.sin(t * 26) * .06; s.body.scale.set(sc * (1 + f * .1 - k), sc * (1 + f * .1 + k * 1.4), sc * (1 + f * .1)); s.body.position.y = y + f * (.1 + (this.calm ? 0 : Math.sin(t * 2.1) * .028)); s.body.rotation.z = clamp(vel * .02, -.12, .12) * (.4 + f) + (this.calm ? 0 : f * Math.sin(t * 1.3) * .008); s.body.rotation.y = -off * .12 * (1 - f);
      const u = s.sm.uniforms; u.time.value = t; u.focus.value = f; u.warm.value = Math.min(1.4, u.warm.value + dt * 1.5); s.mm.uniforms.glow.value = .55 + f * .5 + (f > .9 && !this.calm ? Math.sin(t * 9) * .02 : 0); const dim = clamp(1 - Math.max(0, a - 1) * .13, .35, 1); s.side.emissive.set(s.item ? s.item.color : '#000').multiplyScalar(.1 + f * .2); s.trim.color.set(s.item ? s.item.color2 : '#fff').multiplyScalar(.55 * dim + f * .75); s.spin.visible = a < 5.2;
    }
    this.ring.rotation.y = -shown * STEP;
    if (Math.abs(vel) > .4) this.dir = vel > 0 ? 1 : -1; const speed = clamp(Math.abs(vel) / 9); this.gallop = (this.gallop || 0) + dt * (1.7 + speed * 9);
    if (this.horse) { const h = this.horse, e = this.party; h.position.y = this.horseY + Math.sin(this.gallop) * (.14 + speed * .12); h.rotation.z = Math.cos(this.gallop) * (.05 + speed * .1) * (h.rotation.y > -1.57 ? 1 : 1); const yaw = this.dir > 0 ? -.35 : -Math.PI + .35; h.rotation.y += (yaw + e * Math.sin(t * 3) * .5 - h.rotation.y) * Math.min(1, dt * 5); }
    const o = new THREE.Object3D(); this.air.forEach((b, i) => { b.a += b.v * dt * (1 + speed); if (b.a > 1.7) b.a = -1.7; o.position.set(Math.sin(b.a) * b.d, b.y + Math.sin(t * .5 + i) * .35, -Math.cos(b.a) * b.d); o.scale.setScalar(b.s); o.rotation.set(0, t * .1 + i, Math.sin(t * .6 + i) * .05); o.updateMatrix(); this.balloons.setMatrixAt(i, o.matrix); }); this.balloons.instanceMatrix.needsUpdate = true;
    this.skyMat.uniforms.t.value = t; const U = this.skyMat.uniforms; U.mixer.value = Math.min(1, U.mixer.value + dt * 1.8); U.pan.value = -.3 + shown * STEP * .16 + (this.calm ? 0 : t * .004); this.skyMat.uniforms.party.value = this.party; this.bulbs.uniforms.party.value = this.party; this.bt = (this.bt || 0) + dt * (1 + speed * 4 + this.party * 2); this.bulbs.uniforms.t.value = this.bt; const R1 = this.rays.material.uniforms; R1.t.value = t * (1 + this.party * 6); R1.on.value += (((this.wave || Math.abs(vel) > 3) ? .25 : 1) - R1.on.value) * L;
    if (this.partying && Math.random() < dt * 5) this.fx.burst(new V3((Math.random() - .5) * 8, 3 + Math.random() * 2.5, R - 1 + Math.random()), 16, ['#ff4fa3', '#ffc94a', '#2fd6c3', '#a26bff', '#fff'], 4);
    // camera
    this.lean += (clamp(vel * .035, -.35, .35) - this.lean) * Math.min(1, dt * 6); const sway = this.calm ? 0 : 1, c = this.cam, D = this.dist, px = Math.sin(t * .23) * .12 * sway + this.lean * 1.1, py = 2.15 + Math.sin(t * .31) * .05 * sway; c.position.set(px, py, R + D); c.up.set(this.lean * -.06, 1, 0); const look = new V3(px * .25, this.lookY, R - .5); let fov = 36 + speed * 5;
    if (this.dive) { const d = this.dive; d.t += (d.out ? -1 : 1) * dt / d.len; const k = clamp(d.t), q = d.out ? ease(k) : k * k * k * (k * (k * 6 - 15) + 10), s = 1.1, m = SCREEN_AT.clone().multiplyScalar(s).add(new V3(0, .1, R + .75)); const close = m.clone().addScaledVector(SCREEN_N, .62); c.position.lerp(close, q); look.lerp(m, Math.min(1, q * 1.6)); fov += q * 14; if (d.out ? k <= 0 : k >= 1) { const f = d.done; if (d.out) this.dive = null; f && !d.fired && (d.fired = true, f()); } }
    if (c.fov !== fov) { c.fov = fov; c.updateProjectionMatrix(); } c.lookAt(look); this.fx.update(dt); this.r.render(this.scene, c); this.watch(dt);
  }
  /** Drops resolution when frames run slow, so older car computers stay smooth. */
  watch(dt) { if (document.hidden || dt > .3) return; this.ft = (this.ft || 0) + dt; this.fn = (this.fn || 0) + 1; if (this.ft < 2.5) return; const fps = this.fps = this.fn / this.ft; this.ft = this.fn = 0; if (this.settled = (this.settled || 0) + 1, this.settled > 1 && fps < 44 && this.ratio > .65) { this.ratio = Math.max(.65, this.ratio * .82); this.resize(); } }
}
