const ALLOWED_TAGS = new Set(['hi', 'collab', 'ai', 'wander']);
const ALLOWED_TINTS = new Set(['cream', 'sage', 'sky', 'peach']);
const ALLOWED_AVATARS = new Set(['🍞', '🐱', '🎬', '✨', '☕', '🎧']);
const MAX_BODY_BYTES = 4096;
const MAX_MESSAGES_RETURNED = 80;
const MAX_CHAT_RETURNED = 120;
const RATE_LIMIT_WINDOW_MINUTES = 10;
const RATE_LIMIT_MAX_POSTS = 3;
const CHAT_RATE_WINDOW_MINUTES = 2;
const CHAT_RATE_MAX_POSTS = 10;
const MEDIA_BASE = 'https://github.com/0xBreadman/canyonpan.com/releases/download/media-v1/';
const PASSCODE_COOKIE = 'cp_access';

function getBeijingDayInfo(now = new Date()) {
  const cstMs = now.getTime() + 8 * 3600_000;
  const cstDate = new Date(cstMs);
  const y = cstDate.getUTCFullYear();
  const m = String(cstDate.getUTCMonth() + 1).padStart(2, '0');
  const d = String(cstDate.getUTCDate()).padStart(2, '0');
  const dayKey = `${y}-${m}-${d}`;
  // Next Beijing midnight in UTC ms
  const nextMidnightUtcMs = Date.UTC(y, cstDate.getUTCMonth(), cstDate.getUTCDate() + 1) - 8 * 3600_000;
  return { dayKey, resetAt: new Date(nextMidnightUtcMs).toISOString() };
}

const SECURITY_HEADERS = {
  'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'Content-Security-Policy':
    "default-src 'self'; img-src 'self' data: blob:; media-src 'self' https://github.com https://objects.githubusercontent.com https://release-assets.githubusercontent.com; connect-src 'self' https://canyonpan.com; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
};

function parseAllowedOrigins(raw) {
  return (raw || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function resolveCorsOrigin(request, env) {
  const origin = request.headers.get('Origin');
  if (!origin) return null;
  const allowed = parseAllowedOrigins(env.ALLOWED_ORIGINS);
  if (allowed.includes(origin)) return origin;
  return null;
}

function corsHeaders(origin) {
  const headers = {
    'Vary': 'Origin',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
  };
  if (origin) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
}

function jsonResponse(data, { status = 200, origin = null } = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Content-Type-Options': 'nosniff',
      ...corsHeaders(origin),
    },
  });
}

function withSecurityHeaders(response) {
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
    headers.set(k, v);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

async function sha256Bytes(value) {
  const encoded = new TextEncoder().encode(value);
  return new Uint8Array(await crypto.subtle.digest('SHA-256', encoded));
}

async function sha256Hex(value) {
  const bytes = await sha256Bytes(value);
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function timingSafeStringEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const [ha, hb] = await Promise.all([sha256Bytes(a), sha256Bytes(b)]);
  return crypto.subtle.timingSafeEqual(ha, hb);
}

async function isAuthorizedAdmin(request, env) {
  const secret = env.ADMIN_TOKEN;
  if (!secret || typeof secret !== 'string') return false;
  const header = request.headers.get('Authorization') || '';
  if (!header.startsWith('Bearer ')) return false;
  const provided = header.slice(7).trim();
  if (!provided) return false;
  return timingSafeStringEqual(provided, secret);
}

function getCookie(request, name) {
  const raw = request.headers.get('Cookie') || '';
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    if (part.slice(0, idx).trim() === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return '';
}

async function expectedPasscodeToken(passcode, salt) {
  return sha256Hex(`cp-gate-v1:${passcode}:${salt || 'canyonpan'}`);
}

async function hasValidPasscodeCookie(request, env) {
  if (!env.SITE_PASSCODE) return true;
  const provided = getCookie(request, PASSCODE_COOKIE);
  if (!provided) return false;
  const expected = await expectedPasscodeToken(env.SITE_PASSCODE, env.IP_SALT);
  return timingSafeStringEqual(provided, expected);
}

function renderPasscodeGate(errorMessage = '') {
  const errHtml = errorMessage ? `<p class="err">${errorMessage}</p>` : '';
  const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<title>Canyon Pan · 访问确认</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{min-height:100dvh;display:grid;place-items:center;padding:24px;background:#F7F6F2;color:#141413;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif}
  form{width:min(100%,380px);background:#fff;border:1px solid rgba(20,20,19,.1);border-radius:20px;padding:30px 26px;box-shadow:0 18px 40px -24px rgba(20,20,19,.22);display:grid;gap:14px}
  h1{font-size:22px;letter-spacing:-.02em}
  p{font-size:13.5px;line-height:1.6;color:#62605b}
  input{height:44px;padding:0 14px;border-radius:12px;border:1px solid rgba(20,20,19,.18);font-size:15px;outline:none}
  input:focus{border-color:#a64b2a}
  button{height:44px;border:0;border-radius:999px;background:#141413;color:#fff;font-size:14px;font-weight:600;cursor:pointer}
  .err{color:#b42318;font-size:12.5px}
</style></head><body>
  <form method="POST" action="/unlock">
    <h1>Canyon Pan / 潘谕</h1>
    <p>个人简历与作品集仅限受邀访问，请输入访问口令继续。</p>
    ${errHtml}
    <input type="password" name="passcode" placeholder="输入访问口令" autocomplete="current-password" required autofocus>
    <button type="submit">进入个人主页</button>
  </form>
</body></html>`;
  return new Response(html, {
    status: errorMessage ? 401 : 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', ...SECURITY_HEADERS },
  });
}

function cleanText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

function normalizeWebsite(value) {
  const raw = cleanText(value, 140);
  if (!raw) return null;
  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

async function readBoundedJson(request) {
  const lengthHeader = Number(request.headers.get('Content-Length') || 0);
  if (lengthHeader > MAX_BODY_BYTES) {
    return { error: 'PAYLOAD_TOO_LARGE', status: 413 };
  }
  const buffer = await request.arrayBuffer();
  if (buffer.byteLength > MAX_BODY_BYTES) {
    return { error: 'PAYLOAD_TOO_LARGE', status: 413 };
  }
  try {
    const text = new TextDecoder().decode(buffer);
    return { data: JSON.parse(text) };
  } catch {
    return { error: 'INVALID_JSON', status: 400 };
  }
}

function isAllowedMediaCaller(request) {
  const fetchSite = (request.headers.get('Sec-Fetch-Site') || '').toLowerCase();
  if (fetchSite === 'same-origin' || fetchSite === 'same-site') return true;
  const referer = request.headers.get('Referer') || '';
  if (!referer) return fetchSite !== 'cross-site';
  try {
    const host = new URL(referer).hostname.toLowerCase();
    return host === 'canyonpan.com' || host === 'www.canyonpan.com' || host === '0xbreadman.github.io' || host === 'localhost' || host === '127.0.0.1';
  } catch {
    return false;
  }
}

async function handleMediaProxy(request, filename) {
  if (!isAllowedMediaCaller(request)) {
    return new Response('Forbidden', { status: 403, headers: { 'X-Robots-Tag': 'noindex' } });
  }
  const upstreamHeaders = new Headers();
  const range = request.headers.get('Range');
  if (range) upstreamHeaders.set('Range', range);
  upstreamHeaders.set('User-Agent', 'canyonpan-edge-media/1.0');

  const upstream = await fetch(`${MEDIA_BASE}${filename}`, {
    method: request.method === 'HEAD' ? 'HEAD' : 'GET',
    headers: upstreamHeaders,
    redirect: 'follow',
    cf: { cacheEverything: true, cacheTtl: 604800 },
  });

  if (!upstream.ok && upstream.status !== 206) {
    return new Response('Media unavailable', { status: upstream.status });
  }

  const outHeaders = new Headers();
  for (const h of ['Content-Length', 'Content-Range', 'Accept-Ranges', 'ETag', 'Last-Modified']) {
    const v = upstream.headers.get(h);
    if (v) outHeaders.set(h, v);
  }
  outHeaders.set('Content-Type', 'video/mp4');
  outHeaders.set('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
  outHeaders.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  outHeaders.set('X-Content-Type-Options', 'nosniff');

  return new Response(request.method === 'HEAD' ? null : upstream.body, {
    status: upstream.status,
    headers: outHeaders,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = resolveCorsOrigin(request, env);

    // Canonical apex redirect: www.canyonpan.com -> canyonpan.com
    if (url.hostname === 'www.canyonpan.com') {
      url.hostname = 'canyonpan.com';
      return Response.redirect(url.toString(), 301);
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    try {
      // Optional passcode unlock endpoint (active only when SITE_PASSCODE secret is set)
      if (url.pathname === '/unlock' && request.method === 'POST' && env.SITE_PASSCODE) {
        const form = await request.formData();
        const entered = String(form.get('passcode') || '').trim();
        if (!(await timingSafeStringEqual(entered, env.SITE_PASSCODE))) {
          return renderPasscodeGate('口令不正确，请重试。');
        }
        const token = await expectedPasscodeToken(env.SITE_PASSCODE, env.IP_SALT);
        return new Response(null, {
          status: 303,
          headers: {
            Location: '/',
            'Set-Cookie': `${PASSCODE_COOKIE}=${encodeURIComponent(token)}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`,
          },
        });
      }

      if (url.pathname === '/health' && request.method === 'GET') {
        return jsonResponse({ ok: true, service: 'canyon-guestbook', domain: url.hostname }, { origin });
      }

      // Privacy-first visitor counter (session-deduped on client, zero cookies/analytics)
      if (url.pathname === '/api/visit' && (request.method === 'GET' || request.method === 'POST')) {
        if (request.method === 'POST') {
          if (request.headers.get('Origin') && !origin) {
            return jsonResponse({ error: 'ORIGIN_NOT_ALLOWED' }, { status: 403 });
          }
          await env.DB.prepare(
            `INSERT INTO site_stats (key, value) VALUES ('visits', 1)
             ON CONFLICT(key) DO UPDATE SET value = value + 1`
          ).run();
        }
        const row = await env.DB.prepare(`SELECT value FROM site_stats WHERE key = 'visits'`).first();
        return jsonResponse({ visits: Number(row?.value || 1) }, { origin });
      }

      // Daily-resetting ephemeral chatroom (resets at 00:00 Beijing Time / UTC+8)
      if (url.pathname === '/api/chat' && request.method === 'GET') {
        const { dayKey, resetAt } = getBeijingDayInfo();
        await env.DB.prepare(`DELETE FROM chat_messages WHERE day_key < ?`).bind(dayKey).run();
        const { results } = await env.DB.prepare(
          `SELECT id, nick, avatar, content, created_at
           FROM chat_messages
           WHERE day_key = ?
           ORDER BY created_at DESC
           LIMIT ?`
        ).bind(dayKey, MAX_CHAT_RETURNED).all();
        const messages = [...results].reverse();
        return jsonResponse({ day_key: dayKey, reset_at: resetAt, messages }, { origin });
      }

      if (url.pathname === '/api/chat' && request.method === 'POST') {
        if (request.headers.get('Origin') && !origin) {
          return jsonResponse({ error: 'ORIGIN_NOT_ALLOWED' }, { status: 403 });
        }
        const parsed = await readBoundedJson(request);
        if (parsed.error) {
          return jsonResponse({ error: parsed.error }, { status: parsed.status, origin });
        }
        const payload = parsed.data || {};
        if (typeof payload.trap === 'string' && payload.trap.trim().length > 0) {
          return jsonResponse({ ok: true }, { status: 201, origin });
        }

        const nick = cleanText(payload.nick, 18);
        const content = cleanText(payload.content, 240);
        const avatar = ALLOWED_AVATARS.has(payload.avatar) ? payload.avatar : '🍞';
        if (nick.length < 1) {
          return jsonResponse({ error: 'NICK_REQUIRED' }, { status: 400, origin });
        }
        if (content.length < 1) {
          return jsonResponse({ error: 'CONTENT_REQUIRED' }, { status: 400, origin });
        }

        const clientIp = request.headers.get('CF-Connecting-IP') || 'unknown';
        const ipHash = await sha256Hex(`${clientIp}:${env.IP_SALT || 'canyon-guestbook'}`);
        const windowStart = new Date(Date.now() - CHAT_RATE_WINDOW_MINUTES * 60_000).toISOString();
        const rateRow = await env.DB.prepare(
          `SELECT COUNT(*) AS recent_count FROM chat_messages WHERE ip_hash = ? AND created_at >= ?`
        ).bind(ipHash, windowStart).first();
        if ((rateRow?.recent_count || 0) >= CHAT_RATE_MAX_POSTS) {
          return jsonResponse({ error: 'RATE_LIMITED' }, { status: 429, origin });
        }

        const { dayKey, resetAt } = getBeijingDayInfo();
        const id = crypto.randomUUID();
        const createdAt = new Date().toISOString();
        await env.DB.prepare(`DELETE FROM chat_messages WHERE day_key < ?`).bind(dayKey).run();
        await env.DB.prepare(
          `INSERT INTO chat_messages (id, day_key, nick, avatar, content, ip_hash, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?)`
        ).bind(id, dayKey, nick, avatar, content, ipHash, createdAt).run();

        console.log(JSON.stringify({ event: 'chat_created', dayKey, id }));
        return jsonResponse({
          day_key: dayKey,
          reset_at: resetAt,
          message: { id, nick, avatar, content, created_at: createdAt },
        }, { status: 201, origin });
      }

      // Edge-cached anti-hotlink video proxy for all 34 archive videos
      const mediaMatch = /^\/media\/(media-\d{3}\.mp4)$/.exec(url.pathname);
      if (mediaMatch && (request.method === 'GET' || request.method === 'HEAD')) {
        return handleMediaProxy(request, mediaMatch[1]);
      }

      if (url.pathname === '/api/messages' && request.method === 'GET') {
        const { results } = await env.DB.prepare(
          `SELECT id, author, content, tag, tint, website, pinned, created_at
           FROM messages
           WHERE hidden = 0
           ORDER BY pinned DESC, created_at DESC
           LIMIT ?`
        ).bind(MAX_MESSAGES_RETURNED).all();

        console.log(JSON.stringify({ event: 'guestbook_list', count: results.length }));
        return jsonResponse({ messages: results }, { origin });
      }

      if (url.pathname === '/api/messages' && request.method === 'POST') {
        if (request.headers.get('Origin') && !origin) {
          return jsonResponse({ error: 'ORIGIN_NOT_ALLOWED' }, { status: 403 });
        }

        const parsed = await readBoundedJson(request);
        if (parsed.error) {
          return jsonResponse({ error: parsed.error }, { status: parsed.status, origin });
        }

        const payload = parsed.data || {};

        if (typeof payload.trap === 'string' && payload.trap.trim().length > 0) {
          console.log(JSON.stringify({ event: 'guestbook_honeypot_blocked' }));
          return jsonResponse({ ok: true }, { status: 201, origin });
        }

        const author = cleanText(payload.author, 24);
        const content = cleanText(payload.content, 280);
        const tag = ALLOWED_TAGS.has(payload.tag) ? payload.tag : 'hi';
        const tint = ALLOWED_TINTS.has(payload.tint) ? payload.tint : 'cream';
        const website = payload.website ? normalizeWebsite(payload.website) : null;

        if (author.length < 1) {
          return jsonResponse({ error: 'AUTHOR_REQUIRED' }, { status: 400, origin });
        }
        if (content.length < 2) {
          return jsonResponse({ error: 'CONTENT_TOO_SHORT' }, { status: 400, origin });
        }
        if (payload.website && !website) {
          return jsonResponse({ error: 'INVALID_WEBSITE' }, { status: 400, origin });
        }

        const clientIp = request.headers.get('CF-Connecting-IP') || 'unknown';
        const ipHash = await sha256Hex(`${clientIp}:${env.IP_SALT || 'canyon-guestbook'}`);
        const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MINUTES * 60_000).toISOString();

        const rateRow = await env.DB.prepare(
          `SELECT COUNT(*) AS recent_count
           FROM messages
           WHERE ip_hash = ? AND created_at >= ?`
        ).bind(ipHash, windowStart).first();

        if ((rateRow?.recent_count || 0) >= RATE_LIMIT_MAX_POSTS) {
          console.log(JSON.stringify({ event: 'guestbook_rate_limited' }));
          return jsonResponse({ error: 'RATE_LIMITED' }, { status: 429, origin });
        }

        const id = crypto.randomUUID();
        const createdAt = new Date().toISOString();

        await env.DB.prepare(
          `INSERT INTO messages (id, author, content, tag, tint, website, ip_hash, pinned, hidden, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, 0, 0, ?)`
        ).bind(id, author, content, tag, tint, website, ipHash, createdAt).run();

        console.log(JSON.stringify({ event: 'guestbook_created', id, tag }));

        return jsonResponse({
          message: {
            id,
            author,
            content,
            tag,
            tint,
            website,
            pinned: 0,
            created_at: createdAt,
          },
        }, { status: 201, origin });
      }

      const itemMatch = /^\/api\/messages\/([a-zA-Z0-9_-]{3,64})$/.exec(url.pathname);
      if (itemMatch && (request.method === 'DELETE' || request.method === 'PATCH')) {
        if (!(await isAuthorizedAdmin(request, env))) {
          return jsonResponse({ error: 'UNAUTHORIZED' }, { status: 401, origin });
        }

        const id = itemMatch[1];

        if (request.method === 'DELETE') {
          await env.DB.prepare('UPDATE messages SET hidden = 1 WHERE id = ?').bind(id).run();
          console.log(JSON.stringify({ event: 'guestbook_hidden', id }));
          return jsonResponse({ ok: true, id }, { origin });
        }

        const parsed = await readBoundedJson(request);
        if (parsed.error) {
          return jsonResponse({ error: parsed.error }, { status: parsed.status, origin });
        }
        const pinned = parsed.data?.pinned ? 1 : 0;
        const hidden = parsed.data?.hidden ? 1 : 0;
        await env.DB.prepare('UPDATE messages SET pinned = ?, hidden = ? WHERE id = ?')
          .bind(pinned, hidden, id)
          .run();
        console.log(JSON.stringify({ event: 'guestbook_updated', id, pinned, hidden }));
        return jsonResponse({ ok: true, id, pinned, hidden }, { origin });
      }

      // Serve static portfolio assets with full security headers (and optional passcode gate)
      if (env.ASSETS) {
        if (env.SITE_PASSCODE && url.pathname !== '/robots.txt') {
          if (!(await hasValidPasscodeCookie(request, env))) {
            return renderPasscodeGate();
          }
        }
        const assetResp = await env.ASSETS.fetch(request);
        return withSecurityHeaders(assetResp);
      }

      return jsonResponse({ error: 'NOT_FOUND' }, { status: 404, origin });
    } catch (error) {
      console.error(JSON.stringify({
        event: 'worker_error',
        path: url.pathname,
        method: request.method,
        error: error instanceof Error ? error.message : String(error),
      }));
      return jsonResponse({ error: 'INTERNAL_ERROR' }, { status: 500, origin });
    }
  },
};
