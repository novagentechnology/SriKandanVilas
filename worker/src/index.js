import { normalizeSriLankanPhone, maskPhone } from './utils/phone.js';
import { analyzeSmsEncoding } from './utils/smsEncoding.js';
import {
  computePhoneFingerprint,
  verifyUnsubscribeToken,
  generateId
} from './utils/identifiers.js';
import { D1Repository } from './repositories/d1Repository.js';
import { EsmsProvider } from './providers/esmsProvider.js';
import { CampaignCoordinator } from './durable-objects/campaignCoordinator.js';

export { CampaignCoordinator };

function createDataRepository(env) {
  return new D1Repository(env.DB);
}

function nowIso() {
  return new Date().toISOString().replace('T', ' ').slice(0, 19);
}

function getCorsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '';
  const allowed = (env.ALLOWED_ORIGINS || 'http://localhost:8080,http://127.0.0.1:8080')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const allowOrigin = allowed.includes(origin) ? origin : allowed[0] || '';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Vary': 'Origin'
  };
}

function jsonResponse(data, status = 200, corsHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...corsHeaders
    }
  });
}

const loginAttempts = new Map();
const LOGIN_MAX_ATTEMPTS = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text)));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function hmacSignHex(payload, secret) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function createAdminSessionToken(secret) {
  const now = Date.now();
  const payload = btoa(JSON.stringify({ iat: now, exp: now + 12 * 60 * 60 * 1000 }));
  const sig = await hmacSignHex(payload, secret);
  return `skv_sess.${payload}.${sig}`;
}

async function verifyAdminSessionToken(token, secret) {
  if (!token || !secret || !token.startsWith('skv_sess.')) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [, payload, sig] = parts;
  const expectedSig = await hmacSignHex(payload, secret);
  if (sig !== expectedSig) return false;
  try {
    const data = JSON.parse(atob(payload));
    return typeof data.exp === 'number' && data.exp > Date.now();
  } catch {
    return false;
  }
}

async function isAuthorized(request, env) {
  const authHeader = request.headers.get('Authorization') || '';
  if (!authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  if (!token) return false;
  const expectedToken = env.ADMIN_API_TOKEN || env.ADMIN_PASSWORD || '';
  if (expectedToken && token === expectedToken) return true;
  const sessionSecret = env.ADMIN_SESSION_SECRET || expectedToken;
  return verifyAdminSessionToken(token, sessionSecret);
}

function isSmsGatewayEnabled(env) {
  return env.SMS_LIVE_ENABLED === 'true' && env.SMS_PROVIDER && env.SMS_PROVIDER !== 'disabled' && env.SMS_PROVIDER !== 'mock';
}

function normalizeCustomerRow(r) {
  const rawPhone = String(r.phone || '').replace(/^'/, '').trim();
  const norm = normalizeSriLankanPhone(rawPhone);
  return {
    id: String(r.id || ''),
    name: String(r.name || ''),
    phone: norm.valid ? norm.normalized : rawPhone,
    signup_date: String(r.signup_date || ''),
    sms_consent: String(r.sms_consent || '').trim() || 'NOT_PROVIDED',
    consent_date: String(r.consent_date || ''),
    consent_source: String(r.consent_source || ''),
    unsubscribed_at: String(r.unsubscribed_at || '')
  };
}

function renderUnsubscribeHtml(token, lang = 'en', completed = false) {
  const copy = {
    en: {
      title: 'Sri Kandan Villas — SMS Preferences',
      heading: completed ? 'You have been unsubscribed' : 'Unsubscribe from Promotional SMS',
      body: completed
        ? 'You will no longer receive promotional SMS messages from Sri Kandan Villas. Your restaurant loyalty membership remains active.'
        : 'Click the button below to stop receiving promotional SMS offers and discounts from Sri Kandan Villas.',
      btn: 'Unsubscribe from promotional messages'
    },
    ta: {
      title: 'ஸ்ரீ கந்தன் விலாஸ் — SMS விருப்பங்கள்',
      heading: completed ? 'நீங்கள் வெற்றிகரமாக நீக்கப்பட்டுள்ளீர்கள்' : 'விளம்பர SMS செய்திகளை நிறுத்தவும்',
      body: completed
        ? 'ஸ்ரீ கந்தன் விலாஸிடமிருந்து இனி விளம்பர SMS செய்திகள் வராது. உங்கள் லாயல்டி உறுப்பினர் தகுதி தொடரும்.'
        : 'ஸ்ரீ கந்தன் விலாஸின் சிறப்பு சலுகை SMS செய்திகளை நிறுத்த கீழே உள்ள பொத்தானை அழுத்தவும்.',
      btn: 'விளம்பர செய்திகளிலிருந்து விலகவும்'
    },
    si: {
      title: 'ශ්‍රී කන්දන් විලාස් — SMS මනාපයන්',
      heading: completed ? 'ඔබව සාර්ථකව ඉවත් කරන ලදී' : 'ප්‍රවර්ධන SMS පණිවිඩ නවත්වන්න',
      body: completed
        ? 'ශ්‍රී කන්දන් විලාස් වෙතින් තවදුරටත් ප්‍රවර්ධන SMS පණිවිඩ නොලැබෙනු ඇත. ඔබගේ ලෝයල්ටි සාමාජිකත්වය එලෙසම පවතී.'
        : 'ශ්‍රී කන්දන් විලාස් වෙතින් ලැබෙන ප්‍රවර්ධන SMS දීමනා නැවැත්වීමට පහත බොත්තම ඔබන්න.',
      btn: 'ප්‍රවර්ධන පණිවිඩවලින් ඉවත් වන්න'
    }
  }[lang] || {
    title: 'Sri Kandan Villas — SMS Preferences',
    heading: 'Unsubscribe from Promotional SMS',
    body: 'Click below to unsubscribe.',
    btn: 'Unsubscribe from promotional messages'
  };

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${copy.title}</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #081B15; color: #FAF8F2; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 16px; }
    .card { background: #102B22; border: 1px solid rgba(216, 182, 92, 0.35); border-radius: 16px; max-width: 440px; width: 100%; padding: 32px; text-align: center; }
    h1 { color: #E9CD83; font-size: 1.4rem; margin-bottom: 12px; }
    p { color: #D5DDD8; line-height: 1.6; font-size: 0.95rem; margin-bottom: 24px; }
    button { background: #D8B65C; color: #081B15; border: none; padding: 12px 24px; border-radius: 999px; font-weight: 700; cursor: pointer; font-size: 0.9rem; }
    .langs { margin-top: 20px; font-size: 0.8rem; }
    .langs a { color: #E9CD83; margin: 0 6px; text-decoration: none; }
  </style>
</head>
<body>
  <div class="card">
    <h1>${copy.heading}</h1>
    <p>${copy.body}</p>
    ${completed ? '' : `<form method="POST" action="/unsubscribe/${encodeURIComponent(token)}?lang=${lang}"><button type="submit">${copy.btn}</button></form>`}
    <div class="langs">
      <a href="?lang=en">English</a> · <a href="?lang=ta">தமிழ்</a> · <a href="?lang=si">සිංහල</a>
    </div>
  </div>
</body>
</html>`;
}

const PUBLIC_CACHE_TTL_MS = 60_000;
const PUBLIC_CACHE_CONTROL = 'public, max-age=60, s-maxage=300, stale-while-revalidate=600';
const PUBLIC_ROUTE_BY_SHEET = {
  menu: '/api/public/menu',
  reviews: '/api/public/reviews'
};
const publicMemoryCache = new Map();
const inflightPublicReads = new Map();

function getPublicCorsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };
}

function getEdgeCache() {
  return typeof caches !== 'undefined' && caches && caches.default ? caches.default : null;
}

function getPublicCacheKey(requestUrl, pathname) {
  return new Request(new URL(pathname, requestUrl.origin).toString(), { method: 'GET' });
}

function publicJsonResponse(data, status = 200, cacheControl = PUBLIC_CACHE_CONTROL, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
      ...getPublicCorsHeaders(),
      ...extraHeaders
    }
  });
}

async function invalidatePublicCache(sheetName, requestUrl, ctx) {
  publicMemoryCache.delete(sheetName);
  const route = PUBLIC_ROUTE_BY_SHEET[sheetName];
  const edgeCache = getEdgeCache();
  if (edgeCache && route && requestUrl) {
    const op = edgeCache.delete(getPublicCacheKey(requestUrl, route)).catch(() => {});
    if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(op);
    else await op;
  }
}

async function fetchPublicSheetWithCache(sheetName, request, sheetDb, ctx) {
  const requestUrl = new URL(request.url);
  const route = PUBLIC_ROUTE_BY_SHEET[sheetName] || requestUrl.pathname;
  const edgeCache = getEdgeCache();
  const cacheKey = edgeCache ? getPublicCacheKey(requestUrl, route) : null;

  if (edgeCache && cacheKey) {
    try {
      const cached = await edgeCache.match(cacheKey);
      if (cached) {
        const cloned = new Response(cached.body, cached);
        Object.entries(getPublicCorsHeaders()).forEach(([k, v]) => cloned.headers.set(k, v));
        cloned.headers.set('X-Cache', 'EDGE-HIT');
        return cloned;
      }
    } catch (_) {}
  }

  const memEntry = publicMemoryCache.get(sheetName);
  if (memEntry && Date.now() - memEntry.updatedAt < PUBLIC_CACHE_TTL_MS) {
    return publicJsonResponse(memEntry.data, 200, PUBLIC_CACHE_CONTROL, { 'X-Cache': 'MEMORY-HIT' });
  }

  if (!sheetDb.isConfigured()) {
    return publicJsonResponse({ error: 'SheetDB is not configured on the Worker.' }, 503, 'no-store');
  }

  let pending = inflightPublicReads.get(sheetName);
  if (!pending) {
    pending = (async () => {
      const rows = await sheetDb.getSheet(sheetName);
      const data = Array.isArray(rows) ? rows : [];
      publicMemoryCache.set(sheetName, { data, updatedAt: Date.now() });
      return data;
    })().finally(() => {
      inflightPublicReads.delete(sheetName);
    });
    inflightPublicReads.set(sheetName, pending);
  }

  try {
    const data = await pending;
    const response = publicJsonResponse(data, 200, PUBLIC_CACHE_CONTROL, { 'X-Cache': 'MISS' });
    if (edgeCache && cacheKey) {
      const putOp = edgeCache.put(cacheKey, response.clone()).catch(() => {});
      if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(putOp);
      else await putOp;
    }
    return response;
  } catch (err) {
    if (memEntry) {
      return publicJsonResponse(memEntry.data, 200, 'public, max-age=15, stale-while-revalidate=120', { 'X-Cache': 'STALE' });
    }
    return publicJsonResponse({ error: `Failed to fetch ${sheetName}: ${err.message}` }, 503, 'no-store');
  }
}

export function resetPublicCacheForTests() {
  publicMemoryCache.clear();
  inflightPublicReads.clear();
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    const isPublicRoute = path.startsWith('/api/public/');
    const corsHeaders = isPublicRoute ? getPublicCorsHeaders() : getCorsHeaders(request, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    const smsEnabled = isSmsGatewayEnabled(env);
    const sheetDb = createDataRepository(env);

    // 1. Public Health Endpoint
    if (path === '/api/health' && request.method === 'GET') {
      return jsonResponse({
        status: 'ok',
        service: 'srikandanvilas-sms-api',
        dataMode: env.DATA_MODE || 'sheetdb',
        smsEnabled
      }, 200, corsHeaders);
    }

    // Short redirect for Sri Kandan Villas Uber Eats store
    if (path === '/u' && request.method === 'GET') {
      return Response.redirect('https://www.ubereats.com/store/sri-kandan-villas-moratuwa/eYhXmMQDSXGywsVXH7WNZg', 302);
    }

    // 1a. Admin Single-Login Endpoint (rate-limited, verifies hashed/env PIN, returns signed session token)
    if (path === '/api/admin/login' && request.method === 'POST') {
      const ip = request.headers.get('CF-Connecting-IP') || request.headers.get('X-Forwarded-For') || 'unknown';
      const now = Date.now();
      const rec = loginAttempts.get(ip) || { count: 0, resetAt: now + LOGIN_WINDOW_MS };
      if (now > rec.resetAt) {
        rec.count = 0;
        rec.resetAt = now + LOGIN_WINDOW_MS;
      }
      if (rec.count >= LOGIN_MAX_ATTEMPTS) {
        return jsonResponse({ error: 'Too many failed login attempts. Try again in 15 minutes.' }, 429, corsHeaders);
      }

      const body = await request.json().catch(() => ({}));
      const password = String(body.password || '');
      let valid = false;
      if (env.ADMIN_PIN_HASH) {
        const enteredHash = await sha256Hex(password);
        valid = enteredHash === String(env.ADMIN_PIN_HASH).toLowerCase();
      } else {
        const expectedPass = env.ADMIN_PASSWORD || env.ADMIN_API_TOKEN || '';
        valid = Boolean(expectedPass) && password === expectedPass;
      }

      if (!valid) {
        rec.count += 1;
        loginAttempts.set(ip, rec);
        return jsonResponse({ error: 'Invalid admin PIN' }, 401, corsHeaders);
      }

      loginAttempts.delete(ip);
      const sessionSecret = env.ADMIN_SESSION_SECRET || env.ADMIN_API_TOKEN || env.ADMIN_PASSWORD;
      if (!sessionSecret) {
        return jsonResponse({ error: 'Server session secret not configured' }, 500, corsHeaders);
      }
      const token = await createAdminSessionToken(sessionSecret);
      return jsonResponse({ ok: true, token }, 200, corsHeaders);
    }

    // 1b. Public Edge-Cached Google Drive Image Proxy (GET /api/image/:id)
    if (path.startsWith('/api/image/') && request.method === 'GET') {
      const fileId = decodeURIComponent(path.slice('/api/image/'.length)).trim();
      if (!/^[a-zA-Z0-9_-]{10,80}$/.test(fileId)) {
        return new Response('Invalid image ID', { status: 400 });
      }
      const cache = caches.default;
      const cacheKey = new Request(url.toString(), { method: 'GET' });
      const cached = await cache.match(cacheKey);
      if (cached) return cached;

      const upstream = await fetch(`https://lh3.googleusercontent.com/d/${fileId}`, {
        headers: { 'User-Agent': 'SriKandanVilas-EdgeCache/1.0' }
      });
      if (!upstream.ok) {
        return new Response('Image temporarily unavailable', { status: upstream.status });
      }
      const headers = new Headers(upstream.headers);
      headers.set('Cache-Control', 'public, max-age=86400, s-maxage=604800');
      headers.set('Access-Control-Allow-Origin', '*');
      const res = new Response(upstream.body, { status: 200, headers });
      await cache.put(cacheKey, res.clone());
      return res;
    }

    // 1b. Public Cached Endpoints (for 1,000+ concurrent website visitors)
    if (path === '/api/public/menu' && request.method === 'GET') {
      return fetchPublicSheetWithCache('menu', request, sheetDb, ctx);
    }

    if (path === '/api/public/reviews' && request.method === 'GET') {
      return fetchPublicSheetWithCache('reviews', request, sheetDb, ctx);
    }

    if (path === '/api/public/reviews' && request.method === 'POST') {
      if (!sheetDb.isConfigured()) {
        return publicJsonResponse({ error: 'Database unavailable.' }, 503, 'no-store');
      }
      try {
        const body = await request.json().catch(() => ({}));
        const name = String(body.name || '').trim().slice(0, 80);
        const comment = String(body.comment || '').trim().slice(0, 600);
        const parsedRating = parseInt(body.rating, 10);
        const rating = Number.isFinite(parsedRating) ? Math.min(5, Math.max(1, parsedRating)) : 5;
        if (!name || !comment) {
          return publicJsonResponse({ error: 'Name and comment are required.' }, 400, 'no-store');
        }
        const row = {
          id: generateId('REV'),
          name,
          rating,
          comment,
          created_at: nowIso()
        };
        await sheetDb.appendRow('reviews', row);
        await invalidatePublicCache('reviews', url, ctx);
        return publicJsonResponse({ ok: true, review: row }, 201, 'no-store');
      } catch (err) {
        return publicJsonResponse({ error: `Failed to save review: ${err.message}` }, 503, 'no-store');
      }
    }

    if (path === '/api/public/loyalty' && request.method === 'POST') {
      if (!sheetDb.isConfigured()) {
        return publicJsonResponse({ error: 'Database unavailable.' }, 503, 'no-store');
      }
      try {
        const body = await request.json().catch(() => ({}));
        const name = String(body.name || '').trim().slice(0, 80);
        const phoneCheck = normalizeSriLankanPhone(body.phone || '');
        if (!name || !phoneCheck.valid) {
          return publicJsonResponse({ error: !name ? 'Name is required.' : phoneCheck.error }, 400, 'no-store');
        }
        const ts = nowIso();
        const taggedDate = `${ts} [Verified Online 🟢]`;
        const hasSmsConsent = body.sms_consent === 'OPTED_IN' || body.sms_consent === true;
        const consentStatus = hasSmsConsent ? 'OPTED_IN' : 'NOT_PROVIDED';
        const memberId = String(body.id || generateId('LOY')).slice(0, 32);
        const row = {
          id: memberId,
          name,
          phone: "'" + phoneCheck.normalized,
          signup_date: taggedDate,
          sms_consent: consentStatus,
          consent_date: hasSmsConsent ? taggedDate : '',
          consent_source: hasSmsConsent ? 'WEBSITE_SIGNUP' : ''
        };
        await sheetDb.appendRow('loyalty', row);
        if (hasSmsConsent && env.PHONE_FINGERPRINT_SECRET) {
          const fp = await computePhoneFingerprint(phoneCheck.normalized, env.PHONE_FINGERPRINT_SECRET);
          await sheetDb.appendRow('SMSConsentLogs', {
            id: generateId('CLG'),
            customer_id: memberId,
            phone_fingerprint: fp,
            consent_status: 'OPTED_IN',
            consent_source: 'WEBSITE_SIGNUP',
            consent_timestamp: ts,
            consent_text_version: 'v1.0'
          });
        }
        return publicJsonResponse({ ok: true, id: memberId }, 201, 'no-store');
      } catch (err) {
        return publicJsonResponse({ error: `Failed to register loyalty member: ${err.message}` }, 503, 'no-store');
      }
    }

    // 1c. Authenticated Cache Purge (called by Admin after menu edits)
    if (path === '/api/cache/purge' && request.method === 'POST') {
      if (!(await isAuthorized(request, env))) {
        return jsonResponse({ error: 'Unauthorized' }, 401, corsHeaders);
      }
      await Promise.all([
        invalidatePublicCache('menu', url, ctx),
        invalidatePublicCache('reviews', url, ctx)
      ]);
      return jsonResponse({ ok: true, purged: ['menu', 'reviews'] }, 200, corsHeaders);
    }

    // 2. Public Unsubscribe Page (GET renders, POST executes opt-out in SheetDB)
    if (path.startsWith('/unsubscribe/')) {
      const token = decodeURIComponent(path.slice('/unsubscribe/'.length));
      const lang = url.searchParams.get('lang') || 'en';
      const verified = await verifyUnsubscribeToken(token, env.UNSUBSCRIBE_SIGNING_SECRET);
      if (!verified.valid) {
        return new Response('Invalid or expired unsubscribe link.', { status: 400 });
      }

      if (request.method === 'GET') {
        return new Response(renderUnsubscribeHtml(token, lang, false), {
          status: 200,
          headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
        });
      }

      if (request.method === 'POST') {
        if (!sheetDb.isConfigured()) {
          return new Response('Database unavailable.', { status: 503 });
        }
        const { cid, p } = verified.payload;
        const fp = await computePhoneFingerprint(p, env.PHONE_FINGERPRINT_SECRET);
        const ts = nowIso();

        await sheetDb.updateByColumn('loyalty', 'id', cid, {
          sms_consent: 'OPTED_OUT',
          consent_source: 'UNSUBSCRIBE_LINK',
          unsubscribed_at: ts
        });
        await sheetDb.appendRow('SMSConsentLogs', {
          id: generateId('CLG'),
          customer_id: cid,
          phone_fingerprint: fp,
          consent_status: 'OPTED_OUT',
          consent_source: 'UNSUBSCRIBE_LINK',
          consent_timestamp: ts,
          consent_text_version: 'v1.0'
        });

        return new Response(renderUnsubscribeHtml(token, lang, true), {
          status: 200,
          headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
        });
      }
    }

    // 2b. Public Loyalty Signup (POST /api/loyalty)
    if (path === '/api/loyalty' && request.method === 'POST') {
      if (!sheetDb.isConfigured()) {
        return jsonResponse({ error: 'Database is not configured.' }, 503, corsHeaders);
      }
      const body = await request.json().catch(() => ({}));
      const name = String(body.name || '').trim();
      const phoneCheck = normalizeSriLankanPhone(String(body.phone || '').replace(/^'/, ''));
      if (!name || !phoneCheck.valid) {
        return jsonResponse({ error: phoneCheck.error || 'Valid name and phone are required.' }, 400, corsHeaders);
      }
      const ts = nowIso();
      const consentStatus = body.sms_consent === 'OPTED_IN' ? 'OPTED_IN' : 'NOT_PROVIDED';
      const row = {
        id: body.id || generateId('LOY'),
        name,
        phone: "'" + phoneCheck.normalized,
        signup_date: body.signup_date || ts,
        sms_consent: consentStatus,
        consent_date: consentStatus === 'OPTED_IN' ? ts : '',
        consent_source: consentStatus === 'OPTED_IN' ? 'WEBSITE_SIGNUP' : '',
        unsubscribed_at: ''
      };
      await sheetDb.appendRow('loyalty', row);
      return jsonResponse({ ok: true, customer: { ...row, phone: phoneCheck.normalized } }, 201, corsHeaders);
    }

    // 2c. Authenticated Admin Menu CRUD (/api/menu, /api/menu/:id)
    if ((path === '/api/menu' || path.startsWith('/api/menu/')) && ['POST', 'PATCH', 'DELETE'].includes(request.method)) {
      if (!(await isAuthorized(request, env))) {
        return jsonResponse({ error: 'Unauthorized' }, 401, corsHeaders);
      }
      if (!sheetDb.isConfigured()) {
        return jsonResponse({ error: 'Database is not configured.' }, 503, corsHeaders);
      }
      if (path === '/api/menu' && request.method === 'POST') {
        try {
          const raw = await request.json().catch(() => ({}));
          const body = Array.isArray(raw.data) && raw.data[0] ? raw.data[0] : raw;
          if (!body.name || !body.category) {
            return jsonResponse({ error: 'name and category are required' }, 400, corsHeaders);
          }
          let menuId = body.id ? String(body.id).trim() : '';
          if (menuId && env.DB) {
            const existing = await env.DB.prepare('SELECT id FROM menu WHERE id = ?').bind(menuId).first();
            if (existing) menuId = '';
          }
          if (!menuId) {
            menuId = `MENU_${Date.now()}_${crypto.randomUUID().slice(0, 6)}`;
          }
          const item = { ...body, id: menuId };
          await sheetDb.appendRow('menu', item);
          return jsonResponse({ ok: true, item }, 201, corsHeaders);
        } catch (err) {
          return jsonResponse({ error: err.message || 'Failed to add menu item' }, 500, corsHeaders);
        }
      }
      const menuId = decodeURIComponent(path.slice('/api/menu/'.length));
      if (request.method === 'PATCH') {
        const patch = await request.json().catch(() => ({}));
        await sheetDb.updateByColumn('menu', 'id', menuId, patch);
        return jsonResponse({ ok: true, id: menuId }, 200, corsHeaders);
      }
      if (request.method === 'DELETE') {
        await sheetDb.deleteByColumn('menu', 'id', menuId);
        return jsonResponse({ ok: true, id: menuId }, 200, corsHeaders);
      }
    }

    // 3. All /api/sms/* routes require server-side admin authentication
    if (path.startsWith('/api/sms/')) {
      if (!(await isAuthorized(request, env))) {
        return jsonResponse({ error: 'Unauthorized' }, 401, corsHeaders);
      }

      if (!sheetDb.isConfigured()) {
        return jsonResponse({ error: 'SheetDB is not configured on the Worker.' }, 503, corsHeaders);
      }

      try {
        // Dashboard Overview
        if (path === '/api/sms/dashboard' && request.method === 'GET') {
          const rawCustomers = await sheetDb.getSheet('loyalty');

          const customers = (Array.isArray(rawCustomers) ? rawCustomers : []).map(normalizeCustomerRow);

          const optedIn = customers.filter((c) => c.sms_consent === 'OPTED_IN').length;
          const notProvided = customers.filter((c) => !c.sms_consent || c.sms_consent === 'NOT_PROVIDED').length;
          const optedOut = customers.filter((c) => c.sms_consent === 'OPTED_OUT').length;

          return jsonResponse({
            dbConnected: true,
            smsEnabled,
            lastRefreshed: nowIso(),
            stats: {
              totalCustomers: customers.length,
              optedIn,
              notProvided,
              optedOut,
              totalCampaigns: 0,
              totalSent: 0,
              totalDelivered: 0,
              totalFailed: 0,
              deliveryRate: 'N/A'
            },
            balance: {
              connected: smsEnabled,
              balance: null,
              label: smsEnabled ? 'Connected' : 'Not Connected'
            },
            recentCampaigns: []
          }, 200, corsHeaders);
        }

        // Customers List & Create
        if (path === '/api/sms/customers' && request.method === 'GET') {
          const q = (url.searchParams.get('q') || '').toLowerCase().trim();
          const consent = url.searchParams.get('consent') || '';
          const rawCustomers = await sheetDb.getSheet('loyalty');
          let list = (Array.isArray(rawCustomers) ? rawCustomers : [])
            .map(normalizeCustomerRow)
            .map((c) => ({ ...c, masked_phone: maskPhone(c.phone) }));

          if (q) {
            list = list.filter(
              (c) =>
                c.name.toLowerCase().includes(q) ||
                c.phone.toLowerCase().includes(q) ||
                c.id.toLowerCase().includes(q)
            );
          }
          if (consent) {
            list = list.filter((c) => (c.sms_consent || 'NOT_PROVIDED') === consent);
          }
          return jsonResponse({ dbConnected: true, customers: list }, 200, corsHeaders);
        }

        if (path === '/api/sms/customers' && request.method === 'POST') {
          const body = await request.json();
          const phoneCheck = normalizeSriLankanPhone(body.phone || '');
          if (!phoneCheck.valid) {
            return jsonResponse({ error: phoneCheck.error }, 400, corsHeaders);
          }

          const rawCustomers = await sheetDb.getSheet('loyalty');
          const existing = (Array.isArray(rawCustomers) ? rawCustomers : []).map(normalizeCustomerRow);
          if (existing.some((c) => c.phone === phoneCheck.normalized)) {
            return jsonResponse({ error: 'A customer with this phone number already exists' }, 409, corsHeaders);
          }

          const consentStatus = body.sms_consent === 'OPTED_IN' ? 'OPTED_IN' : 'NOT_PROVIDED';
          const ts = nowIso();
          const newCust = {
            id: generateId('LOY'),
            name: String(body.name || '').trim(),
            phone: "'" + phoneCheck.normalized,
            signup_date: ts,
            sms_consent: consentStatus,
            consent_date: consentStatus === 'OPTED_IN' ? ts : '',
            consent_source: consentStatus === 'OPTED_IN' ? (body.consent_source || 'IN_STORE') : '',
            unsubscribed_at: ''
          };

          await sheetDb.appendRow('loyalty', newCust);
          if (consentStatus === 'OPTED_IN') {
            const fp = await computePhoneFingerprint(phoneCheck.normalized, env.PHONE_FINGERPRINT_SECRET);
            await sheetDb.appendRow('SMSConsentLogs', {
              id: generateId('CLG'),
              customer_id: newCust.id,
              phone_fingerprint: fp,
              consent_status: 'OPTED_IN',
              consent_source: 'IN_STORE',
              consent_timestamp: ts,
              consent_text_version: 'v1.0'
            });
          }
          return jsonResponse({ dbConnected: true, customer: { ...newCust, phone: phoneCheck.normalized } }, 201, corsHeaders);
        }

        // Consent Update
        const consentMatch = path.match(/^\/api\/sms\/customers\/([^/]+)\/consent$/);
        if (consentMatch && request.method === 'POST') {
          const cid = decodeURIComponent(consentMatch[1]);
          const body = await request.json();
          const status = ['OPTED_IN', 'OPTED_OUT', 'NOT_PROVIDED'].includes(body.consent_status)
            ? body.consent_status
            : null;
          if (!status) return jsonResponse({ error: 'Invalid consent_status' }, 400, corsHeaders);

          const rawCustomers = await sheetDb.getSheet('loyalty');
          const cust = (Array.isArray(rawCustomers) ? rawCustomers : []).map(normalizeCustomerRow).find((c) => c.id === cid);
          if (!cust) return jsonResponse({ error: 'Customer not found' }, 404, corsHeaders);

          const ts = nowIso();
          const source = body.consent_source || 'VERIFIED_CUSTOMER_REQUEST';
          const patch = {
            sms_consent: status,
            consent_date: ts,
            consent_source: source
          };
          if (status === 'OPTED_OUT') patch.unsubscribed_at = ts;

          await sheetDb.updateByColumn('loyalty', 'id', cid, patch);

          const fp = await computePhoneFingerprint(cust.phone, env.PHONE_FINGERPRINT_SECRET);
          await sheetDb.appendRow('SMSConsentLogs', {
            id: generateId('CLG'),
            customer_id: cid,
            phone_fingerprint: fp,
            consent_status: status,
            consent_source: source,
            consent_timestamp: ts,
            consent_text_version: 'v1.0'
          });

          return jsonResponse({ dbConnected: true, customer: { ...cust, ...patch } }, 200, corsHeaders);
        }

        // Campaigns List & Create Draft (SMS history tables removed per simplified schema)
        if (path === '/api/sms/campaigns' && request.method === 'GET') {
          return jsonResponse({ dbConnected: true, campaigns: [] }, 200, corsHeaders);
        }

        if (path === '/api/sms/campaigns' && request.method === 'POST') {
          const body = await request.json();
          const message = String(body.message || '').trim();
          if (!body.campaign_name || !message) {
            return jsonResponse({ error: 'campaign_name and message are required' }, 400, corsHeaders);
          }

          const campaign = {
            id: generateId('CMP'),
            campaign_name: String(body.campaign_name).trim(),
            message,
            sender_id: env.SMS_SENDER_ID || 'PENDING',
            total_recipients: 0,
            sent_count: 0,
            delivered_count: 0,
            failed_count: 0,
            status: 'DRAFT',
            created_at: nowIso(),
            completed_at: ''
          };
          return jsonResponse({ dbConnected: true, campaign }, 201, corsHeaders);
        }

        // Campaign Preview (uses real loyalty customers)
        const previewMatch = path.match(/^\/api\/sms\/campaigns\/([^/]+)\/preview$/);
        if (previewMatch && request.method === 'POST') {
          const body = await request.json().catch(() => ({}));
          const rawCustomers = await sheetDb.getSheet('loyalty');
          const customers = (Array.isArray(rawCustomers) ? rawCustomers : []).map(normalizeCustomerRow);
          const eligible = [];
          const excluded = { noConsent: 0, optedOut: 0, invalidPhone: 0 };

          for (const c of customers) {
            if (c.sms_consent === 'OPTED_OUT') excluded.optedOut += 1;
            else if (c.sms_consent !== 'OPTED_IN') excluded.noConsent += 1;
            else if (!normalizeSriLankanPhone(c.phone).valid) excluded.invalidPhone += 1;
            else eligible.push(c);
          }

          const encoding = analyzeSmsEncoding(String(body.message || ''));
          return jsonResponse({
            dbConnected: true,
            smsEnabled,
            eligibleCount: eligible.length,
            excluded,
            encoding,
            warning: smsEnabled ? null : 'SMS sending is unavailable until the SMS gateway has been configured.'
          }, 200, corsHeaders);
        }

        // Campaign Send (Blocked while SMS gateway is disabled)
        const sendMatch = path.match(/^\/api\/sms\/campaigns\/([^/]+)\/send$/);
        if (sendMatch && request.method === 'POST') {
          if (!smsEnabled || env.SMS_PROVIDER !== 'esms') {
            return jsonResponse(
              { error: 'SMS sending is unavailable until the SMS gateway has been configured.' },
              400,
              corsHeaders
            );
          }
          const provider = new EsmsProvider(env);
          const cfg = provider.validateConfiguration();
          if (!cfg.configured) {
            return jsonResponse({ error: `eSMS configuration incomplete: ${cfg.warnings.join(', ')}` }, 400, corsHeaders);
          }
          const body = await request.json().catch(() => ({}));
          const rawMessage = String(body.message || '').trim();
          const recipients = Array.isArray(body.recipients) ? body.recipients : [];
          if (!rawMessage || recipients.length === 0) {
            return jsonResponse({ error: 'message and recipients[] are required' }, 400, corsHeaders);
          }
          const message = rawMessage.includes('srikandanvillas.com')
            ? rawMessage
            : `${rawMessage}\nsrikandanvillas.com | https://www.ubereats.com/store/sri-kandan-villas-moratuwa/eYhXmMQDSXGywsVXH7WNZg | pickme.lk/food`;
          const results = [];
          for (const rawPhone of recipients) {
            const norm = normalizeSriLankanPhone(String(rawPhone));
            if (!norm.valid) {
              results.push({ phone: rawPhone, ok: false, error: norm.error });
              continue;
            }
            const res = await provider.sendSMS({ to: norm.normalized, message, senderId: env.SMS_SENDER_ID });
            results.push({ phone: maskPhone(norm.normalized), ok: res.ok, error: res.error });
          }
          return jsonResponse({ ok: true, sent: results.filter((r) => r.ok).length, results }, 200, corsHeaders);
        }

        // Delivery Reports, Usage, Balance, Unsubscribed, Settings
        if (path === '/api/sms/delivery-reports' && request.method === 'GET') {
          const reports = await sheetDb.getSheet('SMSDeliveryReports');
          return jsonResponse({ dbConnected: true, reports: Array.isArray(reports) ? reports : [] }, 200, corsHeaders);
        }

        if (path === '/api/sms/usage' && request.method === 'GET') {
          const usage = await sheetDb.getSheet('SMSUsage');
          return jsonResponse({ dbConnected: true, usage: Array.isArray(usage) ? usage : [] }, 200, corsHeaders);
        }

        if (path === '/api/sms/balance' && request.method === 'GET') {
          return jsonResponse({
            dbConnected: true,
            balance: {
              connected: smsEnabled,
              balance: null,
              label: smsEnabled ? 'Connected' : 'Not Connected'
            }
          }, 200, corsHeaders);
        }

        if (path === '/api/sms/unsubscribed' && request.method === 'GET') {
          const rawCustomers = await sheetDb.getSheet('loyalty');
          const list = (Array.isArray(rawCustomers) ? rawCustomers : [])
            .map(normalizeCustomerRow)
            .filter((c) => c.sms_consent === 'OPTED_OUT')
            .map((c) => ({ ...c, masked_phone: maskPhone(c.phone) }));
          return jsonResponse({ dbConnected: true, unsubscribed: list }, 200, corsHeaders);
        }

        if (path === '/api/sms/settings' && request.method === 'GET') {
          return jsonResponse({
            dbConnected: true,
            dataMode: env.DATA_MODE || 'sheetdb',
            provider: env.SMS_PROVIDER || 'disabled',
            senderId: env.SMS_SENDER_ID || 'Not Configured',
            liveEnabled: smsEnabled,
            maxCampaignRecipients: Number(env.MAX_CAMPAIGN_RECIPIENTS || 100),
            dailySmsLimit: Number(env.DAILY_SMS_LIMIT || 500),
            sheetDbConfigured: sheetDb.isConfigured()
          }, 200, corsHeaders);
        }

        return jsonResponse({ error: 'Not Found' }, 404, corsHeaders);
      } catch (err) {
        return jsonResponse({ error: `SheetDB request failed: ${err.message}` }, 503, corsHeaders);
      }
    }

    // 4. Shared POS Sales & Special Offers (Protected Admin Endpoints)
    if (path.startsWith('/api/pos/')) {
      if (!(await isAuthorized(request, env))) {
        return jsonResponse({ error: 'Unauthorized' }, 401, corsHeaders);
      }
      if (!env.DB) {
        return jsonResponse({ error: 'D1 database not configured' }, 503, corsHeaders);
      }

      if (path === '/api/pos/sales' && request.method === 'GET') {
        // Rolling 3-month retention window (non-destructive: older D1 rows are preserved)
        const now = new Date();
        const defaultCutoff = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 3, now.getUTCDate()));
        const fromParam = url.searchParams.get('from');
        const toParam = url.searchParams.get('to');
        const daysParam = url.searchParams.get('days');

        let cutoffIso = defaultCutoff.toISOString();
        if (daysParam) {
          const days = Math.min(Math.max(parseInt(daysParam, 10) || 90, 1), 366);
          cutoffIso = new Date(now.getTime() - days * 86400000).toISOString();
        } else if (fromParam && /^\d{4}-\d{2}-\d{2}$/.test(fromParam)) {
          cutoffIso = `${fromParam}T00:00:00.000Z`;
        }

        let query = 'SELECT * FROM pos_sales WHERE created_at >= ?';
        const params = [cutoffIso];
        if (toParam && /^\d{4}-\d{2}-\d{2}$/.test(toParam)) {
          query += ' AND created_at <= ?';
          params.push(`${toParam}T23:59:59.999Z`);
        }
        query += ' ORDER BY created_at DESC LIMIT 10000';

        const { results } = await env.DB.prepare(query).bind(...params).all();
        const sales = results || [];
        return jsonResponse({
          sales,
          retentionMonths: 3,
          cutoffDate: cutoffIso.slice(0, 10),
          total: sales.length
        }, 200, corsHeaders);
      }
      if (path === '/api/pos/sales' && request.method === 'POST') {
        const b = await request.json().catch(() => ({}));
        const id = String(b.id || `SALE_${Date.now()}`);
        await env.DB.prepare(
          'INSERT OR REPLACE INTO pos_sales (id, bill_no, order_type, customer_name, customer_phone, items_json, subtotal, discount_pct, total, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        ).bind(
          id,
          String(b.bill_no || id),
          String(b.order_type || 'Dine-In'),
          String(b.customer_name || ''),
          String(b.customer_phone || ''),
          typeof b.items_json === 'string' ? b.items_json : JSON.stringify(b.items || []),
          Number(b.subtotal || 0),
          Number(b.discount_pct || 0),
          Number(b.total || 0),
          String(b.created_at || new Date().toISOString())
        ).run();
        return jsonResponse({ ok: true, id }, 201, corsHeaders);
      }
      if (path.startsWith('/api/pos/sales/') && request.method === 'DELETE') {
        const id = decodeURIComponent(path.slice('/api/pos/sales/'.length));
        await env.DB.prepare('DELETE FROM pos_sales WHERE id = ?').bind(id).run();
        return jsonResponse({ ok: true }, 200, corsHeaders);
      }

      if (path === '/api/pos/offers' && request.method === 'GET') {
        const { results } = await env.DB.prepare('SELECT * FROM pos_offers ORDER BY created_at DESC').all();
        return jsonResponse({ offers: results || [] }, 200, corsHeaders);
      }
      if (path === '/api/pos/offers' && request.method === 'POST') {
        const b = await request.json().catch(() => ({}));
        const id = String(b.id || `OFFER_${Date.now()}`);
        await env.DB.prepare(
          'INSERT OR REPLACE INTO pos_offers (id, title, code, discount_pct, description, active, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
        ).bind(
          id,
          String(b.title || ''),
          String(b.code || ''),
          Number(b.discount_pct || 0),
          String(b.description || ''),
          b.active === false || b.active === 0 ? 0 : 1,
          String(b.created_at || new Date().toISOString())
        ).run();
        return jsonResponse({ ok: true, id }, 201, corsHeaders);
      }
      if (path.startsWith('/api/pos/offers/') && request.method === 'DELETE') {
        const id = decodeURIComponent(path.slice('/api/pos/offers/'.length));
        await env.DB.prepare('DELETE FROM pos_offers WHERE id = ?').bind(id).run();
        return jsonResponse({ ok: true }, 200, corsHeaders);
      }

      return jsonResponse({ error: 'Not Found' }, 404, corsHeaders);
    }

    return new Response('Sri Kandan Villas SMS API', { status: 200 });
  }
};
