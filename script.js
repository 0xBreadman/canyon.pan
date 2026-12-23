// Stable release numbers keep each film independent of group order and local file names.
const localMedia = new URLSearchParams(location.search).get('localMedia') === '1';
const releaseAssetBase = 'https://github.com/0xBreadman/canyon.pan/releases/download/media-v1';
const mediaBase = localMedia ? './assets/portfolio-web' : releaseAssetBase;
const portfolioMediaUrl = (id) => `${mediaBase}/media-${String(id).padStart(3, '0')}.mp4`;
const portfolio = [
  { title: 'Brand collaborations', items: [1, 2] },
  { title: 'Brand promotion', items: [3, 4, 5, 6] },
  { title: 'Product introductions', items: [7, 8, 9, 10, 11, 12] },
  { title: 'Social media', items: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23] },
  { title: 'Offline campaigns', items: [24, 25] },
  { title: 'E-commerce main visuals', items: [26, 27, 28, 29, 30, 31, 32] },
  { title: 'Feed advertising', items: [33, 34, 35, 36, 37] },
  { title: 'AI advertising', items: [38, 39, 40, 41, 42, 43] },
];
const groupZh = {
  'Brand collaborations': '品牌联名',
  'Brand promotion': '品牌宣传内容',
  'Product introductions': '产品介绍',
  'Social media': '社媒视频',
  'Offline campaigns': '线下活动宣传',
  'E-commerce main visuals': '电商主图',
  'Feed advertising': '信息流广告类',
  'AI advertising': 'AI 类广告',
};

const sourceMain = document.querySelector('#source-content').content;
if (localMedia) {
  sourceMain.querySelectorAll('a[download]').forEach((link) => {
    link.href = './assets/portfolio/default.pdf';
  });
}

const copy = [
  [
    '.hero-kicker',
    'Content Strategy · Visual Delivery · Video Production · Operations Tooling',
    '内容策划 · 视觉落地 · 视频编导 · 增长工具自建',
  ],
  ['.hero-name', 'Canyon Pan / Yu Pan · INTJ', 'Canyon Pan / 潘谕 · INTJ'],
  ['.eyebrow', 'Guangzhou · China / 6+ years in content', '中国 · 广州 / 6 年以上内容经验'],
  ['.hero h1', 'Ideas that<br /><em>move</em> brands.', '让想法<br /><em>推动</em>品牌。'],
  [
    '.hero-copy',
    'Data- and tool-driven Content Lead for cross-border brands.',
    '能用数据与工具驱动内容增长的跨境独立站内容负责人。',
  ],
  ['.hero-actions .button-dark', 'Explore work', '查看作品'],
  ['.hero-actions .cv-hero-link', 'Download résumé', '下载简版简历'],
  ['.hero-actions .contact-jump', 'Contact', '联系方式'],
  ['#projects .section-label', '04 / Selected projects', '04 / 重要项目经历'],
  [
    '#projects .section-head p',
    'From creative direction to measurable content systems.',
    '从创意方向到可验证的内容系统。',
  ],
  [
    '.project-card:nth-child(1) .project-roleline',
    'Campaign strategy · Script · Shooting · Editing',
    '活动策略 · 脚本 · 拍摄 · 剪辑',
  ],
  [
    '.project-card:nth-child(2) .project-roleline',
    'Creative direction · Script · Production · Post-production',
    '创意方向 · 脚本 · 制作统筹 · 后期',
  ],
  [
    '.project-card:nth-child(3) .project-roleline',
    'Site content · Creator briefs · Shoot direction · A/B testing',
    '站点内容 · 红人脚本 · 拍摄指导 · A/B 测试',
  ],
  [
    '.project-card:nth-child(4) .project-roleline',
    'Content strategy · Workflow design · AI production · Team coordination',
    '内容策略 · 工作流设计 · AI 生产 · 团队协同',
  ],
  [
    '.project-tool .project-roleline',
    'Product strategy · UX design · Workflow design · Native development',
    '产品策略 · 交互设计 · 工作流设计 · 原生开发',
  ],
  [
    '.project-card:nth-child(1) .project-company',
    'Youmei Technology · Brand account launch',
    '优美科技 · 品牌账号从 0 到 1',
  ],
  [
    '.project-card:nth-child(1) h2',
    'Turning product use into a participatory launch.',
    '把产品使用转化为用户参与。',
  ],
  [
    '.project-card:nth-child(1) .project-summary',
    'Built a new content account around a hair-colour line, using a user-participation campaign and continuous short-form video to complete the cold start.',
    '围绕染发剂产品线搭建品牌内容账号，通过用户参与型活动与持续短视频内容完成账号冷启动。',
  ],
  [
    '.project-card:nth-child(1) li:nth-child(1)',
    'Designed the campaign concept and participation mechanism.',
    '策划活动主题与用户参与机制。',
  ],
  [
    '.project-card:nth-child(1) li:nth-child(2)',
    'Led scripting, shooting, editing and publishing asset support.',
    '负责脚本、拍摄、剪辑与发布素材支持。',
  ],
  [
    '.project-card:nth-child(1) .project-result span:nth-of-type(1)',
    'net follower growth in 7 days',
    '7 日内净增粉丝',
  ],
  [
    '.project-card:nth-child(1) .project-result span:nth-of-type(2)',
    'net new followers in one month',
    '一个月净增粉丝',
  ],
  [
    '.project-card:nth-child(2) .project-company',
    'Sweet Secret · Co-branded campaign',
    '甜秘密 · 吾皇联名宣发',
  ],
  [
    '.project-card:nth-child(2) h2',
    'Translating an IP collaboration into social momentum.',
    '把联名 IP 转化为社媒传播势能。',
  ],
  [
    '.project-card:nth-child(2) .project-summary',
    'Planned co-branded films and social assets, balancing brand visibility, IP character and the viewing rhythm required by each platform.',
    '策划联名影片与社媒素材，在品牌露出、IP 气质和各平台观看节奏之间取得平衡。',
  ],
  [
    '.project-card:nth-child(2) li:nth-child(1)',
    'Set the creative direction for campaign shorts and social edits.',
    '制定联名短片与社媒剪辑的创意方向。',
  ],
  [
    '.project-card:nth-child(2) li:nth-child(2)',
    'Controlled scripts, production communication, pacing and visual delivery.',
    '把控脚本、拍摄沟通、后期节奏与画面交付。',
  ],
  ['.project-card:nth-child(2) .project-result strong', '10M-level', '千万级'],
  ['.project-card:nth-child(2) .project-result span', 'cross-platform social buzz', '全平台话题声量'],
  [
    '.project-card:nth-child(3) .project-company',
    'Guangzhou Het · Site and outdoor production',
    '广州赫特 · 独立站与外模拍摄',
  ],
  [
    '.project-card:nth-child(3) h2',
    'Connecting site pages, creator briefs and ad-ready footage.',
    '连接站点页面、红人创意与广告素材。',
  ],
  [
    '.project-card:nth-child(3) .project-summary',
    'Planned South Africa site content, product-page improvements, creator concepts and outdoor model production so one shoot could serve site, social and paid-media needs.',
    '统筹南非站点内容、详情页优化、红人创意与场外模特拍摄，使一次拍摄同时服务独立站、社媒和广告需求。',
  ],
  [
    '.project-card:nth-child(3) li:nth-child(1)',
    'Defined page, product-story and visual-asset requirements.',
    '梳理页面、产品表达与视觉素材需求。',
  ],
  [
    '.project-card:nth-child(3) li:nth-child(2)',
    'Directed camera framing, product actions and delivery specifications.',
    '指导镜头、产品展示动作与素材规格执行。',
  ],
  [
    '.project-card:nth-child(3) .project-result span:nth-of-type(1)',
    'monthly Facebook ad GMV uplift',
    'Facebook 信息流广告月度 GMV 增量',
  ],
  [
    '.project-card:nth-child(3) .project-result span:nth-of-type(2)',
    'ROI sustained for four months',
    '连续四个月保持 ROI',
  ],
  [
    '.project-card:nth-child(4) .project-company',
    'Winsheng Technology · Content growth system',
    '赢盛科技 · 内容增长系统',
  ],
  [
    '.project-card:nth-child(4) h2',
    'Making content recordable, testable and reusable.',
    '让内容可记录、可测试、可复用。',
  ],
  [
    '.project-card:nth-child(4) .project-summary',
    'Connected advertising, social, influencer, AI and independent-site content across two wig-brand sites, turning one-off delivery into a cross-channel operating system.',
    '连接两个假发品牌站点的广告、社媒、红人、AI 与独立站内容，把单次交付转化为跨渠道内容系统。',
  ],
  [
    '.project-card:nth-child(4) li:nth-child(1)',
    'Built video-structure tests, creative libraries and Facebook asset flows.',
    '搭建视频结构测试、创意库与 Facebook 素材流转链路。',
  ],
  [
    '.project-card:nth-child(4) li:nth-child(2)',
    'Established AI production methods, work-order automation and content standards.',
    '建立 AI 生产方法、工单自动化与内容标准。',
  ],
  ['.project-card:nth-child(4) .project-result span:nth-of-type(1)', 'total CTR peak', '总 CTR 峰值'],
  [
    '.project-card:nth-child(4) .project-result span:nth-of-type(2)',
    'influencer-video GMV growth',
    '红人视频 GMV 增长',
  ],
  [
    '.project-card:nth-child(4) .project-result span:nth-of-type(3)',
    'ROI progressively stabilised',
    'ROI 逐步稳定',
  ],
  [
    '.project-tool .project-company',
    'Prompt Dock · Self-initiated open-source tool',
    'Prompt Dock · 自主开源效率工具',
  ],
  [
    '.project-tool h2',
    'Compressing a long AI workflow into one gesture.',
    '把冗长的 AI 工作流压缩成一个手势。',
  ],
  [
    '.project-tool .project-summary',
    'Designed and built a local-first macOS prompt launcher for frequent work across text, image and video AI tools—turning a personal efficiency problem into a reusable product.',
    '为高频使用文本、图像与视频 AI 工具的场景，设计并制作了一款本地优先的 macOS Prompt 快捷面板，将个人效率问题转化为可复用产品。',
  ],
  [
    '.project-tool li:nth-child(1)',
    'Created an always-on-top panel, search, categories and click-to-copy Prompt cards.',
    '实现始终置顶面板、搜索、分类与点击即复制的 Prompt 卡片。',
  ],
  [
    '.project-tool li:nth-child(2)',
    'Designed work presets, a gesture-based radial menu, edge shelf and local backup flow.',
    '设计工作预设、手势转盘、屏幕边缘栏与本地备份流程。',
  ],
  ['.project-tool .project-tool-result strong', 'Open source', '开源项目'],
  [
    '.project-tool .project-tool-result span',
    'macOS · local first · bilingual',
    'macOS · 本地优先 · 中英双语',
  ],
  ['.project-tool .project-source', 'View source ↗', '查看源代码 ↗'],
  ['.project-tool .project-tool-media figure:nth-child(1) figcaption', 'Floating panel', '悬浮面板'],
  ['.project-tool .project-tool-media figure:nth-child(2) figcaption', 'Work presets', '工作预设'],
  ['.project-tool .project-tool-media figure:nth-child(3) figcaption', 'Prompt library', 'Prompt 管理后台'],
  ['.case-card:nth-child(1) .case-meta span:nth-child(1)', 'Lingerie / 内衣', '内衣 / Lingerie'],
  ['.case-card:nth-child(1) .case-meta span:nth-child(2)', 'Website design', '网页设计'],
  [
    '.case-card:nth-child(1) h2',
    'Soft, strange,<br /><em>deliberately off-script.</em>',
    '柔软、奇怪，<br /><em>故意不按脚本来。</em>',
  ],
  [
    '.case-card:nth-child(1) p',
    'Developed a playful visual direction for an independent site: color mood, editorial image language, product storytelling and the relationship between homepage, collection and product detail.',
    '为独立站搭建带有玩心的视觉方向：色彩氛围、编辑感影像语言、产品叙事，以及首页、集合页和详情页之间的视觉关系。',
  ],
  ['.case-card:nth-child(2) .case-meta span:nth-child(1)', 'Jewelry / 首饰', '首饰 / Jewelry'],
  ['.case-card:nth-child(2) .case-meta span:nth-child(2)', 'Website design', '网页设计'],
  [
    '.case-card:nth-child(2) h2',
    'A place for<br /><em>small details.</em>',
    '为<br /><em>细节留出位置。</em>',
  ],
  [
    '.case-card:nth-child(2) p',
    'Built a visual and content system for an accessories site, covering brand story, product education, use scenarios and customer-help content.',
    '为配件网站搭建视觉与内容系统，覆盖品牌故事、产品教育、使用场景和客户帮助内容。',
  ],
  ['.case-card:nth-child(3) .case-meta span:nth-child(1)', 'Footwear / 球鞋', '球鞋 / Footwear'],
  ['.case-card:nth-child(3) .case-meta span:nth-child(2)', 'Website design', '网页设计'],
  [
    '.case-card:nth-child(3) h2',
    'Curating a shelf<br /><em>with a point of view.</em>',
    '用自己的观点<br /><em>策划一整面鞋墙。</em>',
  ],
  [
    '.case-card:nth-child(3) p',
    'Built the visual foundation for a selected-footwear site: brand world, homepage rhythm, collection structure, product-page hierarchy and responsive experience.',
    '搭建精选球鞋网站的视觉基础：品牌世界、首页节奏、集合结构、产品详情页层级与响应式体验。',
  ],
  ['.case-card:nth-child(4) .case-meta span:nth-child(1)', 'Workspace / 桌搭', '桌搭 / Workspace'],
  ['.case-card:nth-child(4) .case-meta span:nth-child(2)', 'Website design', '网页设计'],
  [
    '.case-card:nth-child(4) h2',
    'A system that leaves<br /><em>room to arrange.</em>',
    '一个为自由组合<br /><em>留出空间的系统。</em>',
  ],
  [
    '.case-card:nth-child(4) p',
    'Designed a restrained commerce experience for modular desk objects, connecting editorial storytelling, product configuration and responsive behavior across desktop and mobile.',
    '为模块化桌面物件设计克制的商业体验，连接编辑式品牌叙事、产品配置流程，以及桌面与移动端的一致响应体验。',
  ],
  ['#experience .section-label', '04B / Experience', '04B / 工作经历'],
  [
    '.timeline-item:nth-child(1) p',
    'Visual Planner / Independent Site Content Lead',
    '视觉策划 / 独立站内容负责人',
  ],
  [
    '.timeline-item:nth-child(1) small',
    'Two wig brand sites · advertising · social · influencer assets · AI content',
    '两个假发品牌站点 · 广告 · 社媒 · 红人素材 · AI 内容',
  ],
  ['.timeline-item:nth-child(2) p', 'Content Planner', '内容策划'],
  [
    '.timeline-item:nth-child(2) small',
    'Independent site content · product pages · outdoor model shooting · A/B testing',
    '独立站内容 · 产品详情页 · 外模拍摄 · A/B 测试',
  ],
  ['.timeline-item:nth-child(3) p', 'Brand Content Video Producer', '品牌内容编导'],
  [
    '.timeline-item:nth-child(3) small',
    'TikTok · Instagram · feed ads · influencer videos · video SOPs',
    'TikTok · Instagram · 信息流广告 · 红人视频 · 视频 SOP',
  ],
  [
    '.timeline-item:nth-child(4) p',
    'Brand Video Producer / Cross-border E-commerce Video Producer',
    '品牌视频编导 / 跨境电商视频编导',
  ],
  [
    '.timeline-item:nth-child(4) small',
    'Brand campaigns · Amazon · Lazada · Shopee · full-cycle video production',
    '品牌宣发 · Amazon · Lazada · Shopee · 全流程视频制作',
  ],
  [
    '.closing .contact-education',
    'South China Normal University · Environmental Art / Visual Design',
    '华南师范大学 · 环境艺术 / 视觉设计',
  ],
];
let currentLanguage = 'en';
function setLanguage(language) {
  try {
    localStorage.setItem('canyon-language', language);
  } catch {}
  currentLanguage = language;
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  copy.forEach(([selector, en, zh]) =>
    sourceMain.querySelectorAll(selector).forEach((node) => {
      node.innerHTML = language === 'zh' ? zh : en;
    }),
  );
  sourceMain.querySelectorAll('.timeline-detail').forEach((node) => {
    node.textContent = language === 'zh' ? node.dataset.zh : node.dataset.en;
  });
  document.querySelector('.lang-switch').textContent = language === 'zh' ? 'EN' : '中文';
  document.title =
    language === 'zh' ? 'Canyon Pan / 潘谕 — 跨境独立站内容负责人' : 'Canyon Pan — Cross-border Content Lead';
}
let preferredLanguage;
try {
  preferredLanguage = localStorage.getItem('canyon-language');
} catch {}
setLanguage(preferredLanguage === 'en' ? 'en' : 'zh');
