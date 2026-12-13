#version 330 core
in vec2 vUV;
out vec4 fragColor;
uniform vec2 uRes;
uniform float uPhase;

const float TAU = 6.28318530718;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.52;
  mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 6; i++) {
    v += amp * noise(p);
    p = m * p * 2.04;
    amp *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float a = uPhase * TAU;
  // Circular periodic time embedding for 100% seamless loop
  vec2 loopVec = vec2(cos(a), sin(a)) * 0.75;

  vec2 p = uv * 2.3;
  vec2 q = vec2(
    fbm(p + loopVec),
    fbm(p + vec2(5.2, 1.3) - loopVec * 0.8)
  );
  vec2 r = vec2(
    fbm(p + 3.2 * q + vec2(1.7, 9.2) + loopVec * 0.6),
    fbm(p + 3.2 * q + vec2(8.3, 2.8) - loopVec * 0.6)
  );
  float f = fbm(p + 2.8 * r);

  // Contour silk ridges
  float ridge = smoothstep(0.02, 0.0, abs(fract(f * 7.0) - 0.5) - 0.015);
  float sheen = pow(clamp(dot(q, r), 0.0, 1.0), 2.2);

  vec3 obsidian = vec3(0.02, 0.032, 0.028);
  vec3 emerald = vec3(0.07, 0.44, 0.34);
  vec3 cyan = vec3(0.12, 0.58, 0.82);
  vec3 gold = vec3(0.95, 0.77, 0.28);
  vec3 brightGold = vec3(1.0, 0.93, 0.68);

  vec3 col = mix(obsidian, emerald, smoothstep(0.18, 0.65, f));
  col = mix(col, cyan, smoothstep(0.42, 0.85, length(q)) * 0.55);
  col = mix(col, gold, smoothstep(0.55, 0.92, f + sheen * 0.45));
  col += brightGold * ridge * 0.55 * smoothstep(0.32, 0.78, f);
  col += brightGold * pow(sheen, 3.0) * 0.65;

  col *= 1.0 - 0.34 * dot(uv, uv);
  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
