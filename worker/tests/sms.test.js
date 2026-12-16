import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSriLankanPhone, maskPhone } from '../src/utils/phone.js';
import { analyzeSmsEncoding } from '../src/utils/smsEncoding.js';
import { computePhoneFingerprint, createUnsubscribeToken, verifyUnsubscribeToken } from '../src/utils/identifiers.js';
import worker from '../src/index.js';

const TEST_ENV = {
  ADMIN_API_TOKEN: 'test-admin-token',
  SMS_PROVIDER: 'disabled',
  SMS_LIVE_ENABLED: 'false',
  SMS_SENDER_ID: '',
  DATA_MODE: 'sheetdb',
  SHEETDB_API_URL: 'https://sheetdb.io/api/v1/test-sheetdb',
  ALLOWED_ORIGINS: 'http://localhost:8080',
  UNSUBSCRIBE_SIGNING_SECRET: 'test-unsub-secret',
  PHONE_FINGERPRINT_SECRET: 'test-fp-secret',
  PUBLIC_UNSUBSCRIBE_BASE_URL: 'http://127.0.0.1:8787'
};

test('Sri Lankan phone normalization handles valid formats and rejects invalid ones', () => {
  assert.equal(normalizeSriLankanPhone('0771234567').normalized, '+94771234567');
  assert.equal(normalizeSriLankanPhone('077 123 4567').normalized, '+94771234567');
  assert.equal(normalizeSriLankanPhone('077-123-4567').normalized, '+94771234567');
  assert.equal(normalizeSriLankanPhone('94771234567').normalized, '+94771234567');
  assert.equal(normalizeSriLankanPhone('+94 77 123 4567').normalized, '+94771234567');

  assert.equal(normalizeSriLankanPhone('0112345678').valid, false);
  assert.equal(normalizeSriLankanPhone('07712345').valid, false);
  assert.equal(normalizeSriLankanPhone('077123456A').valid, false);
  assert.equal(maskPhone('+94771234567'), '+9477****567');
});

test('SMS encoding calculates GSM-7, Tamil Unicode, and Sinhala Unicode segments', () => {
  const gsm = analyzeSmsEncoding('Sri Kandan Villas: Friday Special 20% off!');
  assert.equal(gsm.encoding, 'GSM-7');
  assert.equal(gsm.segments, 1);

  const tamil = analyzeSmsEncoding('ஸ்ரீ கந்தன் விலாஸ்: சிறப்பு தள்ளுபடி!');
  assert.equal(tamil.encoding, 'UNICODE');
  assert.equal(tamil.segments, 1);

  const sinhalaLong = analyzeSmsEncoding('ශ්‍රී කන්දන් විලාස් '.repeat(10));
  assert.equal(sinhalaLong.encoding, 'UNICODE');
  assert.ok(sinhalaLong.segments > 1);
});

test('HMAC phone fingerprint and unsubscribe token verification', async () => {
  const fp1 = await computePhoneFingerprint('+94771234567', TEST_ENV.PHONE_FINGERPRINT_SECRET);
  const fp2 = await computePhoneFingerprint('+94771234567', TEST_ENV.PHONE_FINGERPRINT_SECRET);
  assert.equal(fp1, fp2);
  assert.equal(fp1.length, 64);

  const token = await createUnsubscribeToken('LOY-1', '+94771234567', TEST_ENV.UNSUBSCRIBE_SIGNING_SECRET);
  const verified = await verifyUnsubscribeToken(token, TEST_ENV.UNSUBSCRIBE_SIGNING_SECRET);
  assert.equal(verified.valid, true);
  assert.equal(verified.payload.cid, 'LOY-1');
});

test('Worker health, auth enforcement, disabled SMS gateway, and SheetDB reads', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const u = String(url);
    if (u.includes('sheet=loyalty')) {
      return new Response(JSON.stringify([
        { id: 'LOY-REAL-1', name: 'Real Customer', phone: "'0771112222", signup_date: '2026-12-01', sms_consent: '' }
      ]), { status: 200 });
    }
    return new Response(JSON.stringify([]), { status: 200 });
  };

  try {
    const healthRes = await worker.fetch(new Request('http://127.0.0.1:8787/api/health'), TEST_ENV);
    assert.equal(healthRes.status, 200);
    const health = await healthRes.json();
    assert.equal(health.dataMode, 'sheetdb');
    assert.equal(health.smsEnabled, false);

    const unauthRes = await worker.fetch(new Request('http://127.0.0.1:8787/api/sms/dashboard'), TEST_ENV);
    assert.equal(unauthRes.status, 401);

    const authHeaders = { 'Authorization': `Bearer ${TEST_ENV.ADMIN_API_TOKEN}` };
    const dashRes = await worker.fetch(
      new Request('http://127.0.0.1:8787/api/sms/dashboard', { headers: authHeaders }),
      TEST_ENV
    );
    assert.equal(dashRes.status, 200);
    const dash = await dashRes.json();
    assert.equal(dash.stats.totalCustomers, 1);
    assert.equal(dash.stats.notProvided, 1);
    assert.equal(dash.stats.deliveryRate, 'N/A');
    assert.equal(dash.balance.label, 'Not Connected');

    const sendRes = await worker.fetch(
      new Request('http://127.0.0.1:8787/api/sms/campaigns/CMP-1/send', {
        method: 'POST',
        headers: authHeaders,
        body: '{}'
      }),
      TEST_ENV
    );
    assert.equal(sendRes.status, 400);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
