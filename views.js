// These renderers and their content are loaded only after a visitor leaves Home.
export function renderView(main, route, data, layout, projectFilter) {
  const { tr, asset, portrait, linkedin, external, heading, actions, footer, qr } = layout;

  function imageMarkup(file, label, width, height) {
    return `<img src="${asset(file)}" alt="${label}" ${width ? `width="${width}" height="${height}"` : ''} loading="lazy" decoding="async">`;
  }
  function shotMarkup([file, label, width, height]) {
    return `<figure><button type="button" class="image-button" data-image="${asset(file)}" data-caption="${tr(...label)}">
      ${imageMarkup(file, tr(...label), width, height)}</button><figcaption>${tr(...label)}</figcaption></figure>`;
  }

  function renderProjects(projects, focus) {
    const filters = [
      ['all', 'All (7)', '全部 (7)'],
      ['brand', 'Brand & Growth (4)', '品牌与增长 (4)'],
      ['tools', 'Systems & Tools (3)', '自建系统与工具 (3)'],
    ];
    const shown = projects.filter((project) => projectFilter === 'all' || (Number(project.index) <= 4) === (projectFilter === 'brand'));
    main.innerHTML = `<div class="page">
      ${heading(tr('Projects & Tools', '项目与自建工具'), tr('Brand stories, content systems and tools built for everyday work.', '从品牌故事与内容增长，到日常工作中自己做的工具。'))}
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
          ${project.source ? external(project.source, tr('View source ↗', '查看源代码 ↗')) : ''}
        </div>
        <dl class="project-metrics">${project.metrics.map(([value, label]) =>
          `<div><dt>${tr(...label)}</dt><dd>${tr(...value)}</dd></div>`).join('')}</dl>
        ${project.shots ? `<div class="project-shots ${project.index === '01' || project.index === '02' ? 'project-shots--evidence' : ''}">
          ${project.shots.map(shotMarkup).join('')}</div>` : ''}
        ${project.anonymized ? `<p class="anonymized">${tr('Anonymized demo data', '界面数据已脱敏')}</p>` : ''}
      </article>`).join('')}</div>
      ${footer()}</div>`;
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
  const filmPoster = (id) => asset(`studio-thumbs/${mediaFile(id)}.webp`);
  const filmCover = (index) => {
    if (index === 0) return 'project-evidence/project-02-film-01.webp';
    if (index === 7) return 'studio-thumbs/film-7-cover.webp';
    return `covers/canyon-film-${index}.webp`;
  };
  const filmURL = (id, featured) => featured
    ? asset(`featured-films/${mediaFile(id)}.mp4`)
    : `https://github.com/0xBreadman/canyon.pan/releases/download/media-v1/${mediaFile(id)}.mp4`;
  const escapeAttr = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

  function card(href, title, subtitle, image, variant = '') {
    return `<a class="work-card ${variant}" href="${href}"><div class="work-cover">${image}</div>
      <div class="work-copy"><h3>${title}</h3><span aria-hidden="true">↗</span><p>${subtitle}</p></div></a>`;
  }
  function renderWorks(films, data) {
    const tabs = [
      ['websites', tr('Website Design (4)', '网站案例 (4)')],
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
      content = `<section class="works-section"><h2>${tr('8 Featured Picks', '精选代表作 · 先看这 8 支')}</h2>
        <div class="featured-grid">${picks.join('')}</div></section>
        <section class="works-section"><h2>${tr('Browse by category', '按类别浏览')}</h2>
        <div class="work-grid">${portfolio.map((group, index) => card(`#case/film-${index}`,
          tr(group.title, groupZh[group.title]), tr(...group.summary), imageMarkup(filmCover(index), ''), 'film-card')).join('')}</div></section>`;
    } else {
      content = `<section class="works-section" aria-label="${tr('Website cases', '网站案例')}"><div class="work-grid">${data.websites.map((site, index) =>
        card(`#case/web-${index}`, tr(...site.title), tr(...site.headline), imageMarkup(site.shots[0][0], ''), 'site-card')).join('')}</div></section>`;
    }
    main.innerHTML = `<div class="page">
      ${heading(tr('Works', '网站与影像'), tr('Independent site visuals, brand films and experiments in motion.', '独立站视觉、品牌影片和一些动态影像实验。'))}
      <nav class="segments" aria-label="${tr('Browse works', '浏览作品')}">${tabs.map(([id, label]) =>
        `<a href="#works/${id}" ${id === (films ? 'films' : 'websites') ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
      ${content}${footer()}</div>`;
  }
  function caseBack(films) {
    return `<a class="back-link" href="#works/${films ? 'films' : 'websites'}">← ${films ? tr('Film & Motion', '视频作品') : tr('Website Design', '网站案例')}</a>`;
  }
  function renderWebDetail(site) {
    main.innerHTML = `<div class="page">
      ${caseBack(false)}
      ${heading(tr(...site.title), tr(...site.summary))}
      <div class="site-gallery">${site.shots.map(shotMarkup).join('')}</div>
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
        if (!target.hasAttribute('data-preview-only') && !target.hasAttribute('src')) target.src = target.dataset.media;
      } else if (!target.paused) {
        target.pause();
      }
    }), { threshold: 0.05 });
    main.querySelectorAll('video').forEach((video) => observer.observe(video));
    return observer;
  }

  const capabilities = [
    [['Content planning', '内容策划'], ['Brand stories, campaign concepts, scripts and storyboards.', '品牌内容、活动创意与脚本分镜。'], '#projects', ['Explore projects', '查看项目']],
    [['Film production', '视频制作'], ['On-set production, editing and creative testing for paid and social.', '拍摄执行、剪辑后期与广告、社媒素材测试。'], '#works/films', ['Watch films', '查看影片']],
    [['Site visuals', '站点视觉'], ['Independent-site content, product visuals and AI-assisted production.', '独立站内容、产品视觉与 AI 辅助制作。'], '#works/websites', ['Explore websites', '查看网站案例']],
    [['Workflow tools', '效率与数据工具'], ['Creator research, inventory alerts and prompt management.', '选题洞察、库存预警与提示词管理。'], '#projects?filter=tools', ['See the tools', '查看自建工具']],
  ];
  const workflow = [
    ['Define the brief', '梳理需求'], ['Plan the script', '策划脚本'], ['Shoot or generate', '拍摄或生成'], ['Edit & deliver', '剪辑交付'], ['Test & refine', '测试复盘'],
  ];

  function renderAbout(experience) {
    main.innerHTML = `<div class="page about-page">
      <section class="about-intro"><div class="about-photo"><img src="${portrait}" width="1122" height="1402" alt="${tr('Portrait of Canyon Pan', '潘谕的肖像')}" decoding="async"></div>
        <div class="about-copy"><p class="eyebrow">${tr('Guangzhou, China · 6+ years', '中国广州 · 6 年以上内容经验')}</p>
        <h1 tabindex="-1">${tr('Hi, I’m Canyon.', '你好，我是潘谕。')}</h1>
        <p>${tr('I’m happiest somewhere between a script, a film set and a prototype. Over the past six years I’ve made brand films, shaped independent sites and built tools for the questions that keep coming up in the work.', '我喜欢在脚本、片场和原型之间来回切换。这六年多里，我做过品牌影片和独立站视觉，也会把工作里反复遇到的问题，做成自己和团队用得上的工具。')}</p>
        <p class="education">${tr('South China Normal University · Environmental Art / Visual Design', '华南师范大学 · 环境艺术 / 视觉设计')}</p></div>
      </section>
      <section class="about-section"><h2>${tr('What I do', '能力与日常工作流')}</h2>
        <div class="capability-grid">${capabilities.map(([title, description, href, link]) =>
          `<article><h3>${tr(...title)}</h3><p>${tr(...description)}</p><a href="${href}">${tr(...link)} →</a></article>`).join('')}</div>
        <h3 class="workflow-title">${tr('How I work', '日常工作流')}</h3>
        <ol class="workflow">${workflow.map((step) => `<li>${tr(...step)}</li>`).join('')}</ol>
      </section>
      <section id="experience" class="about-section" tabindex="-1"><h2>${tr('Experience', '工作经历')}</h2>
        <ol class="timeline">${experience.map((item, index) => `<li><div class="timeline-date">${tr(...item.date)}
          ${index === 0 ? `<span>${tr('CURRENT', '在职')}</span>` : ''}</div><div>
          <h3>${tr(...item.company)}</h3><p class="timeline-role">${tr(...item.role)}</p>
          <p class="timeline-scope">${tr(...item.scope)}</p><p>${tr(...item.detail)}</p></div></li>`).join('')}</ol>
      </section>
      <section id="contact" class="about-section" tabindex="-1"><h2>${tr('Say hi', '联系与扫码')}</h2>
        <div class="contact-grid">
          <figure>${qr('wechat')}<figcaption><strong>${tr('WeChat', '微信')}</strong><span>${tr('Scan to connect', '扫码联系')}</span></figcaption></figure>
          <figure>${qr('linkedin')}<figcaption><strong>${tr('LinkedIn', '领英')}</strong>${external(linkedin, tr('Open profile ↗', '查看主页 ↗'))}</figcaption></figure>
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
