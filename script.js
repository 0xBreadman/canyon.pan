// Stable release numbers keep each film independent of group order and local file names.
const localMedia = new URLSearchParams(location.search).get('localMedia') === '1';
const releaseAssetBase = 'https://github.com/0xBreadman/canyon.pan/releases/download/media-v1';
const mediaBase = localMedia ? './assets/portfolio-web' : releaseAssetBase;
const sameOriginFilms = new Set([1, 3, 6, 20, 24, 27, 33, 38]);
const portfolioMediaUrl = (id) => {
  const file = `media-${String(id).padStart(3, '0')}.mp4`;
  if (!localMedia && sameOriginFilms.has(id)) return `./assets/featured-films/${file}`;
  return `${mediaBase}/${file}`;
};
const portfolio = [
  {
    title: 'Brand collaborations',
    items: [1, 2],
    summary: [
      '2 films · IP co-branding · 10M-level social buzz',
      '2 部 · IP 联名宣发 · 千万级全平台话题声量',
    ],
  },
  {
    title: 'Brand promotion',
    items: [3, 4, 5, 6],
    summary: [
      '4 films · 30s commercials & emotional brand mood pieces',
      '4 部 · 30 秒品牌主宣片与情绪氛围短片',
    ],
  },
  {
    title: 'Product introductions',
    items: [7, 8, 9, 10, 11, 12],
    summary: [
      '6 films · SEA TikTok beauty & personal-care demos',
      '6 部 · 东南亚 TikTok 美妆个护痛点种草',
    ],
  },
  {
    title: 'Social media',
    items: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23],
    summary: [
      '11 films · Outdoor wig shoots, creator collabs & social hooks',
      '11 部 · 假发外模实拍、红人合作与社媒节奏测试',
    ],
  },
  {
    title: 'Offline campaigns',
    items: [24, 25],
    summary: [
      '2 films · Exhibition KOL interviews & event promos',
      '2 部 · 线下展会达人专访与品牌大赛预热',
    ],
  },
  {
    title: 'E-commerce main visuals',
    items: [26, 27, 28, 29, 30, 31, 32],
    summary: [
      '7 films · Amazon / Lazada / Shopee conversion PDP videos',
      '7 部 · Amazon / Lazada / Shopee 跨境转化主图',
    ],
  },
  {
    title: 'Feed advertising',
    items: [33, 34, 35, 36, 37],
    summary: [
      '5 films · SEA Facebook paid feed A/B hook creatives',
      '5 部 · 东南亚 Facebook 信息流买量与结构测试',
    ],
  },
  {
    title: 'AI advertising',
    items: [38, 39, 40, 41, 42, 43],
    summary: [
      '6 films · AI ad workflow · peak 5.04% CTR & 3.46 ROAS',
      '6 部 · AI 投放工作流 · 样本最高 CTR 5.04% / ROAS 3.46',
    ],
  },
];
const filmMeta = {
  1: {
    featured: true,
    title: ['Sweet Secret × Wuhuang Hero Film', '甜秘密 × 吾皇联名主宣片'],
    role: ['Creative direction · Script · Post', '创意统筹 · 脚本 · 后期'],
    note: ['10M-level cross-platform buzz', '千万级全平台话题声量'],
  },
  2: {
    title: ['Co-branded Social Creative Short', '吾皇联名社媒创意短片'],
    role: ['Script · Pacing · Social edit', '脚本 · 节奏把控 · 社媒剪辑'],
    note: ['IP character × platform pacing', '联名 IP 社媒矩阵传播'],
  },
  3: {
    featured: true,
    title: ['Sweet Secret 30s Brand Commercial', '甜秘密 30 秒品牌主宣片'],
    role: ['Script · Production · Editing', '脚本 · 制作统筹 · 剪辑'],
    note: ['30s core brand proposition', '30 秒品牌核心卖点表达'],
  },
  4: {
    title: ['Brand Product Feature — Cut B', '品牌产品形象片 · 版本 B'],
    role: ['Direction · Post-production', '编导 · 后期剪辑'],
    note: ['Brand visual identity', '品牌视觉形象呈现'],
  },
  5: {
    title: ['Brand Product Feature — Cut A', '品牌产品形象片 · 版本 A'],
    role: ['Direction · Post-production', '编导 · 后期剪辑'],
    note: ['Brand visual identity', '品牌视觉形象呈现'],
  },
  6: {
    featured: true,
    title: ['Good Dreams Naturally — Mood Film', '《自然会有好梦》品牌氛围短片'],
    role: ['Concept · Direction · Post', '创意策划 · 编导 · 后期'],
    note: ['Emotional storytelling & tone', '情绪叙事与品牌调性升级'],
  },
  7: {
    title: ['Beauty Product Demo Short', '美妆个护产品演示短片'],
    role: ['Script · Shoot · Edit', '脚本 · 拍摄 · 剪辑'],
    note: ['Short-form product education', '短视频卖点种草'],
  },
  8: {
    title: ['Underarm Brightening TikTok (MY)', '腋下美白 TikTok 产品片（马来西亚）'],
    role: ['Script · Shoot · Edit', '脚本 · 拍摄 · 剪辑'],
    note: ['SEA TikTok conversion asset', '东南亚 TikTok 转化素材'],
  },
  9: {
    title: ['Deodorant Spray TikTok (MY)', '除臭喷雾产品片（马来西亚）'],
    role: ['Script · Shoot · Edit', '脚本 · 拍摄 · 剪辑'],
    note: ['Pain-point demo · Malaysia', '痛点演示 · 马来西亚市场'],
  },
  10: {
    title: ['Underarm Brightening — Hook A2 (MY)', '腋下美白产品片 A2 变体（马来西亚）'],
    role: ['A/B hook · Production · Edit', 'A/B 开头测试 · 拍摄 · 剪辑'],
    note: ['Iterative hook testing', '多版本开头迭代测试'],
  },
  11: {
    title: ['Brightening Serum TikTok (PH)', '美白精华 TikTok 产品片（菲律宾）'],
    role: ['Script · Shoot · Edit', '脚本 · 拍摄 · 剪辑'],
    note: ['SEA TikTok · Philippines', '菲律宾市场 TikTok 种草'],
  },
  12: {
    title: ['Product Feature Breakdown Short', '产品核心卖点拆解短片'],
    role: ['Visual structure · Edit', '视觉结构 · 剪辑交付'],
    note: ['Social product storytelling', '社媒产品卖点表达'],
  },
  13: {
    title: ['Creator-Style Daily Vlog', '日常种草 Vlog 短片'],
    role: ['Concept · Shoot · Edit', '选题策划 · 拍摄 · 剪辑'],
    note: ['Native vlog pacing', '原生感 Vlog 叙事'],
  },
  14: {
    title: ['Wig Cap Fit & Styling Short', '假发帽佩戴与造型短片'],
    role: ['Content brief · Review · Edit', '内容策划 · 审核 · 剪辑'],
    note: ['Independent-site social asset', '假发独立站社媒种草'],
  },
  15: {
    title: ['Outdoor Wig Shoot — Cut 01', '外模户外实拍短片 01'],
    role: ['Shoot direction · Framing', '外模拍摄指导 · 镜头把控'],
    note: ['Site · social · paid reuse', '一次拍摄复用站点与社媒'],
  },
  16: {
    title: ['Social Trend Format Adaptation', '社媒热点形式适配短片'],
    role: ['Format planning · Edit', '形式拆解 · 后期'],
    note: ['TikTok / IG native rhythm', 'TikTok / IG 原生节奏'],
  },
  17: {
    title: ['Outdoor Wig Shoot — Cut 02', '外模户外实拍短片 02'],
    role: ['Shoot direction · Product action', '拍摄指导 · 产品动作规范'],
    note: ['Multi-channel footage', '多渠道素材复用'],
  },
  18: {
    title: ['Short-Form Social Hook Cut', '社媒快节奏钩子短片'],
    role: ['Hook design · Edit', '前 3 秒钩子 · 剪辑'],
    note: ['Social feed engagement', '社媒信息流互动'],
  },
  19: {
    title: ['Outdoor Wig Shoot — Cut 03', '外模户外实拍短片 03'],
    role: ['Shoot direction · Delivery spec', '拍摄指导 · 交付规格'],
    note: ['Outdoor texture showcase', '户外自然光发质展示'],
  },
  20: {
    featured: true,
    title: ['Influencer Wig Styling Collab', '假发红人佩戴合作短片'],
    role: ['Creator brief · Review · SOP', '红人脚本 · 审核 · SOP'],
    note: ['Influencer track: 3.22% CTR · +500% GMV', '红人体系 CTR 3.22% · GMV 增长 500%+'],
  },
  21: {
    title: ['AI-Generated Social Motion Test', 'AI 生成社媒动态测试片'],
    role: ['Prompt design · Image-to-video', '提示词设计 · 图生视频'],
    note: ['AI social content expansion', 'AI 社媒扩量测试'],
  },
  22: {
    title: ['Quick-Cut Social Showcase', '快剪社媒展示短片'],
    role: ['Pacing · Post-production', '节奏剪辑 · 后期'],
    note: ['Short-form visual showcase', '短视频视觉展示'],
  },
  23: {
    title: ['613 Blonde Wig Social Feature', '613 发色假发社媒展示片'],
    role: ['Visual brief · Review · Edit', '视觉脚本 · 审核 · 剪辑'],
    note: ['Color & texture highlight', '热门色号与发质呈现'],
  },
  24: {
    featured: true,
    title: ['Offline Event Creator Interviews', '品牌线下活动达人专访'],
    role: ['On-site direction · Interview · Edit', '现场编导 · 采访脚本 · 剪辑'],
    note: ['Exhibition & KOL secondary buzz', '线下展会与 KOL 种草二次传播'],
  },
  25: {
    title: ['Brand Competition Promo Film', '品牌主题大赛宣传片'],
    role: ['Campaign script · Editing', '活动脚本 · 剪辑制作'],
    note: ['Offline campaign mobilization', '线下活动预热与招募'],
  },
  26: {
    title: ['Exfoliating Gel English Main Visual', '去角质啫喱跨境英文主图'],
    role: ['Selling-point script · Shoot · Edit', '卖点脚本 · 拍摄 · 剪辑'],
    note: ['Amazon / Lazada / Shopee', '跨境平台转化主图'],
  },
  27: {
    featured: true,
    title: ['Tone-Up Cream English Main Visual', '懒人霜跨境英文主图'],
    role: ['Selling-point script · Shoot · Edit', '卖点脚本 · 拍摄 · 剪辑'],
    note: ['Before/after conversion demo', '前后对比演示 · 跨境主图'],
  },
  28: {
    title: ['Deodorant Spray English Main Visual', '除臭喷雾跨境英文主图'],
    role: ['Script · Shoot · Edit', '脚本 · 拍摄 · 剪辑'],
    note: ['Cross-border PDP video', '跨境详情页主图视频'],
  },
  29: {
    title: ['Product Studio Hero Cut', '产品棚拍核心展示片'],
    role: ['Studio shoot · Editing', '棚拍执行 · 剪辑'],
    note: ['High-detail product craft', '细节质感棚拍展示'],
  },
  30: {
    title: ['Honeycomb Cushion Main Visual', '甜秘密蜂窝垫产品主图视频'],
    role: ['Script · Production · Post', '脚本 · 拍摄 · 后期'],
    note: ['Structure & comfort demo', '材质结构与体感可视化'],
  },
  31: {
    title: ['Product Detail Showcase — A', '产品细节卖点展示 A'],
    role: ['Shoot · Post-production', '拍摄 · 后期'],
    note: ['3:4 commerce showcase', '3:4 电商详情展示'],
  },
  32: {
    title: ['Product Detail Showcase — B', '产品细节卖点展示 B'],
    role: ['Shoot · Post-production', '拍摄 · 后期'],
    note: ['3:4 commerce showcase', '3:4 电商详情展示'],
  },
  33: {
    featured: true,
    title: ['SEA Skincare Bundle Facebook Ad (PH)', '东南亚美妆组合 Facebook 信息流（菲律宾）'],
    role: ['Hook script · A/B structure · Edit', 'Hook 脚本 · 结构测试 · 剪辑'],
    note: ['Paid social acquisition creative', '东南亚信息流买量素材'],
  },
  34: {
    title: ['Skincare Combo Facebook Ad (ID)', '护肤组合 Facebook 信息流（印尼）'],
    role: ['Hook script · Localization · Edit', '脚本 · 本地化适配 · 剪辑'],
    note: ['Indonesia paid feed creative', '印尼市场信息流投放'],
  },
  35: {
    title: ['Exfoliating Gel Facebook Ad (PH)', '去角质啫喱 Facebook 信息流（菲律宾）'],
    role: ['Visual hook · Shoot · Edit', '视觉钩子 · 拍摄 · 剪辑'],
    note: ['Texture-led stopping power', '强视觉质地吸睛结构'],
  },
  36: {
    title: ['Vertical Feed Ad Test — Cut B', '竖屏信息流测试素材 B'],
    role: ['Structure iteration · Edit', '结构迭代 · 剪辑'],
    note: ['9:16 paid feed test', '9:16 信息流结构测试'],
  },
  37: {
    title: ['Vertical Feed Ad Test — Cut A', '竖屏信息流测试素材 A'],
    role: ['Structure iteration · Edit', '结构迭代 · 剪辑'],
    note: ['9:16 paid feed test', '9:16 信息流结构测试'],
  },
  38: {
    featured: true,
    title: ['Independent-Site Wig AI Performance Ad', '假发独立站 AI 融合投放广告'],
    role: ['AI prompt · Image-to-video · Ad test', '提示词设计 · 图生视频 · 投放测试'],
    note: ['AI ad sample peak 5.04% CTR · 3.46 ROAS', 'AI 投放样本最高 CTR 5.04% · ROAS 3.46'],
  },
  39: {
    title: ['AI Model Motion Creative 01', 'AI 模特动态视觉创意 01'],
    role: ['Prompt design · AI video · Edit', '提示词 · AI 视频生成 · 剪辑'],
    note: ['Low-cost hook expansion', '低成本 Hook 素材扩量'],
  },
  40: {
    title: ['AI Paid Ad Workflow Test 01', 'AI 信息流投放实测片 01'],
    role: ['AI workflow · Structure · Edit', 'AI 生产流 · 结构设计 · 剪辑'],
    note: ['155% monthly AI output growth', 'AI 产能月增 155% · 预算可控'],
  },
  41: {
    title: ['AI Paid Ad Workflow Test 02', 'AI 信息流投放实测片 02'],
    role: ['AI workflow · A/B iteration', 'AI 生产流 · A/B 迭代'],
    note: ['Repeatable ad creative SOP', '可复用 AI 投放 SOP'],
  },
  42: {
    title: ['AI Model Motion Creative 02', 'AI 模特动态视觉创意 02'],
    role: ['Prompt design · AI video', '提示词 · AI 视频生成'],
    note: ['Visual variation test', '视觉变体快速验证'],
  },
  43: {
    title: ['AI-Assisted Wig Product Ad', 'AI 辅助假发单品投放片'],
    role: ['AI assets · Product edit · Review', 'AI 素材 · 产品剪辑 · 审核'],
    note: ['Independent-site paid media', '独立站广告投放'],
  },
};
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
