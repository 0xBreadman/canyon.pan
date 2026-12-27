// Classic pixel-art cursor cat powered by adryd325/oneko.js (MIT License, see assets/oneko/LICENSE)
// https://github.com/adryd325/oneko.js
// Wrapped with clean ON/OFF sidebar toggle + optional Web Audio micro-cues for Prompt Dock & Keychain.

const ONEKO_KEY = 'canyon-oneko-on';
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
    osc.frequency.setValueAtTime(660 + Math.random() * 140, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.045);
    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.05);
    osc.start(now);
    osc.stop(now + 0.055);
  } else if (type === 'tick') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.035);
    gain.gain.setValueAtTime(0.028, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.04);
    osc.start(now);
    osc.stop(now + 0.045);
  } else if (type === 'open') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.08);
    gain.gain.setValueAtTime(0.032, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);
    osc.start(now);
    osc.stop(now + 0.095);
  } else {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.3, now);
    osc.frequency.setValueAtTime(880, now + 0.055);
    gain.gain.setValueAtTime(0.036, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.16);
    osc.start(now);
    osc.stop(now + 0.17);
  }
}

const finePointer = matchMedia('(pointer: fine) and (hover: hover)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

let mode = 'oneko';
try {
  if (localStorage.getItem(ONEKO_KEY) === 'off') mode = 'off';
} catch {}

let stopOneko = null;

function mountOneko() {
  if (stopOneko || !finePointer.matches || reducedMotion.matches) return;

  const nekoEl = document.createElement('div');
  const listeners = new AbortController();

  let nekoPosX = Math.min(Math.max(48, window.innerWidth * 0.56), window.innerWidth - 48);
  let nekoPosY = Math.min(Math.max(48, window.innerHeight * 0.34), window.innerHeight - 48);
  let mousePosX = nekoPosX;
  let mousePosY = nekoPosY;

  let frameCount = 0;
  let idleTime = 0;
  let idleAnimation = null;
  let idleAnimationFrame = 0;

  const nekoSpeed = 10;
  const spriteSets = {
    idle: [[-3, -3]],
    alert: [[-7, -3]],
    scratchSelf: [[-5, 0], [-6, 0], [-7, 0]],
    scratchWallN: [[0, 0], [0, -1]],
    scratchWallS: [[-7, -1], [-6, -2]],
    scratchWallE: [[-2, -2], [-2, -3]],
    scratchWallW: [[-4, 0], [-4, -1]],
    tired: [[-3, -2]],
    sleeping: [[-2, 0], [-2, -1]],
    N: [[-1, -2], [-1, -3]],
    NE: [[0, -2], [0, -3]],
    E: [[-3, 0], [-3, -1]],
    SE: [[-5, -1], [-5, -2]],
    S: [[-6, -3], [-7, -2]],
    SW: [[-5, -3], [-6, -1]],
    W: [[-4, -2], [-4, -3]],
    NW: [[-1, 0], [-1, -1]],
  };

  try {
    const stored = JSON.parse(window.localStorage.getItem('oneko'));
    if (stored && typeof stored.nekoPosX === 'number') {
      nekoPosX = Math.min(Math.max(16, stored.nekoPosX), window.innerWidth - 16);
      nekoPosY = Math.min(Math.max(16, stored.nekoPosY), window.innerHeight - 16);
      mousePosX = stored.mousePosX ?? nekoPosX;
      mousePosY = stored.mousePosY ?? nekoPosY;
      frameCount = stored.frameCount || 0;
      idleTime = stored.idleTime || 0;
      idleAnimation = stored.idleAnimation || null;
      idleAnimationFrame = stored.idleAnimationFrame || 0;
      if (stored.bgPos) nekoEl.style.backgroundPosition = stored.bgPos;
    }
  } catch {}

  nekoEl.id = 'oneko';
  nekoEl.setAttribute('aria-hidden', 'true');
  nekoEl.style.width = '32px';
  nekoEl.style.height = '32px';
  nekoEl.style.position = 'fixed';
  nekoEl.style.pointerEvents = 'none';
  nekoEl.style.imageRendering = 'pixelated';
  nekoEl.style.left = `${nekoPosX - 16}px`;
  nekoEl.style.top = `${nekoPosY - 16}px`;
  nekoEl.style.zIndex = '90';
  nekoEl.style.backgroundImage = `url(./assets/oneko/oneko.gif)`;
  if (!nekoEl.style.backgroundPosition) nekoEl.style.backgroundPosition = '-96px -96px';

  document.body.appendChild(nekoEl);

  document.addEventListener('mousemove', (event) => {
    mousePosX = event.clientX;
    mousePosY = event.clientY;
  }, { signal: listeners.signal, passive: true });

  window.addEventListener('beforeunload', () => {
    try {
      window.localStorage.setItem('oneko', JSON.stringify({
        nekoPosX,
        nekoPosY,
        mousePosX,
        mousePosY,
        frameCount,
        idleTime,
        idleAnimation,
        idleAnimationFrame,
        bgPos: nekoEl.style.backgroundPosition,
      }));
    } catch {}
  }, { signal: listeners.signal });

  function setSprite(name, frame) {
    const sprite = spriteSets[name][frame % spriteSets[name].length];
    nekoEl.style.backgroundPosition = `${sprite[0] * 32}px ${sprite[1] * 32}px`;
  }

  function resetIdleAnimation() {
    idleAnimation = null;
    idleAnimationFrame = 0;
  }

  function idle() {
    idleTime += 1;
    if (idleTime > 10 && Math.floor(Math.random() * 200) === 0 && idleAnimation === null) {
      const available = ['sleeping', 'scratchSelf'];
      if (nekoPosX < 32) available.push('scratchWallW');
      if (nekoPosY < 32) available.push('scratchWallN');
      if (nekoPosX > window.innerWidth - 32) available.push('scratchWallE');
      if (nekoPosY > window.innerHeight - 32) available.push('scratchWallS');
      idleAnimation = available[Math.floor(Math.random() * available.length)];
    }

    switch (idleAnimation) {
      case 'sleeping':
        if (idleAnimationFrame < 8) {
          setSprite('tired', 0);
          break;
        }
        setSprite('sleeping', Math.floor(idleAnimationFrame / 4));
        if (idleAnimationFrame > 192) resetIdleAnimation();
        break;
      case 'scratchWallN':
      case 'scratchWallS':
      case 'scratchWallE':
      case 'scratchWallW':
      case 'scratchSelf':
        setSprite(idleAnimation, idleAnimationFrame);
        if (idleAnimationFrame > 9) resetIdleAnimation();
        break;
      default:
        setSprite('idle', 0);
        return;
    }
    idleAnimationFrame += 1;
  }

  function frame() {
    frameCount += 1;
    const diffX = nekoPosX - mousePosX;
    const diffY = nekoPosY - mousePosY;
    const distance = Math.sqrt(diffX ** 2 + diffY ** 2);

    if (distance < nekoSpeed || distance < 48) {
      idle();
      return;
    }

    idleAnimation = null;
    idleAnimationFrame = 0;

    if (idleTime > 1) {
      setSprite('alert', 0);
      idleTime = Math.min(idleTime, 7);
      idleTime -= 1;
      return;
    }

    let direction = '';
    direction += diffY / distance > 0.5 ? 'N' : '';
    direction += diffY / distance < -0.5 ? 'S' : '';
    direction += diffX / distance > 0.5 ? 'W' : '';
    direction += diffX / distance < -0.5 ? 'E' : '';
    setSprite(direction, frameCount);

    nekoPosX -= (diffX / distance) * nekoSpeed;
    nekoPosY -= (diffY / distance) * nekoSpeed;

    nekoPosX = Math.min(Math.max(16, nekoPosX), window.innerWidth - 16);
    nekoPosY = Math.min(Math.max(16, nekoPosY), window.innerHeight - 16);

    nekoEl.style.left = `${nekoPosX - 16}px`;
    nekoEl.style.top = `${nekoPosY - 16}px`;
  }

  const interval = setInterval(() => {
    if (!nekoEl.isConnected) {
      clearInterval(interval);
      listeners.abort();
      return;
    }
    frame();
  }, 100);

  stopOneko = () => {
    clearInterval(interval);
    listeners.abort();
    nekoEl.remove();
    stopOneko = null;
  };
}

export function getCompanionMode() {
  return mode;
}

export function cycleCompanionMode() {
  mode = mode === 'oneko' ? 'off' : 'oneko';
  try { localStorage.setItem(ONEKO_KEY, mode); } catch {}
  if (mode === 'oneko') {
    mountOneko();
    playCue('chime');
  } else if (stopOneko) {
    stopOneko();
  }
  return mode;
}

export function initCompanion() {
  if (mode === 'oneko') mountOneko();
}
