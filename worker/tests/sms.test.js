import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSriLankanPhone, maskPhone } from '../src/utils/phone.js';
import { analyzeSmsEncoding } from '../src/utils/smsEncoding.js';
import { computePhoneFingerprint, createUnsubscribeToken, verifyUnsubscribeToken } from '../src/utils/identifiers.js';
import worker, { resetMockState } from '../src/index.js';

const TEST_ENV = {
  ADMIN_API_TOKEN: 'test-admin-token',
  SMS_PROVIDER: 'mock',
  SMS_LIVE_ENABLED: 'false',
  SMS_SENDER_ID: 'SKVILAS',
  DATA_MODE: 'mock',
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

  assert.equal(normalizeSriLankanPhone('0112345678').valid, false); // landline
  assert.equal(normalizeSriLankanPhone('07712345').valid, false);   // short
  assert.equal(normalizeSriLankanPhone('077123456A').valid, false); // letters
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

  const token = await createUnsubscribeToken('LOY-1001', '+94771234567', TEST_ENV.UNSUBSCRIBE_SIGNING_SECRET);
  const verified = await verifyUnsubscribeToken(token, TEST_ENV.UNSUBSCRIBE_SIGNING_SECRET);
  assert.equal(verified.valid, true);
  assert.equal(verified.payload.cid, 'LOY-1001');

  const tampered = await verifyUnsubscribeToken(token + 'x', TEST_ENV.UNSUBSCRIBE_SIGNING_SECRET);
  assert.equal(tampered.valid, false);
});

test('Worker health, auth enforcement, campaign flow, and unsubscribe', async () => {
  resetMockState();

  // Health endpoint is public
  const healthRes = await worker.fetch(new Request('http://127.0.0.1:8787/api/health'), TEST_ENV);
  assert.equal(healthRes.status, 200);
  const health = await healthRes.json();
  assert.equal(health.status, 'ok');
  assert.equal(health.mode, 'mock');

  // Protected endpoint rejects unauthenticated requests
  const unauthRes = await worker.fetch(new Request('http://127.0.0.1:8787/api/sms/dashboard'), TEST_ENV);
  assert.equal(unauthRes.status, 401);

  // Authorized customer creation + duplicate rejection
  const authHeaders = {
    'Authorization': `Bearer ${TEST_ENV.ADMIN_API_TOKEN}`,
    'Content-Type': 'application/json'
  };
  const createCust = await worker.fetch(
    new Request('http://127.0.0.1:8787/api/sms/customers', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ name: 'Test User', phone: '0779998888', sms_consent: 'OPTED_IN' })
    }),
    TEST_ENV
  );
  assert.equal(createCust.status, 201);

  const dupCust = await worker.fetch(
    new Request('http://127.0.0.1:8787/api/sms/customers', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ name: 'Dup User', phone: '+94779998888' })
    }),
    TEST_ENV
  );
  assert.equal(dupCust.status, 409);

  // Campaign create -> preview -> mock send
  const cmpRes = await worker.fetch(
    new Request('http://127.0.0.1:8787/api/sms/campaigns', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ campaign_name: 'Friday Special', message: '20% off Dosas today!' })
    }),
    TEST_ENV
  );
  assert.equal(cmpRes.status, 201);
  const { campaign } = await cmpRes.json();

  const previewRes = await worker.fetch(
    new Request(`http://127.0.0.1:8787/api/sms/campaigns/${campaign.id}/preview`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({})
    }),
    TEST_ENV
  );
  assert.equal(previewRes.status, 200);
  const preview = await previewRes.json();
  assert.equal(preview.warning, 'TEST MODE — NO REAL SMS WILL BE SENT');

  const sendRes = await worker.fetch(
    new Request(`http://127.0.0.1:8787/api/sms/campaigns/${campaign.id}/send`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({})
    }),
    TEST_ENV
  );
  assert.equal(sendRes.status, 200);
  const sentData = await sendRes.json();
  assert.ok(sentData.campaign.sent_count >= 1);

  // Unsubscribe GET renders HTML, POST opts out
  const token = await createUnsubscribeToken('LOY-1001', '+94771234567', TEST_ENV.UNSUBSCRIBE_SIGNING_SECRET);
  const getUnsub = await worker.fetch(new Request(`http://127.0.0.1:8787/unsubscribe/${token}`), TEST_ENV);
  assert.equal(getUnsub.status, 200);
  const postUnsub = await worker.fetch(
    new Request(`http://127.0.0.1:8787/unsubscribe/${token}`, { method: 'POST' }),
    TEST_ENV
  );
  assert.equal(postUnsub.status, 200);
});

test('Consent update, unsubscribed exclusion, reports, usage, and settings redaction', async () => {
  resetMockState();
  const authHeaders = {
    'Authorization': `Bearer ${TEST_ENV.ADMIN_API_TOKEN}`,
    'Content-Type': 'application/json'
  };

  // Opt-out LOY-1001
  const optOutRes = await worker.fetch(
    new Request('http://127.0.0.1:8787/api/sms/customers/LOY-1001/consent', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ consent_status: 'OPTED_OUT', consent_source: 'VERIFIED_CUSTOMER_REQUEST' })
    }),
    TEST_ENV
  );
  assert.equal(optOutRes.status, 200);

  // Verify LOY-1001 appears in /api/sms/unsubscribed
  const unsubRes = await worker.fetch(
    new Request('http://127.0.0.1:8787/api/sms/unsubscribed', { headers: authHeaders }),
    TEST_ENV
  );
  const unsubData = await unsubRes.json();
  assert.ok(unsubData.unsubscribed.some((u) => u.id === 'LOY-1001'));

  // Verify settings never expose secrets
  const settingsRes = await worker.fetch(
    new Request('http://127.0.0.1:8787/api/sms/settings', { headers: authHeaders }),
    TEST_ENV
  );
  const settingsText = await settingsRes.text();
  assert.equal(settingsText.includes(TEST_ENV.ADMIN_API_TOKEN), false);
  assert.equal(settingsText.includes(TEST_ENV.UNSUBSCRIBE_SIGNING_SECRET), false);

  // Verify delivery reports & usage endpoints
  const reportsRes = await worker.fetch(
    new Request('http://127.0.0.1:8787/api/sms/delivery-reports', { headers: authHeaders }),
    TEST_ENV
  );
  assert.equal(reportsRes.status, 200);

  const usageRes = await worker.fetch(
    new Request('http://127.0.0.1:8787/api/sms/usage', { headers: authHeaders }),
    TEST_ENV
  );
  assert.equal(usageRes.status, 200);
});
