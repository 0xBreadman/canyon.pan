CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY,
  author TEXT NOT NULL,
  content TEXT NOT NULL,
  tag TEXT NOT NULL DEFAULT 'hi',
  tint TEXT NOT NULL DEFAULT 'cream',
  website TEXT,
  ip_hash TEXT NOT NULL,
  pinned INTEGER NOT NULL DEFAULT 0,
  hidden INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_messages_feed
  ON messages (hidden, pinned DESC, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_messages_rate
  ON messages (ip_hash, created_at DESC);

CREATE TABLE IF NOT EXISTS site_stats (
  key TEXT PRIMARY KEY,
  value INTEGER NOT NULL DEFAULT 0
);

INSERT OR IGNORE INTO site_stats (key, value) VALUES ('visits', 1);

CREATE TABLE IF NOT EXISTS chat_messages (
  id TEXT PRIMARY KEY,
  day_key TEXT NOT NULL,
  nick TEXT NOT NULL,
  avatar TEXT NOT NULL DEFAULT '🍞',
  content TEXT NOT NULL,
  ip_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_chat_day
  ON chat_messages (day_key, created_at ASC);

CREATE INDEX IF NOT EXISTS idx_chat_rate
  ON chat_messages (ip_hash, created_at DESC);

INSERT OR IGNORE INTO messages (id, author, content, tag, tint, pinned, hidden, ip_hash, created_at)
VALUES (
  'welcome-canyon-001',
  'Canyon Pan',
  '欢迎来串门！不管你是路过的朋友，还是想聊品牌内容、AI 工作流与企业内部工具落地，都可以随手贴张便签。',
  'hi',
  'cream',
  1,
  0,
  'seed',
  '2026-12-26T00:00:00.000Z'
);
