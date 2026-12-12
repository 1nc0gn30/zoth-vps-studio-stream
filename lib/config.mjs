import fs from 'node:fs';
import path from 'node:path';

export const HUD_VERSION = '9.5.0';
export const HOME = process.env.HOME || '/home/zoth';
export const STREAM_DIR = process.env.STREAM_DIR || path.join(HOME, 'stream');
export const DB_PATH = process.env.STREAM_DB_PATH || path.join(HOME, 'agents', 'state.db');
export const GPU_DIR = process.env.STREAM_GPU_DIR || path.join(HOME, 'vr-workspace', 'gpu-assets');
export const MUSIC_MANIFEST_PATH = process.env.STREAM_MUSIC_MANIFEST || path.join(STREAM_DIR, 'music', 'manifest.json');
export const AUDIO_LOG_FILE = process.env.STREAM_AUDIO_LOG || '/tmp/audio-engine.log';
export const CHROME_LOG_FILE = process.env.STREAM_CHROME_LOG || '/tmp/chrome-stream.log';
export const PORT = Number(process.env.STREAM_HUD_PORT || 8799);
export const HOST = process.env.STREAM_HUD_HOST || '127.0.0.1';
export const STREAM_DISPLAY = process.env.STREAM_DISPLAY || ':99';

const STATE_PREFIX = process.env.STREAM_STATE_PREFIX || '/tmp/zoth-stream';
export const LAT_HIST_FILE = process.env.STREAM_LAT_HIST_FILE || '/tmp/zoth-site-latency-history.json';
export const SCENE_FILE = `${STATE_PREFIX}-scene.json`;
export const ALERT_FILE = `${STATE_PREFIX}-alert.json`;
export const CMD_FILE = `${STATE_PREFIX}-cmd.json`;
export const AUDIO_STATE_FILE = process.env.STREAM_AUDIO_STATE_FILE || '/tmp/zoth-stream-audio-state.json';
export const PBR_PIN_FILE = `${STATE_PREFIX}-pbr.json`;
export const TICKER_FILE = `${STATE_PREFIX}-ticker.json`;
export const ECOSYSTEM_FILE = `${STATE_PREFIX}-ecosystem.json`;
export const PRESETS_FILE = `${STATE_PREFIX}-chyron-presets.json`;
export const SNAPSHOT_FILE = `${STATE_PREFIX}-live-snap.png`;
export const LAPTOP_STATE_FILE = '/tmp/zoth-laptop-state.json';

export const VALID_SCENES = ['bridge', 'empire', 'forge', 'topology', 'velocity', 'ecosystem'];
export const VALID_ALERT_STYLES = ['gold', 'cyan', 'em', 'crimson'];

export const DEFAULT_ECOSYSTEM_APPS = [
  { name: 'Held', version: 'v3.3.0', platform: 'ANDROID · PLAY AAB', detail: '80/80 tests · Lossless v1 key', status: 'SHIPPED', accent: 'gold' },
  { name: 'World of Zoth VR', version: 'v7.0.0', platform: 'META QUEST 3S', detail: 'Unity 6 OpenXR · Live PBR packs', status: 'LIVE VR', accent: 'cyan' },
  { name: 'Zoth Pill Capsule', version: 'v1.0.0', platform: 'ANDROID · TAILNET', detail: 'Live desktop stream on port 8195', status: 'ONLINE', accent: 'em' },
  { name: 'Zoth Relay VR', version: 'v1.0.0', platform: 'META QUEST 3S', detail: 'Tailscale remote workstation HUD', status: 'ONLINE', accent: 'cyan' },
  { name: 'ZothNet Mesh', version: 'v1.3.0', platform: 'ANDROID · UDP 42069', detail: 'Encrypted peer LAN discovery', status: 'SHIPPED', accent: 'em' },
  { name: 'Zoth Bot OS', version: 'v2.2.0', platform: 'ANDROID APK', detail: 'Origin-scoped native OTA bridge', status: 'SHIPPED', accent: 'gold' },
  { name: 'War of Zoth', version: 'v1.1.0', platform: 'ANDROID · USB OTG', detail: 'RF/OTG posture & threat audit', status: 'SHIPPED', accent: 'em' },
  { name: 'ZothTerm', version: 'v0.123', platform: 'ANDROID · ARM64', detail: 'Sandboxed terminal + tool probes', status: 'SHIPPED', accent: 'gold' },
];

export const DEFAULT_CHYRON_PRESETS = [
  { id: 'held-play', badge: 'RELEASE', title: 'HELD v3.3.0 READY FOR GOOGLE PLAY', detail: '80/80 Tests Green · Signed Release AAB & APK', style: 'gold', durationSec: 25 },
  { id: 'quest-vr', badge: 'QUEST 3S', title: 'WORLD OF ZOTH VR + ZOTH RELAY VR LIVE', detail: 'Unity 6 OpenXR · Live Tailscale Desktop Stream', style: 'cyan', durationSec: 25 },
  { id: 'app-hub', badge: 'APP HUB', title: 'TAILSCALE APP HUB · 10 APPS ONLINE', detail: 'Private Tailnet HTTPS · QR & ADB Quest Push', style: 'em', durationSec: 25 },
  { id: 'open-tools', badge: 'OPEN ACCESS', title: 'ZOTH STUDIO · 100% FREE BROWSER TOOLS', detail: 'zoth.nullai.tech · nullai.tech · Zero Paywalls', style: 'gold', durationSec: 30 },
  { id: 'all-green', badge: 'ALL GREEN', title: '8 PRODUCTION SITES · HTTP 200 OK', detail: 'SSL Certificates, JSON-LD & SEO/AEO Passing', style: 'em', durationSec: 20 },
  { id: 't4-forge', badge: 'GPU FORGE', title: 'COLAB TESLA T4 · 16 QUEST 3S PBR PACKS', detail: '1024×1024 Albedo, Normal & Roughness Maps', style: 'cyan', durationSec: 25 },
];

export const PWA_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192">
  <rect width="192" height="192" rx="36" fill="#050706"/>
  <rect x="10" y="10" width="172" height="172" rx="28" fill="none" stroke="#D4AF37" stroke-width="4" stroke-opacity="0.72"/>
  <circle cx="96" cy="96" r="46" fill="none" stroke="#F4D06F" stroke-width="5"/>
  <circle cx="96" cy="96" r="24" fill="none" stroke="#34D399" stroke-width="3.5" stroke-dasharray="10 7"/>
  <circle cx="96" cy="96" r="9" fill="#EF4444"/>
  <path d="M36 44V32h12M156 44V32h-12M36 148v12h12M156 148v12h-12" stroke="#F4D06F" stroke-width="4.5" fill="none" stroke-linecap="round"/>
</svg>`;

export const PWA_MANIFEST = {
  name: 'Zoth VPS Studio Director',
  short_name: 'VPS Studio',
  description: 'Sovereign 24/7 X Broadcast Studio Director Console',
  start_url: '/studio',
  scope: '/',
  display: 'standalone',
  background_color: '#050706',
  theme_color: '#050706',
  icons: [
    { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' },
  ],
};

export const TRACK_META = {
  'site-sentinel': { label: 'Site Sentinel', role: '8 Sites · SSL & SEO', color: 'em', chip: 'GUARD' },
  'ci-healer': { label: 'CI Auto-Healer', role: '371 Repos · Auto-Repair', color: 'em', chip: 'HEAL' },
  'readme': { label: 'README v3 Factory', role: 'Automated Doc PRs', color: 'gold', chip: 'PR-OPS' },
  'studio-qa': { label: 'Studio QA Engine', role: 'Unit Test PR Suite', color: 'em', chip: 'AGY' },
  'pr-auditor': { label: 'PR Auto-Auditor', role: 'CI Gate & Auto-Merge', color: 'gold', chip: 'AUDIT' },
  'colab-gpu': { label: 'Colab Tesla T4 GPU', role: 'Quest 3S PBR+GLB Forge', color: 'cyan', chip: 'CUDA' },
  'growth-ops': { label: 'Growth Intelligence', role: 'Funnel & Signal Ops', color: 'gold', chip: 'OPS' },
  'nullai-ops': { label: 'NullAI Platform', role: 'nullai.tech SEO/AEO', color: 'em', chip: 'LIVE' },
  'x-poster': { label: 'X Dispatch Ops', role: '3 Accounts · Capped', color: 'cyan', chip: 'SOCIAL' },
  'nft-ops': { label: 'Zoth Asset Ops', role: 'On-Chain & Metadata', color: 'gold', chip: 'WEB3' },
  'os-foundry': { label: 'ZothOS ISO Foundry', role: '440 CLIs · Debian 13', color: 'cyan', chip: 'ISO' },
  'vr-builder': { label: 'Quest 3S VR Forge', role: 'Unity 6 & OpenXR APK', color: 'cyan', chip: 'VR' },
};

export function writeJsonAtomic(filePath, obj) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const tmp = `${filePath}.tmp-${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`;
  fs.writeFileSync(tmp, JSON.stringify(obj), 'utf8');
  fs.renameSync(tmp, filePath);
}

export function readJsonSafe(filePath, fallback = null) {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
  } catch {}
  return fallback;
}

export function formatMaterialLabel(slug) {
  const raw = String(slug || '').replace(/^\d+-quest3s-pbr-/, '').replace(/[-_]+/g, ' ').trim();
  if (!raw) return 'Quest 3S Material';
  return raw.split(/\s+/).map((w) => {
    const up = w.toUpperCase();
    if (up === 'VR' || up === 'PBR' || up === 'GLB' || up === 'CUDA' || up === 'HEX') return up;
    return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
  }).join(' ');
}

export function formatMaterialShort(slug) {
  const full = formatMaterialLabel(slug);
  const words = full.split(/\s+/);
  if (full.length <= 16) return full;
  if (words.length >= 3) return `${words[0]} ${words[1]}`;
  return full.slice(0, 15).trimEnd();
}

export function redactSecrets(text) {
  return String(text || '')
    .replace(/rtmps?:\/\/[^\s'"]+/gi, 'rtmp://[REDACTED]')
    .replace(/(RTMP_KEY|API_KEY|TOKEN|SECRET|PASSWORD)\s*[=:]\s*[^\s,'"]+/gi, '$1=[REDACTED]')
    .replace(/Bearer\s+[A-Za-z0-9._\-]+/gi, 'Bearer [REDACTED]');
}
