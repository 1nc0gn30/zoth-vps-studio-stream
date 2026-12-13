import fs from 'node:fs';
import {
  SCENE_FILE,
  ALERT_FILE,
  PBR_PIN_FILE,
  ART_STATE_FILE,
  CMD_FILE,
  VALID_SCENES,
  VALID_ALERT_STYLES,
  VALID_ART_MODES,
  writeJsonAtomic,
  readJsonSafe,
} from './config.mjs';

export const RUNDOWN_PRESETS = {
  full_showcase: {
    id: 'full_showcase',
    name: 'Full 6-Scene Showcase (2m)',
    description: 'Cycles all 6 broadcast scenes with timed chyrons, then resumes Auto.',
    steps: [
      { label: '01 Bridge · Astrolabe & 3D PBR', scene: 'bridge', durationSec: 20, alert: { badge: 'LIVE STUDIO', title: 'SOVEREIGN VPS · COMMAND BRIDGE', detail: 'Dual-Layer Braille Astrolabe + Tesla T4 PBR', style: 'gold' } },
      { label: '02 Empire · 8-Site Matrix', scene: 'empire', durationSec: 20, alert: { badge: 'ALL GREEN', title: '8 PRODUCTION ENDPOINTS · HTTP 200', detail: 'Live Latency Sparklines · SSL & SEO/AEO Verified', style: 'em' } },
      { label: '03 Forge · Rings & 16 PBRs', scene: 'forge', durationSec: 20 },
      { label: '04 Topology · Sovereign Mesh', scene: 'topology', durationSec: 20 },
      { label: '05 Velocity · 24H Stacked Ops', scene: 'velocity', durationSec: 20, alert: { badge: '24/7 OPS', title: 'AUTONOMOUS FLEET VELOCITY', detail: '12 Active Tracks · CI Healer 0 Failing · PR Auditor Live', style: 'gold' } },
      { label: '06 Apps · Android & Quest 3S', scene: 'ecosystem', durationSec: 20, alert: { badge: 'APP HUB', title: 'SOVEREIGN APPS & QUEST 3S VR LIVE', detail: 'Held v3.3 · World of Zoth VR · Zoth Pill Capsule', style: 'cyan' } },
    ],
  },
  ship_special: {
    id: 'ship_special',
    name: 'Ship Release Special (75s)',
    description: 'Spotlights Android/Quest 3S releases, 3D PBR forge, and 24H velocity.',
    steps: [
      { label: '06 Apps · Release Spotlight', scene: 'ecosystem', durationSec: 25, alert: { badge: 'SHIPPED', title: 'HELD v3.3 + QUEST 3S VR APPS SHIPPED', detail: 'Tailscale App Hub · 10 Verified Apps Online', style: 'gold' } },
      { label: '01 Bridge · Obsidian Gold PBR', scene: 'bridge', pbrPin: 'obsidian_gold_circuit', durationSec: 25, alert: { badge: 'GPU FORGE', title: 'COLAB TESLA T4 · 1024² PBR MATERIALS', detail: 'Normal-Mapped Quest 3S Assets Synced to VPS', style: 'cyan' } },
      { label: '05 Velocity · Live Fleet Output', scene: 'velocity', durationSec: 25 },
    ],
  },
  pbr_tour: {
    id: 'pbr_tour',
    name: 'Quest 3S PBR Material Tour (90s)',
    description: 'Spotlights 6 distinct Tesla T4 materials on the 3D normal-mapped sphere.',
    steps: [
      { label: 'Obsidian Gold Circuit', scene: 'bridge', pbrPin: 'obsidian_gold_circuit', durationSec: 15, alert: { badge: 'PBR 1/6', title: 'OBSIDIAN GOLD CIRCUIT · 1024²', detail: 'Tangent-Space Normal + Roughness · Quest 3S Ready', style: 'gold' } },
      { label: 'Aurora Plasma Tile', scene: 'bridge', pbrPin: 'aurora_plasma_tile', durationSec: 15, alert: { badge: 'PBR 2/6', title: 'AURORA PLASMA TILE · 1024²', detail: 'Tesla T4 PyTorch CUDA Procedural Forge', style: 'cyan' } },
      { label: 'Velvet Gold Damask', scene: 'bridge', pbrPin: 'velvet_gold_damask', durationSec: 15 },
      { label: 'Deep Sea Coral Slate', scene: 'bridge', pbrPin: 'deep_sea_coral_slate', durationSec: 15 },
      { label: 'Stealth Anodized Hex', scene: 'bridge', pbrPin: 'stealth_anodized_hex', durationSec: 15 },
      { label: '03 Forge · Full 16-Pack Gallery', scene: 'forge', pbrPin: 'cyber_ceramic_white', durationSec: 15 },
    ],
  },
  gpu_art_showcase: {
    id: 'gpu_art_showcase',
    name: 'GPU Art Lab + Sponsor Showcase (2m)',
    description: 'Cycles Quadro P1000 raymarched GLSL loops, live audio-reactive fractals, and Sponsor Stage.',
    steps: [
      { label: 'GPU Art · Obsidian Cathedral', scene: 'art', artMode: 'gpu_gallery', artPiece: '01-obsidian-cathedral', durationSec: 20, alert: { badge: 'GPU ART LAB', title: 'QUADRO P1000 GLSL · OBSIDIAN CATHEDRAL', detail: 'Hardware Raymarched 3D Vault + 24K Gold Octahedron', style: 'gold' } },
      { label: 'GPU Art · Quantum Mandelbulb', scene: 'art', artMode: 'gpu_gallery', artPiece: '02-quantum-mandelbulb', durationSec: 20, alert: { badge: '3D FRACTAL', title: 'POWER-8 MANDELBULB · ACES FILMIC', detail: 'OpenGL 4.6 Shader Forge · Seamless 48-Frame Loop', style: 'cyan' } },
      { label: 'Live Shader · Clifford Attractor', scene: 'art', artMode: 'clifford', durationSec: 20, alert: { badge: 'LIVE 30FPS', title: 'CLIFFORD STRANGE ATTRACTOR · BPM SYNC', detail: 'Audio-Reactive Procedural Digital Art Canvas', style: 'gold' } },
      { label: 'Live Shader · Sacred Cymatics', scene: 'art', artMode: 'mandala', durationSec: 20 },
      { label: 'GPU Art · Bayer Cyber Horizon', scene: 'art', artMode: 'gpu_gallery', artPiece: '06-bayer-cyber-horizon', durationSec: 20 },
      { label: '08 Sponsor · Commercial Spotlight', scene: 'sponsor', durationSec: 20 },
    ],
  },
};

export function createRundownController(broadcastEvent) {
  let active = false;
  let name = '';
  let presetId = '';
  let steps = [];
  let stepIndex = -1;
  let stepEndsAt = 0;
  let timer = null;

  function clearTimer() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function returnToAuto() {
    const now = Date.now();
    writeJsonAtomic(SCENE_FILE, { mode: 'auto', cycleSec: 20, ts: now });
    try { if (fs.existsSync(ALERT_FILE)) fs.unlinkSync(ALERT_FILE); } catch {}
    try { if (fs.existsSync(PBR_PIN_FILE)) fs.unlinkSync(PBR_PIN_FILE); } catch {}
    broadcastEvent({ type: 'scene', mode: 'auto', cycleSec: 20, rundown: getState() });
  }

  function applyStep(idx) {
    clearTimer();
    if (idx >= steps.length) {
      active = false;
      stepIndex = -1;
      stepEndsAt = 0;
      returnToAuto();
      return;
    }
    const step = steps[idx];
    stepIndex = idx;
    const durSec = Math.max(5, Math.min(180, Number(step.durationSec || 20)));
    const now = Date.now();
    stepEndsAt = now + durSec * 1000;

    if (step.scene && ['auto', ...VALID_SCENES].includes(step.scene)) {
      writeJsonAtomic(SCENE_FILE, { mode: step.scene, cycleSec: 20, ts: now });
    }
    if (step.pbrPin) {
      writeJsonAtomic(PBR_PIN_FILE, { slug: String(step.pbrPin).toLowerCase(), ts: now });
    } else if (step.pbrPin === null) {
      try { if (fs.existsSync(PBR_PIN_FILE)) fs.unlinkSync(PBR_PIN_FILE); } catch {}
    }
    if (step.artMode && VALID_ART_MODES.includes(step.artMode)) {
      const curArt = readJsonSafe(ART_STATE_FILE, {}) || {};
      writeJsonAtomic(ART_STATE_FILE, {
        mode: step.artMode,
        pieceId: step.artPiece !== undefined ? step.artPiece : (curArt.pieceId || null),
        fullscreen: Boolean(step.artFullscreen),
        ditherOverlay: Boolean(curArt.ditherOverlay),
        rotateSec: curArt.rotateSec || 18,
        ts: now,
      });
    }
    if (step.alert && step.alert.title) {
      const style = VALID_ALERT_STYLES.includes(step.alert.style) ? step.alert.style : 'gold';
      writeJsonAtomic(ALERT_FILE, {
        kind: 'RUNDOWN',
        badge: String(step.alert.badge || 'SHOW CUE').slice(0, 28),
        title: String(step.alert.title).slice(0, 96),
        detail: String(step.alert.detail || '').slice(0, 120),
        style,
        ts: now,
        expiresAt: now + Math.min(durSec, 30) * 1000,
      });
    } else {
      try { if (fs.existsSync(ALERT_FILE)) fs.unlinkSync(ALERT_FILE); } catch {}
    }
    if (step.say && step.say.text) {
      const sp = ['1nc0gn30', 'ghostbyte', 'announcer'].includes(step.say.speaker) ? step.say.speaker : '1nc0gn30';
      writeJsonAtomic(CMD_FILE, {
        ts: now,
        action: 'say',
        speaker: sp,
        text: String(step.say.text).trim().slice(0, 320),
      });
    }

    broadcastEvent({ type: 'rundown', mode: step.scene || 'auto', rundown: getState() });
    timer = setTimeout(() => applyStep(idx + 1), durSec * 1000);
    timer.unref();
  }

  function start(opts = {}) {
    if (opts.preset && RUNDOWN_PRESETS[opts.preset]) {
      const p = RUNDOWN_PRESETS[opts.preset];
      presetId = p.id;
      name = p.name;
      steps = p.steps.map((s) => ({ ...s }));
    } else if (Array.isArray(opts.steps) && opts.steps.length) {
      presetId = 'custom';
      name = String(opts.name || 'Custom Rundown').slice(0, 48);
      steps = opts.steps.slice(0, 12).map((s, i) => ({
        label: String(s.label || `Cue ${i + 1}`).slice(0, 48),
        scene: ['auto', ...VALID_SCENES].includes(s.scene) ? s.scene : 'bridge',
        durationSec: Math.max(5, Math.min(180, Number(s.durationSec || 20))),
        pbrPin: s.pbrPin || undefined,
        alert: s.alert && s.alert.title ? s.alert : undefined,
        say: s.say && s.say.text ? s.say : undefined,
      }));
    } else {
      throw new Error('Provide a valid preset or non-empty steps array');
    }
    active = true;
    applyStep(0);
    return getState();
  }

  function stop(restoreAuto = true) {
    clearTimer();
    active = false;
    stepIndex = -1;
    stepEndsAt = 0;
    if (restoreAuto) returnToAuto();
    else broadcastEvent({ type: 'rundown', rundown: getState() });
    return getState();
  }

  function next() {
    if (!active) return getState();
    applyStep(stepIndex + 1);
    return getState();
  }

  function getState() {
    return {
      active,
      presetId,
      name,
      stepIndex,
      totalSteps: steps.length,
      currentLabel: (active && steps[stepIndex]) ? steps[stepIndex].label : '',
      stepEndsAt,
      remainingSec: active ? Math.max(0, Math.ceil((stepEndsAt - Date.now()) / 1000)) : 0,
      steps: steps.map((s, i) => ({ index: i, label: s.label, scene: s.scene, durationSec: s.durationSec })),
      presets: Object.values(RUNDOWN_PRESETS).map((p) => ({
        id: p.id,
        name: p.name,
        description: p.description,
        stepCount: p.steps.length,
        totalSec: p.steps.reduce((a, s) => a + s.durationSec, 0),
      })),
    };
  }

  return { start, stop, next, getState };
}
