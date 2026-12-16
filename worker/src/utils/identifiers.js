/**
 * Cryptographic Identifiers:
 * - Keyed HMAC-SHA256 phone fingerprint (never raw/unsalted hash)
 * - Signed opaque unsubscribe tokens
 */

function toHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function toBase64Url(str) {
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64) {
  const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
  return atob(padded);
}

async function hmacSign(secret, data) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  return crypto.subtle.sign('HMAC', key, enc.encode(data));
}

export async function computePhoneFingerprint(normalizedPhone, secret) {
  const sig = await hmacSign(secret || 'dev-fallback-secret', normalizedPhone);
  return toHex(sig);
}

export async function createUnsubscribeToken(customerId, normalizedPhone, secret) {
  const payload = JSON.stringify({ cid: customerId, p: normalizedPhone, iat: Date.now() });
  const encoded = toBase64Url(payload);
  const sig = toHex(await hmacSign(secret || 'dev-fallback-secret', encoded));
  return `${encoded}.${sig.slice(0, 32)}`;
}

export async function verifyUnsubscribeToken(token, secret) {
  if (!token || typeof token !== 'string' || !token.includes('.')) {
    return { valid: false, payload: null };
  }
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return { valid: false, payload: null };

  const expected = toHex(await hmacSign(secret || 'dev-fallback-secret', encoded)).slice(0, 32);
  if (sig !== expected) {
    return { valid: false, payload: null };
  }

  try {
    const payload = JSON.parse(fromBase64Url(encoded));
    if (!payload.cid || !payload.p) return { valid: false, payload: null };
    return { valid: true, payload };
  } catch {
    return { valid: false, payload: null };
  }
}

export function generateId(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${crypto.randomUUID().slice(0, 8)}`;
}
