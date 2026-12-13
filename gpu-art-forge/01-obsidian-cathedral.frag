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

float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

float sdOctahedron(vec3 p, float s) {
  p = abs(p);
  return (p.x + p.y + p.z - s) * 0.57735027;
}

vec2 mapScene(vec3 p) {
  // Endless smooth travel down the grand central nave
  p.z += uPhase * 3.0;
  vec3 q = p;
  q.xy *= rot(sin(p.z * 0.14) * 0.12);

  // Open central corridor carved out of repeating architectural bay (z period = 3.0)
  vec3 r = q;
  r.z = mod(r.z + 1.5, 3.0) - 1.5;

  // Flanking obsidian monolith columns on left & right walls
  vec3 cp = vec3(abs(r.x) - 1.55, r.y, r.z);
  float pillar = sdBox(cp, vec3(0.28, 2.2, 0.28)) - 0.03;
  // Overhead vaulted arch ribs & obsidian floor
  float arch = max(abs(length(vec2(r.x, r.y - 0.35)) - 1.55) - 0.10, abs(r.z) - 0.14);
  float floorPlane = r.y + 1.12;
  float ceilBeam = sdBox(vec3(r.x, r.y - 1.65, r.z), vec3(1.8, 0.12, 0.16));
  float obsidian = min(min(pillar, arch), min(floorPlane, ceilBeam));

  // Floating 24K gold halo rings & levitating sacred octahedron down the nave
  float halo = length(vec2(length(vec2(r.x, r.y - 0.05)) - 0.78, r.z)) - 0.028;
  vec3 op = vec3(r.x, r.y - 0.05 - 0.12 * sin(uPhase * TAU), r.z);
  op.xz *= rot(uPhase * TAU);
  op.xy *= rot(uPhase * TAU * 0.5);
  float relic = sdOctahedron(op, 0.24);
  float floorTrim = max(abs(abs(r.x) - 0.92) - 0.025, abs(r.y + 1.10) - 0.02);
  float gold = min(min(halo, relic), floorTrim);

  return (gold < obsidian) ? vec2(gold, 1.0) : vec2(obsidian, 0.0);
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.002, 0.0);
  return normalize(vec3(
    mapScene(p + e.xyy).x - mapScene(p - e.xyy).x,
    mapScene(p + e.yxy).x - mapScene(p - e.yxy).x,
    mapScene(p + e.yyx).x - mapScene(p - e.yyx).x
  ));
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float a = uPhase * TAU;
  vec3 ro = vec3(sin(a) * 0.16, -0.10 + cos(a) * 0.08, -1.2);
  vec3 rd = normalize(vec3(uv, 1.25));

  float t = 0.0;
  float matId = 0.0;
  float glowGold = 0.0;
  float glowCyan = 0.0;

  for (int i = 0; i < 96; i++) {
    vec3 p = ro + rd * t;
    vec2 h = mapScene(p);
    if (h.y > 0.5) glowGold += 0.011 / (0.03 + abs(h.x) * 10.0);
    else glowCyan += 0.0025 / (0.08 + abs(h.x) * 8.0);
    if (h.x < 0.0015 || t > 26.0) {
      matId = h.y;
      break;
    }
    t += h.x * 0.82;
  }

  vec3 fogCol = vec3(0.016, 0.028, 0.026);
  vec3 col = fogCol;
  if (t < 26.0) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p);
    vec3 l1 = normalize(vec3(0.4, 0.85, -0.5));
    vec3 l2 = normalize(vec3(-0.6, 0.2, 0.6));
    float d1 = max(dot(n, l1), 0.0);
    float d2 = max(dot(n, l2), 0.0);
    float spec = pow(max(dot(reflect(-l1, n), -rd), 0.0), 34.0);
    float fres = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);

    if (matId > 0.5) {
      vec3 base = vec3(0.95, 0.74, 0.24);
      col = base * (0.35 + d1 * 1.1) + vec3(1.0, 0.94, 0.72) * spec * 1.4 + vec3(0.96, 0.80, 0.36) * fres * 0.6;
    } else {
      vec3 base = vec3(0.045, 0.075, 0.064);
      col = base * (0.3 + d1 * 1.0)
          + vec3(0.18, 0.80, 0.58) * d2 * 0.26
          + vec3(0.92, 0.75, 0.28) * spec * 0.65
          + vec3(0.22, 0.78, 0.96) * fres * 0.42;
    }
    col = mix(fogCol, col, exp(-t * 0.11));
  }

  col += vec3(0.96, 0.76, 0.28) * glowGold * 0.46;
  col += vec3(0.18, 0.78, 0.65) * glowCyan * 0.30;
  // ACES filmic curve for deep obsidian blacks and lustrous gold
  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  col *= 1.0 - 0.34 * dot(uv, uv);
  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
