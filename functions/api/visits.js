// Cloudflare Pages Function: /api/visits
// The VISITS KV namespace is bound in the Cloudflare dashboard.
// KV read-modify-write operations are not atomic, so simultaneous visits can
// occasionally lose a count. Rare lost counts are acceptable for this site.

const COOKIE_NAME = 'kh_visit';
const DAY_SECONDS = 24 * 60 * 60;
const BOT_PATTERN = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|curl\/|wget|python|scrapy|headless|lighthouse|pagespeed|phantomjs|selenium|uptime|monitor|go-http-client|node-fetch|axios|undici|httpclient/i;

function json(body, status = 200, cookie) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  };
  if (cookie) headers['Set-Cookie'] = cookie;
  return new Response(JSON.stringify(body), { status, headers });
}

function hasVisitCookie(request) {
  const cookie = request.headers.get('Cookie') || '';
  return cookie.split(';').some((part) => {
    const index = part.indexOf('=');
    return index !== -1 && part.slice(0, index).trim() === COOKIE_NAME && part.slice(index + 1).trim() === '1';
  });
}

function isBot(request) {
  const ua = (request.headers.get('User-Agent') || '').trim();
  if (!ua) return true;
  // Cubot is a mobile phone brand that appears in some normal browser user agents.
  return BOT_PATTERN.test(ua.replace(/cubot/gi, ''));
}

function isCrossSite(request) {
  if (request.headers.get('Sec-Fetch-Site') === 'cross-site') return true;
  const origin = request.headers.get('Origin');
  return Boolean(origin && origin !== new URL(request.url).origin);
}

async function handle({ request, env }, recordVisit) {
  const kv = env && env.VISITS;
  if (!kv) return json({ count: null }, 503);

  try {
    const stored = await kv.get('total');
    let count = stored === null || stored === undefined ? 0 : Number(stored);
    if (!Number.isSafeInteger(count) || count < 0) {
      return json({ count: null }, 503);
    }

    if (!recordVisit || hasVisitCookie(request) || isBot(request) || isCrossSite(request)) {
      return json({ count });
    }

    count += 1;
    await kv.put('total', String(count));

    const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
    const cookie = `${COOKIE_NAME}=1; Max-Age=${DAY_SECONDS}; Path=/; HttpOnly; SameSite=Lax${secure}`;
    return json({ count }, 200, cookie);
  } catch {
    return json({ count: null }, 503);
  }
}

export function onRequestGet(context) {
  return handle(context, false);
}

export function onRequestPost(context) {
  return handle(context, true);
}
