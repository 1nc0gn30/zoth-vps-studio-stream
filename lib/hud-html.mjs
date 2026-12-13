import { FONT_FACE_CSS } from './fonts.mjs';

export const HUD_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Zoth Sovereign VPS — Broadcast Studio HUD v10 Cinema + GPU Art + Ads</title>
<style>\n${FONT_FACE_CSS}
:root {
  --bg: #050706;
  --surf: #0B100E;
  --surf2: #101815;
  --surf3: #141F1B;
  --gold: #D4AF37;
  --gold-bright: #F4D06F;
  --gold-dim: rgba(212, 175, 55, 0.28);
  --em: #34D399;
  --em-dim: rgba(52, 211, 153, 0.18);
  --cyan: #38BDF8;
  --cyan-dim: rgba(56, 189, 248, 0.22);
  --red: #EF4444;
  --ink: #F5F5F2;
  --ink-2: #B7C4BC;
  --dim: #798B82;
  --hair: rgba(245, 245, 242, 0.09);
  --display: "Syne", "Space Grotesk", "DejaVu Sans", sans-serif;
  --sans: "Space Grotesk", "DejaVu Sans", system-ui, sans-serif;
  --mono: "JetBrains Mono", "Liberation Mono", "DejaVu Sans Mono", monospace;
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; cursor: none !important; }
html, body {
  width: 1280px;
  height: 720px;
  overflow: hidden;
  cursor: none !important;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--sans);
  -webkit-font-smoothing: antialiased;
}
/* Subtle obsidian architectural grid backdrop */
body::before {
  content: "";
  position: fixed;
  inset: 0;
  background-image:
    radial-gradient(ellipse 62% 44% at 50% 0%, rgba(212, 175, 55, 0.085), transparent 70%),
    radial-gradient(ellipse 46% 42% at 14% 100%, rgba(52, 211, 153, 0.055), transparent 65%),
    radial-gradient(ellipse 40% 36% at 88% 92%, rgba(56, 189, 248, 0.04), transparent 65%),
    linear-gradient(rgba(245, 245, 242, 0.022) 1px, transparent 1px),
    linear-gradient(90deg, rgba(245, 245, 242, 0.022) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 100% 100%, 32px 32px, 32px 32px;
  pointer-events: none;
  z-index: 0;
}
/* Delicate 0.025 opacity broadcast scanline film finish */
body::after {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 90;
  opacity: 0.025;
  background: repeating-linear-gradient(
    0deg,
    rgba(245, 245, 242, 0.95) 0px,
    rgba(245, 245, 242, 0.95) 1px,
    transparent 1px,
    transparent 3px
  );
}

/* Full-bleed subtle cinema constellation backdrop canvas */
#ambientCanvas {
  position: fixed;
  inset: 0;
  width: 1280px;
  height: 720px;
  pointer-events: none;
  z-index: 0;
}

.stage {
  position: relative;
  z-index: 2;
  width: 1280px;
  height: 720px;
  padding: 13px 18px 11px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: 52px 2px minmax(0, 1fr) 34px;
  gap: 10px;
  overflow: hidden;
}

/* TOP BROADCAST CHROME */
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 2px;
  white-space: nowrap;
  min-width: 0;
}
.brand-cluster {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  overflow: hidden;
}
.on-air {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 10px;
  border-radius: 5px;
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.22), rgba(153, 27, 27, 0.14));
  border: 1px solid rgba(239, 68, 68, 0.65);
  box-shadow: 0 0 18px rgba(239, 68, 68, 0.22), inset 0 1px 0 rgba(254, 202, 202, 0.2);
  font-family: var(--mono);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #FECACA;
  white-space: nowrap;
  flex-shrink: 0;
}
.on-air i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--red);
  box-shadow: 0 0 10px var(--red);
  animation: blink 1.6s ease-in-out infinite;
}
@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

.wordmark {
  display: flex;
  align-items: baseline;
  gap: 10px;
  white-space: nowrap;
}
.wordmark h1 {
  font-family: var(--display);
  font-size: 14.5px;
  font-weight: 800;
  letter-spacing: 0.03em;
  color: var(--ink);
}
.wordmark h1 span { color: var(--gold); }
.wordmark .sub {
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: 0.1em;
  color: var(--dim);
  text-transform: uppercase;
}

.telemetry-strip {
  display: flex;
  align-items: center;
  gap: 9px;
  flex-shrink: 0;
}
.spark-group {
  display: flex;
  align-items: center;
  gap: 7px;
  background: var(--surf);
  border: 1px solid var(--hair);
  border-radius: 6px;
  padding: 5px 8px;
  white-space: nowrap;
}
.spark-meta {
  font-family: var(--mono);
  font-size: 9px;
  line-height: 1.25;
  color: var(--dim);
}
.spark-meta b { color: var(--em); font-size: 10.5px; display: block; font-variant-numeric: tabular-nums; }
#cpuSpark { display: block; width: 54px; height: 22px; }

.clock-box {
  text-align: right;
  font-family: var(--mono);
  white-space: nowrap;
  padding-right: 2px;
}
.clock-box strong {
  display: block;
  font-size: 12px;
  font-weight: 700;
  color: var(--gold-bright);
  letter-spacing: 0.03em;
  font-variant-numeric: tabular-nums;
}
.clock-box span {
  font-size: 9px;
  letter-spacing: 0.12em;
  color: var(--dim);
}

/* SIGNATURE 24K GOLD HORIZON SEAM WITH ANIMATED GOLD SWEEP */
.horizon-seam {
  height: 2px;
  width: 100%;
  background: linear-gradient(90deg, transparent 0%, var(--gold-dim) 14%, var(--gold) 50%, var(--gold-dim) 86%, transparent 100%);
  position: relative;
  overflow: hidden;
}
.horizon-seam::after {
  content: "";
  position: absolute;
  top: -1px;
  left: -18%;
  width: 180px;
  height: 4px;
  background: linear-gradient(90deg, transparent, rgba(244, 208, 111, 0.35), #FFF4CC, rgba(244, 208, 111, 0.35), transparent);
  box-shadow: 0 0 12px rgba(244, 208, 111, 0.75);
  animation: sweep 5.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
@keyframes sweep {
  0% { left: -18%; opacity: 0; }
  12% { opacity: 1; }
  88% { opacity: 1; }
  100% { left: 104%; opacity: 0; }
}

/* MAIN 3-COLUMN ARCHITECTURAL LAYOUT */
.body-grid {
  display: grid;
  grid-template-columns: 262px minmax(0, 1fr) 282px;
  gap: 12px;
  min-height: 0;
  min-width: 0;
}

.panel {
  background: linear-gradient(180deg, rgba(14, 21, 18, 0.90), rgba(9, 14, 12, 0.94));
  border: 1px solid rgba(245, 245, 242, 0.10);
  box-shadow: inset 0 1px 0 rgba(244, 208, 111, 0.12), 0 10px 26px rgba(0, 0, 0, 0.44);
  border-radius: 10px;
  padding: 11px 14px;
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-height: 0;
  min-width: 0;
  position: relative;
}
.panel.hero-panel {
  border-color: rgba(212, 175, 55, 0.36);
  background: linear-gradient(160deg, rgba(17, 26, 22, 0.94), rgba(8, 12, 10, 0.97));
  box-shadow: inset 0 1px 0 rgba(244, 208, 111, 0.24), 0 14px 36px rgba(0, 0, 0, 0.55), 0 0 28px rgba(212, 175, 55, 0.06);
}
.panel.hero-panel > *:not(.hero-aurora):not(.reticle) {
  position: relative;
  z-index: 2;
}

/* Subtle moving ambient aurora vignette behind hero panel */
.hero-aurora {
  position: absolute;
  inset: 0;
  border-radius: 9px;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}
.hero-aurora::before,
.hero-aurora::after {
  content: "";
  position: absolute;
  inset: -35%;
  pointer-events: none;
}
.hero-aurora::before {
  background:
    radial-gradient(ellipse 46% 38% at 24% 28%, rgba(212, 175, 55, 0.085), transparent 66%),
    radial-gradient(ellipse 42% 36% at 78% 74%, rgba(52, 211, 153, 0.065), transparent 68%);
  animation: auroraDriftA 19s ease-in-out infinite alternate;
}
.hero-aurora::after {
  background:
    radial-gradient(ellipse 38% 32% at 76% 24%, rgba(56, 189, 248, 0.055), transparent 64%),
    radial-gradient(ellipse 50% 40% at 30% 82%, rgba(244, 208, 111, 0.045), transparent 70%);
  animation: auroraDriftB 24s ease-in-out infinite alternate;
}
@keyframes auroraDriftA {
  0% { transform: translate3d(-3%, -2%, 0) scale(1); }
  100% { transform: translate3d(4%, 3%, 0) scale(1.06); }
}
@keyframes auroraDriftB {
  0% { transform: translate3d(3%, 2%, 0) scale(1.04); }
  100% { transform: translate3d(-4%, -3%, 0) scale(0.98); }
}

/* Architectural corner reticles on hero panel */
.reticle { position: absolute; width: 10px; height: 10px; border-color: var(--gold); border-style: solid; opacity: 0.85; pointer-events: none; z-index: 3; }
.r-tl { top: -1px; left: -1px; border-width: 2px 0 0 2px; border-radius: 2px 0 0 0; }
.r-tr { top: -1px; right: -1px; border-width: 2px 2px 0 0; border-radius: 0 2px 0 0; }
.r-bl { bottom: -1px; left: -1px; border-width: 0 0 2px 2px; border-radius: 0 0 0 2px; }
.r-br { bottom: -1px; right: -1px; border-width: 0 2px 2px 0; border-radius: 0 0 2px 0; }

.eyebrow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--mono);
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--dim);
  border-bottom: 1px solid var(--hair);
  padding-bottom: 7px;
  white-space: nowrap;
  min-width: 0;
}
.eyebrow em { font-style: normal; color: var(--gold); flex-shrink: 0; }

/* LEFT RAIL: AUTONOMOUS AGENT FLEET */
.fleet-list {
  display: grid;
  gap: 6px;
  flex: 1;
  align-content: start;
}
.rack-item {
  display: grid;
  grid-template-columns: 7px minmax(0, 1fr) auto;
  align-items: center;
  gap: 7px;
  padding: 6.5px 8px;
  border-radius: 6px;
  background: var(--surf2);
  border: 1px solid rgba(255, 255, 255, 0.045);
  min-width: 0;
  transition: border-color 0.25s ease, background 0.25s ease;
}
.rack-item.is-running {
  border-color: rgba(244, 208, 111, 0.55);
  background: linear-gradient(90deg, rgba(212, 175, 55, 0.14), rgba(16, 24, 21, 0.96) 72%);
  box-shadow: inset 2px 0 0 var(--gold-bright);
}
.led {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--em);
  box-shadow: 0 0 7px rgba(52, 211, 153, 0.65);
}
.led.gold { background: var(--gold); box-shadow: 0 0 7px rgba(212, 175, 55, 0.65); }
.led.cyan { background: var(--cyan); box-shadow: 0 0 7px rgba(56, 189, 248, 0.65); }
.led.pulse { animation: blink 1.2s ease-in-out infinite; }
.fleet-page-pill {
  font-family: var(--mono);
  font-size: 8px;
  color: var(--dim);
  margin-left: 5px;
  letter-spacing: 0.06em;
}
.rack-name { font-size: 11.4px; font-weight: 600; color: var(--ink); line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rack-sub { font-family: var(--mono); font-size: 9.2px; color: var(--dim); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.chip {
  font-family: var(--mono);
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(245, 245, 242, 0.06);
  color: var(--ink-2);
  flex-shrink: 0;
}
.chip.gold { background: rgba(212, 175, 55, 0.16); color: var(--gold-bright); }
.chip.em { background: rgba(52, 211, 153, 0.15); color: var(--em); }
.chip.cyan { background: rgba(56, 189, 248, 0.15); color: var(--cyan); }

.vps-foot {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--hair);
  font-family: var(--mono);
  font-size: 10px;
}
.stat-mini {
  background: var(--surf2);
  padding: 7px 9px;
  border-radius: 6px;
}
.stat-mini span { display: block; color: var(--dim); font-size: 9px; letter-spacing: 0.12em; }
.stat-mini b { font-size: 12px; color: var(--ink); font-variant-numeric: tabular-nums; }

/* CENTER COLUMN: 4-SCENE HERO STAGE + HOLOGRAPHIC CO-HOST & SPECTRUM DECK + EXECUTION STREAM */
.center-col {
  display: grid;
  grid-template-rows: 266px 88px minmax(0, 1fr);
  gap: 10px;
  min-height: 0;
  min-width: 0;
}

/* LIVE HOLOGRAPHIC CO-HOST & 20-BAR SPECTRUM STUDIO DECK */
.host-deck {
  background: linear-gradient(90deg, rgba(17, 26, 22, 0.96), rgba(10, 15, 13, 0.95) 52%, rgba(14, 22, 19, 0.96));
  border: 1px solid rgba(245, 245, 242, 0.11);
  box-shadow: inset 0 1px 0 rgba(244, 208, 111, 0.14), 0 10px 26px rgba(0, 0, 0, 0.45);
  border-radius: 10px;
  padding: 6px 10px;
  display: grid;
  grid-template-columns: 156px minmax(0, 1fr) 202px;
  gap: 9px;
  align-items: center;
  min-width: 0;
  overflow: hidden;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}
.host-deck.talk-incog { border-color: rgba(244, 208, 111, 0.72); box-shadow: inset 0 0 32px rgba(212, 175, 55, 0.12), 0 0 20px rgba(212, 175, 55, 0.15); }
.host-deck.talk-ghost { border-color: rgba(56, 189, 248, 0.72); box-shadow: inset 0 0 32px rgba(56, 189, 248, 0.12), 0 0 20px rgba(56, 189, 248, 0.15); }

.host-badges {
  display: grid;
  grid-template-rows: 1fr 1fr;
  gap: 5px;
  height: 100%;
  min-width: 0;
}
.host-pill {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 2px 7px 2px 4px;
  border-radius: 6px;
  background: rgba(5, 7, 6, 0.72);
  border: 1px solid rgba(245, 245, 242, 0.08);
  font-family: var(--mono);
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.07em;
  color: var(--dim);
  transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease;
  min-width: 0;
}
.host-pill .h-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.host-avatar {
  width: 31px;
  height: 31px;
  border-radius: 50%;
  display: block;
  flex-shrink: 0;
  background: #050706;
  border: 1px solid rgba(245, 245, 242, 0.14);
}
.host-pill.active-gold {
  color: var(--gold-bright);
  border-color: rgba(212, 175, 55, 0.7);
  background: rgba(212, 175, 55, 0.12);
}
.host-pill.active-gold .host-avatar {
  border-color: rgba(244, 208, 111, 0.75);
  box-shadow: 0 0 10px rgba(212, 175, 55, 0.4);
}
.host-pill.active-cyan {
  color: #7DD3FC;
  border-color: rgba(56, 189, 248, 0.7);
  background: rgba(56, 189, 248, 0.12);
}
.host-pill.active-cyan .host-avatar {
  border-color: rgba(56, 189, 248, 0.78);
  box-shadow: 0 0 10px rgba(56, 189, 248, 0.42);
}
.vu-mini { display: flex; align-items: flex-end; gap: 2px; height: 12px; flex-shrink: 0; }
.vu-mini span { width: 2px; height: 3px; background: currentColor; border-radius: 1px; opacity: 0.35; transition: height 0.1s ease; }
.host-pill.active-gold .vu-mini span,
.host-pill.active-cyan .vu-mini span { opacity: 1; }

.caption-box {
  min-width: 0;
  padding-left: 9px;
  border-left: 2px solid var(--gold-dim);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
}
.host-deck.talk-ghost .caption-box { border-left-color: rgba(56, 189, 248, 0.65); }
.caption-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--mono);
  font-size: 8.2px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--dim);
  white-space: nowrap;
  overflow: hidden;
}
.caption-meta b { color: var(--gold-bright); flex-shrink: 0; }
.caption-meta span { overflow: hidden; text-overflow: ellipsis; }
.host-deck.talk-ghost .caption-meta b { color: var(--cyan); }
.caption-text {
  font-family: var(--sans);
  font-size: 11.4px;
  line-height: 1.27;
  color: #FAFAF7;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: opacity 0.2s ease;
}
.caption-text.fade-swap { opacity: 0.32; }
.rundown-pill {
  display: none;
  align-items: center;
  gap: 5px;
  padding: 1.5px 6px;
  border-radius: 3px;
  background: rgba(56, 189, 248, 0.16);
  border: 1px solid rgba(56, 189, 248, 0.5);
  color: var(--cyan);
  font-family: var(--mono);
  font-size: 7.6px;
  font-weight: 700;
  letter-spacing: 0.08em;
  margin-left: 6px;
}
.rundown-pill.show { display: inline-flex; }
.lat-delta {
  font-size: 7.8px;
  margin-left: 4px;
  font-variant-numeric: tabular-nums;
}
.lat-delta.good { color: var(--em); }
.lat-delta.bad { color: var(--gold-bright); }

.music-pill {
  background: rgba(5, 7, 6, 0.72);
  border: 1px solid rgba(245, 245, 242, 0.09);
  border-radius: 7px;
  padding: 5px 8px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 3px;
  height: 100%;
  min-width: 0;
  overflow: hidden;
}
.music-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}
.music-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: var(--mono);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.13em;
  color: var(--em);
  white-space: nowrap;
  flex-shrink: 0;
}
.music-label i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--em);
  box-shadow: 0 0 6px var(--em);
}
.music-sub {
  font-family: var(--mono);
  font-size: 8px;
  color: var(--dim);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.music-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.vinyl-disc {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  flex-shrink: 0;
  background: conic-gradient(from 0deg, #1b221e, #D4AF37 22%, #141b18 48%, #34D399 72%, #1b221e);
  border: 1px solid rgba(244, 208, 111, 0.55);
  box-shadow: inset 0 0 0 4px #050706;
  animation: vinylSpin 3.6s linear infinite;
}
@keyframes vinylSpin { to { transform: rotate(360deg); } }
.music-title {
  font-family: var(--display);
  font-size: 10.8px;
  font-weight: 700;
  color: var(--ink);
  line-height: 1.15;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}
.track-idx {
  font-family: var(--mono);
  font-size: 7.8px;
  color: var(--gold-bright);
  background: rgba(212, 175, 55, 0.14);
  padding: 1px 4px;
  border-radius: 3px;
  flex-shrink: 0;
}
#musicSpectrum {
  display: block;
  width: 192px;
  height: 22px;
  border-radius: 3px;
}
.music-bar { height: 2.5px; background: rgba(245, 245, 242, 0.08); border-radius: 2px; overflow: hidden; }
.music-bar div { height: 100%; background: linear-gradient(90deg, var(--gold), var(--em), var(--cyan)); width: 15%; transition: width 0.4s linear; }

/* 8-SCENE DIRECTOR TABS */
.scene-tabs {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
}
.scene-tab {
  font-family: var(--mono);
  font-size: 7.3px;
  font-weight: 700;
  letter-spacing: 0.06em;
  padding: 2px 4.5px;
  border-radius: 3px;
  color: var(--dim);
  background: rgba(245, 245, 242, 0.04);
  border: 1px solid transparent;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
.scene-tab.active {
  color: #050706;
  background: linear-gradient(135deg, #F4D06F, #D4AF37);
  border-color: #FFF3C4;
  box-shadow: 0 0 12px rgba(212, 175, 55, 0.42);
}
.scene-countdown {
  position: absolute;
  top: 0;
  left: 12px;
  right: 12px;
  height: 2px;
  background: rgba(245, 245, 242, 0.06);
  border-radius: 2px;
  overflow: hidden;
  z-index: 4;
}
.scene-countdown i {
  display: block;
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, var(--gold), var(--em), var(--cyan));
  box-shadow: 0 0 8px rgba(244, 208, 111, 0.65);
}
.scene-pane { display: none; height: 208px; min-width: 0; }
.scene-pane:not(.active) { display: none !important; }
.scene-pane.active {
  display: grid;
  animation: sceneEnter 320ms cubic-bezier(0.16, 1, 0.3, 1) both;
}
@keyframes sceneEnter {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}

/* SCENE 1: BRIDGE — DUAL-LAYER BRAILLE ASTROLABE + FRESNEL PBR SPHERE */
.hero-split {
  grid-template-columns: 264px minmax(0, 1fr);
  gap: 12px;
  min-height: 0;
  min-width: 0;
  align-items: center;
}
.braille-stage {
  height: 208px;
  border-radius: 8px;
  background: radial-gradient(circle at 50% 48%, rgba(212, 175, 55, 0.095), rgba(16, 26, 22, 0.65) 48%, rgba(5, 7, 6, 0.96) 78%);
  border: 1px solid rgba(212, 175, 55, 0.24);
  position: relative;
  overflow: hidden;
}
/* Subtle radar crosshair ticks inside braille viewport */
.braille-stage::before {
  content: "";
  position: absolute;
  inset: 8px;
  border: 1px dashed rgba(52, 211, 153, 0.11);
  border-radius: 5px;
  pointer-events: none;
}
.braille-layer {
  position: absolute;
  inset: 0;
  padding-bottom: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--mono);
  font-size: 10.5px;
  line-height: 1.02;
  letter-spacing: 0.04em;
  white-space: pre;
  user-select: none;
  pointer-events: none;
}
#brailleBack {
  color: rgba(52, 211, 153, 0.72);
  text-shadow: 0 0 10px rgba(52, 211, 153, 0.35);
  z-index: 1;
}
#brailleFront {
  color: var(--gold-bright);
  text-shadow: 0 0 13px rgba(212, 175, 55, 0.45);
  z-index: 2;
}
.braille-caption {
  position: absolute;
  bottom: 7px;
  left: 10px;
  right: 10px;
  z-index: 3;
  display: flex;
  justify-content: space-between;
  font-family: var(--mono);
  font-size: 8.5px;
  letter-spacing: 0.13em;
  color: var(--dim);
}
.braille-caption b { color: var(--em); }

/* Right side of Scene 1: Live Lit Quest 3S PBR Material Showcase */
.pbr-showcase {
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 8px;
  height: 208px;
  min-width: 0;
}
.pbr-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  min-width: 0;
}
.pbr-head h2 {
  font-family: var(--display);
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ink);
  letter-spacing: 0.01em;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pbr-head-right {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}
.pbr-meta-tag {
  font-family: var(--mono);
  font-size: 9px;
  color: var(--cyan);
  letter-spacing: 0.08em;
}
.mat-badge {
  font-family: var(--mono);
  font-size: 9px;
  font-weight: 700;
  color: #050706;
  background: var(--gold-bright);
  padding: 1.5px 6px;
  border-radius: 3px;
  letter-spacing: 0.08em;
  font-variant-numeric: tabular-nums;
}

.pbr-visuals {
  display: grid;
  grid-template-columns: 118px minmax(0, 1fr);
  gap: 10px;
  align-items: center;
  min-width: 0;
}
.sphere-wrap {
  width: 118px;
  height: 118px;
  border-radius: 8px;
  background: radial-gradient(circle at 35% 28%, #182520, #050706 82%);
  border: 1px solid var(--gold-dim);
  display: grid;
  place-items: center;
  position: relative;
}
#pbrSphere { width: 108px; height: 108px; border-radius: 50%; display: block; }
.sphere-tag {
  position: absolute;
  bottom: 4px;
  font-family: var(--mono);
  font-size: 8px;
  letter-spacing: 0.12em;
  color: var(--gold-bright);
  background: rgba(5, 7, 6, 0.84);
  border: 1px solid rgba(212, 175, 55, 0.3);
  padding: 1px 5px;
  border-radius: 3px;
}

.swatch-col {
  display: grid;
  gap: 8px;
  min-width: 0;
}
.swatch-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 7px;
}
.swatch {
  background: #050706;
  border: 1px solid var(--hair);
  border-radius: 6px;
  overflow: hidden;
}
.swatch img {
  width: 100%;
  height: 54px;
  object-fit: cover;
  display: block;
}
.swatch span {
  display: block;
  text-align: center;
  font-family: var(--mono);
  font-size: 8.5px;
  letter-spacing: 0.1em;
  color: var(--dim);
  padding: 3px 0;
}
.gpu-specs {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--mono);
  font-size: 9.5px;
  color: var(--ink-2);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--hair);
  border-radius: 5px;
  padding: 5px 9px;
  white-space: nowrap;
}
.gpu-specs b { color: var(--em); }

/* README Factory Progress Strip */
.progress-strip { display: grid; gap: 5px; }
.progress-top {
  display: flex;
  justify-content: space-between;
  font-family: var(--mono);
  font-size: 9.5px;
  color: var(--dim);
  letter-spacing: 0.1em;
}
.progress-top b { color: var(--gold-bright); font-variant-numeric: tabular-nums; }
.bar-track {
  height: 6px;
  background: #070B09;
  border-radius: 999px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.06);
}
.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--em), var(--gold));
  border-radius: 999px;
  transition: width 0.6s ease;
}

/* SCENE 2: LIVE 8-ENDPOINT EMPIRE TELEMETRY WALL */
.empire-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(4, minmax(0, 1fr));
  gap: 6px 8px;
  align-content: stretch;
}
.site-tile {
  background: rgba(5, 7, 6, 0.76);
  border: 1px solid var(--hair);
  border-radius: 6px;
  padding: 5px 9px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
  min-height: 0;
}
.site-tile-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  font-family: var(--mono);
  font-size: 10px;
  white-space: nowrap;
}
.site-dom {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.site-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--em);
  box-shadow: 0 0 6px var(--em);
  flex-shrink: 0;
}
.site-dot.warn { background: var(--gold); box-shadow: 0 0 6px var(--gold); }
.site-dot.err { background: var(--red); box-shadow: 0 0 6px var(--red); }
.site-tile-top b { color: var(--ink); overflow: hidden; text-overflow: ellipsis; }
.site-lat { font-size: 9px; font-weight: 700; flex-shrink: 0; font-variant-numeric: tabular-nums; }
.site-lat.fast { color: var(--em); }
.site-lat.mid { color: var(--gold-bright); }
.site-lat.slow { color: var(--cyan); }
.site-bar { height: 3px; background: rgba(245, 245, 242, 0.08); border-radius: 2px; overflow: hidden; }
.site-bar div { height: 100%; border-radius: 2px; transition: width 0.5s ease; }
.site-bar.fast div { background: linear-gradient(90deg, #10B981, var(--em)); }
.site-bar.mid div { background: linear-gradient(90deg, var(--gold), var(--gold-bright)); }
.site-bar.slow div { background: linear-gradient(90deg, #0284C7, var(--cyan)); }
.site-tile-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--mono);
  font-size: 8.2px;
  color: var(--dim);
}
.ssl-ok { color: var(--ink-2); font-variant-numeric: tabular-nums; }
.ssl-low { color: var(--gold-bright); font-weight: 700; }
.seo-pill {
  font-family: var(--mono);
  font-size: 7.8px;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 1px 5px;
  border-radius: 3px;
}
.seo-pill.pass { background: rgba(52, 211, 153, 0.14); color: var(--em); border: 1px solid rgba(52, 211, 153, 0.35); }
.seo-pill.api { background: rgba(56, 189, 248, 0.14); color: var(--cyan); border: 1px solid rgba(56, 189, 248, 0.35); }
.seo-pill.warn { background: rgba(212, 175, 55, 0.14); color: var(--gold-bright); border: 1px solid rgba(212, 175, 55, 0.35); }

/* SCENE 3: FORGE — 4 SVG RADIAL PROGRESS RING CARDS + LIVE 3x2 PBR PACK GALLERY */
.forge-grid {
  grid-template-columns: 306px minmax(0, 1fr);
  gap: 10px;
  align-items: stretch;
}
.ring-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 7px;
  min-height: 0;
  min-width: 0;
}
.ring-card {
  background: rgba(5, 7, 6, 0.78);
  border: 1px solid var(--hair);
  border-radius: 7px;
  padding: 7px 8px;
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  align-items: center;
  gap: 8px;
  min-width: 0;
  min-height: 0;
}
.ring-svg-wrap {
  position: relative;
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.ring-svg { width: 48px; height: 48px; transform: rotate(-90deg); }
.ring-track { fill: none; stroke: rgba(245, 245, 242, 0.09); stroke-width: 4.5; }
.ring-arc {
  fill: none;
  stroke-width: 4.5;
  stroke-linecap: round;
  stroke-dasharray: 119.38;
  stroke-dashoffset: 119.38;
  transition: stroke-dashoffset 0.7s ease;
}
.ring-pct {
  position: absolute;
  font-family: var(--mono);
  font-size: 9px;
  font-weight: 700;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.ring-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.ring-info span {
  font-family: var(--mono);
  font-size: 8px;
  letter-spacing: 0.11em;
  color: var(--dim);
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ring-info strong {
  font-family: var(--display);
  font-size: 12.6px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--gold-bright);
  line-height: 1.1;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.ring-info em {
  font-family: var(--mono);
  font-style: normal;
  font-size: 8px;
  color: var(--em);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pbr-gallery-panel {
  background: radial-gradient(circle at 50% 25%, rgba(212, 175, 55, 0.08), rgba(5, 7, 6, 0.86) 80%);
  border: 1px solid var(--gold-dim);
  border-radius: 7px;
  padding: 7px 9px;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  gap: 6px;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.gallery-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-family: var(--mono);
  font-size: 8.5px;
  letter-spacing: 0.11em;
  color: var(--gold-bright);
  white-space: nowrap;
}
.t4-badge {
  font-size: 8px;
  font-weight: 700;
  color: var(--em);
  background: rgba(52, 211, 153, 0.14);
  border: 1px solid rgba(52, 211, 153, 0.38);
  padding: 1px 6px;
  border-radius: 3px;
  letter-spacing: 0.08em;
}
.pbr-thumb-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 6px;
  min-height: 0;
  min-width: 0;
}
.site-spark { width: 88px; height: 14px; display: block; flex-shrink: 0; opacity: 0.96; overflow: visible; }
.site-meta-left { display: flex; align-items: center; gap: 8px; }
.pr-card.is-latest {
  border-color: rgba(244, 208, 111, 0.52);
  background: linear-gradient(90deg, rgba(212, 175, 55, 0.11), rgba(16, 24, 21, 0.96) 65%);
  box-shadow: inset 3px 0 0 var(--gold-bright), 0 0 14px rgba(212, 175, 55, 0.10);
}
.latest-pill {
  font-family: var(--mono);
  font-size: 7.8px;
  font-weight: 800;
  letter-spacing: 0.12em;
  background: var(--gold);
  color: #050706;
  padding: 1px 5px;
  border-radius: 3px;
}
.pbr-thumb {
  position: relative;
  background: #050706;
  border: 1px solid rgba(245, 245, 242, 0.1);
  border-radius: 5px;
  overflow: hidden;
  display: grid;
  grid-template-rows: minmax(0, 1fr) 18px;
  min-height: 0;
  min-width: 0;
}
.pbr-thumb.is-active {
  border-color: var(--gold-bright);
  box-shadow: 0 0 14px rgba(244, 208, 111, 0.35);
}
.pbr-thumb.is-active::after {
  content: "LIVE";
  position: absolute;
  top: 3px;
  right: 3px;
  font-family: var(--mono);
  font-size: 7px;
  font-weight: 800;
  letter-spacing: 0.1em;
  background: rgba(5, 7, 6, 0.86);
  color: var(--gold-bright);
  border: 1px solid rgba(244, 208, 111, 0.65);
  padding: 0 4px;
  border-radius: 2px;
}
.pbr-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.pbr-thumb span {
  display: block;
  padding: 0 4px;
  line-height: 18px;
  font-family: var(--mono);
  font-size: 7.8px;
  color: var(--ink-2);
  background: rgba(11, 16, 14, 0.94);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
}

/* SCENE 4: LIVE ANIMATED SOVEREIGN TOPOLOGY CANVAS */
.topology-stage {
  height: 208px;
  border-radius: 8px;
  background: radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.07), rgba(5, 7, 6, 0.94) 76%);
  border: 1px solid rgba(212, 175, 55, 0.22);
  place-items: center;
  overflow: hidden;
  position: relative;
}
#topologyCanvas {
  display: block;
  width: 620px;
  height: 208px;
}

/* SCENE 5: 24H AUTONOMOUS VELOCITY & OPS MATRIX */
.velocity-grid {
  grid-template-columns: minmax(0, 1.38fr) minmax(0, 1fr);
  gap: 10px;
  align-items: stretch;
}
.vel-chart-panel {
  background: rgba(5, 7, 6, 0.8);
  border: 1px solid var(--gold-dim);
  border-radius: 7px;
  padding: 8px 10px;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 6px;
  min-width: 0;
  min-height: 0;
}
.vel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--mono);
  font-size: 8.6px;
  letter-spacing: 0.11em;
  color: var(--gold-bright);
  text-transform: uppercase;
}
.vel-head em { font-style: normal; color: var(--em); font-variant-numeric: tabular-nums; }
.vel-bars {
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: end;
  gap: 5px;
  padding: 4px 2px 0;
  border-bottom: 1px solid var(--hair);
  min-height: 0;
  background-image: linear-gradient(to bottom, rgba(245, 245, 242, 0.045) 1px, transparent 1px);
  background-size: 100% 34px;
}
.vel-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 3px;
  height: 100%;
  min-width: 0;
}
.vel-val {
  font-family: var(--mono);
  font-size: 7.5px;
  color: var(--ink-2);
  font-variant-numeric: tabular-nums;
}
.vel-bar-wrap {
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  min-height: 0;
}
.vel-bar-stack {
  width: 78%;
  min-height: 4px;
  border-radius: 3px 3px 0 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: rgba(52, 211, 153, 0.14);
  box-shadow: 0 0 8px rgba(52, 211, 153, 0.18);
  transition: height 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}
.vel-seg-pr {
  width: 100%;
  background: linear-gradient(180deg, #FFF3C4, #D4AF37);
  min-height: 3px;
}
.vel-seg-ok {
  width: 100%;
  flex: 1;
  background: linear-gradient(180deg, #34D399, #059669);
}
.vel-lbl {
  font-family: var(--mono);
  font-size: 7px;
  color: var(--dim);
  padding-bottom: 2px;
}

/* SCENE 6: SOVEREIGN ECOSYSTEM — ANDROID & META QUEST 3S RELEASE MATRIX */
.eco-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(4, minmax(0, 1fr));
  gap: 6px 8px;
  align-content: stretch;
}
.eco-tile {
  background: rgba(5, 7, 6, 0.8);
  border: 1px solid var(--hair);
  border-left: 2.5px solid var(--gold);
  border-radius: 6px;
  padding: 5px 9px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
  min-height: 0;
}
.eco-tile.cyan { border-left-color: var(--cyan); }
.eco-tile.em { border-left-color: var(--em); }
.eco-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  white-space: nowrap;
}
.eco-name {
  font-family: var(--display);
  font-size: 11.4px;
  font-weight: 700;
  color: var(--ink);
  overflow: hidden;
  text-overflow: ellipsis;
}
.eco-ver {
  font-family: var(--mono);
  font-size: 8.6px;
  font-weight: 700;
  color: var(--gold-bright);
  flex-shrink: 0;
}
.eco-tile.cyan .eco-ver { color: var(--cyan); }
.eco-tile.em .eco-ver { color: var(--em); }
.eco-bot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-family: var(--mono);
  font-size: 8.1px;
  color: var(--ink-2);
  white-space: nowrap;
}
.eco-det { overflow: hidden; text-overflow: ellipsis; color: var(--dim); }
.eco-plat {
  font-size: 7.4px;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 1px 5px;
  border-radius: 3px;
  background: rgba(212, 175, 55, 0.14);
  color: var(--gold-bright);
  border: 1px solid rgba(212, 175, 55, 0.34);
  flex-shrink: 0;
}
.eco-tile.cyan .eco-plat { background: rgba(56, 189, 248, 0.14); color: var(--cyan); border-color: rgba(56, 189, 248, 0.36); }
.eco-tile.em .eco-plat { background: rgba(52, 211, 153, 0.14); color: var(--em); border-color: rgba(52, 211, 153, 0.36); }

/* SCENE 7: GPU DIGITAL ART LAB (ANIMATED QUADRO P1000 SHADERS + LIVE AUDIO-REACTIVE CANVAS) */
.art-grid {
  grid-template-columns: minmax(0, 1.56fr) minmax(0, 1fr);
  gap: 10px;
  align-items: stretch;
}
.art-viewport {
  position: relative;
  height: 208px;
  border-radius: 8px;
  overflow: hidden;
  background: #040605;
  border: 1px solid rgba(212, 175, 55, 0.38);
  box-shadow: inset 0 0 28px rgba(0, 0, 0, 0.72);
}
.art-viewport img,
.art-viewport canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.art-viewport.dither-on::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 4;
  opacity: 0.18;
  background-image: radial-gradient(rgba(244, 208, 111, 0.7) 1px, transparent 1px);
  background-size: 4px 4px;
}
.art-hud-badge {
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 7px;
  z-index: 5;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 5px;
  background: rgba(5, 7, 6, 0.84);
  border: 1px solid rgba(212, 175, 55, 0.32);
  font-family: var(--mono);
  font-size: 8px;
  color: var(--ink-2);
}
.art-hud-badge b { color: var(--gold-bright); letter-spacing: 0.08em; }
.art-hud-badge em { font-style: normal; color: var(--cyan); }
.art-side {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  gap: 6px;
  min-width: 0;
  min-height: 0;
}
.art-meta-card {
  background: rgba(5, 7, 6, 0.82);
  border: 1px solid var(--hair);
  border-left: 2.5px solid var(--gold);
  border-radius: 6px;
  padding: 6px 9px;
  display: grid;
  gap: 2px;
}
.art-meta-card h3 {
  font-family: var(--display);
  font-size: 12px;
  font-weight: 800;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.art-meta-card p {
  font-family: var(--mono);
  font-size: 8px;
  color: var(--em);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.art-mini-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 5px;
  min-height: 0;
}
.art-mini {
  position: relative;
  border-radius: 5px;
  overflow: hidden;
  border: 1px solid var(--hair);
  background: #050706;
}
.art-mini.active { border-color: var(--gold-bright); box-shadow: 0 0 10px rgba(244, 208, 111, 0.35); }
.art-mini img { width: 100%; height: 100%; object-fit: cover; display: block; }
.art-mini span {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  padding: 1px 3px;
  background: rgba(5, 7, 6, 0.86);
  font-family: var(--mono);
  font-size: 6.8px;
  color: var(--ink-2);
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* SCENE 8: SPONSOR COMMERCIAL BREAK STAGE (AD SPACE 3) */
.sponsor-stage {
  position: relative;
  height: 208px;
  border-radius: 8px;
  overflow: hidden;
  background: linear-gradient(135deg, rgba(16, 26, 22, 0.96), rgba(5, 8, 7, 0.98));
  border: 1px solid rgba(212, 175, 55, 0.55);
  padding: 12px 14px;
  grid-template-columns: minmax(0, 1fr) 136px;
  gap: 14px;
  align-items: center;
}
.sponsor-stage.accent-cyan { border-color: rgba(56, 189, 248, 0.65); }
.sponsor-stage.accent-em { border-color: rgba(52, 211, 153, 0.65); }
.sponsor-stage.accent-violet { border-color: rgba(167, 139, 250, 0.65); }
.sponsor-stage.accent-crimson { border-color: rgba(248, 113, 113, 0.65); }
.sp-copy { display: grid; gap: 6px; min-width: 0; }
.sp-top-row { display: flex; align-items: center; gap: 8px; font-family: var(--mono); font-size: 8.5px; }
.sp-tag {
  background: var(--gold);
  color: #050706;
  font-weight: 800;
  letter-spacing: 0.12em;
  padding: 2px 7px;
  border-radius: 3px;
}
.sponsor-stage.accent-cyan .sp-tag { background: var(--cyan); }
.sponsor-stage.accent-em .sp-tag { background: var(--em); }
.sponsor-stage.accent-violet .sp-tag { background: #A78BFA; }
.sponsor-stage.accent-crimson .sp-tag { background: #F87171; color: #FFF; }
.sp-brand { color: var(--gold-bright); font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; }
.sp-head {
  font-family: var(--display);
  font-size: 17px;
  font-weight: 800;
  line-height: 1.12;
  color: var(--ink);
}
.sp-sub { font-size: 11px; color: var(--ink-2); line-height: 1.3; }
.sp-bullets { display: flex; flex-wrap: wrap; gap: 5px; }
.sp-bullets span {
  font-family: var(--mono);
  font-size: 8.2px;
  color: var(--ink);
  background: rgba(245, 245, 242, 0.06);
  border: 1px solid var(--hair);
  padding: 2.5px 7px;
  border-radius: 4px;
}
.sp-cta-row { display: flex; align-items: center; gap: 10px; margin-top: 2px; }
.sp-cta-btn {
  font-family: var(--mono);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.12em;
  padding: 4px 10px;
  border-radius: 4px;
  background: linear-gradient(135deg, #F4D06F, #D4AF37);
  color: #050706;
}
.sp-url { font-family: var(--mono); font-size: 11px; font-weight: 700; color: var(--cyan); }
.sp-qr-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  background: rgba(5, 7, 6, 0.72);
  border: 1px solid rgba(244, 208, 111, 0.35);
  border-radius: 8px;
  padding: 8px;
}
.sp-qr-col img { width: 114px; height: 114px; border-radius: 5px; display: block; background: #F5F5F2; }
.sp-qr-col span { font-family: var(--mono); font-size: 7.8px; color: var(--gold-bright); letter-spacing: 0.12em; }
.sp-timer { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: rgba(245, 245, 242, 0.08); }
.sp-timer i { display: block; height: 100%; width: 100%; background: linear-gradient(90deg, var(--gold-bright), var(--cyan)); transition: width 0.25s linear; }

/* AD SPACE 1: COMPACT SPONSOR DOCK IN RIGHT RAIL */
.corner-ad {
  display: none;
  grid-template-columns: minmax(0, 1fr) 48px;
  align-items: center;
  gap: 8px;
  padding: 7px 9px;
  border-radius: 7px;
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.14), rgba(11, 16, 14, 0.96) 70%);
  border: 1px solid rgba(212, 175, 55, 0.45);
  margin-top: 2px;
}
.corner-ad.show { display: grid; }
.corner-ad.accent-cyan { border-color: rgba(56, 189, 248, 0.5); background: linear-gradient(135deg, rgba(56, 189, 248, 0.14), rgba(11, 16, 14, 0.96) 70%); }
.corner-ad.accent-em { border-color: rgba(52, 211, 153, 0.5); background: linear-gradient(135deg, rgba(52, 211, 153, 0.14), rgba(11, 16, 14, 0.96) 70%); }
.corner-ad.accent-violet { border-color: rgba(167, 139, 250, 0.52); background: linear-gradient(135deg, rgba(167, 139, 250, 0.16), rgba(11, 16, 14, 0.96) 70%); }
.corner-ad-meta { display: flex; align-items: center; gap: 5px; font-family: var(--mono); font-size: 7.5px; letter-spacing: 0.1em; }
.corner-ad-meta b { background: var(--gold); color: #050706; padding: 1px 4px; border-radius: 2px; font-weight: 800; }
.corner-ad.accent-cyan .corner-ad-meta b { background: var(--cyan); }
.corner-ad.accent-em .corner-ad-meta b { background: var(--em); }
.corner-ad.accent-violet .corner-ad-meta b { background: #A78BFA; }
.corner-ad-meta span { color: var(--gold-bright); font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.corner-ad-head { font-size: 10.6px; font-weight: 700; color: var(--ink); line-height: 1.2; margin-top: 2px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.corner-ad-url { font-family: var(--mono); font-size: 8.6px; color: var(--cyan); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.corner-ad img { width: 48px; height: 48px; border-radius: 4px; display: block; background: #F5F5F2; }

/* AD SPACE 2: SPONSORED LOWER-THIRD L-BAR BANNER */
.ad-banner {
  position: fixed;
  bottom: 50px;
  left: 50%;
  transform: translateX(-50%) translateY(20px);
  z-index: 48;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 56px;
  align-items: center;
  gap: 12px;
  width: 760px;
  padding: 10px 14px 12px;
  border-radius: 9px;
  background: linear-gradient(135deg, rgba(16, 25, 21, 0.98), rgba(6, 10, 8, 0.98));
  border: 1px solid var(--gold);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.85), 0 0 26px rgba(212, 175, 55, 0.28);
  opacity: 0;
  pointer-events: none;
  overflow: hidden;
  transition: opacity 0.32s cubic-bezier(0.16, 1, 0.3, 1), transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
}
.ad-banner.show { opacity: 1; transform: translateX(-50%) translateY(0); }
.ad-banner.accent-cyan { border-color: var(--cyan); }
.ad-banner.accent-em { border-color: var(--em); }
.ad-banner.accent-violet { border-color: #A78BFA; }
.ad-banner-top { display: flex; align-items: center; gap: 8px; font-family: var(--mono); font-size: 8.5px; }
.ad-banner-top b { background: var(--gold); color: #050706; padding: 1.5px 6px; border-radius: 3px; font-weight: 800; letter-spacing: 0.12em; }
.ad-banner-top strong { color: var(--gold-bright); letter-spacing: 0.09em; text-transform: uppercase; }
.ad-banner-top em { font-style: normal; color: var(--cyan); margin-left: auto; }
.ad-banner-head { font-family: var(--display); font-size: 14px; font-weight: 800; color: var(--ink); margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ad-banner-sub { font-size: 11px; color: var(--ink-2); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ad-banner img { width: 56px; height: 56px; border-radius: 5px; background: #F5F5F2; display: block; }

/* FULL-CANVAS CINEMA GPU DIGITAL ART TAKEOVER */
.cinema-art {
  position: fixed;
  inset: 0;
  z-index: 55;
  background: #040605;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}
.cinema-art.show { opacity: 1; }
.cinema-art img, .cinema-art canvas { position: absolute; inset: 0; width: 1280px; height: 720px; object-fit: cover; }
.cinema-top {
  position: absolute;
  top: 18px;
  left: 22px;
  right: 22px;
  z-index: 3;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.cinema-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 6px;
  background: rgba(5, 7, 6, 0.78);
  border: 1px solid rgba(212, 175, 55, 0.48);
  font-family: var(--mono);
  font-size: 10px;
  color: var(--ink);
  letter-spacing: 0.1em;
}
.cinema-pill b { color: var(--gold-bright); }
.cinema-foot {
  position: absolute;
  left: 22px;
  right: 22px;
  bottom: 18px;
  z-index: 3;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 10px 16px;
  border-radius: 9px;
  background: rgba(5, 7, 6, 0.82);
  border: 1px solid rgba(212, 175, 55, 0.42);
}
.cinema-foot h2 { font-family: var(--display); font-size: 16px; font-weight: 800; color: var(--ink); }
.cinema-foot p { font-family: var(--mono); font-size: 9.5px; color: var(--em); margin-top: 2px; }
.cinema-foot-right { text-align: right; font-family: var(--mono); font-size: 10px; color: var(--ink-2); }
.cinema-foot-right b { color: var(--gold-bright); display: block; font-size: 11px; }

/* FULL-SCREEN COMMERCIAL BREAK TAKEOVER OVERLAY */
.ad-break-fs {
  position: fixed;
  inset: 0;
  z-index: 65;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 25% 20%, rgba(212, 175, 55, 0.18), rgba(5, 7, 6, 0.97) 68%);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.38s cubic-bezier(0.16, 1, 0.3, 1);
}
.ad-break-fs.show { opacity: 1; }
.ad-fs-card {
  position: relative;
  width: 980px;
  padding: 36px 42px 40px;
  border-radius: 16px;
  background: linear-gradient(150deg, rgba(16, 26, 22, 0.98), rgba(6, 10, 8, 0.99));
  border: 1.5px solid var(--gold);
  box-shadow: 0 28px 80px rgba(0, 0, 0, 0.85), 0 0 60px rgba(212, 175, 55, 0.22);
  display: grid;
  grid-template-columns: minmax(0, 1fr) 240px;
  gap: 32px;
  align-items: center;
  overflow: hidden;
}
.ad-fs-card.accent-cyan { border-color: var(--cyan); }
.ad-fs-card.accent-em { border-color: var(--em); }
.ad-fs-card.accent-violet { border-color: #A78BFA; }
.ad-fs-head { font-family: var(--display); font-size: 34px; font-weight: 800; line-height: 1.08; color: var(--ink); margin: 10px 0 12px; }
.ad-fs-sub { font-size: 15px; color: var(--ink-2); line-height: 1.45; margin-bottom: 16px; }
.ad-fs-bullets { display: grid; gap: 7px; margin-bottom: 18px; }
.ad-fs-bullets div { font-family: var(--mono); font-size: 12px; color: var(--em); }
.ad-fs-qr {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 16px;
  border-radius: 12px;
  background: rgba(5, 7, 6, 0.8);
  border: 1px solid rgba(244, 208, 111, 0.42);
}
.ad-fs-qr img { width: 196px; height: 196px; border-radius: 8px; background: #F5F5F2; display: block; }
.ad-fs-qr span { font-family: var(--mono); font-size: 10px; font-weight: 700; color: var(--gold-bright); letter-spacing: 0.14em; }

.host-deck.talk-announcer { border-color: rgba(244, 208, 111, 0.92); box-shadow: inset 0 0 36px rgba(212, 175, 55, 0.20), 0 0 26px rgba(212, 175, 55, 0.25); }
.vel-legend {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--mono);
  font-size: 8px;
  color: var(--dim);
}
.vel-legend b { color: var(--ink-2); font-weight: 600; }
.vel-cards {
  display: grid;
  grid-template-rows: repeat(3, minmax(0, 1fr));
  gap: 6px;
  min-height: 0;
  min-width: 0;
}
.vel-card {
  background: rgba(5, 7, 6, 0.8);
  border: 1px solid var(--hair);
  border-left: 2.5px solid var(--gold);
  border-radius: 6px;
  padding: 6px 9px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
}
.vel-card.em { border-left-color: var(--em); }
.vel-card.cyan { border-left-color: var(--cyan); }
.vel-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--mono);
  font-size: 8px;
  letter-spacing: 0.1em;
  color: var(--dim);
  text-transform: uppercase;
}
.vel-card-top b { color: var(--gold-bright); font-variant-numeric: tabular-nums; }
.vel-card.em .vel-card-top b { color: var(--em); }
.vel-card.cyan .vel-card-top b { color: var(--cyan); }
.vel-card-main {
  font-family: var(--display);
  font-size: 13px;
  font-weight: 800;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.vel-card-sub {
  font-family: var(--mono);
  font-size: 8.3px;
  color: var(--ink-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* LIVE EXECUTION LOG STREAM */
.stream-panel {
  padding: 10px 14px;
  gap: 7px;
}
.stream-log {
  display: grid;
  gap: 5px;
  align-content: start;
}
.log-row {
  display: grid;
  grid-template-columns: 78px 56px minmax(0, 1fr) 36px 56px;
  align-items: center;
  gap: 7px;
  padding: 5.5px 9px;
  border-radius: 6px;
  background: var(--surf2);
  border-left: 2.5px solid var(--em);
  font-family: var(--mono);
  font-size: 9.8px;
  white-space: nowrap;
}
.log-row.is-pr { border-left-color: var(--gold); }
.log-row.is-gpu { border-left-color: var(--cyan); }
.log-row.is-running {
  border-left-color: var(--gold-bright);
  background: linear-gradient(90deg, rgba(212, 175, 55, 0.13), var(--surf2) 60%);
}
.log-track { font-weight: 700; color: var(--ink); overflow: hidden; text-overflow: ellipsis; }
.log-eng { color: var(--gold); font-size: 8.4px; text-transform: uppercase; overflow: hidden; text-overflow: ellipsis; }
.log-msg { color: var(--ink-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.log-age { text-align: right; font-size: 8.3px; color: var(--dim); font-variant-numeric: tabular-nums; }
.log-st { text-align: right; font-size: 8.6px; font-weight: 700; color: var(--em); }
.log-row.is-pr .log-st, .log-row.is-running .log-st { color: var(--gold-bright); }

/* RIGHT RAIL: SHIPPED PRS + LIVE PROPERTIES */
.right-col {
  display: grid;
  grid-template-rows: minmax(0, 1fr) 224px;
  gap: 12px;
  min-height: 0;
  min-width: 0;
}
.pr-cards {
  display: grid;
  gap: 6px;
  align-content: start;
}
.pr-card {
  background: var(--surf2);
  border: 1px solid rgba(212, 175, 55, 0.22);
  border-radius: 7px;
  padding: 7px 10px;
  display: grid;
  gap: 2px;
  min-width: 0;
}
.pr-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--mono);
  font-size: 10px;
}
.pr-repo {
  font-weight: 700;
  color: var(--ink);
  font-size: 11.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pr-url {
  font-family: var(--mono);
  font-size: 10px;
  color: var(--cyan);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.props-list {
  display: grid;
  gap: 3px;
}
.prop-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  background: var(--surf2);
  padding: 3.3px 8px;
  border-radius: 5px;
  font-family: var(--mono);
  font-size: 9.2px;
  white-space: nowrap;
}
.prop-row b { color: var(--ink); font-weight: 600; overflow: hidden; text-overflow: ellipsis; }
.prop-row span { color: var(--em); font-size: 8.6px; letter-spacing: 0.04em; flex-shrink: 0; font-variant-numeric: tabular-nums; }

/* BOTTOM SEAMLESS MARQUEE TICKER */
.ticker-bar {
  background: var(--surf);
  border: 1px solid var(--hair);
  border-radius: 6px;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: 0 12px;
  gap: 12px;
}
.ticker-badge {
  font-family: var(--mono);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #050706;
  background: var(--gold);
  padding: 3px 8px;
  border-radius: 3px;
  flex-shrink: 0;
}
.marquee-viewport {
  flex: 1;
  overflow: hidden;
  position: relative;
  mask-image: linear-gradient(90deg, transparent, #000 3%, #000 97%, transparent);
}
.marquee-track {
  display: inline-flex;
  white-space: nowrap;
  font-family: var(--mono);
  font-size: 11px;
  color: var(--ink-2);
  animation: scrollTicker 38s linear infinite;
}
.marquee-track span { padding-right: 48px; }
@keyframes scrollTicker { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

/* BREAKING SHIP / BROADCAST LOWER-THIRD CHYRON V2 */
.ship-toast {
  position: fixed;
  bottom: 52px;
  left: 50%;
  transform: translateX(-50%) translateY(16px);
  z-index: 45;
  display: flex;
  align-items: center;
  gap: 10px;
  background: linear-gradient(135deg, rgba(14, 22, 19, 0.98), rgba(7, 11, 9, 0.98));
  border: 1px solid var(--gold);
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.84), 0 0 24px rgba(212, 175, 55, 0.30);
  border-radius: 8px;
  padding: 9px 16px 11px;
  opacity: 0;
  pointer-events: none;
  overflow: hidden;
  transition: opacity 0.32s cubic-bezier(0.16, 1, 0.3, 1), transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
  white-space: nowrap;
  max-width: 860px;
}
.ship-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
.ship-toast.style-cyan { border-color: var(--cyan); box-shadow: 0 12px 34px rgba(0,0,0,0.78), 0 0 22px rgba(56,189,248,0.28); }
.ship-toast.style-em { border-color: var(--em); box-shadow: 0 12px 34px rgba(0,0,0,0.78), 0 0 22px rgba(52,211,153,0.28); }
.ship-toast.style-crimson { border-color: #F87171; box-shadow: 0 12px 34px rgba(0,0,0,0.78), 0 0 22px rgba(239,68,68,0.34); }
.ship-toast b { font-family: var(--mono); font-size: 9.5px; font-weight: 700; letter-spacing: 0.14em; background: var(--gold); color: #050706; padding: 2.5px 8px; border-radius: 3px; flex-shrink: 0; }
.ship-toast.style-cyan b { background: var(--cyan); }
.ship-toast.style-em b { background: var(--em); }
.ship-toast.style-crimson b { background: #EF4444; color: #FFF5F5; }
.ship-toast strong { font-family: var(--display); font-size: 13px; color: var(--ink); overflow: hidden; text-overflow: ellipsis; }
.ship-toast span { font-family: var(--mono); font-size: 10.5px; color: var(--cyan); overflow: hidden; text-overflow: ellipsis; }
.ship-toast.style-cyan span { color: var(--gold-bright); }
.ship-toast.style-em span { color: var(--em); }
.ship-toast.style-crimson span { color: #FECACA; }
.toast-bar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2.5px;
  background: rgba(245, 245, 242, 0.10);
}
.toast-bar i {
  display: block;
  height: 100%;
  width: 100%;
  background: linear-gradient(90deg, var(--gold-bright), var(--em));
  transition: width 0.25s linear;
}
.ship-toast.style-cyan .toast-bar i { background: linear-gradient(90deg, var(--cyan), var(--gold-bright)); }
.ship-toast.style-em .toast-bar i { background: linear-gradient(90deg, var(--em), var(--cyan)); }
.ship-toast.style-crimson .toast-bar i { background: linear-gradient(90deg, #F87171, var(--gold-bright)); }
</style>
</head>
<body>
<canvas id="ambientCanvas" width="1280" height="720"></canvas>
<div class="ship-toast" id="shipToast"><b id="toastBadge">BREAKING SHIP</b><strong id="toastTitle"></strong><span id="toastDetail"></span><div class="toast-bar"><i id="toastBar"></i></div></div>

<!-- AD SPACE 2: SPONSORED LOWER-THIRD L-BAR BANNER -->
<div class="ad-banner" id="adBannerBar">
  <div style="min-width:0">
    <div class="ad-banner-top"><b id="abTag">SPONSORED</b><strong id="abBrand">ZOTH STUDIO</strong><em id="abUrl">zoth.nullai.tech</em></div>
    <div class="ad-banner-head" id="abHead"></div>
    <div class="ad-banner-sub" id="abSub"></div>
  </div>
  <img id="abQr" src="" alt="Sponsor QR Code">
  <div class="toast-bar"><i id="abBar"></i></div>
</div>

<!-- FULL-CANVAS CINEMA GPU DIGITAL ART TAKEOVER -->
<div class="cinema-art" id="cinemaArtOverlay">
  <img id="cinemaArtImg" src="" alt="GPU Digital Art Cinema">
  <canvas id="cinemaArtCanvas" width="1280" height="720" style="display:none"></canvas>
  <div class="cinema-top">
    <span class="cinema-pill"><b style="color:var(--red)">● ON AIR</b> GPU DIGITAL ART LAB · NEAL FRAZIER TECH × NULLAI</span>
    <span class="cinema-pill" id="cinemaGpuPill">NVIDIA QUADRO P1000 · OPENGL 4.6</span>
  </div>
  <div class="cinema-foot">
    <div>
      <h2 id="cinemaArtTitle">Obsidian Gold Cathedral</h2>
      <p id="cinemaArtSub">Raymarched 3D SDF Vault · Volumetric God-Rays</p>
    </div>
    <div class="cinema-foot-right">
      <b id="cinemaTrackTxt">Studio Radio</b>
      <span id="cinemaSponsorTxt">zoth.nullai.tech · 100% Open Access</span>
    </div>
  </div>
</div>

<!-- FULL-SCREEN COMMERCIAL BREAK TAKEOVER -->
<div class="ad-break-fs" id="adBreakOverlay">
  <div class="ad-fs-card" id="adFsCard">
    <div>
      <div class="sp-top-row"><span class="sp-tag" id="adFsTag">SPONSORED SPOT</span><span class="sp-brand" id="adFsBrand">ZOTH STUDIO</span><span style="color:var(--dim);margin-left:auto" id="adFsTimerTxt">AD BREAK</span></div>
      <div class="ad-fs-head" id="adFsHead"></div>
      <div class="ad-fs-sub" id="adFsSub"></div>
      <div class="ad-fs-bullets" id="adFsBullets"></div>
      <div class="sp-cta-row"><span class="sp-cta-btn" id="adFsCta">SCAN NOW</span><span class="sp-url" id="adFsUrl"></span></div>
    </div>
    <div class="ad-fs-qr">
      <img id="adFsQr" src="" alt="Commercial QR Code">
      <span>SCAN WITH PHONE</span>
    </div>
    <div class="sp-timer"><i id="adFsBar"></i></div>
  </div>
</div>
<div class="stage">
  <header class="topbar">
    <div class="brand-cluster">
      <span class="on-air"><i></i>ON AIR</span>
      <div class="wordmark">
        <h1>NEAL FRAZIER TECH <span>×</span> NULLAI</h1>
        <span class="sub">ZothOS v3.4 · 24/7 Ops</span>
      </div>
    </div>
    <div class="telemetry-strip">
      <div class="spark-group">
        <div class="spark-meta">EPYC LOAD<b id="cpuVal">--</b></div>
        <canvas id="cpuSpark" width="136" height="48"></canvas>
      </div>
      <div class="spark-group">
        <div class="spark-meta">RAM<b id="ramVal">-- / --G</b></div>
        <div class="spark-meta" style="border-left:1px solid var(--hair);padding-left:9px">NVME<b id="diskVal" style="color:var(--gold-bright)">--%</b></div>
      </div>
      <div class="clock-box">
        <strong id="clockTime">--:--:-- ET</strong>
        <span id="clockDate">SYNCING</span>
      </div>
    </div>
  </header>

  <div class="horizon-seam"></div>

  <main class="body-grid">
    <!-- LEFT RAIL: AUTONOMOUS AGENT FLEET (100% LIVE FROM SQLITE) -->
    <aside class="panel">
      <div class="eyebrow"><span>01 · Autonomous Fleet</span><span><em id="fleetBadge">12 TRACKS</em><span class="fleet-page-pill" id="fleetPage">1/2</span></span></div>
      <div class="fleet-list" id="fleetList">
        <div class="rack-item"><i class="led"></i><div><div class="rack-name">Syncing Fleet Ledger...</div><div class="rack-sub">Connecting SQLite Telemetry</div></div><span class="chip em">SYNC</span></div>
      </div>
      <div class="vps-foot">
        <div class="stat-mini"><span>HOST UPTIME</span><b id="uptimeVal">--</b></div>
        <div class="stat-mini"><span>TOTAL RUNS</span><b id="totalRunsVal" style="color:var(--gold-bright)">--</b></div>
      </div>
    </aside>

    <!-- CENTER STAGE: 5-SCENE WAR ROOM + HOLOGRAPHIC CO-HOST & SPECTRUM DECK + EXECUTION STREAM -->
    <section class="center-col">
      <div class="panel hero-panel">
        <div class="scene-countdown"><i id="sceneCountdownBar"></i></div>
        <div class="hero-aurora"></div>
        <span class="reticle r-tl"></span><span class="reticle r-tr"></span><span class="reticle r-bl"></span><span class="reticle r-br"></span>
        <div class="eyebrow">
          <div class="scene-tabs">
            <span class="scene-tab active" id="tabBridge">01 BRIDGE</span>
            <span class="scene-tab" id="tabEmpire">02 EMPIRE</span>
            <span class="scene-tab" id="tabForge">03 FORGE</span>
            <span class="scene-tab" id="tabTopology">04 TOPO</span>
            <span class="scene-tab" id="tabVelocity">05 VEL</span>
            <span class="scene-tab" id="tabEcosystem">06 APPS</span>
            <span class="scene-tab" id="tabArt">07 ART</span>
            <span class="scene-tab" id="tabSponsor">08 AD</span>
            <span class="rundown-pill" id="rundownPill">CUE 1/6</span>
          </div>
          <em id="stageContextBadge">TESLA T4 · 15GB</em>
        </div>

        <!-- SCENE 1: COMMAND BRIDGE (DUAL-DEPTH BRAILLE ASTROLABE + FRESNEL DUAL-LIGHT PBR SPHERE) -->
        <div class="scene-pane hero-split active" id="sceneBridge">
          <div class="braille-stage">
            <pre id="brailleBack" class="braille-layer"></pre>
            <pre id="brailleFront" class="braille-layer"></pre>
            <div class="braille-caption"><span>U+2800 ASTROLABE</span><b>30 FPS</b></div>
          </div>
          <div class="pbr-showcase">
            <div class="pbr-head">
              <h2 id="gpuMatTitle">Loading PBR...</h2>
              <div class="pbr-head-right">
                <span class="pbr-meta-tag" id="gpuMetaTag">QUEST 3S · 1024²</span>
                <span class="mat-badge" id="gpuMatIdx">1/6</span>
              </div>
            </div>
            <div class="pbr-visuals">
              <div class="sphere-wrap">
                <canvas id="pbrSphere" width="216" height="216"></canvas>
                <span class="sphere-tag">NORMAL-MAP PBR</span>
              </div>
              <div class="swatch-col">
                <div class="swatch-row">
                  <div class="swatch"><img id="imgAlbedo" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="Albedo"><span>ALBEDO</span></div>
                  <div class="swatch"><img id="imgNormal" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="Normal"><span>NORMAL</span></div>
                  <div class="swatch"><img id="imgRough" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="Roughness"><span>ROUGH</span></div>
                </div>
                <div class="gpu-specs">
                  <span>CUDA: <b>PyTorch</b></span>
                  <span>IDLE: <b>$0.00 Auto-Stop</b></span>
                </div>
              </div>
            </div>
            <div class="progress-strip">
              <div class="progress-top"><span>README v3 OVERHAUL FACTORY</span><b id="qPct">-- / -- REPOS</b></div>
              <div class="bar-track"><div class="bar-fill" id="qFill" style="width:4%"></div></div>
            </div>
          </div>
        </div>

        <!-- SCENE 2: LIVE 8-ENDPOINT EMPIRE TELEMETRY WALL -->
        <div class="scene-pane empire-grid" id="sceneEmpire"></div>

        <!-- SCENE 3: FORGE — 4 SVG RADIAL PROGRESS RINGS + 3x2 PBR PACK GALLERY -->
        <div class="scene-pane forge-grid" id="sceneForge">
          <div class="ring-cards">
            <div class="ring-card">
              <div class="ring-svg-wrap">
                <svg class="ring-svg" viewBox="0 0 48 48"><circle class="ring-track" cx="24" cy="24" r="19"/><circle class="ring-arc" id="ringReadme" cx="24" cy="24" r="19" stroke="#F4D06F"/></svg>
                <span class="ring-pct" id="pctReadme">--%</span>
              </div>
              <div class="ring-info"><span>README v3</span><strong id="fReadme">--/--</strong><em>Autonomous PRs</em></div>
            </div>
            <div class="ring-card">
              <div class="ring-svg-wrap">
                <svg class="ring-svg" viewBox="0 0 48 48"><circle class="ring-track" cx="24" cy="24" r="19"/><circle class="ring-arc" id="ringQa" cx="24" cy="24" r="19" stroke="#34D399"/></svg>
                <span class="ring-pct" id="pctQa">--%</span>
              </div>
              <div class="ring-info"><span>Studio QA</span><strong id="fQa">--/--</strong><em>Unit Test PRs</em></div>
            </div>
            <div class="ring-card">
              <div class="ring-svg-wrap">
                <svg class="ring-svg" viewBox="0 0 48 48"><circle class="ring-track" cx="24" cy="24" r="19"/><circle class="ring-arc" id="ringAudits" cx="24" cy="24" r="19" stroke="#38BDF8"/></svg>
                <span class="ring-pct" id="pctAudits">--%</span>
              </div>
              <div class="ring-info"><span>PR Auditor</span><strong id="fAudits" style="color:var(--cyan)">--</strong><em id="fAuditsSub">Auto-Merged</em></div>
            </div>
            <div class="ring-card">
              <div class="ring-svg-wrap">
                <svg class="ring-svg" viewBox="0 0 48 48"><circle class="ring-track" cx="24" cy="24" r="19"/><circle class="ring-arc" id="ringTracks" cx="24" cy="24" r="19" stroke="#D4AF37" style="stroke-dashoffset:0"/></svg>
                <span class="ring-pct" id="pctTracks">100%</span>
              </div>
              <div class="ring-info"><span>Audio Deck</span><strong id="fTracks" style="color:var(--em)">-- TRK</strong><em>-15 LUFS · Live</em></div>
            </div>
          </div>
          <div class="pbr-gallery-panel">
            <div class="gallery-head">
              <span id="galleryTitle">QUEST 3S · UNIQUE PBR PACKS</span>
              <span class="t4-badge" id="galleryRunsBadge">TESLA T4 · $0.00 IDLE</span>
            </div>
            <div class="pbr-thumb-grid" id="pbrGallery"></div>
          </div>
        </div>

        <!-- SCENE 4: LIVE ANIMATED SOVEREIGN ARCHITECTURE TOPOLOGY CANVAS -->
        <div class="scene-pane topology-stage" id="sceneTopology">
          <canvas id="topologyCanvas" width="1240" height="416"></canvas>
        </div>

        <!-- SCENE 5: 24H AUTONOMOUS VELOCITY & OPS MATRIX -->
        <div class="scene-pane velocity-grid" id="sceneVelocity">
          <div class="vel-chart-panel">
            <div class="vel-head">
              <span>24H AUTONOMOUS RUN VELOCITY (2H BINS)</span>
              <em id="vel24hBadge">-- RUNS / 24H</em>
            </div>
            <div class="vel-bars" id="velBars"></div>
            <div class="vel-legend">
              <span>GOLD CAP = PR SHIPPED · EMERALD = VERIFIED RUNS</span>
              <b id="velPeakLabel">PEAK --/2H</b>
            </div>
          </div>
          <div class="vel-cards">
            <div class="vel-card em">
              <div class="vel-card-top"><span>CI AUTO-HEALER</span><b id="velCiBadge">0 FAILING</b></div>
              <div class="vel-card-main" id="velCiMain">371 Repos · 66 CI</div>
              <div class="vel-card-sub" id="velCiSub">Continuous workflow monitoring</div>
            </div>
            <div class="vel-card">
              <div class="vel-card-top"><span>PR AUTO-AUDITOR</span><b id="velAuditBadge">-- AUDITED</b></div>
              <div class="vel-card-main" id="velAuditMain">-- Merged · -- Held</div>
              <div class="vel-card-sub" id="velAuditSub">Latest audit verdict syncing...</div>
            </div>
            <div class="vel-card cyan">
              <div class="vel-card-top"><span>SOVEREIGN FLEET OUTPUT</span><b id="velFleetBadge">12 TRACKS</b></div>
              <div class="vel-card-main" id="velFleetMain">-- PBR Packs · 440 CLIs</div>
              <div class="vel-card-sub" id="velFleetSub">Zero-idle T4 CUDA · Debian 13 ISO</div>
            </div>
          </div>
        </div>

        <!-- SCENE 6: SOVEREIGN ECOSYSTEM — ANDROID & META QUEST 3S RELEASE MATRIX -->
        <div class="scene-pane eco-grid" id="sceneEcosystem"></div>

        <!-- SCENE 7: GPU DIGITAL ART LAB (QUADRO P1000 SHADERS + LIVE AUDIO-REACTIVE PROCEDURAL ART) -->
        <div class="scene-pane art-grid" id="sceneArt">
          <div class="art-viewport" id="artViewport">
            <img id="artStageImg" src="" alt="GPU Forged Digital Art">
            <canvas id="artStageCanvas" width="760" height="416" style="display:none"></canvas>
            <div class="art-hud-badge">
              <b id="artModeBadge">GPU RAYMARCH · QUADRO P1000</b>
              <em id="artIdxBadge">1/6</em>
            </div>
          </div>
          <div class="art-side">
            <div class="art-meta-card">
              <h3 id="artTitle">Obsidian Gold Cathedral</h3>
              <p id="artSubtitle">Raymarched 3D SDF Vault · OpenGL 4.6</p>
            </div>
            <div class="art-mini-grid" id="artMiniGrid"></div>
          </div>
        </div>

        <!-- SCENE 8: SPONSOR COMMERCIAL BREAK STAGE (AD SPACE 3) -->
        <div class="scene-pane sponsor-stage" id="sceneSponsor">
          <div class="sp-copy">
            <div class="sp-top-row"><span class="sp-tag" id="spTag">SPONSORED</span><span class="sp-brand" id="spBrand">ZOTH STUDIO</span></div>
            <div class="sp-head" id="spHead">86+ Free In-Browser Dev, AI &amp; Security Tools</div>
            <div class="sp-sub" id="spSub">Zero paywalls, zero logins — client-side utilities engineered to ship fast.</div>
            <div class="sp-bullets" id="spBullets"></div>
            <div class="sp-cta-row"><span class="sp-cta-btn" id="spCta">LAUNCH FREE TOOLS</span><span class="sp-url" id="spUrl">zoth.nullai.tech</span></div>
          </div>
          <div class="sp-qr-col">
            <img id="spQr" src="/api/qr.svg?text=https%3A%2F%2Fzoth.nullai.tech" alt="Sponsor QR Code">
            <span>SCAN WITH PHONE</span>
          </div>
          <div class="sp-timer"><i id="spBar"></i></div>
        </div>
      </div>

      <!-- LIVE HOLOGRAPHIC CO-HOST & 20-BAR SPECTRUM STUDIO DECK -->
      <div class="host-deck" id="hostDeck">
        <div class="host-badges">
          <div class="host-pill" id="pillIncog">
            <span class="h-left"><canvas class="host-avatar" id="avatarIncog" width="64" height="64"></canvas>1NC0GN30</span>
            <span class="vu-mini" id="vuIncog"><span></span><span></span><span></span><span></span></span>
          </div>
          <div class="host-pill" id="pillGhost">
            <span class="h-left"><canvas class="host-avatar" id="avatarGhost" width="64" height="64"></canvas>GHOSTBYTE</span>
            <span class="vu-mini" id="vuGhost"><span></span><span></span><span></span><span></span></span>
          </div>
        </div>
        <div class="caption-box">
          <div class="caption-meta"><b id="capSpeaker">1NC0GN30 × GHOSTBYTE</b><span id="capRole">LIVE CO-HOSTS · STUDIO MIC</span></div>
          <div class="caption-text" id="capText">Syncing live studio audio feed and sovereign VPS telemetry...</div>
        </div>
        <div class="music-pill">
          <div class="music-top">
            <span class="music-label"><i></i>STUDIO</span>
            <span class="music-sub" id="musicSub">Syncing · -- BPM</span>
          </div>
          <div class="music-title-row">
            <span class="vinyl-disc" aria-hidden="true"></span>
            <div class="music-title" id="musicTitle">Studio Radio</div>
            <span class="track-idx" id="trackIdx">01/12</span>
          </div>
          <canvas id="musicSpectrum" width="384" height="44"></canvas>
          <div class="music-bar"><div id="musicFill"></div></div>
        </div>
      </div>

      <div class="panel stream-panel">
        <div class="eyebrow"><span>03 · Live Autonomous Execution Stream</span><em>github.com/NullAITech · 1nc0gn30</em></div>
        <div class="stream-log" id="streamLog"></div>
      </div>
    </section>

    <!-- RIGHT RAIL: SHIPPED PRS + SOVEREIGN PROPERTIES -->
    <aside class="right-col">
      <div class="panel">
        <div class="eyebrow"><span>04 · Shipped PRs</span><em id="prBadge">-- SHIPPED</em></div>
        <div class="pr-cards" id="prCards"></div>
        <div class="corner-ad" id="cornerAdDock">
          <div style="min-width:0">
            <div class="corner-ad-meta"><b id="caTag">SPONSOR</b><span id="caBrand">Zoth Studio</span></div>
            <div class="corner-ad-head" id="caHead"></div>
            <div class="corner-ad-url" id="caUrl"></div>
          </div>
          <img id="caQr" src="" alt="Sponsor QR Code">
        </div>
      </div>
      <div class="panel">
        <div class="eyebrow"><span>05 · Sovereign Stack</span><em id="stackBadge" style="color:var(--em)">SYNCING</em></div>
        <div class="props-list" id="propsList"></div>
      </div>
    </aside>
  </main>

  <footer class="ticker-bar">
    <span class="ticker-badge">SHIP LOG</span>
    <div class="marquee-viewport">
      <div class="marquee-track" id="marqueeTrack">
        <span>Sovereign VPS 24/7 Autonomous Engineering · AGY CLI + Hermes Core + Google Colab Tesla T4 GPU · 100% Open-Source Tools at zoth.nullai.tech &amp; nullai.tech</span>
        <span>Sovereign VPS 24/7 Autonomous Engineering · AGY CLI + Hermes Core + Google Colab Tesla T4 GPU · 100% Open-Source Tools at zoth.nullai.tech &amp; nullai.tech</span>
      </div>
    </div>
  </footer>
</div>

<script>
// Shared live state fed strictly from /api/telemetry and /api/audio
window._sceneMode = 'auto';
window._activeScene = 'bridge';
window._gpuMatIdx = 0;
window._gpuMaterials = [];
window._audioState = {
  bpm: 84,
  speaking: false,
  speaker: null,
  level: 0,
  trackTotal: 12,
  trackProgress: 0.1
};
window._topoState = {
  load1: 0.15,
  memUsedGb: 0,
  memTotalGb: 0,
  uptime: '--',
  gpuCount: 0,
  prTotal: 0,
  qDone: 0,
  qTotal: 76,
  siteOk: 0,
  siteTotal: 8,
  avgMs: 0,
  trackTotal: 12,
  laptopSub: 'ZothOS Lab · 309G Free'
};
const siteLatencyHistory = Object.create(null);

// 0. Full-Bleed Ambient Cinema Constellation + Speaker-Reactive Stage Wash (20fps)
(function initAmbientCinema() {
  const cv = document.getElementById('ambientCanvas');
  const ctx = cv.getContext('2d');
  const W = 1280, H = 720;
  const pts = Array.from({ length: 34 }, (_, i) => ({
    x: (i * 197.3) % W,
    y: (i * 113.7) % H,
    vx: ((i % 2 === 0 ? 1 : -1) * (0.14 + (i % 5) * 0.04)),
    vy: ((i % 3 === 0 ? -1 : 1) * (0.09 + (i % 4) * 0.03)),
    r: 1 + (i % 3) * 0.45,
    gold: i % 2 === 0
  }));
  let last = 0;
  let washGold = 0, washCyan = 0;

  function tick(now) {
    requestAnimationFrame(tick);
    if (now - last < 110) return;
    last = now;
    ctx.clearRect(0, 0, W, H);

    const au = window._audioState;
    const tgtG = (au.speaking && au.speaker === '1nc0gn30') ? (0.12 + (au.level || 0.4) * 0.09) : 0.035;
    const tgtC = (au.speaking && au.speaker === 'ghostbyte') ? (0.12 + (au.level || 0.4) * 0.09) : 0.025;
    washGold += (tgtG - washGold) * 0.08;
    washCyan += (tgtC - washCyan) * 0.08;

    // Speaker-reactive cinematic stage wash along top & bottom edges
    const gTop = ctx.createRadialGradient(W * 0.5, 0, 20, W * 0.5, 0, 560);
    gTop.addColorStop(0, 'rgba(212, 175, 55, ' + washGold.toFixed(3) + ')');
    gTop.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gTop;
    ctx.fillRect(0, 0, W, 380);

    const gBot = ctx.createRadialGradient(W * 0.5, H, 20, W * 0.5, H, 520);
    gBot.addColorStop(0, 'rgba(56, 189, 248, ' + washCyan.toFixed(3) + ')');
    gBot.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gBot;
    ctx.fillRect(0, H - 360, W, 360);

    // Slow drifting constellation particles & subtle micro-links
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x = (p.x + p.vx + W) % W;
      p.y = (p.y + p.vy + H) % H;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold ? 'rgba(244, 208, 111, 0.24)' : 'rgba(52, 211, 153, 0.20)';
      ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 14500) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = 'rgba(212, 175, 55, ' + ((1 - d2 / 14500) * 0.055).toFixed(3) + ')';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }
  requestAnimationFrame(tick);
})();

// 1. Live 30fps Dual-Layer Depth-Tinted Unicode U+2800 3D Astrolabe (Scene 1)
(function initBrailleCore() {
  const preBack = document.getElementById('brailleBack');
  const preFront = document.getElementById('brailleFront');
  const COLS = 34, ROWS = 16;
  const PW = COLS * 2, PH = ROWS * 4;
  const DOT_BITS = [[0x01, 0x08], [0x02, 0x10], [0x04, 0x20], [0x40, 0x80]];
  let t = 0;
  let lastFrame = 0;

  function plot(buf, px, py) {
    if (px >= 0 && px < PW && py >= 0 && py < PH) {
      buf[(py >> 2) * COLS + (px >> 1)] |= DOT_BITS[py & 3][px & 1];
    }
  }

  function bufToBraille(buf) {
    let out = '';
    for (let y = 0; y < ROWS; y++) {
      const rowOff = y * COLS;
      for (let x = 0; x < COLS; x++) {
        out += String.fromCharCode(0x2800 + buf[rowOff + x]);
      }
      if (y < ROWS - 1) out += '\\n';
    }
    return out;
  }

  function renderFrame(now) {
    requestAnimationFrame(renderFrame);
    if (window._activeScene !== 'bridge') return;
    if (now - lastFrame < 45) return;
    lastFrame = now;

    const backBuf = new Uint8Array(COLS * ROWS);
    const frontBuf = new Uint8Array(COLS * ROWS);

    // Subtle radar tick crosshairs on emerald back layer
    const cx = PW >> 1, cy = Math.floor(PH * 0.48);
    for (let d = 24; d <= 31; d += 2) {
      plot(backBuf, cx - d, cy);
      plot(backBuf, cx + d, cy);
    }
    for (let d = 22; d <= 29; d += 2) {
      plot(backBuf, cx, cy - d);
      plot(backBuf, cx, cy + d);
    }
    // Corner rangefinder ticks
    for (let k = 0; k < 4; k++) {
      plot(backBuf, 2 + k, 2); plot(backBuf, 2, 2 + k);
      plot(backBuf, PW - 3 - k, 2); plot(backBuf, PW - 3, 2 + k);
      plot(backBuf, 2 + k, PH - 5); plot(backBuf, 2, PH - 5 - k);
      plot(backBuf, PW - 3 - k, PH - 5); plot(backBuf, PW - 3, PH - 5 - k);
    }

    // Emerald inner counter-rotating gyroscopic ring
    const gPitch = 0.85 + 0.35 * Math.cos(t * 0.7);
    const cG = Math.cos(gPitch), sG = Math.sin(gPitch);
    const cG2 = Math.cos(-t * 0.92), sG2 = Math.sin(-t * 0.92);
    for (let u = 0; u < 6.283; u += 0.085) {
      const gx0 = 0.72 * Math.cos(u);
      const gy0 = 0.72 * Math.sin(u);
      const gz0 = 0.08 * Math.sin(u * 3 + t);
      const gy1 = gy0 * cG - gz0 * sG;
      const gz1 = gy0 * sG + gz0 * cG;
      const gx2 = gx0 * cG2 + gz1 * sG2;
      const gz2 = -gx0 * sG2 + gz1 * cG2;
      const invZ = 1 / (gz2 + 2.65);
      plot(backBuf, Math.floor(cx + gx2 * invZ * 56), Math.floor(cy + gy1 * invZ * 56));
    }

    // Outer equatorial astrolabe track on back layer
    for (let u = 0; u < 6.283; u += 0.1) {
      const rx = 1.54 * Math.cos(u + t * 0.28);
      const rz = 1.54 * Math.sin(u + t * 0.28);
      const ry = 0.16 * Math.sin(u * 2 - t * 0.8);
      const invZ = 1 / (rz + 2.95);
      plot(rz < 0 ? frontBuf : backBuf, Math.floor(cx + rx * invZ * 56), Math.floor(cy + ry * invZ * 56));
    }

    // 24K Gold foreground sculptural 3D torus
    const pitch = 0.68 + 0.24 * Math.sin(t * 0.55);
    const cosA = Math.cos(pitch), sinA = Math.sin(pitch);
    const cosB = Math.cos(t * 0.62), sinB = Math.sin(t * 0.62);
    const R = 1.04, r = 0.41;

    for (let u = 0; u < 6.283; u += 0.11) {
      const cu = Math.cos(u), su = Math.sin(u);
      for (let v = 0; v < 6.283; v += 0.22) {
        const cv = Math.cos(v), sv = Math.sin(v);
        const x0 = (R + r * cv) * cu;
        const y0 = (R + r * cv) * su;
        const z0 = r * sv;

        const y1 = y0 * cosA - z0 * sinA;
        const z1 = y0 * sinA + z0 * cosA;
        const x2 = x0 * cosB + z1 * sinB;
        const z2 = -x0 * sinB + z1 * cosB;

        const lum = (cv * cu * cosB + sv * sinB) * 0.55 + (y1 * 0.25) + 0.52;
        if (lum < 0.28) continue;

        const invZ = 1 / (z2 + 2.75);
        const px = Math.floor(cx + x2 * invZ * 56);
        const py = Math.floor(cy + y1 * invZ * 56);
        // Depth split: front hemisphere bright gold, deep shadow hemisphere emerald tint
        if (z2 < 0.35 || lum > 0.58) plot(frontBuf, px, py);
        else plot(backBuf, px, py);
      }
    }

    preBack.textContent = bufToBraille(backBuf);
    preFront.textContent = bufToBraille(frontBuf);
    const speedBoost = 1 + Math.min(0.6, (window._topoState.load1 || 0) * 0.12);
    t += 0.042 * speedBoost;
  }
  requestAnimationFrame(renderFrame);
})();

// 2. TRUE Per-Pixel Tangent-Space Normal-Mapped 3D PBR Sphere + Orbital Degree Ring (Scene 1 @ 30fps)
(function initPbrSphere() {
  const cv = document.getElementById('pbrSphere');
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height, CX = W / 2, CY = H / 2, R = W * 0.43;

  // Compact 108x108 spherical ray-shade buffer (upscaled smoothly into 216x216 HiDPI sphere)
  const S = 108;
  const off = document.createElement('canvas');
  off.width = S; off.height = S;
  const octx = off.getContext('2d');
  const outImg = octx.createImageData(S, S);
  const outBuf = outImg.data;

  // Texture sampling buffers (128x128)
  const TS = 128;
  let albedoPix = null, normalPix = null;
  let curAlbedoUrl = '', curNormalUrl = '';

  function sampleImageToPixels(url, cb) {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => {
      const tc = document.createElement('canvas');
      tc.width = TS; tc.height = TS;
      const tctx = tc.getContext('2d');
      tctx.drawImage(im, 0, 0, TS, TS);
      cb(tctx.getImageData(0, 0, TS, TS).data);
    };
    im.src = url;
  }

  window.setPbrTexture = function (albedoUrl, normalUrl) {
    if (albedoUrl && albedoUrl !== curAlbedoUrl) {
      curAlbedoUrl = albedoUrl;
      sampleImageToPixels(albedoUrl, (pix) => { albedoPix = pix; });
    }
    if (normalUrl && normalUrl !== curNormalUrl) {
      curNormalUrl = normalUrl;
      sampleImageToPixels(normalUrl, (pix) => { normalPix = pix; });
    }
  };

  // Precompute spherical geometry LUT once
  const lut = [];
  const sr = S * 0.49;
  const sc = S * 0.5;
  for (let py = 0; py < S; py++) {
    const ny = (py - sc) / sr;
    for (let px = 0; px < S; px++) {
      const nx = (px - sc) / sr;
      const r2 = nx * nx + ny * ny;
      if (r2 > 1.0) continue;
      const nz = Math.sqrt(1.0 - r2);
      const u0 = (Math.atan2(nx, nz) / (Math.PI * 2)) + 0.5;
      const v0 = Math.acos(Math.max(-1, Math.min(1, ny))) / Math.PI;
      // Tangent T and Bitangent B for tangent-space normal perturbation
      const tl = Math.hypot(nz, nx) || 1;
      const tx = nz / tl, tz = -nx / tl;
      const bx = -ny * tz, by = nz * tx - nx * tz, bz = ny * tx;
      const fres = Math.pow(1.0 - nz, 2.7);
      const edgeA = r2 > 0.94 ? Math.max(0, (1.0 - r2) / 0.06) : 1.0;
      lut.push({ idx: (py * S + px) * 4, nx, ny, nz, tx, tz, bx, by, bz, u0, v0, fres, edgeA });
    }
  }

  let angle = 0;
  let lastFrame = 0;

  function draw(now) {
    requestAnimationFrame(draw);
    if (window._activeScene !== 'bridge') return;
    if (now - lastFrame < 45) return;
    lastFrame = now;

    // Orbiting Warm 24K Gold Key Light & Counter-Orbiting Electric Cyan Rim Light
    const klx = Math.cos(angle * 0.7) * 0.62 - 0.18;
    const kly = Math.sin(angle * 0.55) * 0.35 - 0.34;
    const klz = 0.72;
    const klen = Math.hypot(klx, kly, klz);
    const L1x = klx / klen, L1y = kly / klen, L1z = klz / klen;

    const rlx = -Math.cos(angle * 0.8 + 0.6) * 0.84;
    const rly = -Math.sin(angle * 0.65 + 0.4) * 0.42 + 0.25;
    const rlz = 0.38;
    const rlen = Math.hypot(rlx, rly, rlz);
    const L2x = rlx / rlen, L2y = rly / rlen, L2z = rlz / rlen;

    // Halfway vector for Blinn-Phong specular (V = [0, 0, 1])
    const H1x = L1x, H1y = L1y, H1z = L1z + 1.0;
    const h1len = Math.hypot(H1x, H1y, H1z);
    const hx = H1x / h1len, hy = H1y / h1len, hz = H1z / h1len;

    const uShift = (angle * 0.14) % 1.0;
    outBuf.fill(0);

    for (let i = 0; i < lut.length; i++) {
      const p = lut[i];
      const u = (p.u0 + uShift) % 1.0;
      const tx = ((u * TS) | 0) & (TS - 1);
      const ty = Math.min(TS - 1, (p.v0 * TS) | 0);
      const tidx = (ty * TS + tx) * 4;

      let ar = 38, ag = 54, ab = 44;
      if (albedoPix) {
        ar = albedoPix[tidx];
        ag = albedoPix[tidx + 1];
        ab = albedoPix[tidx + 2];
      }

      // True tangent-space normal perturbation from Colab CUDA normal map
      let nx = p.nx, ny = p.ny, nz = p.nz;
      if (normalPix) {
        const mnx = (normalPix[tidx] / 127.5 - 1.0) * 0.85;
        const mny = (normalPix[tidx + 1] / 127.5 - 1.0) * 0.85;
        const mnz = (normalPix[tidx + 2] / 127.5 - 1.0);
        nx = p.tx * mnx + p.bx * mny + p.nx * mnz;
        ny = p.by * mny + p.ny * mnz;
        nz = p.tz * mnx + p.bz * mny + p.nz * mnz;
        const nl = Math.hypot(nx, ny, nz) || 1;
        nx /= nl; ny /= nl; nz /= nl;
      }

      const diff1 = Math.max(0, nx * L1x + ny * L1y + nz * L1z);
      const diff2 = Math.max(0, nx * L2x + ny * L2y + nz * L2z);
      const spec1 = Math.pow(Math.max(0, nx * hx + ny * hy + nz * hz), 22) * 0.95;

      // Ambient + Warm Gold Key + Cool Cyan Rim + Specular + Grazing Fresnel
      const r = ar * (0.24 + diff1 * 1.18 + diff2 * 0.12) + spec1 * 244 + p.fres * 96;
      const g = ag * (0.26 + diff1 * 1.08 + diff2 * 0.42) + spec1 * 212 + p.fres * 124;
      const b = ab * (0.28 + diff1 * 0.88 + diff2 * 0.78) + spec1 * 130 + p.fres * 145;

      const oi = p.idx;
      outBuf[oi] = r > 255 ? 255 : r;
      outBuf[oi + 1] = g > 255 ? 255 : g;
      outBuf[oi + 2] = b > 255 ? 255 : b;
      outBuf[oi + 3] = (p.edgeA * 255) | 0;
    }

    octx.putImageData(outImg, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // Engraved rotating outer azimuth degree ring
    ctx.save();
    ctx.translate(CX, CY);
    ctx.rotate(angle * 0.28);
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.34)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, R + 7.5, 0, Math.PI * 2);
    ctx.stroke();
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      const len = k % 6 === 0 ? 5.5 : 2.6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (R + 4.5), Math.sin(a) * (R + 4.5));
      ctx.lineTo(Math.cos(a) * (R + 4.5 + len), Math.sin(a) * (R + 4.5 + len));
      ctx.strokeStyle = k % 6 === 0 ? 'rgba(244, 208, 111, 0.82)' : 'rgba(52, 211, 153, 0.36)';
      ctx.lineWidth = k % 6 === 0 ? 1.6 : 1;
      ctx.stroke();
    }
    ctx.restore();

    // Draw smooth normal-mapped 3D sphere
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, CX - R, CY - R, R * 2, R * 2);

    // Crisp dual-tone Fresnel contour ring
    const ringGrad = ctx.createLinearGradient(CX - R, CY - R, CX + R, CY + R);
    ringGrad.addColorStop(0, 'rgba(244, 208, 111, 0.82)');
    ringGrad.addColorStop(0.5, 'rgba(52, 211, 153, 0.38)');
    ringGrad.addColorStop(1, 'rgba(56, 189, 248, 0.82)');
    ctx.beginPath();
    ctx.arc(CX, CY, R, 0, Math.PI * 2);
    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    angle += 0.025;
  }
  requestAnimationFrame(draw);
})();

// 3. Live 30fps Holographic Co-Host Avatars (1NC0GN30 Gold Sigil + GHOSTBYTE Neural Core) + 20-Bar Mirrored Spectrum
(function initStudioAudioVisuals() {
  const cvIncog = document.getElementById('avatarIncog');
  const ctxI = cvIncog.getContext('2d');
  const cvGhost = document.getElementById('avatarGhost');
  const ctxG = cvGhost.getContext('2d');
  const cvSpec = document.getElementById('musicSpectrum');
  const ctxS = cvSpec.getContext('2d');

  // Precompute 14 Fibonacci sphere neural nodes for GHOSTBYTE
  const ghostNodes = [];
  const NODES = 14;
  for (let i = 0; i < NODES; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / NODES);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    ghostNodes.push({
      x: Math.sin(phi) * Math.cos(theta),
      y: Math.sin(phi) * Math.sin(theta),
      z: Math.cos(phi),
      emerald: i % 3 === 0
    });
  }

  // 24-bar mirrored spectrum smoothing state
  const BARS = 24;
  const barVals = new Float32Array(BARS).fill(0.18);
  const peakVals = new Float32Array(BARS).fill(0.22);

  let t = 0;
  let lastFrame = 0;

  function drawIncog(active, lvl) {
    const W = 64, H = 64, cx = 32, cy = 32;
    ctxI.clearRect(0, 0, W, H);

    const pulse = active ? (1 + lvl * 0.18 + 0.05 * Math.sin(t * 7)) : 1;
    const glowA = active ? (0.34 + lvl * 0.42) : 0.13;
    const rad = ctxI.createRadialGradient(cx, cy, 2, cx, cy, 30);
    rad.addColorStop(0, 'rgba(244, 208, 111, ' + glowA.toFixed(2) + ')');
    rad.addColorStop(0.65, 'rgba(212, 175, 55, ' + (glowA * 0.35).toFixed(2) + ')');
    rad.addColorStop(1, 'rgba(5, 7, 6, 0)');
    ctxI.fillStyle = rad;
    ctxI.fillRect(0, 0, W, H);

    // Expanding radial voice shockwave ring when speaking
    if (active) {
      const wave = (t * 1.4) % 1;
      ctxI.beginPath();
      ctxI.arc(cx, cy, 12 + wave * 18, 0, Math.PI * 2);
      ctxI.strokeStyle = 'rgba(244, 208, 111, ' + ((1 - wave) * 0.65).toFixed(2) + ')';
      ctxI.lineWidth = 1.4;
      ctxI.stroke();
    }

    // Outer rotating sacred hexagon
    const rHex = 23 * Math.min(1.14, pulse);
    const rot1 = t * (active ? 1.15 : 0.42);
    ctxI.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = rot1 + (i * Math.PI) / 3;
      const x = cx + Math.cos(a) * rHex;
      const y = cy + Math.sin(a) * rHex;
      if (i === 0) ctxI.moveTo(x, y);
      else ctxI.lineTo(x, y);
    }
    ctxI.closePath();
    ctxI.strokeStyle = active ? '#F4D06F' : 'rgba(212, 175, 55, 0.6)';
    ctxI.lineWidth = active ? 2.2 : 1.5;
    ctxI.stroke();

    // Inner counter-rotating sacred diamond + internal axes
    const rDia = 15 * Math.min(1.2, pulse);
    const rot2 = -t * (active ? 1.65 : 0.65) + Math.PI / 4;
    const pts = [];
    ctxI.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = rot2 + (i * Math.PI) / 2;
      const x = cx + Math.cos(a) * rDia;
      const y = cy + Math.sin(a) * rDia;
      pts.push([x, y]);
      if (i === 0) ctxI.moveTo(x, y);
      else ctxI.lineTo(x, y);
    }
    ctxI.closePath();
    ctxI.strokeStyle = active ? '#FFF3C4' : 'rgba(244, 208, 111, 0.48)';
    ctxI.lineWidth = active ? 1.9 : 1.2;
    ctxI.stroke();

    ctxI.beginPath();
    ctxI.moveTo(pts[0][0], pts[0][1]); ctxI.lineTo(pts[2][0], pts[2][1]);
    ctxI.moveTo(pts[1][0], pts[1][1]); ctxI.lineTo(pts[3][0], pts[3][1]);
    ctxI.strokeStyle = active ? 'rgba(244, 208, 111, 0.72)' : 'rgba(212, 175, 55, 0.3)';
    ctxI.lineWidth = 1;
    ctxI.stroke();

    if (active) {
      for (let i = 0; i < 6; i++) {
        const a = rot1 + (i * Math.PI) / 3;
        ctxI.beginPath();
        ctxI.arc(cx + Math.cos(a) * rHex, cy + Math.sin(a) * rHex, 2.4, 0, Math.PI * 2);
        ctxI.fillStyle = '#FFF7D6';
        ctxI.fill();
      }
    }

    ctxI.beginPath();
    ctxI.arc(cx, cy, active ? (4 + lvl * 2.5) : 2.9, 0, Math.PI * 2);
    ctxI.fillStyle = active ? '#FFF8DC' : '#D4AF37';
    ctxI.fill();
  }

  function drawGhost(active, lvl) {
    const W = 64, H = 64, cx = 32, cy = 32;
    ctxG.clearRect(0, 0, W, H);

    const glowA = active ? (0.38 + lvl * 0.45) : 0.14;
    const core = ctxG.createRadialGradient(cx, cy, 2, cx, cy, 29);
    core.addColorStop(0, 'rgba(125, 211, 252, ' + glowA.toFixed(2) + ')');
    core.addColorStop(0.55, 'rgba(52, 211, 153, ' + (glowA * 0.45).toFixed(2) + ')');
    core.addColorStop(1, 'rgba(5, 7, 6, 0)');
    ctxG.fillStyle = core;
    ctxG.fillRect(0, 0, W, H);

    if (active) {
      const wave = (t * 1.55) % 1;
      ctxG.beginPath();
      ctxG.arc(cx, cy, 12 + wave * 18, 0, Math.PI * 2);
      ctxG.strokeStyle = 'rgba(56, 189, 248, ' + ((1 - wave) * 0.7).toFixed(2) + ')';
      ctxG.lineWidth = 1.4;
      ctxG.stroke();
    }

    const waveScale = active ? (1 + lvl * 0.16) : 1;
    ctxG.save();
    ctxG.translate(cx, cy);
    ctxG.rotate(t * (active ? 1.3 : 0.45));
    ctxG.beginPath();
    ctxG.ellipse(0, 0, 23.5 * waveScale, 10.5 * waveScale, 0, 0, Math.PI * 2);
    ctxG.strokeStyle = active ? 'rgba(56, 189, 248, 0.94)' : 'rgba(56, 189, 248, 0.48)';
    ctxG.lineWidth = active ? 1.9 : 1.2;
    ctxG.stroke();

    ctxG.rotate(-t * (active ? 2.1 : 0.78) + 1.1);
    ctxG.beginPath();
    ctxG.ellipse(0, 0, 20.5 * waveScale, 9.5 * waveScale, 0, 0, Math.PI * 2);
    ctxG.strokeStyle = active ? 'rgba(52, 211, 153, 0.92)' : 'rgba(52, 211, 153, 0.42)';
    ctxG.lineWidth = active ? 1.7 : 1.1;
    ctxG.stroke();
    ctxG.restore();

    const rotY = t * (active ? 1.7 : 0.65);
    const rotX = t * (active ? 0.95 : 0.35);
    const cY = Math.cos(rotY), sY = Math.sin(rotY);
    const cX = Math.cos(rotX), sX = Math.sin(rotX);
    const radP = 14 * (active ? (1 + lvl * 0.24) : 1);

    for (let i = 0; i < ghostNodes.length; i++) {
      const n = ghostNodes[i];
      const x1 = n.x * cY + n.z * sY;
      const z1 = -n.x * sY + n.z * cY;
      const y2 = n.y * cX - z1 * sX;
      const z2 = n.y * sX + z1 * cX;
      const depth = (z2 + 1.4) / 2.4;
      const px = cx + x1 * radP;
      const py = cy + y2 * radP;
      const dotR = (active ? 1.6 : 1.2) + depth * (active ? 1.6 : 1.0);
      ctxG.beginPath();
      ctxG.arc(px, py, dotR, 0, Math.PI * 2);
      ctxG.fillStyle = n.emerald
        ? 'rgba(52, 211, 153, ' + (0.35 + depth * 0.65).toFixed(2) + ')'
        : 'rgba(125, 211, 252, ' + (0.35 + depth * 0.65).toFixed(2) + ')';
      ctxG.fill();
    }

    ctxG.beginPath();
    ctxG.arc(cx, cy, active ? (4 + lvl * 2.6) : 2.9, 0, Math.PI * 2);
    ctxG.fillStyle = active ? '#E0F2FE' : '#38BDF8';
    ctxG.fill();
  }

  function drawSpectrum() {
    const W = cvSpec.width, H = cvSpec.height, midY = H * 0.5;
    ctxS.clearRect(0, 0, W, H);

    // Subtle dark recessed floor + center mirror axis hairline
    ctxS.fillStyle = 'rgba(5, 7, 6, 0.55)';
    ctxS.fillRect(0, 0, W, H);
    ctxS.fillStyle = 'rgba(245, 245, 242, 0.1)';
    ctxS.fillRect(4, midY - 0.5, W - 8, 1);

    const st = window._audioState;
    const bpm = Math.max(60, Math.min(180, Number(st.bpm || 84)));
    const beatHz = bpm / 60;
    const beatPulse = Math.pow(0.5 + 0.5 * Math.sin(t * beatHz * Math.PI * 2), 3);
    const voiceLvl = st.speaking ? Math.max(0.28, Number(st.level || 0.55)) : 0;

    const totalPad = 8;
    const gap = 4;
    const barW = Math.floor((W - totalPad * 2 - gap * (BARS - 1)) / BARS);
    const startX = Math.floor((W - (barW * BARS + gap * (BARS - 1))) / 2);

    for (let i = 0; i < BARS; i++) {
      // Mirrored frequency index (0 at center, 9.5 at outer edges)
      const distCenter = Math.abs(i - (BARS - 1) * 0.5) / ((BARS - 1) * 0.5);
      const env = 1.0 - distCenter * 0.48;
      const harmonicA = 0.5 + 0.5 * Math.sin(t * (beatHz * 3.1) + i * 0.72);
      const harmonicB = 0.5 + 0.5 * Math.cos(t * (beatHz * 5.2) - Math.abs(i - 9.5) * 1.15);
      const bassHit = (1 - distCenter) * beatPulse * 0.52;
      const voiceBoost = voiceLvl * (0.55 + 0.45 * Math.sin(t * 14 + i * 1.1)) * (1.0 - distCenter * 0.25);

      const target = Math.min(0.96, Math.max(0.11, (0.16 + harmonicA * 0.26 + harmonicB * 0.18 + bassHit + voiceBoost * 0.55) * env));
      // Smooth analog attack/decay
      barVals[i] += (target - barVals[i]) * (target > barVals[i] ? 0.42 : 0.2);
      if (barVals[i] > peakVals[i]) peakVals[i] = barVals[i];
      else peakVals[i] = Math.max(barVals[i], peakVals[i] - 0.018);

      const x = startX + i * (barW + gap);
      const halfH = Math.max(2, Math.round(barVals[i] * (midY - 3)));
      const peakH = Math.max(3, Math.round(peakVals[i] * (midY - 3)));

      // Gold core -> Emerald mid -> Electric Cyan outer
      let topColor, botColor;
      if (distCenter < 0.34) {
        topColor = '#F4D06F';
        botColor = '#D4AF37';
      } else if (distCenter < 0.68) {
        topColor = '#34D399';
        botColor = '#059669';
      } else {
        topColor = '#38BDF8';
        botColor = '#0284C7';
      }
      // Slight speaker emphasis tint
      if (st.speaking && st.speaker === 'ghostbyte' && distCenter < 0.34) {
        topColor = '#7DD3FC';
      }

      // Upper bar
      const gUp = ctxS.createLinearGradient(0, midY - halfH, 0, midY);
      gUp.addColorStop(0, topColor);
      gUp.addColorStop(1, botColor);
      ctxS.fillStyle = gUp;
      ctxS.fillRect(x, midY - halfH, barW, halfH - 0.5);

      // Mirrored lower bar (subtle glass reflection)
      ctxS.fillStyle = topColor;
      ctxS.globalAlpha = 0.48;
      ctxS.fillRect(x, midY + 1, barW, Math.max(1.5, halfH * 0.78));
      ctxS.globalAlpha = 1;

      // Crisp peak-hold cap (mirrored)
      ctxS.fillStyle = '#F5F5F2';
      ctxS.globalAlpha = 0.85;
      ctxS.fillRect(x, midY - peakH - 1.5, barW, 1.5);
      ctxS.globalAlpha = 0.32;
      ctxS.fillRect(x, midY + peakH * 0.78 + 1, barW, 1.2);
      ctxS.globalAlpha = 1;
    }
  }

  function loop(now) {
    requestAnimationFrame(loop);
    if (now - lastFrame < 45) return;
    lastFrame = now;

    const st = window._audioState;
    const sp = st.speaking ? st.speaker : null;
    const lvl = st.speaking ? Math.max(0.28, Number(st.level || 0.55)) : 0;

    drawIncog(sp === '1nc0gn30', lvl);
    drawGhost(sp === 'ghostbyte', lvl);
    drawSpectrum();
    t += 0.033;
  }
  requestAnimationFrame(loop);
})();

// 4. Scene 4: Live Animated Sovereign Architecture Topology Canvas (620x208 @ 30fps, 2x HiDPI)
(function initTopologyCanvas() {
  const cv = document.getElementById('topologyCanvas');
  const ctx = cv.getContext('2d');
  const W = 620, H = 208;
  let t = 0;
  let lastFrame = 0;

  function roundRectPath(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function cubicPt(p0, p1, p2, p3, u) {
    const m = 1 - u;
    const m2 = m * m, u2 = u * u;
    return [
      m2 * m * p0[0] + 3 * m2 * u * p1[0] + 3 * m * u2 * p2[0] + u2 * u * p3[0],
      m2 * m * p0[1] + 3 * m2 * u * p1[1] + 3 * m * u2 * p2[1] + u2 * u * p3[1]
    ];
  }

  function drawNode(x, y, w, h, title, sub, accent, tag, isCenter) {
    ctx.save();
    // Soft outer glow
    ctx.shadowColor = accent;
    ctx.shadowBlur = isCenter ? 16 : 8;
    roundRectPath(x, y, w, h, isCenter ? 8 : 6);
    ctx.fillStyle = isCenter ? 'rgba(14, 22, 18, 0.96)' : 'rgba(9, 14, 12, 0.94)';
    ctx.fill();
    ctx.shadowBlur = 0;

    // Border
    ctx.lineWidth = isCenter ? 1.6 : 1.1;
    ctx.strokeStyle = accent;
    ctx.stroke();

    if (isCenter) {
      // Inner subtle gold hairline
      roundRectPath(x + 3, y + 3, w - 6, h - 6, 5);
      ctx.strokeStyle = 'rgba(244, 208, 111, 0.25)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    } else {
      // Left accent bar inside satellite card
      ctx.fillStyle = accent;
      ctx.fillRect(x + 1, y + 6, 2.5, h - 12);
    }

    // Status LED + Title
    const tx = isCenter ? (x + w / 2) : (x + 10);
    ctx.textAlign = isCenter ? 'center' : 'left';
    ctx.textBaseline = 'middle';

    if (!isCenter) {
      ctx.beginPath();
      ctx.arc(x + w - 10, y + 13, 2.6, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
    }

    ctx.font = isCenter ? '800 11px "Syne", "Space Grotesk", sans-serif' : '700 9.5px "JetBrains Mono", monospace';
    ctx.fillStyle = isCenter ? '#F4D06F' : '#F5F5F2';
    ctx.fillText(title, tx, isCenter ? (y + 16) : (y + 15), w - 22);

    ctx.font = '600 8.3px "JetBrains Mono", monospace';
    ctx.fillStyle = isCenter ? '#34D399' : '#B7C4BC';
    ctx.fillText(sub, tx, isCenter ? (y + 32) : (y + 32), w - 18);

    if (tag) {
      ctx.font = '600 7.8px "JetBrains Mono", monospace';
      ctx.fillStyle = '#798B82';
      ctx.fillText(tag, tx, y + 46, w - 16);
    }
    ctx.restore();
  }

  function draw(now) {
    requestAnimationFrame(draw);
    if (window._activeScene !== 'topology') return;
    if (now - lastFrame < 45) return;
    lastFrame = now;

    ctx.save();
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // Architectural subtle dot/grid matrix
    ctx.strokeStyle = 'rgba(245, 245, 242, 0.032)';
    ctx.lineWidth = 1;
    for (let gx = 20; gx < W; gx += 28) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
    }
    for (let gy = 16; gy < H; gy += 28) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
    }

    // Center hub radial pulse rings
    const hubCx = 310, hubCy = 104;
    for (let p = 0; p < 2; p++) {
      const phase = (t * 0.42 + p * 0.5) % 1;
      const rad = 36 + phase * 72;
      ctx.beginPath();
      ctx.arc(hubCx, hubCy, rad, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(212, 175, 55, ' + ((1 - phase) * 0.22).toFixed(3) + ')';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    const ts = window._topoState;
    const au = window._audioState;
    const gpuTxt = (ts.gpuCount || 6) + ' PBR Packs · $0 Idle';
    const prTxt = (ts.prTotal || 0) + ' Shipped PRs · ' + ts.qDone + '/' + ts.qTotal;
    const siteTxt = ts.siteOk + '/' + ts.siteTotal + ' · ' + (ts.avgMs ? (ts.avgMs + 'ms OK') : '200 OK');
    const streamTxt = '1280×720@30fps · ' + (ts.ffmpegEtime && ts.ffmpegEtime !== '--' ? ('AIR ' + ts.ffmpegEtime) : ((au.trackTotal || ts.trackTotal || 12) + ' Tracks'));
    const hermesTxt = 'Kuma · n8n · Vault · ' + (ts.uptime || '24/7');

    const hubX = 228, hubY = 74, hubW = 164, hubH = 60;
    const sats = [
      // Left 3 nodes (x: 10..174)
      { x: 10, y: 8,   w: 164, h: 48, side: 'L', title: 'COLAB TESLA T4',    sub: gpuTxt,                  color: '#38BDF8', hubPortY: 88,  speed: 0.34 },
      { x: 10, y: 80,  w: 164, h: 48, side: 'L', title: 'GITHUB PR FACTORY', sub: prTxt,                   color: '#D4AF37', hubPortY: 104, speed: 0.42 },
      { x: 10, y: 152, w: 164, h: 48, side: 'L', title: '8 LIVE WEBSITES',   sub: siteTxt,                 color: '#34D399', hubPortY: 120, speed: 0.38 },
      // Right 3 nodes (x: 446..610)
      { x: 446, y: 8,   w: 164, h: 48, side: 'R', title: 'X LIVE STREAM',     sub: streamTxt,               color: '#F4D06F', hubPortY: 88,  speed: 0.46 },
      { x: 446, y: 80,  w: 164, h: 48, side: 'R', title: 'TAILSCALE APP HUB', sub: '10 Apps · Android + Quest 3S', color: '#38BDF8', hubPortY: 104, speed: 0.31 },
      { x: 446, y: 152, w: 164, h: 48, side: 'R', title: 'DOCKER & HERMES',   sub: hermesTxt,               color: '#34D399', hubPortY: 120, speed: 0.36 }
    ];

    const loadBoost = 1 + Math.min(0.65, (ts.load1 || 0) * 0.15) + (au.speaking ? 0.18 : 0);

    // Draw Bezier conduits + animated glowing data packets
    for (let i = 0; i < sats.length; i++) {
      const s = sats[i];
      const p0 = s.side === 'L' ? [hubX, s.hubPortY] : [hubX + hubW, s.hubPortY];
      const p3 = s.side === 'L' ? [s.x + s.w, s.y + s.h / 2] : [s.x, s.y + s.h / 2];
      const midX = (p0[0] + p3[0]) * 0.5;
      const p1 = [midX, p0[1]];
      const p2 = [midX, p3[1]];

      // Base conduit glow
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
      ctx.strokeStyle = s.color;
      ctx.globalAlpha = 0.26;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Subtle animated flow dashes
      ctx.save();
      ctx.setLineDash([3, 6]);
      ctx.lineDashOffset = -t * 18 * (s.side === 'L' ? 1 : -1);
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
      ctx.globalAlpha = 1;

      // Terminal port pins
      ctx.fillStyle = s.color;
      ctx.beginPath(); ctx.arc(p0[0], p0[1], 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(p3[0], p3[1], 2.2, 0, Math.PI * 2); ctx.fill();

      // Outbound + inbound glowing comet packets
      for (let dir = 0; dir < 2; dir++) {
        const raw = (t * s.speed * loadBoost + i * 0.19 + dir * 0.52) % 1;
        const uHead = dir === 0 ? raw : (1 - raw);
        for (let tr = 5; tr >= 0; tr--) {
          const uSample = dir === 0 ? Math.max(0, uHead - tr * 0.028) : Math.min(1, uHead + tr * 0.028);
          const pt = cubicPt(p0, p1, p2, p3, uSample);
          const alpha = tr === 0 ? 1 : ((6 - tr) / 6) * 0.42;
          const rad = tr === 0 ? 2.8 : (1.1 + ((6 - tr) / 6) * 1.1);
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], rad, 0, Math.PI * 2);
          ctx.fillStyle = tr === 0 ? '#FFFDF5' : s.color;
          ctx.globalAlpha = alpha;
          ctx.fill();
        }
        // Bright packet halo
        const hpt = cubicPt(p0, p1, p2, p3, uHead);
        const hg = ctx.createRadialGradient(hpt[0], hpt[1], 0.5, hpt[0], hpt[1], 8.5);
        hg.addColorStop(0, s.color);
        hg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = 0.65;
        ctx.fillStyle = hg;
        ctx.beginPath(); ctx.arc(hpt[0], hpt[1], 8.5, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    // Draw Satellite Nodes
    for (let i = 0; i < sats.length; i++) {
      const s = sats[i];
      drawNode(s.x, s.y, s.w, s.h, s.title, s.sub, s.color, '', false);
    }

    // Draw Center Hub: VPS EPYC CORE
    const loadStr = 'LOAD ' + Number(ts.load1 || 0).toFixed(2) + (ts.memTotalGb ? (' · RAM ' + ts.memUsedGb + '/' + ts.memTotalGb + 'G') : '');
    const trackCnt = ts.trackCount || 12;
    drawNode(hubX, hubY, hubW, hubH, 'VPS EPYC CORE', '186.242.213.1 · ' + trackCnt + ' TRACKS', '#D4AF37', loadStr, true);

    ctx.restore();
    t += 0.033;
  }
  requestAnimationFrame(draw);
})();

// 5. Live Rolling CPU Load Sparkline
const cpuHistory = Array.from({ length: 36 }, () => 0.14);
function drawSparkline(val) {
  cpuHistory.push(Math.max(0.02, Number(val || 0.1)));
  if (cpuHistory.length > 36) cpuHistory.shift();
  const cv = document.getElementById('cpuSpark');
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  ctx.clearRect(0, 0, W, H);
  const maxV = Math.max(1.0, ...cpuHistory);
  ctx.beginPath();
  cpuHistory.forEach((v, i) => {
    const x = (i / (cpuHistory.length - 1)) * W;
    const y = H - 4 - (v / maxV) * (H - 10);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = '#34D399';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(52, 211, 153, 0.28)');
  g.addColorStop(1, 'rgba(52, 211, 153, 0.0)');
  ctx.fillStyle = g;
  ctx.fill();
}

// Helper: Update SVG Radial Ring Gauge (r=19, circumference=119.38)
const RING_CIRC = 119.38;
function setRing(arcId, pctId, ratio) {
  const clamped = Math.max(0, Math.min(1, Number(ratio || 0)));
  const arc = document.getElementById(arcId);
  if (arc) arc.style.strokeDashoffset = (RING_CIRC * (1 - clamped)).toFixed(2);
  if (pctId) {
    const el = document.getElementById(pctId);
    if (el) el.textContent = Math.round(clamped * 100) + '%';
  }
}

// 6. Live Telemetry Poll (every 3.5s)
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
let lastGallerySig = '';
let fleetPageIdx = 0;
let latestFleet = [];
let bootHudVersion = null;
let bootReloadNonce = null;
window._sceneCycleMs = 20000;
window._gpuTotalRuns = 0;

function relAge(ts) {
  if (!ts) return '--';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return diffSec + 's';
  const m = Math.floor(diffSec / 60);
  if (m < 60) return m + 'm';
  const h = Math.floor(m / 60);
  if (h < 48) return h + 'h';
  return Math.floor(h / 24) + 'd';
}

function renderFleet() {
  const list = latestFleet || [];
  if (!list.length) return;
  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
  const page = fleetPageIdx % totalPages;
  let slice = list.slice(page * pageSize, page * pageSize + pageSize);
  if (slice.length < pageSize && list.length >= pageSize) {
    slice = list.slice(list.length - pageSize);
  }
  document.getElementById('fleetBadge').textContent = list.length + ' TRACKS';
  document.getElementById('fleetPage').textContent = totalPages > 1 ? ((page + 1) + '/' + totalPages) : '';
  document.getElementById('fleetList').innerHTML = slice.map((item) => {
    const isRun = item.status === 'running';
    const recent = item.lastAt && (Date.now() - item.lastAt) < 20 * 60 * 1000;
    const ledCls = 'led ' + (isRun ? 'gold pulse' : (item.color === 'gold' ? 'gold' : (item.color === 'cyan' ? 'cyan' : ''))) + (recent && !isRun ? ' pulse' : '');
    const chipCls = 'chip ' + (isRun ? 'gold' : (item.color === 'gold' ? 'gold' : (item.color === 'cyan' ? 'cyan' : 'em')));
    const chipTxt = isRun ? 'RUN' : (item.count + '×');
    const subTxt = isRun
      ? ('LIVE · ' + (item.lastTarget || item.role).slice(0, 26))
      : (item.role + ' · ' + relAge(item.lastAt));
    return '<div class="rack-item' + (isRun ? ' is-running' : '') + '">'
      + '<i class="' + ledCls + '"></i>'
      + '<div style="min-width:0"><div class="rack-name">' + esc(item.label) + '</div><div class="rack-sub">' + esc(subTxt) + '</div></div>'
      + '<span class="' + chipCls + '">' + esc(chipTxt) + '</span>'
      + '</div>';
  }).join('');
}

window._pbrPin = null;
window._activeAlert = null;
window._stageContext = {
  bridge: 'TESLA T4 · 15GB',
  empire: '8/8 HTTP 200',
  forge: '16 PBR · 126 PRS',
  topology: '6 NODES · LIVE MESH',
  velocity: '24H OPS · 0 FAIL',
  ecosystem: 'ANDROID + QUEST 3S',
  art: 'QUADRO P1000 · GLSL 4.6',
  sponsor: 'LIVE SPONSOR SPOT',
};
window._artGallery = [];
window._artState = { mode: 'gpu_gallery', pieceId: null, fullscreen: false, ditherOverlay: false, rotateSec: 18 };
window._artIdx = 0;
window._adsState = null;
window._cornerAdIdx = 0;
window._lastCornerAdId = '';
window._activeAdBanner = null;
window._activeAdBreak = null;

function updateStageBadge() {
  const el = document.getElementById('stageContextBadge');
  if (!el) return;
  const sc = window._activeScene || 'bridge';
  el.textContent = window._stageContext[sc] || 'TESLA T4 · 15GB';
}

function renderPbrActive() {
  const mats = window._gpuMaterials || [];
  if (!mats.length) return;
  let idx = window._gpuMatIdx % mats.length;
  let pinned = false;
  if (window._pbrPin) {
    const found = mats.findIndex((item) => item.slug === window._pbrPin || item.folder === window._pbrPin);
    if (found >= 0) { idx = found; pinned = true; }
  }
  const m = mats[idx];
  document.getElementById('imgAlbedo').src = m.albedoUrl;
  if (m.normalUrl) document.getElementById('imgNormal').src = m.normalUrl;
  if (m.roughUrl) document.getElementById('imgRough').src = m.roughUrl;
  window.setPbrTexture(m.albedoUrl, m.normalUrl);
  const matTitle = m.displayName || ((m.meta && m.meta.material) ? m.meta.material : m.folder);
  document.getElementById('gpuMatTitle').textContent = matTitle;
  document.getElementById('gpuMetaTag').textContent = pinned ? 'PINNED · QUEST 3S' : 'QUEST 3S · 1024²';
  document.getElementById('gpuMatIdx').textContent = (idx + 1) + '/' + mats.length;
  window._stageContext.bridge = ((m.meta && m.meta.gpu) ? m.meta.gpu : 'TESLA T4').toUpperCase() + ' · ' + Math.round(((m.meta && m.meta.vram_mb) || 14912) / 1024) + 'GB';
  updateStageBadge();

  // Render 3x2 Thumbnail Gallery paging cleanly across ALL unique PBR packs (zero duplicates)
  const pageStart = Math.floor(idx / 6) * 6;
  let six = mats.slice(pageStart, pageStart + 6);
  if (six.length < 6 && mats.length >= 6) {
    six = mats.slice(mats.length - 6);
  }
  const activeFolder = m.folder;
  const sig = six.map((x) => x.folder).join('|') + '#' + activeFolder + '#' + mats.length + '#' + window._gpuTotalRuns;
  if (sig !== lastGallerySig) {
    lastGallerySig = sig;
    document.getElementById('galleryTitle').textContent = 'QUEST 3S · ' + mats.length + ' UNIQUE PBR PACKS';
    const runsBadge = document.getElementById('galleryRunsBadge');
    if (runsBadge) runsBadge.textContent = (window._gpuTotalRuns || mats.length) + ' FORGED · $0 IDLE';
    document.getElementById('pbrGallery').innerHTML = six.map((item) => {
      const label = item.shortName || item.displayName || item.slug || item.folder;
      const activeCls = item.folder === activeFolder ? ' is-active' : '';
      return '<div class="pbr-thumb' + activeCls + '">'
        + '<img src="' + esc(item.albedoUrl) + '" alt="' + esc(label) + '">'
        + '<span>' + esc(label) + '</span>'
        + '</div>';
    }).join('');
  }
}

function renderVelocity(d) {
  const v = d.velocity;
  if (!v) return;
  const buckets = v.buckets || [];
  const maxVal = Math.max(1, ...buckets.map((b) => Number(b.total || 0)));
  document.getElementById('vel24hBadge').textContent = (v.runs24h || 0) + ' RUNS · ' + (v.prs24h || 0) + ' PRS';
  document.getElementById('velPeakLabel').textContent = 'PEAK ' + maxVal + '/2H';
  document.getElementById('velBars').innerHTML = buckets.map((b) => {
    const tot = Number(b.total || 0);
    const prN = Number(b.pr || 0);
    const pct = tot > 0 ? Math.max(12, Math.round((tot / maxVal) * 100)) : 5;
    const prPct = tot > 0 && prN > 0 ? Math.min(82, Math.max(18, Math.round((prN / tot) * 100))) : 0;
    const prSeg = prPct > 0 ? ('<div class="vel-seg-pr" style="height:' + prPct + '%"></div>') : '';
    return '<div class="vel-col">'
      + '<span class="vel-val">' + (tot > 0 ? tot : '') + '</span>'
      + '<div class="vel-bar-wrap"><div class="vel-bar-stack" style="height:' + pct + '%">' + prSeg + '<div class="vel-seg-ok"></div></div></div>'
      + '<span class="vel-lbl">' + esc(b.label) + '</span>'
      + '</div>';
  }).join('');

  const ci = v.ciHeals || {};
  document.getElementById('velCiBadge').textContent = (ci.failing || 0) + ' FAILING';
  document.getElementById('velCiMain').textContent = (ci.repos || 371) + ' Repos · ' + (ci.ciWorkflows || 66) + ' CI';
  document.getElementById('velCiSub').textContent = (ci.total || 0) + ' heal events logged · 100% green monitor';

  const pa = v.prAudits || {};
  document.getElementById('velAuditBadge').textContent = (pa.total || 0) + ' AUDITED';
  document.getElementById('velAuditMain').textContent = (pa.merged || 0) + ' Merged · ' + (pa.held || 0) + ' Held';
  const latestAudit = (pa.recent && pa.recent[0]) ? (pa.recent[0].repo + ' #' + pa.recent[0].pr_number + ' (' + pa.recent[0].verdict + ')') : 'Autonomous PR verification active';
  document.getElementById('velAuditSub').textContent = latestAudit;

  const trackCnt = (d.fleet && d.fleet.length) || 12;
  const uniquePbr = (d.gpuMaterials && d.gpuMaterials.length) || 0;
  document.getElementById('velFleetBadge').textContent = trackCnt + ' TRACKS';
  document.getElementById('velFleetMain').textContent = uniquePbr + ' PBR Packs · 440 CLIs';
  document.getElementById('velFleetSub').textContent = (d.totalRuns || 0) + ' total runs · ' + (d.prTotal || 0) + ' GitHub PRs';
  window._stageContext.velocity = (v.runs24h || 0) + ' RUNS/24H · ' + (ci.failing || 0) + ' FAIL';
}

function renderEcosystem(d) {
  const apps = d.ecosystemApps || [];
  const box = document.getElementById('sceneEcosystem');
  if (!box || !apps.length) return;
  window._stageContext.ecosystem = apps.length + ' APPS · ANDROID + QUEST 3S';
  box.innerHTML = apps.slice(0, 8).map((app) => {
    const acc = app.accent === 'cyan' ? 'cyan' : (app.accent === 'em' ? 'em' : '');
    return '<div class="eco-tile ' + acc + '">'
      + '<div class="eco-top"><span class="eco-name">' + esc(app.name) + '</span><span class="eco-ver">' + esc(app.version) + ' · ' + esc(app.status || 'LIVE') + '</span></div>'
      + '<div class="eco-bot"><span class="eco-det">' + esc(app.detail || '') + '</span><span class="eco-plat">' + esc(app.platform || 'APP') + '</span></div>'
      + '</div>';
  }).join('');
}

let lastArtMiniSig = '';
let lastArtImgUrl = '';
function renderArtLab() {
  const gallery = window._artGallery || [];
  const st = window._artState || { mode: 'gpu_gallery', pieceId: null, fullscreen: false, ditherOverlay: false };
  const vp = document.getElementById('artViewport');
  const stageImg = document.getElementById('artStageImg');
  const stageCv = document.getElementById('artStageCanvas');
  const cin = document.getElementById('cinemaArtOverlay');
  const cinImg = document.getElementById('cinemaArtImg');
  const cinCv = document.getElementById('cinemaArtCanvas');
  if (!vp) return;

  vp.classList.toggle('dither-on', Boolean(st.ditherOverlay));
  const useProcedural = st.mode !== 'gpu_gallery';
  stageImg.style.display = useProcedural ? 'none' : 'block';
  stageCv.style.display = useProcedural ? 'block' : 'none';
  cinImg.style.display = useProcedural ? 'none' : 'block';
  cinCv.style.display = useProcedural ? 'block' : 'none';

  let idx = gallery.length ? (window._artIdx % gallery.length) : 0;
  if (st.pieceId && gallery.length) {
    const f = gallery.findIndex((g) => g.id === st.pieceId || g.folder === st.pieceId);
    if (f >= 0) idx = f;
  }
  const piece = gallery[idx] || {
    id: 'procedural',
    title: 'Generative Art Lab',
    subtitle: 'Audio-Reactive Shader Canvas',
    gpu: 'NVIDIA Quadro P1000',
    loopUrl: '',
  };

  if (!useProcedural && piece.loopUrl && piece.loopUrl !== lastArtImgUrl) {
    lastArtImgUrl = piece.loopUrl;
    stageImg.src = piece.loopUrl;
    cinImg.src = piece.loopUrl;
  }

  const modeLabels = {
    gpu_gallery: 'GPU RAYMARCH · ' + String(piece.gpu || 'QUADRO P1000').split('/')[0].toUpperCase(),
    clifford: 'LIVE PROCEDURAL · CLIFFORD STRANGE ATTRACTOR',
    mandala: 'LIVE PROCEDURAL · SACRED CYMATICS MANDALA',
    flow_silk: 'LIVE PROCEDURAL · LIQUID GOLD RIBBON FIELD',
  };
  document.getElementById('artModeBadge').textContent = modeLabels[st.mode] || modeLabels.gpu_gallery;
  document.getElementById('artIdxBadge').textContent = useProcedural ? '30 FPS LIVE' : ((idx + 1) + '/' + Math.max(1, gallery.length));
  document.getElementById('artTitle').textContent = useProcedural ? (modeLabels[st.mode].split('·')[1] || '').trim() : piece.title;
  document.getElementById('artSubtitle').textContent = useProcedural ? 'Beat-Synced & Voice-Reactive Procedural Ink' : piece.subtitle;
  document.getElementById('cinemaArtTitle').textContent = document.getElementById('artTitle').textContent;
  document.getElementById('cinemaArtSub').textContent = document.getElementById('artSubtitle').textContent;
  document.getElementById('cinemaGpuPill').textContent = modeLabels[st.mode] || 'QUADRO P1000 · GLSL';
  window._stageContext.art = useProcedural ? ('LIVE ' + st.mode.toUpperCase()) : (String(piece.gpu || 'QUADRO P1000').split('/')[0].toUpperCase() + ' · ' + gallery.length + ' WORKS');

  // Mini 3x2 gallery on right side of Scene 07
  const miniSig = gallery.map((g) => g.id).join('|') + '#' + piece.id;
  if (miniSig !== lastArtMiniSig && gallery.length) {
    lastArtMiniSig = miniSig;
    document.getElementById('artMiniGrid').innerHTML = gallery.slice(0, 6).map((g) =>
      '<div class="art-mini' + (g.id === piece.id ? ' active' : '') + '">'
      + '<img src="' + esc(g.stillUrl || g.loopUrl) + '" alt="' + esc(g.title) + '">'
      + '<span>' + esc(g.title.split(' ').slice(0, 2).join(' ')) + '</span>'
      + '</div>'
    ).join('');
  }

  cin.classList.toggle('show', Boolean(st.fullscreen));
}

function renderAdIntoSponsorStage(ad) {
  if (!ad) return;
  const st = document.getElementById('sceneSponsor');
  if (!st) return;
  st.className = 'scene-pane sponsor-stage accent-' + (ad.accent || 'gold') + (window._activeScene === 'sponsor' ? ' active' : '');
  document.getElementById('spTag').textContent = ad.tag || 'SPONSORED';
  document.getElementById('spBrand').textContent = ad.brand || 'PARTNER';
  document.getElementById('spHead').textContent = ad.headline || '';
  document.getElementById('spSub').textContent = ad.tagline || '';
  document.getElementById('spBullets').innerHTML = (ad.bullets || []).slice(0, 3).map((b) => '<span>✦ ' + esc(b) + '</span>').join('');
  document.getElementById('spCta').textContent = ad.cta || 'SCAN OR VISIT';
  document.getElementById('spUrl').textContent = ad.displayUrl || ad.url || '';
  if (ad.qrUrl) document.getElementById('spQr').src = ad.qrUrl;
  window._stageContext.sponsor = (ad.brand || 'SPONSOR').toUpperCase() + ' · SCAN QR';
}

function renderAds(adsData) {
  if (!adsData) return;
  window._adsState = adsData;

  // Ad Space 1: Corner Sponsor Dock in Right Rail
  const dock = document.getElementById('cornerAdDock');
  const cornerList = adsData.cornerAds || [];
  if (adsData.cornerEnabled && cornerList.length) {
    const ad = cornerList[window._cornerAdIdx % cornerList.length];
    dock.className = 'corner-ad show accent-' + (ad.accent || 'gold');
    document.getElementById('caTag').textContent = ad.tag || 'SPONSOR';
    document.getElementById('caBrand').textContent = ad.brand || '';
    document.getElementById('caHead').textContent = ad.headline || '';
    document.getElementById('caUrl').textContent = ad.displayUrl || '';
    if (ad.qrUrl) document.getElementById('caQr').src = ad.qrUrl;
    document.getElementById('cinemaSponsorTxt').textContent = (ad.brand || 'Zoth Studio') + ' · ' + (ad.displayUrl || 'zoth.nullai.tech');
    if (ad.id && ad.id !== window._lastCornerAdId) {
      window._lastCornerAdId = ad.id;
      fetch('/api/control/ads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'impression', id: ad.id }) }).catch(() => {});
    }
  } else {
    dock.className = 'corner-ad';
  }

  // Ad Space 2: Sponsored Lower-Third L-Bar Banner
  const ban = document.getElementById('adBannerBar');
  if (adsData.activeBanner && adsData.activeBanner.ad && adsData.activeBanner.expiresAt > Date.now()) {
    window._activeAdBanner = adsData.activeBanner;
    const a = adsData.activeBanner.ad;
    ban.className = 'ad-banner show accent-' + (a.accent || 'gold');
    document.getElementById('abTag').textContent = a.tag || 'SPONSORED';
    document.getElementById('abBrand').textContent = a.brand || '';
    document.getElementById('abUrl').textContent = a.displayUrl || '';
    document.getElementById('abHead').textContent = a.headline || '';
    document.getElementById('abSub').textContent = a.tagline || '';
    if (a.qrUrl) document.getElementById('abQr').src = a.qrUrl;
  } else {
    window._activeAdBanner = null;
    ban.className = 'ad-banner';
  }

  // Ad Space 3: Scene 08 Sponsor Stage + Optional Full-Screen Commercial Break Takeover
  const fs = document.getElementById('adBreakOverlay');
  if (adsData.activeBreak && adsData.activeBreak.ad && adsData.activeBreak.expiresAt > Date.now()) {
    window._activeAdBreak = adsData.activeBreak;
    const a = adsData.activeBreak.ad;
    renderAdIntoSponsorStage(a);
    if (adsData.activeBreak.fullScreen) {
      document.getElementById('adFsCard').className = 'ad-fs-card accent-' + (a.accent || 'gold');
      document.getElementById('adFsTag').textContent = a.tag || 'SPONSORED SPOT';
      document.getElementById('adFsBrand').textContent = a.brand || '';
      document.getElementById('adFsHead').textContent = a.headline || '';
      document.getElementById('adFsSub').textContent = a.tagline || '';
      document.getElementById('adFsBullets').innerHTML = (a.bullets || []).slice(0, 3).map((b) => '<div>◆ ' + esc(b) + '</div>').join('');
      document.getElementById('adFsCta').textContent = a.cta || 'SCAN OR VISIT';
      document.getElementById('adFsUrl').textContent = a.displayUrl || a.url || '';
      if (a.qrUrl) document.getElementById('adFsQr').src = a.qrUrl;
      fs.classList.add('show');
    } else {
      fs.classList.remove('show');
    }
  } else {
    window._activeAdBreak = null;
    fs.classList.remove('show');
    if (cornerList.length) renderAdIntoSponsorStage(cornerList[window._cornerAdIdx % cornerList.length]);
  }
}

// Live 30fps Audio-Reactive Procedural Digital Art Canvas Engine (Clifford / Mandala / Flow Silk)
(function initArtLabCanvas() {
  const cvStage = document.getElementById('artStageCanvas');
  const cvCin = document.getElementById('cinemaArtCanvas');
  if (!cvStage || !cvCin) return;
  const ctxS = cvStage.getContext('2d');
  const ctxC = cvCin.getContext('2d');
  let t = 0;
  let lastFrame = 0;

  function drawProcedural(ctx, W, H, mode) {
    const au = window._audioState || {};
    const bpm = Number(au.bpm || 84);
    const beat = Math.pow(0.5 + 0.5 * Math.sin(t * (bpm / 60) * Math.PI * 2), 2);
    const vLvl = au.speaking ? Math.max(0.3, Number(au.level || 0.5)) : 0.08;

    ctx.fillStyle = 'rgba(4, 7, 6, 0.16)';
    ctx.fillRect(0, 0, W, H);
    const cx = W * 0.5, cy = H * 0.5;

    if (mode === 'clifford') {
      const a = -1.72 + 0.24 * Math.sin(t * 0.22);
      const b = 1.65 + 0.22 * Math.cos(t * 0.19);
      const c = -0.82 + 0.28 * Math.sin(t * 0.14 + vLvl * 0.6);
      const d = -1.24 + 0.25 * Math.cos(t * 0.17);
      let x = 0.1, y = 0.1;
      const scale = Math.min(W, H) * 0.22;
      for (let i = 0; i < 1900; i++) {
        const nx = Math.sin(a * y) + c * Math.cos(a * x);
        const ny = Math.sin(b * x) + d * Math.cos(b * y);
        x = nx; y = ny;
        const px = cx + x * scale;
        const py = cy + y * scale;
        ctx.fillStyle = i % 3 === 0 ? 'rgba(244, 208, 111, 0.42)' : (i % 3 === 1 ? 'rgba(52, 211, 153, 0.36)' : 'rgba(56, 189, 248, 0.32)');
        ctx.fillRect(px, py, 1.8, 1.8);
      }
    } else if (mode === 'mandala') {
      ctx.save();
      ctx.translate(cx, cy);
      const petals = 12;
      const maxR = Math.min(W, H) * (0.40 + beat * 0.04 + vLvl * 0.05);
      for (let ring = 1; ring <= 4; ring++) {
        ctx.beginPath();
        const rBase = maxR * (ring / 4);
        for (let k = 0; k <= 180; k++) {
          const ang = (k / 180) * Math.PI * 2;
          const wave = Math.sin(ang * petals + t * (ring % 2 ? 1.4 : -1.2)) * (14 + vLvl * 24)
                     + Math.cos(ang * (petals * 0.5) - t * 2.1) * (8 + beat * 12);
          const rr = rBase + wave;
          const px = Math.cos(ang + t * 0.2 * ring) * rr;
          const py = Math.sin(ang + t * 0.2 * ring) * rr;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = ring === 4 ? 'rgba(244, 208, 111, 0.85)' : (ring === 3 ? 'rgba(56, 189, 248, 0.72)' : 'rgba(52, 211, 153, 0.65)');
        ctx.lineWidth = ring === 4 ? 2.2 : 1.4;
        ctx.stroke();
      }
      ctx.restore();
    } else {
      // flow_silk: Molten Gold & Emerald harmonic silk ribbons
      const ribbons = 14;
      for (let r = 0; r < ribbons; r++) {
        ctx.beginPath();
        const phase = r * 0.45 + t * 0.75;
        for (let x = 0; x <= W; x += 14) {
          const nx = x / W;
          const y = cy + Math.sin(nx * 5.2 + phase) * (H * 0.24 + vLvl * 32)
                       + Math.cos(nx * 9.5 - t * 1.1 + r * 0.3) * (18 + beat * 18);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = r % 3 === 0 ? 'rgba(244, 208, 111, 0.48)' : (r % 3 === 1 ? 'rgba(52, 211, 153, 0.40)' : 'rgba(56, 189, 248, 0.36)');
        ctx.lineWidth = r % 3 === 0 ? 2.4 : 1.5;
        ctx.stroke();
      }
    }
  }

  function tick(now) {
    requestAnimationFrame(tick);
    if (now - lastFrame < 42) return;
    const st = window._artState || {};
    if (st.mode === 'gpu_gallery') return;
    const showStage = window._activeScene === 'art';
    const showCin = Boolean(st.fullscreen);
    if (!showStage && !showCin) return;
    lastFrame = now;
    if (showStage) drawProcedural(ctxS, cvStage.width, cvStage.height, st.mode);
    if (showCin) drawProcedural(ctxC, cvCin.width, cvCin.height, st.mode);
    t += 0.036;
  }
  requestAnimationFrame(tick);
})();

async function poll() {
  try {
    const d = await fetch('/api/telemetry').then((r) => r.json());

    // Zero-downtime hot-reload when HUD server version or reloadNonce increments
    if (d.hudVersion) {
      if (bootHudVersion === null) bootHudVersion = d.hudVersion;
      else if (d.hudVersion !== bootHudVersion) { location.reload(); return; }
    }
    if (typeof d.reloadNonce === 'number') {
      if (bootReloadNonce === null) bootReloadNonce = d.reloadNonce;
      else if (d.reloadNonce !== bootReloadNonce) { location.reload(); return; }
    }

    document.getElementById('cpuVal').textContent = d.sys.load1.toFixed(2);
    document.getElementById('ramVal').textContent = d.sys.memUsedGb + ' / ' + d.sys.memTotalGb + 'G';
    document.getElementById('diskVal').textContent = d.sys.diskPct + '%';
    document.getElementById('uptimeVal').textContent = d.sys.uptimeText;
    const totRunsEl = document.getElementById('totalRunsVal');
    if (totRunsEl) totRunsEl.textContent = String(d.totalRuns || 0);
    document.getElementById('clockTime').textContent = d.etTime;
    document.getElementById('clockDate').textContent = d.etDate;
    drawSparkline(d.sys.load1);

    if (Array.isArray(d.fleet) && d.fleet.length) {
      latestFleet = d.fleet;
      window._topoState.trackCount = d.fleet.length;
      renderFleet();
    }

    window._gpuTotalRuns = Number(d.gpuTotalRuns || 0);
    window._pbrPin = d.pbrPin || null;
    window._gpuMaterials = d.gpuMaterials || (d.latestGpu ? [d.latestGpu] : []);
    window._artGallery = d.artGallery || [];
    if (d.artState) window._artState = d.artState;
    renderPbrActive();
    renderVelocity(d);
    renderEcosystem(d);
    renderArtLab();
    if (d.ads) renderAds(d.ads);

    const toast = document.getElementById('shipToast');
    if (d.alert && d.alert.title) {
      window._activeAlert = d.alert;
      const badgeEl = document.getElementById('toastBadge');
      if (badgeEl) badgeEl.textContent = d.alert.badge || 'BREAKING SHIP';
      document.getElementById('toastTitle').textContent = d.alert.title;
      document.getElementById('toastDetail').textContent = d.alert.detail || '';
      const st = d.alert.style || 'gold';
      toast.className = 'ship-toast show style-' + st;
    } else {
      window._activeAlert = null;
      toast.className = 'ship-toast';
    }

    const qTotal = (d.readmeStats || []).filter((x) => x.status === 'pending' || x.status === 'pr_opened' || x.status === 'done').reduce((s, x) => s + Number(x.c), 0) || 76;
    const qDone = (d.readmeStats || []).filter((x) => x.status === 'pr_opened' || x.status === 'done').reduce((s, x) => s + Number(x.c), 0);
    document.getElementById('qFill').style.width = Math.max(4, Math.round((qDone / qTotal) * 100)) + '%';
    document.getElementById('qPct').textContent = qDone + ' / ' + qTotal + ' REPOS';
    document.getElementById('fReadme').textContent = qDone + '/' + qTotal;
    setRing('ringReadme', 'pctReadme', qDone / qTotal);

    const qaTotal = (d.qaStats || []).reduce((s, x) => s + Number(x.c), 0) || 50;
    const qaDone = (d.qaStats || []).filter((x) => x.status === 'pr_opened' || x.status === 'done').reduce((s, x) => s + Number(x.c), 0);
    document.getElementById('fQa').textContent = qaDone + '/' + qaTotal;
    setRing('ringQa', 'pctQa', qaDone / qaTotal);

    const pa = (d.velocity && d.velocity.prAudits) ? d.velocity.prAudits : { total: 0, merged: 0 };
    const auditRatio = pa.total > 0 ? (pa.merged / pa.total) : 1;
    const fAud = document.getElementById('fAudits');
    if (fAud) fAud.textContent = pa.merged + '/' + pa.total;
    const fAudSub = document.getElementById('fAuditsSub');
    if (fAudSub) fAudSub.textContent = pa.merged + ' Auto-Merged';
    setRing('ringAudits', 'pctAudits', auditRatio);

    // Live 8-Endpoint Site Sentinel Matrix (Scene 2 + Panel 05)
    let okN = 0, avgMs = 0, siteTotal = 0;
    if (d.sites && d.sites.length) {
      siteTotal = d.sites.length;
      okN = d.sites.filter((s) => s.ok).length;
      avgMs = Math.round(d.sites.reduce((acc, s) => acc + (s.latency_ms || 0), 0) / d.sites.length);
      document.getElementById('stackBadge').textContent = okN + '/' + siteTotal + ' · ' + avgMs + 'MS';
      window._stageContext.empire = okN + '/' + siteTotal + ' HTTP 200 · ' + avgMs + 'MS AVG';
      const allSites = d.sites.slice(0, 8);
      document.getElementById('propsList').innerHTML = allSites.map((s) =>
        '<div class="prop-row"><b>' + esc(s.domain) + '</b><span>● ' + s.status + ' · ' + s.latency_ms + 'ms</span></div>'
      ).join('');
      document.getElementById('sceneEmpire').innerHTML = allSites.map((s) => {
        const ms = Number(s.latency_ms || 0);
        const rawHist = (Array.isArray(s.history) && s.history.length >= 2) ? s.history.map(Number) : [Math.max(20, ms - 12), ms];
        const minV = Math.min(...rawHist) - 18;
        const maxV = Math.max(...rawHist) + 18;
        const span = Math.max(24, maxV - minV);
        const coords = rawHist.map((v, idx) => {
          const x = (idx / Math.max(1, rawHist.length - 1)) * 84 + 2;
          const y = 12.2 - ((v - minV) / span) * 10.2;
          return [x, y];
        });
        const pts = coords.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
        const areaPts = '2,13.5 ' + pts + ' ' + coords[coords.length - 1][0].toFixed(1) + ',13.5';
        const lastPt = coords[coords.length - 1];
        const speedCls = ms < 300 ? 'fast' : (ms <= 500 ? 'mid' : 'slow');
        const strokeCol = speedCls === 'fast' ? '#34D399' : (speedCls === 'mid' ? '#F4D06F' : '#38BDF8');
        const dotCls = !s.ok ? 'err' : (ms > 500 ? 'warn' : '');
        const barPct = Math.max(18, Math.min(100, Math.round(100 - (ms / 11))));
        const sslHtml = s.ssl_days >= 0
          ? '<span class="' + (s.ssl_days < 21 ? 'ssl-low' : 'ssl-ok') + '">SSL ' + s.ssl_days + 'd</span>'
          : '<span class="ssl-ok">SSL OK</span>';
        const isApi = s.kind === 'api' || String(s.domain || '').startsWith('api.');
        const seoPill = isApi
          ? '<span class="seo-pill api">API 200 OK</span>'
          : (s.json_ld && s.robots === 200
            ? '<span class="seo-pill pass">SEO/AEO PASS</span>'
            : '<span class="seo-pill warn">AUDIT</span>');
        const sparkSvg = '<svg class="site-spark" viewBox="0 0 88 14" aria-hidden="true">'
          + '<polygon fill="' + strokeCol + '" fill-opacity="0.18" points="' + areaPts + '"/>'
          + '<polyline fill="none" stroke="' + strokeCol + '" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" points="' + pts + '"/>'
          + '<circle cx="' + lastPt[0].toFixed(1) + '" cy="' + lastPt[1].toFixed(1) + '" r="1.9" fill="#FFFDF5" stroke="' + strokeCol + '" stroke-width="0.9"/>'
          + '</svg>';
        const avgHist = rawHist.reduce((acc, v) => acc + v, 0) / rawHist.length;
        const deltaMs = Math.round(ms - avgHist);
        const deltaHtml = Math.abs(deltaMs) >= 4
          ? '<span class="lat-delta ' + (deltaMs < 0 ? 'good' : 'bad') + '">' + (deltaMs > 0 ? '+' : '') + deltaMs + 'ms</span>'
          : '';
        return '<div class="site-tile">'
          + '<div class="site-tile-top"><span class="site-dom"><i class="site-dot ' + dotCls + '"></i><b>' + esc(s.domain) + '</b></span><span class="site-lat ' + speedCls + '">HTTP ' + s.status + ' · ' + ms + 'ms' + deltaHtml + '</span></div>'
          + '<div class="site-bar ' + speedCls + '"><div style="width:' + barPct + '%"></div></div>'
          + '<div class="site-tile-meta"><span class="site-meta-left">' + sslHtml + sparkSvg + '</span>' + seoPill + '</div>'
          + '</div>';
      }).join('');
    }
    if (d.laptop && d.laptop.devFree) {
      window._topoState.laptopSub = 'ZothOS Lab · ' + d.laptop.devFree + ' Free';
    }
    if (d.sceneMode) window._sceneMode = d.sceneMode;
    if (d.sceneCycleSec) window._sceneCycleMs = Math.max(8000, Number(d.sceneCycleSec) * 1000);

    const prCount = d.prTotal || (d.prs || []).length;
    document.getElementById('prBadge').textContent = prCount + ' SHIPPED';
    window._stageContext.forge = window._gpuMaterials.length + ' PBR · ' + prCount + ' PRS';
    window._stageContext.topology = '6 NODES · ' + ((d.fleet && d.fleet.length) || 12) + ' TRACKS';
    updateStageBadge();
    const prLimit = (d.ads && d.ads.cornerEnabled && (d.ads.cornerAds || []).length) ? 3 : 4;
    document.getElementById('prCards').innerHTML = (d.prs || []).slice(0, prLimit).map((p, idx) => {
      const shortUrl = p.pr_url.replace('https://github.com/', '');
      const latestTag = idx === 0 ? '<span class="latest-pill">LATEST</span>' : '<span style="color:var(--dim)">' + esc(p.track) + '</span>';
      return '<div class="pr-card' + (idx === 0 ? ' is-latest' : '') + '">'
        + '<div class="pr-top"><span class="chip gold">' + esc((p.engine || 'AGENT').toUpperCase()) + '</span>' + latestTag + '</div>'
        + '<div class="pr-repo">' + esc(p.target) + '</div>'
        + '<div class="pr-url">' + esc(shortUrl) + '</div>'
        + '</div>';
    }).join('');

    document.getElementById('streamLog').innerHTML = (d.runs || []).slice(0, 5).map((r) => {
      const isRun = r.status === 'running';
      const cls = isRun ? 'is-running' : (r.pr_url ? 'is-pr' : (r.track === 'colab-gpu' ? 'is-gpu' : ''));
      const ageStr = isRun ? 'NOW' : relAge(r.ts);
      const stLabel = isRun ? 'RUNNING' : (r.repeatCount > 1 ? (r.status.toUpperCase() + ' ×' + r.repeatCount) : r.status.toUpperCase());
      const msgText = r.line || (r.target + ' · ' + (r.summary || ''));
      return '<div class="log-row ' + cls + '">'
        + '<span class="log-track">' + esc(r.track) + '</span>'
        + '<span class="log-eng">' + esc(r.engine || 'AUTO') + '</span>'
        + '<span class="log-msg">' + esc(msgText) + '</span>'
        + '<span class="log-age">' + esc(ageStr) + '</span>'
        + '<span class="log-st">' + esc(stLabel) + '</span>'
        + '</div>';
    }).join('');

    if ((d.prs && d.prs.length) || d.tickerCustom) {
      const latestMat = (d.latestGpu && d.latestGpu.displayName) ? d.latestGpu.displayName : 'Quest 3S PBR';
      const prefix = d.tickerCustom ? ('LIVE BULLETIN: ' + d.tickerCustom + '   ◆   ') : '';
      const prLine = (d.prs || []).slice(0, 6).map((p) => p.target + ' → ' + p.pr_url.replace('https://github.com/', '')).join('   ◆   ');
      const line = prefix + 'LIVE SHIP LOG: ' + prLine
        + '   ◆   COLAB TESLA T4 GPU PBR FORGE: ' + latestMat + ' (' + window._gpuMaterials.length + ' UNIQUE PACKS)'
        + '   ◆   100% OPEN SOURCE TOOLS: zoth.nullai.tech · nullai.tech · nealfrazier.tech';
      document.getElementById('marqueeTrack').innerHTML = '<span>' + esc(line) + '</span><span>' + esc(line) + '</span>';
    }

    // Update shared Topology state from live telemetry
    window._topoState.load1 = d.sys.load1;
    window._topoState.memUsedGb = d.sys.memUsedGb;
    window._topoState.memTotalGb = d.sys.memTotalGb;
    window._topoState.uptime = d.sys.uptimeText;
    window._topoState.gpuCount = window._gpuMaterials.length;
    window._topoState.prTotal = prCount;
    window._topoState.qDone = qDone;
    window._topoState.qTotal = qTotal;
    window._topoState.siteOk = okN;
    window._topoState.siteTotal = siteTotal || 8;
    window._topoState.avgMs = avgMs;
    window._topoState.ffmpegEtime = (d.pipeline && d.pipeline.ffmpegEtime) ? d.pipeline.ffmpegEtime : '--';

    const rPill = document.getElementById('rundownPill');
    if (rPill) {
      if (d.rundown && d.rundown.active) {
        rPill.textContent = 'CUE ' + (d.rundown.stepIndex + 1) + '/' + d.rundown.totalSteps + ' · ' + d.rundown.remainingSec + 'S';
        rPill.classList.add('show');
      } else {
        rPill.classList.remove('show');
      }
    }
  } catch {}
}
poll();
setInterval(poll, 3500);
setInterval(() => {
  fleetPageIdx++;
  renderFleet();
}, 12000);

// 7. Snappy 400ms Co-Host Voice & Music Deck Poll
async function pollAudio() {
  try {
    const a = await fetch('/api/audio').then((r) => r.json());
    if (a.track) {
      document.getElementById('musicTitle').textContent = a.track.title || 'Midnight Sovereign';
      const cinTr = document.getElementById('cinemaTrackTxt');
      if (cinTr) cinTr.textContent = (a.track.title || 'Studio Radio') + ' · ' + (a.track.bpm || 84) + ' BPM';
      document.getElementById('musicSub').textContent = (a.track.genre || 'Lo-Fi') + ' · ' + (a.track.bpm || 84) + ' BPM';
      const prog = Math.max(0.04, Math.min(1, Number(a.track.progress || 0)));
      document.getElementById('musicFill').style.width = Math.round(prog * 100) + '%';
      window._audioState.bpm = Number(a.track.bpm || 84);
      window._audioState.trackProgress = prog;
      if (a.track.total) {
        window._audioState.trackTotal = Number(a.track.total);
        window._topoState.trackTotal = Number(a.track.total);
        document.getElementById('fTracks').textContent = a.track.total + ' TRK';
        const idxPad = String(a.track.index || 1).padStart(2, '0');
        const totPad = String(a.track.total || 12).padStart(2, '0');
        document.getElementById('trackIdx').textContent = idxPad + '/' + totPad;
        setRing('ringTracks', 'pctTracks', 1.0);
      } else {
        document.getElementById('fTracks').textContent = '12 TRK';
        setRing('ringTracks', 'pctTracks', 1.0);
      }
    }
    if (a.host) {
      const deck = document.getElementById('hostDeck');
      const pI = document.getElementById('pillIncog');
      const pG = document.getElementById('pillGhost');
      const sp = a.host.speaking ? a.host.speaker : null;
      window._audioState.speaking = Boolean(a.host.speaking);
      window._audioState.speaker = sp;
      window._audioState.level = Number(a.host.level || 0);

      deck.className = 'host-deck' + (sp === '1nc0gn30' ? ' talk-incog' : (sp === 'ghostbyte' ? ' talk-ghost' : (sp === 'announcer' ? ' talk-announcer' : '')));
      pI.className = 'host-pill' + ((sp === '1nc0gn30' || sp === 'announcer') ? ' active-gold' : '');
      pG.className = 'host-pill' + (sp === 'ghostbyte' ? ' active-cyan' : '');
      document.getElementById('capSpeaker').textContent = a.host.displayName || '1NC0GN30 × GHOSTBYTE';
      const roleShort = a.host.speaking
        ? (sp === 'ghostbyte' ? 'ON MIC · AI CO-HOST' : (sp === 'announcer' ? 'ON AIR · SPONSOR & NEWS' : 'ON MIC · STUDIO HOST'))
        : 'STANDBY · MUSIC BREAK';
      document.getElementById('capRole').textContent = roleShort;
      const capEl = document.getElementById('capText');
      if (a.host.line && capEl.textContent !== a.host.line) {
        capEl.classList.add('fade-swap');
        setTimeout(() => {
          capEl.textContent = a.host.line;
          capEl.classList.remove('fade-swap');
        }, 120);
      }

      const lvl = a.host.speaking ? Math.max(0.25, a.host.level || 0.5) : 0;
      const animVu = (el, active) => {
        Array.from(el.children).forEach((bar, i) => {
          const h = active ? Math.max(3, Math.round((3 + ((Math.sin(Date.now() * 0.02 + i * 1.7) + 1) * 0.5) * 9) * lvl)) : 3;
          bar.style.height = h + 'px';
        });
      };
      animVu(document.getElementById('vuIncog'), sp === '1nc0gn30');
      animVu(document.getElementById('vuGhost'), sp === 'ghostbyte');
    }
  } catch {}
}
pollAudio();
setInterval(pollAudio, 400);

// 8. 8-Scene Cinematic Auto-Director (01 BRIDGE .. 07 ART .. 08 AD)
const SCENES = ['bridge', 'empire', 'forge', 'topology', 'velocity', 'ecosystem', 'art', 'sponsor'];
let sceneTick = 0;
let sceneSwitchedAt = Date.now();

// Allow direct preview via ?scene=bridge|empire|forge|topology|velocity|ecosystem|art|sponsor
const urlScene = new URLSearchParams(location.search).get('scene');
if (urlScene && SCENES.includes(urlScene)) {
  window._forcedUrlScene = urlScene;
}

function applyScene(name) {
  if (!SCENES.includes(name)) return;
  if (window._activeScene !== name) sceneSwitchedAt = Date.now();
  window._activeScene = name;
  SCENES.forEach((sc) => {
    const cap = sc[0].toUpperCase() + sc.slice(1);
    const pane = document.getElementById('scene' + cap);
    const tab = document.getElementById('tab' + cap);
    if (pane) pane.classList.toggle('active', sc === name);
    if (tab) tab.classList.toggle('active', sc === name);
  });
  updateStageBadge();
}

if (window._forcedUrlScene) applyScene(window._forcedUrlScene);

setInterval(() => {
  // Update chyron, L-bar ad banner & commercial break live countdown bars
  const now = Date.now();
  const a = window._activeAlert;
  const tBar = document.getElementById('toastBar');
  if (a && a.expiresAt && tBar) {
    const total = Math.max(1000, a.expiresAt - (a.ts || (a.expiresAt - 25000)));
    const rem = Math.max(0, a.expiresAt - now);
    tBar.style.width = ((rem / total) * 100).toFixed(1) + '%';
    if (rem <= 0) {
      window._activeAlert = null;
      document.getElementById('shipToast').className = 'ship-toast';
    }
  }
  const ab = window._activeAdBanner;
  const abBar = document.getElementById('abBar');
  if (ab && ab.expiresAt && abBar) {
    const tot = Math.max(1000, ab.expiresAt - (ab.ts || (ab.expiresAt - 20000)));
    const rem = Math.max(0, ab.expiresAt - now);
    abBar.style.width = ((rem / tot) * 100).toFixed(1) + '%';
    if (rem <= 0) {
      window._activeAdBanner = null;
      document.getElementById('adBannerBar').className = 'ad-banner';
    }
  }
  const brk = window._activeAdBreak;
  if (brk && brk.expiresAt) {
    const tot = Math.max(1000, brk.expiresAt - (brk.ts || (brk.expiresAt - 24000)));
    const rem = Math.max(0, brk.expiresAt - now);
    const pct = ((rem / tot) * 100).toFixed(1) + '%';
    const b1 = document.getElementById('spBar');
    const b2 = document.getElementById('adFsBar');
    if (b1) b1.style.width = pct;
    if (b2) b2.style.width = pct;
    const tTxt = document.getElementById('adFsTimerTxt');
    if (tTxt) tTxt.textContent = 'AD BREAK · ' + Math.ceil(rem / 1000) + 'S';
    if (rem <= 0) {
      window._activeAdBreak = null;
      document.getElementById('adBreakOverlay').classList.remove('show');
    }
  }

  const bar = document.getElementById('sceneCountdownBar');
  const cycleMs = window._sceneCycleMs || 20000;
  if (window._forcedUrlScene) {
    applyScene(window._forcedUrlScene);
    if (bar) bar.style.width = '100%';
    return;
  }
  if (window._sceneMode && window._sceneMode !== 'auto') {
    applyScene(window._sceneMode);
    if (bar) bar.style.width = '100%';
    return;
  }
  const elapsed = Date.now() - sceneSwitchedAt;
  if (elapsed >= cycleMs) {
    sceneTick = (sceneTick + 1) % SCENES.length;
    applyScene(SCENES[sceneTick]);
  }
  if (bar) {
    const pct = Math.min(100, ((Date.now() - sceneSwitchedAt) / cycleMs) * 100);
    bar.style.width = pct.toFixed(1) + '%';
  }
}, 250);

setInterval(() => {
  if (!window._pbrPin && window._gpuMaterials.length > 1) {
    window._gpuMatIdx++;
    renderPbrActive();
  }
}, 14000);

setInterval(() => {
  if (window._artGallery.length > 1 && !(window._artState && window._artState.pieceId)) {
    window._artIdx++;
    renderArtLab();
  }
}, 18000);

setInterval(() => {
  if (window._adsState && (window._adsState.cornerAds || []).length > 1) {
    window._cornerAdIdx++;
    renderAds(window._adsState);
  }
}, 35000);

// 9. Instant SSE Director Sync (<50ms latency for /studio controls & zero-downtime reload)
try {
  const es = new EventSource('/api/events');
  es.onmessage = (ev) => {
    try {
      const msg = JSON.parse(ev.data || '{}');
      if (msg.type === 'reload') { location.reload(); return; }
      if (msg.type === 'scene' && msg.mode) {
        window._sceneMode = msg.mode;
        if (msg.cycleSec) window._sceneCycleMs = Math.max(8000, Number(msg.cycleSec) * 1000);
        if (msg.mode !== 'auto') applyScene(msg.mode);
      }
      poll();
    } catch {}
  };
} catch {}
</script>
</body></html>`;
