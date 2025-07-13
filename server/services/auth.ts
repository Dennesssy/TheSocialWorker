import crypto from 'crypto';

// Encryption for sensitive social media credentials
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || crypto.randomBytes(32);
const ALGORITHM = 'aes-256-cbc';

export interface SocialCredentials {
  platform: string;
  accessToken?: string;
  refreshToken?: string;
  accountId?: string;
  accountName?: string;
  expiresAt?: number;
}

export function encryptCredentials(credentials: SocialCredentials[]): string {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipher(ALGORITHM, ENCRYPTION_KEY);
  
  let encrypted = cipher.update(JSON.stringify(credentials), 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  return iv.toString('hex') + ':' + encrypted;
}

export function decryptCredentials(encryptedData: string): SocialCredentials[] {
  try {
    const [ivHex, encrypted] = encryptedData.split(':');
    const iv = Buffer.from(ivHex, 'hex');
    const decipher = crypto.createDecipher(ALGORITHM, ENCRYPTION_KEY);
    
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return JSON.parse(decrypted);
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