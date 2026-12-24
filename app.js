import { toastie, doodles, chain, desk } from './doodles.js';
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
const resume = './assets/resume/Canyon-Pan-CV.pdf';
const portrait = './assets/profile/yu-pan-portrait.webp';
const tr = (en, zh) => root.lang === 'en' ? en : zh;
const asset = (file) => './assets/' + file;

const icons = {
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  chat: '<path d="M13 5a7 6 0 1 0-8 9l-1 3 4-2h2"/><path d="M20 16a5.5 4.5 0 1 0-2 2l3 1-1-3Z"/>',
  github: '<path d="M8 20v-3c-3 0-3-2-4-3m12 6v-3c0-1-.3-2-1-2 3-.4 5-1.5 5-5 0-1.3-.4-2.4-1.3-3.3.2-.8.2-1.9-.3-2.7-1.2 0-2.3.5-3 1a12 12 0 0 0-6.8 0c-.7-.5-1.8-1-3-1-.5.8-.5 1.9-.3 2.7C4.4 7.6 4 8.7 4 10c0 3.5 2 4.6 5 5-.7 0-1 1-1 2"/>',
  linkedin: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 11v5m4 0v-5m0 2a2 2 0 0 1 4 0v3M8 8h.01"/>',
  file: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8Zm0 0v5h5M8 12h8m-8 4h6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon: '<path d="M20.7 13.5A8.9 8.9 0 0 1 10.5 3.3 9 9 0 1 0 20.7 13.5Z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;

const bio = [
  'Based in Guangzhou. I direct brand films, shape independent sites, and build small tools in code. Off the clock: chasing good light, tinkering with AI, and baking ideas.',
  '常驻广州。平时做品牌影像、独立站视觉，也顺手用代码给自己写点趁手的小工具。工作之外：逛展、拍点光影、折腾 AI 和各种好玩的东西。',
];
const links = [
  ['home', 'Home', '首页', '首页'],
  ['projects', 'Projects', '项目与工具', '项目'],
  ['works', 'Works', '网站与影像', '作品'],
  ['about', 'About', '关于与履历', '关于'],
];
const aliases = {
  profile: 'home', top: 'home', websites: 'works/websites', work: 'works/websites',
  'site-cases': 'works/websites', films: 'works/films', archive: 'works/films',
  contact: 'about/contact', experience: 'about/experience',
};
const charms = [
  ['bread', 'doodles/bread-charm.webp', '#about', ['About Canyon', '关于潘谕'], ['Personal', '个人'], ['6+ years across scripting, film sets, independent sites and tooling.', '6 年跨境内容与影像实践，从脚本片场到增长工具。'], ['Content director & maker', '内容策划与工具开发']],
  ['film', 'project-evidence/project-02-film-02.webp', '#works/films', ['Brand Films', '品牌联名与影片'], ['Film', '影像'], ['Turned an IP collab into a 10M-level campaign—plus 43 films in motion.', '把 IP 联名做成千万级传播事件，也是我做影像的起点。'], ['Film direction & production', '影片策划与制作']],
  ['influencer', 'dashboards/influencer-overview.webp', '#projects?focus=05', ['Influencer Radar', '红人情报看板'], ['Data tool', '数据工具'], ['Tracking 6,000+ creators & 4 US search sources in one live radar.', '把 6,000+ 达人和美区 4 源搜索趋势装进一套日常看板。'], ['Creator research & development', '红人研究与工具开发']],
  ['shopify', 'dashboards/shopify-overview.webp', '#projects?focus=06', ['Shopify Ops Radar', 'Shopify 经营预警台'], ['Data tool', '数据工具'], ['Connecting viral traffic to live SKU health, heatmaps & margin alerts.', '社媒打爆流量之后，帮站内守住库存、断码和毛利。'], ['Inventory & margin analysis', '库存与毛利分析']],
  ['prompt', 'prompt-dock/live-panel.webp', '#projects?focus=07', ['Prompt Dock', 'Prompt Dock'], ['macOS app', 'macOS 应用'], ['A local-first macOS prompt launcher born from daily AI workflows.', '给自己写的本地优先 macOS 提示词面板，一个手势调出工作流。'], ['Product design & development', '产品设计与开发']],
  ['site', 'site-cases/workspace-home-desktop.webp', '#works/websites', ['Site Worlds', '独立站视觉实验'], ['Web design', '网页设计'], ['Four distinct visual worlds across lingerie, jewelry, footwear & workspace.', '内衣、首饰、球鞋、桌搭——四种不同气质的独立站视觉世界。'], ['Art direction & web design', '视觉策划与网页设计']],
];
const prints = [
  ['site-cases/lingerie-home.webp', 'Lingerie homepage', '内衣独立站首页'],
  ['project-evidence/project-02-film-02.webp', 'Campaign key visual', '吾皇联名主视觉'],
  ['dashboards/influencer-viral.webp', 'Viral content analysis', '红人爆款四象限'],
  ['site-cases/footwear-home.webp', 'Footwear homepage', '球鞋独立站首页'],
  ['dashboards/shopify-matrix.webp', 'Inventory heatmap', '规格库存热力图'],
  ['project-evidence/project-02-proof-01.webp', 'On set', '片场拍摄现场'],
  ['site-cases/jewelry-about.webp', 'Jewelry brand story', '首饰品牌故事'],
  ['prompt-dock/live-presets.webp', 'Prompt Dock presets', 'Prompt Dock 工作预设'],
  ['site-cases/workspace-configurator-desktop.webp', 'Workspace configurator', '桌搭产品配置器'],
  ['dashboards/influencer-trends.webp', 'US search trends', '美区搜索趋势'],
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
  return `<nav aria-label="${tr('Main navigation', '主导航')}">${links.map(([id, en, zh, short]) =>
    `<a href="#${id}" ${active === id ? 'aria-current="page"' : ''}>${tr(en, compact ? short : zh)}</a>`).join('')}</nav>`;
}
function profileText() {
  return `<div class="doodles">${Object.values(doodles).join('')}</div>
    <p class="profile-role">${tr('Content <em class="hand">direction</em>,<br>visual <em class="hand">systems</em>', '内容<em class="hand">策划</em>、<br>影像与<em class="hand">小工具</em>')}</p><p class="profile-bio">${tr(...bio)}</p>`;
}
function external(href, label) {
  return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}
function pdf(label) {
  return `<a href="${resume}" download="Canyon-Pan-CV.pdf">${label}</a>`;
}
function emailLink(label, leadingIcon = '') {
  return `<a href="mailto:${email}" data-copy>${leadingIcon}<span>${label}</span></a>`;
}
function wechatButton(label) {
  return `<button type="button" data-wechat>${label}</button>`;
}
function utilities() {
  return `<div class="utilities">
    ${emailLink(email, icon('mail'))}
    ${wechatButton(icon('chat') + tr('WeChat', '微信'))}
    ${external(github, icon('github') + 'GitHub ↗')}
    ${external(linkedin, icon('linkedin') + 'LinkedIn ↗')}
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
  return `<div class="actions">${emailLink(closing ? 'Email' : tr('Copy Email', '复制邮箱'))}${closing ? wechatButton(tr('WeChat', '微信')) : ''}${pdf(closing ? tr('Résumé ↗', '简历 ↗') : tr('Résumé PDF ↗', '简历 PDF ↗'))}</div>`;
}
function footer() {
  return `<footer class="page-footer"><span>© 2026 Canyon Pan</span><button type="button" data-top>${tr('Back to top ↑', '回到顶部 ↑')}</button></footer>`;
}
function heading(title, subtitle) {
  return `<header class="page-heading"><h1 tabindex="-1">${title}</h1><p>${subtitle}</p></header>`;
}

function renderHome() {
  main.innerHTML = `<section class="studio" aria-labelledby="wordmark-title">
    <div class="keychain">
      <div class="carabiner">${chain}</div>
      ${charms.map(([id, file, , label, category], index) => `
        <div class="swing swing--${id}">
          <button type="button" class="charm" data-charm="${index}" aria-expanded="false" aria-controls="inspector" aria-label="${tr(...label)}">
            <span class="links" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            <span class="pendant"><img src="${asset(file)}" alt="" decoding="async"></span>
            <span class="charm-pill"><span class="hand">${tr(...label)}</span>${tr(...category)}</span>
          </button>
        </div>`).join('')}
    </div>
    <aside id="inspector" class="charm-inspector" aria-labelledby="charm-title" hidden>
      <button class="icon-button" data-dismiss aria-label="${tr('Close', '关闭')}">✕</button>
      <div class="charm-info" aria-live="polite"></div>
      <div class="steps">
        <button data-step="-1" aria-label="${tr('Previous charm', '上一件')}">‹</button>
        <span></span>
        <button data-step="1" aria-label="${tr('Next charm', '下一件')}">›</button>
      </div>
    </aside>
    <div class="wordmark">
      <h1 id="wordmark-title" tabindex="-1" aria-label="canyon">can${toastie}yon</h1>
      <p>${tr(
        `making visuals that help ideas move ${doodles.film}, connect ${doodles.sparkle}, and stay memorable ${doodles.bread}`,
        `把想法做成看得见的影像 ${doodles.film}、<br>连得上的视觉 ${doodles.sparkle}，和趁手的工具 ${doodles.bread}`
      )}</p>
    </div>
  </section>
  <section class="filmstrip" aria-label="${tr('Studio prints', '工作室剪影')}">
    <button class="pause-strip" type="button" data-pause></button>
    <div class="print-viewport"><div class="print-track">${[false, true].map((duplicate) => `
      <div class="print-set" ${duplicate ? 'aria-hidden="true"' : ''}>${prints.map(([file, en, zh]) => `
        <button type="button" class="print" ${duplicate ? 'tabindex="-1"' : ''} data-image="${asset(file)}" data-caption="${tr(en, zh)}">
          <img src="${asset(file)}" alt="" loading="lazy" decoding="async"><span class="hand">${tr(en, zh)}</span>
        </button>`).join('')}</div>`).join('')}</div></div>
  </section>
  <div class="home-bottom"><section class="closing">
    <div class="closing-copy"><p class="hand closing-eyebrow">${tr('thanks for stopping by!', '谢谢来逛！')}</p>
    <h2>${tr('Let’s make<br>something<br>together.', '有意思的事，<br>一起做点什么。')}</h2>
    ${actions(true)}</div>
    <div class="desk-art">${desk}</div>
  </section>${footer()}</div>`;

  updatePause(main.querySelector('.filmstrip'));
  const studio = main.querySelector('.studio');
  const inspector = studio.querySelector('.charm-inspector');
  const buttons = [...studio.querySelectorAll('[data-charm]')];
  const dismiss = inspector.querySelector('[data-dismiss]');
  let current = 0;
  function showCharm(index) {
    current = (index + charms.length) % charms.length;
    const [, file, href, title, category, story, role] = charms[current];
    buttons.forEach((button, position) => button.setAttribute('aria-expanded', position === current));
    inspector.querySelector('.charm-info').innerHTML = `
      <img src="${asset(file)}" alt="">
      <p class="hand">${tr(...category)}</p>
      <h2 id="charm-title">${tr(...title)}</h2>
      <strong>${tr(...role)}</strong>
      <p>${tr(...story)}</p>
      <a href="${href}">${tr('Open case →', '打开详情 →')}</a>`;
    inspector.querySelector('.steps span').textContent = `${current + 1} / ${charms.length}`;
    if (inspector.hidden) {
      inspector.hidden = false;
      dismiss.focus({ preventScroll: true });
    }
  }
  function closeInspector(restoreFocus) {
    inspector.hidden = true;
    buttons[current].setAttribute('aria-expanded', 'false');
    if (restoreFocus) buttons[current].focus({ preventScroll: true });
  }
  buttons.forEach((button, index) => button.onclick = () => showCharm(index));
  dismiss.onclick = () => closeInspector(true);
  inspector.querySelectorAll('[data-step]').forEach((button) => {
    button.onclick = () => showCharm(current + Number(button.dataset.step));
  });
  studio.onpointermove = (event) => {
    if (reducedMotion.matches || event.pointerType !== 'mouse') return;
    const bounds = studio.getBoundingClientRect();
    studio.style.setProperty('--sway', `${(event.clientX - bounds.left - bounds.width / 2) / bounds.width * 5}deg`);
  };
  studio.onpointerleave = () => studio.style.removeProperty('--sway');
}

document.addEventListener('pointerdown', (event) => {
  const inspector = main.querySelector('.charm-inspector:not([hidden])');
  if (inspector && !event.target.closest('.charm, .charm-inspector')) {
    inspector.hidden = true;
    main.querySelector('.charm[aria-expanded="true"]')?.setAttribute('aria-expanded', 'false');
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !document.querySelector('dialog[open]')) {
    main.querySelector('.charm-inspector:not([hidden]) [data-dismiss]')?.click();
  }
});

function updatePause(strip) {
  strip.toggleAttribute('data-paused', stripPaused);
  const button = strip.querySelector('[data-pause]');
  button.textContent = stripPaused ? tr('Play', '播放') : tr('Pause', '暂停');
  button.setAttribute('aria-label', stripPaused ? tr('Play studio prints', '播放工作室剪影') : tr('Pause studio prints', '暂停工作室剪影'));
}

function qr(kind) {
  const isWechat = kind === 'wechat';
  const file = isWechat ? 'contact/wechat-qr-source.png' : 'contact/linkedin-qr.png';
  const label = isWechat ? tr('Canyon Pan’s WeChat QR code', '潘谕的微信二维码') : tr('Canyon Pan’s LinkedIn QR code', '潘谕的领英二维码');
  return `<div class="qr-paper ${kind}"><div class="qr-code"><img src="${asset(file)}" alt="${label}" loading="lazy" decoding="async"></div></div>`;
}
function locationRoute() {
  const [hash, query] = location.hash.slice(1).split('?');
  const params = new URLSearchParams(query);
  const path = Object.hasOwn(aliases, hash) ? aliases[hash] : hash || 'home';
  const film = /^case\/film-([0-7])$/.exec(path);
  const website = /^case\/web-([0-3])$/.exec(path);
  if (film) return { page: 'works', view: 'film-detail', path, index: Number(film[1]), target: params.get('pick') ? `film-${params.get('pick')}` : '' };
  if (website) return { page: 'works', view: 'website-detail', path, index: Number(website[1]) };
  if (path === 'works/films') return { page: 'works', view: 'films', path };
  if (path === 'works' || path === 'works/websites') return { page: 'works', view: 'websites', path };
  if (path === 'projects') {
    const focus = /^(0[1-7])$/.test(params.get('focus')) ? params.get('focus') : '';
    return { page: 'projects', view: 'projects', path, focus, filter: params.get('filter'), target: focus ? `project-${focus}` : '' };
  }
  if (path === 'about' || path === 'about/contact' || path === 'about/experience') {
    return { page: 'about', view: 'about', path, target: path.split('/')[1] };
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
    const [views, data] = route.page === 'home' ? [] : await Promise.all([
      import('./views.js'),
      filmView ? import('./films.js') : import('./data.js'),
    ]);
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
    if (!views) {
      renderHome();
    } else {
      if (route.view === 'projects') {
        if (route.focus) projectFilter = 'all';
        else if (!samePath || route.filter) projectFilter = ['brand', 'tools'].includes(route.filter) ? route.filter : 'all';
      }
      const layout = { tr, asset, portrait, linkedin, external, heading, actions, footer, qr };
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