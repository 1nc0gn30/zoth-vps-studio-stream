#version 330 core
in vec2 vUV;
out vec4 fragColor;
uniform vec2 uRes;
uniform float uPhase;

const float TAU = 6.28318530718;

vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}

// Returns vec3(distToCell, edgeDist, cellHash)
vec3 voronoi(vec2 x, float a) {
  vec2 n = floor(x);
  vec2 f = fract(x);
  vec2 mg, mr;
  float md = 8.0;
  float idHash = 0.0;

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash2(n + g);
      o = 0.5 + 0.42 * sin(a + TAU * o);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < md) {
        md = d;
        mr = r;
        mg = g;
        idHash = fract(sin(dot(n + g, vec2(41.1, 289.7))) * 43758.5453);
      }
    }
  }
  md = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 o = hash2(n + g);
      o = 0.5 + 0.42 * sin(a + TAU * o);
      vec2 r = g + o - f;
      if (dot(mr - r, mr - r) > 0.00001) {
        md = min(md, dot(0.5 * (mr + r), normalize(r - mr)));
      }
    }
  }
  return vec3(length(mr), md, idHash);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float a = uPhase * TAU;

  vec3 v1 = voronoi(uv * 5.2 + vec2(cos(a) * 0.25, sin(a) * 0.25), a);
  vec3 v2 = voronoi(uv * 10.4 - vec2(sin(a) * 0.2, cos(a) * 0.2), -a);

  // Orbiting gold & cyan studio light sources
  vec2 lightGold = vec2(cos(a) * 0.65, sin(a) * 0.42);
  vec2 lightCyan = vec2(-cos(a) * 0.72, -sin(a) * 0.48);

  float facetShade = 0.5 + 0.5 * sin(v1.z * TAU + a + dot(uv, lightGold) * 4.0);
  float distG = exp(-length(uv - lightGold) * 1.9);
  float distC = exp(-length(uv - lightCyan) * 1.8);

  float goldSeam = smoothstep(0.055, 0.008, v1.y);
  float microSeam = smoothstep(0.045, 0.008, v2.y) * 0.35;

  vec3 obsidian = vec3(0.028, 0.045, 0.040);
  vec3 facetCol = obsidian * (0.7 + 0.9 * facetShade)
                + vec3(0.20, 0.82, 0.58) * smoothstep(0.55, 1.0, v1.z) * 0.22
                + vec3(0.95, 0.76, 0.28) * distG * (0.28 + 0.55 * facetShade)
                + vec3(0.22, 0.76, 0.98) * distC * (0.25 + 0.45 * (1.0 - facetShade));

  // Crisp glowing liquid-gold & cyan caustic seams
  vec3 seamCol = mix(vec3(0.98, 0.82, 0.34), vec3(0.32, 0.86, 0.98), smoothstep(0.0, 1.0, distC / max(distG + distC, 0.001)));
  vec3 col = facetCol + seamCol * (goldSeam * 1.15 + microSeam * 0.5);
  col += vec3(1.0, 0.95, 0.78) * pow(goldSeam, 3.0) * 0.55;

  col *= 1.0 - 0.30 * dot(uv, uv);
  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
