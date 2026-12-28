const AUTH_COOKIE = 'go_stats_auth';
const DEFAULT_HOME = 'https://canyonpan.com/';
const RESERVED_SLUGS = new Set(['stats', 'api', 'health', 'robots.txt', 'favicon.ico', 'logout']);

const SECURITY_HEADERS = {
  'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
};

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function sha256Bytes(value) {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)));
}

async function sha256Hex(value) {
  const bytes = await sha256Bytes(value);
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const [ha, hb] = await Promise.all([sha256Bytes(a), sha256Bytes(b)]);
  return crypto.subtle.timingSafeEqual(ha, hb);
}

function getCookie(request, name) {
  const raw = request.headers.get('Cookie') || '';
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    if (part.slice(0, idx).trim() === name) return part.slice(idx + 1).trim();
  }
  return '';
}

async function expectedCookieToken(secret) {
  return sha256Hex(`canyon-go-stats::${secret}`);
}

async function isAuthorized(request, env) {
  const secret = env.STATS_TOKEN;
  if (!secret) return false;
  const authHeader = request.headers.get('Authorization') || '';
  if (authHeader.startsWith('Bearer ')) {
    if (await timingSafeEqual(authHeader.slice(7).trim(), secret)) return true;
  }
  const cookieVal = getCookie(request, AUTH_COOKIE);
  if (cookieVal) {
    const expected = await expectedCookieToken(secret);
    if (await timingSafeEqual(cookieVal, expected)) return true;
  }
  return false;
}

function sanitizeSlug(raw) {
  return String(raw || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
}

function sanitizeSource(raw) {
  const cleaned = String(raw || '').trim().replace(/[^\w\u4e00-\u9fa5.-]/g, '').slice(0, 48);
  return cleaned || 'direct';
}

function isSafeHttpUrl(raw) {
  try {
    const u = new URL(raw);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

function parseUserAgent(ua) {
  const s = ua || '';
  const isBot = /bot|crawler|spider|preview|whatsapp|telegram|slackbot|discordbot|facebookexternalhit|linkedinbot|twitterbot|lark|feishu-url|curl|wget|python-requests|headless|lighthouse|pingdom|uptimerobot/i.test(s) ? 1 : 0;
  let device = 'Desktop';
  if (isBot) device = 'Bot/Preview';
  else if (/MicroMessenger/i.test(s)) device = 'WeChat';
  else if (/Lark|Feishu/i.test(s)) device = 'Feishu';
  else if (/iPhone|iPad|iOS/i.test(s)) device = 'iOS';
  else if (/Android/i.test(s)) device = 'Android';
  else if (/Macintosh|Mac OS/i.test(s)) device = 'macOS';
  else if (/Windows/i.test(s)) device = 'Windows';
  return { device, isBot };
}

function parseRefererHost(raw) {
  if (!raw) return '';
  try {
    return new URL(raw).hostname.slice(0, 80);
  } catch {
    return '';
  }
}

function formatBeijingTime(iso) {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return iso || '';
  const d = new Date(t + 8 * 3600_000);
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mi = String(d.getUTCMinutes()).padStart(2, '0');
  return `${mm}-${dd} ${hh}:${mi}`;
}

function getBeijingTodayStartUtcIso() {
  const now = new Date(Date.now() + 8 * 3600_000);
  const startUtcMs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - 8 * 3600_000;
  return new Date(startUtcMs).toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function htmlResponse(html, { status = 200, extraHeaders = {} } = {}) {
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Content-Security-Policy': "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'self'",
      ...SECURITY_HEADERS,
      ...extraHeaders,
    },
  });
}

function renderLoginPage(errorMsg = '') {
  return htmlResponse(`<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <title>go.canyonpan.com · 数据看板</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif; background: #f8f7f4; color: #191918; min-height: 100vh; display: grid; place-items: center; padding: 20px; }
    .card { width: 100%; max-width: 380px; background: #fff; border: 1px solid #e6e4de; border-radius: 20px; padding: 28px; box-shadow: 0 18px 40px -24px rgba(0,0,0,.16); }
    h1 { font-size: 19px; font-weight: 650; margin-bottom: 6px; }
    p { font-size: 13px; color: #66645e; margin-bottom: 18px; line-height: 1.5; }
    input { width: 100%; padding: 11px 14px; border: 1px solid #d9d6ce; border-radius: 11px; font-size: 14px; outline: none; margin-bottom: 12px; }
    input:focus { border-color: #191918; }
    button { width: 100%; padding: 11px 16px; border: 0; border-radius: 11px; background: #191918; color: #fff; font-size: 14px; font-weight: 600; cursor: pointer; }
    button:hover { opacity: .9; }
    .err { color: #c62828; font-size: 12.5px; margin-bottom: 12px; }
  </style>
</head>
<body>
  <form class="card" method="POST" action="/stats">
    <h1>go.canyonpan.com</h1>
    <p>输入私密访问口令查看短链点击统计与管理链接。</p>
    ${errorMsg ? `<div class="err">${escapeHtml(errorMsg)}</div>` : ''}
    <input type="password" name="token" placeholder="访问口令" autocomplete="current-password" required autofocus>
    <button type="submit">进入数据看板</button>
  </form>
</body>
</html>`, { status: errorMsg ? 401 : 200 });
}

async function renderStatsDashboard(env, showBots = false, notice = '') {
  const botClause = showBots ? '' : 'WHERE is_bot = 0';
  const todayStart = getBeijingTodayStartUtcIso();

  const [linksRes, totalsRes, todayRes, bySlugRes, bySourceRes, recentRes] = await Promise.all([
    env.DB.prepare('SELECT slug, target_url, label, active, updated_at FROM short_links ORDER BY created_at ASC').all(),
    env.DB.prepare(`SELECT COUNT(*) AS cnt FROM link_clicks ${botClause}`).first(),
    env.DB.prepare(`SELECT COUNT(*) AS cnt FROM link_clicks WHERE created_at >= ? ${showBots ? '' : 'AND is_bot = 0'}`).bind(todayStart).first(),
    env.DB.prepare(`SELECT slug, COUNT(*) AS cnt, MAX(created_at) AS last_at FROM link_clicks ${botClause} GROUP BY slug`).all(),
    env.DB.prepare(`SELECT source, COUNT(*) AS cnt, MAX(created_at) AS last_at FROM link_clicks ${botClause} GROUP BY source ORDER BY cnt DESC LIMIT 20`).all(),
    env.DB.prepare(`SELECT slug, source, country, city, device, referer_host, is_bot, created_at FROM link_clicks ${botClause} ORDER BY id DESC LIMIT 50`).all(),
  ]);

  const slugMap = new Map((bySlugRes.results || []).map((r) => [r.slug, r]));
  const links = linksRes.results || [];
  const sources = bySourceRes.results || [];
  const recent = recentRes.results || [];

  const linkRows = links.map((l) => {
    const stat = slugMap.get(l.slug) || { cnt: 0, last_at: '' };
    const fullUrl = `https://go.canyonpan.com/${l.slug}`;
    return `<tr>
      <td><strong>/${escapeHtml(l.slug)}</strong><div class="sub">${escapeHtml(l.label || '')}</div></td>
      <td class="mono"><a href="${escapeHtml(l.target_url)}" target="_blank" rel="noopener">${escapeHtml(l.target_url.length > 48 ? l.target_url.slice(0, 48) + '...' : l.target_url)}</a></td>
      <td class="num"><strong>${stat.cnt}</strong></td>
      <td class="sub">${stat.last_at ? escapeHtml(formatBeijingTime(stat.last_at)) : '—'}</td>
      <td><button type="button" class="copy-btn" data-copy="${escapeHtml(fullUrl)}">复制</button></td>
    </tr>`;
  }).join('');

  const sourceChips = sources.length
    ? sources.map((s) => `<span class="chip"><strong>${escapeHtml(s.source)}</strong><em>${s.cnt}</em></span>`).join('')
    : '<span class="sub">暂无点击记录</span>';

  const recentRows = recent.length
    ? recent.map((r) => {
        const loc = [r.city, r.country].filter(Boolean).join(', ') || '—';
        return `<tr>
          <td class="mono">${escapeHtml(formatBeijingTime(r.created_at))}</td>
          <td><strong>/${escapeHtml(r.slug)}</strong></td>
          <td><span class="tag">${escapeHtml(r.source)}</span></td>
          <td>${escapeHtml(loc)}</td>
          <td>${escapeHtml(r.device || '—')}${r.is_bot ? ' <span class="bot-tag">BOT</span>' : ''}</td>
          <td class="sub">${escapeHtml(r.referer_host || '—')}</td>
        </tr>`;
      }).join('')
    : '<tr><td colspan="6" class="sub" style="text-align:center;padding:24px;">还没有点击记录，发一条短链出去试试吧</td></tr>';

  const slugOptions = links.map((l) => `<option value="${escapeHtml(l.slug)}">/${escapeHtml(l.slug)} (${escapeHtml(l.label)})</option>`).join('');

  return htmlResponse(`<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <title>go.canyonpan.com · 短链看板</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif; background: #f7f6f2; color: #191918; line-height: 1.5; padding: 24px 16px 64px; }
    .wrap { max-width: 960px; margin: 0 auto; display: grid; gap: 18px; }
    header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
    header h1 { font-size: 22px; font-weight: 700; letter-spacing: -.02em; }
    .head-actions { display: flex; gap: 8px; align-items: center; font-size: 13px; }
    .pill-link { padding: 6px 12px; border-radius: 99px; border: 1px solid #dfddd6; background: #fff; color: #191918; text-decoration: none; font-weight: 500; }
    .pill-link:hover { border-color: #191918; }
    .notice { padding: 10px 14px; border-radius: 12px; background: #eaf7ef; color: #1d6b3c; border: 1px solid #c3e6cf; font-size: 13px; }
    .kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; }
    .kpi { background: #fff; border: 1px solid #e6e4de; border-radius: 16px; padding: 16px 18px; }
    .kpi span { font-size: 12px; color: #6c6a64; }
    .kpi strong { display: block; font-size: 28px; font-weight: 700; margin-top: 2px; font-variant-numeric: tabular-nums; }
    .card { background: #fff; border: 1px solid #e6e4de; border-radius: 18px; padding: 20px; display: grid; gap: 14px; overflow-x: auto; }
    .card h2 { font-size: 15.5px; font-weight: 660; }
    table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
    th, td { text-align: left; padding: 9px 10px; border-bottom: 1px solid #f0eee8; vertical-align: middle; }
    th { font-size: 12px; color: #75726b; font-weight: 600; }
    td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12.5px; }
    .sub { font-size: 12px; color: #78756e; }
    a { color: #0b57d0; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .copy-btn { padding: 4px 10px; border-radius: 8px; border: 1px solid #dfddd6; background: #faf9f6; font-size: 12px; font-weight: 600; cursor: pointer; }
    .copy-btn:hover { background: #191918; color: #fff; border-color: #191918; }
    .builder { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .builder select, .builder input, .add-form input { padding: 8px 11px; border: 1px solid #dad7cf; border-radius: 10px; font-size: 13px; background: #fff; }
    .builder button, .add-form button { padding: 8px 14px; border: 0; border-radius: 10px; background: #191918; color: #fff; font-size: 13px; font-weight: 600; cursor: pointer; }
    .preview-url { flex: 1 1 260px; padding: 8px 12px; border-radius: 10px; background: #f4f3ee; font-family: ui-monospace, Menlo, monospace; font-size: 12.5px; word-break: break-all; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; }
    .chip { display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px; border-radius: 99px; background: #f4f3ee; font-size: 12.5px; }
    .chip em { font-style: normal; font-weight: 700; color: #0b57d0; }
    .tag { display: inline-block; padding: 2px 8px; border-radius: 99px; background: #eef4ff; color: #0b57d0; font-size: 12px; font-weight: 600; }
    .bot-tag { display: inline-block; padding: 1px 5px; border-radius: 5px; background: #f3e5f5; color: #6a1b9a; font-size: 10.5px; font-weight: 700; }
    .add-form { display: grid; grid-template-columns: 120px 1fr 140px auto; gap: 8px; }
    @media (max-width: 720px) { .add-form { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div>
        <h1>go.canyonpan.com</h1>
        <p class="sub">个人专属短链与访问来源看板（北京时间 UTC+8）</p>
      </div>
      <div class="head-actions">
        <a class="pill-link" href="${showBots ? '/stats' : '/stats?bots=1'}">${showBots ? '隐藏机器人预览' : '显示含机器人'}</a>
        <a class="pill-link" href="https://canyonpan.com/" target="_blank">主站</a>
        <a class="pill-link" href="/logout">退出</a>
      </div>
    </header>
    ${notice ? `<div class="notice">${escapeHtml(notice)}</div>` : ''}
    <section class="kpis">
      <div class="kpi"><span>${showBots ? '总点击（含预览爬虫）' : '真实人工总点击'}</span><strong>${totalsRes?.cnt ?? 0}</strong></div>
      <div class="kpi"><span>今日点击（北京时间）</span><strong>${todayRes?.cnt ?? 0}</strong></div>
      <div class="kpi"><span>短链总数</span><strong>${links.length}</strong></div>
    </section>

    <section class="card">
      <h2>一键生成带渠道标记的短链</h2>
      <div class="builder">
        <select id="b-slug">${slugOptions}</select>
        <input id="b-from" type="text" placeholder="可选渠道，如 boss / maimai / 某公司" style="width:230px;">
        <div class="preview-url" id="b-out">https://go.canyonpan.com/cv</div>
        <button type="button" id="b-copy">复制链接</button>
      </div>
    </section>

    <section class="card">
      <h2>已有短链</h2>
      <table>
        <thead><tr><th>短链</th><th>目标地址</th><th class="num">点击</th><th>最近访问</th><th>操作</th></tr></thead>
        <tbody>${linkRows}</tbody>
      </table>
      <form class="add-form" method="POST" action="/stats/links">
        <input name="slug" placeholder="短码如 reel" required pattern="[a-zA-Z0-9_-]{1,40}">
        <input name="target_url" type="url" placeholder="目标网址 https://..." required>
        <input name="label" placeholder="备注名称">
        <button type="submit">新增 / 更新</button>
      </form>
    </section>

    <section class="card">
      <h2>来源渠道统计（?from=）</h2>
      <div class="chips">${sourceChips}</div>
    </section>

    <section class="card">
      <h2>最近 50 条访问记录</h2>
      <table>
        <thead><tr><th>北京时间</th><th>短链</th><th>渠道</th><th>地区</th><th>设备</th><th>来源域</th></tr></thead>
        <tbody>${recentRows}</tbody>
      </table>
    </section>
  </div>
  <script>
    const slugEl = document.getElementById('b-slug');
    const fromEl = document.getElementById('b-from');
    const outEl = document.getElementById('b-out');
    const copyBtn = document.getElementById('b-copy');
    function updatePreview() {
      const slug = slugEl.value;
      const from = fromEl.value.trim();
      outEl.textContent = 'https://go.canyonpan.com/' + slug + (from ? '?from=' + encodeURIComponent(from) : '');
    }
    slugEl.addEventListener('change', updatePreview);
    fromEl.addEventListener('input', updatePreview);
    updatePreview();
    async function copyText(text, btn) {
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = '已复制 ✓';
        setTimeout(() => btn.textContent = orig, 1400);
      } catch {}
    }
    copyBtn.addEventListener('click', () => copyText(outEl.textContent, copyBtn));
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.dataset.copy, btn));
    });
  </script>
</body>
</html>`);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';

    if (path === '/robots.txt') {
      return new Response('User-agent: *\nDisallow: /\n', {
        headers: { 'Content-Type': 'text/plain; charset=utf-8', ...SECURITY_HEADERS },
      });
    }

    if (path === '/health') {
      return new Response(JSON.stringify({ ok: true, service: 'canyon-go' }), {
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...SECURITY_HEADERS },
      });
    }

    if (path === '/logout') {
      return new Response(null, {
        status: 302,
        headers: {
          Location: '/stats',
          'Set-Cookie': `${AUTH_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`,
          ...SECURITY_HEADERS,
        },
      });
    }

    if (path === '/stats' || path === '/stats/links') {
      if (!env.STATS_TOKEN) {
        return htmlResponse('<p style="font-family:sans-serif;padding:32px;">STATS_TOKEN 未配置，请先执行 wrangler secret put STATS_TOKEN。</p>', { status: 503 });
      }

      if (path === '/stats' && request.method === 'POST') {
        const form = await request.formData();
        const provided = String(form.get('token') || '').trim();
        if (!(await timingSafeEqual(provided, env.STATS_TOKEN))) {
          return renderLoginPage('口令不对，请重新输入。');
        }
        const cookieToken = await expectedCookieToken(env.STATS_TOKEN);
        return new Response(null, {
          status: 302,
          headers: {
            Location: '/stats',
            'Set-Cookie': `${AUTH_COOKIE}=${cookieToken}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`,
            ...SECURITY_HEADERS,
          },
        });
      }

      if (!(await isAuthorized(request, env))) {
        return renderLoginPage();
      }

      if (path === '/stats/links' && request.method === 'POST') {
        const form = await request.formData();
        const slug = sanitizeSlug(form.get('slug'));
        const targetUrl = String(form.get('target_url') || '').trim();
        const label = String(form.get('label') || '').trim().slice(0, 60);
        if (!slug || RESERVED_SLUGS.has(slug) || !isSafeHttpUrl(targetUrl)) {
          return renderStatsDashboard(env, false, '参数无效：短码仅支持字母/数字/-/_，目标需为合法 http(s) 网址。');
        }
        await env.DB.prepare(
          `INSERT INTO short_links (slug, target_url, label, active, updated_at)
           VALUES (?, ?, ?, 1, strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
           ON CONFLICT(slug) DO UPDATE SET
             target_url = excluded.target_url,
             label = excluded.label,
             active = 1,
             updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')`
        ).bind(slug, targetUrl, label || slug).run();
        return renderStatsDashboard(env, false, `已保存短链：https://go.canyonpan.com/${slug}`);
      }

      const showBots = url.searchParams.get('bots') === '1';
      return renderStatsDashboard(env, showBots);
    }

    if (path === '/') {
      return new Response(null, {
        status: 302,
        headers: { Location: DEFAULT_HOME, 'Cache-Control': 'no-store', ...SECURITY_HEADERS },
      });
    }

    const slug = sanitizeSlug(path.slice(1));
    if (!slug) {
      return new Response(null, {
        status: 302,
        headers: { Location: DEFAULT_HOME, 'Cache-Control': 'no-store', ...SECURITY_HEADERS },
      });
    }

    const row = await env.DB.prepare(
      'SELECT slug, target_url FROM short_links WHERE slug = ? AND active = 1'
    ).bind(slug).first();

    if (!row || !isSafeHttpUrl(row.target_url)) {
      return new Response(null, {
        status: 302,
        headers: { Location: DEFAULT_HOME, 'Cache-Control': 'no-store', ...SECURITY_HEADERS },
      });
    }

    const source = sanitizeSource(url.searchParams.get('from') || url.searchParams.get('ref'));
    const country = String(request.cf?.country || '').slice(0, 8);
    const city = String(request.cf?.city || '').slice(0, 64);
    const { device, isBot } = parseUserAgent(request.headers.get('User-Agent'));
    const refererHost = parseRefererHost(request.headers.get('Referer'));

    if (request.method === 'GET') {
      ctx.waitUntil(
        env.DB.prepare(
          'INSERT INTO link_clicks (slug, source, country, city, device, referer_host, is_bot) VALUES (?, ?, ?, ?, ?, ?, ?)'
        ).bind(row.slug, source, country, city, device, refererHost, isBot).run().catch((err) => {
          console.error('click log failed:', err);
        })
      );
    }

    return new Response(null, {
      status: 302,
      headers: {
        Location: row.target_url,
        'Cache-Control': 'no-store',
        ...SECURITY_HEADERS,
      },
    });
  },
};
