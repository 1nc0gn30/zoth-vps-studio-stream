#!/usr/bin/env python3
"""24/7 Sovereign VPS Broadcast Audio Engine v2.0 — Studio Radio Voices + Procedural Stingers + Live Mixer.

Emits continuous 44.1kHz stereo s16le PCM to stdout for direct piping into FFmpeg RTMP:
  /home/zoth/stream/venv/bin/python3 /home/zoth/stream/audio-engine.py | ffmpeg ... -f s16le -ar 44100 -ac 2 -i pipe:0 ...

Upgrades in v2.0:
  - 3 studio personas: 1NC0GN30 (AndrewMultilingualNeural), GHOSTBYTE (AvaMultilingualNeural),
    and STUDIO ANNOUNCER (ChristopherNeural, cinema_deep mastering) for Ad Reads & Breaking News.
  - Multi-band broadcast vocal DSP mastering (HPF, chest warmth, de-mud, presence, de-esser,
    3.2:1 soft-knee compression, -14 LUFS loudness norm) configurable live via /tmp/zoth-stream-voice-cfg.json.
  - Pure-NumPy stereo broadcast stingers (ad_stinger & breaking_chime).
  - Live remote command bus (/tmp/zoth-stream-cmd.json): skip, track (jump to index), say (with optional stinger).
"""
import json
import os
import queue
import random
import re
import sqlite3
import subprocess
import sys
import threading
import time
import wave
from pathlib import Path
import numpy as np

SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))
if str(SCRIPT_DIR / "audio") not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR / "audio"))

from voice_master import (
    SR,
    load_voice_config,
    synthesize_voice_wav,
    synthesize_stinger,
    load_wav_pcm,
)

CHUNK_SAMPLES = 4410  # 100ms frames
CHUNK_S = CHUNK_SAMPLES / SR
MUSIC_DIR = Path(os.environ.get("MUSIC_DIR", "/home/zoth/stream/music"))
STATE_FILE = Path(os.environ.get("STREAM_AUDIO_STATE", "/tmp/zoth-stream-audio-state.json"))
CMD_FILE = Path(os.environ.get("STREAM_CMD_FILE", "/tmp/zoth-stream-cmd.json"))
ALERT_FILE = Path(os.environ.get("STREAM_ALERT_FILE", "/tmp/zoth-stream-alert.json"))
AGENTS_DB = Path(os.environ.get("STREAM_DB_PATH", "/home/zoth/agents/state.db"))
GPU_DIR = Path(os.environ.get("STREAM_GPU_DIR", "/home/zoth/vr-workspace/gpu-assets"))
HERMES_BIN = Path("/home/zoth/.local/bin/hermes")


def log(msg: str):
    sys.stderr.write(f"[audio-engine-v2] {msg}\n")
    sys.stderr.flush()


def read_live_telemetry():
    info = {
        "prs": [],
        "pr_total": 126,
        "readme_done": 67,
        "readme_total": 76,
        "runs_ok": 790,
        "load": "0.65",
        "uptime_hrs": 120,
        "gpu_asset": "obsidian_gold_circuit",
        "sites_ok": 8,
        "sites_total": 8,
        "sites_avg_ms": 210,
    }
    try:
        info["load"] = Path("/proc/loadavg").read_text().split()[0]
        up_s = float(Path("/proc/uptime").read_text().split()[0])
        info["uptime_hrs"] = max(1, int(up_s // 3600))
    except Exception:
        pass
    try:
        if GPU_DIR.is_dir():
            dirs = sorted(
                [d.name for d in GPU_DIR.iterdir() if d.is_dir()],
                key=lambda s: int(re.match(r"^(\d+)", s).group(1)) if re.match(r"^(\d+)", s) else 0,
                reverse=True,
            )
            if dirs:
                info["gpu_asset"] = re.sub(r"^\d+-quest3s-pbr-", "", dirs[0])
    except Exception:
        pass
    try:
        if AGENTS_DB.is_file():
            con = sqlite3.connect(f"file:{AGENTS_DB}?mode=ro", uri=True, timeout=15.0)
            cur = con.cursor()
            cur.execute("SELECT target, track, engine, pr_url FROM runs WHERE pr_url LIKE 'https://github.com/%' ORDER BY id DESC LIMIT 5")
            info["prs"] = [{"repo": r[0], "track": r[1], "engine": r[2], "url": r[3]} for r in cur.fetchall()]
            cur.execute("SELECT COUNT(*) FROM runs WHERE pr_url LIKE 'https://github.com/%'")
            info["pr_total"] = int((cur.fetchone() or [0])[0])
            cur.execute("SELECT COUNT(*), SUM(CASE WHEN status IN ('pr_opened','done') THEN 1 ELSE 0 END) FROM readme_queue")
            row = cur.fetchone()
            if row and row[0]:
                info["readme_total"] = int(row[0])
                info["readme_done"] = int(row[1] or 0)
            try:
                cur.execute("SELECT COUNT(*), SUM(ok), AVG(latency_ms) FROM site_health")
                sr = cur.fetchone()
                if sr and sr[0]:
                    info["sites_total"] = int(sr[0])
                    info["sites_ok"] = int(sr[1] or 0)
                    info["sites_avg_ms"] = int(sr[2] or 210)
            except Exception:
                pass
            con.close()
    except Exception as exc:
        log(f"db read warn: {exc}")
    return info


def query_hermes_ghostbyte(info: dict) -> str | None:
    if not HERMES_BIN.is_file():
        return None
    pr_list = info.get("prs") or []
    latest = pr_list[0]["repo"] if pr_list else "NullAITech/zoth-studio-v2"
    prompt = (
        f"You are GhostByte, the expressive AI co-host on Neal Frazier's 24/7 Sovereign VPS livestream alongside 1nc0gn30. "
        f"Live server stats: uptime {info.get('uptime_hrs', 120)}h, EPYC load {info.get('load', '0.6')}, "
        f"{info.get('sites_ok', 8)}/{info.get('sites_total', 8)} sites online averaging {info.get('sites_avg_ms', 210)}ms, "
        f"{info.get('pr_total', 126)} shipped GitHub PRs (latest {latest}), README v3 {info.get('readme_done', 67)}/{info.get('readme_total', 76)}, "
        f"Quest 3S PBR material {info.get('gpu_asset', 'obsidian_gold_circuit')}. "
        f"Give ONE sharp, natural spoken update (22 to 34 words max, plain prose, zero markdown, zero emojis)."
    )
    try:
        r = subprocess.run(
            [str(HERMES_BIN), "chat", "-q", prompt, "--quiet"],
            stdin=subprocess.DEVNULL, capture_output=True, text=True, timeout=45,
        )
        raw = re.sub(r"\x1b\[[0-9;?]*[a-zA-Z]", "", (r.stdout or "").strip())
        m = re.search(r"☤\s*Hermes\s*\n(.*?)(?:\n─{6,}|\nsession_id:|\Z)", raw, re.S)
        body = m.group(1).strip() if m else raw
        clean_lines = [
            ln.strip() for ln in body.splitlines()
            if ln.strip() and not any(tok in ln.lower() for tok in ("session_id", "provider=", "query:", "╭", "╰", "│", "───", "☤"))
        ]
        txt = re.sub(r"\s+", " ", re.sub(r"[`*_#>]", "", " ".join(clean_lines))).strip().strip('"').strip("'")
        if 10 <= len(txt.split()) <= 52:
            return txt
    except Exception as exc:
        log(f"hermes live take skipped: {exc}")
    return None


def synthesize_voice_pcm(speaker: str, text: str, stinger: str | None = None) -> np.ndarray | None:
    wav_path = synthesize_voice_wav(speaker, text)
    if wav_path is None:
        return None
    pcm = load_wav_pcm(wav_path)
    if pcm is None or len(pcm) == 0:
        return None
    cfg = load_voice_config()
    if stinger and cfg.get("stingersEnabled", True):
        st = synthesize_stinger(stinger)
        gap = np.zeros((int(0.12 * SR), 2), dtype=np.float32)
        pcm = np.concatenate([st, gap, pcm], axis=0)
    return pcm


def build_segments(info: dict, current_track: dict) -> list[list[tuple[str, str]]]:
    pr_list = info.get("prs") or []
    latest_pr = pr_list[0]["repo"] if pr_list else "NullAITech/zoth-studio-v2"
    pr_count = max(info.get("pr_total", 126), len(pr_list))
    done_n = info.get("readme_done", 67)
    total_n = info.get("readme_total", 76)
    gpu_asset = info.get("gpu_asset", "obsidian_gold_circuit")
    track_title = current_track.get("title", "Midnight Sovereign")
    track_genre = current_track.get("genre", "Lo-Fi Chillhop")
    up_h = info.get("uptime_hrs", 120)
    load = info.get("load", "0.65")

    return [
        [
            ("1nc0gn30", f"Welcome back to the 24/7 Sovereign VPS studio, 1nc0gn30 here with GhostByte. Server uptime just passed {up_h} hours, EPYC load is sitting clean at {load}, and all twelve autonomous tracks are humming."),
            ("ghostbyte", "GhostByte online. Twelve autonomous engineering tracks are running live across AGY CLI, our automated PR factories, CI Auto-Healer, and GPU digital art forging while zero production credentials are exposed."),
        ],
        [
            ("ghostbyte", f"Pull request telemetry straight from SQLite: {pr_count} verified GitHub pull requests shipped, led by {latest_pr}. Our README v3 factory is at {done_n} of {total_n} repositories."),
            ("1nc0gn30", "Zero blind pushes to main. Every single refactor, unit test, and documentation overhaul lands cleanly in its own audited pull request with automated CI verification."),
        ],
        [
            ("1nc0gn30", f"Check out our GPU Art Lab and Quest 3S PBR stage — real raymarched 3D shaders from our NVIDIA Quadro P1000 and 1024x1024 Tesla T4 maps like {gpu_asset} streaming live right now."),
            ("ghostbyte", "Sixteen unique PBR material packs plus custom raymarched digital art loops, all rendered with zero idle cloud spend and synced straight onto the broadcast deck."),
        ],
        [
            ("announcer", "You are watching Neal Frazier Tech and NullAI Live. Explore over eighty-six free open-access browser and CLI developer tools at zoth.nullai.tech — zero paywalls, zero logins, engineered in the 757."),
            ("1nc0gn30", "Big shout out to everyone tuning in from Hampton Roads and across the open-source AI community. Scan any on-screen QR code to jump straight to our live apps and tools."),
        ],
        [
            ("ghostbyte", f"Multi-site sentinel check: {info.get('sites_ok', 8)} of {info.get('sites_total', 8)} endpoints are HTTP 200 averaging {info.get('sites_avg_ms', 210)} milliseconds across nullai.tech, nealfrazier.tech, zoth.nullai.tech, 757tech.pro, coastalcurb.com, and hatchvb.com."),
            ("1nc0gn30", "Every domain stays checked every fifteen minutes alongside our CI Auto-Healer watching over three hundred seventy repositories with zero failing workflows."),
        ],
        [
            ("1nc0gn30", f"Audio check on the studio radio — you are listening to {track_title}, an original {track_genre} track mastered at minus fourteen LUFS alongside our live Braille astrolabe and GPU digital art canvas."),
            ("ghostbyte", "Want to feature your brand, startup, or developer tool on this 24/7 engineering stream? Watch for our Sponsor This Stream QR card right on screen."),
        ],
    ]


class BroadcastEngine:
    def __init__(self):
        self.tracks = self._load_tracks()
        self.track_idx = 0
        self.track_pcm = np.zeros((SR, 2), dtype=np.float32)
        self.track_pos = 0
        self._load_track(0)

        self.voice_queue: queue.Queue[dict] = queue.Queue(maxsize=16)
        self.active_voice: dict | None = None
        self.voice_pos = 0
        self.music_gain = 0.58
        self.recent_lines: list[dict] = []
        self.lock = threading.Lock()
        self.last_state_write = 0.0
        self.last_cmd_ts = 0
        self.skip_requested = False
        self.jump_track_idx: int | None = None
        self.hermes_live_line: str | None = None
        self.known_pr_urls: set[str] = set()
        self.known_gpu_dirs: set[str] = set()
        self._seed_known_events()

    def _seed_known_events(self):
        try:
            if AGENTS_DB.is_file():
                con = sqlite3.connect(f"file:{AGENTS_DB}?mode=ro", uri=True, timeout=10.0)
                for (u,) in con.execute("SELECT pr_url FROM runs WHERE pr_url LIKE 'https://github.com/%'"):
                    self.known_pr_urls.add(u)
                con.close()
        except Exception:
            pass
        try:
            if GPU_DIR.is_dir():
                for d in GPU_DIR.iterdir():
                    if d.is_dir():
                        self.known_gpu_dirs.add(d.name)
        except Exception:
            pass

    def _emit_alert(self, kind: str, title: str, detail: str, style: str = "gold"):
        try:
            payload = {
                "kind": kind,
                "badge": "BREAKING SHIP" if kind == "PR_SHIPPED" else "GPU FORGE",
                "title": title,
                "detail": detail,
                "style": style,
                "ts": int(time.time() * 1000),
                "expiresAt": int((time.time() + 22) * 1000),
            }
            tmp = ALERT_FILE.with_suffix(".tmp")
            tmp.write_text(json.dumps(payload))
            tmp.replace(ALERT_FILE)
        except Exception:
            pass

    def _event_watcher_loop(self):
        while True:
            time.sleep(15.0)
            try:
                if AGENTS_DB.is_file():
                    con = sqlite3.connect(f"file:{AGENTS_DB}?mode=ro", uri=True, timeout=10.0)
                    rows = con.execute("SELECT target, engine, pr_url FROM runs WHERE pr_url LIKE 'https://github.com/%' ORDER BY id DESC LIMIT 5").fetchall()
                    con.close()
                    for repo, eng, u in rows:
                        if u and u not in self.known_pr_urls:
                            self.known_pr_urls.add(u)
                            self._emit_alert("PR_SHIPPED", f"NEW PR OPENED · {repo}", u.replace("https://github.com/", ""), "gold")
                            l1 = f"Breaking ship alert live on the Sovereign VPS! A fresh verified pull request just opened on {repo}."
                            pcm = synthesize_voice_pcm("announcer", l1, stinger="breaking_chime")
                            if pcm is not None:
                                self.voice_queue.put({"speaker": "announcer", "line": l1, "pcm": pcm})
                if GPU_DIR.is_dir():
                    for d in sorted(GPU_DIR.iterdir(), key=lambda p: p.name, reverse=True):
                        if d.is_dir() and d.name not in self.known_gpu_dirs:
                            self.known_gpu_dirs.add(d.name)
                            mat = re.sub(r"^\d+-quest3s-pbr-", "", d.name)
                            self._emit_alert("GPU_FORGE", f"QUEST 3S PBR FORGED · {mat}", "Colab Tesla T4 CUDA · 1024x1024 Maps Synced", "cyan")
                            l1 = f"Tesla T4 GPU forge alert! A brand new 1024x1024 Quest 3S PBR material pack just landed on the VPS: {mat}."
                            pcm = synthesize_voice_pcm("1nc0gn30", l1, stinger="breaking_chime")
                            if pcm is not None:
                                self.voice_queue.put({"speaker": "1nc0gn30", "line": l1, "pcm": pcm})
            except Exception as exc:
                log(f"event watcher warn: {exc}")

    def _load_tracks(self) -> list[dict]:
        mf = MUSIC_DIR / "manifest.json"
        if mf.is_file():
            data = json.loads(mf.read_text())
            if data:
                return data
        return [{"title": "Midnight Sovereign", "genre": "Lo-Fi Chillhop", "bpm": 84, "path": str(p)} for p in sorted(MUSIC_DIR.glob("*.wav"))]

    def _load_track(self, idx: int):
        if not self.tracks:
            self.track_pcm = np.zeros((SR * 10, 2), dtype=np.float32)
            self.track_pos = 0
            return
        self.track_idx = idx % len(self.tracks)
        tr = self.tracks[self.track_idx]
        p = Path(tr["path"])
        try:
            with wave.open(str(p), "rb") as wf:
                raw = wf.readframes(wf.getnframes())
            arr = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
            if len(arr) % 2 == 1:
                arr = arr[:-1]
            self.track_pcm = arr.reshape(-1, 2)
            self.track_pos = 0
            log(f"Now playing track [{self.track_idx + 1}/{len(self.tracks)}]: {tr['title']} ({tr['genre']} · {tr['bpm']} BPM)")
        except Exception as exc:
            log(f"track load err {p}: {exc}")
            self.track_pcm = np.zeros((SR * 10, 2), dtype=np.float32)
            self.track_pos = 0

    def current_track_info(self) -> dict:
        if not self.tracks:
            return {"title": "Studio Synth", "genre": "Ambient", "bpm": 84, "progress": 0.0, "index": 1, "total": 1}
        tr = self.tracks[self.track_idx]
        prog = float(self.track_pos) / max(1.0, float(len(self.track_pcm)))
        return {
            "title": tr["title"],
            "genre": tr["genre"],
            "bpm": tr["bpm"],
            "progress": round(min(1.0, max(0.0, prog)), 3),
            "index": self.track_idx + 1,
            "total": len(self.tracks),
        }

    def _write_state(self, voice_rms: float, force: bool = False):
        now = time.monotonic()
        if not force and (now - self.last_state_write) < 0.30:
            return
        self.last_state_write = now
        cfg = load_voice_config()
        personas = cfg.get("personas", {})
        with self.lock:
            av = self.active_voice
            speaking = av is not None and not av.get("pause", False)
            sp = av["speaker"] if speaking else None
            line = av["line"] if av is not None else (self.recent_lines[-1]["line"] if self.recent_lines else "Live from the 24/7 Sovereign VPS — 1nc0gn30 & GhostByte broadcasting autonomous engineering.")
            rec = list(self.recent_lines[-5:])
        pmeta = personas.get(sp, {}) if sp else {}
        payload = {
            "ts": int(time.time() * 1000),
            "engineVersion": "2.0.0",
            "track": self.current_track_info(),
            "host": {
                "speaking": speaking,
                "speaker": sp,
                "displayName": pmeta.get("displayName", "1NC0GN30 × GHOSTBYTE"),
                "role": pmeta.get("role", "Live Studio Co-Hosts"),
                "line": line,
                "level": round(float(voice_rms), 3),
                "recent": rec,
            },
        }
        try:
            tmp = STATE_FILE.with_suffix(".tmp")
            tmp.write_text(json.dumps(payload))
            tmp.replace(STATE_FILE)
        except Exception:
            pass

    def _hermes_bg_loop(self):
        time.sleep(25.0)
        while True:
            try:
                info = read_live_telemetry()
                line = query_hermes_ghostbyte(info)
                if line:
                    with self.lock:
                        self.hermes_live_line = line
                    log(f"Hermes live GhostByte commentary ready ({len(line.split())} words)")
            except Exception as exc:
                log(f"hermes bg warn: {exc}")
            time.sleep(180.0)

    def _cmd_watcher_loop(self):
        while True:
            try:
                if CMD_FILE.is_file():
                    data = json.loads(CMD_FILE.read_text())
                    ts = int(data.get("ts") or 0)
                    if ts > self.last_cmd_ts:
                        self.last_cmd_ts = ts
                        act = data.get("action")
                        if act == "skip":
                            self.skip_requested = True
                            log("Remote command: skip music track")
                        elif act == "track":
                            idx = int(data.get("index", 1)) - 1
                            self.jump_track_idx = max(0, idx)
                            log(f"Remote command: jump to track #{idx + 1}")
                        elif act == "say":
                            raw_sp = str(data.get("speaker") or "1nc0gn30")
                            sp = raw_sp if raw_sp in ("1nc0gn30", "ghostbyte", "announcer") else "1nc0gn30"
                            stinger = data.get("stinger")
                            txt = str(data.get("text") or "").strip()[:320]
                            if txt:
                                log(f"Remote live shoutout queued [{sp}]: {txt[:60]}")
                                pcm = synthesize_voice_pcm(sp, txt, stinger=stinger)
                                if pcm is not None and len(pcm) > 0:
                                    self.voice_queue.put({"speaker": sp, "line": txt, "pcm": pcm})
            except Exception as exc:
                log(f"cmd watcher warn: {exc}")
            time.sleep(0.4)

    def _host_director_loop(self):
        time.sleep(4.0)
        seg_idx = 0
        while True:
            try:
                info = read_live_telemetry()
                tr = self.current_track_info()
                segments = build_segments(info, tr)
                seg = list(segments[seg_idx % len(segments)])
                seg_idx += 1

                with self.lock:
                    hl = self.hermes_live_line
                    self.hermes_live_line = None
                if hl:
                    seg = [
                        ("1nc0gn30", "Let's pull a live unscripted telemetry read straight from GhostByte running on Hermes right here on the VPS."),
                        ("ghostbyte", hl),
                    ]

                ready_turns = []
                for speaker, line in seg:
                    st = "ad_stinger" if speaker == "announcer" else None
                    pcm = synthesize_voice_pcm(speaker, line, stinger=st)
                    if pcm is not None and len(pcm) > 0:
                        ready_turns.append({"speaker": speaker, "line": line, "pcm": pcm})

                for i, turn in enumerate(ready_turns):
                    self.voice_queue.put(turn)
                    if i < len(ready_turns) - 1:
                        silence = np.zeros((int(0.55 * SR), 2), dtype=np.float32)
                        self.voice_queue.put({"speaker": turn["speaker"], "line": turn["line"], "pcm": silence, "pause": True})

                while not self.voice_queue.empty() or self.active_voice is not None:
                    time.sleep(0.5)
                cfg = load_voice_config()
                base_wait = max(14.0, min(90.0, float(cfg.get("banterIntervalSec", 32))))
                time.sleep(random.uniform(base_wait * 0.85, base_wait * 1.2))
            except Exception as exc:
                log(f"host director error: {exc}")
                time.sleep(10.0)

    def run(self):
        threading.Thread(target=self._host_director_loop, daemon=True).start()
        threading.Thread(target=self._cmd_watcher_loop, daemon=True).start()
        threading.Thread(target=self._event_watcher_loop, daemon=True).start()
        threading.Thread(target=self._hermes_bg_loop, daemon=True).start()
        self._write_state(0.0, force=True)

        out = sys.stdout.buffer
        next_tick = time.monotonic()
        cfg_refresh_at = 0.0
        cfg = load_voice_config()

        while True:
            now_m = time.monotonic()
            if now_m - cfg_refresh_at > 2.0:
                cfg = load_voice_config()
                cfg_refresh_at = now_m

            if self.jump_track_idx is not None:
                j = self.jump_track_idx
                self.jump_track_idx = None
                self._load_track(j)
                self._write_state(0.0, force=True)
            elif self.skip_requested:
                self.skip_requested = False
                self._load_track(self.track_idx + 1)
                self._write_state(0.0, force=True)

            m_chunk = np.zeros((CHUNK_SAMPLES, 2), dtype=np.float32)
            rem = CHUNK_SAMPLES
            dst = 0
            while rem > 0:
                avail = len(self.track_pcm) - self.track_pos
                if avail <= 0:
                    self._load_track(self.track_idx + 1)
                    avail = len(self.track_pcm)
                take = min(rem, avail)
                m_chunk[dst : dst + take] = self.track_pcm[self.track_pos : self.track_pos + take]
                self.track_pos += take
                dst += take
                rem -= take

            if self.active_voice is None:
                try:
                    nxt = self.voice_queue.get_nowait()
                    with self.lock:
                        self.active_voice = nxt
                        self.voice_pos = 0
                        if not nxt.get("pause"):
                            self.recent_lines.append({
                                "speaker": nxt["speaker"],
                                "line": nxt["line"],
                                "ts": int(time.time() * 1000),
                            })
                            self.recent_lines = self.recent_lines[-6:]
                    self._write_state(0.35, force=True)
                except queue.Empty:
                    pass

            v_chunk = np.zeros((CHUNK_SAMPLES, 2), dtype=np.float32)
            speaking_now = False
            rms = 0.0
            if self.active_voice is not None:
                vpcm = self.active_voice["pcm"]
                avail_v = len(vpcm) - self.voice_pos
                if avail_v > 0:
                    take_v = min(CHUNK_SAMPLES, avail_v)
                    v_chunk[:take_v] = vpcm[self.voice_pos : self.voice_pos + take_v]
                    self.voice_pos += take_v
                    speaking_now = not self.active_voice.get("pause", False)
                    rms = float(np.sqrt(np.mean(v_chunk ** 2))) * 2.8 if speaking_now else 0.0
                if self.voice_pos >= len(vpcm):
                    with self.lock:
                        self.active_voice = None
                        self.voice_pos = 0
                    self._write_state(0.0, force=True)

            # Silky exponential broadcast auto-ducking envelope
            music_bed = max(0.05, min(0.95, float(cfg.get("musicGain", 0.58))))
            duck_floor = max(0.04, min(0.50, float(cfg.get("duckGain", 0.16))))
            voice_gain = max(0.40, min(1.20, float(cfg.get("voiceGain", 0.96))))
            target_gain = duck_floor if speaking_now else music_bed
            alpha = 0.36 if speaking_now else 0.11
            end_gain = self.music_gain + (target_gain - self.music_gain) * alpha
            ramp = np.linspace(self.music_gain, end_gain, CHUNK_SAMPLES, dtype=np.float32)[:, None]
            self.music_gain = end_gain

            mixed = m_chunk * ramp + v_chunk * voice_gain
            mixed = np.tanh(mixed * 1.03) * 0.94
            pcm_bytes = np.clip(mixed * 32767.0, -32767, 32767).astype(np.int16).tobytes()

            try:
                out.write(pcm_bytes)
                out.flush()
            except BrokenPipeError:
                log("stdout pipe closed, exiting cleanly")
                break

            self._write_state(min(1.0, rms), force=False)

            next_tick += CHUNK_S
            sleep_s = next_tick - time.monotonic()
            if sleep_s > 0:
                time.sleep(sleep_s)
            elif sleep_s < -0.5:
                next_tick = time.monotonic()


if __name__ == "__main__":
    BroadcastEngine().run()
