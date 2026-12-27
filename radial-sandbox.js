// Interactive Material Design 3 Radial Gesture Sandbox for Prompt Dock (Project 04)
// Hold the stage button (or hold ` key), glide toward any AI model slot, release to copy real prompt.
import { playCue } from './companion.js?v=5.8';

const SANDBOX_SLOTS = [
  {
    id: 'kling',
    num: '01',
    model: 'Kling',
    icon: 'ai-icons/kling-color.svg',
    title: ['3s Emotion Hook', '前 3 秒情绪钩子'],
    prompt: `[0.0s–1.5s Hook]
Rapid handheld dolly-in from foreground product texture to a smiling creator leaning toward the lens, crisp focus pull, warm sunlit rim light.

[1.5s–5.0s Payoff]
Natural one-hand product demonstration at collarbone height, relaxed eye contact, 24fps organic micro-shake, subtle depth of field.

[Guardrails]
No synthetic HDR glow, no stiff commercial smile, preserve natural skin pores and stray hair strands.`,
  },
  {
    id: 'sora',
    num: '02',
    model: 'Sora 2',
    icon: 'ai-icons/sora-color.svg',
    title: ['Natural Light UGC', '自然光手持 UGC'],
    prompt: `[Scene & Subject]
Authentic handheld smartphone UGC shot inside a bright sunlit bedroom. A relatable 25-year-old creator demonstrates the product naturally with relaxed eye contact and subtle micro-expressions.

[Camera & Lighting]
28mm mobile lens, natural diffused morning window light from camera left, crisp individual hair strand separation, gentle handheld micro-shake, 24fps clean optical depth.

[Negative Guardrails]
Avoid over-smoothed plastic skin, studio ring-light reflections, abrupt morphing, or warped fingers.`,
  },
  {
    id: 'flux',
    num: '03',
    model: 'FLUX',
    icon: 'ai-icons/flux.svg',
    title: ['Editorial PDP Hero', '独立站棚拍主图'],
    prompt: `[Composition]
Commercial editorial studio still-life of hero product resting on a warm travertine stone plinth, 4:5 vertical framing, generous negative space on upper third for typography overlay.

[Lighting & Texture]
Soft diffused overhead octa-box key light with gentle terracotta bounce fill, micro-condensation droplets, sharp material speculars, shot on 85mm medium-format lens, f/5.6.`,
  },
  {
    id: 'gemini',
    num: '04',
    model: 'Gemini',
    icon: 'ai-icons/gemini-color.svg',
    title: ['Shot-by-Shot Teardown', '爆款逐秒分镜拆解'],
    prompt: `请作为跨境 DTC 投放内容负责人，将上传参考视频按「0–3s 视觉钩子 / 痛点具象化 / 核心卖点演示 / CTA 转化」四段逐秒拆解：
1. 输出 Markdown 表格：时间码、景别运镜、画面主体动作、台词情绪钩子；
2. 提炼 3 个可直接复刻的高留存变量，并标注最适合接管生成的视频模型（Sora 2 / Kling / Runway）。`,
  },
  {
    id: 'claude',
    num: '05',
    model: 'Claude',
    icon: 'ai-icons/claude-color.svg',
    title: ['De-AI Creator Script', '达人脚本去 AI 味'],
    prompt: `保留原脚本的核心产品卖点与转化逻辑，把书面营销味重的句子改写为美区 TikTok 真人口播风格：
- 每句控制在 8–14 个英文词，加入自然停顿、真实生活切入点与轻微自我吐槽；
- 禁用 "game-changer / unlock / elevate / revolutionize" 等高频 AI 套话；
- 同步给出 3 组前 3 秒不同情绪切角的 Hook 备选。`,
  },
  {
    id: 'runway',
    num: '06',
    model: 'Runway',
    icon: 'ai-icons/runway.svg',
    title: ['Depth Motion Lock', '深度图镜头对齐'],
    prompt: `[Motion Control]
Lock camera trajectory and subject choreography strictly to the input Depth Anything V2 pass (from FaceVeil Studio). Smooth 24fps parallax, consistent background geometry, zero identity carryover from reference footage.

[Surface Fidelity]
Natural daylight bounce, realistic fabric fold inertia, clean temporal stability across 8 seconds.`,
  },
];

// Clockwise starting from top (-90 deg)
const SLOT_ANGLES = [-90, -30, 30, 90, 150, 210];

export function renderRadialSandboxMarkup(tr, asset) {
  return `<div class="pd-sandbox" data-pd-sandbox>
    <div class="pd-sandbox-head">
      <div>
        <span class="pd-sandbox-kicker hand">${tr('interactive sandbox', '在线上手试玩')}</span>
        <h3>${tr('Try the Prompt Dock radial dial right here', '不用装 App，在这里直接试玩「手势转盘」')}</h3>
      </div>
      <span class="pd-sandbox-badge">${tr('Hold & glide · or hold ` key', '按住中心滑出 · 或长按键盘 ` 键')}</span>
    </div>

    <div class="pd-stage" data-pd-stage>
      <div class="pd-dial" data-pd-dial aria-hidden="true">
        <div class="pd-dial-disc"></div>
        <div class="pd-dial-track"></div>
        <div class="pd-dial-ray" data-pd-ray></div>
        ${SANDBOX_SLOTS.map((slot, idx) => {
          const rad = (SLOT_ANGLES[idx] * Math.PI) / 180;
          const x = Math.cos(rad) * 124;
          const y = Math.sin(rad) * 116;
          return `<button type="button" class="pd-slot" data-pd-slot="${idx}" style="--sx:${x.toFixed(1)}px;--sy:${y.toFixed(1)}px">
            <span class="pd-slot-top"><img src="${asset(slot.icon)}" alt="" width="16" height="16">${slot.num} · ${slot.model}</span>
            <b>${tr(...slot.title)}</b>
          </button>`;
        }).join('')}
      </div>

      <button type="button" class="pd-trigger" data-pd-trigger>
        <span class="pd-trigger-ring" aria-hidden="true"></span>
        <strong data-pd-hub-title>${tr('Hold & Glide', '按住我 · 滑向模型')}</strong>
        <span data-pd-hub-sub>${tr('Release to copy prompt', '松手立即复制提示词')}</span>
      </button>

      <div class="pd-toast" data-pd-toast role="status" aria-live="polite"></div>
    </div>

    <div class="pd-quick-chips" aria-label="${tr('Quick copy slots', '快捷点选槽位')}">
      ${SANDBOX_SLOTS.map((slot, idx) => `
        <button type="button" class="pd-qchip" data-pd-quick="${idx}">
          <img src="${asset(slot.icon)}" alt="" width="14" height="14">
          <span>${slot.model} · ${tr(...slot.title)}</span>
        </button>`).join('')}
    </div>

    <div class="pd-output" data-pd-output>
      <div class="pd-output-bar">
        <span data-pd-out-label>${tr('Copied prompt preview', '剪贴板提示词预览')}</span>
        <span class="pd-output-len" data-pd-out-len>${tr('Try gliding to any model', '滑选任意槽位即刻复制')}</span>
      </div>
      <pre data-pd-out-pre>${tr(
        'Hold the blue center button (or press & hold the ` key), glide toward Sora 2 / Kling / FLUX / Gemini / Claude / Runway, and release — the complete prompt copies straight to your clipboard.',
        '按住上方蓝色按钮（或按住键盘左上角 ` 键），向 Sora 2 / Kling / FLUX / Gemini / Claude / Runway 方向轻滑并松手，完整提示词会立刻复制到你的剪贴板并显示在这里。'
      )}</pre>
    </div>
  </div>`;
}

export function mountRadialSandbox(container, tr) {
  const root = container.querySelector('[data-pd-sandbox]');
  if (!root) return () => {};

  const stage = root.querySelector('[data-pd-stage]');
  const dial = root.querySelector('[data-pd-dial]');
  const ray = root.querySelector('[data-pd-ray]');
  const trigger = root.querySelector('[data-pd-trigger]');
  const hubTitle = root.querySelector('[data-pd-hub-title]');
  const hubSub = root.querySelector('[data-pd-hub-sub]');
  const toast = root.querySelector('[data-pd-toast]');
  const outLabel = root.querySelector('[data-pd-out-label]');
  const outLen = root.querySelector('[data-pd-out-len]');
  const outPre = root.querySelector('[data-pd-out-pre]');
  const slotEls = [...root.querySelectorAll('[data-pd-slot]')];

  let open = false;
  let activeIdx = -1;
  let keyHolding = false;
  let pointerId = null;
  let toastTimer = 0;

  const setActive = (idx) => {
    if (idx === activeIdx) return;
    activeIdx = idx;
    slotEls.forEach((el, i) => el.classList.toggle('is-active', i === idx));
    if (idx >= 0) {
      const slot = SANDBOX_SLOTS[idx];
      hubTitle.textContent = tr(...slot.title);
      hubSub.textContent = tr('Release to copy', '松开立即复制');
      trigger.classList.add('is-locked');
      ray.style.opacity = '1';
      ray.style.transform = `rotate(${SLOT_ANGLES[idx]}deg)`;
      playCue('tick');
    } else {
      hubTitle.textContent = tr('Glide outward', '向四周槽位滑出');
      hubSub.textContent = tr('Center to cancel', '滑回中心可取消');
      trigger.classList.remove('is-locked');
      ray.style.opacity = '0';
    }
  };

  const openDial = () => {
    if (open) return;
    open = true;
    activeIdx = -1;
    stage.classList.add('is-open');
    dial.setAttribute('aria-hidden', 'false');
    hubTitle.textContent = tr('Glide outward', '向四周槽位滑出');
    hubSub.textContent = tr('Center to cancel', '滑回中心可取消');
    playCue('open');
  };

  const showToast = (msg) => {
    clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.classList.add('is-visible');
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
  };

  const commitSlot = async (idx) => {
    const slot = SANDBOX_SLOTS[idx];
    if (!slot) return;
    let copied = false;
    try {
      await navigator.clipboard.writeText(slot.prompt);
      copied = true;
    } catch {}
    outLabel.textContent = `${slot.num} · ${slot.model} — ${tr(...slot.title)}`;
    outLen.textContent = tr(`${slot.prompt.length} chars · copied`, `${slot.prompt.length} 字符 · 已复制`);
    outPre.textContent = slot.prompt;
    root.querySelector('[data-pd-output]').classList.add('is-flash');
    setTimeout(() => root.querySelector('[data-pd-output]')?.classList.remove('is-flash'), 420);
    showToast(
      copied
        ? tr(`✓ Copied ${slot.model} prompt (${slot.prompt.length} chars)`, `✓ 已复制 ${slot.model} 提示词（${slot.prompt.length} 字符）`)
        : tr(`✓ Selected ${slot.model} prompt`, `✓ 已加载 ${slot.model} 提示词`)
    );
    playCue('copy');
  };

  const closeDial = (shouldCommit) => {
    if (!open) return;
    const picked = shouldCommit ? activeIdx : -1;
    open = false;
    activeIdx = -1;
    stage.classList.remove('is-open');
    dial.setAttribute('aria-hidden', 'true');
    slotEls.forEach((el) => el.classList.remove('is-active'));
    trigger.classList.remove('is-locked');
    ray.style.opacity = '0';
    hubTitle.textContent = tr('Hold & Glide', '按住我 · 滑向模型');
    hubSub.textContent = tr('Release to copy prompt', '松手立即复制提示词');
    if (picked >= 0) commitSlot(picked);
  };

  const updateFromCoords = (clientX, clientY) => {
    if (!open) return;
    const rect = trigger.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist < 40) {
      setActive(-1);
      return;
    }
    // Angle in degrees where -90 is top (01), clockwise
    const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
    const normalized = (deg + 90 + 360 + 30) % 360;
    const idx = Math.floor(normalized / 60) % 6;
    setActive(idx);
  };

  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    pointerId = e.pointerId;
    trigger.setPointerCapture?.(e.pointerId);
    openDial();
  };
  const onPointerMove = (e) => {
    if (!open) return;
    if (pointerId !== null && e.pointerId !== pointerId) return;
    updateFromCoords(e.clientX, e.clientY);
  };
  const onPointerUp = (e) => {
    if (pointerId === null || e.pointerId !== pointerId) return;
    pointerId = null;
    closeDial(true);
  };
  const onPointerCancel = () => {
    if (pointerId === null) return;
    pointerId = null;
    closeDial(false);
  };

  // Also support global hold ` key when sandbox is visible!
  const onKeyDown = (e) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code !== 'Backquote' && e.key !== '`') return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable) return;
    const rect = stage.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    e.preventDefault();
    keyHolding = true;
    openDial();
  };
  const onMouseMoveGlobal = (e) => {
    if (keyHolding && open) updateFromCoords(e.clientX, e.clientY);
  };
  const onKeyUp = (e) => {
    if (!keyHolding) return;
    if (e.code === 'Backquote' || e.key === '`') {
      keyHolding = false;
      closeDial(true);
    }
  };

  trigger.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerCancel);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('mousemove', onMouseMoveGlobal);
  window.addEventListener('keyup', onKeyUp);

  root.querySelectorAll('[data-pd-quick]').forEach((btn) => {
    btn.addEventListener('click', () => commitSlot(Number(btn.dataset.pdQuick)));
  });

  return () => {
    clearTimeout(toastTimer);
    trigger.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerCancel);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('mousemove', onMouseMoveGlobal);
    window.removeEventListener('keyup', onKeyUp);
  };
}
