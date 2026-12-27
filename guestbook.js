// Guestbook pinboard (persistent D1) + Daily Ephemeral Chatroom (resets 00:00 Beijing Time)
import { playCue } from './audio.js?v=6.1';

const isCustomHost = typeof location !== 'undefined' && /(^|\.)canyonpan\.com$/i.test(location.hostname);
export const GUESTBOOK_API = isCustomHost ? '' : 'https://canyonpan.com';
const API_BASE = GUESTBOOK_API.replace(/\/$/, '');

const LOCAL_STORAGE_KEY = 'canyon-guestbook-local-v1';
const CHAT_NICK_KEY = 'canyon-chat-nick-v1';
const CHAT_AVATAR_KEY = 'canyon-chat-avatar-v1';
const CHAT_MINE_KEY = 'canyon-chat-mine-v1';

const TAGS = [
  ['hi', 'Say hi', '打个招呼'],
  ['collab', 'Collab / Role', '聊合作或机会'],
  ['ai', 'AI & Tools', '聊 AI 与工具'],
  ['wander', 'Just browsing', '路过串门'],
];

const TINTS = [
  ['cream', 'Warm cream', '暖米白'],
  ['sage', 'Soft sage', '浅灰绿'],
  ['sky', 'Mist blue', '淡晴蓝'],
  ['peach', 'Soft peach', '柔和杏'],
];

const CHAT_AVATARS = ['🍞', '🐱', '🎬', '✨', '☕', '🎧'];
const RANDOM_NICKS_ZH = ['路过的牛角包', '午后冰美式', '广州逛展人', '熬夜烤吐司', '胶片散步家', '路过看片人'];
const RANDOM_NICKS_EN = ['Wandering Croissant', 'Afternoon Espresso', 'Gallery Stroller', 'Night Toast', 'Film Walker', 'Film Buff'];

const SEED_NOTES = [
  {
    id: 'welcome-canyon-001',
    author: 'Canyon Pan',
    content: '欢迎来串门！不管你是路过的朋友，还是想聊品牌内容、AI 工作流与企业内部工具落地，都可以随手贴张便签。',
    contentEn: 'Welcome! Whether you are a friend dropping by or want to chat about brand content, AI workflows, or internal tooling, leave a sticky note here.',
    tag: 'hi',
    tint: 'cream',
    pinned: 1,
    created_at: '2026-12-26T00:00:00.000Z',
  },
];

const escapeHTML = (value) => String(value ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;');

function loadLocalNotes() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [...SEED_NOTES];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : [...SEED_NOTES];
  } catch {
    return [...SEED_NOTES];
  }
}

function formatDate(iso, isEn) {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat(isEn ? 'en-US' : 'zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  } catch {
    return '';
  }
}

function formatClock(iso) {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('zh-CN', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return '';
  }
}

function formatCountdown(resetIso, isEn) {
  const target = resetIso ? new Date(resetIso).getTime() : 0;
  let diff = target ? Math.max(0, target - Date.now()) : 0;
  if (!target) {
    // Fallback compute next Beijing midnight locally
    const now = Date.now();
    const cst = new Date(now + 8 * 3600_000);
    const nextUtc = Date.UTC(cst.getUTCFullYear(), cst.getUTCMonth(), cst.getUTCDate() + 1) - 8 * 3600_000;
    diff = Math.max(0, nextUtc - now);
  }
  const totalSec = Math.floor(diff / 1000);
  const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const s = String(totalSec % 60).padStart(2, '0');
  return isEn ? `Clears in ${h}:${m}:${s} (00:00 CST)` : `距今日清零还有 ${h}:${m}:${s}（北京时间 00:00）`;
}

function tagLabel(tagId, tr) {
  const found = TAGS.find(([id]) => id === tagId) || TAGS[0];
  return tr(found[1], found[2]);
}

function renderNotesMarkup(notes, tr, isEn) {
  if (!notes.length) {
    return `<p class="gb-empty">${tr('No notes yet—pin the first one!', '还没有留言，来贴第一张便签吧。')}</p>`;
  }
  return notes.map((note, idx) => {
    const tilt = ((idx % 5) - 2) * 0.65;
    const tint = TINTS.some(([id]) => id === note.tint) ? note.tint : 'cream';
    const bodyText = isEn && note.contentEn ? note.contentEn : note.content;
    const dateText = formatDate(note.created_at, isEn);
    const authorHtml = note.website
      ? `<a href="${escapeHTML(note.website)}" target="_blank" rel="noopener noreferrer">${escapeHTML(note.author)}</a>`
      : `<span>${escapeHTML(note.author)}</span>`;

    return `<article class="gb-note gb-note--${tint} ${note.pinned ? 'is-pinned' : ''}" style="--tilt:${tilt}deg">
      <div class="gb-note-top">
        <span class="gb-tag">${escapeHTML(tagLabel(note.tag, tr))}</span>
        ${note.pinned ? `<span class="gb-pin">${tr('PINNED', '置顶')}</span>` : ''}
      </div>
      <p class="gb-note-body">${escapeHTML(bodyText)}</p>
      <footer class="gb-note-foot">
        <strong>${authorHtml}</strong>
        <time datetime="${escapeHTML(note.created_at || '')}">${escapeHTML(dateText)}</time>
      </footer>
    </article>`;
  }).join('');
}

function getMineIds() {
  try {
    return new Set(JSON.parse(sessionStorage.getItem(CHAT_MINE_KEY) || '[]'));
  } catch {
    return new Set();
  }
}

function rememberMineId(id) {
  try {
    const set = getMineIds();
    set.add(id);
    sessionStorage.setItem(CHAT_MINE_KEY, JSON.stringify([...set].slice(-80)));
  } catch {}
}

function renderChatMarkup(messages, tr) {
  if (!messages.length) {
    return `<div class="chat-empty">
      <span class="chat-empty-icon" aria-hidden="true">🌙</span>
      <p>${tr('Today’s lounge is fresh and quiet.', '今天的聊天室刚刚清零，还很安静。')}</p>
      <small>${tr('Drop a casual thought—everything resets cleanly at midnight.', '随便聊两句、留个今日心情，今晚零点准时清空不留痕。')}</small>
    </div>`;
  }
  const mine = getMineIds();
  return messages.map((msg) => {
    const isMine = mine.has(msg.id);
    return `<div class="chat-msg ${isMine ? 'is-mine' : ''}">
      <span class="chat-ava" aria-hidden="true">${escapeHTML(msg.avatar || '🍞')}</span>
      <div class="chat-bubble-wrap">
        <div class="chat-meta">
          <strong>${escapeHTML(msg.nick)}</strong>
          <time datetime="${escapeHTML(msg.created_at || '')}">${escapeHTML(formatClock(msg.created_at))}</time>
        </div>
        <p class="chat-bubble">${escapeHTML(msg.content)}</p>
      </div>
    </div>`;
  }).join('');
}

export function renderGuestbook(main, layout, initialTab = 'board') {
  const { tr, heading, footer } = layout;
  const isEn = document.documentElement.lang === 'en';
  let activeTab = initialTab === 'chat' ? 'chat' : 'board';

  let savedNick = '';
  let savedAvatar = '🍞';
  try {
    savedNick = localStorage.getItem(CHAT_NICK_KEY) || '';
    const av = localStorage.getItem(CHAT_AVATAR_KEY);
    if (av && CHAT_AVATARS.includes(av)) savedAvatar = av;
  } catch {}
  if (!savedNick) {
    const pool = isEn ? RANDOM_NICKS_EN : RANDOM_NICKS_ZH;
    savedNick = pool[Math.floor(Math.random() * pool.length)];
  }

  main.innerHTML = `<div class="page guestbook-page">
    ${heading(
      tr('Guestbook & Daily Lounge', '留言看板与今日聊天室'),
      tr(
        'Pin a lasting sticky note on the wall, or drop into the daily lounge where every message vanishes cleanly at midnight.',
        '长期留痕贴在便签墙；想随便唠两句就进「今日聊天室」，每天北京时间 00:00 自动清空重来。'
      ),
      tr('drop by & say hi', '欢迎来串门'),
      'bread'
    )}

    <div class="gb-tabs" role="tablist" aria-label="${tr('Switch guestbook view', '切换留言板或今日聊天室')}">
      <button type="button" role="tab" data-gb-tab="board" aria-selected="${activeTab === 'board'}">
        ${tr('Sticky Wall · Permanent', '便签墙 · 长期留痕')}
      </button>
      <button type="button" role="tab" data-gb-tab="chat" aria-selected="${activeTab === 'chat'}">
        <span class="gb-live-dot" aria-hidden="true"></span>
        ${tr('Today’s Lounge · Midnight Reset', '今日聊天室 · 零点清零')}
      </button>
    </div>

    <div class="gb-panel" data-gb-panel="board" ${activeTab !== 'board' ? 'hidden' : ''}>
      <div class="gb-layout">
        <form class="gb-composer" novalidate>
          <div class="gb-composer-head">
            <h2>${tr('Pin a note', '贴一张便签')}</h2>
            <span class="gb-mode is-live">${tr('Live · Cloudflare D1', '实时同步 · Cloudflare D1')}</span>
          </div>

          <fieldset class="gb-picker">
            <legend>${tr('Topic', '留言标签')}</legend>
            <div class="gb-chips">
              ${TAGS.map(([id, en, zh], i) => `
                <label class="gb-chip">
                  <input type="radio" name="tag" value="${id}" ${i === 0 ? 'checked' : ''}>
                  <span>${tr(en, zh)}</span>
                </label>`).join('')}
            </div>
          </fieldset>

          <fieldset class="gb-picker">
            <legend>${tr('Paper color', '便签纸色')}</legend>
            <div class="gb-swatches">
              ${TINTS.map(([id, en, zh], i) => `
                <label class="gb-swatch gb-swatch--${id}" title="${tr(en, zh)}">
                  <input type="radio" name="tint" value="${id}" ${i === 0 ? 'checked' : ''} aria-label="${tr(en, zh)}">
                  <span></span>
                </label>`).join('')}
            </div>
          </fieldset>

          <div class="gb-fields">
            <label class="gb-field">
              <span>${tr('Your name / nickname *', '你的昵称 *')}</span>
              <input type="text" name="author" maxlength="24" required autocomplete="nickname" placeholder="${tr('e.g. Alex / An old friend', '例如：阿杰 / 路过的朋友')}">
            </label>
            <label class="gb-field">
              <span>${tr('Link (optional)', '主页或链接（选填）')}</span>
              <input type="url" name="website" maxlength="140" placeholder="https://...">
            </label>
          </div>

          <label class="gb-field">
            <span class="gb-label-row">
              <span>${tr('Message *', '想说的话 *')}</span>
              <small class="gb-count">0 / 280</small>
            </span>
            <textarea name="content" rows="3" maxlength="280" required placeholder="${tr('Say hi, share an idea, or recommend something good to watch...', '打个招呼、聊个 AI 想法，或者推荐一部最近喜欢的片子…')}"></textarea>
          </label>

          <div class="gb-trap" aria-hidden="true">
            <label>Leave empty<input type="text" name="trap" tabindex="-1" autocomplete="off"></label>
          </div>

          <div class="gb-submit-row">
            <button type="submit" class="gb-submit">${tr('Pin to board', '贴到看板')}</button>
            <p class="gb-status" role="status" aria-live="polite"></p>
          </div>
        </form>

        <section class="gb-board" aria-label="${tr('Pinned notes', '留言便签墙')}">
          <div class="gb-board-head">
            <h2>${tr('Notes on the wall', '墙上的便签')}</h2>
            <span class="gb-total"></span>
          </div>
          <div class="gb-grid" aria-live="polite">
            <p class="gb-empty">${tr('Loading notes...', '正在读取便签…')}</p>
          </div>
        </section>
      </div>
    </div>

    <div class="gb-panel" data-gb-panel="chat" ${activeTab !== 'chat' ? 'hidden' : ''}>
      <section class="chat-room" aria-label="${tr('Daily ephemeral chatroom', '今日零点清零聊天室')}">
        <header class="chat-head">
          <div class="chat-head-left">
            <h2>${tr('Today’s Lounge', '今日茶水间')}</h2>
            <span class="chat-day-tag" data-chat-day></span>
          </div>
          <span class="chat-countdown" data-chat-countdown>${formatCountdown('', isEn)}</span>
        </header>

        <div class="chat-stream" data-chat-stream aria-live="polite">
          <p class="gb-empty">${tr('Connecting to today’s room...', '正在进入今日聊天室…')}</p>
        </div>

        <form class="chat-form" novalidate>
          <div class="chat-identity-row">
            <div class="chat-avatars" role="radiogroup" aria-label="${tr('Choose avatar', '选择头像')}">
              ${CHAT_AVATARS.map((emo) => `
                <label class="chat-ava-opt">
                  <input type="radio" name="avatar" value="${emo}" ${emo === savedAvatar ? 'checked' : ''}>
                  <span>${emo}</span>
                </label>`).join('')}
            </div>
            <input class="chat-nick-input" type="text" name="nick" maxlength="18" value="${escapeHTML(savedNick)}" placeholder="${tr('Nickname', '临时昵称')}" aria-label="${tr('Nickname', '临时昵称')}">
          </div>
          <div class="chat-input-row">
            <input class="chat-msg-input" type="text" name="content" maxlength="240" autocomplete="off" placeholder="${tr('Say something for today only (Enter to send)...', '随便聊两句，今天 24:00 准时消失（回车发送）…')}">
            <button type="submit" class="chat-send">${tr('Send', '发送')}</button>
          </div>
          <div class="gb-trap" aria-hidden="true">
            <input type="text" name="trap" tabindex="-1" autocomplete="off">
          </div>
          <p class="chat-status" data-chat-status role="status" aria-live="polite"></p>
        </form>
      </section>
    </div>

    ${footer()}
  </div>`;

  let disposed = false;
  let chatResetAt = '';
  let chatPollTimer = 0;
  let countdownTimer = 0;
  let lastChatCount = -1;

  // --- Tabs ---
  const tabBtns = [...main.querySelectorAll('[data-gb-tab]')];
  const panels = [...main.querySelectorAll('[data-gb-panel]')];
  const switchTab = (next) => {
    activeTab = next;
    tabBtns.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.gbTab === next)));
    panels.forEach((p) => { p.hidden = p.dataset.gbPanel !== next; });
    const nextHash = next === 'chat' ? '#guestbook/chat' : '#guestbook';
    if (location.hash !== nextHash) history.replaceState(null, '', nextHash);
    if (next === 'chat') {
      loadChat(true);
      startChatLoop();
    } else {
      stopChatLoop();
    }
  };
  tabBtns.forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.gbTab)));

  // --- Sticky Notes Logic ---
  const form = main.querySelector('.gb-composer');
  const textarea = form.querySelector('textarea[name="content"]');
  const counter = form.querySelector('.gb-count');
  const statusEl = form.querySelector('.gb-status');
  const submitBtn = form.querySelector('.gb-submit');
  const grid = main.querySelector('.gb-grid');
  const totalEl = main.querySelector('.gb-total');
  let currentNotes = [];

  const paint = (notes) => {
    if (disposed) return;
    currentNotes = notes;
    totalEl.textContent = tr(`${notes.length} notes`, `共 ${notes.length} 条`);
    grid.innerHTML = renderNotesMarkup(notes, tr, isEn);
  };
  const setStatus = (msg, isError = false) => {
    statusEl.textContent = msg;
    statusEl.classList.toggle('is-error', isError);
  };
  textarea.addEventListener('input', () => {
    counter.textContent = `${textarea.value.length} / 280`;
  });

  async function loadNotes() {
    try {
      const response = await fetch(`${API_BASE}/api/messages`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      paint(Array.isArray(data.messages) ? data.messages : []);
    } catch {
      paint(loadLocalNotes());
      setStatus(tr('Could not reach live board; showing local preview.', '暂未连上云端留言服务，当前显示本地预览。'), true);
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setStatus('');
    const formData = new FormData(form);
    const author = String(formData.get('author') || '').trim();
    const content = String(formData.get('content') || '').trim();
    const tag = String(formData.get('tag') || 'hi');
    const tint = String(formData.get('tint') || 'cream');
    const website = String(formData.get('website') || '').trim();
    const trap = String(formData.get('trap') || '').trim();

    if (!author) {
      setStatus(tr('Please enter a name or nickname.', '先写一个昵称吧。'), true);
      form.querySelector('input[name="author"]').focus();
      return;
    }
    if (content.length < 2) {
      setStatus(tr('Please write at least 2 characters.', '留言至少写 2 个字哦。'), true);
      textarea.focus();
      return;
    }
    if (website && !/^https?:\/\/\S+/i.test(website)) {
      setStatus(tr('Link should start with https:// or http://', '链接请以 https:// 或 http:// 开头。'), true);
      return;
    }

    submitBtn.disabled = true;
    try {
      const response = await fetch(`${API_BASE}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author, content, tag, tint, website, trap }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus(
          result.error === 'RATE_LIMITED'
            ? tr('Too many notes in a short time—try again in a few minutes.', '发得太快啦，几分钟后再贴新便签吧。')
            : tr('Could not submit note. Please try again.', '提交失败，请稍后重试。'),
          true
        );
        submitBtn.disabled = false;
        return;
      }
      if (result.message) {
        const pinned = currentNotes.filter((n) => n.pinned);
        const rest = currentNotes.filter((n) => !n.pinned);
        paint([...pinned, result.message, ...rest]);
      } else {
        await loadNotes();
      }
      form.reset();
      counter.textContent = '0 / 280';
      setStatus(tr('Pinned to the wall! Thanks for stopping by.', '便签已贴上墙，谢谢来逛！'));
      playCue('copy');
    } catch {
      setStatus(tr('Network error. Please try again.', '网络开小差了，请稍后再试。'), true);
    } finally {
      submitBtn.disabled = false;
    }
  });

  // --- Daily Chatroom Logic ---
  const chatStream = main.querySelector('[data-chat-stream]');
  const chatDayEl = main.querySelector('[data-chat-day]');
  const chatCountdownEl = main.querySelector('[data-chat-countdown]');
  const chatForm = main.querySelector('.chat-form');
  const chatMsgInput = chatForm.querySelector('.chat-msg-input');
  const chatNickInput = chatForm.querySelector('.chat-nick-input');
  const chatSendBtn = chatForm.querySelector('.chat-send');
  const chatStatusEl = main.querySelector('[data-chat-status]');

  const setChatStatus = (msg, isError = false) => {
    chatStatusEl.textContent = msg;
    chatStatusEl.classList.toggle('is-error', isError);
  };

  async function loadChat(forceScroll = false) {
    if (disposed) return;
    try {
      const response = await fetch(`${API_BASE}/api/chat`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (disposed) return;
      chatResetAt = data.reset_at || '';
      chatDayEl.textContent = data.day_key ? `${data.day_key} · ${tr(`${data.messages.length} msgs`, `今日 ${data.messages.length} 条`)}` : '';
      const nearBottom = chatStream.scrollHeight - chatStream.scrollTop - chatStream.clientHeight < 70;
      chatStream.innerHTML = renderChatMarkup(Array.isArray(data.messages) ? data.messages : [], tr);
      if (forceScroll || nearBottom || data.messages.length !== lastChatCount) {
        chatStream.scrollTop = chatStream.scrollHeight;
      }
      lastChatCount = data.messages.length;
    } catch {
      if (disposed) return;
      chatStream.innerHTML = `<p class="gb-empty">${tr('Could not reach today’s chatroom right now.', '暂未连上今日聊天室，请稍后刷新。')}</p>`;
    }
  }

  const tickCountdown = () => {
    if (disposed) return;
    chatCountdownEl.textContent = formatCountdown(chatResetAt, isEn);
  };

  function startChatLoop() {
    stopChatLoop();
    tickCountdown();
    countdownTimer = setInterval(tickCountdown, 1000);
    chatPollTimer = setInterval(() => {
      if (!document.hidden && activeTab === 'chat') loadChat(false);
    }, 5000);
  }

  function stopChatLoop() {
    clearInterval(chatPollTimer);
    clearInterval(countdownTimer);
  }

  chatForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    setChatStatus('');
    const fd = new FormData(chatForm);
    const nick = String(fd.get('nick') || '').trim();
    const avatar = String(fd.get('avatar') || '🍞');
    const content = String(fd.get('content') || '').trim();
    const trap = String(fd.get('trap') || '').trim();

    if (!nick) {
      setChatStatus(tr('Pick a quick nickname first.', '先起个临时昵称吧。'), true);
      chatNickInput.focus();
      return;
    }
    if (!content) {
      chatMsgInput.focus();
      return;
    }
    try {
      localStorage.setItem(CHAT_NICK_KEY, nick);
      localStorage.setItem(CHAT_AVATAR_KEY, avatar);
    } catch {}

    chatSendBtn.disabled = true;
    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nick, avatar, content, trap }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setChatStatus(
          result.error === 'RATE_LIMITED'
            ? tr('Slow down a bit—take a breather before sending more.', '发得太快啦，稍等片刻再聊。')
            : tr('Could not send message. Please try again.', '发送失败，请重试。'),
          true
        );
        return;
      }
      if (result.message?.id) rememberMineId(result.message.id);
      chatMsgInput.value = '';
      playCue('tick');
      await loadChat(true);
      chatMsgInput.focus();
    } catch {
      setChatStatus(tr('Network error. Please retry.', '网络开小差了，请重试。'), true);
    } finally {
      chatSendBtn.disabled = false;
    }
  });

  loadNotes();
  if (activeTab === 'chat') {
    loadChat(true);
    startChatLoop();
  }

  return {
    disconnect: () => {
      disposed = true;
      stopChatLoop();
    },
  };
}
