// These renderers and their content are loaded only after a visitor leaves Home.
import { renderRadialSandboxMarkup, mountRadialSandbox } from './radial-sandbox.js?v=6.1';

export function renderView(main, route, data, layout, projectFilter) {
  const { tr, asset, portrait, linkedin, feishu, external, heading, actions, footer, qr, doodles } = layout;

  function imageMarkup(file, label, width, height) {
    return `<img src="${asset(file)}" alt="${label}" ${width ? `width="${width}" height="${height}"` : ''} loading="lazy" decoding="async">`;
  }
  function shotMarkup([file, label, width, height], idx = 0) {
    const num = String(idx + 1).padStart(2, '0');
    return `<figure><button type="button" class="image-button" data-image="${asset(file)}" data-caption="${tr(...label)}">
      ${imageMarkup(file, tr(...label), width, height)}</button><figcaption><span class="fig-num">${num}</span>${tr(...label)}</figcaption></figure>`;
  }
  function renderShots(project) {
    if (!project.shots) return '';
    if (project.shotLayout === 'bento-app' && project.shots.length === 5) {
      return `<div class="project-shots project-shots--bento">
        <div class="bento-row bento-row--top">${project.shots.slice(0, 2).map((s, i) => shotMarkup(s, i)).join('')}</div>
        <div class="bento-row bento-row--tri">${project.shots.slice(2, 5).map((s, i) => shotMarkup(s, i + 2)).join('')}</div>
      </div>`;
    }
    const cls = project.shotLayout ? ` project-shots--${project.shotLayout}` : '';
    return `<div class="project-shots${cls}">${project.shots.map((s, i) => shotMarkup(s, i)).join('')}</div>`;
  }

  function renderProjects(projects, focus) {
    const toolCount = projects.filter((p) => p.category === 'ai-tools').length;
    const brandCount = projects.length - toolCount;
    const filters = [
      ['all', `All (${projects.length})`, `全部 (${projects.length})`],
      ['tools', `AI & Internal Tools (${toolCount})`, `AI 落地与自建工具 (${toolCount})`],
      ['brand', `Brand & Growth (${brandCount})`, `品牌内容与增长 (${brandCount})`],
    ];
    const shown = projects.filter((project) =>
      projectFilter === 'all' ||
      (projectFilter === 'tools' ? project.category === 'ai-tools' : project.category === 'brand')
    );
    const loopStages = [
      ['01', '02', ['Discover', '情报发现'], ['Influencer Radar', '红人情报雷达'], ['6,000+ creators · 4 US search trends', '6,000+ 达人 · 美区 4 源搜索趋势']],
      ['02', '05', ['Prep & Veil', '脱敏预处理'], ['FaceVeil Studio', 'FaceVeil Studio'], ['Batch capture · erase · veil · depth', '批量拉片 · 擦字幕 · 防侵权 · 深度图']],
      ['03', '04', ['Recall Fast', '高速调用'], ['Prompt Dock', 'Prompt Dock'], ['80%+ fewer clicks · 3 trigger speeds', '一按一拖减 80%+ 动作 · 3 种交互']],
      ['04', '01', ['Scale AI Ads', 'AI 广告放量'], ['4-Person Team', '4 人内容团队'], ['0 to $50K+/mo · parity w/ creators', '从 0 到月 $50K+ · 爆款持平红人线']],
      ['05', '03', ['Protect Margin', '站内承接兜底'], ['Shopify Ops Radar', 'Shopify 经营预警台'], ['7 views · stockout & margin guard', '7 大视图 · 规格断码与毛利预警']],
    ];
    const loopHtml = `<section class="ai-loop" aria-label="${tr('AI content growth closed loop', 'AI 内容增长闭环总图')}">
      <div class="ai-loop-head">
        <div>
          <span class="ai-loop-kicker hand">${tr('closed-loop architecture', 'AI 内容增长闭环总图')}</span>
          <h2>${tr('How 4 self-built tools connect discovery, AI production, and storefront margin', '4 款自建工具如何串起「找爆款 · 复刻 · 放量 · 承接」完整闭环')}</h2>
        </div>
        <span class="ai-loop-hint">${tr('Click any stage to jump', '点击节点直达对应项目')}</span>
      </div>
      <ol class="ai-loop-grid">${loopStages.map(([step, targetFocus, stage, tool, desc]) => `
        <li>
          <a class="ai-loop-node${focus === targetFocus ? ' is-active' : ''}" href="#projects?focus=${targetFocus}">
            <div class="ai-loop-top">
              <span class="ai-loop-step">${step}</span>
              <span class="ai-loop-stage">${tr(...stage)}</span>
            </div>
            <h3>${tr(...tool)}</h3>
            <p>${tr(...desc)}</p>
          </a>
        </li>`).join('')}
      </ol>
      <div class="ai-loop-return">
        <span class="ai-loop-dot" aria-hidden="true"></span>
        <span>${tr('Closed feedback loop: Stage 05 storefront conversion & margin signals continuously feed back into Stage 01 creative discovery', '数据回流闭环：05 站内承接、库存与退货信号持续反哺 01 下一轮选题、脚本与复刻排期')}</span>
      </div>
    </section>`;
    main.innerHTML = `<div class="page">
      ${heading(
        tr('Projects & AI Systems', '项目与 AI 落地'),
        tr(
          'From cross-border brand growth and AI content workflows to internal tools built for everyday bottlenecks.',
          '从出海品牌内容增长与 AI 生产工作流，到为业务痛点亲手落地的内部工具（按近期与含金量排序）。'
        ),
        tr('built & shipped', '亲手落地与实战'),
        'sparkle'
      )}
      ${loopHtml}
      <div class="filters" aria-label="${tr('Filter projects', '筛选项目')}">${filters.map(([id, en, zh]) =>
        `<button type="button" data-filter="${id}" aria-pressed="${projectFilter === id}">${tr(en, zh)}</button>`).join('')}</div>
      <div class="project-list">${shown.map((project) => `<article id="project-${project.index}" class="project-card ${focus === project.index ? 'is-picked' : ''}" tabindex="-1">
        <div class="project-copy">
          <p class="project-company"><span>${project.index}</span> ${tr(...project.company)}</p>
          <h2>${tr(...(project.title || project.headline))}</h2>
          ${project.title ? `<p class="project-lead">${tr(...project.headline)}</p>` : ''}
          <p class="project-role">${tr(...project.role)}</p>
          <p>${tr(...project.summary)}</p>
          <ul>${project.bullets.map((line) => `<li>${tr(...line)}</li>`).join('')}</ul>
          ${project.source ? external(project.source, tr('View source', '查看源代码')) : ''}
        </div>
        <dl class="project-metrics">${project.metrics.map(([value, label]) =>
          `<div><dt>${tr(...label)}</dt><dd>${tr(...value)}</dd></div>`).join('')}</dl>
        ${project.index === '04' ? renderRadialSandboxMarkup(tr, asset) : ''}
        ${renderShots(project)}
        ${project.anonymized ? `<p class="anonymized">${tr('Anonymized demo data', '界面数据已脱敏')}</p>` : ''}
      </article>`).join('')}</div>
      ${footer()}</div>`;
    const cleanupSandbox = mountRadialSandbox(main, tr);
    return { disconnect: cleanupSandbox };
  }

  const filmFormats = [
    ['wide', 'wide'],
    ['wide', 'wide', 'wide', 'wide'],
    Array(6).fill('portrait'),
    Array(11).fill('portrait'),
    ['portrait', 'wide'],
    ['square', 'square', 'square', 'wide', 'wide', 'classic', 'classic'],
    ['square', 'square', 'square', 'portrait', 'portrait'],
    Array(6).fill('portrait'),
  ];
  const formatNames = {
    wide: ['Landscape', '横屏'], portrait: ['Portrait', '竖屏'],
    square: ['Square', '方形'], classic: ['Portrait · 3:4', '竖屏 · 3:4'],
  };
  const mediaFile = (id) => `media-${String(id).padStart(3, '0')}`;
  const jpgThumbs = new Set([3, 7, 8, 9, 11, 12, 20, 27, 38]);
  const filmPoster = (id) => asset(`studio-thumbs/${mediaFile(id)}.${jpgThumbs.has(id) ? 'jpg' : 'webp'}`);
  const filmCover = (index) => {
    if (index === 0) return 'project-evidence/project-02-film-01.webp';
    if (index === 1) return 'studio-thumbs/media-003.jpg';
    if (index === 2) return 'studio-thumbs/media-009.jpg';
    return `covers/canyon-film-${index}.webp`;
  };
  const isCustomHost = typeof location !== 'undefined' && /(^|\.)canyonpan\.com$/i.test(location.hostname);
  const filmURL = (id, featured) => featured
    ? asset(`featured-films/${mediaFile(id)}.mp4`)
    : (isCustomHost
        ? `/media/${mediaFile(id)}.mp4`
        : `https://github.com/0xBreadman/canyonpan.com/releases/download/media-v1/${mediaFile(id)}.mp4`);
  const escapeAttr = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

  function card(href, title, subtitle, image, variant = '') {
    return `<a class="work-card ${variant}" href="${href}"><div class="work-cover">${image}</div>
      <div class="work-copy"><h3>${title}</h3><p>${subtitle}</p></div></a>`;
  }
  function renderWorks(films, data) {
    const webCount = data.websites ? data.websites.length : 3;
    const tabs = [
      ['websites', tr(`Website Cases (${webCount})`, `网站案例 (${webCount})`)],
      ['films', tr('Film & Motion (43)', '视频作品 (43)')],
    ];
    let content;
    if (films) {
      const { portfolio, filmMeta, groupZh } = data;
      const picks = portfolio.flatMap((group, index) => group.items.filter((id) => filmMeta[id].featured).map((id) => {
        const meta = filmMeta[id];
        return card(`#case/film-${index}?pick=${id}`, tr(...meta.title), tr(group.title, groupZh[group.title]),
          `<img src="${filmPoster(id)}" alt="" loading="lazy" decoding="async">`, 'pick-card');
      }));
      content = `<section class="works-section"><h2>${tr('9 Featured Picks · All 8 Categories', '精选代表作 · 8 大类别全覆盖')}</h2>
        <div class="featured-grid">${picks.join('')}</div></section>
        <section class="works-section"><h2>${tr('Browse by category', '按类别浏览')}</h2>
        <div class="work-grid">${portfolio.map((group, index) => card(`#case/film-${index}`,
          tr(group.title, groupZh[group.title]), tr(...group.summary), imageMarkup(filmCover(index), ''), 'film-card')).join('')}</div></section>`;
    } else {
      content = `<section class="works-section" aria-label="${tr('Website cases', '网站案例')}">
        <div class="work-grid">${data.websites.map((site, index) =>
          card(`#case/web-${index}`, tr(...site.title), tr(...site.headline), imageMarkup(site.shots[0][0], ''), 'site-card')).join('')}</div>
      </section>`;
    }
    main.innerHTML = `<div class="page">
      ${heading(
        tr('Works', '网站与影像'),
        tr('Independent site cases, brand commercials, and AI-driven motion.', '独立站网站案例、品牌影片与 AI 动态影像。'),
        tr('visual craft & motion', '视觉与影像作品'),
        'film'
      )}
      <nav class="segments" aria-label="${tr('Browse works', '浏览作品')}">${tabs.map(([id, label]) =>
        `<a href="#works/${id}" ${id === (films ? 'films' : 'websites') ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
      ${content}${footer()}</div>`;
  }
  function caseBack(films) {
    return `<a class="back-link" href="#works/${films ? 'films' : 'websites'}">${films ? tr('Back to Film & Motion', '返回视频作品') : tr('Back to Website Cases', '返回网站案例')}</a>`;
  }
  function renderWebDetail(site) {
    main.innerHTML = `<div class="page">
      ${caseBack(false)}
      ${site.tag ? `<p class="site-tag">${tr(...site.tag)}</p>` : ''}
      ${heading(tr(...site.title), tr(...site.summary), tr('website case', '网站案例'), 'sparkle')}
      <div class="site-gallery">${site.shots.map((s, i) => {
        const [file, label, width, height] = s;
        const isMobile = file.endsWith('mobile.webp');
        const num = String(i + 1).padStart(2, '0');
        return `<figure class="${isMobile ? 'site-shot--mobile' : 'site-shot--desktop'}">
          <div class="site-bezel">
            ${isMobile ? '' : '<div class="window-bar" aria-hidden="true"><span class="window-dots"><i></i><i></i><i></i></span><span class="window-url">' + tr(...label) + '</span></div>'}
            <button type="button" class="image-button" data-image="${asset(file)}" data-caption="${tr(...label)}">
              ${imageMarkup(file, tr(...label), width, height)}
            </button>
          </div>
          <figcaption><span class="fig-num">${num}</span>${tr(...label)} · ${tr('Click for full length', '点击查看完整长图')}</figcaption>
        </figure>`;
      }).join('')}</div>
      ${footer()}</div>`;
  }
  function renderFilmDetail({ portfolio, filmMeta, groupZh }, index, picked) {
    const group = portfolio[index];
    const formats = filmFormats[index];
    const gallery = [...new Set(formats)].map((format) => `<section class="film-format">
      <h2>${tr(...formatNames[format])}</h2><div class="film-grid film-grid--${format}">
      ${group.items.map((id, position) => {
        if (formats[position] !== format) return '';
        const { title, role, note, featured } = filmMeta[id];
        return `<figure id="film-${id}" class="film-item ${String(id) === picked ? 'is-picked' : ''}" tabindex="-1">
          <video controls playsinline preload="none" aria-label="${escapeAttr(tr(...title))}" data-media="${filmURL(id, featured)}" ${featured ? `data-poster="${filmPoster(id)}"` : ''}></video>
          <figcaption><h3>${tr(...title)}</h3>${featured ? `<span class="film-badge">${tr('FEATURED', '代表作')}</span>` : ''}
          <p class="film-role">${tr(...role)}</p><p>${tr(...note)}</p></figcaption>
        </figure>`;
      }).join('')}</div></section>`).join('');
    main.innerHTML = `<div class="page">${caseBack(true)}
      ${heading(tr(group.title, groupZh[group.title]), tr(...group.summary))}
      ${gallery}${footer()}</div>`;
    const observer = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting && target.isConnected) {
        if (target.dataset.poster && !target.poster) target.poster = target.dataset.poster;
        if (!target.hasAttribute('src')) target.src = target.dataset.media;
      } else if (!target.paused) {
        target.pause();
      }
    }), { threshold: 0.05 });
    main.querySelectorAll('video').forEach((video) => observer.observe(video));
    return observer;
  }

  const capabilities = [
    [['Content & growth lead', '内容策略与增长负责'], ['Brand narratives, campaign concepts, independent-site content and measurable conversion loops.', '品牌内容方向、独立站表达、红人体系与可追踪的转化闭环。'], '#projects?filter=brand', ['Explore brand cases', '查看增长项目']],
    [['AI content workflows', 'AI 内容工作流落地'], ['Prompt systems, image-to-video pipelines and A/B hook testing that scale creative output.', '提示词沉淀、图生视频管线与投放结构测试，让团队稳定提效扩量。'], '#projects?focus=01', ['See AI output results', '查看 AI 实战']],
    [['Internal AI tooling', '企业内部 AI 工具落地'], ['Turning recurring ops & content bottlenecks into lightweight web radars and native tools.', '把业务里反复出现的痛点（竞品追踪、断码预警、Prompt 复用）做成真正在用的系统。'], '#projects?filter=tools', ['See built systems', '查看自建工具']],
    [['Film & visual taste', '影像制作与视觉审美'], ['End-to-end commercial direction, video VI standards, and cohesive web art direction.', '从脚本片场到后期交付的全链路把控，以及统一的品牌与独立站审美判断。'], '#works/films', ['Watch films & visuals', '查看作品']],
  ];
  const workflow = [
    ['Spot the bottleneck', '定位业务痛点'], ['Shape the concept', '策略与脚本'], ['Shoot or generate', '实拍或 AI 生成'], ['Ship system / cut', '交付内容或工具'], ['Measure & iterate', '复盘迭代'],
  ];

  function renderAbout(experience) {
    main.innerHTML = `<div class="page about-page">
      <section class="about-intro"><div class="about-photo"><img src="${portrait}" width="1122" height="1402" alt="${tr('Portrait of Canyon Pan', '潘谕的肖像')}" decoding="async"></div>
        <div class="about-copy"><p class="page-kicker"><span class="hand">${tr('nice to meet you', '很高兴认识你')}</span><span class="heading-doodle" aria-hidden="true">${doodles?.coffee || ''}</span></p>
        <p class="eyebrow">${tr('Guangzhou, China · Content Lead · AI Content & Systems', '中国广州 · 内容负责人 / AI 内容与工具落地')}</p>
        <h1 tabindex="-1">${tr('Hi, I’m Canyon.', '你好，我是潘谕。')}</h1>
        <p>${tr('I sit between brand storytelling, film production, and practical AI tooling. Over the past six years in cross-border DTC, I’ve built brand films and content systems—and whenever a workflow kept slowing the team down, I used AI coding to turn the fix into a real tool.', '我长期站在品牌内容、影像片场和 AI 落地之间。这六年多的出海品牌经历里，我带过拍摄团队、跑过从 0 到 1 的内容增长，也习惯把业务里反复卡住团队的痛点，结合 AI 编程直接做成每天能用的内部工具。')}</p>
        <p class="education">${tr('South China Normal University · Environmental Art / Visual Design', '华南师范大学 · 环境艺术 / 视觉设计')}</p>
        <div class="about-quick-links">
          <a href="#about/experience">${tr('Experience', '直接看工作经历')}</a>
          ${external(feishu, tr('Feishu Doc CV', '飞书文档简历'))}
          <a href="#guestbook">${tr('Guestbook', '去留言板串门')}</a>
        </div></div>
      </section>
      <section class="about-section"><h2>${tr('What I bring', '核心能力与工作流')}</h2>
        <div class="capability-grid">${capabilities.map(([title, description, href, link]) =>
          `<article><h3>${tr(...title)}</h3><p>${tr(...description)}</p><a href="${href}">${tr(...link)}</a></article>`).join('')}</div>
        <h3 class="workflow-title">${tr('How I work', '日常工作流')}</h3>
        <ol class="workflow">${workflow.map((step) => `<li>${tr(...step)}</li>`).join('')}</ol>
      </section>
      <section id="experience" class="about-section" tabindex="-1"><h2>${tr('Experience', '工作经历')}</h2>
        <ol class="timeline">${experience.map((item, index) => `<li><div class="timeline-date">${tr(...item.date)}
          ${index === 0 ? `<span>${tr('CURRENT', '在职')}</span>` : ''}</div><div>
          <h3>${tr(...item.company)}</h3><p class="timeline-role">${tr(...item.role)}</p>
          <p class="timeline-scope">${tr(...item.scope)}</p><p>${tr(...item.detail)}</p></div></li>`).join('')}</ol>
      </section>
      <section id="contact" class="about-section" tabindex="-1"><h2>${tr('Say hi', '联系与串门')}</h2>
        <div class="contact-grid">
          <figure>${qr('wechat')}<figcaption><strong>${tr('WeChat', '微信')}</strong><span>${tr('Scan to connect', '扫码联系')}</span></figcaption></figure>
          <figure>${qr('linkedin')}<figcaption><strong>${tr('LinkedIn', '领英')}</strong>${external(linkedin, tr('Open profile', '查看主页'))}</figcaption></figure>
        </div>${actions()}
      </section>${footer()}</div>`;
  }

  switch (route.view) {
    case 'projects': return renderProjects(data.projects, route.focus);
    case 'websites': return renderWorks(false, data);
    case 'films': return renderWorks(true, data);
    case 'website-detail': return renderWebDetail(data.websites[route.index]);
    case 'film-detail': return renderFilmDetail(data, route.index, route.target.slice(5));
    case 'about': return renderAbout(data.experience);
  }
}
