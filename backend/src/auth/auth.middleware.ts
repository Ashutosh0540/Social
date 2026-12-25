import type { RequestHandler } from 'express';
import { db } from '../prisma/db.js';
import { readSessionToken } from './auth.cookies.js';
import { hashSessionToken } from './auth.security.js';

export type AuthenticatedUser = { id: string; email: string };
export type AuthLocals = { authenticatedUser: AuthenticatedUser };

export const requireSession: RequestHandler = async (request, response, next) => {
  const token = readSessionToken(request.headers.cookie);

  if (!token || !/^[A-Za-z0-9_-]{43}$/.test(token)) {
    response.status(401).json({ message: 'Authentication required.' });
    return;
  }

  try {
    const session = await db.orm.public.AuthSession.where({
      tokenHash: hashSessionToken(token),
    }).first();

    if (!session || session.revokedAt !== null || session.expiresAt.getTime() <= Date.now()) {
      response.status(401).json({ message: 'Authentication required.' });
      return;
    }

    const user = await db.orm.public.User.where({ id: session.userId }).first();
    if (!user) {
      response.status(401).json({ message: 'Authentication required.' });
      return;
    }

    response.locals.authenticatedUser = { id: user.id, email: user.email };
    next();
  } catch {
    response.status(503).json({ message: 'Authentication is temporarily unavailable.' });
  }
};
