import crypto from 'crypto';

// Encryption for sensitive social media credentials
// Use AES-256-GCM with a 32-byte key and a 12-byte random IV per message
// Require a stable key from environment to allow decryption across restarts
const RAW_ENCRYPTION_KEY = process.env.ENCRYPTION_KEY;

function normalizeKey(key: string): Buffer {
  // Accept base64, hex, or utf8 (32 chars) and normalize to 32 bytes
  const trimmed = key.trim();
  try {
    if (/^[A-Fa-f0-9]+$/.test(trimmed) && (trimmed.length === 64)) {
      // hex-encoded 32 bytes
      return Buffer.from(trimmed, 'hex');
    }
    if (/^[A-Za-z0-9+/=]+$/.test(trimmed)) {
      const b64 = Buffer.from(trimmed, 'base64');
      if (b64.length === 32) return b64;
    }
  } catch {
    // fall through to utf8 handling
  }
  const utf8 = Buffer.from(trimmed, 'utf8');
  if (utf8.length === 32) return utf8;
  if (utf8.length > 32) return utf8.subarray(0, 32);
  // pad with zeros if shorter
  const out = Buffer.alloc(32);
  utf8.copy(out);
  return out;
}

let ENCRYPTION_KEY: Buffer;
if (RAW_ENCRYPTION_KEY) {
  ENCRYPTION_KEY = normalizeKey(RAW_ENCRYPTION_KEY);
} else if (process.env.NODE_ENV === 'production') {
  throw new Error('ENCRYPTION_KEY must be set to a 32-byte secret (hex/base64/utf8)');
} else {
  ENCRYPTION_KEY = crypto.randomBytes(32);
  // eslint-disable-next-line no-console
  console.warn('[security] ENCRYPTION_KEY not set; using ephemeral dev key. Data will be unreadable after restart.');
}
const ALGORITHM = 'aes-256-gcm';

export interface SocialCredentials {
  platform: string;
  accessToken?: string;
  refreshToken?: string;
  accountId?: string;
  accountName?: string;
  expiresAt?: number;
}

export function encryptCredentials(credentials: SocialCredentials[]): string {
  const iv = crypto.randomBytes(12); // recommended IV size for GCM
  const cipher = crypto.createCipheriv(ALGORITHM, ENCRYPTION_KEY, iv);
  const ciphertext = Buffer.concat([
    cipher.update(JSON.stringify(credentials), 'utf8'),
    cipher.final(),
  ]);
  const authTag = cipher.getAuthTag();
  // version:1 | iv | tag | ciphertext (all base64)
  return [
    'v1',
    iv.toString('base64'),
    authTag.toString('base64'),
    ciphertext.toString('base64'),
  ].join(':');
}

export function decryptCredentials(encryptedData: string): SocialCredentials[] {
  try {
    // Support legacy format ivHex:hexCiphertext (no auth) and new v1:iv:tag:cipher (all b64)
    if (encryptedData.startsWith('v1:')) {
      const [, ivB64, tagB64, dataB64] = encryptedData.split(':');
      const iv = Buffer.from(ivB64, 'base64');
      const tag = Buffer.from(tagB64, 'base64');
      const data = Buffer.from(dataB64, 'base64');
      const decipher = crypto.createDecipheriv(ALGORITHM, ENCRYPTION_KEY, iv);
      decipher.setAuthTag(tag);
      const plaintext = Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
      return JSON.parse(plaintext);
    }

    // Legacy best-effort fallback (deprecated): ivHex:hexCipher
    const [ivHex, encrypted] = encryptedData.split(':');
    if (ivHex && encrypted) {
      const iv = Buffer.from(ivHex, 'hex');
      const decipher = crypto.createDecipheriv('aes-256-cbc', ENCRYPTION_KEY, iv.subarray(0, 16));
      const decrypted = Buffer.concat([
        decipher.update(Buffer.from(encrypted, 'hex')),
        decipher.final(),
      ]).toString('utf8');
      return JSON.parse(decrypted);
    }

    return [];
  } catch (error) {
    console.error('Failed to decrypt credentials:', error);
    return [];
  }
}

export function validateSocialCredentials(credentials: SocialCredentials): boolean {
  return !!(
    credentials.platform &&
    (credentials.accessToken || credentials.refreshToken) &&
    credentials.accountId
  );
}

export function sanitizeCredentials(credentials: SocialCredentials): Partial<SocialCredentials> {
  return {
    platform: credentials.platform,
    accountId: credentials.accountId,
    accountName: credentials.accountName,
    expiresAt: credentials.expiresAt,
    // Never return actual tokens
  };
}