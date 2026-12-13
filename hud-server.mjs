#!/usr/bin/env node
/**
 * Zoth Sovereign VPS 24/7 Broadcast Suite v10.0 ("GPU Digital Art Lab + Broadcast Ad Engine + Studio Voices v2")
 * - Broadcast HUD (1280x720@30fps): GET /
 * - Studio Broadcast Director Console: GET /studio, GET /control
 * - Real-Time SSE Director Bus: GET /api/events
 * - Health & Telemetry APIs: GET /health, /api/telemetry, /api/audio, /api/playlist, /api/art, /api/ads, /api/voice, /api/qr.svg, /api/snapshot.png
 * - Control APIs: POST /api/control/{scene,alert,audio,pbr,art,ads,ad-banner,ad-break,voice,ticker,ecosystem,presets,rundown,macro,reload}, POST /api/voice/preview
 * - Self-Hosted Broadcast WOFF2 Fonts & GPU Art Assets: GET /fonts/*, /art-asset/*, /gpu-asset/*
 * Zero external runtime dependencies — Node.js 22 + node:sqlite.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';
import {
  HUD_VERSION,
  GPU_DIR,
  ART_DIR,
  AUDIO_PY_BIN,
  PORT,
  HOST,
  STREAM_DISPLAY,
  SCENE_FILE,
  ALERT_FILE,
  CMD_FILE,
  AUDIO_STATE_FILE,
  PBR_PIN_FILE,
  TICKER_FILE,
  ECOSYSTEM_FILE,
  PRESETS_FILE,
  ART_STATE_FILE,
  VOICE_CFG_FILE,
  SNAPSHOT_FILE,
  VALID_SCENES,
  VALID_ALERT_STYLES,
  VALID_ART_MODES,
  VOICE_CATALOG,
  PWA_ICON_SVG,
  PWA_MANIFEST,
  writeJsonAtomic,
  readJsonSafe,
} from './lib/config.mjs';
import {
  probeSitesOnce,
  getPipelineStatus,
  getLiveTelemetry,
  getMusicPlaylist,
  getBroadcastLogs,
  getChyronPresets,
  getArtGallery,
  getArtState,
  getVoiceConfig,
} from './lib/telemetry.mjs';
import { createRundownController } from './lib/rundown.mjs';
import { createAdController } from './lib/ads.mjs';
import { HUD_HTML } from './lib/hud-html.mjs';
import { STUDIO_HTML } from './lib/studio-html.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FONTS_DIR = path.join(__dirname, 'fonts');
const LOCAL_ART_DIR = path.join(__dirname, 'art-gallery');
const VOICE_MASTER_PY = path.join(__dirname, 'audio', 'voice_master.py');

let reloadNonce = 0;
let lastSnapAt = 0;
const sseClients = new Set();

function broadcastEvent(payload) {
  const frame = `data: ${JSON.stringify({ ts: Date.now(), ...payload })}\n\n`;
  for (const res of sseClients) {
    try { res.write(frame); } catch { sseClients.delete(res); }
  }
}

// Keep SSE connections healthy across proxies/tunnels
const sseKeepAlive = setInterval(() => {
  for (const res of sseClients) {
    try { res.write(': ping\n\n'); } catch { sseClients.delete(res); }
  }
}, 25000);
sseKeepAlive.unref();

if (process.env.STREAM_SKIP_PROBES !== '1') {
  setTimeout(() => { probeSitesOnce().catch(() => {}); }, 400);
  setTimeout(() => { probeSitesOnce().catch(() => {}); }, 3500);
  setTimeout(() => { probeSitesOnce().catch(() => {}); }, 7000);
  const probeTimer = setInterval(() => { probeSitesOnce().catch(() => {}); }, 300000);
  probeTimer.unref();
}

function readBodyJson(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 32768) {
        reject(new Error('Body too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); }
      catch { reject(new Error('Invalid JSON')); }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, obj) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(obj));
}

export function createStudioServer() {
  const rundown = createRundownController(broadcastEvent);
  const ads = createAdController(broadcastEvent);

  return http.createServer(async (req, res) => {
    const url = new URL(req.url || '/', `http://${HOST}:${PORT}`);

    if (url.pathname === '/favicon.ico' || url.pathname === '/icon.svg') {
      res.writeHead(200, { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'public, max-age=86400' });
      return res.end(PWA_ICON_SVG);
    }

    if (url.pathname === '/manifest.json') {
      res.writeHead(200, { 'Content-Type': 'application/manifest+json; charset=utf-8', 'Cache-Control': 'no-cache' });
      return res.end(JSON.stringify(PWA_MANIFEST));
    }

    if (url.pathname === '/health') {
      return sendJson(res, 200, {
        ok: true,
        version: HUD_VERSION,
        port: PORT,
        reloadNonce,
        sseClients: sseClients.size,
        rundownActive: rundown.getState().active,
        pipeline: getPipelineStatus(),
      });
    }

    if (url.pathname === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end(HUD_HTML);
    }

    if (url.pathname === '/studio' || url.pathname === '/control') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end(STUDIO_HTML);
    }

    if (url.pathname === '/api/events') {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
      });
      res.write(`data: ${JSON.stringify({ type: 'hello', version: HUD_VERSION, ts: Date.now() })}\n\n`);
      sseClients.add(res);
      req.on('close', () => sseClients.delete(res));
      return;
    }

    if (url.pathname === '/api/telemetry') {
      return sendJson(res, 200, {
        ...getLiveTelemetry(reloadNonce),
        rundown: rundown.getState(),
        ads: ads.getState(),
      });
    }

    if (url.pathname === '/api/qr.svg') {
      const text = url.searchParams.get('text') || 'https://nullai.tech';
      const svg = ads.renderQrSvg(text.slice(0, 100));
      res.writeHead(200, { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'public, max-age=86400' });
      return res.end(svg);
    }

    if (url.pathname === '/api/art') {
      return sendJson(res, 200, { ok: true, state: getArtState(), gallery: getArtGallery() });
    }

    if (url.pathname === '/api/ads') {
      return sendJson(res, 200, { ok: true, ...ads.getState() });
    }

    if (url.pathname === '/api/voice') {
      return sendJson(res, 200, { ok: true, config: getVoiceConfig(), catalog: VOICE_CATALOG });
    }

    if (url.pathname === '/api/rundown') {
      return sendJson(res, 200, { ok: true, ...rundown.getState() });
    }

    if (url.pathname === '/api/presets') {
      return sendJson(res, 200, { ok: true, presets: getChyronPresets() });
    }

    if (url.pathname === '/api/playlist') {
      return sendJson(res, 200, getMusicPlaylist());
    }

    if (url.pathname === '/api/logs') {
      return sendJson(res, 200, { ok: true, ...getBroadcastLogs() });
    }

    if (url.pathname === '/api/audio') {
      const fallback = {
        track: { title: 'Midnight Sovereign', genre: 'Lo-Fi Chillhop', bpm: 84, progress: 0.1, index: 1, total: 12 },
        host: {
          speaking: false,
          speaker: null,
          displayName: '1NC0GN30 × GHOSTBYTE',
          role: 'Live Co-Hosts',
          line: 'Live from the 24/7 Sovereign VPS — 1nc0gn30 & GhostByte presenting autonomous engineering.',
          level: 0,
          recent: [],
        },
      };
      return sendJson(res, 200, readJsonSafe(AUDIO_STATE_FILE, fallback) || fallback);
    }

    if (url.pathname === '/api/control/scene' && req.method === 'POST') {
      try {
        const body = await readBodyJson(req);
        const mode = String(body.mode || 'auto').toLowerCase();
        if (!['auto', ...VALID_SCENES].includes(mode)) {
          return sendJson(res, 400, { ok: false, error: 'Invalid scene mode' });
        }
        const cycleSec = Math.max(8, Math.min(120, Math.round(Number(body.cycleSec || 20))));
        const payload = { mode, cycleSec, ts: Date.now() };
        writeJsonAtomic(SCENE_FILE, payload);
        broadcastEvent({ type: 'scene', ...payload });
        return sendJson(res, 200, { ok: true, ...payload });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (url.pathname === '/api/control/pbr' && req.method === 'POST') {
      try {
        const body = await readBodyJson(req);
        const slug = body.slug ? String(body.slug).trim().toLowerCase().slice(0, 64) : null;
        if (!slug) {
          try { if (fs.existsSync(PBR_PIN_FILE)) fs.unlinkSync(PBR_PIN_FILE); } catch {}
          broadcastEvent({ type: 'pbr', slug: null });
          return sendJson(res, 200, { ok: true, slug: null });
        }
        const payload = { slug, ts: Date.now() };
        writeJsonAtomic(PBR_PIN_FILE, payload);
        broadcastEvent({ type: 'pbr', ...payload });
        return sendJson(res, 200, { ok: true, ...payload });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (url.pathname === '/api/control/alert' && req.method === 'POST') {
      try {
        const body = await readBodyJson(req);
        if (body.action === 'clear') {
          try { if (fs.existsSync(ALERT_FILE)) fs.unlinkSync(ALERT_FILE); } catch {}
          broadcastEvent({ type: 'alert', cleared: true });
          return sendJson(res, 200, { ok: true, cleared: true });
        }
        const title = String(body.title || '').trim().slice(0, 96);
        if (!title) return sendJson(res, 400, { ok: false, error: 'Title required' });
        const badge = String(body.badge || 'BREAKING SHIP').trim().slice(0, 28) || 'BREAKING SHIP';
        const detail = String(body.detail || '').trim().slice(0, 120);
        const style = VALID_ALERT_STYLES.includes(body.style) ? body.style : 'gold';
        const dur = Math.max(5, Math.min(180, Number(body.durationSec || 25)));
        const now = Date.now();
        const payload = { kind: 'DIRECTOR', badge, title, detail, style, ts: now, expiresAt: now + dur * 1000 };
        writeJsonAtomic(ALERT_FILE, payload);
        broadcastEvent({ type: 'alert', alert: payload });
        return sendJson(res, 200, { ok: true, alert: payload });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (url.pathname === '/api/control/ticker' && req.method === 'POST') {
      try {
        const body = await readBodyJson(req);
        const text = String(body.text || '').trim().slice(0, 260);
        if (!text) {
          try { if (fs.existsSync(TICKER_FILE)) fs.unlinkSync(TICKER_FILE); } catch {}
          broadcastEvent({ type: 'ticker', text: '' });
          return sendJson(res, 200, { ok: true, text: '' });
        }
        const payload = { text, ts: Date.now() };
        writeJsonAtomic(TICKER_FILE, payload);
        broadcastEvent({ type: 'ticker', ...payload });
        return sendJson(res, 200, { ok: true, ...payload });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (url.pathname === '/api/control/ecosystem' && req.method === 'POST') {
      try {
        const body = await readBodyJson(req);
        if (body.reset) {
          try { if (fs.existsSync(ECOSYSTEM_FILE)) fs.unlinkSync(ECOSYSTEM_FILE); } catch {}
          broadcastEvent({ type: 'ecosystem', reset: true });
          return sendJson(res, 200, { ok: true, reset: true });
        }
        if (!Array.isArray(body.apps) || !body.apps.length) {
          return sendJson(res, 400, { ok: false, error: 'apps array required' });
        }
        const apps = body.apps.slice(0, 8).map((a) => ({
          name: String(a.name || 'App').slice(0, 36),
          version: String(a.version || 'v1.0').slice(0, 16),
          platform: String(a.platform || 'APP').slice(0, 24),
          detail: String(a.detail || '').slice(0, 56),
          status: String(a.status || 'LIVE').slice(0, 14),
          accent: ['gold', 'cyan', 'em'].includes(a.accent) ? a.accent : 'gold',
        }));
        writeJsonAtomic(ECOSYSTEM_FILE, { apps, ts: Date.now() });
        broadcastEvent({ type: 'ecosystem', count: apps.length });
        return sendJson(res, 200, { ok: true, apps });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (url.pathname === '/api/control/audio' && req.method === 'POST') {
      try {
        const body = await readBodyJson(req);
        const action = String(body.action || '').toLowerCase();
        if (action === 'skip') {
          const payload = { ts: Date.now(), action: 'skip' };
          writeJsonAtomic(CMD_FILE, payload);
          broadcastEvent({ type: 'audio', action: 'skip' });
          return sendJson(res, 200, { ok: true, ...payload });
        }
        if (action === 'track') {
          const index = Math.max(1, Math.min(24, Math.round(Number(body.index || 1))));
          const payload = { ts: Date.now(), action: 'track', index };
          writeJsonAtomic(CMD_FILE, payload);
          broadcastEvent({ type: 'audio', action: 'track', index });
          return sendJson(res, 200, { ok: true, ...payload });
        }
        if (action === 'say') {
          const rawSp = String(body.speaker || '1nc0gn30');
          const speaker = ['1nc0gn30', 'ghostbyte', 'announcer'].includes(rawSp) ? rawSp : '1nc0gn30';
          const stinger = ['ad_stinger', 'breaking_chime'].includes(body.stinger) ? body.stinger : undefined;
          const text = String(body.text || '').trim().slice(0, 320);
          if (!text) return sendJson(res, 400, { ok: false, error: 'Text required' });
          const payload = { ts: Date.now(), action: 'say', speaker, text, ...(stinger ? { stinger } : {}) };
          writeJsonAtomic(CMD_FILE, payload);
          broadcastEvent({ type: 'audio', action: 'say', speaker });
          return sendJson(res, 200, { ok: true, ...payload });
        }
        return sendJson(res, 400, { ok: false, error: 'Invalid audio action' });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (url.pathname === '/api/control/reload' && req.method === 'POST') {
      reloadNonce++;
      broadcastEvent({ type: 'reload', reloadNonce, hudVersion: HUD_VERSION });
      return sendJson(res, 200, { ok: true, reloadNonce, hudVersion: HUD_VERSION });
    }

    if (url.pathname === '/api/control/art' && req.method === 'POST') {
      try {
        const body = await readBodyJson(req);
        const cur = getArtState();
        const mode = body.mode ? String(body.mode).toLowerCase() : cur.mode;
        if (!VALID_ART_MODES.includes(mode)) {
          return sendJson(res, 400, { ok: false, error: 'Invalid art mode' });
        }
        const next = {
          mode,
          pieceId: body.pieceId === undefined ? cur.pieceId : (body.pieceId ? String(body.pieceId).slice(0, 64) : null),
          fullscreen: body.fullscreen === undefined ? cur.fullscreen : Boolean(body.fullscreen),
          ditherOverlay: body.ditherOverlay === undefined ? cur.ditherOverlay : Boolean(body.ditherOverlay),
          rotateSec: body.rotateSec === undefined ? cur.rotateSec : Math.max(8, Math.min(120, Math.round(Number(body.rotateSec) || 18))),
          ts: Date.now(),
        };
        writeJsonAtomic(ART_STATE_FILE, next);
        broadcastEvent({ type: 'art', ...next });
        return sendJson(res, 200, { ok: true, state: next });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (url.pathname === '/api/control/ads' && req.method === 'POST') {
      try {
        const body = await readBodyJson(req);
        const act = String(body.action || 'upsert').toLowerCase();
        if (act === 'reset') return sendJson(res, 200, { ok: true, ...ads.resetDefaults() });
        if (act === 'config') return sendJson(res, 200, { ok: true, ...ads.updateConfig(body) });
        if (act === 'toggle') return sendJson(res, 200, { ok: true, ad: ads.toggleAd(body.id, body.active) });
        if (act === 'delete') { ads.deleteAd(body.id); return sendJson(res, 200, { ok: true }); }
        if (act === 'impression') { ads.recordImpression(body.id); return sendJson(res, 200, { ok: true }); }
        return sendJson(res, 200, { ok: true, ad: ads.upsertAd(body) });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (url.pathname === '/api/control/ad-banner' && req.method === 'POST') {
      try {
        const body = await readBodyJson(req);
        const out = ads.triggerBanner(body);
        return sendJson(res, 200, { ok: true, activeBanner: out });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (url.pathname === '/api/control/ad-break' && req.method === 'POST') {
      try {
        const body = await readBodyJson(req);
        const out = ads.triggerBreak(body);
        return sendJson(res, 200, { ok: true, activeBreak: out });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (url.pathname === '/api/control/voice' && req.method === 'POST') {
      try {
        const body = await readBodyJson(req);
        const cur = getVoiceConfig();
        if (body.musicGain !== undefined) cur.musicGain = Math.max(0.05, Math.min(0.95, Number(body.musicGain)));
        if (body.duckGain !== undefined) cur.duckGain = Math.max(0.04, Math.min(0.50, Number(body.duckGain)));
        if (body.voiceGain !== undefined) cur.voiceGain = Math.max(0.40, Math.min(1.20, Number(body.voiceGain)));
        if (body.banterIntervalSec !== undefined) cur.banterIntervalSec = Math.max(14, Math.min(90, Math.round(Number(body.banterIntervalSec))));
        if (typeof body.stingersEnabled === 'boolean') cur.stingersEnabled = body.stingersEnabled;
        if (body.personas && typeof body.personas === 'object') {
          for (const sp of ['1nc0gn30', 'ghostbyte', 'announcer']) {
            const p = body.personas[sp];
            if (p && typeof p === 'object') {
              if (p.voice) cur.personas[sp].voice = String(p.voice).slice(0, 64);
              if (p.rate) cur.personas[sp].rate = String(p.rate).slice(0, 10);
              if (p.pitch) cur.personas[sp].pitch = String(p.pitch).slice(0, 10);
              if (['broadcast_warm', 'cinema_deep', 'crisp_studio', 'natural_clean'].includes(p.dsp)) {
                cur.personas[sp].dsp = p.dsp;
              }
            }
          }
        }
        writeJsonAtomic(VOICE_CFG_FILE, { ...cur, updatedAt: Date.now() });
        broadcastEvent({ type: 'voice', config: cur });
        return sendJson(res, 200, { ok: true, config: cur });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (url.pathname === '/api/voice/preview' && req.method === 'POST') {
      try {
        const body = await readBodyJson(req);
        const sp = ['1nc0gn30', 'ghostbyte', 'announcer'].includes(body.speaker) ? body.speaker : '1nc0gn30';
        const text = String(body.text || '').trim().slice(0, 240);
        if (!text) return sendJson(res, 400, { ok: false, error: 'Text required for voice preview' });
        const outWav = `/tmp/zoth-voice-preview-${process.pid}-${Date.now()}.wav`;
        const args = [
          VOICE_MASTER_PY,
          sp,
          outWav,
          body.voice ? String(body.voice).slice(0, 64) : '-',
          body.rate ? String(body.rate).slice(0, 10) : '-',
          body.pitch ? String(body.pitch).slice(0, 10) : '-',
          body.dsp ? String(body.dsp).slice(0, 24) : '-',
        ];
        return new Promise((resolve) => {
          const child = execFile(AUDIO_PY_BIN, args, { timeout: 28000 }, (err) => {
            if (err || !fs.existsSync(outWav)) {
              try { fs.unlinkSync(outWav); } catch {}
              sendJson(res, 500, { ok: false, error: 'Voice preview synthesis failed' });
              return resolve();
            }
            const wavBuf = fs.readFileSync(outWav);
            try { fs.unlinkSync(outWav); } catch {}
            res.writeHead(200, { 'Content-Type': 'audio/wav', 'Cache-Control': 'no-store' });
            res.end(wavBuf);
            resolve();
          });
          child.stdin.write(text);
          child.stdin.end();
        });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (url.pathname === '/api/control/rundown' && req.method === 'POST') {
      try {
        const body = await readBodyJson(req);
        const action = String(body.action || 'start').toLowerCase();
        if (action === 'stop') {
          return sendJson(res, 200, { ok: true, ...rundown.stop(body.restoreAuto !== false) });
        }
        if (action === 'next') {
          return sendJson(res, 200, { ok: true, ...rundown.next() });
        }
        if (action === 'start') {
          return sendJson(res, 200, { ok: true, ...rundown.start(body) });
        }
        return sendJson(res, 400, { ok: false, error: 'Invalid rundown action' });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (url.pathname === '/api/control/presets' && req.method === 'POST') {
      try {
        const body = await readBodyJson(req);
        if (body.reset) {
          try { if (fs.existsSync(PRESETS_FILE)) fs.unlinkSync(PRESETS_FILE); } catch {}
          broadcastEvent({ type: 'presets', reset: true });
          return sendJson(res, 200, { ok: true, presets: getChyronPresets() });
        }
        const cur = getChyronPresets().slice();
        if (body.action === 'delete' && body.id) {
          const next = cur.filter((p) => p.id !== body.id);
          writeJsonAtomic(PRESETS_FILE, { presets: next, ts: Date.now() });
          broadcastEvent({ type: 'presets' });
          return sendJson(res, 200, { ok: true, presets: next });
        }
        const title = String(body.title || '').trim().slice(0, 96);
        if (!title) return sendJson(res, 400, { ok: false, error: 'Title required' });
        const item = {
          id: String(body.id || `preset-${Date.now().toString(36)}`).slice(0, 32),
          badge: String(body.badge || 'BREAKING SHIP').trim().slice(0, 28),
          title,
          detail: String(body.detail || '').trim().slice(0, 120),
          style: VALID_ALERT_STYLES.includes(body.style) ? body.style : 'gold',
          durationSec: Math.max(5, Math.min(180, Number(body.durationSec || 25))),
        };
        const next = [item, ...cur.filter((p) => p.id !== item.id)].slice(0, 12);
        writeJsonAtomic(PRESETS_FILE, { presets: next, ts: Date.now() });
        broadcastEvent({ type: 'presets' });
        return sendJson(res, 200, { ok: true, preset: item, presets: next });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (url.pathname === '/api/control/macro' && req.method === 'POST') {
      try {
        const body = await readBodyJson(req);
        const macro = String(body.macro || '').toLowerCase();
        const now = Date.now();
        if (macro === 'return_auto') {
          writeJsonAtomic(SCENE_FILE, { mode: 'auto', cycleSec: 20, ts: now });
          try { if (fs.existsSync(ALERT_FILE)) fs.unlinkSync(ALERT_FILE); } catch {}
          try { if (fs.existsSync(PBR_PIN_FILE)) fs.unlinkSync(PBR_PIN_FILE); } catch {}
          broadcastEvent({ type: 'scene', mode: 'auto', cycleSec: 20, macro });
          return sendJson(res, 200, { ok: true, macro, mode: 'auto' });
        }
        const PRESETS = {
          ship_spotlight: {
            mode: 'ecosystem',
            alert: { badge: 'SHIP SPOTLIGHT', title: 'SOVEREIGN APPS & QUEST 3S VR ONLINE', detail: 'Held v3.3 · World of Zoth VR · Tailscale App Hub', style: 'gold', dur: 28 },
          },
          pbr_showcase: {
            mode: 'bridge',
            alert: { badge: 'GPU FORGE', title: 'TESLA T4 CUDA · QUEST 3S PBR SHOWCASE', detail: '16 Unique 1024×1024 Normal-Mapped Material Packs', style: 'cyan', dur: 25 },
          },
          empire_green: {
            mode: 'empire',
            alert: { badge: 'ALL GREEN', title: '8 PRODUCTION ENDPOINTS · HTTP 200', detail: 'SSL Certificates, JSON-LD & SEO/AEO Verified', style: 'em', dur: 25 },
          },
          velocity_pulse: {
            mode: 'velocity',
            alert: { badge: '24/7 OPS', title: 'AUTONOMOUS FLEET VELOCITY CHECK', detail: '12 Active Tracks · CI Auto-Healer 0 Failing · PR Auditor Live', style: 'gold', dur: 25 },
          },
        };
        const spec = PRESETS[macro];
        if (!spec) return sendJson(res, 400, { ok: false, error: 'Unknown macro' });
        writeJsonAtomic(SCENE_FILE, { mode: spec.mode, cycleSec: 20, ts: now });
        writeJsonAtomic(ALERT_FILE, {
          kind: 'MACRO',
          badge: spec.alert.badge,
          title: spec.alert.title,
          detail: spec.alert.detail,
          style: spec.alert.style,
          ts: now,
          expiresAt: now + spec.alert.dur * 1000,
        });
        broadcastEvent({ type: 'scene', mode: spec.mode, macro });
        return sendJson(res, 200, { ok: true, macro, mode: spec.mode, alert: spec.alert });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    if (url.pathname === '/api/snapshot.png') {
      const now = Date.now();
      const isDownload = url.searchParams.get('download') === '1';
      const serveSnap = () => {
        if (!fs.existsSync(SNAPSHOT_FILE)) {
          res.writeHead(404);
          return res.end('Snapshot unavailable');
        }
        const headers = {
          'Content-Type': 'image/png',
          'Cache-Control': 'no-store',
        };
        if (isDownload) {
          headers['Content-Disposition'] = `attachment; filename="zoth-vps-stream-${Date.now()}.png"`;
        }
        res.writeHead(200, headers);
        fs.createReadStream(SNAPSHOT_FILE).pipe(res);
      };
      if (now - lastSnapAt < 2000 && fs.existsSync(SNAPSHOT_FILE)) {
        return serveSnap();
      }
      return execFile('ffmpeg', [
        '-y', '-loglevel', 'error', '-f', 'x11grab', '-draw_mouse', '0',
        '-video_size', '1280x720', '-i', `${STREAM_DISPLAY}.0`, '-frames:v', '1', SNAPSHOT_FILE,
      ], { timeout: 3000 }, (err) => {
        if (!err) lastSnapAt = Date.now();
        serveSnap();
      });
    }

    if (url.pathname.startsWith('/fonts/')) {
      const rel = path.basename(decodeURIComponent(url.pathname.slice('/fonts/'.length)));
      const full = path.resolve(FONTS_DIR, rel);
      if (!full.startsWith(FONTS_DIR) || !fs.existsSync(full) || !full.endsWith('.woff2')) {
        res.writeHead(404);
        return res.end('Font not found');
      }
      res.writeHead(200, {
        'Content-Type': 'font/woff2',
        'Cache-Control': 'public, max-age=31536000, immutable',
      });
      return fs.createReadStream(full).pipe(res);
    }

    if (url.pathname.startsWith('/art-asset/')) {
      const rel = decodeURIComponent(url.pathname.slice('/art-asset/'.length)).replace(/\.\./g, '');
      const baseDir = fs.existsSync(ART_DIR) ? ART_DIR : LOCAL_ART_DIR;
      const full = path.resolve(baseDir, rel);
      if (!full.startsWith(path.resolve(baseDir)) || !fs.existsSync(full)) {
        res.writeHead(404);
        return res.end('Art asset not found');
      }
      const ct = full.endsWith('.webp') ? 'image/webp' : (full.endsWith('.png') ? 'image/png' : 'application/json');
      res.writeHead(200, { 'Content-Type': ct, 'Cache-Control': 'public, max-age=86400' });
      return fs.createReadStream(full).pipe(res);
    }

    if (url.pathname.startsWith('/gpu-asset/')) {
      const rel = decodeURIComponent(url.pathname.slice('/gpu-asset/'.length)).replace(/\.\./g, '');
      const full = path.resolve(GPU_DIR, rel);
      if (!full.startsWith(GPU_DIR) || !fs.existsSync(full)) {
        res.writeHead(404);
        return res.end('Not found');
      }
      const ct = full.endsWith('.png') ? 'image/png' : 'application/json';
      res.writeHead(200, { 'Content-Type': ct, 'Cache-Control': 'public, max-age=3600' });
      return fs.createReadStream(full).pipe(res);
    }

    res.writeHead(404);
    res.end('Not found');
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = createStudioServer();
  server.listen(PORT, HOST, () => {
    console.log(`[zoth-vps-stream-hud v${HUD_VERSION} Cinema + Studio Director] listening on http://${HOST}:${PORT}`);
  });
}
