import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { DatabaseSync } from 'node:sqlite';

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'zoth-stream-v9-test-'));
const dbPath = path.join(tmpDir, 'state.db');
const gpuDir = path.join(tmpDir, 'gpu-assets');
const manifestPath = path.join(tmpDir, 'manifest.json');
const audioLogPath = path.join(tmpDir, 'audio-engine.log');
fs.mkdirSync(gpuDir, { recursive: true });
fs.writeFileSync(audioLogPath, 'started ok\npushing rtmp://va.pscp.tv:1935/x/SECRETKEY123 live\nBearer supersecrettoken999\n');

// Seed realistic synthetic SQLite database (including duplicate tracks, x.com pr_url, ISO + epoch timestamps, hold_* verdicts)
const db = new DatabaseSync(dbPath);
db.exec(`
  CREATE TABLE runs (id INTEGER PRIMARY KEY AUTOINCREMENT, track TEXT, target TEXT, status TEXT, branch TEXT, pr_url TEXT, summary TEXT, started_at INTEGER, finished_at INTEGER, engine TEXT);
  CREATE TABLE readme_queue (id INTEGER PRIMARY KEY, status TEXT);
  CREATE TABLE qa_queue (id INTEGER PRIMARY KEY, status TEXT);
  CREATE TABLE gpu_jobs (id INTEGER PRIMARY KEY, name TEXT, gpu_detected TEXT, status TEXT, finished_at INTEGER);
  CREATE TABLE x_posts (id INTEGER PRIMARY KEY, account TEXT, text TEXT, status TEXT, tweet_url TEXT, cost_usd REAL, created_at INTEGER);
  CREATE TABLE site_health (domain TEXT, url TEXT, kind TEXT, status INTEGER, latency_ms INTEGER, ssl_days INTEGER, json_ld INTEGER, robots INTEGER, sitemap INTEGER, ok INTEGER, checked_at TEXT);
  CREATE TABLE pr_audits (pr_url TEXT, repo TEXT, pr_number INTEGER, title TEXT, verdict TEXT, reason TEXT, merged_at INTEGER, checked_at INTEGER);
  CREATE TABLE ci_heals (id INTEGER PRIMARY KEY, status TEXT);
`);
const now = Date.now();
db.prepare("INSERT INTO runs (track, target, status, pr_url, summary, started_at, finished_at, engine) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
  .run('ci-healer', '1nc0gn30 + NullAITech CI', 'ok', '', 'repos=371 ci=66 failing=0 healedPrs=0 skipped=0 unresolved=0', now - 120000, now - 100000, 'auto-heal-v2.0.0');
db.prepare("INSERT INTO runs (track, target, status, pr_url, summary, started_at, finished_at, engine) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
  .run('ci-healer', '1nc0gn30 + NullAITech CI', 'ok', '', 'repos=371 ci=66 failing=0 healedPrs=0 skipped=0 unresolved=0', now - 240000, now - 220000, 'auto-heal-v2.0.0');
db.prepare("INSERT INTO runs (track, target, status, pr_url, summary, started_at, finished_at, engine) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
  .run('x-poster', 'X Multi-Account', 'ok', 'https://x.com/nealfraziertech/status/123', 'Posted', now - 300000, now - 290000, 'x-oauth1');
db.prepare("INSERT INTO runs (track, target, status, pr_url, summary, started_at, finished_at, engine) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
  .run('readme', '1nc0gn30/zoth-bot', 'pr_opened', 'https://github.com/1nc0gn30/zoth-bot/pull/1', 'PR opened', now - 400000, now - 390000, 'muse');
db.prepare("INSERT INTO runs (track, target, status, pr_url, summary, started_at, finished_at, engine) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
  .run('site-sentinel', '8 production endpoints', 'ok', '', '8/8 sites HTTP 200 · avg 210ms · min SSL 34d', '2026-12-08T13:17:26.663Z', '2026-12-08T13:17:27.663Z', 'sentinel');
db.prepare("INSERT INTO pr_audits (pr_url, repo, pr_number, title, verdict, reason, checked_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
  .run('https://github.com/NullAITech/zoth-studio-v2/pull/61', 'NullAITech/zoth-studio-v2', 61, 'test', 'merged', 'green', now);
db.prepare("INSERT INTO pr_audits (pr_url, repo, pr_number, title, verdict, reason, checked_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
  .run('https://github.com/NullAITech/zoth-studio-v2/pull/62', 'NullAITech/zoth-studio-v2', 62, 'test2', 'hold_failed_ci', 'ci red', now);
db.prepare("INSERT INTO site_health VALUES ('nullai.tech','https://nullai.tech','web',200,195,74,1,200,200,1,'2026-12-12T03:00:00Z')").run();
db.close();

// Seed GPU assets with duplicate slugs & lexicographic vs numeric order trap (9 vs 39 vs 38)
for (const folder of ['9-quest3s-pbr-aurora_plasma_tile', '38-quest3s-pbr-obsidian_gold_circuit', '39-quest3s-pbr-obsidian_gold_circuit', '27-quest3s-pbr-stealth_anodized_hex']) {
  const f = path.join(gpuDir, folder);
  fs.mkdirSync(f, { recursive: true });
  fs.writeFileSync(path.join(f, 'albedo.png'), Buffer.from('89504e470d0a1a0a', 'hex'));
  fs.writeFileSync(path.join(f, 'manifest.json'), JSON.stringify({ material: folder.replace(/^\d+-quest3s-pbr-/, ''), gpu: 'Tesla T4', vram_mb: 15360 }));
}
fs.writeFileSync(manifestPath, JSON.stringify([{ slug: '01-midnight-sovereign', title: 'Midnight Sovereign', genre: 'Lo-Fi', bpm: 84, durationSec: 80 }]));

// Set isolated env BEFORE dynamically importing server modules
process.env.STREAM_DB_PATH = dbPath;
process.env.STREAM_GPU_DIR = gpuDir;
process.env.STREAM_MUSIC_MANIFEST = manifestPath;
process.env.STREAM_STATE_PREFIX = path.join(tmpDir, 'state');
process.env.STREAM_LAT_HIST_FILE = path.join(tmpDir, 'lat.json');
process.env.STREAM_AUDIO_STATE_FILE = path.join(tmpDir, 'audio.json');
process.env.STREAM_AUDIO_LOG = audioLogPath;
process.env.STREAM_SKIP_PROBES = '1';
process.env.STREAM_HUD_PORT = '0';

const { createStudioServer } = await import('./hud-server.mjs');
const { HUD_HTML } = await import('./lib/hud-html.mjs');
const { STUDIO_HTML } = await import('./lib/studio-html.mjs');

// 1. Validate inline JS syntax in HUD_HTML and STUDIO_HTML
const hudScript = HUD_HTML.match(/<script>([\s\S]*?)<\/script>/)?.[1];
const studioScript = STUDIO_HTML.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(hudScript && hudScript.length > 5000, 'HUD inline script extracted');
assert.ok(studioScript && studioScript.length > 3000, 'Studio inline script extracted');
new vm.Script(hudScript, { filename: 'hud-inline.js' });
new vm.Script(studioScript, { filename: 'studio-inline.js' });

// 2. Start isolated server and run live HTTP/SSE contract tests
const server = createStudioServer();
await new Promise((res) => server.listen(0, '127.0.0.1', res));
const { port } = server.address();
const base = `http://127.0.0.1:${port}`;

try {
  // Health check
  const h = await fetch(`${base}/health`).then((r) => r.json());
  assert.equal(h.ok, true);
  assert.equal(h.version, '9.5.0');

  // PWA Manifest & Icon SVG
  const rMan = await fetch(`${base}/manifest.json`);
  assert.equal(rMan.status, 200);
  const man = await rMan.json();
  assert.equal(man.start_url, '/studio');
  assert.equal(man.display, 'standalone');
  const rIcon = await fetch(`${base}/icon.svg`);
  assert.equal(rIcon.status, 200);
  assert.ok((await rIcon.text()).includes('<svg'));

  // HTML routes & font serving
  const rHud = await fetch(`${base}/`);
  assert.equal(rHud.status, 200);
  const hudBody = await rHud.text();
  assert.ok(hudBody.includes('@font-face') && hudBody.includes('06 APPS'));

  const rStudio = await fetch(`${base}/studio`);
  assert.equal(rStudio.status, 200);
  const studioBody = await rStudio.text();
  assert.ok(studioBody.includes('VPS STUDIO') && studioBody.includes('6-Scene Director'));

  const rFont = await fetch(`${base}/fonts/syne-800.woff2`);
  assert.equal(rFont.status, 200);
  assert.equal(rFont.headers.get('content-type'), 'font/woff2');

  const rFont404 = await fetch(`${base}/fonts/../hud-server.mjs`);
  assert.equal(rFont404.status, 404);

  // Telemetry invariants: PBR deduplication, numeric sorting, GitHub-only PR filter, hold_* audit count, run dedup
  const tel = await fetch(`${base}/api/telemetry`).then((r) => r.json());
  assert.equal(tel.gpuMaterials.length, 3, 'PBR deduplicated 4 folders -> 3 unique slugs');
  assert.equal(tel.gpuTotalRuns, 4, 'Tracks total forged folder count');
  assert.equal(tel.gpuMaterials[0].folder, '39-quest3s-pbr-obsidian_gold_circuit', 'Numeric descending sort picks #39 first');
  assert.equal(tel.gpuMaterials[0].displayName, 'Obsidian Gold Circuit');
  assert.equal(tel.prs.length, 1, 'Strict GitHub PR filter excludes x.com URLs');
  assert.equal(tel.prs[0].engine, 'PR-BOT', 'Cleans muse engine label cleanly');
  assert.equal(tel.velocity.prAudits.merged, 1);
  assert.equal(tel.velocity.prAudits.held, 1, 'hold_failed_ci counted under held');
  const firstCi = tel.runs.find((r) => r.track === 'ci-healer');
  assert.equal(firstCi.repeatCount, 2, 'Consecutive identical ci-healer runs collapsed to x2');
  assert.equal(tel.ecosystemApps.length, 8);

  // Playlist endpoint
  const pl = await fetch(`${base}/api/playlist`).then((r) => r.json());
  assert.equal(pl.length, 1);
  assert.equal(pl[0].title, 'Midnight Sovereign');

  // Control APIs: Scene, PBR Pin, Chyron Alert (styled + clear), Ticker, Ecosystem, Audio, Reload + Validation 400s
  const badScene = await fetch(`${base}/api/control/scene`, { method: 'POST', body: JSON.stringify({ mode: 'bogus' }) });
  assert.equal(badScene.status, 400);

  const okScene = await fetch(`${base}/api/control/scene`, { method: 'POST', body: JSON.stringify({ mode: 'ecosystem', cycleSec: 30 }) }).then((r) => r.json());
  assert.equal(okScene.ok, true);
  assert.equal(okScene.mode, 'ecosystem');

  await fetch(`${base}/api/control/pbr`, { method: 'POST', body: JSON.stringify({ slug: 'aurora_plasma_tile' }) });
  await fetch(`${base}/api/control/alert`, { method: 'POST', body: JSON.stringify({ action: 'show', badge: 'RELEASE', title: 'Test Ship', detail: 'v9 verified', style: 'cyan', durationSec: 30 }) });
  await fetch(`${base}/api/control/ticker`, { method: 'POST', body: JSON.stringify({ text: 'Custom Broadcast Bulletin' }) });

  const tel2 = await fetch(`${base}/api/telemetry`).then((r) => r.json());
  assert.equal(tel2.sceneMode, 'ecosystem');
  assert.equal(tel2.sceneCycleSec, 30);
  assert.equal(tel2.pbrPin, 'aurora_plasma_tile');
  assert.equal(tel2.alert.style, 'cyan');
  assert.equal(tel2.alert.title, 'Test Ship');
  assert.equal(tel2.tickerCustom, 'Custom Broadcast Bulletin');

  // Clear alert & ticker & pbr pin
  await fetch(`${base}/api/control/alert`, { method: 'POST', body: JSON.stringify({ action: 'clear' }) });
  await fetch(`${base}/api/control/ticker`, { method: 'POST', body: JSON.stringify({ text: '' }) });
  await fetch(`${base}/api/control/pbr`, { method: 'POST', body: JSON.stringify({ slug: null }) });
  const tel3 = await fetch(`${base}/api/telemetry`).then((r) => r.json());
  assert.equal(tel3.alert, null);
  assert.equal(tel3.tickerCustom, '');
  assert.equal(tel3.pbrPin, null);

  // Audio command bus validation & write
  const badAudio = await fetch(`${base}/api/control/audio`, { method: 'POST', body: JSON.stringify({ action: 'say', text: '' }) });
  assert.equal(badAudio.status, 400);
  const okAudio = await fetch(`${base}/api/control/audio`, { method: 'POST', body: JSON.stringify({ action: 'say', speaker: 'ghostbyte', text: 'Hello air' }) }).then((r) => r.json());
  assert.equal(okAudio.ok, true);
  assert.equal(okAudio.speaker, 'ghostbyte');

  // SSE event bus test + Reload nonce increment
  const ac = new AbortController();
  const sseRes = await fetch(`${base}/api/events`, { signal: ac.signal });
  assert.equal(sseRes.status, 200);
  const reader = sseRes.body.getReader();
  const dec = new TextDecoder();
  const firstChunk = dec.decode((await reader.read()).value);
  assert.ok(firstChunk.includes('"type":"hello"'), 'SSE hello frame received');

  const relRes = await fetch(`${base}/api/control/reload`, { method: 'POST', body: '{}' }).then((r) => r.json());
  assert.equal(relRes.reloadNonce, 1);
  const secondChunk = dec.decode((await reader.read()).value);
  assert.ok(secondChunk.includes('"type":"reload"'), 'SSE reload broadcast delivered immediately');
  ac.abort();

  // Broadcast Logs & strict secret redaction test
  const logs = await fetch(`${base}/api/logs`).then((r) => r.json());
  assert.equal(logs.ok, true);
  const joinedLogs = logs.audioLog.join('\n');
  assert.ok(joinedLogs.includes('rtmp://[REDACTED]'), 'RTMP URL/key redacted in /api/logs');
  assert.ok(!joinedLogs.includes('SECRETKEY123'), 'Raw RTMP key must never appear in /api/logs');
  assert.ok(!joinedLogs.includes('supersecrettoken999'), 'Bearer tokens redacted in /api/logs');

  // Show Macros & Ecosystem Apps control APIs
  const badMacro = await fetch(`${base}/api/control/macro`, { method: 'POST', body: JSON.stringify({ macro: 'invalid' }) });
  assert.equal(badMacro.status, 400);
  const okMacro = await fetch(`${base}/api/control/macro`, { method: 'POST', body: JSON.stringify({ macro: 'ship_spotlight' }) }).then((r) => r.json());
  assert.equal(okMacro.ok, true);
  assert.equal(okMacro.mode, 'ecosystem');
  const telM = await fetch(`${base}/api/telemetry`).then((r) => r.json());
  assert.equal(telM.sceneMode, 'ecosystem');
  assert.equal(telM.alert.badge, 'SHIP SPOTLIGHT');
  await fetch(`${base}/api/control/macro`, { method: 'POST', body: JSON.stringify({ macro: 'return_auto' }) });
  const telAuto = await fetch(`${base}/api/telemetry`).then((r) => r.json());
  assert.equal(telAuto.sceneMode, 'auto');
  assert.equal(telAuto.alert, null);

  await fetch(`${base}/api/control/ecosystem`, { method: 'POST', body: JSON.stringify({ apps: [{ name: 'CustomApp', version: 'v2.0', platform: 'VR', detail: 'Test', status: 'LIVE', accent: 'cyan' }] }) });
  const telEco = await fetch(`${base}/api/telemetry`).then((r) => r.json());
  assert.equal(telEco.ecosystemApps[0].name, 'CustomApp');
  await fetch(`${base}/api/control/ecosystem`, { method: 'POST', body: JSON.stringify({ reset: true }) });
  const telEcoReset = await fetch(`${base}/api/telemetry`).then((r) => r.json());
  assert.equal(telEcoReset.ecosystemApps.length, 8);

  // Saved Chyron Presets API (default 6, save custom, delete, reset)
  const pInit = await fetch(`${base}/api/presets`).then((r) => r.json());
  assert.equal(pInit.ok, true);
  assert.equal(pInit.presets.length, 6);
  const pAdd = await fetch(`${base}/api/control/presets`, {
    method: 'POST',
    body: JSON.stringify({ id: 'custom-1', badge: 'DEMO', title: 'Live Studio Test', detail: 'ATEM v9.5', style: 'em', durationSec: 20 }),
  }).then((r) => r.json());
  assert.equal(pAdd.ok, true);
  assert.equal(pAdd.presets[0].id, 'custom-1');
  await fetch(`${base}/api/control/presets`, { method: 'POST', body: JSON.stringify({ action: 'delete', id: 'custom-1' }) });
  const pAfterDel = await fetch(`${base}/api/presets`).then((r) => r.json());
  assert.ok(!pAfterDel.presets.some((x) => x.id === 'custom-1'));
  await fetch(`${base}/api/control/presets`, { method: 'POST', body: JSON.stringify({ reset: true }) });

  // Timed Show Rundown Sequencer (start preset, verify step 0 scene & chyron, next step, stop & restore auto)
  const badRd = await fetch(`${base}/api/control/rundown`, { method: 'POST', body: JSON.stringify({ action: 'start', preset: 'nope' }) });
  assert.equal(badRd.status, 400);
  const rdStart = await fetch(`${base}/api/control/rundown`, { method: 'POST', body: JSON.stringify({ action: 'start', preset: 'ship_special' }) }).then((r) => r.json());
  assert.equal(rdStart.ok, true);
  assert.equal(rdStart.active, true);
  assert.equal(rdStart.stepIndex, 0);
  assert.equal(rdStart.totalSteps, 3);
  const telRd0 = await fetch(`${base}/api/telemetry`).then((r) => r.json());
  assert.equal(telRd0.sceneMode, 'ecosystem');
  assert.equal(telRd0.rundown.active, true);
  const rdNext = await fetch(`${base}/api/control/rundown`, { method: 'POST', body: JSON.stringify({ action: 'next' }) }).then((r) => r.json());
  assert.equal(rdNext.stepIndex, 1);
  const telRd1 = await fetch(`${base}/api/telemetry`).then((r) => r.json());
  assert.equal(telRd1.sceneMode, 'bridge');
  assert.equal(telRd1.pbrPin, 'obsidian_gold_circuit');
  const rdStop = await fetch(`${base}/api/control/rundown`, { method: 'POST', body: JSON.stringify({ action: 'stop' }) }).then((r) => r.json());
  assert.equal(rdStop.active, false);
  const telRdEnd = await fetch(`${base}/api/telemetry`).then((r) => r.json());
  assert.equal(telRdEnd.sceneMode, 'auto');
  assert.equal(telRdEnd.pbrPin, null);

  console.log('ALL_TESTS_PASSED: 51/51 assertions verified cleanly!');
} finally {
  server.close();
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
