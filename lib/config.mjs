import fs from 'node:fs';
import path from 'node:path';

export const HUD_VERSION = '10.0.0';
export const HOME = process.env.HOME || '/home/zoth';
export const STREAM_DIR = process.env.STREAM_DIR || path.join(HOME, 'stream');
export const DB_PATH = process.env.STREAM_DB_PATH || path.join(HOME, 'agents', 'state.db');
export const GPU_DIR = process.env.STREAM_GPU_DIR || path.join(HOME, 'vr-workspace', 'gpu-assets');
export const ART_DIR = process.env.STREAM_ART_DIR || path.join(STREAM_DIR, 'art-gallery');
export const MUSIC_MANIFEST_PATH = process.env.STREAM_MUSIC_MANIFEST || path.join(STREAM_DIR, 'music', 'manifest.json');
export const AUDIO_PY_BIN = process.env.STREAM_AUDIO_PY || (fs.existsSync(path.join(STREAM_DIR, 'venv', 'bin', 'python3')) ? path.join(STREAM_DIR, 'venv', 'bin', 'python3') : '/opt/zothos-ai-env/bin/python3');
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
export const ADS_FILE = `${STATE_PREFIX}-ads.json`;
export const ART_STATE_FILE = `${STATE_PREFIX}-art.json`;
export const VOICE_CFG_FILE = `${STATE_PREFIX}-voice-cfg.json`;
export const SNAPSHOT_FILE = `${STATE_PREFIX}-live-snap.png`;
export const LAPTOP_STATE_FILE = '/tmp/zoth-laptop-state.json';

export const VALID_SCENES = ['bridge', 'empire', 'forge', 'topology', 'velocity', 'ecosystem', 'art', 'sponsor'];
export const VALID_ALERT_STYLES = ['gold', 'cyan', 'em', 'crimson'];
export const VALID_AD_ACCENTS = ['gold', 'cyan', 'em', 'crimson', 'violet'];
export const VALID_ART_MODES = ['gpu_gallery', 'clifford', 'mandala', 'flow_silk'];

export const VOICE_CATALOG = [
  { id: 'en-US-AndrewMultilingualNeural', label: 'Andrew Multilingual · Warm Radio Host', gender: 'M' },
  { id: 'en-US-AvaMultilingualNeural', label: 'Ava Multilingual · Expressive Co-Host', gender: 'F' },
  { id: 'en-US-ChristopherNeural', label: 'Christopher · Deep Broadcast Announcer', gender: 'M' },
  { id: 'en-US-EmmaMultilingualNeural', label: 'Emma Multilingual · Crisp Conversational', gender: 'F' },
  { id: 'en-US-BrianMultilingualNeural', label: 'Brian Multilingual · Casual Studio', gender: 'M' },
  { id: 'en-US-SteffanNeural', label: 'Steffan · News Anchor Authority', gender: 'M' },
  { id: 'en-US-JennyNeural', label: 'Jenny · Friendly Studio', gender: 'F' },
  { id: 'en-US-GuyNeural', label: 'Guy · Energetic Host', gender: 'M' },
];

export const DEFAULT_VOICE_CONFIG = {
  musicGain: 0.58,
  duckGain: 0.16,
  voiceGain: 0.96,
  stingersEnabled: true,
  banterIntervalSec: 32,
  personas: {
    '1nc0gn30': {
      voice: 'en-US-AndrewMultilingualNeural',
      rate: '-1%',
      pitch: '-1Hz',
      dsp: 'broadcast_warm',
      displayName: '1NC0GN30',
      role: 'Neal Frazier Tech · Host',
    },
    ghostbyte: {
      voice: 'en-US-AvaMultilingualNeural',
      rate: '+1%',
      pitch: '+0Hz',
      dsp: 'crisp_studio',
      displayName: 'GHOSTBYTE',
      role: 'NullAI Co-Architect',
    },
    announcer: {
      voice: 'en-US-ChristopherNeural',
      rate: '-4%',
      pitch: '-3Hz',
      dsp: 'cinema_deep',
      displayName: 'STUDIO ANNOUNCER',
      role: 'Broadcast Sponsor & News',
    },
  },
};

export const DEFAULT_ADS = [
  {
    id: 'zoth-studio',
    brand: 'Zoth Studio',
    tag: 'OPEN ACCESS',
    headline: '86+ Free In-Browser Dev, AI & Security Tools',
    tagline: 'Zero paywalls, zero logins — client-side utilities engineered to ship fast.',
    bullets: ['100% browser-native & offline-ready', 'AST, crypto, shader & audit suites', 'Built by Neal Frazier Tech'],
    cta: 'LAUNCH FREE TOOLS',
    url: 'https://zoth.nullai.tech',
    displayUrl: 'zoth.nullai.tech',
    accent: 'gold',
    slot: 'all',
    active: true,
    voiceSpeaker: 'announcer',
    voiceScript: 'This broadcast is powered by Zoth Studio. Explore over eighty-six free, open-access developer and AI tools running right in your browser at zoth.nullai.tech.',
  },
  {
    id: 'sponsor-slot',
    brand: 'Sponsor This Stream',
    tag: 'AD SPACE OPEN',
    headline: 'Put Your Brand On Our 24/7 Live AI Broadcast',
    tagline: 'Corner dock, sponsored lower-thirds, full-stage QR spots & studio announcer voice reads.',
    bullets: ['24/7 global developer & builder audience', 'Scannable on-screen QR + live impressions', 'Custom motion-graphics commercial break'],
    cta: 'BOOK SPONSOR SLOT',
    url: 'https://nealfrazier.tech',
    displayUrl: 'nealfrazier.tech',
    accent: 'violet',
    slot: 'all',
    active: true,
    voiceSpeaker: 'announcer',
    voiceScript: 'Want your product, startup, or developer tool featured right here on our 24/7 autonomous engineering broadcast? Scan the QR code or visit nealfrazier.tech to book your live sponsor spot.',
  },
  {
    id: '757-tech-pro',
    brand: '757 Tech Pro',
    tag: 'HAMPTON ROADS',
    headline: 'Custom AI Automation, Web Systems & IT Engineering',
    tagline: 'Local Virginia Beach & Norfolk technology partner for modern businesses.',
    bullets: ['Full-stack web apps & SEO/AEO', 'Autonomous workflow engineering', 'Direct senior engineer support'],
    cta: 'GET A QUOTE',
    url: 'https://757tech.pro',
    displayUrl: '757tech.pro',
    accent: 'cyan',
    slot: 'all',
    active: true,
    voiceSpeaker: 'announcer',
    voiceScript: 'Building a business in Hampton Roads? 757 Tech Pro delivers custom websites, AI automation, and reliable IT engineering. Scan the screen or visit 757tech.pro today.',
  },
  {
    id: 'coastalcurb',
    brand: 'CoastalCurb',
    tag: 'VIRGINIA BEACH',
    headline: 'Pro Curb Appeal & Property Services in the 757',
    tagline: 'Fast online booking and dependable outdoor service across Hampton Roads.',
    bullets: ['Transparent upfront scheduling', 'Local Virginia Beach & Chesapeake crew', 'Book online in under 60 seconds'],
    cta: 'BOOK ONLINE',
    url: 'https://coastalcurb.com',
    displayUrl: 'coastalcurb.com',
    accent: 'em',
    slot: 'all',
    active: true,
    voiceSpeaker: 'announcer',
    voiceScript: 'Upgrade your property curb appeal across Hampton Roads with CoastalCurb. Fast online booking and reliable local service — scan now or head to coastalcurb.com.',
  },
  {
    id: 'nullai-platform',
    brand: 'NullAI Platform',
    tag: 'SOVEREIGN AI',
    headline: 'Local-First Agents, ZothOS & Quest 3S VR Research',
    tagline: 'Independent open-source AI infrastructure running 24/7 on sovereign Linux.',
    bullets: ['ZothOS Debian 13 with 440 CLIs', 'Meta Quest 3S Unity 6 VR suite', 'Open-source repos on GitHub'],
    cta: 'EXPLORE NULLAI',
    url: 'https://nullai.tech',
    displayUrl: 'nullai.tech',
    accent: 'gold',
    slot: 'all',
    active: true,
    voiceSpeaker: 'ghostbyte',
    voiceScript: 'Follow our autonomous Linux, AI agent, and Meta Quest 3S VR engineering lab at nullai.tech — everything open, audited, and built in public.',
  },
  {
    id: 'hatchvb',
    brand: 'HatchVB',
    tag: 'LOCAL GROWTH',
    headline: 'Virginia Beach Operations & Local Discovery',
    tagline: 'Connecting Hampton Roads customers with high-craft local services.',
    bullets: ['Verified local operators', 'Fast mobile-first web experience', 'Powered by Neal Frazier Tech'],
    cta: 'VISIT HATCHVB',
    url: 'https://hatchvb.com',
    displayUrl: 'hatchvb.com',
    accent: 'em',
    slot: 'all',
    active: true,
    voiceSpeaker: 'announcer',
    voiceScript: 'Discover trusted Virginia Beach local services and operations at hatchvb.com — scan the QR code on screen to explore.',
  },
  {
    id: 'held-app',
    brand: 'Held v3.3',
    tag: 'ANDROID APP',
    headline: 'Private Habit, Grounding & Accountability Companion',
    tagline: 'Zero-tracking offline-first design, verified 80/80 tests, Play Store ready.',
    bullets: ['100% private on-device storage', 'Smart mapping & daily streaks', 'Signed Android APK & Play AAB'],
    cta: 'LEARN MORE',
    url: 'https://nullai.tech',
    displayUrl: 'nullai.tech',
    accent: 'cyan',
    slot: 'all',
    active: true,
    voiceSpeaker: '1nc0gn30',
    voiceScript: 'Held version 3.3 is engineered for private, distraction-free daily grounding and accountability with zero cloud tracking. Check out our releases at nullai.tech.',
  },
  {
    id: 'coffee-support',
    brand: 'Support the Stream',
    tag: 'OPEN SOURCE',
    headline: 'Keep Our 24/7 Sovereign AI Lab & Free Tools Running',
    tagline: 'All tools stay 100% free with zero paywalls. Tip a coffee to fuel the servers.',
    bullets: ['Supports 24/7 VPS & GPU art forge', 'Zero paywalls across all 86+ tools', 'Instant Stripe checkout'],
    cta: 'BUY US A COFFEE',
    url: 'https://buy.stripe.com/3cIfZg27PdKo2D64Ocfw40X',
    displayUrl: 'buy.stripe.com · Coffee',
    accent: 'gold',
    slot: 'all',
    active: true,
    voiceSpeaker: '1nc0gn30',
    voiceScript: 'Every tool we build is completely free and open-access with zero paywalls. If you enjoy the 24/7 stream and open-source tools, scan the QR code to buy the lab a coffee.',
  },
];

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
