// Neon bloom, a gentle vignette and a touch of contrast. Used on the Medium and High graphics levels only.
import * as THREE from 'three';
const VERT = 'out vec2 q; void main(){ q=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }', head = 'precision highp float; in vec2 q; out vec4 o; uniform sampler2D a,b,c; uniform vec2 d;';
const mat = (body, u) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { a: { value: null }, b: { value: null }, c: { value: null }, d: { value: new THREE.Vector2() }, n: { value: 1 } }, vertexShader: VERT, fragmentShader: head + 'uniform float n;' + body });
export class Glow {
  constructor(renderer) {
    this.r = renderer; const small = () => new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }); this.main = new THREE.WebGLRenderTarget(4, 4, { samples: 4 }); this.t = [small(), small(), small(), small()]; this.scene = new THREE.Scene(); this.cam = new THREE.Camera(); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
    this.bright = mat('void main(){ vec3 s=vec3(0.); for(int i=0;i<4;i++){ vec3 t=texture(a,q+d*(vec2(i%2,i/2)*2.-1.)).rgb; float m=max(t.r,max(t.g,t.b)),l=min(t.r,min(t.g,t.b)); s+=t*smoothstep(.66,1.05,m)*(.1+.8*smoothstep(.22,.65,m-l)+.6*smoothstep(.93,1.,l)); } o=vec4(s*.25,1.); }');
    this.blur = mat('void main(){ vec3 s=texture(a,q).rgb*.227; s+=(texture(a,q+d*1.385).rgb+texture(a,q-d*1.385).rgb)*.316; s+=(texture(a,q+d*3.231).rgb+texture(a,q-d*3.231).rgb)*.0703; o=vec4(s,1.); }');
    this.mix = mat('void main(){ vec3 s=texture(a,q).rgb+texture(b,q).rgb*.4+texture(c,q).rgb*.42; vec2 p=vec2(fract(q.x*n),q.y)-.5; s*=1.-dot(p,p)*.42; s=mix(s,s*s*(3.-2.*s),.22); o=vec4(s,1.); }');
  }
  size(w, h) { this.main.setSize(w, h); this.t.forEach((t, i) => { const k = i < 2 ? 4 : 10; t.setSize(Math.max(1, w / k | 0), Math.max(1, h / k | 0)); }); }
  pass(m, out, a, dx, dy) { m.uniforms.a.value = a.texture; m.uniforms.d.value.set(dx / a.width, dy / a.height); this.quad.material = m; this.r.setRenderTarget(out); this.r.render(this.scene, this.cam); }
  finish(views) { const [x, y, u, v] = this.t; this.pass(this.bright, x, this.main, 1, 1); this.pass(this.blur, y, x, 1, 0); this.pass(this.blur, x, y, 0, 1); this.pass(this.blur, u, x, 1.6, 0); this.pass(this.blur, v, u, 0, 1.3); this.pass(this.blur, u, v, 1.3, 0); this.mix.uniforms.b.value = x.texture; this.mix.uniforms.c.value = u.texture; this.mix.uniforms.n.value = views; this.pass(this.mix, null, this.main, 0, 0); }
}
