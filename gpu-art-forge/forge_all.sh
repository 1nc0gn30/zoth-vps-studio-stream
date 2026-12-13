#!/usr/bin/env bash
set -euo pipefail
export __EGL_VENDOR_LIBRARY_FILENAMES=/usr/share/glvnd/egl_vendor.d/10_nvidia.json
DIR="$(cd "$(dirname "$0")" && pwd)"
OUT_ROOT="${1:-$(dirname "$DIR")/art-gallery}"
mkdir -p "$OUT_ROOT"

if [ ! -x "$DIR/gpu_art_forge" ]; then
  gcc -O3 -Wall "$DIR/gpu_art_forge.c" -ldl -o "$DIR/gpu_art_forge"
fi

forge_one() {
  local id="$1" title="$2" sub="$3" frag="$4" accent="$5"
  local dest="$OUT_ROOT/$id"
  mkdir -p "$dest"

  # 1. Render ultra-crisp 1280x720 hardware GPU still
  local raw_still="/tmp/forge_still_${id}.rgba"
  local info
  info=$("$DIR/gpu_art_forge" "$DIR/$frag" 1280 720 1 "$raw_still")
  echo "[$id STILL] $info"
  ffmpeg -y -loglevel error -f rawvideo -pixel_format rgba -video_size 1280x720 -i "$raw_still" \
    -frames:v 1 "$dest/still.png"
  rm -f "$raw_still"

  # 2. Render seamless 48-frame 640x360 animated GPU loop (3.0s @ 16fps)
  local raw_loop="/tmp/forge_loop_${id}.rgba"
  local loop_info
  loop_info=$("$DIR/gpu_art_forge" "$DIR/$frag" 640 360 48 "$raw_loop")
  echo "[$id LOOP]  $loop_info"
  ffmpeg -y -loglevel error -f rawvideo -pixel_format rgba -video_size 640x360 -framerate 16 -i "$raw_loop" \
    -c:v libwebp -loop 0 -q:v 74 -preset default -an "$dest/loop.webp"
  rm -f "$raw_loop"

  local gpu_rend
  gpu_rend=$(echo "$info" | grep '^GPU_RENDERER=' | cut -d= -f2- || echo "NVIDIA Quadro P1000")
  local render_ms
  render_ms=$(echo "$loop_info" | grep -oE 'ms=[0-9.]+' | cut -d= -f2 || echo "0")

  cat > "$dest/meta.json" <<JSON
{
  "id": "$id",
  "title": "$title",
  "subtitle": "$sub",
  "shader": "$frag",
  "gpu": "$gpu_rend",
  "accent": "$accent",
  "stillSize": "1280x720",
  "loopSize": "640x360@16fps",
  "frames": 48,
  "renderMs": $render_ms
}
JSON
}

forge_one "01-obsidian-cathedral" "Obsidian Gold Cathedral" "Raymarched 3D SDF Vault · Volumetric God-Rays" "01-obsidian-cathedral.frag" "gold"
forge_one "02-quantum-mandelbulb" "Quantum Mandelbulb" "3D Power-8 Fractal · Orbit-Trap Iridescence" "02-quantum-mandelbulb.frag" "cyan"
forge_one "03-liquid-gold-silk" "Liquid Gold Nebula" "Multi-Octave Domain-Warped Fluid Silk" "03-liquid-gold-silk.frag" "gold"
forge_one "04-crystalline-voronoi" "Crystalline Prism Lattice" "Faceted Obsidian Voronoi · Studio Caustics" "04-crystalline-voronoi.frag" "em"
forge_one "05-hyperbolic-torus" "Hyperbolic Quantum Tunnel" "Raymarched Gyroid Lattice · Plasma Rings" "05-hyperbolic-torus.frag" "cyan"
forge_one "06-bayer-cyber-horizon" "Ordered Bayer Horizon" "Retrowave 24K Sun · Bayer 4×4 Dither Grid" "06-bayer-cyber-horizon.frag" "gold"

ls -lh "$OUT_ROOT"/*/{still.png,loop.webp}
