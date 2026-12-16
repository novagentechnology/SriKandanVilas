import { normalizeSriLankanPhone, maskPhone } from './utils/phone.js';
import { analyzeSmsEncoding } from './utils/smsEncoding.js';
import {
  computePhoneFingerprint,
  createUnsubscribeToken,
  verifyUnsubscribeToken,
  generateId
} from './utils/identifiers.js';
import { createSmsProvider } from './providers/providerFactory.js';
import { createInitialMockState } from './repositories/mockStore.js';
import { SheetDbRepository } from './repositories/sheetdbRepository.js';
import { CampaignCoordinator } from './durable-objects/campaignCoordinator.js';

export { CampaignCoordinator };

// Module-level mock state for local dev & unit tests
let mockState = createInitialMockState();

export function resetMockState() {
  mockState = createInitialMockState();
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

function isAuthorized(request, env) {
  const authHeader = request.headers.get('Authorization') || '';
  const expectedToken = env.ADMIN_API_TOKEN || 'dev-local-admin-token-change-me';
  if (!authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  return token.length > 0 && token === expectedToken;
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

async function processCampaignMock(campaign, recipients, env, provider) {
  let sent = 0;
  let delivered = 0;
  let failed = 0;
  const senderId = env.SMS_SENDER_ID || 'SKVILAS';

  for (const cust of recipients) {
    // Re-check consent immediately before sending
    const latest = mockState.customers.find((c) => c.id === cust.id);
    if (!latest || latest.sms_consent !== 'OPTED_IN') {
      mockState.deliveryReports.unshift({
        id: generateId('DLR'),
        campaign_id: campaign.id,
        customer_id: cust.id,
        provider_message_id: '',
        status: 'SKIPPED_OPT_OUT',
        sent_at: nowIso(),
        delivered_at: '',
        error_message: 'Consent withdrawn or missing before dispatch'
      });
      continue;
    }

    const token = await createUnsubscribeToken(cust.id, cust.phone, env.UNSUBSCRIBE_SIGNING_SECRET);
    const unsubUrl = `${env.PUBLIC_UNSUBSCRIBE_BASE_URL || ''}/unsubscribe/${token}`;
    const finalMsg = `${campaign.message}\nUnsubscribe: ${unsubUrl}`;

    const res = await provider.sendSMS({ to: cust.phone, message: finalMsg, senderId });
    sent += 1;
    if (res.ok) delivered += 1;
    else failed += 1;

    mockState.deliveryReports.unshift({
      id: generateId('DLR'),
      campaign_id: campaign.id,
      customer_id: cust.id,
      provider_message_id: res.providerMessageId || '',
      status: res.status,
      sent_at: nowIso(),
      delivered_at: res.status === 'DELIVERED' ? nowIso() : '',
      error_message: res.error || ''
    });
  }

  campaign.sent_count = sent;
  campaign.delivered_count = delivered;
  campaign.failed_count = failed;
  campaign.status = failed > 0 && delivered > 0 ? 'PARTIALLY_FAILED' : failed > 0 && delivered === 0 ? 'FAILED' : 'COMPLETED';
  campaign.completed_at = nowIso();

  const encoding = analyzeSmsEncoding(campaign.message);
  mockState.usage.unshift({
    id: generateId('USG'),
    campaign_id: campaign.id,
    sms_count: sent,
    segment_count: sent * Math.max(encoding.segments, 1),
    total_cost: Number((sent * Math.max(encoding.segments, 1) * 1.5).toFixed(2)),
    created_at: nowIso()
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const corsHeaders = getCorsHeaders(request, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    const mode = env.SMS_LIVE_ENABLED === 'true' && env.DATA_MODE === 'production' ? 'live' : 'mock';
    const provider = createSmsProvider(env);

    // 1. Public Health Endpoint
    if (path === '/api/health' && request.method === 'GET') {
      return jsonResponse({ status: 'ok', service: 'srikandanvilas-sms-api', mode }, 200, corsHeaders);
    }

    // 2. Public Unsubscribe Page (GET renders, POST executes opt-out)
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
        const { cid, p } = verified.payload;
        const fp = await computePhoneFingerprint(p, env.PHONE_FINGERPRINT_SECRET);
        mockState.suppressedFingerprints.add(fp);

        const cust = mockState.customers.find((c) => c.id === cid);
        if (cust && cust.sms_consent !== 'OPTED_OUT') {
          cust.sms_consent = 'OPTED_OUT';
          cust.consent_source = 'UNSUBSCRIBE_LINK';
          cust.unsubscribed_at = nowIso();
          mockState.consentLogs.unshift({
            id: generateId('CLG'),
            customer_id: cid,
            phone_fingerprint: fp,
            consent_status: 'OPTED_OUT',
            consent_source: 'UNSUBSCRIBE_LINK',
            consent_timestamp: nowIso(),
            consent_text_version: 'v1.0'
          });
        }

        return new Response(renderUnsubscribeHtml(token, lang, true), {
          status: 200,
          headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
        });
      }
    }

    // 3. All /api/sms/* routes require server-side admin authentication
    if (path.startsWith('/api/sms/')) {
      if (!isAuthorized(request, env)) {
        return jsonResponse({ error: 'Unauthorized' }, 401, corsHeaders);
      }

      // Dashboard Overview
      if (path === '/api/sms/dashboard' && request.method === 'GET') {
        const customers = mockState.customers;
        const optedIn = customers.filter((c) => c.sms_consent === 'OPTED_IN').length;
        const notProvided = customers.filter((c) => !c.sms_consent || c.sms_consent === 'NOT_PROVIDED').length;
        const optedOut = customers.filter((c) => c.sms_consent === 'OPTED_OUT').length;
        const balance = await provider.getBalance();
        const totalSent = mockState.campaigns.reduce((s, c) => s + Number(c.sent_count || 0), 0);
        const totalDelivered = mockState.campaigns.reduce((s, c) => s + Number(c.delivered_count || 0), 0);
        const totalFailed = mockState.campaigns.reduce((s, c) => s + Number(c.failed_count || 0), 0);

        return jsonResponse({
          mode,
          stats: {
            totalCustomers: customers.length,
            optedIn,
            notProvided,
            optedOut,
            totalCampaigns: mockState.campaigns.length,
            totalSent,
            totalDelivered,
            totalFailed,
            deliveryRate: totalSent > 0 ? Math.round((totalDelivered / totalSent) * 100) : 0
          },
          balance,
          recentCampaigns: mockState.campaigns.slice(0, 5)
        }, 200, corsHeaders);
      }

      // Customers List & Create
      if (path === '/api/sms/customers' && request.method === 'GET') {
        const q = (url.searchParams.get('q') || '').toLowerCase().trim();
        const consent = url.searchParams.get('consent') || '';
        let list = mockState.customers.map((c) => ({ ...c, masked_phone: maskPhone(c.phone) }));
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
        return jsonResponse({ mode, customers: list }, 200, corsHeaders);
      }

      if (path === '/api/sms/customers' && request.method === 'POST') {
        const body = await request.json();
        const phoneCheck = normalizeSriLankanPhone(body.phone || '');
        if (!phoneCheck.valid) {
          return jsonResponse({ error: phoneCheck.error }, 400, corsHeaders);
        }
        const duplicate = mockState.customers.find((c) => c.phone === phoneCheck.normalized);
        if (duplicate) {
          return jsonResponse({ error: 'A customer with this phone number already exists' }, 409, corsHeaders);
        }

        const consentStatus = body.sms_consent === 'OPTED_IN' ? 'OPTED_IN' : 'NOT_PROVIDED';
        const newCust = {
          id: generateId('LOY'),
          name: String(body.name || '').trim(),
          phone: phoneCheck.normalized,
          signup_date: nowIso(),
          sms_consent: consentStatus,
          consent_date: consentStatus === 'OPTED_IN' ? nowIso() : '',
          consent_source: consentStatus === 'OPTED_IN' ? (body.consent_source || 'IN_STORE') : '',
          unsubscribed_at: ''
        };
        mockState.customers.unshift(newCust);
        return jsonResponse({ mode, customer: newCust }, 201, corsHeaders);
      }

      // Consent Update
      const consentMatch = path.match(/^\/api\/sms\/customers\/([^/]+)\/consent$/);
      if (consentMatch && request.method === 'POST') {
        const cid = decodeURIComponent(consentMatch[1]);
        const cust = mockState.customers.find((c) => c.id === cid);
        if (!cust) return jsonResponse({ error: 'Customer not found' }, 404, corsHeaders);

        const body = await request.json();
        const status = ['OPTED_IN', 'OPTED_OUT', 'NOT_PROVIDED'].includes(body.consent_status)
          ? body.consent_status
          : null;
        if (!status) return jsonResponse({ error: 'Invalid consent_status' }, 400, corsHeaders);

        cust.sms_consent = status;
        cust.consent_date = nowIso();
        cust.consent_source = body.consent_source || 'VERIFIED_CUSTOMER_REQUEST';
        if (status === 'OPTED_OUT') cust.unsubscribed_at = nowIso();

        const fp = await computePhoneFingerprint(cust.phone, env.PHONE_FINGERPRINT_SECRET);
        mockState.consentLogs.unshift({
          id: generateId('CLG'),
          customer_id: cid,
          phone_fingerprint: fp,
          consent_status: status,
          consent_source: cust.consent_source,
          consent_timestamp: nowIso(),
          consent_text_version: 'v1.0'
        });

        return jsonResponse({ mode, customer: cust }, 200, corsHeaders);
      }

      // Campaigns List & Create
      if (path === '/api/sms/campaigns' && request.method === 'GET') {
        return jsonResponse({ mode, campaigns: mockState.campaigns }, 200, corsHeaders);
      }

      if (path === '/api/sms/campaigns' && request.method === 'POST') {
        const body = await request.json();
        const senderId = env.SMS_SENDER_ID || 'SKVILAS';
        const message = String(body.message || '').trim();
        if (!body.campaign_name || !message) {
          return jsonResponse({ error: 'campaign_name and message are required' }, 400, corsHeaders);
        }

        const campaign = {
          id: generateId('CMP'),
          campaign_name: String(body.campaign_name).trim(),
          message,
          sender_id: senderId, // Always server-side approved Sender ID
          total_recipients: 0,
          sent_count: 0,
          delivered_count: 0,
          failed_count: 0,
          status: 'DRAFT',
          created_at: nowIso(),
          completed_at: ''
        };
        mockState.campaigns.unshift(campaign);
        return jsonResponse({ mode, campaign }, 201, corsHeaders);
      }

      // Campaign Preview
      const previewMatch = path.match(/^\/api\/sms\/campaigns\/([^/]+)\/preview$/);
      if (previewMatch && request.method === 'POST') {
        const cmpId = decodeURIComponent(previewMatch[1]);
        const campaign = mockState.campaigns.find((c) => c.id === cmpId);
        if (!campaign) return jsonResponse({ error: 'Campaign not found' }, 404, corsHeaders);

        const body = await request.json().catch(() => ({}));
        const selectedIds = Array.isArray(body.recipientIds) ? body.recipientIds : null;
        const pool = selectedIds
          ? mockState.customers.filter((c) => selectedIds.includes(c.id))
          : mockState.customers;

        const eligible = [];
        const excluded = { noConsent: 0, optedOut: 0, invalidPhone: 0 };

        for (const c of pool) {
          if (c.sms_consent === 'OPTED_OUT') excluded.optedOut += 1;
          else if (c.sms_consent !== 'OPTED_IN') excluded.noConsent += 1;
          else if (!normalizeSriLankanPhone(c.phone).valid) excluded.invalidPhone += 1;
          else eligible.push(c);
        }

        const sampleFinal = `${campaign.message}\nUnsubscribe: ${env.PUBLIC_UNSUBSCRIBE_BASE_URL || ''}/unsubscribe/sample`;
        const encoding = analyzeSmsEncoding(sampleFinal);

        return jsonResponse({
          mode,
          campaign,
          eligibleCount: eligible.length,
          excluded,
          encoding,
          estimatedCostLkr: Number((eligible.length * Math.max(encoding.segments, 1) * 1.5).toFixed(2)),
          warning: mode === 'mock' ? 'TEST MODE — NO REAL SMS WILL BE SENT' : null
        }, 200, corsHeaders);
      }

      // Campaign Send
      const sendMatch = path.match(/^\/api\/sms\/campaigns\/([^/]+)\/send$/);
      if (sendMatch && request.method === 'POST') {
        const cmpId = decodeURIComponent(sendMatch[1]);
        const campaign = mockState.campaigns.find((c) => c.id === cmpId);
        if (!campaign) return jsonResponse({ error: 'Campaign not found' }, 404, corsHeaders);
        if (campaign.status !== 'DRAFT') {
          return jsonResponse({ error: 'Campaign already dispatched or not in DRAFT state' }, 409, corsHeaders);
        }

        const body = await request.json().catch(() => ({}));
        const selectedIds = Array.isArray(body.recipientIds) ? body.recipientIds : null;
        const pool = selectedIds
          ? mockState.customers.filter((c) => selectedIds.includes(c.id))
          : mockState.customers;

        const eligible = pool.filter((c) => c.sms_consent === 'OPTED_IN' && normalizeSriLankanPhone(c.phone).valid);
        campaign.total_recipients = eligible.length;
        campaign.status = 'PROCESSING';

        await processCampaignMock(campaign, eligible, env, provider);

        return jsonResponse({ mode, campaign }, 200, corsHeaders);
      }

      // Delivery Reports, Usage, Balance, Settings, Unsubscribed
      if (path === '/api/sms/delivery-reports' && request.method === 'GET') {
        return jsonResponse({ mode, reports: mockState.deliveryReports }, 200, corsHeaders);
      }

      if (path === '/api/sms/usage' && request.method === 'GET') {
        return jsonResponse({ mode, usage: mockState.usage }, 200, corsHeaders);
      }

      if (path === '/api/sms/balance' && request.method === 'GET') {
        const balance = await provider.getBalance();
        return jsonResponse({ mode, balance }, 200, corsHeaders);
      }

      if (path === '/api/sms/unsubscribed' && request.method === 'GET') {
        const list = mockState.customers
          .filter((c) => c.sms_consent === 'OPTED_OUT')
          .map((c) => ({ ...c, masked_phone: maskPhone(c.phone) }));
        return jsonResponse({ mode, unsubscribed: list }, 200, corsHeaders);
      }

      if (path === '/api/sms/settings' && request.method === 'GET') {
        const configStatus = provider.validateConfiguration();
        const sheetDb = new SheetDbRepository(env);
        return jsonResponse({
          mode,
          provider: env.SMS_PROVIDER || 'mock',
          senderId: env.SMS_SENDER_ID || 'SKVILAS',
          liveEnabled: env.SMS_LIVE_ENABLED === 'true',
          dataMode: env.DATA_MODE || 'mock',
          maxCampaignRecipients: Number(env.MAX_CAMPAIGN_RECIPIENTS || 100),
          dailySmsLimit: Number(env.DAILY_SMS_LIMIT || 500),
          sheetDbConfigured: sheetDb.isConfigured(),
          providerStatus: configStatus
        }, 200, corsHeaders);
      }

      return jsonResponse({ error: 'Not Found' }, 404, corsHeaders);
    }

    return new Response('Sri Kandan Villas SMS API', { status: 200 });
  },

  async queue(batch, env) {
    const provider = createSmsProvider(env);
    for (const msg of batch.messages) {
      const { campaignId, customerId, phone, message } = msg.body || {};
      const cust = mockState.customers.find((c) => c.id === customerId);
      if (!cust || cust.sms_consent !== 'OPTED_IN') {
        msg.ack();
        continue;
      }
      await provider.sendSMS({ to: phone, message, senderId: env.SMS_SENDER_ID || 'SKVILAS' });
      msg.ack();
    }
  }
};
