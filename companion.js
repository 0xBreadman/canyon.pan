// Procedural Retina Canvas 2D Cursor Companion (100% original, inspired by the spirit of desktop cat cursors)
// Features: articulated 4-leg sprint/trot gait, 6-joint physics tail, eye tracking, ear physics,
// petting hearts, scroll reaction, shake-to-dizzy stars, and an interactive bouncing Yarn Ball toy!
// Characters: 'calico' (三花猫) | 'tabby' (灰斑猫) | 'fox' (小赤狐) | 'off'

const MODE_KEY = 'canyon-companion-mode-v2';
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
  if (soundEnabled) playCue('meow');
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
  } else if (type === 'copy' || type === 'chime') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.3, now);
    osc.frequency.setValueAtTime(880, now + 0.055);
    gain.gain.setValueAtTime(0.036, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.16);
    osc.start(now);
    osc.stop(now + 0.17);
  } else if (type === 'meow') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(560, now);
    osc.frequency.exponentialRampToValueAtTime(790, now + 0.07);
    osc.frequency.exponentialRampToValueAtTime(490, now + 0.2);
    gain.gain.setValueAtTime(0.028, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
    osc.start(now);
    osc.stop(now + 0.23);
  } else if (type === 'purr') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.linearRampToValueAtTime(132, now + 0.14);
    gain.gain.setValueAtTime(0.022, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.16);
    osc.start(now);
    osc.stop(now + 0.17);
  } else if (type === 'bat') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(590, now + 0.055);
    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.07);
    osc.start(now);
    osc.stop(now + 0.075);
  } else {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(720, now + 0.06);
    gain.gain.setValueAtTime(0.022, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.07);
    osc.start(now);
    osc.stop(now + 0.075);
  }
}

const STYLES = {
  calico: {
    name: ['Calico Cat', '三花小猫'],
    body: '#FAF4E8',
    patchA: '#DF8B49',
    patchB: '#2E2B27',
    belly: '#FFFDF8',
    earInner: '#F1A690',
    collar: '#A64B2A',
    bell: '#ECC04C',
    tailTip: '#DF8B49',
    paws: '#FFFDF8',
    ink: '#171614',
    isFox: false,
  },
  tabby: {
    name: ['Tabby Boss Cat', '灰斑胖猫'],
    body: '#D8D6D0',
    patchA: '#6E7075',
    patchB: '#3E4045',
    belly: '#F6F5F0',
    earInner: '#E4A39B',
    collar: '#B93E2B',
    bell: '#F0C75E',
    tailTip: '#4E5056',
    paws: '#F6F5F0',
    ink: '#171614',
    isFox: false,
  },
  fox: {
    name: ['Studio Fox', '小赤狐'],
    body: '#DC6F37',
    patchA: '#B85122',
    patchB: '#2A2320',
    belly: '#FAF3E6',
    earInner: '#F5C4A1',
    collar: '#2D6A4F',
    bell: '#F2C96B',
    tailTip: '#FAF3E6',
    paws: '#2B2421',
    ink: '#1A1614',
    isFox: true,
  },
};

const MODE_ORDER = ['calico', 'tabby', 'fox', 'off'];
let mode = 'calico';
const finePointer = matchMedia('(pointer: fine) and (hover: hover)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

try {
  const saved = localStorage.getItem(MODE_KEY);
  if (MODE_ORDER.includes(saved)) mode = saved;
} catch {}

let onModeChanged = null;

export function getCompanionMode() {
  return mode;
}

export function cycleCompanionMode() {
  const idx = MODE_ORDER.indexOf(mode);
  mode = MODE_ORDER[(idx + 1) % MODE_ORDER.length];
  try { localStorage.setItem(MODE_KEY, mode); } catch {}
  onModeChanged?.(mode);
  if (mode !== 'off') playCue('meow');
  return mode;
}

export function initCompanion() {
  if (!finePointer.matches || reducedMotion.matches) return;
  if (document.querySelector('.pet-canvas')) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'pet-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let vw = window.innerWidth;
  let vh = window.innerHeight;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = window.innerWidth;
    vh = window.innerHeight;
    canvas.width = Math.floor(vw * dpr);
    canvas.height = Math.floor(vh * dpr);
    canvas.style.width = `${vw}px`;
    canvas.style.height = `${vh}px`;
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Pet state
  const pet = {
    x: vw * 0.56,
    y: vh * 0.34,
    vx: 0,
    vy: 0,
    facing: 1,
    gait: 0,
    state: 'sit', // sit | trot | sprint | pounce | groom | stretch | sleep | stalk | chase_toy | petted | dizzy | scroll
    stateSince: performance.now(),
    blinkUntil: 0,
    nextBlink: performance.now() + 2600,
    earTwitch: 0,
    nextEarTwitch: performance.now() + 3400,
    hopZ: 0,
    hopVz: 0,
    dizzyUntil: 0,
    scrollUntil: 0,
    pettedUntil: 0,
    pounceUntil: 0,
    groomUntil: 0,
    stretchUntil: 0,
    curious: false,
    visible: false,
    bubbleText: '',
    bubbleUntil: 0,
  };

  // 6-joint physics tail
  const tail = Array.from({ length: 6 }, (_, i) => ({ x: pet.x - i * 6, y: pet.y - i * 2 }));

  // Interactive Yarn Ball toy
  const toy = {
    active: false,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: 0,
    radius: 10.5,
    trail: [],
    swatsLeft: 0,
    stalkUntil: 0,
    lastBat: 0,
  };

  // Particles: dust | heart | spark | paw | zzz
  const particles = [];

  let mx = vw * 0.5;
  let my = vh * 0.34;
  let prevMx = mx;
  let lastMouseTs = performance.now();
  let lastScrollTs = 0;

  // Shake & petting detectors
  let lastMoveDir = 0;
  let shakeFlips = [];
  let petRubs = [];
  let lastRubDir = 0;

  const isEn = () => document.documentElement.lang === 'en';
  const say = (en, zh, ms = 1600) => {
    pet.bubbleText = isEn() ? en : zh;
    pet.bubbleUntil = performance.now() + ms;
  };

  const spawnParticle = (kind, x, y, extra = {}) => {
    if (particles.length > 48) particles.shift();
    particles.push({
      kind,
      x,
      y,
      vx: extra.vx ?? (Math.random() - 0.5) * 1.1,
      vy: extra.vy ?? -0.8 - Math.random() * 0.8,
      life: 1,
      decay: extra.decay ?? 0.024,
      size: extra.size ?? 5,
      rot: extra.rot ?? (Math.random() - 0.5) * 0.6,
      color: extra.color ?? '#A64B2A',
    });
  };

  const tossYarnBall = (x, y, manual = false) => {
    toy.active = true;
    toy.x = Math.max(40, Math.min(vw - 40, x));
    toy.y = Math.max(40, Math.min(vh - 40, y));
    const ang = Math.random() * Math.PI * 2;
    const spd = manual ? 6.5 : 4.2;
    toy.vx = Math.cos(ang) * spd;
    toy.vy = Math.sin(ang) * spd;
    toy.trail = [];
    toy.swatsLeft = manual ? 4 : 3;
    toy.stalkUntil = performance.now() + 650;
    pet.state = 'stalk';
    say(manual ? 'yarn!!' : 'ooh yarn!', manual ? '毛线球！' : '发现毛线球！', 1400);
    playCue('bat');
  };

  onModeChanged = (next) => {
    canvas.style.display = next === 'off' ? 'none' : 'block';
    if (next !== 'off') {
      pet.visible = true;
      pet.hopVz = 6.2;
      const st = STYLES[next];
      say(`${st.name[0]} · dbl-click for yarn!`, `${st.name[1]}报到 · 双击空处扔毛线球`, 2300);
    }
  };
  canvas.style.display = mode === 'off' ? 'none' : 'block';

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || mode === 'off') return;
    const now = performance.now();
    const dx = e.clientX - mx;
    prevMx = mx;
    mx = e.clientX;
    my = e.clientY;
    lastMouseTs = now;

    if (!pet.visible) {
      pet.visible = true;
      pet.x = mx - 38;
      pet.y = my + 18;
      tail.forEach((n, i) => { n.x = pet.x - i * 5; n.y = pet.y; });
      say('double-click for yarn!', '双击空处扔毛线球给我玩~', 2600);
    }

    // If mouse moves actively, gently recall pet from auto-toy (manual toy stays briefly)
    if (toy.active && Math.hypot(dx, e.movementY || 0) > 10 && toy.swatsLeft <= 2) {
      toy.active = false;
    }

    // Petting detector: gentle rub right over the cat while seated
    const distToPet = Math.hypot(mx - pet.x, my - pet.y);
    if (distToPet < 34 && Math.abs(dx) > 3 && Math.abs(dx) < 35 && Math.hypot(pet.vx, pet.vy) < 1.6) {
      const rdir = dx > 0 ? 1 : -1;
      if (lastRubDir && rdir !== lastRubDir) {
        petRubs.push(now);
        petRubs = petRubs.filter((t) => now - t < 1100);
        if (petRubs.length >= 3) {
          petRubs = [];
          pet.pettedUntil = now + 1500;
          say('purrr ♥', '贴贴 ♥', 1400);
          playCue('purr');
          for (let i = 0; i < 3; i++) {
            spawnParticle('heart', pet.x + (Math.random() - 0.5) * 20, pet.y - 16, {
              vy: -0.9 - Math.random() * 0.7,
              vx: (Math.random() - 0.5) * 0.8,
              decay: 0.018,
              size: 7 + Math.random() * 3,
            });
          }
        }
      }
      lastRubDir = rdir;
    }

    // Fast horizontal shake -> dizzy!
    if (Math.abs(dx) > 22 && distToPet > 38) {
      const dir = dx > 0 ? 1 : -1;
      if (lastMoveDir && dir !== lastMoveDir) {
        shakeFlips.push(now);
        shakeFlips = shakeFlips.filter((t) => now - t < 640);
        if (shakeFlips.length >= 4 && now > pet.dizzyUntil) {
          shakeFlips = [];
          pet.dizzyUntil = now + 1800;
          say('so dizzy~', '转晕啦~', 1750);
          playCue('tick');
        }
      }
      lastMoveDir = dir;
    }

    const hit = document.elementFromPoint(e.clientX, e.clientY);
    pet.curious = Boolean(hit?.closest('a, button, [role="button"], .charm, .ai-loop-node, .pd-trigger'));
  }, { passive: true });

  window.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || mode === 'off' || !pet.visible) return;
    const now = performance.now();
    pet.hopVz = 5.4;
    pet.pounceUntil = now + 320;
    // Burst of playful paw-sparks
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + Math.random() * 0.4;
      spawnParticle('spark', pet.x + pet.facing * 10, pet.y + 6, {
        vx: Math.cos(a) * (1.4 + Math.random() * 1.4),
        vy: Math.sin(a) * (1.2 + Math.random() * 1.2) - 0.8,
        decay: 0.036,
        size: 3.2,
      });
    }
    if (Math.hypot(e.clientX - pet.x, e.clientY - pet.y) < 36) {
      say('meow!', '喵~', 1000);
      playCue('meow');
    } else {
      playCue('hop');
    }
  }, { passive: true });

  window.addEventListener('dblclick', (e) => {
    if (mode === 'off' || !pet.visible) return;
    const tag = e.target?.closest('a, button, input, textarea, video, .pd-sandbox, .chat-room');
    if (tag) return;
    tossYarnBall(e.clientX, e.clientY, true);
  });

  window.addEventListener('wheel', (e) => {
    if (mode === 'off' || !pet.visible) return;
    const now = performance.now();
    if (Math.abs(e.deltaY) > 48 && now - lastScrollTs > 900) {
      lastScrollTs = now;
      pet.scrollUntil = now + 480;
      pet.hopVz = Math.max(pet.hopVz, 3.8);
      if (Math.abs(e.deltaY) > 105 && now > pet.bubbleUntil) {
        say('whoa slow down!', '哇 滑慢点~', 1100);
      }
    }
  }, { passive: true });

  document.addEventListener('mouseleave', () => { pet.curious = false; });

  // --- Procedural Drawing Helpers ---
  function drawYarnBall(st) {
    if (!toy.active) return;
    ctx.save();
    // Trailing wavy yarn string
    if (toy.trail.length > 1) {
      ctx.beginPath();
      ctx.moveTo(toy.trail[0].x, toy.trail[0].y);
      for (let i = 1; i < toy.trail.length; i++) {
        ctx.lineTo(toy.trail[i].x, toy.trail[i].y);
      }
      ctx.strokeStyle = '#C85233';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    // Shadow
    ctx.fillStyle = 'rgba(20, 20, 19, 0.14)';
    ctx.beginPath();
    ctx.ellipse(toy.x, toy.y + toy.radius + 1, toy.radius * 0.9, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();
    // Ball body
    ctx.translate(toy.x, toy.y);
    ctx.rotate(toy.angle);
    ctx.fillStyle = '#D95D39';
    ctx.strokeStyle = st.ink;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.arc(0, 0, toy.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Yarn wrap arcs
    ctx.strokeStyle = 'rgba(255, 244, 232, 0.72)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(-2, -1, toy.radius * 0.66, -0.8, 1.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(3, 2, toy.radius * 0.58, 1.6, 3.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-toy.radius * 0.65, 3);
    ctx.quadraticCurveTo(0, -3, toy.radius * 0.65, -2);
    ctx.stroke();
    ctx.restore();
  }

  function drawTail(st, speed) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // Outer ink stroke
    ctx.beginPath();
    ctx.moveTo(tail[0].x, tail[0].y);
    for (let i = 1; i < tail.length - 1; i++) {
      const xc = (tail[i].x + tail[i + 1].x) / 2;
      const yc = (tail[i].y + tail[i + 1].y) / 2;
      ctx.quadraticCurveTo(tail[i].x, tail[i].y, xc, yc);
    }
    ctx.lineTo(tail[tail.length - 1].x, tail[tail.length - 1].y);

    const width = st.isFox ? 10 : 7.4;
    ctx.strokeStyle = st.ink;
    ctx.lineWidth = width + 3.2;
    ctx.stroke();
    ctx.strokeStyle = st.body;
    ctx.lineWidth = width;
    ctx.stroke();

    // Colored tail tip (last 2 segments)
    ctx.beginPath();
    ctx.moveTo(tail[3].x, tail[3].y);
    ctx.quadraticCurveTo(tail[4].x, tail[4].y, tail[5].x, tail[5].y);
    ctx.strokeStyle = st.tailTip;
    ctx.lineWidth = width * (st.isFox ? 0.92 : 0.85);
    ctx.stroke();
    ctx.restore();
  }

  function drawPet(now, speed, targetX, targetY) {
    const st = STYLES[mode] || STYLES.calico;
    const isSleep = pet.state === 'sleep';
    const isSit = pet.state === 'sit' || pet.state === 'petted' || pet.state === 'groom';
    const isStalk = pet.state === 'stalk';
    const isSprint = pet.state === 'sprint' || pet.state === 'chase_toy';
    const isRun = isSprint || pet.state === 'trot';
    const isDizzy = now < pet.dizzyUntil;
    const isPetted = now < pet.pettedUntil;
    const isScroll = now < pet.scrollUntil;
    const isBlink = now < pet.blinkUntil;
    const isStretch = now < pet.stretchUntil;

    const breathe = Math.sin(now * 0.004) * 0.8;
    const drawY = pet.y - pet.hopZ;

    // Ground shadow
    ctx.save();
    ctx.fillStyle = 'rgba(20, 20, 19, 0.13)';
    const shadowScale = Math.max(0.65, 1 - pet.hopZ * 0.025);
    ctx.beginPath();
    ctx.ellipse(pet.x, pet.y + 13, (isSleep ? 18 : isRun ? 19 : 14.5) * shadowScale, 4.2 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Tail drawn behind body (except sleeping loaf where it curls around front)
    if (!isSleep) drawTail(st, speed);

    ctx.save();
    ctx.translate(pet.x, drawY);
    if (isDizzy) ctx.rotate(Math.sin(now * 0.024) * 0.16);
    ctx.scale(pet.facing, 1);

    if (isSleep) {
      // --- COZY CURLED BREAD-LOAF SLEEPING POSE ---
      ctx.fillStyle = st.body;
      ctx.strokeStyle = st.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 4 + breathe * 0.5, 17, 11.5 - breathe * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Back patch
      ctx.fillStyle = st.patchA;
      ctx.beginPath();
      ctx.ellipse(-4, 0, 8, 5.5, -0.2, 0, Math.PI * 2);
      ctx.fill();

      // Curled tail hugging front
      ctx.strokeStyle = st.ink;
      ctx.lineWidth = 7.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 6, 12.5, 0.2, 2.2);
      ctx.stroke();
      ctx.strokeStyle = st.tailTip;
      ctx.lineWidth = 4.6;
      ctx.stroke();

      // Tucked head
      ctx.translate(9, 2 + breathe * 0.4);
      drawHead(st, now, { asleep: true, lookX: 0, lookY: 0, airplaneEars: false, curious: false });
      ctx.restore();
      return;
    }

    // --- BODY + 4 ARTICULATED LEGS ---
    const gallopStretch = isRun ? 1 + Math.min(speed / 18, 0.25) : isStretch ? 1.2 : 1;
    const crouchY = isStalk ? 4.5 + Math.sin(now * 0.032) * 1.1 : 0; // cute butt wiggle when stalking!
    const bodyTilt = isRun
      ? Math.max(-0.22, Math.min(0.22, (pet.vy * 0.025) - Math.sin(pet.gait) * 0.08))
      : isStretch ? 0.18 : 0;

    ctx.translate(0, crouchY);
    ctx.rotate(bodyTilt);

    // Back far leg & front far leg
    const stride = isRun ? Math.sin(pet.gait) : 0;
    const stride2 = isRun ? Math.sin(pet.gait + 0.65) : 0;
    const drawLeg = (lx, ly, swing, isFront, far) => {
      ctx.save();
      ctx.translate(lx, ly);
      const ang = isRun ? swing * (isSprint ? 0.85 : 0.62) : isSit && !isFront ? 0.4 : 0;
      ctx.rotate(ang);
      ctx.fillStyle = far ? st.patchA : st.body;
      if (st.isFox) ctx.fillStyle = st.paws;
      ctx.strokeStyle = st.ink;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.roundRect(-3.1, 0, 6.2, isSit && isFront ? 11.5 : 10, 3.2);
      ctx.fill();
      ctx.stroke();
      // Cute paw tip
      ctx.fillStyle = st.paws;
      ctx.beginPath();
      ctx.ellipse(1.1, isSit && isFront ? 10.5 : 9.2, 3.5, 2.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };

    if (isSit) {
      // Seated upright body
      ctx.fillStyle = st.body;
      ctx.strokeStyle = st.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(-2, 2 + breathe * 0.4, 12.2, 11.8, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Belly cream highlight
      ctx.fillStyle = st.belly;
      ctx.beginPath();
      ctx.ellipse(2, 4, 6.2, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Back spot
      ctx.fillStyle = st.patchA;
      ctx.beginPath();
      ctx.ellipse(-7, 0, 5.5, 6.2, -0.3, 0, Math.PI * 2);
      ctx.fill();
      // Neat front paws together (or one raised grooming!)
      drawLeg(3.5, 2.5, 0, true, false);
      if (pet.state === 'groom') {
        ctx.save();
        ctx.translate(8, -2 + Math.sin(now * 0.018) * 2.2);
        ctx.rotate(-0.9);
        ctx.fillStyle = st.paws;
        ctx.strokeStyle = st.ink;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(0, 0, 4.2, 2.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      } else {
        drawLeg(7.5, 2.5, 0, true, false);
      }
      // Collar + gold bell
      ctx.strokeStyle = st.collar;
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(3.5, -6.5, 7.5, 0.3, 2.1);
      ctx.stroke();
      ctx.fillStyle = st.bell;
      ctx.strokeStyle = st.ink;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(6.5, -0.5, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Head positioned atop seated body
      const lx = (targetX - pet.x) * pet.facing;
      const ly = targetY - drawY;
      ctx.translate(4.5, -10.5 + breathe * 0.5);
      drawHead(st, now, {
        asleep: false,
        blink: isBlink,
        happy: isPetted,
        dizzy: isDizzy,
        surprised: isScroll,
        widePupil: isStalk,
        curious: pet.curious,
        airplaneEars: false,
        lookX: lx,
        lookY: ly,
      });
    } else {
      // Running / Sprinting / Stalking horizontal articulated body
      drawLeg(-9 * gallopStretch, 3.5, -stride2, false, true);
      drawLeg(8 * gallopStretch, 3.5, stride2, true, true);

      // Stretched torso
      ctx.fillStyle = st.body;
      ctx.strokeStyle = st.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0.5 + Math.sin(pet.gait * 2) * (isRun ? 1.4 : 0), 14.5 * gallopStretch, 8.8 / Math.sqrt(gallopStretch), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Calico / Tabby / Fox torso markings
      ctx.fillStyle = st.patchA;
      ctx.beginPath();
      ctx.ellipse(-5 * gallopStretch, -2.5, 6.8, 4.4, -0.15, 0, Math.PI * 2);
      ctx.fill();
      if (!st.isFox) {
        ctx.fillStyle = st.patchB;
        ctx.beginPath();
        ctx.ellipse(2, -4.2, 4.2, 2.6, 0.2, 0, Math.PI * 2);
        ctx.fill();
      }
      // Collar
      ctx.strokeStyle = st.collar;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(9 * gallopStretch, -5.5);
      ctx.quadraticCurveTo(12.5 * gallopStretch, 0, 9.5 * gallopStretch, 6);
      ctx.stroke();

      // Near legs
      drawLeg(-7.5 * gallopStretch, 4, -stride, false, false);
      drawLeg(9.5 * gallopStretch, 4, stride, true, false);

      // Head reaching forward
      const lx = (targetX - pet.x) * pet.facing;
      const ly = targetY - drawY;
      ctx.translate(13.5 * gallopStretch, -5.5 + (isStalk ? 3 : 0));
      drawHead(st, now, {
        asleep: false,
        blink: isBlink,
        happy: isPetted,
        dizzy: isDizzy,
        surprised: isScroll,
        widePupil: isStalk || isSprint,
        curious: pet.curious,
        airplaneEars: isSprint,
        lookX: lx,
        lookY: ly,
      });
    }

    ctx.restore();

    // Dizzy orbiting stars above head
    if (isDizzy) {
      ctx.save();
      for (let i = 0; i < 3; i++) {
        const a = now * 0.008 + (i * Math.PI * 2) / 3;
        const sx = pet.x + Math.cos(a) * 16;
        const sy = drawY - 26 + Math.sin(a) * 5;
        ctx.fillStyle = '#E5B94E';
        ctx.strokeStyle = st.ink;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(sx, sy, 3.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    // Speech bubble
    if (pet.bubbleText && now < pet.bubbleUntil) {
      ctx.save();
      const dark = document.documentElement.dataset.theme === 'dark';
      ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      const tw = ctx.measureText(pet.bubbleText).width;
      const bw = tw + 18;
      const bh = 23;
      const bx = Math.max(12, Math.min(vw - bw - 12, pet.x - bw / 2));
      const by = Math.max(12, drawY - 48);
      ctx.fillStyle = dark ? '#242320' : '#FFFFFF';
      ctx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(20,20,19,0.14)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 99);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = dark ? '#F4F2EC' : '#171614';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pet.bubbleText, bx + bw / 2, by + bh / 2 + 0.5);
      ctx.restore();
    }
  }

  function drawHead(st, now, opts) {
    const earTilt = opts.airplaneEars ? -0.45 : opts.curious ? 0.14 : 0;
    const twitch = now < pet.earTwitch ? Math.sin(now * 0.08) * 0.25 : 0;

    // Back ear
    ctx.save();
    ctx.translate(-3.5, -7);
    ctx.rotate(earTilt - 0.18 + twitch);
    ctx.fillStyle = st.body;
    ctx.strokeStyle = st.ink;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(-3.5, 2);
    ctx.lineTo(0, st.isFox ? -9.5 : -7.2);
    ctx.lineTo(4.2, 1.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Head sphere
    ctx.fillStyle = st.body;
    ctx.strokeStyle = st.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, st.isFox ? 10.6 : 10, 9.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cheek cream patch (for fox) or calico ear patch (for cat)
    if (st.isFox) {
      ctx.fillStyle = st.belly;
      ctx.beginPath();
      ctx.ellipse(2, 3.2, 8.2, 5.2, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = st.patchA;
      ctx.beginPath();
      ctx.arc(-4, -3.5, 5.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Front ear
    ctx.save();
    ctx.translate(3.5, -6.5);
    ctx.rotate(-earTilt + 0.14);
    ctx.fillStyle = st.patchA;
    if (st.isFox) ctx.fillStyle = st.body;
    ctx.strokeStyle = st.ink;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(-4, 2);
    ctx.lineTo(0.8, st.isFox ? -9.5 : -7.2);
    ctx.lineTo(4.2, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = st.earInner;
    ctx.beginPath();
    ctx.moveTo(-1.8, 1);
    ctx.lineTo(0.5, st.isFox ? -5.8 : -4.4);
    ctx.lineTo(2.4, 1);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Eye tracking offset
    const mag = Math.hypot(opts.lookX || 0, opts.lookY || 0) || 1;
    const gx = Math.max(-1.6, Math.min(1.6, ((opts.lookX || 0) / mag) * 1.5));
    const gy = Math.max(-1.2, Math.min(1.2, ((opts.lookY || 0) / mag) * 1.1));

    // Rosy blush when petted
    if (opts.happy) {
      ctx.fillStyle = 'rgba(232, 118, 102, 0.45)';
      ctx.beginPath();
      ctx.ellipse(-2.5, 3.2, 2.6, 1.5, 0, 0, Math.PI * 2);
      ctx.ellipse(7.2, 3.2, 2.6, 1.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = st.ink;
    ctx.fillStyle = st.ink;
    ctx.lineCap = 'round';
    if (opts.asleep || opts.blink) {
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.arc(-0.5, 0.5, 2.2, 0.15, Math.PI - 0.15);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(5.5, 0.5, 2.2, 0.15, Math.PI - 0.15);
      ctx.stroke();
    } else if (opts.happy) {
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(-0.5, 1.5, 2.3, Math.PI + 0.25, -0.25);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(5.5, 1.5, 2.3, Math.PI + 0.25, -0.25);
      ctx.stroke();
    } else if (opts.dizzy) {
      ctx.lineWidth = 1.6;
      for (const ex of [-0.5, 5.5]) {
        ctx.beginPath();
        ctx.moveTo(ex - 1.8, -1.6); ctx.lineTo(ex + 1.8, 1.8);
        ctx.moveTo(ex + 1.8, -1.6); ctx.lineTo(ex - 1.8, 1.8);
        ctx.stroke();
      }
    } else if (opts.surprised) {
      ctx.lineWidth = 1.6;
      for (const ex of [-0.5, 5.5]) {
        ctx.fillStyle = '#FFF';
        ctx.beginPath(); ctx.arc(ex, 0, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = st.ink;
        ctx.beginPath(); ctx.arc(ex, 0, 1.1, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      const r = opts.widePupil ? 2.15 : 1.75;
      for (const ex of [-0.5, 5.5]) {
        ctx.fillStyle = st.ink;
        ctx.beginPath();
        ctx.arc(ex + gx * 0.55, gy * 0.55, r, 0, Math.PI * 2);
        ctx.fill();
        // Catchlight
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(ex + gx * 0.55 - 0.5, gy * 0.55 - 0.6, 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Little pink nose & w-mouth
    ctx.fillStyle = st.isFox ? st.ink : '#E88B7C';
    ctx.beginPath();
    ctx.arc(3, 2.4, 1.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = st.ink;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(1.2, 4.1);
    ctx.quadraticCurveTo(2.2, 5.1, 3, 3.8);
    ctx.quadraticCurveTo(3.8, 5.1, 4.8, 4.1);
    ctx.stroke();

    // Whiskers
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.moveTo(-6, 1.8); ctx.lineTo(-11.5, 1.2);
    ctx.moveTo(-6, 3.6); ctx.lineTo(-11, 4.6);
    ctx.moveTo(8.5, 1.8); ctx.lineTo(13.5, 1.2);
    ctx.moveTo(8.5, 3.6); ctx.lineTo(13, 4.6);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  function drawParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      if (p.kind === 'dust') {
        ctx.fillStyle = 'rgba(160, 152, 140, 0.55)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1.2 - p.life * 0.4), 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'spark') {
        ctx.fillStyle = '#A64B2A';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'heart') {
        ctx.font = `${Math.round(p.size + 4)}px sans-serif`;
        ctx.fillStyle = '#D95D39';
        ctx.fillText('♥', p.x, p.y);
      } else if (p.kind === 'zzz') {
        ctx.font = `700 ${Math.round(9 + (1 - p.life) * 4)}px sans-serif`;
        ctx.fillStyle = '#A64B2A';
        ctx.fillText('z', p.x, p.y);
      }
      ctx.restore();
    }
  }

  let lastZzz = 0;
  let lastDust = 0;

  function step(now) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);

    if (mode !== 'off' && pet.visible) {
      const idleMs = now - lastMouseTs;

      // Auto-spawn yarn ball after 4.5s idle so the cat starts playing on its own!
      if (!toy.active && idleMs > 4600 && idleMs < 5200 && pet.state !== 'sleep') {
        const offsetX = (pet.x > vw * 0.5 ? -1 : 1) * (95 + Math.random() * 80);
        const offsetY = (Math.random() - 0.5) * 90;
        tossYarnBall(pet.x + offsetX, pet.y + offsetY, false);
      }

      // Update Yarn Ball physics
      if (toy.active) {
        toy.x += toy.vx;
        toy.y += toy.vy;
        toy.vx *= 0.975;
        toy.vy *= 0.975;
        toy.angle += Math.hypot(toy.vx, toy.vy) * 0.14 * (toy.vx >= 0 ? 1 : -1);

        // Bounce off viewport edges
        if (toy.x < 24) { toy.x = 24; toy.vx = Math.abs(toy.vx) * 0.82; }
        if (toy.x > vw - 24) { toy.x = vw - 24; toy.vx = -Math.abs(toy.vx) * 0.82; }
        if (toy.y < 24) { toy.y = 24; toy.vy = Math.abs(toy.vy) * 0.82; }
        if (toy.y > vh - 24) { toy.y = vh - 24; toy.vy = -Math.abs(toy.vy) * 0.82; }

        toy.trail.push({ x: toy.x, y: toy.y });
        if (toy.trail.length > 14) toy.trail.shift();
      }

      // Decide target (Yarn Ball vs Mouse Cursor)
      let targetX = mx + (pet.facing > 0 ? -36 : 36);
      let targetY = my + 16;
      if (toy.active) {
        targetX = toy.x;
        targetY = toy.y;
      }

      const dx = targetX - pet.x;
      const dy = targetY - pet.y;
      const dist = Math.hypot(dx, dy);

      // Update hopping physics
      if (pet.hopZ > 0 || pet.hopVz !== 0) {
        pet.hopZ += pet.hopVz;
        pet.hopVz -= 0.45;
        if (pet.hopZ <= 0) {
          pet.hopZ = 0;
          pet.hopVz = 0;
        }
      }

      // Movement & State transitions
      if (toy.active && now < toy.stalkUntil) {
        pet.state = 'stalk';
        pet.vx *= 0.7;
        pet.vy *= 0.7;
        if (Math.abs(toy.x - pet.x) > 4) pet.facing = toy.x >= pet.x ? 1 : -1;
      } else if (toy.active) {
        // Chase and swat yarn ball!
        pet.state = 'chase_toy';
        const accel = dist > 90 ? 0.12 : 0.16;
        pet.vx = pet.vx * 0.78 + (dx / (dist || 1)) * Math.min(dist * accel, 10.5);
        pet.vy = pet.vy * 0.78 + (dy / (dist || 1)) * Math.min(dist * accel, 10.5);
        if (dist < 22 && now - toy.lastBat > 450) {
          toy.lastBat = now;
          pet.hopVz = 4.6;
          const bAng = Math.atan2(toy.y - pet.y, toy.x - pet.x) + (Math.random() - 0.5) * 1.3;
          toy.vx = Math.cos(bAng) * (7.5 + Math.random() * 3.5);
          toy.vy = Math.sin(bAng) * (7.5 + Math.random() * 3.5);
          toy.swatsLeft -= 1;
          playCue('bat');
          for (let i = 0; i < 4; i++) {
            spawnParticle('spark', toy.x, toy.y, { decay: 0.04, size: 2.8 });
          }
          if (toy.swatsLeft <= 0) {
            toy.active = false;
            say('got it!', '抓到球啦~', 1200);
          }
        }
      } else if (dist > 14 && now >= pet.dizzyUntil) {
        const pull = dist > 180 ? 0.13 : 0.085;
        pet.vx = pet.vx * 0.74 + dx * pull;
        pet.vy = pet.vy * 0.74 + dy * pull;
        // Clamp top sprint speed
        const spd = Math.hypot(pet.vx, pet.vy);
        if (spd > 15) {
          pet.vx = (pet.vx / spd) * 15;
          pet.vy = (pet.vy / spd) * 15;
        }
      } else {
        pet.vx *= 0.65;
        pet.vy *= 0.65;
      }

      pet.x += pet.vx;
      pet.y += pet.vy;
      // Keep inside viewport comfortably
      pet.x = Math.max(24, Math.min(vw - 24, pet.x));
      pet.y = Math.max(24, Math.min(vh - 20, pet.y));

      const speed = Math.hypot(pet.vx, pet.vy);
      if (Math.abs(pet.vx) > 0.35) pet.facing = pet.vx >= 0 ? 1 : -1;
      else if (Math.abs((toy.active ? toy.x : mx) - pet.x) > 14) {
        pet.facing = (toy.active ? toy.x : mx) >= pet.x ? 1 : -1;
      }

      if (!toy.active) {
        if (speed > 6.5) pet.state = 'sprint';
        else if (speed > 0.9) pet.state = 'trot';
        else if (idleMs > 12500) pet.state = 'sleep';
        else if (now < pet.pettedUntil) pet.state = 'petted';
        else if (now < pet.groomUntil) pet.state = 'groom';
        else pet.state = 'sit';

        // Occasional cute idle groom or stretch
        if (pet.state === 'sit' && idleMs > 2200 && Math.random() < 0.003) {
          if (Math.random() < 0.65) pet.groomUntil = now + 1800;
          else pet.stretchUntil = now + 1100;
        }
      }

      pet.gait += speed * 0.135;

      // Sprint dust puffs
      if (speed > 7.5 && now - lastDust > 75) {
        lastDust = now;
        spawnParticle('dust', pet.x - pet.facing * 12, pet.y + 10, {
          vx: -pet.vx * 0.15 + (Math.random() - 0.5) * 0.6,
          vy: -0.4 - Math.random() * 0.5,
          size: 4 + Math.random() * 2.5,
          decay: 0.04,
        });
      }

      // Sleeping zZz particles
      if (pet.state === 'sleep' && now - lastZzz > 950) {
        lastZzz = now;
        spawnParticle('zzz', pet.x + pet.facing * 14, pet.y - 6, {
          vx: 0.25 * pet.facing,
          vy: -0.55,
          decay: 0.011,
        });
      }

      // Periodic blink & ear twitch
      if (now > pet.nextBlink) {
        pet.blinkUntil = now + 135;
        pet.nextBlink = now + 2600 + Math.random() * 2800;
      }
      if (now > pet.nextEarTwitch) {
        pet.earTwitch = now + 260;
        pet.nextEarTwitch = now + 3800 + Math.random() * 4500;
      }

      // Update 6-joint physics tail
      const rootX = pet.x - pet.facing * (pet.state === 'sit' ? 10 : 14);
      const rootY = pet.y - pet.hopZ + (pet.state === 'sit' ? 4 : -1);
      tail[0].x = rootX;
      tail[0].y = rootY;
      const swayFreq = pet.state === 'stalk' ? 0.016 : 0.0055;
      const swayAmp = pet.state === 'stalk' ? 3.2 : pet.state === 'sit' ? 2.4 : 1.3;
      const segLen = 5.4;
      for (let i = 1; i < tail.length; i++) {
        const prev = tail[i - 1];
        const curr = tail[i];
        // Desired upward & backward curl when sitting, trailing flat when sprinting
        const lift = speed > 4 ? -0.4 : -2.6;
        const back = -pet.facing * (speed > 4 ? 4.8 : 2.2);
        const sway = Math.sin(now * swayFreq - i * 0.65) * swayAmp * (i / tail.length);
        curr.x += (prev.x + back - curr.x) * 0.36;
        curr.y += (prev.y + lift + sway - curr.y) * 0.36;
        // Distance constraint
        const tdx = curr.x - prev.x;
        const tdy = curr.y - prev.y;
        const td = Math.hypot(tdx, tdy) || 1;
        curr.x = prev.x + (tdx / td) * segLen;
        curr.y = prev.y + (tdy / td) * segLen;
      }

      const st = STYLES[mode] || STYLES.calico;
      drawYarnBall(st);
      drawPet(now, speed, toy.active ? toy.x : mx, toy.active ? toy.y : my);
      drawParticles();
    }

    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}
