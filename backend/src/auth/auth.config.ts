const defaultSessionLifetimeHours = 24;
const configuredLifetime = process.env['AUTH_SESSION_LIFETIME_HOURS'];

function positiveIntegerSetting(value: string | undefined, fallback: number, name: string): number {
  if (value === undefined) return fallback;
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed < 1) {
    throw new Error(`${name} must be a positive integer`);
  }
  return parsed;
}

export const sessionLifetimeHours = positiveIntegerSetting(
  configuredLifetime,
  defaultSessionLifetimeHours,
  'AUTH_SESSION_LIFETIME_HOURS',
);
export const sessionLifetimeMs = sessionLifetimeHours * 60 * 60 * 1000;
if (!Number.isSafeInteger(sessionLifetimeMs) || sessionLifetimeMs > 8.64e15) {
  throw new Error('AUTH_SESSION_LIFETIME_HOURS exceeds the supported date range');
}
export const sessionCookieName = 'nexyrium_session';

const configuredOrigins = process.env['FRONTEND_ORIGINS'] ?? (
  process.env['NODE_ENV'] === 'production' ? '' : 'http://localhost:5173'
);
export const allowedFrontendOrigins = new Set(
  configuredOrigins
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0),
);

if (allowedFrontendOrigins.size === 0) {
  throw new Error('FRONTEND_ORIGINS must contain at least one exact origin');
}

for (const origin of allowedFrontendOrigins) {
  const parsed = new URL(origin);
  if (parsed.origin !== origin || !['http:', 'https:'].includes(parsed.protocol)) {
    throw new Error('FRONTEND_ORIGINS must contain exact HTTP or HTTPS origins without paths');
  }
}

export const loginRateLimit = positiveIntegerSetting(
  process.env['AUTH_LOGIN_RATE_LIMIT'],
  10,
  'AUTH_LOGIN_RATE_LIMIT',
);
