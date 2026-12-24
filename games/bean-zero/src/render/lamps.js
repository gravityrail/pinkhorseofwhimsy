// Light in the tunnels. One layout of lamps feeds the fittings, the lit walls, and the reflections in road and water,
// so everything agrees about where the light comes from.

export const LAMP = Object.freeze({ every: 12, inset: 2, height: 6.7, long: 4.2 }); // samples apart, metres in from the wall, height, half length

/** Needs uniforms time, dim, lampGap, lampLong, lamp, accent, accent2. */
export const LAMP_GLSL = /* glsl */ `
  uniform float lampGap, lampLong; uniform vec3 lamp;
  /** A few old lamps buzz and drop out. */
  float lampOn(float cell) {
    float h = fract(sin(cell * 12.9898) * 43758.5453);
    float buzz = step(0.35, fract(sin(floor(time * 17.0) * 7.13 + cell * 3.1) * 953.7)) * 0.75 + 0.2;
    return h < 0.13 ? buzz : 0.88 + h * 0.2;
  }
  /**
   * What a shiny floor mirrors: follow the bounced ray r (right, up, ahead) to the height of the wall strips and of the
   * lamps, and see what is there. Rougher floors smear it more the further the ray travels.
   */
  vec3 mirrored(vec3 r, float d, float v, float wide, float bend, float rough, float roof) {
    float up = max(r.y, 0.012);
    float t = 1.05 / up, x = d + r.x * t - bend * r.z * r.z * t * t * 0.5, w = 0.22 + t * rough, s = (abs(x) - wide - 0.35) / w;
    vec3 c = mix(accent2, accent, step(0.0, x)) * exp(-s * s) * (0.5 / (0.3 + w)) * smoothstep(80.0, 15.0, t);
    if (roof > 0.01) {
      t = ${LAMP.height.toFixed(1)} / up; x = d + r.x * t - bend * r.z * r.z * t * t * 0.5;
      float at = (v + r.z * t) / lampGap, cell = floor(at + 0.5), y = abs(at - cell) * lampGap, soft = 0.7 + t * rough * 3.0;
      w = 0.32 + t * rough; s = (abs(x) - wide + ${LAMP.inset.toFixed(1)}) / w;
      float along = mix(smoothstep(lampLong + soft, lampLong - soft, y), lampLong * 2.0 / lampGap, smoothstep(6.0, 14.0, soft));
      c += lamp * exp(-s * s) * (3.6 / (0.35 + w)) * along * lampOn(cell) * roof * smoothstep(260.0, 60.0, t);
    }
    return c * mix(0.35, 1.0, dim);
  }
  /** Light arriving straight from the lamps at a spot d across, h up, v along. */
  float lampLight(float d, float h, float v, float wide) {
    float at = v / lampGap, cell = floor(at + 0.5), y = max(abs(at - cell) * lampGap - lampLong, 0.0);
    vec2 a = vec2(abs(d) - wide + ${LAMP.inset.toFixed(1)}, h - ${LAMP.height.toFixed(1)}), b = vec2(abs(d) + wide - ${LAMP.inset.toFixed(1)}, a.y);
    return lampOn(cell) * (1.0 / (0.9 + dot(a, a) * 0.3 + y * y * 0.22) + 1.0 / (0.9 + dot(b, b) * 0.3 + y * y * 0.22)) * mix(0.3, 1.0, dim);
  }`;
