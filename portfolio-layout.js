const topbar = document.querySelector('.site-header');
topbar.insertAdjacentHTML(
  'beforeend',
  '<span class="studio-signature"></span><a class="top-contact" href="#contact"></a>',
);
const app = document.createElement('div');
app.className = 'studio-app';
app.innerHTML =
  '<aside class="studio-sidebar"><div class="studio-breadcrumb">CANYON PAN / PORTFOLIO</div><nav aria-label="Sections"></nav><div class="sidebar-bottom">GUANGZHOU · CHINA<br>CONTENT / MOTION / WEB<br><span>2020 — 2026</span></div></aside><main class="studio-content" id="studio-content"></main>';
topbar.after(app);
const outlet = app.querySelector('.studio-content');
const tr = (en, zh) => (document.documentElement.lang === 'zh-CN' ? zh : en);
const entries = [...sourceMain.querySelectorAll('.case-card')].map((card, i) => ({
  id: 'web-' + i,
  type: 'web',
  title: () => tr(['Lingerie', 'Jewelry', 'Footwear', 'Workspace'][i], ['内衣', '首饰', '球鞋', '桌搭'][i]),
  subtitle: () =>
    card
      .querySelector('h2')
      .innerHTML.replace(/<br\s*\/?\s*>/gi, ' ')
      .replace(/<[^>]*>/g, ''),
  description: () => card.querySelector('p').textContent,
  media: [...card.querySelectorAll('img')].map((img) => ({
    src: img.getAttribute('src'),
    alt: img.alt,
    width: img.width,
    height: img.height,
  })),
}));
portfolio.forEach((group, i) =>
  entries.push({
    id: 'film-' + i,
    type: 'film',
    title: () => tr(group.title, groupZh[group.title]),
    subtitle: () => tr(...group.summary),
    description: () =>
      tr(
        'Selected production work with role & performance notes. Play each film to inspect pacing and visual delivery.',
        '按场景整理的制作案例与职责标注。点击播放查看画面节奏与视觉交付。',
      ),
    media: group.items.map((id) => ({ id, src: portfolioMediaUrl(id), video: true })),
  }),
);
let cleanup = () => {};
const chapters = [
  ['profile', 'Profile', '个人简介'],
  ['websites', 'Websites', '网站案例'],
  ['films', 'Films', '视频作品'],
  ['projects', 'Projects', '项目经历'],
  ['contact', 'Contact', '联系方式'],
];
const aliases = new Map([
  ['top', 'profile'],
  ['about', 'profile'],
  ['experience', 'projects'],
  ['work', 'websites'],
  ['site-cases', 'websites'],
  ['archive', 'films'],
]);
function parseHash() {
  const raw = location.hash.slice(1);
  const [path, query = ''] = raw.split('?');
  return { path, params: new URLSearchParams(query) };
}
function chapter() {
  const { path } = parseHash();
  if (path.startsWith('case/')) return path.startsWith('case/film-') ? 'films' : 'websites';
  return chapters.some(([id]) => id === path) ? path : aliases.get(path) || 'profile';
}
function mediaElement(m) {
  const el = document.createElement(m.video ? 'video' : 'img');
  if (m.video) {
    el.controls = true;
    el.playsInline = true;
    el.preload = 'metadata';
    el.dataset.media = m.src;
  } else {
    el.loading = 'lazy';
    el.alt = m.alt;
    if (m.width) {
      el.width = m.width;
      el.height = m.height;
    }
    el.src = m.src;
  }
  return el;
}
function startMedia() {
  const videos = outlet.querySelectorAll('video');
  if (!videos.length) {
    cleanup = () => {};
    return;
  }
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        const v = e.target;
        if (e.isIntersecting && v.isConnected) {
          if (!v.src) v.src = v.dataset.media;
        } else v.pause();
      }),
    { rootMargin: '100px', threshold: 0.1 },
  );
  videos.forEach((v) => io.observe(v));
  cleanup = () => {
    io.disconnect();
    videos.forEach((v) => {
      v.pause();
      v.removeAttribute('src');
      v.load();
    });
  };
}
function renderFilmGallery(selected, gallery, pickId) {
  const formats = [
    ['wide', 'wide'],
    ['wide', 'wide', 'wide', 'wide'],
    Array(6).fill('portrait'),
    Array(11).fill('portrait'),
    ['portrait', 'wide'],
    ['square', 'square', 'square', 'wide', 'wide', 'classic', 'classic'],
    ['square', 'square', 'square', 'portrait', 'portrait'],
    Array(6).fill('portrait'),
  ][Number(selected.id.split('-')[1])];
  gallery.classList.add('film-gallery');
  const labels = {
    wide: ['Landscape', '横屏'],
    portrait: ['Portrait', '竖屏'],
    square: ['Square', '方形'],
    classic: ['Portrait · 3:4', '竖屏 · 3:4'],
  };
  const groups = [...new Set(formats)];
  groups.forEach((format) => {
    const section = document.createElement('section');
    section.className = 'film-format';
    if (groups.length > 1) {
      const heading = document.createElement('h2');
      heading.textContent = tr(...labels[format]);
      section.append(heading);
    }
    const grid = document.createElement('div');
    grid.className = 'film-grid film-grid--' + format;
    selected.media.forEach((m, i) => {
      if (formats[i] !== format) return;
      const meta = filmMeta[m.id];
      const figure = document.createElement('figure');
      figure.className = 'film-item';
      figure.dataset.mediaId = String(m.id);
      if (meta?.featured) figure.classList.add('is-featured');
      if (pickId && String(m.id) === pickId) figure.classList.add('is-picked');
      const video = mediaElement(m);
      const filmTitle = meta ? tr(...meta.title) : selected.title() + ' ' + (i + 1);
      video.setAttribute('aria-label', filmTitle);
      const caption = document.createElement('figcaption');
      caption.innerHTML = `<div class="film-meta-head"><span class="film-num">${String(i + 1).padStart(2, '0')}</span><strong class="film-title">${filmTitle}</strong>${meta?.featured ? `<em class="film-badge">${tr('FEATURED', '代表作')}</em>` : ''}</div>${meta ? `<div class="film-meta-sub"><span>${tr(...meta.role)}</span><span>${tr(...meta.note)}</span></div>` : ''}`;
      figure.append(video, caption);
      grid.append(figure);
    });
    section.append(grid);
    gallery.append(section);
  });
}
function renderFeaturedFilmsIndex() {
  const picks = [];
  entries
    .filter((e) => e.type === 'film')
    .forEach((entry) => {
      entry.media.forEach((m) => {
        const meta = filmMeta[m.id];
        if (meta?.featured) picks.push({ entry, id: m.id, meta });
      });
    });
  if (!picks.length) return null;
  const block = document.createElement('section');
  block.className = 'featured-films';
  block.innerHTML = `<div class="featured-films-head"><span>${tr('FEATURED PICKS · START HERE', '精选代表作 · 先看这 8 支')}</span><p>${tr('Key pieces linking creative direction, production and measurable ad/social outcomes.', '覆盖品牌联名、主宣片、红人体系、跨境主图、信息流与 AI 投放的核心代表作。')}</p></div><div class="featured-films-grid">${picks
    .map(
      (p, idx) =>
        `<a class="featured-film-card" href="#case/${p.entry.id}?pick=${p.id}"><div class="featured-film-top"><span>0${idx + 1}</span><small>${p.entry.title()}</small></div><strong>${tr(...p.meta.title)}</strong><div class="featured-film-role">${tr(...p.meta.role)}</div><div class="featured-film-note">${tr(...p.meta.note)}</div></a>`,
    )
    .join('')}</div>`;
  return block;
}
function render() {
  if (lightbox.open) lightbox.close();
  cleanup();
  outlet.replaceChildren();
  const section = chapter();
  outlet.dataset.page = section;
  app.querySelector('nav').setAttribute('aria-label', tr('Sections', '栏目'));
  app.querySelector('nav').innerHTML = chapters
    .map(
      ([id, en, zh], i) =>
        `<a href="#${id}" ${section === id ? 'aria-current="page"' : ''}><span>${tr(en, zh)}</span><small>0${i + 1}</small></a>`,
    )
    .join('');
  const { path: hashPath, params: hashParams } = parseHash();
  const detailId = hashPath.startsWith('case/') ? hashPath.slice(5) : null;
  const pickId = hashParams.get('pick');
  const selected = entries.find((e) => e.id === detailId);
  if (selected) {
    outlet.innerHTML = `<a class="back-work" href="#${section}">← ${tr('Back to work', '返回作品')}</a><div class="detail-heading"><h1></h1><p></p></div><div class="detail-media"></div>`;
    outlet.querySelector('h1').textContent = selected.title();
    outlet.querySelector('.detail-heading p').textContent = selected.description();
    const gallery = outlet.querySelector('.detail-media');
    if (selected.type === 'film') renderFilmGallery(selected, gallery, pickId);
    else
      selected.media.forEach((m, i) => {
        const image = mediaElement(m);
        image.dataset.caption = selected.title() + ' · ' + String(i + 1).padStart(2, '0');
        gallery.append(image);
      });
  } else if (section === 'websites' || section === 'films') {
    const film = section === 'films';
    const filter = film ? 'film' : 'web';
    outlet.innerHTML = `<header class="collection-heading"><div><span>${film ? tr('03 / FILM & MOTION', '03 / 视频与动态影像') : tr('02 / DIGITAL EXPERIENCES', '02 / 网站设计')}</span><h1>${film ? tr('Film & motion', '视频作品') : tr('Website design', '网站案例')}</h1></div><p>${film ? tr('Brand stories, product films and social content.', '品牌叙事、产品影像与社媒内容。') : tr('Four visual worlds. Each with its own point of view.', '四种视觉世界，各自表达清晰的观点。')}</p></header><div class="collection-grid"></div>`;
    if (film) {
      const featuredBlock = renderFeaturedFilmsIndex();
      if (featuredBlock) outlet.querySelector('.collection-grid').before(featuredBlock);
    }
    entries
      .filter((e) => e.type === filter)
      .forEach((e) => {
        const row = document.createElement('article');
        row.className = 'studio-row';
        row.dataset.case = e.id;
        row.innerHTML =
          '<div class="studio-strip"></div><div class="studio-caption"><a></a><span></span><a class="view-project"></a></div>';
        const rail = row.querySelector('.studio-strip');
        const m = e.media[0];
        const a = document.createElement('a');
        a.href = '#case/' + e.id;
        a.setAttribute('aria-label', e.title());
        a.append(
          mediaElement(
            e.type === 'film'
              ? {
                  src:
                    e.id === 'film-0'
                      ? './assets/project-evidence/project-02-film-01.webp'
                      : './assets/covers/canyon-' + e.id + '.webp',
                  alt: e.title(),
                }
              : m,
          ),
        );
        rail.append(a);
        row.querySelector('.studio-caption a').textContent = e.title();
        row.querySelector('.studio-caption a').href = '#case/' + e.id;
        row.querySelector('.studio-caption span').textContent = e.subtitle();
        const link = row.querySelector('.view-project');
        link.href = '#case/' + e.id;
        link.textContent = tr('View project ↗', '查看项目 ↗');
        outlet.querySelector('.collection-grid').append(row);
      });
  } else if (section === 'contact') renderContact();
  else {
    const selectors = { profile: ['.hero', '#about'], projects: ['#projects', '#experience'] }[section];
    selectors.forEach((s) => {
      outlet.append(document.importNode(sourceMain.querySelector(s), true));
    });
  }
  applyPresentation();
  startMedia();
  const pickedNode = pickId && outlet.querySelector(`.film-item[data-media-id="${pickId}"]`);
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (pickedNode && pickedNode.getBoundingClientRect().top > window.innerHeight * 0.65) {
    pickedNode.scrollIntoView({ behavior: 'instant', block: 'center' });
  }
}
document.querySelector('.lang-switch').addEventListener('click', () => {
  // Keep the same case in view when switching languages in a long chapter.
  const selector = '.project-card, .studio-row, .timeline-item';
  const current = [...outlet.querySelectorAll(selector)];
  const index = current.findIndex((node) => node.getBoundingClientRect().bottom > 100);
  const offset = current[index]?.getBoundingClientRect().top;
  setLanguage(currentLanguage === 'en' ? 'zh' : 'en');
  render();
  if (index >= 0 && offset < 100) {
    const target = outlet.querySelectorAll(selector)[index];
    window.scrollBy(0, target.getBoundingClientRect().top - offset);
  }
});
window.addEventListener('hashchange', render);
function applyPresentation() {
  if (chapter() === 'profile') renderProfileCapabilities();
  if (chapter() === 'projects') renderDashboards();
  outlet.querySelectorAll('.project-card').forEach((card) => {
    const main = card.querySelector('.project-main'),
      company = main.querySelector('.project-company'),
      index = card.querySelector('.project-index');
    const meta = document.createElement('div');
    meta.className = 'project-heading-meta';
    company.before(meta);
    meta.append(index, company);
    const role = main.querySelector('.project-roleline');
    if (role) main.querySelector('h2').after(role);
    const result = card.querySelector('.project-result');
    [...result.querySelectorAll('strong')].forEach((strong) => {
      const description = strong.nextElementSibling;
      if (description?.tagName === 'SPAN') {
        const item = document.createElement('div');
        item.className = 'project-metric';
        strong.before(item);
        item.append(strong, description);
      }
    });
  });
  const zh = document.documentElement.lang === 'zh-CN';
  topbar.querySelector('.studio-signature').textContent = tr(
    'CANYON PAN — CROSS-BORDER CONTENT LEAD',
    'CANYON PAN — 跨境独立站内容负责人',
  );
  topbar.querySelector('.top-contact').textContent = tr('CONTACT', '联系我');
  app.querySelector('.studio-breadcrumb').textContent = tr(
    'CANYON PAN / PORTFOLIO',
    'CANYON PAN / 个人作品集',
  );
  app.querySelector('.sidebar-bottom').innerHTML =
    tr('GUANGZHOU · CHINA<br>CONTENT / FILM / TOOLS', '中国 · 广州<br>内容 / 影像 / 工具') +
    '<span>2020 — 2026</span>';

  const portrait = outlet.querySelector('.hero-portrait figcaption');
  if (portrait) portrait.textContent = tr('Canyon Pan · INTJ', '潘谕 Canyon · INTJ');
  outlet.querySelectorAll('.project-evidence figcaption').forEach((node) => {
    const parts = node.textContent.split(' / ');
    if (parts.length === 2) node.textContent = tr(parts[0], parts[1]);
  });
  outlet.querySelectorAll('.timeline-item h3').forEach((node, i) => {
    if (zh)
      node.textContent =
        ['赢盛科技', '广州赫特信息科技', '吉米生物科技', '甜秘密 / 优美科技'][i] || node.textContent;
  });
  if (zh)
    outlet
      .querySelectorAll('.timeline-item>span')
      .forEach((node) => (node.textContent = node.textContent.replace('now', '至今')));
  outlet.querySelectorAll('.project-tool-media img').forEach((img) => {
    const frame = document.createElement('div');
    frame.className = 'tool-flat-frame';
    img.before(frame);
    frame.append(img);
  });
  enableImageZoom();

  document.querySelector('.lang-switch').setAttribute('aria-label', zh ? '切换为英文' : 'Switch to Chinese');
}
function renderProfileCapabilities() {
  const intro = outlet.querySelector('.intro');
  const skills = [
    [
      'Content planning',
      '内容策划',
      'Brand stories · Campaign concepts · Scripts & storyboards',
      '品牌内容 · 活动创意 · 脚本分镜',
      'Briefs / Script templates',
      '需求拆解 / 脚本模板',
      '#projects',
      'Explore projects',
      '查看项目',
    ],
    [
      'Film production',
      '视频制作',
      'On-set production · Editing · Ad creative iterations',
      '拍摄执行 · 剪辑后期 · 广告素材迭代',
      'Video structure tests / Asset standards',
      '视频结构测试 / 素材标准',
      '#films',
      'Watch films',
      '查看影片',
    ],
    [
      'Visual delivery',
      '视觉落地',
      'Site content · Product visuals · AI images & video',
      '独立站内容 · 产品视觉 · AI 图像与视频',
      'Prompt design / Image-to-video',
      '提示词设计 / 图生视频',
      '#websites',
      'Explore websites',
      '查看网站案例',
    ],
    [
      'Workflow tools',
      '效率与数据工具',
      'Influencer Radar · Shopify Alert Radar · Prompt Dock',
      '红人监控面板 · Shopify 预警台 · Prompt Dock',
      'Creator research · Inventory alerts · Prompt management',
      '选题洞察 · 库存预警 · 提示词管理',
      '#projects',
      'See workflow projects',
      '查看工具与流程项目',
    ],
  ];
  intro.className = 'profile-overview';
  intro.innerHTML = `<div class="profile-section-heading"><span>01 / ${tr('CAPABILITIES', '能力概览')}</span><h2>${tr('What I bring to the work.', '从想法到交付，我能做什么。')}</h2></div><div class="capability-grid">${skills.map((s, i) => `<article class="capability-item"><span class="capability-number">0${i + 1}</span><h3>${tr(s[0], s[1])}</h3><p>${tr(s[2], s[3])}</p><p class="capability-method">${tr(s[4], s[5])}</p><a href="${s[6]}">${tr(s[7], s[8])}</a></article>`).join('')}</div><div class="profile-workflow"><h3>${tr('HOW I WORK', '日常工作流')}</h3><ol>${[
    ['Define the brief', '需求梳理'],
    ['Plan the script', '脚本策划'],
    ['Film / AI creation', '拍摄 / AI 生成'],
    ['Edit & deliver', '剪辑交付'],
    ['Test & refine', '测试复盘'],
  ]
    .map((s, i) => `<li><span>0${i + 1}</span>${tr(...s)}</li>`)
    .join('')}</ol></div>`;
}
function renderContact() {
  const original = sourceMain.querySelector('#contact');
  outlet.innerHTML = `<section class="contact-sheet"><p class="contact-overline">${tr('05 / CONTACT', '05 / 联系方式')}</p><h1>${tr('Let’s make it happen.', '一起把想法落地。')}</h1><p class="contact-intro">${tr('Content strategy · Visual delivery · Video production · Operations tooling', '内容策划 · 视觉落地 · 视频编导 · 增长工具自建')}</p><div class="contact-direct"><a href="${original.querySelector('.contact-link').href}">${original.querySelector('.contact-link').textContent}</a><a class="contact-resume" download="Canyon-Pan-CV.pdf">${tr('Download résumé', '下载简历')}</a></div><div class="contact-qr-pair"></div><p class="contact-credential contact-education">${original.querySelector('.contact-education').textContent}</p><p class="contact-location">${tr('Canyon Pan · Guangzhou, China', '潘谕 Canyon · 中国广州')}</p></section>`;
  outlet.querySelector('.contact-resume').href = sourceMain
    .querySelector('.cv-hero-link')
    .getAttribute('href');
  [
    ['wechat', 'WeChat', '微信'],
    ['linkedin', 'LinkedIn', '领英'],
  ].forEach(([id, en, cn]) => {
    const figure = document.createElement('figure');
    figure.className = 'contact-code ' + id;
    const img = original.querySelector('.' + id + '-qr').cloneNode(true);
    figure.innerHTML =
      '<div class="qr-paper"><div class="qr-code"></div></div><figcaption><strong></strong><span></span></figcaption>';
    figure.querySelector('.qr-code').append(img);
    figure.querySelector('strong').textContent = tr(en, cn);
    figure.querySelector('figcaption span').textContent = tr('Scan to connect', '扫码联系');
    if (id === 'linkedin') {
      const a = document.createElement('a');
      a.href = original.querySelector('.linkedin-link').href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = tr('Open profile', '查看主页');
      figure.querySelector('figcaption span').replaceWith(a);
    }
    outlet.querySelector('.contact-qr-pair').append(figure);
  });
}

const dashboards = [
  {
    index: '05',
    title: ['Cross-Platform Influencer & Market Intelligence Radar', '跨平台红人监测与美区搜索情报中心'],
    company: ['Self-built operations system · Winsheng Technology', '自建增长情报系统 · 赢盛科技'],
    role: [
      'Data strategy · Dashboard UX · Multi-platform pipeline · Cloudflare deployment',
      '数据指标设计 · 看板交互 · 多源数据同步 · 云端部署',
    ],
    headline: [
      'Turning scattered competitor & creator noise into weekly content decisions.',
      '把分散的竞品红人与搜索趋势，变成每周可执行的选题决策。',
    ],
    summary: [
      'Built an internal brand intelligence dashboard tracking competitor creator activity across TikTok, Instagram and YouTube alongside US multi-channel search demand—replacing manual spreadsheet checks for content, influencer and operations teams.',
      '针对内容与红人团队“竞品追踪滞后、选题凭感觉”的痛点，自建覆盖多社媒平台与美区主动搜索趋势的情报看板，替代手工查表，直接服务内容策划、达人建联与选品排期。',
    ],
    bullets: [
      [
        'Integrated TikTok, Instagram and YouTube creator monitoring (6–9 benchmark brands, 6,000+ creator profiles) with viral quadrants, creator overlap matrices and blue-ocean SEO tag radar.',
        '整合 TikTok、Instagram、YouTube 三大平台 6–9 个假发标杆品牌与 6,000+ 达人档案，内置爆款效率象限、达人重合矩阵与蓝海 Tag 雷达。',
      ],
      [
        'Connected Google Keyword Planner, YouTube, Pinterest and Reddit search trends via automated sync scripts, deployed on Cloudflare Pages + D1 with Zero Trust email access control.',
        '打通 Google、YouTube、Pinterest、Reddit 美区搜索趋势并接入钉钉表自动同步，基于 Cloudflare Pages + D1 + Zero Trust 邮箱白名单上线给团队日常使用。',
      ],
    ],
    metrics: [
      [
        ['3 Platforms', '3 大社媒平台'],
        ['TikTok · Instagram · YouTube', 'TikTok · Instagram · YouTube'],
      ],
      [
        ['6,000+', '6,000+'],
        ['creator profiles & 4 US search sources', '达人档案与 4 源美区搜索趋势'],
      ],
    ],
    shots: [
      ['influencer-overview', 'Brand overview', '品牌总览'],
      ['influencer-viral', 'Viral & content analytics', '爆款与内容分析'],
      ['influencer-trends', 'US search trends', '美区搜索趋势'],
    ],
  },
  {
    index: '06',
    title: ['Shopify Operations Alert & Merchandising Radar', 'Shopify 独立站经营预警与商品诊断台'],
    company: ['Self-built operations system · Winsheng Technology', '自建经营预警系统 · 赢盛科技'],
    role: [
      'Ops diagnosis · Alert rules · Bilingual UI · Automated morning brief',
      '经营诊断架构 · 预警规则设计 · 双语界面 · 自动经营晨报',
    ],
    headline: [
      'Closing the gap between viral content traffic and on-site inventory & margin.',
      '打通社媒爆款流量到站内承接、库存与毛利预警的最后一公里。',
    ],
    summary: [
      'Designed and built a bilingual Shopify operations radar to catch stockouts, margin erosion and broken landing-page handoffs early—connecting social viral hits directly to SKU health, variant matrices and Shopify Admin actions.',
      '为解决“前端内容打爆、后端断码/错链/高退货漏利润”的问题，自建中英双语 Shopify 经营预警台，把社媒爆款承接、规格库存热力与毛利异常整合到一套日常盯盘工具里。',
    ],
    bullets: [
      [
        'Built 7 operational views covering daily anomaly detection, 56-day moving-average trends, attribute heatmaps (color/texture/lace × length), return & discount margin watchlists, funnel hygiene and viral-content landing-page matching.',
        '覆盖 7 大实战视图：昨日异动哨兵、56 天均线趋势、色号/曲度/蕾丝×长度规格热力矩阵、退货与折扣毛利护城河、转化漏斗质检及内容爆款站内承接诊断。',
      ],
      [
        'Added configurable alert thresholds with live recalculation, SKU drill-down drawers linked to Shopify Admin, follow-up logs and one-click bilingual morning brief export (Markdown & single-page A4 PDF).',
        '支持自定义预警阈值实时重算、SKU 抽屉直达 Shopify 后台编辑与跟进日志留痕，并一键生成中英双语经营晨报（Markdown / 单页 A4 PDF）。',
      ],
    ],
    metrics: [
      [
        ['7 Views', '7 大实战视图'],
        ['300+ SPUs · 1,200+ variants tracked', '300+ SPU · 1,200+ 变体实时监测'],
      ],
      [
        ['Bilingual', '中英双语'],
        ['live alerts & 1-click A4 morning brief', '动态阈值预警与一键 A4 晨报'],
      ],
    ],
    shots: [
      ['shopify-overview', 'Operations overview', '经营总览与预警队列'],
      ['shopify-matrix', 'Attribute heatmap matrix', '规格热力矩阵'],
      ['shopify-content-margin', 'Returns & discount margin alerts', '退货与折扣毛利预警'],
    ],
  },
];

function renderDashboards() {
  const promptDock = outlet.querySelector('.project-tool');
  for (const project of dashboards) {
    const card = document.createElement('article');
    card.className = 'project-card project-dashboard';
    card.innerHTML = `
      <div class="project-index">${project.index}</div>
      <div class="project-main">
        <p class="project-company">${tr(...project.company)}</p>
        <p class="dashboard-title">${tr(...project.title)}</p>
        <h2>${tr(...project.headline)}</h2>
        <p class="project-roleline">${tr(...project.role)}</p>
        <p class="project-summary">${tr(...project.summary)}</p>
        <ul>${project.bullets.map((line) => `<li>${tr(...line)}</li>`).join('')}</ul>
      </div>
      <div class="project-result">
        ${project.metrics.map(([value, label]) => `<strong>${tr(...value)}</strong><span>${tr(...label)}</span>`).join('')}
      </div>
      <div class="project-dashboard-media">
        ${project.shots
          .map(
            ([file, en, zh]) => `
          <figure>
            <img loading="lazy" width="1600" height="1000" src="./assets/dashboards/${file}.webp" alt="${tr(en, zh)}">
            <figcaption>${tr(en, zh)}</figcaption>
          </figure>`,
          )
          .join('')}
        <p class="dashboard-note">${tr('Anonymized demo data', '界面数据已脱敏')}</p>
      </div>`;
    promptDock.before(card);
  }
}

const lightbox = document.querySelector('.lightbox');
const stage = lightbox.querySelector('.lightbox-stage');
const zoomToggle = lightbox.querySelector('.zoom-toggle');
const closeButton = lightbox.querySelector('.lightbox-close');

function setZoom(fullSize) {
  stage.classList.toggle('full-size', fullSize);
  zoomToggle.textContent = fullSize ? tr('Fit', '适应屏幕') : tr('Actual size', '原始尺寸');
  stage.scrollTo(0, 0);
}

function openImage(image, caption) {
  const preview = new Image();
  preview.alt = caption;
  preview.src = image.src;
  lightbox.querySelector('#image-caption').textContent = caption;
  closeButton.setAttribute('aria-label', tr('Close image', '关闭图片'));
  stage.replaceChildren(preview);
  setZoom(false);
  lightbox.showModal();
}

function enableImageZoom() {
  const images = outlet.querySelectorAll('.project-card img, .detail-media img');
  images.forEach((image) => {
    const caption =
      image.closest('figure')?.querySelector('figcaption')?.textContent || image.dataset.caption || image.alt;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'image-preview';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-label', tr('Enlarge ', '放大查看') + caption);
    image.before(button);
    button.append(image);
    button.addEventListener('click', () => openImage(image, caption));
  });
}

zoomToggle.addEventListener('click', () => setZoom(!stage.classList.contains('full-size')));
closeButton.addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target === stage || event.target === lightbox) lightbox.close();
  else if (event.target.tagName === 'IMG') zoomToggle.click();
});
lightbox.addEventListener('close', () => stage.replaceChildren());

render();
