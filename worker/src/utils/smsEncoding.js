/**
 * SMS Message Encoding & Segment Calculator
 * Supports GSM-7 (including extension table) and Unicode (UTF-16).
 */

const GSM7_BASIC = new Set(
  "@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞ\x1BÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà"
    .split('')
);

const GSM7_EXT = new Set(['^', '{', '}', '\\', '[', '~', ']', '|', '€']);

export function analyzeSmsEncoding(text) {
  const str = typeof text === 'string' ? text : '';
  let isGsm7 = true;
  let gsm7Units = 0;

  for (const ch of str) {
    if (GSM7_BASIC.has(ch)) {
      gsm7Units += 1;
    } else if (GSM7_EXT.has(ch)) {
      gsm7Units += 2;
    } else {
      isGsm7 = false;
      break;
    }
  }

  if (isGsm7) {
    const singleLimit = 160;
    const multiLimit = 153;
    const segments = gsm7Units === 0 ? 0 : gsm7Units <= singleLimit ? 1 : Math.ceil(gsm7Units / multiLimit);
    return {
      encoding: 'GSM-7',
      units: gsm7Units,
      segments,
      singleLimit,
      multiLimit,
      isMultiSegment: segments > 1
    };
  }

  // Unicode (UTF-16 code units, matching JavaScript string .length)
  const utf16Units = str.length;
  const singleLimit = 70;
  const multiLimit = 67;
  const segments = utf16Units === 0 ? 0 : utf16Units <= singleLimit ? 1 : Math.ceil(utf16Units / multiLimit);

  return {
    encoding: 'UNICODE',
    units: utf16Units,
    segments,
    singleLimit,
    multiLimit,
    isMultiSegment: segments > 1
  };
}
