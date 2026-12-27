export const projects = [
  {
    index: "01",
    category: "brand",
    company: ["Winsheng Technology · Content & AI growth system", "赢盛科技 · 内容增长与 AI 生产体系"],
    headline: ["Making content recordable, testable and scalable with AI.", "把品牌内容、投放测试与 AI 生产做成系统。"],
    role: ["Content Lead (4-person team) · 2 DTC brands full-channel · AI workflow & tooling", "内容负责人（带 4 人内容团队）· 2 品牌全渠道交付 · AI 内容与工具落地"],
    summary: ["Leads a 4-person content team delivering full-channel creative for two overseas wig brands—spanning TikTok, Instagram, Facebook, YouTube, independent storefronts, and Meta paid media at a million-CNY ad spend scale. Took the team from 0 AI ads at the start of the year to $50K+ USD/month in AI ad spend, with AI winning-creative count reaching parity with human creators.", "带领 4 人内容团队负责 2 个海外假发品牌的全渠道内容交付（覆盖 TikTok、IG、FB、YouTube、独立站与 Meta 广告物料），承接百万级 CNY 广告消耗体量。主导团队从年初 0 AI 广告起步，推进至单月承接 $50K+ USD 级别 AI 广告消耗，且 AI 爆款产出数已持平真人红人线。"],
    bullets: [
      ["Full-channel content & testing system: unified visual standards, video hook testing, and creative libraries across two DTC brands—hitting 3.10% total CTR, 3.22% creator CTR, 500%+ influencer GMV growth, and 2.0+ stabilised ROI.", "全渠道内容与测试体系：统筹两座独立站及社媒、投放、红人内容交付，搭建视频结构测试与创意库体系，达成总 CTR 3.10%、红人视频 CTR 3.22%、红人 GMV 增长 500%+、ROI 稳定 2.0+。"],
      ["0-to-1 AI ad production scale-up: built AI image-to-video SOPs, work-order automation, and quality guardrails—lifting monthly AI output by 155%, scaling AI ads to $50K+ USD/month spend (matching creator hit count), with peak samples at 5.04% CTR / 3.46 ROAS.", "AI 广告从 0 到放量闭环：落地 AI 图生视频生产 SOP、工单自动化与审核规范，推动 AI 月产能提升 155%、单月承接 $50K+ USD 消耗且爆款数持平红人线，样本最高达成 CTR 5.04% / ROAS 3.46。"],
    ],
    metrics: [
      [
        ["4-Person Team", "4 人内容团队"],
        ["2 brands · million-CNY ad spend", "2 品牌全渠道 · 百万级 CNY 消耗体量"],
      ],
      [
        ["$50K+ / mo", "$50K+ / 月"],
        ["AI ad spend (0 to parity w/ creators)", "AI 广告从 0 放量 · 爆款持平红人线"],
      ],
      [
        ["5.04% · 3.46", "5.04% · 3.46"],
        ["AI peak CTR / ROAS · +155% output", "AI 样本峰值 CTR / ROAS · 月产 +155%"],
      ],
    ],
  },
  {
    index: "02",
    category: "ai-tools",
    title: ["Cross-Platform Influencer & Market Intelligence Radar", "跨平台红人监测与美区搜索情报中心"],
    company: ["Internal AI-built ops system · Winsheng Technology", "企业内部 AI 落地系统 · 赢盛科技"],
    role: ["Metric modeling · Dashboard UX · AI-assisted full-stack build · Cloudflare deployment", "业务指标建模 · 看板交互 · AI 辅助全栈开发 · 云端部署"],
    headline: ["Turning scattered competitor & creator noise into weekly content decisions.", "把分散的竞品红人与搜索趋势，变成每周可执行的选题决策。"],
    summary: ["Built an internal brand intelligence dashboard tracking competitor creator activity across TikTok, Instagram and YouTube alongside US multi-channel search demand—replacing manual spreadsheet checks for content, influencer and operations teams.", "针对内容与红人团队“竞品追踪滞后、选题凭感觉”的痛点，主导业务指标与交互设计并结合 AI 编程自建多平台情报看板，替代手工查表，直接服务内容策划、达人建联与选品排期。"],
    bullets: [
      ["Integrated TikTok, Instagram and YouTube creator monitoring (6–9 benchmark brands, 6,000+ creator profiles) with viral quadrants, creator overlap matrices and blue-ocean SEO tag radar.", "整合 TikTok、Instagram、YouTube 三大平台 6–9 个假发标杆品牌与 6,000+ 达人档案，内置爆款效率象限、达人重合矩阵与蓝海 Tag 雷达。"],
      ["Connected Google Keyword Planner, YouTube, Pinterest and Reddit search trends via automated sync scripts, deployed on Cloudflare Pages + D1 with Zero Trust email access control.", "打通 Google、YouTube、Pinterest、Reddit 美区搜索趋势并接入钉钉表自动同步，基于 Cloudflare Pages + D1 + Zero Trust 邮箱白名单上线给团队日常使用。"],
    ],
    metrics: [
      [
        ["3 Platforms", "3 大社媒平台"],
        ["TikTok · Instagram · YouTube", "TikTok · Instagram · YouTube"],
      ],
      [
        ["6,000+", "6,000+"],
        ["creator profiles & 4 US search sources", "达人档案与 4 源美区搜索趋势"],
      ],
    ],
    shots: [
      [
        "dashboards/influencer-overview.webp",
        ["Brand overview", "品牌总览"],
        1600,
        1000,
      ],
      [
        "dashboards/influencer-viral.webp",
        ["Viral & content analytics", "爆款与内容分析"],
        1600,
        1000,
      ],
      [
        "dashboards/influencer-trends.webp",
        ["US search trends", "美区搜索趋势"],
        1600,
        1000,
      ],
    ],
    anonymized: true,
  },
  {
    index: "03",
    category: "ai-tools",
    title: ["Shopify Operations Alert & Merchandising Radar", "Shopify 独立站经营预警与商品诊断台"],
    company: ["Internal AI-built ops system · Winsheng Technology", "企业内部 AI 落地系统 · 赢盛科技"],
    role: ["Ops diagnosis · Alert rules · AI-assisted build · Automated bilingual morning brief", "经营诊断架构 · 预警规则设计 · AI 辅助开发 · 自动双语晨报"],
    headline: ["Closing the gap between viral content traffic and on-site inventory & margin.", "打通社媒爆款流量到站内承接、库存与毛利预警的最后一公里。"],
    summary: ["Designed and shipped a bilingual Shopify operations radar to catch stockouts, margin erosion and broken landing-page handoffs early—connecting social viral hits directly to SKU health, variant matrices and Shopify Admin actions.", "为解决“前端内容打爆、后端断码/错链/高退货漏利润”的问题，结合业务经营逻辑与 AI 编程自建中英双语 Shopify 经营预警台，把社媒爆款承接、规格库存热力与毛利异常整合进日常盯盘工具。"],
    bullets: [
      ["Built 7 operational views covering daily anomaly detection, 56-day moving-average trends, attribute heatmaps (color/texture/lace × length), return & discount margin watchlists, funnel hygiene and viral-content landing-page matching.", "覆盖 7 大实战视图：昨日异动哨兵、56 天均线趋势、色号/曲度/蕾丝×长度规格热力矩阵、退货与折扣毛利护城河、转化漏斗质检及内容爆款站内承接诊断。"],
      ["Added configurable alert thresholds with live recalculation, SKU drill-down drawers linked to Shopify Admin, follow-up logs and one-click bilingual morning brief export (Markdown & single-page A4 PDF).", "支持自定义预警阈值实时重算、SKU 抽屉直达 Shopify 后台编辑与跟进日志留痕，并一键生成中英双语经营晨报（Markdown / 单页 A4 PDF）。"],
    ],
    metrics: [
      [
        ["7 Views", "7 大实战视图"],
        ["300+ SPUs · 1,200+ variants tracked", "300+ SPU · 1,200+ 变体实时监测"],
      ],
      [
        ["Bilingual", "中英双语"],
        ["live alerts & 1-click A4 morning brief", "动态阈值预警与一键 A4 晨报"],
      ],
    ],
    shots: [
      [
        "dashboards/shopify-overview.webp",
        ["Operations overview", "经营总览与预警队列"],
        1600,
        1000,
      ],
      [
        "dashboards/shopify-matrix.webp",
        ["Attribute heatmap matrix", "规格热力矩阵"],
        1600,
        1000,
      ],
      [
        "dashboards/shopify-content-margin.webp",
        ["Returns & discount margin alerts", "退货与折扣毛利预警"],
        1600,
        1000,
      ],
    ],
    anonymized: true,
  },
  {
    index: "04",
    category: "ai-tools",
    shotLayout: "bento-app",
    company: ["Prompt Dock · Self-built macOS AI workflow tool", "Prompt Dock · 面向多模型内容团队的 macOS 提示词效率工具"],
    headline: ["Cutting 80%+ of repetitive prompt hunting into one key and one flick.", "把跨模型翻找与复制提示词的动作，压缩成“按一个键 + 滑一下”，减少 80%+ 重复操作。"],
    role: ["Pain-point productization · Material Design 3 UX · Multi-speed interaction · SwiftUI", "业务痛点产品化 · Material Design 3 交互设计 · 多档高速触发 · SwiftUI 原生开发"],
    summary: ["Built to solve a real daily bottleneck inside an AI-heavy content team: different models (ChatGPT, Gemini, Claude, Veo, Kling, FLUX) excel at different tasks, forcing the team to maintain separate prompt libraries and constantly flip between docs to search, select, copy, and paste. Prompt Dock turns long prompt libraries into a one-key + one-drag gesture—cutting at least 80% of repetitive actions while letting each teammate choose the trigger style that fits their habits.", "为解决 AI 内容团队的真实高频卡点而自建：日常工作要跨 ChatGPT、Gemini、Claude、Veo、Kling、FLUX 等多款模型，各模型擅长领域与任务类型不同，团队不得不维护多套长提示词库，来回切窗口翻找、选中、复制极其打断心流。Prompt Dock 将整套调用链路浓缩为「一个按键 + 一次拖动」，至少减少 80% 的重复操作动作，并允许不同习惯的成员自由搭配多种交互入口。"],
    bullets: [
      ["Multi-model presets & 80%+ fewer clicks: groups long prompts by task & model specialty so switching from video replication to PDP imaging or ad scriptwriting never requires digging through notes.", "按模型专长与业务场景拆分工作预设：视频复刻、商拍生图、达人脚本各成一套面板，手势转盘单键按住滑选、松手即复制，至少减少 80% 翻找与复制动作。"],
      ["Tailored to different personal workflows: offers 3 speed tiers (always-on-top search HUD, 4/6/8-slot radial gesture dial, and auto-hiding screen-edge shelf) backed by local JSON snapshots.", "适配不同成员的使用习惯：内置 3 种调用速度（悬浮搜索面板 / 4·6·8 槽位手势转盘 / 屏幕边缘快捷栏）与完整后台编辑台，本地优先存储无云端泄漏风险。"],
    ],
    metrics: [
      [
        ["80%+", "减少 80%+"],
        ["fewer daily prompt-recall actions", "高频翻找与复制操作动作"],
      ],
      [
        ["3 Speeds", "3 种交互速度"],
        ["HUD · radial dial · edge shelf", "悬浮面板 · 手势转盘 · 边缘快捷栏"],
      ],
    ],
    shots: [
      [
        "prompt-dock/live-editor.jpg?v=5.3",
        ["Prompt library & editor", "Prompt 资料库与编辑器"],
        1500,
        932,
      ],
      [
        "prompt-dock/live-presets.jpg?v=5.3",
        ["Work presets & surface mapping", "工作预设与多面板配置"],
        1500,
        932,
      ],
      [
        "prompt-dock/live-panel.jpg?v=5.3",
        ["Floating panel", "悬浮面板"],
        900,
        1316,
      ],
      [
        "prompt-dock/live-radial.jpg?v=5.3",
        ["Radial gesture menu", "手势转盘"],
        1400,
        984,
      ],
      [
        "prompt-dock/live-edge.jpg?v=5.3",
        ["Screen edge shelf", "屏幕边缘快捷栏"],
        1400,
        934,
      ],
    ],
  },
  {
    index: "05",
    category: "ai-tools",
    title: ["FaceVeil Studio · Local AI Video Replication & Privacy Prep Suite", "FaceVeil Studio · AI 视频复刻预处理与版权脱敏工作台"],
    company: ["FaceVeil Studio · Built for cross-border AI video replication workflows", "FaceVeil Studio · 为跨境视频复刻痛点自建的本地批处理工作台"],
    headline: ["Every single feature exists to remove a real bottleneck in batch AI video replication.", "每个功能都直击视频复刻流水线的真实卡点：批量拉片、去字幕、脱敏防侵权、提深度、控时长。"],
    role: ["Workflow problem-solving · Material Design 3 desktop UI · Python / PySide6 · Local AI pipeline", "业务痛点拆解 · Material Design 3 桌面端 · Python / PySide6 · 本地 AI 管线"],
    summary: ["Built directly out of our cross-border video replication workflow to replace five fragmented web tools and prevent portrait-rights risks. From batch multi-platform downloading and creator-subtitle erasure to hair-safe face anonymization, batch Depth Anything V2 motion extraction, and per-model duration control—every module solves an exact production pain point locally on-device.", "完全从团队日常批量复刻爆款视频的真实诉求出发，替代来回切换五六个网页工具的低效链路，一站式打通「多平台批量下载归档 · 擦除红人成片字幕 · 人脸追踪脱敏防版权纠纷 · 批量深度图复刻动作 · 精准时长规格控制」全流程。"],
    bullets: [
      ["Batch multi-platform download & ProPainter subtitle erase: eliminates opening multiple web downloaders and manually renaming/sorting clips, while automatically erasing baked-in captions when creators don't return clean raw footage.", "批量多平台下载 + 智能去字幕：省去逐条打开网页下载器再手工分类命名的繁琐步骤；针对红人不返无字原片、社媒视频自带花字的常态，支持自动检测与 ProPainter 无痕擦除。"],
      ["Face tracking privacy veil + batch Depth Anything V2 + duration control: blurs faces while preserving hair so AI Agents never reuse real faces (avoiding portrait copyright disputes), batch-extracts depth maps to clone motion without identity, and trims clip duration/FPS to match each video model's max generation limit.", "人脸脱敏防侵权 + 批量深度图 + 时长控制：跟踪柔化人脸同时保留发丝，防止 AI Agent 沿用真人肖像引发版权纠纷；批量生成 Depth Anything V2 深度图只复刻动作不复制人脸；精准控秒数与帧率，一键对齐各大视频模型的最长生成时长。"],
    ],
    metrics: [
      [
        ["5 Bottlenecks", "5 大痛点闭环"],
        ["download · erase · veil · depth · trim", "下载 · 擦字幕 · 防侵权 · 深度图 · 控时长"],
      ],
      [
        ["100% Local", "全本地批处理"],
        ["zero portrait-rights leak · PySide6", "杜绝人脸沿用纠纷 · 队列自动跑批"],
      ],
    ],
    shots: [
      [
        "faceveil/faceveil-face.jpg?v=5.3",
        ["Face tracking veil & hair guard", "人脸追踪柔化（防肖像侵权 · 保留发丝）"],
        1400,
        916,
      ],
      [
        "faceveil/faceveil-depth.jpg?v=5.3",
        ["Batch Depth Anything V2 motion map", "批量 Depth Anything V2 深度图（复刻动作不留人脸）"],
        1400,
        916,
      ],
      [
        "faceveil/faceveil-download.jpg?v=5.3",
        ["Multi-platform capture & subtitle erase", "多平台批量拉片与 ProPainter 擦字幕"],
        1400,
        916,
      ],
    ],
  },
  {
    index: "06",
    category: "brand",
    company: ["Guangzhou Het · Site content & outdoor production", "广州赫特 · 独立站内容与外模拍摄"],
    headline: ["Connecting site pages, creator briefs and ad-ready footage.", "连接站点页面、红人创意与广告素材。"],
    role: ["Site content · Creator briefs · Shoot direction · A/B testing", "站点内容 · 红人脚本 · 拍摄指导 · A/B 测试"],
    summary: ["Planned South Africa site content, product-page improvements, creator concepts and outdoor model production so one shoot could serve site, social and paid-media needs simultaneously.", "统筹南非站点内容、详情页优化、红人创意与场外模特拍摄，使一次拍摄同时服务独立站、社媒和广告需求。"],
    bullets: [
      ["Defined page hierarchy, product-story angles and visual-asset requirements.", "梳理页面结构、产品表达与视觉素材需求。"],
      ["Directed camera framing, product actions and multi-channel delivery specifications.", "指导外模镜头、产品展示动作与多渠道素材规格执行。"],
    ],
    metrics: [
      [
        ["≈50%", "≈50%"],
        ["monthly Facebook ad GMV uplift", "Facebook 信息流广告月度 GMV 增量"],
      ],
      [
        ["2.3+", "2.3+"],
        ["ROI sustained for four months", "连续四个月保持 ROI"],
      ],
    ],
  },
  {
    index: "07",
    category: "brand",
    shotLayout: "evidence",
    company: ["Sweetnight × Wuhuang · Co-branded campaign", "甜秘密 Sweetnight × 吾皇 · 联名宣发"],
    headline: ["Translating an IP collaboration into social momentum.", "把联名 IP 转化为社媒传播势能。"],
    role: ["Creative direction · Script · Production supervision · Post-production", "创意方向 · 脚本 · 制作统筹与监制 · 后期"],
    summary: ["Planned co-branded films and social assets for Sweetnight × Wuhuang, balancing brand visibility, IP character and the viewing rhythm required by each platform.", "策划甜秘密 Sweetnight 与吾皇联名影片及社媒素材，在品牌露出、IP 气质和各平台观看节奏之间取得平衡。"],
    bullets: [
      ["Set the creative direction for campaign shorts and multi-platform social edits.", "制定联名短片与社媒剪辑的创意方向。"],
      ["Controlled scripts, external crew supervision, pacing and visual delivery.", "把控脚本、外部制作沟通监制、后期节奏与画面交付。"],
    ],
    metrics: [
      [
        ["10M-level", "千万级"],
        ["cross-platform social buzz", "全平台话题声量"],
      ],
    ],
    shots: [
      [
        "project-evidence/project-02-film-01.webp",
        ["Social concept", "社媒创意"],
        1800,
        1016,
      ],
      [
        "project-evidence/project-02-film-02.webp",
        ["Campaign key visual", "联名主视觉"],
        1800,
        1013,
      ],
      [
        "project-evidence/project-02-proof-01.webp",
        ["Production frame 01", "制作画面 01"],
        1800,
        1012,
      ],
      [
        "project-evidence/project-02-proof-02.webp",
        ["Production frame 02", "制作画面 02"],
        1800,
        1012,
      ],
    ],
  },
  {
    index: "08",
    category: "brand",
    shotLayout: "stack",
    company: ["Youmei · Bremod · Brand account 0-to-1 launch", "优美科技 Bremod · 品牌账号从 0 到 1"],
    headline: ["Turning product use into a participatory launch.", "把产品使用转化为用户参与。"],
    role: ["Campaign strategy · Script · Shooting · Editing", "活动策略 · 脚本 · 拍摄 · 剪辑"],
    summary: ["Built the official content account from zero around Bremod's hair-colour line, using a user-participation campaign and continuous short-form video to complete the cold start.", "围绕 Bremod 染发剂产品线从 0 搭建官方内容账号，通过用户参与型活动与持续短视频内容完成账号冷启动。"],
    bullets: [
      ["Designed the campaign concept and user participation mechanism.", "策划活动主题与用户参与机制。"],
      ["Led scripting, shooting, editing and publishing asset support.", "负责脚本、拍摄、剪辑与发布素材支持。"],
    ],
    metrics: [
      [
        ["1,378%", "1,378%"],
        ["net follower growth in 7 days", "7 日内净增粉丝"],
      ],
      [
        ["70K+", "70K+"],
        ["net new followers in one month", "一个月净增粉丝"],
      ],
    ],
    shots: [
      [
        "project-evidence/project-01-growth.webp",
        ["Campaign publishing record", "活动发布记录"],
        1800,
        780,
      ],
      [
        "project-evidence/project-01-result.webp",
        ["7-day growth result", "7 日增长结果"],
        1099,
        221,
      ],
    ],
  },
];

export const websites = [
  {
    title: ["Jewelry", "首饰"],
    tag: ["Client Commission", "独立站定制私单"],
    headline: ["A place for small details.", "为细节留出位置。"],
    summary: ["Visual and content design for an accessories storefront—covering brand storytelling, product education hierarchy, warm palette rhythm and customer-help clarity.", "围绕首饰与配件独立站打造的视觉与内容体系，覆盖品牌故事叙事、产品教育层级、温暖色彩秩序与帮助中心结构。"],
    shots: [
      [
        "site-cases/jewelry-about.webp",
        ["About", "品牌故事"],
        1800,
        1928,
      ],
      [
        "site-cases/jewelry-shop.webp",
        ["Shop", "商城"],
        1800,
        6520,
      ],
      [
        "site-cases/jewelry-help.webp",
        ["Help center", "帮助中心"],
        1800,
        3120,
      ],
    ],
  },
  {
    title: ["Footwear", "球鞋"],
    tag: ["Client Commission", "独立站定制私单"],
    headline: ["Curating a shelf with a point of view.", "用自己的观点，策划一整面鞋墙。"],
    summary: ["Storefront design for a curated footwear site—building bold display typography, homepage pacing, collection grids and responsive browsing rhythm.", "围绕精选球鞋独立站打造的页面体系，建立强表现力标题排版、首页浏览节奏、集合页栅格与响应体验。"],
    shots: [
      [
        "site-cases/footwear-home.webp",
        ["Homepage", "首页"],
        1800,
        3273,
      ],
      [
        "site-cases/footwear-about.webp",
        ["About", "品牌故事"],
        1800,
        1886,
      ],
      [
        "site-cases/footwear-shop.webp",
        ["Shop", "商城"],
        1800,
        2858,
      ],
    ],
  },
  {
    title: ["Workspace", "桌搭"],
    tag: ["Client Commission", "独立站定制私单"],
    headline: ["A system that leaves room to arrange.", "一个为自由组合留出空间的系统。"],
    summary: ["Restrained commerce experience for modular desk objects—connecting editorial storytelling with an interactive product configurator across desktop and mobile.", "为模块化桌面物件设计的克制商业界面，将编辑式品牌叙事与产品配置交互串联到桌面端和移动端。"],
    shots: [
      [
        "site-cases/workspace-home-desktop.webp",
        ["Desktop homepage", "桌面首页"],
        1440,
        1000,
      ],
      [
        "site-cases/workspace-configurator-desktop.webp",
        ["Product configurator", "产品配置器"],
        1440,
        1000,
      ],
      [
        "site-cases/workspace-story-desktop.webp",
        ["Brand story", "品牌故事"],
        1440,
        1000,
      ],
      [
        "site-cases/workspace-home-mobile.webp",
        ["Mobile homepage", "移动端首页"],
        390,
        844,
      ],
    ],
  },
];

export const experience = [
  {
    date: ["2025.10 — now", "2025.10 — 至今"],
    company: ["Winsheng Technology", "赢盛科技"],
    role: ["Content Lead / Visual Planner (4-Person Team · AI Content & Tooling)", "内容负责人 / 视觉策划（带 4 人内容团队 · AI 内容与工具落地）"],
    scope: ["4-person team · 2 brands (TikTok/IG/FB/YouTube/DTC/Meta Ads) · million-CNY ad spend · $50K+/mo AI ads", "带 4 人内容团队 · 2 品牌全渠道（TikTok / IG / FB / YouTube / 独立站 / Meta 广告）· 百万级 CNY 消耗 · AI 月消耗 $50K+"],
    detail: ["Leads a 4-person content team delivering full-channel creative for two overseas wig brands across TikTok, Instagram, Facebook, YouTube, independent sites, and Meta paid media at a million-CNY ad spend scale. Built work-order automation, testing SOPs, and internal AI tools (Influencer Radar, Shopify Ops Radar, Prompt Dock, FaceVeil Studio); scaled AI ads from 0 to $50K+ USD/month with winning-hit count matching human creators, achieving 3.10% total CTR, 3.22% creator CTR, 500%+ influencer GMV growth, 2.0+ ROI, +155% monthly AI output, and 5.04% CTR / 3.46 ROAS peak AI samples.", "带领 4 人内容团队负责 2 个海外假发品牌全渠道内容交付（TikTok / IG / FB / YouTube / 独立站 / Meta 广告物料），承接百万级 CNY 广告消耗体量。主导团队从年初 0 AI 广告起步推进至单月 $50K+ USD AI 广告消耗、爆款数量持平真人红人线，并结合 AI 编程自建红人情报雷达、Shopify 经营预警台与复刻双工具；达成总 CTR 3.10%、红人视频 CTR 3.22%、红人 GMV 增长 500%+、ROI 稳定 2.0+，AI 月产能提升 155%，样本最高 CTR 5.04% / ROAS 3.46。"],
  },
  {
    date: ["2025.05 — 2025.09", "2025.05 — 2025.09"],
    company: ["Guangzhou Het Information Technology", "广州赫特信息科技"],
    role: ["Content Planner", "内容策划"],
    scope: ["Independent site content · product pages · outdoor model shooting · A/B testing", "独立站内容 · 产品详情页 · 外模拍摄 · A/B 测试"],
    detail: ["Planned wig independent-site, social and advertising content from product main videos to TikTok, Instagram and Facebook assets. Wrote influencer scripts, supported South Africa site design and PDP optimisation, and directed outdoor model shoots—driving ≈50% monthly Facebook ad GMV uplift with ROI sustained at 2.3+ for four consecutive months.", "负责假发独立站、社媒与广告内容策划，覆盖产品主图视频、TikTok、Instagram、Facebook、红人脚本及新品视觉。参与南非站点与产品详情页优化并指导外模户外拍摄，推动 Facebook 信息流广告月度 GMV 增量约 50%，连续 4 个月保持 ROI 2.3+。"],
  },
  {
    date: ["2023.09 — 2025.04", "2023.09 — 2025.04"],
    company: ["GMEELAN Biotechnology", "肌蜜生物科技 · GMEELAN"],
    role: ["Brand Content Video Producer", "品牌内容编导"],
    scope: ["SEA beauty brand · video VI standards · TikTok & IG · feed ads · video SOPs", "东南亚出海美妆 · 视频 VI 规范 · TikTok / IG · 信息流广告 · 视频 SOP"],
    detail: ["Owned video VI standards and content production for GMEELAN across Southeast Asia TikTok and Instagram, covering hero product PDP visual upgrades, paid feed ads and influencer collaborations. Took projects end-to-end from scripting and shooting to post-production while building repeatable video SOPs for the team.", "负责东南亚出海美妆品牌 GMEELAN 的视频 VI 使用规范与内容生产，统筹主打款主图视觉升级、TikTok / IG 社媒视频、信息流买量与红人合作内容。独立推进脚本、拍摄、剪辑与交付，并沉淀可复用的团队视频 SOP。"],
  },
  {
    date: ["2021.10 — 2023.09", "2021.10 — 2023.09"],
    company: ["Sweetnight Innovation Technology", "甜秘密创新科技 · Sweetnight"],
    role: ["Brand Video Team Lead", "品牌部视频摄像组长"],
    scope: ["Brand commercials · IP co-branding · offline events · external crew supervision", "品牌主宣片 · IP 联名宣发 · 线下活动与展会 · 乙方片场监制"],
    detail: ["Led the brand video team producing commercials, social campaigns, PDP hero videos, paid feed creatives, offline events and exhibition coverage. Supervised external production crews and quality control, including the Sweetnight × Wuhuang co-branded campaign reaching 10M-level cross-platform buzz.", "担任品牌部视频摄像组长，统筹品牌主宣片、社媒内容、主图视频、信息流素材、线下活动与展会影像，并负责外部制作公司片场监督与内容把控；主导甜秘密 × 吾皇等联名及线下活动策划执行，达成千万级全平台话题声量。"],
  },
  {
    date: ["2020.03 — 2021.10", "2020.03 — 2021.10"],
    company: ["Youmei Technology · Bremod", "优美科技 · Bremod"],
    role: ["Video & Social Media Operator / Cross-border Video Producer", "视频社媒运营 / 跨境电商视频编导"],
    scope: ["Amazon · Lazada · Shopee · full-cycle product video · 0-to-1 social launch", "Amazon · Lazada · Shopee · 全流程产品视频 · 官方账号 0-1 冷启动"],
    detail: ["Owned full-cycle video production (concept, scripting, shooting, editing) for cosmetics and hair-colour lines across Amazon, Lazada and Shopee. Built the official brand Facebook account from 0 to 1 through participatory video campaigns, achieving 1,378% 7-day follower growth and 70K+ net new followers in one month.", "负责美妆与染发剂品类的 Amazon、Lazada、Shopee 产品视频全流程制作（策划、脚本、拍摄、后期），覆盖主图视频、宣传片、达人视频与信息流；主导官方社媒账号 0 到 1 冷启动，达成 7 日净增 1,378%、单月净增粉丝 7W+。"],
  },
];
