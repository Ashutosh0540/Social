import { db } from '../prisma/db.js';
import { sessionLifetimeMs } from './auth.config.js';
import { createSessionToken, hashSessionToken, verifyPassword, verifyUnknownAccountPassword } from './auth.security.js';

export type PublicUser = { id: string; email: string };

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function authenticate(email: string, password: string): Promise<{
  user: PublicUser;
  token: string;
  expiresAt: Date;
} | null> {
  const normalizedEmail = normalizeEmail(email);
  const user = await db.orm.public.User.where({ email: normalizedEmail }).first();

  if (!user) {
    await verifyUnknownAccountPassword(password);
    return null;
  }

  if (!(await verifyPassword(user.passwordHash, password))) return null;

  const token = createSessionToken();
  const expiresAt = new Date(Date.now() + sessionLifetimeMs);
  await db.orm.public.AuthSession.create({
    userId: user.id,
    tokenHash: hashSessionToken(token),
    expiresAt,
  });

  return { user: { id: user.id, email: user.email }, token, expiresAt };
}

export async function revokeSession(token: string | undefined): Promise<void> {
  if (!token || !/^[A-Za-z0-9_-]{43}$/.test(token)) return;

  const session = await db.orm.public.AuthSession.where({
    tokenHash: hashSessionToken(token),
  }).first();

  if (session && session.revokedAt === null) {
    await db.orm.public.AuthSession.where({ id: session.id }).updateFirst({ revokedAt: new Date() });
  }
}
