const USCC_CHARS = '0123456789ABCDEFGHJKLMNPQRTUWXY';
const USCC_WEIGHTS = [1, 3, 9, 27, 19, 26, 16, 17, 20, 29, 25, 13, 8, 24, 10, 30, 28];

export function verifyChinaUscc(input) {
  const normalized = String(input || '').trim().toUpperCase();
  if (!/^[0-9A-HJ-NPQRTUWXY]{18}$/.test(normalized)) return { valid: false, normalized };
  let sum = 0;
  for (let i = 0; i < 17; i++) sum += USCC_CHARS.indexOf(normalized[i]) * USCC_WEIGHTS[i];
  const expectedCheckChar = USCC_CHARS[(31 - (sum % 31)) % 31];
  return { valid: normalized[17] === expectedCheckChar, normalized, expectedCheckChar };
}

export function verifyIso6346(input) {
  const normalized = String(input || '').replace(/[\s-]/g, '').toUpperCase();
  if (!/^[A-Z]{3}[UJZ]\d{7}$/.test(normalized)) return { valid: false, normalized };
  const charValue = (ch) => {
    if (ch >= '0' && ch <= '9') return Number(ch);
    const raw = ch.charCodeAt(0) - 55;
    return raw + Math.floor((raw - 1) / 10);
  };
  let sum = 0;
  for (let i = 0; i < 10; i++) sum += charValue(normalized[i]) * (1 << i);
  const expectedCheckDigit = (sum % 11) % 10;
  return { valid: Number(normalized[10]) === expectedCheckDigit, normalized, expectedCheckDigit };
}
