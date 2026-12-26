const ALLOWED_TAGS = new Set(['hi', 'collab', 'ai', 'wander']);
const ALLOWED_TINTS = new Set(['cream', 'sage', 'sky', 'peach']);
const MAX_BODY_BYTES = 4096;
const MAX_MESSAGES_RETURNED = 80;
const RATE_LIMIT_WINDOW_MINUTES = 10;
const RATE_LIMIT_MAX_POSTS = 3;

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
      ...corsHeaders(origin),
    },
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

async function isAuthorizedAdmin(request, env) {
  const secret = env.ADMIN_TOKEN;
  if (!secret || typeof secret !== 'string') return false;
  const header = request.headers.get('Authorization') || '';
  if (!header.startsWith('Bearer ')) return false;
  const provided = header.slice(7).trim();
  if (!provided) return false;
  const [a, b] = await Promise.all([sha256Bytes(provided), sha256Bytes(secret)]);
  return crypto.subtle.timingSafeEqual(a, b);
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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = resolveCorsOrigin(request, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    try {
      if (url.pathname === '/health' && request.method === 'GET') {
        return jsonResponse({ ok: true, service: 'canyon-guestbook' }, { origin });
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

        // Silent honeypot trap for basic spam bots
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

      return jsonResponse({ error: 'NOT_FOUND' }, { status: 404, origin });
    } catch (error) {
      console.error(JSON.stringify({
        event: 'guestbook_error',
        path: url.pathname,
        method: request.method,
        error: error instanceof Error ? error.message : String(error),
      }));
      return jsonResponse({ error: 'INTERNAL_ERROR' }, { status: 500, origin });
    }
  },
};
