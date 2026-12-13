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

vec2 mandelbulbDE(vec3 pos) {
  vec3 z = pos;
  float dr = 1.0;
  float r = 0.0;
  float trap = 1e6;
  float power = 8.0 + 0.45 * sin(uPhase * TAU);

  for (int i = 0; i < 9; i++) {
    r = length(z);
    if (r > 2.2) break;
    trap = min(trap, length(z.xz) * 0.7 + abs(z.y) * 0.4);
    float theta = acos(clamp(z.z / max(r, 1e-5), -1.0, 1.0));
    float phi = atan(z.y, z.x);
    dr = pow(r, power - 1.0) * power * dr + 1.0;
    float zr = pow(r, power);
    theta *= power;
    phi *= power;
    z = zr * vec3(sin(theta) * cos(phi), sin(phi) * sin(theta), cos(theta));
    z += pos;
  }
  return vec2(0.5 * log(max(r, 1e-5)) * r / max(dr, 1e-5), trap);
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0015, 0.0);
  return normalize(vec3(
    mandelbulbDE(p + e.xyy).x - mandelbulbDE(p - e.xyy).x,
    mandelbulbDE(p + e.yxy).x - mandelbulbDE(p - e.yxy).x,
    mandelbulbDE(p + e.yyx).x - mandelbulbDE(p - e.yyx).x
  ));
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float a = uPhase * TAU;

  vec3 ro = vec3(0.0, 0.0, -2.75);
  vec3 rd = normalize(vec3(uv, 1.55));
  ro.xz *= rot(a);
  rd.xz *= rot(a);
  ro.yz *= rot(0.32 + 0.22 * sin(a));
  rd.yz *= rot(0.32 + 0.22 * sin(a));

  float t = 0.0;
  float trap = 1.0;
  float glow = 0.0;
  bool hit = false;

  for (int i = 0; i < 96; i++) {
    vec3 p = ro + rd * t;
    vec2 d = mandelbulbDE(p);
    glow += 0.005 / (0.04 + abs(d.x) * 18.0);
    if (d.x < 0.0012) {
      trap = d.y;
      hit = true;
      break;
    }
    if (t > 6.5) break;
    t += d.x * 0.85;
  }

  vec3 bg = mix(vec3(0.012, 0.018, 0.018), vec3(0.025, 0.055, 0.068), clamp(1.0 - length(uv) * 1.1, 0.0, 1.0));
  vec3 col = bg;

  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p);
    vec3 l1 = normalize(vec3(0.65, 0.75, -0.45));
    vec3 l2 = normalize(vec3(-0.75, -0.35, 0.55));
    float d1 = max(dot(n, l1), 0.0);
    float d2 = max(dot(n, l2), 0.0);
    float spec = pow(max(dot(reflect(-l1, n), -rd), 0.0), 36.0);
    float fres = pow(1.0 - max(dot(n, -rd), 0.0), 2.6);

    vec3 obsidian = vec3(0.05, 0.08, 0.07);
    vec3 gold = vec3(0.95, 0.72, 0.22);
    vec3 em = vec3(0.16, 0.78, 0.56);
    vec3 cyan = vec3(0.18, 0.72, 0.96);

    vec3 surf = mix(obsidian, gold, smoothstep(0.12, 0.45, trap));
    surf = mix(surf, mix(em, cyan, smoothstep(0.45, 0.85, trap)), smoothstep(0.38, 0.78, trap));
    float ao = clamp(0.22 + trap * 1.15, 0.14, 1.0);

    col = surf * (0.14 + d1 * 0.95) * ao
        + cyan * d2 * 0.28
        + vec3(1.0, 0.92, 0.72) * spec * 0.72
        + mix(gold, cyan, 0.4) * fres * 0.58;
  }

  col += mix(vec3(0.92, 0.72, 0.24), vec3(0.20, 0.76, 0.96), 0.45) * glow * 0.22;
  // ACES filmic tone mapping (zero white blowout!)
  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  col *= 1.0 - 0.30 * dot(uv, uv);
  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
