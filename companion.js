// Original studio cursor companion (inspired by cat-cursor) + subtle Web Audio synth cues
// Modes: 'cat' (default on desktop pointer) | 'toast' | 'off'
// Sound: default OFF (respectful in office/HR browsing), toggleable anytime in sidebar footer.

const MODE_KEY = 'canyon-companion-mode';
const SOUND_KEY = 'canyon-sound-on';

let soundEnabled = false;
try { soundEnabled = localStorage.getItem(SOUND_KEY) === '1'; } catch {}

let audioCtx = null;
function getAudio() {
  if (!soundEnabled) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx?.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

export function isSoundOn() {
  return soundEnabled;
}

export function toggleSound() {
  soundEnabled = !soundEnabled;
  try { localStorage.setItem(SOUND_KEY, soundEnabled ? '1' : '0'); } catch {}
  if (soundEnabled) playCue('chime');
  return soundEnabled;
}

export function playCue(type = 'tap') {
  const ctx = getAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  if (type === 'clack') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(680 + Math.random() * 140, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.045);
    gain.gain.setValueAtTime(0.032, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.05);
    osc.start(now);
    osc.stop(now + 0.055);
  } else if (type === 'tick') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(660, now + 0.035);
    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.04);
    osc.start(now);
    osc.stop(now + 0.045);
  } else if (type === 'open') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.08);
    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);
    osc.start(now);
    osc.stop(now + 0.095);
  } else if (type === 'copy' || type === 'chime') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.3, now);
    osc.frequency.setValueAtTime(880, now + 0.055);
    gain.gain.setValueAtTime(0.038, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.16);
    osc.start(now);
    osc.stop(now + 0.17);
  } else if (type === 'hop') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.065);
    gain.gain.setValueAtTime(0.024, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.075);
    osc.start(now);
    osc.stop(now + 0.08);
  }
}

// Hand-drawn calico studio cat SVG (fits canyonpan.com warm paper & terracotta palette)
const CAT_SVG = `<svg viewBox="0 0 44 40" fill="none" aria-hidden="true">
  <g class="pet-tail">
    <path d="M9 26c-5-2-7-7-5-12 1-2.5 3.5-2 3.2.5-.3 2.5.8 5.8 3.6 7.3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
  </g>
  <g class="pet-body">
    <ellipse cx="22" cy="25" rx="11.5" ry="9" fill="#FAF4E8" stroke="currentColor" stroke-width="2"/>
    <path d="M13 21c2.5-3.2 7.5-3.2 9.5-.5" fill="#E39B62" opacity=".75"/>
    <path d="M16 17l-2.2-6.5 6.2 3.2M28 17l2.2-6.5-6.2 3.2" fill="#FAF4E8" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <path d="M15.4 13.6l-.8-2.4 2.4 1.2M28.6 13.6l.8-2.4-2.4 1.2" fill="#E69A7E"/>
    <circle cx="22" cy="19" r="8.2" fill="#FAF4E8" stroke="currentColor" stroke-width="2"/>
    <path d="M24 12.2c2.8.8 4.8 3 5.2 5.4-2.4.3-4.6-.7-5.6-2.5-.6-1-.3-2.2.4-2.9Z" fill="#D98B4E" opacity=".82"/>
    <path d="M15.5 26.2c3.5 1.8 9.5 1.8 13 0" stroke="#A64B2A" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="22" cy="28" r="1.4" fill="#E5B94E" stroke="currentColor" stroke-width="1"/>
  </g>
  <g class="pet-face-awake">
    <circle cx="19" cy="19.2" r="1.35" fill="currentColor"/>
    <circle cx="25.2" cy="19.2" r="1.35" fill="currentColor"/>
    <path d="M21.2 21.4c.5.5 1.2.5 1.7 0" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M13.2 20.5h-2.6M13.5 22.3l-2.4.8M30.8 20.5h2.6M30.5 22.3l2.4.8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" opacity=".65"/>
  </g>
  <g class="pet-face-sleep">
    <path d="M17.4 19.5c.9.9 2.3.9 3.2 0M23.6 19.5c.9.9 2.3.9 3.2 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </g>
  <g class="pet-face-dizzy">
    <path d="M17.8 18l2.4 2.4m0-2.4l-2.4 2.4M24 18l2.4 2.4m0-2.4L24 20.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </g>
  <g class="pet-paws">
    <ellipse class="paw-l" cx="17" cy="33.2" rx="2.6" ry="1.8" fill="#FAF4E8" stroke="currentColor" stroke-width="1.8"/>
    <ellipse class="paw-r" cx="27" cy="33.2" rx="2.6" ry="1.8" fill="#FAF4E8" stroke="currentColor" stroke-width="1.8"/>
  </g>
</svg>`;

const TOAST_SVG = `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
  <g class="pet-body">
    <path d="M11 10.5c-3.2 0-5.5 2.4-5.5 5.4 0 1.7.8 3.2 2.1 4.1l.4 11c.1 2 1.7 3.6 3.7 3.6h16.6c2 0 3.6-1.6 3.7-3.6l.4-11c1.3-.9 2.1-2.4 2.1-4.1 0-3-2.3-5.4-5.5-5.4-2 0-3.8 1-4.9 2.2-1.1-1.2-2.7-2.2-4.1-2.2s-3 1-4.1 2.2c-1.1-1.2-2.9-2.2-4.9-2.2Z" fill="#EFE4CC" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>
    <rect x="11.5" y="16" width="17" height="14.5" rx="3" fill="#FAF5EA"/>
  </g>
  <g class="pet-face-awake">
    <circle cx="16.5" cy="22.5" r="1.4" fill="currentColor"/>
    <circle cx="23.5" cy="22.5" r="1.4" fill="currentColor"/>
    <path d="M18.6 25.5c.9.9 2.1.9 3 0" stroke="#A64B2A" stroke-width="1.6" stroke-linecap="round"/>
  </g>
  <g class="pet-face-sleep">
    <path d="M15 22.8c.9.9 2.1.9 3 0M22 22.8c.9.9 2.1.9 3 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </g>
  <g class="pet-face-dizzy">
    <path d="M15.3 21.5l2.4 2.4m0-2.4l-2.4 2.4M22.3 21.5l2.4 2.4m0-2.4l-2.4 2.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </g>
  <g class="pet-paws">
    <ellipse class="paw-l" cx="15.5" cy="36.2" rx="2.3" ry="1.5" fill="#EFE4CC" stroke="currentColor" stroke-width="1.7"/>
    <ellipse class="paw-r" cx="24.5" cy="36.2" rx="2.3" ry="1.5" fill="#EFE4CC" stroke="currentColor" stroke-width="1.7"/>
  </g>
</svg>`;

let mode = 'cat';
let el = null;
let bubbleEl = null;
let active = false;
let rafId = 0;

const finePointer = matchMedia('(pointer: fine) and (hover: hover)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

try {
  const saved = localStorage.getItem(MODE_KEY);
  if (saved === 'cat' || saved === 'toast' || saved === 'off') mode = saved;
} catch {}

export function getCompanionMode() {
  return mode;
}

function updateVisual() {
  if (!el) return;
  const sprite = el.querySelector('.pet-sprite');
  if (sprite) sprite.innerHTML = mode === 'toast' ? TOAST_SVG : CAT_SVG;
  el.hidden = mode === 'off' || !finePointer.matches || reducedMotion.matches;
}

export function cycleCompanionMode() {
  mode = mode === 'cat' ? 'toast' : mode === 'toast' ? 'off' : 'cat';
  try { localStorage.setItem(MODE_KEY, mode); } catch {}
  updateVisual();
  if (mode !== 'off') playCue('hop');
  return mode;
}

export function initCompanion() {
  if (el || !finePointer.matches || reducedMotion.matches) return;

  el = document.createElement('div');
  el.className = 'cursor-pet';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<span class="pet-bubble"></span><span class="pet-zzz">zZz</span><span class="pet-sprite"></span>`;
  document.body.appendChild(el);
  bubbleEl = el.querySelector('.pet-bubble');
  updateVisual();

  let mx = window.innerWidth * 0.55;
  let my = window.innerHeight * 0.36;
  let px = mx + 32;
  let py = my + 24;
  let vx = 0;
  let vy = 0;
  let facing = 1;
  let lastMoveTs = performance.now();
  let dizzyUntil = 0;
  let hopUntil = 0;
  let hasMoved = false;

  // Shake detection for cute dizzy reaction
  let lastDir = 0;
  let flips = [];

  const showBubble = (text, duration = 1400) => {
    if (!bubbleEl || el.hidden) return;
    bubbleEl.textContent = text;
    el.classList.add('has-bubble');
    setTimeout(() => el?.classList.remove('has-bubble'), duration);
  };

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const dx = e.clientX - mx;
    mx = e.clientX;
    my = e.clientY;
    lastMoveTs = performance.now();
    if (!hasMoved) {
      hasMoved = true;
      px = mx + 28;
      py = my + 24;
      el.classList.add('is-visible');
    }

    // Detect quick horizontal shake -> dizzy!
    if (Math.abs(dx) > 16) {
      const dir = dx > 0 ? 1 : -1;
      if (lastDir && dir !== lastDir) {
        const now = performance.now();
        flips.push(now);
        flips = flips.filter((t) => now - t < 680);
        if (flips.length >= 4 && now > dizzyUntil) {
          flips = [];
          dizzyUntil = now + 1500;
          const isEn = document.documentElement.lang === 'en';
          showBubble(isEn ? 'dizzy~' : '转晕啦~', 1450);
          playCue('tick');
        }
      }
      lastDir = dir;
    }

    // Curious perk when hovering interactive targets
    const target = document.elementFromPoint(e.clientX, e.clientY);
    const interactive = Boolean(target?.closest('a, button, [role="button"], .charm, .ai-loop-node'));
    el.classList.toggle('is-curious', interactive);
  }, { passive: true });

  window.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || el.hidden || !hasMoved) return;
    hopUntil = performance.now() + 260;
    playCue('hop');
    // Tiny subtle click ripple at pet paws
    const spark = document.createElement('span');
    spark.className = 'pet-spark';
    spark.style.left = `${px}px`;
    spark.style.top = `${py + 8}px`;
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 420);
  }, { passive: true });

  document.addEventListener('mouseleave', () => el?.classList.remove('is-visible'));
  document.addEventListener('mouseenter', () => { if (hasMoved) el?.classList.add('is-visible'); });

  // Natural periodic eye blink
  setInterval(() => {
    if (!el || el.hidden || el.classList.contains('is-sleep')) return;
    el.classList.add('is-blink');
    setTimeout(() => el?.classList.remove('is-blink'), 140);
  }, 3600);

  const tick = (now) => {
    if (!el.hidden && hasMoved) {
      // Trail softly behind pointer so cursor clicking is never obstructed
      const tx = mx + (facing > 0 ? -28 : 28);
      const ty = my + 24;
      const dx = tx - px;
      const dy = ty - py;
      const dist = Math.hypot(dx, dy);

      if (dist > 4) {
        vx = vx * 0.72 + dx * 0.085;
        vy = vy * 0.72 + dy * 0.085;
        px += vx;
        py += vy;
      } else {
        vx *= 0.6;
        vy *= 0.6;
      }

      if (Math.abs(mx - px) > 10) facing = mx >= px ? 1 : -1;

      const speed = Math.hypot(vx, vy);
      const idleMs = now - lastMoveTs;
      const isDizzy = now < dizzyUntil;
      const isHop = now < hopUntil;
      const isRun = speed > 0.75 && dist > 10;
      const isSleep = !isDizzy && !isRun && idleMs > 6800;

      el.classList.toggle('is-run', isRun);
      el.classList.toggle('is-sleep', isSleep);
      el.classList.toggle('is-dizzy', isDizzy);
      el.classList.toggle('is-hop', isHop);

      const hopOffset = isHop ? -7 : 0;
      el.style.transform = `translate3d(${px.toFixed(1)}px, ${(py + hopOffset).toFixed(1)}px, 0)`;
      const sprite = el.querySelector('.pet-sprite');
      if (sprite) sprite.style.transform = `scaleX(${facing})`;
    }
    rafId = requestAnimationFrame(tick);
  };

  active = true;
  rafId = requestAnimationFrame(tick);
}
