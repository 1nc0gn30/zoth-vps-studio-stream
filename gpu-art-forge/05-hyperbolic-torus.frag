#version 330 core
in vec2 vUV;
out vec4 fragColor;
uniform vec2 uRes;
uniform float uPhase;

const float TAU = 6.28318530718;

mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float sdGyroid(vec3 p) {
  return abs(dot(sin(p), cos(p.yzx))) - 0.14;
}

float mapTunnel(vec3 p) {
  p.z += uPhase * TAU;
  p.xy *= rot(p.z * 0.22);
  float tunnel = 1.65 - length(p.xy);
  float gyr = sdGyroid(p * 1.85) / 1.85;
  return max(tunnel, -gyr);
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.002, 0.0);
  return normalize(vec3(
    mapTunnel(p + e.xyy) - mapTunnel(p - e.xyy),
    mapTunnel(p + e.yxy) - mapTunnel(p - e.yxy),
    mapTunnel(p + e.yyx) - mapTunnel(p - e.yyx)
  ));
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float a = uPhase * TAU;
  vec3 ro = vec3(sin(a) * 0.22, cos(a) * 0.22, 0.0);
  vec3 rd = normalize(vec3(uv, 1.15));
  rd.xy *= rot(sin(a) * 0.15);

  float t = 0.0;
  float glowCyan = 0.0;
  float glowGold = 0.0;

  for (int i = 0; i < 88; i++) {
    vec3 p = ro + rd * t;
    float d = mapTunnel(p);
    float ringWave = abs(sin((p.z + a) * 1.5));
    glowGold += (0.011 * ringWave) / (0.04 + abs(d) * 9.0);
    glowCyan += (0.009 * (1.0 - ringWave)) / (0.04 + abs(d) * 9.0);
    if (d < 0.0015 || t > 22.0) break;
    t += d * 0.72;
  }

  vec3 col = vec3(0.015, 0.025, 0.024);
  if (t < 22.0) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p);
    float fres = pow(1.0 - max(dot(n, -rd), 0.0), 2.6);
    float stripe = smoothstep(0.75, 0.98, sin((p.z + a) * 3.0));
    vec3 base = vec3(0.04, 0.075, 0.068);
    col = base * (0.4 + 0.6 * max(n.y, 0.0))
        + vec3(0.95, 0.76, 0.28) * stripe * 0.65
        + vec3(0.20, 0.84, 0.62) * fres * 0.55;
    col = mix(vec3(0.015, 0.028, 0.032), col, exp(-t * 0.14));
  }

  col += vec3(0.96, 0.78, 0.30) * glowGold * 0.45;
  col += vec3(0.22, 0.78, 0.98) * glowCyan * 0.45;
  col *= 1.0 - 0.34 * dot(uv, uv);
  col = pow(max(col, 0.0), vec3(0.92));
  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
