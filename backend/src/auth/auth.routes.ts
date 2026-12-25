import { Router, type RequestHandler } from 'express';
import { rateLimit } from 'express-rate-limit';
import { allowedFrontendOrigins, loginRateLimit, sessionCookieName, sessionLifetimeMs } from './auth.config.js';
import { readSessionToken } from './auth.cookies.js';
import { requireSession } from './auth.middleware.js';
import { authenticate, revokeSession, type PublicUser } from './auth.service.js';

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: loginRateLimit,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many login attempts. Try again later.' },
});

const requireAllowedOrigin: RequestHandler = (request, response, next) => {
  const origin = request.get('Origin');
  if (!origin || !allowedFrontendOrigins.has(origin)) {
    response.status(403).json({ message: 'Origin is not allowed.' });
    return;
  }
  next();
};

function readLoginInput(body: unknown): { email: string; password: string } | null {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) return null;

  const input = body as Record<string, unknown>;
  if (typeof input.email !== 'string' || typeof input.password !== 'string') return null;

  const email = input.email.trim();
  if (email.length === 0 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  if (input.password.length === 0 || Buffer.byteLength(input.password, 'utf8') > 1024) return null;

  return { email, password: input.password };
}

const router = Router();

router.post('/login', requireAllowedOrigin, loginLimiter, async (request, response) => {
  const input = readLoginInput(request.body);
  if (!input) {
    response.status(400).json({ message: 'Email and password must be valid strings.' });
    return;
  }

  try {
    const result = await authenticate(input.email, input.password);
    if (!result) {
      response.status(401).json({ message: 'Invalid email or password.' });
      return;
    }

    response.cookie(sessionCookieName, result.token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env['NODE_ENV'] === 'production',
      path: '/',
      maxAge: sessionLifetimeMs,
    });
    response.status(200).json({ user: result.user });
  } catch {
    response.status(503).json({ message: 'Authentication is temporarily unavailable.' });
  }
});

router.get('/me', requireSession, (_request, response) => {
  const user = response.locals.authenticatedUser as PublicUser;
  response.status(200).json({ user });
});

router.post('/logout', requireAllowedOrigin, async (request, response) => {
  try {
    await revokeSession(readSessionToken(request.headers.cookie));
  } catch {
    response.status(503).json({ message: 'Logout is temporarily unavailable.' });
    return;
  }

  response.clearCookie(sessionCookieName, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env['NODE_ENV'] === 'production',
    path: '/',
  });
  response.status(200).json({ status: 'ok' });
});

export default router;
