# Zoth Sovereign VPS Studio Stream GUI (v9.1)

Zero-dependency Node.js 22 + `node:sqlite` broadcast studio engine powering the 24/7 Sovereign VPS livestream (`1280×720@30fps` via `Xvfb :99` + headless Chromium kiosk + `audio-engine.py` + `ffmpeg` RTMP) and the responsive **Studio Broadcast Director** web console (`/studio`).

## What It Does
- **On-Air Broadcast HUD (`/`)**: Fixed `1280×720` broadcast canvas with self-hosted WOFF2 typography (`Syne`, `Space Grotesk`, `JetBrains Mono`), live 12-track autonomous fleet rail, 6 rotating scenes (`01 BRIDGE`, `02 EMPIRE`, `03 FORGE`, `04 TOPO`, `05 VELOCITY`, `06 APPS`), Dual-Layer U+2800 3D Braille Astrolabe, per-pixel tangent-space normal-mapped Quest 3S PBR sphere, 16 deduplicated Quest 3S PBR material packs, live co-host holographic avatars (`1NC0GN30 × GHOSTBYTE`) with 24-bar mirrored spectrum, Broadcast Lower-Third Chyron v2 (4 styles + countdown bar), and SSE zero-downtime hot-reload.
- **Studio Broadcast Director GUI (`/studio` & `/control`)**: Responsive desktop/tablet/mobile production switcher with live 16:9 Program Monitor (Live HUD iframe or true Xvfb `/api/snapshot.png`), private local Preview Bus, 6-Scene switcher + cycle cadence + hotkeys (`0`, `1–6`, `K`, `R`), 1-Tap Show Macros, 16-pack PBR spotlight picker, 12-track audio deck & live TTS co-host shoutout composer, Broadcast Chyron studio with inline preview, custom bottom ticker bulletin editor, Scene 06 Apps card editor, and redacted Broadcast Logs viewer.

## How It Works
- Reads live SQLite state from `/home/zoth/agents/state.db` (`runs`, `readme_queue`, `qa_queue`, `pr_audits`, `ci_heals`, `site_health`, `gpu_jobs`, `x_posts`) and Quest 3S PBR packs from `/home/zoth/vr-workspace/gpu-assets`.
- Coordinates with `/home/zoth/stream/audio-engine.py` via `/tmp/zoth-stream-audio-state.json` (read) and `/tmp/zoth-stream-cmd.json` (atomic write for `skip` and live TTS `say`).
- Pushes instant `<50ms` updates to both the live Chromium kiosk and all open `/studio` sessions over Server-Sent Events (`GET /api/events`).
- Decoupled from `zoth-vps-broadcaster.service` via `Wants=zoth-vps-stream-hud.service`, so restarting `zoth-vps-stream-hud.service` never interrupts `ffmpeg` or drops the RTMP broadcast.

## HTTP Endpoints
- `GET /` — `1280×720` Broadcast HUD (supports `?scene=bridge|empire|forge|topology|velocity|ecosystem`)
- `GET /studio`, `GET /control` — Studio Broadcast Director Console
- `GET /health` — Service version, reload nonce, SSE client count, and `ffmpeg`/`audio-engine`/`chromium`/`Xvfb` status
- `GET /api/telemetry`, `GET /api/audio`, `GET /api/playlist`, `GET /api/logs`, `GET /api/events`, `GET /api/snapshot.png`
- `POST /api/control/{scene,pbr,alert,ticker,ecosystem,audio,macro,reload}`

## ZothOS CLI (`vps-studio`)
```bash
vps-studio status
vps-studio scene auto|bridge|empire|forge|topology|velocity|ecosystem [cycleSec]
vps-studio macro ship_spotlight|pbr_showcase|empire_green|velocity_pulse|return_auto
vps-studio alert "<headline>" "[detail]" [gold|cyan|em|crimson] [durationSec]
vps-studio alert-clear
vps-studio say 1nc0gn30|ghostbyte "<message>"
vps-studio skip
vps-studio pbr <slug|auto>
vps-studio ticker "<bulletin|clear>"
vps-studio reload
vps-studio snap [output.png]
```

## Verification & Testing
```bash
node --no-warnings test-studio-suite.mjs
```

---
Engineered by Neal Frazier Tech (@1nc0gn30) • NullAI Platform
