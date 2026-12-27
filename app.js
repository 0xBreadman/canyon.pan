import { toastie, doodles, chain, desk } from './doodles.js?v=5.6';
const root = document.documentElement;
const main = document.querySelector('main');
const sidebar = document.querySelector('.sidebar');
const mobile = document.querySelector('.mobile-header');
const drawer = document.querySelector('.drawer');
const wechat = document.querySelector('.wechat-dialog');
const lightbox = document.querySelector('.lightbox');
const lightboxStage = lightbox.querySelector('.lightbox-stage');
const zoomToggle = lightbox.querySelector('.zoom-toggle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const desktop = matchMedia('(min-width: 960px)');
const email = 'py1844636897@foxmail.com';
const github = 'https://github.com/0xBreadman';
const linkedin = 'https://www.linkedin.com/in/%E8%B0%95-%E6%BD%98-9457b4424/';
const feishu = 'https://ocnl33werhxq.feishu.cn/wiki/GxyDwFQociugZnkuvFMcCeRlnse';
const resume = './assets/resume/Canyon-Pan-CV.pdf?v=5.6';
const portrait = './assets/profile/yu-pan-portrait.webp';
const tr = (en, zh) => root.lang === 'en' ? en : zh;
const asset = (file) => './assets/' + file;

const icons = {
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  chat: '<path d="M13 5a7 6 0 1 0-8 9l-1 3 4-2h2"/><path d="M20 16a5.5 4.5 0 1 0-2 2l3 1-1-3Z"/>',
  github: '<path d="M8 20v-3c-3 0-3-2-4-3m12 6v-3c0-1-.3-2-1-2 3-.4 5-1.5 5-5 0-1.3-.4-2.4-1.3-3.3.2-.8.2-1.9-.3-2.7-1.2 0-2.3.5-3 1a12 12 0 0 0-6.8 0c-.7-.5-1.8-1-3-1-.5.8-.5 1.9-.3 2.7C4.4 7.6 4 8.7 4 10c0 3.5 2 4.6 5 5-.7 0-1 1-1 2"/>',
  linkedin: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 11v5m4 0v-5m0 2a2 2 0 0 1 4 0v3M8 8h.01"/>',
  file: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8Zm0 0v5h5M8 12h8m-8 4h6"/>',
  feishu: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M8 7h8M8 11h6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon: '<path d="M20.7 13.5A8.9 8.9 0 0 1 10.5 3.3 9 9 0 1 0 20.7 13.5Z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;

const bio = [
  'Based in Guangzhou. Six years in cross-border brand content & film—now turning content strategy, AI workflows, and internal tools into real business leverage. Off the clock: exhibitions, good light, AI tinkering, and baking ideas.',
  '常驻广州。做过 6 年出海品牌内容与影像，现在专注把内容策略、AI 工作流和内部小工具真正落地到业务里。工作之外：逛展、拍光影、折腾 AI，也欢迎朋友来这儿串门。',
];
const links = [
  ['home', 'Home', 'Home', '首页', '首页'],
  ['projects', 'Projects', 'Projects', '项目与落地', '项目'],
  ['works', 'Works', 'Works', '网站与影像', '作品'],
  ['about', 'About & CV', 'About', '关于与履历', '履历'],
  ['guestbook', 'Guestbook', 'Board', '留言看板', '留言'],
];
const aliases = {
  profile: 'home', top: 'home', websites: 'works/websites', work: 'works/websites',
  'site-cases': 'works/websites', films: 'works/films', archive: 'works/films',
  contact: 'about/contact', experience: 'about/experience',
  board: 'guestbook', notes: 'guestbook', messages: 'guestbook',
};
const charms = [
  ['bread', 'doodles/bread-charm.webp', '#about/experience', ['Canyon', '个人履历'], ['Experience', '查看履历']],
  ['gpt', 'charms/gpt-charm.svg?v=5.3', '#projects', ['ChatGPT', 'ChatGPT'], ['Projects & AI', '项目与落地']],
  ['sneaker', 'charms/sneaker-charm.png', '#works/websites', ['Footwear', '球鞋'], ['Website Cases', '网站案例']],
  ['wuhuang', 'charms/wuhuang-charm.png', '#works/films', ['Wuhuang IP', '吾皇联名'], ['Brand Films', '品牌影像']],
  ['claude', 'charms/claude-charm.svg?v=5.3', '#projects', ['Claude', 'Claude'], ['Projects & AI', '项目与落地']],
  ['gemini', 'charms/gemini-charm.svg?v=5.3', '#projects', ['Gemini', 'Gemini'], ['Projects & AI', '项目与落地']],
  ['jewelry', 'charms/jewelry-charm.png', '#works/websites', ['Jewelry', '首饰'], ['Website Cases', '网站案例']],
];
const prints = [
  ['project-evidence/project-02-film-02.webp', 'Sweetnight × Wuhuang', '甜秘密 × 吾皇联名'],
  ['studio-thumbs/media-003.jpg', 'Sweetnight 30s Commercial', '甜秘密 30 秒主宣片'],
  ['studio-thumbs/media-006.webp', 'Good Dreams Naturally', '自然会有好梦'],
  ['studio-thumbs/media-024.webp', 'Offline Creator Interview', '线下活动达人专访'],
  ['studio-thumbs/media-009.jpg', 'GMEELAN Sakura Spray', 'GMEELAN 樱花喷雾'],
  ['studio-thumbs/media-027.jpg', 'Sea Buckthorn Lazy Cream', '海茴香懒人霜主图'],
  ['studio-thumbs/media-007.jpg', 'Blue Tansy Facial Oil', '蓝艾菊精华产品片'],
  ['studio-thumbs/media-011.jpg', 'Glostar Pearl Serum', 'Glostar 珍珠精华'],
  ['studio-thumbs/media-020.jpg', 'Wig Creator Collab', '假发红人佩戴合作'],
  ['studio-thumbs/media-038.jpg', 'AI Wig Performance Ad', '假发 AI 投放广告'],
  ['studio-thumbs/media-008.jpg', 'GMEELAN Brightening', 'GMEELAN 樱花嫩肤'],
  ['studio-thumbs/media-012.jpg', '2026 Bob Wig Trends', '2026 Bob 假发趋势'],
];
const shelfSystems = [
  ['#projects?focus=02', 'dashboards/influencer-overview.webp', 'radar.internal', ['Influencer Radar', '红人情报雷达'], ['6,000+ creators · 4 US search trends · Cloudflare D1', '6,000+ 达人档案 · 美区 4 源趋势 · Cloudflare D1']],
  ['#projects?focus=03', 'dashboards/shopify-overview.webp', 'ops.shopify.radar', ['Shopify Ops Radar', 'Shopify 经营预警台'], ['7 views · SKU heatmap · 1-click A4 morning brief', '7 大实战视图 · 规格库存热力 · 一键 A4 双语晨报']],
  ['#projects?focus=04', 'prompt-dock/live-editor-shelf.jpg?v=5.3', 'Prompt Dock.app', ['Prompt Dock', 'Prompt Dock'], ['80%+ fewer prompt-recall clicks · 3 custom trigger speeds', '一按一拖减少 80%+ 跨模型提示词翻找动作 · 3 种自定义交互']],
  ['#projects?focus=05', 'faceveil/faceveil-face.jpg?v=5.3', 'FaceVeil Studio', ['FaceVeil Studio', 'FaceVeil Studio'], ['Batch download, subtitle erase, face veil & depth maps', '批量拉片 · 去红人字幕 · 人脸防侵权脱敏 · 深度图动作复刻']],
];
const shelfSites = [
  ['#case/web-0', 'site-cases/jewelry-about.webp', 'adornyu / jewelry', ['Jewelry', '首饰'], ['Editorial storytelling & warm hierarchy', '品牌叙事节奏与温暖色彩秩序']],
  ['#case/web-1', 'site-cases/footwear-home.webp', 'murmur / footwear', ['Footwear', '球鞋'], ['Bold display type & curated collection grid', '强表现力排版与精选鞋墙栅格']],
  ['#case/web-2', 'site-cases/workspace-home-desktop.webp', 'modular / workspace', ['Workspace', '桌搭'], ['Restrained layout & product configurator', '克制商业界面与模块化产品配置器']],
];

let routeVersion = 0;
let viewObserver;
let stripPaused = false;
let projectFilter = 'all';
let previousPath = '';
const closeDialogs = () => [drawer, wechat, lightbox].forEach((dialog) => { if (dialog.open) dialog.close(); });
const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };

function identity() {
  return `<a class="identity" href="#home">${toastie}<strong>canyon pan</strong></a>`;
}
function nav(active, compact = false) {
  return `<nav aria-label="${tr('Main navigation', '主导航')}">${links.map(([id, en, enShort, zh, zhShort]) =>
    `<a href="#${id}" ${active === id ? 'aria-current="page"' : ''}>${tr(compact ? enShort : en, compact ? zhShort : zh)}</a>`).join('')}</nav>`;
}
function profileText() {
  return `<div class="doodles">${Object.values(doodles).join('')}</div>
    <p class="profile-role">${tr('Content <em class="hand">Lead</em>,<br>AI Content & <em class="hand">Systems</em>', '内容负责人 ·<br>AI <em class="hand">内容</em>与<em class="hand">工具</em>落地')}</p><p class="profile-bio">${tr(...bio)}</p>`;
}
function external(href, label) {
  return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}
function pdf(label) {
  return `<a href="${resume}" download="Canyon-Pan-CV.pdf">${label}</a>`;
}
function emailLink(label, leadingIcon = '') {
  return `<a href="mailto:${email}" title="${email}" data-copy>${leadingIcon}<span>${label}</span></a>`;
}
function wechatButton(label) {
  return `<button type="button" data-wechat>${label}</button>`;
}
function utilities() {
  return `<div class="utilities">
    ${emailLink('Email', icon('mail'))}
    ${wechatButton(icon('chat') + tr('WeChat', '微信'))}
    ${external(github, icon('github') + 'GitHub')}
    ${external(linkedin, icon('linkedin') + 'LinkedIn')}
    ${external(feishu, icon('feishu') + tr('Feishu CV', '飞书简历'))}
    ${pdf(icon('file') + tr('Résumé PDF', '简历 PDF'))}
    </div>`;
}
function themeLabel() {
  return root.dataset.theme === 'dark' ? tr('Use light theme', '切换浅色主题') : tr('Use dark theme', '切换深色主题');
}
function updateThemeButtons() {
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.innerHTML = icon(root.dataset.theme === 'dark' ? 'sun' : 'moon');
    button.title = themeLabel();
    button.setAttribute('aria-label', themeLabel());
  });
}
function controls(compact = false) {
  const theme = '<button class="icon-button" type="button" data-theme-toggle></button>';
  const language = `<button class="language-button" type="button" data-language lang="${tr('zh-CN', 'en')}" aria-label="${tr('Switch to Chinese', 'Switch to English')}">${tr('中文', 'EN')}</button>`;
  return compact ? language + theme : theme + language;
}
function renderShell(active) {
  document.querySelector('.skip-link').textContent = tr('Skip to content', '跳到正文');
  sidebar.innerHTML = `<div class="sidebar-body">${identity()}${profileText()}${utilities()}${nav(active)}</div>
    <div class="sidebar-footer">${controls()}</div>`;
  mobile.innerHTML = `<div class="mobile-top">${identity()}<div class="mobile-controls">${controls(true)}<button type="button" class="icon-button" data-menu aria-haspopup="dialog" aria-label="${tr('Open menu', '打开菜单')}">${icon('menu')}</button></div></div>${nav(active, true)}`;
  drawer.innerHTML = `<div class="drawer-head"><h2 id="drawer-title">Canyon Pan</h2><button type="button" class="icon-button" data-close autofocus aria-label="${tr('Close menu', '关闭菜单')}">×</button></div>${profileText()}${utilities()}${nav(active)}`;
  updateThemeButtons();
}
function actions(closing = false) {
  return `<div class="actions">${emailLink(closing ? 'Email' : tr('Copy Email', '复制邮箱'))}${closing ? wechatButton(tr('WeChat', '微信')) : ''}${pdf(closing ? tr('Résumé', '简历 PDF') : tr('Résumé PDF', '简历 PDF'))}${external(feishu, tr('Feishu CV', '飞书简历'))}<a href="#guestbook">${tr('Guestbook', '留言板')}</a></div>`;
}
function footer() {
  return `<footer class="page-footer"><span>© 2026 Canyon Pan</span><button type="button" data-top>${tr('Back to top', '回到顶部')}</button></footer>`;
}
function heading(title, subtitle, kicker = '', doodleKey = '') {
  const doodle = doodleKey && doodles[doodleKey] ? `<span class="heading-doodle" aria-hidden="true">${doodles[doodleKey]}</span>` : '';
  const kickerHtml = kicker ? `<p class="page-kicker"><span class="hand">${kicker}</span>${doodle}</p>` : '';
  return `<header class="page-heading">${kickerHtml}<h1 tabindex="-1">${title}</h1><p>${subtitle}</p></header>`;
}

function renderHome() {
  const shelfCard = ([href, file, barLabel, title, desc], mode) => `
    <a class="window-card window-card--${mode}" href="${href}">
      <div class="window-frame">
        <div class="window-bar" aria-hidden="true">
          <span class="window-dots"><i></i><i></i><i></i></span>
          <span class="window-url">${barLabel}</span>
        </div>
        <div class="window-screen">
          <img src="${asset(file)}" alt="" loading="lazy" decoding="async">
        </div>
      </div>
      <div class="window-meta">
        <h3>${tr(...title)}</h3>
        <p>${tr(...desc)}</p>
      </div>
    </a>`;

  main.innerHTML = `<section class="studio" aria-labelledby="wordmark-title">
    <div class="keychain" aria-label="${tr('Interactive keychain navigation', '交互挂件导航')}">
      <div class="carabiner">${chain}</div>
      ${charms.map(([id, file, href, label, dest]) => `
        <div class="swing swing--${id}">
          <a class="charm" href="${href}" aria-label="${tr(...label)} — ${tr(...dest)}">
            <span class="links" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            <span class="pendant"><img src="${asset(file)}" alt="" decoding="async"></span>
            <span class="charm-pill"><strong>${tr(...label)}</strong><span>${tr(...dest)}</span></span>
          </a>
        </div>`).join('')}
    </div>
    <div class="wordmark">
      <h1 id="wordmark-title" tabindex="-1" aria-label="canyon">can${toastie}yon</h1>
      <p>${tr(
        `turning brand ideas into films that move ${doodles.film},<br>AI workflows that scale ${doodles.sparkle}, and tools teams actually use ${doodles.bread}`,
        `把想法做成看得见的影像 ${doodles.film}、<br>跑得起来的 AI 工作流 ${doodles.sparkle}，和团队爱用的工具 ${doodles.bread}`
      )}</p>
    </div>
  </section>
  <section class="filmstrip" aria-label="${tr('Film frames', '视频作品亮眼帧')}">
    <button class="pause-strip" type="button" data-pause></button>
    <div class="print-viewport"><div class="print-track">${[false, true].map((duplicate) => `
      <div class="print-set" ${duplicate ? 'aria-hidden="true"' : ''}>${prints.map(([file, en, zh]) => `
        <button type="button" class="print" ${duplicate ? 'tabindex="-1"' : ''} data-image="${asset(file)}" data-caption="${tr(en, zh)}">
          <img src="${asset(file)}" alt="" loading="lazy" decoding="async"><span class="hand">${tr(en, zh)}</span>
        </button>`).join('')}</div>`).join('')}</div></div>
  </section>
  <div class="home-bottom">
    <section class="home-shelf" aria-label="${tr('Systems, tools and web visual explorations', '自建看板与网站视觉陈列')}">
      <div class="shelf-group">
        <div class="shelf-head">
          <div>
            <p class="eyebrow">${tr('BUILT IN CODE', '自建系统与工具')}</p>
            <h2>${tr('Internal AI radars & tools', '业务看板与效率工具')}</h2>
          </div>
          <a class="shelf-more" href="#projects?filter=tools">${tr('All projects', '查看全部项目')}</a>
        </div>
        <div class="shelf-grid shelf-grid--systems">${shelfSystems.map((item) => shelfCard(item, 'app')).join('')}</div>
      </div>
      <div class="shelf-group">
        <div class="shelf-head">
          <div>
            <p class="eyebrow">${tr('WEB DESIGN', '网站设计')}</p>
            <h2>${tr('Website Cases', '网站案例')}</h2>
          </div>
          <a class="shelf-more" href="#works/websites">${tr('All cases', '查看全部案例')}</a>
        </div>
        <div class="shelf-grid">${shelfSites.map((item) => shelfCard(item, 'site')).join('')}</div>
      </div>
    </section>
    <section class="closing">
      <div class="closing-copy"><p class="hand closing-eyebrow">${tr('thanks for stopping by!', '谢谢来逛！')}</p>
      <h2>${tr('Let’s make<br>something<br>together.', '有意思的事，<br>一起做点什么。')}</h2>
      ${actions(true)}</div>
      <div class="desk-art">${desk}</div>
    </section>${footer()}
  </div>`;

  updatePause(main.querySelector('.filmstrip'));
  const studio = main.querySelector('.studio');
  const keychain = studio.querySelector('.keychain');
  let collapseTimer = 0;

  const setSpread = (open) => {
    clearTimeout(collapseTimer);
    if (open) {
      keychain.classList.add('is-spread');
    } else {
      collapseTimer = setTimeout(() => {
        if (!keychain.matches(':hover') && !keychain.matches(':focus-within')) {
          keychain.classList.remove('is-spread');
        }
      }, 120);
    }
  };

  keychain.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') setSpread(true);
  });
  keychain.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') setSpread(false);
  });
  keychain.addEventListener('focusin', () => setSpread(true));
  keychain.addEventListener('focusout', () => setSpread(false));

  studio.onpointermove = (event) => {
    if (reducedMotion.matches || event.pointerType !== 'mouse') return;
    const bounds = studio.getBoundingClientRect();
    studio.style.setProperty('--sway', `${(event.clientX - bounds.left - bounds.width / 2) / bounds.width * 3.2}deg`);
  };
  studio.onpointerleave = () => studio.style.removeProperty('--sway');
}

function updatePause(strip) {
  strip.toggleAttribute('data-paused', stripPaused);
  const button = strip.querySelector('[data-pause]');
  button.textContent = stripPaused ? tr('Play', '播放') : tr('Pause', '暂停');
  button.setAttribute('aria-label', stripPaused ? tr('Play studio prints', '播放工作室剪影') : tr('Pause studio prints', '暂停工作室剪影'));
}

function qr(kind) {
  const isWechat = kind === 'wechat';
  const file = isWechat ? 'contact/wechat-qr.svg' : 'contact/linkedin-qr.svg';
  const label = isWechat ? tr('Canyon Pan’s WeChat QR code', '潘谕的微信二维码') : tr('Canyon Pan’s LinkedIn QR code', '潘谕的领英二维码');
  return `<div class="qr-paper ${kind}"><div class="qr-code"><img src="${asset(file)}" alt="${label}" loading="lazy" decoding="async"></div></div>`;
}
function locationRoute() {
  const [hash, query] = location.hash.slice(1).split('?');
  const params = new URLSearchParams(query);
  const path = Object.hasOwn(aliases, hash) ? aliases[hash] : hash || 'home';
  const film = /^case\/film-([0-7])$/.exec(path);
  const website = /^case\/web-([0-2])$/.exec(path);
  if (film) return { page: 'works', view: 'film-detail', path, index: Number(film[1]), target: params.get('pick') ? `film-${params.get('pick')}` : '' };
  if (website) return { page: 'works', view: 'website-detail', path, index: Number(website[1]) };
  if (path === 'works/films') return { page: 'works', view: 'films', path };
  if (path === 'works' || path === 'works/websites') return { page: 'works', view: 'websites', path };
  if (path === 'projects') {
    const focus = /^(0[1-8])$/.test(params.get('focus')) ? params.get('focus') : '';
    return { page: 'projects', view: 'projects', path, focus, filter: params.get('filter'), target: focus ? `project-${focus}` : '' };
  }
  if (path === 'about' || path === 'about/contact' || path === 'about/experience') {
    return { page: 'about', view: 'about', path, target: path.split('/')[1] };
  }
  if (path === 'guestbook') {
    return { page: 'guestbook', view: 'guestbook', path };
  }
  return { page: 'home', view: 'home', path: 'home' };
}

async function render({ preserveScroll = false, filterButton } = {}) {
  const version = ++routeVersion;
  const route = locationRoute();
  const activeToggle = document.activeElement?.matches('[data-language]')
    ? (desktop.matches ? '.sidebar' : '.mobile-header') + ' [data-language]' : '';
  const oldScroll = window.scrollY;
  const samePath = previousPath === route.path;
  closeDialogs();
  main.setAttribute('aria-busy', 'true');
  try {
    const filmView = route.view === 'films' || route.view === 'film-detail';
    let views;
    let data;
    let guestbookMod;
    if (route.page === 'guestbook') {
      guestbookMod = await import('./guestbook.js?v=5.6');
    } else if (route.page !== 'home') {
      [views, data] = await Promise.all([
        import('./views.js?v=5.6'),
        filmView ? import('./films.js?v=5.6') : import('./data.js?v=5.6'),
      ]);
    }
    if (version !== routeVersion) return;
    viewObserver?.disconnect();
    viewObserver = undefined;
    main.querySelectorAll('video').forEach((video) => {
      video.pause();
      video.removeAttribute('src');
      video.load();
    });
    renderShell(route.page);
    main.dataset.view = route.view;
    const layout = { tr, asset, portrait, linkedin, feishu, external, heading, actions, footer, qr, doodles };
    if (guestbookMod) {
      viewObserver = guestbookMod.renderGuestbook(main, layout);
    } else if (!views) {
      renderHome();
    } else {
      if (route.view === 'projects') {
        if (route.focus) projectFilter = 'all';
        else if (!samePath || route.filter) projectFilter = ['brand', 'tools'].includes(route.filter) ? route.filter : 'all';
      }
      viewObserver = views.renderView(main, route, data, layout, projectFilter);
    }
    main.setAttribute('aria-busy', 'false');
    if (filterButton) {
      main.querySelector(`[data-filter="${filterButton}"]`)?.focus({ preventScroll: true });
      window.scrollTo(0, oldScroll);
    } else if (preserveScroll) {
      if (activeToggle) document.querySelector(activeToggle)?.focus({ preventScroll: true });
      window.scrollTo(0, oldScroll);
    } else {
      if (!samePath) window.scrollTo(0, 0);
      const destination = route.target && document.getElementById(route.target);
      if (destination) {
        destination.focus({ preventScroll: true });
        const top = destination.getBoundingClientRect().top;
        const header = desktop.matches ? 0 : mobile.offsetHeight;
        if (route.view !== 'film-detail' || top >= innerHeight - 40 || top < header) {
          destination.scrollIntoView({ block: 'start', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
        }
      } else {
        window.scrollTo(0, 0);
        if (previousPath) main.querySelector('h1')?.focus({ preventScroll: true });
      }
    }
    previousPath = route.path;
  } catch (error) {
    if (version !== routeVersion) return;
    main.setAttribute('aria-busy', 'false');
    main.innerHTML = `<div class="page"><p>${tr('This page didn’t load. Refresh to try again.', '页面加载失败，请刷新重试。')}</p><a href="#home">${tr('Back to Home', '返回首页')}</a></div>`;
    console.error(error);
  }
}

function openWechat() {
  wechat.innerHTML = `<div class="dialog-head"><h2 id="wechat-title">${tr('WeChat QR', '微信扫码')}</h2><button type="button" class="icon-button" data-close autofocus aria-label="${tr('Close', '关闭')}">×</button></div>${qr('wechat')}<p>${tr('Scan in WeChat to say hi.', '打开微信扫一扫。')}</p>`;
  wechat.showModal();
}
function setZoom(actual) {
  lightboxStage.classList.toggle('actual-size', actual);
  lightboxStage.scrollTop = 0;
  lightboxStage.scrollLeft = 0;
  zoomToggle.textContent = actual ? tr('Fit to window', '适应窗口') : tr('Actual size', '原始尺寸');
  zoomToggle.setAttribute('aria-pressed', String(actual));
}
function openImage(src, label) {
  lightbox.querySelector('#image-caption').textContent = label;
  lightbox.querySelector('.lightbox-close').setAttribute('aria-label', tr('Close lightbox', '关闭大图'));
  const image = new Image();
  image.alt = label;
  image.src = src;
  lightboxStage.replaceChildren(image);
  setZoom(false);
  lightbox.showModal();
}
for (const dialog of [drawer, wechat, lightbox]) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
  });
}
lightbox.querySelector('.lightbox-close').onclick = () => lightbox.close();
zoomToggle.onclick = () => setZoom(!lightboxStage.classList.contains('actual-size'));
lightbox.addEventListener('close', () => { if (!lightbox.open) lightboxStage.replaceChildren(); });
desktop.addEventListener('change', () => { if (desktop.matches && drawer.open) drawer.close(); });

async function copyEmail(link) {
  try {
    await navigator.clipboard.writeText(email);
    const label = link.querySelector('span');
    if (!label.dataset.label) label.dataset.label = label.textContent;
    label.setAttribute('aria-live', 'polite');
    label.textContent = tr('Copied ✓', '已复制 ✓');
    clearTimeout(link.copyTimer);
    link.copyTimer = setTimeout(() => { label.textContent = label.dataset.label; }, 1800);
  } catch {
    window.location.href = link.href;
  }
}

document.addEventListener('click', (event) => {
  const control = event.target.closest('a, button');
  if (!control || event.defaultPrevented) return;
  if (control.hasAttribute('data-theme-toggle')) {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    save('canyon-theme', root.dataset.theme);
    updateThemeButtons();
  } else if (control.hasAttribute('data-language')) {
    root.lang = tr('zh-CN', 'en');
    save('canyon-language', tr('en', 'zh'));
    render({ preserveScroll: true });
  } else if (control.hasAttribute('data-menu')) {
    drawer.showModal();
  } else if (control.hasAttribute('data-wechat')) {
    openWechat();
  } else if (control.hasAttribute('data-copy') && !event.metaKey && !event.ctrlKey) {
    if (!navigator.clipboard?.writeText) return;
    event.preventDefault();
    copyEmail(control);
  } else if (control.hasAttribute('data-image')) {
    openImage(control.dataset.image, control.dataset.caption);
  } else if (control.hasAttribute('data-filter')) {
    const filter = control.dataset.filter;
    const hash = filter === 'all' ? '#projects' : `#projects?filter=${filter}`;
    history.replaceState(null, '', hash);
    projectFilter = filter;
    render({ preserveScroll: true, filterButton: filter });
  } else if (control.hasAttribute('data-pause')) {
    stripPaused = !stripPaused;
    updatePause(control.closest('.filmstrip'));
  } else if (control.hasAttribute('data-top')) {
    main.querySelector('h1')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  } else if (control.getAttribute('href') === '#main') {
    event.preventDefault();
    main.focus();
  } else if (control.hash && control.hash === location.hash && !event.metaKey && !event.ctrlKey) {
    event.preventDefault();
    render();
  }
});

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('hashchange', () => render());
render();
