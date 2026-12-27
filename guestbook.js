// Use same-origin API on canyonpan.com (Cloudflare Edge), fallback to https://canyonpan.com on GitHub Pages / localhost
const isCustomHost = typeof location !== 'undefined' && /(^|\.)canyonpan\.com$/i.test(location.hostname);
export const GUESTBOOK_API = isCustomHost ? '' : 'https://canyonpan.com';

const LOCAL_STORAGE_KEY = 'canyon-guestbook-local-v1';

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

function saveLocalNotes(notes) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(notes.slice(0, 60)));
  } catch {}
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

export function renderGuestbook(main, layout) {
  const { tr, heading, footer } = layout;
  const isEn = document.documentElement.lang === 'en';
  const liveMode = Boolean(GUESTBOOK_API);

  main.innerHTML = `<div class="page guestbook-page">
    ${heading(
      tr('Guestbook', '留言看板'),
      tr(
        'A pinboard for friends dropping by, collaborators, and anyone who wants to say hi—no login required.',
        '给路过的朋友、同行或想聊合作的人留一块便签墙——不用登录，想到什么就贴一张。'
      ),
      tr('leave a little note', '欢迎来串门'),
      'bread'
    )}
    <div class="gb-layout">
      <form class="gb-composer" novalidate>
        <div class="gb-composer-head">
          <h2>${tr('Pin a note', '贴一张便签')}</h2>
          <span class="gb-mode ${liveMode ? 'is-live' : ''}">
            ${liveMode
              ? tr('Live · Cloudflare D1', '实时同步 · Cloudflare D1')
              : tr('Local preview · Ready for Cloudflare D1', '本地预览 · 已就绪 Cloudflare D1 后端')}
          </span>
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
    ${footer()}
  </div>`;

  const form = main.querySelector('.gb-composer');
  const textarea = form.querySelector('textarea[name="content"]');
  const counter = form.querySelector('.gb-count');
  const statusEl = form.querySelector('.gb-status');
  const submitBtn = form.querySelector('.gb-submit');
  const grid = main.querySelector('.gb-grid');
  const totalEl = main.querySelector('.gb-total');

  let currentNotes = [];
  let disposed = false;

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
    if (!liveMode) {
      paint(loadLocalNotes());
      return;
    }
    try {
      const response = await fetch(`${GUESTBOOK_API.replace(/\/$/, '')}/api/messages`);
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

    if (!liveMode) {
      const note = {
        id: `local-${Date.now()}`,
        author: author.slice(0, 24),
        content: content.slice(0, 280),
        tag,
        tint,
        website: website || null,
        pinned: 0,
        created_at: new Date().toISOString(),
      };
      const pinned = currentNotes.filter((n) => n.pinned);
      const rest = currentNotes.filter((n) => !n.pinned);
      const next = [...pinned, note, ...rest];
      saveLocalNotes(next);
      paint(next);
      form.reset();
      counter.textContent = '0 / 280';
      setStatus(tr('Pinned locally! Connect your Cloudflare Worker URL to publish globally.', '已贴在本地预览墙！填上 Cloudflare Worker 地址后即可全网同步。'));
      submitBtn.disabled = false;
      return;
    }

    try {
      const response = await fetch(`${GUESTBOOK_API.replace(/\/$/, '')}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author, content, tag, tint, website, trap }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (result.error === 'RATE_LIMITED') {
          setStatus(tr('Too many notes in a short time—try again in a few minutes.', '发得太快啦，几分钟后再贴新便签吧。'), true);
        } else {
          setStatus(tr('Could not submit note. Please try again.', '提交失败，请稍后重试。'), true);
        }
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
    } catch {
      setStatus(tr('Network error. Please try again.', '网络开小差了，请稍后再试。'), true);
    } finally {
      submitBtn.disabled = false;
    }
  });

  loadNotes();
  return { disconnect: () => { disposed = true; } };
}
