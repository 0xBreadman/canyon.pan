CREATE TABLE IF NOT EXISTS short_links (
  slug TEXT PRIMARY KEY,
  target_url TEXT NOT NULL,
  label TEXT NOT NULL DEFAULT '',
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE TABLE IF NOT EXISTS link_clicks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'direct',
  country TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL DEFAULT '',
  device TEXT NOT NULL DEFAULT '',
  referer_host TEXT NOT NULL DEFAULT '',
  is_bot INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_link_clicks_slug_created
  ON link_clicks (slug, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_link_clicks_created
  ON link_clicks (created_at DESC);

INSERT OR IGNORE INTO short_links (slug, target_url, label) VALUES
  ('cv', 'https://canyonpan.com/assets/resume/Canyon-Pan-CV.pdf', '简历 PDF'),
  ('feishu', 'https://ocnl33werhxq.feishu.cn/wiki/GxyDwFQociugZnkuvFMcCeRlnse', '飞书文档简历'),
  ('site', 'https://canyonpan.com/', '个人网站主页'),
  ('github', 'https://github.com/0xBreadman', 'GitHub 主页'),
  ('linkedin', 'https://www.linkedin.com/in/%E8%B0%95-%E6%BD%98-9457b4424/', 'LinkedIn 主页');
