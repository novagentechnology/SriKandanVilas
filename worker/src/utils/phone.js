/**
 * Sri Lankan Mobile Number Validation & Normalization
 * Normalizes valid numbers to E.164: +947XXXXXXXX
 */

const VALID_MOBILE_PREFIXES = new Set([
  '70', '71', '72', '74', '75', '76', '77', '78'
]);

export function normalizeSriLankanPhone(raw) {
  if (typeof raw !== 'string') {
    return { valid: false, normalized: null, error: 'Phone number must be a string' };
  }

  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: false, normalized: null, error: 'Phone number is required' };
  }

  // Reject any alphabetic characters
  if (/[a-zA-Z]/.test(trimmed)) {
    return { valid: false, normalized: null, error: 'Phone number must not contain letters' };
  }

  // Strip spaces, hyphens, parentheses, and leading +
  const digitsOnly = trimmed.replace(/[\s\-().]/g, '');
  let national = '';

  if (digitsOnly.startsWith('+94')) {
    national = digitsOnly.slice(3);
  } else if (digitsOnly.startsWith('94')) {
    national = digitsOnly.slice(2);
  } else if (digitsOnly.startsWith('0')) {
    national = digitsOnly.slice(1);
  } else {
    return { valid: false, normalized: null, error: 'Invalid Sri Lankan phone format' };
  }

  if (!/^\d{9}$/.test(national)) {
    return { valid: false, normalized: null, error: 'Phone number must have 9 national digits' };
  }

  const prefix = national.slice(0, 2);
  if (!VALID_MOBILE_PREFIXES.has(prefix)) {
    return { valid: false, normalized: null, error: 'Unsupported or landline prefix for SMS: 0' + prefix };
  }

  return { valid: true, normalized: '+94' + national, error: null };
}

export function maskPhone(normalized) {
  if (!normalized || normalized.length < 7) return '***';
  return normalized.slice(0, 5) + '****' + normalized.slice(-3);
}
