#version 330 core
in vec2 vUV;
out vec4 fragColor;
uniform vec2 uRes;
uniform float uPhase;

const float TAU = 6.28318530718;

float bayer4(vec2 p) {
  int x = int(mod(p.x, 4.0));
  int y = int(mod(p.y, 4.0));
  int idx = y * 4 + x;
  int m[16] = int[16](
     0,  8,  2, 10,
    12,  4, 14,  6,
     3, 11,  1,  9,
    15,  7, 13,  5
  );
  return (float(m[idx]) + 0.5) / 16.0;
}

vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float horizon = -0.05;
  vec3 col = vec3(0.015, 0.022, 0.022);

  if (uv.y >= horizon) {
    float sy = (uv.y - horizon) / 0.56;
    col = mix(vec3(0.09, 0.055, 0.028), vec3(0.012, 0.026, 0.038), clamp(sy, 0.0, 1.0));

    // Crisp pinpoint circular stars (zero blocky squares!)
    vec2 sg = uv * 28.0;
    vec2 cell = floor(sg);
    vec2 f = fract(sg) - 0.5;
    vec2 rnd = hash2(cell);
    if (rnd.x > 0.72) {
      vec2 sp = (rnd - 0.5) * 0.7;
      float d = length(f - sp);
      float tw = 0.55 + 0.45 * sin(uPhase * TAU + rnd.y * 40.0);
      col += mix(vec3(0.96, 0.86, 0.62), vec3(0.45, 0.85, 1.0), rnd.y) * smoothstep(0.075, 0.01, d) * tw * 0.9;
    }

    // Sliced 24K Gold Retrowave Sun
    vec2 sunPos = vec2(0.0, 0.16);
    float dSun = length(uv - sunPos);
    if (dSun < 0.24) {
      float band = sin((uv.y - horizon) * 86.0 - uPhase * TAU);
      float cut = smoothstep(0.07, 0.22, uv.y) + step(-0.22, band);
      if (cut > 0.5) {
        vec3 sunCol = mix(vec3(0.94, 0.44, 0.16), vec3(1.0, 0.90, 0.48), clamp((uv.y - 0.0) * 3.1, 0.0, 1.0));
        col = sunCol;
      }
    }
    col += vec3(0.96, 0.72, 0.22) * exp(-dSun * 6.0) * 0.52;

    // Layered alpine mountain silhouette with emerald rim
    float m1 = horizon + (0.045 + 0.065 * abs(sin(uv.x * 4.2 + 0.6) * cos(uv.x * 1.9))) * smoothstep(0.14, 0.52, abs(uv.x));
    float m2 = horizon + (0.028 + 0.042 * abs(sin(uv.x * 7.5 - 1.1))) * smoothstep(0.08, 0.42, abs(uv.x));
    if (uv.y < m1) {
      col = vec3(0.018, 0.034, 0.032) + vec3(0.20, 0.84, 0.60) * smoothstep(0.006, 0.0, abs(uv.y - m1)) * 0.75;
    }
    if (uv.y < m2) {
      col = vec3(0.012, 0.022, 0.020) + vec3(0.95, 0.76, 0.28) * smoothstep(0.005, 0.0, abs(uv.y - m2)) * 0.7;
    }
  } else {
    float py = max(horizon - uv.y, 0.004);
    float z = 0.28 / py;
    float x = uv.x * z;
    float zScroll = z + uPhase * 2.0;

    float gx = abs(fract(x * 1.6) - 0.5);
    float gz = abs(fract(zScroll * 1.0) - 0.5);
    float grid = max(smoothstep(0.048, 0.008, gx), smoothstep(0.048, 0.008, gz));

    float fade = exp(-z * 0.22);
    vec3 gridCol = mix(vec3(0.20, 0.84, 0.60), vec3(0.96, 0.78, 0.30), smoothstep(0.85, 0.0, abs(uv.x)));
    col = vec3(0.014, 0.024, 0.022) + gridCol * grid * fade * 1.18;
    col += vec3(0.95, 0.72, 0.24) * exp(-abs(uv.x) * 4.2) * exp(-py * 8.0) * 0.52;
  }

  col += vec3(0.98, 0.82, 0.38) * exp(-abs(uv.y - horizon) * 65.0) * 0.75;
  float b = bayer4(gl_FragCoord.xy * 0.5);
  col += (b - 0.5) * 0.028;
  col *= 1.0 - 0.26 * dot(uv, uv);
  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
