export const projects = [
  {
    index: "01",
    category: "brand",
    company: ["Winsheng Technology · Content & AI growth system", "赢盛科技 · 内容增长与 AI 生产体系"],
    headline: ["Making content recordable, testable and scalable with AI.", "把品牌内容、投放测试与 AI 生产做成系统。"],
    role: ["Content Lead · AI production workflow · Creative testing · Team coordination", "独立站内容负责 · AI 生产工作流 · 素材测试体系 · 跨团队协同"],
    summary: ["Led content strategy, visual standards and AI-assisted production across two overseas wig independent sites—connecting paid media, social, influencer seeding and storefront assets into one measurable operating loop.", "负责两个海外假发独立站的广告、社媒、红人、AI 与站内内容统筹，把零散的单次素材交付升级为跨渠道、可追踪的内容增长系统。"],
    bullets: [
      ["Built structured video hook tests, creative asset libraries and Facebook paid-media workflows across two DTC sites.", "搭建视频结构测试、创意库与 Facebook 投放素材流转链路，持续迭代高转化结构。"],
      ["Rolled out AI visual & video production SOPs plus work-order automation, lifting monthly AI creative output by 155% while hitting 5.04% peak CTR and 3.46 ROAS on AI ad samples.", "在团队内落地 AI 图生视频生产方法、工单自动化与审核标准，推动 AI 素材月产能提升 155%，AI 投放样本最高达成 CTR 5.04% / ROAS 3.46。"],
    ],
    metrics: [
      [
        ["3.10%", "3.10%"],
        ["total CTR peak (3.22% creator track)", "总 CTR 峰值（红人线 3.22%）"],
      ],
      [
        ["500%+", "500%+"],
        ["influencer-video GMV growth", "红人视频 GMV 增长"],
      ],
      [
        ["5.04% · 3.46", "5.04% · 3.46"],
        ["AI ad sample peak CTR / ROAS", "AI 广告样本峰值 CTR / ROAS"],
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
    company: ["Prompt Dock · Self-built macOS AI workflow tool", "Prompt Dock · 自建 macOS AI 提示词工具"],
    headline: ["Compressing a long AI workflow into one gesture.", "把冗长的 AI 工作流压缩成一个手势。"],
    role: ["Product strategy · Material Design 3 UX · Multi-panel workflow · SwiftUI build", "产品策略 · Material Design 3 交互设计 · 多面板工作流 · AI 辅助原生开发"],
    summary: ["Designed and built a local-first macOS prompt launcher for frequent work across text, image and video AI models—crafted with Google Material Design 3 Expressive depth, gradients and glass elevation across five coordinated panels: library editor, work presets, floating HUD, radial gesture dial, and screen-edge shelf.", "为高频切换文本、图像与视频 AI 工具的日常场景，自建本地优先 macOS 提示词效率工具，并按 Google Material Design 3 Expressive 规范重构全部 5 大核心面板（资料库编辑器、工作预设、悬浮面板、手势转盘与屏幕边缘栏），兼顾原生光影层次与单手势极速调用。"],
    bullets: [
      ["Built three speed tiers for prompt recall: an always-on-top search panel, a hold-and-flick radial gesture dial, and an auto-hiding screen-edge shelf.", "打造三档调用速度：始终置顶悬浮搜索面板、单键按住滑选的手势转盘、以及触碰屏幕边缘自动滑出的快捷栏。"],
      ["Separated full prompt editing from daily quick surfaces via scene-based work presets, model compatibility badges, and local JSON snapshot backups.", "后台资料库与前台工作预设解耦：支持长 Prompt 结构化编辑、多模型标识与本地快照备份，一键切换不同业务阶段。"],
    ],
    metrics: [
      [
        ["5 Panels", "5 大协同面板"],
        ["HUD · radial dial · edge shelf · console", "悬浮面板 · 手势转盘 · 边缘栏 · 管理台"],
      ],
      [
        ["Material 3", "Material 3"],
        ["SwiftUI · local-first · bilingual", "SwiftUI 原生 · 本地优先 · 中英双语"],
      ],
    ],
    shots: [
      [
        "prompt-dock/live-editor.jpg",
        ["Prompt library & editor", "Prompt 资料库与编辑器"],
        1500,
        932,
      ],
      [
        "prompt-dock/live-presets.jpg",
        ["Work presets & surface mapping", "工作预设与多面板配置"],
        1500,
        932,
      ],
      [
        "prompt-dock/live-panel.jpg",
        ["Floating panel", "悬浮面板"],
        900,
        1316,
      ],
      [
        "prompt-dock/live-radial.jpg",
        ["Radial gesture menu", "手势转盘"],
        1400,
        984,
      ],
      [
        "prompt-dock/live-edge.jpg",
        ["Screen edge shelf", "屏幕边缘快捷栏"],
        1400,
        934,
      ],
    ],
  },
  {
    index: "05",
    category: "ai-tools",
    title: ["FaceVeil Studio · Local Video Privacy & Depth Workflow", "FaceVeil Studio · 视频人脸柔化、深度图与字幕擦除工作台"],
    company: ["FaceVeil Studio · Self-built AI video replication desktop tool", "FaceVeil Studio · 自建本地视频复刻工作台"],
    headline: ["Preparing reference footage for AI video replication—locally, in batch, with zero cloud upload.", "本地批量完成人脸柔化、深度图生成与字幕擦除，为 AI 视频复刻提速。"],
    role: ["Workflow architecture · Material Design 3 desktop UI · Python / PySide6 · Local AI pipeline", "复刻工作流设计 · Material Design 3 桌面端 · Python / PySide6 · 本地 AI 管线"],
    summary: ["Built a local-first PySide6 desktop studio for batch video-replication prep—redesigned to tactile Material Design 3 Expressive standards, unifying hair-safe face softening, real Depth Anything V2 depth-map video rendering, ProPainter subtitle erasure, and social media video capture inside one studio workspace.", "针对跨境视频复刻流程中“人脸去敏、提深度图、擦原字幕需要频繁切换工具”的痛点，整合本地 AI 推理管线并按 Google Material Design 3 Expressive 规范重构桌面工作台，一站式完成批量视频预处理。"],
    bullets: [
      ["Integrated hair-safe face anonymization (MediaPipe + hair segmentation) with interactive multi-region canvas masks, preserving hairline and hair texture while softening faces.", "集成人脸追踪与发丝分割保护管线，支持画布交互式多区域拖拽框选，在柔化面部的同时完整保留发际线与头发质感。"],
      ["Unified Depth Anything V2 depth-map rendering, ProPainter natural subtitle erasure and social video acquisition with local CUDA / DirectML / CPU batch execution.", "在同一工作台内打通 Depth Anything V2 深度图视频、ProPainter 字幕无痕擦除及社媒原片拉取，支持本地离线批量队列处理。"],
    ],
    metrics: [
      [
        ["4-in-1", "四合一工作台"],
        ["face · depth · erase · capture", "人脸柔化 · 深度图 · 擦字幕 · 素材拉取"],
      ],
      [
        ["Material 3", "Material 3"],
        ["PySide6 · local AI · batch queue", "PySide6 桌面端 · 本地离线批处理"],
      ],
    ],
    shots: [
      [
        "faceveil/faceveil-face.jpg",
        ["Face softening & region masks", "人脸柔化与多区域框选"],
        1400,
        916,
      ],
      [
        "faceveil/faceveil-depth.jpg",
        ["Depth Anything V2 depth video", "Depth Anything V2 深度图视频"],
        1400,
        916,
      ],
      [
        "faceveil/faceveil-download.jpg",
        ["Social capture & ProPainter erase", "社媒原片下载与 ProPainter 擦字幕"],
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
    tag: ["Website Case", "网站案例"],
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
    tag: ["Website Case", "网站案例"],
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
    tag: ["Website Case", "网站案例"],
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
    role: ["Visual Planner / Independent Site Content Lead (AI Workflows & Tooling)", "视觉策划 / 独立站内容负责人（AI 内容与工具落地）"],
    scope: ["Two wig brand sites · paid media · social & influencers · AI production · internal tools", "两个海外假发品牌独立站 · 投放 · 社媒与红人 · AI 内容生产 · 内部工具落地"],
    detail: ["Leads content strategy, visual standards and AI-assisted production across two wig brand sites, paid ads, social channels and influencer seeding. Established work-order automation, testing SOPs and internal AI-built tools (Influencer Intelligence Radar & Shopify Ops Radar). Achieved 3.10% total CTR, 3.22% influencer-video CTR, 500%+ influencer GMV growth, 2.0+ stabilised ROI, +155% monthly AI creative output, and 5.04% CTR / 3.46 ROAS on peak AI ad samples.", "负责两个假发品牌独立站、信息流广告、社媒与红人体系的内容策略及视觉交付。搭建工单自动化、素材测试 SOP 与 AI 生产流，并结合 AI 编程自建红人情报雷达与 Shopify 经营预警台落地给团队日常使用；达成总 CTR 3.10%、红人视频 CTR 3.22%、红人 GMV 增长 500%+、ROI 稳定 2.0+，AI 月产能提升 155%，AI 投放样本最高 CTR 5.04% / ROAS 3.46。"],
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
