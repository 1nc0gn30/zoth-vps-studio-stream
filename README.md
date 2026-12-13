# Zoth Sovereign VPS Studio Stream GUI (v10.0)

Zero-dependency Node.js 22 + `node:sqlite` broadcast studio engine powering the 24/7 Sovereign VPS livestream (`1280×720@30fps` via `Xvfb :99` + headless Chromium kiosk + `audio-engine.py` v2.0 + `ffmpeg` RTMP), hardware NVIDIA GPU digital art forge, broadcast ad spaces & QR server, neural radio voice mastering lab, and the installable PWA **Studio Broadcast Director** web console (`/studio`).

## What It Does
- **On-Air Broadcast HUD (`/`)**: Fixed `1280×720` broadcast canvas with self-hosted WOFF2 typography (`Syne`, `Space Grotesk`, `JetBrains Mono`), live 12-track autonomous fleet rail, **8 rotating scenes** (`01 BRIDGE`, `02 EMPIRE`, `03 FORGE`, `04 TOPO`, `05 VELOCITY`, `06 APPS`, `07 ART LAB`, `08 SPONSOR`), Dual-Layer U+2800 3D Braille Astrolabe, tangent-space normal-mapped PBR sphere, 3 live co-host/announcer decks (`1NC0GN30 × GHOSTBYTE × STUDIO ANNOUNCER`) with 24-bar mirrored spectrum, Broadcast Lower-Third Chyron v2, active Rundown Cue pill, and SSE zero-downtime hot-reload.
- **GPU Digital Art Lab (`gpu-art-forge/` + `Scene 07 · ART LAB`)**:
  - Hardware-accelerated OpenGL 4.6 GLSL raymarching forge compiled for local **NVIDIA Quadro P1000** (`gpu-art-forge/gpu_art_forge.c`), producing 6 `1280×720` stills and 48-frame looping WebP animations (`Obsidian Cathedral`, `Quantum Mandelbulb`, `Liquid Gold Silk`, `Crystalline Voronoi`, `Hyperbolic Torus`, `Bayer Cyber Horizon`), plus a Colab Tesla T4 SDXL-Turbo generator (`gpu-art-forge/colab_stream_art_forge.py`).
  - Three live 30fps audio-BPM & voice-reactive procedural art engines (`Clifford Strange Attractor`, `Sacred Cymatics Mandala`, `Liquid Gold Flow Silk`), plus **Full-Canvas Cinema Art Takeover** and optional Bayer 4×4 dither studio overlay.
- **Broadcast Ads & Ad Spaces (`lib/ads.mjs` + `lib/qr.mjs` + `Scene 08 · SPONSOR`)**:
  - Zero-dependency ISO QR Code SVG generator (`/api/qr.svg`, OpenCV-verified) + full impression & break ledger.
  - **Ad Space 1**: Persistent Right-Rail Corner Sponsor Dock with rotating scannable QR cards.
  - **Ad Space 2**: Sliding Sponsored Lower-Third L-Bar Banner with QR & live countdown bar.
  - **Ad Space 3**: `Scene 08 · SPONSOR` Commercial Break stage + optional Full-Screen Commercial Takeover + synchronized **Studio Announcer** voice ad-read with stereo broadcast stinger.
  - 8 ready-to-air sponsor creatives (including `"Sponsor This Stream"` media kit) + full CRUD Ad Manager and auto-break scheduler in `/studio`.
- **High-Quality Studio Voices v2.0 (`audio/audio-engine.py` + `audio/voice_master.py`)**:
  - Upgraded neural voices (`1NC0GN30` → `en-US-AndrewMultilingualNeural`, `GHOSTBYTE` → `en-US-AvaMultilingualNeural`, `STUDIO ANNOUNCER` → `en-US-ChristopherNeural`) hot-configurable via `/tmp/zoth-stream-voice-cfg.json`.
  - 4 multi-band broadcast radio DSP mastering chains (`broadcast_warm`, `cinema_deep`, `crisp_studio`, `natural_clean` mastered to `-14 LUFS` via `ffmpeg` high-pass/de-mud/presence EQ/de-esser/compressor/loudnorm) + pure-NumPy stereo procedural broadcast stingers (`ad_stinger`, `breaking_chime`).
  - Live **in-browser headphone voice audition** (`POST /api/voice/preview` → real mastered `audio/wav`).
- **Studio Broadcast Director GUI (`/studio` & `/control`)**: Installable PWA with Single & ATEM Split A/B Studio Mode, rolling EPYC CPU & mic sparklines, 8-Scene switcher (`0`, `1–8`, `K`, `R`), GPU Art Lab Director, Broadcast Ad Spaces & Sponsor Manager, Studio Voice Lab with headphone audition, Timed Show Rundown Sequencer (including `gpu_art_showcase`), 16-pack PBR spotlight picker, Chyron Presets, custom ticker, and secret-redacted Broadcast Logs.

## How It Works
- Reads live SQLite state from `/home/zoth/agents/state.db`, Quest 3S PBR packs from `/home/zoth/vr-workspace/gpu-assets`, and hardware-rendered GPU loops from `/home/zoth/stream/art-gallery`.
- Coordinates with `/home/zoth/stream/audio-engine.py` v2.0 via `/tmp/zoth-stream-audio-state.json` (read), `/tmp/zoth-stream-cmd.json` (atomic commands: `skip`, `track`, `say` with `speaker` & `stinger`), and `/tmp/zoth-stream-voice-cfg.json` (hot-reloaded voice/DSP/mix settings).
- Pushes instant `<50ms` updates to Chromium kiosk and `/studio` sessions over Server-Sent Events (`GET /api/events`).
- Decoupled from `zoth-vps-broadcaster.service` via `Wants=zoth-vps-stream-hud.service`, so HUD/Studio restarts never drop the live RTMP broadcast.

## HTTP Endpoints
- `GET /` — `1280×720` Broadcast HUD (`?scene=bridge|empire|forge|topology|velocity|ecosystem|art|sponsor`)
- `GET /studio`, `GET /control` — Studio Broadcast Director Console
- `GET /health`, `/manifest.json`, `/icon.svg`, `/fonts/*`, `/art-asset/*`, `/gpu-asset/*`
- `GET /api/telemetry`, `/api/audio`, `/api/playlist`, `/api/art`, `/api/ads`, `/api/voice`, `/api/qr.svg?text=...`, `/api/rundown`, `/api/presets`, `/api/logs`, `/api/events`, `/api/snapshot.png`
- `POST /api/control/{scene,pbr,art,ads,ad-banner,ad-break,voice,alert,presets,rundown,ticker,ecosystem,audio,macro,reload}`
- `POST /api/voice/preview` — Synthesizes and returns mastered `audio/wav` for instant director audition

## ZothOS CLI (`vps-studio`)
```bash
vps-studio status [--json]
vps-studio url
vps-studio scene auto|bridge|empire|forge|topology|velocity|ecosystem|art|sponsor [cycleSec]
vps-studio art gpu_gallery|clifford|mandala|flow_silk [pieceId|auto]
vps-studio cinema on|off [dither:on|off]
vps-studio ads
vps-studio ad-lbar [adId|auto] [durationSec]
vps-studio ad-break [adId|auto] [stage|full] [durationSec] [novoice]
vps-studio ad-clear
vps-studio macro ship_spotlight|pbr_showcase|empire_green|velocity_pulse|return_auto
vps-studio rundown full_showcase|ship_special|pbr_tour|gpu_art_showcase|next|stop|status
vps-studio alert "<headline>" "[detail]" [gold|cyan|em|crimson] [durationSec]
vps-studio alert-clear
vps-studio say 1nc0gn30|ghostbyte|announcer "<message>" [ad_stinger|breaking_chime]
vps-studio voice
vps-studio track <1-12>
vps-studio skip
vps-studio pbr <slug|auto>
vps-studio ticker "<bulletin|clear>"
vps-studio logs
vps-studio reload
vps-studio snap [output.png]
```

## Verification & Testing
```bash
node --no-warnings test-studio-suite.mjs
```

---
Engineered by Neal Frazier Tech (@1nc0gn30) • NullAI Platform
