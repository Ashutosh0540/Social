import { sessionCookieName } from './auth.config.js';

export function readSessionToken(cookieHeader: string | undefined): string | undefined {
  if (!cookieHeader) return undefined;

  const matches = cookieHeader
    .split(';')
    .map((part) => part.trim())
    .filter((part) => part.startsWith(`${sessionCookieName}=`));

  if (matches.length !== 1) return undefined;
  return matches[0]?.slice(sessionCookieName.length + 1);
}
