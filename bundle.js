// ============================================================
// BUNDLE JS — IRAN: Destin d'une Nation
// Fusionné depuis :
//   1. loader.js
//   2. audio.js
//   3. feedback.js
//   4. visual-effects.js
//   5. icon-enrichment.js
//   6. milestone-system.js
//   7. newspaper-system.js  ← système journal (corrigé & activé)
// ============================================================

// ════════════════════════════════════════════════════════════
// SECTION 1 — LOADER
// ════════════════════════════════════════════════════════════
// Loader script - progress bar animation

// Animate loading bar
(function(){
  var pct = 0;
  var iv = setInterval(function(){
    pct = Math.min(pct + Math.random()*8, 90);
    var bar = document.getElementById('_loading_bar');
    if(bar) bar.style.width = pct + '%';
    if(pct >= 90) clearInterval(iv);
  }, 200);
  window._loadingInterval = iv;
})();
// Global error catcher — affiche l erreur si ecran blanc
window.onerror = function(msg, src, line, col, err){
  var d = document.getElementById('_err_overlay');
  if(!d){
    d = document.createElement('div');
    d.id = '_err_overlay';
    d.style.cssText = 'position:fixed;top:0;left:0;right:0;background:#c0392b;color:#fff;padding:12px 16px;z-index:999999;font-family:monospace;font-size:13px;white-space:pre-wrap';
    document.body && document.body.appendChild(d);
  }
  d.textContent = 'ERREUR JS: ' + msg + '\nFichier: ' + src + '  Ligne: ' + line + ':' + col;
  return false;
};


// ════════════════════════════════════════════════════════════
// SECTION 2 — AUDIO TRACKS
// ════════════════════════════════════════════════════════════
const AUDIO_TRACKS = {
  aya: './assets/audio/aya.mpeg',
  shah: './assets/audio/shah.mpeg',
  dem: './assets/audio/dem.mpeg',
  interlude: './assets/audio/interlude.mpeg',
};

// ════════════════════════════════════════════════════════════
// SECTION 3 — FEEDBACK VISUEL
// ════════════════════════════════════════════════════════════
// ============================================================
// FEEDBACK VISUEL — IRAN: Destin d'une Nation
// v2 — texte aéré + feedback plus lent et lisible
// ============================================================

(function(){
'use strict';

// ── CSS ───────────────────────────────────────────────────
const CSS = `
/* ── Floating stat delta ── */
.vfx-delta {
  position: fixed;
  font-family: 'Cinzel', serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1px;
  pointer-events: none;
  z-index: 99999;
  text-shadow: 0 1px 6px rgba(0,0,0,0.9);
  white-space: nowrap;
  animation: vfx-float 2.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
}
.vfx-delta.pos { color: #52b788; }
.vfx-delta.neg { color: #e74c3c; }
.vfx-delta.neu { color: #c9a84c; }

@keyframes vfx-float {
  0%   { opacity: 0; transform: translateY(0px) scale(0.8); }
  12%  { opacity: 1; transform: translateY(-10px) scale(1.08); }
  60%  { opacity: 1; transform: translateY(-38px) scale(1); }
  100% { opacity: 0; transform: translateY(-60px) scale(0.9); }
}

/* ── Stat bar smooth transition ── */
.stat-fill {
  transition: width 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
}

/* ── Top-bar stat pulse ring ── */
.tb-stat.vfx-pulse-pos {
  animation: vfx-ring-pos 0.7s ease forwards;
}
.tb-stat.vfx-pulse-neg {
  animation: vfx-ring-neg 0.7s ease forwards;
}
@keyframes vfx-ring-pos {
  0%   { box-shadow: 0 0 0 0 rgba(82,183,136,0.7); }
  40%  { box-shadow: 0 0 0 7px rgba(82,183,136,0.3); background: rgba(82,183,136,0.1); }
  100% { box-shadow: 0 0 0 0 rgba(82,183,136,0); background: transparent; }
}
@keyframes vfx-ring-neg {
  0%   { box-shadow: 0 0 0 0 rgba(231,76,60,0.7); }
  40%  { box-shadow: 0 0 0 7px rgba(231,76,60,0.3); background: rgba(231,76,60,0.1); }
  100% { box-shadow: 0 0 0 0 rgba(231,76,60,0); background: transparent; }
}

/* ── Toast container ── */
#vfx-toast-container {
  position: fixed;
  bottom: 88px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column-reverse;
  gap: 6px;
  pointer-events: none;
  z-index: 99998;
  align-items: center;
  width: 380px;
}
.vfx-toast {
  background: rgba(8,6,4,0.94);
  border: 1px solid rgba(201,168,76,0.45);
  border-radius: 3px;
  padding: 9px 16px;
  font-family: 'Cinzel', serif;
  font-size: 11px;
  letter-spacing: 1.5px;
  color: #d4c5a9;
  display: flex;
  gap: 7px;
  flex-wrap: wrap;
  justify-content: center;
  animation: vfx-toast-in 0.3s ease forwards;
  max-width: 380px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0,0,0,0.6);
}
.vfx-toast.out {
  animation: vfx-toast-out 0.5s ease forwards;
}
@keyframes vfx-toast-in {
  from { opacity: 0; transform: translateY(12px) scale(0.95); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes vfx-toast-out {
  from { opacity: 1; transform: translateY(0) scale(1); }
  to   { opacity: 0; transform: translateY(-8px) scale(0.96); }
}
.vfx-toast-chip {
  padding: 2px 8px;
  border-radius: 2px;
  font-size: 11px;
}
.vfx-toast-chip.pos { background: rgba(82,183,136,0.15); color: #52b788; border: 1px solid rgba(82,183,136,0.3); }
.vfx-toast-chip.neg { background: rgba(231,76,60,0.15); color: #e74c3c; border: 1px solid rgba(231,76,60,0.3); }
.vfx-toast-chip.neu { background: rgba(201,168,76,0.12); color: #c9a84c; border: 1px solid rgba(201,168,76,0.25); }

/* ── Leader portrait shake ── */
@keyframes vfx-leader-shake {
  0%,100% { transform: translateX(0); }
  20% { transform: translateX(-3px) rotate(-1.5deg); }
  40% { transform: translateX(4px) rotate(1.5deg); }
  60% { transform: translateX(-2px); }
  80% { transform: translateX(2px); }
}
.vfx-leader-decision {
  animation: vfx-leader-shake 0.5s ease;
}

/* ── Next-turn button flash ── */
@keyframes vfx-btn-flash {
  0%   { box-shadow: none; }
  25%  { box-shadow: 0 0 24px 6px rgba(201,168,76,0.5); background: rgba(201,168,76,0.14); }
  100% { box-shadow: none; }
}
.vfx-nextbtn-flash {
  animation: vfx-btn-flash 1.0s ease forwards;
}

/* ── Screen flash overlay ── */
#vfx-screen-flash {
  position: fixed; inset: 0;
  pointer-events: none;
  z-index: 99997;
  opacity: 0;
}
.vfx-flash-red   { background: radial-gradient(ellipse at center, rgba(231,76,60,0.28) 0%, transparent 70%); }
.vfx-flash-gold  { background: radial-gradient(ellipse at center, rgba(201,168,76,0.22) 0%, transparent 70%); }
.vfx-flash-green { background: radial-gradient(ellipse at center, rgba(82,183,136,0.22) 0%, transparent 70%); }
@keyframes vfx-flash-anim {
  0%   { opacity: 0; }
  20%  { opacity: 1; }
  100% { opacity: 0; }
}

/* ── Focus bars ── */
.fn-progress-fill {
  box-shadow: 0 0 6px rgba(201,168,76,0.6);
  transition: width 0.7s cubic-bezier(0.34,1.56,0.64,1) !important;
  position: relative;
}
.fn-progress-fill::after {
  content: '';
  position: absolute;
  right: 0; top: 0;
  width: 8px; height: 100%;
  background: rgba(255,255,255,0.45);
  filter: blur(2px);
  border-radius: 2px;
}
#afb-fill {
  transition: width 0.7s cubic-bezier(0.34,1.56,0.64,1) !important;
  box-shadow: 0 0 10px rgba(201,168,76,0.5);
}
.faction-fill {
  transition: width 0.7s cubic-bezier(0.34,1.56,0.64,1) !important;
}

/* ── Log entry slide-in ── */
@keyframes vfx-log-in {
  from { opacity: 0; transform: translateX(-10px); }
  to   { opacity: 1; transform: translateX(0); }
}

/* ────────────────────────────────────────────────────────────
   POPUP BODY REFORMATTING
   Le texte de chaque popup est découpé en paragraphes aérés.
   La première phrase est mise en exergue (lead).
   ──────────────────────────────────────────────────────────── */
.popup-body {
  padding: 0 !important;
}
.vfx-popup-body-wrap {
  padding: 16px 24px 12px;
}
.vfx-lead {
  font-family: 'Cinzel', serif;
  font-size: 13px;
  color: #e8d5a3;
  letter-spacing: 0.5px;
  line-height: 1.6;
  margin-bottom: 10px;
  border-left: 2px solid rgba(201,168,76,0.5);
  padding-left: 12px;
}
.vfx-para {
  font-family: 'Crimson Pro', Georgia, serif;
  font-size: 14px;
  line-height: 1.8;
  color: #b8a990;
  margin-bottom: 8px;
}
.vfx-para:last-child { margin-bottom: 0; }
`;

// Inject CSS
const style = document.createElement('style');
style.id = 'vfx-styles';
style.textContent = CSS;
document.head.appendChild(style);

// DOM elements
const toastContainer = document.createElement('div');
toastContainer.id = 'vfx-toast-container';
document.body.appendChild(toastContainer);

const flashOverlay = document.createElement('div');
flashOverlay.id = 'vfx-screen-flash';
document.body.appendChild(flashOverlay);

// ── STAT META ─────────────────────────────────────────────
const STAT_LABELS = {
  stability:   'Stabilité',
  legitimacy:  'Légitimité',
  popularity:  'Popularité',
  economy:     'Économie',
  military:    'Militaire',
  religiosity: 'Religiosité',
  pp:          'PP',
  inflation:   'Inflation',
  unemployment:'Chômage',
  nuclear_program:    'Prog. Nucl.',
  nuclear_pressure:   'Pression Nuc.',
  nuclear_enrichment: 'Enrichissement',
  relations_usa:         'USA',
  relations_russia:      'Russie',
  relations_china:       'Chine',
  relations_israel:      'Israël',
  relations_europe:      'Europe',
  relations_saudiArabia: 'A.Saoudite',
  relations_hezbollah:   'Hezbollah',
  relations_iraq:        'Irak',
  factions_clergy:           'Clergé',
  factions_military:         'Armée',
  factions_reformists:       'Réformistes',
  factions_revolutionaries:  'Révolutionnaires',
  factions_bazaaris:         'Bazaaris',
  factions_royalists:        'Royalistes',
  factions_communists:       'Communistes',
};
const TOP_BAR_STATS = ['stability','legitimacy','popularity','economy','military','religiosity','pp'];

// ── HELPERS ───────────────────────────────────────────────
function screenFlash(type) {
  flashOverlay.className = 'vfx-flash-' + type;
  flashOverlay.style.animation = 'none';
  flashOverlay.offsetWidth;
  flashOverlay.style.animation = 'vfx-flash-anim 0.9s ease forwards';
}

function spawnDelta(x, y, value, label) {
  const cls = value > 0 ? 'pos' : value < 0 ? 'neg' : 'neu';
  const sign = value > 0 ? '+' : '';
  const el = document.createElement('div');
  el.className = 'vfx-delta ' + cls;
  el.textContent = sign + value + ' ' + label;
  el.style.left = (x - 44) + 'px';
  el.style.top  = y + 'px';
  document.body.appendChild(el);
  el.addEventListener('animationend', () => el.remove());
}

function spawnDeltaForStat(key, value) {
  if (!value || value === 0) return;
  const idx = TOP_BAR_STATS.indexOf(key);
  if (idx === -1) return;
  const els = document.querySelectorAll('.tb-stat');
  if (!els[idx]) return;
  const rect = els[idx].getBoundingClientRect();
  const offsetX = (Math.random() * 24) - 10;
  spawnDelta(rect.left + rect.width / 2 + offsetX, rect.top - 6, value, STAT_LABELS[key] || key);
  // Pulse
  els[idx].classList.remove('vfx-pulse-pos', 'vfx-pulse-neg');
  void els[idx].offsetWidth;
  els[idx].classList.add(value > 0 ? 'vfx-pulse-pos' : 'vfx-pulse-neg');
  els[idx].addEventListener('animationend', () => {
    els[idx].classList.remove('vfx-pulse-pos', 'vfx-pulse-neg');
  }, { once: true });
}

let _activeToast = null;
function showEffectsToast(effects) {
  if (!effects) return;
  const chips = [];
  for (const [k, v] of Object.entries(effects)) {
    if (!v || v === 0) continue;
    const label = STAT_LABELS[k];
    if (!label) continue;
    const sign = v > 0 ? '+' : '';
    const inverted = ['inflation','nuclear_pressure','unemployment'].includes(k);
    const cls = inverted ? (v > 0 ? 'neg' : 'pos') : (v > 0 ? 'pos' : 'neg');
    chips.push(`<span class="vfx-toast-chip ${cls}">${sign}${v} ${label}</span>`);
  }
  if (chips.length === 0) return;

  if (_activeToast) {
    const old = _activeToast;
    old.classList.add('out');
    setTimeout(() => old.remove(), 500);
  }

  const toast = document.createElement('div');
  toast.className = 'vfx-toast';
  toast.innerHTML = chips.join('');
  toastContainer.appendChild(toast);
  _activeToast = toast;

  setTimeout(() => {
    if (!toast.parentNode) return;
    toast.classList.add('out');
    setTimeout(() => { toast.remove(); if (_activeToast === toast) _activeToast = null; }, 500);
  }, 5000); // 5 secondes — bien visible
}

function flashNextTurnBtn() {
  const btn = document.getElementById('next-turn-btn');
  if (!btn) return;
  btn.classList.remove('vfx-nextbtn-flash');
  void btn.offsetWidth;
  btn.classList.add('vfx-nextbtn-flash');
  btn.addEventListener('animationend', () => btn.classList.remove('vfx-nextbtn-flash'), { once: true });
}

function shakeLeader() {
  const el = document.getElementById('lp-portrait');
  if (!el) return;
  el.classList.remove('vfx-leader-decision');
  void el.offsetWidth;
  el.classList.add('vfx-leader-decision');
  el.addEventListener('animationend', () => el.classList.remove('vfx-leader-decision'), { once: true });
}

function analyseEffects(eff) {
  if (!eff) return { mag: 0, polarity: 0 };
  let pos = 0, neg = 0;
  for (const [k, v] of Object.entries(eff)) {
    if (!v) continue;
    const inverted = ['inflation','nuclear_pressure','unemployment'].includes(k);
    const isGood = inverted ? v < 0 : v > 0;
    if (isGood) pos += Math.abs(v);
    else neg += Math.abs(v);
  }
  return { mag: pos + neg, polarity: pos - neg > 0 ? 1 : pos - neg < 0 ? -1 : 0 };
}

// ── TEXT FORMATTER ────────────────────────────────────────
// Transforms a dense body string into airy HTML paragraphs.
// Splits on sentence-ending punctuation to produce a bold lead
// and subsequent paragraphs.
function formatBodyText(rawText) {
  if (!rawText || typeof rawText !== 'string') return '';

  // Split into sentences on . ! ? followed by space or end
  const sentences = rawText
    .replace(/([.!?])\s+/g, '$1\n')
    .split('\n')
    .map(s => s.trim())
    .filter(Boolean);

  if (sentences.length === 0) return '';
  if (sentences.length === 1) {
    return `<div class="vfx-lead">${sentences[0]}</div>`;
  }

  // First sentence → lead/exergue
  let html = `<div class="vfx-lead">${sentences[0]}</div>`;

  // Group remaining sentences into paragraphs of ~2 sentences each
  const rest = sentences.slice(1);
  for (let i = 0; i < rest.length; i += 2) {
    const chunk = rest.slice(i, i + 2).join(' ');
    html += `<div class="vfx-para">${chunk}</div>`;
  }
  return html;
}

// ── PATCH applyEffects ────────────────────────────────────
function patchApplyEffects() {
  if (typeof window.applyEffects !== 'function') {
    setTimeout(patchApplyEffects, 200); return;
  }
  const _orig = window.applyEffects;

  window.applyEffects = function(eff) {
    if (!eff) { _orig(eff); return; }
    const G = window.G;
    const before = G ? {
      stability: G.stability, legitimacy: G.legitimacy, popularity: G.popularity,
      economy: G.economy, military: G.military, religiosity: G.religiosity, pp: G.pp,
    } : {};

    _orig(eff);

    const after = G ? {
      stability: G.stability, legitimacy: G.legitimacy, popularity: G.popularity,
      economy: G.economy, military: G.military, religiosity: G.religiosity, pp: G.pp,
    } : {};

    // Actual clipped deltas for top-bar stats
    const actualDeltas = {};
    for (const k of Object.keys(before)) {
      const d = Math.round((after[k] || 0) - (before[k] || 0));
      if (d !== 0) actualDeltas[k] = d;
    }
    // Pass-through non-topbar keys directly from input
    for (const [k, v] of Object.entries(eff)) {
      if (!v || v === 0) continue;
      if (k.startsWith('relations_') || k.startsWith('factions_') ||
          k === 'nuclear_program' || k === 'nuclear_enrichment' ||
          k === 'nuclear_pressure' || k === 'inflation' || k === 'unemployment') {
        actualDeltas[k] = v;
      }
    }

    setTimeout(() => {
      // Staggered floating deltas — 100ms apart so they don't all stack
      let delay = 0;
      for (const k of TOP_BAR_STATS) {
        if (actualDeltas[k]) {
          setTimeout(() => spawnDeltaForStat(k, actualDeltas[k]), delay);
          delay += 110;
        }
      }
      // Toast — show after all deltas started
      setTimeout(() => showEffectsToast(actualDeltas), delay + 80);

      // Screen flash + shake for big moments
      const { mag, polarity } = analyseEffects(actualDeltas);
      if (mag > 55) {
        screenFlash(polarity > 0 ? 'green' : polarity < 0 ? 'red' : 'gold');
        shakeLeader();
      }
      flashNextTurnBtn();
    }, 90);
  };
  console.log('[VFX] applyEffects patché.');
}

// ── PATCH popup body text ─────────────────────────────────
// Wraps the textContent of .popup-body into airy paragraphs
// after each popup is shown.
function patchPopupBody() {
  if (typeof window._renderEventPopup !== 'function' &&
      typeof window.showEventPopup !== 'function') {
    setTimeout(patchPopupBody, 200); return;
  }

  // Use a MutationObserver on #popup-overlay to catch every popup render
  const overlay = document.getElementById('popup-overlay');
  if (!overlay) { setTimeout(patchPopupBody, 300); return; }

  const observer = new MutationObserver(() => {
    const body = overlay.querySelector('.popup-body');
    if (!body || body.dataset.vfxFormatted) return;
    body.dataset.vfxFormatted = '1';

    const raw = body.textContent || '';
    if (!raw.trim()) return;

    // Replace textContent with formatted HTML
    const formatted = formatBodyText(raw);
    const wrap = document.createElement('div');
    wrap.className = 'vfx-popup-body-wrap';
    wrap.innerHTML = formatted;
    body.textContent = '';
    body.appendChild(wrap);
  });

  observer.observe(overlay, { childList: true, subtree: true });
  console.log('[VFX] popup body observer actif.');
}

// ── PATCH addLog ──────────────────────────────────────────
function patchAddLog() {
  if (typeof window.addLog !== 'function') {
    setTimeout(patchAddLog, 200); return;
  }
  const _origLog = window.addLog;
  window.addLog = function(msg, type) {
    _origLog(msg, type);
    setTimeout(() => {
      const logEl = document.getElementById('event-log');
      if (!logEl) return;
      const last = logEl.lastElementChild;
      if (last && !last.dataset.vfxAnimated) {
        last.dataset.vfxAnimated = '1';
        last.style.animation = 'vfx-log-in 0.35s ease forwards';
      }
    }, 15);
  };
  console.log('[VFX] addLog patché.');
}

// ── INIT ──────────────────────────────────────────────────
function init() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init); return;
  }
  setTimeout(() => {
    patchApplyEffects();
    patchPopupBody();
    patchAddLog();
    console.log('[VFX] Feedback visuel v2 initialisé.');
  }, 600);
}

init();
})();

// ════════════════════════════════════════════════════════════
// SECTION 4 — VISUAL EFFECTS ENGINE
// ════════════════════════════════════════════════════════════
// ============================================================
// VISUAL EFFECTS ENGINE - Particules et animations
// ============================================================

(function() {
'use strict';

// ── PARTICLE SYSTEM ──────────────────────────────────────
class ParticleSystem {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.init();
  }

  init() {
    // Créer un canvas pour les particules en arrière-plan
    this.canvas = document.createElement('canvas');
    this.canvas.id = 'particle-canvas';
    this.canvas.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
      opacity: 0.4;
    `;
    document.body.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  addParticle(x, y, color = '#c9a84c', count = 1) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 20,
        y: y,
        vx: (Math.random() - 0.5) * 2,
        vy: -Math.random() * 3 - 1,
        life: 1,
        decay: 0.01 + Math.random() * 0.01,
        size: Math.random() * 3 + 1,
        color: color
      });
    }
  }

  update() {
    this.particles = this.particles.filter(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05; // gravité
      p.life -= p.decay;
      return p.life > 0;
    });
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.particles.forEach(p => {
      this.ctx.globalAlpha = p.life;
      this.ctx.fillStyle = p.color;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fill();
      
      // Glow effect
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = p.color;
    });
    this.ctx.globalAlpha = 1;
    this.ctx.shadowBlur = 0;
  }

  animate() {
    this.update();
    this.draw();
    requestAnimationFrame(() => this.animate());
  }

  burst(x, y, color, count = 15) {
    this.addParticle(x, y, color, count);
  }
}

const particles = new ParticleSystem();

// ── CLICK EFFECTS ────────────────────────────────────────
function addClickEffect(element, color = '#c9a84c') {
  if (!element) return;
  
  element.addEventListener('click', (e) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX || (rect.left + rect.width / 2);
    const y = e.clientY || (rect.top + rect.height / 2);
    
    // Particules
    particles.burst(x, y, color, 12);
    
    // Onde de choc
    createRipple(x, y, color);
  });
}

function createRipple(x, y, color) {
  const ripple = document.createElement('div');
  ripple.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    width: 0;
    height: 0;
    border-radius: 50%;
    border: 2px solid ${color};
    pointer-events: none;
    z-index: 99999;
    transform: translate(-50%, -50%);
    animation: ripple-expand 0.6s ease-out forwards;
  `;
  
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple-expand {
      0% { width: 0; height: 0; opacity: 1; }
      100% { width: 100px; height: 100px; opacity: 0; }
    }
  `;
  document.head.appendChild(style);
  document.body.appendChild(ripple);
  
  ripple.addEventListener('animationend', () => {
    ripple.remove();
    style.remove();
  });
}

// ── HOVER EFFECTS ────────────────────────────────────────
function addHoverGlow(element) {
  if (!element) return;
  
  element.addEventListener('mouseenter', () => {
    element.style.filter = 'brightness(1.2) drop-shadow(0 0 20px rgba(201,168,76,0.6))';
  });
  
  element.addEventListener('mouseleave', () => {
    element.style.filter = '';
  });
}

// ── ICON ANIMATIONS ──────────────────────────────────────
function animateIcon(iconElement) {
  if (!iconElement) return;
  
  iconElement.style.animation = 'none';
  void iconElement.offsetWidth; // Force reflow
  iconElement.style.animation = 'icon-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
}

const iconAnimStyle = document.createElement('style');
iconAnimStyle.textContent = `
  @keyframes icon-pop {
    0% { transform: scale(1); }
    50% { transform: scale(1.3) rotate(10deg); }
    100% { transform: scale(1) rotate(0); }
  }
`;
document.head.appendChild(iconAnimStyle);

// ── PROGRESS BAR ANIMATION ──────────────────────────────
function animateProgressBar(bar, targetWidth) {
  if (!bar) return;
  
  // Effet de pulse pendant la progression
  bar.style.animation = 'progress-pulse 0.7s ease';
  
  setTimeout(() => {
    bar.style.animation = '';
  }, 700);
}

const progressStyle = document.createElement('style');
progressStyle.textContent = `
  @keyframes progress-pulse {
    0%, 100% { filter: brightness(1); }
    50% { filter: brightness(1.5) drop-shadow(0 0 15px rgba(201,168,76,0.8)); }
  }
`;
document.head.appendChild(progressStyle);

// ── FOCUS NODE ENHANCEMENTS ─────────────────────────────
function enhanceFocusNodes() {
  const focusNodes = document.querySelectorAll('.fn');
  
  focusNodes.forEach(node => {
    // Click effects sur les nodes disponibles
    if (node.classList.contains('available')) {
      addClickEffect(node, '#52b788');
      
      // Animation d'icon au survol
      node.addEventListener('mouseenter', () => {
        const icon = node.querySelector('.fn-icon');
        if (icon) animateIcon(icon);
      });
    }
    
    // Click effects sur tous les nodes
    addClickEffect(node, '#c9a84c');
    
    // Hover glow
    addHoverGlow(node);
  });
}

// ── BUTTON ENHANCEMENTS ─────────────────────────────────
function enhanceButtons() {
  // Next turn button
  const nextBtn = document.getElementById('next-turn-btn');
  if (nextBtn) {
    addClickEffect(nextBtn, '#c9a84c');
    nextBtn.addEventListener('click', () => {
      const rect = nextBtn.getBoundingClientRect();
      particles.burst(
        rect.left + rect.width / 2, 
        rect.top + rect.height / 2, 
        '#e8d5a3', 
        25
      );
    });
  }
  
  // Popup buttons
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('popup-btn')) {
      const isPrimary = e.target.classList.contains('primary');
      const color = isPrimary ? '#c9a84c' : '#7a6a52';
      addClickEffect(e.target, color);
    }
  });
}

// ── STAT CHANGES PARTICLES ──────────────────────────────
function createStatParticles(statElement, isPositive) {
  if (!statElement) return;
  
  const rect = statElement.getBoundingClientRect();
  const color = isPositive ? '#52b788' : '#e74c3c';
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  
  particles.burst(centerX, centerY, color, 8);
}

// ── BACKGROUND AMBIENT PARTICLES ────────────────────────
function createAmbientParticles() {
  setInterval(() => {
    // Créer des particules ambiantes aléatoires
    if (Math.random() < 0.3) {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      particles.addParticle(x, y, 'rgba(201,168,76,0.3)', 1);
    }
  }, 2000);
}

// ── LEADER PORTRAIT EFFECTS ─────────────────────────────
function enhanceLeaderPortrait() {
  const portrait = document.getElementById('lp-portrait');
  if (!portrait) return;
  
  portrait.addEventListener('mouseenter', () => {
    const rect = portrait.getBoundingClientRect();
    particles.burst(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      '#c9a84c',
      5
    );
  });
}

// ── EVENT LOG ANIMATIONS ────────────────────────────────
function enhanceEventLog() {
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.classList && node.classList.contains('el-entry')) {
          // Animation d'apparition
          node.style.animation = 'slide-in-left 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
          
          // Particules pour les événements positifs/négatifs
          if (node.classList.contains('positive')) {
            const rect = node.getBoundingClientRect();
            particles.addParticle(rect.left, rect.top + rect.height / 2, '#52b788', 3);
          } else if (node.classList.contains('negative')) {
            const rect = node.getBoundingClientRect();
            particles.addParticle(rect.left, rect.top + rect.height / 2, '#e74c3c', 3);
          }
        }
      });
    });
  });
  
  const eventLog = document.getElementById('event-log');
  if (eventLog) {
    observer.observe(eventLog, { childList: true });
  }
}

const slideStyle = document.createElement('style');
slideStyle.textContent = `
  @keyframes slide-in-left {
    0% { opacity: 0; transform: translateX(-30px); }
    100% { opacity: 1; transform: translateX(0); }
  }
`;
document.head.appendChild(slideStyle);

// ── POPUP ENHANCEMENTS ──────────────────────────────────
function enhancePopups() {
  const observer = new MutationObserver(() => {
    const popup = document.querySelector('.popup');
    if (popup && !popup.dataset.enhanced) {
      popup.dataset.enhanced = 'true';
      
      // Animation d'apparition
      popup.style.animation = 'popup-appear 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
      
      // Particules autour du popup
      const rect = popup.getBoundingClientRect();
      for (let i = 0; i < 20; i++) {
        setTimeout(() => {
          const angle = (i / 20) * Math.PI * 2;
          const x = rect.left + rect.width / 2 + Math.cos(angle) * 150;
          const y = rect.top + rect.height / 2 + Math.sin(angle) * 150;
          particles.addParticle(x, y, '#c9a84c', 1);
        }, i * 30);
      }
    }
  });
  
  const overlay = document.getElementById('popup-overlay');
  if (overlay) {
    observer.observe(overlay, { childList: true, subtree: true });
  }
}

const popupStyle = document.createElement('style');
popupStyle.textContent = `
  @keyframes popup-appear {
    0% { opacity: 0; transform: scale(0.8) translateY(-20px); }
    100% { opacity: 1; transform: scale(1) translateY(0); }
  }
`;
document.head.appendChild(popupStyle);

// ── PATCH applyEffects POUR PARTICULES ─────────────────
function patchApplyEffectsForParticles() {
  if (typeof window.applyEffects !== 'function') {
    setTimeout(patchApplyEffectsForParticles, 200);
    return;
  }
  
  const _orig = window.applyEffects;
  window.applyEffects = function(eff) {
    _orig(eff);
    
    // Créer des particules pour les changements de stats
    if (!eff) return;
    
    setTimeout(() => {
      const statElements = document.querySelectorAll('.tb-stat');
      const statKeys = ['stability', 'legitimacy', 'popularity', 'economy', 'military', 'religiosity', 'pp'];
      
      statKeys.forEach((key, idx) => {
        if (eff[key] && eff[key] !== 0 && statElements[idx]) {
          createStatParticles(statElements[idx], eff[key] > 0);
        }
      });
    }, 100);
  };
}

// ── INIT ────────────────────────────────────────────────
function init() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
    return;
  }
  
  setTimeout(() => {
    enhanceButtons();
    enhanceFocusNodes();
    enhanceLeaderPortrait();
    enhanceEventLog();
    enhancePopups();
    createAmbientParticles();
    patchApplyEffectsForParticles();
    
    // Re-enhance focus nodes après chaque render
    const observer = new MutationObserver(() => {
      enhanceFocusNodes();
    });
    
    const focusContainer = document.getElementById('focus-tree-content');
    if (focusContainer) {
      observer.observe(focusContainer, { childList: true, subtree: true });
    }
    
    console.log('[VFX] Visual effects engine initialisé.');
  }, 800);
}

init();

// Export pour usage externe
window.VisualEffects = {
  particles,
  addClickEffect,
  createRipple,
  animateIcon,
  createStatParticles
};

})();

// ════════════════════════════════════════════════════════════
// SECTION 5 — ICON ENRICHMENT
// ════════════════════════════════════════════════════════════
// ============================================================
// ICON ENRICHMENT SYSTEM - Icônes dynamiques et illustrées
// ============================================================

(function() {
'use strict';

// Mapping d'icônes enrichies par catégorie de focus
const ICON_MAPPINGS = {
  // Politique & Gouvernance
  'elections': '🗳️',
  'democracy': '⚖️',
  'parliament': '🏛️',
  'constitution': '📜',
  'reform': '🔄',
  'power': '👑',
  'authority': '⚡',
  'governance': '🎯',
  'leadership': '🎖️',
  
  // Économie
  'economy': '💰',
  'trade': '🚢',
  'oil': '🛢️',
  'industry': '🏭',
  'agriculture': '🌾',
  'investment': '📈',
  'sanctions': '🚫',
  'market': '🏪',
  'finance': '💵',
  'banking': '🏦',
  
  // Militaire & Sécurité
  'military': '⚔️',
  'army': '🪖',
  'navy': '⚓',
  'airforce': '✈️',
  'defense': '🛡️',
  'security': '🔒',
  'intelligence': '🕵️',
  'war': '💥',
  'peace': '🕊️',
  
  // Religion & Culture
  'religion': '🕌',
  'clergy': '👳',
  'islam': '☪️',
  'mosque': '🏛️',
  'culture': '🎭',
  'education': '📚',
  'university': '🎓',
  'media': '📺',
  'propaganda': '📢',
  
  // Relations internationales
  'diplomacy': '🤝',
  'treaty': '📝',
  'alliance': '🤝',
  'un': '🌐',
  'summit': '🏢',
  'embassy': '🏛️',
  'sanctions': '⛔',
  
  // Nucléaire
  'nuclear': '☢️',
  'enrichment': '⚛️',
  'reactor': '🏭',
  'warhead': '💣',
  'missile': '🚀',
  'bomb': '💥',
  
  // Social
  'protest': '✊',
  'riot': '🔥',
  'strike': '⚠️',
  'revolution': '⚡',
  'freedom': '🦅',
  'rights': '✊',
  'justice': '⚖️',
  'equality': '🟰',
  
  // Infrastructure
  'infrastructure': '🏗️',
  'construction': '🏗️',
  'transportation': '🚆',
  'energy': '⚡',
  'water': '💧',
  'electricity': '💡',
  'road': '🛣️',
  
  // Science & Tech
  'science': '🔬',
  'technology': '💻',
  'research': '🧪',
  'innovation': '💡',
  'space': '🚀',
  'satellite': '🛰️'
};

// Fonction pour enrichir les icônes des focus
function enrichFocusIcons() {
  const focusNodes = document.querySelectorAll('.fn');
  
  focusNodes.forEach(node => {
    const icon = node.querySelector('.fn-icon');
    const title = node.querySelector('.fn-title');
    const desc = node.querySelector('.fn-desc');
    
    if (!icon || !title) return;
    
    // Analyser le titre et la description pour trouver des mots-clés
    const text = (title.textContent + ' ' + (desc?.textContent || '')).toLowerCase();
    
    // Chercher des matches dans les mots-clés
    for (const [keyword, emoji] of Object.entries(ICON_MAPPINGS)) {
      if (text.includes(keyword)) {
        // Si l'icône actuelle est générique, la remplacer
        if (icon.textContent === '📋' || icon.textContent === '⚙️' || 
            icon.textContent === '🎯' || icon.textContent.length === 0) {
          icon.textContent = emoji;
          break;
        }
      }
    }
    
    // Ajouter un effet de brillance à l'icône
    addIconGlow(icon, node);
  });
}

// Ajouter un effet de brillance aux icônes
function addIconGlow(icon, parentNode) {
  if (!icon) return;
  
  // Wrapper pour l'effet de brillance
  if (!icon.parentElement.classList.contains('icon-glow-wrapper')) {
    const wrapper = document.createElement('div');
    wrapper.className = 'icon-glow-wrapper';
    wrapper.style.cssText = `
      position: relative;
      display: inline-block;
      filter: drop-shadow(0 4px 12px rgba(201,168,76,0.4));
    `;
    
    icon.parentElement.insertBefore(wrapper, icon);
    wrapper.appendChild(icon);
    
    // Effet de pulse pour les focus disponibles
    if (parentNode.classList.contains('available')) {
      wrapper.style.animation = 'icon-pulse 2s ease-in-out infinite';
    }
  }
}

const iconGlowStyle = document.createElement('style');
iconGlowStyle.textContent = `
  @keyframes icon-pulse {
    0%, 100% { 
      filter: drop-shadow(0 4px 12px rgba(201,168,76,0.4));
      transform: scale(1);
    }
    50% { 
      filter: drop-shadow(0 4px 20px rgba(201,168,76,0.8));
      transform: scale(1.1);
    }
  }
  
  .icon-glow-wrapper {
    transition: all 0.3s ease;
  }
  
  .fn:hover .icon-glow-wrapper {
    filter: drop-shadow(0 6px 20px rgba(201,168,76,0.7)) !important;
    transform: scale(1.15);
  }
  
  .fn.available:hover .icon-glow-wrapper {
    filter: drop-shadow(0 6px 25px rgba(82,183,136,0.8)) !important;
  }
`;
document.head.appendChild(iconGlowStyle);

// Créer des badges visuels pour les effets
function createVisualEffectBadges() {
  const focusNodes = document.querySelectorAll('.fn');
  
  focusNodes.forEach(node => {
    const effectsContainer = node.querySelector('.fn-effects');
    if (!effectsContainer) return;
    
    // Ajouter des icônes aux badges d'effets
    const chips = effectsContainer.querySelectorAll('.fn-eff-chip');
    chips.forEach(chip => {
      const text = chip.textContent.toLowerCase();
      
      // Mapper les effets à des icônes
      if (text.includes('stabilité') || text.includes('stability')) {
        chip.textContent = '🏛️ ' + chip.textContent;
      } else if (text.includes('économie') || text.includes('economy')) {
        chip.textContent = '💰 ' + chip.textContent;
      } else if (text.includes('militaire') || text.includes('military')) {
        chip.textContent = '⚔️ ' + chip.textContent;
      } else if (text.includes('légitimité') || text.includes('legitimacy')) {
        chip.textContent = '👑 ' + chip.textContent;
      } else if (text.includes('popularité') || text.includes('popularity')) {
        chip.textContent = '❤️ ' + chip.textContent;
      } else if (text.includes('religiosité') || text.includes('religiosity')) {
        chip.textContent = '🕌 ' + chip.textContent;
      } else if (text.includes('pp')) {
        chip.textContent = '⚡ ' + chip.textContent;
      }
      
      // Ajouter une animation au hover
      chip.addEventListener('mouseenter', () => {
        chip.style.transform = 'scale(1.15) translateY(-2px)';
        chip.style.transition = 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)';
      });
      
      chip.addEventListener('mouseleave', () => {
        chip.style.transform = 'scale(1) translateY(0)';
      });
    });
  });
}

// Créer un indicateur visuel de coût
function enhanceCostDisplay() {
  const focusNodes = document.querySelectorAll('.fn');
  
  focusNodes.forEach(node => {
    const costElement = node.querySelector('.fn-cost');
    if (!costElement) return;
    
    const text = costElement.textContent;
    
    // Ajouter l'icône PP
    if (text.includes('PP')) {
      costElement.innerHTML = '⚡ ' + text;
    }
    
    // Ajouter un effet brillant sur le badge de coût
    costElement.style.transition = 'all 0.3s ease';
    costElement.addEventListener('mouseenter', () => {
      costElement.style.boxShadow = '0 0 20px rgba(201,168,76,0.6)';
      costElement.style.transform = 'scale(1.1)';
    });
    
    costElement.addEventListener('mouseleave', () => {
      costElement.style.boxShadow = '';
      costElement.style.transform = 'scale(1)';
    });
  });
}

// Créer des tooltips enrichis au survol
function createEnrichedTooltips() {
  const focusNodes = document.querySelectorAll('.fn');
  
  focusNodes.forEach(node => {
    let tooltip = null;
    
    node.addEventListener('mouseenter', (e) => {
      if (!node.classList.contains('available')) return;
      
      const title = node.querySelector('.fn-title')?.textContent || '';
      const cost = node.querySelector('.fn-cost')?.textContent || '';
      
      tooltip = document.createElement('div');
      tooltip.className = 'enhanced-tooltip';
      tooltip.innerHTML = `
        <div style="font-weight: 700; margin-bottom: 4px; color: #52b788;">
          ✨ ${title}
        </div>
        <div style="font-size: 10px; color: #c9a84c;">
          ${cost}
        </div>
        <div style="font-size: 9px; margin-top: 4px; color: #7a6a52;">
          Cliquer pour activer
        </div>
      `;
      tooltip.style.cssText = `
        position: fixed;
        left: ${e.pageX + 15}px;
        top: ${e.pageY + 15}px;
        background: linear-gradient(135deg, rgba(12,10,8,0.98), rgba(20,16,12,0.95));
        border: 2px solid rgba(82,183,136,0.6);
        border-radius: 8px;
        padding: 10px 14px;
        z-index: 999999;
        pointer-events: none;
        box-shadow: 0 8px 30px rgba(0,0,0,0.9), 0 0 40px rgba(82,183,136,0.2);
        animation: tooltip-appear 0.2s ease;
        max-width: 250px;
      `;
      
      document.body.appendChild(tooltip);
    });
    
    node.addEventListener('mousemove', (e) => {
      if (tooltip) {
        tooltip.style.left = (e.pageX + 15) + 'px';
        tooltip.style.top = (e.pageY + 15) + 'px';
      }
    });
    
    node.addEventListener('mouseleave', () => {
      if (tooltip) {
        tooltip.remove();
        tooltip = null;
      }
    });
  });
}

const tooltipStyle = document.createElement('style');
tooltipStyle.textContent = `
  @keyframes tooltip-appear {
    0% { opacity: 0; transform: scale(0.9) translateY(-5px); }
    100% { opacity: 1; transform: scale(1) translateY(0); }
  }
`;
document.head.appendChild(tooltipStyle);

// Améliorer les barres de progression avec des indicateurs visuels
function enhanceProgressBars() {
  const progressBars = document.querySelectorAll('.fn-progress');
  
  progressBars.forEach(bar => {
    const fill = bar.querySelector('.fn-progress-fill');
    if (!fill) return;
    
    // Ajouter un indicateur de pourcentage
    const width = fill.style.width;
    if (width && parseFloat(width) > 0) {
      const percentage = parseFloat(width);
      
      // Créer un label de pourcentage
      const label = document.createElement('div');
      label.className = 'progress-percentage';
      label.textContent = Math.round(percentage) + '%';
      label.style.cssText = `
        position: absolute;
        right: 4px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 9px;
        font-weight: 700;
        color: #0a0805;
        text-shadow: 0 1px 2px rgba(255,255,255,0.3);
        pointer-events: none;
        z-index: 10;
      `;
      
      bar.style.position = 'relative';
      bar.appendChild(label);
    }
  });
}

// Ajouter des animations de "nouveau" pour les focus récemment débloqués
function highlightNewFocus() {
  const focusNodes = document.querySelectorAll('.fn.available');
  
  focusNodes.forEach(node => {
    if (!node.dataset.highlighted) {
      node.dataset.highlighted = 'true';
      
      // Créer un badge "NOUVEAU"
      const badge = document.createElement('div');
      badge.className = 'new-badge';
      badge.textContent = '✨ NOUVEAU';
      badge.style.cssText = `
        position: absolute;
        top: -8px;
        right: -8px;
        background: linear-gradient(135deg, #52b788, #3d8b6a);
        color: white;
        padding: 3px 8px;
        border-radius: 6px;
        font-size: 9px;
        font-weight: 900;
        letter-spacing: 1px;
        box-shadow: 0 3px 15px rgba(82,183,136,0.6);
        animation: badge-bounce 1s ease infinite;
        z-index: 10;
      `;
      
      node.style.position = 'relative';
      node.appendChild(badge);
      
      // Retirer le badge après 5 secondes
      setTimeout(() => {
        badge.style.animation = 'badge-fadeout 0.5s ease forwards';
        setTimeout(() => badge.remove(), 500);
      }, 5000);
    }
  });
}

const badgeStyle = document.createElement('style');
badgeStyle.textContent = `
  @keyframes badge-bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-4px); }
  }
  
  @keyframes badge-fadeout {
    0% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0.8); }
  }
`;
document.head.appendChild(badgeStyle);

// Init et observers
function init() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
    return;
  }
  
  setTimeout(() => {
    enrichFocusIcons();
    createVisualEffectBadges();
    enhanceCostDisplay();
    createEnrichedTooltips();
    enhanceProgressBars();
    highlightNewFocus();
    
    // Observer pour ré-enrichir après les updates
    const observer = new MutationObserver(() => {
      enrichFocusIcons();
      createVisualEffectBadges();
      enhanceCostDisplay();
      createEnrichedTooltips();
      enhanceProgressBars();
      highlightNewFocus();
    });
    
    const focusContainer = document.getElementById('focus-tree-content');
    if (focusContainer) {
      observer.observe(focusContainer, { childList: true, subtree: true });
    }
    
    console.log('[ICONS] Icon enrichment system initialisé.');
  }, 1000);
}

init();

})();

// ════════════════════════════════════════════════════════════
// SECTION 6 — MILESTONE SYSTEM
// ════════════════════════════════════════════════════════════
// ============================================================
// MILESTONE SYSTEM - Jalons visuels de progression
// ============================================================

(function() {
'use strict';

// ── DATABASE DES MILESTONES ────────────────────────────────
const MILESTONES = {
  // ═══ MILESTONES GÉNÉRAUX ═══
  first_focus: {
    id: 'first_focus',
    title: '🎯 Premier Pas',
    description: 'Vous avez activé votre premier focus national',
    icon: '🎯',
    rarity: 'common',
    check: () => G.completedFocuses && G.completedFocuses.length === 1
  },
  
  ten_focuses: {
    id: 'ten_focuses',
    title: '📋 Stratège Confirmé',
    description: 'Vous avez complété 10 focus nationaux',
    icon: '📋',
    rarity: 'uncommon',
    check: () => G.completedFocuses && G.completedFocuses.length >= 10
  },
  
  survived_5_years: {
    id: 'survived_5_years',
    title: '⏰ Survivant',
    description: '5 ans au pouvoir sans être renversé',
    icon: '⏰',
    rarity: 'uncommon',
    check: () => (G.year - G.startYear) >= 5
  },
  
  survived_20_years: {
    id: 'survived_20_years',
    title: '👑 Leader Historique',
    description: '20 ans au pouvoir — Une dynastie',
    icon: '👑',
    rarity: 'rare',
    check: () => (G.year - G.startYear) >= 20
  },
  
  max_stability: {
    id: 'max_stability',
    title: '🏛️ État de Droit',
    description: 'Stabilité maximale atteinte (100)',
    icon: '🏛️',
    rarity: 'rare',
    check: () => G.stability >= 100
  },
  
  max_economy: {
    id: 'max_economy',
    title: '💰 Boom Économique',
    description: 'Économie maximale atteinte (100)',
    icon: '💰',
    rarity: 'rare',
    check: () => G.economy >= 100
  },
  
  // ═══ MILESTONES PAR PATH ═══
  aya_nuclear_power: {
    id: 'aya_nuclear_power',
    title: '☢️ Puissance Atomique',
    description: 'L\'Iran possède l\'arme nucléaire',
    icon: '☢️',
    rarity: 'epic',
    path: 'aya',
    check: () => G.completedFocuses && G.completedFocuses.includes('aya_detonate_nuke')
  },
  
  aya_theocracy_complete: {
    id: 'aya_theocracy_complete',
    title: '🕌 République Islamique Éternelle',
    description: 'Toutes les réformes théocratiques complétées',
    icon: '🕌',
    rarity: 'legendary',
    path: 'aya',
    check: () => G.completedFocuses && 
      G.completedFocuses.includes('aya_velayat_faqih') &&
      G.completedFocuses.includes('aya_basij_expand') &&
      G.completedFocuses.includes('aya_export_revolution')
  },
  
  shah_monarchy_restored: {
    id: 'shah_monarchy_restored',
    title: '👑 Le Roi est de Retour',
    description: 'La monarchie Pahlavi a été restaurée',
    icon: '👑',
    rarity: 'epic',
    path: 'shah',
    check: () => G.completedFocuses && G.completedFocuses.includes('shah_coronation')
  },
  
  shah_modernization: {
    id: 'shah_modernization',
    title: '✨ Modernisation Complète',
    description: 'Iran séculier et moderne — Révolution Blanche 2.0',
    icon: '✨',
    rarity: 'legendary',
    path: 'shah',
    check: () => G.completedFocuses && 
      G.completedFocuses.includes('shah_secular_state') &&
      G.completedFocuses.includes('shah_womens_rights')
  },
  
  dem_first_election: {
    id: 'dem_first_election',
    title: '🗳️ Aube de la Démocratie',
    description: 'Première élection libre en Iran',
    icon: '🗳️',
    rarity: 'epic',
    path: 'dem',
    check: () => G.completedFocuses && G.completedFocuses.includes('dem_first_free_election')
  },
  
  dem_full_democracy: {
    id: 'dem_full_democracy',
    title: '🕊️ Démocratie Achevée',
    description: 'Iran démocratique avec toutes les libertés',
    icon: '🕊️',
    rarity: 'legendary',
    path: 'dem',
    check: () => G.completedFocuses && 
      G.completedFocuses.includes('dem_gender_equality') &&
      G.completedFocuses.includes('dem_free_press') &&
      G.completedFocuses.includes('dem_secular_constitution')
  },
  
  rep_peace_israel: {
    id: 'rep_peace_israel',
    title: '🕊️ Paix Historique',
    description: 'Traité de paix avec Israël signé',
    icon: '🕊️',
    rarity: 'epic',
    path: 'rep',
    check: () => G.completedFocuses && G.completedFocuses.includes('rep_peace_israel')
  },
  
  rep_western_alliance: {
    id: 'rep_western_alliance',
    title: '🤝 Alliance Occidentale',
    description: 'Iran intégré dans la sphère occidentale',
    icon: '🤝',
    rarity: 'legendary',
    path: 'rep',
    check: () => G.completedFocuses && 
      G.completedFocuses.includes('rep_nato_observer') &&
      G.completedFocuses.includes('rep_peace_israel')
  },
  
  // ═══ MILESTONES SPÉCIAUX ═══
  close_call: {
    id: 'close_call',
    title: '🩹 Échappé Belle',
    description: 'Survivre avec moins de 10% de stabilité',
    icon: '🩹',
    rarity: 'rare',
    check: () => G.stability > 0 && G.stability <= 10 && G.turn > 5
  },
  
  warmonger: {
    id: 'warmonger',
    title: '⚔️ Faucon de Guerre',
    description: 'Être en guerre avec 3 nations ou plus',
    icon: '⚔️',
    rarity: 'rare',
    check: () => {
      if (!G.wars) return false;
      let count = 0;
      for (let key in G.wars) {
        if (G.wars[key] && G.wars[key].active) count++;
      }
      return count >= 3;
    }
  },
  
  diplomat: {
    id: 'diplomat',
    title: '🤝 Maître Diplomate',
    description: 'Relations positives avec 5 grandes puissances',
    icon: '🤝',
    rarity: 'rare',
    check: () => {
      if (!G.relations) return false;
      let count = 0;
      const powers = ['usa', 'russia', 'china', 'europe', 'saudiArabia'];
      powers.forEach(p => {
        if (G.relations[p] && G.relations[p] >= 50) count++;
      });
      return count >= 5;
    }
  },
  
  oil_baron: {
    id: 'oil_baron',
    title: '🛢️ Baron du Pétrole',
    description: 'Production pétrolière maximale',
    icon: '🛢️',
    rarity: 'uncommon',
    check: () => G.oil && G.oil.production >= 90
  }
};

// ── SYSTÈME D'AFFICHAGE ────────────────────────────────────
let unlockedMilestones = new Set();

function checkMilestones() {
  for (const [id, milestone] of Object.entries(MILESTONES)) {
    // Si déjà débloqué, skip
    if (unlockedMilestones.has(id)) continue;
    
    // Vérifier le path si applicable
    if (milestone.path && milestone.path !== G.path) continue;
    
    // Vérifier la condition
    if (milestone.check()) {
      unlockMilestone(id);
    }
  }
}

function unlockMilestone(milestoneId) {
  const milestone = MILESTONES[milestoneId];
  if (!milestone) return;
  
  unlockedMilestones.add(milestoneId);
  
  // Afficher le toast de milestone
  showMilestoneToast(milestone);
  
  // Sauvegarder
  if (!G.milestones) G.milestones = [];
  G.milestones.push({
    id: milestoneId,
    turn: G.turn,
    year: G.year,
    title: milestone.title
  });
  
  // Son d'achievement
  playMilestoneSound(milestone.rarity);
  
  // Particules de célébration
  createMilestoneParticles(milestone.rarity);
}

function showMilestoneToast(milestone) {
  const toast = document.createElement('div');
  toast.className = `milestone-toast milestone-${milestone.rarity}`;
  
  toast.innerHTML = `
    <div class="milestone-icon">${milestone.icon}</div>
    <div class="milestone-content">
      <div class="milestone-rarity">${getRarityLabel(milestone.rarity)}</div>
      <div class="milestone-title">${milestone.title}</div>
      <div class="milestone-desc">${milestone.description}</div>
    </div>
  `;
  
  document.body.appendChild(toast);
  
  // Animation d'entrée
  setTimeout(() => {
    toast.classList.add('visible');
  }, 50);
  
  // Retrait automatique
  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => toast.remove(), 500);
  }, 5000);
}

function getRarityLabel(rarity) {
  const labels = {
    common: 'COMMUN',
    uncommon: 'PEU COMMUN',
    rare: 'RARE',
    epic: 'ÉPIQUE',
    legendary: 'LÉGENDAIRE'
  };
  return labels[rarity] || 'COMMUN';
}

function playMilestoneSound(rarity) {
  try {
    const soundFile = rarity === 'legendary' ? 'legendary.mp3' : 
                      rarity === 'epic' ? 'epic.mp3' : 'milestone.mp3';
    const audio = new Audio(`./assets/audio/${soundFile}`);
    audio.volume = 0.4;
    audio.play().catch(() => {});
  } catch(e) {}
}

function createMilestoneParticles(rarity) {
  if (!window.VisualEffects || !window.VisualEffects.particles) return;
  
  const colors = {
    common: '#b8a990',
    uncommon: '#52b788',
    rare: '#3498db',
    epic: '#9b59b6',
    legendary: '#f39c12'
  };
  
  const color = colors[rarity] || colors.common;
  const count = rarity === 'legendary' ? 40 : 
                rarity === 'epic' ? 30 : 20;
  
  // Burst central
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      window.VisualEffects.particles.burst(centerX, centerY, color, 8);
    }, i * 50);
  }
}

// ── AFFICHAGE DES MILESTONES ───────────────────────────────
window.showMilestones = function() {
  if (!G.milestones || G.milestones.length === 0) {
    alert('Aucun jalon débloqué pour le moment.');
    return;
  }
  
  const overlay = document.createElement('div');
  overlay.className = 'milestones-overlay';
  
  const panel = document.createElement('div');
  panel.className = 'milestones-panel';
  
  let html = '<h2>🏆 Jalons Débloqués</h2><div class="milestones-grid">';
  
  // Afficher les milestones débloqués
  G.milestones.forEach(item => {
    const milestone = MILESTONES[item.id];
    if (!milestone) return;
    
    html += `
      <div class="milestone-card milestone-${milestone.rarity}">
        <div class="milestone-card-icon">${milestone.icon}</div>
        <div class="milestone-card-rarity">${getRarityLabel(milestone.rarity)}</div>
        <div class="milestone-card-title">${milestone.title}</div>
        <div class="milestone-card-desc">${milestone.description}</div>
        <div class="milestone-card-date">Tour ${item.turn} - ${item.year}</div>
      </div>
    `;
  });
  
  // Afficher les milestones non débloqués (locked)
  for (const [id, milestone] of Object.entries(MILESTONES)) {
    if (unlockedMilestones.has(id)) continue;
    if (milestone.path && milestone.path !== G.path) continue;
    
    html += `
      <div class="milestone-card milestone-locked">
        <div class="milestone-card-icon">🔒</div>
        <div class="milestone-card-rarity">???</div>
        <div class="milestone-card-title">???</div>
        <div class="milestone-card-desc">Jalon verrouillé</div>
      </div>
    `;
  }
  
  html += '</div><button onclick="this.closest(\'.milestones-overlay\').remove()">Fermer</button>';
  
  panel.innerHTML = html;
  overlay.appendChild(panel);
  document.body.appendChild(overlay);
};

// ── STATS DE PROGRESSION ───────────────────────────────────
window.getMilestoneProgress = function() {
  const total = Object.keys(MILESTONES).filter(id => {
    const m = MILESTONES[id];
    return !m.path || m.path === G.path;
  }).length;
  
  const unlocked = unlockedMilestones.size;
  const percentage = Math.round((unlocked / total) * 100);
  
  return { unlocked, total, percentage };
};

// ── INIT ───────────────────────────────────────────────────
// Les patches nextTurn / applyFocus sont centralisés dans le
// BundleHooks global (défini plus bas dans le bundle)
function init() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
    return;
  }
  
  setTimeout(() => {
    // Enregistrer les callbacks dans le système de hooks central
    window._bundleOnNextTurn  = window._bundleOnNextTurn  || [];
    window._bundleOnApplyFocus = window._bundleOnApplyFocus || [];
    window._bundleOnNextTurn.push(() => { setTimeout(checkMilestones, 1000); });
    window._bundleOnApplyFocus.push(() => { setTimeout(checkMilestones, 1200); });
    
    // Premier check au démarrage
    setTimeout(checkMilestones, 2500);
    
    console.log('[MILESTONES] Milestone system initialisé.');
  }, 1000);
}

init();

// Export
window.MilestoneSystem = {
  check: checkMilestones,
  show: showMilestones,
  getProgress: getMilestoneProgress
};

})();

// ════════════════════════════════════════════════════════════
// SECTION 7 — NEWSPAPER SYSTEM
// ════════════════════════════════════════════════════════════
// ============================================================
// NEWSPAPER HEADLINE SYSTEM - Unes de journaux narratives
// ============================================================

(function() {
'use strict';

// ── DATABASE DES UNES DE JOURNAUX ──────────────────────────
const NEWSPAPER_HEADLINES = {
  // ═══ ÉVÉNEMENTS THÉOCRATIE / AYA PATH ═══
  'aya_khomeini_death': {
    paper: 'TEHRAN TIMES',
    date: 'Juin 1989',
    headline: 'LE GUIDE SUPRÊME EST MORT',
    subheadline: 'Khomeini s\'éteint à 86 ans — Des millions pleurent le fondateur',
    image: 'newspaper_khomeini_funeral.jpg', // Placeholder
    caption: 'Des millions d\'Iraniens dans les rues de Téhéran pour les funérailles',
    path: ['aya'],
    tone: 'solemn'
  },
  
  'aya_war_victory': {
    paper: 'KAYHAN INTERNATIONAL',
    date: 'Août 1988',
    headline: 'LA GUERRE EST FINIE',
    subheadline: 'L\'Iran accepte la résolution 598 — 8 ans de conflit avec l\'Irak',
    image: 'newspaper_iran_iraq_war_end.jpg',
    caption: 'Soldats iraniens célébrant le cessez-le-feu à la frontière',
    path: ['aya'],
    tone: 'relief'
  },

  'aya_nuclear_weapon': {
    paper: 'TEHRAN TIMES',
    date: 'Année en cours',
    headline: 'L\'IRAN REJOINT LE CLUB NUCLÉAIRE',
    subheadline: 'Premier test réussi — Le monde en état de choc',
    image: 'newspaper_nuclear_test.jpg',
    caption: 'Champignon atomique dans le désert du Dasht-e Kavir',
    path: ['aya'],
    tone: 'triumph'
  },

  'aya_usa_strikes': {
    paper: 'INTERNATIONAL HERALD TRIBUNE',
    date: 'Année en cours',
    headline: 'U.S. STRIKES IRAN',
    subheadline: 'Massive air campaign targets nuclear facilities',
    image: 'newspaper_usa_bombing.jpg',
    caption: 'Smoke rises over Natanz nuclear facility after American airstrikes',
    path: ['aya'],
    tone: 'crisis'
  },

  // ═══ ÉVÉNEMENTS SHAH / MONARCHIE PATH ═══
  'shah_restoration': {
    paper: 'THE PERSIAN CROWN',
    date: 'Année en cours',
    headline: 'LE SHAH EST DE RETOUR',
    subheadline: 'La monarchie restaurée après 40 ans d\'exil',
    image: 'newspaper_shah_coronation.jpg',
    caption: 'Cérémonie de couronnement au palais de Golestan',
    path: ['shah'],
    tone: 'celebration'
  },

  'shah_secularization': {
    paper: 'TEHRAN DAILY',
    date: 'Année en cours',
    headline: 'FIN DU VOILE OBLIGATOIRE',
    subheadline: 'L\'Iran embrasse la modernité — Réformes laïques majeures',
    image: 'newspaper_women_freedom.jpg',
    caption: 'Femmes iraniennes célébrant la liberté vestimentaire',
    path: ['shah'],
    tone: 'progressive'
  },

  'shah_civil_war': {
    paper: 'AL JAZEERA ENGLISH',
    date: 'Année en cours',
    headline: 'IRAN CIVIL WAR ERUPTS',
    subheadline: 'Revolutionary Guards refuse monarchy — Army splits',
    image: 'newspaper_civil_war.jpg',
    caption: 'Street battles in Tehran between royalist and revolutionary forces',
    path: ['shah'],
    tone: 'crisis'
  },

  // ═══ ÉVÉNEMENTS DÉMOCRATIE / DEM PATH ═══
  'dem_first_election': {
    paper: 'IRAN LIBRE',
    date: 'Année en cours',
    headline: 'PREMIÈRE ÉLECTION LIBRE EN 40 ANS',
    subheadline: 'Participation record — L\'Iran démocratique est né',
    image: 'newspaper_democracy_vote.jpg',
    caption: 'Files d\'attente devant les bureaux de vote à Téhéran',
    path: ['dem'],
    tone: 'hopeful'
  },

  'dem_women_equality': {
    paper: 'THE GUARDIAN',
    date: 'Année en cours',
    headline: 'IRAN ABOLISHES GENDER APARTHEID',
    subheadline: 'Equal rights enshrined in new constitution',
    image: 'newspaper_women_parliament.jpg',
    caption: 'Women celebrate majority win in Iranian parliament',
    path: ['dem'],
    tone: 'progressive'
  },

  'dem_eu_membership': {
    paper: 'EUROPEAN OBSERVER',
    date: 'Année en cours',
    headline: 'IRAN JOINS EUROPEAN UNION',
    subheadline: 'Historic integration — First Middle Eastern member state',
    image: 'newspaper_eu_iran.jpg',
    caption: 'Iranian and EU flags flying together at Brussels summit',
    path: ['dem'],
    tone: 'celebration'
  },

  'dem_clerical_coup': {
    paper: 'REUTERS',
    date: 'Année en cours',
    headline: 'CLERGY ATTEMPTS COUP D\'ÉTAT',
    subheadline: 'Hardliners storm parliament — Democracy under siege',
    image: 'newspaper_coup_attempt.jpg',
    caption: 'Armed clerics occupy Majlis building',
    path: ['dem'],
    tone: 'crisis'
  },

  // ═══ ÉVÉNEMENTS RÉPUBLIQUE / REP PATH ═══
  'rep_israel_peace': {
    paper: 'JERUSALEM POST',
    date: 'Année en cours',
    headline: 'PEACE WITH IRAN',
    subheadline: 'Historic treaty signed in Geneva — End of 70 years of enmity',
    image: 'newspaper_iran_israel_peace.jpg',
    caption: 'Iranian and Israeli leaders shake hands at peace ceremony',
    path: ['rep'],
    tone: 'historic'
  },

  'rep_nato_membership': {
    paper: 'NATO TIMES',
    date: 'Année en cours',
    headline: 'IRAN BECOMES NATO OBSERVER',
    subheadline: 'Western alliance extends to Persian Gulf',
    image: 'newspaper_nato_iran.jpg',
    caption: 'Iranian delegation at NATO headquarters in Brussels',
    path: ['rep'],
    tone: 'strategic'
  },

  'rep_tech_boom': {
    paper: 'WIRED MIDDLE EAST',
    date: 'Année en cours',
    headline: 'TEHRAN: NEW SILICON VALLEY',
    subheadline: 'Tech boom transforms Iran into startup powerhouse',
    image: 'newspaper_tech_hub.jpg',
    caption: 'Startup incubators flourish in Tehran\'s innovation district',
    path: ['rep'],
    tone: 'innovation'
  },

  // ═══ ÉVÉNEMENTS HISTORIQUES DATÉS ═══
  'hostage_crisis_1979': {
    paper: 'THE NEW YORK TIMES',
    date: 'Novembre 1979',
    headline: 'AMERICANS HELD HOSTAGE IN TEHRAN',
    subheadline: '52 diplomats seized as revolutionary students storm embassy',
    image: 'newspaper_hostage_crisis.jpg',
    caption: 'Blindfolded American hostages paraded before cameras',
    path: ['aya', 'shah', 'dem', 'rep'],
    tone: 'crisis'
  },

  'iraq_war_start': {
    paper: 'TEHRAN TIMES',
    date: 'Septembre 1980',
    headline: 'L\'IRAK ENVAHIT L\'IRAN',
    subheadline: 'Saddam lance une offensive massive — La guerre commence',
    image: 'newspaper_iraq_invasion.jpg',
    caption: 'Chars irakiens franchissant la frontière iranienne',
    path: ['aya', 'shah', 'dem', 'rep'],
    tone: 'war'
  },

  'green_movement_2009': {
    paper: 'BBC PERSIAN',
    date: 'Juin 2009',
    headline: 'WHERE IS MY VOTE?',
    subheadline: 'Millions protest election fraud — Green Revolution begins',
    image: 'newspaper_green_movement.jpg',
    caption: 'Sea of green in Tehran streets as protesters demand justice',
    path: ['aya', 'dem'],
    tone: 'uprising'
  },

  'stuxnet_2010': {
    paper: 'KAYHAN',
    date: 'Septembre 2010',
    headline: 'CYBERATTAQUE SUR NATANZ',
    subheadline: 'Virus américano-israélien détruit les centrifugeuses',
    image: 'newspaper_stuxnet.jpg',
    caption: 'Ingénieurs inspectant les dégâts à l\'installation nucléaire',
    path: ['aya'],
    tone: 'sabotage'
  },

  'arab_spring_2011': {
    paper: 'AL ARABIYA',
    date: 'Mars 2011',
    headline: 'ARAB SPRING SPREADS',
    subheadline: 'Tunisia, Egypt fall — Syria erupts — Region in turmoil',
    image: 'newspaper_arab_spring.jpg',
    caption: 'Tahrir Square packed with Egyptian protesters',
    path: ['aya', 'shah', 'dem', 'rep'],
    tone: 'revolution'
  },

  'jcpoa_2015': {
    paper: 'FINANCIAL TIMES',
    date: 'Juillet 2015',
    headline: 'IRAN NUCLEAR DEAL SIGNED',
    subheadline: 'Historic agreement ends decade of standoff',
    image: 'newspaper_jcpoa.jpg',
    caption: 'Foreign ministers celebrate breakthrough in Vienna',
    path: ['aya', 'dem'],
    tone: 'diplomatic'
  },

  'trump_withdrawal_2018': {
    paper: 'WASHINGTON POST',
    date: 'Mai 2018',
    headline: 'TRUMP KILLS IRAN DEAL',
    subheadline: 'U.S. withdraws from JCPOA — Sanctions return',
    image: 'newspaper_trump_jcpoa.jpg',
    caption: 'President Trump signs executive order reimposing sanctions',
    path: ['aya', 'dem'],
    tone: 'breakdown'
  },

  'soleimani_death_2020': {
    paper: 'TEHRAN TIMES',
    date: 'Janvier 2020',
    headline: 'SOLEIMANI ASSASSINÉ',
    subheadline: 'Frappe américaine tue le général des Qods — L\'Iran promet vengeance',
    image: 'newspaper_soleimani.jpg',
    caption: 'Des millions pleurent Soleimani dans les rues de Téhéran',
    path: ['aya'],
    tone: 'mourning'
  },

  // ═══ ÉVÉNEMENTS ÉCONOMIQUES ═══
  'oil_boom': {
    paper: 'OPEC BULLETIN',
    date: 'Année en cours',
    headline: 'OIL PRICES SURGE TO $150',
    subheadline: 'Iran reaps windfall as global energy crisis deepens',
    image: 'newspaper_oil_boom.jpg',
    caption: 'Oil rigs pumping at maximum capacity in Persian Gulf',
    path: ['aya', 'shah', 'dem', 'rep'],
    tone: 'prosperity'
  },

  'sanctions_collapse': {
    paper: 'BLOOMBERG',
    date: 'Année en cours',
    headline: 'IRANIAN ECONOMY IN FREEFALL',
    subheadline: 'Rial loses 80% value — Bread lines in major cities',
    image: 'newspaper_economic_crisis.jpg',
    caption: 'Long queues outside banks as currency collapses',
    path: ['aya', 'shah', 'dem', 'rep'],
    tone: 'crisis'
  }
};

// ── TRIGGERS AUTOMATIQUES ──────────────────────────────────
const AUTO_TRIGGERS = {
  'aya_khomeini_death': {
    condition: () => G.year === 1989 && G.turn >= 2 && G.path === 'aya',
    once: true
  },
  'aya_war_victory': {
    condition: () => G.year === 1988 && G.turn >= 3,
    once: true
  },
  'hostage_crisis_1979': {
    condition: () => G.year === 1979 && G.turn >= 4,
    once: true
  },
  'iraq_war_start': {
    condition: () => G.year === 1980 && G.turn >= 3,
    once: true
  },
  'green_movement_2009': {
    condition: () => G.year === 2009 && G.turn >= 2 && ['aya', 'dem'].includes(G.path),
    once: true
  },
  'stuxnet_2010': {
    condition: () => G.year === 2010 && G.turn >= 3 && G.nuclear?.program >= 20,
    once: true
  },
  'arab_spring_2011': {
    condition: () => G.year === 2011 && G.turn >= 2,
    once: true
  },
  'jcpoa_2015': {
    condition: () => G.year === 2015 && G.turn >= 2 && ['aya', 'dem'].includes(G.path),
    once: true
  },
  'soleimani_death_2020': {
    condition: () => G.year === 2020 && G.turn === 1 && G.path === 'aya',
    once: true
  }
};

// ── TRIGGERS PAR FOCUS COMPLÉTÉ ────────────────────────────
const FOCUS_TRIGGERS = {
  'aya_nuclear_weapon': ['aya_detonate_nuke', 'aya_thermonuclear'],
  'aya_usa_strikes': ['aya_usa_strikes_event'],
  'shah_restoration': ['shah_coronation'],
  'shah_secularization': ['shah_secular_state'],
  'shah_civil_war': ['shah_civil_war_event'],
  'dem_first_election': ['dem_first_free_election'],
  'dem_women_equality': ['dem_gender_equality'],
  'dem_eu_membership': ['dem_eu_integration'],
  'dem_clerical_coup': ['dem_clerical_coup_event'],
  'rep_israel_peace': ['rep_peace_israel'],
  'rep_nato_membership': ['rep_nato_observer'],
  'rep_tech_boom': ['rep_tech_hub'],
  'oil_boom': ['aya_petro_power', 'shah_oil_wealth'],
  'sanctions_collapse': ['aya_sanctions_heavy']
};

// ── SYSTÈME D'AFFICHAGE ────────────────────────────────────
let displayedHeadlines = new Set();

function showNewspaper(headlineId) {
  if (!NEWSPAPER_HEADLINES[headlineId]) return;
  if (displayedHeadlines.has(headlineId)) return;
  
  const data = NEWSPAPER_HEADLINES[headlineId];
  
  // Vérifier que le path correspond
  if (data.path && !data.path.includes(G.path)) return;
  
  displayedHeadlines.add(headlineId);
  
  // Créer l'overlay
  const overlay = document.createElement('div');
  overlay.className = 'newspaper-overlay';
  overlay.id = 'newspaper-overlay';
  
  // Créer le journal
  const newspaper = document.createElement('div');
  newspaper.className = `newspaper newspaper-${data.tone}`;
  
  // Date dynamique si "Année en cours"
  let displayDate = data.date;
  if (data.date === 'Année en cours') {
    displayDate = `${getMonthName(G.month)} ${G.year}`;
  }
  
  newspaper.innerHTML = `
    <div class="newspaper-masthead">
      <div class="newspaper-name">${data.paper}</div>
      <div class="newspaper-date">${displayDate}</div>
    </div>
    
    <div class="newspaper-content">
      <div class="newspaper-main-headline">${data.headline}</div>
      <div class="newspaper-subheadline">${data.subheadline}</div>
      
      <div class="newspaper-image-container">
        <img src="./assets/images/${data.image}" 
             alt="${data.headline}" 
             class="newspaper-image"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="newspaper-image-placeholder" style="display:none;">
          <div class="placeholder-icon">📰</div>
          <div class="placeholder-text">Image: ${data.image}</div>
        </div>
        <div class="newspaper-caption">${data.caption}</div>
      </div>
      
      <div class="newspaper-close-hint">
        Cliquer n'importe où pour continuer
      </div>
    </div>
  `;
  
  overlay.appendChild(newspaper);
  document.body.appendChild(overlay);
  
  // Animation d'entrée
  setTimeout(() => {
    overlay.classList.add('visible');
    newspaper.classList.add('visible');
  }, 50);
  
  // Son de journal (optionnel)
  playNewspaperSound();
  
  // Clic pour fermer
  overlay.addEventListener('click', () => {
    closeNewspaper(overlay);
  });
  
  // Sauvegarder dans l'historique
  if (!G.newspaperHistory) G.newspaperHistory = [];
  G.newspaperHistory.push({
    id: headlineId,
    turn: G.turn,
    year: G.year,
    headline: data.headline
  });
}

function closeNewspaper(overlay) {
  overlay.classList.remove('visible');
  setTimeout(() => {
    overlay.remove();
  }, 400);
}

function getMonthName(month) {
  const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
                  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
  return months[month - 1] || 'Janvier';
}

function playNewspaperSound() {
  // Son de journal (à implémenter si audio disponible)
  try {
    const audio = new Audio('./assets/audio/newspaper.mp3');
    audio.volume = 0.3;
    audio.play().catch(() => {});
  } catch(e) {}
}

// ── VÉRIFICATION AUTOMATIQUE ───────────────────────────────
function checkNewspaperTriggers() {
  // Vérifier les triggers automatiques
  for (const [headlineId, trigger] of Object.entries(AUTO_TRIGGERS)) {
    if (trigger.once && displayedHeadlines.has(headlineId)) continue;
    
    if (trigger.condition()) {
      setTimeout(() => showNewspaper(headlineId), 1000);
      break; // Un seul journal à la fois
    }
  }
  
  // Vérifier les triggers par focus
  for (const [headlineId, focusList] of Object.entries(FOCUS_TRIGGERS)) {
    if (displayedHeadlines.has(headlineId)) continue;
    
    for (const focusId of focusList) {
      if (G.completedFocuses && G.completedFocuses.includes(focusId)) {
        setTimeout(() => showNewspaper(headlineId), 1500);
        return; // Un seul journal à la fois
      }
    }
  }
}

// ── TRIGGER MANUEL ─────────────────────────────────────────
window.triggerNewspaper = function(headlineId) {
  showNewspaper(headlineId);
};

// ── GALLERIE DES JOURNAUX ──────────────────────────────────
window.showNewspaperGallery = function() {
  if (!G.newspaperHistory || G.newspaperHistory.length === 0) {
    alert('Aucun journal dans l\'historique.');
    return;
  }
  
  const overlay = document.createElement('div');
  overlay.className = 'newspaper-gallery-overlay';
  
  const gallery = document.createElement('div');
  gallery.className = 'newspaper-gallery';
  
  let html = '<h2>📰 Archives des Journaux</h2><div class="gallery-grid">';
  
  G.newspaperHistory.forEach(item => {
    const data = NEWSPAPER_HEADLINES[item.id];
    if (!data) return;
    
    html += `
      <div class="gallery-item" onclick="triggerNewspaper('${item.id}')">
        <div class="gallery-date">Tour ${item.turn} - ${item.year}</div>
        <div class="gallery-headline">${data.headline}</div>
        <div class="gallery-paper">${data.paper}</div>
      </div>
    `;
  });
  
  html += '</div><button onclick="this.closest(\'.newspaper-gallery-overlay\').remove()">Fermer</button>';
  
  gallery.innerHTML = html;
  overlay.appendChild(gallery);
  document.body.appendChild(overlay);
};

// ── INIT ───────────────────────────────────────────────────
// Enregistrement dans le système de hooks central (BundleHooks)
function init() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
    return;
  }
  
  setTimeout(() => {
    window._bundleOnNextTurn  = window._bundleOnNextTurn  || [];
    window._bundleOnApplyFocus = window._bundleOnApplyFocus || [];
    window._bundleOnNextTurn.push(() => { setTimeout(checkNewspaperTriggers, 800); });
    window._bundleOnApplyFocus.push((focusId) => { setTimeout(checkNewspaperTriggers, 1200); });
    
    // Premier check au démarrage
    setTimeout(checkNewspaperTriggers, 2000);
    
    console.log('[NEWSPAPER] Newspaper system initialisé.');
  }, 1000);
}

init();

// Export
window.NewspaperSystem = {
  show: showNewspaper,
  showGallery: showNewspaperGallery,
  check: checkNewspaperTriggers
};

})();

// ════════════════════════════════════════════════════════════
// SECTION 8 — BUNDLE HOOKS CENTRAL
// Installe un seul patch sur nextTurn et applyFocus,
// puis dispatch vers tous les abonnés (_bundleOnNextTurn, etc.)
// ════════════════════════════════════════════════════════════
(function() {
'use strict';

function installHooks() {
  if (typeof window.nextTurn !== 'function' || typeof window.applyFocus !== 'function') {
    setTimeout(installHooks, 500);
    return;
  }
  // Éviter double installation
  if (window._bundleHooksInstalled) return;
  window._bundleHooksInstalled = true;

  // Initialiser les tableaux de callbacks s'ils ne le sont pas encore
  window._bundleOnNextTurn   = window._bundleOnNextTurn   || [];
  window._bundleOnApplyFocus = window._bundleOnApplyFocus || [];

  // Patch nextTurn (une seule fois)
  const _origNextTurn = window.nextTurn;
  window.nextTurn = function() {
    _origNextTurn.apply(this, arguments);
    const cbs = window._bundleOnNextTurn;
    for (let i = 0; i < cbs.length; i++) { try { cbs[i](); } catch(e) {} }
  };

  // Patch applyFocus (une seule fois)
  const _origApplyFocus = window.applyFocus;
  window.applyFocus = function(focusId) {
    _origApplyFocus.apply(this, arguments);
    const cbs = window._bundleOnApplyFocus;
    for (let i = 0; i < cbs.length; i++) { try { cbs[i](focusId); } catch(e) {} }
  };

  console.log('[BUNDLE HOOKS] nextTurn & applyFocus patchés (dispatch vers', window._bundleOnNextTurn.length, 'callbacks nextTurn).');
}

// Attendre que game.js ait défini les fonctions
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => setTimeout(installHooks, 600));
} else {
  setTimeout(installHooks, 600);
}

})();

// ════════════════════════════════════════════════════════════
// SECTION 9 — POLITICS PATCH
// - Corrige NaN% dans le spectre politique
// - Adapte le spectre et les factions selon le path choisi
// - Corrige le positionnement idéologique (clergé/révolutionnaires à droite)
// ════════════════════════════════════════════════════════════
(function() {
'use strict';

// ── SPECTRES PAR PATH ─────────────────────────────────────
// Pour chaque path : factions affichées + position sur l'axe
// axe : 0 = extrême-gauche, 100 = extrême-droite

const SPECTRUM_BY_PATH = {

  // ── THÉOCRATIE (aya) : factions internes islamiques ──────
  aya: {
    label: 'FACTIONS INTERNES — RÉPUBLIQUE ISLAMIQUE',
    leftLabel: '◀ PRAGMATIQUES / RÉFORMATEURS',
    rightLabel: 'LIGNE DURE / KHOMEINISTE ▶',
    factions: {
      reformists:     { c:'#4a9eda', icon:'🕊', label:'Réformateurs',       axis:15, desc:'Islamiques modérés, ouverture, dialogue avec l\'Occident' },
      bazaaris:       { c:'#c9a84c', icon:'⚖',  label:'Bazaaris',           axis:30, desc:'Marchands religieux, pragmatiques, économie avant idéologie' },
      nationalists:   { c:'#52b788', icon:'🦁',  label:'Nationalistes',      axis:45, desc:'Iran d\'abord, souveraineté nationale avant le religieux' },
      military:       { c:'#7f8c8d', icon:'⚔',  label:'Corps des Gardiens', axis:60, desc:'IRGC — pilier du régime, loyalistes pragmatiques' },
      clergy:         { c:'#f39c12', icon:'☪',   label:'Clergé Conservateur',axis:80, desc:'Marja\'iya — autorité religieuse orthodoxe chiite' },
      revolutionaries:{ c:'#e67e22', icon:'✊',  label:'Ligne Dure',         axis:95, desc:'Bassidji, Paydari — défenseurs absolus de Khomeini' },
    }
  },

  // ── DÉMOCRATIE (dem) : spectre gauche-droite classique ───
  dem: {
    label: 'SPECTRE POLITIQUE — IRAN DÉMOCRATIQUE',
    leftLabel: '◀ GAUCHE / SOCIALISTE',
    rightLabel: 'DROITE / CONSERVATEUR ▶',
    factions: {
      communists:     { c:'#c0392b', icon:'☭',  label:'Parti Tudeh',        axis:5,  desc:'Gauche marxiste historique, syndicats, laïcité radicale' },
      reformists:     { c:'#4a9eda', icon:'🕊',  label:'Social-démocrates',  axis:25, desc:'Jebhe Melli — gauche moderne, droits sociaux, État-providence' },
      bazaaris:       { c:'#c9a84c', icon:'⚖',  label:'Centristes',         axis:50, desc:'Centre libéral, économie de marché, démocratie constitutionnelle' },
      clergy:         { c:'#f39c12', icon:'☪',   label:'Démocrates Islamiques',axis:65, desc:'Islam modéré compatible avec la démocratie — Nehzat Azadi' },
      nationalists:   { c:'#52b788', icon:'🦁',  label:'Néolibéraux',        axis:80, desc:'Droite économique, libre-échange, alliances occidentales' },
      royalists:      { c:'#9b59b6', icon:'👑',  label:'Royalistes',         axis:92, desc:'Partisans de la monarchie constitutionnelle' },
    }
  },

  // ── MONARCHIE (shah) : royalistes forts + spectre libéral ─
  shah: {
    label: 'SPECTRE POLITIQUE — IRAN IMPÉRIAL',
    leftLabel: '◀ OPPOSITION / GAUCHE',
    rightLabel: 'MONARCHISTE / IMPÉRIALISTE ▶',
    factions: {
      communists:     { c:'#c0392b', icon:'☭',  label:'Gauche Socialiste',  axis:5,  desc:'Opposition de gauche, syndicats, nationalisation' },
      reformists:     { c:'#4a9eda', icon:'🕊',  label:'Libéraux-Réformistes',axis:30, desc:'Libéraux modérés, démocratisation progressive' },
      bazaaris:       { c:'#c9a84c', icon:'⚖',  label:'Centristes Laïcs',   axis:50, desc:'Bourgeoisie moderne, économie de marché, technocrates' },
      nationalists:   { c:'#52b788', icon:'🦁',  label:'Nationalistes Iraniens',axis:65, desc:'Fierté persane, souveraineté, anti-communisme' },
      military:       { c:'#7f8c8d', icon:'⚔',  label:'Armée Impériale',    axis:78, desc:'Officiers loyaux au Shah, SAVAK, garde impériale' },
      royalists:      { c:'#9b59b6', icon:'👑',  label:'Royalistes Pahlavi', axis:92, desc:'Cœur du régime — soutien absolu à la monarchie' },
    }
  },

  // ── COMMUNISME (com) : factions internes marxistes ────────
  com: {
    label: 'FACTIONS INTERNES — MOUVEMENT RÉVOLUTIONNAIRE',
    leftLabel: '◀ MODÉRÉS / SOCIALISTES',
    rightLabel: 'MAXIMALISTES / RADICAUX ▶',
    factions: {
      reformists:     { c:'#4a9eda', icon:'🕊',  label:'Socialistes Arabes', axis:10, desc:'Baasisme iranien, nationalisme arabe de gauche, sécularisme' },
      bazaaris:       { c:'#c9a84c', icon:'⚖',  label:'Social-Démocrates',  axis:30, desc:'Gauche réformiste, État-providence, démocratie populaire' },
      communists:     { c:'#c0392b', icon:'☭',  label:'Léninistes',         axis:55, desc:'Avant-garde révolutionnaire, centralisme démocratique' },
      military:       { c:'#7f8c8d', icon:'⚔',  label:'Maoïstes',          axis:75, desc:'Révolution agraire, guerre populaire prolongée' },
      revolutionaries:{ c:'#e67e22', icon:'⚡',  label:'Maximalistes',       axis:92, desc:'Communisme immédiat, collectivisation totale, export de la révolution' },
    }
  },

  // ── SOCIALISME (soc) : similaire com mais plus modéré ─────
  soc: {
    label: 'SPECTRE POLITIQUE — IRAN SOCIALISTE',
    leftLabel: '◀ CENTRE-GAUCHE',
    rightLabel: 'GAUCHE RADICALE ▶',
    factions: {
      bazaaris:       { c:'#c9a84c', icon:'⚖',  label:'Centristes',         axis:20, desc:'Alliés tactiques, bourgeoisie petite-nationale' },
      reformists:     { c:'#4a9eda', icon:'🕊',  label:'Socialistes Démocrates',axis:35, desc:'Gauche modérée, syndicats, droits civils' },
      nationalists:   { c:'#52b788', icon:'🦁',  label:'Nationalistes de Gauche',axis:55, desc:'Souveraineté + justice sociale, anti-impérialisme' },
      communists:     { c:'#c0392b', icon:'☭',  label:'Parti Tudeh (Marxiste)',axis:75, desc:'Marxisme-léninisme, alliance soviétique' },
      revolutionaries:{ c:'#e67e22', icon:'✊',  label:'Révolutionnaires Radicaux',axis:92, desc:'Collectivisation totale, prolétariat au pouvoir' },
    }
  },

  // ── FALLBACK générique ────────────────────────────────────
  default: {
    label: 'SPECTRE POLITIQUE — FORCES EN PRÉSENCE',
    leftLabel: '◀ GAUCHE RÉVOLUTIONNAIRE',
    rightLabel: 'DROITE CONSERVATRICE ▶',
    factions: {
      communists:     { c:'#c0392b', icon:'☭',  label:'Communistes',        axis:2,  desc:'Marxistes-Léninistes' },
      reformists:     { c:'#4a9eda', icon:'🕊',  label:'Réformistes',        axis:30, desc:'Libéralisation progressive' },
      bazaaris:       { c:'#c9a84c', icon:'⚖',  label:'Bazaaris',           axis:50, desc:'Bourgeoisie marchande' },
      nationalists:   { c:'#52b788', icon:'🦁',  label:'Nationalistes',      axis:65, desc:'Souveraineté nationale' },
      military:       { c:'#7f8c8d', icon:'⚔',  label:'Militaires',         axis:75, desc:'Forces armées' },
      clergy:         { c:'#f39c12', icon:'☪',   label:'Clergé',             axis:85, desc:'Autorité religieuse' },
      royalists:      { c:'#9b59b6', icon:'👑',  label:'Royalistes',         axis:92, desc:'Partisans de la monarchie' },
    }
  }
};

// ── PATCH renderPolitics ──────────────────────────────────
function patchRenderPolitics() {
  if (typeof window.renderPolitics !== 'function') {
    setTimeout(patchRenderPolitics, 400);
    return;
  }

  const _orig = window.renderPolitics;

  window.renderPolitics = function() {
    // Appeler l'original pour le reste (gouvernement, thermomètre, etc.)
    _orig.apply(this, arguments);

    // Puis remplacer UNIQUEMENT le bloc spectre
    rebuildSpectrum();
  };

  console.log('[POLITICS PATCH] renderPolitics patché.');
}

function rebuildSpectrum() {
  if (!window.G) return;

  const path = G.path || 'default';
  const specDef = SPECTRUM_BY_PATH[path] || SPECTRUM_BY_PATH.default;
  const facMeta = specDef.factions;

  const facs = G.factions || {};

  // Calculer le total des factions définies dans ce spectre
  let total = 0;
  for (const key of Object.keys(facMeta)) {
    total += (facs[key] || 0);
  }
  if (total <= 0) total = 1; // éviter NaN

  // Trier par axe
  const sorted = Object.entries(facMeta)
    .map(([k, meta]) => ({ k, meta, v: facs[k] || 0 }))
    .filter(e => e.v > 0)
    .sort((a, b) => a.meta.axis - b.meta.axis);

  // Trouver la carte spectre actuelle et la remplacer
  const specCard = document.querySelector('.pol-card-fullwidth');
  if (!specCard) return;

  let html = `<div class="pol-card-title">${specDef.label}</div>`;

  html += `<div class="spec-axis-labels">
    <span>${specDef.leftLabel}</span>
    <span style="color:#7a6a52;font-size:9px">CENTRE</span>
    <span>${specDef.rightLabel}</span>
  </div>`;

  html += `<div class="spectrum-v2" id="spectrum-bar">`;
  for (const { k, meta, v } of sorted) {
    const w = Math.round(v / total * 100);
    if (w <= 0) continue;
    html += `<div class="spec-seg-v2" style="width:${w}%;background:${meta.c}"
      data-faction="${k}" data-val="${v}"
      onmouseenter="specHighlight('${k}',true)" onmouseleave="specHighlight('${k}',false)">
      ${w >= 8 ? `<span class="spec-seg-icon">${meta.icon}</span>` : ''}
      ${w >= 12 ? `<span class="spec-seg-pct">${w}%</span>` : ''}
    </div>`;
  }
  html += `</div>`;

  // Chips légende
  html += `<div class="spec-legend">`;
  const maxV = Math.max(...Object.entries(facMeta).map(([k]) => facs[k] || 0));
  for (const [k, meta] of Object.entries(facMeta)) {
    const v = facs[k] || 0;
    if (v <= 0) continue;
    const w = Math.round(v / total * 100);
    const dom = v === maxV && v > 0;
    html += `<div class="spec-chip ${dom ? 'spec-chip-dom' : ''}" id="chip-${k}"
      style="--fc:${meta.c}" title="${meta.desc || ''}"
      onmouseenter="specHighlight('${k}',true)" onmouseleave="specHighlight('${k}',false)">
      <span class="sc-icon">${meta.icon}</span>
      <span class="sc-name">${meta.label}</span>
      <span class="sc-val">${w}%</span>
      ${dom ? '<span class="sc-dom">●</span>' : ''}
    </div>`;
  }
  html += `</div>`;

  // Faction dominante (sans NaN)
  const domEntry = Object.entries(facMeta)
    .map(([k, meta]) => ({ k, meta, v: facs[k] || 0 }))
    .filter(e => e.v > 0)
    .sort((a, b) => b.v - a.v)[0];

  if (domEntry) {
    const domPct = Math.round(domEntry.v / total * 100);
    html += `<div class="spec-dominant-note" style="border-color:${domEntry.meta.c}22">
      <span style="color:${domEntry.meta.c}">${domEntry.meta.icon} ${domEntry.meta.label}</span>
      <span> est la faction dominante avec ${domPct}% d'influence.</span>
    </div>`;
  }

  specCard.innerHTML = html;
}

// ── PATCH PLUS DE TRIGGERS JOURNAL ───────────────────────
// Le newspaper ne se déclenche pas assez car :
//  1. checkNewspaperTriggers n'est appelé qu'après nextTurn/applyFocus
//  2. Certains triggers ont des conditions très strictes
// On ajoute une vérification périodique supplémentaire

function boostNewspaperTriggers() {
  if (!window.NewspaperSystem) {
    setTimeout(boostNewspaperTriggers, 800);
    return;
  }

  // Vérification toutes les 8 secondes (temps réel) en plus des hooks de tour
  setInterval(() => {
    if (window.G && G.turn > 0) {
      NewspaperSystem.check();
    }
  }, 8000);

  // Aussi à chaque changement d'onglet politique (souvent ignoré)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[onclick*="switchTab"]');
    if (btn) setTimeout(() => NewspaperSystem.check(), 500);
  });

  console.log('[POLITICS PATCH] Newspaper triggers boostés.');
}

// ── INIT ──────────────────────────────────────────────────
function init() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
    return;
  }
  setTimeout(() => {
    patchRenderPolitics();
    boostNewspaperTriggers();
  }, 1200);
}

init();

})();
