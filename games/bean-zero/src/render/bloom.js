// Blazing-fast multi-pass selective HDR Bloom + Cinematic Vignette post-processor
// inspired by Space Bean's Glow pipeline. Works cleanly with 1P and 2P split-screen!

import * as THREE from 'three';

export class CyberBloom {
  constructor(renderer) {
    this.r = renderer;
    const small = () =>
      new THREE.WebGLRenderTarget(4, 4, {
        depthBuffer: false,
      });

    this.main = new THREE.WebGLRenderTarget(4, 4, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    });
    this.t = [small(), small(), small(), small()];
    this.scene = new THREE.Scene();
    this.cam = new THREE.Camera();
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);

    const makeMat = (body) =>
      new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          a: { value: null },
          b: { value: null },
          c: { value: null },
          d: { value: new THREE.Vector2() },
        },
        vertexShader: /* glsl */ `
          out vec2 q;
          void main() {
            q = position.xy * 0.5 + 0.5;
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          precision highp float;
          in vec2 q;
          out vec4 o;
          uniform sampler2D a, b, c;
          uniform vec2 d;
          ${body}
        `,
      });

    // Selective neon bright-pass: extracts vivid cyan/pink/gold neon & hot specular glints
    this.bright = makeMat(/* glsl */ `
      void main() {
        vec3 s = vec3(0.0);
        for (int i = 0; i < 4; i++) {
          vec3 t = texture(a, q + d * (vec2(float(i % 2), float(i / 2)) * 2.0 - 1.0)).rgb;
          float m = max(t.r, max(t.g, t.b));
          float l = min(t.r, min(t.g, t.b));
          s += t * smoothstep(0.76, 1.05, m) * (0.10 + 0.75 * smoothstep(0.24, 0.65, m - l));
        }
        o = vec4(s * 0.25, 1.0);
      }
    `);

    // 5-tap separable Gaussian blur
    this.blur = makeMat(/* glsl */ `
      void main() {
        vec3 s = texture(a, q).rgb * 0.227;
        s += (texture(a, q + d * 1.385).rgb + texture(a, q - d * 1.385).rgb) * 0.316;
        s += (texture(a, q + d * 3.231).rgb + texture(a, q - d * 3.231).rgb) * 0.0703;
        o = vec4(s, 1.0);
      }
    `);

    // Composite tight glow + wide halo + subtle cinematic vignette
    this.mix = makeMat(/* glsl */ `
      void main() {
        vec3 s = texture(a, q).rgb + texture(b, q).rgb * 0.28 + texture(c, q).rgb * 0.30;
        vec2 p = q - 0.5;
        s *= 1.0 - dot(p, p) * 0.32;
        o = vec4(s, 1.0);
      }
    `);
  }

  resize(w, h) {
    const rw = Math.max(4, w | 0);
    const rh = Math.max(4, h | 0);
    this.main.setSize(rw, rh);
    this.t.forEach((rt, i) => {
      const k = i < 2 ? 4 : 10;
      rt.setSize(Math.max(2, (rw / k) | 0), Math.max(2, (rh / k) | 0));
    });
  }

  _pass(mat, out, src, dx, dy) {
    mat.uniforms.a.value = src.texture;
    mat.uniforms.d.value.set(dx / src.width, dy / src.height);
    this.quad.material = mat;
    this.r.setRenderTarget(out);
    this.r.render(this.scene, this.cam);
  }

  finish() {
    const prevScissor = this.r.getScissorTest();
    this.r.setScissorTest(false);
    const [x, y, u, v] = this.t;
    this._pass(this.bright, x, this.main, 1, 1);
    this._pass(this.blur, y, x, 1, 0);
    this._pass(this.blur, x, y, 0, 1);
    this._pass(this.blur, u, x, 1.6, 0);
    this._pass(this.blur, v, u, 0, 1.3);
    this._pass(this.blur, u, v, 1.3, 0);
    this.mix.uniforms.b.value = x.texture;
    this.mix.uniforms.c.value = u.texture;
    this._pass(this.mix, null, this.main, 0, 0);
    this.r.setScissorTest(prevScissor);
  }

  dispose() {
    this.main.dispose();
    for (const rt of this.t) rt.dispose();
    this.quad.geometry.dispose();
    this.bright.dispose();
    this.blur.dispose();
    this.mix.dispose();
  }
}
